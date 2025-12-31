import { hasPublicEnv } from "../env/public-env";
import { getSupabaseClient } from "../supabase/supabase-client";
import {
  type ApiResult,
  createErrorResult,
  createSuccessResult,
} from "./api-result";

export interface PresetTop10Row {
  ticker: string;
  rank: number;
  score: number;
}

export interface FetchPresetTop10Params {
  runId: string;
  presetId: string;
}

export async function fetchPresetTop10(
  params: FetchPresetTop10Params
): Promise<ApiResult<PresetTop10Row[]>> {
  if (!hasPublicEnv())
    return createErrorResult(
      "Supabase 환경변수가 설정되지 않았습니다."
    );

  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("preset_top10")
    .select("ticker, rank, score")
    .eq("run_id", params.runId)
    .eq("preset_id", params.presetId)
    .order("rank", { ascending: true })
    .limit(10);

  if (error)
    return createErrorResult("preset_top10 조회에 실패했습니다.", error);

  return createSuccessResult((data ?? []) as PresetTop10Row[]);
}

