import { hasPublicEnv } from "../env/public-env";
import { getSupabaseClient } from "../supabase/supabase-client";
import {
  type ApiResult,
  createErrorResult,
  createSuccessResult,
} from "./api-result";

export interface DailyTop10Row {
  ticker: string;
  rank: number;
  total_score: number;
  preset_sources?: string | null;
}

export interface FetchDailyTop10Params {
  runId: string;
}

export async function fetchDailyTop10(
  params: FetchDailyTop10Params
): Promise<ApiResult<DailyTop10Row[]>> {
  if (!hasPublicEnv())
    return createErrorResult(
      "Supabase 환경변수가 설정되지 않았습니다. docs/env.md를 참고해서 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY를 설정해주세요."
    );

  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("daily_summary_top10")
    .select("ticker, rank, total_score, preset_sources")
    .eq("run_id", params.runId)
    .order("rank", { ascending: true })
    .limit(10);

  if (error)
    return createErrorResult("daily_summary_top10 조회에 실패했습니다.", error);

  return createSuccessResult((data ?? []) as DailyTop10Row[]);
}
