import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ConsumerDevicesClientsUpdateOutput = {
  object: 'consumer.device';
  id: string;
  status: 'active' | 'signed_out' | 'revoked' | 'pending';
  consumerProfileId: string | null;
  assignedConsumerProfileId: string | null;
  assignedConsumerProfile: { id: string; name: string; email: string } | null;
  enrollmentTokenId: string | null;
  enrollmentToken: { id: string; name: string } | null;
  name: string;
  os: string;
  arch: string;
  appVersion: string;
  clients: {
    object: 'consumer.device.client';
    key: string;
    name: string;
    detected: boolean;
    installable: boolean;
    supportsSkills: boolean;
    enabled: boolean;
    excludedMagicMcpServerIds: string[];
    excludedSkillIds: string[];
  }[];
  detections: {
    object: 'consumer.device.detection';
    id: string;
    toolKey: string;
    toolName: string;
    state: 'installed' | 'running';
    confidence: 'high' | 'medium' | 'low';
    signalKinds: (
      'config_dir' | 'app' | 'path' | 'ide_extension' | 'process'
    )[];
    version: string | null;
    stale: boolean;
    firstSeenAt: Date;
    lastSeenAt: Date;
  }[];
  lastSeenAt: Date;
  revokedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export let mapConsumerDevicesClientsUpdateOutput =
  /* @__PURE__ */ mapObject<ConsumerDevicesClientsUpdateOutput>(
    [
      'consumer_profile_id',
      'assigned_consumer_profile_id',
      'assigned_consumer_profile',
      'enrollment_token_id',
      'enrollment_token',
      'app_version',
      [
        'clients',
        0,
        [
          2,
          [
            1,
            [
              'supports_skills',
              'excluded_magic_mcp_server_ids',
              'excluded_skill_ids'
            ]
          ]
        ]
      ],
      [
        'detections',
        0,
        [
          2,
          [
            1,
            [
              'tool_key',
              'tool_name',
              'signal_kinds',
              'first_seen_at',
              'last_seen_at'
            ]
          ]
        ]
      ],
      'last_seen_at',
      'revoked_at',
      'created_at',
      'updated_at'
    ],
    1
  );

export type ConsumerDevicesClientsUpdateBody = {
  enabled?: boolean | undefined;
  excludedMagicMcpServerIds?: string[] | undefined;
  excludedSkillIds?: string[] | undefined;
};

export let mapConsumerDevicesClientsUpdateBody =
  /* @__PURE__ */ mapObject<ConsumerDevicesClientsUpdateBody>([
    'excluded_magic_mcp_server_ids',
    'excluded_skill_ids'
  ]);
