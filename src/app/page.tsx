import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F14] text-zinc-200 font-sans">
      <div className="mx-auto max-w-2xl px-4 py-20">
        <p className="mb-3 font-mono text-sm text-emerald-400">&gt;_ RecruiterAI</p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          An applicant tracking system you actually own.
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          The open-source alternative to Greenhouse. Greenhouse charges up to 25,000 dollars
          a year for an ATS that cannot even read a resume. This one does: Claude writes the
          job description, scores every candidate against the role, and runs your whole
          pipeline. Fork it and run your own.
        </p>

        <div className="mt-8">
          <Link href="/login" className="rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 px-5 py-3 text-sm font-semibold text-[#0B0F14]">
            Sign in to post a job
          </Link>
        </div>

        <section className="mt-16 grid gap-6 sm:grid-cols-2">
          <Feature title="AI job descriptions" body="Enter a few bullet requirements. Claude writes the full, inclusive job description." />
          <Feature title="AI resume screening" body="Paste a resume. Get a 0 to 100 match score and a summary of strengths, gaps, and fit." />
          <Feature title="Kanban pipeline" body="Applied, screened, interview, offer, hired. Move candidates through your stages." />
          <Feature title="Public careers page" body="Every job gets a clean, public link you can share. No login for applicants." />
        </section>

        <footer className="mt-16 border-t border-[#1B2530] pt-6 text-sm text-zinc-600">
          RecruiterAI. Part of The Vibe Stack. One build. One teardown.
        </footer>
      </div>
    </main>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-[#1B2530] bg-[#11161D] p-5">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{body}</p>
    </div>
  );
}
