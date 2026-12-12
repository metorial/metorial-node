import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsConnectorUpdateOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceIntegrationsConnectorUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsConnectorUpdateOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );

export type ManagementInstanceIntegrationsConnectorUpdateBody = {
  allowPersonalConnections?: boolean | undefined;
};

export let mapManagementInstanceIntegrationsConnectorUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsConnectorUpdateBody>([
    'allow_personal_connections'
  ]);
