import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerProvidersCatalogPopularListOutput,
  mapConsumerProvidersCatalogPopularListQuery,
  type ConsumerProvidersCatalogPopularListOutput,
  type ConsumerProvidersCatalogPopularListQuery
} from '../resources';

/**
 * @name Consumer Providers controller
 * @description Browse and configure portal providers from the consumer side.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerProvidersCatalogPopularEndpoint {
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
   * @name List popular consumer provider catalog items
   * @description Returns the most popular portal catalog items, most popular first, with the provider listings needed to display them.
   *
   * @param `query` - ConsumerProvidersCatalogPopularListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerProvidersCatalogPopularListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerProvidersCatalogPopularListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerProvidersCatalogPopularListOutput> {
    let path = 'consumer/providers/catalog/popular';

    let request = {
      path,

      query: query
        ? mapConsumerProvidersCatalogPopularListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerProvidersCatalogPopularListOutput
    );
  }
}
