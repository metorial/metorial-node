import { expect, test } from 'vitest';
import { defineConfig } from '../src';

let synth = (define: Parameters<typeof defineConfig>[0]) =>
  JSON.parse(JSON.stringify(defineConfig(define)));

test('writes the API names and references', () => {
  let config = synth(m => {
    let portal = m.portal('main', { name: 'Acme', sessionExpiryTimeInSeconds: 60 });
    let group = m.consumerGroup('eng', { portalId: portal.id, name: 'Engineering' });

    m.portalAccess('eng_skill', {
      portalId: portal.id,
      consumerGroupId: group.id,
      skillGroupId: 'skg_1',
      permission: 'read'
    });
  });

  expect(config).toEqual({
    version: 1,
    resources: {
      portal: { main: { name: 'Acme', session_expiry_time_in_seconds: 60 } },
      consumer_group: { eng: { portal_id: '${portal.main.id}', name: 'Engineering' } },
      portal_access: {
        eng_skill: {
          portal_id: '${portal.main.id}',
          consumer_group_id: '${consumer_group.eng.id}',
          skill_group_id: 'skg_1',
          permission: 'read'
        }
      }
    }
  });
});

test('plain text stays plain, also next to a reference', () => {
  let config = synth(m => {
    let portal = m.portal('main', { name: 'costs ${5}' });
    m.portal('other', { name: `${portal.slug}-\${x}` });
  });

  expect(config.resources.portal.main.name).toBe('costs $${5}');
  expect(config.resources.portal.other.name).toBe('${portal.main.slug}-$${x}');
});

test('variables, data, imports, backend and dependsOn', () => {
  let config = synth(m => {
    let name = m.variable('name', { default: 'Acme' });
    m.secret('token');
    m.backend('s3', { bucket: 'state' });

    let portal = m.portal('main', { name });
    let found = m.data.portal('old', { slug: 'old' });
    let group = m.consumerGroup(
      'eng',
      { portalId: found.id, name: 'Engineering' },
      { dependsOn: [portal], preventDestroy: true }
    );
    m.import(group, 'por_1/cog_1');
  });

  expect(config).toEqual({
    version: 1,
    variables: { name: { default: 'Acme' }, token: { secret: true } },
    backend: { s3: { bucket: 'state' } },
    imports: { 'consumer_group.eng': 'por_1/cog_1' },
    data: { portal: { old: { slug: 'old' } } },
    resources: {
      portal: { main: { name: '${var.name}' } },
      consumer_group: {
        eng: {
          portal_id: '${data.portal.old.id}',
          name: 'Engineering',
          depends_on: ['portal.main'],
          prevent_destroy: true
        }
      }
    }
  });
});

test('names', () => {
  expect(() =>
    synth(m => {
      m.portal('a', { name: 'A' });
      m.portal('a', { name: 'B' });
    })
  ).toThrow('portal.a: it is defined twice.');

  expect(() => synth(m => m.portal('a/b', { name: 'A' }))).toThrow("can't be a name");
});

test('a connector with a flow', () => {
  let config = synth(m => {
    let github = m.provider('github', { providerId: 'github', name: 'GitHub' });
    m.connector('github', {
      name: 'GitHub',
      providerIds: [github.id],
      flow: {
        middleware: [{ setArgs: { values: [{ param: 'team', value: { some_key: [1] } }] } }],
        audiences: [{ key: 'eng', name: 'Eng', providers: [{ providerSetupId: github.id }] }],
        providers: [
          { providerSetupId: github.id, overrides: { search_issues: { name: 'search' } } }
        ]
      }
    });
  });

  expect(config.resources.connector.github.flow).toEqual({
    middleware: [{ set_args: { values: [{ param: 'team', value: { some_key: [1] } }] } }],
    audiences: [
      { key: 'eng', name: 'Eng', providers: [{ provider_setup_id: '${provider.github.id}' }] }
    ],
    providers: [
      {
        provider_setup_id: '${provider.github.id}',
        overrides: { search_issues: { name: 'search' } }
      }
    ]
  });
});
