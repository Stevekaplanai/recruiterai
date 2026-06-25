export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "14.5" };
  public: {
    Tables: {
      ra_jobs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          department: string | null;
          location: string | null;
          employment_type: string;
          requirements: string | null;
          description: string | null;
          slug: string;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          title: string;
          department?: string | null;
          location?: string | null;
          employment_type?: string;
          requirements?: string | null;
          description?: string | null;
          slug?: string;
          is_published?: boolean;
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          department?: string | null;
          location?: string | null;
          employment_type?: string;
          requirements?: string | null;
          description?: string | null;
          slug?: string;
          is_published?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      ra_candidates: {
        Row: {
          id: string;
          job_id: string;
          user_id: string;
          name: string;
          email: string | null;
          resume_text: string | null;
          stage: string;
          match_score: number | null;
          ai_summary: string | null;
          source: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          job_id: string;
          user_id: string;
          name: string;
          email?: string | null;
          resume_text?: string | null;
          stage?: string;
          match_score?: number | null;
          ai_summary?: string | null;
          source?: string;
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          email?: string | null;
          resume_text?: string | null;
          stage?: string;
          match_score?: number | null;
          ai_summary?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

type T = Database["public"]["Tables"];
export type Job = T["ra_jobs"]["Row"];
export type Candidate = T["ra_candidates"]["Row"];

export type Stage = "applied" | "screened" | "interview" | "offer" | "hired" | "rejected";
export const STAGES: Stage[] = ["applied", "screened", "interview", "offer", "hired", "rejected"];
export const STAGE_LABEL: Record<Stage, string> = {
  applied: "Applied",
  screened: "Screened",
  interview: "Interview",
  offer: "Offer",
  hired: "Hired",
  rejected: "Rejected",
};
