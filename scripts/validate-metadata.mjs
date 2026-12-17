#!/usr/bin/env node
/**
 * Validates generated package metadata in src/generated/*.json before website build.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const GEN_DIR = path.join(ROOT_DIR, 'src', 'generated')

const REQUIRED_FILES = ['package.json', 'modules.json', 'api.json', 'versions.json', 'changelog.json']

for (const file of REQUIRED_FILES) {
  const fullPath = path.join(GEN_DIR, file)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing generated metadata file: src/generated/${file}`)
  }
}

const pkg = JSON.parse(fs.readFileSync(path.join(GEN_DIR, 'package.json'), 'utf8'))
const modules = JSON.parse(fs.readFileSync(path.join(GEN_DIR, 'modules.json'), 'utf8'))
const api = JSON.parse(fs.readFileSync(path.join(GEN_DIR, 'api.json'), 'utf8'))
const versions = JSON.parse(fs.readFileSync(path.join(GEN_DIR, 'versions.json'), 'utf8'))
const changelog = JSON.parse(fs.readFileSync(path.join(GEN_DIR, 'changelog.json'), 'utf8'))

for (const [name, data] of Object.entries({ pkg, modules, api, versions, changelog })) {
  if (data._generated !== true) {
    throw new Error(`Generated marker (_generated: true) missing in ${name}.json`)
  }
}

if (pkg.version !== versions.latest || pkg.version !== changelog.latest) {
  throw new Error(
    `Version mismatch across generated files: package=${pkg.version}, versions=${versions.latest}, changelog=${changelog.latest}`
  )
}

if (!Array.isArray(api.entries) || api.entries.length === 0) {
  throw new Error('Generated api.json has no exported entries')
}

// Ensure no secret-like strings leaked into generated JSON
const combinedText = fs
  .readdirSync(GEN_DIR)
  .map((f) => fs.readFileSync(path.join(GEN_DIR, f), 'utf8'))
  .join('\n')

if (/(ghp_|github_pat_|npm_[A-Za-z0-9]{20,}|CLOUDFLARE_API_TOKEN)/i.test(combinedText)) {
  throw new Error('Potential secret pattern detected in src/generated/')
}

console.log(
  `Validated generated metadata: ${pkg.name}@${pkg.version}, ${api.entries.length} API entries, ${versions.versions.length} versions.`
)
