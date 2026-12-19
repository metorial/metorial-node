import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionsAccountsCredentialsListOutput,
  mapConsumerConnectionsAccountsCredentialsListQuery,
  type ConsumerConnectionsAccountsCredentialsListOutput,
  type ConsumerConnectionsAccountsCredentialsListQuery
} from '../resources';

/**
 * @name Consumer Connections controller
 * @description A consumer connection holds the accounts you connected to one integration, your own or shared service accounts. Your servers and agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionsAccountsCredentialsEndpoint {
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
   * @name List consumer connection account credentials
   * @description Returns a paginated list of the credentials of a connection account: the ones it uses now and older ones that servers pinned to them still use. Secrets are never returned.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `query` - ConsumerConnectionsAccountsCredentialsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsCredentialsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    query?: ConsumerConnectionsAccountsCredentialsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsCredentialsListOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}/credentials`;

    let request = {
      path,

      query: query
        ? mapConsumerConnectionsAccountsCredentialsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerConnectionsAccountsCredentialsListOutput
    );
  }
}
