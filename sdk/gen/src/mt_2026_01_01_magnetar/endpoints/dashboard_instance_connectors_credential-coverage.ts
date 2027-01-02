import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsCredentialCoverageListOutput,
  mapDashboardInstanceConnectorsCredentialCoverageListQuery,
  type DashboardInstanceConnectorsCredentialCoverageListOutput,
  type DashboardInstanceConnectorsCredentialCoverageListQuery
} from '../resources';

/**
 * @name Connector Access controller
 * @description Connector access summarizes who a connector reaches in your portals: how many consumers an audience covers and which groups lack a credential for a provider.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsCredentialCoverageEndpoint {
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
   * @name List credential coverage
   * @description Returns a paginated list of consumer groups that can see the connector, with the providers the published flow asks them to connect and those they have no service account or personal connection for.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsCredentialCoverageListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsCredentialCoverageListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsCredentialCoverageListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsCredentialCoverageListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/credential-coverage`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsCredentialCoverageListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsCredentialCoverageListOutput
    );
  }
}
