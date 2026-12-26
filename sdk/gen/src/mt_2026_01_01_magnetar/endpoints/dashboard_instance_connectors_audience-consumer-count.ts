import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsAudienceConsumerCountGetOutput,
  mapDashboardInstanceConnectorsAudienceConsumerCountGetQuery,
  type DashboardInstanceConnectorsAudienceConsumerCountGetOutput,
  type DashboardInstanceConnectorsAudienceConsumerCountGetQuery
} from '../resources';

/**
 * @name Connector Access controller
 * @description Connector access summarizes who a connector reaches in your portals: how many consumers an audience covers and which groups lack a credential for a provider.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsAudienceConsumerCountEndpoint {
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
   * @name Get audience consumer count
   * @description Returns how many active consumers belong to every one of the given audiences through their audience grants.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsAudienceConsumerCountGetQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsAudienceConsumerCountGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsAudienceConsumerCountGetQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsAudienceConsumerCountGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/audience-consumer-count`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsAudienceConsumerCountGetQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsAudienceConsumerCountGetOutput
    );
  }
}
