import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAiGatewayCustomProvidersCreateBody,
  mapDashboardInstanceAiGatewayCustomProvidersCreateOutput,
  mapDashboardInstanceAiGatewayCustomProvidersDeleteOutput,
  mapDashboardInstanceAiGatewayCustomProvidersDiscoverModelsBody,
  mapDashboardInstanceAiGatewayCustomProvidersDiscoverModelsOutput,
  mapDashboardInstanceAiGatewayCustomProvidersGetOutput,
  mapDashboardInstanceAiGatewayCustomProvidersListOutput,
  mapDashboardInstanceAiGatewayCustomProvidersListQuery,
  mapDashboardInstanceAiGatewayCustomProvidersRefreshModelsOutput,
  mapDashboardInstanceAiGatewayCustomProvidersUpdateBody,
  mapDashboardInstanceAiGatewayCustomProvidersUpdateOutput,
  type DashboardInstanceAiGatewayCustomProvidersCreateBody,
  type DashboardInstanceAiGatewayCustomProvidersCreateOutput,
  type DashboardInstanceAiGatewayCustomProvidersDeleteOutput,
  type DashboardInstanceAiGatewayCustomProvidersDiscoverModelsBody,
  type DashboardInstanceAiGatewayCustomProvidersDiscoverModelsOutput,
  type DashboardInstanceAiGatewayCustomProvidersGetOutput,
  type DashboardInstanceAiGatewayCustomProvidersListOutput,
  type DashboardInstanceAiGatewayCustomProvidersListQuery,
  type DashboardInstanceAiGatewayCustomProvidersRefreshModelsOutput,
  type DashboardInstanceAiGatewayCustomProvidersUpdateBody,
  type DashboardInstanceAiGatewayCustomProvidersUpdateOutput
} from '../resources';

/**
 * @name AI gateway custom providers controller
 * @description An OpenAI or Anthropic compatible endpoint you run or rent, such as vLLM, Ollama or a hosted inference service. Connect it with credentials like any provider; the gateway fetches its model list about every hour.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAiGatewayCustomProvidersEndpoint {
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
   * @name List AI gateway custom providers
   * @description Returns a paginated list of custom providers. Deleted custom providers are not included.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceAiGatewayCustomProvidersListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceAiGatewayCustomProvidersListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAiGatewayCustomProvidersListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersListOutput
    );
  }

  /**
   * @name Get AI gateway custom provider
   * @description Retrieves a custom provider by ID or slug.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    customProviderId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersGetOutput
    );
  }

  /**
   * @name Create AI gateway custom provider
   * @description Adds a custom provider. Create a provider connection with its slug to give the gateway credentials for it; its models are fetched once a connection exists.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceAiGatewayCustomProvidersCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    body: DashboardInstanceAiGatewayCustomProvidersCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayCustomProvidersCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersCreateOutput
    );
  }

  /**
   * @name Update AI gateway custom provider
   * @description Updates a custom provider. Changing the dialect or base URL re-checks its connections and fetches its model list again. When the instance requires comparisons, changing them for a provider that a virtual model uses requires permission to manage the AI gateway.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `body` - DashboardInstanceAiGatewayCustomProvidersUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    customProviderId: string,
    body: DashboardInstanceAiGatewayCustomProvidersUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayCustomProvidersUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersUpdateOutput
    );
  }

  /**
   * @name Delete AI gateway custom provider
   * @description Deletes a custom provider and its connections. Requests are no longer routed to it.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    customProviderId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersDeleteOutput
    );
  }

  /**
   * @name Refresh AI gateway custom provider models
   * @description Fetches the provider's model list now instead of waiting for the hourly refresh. The fetch runs in the background; `model_sync` shows its progress.
   *
   * @param `instanceId` - string
   * @param `customProviderId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersRefreshModelsOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  refreshModels(
    instanceId: string,
    customProviderId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersRefreshModelsOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/${encodeURIComponent(customProviderId)}/refresh-models`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersRefreshModelsOutput
    );
  }

  /**
   * @name Discover AI gateway custom provider models
   * @description Fetches the first page of an endpoint's model list without saving anything, to test a base URL and credentials before creating a custom provider.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceAiGatewayCustomProvidersDiscoverModelsBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewayCustomProvidersDiscoverModelsOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  discoverModels(
    instanceId: string,
    body: DashboardInstanceAiGatewayCustomProvidersDiscoverModelsBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewayCustomProvidersDiscoverModelsOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/custom-providers/discover-models`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewayCustomProvidersDiscoverModelsBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewayCustomProvidersDiscoverModelsOutput
    );
  }
}
