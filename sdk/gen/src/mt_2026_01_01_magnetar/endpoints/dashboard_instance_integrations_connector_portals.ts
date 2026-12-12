import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceIntegrationsConnectorPortalsListOutput,
  mapDashboardInstanceIntegrationsConnectorPortalsListQuery,
  type DashboardInstanceIntegrationsConnectorPortalsListOutput,
  type DashboardInstanceIntegrationsConnectorPortalsListQuery
} from '../resources';

/**
 * @name Integration Connectors controller
 * @description An integration connector holds the settings and usage of an integration that consumers connect to through portals. It exists once the integration is offered in a portal or its settings are changed.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceIntegrationsConnectorPortalsEndpoint {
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
   * @name List integration connector portals
   * @description Returns a paginated list of the portals the integration is listed in, with the access rules and connection count of each. Empty while the integration has no connector.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `query` - DashboardInstanceIntegrationsConnectorPortalsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsConnectorPortalsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    integrationId: string,
    query?: DashboardInstanceIntegrationsConnectorPortalsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsConnectorPortalsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/connector/portals`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceIntegrationsConnectorPortalsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsConnectorPortalsListOutput
    );
  }
}
