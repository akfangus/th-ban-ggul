export interface PublicEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

function getViteEnvValue(key: string): string {
  const value = import.meta.env[key] as unknown as string | undefined;
  return value ?? "";
}

export function getPublicEnv(): PublicEnv {
  return {
    supabaseUrl: getViteEnvValue("VITE_SUPABASE_URL"),
    supabaseAnonKey: getViteEnvValue("VITE_SUPABASE_ANON_KEY"),
  };
}

export function hasPublicEnv(): boolean {
  const env = getPublicEnv();
  return Boolean(env.supabaseUrl) && Boolean(env.supabaseAnonKey);
}
