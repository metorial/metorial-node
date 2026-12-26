import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsConnectionSummaryGetOutput,
  type DashboardInstanceConnectorsConnectionSummaryGetOutput
} from '../resources';

/**
 * @name Connectors controller
 * @description A connector is what you offer consumers: one or more integrations, who can use them, and the flow that shapes their tools. Accounts belong to integrations, so a consumer connects once and every connector that includes the integration uses that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsConnectionSummaryEndpoint {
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
   * @name Get connector connection summary
   * @description Retrieves how many consumer profiles the connector gives tools, with the connections, accounts and service accounts of each of its integrations. Dashboard only.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsConnectionSummaryGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsConnectionSummaryGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/connection-summary`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsConnectionSummaryGetOutput
    );
  }
}
