import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayTokensRestoreOutput = {
  object: 'ai_gateway.token';
  id: string;
  name: string;
  prefix: string;
  secretRedacted: string;
  secret: string | null;
  consumer: {
    object: 'consumer#preview';
    id: string;
    name: string;
    email: string;
  } | null;
  metadata: Record<string, string>;
  lastUsedAt: Date | null;
  lastUsedUserAgent: string | null;
  expiresAt: Date | null;
  suspendedAt: Date | null;
  suspensionReason: 'consumer_lost_access' | 'restore_required' | null;
  revokedAt: Date | null;
  createdAt: Date;
};

export let mapManagementInstanceAiGatewayTokensRestoreOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayTokensRestoreOutput>(
    [
      'secret_redacted',
      'last_used_at',
      'last_used_user_agent',
      'expires_at',
      'suspended_at',
      'suspension_reason',
      'revoked_at',
      'created_at'
    ],
    1
  );
