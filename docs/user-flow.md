# 03. User Flow - 쓰반꿀 (v1.5)

## 핵심 사용자 여정

```mermaid
flowchart TD
  open[OpenDashboard] --> summary[ViewDailySummaryTop10]
  summary --> badges[SeePresetBadges]
  summary --> stockDetail[OpenStockDetail]
  stockDetail --> evidence3[SeeEvidence3LinksAndSummary]
  stockDetail --> tags[SeeTagsThemes]
  stockDetail --> etfTop1[SeeETFTop1Default]
  etfTop1 --> expand[ExpandETFList]
  expand --> etfTop3[SeeETFTop3Candidates]
  summary --> presetTab[OpenPresetTabTop10]
  presetTab --> stockDetail
  stockDetail --> leave[LeaveAndReturnTomorrow]
```

## 실패/예외 플로우(요약)
- 배치 실패: “마지막 성공 결과 표시” + 갱신 실패 안내
- 데이터 부족: TOP10 미만/근거 3개 미만이면 가능한 만큼 표시 + “부족” 안내
- ETF 없음: “추천할 인버스/숏 ETF 없음” 명확히 표시


