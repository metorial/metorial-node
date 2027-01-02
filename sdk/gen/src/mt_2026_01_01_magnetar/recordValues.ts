import type { MetorialMapper } from '@metorial/util-resource-mapper';

type RecordPath = (string | null)[];

export let withRecordValues = <T>(
  mapper: MetorialMapper<T>,
  path: RecordPath,
  values: MetorialMapper<unknown>
): MetorialMapper<T> => {
  let visit = (input: any, index: number, transform: (value: any) => unknown): any => {
    if (input === null || typeof input !== 'object') return input;

    let field = path[index];
    if (field === null) {
      return Array.isArray(input)
        ? input.map(item => visit(item, index + 1, transform))
        : input;
    }

    if (Array.isArray(input)) return input;
    if (index === path.length) {
      return Object.fromEntries(
        Object.entries(input).map(([key, value]) => [key, transform(value)])
      );
    }

    if (!Object.prototype.propertyIsEnumerable.call(input, field)) return input;

    return { ...input, [field]: visit(input[field], index + 1, transform) };
  };

  // Paths use SDK field names, so visit after decoding and before encoding.
  return {
    transformFrom: input => visit(mapper.transformFrom(input), 0, values.transformFrom),
    transformTo: input => mapper.transformTo(visit(input, 0, values.transformTo))
  };
};
