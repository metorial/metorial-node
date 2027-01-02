import { withRecordValues } from '../../../../../../recordValues';
import { mapObject } from '@metorial/util-resource-mapper/compact';

export type ManagementInstanceConnectorsFlowConfigSetOutput = {
  object: 'connector.flow.config';
  connectorId: string;
  mode: 'basic' | 'custom';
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
  unsupported: {
    object: 'connector.flow.config.unsupported';
    code:
      | 'invalid_document'
      | 'not_connected'
      | 'dead_end'
      | 'nested_audience'
      | 'provider_used_twice'
      | 'shared_by_some'
      | 'shared_by_all'
      | 'branch'
      | 'two_ways'
      | 'error_handling';
    message: string;
    nodeIds: string[];
  }[];
  audienceIds: Record<string, string>;
  version: {
    object: 'connector.flow.config.version';
    id: string;
    index: number;
    status: 'building' | 'ready' | 'failed';
    problems: {
      object: 'connector.flow.config.problem';
      severity: 'error' | 'warning';
      code: string;
      message: string;
      path: string | null;
    }[];
    createdAt: Date;
  } | null;
  hasUnpublishedChanges: boolean;
};

let mapManagementInstanceConnectorsFlowConfigSetOutputBase =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowConfigSetOutput>(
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
      ['unsupported', 0, [2, [1, ['node_ids']]]],
      'audience_ids',
      ['version', 0, [1, ['created_at']]],
      'has_unpublished_changes'
    ],
    1
  );

export let mapManagementInstanceConnectorsFlowConfigSetOutput =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceConnectorsFlowConfigSetOutputBase,
    ['config', 'providers', null, 'overrides'],
    /* @__PURE__ */ mapObject<unknown>(['pinned_args'])
  );

export type ManagementInstanceConnectorsFlowConfigSetBody = {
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
  publish?: boolean | undefined;
  discardDraft?: boolean | undefined;
  message?: string | null | undefined;
  confirmBreaking?: boolean | undefined;
  adoptAudiences?: string[] | undefined;
};

let mapManagementInstanceConnectorsFlowConfigSetBodyBase =
  /* @__PURE__ */ mapObject<ManagementInstanceConnectorsFlowConfigSetBody>([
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
    'discard_draft',
    'confirm_breaking',
    'adopt_audiences'
  ]);

export let mapManagementInstanceConnectorsFlowConfigSetBody =
  /* @__PURE__ */ withRecordValues(
    mapManagementInstanceConnectorsFlowConfigSetBodyBase,
    ['config', 'providers', null, 'overrides'],
    /* @__PURE__ */ mapObject<unknown>(['pinned_args'])
  );
