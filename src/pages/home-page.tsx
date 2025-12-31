import { Link } from "react-router-dom";
import { map } from "lodash";

import { PageShell } from "../shared/ui/layout/page-shell";
import { StatusMessage } from "../shared/ui/status-message";
import { StockCard } from "../shared/ui/stock-card";
import { useDailySummaryTop10 } from "../modules/summary/use-daily-summary-top10";

export interface HomePageProps {}

function parsePresetSources(
  presetSourcesJson: string | null | undefined
): Array<{ presetId: string; presetName: string }> {
  if (!presetSourcesJson) return [];
  try {
    const parsed = JSON.parse(presetSourcesJson);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

export function HomePage(_props: HomePageProps): JSX.Element {
  const query = useDailySummaryTop10({ runId: "latest" });

  const isLoading = query.isLoading;
  const isError = query.data?.type === "error";
  const errorMessage = isError ? query.data.error.message : null;
  const stocks = query.data?.type === "success" ? query.data.data : [];

  return (
    <PageShell
      title="쓰반꿀"
      description="오늘의 전체 요약 TOP10 (프리셋 5개 합산)"
    >
      <div className="space-y-4">
        {isLoading && <StatusMessage variant="loading" />}

        {isError && (
          <StatusMessage variant="error" message={errorMessage ?? undefined} />
        )}

        {!isLoading && !isError && stocks.length === 0 && (
          <StatusMessage variant="empty" />
        )}

        {!isLoading && !isError && stocks.length > 0 && (
          <div className="space-y-2">
            {map(stocks, (stock) => (
              <StockCard
                key={stock.ticker}
                rank={stock.rank}
                ticker={stock.ticker}
                score={stock.total_score}
                presetSources={parsePresetSources(stock.preset_sources)}
              />
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:bg-gray-50"
            to="/preset/p1"
          >
            프리셋: 미장
          </Link>
          <Link
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:bg-gray-50"
            to="/preset/p2"
          >
            프리셋: 미국주식
          </Link>
          <Link
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:bg-gray-50"
            to="/preset/p3"
          >
            프리셋: 나스닥
          </Link>
        </div>
      </div>
    </PageShell>
  );
}


