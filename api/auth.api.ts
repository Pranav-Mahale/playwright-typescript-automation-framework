import { APIClient } from "./apiClient";
import type { User } from "../types/user";

export class AuthAPI {
  constructor(private api: APIClient) {}

  login(user: User) {
    return this.api.post<{ token: string }, User>("/login", user);
  }
}
