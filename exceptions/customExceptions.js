class BaseAutomationException extends Error {
  constructor(message, { cause, context } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = this.constructor.name;
    this.context = context || {};
    Error.captureStackTrace?.(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      context: this.context
    };
  }
}

class ConfigurationException extends BaseAutomationException {}

class TestDataException extends BaseAutomationException {}

class ApiException extends BaseAutomationException {
  constructor(message, { status, body, endpoint, method } = {}) {
    super(message, { context: { status, body, endpoint, method } });
    this.status = status;
    this.body = body;
    this.endpoint = endpoint;
    this.method = method;
  }
}

class AuthenticationException extends ApiException {
  constructor(message = "Authentication failed", details = {}) {
    super(message, details);
  }
}

class ValidationException extends ApiException {
  constructor(message = "Validation failed", details = {}) {
    super(message, details);
  }
}

class NotFoundException extends ApiException {
  constructor(message = "Resource not found", details = {}) {
    super(message, details);
  }
}

class UiActionException extends BaseAutomationException {
  constructor(message, { selector, action } = {}) {
    super(message, { context: { selector, action } });
    this.selector = selector;
    this.action = action;
  }
}

module.exports = {
  BaseAutomationException,
  ConfigurationException,
  TestDataException,
  ApiException,
  AuthenticationException,
  ValidationException,
  NotFoundException,
  UiActionException
};
