import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayCustomProvidersListOutput = {
  object: 'list';
  items: {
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
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceAiGatewayCustomProvidersListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayCustomProvidersListOutput>(
    [
      7,
      [
        1,
        [
          'base_url',
          'allow_undeclared_models',
          'model_count',
          ['model_sync', 1, [1, ['last_synced_at', 'next_sync_at']]],
          'deleted_at',
          'created_at',
          'updated_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceAiGatewayCustomProvidersListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & { id?: string | string[] | undefined };

export let mapManagementInstanceAiGatewayCustomProvidersListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayCustomProvidersListQuery>(
    0
  );
