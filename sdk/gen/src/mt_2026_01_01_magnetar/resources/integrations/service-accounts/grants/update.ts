import { mapObject } from '@metorial/util-resource-mapper/compact';

export type IntegrationsServiceAccountsGrantsUpdateOutput = {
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

export let mapIntegrationsServiceAccountsGrantsUpdateOutput =
  /* @__PURE__ */ mapObject<IntegrationsServiceAccountsGrantsUpdateOutput>(
    [
      'service_account_id',
      'consumer_group',
      'consumer_profile',
      'is_default',
      'created_at'
    ],
    1
  );

export type IntegrationsServiceAccountsGrantsUpdateBody = {
  isDefault?: boolean | undefined;
};

export let mapIntegrationsServiceAccountsGrantsUpdateBody =
  /* @__PURE__ */ mapObject<IntegrationsServiceAccountsGrantsUpdateBody>([
    'is_default'
  ]);
