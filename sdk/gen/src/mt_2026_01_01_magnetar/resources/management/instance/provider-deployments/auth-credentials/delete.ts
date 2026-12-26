import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsAuthCredentialsDeleteOutput = {
  object: 'provider.auth_credentials';
  id: string;
  type: 'oauth';
  status: 'active' | 'archived' | 'deleted';
  isDefault: boolean;
  isManaged: boolean;
  managedBy: 'metorial' | 'installation' | null;
  name: string | null;
  description: string | null;
  metadata: Record<string, any> | null;
  scopes: string[] | null;
  providerId: string;
  providerAuthMethodId: string | null;
  authMethodKey: string | null;
  config: Record<string, any> | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceProviderDeploymentsAuthCredentialsDeleteOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsAuthCredentialsDeleteOutput>(
    [
      'is_default',
      'is_managed',
      'managed_by',
      'provider_id',
      'provider_auth_method_id',
      'auth_method_key',
      'created_at',
      'updated_at'
    ],
    1
  );
