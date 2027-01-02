import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerConnectionSetupsCreateOutput = {
  object: 'consumer.connection_setup';
  id: string;
  status: 'pending' | 'ready' | 'completed' | 'expired' | 'canceled';
  intent: 'connect' | 'add_account' | 'reauthenticate';
  integrationId: string;
  connectorId: string;
  remainingIntegrationIds: string[];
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
      needsScopeUpgrade: boolean;
      serviceAccount: { id: string; name: string } | null;
      providerId: string;
      lastUsedAt: Date | null;
      createdAt: Date;
      updatedAt: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
    archivedAt: Date | null;
    providers: {
      object: 'consumer.integration_provider';
      id: string;
      integrationId: string;
      name: string;
      status: 'connected' | 'needs_reauth' | 'missing' | 'no_credential_option';
      accountIds: string[];
      serviceAccounts: {
        object: 'consumer.integration_provider.service_account';
        id: string;
        name: string;
        isDefault: boolean;
      }[];
      personalAllowed: boolean;
      setupRequired: boolean;
    }[];
  } | null;
  accountIds: string[];
  providerIds: string[];
  unavailableProviderIds: string[];
  createdAt: Date;
  expiresAt: Date;
  completedAt: Date | null;
};

export let mapConsumerConnectionSetupsCreateOutput =
  /* @__PURE__ */ mapObject<ConsumerConnectionSetupsCreateOutput>(
    [
      'integration_id',
      'connector_id',
      'remaining_integration_ids',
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
                    'needs_scope_upgrade',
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
            'archived_at',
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
                    'setup_required'
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      'account_ids',
      'provider_ids',
      'unavailable_provider_ids',
      'created_at',
      'expires_at',
      'completed_at'
    ],
    1
  );

export type ConsumerConnectionSetupsCreateBody = {
  integrationId?: string | undefined;
  catalogItemId?: string | undefined;
  connectorId?: string | undefined;
  intent: 'connect' | 'add_account' | 'reauthenticate';
  accountId?: string | undefined;
  providerId?: string | undefined;
  redirectUrl?: string | undefined;
};

export let mapConsumerConnectionSetupsCreateBody =
  /* @__PURE__ */ mapObject<ConsumerConnectionSetupsCreateBody>([
    'integration_id',
    'catalog_item_id',
    'connector_id',
    'account_id',
    'provider_id',
    'redirect_url'
  ]);
