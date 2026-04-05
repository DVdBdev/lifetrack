import { createBrowserClient } from "@supabase/ssr";

/** Singleton browser Supabase client — safe to call in Client Components. */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
