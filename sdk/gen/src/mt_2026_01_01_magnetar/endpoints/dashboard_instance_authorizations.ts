import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAuthorizationsGetOutput,
  mapDashboardInstanceAuthorizationsListOutput,
  mapDashboardInstanceAuthorizationsListQuery,
  mapDashboardInstanceAuthorizationsRevokeOutput,
  type DashboardInstanceAuthorizationsGetOutput,
  type DashboardInstanceAuthorizationsListOutput,
  type DashboardInstanceAuthorizationsListQuery,
  type DashboardInstanceAuthorizationsRevokeOutput
} from '../resources';

/**
 * @name Consumer Authorizations controller
 * @description A consumer authorization is an app, device install or token a consumer allowed to use their integrations. Revoking it signs the app out.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAuthorizationsEndpoint {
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
   * @name List consumer authorizations
   * @description Returns a paginated list of consumer authorizations in the instance.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceAuthorizationsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAuthorizationsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceAuthorizationsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAuthorizationsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/authorizations`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAuthorizationsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAuthorizationsListOutput
    );
  }

  /**
   * @name Get consumer authorization
   * @description Retrieves a consumer authorization.
   *
   * @param `instanceId` - string
   * @param `consumerAuthorizationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAuthorizationsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    consumerAuthorizationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAuthorizationsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/authorizations/${encodeURIComponent(consumerAuthorizationId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAuthorizationsGetOutput
    );
  }

  /**
   * @name Revoke consumer authorization
   * @description Revokes a consumer authorization. The app is signed out and its token stops working until the consumer connects it again.
   *
   * @param `instanceId` - string
   * @param `consumerAuthorizationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAuthorizationsRevokeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revoke(
    instanceId: string,
    consumerAuthorizationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAuthorizationsRevokeOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/authorizations/${encodeURIComponent(consumerAuthorizationId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceAuthorizationsRevokeOutput
    );
  }
}
