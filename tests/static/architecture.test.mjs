/**
 * Approach 1 — Static & Architectural Regression Guards (AGENTS.md compliance).
 *
 * Verifies automatically:
 * 1. Only authorized existing core files are modified relative to `dev`.
 * 2. Zero `: any`, `as any`, or `eslint-disable` directives in new code.
 * 3. 100% `<style scoped>` encapsulation across all new Vue components.
 * 4. No blue root-node regression in generic Synchronic SVG graph components.
 * 5. 100% of `t('diachronicViews.*')` and `t('synchronicSvg.*')` keys exist in `en-US`.
 * 6. Global menu order & removal of obsolete Synchronic SVG (Beta) / Interviews (V1).
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { execSync } from 'node:child_process'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()

const NEW_CODE_DIRS = [
  'src/components/diachronic',
  'src/components/synchronicGraph',
  'src/composables',
  'src/utils/diachronic',
  'src/utils/synchronicGraph'
]

const NEW_PAGES = [
  'src/pages/DiachronicSynchronicMatrixPage.vue',
  'src/pages/GenericSynchronicGraphPage.vue',
  'src/pages/InterviewWorkspacePage.vue',
  'src/pages/InterviewsListPage.vue',
  'src/pages/SequenceAlignmentPage.vue',
  'src/pages/SynchronicOrganizerPage.vue',
  'src/pages/TransitionGraphPage.vue'
]

function collectFiles (exts) {
  const files = []
  for (const dir of NEW_CODE_DIRS) {
    const absDir = path.join(ROOT, dir)
    for (const entry of readdirSync(absDir)) {
      const full = path.join(absDir, entry)
      if (statSync(full).isFile() && exts.some((ext) => entry.endsWith(ext))) {
        files.push(path.relative(ROOT, full))
      }
    }
  }
  for (const page of NEW_PAGES) {
    if (exts.some((ext) => page.endsWith(ext))) {
      files.push(page)
    }
  }
  return files
}

test('AGENTS.md §1: only authorized existing core files are modified vs dev', () => {
  const allowed = new Set([
    'src/router/routes.ts',
    'src/layouts/MainLayout.vue',
    'src/i18n/en-US/index.ts',
    // Explicitly authorized 2-line change to open projects in the new Project editor
    'src/components/ProjectCard.vue',
    // Pre-existing local workspace diff before branch work
    'package.json',
    'package-lock.json'
  ])
  const diffOutput = execSync('git diff --diff-filter=MD --name-only dev', { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const unauthorized = diffOutput.filter((f) => !allowed.has(f))
  assert.deepEqual(
    unauthorized,
    [],
    `Unauthorized modified core files vs dev: ${unauthorized.join(', ')}`
  )
})

test('AGENTS.md §6: zero unjustified `any` or `eslint-disable` in new code', () => {
  const files = collectFiles(['.ts', '.vue'])
  const violations = []
  const forbidden = /:\s*any\b|\bas\s+any\b|eslint-disable/

  for (const rel of files) {
    const lines = readFileSync(path.join(ROOT, rel), 'utf8').split('\n')
    lines.forEach((line, idx) => {
      if (forbidden.test(line)) {
        violations.push(`${rel}:${idx + 1}: ${line.trim()}`)
      }
    })
  }
  assert.deepEqual(violations, [], `Found forbidden any/eslint-disable:\n${violations.join('\n')}`)
})

test('AGENTS.md §1: 100% of new Vue components use <style scoped>', () => {
  const vueFiles = collectFiles(['.vue'])
  const unscoped = []

  for (const rel of vueFiles) {
    const content = readFileSync(path.join(ROOT, rel), 'utf8')
    const styleTags = content.match(/<style[^>]*>/g) ?? []
    for (const tag of styleTags) {
      if (!/\bscoped\b/.test(tag)) {
        unscoped.push(`${rel}: ${tag}`)
      }
    }
  }
  assert.deepEqual(unscoped, [], `Found unscoped <style> tags:\n${unscoped.join('\n')}`)
})

test('Regression guard: root node in generic Synchronic SVG components is NOT styled blue', () => {
  const svgFiles = [
    'src/components/synchronicGraph/SynchronicSvgNodes.vue',
    'src/components/synchronicGraph/SynchronicSvgGraph.vue',
    'src/components/synchronicGraph/SynchronicSvgMiniPreview.vue'
  ]
  for (const rel of svgFiles) {
    const content = readFileSync(path.join(ROOT, rel), 'utf8')
    assert.equal(
      /\.is-root\s+\.sg-(?:node|mini)-rect\s*\{[^}]*(?:#eff6ff|#1e40af|#2563eb|#1d4ed8)/i.test(content),
      false,
      `Blue root-node CSS regression detected in ${rel}`
    )
  }
})

test('i18n integrity: every t("diachronicViews.*") and t("synchronicSvg.*") key exists in en-US', async () => {
  const i18nSrc = readFileSync(path.join(ROOT, 'src/i18n/en-US/index.ts'), 'utf8')
  // Evaluate en-US object cleanly by stripping `export default`
  const objExpr = i18nSrc.replace(/export\s+default\s+/, 'return ')
  const messages = new Function(objExpr)()

  function hasPath (obj, dotted) {
    let cur = obj
    for (const part of dotted.split('.')) {
      if (cur == null || typeof cur !== 'object' || !(part in cur)) return false
      cur = cur[part]
    }
    return typeof cur === 'string'
  }

  const files = collectFiles(['.ts', '.vue'])
  const missing = []
  const keyPattern = /\bt\(\s*['"]((?:diachronicViews|synchronicSvg)\.[a-zA-Z0-9_.]+)['"]/g

  for (const rel of files) {
    const content = readFileSync(path.join(ROOT, rel), 'utf8')
    assert.equal(
      /from\s+['"]vue-i18n['"]/.test(content),
      false,
      `${rel} must use useDiachronicI18n instead of direct vue-i18n import`
    )
    let match
    while ((match = keyPattern.exec(content)) !== null) {
      const key = match[1]
      if (!hasPath(messages, key)) {
        missing.push(`${rel} -> ${key}`)
      }
    }
  }
  assert.deepEqual(missing, [], `Missing i18n keys in en-US:\n${missing.join('\n')}`)
})

test('Navigation & route cleanup: Project editor first, Legacy last, no SVG Beta or Interviews V1', () => {
  const routesSrc = readFileSync(path.join(ROOT, 'src/router/routes.ts'), 'utf8')
  const layoutSrc = readFileSync(path.join(ROOT, 'src/layouts/MainLayout.vue'), 'utf8')

  assert.equal(routesSrc.includes('synchronic-svg'), false, 'synchronic-svg route must be removed')
  assert.equal(routesSrc.includes('interviews-v1'), false, 'interviews-v1 route must be removed')
  assert.equal(layoutSrc.includes('Synchronic SVG (Beta)'), false, 'Synchronic SVG (Beta) must be removed')
  assert.equal(layoutSrc.includes('Interviews (V1)'), false, 'Interviews (V1) must be removed')

  const idxEditor = layoutSrc.indexOf('label: "Project editor"')
  const idxOrganizer = layoutSrc.indexOf('label: "Synchronic organizer"')
  const idxSyncGraph = layoutSrc.indexOf('label: "Synchronic graph"')
  const idxGlobal = layoutSrc.indexOf('label: "Global diachronic"')
  const idxEpisode = layoutSrc.indexOf('label: "Episode analysis"')
  const idxLegacyEditor = layoutSrc.indexOf('label: "Project editor (legacy)"')
  const idxLegacySyncGraph = layoutSrc.indexOf('label: "Synchronic graph (legacy)"')

  assert.ok(idxEditor > 0, 'Project editor entry must exist')
  assert.ok(idxSyncGraph > idxOrganizer, 'Synchronic graph must appear after Synchronic organizer')
  assert.ok(idxGlobal > idxSyncGraph, 'Global diachronic must appear after Synchronic graph')
  assert.ok(idxEpisode > idxGlobal, 'Episode analysis must appear after Global diachronic')
  assert.ok(idxLegacyEditor > idxEpisode, 'Project editor (legacy) must appear after Episode analysis')
  assert.ok(idxLegacySyncGraph > idxLegacyEditor, 'Synchronic graph (legacy) must appear last')
})
