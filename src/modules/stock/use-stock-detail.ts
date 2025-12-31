import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import {
  fetchStockDetail,
  type StockDetail,
} from "../../shared/api/stock-detail-repository";
import type { ApiResult } from "../../shared/api/api-result";

export interface UseStockDetailParams {
  runId: string;
  ticker: string;
}

export function useStockDetail(
  params: UseStockDetailParams
): UseQueryResult<ApiResult<StockDetail>> {
  return useQuery({
    queryKey: ["stock_detail", params.runId, params.ticker],
    queryFn: () => fetchStockDetail(params),
  });
}

