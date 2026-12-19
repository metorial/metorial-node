import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceProviderDeploymentsLatencyGetOutput,
  mapDashboardInstanceProviderDeploymentsLatencyGetQuery,
  type DashboardInstanceProviderDeploymentsLatencyGetOutput,
  type DashboardInstanceProviderDeploymentsLatencyGetQuery
} from '../resources';

/**
 * @name Provider Deployment Metrics controller
 * @description Provider deployment metrics are time series of how a provider deployment performs: the latency and errors of its tool calls, and the results of the checks Metorial runs every 15 minutes.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceProviderDeploymentsLatencyEndpoint {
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
   * @name Get provider deployment latency
   * @description Returns the latency and error rate of the provider deployment's tool calls over time and per tool. The period spans at most 90 days and is cut to your instance's log retention.
   *
   * @param `instanceId` - string
   * @param `providerDeploymentId` - string
   * @param `query` - DashboardInstanceProviderDeploymentsLatencyGetQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceProviderDeploymentsLatencyGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    providerDeploymentId: string,
    query?: DashboardInstanceProviderDeploymentsLatencyGetQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceProviderDeploymentsLatencyGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/provider-deployments/${encodeURIComponent(providerDeploymentId)}/latency`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceProviderDeploymentsLatencyGetQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceProviderDeploymentsLatencyGetOutput
    );
  }
}
