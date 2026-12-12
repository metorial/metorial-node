import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectionsDeleteOutput,
  mapDashboardInstanceConnectionsGetOutput,
  mapDashboardInstanceConnectionsListOutput,
  mapDashboardInstanceConnectionsListQuery,
  type DashboardInstanceConnectionsDeleteOutput,
  type DashboardInstanceConnectionsGetOutput,
  type DashboardInstanceConnectionsListOutput,
  type DashboardInstanceConnectionsListQuery
} from '../resources';

/**
 * @name Connections controller
 * @description A connection holds the accounts one portal consumer connected for an integration. The consumer’s agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectionsEndpoint {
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
   * @name List connections
   * @description Returns a paginated list of connections across all consumers, portals and integrations.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceConnectionsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectionsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceConnectionsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectionsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connections`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectionsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectionsListOutput
    );
  }

  /**
   * @name Get connection
   * @description Retrieves a connection, including archived ones.
   *
   * @param `instanceId` - string
   * @param `connectionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectionsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectionsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connections/${encodeURIComponent(connectionId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectionsGetOutput
    );
  }

  /**
   * @name Archive connection
   * @description Archives a connection and all of its accounts, and removes the accounts from the consumer’s agents. The consumer can connect the integration again.
   *
   * @param `instanceId` - string
   * @param `connectionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectionsDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    connectionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectionsDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connections/${encodeURIComponent(connectionId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceConnectionsDeleteOutput
    );
  }
}
