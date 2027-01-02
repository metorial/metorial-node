import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementOrganizationTelemetryExportSourcesUpdateOutput = {
  object: 'organization.telemetry_export.source';
  kind: 'audit_logs' | 'agent_tracking' | 'ai_gateway' | 'tool_calls';
  organizationId: string;
  name: string;
  description: string;
  available: boolean;
  signals: ('log' | 'span' | 'metric')[];
  status: 'active' | 'inactive';
  filter: { projectIds: string[]; instanceIds: string[]; types: string[] };
  options: {
    includeToolName?: boolean | undefined;
    includeInput?: boolean | undefined;
    includeOutput?: boolean | undefined;
    includeErrorDetails?: boolean | undefined;
    includeContent?: boolean | undefined;
    includeCaseCodes?: boolean | undefined;
    includeFeedback?: boolean | undefined;
    includeMetadata?: boolean | undefined;
    includeCost?: boolean | undefined;
    includeIdentity?: boolean | undefined;
    includeSessionContext?: boolean | undefined;
  } | null;
  deliveryGuarantees: {
    projectId: string;
    projectName: string;
    dataRetentionLevel: 'full' | 'intent_only' | 'none';
    delivery: 'at_least_once' | 'at_most_once';
  }[];
  destinationIds: string[];
  targets: {
    object: 'organization.telemetry_export.target';
    destinationId: string | null;
    sourceKind: 'audit_logs' | 'agent_tracking' | 'ai_gateway' | 'tool_calls';
    health: 'healthy' | 'failing' | 'paused';
    pendingBatchCount: number;
    deliveredRecordCount: number;
    droppedRecordCount: number;
    consecutiveErrorCount: number;
    lastErrorMessage: string | null;
    lastErrorCode: string | null;
    lastErrorAt: Date | null;
    failingSince: Date | null;
    pausedAt: Date | null;
    nextAttemptAt: Date | null;
    lastDeliveredAt: Date | null;
    createdAt: Date;
  }[];
  createdAt: Date | null;
  updatedAt: Date | null;
};

export let mapManagementOrganizationTelemetryExportSourcesUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementOrganizationTelemetryExportSourcesUpdateOutput>(
    [
      'organization_id',
      ['filter', 0, [1, ['project_ids', 'instance_ids']]],
      [
        'options',
        0,
        [
          1,
          [
            'include_tool_name',
            'include_input',
            'include_output',
            'include_error_details',
            'include_content',
            'include_case_codes',
            'include_feedback',
            'include_metadata',
            'include_cost',
            'include_identity',
            'include_session_context'
          ]
        ]
      ],
      [
        'delivery_guarantees',
        1,
        [2, [1, ['project_id', 'project_name', 'data_retention_level']]]
      ],
      'destination_ids',
      [
        'targets',
        0,
        [
          2,
          [
            1,
            [
              'destination_id',
              'source_kind',
              'pending_batch_count',
              'delivered_record_count',
              'dropped_record_count',
              'consecutive_error_count',
              'last_error_message',
              'last_error_code',
              'last_error_at',
              ['failing_since', 1, 4],
              'paused_at',
              'next_attempt_at',
              'last_delivered_at',
              'created_at'
            ]
          ]
        ]
      ],
      'created_at',
      'updated_at'
    ],
    1
  );

export type ManagementOrganizationTelemetryExportSourcesUpdateBody = {
  status?: 'active' | 'inactive' | undefined;
  filter?:
    | {
        projectIds?: string[] | undefined;
        instanceIds?: string[] | undefined;
        types?: string[] | undefined;
      }
    | undefined;
  options?:
    | {
        includeToolName?: boolean | undefined;
        includeInput?: boolean | undefined;
        includeOutput?: boolean | undefined;
        includeErrorDetails?: boolean | undefined;
        includeContent?: boolean | undefined;
        includeCaseCodes?: boolean | undefined;
        includeFeedback?: boolean | undefined;
        includeMetadata?: boolean | undefined;
        includeCost?: boolean | undefined;
        includeIdentity?: boolean | undefined;
        includeSessionContext?: boolean | undefined;
      }
    | undefined;
  destinationIds?: string[] | undefined;
};

export let mapManagementOrganizationTelemetryExportSourcesUpdateBody =
  /* @__PURE__ */ mapObject<ManagementOrganizationTelemetryExportSourcesUpdateBody>(
    [
      ['filter', 0, [1, ['project_ids', 'instance_ids']]],
      [
        'options',
        0,
        [
          1,
          [
            'include_tool_name',
            'include_input',
            'include_output',
            'include_error_details',
            'include_content',
            'include_case_codes',
            'include_feedback',
            'include_metadata',
            'include_cost',
            'include_identity',
            'include_session_context'
          ]
        ]
      ],
      'destination_ids'
    ]
  );
