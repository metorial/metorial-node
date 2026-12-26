import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerConsumerInternalOauthAuthorizationsSelectAccessOutput = {
  object: 'portal.oauth_authorization';
  id: string;
  status: 'pending' | 'authorized' | 'active' | 'denied' | 'revoked';
  redirectUri: string;
  redirectUrl: string | null;
  consumerProfileId: string | null;
  magicMcpEndpointId: string | null;
  skillPlugin: { id: string; name: string | null; slug: string | null } | null;
  skillPluginSupportedProviderIds: string[];
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
  authorizedAt: Date | null;
  deniedAt: Date | null;
  oauthClient: {
    object: 'portal.oauth_client';
    id: string;
    name: string;
    clientId: string;
    redirectUris: string[];
    tokenEndpointAuthMethod:
      'client_secret_basic' | 'client_secret_post' | 'none';
    portalId: string | null;
    consumerSurfaceId: string | null;
    consumerClientId: string | null;
    skillPlugin: {
      id: string;
      name: string | null;
      slug: string | null;
    } | null;
    magicMcpServerId: string | null;
    magicMcpEndpointId: string | null;
    createdAt: Date;
    expiresAt: Date;
  };
};

export let mapConsumerConsumerInternalOauthAuthorizationsSelectAccessOutput =
  /* @__PURE__ */ mapObject<ConsumerConsumerInternalOauthAuthorizationsSelectAccessOutput>(
    [
      'redirect_uri',
      'redirect_url',
      'consumer_profile_id',
      'magic_mcp_endpoint_id',
      'skill_plugin',
      'skill_plugin_supported_provider_ids',
      'created_at',
      'updated_at',
      'expires_at',
      'authorized_at',
      'denied_at',
      [
        'oauth_client',
        1,
        [
          1,
          [
            'client_id',
            'redirect_uris',
            'token_endpoint_auth_method',
            'portal_id',
            'consumer_surface_id',
            'consumer_client_id',
            'skill_plugin',
            'magic_mcp_server_id',
            'magic_mcp_endpoint_id',
            'created_at',
            'expires_at'
          ]
        ]
      ]
    ],
    1
  );

export type ConsumerConsumerInternalOauthAuthorizationsSelectAccessBody = {
  accounts?:
    | {
        accountId: string;
        connectorId?: string | undefined;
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
      }[]
    | undefined;
  serviceAccounts?:
    | {
        integrationId: string;
        serviceAccountId: string;
        providerId?: string | undefined;
        connectorId?: string | undefined;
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
      }[]
    | undefined;
  servers?:
    | {
        serverId: string;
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
      }[]
    | undefined;
  skills?:
    | {
        resourcesEnabled?: boolean | undefined;
        editingEnabled?: boolean | undefined;
        selection?:
          | { type: 'all' }
          | {
              type: 'selected';
              skillIds?: string[] | undefined;
              skillGroupIds?: string[] | undefined;
            }
          | undefined;
      }
    | undefined;
};

export let mapConsumerConsumerInternalOauthAuthorizationsSelectAccessBody =
  /* @__PURE__ */ mapObject<ConsumerConsumerInternalOauthAuthorizationsSelectAccessBody>(
    [
      ['accounts', 0, [2, [1, ['account_id', 'connector_id', 'tool_filters']]]],
      [
        'service_accounts',
        1,
        [
          2,
          [
            1,
            [
              'integration_id',
              'service_account_id',
              'provider_id',
              'connector_id',
              'tool_filters'
            ]
          ]
        ]
      ],
      ['servers', 0, [2, [1, ['server_id', 'tool_filters']]]],
      [
        'skills',
        0,
        [
          1,
          [
            'resources_enabled',
            'editing_enabled',
            ['selection', 0, [3, [[0, [1, ['skill_ids', 'skill_group_ids']]]]]]
          ]
        ]
      ]
    ]
  );
