import { createMapper } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsServiceAccountsGrantsListOutput = {
  object: 'list';
  items: {
    object: 'integration.service_account.grant';
    id: string;
    serviceAccountId: string;
    consumerGroup: {
      object: 'consumer.group#preview';
      id: string;
      name: string;
    };
    consumerProfile: {
      object: 'consumer.profile#preview';
      id: string;
      name: string;
      email: string;
    } | null;
    isDefault: boolean;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapDashboardInstanceIntegrationsServiceAccountsGrantsListOutput =
  /* @__PURE__ */ createMapper<DashboardInstanceIntegrationsServiceAccountsGrantsListOutput>(
    [
      7,
      [
        1,
        [
          'service_account_id',
          'consumer_group',
          'consumer_profile',
          'is_default',
          'created_at'
        ]
      ]
    ],
    1
  );

export type DashboardInstanceIntegrationsServiceAccountsGrantsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapDashboardInstanceIntegrationsServiceAccountsGrantsListQuery =
  /* @__PURE__ */ createMapper<DashboardInstanceIntegrationsServiceAccountsGrantsListQuery>(
    0
  );
