import { authClient } from "./auth-client";
import { ACCOUNT_BLOCKED } from "./auth-errors";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

/** An error answer from Express. Its message is safe to show. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code?: string,
    /** One message per form field. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

let token: string | undefined;

/** Call when the signed-in user changes. */
export function clearApiToken() {
  token = undefined;
}

async function getToken() {
  if (!token) {
    const { data } = await authClient.token();
    token = data?.token;
  }
  if (!token) throw new ApiError(401, "Please log in again.");
  return token;
}

type ApiOptions = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: object };

async function send(path: string, { method = "GET", body }: ApiOptions) {
  const authorization = `Bearer ${await getToken()}`;
  try {
    return await fetch(API_URL + path, {
      method,
      headers: { authorization, "content-type": "application/json" },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "We couldn’t reach the server. Please try again.");
  }
}

/** Calls Express as the signed-in user. Browser only. */
export async function api<T>(path: string, options: ApiOptions = {}) {
  let response = await send(path, options);
  if (response.status === 401) {
    // Tokens last 15 minutes, so try once more with a new one.
    clearApiToken();
    response = await send(path, options);
  }

  const data = await response.json().catch(() => null);
  if (response.ok) return data as T;

  if (data?.code === ACCOUNT_BLOCKED) {
    clearApiToken();
    // A full page load, so nothing this user loaded stays in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/login?error=${ACCOUNT_BLOCKED}`);
  }
  throw new ApiError(
    response.status,
    data?.message ?? "Something went wrong. Please try again.",
    data?.code,
    data?.fields,
  );
}
