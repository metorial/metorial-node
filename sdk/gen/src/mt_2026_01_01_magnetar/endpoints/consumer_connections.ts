import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionsArchiveOutput,
  mapConsumerConnectionsCreateBody,
  mapConsumerConnectionsCreateOutput,
  mapConsumerConnectionsGetOutput,
  mapConsumerConnectionsListOutput,
  mapConsumerConnectionsListQuery,
  type ConsumerConnectionsArchiveOutput,
  type ConsumerConnectionsCreateBody,
  type ConsumerConnectionsCreateOutput,
  type ConsumerConnectionsGetOutput,
  type ConsumerConnectionsListOutput,
  type ConsumerConnectionsListQuery
} from '../resources';

/**
 * @name Consumer Connections controller
 * @description A consumer connection holds the accounts you connected to one integration, your own or shared service accounts. Your servers and agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionsEndpoint {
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
   * @name List consumer connections
   * @description Returns a paginated list of your active connections. Fails with `consumer_connections_disabled` while the instance doesn’t use connections yet.
   *
   * @param `query` - ConsumerConnectionsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerConnectionsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsListOutput> {
    let path = 'consumer/connections';

    let request = {
      path,

      query: query
        ? mapConsumerConnectionsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerConnectionsListOutput);
  }

  /**
   * @name Get consumer connection
   * @description Retrieves a consumer connection.
   *
   * @param `consumerConnectionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    consumerConnectionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsGetOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerConnectionsGetOutput);
  }

  /**
   * @name Add service account to connection
   * @description Adds a service account to your connection for the integration, creating the connection on first use. Adding one that is already connected keeps its account. List the ones you can use with `GET integrations/:integrationId/service-accounts`.
   *
   * @param `body` - ConsumerConnectionsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    body: ConsumerConnectionsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsCreateOutput> {
    let path = 'consumer/connections';

    let request = {
      path,
      body: mapConsumerConnectionsCreateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerConnectionsCreateOutput);
  }

  /**
   * @name Archive consumer connection
   * @description Archives a consumer connection and all of its accounts, with the same effects as archiving each account. Connect the integration again to start over.
   *
   * @param `consumerConnectionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsArchiveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  archive(
    consumerConnectionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsArchiveOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(mapConsumerConnectionsArchiveOutput);
  }
}
