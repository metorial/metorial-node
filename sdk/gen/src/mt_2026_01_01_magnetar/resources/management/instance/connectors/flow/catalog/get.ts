import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowCatalogGetOutput = {
  object: 'connector.flow.catalog';
  connectorId: string;
  integrationProviders: {
    object: 'connector.flow.catalog.integration_provider';
    integrationProviderId: string;
    integrationId: string;
    integrationName: string;
    name: string;
    status: 'active' | 'archived';
    tools: {
      object: 'connector.flow.catalog.tool';
      key: string;
      exposedName: string;
      kind: 'tool' | 'prompt' | 'resource_template';
      name: string | null;
      description: string | null;
      categories: string[];
      annotations: {
        readOnly: boolean | null;
        destructive: boolean | null;
        idempotent: boolean | null;
        openWorld: boolean | null;
      };
    }[];
  }[];
};

export let mapManagementInstanceConnectorsFlowCatalogGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowCatalogGetOutput>([
    'connector_id',
    [
      'integration_providers',
      1,
      [
        2,
        [
          1,
          [
            'integration_provider_id',
            'integration_id',
            'integration_name',
            [
              'tools',
              0,
              [
                2,
                [
                  1,
                  [
                    'exposed_name',
                    ['annotations', 0, [1, ['read_only', 'open_world']]]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ]);
