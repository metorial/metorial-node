import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowDraftSetBody,
  mapDashboardInstanceConnectorsFlowDraftSetOutput,
  type DashboardInstanceConnectorsFlowDraftSetBody,
  type DashboardInstanceConnectorsFlowDraftSetOutput
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowDraftEndpoint {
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
   * @name Save connector flow draft
   * @description Replaces the draft of a connector flow. Drafts with problems are saved and the problems returned; connections are unaffected until you publish.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowDraftSetBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowDraftSetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  set(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowDraftSetBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowDraftSetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/draft`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowDraftSetBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._put(request).transform(
      mapDashboardInstanceConnectorsFlowDraftSetOutput
    );
  }
}
