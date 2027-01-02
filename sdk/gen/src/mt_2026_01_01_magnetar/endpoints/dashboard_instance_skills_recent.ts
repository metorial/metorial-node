import {
  BaseMetorialEndpoint,
  MetorialEndpointManager
} from '@metorial/util-endpoint';

import {
  mapDashboardInstanceSkillsRecentListOutput,
  mapDashboardInstanceSkillsRecentListQuery,
  type DashboardInstanceSkillsRecentListOutput,
  type DashboardInstanceSkillsRecentListQuery
} from '../resources';

/**
 * @name Skills controller
 * @description A skill is a reusable composition of provider and integration capabilities.
 *
 * @see https://metorial.com/api
 * @see https://metorial.com/docs
 */
export class MetorialDashboardInstanceSkillsRecentEndpoint {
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
   * @name List recent skills
   * @description Returns the skills you most recently opened, created, edited or read through MCP, newest first. Requires a member or consumer caller.
   *
   * @param `instanceId` - string
   * @param `query` - DashboardInstanceSkillsRecentListQuery
   * @param `opts` - { headers?: Record<string, string> }
   * @returns DashboardInstanceSkillsRecentListOutput
   * @see https://metorial.com/api
   * @see https://metorial.com/docs
   */
  list(
    instanceId: string,
    query?: DashboardInstanceSkillsRecentListQuery,
    opts?: { headers?: Record<string, string> }
  ): Promise<DashboardInstanceSkillsRecentListOutput> {
    let path = `dashboard/instances/${encodeURIComponent(instanceId)}/skills/recent`;

    let request = {
      path,

      query: query
        ? mapDashboardInstanceSkillsRecentListQuery.transformTo(query)
        : undefined,
      ...(opts?.headers ? { headers: opts.headers } : {})
    } as any;

    return this._get(request).transform(
      mapDashboardInstanceSkillsRecentListOutput
    );
  }
}
