"use client";

import { useState } from "react";
import { createJob } from "../actions";

export function JobForm() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] = useState("full_time");
  const [requirements, setRequirements] = useState("");
  const [description, setDescription] = useState("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    if (!title.trim()) {
      setError("Add a job title first.");
      return;
    }
    setError(null);
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, requirements, location, employmentType }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "AI generation failed. Is ANTHROPIC_API_KEY set?");
        return;
      }
      setDescription(data.description);
    } catch {
      setError("AI generation failed. Check your connection.");
    } finally {
      setGenerating(false);
    }
  }

  const input =
    "w-full rounded-lg border border-[#1B2530] bg-[#0B0F14] px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400";

  return (
    <form action={createJob} className="space-y-6">
      <input type="hidden" name="title" value={title} />
      <input type="hidden" name="department" value={department} />
      <input type="hidden" name="location" value={location} />
      <input type="hidden" name="employmentType" value={employmentType} />
      <input type="hidden" name="requirements" value={requirements} />
      <input type="hidden" name="description" value={description} />

      <div className="grid gap-3 sm:grid-cols-2">
        <input className={input} placeholder="Job title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className={input} placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <input className={input} placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <select className={input} value={employmentType} onChange={(e) => setEmploymentType(e.target.value)}>
          <option value="full_time">Full time</option>
          <option value="part_time">Part time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs text-zinc-500">Requirements (bullet points, for the AI)</label>
        <textarea className={input} rows={4} placeholder="- 5+ years backend&#10;- Postgres&#10;- remote ok" value={requirements} onChange={(e) => setRequirements(e.target.value)} />
      </div>

      <div>
        <button
          type="button"
          onClick={generate}
          disabled={generating}
          className="mb-3 rounded-lg border border-emerald-500 px-5 py-2.5 text-sm font-semibold text-emerald-400 disabled:opacity-50"
        >
          {generating ? "Writing the description..." : ">_ Generate description with AI"}
        </button>
        {error && <p className="mb-3 text-sm text-rose-400">{error}</p>}
        <label className="mb-1 block text-xs text-zinc-500">Job description</label>
        <textarea className={input} rows={10} placeholder="The job description. Generate it with AI or write your own." value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <button type="submit" className="rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 px-6 py-3 text-sm font-semibold text-[#0B0F14]">
        Create job
      </button>
    </form>
  );
}
