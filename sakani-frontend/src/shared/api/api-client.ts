import {
  ApiClientError,
  type BackendMessageError,
  type BackendValidationError,
} from "./api-error.types";
import { getStoredToken } from "./token-store";

export interface RequestOptions {
  skipAuth?: boolean;
  signal?: AbortSignal;
}

const API_BASE_PATH = "/api/v1";
let unauthorizedHandler: (() => void) | null = null;

/**
 * Registers a callback triggered when an authenticated request receives HTTP 401.
 * @param handler Callback clearing active session state.
 * @example setUnauthorizedHandler(() => logout());
 */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidationPayload(payload: unknown): payload is BackendValidationError {
  return isRecord(payload) && isRecord(payload.errors);
}

function isMessagePayload(payload: unknown): payload is BackendMessageError {
  return isRecord(payload) && typeof payload.message === "string" && payload.message.length > 0;
}

function fallbackMessageForStatus(status: number): string {
  if (status === 401 || status === 403) {
    return "Your session has expired or you are not authorized.";
  }
  if (status === 404) {
    return "The requested resource could not be found.";
  }
  if (status >= 500) {
    return "Unexpected server error. Please verify your inputs or check if the account already exists.";
  }
  return "Request failed. Please try again.";
}

async function parseJsonSafely(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return null;
  }
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function buildError(status: number, payload: unknown): ApiClientError {
  if (isValidationPayload(payload)) {
    const fieldErrors: Record<string, string> = {};
    for (const [key, val] of Object.entries(payload.errors)) {
      if (typeof val === "string") {
        fieldErrors[key] = val;
      }
    }
    return new ApiClientError(status, "Please fix the highlighted validation errors.", fieldErrors);
  }
  if (isMessagePayload(payload)) {
    return new ApiClientError(status, payload.message);
  }
  return new ApiClientError(status, fallbackMessageForStatus(status));
}

async function executeRequest<T>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  path: string,
  body?: unknown,
  options?: RequestOptions
): Promise<T> {
  const headers = new Headers({ Accept: "application/json" });
  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  const token = options?.skipAuth ? null : getStoredToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_PATH}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: options?.signal,
  });

  if (response.status === 401 && !options?.skipAuth && unauthorizedHandler) {
    unauthorizedHandler();
  }

  if (!response.ok) {
    const errorPayload = await parseJsonSafely(response);
    throw buildError(response.status, errorPayload);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await parseJsonSafely(response)) as T;
}

/**
 * Centralized HTTP client targeting the Next.js /api/v1 proxy rewrite.
 * @example const items = await apiClient.get<PropertyResponse[]>("/properties?status=AVAILABLE");
 */
export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) => executeRequest<T>("GET", path, undefined, options),
  post: <T>(path: string, body: unknown, options?: RequestOptions) => executeRequest<T>("POST", path, body, options),
  put: <T>(path: string, body: unknown, options?: RequestOptions) => executeRequest<T>("PUT", path, body, options),
  patch: <T>(path: string, body: unknown, options?: RequestOptions) => executeRequest<T>("PATCH", path, body, options),
  delete: (path: string, options?: RequestOptions) => executeRequest<void>("DELETE", path, undefined, options),
};
