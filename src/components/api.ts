"use client";
import type { Case } from "@/lib/cases";
import type { Training } from "@/lib/types";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string; changesAt?: string };

export async function post<T>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, status: r.status, error: data.error ?? "Unbekannter Fehler.", changesAt: data.changesAt };
    return { ok: true, data: data as T };
  } catch {
    return { ok: false, status: 0, error: "Keine Verbindung. Prüfe dein Netz und versuche es erneut." };
  }
}

export function trainingPayload(t: Training, c: Case) {
  return {
    caseId: t.customCase ? c.id : t.caseId,
    customCase: t.customCase ?? null,
    persona: t.persona,
    level: t.level,
    messages: t.messages,
    prep: t.prep ?? null,
  };
}
