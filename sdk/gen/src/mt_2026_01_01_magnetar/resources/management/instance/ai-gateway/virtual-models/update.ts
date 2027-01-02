import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayVirtualModelsUpdateOutput = {
  object: 'ai_gateway.virtual_model';
  id: string;
  slug: string;
  name: string;
  description: string | null;
  currentVersion: {
    object: 'ai_gateway.virtual_model.version';
    id: string;
    number: number;
    definition: {
      maxEstimatedRequestCostUsd: number | null;
      decision: {
        model: 'clef-flash' | 'clef' | 'jev' | 'self-hosted';
        connectionId: string | null;
        timeoutMs: number | null;
        onError: 'default' | 'fail' | null;
        context: {
          priorTurns: number | null;
          maxChars: number | null;
          includeSystem: boolean | null;
          includeToolNames: boolean | null;
        } | null;
      } | null;
      signals: Record<
        string,
        | { type: 'boolean'; instructions: string }
        | {
            type: 'choice';
            instructions: string;
            options: Record<string, string>;
          }
        | { type: 'score'; instructions: string; levels: string[] }
      > | null;
      rules: {
        id: string;
        description: string | null;
        when: string;
        models: { model: string; weight: number | null }[];
        optimization: {
          priority: 'weighted' | 'lowest_cost' | 'highest_quality' | null;
          maxEstimatedCostUsd: number | null;
          minQuality: number | null;
        } | null;
        overrides: {
          reasoningEffort: 'minimal' | 'low' | 'medium' | 'high' | null;
          maxOutputTokens: number | null;
          temperature: number | null;
        } | null;
      }[];
      default: {
        models: { model: string; weight: number | null }[];
        optimization: {
          priority: 'weighted' | 'lowest_cost' | 'highest_quality' | null;
          maxEstimatedCostUsd: number | null;
          minQuality: number | null;
        } | null;
        overrides: {
          reasoningEffort: 'minimal' | 'low' | 'medium' | 'high' | null;
          maxOutputTokens: number | null;
          temperature: number | null;
        } | null;
      };
      stickiness: { metadataKey: string; ttlSeconds: number | null } | null;
    };
    targetModels: string[];
    comparisonIds: string[];
    comparisonMissing: boolean;
    bypassReason: string | null;
    createdAt: Date;
  } | null;
  warnings: {
    code: 'slug_shadows_model' | 'model_unavailable' | 'case_code_unavailable';
    message: string;
    parameter: string | null;
    model: string | null;
  }[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
};

export let mapManagementInstanceAiGatewayVirtualModelsUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsUpdateOutput>(
    [
      [
        'current_version',
        1,
        [
          1,
          [
            [
              'definition',
              0,
              [
                1,
                [
                  'max_estimated_request_cost_usd',
                  [
                    'decision',
                    0,
                    [
                      1,
                      [
                        'connection_id',
                        'timeout_ms',
                        'on_error',
                        [
                          'context',
                          0,
                          [
                            1,
                            [
                              'prior_turns',
                              'max_chars',
                              'include_system',
                              'include_tool_names'
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    'rules',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          [
                            'optimization',
                            0,
                            [1, ['max_estimated_cost_usd', 'min_quality']]
                          ],
                          [
                            'overrides',
                            0,
                            [1, ['reasoning_effort', 'max_output_tokens']]
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    'default',
                    0,
                    [
                      1,
                      [
                        [
                          'optimization',
                          0,
                          [1, ['max_estimated_cost_usd', 'min_quality']]
                        ],
                        [
                          'overrides',
                          0,
                          [1, ['reasoning_effort', 'max_output_tokens']]
                        ]
                      ]
                    ]
                  ],
                  ['stickiness', 0, [1, ['metadata_key', 'ttl_seconds']]]
                ]
              ]
            ],
            'target_models',
            'comparison_ids',
            'comparison_missing',
            'bypass_reason',
            'created_at'
          ]
        ]
      ],
      'created_at',
      'updated_at',
      'deleted_at'
    ],
    1
  );

export type ManagementInstanceAiGatewayVirtualModelsUpdateBody = {
  name?: string | undefined;
  description?: string | null | undefined;
  definition?:
    | {
        maxEstimatedRequestCostUsd?: number | undefined;
        decision?:
          | {
              model: 'clef-flash' | 'clef' | 'jev' | 'self-hosted';
              connectionId?: string | undefined;
              timeoutMs?: number | undefined;
              onError?: 'default' | 'fail' | undefined;
              context?:
                | {
                    priorTurns?: number | undefined;
                    maxChars?: number | undefined;
                    includeSystem?: boolean | undefined;
                    includeToolNames?: boolean | undefined;
                  }
                | undefined;
            }
          | undefined;
        signals?:
          | Record<
              string,
              | { type: 'boolean'; instructions: string }
              | {
                  type: 'choice';
                  instructions: string;
                  options: Record<string, string>;
                }
              | { type: 'score'; instructions: string; levels: string[] }
            >
          | undefined;
        rules: {
          id: string;
          description?: string | undefined;
          when: string;
          models: { model: string; weight?: number | undefined }[];
          optimization?:
            | {
                priority?:
                  'weighted' | 'lowest_cost' | 'highest_quality' | undefined;
                maxEstimatedCostUsd?: number | undefined;
                minQuality?: number | undefined;
              }
            | undefined;
          overrides?:
            | {
                reasoningEffort?:
                  'minimal' | 'low' | 'medium' | 'high' | undefined;
                maxOutputTokens?: number | undefined;
                temperature?: number | undefined;
              }
            | undefined;
        }[];
        default: {
          models: { model: string; weight?: number | undefined }[];
          optimization?:
            | {
                priority?:
                  'weighted' | 'lowest_cost' | 'highest_quality' | undefined;
                maxEstimatedCostUsd?: number | undefined;
                minQuality?: number | undefined;
              }
            | undefined;
          overrides?:
            | {
                reasoningEffort?:
                  'minimal' | 'low' | 'medium' | 'high' | undefined;
                maxOutputTokens?: number | undefined;
                temperature?: number | undefined;
              }
            | undefined;
        };
        stickiness?:
          { metadataKey: string; ttlSeconds?: number | undefined } | undefined;
      }
    | undefined;
  bypassReason?: string | undefined;
  expectedVersionId?: string | undefined;
  expectedMetadata?: { name: string; description: string | null } | undefined;
};

export let mapManagementInstanceAiGatewayVirtualModelsUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsUpdateBody>(
    [
      [
        'definition',
        0,
        [
          1,
          [
            'max_estimated_request_cost_usd',
            [
              'decision',
              0,
              [
                1,
                [
                  'connection_id',
                  'timeout_ms',
                  'on_error',
                  [
                    'context',
                    0,
                    [
                      1,
                      [
                        'prior_turns',
                        'max_chars',
                        'include_system',
                        'include_tool_names'
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'rules',
              0,
              [
                2,
                [
                  1,
                  [
                    [
                      'optimization',
                      0,
                      [1, ['max_estimated_cost_usd', 'min_quality']]
                    ],
                    [
                      'overrides',
                      0,
                      [1, ['reasoning_effort', 'max_output_tokens']]
                    ]
                  ]
                ]
              ]
            ],
            [
              'default',
              0,
              [
                1,
                [
                  [
                    'optimization',
                    0,
                    [1, ['max_estimated_cost_usd', 'min_quality']]
                  ],
                  [
                    'overrides',
                    0,
                    [1, ['reasoning_effort', 'max_output_tokens']]
                  ]
                ]
              ]
            ],
            ['stickiness', 0, [1, ['metadata_key', 'ttl_seconds']]]
          ]
        ]
      ],
      'bypass_reason',
      'expected_version_id',
      'expected_metadata'
    ]
  );
