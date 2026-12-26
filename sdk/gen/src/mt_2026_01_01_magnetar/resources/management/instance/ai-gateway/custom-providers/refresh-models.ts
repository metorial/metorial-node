import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayCustomProvidersRefreshModelsOutput = {
  object: 'ai_gateway.custom_provider';
  id: string;
  slug: string;
  name: string;
  description: string | null;
  dialect:
    'openai_chat_completions' | 'openai_responses' | 'anthropic_messages';
  baseUrl: string;
  allowUndeclaredModels: boolean;
  modelCount: number;
  modelSync: {
    status: 'idle' | 'syncing' | 'failed' | 'unsupported';
    error: string | null;
    lastSyncedAt: Date | null;
    nextSyncAt: Date | null;
  };
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceAiGatewayCustomProvidersRefreshModelsOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayCustomProvidersRefreshModelsOutput>(
    [
      'base_url',
      'allow_undeclared_models',
      'model_count',
      ['model_sync', 1, [1, ['last_synced_at', 'next_sync_at']]],
      'deleted_at',
      'created_at',
      'updated_at'
    ],
    1
  );
