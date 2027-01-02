import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProvidersAuthMethodsGetOutput = {
  object: 'provider.capabilities.auth_method';
  id: string;
  type: 'oauth' | 'token' | 'custom';
  key: string;
  name: string;
  description: string | null;
  capabilities: Record<string, any>;
  inputSchema: { type: 'json_schema'; schema: Record<string, any> } | null;
  outputSchema: { type: 'json_schema'; schema: Record<string, any> } | null;
  credentialsSchema: {
    type: 'json_schema';
    schema: Record<string, any>;
  } | null;
  inputInheritance: {
    id: string;
    sources: {
      from: 'credentials' | 'config';
      fields: Record<string, string>;
      requiredSourceFields: string[];
    }[];
  }[];
  scopes:
    | {
        object: 'provider.capabilities.auth_method.scope';
        id: string;
        scope: string;
        name: string;
        description: string | null;
      }[]
    | null;
  adapters: string[] | null;
  providerId: string;
  providerSpecificationId: string;
  createdAt: Date;
  updatedAt: Date;
};

export let mapManagementInstanceProvidersAuthMethodsGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProvidersAuthMethodsGetOutput>(
    [
      'input_schema',
      'output_schema',
      'credentials_schema',
      [
        'input_inheritance',
        1,
        [2, [1, [['sources', 0, [2, [1, ['required_source_fields']]]]]]]
      ],
      'provider_id',
      'provider_specification_id',
      'created_at',
      'updated_at'
    ],
    1
  );
