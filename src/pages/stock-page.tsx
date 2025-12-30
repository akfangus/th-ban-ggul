import { useParams } from "react-router-dom";

import { PageShell } from "../shared/ui/layout/page-shell";

export interface StockPageProps {}

export function StockPage(_props: StockPageProps): JSX.Element {
  const { ticker } = useParams();

  return (
    <PageShell title="종목 상세" description={`ticker: ${ticker ?? "-"}`}>
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600">
          다음 단계에서 Supabase에서 아래를 읽어옵니다:
          <ul className="mt-2 list-disc pl-5">
            <li>근거 3개 (evidence_items)</li>
            <li>태그 (stock_tags)</li>
            <li>ETF Top1 + 더보기 Top3 (etf_mapping_results)</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}


