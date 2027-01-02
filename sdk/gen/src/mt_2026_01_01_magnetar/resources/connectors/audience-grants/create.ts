import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsAudienceGrantsCreateOutput = {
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

export let mapConnectorsAudienceGrantsCreateOutput =
  /* @__PURE__ */ mapObject<ConnectorsAudienceGrantsCreateOutput>(
    ['connector_id', 'audience_id', 'consumer_group', 'created_at'],
    1
  );

export type ConnectorsAudienceGrantsCreateBody = {
  audienceId: string;
  consumerGroupId: string;
};

export let mapConnectorsAudienceGrantsCreateBody =
  /* @__PURE__ */ mapObject<ConnectorsAudienceGrantsCreateBody>([
    'audience_id',
    'consumer_group_id'
  ]);
