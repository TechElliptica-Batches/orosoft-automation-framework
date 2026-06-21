import type {
  BulkDeleteResponse,
  ListQueryParams,
  OkResponse,
  PaginatedUsers,
  SelectedProducts,
  User,
  UserPayload
} from "../../types/api.types";
import { BaseApiClient } from "./baseApiClient";

export class UsersApiClient extends BaseApiClient {
  async listUsers(query: ListQueryParams = {}): Promise<PaginatedUsers> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    const path = qs ? `/users?${qs}` : "/users";
    const response = await this.get<PaginatedUsers>(path);
    return this.getData(response);
  }

  async getUser(id: string): Promise<User> {
    const response = await this.get<User>(`/users/${id}`);
    return this.getData(response);
  }

  async createUser(payload: UserPayload): Promise<User> {
    const response = await this.post<User>("/users", payload);
    return this.getData(response);
  }

  async updateUser(id: string, payload: Partial<UserPayload>): Promise<User> {
    const response = await this.put<User>(`/users/${id}`, payload);
    return this.getData(response);
  }

  async deleteUser(id: string): Promise<OkResponse> {
    const response = await this.delete<OkResponse>(`/users/${id}`);
    return this.getData(response);
  }

  async bulkDelete(ids: string[]): Promise<BulkDeleteResponse> {
    const response = await this.post<BulkDeleteResponse>("/users/bulk-delete", { ids });
    return this.getData(response);
  }

  async getSelectedProducts(): Promise<SelectedProducts> {
    const response = await this.get<SelectedProducts>("/me/selected-products");
    return this.getData(response);
  }

  async setSelectedProducts(productIds: string[]): Promise<SelectedProducts> {
    const response = await this.put<SelectedProducts>("/me/selected-products", { productIds });
    return this.getData(response);
  }

  async getToggles(): Promise<Record<string, unknown>> {
    const response = await this.get<Record<string, unknown>>("/admin/toggles");
    return this.getData(response);
  }

  async updateToggles(payload: Record<string, unknown>): Promise<Record<string, unknown>> {
    const response = await this.put<Record<string, unknown>>("/admin/toggles", payload);
    return this.getData(response);
  }
}
