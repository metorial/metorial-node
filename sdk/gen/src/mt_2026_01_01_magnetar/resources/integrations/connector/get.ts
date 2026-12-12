import { mapObject } from '@metorial/util-resource-mapper/compact';

export type IntegrationsConnectorGetOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapIntegrationsConnectorGetOutput =
  /* @__PURE__ */ mapObject<IntegrationsConnectorGetOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );
