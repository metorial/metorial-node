// Checked by `tsc`: each line below `@ts-expect-error` must not compile.
import { defineConfig } from '../src';

defineConfig(m => {
  let portal = m.portal('main', { name: 'Acme' });
  let group = m.consumerGroup('eng', { portalId: portal.id, name: 'Engineering' });

  m.consumerGroup('id', { portalId: 'por_1', name: portal.slug });

  // @ts-expect-error a group isn't a portal
  m.consumerGroup('wrong', { portalId: group.id, name: 'x' });

  // @ts-expect-error there is no such attribute
  m.portal('wrong', { name: 'x', nmae: 'x' });

  let target = { portalId: portal.id, consumerGroupId: group.id };

  m.portalAccess('marketplace_plugin', {
    ...target,
    skillMarketplaceId: 'a',
    skillPluginId: 'b'
  });

  // @ts-expect-error a target is missing
  m.portalAccess('none', { ...target });

  // @ts-expect-error only one target
  m.portalAccess('two', { ...target, connectorId: 'a', skillId: 'b' });

  // @ts-expect-error a connector has no permission
  m.portalAccess('permission', { ...target, connectorId: 'a', permission: 'read' });
});
