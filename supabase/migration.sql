-- RecruiterAI MVP schema. Run this in your Supabase SQL editor.
-- AI job descriptions + AI resume screening + Kanban pipeline + public careers page.
-- 2 tables, row-level security on both. user_id-owned.
-- Roadmap (scheduling, email sequences, scorecards, diversity, offers, uploads) omitted.

-- 1. Jobs
CREATE TABLE IF NOT EXISTS ra_jobs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  department      TEXT,
  location        TEXT,
  employment_type TEXT NOT NULL DEFAULT 'full_time' CHECK (employment_type IN ('full_time','part_time','contract','internship')),
  requirements    TEXT,
  description     TEXT,
  slug            TEXT UNIQUE NOT NULL DEFAULT replace(gen_random_uuid()::text,'-',''),
  is_published    BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ra_jobs_user ON ra_jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_ra_jobs_slug ON ra_jobs(slug);
ALTER TABLE ra_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ra_jobs_owner" ON ra_jobs FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "ra_jobs_public_read" ON ra_jobs FOR SELECT USING (is_published = true);

-- 2. Candidates
CREATE TABLE IF NOT EXISTS ra_candidates (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id          UUID NOT NULL REFERENCES ra_jobs(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  email           TEXT,
  resume_text     TEXT,
  stage           TEXT NOT NULL DEFAULT 'applied' CHECK (stage IN ('applied','screened','interview','offer','hired','rejected')),
  match_score     INTEGER,
  ai_summary      TEXT,
  source          TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual','careers_page')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ra_candidates_job ON ra_candidates(job_id, stage);
ALTER TABLE ra_candidates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ra_candidates_owner" ON ra_candidates FOR ALL USING (auth.uid() = user_id);
-- Public can apply (insert) to a published job. Cannot read others' candidates.
CREATE POLICY "ra_candidates_public_apply" ON ra_candidates
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM ra_jobs j WHERE j.id = ra_candidates.job_id AND j.is_published = true)
  );
