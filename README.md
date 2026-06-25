# RecruiterAI

An applicant tracking system you actually own. The open-source alternative to Greenhouse.

Greenhouse charges up to 25,000 dollars a year for an ATS that cannot even read a resume. Underneath, recruiting software is jobs, candidates, and a pipeline. This one adds the part the incumbents charge the most for and still do worst: Claude writes the job description, scores every candidate against the role, and you run the whole pipeline. Built with Next.js, Supabase, and Claude. Fork it and run your own.

Built in public as part of **[The Vibe Stack](https://thevibestacknews.com)** — the newsletter where I rebuild a $100K enterprise SaaS tool every week and give you the repo. One build. One teardown. Every week.

**[Subscribe at thevibestacknews.com](https://thevibestacknews.com)** to get the next build.

---

![RecruiterAI public careers page](docs/screenshot-careers.png)

![RecruiterAI home](docs/screenshot-home.png)

---

## What it does (MVP)

- **AI job descriptions.** Enter a few bullet requirements. Claude writes the full, inclusive job description.
- **AI resume screening.** Paste a resume. Get a 0 to 100 match score and a summary of strengths, gaps, and fit. Candidates scoring 75+ auto-advance to Screened.
- **Kanban pipeline.** Applied, screened, interview, offer, hired, rejected. Move candidates through your stages.
- **Public careers page.** Every published job gets a clean public link at `/careers/[slug]`. No login for applicants.

## What is on the roadmap (in the full PRD, not the MVP)

Calendar scheduling, automated email sequences, structured interview scorecards, diversity analytics, AI offer-letter generation, resume file uploads, job-board syndication, AI sourcing.

---

## Run it yourself

You need a free [Supabase](https://supabase.com) project and an [Anthropic API key](https://console.anthropic.com).

### 1. Clone and install

```
git clone <this repo>
cd recruiterai
npm install
```

### 2. Create the database

In your Supabase project's SQL editor, run `supabase/migration.sql`. It creates 2 tables with row-level security.

### 3. Set your environment

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
ANTHROPIC_API_KEY=sk-ant-your-key
```

The Anthropic key powers the job-description and resume-screening features. Everything else works without it.

### 4. Run

```
npm run dev
```

Open http://localhost:3000. Sign in at `/login`, create a job, generate the description with AI, publish it, then add candidates and screen their resumes.

### 5. (Optional) Smoke test

```
npm run build && npm run start
npm run smoke
```

---

## The stack

- Next.js 16 (App Router) + React 19
- Supabase (Postgres + auth + row-level security)
- Claude (writes job descriptions, screens resumes)
- Tailwind CSS

## Notes on security

Row-level security is on for both tables. The public can read only published jobs. Candidate data is private to the owner. The anon key is public by design (RLS does the protecting).

## License

MIT. Fork it, ship it, run your own.

---

## Want the next one?

I rebuild a different enterprise SaaS tool every week and hand you the repo. Greenhouse this week. Something that costs $100K+ next week.

**[Subscribe to The Vibe Stack at thevibestacknews.com](https://thevibestacknews.com)**
