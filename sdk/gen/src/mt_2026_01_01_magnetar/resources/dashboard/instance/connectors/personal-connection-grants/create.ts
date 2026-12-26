import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput = {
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

export let mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsPersonalConnectionGrantsCreateOutput>(
    ['connector_id', 'consumer_group', 'consumer_profile', 'created_at'],
    1
  );

export type DashboardInstanceConnectorsPersonalConnectionGrantsCreateBody = {
  consumerGroupId?: string | undefined;
  consumerProfileId?: string | undefined;
};

export let mapDashboardInstanceConnectorsPersonalConnectionGrantsCreateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsPersonalConnectionGrantsCreateBody>(
    ['consumer_group_id', 'consumer_profile_id']
  );
