import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayInferenceLogsListOutput = {
  object: 'list';
  items: {
    object: 'ai_gateway.inference_log';
    id: string;
    tokenId: string;
    token: {
      object: 'ai_gateway.token#preview';
      id: string;
      name: string;
      prefix: string;
    } | null;
    consumer: {
      object: 'consumer#preview';
      id: string;
      name: string;
      email: string;
    } | null;
    source: 'api' | 'playground';
    actorId: string | null;
    dialect: 'openai_chat' | 'anthropic_messages' | 'open_responses';
    operation: 'generate' | 'stream' | 'embed' | 'count_tokens';
    requestId: string | null;
    requestClass:
      | 'main'
      | 'subagent'
      | 'workflow'
      | 'compaction'
      | 'auxiliary'
      | 'connection_check'
      | 'title_generation'
      | null;
    sessionId: string | null;
    sessionSource: 'claude' | 'codex' | 'explicit' | null;
    conversationId: string | null;
    threadId: string | null;
    turnId: string | null;
    agentId: string | null;
    parentAgentId: string | null;
    parentThreadId: string | null;
    parentTurnId: string | null;
    rootTurnId: string | null;
    requestedModel: string;
    model: { id: string | null; slug: string; labSlug: string } | null;
    virtualModel: {
      id: string;
      slug: string;
      versionId: string;
      versionNumber: number;
      ruleId: string | null;
      comparisonId: string | null;
      evaluationScore: number | null;
      estimatedCostUsd: number | null;
      reason: 'rule' | 'default' | 'sticky';
      trace: { ruleId: string; outcome: string; error: string | null }[];
      targets: string[];
      skippedTargets: { model: string; reason: string }[];
      decision: {
        model: string;
        source: 'customer' | 'platform' | null;
        connection: { id: string; scope: 'pinned' | 'instance_default' } | null;
        cached: boolean;
        forced: string[];
        latencyMs: number;
        inputTokens: number;
        costUsd: number;
        signals: Record<string, any> | null;
        error: { code: string; message: string } | null;
      } | null;
    } | null;
    metadata: Record<string, string>;
    caseCode: string | null;
    caseCodeInvalid: boolean;
    feedback: {
      reason:
        | 'incorrect'
        | 'ignored_instructions'
        | 'incomplete'
        | 'too_slow'
        | 'other';
      note: string | null;
      createdAt: Date;
      updatedAt: Date;
    } | null;
    costGroup: { id: string; name: string; costCenter: string | null } | null;
    route: {
      provider: string;
      connectionOwner: 'customer' | 'platform';
      connectionId: string | null;
      vendorModelId: string | null;
    } | null;
    attempts: {
      provider: string;
      connectionOwner: 'customer' | 'platform';
      connectionId: string | null;
      vendorModelId: string | null;
      startedAt: Date;
      durationMs: number;
      outcome: 'succeeded' | 'failed' | 'cancelled';
      error: {
        code: string;
        message: string;
        stage:
          'request' | 'limits' | 'routing' | 'upstream' | 'internal' | null;
        param: string | null;
        httpStatus: number | null;
        providerCode: string | null;
      } | null;
    }[];
    status: 'succeeded' | 'failed' | 'cancelled' | 'rejected';
    finishReason: string | null;
    error: {
      code: string;
      message: string;
      stage: 'request' | 'limits' | 'routing' | 'upstream' | 'internal' | null;
      param: string | null;
      httpStatus: number | null;
      providerCode: string | null;
    } | null;
    toolCalls: {
      received: number;
      delivered: number;
      rejected: number;
      rejectionReasons: (
        | 'invalid_json'
        | 'incomplete'
        | 'truncated'
        | 'undeclared_tool'
        | 'disallowed_tool'
        | 'schema_mismatch'
        | 'invalid_patch'
        | 'parallel_disabled'
        | 'missing_required'
        | 'unsupported_tool'
      )[];
      patchOutcomes: (
        | 'merged'
        | 'forwarded_invalid'
        | 'forwarded_multiple'
        | 'rejected_multiple'
        | 'rejected_invalid'
        | 'rejected_envelope'
        | 'rejected_incomplete'
      )[];
    } | null;
    clientToolResults: { reported: number; errors: number } | null;
    safeguardReview: {
      model: string;
      requestId: string | null;
      durationMs: number;
      costUsd: number | null;
      verdicts: {
        toolUseId: string;
        outcome: 'flagged' | 'not_flagged' | 'unavailable';
      }[];
    } | null;
    safeguardParentId: string | null;
    usage: {
      webSearchCalls: number;
      input: {
        total: number;
        noCache: number;
        cacheRead: number;
        cacheWrite: {
          total: number;
          byTtl: { ttl: string | null; tokens: number }[];
        };
      };
      output: { total: number; text: number; reasoning: number };
    } | null;
    tokenChargeStatus: 'charged' | 'waived' | 'unknown' | null;
    cost: {
      totalUsd: number;
      customerUsd: number;
      metorialUsd: number;
      decisionUsd: number;
      gatewayFeeUsd: number;
    };
    billedCost: {
      currency: 'USD';
      priced: boolean;
      unpricedComponents: (
        | 'input'
        | 'cache_read'
        | 'cache_write'
        | 'output'
        | 'reasoning'
        | 'web_search'
      )[];
      totalUsd: number;
      components: {
        input: number;
        cacheRead: number;
        cacheWrite: number;
        output: number;
        reasoning: number;
        webSearch: number;
      };
      pricingSource: 'offering' | 'connection' | 'routing_rule';
    } | null;
    cache: {
      hit: boolean;
      sourceLogId: string;
      ageMs: number;
      savedUsd: number;
      servedUsage: {
        webSearchCalls: number;
        input: {
          total: number;
          noCache: number;
          cacheRead: number;
          cacheWrite: {
            total: number;
            byTtl: { ttl: string | null; tokens: number }[];
          };
        };
        output: { total: number; text: number; reasoning: number };
      };
    } | null;
    guardrails: {
      blocked: boolean;
      matches: {
        check: 'pii' | 'secrets' | 'blocked_terms';
        type: string;
        direction: 'input' | 'output';
        action: 'block' | 'redact' | 'flag';
        count: number;
      }[];
      truncated: boolean;
    } | null;
    rulesets: {
      id: string;
      kind: 'global' | 'shared' | 'custom';
      name: string | null;
      tier: 'token' | 'consumer' | 'group' | 'global';
      groups: { id: string; name: string }[];
    }[];
    timing: {
      receivedAt: Date;
      upstreamStartedAt: Date | null;
      firstTokenAt: Date | null;
      completedAt: Date;
      totalMs: number;
      upstreamMs: number | null;
      timeToFirstTokenMs: number | null;
    };
    request: {
      messageCount: number | null;
      toolCount: number | null;
      maxOutputTokens: number | null;
      userAgent: string | null;
    };
    hasContent: boolean;
    content: {
      request: Record<string, any>;
      response: Record<string, any> | null;
    } | null;
    replayBody: Record<string, any> | null;
    expiresAt: Date;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceAiGatewayInferenceLogsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayInferenceLogsListOutput>(
    [
      7,
      [
        1,
        [
          'token_id',
          'actor_id',
          'request_id',
          'request_class',
          'session_id',
          'session_source',
          'conversation_id',
          'thread_id',
          'turn_id',
          'agent_id',
          'parent_agent_id',
          'parent_thread_id',
          'parent_turn_id',
          'root_turn_id',
          'requested_model',
          ['model', 0, [1, ['lab_slug']]],
          [
            'virtual_model',
            1,
            [
              1,
              [
                'version_id',
                'version_number',
                'rule_id',
                'comparison_id',
                'evaluation_score',
                'estimated_cost_usd',
                ['trace', 0, [2, [1, ['rule_id']]]],
                'skipped_targets',
                ['decision', 0, [1, ['latency_ms', 'input_tokens', 'cost_usd']]]
              ]
            ]
          ],
          'case_code',
          'case_code_invalid',
          ['feedback', 0, 8],
          ['cost_group', 1, [1, ['cost_center']]],
          [
            'route',
            0,
            [1, ['connection_owner', 'connection_id', 'vendor_model_id']]
          ],
          [
            'attempts',
            0,
            [
              2,
              [
                1,
                [
                  'connection_owner',
                  'connection_id',
                  'vendor_model_id',
                  'started_at',
                  'duration_ms',
                  ['error', 0, [1, ['http_status', 'provider_code']]]
                ]
              ]
            ]
          ],
          'finish_reason',
          ['error', 0, [1, ['http_status', 'provider_code']]],
          ['tool_calls', 1, [1, ['rejection_reasons', 'patch_outcomes']]],
          'client_tool_results',
          [
            'safeguard_review',
            1,
            [
              1,
              [
                'request_id',
                'duration_ms',
                'cost_usd',
                ['verdicts', 0, [2, [1, ['tool_use_id']]]]
              ]
            ]
          ],
          'safeguard_parent_id',
          [
            'usage',
            0,
            [
              1,
              [
                'web_search_calls',
                [
                  'input',
                  0,
                  [
                    1,
                    [
                      'no_cache',
                      'cache_read',
                      ['cache_write', 1, [1, ['by_ttl']]]
                    ]
                  ]
                ]
              ]
            ]
          ],
          'token_charge_status',
          [
            'cost',
            0,
            [
              1,
              [
                'total_usd',
                'customer_usd',
                'metorial_usd',
                'decision_usd',
                'gateway_fee_usd'
              ]
            ]
          ],
          [
            'billed_cost',
            1,
            [
              1,
              [
                'unpriced_components',
                'total_usd',
                [
                  'components',
                  0,
                  [1, ['cache_read', 'cache_write', 'web_search']]
                ],
                'pricing_source'
              ]
            ]
          ],
          [
            'cache',
            0,
            [
              1,
              [
                'source_log_id',
                'age_ms',
                'saved_usd',
                [
                  'served_usage',
                  1,
                  [
                    1,
                    [
                      'web_search_calls',
                      [
                        'input',
                        0,
                        [
                          1,
                          [
                            'no_cache',
                            'cache_read',
                            ['cache_write', 1, [1, ['by_ttl']]]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            'timing',
            0,
            [
              1,
              [
                'received_at',
                'upstream_started_at',
                'first_token_at',
                'completed_at',
                'total_ms',
                'upstream_ms',
                'time_to_first_token_ms'
              ]
            ]
          ],
          [
            'request',
            0,
            [
              1,
              ['message_count', 'tool_count', 'max_output_tokens', 'user_agent']
            ]
          ],
          'has_content',
          'replay_body',
          'expires_at',
          'created_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceAiGatewayInferenceLogsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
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
  id?: string | string[] | undefined;
  from?: Date | undefined;
  to?: Date | undefined;
  requestId?: string | undefined;
};

export let mapManagementInstanceAiGatewayInferenceLogsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceAiGatewayInferenceLogsListQuery>(
    [
      3,
      [
        [
          0,
          [
            1,
            [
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
              ['from', 0, 4],
              ['to', 0, 4],
              'request_id'
            ]
          ]
        ]
      ]
    ]
  );
