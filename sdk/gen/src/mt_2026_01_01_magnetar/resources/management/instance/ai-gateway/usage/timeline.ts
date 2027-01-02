import { withRecordValues } from '../../../../../recordValues';
import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayUsageTimelineOutput = {
  object: 'ai_gateway.usage_timeline';
  interval: '5m' | '15m' | '1h' | '6h' | '1d';
  from: Date;
  to: Date;
  groupBy:
    | 'model'
    | 'provider'
    | 'provider_connection'
    | 'token'
    | 'consumer'
    | 'virtual_model'
    | 'rule'
    | 'source'
    | 'case_code'
    | 'consumer_group'
    | 'cost_center'
    | null;
  keys: { key: string; label: string | null }[];
  buckets: {
    start: Date;
    total: {
      requests: number;
      succeeded: number;
      failed: number;
      rejected: number;
      cancelled: number;
      inputTokens: number;
      outputTokens: number;
      costUsd: number;
      gatewayFeeUsd: number;
      metorialCostUsd: number;
    };
    series: Record<
      string,
      {
        requests: number;
        succeeded: number;
        failed: number;
        rejected: number;
        cancelled: number;
        inputTokens: number;
        outputTokens: number;
        costUsd: number;
        gatewayFeeUsd: number;
        metorialCostUsd: number;
      }
    >;
    latencyMs: { avg: number | null; p50: number | null };
    timeToFirstTokenMs: { avg: number | null };
  }[];
};

let mapManagementInstanceAiGatewayUsageTimelineOutputBase =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayUsageTimelineOutput>([
    ['from', 0, 4],
    ['to', 0, 4],
    'group_by',
    [
      'buckets',
      0,
      [
        2,
        [
          1,
          [
            ['start', 0, 4],
            [
              'total',
              0,
              [
                1,
                [
                  'input_tokens',
                  'output_tokens',
                  'cost_usd',
                  'gateway_fee_usd',
                  'metorial_cost_usd'
                ]
              ]
            ],
            'latency_ms',
            'time_to_first_token_ms'
          ]
        ]
      ]
    ]
  ]);

export let mapManagementInstanceAiGatewayUsageTimelineOutput =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceAiGatewayUsageTimelineOutputBase,
    ['buckets', null, 'series'],
    /* @__PURE__ */ mapObject<unknown>([
      'input_tokens',
      'output_tokens',
      'cost_usd',
      'gateway_fee_usd',
      'metorial_cost_usd'
    ])
  );

export type ManagementInstanceAiGatewayUsageTimelineQuery = {
  from: Date;
  to: Date;
  tokenId?: string | string[] | undefined;
  consumerId?: string | string[] | undefined;
  caseCode?: string | string[] | undefined;
  consumerGroupId?: string | string[] | undefined;
  costCenter?: string | string[] | undefined;
  sessionId?: string | string[] | undefined;
  conversationId?: string | string[] | undefined;
  requestClass?:
    | 'main'
    | 'subagent'
    | 'workflow'
    | 'compaction'
    | 'auxiliary'
    | 'connection_check'
    | 'title_generation'
    | (
        | 'main'
        | 'subagent'
        | 'workflow'
        | 'compaction'
        | 'auxiliary'
        | 'connection_check'
        | 'title_generation'
      )[]
    | undefined;
  unattributedBackground?: boolean | undefined;
  model?: string | string[] | undefined;
  virtualModelId?: string | string[] | undefined;
  ruleId?: string | string[] | undefined;
  provider?: string | string[] | undefined;
  providerConnectionId?: string | string[] | undefined;
  status?:
    | 'succeeded'
    | 'failed'
    | 'cancelled'
    | 'rejected'
    | ('succeeded' | 'failed' | 'cancelled' | 'rejected')[]
    | undefined;
  source?: 'api' | 'playground' | ('api' | 'playground')[] | undefined;
  cacheHit?: boolean | undefined;
  flagged?: boolean | undefined;
  guardrailCheck?: string | undefined;
  guardrailAction?: 'block' | 'redact' | 'flag' | undefined;
  interval?: '5m' | '15m' | '1h' | '6h' | '1d' | undefined;
  groupBy?:
    | 'model'
    | 'provider'
    | 'provider_connection'
    | 'token'
    | 'consumer'
    | 'virtual_model'
    | 'rule'
    | 'source'
    | 'case_code'
    | 'consumer_group'
    | 'cost_center'
    | undefined;
};

export let mapManagementInstanceAiGatewayUsageTimelineQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayUsageTimelineQuery>([
    ['from', 0, 4],
    ['to', 0, 4],
    'token_id',
    'consumer_id',
    'case_code',
    'consumer_group_id',
    'cost_center',
    'session_id',
    'conversation_id',
    'request_class',
    'unattributed_background',
    'virtual_model_id',
    'rule_id',
    'provider_connection_id',
    'cache_hit',
    'guardrail_check',
    'guardrail_action',
    'group_by'
  ]);
