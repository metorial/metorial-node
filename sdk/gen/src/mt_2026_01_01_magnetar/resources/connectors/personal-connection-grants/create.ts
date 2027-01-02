import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsPersonalConnectionGrantsCreateOutput = {
  object: 'connector.personal_connection_grant';
  id: string;
  connectorId: string;
  consumerGroup: { object: 'consumer.group#preview'; id: string; name: string };
  consumerProfile: {
    object: 'consumer.profile#preview';
    id: string;
    name: string;
    email: string;
  } | null;
  createdAt: Date;
};

export let mapConnectorsPersonalConnectionGrantsCreateOutput =
  /* @__PURE__ */ mapObject<ConnectorsPersonalConnectionGrantsCreateOutput>(
    ['connector_id', 'consumer_group', 'consumer_profile', 'created_at'],
    1
  );

export type ConnectorsPersonalConnectionGrantsCreateBody = {
  consumerGroupId?: string | undefined;
  consumerProfileId?: string | undefined;
};

export let mapConnectorsPersonalConnectionGrantsCreateBody =
  /* @__PURE__ */ mapObject<ConnectorsPersonalConnectionGrantsCreateBody>([
    'consumer_group_id',
    'consumer_profile_id'
  ]);
