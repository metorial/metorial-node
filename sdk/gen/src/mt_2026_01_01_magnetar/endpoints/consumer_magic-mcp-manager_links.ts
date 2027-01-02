import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerMagicMcpManagerLinksResolveBody,
  mapConsumerMagicMcpManagerLinksResolveOutput,
  type ConsumerMagicMcpManagerLinksResolveBody,
  type ConsumerMagicMcpManagerLinksResolveOutput
} from '../resources';

/**
 * @name Magic MCP Manager controller
 * @description The magic MCP manager lets you change which integrations and tools an app can use. Apps send you links to it when they need you to connect an account or confirm a change.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerMagicMcpManagerLinksEndpoint {
  constructor(private readonly _manager: MetorialEndpointManager<any>) {}

  // thin proxies so method bodies stay unchanged
  private _get(request: any) {
    return this._manager._get(request);
  }
  private _post(request: any) {
    return this._manager._post(request);
  }
  private _put(request: any) {
    return this._manager._put(request);
  }
  private _patch(request: any) {
    return this._manager._patch(request);
  }
  private _delete(request: any) {
    return this._manager._delete(request);
  }

  /**
   * @name Resolve manager link
   * @description Returns what a manager link is for and what you can do with it. Fails with `grant_mismatch` when the link was created for someone else.
   *
   * @param `body` - ConsumerMagicMcpManagerLinksResolveBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerMagicMcpManagerLinksResolveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  resolve(
    body: ConsumerMagicMcpManagerLinksResolveBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerMagicMcpManagerLinksResolveOutput> {
    let path = 'consumer/magic-mcp-manager/links/resolve';

    let request = {
      path,
      body: mapConsumerMagicMcpManagerLinksResolveBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerMagicMcpManagerLinksResolveOutput
    );
  }
}
