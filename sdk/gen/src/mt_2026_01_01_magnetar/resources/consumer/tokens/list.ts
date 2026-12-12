import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerTokensListOutput = {
  object: 'list';
  items: {
    object: 'consumer.mcp_token';
    id: string;
    name: string | null;
    description: string | null;
    scope: 'all_servers' | 'server';
    serverId: string | null;
    secret: string | null;
    lastUsedAt: Date | null;
    expiresAt: Date | null;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerTokensListOutput =
  /* @__PURE__ */ createMapper<ConsumerTokensListOutput>(
    [7, [1, ['server_id', 'last_used_at', 'expires_at', 'created_at']]],
    1
  );

export type ConsumerTokensListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & { serverId?: string | undefined };

export let mapConsumerTokensListQuery =
  /* @__PURE__ */ createMapper<ConsumerTokensListQuery>([
    3,
    [[0, [1, ['server_id']]]]
  ]);
