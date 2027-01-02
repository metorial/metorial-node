import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsIntegrationsIsolationGetOutput = {
  object: 'connector.integration.isolation';
  connectorId: string;
  integrationId: string;
  isIsolated: boolean;
  changeReplacesIntegration: boolean;
  sharedWith: { object: 'connector#preview'; id: string; name: string }[];
};

export let mapDashboardInstanceConnectorsIntegrationsIsolationGetOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsIntegrationsIsolationGetOutput>(
    [
      'connector_id',
      'integration_id',
      'is_isolated',
      'change_replaces_integration',
      'shared_with'
    ]
  );
