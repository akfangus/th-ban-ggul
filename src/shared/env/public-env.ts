export interface PublicEnv {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

function getViteEnvValue(key: string): string {
  const value = import.meta.env[key] as unknown as string | undefined;
  if (!value) {
    throw new Error(
      `환경변수 ${key}가 설정되지 않았습니다. .env.local 파일을 확인해주세요.`
    );
  }
  return value;
}

export function getPublicEnv(): PublicEnv {
  return {
    supabaseUrl: getViteEnvValue("VITE_SUPABASE_URL"),
    supabaseAnonKey: getViteEnvValue("VITE_SUPABASE_ANON_KEY"),
  };
}

export function hasPublicEnv(): boolean {
  try {
    const env = getPublicEnv();
    return Boolean(env.supabaseUrl) && Boolean(env.supabaseAnonKey);
  } catch {
    return false;
  }
}
