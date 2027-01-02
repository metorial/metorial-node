import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerNotificationSummaryGetOutput,
  type ConsumerNotificationSummaryGetOutput
} from '../resources';

/**
 * @name Consumer Notifications controller
 * @description A consumer notification tells the signed-in consumer about something that concerns them, such as an account to reconnect, a change to a skill they own, or a reviewed access request.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerNotificationSummaryEndpoint {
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
   * @name Get notification summary
   * @description Retrieves the number of unread notifications.
   *
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationSummaryGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(opts?: {
    headers?: Record<string, string>;
  }): Promise<ConsumerNotificationSummaryGetOutput> {
    let path = 'consumer/notification-summary';

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapConsumerNotificationSummaryGetOutput
    );
  }
}
