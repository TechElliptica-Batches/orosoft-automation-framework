import type { ListQueryParams, PaginatedProducts, Product } from "../../types/api.types";
import { BaseApiClient } from "./baseApiClient";

export class ProductsApiClient extends BaseApiClient {
  async listProducts(query: ListQueryParams = {}): Promise<PaginatedProducts> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    const path = qs ? `/products?${qs}` : "/products";
    const response = await this.get<PaginatedProducts>(path);
    return this.getData(response);
  }

  async getProduct(id: string): Promise<Product> {
    const response = await this.get<Product>(`/products/${id}`);
    return this.getData(response);
  }
}
