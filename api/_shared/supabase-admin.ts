import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseAdminEnv {
  url: string;
  serviceRoleKey: string;
}

function getSupabaseAdminEnv(): SupabaseAdminEnv {
  const url = process.env.SUPABASE_URL ?? "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  return { url, serviceRoleKey };
}

let cachedAdminClient: SupabaseClient | null = null;

export function getSupabaseAdminClient(): SupabaseClient {
  if (cachedAdminClient) return cachedAdminClient;

  const env = getSupabaseAdminEnv();
  if (!env.url || !env.serviceRoleKey)
    throw new Error(
      "Missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY in server environment.",
    );

  cachedAdminClient = createClient(env.url, env.serviceRoleKey, {
    auth: {
      persistSession: false,
    },
  });

  return cachedAdminClient;
}


