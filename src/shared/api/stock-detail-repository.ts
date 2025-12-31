import { hasPublicEnv } from "../env/public-env";
import { getSupabaseClient } from "../supabase/supabase-client";
import {
  type ApiResult,
  createErrorResult,
  createSuccessResult,
} from "./api-result";

export interface EvidenceItem {
  rank: number;
  source_url: string;
  excerpt: string;
  preset_source?: string | null;
}

export interface StockTag {
  tag: string;
  confidence: number;
}

export interface EtfMapping {
  rank: number;
  etf_ticker: string;
  mapping_type: "index" | "sector" | "theme" | "direct";
  confidence_level: "high" | "medium" | "low";
  rationale: string;
}

export interface StockDetail {
  evidence: EvidenceItem[];
  tags: StockTag[];
  etfMappings: EtfMapping[];
}

export interface FetchStockDetailParams {
  runId: string;
  ticker: string;
}

export async function fetchStockDetail(
  params: FetchStockDetailParams
): Promise<ApiResult<StockDetail>> {
  if (!hasPublicEnv())
    return createErrorResult("Supabase 환경변수가 설정되지 않았습니다.");

  const supabase = getSupabaseClient();

  // 근거 3개 조회
  const { data: evidenceData, error: evidenceError } = await supabase
    .from("evidence_items")
    .select("rank, source_url, excerpt, preset_source")
    .eq("run_id", params.runId)
    .eq("ticker", params.ticker)
    .order("rank", { ascending: true })
    .limit(3);

  if (evidenceError)
    return createErrorResult("근거 조회에 실패했습니다.", evidenceError);

  // 태그 조회
  const { data: tagsData, error: tagsError } = await supabase
    .from("stock_tags")
    .select("tag, confidence")
    .eq("run_id", params.runId)
    .eq("ticker", params.ticker);

  if (tagsError)
    return createErrorResult("태그 조회에 실패했습니다.", tagsError);

  // ETF 매핑 조회
  const { data: etfData, error: etfError } = await supabase
    .from("etf_mapping_results")
    .select("rank, etf_ticker, mapping_type, confidence_level, rationale")
    .eq("run_id", params.runId)
    .eq("ticker", params.ticker)
    .order("rank", { ascending: true })
    .limit(3);

  if (etfError)
    return createErrorResult("ETF 매핑 조회에 실패했습니다.", etfError);

  return createSuccessResult({
    evidence: (evidenceData ?? []) as EvidenceItem[],
    tags: (tagsData ?? []) as StockTag[],
    etfMappings: (etfData ?? []) as EtfMapping[],
  });
}

