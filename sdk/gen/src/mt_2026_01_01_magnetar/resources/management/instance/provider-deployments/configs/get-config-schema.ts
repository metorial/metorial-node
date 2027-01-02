import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsConfigsGetConfigSchemaOutput =
  {
    object: 'provider.capabilities.config.schema';
    schema: { type: 'json_schema'; schema: Record<string, any> } | null;
    inheritance: {
      id: string;
      sources: {
        from: 'credentials' | 'config';
        fields: Record<string, string>;
        requiredSourceFields: string[];
      }[];
    }[];
    visibility: 'plain' | 'encrypted';
    specificationId: string;
    providerId: string;
    createdAt: Date;
    updatedAt: Date;
  };

export let mapManagementInstanceProviderDeploymentsConfigsGetConfigSchemaOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsConfigsGetConfigSchemaOutput>(
    [
      [
        'inheritance',
        0,
        [2, [1, [['sources', 0, [2, [1, ['required_source_fields']]]]]]]
      ],
      'specification_id',
      'provider_id',
      'created_at',
      'updated_at'
    ],
    1
  );

export type ManagementInstanceProviderDeploymentsConfigsGetConfigSchemaQuery = {
  providerId?: string | undefined;
  providerConfigId?: string | undefined;
  providerVersionId?: string | undefined;
  providerDeploymentId?: string | undefined;
};

export let mapManagementInstanceProviderDeploymentsConfigsGetConfigSchemaQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsConfigsGetConfigSchemaQuery>(
    [
      'provider_id',
      'provider_config_id',
      'provider_version_id',
      'provider_deployment_id'
    ]
  );
