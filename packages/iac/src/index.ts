import { dataSourceNames, resourceNames } from './gen/names';
import type { DataSources, Resources } from './gen/types';
import { type Names, serialize } from './serialize';
import {
  type Expression,
  type Input,
  type Json,
  Reference,
  serializeString,
  type Resource,
  type ResourceOptions
} from './values';

export type * from './gen/types';
export type {
  Expression,
  ExpressionMap,
  Input,
  Json,
  Ref,
  Resource,
  ResourceOptions
} from './values';

/** The same document as `metorial.json`. */
export interface ConfigDocument {
  version: 1;
  variables?: Record<string, { secret?: boolean; description?: string; default?: Json }>;
  backend?: Record<string, Json>;
  imports?: Record<string, string>;
  data?: Record<string, Record<string, Json>>;
  resources?: Record<string, Record<string, Json>>;
}

export interface VariableOptions {
  description?: string;
  default?: Json;
}

export interface Builder extends Resources {
  /** Things that exist already and are only read. */
  data: DataSources;
  /** A value from `METORIAL_VAR_<name>`. */
  variable(name: string, options?: VariableOptions): Expression<string>;
  /** A value from `METORIAL_VAR_<name>` that is never written to a file or the state. */
  secret(name: string, options?: Pick<VariableOptions, 'description'>): Expression<string>;
  /** Where OpenTofu or Terraform keeps the state, such as `m.backend('s3', { … })`. */
  backend(type: string, options: Record<string, Json>): void;
  /** Takes over something that exists instead of creating it. */
  import(resource: Resource, id: Input<string>): void;
}

export interface Config {
  toJSON(): ConfigDocument;
}

let validName = /^[A-Za-z_][A-Za-z0-9_-]*$/;

let checkName = (name: string, where: string) => {
  if (!validName.test(name)) {
    throw new Error(
      `${where}: \`${name}\` can't be a name. Use letters, digits, \`_\` and \`-\`, and start with a letter.`
    );
  }
};

/** Attributes become references. Those of a map take one more part: `audienceIds.engineering`. */
let references = (address: string, names: Names) =>
  new Proxy(
    {},
    {
      get: (_, property) => {
        if (typeof property != 'string') return undefined;

        let name = names[property];
        if (!name) return undefined;

        let path = `${address}.${typeof name == 'string' ? name : name[0]}`;
        return new Proxy(new Reference(path), {
          get: (reference, key) => {
            if (typeof key != 'string' || key in reference) {
              let value = Reflect.get(reference, key);
              return typeof value == 'function' ? value.bind(reference) : value;
            }
            return new Reference(`${path}.${key}`);
          }
        });
      }
    }
  );

export let defineConfig = (define: (m: Builder) => void): Config => {
  let document: ConfigDocument = { version: 1 };
  let addresses = new WeakMap<object, string>();

  let addressOf = (resource: Resource) => {
    let address = addresses.get(resource);
    if (!address) throw new Error('This isn’t a resource of this config.');
    return address;
  };

  let add = (kind: 'resources' | 'data', type: string, names: Names) => {
    let base = kind == 'data' ? `data.${type}` : type;

    return (name: string, args: unknown, options?: ResourceOptions) => {
      let address = `${base}.${name}`;
      checkName(name, address);

      let group = ((document[kind] ??= {})[type] ??= {});
      if (Object.hasOwn(group, name)) throw new Error(`${address}: it is defined twice.`);

      let attributes = serialize(args, names, address) as Record<string, Json>;
      if (options?.dependsOn?.length) attributes.depends_on = options.dependsOn.map(addressOf);
      if (options?.preventDestroy) attributes.prevent_destroy = true;
      group[name] = attributes;

      let result = references(address, names);
      addresses.set(result, address);
      return result;
    };
  };

  let methodsOf = (kind: 'resources' | 'data', all: typeof resourceNames) =>
    Object.fromEntries(
      Object.entries(all).map(([method, [type, names]]) => [method, add(kind, type, names)])
    );

  let variable = (name: string, options: VariableOptions & { secret?: boolean }) => {
    checkName(name, `var.${name}`);
    (document.variables ??= {})[name] = options;
    return new Reference(`var.${name}`) as unknown as Expression<string>;
  };

  define({
    ...methodsOf('resources', resourceNames),
    data: methodsOf('data', dataSourceNames),
    variable: (name: string, options: VariableOptions = {}) => variable(name, { ...options }),
    secret: (name: string, options: VariableOptions = {}) =>
      variable(name, { secret: true, ...options }),
    backend: (type: string, options: Record<string, Json>) => {
      document.backend = { [type]: options };
    },
    import: (resource: Resource, id: string) => {
      (document.imports ??= {})[addressOf(resource)] = serializeString(String(id));
    }
  } as unknown as Builder);

  return { toJSON: () => document };
};
