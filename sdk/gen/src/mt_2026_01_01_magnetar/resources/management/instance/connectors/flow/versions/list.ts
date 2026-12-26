import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowVersionsListOutput = {
  object: 'list';
  items: {
    object: 'connector.flow.version';
    id: string;
    connectorId: string;
    index: number;
    status: 'building' | 'ready' | 'failed';
    problems: {
      object: 'connector.flow.problem';
      severity: 'error' | 'warning';
      code: string;
      message: string;
      nodeId: string | null;
      edgeId: string | null;
    }[];
    codeBuilds: {
      object: 'connector.flow.version.code_build';
      nodeId: string;
      status: 'building' | 'ready' | 'failed';
      error: {
        message: string;
        line: number | null;
        column: number | null;
      } | null;
    }[];
    commitId: string | null;
    message: string | null;
    publishedByActorId: string | null;
    definition: Record<string, any> | null;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsFlowVersionsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsFlowVersionsListOutput>(
    [
      7,
      [
        1,
        [
          'connector_id',
          ['problems', 0, [2, [1, ['node_id', 'edge_id']]]],
          ['code_builds', 1, [2, [1, ['node_id']]]],
          'commit_id',
          'published_by_actor_id',
          'created_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceConnectorsFlowVersionsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapManagementInstanceConnectorsFlowVersionsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsFlowVersionsListQuery>(
    0
  );
