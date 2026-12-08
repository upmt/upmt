# Generic Diachronic & Synchronic Views — Integration Notes

This document summarizes the architecture, domain invariants, entry points, Undo/Redo integration, and non-regression testing for the new views added to μPMT on branch `feat/generic-diachronic-views`.

## Domain Invariant

A **Generic Diachronic Category (GDC)** is an abstract type with **no intrinsic temporal order**. All chronology in these views is derived strictly from the ordered sequence of **specific moments** (`childIndex`) within each interview.

## Entry Points (`MainLayout.vue` & `routes.ts`)

| View | Global menu label | Route | Page wrapper |
|---|---|---|---|
| **Project Editor (V2)** | `Project editor` | `/#/interviews/:projectId` → auto-redirects to `/:interviewId` | `InterviewsListPage.vue`, `InterviewWorkspacePage.vue` |
| **Sequence Alignment** | `Sequence alignment` | `/#/sequence-alignment/:projectId` | `SequenceAlignmentPage.vue` |
| **Transition Graph** | `Transition graph` | `/#/transition-graph/:projectId` | `TransitionGraphPage.vue` |
| **Diachronic × Synchronic Matrix** | `Diachronic × Synchronic matrix` | `/#/diachronic-synchronic-matrix/:projectId` | `DiachronicSynchronicMatrixPage.vue` |
| **Synchronic Organizer** | `Synchronic organizer` | `/#/synchronic-organizer/:projectId` | `SynchronicOrganizerPage.vue` |
| **Legacy Core Editor** | `Project editor (legacy)` *(end of menu)* | `/#/project/:projectId` | `ProjectPage.vue` *(untouched)* |

## Architecture Overview

All new code is strictly isolated outside μPMT's core files (zero modifications to `projectStore.ts`, `quasar.config.ts`, `package.json`, or existing core views/components; 100% `<style scoped>`).

### 1. Pure Calculation & Atomic Mutation Utilities (`src/utils/`)
- `src/utils/diachronic/`:
  - `types.ts`, `gdcTree.ts`, `sequenceAlignment.ts`, `transitionGraph.ts`, `diachronicSynchronicMatrix.ts`, `synchronicAudit.ts` — Pure domain & view-model calculations.
  - `interviewDeletion.ts` — Complete cascade deletion of an interview (descriptems, justifications, SSCs, SSMs, diachronic associations, moments, analysis, annotations, interview) inside a single `piniaHistory` transaction.
  - `genericSynchronicDeletion.ts` — Recursive deletion impact evaluation & atomic deletion of a generic synchronic category and all its descendant generic categories.
- `src/utils/synchronicGraph/`:
  - `types.ts`, `adapters.ts`, `layout.ts`, `edgeGeometry.ts` — Generic SVG synchronic graph layout and UML / Historic relation geometry engine shared by full editors and moment miniatures.

### 2. Composables (`src/composables/`)
- `useDiachronicProjectData.ts`, `useSynchronicAuditData.ts` — Reactive Pinia ORM read bridges.
- `useSharedGenericGraphs.ts` — `provide/inject` sharing of `getGenericSynchronicGraphs(projectId)` between `DiachronicViewLayout` and `InterviewWorkspaceView`.
- `useDiachronicHighlight.ts`, `useSynchronicCategoryFocus.ts` — Coordinated cross-component highlighting (sidebar ↔ moment SVG mini-graphs ↔ full SVG synchronic editor).
- `useDiachronicMutations.ts`, `useSynchronicMutations.ts`, `useInterviewMomentActions.ts`, `useSynchronicSvgEditing.ts` — Atomic `piniaHistory`-wrapped data mutations.
- `useDiachronicI18n.ts` — Dot-path `vue-i18n` resolver over `src/i18n/en-US/index.ts`.

### 3. Unified Sidebar & Workspace Components (`src/components/diachronic/` & `src/components/synchronicGraph/`)
- **Layout & Unified Sidebar**:
  - `DiachronicViewLayout.vue` — Shared split layout providing `genericGraphs` and rendering:
    - `SidebarInterviewsList.vue` (HTML5 drag-and-drop reordering, `⋮` menu for metadata/notes/deletion, `mdi-chat` note bubble, `+ Add interview` opening `InterviewCreateDialog.vue` with paste/file-open/drag-and-drop transcript loading).
    - `SidebarDiachronicModel.vue` / `SidebarDiachronicFolder.vue` / `SidebarDiachronicCategory.vue` — Unified Generic Diachronic Model tree supporting both `mode="interview"` (dual count pills with dropdown menus) and `mode="global"` (single highlight pill for Sequence Alignment), with hover `SynchronicColorPicker`, styled `⋮` menus, and atomic Undo/Redo.
    - `SidebarSynchronicModel.vue` / `SidebarSynchronicCategory.vue` — Harmonized Merged Generic Synchronic Model tree with hover `SynchronicColorPicker`, single-link occurrence focus (centering moment + highlighting SSC in mini-graph & opening full SVG editor), `⋮` menu with Rename, recursive Delete (with impact warning), and lazy compact `Descriptems (N)` list.
- **Generic Synchronic SVG Engine (`src/components/synchronicGraph/`)**:
  - `SynchronicSvgGraph.vue`, `SynchronicSvgNodes.vue`, `SynchronicSvgEdges.vue`, `SynchronicSvgModelEditor.vue`, `SynchronicSvgMiniPreview.vue`, `SynchronicSvgContextMenu.vue`, `SynchronicSvgRenameDialog.vue`, `SynchronicColorPicker.vue` — Shared across Interview Workspace, Sequence Alignment, and sidebar pickers.
- **Interview Workspace & Analysis Views**:
  - `InterviewWorkspaceView.vue` (with toolbar UML/Historic toggle, Stacked/Nested layout toggle, floating zoom controls), `InterviewAnalysisCanvas.vue` (scoped to current interview's SVG mini-graphs), `InterviewMomentCard.vue`, `InterviewMomentStackedNode.vue`, `InterviewMomentContent.vue`, `InterviewTranscriptPanel.vue`.
  - `SequenceAlignmentView.vue`, `AlignmentMomentCard.vue`, `TransitionGraphView.vue`, `DiachronicSynchronicMatrixView.vue`, `SynchronicOrganizerView.vue`.

## Undo / Redo Integration

Every data-modifying user action (interview create/reorder/metadata/note/delete, moment create/rename/color/note/move/delete, GDC assign/replace/remove/rename/color/folder actions, generic & specific synchronic rename/color/reparent/recursive delete, transcript annotations) runs inside μPMT's native `piniaHistory` (`beginTransaction` / `commitTransaction`), wired to the standard top-bar Undo/Redo buttons.

## Non-Regression Test Suite (`tests/`)

Zero additional npm dependencies (uses Node's native `node:test` + local `esbuild`):
- `node tests/run-all.mjs` — Runs Approach 1 (`tests/static/architecture.test.mjs`), Approach 2 (`tests/unit/*.test.ts`), and Approach 3 (`tests/integration/store-undo-redo.test.ts` on `examples/example.upmt`).
- `node tests/run-all.mjs --full` — Also runs `vue-tsc --noEmit`, `npm run lint`, and `npm run build`.
- `tests/e2e/REGRESSION_PLAYBOOK.md` — Structured E2E browser checklist for `example` and `STH-2S`.
