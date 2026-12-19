import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsConnectorGetOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceIntegrationsConnectorGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsConnectorGetOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );
