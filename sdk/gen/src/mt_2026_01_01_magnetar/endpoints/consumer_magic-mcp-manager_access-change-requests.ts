import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerMagicMcpManagerAccessChangeRequestsApplyBody,
  mapConsumerMagicMcpManagerAccessChangeRequestsApplyOutput,
  mapConsumerMagicMcpManagerAccessChangeRequestsRejectBody,
  mapConsumerMagicMcpManagerAccessChangeRequestsRejectOutput,
  type ConsumerMagicMcpManagerAccessChangeRequestsApplyBody,
  type ConsumerMagicMcpManagerAccessChangeRequestsApplyOutput,
  type ConsumerMagicMcpManagerAccessChangeRequestsRejectBody,
  type ConsumerMagicMcpManagerAccessChangeRequestsRejectOutput
} from '../resources';

/**
 * @name Magic MCP Manager controller
 * @description The magic MCP manager lets you change which integrations and tools an app can use. Apps send you links to it when they need you to connect an account or confirm a change.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerMagicMcpManagerAccessChangeRequestsEndpoint {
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
   * @name Apply access change request
   * @description Applies a change an app asked you to confirm. The app can use the new access right away.
   *
   * @param `accessChangeRequestId` - string
   * @param `body` - ConsumerMagicMcpManagerAccessChangeRequestsApplyBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerMagicMcpManagerAccessChangeRequestsApplyOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  apply(
    accessChangeRequestId: string,
    body: ConsumerMagicMcpManagerAccessChangeRequestsApplyBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerMagicMcpManagerAccessChangeRequestsApplyOutput> {
    let path = `consumer/magic-mcp-manager/access-change-requests/${encodeURIComponent(accessChangeRequestId)}/apply`;

    let request = {
      path,
      body: mapConsumerMagicMcpManagerAccessChangeRequestsApplyBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerMagicMcpManagerAccessChangeRequestsApplyOutput
    );
  }

  /**
   * @name Reject access change request
   * @description Declines a change an app asked you to confirm. The app keeps its current access.
   *
   * @param `accessChangeRequestId` - string
   * @param `body` - ConsumerMagicMcpManagerAccessChangeRequestsRejectBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerMagicMcpManagerAccessChangeRequestsRejectOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  reject(
    accessChangeRequestId: string,
    body: ConsumerMagicMcpManagerAccessChangeRequestsRejectBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerMagicMcpManagerAccessChangeRequestsRejectOutput> {
    let path = `consumer/magic-mcp-manager/access-change-requests/${encodeURIComponent(accessChangeRequestId)}/reject`;

    let request = {
      path,
      body: mapConsumerMagicMcpManagerAccessChangeRequestsRejectBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerMagicMcpManagerAccessChangeRequestsRejectOutput
    );
  }
}
