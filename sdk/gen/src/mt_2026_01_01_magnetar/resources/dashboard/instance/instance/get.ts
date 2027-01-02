import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceInstanceGetOutput = {
  object: 'organization.instance';
  id: string;
  status: 'active' | 'pending_deletion' | 'deleted';
  slug: string;
  name: string;
  organizationId: string;
  sandboxId: string | null;
  type: 'development' | 'production';
  createdAt: Date;
  updatedAt: Date;
  project: {
    object: 'organization.project';
    id: string;
    status: 'active' | 'pending_deletion' | 'deleted';
    slug: string;
    name: string;
    assistantEnabled: boolean;
    allowAuthConfigImport: boolean;
    organizationId: string;
    createdAt: Date;
    updatedAt: Date;
  };
};

export let mapDashboardInstanceInstanceGetOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceInstanceGetOutput>(
    [
      'organization_id',
      'sandbox_id',
      'created_at',
      'updated_at',
      [
        'project',
        0,
        [
          1,
          [
            'assistant_enabled',
            'allow_auth_config_import',
            'organization_id',
            'created_at',
            'updated_at'
          ]
        ]
      ]
    ],
    1
  );
