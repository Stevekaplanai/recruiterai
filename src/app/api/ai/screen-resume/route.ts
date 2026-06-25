import { NextResponse } from "next/server";
import { askClaudeJSON } from "@/lib/ai";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const SYSTEM = `You are an expert technical recruiter screening a resume against a job.
Score the match from 0 to 100 (be honest and calibrated, not generous). Write a 2 to 3
sentence summary covering the candidate's strengths, any gaps versus the role, and an
overall fit read. Be specific and grounded only in the resume text provided. No emojis.

Return JSON: { "score": number, "summary": string }.`;

export async function POST(request: Request) {
  let body: { jobTitle?: string; jobDescription?: string; resumeText?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!body.resumeText?.trim() || !body.jobTitle?.trim()) {
    return NextResponse.json(
      { error: "jobTitle and resumeText are required" },
      { status: 400 }
    );
  }

  const prompt = `Score this candidate.

Job title: ${body.jobTitle}
Job description: ${body.jobDescription ?? "(not provided)"}

Resume:
${body.resumeText}`;

  try {
    const result = await askClaudeJSON<{ score: number; summary: string }>(prompt, {
      system: SYSTEM,
      maxTokens: 600,
    });
    const score = Math.max(0, Math.min(100, Math.round(Number(result.score) || 0)));
    return NextResponse.json({ score, summary: result.summary });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "AI screening failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
