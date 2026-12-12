import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceMagicMcpEndpointsCreateOutput = {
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
        { id: string; profileId: string; portalId: string | null } | undefined;
    } | null;
  };
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceMagicMcpEndpointsCreateOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceMagicMcpEndpointsCreateOutput>(
    [
      [
        'members',
        0,
        [2, [1, ['magic_mcp_server', 'connection_account', 'tool_filters']]]
      ],
      ['servers', 0, [2, [3, [[0, [1, ['tool_filters']]]]]]],
      'enable_skill_editing',
      'enable_skill_resources',
      ['skill_selection', 1, [3, [[0, [1, ['skill_ids', 'skill_group_ids']]]]]],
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
    ],
    1
  );

export type ManagementInstanceMagicMcpEndpointsCreateBody = {
  name?: string | undefined;
  description?: string | undefined;
  metadata?: Record<string, any> | undefined;
  consumerProfileId?: string | undefined;
  skillPluginId?: string | undefined;
  enableSkillEditing?: boolean | undefined;
  enableSkillResources?: boolean | undefined;
  skillSelection?:
    | { type: 'all' }
    | {
        type: 'selected';
        skillIds?: string[] | undefined;
        skillGroupIds?: string[] | undefined;
      }
    | undefined;
  members?:
    | {
        type: 'magic_mcp_server';
        magicMcpServerId: string;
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
  magicMcpServers?:
    | {
        magicMcpServerId: string;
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
};

export let mapManagementInstanceMagicMcpEndpointsCreateBody =
  /* @__PURE__ */ mapObject<ManagementInstanceMagicMcpEndpointsCreateBody>([
    'consumer_profile_id',
    'skill_plugin_id',
    'enable_skill_editing',
    'enable_skill_resources',
    ['skill_selection', 1, [3, [[0, [1, ['skill_ids', 'skill_group_ids']]]]]],
    ['members', 0, [2, [1, ['magic_mcp_server_id', 'tool_filters']]]],
    ['magic_mcp_servers', 1, [2, [1, ['magic_mcp_server_id', 'tool_filters']]]]
  ]);
