import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowCodeDescribeBody,
  mapDashboardInstanceConnectorsFlowCodeDescribeOutput,
  type DashboardInstanceConnectorsFlowCodeDescribeBody,
  type DashboardInstanceConnectorsFlowCodeDescribeOutput
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowCodeEndpoint {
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
   * @name Describe connector flow code
   * @description Loads the source of a code block and returns what it registers, or why it fails to load. Nothing is saved; use it to check code before saving it to the draft.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowCodeDescribeBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowCodeDescribeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  describe(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowCodeDescribeBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowCodeDescribeOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/code/describe`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowCodeDescribeBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowCodeDescribeOutput
    );
  }
}
