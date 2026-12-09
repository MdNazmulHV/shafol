import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Lazily created on first submit, never at import time: if the env vars are
// missing, an eager createClient() throws during module evaluation and the
// whole app whitescreens. With lazy creation the page renders and only the
// submit shows an error state (both submit handlers have try/catch).
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!client) {
    const url = import.meta.env.VITE_SUPABASE_URL as string;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
    if (!url || !key) throw new Error('Supabase is not configured.');
    client = createClient(url, key);
  }
  return client;
}
