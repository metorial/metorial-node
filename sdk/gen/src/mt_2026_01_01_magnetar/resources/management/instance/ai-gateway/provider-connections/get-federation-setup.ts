import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayProviderConnectionsGetFederationSetupOutput =
  {
    object: 'ai_gateway.federation_setup';
    connectionId: string | null;
    issuer: string;
    subject: string;
    audiences: { aws: string; azure: string; gcp: string | null };
  };

export let mapManagementInstanceAiGatewayProviderConnectionsGetFederationSetupOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderConnectionsGetFederationSetupOutput>(
    ['connection_id']
  );

export type ManagementInstanceAiGatewayProviderConnectionsGetFederationSetupQuery =
  { workloadIdentityProvider?: string | undefined };

export let mapManagementInstanceAiGatewayProviderConnectionsGetFederationSetupQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderConnectionsGetFederationSetupQuery>(
    ['workload_identity_provider']
  );
