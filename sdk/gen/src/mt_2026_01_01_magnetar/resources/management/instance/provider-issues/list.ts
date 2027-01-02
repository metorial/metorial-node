import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderIssuesListOutput = {
  object: 'list';
  items: {
    object: 'provider.issue';
    id: string;
    status: 'open' | 'resolved';
    type:
      | 'provider_error'
      | 'auth_error'
      | 'protoguard_warning'
      | 'health_check_failed'
      | 'connector_flow';
    subtype: string;
    severity: 'warning' | 'error' | 'critical';
    code: string;
    message: string;
    providerId: string | null;
    protoguardFilterId: string | null;
    connectorFlow: {
      object: 'provider.issue.connector_flow';
      connectorId: string | null;
      connectorFlowId: string | null;
      nodeId: string | null;
      blockType: string | null;
      blockLabel: string | null;
    } | null;
    occurrenceCount: number;
    dailyOccurrences: { startsAt: Date; endsAt: Date; count: number }[];
    firstSeenAt: Date;
    lastSeenAt: Date;
    resolvedAt: Date | null;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceProviderIssuesListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderIssuesListOutput>(
    [
      7,
      [
        1,
        [
          'provider_id',
          'protoguard_filter_id',
          [
            'connector_flow',
            1,
            [
              1,
              [
                'connector_id',
                'connector_flow_id',
                'node_id',
                'block_type',
                'block_label'
              ]
            ]
          ],
          'occurrence_count',
          ['daily_occurrences', 1, [2, [1, ['starts_at', 'ends_at']]]],
          'first_seen_at',
          'last_seen_at',
          'resolved_at',
          'created_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceProviderIssuesListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  status?: 'open' | 'resolved' | ('open' | 'resolved')[] | undefined;
  type?:
    | 'provider_error'
    | 'auth_error'
    | 'protoguard_warning'
    | 'health_check_failed'
    | 'connector_flow'
    | (
        | 'provider_error'
        | 'auth_error'
        | 'protoguard_warning'
        | 'health_check_failed'
        | 'connector_flow'
      )[]
    | undefined;
  subtype?: string | string[] | undefined;
  excludeSubtype?: string | string[] | undefined;
  severity?:
    | 'warning'
    | 'error'
    | 'critical'
    | ('warning' | 'error' | 'critical')[]
    | undefined;
  id?: string | string[] | undefined;
  providerId?: string | string[] | undefined;
  connectorId?: string | string[] | undefined;
  usedConnectorId?: string | string[] | undefined;
  agentId?: string | string[] | undefined;
  consumerProfileId?: string | string[] | undefined;
  consumerGroupId?: string | string[] | undefined;
  toolId?: string | string[] | undefined;
  providerDeploymentId?: string | string[] | undefined;
  providerConfigId?: string | string[] | undefined;
  providerAuthConfigId?: string | string[] | undefined;
  lastSeenAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
  createdAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
  search?: string | undefined;
};

export let mapManagementInstanceProviderIssuesListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderIssuesListQuery>([
    3,
    [
      [
        0,
        [
          1,
          [
            'exclude_subtype',
            'provider_id',
            'connector_id',
            'used_connector_id',
            'agent_id',
            'consumer_profile_id',
            'consumer_group_id',
            'tool_id',
            'provider_deployment_id',
            'provider_config_id',
            'provider_auth_config_id',
            ['last_seen_at', 1, 5],
            ['created_at', 1, 5]
          ]
        ]
      ]
    ]
  ]);
