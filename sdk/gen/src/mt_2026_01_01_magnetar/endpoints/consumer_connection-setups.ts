import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionSetupsCompleteOutput,
  mapConsumerConnectionSetupsCreateBody,
  mapConsumerConnectionSetupsCreateOutput,
  mapConsumerConnectionSetupsGetOutput,
  type ConsumerConnectionSetupsCompleteOutput,
  type ConsumerConnectionSetupsCreateBody,
  type ConsumerConnectionSetupsCreateOutput,
  type ConsumerConnectionSetupsGetOutput
} from '../resources';

/**
 * @name Consumer Connection Setups controller
 * @description A connection setup is a sign-in flow that adds an account to your connection for an integration, or renews the credentials of one. You sign in at its URL, then complete it.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionSetupsEndpoint {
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
   * @name Create connection setup
   * @description Creates a connection setup. Send the user to its `url`; once its status is `ready`, call `complete`. Fails with `consumer_connections_disabled` while the instance doesn’t use connections yet.
   *
   * @param `body` - ConsumerConnectionSetupsCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionSetupsCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    body: ConsumerConnectionSetupsCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionSetupsCreateOutput> {
    let path = 'consumer/connection-setups';

    let request = {
      path,
      body: mapConsumerConnectionSetupsCreateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionSetupsCreateOutput
    );
  }

  /**
   * @name Get connection setup
   * @description Retrieves a connection setup, with the resulting connection and accounts once completed.
   *
   * @param `connectionSetupId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionSetupsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    connectionSetupId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionSetupsGetOutput> {
    let path = `consumer/connection-setups/${encodeURIComponent(connectionSetupId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerConnectionSetupsGetOutput);
  }

  /**
   * @name Complete connection setup
   * @description Adds the accounts you signed in with to your connection, creating it on first use, or renews the reauthenticated account. Fails with `precondition_failed` until the status is `ready`. Completing again returns the same result.
   *
   * @param `connectionSetupId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionSetupsCompleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  complete(
    connectionSetupId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionSetupsCompleteOutput> {
    let path = `consumer/connection-setups/${encodeURIComponent(connectionSetupId)}/complete`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionSetupsCompleteOutput
    );
  }
}
