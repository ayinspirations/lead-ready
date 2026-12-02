import "server-only";

export const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY ?? "";
export const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL ?? "deepseek-chat";
const BASE = process.env.DEEPSEEK_BASE_URL ?? "https://api.deepseek.com";

export const aiConfigured = Boolean(DEEPSEEK_KEY);

type ChatMsg = { role: "system" | "user" | "assistant"; content: string };

export async function deepseek(messages: ChatMsg[], opts: { json?: boolean; temperature?: number; maxTokens?: number } = {}) {
  const res = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${DEEPSEEK_KEY}` },
    body: JSON.stringify({
      model: DEEPSEEK_MODEL,
      messages,
      temperature: opts.temperature ?? 0.8,
      max_tokens: opts.maxTokens ?? 600,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`DeepSeek ${res.status}: ${body.slice(0, 300)}`);
  }
  const data = await res.json();
  const content: string = data?.choices?.[0]?.message?.content ?? "";
  return content.trim();
}

export function parseJson<T>(s: string): T {
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  return JSON.parse(start >= 0 ? s.slice(start, end + 1) : s) as T;
}
