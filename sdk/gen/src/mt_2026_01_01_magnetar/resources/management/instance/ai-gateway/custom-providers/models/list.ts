import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayCustomProvidersModelsListOutput = {
  object: 'list';
  items: {
    object: 'ai_gateway.custom_provider_model';
    id: string;
    customProviderId: string;
    vendorModelId: string;
    modelName: string;
    name: string | null;
    ownedBy: string | null;
    source: 'discovered' | 'manual';
    enabled: boolean;
    availability: 'available' | 'missing';
    mapping: 'auto' | 'manual' | 'none';
    catalogModel: { id: string; slug: string; name: string } | null;
    pricing: {
      currency: 'USD';
      text: {
        input: number | null;
        output: number | null;
        cacheRead: number | null;
        cacheWrite: { ttl: string | null; price: number }[];
        reasoning: number | null;
      } | null;
      image: {
        input: number | null;
        output: number | null;
        cacheRead: number | null;
        cacheWrite: { ttl: string | null; price: number }[];
        reasoning: number | null;
      } | null;
      audio: {
        input: number | null;
        output: number | null;
        cacheRead: number | null;
        cacheWrite: { ttl: string | null; price: number }[];
        reasoning: number | null;
      } | null;
      video: {
        input: number | null;
        output: number | null;
        cacheRead: number | null;
        cacheWrite: { ttl: string | null; price: number }[];
        reasoning: number | null;
      } | null;
      contextTiers: {
        minInputTokens: number;
        input: number | null;
        output: number | null;
        cacheRead: number | null;
        cacheWrite: { ttl: string | null; price: number }[];
      }[];
      units: {
        modality: 'text' | 'image' | 'audio' | 'video';
        direction: 'input' | 'output';
        unit: string;
        price: number;
      }[];
      webSearchPer1K: number | null;
      conditions: {
        label: string;
        description: string;
        modality: 'text' | 'image' | 'audio' | 'video';
        rates: {
          input: number | null;
          output: number | null;
          cacheRead: number | null;
          cacheWrite: { ttl: string | null; price: number }[];
          reasoning: number | null;
        };
      }[];
    } | null;
    contextTokens: number | null;
    outputTokens: number | null;
    lastSeenAt: Date | null;
    missingSince: Date | null;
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

export let mapManagementInstanceAiGatewayCustomProvidersModelsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayCustomProvidersModelsListOutput>(
    [
      7,
      [
        1,
        [
          'custom_provider_id',
          'vendor_model_id',
          'model_name',
          'owned_by',
          'catalog_model',
          [
            'pricing',
            0,
            [
              1,
              [
                ['text', 0, [1, ['cache_read', 'cache_write']]],
                ['image', 0, [1, ['cache_read', 'cache_write']]],
                ['audio', 0, [1, ['cache_read', 'cache_write']]],
                ['video', 0, [1, ['cache_read', 'cache_write']]],
                [
                  'context_tiers',
                  1,
                  [2, [1, ['min_input_tokens', 'cache_read', 'cache_write']]]
                ],
                ['web_search_per_1k', 'webSearchPer1K'],
                [
                  'conditions',
                  0,
                  [2, [1, [['rates', 0, [1, ['cache_read', 'cache_write']]]]]]
                ]
              ]
            ]
          ],
          'context_tokens',
          'output_tokens',
          'last_seen_at',
          ['missing_since', 1, 4],
          'created_at',
          'updated_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceAiGatewayCustomProvidersModelsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  availability?:
    'available' | 'missing' | ('available' | 'missing')[] | undefined;
  search?: string | undefined;
};

export let mapManagementInstanceAiGatewayCustomProvidersModelsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayCustomProvidersModelsListQuery>(
    0
  );
