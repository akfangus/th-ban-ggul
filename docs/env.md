# 환경변수

`VITE_SUPABASE_URL`과 `VITE_SUPABASE_ANON_KEY`를 로컬/배포 환경에 설정합니다.

예시:

- `VITE_SUPABASE_URL`: `https://<project>.supabase.co`
- `VITE_SUPABASE_ANON_KEY`: (Supabase 프로젝트의 anon key)

## 서버(배치)용 환경변수(Vercel Cron)

`api/cron/daily-batch`는 Supabase에 쓰기를 해야 하므로 서버 환경변수로 아래를 추가합니다.

- `SUPABASE_URL`: `https://<project>.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase 프로젝트의 service role key
- `CRON_SECRET`: (선택) 크론 호출을 보호하기 위한 시크릿
  - 설정하면 요청 헤더 `x-cron-secret`가 일치해야만 실행됩니다.

## 스케줄(시간대)

`vercel.json`의 크론 스케줄은 UTC 기준입니다.

현재 설정은 `0 22 * * *` (UTC 22:00)이며, 이는 **KST 07:00**에 해당합니다.
