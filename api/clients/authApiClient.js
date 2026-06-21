const { BaseApiClient } = require("./baseApiClient");

class AuthApiClient extends BaseApiClient {
  async login(credentials) {
    const { body } = await this.post("/auth/login", credentials);
    return body.data;
  }

  async logout() {
    const { body } = await this.post("/auth/logout", {});
    return body.data;
  }
}

module.exports = { AuthApiClient };
