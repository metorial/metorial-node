import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsServiceAccountCoverageListOutput,
  mapDashboardInstanceConnectorsServiceAccountCoverageListQuery,
  type DashboardInstanceConnectorsServiceAccountCoverageListOutput,
  type DashboardInstanceConnectorsServiceAccountCoverageListQuery
} from '../resources';

/**
 * @name Connector Access controller
 * @description Connector access summarizes who a connector reaches in your portals: how many consumers an audience covers and which groups lack a credential for a provider.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsServiceAccountCoverageEndpoint {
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
   * @name List service account coverage
   * @description Returns a paginated list of active service accounts with the providers the published flow gives the consumer groups that can use them, and those the service account has no credentials for.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsServiceAccountCoverageListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsServiceAccountCoverageListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsServiceAccountCoverageListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsServiceAccountCoverageListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/service-account-coverage`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsServiceAccountCoverageListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsServiceAccountCoverageListOutput
    );
  }
}
