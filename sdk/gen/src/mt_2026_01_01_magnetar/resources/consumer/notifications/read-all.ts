import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerNotificationsReadAllOutput = {
  object: 'consumer.notification_summary';
  unreadCount: number;
};

export let mapConsumerNotificationsReadAllOutput =
  /* @__PURE__ */ mapObject<ConsumerNotificationsReadAllOutput>([
    'unread_count'
  ]);
