import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsIntegrationsSetOutput = {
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

export let mapManagementInstanceConnectorsIntegrationsSetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsIntegrationsSetOutput>(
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

export type ManagementInstanceConnectorsIntegrationsSetBody = {
  integrationIds: string[];
};

export let mapManagementInstanceConnectorsIntegrationsSetBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsIntegrationsSetBody>([
    'integration_ids'
  ]);
