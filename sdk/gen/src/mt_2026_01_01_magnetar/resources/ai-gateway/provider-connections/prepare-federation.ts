import { mapObject } from '@metorial/util-resource-mapper/compact';

export type AiGatewayProviderConnectionsPrepareFederationOutput = {
  object: 'ai_gateway.federation_setup';
  connectionId: string | null;
  issuer: string;
  subject: string;
  audiences: { aws: string; azure: string; gcp: string | null };
};

export let mapAiGatewayProviderConnectionsPrepareFederationOutput =
  /* @__PURE__ */ mapObject<AiGatewayProviderConnectionsPrepareFederationOutput>(
    ['connection_id']
  );

export type AiGatewayProviderConnectionsPrepareFederationBody = {
  workloadIdentityProvider?: string | undefined;
};

export let mapAiGatewayProviderConnectionsPrepareFederationBody =
  /* @__PURE__ */ mapObject<AiGatewayProviderConnectionsPrepareFederationBody>([
    'workload_identity_provider'
  ]);
