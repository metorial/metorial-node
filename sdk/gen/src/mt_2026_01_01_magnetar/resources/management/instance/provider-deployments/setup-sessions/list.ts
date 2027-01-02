import { withRecordValues } from '../../../../../recordValues';
import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsSetupSessionsListOutput = {
  object: 'list';
  items: {
    object: 'provider.setup_session';
    id: string;
    type: 'auth_only' | 'config_only' | 'auth_and_config' | 'admin';
    status:
      'failed' | 'archived' | 'deleted' | 'pending' | 'completed' | 'expired';
    url: string;
    error: { code: string; message: string } | null;
    name: string | null;
    description: string | null;
    metadata: Record<string, any> | null;
    configuration: Record<string, any> | null;
    providerId: string | null;
    identityId: string | null;
    identityCredentialId: string | null;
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
    authMethod: {
      object: 'provider.capabilities.auth_method';
      id: string;
      type: 'oauth' | 'token' | 'custom';
      key: string;
      name: string;
      description: string | null;
      capabilities: Record<string, any>;
      inputSchema: { type: 'json_schema'; schema: Record<string, any> } | null;
      outputSchema: { type: 'json_schema'; schema: Record<string, any> } | null;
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
    } | null;
    deployment: {
      object: 'provider.deployment#preview';
      id: string;
      isDefault: boolean;
      name: string | null;
      description: string | null;
      metadata: Record<string, any> | null;
      providerId: string;
      createdAt: Date;
      updatedAt: Date;
    } | null;
    credentials: {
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
    } | null;
    authConfig: {
      object: 'provider.auth_config';
      id: string;
      type: 'manual' | 'oauth_automated' | 'oauth_manual';
      source: 'manual' | 'setup_session' | 'system' | 'explorer';
      status: 'active' | 'archived' | 'deleted';
      isDefault: boolean;
      providerId: string;
      name: string | null;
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
          };
      profile: {
        status: 'pending' | 'resolved' | 'unsupported' | 'failed' | null;
        uid: string | null;
        email: string | null;
        name: string | null;
        imageUrl: string | null;
      };
      deployment: {
        object: 'provider.deployment#preview';
        id: string;
        isDefault: boolean;
        name: string | null;
        description: string | null;
        metadata: Record<string, any> | null;
        providerId: string;
        createdAt: Date;
        updatedAt: Date;
      } | null;
      credentials: {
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
      } | null;
      authMethod: {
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
      };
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
    } | null;
    config: {
      object: 'provider.config';
      id: string;
      status: 'active' | 'archived' | 'deleted';
      isDefault: boolean;
      name: string | null;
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
          };
      providerId: string;
      specificationId: string;
      values: Record<string, any> | null;
      inheritedFromCredentialsId: string | null;
      inheritedFields: Record<
        string,
        {
          ruleId: string;
          source: 'credentials' | 'config';
          sourceField: string;
        }
      > | null;
      deployment: {
        object: 'provider.deployment#preview';
        id: string;
        isDefault: boolean;
        name: string | null;
        description: string | null;
        metadata: Record<string, any> | null;
        providerId: string;
        createdAt: Date;
        updatedAt: Date;
      } | null;
      fromVault: {
        object: 'provider.config_vault';
        id: string;
        status: 'active' | 'archived' | 'deleted';
        name: string;
        description: string | null;
        metadata: Record<string, any> | null;
        providerId: string;
        deployment: {
          object: 'provider.deployment#preview';
          id: string;
          isDefault: boolean;
          name: string | null;
          description: string | null;
          metadata: Record<string, any> | null;
          providerId: string;
          createdAt: Date;
          updatedAt: Date;
        } | null;
        createdAt: Date;
        updatedAt: Date;
      } | null;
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
    } | null;
    uiMode: 'metorial_elements' | 'dashboard_embeddable';
    redirectUrl: string | null;
    createdAt: Date;
    updatedAt: Date;
    expiresAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

let mapManagementInstanceProviderDeploymentsSetupSessionsListOutputBase =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderDeploymentsSetupSessionsListOutput>(
    [
      7,
      [
        1,
        [
          'provider_id',
          'identity_id',
          'identity_credential_id',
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
          [
            'auth_method',
            1,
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
                    [1, [['sources', 0, [2, [1, ['required_source_fields']]]]]]
                  ]
                ],
                'provider_id',
                'provider_specification_id',
                'created_at',
                'updated_at'
              ]
            ]
          ],
          [
            'deployment',
            0,
            [1, ['is_default', 'provider_id', 'created_at', 'updated_at']]
          ],
          [
            'credentials',
            0,
            [
              1,
              [
                'is_default',
                'is_managed',
                'managed_by',
                'provider_id',
                'provider_auth_method_id',
                'auth_method_key',
                'created_at',
                'updated_at'
              ]
            ]
          ],
          [
            'auth_config',
            1,
            [
              1,
              [
                'is_default',
                'provider_id',
                ['tool_filter', 1, [3, [[0, [1, ['ignore_parent_filters']]]]]],
                ['profile', 0, [1, ['image_url']]],
                [
                  'deployment',
                  0,
                  [1, ['is_default', 'provider_id', 'created_at', 'updated_at']]
                ],
                [
                  'credentials',
                  0,
                  [
                    1,
                    [
                      'is_default',
                      'is_managed',
                      'managed_by',
                      'provider_id',
                      'provider_auth_method_id',
                      'auth_method_key',
                      'created_at',
                      'updated_at'
                    ]
                  ]
                ],
                [
                  'auth_method',
                  1,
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
          ],
          [
            'config',
            0,
            [
              1,
              [
                'is_default',
                ['tool_filter', 1, [3, [[0, [1, ['ignore_parent_filters']]]]]],
                'provider_id',
                'specification_id',
                'inherited_from_credentials_id',
                'inherited_fields',
                [
                  'deployment',
                  0,
                  [1, ['is_default', 'provider_id', 'created_at', 'updated_at']]
                ],
                [
                  'from_vault',
                  1,
                  [
                    1,
                    [
                      'provider_id',
                      [
                        'deployment',
                        0,
                        [
                          1,
                          [
                            'is_default',
                            'provider_id',
                            'created_at',
                            'updated_at'
                          ]
                        ]
                      ],
                      'created_at',
                      'updated_at'
                    ]
                  ]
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
          ],
          'ui_mode',
          'redirect_url',
          'created_at',
          'updated_at',
          'expires_at'
        ]
      ]
    ],
    1
  );

export let mapManagementInstanceProviderDeploymentsSetupSessionsListOutput =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceProviderDeploymentsSetupSessionsListOutputBase,
    ['items', null, 'config', 'inheritedFields'],
    /* @__PURE__ */ mapObject<unknown>(['rule_id', 'source_field'])
  );

export type ManagementInstanceProviderDeploymentsSetupSessionsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  id?: string | string[] | undefined;
  providerId?: string | string[] | undefined;
  providerDeploymentId?: string | string[] | undefined;
  providerAuthMethodId?: string | string[] | undefined;
  providerAuthConfigId?: string | string[] | undefined;
  providerAuthCredentialsId?: string | string[] | undefined;
  status?:
    | 'archived'
    | 'failed'
    | 'completed'
    | 'expired'
    | 'pending'
    | ('archived' | 'failed' | 'completed' | 'expired' | 'pending')[]
    | undefined;
  type?:
    | 'auth_only'
    | 'config_only'
    | 'auth_and_config'
    | 'admin'
    | ('auth_only' | 'config_only' | 'auth_and_config' | 'admin')[]
    | undefined;
  createdAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
  updatedAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
};

export let mapManagementInstanceProviderDeploymentsSetupSessionsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderDeploymentsSetupSessionsListQuery>(
    [
      3,
      [
        [
          0,
          [
            1,
            [
              'provider_id',
              'provider_deployment_id',
              'provider_auth_method_id',
              'provider_auth_config_id',
              'provider_auth_credentials_id',
              ['created_at', 1, 5],
              ['updated_at', 1, 5]
            ]
          ]
        ]
      ]
    ]
  );
