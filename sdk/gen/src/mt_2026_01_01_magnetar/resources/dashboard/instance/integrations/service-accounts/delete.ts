import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceIntegrationsServiceAccountsDeleteOutput = {
  object: 'integration.service_account';
  id: string;
  status: 'active' | 'archived';
  name: string;
  description: string | null;
  availability: 'everyone' | 'granted';
  isDefault: boolean;
  integrationId: string;
  integrationInstanceId: string;
  createdByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
};

export let mapDashboardInstanceIntegrationsServiceAccountsDeleteOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceIntegrationsServiceAccountsDeleteOutput>(
    [
      'is_default',
      'integration_id',
      'integration_instance_id',
      'created_by_actor_id',
      'created_at',
      'updated_at',
      'archived_at'
    ],
    1
  );
