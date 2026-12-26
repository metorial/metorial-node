import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsArchiveOutput,
  mapDashboardInstanceConnectorsCreateBody,
  mapDashboardInstanceConnectorsCreateOutput,
  mapDashboardInstanceConnectorsGetOutput,
  mapDashboardInstanceConnectorsListOutput,
  mapDashboardInstanceConnectorsListQuery,
  mapDashboardInstanceConnectorsUpdateBody,
  mapDashboardInstanceConnectorsUpdateOutput,
  type DashboardInstanceConnectorsArchiveOutput,
  type DashboardInstanceConnectorsCreateBody,
  type DashboardInstanceConnectorsCreateOutput,
  type DashboardInstanceConnectorsGetOutput,
  type DashboardInstanceConnectorsListOutput,
  type DashboardInstanceConnectorsListQuery,
  type DashboardInstanceConnectorsUpdateBody,
  type DashboardInstanceConnectorsUpdateOutput
} from '../resources';

/**
 * @name Connectors controller
 * @description A connector is what you offer consumers: one or more integrations, who can use them, and the flow that shapes their tools. Accounts belong to integrations, so a consumer connects once and every connector that includes the integration uses that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsEndpoint {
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
   * @name List connectors
   * @description Returns a paginated list of connectors.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceConnectorsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceConnectorsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConnectorsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsListOutput
    );
  }

  /**
   * @name Get connector
   * @description Retrieves a connector.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsGetOutput
    );
  }

  /**
   * @name Create connector
   * @description Creates a connector with a basic flow, so consumers get every tool of every integration it includes. Several connectors can include the same integrations.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceConnectorsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    body: DashboardInstanceConnectorsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsCreateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsCreateOutput
    );
  }

  /**
   * @name Update connector
   * @description Updates a connector. Omitted fields keep their current value. The integrations it includes keep their own names.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceConnectorsUpdateOutput
    );
  }

  /**
   * @name Archive connector
   * @description Archives a connector. Consumers lose its tools. The accounts they connected stay with their integrations, for other connectors that include them.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsArchiveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  archive(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsArchiveOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceConnectorsArchiveOutput
    );
  }
}
