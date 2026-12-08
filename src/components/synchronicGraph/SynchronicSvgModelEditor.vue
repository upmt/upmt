<template>
  <!--
    Full interactive SVG counterpart of `SpecificSynchronicModelEditor.vue`,
    designed for the bottom pane of the new Interview Workspace (V2).
    Preserves all uPMT editing behaviors (moment title rename, highlight moment,
    detached model generation, HTML5 drag & drop from the Generic Synchronic
    sidebar and interview transcript, bidirectional transcript highlighting,
    context menus, ghost-card drag-to-reparent, and atomic native Undo/Redo).
  -->
  <div
    v-if="editedModel"
    class="svg-model-editor column fit no-wrap"
  >
    <!-- Editor Header Toolbar -->
    <div class="svg-editor-toolbar row items-center q-px-sm q-py-xs q-gutter-xs no-wrap">
      <q-btn
        icon="mdi-close"
        flat
        round
        dense
        size="sm"
        @click="closeEditedModel"
      />

      <!-- Model / Moment identity -->
      <div class="row items-center no-wrap min-w-0 q-mr-xs">
        <template v-if="editedModel.moment">
          <span class="text-caption text-grey-7 q-mr-xs gt-sm">
            {{ t('synchronicSvg.editingMomentPrefix') }}
          </span>
          <q-icon
            name="mdi-alpha-d-box-outline"
            size="16px"
            class="cursor-pointer q-mr-xs text-primary"
            @click="istore.setHighlightedMomentId(editedModel.moment.id)"
          />
          <strong class="editor-moment-name ellipsis cursor-pointer">
            {{ editedModel.moment.name }}
            <q-popup-edit v-model="editedModelName" auto-save v-slot="scope">
              <MomentNameInput :moment="editedModel.moment" @change="scope.cancel" />
            </q-popup-edit>
          </strong>
        </template>
        <template v-else>
          <strong class="editor-moment-name ellipsis">
            <ElementNameInput :element="editedModel" label="Name" />
          </strong>
        </template>
      </div>

      <q-btn
        v-if="isDetachedModelEmpty"
        dense
        outline
        no-caps
        size="xs"
        color="primary"
        :label="t('synchronicSvg.generateFromDynamic')"
        @click="updateDetachedModel"
      />

      <q-btn
        dense
        outline
        no-caps
        size="xs"
        color="primary"
        icon="mdi-plus"
        :label="t('synchronicSvg.newRootCategory')"
        @click="editing.createRootCategory()"
      />

      <q-space />

      <!-- Orientation toggle -->
      <q-btn-toggle
        v-model="orientation"
        dense
        no-caps
        unelevated
        size="xs"
        toggle-color="primary"
        color="grey-2"
        text-color="grey-9"
        :options="[
          { icon: 'mdi-pan-horizontal', value: 'horizontal' },
          { icon: 'mdi-pan-vertical', value: 'vertical' }
        ]"
      />

      <!-- Descriptems display toggle -->
      <q-btn-toggle
        v-model="descriptemsMode"
        dense
        no-caps
        unelevated
        size="xs"
        toggle-color="primary"
        color="grey-2"
        text-color="grey-9"
        :options="[
          { label: t('synchronicSvg.descNone'), value: 'none' },
          { label: t('synchronicSvg.descLeaves'), value: 'leaves' },
          { label: t('synchronicSvg.descAll'), value: 'all' }
        ]"
      />

      <q-checkbox
        v-if="orientation === 'vertical' && descriptemsMode !== 'none'"
        v-model="verticalDescriptems"
        dense
        size="xs"
        :label="t('synchronicSvg.verticalDescriptemsShort')"
      />

      <q-btn
        flat
        dense
        round
        size="xs"
        color="grey-8"
        icon="mdi-download"
        :title="t('synchronicSvg.exportSvg')"
        @click="doExportSvg"
      />
    </div>

    <!-- Main Interactive SVG Canvas -->
    <div class="col relative-position overflow-hidden">
      <SynchronicSvgGraph
        ref="graphRef"
        :data="graphData"
        :notation="notation ?? 'uml'"
        :orientation="orientation"
        :descriptems-mode="descriptemsMode"
        :vertical-descriptems="verticalDescriptems"
        :editable="true"
        :compact="true"
        :selected-node-id="selectedNodeId"
        :focused-node-id="focusedNodeId ?? null"
        :highlighted-descriptem-id="highlightedDescriptemId || null"
        :empty-label="t('synchronicSvg.emptyGraph')"
        @node-click="onNodeClick"
        @node-dbl-click="onNodeDblClick"
        @node-menu-click="onNodeMenuClick"
        @node-note-click="onNodeNoteClick"
        @node-color-click="onNodeColorClick"
        @node-context-menu="onNodeContextMenu"
        @descriptem-click="onDescriptemClick"
        @relation-click="onRelationClick"
        @reparent-node="onReparentNode"
        @external-drop="onExternalDrop"
        @canvas-click="onCanvasClick"
      />
    </div>

    <!-- Context Menu (category or relation) -->
    <SynchronicSvgContextMenu
      v-model="ctxMenu.open"
      :x="ctxMenu.x"
      :y="ctxMenu.y"
      :target-kind="ctxMenu.targetKind"
      :target-title="ctxMenu.targetTitle"
      :is-root="ctxMenu.isRoot"
      :has-children="ctxMenu.hasChildren"
      :is-contextualized="ctxMenu.isContextualized"
      :abstraction-type="ctxMenu.abstractionType"
      :criterion="ctxMenu.criterion"
      :note="ctxMenu.note"
      :proposed-children="ctxMenu.proposedChildren"
      :proposed-parents="ctxMenu.proposedParents"
      :errors="ctxMenu.errors"
      @action="onContextAction"
    />

    <!-- Shared Color Picker Popover (triggered from node brush icon) -->
    <SynchronicColorPicker
      v-model="colorPicker.value"
      v-model:open="colorPicker.open"
      mode="popover"
      :x="colorPicker.x"
      :y="colorPicker.y"
      @select="onSelectNodeColor"
    />

    <!-- Rename Dialog with Generic Synchronic hierarchy tree -->
    <SynchronicSvgRenameDialog
      v-model="renameDialog.open"
      :initial-name="renameDialog.value"
      :generic-graphs="genericGraphs"
      @confirm="onConfirmRename"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { exportFile, useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useProjectStore, type GraphInfo } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { timestampAdd } from 'stores/util'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import ElementNameInput from 'components/ElementNameInput.vue'
import MomentNameInput from 'components/MomentNameInput.vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import {
  useSynchronicSvgEditing,
  type ProposedChildOption
} from 'src/composables/useSynchronicSvgEditing'
import { buildGraphFromSpecificModel } from 'src/utils/synchronicGraph/adapters'
import type {
  LayoutCategoryNode,
  LayoutDescriptemBox,
  RenderedRelation,
  SynchronicAbstractionType,
  SynchronicDescriptemsMode,
  SynchronicGraphData,
  SynchronicNotation,
  SynchronicOrientation
} from 'src/utils/synchronicGraph/types'
import SynchronicSvgGraph from './SynchronicSvgGraph.vue'
import SynchronicSvgContextMenu from './SynchronicSvgContextMenu.vue'
import SynchronicSvgRenameDialog from './SynchronicSvgRenameDialog.vue'
import SynchronicColorPicker from './SynchronicColorPicker.vue'

defineOptions({
  name: 'SynchronicSvgModelEditor'
})

const props = withDefaults(
  defineProps<{
    projectId: string
    modelId: string
    genericGraphs: GraphInfo
    notation?: SynchronicNotation
    focusedNodeId?: string | null
  }>(),
  {
    notation: 'uml',
    focusedNodeId: null
  }
)

const emit = defineEmits<{
  (e: 'update:notation', value: SynchronicNotation): void
  (e: 'clearFocus'): void
}>()

const $q = useQuasar()
const router = useRouter()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const { highlightedDescriptemId } = storeToRefs(istore)

const graphRef = ref<{
  focusNode: (nodeId: string) => void
  exportSvgMarkup: () => string
} | null>(null)

const orientation = ref<SynchronicOrientation>('horizontal')
const descriptemsMode = ref<SynchronicDescriptemsMode>('leaves')
const verticalDescriptems = ref<boolean>(false)
const selectedNodeId = ref<string | null>(null)

const editedModel = computed(() => store.getSpecificSynchronicModel(props.modelId))

const isDetachedModelEmpty = computed(
  () => Boolean(editedModel.value?.detachedModelId) && (editedModel.value?.categories?.length ?? 0) === 0
)

const editedModelName = computed({
  get() {
    if (editedModel.value?.moment) {
      return editedModel.value.moment.name
    }
    return editedModel.value?.name ?? ''
  },
  set(value: string) {
    if (!editedModel.value) return
    history.beginTransaction(`Rename "${value}"`)
    try {
      if (editedModel.value.moment) {
        store.updateMoment(editedModel.value.moment.id, { name: value })
      } else {
        store.updateElement(editedModel.value, { name: value })
      }
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) history.rollbackTransaction()
      throw err
    }
  }
})

const categoriesById = computed<Record<string, SpecificSynchronicCategory>>(() => {
  if (!props.projectId) return {}
  const all = store.getSpecificSynchronicCategoriesByProject(props.projectId)
  return Object.fromEntries(all.map((c) => [c.id, c]))
})

const graphData = computed<SynchronicGraphData>(() => {
  if (!editedModel.value) {
    return { isGeneric: false, nodes: [], edges: [], rootIds: [] }
  }
  return buildGraphFromSpecificModel(editedModel.value, {
    title: editedModel.value.moment?.name || editedModel.value.name || editedModel.value.id,
    genericGraphs: props.genericGraphs,
    categoriesById: categoriesById.value
  })
})

const editing = useSynchronicSvgEditing(
  computed(() => props.projectId),
  computed(() => props.modelId || null),
  computed(() => props.genericGraphs)
)

// Center viewport whenever a category is focused from the transcript
watch(
  () => props.focusedNodeId,
  (nodeId) => {
    if (nodeId) {
      void nextTick(() => graphRef.value?.focusNode(nodeId))
    }
  }
)

// --- Context menu ---
const ctxMenu = reactive({
  open: false,
  x: 0,
  y: 0,
  targetKind: 'node' as 'node' | 'relation',
  categoryId: '',
  genericKey: '',
  targetTitle: '',
  isRoot: false,
  hasChildren: false,
  isContextualized: false,
  abstractionType: '' as SynchronicAbstractionType,
  criterion: '',
  note: '',
  proposedChildren: [] as ProposedChildOption[],
  proposedParents: [] as ProposedChildOption[],
  errors: [] as string[]
})

function openContextMenuForCategory(
  categoryId: string,
  targetKind: 'node' | 'relation',
  event: MouseEvent,
  knownHasChildren?: boolean
): void {
  const cat = editing.getCategory(categoryId)
  if (!cat) return
  const fullName = cat.fullName || cat.name
  const genericRef = props.genericGraphs?.byName[fullName]
  ctxMenu.targetKind = targetKind
  ctxMenu.categoryId = cat.id
  ctxMenu.genericKey = fullName
  ctxMenu.targetTitle = cat.name
  ctxMenu.isRoot = Boolean(cat.specificsynchronicmodelId)
  ctxMenu.hasChildren = Boolean(knownHasChildren) || (cat.children?.length ?? 0) > 0
  ctxMenu.isContextualized = cat.name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER)
  ctxMenu.abstractionType = (cat.abstractionType as SynchronicAbstractionType) || ''
  ctxMenu.criterion = cat.criterion || ''
  ctxMenu.note = cat.note || ''
  ctxMenu.proposedChildren = editing.getProposedChildren(cat.id)
  ctxMenu.proposedParents = editing.getProposedParents(cat.id)
  ctxMenu.errors = genericRef?.errors?.length ? [...genericRef.errors] : []
  ctxMenu.x = event.clientX + 6
  ctxMenu.y = event.clientY + 6
  ctxMenu.open = true
}

// --- Color picker popover (direct brush icon on SVG nodes) ---
const colorPicker = reactive({
  open: false,
  x: 0,
  y: 0,
  categoryId: '',
  value: ''
})

function onNodeColorClick(ln: LayoutCategoryNode, event: MouseEvent): void {
  const cat = editing.getCategory(ln.id)
  if (!cat) return
  ctxMenu.open = false
  selectedNodeId.value = ln.id
  colorPicker.categoryId = cat.id
  colorPicker.value = cat.color || ''
  colorPicker.x = event.clientX + 6
  colorPicker.y = event.clientY + 6
  colorPicker.open = true
}

function onSelectNodeColor(nextColor: string): void {
  if (colorPicker.categoryId) {
    editing.setCategoryColor(colorPicker.categoryId, nextColor)
  }
}

// --- Rename dialog (with Generic Synchronic tree) ---
const renameDialog = reactive({
  open: false,
  categoryId: '',
  value: ''
})

function openRenameDialog(categoryId: string): void {
  const cat = editing.getCategory(categoryId)
  if (!cat) return
  renameDialog.categoryId = cat.id
  renameDialog.value = cat.name
  renameDialog.open = true
}

function onConfirmRename(nextName: string): void {
  if (nextName && renameDialog.categoryId) {
    editing.renameCategory(renameDialog.categoryId, nextName)
  }
}

function openCriterionDialog(categoryId: string): void {
  const cat = editing.getCategory(categoryId)
  if (!cat) return
  $q.dialog({
    title: t('synchronicSvg.criterionDialogTitle'),
    message: t('synchronicSvg.criterionDialogPlaceholder'),
    prompt: { model: cat.criterion || '', type: 'text' },
    cancel: true
  }).onOk((val: string) => {
    editing.setCriterion(categoryId, val ?? '')
  })
}

function openNoteDialog(categoryId: string): void {
  const cat = editing.getCategory(categoryId)
  if (!cat) return
  $q.dialog({
    title: t('synchronicSvg.noteDialogTitle'),
    message: t('synchronicSvg.noteDialogPlaceholder'),
    prompt: { model: cat.note || '', type: 'textarea' },
    cancel: true
  }).onOk((val: string) => {
    editing.setNote(categoryId, val ?? '')
  })
}

function onContextAction(actionName: string, payload?: string): void {
  if (actionName === 'openInOrganizer') {
    void router.push({
      name: 'synchronic-organizer',
      params: { projectId: props.projectId },
      query: { category: ctxMenu.genericKey }
    })
    return
  }
  const id = ctxMenu.categoryId
  if (!id) return
  switch (actionName) {
    case 'rename':
      openRenameDialog(id)
      break
    case 'addChild':
      editing.createChildCategory(id, payload ?? '')
      break
    case 'createParent':
      editing.createParentCategory(id, payload ?? '')
      break
    case 'promoteRoot':
      editing.reparentCategory(id, null)
      break
    case 'setAbstraction':
      editing.setAbstractionType(id, (payload ?? '') as SynchronicAbstractionType)
      break
    case 'editCriterion':
      openCriterionDialog(id)
      break
    case 'editNote':
      openNoteDialog(id)
      break
    case 'setColor':
      editing.setCategoryColor(id, payload ?? '')
      break
    case 'toggleContextualized':
      editing.toggleContextualized(id)
      break
    case 'deleteOnly':
      editing.deleteCategory(id, false)
      if (selectedNodeId.value === id) selectedNodeId.value = null
      break
    case 'deleteWithChildren':
      editing.deleteCategory(id, true)
      if (selectedNodeId.value === id) selectedNodeId.value = null
      break
  }
}

function onNodeClick(ln: LayoutCategoryNode): void {
  selectedNodeId.value = ln.id
  if (props.focusedNodeId === ln.id) {
    emit('clearFocus')
  }
}

function onNodeDblClick(ln: LayoutCategoryNode): void {
  ctxMenu.open = false
  openRenameDialog(ln.id)
}

function onNodeMenuClick(ln: LayoutCategoryNode, event: MouseEvent): void {
  selectedNodeId.value = ln.id
  openContextMenuForCategory(ln.id, 'node', event, !ln.isLeaf)
}

function onNodeNoteClick(ln: LayoutCategoryNode): void {
  selectedNodeId.value = ln.id
  openNoteDialog(ln.id)
}

function onNodeContextMenu(ln: LayoutCategoryNode, event: MouseEvent): void {
  selectedNodeId.value = ln.id
  openContextMenuForCategory(ln.id, 'node', event, !ln.isLeaf)
}

function onDescriptemClick(desc: LayoutDescriptemBox): void {
  if (!desc.descriptemId) return
  if (istore.highlightedDescriptemId === desc.descriptemId) {
    istore.highlightedDescriptemId = ''
  } else {
    istore.highlightedDescriptemId = desc.descriptemId
  }
}

function onRelationClick(rel: RenderedRelation, event: MouseEvent): void {
  if (rel.kind === 'descriptem') return
  openContextMenuForCategory(rel.parentId, 'relation', event)
}

function onReparentNode(sourceId: string, targetParentId: string | null): void {
  const ok = editing.reparentCategory(sourceId, targetParentId)
  if (!ok && targetParentId !== null) {
    $q.notify({
      type: 'warning',
      message: t('synchronicSvg.reparentCycleError')
    })
  }
}

function onExternalDrop(event: {
  type: string
  payload: string
  targetNodeId: string | null
}): void {
  editing.handleExternalDrop(event.type, event.payload, event.targetNodeId)
}

function onCanvasClick(): void {
  if (props.focusedNodeId) {
    emit('clearFocus')
  }
}

function updateDetachedModel(): void {
  if (editedModel.value) {
    store.buildSynchronicModelFromGraphs(editedModel.value, props.genericGraphs)
  }
}

function closeEditedModel(): void {
  istore.setEditedSpecificSynchronicModelId('')
}

function doExportSvg(): void {
  const markup = graphRef.value?.exportSvgMarkup()
  if (!markup) return
  const filename = timestampAdd(`${props.projectId}-${props.modelId}-${props.notation}.svg`)
  exportFile(filename, markup, 'image/svg+xml')
}

defineExpose({
  focusNode: (nodeId: string) => graphRef.value?.focusNode(nodeId)
})
</script>

<style scoped>
.svg-model-editor {
  background: #ffffff;
}

.svg-editor-toolbar {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  min-height: 36px;
  flex-shrink: 0;
  overflow-x: auto;
}

.editor-moment-name {
  font-size: 13px;
  max-width: 240px;
}

.min-w-0 {
  min-width: 0;
}
</style>
