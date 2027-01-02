import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateBody,
  mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput,
  mapDashboardInstanceConnectorsPersonalConnectionGrantsDeleteOutput,
  mapDashboardInstanceConnectorsPersonalConnectionGrantsGetOutput,
  mapDashboardInstanceConnectorsPersonalConnectionGrantsListOutput,
  mapDashboardInstanceConnectorsPersonalConnectionGrantsListQuery,
  type DashboardInstanceConnectorsPersonalConnectionGrantsCreateBody,
  type DashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput,
  type DashboardInstanceConnectorsPersonalConnectionGrantsDeleteOutput,
  type DashboardInstanceConnectorsPersonalConnectionGrantsGetOutput,
  type DashboardInstanceConnectorsPersonalConnectionGrantsListOutput,
  type DashboardInstanceConnectorsPersonalConnectionGrantsListQuery
} from '../resources';

/**
 * @name Connector Personal Connection Grants controller
 * @description A personal connection grant lets a consumer group connect their own accounts to a connector’s integrations. Grants apply while the connector’s personal connection availability is `granted`.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsPersonalConnectionGrantsEndpoint {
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
   * @name List personal connection grants
   * @description Returns a paginated list of a connector’s personal connection grants.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsPersonalConnectionGrantsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsPersonalConnectionGrantsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsPersonalConnectionGrantsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsPersonalConnectionGrantsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/personal-connection-grants`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsPersonalConnectionGrantsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsPersonalConnectionGrantsListOutput
    );
  }

  /**
   * @name Get personal connection grant
   * @description Retrieves a personal connection grant.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsPersonalConnectionGrantsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsPersonalConnectionGrantsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/personal-connection-grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsPersonalConnectionGrantsGetOutput
    );
  }

  /**
   * @name Create personal connection grant
   * @description Lets a consumer group, or a single consumer, connect their own accounts. Granting the same target again returns the existing grant.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsPersonalConnectionGrantsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsPersonalConnectionGrantsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/personal-connection-grants`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput
    );
  }

  /**
   * @name Delete personal connection grant
   * @description Permanently deletes a personal connection grant. While availability is `granted`, members that only had it through this grant can no longer connect their own accounts.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsPersonalConnectionGrantsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    connectorId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsPersonalConnectionGrantsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/personal-connection-grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceConnectorsPersonalConnectionGrantsDeleteOutput
    );
  }
}
