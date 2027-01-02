import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceAiGatewaySignInDeleteOutput,
  mapDashboardInstanceAiGatewaySignInDeleteQuery,
  mapDashboardInstanceAiGatewaySignInGetOutput,
  mapDashboardInstanceAiGatewaySignInResetLinkBody,
  mapDashboardInstanceAiGatewaySignInResetLinkOutput,
  mapDashboardInstanceAiGatewaySignInUpdateBody,
  mapDashboardInstanceAiGatewaySignInUpdateOutput,
  type DashboardInstanceAiGatewaySignInDeleteOutput,
  type DashboardInstanceAiGatewaySignInDeleteQuery,
  type DashboardInstanceAiGatewaySignInGetOutput,
  type DashboardInstanceAiGatewaySignInResetLinkBody,
  type DashboardInstanceAiGatewaySignInResetLinkOutput,
  type DashboardInstanceAiGatewaySignInUpdateBody,
  type DashboardInstanceAiGatewaySignInUpdateOutput
} from '../resources';

/**
 * @name AI gateway employee access controller
 * @description Lets employees sign in to approved apps through a portal’s OIDC connection. The gateway checks portal access and applies each employee’s rules and limits.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceAiGatewaySignInEndpoint {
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
   * @name Get AI gateway sign-in
   * @description Retrieves the portal, access groups and apps configured for employee sign-in. Callers with portal access can also see available OIDC connections.
   *
   * @param `instanceId` - string
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewaySignInGetOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  get(
    instanceId: string,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewaySignInGetOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/sign-in`;

    let request = {
      path,

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceAiGatewaySignInGetOutput
    );
  }

  /**
   * @name Update AI gateway sign-in
   * @description Replaces the employee access settings. The selected portal connection supplies the issuer. The registered apps determine which tokens the gateway accepts.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceAiGatewaySignInUpdateBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewaySignInUpdateOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  update(
    instanceId: string,
    body: DashboardInstanceAiGatewaySignInUpdateBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewaySignInUpdateOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/sign-in`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewaySignInUpdateBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._patch(request).transform(
      mapDashboardInstanceAiGatewaySignInUpdateOutput
    );
  }

  /**
   * @name Reset company sign-in link
   * @description Forgets one consumer’s company account link in this instance. The next sign-in must match the directory and pass portal access checks again. Requires gateway management and sign-in write access.
   *
   * @param `instanceId` - string
   * @param `body` - DashboardInstanceAiGatewaySignInResetLinkBody
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewaySignInResetLinkOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  resetLink(
    instanceId: string,
    body: DashboardInstanceAiGatewaySignInResetLinkBody,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewaySignInResetLinkOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/sign-in/reset-link`;

    let request = {
      path,
      body: mapDashboardInstanceAiGatewaySignInResetLinkBody.transformTo(body),

      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._post(request).transform(
      mapDashboardInstanceAiGatewaySignInResetLinkOutput
    );
  }

  /**
   * @name Delete AI gateway sign-in
   * @description Turns off employee access if the settings have not changed. Apps that use a company account lose access. Gateway tokens keep working.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceAiGatewaySignInDeleteQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceAiGatewaySignInDeleteOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  delete(
    instanceId: string,
    query: DashboardInstanceAiGatewaySignInDeleteQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceAiGatewaySignInDeleteOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/ai-gateway/sign-in`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceAiGatewaySignInDeleteQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._delete(request).transform(
      mapDashboardInstanceAiGatewaySignInDeleteOutput
    );
  }
}
