export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export type UserRole = "Manager" | "Support" | "Engineer" | "QA" | "Analyst";
export type UserStatus = "Active" | "Inactive";

export interface Credentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  name: string;
}

export interface AuthSession {
  token: string;
  tokenType: string;
  expiresIn: string;
  user: AuthUser;
}

export interface UserPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole | string;
  status: UserStatus | string;
}

export interface User extends UserPayload {
  id: string;
  createdAt?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  sortBy: string;
  sortDir: string;
  q: string;
  filters: Record<string, string>;
}

export type PaginatedUsers = PaginatedResponse<User>;

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  status: string;
  price: number;
  createdAt?: string;
}

export type PaginatedProducts = PaginatedResponse<Product>;

export interface SelectedProducts {
  productIds: string[];
}

export interface ApiErrorBody {
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
}

export interface ApiResponseBody<T = unknown> {
  data?: T;
  error?: ApiErrorBody["error"];
}

export interface ParsedApiResponse<T = unknown> {
  status: number;
  body: ApiResponseBody<T> | string | null;
  raw: import("@playwright/test").APIResponse;
}

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  timeout?: number;
}

export interface ApiExceptionDetails {
  status?: number;
  body?: ApiResponseBody | string | null;
  endpoint?: string;
  method?: HttpMethod;
}

export interface ListQueryParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDir?: string;
  q?: string;
  role?: string;
  status?: string;
  category?: string;
}

export interface OkResponse {
  ok: boolean;
}

export interface BulkDeleteResponse {
  removedCount: number;
}
