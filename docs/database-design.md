# 04. Database Design - 쓰반꿀 (v1.5)

## 설계 원칙
- 조회는 “오늘 결과” 중심(전체요약 TOP10 / 프리셋별 TOP10 / 종목 상세)
- 배치는 하루 1회이며, 결과는 `run_id`로 고정해 **재현성**을 확보
- 프리셋 합산 랭킹을 1차 제품으로 제공(점수 합산 규칙 고정)

## Mermaid ERD

```mermaid
erDiagram
  KEYWORD_PRESET ||--o{ DAILY_RUN : triggers
  DAILY_RUN ||--o{ PRESET_TOP10 : produces
  DAILY_RUN ||--o{ DAILY_SUMMARY_TOP10 : produces
  STOCK ||--o{ PRESET_TOP10 : ranked
  STOCK ||--o{ DAILY_SUMMARY_TOP10 : ranked
  STOCK ||--o{ EVIDENCE_ITEM : has
  STOCK ||--o{ STOCK_TAG : labeled
  STOCK ||--o{ ETF_MAPPING_RESULT : maps
  ETF ||--o{ ETF_MAPPING_RESULT : candidate

  KEYWORD_PRESET {
    string id
    string name
    string queryText
    boolean isActive
  }

  DAILY_RUN {
    string id
    date runDate
    string status
    datetime windowStart
    datetime windowEnd
    datetime createdAt
  }

  STOCK {
    string ticker
    string name
    string market
    string aliases
  }

  PRESET_TOP10 {
    string id
    string runId
    string presetId
    string ticker
    int rank
    float score
  }

  DAILY_SUMMARY_TOP10 {
    string id
    string runId
    string ticker
    int rank
    float totalScore
    string presetSources
  }

  EVIDENCE_ITEM {
    string id
    string runId
    string ticker
    int rank
    string sourceUrl
    string excerpt
  }

  STOCK_TAG {
    string id
    string runId
    string ticker
    string tag
    float confidence
  }

  ETF {
    string ticker
    string name
    string category
  }

  ETF_MAPPING_RESULT {
    string id
    string runId
    string ticker
    int rank
    string etfTicker
    string mappingType
    string confidenceLevel
    string rationale
  }
```

## 조회 패턴(요약)
- 홈: `run_id` 기준 `daily_summary_top10` TOP10
- 프리셋 탭: `run_id + preset_id` 기준 `preset_top10` TOP10
- 상세: `run_id + ticker` 기준으로
  - `evidence_item` rank 1..3
  - `stock_tag`
  - `etf_mapping_result` rank 1..3


