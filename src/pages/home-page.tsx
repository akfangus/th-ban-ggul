import { Link } from "react-router-dom";

import { PageShell } from "../shared/ui/layout/page-shell";
import { useDailySummaryTop10 } from "../modules/summary/use-daily-summary-top10";

export interface HomePageProps {}

export function HomePage(_props: HomePageProps): JSX.Element {
  const query = useDailySummaryTop10({ runId: "latest" });

  const errorMessage =
    query.data?.type === "error" ? query.data.error.message : null;

  return (
    <PageShell
      title="쓰반꿀"
      description="오늘의 전체 요약 TOP10 (프리셋 5개 합산)"
    >
      <div className="space-y-4">
        {query.isLoading ? (
          <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600">
            불러오는 중...
          </div>
        ) : errorMessage ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600">
            다음 단계에서 `runId=latest` 해석(마지막 성공 runId 포인터)을
            Supabase에 추가하고, 여기서 실제 TOP10을 렌더링합니다.
          </div>
        )}

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:bg-gray-50"
            to="/preset/p1"
          >
            프리셋 탭 예시로 이동
          </Link>
          <Link
            className="rounded-lg border border-gray-200 bg-white p-3 text-sm hover:bg-gray-50"
            to="/stock/TSLA"
          >
            종목 상세 예시로 이동
          </Link>
        </div>
      </div>
    </PageShell>
  );
}


