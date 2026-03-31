/**
 * Generated-friendly type definition for the LifeTrack Supabase schema.
 * Run `supabase gen types typescript` to regenerate from your live schema.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type CategoryType =
  | 'food'
  | 'workout'
  | 'work'
  | 'gaming'
  | 'walking'
  | 'jogging'
  | 'intimacy'
  | 'relationship'
  | 'restaurant'
  | 'shift'
  | 'coding'
  | 'selfcare'
  | 'other';

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          created_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          type: CategoryType;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          type: CategoryType;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          type?: CategoryType;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      category_type: CategoryType;
    };
  };
}
