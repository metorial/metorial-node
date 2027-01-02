import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateBody,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsDeleteOutput,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsGetOutput,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsListOutput,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsListQuery,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsUpdateBody,
  mapDashboardInstanceIntegrationsServiceAccountsGrantsUpdateOutput,
  type DashboardInstanceIntegrationsServiceAccountsGrantsCreateBody,
  type DashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput,
  type DashboardInstanceIntegrationsServiceAccountsGrantsDeleteOutput,
  type DashboardInstanceIntegrationsServiceAccountsGrantsGetOutput,
  type DashboardInstanceIntegrationsServiceAccountsGrantsListOutput,
  type DashboardInstanceIntegrationsServiceAccountsGrantsListQuery,
  type DashboardInstanceIntegrationsServiceAccountsGrantsUpdateBody,
  type DashboardInstanceIntegrationsServiceAccountsGrantsUpdateOutput
} from '../resources';

/**
 * @name Integration Service Accounts controller
 * @description An integration service account is a shared set of credentials for an integration. Portal consumers it is available to can use it instead of connecting their own account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceIntegrationsServiceAccountsGrantsEndpoint {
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
   * @name List service account grants
   * @description Returns a paginated list of a service account’s grants.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `query` - DashboardInstanceIntegrationsServiceAccountsGrantsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGrantsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    query?: DashboardInstanceIntegrationsServiceAccountsGrantsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGrantsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/grants`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceIntegrationsServiceAccountsGrantsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGrantsListOutput
    );
  }

  /**
   * @name Get service account grant
   * @description Retrieves a service account grant.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGrantsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGrantsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGrantsGetOutput
    );
  }

  /**
   * @name Create service account grant
   * @description Grants a consumer group, or a single consumer, use of a service account. Granting the same target again returns the existing grant.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsGrantsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    body: DashboardInstanceIntegrationsServiceAccountsGrantsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/grants`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput
    );
  }

  /**
   * @name Update service account grant
   * @description Updates a service account grant. Omitted fields keep their current value.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `grantId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsGrantsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGrantsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    grantId: string,
    body: DashboardInstanceIntegrationsServiceAccountsGrantsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGrantsUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsGrantsUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGrantsUpdateOutput
    );
  }

  /**
   * @name Delete service account grant
   * @description Deletes a grant. Consumers that only had the service account through it lose access to it.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGrantsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGrantsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGrantsDeleteOutput
    );
  }
}
