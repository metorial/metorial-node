import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsConnectionSummaryGetOutput = {
  object: 'connector.connection_summary';
  connectorId: string;
  entitledProfilesCount: number;
  connectionsCount: number;
  accountsCount: number;
  accountsNeedingReauthCount: number;
  serviceAccountsCount: number;
  integrations: {
    object: 'connector.connection_summary.integration';
    integrationId: string;
    connectionsCount: number;
    accountsCount: number;
    accountsNeedingReauthCount: number;
    serviceAccountsCount: number;
  }[];
};

export let mapManagementInstanceConnectorsConnectionSummaryGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsConnectionSummaryGetOutput>(
    [
      'connector_id',
      'entitled_profiles_count',
      'connections_count',
      'accounts_count',
      'accounts_needing_reauth_count',
      'service_accounts_count',
      [
        'integrations',
        0,
        [
          2,
          [
            1,
            [
              'integration_id',
              'connections_count',
              'accounts_count',
              'accounts_needing_reauth_count',
              'service_accounts_count'
            ]
          ]
        ]
      ]
    ]
  );
