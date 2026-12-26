import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsAudienceGrantsCreateOutput = {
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

export let mapManagementInstanceConnectorsAudienceGrantsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceGrantsCreateOutput>(
    ['connector_id', 'audience_id', 'consumer_group', 'created_at'],
    1
  );

export type ManagementInstanceConnectorsAudienceGrantsCreateBody = {
  audienceId: string;
  consumerGroupId: string;
};

export let mapManagementInstanceConnectorsAudienceGrantsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceGrantsCreateBody>(
    ['audience_id', 'consumer_group_id']
  );
