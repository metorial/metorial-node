import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceIntegrationsProvidersCreateOutput = {
  object: 'integration.provider';
  id: string;
  status: 'active' | 'archived' | 'deleted';
  integrationId: string;
  name: string;
  description: string | null;
  metadata: Record<string, any> | null;
  toolFilter:
    | { type: 'allow_all'; ignoreParentFilters: boolean }
    | {
        type: 'filter';
        filters: (
          | { type: 'tool_keys'; keys: string[] }
          | { type: 'tool_categories'; keys: string[] }
          | { type: 'tool_regex'; pattern: string }
          | { type: 'resource_regex'; pattern: string }
          | { type: 'resource_uris'; uris: string[] }
          | { type: 'prompt_keys'; keys: string[] }
          | { type: 'prompt_regex'; pattern: string }
        )[];
        ignoreParentFilters: boolean;
      }
    | null;
  providerId: string;
  deploymentId: string;
  providerVersionId: string | null;
  authMethodId: string | null;
  authMethodKey: string | null;
  authCredentialsId: string | null;
  config: {
    object: 'provider.config#preview';
    id: string;
    isDefault: boolean;
    name: string | null;
    description: string | null;
    metadata: Record<string, any> | null;
    providerId: string;
    createdAt: Date;
    updatedAt: Date;
  } | null;
  callbacks: {
    object: 'integration.provider.callbacks';
    status: 'enabled' | 'disabled';
    callbackId: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
};

export let mapManagementInstanceIntegrationsProvidersCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsProvidersCreateOutput>(
    [
      'integration_id',
      ['tool_filter', 1, [3, [[0, [1, ['ignore_parent_filters']]]]]],
      'provider_id',
      'deployment_id',
      'provider_version_id',
      'auth_method_id',
      'auth_method_key',
      'auth_credentials_id',
      [
        'config',
        0,
        [1, ['is_default', 'provider_id', 'created_at', 'updated_at']]
      ],
      ['callbacks', 0, [1, ['callback_id']]],
      'created_at',
      'updated_at',
      'archived_at'
    ],
    1
  );

export type ManagementInstanceIntegrationsProvidersCreateBody = {
  integrationId: string;
  providerId: string;
  providerDeploymentId: string;
  providerAuthMethodId?: string | null | undefined;
  providerAuthCredentialsId?: string | null | undefined;
  providerConfigId?: string | null | undefined;
  name?: string | undefined;
  description?: string | undefined;
  metadata?: Record<string, any> | undefined;
  toolFilters?:
    | (
        | { type: 'tool_keys'; keys: string[] }
        | { type: 'tool_categories'; keys: string[] }
        | { type: 'tool_regex'; pattern: string }
        | { type: 'resource_regex'; pattern: string }
        | { type: 'resource_uris'; uris: string[] }
        | { type: 'prompt_keys'; keys: string[] }
        | { type: 'prompt_regex'; pattern: string }
      )
    | (
        | { type: 'tool_keys'; keys: string[] }
        | { type: 'tool_categories'; keys: string[] }
        | { type: 'tool_regex'; pattern: string }
        | { type: 'resource_regex'; pattern: string }
        | { type: 'resource_uris'; uris: string[] }
        | { type: 'prompt_keys'; keys: string[] }
        | { type: 'prompt_regex'; pattern: string }
      )[]
    | null
    | undefined;
  callbacks?: { status: 'enabled' | 'disabled' } | undefined;
};

export let mapManagementInstanceIntegrationsProvidersCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceIntegrationsProvidersCreateBody>([
    'integration_id',
    'provider_id',
    'provider_deployment_id',
    'provider_auth_method_id',
    'provider_auth_credentials_id',
    'provider_config_id',
    'tool_filters'
  ]);
