import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createJiti } from 'jiti';
import type { Config } from './index';

let usage = `Usage: npx @metorial/iac synth [metorial.config.ts] [--out <file>]

Writes the config as JSON. \`metorial-admin iac\` runs it for you.`;

let main = async () => {
  let [command, ...rest] = process.argv.slice(2);
  if (command != 'synth') {
    console.error(usage);
    process.exit(command == '--help' || command == '-h' ? 0 : 2);
  }

  let outIndex = rest.indexOf('--out');
  let out = outIndex >= 0 ? rest.splice(outIndex, 2)[1] : undefined;
  let file = path.resolve(rest[0] ?? 'metorial.config.ts');

  // Whatever the config logs must not end up in the JSON.
  console.log = console.error;

  let config = await createJiti(import.meta.url).import<Config>(file, { default: true });
  if (typeof config?.toJSON != 'function') {
    throw new Error(`${file} has to export \`defineConfig(…)\` as its default.`);
  }

  let json = `${JSON.stringify(config.toJSON(), null, 2)}\n`;
  if (out) await writeFile(out, json);
  else process.stdout.write(json);
};

main().catch(error => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
