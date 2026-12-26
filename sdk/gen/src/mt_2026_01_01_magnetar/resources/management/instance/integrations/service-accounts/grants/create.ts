import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsServiceAccountsGrantsCreateOutput = {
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

export let mapManagementInstanceIntegrationsServiceAccountsGrantsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsGrantsCreateOutput>(
    [
      'service_account_id',
      'consumer_group',
      'consumer_profile',
      'is_default',
      'created_at'
    ],
    1
  );

export type ManagementInstanceIntegrationsServiceAccountsGrantsCreateBody = {
  consumerGroupId?: string | undefined;
  consumerProfileId?: string | undefined;
  isDefault?: boolean | undefined;
};

export let mapManagementInstanceIntegrationsServiceAccountsGrantsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsGrantsCreateBody>(
    ['consumer_group_id', 'consumer_profile_id', 'is_default']
  );
