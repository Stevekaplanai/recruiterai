import { NextResponse } from "next/server";
import { askClaude } from "@/lib/ai";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const SYSTEM = `You write clear, inclusive, well-structured job descriptions. From a few
bullet requirements you produce a complete job description with: a short role summary,
"What you'll do" (4 to 6 bullets), "What we're looking for" (4 to 6 bullets), and a brief
"Why join us" line. Use plain professional English. Avoid biased or exclusionary language
(no "rockstar", "ninja", "young", "aggressive"). No emojis. Return only the job description text.`;

export async function POST(request: Request) {
  let body: { title?: string; requirements?: string; location?: string; employmentType?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const prompt = `Write a job description.

Title: ${body.title}
Location: ${body.location ?? "(not specified)"}
Employment type: ${body.employmentType ?? "full_time"}
Requirements (bullet points):
${body.requirements ?? "(none provided)"}`;

  try {
    const text = await askClaude(prompt, { system: SYSTEM, maxTokens: 1500 });
    return NextResponse.json({ description: text.trim() });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "AI generation failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
