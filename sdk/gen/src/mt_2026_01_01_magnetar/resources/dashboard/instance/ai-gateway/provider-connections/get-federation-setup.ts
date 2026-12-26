import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceAiGatewayProviderConnectionsGetFederationSetupOutput =
  {
    object: 'ai_gateway.federation_setup';
    connectionId: string | null;
    issuer: string;
    subject: string;
    audiences: { aws: string; azure: string; gcp: string | null };
  };

export let mapDashboardInstanceAiGatewayProviderConnectionsGetFederationSetupOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewayProviderConnectionsGetFederationSetupOutput>(
    ['connection_id']
  );

export type DashboardInstanceAiGatewayProviderConnectionsGetFederationSetupQuery =
  { workloadIdentityProvider?: string | undefined };

export let mapDashboardInstanceAiGatewayProviderConnectionsGetFederationSetupQuery =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewayProviderConnectionsGetFederationSetupQuery>(
    ['workload_identity_provider']
  );
