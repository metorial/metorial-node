import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsAudienceGrantsCreateBody,
  mapDashboardInstanceConnectorsAudienceGrantsCreateOutput,
  mapDashboardInstanceConnectorsAudienceGrantsDeleteOutput,
  mapDashboardInstanceConnectorsAudienceGrantsGetOutput,
  mapDashboardInstanceConnectorsAudienceGrantsListOutput,
  mapDashboardInstanceConnectorsAudienceGrantsListQuery,
  type DashboardInstanceConnectorsAudienceGrantsCreateBody,
  type DashboardInstanceConnectorsAudienceGrantsCreateOutput,
  type DashboardInstanceConnectorsAudienceGrantsDeleteOutput,
  type DashboardInstanceConnectorsAudienceGrantsGetOutput,
  type DashboardInstanceConnectorsAudienceGrantsListOutput,
  type DashboardInstanceConnectorsAudienceGrantsListQuery
} from '../resources';

/**
 * @name Connector Audience Grants controller
 * @description An audience grant puts a consumer group into an audience of a connector’s flow. Members get the providers and tools behind that audience’s Audience blocks.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsAudienceGrantsEndpoint {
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
   * @name List audience grants
   * @description Returns a paginated list of a connector’s audience grants.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsAudienceGrantsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsAudienceGrantsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsAudienceGrantsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsAudienceGrantsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/audience-grants`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsAudienceGrantsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsAudienceGrantsListOutput
    );
  }

  /**
   * @name Get audience grant
   * @description Retrieves an audience grant.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsAudienceGrantsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsAudienceGrantsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/audience-grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsAudienceGrantsGetOutput
    );
  }

  /**
   * @name Create audience grant
   * @description Grants a consumer group membership in an audience. The audience doesn’t have to be published yet; members get access through the grant once a published version has it. Granting the same group again returns the existing grant.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsAudienceGrantsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsAudienceGrantsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsAudienceGrantsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsAudienceGrantsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/audience-grants`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsAudienceGrantsCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsAudienceGrantsCreateOutput
    );
  }

  /**
   * @name Delete audience grant
   * @description Permanently deletes an audience grant. Members that were only in the audience through it lose its providers and tools.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `grantId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsAudienceGrantsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    connectorId: string,
    grantId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsAudienceGrantsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/audience-grants/${encodeURIComponent(grantId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceConnectorsAudienceGrantsDeleteOutput
    );
  }
}
