import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput = {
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

export let mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsServiceAccountsGrantsCreateOutput>(
    [
      'service_account_id',
      'consumer_group',
      'consumer_profile',
      'is_default',
      'created_at'
    ],
    1
  );

export type DashboardInstanceIntegrationsServiceAccountsGrantsCreateBody = {
  consumerGroupId?: string | undefined;
  consumerProfileId?: string | undefined;
  isDefault?: boolean | undefined;
};

export let mapDashboardInstanceIntegrationsServiceAccountsGrantsCreateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsServiceAccountsGrantsCreateBody>(
    ['consumer_group_id', 'consumer_profile_id', 'is_default']
  );
