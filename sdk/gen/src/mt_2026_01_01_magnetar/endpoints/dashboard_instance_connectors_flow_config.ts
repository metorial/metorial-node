import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowConfigGetOutput,
  mapDashboardInstanceConnectorsFlowConfigPreviewBody,
  mapDashboardInstanceConnectorsFlowConfigPreviewOutput,
  mapDashboardInstanceConnectorsFlowConfigSetBody,
  mapDashboardInstanceConnectorsFlowConfigSetOutput,
  type DashboardInstanceConnectorsFlowConfigGetOutput,
  type DashboardInstanceConnectorsFlowConfigPreviewBody,
  type DashboardInstanceConnectorsFlowConfigPreviewOutput,
  type DashboardInstanceConnectorsFlowConfigSetBody,
  type DashboardInstanceConnectorsFlowConfigSetOutput
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowConfigEndpoint {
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
   * @name Get connector flow config
   * @description Retrieves the published flow of a connector as a config of middleware, audiences and providers. A flow drawn in the dashboard that a config can’t express returns `null` and the reasons.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowConfigGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowConfigGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/config`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowConfigGetOutput
    );
  }

  /**
   * @name Set connector flow config
   * @description Replaces the flow of a connector with a config and publishes it. A config that equals the published flow changes nothing. With code in it, `version` is `building` until the code is built. If the call fails, nothing is saved.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowConfigSetBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowConfigSetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  set(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowConfigSetBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowConfigSetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/config`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowConfigSetBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._put(request).transform(
      mapDashboardInstanceConnectorsFlowConfigSetOutput
    );
  }

  /**
   * @name Preview connector flow config
   * @description Shows what setting a config would change and which problems it has, without saving anything.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowConfigPreviewBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowConfigPreviewOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  preview(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowConfigPreviewBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowConfigPreviewOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/config/preview`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowConfigPreviewBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowConfigPreviewOutput
    );
  }
}
