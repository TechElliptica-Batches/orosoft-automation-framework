import type { ApiResponseBody, ParsedApiResponse } from "../../types/api.types";
import { ApiException } from "../../exceptions/customExceptions";

export function assertApiSuccess<T>(
  result: ParsedApiResponse<T> | null | undefined,
  message = "Expected successful API response"
): T {
  if (!result || typeof result.body !== "object" || result.body?.data === undefined) {
    throw new ApiException(message, { body: result?.body ?? null });
  }
  return result.body.data as T;
}

export function assertErrorCode(error: unknown, expectedCode: string): void {
  const apiError = error as ApiException;
  const body = apiError.body as ApiResponseBody | null | undefined;
  const contextBody = apiError.context?.body as ApiResponseBody | undefined;
  const code = body?.error?.code || contextBody?.error?.code;

  if (code !== expectedCode) {
    throw new ApiException(`Expected error code ${expectedCode} but got ${code}`, {
      body: body ?? contextBody ?? null
    });
  }
}
