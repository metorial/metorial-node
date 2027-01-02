import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerAuthorizationsGetOutput,
  mapConsumerAuthorizationsListOutput,
  mapConsumerAuthorizationsListQuery,
  mapConsumerAuthorizationsRevokeOutput,
  mapConsumerAuthorizationsUpdateAccessBody,
  mapConsumerAuthorizationsUpdateAccessOutput,
  mapConsumerAuthorizationsUpdateBody,
  mapConsumerAuthorizationsUpdateOutput,
  type ConsumerAuthorizationsGetOutput,
  type ConsumerAuthorizationsListOutput,
  type ConsumerAuthorizationsListQuery,
  type ConsumerAuthorizationsRevokeOutput,
  type ConsumerAuthorizationsUpdateAccessBody,
  type ConsumerAuthorizationsUpdateAccessOutput,
  type ConsumerAuthorizationsUpdateBody,
  type ConsumerAuthorizationsUpdateOutput
} from '../resources';

/**
 * @name Authorizations controller
 * @description An authorization is an app, device install or token you allowed to use your integrations. Its access lists the accounts, servers and skills the app can use. Revoking it signs the app out.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerAuthorizationsEndpoint {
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
   * @name List authorizations
   * @description Returns a paginated list of your authorizations.
   *
   * @param `query` - ConsumerAuthorizationsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAuthorizationsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerAuthorizationsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAuthorizationsListOutput> {
    let path = 'consumer/authorizations';

    let request = {
      path,

      query: query
        ? mapConsumerAuthorizationsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerAuthorizationsListOutput);
  }

  /**
   * @name Get authorization
   * @description Retrieves one of your authorizations.
   *
   * @param `consumerAuthorizationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAuthorizationsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    consumerAuthorizationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAuthorizationsGetOutput> {
    let path = `consumer/authorizations/${encodeURIComponent(consumerAuthorizationId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerAuthorizationsGetOutput);
  }

  /**
   * @name Update authorization
   * @description Updates an authorization. Omitted fields keep their current value. Fails with `forbidden_by_policy` when your organization manages the app.
   *
   * @param `consumerAuthorizationId` - string
   * @param `body` - ConsumerAuthorizationsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAuthorizationsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    consumerAuthorizationId: string,
    body: ConsumerAuthorizationsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAuthorizationsUpdateOutput> {
    let path = `consumer/authorizations/${encodeURIComponent(consumerAuthorizationId)}`;

    let request = {
      path,
      body: mapConsumerAuthorizationsUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapConsumerAuthorizationsUpdateOutput
    );
  }

  /**
   * @name Update authorization access
   * @description Adds or removes accounts and servers the app can use and changes its skills. Only works while `access.is_editable` is `true`.
   *
   * @param `consumerAuthorizationId` - string
   * @param `body` - ConsumerAuthorizationsUpdateAccessBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAuthorizationsUpdateAccessOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  updateAccess(
    consumerAuthorizationId: string,
    body: ConsumerAuthorizationsUpdateAccessBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAuthorizationsUpdateAccessOutput> {
    let path = `consumer/authorizations/${encodeURIComponent(consumerAuthorizationId)}/access`;

    let request = {
      path,
      body: mapConsumerAuthorizationsUpdateAccessBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapConsumerAuthorizationsUpdateAccessOutput
    );
  }

  /**
   * @name Revoke authorization
   * @description Revokes an authorization. The app is signed out and its token stops working. To restore access, connect the app again.
   *
   * @param `consumerAuthorizationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAuthorizationsRevokeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revoke(
    consumerAuthorizationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAuthorizationsRevokeOutput> {
    let path = `consumer/authorizations/${encodeURIComponent(consumerAuthorizationId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapConsumerAuthorizationsRevokeOutput
    );
  }
}
