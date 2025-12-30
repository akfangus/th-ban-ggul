# 02. TRD - 쓰반꿀 (v1.5)

## 목표(기술 관점)
- 프론트 개발자가 부담 없이 운영 가능하도록 **백엔드는 최소화**
- **Vercel Cron(배치)** + **Supabase(DB-only)** + **Vite/React 프론트 읽기**로 MVP를 완성
- 데이터는 “오늘 결과를 빠르게 읽기” 최적화(전체요약 TOP10 / 프리셋별 TOP10 / 종목 상세)

## 시스템 아키텍처

```mermaid
flowchart TD
  vercelCron[VercelCron_KST0700] --> job[DailyBatchJob]
  job --> threads[ThreadsSearchAllowed]
  job --> extract[ExtractMentions_TickerEngKor]
  job --> score[Score_MentionsPlusReactions]
  score --> presetTop10[WritePresetTop10]
  score --> agg[AggregateAcrossPresets]
  agg --> dailyTop10[WriteDailyTop10]
  job --> evidence[PickEvidence3]
  job --> etf[MapInverseETF_Top1Top3]
  presetTop10 --> db[(SupabasePostgres)]
  dailyTop10 --> db
  evidence --> db
  etf --> db
  web[DashboardWeb_ViteReact] --> db
```

## 권장 기술 스택(결정 반영)
- **프론트엔드**: Vite + React + TypeScript + TailwindCSS
  - 선택 이유: 대시보드 UI 빠른 구축, 단순한 배포
  - 대안: Next.js(올인원) — MVP에는 과함
- **데이터 조회/캐싱**: @tanstack/react-query
  - 선택 이유: “오늘 결과” 읽기 캐시/상태 처리 표준화
- **DB(저장소)**: Supabase(Postgres)
  - 사용 범위: **DB만 사용**(Auth/Edge/스케줄은 MVP에서 사용하지 않음)
- **배치 실행**: Vercel Cron
  - 스케줄: **KST 07:00**(UTC 22:00) — `vercel.json` 기준
- **날짜/시간**: dayjs(UTC + timezone)
- **유틸**: lodash(필요한 함수만 부분 import)

## 비기능 요구사항
- **성능**
  - 홈은 “오늘 전체요약 TOP10”을 **1회 조회로** 렌더링 가능해야 함
  - 상세는 “근거3/태그/ETF”를 **2~3회 이내** 조회로 구성(또는 서버 뷰로 단축)
- **가용성**
  - 배치 실패 시에도 **마지막 성공 결과**를 보여줘야 함
- **보안**
  - DB 쓰기는 배치(서버)만 수행
  - `SUPABASE_SERVICE_ROLE_KEY`는 서버(Vercel) 환경변수로만 보관
  - 크론 엔드포인트는 `CRON_SECRET`으로 보호(선택)
- **컴플라이언스**
  - Threads는 **공식/허용 방식만** 사용(불확실성 존재)

## 데이터 집계 규칙(고정)
- **집계 기간**: KST 전날 07:00 ~ 오늘 07:00(24h)
- **프리셋**: 5개 전부 실행
- **랭킹**
  - 프리셋별 TOP10 저장
  - 종목 단위로 프리셋 점수 합산 → 전체요약 TOP10 저장
- **근거**: 종목당 3개(부족 시 “근거 부족” 안내)

## 인버스/숏 ETF 연결 규칙(고정)
- 기본: Top1 + 근거 1줄 + 타입(지수/섹터/테마) + 신뢰도(높음/보통/낮음)
- 더보기: Top3 후보(최대 3개) + 각 근거/타입/신뢰도
- 없음: “추천할 인버스/숏 ETF 없음”
- 툴팁(고정 문구): “신뢰도는 연결 근거가 얼마나 명확한지예요. 투자 판단이 아니라 참고용 표시예요.”

## 데이터베이스 요구사항(원칙)
- 오늘 결과를 읽는 조회가 핵심이므로:
  - `run_id`(오늘 실행) 기준으로 조회가 쉽게 설계
  - TOP10 고정이므로 랭킹은 `rank` 컬럼으로 정렬 가능해야 함
- 프리셋 합산 랭킹이 핵심이므로:
  - 종목별 합산 점수(`total_score`)와 소스 프리셋 목록(`preset_sources`) 보관

## 접근 제어(최소)
- **Visitor**: 공개 읽기
- **Writer(배치)**: 서버에서만 쓰기(서비스 롤 키 사용)
- Admin UI/인증은 후순위(필요할 때만 추가)

## 장점/단점
- 장점: 백엔드 최소(프론트 개발자 친화), 운영 단순(크론+DB)
- 단점: Threads 접근 정책 변경 리스크, 종목 추출(한글/영문)로 오인식 가능

## 더 좋은 방법(차선책)
- 합산 랭킹에서 프리셋 간 데이터량 편차가 커질 경우:
  - 합산 전에 프리셋 점수를 “프리셋 내부 0~1 스케일”로 정규화(후순위)


