import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConsumerMagicMcpManagerActionsRunOutput = {
  object: 'consumer.magic_mcp_manager.action_result';
  ok: boolean;
  result: any;
  state: any;
  token: string | null;
  change: any;
  error: {
    code:
      | 'invalid_token'
      | 'token_expired'
      | 'grant_mismatch'
      | 'invalid_params'
      | 'not_found'
      | 'forbidden_by_policy'
      | 'conflict';
    message: string;
  } | null;
};

export let mapConsumerMagicMcpManagerActionsRunOutput =
  /* @__PURE__ */ createMapper<ConsumerMagicMcpManagerActionsRunOutput>(0);

export type ConsumerMagicMcpManagerActionsRunBody = {
  token: string;
  method: string;
  params?: Record<string, any> | undefined;
  idempotencyKey?: string | undefined;
};

export let mapConsumerMagicMcpManagerActionsRunBody =
  /* @__PURE__ */ mapObject<ConsumerMagicMcpManagerActionsRunBody>([
    'idempotency_key'
  ]);
