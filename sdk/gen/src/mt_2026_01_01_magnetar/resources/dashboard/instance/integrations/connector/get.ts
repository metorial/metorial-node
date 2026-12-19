import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsConnectorGetOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapDashboardInstanceIntegrationsConnectorGetOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsConnectorGetOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );
