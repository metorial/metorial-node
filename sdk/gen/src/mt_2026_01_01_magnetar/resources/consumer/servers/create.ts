import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerServersCreateOutput = {
  object: 'consumer.server';
  id: string;
  status: 'active' | 'needs_reauth' | 'archived';
  name: string | null;
  description: string | null;
  connectorId: string | null;
  integrationId: string | null;
  account: {
    id: string;
    label: string | null;
    status: 'active' | 'needs_reauth' | 'archived';
    type: 'personal' | 'service_account';
  };
  credentials: 'follows_account' | 'pinned';
  urls: { oauth: string | null; direct: string | null };
  createdAt: Date;
  updatedAt: Date;
};

export let mapConsumerServersCreateOutput =
  /* @__PURE__ */ mapObject<ConsumerServersCreateOutput>(
    ['connector_id', 'integration_id', 'created_at', 'updated_at'],
    1
  );

export type ConsumerServersCreateBody = {
  accountId: string;
  connectorId?: string | undefined;
  name?: string | undefined;
  description?: string | undefined;
};

export let mapConsumerServersCreateBody =
  /* @__PURE__ */ mapObject<ConsumerServersCreateBody>([
    'account_id',
    'connector_id'
  ]);
