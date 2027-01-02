import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsServiceAccountsListOutput = {
  object: 'list';
  items: {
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
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceIntegrationsServiceAccountsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceIntegrationsServiceAccountsListOutput>(
    [
      7,
      [
        1,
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
        ]
      ]
    ],
    1
  );

export type ManagementInstanceIntegrationsServiceAccountsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & { status?: 'active' | 'archived' | ('active' | 'archived')[] | undefined };

export let mapManagementInstanceIntegrationsServiceAccountsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceIntegrationsServiceAccountsListQuery>(
    0
  );
