// Generated from the Metorial API. Do not edit.
import type { Names } from '../serialize';

export let resourceNames: Record<string, [string, Names]> = {
  connector: [
    'connector',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      providerIds: 'provider_ids',
      personalConnectionAvailability: 'personal_connection_availability',
      flow: [
        'flow',
        {
          agent: ['agent', { instructions: 'instructions', errorFormat: 'error_format' }],
          middleware: [
            'middleware',
            {
              key: 'key',
              label: 'label',
              when: 'when',
              accessCheck: ['access_check', { source: 'source', timeoutMs: 'timeout_ms' }],
              rateLimit: [
                'rate_limit',
                {
                  scope: 'scope',
                  limit: 'limit',
                  windowSeconds: 'window_seconds',
                  whenExceeded: 'when_exceeded',
                  count: 'count'
                }
              ],
              onError: [
                'on_error',
                {
                  rateLimited: ['rate_limited', { message: 'message', format: 'format' }],
                  guardrailBlocked: [
                    'guardrail_blocked',
                    { message: 'message', format: 'format' }
                  ],
                  validationFailed: [
                    'validation_failed',
                    { message: 'message', format: 'format' }
                  ],
                  codeError: ['code_error', { message: 'message', format: 'format' }]
                }
              ],
              redactSecrets: [
                'redact_secrets',
                {
                  direction: 'direction',
                  secrets: 'secrets',
                  pii: 'pii',
                  patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                  action: 'action',
                  allowEmailDomains: 'allow_email_domains'
                }
              ],
              contentGuard: [
                'content_guard',
                {
                  direction: 'direction',
                  rulesets: 'rulesets',
                  patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                  action: 'action'
                }
              ],
              validateArgs: [
                'validate_args',
                {
                  rules: [
                    'rules',
                    {
                      check: 'check',
                      param: 'param',
                      value: 'value',
                      values: 'values',
                      max: 'max',
                      pattern: 'pattern',
                      condition: 'condition',
                      message: 'message'
                    }
                  ]
                }
              ],
              filterTools: [
                'filter_tools',
                {
                  show: [
                    'show',
                    {
                      type: 'type',
                      keys: 'keys',
                      pattern: 'pattern',
                      annotation: 'annotation'
                    }
                  ],
                  hide: [
                    'hide',
                    {
                      type: 'type',
                      keys: 'keys',
                      pattern: 'pattern',
                      annotation: 'annotation'
                    }
                  ],
                  condition: 'condition',
                  source: 'source',
                  timeoutMs: 'timeout_ms'
                }
              ],
              setArgs: [
                'set_args',
                { values: ['values', { param: 'param', value: 'value', mode: 'mode' }] }
              ],
              transform: [
                'transform',
                { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
              ],
              trimResult: ['trim_result', { maxChars: 'max_chars', dropFields: 'drop_fields' }]
            }
          ],
          everyone: [
            'everyone',
            {
              middleware: [
                'middleware',
                {
                  key: 'key',
                  label: 'label',
                  when: 'when',
                  accessCheck: ['access_check', { source: 'source', timeoutMs: 'timeout_ms' }],
                  rateLimit: [
                    'rate_limit',
                    {
                      scope: 'scope',
                      limit: 'limit',
                      windowSeconds: 'window_seconds',
                      whenExceeded: 'when_exceeded',
                      count: 'count'
                    }
                  ],
                  onError: [
                    'on_error',
                    {
                      rateLimited: ['rate_limited', { message: 'message', format: 'format' }],
                      guardrailBlocked: [
                        'guardrail_blocked',
                        { message: 'message', format: 'format' }
                      ],
                      validationFailed: [
                        'validation_failed',
                        { message: 'message', format: 'format' }
                      ],
                      codeError: ['code_error', { message: 'message', format: 'format' }]
                    }
                  ],
                  redactSecrets: [
                    'redact_secrets',
                    {
                      direction: 'direction',
                      secrets: 'secrets',
                      pii: 'pii',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action',
                      allowEmailDomains: 'allow_email_domains'
                    }
                  ],
                  contentGuard: [
                    'content_guard',
                    {
                      direction: 'direction',
                      rulesets: 'rulesets',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action'
                    }
                  ],
                  validateArgs: [
                    'validate_args',
                    {
                      rules: [
                        'rules',
                        {
                          check: 'check',
                          param: 'param',
                          value: 'value',
                          values: 'values',
                          max: 'max',
                          pattern: 'pattern',
                          condition: 'condition',
                          message: 'message'
                        }
                      ]
                    }
                  ],
                  filterTools: [
                    'filter_tools',
                    {
                      show: [
                        'show',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      hide: [
                        'hide',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      condition: 'condition',
                      source: 'source',
                      timeoutMs: 'timeout_ms'
                    }
                  ],
                  setArgs: [
                    'set_args',
                    { values: ['values', { param: 'param', value: 'value', mode: 'mode' }] }
                  ],
                  transform: [
                    'transform',
                    { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                  ],
                  trimResult: [
                    'trim_result',
                    { maxChars: 'max_chars', dropFields: 'drop_fields' }
                  ]
                }
              ],
              providers: [
                'providers',
                {
                  providerSetupId: 'provider_setup_id',
                  virtualTools: 'virtual_tools',
                  middleware: [
                    'middleware',
                    {
                      key: 'key',
                      label: 'label',
                      when: 'when',
                      accessCheck: [
                        'access_check',
                        { source: 'source', timeoutMs: 'timeout_ms' }
                      ],
                      rateLimit: [
                        'rate_limit',
                        {
                          scope: 'scope',
                          limit: 'limit',
                          windowSeconds: 'window_seconds',
                          whenExceeded: 'when_exceeded',
                          count: 'count'
                        }
                      ],
                      onError: [
                        'on_error',
                        {
                          rateLimited: [
                            'rate_limited',
                            { message: 'message', format: 'format' }
                          ],
                          guardrailBlocked: [
                            'guardrail_blocked',
                            { message: 'message', format: 'format' }
                          ],
                          validationFailed: [
                            'validation_failed',
                            { message: 'message', format: 'format' }
                          ],
                          codeError: ['code_error', { message: 'message', format: 'format' }]
                        }
                      ],
                      redactSecrets: [
                        'redact_secrets',
                        {
                          direction: 'direction',
                          secrets: 'secrets',
                          pii: 'pii',
                          patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                          action: 'action',
                          allowEmailDomains: 'allow_email_domains'
                        }
                      ],
                      contentGuard: [
                        'content_guard',
                        {
                          direction: 'direction',
                          rulesets: 'rulesets',
                          patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                          action: 'action'
                        }
                      ],
                      validateArgs: [
                        'validate_args',
                        {
                          rules: [
                            'rules',
                            {
                              check: 'check',
                              param: 'param',
                              value: 'value',
                              values: 'values',
                              max: 'max',
                              pattern: 'pattern',
                              condition: 'condition',
                              message: 'message'
                            }
                          ]
                        }
                      ],
                      filterTools: [
                        'filter_tools',
                        {
                          show: [
                            'show',
                            {
                              type: 'type',
                              keys: 'keys',
                              pattern: 'pattern',
                              annotation: 'annotation'
                            }
                          ],
                          hide: [
                            'hide',
                            {
                              type: 'type',
                              keys: 'keys',
                              pattern: 'pattern',
                              annotation: 'annotation'
                            }
                          ],
                          condition: 'condition',
                          source: 'source',
                          timeoutMs: 'timeout_ms'
                        }
                      ],
                      setArgs: [
                        'set_args',
                        {
                          values: ['values', { param: 'param', value: 'value', mode: 'mode' }]
                        }
                      ],
                      transform: [
                        'transform',
                        { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                      ],
                      trimResult: [
                        'trim_result',
                        { maxChars: 'max_chars', dropFields: 'drop_fields' }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          audiences: [
            'audiences',
            {
              key: 'key',
              name: 'name',
              middleware: [
                'middleware',
                {
                  key: 'key',
                  label: 'label',
                  when: 'when',
                  accessCheck: ['access_check', { source: 'source', timeoutMs: 'timeout_ms' }],
                  rateLimit: [
                    'rate_limit',
                    {
                      scope: 'scope',
                      limit: 'limit',
                      windowSeconds: 'window_seconds',
                      whenExceeded: 'when_exceeded',
                      count: 'count'
                    }
                  ],
                  onError: [
                    'on_error',
                    {
                      rateLimited: ['rate_limited', { message: 'message', format: 'format' }],
                      guardrailBlocked: [
                        'guardrail_blocked',
                        { message: 'message', format: 'format' }
                      ],
                      validationFailed: [
                        'validation_failed',
                        { message: 'message', format: 'format' }
                      ],
                      codeError: ['code_error', { message: 'message', format: 'format' }]
                    }
                  ],
                  redactSecrets: [
                    'redact_secrets',
                    {
                      direction: 'direction',
                      secrets: 'secrets',
                      pii: 'pii',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action',
                      allowEmailDomains: 'allow_email_domains'
                    }
                  ],
                  contentGuard: [
                    'content_guard',
                    {
                      direction: 'direction',
                      rulesets: 'rulesets',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action'
                    }
                  ],
                  validateArgs: [
                    'validate_args',
                    {
                      rules: [
                        'rules',
                        {
                          check: 'check',
                          param: 'param',
                          value: 'value',
                          values: 'values',
                          max: 'max',
                          pattern: 'pattern',
                          condition: 'condition',
                          message: 'message'
                        }
                      ]
                    }
                  ],
                  filterTools: [
                    'filter_tools',
                    {
                      show: [
                        'show',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      hide: [
                        'hide',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      condition: 'condition',
                      source: 'source',
                      timeoutMs: 'timeout_ms'
                    }
                  ],
                  setArgs: [
                    'set_args',
                    { values: ['values', { param: 'param', value: 'value', mode: 'mode' }] }
                  ],
                  transform: [
                    'transform',
                    { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                  ],
                  trimResult: [
                    'trim_result',
                    { maxChars: 'max_chars', dropFields: 'drop_fields' }
                  ]
                }
              ],
              providers: [
                'providers',
                {
                  providerSetupId: 'provider_setup_id',
                  virtualTools: 'virtual_tools',
                  middleware: [
                    'middleware',
                    {
                      key: 'key',
                      label: 'label',
                      when: 'when',
                      accessCheck: [
                        'access_check',
                        { source: 'source', timeoutMs: 'timeout_ms' }
                      ],
                      rateLimit: [
                        'rate_limit',
                        {
                          scope: 'scope',
                          limit: 'limit',
                          windowSeconds: 'window_seconds',
                          whenExceeded: 'when_exceeded',
                          count: 'count'
                        }
                      ],
                      onError: [
                        'on_error',
                        {
                          rateLimited: [
                            'rate_limited',
                            { message: 'message', format: 'format' }
                          ],
                          guardrailBlocked: [
                            'guardrail_blocked',
                            { message: 'message', format: 'format' }
                          ],
                          validationFailed: [
                            'validation_failed',
                            { message: 'message', format: 'format' }
                          ],
                          codeError: ['code_error', { message: 'message', format: 'format' }]
                        }
                      ],
                      redactSecrets: [
                        'redact_secrets',
                        {
                          direction: 'direction',
                          secrets: 'secrets',
                          pii: 'pii',
                          patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                          action: 'action',
                          allowEmailDomains: 'allow_email_domains'
                        }
                      ],
                      contentGuard: [
                        'content_guard',
                        {
                          direction: 'direction',
                          rulesets: 'rulesets',
                          patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                          action: 'action'
                        }
                      ],
                      validateArgs: [
                        'validate_args',
                        {
                          rules: [
                            'rules',
                            {
                              check: 'check',
                              param: 'param',
                              value: 'value',
                              values: 'values',
                              max: 'max',
                              pattern: 'pattern',
                              condition: 'condition',
                              message: 'message'
                            }
                          ]
                        }
                      ],
                      filterTools: [
                        'filter_tools',
                        {
                          show: [
                            'show',
                            {
                              type: 'type',
                              keys: 'keys',
                              pattern: 'pattern',
                              annotation: 'annotation'
                            }
                          ],
                          hide: [
                            'hide',
                            {
                              type: 'type',
                              keys: 'keys',
                              pattern: 'pattern',
                              annotation: 'annotation'
                            }
                          ],
                          condition: 'condition',
                          source: 'source',
                          timeoutMs: 'timeout_ms'
                        }
                      ],
                      setArgs: [
                        'set_args',
                        {
                          values: ['values', { param: 'param', value: 'value', mode: 'mode' }]
                        }
                      ],
                      transform: [
                        'transform',
                        { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                      ],
                      trimResult: [
                        'trim_result',
                        { maxChars: 'max_chars', dropFields: 'drop_fields' }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          providers: [
            'providers',
            {
              providerSetupId: 'provider_setup_id',
              label: 'label',
              tools: [
                'tools',
                {
                  type: 'type',
                  include: ['include', { type: 'type', keys: 'keys', pattern: 'pattern' }],
                  exclude: ['exclude', { type: 'type', keys: 'keys', pattern: 'pattern' }]
                }
              ],
              prompts: [
                'prompts',
                {
                  type: 'type',
                  include: ['include', { type: 'type', keys: 'keys', pattern: 'pattern' }],
                  exclude: ['exclude', { type: 'type', keys: 'keys', pattern: 'pattern' }]
                }
              ],
              resources: [
                'resources',
                {
                  type: 'type',
                  include: ['include', { type: 'type', pattern: 'pattern', uris: 'uris' }],
                  exclude: ['exclude', { type: 'type', pattern: 'pattern', uris: 'uris' }]
                }
              ],
              overrides: [
                'overrides',
                {
                  name: 'name',
                  description: 'description',
                  instructions: 'instructions',
                  pinnedArgs: 'pinned_args'
                },
                'map'
              ],
              middleware: [
                'middleware',
                {
                  key: 'key',
                  label: 'label',
                  when: 'when',
                  accessCheck: ['access_check', { source: 'source', timeoutMs: 'timeout_ms' }],
                  rateLimit: [
                    'rate_limit',
                    {
                      scope: 'scope',
                      limit: 'limit',
                      windowSeconds: 'window_seconds',
                      whenExceeded: 'when_exceeded',
                      count: 'count'
                    }
                  ],
                  onError: [
                    'on_error',
                    {
                      rateLimited: ['rate_limited', { message: 'message', format: 'format' }],
                      guardrailBlocked: [
                        'guardrail_blocked',
                        { message: 'message', format: 'format' }
                      ],
                      validationFailed: [
                        'validation_failed',
                        { message: 'message', format: 'format' }
                      ],
                      codeError: ['code_error', { message: 'message', format: 'format' }]
                    }
                  ],
                  redactSecrets: [
                    'redact_secrets',
                    {
                      direction: 'direction',
                      secrets: 'secrets',
                      pii: 'pii',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action',
                      allowEmailDomains: 'allow_email_domains'
                    }
                  ],
                  contentGuard: [
                    'content_guard',
                    {
                      direction: 'direction',
                      rulesets: 'rulesets',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action'
                    }
                  ],
                  validateArgs: [
                    'validate_args',
                    {
                      rules: [
                        'rules',
                        {
                          check: 'check',
                          param: 'param',
                          value: 'value',
                          values: 'values',
                          max: 'max',
                          pattern: 'pattern',
                          condition: 'condition',
                          message: 'message'
                        }
                      ]
                    }
                  ],
                  filterTools: [
                    'filter_tools',
                    {
                      show: [
                        'show',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      hide: [
                        'hide',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      condition: 'condition',
                      source: 'source',
                      timeoutMs: 'timeout_ms'
                    }
                  ],
                  setArgs: [
                    'set_args',
                    { values: ['values', { param: 'param', value: 'value', mode: 'mode' }] }
                  ],
                  transform: [
                    'transform',
                    { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                  ],
                  trimResult: [
                    'trim_result',
                    { maxChars: 'max_chars', dropFields: 'drop_fields' }
                  ]
                }
              ],
              onError: [
                'on_error',
                {
                  providerError: ['provider_error', { message: 'message', format: 'format' }],
                  timeout: ['timeout', { message: 'message', format: 'format' }]
                }
              ]
            }
          ],
          virtualTools: [
            'virtual_tools',
            {
              key: 'key',
              label: 'label',
              source: 'source',
              timeoutMs: 'timeout_ms',
              providers: ['providers', { providerSetupId: 'provider_setup_id' }],
              middleware: [
                'middleware',
                {
                  key: 'key',
                  label: 'label',
                  when: 'when',
                  accessCheck: ['access_check', { source: 'source', timeoutMs: 'timeout_ms' }],
                  rateLimit: [
                    'rate_limit',
                    {
                      scope: 'scope',
                      limit: 'limit',
                      windowSeconds: 'window_seconds',
                      whenExceeded: 'when_exceeded',
                      count: 'count'
                    }
                  ],
                  onError: [
                    'on_error',
                    {
                      rateLimited: ['rate_limited', { message: 'message', format: 'format' }],
                      guardrailBlocked: [
                        'guardrail_blocked',
                        { message: 'message', format: 'format' }
                      ],
                      validationFailed: [
                        'validation_failed',
                        { message: 'message', format: 'format' }
                      ],
                      codeError: ['code_error', { message: 'message', format: 'format' }]
                    }
                  ],
                  redactSecrets: [
                    'redact_secrets',
                    {
                      direction: 'direction',
                      secrets: 'secrets',
                      pii: 'pii',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action',
                      allowEmailDomains: 'allow_email_domains'
                    }
                  ],
                  contentGuard: [
                    'content_guard',
                    {
                      direction: 'direction',
                      rulesets: 'rulesets',
                      patterns: ['patterns', { name: 'name', pattern: 'pattern' }],
                      action: 'action'
                    }
                  ],
                  validateArgs: [
                    'validate_args',
                    {
                      rules: [
                        'rules',
                        {
                          check: 'check',
                          param: 'param',
                          value: 'value',
                          values: 'values',
                          max: 'max',
                          pattern: 'pattern',
                          condition: 'condition',
                          message: 'message'
                        }
                      ]
                    }
                  ],
                  filterTools: [
                    'filter_tools',
                    {
                      show: [
                        'show',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      hide: [
                        'hide',
                        {
                          type: 'type',
                          keys: 'keys',
                          pattern: 'pattern',
                          annotation: 'annotation'
                        }
                      ],
                      condition: 'condition',
                      source: 'source',
                      timeoutMs: 'timeout_ms'
                    }
                  ],
                  setArgs: [
                    'set_args',
                    { values: ['values', { param: 'param', value: 'value', mode: 'mode' }] }
                  ],
                  transform: [
                    'transform',
                    { source: 'source', timeoutMs: 'timeout_ms', onFailure: 'on_failure' }
                  ],
                  trimResult: [
                    'trim_result',
                    { maxChars: 'max_chars', dropFields: 'drop_fields' }
                  ]
                }
              ],
              onError: [
                'on_error',
                {
                  codeError: ['code_error', { message: 'message', format: 'format' }],
                  timeout: ['timeout', { message: 'message', format: 'format' }]
                }
              ]
            }
          ],
          guides: [
            'guides',
            {
              key: 'key',
              label: 'label',
              title: 'title',
              summary: 'summary',
              text: 'text',
              providers: [
                'providers',
                { providerSetupId: 'provider_setup_id', virtualTools: 'virtual_tools' }
              ],
              agent: 'agent'
            }
          ],
          skills: [
            'skills',
            {
              key: 'key',
              label: 'label',
              skillId: 'skill_id',
              providers: [
                'providers',
                { providerSetupId: 'provider_setup_id', virtualTools: 'virtual_tools' }
              ],
              agent: 'agent'
            }
          ],
          discardDraft: 'discard_draft',
          adoptAudiences: 'adopt_audiences'
        }
      ],
      audienceIds: 'audience_ids'
    }
  ],
  connectorAudienceGrant: [
    'connector_audience_grant',
    {
      id: 'id',
      connectorId: 'connector_id',
      audienceId: 'audience_id',
      consumerGroupId: 'consumer_group_id'
    }
  ],
  connectorPersonalConnectionGrant: [
    'connector_personal_connection_grant',
    { id: 'id', connectorId: 'connector_id', consumerGroupId: 'consumer_group_id' }
  ],
  consumerGroup: [
    'consumer_group',
    {
      id: 'id',
      portalId: 'portal_id',
      name: 'name',
      description: 'description',
      isDefault: 'is_default'
    }
  ],
  customProvider: [
    'custom_provider',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      remote: ['remote', { url: 'url', oauthConfig: 'oauth_config', protocol: 'protocol' }],
      function: [
        'function',
        {
          sourceDir: 'source_dir',
          sourceHash: 'source_hash',
          env: 'env',
          envVersion: 'env_version',
          runtime: ['runtime', { identifier: 'identifier', version: 'version' }],
          repository: [
            'repository',
            { repositoryId: 'repository_id', branch: 'branch', path: 'path', url: 'url' }
          ]
        }
      ],
      providerId: 'provider_id'
    }
  ],
  magicMcpEndpoint: [
    'magic_mcp_endpoint',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      enableSkillEditing: 'enable_skill_editing',
      enableSkillResources: 'enable_skill_resources',
      skillSelection: [
        'skill_selection',
        { type: 'type', skillIds: 'skill_ids', skillGroupIds: 'skill_group_ids' }
      ],
      members: [
        'members',
        {
          magicMcpServerId: 'magic_mcp_server_id',
          toolFilters: [
            'tool_filters',
            { type: 'type', keys: 'keys', pattern: 'pattern', uris: 'uris' }
          ]
        }
      ],
      slug: 'slug',
      url: 'url'
    }
  ],
  magicMcpGroup: [
    'magic_mcp_group',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      magicMcpServerIds: 'magic_mcp_server_ids',
      slug: 'slug'
    }
  ],
  magicMcpServer: [
    'magic_mcp_server',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      connectorId: 'connector_id',
      providerSetupId: 'provider_setup_id',
      authConfigId: 'auth_config_id',
      endpoints: ['endpoints', { id: 'id', alias: 'alias', url: 'url' }]
    }
  ],
  magicMcpToken: [
    'magic_mcp_token',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      magicMcpServerId: 'magic_mcp_server_id',
      magicMcpEndpointId: 'magic_mcp_endpoint_id',
      magicMcpGroupIds: 'magic_mcp_group_ids',
      secret: 'secret'
    }
  ],
  portal: [
    'portal',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      allowedRedirectUrlFilters: ['allowed_redirect_url_filters', { url: 'url' }],
      sessionExpiryTimeInSeconds: 'session_expiry_time_in_seconds',
      allowConsumerSkillAuthoring: 'allow_consumer_skill_authoring',
      allowConsumerSkillPublishing: 'allow_consumer_skill_publishing',
      allowConsumerAiRequests: 'allow_consumer_ai_requests',
      toolMode: 'tool_mode',
      allowClientToolMode: 'allow_client_tool_mode',
      skillConfiguration: [
        'skill_configuration',
        {
          allowScripts: 'allow_scripts',
          allowedFileExtensions: 'allowed_file_extensions',
          allowNonStandardDirectories: 'allow_non_standard_directories'
        }
      ],
      slug: 'slug',
      magicMcpUrl: 'magic_mcp_url',
      urls: ['urls', { type: 'type', url: 'url' }]
    }
  ],
  portalAccess: [
    'portal_access',
    {
      id: 'id',
      portalId: 'portal_id',
      consumerGroupId: 'consumer_group_id',
      name: 'name',
      description: 'description',
      readme: 'readme',
      connectorId: 'connector_id',
      magicMcpServerId: 'magic_mcp_server_id',
      skillId: 'skill_id',
      permission: 'permission',
      skillTemplateId: 'skill_template_id',
      skillGroupId: 'skill_group_id',
      skillMarketplaceId: 'skill_marketplace_id',
      skillPluginId: 'skill_plugin_id'
    }
  ],
  portalListing: [
    'portal_listing',
    {
      id: 'id',
      portalId: 'portal_id',
      name: 'name',
      description: 'description',
      readme: 'readme',
      isDiscoverable: 'is_discoverable',
      connectorId: 'connector_id',
      magicMcpServerId: 'magic_mcp_server_id',
      skillId: 'skill_id',
      skillTemplateId: 'skill_template_id',
      skillGroupId: 'skill_group_id',
      skillMarketplaceId: 'skill_marketplace_id'
    }
  ],
  provider: [
    'provider',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      providerId: 'provider_id',
      versionId: 'version_id',
      authMethod: 'auth_method',
      authCredentialsId: 'auth_credentials_id',
      configId: 'config_id',
      toolFilters: [
        'tool_filters',
        { type: 'type', keys: 'keys', pattern: 'pattern', uris: 'uris' }
      ]
    }
  ],
  providerAuthConfig: [
    'provider_auth_config',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      toolFilters: [
        'tool_filters',
        { type: 'type', keys: 'keys', pattern: 'pattern', uris: 'uris' }
      ],
      providerId: 'provider_id',
      authMethod: 'auth_method',
      authCredentialsId: 'auth_credentials_id',
      value: 'value',
      valueVersion: 'value_version'
    }
  ],
  providerAuthCredentials: [
    'provider_auth_credentials',
    {
      id: 'id',
      providerId: 'provider_id',
      authMethod: 'auth_method',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      clientId: 'client_id',
      clientSecret: 'client_secret',
      clientSecretVersion: 'client_secret_version',
      scopes: 'scopes',
      credentialsConfig: 'credentials_config'
    }
  ],
  providerConfig: [
    'provider_config',
    {
      id: 'id',
      providerId: 'provider_id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      toolFilters: [
        'tool_filters',
        { type: 'type', keys: 'keys', pattern: 'pattern', uris: 'uris' }
      ],
      value: 'value'
    }
  ],
  providerServiceAccount: [
    'provider_service_account',
    {
      id: 'id',
      providerSetupId: 'provider_setup_id',
      authConfigId: 'auth_config_id',
      name: 'name',
      description: 'description',
      availability: 'availability',
      isDefault: 'is_default'
    }
  ],
  providerServiceAccountGrant: [
    'provider_service_account_grant',
    {
      id: 'id',
      providerSetupId: 'provider_setup_id',
      serviceAccountId: 'service_account_id',
      consumerGroupId: 'consumer_group_id',
      isDefault: 'is_default'
    }
  ],
  skill: [
    'skill',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      clientName: 'client_name',
      clientDescription: 'client_description',
      license: 'license',
      compatibility: 'compatibility',
      clientMetadata: 'client_metadata',
      sourceDir: 'source_dir',
      sourceHash: 'source_hash',
      slug: 'slug'
    }
  ],
  skillConfiguration: [
    'skill_configuration',
    {
      id: 'id',
      allowScripts: 'allow_scripts',
      allowedFileExtensions: 'allowed_file_extensions',
      allowNonStandardDirectories: 'allow_non_standard_directories',
      securityReviewPolicy: 'security_review_policy'
    }
  ],
  skillGroup: [
    'skill_group',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      skillIds: 'skill_ids',
      allowConsumerSkillAssignment: 'allow_consumer_skill_assignment'
    }
  ],
  skillMarketplace: [
    'skill_marketplace',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      skillConfigurationId: 'skill_configuration_id',
      repositoryAccessMode: 'repository_access_mode',
      forceMergeOrPush: 'force_merge_or_push',
      mergeBeforeChecksPass: 'merge_before_checks_pass',
      slug: 'slug'
    }
  ],
  skillMarketplacePlugin: [
    'skill_marketplace_plugin',
    {
      id: 'id',
      skillMarketplaceId: 'skill_marketplace_id',
      skillPluginId: 'skill_plugin_id',
      skillConfigurationId: 'skill_configuration_id',
      identifier: 'identifier'
    }
  ],
  skillPlugin: [
    'skill_plugin',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      longDescription: 'long_description',
      category: 'category',
      skillConfigurationId: 'skill_configuration_id',
      skillGroupId: 'skill_group_id',
      slug: 'slug'
    }
  ],
  skillPluginSkill: [
    'skill_plugin_skill',
    {
      id: 'id',
      skillPluginId: 'skill_plugin_id',
      skillId: 'skill_id',
      identifier: 'identifier',
      clientName: 'client_name',
      clientDescription: 'client_description',
      clientMetadata: 'client_metadata',
      license: 'license',
      compatibility: 'compatibility',
      skillConfigurationId: 'skill_configuration_id'
    }
  ]
};

export let dataSourceNames: Record<string, [string, Names]> = {
  connector: [
    'connector',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      providerIds: 'provider_ids',
      personalConnectionAvailability: 'personal_connection_availability'
    }
  ],
  consumerGroup: [
    'consumer_group',
    {
      id: 'id',
      portalId: 'portal_id',
      name: 'name',
      description: 'description',
      isDefault: 'is_default'
    }
  ],
  portal: [
    'portal',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      allowedRedirectUrlFilters: ['allowed_redirect_url_filters', { url: 'url' }],
      sessionExpiryTimeInSeconds: 'session_expiry_time_in_seconds',
      allowConsumerSkillAuthoring: 'allow_consumer_skill_authoring',
      allowConsumerSkillPublishing: 'allow_consumer_skill_publishing',
      allowConsumerAiRequests: 'allow_consumer_ai_requests',
      toolMode: 'tool_mode',
      allowClientToolMode: 'allow_client_tool_mode',
      skillConfiguration: [
        'skill_configuration',
        {
          allowScripts: 'allow_scripts',
          allowedFileExtensions: 'allowed_file_extensions',
          allowNonStandardDirectories: 'allow_non_standard_directories'
        }
      ],
      slug: 'slug',
      magicMcpUrl: 'magic_mcp_url',
      urls: ['urls', { type: 'type', url: 'url' }]
    }
  ],
  provider: [
    'provider',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      providerId: 'provider_id',
      versionId: 'version_id',
      authMethod: 'auth_method',
      authCredentialsId: 'auth_credentials_id',
      configId: 'config_id',
      toolFilters: [
        'tool_filters',
        { type: 'type', keys: 'keys', pattern: 'pattern', uris: 'uris' }
      ]
    }
  ],
  skill: [
    'skill',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      clientName: 'client_name',
      clientDescription: 'client_description',
      license: 'license',
      compatibility: 'compatibility',
      clientMetadata: 'client_metadata',
      slug: 'slug'
    }
  ],
  skillGroup: [
    'skill_group',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      metadata: 'metadata',
      skillIds: 'skill_ids',
      allowConsumerSkillAssignment: 'allow_consumer_skill_assignment'
    }
  ],
  skillMarketplace: [
    'skill_marketplace',
    {
      id: 'id',
      name: 'name',
      description: 'description',
      skillConfigurationId: 'skill_configuration_id',
      repositoryAccessMode: 'repository_access_mode',
      forceMergeOrPush: 'force_merge_or_push',
      mergeBeforeChecksPass: 'merge_before_checks_pass',
      slug: 'slug'
    }
  ],
  skillTemplate: [
    'skill_template',
    {
      id: 'id',
      owner: 'owner',
      slug: 'slug',
      name: 'name',
      description: 'description',
      storeId: 'store_id'
    }
  ]
};
