import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceIntegrationsServiceAccountsAddProviderBody,
  mapDashboardInstanceIntegrationsServiceAccountsAddProviderOutput,
  mapDashboardInstanceIntegrationsServiceAccountsCreateBody,
  mapDashboardInstanceIntegrationsServiceAccountsCreateOutput,
  mapDashboardInstanceIntegrationsServiceAccountsDeleteOutput,
  mapDashboardInstanceIntegrationsServiceAccountsGetOutput,
  mapDashboardInstanceIntegrationsServiceAccountsListOutput,
  mapDashboardInstanceIntegrationsServiceAccountsListQuery,
  mapDashboardInstanceIntegrationsServiceAccountsReauthenticateBody,
  mapDashboardInstanceIntegrationsServiceAccountsReauthenticateOutput,
  mapDashboardInstanceIntegrationsServiceAccountsUpdateBody,
  mapDashboardInstanceIntegrationsServiceAccountsUpdateOutput,
  type DashboardInstanceIntegrationsServiceAccountsAddProviderBody,
  type DashboardInstanceIntegrationsServiceAccountsAddProviderOutput,
  type DashboardInstanceIntegrationsServiceAccountsCreateBody,
  type DashboardInstanceIntegrationsServiceAccountsCreateOutput,
  type DashboardInstanceIntegrationsServiceAccountsDeleteOutput,
  type DashboardInstanceIntegrationsServiceAccountsGetOutput,
  type DashboardInstanceIntegrationsServiceAccountsListOutput,
  type DashboardInstanceIntegrationsServiceAccountsListQuery,
  type DashboardInstanceIntegrationsServiceAccountsReauthenticateBody,
  type DashboardInstanceIntegrationsServiceAccountsReauthenticateOutput,
  type DashboardInstanceIntegrationsServiceAccountsUpdateBody,
  type DashboardInstanceIntegrationsServiceAccountsUpdateOutput
} from '../resources';

/**
 * @name Integration Service Accounts controller
 * @description An integration service account is a shared set of credentials for an integration. Portal consumers it is available to can use it instead of connecting their own account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceIntegrationsServiceAccountsEndpoint {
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
   * @name Create service account
   * @description Creates a service account from an active integration instance of the integration, whose credentials it shares. Create and configure the instance first. Instances that belong to a consumer connection, a magic MCP server or another service account are rejected.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    integrationId: string,
    body: DashboardInstanceIntegrationsServiceAccountsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsCreateOutput
    );
  }

  /**
   * @name List service accounts
   * @description Returns a paginated list of the integration’s service accounts.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `query` - DashboardInstanceIntegrationsServiceAccountsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    integrationId: string,
    query?: DashboardInstanceIntegrationsServiceAccountsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceIntegrationsServiceAccountsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsListOutput
    );
  }

  /**
   * @name Get service account
   * @description Retrieves a service account.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsGetOutput
    );
  }

  /**
   * @name Update service account
   * @description Updates a service account. Omitted fields keep their current value.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    body: DashboardInstanceIntegrationsServiceAccountsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsUpdateOutput
    );
  }

  /**
   * @name Archive service account
   * @description Archives a service account. Consumers using it lose access to its credentials.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsDeleteOutput
    );
  }

  /**
   * @name Add provider to service account
   * @description Creates an integration setup session that adds one integration provider to the service account’s integration instance. Use it when the published flow gives consumers a provider the service account has no credentials for.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsAddProviderBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsAddProviderOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  addProvider(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    body: DashboardInstanceIntegrationsServiceAccountsAddProviderBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsAddProviderOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/add-provider`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsAddProviderBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsAddProviderOutput
    );
  }

  /**
   * @name Reauthenticate service account
   * @description Creates an integration setup session that replaces the service account’s credentials. Consumers keep using the service account and get the new credentials once the setup succeeds.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `serviceAccountId` - string
   * @param `body` - DashboardInstanceIntegrationsServiceAccountsReauthenticateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsServiceAccountsReauthenticateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  reauthenticate(
    instanceId: string,
    integrationId: string,
    serviceAccountId: string,
    body: DashboardInstanceIntegrationsServiceAccountsReauthenticateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsServiceAccountsReauthenticateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/service-accounts/${encodeURIComponent(serviceAccountId)}/reauthenticate`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsServiceAccountsReauthenticateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceIntegrationsServiceAccountsReauthenticateOutput
    );
  }
}
