import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConsumersDevicesAssignBody,
  mapDashboardInstanceConsumersDevicesAssignOutput,
  mapDashboardInstanceConsumersDevicesGetOutput,
  mapDashboardInstanceConsumersDevicesListOutput,
  mapDashboardInstanceConsumersDevicesListQuery,
  mapDashboardInstanceConsumersDevicesRevokeOutput,
  mapDashboardInstanceConsumersDevicesUnassignOutput,
  type DashboardInstanceConsumersDevicesAssignBody,
  type DashboardInstanceConsumersDevicesAssignOutput,
  type DashboardInstanceConsumersDevicesGetOutput,
  type DashboardInstanceConsumersDevicesListOutput,
  type DashboardInstanceConsumersDevicesListQuery,
  type DashboardInstanceConsumersDevicesRevokeOutput,
  type DashboardInstanceConsumersDevicesUnassignOutput
} from '../resources';

/**
 * @name Consumer Devices controller
 * @description A consumer device is a Metorial Desktop installation a consumer has enrolled, or one an enrollment token installed that waits as `pending` for a person to sign in. Revoking a device signs it out and removes its access.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConsumersDevicesEndpoint {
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
   * @name List consumer devices
   * @description Returns a paginated list of consumer devices.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceConsumersDevicesListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDevicesListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceConsumersDevicesListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDevicesListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-devices`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConsumersDevicesListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConsumersDevicesListOutput
    );
  }

  /**
   * @name Get consumer device
   * @description Retrieves a consumer device.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDevicesGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    consumerDeviceId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDevicesGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-devices/${encodeURIComponent(consumerDeviceId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConsumersDevicesGetOutput
    );
  }

  /**
   * @name Assign consumer device
   * @description Assigns a `pending` device to a consumer profile. The device stays `pending` until a person signs in on it; only the assigned person can then take it over. Returns 412 for a device that is not `pending`.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceId` - string
   * @param `body` - DashboardInstanceConsumersDevicesAssignBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDevicesAssignOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  assign(
    instanceId: string,
    consumerDeviceId: string,
    body: DashboardInstanceConsumersDevicesAssignBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDevicesAssignOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-devices/${encodeURIComponent(consumerDeviceId)}/assign`;

    let request = {
      path,
      body: mapDashboardInstanceConsumersDevicesAssignBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDevicesAssignOutput
    );
  }

  /**
   * @name Unassign consumer device
   * @description Clears the person a `pending` device was assigned to, so anyone who signs in on it takes it over. Returns 412 for a device that is not `pending`.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDevicesUnassignOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  unassign(
    instanceId: string,
    consumerDeviceId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDevicesUnassignOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-devices/${encodeURIComponent(consumerDeviceId)}/unassign`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDevicesUnassignOutput
    );
  }

  /**
   * @name Revoke consumer device
   * @description Signs the device out and revokes its integration tokens. The app removes what it installed the next time it reaches Metorial.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDevicesRevokeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revoke(
    instanceId: string,
    consumerDeviceId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDevicesRevokeOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-devices/${encodeURIComponent(consumerDeviceId)}/revoke`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDevicesRevokeOutput
    );
  }
}
