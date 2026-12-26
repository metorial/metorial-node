import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerConnectionsAccountsCredentialsListOutput = {
  object: 'list';
  items: {
    object: 'consumer.connection.account_credential';
    id: string;
    status: 'current' | 'superseded' | 'archived';
    pinnedServers: {
      object: 'magic_mcp.server#preview';
      id: string;
      status: 'active' | 'disabled' | 'archived' | 'deleted';
      name: string | null;
      description: string | null;
    }[];
    profile: {
      email: string | null;
      name: string | null;
      imageUrl: string | null;
    } | null;
    createdAt: Date;
    signedInAt: Date;
    supersededAt: Date | null;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapConsumerConnectionsAccountsCredentialsListOutput =
  /* @__PURE__ */ createMapper<ConsumerConnectionsAccountsCredentialsListOutput>(
    [
      7,
      [
        1,
        [
          'pinned_servers',
          ['profile', 0, [1, ['image_url']]],
          'created_at',
          'signed_in_at',
          'superseded_at'
        ]
      ]
    ],
    1
  );

export type ConsumerConnectionsAccountsCredentialsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapConsumerConnectionsAccountsCredentialsListQuery =
  /* @__PURE__ */ createMapper<ConsumerConnectionsAccountsCredentialsListQuery>(
    0
  );
