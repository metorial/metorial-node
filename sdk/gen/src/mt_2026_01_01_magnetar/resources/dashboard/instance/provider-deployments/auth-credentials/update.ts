import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceProviderDeploymentsAuthCredentialsUpdateOutput = {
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

export let mapDashboardInstanceProviderDeploymentsAuthCredentialsUpdateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceProviderDeploymentsAuthCredentialsUpdateOutput>(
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

export type DashboardInstanceProviderDeploymentsAuthCredentialsUpdateBody = {
  name?: string | null | undefined;
  description?: string | null | undefined;
  metadata?: Record<string, any> | null | undefined;
  clientId?: string | undefined;
  clientSecret?: string | undefined;
  scopes?: string[] | undefined;
  credentialsConfig?: Record<string, any> | undefined;
};

export let mapDashboardInstanceProviderDeploymentsAuthCredentialsUpdateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceProviderDeploymentsAuthCredentialsUpdateBody>(
    ['client_id', 'client_secret', 'credentials_config']
  );
