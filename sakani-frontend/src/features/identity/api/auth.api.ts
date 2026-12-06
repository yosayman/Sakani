import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "@/features/identity/types/auth.types";
import { apiClient } from "@/shared/api/api-client";

/**
 * Authenticates a user against POST /api/v1/auth/login.
 * @param payload Login email and password.
 * @returns AuthResponse containing JWT token and user details.
 * @throws ApiClientError on validation or credential errors.
 * @example const auth = await authApi.login({ email, password });
 */
export const authApi = {
  login: (payload: LoginRequest): Promise<AuthResponse> =>
    apiClient.post<AuthResponse>("/auth/login", payload, { skipAuth: true }),

  /**
   * Registers a new user against POST /api/v1/auth/register.
   * @param payload Full RegisterRequest matching backend DTO constraints.
   * @returns AuthResponse containing JWT token and created user details.
   * @throws ApiClientError on validation or duplicate email errors.
   * @example const auth = await authApi.register(formData);
   */
  register: (payload: RegisterRequest): Promise<AuthResponse> =>
    apiClient.post<AuthResponse>("/auth/register", payload, { skipAuth: true }),
};
