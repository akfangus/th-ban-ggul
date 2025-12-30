---
name: 쓰반꿀 실행 계획
overview: Vercel Cron(매일 KST 07:00)으로 Threads 대분류 5개를 수집해 종목을 추출/점수화하고, Supabase(DB-only)에 프리셋별 TOP10과 합산 TOP10 및 근거/ETF 매핑을 저장한 뒤, Vite+React 대시보드에서 이를 읽어 보여준다.
---

# 쓰반꿀(v1.5) 개발 착수 계획

## 목표/고정 스펙(SSOT)

- **입력(프리셋 5개, 매일 전부 실행)**: `미장`, `미국주식 OR 미국 주식 OR US주식`, `나스닥 OR NASDAQ`, `S&P500 OR SP500 OR SPX`, `실적 OR 어닝 OR earnings`
- **집계 기간**: **KST 전날 07:00 ~ 오늘 07:00(24h)**
- **랭킹**: **전체 요약 TOP10(프리셋 점수 합산)** + **프리셋별 TOP10**
- **근거**: 종목당 **3개 고정**(부족 시 안내)
- **ETF**: 기본 **Top1** + 더보기 **Top3**(근거 1줄/타입(지수·섹터·테마)/신뢰도(높음·보통·낮음) + 툴팁 고정 문구)
- **갱신**: **매일 KST 07:00**, Vercel Cron
- **제약**: Threads는 **공식/허용 방식만**(가능하다고 가정하고 진행)
- **기술/운영**: **Vite+React+bun + Tailwind**, **Supabase는 DB만 최소 사용**, 배치는 **Vercel Cron**이 수행

## 아키텍처(개발 착수용)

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
  presetTop10 --> db[(SupabaseDB)]
  dailyTop10 --> db
  evidence --> db
  etf --> db
  web[DashboardWeb_ViteReact] --> db
```

## 구현 마일스톤/체크리스트(바로 착수)

### M0: 리포/환경 초기화

- Vite + React + TypeScript 프로젝트 생성(번들/패키지: bun)
- Tailwind 설정(대시보드 레이아웃 중심)
- 환경변수 설계(클라이언트/서버 분리): Supabase URL/KEY, 배치용 비밀값
- 기본 라우트 구성: `/`(전체요약), `/preset/:id`(프리셋탭), `/stock/:ticker`(상세)

### M1: Supabase(DB-only) 스키마 최소 세팅

- 테이블 최소 세트 설계 및 생성
- `keyword_presets`(5개 고정값 seed)
- `daily_runs`(runDate, status, windowStart, windowEnd)
- `stocks`(ticker, name, aliases)
- `preset_top10`(runId, presetId, ticker, rank, score, presetScore)
- `daily_top10`(runId, ticker, rank, totalScore, presetSources)
- `evidence_items`(runId, ticker, rank(1..3), sourceUrl, excerpt)
- `stock_tags`(runId, ticker, tag, confidence)
- `etf_mapping_results`(runId, ticker, rank(1..3), etfTicker, mappingType, confidenceLevel, rationale)
- 읽기 최적화: “오늘 runId로 한 번에 읽는” 뷰/쿼리 패턴 결정

### M2: 배치(데이터 파이프라인) — Vercel Cron

- Vercel Cron 스케줄: **KST 07:00**
- 배치 작업(논리) 구현
- 프리셋 5개를 순회 수집
- 게시글 텍스트에서 종목 언급 추출(티커/영문/한글)
- 종목 점수 계산(언급 + 반응 가중치)
- 프리셋별 TOP10 저장
- 종목 단위로 프리셋 점수 합산 → 전체 요약 TOP10 저장
- 종목별 근거 3개 선정(서로 다른 프리셋 출처 우선)
- 인버스/숏 ETF 매핑: 기본 Top1, 후보 Top3 + 근거/타입/신뢰도
- 실패/부분 성공 처리
  - run status 기록
  - 실패 시 “마지막 성공 runId”를 프론트가 조회 가능하도록 포인터 저장(예: `latest_success_run` 개념)

### M3: 프론트 대시보드(UI)

- **전체 요약 TOP10** 화면
  - 종목 카드: 순위/이름/티커/프리셋 배지(출처)
- **프리셋 탭** 화면(P1~P5)
  - 프리셋별 TOP10
- **종목 상세** 화면
  - 근거 3개(링크+1줄 요약)
  - 태그
  - ETF Top1 기본 노출 + ‘더보기’로 Top3
  - 신뢰도 툴팁 고정 문구: “신뢰도는 연결 근거가 얼마나 명확한지예요. 투자 판단이 아니라 참고용 표시예요.”
- 상태 UX
  - 로딩/빈 결과/갱신 실패(마지막 성공 결과 표시) 문구 표준화

### M4: 운영 최소화(공개 서비스 가능)

- 쓰기 경로 보호: 배치만 DB 쓰기(키는 서버 환경변수)
- 공개 읽기 정책(필요 시 나중에 Auth 추가)
- 관측/로그: 배치 실행 결과(run status) 확인 페이지(간단) 또는 로그 접근 경로

### M5: 릴리즈 준비

- 배치/읽기 재현성 검증
  - 같은 집계 기간에서 결과가 재현되는지
  - TOP10/근거3/ETF Top1/Top3 규칙이 깨지지 않는지
- 배포
  - 프론트(Vercel)
  - 배치(Cron)

## 산출물(개발자가 바로 쓰는 Acceptance Criteria)

- **배치**는 매일 KST 07:00에 프리셋 5개를 전부 처리한다.
- 결과로 **프리셋별 TOP10**과 **합산 TOP10**을 저장한다.
- **전체 요약 TOP10**은 종목별 **프리셋 점수 합산**으로 산출한다.
- 종목 상세에는 **근거 링크 3개**(부족 시 안내)를 제공한다.
- ETF는 **Top1 기본 + 더보기 Top3**(근거/타입/신뢰도)이며, 없으면 “없음”을 명확히 표시한다.

## 리스크/완화(최소)

- Threads 공식 접근이 제한될 수 있음 → 데이터 소스 모듈을 교체 가능하게 유지(후속으로 수동 입력 모드 전환 가능).
