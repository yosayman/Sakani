import type {
  LoginRequest,
  RegisterRequest,
  Role,
} from "@/features/identity/types/auth.types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Resolves the post-authentication destination route for a user role.
 * @param role Authenticated user's backend Role.
 * @returns Route path ("/dashboard/properties" for OWNER/ADMIN, "/" for TENANT).
 * @example getPostAuthRoute("OWNER") // "/dashboard/properties"
 */
export function getPostAuthRoute(role: Role): string {
  switch (role) {
    case "OWNER":
    case "ADMIN":
      return "/dashboard/properties";
    case "TENANT":
      return "/";
    default: {
      const exhaustiveCheck: never = role;
      return exhaustiveCheck;
    }
  }
}

/**
 * Validates login form inputs prior to calling /api/v1/auth/login.
 * @param values Login form fields.
 * @returns Record of field-specific error messages (empty when valid).
 * @example const errors = validateLoginForm({ email, password });
 */
export function validateLoginForm(values: LoginRequest): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Invalid email format.";
  }
  if (!values.password.trim()) {
    errors.password = "Password is required.";
  }
  return errors;
}

/**
 * Validates registration inputs mirroring RegisterRequest Java Bean Validation rules.
 * @param values Registration form fields.
 * @returns Record of field-specific error messages (empty when valid).
 * @example const errors = validateRegisterForm(values);
 */
export function validateRegisterForm(
  values: RegisterRequest
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.firstName.trim()) {
    errors.firstName = "First name is required.";
  }
  if (!values.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }
  const username = values.username.trim();
  if (!username) {
    errors.username = "Username is required.";
  } else if (username.length < 3 || username.length > 30) {
    errors.username = "Username must be between 3 and 30 characters.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Invalid email format.";
  }
  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }
  return errors;
}
