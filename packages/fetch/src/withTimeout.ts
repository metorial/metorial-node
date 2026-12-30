export let withTimeout = async <T>(
  run: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number,
  signal?: AbortSignal | null
): Promise<T> => {
  signal?.throwIfAborted();
  let controller = new AbortController();
  let requestSignal = controller.signal;
  let forwardAbort = () => controller.abort(signal?.reason);

  if (signal && AbortSignal.any) requestSignal = AbortSignal.any([signal, controller.signal]);
  else signal?.addEventListener('abort', forwardAbort, { once: true });

  let timer = setTimeout(() => controller.abort(new Error('Request timed out')), timeoutMs);
  try {
    return await new Promise<T>((resolve, reject) => {
      let onAbort = () => reject(requestSignal.reason);
      requestSignal.addEventListener('abort', onAbort, { once: true });
      run(requestSignal)
        .then(resolve, reject)
        .finally(() => requestSignal.removeEventListener('abort', onAbort));
    });
  } catch (error) {
    signal?.removeEventListener('abort', forwardAbort);
    throw error;
  } finally {
    clearTimeout(timer);
  }
};
