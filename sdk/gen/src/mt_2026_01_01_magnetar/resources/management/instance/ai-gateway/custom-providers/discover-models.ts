import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayCustomProvidersDiscoverModelsOutput = {
  object: 'ai_gateway.custom_model_discovery';
  status: 'ok' | 'unauthorized' | 'unsupported' | 'failed';
  httpStatus: number | null;
  message: string | null;
  hasMore: boolean;
  models: {
    vendorModelId: string;
    name: string | null;
    ownedBy: string | null;
    contextTokens: number | null;
  }[];
};

export let mapManagementInstanceAiGatewayCustomProvidersDiscoverModelsOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayCustomProvidersDiscoverModelsOutput>(
    [
      'http_status',
      'has_more',
      ['models', 0, [2, [1, ['vendor_model_id', 'owned_by', 'context_tokens']]]]
    ]
  );

export type ManagementInstanceAiGatewayCustomProvidersDiscoverModelsBody = {
  dialect:
    'openai_chat_completions' | 'openai_responses' | 'anthropic_messages';
  baseUrl: string;
  credentials?: Record<string, string | Record<string, string>> | undefined;
};

export let mapManagementInstanceAiGatewayCustomProvidersDiscoverModelsBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayCustomProvidersDiscoverModelsBody>(
    ['base_url']
  );
