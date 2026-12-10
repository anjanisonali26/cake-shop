import { progress } from "@commons/utils/progress";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api-natron.antikode.dev/api";

const TIMEOUT_MS = 15_000;
const RETRY_DELAYS_MS = [1_200, 2_500];

export type FieldError = {
  error: string;
  message: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    /** HTTP status, or 0 when the request never got a response */
    readonly status: number,
    readonly fieldErrors: FieldError[] = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type HttpOptions = {
  /** Customer access token, sent as-is (the API does not use "Bearer") */
  token?: string;
  /** Set to false to fail immediately on 429 */
  retry?: boolean;
};

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class HttpService {
  get<T>(path: string, options?: HttpOptions) {
    return this.track(() => this.request<T>("GET", path, undefined, options));
  }

  post<T>(path: string, body: unknown, options?: HttpOptions) {
    return this.track(() => this.request<T>("POST", path, body, options));
  }

  /** Shows the top loading line for requests made from the browser. */
  private async track<T>(run: () => Promise<T>) {
    if (typeof window === "undefined") return run();
    const done = progress.startRequest();
    try {
      return await run();
    } finally {
      done();
    }
  }

  private async request<T>(
    method: "GET" | "POST",
    path: string,
    body: unknown,
    { token, retry = true }: HttpOptions = {},
  ): Promise<T> {
    const headers: Record<string, string> = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = token;

    for (let attempt = 0; ; attempt++) {
      let response: Response;
      try {
        response = await fetch(`${BASE_URL}${path}`, {
          method,
          headers,
          body: body === undefined ? undefined : JSON.stringify(body),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
      } catch {
        throw new ApiError(
          "We couldn't reach the server. Check your connection and try again.",
          0,
        );
      }

      // A rate-limited request was not processed, so it is safe to send again.
      if (response.status === 429) {
        if (retry && attempt < RETRY_DELAYS_MS.length) {
          await wait(RETRY_DELAYS_MS[attempt]);
          continue;
        }
        throw new ApiError(
          "Too many requests. Please wait a moment and try again.",
          429,
        );
      }

      const json = await response.json().catch(() => null);
      if (!response.ok || !json?.success) {
        throw new ApiError(
          response.status >= 500 || !json?.message
            ? "Something went wrong on our side. Please try again."
            : json.message,
          response.status,
          json?.errors ?? [],
        );
      }
      return json.data as T;
    }
  }
}
