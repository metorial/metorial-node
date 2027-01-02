import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionsAccountsArchiveOutput,
  mapConsumerConnectionsAccountsGetOutput,
  mapConsumerConnectionsAccountsReauthenticateOutput,
  mapConsumerConnectionsAccountsUpdateBody,
  mapConsumerConnectionsAccountsUpdateOutput,
  type ConsumerConnectionsAccountsArchiveOutput,
  type ConsumerConnectionsAccountsGetOutput,
  type ConsumerConnectionsAccountsReauthenticateOutput,
  type ConsumerConnectionsAccountsUpdateBody,
  type ConsumerConnectionsAccountsUpdateOutput
} from '../resources';

/**
 * @name Consumer Connections controller
 * @description A consumer connection holds the accounts you connected to one integration, your own or shared service accounts. Your servers and agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionsAccountsEndpoint {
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
   * @name Get consumer connection account
   * @description Retrieves a connection account.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsGetOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerConnectionsAccountsGetOutput
    );
  }

  /**
   * @name Update consumer connection account
   * @description Updates a connection account. Omitted fields keep their current value.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `body` - ConsumerConnectionsAccountsUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    body: ConsumerConnectionsAccountsUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsUpdateOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}`;

    let request = {
      path,
      body: mapConsumerConnectionsAccountsUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapConsumerConnectionsAccountsUpdateOutput
    );
  }

  /**
   * @name Reauthenticate consumer connection account
   * @description Starts a setup flow that renews the credentials of a connection account. Finish it with `POST providers/:catalogItemId/connect`. Prefer `POST connection-setups` with `intent: reauthenticate`, which covers both steps.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsReauthenticateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  reauthenticate(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsReauthenticateOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}/reauthenticate`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionsAccountsReauthenticateOutput
    );
  }

  /**
   * @name Archive consumer connection account
   * @description Archives a connection account and removes it from your agents. Servers that only used this account are archived too. Its credentials are revoked once no other account uses them.
   *
   * @param `consumerConnectionId` - string
   * @param `consumerConnectionAccountId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsAccountsArchiveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  archive(
    consumerConnectionId: string,
    consumerConnectionAccountId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsAccountsArchiveOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/accounts/${encodeURIComponent(consumerConnectionAccountId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapConsumerConnectionsAccountsArchiveOutput
    );
  }
}
