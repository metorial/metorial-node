import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerAgentsListOutput = {
  object: 'list';
  items: {
    object: 'consumer.activity_agent';
    agent: {
      object: 'agent';
      id: string;
      type: 'mcp_client' | 'custom' | 'tool_call';
      status: 'active' | 'archived' | 'deleted';
      name: string;
      description: string | null;
      slug: string;
      metadata: Record<string, any> | null;
      actorId: string;
      createdAt: Date;
      updatedAt: Date;
      lastConnectedAt: Date | null;
      archivedAt: Date | null;
    };
    authorizations: {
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
    }[];
    magicMcpEndpoints: {
      object: 'magic_mcp.endpoint';
      id: string;
      status: 'active' | 'archived' | 'deleted';
      slug: string;
      url: string;
      members: {
        object: 'magic_mcp.endpoint.member';
        id: string;
        type: 'magic_mcp_server' | 'connection_account';
        magicMcpServer: {
          object: 'magic_mcp.server#preview';
          id: string;
          status: 'active' | 'disabled' | 'archived' | 'deleted';
          name: string | null;
          description: string | null;
        } | null;
        connectionAccount: {
          object: 'consumer.connection.account#preview';
          id: string;
          type: 'personal' | 'service_account';
          status: 'active' | 'needs_reauth' | 'archived';
          label: string | null;
        } | null;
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
      servers: ({
        object: 'magic_mcp.server#preview';
        id: string;
        status: 'active' | 'disabled' | 'archived' | 'deleted';
        name: string | null;
        description: string | null;
      } & {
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
      })[];
      name: string | null;
      description: string | null;
      metadata: Record<string, any>;
      enableSkillEditing: boolean;
      enableSkillResources: boolean;
      skillSelection:
        | { type: 'all' }
        | { type: 'selected'; skillIds: string[]; skillGroupIds: string[] };
      access: {
        source: 'explorer' | null;
        type: 'public' | 'owner_locked';
        visibility: 'anyone' | 'owner';
        owner: {
          type: 'person' | 'agent' | 'consumer' | 'organization_member';
          name: string | null;
          imageUrl: string | null;
          email: string | null;
          organizationMember?: { id: string } | undefined;
          consumer?:
            | { id: string; profileId: string; portalId: string | null }
            | undefined;
        } | null;
      };
      createdAt: Date;
      updatedAt: Date;
    }[];
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerAgentsListOutput =
  /* @__PURE__ */ createMapper<ConsumerAgentsListOutput>(
    [
      7,
      [
        1,
        [
          [
            'agent',
            0,
            [
              1,
              [
                'actor_id',
                'created_at',
                'updated_at',
                'last_connected_at',
                'archived_at'
              ]
            ]
          ],
          [
            'authorizations',
            0,
            [
              2,
              [
                1,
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
                                [
                                  3,
                                  [[0, [1, ['skill_ids', 'skill_group_ids']]]]
                                ]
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
                ]
              ]
            ]
          ],
          [
            'magic_mcp_endpoints',
            1,
            [
              2,
              [
                1,
                [
                  [
                    'members',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'magic_mcp_server',
                          'connection_account',
                          'tool_filters'
                        ]
                      ]
                    ]
                  ],
                  ['servers', 0, [2, [3, [[0, [1, ['tool_filters']]]]]]],
                  'enable_skill_editing',
                  'enable_skill_resources',
                  [
                    'skill_selection',
                    1,
                    [3, [[0, [1, ['skill_ids', 'skill_group_ids']]]]]
                  ],
                  [
                    'access',
                    0,
                    [
                      1,
                      [
                        [
                          'owner',
                          0,
                          [
                            1,
                            [
                              'image_url',
                              'organization_member',
                              ['consumer', 0, [1, ['profile_id', 'portal_id']]]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  'created_at',
                  'updated_at'
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    1
  );

export type ConsumerAgentsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  search?: string | undefined;
  signInStatus?: 'signed_in' | 'signed_out' | undefined;
};

export let mapConsumerAgentsListQuery =
  /* @__PURE__ */ createMapper<ConsumerAgentsListQuery>([
    3,
    [[0, [1, ['sign_in_status']]]]
  ]);
