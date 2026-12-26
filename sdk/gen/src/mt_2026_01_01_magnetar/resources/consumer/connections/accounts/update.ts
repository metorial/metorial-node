import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConsumerConnectionsAccountsUpdateOutput = {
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
};

export let mapConsumerConnectionsAccountsUpdateOutput =
  /* @__PURE__ */ mapObject<ConsumerConnectionsAccountsUpdateOutput>(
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
        [2, [1, ['integration_instance_id', 'created_at', 'superseded_at']]]
      ]
    ],
    1
  );

export type ConsumerConnectionsAccountsUpdateBody = {
  label?: string | null | undefined;
};

export let mapConsumerConnectionsAccountsUpdateBody =
  /* @__PURE__ */ createMapper<ConsumerConnectionsAccountsUpdateBody>(0);
