import { createSupabaseServerClient } from "@/lib/supabase-server";
import type { Job, Candidate } from "@/lib/database.types";

export async function getUserId(): Promise<string | null> {
  const sb = await createSupabaseServerClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  return user?.id ?? null;
}

export async function listJobs(userId: string): Promise<Job[]> {
  const sb = await createSupabaseServerClient();
  const { data } = await sb
    .from("ra_jobs")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getJob(userId: string, id: string): Promise<Job | null> {
  const sb = await createSupabaseServerClient();
  const { data } = await sb
    .from("ra_jobs")
    .select("*")
    .eq("user_id", userId)
    .eq("id", id)
    .maybeSingle();
  return data;
}

export async function listCandidates(jobId: string): Promise<Candidate[]> {
  const sb = await createSupabaseServerClient();
  const { data } = await sb
    .from("ra_candidates")
    .select("*")
    .eq("job_id", jobId)
    .order("match_score", { ascending: false, nullsFirst: false });
  return data ?? [];
}
