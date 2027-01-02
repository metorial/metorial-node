import { withRecordValues } from '../../../../../../recordValues';
import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowConfigPreviewOutput = {
  object: 'connector.flow.config_preview';
  connectorId: string;
  config: {
    agent?:
      | {
          instructions?: string | undefined;
          errorFormat?: 'tool_result' | 'protocol' | undefined;
        }
      | undefined;
    middleware?:
      | (
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'access_check';
              accessCheck: { source: string; timeoutMs?: number | undefined };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'rate_limit';
              rateLimit: {
                scope: 'integration' | 'consumer' | 'tool' | 'consumer_tool';
                limit: number;
                windowSeconds: number;
                whenExceeded?: 'reject' | 'wait' | undefined;
                count?: 'all' | 'writes' | undefined;
              };
              onError?:
                | {
                    rateLimited?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'redact_secrets';
              redactSecrets: {
                direction?: 'request' | 'result' | 'both' | undefined;
                secrets?: boolean | undefined;
                pii?: boolean | undefined;
                patterns?: { name: string; pattern: string }[] | undefined;
                action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                allowEmailDomains?: string[] | undefined;
              };
              onError?:
                | {
                    guardrailBlocked?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'content_guard';
              contentGuard: {
                direction?: 'request' | 'result' | 'both' | undefined;
                rulesets: (
                  'prompt_injection' | 'sql_write' | 'shell' | 'exfiltration'
                )[];
                patterns?: { name: string; pattern: string }[] | undefined;
                action?: 'block' | 'alert' | undefined;
              };
              onError?:
                | {
                    guardrailBlocked?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'validate_args';
              validateArgs: {
                rules: (
                  | { check: 'starts_with'; param: string; value: string }
                  | { check: 'not_contains'; param: string; value: string }
                  | { check: 'one_of'; param: string; values: string[] }
                  | { check: 'max_length'; param: string; max: number }
                  | { check: 'matches'; param: string; pattern: string }
                  | {
                      check: 'condition';
                      condition: string;
                      message?: string | undefined;
                    }
                )[];
              };
              onError?:
                | {
                    validationFailed?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              type: 'filter_tools';
              filterTools: {
                show?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                      | {
                          type: 'tool_annotation';
                          annotation:
                            | 'read_only'
                            | 'destructive'
                            | 'idempotent'
                            | 'open_world';
                        }
                    )[]
                  | undefined;
                hide?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                      | {
                          type: 'tool_annotation';
                          annotation:
                            | 'read_only'
                            | 'destructive'
                            | 'idempotent'
                            | 'open_world';
                        }
                    )[]
                  | undefined;
                condition?: string | undefined;
                source?: string | undefined;
                timeoutMs?: number | undefined;
              };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'set_args';
              setArgs: {
                values: {
                  param: string;
                  value: any;
                  mode?: 'default' | 'override' | undefined;
                }[];
              };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'transform';
              transform: {
                source: string;
                timeoutMs?: number | undefined;
                onFailure?: 'fail' | 'continue' | undefined;
              };
              onError?:
                | {
                    codeError?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'trim_result';
              trimResult: {
                maxChars?: number | undefined;
                dropFields?: string[] | undefined;
              };
            }
        )[]
      | undefined;
    everyone?:
      | {
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
                middleware?:
                  | (
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'access_check';
                          accessCheck: {
                            source: string;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'rate_limit';
                          rateLimit: {
                            scope:
                              | 'integration'
                              | 'consumer'
                              | 'tool'
                              | 'consumer_tool';
                            limit: number;
                            windowSeconds: number;
                            whenExceeded?: 'reject' | 'wait' | undefined;
                            count?: 'all' | 'writes' | undefined;
                          };
                          onError?:
                            | {
                                rateLimited?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'redact_secrets';
                          redactSecrets: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            secrets?: boolean | undefined;
                            pii?: boolean | undefined;
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?:
                              'mask' | 'hash' | 'remove' | 'block' | undefined;
                            allowEmailDomains?: string[] | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'content_guard';
                          contentGuard: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            rulesets: (
                              | 'prompt_injection'
                              | 'sql_write'
                              | 'shell'
                              | 'exfiltration'
                            )[];
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?: 'block' | 'alert' | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'validate_args';
                          validateArgs: {
                            rules: (
                              | {
                                  check: 'starts_with';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'not_contains';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'one_of';
                                  param: string;
                                  values: string[];
                                }
                              | {
                                  check: 'max_length';
                                  param: string;
                                  max: number;
                                }
                              | {
                                  check: 'matches';
                                  param: string;
                                  pattern: string;
                                }
                              | {
                                  check: 'condition';
                                  condition: string;
                                  message?: string | undefined;
                                }
                            )[];
                          };
                          onError?:
                            | {
                                validationFailed?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          type: 'filter_tools';
                          filterTools: {
                            show?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            hide?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            condition?: string | undefined;
                            source?: string | undefined;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'set_args';
                          setArgs: {
                            values: {
                              param: string;
                              value: any;
                              mode?: 'default' | 'override' | undefined;
                            }[];
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'transform';
                          transform: {
                            source: string;
                            timeoutMs?: number | undefined;
                            onFailure?: 'fail' | 'continue' | undefined;
                          };
                          onError?:
                            | {
                                codeError?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'trim_result';
                          trimResult: {
                            maxChars?: number | undefined;
                            dropFields?: string[] | undefined;
                          };
                        }
                    )[]
                  | undefined;
              }[]
            | undefined;
        }
      | undefined;
    audiences?:
      | {
          key: string;
          name: string;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
                middleware?:
                  | (
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'access_check';
                          accessCheck: {
                            source: string;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'rate_limit';
                          rateLimit: {
                            scope:
                              | 'integration'
                              | 'consumer'
                              | 'tool'
                              | 'consumer_tool';
                            limit: number;
                            windowSeconds: number;
                            whenExceeded?: 'reject' | 'wait' | undefined;
                            count?: 'all' | 'writes' | undefined;
                          };
                          onError?:
                            | {
                                rateLimited?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'redact_secrets';
                          redactSecrets: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            secrets?: boolean | undefined;
                            pii?: boolean | undefined;
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?:
                              'mask' | 'hash' | 'remove' | 'block' | undefined;
                            allowEmailDomains?: string[] | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'content_guard';
                          contentGuard: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            rulesets: (
                              | 'prompt_injection'
                              | 'sql_write'
                              | 'shell'
                              | 'exfiltration'
                            )[];
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?: 'block' | 'alert' | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'validate_args';
                          validateArgs: {
                            rules: (
                              | {
                                  check: 'starts_with';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'not_contains';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'one_of';
                                  param: string;
                                  values: string[];
                                }
                              | {
                                  check: 'max_length';
                                  param: string;
                                  max: number;
                                }
                              | {
                                  check: 'matches';
                                  param: string;
                                  pattern: string;
                                }
                              | {
                                  check: 'condition';
                                  condition: string;
                                  message?: string | undefined;
                                }
                            )[];
                          };
                          onError?:
                            | {
                                validationFailed?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          type: 'filter_tools';
                          filterTools: {
                            show?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            hide?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            condition?: string | undefined;
                            source?: string | undefined;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'set_args';
                          setArgs: {
                            values: {
                              param: string;
                              value: any;
                              mode?: 'default' | 'override' | undefined;
                            }[];
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'transform';
                          transform: {
                            source: string;
                            timeoutMs?: number | undefined;
                            onFailure?: 'fail' | 'continue' | undefined;
                          };
                          onError?:
                            | {
                                codeError?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'trim_result';
                          trimResult: {
                            maxChars?: number | undefined;
                            dropFields?: string[] | undefined;
                          };
                        }
                    )[]
                  | undefined;
              }[]
            | undefined;
        }[]
      | undefined;
    providers?:
      | {
          integrationProviderId?: string | undefined;
          integrationId?: string | undefined;
          label?: string | undefined;
          tools?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'tool_keys'; keys: string[] }
                  | { type: 'tool_categories'; keys: string[] }
                  | { type: 'tool_regex'; pattern: string }
                )[];
                exclude?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                    )[]
                  | undefined;
              }
            | undefined;
          prompts?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'prompt_keys'; keys: string[] }
                  | { type: 'prompt_regex'; pattern: string }
                )[];
                exclude?:
                  | (
                      | { type: 'prompt_keys'; keys: string[] }
                      | { type: 'prompt_regex'; pattern: string }
                    )[]
                  | undefined;
              }
            | undefined;
          resources?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'resource_regex'; pattern: string }
                  | { type: 'resource_uris'; uris: string[] }
                )[];
                exclude?:
                  | (
                      | { type: 'resource_regex'; pattern: string }
                      | { type: 'resource_uris'; uris: string[] }
                    )[]
                  | undefined;
              }
            | undefined;
          overrides?:
            | Record<
                string,
                {
                  name?: string | undefined;
                  description?: string | undefined;
                  instructions?: string[] | undefined;
                  pinnedArgs?: Record<string, any> | undefined;
                }
              >
            | undefined;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          onError?:
            | {
                providerError?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
                timeout?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
              }
            | undefined;
        }[]
      | undefined;
    virtualTools?:
      | {
          key: string;
          label?: string | undefined;
          source: string;
          timeoutMs?: number | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
              }[]
            | undefined;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          onError?:
            | {
                codeError?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
                timeout?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
              }
            | undefined;
        }[]
      | undefined;
    guides?:
      | {
          key?: string | undefined;
          label?: string | undefined;
          title: string;
          summary?: string | undefined;
          text: string;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
              }[]
            | undefined;
          agent?: boolean | undefined;
        }[]
      | undefined;
    skills?:
      | {
          key?: string | undefined;
          label?: string | undefined;
          skillId: string;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
              }[]
            | undefined;
          agent?: boolean | undefined;
        }[]
      | undefined;
  } | null;
  hasChanges: boolean;
  canPublish: boolean;
  problems: {
    object: 'connector.flow.config.problem';
    severity: 'error' | 'warning';
    code: string;
    message: string;
    path: string | null;
  }[];
  diff: {
    breaking: boolean;
    changes: {
      kind:
        | 'audience_added'
        | 'audience_removed'
        | 'slot_added'
        | 'slot_removed'
        | 'tool_added'
        | 'tool_removed'
        | 'tool_renamed'
        | 'tool_schema_changed'
        | 'protective_removed';
      breaking: boolean;
      audienceId: string | null;
      audienceName: string | null;
      integrationProviderId: string | null;
      tool: Record<string, any> | null;
      exposedName: string | null;
      from: string | null;
      to: string | null;
      schemaChanges:
        | {
            field: 'input' | 'output';
            path: string;
            change:
              | 'property_added'
              | 'property_removed'
              | 'property_required'
              | 'property_optional'
              | 'type_changed'
              | 'schema_changed';
            breaking: boolean;
          }[]
        | null;
    }[];
  } | null;
  impact: {
    object: 'connector.flow.publish_impact';
    groups: {
      object: 'connector.flow.publish_impact.group';
      connectorId: string;
      consumerGroupId: string | null;
      consumerGroupName: string | null;
      audienceIdsBefore: string[];
      audienceIdsAfter: string[];
      integrationProviderIdsGained: string[];
      integrationProviderIdsLost: string[];
      toolsGained: string[];
      toolsLost: string[];
    }[];
    entitlementsAffected: number;
    accountsBecomingMissing: number;
    accountsBecomingDormant: number;
    accountsStillUsedElsewhere: number;
    truncated: boolean;
  } | null;
  adoptionRequired: {
    object: 'connector.flow.config_preview.adoption';
    audienceKey: string;
    audienceId: string;
    grantCount: number;
    consumerGroupCount: number;
  }[];
  audienceIds: Record<string, string>;
  hasUnpublishedChanges: boolean;
};

let mapManagementInstanceConnectorsFlowConfigPreviewOutputBase =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowConfigPreviewOutput>(
    [
      'connector_id',
      [
        'config',
        0,
        [
          1,
          [
            ['agent', 0, [1, ['error_format']]],
            [
              'middleware',
              0,
              [
                2,
                [
                  3,
                  [
                    [
                      0,
                      [
                        1,
                        [
                          ['access_check', 1, [1, ['timeout_ms']]],
                          [
                            'rate_limit',
                            1,
                            [1, ['window_seconds', 'when_exceeded']]
                          ],
                          ['on_error', 1, [1, ['code_error']]],
                          ['redact_secrets', 1, [1, ['allow_email_domains']]],
                          'content_guard',
                          'validate_args',
                          ['filter_tools', 1, [1, ['timeout_ms']]],
                          'set_args',
                          ['transform', 0, [1, ['timeout_ms', 'on_failure']]],
                          ['trim_result', 1, [1, ['max_chars', 'drop_fields']]]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'everyone',
              0,
              [
                1,
                [
                  [
                    'middleware',
                    0,
                    [
                      2,
                      [
                        3,
                        [
                          [
                            0,
                            [
                              1,
                              [
                                ['access_check', 1, [1, ['timeout_ms']]],
                                [
                                  'rate_limit',
                                  1,
                                  [1, ['window_seconds', 'when_exceeded']]
                                ],
                                ['on_error', 1, [1, ['code_error']]],
                                [
                                  'redact_secrets',
                                  1,
                                  [1, ['allow_email_domains']]
                                ],
                                'content_guard',
                                'validate_args',
                                ['filter_tools', 1, [1, ['timeout_ms']]],
                                'set_args',
                                [
                                  'transform',
                                  0,
                                  [1, ['timeout_ms', 'on_failure']]
                                ],
                                [
                                  'trim_result',
                                  1,
                                  [1, ['max_chars', 'drop_fields']]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    'providers',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'integration_provider_id',
                          'integration_id',
                          'virtual_tools',
                          [
                            'middleware',
                            0,
                            [
                              2,
                              [
                                3,
                                [
                                  [
                                    0,
                                    [
                                      1,
                                      [
                                        [
                                          'access_check',
                                          1,
                                          [1, ['timeout_ms']]
                                        ],
                                        [
                                          'rate_limit',
                                          1,
                                          [
                                            1,
                                            ['window_seconds', 'when_exceeded']
                                          ]
                                        ],
                                        ['on_error', 1, [1, ['code_error']]],
                                        [
                                          'redact_secrets',
                                          1,
                                          [1, ['allow_email_domains']]
                                        ],
                                        'content_guard',
                                        'validate_args',
                                        [
                                          'filter_tools',
                                          1,
                                          [1, ['timeout_ms']]
                                        ],
                                        'set_args',
                                        [
                                          'transform',
                                          0,
                                          [1, ['timeout_ms', 'on_failure']]
                                        ],
                                        [
                                          'trim_result',
                                          1,
                                          [1, ['max_chars', 'drop_fields']]
                                        ]
                                      ]
                                    ]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'audiences',
              0,
              [
                2,
                [
                  1,
                  [
                    [
                      'middleware',
                      0,
                      [
                        2,
                        [
                          3,
                          [
                            [
                              0,
                              [
                                1,
                                [
                                  ['access_check', 1, [1, ['timeout_ms']]],
                                  [
                                    'rate_limit',
                                    1,
                                    [1, ['window_seconds', 'when_exceeded']]
                                  ],
                                  ['on_error', 1, [1, ['code_error']]],
                                  [
                                    'redact_secrets',
                                    1,
                                    [1, ['allow_email_domains']]
                                  ],
                                  'content_guard',
                                  'validate_args',
                                  ['filter_tools', 1, [1, ['timeout_ms']]],
                                  'set_args',
                                  [
                                    'transform',
                                    0,
                                    [1, ['timeout_ms', 'on_failure']]
                                  ],
                                  [
                                    'trim_result',
                                    1,
                                    [1, ['max_chars', 'drop_fields']]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ],
                    [
                      'providers',
                      0,
                      [
                        2,
                        [
                          1,
                          [
                            'integration_provider_id',
                            'integration_id',
                            'virtual_tools',
                            [
                              'middleware',
                              0,
                              [
                                2,
                                [
                                  3,
                                  [
                                    [
                                      0,
                                      [
                                        1,
                                        [
                                          [
                                            'access_check',
                                            1,
                                            [1, ['timeout_ms']]
                                          ],
                                          [
                                            'rate_limit',
                                            1,
                                            [
                                              1,
                                              [
                                                'window_seconds',
                                                'when_exceeded'
                                              ]
                                            ]
                                          ],
                                          ['on_error', 1, [1, ['code_error']]],
                                          [
                                            'redact_secrets',
                                            1,
                                            [1, ['allow_email_domains']]
                                          ],
                                          'content_guard',
                                          'validate_args',
                                          [
                                            'filter_tools',
                                            1,
                                            [1, ['timeout_ms']]
                                          ],
                                          'set_args',
                                          [
                                            'transform',
                                            0,
                                            [1, ['timeout_ms', 'on_failure']]
                                          ],
                                          [
                                            'trim_result',
                                            1,
                                            [1, ['max_chars', 'drop_fields']]
                                          ]
                                        ]
                                      ]
                                    ]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'providers',
              0,
              [
                2,
                [
                  1,
                  [
                    'integration_provider_id',
                    'integration_id',
                    [
                      'middleware',
                      0,
                      [
                        2,
                        [
                          3,
                          [
                            [
                              0,
                              [
                                1,
                                [
                                  ['access_check', 1, [1, ['timeout_ms']]],
                                  [
                                    'rate_limit',
                                    1,
                                    [1, ['window_seconds', 'when_exceeded']]
                                  ],
                                  ['on_error', 1, [1, ['code_error']]],
                                  [
                                    'redact_secrets',
                                    1,
                                    [1, ['allow_email_domains']]
                                  ],
                                  'content_guard',
                                  'validate_args',
                                  ['filter_tools', 1, [1, ['timeout_ms']]],
                                  'set_args',
                                  [
                                    'transform',
                                    0,
                                    [1, ['timeout_ms', 'on_failure']]
                                  ],
                                  [
                                    'trim_result',
                                    1,
                                    [1, ['max_chars', 'drop_fields']]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ],
                    ['on_error', 1, [1, ['provider_error']]]
                  ]
                ]
              ]
            ],
            [
              'virtual_tools',
              1,
              [
                2,
                [
                  1,
                  [
                    'timeout_ms',
                    [
                      'providers',
                      0,
                      [2, [1, ['integration_provider_id', 'integration_id']]]
                    ],
                    [
                      'middleware',
                      0,
                      [
                        2,
                        [
                          3,
                          [
                            [
                              0,
                              [
                                1,
                                [
                                  ['access_check', 1, [1, ['timeout_ms']]],
                                  [
                                    'rate_limit',
                                    1,
                                    [1, ['window_seconds', 'when_exceeded']]
                                  ],
                                  ['on_error', 1, [1, ['code_error']]],
                                  [
                                    'redact_secrets',
                                    1,
                                    [1, ['allow_email_domains']]
                                  ],
                                  'content_guard',
                                  'validate_args',
                                  ['filter_tools', 1, [1, ['timeout_ms']]],
                                  'set_args',
                                  [
                                    'transform',
                                    0,
                                    [1, ['timeout_ms', 'on_failure']]
                                  ],
                                  [
                                    'trim_result',
                                    1,
                                    [1, ['max_chars', 'drop_fields']]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ],
                    ['on_error', 1, [1, ['code_error']]]
                  ]
                ]
              ]
            ],
            [
              'guides',
              0,
              [
                2,
                [
                  1,
                  [
                    [
                      'providers',
                      0,
                      [
                        2,
                        [
                          1,
                          [
                            'integration_provider_id',
                            'integration_id',
                            'virtual_tools'
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              'skills',
              0,
              [
                2,
                [
                  1,
                  [
                    'skill_id',
                    [
                      'providers',
                      0,
                      [
                        2,
                        [
                          1,
                          [
                            'integration_provider_id',
                            'integration_id',
                            'virtual_tools'
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      'has_changes',
      'can_publish',
      [
        'diff',
        0,
        [
          1,
          [
            [
              'changes',
              0,
              [
                2,
                [
                  1,
                  [
                    'audience_id',
                    'audience_name',
                    'integration_provider_id',
                    'exposed_name',
                    'schema_changes'
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        'impact',
        0,
        [
          1,
          [
            [
              'groups',
              0,
              [
                2,
                [
                  1,
                  [
                    'connector_id',
                    'consumer_group_id',
                    'consumer_group_name',
                    'audience_ids_before',
                    'audience_ids_after',
                    'integration_provider_ids_gained',
                    'integration_provider_ids_lost',
                    'tools_gained',
                    'tools_lost'
                  ]
                ]
              ]
            ],
            'entitlements_affected',
            'accounts_becoming_missing',
            'accounts_becoming_dormant',
            'accounts_still_used_elsewhere'
          ]
        ]
      ],
      [
        'adoption_required',
        1,
        [
          2,
          [
            1,
            [
              'audience_key',
              'audience_id',
              'grant_count',
              'consumer_group_count'
            ]
          ]
        ]
      ],
      'audience_ids',
      'has_unpublished_changes'
    ]
  );

export let mapManagementInstanceConnectorsFlowConfigPreviewOutput =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceConnectorsFlowConfigPreviewOutputBase,
    ['config', 'providers', null, 'overrides'],
    /* @__PURE__ */ mapObject<unknown>(['pinned_args'])
  );

export type ManagementInstanceConnectorsFlowConfigPreviewBody = {
  config: {
    agent?:
      | {
          instructions?: string | undefined;
          errorFormat?: 'tool_result' | 'protocol' | undefined;
        }
      | undefined;
    middleware?:
      | (
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'access_check';
              accessCheck: { source: string; timeoutMs?: number | undefined };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'rate_limit';
              rateLimit: {
                scope: 'integration' | 'consumer' | 'tool' | 'consumer_tool';
                limit: number;
                windowSeconds: number;
                whenExceeded?: 'reject' | 'wait' | undefined;
                count?: 'all' | 'writes' | undefined;
              };
              onError?:
                | {
                    rateLimited?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'redact_secrets';
              redactSecrets: {
                direction?: 'request' | 'result' | 'both' | undefined;
                secrets?: boolean | undefined;
                pii?: boolean | undefined;
                patterns?: { name: string; pattern: string }[] | undefined;
                action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                allowEmailDomains?: string[] | undefined;
              };
              onError?:
                | {
                    guardrailBlocked?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'content_guard';
              contentGuard: {
                direction?: 'request' | 'result' | 'both' | undefined;
                rulesets: (
                  'prompt_injection' | 'sql_write' | 'shell' | 'exfiltration'
                )[];
                patterns?: { name: string; pattern: string }[] | undefined;
                action?: 'block' | 'alert' | undefined;
              };
              onError?:
                | {
                    guardrailBlocked?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'validate_args';
              validateArgs: {
                rules: (
                  | { check: 'starts_with'; param: string; value: string }
                  | { check: 'not_contains'; param: string; value: string }
                  | { check: 'one_of'; param: string; values: string[] }
                  | { check: 'max_length'; param: string; max: number }
                  | { check: 'matches'; param: string; pattern: string }
                  | {
                      check: 'condition';
                      condition: string;
                      message?: string | undefined;
                    }
                )[];
              };
              onError?:
                | {
                    validationFailed?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              type: 'filter_tools';
              filterTools: {
                show?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                      | {
                          type: 'tool_annotation';
                          annotation:
                            | 'read_only'
                            | 'destructive'
                            | 'idempotent'
                            | 'open_world';
                        }
                    )[]
                  | undefined;
                hide?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                      | {
                          type: 'tool_annotation';
                          annotation:
                            | 'read_only'
                            | 'destructive'
                            | 'idempotent'
                            | 'open_world';
                        }
                    )[]
                  | undefined;
                condition?: string | undefined;
                source?: string | undefined;
                timeoutMs?: number | undefined;
              };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'set_args';
              setArgs: {
                values: {
                  param: string;
                  value: any;
                  mode?: 'default' | 'override' | undefined;
                }[];
              };
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'transform';
              transform: {
                source: string;
                timeoutMs?: number | undefined;
                onFailure?: 'fail' | 'continue' | undefined;
              };
              onError?:
                | {
                    codeError?:
                      | {
                          message: string;
                          format?:
                            'inherit' | 'tool_result' | 'protocol' | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }
          | {
              key?: string | undefined;
              label?: string | undefined;
              when?: string | undefined;
              type: 'trim_result';
              trimResult: {
                maxChars?: number | undefined;
                dropFields?: string[] | undefined;
              };
            }
        )[]
      | undefined;
    everyone?:
      | {
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
                middleware?:
                  | (
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'access_check';
                          accessCheck: {
                            source: string;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'rate_limit';
                          rateLimit: {
                            scope:
                              | 'integration'
                              | 'consumer'
                              | 'tool'
                              | 'consumer_tool';
                            limit: number;
                            windowSeconds: number;
                            whenExceeded?: 'reject' | 'wait' | undefined;
                            count?: 'all' | 'writes' | undefined;
                          };
                          onError?:
                            | {
                                rateLimited?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'redact_secrets';
                          redactSecrets: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            secrets?: boolean | undefined;
                            pii?: boolean | undefined;
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?:
                              'mask' | 'hash' | 'remove' | 'block' | undefined;
                            allowEmailDomains?: string[] | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'content_guard';
                          contentGuard: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            rulesets: (
                              | 'prompt_injection'
                              | 'sql_write'
                              | 'shell'
                              | 'exfiltration'
                            )[];
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?: 'block' | 'alert' | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'validate_args';
                          validateArgs: {
                            rules: (
                              | {
                                  check: 'starts_with';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'not_contains';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'one_of';
                                  param: string;
                                  values: string[];
                                }
                              | {
                                  check: 'max_length';
                                  param: string;
                                  max: number;
                                }
                              | {
                                  check: 'matches';
                                  param: string;
                                  pattern: string;
                                }
                              | {
                                  check: 'condition';
                                  condition: string;
                                  message?: string | undefined;
                                }
                            )[];
                          };
                          onError?:
                            | {
                                validationFailed?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          type: 'filter_tools';
                          filterTools: {
                            show?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            hide?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            condition?: string | undefined;
                            source?: string | undefined;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'set_args';
                          setArgs: {
                            values: {
                              param: string;
                              value: any;
                              mode?: 'default' | 'override' | undefined;
                            }[];
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'transform';
                          transform: {
                            source: string;
                            timeoutMs?: number | undefined;
                            onFailure?: 'fail' | 'continue' | undefined;
                          };
                          onError?:
                            | {
                                codeError?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'trim_result';
                          trimResult: {
                            maxChars?: number | undefined;
                            dropFields?: string[] | undefined;
                          };
                        }
                    )[]
                  | undefined;
              }[]
            | undefined;
        }
      | undefined;
    audiences?:
      | {
          key: string;
          name: string;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
                middleware?:
                  | (
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'access_check';
                          accessCheck: {
                            source: string;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'rate_limit';
                          rateLimit: {
                            scope:
                              | 'integration'
                              | 'consumer'
                              | 'tool'
                              | 'consumer_tool';
                            limit: number;
                            windowSeconds: number;
                            whenExceeded?: 'reject' | 'wait' | undefined;
                            count?: 'all' | 'writes' | undefined;
                          };
                          onError?:
                            | {
                                rateLimited?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'redact_secrets';
                          redactSecrets: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            secrets?: boolean | undefined;
                            pii?: boolean | undefined;
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?:
                              'mask' | 'hash' | 'remove' | 'block' | undefined;
                            allowEmailDomains?: string[] | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'content_guard';
                          contentGuard: {
                            direction?:
                              'request' | 'result' | 'both' | undefined;
                            rulesets: (
                              | 'prompt_injection'
                              | 'sql_write'
                              | 'shell'
                              | 'exfiltration'
                            )[];
                            patterns?:
                              { name: string; pattern: string }[] | undefined;
                            action?: 'block' | 'alert' | undefined;
                          };
                          onError?:
                            | {
                                guardrailBlocked?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'validate_args';
                          validateArgs: {
                            rules: (
                              | {
                                  check: 'starts_with';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'not_contains';
                                  param: string;
                                  value: string;
                                }
                              | {
                                  check: 'one_of';
                                  param: string;
                                  values: string[];
                                }
                              | {
                                  check: 'max_length';
                                  param: string;
                                  max: number;
                                }
                              | {
                                  check: 'matches';
                                  param: string;
                                  pattern: string;
                                }
                              | {
                                  check: 'condition';
                                  condition: string;
                                  message?: string | undefined;
                                }
                            )[];
                          };
                          onError?:
                            | {
                                validationFailed?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          type: 'filter_tools';
                          filterTools: {
                            show?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            hide?:
                              | (
                                  | { type: 'tool_keys'; keys: string[] }
                                  | { type: 'tool_categories'; keys: string[] }
                                  | { type: 'tool_regex'; pattern: string }
                                  | {
                                      type: 'tool_annotation';
                                      annotation:
                                        | 'read_only'
                                        | 'destructive'
                                        | 'idempotent'
                                        | 'open_world';
                                    }
                                )[]
                              | undefined;
                            condition?: string | undefined;
                            source?: string | undefined;
                            timeoutMs?: number | undefined;
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'set_args';
                          setArgs: {
                            values: {
                              param: string;
                              value: any;
                              mode?: 'default' | 'override' | undefined;
                            }[];
                          };
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'transform';
                          transform: {
                            source: string;
                            timeoutMs?: number | undefined;
                            onFailure?: 'fail' | 'continue' | undefined;
                          };
                          onError?:
                            | {
                                codeError?:
                                  | {
                                      message: string;
                                      format?:
                                        | 'inherit'
                                        | 'tool_result'
                                        | 'protocol'
                                        | undefined;
                                    }
                                  | undefined;
                              }
                            | undefined;
                        }
                      | {
                          key?: string | undefined;
                          label?: string | undefined;
                          when?: string | undefined;
                          type: 'trim_result';
                          trimResult: {
                            maxChars?: number | undefined;
                            dropFields?: string[] | undefined;
                          };
                        }
                    )[]
                  | undefined;
              }[]
            | undefined;
        }[]
      | undefined;
    providers?:
      | {
          integrationProviderId?: string | undefined;
          integrationId?: string | undefined;
          label?: string | undefined;
          tools?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'tool_keys'; keys: string[] }
                  | { type: 'tool_categories'; keys: string[] }
                  | { type: 'tool_regex'; pattern: string }
                )[];
                exclude?:
                  | (
                      | { type: 'tool_keys'; keys: string[] }
                      | { type: 'tool_categories'; keys: string[] }
                      | { type: 'tool_regex'; pattern: string }
                    )[]
                  | undefined;
              }
            | undefined;
          prompts?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'prompt_keys'; keys: string[] }
                  | { type: 'prompt_regex'; pattern: string }
                )[];
                exclude?:
                  | (
                      | { type: 'prompt_keys'; keys: string[] }
                      | { type: 'prompt_regex'; pattern: string }
                    )[]
                  | undefined;
              }
            | undefined;
          resources?:
            | { type: 'all' }
            | { type: 'none' }
            | {
                type: 'filter';
                include: (
                  | { type: 'resource_regex'; pattern: string }
                  | { type: 'resource_uris'; uris: string[] }
                )[];
                exclude?:
                  | (
                      | { type: 'resource_regex'; pattern: string }
                      | { type: 'resource_uris'; uris: string[] }
                    )[]
                  | undefined;
              }
            | undefined;
          overrides?:
            | Record<
                string,
                {
                  name?: string | undefined;
                  description?: string | undefined;
                  instructions?: string[] | undefined;
                  pinnedArgs?: Record<string, any> | undefined;
                }
              >
            | undefined;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          onError?:
            | {
                providerError?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
                timeout?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
              }
            | undefined;
        }[]
      | undefined;
    virtualTools?:
      | {
          key: string;
          label?: string | undefined;
          source: string;
          timeoutMs?: number | undefined;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
              }[]
            | undefined;
          middleware?:
            | (
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'access_check';
                    accessCheck: {
                      source: string;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'rate_limit';
                    rateLimit: {
                      scope:
                        'integration' | 'consumer' | 'tool' | 'consumer_tool';
                      limit: number;
                      windowSeconds: number;
                      whenExceeded?: 'reject' | 'wait' | undefined;
                      count?: 'all' | 'writes' | undefined;
                    };
                    onError?:
                      | {
                          rateLimited?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'redact_secrets';
                    redactSecrets: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      secrets?: boolean | undefined;
                      pii?: boolean | undefined;
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'mask' | 'hash' | 'remove' | 'block' | undefined;
                      allowEmailDomains?: string[] | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'content_guard';
                    contentGuard: {
                      direction?: 'request' | 'result' | 'both' | undefined;
                      rulesets: (
                        | 'prompt_injection'
                        | 'sql_write'
                        | 'shell'
                        | 'exfiltration'
                      )[];
                      patterns?:
                        { name: string; pattern: string }[] | undefined;
                      action?: 'block' | 'alert' | undefined;
                    };
                    onError?:
                      | {
                          guardrailBlocked?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'validate_args';
                    validateArgs: {
                      rules: (
                        | { check: 'starts_with'; param: string; value: string }
                        | {
                            check: 'not_contains';
                            param: string;
                            value: string;
                          }
                        | { check: 'one_of'; param: string; values: string[] }
                        | { check: 'max_length'; param: string; max: number }
                        | { check: 'matches'; param: string; pattern: string }
                        | {
                            check: 'condition';
                            condition: string;
                            message?: string | undefined;
                          }
                      )[];
                    };
                    onError?:
                      | {
                          validationFailed?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    type: 'filter_tools';
                    filterTools: {
                      show?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      hide?:
                        | (
                            | { type: 'tool_keys'; keys: string[] }
                            | { type: 'tool_categories'; keys: string[] }
                            | { type: 'tool_regex'; pattern: string }
                            | {
                                type: 'tool_annotation';
                                annotation:
                                  | 'read_only'
                                  | 'destructive'
                                  | 'idempotent'
                                  | 'open_world';
                              }
                          )[]
                        | undefined;
                      condition?: string | undefined;
                      source?: string | undefined;
                      timeoutMs?: number | undefined;
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'set_args';
                    setArgs: {
                      values: {
                        param: string;
                        value: any;
                        mode?: 'default' | 'override' | undefined;
                      }[];
                    };
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'transform';
                    transform: {
                      source: string;
                      timeoutMs?: number | undefined;
                      onFailure?: 'fail' | 'continue' | undefined;
                    };
                    onError?:
                      | {
                          codeError?:
                            | {
                                message: string;
                                format?:
                                  | 'inherit'
                                  | 'tool_result'
                                  | 'protocol'
                                  | undefined;
                              }
                            | undefined;
                        }
                      | undefined;
                  }
                | {
                    key?: string | undefined;
                    label?: string | undefined;
                    when?: string | undefined;
                    type: 'trim_result';
                    trimResult: {
                      maxChars?: number | undefined;
                      dropFields?: string[] | undefined;
                    };
                  }
              )[]
            | undefined;
          onError?:
            | {
                codeError?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
                timeout?:
                  | {
                      message: string;
                      format?:
                        'inherit' | 'tool_result' | 'protocol' | undefined;
                    }
                  | undefined;
              }
            | undefined;
        }[]
      | undefined;
    guides?:
      | {
          key?: string | undefined;
          label?: string | undefined;
          title: string;
          summary?: string | undefined;
          text: string;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
              }[]
            | undefined;
          agent?: boolean | undefined;
        }[]
      | undefined;
    skills?:
      | {
          key?: string | undefined;
          label?: string | undefined;
          skillId: string;
          providers?:
            | {
                integrationProviderId?: string | undefined;
                integrationId?: string | undefined;
                virtualTools?: string | undefined;
              }[]
            | undefined;
          agent?: boolean | undefined;
        }[]
      | undefined;
  };
  integrationIds?: string[] | undefined;
};

let mapManagementInstanceConnectorsFlowConfigPreviewBodyBase =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowConfigPreviewBody>([
    [
      'config',
      0,
      [
        1,
        [
          ['agent', 0, [1, ['error_format']]],
          [
            'middleware',
            0,
            [
              2,
              [
                3,
                [
                  [
                    0,
                    [
                      1,
                      [
                        ['access_check', 1, [1, ['timeout_ms']]],
                        [
                          'rate_limit',
                          1,
                          [1, ['window_seconds', 'when_exceeded']]
                        ],
                        ['on_error', 1, [1, ['code_error']]],
                        ['redact_secrets', 1, [1, ['allow_email_domains']]],
                        'content_guard',
                        'validate_args',
                        ['filter_tools', 1, [1, ['timeout_ms']]],
                        'set_args',
                        ['transform', 0, [1, ['timeout_ms', 'on_failure']]],
                        ['trim_result', 1, [1, ['max_chars', 'drop_fields']]]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            'everyone',
            0,
            [
              1,
              [
                [
                  'middleware',
                  0,
                  [
                    2,
                    [
                      3,
                      [
                        [
                          0,
                          [
                            1,
                            [
                              ['access_check', 1, [1, ['timeout_ms']]],
                              [
                                'rate_limit',
                                1,
                                [1, ['window_seconds', 'when_exceeded']]
                              ],
                              ['on_error', 1, [1, ['code_error']]],
                              [
                                'redact_secrets',
                                1,
                                [1, ['allow_email_domains']]
                              ],
                              'content_guard',
                              'validate_args',
                              ['filter_tools', 1, [1, ['timeout_ms']]],
                              'set_args',
                              [
                                'transform',
                                0,
                                [1, ['timeout_ms', 'on_failure']]
                              ],
                              [
                                'trim_result',
                                1,
                                [1, ['max_chars', 'drop_fields']]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ],
                [
                  'providers',
                  0,
                  [
                    2,
                    [
                      1,
                      [
                        'integration_provider_id',
                        'integration_id',
                        'virtual_tools',
                        [
                          'middleware',
                          0,
                          [
                            2,
                            [
                              3,
                              [
                                [
                                  0,
                                  [
                                    1,
                                    [
                                      ['access_check', 1, [1, ['timeout_ms']]],
                                      [
                                        'rate_limit',
                                        1,
                                        [1, ['window_seconds', 'when_exceeded']]
                                      ],
                                      ['on_error', 1, [1, ['code_error']]],
                                      [
                                        'redact_secrets',
                                        1,
                                        [1, ['allow_email_domains']]
                                      ],
                                      'content_guard',
                                      'validate_args',
                                      ['filter_tools', 1, [1, ['timeout_ms']]],
                                      'set_args',
                                      [
                                        'transform',
                                        0,
                                        [1, ['timeout_ms', 'on_failure']]
                                      ],
                                      [
                                        'trim_result',
                                        1,
                                        [1, ['max_chars', 'drop_fields']]
                                      ]
                                    ]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            'audiences',
            0,
            [
              2,
              [
                1,
                [
                  [
                    'middleware',
                    0,
                    [
                      2,
                      [
                        3,
                        [
                          [
                            0,
                            [
                              1,
                              [
                                ['access_check', 1, [1, ['timeout_ms']]],
                                [
                                  'rate_limit',
                                  1,
                                  [1, ['window_seconds', 'when_exceeded']]
                                ],
                                ['on_error', 1, [1, ['code_error']]],
                                [
                                  'redact_secrets',
                                  1,
                                  [1, ['allow_email_domains']]
                                ],
                                'content_guard',
                                'validate_args',
                                ['filter_tools', 1, [1, ['timeout_ms']]],
                                'set_args',
                                [
                                  'transform',
                                  0,
                                  [1, ['timeout_ms', 'on_failure']]
                                ],
                                [
                                  'trim_result',
                                  1,
                                  [1, ['max_chars', 'drop_fields']]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    'providers',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'integration_provider_id',
                          'integration_id',
                          'virtual_tools',
                          [
                            'middleware',
                            0,
                            [
                              2,
                              [
                                3,
                                [
                                  [
                                    0,
                                    [
                                      1,
                                      [
                                        [
                                          'access_check',
                                          1,
                                          [1, ['timeout_ms']]
                                        ],
                                        [
                                          'rate_limit',
                                          1,
                                          [
                                            1,
                                            ['window_seconds', 'when_exceeded']
                                          ]
                                        ],
                                        ['on_error', 1, [1, ['code_error']]],
                                        [
                                          'redact_secrets',
                                          1,
                                          [1, ['allow_email_domains']]
                                        ],
                                        'content_guard',
                                        'validate_args',
                                        [
                                          'filter_tools',
                                          1,
                                          [1, ['timeout_ms']]
                                        ],
                                        'set_args',
                                        [
                                          'transform',
                                          0,
                                          [1, ['timeout_ms', 'on_failure']]
                                        ],
                                        [
                                          'trim_result',
                                          1,
                                          [1, ['max_chars', 'drop_fields']]
                                        ]
                                      ]
                                    ]
                                  ]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            'providers',
            0,
            [
              2,
              [
                1,
                [
                  'integration_provider_id',
                  'integration_id',
                  [
                    'middleware',
                    0,
                    [
                      2,
                      [
                        3,
                        [
                          [
                            0,
                            [
                              1,
                              [
                                ['access_check', 1, [1, ['timeout_ms']]],
                                [
                                  'rate_limit',
                                  1,
                                  [1, ['window_seconds', 'when_exceeded']]
                                ],
                                ['on_error', 1, [1, ['code_error']]],
                                [
                                  'redact_secrets',
                                  1,
                                  [1, ['allow_email_domains']]
                                ],
                                'content_guard',
                                'validate_args',
                                ['filter_tools', 1, [1, ['timeout_ms']]],
                                'set_args',
                                [
                                  'transform',
                                  0,
                                  [1, ['timeout_ms', 'on_failure']]
                                ],
                                [
                                  'trim_result',
                                  1,
                                  [1, ['max_chars', 'drop_fields']]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  ['on_error', 1, [1, ['provider_error']]]
                ]
              ]
            ]
          ],
          [
            'virtual_tools',
            1,
            [
              2,
              [
                1,
                [
                  'timeout_ms',
                  [
                    'providers',
                    0,
                    [2, [1, ['integration_provider_id', 'integration_id']]]
                  ],
                  [
                    'middleware',
                    0,
                    [
                      2,
                      [
                        3,
                        [
                          [
                            0,
                            [
                              1,
                              [
                                ['access_check', 1, [1, ['timeout_ms']]],
                                [
                                  'rate_limit',
                                  1,
                                  [1, ['window_seconds', 'when_exceeded']]
                                ],
                                ['on_error', 1, [1, ['code_error']]],
                                [
                                  'redact_secrets',
                                  1,
                                  [1, ['allow_email_domains']]
                                ],
                                'content_guard',
                                'validate_args',
                                ['filter_tools', 1, [1, ['timeout_ms']]],
                                'set_args',
                                [
                                  'transform',
                                  0,
                                  [1, ['timeout_ms', 'on_failure']]
                                ],
                                [
                                  'trim_result',
                                  1,
                                  [1, ['max_chars', 'drop_fields']]
                                ]
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ],
                  ['on_error', 1, [1, ['code_error']]]
                ]
              ]
            ]
          ],
          [
            'guides',
            0,
            [
              2,
              [
                1,
                [
                  [
                    'providers',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'integration_provider_id',
                          'integration_id',
                          'virtual_tools'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            'skills',
            0,
            [
              2,
              [
                1,
                [
                  'skill_id',
                  [
                    'providers',
                    0,
                    [
                      2,
                      [
                        1,
                        [
                          'integration_provider_id',
                          'integration_id',
                          'virtual_tools'
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    'integration_ids'
  ]);

export let mapManagementInstanceConnectorsFlowConfigPreviewBody =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceConnectorsFlowConfigPreviewBodyBase,
    ['config', 'providers', null, 'overrides'],
    /* @__PURE__ */ mapObject<unknown>(['pinned_args'])
  );
