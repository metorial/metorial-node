import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceAiGatewayExportsCreateDownloadLinkOutput = {
  object: 'file.file_link';
  id: string;
  fileId: string;
  url: string;
  createdAt: Date;
  expiresAt: Date | null;
};

export let mapManagementInstanceAiGatewayExportsCreateDownloadLinkOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceAiGatewayExportsCreateDownloadLinkOutput>(
    ['file_id', 'created_at', 'expires_at'],
    1
  );
