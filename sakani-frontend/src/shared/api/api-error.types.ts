/**
 * Error payload returned by GlobalExceptionHandler for 400 business rules & 404 not found.
 */
export interface BackendMessageError {
  timestamp: string;
  status: number;
  message: string;
}

/**
 * Error payload returned by GlobalExceptionHandler for Bean Validation failures (400).
 */
export interface BackendValidationError {
  timestamp: string;
  status: number;
  errors: Record<string, string>;
}

/**
 * Normalized API error raised by apiClient across all frontend features.
 */
export class ApiClientError extends Error {
  public readonly status: number;
  public readonly fieldErrors?: Record<string, string>;

  /**
   * Constructs a normalized API client error.
   * @param status HTTP status code returned by the backend.
   * @param message Human-readable error summary.
   * @param fieldErrors Optional field-level validation error map.
   * @example new ApiClientError(400, "Validation failed", { email: "Invalid email" })
   */
  constructor(status: number, message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
