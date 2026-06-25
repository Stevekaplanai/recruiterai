"use client";

import { useState } from "react";
import { addCandidate } from "../actions";

interface Props {
  jobId: string;
  jobTitle: string;
  jobDescription: string | null;
}

export function AddCandidate({ jobId, jobTitle, jobDescription }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [summary, setSummary] = useState("");
  const [screening, setScreening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function screen() {
    if (!resumeText.trim()) {
      setError("Paste the resume text first.");
      return;
    }
    setError(null);
    setScreening(true);
    try {
      const res = await fetch("/api/ai/screen-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobTitle, jobDescription, resumeText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "AI screening failed. Is ANTHROPIC_API_KEY set?");
        return;
      }
      setScore(data.score);
      setSummary(data.summary);
    } catch {
      setError("AI screening failed. Check your connection.");
    } finally {
      setScreening(false);
    }
  }

  const input =
    "w-full rounded-lg border border-[#1B2530] bg-[#0B0F14] px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400";

  return (
    <form action={addCandidate} className="rounded-lg border border-[#1B2530] bg-[#11161D] p-5">
      <h3 className="mb-3 font-semibold text-white">Add a candidate</h3>
      <input type="hidden" name="jobId" value={jobId} />
      <input type="hidden" name="score" value={score ?? ""} />
      <input type="hidden" name="summary" value={summary} />

      <div className="mb-3 grid gap-3 sm:grid-cols-2">
        <input name="name" className={input} placeholder="Candidate name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input name="email" className={input} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <textarea name="resumeText" className={input} rows={4} placeholder="Paste the resume text here..." value={resumeText} onChange={(e) => setResumeText(e.target.value)} />

      <button
        type="button"
        onClick={screen}
        disabled={screening}
        className="mb-3 mt-3 rounded-lg border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-400 disabled:opacity-50"
      >
        {screening ? "Screening..." : ">_ Screen with AI"}
      </button>
      {error && <p className="mb-3 text-sm text-rose-400">{error}</p>}

      {score != null && (
        <div className="mb-3 rounded-lg border border-[#1B2530] bg-[#0B0F14] p-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-2xl font-bold text-amber-400">{score}</span>
            <span className="text-xs text-zinc-500">match score</span>
          </div>
          <p className="mt-1 text-sm text-zinc-400">{summary}</p>
        </div>
      )}

      <button type="submit" className="rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 px-5 py-2.5 text-sm font-semibold text-[#0B0F14]">
        Add to pipeline
      </button>
    </form>
  );
}
