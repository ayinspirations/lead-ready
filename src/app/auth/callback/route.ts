import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/server/guard";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (code) await (await serverSupabase()).auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL("/heute", url.origin));
}
