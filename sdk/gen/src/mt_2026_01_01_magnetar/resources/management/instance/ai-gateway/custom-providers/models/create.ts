import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayCustomProvidersModelsCreateOutput = {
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
};

export let mapManagementInstanceAiGatewayCustomProvidersModelsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayCustomProvidersModelsCreateOutput>(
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
    ],
    1
  );

export type ManagementInstanceAiGatewayCustomProvidersModelsCreateBody = {
  vendorModelId: string;
  name?: string | null | undefined;
  enabled?: boolean | undefined;
  catalogModel?: 'auto' | string | null | undefined;
  pricing?:
    | {
        currency: 'USD';
        text?:
          | {
              input?: number | null | undefined;
              output?: number | null | undefined;
              cacheRead?: number | null | undefined;
              cacheWrite?:
                | { ttl?: string | null | undefined; price: number }[]
                | undefined;
              reasoning?: number | null | undefined;
            }
          | null
          | undefined;
        image?:
          | {
              input?: number | null | undefined;
              output?: number | null | undefined;
              cacheRead?: number | null | undefined;
              cacheWrite?:
                | { ttl?: string | null | undefined; price: number }[]
                | undefined;
              reasoning?: number | null | undefined;
            }
          | null
          | undefined;
        audio?:
          | {
              input?: number | null | undefined;
              output?: number | null | undefined;
              cacheRead?: number | null | undefined;
              cacheWrite?:
                | { ttl?: string | null | undefined; price: number }[]
                | undefined;
              reasoning?: number | null | undefined;
            }
          | null
          | undefined;
        video?:
          | {
              input?: number | null | undefined;
              output?: number | null | undefined;
              cacheRead?: number | null | undefined;
              cacheWrite?:
                | { ttl?: string | null | undefined; price: number }[]
                | undefined;
              reasoning?: number | null | undefined;
            }
          | null
          | undefined;
        contextTiers?:
          | {
              minInputTokens: number;
              input?: number | null | undefined;
              output?: number | null | undefined;
              cacheRead?: number | null | undefined;
              cacheWrite?:
                | { ttl?: string | null | undefined; price: number }[]
                | undefined;
            }[]
          | undefined;
        units?:
          | {
              modality: 'text' | 'image' | 'audio' | 'video';
              direction: 'input' | 'output';
              unit: string;
              price: number;
            }[]
          | undefined;
        webSearchPer1K?: number | null | undefined;
      }
    | null
    | undefined;
  contextTokens?: number | null | undefined;
  outputTokens?: number | null | undefined;
};

export let mapManagementInstanceAiGatewayCustomProvidersModelsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayCustomProvidersModelsCreateBody>(
    [
      'vendor_model_id',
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
            ['web_search_per_1k', 'webSearchPer1K']
          ]
        ]
      ],
      'context_tokens',
      'output_tokens'
    ]
  );
