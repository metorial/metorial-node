import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowDraftSetOutput = {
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

export let mapManagementInstanceConnectorsFlowDraftSetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowDraftSetOutput>(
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
    ],
    1
  );

export type ManagementInstanceConnectorsFlowDraftSetBody = {
  draft: Record<string, any>;
  expectedRevision: number;
};

export let mapManagementInstanceConnectorsFlowDraftSetBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowDraftSetBody>([
    'expected_revision'
  ]);
