import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayVirtualModelsComparisonsGetOutput = {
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

export let mapManagementInstanceAiGatewayVirtualModelsComparisonsGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayVirtualModelsComparisonsGetOutput>(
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
