"use client";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { currentUserId, deleteTraining, getProfile, listTrainings, saveProfile, saveTraining } from "@/lib/store";
import { EMPTY_PROFILE, type Profile, type Training } from "@/lib/types";

type Ctx = {
  ready: boolean;
  error: string | null;
  profile: Profile;
  trainings: Training[];
  reload: () => Promise<void>;
  updateProfile: (p: Partial<Profile>) => Promise<void>;
  putTraining: (t: Training) => Promise<void>;
};

const DataCtx = createContext<Ctx | null>(null);

export function DataProvider({ children, requireOnboarding = true }: { children: React.ReactNode; requireOnboarding?: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [trainings, setTrainings] = useState<Training[]>([]);

  const reload = useCallback(async () => {
    try {
      const uid = await currentUserId();
      if (!uid) {
        router.replace("/");
        return;
      }
      const [p, loaded] = await Promise.all([getProfile(), listTrainings()]);
      // Data minimisation: no stored transcripts after the analysis, no unfinished conversations older than 7 days.
      const stale = Date.now() - 7 * 86_400_000;
      const t: Training[] = [];
      for (const x of loaded) {
        if (x.status !== "abgeschlossen" && new Date(x.startedAt).getTime() < stale) {
          deleteTraining(x.id).catch(() => undefined);
          continue;
        }
        if (x.status === "abgeschlossen" && x.messages?.length) {
          const cleaned = { ...x, messages: [] };
          saveTraining(cleaned).catch(() => undefined);
          t.push(cleaned);
          continue;
        }
        t.push(x);
      }
      setProfile(p);
      setTrainings(t);
      if (requireOnboarding && !p.onboarded && path !== "/start") router.replace("/start");
      setReady(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Daten konnten nicht geladen werden.");
      setReady(true);
    }
  }, [router, path, requireOnboarding]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load from storage
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateProfile = useCallback(
    async (patch: Partial<Profile>) => {
      const next = { ...profile, ...patch };
      setProfile(next);
      await saveProfile(next);
    },
    [profile],
  );

  const putTraining = useCallback(async (t: Training) => {
    setTrainings((list) => [t, ...list.filter((x) => x.id !== t.id)]);
    await saveTraining(t);
  }, []);

  return <DataCtx.Provider value={{ ready, error, profile, trainings, reload, updateProfile, putTraining }}>{children}</DataCtx.Provider>;
}

export function useData() {
  const c = useContext(DataCtx);
  if (!c) throw new Error("useData outside DataProvider");
  return c;
}
