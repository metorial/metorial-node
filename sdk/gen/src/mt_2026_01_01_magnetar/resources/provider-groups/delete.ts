import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ProviderGroupsDeleteOutput = {
  object: 'provider.listing_group';
  id: string;
  name: string;
  description: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
};

export let mapProviderGroupsDeleteOutput =
  /* @__PURE__ */ createMapper<ProviderGroupsDeleteOutput>(8);
