import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAiGatewayCustomProvidersModelsCreateBody,
  mapDashboardInstanceAiGatewayCustomProvidersModelsCreateOutput,
  mapDashboardInstanceAiGatewayCustomProvidersModelsDeleteOutput,
  mapDashboardInstanceAiGatewayCustomProvidersModelsGetOutput,
  mapDashboardInstanceAiGatewayCustomProvidersModelsListOutput,
  mapDashboardInstanceAiGatewayCustomProvidersModelsListQuery,
  mapDashboardInstanceAiGatewayCustomProvidersModelsUpdateBody,
  mapDashboardInstanceAiGatewayCustomProvidersModelsUpdateOutput,
  type DashboardInstanceAiGatewayCustomProvidersModelsCreateBody,
  type DashboardInstanceAiGatewayCustomProvidersModelsCreateOutput,
  type DashboardInstanceAiGatewayCustomProvidersModelsDeleteOutput,
  type DashboardInstanceAiGatewayCustomProvidersModelsGetOutput,
  type DashboardInstanceAiGatewayCustomProvidersModelsListOutput,
  type DashboardInstanceAiGatewayCustomProvidersModelsListQuery,
  type DashboardInstanceAiGatewayCustomProvidersModelsUpdateBody,
  type DashboardInstanceAiGatewayCustomProvidersModelsUpdateOutput
} from '../resources';

/**
 * @name AI gateway custom provider models controller
 * @description A model a custom provider serves: fetched from its model list or added by hand. Request it as `<provider slug>:<model id>`, or link it to a catalog model to serve that model's requests.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAiGatewayCustomProvidersModelsEndpoint {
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
   * @name List AI gateway custom provider models
   * @description Returns a paginated list of a custom provider's models.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `query` - DashboardInstanceAiGatewayCustomProvidersModelsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersModelsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    customProviderId: string,
    query?: DashboardInstanceAiGatewayCustomProvidersModelsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersModelsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/models`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAiGatewayCustomProvidersModelsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersModelsListOutput
    );
  }

  /**
   * @name Get AI gateway custom provider model
   * @description Retrieves a custom provider model by ID.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `modelId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersModelsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    customProviderId: string,
    modelId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersModelsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/models/${encodeURIComponent(modelId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersModelsGetOutput
    );
  }

  /**
   * @name Create AI gateway custom provider model
   * @description Adds a model by hand, for a provider without a model list endpoint or a model its list leaves out. Models added by hand stay when the provider's list doesn't include them.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `body` - DashboardInstanceAiGatewayCustomProvidersModelsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersModelsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    customProviderId: string,
    body: DashboardInstanceAiGatewayCustomProvidersModelsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersModelsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/models`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayCustomProvidersModelsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersModelsCreateOutput
    );
  }

  /**
   * @name Update AI gateway custom provider model
   * @description Updates a custom provider model's name, price, limits or catalog link, or turns it on or off. When the instance requires comparisons, changing the catalog link of a model that a virtual model uses requires permission to manage the AI gateway.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `modelId` - string
   * @param `body` - DashboardInstanceAiGatewayCustomProvidersModelsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersModelsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    customProviderId: string,
    modelId: string,
    body: DashboardInstanceAiGatewayCustomProvidersModelsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersModelsUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/models/${encodeURIComponent(modelId)}`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayCustomProvidersModelsUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersModelsUpdateOutput
    );
  }

  /**
   * @name Delete AI gateway custom provider model
   * @description Deletes a model you added by hand, or one the provider's list no longer includes. Turn listed models off instead.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `modelId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersModelsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    customProviderId: string,
    modelId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersModelsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/models/${encodeURIComponent(modelId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersModelsDeleteOutput
    );
  }
}
