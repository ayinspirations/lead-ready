import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { currentUser } from "@/lib/server/guard";

// Deletes the signed-in user's account. Requires SUPABASE_SERVICE_ROLE_KEY (server only).
export async function DELETE() {
  const user = await currentUser();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!user || user.id === "lokal" || !url || !service) return NextResponse.json({ deleted: false });
  const admin = createClient(url, service, { auth: { persistSession: false } });
  const { error } = await admin.auth.admin.deleteUser(user.id);
  return NextResponse.json({ deleted: !error });
}
