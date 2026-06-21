const { ApiException, AuthenticationException } = require("../../exceptions/customExceptions");

class BaseApiClient {
  constructor(request, baseUrl, token = null) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.token = token;
  }

  setToken(token) {
    this.token = token;
    return this;
  }

  headers(extra = {}) {
    const headers = { "Content-Type": "application/json", ...extra };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    return headers;
  }

  async parseResponse(response, { endpoint, method }) {
    let body = null;
    const text = await response.text();
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }

    if (!response.ok()) {
      const message =
        body?.error?.message || `API request failed with status ${response.status()}`;

      if (response.status() === 401) {
        throw new AuthenticationException(message, {
          status: response.status(),
          body,
          endpoint,
          method
        });
      }

      throw new ApiException(message, {
        status: response.status(),
        body,
        endpoint,
        method
      });
    }

    return { status: response.status(), body, raw: response };
  }

  async get(path, options = {}) {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.get(endpoint, {
      headers: this.headers(options.headers),
      timeout: options.timeout
    });
    return this.parseResponse(response, { endpoint, method: "GET" });
  }

  async post(path, data, options = {}) {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.post(endpoint, {
      headers: this.headers(options.headers),
      data,
      timeout: options.timeout
    });
    return this.parseResponse(response, { endpoint, method: "POST" });
  }

  async put(path, data, options = {}) {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.put(endpoint, {
      headers: this.headers(options.headers),
      data,
      timeout: options.timeout
    });
    return this.parseResponse(response, { endpoint, method: "PUT" });
  }

  async delete(path, options = {}) {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.delete(endpoint, {
      headers: this.headers(options.headers),
      timeout: options.timeout
    });
    return this.parseResponse(response, { endpoint, method: "DELETE" });
  }
}

module.exports = { BaseApiClient };
