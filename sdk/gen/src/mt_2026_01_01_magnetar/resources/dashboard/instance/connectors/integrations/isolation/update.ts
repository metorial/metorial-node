import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsIntegrationsIsolationUpdateOutput = {
  object: 'connector.integration.isolation';
  connectorId: string;
  integrationId: string;
  isIsolated: boolean;
  changeReplacesIntegration: boolean;
  sharedWith: { object: 'connector#preview'; id: string; name: string }[];
};

export let mapDashboardInstanceConnectorsIntegrationsIsolationUpdateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsIntegrationsIsolationUpdateOutput>(
    [
      'connector_id',
      'integration_id',
      'is_isolated',
      'change_replaces_integration',
      'shared_with'
    ]
  );

export type DashboardInstanceConnectorsIntegrationsIsolationUpdateBody = {
  isIsolated: boolean;
};

export let mapDashboardInstanceConnectorsIntegrationsIsolationUpdateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsIntegrationsIsolationUpdateBody>(
    ['is_isolated']
  );
