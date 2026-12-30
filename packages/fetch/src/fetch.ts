import { delay } from './delay';
import { FetchRetryOptions } from './types';
import { withTimeout } from './withTimeout';

let retryableMethods = new Set(['GET', 'HEAD', 'OPTIONS']);
let retryableServerError = (status: number) =>
  status >= 500 && status < 600 && status !== 501 && status !== 505;
let maxTimerMs = 2 ** 31 - 1;

let rateLimitDelay = (headers: Headers) => {
  let retryAfter = headers.get('Retry-After');
  let reset = retryAfter ?? headers.get('RateLimit-Reset');
  if (!reset || !/^\d+$/.test(reset)) return;

  let ms = Number(reset) * 1000;
  if (retryAfter === null && ms >= 1e12) return Math.max(0, ms - Date.now());
  return ms;
};

export let createFetchWithRetry = ({
  retries = 5,
  baseDelayMs = 1000,
  timeoutMs = 10000,
  backoffStrategy = 'linear',
  respectRateLimitReset = true
}: FetchRetryOptions = {}) => {
  return async function fetchWithRetry(
    input: string | URL | Request,
    init?: RequestInit
  ): Promise<Response> {
    let options = { ...init };
    let request = typeof input === 'object' && 'method' in input ? input : undefined;
    let method = (options.method ?? request?.method ?? 'GET').toUpperCase();
    let signal = options.signal === undefined ? request?.signal : options.signal;

    let safe = retryableMethods.has(method) && options.body == null && request?.body == null;
    let attempts = safe && Number.isSafeInteger(retries) ? Math.max(1, retries) : 1;
    let deadline = Date.now() + Math.min(maxTimerMs, timeoutMs * attempts);
    let canWait = (ms: number) => ms >= 0 && ms < deadline - Date.now();

    for (let attempt = 1; ; attempt++) {
      signal?.throwIfAborted();
      let remaining = deadline - Date.now();
      if (attempt > 1 && remaining <= 0) throw new Error('Request timed out');

      let waitMs =
        backoffStrategy === 'exponential' ? baseDelayMs * 2 ** (attempt - 1) : baseDelayMs;
      let response: Response;
      try {
        response = await withTimeout(
          signal => fetch(input, { ...options, signal }),
          Math.min(timeoutMs, remaining),
          signal
        );
      } catch (error) {
        signal?.throwIfAborted();
        if (error instanceof Error && error.name === 'AbortError') throw error;
        if (attempt >= attempts || !canWait(waitMs)) throw error;

        await delay(waitMs, signal);
        continue;
      }

      if (attempt >= attempts) return response;
      if (response.status === 429 && respectRateLimitReset) {
        let resetMs = rateLimitDelay(response.headers);
        if (resetMs === undefined) return response;
        waitMs = resetMs;
      } else if (!retryableServerError(response.status)) {
        return response;
      }

      if (!canWait(waitMs)) return response;
      void response.body?.cancel().catch(() => {});
      await delay(waitMs, signal);
    }
  };
};
