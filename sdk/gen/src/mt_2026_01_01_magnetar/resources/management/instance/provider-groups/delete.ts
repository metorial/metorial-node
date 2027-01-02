import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderGroupsDeleteOutput = {
  object: 'provider.listing_group';
  id: string;
  name: string;
  description: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceProviderGroupsDeleteOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderGroupsDeleteOutput>(8);
