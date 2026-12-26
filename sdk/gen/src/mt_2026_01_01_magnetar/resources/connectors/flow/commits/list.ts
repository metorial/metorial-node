import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConnectorsFlowCommitsListOutput = {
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

export let mapConnectorsFlowCommitsListOutput =
  /* @__PURE__ */ createMapper<ConnectorsFlowCommitsListOutput>(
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

export type ConnectorsFlowCommitsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapConnectorsFlowCommitsListQuery =
  /* @__PURE__ */ createMapper<ConnectorsFlowCommitsListQuery>(0);
