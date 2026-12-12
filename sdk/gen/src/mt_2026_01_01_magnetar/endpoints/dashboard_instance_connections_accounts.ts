import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectionsAccountsDeleteOutput,
  type DashboardInstanceConnectionsAccountsDeleteOutput
} from '../resources';

/**
 * @name Connections controller
 * @description A connection holds the accounts one portal consumer connected for an integration. The consumer’s agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectionsAccountsEndpoint {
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
   * @name Archive connection account
   * @description Archives a connection account and removes it from the consumer’s agents. Its credentials are revoked once no other account uses them.
   *
   * @param `instanceId` - string
   * @param `connectionId` - string
   * @param `accountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectionsAccountsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    connectionId: string,
    accountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectionsAccountsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connections/${encodeURIComponent(connectionId)}/accounts/${encodeURIComponent(accountId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceConnectionsAccountsDeleteOutput
    );
  }
}
