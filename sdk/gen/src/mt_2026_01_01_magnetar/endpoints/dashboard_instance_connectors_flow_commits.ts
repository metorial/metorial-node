import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowCommitsGetOutput,
  mapDashboardInstanceConnectorsFlowCommitsListOutput,
  mapDashboardInstanceConnectorsFlowCommitsListQuery,
  type DashboardInstanceConnectorsFlowCommitsGetOutput,
  type DashboardInstanceConnectorsFlowCommitsListOutput,
  type DashboardInstanceConnectorsFlowCommitsListQuery
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowCommitsEndpoint {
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
   * @name List connector flow commits
   * @description Returns a paginated list of commits of a connector flow, including failed ones.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsFlowCommitsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowCommitsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsFlowCommitsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowCommitsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/commits`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsFlowCommitsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowCommitsListOutput
    );
  }

  /**
   * @name Get connector flow commit
   * @description Retrieves a commit of a connector flow.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `flowCommitId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowCommitsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    flowCommitId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowCommitsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/commits/${encodeURIComponent(flowCommitId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowCommitsGetOutput
    );
  }
}
