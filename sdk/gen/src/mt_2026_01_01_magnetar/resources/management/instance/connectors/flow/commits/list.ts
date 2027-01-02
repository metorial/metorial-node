import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowCommitsListOutput = {
  object: 'list';
  items: {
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
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsFlowCommitsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsFlowCommitsListOutput>(
    [
      7,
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
    1
  );

export type ManagementInstanceConnectorsFlowCommitsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapManagementInstanceConnectorsFlowCommitsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsFlowCommitsListQuery>(
    0
  );
