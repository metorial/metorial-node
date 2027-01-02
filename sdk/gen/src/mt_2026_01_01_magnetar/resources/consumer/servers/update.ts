import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConsumerServersUpdateOutput = {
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

export let mapConsumerServersUpdateOutput =
  /* @__PURE__ */ mapObject<ConsumerServersUpdateOutput>(
    ['connector_id', 'integration_id', 'created_at', 'updated_at'],
    1
  );

export type ConsumerServersUpdateBody = {
  name?: string | undefined;
  description?: string | null | undefined;
};

export let mapConsumerServersUpdateBody =
  /* @__PURE__ */ createMapper<ConsumerServersUpdateBody>(0);
