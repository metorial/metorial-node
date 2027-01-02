import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerAiRequestsFeedbackDeleteOutput,
  mapConsumerAiRequestsFeedbackSetBody,
  mapConsumerAiRequestsFeedbackSetOutput,
  type ConsumerAiRequestsFeedbackDeleteOutput,
  type ConsumerAiRequestsFeedbackSetBody,
  type ConsumerAiRequestsFeedbackSetOutput
} from '../resources';

/**
 * @name Consumer AI Requests controller
 * @description A consumer AI request is a finished answer the authenticated consumer got through the AI gateway. Requests from the last 30 days are kept here, or less when log retention is shorter.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerAiRequestsFeedbackEndpoint {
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
   * @name Set AI request feedback
   * @description Flags the answer for the organization’s admins, or replaces the existing flag. Doesn’t keep the prompt and answer any longer.
   *
   * @param `aiRequestId` - string
   * @param `body` - ConsumerAiRequestsFeedbackSetBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAiRequestsFeedbackSetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  set(
    aiRequestId: string,
    body: ConsumerAiRequestsFeedbackSetBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAiRequestsFeedbackSetOutput> {
    let path = `consumer/ai-requests/${encodeURIComponent(aiRequestId)}/feedback`;

    let request = {
      path,
      body: mapConsumerAiRequestsFeedbackSetBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._put(request).transform(mapConsumerAiRequestsFeedbackSetOutput);
  }

  /**
   * @name Delete AI request feedback
   * @description Permanently deletes the flag and its note.
   *
   * @param `aiRequestId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerAiRequestsFeedbackDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    aiRequestId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerAiRequestsFeedbackDeleteOutput> {
    let path = `consumer/ai-requests/${encodeURIComponent(aiRequestId)}/feedback`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapConsumerAiRequestsFeedbackDeleteOutput
    );
  }
}
