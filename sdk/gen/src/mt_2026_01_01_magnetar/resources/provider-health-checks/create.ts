import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ProviderHealthChecksCreateOutput = {
  object: 'provider.health_check';
  id: string;
  type: 'connection' | 'provider';
  trigger: 'tool' | 'api' | 'scheduled';
  status: 'healthy' | 'degraded' | 'unhealthy' | 'unsupported';
  method:
    | 'health_check'
    | 'public_check'
    | 'profile'
    | 'identify'
    | 'tools_list'
    | 'reachability'
    | null;
  verified: 'credentials' | 'reachability' | 'runtime' | null;
  message: string | null;
  error: { code: string; message: string; hint: string | null } | null;
  toolCount: number | null;
  durationMs: number;
  providerId: string;
  providerDeploymentId: string;
  providerConfigId: string | null;
  providerAuthConfigId: string | null;
  createdAt: Date;
};

export let mapProviderHealthChecksCreateOutput =
  /* @__PURE__ */ mapObject<ProviderHealthChecksCreateOutput>(
    [
      'tool_count',
      'duration_ms',
      'provider_id',
      'provider_deployment_id',
      'provider_config_id',
      'provider_auth_config_id',
      'created_at'
    ],
    1
  );

export type ProviderHealthChecksCreateBody = {
  providerDeploymentId: string;
  providerConfigId?: string | undefined;
  providerAuthConfigId?: string | undefined;
};

export let mapProviderHealthChecksCreateBody =
  /* @__PURE__ */ mapObject<ProviderHealthChecksCreateBody>([
    'provider_deployment_id',
    'provider_config_id',
    'provider_auth_config_id'
  ]);
