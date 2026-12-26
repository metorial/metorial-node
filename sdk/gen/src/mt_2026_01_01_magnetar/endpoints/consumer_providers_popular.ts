import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerProvidersPopularListOutput,
  mapConsumerProvidersPopularListQuery,
  type ConsumerProvidersPopularListOutput,
  type ConsumerProvidersPopularListQuery
} from '../resources';

/**
 * @name Consumer Providers controller
 * @description Browse and configure portal providers from the consumer side.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerProvidersPopularEndpoint {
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
   * @name List popular consumer providers
   * @description Returns the most popular providers in the portal catalog, most popular first.
   *
   * @param `query` - ConsumerProvidersPopularListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerProvidersPopularListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerProvidersPopularListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerProvidersPopularListOutput> {
    let path = 'consumer/providers/popular';

    let request = {
      path,

      query: query
        ? mapConsumerProvidersPopularListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerProvidersPopularListOutput);
  }
}
