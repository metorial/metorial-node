import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowCommitsGetOutput = {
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

export let mapManagementInstanceConnectorsFlowCommitsGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowCommitsGetOutput>(
    [
      'connector_id',
      ['version', 0, [1, ['audience_ids', 'created_at']]],
      ['previous_version', 1, [1, ['audience_ids', 'created_at']]],
      'created_by_actor_id',
      'created_at',
      'completed_at'
    ],
    1
  );
