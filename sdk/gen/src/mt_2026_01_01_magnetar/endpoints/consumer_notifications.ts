import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapConsumerNotificationsArchiveOutput,
  mapConsumerNotificationsGetOutput,
  mapConsumerNotificationsListOutput,
  mapConsumerNotificationsListQuery,
  mapConsumerNotificationsReadAllOutput,
  mapConsumerNotificationsReadOutput,
  type ConsumerNotificationsArchiveOutput,
  type ConsumerNotificationsGetOutput,
  type ConsumerNotificationsListOutput,
  type ConsumerNotificationsListQuery,
  type ConsumerNotificationsReadAllOutput,
  type ConsumerNotificationsReadOutput
} from '../resources';

/**
 * @name Consumer Notifications controller
 * @description A consumer notification tells the signed-in consumer about something that concerns them, such as an account to reconnect, a change to a skill they own, or a reviewed access request.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialConsumerNotificationsEndpoint {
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
   * @name List notifications
   * @description Returns a paginated list of the authenticated consumer profile’s notifications, newest first unless you set `order`.
   *
   * @param `query` - ConsumerNotificationsListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationsListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    query?: ConsumerNotificationsListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerNotificationsListOutput> {
    let path = 'consumer/notifications';

    let request = {
      path,

      query: query
        ? mapConsumerNotificationsListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerNotificationsListOutput);
  }

  /**
   * @name Mark all notifications read
   * @description Marks every unread notification as read and returns the new summary.
   *
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationsReadAllOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  readAll(opts?: {
    headers?: Record<string, string>;
  }): Promise<ConsumerNotificationsReadAllOutput> {
    let path = 'consumer/notifications/read-all';

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerNotificationsReadAllOutput);
  }

  /**
   * @name Get notification
   * @description Retrieves a notification.
   *
   * @param `consumerNotificationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationsGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    consumerNotificationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerNotificationsGetOutput> {
    let path = `consumer/notifications/${encodeURIComponent(consumerNotificationId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(mapConsumerNotificationsGetOutput);
  }

  /**
   * @name Mark notification read
   * @description Marks a notification as read. Archived notifications stay archived.
   *
   * @param `consumerNotificationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationsReadOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  read(
    consumerNotificationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerNotificationsReadOutput> {
    let path = `consumer/notifications/${encodeURIComponent(consumerNotificationId)}/read`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerNotificationsReadOutput);
  }

  /**
   * @name Archive notification
   * @description Archives a notification, which also marks it read. Archived notifications are left out of lists by default.
   *
   * @param `consumerNotificationId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns ConsumerNotificationsArchiveOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  archive(
    consumerNotificationId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<ConsumerNotificationsArchiveOutput> {
    let path = `consumer/notifications/${encodeURIComponent(consumerNotificationId)}/archive`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(mapConsumerNotificationsArchiveOutput);
  }
}
