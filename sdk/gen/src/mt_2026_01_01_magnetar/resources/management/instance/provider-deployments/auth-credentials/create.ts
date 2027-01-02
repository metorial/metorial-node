import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsAuthCredentialsCreateOutput = {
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

export let mapManagementInstanceProviderDeploymentsAuthCredentialsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsAuthCredentialsCreateOutput>(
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

export type ManagementInstanceProviderDeploymentsAuthCredentialsCreateBody = {
  providerId: string;
  providerAuthMethodId?: string | undefined;
  name?: string | undefined;
  description?: string | undefined;
  metadata?: Record<string, any> | undefined;
  config: {
    type?: 'oauth' | undefined;
    clientId: string;
    clientSecret: string;
    scopes?: string[] | undefined;
    credentialsConfig?: Record<string, any> | undefined;
  };
};

export let mapManagementInstanceProviderDeploymentsAuthCredentialsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsAuthCredentialsCreateBody>(
    [
      'provider_id',
      'provider_auth_method_id',
      ['config', 0, [1, ['client_id', 'client_secret', 'credentials_config']]]
    ]
  );
