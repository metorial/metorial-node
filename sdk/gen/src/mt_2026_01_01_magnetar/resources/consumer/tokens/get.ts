import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerTokensGetOutput = {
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

export let mapConsumerTokensGetOutput =
  /* @__PURE__ */ mapObject<ConsumerTokensGetOutput>(
    ['server_id', 'last_used_at', 'expires_at', 'created_at'],
    1
  );
