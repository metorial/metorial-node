import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceAiGatewayProviderConnectionsPrepareFederationOutput =
  {
    object: 'ai_gateway.federation_setup';
    connectionId: string | null;
    issuer: string;
    subject: string;
    audiences: { aws: string; azure: string; gcp: string | null };
  };

export let mapDashboardInstanceAiGatewayProviderConnectionsPrepareFederationOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewayProviderConnectionsPrepareFederationOutput>(
    ['connection_id']
  );

export type DashboardInstanceAiGatewayProviderConnectionsPrepareFederationBody =
  { workloadIdentityProvider?: string | undefined };

export let mapDashboardInstanceAiGatewayProviderConnectionsPrepareFederationBody =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewayProviderConnectionsPrepareFederationBody>(
    ['workload_identity_provider']
  );
