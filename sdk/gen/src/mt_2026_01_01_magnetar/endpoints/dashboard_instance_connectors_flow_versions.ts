import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowVersionsGetOutput,
  mapDashboardInstanceConnectorsFlowVersionsListOutput,
  mapDashboardInstanceConnectorsFlowVersionsListQuery,
  mapDashboardInstanceConnectorsFlowVersionsRestoreOutput,
  type DashboardInstanceConnectorsFlowVersionsGetOutput,
  type DashboardInstanceConnectorsFlowVersionsListOutput,
  type DashboardInstanceConnectorsFlowVersionsListQuery,
  type DashboardInstanceConnectorsFlowVersionsRestoreOutput
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowVersionsEndpoint {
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
   * @name List connector flow versions
   * @description Returns a paginated list of the versions of a connector flow, including versions still building and ones that failed to publish.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `query` - DashboardInstanceConnectorsFlowVersionsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowVersionsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    connectorId: string,
    query?: DashboardInstanceConnectorsFlowVersionsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowVersionsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/versions`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsFlowVersionsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowVersionsListOutput
    );
  }

  /**
   * @name Get connector flow version
   * @description Retrieves a version of a connector flow, including its flow document and the state of its code builds.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `flowVersionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowVersionsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    flowVersionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowVersionsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/versions/${encodeURIComponent(flowVersionId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowVersionsGetOutput
    );
  }

  /**
   * @name Restore connector flow version
   * @description Replaces the draft with the flow document of a published version. Publish the draft afterwards to serve it, or roll back to serve the version unchanged.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `flowVersionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowVersionsRestoreOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  restore(
    instanceId: string,
    connectorId: string,
    flowVersionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowVersionsRestoreOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/versions/${encodeURIComponent(flowVersionId)}/restore`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowVersionsRestoreOutput
    );
  }
}
