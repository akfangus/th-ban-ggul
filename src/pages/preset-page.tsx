import { useParams } from "react-router-dom";

import { PageShell } from "../shared/ui/layout/page-shell";

export interface PresetPageProps {}

export function PresetPage(_props: PresetPageProps): JSX.Element {
  const { presetId } = useParams();

  return (
    <PageShell title="프리셋 TOP10" description={`presetId: ${presetId ?? "-"}`}>
      <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600">
        다음 단계에서 Supabase의 `preset_top10`를 presetId로 조회해서 TOP10을
        렌더링합니다.
      </div>
    </PageShell>
  );
}


