import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerMagicMcpManagerConnectOutput = {
  object: 'consumer.magic_mcp_manager.link';
  type: 'manage' | 'connect' | 'confirm';
  consumerAuthorization: {
    id: string;
    clientName: string;
    isManaged: boolean;
    accessChangeConfirmation: 'ask' | 'skip';
  };
  expiresAt: Date | null;
  manage: { invocationToken: string; state: Record<string, any> } | null;
  connect: {
    status: 'pending' | 'applied' | 'rejected' | 'expired' | 'superseded';
    intent: 'connect' | 'choose_account' | 'reauthenticate';
    account: {
      id: string;
      label: string | null;
      status: 'active' | 'needs_reauth' | 'archived';
      integrationId: string;
    } | null;
    integration: {
      catalogItemId: string;
      name: string;
      description: string | null;
      availability: 'available_now' | 'request_access';
    };
    addedAccountIds: string[];
    removedAccountIds: string[];
    integrations: {
      id: string;
      integrationId: string;
      name: string;
      canAddAccount: boolean;
      accounts: {
        id: string;
        label: string | null;
        status: 'active' | 'needs_reauth' | 'archived';
        type: 'personal' | 'service_account';
        isAttached: boolean;
      }[];
    }[];
  } | null;
  confirm: {
    accessChangeRequest: {
      object: 'consumer.access_change_request';
      id: string;
      consumerAuthorizationId: string;
      kind:
        | 'tools_update'
        | 'skills_update'
        | 'integration_hide'
        | 'integration_unhide'
        | 'access_remove'
        | 'account_add';
      status: 'pending' | 'applied' | 'rejected' | 'expired' | 'superseded';
      integrationName: string;
      toolMode: 'all' | 'selected' | null;
      enableTools: { key: string; name: string; description: string | null }[];
      disableTools: { key: string; name: string; description: string | null }[];
      skillMode: 'none' | 'all' | 'selected' | null;
      enableSkills: { id: string; name: string; description: string | null }[];
      disableSkills: { id: string; name: string; description: string | null }[];
      requestedFrom: 'app' | 'portal';
      expiresAt: Date;
      decidedAt: Date | null;
      createdAt: Date;
      updatedAt: Date;
    };
  } | null;
};

export let mapConsumerMagicMcpManagerConnectOutput =
  /* @__PURE__ */ mapObject<ConsumerMagicMcpManagerConnectOutput>(
    [
      [
        'consumer_authorization',
        1,
        [1, ['client_name', 'is_managed', 'access_change_confirmation']]
      ],
      'expires_at',
      ['manage', 0, [1, ['invocation_token']]],
      [
        'connect',
        0,
        [
          1,
          [
            ['account', 0, [1, ['integration_id']]],
            ['integration', 0, [1, ['catalog_item_id']]],
            'added_account_ids',
            'removed_account_ids',
            [
              'integrations',
              0,
              [
                2,
                [
                  1,
                  [
                    'integration_id',
                    'can_add_account',
                    ['accounts', 0, [2, [1, ['is_attached']]]]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        'confirm',
        0,
        [
          1,
          [
            [
              'access_change_request',
              1,
              [
                1,
                [
                  'consumer_authorization_id',
                  'integration_name',
                  'tool_mode',
                  'enable_tools',
                  'disable_tools',
                  'skill_mode',
                  'enable_skills',
                  'disable_skills',
                  'requested_from',
                  'expires_at',
                  'decided_at',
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

export type ConsumerMagicMcpManagerConnectBody = {
  token: string;
  connectionAccountIds: string[];
};

export let mapConsumerMagicMcpManagerConnectBody =
  /* @__PURE__ */ mapObject<ConsumerMagicMcpManagerConnectBody>([
    'connection_account_ids'
  ]);
