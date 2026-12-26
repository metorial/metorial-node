import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerServersListOutput = {
  object: 'list';
  items: {
    object: 'consumer.server';
    id: string;
    status: 'active' | 'needs_reauth' | 'archived';
    name: string | null;
    description: string | null;
    connectorId: string | null;
    integrationId: string | null;
    account: {
      id: string;
      label: string | null;
      status: 'active' | 'needs_reauth' | 'archived';
      type: 'personal' | 'service_account';
    };
    credentials: 'follows_account' | 'pinned';
    urls: { oauth: string | null; direct: string | null };
    createdAt: Date;
    updatedAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerServersListOutput =
  /* @__PURE__ */ createMapper<ConsumerServersListOutput>(
    [7, [1, ['connector_id', 'integration_id', 'created_at', 'updated_at']]],
    1
  );

export type ConsumerServersListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  connectorId?: string | string[] | undefined;
  integrationId?: string | string[] | undefined;
  accountId?: string | string[] | undefined;
};

export let mapConsumerServersListQuery =
  /* @__PURE__ */ createMapper<ConsumerServersListQuery>([
    3,
    [[0, [1, ['connector_id', 'integration_id', 'account_id']]]]
  ]);
