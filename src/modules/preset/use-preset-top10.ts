import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import {
  fetchPresetTop10,
  type PresetTop10Row,
} from "../../shared/api/preset-top10-repository";
import type { ApiResult } from "../../shared/api/api-result";

export interface UsePresetTop10Params {
  runId: string;
  presetId: string;
}

export function usePresetTop10(
  params: UsePresetTop10Params
): UseQueryResult<ApiResult<PresetTop10Row[]>> {
  return useQuery({
    queryKey: ["preset_top10", params.runId, params.presetId],
    queryFn: () => fetchPresetTop10(params),
  });
}

