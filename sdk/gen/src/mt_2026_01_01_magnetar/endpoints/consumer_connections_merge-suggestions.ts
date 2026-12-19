import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerConnectionsMergeSuggestionsAcceptOutput,
  mapConsumerConnectionsMergeSuggestionsDismissOutput,
  mapConsumerConnectionsMergeSuggestionsListOutput,
  mapConsumerConnectionsMergeSuggestionsListQuery,
  type ConsumerConnectionsMergeSuggestionsAcceptOutput,
  type ConsumerConnectionsMergeSuggestionsDismissOutput,
  type ConsumerConnectionsMergeSuggestionsListOutput,
  type ConsumerConnectionsMergeSuggestionsListQuery
} from '../resources';

/**
 * @name Consumer Connections controller
 * @description A consumer connection holds the accounts you connected to one integration, your own or shared service accounts. Your servers and agents use these accounts to run the integration’s tools.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerConnectionsMergeSuggestionsEndpoint {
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
   * @name List consumer connection merge suggestions
   * @description Returns a paginated list of accounts in the connection that look like duplicates of each other. Accept a suggestion to merge them or dismiss it to keep both.
   *
   * @param `consumerConnectionId` - string
   * @param `query` - ConsumerConnectionsMergeSuggestionsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsMergeSuggestionsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    consumerConnectionId: string,
    query?: ConsumerConnectionsMergeSuggestionsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsMergeSuggestionsListOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/merge-suggestions`;

    let request = {
      path,

      query: query
        ? mapConsumerConnectionsMergeSuggestionsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerConnectionsMergeSuggestionsListOutput
    );
  }

  /**
   * @name Accept consumer connection merge suggestion
   * @description Merges `duplicate_account` into `account`. Agents that used the duplicate use the kept account from then on, and servers keep using the credentials they used before. Returns the connection.
   *
   * @param `consumerConnectionId` - string
   * @param `mergeSuggestionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsMergeSuggestionsAcceptOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  accept(
    consumerConnectionId: string,
    mergeSuggestionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsMergeSuggestionsAcceptOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/merge-suggestions/${encodeURIComponent(mergeSuggestionId)}/accept`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionsMergeSuggestionsAcceptOutput
    );
  }

  /**
   * @name Dismiss consumer connection merge suggestion
   * @description Keeps both accounts. The two accounts aren’t suggested for merging again. Returns the connection.
   *
   * @param `consumerConnectionId` - string
   * @param `mergeSuggestionId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerConnectionsMergeSuggestionsDismissOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  dismiss(
    consumerConnectionId: string,
    mergeSuggestionId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerConnectionsMergeSuggestionsDismissOutput> {
    let path = `consumer/connections/${encodeURIComponent(consumerConnectionId)}/merge-suggestions/${encodeURIComponent(mergeSuggestionId)}/dismiss`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapConsumerConnectionsMergeSuggestionsDismissOutput
    );
  }
}
