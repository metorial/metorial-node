import { createMapper } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConsumersDeviceEnrollmentTokensListOutput = {
  object: 'list';
  items: {
    object: 'consumer.device_enrollment_token';
    id: string;
    status: 'active' | 'expired' | 'used_up' | 'revoked';
    name: string;
    secret: string | null;
    secretRedacted: string;
    maxUses: number | null;
    useCount: number;
    pendingDeviceCount: number;
    expiresAt: Date | null;
    lastUsedAt: Date | null;
    revokedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  }[];
  pagination: {
    hasMoreBefore: boolean;
    hasMoreAfter: boolean;
    before?: string | undefined;
    after?: string | undefined;
  };
};

export let mapDashboardInstanceConsumersDeviceEnrollmentTokensListOutput =
  /* @__PURE__ */ createMapper<DashboardInstanceConsumersDeviceEnrollmentTokensListOutput>(
    [
      7,
      [
        1,
        [
          'secret_redacted',
          'max_uses',
          'use_count',
          'pending_device_count',
          'expires_at',
          'last_used_at',
          'revoked_at',
          'created_at',
          'updated_at'
        ]
      ]
    ],
    1
  );

export type DashboardInstanceConsumersDeviceEnrollmentTokensListQuery = {
  limit?: number | undefined;
  after?: string | undefined;
  before?: string | undefined;
  cursor?: string | undefined;
  order?: 'asc' | 'desc' | undefined;
} & {
  status?:
    | 'active'
    | 'expired'
    | 'used_up'
    | 'revoked'
    | ('active' | 'expired' | 'used_up' | 'revoked')[]
    | undefined;
};

export let mapDashboardInstanceConsumersDeviceEnrollmentTokensListQuery =
  /* @__PURE__ */ createMapper<DashboardInstanceConsumersDeviceEnrollmentTokensListQuery>(
    0
  );
