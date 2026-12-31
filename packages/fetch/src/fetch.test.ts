import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createFetchWithRetry } from './fetch';

let url = 'https://example.invalid/tools';
let fetchMock = vi.fn<typeof fetch>();

let limited = (reset: string) =>
  new Response('limited', { status: 429, headers: { 'RateLimit-Reset': reset } });

beforeEach(() => {
  vi.useFakeTimers();
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('createFetchWithRetry', () => {
  it('aborts a timed-out POST without repeating a committed effect even if the reply arrives late', async () => {
    let effects = 0;
    fetchMock.mockImplementation(async () => {
      effects++;
      await new Promise(resolve => setTimeout(resolve, 100));
      return new Response('committed');
    });

    let request = createFetchWithRetry({ retries: 3, baseDelayMs: 1, timeoutMs: 50 });
    let result = expect(request(url, { method: 'POST', body: 'write' })).rejects.toThrow(
      'Request timed out'
    );

    await vi.advanceTimersByTimeAsync(50);
    let abortedAtTimeout = fetchMock.mock.calls[0][1]?.signal?.aborted;
    await vi.runAllTimersAsync();
    await result;

    expect(effects).toBe(1);
    expect(abortedAtTimeout).toBe(true);
  });

  it('does not replay a Request with a write method after a network error', async () => {
    let failure = new TypeError('connection lost');
    fetchMock.mockRejectedValue(failure);

    let request = createFetchWithRetry({ retries: 3, baseDelayMs: 0 });
    let result = expect(request(new Request(url, { method: 'POST' }))).rejects.toBe(failure);

    await vi.runAllTimersAsync();
    await result;
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each(['POST', 'PATCH', 'PUT', 'DELETE'])(
    'returns the original %s error response',
    async method => {
      let response = new Response('unknown outcome', { status: 503 });
      fetchMock.mockResolvedValue(response);

      let request = createFetchWithRetry();
      await expect(request(new Request(url), { method })).resolves.toBe(response);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    }
  );

  it('does not replay a rate-limited write', async () => {
    let response = limited('0');
    fetchMock.mockResolvedValue(response);

    let result = createFetchWithRetry()(url, { method: 'POST' });
    await vi.runAllTimersAsync();
    await expect(result).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('skips dispatch for a cancelled Request and honors an overriding init signal', async () => {
    let original = new AbortController();
    let override = new AbortController();
    let input = new Request(url, { signal: original.signal });
    original.abort(new Error('cancelled'));

    let request = createFetchWithRetry();
    fetchMock.mockResolvedValue(new Response('ok'));
    await expect(request(input)).rejects.toBe(original.signal.reason);
    expect(fetchMock).not.toHaveBeenCalled();

    await request(input, { signal: override.signal });
    let signal = fetchMock.mock.calls[0][1]?.signal;
    expect(signal?.aborted).toBe(false);

    override.abort();
    expect(signal?.aborted).toBe(true);
  });

  it('forwards cancellation after headers arrive without AbortSignal.any', async () => {
    let caller = new AbortController();
    vi.stubGlobal('AbortSignal', { any: undefined });
    fetchMock.mockResolvedValue(new Response('body'));

    await createFetchWithRetry()(url, { signal: caller.signal });
    let signal = fetchMock.mock.calls[0][1]?.signal;
    expect(signal?.aborted).toBe(false);
    caller.abort(new Error('stop reading'));

    expect(signal?.reason).toBe(caller.signal.reason);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('forwards cancellation of a pending read and never retries it', async () => {
    let controller = new AbortController();
    let reason = new Error('cancelled');
    fetchMock.mockImplementation(() => new Promise(() => {}));

    let request = createFetchWithRetry();
    let result = request(new Request(url, { signal: controller.signal }));
    controller.abort(reason);

    await expect(result).rejects.toBe(reason);
    expect(fetchMock.mock.calls[0][1]?.signal?.reason).toBe(reason);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('stops during a rate-limit wait when the caller cancels', async () => {
    let controller = new AbortController();
    fetchMock.mockResolvedValue(limited('2'));

    let result = createFetchWithRetry()(url, { signal: controller.signal });
    await vi.advanceTimersByTimeAsync(100);
    controller.abort();

    await expect(result).rejects.toBe(controller.signal.reason);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('propagates an AbortError without starting another read', async () => {
    let failure = new DOMException('Cancelled', 'AbortError');
    fetchMock.mockRejectedValue(failure);

    let result = expect(createFetchWithRetry()(url)).rejects.toBe(failure);
    await vi.runAllTimersAsync();
    await result;
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([500, 502, 503, 504, 520, 522, 524, 599])(
    'retries a bodyless read after HTTP %i',
    async status => {
      let response = new Response('ok');
      fetchMock
        .mockResolvedValueOnce(new Response(null, { status }))
        .mockResolvedValue(response);
      let result = createFetchWithRetry({ retries: 2, baseDelayMs: 1 })(url);

      await vi.runAllTimersAsync();
      await expect(result).resolves.toBe(response);
      expect(fetchMock).toHaveBeenCalledTimes(2);
    }
  );

  it.each([401, 403, 404, 501, 505])('returns HTTP %i without a retry', async status => {
    let response = new Response(null, { status });
    fetchMock.mockResolvedValue(response);
    let result = createFetchWithRetry()(url);

    await vi.runAllTimersAsync();
    await expect(result).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it.each([401, 403, 404])('preserves HTTP %i after a timed-out read', async status => {
    let response = new Response('unavailable', {
      status,
      headers: { 'WWW-Authenticate': 'Bearer' }
    });
    fetchMock.mockImplementationOnce(() => new Promise(() => {})).mockResolvedValue(response);
    let result = createFetchWithRetry({ retries: 3, baseDelayMs: 1, timeoutMs: 50 })(url);

    await vi.runAllTimersAsync();
    await expect(result).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(response.headers.get('WWW-Authenticate')).toBe('Bearer');
    expect(await response.text()).toBe('unavailable');
  });

  it('backs off between safe attempts and throws the final error', async () => {
    let failure = new Error('connection lost');
    let first = new Response('busy', { status: 503 });
    fetchMock.mockResolvedValueOnce(first).mockRejectedValue(failure);

    let request = createFetchWithRetry({
      retries: 3,
      baseDelayMs: 100,
      backoffStrategy: 'exponential'
    });
    let result = expect(request(url, { method: 'HEAD' })).rejects.toBe(failure);

    await vi.advanceTimersByTimeAsync(99);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(first.bodyUsed).toBe(true);

    await vi.advanceTimersByTimeAsync(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(1);
    await result;
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('bounds time across attempts and cancels each timed-out read', async () => {
    fetchMock.mockImplementation(() => new Promise(() => {}));
    let request = createFetchWithRetry({ retries: 2, baseDelayMs: 10, timeoutMs: 50 });
    let result = expect(request(url)).rejects.toThrow('Request timed out');

    await vi.advanceTimersByTimeAsync(100);
    await result;
    expect(fetchMock).toHaveBeenCalledTimes(2);
    for (let [, init] of fetchMock.mock.calls) expect(init?.signal?.aborted).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('waits for the rate-limit reset on a read, then returns the final 429 intact', async () => {
    let last = limited('20');
    fetchMock.mockResolvedValueOnce(limited('1')).mockResolvedValueOnce(last);
    let result = createFetchWithRetry({ retries: 2 })(url);

    await vi.advanceTimersByTimeAsync(999);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe(last);
    expect(await last.text()).toBe('limited');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('honors Retry-After without picking up a write method during a retry', async () => {
    let init = { method: 'GET' };
    let response = new Response('ok');
    fetchMock
      .mockResolvedValueOnce(
        new Response(null, { status: 429, headers: { 'Retry-After': '1' } })
      )
      .mockResolvedValueOnce(response);

    let result = createFetchWithRetry()(url, init);
    await vi.advanceTimersByTimeAsync(999);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    init.method = 'POST';

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe(response);
    expect(fetchMock.mock.calls.map(([, options]) => options?.method)).toEqual(['GET', 'GET']);
  });

  it('understands the API reset timestamp and can recover from a 429', async () => {
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    let response = new Response('ok');
    fetchMock
      .mockResolvedValueOnce(limited(String(Date.now() / 1000 + 1)))
      .mockResolvedValueOnce(response);
    let result = createFetchWithRetry()(url);

    await vi.advanceTimersByTimeAsync(999);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['1', false],
    ['1000', true],
    ['1garbage', true]
  ] as const)(
    'returns a 429 without waiting for reset=%s, enabled=%s',
    async (reset, enabled) => {
      let response = limited(reset);
      fetchMock.mockResolvedValue(response);

      let request = createFetchWithRetry({ respectRateLimitReset: enabled });
      await expect(request(url)).resolves.toBe(response);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(vi.getTimerCount()).toBe(0);
    }
  );

  it('makes one attempt when retries are disabled', async () => {
    let response = new Response('unavailable', { status: 503 });
    fetchMock.mockResolvedValue(response);

    await expect(createFetchWithRetry({ retries: 0 })(url)).resolves.toBe(response);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
