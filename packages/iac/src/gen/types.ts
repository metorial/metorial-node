// Generated from the Metorial API. Do not edit.
import type {
  Expression,
  ExpressionMap,
  Input,
  Json,
  Ref,
  Resource,
  ResourceOptions
} from '../values';
export type ConnectorFlowMiddlewareOnError = {
  /** What agents see instead of the original error. Only with `rate_limit`. */
  rateLimited?: {
    /** Text for the agent. `{{error.message}}` is replaced with the original message. */
    message: Input<string>;
    /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
    format?: Input<'inherit' | 'tool_result' | 'protocol'>;
  };
  /** What agents see instead of the original error. Only with `redact_secrets`, `content_guard`. */
  guardrailBlocked?: {
    /** Text for the agent. `{{error.message}}` is replaced with the original message. */
    message: Input<string>;
    /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
    format?: Input<'inherit' | 'tool_result' | 'protocol'>;
  };
  /** What agents see instead of the original error. Only with `validate_args`. */
  validationFailed?: {
    /** Text for the agent. `{{error.message}}` is replaced with the original message. */
    message: Input<string>;
    /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
    format?: Input<'inherit' | 'tool_result' | 'protocol'>;
  };
  /** What agents see instead of the original error. Only with `transform`. */
  codeError?: {
    /** Text for the agent. `{{error.message}}` is replaced with the original message. */
    message: Input<string>;
    /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
    format?: Input<'inherit' | 'tool_result' | 'protocol'>;
  };
};

export type ConnectorFlowMiddlewareFilterTools = {
  /** Only tools matching one of these rules are offered. */
  show?: {
    /** Kind of rule. */
    type: Input<'tool_keys' | 'tool_categories' | 'tool_regex' | 'tool_annotation'>;
    /** Keys of the tools. */
    keys?: Input<string>[];
    /** RE2 regular expression. */
    pattern?: Input<string>;
    /** Annotation that the tool has. */
    annotation?: Input<'read_only' | 'destructive' | 'idempotent' | 'open_world'>;
  }[];
  /** Tools matching one of these rules are never offered. */
  hide?: {
    /** Kind of rule. */
    type: Input<'tool_keys' | 'tool_categories' | 'tool_regex' | 'tool_annotation'>;
    /** Keys of the tools. */
    keys?: Input<string>[];
    /** RE2 regular expression. */
    pattern?: Input<string>;
    /** Annotation that the tool has. */
    annotation?: Input<'read_only' | 'destructive' | 'idempotent' | 'open_world'>;
  }[];
  /** CEL expression that has to be true to offer a tool. */
  condition?: Input<string>;
  /** TypeScript that calls `filterTools` from `metorial/tools`. Replaces `show`, `hide` and `condition`. */
  source?: Input<string>;
  /** Longest time the code runs, in milliseconds, from 100 to 30000. */
  timeoutMs?: Input<number>;
};

export type ConnectorFlowMiddleware = {
  /** Name that identifies this entry when the config changes. Lowercase letters, digits, `_` and `-`. Defaults to its type. */
  key?: Input<string>;
  /** Name of the block in the dashboard. */
  label?: Input<string>;
  /** CEL expression. The middleware only runs for calls where it is true. */
  when?: Input<string>;
  /** What agents see instead of an error, by error code. */
  onError?: ConnectorFlowMiddlewareOnError;
} & (
  | {
      /** Runs code that allows or denies a call. */
      accessCheck: {
        /** TypeScript that calls `checkAccess` from `metorial/access`. */
        source: Input<string>;
        /** Longest time the code runs, in milliseconds, from 100 to 30000. */
        timeoutMs?: Input<number>;
      };
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      /** Limits how many calls are made in a period of time. */
      rateLimit: {
        /** What the limit counts: all calls together, or per consumer, per tool, or per consumer and tool. */
        scope: Input<'integration' | 'consumer' | 'tool' | 'consumer_tool'>;
        /** Calls allowed per window, from 1 to 1,000,000. */
        limit: Input<number>;
        /** Length of the window in seconds, up to one day. */
        windowSeconds: Input<number>;
        /** `wait` holds the call until there is room. Defaults to `reject`. */
        whenExceeded?: Input<'reject' | 'wait'>;
        /** `writes` leaves out tools that are marked as read-only. Defaults to `all`. */
        count?: Input<'all' | 'writes'>;
      };
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      /** Finds secrets and personal data in calls or results. */
      redactSecrets: {
        /** What to check. Defaults to `request`. */
        direction?: Input<'request' | 'result' | 'both'>;
        /** Finds API keys, tokens and passwords. Defaults to `true`. */
        secrets?: Input<boolean>;
        /** Finds personal data such as email addresses. Defaults to `false`. */
        pii?: Input<boolean>;
        /** Your own patterns to look for, at most 20. */
        patterns?: {
          /** Name shown when the pattern matches. */
          name: Input<string>;
          /** RE2 regular expression. */
          pattern: Input<string>;
        }[];
        /** What happens to a match. `block` stops the call. Defaults to `mask`. */
        action?: Input<'mask' | 'hash' | 'remove' | 'block'>;
        /** Email addresses of these domains are left alone. */
        allowEmailDomains?: Input<string>[];
      };
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      /** Looks for dangerous content in calls or results. */
      contentGuard: {
        /** What to check. Defaults to `request`. */
        direction?: Input<'request' | 'result' | 'both'>;
        /** Built-in checks to run. */
        rulesets: Input<'prompt_injection' | 'sql_write' | 'shell' | 'exfiltration'>[];
        /** Your own patterns to look for, at most 20. */
        patterns?: {
          /** Name shown when the pattern matches. */
          name: Input<string>;
          /** RE2 regular expression. */
          pattern: Input<string>;
        }[];
        /** `alert` only records the match. Defaults to `block`. */
        action?: Input<'block' | 'alert'>;
      };
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      /** Rejects calls whose arguments break a rule. */
      validateArgs: {
        /** Rules that all have to hold, at most 50. */
        rules: {
          /** Kind of rule. */
          check: Input<
            'starts_with' | 'not_contains' | 'one_of' | 'max_length' | 'matches' | 'condition'
          >;
          /** Path of the argument. */
          param?: Input<string>;
          /** Text to compare with. */
          value?: Input<string>;
          /** Allowed values. */
          values?: Input<string>[];
          /** Longest allowed value in characters. */
          max?: Input<number>;
          /** RE2 regular expression the value has to match. */
          pattern?: Input<string>;
          /** CEL expression that has to be true. */
          condition?: Input<string>;
          /** Text the agent gets when the rule is broken. */
          message?: Input<string>;
        }[];
      };
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      /** Narrows the tools that people see. Use `show`, `hide` and `condition`, or code in `source`. */
      filterTools: ConnectorFlowMiddlewareFilterTools;
      setArgs?: never;
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      /** Sets arguments of a call. */
      setArgs: {
        /** Arguments to set, at most 50. */
        values: {
          /** Path of the argument. */
          param: Input<string>;
          /** Value to set. Any JSON. */
          value: Json;
          /** `default` only fills in arguments the agent left out. Defaults to `override`. */
          mode?: Input<'default' | 'override'>;
        }[];
      };
      transform?: never;
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      /** Runs code that changes calls or results. */
      transform: {
        /** TypeScript that calls `transform` from `metorial/access`. */
        source: Input<string>;
        /** Longest time the code runs, in milliseconds, from 100 to 30000. */
        timeoutMs?: Input<number>;
        /** `continue` goes on with the unchanged call if the code fails. Defaults to `fail`. */
        onFailure?: Input<'fail' | 'continue'>;
      };
      trimResult?: never;
    }
  | {
      accessCheck?: never;
      rateLimit?: never;
      redactSecrets?: never;
      contentGuard?: never;
      validateArgs?: never;
      filterTools?: never;
      setArgs?: never;
      transform?: never;
      /** Shortens results. */
      trimResult: {
        /** Longest result in characters, from 100 to 1,000,000. Defaults to 20,000. */
        maxChars?: Input<number>;
        /** Fields to leave out of results. */
        dropFields?: Input<string>[];
      };
    }
);

export type ConnectorFlowProviders = {
  /** ID of the `metorial_provider` setup. */
  providerSetupId?: Ref<'provider'> | string;
  /** Name of the block in the dashboard. */
  label?: Input<string>;
  /** Tools to offer. Defaults to all of them. */
  tools?: {
    /** `filter` offers what the rules pick. */
    type: Input<'all' | 'none' | 'filter'>;
    /** Offers what matches one of these rules. */
    include?: {
      /** Kind of rule. */
      type: Input<'tool_keys' | 'tool_categories' | 'tool_regex'>;
      /** Keys of the tools. */
      keys?: Input<string>[];
      /** RE2 regular expression. */
      pattern?: Input<string>;
    }[];
    /** Leaves out what matches one of these rules. */
    exclude?: {
      /** Kind of rule. */
      type: Input<'tool_keys' | 'tool_categories' | 'tool_regex'>;
      /** Keys of the tools. */
      keys?: Input<string>[];
      /** RE2 regular expression. */
      pattern?: Input<string>;
    }[];
  };
  /** Prompts to offer. Defaults to all of them. */
  prompts?: {
    /** `filter` offers what the rules pick. */
    type: Input<'all' | 'none' | 'filter'>;
    /** Offers what matches one of these rules. */
    include?: {
      /** Kind of rule. */
      type: Input<'prompt_keys' | 'prompt_regex'>;
      /** Keys of the prompts. */
      keys?: Input<string>[];
      /** RE2 regular expression. */
      pattern?: Input<string>;
    }[];
    /** Leaves out what matches one of these rules. */
    exclude?: {
      /** Kind of rule. */
      type: Input<'prompt_keys' | 'prompt_regex'>;
      /** Keys of the prompts. */
      keys?: Input<string>[];
      /** RE2 regular expression. */
      pattern?: Input<string>;
    }[];
  };
  /** Resources to offer. Defaults to all of them. */
  resources?: {
    /** `filter` offers what the rules pick. */
    type: Input<'all' | 'none' | 'filter'>;
    /** Offers what matches one of these rules. */
    include?: {
      /** Kind of rule. */
      type: Input<'resource_regex' | 'resource_uris'>;
      /** RE2 regular expression. */
      pattern?: Input<string>;
      /** URIs of the resources. */
      uris?: Input<string>[];
    }[];
    /** Leaves out what matches one of these rules. */
    exclude?: {
      /** Kind of rule. */
      type: Input<'resource_regex' | 'resource_uris'>;
      /** RE2 regular expression. */
      pattern?: Input<string>;
      /** URIs of the resources. */
      uris?: Input<string>[];
    }[];
  };
  /** Changes to single tools, by tool key. */
  overrides?: Record<
    string,
    {
      /** Name that agents see instead of the original one. */
      name?: Input<string>;
      /** Description that agents see instead of the original one. */
      description?: Input<string>;
      /** Notes added to the description of the tool, at most 10. */
      instructions?: Input<string>[];
      /** Arguments with a fixed value. Agents neither see nor set them. */
      pinnedArgs?: Json;
    }
  >;
  /** Runs for every call to this provider, in this order. */
  middleware?: ConnectorFlowMiddleware[];
  /** What agents see instead of an error, by error code. */
  onError?: {
    /** What agents see instead of the original error. */
    providerError?: {
      /** Text for the agent. `{{error.message}}` is replaced with the original message. */
      message: Input<string>;
      /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
      format?: Input<'inherit' | 'tool_result' | 'protocol'>;
    };
    /** What agents see instead of the original error. */
    timeout?: {
      /** Text for the agent. `{{error.message}}` is replaced with the original message. */
      message: Input<string>;
      /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
      format?: Input<'inherit' | 'tool_result' | 'protocol'>;
    };
  };
};

export type ConnectorFlowVirtualTools = {
  /** Name that identifies the entry and that `providers` refers to. */
  key: Input<string>;
  /** Name of the block in the dashboard. */
  label?: Input<string>;
  /** TypeScript that calls `declareTool` from `metorial/tools`. */
  source: Input<string>;
  /** Longest time the code runs, in milliseconds, from 100 to 30000. */
  timeoutMs?: Input<number>;
  /** Providers whose tools the code can call. Defaults to none. */
  providers?: {
    /** ID of the `metorial_provider` setup. */
    providerSetupId?: Ref<'provider'> | string;
  }[];
  /** Runs for every call to these tools, in this order. */
  middleware?: ConnectorFlowMiddleware[];
  /** What agents see instead of an error, by error code. */
  onError?: {
    /** What agents see instead of the original error. */
    codeError?: {
      /** Text for the agent. `{{error.message}}` is replaced with the original message. */
      message: Input<string>;
      /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
      format?: Input<'inherit' | 'tool_result' | 'protocol'>;
    };
    /** What agents see instead of the original error. */
    timeout?: {
      /** Text for the agent. `{{error.message}}` is replaced with the original message. */
      message: Input<string>;
      /** `inherit` uses the `error_format` of the agent settings. Defaults to `inherit`. */
      format?: Input<'inherit' | 'tool_result' | 'protocol'>;
    };
  };
};

export type ConnectorFlow = {
  /** What agents are told, and how they see errors. */
  agent?: {
    /** Instructions sent to every agent that connects. */
    instructions?: Input<string>;
    /** `tool_result` returns errors as the result of the call, `protocol` as an MCP protocol error. Defaults to `tool_result`. */
    errorFormat?: Input<'tool_result' | 'protocol'>;
  };
  /** Runs for every call, in this order. */
  middleware?: ConnectorFlowMiddleware[];
  /** What everybody with access to the connector gets. Without it, only people in an audience get something. */
  everyone?: {
    /** Runs for every call of these people, in this order. */
    middleware?: ConnectorFlowMiddleware[];
    /** Providers and virtual tools these people get. Defaults to all of the connector. */
    providers?: {
      /** ID of the `metorial_provider` setup. */
      providerSetupId?: Ref<'provider'> | string;
      /** Key of an entry in `virtual_tools`, instead of a provider. */
      virtualTools?: Input<string>;
      /** Runs for calls of these people to this provider, in this order. */
      middleware?: ConnectorFlowMiddleware[];
    }[];
  };
  /** Groups of people who get their own tools. The first one wins where two change the same tool differently. */
  audiences?: {
    /** Name that identifies the audience for good. A new key is a new audience without grants. */
    key: Input<string>;
    /** Display name. Renaming an audience keeps its grants. */
    name: Input<string>;
    /** Runs for every call of these people, in this order. */
    middleware?: ConnectorFlowMiddleware[];
    /** Providers and virtual tools these people get. Defaults to all of the connector. */
    providers?: {
      /** ID of the `metorial_provider` setup. */
      providerSetupId?: Ref<'provider'> | string;
      /** Key of an entry in `virtual_tools`, instead of a provider. */
      virtualTools?: Input<string>;
      /** Runs for calls of these people to this provider, in this order. */
      middleware?: ConnectorFlowMiddleware[];
    }[];
  }[];
  /** Settings that apply wherever a provider is used. Providers without an entry offer everything. */
  providers?: ConnectorFlowProviders[];
  /** Tools written in code. */
  virtualTools?: ConnectorFlowVirtualTools[];
  /** Texts that agents read when they need them. */
  guides?: {
    /** Name that identifies the guide. Defaults to one made of its title. */
    key?: Input<string>;
    /** Name of the block in the dashboard. */
    label?: Input<string>;
    /** Title that agents see in the list of guides. */
    title: Input<string>;
    /** What the guide helps with. Agents see it before they open the guide. */
    summary?: Input<string>;
    /** Text that agents get when they open the guide. */
    text: Input<string>;
    /** Only for agents that have one of these. Defaults to every agent. */
    providers?: {
      /** ID of the `metorial_provider` setup. */
      providerSetupId?: Ref<'provider'> | string;
      /** Key of an entry in `virtual_tools`, instead of a provider. */
      virtualTools?: Input<string>;
    }[];
    /** Also for every agent. Defaults to `true` without `providers`. */
    agent?: Input<boolean>;
  }[];
  /** Skills shared with the people who use the connector. */
  skills?: {
    /** Name that identifies the entry. Defaults to `skill`. */
    key?: Input<string>;
    /** Name of the block in the dashboard. */
    label?: Input<string>;
    /** Skill to share. */
    skillId: Ref<'skill'> | string;
    /** Only for agents that have one of these. Defaults to every agent. */
    providers?: {
      /** ID of the `metorial_provider` setup. */
      providerSetupId?: Ref<'provider'> | string;
      /** Key of an entry in `virtual_tools`, instead of a provider. */
      virtualTools?: Input<string>;
    }[];
    /** Also for every agent. Defaults to `true` without `providers`. */
    agent?: Input<boolean>;
  }[];
  /** Replace changes from the dashboard that aren’t published. Without it, they stop the apply. */
  discardDraft?: Input<boolean>;
  /** Keys of audiences that were removed earlier and come back. Their grants from back then apply again. */
  adoptAudiences?: Input<string>[];
};

export type ConnectorArgs = {
  /** Display name, at most 255 characters. Can’t be blank. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the connector. */
  metadata?: Record<string, Input<string>>;
  /** IDs of the `metorial_provider` setups it offers. The order counts: the first one is the main one. */
  providerIds: (Ref<'provider'> | string)[];
  /** Who can connect their own accounts. `granted` limits it to the consumer groups with a `metorial_connector_personal_connection_grant`. `disabled` needs a default service account that is available to everyone for each provider. */
  personalConnectionAvailability?: Input<'everyone' | 'granted' | 'disabled'>;
  /** Middleware and audiences. Left out, the flow isn’t managed: everybody with access gets every tool, or what was set up in the dashboard. Removing it later keeps the published flow. After an import, the first plan shows the defaults that the API filled in; **View as Code** in the dashboard gives a config with all of them. */
  flow?: ConnectorFlow;
};

export interface Connector extends Resource {
  /** Display name, at most 255 characters. Can’t be blank. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the connector. */
  readonly metadata: ExpressionMap;
  /** IDs of the `metorial_provider` setups it offers. The order counts: the first one is the main one. */
  readonly providerIds: Expression<unknown>;
  /** Who can connect their own accounts. `granted` limits it to the consumer groups with a `metorial_connector_personal_connection_grant`. `disabled` needs a default service account that is available to everyone for each provider. */
  readonly personalConnectionAvailability: Expression<string>;
  /** Middleware and audiences. Left out, the flow isn’t managed: everybody with access gets every tool, or what was set up in the dashboard. Removing it later keeps the published flow. After an import, the first plan shows the defaults that the API filled in; **View as Code** in the dashboard gives a config with all of them. */
  readonly flow: Expression<unknown>;
  /** IDs of the audiences by key, also of those that were set up in the dashboard. */
  readonly audienceIds: ExpressionMap;
  /** Unique ID. */
  readonly id: Ref<'connector'>;
}

export type ConnectorAudienceGrantArgs = {
  /** ID of the connector it belongs to. */
  connectorId: Ref<'connector'> | string;
  /** Node ID of the Audience block in the connector’s flow. */
  audienceId: Input<string>;
  /** Consumer group to grant. */
  consumerGroupId: Ref<'consumer_group'> | string;
};

export interface ConnectorAudienceGrant extends Resource {
  /** ID of the connector it belongs to. */
  readonly connectorId: Ref<'connector'>;
  /** Node ID of the Audience block in the connector’s flow. */
  readonly audienceId: Expression<string>;
  /** Consumer group to grant. */
  readonly consumerGroupId: Ref<'consumer_group'>;
  /** Unique ID. */
  readonly id: Ref<'connector_audience_grant'>;
}

export type ConnectorPersonalConnectionGrantArgs = {
  /** ID of the connector it belongs to. */
  connectorId: Ref<'connector'> | string;
  /** Consumer group to grant. Pass this or `consumer_profile_id`. */
  consumerGroupId: Ref<'consumer_group'> | string;
};

export interface ConnectorPersonalConnectionGrant extends Resource {
  /** ID of the connector it belongs to. */
  readonly connectorId: Ref<'connector'>;
  /** Consumer group to grant. Pass this or `consumer_profile_id`. */
  readonly consumerGroupId: Ref<'consumer_group'>;
  /** Unique ID. */
  readonly id: Ref<'connector_personal_connection_grant'>;
}

export type ConsumerGroupArgs = {
  /** ID of the portal it belongs to. */
  portalId: Ref<'portal'> | string;
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Whether this is a default group on the portal. */
  isDefault?: Input<boolean>;
};

export interface ConsumerGroup extends Resource {
  /** ID of the portal it belongs to. */
  readonly portalId: Ref<'portal'>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Whether this is a default group on the portal. */
  readonly isDefault: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'consumer_group'>;
}

export type CustomProviderArgs = {
  /** Display name for the custom provider. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the custom provider. */
  metadata?: Record<string, Input<string>>;
} & (
  | {
      /** Connect to a remote MCP server */
      remote: {
        /** URL of the remote MCP server. */
        url: Input<string>;
        /** OAuth endpoints of the remote server, as `authorization_endpoint` and `token_endpoint` with an optional `issuer`, `userinfo_endpoint` and `registration_endpoint`. Omit to keep the current value. `null` discovers them from the server. */
        oauthConfig?: Json;
        /** MCP transport to use: `sse` (HTTP+SSE, 2024-11-05), `streamable_http` (session-based Streamable HTTP, 2025-03-26 to 2025-11-25), or `stateless` (sessionless Streamable HTTP, 2026-07-28) */
        protocol: Input<'sse' | 'streamable_http' | 'stateless'>;
      };
      function?: never;
    }
  | {
      remote?: never;
      function: {
        /** Environment variables available to the function. Defaults to none. A new version doesn’t take over those of earlier versions. */
        env?: Record<string, Input<string>>;
        /** Raise it to send a new `env`. Metorial never returns the value, so a change of it alone isn't noticed. */
        envVersion?: Input<number>;
        /** Runtime the function runs on. */
        runtime: {
          /** Node.js runtime. */
          identifier: Input<'nodejs'>;
          /** Node.js version. */
          version: Input<'24.x' | '22.x'>;
        };
      } & (
        | {
            /** Source files to deploy. */
            sourceDir: Input<string>;
            repository?: never;
          }
        | {
            sourceDir?: never;
            /** Repository the function code is deployed from. */
            repository: {
              /** Linked SCM repository to deploy, by ID. */
              repositoryId?: Input<string>;
              /** Branch to deploy. */
              branch: Input<string>;
              /** Subdirectory of the branch to deploy. */
              path?: Input<string>;
              /** URL of the Git repository to deploy. */
              url?: Input<string>;
            };
          }
      );
    }
);

export interface CustomProvider extends Resource {
  /** Display name for the custom provider. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the custom provider. */
  readonly metadata: ExpressionMap;
  /** Connect to a remote MCP server */
  readonly remote: Expression<unknown>;
  readonly function: Expression<unknown>;
  /** Unique ID. */
  readonly providerId: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'custom_provider'>;
}

export type MagicMcpEndpointArgs = {
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the endpoint. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Expose skill editing tools on this endpoint so the connecting consumer can read and edit the skills they have access to. Only connections authenticated with a magic MCP token bound to a single consumer get the tools; connections using a publishable key do not. Requires skills to be enabled for the instance and consumer skill editing to be allowed for the project. The tools disappear if either is turned off later. */
  enableSkillEditing?: Input<boolean>;
  /** Serve skills on this endpoint over MCP (the skills extension: skill:// resources, skills/list and skills/get) so the connecting consumer can read the skills they have access to. Only connections authenticated with a magic MCP token bound to a single consumer get the skills. Requires skills to be enabled for the instance. */
  enableSkillResources?: Input<boolean>;
  /** Which skills the endpoint exposes, both as skill resources and through the skill editing tools. Defaults to all skills the consumer has access to. A `selected` selection on a consumer-owned endpoint requires the project to allow skill selection. */
  skillSelection?: {
    /** Expose every skill the consumer has access to. */
    type: Input<'all' | 'selected'>;
    /** IDs of the skills to expose. */
    skillIds?: (Ref<'skill'> | string)[];
    /** IDs of the skill groups to expose. Membership is resolved on every request. */
    skillGroupIds?: (Ref<'skill_group'> | string)[];
  };
  /** What the endpoint routes to. */
  members?: {
    /** Server to route to. */
    magicMcpServerId: Ref<'magic_mcp_server'> | string;
    /** Limits which tools the provider can call. Omitted allows all tools. */
    toolFilters?: {
      type: Input<
        | 'tool_keys'
        | 'tool_categories'
        | 'tool_regex'
        | 'resource_regex'
        | 'resource_uris'
        | 'prompt_keys'
        | 'prompt_regex'
      >;
      keys?: Input<string>[];
      pattern?: Input<string>;
      uris?: Input<string>[];
    }[];
  }[];
};

export interface MagicMcpEndpoint extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the endpoint. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Expose skill editing tools on this endpoint so the connecting consumer can read and edit the skills they have access to. Only connections authenticated with a magic MCP token bound to a single consumer get the tools; connections using a publishable key do not. Requires skills to be enabled for the instance and consumer skill editing to be allowed for the project. The tools disappear if either is turned off later. */
  readonly enableSkillEditing: Expression<boolean>;
  /** Serve skills on this endpoint over MCP (the skills extension: skill:// resources, skills/list and skills/get) so the connecting consumer can read the skills they have access to. Only connections authenticated with a magic MCP token bound to a single consumer get the skills. Requires skills to be enabled for the instance. */
  readonly enableSkillResources: Expression<boolean>;
  /** Which skills the endpoint exposes, both as skill resources and through the skill editing tools. Defaults to all skills the consumer has access to. A `selected` selection on a consumer-owned endpoint requires the project to allow skill selection. */
  readonly skillSelection: Expression<unknown>;
  /** What the endpoint routes to. */
  readonly members: Expression<unknown>;
  /** URL-safe name, unique within the instance. */
  readonly slug: Expression<string>;
  /** Connection URL for the endpoint. */
  readonly url: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'magic_mcp_endpoint'>;
}

export type MagicMcpGroupArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the group. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Servers to add to the group. */
  magicMcpServerIds?: (Ref<'magic_mcp_server'> | string)[];
};

export interface MagicMcpGroup extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the group. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Servers to add to the group. */
  readonly magicMcpServerIds: Expression<unknown>;
  /** URL-safe name, unique within the instance. */
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'magic_mcp_group'>;
}

export type MagicMcpServerArgs = {
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the server. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Connector to make the server from. The server uses one of its providers. To use several, make a server for each and combine them in a `metorial_magic_mcp_endpoint`. */
  connectorId: Ref<'connector'> | string;
  /** Which `metorial_provider` setup of the connector it uses. Defaults to the first one. */
  providerSetupId?: Ref<'provider'> | string;
  /** Account the server signs in with. Removing it from the config keeps the account that is set. */
  authConfigId?: Ref<'provider_auth_config'> | string;
};

export interface MagicMcpServer extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the server. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Connector to make the server from. The server uses one of its providers. To use several, make a server for each and combine them in a `metorial_magic_mcp_endpoint`. */
  readonly connectorId: Ref<'connector'>;
  /** Which `metorial_provider` setup of the connector it uses. Defaults to the first one. */
  readonly providerSetupId: Ref<'provider'>;
  /** Account the server signs in with. Removing it from the config keeps the account that is set. */
  readonly authConfigId: Ref<'provider_auth_config'>;
  /** Connection targets for the server. */
  readonly endpoints: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'magic_mcp_server'>;
}

export type MagicMcpTokenArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the token. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Server to bind the token to. */
  magicMcpServerId?: Ref<'magic_mcp_server'> | string;
  /** Endpoint to bind the token to. */
  magicMcpEndpointId?: Ref<'magic_mcp_endpoint'> | string;
  /** Limits the token to the servers of these groups. Removing the last group makes a new token, because the old one would reach every server. */
  magicMcpGroupIds?: (Ref<'magic_mcp_group'> | string)[];
};

export interface MagicMcpToken extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the token. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Server to bind the token to. */
  readonly magicMcpServerId: Ref<'magic_mcp_server'>;
  /** Endpoint to bind the token to. */
  readonly magicMcpEndpointId: Ref<'magic_mcp_endpoint'>;
  /** Limits the token to the servers of these groups. Removing the last group makes a new token, because the old one would reach every server. */
  readonly magicMcpGroupIds: Expression<unknown>;
  /** Bearer token used against the connection API. */
  readonly secret: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'magic_mcp_token'>;
}

export type PortalArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Redirect URL patterns consumers may return to after signing in. */
  allowedRedirectUrlFilters?: {
    /** A redirect URL pattern consumers may return to after signing in. */
    url: Input<string>;
  }[];
  /** How long consumer sessions stay valid, in seconds. */
  sessionExpiryTimeInSeconds?: Input<number>;
  /** Whether consumers can create skills on the portal. */
  allowConsumerSkillAuthoring?: Input<boolean>;
  /** Whether consumers can publish skills on the portal. */
  allowConsumerSkillPublishing?: Input<boolean>;
  /** Whether consumers can see and flag their own AI gateway requests on the portal, including prompts and answers while those are stored. Defaults to `false`. */
  allowConsumerAiRequests?: Input<boolean>;
  /** `tools` lists every tool. `hybrid_readonly` and `hybrid` also list tools to search tools and run code; code can call read-only tools or every tool. `code` lists only the search and code tools. Defaults to `hybrid_readonly`. */
  toolMode?: Input<'tools' | 'hybrid_readonly' | 'hybrid' | 'code'>;
  /** Whether clients can choose another mode for their connection by adding `?tool_mode=<mode>` to the connection URL. Defaults to `true`. */
  allowClientToolMode?: Input<boolean>;
  /** Skill settings for the portal. */
  skillConfiguration?: {
    /** Whether skills on the portal can run scripts. */
    allowScripts?: Input<boolean>;
    /** File extensions skills on the portal can use, with the dot, such as `.md`. */
    allowedFileExtensions?: Input<string>[];
    /** Whether skills can use directories outside the standard layout. */
    allowNonStandardDirectories?: Input<boolean>;
  };
};

export interface Portal extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Redirect URL patterns consumers may return to after signing in. */
  readonly allowedRedirectUrlFilters: Expression<unknown>;
  /** How long consumer sessions stay valid, in seconds. */
  readonly sessionExpiryTimeInSeconds: Expression<number>;
  /** Whether consumers can create skills on the portal. */
  readonly allowConsumerSkillAuthoring: Expression<boolean>;
  /** Whether consumers can publish skills on the portal. */
  readonly allowConsumerSkillPublishing: Expression<boolean>;
  /** Whether consumers can see and flag their own AI gateway requests on the portal, including prompts and answers while those are stored. Defaults to `false`. */
  readonly allowConsumerAiRequests: Expression<boolean>;
  /** `tools` lists every tool. `hybrid_readonly` and `hybrid` also list tools to search tools and run code; code can call read-only tools or every tool. `code` lists only the search and code tools. Defaults to `hybrid_readonly`. */
  readonly toolMode: Expression<string>;
  /** Whether clients can choose another mode for their connection by adding `?tool_mode=<mode>` to the connection URL. Defaults to `true`. */
  readonly allowClientToolMode: Expression<boolean>;
  /** Skill settings for the portal. */
  readonly skillConfiguration: Expression<unknown>;
  /** URL-safe name, unique across Metorial. */
  readonly slug: Expression<string>;
  /** The MCP connection URL for the portal. */
  readonly magicMcpUrl: Expression<string>;
  /** Addresses consumers open the portal at. */
  readonly urls: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'portal'>;
}

export type PortalAccessArgs = {
  /** ID of the portal it belongs to. */
  portalId: Ref<'portal'> | string;
  /** Consumer group the rule grants access to. */
  consumerGroupId: Ref<'consumer_group'> | string;
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Longer guide shown to consumers. */
  readme?: Input<string>;
} & (
  | {
      /** Connector the group gets access to. */
      connectorId: Ref<'connector'> | string;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
      skillPluginId?: never;
      permission?: never;
    }
  | {
      connectorId?: never;
      /** Magic MCP server the rule grants access to. */
      magicMcpServerId: Ref<'magic_mcp_server'> | string;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
      skillPluginId?: never;
      permission?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      /** Skill the rule grants access to. */
      skillId: Ref<'skill'> | string;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
      skillPluginId?: never;
      /** What the group can do with the skill. */
      permission?: Input<'read' | 'write' | 'manage'>;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      /** Skill template the rule grants access to. */
      skillTemplateId: Ref<'skill_template'> | string;
      skillGroupId?: never;
      skillMarketplaceId?: never;
      skillPluginId?: never;
      permission?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      /** Skill group the rule grants access to. */
      skillGroupId: Ref<'skill_group'> | string;
      skillMarketplaceId?: never;
      skillPluginId?: never;
      /** What the group can do with the skill. */
      permission?: Input<'read' | 'write' | 'manage'>;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      /** Skill marketplace the rule grants access to. */
      skillMarketplaceId: Ref<'skill_marketplace'> | string;
      skillPluginId?: never;
      /** What the group can do with the skill. */
      permission?: Input<'read' | 'write' | 'manage'>;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      /** Skill marketplace the rule grants access to. */
      skillMarketplaceId: Ref<'skill_marketplace'> | string;
      /** Skill plugin the rule grants access to. */
      skillPluginId: Ref<'skill_plugin'> | string;
      permission?: never;
    }
);

export interface PortalAccess extends Resource {
  /** ID of the portal it belongs to. */
  readonly portalId: Ref<'portal'>;
  /** Consumer group the rule grants access to. */
  readonly consumerGroupId: Ref<'consumer_group'>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Longer guide shown to consumers. */
  readonly readme: Expression<string>;
  /** Connector the group gets access to. */
  readonly connectorId: Ref<'connector'>;
  /** Magic MCP server the rule grants access to. */
  readonly magicMcpServerId: Ref<'magic_mcp_server'>;
  /** Skill the rule grants access to. */
  readonly skillId: Ref<'skill'>;
  /** What the group can do with the skill. */
  readonly permission: Expression<string>;
  /** Skill template the rule grants access to. */
  readonly skillTemplateId: Ref<'skill_template'>;
  /** Skill group the rule grants access to. */
  readonly skillGroupId: Ref<'skill_group'>;
  /** Skill marketplace the rule grants access to. */
  readonly skillMarketplaceId: Ref<'skill_marketplace'>;
  /** Skill plugin the rule grants access to. */
  readonly skillPluginId: Ref<'skill_plugin'>;
  /** Unique ID. */
  readonly id: Ref<'portal_access'>;
}

export type PortalListingArgs = {
  /** ID of the portal it belongs to. */
  portalId: Ref<'portal'> | string;
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Longer guide shown to consumers. */
  readme?: Input<string>;
  /** Whether every consumer on the portal can find this listing in the catalog and request access. When false, only consumers who already have access through one of their groups see it. Defaults to true. */
  isDiscoverable?: Input<boolean>;
} & (
  | {
      /** Connector the listing is for. */
      connectorId: Ref<'connector'> | string;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
    }
  | {
      connectorId?: never;
      /** Magic MCP server the listing is for. */
      magicMcpServerId: Ref<'magic_mcp_server'> | string;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      /** Skill the listing is for. */
      skillId: Ref<'skill'> | string;
      skillTemplateId?: never;
      skillGroupId?: never;
      skillMarketplaceId?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      /** Skill template the listing is for. */
      skillTemplateId: Ref<'skill_template'> | string;
      skillGroupId?: never;
      skillMarketplaceId?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      /** Skill group the listing is for. */
      skillGroupId: Ref<'skill_group'> | string;
      skillMarketplaceId?: never;
    }
  | {
      connectorId?: never;
      magicMcpServerId?: never;
      skillId?: never;
      skillTemplateId?: never;
      skillGroupId?: never;
      /** Skill marketplace the listing is for. */
      skillMarketplaceId: Ref<'skill_marketplace'> | string;
    }
);

export interface PortalListing extends Resource {
  /** ID of the portal it belongs to. */
  readonly portalId: Ref<'portal'>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Longer guide shown to consumers. */
  readonly readme: Expression<string>;
  /** Whether every consumer on the portal can find this listing in the catalog and request access. When false, only consumers who already have access through one of their groups see it. Defaults to true. */
  readonly isDiscoverable: Expression<boolean>;
  /** Connector the listing is for. */
  readonly connectorId: Ref<'connector'>;
  /** Magic MCP server the listing is for. */
  readonly magicMcpServerId: Ref<'magic_mcp_server'>;
  /** Skill the listing is for. */
  readonly skillId: Ref<'skill'>;
  /** Skill template the listing is for. */
  readonly skillTemplateId: Ref<'skill_template'>;
  /** Skill group the listing is for. */
  readonly skillGroupId: Ref<'skill_group'>;
  /** Skill marketplace the listing is for. */
  readonly skillMarketplaceId: Ref<'skill_marketplace'>;
  /** Unique ID. */
  readonly id: Ref<'portal_listing'>;
}

export type ProviderArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data, to identify or organize it. */
  metadata?: Record<string, Input<string>>;
  /** ID or slug of the provider, such as `github`, or `provider_id` of a `metorial_custom_provider`. */
  providerId: Input<string>;
  /** Version of the provider to stay on. Left out, it follows the current one. */
  versionId?: Input<string>;
  /** Key of the auth method, such as `oauth`. Left out, one that fits is used. */
  authMethod?: Input<string>;
  /** Credentials it signs people in with. Left out, the default ones are used, if there are any. */
  authCredentialsId?: Ref<'provider_auth_credentials'> | string;
  /** Config it runs with. */
  configId?: Ref<'provider_config'> | string;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  toolFilters?: {
    type: Input<
      | 'tool_keys'
      | 'tool_categories'
      | 'tool_regex'
      | 'resource_regex'
      | 'resource_uris'
      | 'prompt_keys'
      | 'prompt_regex'
    >;
    keys?: Input<string>[];
    pattern?: Input<string>;
    uris?: Input<string>[];
  }[];
};

export interface Provider extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data, to identify or organize it. */
  readonly metadata: ExpressionMap;
  /** ID or slug of the provider, such as `github`, or `provider_id` of a `metorial_custom_provider`. */
  readonly providerId: Expression<string>;
  /** Version of the provider to stay on. Left out, it follows the current one. */
  readonly versionId: Expression<string>;
  /** Key of the auth method, such as `oauth`. Left out, one that fits is used. */
  readonly authMethod: Expression<string>;
  /** Credentials it signs people in with. Left out, the default ones are used, if there are any. */
  readonly authCredentialsId: Ref<'provider_auth_credentials'>;
  /** Config it runs with. */
  readonly configId: Ref<'provider_config'>;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  readonly toolFilters: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'provider'>;
}

export type ProviderAuthConfigArgs = {
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the provider auth config. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  toolFilters?: {
    type: Input<
      | 'tool_keys'
      | 'tool_categories'
      | 'tool_regex'
      | 'resource_regex'
      | 'resource_uris'
      | 'prompt_keys'
      | 'prompt_regex'
    >;
    keys?: Input<string>[];
    pattern?: Input<string>;
    uris?: Input<string>[];
  }[];
  /** ID or slug of the provider the account belongs to. */
  providerId: Input<string>;
  /** Key of the auth method, such as `api_key`. */
  authMethod: Input<string>;
  /** OAuth credentials from which matching auth input fields are inherited when omitted from `value`. */
  authCredentialsId?: Ref<'provider_auth_credentials'> | string;
  /** Tokens and other fields that the auth method asks for. */
  value: Json;
  /** Raise it to send a new `value`. Metorial never returns the value, so a change of it alone isn't noticed. */
  valueVersion?: Input<number>;
};

export interface ProviderAuthConfig extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the provider auth config. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  readonly toolFilters: Expression<unknown>;
  /** ID or slug of the provider the account belongs to. */
  readonly providerId: Expression<string>;
  /** Key of the auth method, such as `api_key`. */
  readonly authMethod: Expression<string>;
  /** OAuth credentials from which matching auth input fields are inherited when omitted from `value`. */
  readonly authCredentialsId: Ref<'provider_auth_credentials'>;
  /** Raise it to send a new `value`. Metorial never returns the value, so a change of it alone isn't noticed. */
  readonly valueVersion: Expression<number>;
  /** Unique ID. */
  readonly id: Ref<'provider_auth_config'>;
}

export type ProviderAuthCredentialsArgs = {
  /** ID or slug of the provider to create credentials for. */
  providerId: Input<string>;
  /** ID or key of the OAuth auth method to link these credentials to. Auto-selected when the provider has a single OAuth method; required when the provider has multiple. */
  authMethod?: Input<string>;
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the provider auth credentials. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Client ID of your OAuth app. */
  clientId: Input<string>;
  /** Client secret of your OAuth app. */
  clientSecret: Input<string>;
  /** Raise it to send a new `client_secret`. Metorial never returns the value, so a change of it alone isn't noticed. */
  clientSecretVersion?: Input<number>;
  /** OAuth scopes to request. Defaults to an empty list, which requests every scope the server lists for remote MCP servers. */
  scopes?: Input<string>[];
  /** Non-sensitive OAuth app configuration values defined by the auth method credentials schema. */
  credentialsConfig?: Json;
};

export interface ProviderAuthCredentials extends Resource {
  /** ID or slug of the provider to create credentials for. */
  readonly providerId: Expression<string>;
  /** ID or key of the OAuth auth method to link these credentials to. Auto-selected when the provider has a single OAuth method; required when the provider has multiple. */
  readonly authMethod: Expression<string>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the provider auth credentials. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Client ID of your OAuth app. */
  readonly clientId: Expression<string>;
  /** Raise it to send a new `client_secret`. Metorial never returns the value, so a change of it alone isn't noticed. */
  readonly clientSecretVersion: Expression<number>;
  /** OAuth scopes to request. Defaults to an empty list, which requests every scope the server lists for remote MCP servers. */
  readonly scopes: Expression<unknown>;
  /** Non-sensitive OAuth app configuration values defined by the auth method credentials schema. */
  readonly credentialsConfig: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'provider_auth_credentials'>;
}

export type ProviderConfigArgs = {
  /** ID or slug of the provider to create the config for. */
  providerId: Input<string>;
  /** Display name. */
  name?: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the provider config. Replaces existing metadata. */
  metadata?: Record<string, Input<string>>;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  toolFilters?: {
    type: Input<
      | 'tool_keys'
      | 'tool_categories'
      | 'tool_regex'
      | 'resource_regex'
      | 'resource_uris'
      | 'prompt_keys'
      | 'prompt_regex'
    >;
    keys?: Input<string>[];
    pattern?: Input<string>;
    uris?: Input<string>[];
  }[];
  /** Provider-specific configuration values */
  value: Json;
};

export interface ProviderConfig extends Resource {
  /** ID or slug of the provider to create the config for. */
  readonly providerId: Expression<string>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the provider config. Replaces existing metadata. */
  readonly metadata: ExpressionMap;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  readonly toolFilters: Expression<unknown>;
  /** Provider-specific configuration values */
  readonly value: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'provider_config'>;
}

export type ProviderServiceAccountArgs = {
  /** ID of the provider it belongs to. */
  providerSetupId: Ref<'provider'> | string;
  /** The account, for the provider of the setup. */
  authConfigId: Ref<'provider_auth_config'> | string;
  /** Display name. Consumers see it as the account’s label. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** `everyone` lets everybody with access use it. `granted` limits it to groups with a `metorial_provider_service_account_grant`. */
  availability: Input<'everyone' | 'granted'>;
  /** When `true`, consumers use this account unless they connect their own or pick another. Requires `availability` `everyone`. The previous default service account stops being the default. */
  isDefault?: Input<boolean>;
};

export interface ProviderServiceAccount extends Resource {
  /** ID of the provider it belongs to. */
  readonly providerSetupId: Ref<'provider'>;
  /** The account, for the provider of the setup. */
  readonly authConfigId: Ref<'provider_auth_config'>;
  /** Display name. Consumers see it as the account’s label. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** `everyone` lets everybody with access use it. `granted` limits it to groups with a `metorial_provider_service_account_grant`. */
  readonly availability: Expression<string>;
  /** When `true`, consumers use this account unless they connect their own or pick another. Requires `availability` `everyone`. The previous default service account stops being the default. */
  readonly isDefault: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'provider_service_account'>;
}

export type ProviderServiceAccountGrantArgs = {
  /** ID of the provider it belongs to. */
  providerSetupId: Ref<'provider'> | string;
  /** ID of the provider service account it belongs to. */
  serviceAccountId: Ref<'provider_service_account'> | string;
  /** Consumer group to grant. Pass this or `consumer_profile_id`. */
  consumerGroupId: Ref<'consumer_group'> | string;
  /** When `true`, the service account is preselected for the group’s members. Defaults to `false` on create. */
  isDefault?: Input<boolean>;
};

export interface ProviderServiceAccountGrant extends Resource {
  /** ID of the provider it belongs to. */
  readonly providerSetupId: Ref<'provider'>;
  /** ID of the provider service account it belongs to. */
  readonly serviceAccountId: Ref<'provider_service_account'>;
  /** Consumer group to grant. Pass this or `consumer_profile_id`. */
  readonly consumerGroupId: Ref<'consumer_group'>;
  /** When `true`, the service account is preselected for the group’s members. Defaults to `false` on create. */
  readonly isDefault: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'provider_service_account_grant'>;
}

export type SkillArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the skill. */
  metadata?: Record<string, Input<string>>;
  /** Client-facing skill name. Defaults to `name`. Lowercase letters, numbers, and hyphens. */
  clientName?: Input<string>;
  /** Client-facing description. */
  clientDescription?: Input<string>;
  /** License terms for the skill. */
  license?: Input<string>;
  /** Compatibility notes for the skill. */
  compatibility?: Input<string>;
  /** Custom data for the client-facing skill. */
  clientMetadata?: Json;
  /** Folder with the files of the skill. It needs a `SKILL.md`. Left out are `.git`, `node_modules`, `.DS_Store`, `.env` files and what the Metorial CLI keeps there. */
  sourceDir?: Input<string>;
};

export interface Skill extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the skill. */
  readonly metadata: ExpressionMap;
  /** Client-facing skill name. Defaults to `name`. Lowercase letters, numbers, and hyphens. */
  readonly clientName: Expression<string>;
  /** Client-facing description. */
  readonly clientDescription: Expression<string>;
  /** License terms for the skill. */
  readonly license: Expression<string>;
  /** Compatibility notes for the skill. */
  readonly compatibility: Expression<string>;
  /** Custom data for the client-facing skill. */
  readonly clientMetadata: Expression<unknown>;
  /** Folder with the files of the skill. It needs a `SKILL.md`. Left out are `.git`, `node_modules`, `.DS_Store`, `.env` files and what the Metorial CLI keeps there. */
  readonly sourceDir: Expression<string>;
  /** Hash of the files, so that a changed file shows up in the plan. */
  readonly sourceHash: Expression<string>;
  /** URL-safe name, unique within the instance. */
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill'>;
}

export type SkillConfigurationArgs = {
  /** Allow skills to run scripts. */
  allowScripts?: Input<boolean>;
  /** File extensions skills may use, with the dot, such as `.md`. */
  allowedFileExtensions?: Input<string>[];
  /** Allow skills to write outside the standard directories. */
  allowNonStandardDirectories?: Input<boolean>;
  /** How security reviews affect distribution: `warn` flags failing skills, `block` withholds them from syncs and exports. The strictest policy of all applicable configurations wins. */
  securityReviewPolicy?: Input<'off' | 'warn' | 'block'>;
};

export interface SkillConfiguration extends Resource {
  /** Allow skills to run scripts. */
  readonly allowScripts: Expression<boolean>;
  /** File extensions skills may use, with the dot, such as `.md`. */
  readonly allowedFileExtensions: Expression<unknown>;
  /** Allow skills to write outside the standard directories. */
  readonly allowNonStandardDirectories: Expression<boolean>;
  /** How security reviews affect distribution: `warn` flags failing skills, `block` withholds them from syncs and exports. The strictest policy of all applicable configurations wins. */
  readonly securityReviewPolicy: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_configuration'>;
}

export type SkillGroupArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. */
  description?: Input<string>;
  /** Custom data to identify or organize the skill group. */
  metadata?: Record<string, Input<string>>;
  /** Skills to add to the group, by ID. */
  skillIds?: (Ref<'skill'> | string)[];
  /** Allow consumers to assign their skills to the group. */
  allowConsumerSkillAssignment?: Input<boolean>;
};

export interface SkillGroup extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the skill group. */
  readonly metadata: ExpressionMap;
  /** Skills to add to the group, by ID. */
  readonly skillIds: Expression<unknown>;
  /** Allow consumers to assign their skills to the group. */
  readonly allowConsumerSkillAssignment: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'skill_group'>;
}

export type SkillMarketplaceArgs = {
  /** Display name. */
  name: Input<string>;
  /** Free-text description. `null` clears it. */
  description?: Input<string>;
  /** Skill configuration for the marketplace, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  skillConfigurationId?: Ref<'skill_configuration'> | string;
  /** How syncs reach linked repositories. `pull_request` opens a pull request, `default_branch` pushes directly. */
  repositoryAccessMode?: Input<'pull_request' | 'default_branch'>;
  /** Merge or push even when the repository changed unexpectedly. */
  forceMergeOrPush?: Input<boolean>;
  /** Merge pull requests before checks pass. Only applies to `pull_request` mode. */
  mergeBeforeChecksPass?: Input<boolean>;
};

export interface SkillMarketplace extends Resource {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. `null` clears it. */
  readonly description: Expression<string>;
  /** Skill configuration for the marketplace, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  readonly skillConfigurationId: Ref<'skill_configuration'>;
  /** How syncs reach linked repositories. `pull_request` opens a pull request, `default_branch` pushes directly. */
  readonly repositoryAccessMode: Expression<string>;
  /** Merge or push even when the repository changed unexpectedly. */
  readonly forceMergeOrPush: Expression<boolean>;
  /** Merge pull requests before checks pass. Only applies to `pull_request` mode. */
  readonly mergeBeforeChecksPass: Expression<boolean>;
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_marketplace'>;
}

export type SkillMarketplacePluginArgs = {
  /** ID of the skill marketplace it belongs to. */
  skillMarketplaceId: Ref<'skill_marketplace'> | string;
  /** Skill plugin to add to the marketplace, by ID. */
  skillPluginId: Ref<'skill_plugin'> | string;
  /** Skill configuration for the plugin link, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  skillConfigurationId?: Ref<'skill_configuration'> | string;
  /** Slug identifying the plugin in the marketplace. Defaults to the plugin name. */
  identifier?: Input<string>;
};

export interface SkillMarketplacePlugin extends Resource {
  /** ID of the skill marketplace it belongs to. */
  readonly skillMarketplaceId: Ref<'skill_marketplace'>;
  /** Skill plugin to add to the marketplace, by ID. */
  readonly skillPluginId: Ref<'skill_plugin'>;
  /** Skill configuration for the plugin link, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  readonly skillConfigurationId: Ref<'skill_configuration'>;
  /** Slug identifying the plugin in the marketplace. Defaults to the plugin name. */
  readonly identifier: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_marketplace_plugin'>;
}

export type SkillPluginArgs = {
  /** The plugin name. Required unless skill_group_id is set, in which case it defaults to the group name. */
  name?: Input<string>;
  /** Free-text description. `null` clears it. */
  description?: Input<string>;
  /** Longer description shown on the marketplace. `null` clears it. */
  longDescription?: Input<string>;
  /** Category for grouping plugins on the marketplace. `null` clears it. */
  category?: Input<string>;
  /** Skill configuration for the plugin, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  skillConfigurationId?: Ref<'skill_configuration'> | string;
  /** Creates the plugin from a skill group. The group's skills are synced into the plugin automatically and cannot be edited on the plugin directly. Name and description are copied from the group once and can be changed afterwards. */
  skillGroupId?: Ref<'skill_group'> | string;
};

export interface SkillPlugin extends Resource {
  /** The plugin name. Required unless skill_group_id is set, in which case it defaults to the group name. */
  readonly name: Expression<string>;
  /** Free-text description. `null` clears it. */
  readonly description: Expression<string>;
  /** Longer description shown on the marketplace. `null` clears it. */
  readonly longDescription: Expression<string>;
  /** Category for grouping plugins on the marketplace. `null` clears it. */
  readonly category: Expression<string>;
  /** Skill configuration for the plugin, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  readonly skillConfigurationId: Ref<'skill_configuration'>;
  /** Creates the plugin from a skill group. The group's skills are synced into the plugin automatically and cannot be edited on the plugin directly. Name and description are copied from the group once and can be changed afterwards. */
  readonly skillGroupId: Ref<'skill_group'>;
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_plugin'>;
}

export type SkillPluginSkillArgs = {
  /** ID of the skill plugin it belongs to. */
  skillPluginId: Ref<'skill_plugin'> | string;
  /** Skill to add to the plugin, by ID. */
  skillId: Ref<'skill'> | string;
  /** Slug identifying the skill in the plugin. Defaults to the skill name. */
  identifier?: Input<string>;
  /** Client-facing skill name. `null` clears it. */
  clientName?: Input<string>;
  /** Client-facing description. `null` clears it. */
  clientDescription?: Input<string>;
  /** Custom data for the client-facing skill. `null` clears it. */
  clientMetadata?: Json;
  /** License terms for the skill. `null` clears it. */
  license?: Input<string>;
  /** Compatibility notes for the skill. `null` clears it. */
  compatibility?: Input<string>;
  /** Skill configuration for the plugin skill, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  skillConfigurationId?: Ref<'skill_configuration'> | string;
};

export interface SkillPluginSkill extends Resource {
  /** ID of the skill plugin it belongs to. */
  readonly skillPluginId: Ref<'skill_plugin'>;
  /** Skill to add to the plugin, by ID. */
  readonly skillId: Ref<'skill'>;
  /** Slug identifying the skill in the plugin. Defaults to the skill name. */
  readonly identifier: Expression<string>;
  /** Client-facing skill name. `null` clears it. */
  readonly clientName: Expression<string>;
  /** Client-facing description. `null` clears it. */
  readonly clientDescription: Expression<string>;
  /** Custom data for the client-facing skill. `null` clears it. */
  readonly clientMetadata: Expression<unknown>;
  /** License terms for the skill. `null` clears it. */
  readonly license: Expression<string>;
  /** Compatibility notes for the skill. `null` clears it. */
  readonly compatibility: Expression<string>;
  /** Skill configuration for the plugin skill, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  readonly skillConfigurationId: Ref<'skill_configuration'>;
  /** Unique ID. */
  readonly id: Ref<'skill_plugin_skill'>;
}

export type ConnectorDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      name?: never;
    }
  | {
      id?: never;
      /** Display name, at most 255 characters. Can’t be blank. */
      name: Input<string>;
    }
);

export interface ConnectorData {
  /** Display name, at most 255 characters. Can’t be blank. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the connector. */
  readonly metadata: ExpressionMap;
  /** IDs of the `metorial_provider` setups it offers. The order counts: the first one is the main one. */
  readonly providerIds: Expression<unknown>;
  /** Who can connect their own accounts. `granted` limits it to the consumer groups with a `metorial_connector_personal_connection_grant`. `disabled` needs a default service account that is available to everyone for each provider. */
  readonly personalConnectionAvailability: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'connector'>;
}

export type ConsumerGroupDataArgs = {
  /** ID of the portal it belongs to. */
  portalId: Ref<'portal'> | string;
} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      name?: never;
    }
  | {
      id?: never;
      /** Display name. */
      name: Input<string>;
    }
);

export interface ConsumerGroupData {
  /** ID of the portal it belongs to. */
  readonly portalId: Ref<'portal'>;
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Whether this is a default group on the portal. */
  readonly isDefault: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'consumer_group'>;
}

export type PortalDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      slug?: never;
    }
  | {
      id?: never;
      /** URL-safe name, unique across Metorial. */
      slug: Input<string>;
    }
);

export interface PortalData {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Redirect URL patterns consumers may return to after signing in. */
  readonly allowedRedirectUrlFilters: Expression<unknown>;
  /** How long consumer sessions stay valid, in seconds. */
  readonly sessionExpiryTimeInSeconds: Expression<number>;
  /** Whether consumers can create skills on the portal. */
  readonly allowConsumerSkillAuthoring: Expression<boolean>;
  /** Whether consumers can publish skills on the portal. */
  readonly allowConsumerSkillPublishing: Expression<boolean>;
  /** Whether consumers can see and flag their own AI gateway requests on the portal, including prompts and answers while those are stored. Defaults to `false`. */
  readonly allowConsumerAiRequests: Expression<boolean>;
  /** `tools` lists every tool. `hybrid_readonly` and `hybrid` also list tools to search tools and run code; code can call read-only tools or every tool. `code` lists only the search and code tools. Defaults to `hybrid_readonly`. */
  readonly toolMode: Expression<string>;
  /** Whether clients can choose another mode for their connection by adding `?tool_mode=<mode>` to the connection URL. Defaults to `true`. */
  readonly allowClientToolMode: Expression<boolean>;
  /** Skill settings for the portal. */
  readonly skillConfiguration: Expression<unknown>;
  /** URL-safe name, unique across Metorial. */
  readonly slug: Expression<string>;
  /** The MCP connection URL for the portal. */
  readonly magicMcpUrl: Expression<string>;
  /** Addresses consumers open the portal at. */
  readonly urls: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'portal'>;
}

export type ProviderDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      name?: never;
    }
  | {
      id?: never;
      /** Display name. */
      name: Input<string>;
    }
);

export interface ProviderData {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data, to identify or organize it. */
  readonly metadata: ExpressionMap;
  /** ID or slug of the provider, such as `github`, or `provider_id` of a `metorial_custom_provider`. */
  readonly providerId: Expression<string>;
  /** Version of the provider to stay on. Left out, it follows the current one. */
  readonly versionId: Expression<string>;
  /** Key of the auth method, such as `oauth`. Left out, one that fits is used. */
  readonly authMethod: Expression<string>;
  /** Credentials it signs people in with. Left out, the default ones are used, if there are any. */
  readonly authCredentialsId: Expression<string>;
  /** Config it runs with. */
  readonly configId: Expression<string>;
  /** Limits which tools the provider can call. Omitted allows all tools. */
  readonly toolFilters: Expression<unknown>;
  /** Unique ID. */
  readonly id: Ref<'provider'>;
}

export type SkillDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      slug?: never;
    }
  | {
      id?: never;
      /** URL-safe name, unique within the instance. */
      slug: Input<string>;
    }
);

export interface SkillData {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the skill. */
  readonly metadata: ExpressionMap;
  /** Client-facing skill name. Defaults to `name`. Lowercase letters, numbers, and hyphens. */
  readonly clientName: Expression<string>;
  /** Client-facing description. */
  readonly clientDescription: Expression<string>;
  /** License terms for the skill. */
  readonly license: Expression<string>;
  /** Compatibility notes for the skill. */
  readonly compatibility: Expression<string>;
  /** Custom data for the client-facing skill. */
  readonly clientMetadata: Expression<unknown>;
  /** URL-safe name, unique within the instance. */
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill'>;
}

export type SkillGroupDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      name?: never;
    }
  | {
      id?: never;
      /** Display name. */
      name: Input<string>;
    }
);

export interface SkillGroupData {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. */
  readonly description: Expression<string>;
  /** Custom data to identify or organize the skill group. */
  readonly metadata: ExpressionMap;
  /** Skills to add to the group, by ID. */
  readonly skillIds: Expression<unknown>;
  /** Allow consumers to assign their skills to the group. */
  readonly allowConsumerSkillAssignment: Expression<boolean>;
  /** Unique ID. */
  readonly id: Ref<'skill_group'>;
}

export type SkillMarketplaceDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      slug?: never;
      name?: never;
    }
  | { id?: never; slug: Input<string>; name?: never }
  | {
      id?: never;
      slug?: never;
      /** Display name. */
      name: Input<string>;
    }
);

export interface SkillMarketplaceData {
  /** Display name. */
  readonly name: Expression<string>;
  /** Free-text description. `null` clears it. */
  readonly description: Expression<string>;
  /** Skill configuration for the marketplace, by ID. It can only tighten the default configuration, which always applies. `null` sets no configuration of its own. */
  readonly skillConfigurationId: Expression<string>;
  /** How syncs reach linked repositories. `pull_request` opens a pull request, `default_branch` pushes directly. */
  readonly repositoryAccessMode: Expression<string>;
  /** Merge or push even when the repository changed unexpectedly. */
  readonly forceMergeOrPush: Expression<boolean>;
  /** Merge pull requests before checks pass. Only applies to `pull_request` mode. */
  readonly mergeBeforeChecksPass: Expression<boolean>;
  readonly slug: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_marketplace'>;
}

export type SkillTemplateDataArgs = {} & (
  | {
      /** Unique ID. */
      id: Input<string>;
      name?: never;
    }
  | { id?: never; name: Input<string> }
);

export interface SkillTemplateData {
  readonly owner: Expression<string>;
  readonly slug: Expression<string>;
  readonly name: Expression<string>;
  readonly description: Expression<string>;
  readonly storeId: Expression<string>;
  /** Unique ID. */
  readonly id: Ref<'skill_template'>;
}

export interface Resources {
  /** A connector is what you offer people: one or more provider setups, who can use them, and the flow that shapes their tools. Accounts belong to the setups, so people connect once for every connector that has the same setup. */
  connector(name: string, args: ConnectorArgs, options?: ResourceOptions): Connector;
  /** An audience grant puts a consumer group into an audience of a connector’s flow. Members get the providers and tools behind that audience’s Audience blocks. */
  connectorAudienceGrant(
    name: string,
    args: ConnectorAudienceGrantArgs,
    options?: ResourceOptions
  ): ConnectorAudienceGrant;
  /** Lets a consumer group connect their own accounts to the providers of a connector. It applies while `personal_connection_availability` of the connector is `granted`. */
  connectorPersonalConnectionGrant(
    name: string,
    args: ConnectorPersonalConnectionGrantArgs,
    options?: ResourceOptions
  ): ConnectorPersonalConnectionGrant;
  /** A portal consumer group is a set of consumers on a portal. Groups decide which listings each consumer sees. */
  consumerGroup(
    name: string,
    args: ConsumerGroupArgs,
    options?: ResourceOptions
  ): ConsumerGroup;
  /** A provider of your own: a remote MCP server or a function. Set it up with `metorial_provider` to use it. */
  customProvider(
    name: string,
    args: CustomProviderArgs,
    options?: ResourceOptions
  ): CustomProvider;
  /** A magic MCP endpoint is one connection URL that routes to several members, each a magic MCP server the endpoint exposes tools from. */
  magicMcpEndpoint(
    name: string,
    args: MagicMcpEndpointArgs,
    options?: ResourceOptions
  ): MagicMcpEndpoint;
  /** A magic MCP group is a set of magic MCP servers that a token can be scoped to. */
  magicMcpGroup(
    name: string,
    args: MagicMcpGroupArgs,
    options?: ResourceOptions
  ): MagicMcpGroup;
  /** A magic MCP server is a stable MCP entrypoint with its own providers and tool filters. Servers can be grouped and bound to tokens, or combined behind an endpoint. */
  magicMcpServer(
    name: string,
    args: MagicMcpServerArgs,
    options?: ResourceOptions
  ): MagicMcpServer;
  /** A magic MCP token is a credential that authorizes access to magic MCP servers and endpoints. */
  magicMcpToken(
    name: string,
    args: MagicMcpTokenArgs,
    options?: ResourceOptions
  ): MagicMcpToken;
  /** A portal is a branded catalog of connectors and skills for the people you share them with. Each portal has its own people, groups and access rules. */
  portal(name: string, args: PortalArgs, options?: ResourceOptions): Portal;
  /** Gives a consumer group access to one thing in a portal, such as a connector or a skill. */
  portalAccess(name: string, args: PortalAccessArgs, options?: ResourceOptions): PortalAccess;
  /** A portal listing is the shared catalog entry for one connector, server, skill, or skill set on a portal. Access rules decide which consumer groups see it. */
  portalListing(
    name: string,
    args: PortalListingArgs,
    options?: ResourceOptions
  ): PortalListing;
  /** How a provider is set up: which one, and with which credentials, config and tools. Connectors offer it to people. */
  provider(name: string, args: ProviderArgs, options?: ResourceOptions): Provider;
  /** An account at a provider, such as an API key that a team shares. */
  providerAuthConfig(
    name: string,
    args: ProviderAuthConfigArgs,
    options?: ResourceOptions
  ): ProviderAuthConfig;
  /** Provider auth credentials are an OAuth app registration used with a provider: a client ID, a client secret, and scopes. */
  providerAuthCredentials(
    name: string,
    args: ProviderAuthCredentialsArgs,
    options?: ResourceOptions
  ): ProviderAuthCredentials;
  /** A provider config is a set of configuration values for a provider. It holds values directly or references a config vault. */
  providerConfig(
    name: string,
    args: ProviderConfigArgs,
    options?: ResourceOptions
  ): ProviderConfig;
  /** An account that people share instead of connecting their own. */
  providerServiceAccount(
    name: string,
    args: ProviderServiceAccountArgs,
    options?: ResourceOptions
  ): ProviderServiceAccount;
  /** Lets a consumer group use a service account with availability `granted`. */
  providerServiceAccountGrant(
    name: string,
    args: ProviderServiceAccountGrantArgs,
    options?: ResourceOptions
  ): ProviderServiceAccountGrant;
  /** A skill is a reusable composition of provider and integration capabilities. */
  skill(name: string, args: SkillArgs, options?: ResourceOptions): Skill;
  /** A skill configuration is a profile controlling how skills execute. */
  skillConfiguration(
    name: string,
    args: SkillConfigurationArgs,
    options?: ResourceOptions
  ): SkillConfiguration;
  /** A skill group is a reusable collection of skills. */
  skillGroup(name: string, args: SkillGroupArgs, options?: ResourceOptions): SkillGroup;
  /** A skill marketplace is a curated collection of skill plugins. */
  skillMarketplace(
    name: string,
    args: SkillMarketplaceArgs,
    options?: ResourceOptions
  ): SkillMarketplace;
  /** A skill marketplace plugin is one plugin in a skill marketplace. */
  skillMarketplacePlugin(
    name: string,
    args: SkillMarketplacePluginArgs,
    options?: ResourceOptions
  ): SkillMarketplacePlugin;
  /** A skill plugin is a set of skills distributed through a skill marketplace. */
  skillPlugin(name: string, args: SkillPluginArgs, options?: ResourceOptions): SkillPlugin;
  /** A skill plugin skill is one skill in a skill plugin. */
  skillPluginSkill(
    name: string,
    args: SkillPluginSkillArgs,
    options?: ResourceOptions
  ): SkillPluginSkill;
}

export interface DataSources {
  /** A connector is what you offer people: one or more provider setups, who can use them, and the flow that shapes their tools. Accounts belong to the setups, so people connect once for every connector that has the same setup. */
  connector(name: string, args: ConnectorDataArgs): ConnectorData;
  /** A portal consumer group is a set of consumers on a portal. Groups decide which listings each consumer sees. */
  consumerGroup(name: string, args: ConsumerGroupDataArgs): ConsumerGroupData;
  /** A portal is a branded catalog of connectors and skills for the people you share them with. Each portal has its own people, groups and access rules. */
  portal(name: string, args: PortalDataArgs): PortalData;
  /** A provider that was set up elsewhere, for example in the dashboard. */
  provider(name: string, args: ProviderDataArgs): ProviderData;
  /** A skill is a reusable composition of provider and integration capabilities. */
  skill(name: string, args: SkillDataArgs): SkillData;
  /** A skill group is a reusable collection of skills. */
  skillGroup(name: string, args: SkillGroupDataArgs): SkillGroupData;
  /** A skill marketplace is a curated collection of skill plugins. */
  skillMarketplace(name: string, args: SkillMarketplaceDataArgs): SkillMarketplaceData;
  /** A skill template is a reusable starting point for creating skills. */
  skillTemplate(name: string, args: SkillTemplateDataArgs): SkillTemplateData;
}
