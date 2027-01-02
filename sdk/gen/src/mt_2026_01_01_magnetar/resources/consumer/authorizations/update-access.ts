import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerAuthorizationsUpdateAccessOutput = {
  object: 'consumer.authorization';
  id: string;
  kind: 'oauth' | 'device_install' | 'portal_token';
  status: 'active' | 'revoked' | 'expired';
  consumerProfileId: string;
  app: {
    id: string;
    name: string;
    logoUrl: string | null;
    clientUri: string | null;
  } | null;
  device: { id: string; name: string; os: string } | null;
  token: { id: string; name: string | null } | null;
  server: { id: string; name: string | null } | null;
  access: {
    object: 'consumer.authorization.access';
    isEditable: boolean;
    accounts: {
      object: 'consumer.authorization.access_account';
      id: string;
      connectionId: string;
      connectorId: string | null;
      integrationId: string | null;
      integrationName: string | null;
      account: {
        object: 'consumer.connection.account';
        id: string;
        type: 'personal' | 'service_account';
        status: 'active' | 'needs_reauth' | 'archived';
        label: string | null;
        customLabel: string | null;
        profile: {
          email: string | null;
          name: string | null;
          imageUrl: string | null;
        } | null;
        isProfilePending: boolean;
        isIdentified: boolean;
        needsScopeUpgrade: boolean;
        serviceAccount: { id: string; name: string } | null;
        providerId: string;
        lastUsedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
      };
      toolFilters:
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
        | null;
    }[];
    servers: {
      object: 'consumer.authorization.access_server';
      id: string;
      server: {
        object: 'magic_mcp.server#preview';
        id: string;
        status: 'active' | 'disabled' | 'archived' | 'deleted';
        name: string | null;
        description: string | null;
      };
      toolFilters:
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
        | null;
    }[];
    skills: {
      resourcesEnabled: boolean;
      editingEnabled: boolean;
      selection:
        | { type: 'all' }
        | { type: 'selected'; skillIds: string[]; skillGroupIds: string[] };
    };
  } | null;
  agentClient: { id: string; name: string } | null;
  redirectHost: string | null;
  authorizedAt: Date;
  lastRefreshedAt: Date | null;
  lastUsedAt: Date | null;
  revokedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapConsumerAuthorizationsUpdateAccessOutput =
  /* @__PURE__ */ mapObject<ConsumerAuthorizationsUpdateAccessOutput>(
    [
      'consumer_profile_id',
      ['app', 0, [1, ['logo_url', 'client_uri']]],
      [
        'access',
        0,
        [
          1,
          [
            'is_editable',
            [
              'accounts',
              0,
              [
                2,
                [
                  1,
                  [
                    'connection_id',
                    'connector_id',
                    'integration_id',
                    'integration_name',
                    [
                      'account',
                      0,
                      [
                        1,
                        [
                          'custom_label',
                          ['profile', 0, [1, ['image_url']]],
                          'is_profile_pending',
                          'is_identified',
                          'needs_scope_upgrade',
                          'service_account',
                          'provider_id',
                          'last_used_at',
                          'created_at',
                          'updated_at'
                        ]
                      ]
                    ],
                    'tool_filters'
                  ]
                ]
              ]
            ],
            ['servers', 0, [2, [1, ['tool_filters']]]],
            [
              'skills',
              0,
              [
                1,
                [
                  'resources_enabled',
                  'editing_enabled',
                  [
                    'selection',
                    0,
                    [3, [[0, [1, ['skill_ids', 'skill_group_ids']]]]]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      'agent_client',
      'redirect_host',
      'authorized_at',
      'last_refreshed_at',
      'last_used_at',
      'revoked_at',
      'created_at',
      'updated_at'
    ],
    1
  );

export type ConsumerAuthorizationsUpdateAccessBody = {
  addAccounts?:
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
  addServiceAccounts?:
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
  removeAccountIds?: string[] | undefined;
  removeMemberIds?: string[] | undefined;
  addServers?:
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
  removeServerIds?: string[] | undefined;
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

export let mapConsumerAuthorizationsUpdateAccessBody =
  /* @__PURE__ */ mapObject<ConsumerAuthorizationsUpdateAccessBody>([
    [
      'add_accounts',
      1,
      [2, [1, ['account_id', 'connector_id', 'tool_filters']]]
    ],
    [
      'add_service_accounts',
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
    'remove_account_ids',
    'remove_member_ids',
    ['add_servers', 1, [2, [1, ['server_id', 'tool_filters']]]],
    'remove_server_ids',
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
  ]);
