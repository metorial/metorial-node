import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsConnectorUpdateOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapDashboardInstanceIntegrationsConnectorUpdateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsConnectorUpdateOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );

export type DashboardInstanceIntegrationsConnectorUpdateBody = {
  allowPersonalConnections?: boolean | undefined;
};

export let mapDashboardInstanceIntegrationsConnectorUpdateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsConnectorUpdateBody>([
    'allow_personal_connections'
  ]);
