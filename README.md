# webc-component-watch-repro

Minimal reproduction: editing a WebC component does not trigger a rebuild under
`eleventy --watch` on Build Awesome / Eleventy `4.0.0-alpha.11` and later.
Editing a page does.

Related change: 11ty/buildawesome#4422 (commit `85c75a6`), which applies
`config.ignores` to the watcher.

## Steps

```sh
npm install
npm run watch
```

Wait for the first build, then in another terminal:

1. Edit `_components/hello-world.webc` (change `component v1` to `component v2`).
2. Nothing is logged and `_site/index.html` still shows `component v1`.
3. Edit `index.webc` (change `page v1` to `page v2`).
4. The watcher logs `File changed: index.webc` and rebuilds.

## Versions

`package.json` pins `@11ty/eleventy` to `4.0.0-alpha.12` and the WebC plugin to
`0.12.0-beta.8`. To compare, change only the Eleventy version and reinstall:

```sh
npm install --save-exact @11ty/eleventy@4.0.0-alpha.10
```

| Eleventy | `File changed:` logged for the component | Output updated by that build |
|---|---|---|
| 4.0.0-alpha.10 | yes | no (stale until the next build, see the issue) |
| 4.0.0-alpha.11 | no | no build |
| 4.0.0-alpha.12 | no | no build |

The Build Awesome package gives the same result: `npm install @awesome.me/buildawesome@4.0.0-alpha.12`
then `npx buildawesome --watch`. That package is a thin wrapper. Its only dependency is
`@11ty/eleventy` at the exact same version, its `cmd.js` imports `@11ty/eleventy/cli`, and its
`src/Core.js` re-exports `@11ty/eleventy`. So it runs the same code, and `@11ty/eleventy` appears
in `node_modules` because the wrapper depends on it. The log prefix `[buildawesome]` shows which
command ran the build.

Tested on Node 26.13.0, Linux (WSL2).

## Why

The WebC plugin adds each component glob to `config.ignores` as well as to the
watch targets, so components are not rendered as pages. Since alpha.11 the
watcher is also given `config.ignores`, so edits to those files are dropped before
a rebuild is queued.
