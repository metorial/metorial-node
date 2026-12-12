import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsConnectorConnectionSummaryGetOutput =
  {
    object: 'integration.connector.connection_summary';
    integrationId: string;
    connectionsCount: number;
    accountsCount: number;
    accountsNeedingReauthCount: number;
    serviceAccountsCount: number;
  };

export let mapManagementInstanceIntegrationsConnectorConnectionSummaryGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsConnectorConnectionSummaryGetOutput>(
    [
      'integration_id',
      'connections_count',
      'accounts_count',
      'accounts_needing_reauth_count',
      'service_accounts_count'
    ]
  );
