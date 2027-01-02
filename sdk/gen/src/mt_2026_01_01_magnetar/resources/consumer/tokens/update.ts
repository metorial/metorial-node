import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConsumerTokensUpdateOutput = {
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

export let mapConsumerTokensUpdateOutput =
  /* @__PURE__ */ mapObject<ConsumerTokensUpdateOutput>(
    ['server_id', 'last_used_at', 'expires_at', 'created_at'],
    1
  );

export type ConsumerTokensUpdateBody = {
  name?: string | undefined;
  description?: string | null | undefined;
};

export let mapConsumerTokensUpdateBody =
  /* @__PURE__ */ createMapper<ConsumerTokensUpdateBody>(0);
