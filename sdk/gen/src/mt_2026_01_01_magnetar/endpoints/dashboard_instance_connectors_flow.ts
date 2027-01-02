import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConnectorsFlowGetOutput,
  mapDashboardInstanceConnectorsFlowPreviewEntitlementBody,
  mapDashboardInstanceConnectorsFlowPreviewEntitlementOutput,
  mapDashboardInstanceConnectorsFlowPublishBody,
  mapDashboardInstanceConnectorsFlowPublishOutput,
  mapDashboardInstanceConnectorsFlowResetOutput,
  mapDashboardInstanceConnectorsFlowRollbackBody,
  mapDashboardInstanceConnectorsFlowRollbackOutput,
  type DashboardInstanceConnectorsFlowGetOutput,
  type DashboardInstanceConnectorsFlowPreviewEntitlementBody,
  type DashboardInstanceConnectorsFlowPreviewEntitlementOutput,
  type DashboardInstanceConnectorsFlowPublishBody,
  type DashboardInstanceConnectorsFlowPublishOutput,
  type DashboardInstanceConnectorsFlowResetOutput,
  type DashboardInstanceConnectorsFlowRollbackBody,
  type DashboardInstanceConnectorsFlowRollbackOutput
} from '../resources';

/**
 * @name Connector Flows controller
 * @description A connector flow decides which tools, prompts and resources of a connector’s integrations each audience sees, and which checks run on calls. Every connector has one; while it is basic, consumers get every tool of every integration.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConnectorsFlowEndpoint {
  constructor(private readonly _manager: MetorialEndpointManager<any>) {}

  // thin proxies so method bodies stay unchanged
  private _get(request: any) {
    return this._manager._get(request);
  }
  private _post(request: any) {
    return this._manager._post(request);
  }
  private _put(request: any) {
    return this._manager._put(request);
  }
  private _patch(request: any) {
    return this._manager._patch(request);
  }
  private _delete(request: any) {
    return this._manager._delete(request);
  }

  /**
   * @name Get connector flow
   * @description Retrieves the flow of a connector, including the draft, its problems and the published version. A basic flow returns the generated draft.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConnectorsFlowGetOutput
    );
  }

  /**
   * @name Preview connector flow entitlement
   * @description Shows which providers a consumer, or a member of exactly the given groups, would be asked to connect under the saved draft, with their credential options. Nothing is published or stored.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowPreviewEntitlementBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowPreviewEntitlementOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  previewEntitlement(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowPreviewEntitlementBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowPreviewEntitlementOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/preview-entitlement`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowPreviewEntitlementBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowPreviewEntitlementOutput
    );
  }

  /**
   * @name Publish connector flow
   * @description Publishes the draft as a new version through a `publish` commit. The version then serves new connections, and integration providers the flow does not use stop being exposed. A draft with code blocks returns a `pending` commit while its code builds; poll the version until it is `ready` or `failed`. Fails with `connector_flow_has_problems` while the draft has errors, with `breaking_changes_unconfirmed` for unconfirmed breaking changes, and with `audience_adoption_required` when an audience returns with earlier grants.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowPublishBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowPublishOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  publish(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowPublishBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowPublishOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/publish`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowPublishBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowPublishOutput
    );
  }

  /**
   * @name Roll back connector flow
   * @description Makes an earlier version the published one again through a `rollback` commit. The draft is unchanged. Fails when the version never finished publishing or uses integration providers that were archived since, and needs the same confirmations as publishing.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `body` - DashboardInstanceConnectorsFlowRollbackBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowRollbackOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  rollback(
    instanceId: string,
    connectorId: string,
    body: DashboardInstanceConnectorsFlowRollbackBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowRollbackOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/rollback`;

    let request = {
      path,
      body: mapDashboardInstanceConnectorsFlowRollbackBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowRollbackOutput
    );
  }

  /**
   * @name Reset connector flow
   * @description Switches the flow back to basic: consumers get every tool of every integration of the connector again. The draft is discarded; versions and commits are kept.
   *
   * @param `instanceId` - string
   * @param `connectorId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConnectorsFlowResetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  reset(
    instanceId: string,
    connectorId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConnectorsFlowResetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/connectors/${encodeURIComponent(connectorId)}/flow/reset`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConnectorsFlowResetOutput
    );
  }
}
