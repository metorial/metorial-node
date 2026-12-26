import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerNotificationsArchiveOutput = {
  object: 'consumer.notification';
  id: string;
  type:
    | 'connection_reauth_required'
    | 'skill_forked'
    | 'skill_edited'
    | 'skill_shared'
    | 'skill_merge_request_opened'
    | 'skill_merge_request_merged'
    | 'skill_merge_request_closed'
    | 'access_request_approved'
    | 'access_request_rejected';
  status: 'unread' | 'read' | 'archived';
  actors: { consumerProfileId: string | null; name: string }[];
  skill: { id: string; name: string } | null;
  fork: { id: string; name: string } | null;
  skillPermission: 'read' | 'write' | 'owner' | null;
  mergeRequest: {
    id: string;
    title: string;
    sourceSkill: { id: string; name: string };
  } | null;
  connection: {
    id: string;
    accountId: string;
    connectorId: string | null;
    integrationId: string | null;
    integrationName: string | null;
    accountLabel: string | null;
  } | null;
  accessRequest: {
    id: string;
    resourceType: 'connector' | 'magic_mcp_server';
    resourceId: string;
    resourceName: string | null;
    message: string | null;
  } | null;
  occurrenceCount: number;
  lastOccurredAt: Date;
  readAt: Date | null;
  archivedAt: Date | null;
  resolvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapConsumerNotificationsArchiveOutput =
  /* @__PURE__ */ mapObject<ConsumerNotificationsArchiveOutput>(
    [
      ['actors', 0, [2, [1, ['consumer_profile_id']]]],
      'skill_permission',
      ['merge_request', 1, [1, ['source_skill']]],
      [
        'connection',
        0,
        [
          1,
          [
            'account_id',
            'connector_id',
            'integration_id',
            'integration_name',
            'account_label'
          ]
        ]
      ],
      [
        'access_request',
        1,
        [1, ['resource_type', 'resource_id', 'resource_name']]
      ],
      'occurrence_count',
      'last_occurred_at',
      'read_at',
      'archived_at',
      'resolved_at',
      'created_at',
      'updated_at'
    ],
    1
  );
