export const PACKAGE_META = {
  name: 'Rex DevKit',
  npmName: '@rexbiswas/devkit',
  coreImport: '@rexbiswas/devkit/core',
  version: '0.2.1',
  license: 'MIT',
  author: 'Rex Biswas',
  nodeEngine: '>=20.0.0',
  githubUrl: 'https://github.com/Rexbiswas/rex-devkit',
  npmUrl: 'https://www.npmjs.com/package/@rexbiswas/devkit',
  description:
    'Rex DevKit is a modular JavaScript and TypeScript toolkit designed to simplify everyday development with reusable utilities, developer-focused modules, and clean APIs.',
}

export const PACKAGE_MANAGERS = [
  { id: 'npm', cmd: 'npm i @rexbiswas/devkit' },
  { id: 'pnpm', cmd: 'pnpm add @rexbiswas/devkit' },
  { id: 'bun', cmd: 'bun add @rexbiswas/devkit' },
]

/**
 * Planned & implemented top-level toolkit modules for the Architecture section.
 * Only Core JavaScript Utilities is implemented in v0.2.1.
 */
export const ARCHITECTURE_MODULES = [
  {
    id: 'core',
    name: 'Core JavaScript Utilities',
    status: 'implemented',
    phase: 'Available in v0.2.1',
    importPath: '@rexbiswas/devkit/core',
    description:
      '7 zero-dependency utility suites covering Array, String, Object, Date, Number, Async, and ID generation.',
    submodules: ['Array', 'String', 'Object', 'Date', 'Number', 'Async', 'ID'],
  },
  {
    id: 'security',
    name: 'Security',
    status: 'planned',
    phase: 'Planned',
    description: 'Hashing, token verification, sanitization, and safe cryptographic helpers.',
  },
  {
    id: 'validation',
    name: 'Validation',
    status: 'planned',
    phase: 'Planned',
    description: 'Composable schema guards, runtime type assertions, and input validators.',
  },
  {
    id: 'api',
    name: 'API',
    status: 'planned',
    phase: 'Planned',
    description: 'Typed HTTP client wrappers, request builders, and response error normalization.',
  },
  {
    id: 'react',
    name: 'React',
    status: 'planned',
    phase: 'Planned',
    description: 'Ergonomic React hooks and state helpers built on top of core utilities.',
  },
  {
    id: 'cli',
    name: 'CLI',
    status: 'planned',
    phase: 'Planned',
    description: 'Terminal formatting, argument parsing, and interactive prompt primitives.',
  },
  {
    id: 'debugging',
    name: 'Debugging',
    status: 'planned',
    phase: 'Planned',
    description: 'Structured loggers, execution timers, and diagnostic inspection helpers.',
  },
  {
    id: 'database',
    name: 'Database',
    status: 'planned',
    phase: 'Planned',
    description: 'Query helpers, pagination utilities, and connection lifecycle patterns.',
  },
  {
    id: 'ui',
    name: 'UI',
    status: 'planned',
    phase: 'Planned',
    description: 'Accessible headless UI primitives and class-merging helpers.',
  },
  {
    id: 'ai',
    name: 'AI',
    status: 'planned',
    phase: 'Planned',
    description: 'Prompt formatting, streaming response parsers, and tool-call helpers.',
  },
  {
    id: 'storage',
    name: 'Storage',
    status: 'planned',
    phase: 'Planned',
    description: 'Typed localStorage, sessionStorage, and in-memory cache wrappers.',
  },
  {
    id: 'file',
    name: 'File',
    status: 'planned',
    phase: 'Planned',
    description: 'Path normalization, MIME helpers, and safe file-system utilities.',
  },
]

/**
 * Verified Core sub-modules & functions from @rexbiswas/devkit@0.2.1 (dist/index.d.ts).
 */
export const CORE_SUBMODULES = [
  {
    id: 'array',
    name: 'Array Utilities',
    shortName: 'Array',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Immutable array transformations, grouping, deduplication, set operations, and stable sorting.',
    exampleCode: `import { unique, chunk, groupBy } from '@rexbiswas/devkit';\n\nconst tags = unique(['ts', 'js', 'ts', 'vite']);\n// ['ts', 'js', 'vite']\n\nconst batches = chunk([1, 2, 3, 4, 5], 2);\n// [[1, 2], [3, 4], [5]]`,
    functions: [
      {
        name: 'unique',
        signature: 'unique<T>(array: readonly T[], keySelector?: (item: T) => unknown): T[]',
        summary: 'Returns a new array containing only unique elements, preserving first-seen order.',
      },
      {
        name: 'chunk',
        signature: 'chunk<T>(array: readonly T[], size: number): T[][]',
        summary: 'Splits an array into chunks of a specified positive integer size without mutating the input.',
      },
      {
        name: 'groupBy',
        signature: 'groupBy<T, K extends PropertyKey>(array: readonly T[], keySelector: (item: T, index: number) => K): Record<K, T[]>',
        summary: 'Groups elements into an object keyed by keySelector with prototype-safe property assignment.',
      },
      {
        name: 'flatten',
        signature: 'flatten<T = unknown>(array: readonly unknown[], depth?: number): T[]',
        summary: 'Flattens nested arrays up to the specified depth (default 1, supports Infinity).',
      },
      {
        name: 'shuffle',
        signature: 'shuffle<T>(array: readonly T[]): T[]',
        summary: 'Returns a new array shuffled using the Fisher-Yates algorithm without mutating input.',
      },
      {
        name: 'difference',
        signature: 'difference<T>(array: readonly T[], values: readonly T[]): T[]',
        summary: 'Returns elements from array not present in values using SameValueZero semantics.',
      },
      {
        name: 'intersection',
        signature: 'intersection<T>(array: readonly T[], values: readonly T[]): T[]',
        summary: 'Returns unique elements that exist in both array and values.',
      },
      {
        name: 'compact',
        signature: 'compact<T>(array: readonly T[]): Exclude<T, Falsy>[]',
        summary: 'Removes all falsy values (false, null, 0, 0n, "", undefined, NaN).',
      },
      {
        name: 'partition',
        signature: 'partition<T>(array: readonly T[], predicate: (item: T, index: number) => boolean): [T[], T[]]',
        summary: 'Splits an array into a [matching, nonMatching] tuple based on predicate.',
      },
      {
        name: 'sortBy',
        signature: "sortBy<T>(array: readonly T[], selector: keyof T | ((item: T) => SortKey), order?: 'asc' | 'desc'): T[]",
        summary: 'Returns a new stably sorted array; null and undefined values are placed at the end.',
      },
    ],
  },
  {
    id: 'string',
    name: 'String Utilities',
    shortName: 'String',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Unicode-aware case conversions, URL slug generation, truncation, word counting, and HTML escaping.',
    exampleCode: `import { slugify, camelCase, truncate } from '@rexbiswas/devkit';\n\nconst slug = slugify('Rex DevKit Engine!');\n// 'rex-devkit-engine'\n\nconst key = camelCase('user_profile_id');\n// 'userProfileId'`,
    functions: [
      {
        name: 'capitalize',
        signature: 'capitalize(str: string, lowerRest?: boolean): string',
        summary: 'Capitalizes the first Unicode code point of a string.',
      },
      {
        name: 'camelCase',
        signature: 'camelCase(str: string): string',
        summary: 'Converts spaces, hyphens, underscores, and PascalCase strings to camelCase.',
      },
      {
        name: 'kebabCase',
        signature: 'kebabCase(str: string): string',
        summary: 'Converts a string to kebab-case.',
      },
      {
        name: 'snakeCase',
        signature: 'snakeCase(str: string): string',
        summary: 'Converts a string to snake_case.',
      },
      {
        name: 'slugify',
        signature: 'slugify(str: string, separator?: string): string',
        summary: 'Normalizes Unicode (NFKD), strips diacritics, and produces a URL-friendly slug.',
      },
      {
        name: 'truncate',
        signature: 'truncate(str: string, maxLength: number, suffix?: string): string',
        summary: 'Truncates a string by Unicode code points with an optional suffix (default "...").',
      },
      {
        name: 'reverse',
        signature: 'reverse(str: string): string',
        summary: 'Reverses a string by Unicode code points without corrupting surrogate pairs.',
      },
      {
        name: 'wordCount',
        signature: 'wordCount(str: string): number',
        summary: 'Counts whitespace-delimited words in a string.',
      },
      {
        name: 'escapeHTML',
        signature: 'escapeHTML(str: string): string',
        summary: 'Escapes &, <, >, ", and \' into HTML entities for plain text interpolation.',
      },
      {
        name: 'removeWhitespace',
        signature: 'removeWhitespace(str: string): string',
        summary: 'Removes all whitespace characters from a string.',
      },
    ],
  },
  {
    id: 'object',
    name: 'Object Utilities',
    shortName: 'Object',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Prototype-safe nested accessors, deep cloning, recursive merging, structural equality, and flattening.',
    exampleCode: `import { deepMerge, pick, get } from '@rexbiswas/devkit';\n\nconst config = deepMerge({ port: 3000 }, { port: 5173, host: true });\nconst host = get(config, 'host', false); // true\nconst subset = pick(config, ['port']); // { port: 5173 }`,
    functions: [
      {
        name: 'deepClone',
        signature: 'deepClone<T>(value: T): T',
        summary: 'Creates a deep clone using structuredClone when available, supporting circular refs.',
      },
      {
        name: 'deepMerge',
        signature: 'deepMerge<T extends Record<string, unknown>>(target: T, ...sources: Record<string, unknown>[]): Record<string, unknown>',
        summary: 'Recursively merges plain objects without mutating inputs and ignores __proto__ keys.',
      },
      {
        name: 'pick',
        signature: 'pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K>',
        summary: 'Returns a new object containing only the specified own properties.',
      },
      {
        name: 'omit',
        signature: 'omit<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K>',
        summary: 'Returns a new object with the specified own properties excluded.',
      },
      {
        name: 'get',
        signature: 'get<T = unknown>(obj: unknown, path: string | readonly (string | number)[], defaultValue?: T): T',
        summary: 'Safely retrieves a nested property at path, blocking prototype pollution keys.',
      },
      {
        name: 'set',
        signature: 'set<T extends Record<string, unknown>>(obj: T, path: string | readonly (string | number)[], value: unknown): T',
        summary: 'Returns a new object with value set at nested path without mutating obj.',
      },
      {
        name: 'has',
        signature: 'has(obj: unknown, path: string | readonly (string | number)[]): boolean',
        summary: 'Checks whether an own nested property exists at path on obj.',
      },
      {
        name: 'isEmpty',
        signature: 'isEmpty(value: unknown): boolean',
        summary: 'Checks emptiness for null, undefined, strings, arrays, Maps, Sets, and plain objects.',
      },
      {
        name: 'deepEqual',
        signature: 'deepEqual(a: unknown, b: unknown): boolean',
        summary: 'Performs deep structural equality supporting Date, RegExp, Map, Set, and circular refs.',
      },
      {
        name: 'flattenObject',
        signature: 'flattenObject(obj: Record<string, unknown>, delimiter?: string): Record<string, unknown>',
        summary: 'Flattens nested plain objects into a single-level record using delimiter (default ".").',
      },
    ],
  },
  {
    id: 'date',
    name: 'Date Utilities',
    shortName: 'Date',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Native Intl formatting, relative time strings, calendar-day arithmetic, and UTC-safe day boundaries.',
    exampleCode: `import { formatDate, addDays, isWeekend } from '@rexbiswas/devkit';\n\nconst label = formatDate(new Date('2026-12-16'), { dateStyle: 'medium', timeZone: 'UTC' });\nconst nextWeek = addDays(new Date('2026-12-16'), 7, true);`,
    functions: [
      {
        name: 'formatDate',
        signature: 'formatDate(input: DateInput, options?: FormatDateOptions): string',
        summary: 'Formats a date using Intl.DateTimeFormat with optional locale and timeZone.',
      },
      {
        name: 'timeAgo',
        signature: 'timeAgo(input: DateInput, now?: DateInput, locale?: string): string',
        summary: 'Formats relative elapsed time using Intl.RelativeTimeFormat.',
      },
      {
        name: 'dateDifference',
        signature: "dateDifference(from: DateInput, to: DateInput, unit?: 'milliseconds' | 'seconds' | 'minutes' | 'hours' | 'days'): number",
        summary: 'Computes elapsed-time difference (to - from) in the specified unit.',
      },
      {
        name: 'addDays',
        signature: 'addDays(input: DateInput, days: number, utc?: boolean): Date',
        summary: 'Returns a new Date with calendar days added without mutating the input.',
      },
      {
        name: 'subtractDays',
        signature: 'subtractDays(input: DateInput, days: number, utc?: boolean): Date',
        summary: 'Returns a new Date with calendar days subtracted without mutating the input.',
      },
      {
        name: 'isToday',
        signature: 'isToday(input: DateInput, now?: DateInput, utc?: boolean): boolean',
        summary: 'Returns true if input falls on the same calendar date as now.',
      },
      {
        name: 'isWeekend',
        signature: 'isWeekend(input: DateInput, utc?: boolean): boolean',
        summary: 'Returns true if input falls on a Saturday or Sunday.',
      },
      {
        name: 'startOfDay',
        signature: 'startOfDay(input: DateInput, utc?: boolean): Date',
        summary: 'Returns a new Date set to 00:00:00.000 for the given day.',
      },
      {
        name: 'endOfDay',
        signature: 'endOfDay(input: DateInput, utc?: boolean): Date',
        summary: 'Returns a new Date set to 23:59:59.999 for the given day.',
      },
    ],
  },
  {
    id: 'number',
    name: 'Number Utilities',
    shortName: 'Number',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Range clamping, precision rounding, array math, and Intl number & currency formatting.',
    exampleCode: `import { clamp, round, formatCurrency } from '@rexbiswas/devkit';\n\nconst bounded = clamp(15, 0, 10); // 10\nconst rounded = round(1.005, 2); // 1.01\nconst price = formatCurrency(1299, 'USD'); // '$1,299.00'`,
    functions: [
      {
        name: 'clamp',
        signature: 'clamp(value: number, min: number, max: number): number',
        summary: 'Clamps value to the inclusive range [min, max]; throws RangeError on invalid bounds.',
      },
      {
        name: 'round',
        signature: 'round(value: number, precision?: number): number',
        summary: 'Rounds half-up to precision decimal places using exponent shifting.',
      },
      {
        name: 'randomNumber',
        signature: 'randomNumber(min: number, max: number, integer?: boolean): number',
        summary: 'Generates a pseudo-random number in [min, max) or inclusive [min, max] when integer=true.',
      },
      {
        name: 'percentage',
        signature: 'percentage(part: number, total: number, precision?: number): number',
        summary: 'Calculates (part / total) * 100 rounded to precision decimal places.',
      },
      {
        name: 'average',
        signature: 'average(numbers: readonly number[]): number',
        summary: 'Computes the arithmetic mean of a non-empty array of finite numbers.',
      },
      {
        name: 'sum',
        signature: 'sum(numbers: readonly number[]): number',
        summary: 'Computes the sum of an array of finite numbers (0 for empty arrays).',
      },
      {
        name: 'min',
        signature: 'min(numbers: readonly number[]): number',
        summary: 'Returns the minimum value in a non-empty array of finite numbers.',
      },
      {
        name: 'max',
        signature: 'max(numbers: readonly number[]): number',
        summary: 'Returns the maximum value in a non-empty array of finite numbers.',
      },
      {
        name: 'formatNumber',
        signature: 'formatNumber(value: number, options?: FormatNumberOptions): string',
        summary: 'Formats a finite number using Intl.NumberFormat (default locale "en-US").',
      },
      {
        name: 'formatCurrency',
        signature: 'formatCurrency(value: number, currency: string, options?: FormatCurrencyOptions): string',
        summary: 'Formats a finite number as a currency string using ISO 4217 currency codes.',
      },
    ],
  },
  {
    id: 'async',
    name: 'Async Utilities',
    shortName: 'Async',
    status: 'implemented',
    importPath: '@rexbiswas/devkit/core',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'AbortSignal-aware sleep, debounce/throttle with cancel, exponential backoff retry, timeouts, and task queues.',
    exampleCode: `import { retry, withTimeout, createQueue } from '@rexbiswas/devkit/core';\n\nconst queue = createQueue({ concurrency: 2 });\nconst data = await retry(() => withTimeout(fetch('/api/health'), 3000), {\n  retries: 3,\n  delayMs: 200,\n});`,
    functions: [
      {
        name: 'sleep',
        signature: 'sleep(ms: number, signal?: AbortSignal): Promise<void>',
        summary: 'Resolves after ms milliseconds or rejects with AbortError if signal aborts.',
      },
      {
        name: 'debounce',
        signature: 'debounce<T>(fn: T, delayMs: number, options?: DebounceOptions): DebouncedFunction<T>',
        summary: 'Delays invocation until delayMs after last call; exposes .cancel() and .flush().',
      },
      {
        name: 'throttle',
        signature: 'throttle<T>(fn: T, intervalMs: number, options?: ThrottleOptions): ThrottledFunction<T>',
        summary: 'Invokes fn at most once per intervalMs; exposes .cancel().',
      },
      {
        name: 'retry',
        signature: 'retry<T>(fn: (attempt: number) => Promise<T> | T, options?: RetryOptions): Promise<T>',
        summary: 'Executes an operation with exponential backoff retries and AbortSignal support.',
      },
      {
        name: 'timeout',
        signature: 'timeout(ms: number, message?: string, signal?: AbortSignal): Promise<never>',
        summary: 'Rejects with TimeoutError after ms milliseconds unless aborted earlier.',
      },
      {
        name: 'promiseAllSettled',
        signature: 'promiseAllSettled<T extends readonly unknown[]>(tasks: T): Promise<...>',
        summary: 'Resolves all promises or task functions with preserved tuple/element types.',
      },
      {
        name: 'withTimeout',
        signature: 'withTimeout<T>(task: Promise<T> | (() => Promise<T>), ms: number, options?: WithTimeoutOptions): Promise<T>',
        summary: 'Races task against a timeout of ms and cleans up the timer upon settlement.',
      },
      {
        name: 'createQueue',
        signature: 'createQueue(options?: QueueOptions): TaskQueue',
        summary: 'Creates a FIFO concurrency-limited async task queue with .add(), .clear(), and .onIdle().',
      },
    ],
  },
  {
    id: 'id',
    name: 'ID Utilities',
    shortName: 'ID',
    status: 'implemented',
    importPath: '@rexbiswas/devkit',
    subpathImport: '@rexbiswas/devkit/core',
    description:
      'Cryptographically secure UUID v4, NanoID-compatible IDs, short Base58 IDs, and custom-alphabet generators.',
    exampleCode: `import { generateUUID, generateNanoId, generateShortId } from '@rexbiswas/devkit';\n\nconst uuid = generateUUID();\nconst nano = generateNanoId(); // 21-char URL-safe ID\nconst short = generateShortId(8); // Base58 short ID`,
    functions: [
      {
        name: 'generateId',
        signature: 'generateId(length?: number, alphabet?: string): string',
        summary: 'Generates a cryptographically random identifier using rejection sampling to avoid modulo bias.',
      },
      {
        name: 'generateUUID',
        signature: 'generateUUID(): string',
        summary: 'Generates an RFC 4122 v4 UUID using crypto.randomUUID or crypto.getRandomValues.',
      },
      {
        name: 'generateNanoId',
        signature: 'generateNanoId(size?: number, alphabet?: string): string',
        summary: 'Generates a URL-safe NanoID-compatible identifier (default length 21).',
      },
      {
        name: 'generateShortId',
        signature: 'generateShortId(length?: number, alphabet?: string): string',
        summary: 'Generates a compact Base58-style alphanumeric short ID (default length 8).',
      },
    ],
  },
]
