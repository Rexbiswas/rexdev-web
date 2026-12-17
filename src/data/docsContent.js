import { ARCHITECTURE_MODULES, CORE_SUBMODULES, PACKAGE_META } from './devkitData'

export const DOC_GROUPS = [
  {
    id: 'start',
    label: 'Getting Started',
    items: [
      { path: '/docs/getting-started', title: 'Introduction & Quick Start' },
      { path: '/docs/installation', title: 'Installation' },
    ],
  },
  {
    id: 'arch',
    label: 'Architecture & Modules',
    items: [
      { path: '/docs/architecture', title: 'Package Architecture' },
      { path: '/docs/core', title: 'Core Overview' },
      { path: '/docs/core/array', title: 'Core / Array' },
      { path: '/docs/core/string', title: 'Core / String' },
      { path: '/docs/core/object', title: 'Core / Object' },
      { path: '/docs/core/date', title: 'Core / Date' },
      { path: '/docs/core/number', title: 'Core / Number' },
      { path: '/docs/core/async', title: 'Core / Async' },
      { path: '/docs/core/id', title: 'Core / ID' },
      { path: '/docs/modules', title: 'Modules Roadmap' },
    ],
  },
  {
    id: 'ref',
    label: 'Reference & Guides',
    items: [
      { path: '/docs/api-reference', title: 'API Reference' },
      { path: '/docs/guides', title: 'Usage, Tree-Shaking & Compat' },
      { path: '/docs/examples', title: 'Verified Examples' },
      { path: '/docs/releases', title: 'Releases & Changelog' },
      { path: '/docs/troubleshooting', title: 'Troubleshooting' },
    ],
  },
]

export const ALL_DOC_PAGES = DOC_GROUPS.flatMap((g) => g.items)

export const DOC_PAGES_CONTENT = {
  '/docs/getting-started': {
    title: 'Introduction to Rex DevKit',
    subtitle: `Modular JavaScript and TypeScript developer toolkit (${PACKAGE_META.npmName} v${PACKAGE_META.version}).`,
    sections: [
      {
        id: 'overview',
        heading: 'What is Rex DevKit?',
        body: [
          'Rex DevKit is an all-in-one, modular JavaScript and TypeScript developer toolkit designed with zero runtime dependencies, strict TypeScript safety, and tree-shakeable ESM and CommonJS entry points.',
          `In v${PACKAGE_META.version}, Phase 2 (Core Utilities Engine) is implemented and published, providing 7 core utility suites exported from @rexbiswas/devkit and @rexbiswas/devkit/core.`,
        ],
        code: {
          label: 'Quick Start (TypeScript / ESM)',
          content: `import { unique, slugify, deepClone, clamp, generateUUID } from '@rexbiswas/devkit';
import { retry, createQueue } from '@rexbiswas/devkit/core';

const items = unique([1, 2, 2, 3]); // [1, 2, 3]
const slug = slugify('Rex DevKit Engine!'); // 'rex-devkit-engine'
const copy = deepClone({ ok: true });
const bounded = clamp(15, 0, 10); // 10
const id = generateUUID();`,
        },
      },
      {
        id: 'import-paths',
        heading: 'Import & Export Entry Points',
        body: [
          'The package defines two conditional export paths in package.json: "." (@rexbiswas/devkit) and "./core" (@rexbiswas/devkit/core). Both ship ESM (.js), CommonJS (.cjs), and TypeScript declarations (.d.ts and .d.cts).',
        ],
        code: {
          label: 'Root vs. Core Subpath',
          content: `// Root entry (exports PACKAGE_NAME, PACKAGE_VERSION, and all core utilities)
import { PACKAGE_NAME, PACKAGE_VERSION, formatDate } from '@rexbiswas/devkit';

// Core subpath (exports CORE_MODULE_NAME and all core utilities)
import { CORE_MODULE_NAME, debounce, throttle } from '@rexbiswas/devkit/core';`,
        },
      },
      {
        id: 'status-scope',
        heading: 'Current Implementation Scope',
        body: [
          'Core JavaScript Utilities (Array, String, Object, Date, Number, Async, ID) are implemented, unit-tested, and published. Additional domain modules (Security, Validation, API, React, CLI, Debugging, Database, UI, AI, Storage, File) are planned for upcoming phases.',
        ],
      },
    ],
  },

  '/docs/installation': {
    title: 'Installation',
    subtitle: 'Install @rexbiswas/devkit in Node.js >=20.0.0 or modern bundler projects.',
    sections: [
      {
        id: 'package-managers',
        heading: 'Package Managers',
        body: [
          'Rex DevKit has zero runtime dependencies and requires Node.js >=20.0.0 as specified in package.json engines.',
        ],
        code: {
          label: 'Install with npm, pnpm, or bun',
          content: `npm i @rexbiswas/devkit
# or
pnpm add @rexbiswas/devkit
# or
bun add @rexbiswas/devkit`,
        },
      },
      {
        id: 'esm-cjs',
        heading: 'ESM & CommonJS Resolution',
        body: [
          'package.json sets "type": "module" with conditional exports for both "import" (ESM) and "require" (CommonJS). Your bundler or Node.js runtime automatically selects the matching target.',
        ],
        code: {
          label: 'CommonJS (Node.js) Usage',
          content: `const { unique, slugify, clamp } = require('@rexbiswas/devkit');
const { retry } = require('@rexbiswas/devkit/core');`,
        },
      },
    ],
  },

  '/docs/architecture': {
    title: 'Package Architecture',
    subtitle: 'Module boundaries, tsdown build pipeline, type declarations, testing, and release workflow.',
    sections: [
      {
        id: 'module-boundaries',
        heading: 'Module Boundaries & Public API Design',
        body: [
          'Source code under src/ is organized by domain: src/core/{array,async,date,id,number,object,string} and src/shared/constants.ts are active. Domain directories for upcoming phases (security, validation, api, react, cli, debug, database, ui, ai, storage, file) are separated to preserve clean boundaries.',
          'All core functions avoid mutating input arrays, objects, or Date instances, and object path helpers (get, set, has, deepMerge, flattenObject, groupBy) explicitly guard against prototype pollution keys (__proto__, constructor, prototype).',
        ],
      },
      {
        id: 'build-dts',
        heading: 'Build System & Type Declarations',
        body: [
          'The package is bundled with tsdown (tsdown.config.ts) targeting es2022 with format: ["esm", "cjs"], dts: true, sourcemap: true, clean: true, and treeshake: true.',
          'Entry points are index (src/index.ts) and core/index (src/core/index.ts), producing dist/index.js, dist/index.cjs, dist/index.d.ts, dist/index.d.cts, and corresponding dist/core/* files.',
        ],
      },
      {
        id: 'testing-ci',
        heading: 'Testing, Versioning & Publishing',
        body: [
          'Unit tests run with Vitest (vitest.config.ts) in the node environment with @vitest/coverage-v8. Package integrity is validated with publint (check:package) and @arethetypeswrong/cli (check:types --profile node16).',
          'GitHub Actions (.github/workflows/ci.yml) runs typecheck, test, lint, build, check:package, and check:types on Node.js 22 for pushes and pull requests. Versioning follows Semantic Versioning (currently v0.2.1).',
        ],
      },
      {
        id: 'selective-imports',
        heading: 'Importing Only What You Need',
        body: [
          'package.json declares "sideEffects": false and tsdown enables tree-shaking. Use named imports from @rexbiswas/devkit or @rexbiswas/devkit/core so your bundler drops unused utilities.',
        ],
        code: {
          label: 'Tree-shakeable Named Imports',
          content: `// Preferred: named imports allow bundlers to eliminate unused functions
import { slugify } from '@rexbiswas/devkit/core';`,
        },
      },
    ],
  },

  '/docs/core': {
    title: 'Core JavaScript Utilities',
    subtitle: '7 implemented, zero-dependency utility suites in @rexbiswas/devkit v0.2.1.',
    sections: CORE_SUBMODULES.map((sub) => ({
      id: sub.id,
      heading: `${sub.name} (${sub.functions.length} functions)`,
      body: [
        sub.description,
        `Functions: ${sub.functions.map((f) => f.name).join(', ')}.`,
      ],
      code: {
        label: `Import from ${sub.importPath}`,
        content: sub.exampleCode,
      },
    })),
  },

  '/docs/modules': {
    title: 'Toolkit Modules & Roadmap',
    subtitle: 'Clear separation between implemented v0.2.1 modules and planned future phases.',
    sections: [
      {
        id: 'implemented',
        heading: 'Implemented in v0.2.1',
        body: [
          'Core JavaScript Utilities is the only implemented and published module in v0.2.1, exported via @rexbiswas/devkit and @rexbiswas/devkit/core.',
        ],
      },
      {
        id: 'planned-list',
        heading: 'Planned Modules (Not Yet Implemented)',
        body: ARCHITECTURE_MODULES.filter((m) => m.status === 'planned').map(
          (m) => `${m.name} (Planned): ${m.description}`
        ),
      },
    ],
  },

  '/docs/guides': {
    title: 'Usage, Tree-Shaking & Compatibility',
    subtitle: 'TypeScript, JavaScript, error-handling conventions, and runtime compatibility.',
    sections: [
      {
        id: 'ts-js-usage',
        heading: 'TypeScript & JavaScript Usage',
        body: [
          'Rex DevKit is compiled with TypeScript strict mode (noImplicitAny, noUncheckedIndexedAccess, verbatimModuleSyntax). Bundled .d.ts and .d.cts declarations work with Node16, NodeNext, and Bundler moduleResolution.',
          'JavaScript projects can use either ESM import syntax or CommonJS require().',
        ],
      },
      {
        id: 'tree-shaking',
        heading: 'Tree-Shaking',
        body: [
          'With "sideEffects": false in package.json and ESM builds in dist/index.js and dist/core/index.js, modern bundlers (Vite, Rollup, webpack, esbuild) tree-shake unused exports when you use named imports.',
        ],
      },
      {
        id: 'error-handling',
        heading: 'Error-Handling Conventions',
        body: [
          'Numeric utilities (clamp, percentage, average, min, max) throw RangeError on invalid bounds, empty arrays, or NaN/Infinity inputs; sum throws TypeError for non-array inputs.',
          'Async utilities (sleep, timeout, withTimeout, retry, createQueue) support AbortSignal and reject with AbortError on cancellation or TimeoutError on timeout. Retry treats AbortError, TypeError, RangeError, SyntaxError, ReferenceError, and errors with retryable: false as non-retryable by default.',
        ],
      },
      {
        id: 'compatibility',
        heading: 'Browser & Node.js Compatibility',
        body: [
          'Node.js: >=20.0.0 (enforced in package.json engines; CI runs on Node 22).',
          'Browsers: Modern ES2022-compatible browsers providing globalThis.crypto (for id utilities), globalThis.structuredClone (for deepClone), Intl.*Format (for date/number formatting), and AbortController/AbortSignal.',
        ],
      },
    ],
  },

  '/docs/examples': {
    title: 'Verified Examples',
    subtitle: 'Runnable TypeScript and JavaScript examples using verified @rexbiswas/devkit@0.2.1 exports.',
    sections: [
      {
        id: 'ts-example',
        heading: 'TypeScript (ESM)',
        body: ['Matches examples/typescript/core-usage.ts from the repository.'],
        code: {
          label: 'core-usage.ts',
          content: `import {
  PACKAGE_NAME,
  PACKAGE_VERSION,
  clamp,
  deepClone,
  generateUUID,
  slugify,
  unique,
} from '@rexbiswas/devkit';
import { CORE_MODULE_NAME, chunk } from '@rexbiswas/devkit/core';

const numbers: number[] = unique([1, 1, 2, 3]);
const pairs: number[][] = chunk(numbers, 2);
const slug: string = slugify(\`\${PACKAGE_NAME} \${PACKAGE_VERSION} \${CORE_MODULE_NAME}\`);
const cloned = deepClone({ pairs, slug });
const bounded: number = clamp(cloned.pairs.length, 0, 10);
const id: string = generateUUID();`,
        },
      },
      {
        id: 'async-example',
        heading: 'Async Queue & Retry',
        body: ['Combine createQueue, retry, and withTimeout with AbortSignal support.'],
        code: {
          label: 'async-queue.ts',
          content: `import { createQueue, retry, withTimeout } from '@rexbiswas/devkit/core';

const queue = createQueue({ concurrency: 2 });

export async function fetchWithResilience(url: string) {
  return queue.add((signal) =>
    retry(
      () => withTimeout(fetch(url, { signal }), 3000),
      { retries: 3, delayMs: 150, signal }
    )
  );
}`,
        },
      },
    ],
  },

  '/docs/troubleshooting': {
    title: 'Troubleshooting',
    subtitle: 'Solutions for common setup, module resolution, and runtime issues.',
    sections: [
      {
        id: 'node-version',
        heading: 'Node.js Version Below 20.0.0',
        body: [
          '@rexbiswas/devkit declares engines.node: ">=20.0.0". Upgrade to Node.js 20 LTS or 22 LTS if you encounter missing global crypto or structuredClone APIs.',
        ],
      },
      {
        id: 'planned-imports',
        heading: 'Importing Planned Modules (e.g. /security, /react)',
        body: [
          'Only "." (@rexbiswas/devkit) and "./core" (@rexbiswas/devkit/core) are exported in v0.2.1. Importing subpaths like @rexbiswas/devkit/security will fail until those modules are implemented in future phases.',
        ],
      },
      {
        id: 'ts-resolution',
        heading: 'TypeScript Cannot Find Types',
        body: [
          'Ensure tsconfig.json uses "moduleResolution": "Bundler", "Node16", or "NodeNext" so TypeScript reads the conditional "exports" map in package.json.',
        ],
      },
    ],
  },
}
