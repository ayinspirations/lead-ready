import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { availability } from "../ai-window";
import { aiConfigured } from "./deepseek";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export async function serverSupabase() {
  const store = await cookies();
  return createServerClient(URL, ANON, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {}
      },
    },
  });
}

export async function currentUser() {
  if (!URL || !ANON) return { id: "lokal" };
  const { data } = await (await serverSupabase()).auth.getUser();
  return data.user;
}

/** Checks sign-in and the AI window. Returns an error response or null when the call may proceed. */
export async function guardAi(): Promise<{ error: NextResponse | null; demo: boolean }> {
  const user = await currentUser();
  if (!user) return { error: NextResponse.json({ error: "Bitte melde dich an." }, { status: 401 }), demo: false };
  if (!aiConfigured) return { error: null, demo: true };
  const a = availability();
  if (!a.available) {
    return {
      error: NextResponse.json(
        { error: "Die KI ist gerade außerhalb ihrer Verfügbarkeitszeit. Dein Gespräch ist gespeichert.", code: "ai_window", changesAt: a.changesAt },
        { status: 423 },
      ),
      demo: false,
    };
  }
  return { error: null, demo: false };
}

export function clip(s: unknown, max: number): string {
  return typeof s === "string" ? s.slice(0, max) : "";
}
