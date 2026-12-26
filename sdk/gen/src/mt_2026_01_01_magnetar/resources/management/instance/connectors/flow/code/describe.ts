import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowCodeDescribeOutput = {
  object: 'connector.flow.code_description';
  connectorId: string;
  status: 'ready' | 'failed';
  manifest: Record<string, any> | null;
  error: {
    code: string;
    message: string;
    line: number | null;
    column: number | null;
  } | null;
};

export let mapManagementInstanceConnectorsFlowCodeDescribeOutput =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowCodeDescribeOutput>(
    ['connector_id']
  );

export type ManagementInstanceConnectorsFlowCodeDescribeBody = {
  source: string;
};

export let mapManagementInstanceConnectorsFlowCodeDescribeBody =
  /* @__PURE__ */ createMapper<ManagementInstanceConnectorsFlowCodeDescribeBody>(
    0
  );
