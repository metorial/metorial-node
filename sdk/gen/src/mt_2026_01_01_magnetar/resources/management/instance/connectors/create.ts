import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsCreateOutput = {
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
};

export let mapManagementInstanceConnectorsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsCreateOutput>(
    [
      'integration_id',
      ['integrations', 0, [2, [1, ['integration_id']]]],
      'allow_personal_connections',
      'personal_connection_availability',
      ['flow', 0, [1, ['current_version_id', 'has_unpublished_changes']]],
      'created_at',
      'updated_at',
      'archived_at'
    ],
    1
  );

export type ManagementInstanceConnectorsCreateBody = {
  name: string;
  description?: string | undefined;
  metadata?: Record<string, any> | undefined;
  integrationIds: string[];
  allowPersonalConnections?: boolean | undefined;
  personalConnectionAvailability?:
    'everyone' | 'granted' | 'disabled' | undefined;
};

export let mapManagementInstanceConnectorsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsCreateBody>([
    'integration_ids',
    'allow_personal_connections',
    'personal_connection_availability'
  ]);
