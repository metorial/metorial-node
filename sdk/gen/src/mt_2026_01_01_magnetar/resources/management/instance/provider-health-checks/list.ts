import { createMapper } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderHealthChecksListOutput = {
  object: 'list';
  items: {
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
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapManagementInstanceProviderHealthChecksListOutput =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderHealthChecksListOutput>(
    [
      7,
      [
        1,
        [
          'tool_count',
          'duration_ms',
          'provider_id',
          'provider_deployment_id',
          'provider_config_id',
          'provider_auth_config_id',
          'created_at'
        ]
      ]
    ],
    1
  );

export type ManagementInstanceProviderHealthChecksListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  providerDeploymentId?: string | string[] | undefined;
  type?: 'connection' | 'provider' | ('connection' | 'provider')[] | undefined;
  status?:
    | 'healthy'
    | 'degraded'
    | 'unhealthy'
    | 'unsupported'
    | ('healthy' | 'degraded' | 'unhealthy' | 'unsupported')[]
    | undefined;
};

export let mapManagementInstanceProviderHealthChecksListQuery =
  /* @__PURE__ */ createMapper<ManagementInstanceProviderHealthChecksListQuery>(
    [3, [[0, [1, ['provider_deployment_id']]]]]
  );
