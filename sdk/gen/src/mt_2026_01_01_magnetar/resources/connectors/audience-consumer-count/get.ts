import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsAudienceConsumerCountGetOutput = {
  object: 'connector.audience_consumer_count';
  connectorId: string;
  audienceIds: string[];
  consumerCount: number;
  consumerGroupCount: number;
};

export let mapConnectorsAudienceConsumerCountGetOutput =
  /* @__PURE__ */ mapObject<ConnectorsAudienceConsumerCountGetOutput>([
    'connector_id',
    'audience_ids',
    'consumer_count',
    'consumer_group_count'
  ]);

export type ConnectorsAudienceConsumerCountGetQuery = {
  audienceId: string | string[];
};

export let mapConnectorsAudienceConsumerCountGetQuery =
  /* @__PURE__ */ mapObject<ConnectorsAudienceConsumerCountGetQuery>([
    'audience_id'
  ]);
