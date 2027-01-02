import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayVirtualModelsComparisonsCreateOutput = {
  object: 'ai_gateway.virtual_model.comparison';
  id: string;
  ruleId: string | null;
  condition: string | null;
  suiteKey: string | null;
  baselineModel: string;
  caseCount: number;
  importedCases: number;
  flaggedCases: number | null;
  models: {
    model: string;
    completedCases: number;
    quality: number | null;
    exactScores: number;
    personScores: number;
    costUsd: number | null;
    p95Ms: number | null;
  }[];
  results:
    | {
        case: number;
        model: string;
        requestId: string | null;
        score: number | null;
        scoreSource: 'exact' | 'person' | null;
        costUsd: number | null;
        latencyMs: number | null;
      }[]
    | null;
  createdAt: Date;
};

export let mapManagementInstanceAiGatewayVirtualModelsComparisonsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsComparisonsCreateOutput>(
    [
      'rule_id',
      'suite_key',
      'baseline_model',
      'case_count',
      'imported_cases',
      'flagged_cases',
      [
        'models',
        0,
        [
          2,
          [
            1,
            [
              'completed_cases',
              'exact_scores',
              'person_scores',
              'cost_usd',
              ['p95_ms', 'p95Ms']
            ]
          ]
        ]
      ],
      [
        'results',
        0,
        [2, [1, ['request_id', 'score_source', 'cost_usd', 'latency_ms']]]
      ],
      'created_at'
    ],
    1
  );

export type ManagementInstanceAiGatewayVirtualModelsComparisonsCreateBody = {
  definition: {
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
            reasoningEffort?: 'minimal' | 'low' | 'medium' | 'high' | undefined;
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
            reasoningEffort?: 'minimal' | 'low' | 'medium' | 'high' | undefined;
            maxOutputTokens?: number | undefined;
            temperature?: number | undefined;
          }
        | undefined;
    };
    stickiness?:
      { metadataKey: string; ttlSeconds?: number | undefined } | undefined;
  };
  ruleId: string | null;
  leavesRule?: boolean | undefined;
  nextRuleId?: string | null | undefined;
  baseVersionId?: string | undefined;
  baselineModel: string;
  candidateModels: string[];
  caseCount: number;
  results: {
    case: number;
    model: string;
    requestId: string | null;
    score: number | null;
    scoreSource: 'exact' | 'person' | null;
  }[];
  sourceRequestIds?: (string | null)[] | undefined;
};

export let mapManagementInstanceAiGatewayVirtualModelsComparisonsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsComparisonsCreateBody>(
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
      'rule_id',
      'leaves_rule',
      'next_rule_id',
      'base_version_id',
      'baseline_model',
      'candidate_models',
      'case_count',
      ['results', 0, [2, [1, ['request_id', 'score_source']]]],
      'source_request_ids'
    ]
  );
