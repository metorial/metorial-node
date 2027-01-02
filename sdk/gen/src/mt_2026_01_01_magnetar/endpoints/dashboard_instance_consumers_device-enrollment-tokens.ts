import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateBody,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensGetOutput,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensListOutput,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensListQuery,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensRevokeDevicesOutput,
  mapDashboardInstanceConsumersDeviceEnrollmentTokensRevokeOutput,
  type DashboardInstanceConsumersDeviceEnrollmentTokensCreateBody,
  type DashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput,
  type DashboardInstanceConsumersDeviceEnrollmentTokensGetOutput,
  type DashboardInstanceConsumersDeviceEnrollmentTokensListOutput,
  type DashboardInstanceConsumersDeviceEnrollmentTokensListQuery,
  type DashboardInstanceConsumersDeviceEnrollmentTokensRevokeDevicesOutput,
  type DashboardInstanceConsumersDeviceEnrollmentTokensRevokeOutput
} from '../resources';

/**
 * @name Consumer Device Enrollment Tokens controller
 * @description A consumer device enrollment token is a secret your device management tool uses to install Metorial Desktop without anyone signing in. Each device it installs stays `pending` until a person signs in on it.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceConsumersDeviceEnrollmentTokensEndpoint {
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
   * @name List consumer device enrollment tokens
   * @description Returns a paginated list of consumer device enrollment tokens.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceConsumersDeviceEnrollmentTokensListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDeviceEnrollmentTokensListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceConsumersDeviceEnrollmentTokensListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDeviceEnrollmentTokensListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-device-enrollment-tokens`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceConsumersDeviceEnrollmentTokensListQuery.transformTo(
            query
          )
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConsumersDeviceEnrollmentTokensListOutput
    );
  }

  /**
   * @name Get consumer device enrollment token
   * @description Retrieves a consumer device enrollment token. The token itself is not included.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceEnrollmentTokenId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDeviceEnrollmentTokensGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    consumerDeviceEnrollmentTokenId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDeviceEnrollmentTokensGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-device-enrollment-tokens/${encodeURIComponent(consumerDeviceEnrollmentTokenId)}`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceConsumersDeviceEnrollmentTokensGetOutput
    );
  }

  /**
   * @name Create consumer device enrollment token
   * @description Creates a consumer device enrollment token. The response is the only one that contains the token itself. An instance can have at most 20 active tokens.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceConsumersDeviceEnrollmentTokensCreateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  create(
    instanceId: string,
    body: DashboardInstanceConsumersDeviceEnrollmentTokensCreateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-device-enrollment-tokens`;

    let request = {
      path,
      body: mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateBody.transformTo(
        body
      ),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDeviceEnrollmentTokensCreateOutput
    );
  }

  /**
   * @name Revoke consumer device enrollment token
   * @description Revokes a consumer device enrollment token, so it enrolls no more devices. Devices it already enrolled keep working. This cannot be undone.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceEnrollmentTokenId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDeviceEnrollmentTokensRevokeOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revoke(
    instanceId: string,
    consumerDeviceEnrollmentTokenId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDeviceEnrollmentTokensRevokeOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-device-enrollment-tokens/${encodeURIComponent(consumerDeviceEnrollmentTokenId)}/revoke`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDeviceEnrollmentTokensRevokeOutput
    );
  }

  /**
   * @name Revoke consumer device enrollment token devices
   * @description Queues revocation of the devices pending on this token when the request is made. Devices enrolled later or signed in before revocation are unaffected. The token stays as it is.
   *
   * @param `instanceId` - string
   * @param `consumerDeviceEnrollmentTokenId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceConsumersDeviceEnrollmentTokensRevokeDevicesOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  revokeDevices(
    instanceId: string,
    consumerDeviceEnrollmentTokenId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceConsumersDeviceEnrollmentTokensRevokeDevicesOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/consumer-device-enrollment-tokens/${encodeURIComponent(consumerDeviceEnrollmentTokenId)}/revoke-devices`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceConsumersDeviceEnrollmentTokensRevokeDevicesOutput
    );
  }
}
