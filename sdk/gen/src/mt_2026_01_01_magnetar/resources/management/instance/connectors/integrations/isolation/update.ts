import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsIntegrationsIsolationUpdateOutput = {
  object: 'connector.integration.isolation';
  connectorId: string;
  integrationId: string;
  isIsolated: boolean;
  changeReplacesIntegration: boolean;
  sharedWith: { object: 'connector#preview'; id: string; name: string }[];
};

export let mapManagementInstanceConnectorsIntegrationsIsolationUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsIntegrationsIsolationUpdateOutput>(
    [
      'connector_id',
      'integration_id',
      'is_isolated',
      'change_replaces_integration',
      'shared_with'
    ]
  );

export type ManagementInstanceConnectorsIntegrationsIsolationUpdateBody = {
  isIsolated: boolean;
};

export let mapManagementInstanceConnectorsIntegrationsIsolationUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsIntegrationsIsolationUpdateBody>(
    ['is_isolated']
  );
