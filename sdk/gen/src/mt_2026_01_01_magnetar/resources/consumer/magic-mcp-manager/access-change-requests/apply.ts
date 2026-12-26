import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerMagicMcpManagerAccessChangeRequestsApplyOutput = {
  object: 'consumer.access_change_request';
  id: string;
  consumerAuthorizationId: string;
  kind:
    | 'tools_update'
    | 'skills_update'
    | 'integration_hide'
    | 'integration_unhide'
    | 'access_remove'
    | 'account_add';
  status: 'pending' | 'applied' | 'rejected' | 'expired' | 'superseded';
  integrationName: string;
  toolMode: 'all' | 'selected' | null;
  enableTools: { key: string; name: string; description: string | null }[];
  disableTools: { key: string; name: string; description: string | null }[];
  skillMode: 'none' | 'all' | 'selected' | null;
  enableSkills: { id: string; name: string; description: string | null }[];
  disableSkills: { id: string; name: string; description: string | null }[];
  requestedFrom: 'app' | 'portal';
  expiresAt: Date;
  decidedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapConsumerMagicMcpManagerAccessChangeRequestsApplyOutput =
  /* @__PURE__ */ mapObject<ConsumerMagicMcpManagerAccessChangeRequestsApplyOutput>(
    [
      'consumer_authorization_id',
      'integration_name',
      'tool_mode',
      'enable_tools',
      'disable_tools',
      'skill_mode',
      'enable_skills',
      'disable_skills',
      'requested_from',
      'expires_at',
      'decided_at',
      'created_at',
      'updated_at'
    ],
    1
  );

export type ConsumerMagicMcpManagerAccessChangeRequestsApplyBody = {
  token: string;
  skipFutureConfirmation?: boolean | undefined;
};

export let mapConsumerMagicMcpManagerAccessChangeRequestsApplyBody =
  /* @__PURE__ */ mapObject<ConsumerMagicMcpManagerAccessChangeRequestsApplyBody>(
    ['skip_future_confirmation']
  );
