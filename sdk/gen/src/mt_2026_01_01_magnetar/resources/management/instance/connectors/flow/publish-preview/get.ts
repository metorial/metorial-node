import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowPublishPreviewGetOutput = {
  object: 'connector.flow.publish_preview';
  connectorId: string;
  draftRevision: number;
  canPublish: boolean;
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
  } | null;
  problems: {
    object: 'connector.flow.problem';
    severity: 'error' | 'warning';
    code: string;
    message: string;
    nodeId: string | null;
    edgeId: string | null;
  }[];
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
  adoptionRequired: {
    object: 'connector.flow.publish_preview.adoption';
    audienceId: string;
    grantCount: number;
    consumerGroupCount: number;
  }[];
};

export let mapManagementInstanceConnectorsFlowPublishPreviewGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowPublishPreviewGetOutput>(
    [
      'connector_id',
      'draft_revision',
      'can_publish',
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
      ['problems', 0, [2, [1, ['node_id', 'edge_id']]]],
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
      [
        'adoption_required',
        1,
        [2, [1, ['audience_id', 'grant_count', 'consumer_group_count']]]
      ]
    ]
  );
