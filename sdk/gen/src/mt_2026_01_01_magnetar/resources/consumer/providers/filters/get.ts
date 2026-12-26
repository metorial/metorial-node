import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ConsumerProvidersFiltersGetOutput = {
  object: 'consumer.provider.filters';
  filters: {
    object: 'consumer.provider.filter';
    id: 'category_id' | 'provider_group_id' | 'connection_status';
    name: string;
    options: {
      object: 'consumer.provider.filter.option';
      id: string;
      name: string;
      type: 'custom' | 'system';
    }[];
  }[];
};

export let mapConsumerProvidersFiltersGetOutput =
  /* @__PURE__ */ createMapper<ConsumerProvidersFiltersGetOutput>(0);
