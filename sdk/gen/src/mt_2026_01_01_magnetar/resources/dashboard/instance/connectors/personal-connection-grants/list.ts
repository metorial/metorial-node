import { createMapper } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsPersonalConnectionGrantsListOutput = {
  object: 'list';
  items: {
    object: 'connector.personal_connection_grant';
    id: string;
    connectorId: string;
    consumerGroup: {
      object: 'consumer.group#preview';
      id: string;
      name: string;
    };
    consumerProfile: {
      object: 'consumer.profile#preview';
      id: string;
      name: string;
      email: string;
    } | null;
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapDashboardInstanceConnectorsPersonalConnectionGrantsListOutput =
  /* @__PURE__ */ createMapper<DashboardInstanceConnectorsPersonalConnectionGrantsListOutput>(
    [
      7,
      [1, ['connector_id', 'consumer_group', 'consumer_profile', 'created_at']]
    ],
    1
  );

export type DashboardInstanceConnectorsPersonalConnectionGrantsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {};

export let mapDashboardInstanceConnectorsPersonalConnectionGrantsListQuery =
  /* @__PURE__ */ createMapper<DashboardInstanceConnectorsPersonalConnectionGrantsListQuery>(
    0
  );
