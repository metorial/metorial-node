import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayProviderHealthGetOutput = {
  object: 'ai_gateway.provider_health';
  from: Date;
  to: Date;
  interval: '1h' | '6h' | '1d';
  total: {
    attempts: number;
    succeeded: number;
    providerErrors: number;
    providerErrorRate: number | null;
    providerErrorKinds: {
      timedOut: number;
      overloaded: number;
      unreachable: number;
      brokeOff: number;
      other: number;
    };
    rateLimited: number;
    setupErrors: number;
    unusableAnswers: number;
    requestErrors: number;
    gatewayErrors: number;
    unclassifiedErrors: number;
    cancelled: number;
    stoppedWaiting: number;
    affectedRequests: { rescued: number; failed: number; stopped: number };
    timeToFirstTokenMs: { p50: number | null; p95: number | null };
  };
  providerConnections: {
    providerConnectionId: string;
    provider: string;
    attempts: number;
    succeeded: number;
    providerErrors: number;
    providerErrorRate: number | null;
    providerErrorKinds: {
      timedOut: number;
      overloaded: number;
      unreachable: number;
      brokeOff: number;
      other: number;
    };
    rateLimited: number;
    setupErrors: number;
    unusableAnswers: number;
    requestErrors: number;
    gatewayErrors: number;
    unclassifiedErrors: number;
    cancelled: number;
    stoppedWaiting: number;
    affectedRequests: { rescued: number; failed: number; stopped: number };
    timeToFirstTokenMs: { p50: number | null; p95: number | null };
  }[];
  models: {
    providerConnectionId: string;
    model: { id: string; slug: string; name: string } | null;
    attempts: number;
    succeeded: number;
    providerErrors: number;
    providerErrorRate: number | null;
    providerErrorKinds: {
      timedOut: number;
      overloaded: number;
      unreachable: number;
      brokeOff: number;
      other: number;
    };
    rateLimited: number;
    setupErrors: number;
    unusableAnswers: number;
    requestErrors: number;
    gatewayErrors: number;
    unclassifiedErrors: number;
    cancelled: number;
    stoppedWaiting: number;
    affectedRequests: { rescued: number; failed: number; stopped: number };
    timeToFirstTokenMs: { p50: number | null; p95: number | null };
  }[];
  buckets: {
    start: Date;
    attempts: number;
    succeeded: number;
    providerErrors: number;
    providerErrorRate: number | null;
    providerErrorKinds: {
      timedOut: number;
      overloaded: number;
      unreachable: number;
      brokeOff: number;
      other: number;
    };
    rateLimited: number;
    setupErrors: number;
    unusableAnswers: number;
    requestErrors: number;
    gatewayErrors: number;
    unclassifiedErrors: number;
    cancelled: number;
    stoppedWaiting: number;
    affectedRequests: { rescued: number; failed: number; stopped: number };
    timeToFirstTokenMs: { p50: number | null; p95: number | null };
  }[];
  updatedAt: Date | null;
};

export let mapManagementInstanceAiGatewayProviderHealthGetOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderHealthGetOutput>(
    [
      ['from', 0, 4],
      ['to', 0, 4],
      [
        'total',
        0,
        [
          1,
          [
            'provider_errors',
            'provider_error_rate',
            ['provider_error_kinds', 1, [1, ['timed_out', 'broke_off']]],
            'rate_limited',
            'setup_errors',
            'unusable_answers',
            'request_errors',
            'gateway_errors',
            'unclassified_errors',
            'stopped_waiting',
            'affected_requests',
            'time_to_first_token_ms'
          ]
        ]
      ],
      [
        'provider_connections',
        1,
        [
          2,
          [
            1,
            [
              'provider_connection_id',
              'provider_errors',
              'provider_error_rate',
              ['provider_error_kinds', 1, [1, ['timed_out', 'broke_off']]],
              'rate_limited',
              'setup_errors',
              'unusable_answers',
              'request_errors',
              'gateway_errors',
              'unclassified_errors',
              'stopped_waiting',
              'affected_requests',
              'time_to_first_token_ms'
            ]
          ]
        ]
      ],
      [
        'models',
        0,
        [
          2,
          [
            1,
            [
              'provider_connection_id',
              'provider_errors',
              'provider_error_rate',
              ['provider_error_kinds', 1, [1, ['timed_out', 'broke_off']]],
              'rate_limited',
              'setup_errors',
              'unusable_answers',
              'request_errors',
              'gateway_errors',
              'unclassified_errors',
              'stopped_waiting',
              'affected_requests',
              'time_to_first_token_ms'
            ]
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
              ['start', 0, 4],
              'provider_errors',
              'provider_error_rate',
              ['provider_error_kinds', 1, [1, ['timed_out', 'broke_off']]],
              'rate_limited',
              'setup_errors',
              'unusable_answers',
              'request_errors',
              'gateway_errors',
              'unclassified_errors',
              'stopped_waiting',
              'affected_requests',
              'time_to_first_token_ms'
            ]
          ]
        ]
      ],
      'updated_at'
    ],
    1
  );

export type ManagementInstanceAiGatewayProviderHealthGetQuery = {
  from: Date;
  to: Date;
  interval?: '1h' | '6h' | '1d' | undefined;
  providerConnectionId?: string | string[] | undefined;
};

export let mapManagementInstanceAiGatewayProviderHealthGetQuery =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayProviderHealthGetQuery>([
    ['from', 0, 4],
    ['to', 0, 4],
    'provider_connection_id'
  ]);
