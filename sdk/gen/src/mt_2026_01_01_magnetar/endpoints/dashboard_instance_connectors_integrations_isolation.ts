import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsIntegrationsIsolationGetOutput,
  mapDashboardInstanceConnectorsIntegrationsIsolationUpdateBody,
  mapDashboardInstanceConnectorsIntegrationsIsolationUpdateOutput,
  type DashboardInstanceConnectorsIntegrationsIsolationGetOutput,
  type DashboardInstanceConnectorsIntegrationsIsolationUpdateBody,
  type DashboardInstanceConnectorsIntegrationsIsolationUpdateOutput
} from '../resources';

/**
 * @name Connectors controller
 * @description A connector is what you offer consumers: one or more integrations, who can use them, and the flow that shapes their tools. Accounts belong to integrations, so a consumer connects once and every connector that includes the integration uses that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsIntegrationsIsolationEndpoint {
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
   * @name Get integration isolation
   * @description Retrieves whether a connector shares one of its integrations, and with which other connectors.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `integrationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsIntegrationsIsolationGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    integrationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsIntegrationsIsolationGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/integrations/${encodeURIComponent(integrationId)}/isolation`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsIntegrationsIsolationGetOutput
    );
  }

  /**
   * @name Update integration isolation
   * @description Isolates one of a connector’s integrations, or shares it again. If other connectors use the integration, isolating replaces it with a copy that has no accounts. Sharing again archives the copy. Other connectors aren’t changed.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `integrationId` - string
   * @param `body` - DashboardInstanceConnectorsIntegrationsIsolationUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsIntegrationsIsolationUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    connectorId: string,
    integrationId: string,
    body: DashboardInstanceConnectorsIntegrationsIsolationUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsIntegrationsIsolationUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/integrations/${encodeURIComponent(integrationId)}/isolation`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsIntegrationsIsolationUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceConnectorsIntegrationsIsolationUpdateOutput
    );
  }
}
