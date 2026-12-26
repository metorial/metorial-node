import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsIntegrationsSetBody,
  mapDashboardInstanceConnectorsIntegrationsSetOutput,
  type DashboardInstanceConnectorsIntegrationsSetBody,
  type DashboardInstanceConnectorsIntegrationsSetOutput
} from '../resources';

/**
 * @name Connectors controller
 * @description A connector is what you offer consumers: one or more integrations, who can use them, and the flow that shapes their tools. Accounts belong to integrations, so a consumer connects once and every connector that includes the integration uses that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsIntegrationsEndpoint {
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
   * @name Set connector integrations
   * @description Replaces the integrations a connector includes. Consumers keep their accounts: accounts belong to integrations, and those of a removed integration stay usable by other connectors that include it.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsIntegrationsSetBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsIntegrationsSetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  set(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsIntegrationsSetBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsIntegrationsSetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/integrations`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsIntegrationsSetBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._put(request).transform(
      mapDashboardInstanceConnectorsIntegrationsSetOutput
    );
  }
}
