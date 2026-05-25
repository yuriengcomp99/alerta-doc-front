import { API_URL } from "@/lib/config";
import { request } from "@/lib/api/http";
import type { AuthResult, AuthUser } from "@/lib/types";

export const authService = {
  login(email: string, password: string) {
    return request<AuthResult>(API_URL, "/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
  },

  me(token: string) {
    return request<{ user: AuthUser }>(API_URL, "/api/auth/me", {
      method: "GET",
      token,
    });
  },

  refresh(refreshToken: string) {
    return request<AuthResult>(API_URL, "/api/auth/refresh", {
      method: "POST",
      body: { refreshToken },
    });
  },

  logout(token: string, refreshToken: string) {
    return request<void>(API_URL, "/api/auth/logout", {
      method: "POST",
      token,
      body: { refreshToken },
    });
  },
};
