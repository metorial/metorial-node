import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAiGatewayProviderHealthGetOutput,
  mapDashboardInstanceAiGatewayProviderHealthGetQuery,
  type DashboardInstanceAiGatewayProviderHealthGetOutput,
  type DashboardInstanceAiGatewayProviderHealthGetQuery
} from '../resources';

/**
 * @name AI Gateway Provider Health controller
 * @description Provider health shows how reliably and how fast your provider connections answer. It counts every try at a provider, including those a fallback made up for, and separates errors of the provider from errors in your setup or the request.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAiGatewayProviderHealthEndpoint {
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
   * @name Get AI gateway provider health
   * @description Returns the health of your provider connections in total, per connection, per model and over time. The Metorial provider is not included.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceAiGatewayProviderHealthGetQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayProviderHealthGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    query: DashboardInstanceAiGatewayProviderHealthGetQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayProviderHealthGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/provider-health`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAiGatewayProviderHealthGetQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayProviderHealthGetOutput
    );
  }
}
