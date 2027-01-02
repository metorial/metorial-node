import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsServiceAccountsCreateOutput = {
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

export let mapManagementInstanceIntegrationsServiceAccountsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsCreateOutput>(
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

export type ManagementInstanceIntegrationsServiceAccountsCreateBody = {
  integrationInstanceId?: string | undefined;
  providerAuthConfigId?: string | undefined;
  name: string;
  description?: string | undefined;
  availability: 'everyone' | 'granted';
  isDefault?: boolean | undefined;
};

export let mapManagementInstanceIntegrationsServiceAccountsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsServiceAccountsCreateBody>(
    ['integration_instance_id', 'provider_auth_config_id', 'is_default']
  );
