import type { ApiExceptionDetails } from "./api.types";

export interface ExceptionOptions {
  cause?: unknown;
  context?: Record<string, unknown>;
}

export interface UiActionExceptionDetails {
  selector?: string;
  action?: string;
}

export type ApiExceptionOptions = ApiExceptionDetails;
