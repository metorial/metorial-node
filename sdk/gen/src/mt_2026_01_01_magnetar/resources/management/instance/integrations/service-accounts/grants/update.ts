import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsServiceAccountsGrantsUpdateOutput = {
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

export let mapManagementInstanceIntegrationsServiceAccountsGrantsUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsGrantsUpdateOutput>(
    [
      'service_account_id',
      'consumer_group',
      'consumer_profile',
      'is_default',
      'created_at'
    ],
    1
  );

export type ManagementInstanceIntegrationsServiceAccountsGrantsUpdateBody = {
  isDefault?: boolean | undefined;
};

export let mapManagementInstanceIntegrationsServiceAccountsGrantsUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsGrantsUpdateBody>(
    ['is_default']
  );
