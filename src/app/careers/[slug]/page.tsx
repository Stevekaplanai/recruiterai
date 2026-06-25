import { notFound } from "next/navigation";
import { createPublicClient } from "@/lib/supabase-public";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PublicCareersPage({ params }: Props) {
  const { slug } = await params;
  const sb = createPublicClient();

  const { data: job } = await sb
    .from("ra_jobs")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (!job) notFound();

  return (
    <main className="min-h-screen bg-[#0B0F14] text-zinc-200 font-sans">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <header className="mb-8 border-b border-[#1B2530] pb-6">
          <p className="font-mono text-xs text-emerald-400">We are hiring</p>
          <h1 className="text-2xl font-bold text-white">{job.title}</h1>
          <p className="text-sm text-zinc-500">
            {[job.department, job.location, job.employment_type.replace("_", " ")]
              .filter(Boolean)
              .join("  ·  ")}
          </p>
        </header>

        <article className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
          {job.description || "No description provided."}
        </article>

        <div className="mt-10 rounded-lg border border-[#1B2530] bg-[#11161D] p-5">
          <h2 className="font-semibold text-white">Apply</h2>
          <p className="mt-1 text-sm text-zinc-400">
            To apply, email your resume to the hiring team. (Application form is on the roadmap.)
          </p>
        </div>

        <footer className="mt-12 text-center text-xs text-zinc-600">
          Powered by RecruiterAI
        </footer>
      </div>
    </main>
  );
}
