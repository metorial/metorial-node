import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceProviderHealthChecksCreateBody,
  mapDashboardInstanceProviderHealthChecksCreateOutput,
  mapDashboardInstanceProviderHealthChecksGetOutput,
  mapDashboardInstanceProviderHealthChecksListOutput,
  mapDashboardInstanceProviderHealthChecksListQuery,
  type DashboardInstanceProviderHealthChecksCreateBody,
  type DashboardInstanceProviderHealthChecksCreateOutput,
  type DashboardInstanceProviderHealthChecksGetOutput,
  type DashboardInstanceProviderHealthChecksListOutput,
  type DashboardInstanceProviderHealthChecksListQuery
} from '../resources';

/**
 * @name Provider Health Checks controller
 * @description A provider health check is the result of testing whether a provider deployment works. It records whether Metorial could reach the provider and whether the provider accepted the connected credentials.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceProviderHealthChecksEndpoint {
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
   * @name List provider health checks
   * @description Returns a paginated list of provider health checks. Health checks are kept for 30 days.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceProviderHealthChecksListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceProviderHealthChecksListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceProviderHealthChecksListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceProviderHealthChecksListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/provider-health-checks`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceProviderHealthChecksListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceProviderHealthChecksListOutput
    );
  }

  /**
   * @name Get provider health check
   * @description Retrieves a provider health check.
   *
   * @param `instanceId` - string
   * @param `providerHealthCheckId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceProviderHealthChecksGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    providerHealthCheckId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceProviderHealthChecksGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/provider-health-checks/${encodeURIComponent(providerHealthCheckId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceProviderHealthChecksGetOutput
    );
  }

  /**
   * @name Run provider health check
   * @description Connects to the provider with the provider deployment and its connected account, and returns the result. Fails with `health_checks_disabled` when health checks are disabled for the provider deployment.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceProviderHealthChecksCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceProviderHealthChecksCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    body: DashboardInstanceProviderHealthChecksCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceProviderHealthChecksCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/provider-health-checks`;

    let request = {
      path,
      body: mapDashboardInstanceProviderHealthChecksCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceProviderHealthChecksCreateOutput
    );
  }
}
