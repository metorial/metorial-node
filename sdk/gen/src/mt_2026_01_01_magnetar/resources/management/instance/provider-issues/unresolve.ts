import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderIssuesUnresolveOutput = {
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
};

export let mapManagementInstanceProviderIssuesUnresolveOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderIssuesUnresolveOutput>(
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
    ],
    1
  );
