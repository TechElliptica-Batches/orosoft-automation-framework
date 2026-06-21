import type { APIRequestContext, APIResponse } from "@playwright/test";
import type {
  ApiRequestOptions,
  ApiResponseBody,
  HttpMethod,
  ParsedApiResponse
} from "../../types/api.types";
import { ApiException, AuthenticationException } from "../../exceptions/customExceptions";

export class BaseApiClient {
  protected readonly request: APIRequestContext;
  protected readonly baseUrl: string;
  protected token: string | null;

  constructor(request: APIRequestContext, baseUrl: string, token: string | null = null) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.token = token;
  }

  setToken(token: string): this {
    this.token = token;
    return this;
  }

  protected headers(extra: Record<string, string> = {}): Record<string, string> {
    const headers: Record<string, string> = { "Content-Type": "application/json", ...extra };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    return headers;
  }

  protected async parseResponse<T>(
    response: APIResponse,
    meta: { endpoint: string; method: HttpMethod }
  ): Promise<ParsedApiResponse<T>> {
    let body: ApiResponseBody<T> | string | null = null;
    const text = await response.text();

    if (text) {
      try {
        body = JSON.parse(text) as ApiResponseBody<T>;
      } catch {
        body = text;
      }
    }

    if (!response.ok()) {
      const errorBody = typeof body === "object" && body !== null ? body : null;
      const message =
        errorBody?.error?.message || `API request failed with status ${response.status()}`;

      if (response.status() === 401) {
        throw new AuthenticationException(message, {
          status: response.status(),
          body,
          endpoint: meta.endpoint,
          method: meta.method
        });
      }

      throw new ApiException(message, {
        status: response.status(),
        body,
        endpoint: meta.endpoint,
        method: meta.method
      });
    }

    return { status: response.status(), body, raw: response };
  }

  protected getData<T>(response: ParsedApiResponse<T>): T {
    const { body } = response;
    if (typeof body !== "object" || body === null || body.data === undefined) {
      throw new ApiException("Expected data in API response", { body });
    }
    return body.data;
  }

  async get<T>(path: string, options: ApiRequestOptions = {}): Promise<ParsedApiResponse<T>> {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.get(endpoint, {
      headers: this.headers(options.headers),
      timeout: options.timeout
    });
    return this.parseResponse<T>(response, { endpoint, method: "GET" });
  }

  async post<T>(
    path: string,
    data: unknown,
    options: ApiRequestOptions = {}
  ): Promise<ParsedApiResponse<T>> {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.post(endpoint, {
      headers: this.headers(options.headers),
      data,
      timeout: options.timeout
    });
    return this.parseResponse<T>(response, { endpoint, method: "POST" });
  }

  async put<T>(
    path: string,
    data: unknown,
    options: ApiRequestOptions = {}
  ): Promise<ParsedApiResponse<T>> {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.put(endpoint, {
      headers: this.headers(options.headers),
      data,
      timeout: options.timeout
    });
    return this.parseResponse<T>(response, { endpoint, method: "PUT" });
  }

  async delete<T>(path: string, options: ApiRequestOptions = {}): Promise<ParsedApiResponse<T>> {
    const endpoint = `${this.baseUrl}${path}`;
    const response = await this.request.delete(endpoint, {
      headers: this.headers(options.headers),
      timeout: options.timeout
    });
    return this.parseResponse<T>(response, { endpoint, method: "DELETE" });
  }
}
