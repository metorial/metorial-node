import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput = {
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
};

export let mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput>(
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
    ],
    1
  );

export type DashboardInstanceConsumersDeviceEnrollmentTokensCreateBody = {
  name: string;
  expiresAt?: Date | null | undefined;
  maxUses?: number | null | undefined;
};

export let mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateBody =
  /* @__PURE__ */ mapObject<DashboardInstanceConsumersDeviceEnrollmentTokensCreateBody>(
    ['expires_at', 'max_uses'],
    1
  );
