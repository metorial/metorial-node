import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsPersonalConnectionGrantsGetOutput = {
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

export let mapManagementInstanceConnectorsPersonalConnectionGrantsGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsPersonalConnectionGrantsGetOutput>(
    ['connector_id', 'consumer_group', 'consumer_profile', 'created_at'],
    1
  );
