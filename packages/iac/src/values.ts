export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

declare const valueType: unique symbol;
declare const refType: unique symbol;

/** A value that is only known when the config is applied. */
export interface Expression<T> {
  readonly [valueType]: T;
  toString(): string;
}

/** ID of a resource. It only fits where that kind of resource belongs. */
export interface Ref<Type extends string> {
  readonly [refType]: Type;
  toString(): string;
}

export interface ExpressionMap {
  readonly [key: string]: Expression<string>;
}

export type Input<T> = T | Expression<T>;

/** Every resource, for `dependsOn` and `m.import`. */
export interface Resource {
  readonly id: Ref<string>;
}

export interface ResourceOptions {
  /** Resources that have to exist first, if no attribute refers to them. */
  dependsOn?: Resource[];
  /** Fail instead of deleting or replacing it. */
  preventDestroy?: boolean;
}

let start = '\u0001metorial-ref:';
let end = '\u0002';

/** Text that `serialize` turns into `${…}`. It survives template strings such as `x-${portal.id}`. */
export let marker = (path: string) => `${start}${path}${end}`;

let markers = new RegExp(`${start}([^${end}]*)${end}`, 'g');

export class Reference {
  constructor(readonly path: string) {}

  toString() {
    return marker(this.path);
  }

  toJSON() {
    return this.toString();
  }
}

/** Everything that isn't one of our references is plain text, so its `${` has to stay as it is. */
export let serializeString = (value: string) =>
  value.replaceAll('${', () => '$${').replace(markers, (_, path: string) => `\${${path}}`);
