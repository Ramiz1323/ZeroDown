import { httpRequest } from "../../shared/api/httpClient";

export const authApi = {
  login: (credentials) =>
    httpRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  register: (payload) =>
    httpRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  logout: (token) =>
    httpRequest("/auth/logout", {
      method: "POST",
      token,
    }),
  getMe: (token) =>
    httpRequest("/auth/me", {
      method: "POST",
      token,
    }),
};
