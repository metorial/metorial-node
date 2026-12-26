import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerMagicMcpManagerActionsRunBody,
  mapConsumerMagicMcpManagerActionsRunOutput,
  type ConsumerMagicMcpManagerActionsRunBody,
  type ConsumerMagicMcpManagerActionsRunOutput
} from '../resources';

/**
 * @name Magic MCP Manager controller
 * @description The magic MCP manager lets you change which integrations and tools an app can use. Apps send you links to it when they need you to connect an account or confirm a change.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerMagicMcpManagerActionsEndpoint {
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
   * @name Run manager action
   * @description Runs one action of the manager page, such as changing an integration’s tools. Changes you make here apply right away. Failures come back with `ok` set to `false`.
   *
   * @param `body` - ConsumerMagicMcpManagerActionsRunBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerMagicMcpManagerActionsRunOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  run(
    body: ConsumerMagicMcpManagerActionsRunBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerMagicMcpManagerActionsRunOutput> {
    let path = 'consumer/magic-mcp-manager/actions';

    let request = {
      path,
      body: mapConsumerMagicMcpManagerActionsRunBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerMagicMcpManagerActionsRunOutput
    );
  }
}
