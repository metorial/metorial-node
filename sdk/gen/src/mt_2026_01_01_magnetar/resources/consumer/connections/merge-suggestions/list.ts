import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerConnectionsMergeSuggestionsListOutput = {
  object: 'list';
  items: {
    object: 'consumer.connection.merge_suggestion';
    id: string;
    connectionId: string;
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
    duplicateAccount: {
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
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerConnectionsMergeSuggestionsListOutput =
  /* @__PURE__ */ createMapper<ConsumerConnectionsMergeSuggestionsListOutput>(
    [
      7,
      [
        1,
        [
          'connection_id',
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
          [
            'duplicate_account',
            1,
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
          'created_at'
        ]
      ]
    ],
    1
  );

export type ConsumerConnectionsMergeSuggestionsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapConsumerConnectionsMergeSuggestionsListQuery =
  /* @__PURE__ */ createMapper<ConsumerConnectionsMergeSuggestionsListQuery>(0);
