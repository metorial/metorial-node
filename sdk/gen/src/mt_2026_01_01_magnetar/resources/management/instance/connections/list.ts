import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectionsListOutput = {
  object: 'list';
  items: {
    object: 'consumer.connection';
    id: string;
    status: 'active' | 'archived';
    integrationId: string | null;
    accounts: {
      object: 'consumer.connection.account';
      id: string;
      type: 'personal' | 'service_account';
      status: 'active' | 'needs_reauth' | 'archived';
      label: string | null;
      customLabel: string | null;
      profile: {
        uid: string | null;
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
      integrationInstance: {
        id: string;
        purpose:
          | 'standard'
          | 'consumer_connection'
          | 'service_account'
          | 'magic_mcp_backing'
          | 'adapter_backing'
          | null;
        status: 'draft' | 'active' | 'archived' | 'deleted' | null;
      } | null;
      sources: {
        id: string;
        status: 'current' | 'superseded' | 'archived';
        integrationInstanceId: string;
        createdAt: Date;
        supersededAt: Date | null;
      }[];
    }[];
    createdAt: Date;
    updatedAt: Date;
    archivedAt: Date | null;
    integration: { id: string; name: string } | null;
    consumer: {
      type: 'person' | 'agent' | 'consumer' | 'organization_member';
      name: string | null;
      imageUrl: string | null;
      email: string | null;
      organizationMember?: { id: string } | undefined;
      consumer?:
        { id: string; profileId: string; portalId: string | null } | undefined;
    } | null;
    consumerProfile: {
      id: string;
      status: 'active' | 'deleted';
      deletedAt: Date | null;
    } | null;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectionsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectionsListOutput>(
    [
      7,
      [
        1,
        [
          'integration_id',
          [
            'accounts',
            0,
            [
              2,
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
                  'updated_at',
                  'integration_instance',
                  [
                    'sources',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'integration_instance_id',
                          'created_at',
                          'superseded_at'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          'created_at',
          'updated_at',
          'archived_at',
          [
            'consumer',
            0,
            [
              1,
              [
                'image_url',
                'organization_member',
                ['consumer', 0, [1, ['profile_id', 'portal_id']]]
              ]
            ]
          ],
          ['consumer_profile', 1, [1, ['deleted_at']]]
        ]
      ]
    ],
    1
  );

export type ManagementInstanceConnectionsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  status?: 'active' | 'archived' | ('active' | 'archived')[] | undefined;
  integrationId?: string | string[] | undefined;
  portalId?: string | string[] | undefined;
  consumerId?: string | string[] | undefined;
  consumerProfileId?: string | string[] | undefined;
  consumerGroupId?: string | string[] | undefined;
  accountType?:
    | 'personal'
    | 'service_account'
    | ('personal' | 'service_account')[]
    | undefined;
  needsReauth?: boolean | undefined;
  search?: string | undefined;
};

export let mapManagementInstanceConnectionsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectionsListQuery>([
    3,
    [
      [
        0,
        [
          1,
          [
            'integration_id',
            'portal_id',
            'consumer_id',
            'consumer_profile_id',
            'consumer_group_id',
            'account_type',
            'needs_reauth'
          ]
        ]
      ]
    ]
  ]);
