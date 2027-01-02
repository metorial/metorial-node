import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionsAccountsToolsGetOutput,
  mapConsumerConnectionsAccountsToolsRefreshOutput,
  type ConsumerConnectionsAccountsToolsGetOutput,
  type ConsumerConnectionsAccountsToolsRefreshOutput
} from '../resources';

/**
 * @name Consumer Connections controller
 * @description A consumer connection holds the accounts you connected to one integration, your own or shared service accounts. Your servers and agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionsAccountsToolsEndpoint {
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
   * @name Get consumer connection account tools
   * @description Returns the tools a connection account can use. For services whose tools depend on the signed-in account, the first call fetches them from the service, and later calls refresh an outdated list in the background.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsToolsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsToolsGetOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}/tools`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerConnectionsAccountsToolsGetOutput
    );
  }

  /**
   * @name Refresh consumer connection account tools
   * @description Fetches the tools of a connection account from the connected service again. Returns right away with `is_refreshing` set; poll `GET connections/:consumerConnectionId/accounts/:consumerConnectionAccountId/tools` for the result. Requests within a minute of the last fetch are ignored.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsToolsRefreshOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  refresh(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsToolsRefreshOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}/tools/refresh`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionsAccountsToolsRefreshOutput
    );
  }
}
