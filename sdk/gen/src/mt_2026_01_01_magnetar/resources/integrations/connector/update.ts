import { mapObject } from '@metorial/util-resource-mapper/compact';

export type IntegrationsConnectorUpdateOutput = {
  object: 'integration.connector';
  integrationId: string;
  status: 'active' | 'archived';
  allowPersonalConnections: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export let mapIntegrationsConnectorUpdateOutput =
  /* @__PURE__ */ mapObject<IntegrationsConnectorUpdateOutput>(
    [
      'integration_id',
      'allow_personal_connections',
      'created_at',
      'updated_at'
    ],
    1
  );

export type IntegrationsConnectorUpdateBody = {
  allowPersonalConnections?: boolean | undefined;
};

export let mapIntegrationsConnectorUpdateBody =
  /* @__PURE__ */ mapObject<IntegrationsConnectorUpdateBody>([
    'allow_personal_connections'
  ]);
