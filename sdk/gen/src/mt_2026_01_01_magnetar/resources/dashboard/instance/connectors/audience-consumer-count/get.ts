import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsAudienceConsumerCountGetOutput = {
  object: 'connector.audience_consumer_count';
  connectorId: string;
  audienceIds: string[];
  consumerCount: number;
  consumerGroupCount: number;
};

export let mapDashboardInstanceConnectorsAudienceConsumerCountGetOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsAudienceConsumerCountGetOutput>(
    ['connector_id', 'audience_ids', 'consumer_count', 'consumer_group_count']
  );

export type DashboardInstanceConnectorsAudienceConsumerCountGetQuery = {
  audienceId: string | string[];
};

export let mapDashboardInstanceConnectorsAudienceConsumerCountGetQuery =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsAudienceConsumerCountGetQuery>(
    ['audience_id']
  );
