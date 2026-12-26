import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsAudienceConsumerCountGetOutput = {
  object: 'connector.audience_consumer_count';
  connectorId: string;
  audienceIds: string[];
  consumerCount: number;
  consumerGroupCount: number;
};

export let mapManagementInstanceConnectorsAudienceConsumerCountGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceConsumerCountGetOutput>(
    ['connector_id', 'audience_ids', 'consumer_count', 'consumer_group_count']
  );

export type ManagementInstanceConnectorsAudienceConsumerCountGetQuery = {
  audienceId: string | string[];
};

export let mapManagementInstanceConnectorsAudienceConsumerCountGetQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsAudienceConsumerCountGetQuery>(
    ['audience_id']
  );
