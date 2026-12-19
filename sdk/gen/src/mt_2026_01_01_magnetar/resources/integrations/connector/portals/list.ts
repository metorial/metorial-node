import { createMapper } from '@metorial/util-resource-mapper/compact';

export type IntegrationsConnectorPortalsListOutput = {
  object: 'list';
  items: {
    object: 'integration.connector.portal';
    id: string;
    portal: { id: string; name: string; slug: string };
    listing: { id: string; name: string; isDiscoverable: boolean };
    access: { id: string; consumerGroup: { id: string; name: string } }[];
    connectionsCount: number;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapIntegrationsConnectorPortalsListOutput =
  /* @__PURE__ */ createMapper<IntegrationsConnectorPortalsListOutput>([
    7,
    [
      1,
      [
        ['listing', 0, [1, ['is_discoverable']]],
        ['access', 0, [2, [1, ['consumer_group']]]],
        'connections_count'
      ]
    ]
  ]);

export type IntegrationsConnectorPortalsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapIntegrationsConnectorPortalsListQuery =
  /* @__PURE__ */ createMapper<IntegrationsConnectorPortalsListQuery>(0);
