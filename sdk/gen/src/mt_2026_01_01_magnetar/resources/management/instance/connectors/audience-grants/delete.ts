import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsAudienceGrantsDeleteOutput = {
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

export let mapManagementInstanceConnectorsAudienceGrantsDeleteOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceGrantsDeleteOutput>(
    ['connector_id', 'audience_id', 'consumer_group', 'created_at'],
    1
  );
