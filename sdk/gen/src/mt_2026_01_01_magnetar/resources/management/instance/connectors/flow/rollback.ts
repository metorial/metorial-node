import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowRollbackOutput = {
  object: 'connector.flow.publication';
  flow: {
    object: 'connector.flow';
    id: string | null;
    connectorId: string;
    mode: 'basic' | 'custom';
    status: 'implicit' | 'draft' | 'published';
    draft: {
      object: 'connector.flow.draft';
      document: Record<string, any>;
      revision: number;
      problems: {
        object: 'connector.flow.problem';
        severity: 'error' | 'warning';
        code: string;
        message: string;
        nodeId: string | null;
        edgeId: string | null;
      }[];
      hasUnpublishedChanges: boolean;
      updatedAt: Date | null;
    };
    currentVersion: {
      object: 'connector.flow.version#preview';
      id: string;
      index: number;
      audienceIds: string[];
      createdAt: Date;
    } | null;
    createdAt: Date | null;
    updatedAt: Date | null;
  };
  commit: {
    object: 'connector.flow.commit';
    id: string;
    connectorId: string;
    type: 'publish' | 'rollback';
    status: 'pending' | 'succeeded' | 'failed';
    message: string | null;
    version: {
      object: 'connector.flow.version#preview';
      id: string;
      index: number;
      audienceIds: string[];
      createdAt: Date;
    } | null;
    previousVersion: {
      object: 'connector.flow.version#preview';
      id: string;
      index: number;
      audienceIds: string[];
      createdAt: Date;
    } | null;
    createdByActorId: string | null;
    createdAt: Date;
    completedAt: Date | null;
  };
  diff: {
    breaking: boolean;
    changes: {
      kind:
        | 'audience_added'
        | 'audience_removed'
        | 'slot_added'
        | 'slot_removed'
        | 'tool_added'
        | 'tool_removed'
        | 'tool_renamed'
        | 'tool_schema_changed'
        | 'protective_removed';
      breaking: boolean;
      audienceId: string | null;
      audienceName: string | null;
      integrationProviderId: string | null;
      tool: Record<string, any> | null;
      exposedName: string | null;
      from: string | null;
      to: string | null;
      schemaChanges:
        | {
            field: 'input' | 'output';
            path: string;
            change:
              | 'property_added'
              | 'property_removed'
              | 'property_required'
              | 'property_optional'
              | 'type_changed'
              | 'schema_changed';
            breaking: boolean;
          }[]
        | null;
    }[];
  };
  impact: {
    object: 'connector.flow.publish_impact';
    groups: {
      object: 'connector.flow.publish_impact.group';
      connectorId: string;
      consumerGroupId: string | null;
      consumerGroupName: string | null;
      audienceIdsBefore: string[];
      audienceIdsAfter: string[];
      integrationProviderIdsGained: string[];
      integrationProviderIdsLost: string[];
      toolsGained: string[];
      toolsLost: string[];
    }[];
    entitlementsAffected: number;
    accountsBecomingMissing: number;
    accountsBecomingDormant: number;
    accountsStillUsedElsewhere: number;
    truncated: boolean;
  } | null;
  warnings: {
    object: 'connector.flow.problem';
    severity: 'error' | 'warning';
    code: string;
    message: string;
    nodeId: string | null;
    edgeId: string | null;
  }[];
};

export let mapManagementInstanceConnectorsFlowRollbackOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowRollbackOutput>(
    [
      [
        'flow',
        0,
        [
          1,
          [
            'connector_id',
            [
              'draft',
              0,
              [
                1,
                [
                  ['problems', 0, [2, [1, ['node_id', 'edge_id']]]],
                  'has_unpublished_changes',
                  'updated_at'
                ]
              ]
            ],
            ['current_version', 1, [1, ['audience_ids', 'created_at']]],
            'created_at',
            'updated_at'
          ]
        ]
      ],
      [
        'commit',
        0,
        [
          1,
          [
            'connector_id',
            ['version', 0, [1, ['audience_ids', 'created_at']]],
            ['previous_version', 1, [1, ['audience_ids', 'created_at']]],
            'created_by_actor_id',
            'created_at',
            'completed_at'
          ]
        ]
      ],
      [
        'diff',
        0,
        [
          1,
          [
            [
              'changes',
              0,
              [
                2,
                [
                  1,
                  [
                    'audience_id',
                    'audience_name',
                    'integration_provider_id',
                    'exposed_name',
                    'schema_changes'
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        'impact',
        0,
        [
          1,
          [
            [
              'groups',
              0,
              [
                2,
                [
                  1,
                  [
                    'connector_id',
                    'consumer_group_id',
                    'consumer_group_name',
                    'audience_ids_before',
                    'audience_ids_after',
                    'integration_provider_ids_gained',
                    'integration_provider_ids_lost',
                    'tools_gained',
                    'tools_lost'
                  ]
                ]
              ]
            ],
            'entitlements_affected',
            'accounts_becoming_missing',
            'accounts_becoming_dormant',
            'accounts_still_used_elsewhere'
          ]
        ]
      ],
      ['warnings', 0, [2, [1, ['node_id', 'edge_id']]]]
    ],
    1
  );

export type ManagementInstanceConnectorsFlowRollbackBody = {
  connectorFlowVersionId: string;
  message?: string | null | undefined;
  confirmBreaking?: boolean | undefined;
  adoptAudienceIds?: string[] | undefined;
};

export let mapManagementInstanceConnectorsFlowRollbackBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowRollbackBody>([
    'connector_flow_version_id',
    'confirm_breaking',
    'adopt_audience_ids'
  ]);
