"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getUserId } from "@/lib/admin";

export async function createJob(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const title = String(formData.get("title") ?? "").trim();
  const department = String(formData.get("department") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const employmentType = String(formData.get("employmentType") ?? "full_time");
  const requirements = String(formData.get("requirements") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!title) return;

  const sb = await createSupabaseServerClient();
  const { data, error } = await sb
    .from("ra_jobs")
    .insert({
      user_id: userId,
      title,
      department: department || null,
      location: location || null,
      employment_type: employmentType,
      requirements: requirements || null,
      description: description || null,
    })
    .select("id")
    .single();

  if (error || !data) return;
  revalidatePath("/admin");
  redirect(`/admin/${data.id}`);
}

export async function togglePublish(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const jobId = String(formData.get("jobId"));
  const publish = String(formData.get("publish")) === "true";

  const sb = await createSupabaseServerClient();
  await sb.from("ra_jobs").update({ is_published: publish }).eq("id", jobId).eq("user_id", userId);
  revalidatePath(`/admin/${jobId}`);
}

export async function addCandidate(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const jobId = String(formData.get("jobId"));
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const resumeText = String(formData.get("resumeText") ?? "").trim();
  const score = formData.get("score") ? Number(formData.get("score")) : null;
  const summary = String(formData.get("summary") ?? "").trim();
  if (!name) return;

  const sb = await createSupabaseServerClient();
  await sb.from("ra_candidates").insert({
    job_id: jobId,
    user_id: userId,
    name,
    email: email || null,
    resume_text: resumeText || null,
    match_score: score,
    ai_summary: summary || null,
    // Auto-advance high scorers to screened.
    stage: score != null && score >= 75 ? "screened" : "applied",
    source: "manual",
  });
  revalidatePath(`/admin/${jobId}`);
}

export async function moveStage(formData: FormData) {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const jobId = String(formData.get("jobId"));
  const candidateId = String(formData.get("candidateId"));
  const stage = String(formData.get("stage"));

  const sb = await createSupabaseServerClient();
  await sb.from("ra_candidates").update({ stage }).eq("id", candidateId).eq("user_id", userId);
  revalidatePath(`/admin/${jobId}`);
}
