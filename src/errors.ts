import type { AxiosError } from "axios";

export class PayIslandApiError extends Error {
  public readonly statusCode?: number;
  public readonly code?: string;
  public readonly data?: unknown;

  constructor(
    message: string,
    options: {
      statusCode?: number;
      code?: string;
      data?: unknown;
      cause?: unknown;
    } = {},
  ) {
    super(message);
    this.name = "PayIslandApiError";
    this.statusCode = options.statusCode;
    this.code = options.code;
    this.data = options.data;

    if (options.cause !== undefined) {
      this.cause = options.cause;
    }
  }
}

interface ApiErrorPayload {
  message?: string;
  error?: string;
  code?: string;
  [key: string]: unknown;
}

export function toPayIslandApiError(
  error: AxiosError<ApiErrorPayload>,
): PayIslandApiError {
  const statusCode = error.response?.status;
  const data = error.response?.data;
  const message =
    data?.message ??
    data?.error ??
    error.message ??
    "PayIsland API request failed";

  return new PayIslandApiError(message, {
    statusCode,
    code: data?.code ?? error.code,
    data,
    cause: error,
  });
}
