import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceCustomProvidersListOutput = {
  object: 'list';
  items: {
    object: 'custom_provider';
    id: string;
    status: 'active' | 'archived' | 'deleted';
    type: 'function' | 'container' | 'remote';
    latestVersionStatus:
      | 'queued'
      | 'deploying'
      | 'deployment_succeeded'
      | 'deployment_failed'
      | null;
    name: string;
    description: string | null;
    metadata: Record<string, any> | null;
    imageUrl: string;
    readme: string | null;
    categories: {
      object: 'provider.listing_category';
      id: string;
      name: string;
      description: string;
      slug: string;
      createdAt: Date;
      updatedAt: Date;
    }[];
    groups: {
      object: 'provider.listing_group';
      id: string;
      name: string;
      description: string | null;
      slug: string;
      createdAt: Date;
      updatedAt: Date;
    }[];
    draft: {
      object:
        | 'custom_provider.draft#function'
        | 'custom_provider.draft.container'
        | 'custom_provider.draft.remote';
      containerImage?:
        | {
            object: 'custom_provider.draft.container';
            containerRegistry: string;
            containerImageTag: string;
            containerImage: string;
          }
        | undefined;
      remoteMcpServer?:
        | {
            object: 'custom_provider.draft.remote';
            url: string;
            transport: 'sse' | 'streamable_http' | 'stateless';
            oauthConfig: Record<string, any> | null;
          }
        | undefined;
      runtime?: { identifier: string; version: string } | undefined;
      config: {
        object: 'custom_provider.draft.config';
        schema: { type: 'json_schema'; schema: Record<string, any> };
        transformer: string;
      };
    };
    scmRepo: {
      object: 'scm.repository';
      id: string;
      provider: {
        object: 'scm.provider';
        type: 'github' | 'gitlab' | 'bitbucket';
        id: string;
        name: string;
        owner: string;
      };
      url: string;
      isPrivate: boolean;
      defaultBranch: string;
      createdAt: Date;
    } | null;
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
    } | null;
    createdAt: Date;
    updatedAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceCustomProvidersListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceCustomProvidersListOutput>(
    [
      7,
      [
        1,
        [
          'latest_version_status',
          'image_url',
          ['categories', 0, [2, 8]],
          ['groups', 0, [2, 8]],
          [
            'draft',
            0,
            [
              1,
              [
                [
                  'container_image',
                  1,
                  [
                    1,
                    [
                      'container_registry',
                      'container_image_tag',
                      'container_image'
                    ]
                  ]
                ],
                ['remote_mcp_server', 1, [1, ['oauth_config']]]
              ]
            ]
          ],
          ['scm_repo', 1, [1, ['is_private', 'default_branch', 'created_at']]],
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
          'created_at',
          'updated_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceCustomProvidersListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  status?: 'active' | 'archived' | ('active' | 'archived')[] | undefined;
  type?:
    | 'container'
    | 'function'
    | 'remote'
    | ('container' | 'function' | 'remote')[]
    | undefined;
  isDeployed?: boolean | undefined;
  id?: string | string[] | undefined;
  providerId?: string | string[] | undefined;
  search?: string | undefined;
  createdAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
  updatedAt?: { gt?: Date | undefined; lt?: Date | undefined } | undefined;
};

export let mapManagementInstanceCustomProvidersListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceCustomProvidersListQuery>([
    3,
    [
      [
        0,
        [
          1,
          [
            'is_deployed',
            'provider_id',
            ['created_at', 1, 5],
            ['updated_at', 1, 5]
          ]
        ]
      ]
    ]
  ]);
