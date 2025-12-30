import { dayjs } from "../_shared/dayjs";
import { verifyCronAuth } from "../_shared/cron-auth";
import { getSupabaseAdminClient } from "../_shared/supabase-admin";

interface BatchWindow {
  windowStartIso: string;
  windowEndIso: string;
}

function getKstDailyWindow(): BatchWindow {
  const nowKst = dayjs().tz("Asia/Seoul");
  const windowEndKst = nowKst.startOf("day").hour(7);

  const hasPassed0700 = nowKst.isAfter(windowEndKst);
  const effectiveEndKst = hasPassed0700
    ? windowEndKst
    : windowEndKst.subtract(1, "day");

  const windowStartKst = effectiveEndKst.subtract(1, "day");

  return {
    windowStartIso: windowStartKst.toISOString(),
    windowEndIso: effectiveEndKst.toISOString(),
  };
}

function createJsonResponse(body: unknown, status: number = 200): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export default async function handler(request: Request): Promise<Response> {
  const auth = verifyCronAuth(request);
  if (!auth.isAuthorized) return createJsonResponse({ error: auth.reason }, 401);

  const window = getKstDailyWindow();

  // NOTE:
  // - 여기서 Threads 공식/허용 방식으로 프리셋 5개를 전부 수집합니다.
  // - 게시글 본문에서 종목 언급(티커/영문/한글)을 추출합니다.
  // - 언급+반응 가중치로 프리셋별 TOP10을 만들고,
  //   프리셋 점수 합산으로 전체 요약 TOP10을 만듭니다.
  // - 근거 3개 / ETF Top1+Top3(근거/타입/신뢰도)까지 Supabase에 저장합니다.

  const supabase = getSupabaseAdminClient();

  // 최소 동작 확인용: run 레코드만 적재(스키마는 이후 M1에서 확정)
  const { data, error } = await supabase
    .from("daily_runs")
    .insert({
      runDate: dayjs().tz("Asia/Seoul").format("YYYY-MM-DD"),
      status: "started",
      windowStart: window.windowStartIso,
      windowEnd: window.windowEndIso,
    })
    .select()
    .maybeSingle();

  if (error) return createJsonResponse({ error }, 500);

  return createJsonResponse({
    ok: true,
    window,
    run: data ?? null,
    note: "현재는 스켈레톤입니다. 다음 단계에서 프리셋 5개 순회/합산 TOP10/근거3/ETF 매핑을 구현합니다.",
  });
}


