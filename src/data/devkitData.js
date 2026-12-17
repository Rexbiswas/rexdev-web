import generatedPackage from '../generated/package.json'
import generatedModules from '../generated/modules.json'
import generatedApi from '../generated/api.json'
import generatedVersions from '../generated/versions.json'
import generatedChangelog from '../generated/changelog.json'

export const PACKAGE_META = {
  name: 'Rex DevKit',
  npmName: generatedPackage.name,
  coreImport: '@rexbiswas/devkit/core',
  version: generatedPackage.version,
  license: generatedPackage.license,
  author: generatedPackage.author,
  nodeEngine: generatedPackage.nodeEngine,
  exports: generatedPackage.exports,
  githubUrl: generatedPackage.githubUrl,
  npmUrl: generatedPackage.npmUrl,
  description:
    'Rex DevKit is a modular JavaScript and TypeScript toolkit designed to simplify everyday development with reusable utilities, developer-focused modules, and clean APIs.',
}

export const PACKAGE_MANAGERS = [
  { id: 'npm', cmd: generatedPackage.installCommands.npm },
  { id: 'pnpm', cmd: generatedPackage.installCommands.pnpm },
  { id: 'bun', cmd: generatedPackage.installCommands.bun },
]

export const VERSIONS_DATA = generatedVersions
export const CHANGELOG_DATA = generatedChangelog
export const GENERATED_API = generatedApi

const MODULE_DESCRIPTIONS = {
  core: '7 zero-dependency utility suites covering Array, String, Object, Date, Number, Async, and ID generation.',
  security: 'Hashing, token verification, sanitization, and safe cryptographic helpers.',
  validation: 'Composable schema guards, runtime type assertions, and input validators.',
  api: 'Typed HTTP client wrappers, request builders, and response error normalization.',
  react: 'Ergonomic React hooks and state helpers built on top of core utilities.',
  cli: 'Terminal formatting, argument parsing, and interactive prompt primitives.',
  debug: 'Structured loggers, execution timers, and diagnostic inspection helpers.',
  database: 'Query helpers, pagination utilities, and connection lifecycle patterns.',
  ui: 'Accessible headless UI primitives and class-merging helpers.',
  ai: 'Prompt formatting, streaming response parsers, and tool-call helpers.',
  storage: 'Typed localStorage, sessionStorage, and in-memory cache wrappers.',
  file: 'Path normalization, MIME helpers, and safe file-system utilities.',
}

/**
 * Derived directly from src/generated/modules.json.
 * Only modules with verified source exports are marked 'implemented'.
 */
export const ARCHITECTURE_MODULES = generatedModules.modules.map((mod) => ({
  id: mod.id,
  name: mod.id === 'debug' ? 'Debugging' : mod.name,
  status: mod.status,
  phase: mod.status === 'implemented' ? `Available in v${generatedPackage.version}` : 'Planned',
  importPath: mod.importPath,
  description: MODULE_DESCRIPTIONS[mod.id] ?? `${mod.name} utilities module.`,
  submodules: mod.submodules?.map((s) => s.name) ?? [],
}))

const SUBMODULE_DESCRIPTIONS = {
  array: 'Immutable array transformations, grouping, deduplication, set operations, and stable sorting.',
  string: 'Unicode-aware case conversions, URL slug generation, truncation, word counting, and HTML escaping.',
  object: 'Prototype-safe nested accessors, deep cloning, recursive merging, structural equality, and flattening.',
  date: 'Native Intl formatting, relative time strings, calendar-day arithmetic, and UTC-safe day boundaries.',
  number: 'Range clamping, precision rounding, array math, and Intl number & currency formatting.',
  async: 'AbortSignal-aware sleep, debounce/throttle with cancel, exponential backoff retry, timeouts, and task queues.',
  id: 'Cryptographically secure UUID v4, NanoID-compatible IDs, short Base58 IDs, and custom-alphabet generators.',
}

export const CORE_SUBMODULES = generatedModules.coreSubmodules.map((sub) => {
  const fns = generatedApi.entries.filter(
    (entry) => entry.module === sub.id && entry.kind === 'function'
  )
  return {
    id: sub.id,
    name: `${sub.name} Utilities`,
    shortName: sub.name,
    status: sub.status,
    importPath: sub.importPath,
    subpathImport: sub.subpathImport,
    description: SUBMODULE_DESCRIPTIONS[sub.id] ?? `${sub.name} utilities.`,
    functions: fns.map((fn) => ({
      name: fn.name,
      signature: fn.signature,
      summary: fn.description ?? 'Verified export from @rexbiswas/devkit.',
    })),
  }
})
