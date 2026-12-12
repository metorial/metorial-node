import { mapObject } from '@metorial/util-resource-mapper/compact';

export type AiGatewayExportsCreateDownloadLinkOutput = {
  object: 'file.file_link';
  id: string;
  fileId: string;
  url: string;
  createdAt: Date;
  expiresAt: Date | null;
};

export let mapAiGatewayExportsCreateDownloadLinkOutput =
  /* @__PURE__ */ mapObject<AiGatewayExportsCreateDownloadLinkOutput>(
    ['file_id', 'created_at', 'expires_at'],
    1
  );
