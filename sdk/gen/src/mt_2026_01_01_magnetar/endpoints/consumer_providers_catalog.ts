import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerProvidersCatalogGetOutput,
  mapConsumerProvidersCatalogListOutput,
  mapConsumerProvidersCatalogListQuery,
  type ConsumerProvidersCatalogGetOutput,
  type ConsumerProvidersCatalogListOutput,
  type ConsumerProvidersCatalogListQuery
} from '../resources';

/**
 * @name Consumer Providers controller
 * @description Browse and configure portal providers from the consumer side.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerProvidersCatalogEndpoint {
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
   * @name List consumer provider catalog items
   * @description Returns a paginated list of portal catalog items, with the provider listings and group memberships needed to display them.
   *
   * @param `query` - ConsumerProvidersCatalogListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerProvidersCatalogListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerProvidersCatalogListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerProvidersCatalogListOutput> {
    let path = 'consumer/providers/catalog';

    let request = {
      path,

      query: query
        ? mapConsumerProvidersCatalogListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerProvidersCatalogListOutput);
  }

  /**
   * @name Get consumer provider catalog item
   * @description Retrieves a portal catalog item, with the provider listings needed to display it.
   *
   * @param `catalogItemId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerProvidersCatalogGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    catalogItemId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerProvidersCatalogGetOutput> {
    let path = `consumer/providers/catalog/${encodeURIComponent(catalogItemId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerProvidersCatalogGetOutput);
  }
}
