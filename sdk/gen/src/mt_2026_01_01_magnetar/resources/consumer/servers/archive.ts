import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerServersArchiveOutput = {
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

export let mapConsumerServersArchiveOutput =
  /* @__PURE__ */ mapObject<ConsumerServersArchiveOutput>(
    ['connector_id', 'integration_id', 'created_at', 'updated_at'],
    1
  );
