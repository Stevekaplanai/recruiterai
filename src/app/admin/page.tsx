import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserId, listJobs } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const userId = await getUserId();
  if (!userId) redirect("/login");
  const jobs = await listJobs(userId);

  return (
    <main className="min-h-screen bg-[#0B0F14] text-zinc-200 font-sans">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="font-mono text-sm text-emerald-400">&gt;_ RecruiterAI</p>
            <h1 className="text-2xl font-bold text-white">Your jobs</h1>
          </div>
          <Link href="/admin/new" className="rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 px-4 py-2.5 text-sm font-semibold text-[#0B0F14]">
            New job
          </Link>
        </div>

        {jobs.length === 0 ? (
          <p className="rounded-lg border border-[#1B2530] bg-[#11161D] p-6 text-sm text-zinc-400">
            No jobs yet. Create one and let AI write the description.
          </p>
        ) : (
          <ul className="space-y-3">
            {jobs.map((j) => (
              <li key={j.id}>
                <Link href={`/admin/${j.id}`} className="flex items-center justify-between rounded-lg border border-[#1B2530] bg-[#11161D] px-5 py-4 hover:border-amber-400/40">
                  <div>
                    <span className="font-semibold text-white">{j.title}</span>
                    {j.department && <span className="ml-2 text-sm text-zinc-500">{j.department}</span>}
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${j.is_published ? "bg-emerald-400/10 text-emerald-300" : "bg-zinc-700/40 text-zinc-400"}`}>
                    {j.is_published ? "Live" : "Draft"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
