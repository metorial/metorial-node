import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsLatencyGetOutput = {
  object: 'provider.deployment.latency';
  providerDeploymentId: string;
  providerVersionId: string | null;
  from: Date;
  to: Date;
  resolutionMinutes: number;
  summary: {
    callCount: number;
    errorCount: number;
    timeoutCount: number;
    errorRate: number | null;
    averageMs: number | null;
    p50Ms: number | null;
    p95Ms: number | null;
    p99Ms: number | null;
  };
  buckets: {
    bucketStart: Date;
    callCount: number;
    errorCount: number;
    timeoutCount: number;
    errorRate: number | null;
    averageMs: number | null;
    p50Ms: number | null;
    p95Ms: number | null;
    p99Ms: number | null;
  }[];
  tools: {
    toolKey: string;
    callCount: number;
    errorCount: number;
    timeoutCount: number;
    errorRate: number | null;
    averageMs: number | null;
    p50Ms: number | null;
    p95Ms: number | null;
    p99Ms: number | null;
  }[];
};

export let mapManagementInstanceProviderDeploymentsLatencyGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsLatencyGetOutput>(
    [
      'provider_deployment_id',
      'provider_version_id',
      ['from', 0, 4],
      ['to', 0, 4],
      'resolution_minutes',
      [
        'summary',
        0,
        [
          1,
          [
            'call_count',
            'error_count',
            'timeout_count',
            'error_rate',
            'average_ms',
            ['p50_ms', 'p50Ms'],
            ['p95_ms', 'p95Ms'],
            ['p99_ms', 'p99Ms']
          ]
        ]
      ],
      [
        'buckets',
        0,
        [
          2,
          [
            1,
            [
              ['bucket_start', 1, 4],
              'call_count',
              'error_count',
              'timeout_count',
              'error_rate',
              'average_ms',
              ['p50_ms', 'p50Ms'],
              ['p95_ms', 'p95Ms'],
              ['p99_ms', 'p99Ms']
            ]
          ]
        ]
      ],
      [
        'tools',
        0,
        [
          2,
          [
            1,
            [
              'tool_key',
              'call_count',
              'error_count',
              'timeout_count',
              'error_rate',
              'average_ms',
              ['p50_ms', 'p50Ms'],
              ['p95_ms', 'p95Ms'],
              ['p99_ms', 'p99Ms']
            ]
          ]
        ]
      ]
    ]
  );

export type ManagementInstanceProviderDeploymentsLatencyGetQuery = {
  from?: Date | undefined;
  to?: Date | undefined;
  providerVersionId?: string | undefined;
};

export let mapManagementInstanceProviderDeploymentsLatencyGetQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsLatencyGetQuery>(
    [['from', 0, 4], ['to', 0, 4], 'provider_version_id']
  );
