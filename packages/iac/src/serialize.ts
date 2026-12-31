import { type Json, Reference, serializeString } from './values';

/**
 * camelCase name → the API's name, with the names inside if the value is an object. `map`: they are
 * below keys of the customer.
 */
export interface Names {
  [name: string]: string | [string, Names] | [string, Names, 'map'];
}

let isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value == 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  !(value instanceof Reference);

/** Values without names of our own, such as `metadata`, keep their keys. */
let serializeRaw = (value: unknown, where: string): Json => {
  if (typeof value == 'string') return serializeString(value);
  if (value instanceof Reference) return serializeString(value.toString());
  if (value === null || typeof value == 'number' || typeof value == 'boolean') return value;
  if (Array.isArray(value)) {
    return value.map((item, index) => serializeRaw(item, `${where}[${index}]`));
  }

  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, inner]) => inner !== undefined)
        .map(([key, inner]) => [key, serializeRaw(inner, `${where}.${key}`)])
    );
  }

  throw new Error(`${where}: a ${typeof value} can't be part of a config.`);
};

export let serialize = (value: unknown, names: Names, where: string): Json => {
  if (Array.isArray(value)) {
    return value.map((item, index) => serialize(item, names, `${where}[${index}]`));
  }
  if (!isPlainObject(value)) return serializeRaw(value, where);

  return Object.fromEntries(
    Object.entries(value)
      .filter(([, inner]) => inner !== undefined)
      .map(([key, inner]) => {
        let name = names[key];
        if (!name) throw new Error(`${where}: there is no \`${key}\`.`);

        let path = `${where}.${key}`;
        if (typeof name == 'string') return [name, serializeRaw(inner, path)];
        if (name[2] != 'map' || !isPlainObject(inner)) {
          return [name[0], serialize(inner, name[1], path)];
        }

        let inside = name[1];
        return [
          name[0],
          Object.fromEntries(
            Object.entries(inner).map(([id, item]) => [
              id,
              serialize(item, inside, `${path}.${id}`)
            ])
          )
        ];
      })
  );
};
