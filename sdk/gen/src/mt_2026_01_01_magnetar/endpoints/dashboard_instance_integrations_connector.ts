import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceIntegrationsConnectorGetOutput,
  mapDashboardInstanceIntegrationsConnectorUpdateBody,
  mapDashboardInstanceIntegrationsConnectorUpdateOutput,
  type DashboardInstanceIntegrationsConnectorGetOutput,
  type DashboardInstanceIntegrationsConnectorUpdateBody,
  type DashboardInstanceIntegrationsConnectorUpdateOutput
} from '../resources';

/**
 * @name Integration Connectors controller
 * @description An integration connector holds the settings and usage of an integration that consumers connect to through portals. It exists once the integration is offered in a portal or its settings are changed.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceIntegrationsConnectorEndpoint {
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
   * @name Get integration connector
   * @description Retrieves the connector of an integration. Returns `connector_not_found` until the integration is offered in a portal or its connector settings are updated.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsConnectorGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    integrationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsConnectorGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/connector`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsConnectorGetOutput
    );
  }

  /**
   * @name Update integration connector
   * @description Updates the connector of an integration, creating it if the integration has none yet. Omitted fields keep their current value.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `body` - DashboardInstanceIntegrationsConnectorUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsConnectorUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    integrationId: string,
    body: DashboardInstanceIntegrationsConnectorUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsConnectorUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/connector`;

    let request = {
      path,
      body: mapDashboardInstanceIntegrationsConnectorUpdateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceIntegrationsConnectorUpdateOutput
    );
  }
}
