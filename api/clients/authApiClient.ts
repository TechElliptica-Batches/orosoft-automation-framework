import type { AuthSession, Credentials } from "../../types/api.types";
import { BaseApiClient } from "./baseApiClient";

export class AuthApiClient extends BaseApiClient {
  async login(credentials: Credentials): Promise<AuthSession> {
    const response = await this.post<AuthSession>("/auth/login", credentials);
    return this.getData(response);
  }

  async logout(): Promise<{ ok: boolean }> {
    const response = await this.post<{ ok: boolean }>("/auth/logout", {});
    return this.getData(response);
  }
}
