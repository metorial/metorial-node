import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerConnectionSetupsCreateOutput = {
  object: 'consumer.connection_setup';
  id: string;
  status: 'pending' | 'ready' | 'completed' | 'expired' | 'canceled';
  intent: 'connect' | 'add_account' | 'reauthenticate';
  integrationId: string;
  accountId: string | null;
  url: string;
  redirectUrl: string | null;
  connection: {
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
        email: string | null;
        name: string | null;
        imageUrl: string | null;
      } | null;
      isProfilePending: boolean;
      isIdentified: boolean;
      serviceAccount: { id: string; name: string } | null;
      providerId: string;
      lastUsedAt: Date | null;
      createdAt: Date;
      updatedAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
    archivedAt: Date | null;
  } | null;
  accountIds: string[];
  createdAt: Date;
  expiresAt: Date;
  completedAt: Date | null;
};

export let mapConsumerConnectionSetupsCreateOutput =
  /* @__PURE__ */ mapObject<ConsumerConnectionSetupsCreateOutput>(
    [
      'integration_id',
      'account_id',
      'redirect_url',
      [
        'connection',
        0,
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
                    'service_account',
                    'provider_id',
                    'last_used_at',
                    'created_at',
                    'updated_at'
                  ]
                ]
              ]
            ],
            'created_at',
            'updated_at',
            'archived_at'
          ]
        ]
      ],
      'account_ids',
      'created_at',
      'expires_at',
      'completed_at'
    ],
    1
  );

export type ConsumerConnectionSetupsCreateBody = {
  integrationId?: string | undefined;
  catalogItemId?: string | undefined;
  intent: 'connect' | 'add_account' | 'reauthenticate';
  accountId?: string | undefined;
  redirectUrl?: string | undefined;
};

export let mapConsumerConnectionSetupsCreateBody =
  /* @__PURE__ */ mapObject<ConsumerConnectionSetupsCreateBody>([
    'integration_id',
    'catalog_item_id',
    'account_id',
    'redirect_url'
  ]);
