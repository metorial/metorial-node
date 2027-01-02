import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayConfigUpdateOutput = {
  object: 'ai_gateway.config';
  logRetentionDays: number;
  settings: {
    contentLogging: { requireLogPersistence: boolean; retentionDays: number };
    dataRouting: {
      allowedConnectionIds: string[] | null;
      allowedRegions: string[] | null;
      privateDecisions: {
        connectionId: string;
        baseUrl: string;
        model: string;
        region: string | null;
        estimatedCostUsd: number | null;
      }[];
    };
    toolRouting: {
      rules: {
        prefix: string;
        intent: string | null;
        tool: string;
        target: {
          transport: 'api' | 'mcp';
          url: string;
          authenticated: boolean;
          region: string | null;
          delegateGateway: boolean;
        } | null;
        rulesetId: string | null;
      }[];
    };
    metorialModels: { enabled: boolean };
    fallbacks: { enabled: boolean };
    limits: { whenUnavailable: 'allow' | 'block' };
    chatgptWork: { titleModel: string | null };
    claude: {
      backgroundModel: string | null;
      safeguardsReviewerModel: string | null;
    };
    costReporting: {
      gatewayFeeUsd: number;
      requireTokenCaseCode: boolean;
      groups: {
        consumerGroupId: string;
        name: string;
        allowedCaseCodes: string[] | null;
        costCenter: string | null;
      }[];
    };
    modelChanges: {
      comparisonRequired: boolean;
      approvedSuiteKey: string | null;
      minQuality: number;
      maxQualityDrop: number;
      maxP95Ms: number | null;
      minCases: number;
      maxAgeDays: number;
    };
  };
  planLimits: {
    metric: 'requests' | 'tokens' | 'metorial_spend_usd';
    amount: number;
    intervalSeconds: number;
    used: number | null;
    windowStart: Date | null;
    resetsAt: Date | null;
  }[];
  disabled: { reason: string | null; since: Date } | null;
  billingRestriction: { reason: string | null; since: Date } | null;
  inferenceUrl: string | null;
  updatedAt: Date;
};

export let mapManagementInstanceAiGatewayConfigUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayConfigUpdateOutput>(
    [
      'log_retention_days',
      [
        'settings',
        0,
        [
          1,
          [
            [
              'content_logging',
              1,
              [1, ['require_log_persistence', 'retention_days']]
            ],
            [
              'data_routing',
              1,
              [
                1,
                [
                  'allowed_connection_ids',
                  'allowed_regions',
                  [
                    'private_decisions',
                    1,
                    [
                      2,
                      [1, ['connection_id', 'base_url', 'estimated_cost_usd']]
                    ]
                  ]
                ]
              ]
            ],
            [
              'tool_routing',
              1,
              [
                1,
                [
                  [
                    'rules',
                    0,
                    [
                      2,
                      [
                        1,
                        [['target', 0, [1, ['delegate_gateway']]], 'ruleset_id']
                      ]
                    ]
                  ]
                ]
              ]
            ],
            'metorial_models',
            ['limits', 0, [1, ['when_unavailable']]],
            ['chatgpt_work', 1, [1, ['title_model']]],
            [
              'claude',
              0,
              [1, ['background_model', 'safeguards_reviewer_model']]
            ],
            [
              'cost_reporting',
              1,
              [
                1,
                [
                  'gateway_fee_usd',
                  'require_token_case_code',
                  [
                    'groups',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'consumer_group_id',
                          'allowed_case_codes',
                          'cost_center'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'model_changes',
              1,
              [
                1,
                [
                  'comparison_required',
                  'approved_suite_key',
                  'min_quality',
                  'max_quality_drop',
                  ['max_p95_ms', 'maxP95Ms'],
                  'min_cases',
                  'max_age_days'
                ]
              ]
            ]
          ]
        ]
      ],
      [
        'plan_limits',
        1,
        [2, [1, ['interval_seconds', ['window_start', 1, 4], 'resets_at']]]
      ],
      ['disabled', 0, [1, [['since', 0, 4]]]],
      ['billing_restriction', 1, [1, [['since', 0, 4]]]],
      'inference_url',
      'updated_at'
    ],
    1
  );

export type ManagementInstanceAiGatewayConfigUpdateBody = {
  expectedUpdatedAt?: Date | undefined;
  logRetentionDays?: number | undefined;
  settings?:
    | {
        contentLogging?:
          | {
              requireLogPersistence?: boolean | undefined;
              retentionDays?: number | undefined;
            }
          | undefined;
        dataRouting?:
          | {
              allowedConnectionIds?: string[] | null | undefined;
              allowedRegions?: string[] | null | undefined;
              privateDecisions?:
                | {
                    connectionId: string;
                    baseUrl: string;
                    model: string;
                    region?: string | undefined;
                    estimatedCostUsd?: number | undefined;
                  }[]
                | undefined;
            }
          | undefined;
        toolRouting?:
          | {
              rules: {
                prefix: string;
                intent?: string | undefined;
                tool: string;
                target?:
                  | {
                      transport: 'api' | 'mcp';
                      url: string;
                      authenticated: boolean;
                      region?: string | undefined;
                      delegateGateway?: boolean | undefined;
                      bearerToken?: string | undefined;
                    }
                  | undefined;
                rulesetId?: string | undefined;
              }[];
            }
          | undefined;
        metorialModels?: { enabled?: boolean | undefined } | undefined;
        fallbacks?: { enabled?: boolean | undefined } | undefined;
        limits?:
          { whenUnavailable?: 'allow' | 'block' | undefined } | undefined;
        chatgptWork?: { titleModel?: string | null | undefined } | undefined;
        claude?:
          | {
              backgroundModel?: string | null | undefined;
              safeguardsReviewerModel?: string | null | undefined;
            }
          | undefined;
        costReporting?:
          | {
              gatewayFeeUsd?: number | undefined;
              requireTokenCaseCode?: boolean | undefined;
              groups?:
                | {
                    consumerGroupId: string;
                    allowedCaseCodes?: string[] | undefined;
                    costCenter?: string | null | undefined;
                  }[]
                | undefined;
            }
          | undefined;
        modelChanges?:
          | {
              comparisonRequired?: boolean | undefined;
              approvedSuiteKey?: string | null | undefined;
              minQuality?: number | undefined;
              maxQualityDrop?: number | undefined;
              maxP95Ms?: number | null | undefined;
              minCases?: number | undefined;
              maxAgeDays?: number | undefined;
            }
          | undefined;
      }
    | undefined;
};

export let mapManagementInstanceAiGatewayConfigUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayConfigUpdateBody>(
    [
      'expected_updated_at',
      'log_retention_days',
      [
        'settings',
        0,
        [
          1,
          [
            [
              'content_logging',
              1,
              [1, ['require_log_persistence', 'retention_days']]
            ],
            [
              'data_routing',
              1,
              [
                1,
                [
                  'allowed_connection_ids',
                  'allowed_regions',
                  [
                    'private_decisions',
                    1,
                    [
                      2,
                      [1, ['connection_id', 'base_url', 'estimated_cost_usd']]
                    ]
                  ]
                ]
              ]
            ],
            [
              'tool_routing',
              1,
              [
                1,
                [
                  [
                    'rules',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          [
                            'target',
                            0,
                            [1, ['delegate_gateway', 'bearer_token']]
                          ],
                          'ruleset_id'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            'metorial_models',
            ['limits', 0, [1, ['when_unavailable']]],
            ['chatgpt_work', 1, [1, ['title_model']]],
            [
              'claude',
              0,
              [1, ['background_model', 'safeguards_reviewer_model']]
            ],
            [
              'cost_reporting',
              1,
              [
                1,
                [
                  'gateway_fee_usd',
                  'require_token_case_code',
                  [
                    'groups',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'consumer_group_id',
                          'allowed_case_codes',
                          'cost_center'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'model_changes',
              1,
              [
                1,
                [
                  'comparison_required',
                  'approved_suite_key',
                  'min_quality',
                  'max_quality_drop',
                  ['max_p95_ms', 'maxP95Ms'],
                  'min_cases',
                  'max_age_days'
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    1
  );
