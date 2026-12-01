import { NextResponse } from "next/server";
import { availability } from "@/lib/ai-window";
import { aiConfigured } from "@/lib/server/deepseek";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ ...availability(), demo: !aiConfigured, now: new Date().toISOString() });
}
