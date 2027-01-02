import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsServiceAccountsUpdateOutput = {
  object: 'integration.service_account';
  id: string;
  status: 'active' | 'archived';
  authStatus: 'active' | 'needs_reauth';
  name: string;
  description: string | null;
  availability: 'everyone' | 'granted';
  isDefault: boolean;
  integrationId: string;
  integrationInstanceId: string;
  providerAuthConfigId: string | null;
  createdByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
};

export let mapManagementInstanceIntegrationsServiceAccountsUpdateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsUpdateOutput>(
    [
      'auth_status',
      'is_default',
      'integration_id',
      'integration_instance_id',
      'provider_auth_config_id',
      'created_by_actor_id',
      'created_at',
      'updated_at',
      'archived_at'
    ],
    1
  );

export type ManagementInstanceIntegrationsServiceAccountsUpdateBody = {
  name?: string | undefined;
  description?: string | null | undefined;
  availability?: 'everyone' | 'granted' | undefined;
  isDefault?: boolean | undefined;
};

export let mapManagementInstanceIntegrationsServiceAccountsUpdateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsUpdateBody>(
    ['is_default']
  );
