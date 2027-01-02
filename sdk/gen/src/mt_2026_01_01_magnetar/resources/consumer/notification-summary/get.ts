import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerNotificationSummaryGetOutput = {
  object: 'consumer.notification_summary';
  unreadCount: number;
};

export let mapConsumerNotificationSummaryGetOutput =
  /* @__PURE__ */ mapObject<ConsumerNotificationSummaryGetOutput>([
    'unread_count'
  ]);
