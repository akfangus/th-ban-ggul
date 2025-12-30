import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import {
  fetchDailyTop10,
  type DailyTop10Row,
} from "../../shared/api/daily-top10-repository";
import type { ApiResult } from "../../shared/api/api-result";

export interface UseDailySummaryTop10Params {
  runId: string;
}

export function useDailySummaryTop10(
  params: UseDailySummaryTop10Params,
): UseQueryResult<ApiResult<DailyTop10Row[]>> {
  return useQuery({
    queryKey: ["daily_top10", params.runId],
    queryFn: () => fetchDailyTop10({ runId: params.runId }),
  });
}


