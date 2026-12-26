import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsPortalsListOutput,
  mapDashboardInstanceConnectorsPortalsListQuery,
  type DashboardInstanceConnectorsPortalsListOutput,
  type DashboardInstanceConnectorsPortalsListQuery
} from '../resources';

/**
 * @name Connectors controller
 * @description A connector is what you offer consumers: one or more integrations, who can use them, and the flow that shapes their tools. Accounts belong to integrations, so a consumer connects once and every connector that includes the integration uses that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsPortalsEndpoint {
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
   * @name List connector portals
   * @description Returns a paginated list of the portals the connector is listed in, with the access rules and connection count of each.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsPortalsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsPortalsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsPortalsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsPortalsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/portals`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsPortalsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsPortalsListOutput
    );
  }
}
