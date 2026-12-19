import { mapObject } from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceAiGatewayExportsCreateDownloadLinkOutput = {
  object: 'file.file_link';
  id: string;
  fileId: string;
  url: string;
  createdAt: Date;
  expiresAt: Date | null;
};

export let mapDashboardInstanceAiGatewayExportsCreateDownloadLinkOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceAiGatewayExportsCreateDownloadLinkOutput>(
    ['file_id', 'created_at', 'expires_at'],
    1
  );
