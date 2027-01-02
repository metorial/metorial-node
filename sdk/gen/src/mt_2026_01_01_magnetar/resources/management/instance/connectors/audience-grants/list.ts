import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsAudienceGrantsListOutput = {
  object: 'list';
  items: {
    object: 'connector.audience_grant';
    id: string;
    connectorId: string;
    audienceId: string;
    audience: {
      object: 'connector.audience#preview';
      id: string;
      name: string | null;
      status: 'draft' | 'published' | 'removed';
    };
    consumerGroup: {
      object: 'consumer.group#preview';
      id: string;
      name: string;
    };
    createdAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceConnectorsAudienceGrantsListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsAudienceGrantsListOutput>(
    [7, [1, ['connector_id', 'audience_id', 'consumer_group', 'created_at']]],
    1
  );

export type ManagementInstanceConnectorsAudienceGrantsListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & { audienceId?: string | string[] | undefined };

export let mapManagementInstanceConnectorsAudienceGrantsListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsAudienceGrantsListQuery>(
    [3, [[0, [1, ['audience_id']]]]]
  );
