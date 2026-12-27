// Builds the esbuild-based framework demos (React, Vue, Lit, Svelte, Solid).
// Angular is built by the Angular CLI in its own workspace (see angular/package.json).
//
// Usage: node scripts/build.mjs [name...]
import { existsSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const demosRoot = resolve(here, '..');
const uiKitRoot = resolve(demosRoot, '..');
const frameworkDemosRoot = demosRoot;
const corePackages = resolve(uiKitRoot, '..', 'zenith-core', 'packages');
const nodeModules = resolve(uiKitRoot, 'node_modules');
const requireFromUiKit = createRequire(resolve(uiKitRoot, 'package.json'));

const WORKSPACE_IMPORTS = {
  '@zenith/mock': 'mock/dist/index.js',
  '@zenith/state': 'state/dist/index.js',
  '@zenith/scheduler': 'scheduler/dist/index.js',
  '@zenith/errors': 'errors/dist/index.js',
  '@zenith/security': 'security/dist/index.js',
  '@zenith/shared': 'shared/dist/index.js',
  '@zenith/logger': 'logger/dist/index.js',
  '@zenith/schema': 'schema/dist/index.js',
  '@zenith/jalali': 'jalali/dist/index.js',
  '@zenith-core/state': 'state/dist/index.js',
  '@zenith-core/scheduler': 'scheduler/dist/index.js',
  '@zenith-core/errors': 'errors/dist/index.js',
  '@zenith-core/security': 'security/dist/index.js',
  '@zenith-core/shared': 'shared/dist/index.js',
  '@zenith-core/logger': 'logger/dist/index.js',
  '@zenith-core/schema': 'schema/dist/index.js',
  '@zenith-core/jalali': 'jalali/dist/index.js',
  '@zenith-core/mock': 'mock/dist/index.js',
};

const workspacePlugin = {
  name: 'zenith-workspace',
  setup(builder) {
    builder.onResolve({ filter: /^@zenith(-core)?\/.+$/ }, (args) => {
      const rel = WORKSPACE_IMPORTS[args.path];
      if (rel) {
        const target = join(corePackages, rel);
        if (!existsSync(target)) {
          throw new Error(`Missing workspace build for ${args.path}: ${target} (build zenith-core first)`);
        }
        return { path: target };
      }
      // Subpath imports such as "@zenith/errors/internal" or "@zenith/schema/attr".
      const sub = /^@zenith(?:-core)?\/([^/]+)\/(.+)$/.exec(args.path);
      if (sub) {
        const target = join(corePackages, sub[1], 'dist', `${sub[2]}.js`);
        if (existsSync(target)) return { path: target };
      }
      return null;
    });
  },
};

// Svelte 5 single-file components compiled by esbuild-svelte.
function sveltePlugins() {
  const esbuildSvelte = requireFromUiKit('esbuild-svelte').default ?? requireFromUiKit('esbuild-svelte');
  return [
    esbuildSvelte({
      compilerOptions: { dev: false, runes: true },
      // esbuild-svelte resolves "svelte" from the entry dir, so point it at the ui-kit install.
      svelteConfig: { compilerOptions: { runes: true } },
    }),
  ];
}

// Solid 1 JSX transformed by babel-preset-solid.
function solidPlugins() {
  const babel = requireFromUiKit('@babel/core');
  const solidPreset = requireFromUiKit('babel-preset-solid');
  return [
    {
      name: 'solid-jsx',
      setup(builder) {
        builder.onLoad({ filter: /\.jsx$/ }, async (args) => {
          const source = readFileSync(args.path, 'utf8');
          const result = await babel.transformAsync(source, {
            filename: args.path,
            babelrc: false,
            configFile: false,
            presets: [[solidPreset, { generate: 'dom', hydratable: false }]],
          });
          return { contents: result.code, loader: 'js' };
        });
      },
    },
  ];
}

const ESBUILD_DEMOS = {
  react: {
    entry: join(demosRoot, 'react', 'src', 'main.jsx'),
    jsx: 'automatic',
  },
  vue: {
    entry: join(demosRoot, 'vue', 'src', 'main.js'),
    alias: { vue: join(nodeModules, 'vue', 'dist', 'vue.esm-bundler.js') },
    define: {
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    },
  },
  lit: {
    entry: join(demosRoot, 'lit', 'src', 'main.js'),
  },
  svelte: {
    entry: join(demosRoot, 'svelte', 'src', 'main.js'),
    plugins: sveltePlugins(),
  },
  solid: {
    entry: join(demosRoot, 'solid', 'src', 'main.jsx'),
    plugins: solidPlugins(),
  },
};

// React 19 SSR demo: browser hydration bundle + Node server bundle using @zenith/mock server-side.
async function buildSsr() {
  const demoDir = join(demosRoot, 'ssr');
  const outDir = join(demoDir, 'dist');
  mkdirSync(outDir, { recursive: true });
  await build({
    entryPoints: [join(demoDir, 'src', 'client.jsx')],
    bundle: true,
    format: 'esm',
    target: ['es2022'],
    outfile: join(outDir, 'client.js'),
    jsx: 'automatic',
    plugins: [workspacePlugin],
    legalComments: 'none',
    logLevel: 'warning',
  });
  await build({
    entryPoints: [join(demoDir, 'src', 'server.jsx')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: ['node20'],
    outfile: join(outDir, 'server.mjs'),
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react-dom/server', 'react/jsx-runtime'],
    plugins: [workspacePlugin],
    legalComments: 'none',
    logLevel: 'warning',
  });
  copyFileSync(join(demosRoot, 'shared', 'styles.css'), join(outDir, 'app.css'));
  copyFileSync(join(demoDir, 'template.html'), join(outDir, 'template.html'));
  console.log('[demos] built ssr -> ssr/dist/{client.js,server.mjs,app.css,template.html}');
}

// Self-contained ESM bundle of shared/mock-api.js for Next.js / Nuxt (no bundler alias needed).
async function buildSharedMock() {
  await build({
    entryPoints: [join(demosRoot, 'shared', 'mock-api.js')],
    bundle: true,
    format: 'esm',
    target: ['es2022'],
    outfile: join(demosRoot, 'shared', 'mock-api.bundle.mjs'),
    plugins: [workspacePlugin],
    legalComments: 'none',
    logLevel: 'warning',
  });
  console.log('[demos] built shared mock bundle -> shared/mock-api.bundle.mjs');
}

const requested = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const names = requested.length > 0 ? requested : [...Object.keys(ESBUILD_DEMOS), 'ssr', 'shared'];

for (const name of names) {
  const cfg = ESBUILD_DEMOS[name];
  if (!cfg) {
    if (name === 'shared') {
      await buildSharedMock();
      continue;
    }
    if (name === 'ssr') {
      if (existsSync(join(demosRoot, 'ssr', 'src', 'server.jsx'))) await buildSsr();
      else console.log('[demos] skip ssr (no entry)');
      continue;
    }
    if (name === 'angular') {
      console.log('[demos] angular is built with the Angular CLI (cd angular && npm run build)');
      continue;
    }
    if (name === 'next') {
      console.log('[demos] next is built with the Next.js CLI (cd next && npm run build)');
      continue;
    }
    if (name === 'nuxt') {
      console.log('[demos] nuxt is built with the Nuxt CLI (cd nuxt && npm run build)');
      continue;
    }
    console.error(`[demos] unknown demo: ${name}`);
    process.exitCode = 1;
    continue;
  }
  if (!existsSync(cfg.entry)) {
    console.log(`[demos] skip ${name} (no entry ${cfg.entry})`);
    continue;
  }
  const demoDir = join(demosRoot, name);
  const outDir = join(demoDir, 'dist');
  mkdirSync(outDir, { recursive: true });
  await build({
    entryPoints: [cfg.entry],
    bundle: true,
    format: 'esm',
    target: ['es2022'],
    outfile: join(outDir, 'app.js'),
    jsx: cfg.jsx,
    define: cfg.define,
    alias: cfg.alias,
    plugins: [...(cfg.plugins ?? []), workspacePlugin],
    legalComments: 'none',
    logLevel: 'warning',
    loader: { '.svg': 'dataurl', '.png': 'dataurl' },
  });
  copyFileSync(join(demosRoot, 'shared', 'styles.css'), join(outDir, 'app.css'));
  console.log(`[demos] built ${name} -> ${name}/dist/app.js`);
}
