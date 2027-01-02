import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerProvidersListOutput = {
  object: 'list';
  items: (
    | {
        object: 'consumer.provider';
        id: string;
        name: string;
        description: string | null;
        readme: string | null;
        type: 'provider_template';
        availability: 'available_now' | 'request_access';
        hasPendingAccessRequest: boolean;
        consumerAccessIds: string[];
        integrationId: string | null;
        providerTemplate: {
          object: 'provider.template#preview';
          id: string;
          status: 'active' | 'archived' | 'deleted';
          name: string;
          description: string | null;
          metadata: Record<string, any>;
          integrationId: string | null;
          createdAt: Date;
          updatedAt: Date;
        };
        provider: {
          object: 'provider';
          id: string;
          access: 'public' | 'tenant';
          status: 'active' | 'archived' | 'deleted';
          publisher: {
            object: 'provider.publisher';
            id: string;
            name: string;
            description: string | null;
            imageUrl: string;
            createdAt: Date;
            updatedAt: Date;
          };
          currentVersion: {
            object: 'provider.version';
            id: string;
            version: string;
            providerId: string;
            isCurrent: boolean;
            name: string;
            description: string | null;
            metadata: Record<string, any> | null;
            specificationId: string | null;
            createdAt: Date;
            updatedAt: Date;
          } | null;
          oauth: {
            status: 'enabled' | 'disabled';
            callbackUrl: string | null;
            autoRegistration: { status: 'supported' | 'unsupported' };
          } | null;
          identifier: string;
          name: string;
          description: string | null;
          slug: string;
          metadata: Record<string, any> | null;
          createdAt: Date;
          updatedAt: Date;
        };
        providers: {
          object: 'consumer.integration_provider';
          id: string;
          integrationId: string;
          name: string;
          status:
            'connected' | 'needs_reauth' | 'missing' | 'no_credential_option';
          accountIds: string[];
          serviceAccounts: {
            object: 'consumer.integration_provider.service_account';
            id: string;
            name: string;
            isDefault: boolean;
          }[];
          personalAllowed: boolean;
          setupRequired: boolean;
          catalogProvider: {
            object: 'provider';
            id: string;
            access: 'public' | 'tenant';
            status: 'active' | 'archived' | 'deleted';
            publisher: {
              object: 'provider.publisher';
              id: string;
              name: string;
              description: string | null;
              imageUrl: string;
              createdAt: Date;
              updatedAt: Date;
            };
            currentVersion: {
              object: 'provider.version';
              id: string;
              version: string;
              providerId: string;
              isCurrent: boolean;
              name: string;
              description: string | null;
              metadata: Record<string, any> | null;
              specificationId: string | null;
              createdAt: Date;
              updatedAt: Date;
            } | null;
            oauth: {
              status: 'enabled' | 'disabled';
              callbackUrl: string | null;
              autoRegistration: { status: 'supported' | 'unsupported' };
            } | null;
            identifier: string;
            name: string;
            description: string | null;
            slug: string;
            metadata: Record<string, any> | null;
            createdAt: Date;
            updatedAt: Date;
          } | null;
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
          flowToolKeys: string[] | null;
          virtualTools: {
            object: 'provider.tool';
            id: string;
            type: 'tool' | 'prompt' | 'resource_template' | 'protocol_method';
            key: string;
            name: string;
            description: string | null;
            capabilities: Record<string, any>;
            constraints: string[];
            instructions: string[];
            inputSchema: {
              type: 'json_schema';
              schema: Record<string, any>;
            } | null;
            outputSchema: {
              type: 'json_schema';
              schema: Record<string, any>;
            } | null;
            tags: {
              destructive: boolean | null;
              readOnly: boolean | null;
            } | null;
            toolCategoryKeys: string[];
            specificationId: string;
            providerId: string;
            createdAt: Date;
            updatedAt: Date;
          }[];
        }[];
        integrations: {
          object: 'consumer.provider.integration';
          integrationId: string;
          name: string;
          provider: {
            object: 'provider#preview';
            id: string;
            name: string;
            description: string | null;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
          } | null;
          status: 'connected' | 'needs_account' | 'not_entitled';
        }[];
        deployment: {
          object: 'provider.deployment#preview';
          id: string;
          name: string | null;
          description: string | null;
          isDefault: boolean;
          providerId: string;
          lockedVersionId: string | null;
        };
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
        configSchema: {
          type: 'json_schema';
          schema: Record<string, any>;
        } | null;
        authMethods: {
          object: 'provider.capabilities.auth_method';
          id: string;
          type: 'oauth' | 'token' | 'custom';
          key: string;
          name: string;
          description: string | null;
          capabilities: Record<string, any>;
          inputSchema: {
            type: 'json_schema';
            schema: Record<string, any>;
          } | null;
          outputSchema: {
            type: 'json_schema';
            schema: Record<string, any>;
          } | null;
          credentialsSchema: {
            type: 'json_schema';
            schema: Record<string, any>;
          } | null;
          inputInheritance: {
            id: string;
            sources: {
              from: 'credentials' | 'config';
              fields: Record<string, string>;
              requiredSourceFields: string[];
            }[];
          }[];
          scopes:
            | {
                object: 'provider.capabilities.auth_method.scope';
                id: string;
                scope: string;
                name: string;
                description: string | null;
              }[]
            | null;
          adapters: string[] | null;
          providerId: string;
          providerSpecificationId: string;
          createdAt: Date;
          updatedAt: Date;
        }[];
      }
    | {
        object: 'consumer.provider';
        id: string;
        name: string;
        description: string | null;
        readme: string | null;
        type: 'magic_mcp_server';
        availability: 'available_now' | 'request_access';
        hasPendingAccessRequest: boolean;
        consumerAccessIds: string[];
        integrationId: string | null;
        magicMcpServer: {
          object: 'magic_mcp.server#preview';
          id: string;
          status: 'active' | 'disabled' | 'archived' | 'deleted';
          name: string | null;
          description: string | null;
        };
      }
  )[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerProvidersListOutput =
  /* @__PURE__ */ createMapper<ConsumerProvidersListOutput>(
    [
      7,
      [
        3,
        [
          [
            0,
            [
              1,
              [
                'has_pending_access_request',
                'consumer_access_ids',
                'integration_id',
                [
                  'provider_template',
                  1,
                  [1, ['integration_id', 'created_at', 'updated_at']]
                ],
                [
                  'provider',
                  0,
                  [
                    1,
                    [
                      [
                        'publisher',
                        0,
                        [1, ['image_url', 'created_at', 'updated_at']]
                      ],
                      [
                        'current_version',
                        1,
                        [
                          1,
                          [
                            'provider_id',
                            'is_current',
                            'specification_id',
                            'created_at',
                            'updated_at'
                          ]
                        ]
                      ],
                      ['oauth', 0, [1, ['callback_url', 'auto_registration']]],
                      'created_at',
                      'updated_at'
                    ]
                  ]
                ],
                [
                  'providers',
                  0,
                  [
                    2,
                    [
                      1,
                      [
                        'integration_id',
                        'account_ids',
                        ['service_accounts', 1, [2, [1, ['is_default']]]],
                        'personal_allowed',
                        'setup_required',
                        [
                          'catalog_provider',
                          1,
                          [
                            1,
                            [
                              [
                                'publisher',
                                0,
                                [1, ['image_url', 'created_at', 'updated_at']]
                              ],
                              [
                                'current_version',
                                1,
                                [
                                  1,
                                  [
                                    'provider_id',
                                    'is_current',
                                    'specification_id',
                                    'created_at',
                                    'updated_at'
                                  ]
                                ]
                              ],
                              [
                                'oauth',
                                0,
                                [1, ['callback_url', 'auto_registration']]
                              ],
                              'created_at',
                              'updated_at'
                            ]
                          ]
                        ],
                        [
                          'tool_filter',
                          1,
                          [3, [[0, [1, ['ignore_parent_filters']]]]]
                        ],
                        'flow_tool_keys',
                        [
                          'virtual_tools',
                          1,
                          [
                            2,
                            [
                              1,
                              [
                                'input_schema',
                                'output_schema',
                                ['tags', 0, [1, ['read_only']]],
                                'tool_category_keys',
                                'specification_id',
                                'provider_id',
                                'created_at',
                                'updated_at'
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ],
                [
                  'integrations',
                  0,
                  [2, [1, ['integration_id', ['provider', 0, 8]]]]
                ],
                [
                  'deployment',
                  0,
                  [1, ['is_default', 'provider_id', 'locked_version_id']]
                ],
                ['tool_filter', 1, [3, [[0, [1, ['ignore_parent_filters']]]]]],
                'config_schema',
                [
                  'auth_methods',
                  1,
                  [
                    2,
                    [
                      1,
                      [
                        'input_schema',
                        'output_schema',
                        'credentials_schema',
                        [
                          'input_inheritance',
                          1,
                          [
                            2,
                            [
                              1,
                              [
                                [
                                  'sources',
                                  0,
                                  [2, [1, ['required_source_fields']]]
                                ]
                              ]
                            ]
                          ]
                        ],
                        'provider_id',
                        'provider_specification_id',
                        'created_at',
                        'updated_at'
                      ]
                    ]
                  ]
                ],
                'magic_mcp_server'
              ]
            ]
          ]
        ]
      ]
    ],
    1
  );

export type ConsumerProvidersListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  search?: string | undefined;
  providerGroupId?: string | string[] | undefined;
  categoryId?: string | string[] | undefined;
  connectionStatus?:
    | 'connected'
    | 'not_connected'
    | ('connected' | 'not_connected')[]
    | undefined;
};

export let mapConsumerProvidersListQuery =
  /* @__PURE__ */ createMapper<ConsumerProvidersListQuery>([
    3,
    [[0, [1, ['provider_group_id', 'category_id', 'connection_status']]]]
  ]);
