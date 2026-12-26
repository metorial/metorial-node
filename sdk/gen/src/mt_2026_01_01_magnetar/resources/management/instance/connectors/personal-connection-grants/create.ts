import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsPersonalConnectionGrantsCreateOutput = {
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

export let mapManagementInstanceConnectorsPersonalConnectionGrantsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsPersonalConnectionGrantsCreateOutput>(
    ['connector_id', 'consumer_group', 'consumer_profile', 'created_at'],
    1
  );

export type ManagementInstanceConnectorsPersonalConnectionGrantsCreateBody = {
  consumerGroupId?: string | undefined;
  consumerProfileId?: string | undefined;
};

export let mapManagementInstanceConnectorsPersonalConnectionGrantsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsPersonalConnectionGrantsCreateBody>(
    ['consumer_group_id', 'consumer_profile_id']
  );
