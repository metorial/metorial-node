import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsUpdateOutput = {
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

export let mapConnectorsUpdateOutput =
  /* @__PURE__ */ mapObject<ConnectorsUpdateOutput>(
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

export type ConnectorsUpdateBody = {
  name?: string | undefined;
  description?: string | null | undefined;
  metadata?: Record<string, any> | undefined;
  allowPersonalConnections?: boolean | undefined;
  personalConnectionAvailability?:
    'everyone' | 'granted' | 'disabled' | undefined;
};

export let mapConnectorsUpdateBody =
  /* @__PURE__ */ mapObject<ConnectorsUpdateBody>([
    'allow_personal_connections',
    'personal_connection_availability'
  ]);
