import {
  createMapper,
  mapObject
} from '@metorial/util-resource-mapper/compact';

export type DashboardInstanceConnectorsFlowCodeDescribeOutput = {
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

export let mapDashboardInstanceConnectorsFlowCodeDescribeOutput =
  /* @__PURE__ */ mapObject<DashboardInstanceConnectorsFlowCodeDescribeOutput>([
    'connector_id'
  ]);

export type DashboardInstanceConnectorsFlowCodeDescribeBody = {
  source: string;
};

export let mapDashboardInstanceConnectorsFlowCodeDescribeBody =
  /* @__PURE__ */ createMapper<DashboardInstanceConnectorsFlowCodeDescribeBody>(
    0
  );
