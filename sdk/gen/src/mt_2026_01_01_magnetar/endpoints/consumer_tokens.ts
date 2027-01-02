import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerTokensCreateBody,
  mapConsumerTokensCreateOutput,
  mapConsumerTokensGetOutput,
  mapConsumerTokensListOutput,
  mapConsumerTokensListQuery,
  mapConsumerTokensRevokeOutput,
  mapConsumerTokensUpdateBody,
  mapConsumerTokensUpdateOutput,
  type ConsumerTokensCreateBody,
  type ConsumerTokensCreateOutput,
  type ConsumerTokensGetOutput,
  type ConsumerTokensListOutput,
  type ConsumerTokensListQuery,
  type ConsumerTokensRevokeOutput,
  type ConsumerTokensUpdateBody,
  type ConsumerTokensUpdateOutput
} from '../resources';

/**
 * @name Consumer Tokens controller
 * @description A consumer token is a secret MCP clients send as bearer token to a server’s `urls.direct`. It works on every server you can use, or only on one.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerTokensEndpoint {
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
   * @name List consumer tokens
   * @description Returns a paginated list of your active tokens. Tokens issued to MCP clients through OAuth aren’t included; manage those through authorizations.
   *
   * @param `query` - ConsumerTokensListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerTokensListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerTokensListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerTokensListOutput> {
    let path = 'consumer/tokens';

    let request = {
      path,

      query: query ? mapConsumerTokensListQuery.transformTo(query) : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerTokensListOutput);
  }

  /**
   * @name Get consumer token
   * @description Retrieves a consumer token. The `secret` isn’t returned.
   *
   * @param `tokenId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerTokensGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    tokenId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerTokensGetOutput> {
    let path = `consumer/tokens/${encodeURIComponent(tokenId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerTokensGetOutput);
  }

  /**
   * @name Create consumer token
   * @description Creates a consumer token. The response is the only time the `secret` is returned; store it right away.
   *
   * @param `body` - ConsumerTokensCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerTokensCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    body: ConsumerTokensCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerTokensCreateOutput> {
    let path = 'consumer/tokens';

    let request = {
      path,
      body: mapConsumerTokensCreateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerTokensCreateOutput);
  }

  /**
   * @name Update consumer token
   * @description Updates a consumer token. Omitted fields keep their current value.
   *
   * @param `tokenId` - string
   * @param `body` - ConsumerTokensUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerTokensUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    tokenId: string,
    body: ConsumerTokensUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerTokensUpdateOutput> {
    let path = `consumer/tokens/${encodeURIComponent(tokenId)}`;

    let request = {
      path,
      body: mapConsumerTokensUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(mapConsumerTokensUpdateOutput);
  }

  /**
   * @name Revoke consumer token
   * @description Revokes a consumer token. MCP clients using it lose access right away. This can’t be undone.
   *
   * @param `tokenId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerTokensRevokeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revoke(
    tokenId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerTokensRevokeOutput> {
    let path = `consumer/tokens/${encodeURIComponent(tokenId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(mapConsumerTokensRevokeOutput);
  }
}
