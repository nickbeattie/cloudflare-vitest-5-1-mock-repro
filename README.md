# Vitest 5.1 mocked imports fail in Cloudflare Workers

This is a small reproduction for `@cloudflare/vitest-plugin` 1.5.0.
The same two tests pass with Vitest 5.0.5. With 5.1.0, importing the mocked
module fails before its test runs:

```text
Error: asyncLocalStorage.disable() is not implemented
```

The control test imports the original module without a mock and passes on both
versions. There is no application code, Wrangler config, binding, credential,
runtime override or monkey patch involved.

## Reproduce

Use Node 26 and npm. No Cloudflare account is needed.

```sh
npm ci
npm test
```

Expected: both tests pass.

Observed with the committed Vitest 5.1.0 lockfile: `mock.test.ts` fails with the
error above, while `control.test.ts` passes.

## Compare with Vitest 5.0.5

```sh
npm install --no-save --package-lock=false vitest@5.0.5
npm test
```

Both tests pass. `npm ci` restores the failing 5.1.0 installation.

## Environment checked

- macOS ARM64, Node 26.13.0, npm 12.2.1
- `@cloudflare/vitest-plugin` 1.5.0
- Vite 8.3.5
- Miniflare 5.20261102.0-beta, workerd 1.20261102.1 (resolved by the plugin)
- Compatibility date `2026-11-02`, with `nodejs_compat`

Cloudflare [intentionally omits `AsyncLocalStorage.disable()`](https://developers.cloudflare.com/workers/runtime-apis/nodejs/asynclocalstorage/#caveats).
In Vitest 5.1.0, the mock loader calls `this.factoryContexts.disable()` after
pending mock factories finish. That appears to be where the incompatibility
comes from.
