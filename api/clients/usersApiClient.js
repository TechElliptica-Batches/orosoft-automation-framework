const { BaseApiClient } = require("./baseApiClient");

class UsersApiClient extends BaseApiClient {
  async listUsers(query = {}) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    const path = qs ? `/users?${qs}` : "/users";
    const { body } = await this.get(path);
    return body.data;
  }

  async getUser(id) {
    const { body } = await this.get(`/users/${id}`);
    return body.data;
  }

  async createUser(payload) {
    const { body } = await this.post("/users", payload);
    return body.data;
  }

  async updateUser(id, payload) {
    const { body } = await this.put(`/users/${id}`, payload);
    return body.data;
  }

  async deleteUser(id) {
    const { body } = await this.delete(`/users/${id}`);
    return body.data;
  }

  async bulkDelete(ids) {
    const { body } = await this.post("/users/bulk-delete", { ids });
    return body.data;
  }

  async getSelectedProducts() {
    const { body } = await this.get("/me/selected-products");
    return body.data;
  }

  async setSelectedProducts(productIds) {
    const { body } = await this.put("/me/selected-products", { productIds });
    return body.data;
  }

  async getToggles() {
    const { body } = await this.get("/admin/toggles");
    return body.data;
  }

  async updateToggles(payload) {
    const { body } = await this.put("/admin/toggles", payload);
    return body.data;
  }
}

module.exports = { UsersApiClient };
