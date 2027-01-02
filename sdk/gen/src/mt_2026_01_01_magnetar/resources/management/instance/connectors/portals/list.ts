import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsPortalsListOutput = {
  object: 'list';
  items: {
    object: 'connector.portal';
    id: string;
    connectorId: string;
    portal: { id: string; name: string; slug: string };
    listing: { id: string; name: string; isDiscoverable: boolean };
    access: {
      id: string;
      origin: 'share' | 'audience';
      consumerGroup: { id: string; name: string };
    }[];
    connectionsCount: number;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsPortalsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsPortalsListOutput>([
    7,
    [
      1,
      [
        'connector_id',
        ['listing', 0, [1, ['is_discoverable']]],
        ['access', 0, [2, [1, ['consumer_group']]]],
        'connections_count'
      ]
    ]
  ]);

export type ManagementInstanceConnectorsPortalsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapManagementInstanceConnectorsPortalsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsPortalsListQuery>(0);
