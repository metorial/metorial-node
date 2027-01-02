import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAiGatewayVirtualModelsComparisonsCreateBody,
  mapDashboardInstanceAiGatewayVirtualModelsComparisonsCreateOutput,
  mapDashboardInstanceAiGatewayVirtualModelsComparisonsGetOutput,
  mapDashboardInstanceAiGatewayVirtualModelsComparisonsListOutput,
  mapDashboardInstanceAiGatewayVirtualModelsComparisonsListQuery,
  type DashboardInstanceAiGatewayVirtualModelsComparisonsCreateBody,
  type DashboardInstanceAiGatewayVirtualModelsComparisonsCreateOutput,
  type DashboardInstanceAiGatewayVirtualModelsComparisonsGetOutput,
  type DashboardInstanceAiGatewayVirtualModelsComparisonsListOutput,
  type DashboardInstanceAiGatewayVirtualModelsComparisonsListQuery
} from '../resources';

/**
 * @name AI gateway virtual model comparisons controller
 * @description A comparison records how other models did against a baseline on the same cases, for one rule of a virtual model. An instance can require a passing one before requests move to a new model. Models, cost and latency are read from the inference logs; scores are recorded as submitted.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAiGatewayVirtualModelsComparisonsEndpoint {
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
   * @name List AI gateway virtual model comparisons
   * @description Returns a paginated list of the comparisons of a virtual model, without the results of each case.
   *
   * @param `instanceId` - string
   * @param `virtualModelId` - string
   * @param `query` - DashboardInstanceAiGatewayVirtualModelsComparisonsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayVirtualModelsComparisonsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    virtualModelId: string,
    query?: DashboardInstanceAiGatewayVirtualModelsComparisonsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayVirtualModelsComparisonsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/virtual-models/${encodeURIComponent(virtualModelId)}/comparisons`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAiGatewayVirtualModelsComparisonsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayVirtualModelsComparisonsListOutput
    );
  }

  /**
   * @name Get AI gateway virtual model comparison
   * @description Retrieves a comparison of a virtual model by ID, with the result of each case.
   *
   * @param `instanceId` - string
   * @param `virtualModelId` - string
   * @param `comparisonId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayVirtualModelsComparisonsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    virtualModelId: string,
    comparisonId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayVirtualModelsComparisonsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/virtual-models/${encodeURIComponent(virtualModelId)}/comparisons/${encodeURIComponent(comparisonId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayVirtualModelsComparisonsGetOutput
    );
  }

  /**
   * @name Create AI gateway virtual model comparison
   * @description Approves the cases and grades of a finished comparison. Requires gateway management, write and inference log access. Each result must be your own playground request from the last 7 days with `comparison_version` metadata set to the current version ID. Each request counts once.
   *
   * @param `instanceId` - string
   * @param `virtualModelId` - string
   * @param `body` - DashboardInstanceAiGatewayVirtualModelsComparisonsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayVirtualModelsComparisonsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    virtualModelId: string,
    body: DashboardInstanceAiGatewayVirtualModelsComparisonsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayVirtualModelsComparisonsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/virtual-models/${encodeURIComponent(virtualModelId)}/comparisons`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayVirtualModelsComparisonsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewayVirtualModelsComparisonsCreateOutput
    );
  }
}
