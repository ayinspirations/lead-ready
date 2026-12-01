"use client";
// Persistence: Supabase when configured, otherwise the browser (local demo mode).
import { supabase, supabaseEnabled } from "./supabase";
import { EMPTY_PROFILE, type Profile, type Training } from "./types";

const LOCAL_KEY = "lead:v1";
type LocalData = { profile: Profile | null; trainings: Training[] };

function readLocal(): LocalData {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw) as LocalData;
  } catch {}
  return { profile: null, trainings: [] };
}
function writeLocal(d: LocalData) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(d));
  } catch {}
}

export const storageMode = supabaseEnabled ? "supabase" : "lokal";

export async function currentUserId(): Promise<string | null> {
  if (!supabaseEnabled) return "lokal";
  const { data } = await supabase().auth.getUser();
  return data.user?.id ?? null;
}

export async function currentEmail(): Promise<string | null> {
  if (!supabaseEnabled) return null;
  const { data } = await supabase().auth.getUser();
  return data.user?.email ?? null;
}

export async function getProfile(): Promise<Profile> {
  if (!supabaseEnabled) return { ...EMPTY_PROFILE, ...(readLocal().profile ?? {}) };
  const uid = await currentUserId();
  if (!uid) return EMPTY_PROFILE;
  const { data, error } = await supabase().from("profiles").select("data").eq("id", uid).maybeSingle();
  if (error) throw error;
  return { ...EMPTY_PROFILE, ...((data?.data as Profile) ?? {}) };
}

export async function saveProfile(p: Profile): Promise<void> {
  if (!supabaseEnabled) {
    const d = readLocal();
    writeLocal({ ...d, profile: p });
    return;
  }
  const uid = await currentUserId();
  if (!uid) throw new Error("Nicht angemeldet.");
  const { error } = await supabase()
    .from("profiles")
    .upsert({ id: uid, data: p, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function listTrainings(): Promise<Training[]> {
  if (!supabaseEnabled) return [...readLocal().trainings].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  const { data, error } = await supabase()
    .from("trainings")
    .select("data")
    .order("started_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return (data ?? []).map((r) => r.data as Training);
}

export async function getTraining(id: string): Promise<Training | null> {
  if (!supabaseEnabled) return readLocal().trainings.find((t) => t.id === id) ?? null;
  const { data, error } = await supabase().from("trainings").select("data").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data?.data as Training) ?? null;
}

export async function saveTraining(t: Training): Promise<void> {
  if (!supabaseEnabled) {
    const d = readLocal();
    const rest = d.trainings.filter((x) => x.id !== t.id);
    writeLocal({ ...d, trainings: [t, ...rest] });
    return;
  }
  const { error } = await supabase().from("trainings").upsert({
    id: t.id,
    case_id: t.caseId,
    mode: t.mode,
    status: t.status,
    overall: t.overall ?? null,
    data: t,
    started_at: t.startedAt,
    completed_at: t.completedAt ?? null,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

export async function deleteTraining(id: string): Promise<void> {
  if (!supabaseEnabled) {
    const d = readLocal();
    writeLocal({ ...d, trainings: d.trainings.filter((t) => t.id !== id) });
    return;
  }
  const { error } = await supabase().from("trainings").delete().eq("id", id);
  if (error) throw error;
}

export async function deleteAllData(): Promise<void> {
  if (!supabaseEnabled) {
    try {
      localStorage.removeItem(LOCAL_KEY);
    } catch {}
    return;
  }
  const uid = await currentUserId();
  if (!uid) return;
  await supabase().from("trainings").delete().eq("user_id", uid);
  await supabase().from("profiles").delete().eq("id", uid);
  // Remove the account itself where the server is allowed to (service role configured).
  await fetch("/api/account", { method: "DELETE" }).catch(() => undefined);
  await supabase().auth.signOut();
}

export async function signOut() {
  if (supabaseEnabled) await supabase().auth.signOut();
}

export function newId(): string {
  return crypto.randomUUID();
}
