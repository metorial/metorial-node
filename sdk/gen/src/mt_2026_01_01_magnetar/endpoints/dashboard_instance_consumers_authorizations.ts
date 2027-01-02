import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConsumersAuthorizationsListOutput,
  mapDashboardInstanceConsumersAuthorizationsListQuery,
  type DashboardInstanceConsumersAuthorizationsListOutput,
  type DashboardInstanceConsumersAuthorizationsListQuery
} from '../resources';

/**
 * @name Consumer Authorizations controller
 * @description A consumer authorization is an app, device install or token a consumer allowed to use their integrations. Revoking it signs the app out.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConsumersAuthorizationsEndpoint {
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
   * @name List consumer authorizations for consumer
   * @description Returns a paginated list of the authorizations granted by any profile of a consumer.
   *
   * @param `instanceId` - string
   * @param `consumerId` - string
   * @param `query` - DashboardInstanceConsumersAuthorizationsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersAuthorizationsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    consumerId: string,
    query?: DashboardInstanceConsumersAuthorizationsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersAuthorizationsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumers/${encodeURIComponent(consumerId)}/authorizations`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConsumersAuthorizationsListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConsumersAuthorizationsListOutput
    );
  }
}
