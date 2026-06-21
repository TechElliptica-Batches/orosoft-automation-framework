import type { ApiExceptionDetails } from "../types/api.types";
import type { ExceptionOptions, UiActionExceptionDetails } from "../types/exceptions.types";

export class BaseAutomationException extends Error {
  readonly context: Record<string, unknown>;

  constructor(message: string, options: ExceptionOptions = {}) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = new.target.name;
    this.context = options.context ?? {};
  }

  toJSON(): { name: string; message: string; context: Record<string, unknown> } {
    return {
      name: this.name,
      message: this.message,
      context: this.context
    };
  }
}

export class ConfigurationException extends BaseAutomationException {}

export class TestDataException extends BaseAutomationException {}

export class ApiException extends BaseAutomationException {
  readonly status?: number;
  readonly body?: ApiExceptionDetails["body"];
  readonly endpoint?: string;
  readonly method?: ApiExceptionDetails["method"];

  constructor(message: string, details: ApiExceptionDetails = {}) {
    super(message, {
      context: { status: details.status, body: details.body, endpoint: details.endpoint, method: details.method }
    });
    this.status = details.status;
    this.body = details.body;
    this.endpoint = details.endpoint;
    this.method = details.method;
  }
}

export class AuthenticationException extends ApiException {
  constructor(message = "Authentication failed", details: ApiExceptionDetails = {}) {
    super(message, details);
  }
}

export class ValidationException extends ApiException {
  constructor(message = "Validation failed", details: ApiExceptionDetails = {}) {
    super(message, details);
  }
}

export class NotFoundException extends ApiException {
  constructor(message = "Resource not found", details: ApiExceptionDetails = {}) {
    super(message, details);
  }
}

export class UiActionException extends BaseAutomationException {
  readonly selector?: string;
  readonly action?: string;

  constructor(message: string, details: UiActionExceptionDetails = {}) {
    super(message, { context: { selector: details.selector, action: details.action } });
    this.selector = details.selector;
    this.action = details.action;
  }
}
