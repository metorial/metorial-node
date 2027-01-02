import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsAudienceGrantsCreateOutput = {
  object: 'connector.audience_grant';
  id: string;
  connectorId: string;
  audienceId: string;
  audience: {
    object: 'connector.audience#preview';
    id: string;
    name: string | null;
    status: 'draft' | 'published' | 'removed';
  };
  consumerGroup: { object: 'consumer.group#preview'; id: string; name: string };
  createdAt: Date;
};

export let mapDashboardInstanceConnectorsAudienceGrantsCreateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsAudienceGrantsCreateOutput>(
    ['connector_id', 'audience_id', 'consumer_group', 'created_at'],
    1
  );

export type DashboardInstanceConnectorsAudienceGrantsCreateBody = {
  audienceId: string;
  consumerGroupId: string;
};

export let mapDashboardInstanceConnectorsAudienceGrantsCreateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsAudienceGrantsCreateBody>(
    ['audience_id', 'consumer_group_id']
  );
