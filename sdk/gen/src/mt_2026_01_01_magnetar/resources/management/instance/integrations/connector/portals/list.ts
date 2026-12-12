import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsConnectorPortalsListOutput = {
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

export let mapManagementInstanceIntegrationsConnectorPortalsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceIntegrationsConnectorPortalsListOutput>(
    [
      7,
      [
        1,
        [
          ['listing', 0, [1, ['is_discoverable']]],
          ['access', 0, [2, [1, ['consumer_group']]]],
          'connections_count'
        ]
      ]
    ]
  );

export type ManagementInstanceIntegrationsConnectorPortalsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapManagementInstanceIntegrationsConnectorPortalsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceIntegrationsConnectorPortalsListQuery>(
    0
  );
