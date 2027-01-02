import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConnectorsIntegrationsIsolationGetOutput = {
  object: 'connector.integration.isolation';
  connectorId: string;
  integrationId: string;
  isIsolated: boolean;
  changeReplacesIntegration: boolean;
  sharedWith: { object: 'connector#preview'; id: string; name: string }[];
};

export let mapConnectorsIntegrationsIsolationGetOutput =
  /* @__PURE__ */ mapObject<ConnectorsIntegrationsIsolationGetOutput>([
    'connector_id',
    'integration_id',
    'is_isolated',
    'change_replaces_integration',
    'shared_with'
  ]);
