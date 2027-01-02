import { createMapper } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceAiGatewayCustomProvidersListOutput = {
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

export let mapDashboardInstanceAiGatewayCustomProvidersListOutput =
  /* @__PURE__ */ createMapper<DashboardInstanceAiGatewayCustomProvidersListOutput>(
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

export type DashboardInstanceAiGatewayCustomProvidersListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & { id?: string | string[] | undefined };

export let mapDashboardInstanceAiGatewayCustomProvidersListQuery =
  /* @__PURE__ */ createMapper<DashboardInstanceAiGatewayCustomProvidersListQuery>(
    0
  );
