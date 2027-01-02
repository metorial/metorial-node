import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsIntegrationsIsolationUpdateOutput = {
  object: 'connector.integration.isolation';
  connectorId: string;
  integrationId: string;
  isIsolated: boolean;
  changeReplacesIntegration: boolean;
  sharedWith: { object: 'connector#preview'; id: string; name: string }[];
};

export let mapConnectorsIntegrationsIsolationUpdateOutput =
  /* @__PURE__ */ mapObject<ConnectorsIntegrationsIsolationUpdateOutput>([
    'connector_id',
    'integration_id',
    'is_isolated',
    'change_replaces_integration',
    'shared_with'
  ]);

export type ConnectorsIntegrationsIsolationUpdateBody = { isIsolated: boolean };

export let mapConnectorsIntegrationsIsolationUpdateBody =
  /* @__PURE__ */ mapObject<ConnectorsIntegrationsIsolationUpdateBody>([
    'is_isolated'
  ]);
