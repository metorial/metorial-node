import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsListOutput = {
  object: 'list';
  items: {
    object: 'connector';
    id: string;
    status: 'active' | 'archived' | 'deleted';
    name: string;
    description: string | null;
    metadata: Record<string, any>;
    integrationId: string | null;
    integrations: {
      object: 'connector.integration';
      integrationId: string;
      position: number;
      name: string | null;
    }[];
    allowPersonalConnections: boolean;
    personalConnectionAvailability: 'everyone' | 'granted' | 'disabled';
    flow: {
      object: 'connector.flow#preview';
      id: string | null;
      mode: 'basic' | 'custom';
      currentVersionId: string | null;
      hasUnpublishedChanges: boolean;
    };
    createdAt: Date;
    updatedAt: Date;
    archivedAt: Date | null;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsListOutput>(
    [
      7,
      [
        1,
        [
          'integration_id',
          ['integrations', 0, [2, [1, ['integration_id']]]],
          'allow_personal_connections',
          'personal_connection_availability',
          ['flow', 0, [1, ['current_version_id', 'has_unpublished_changes']]],
          'created_at',
          'updated_at',
          'archived_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceConnectorsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  id?: string | string[] | undefined;
  integrationId?: string | string[] | undefined;
  providerId?: string | string[] | undefined;
  status?:
    | 'active'
    | 'archived'
    | 'deleted'
    | ('active' | 'archived' | 'deleted')[]
    | undefined;
  search?: string | undefined;
};

export let mapManagementInstanceConnectorsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsListQuery>([
    3,
    [[0, [1, ['integration_id', 'provider_id']]]]
  ]);
