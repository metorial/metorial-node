import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsServiceAccountsGrantsGetOutput = {
  object: 'integration.service_account.grant';
  id: string;
  serviceAccountId: string;
  consumerGroup: { object: 'consumer.group#preview'; id: string; name: string };
  consumerProfile: {
    object: 'consumer.profile#preview';
    id: string;
    name: string;
    email: string;
  } | null;
  isDefault: boolean;
  createdAt: Date;
};

export let mapDashboardInstanceIntegrationsServiceAccountsGrantsGetOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsServiceAccountsGrantsGetOutput>(
    [
      'service_account_id',
      'consumer_group',
      'consumer_profile',
      'is_default',
      'created_at'
    ],
    1
  );
