import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getPublicEnv } from "../env/public-env";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (cachedClient) return cachedClient;

  const env = getPublicEnv();
  cachedClient = createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: false,
    },
  });

  return cachedClient;
}
