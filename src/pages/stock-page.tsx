import { useParams, Link } from "react-router-dom";
import { map } from "lodash";
import { useState } from "react";

import { PageShell } from "../shared/ui/layout/page-shell";
import { StatusMessage } from "../shared/ui/status-message";
import { Tooltip } from "../shared/ui/tooltip";
import { useStockDetail } from "../modules/stock/use-stock-detail";

export interface StockPageProps {}

const CONFIDENCE_LABELS = {
  high: "높음",
  medium: "보통",
  low: "낮음",
};

const MAPPING_TYPE_LABELS = {
  direct: "직접 연결",
  index: "지수",
  sector: "섹터",
  theme: "테마",
};

const CONFIDENCE_TOOLTIP =
  "신뢰도는 연결 근거가 얼마나 명확한지예요. 투자 판단이 아니라 참고용 표시예요.";

export function StockPage(_props: StockPageProps): JSX.Element {
  const { ticker } = useParams();
  const [showAllEtf, setShowAllEtf] = useState(false);

  const query = useStockDetail({
    runId: "latest",
    ticker: ticker ?? "",
  });

  const isLoading = query.isLoading;
  const isError = query.data?.type === "error";
  const errorMessage = isError ? query.data.error.message : null;
  const detail = query.data?.type === "success" ? query.data.data : null;

  const evidence = detail?.evidence ?? [];
  const tags = detail?.tags ?? [];
  const etfMappings = detail?.etfMappings ?? [];
  const topEtf = etfMappings[0];
  const moreEtfs = etfMappings.slice(1, 3);

  return (
    <PageShell title={ticker ?? "종목 상세"} description="근거, 태그, ETF 정보">
      <div className="space-y-6">
        {isLoading && <StatusMessage variant="loading" />}

        {isError && (
          <StatusMessage variant="error" message={errorMessage ?? undefined} />
        )}

        {!isLoading && !isError && detail && (
          <>
            {/* 근거 3개 */}
            <section>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">
                근거 {evidence.length > 0 && `(${evidence.length}개)`}
              </h2>
              {evidence.length === 0 ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                  근거가 부족할 수 있음
                </div>
              ) : (
                <div className="space-y-3">
                  {map(evidence, (item) => (
                    <div
                      key={item.rank}
                      className="rounded-lg border border-gray-200 bg-white p-4"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                          {item.rank}
                        </span>
                        {item.preset_source && (
                          <span className="text-xs text-gray-500">
                            출처: {item.preset_source}
                          </span>
                        )}
                      </div>
                      <p className="mb-2 text-sm text-gray-700">
                        {item.excerpt}
                      </p>
                      <a
                        href={item.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline"
                      >
                        원문 보기 →
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 태그 */}
            <section>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">태그</h2>
              {tags.length === 0 ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                  태그 없음
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {map(tags, (tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
                    >
                      {tag.tag}
                    </span>
                  ))}
                </div>
              )}
            </section>

            {/* ETF 매핑 */}
            <section>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">
                인버스/숏 ETF 연결
              </h2>
              {etfMappings.length === 0 ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                  추천할 인버스/숏 ETF 없음
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Top 1 */}
                  {topEtf && (
                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-base font-semibold text-blue-900">
                          {topEtf.etf_ticker}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-blue-700">
                            {MAPPING_TYPE_LABELS[topEtf.mapping_type]}
                          </span>
                          <Tooltip content={CONFIDENCE_TOOLTIP}>
                            <span className="cursor-help text-xs text-blue-700 underline decoration-dotted">
                              신뢰도: {CONFIDENCE_LABELS[topEtf.confidence_level]}
                            </span>
                          </Tooltip>
                        </div>
                      </div>
                      <p className="text-sm text-blue-800">{topEtf.rationale}</p>
                    </div>
                  )}

                  {/* 더보기 버튼 */}
                  {moreEtfs.length > 0 && (
                    <>
                      {!showAllEtf && (
                        <button
                          onClick={() => setShowAllEtf(true)}
                          className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          더보기 ({moreEtfs.length}개)
                        </button>
                      )}

                      {showAllEtf &&
                        map(moreEtfs, (etf) => (
                          <div
                            key={etf.rank}
                            className="rounded-lg border border-gray-200 bg-white p-4"
                          >
                            <div className="mb-2 flex items-center justify-between">
                              <span className="text-base font-semibold text-gray-900">
                                {etf.etf_ticker}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-600">
                                  {MAPPING_TYPE_LABELS[etf.mapping_type]}
                                </span>
                                <Tooltip content={CONFIDENCE_TOOLTIP}>
                                  <span className="cursor-help text-xs text-gray-600 underline decoration-dotted">
                                    신뢰도:{" "}
                                    {CONFIDENCE_LABELS[etf.confidence_level]}
                                  </span>
                                </Tooltip>
                              </div>
                            </div>
                            <p className="text-sm text-gray-700">
                              {etf.rationale}
                            </p>
                          </div>
                        ))}
                    </>
                  )}
                </div>
              )}
            </section>
          </>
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


