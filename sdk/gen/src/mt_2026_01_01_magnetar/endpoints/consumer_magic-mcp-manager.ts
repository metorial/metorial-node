import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerMagicMcpManagerConnectBody,
  mapConsumerMagicMcpManagerConnectOutput,
  type ConsumerMagicMcpManagerConnectBody,
  type ConsumerMagicMcpManagerConnectOutput
} from '../resources';

/**
 * @name Magic MCP Manager controller
 * @description The magic MCP manager lets you change which integrations and tools an app can use. Apps send you links to it when they need you to connect an account or confirm a change.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerMagicMcpManagerEndpoint {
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
   * @name Save manager accounts
   * @description Sets which of your accounts for the connector in a connect link the app can use. The app gets the accounts you add and loses the ones you leave out. Each link can be saved once; saving it again fails with `conflict`.
   *
   * @param `body` - ConsumerMagicMcpManagerConnectBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerMagicMcpManagerConnectOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  connect(
    body: ConsumerMagicMcpManagerConnectBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerMagicMcpManagerConnectOutput> {
    let path = 'consumer/magic-mcp-manager/connect';

    let request = {
      path,
      body: mapConsumerMagicMcpManagerConnectBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerMagicMcpManagerConnectOutput
    );
  }
}
