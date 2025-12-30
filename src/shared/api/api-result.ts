export interface ApiError {
  message: string;
  cause?: unknown;
}

export type ApiResult<T> =
  | { type: "success"; data: T }
  | { type: "error"; error: ApiError };

export function createSuccessResult<T>(data: T): ApiResult<T> {
  return { type: "success", data };
}

export function createErrorResult(
  message: string,
  cause?: unknown
): ApiResult<never> {
  return { type: "error", error: { message, cause } };
}
