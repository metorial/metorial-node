import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsAudienceGrantsGetOutput = {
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

export let mapManagementInstanceConnectorsAudienceGrantsGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceGrantsGetOutput>(
    ['connector_id', 'audience_id', 'consumer_group', 'created_at'],
    1
  );
