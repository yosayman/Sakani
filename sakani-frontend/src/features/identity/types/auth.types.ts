/**
 * User roles supported by com.sakani.identity.domain.model.Role.
 */
export type Role = "TENANT" | "OWNER" | "ADMIN";

/**
 * Payload matching com.sakani.identity.application.dto.RegisterRequest.
 */
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  phoneNumber?: string;
  address?: string;
  role: Role;
}

/**
 * Payload matching com.sakani.identity.application.dto.LoginRequest.
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Response shape matching com.sakani.identity.application.dto.AuthResponse.
 */
export interface AuthResponse {
  token: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

/**
 * Persisted authenticated user profile excluding the raw JWT token.
 */
export type AuthUser = Omit<AuthResponse, "token">;
