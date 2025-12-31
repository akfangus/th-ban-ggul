import { Link } from "react-router-dom";
import { PresetBadge } from "./preset-badge";

export interface StockCardProps {
  rank: number;
  ticker: string;
  score: number;
  presetSources?: Array<{ presetId: string; presetName: string }>;
}

export function StockCard({
  rank,
  ticker,
  score,
  presetSources,
}: StockCardProps): JSX.Element {
  return (
    <Link
      to={`/stock/${ticker}`}
      className="block rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
            {rank}
          </div>
          <div>
            <div className="text-base font-semibold text-gray-900">
              {ticker}
            </div>
            <div className="text-sm text-gray-500">점수: {score.toFixed(1)}</div>
          </div>
        </div>
        {presetSources && presetSources.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {presetSources.map((source) => (
              <PresetBadge
                key={source.presetId}
                presetId={source.presetId}
                presetName={source.presetName}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

