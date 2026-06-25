import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

// Anon, no-cookie client for the public careers pages. RLS permits reading
// only published jobs.
export function createPublicClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
}
