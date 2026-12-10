export type ApiErrorKind = 'network' | 'http' | 'timeout' | 'parse' | 'aborted';

export class ApiError extends Error {
  status?: number;
  kind: ApiErrorKind;

  constructor(message: string, kind: ApiErrorKind, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
  }
}

export interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export async function requestJson<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', headers = {}, body, signal, timeoutMs = 60_000 } = options;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (!response.ok) {
      let message = `HTTP ${response.status}`;
      try {
        const errorBody = (await response.json()) as { message?: string; error?: string };
        message = errorBody.message ?? errorBody.error ?? message;
      } catch {
        // Ignore body parse failures for error responses.
      }
      throw new ApiError(message, 'http', response.status);
    }

    try {
      return (await response.json()) as T;
    } catch {
      throw new ApiError('Invalid JSON response', 'parse');
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      if (signal?.aborted) {
        throw new ApiError('Request aborted', 'aborted');
      }
      throw new ApiError('Request timed out', 'timeout');
    }

    throw new ApiError('Network request failed', 'network');
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onAbort);
  }
}
