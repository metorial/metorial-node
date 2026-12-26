import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsCredentialCoverageListOutput = {
  object: 'list';
  items: {
    object: 'connector.credential_coverage';
    connectorId: string;
    consumerGroup: {
      object: 'consumer.group#preview';
      id: string;
      name: string;
    };
    status: 'covered' | 'uncovered' | 'no_access';
    integrationProviderIds: string[];
    uncoveredIntegrationProviderIds: string[];
    integrationProviders: {
      object: 'connector.credential_coverage.integration_provider';
      integrationProviderId: string;
      integrationId: string | null;
      status: 'covered' | 'uncovered';
    }[];
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsCredentialCoverageListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsCredentialCoverageListOutput>(
    [
      7,
      [
        1,
        [
          'connector_id',
          'consumer_group',
          'integration_provider_ids',
          'uncovered_integration_provider_ids',
          [
            'integration_providers',
            1,
            [2, [1, ['integration_provider_id', 'integration_id']]]
          ]
        ]
      ]
    ]
  );

export type ManagementInstanceConnectorsCredentialCoverageListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapManagementInstanceConnectorsCredentialCoverageListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsCredentialCoverageListQuery>(
    0
  );
