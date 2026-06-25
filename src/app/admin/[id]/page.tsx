import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUserId, getJob, listCandidates } from "@/lib/admin";
import { togglePublish, moveStage } from "../actions";
import { STAGES, STAGE_LABEL, type Stage } from "@/lib/database.types";
import { AddCandidate } from "./add-candidate";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function JobPipeline({ params }: Props) {
  const { id } = await params;
  const userId = await getUserId();
  if (!userId) redirect("/login");

  const job = await getJob(userId, id);
  if (!job) notFound();

  const candidates = await listCandidates(id);

  return (
    <main className="min-h-screen bg-[#0B0F14] text-zinc-200 font-sans">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <Link href="/admin" className="font-mono text-xs text-zinc-500 hover:text-zinc-300">
              &lt; all jobs
            </Link>
            <h1 className="mt-1 text-2xl font-bold text-white">{job.title}</h1>
            <Link href={`/careers/${job.slug}`} className="font-mono text-xs text-emerald-400 hover:underline">
              /careers/{job.slug}
            </Link>
          </div>
          <form action={togglePublish}>
            <input type="hidden" name="jobId" value={job.id} />
            <input type="hidden" name="publish" value={(!job.is_published).toString()} />
            <button type="submit" className={`rounded-lg px-4 py-2 text-sm font-semibold ${job.is_published ? "border border-[#1B2530] text-zinc-400" : "bg-gradient-to-r from-amber-400 to-rose-500 text-[#0B0F14]"}`}>
              {job.is_published ? "Unpublish" : "Publish"}
            </button>
          </form>
        </div>

        {/* Kanban pipeline */}
        <section className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {STAGES.map((stage) => {
            const inStage = candidates.filter((c) => c.stage === stage);
            return (
              <div key={stage} className="rounded-lg border border-[#1B2530] bg-[#11161D] p-3">
                <h2 className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {STAGE_LABEL[stage]}
                  <span className="rounded-full bg-[#0B0F14] px-1.5 text-zinc-400">{inStage.length}</span>
                </h2>
                <div className="space-y-2">
                  {inStage.map((c) => (
                    <div key={c.id} className="rounded-lg border border-[#1B2530] bg-[#0B0F14] p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white">{c.name}</span>
                        {c.match_score != null && (
                          <span className="font-mono text-xs text-amber-400">{c.match_score}</span>
                        )}
                      </div>
                      {c.ai_summary && <p className="mt-1 line-clamp-3 text-xs text-zinc-500">{c.ai_summary}</p>}
                      <form action={moveStage} className="mt-2">
                        <input type="hidden" name="jobId" value={job.id} />
                        <input type="hidden" name="candidateId" value={c.id} />
                        <select name="stage" defaultValue={c.stage} className="w-full rounded border border-[#1B2530] bg-[#11161D] px-1.5 py-1 text-xs text-zinc-300">
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {STAGE_LABEL[s as Stage]}
                            </option>
                          ))}
                        </select>
                        <button type="submit" className="mt-1 w-full rounded border border-[#1B2530] py-0.5 text-xs text-zinc-400 hover:border-amber-400/40">
                          Move
                        </button>
                      </form>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        <AddCandidate jobId={job.id} jobTitle={job.title} jobDescription={job.description} />
      </div>
    </main>
  );
}
