import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type ConnectorsFlowCodeDescribeOutput = {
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

export let mapConnectorsFlowCodeDescribeOutput =
  /* @__PURE__ */ mapObject<ConnectorsFlowCodeDescribeOutput>(['connector_id']);

export type ConnectorsFlowCodeDescribeBody = { source: string };

export let mapConnectorsFlowCodeDescribeBody =
  /* @__PURE__ */ createMapper<ConnectorsFlowCodeDescribeBody>(0);
