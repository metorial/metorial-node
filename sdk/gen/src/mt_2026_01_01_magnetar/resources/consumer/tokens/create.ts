import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerTokensCreateOutput = {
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
};

export let mapConsumerTokensCreateOutput =
  /* @__PURE__ */ mapObject<ConsumerTokensCreateOutput>(
    ['server_id', 'last_used_at', 'expires_at', 'created_at'],
    1
  );

export type ConsumerTokensCreateBody = {
  name: string;
  description?: string | undefined;
  serverId?: string | undefined;
};

export let mapConsumerTokensCreateBody =
  /* @__PURE__ */ mapObject<ConsumerTokensCreateBody>(['server_id']);
