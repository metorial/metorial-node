import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerServersArchiveOutput,
  mapConsumerServersCreateBody,
  mapConsumerServersCreateOutput,
  mapConsumerServersGetOutput,
  mapConsumerServersListOutput,
  mapConsumerServersListQuery,
  mapConsumerServersUpdateBody,
  mapConsumerServersUpdateOutput,
  type ConsumerServersArchiveOutput,
  type ConsumerServersCreateBody,
  type ConsumerServersCreateOutput,
  type ConsumerServersGetOutput,
  type ConsumerServersListOutput,
  type ConsumerServersListQuery,
  type ConsumerServersUpdateBody,
  type ConsumerServersUpdateOutput
} from '../resources';

/**
 * @name Consumer Servers controller
 * @description A consumer server is an MCP server you created on one of your connection accounts. MCP clients connect to it to use the integration’s tools with that account.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerServersEndpoint {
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
   * @name List consumer servers
   * @description Returns a paginated list of your active servers. Empty while the project doesn’t let you create servers. Fails with `consumer_connections_disabled` while the instance doesn’t use connections yet.
   *
   * @param `query` - ConsumerServersListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerServersListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerServersListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerServersListOutput> {
    let path = 'consumer/servers';

    let request = {
      path,

      query: query ? mapConsumerServersListQuery.transformTo(query) : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerServersListOutput);
  }

  /**
   * @name Get consumer server
   * @description Retrieves a consumer server.
   *
   * @param `serverId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerServersGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    serverId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerServersGetOutput> {
    let path = `consumer/servers/${encodeURIComponent(serverId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerServersGetOutput);
  }

  /**
   * @name Create consumer server
   * @description Creates a server on one of your connection accounts. The server always uses the account’s current credentials. Fails with `consumer_magic_mcp_servers_disabled` when the project doesn’t let you create servers.
   *
   * @param `body` - ConsumerServersCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerServersCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    body: ConsumerServersCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerServersCreateOutput> {
    let path = 'consumer/servers';

    let request = {
      path,
      body: mapConsumerServersCreateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerServersCreateOutput);
  }

  /**
   * @name Update consumer server
   * @description Updates a consumer server. Omitted fields keep their current value.
   *
   * @param `serverId` - string
   * @param `body` - ConsumerServersUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerServersUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    serverId: string,
    body: ConsumerServersUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerServersUpdateOutput> {
    let path = `consumer/servers/${encodeURIComponent(serverId)}`;

    let request = {
      path,
      body: mapConsumerServersUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(mapConsumerServersUpdateOutput);
  }

  /**
   * @name Archive consumer server
   * @description Archives a consumer server. MCP clients and tokens limited to it stop working. The connection account stays connected.
   *
   * @param `serverId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerServersArchiveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  archive(
    serverId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerServersArchiveOutput> {
    let path = `consumer/servers/${encodeURIComponent(serverId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(mapConsumerServersArchiveOutput);
  }
}
