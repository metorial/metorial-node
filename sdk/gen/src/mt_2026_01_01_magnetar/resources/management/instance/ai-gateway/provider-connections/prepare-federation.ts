import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayProviderConnectionsPrepareFederationOutput =
  {
    object: 'ai_gateway.federation_setup';
    connectionId: string | null;
    issuer: string;
    subject: string;
    audiences: { aws: string; azure: string; gcp: string | null };
  };

export let mapManagementInstanceAiGatewayProviderConnectionsPrepareFederationOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderConnectionsPrepareFederationOutput>(
    ['connection_id']
  );

export type ManagementInstanceAiGatewayProviderConnectionsPrepareFederationBody =
  { workloadIdentityProvider?: string | undefined };

export let mapManagementInstanceAiGatewayProviderConnectionsPrepareFederationBody =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderConnectionsPrepareFederationBody>(
    ['workload_identity_provider']
  );
