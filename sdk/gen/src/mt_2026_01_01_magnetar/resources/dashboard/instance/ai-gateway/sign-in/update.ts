import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceAiGatewaySignInUpdateOutput = {
  object: 'ai_gateway.sign_in';
  enabled: boolean;
  issuer: string | null;
  audiences: string[];
  employeeAccess: {
    portalId: string;
    connectionId: string;
    groupIds: string[];
    apps: {
      kind: 'claude-code' | 'claude-desktop' | 'codex';
      clientId: string;
      audience: string | null;
      scope: string | null;
      model: string | null;
    }[];
  } | null;
  connections: {
    portalId: string;
    portalName: string;
    connectionId: string;
    name: string;
    issuer: string;
    authorizationEndpoint: string;
    tokenEndpoint: string;
  }[];
  inferenceUrl: string | null;
  updatedAt: Date | null;
};

export let mapDashboardInstanceAiGatewaySignInUpdateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewaySignInUpdateOutput>(
    [
      [
        'employee_access',
        1,
        [
          1,
          [
            'portal_id',
            'connection_id',
            'group_ids',
            ['apps', 0, [2, [1, ['client_id']]]]
          ]
        ]
      ],
      [
        'connections',
        0,
        [
          2,
          [
            1,
            [
              'portal_id',
              'portal_name',
              'connection_id',
              'authorization_endpoint',
              'token_endpoint'
            ]
          ]
        ]
      ],
      'inference_url',
      'updated_at'
    ],
    1
  );

export type DashboardInstanceAiGatewaySignInUpdateBody = {
  expectedUpdatedAt: Date | null;
  employeeAccess: {
    portalId: string;
    connectionId: string;
    groupIds: string[];
    apps: {
      kind: 'claude-code' | 'claude-desktop' | 'codex';
      clientId: string;
      audience?: string | undefined;
      scope?: string | undefined;
      model?: string | undefined;
    }[];
  };
};

export let mapDashboardInstanceAiGatewaySignInUpdateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewaySignInUpdateBody>(
    [
      'expected_updated_at',
      [
        'employee_access',
        1,
        [
          1,
          [
            'portal_id',
            'connection_id',
            'group_ids',
            ['apps', 0, [2, [1, ['client_id']]]]
          ]
        ]
      ]
    ],
    1
  );
