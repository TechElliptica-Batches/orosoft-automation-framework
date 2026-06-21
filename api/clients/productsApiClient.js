const { BaseApiClient } = require("./baseApiClient");

class ProductsApiClient extends BaseApiClient {
  async listProducts(query = {}) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    const path = qs ? `/products?${qs}` : "/products";
    const { body } = await this.get(path);
    return body.data;
  }

  async getProduct(id) {
    const { body } = await this.get(`/products/${id}`);
    return body.data;
  }
}

module.exports = { ProductsApiClient };
