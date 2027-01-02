import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerNotificationsListOutput = {
  object: 'list';
  items: {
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
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerNotificationsListOutput =
  /* @__PURE__ */ createMapper<ConsumerNotificationsListOutput>(
    [
      7,
      [
        1,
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
        ]
      ]
    ],
    1
  );

export type ConsumerNotificationsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  status?:
    | 'unread'
    | 'read'
    | 'archived'
    | ('unread' | 'read' | 'archived')[]
    | undefined;
};

export let mapConsumerNotificationsListQuery =
  /* @__PURE__ */ createMapper<ConsumerNotificationsListQuery>(0);
