import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerIntegrationsServiceAccountsListOutput,
  type ConsumerIntegrationsServiceAccountsListOutput
} from '../resources';

/**
 * @name Consumer Integration Service Accounts controller
 * @description A service account is a shared account an admin connected to an integration. Add one to your connection to use the integration without signing in yourself.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerIntegrationsServiceAccountsEndpoint {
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
   * @name List available service accounts
   * @description Returns the service accounts of the integration you can add to your connection, the default first. The list is not paginated.
   *
   * @param `integrationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerIntegrationsServiceAccountsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    integrationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerIntegrationsServiceAccountsListOutput> {
    let path = `consumer/integrations/${encodeURIComponent(integrationId)}/service-accounts`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerIntegrationsServiceAccountsListOutput
    );
  }
}
