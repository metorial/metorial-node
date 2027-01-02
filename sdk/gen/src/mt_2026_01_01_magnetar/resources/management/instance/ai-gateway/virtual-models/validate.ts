import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayVirtualModelsValidateOutput = {
  object: 'ai_gateway.virtual_model.validation';
  valid: boolean;
  errors: { path: string; message: string }[];
  warnings: {
    code:
      | 'slug_shadows_model'
      | 'model_unavailable'
      | 'decision_unavailable'
      | 'case_code_unavailable';
    message: string;
    path: string | null;
    model: string | null;
  }[];
  supportsOptimization: boolean;
  supportsRequestCostLimit: boolean;
  supportsMetadataPrecondition: boolean;
  currentVersionId: string | null;
  modelChanges: {
    required: boolean;
    canBypass: boolean;
    routes: {
      ruleId: string | null;
      leavesRule: boolean;
      nextRuleId: string | null;
      baselineRuleId: string | null;
      baselineModel: string;
      models: {
        model: string;
        status: 'missing' | 'outdated' | 'failed' | 'passed';
        message: string;
        comparisonId: string | null;
        flaggedCases: number | null;
      }[];
    }[];
    trafficChanges: {
      code:
        | 'rule_added'
        | 'rule_removed'
        | 'rule_order'
        | 'condition'
        | 'model_removed'
        | 'weights'
        | 'overrides'
        | 'optimization'
        | 'signals'
        | 'decision_model'
        | 'stickiness'
        | 'rollback';
      ruleId: string | null;
      message: string;
    }[];
  } | null;
};

export let mapManagementInstanceAiGatewayVirtualModelsValidateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsValidateOutput>(
    [
      'supports_optimization',
      'supports_request_cost_limit',
      'supports_metadata_precondition',
      'current_version_id',
      [
        'model_changes',
        1,
        [
          1,
          [
            'can_bypass',
            [
              'routes',
              0,
              [
                2,
                [
                  1,
                  [
                    'rule_id',
                    'leaves_rule',
                    'next_rule_id',
                    'baseline_rule_id',
                    'baseline_model',
                    ['models', 0, [2, [1, ['comparison_id', 'flagged_cases']]]]
                  ]
                ]
              ]
            ],
            ['traffic_changes', 1, [2, [1, ['rule_id']]]]
          ]
        ]
      ]
    ]
  );

export type ManagementInstanceAiGatewayVirtualModelsValidateBody = {
  definition: Record<string, any>;
  slug?: string | undefined;
};

export let mapManagementInstanceAiGatewayVirtualModelsValidateBody =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayVirtualModelsValidateBody>(
    0
  );
