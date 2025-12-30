export interface CronAuthResult {
  isAuthorized: boolean;
  reason?: string;
}

export function verifyCronAuth(request: Request): CronAuthResult {
  const expected = process.env.CRON_SECRET;
  if (!expected) return { isAuthorized: true };

  const provided = request.headers.get("x-cron-secret");
  if (provided !== expected)
    return { isAuthorized: false, reason: "Invalid x-cron-secret" };

  return { isAuthorized: true };
}


