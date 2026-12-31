# @metorial/iac

Describe your Metorial setup in TypeScript and run it with OpenTofu or Terraform.

```bash
npm install --save-dev @metorial/iac
```

`metorial.config.ts`:

```ts
import { defineConfig } from '@metorial/iac';

export default defineConfig(m => {
  let portal = m.portal('main', { name: 'Acme' });

  for (let team of ['engineering', 'sales']) {
    m.consumerGroup(team, { portalId: portal.id, name: team });
  }
});
```

```bash
metorial-admin iac plan
metorial-admin iac apply
```

`metorial-admin` is the [Metorial CLI](https://github.com/metorial/cli). It uses OpenTofu or Terraform, version
1.11 or newer, and downloads OpenTofu if neither is installed. With a pipeline of your own, `npx @metorial/iac synth` writes the config as JSON.

- **IDs are typed.** `portal.id` only fits where a portal belongs. IDs from elsewhere are plain strings.
- **Names are the keys in state.** Renaming `engineering` above replaces the group.
- **Secrets** come from the environment: `m.secret('github_client_secret')` reads
  `METORIAL_VAR_github_client_secret`. They are never written to a file or the state.
- **Existing things** are read with `m.data`, or taken over with `m.import(portal, 'por_…')`.

The types in `src/gen` are generated from the Metorial API.
