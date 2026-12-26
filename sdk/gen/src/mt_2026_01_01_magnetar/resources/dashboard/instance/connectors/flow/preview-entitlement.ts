import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsFlowPreviewEntitlementOutput = {
  object: 'connector.flow.entitlement_preview';
  connectorId: string;
  draftRevision: number;
  draftHasErrors: boolean;
  consumerProfile: {
    object: 'consumer.profile#preview';
    id: string;
    name: string;
    email: string;
  } | null;
  consumerGroups: {
    object: 'consumer.group#preview';
    id: string;
    name: string;
    via: 'personal' | 'default' | 'assigned' | 'sso' | 'picked';
  }[];
  status: 'active' | 'no_access';
  audiences: { object: 'connector.flow.audience'; id: string; name: string }[];
  entrypointIds: string[];
  providers: {
    object: 'connector.flow.entitlement_preview.provider';
    integrationProviderId: string;
    integrationId: string | null;
    status: 'connectable' | 'uncovered';
    personalConnectionAllowed: boolean;
    serviceAccounts: {
      object: 'integration.service_account#preview';
      id: string;
      name: string;
      isDefault: boolean;
    }[];
  }[];
};

export let mapDashboardInstanceConnectorsFlowPreviewEntitlementOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsFlowPreviewEntitlementOutput>(
    [
      'connector_id',
      'draft_revision',
      'draft_has_errors',
      'consumer_profile',
      'consumer_groups',
      'entrypoint_ids',
      [
        'providers',
        0,
        [
          2,
          [
            1,
            [
              'integration_provider_id',
              'integration_id',
              'personal_connection_allowed',
              ['service_accounts', 1, [2, [1, ['is_default']]]]
            ]
          ]
        ]
      ]
    ]
  );

export type DashboardInstanceConnectorsFlowPreviewEntitlementBody = {
  consumerProfileId?: string | undefined;
  consumerGroupIds?: string[] | undefined;
};

export let mapDashboardInstanceConnectorsFlowPreviewEntitlementBody =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsFlowPreviewEntitlementBody>(
    ['consumer_profile_id', 'consumer_group_ids']
  );
