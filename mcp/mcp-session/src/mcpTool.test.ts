import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MetorialMcpSession } from './mcpSession';
import { MetorialMcpTool } from './mcpTool';

afterEach(() => {
  vi.useRealTimers();
});

describe('MetorialMcpTool', () => {
  it('surfaces a delayed failure after a committed action without repeating the tool', async () => {
    vi.useFakeTimers();
    let effects = 0;
    let failure = new Error('Timed out waiting for the result');
    let callTool = vi.fn(async () => {
      effects++;
      await new Promise(resolve => setTimeout(resolve, 100));
      throw failure;
    });

    let session = { getClient: async () => ({ callTool }) } as unknown as MetorialMcpSession;
    let tool = MetorialMcpTool.fromTool(session, {
      type: 'tool',
      tool: { name: 'send-message', inputSchema: {} }
    });

    let result = expect(tool.call({ message: 'hello' })).rejects.toBe(failure);
    await vi.runAllTimersAsync();
    await result;

    expect(callTool).toHaveBeenCalledWith({
      name: 'send-message',
      arguments: { message: 'hello' }
    });
    expect(effects).toBe(1);
  });

  it('does not retry a cancelled resource read', async () => {
    let failure = new DOMException('Cancelled', 'AbortError');
    let readResource = vi.fn().mockRejectedValue(failure);
    let session = {
      getClient: async () => ({ readResource })
    } as unknown as MetorialMcpSession;
    let tool = MetorialMcpTool.fromResourceTemplate(session, {
      type: 'resource-template',
      resourceTemplate: { name: 'document', uriTemplate: 'docs://{id}' }
    });

    await expect(tool.call({ id: 'my document' })).rejects.toBe(failure);
    expect(readResource).toHaveBeenCalledWith({ uri: 'docs://my%20document' });
    expect(readResource).toHaveBeenCalledTimes(1);
  });
});
