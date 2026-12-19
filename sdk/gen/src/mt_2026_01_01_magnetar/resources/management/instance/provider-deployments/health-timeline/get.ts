import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceProviderDeploymentsHealthTimelineGetOutput = {
  object: 'provider.deployment.health_timeline';
  providerDeploymentId: string;
  from: Date;
  to: Date;
  resolutionMinutes: number;
  versions: {
    providerVersionId: string;
    name: string;
    isCurrent: boolean;
    availability: number | null;
    latestCheck: {
      status: 'healthy' | 'degraded' | 'unhealthy' | 'unsupported';
      message: string | null;
      error: { code: string; message: string; hint: string | null } | null;
      durationMs: number;
      checkedAt: Date;
    } | null;
    buckets: {
      bucketStart: Date;
      status: 'healthy' | 'degraded' | 'unhealthy' | 'unsupported';
      healthyCount: number;
      degradedCount: number;
      unhealthyCount: number;
    }[];
  }[];
};

export let mapManagementInstanceProviderDeploymentsHealthTimelineGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsHealthTimelineGetOutput>(
    [
      'provider_deployment_id',
      ['from', 0, 4],
      ['to', 0, 4],
      'resolution_minutes',
      [
        'versions',
        0,
        [
          2,
          [
            1,
            [
              'provider_version_id',
              'is_current',
              ['latest_check', 1, [1, ['duration_ms', 'checked_at']]],
              [
                'buckets',
                0,
                [
                  2,
                  [
                    1,
                    [
                      ['bucket_start', 1, 4],
                      'healthy_count',
                      'degraded_count',
                      'unhealthy_count'
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    1
  );

export type ManagementInstanceProviderDeploymentsHealthTimelineGetQuery = {
  from?: Date | undefined;
  to?: Date | undefined;
};

export let mapManagementInstanceProviderDeploymentsHealthTimelineGetQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceProviderDeploymentsHealthTimelineGetQuery>(
    [
      ['from', 0, 4],
      ['to', 0, 4]
    ]
  );
