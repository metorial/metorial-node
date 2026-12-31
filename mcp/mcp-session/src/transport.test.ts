import { expect, it, vi } from 'vitest';
import { MetorialMcpTransport, MetorialMcpTransportError } from './transport';

it.each([401, 403])(
  'reports the original HTTP %i error to the caller and listener',
  async status => {
    let send = vi.fn(async () => new Response('Denied', { status }));
    let transport = new MetorialMcpTransport(new URL('https://example.invalid/mcp'), {
      fetch: send
    });
    let onerror = vi.fn();
    transport.onerror = onerror;
    await transport.start();
    let result = transport.send({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
    await expect(result).rejects.toBeInstanceOf(MetorialMcpTransportError);
    expect(onerror).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ code: status }));
    await expect(result).rejects.toBe(onerror.mock.calls[0]![0]);
    expect(send).toHaveBeenCalledOnce();
  }
);

it('forwards cancellation during MCP dispatch and skips subsequent sends', async () => {
  let controller = new AbortController();
  let send = vi.fn(async (_url: string | URL, init?: RequestInit) => {
    controller.abort();
    init?.signal?.throwIfAborted();
    return new Response(null, { status: 202 });
  });

  let transport = new MetorialMcpTransport(new URL('https://example.invalid/mcp'), {
    requestInit: { signal: controller.signal },
    fetch: send
  });
  await transport.start();

  let message = {
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/call',
    params: { name: 'write' }
  } as const;
  let result = transport.send(message);
  await expect(result).rejects.toMatchObject({ name: 'AbortError' });
  await expect(transport.send(message)).rejects.toBe(controller.signal.reason);
  expect(send).toHaveBeenCalledTimes(1);
});
