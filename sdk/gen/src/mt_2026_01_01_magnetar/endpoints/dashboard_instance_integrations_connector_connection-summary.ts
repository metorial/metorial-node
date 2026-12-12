import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceIntegrationsConnectorConnectionSummaryGetOutput,
  type DashboardInstanceIntegrationsConnectorConnectionSummaryGetOutput
} from '../resources';

/**
 * @name Integration Connectors controller
 * @description An integration connector holds the settings and usage of an integration that consumers connect to through portals. It exists once the integration is offered in a portal or its settings are changed.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceIntegrationsConnectorConnectionSummaryEndpoint {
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
   * @name Get integration connector connection summary
   * @description Retrieves how consumers use an integration across all portals: active connections, their accounts, accounts needing reauthentication and active service accounts. Dashboard only.
   *
   * @param `instanceId` - string
   * @param `integrationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceIntegrationsConnectorConnectionSummaryGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    integrationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceIntegrationsConnectorConnectionSummaryGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/integrations/${encodeURIComponent(integrationId)}/connector/connection-summary`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceIntegrationsConnectorConnectionSummaryGetOutput
    );
  }
}
