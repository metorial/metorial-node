import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConnectorsServiceAccountCoverageListOutput = {
  object: 'list';
  items: {
    object: 'connector.service_account_coverage';
    connectorId: string;
    integrationId: string | null;
    serviceAccountId: string;
    serviceAccountName: string;
    status: 'covered' | 'missing';
    integrationProviderIds: string[];
    missingIntegrationProviders: {
      object: 'integration_provider#preview';
      id: string;
      name: string;
      integrationId: string | null;
    }[];
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConnectorsServiceAccountCoverageListOutput =
  /* @__PURE__ */ createMapper<ConnectorsServiceAccountCoverageListOutput>([
    7,
    [
      1,
      [
        'connector_id',
        'integration_id',
        'service_account_id',
        'service_account_name',
        'integration_provider_ids',
        ['missing_integration_providers', 1, [2, [1, ['integration_id']]]]
      ]
    ]
  ]);

export type ConnectorsServiceAccountCoverageListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapConnectorsServiceAccountCoverageListQuery =
  /* @__PURE__ */ createMapper<ConnectorsServiceAccountCoverageListQuery>(0);
