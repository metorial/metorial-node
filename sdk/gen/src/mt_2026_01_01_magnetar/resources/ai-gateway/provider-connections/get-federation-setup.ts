import { mapObject } from '@metorial/util-resource-mapper/compact';

export type AiGatewayProviderConnectionsGetFederationSetupOutput = {
  object: 'ai_gateway.federation_setup';
  connectionId: string | null;
  issuer: string;
  subject: string;
  audiences: { aws: string; azure: string; gcp: string | null };
};

export let mapAiGatewayProviderConnectionsGetFederationSetupOutput =
  /* @__PURE__ */ mapObject<AiGatewayProviderConnectionsGetFederationSetupOutput>(
    ['connection_id']
  );

export type AiGatewayProviderConnectionsGetFederationSetupQuery = {
  workloadIdentityProvider?: string | undefined;
};

export let mapAiGatewayProviderConnectionsGetFederationSetupQuery =
  /* @__PURE__ */ mapObject<AiGatewayProviderConnectionsGetFederationSetupQuery>(
    ['workload_identity_provider']
  );
