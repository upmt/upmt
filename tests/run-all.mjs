#!/usr/bin/env node
/**
 * Unified non-regression test runner for μPMT (`feat/generic-diachronic-views`).
 * Zero extra npm dependencies: uses Node's built-in `node:test` + local `esbuild`.
 *
 * Usage:
 *   node tests/run-all.mjs          # Static guards + Unit tests + Store/Undo integration tests
 *   node tests/run-all.mjs --full   # Also runs vue-tsc, eslint, and quasar build
 */
import { execSync, spawnSync } from 'node:child_process'
import { mkdirSync, rmSync, readdirSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const FULL_MODE = process.argv.includes('--full')
const ESBUILD_BIN = path.join(ROOT, 'node_modules/.bin/esbuild')

function runStep (label, cmd, args) {
  console.log(`\n━━━ ${label} ━━━`)
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' })
  if (res.status !== 0) {
    console.error(`✖ Failed: ${label} (exit ${res.status})`)
    process.exit(res.status ?? 1)
  }
}

const tmpDir = path.join(ROOT, 'tests/.tmp-bundle')
rmSync(tmpDir, { recursive: true, force: true })
mkdirSync(tmpDir, { recursive: true })

try {
  // 1. Approach 1: Static & Architectural Guards
  runStep(
    'Approach 1 — Static & Architectural Compliance Guards',
    process.execPath,
    ['--test', 'tests/static/architecture.test.mjs']
  )

  // 2. Bundle TypeScript Unit & Integration tests using existing local esbuild
  const tsTestFiles = [
    ...readdirSync(path.join(ROOT, 'tests/unit'))
      .filter((f) => f.endsWith('.test.ts'))
      .map((f) => path.join(ROOT, 'tests/unit', f)),
    ...readdirSync(path.join(ROOT, 'tests/integration'))
      .filter((f) => f.endsWith('.test.ts'))
      .map((f) => path.join(ROOT, 'tests/integration', f))
  ]

  const bundledPaths = []
  for (const entry of tsTestFiles) {
    const relName = path.relative(path.join(ROOT, 'tests'), entry).replace(/\.ts$/, '.mjs')
    const outFile = path.join(tmpDir, relName)
    execSync(
      `"${ESBUILD_BIN}" "${entry}" --bundle --platform=node --format=esm --target=node20 ` +
      `--tsconfig="${path.join(ROOT, 'tsconfig.json')}" ` +
      `--alias:stores="${path.join(ROOT, 'src/stores')}" ` +
      `--alias:src="${path.join(ROOT, 'src')}" ` +
      `--alias:components="${path.join(ROOT, 'src/components')}" ` +
      `--packages=external ` +
      `--outfile="${outFile}"`,
      { cwd: ROOT, stdio: 'pipe' }
    )
    bundledPaths.push(outFile)
  }

  // 3. Approach 2: Pure Algorithmic Unit Tests
  const unitBundles = bundledPaths.filter((p) => p.includes(`${path.sep}unit${path.sep}`))
  runStep(
    'Approach 2 — Pure Algorithmic Unit Tests',
    process.execPath,
    ['--test', ...unitBundles]
  )

  // 4. Approach 3: Headless Pinia ORM + PiniaHistory Integration Tests
  const integrationBundles = bundledPaths.filter((p) => p.includes(`${path.sep}integration${path.sep}`))
  runStep(
    'Approach 3 — Headless Pinia ORM & Undo/Redo Integration Tests',
    process.execPath,
    ['--test', ...integrationBundles]
  )

  // Optional --full gate: TypeScript + ESLint + Production Build
  if (FULL_MODE) {
    runStep('Quality Gate — vue-tsc --noEmit', 'npx', ['vue-tsc', '--noEmit'])
    runStep('Quality Gate — npm run lint', 'npm', ['run', 'lint'])
    runStep('Quality Gate — npm run build', 'npm', ['run', 'build'])
  }

  console.log('\n✔ All non-regression suites passed!')
} finally {
  rmSync(tmpDir, { recursive: true, force: true })
}
