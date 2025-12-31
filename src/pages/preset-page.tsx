import { useParams, Link } from "react-router-dom";
import { map } from "lodash";

import { PageShell } from "../shared/ui/layout/page-shell";
import { StatusMessage } from "../shared/ui/status-message";
import { StockCard } from "../shared/ui/stock-card";
import { usePresetTop10 } from "../modules/preset/use-preset-top10";
import { PRESETS, getPresetName } from "../shared/constants/presets";

export interface PresetPageProps {}

export function PresetPage(_props: PresetPageProps): JSX.Element {
  const { presetId } = useParams();
  const query = usePresetTop10({
    runId: "latest",
    presetId: presetId ?? "",
  });

  const isLoading = query.isLoading;
  const isError = query.data?.type === "error";
  const errorMessage = isError ? query.data.error.message : null;
  const stocks = query.data?.type === "success" ? query.data.data : [];

  const presetName = getPresetName(presetId ?? "");

  return (
    <PageShell
      title={`${presetName} TOP10`}
      description="프리셋별 화두 종목"
    >
      <div className="space-y-4">
        {/* 프리셋 탭 네비게이션 */}
        <div className="flex flex-wrap gap-2">
          {map(PRESETS, (preset) => {
            const isActive = preset.id === presetId;
            return (
              <Link
                key={preset.id}
                to={`/preset/${preset.id}`}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {preset.name}
              </Link>
            );
          })}
        </div>

        {/* 데이터 표시 */}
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
                score={stock.score}
              />
            ))}
          </div>
        )}

        {/* 홈으로 돌아가기 */}
        <div className="mt-8">
          <Link
            to="/"
            className="inline-block rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm hover:bg-gray-50"
          >
            ← 전체 요약으로 돌아가기
          </Link>
        </div>
      </div>
    </PageShell>
  );
}


