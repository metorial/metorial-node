import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerAiRequestsGetOutput,
  mapConsumerAiRequestsListOutput,
  mapConsumerAiRequestsListQuery,
  type ConsumerAiRequestsGetOutput,
  type ConsumerAiRequestsListOutput,
  type ConsumerAiRequestsListQuery
} from '../resources';

/**
 * @name Consumer AI Requests controller
 * @description A consumer AI request is a finished answer the authenticated consumer got through the AI gateway. Requests from the last 30 days are kept here, or less when log retention is shorter.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerAiRequestsEndpoint {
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
   * @name List AI requests
   * @description Returns a paginated list of the consumer’s own AI requests, newest first, without prompts and answers.
   *
   * @param `query` - ConsumerAiRequestsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAiRequestsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerAiRequestsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAiRequestsListOutput> {
    let path = 'consumer/ai-requests';

    let request = {
      path,

      query: query
        ? mapConsumerAiRequestsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerAiRequestsListOutput);
  }

  /**
   * @name Get AI request
   * @description Retrieves one of the consumer’s own AI requests, with the prompt and answer while they are stored.
   *
   * @param `aiRequestId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAiRequestsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    aiRequestId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAiRequestsGetOutput> {
    let path = `consumer/ai-requests/${encodeURIComponent(aiRequestId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerAiRequestsGetOutput);
  }
}
