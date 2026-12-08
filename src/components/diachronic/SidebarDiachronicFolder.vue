<template>
  <!--
    Harmonized ModelFolder tree node for the Interview view's Generic Diachronic
    Model editor:
    - Uses the styled 3-dots context menu with header & icons (matching the
      interviews list and alignment view design)
    - Omits the color brush on Model folders (matching the alignment view)
    - Delegates categories to `SidebarDiachronicCategory` (preserving both
      current-interview & total count pills and their dropdown menus)
  -->
  <div
    v-if="modelfolder"
    class="modelfolder-container"
    :style="{ backgroundColor: modelfolder.color || 'transparent' }"
    :data-modelfolder="modelfolderId"
  >
    <custom-expansion-item
      v-model="expand"
      class="genericdiachroniccategory-body"
    >
      <template #header>
        <DropZone
          data="header"
          class="modelfolder-header"
          types="upmt/modelfolder"
          @modelfolder="droppedModelFolder"
        >
          <DragElement
            type="modelfolder"
            :data="modelfolderId"
          >
            <q-icon
              size="xs"
              name="mdi-folder-outline"
            />
            <span class="modelfolder-name">
              {{ modelfolderName }}
              <q-popup-edit v-model="modelfolderName" auto-save v-slot="scope">
                <q-input
                  v-model="scope.value"
                  dense
                  autofocus
                  counter
                  @focus="($event.target as HTMLInputElement).select()"
                  @keyup.enter="scope.set"
                />
              </q-popup-edit>
            </span>
          </DragElement>
          <q-space />
          <q-btn
            flat
            dense
            round
            size="xs"
            icon="mdi-dots-vertical"
            class="folder-menu-btn"
            :class="{ 'is-menu-open': menuOpen }"
            @click.stop
          >
            <q-menu
              v-model="menuOpen"
              anchor="bottom right"
              self="top right"
            >
              <div class="folder-ctx-menu" @click.stop>
                <div class="folder-ctx-header row items-center justify-between no-wrap">
                  <div class="row items-center no-wrap ellipsis">
                    <q-icon
                      name="mdi-folder-outline"
                      size="15px"
                      class="q-mr-xs text-primary"
                    />
                    <span class="folder-ctx-title ellipsis">{{ modelfolderName }}</span>
                  </div>
                  <q-btn
                    flat
                    dense
                    round
                    size="xs"
                    icon="mdi-close"
                    @click="menuOpen = false"
                  />
                </div>

                <q-list dense class="folder-ctx-list">
                  <q-item clickable @click="addFolder">
                    <q-item-section avatar class="folder-ctx-avatar">
                      <q-icon name="mdi-folder-plus-outline" size="16px" color="primary" />
                    </q-item-section>
                    <q-item-section>
                      {{ t('diachronicViews.diachronicModel.addFolder') }}
                    </q-item-section>
                  </q-item>

                  <q-item clickable @click="addCategory">
                    <q-item-section avatar class="folder-ctx-avatar">
                      <q-icon name="mdi-plus-box-outline" size="16px" color="primary" />
                    </q-item-section>
                    <q-item-section>
                      {{ t('diachronicViews.diachronicModel.addCategory') }}
                    </q-item-section>
                  </q-item>

                  <template v-if="modelfolder.parentId">
                    <q-separator class="q-my-xs" />
                    <q-item clickable class="text-negative" @click="deleteFolder">
                      <q-item-section avatar class="folder-ctx-avatar">
                        <q-icon name="mdi-delete-outline" size="16px" color="negative" />
                      </q-item-section>
                      <q-item-section>
                        {{ t('diachronicViews.diachronicModel.deleteItem') }}
                      </q-item-section>
                    </q-item>
                  </template>
                </q-list>
              </div>
            </q-menu>
          </q-btn>
        </DropZone>
      </template>

      <div class="modelfolder-children">
        <div v-for="f in modelfolder.folders" :key="f.id">
          <SidebarDiachronicFolder
            :project-id="projectId"
            :modelfolder-id="f.id"
            :current-interview-id="currentInterviewId ?? ''"
            :mode="mode ?? 'interview'"
          />
        </div>
        <div v-for="c in modelfolder.genericdiachroniccategories" :key="c.id">
          <SidebarDiachronicCategory
            v-if="!c.parentId"
            :project-id="projectId"
            :category-id="c.id"
            :current-interview-id="currentInterviewId ?? ''"
            :mode="mode ?? 'interview'"
          />
        </div>
      </div>
    </custom-expansion-item>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import CustomExpansionItem from 'components/CustomExpansionItem.vue'
import DropZone from 'components/DropZone.vue'
import DragElement from 'components/DragElement.vue'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import SidebarDiachronicCategory from './SidebarDiachronicCategory.vue'

defineOptions({
  name: 'SidebarDiachronicFolder'
})

const props = withDefaults(defineProps<{
  projectId: string
  modelfolderId: string
  currentInterviewId?: string
  mode?: 'interview' | 'global'
}>(), {
  currentInterviewId: '',
  mode: 'interview'
})

const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const menuOpen = ref(false)

const modelfolder = computed(() => store.getFolder(props.modelfolderId))

function droppedModelFolder (folderId: string): void {
  if (folderId === props.modelfolderId) return
  history.beginTransaction('Move model folder')
  try {
    store.updateModelFolder(folderId, { parentId: props.modelfolderId })
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) history.rollbackTransaction()
    throw err
  }
}

const modelfolderName = computed({
  get () {
    return modelfolder.value ? modelfolder.value.name : ''
  },
  set (value: string) {
    history.beginTransaction('Rename model folder')
    try {
      store.updateModelFolder(props.modelfolderId, { name: value })
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) history.rollbackTransaction()
      throw err
    }
  }
})

const expand = computed({
  get () {
    return modelfolder.value ? modelfolder.value.isExpanded : true
  },
  set (isExpanded: boolean) {
    store.updateModelFolder(props.modelfolderId, { isExpanded })
  }
})

function addFolder (): void {
  menuOpen.value = false
  history.beginTransaction('Add model folder')
  try {
    store.addModelFolder(props.modelfolderId, t('diachronicViews.diachronicModel.defaultFolderName'))
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) history.rollbackTransaction()
    throw err
  }
}

function addCategory (): void {
  menuOpen.value = false
  if (!modelfolder.value) return
  store.addGenericDiachronicCategory(istore.newGDCId(), modelfolder.value)
  istore.setModified(true)
}

function deleteFolder (): void {
  menuOpen.value = false
  store.deleteModelFolder(props.modelfolderId)
  istore.setModified(true)
}
</script>

<style scoped>
.modelfolder-container {
  display: flex;
  flex-direction: row;
  position: relative;
}

.modelfolder-children {
  list-style: none;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  border-left: 1px dotted black;
}

.modelfolder-name {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;
}

.folder-menu-btn {
  opacity: 0.55;
  color: #475569;
  transition: opacity 0.12s ease;
}

.modelfolder-header:hover .folder-menu-btn,
.folder-menu-btn.is-menu-open {
  opacity: 1;
}

.folder-ctx-menu {
  min-width: 185px;
  max-width: 240px;
  background: #ffffff;
}

.folder-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  gap: 6px;
}

.folder-ctx-title {
  font-size: 12px;
  font-weight: 700;
  color: #1e293b;
}

.folder-ctx-list {
  padding: 4px 0;
}

.folder-ctx-avatar {
  min-width: 24px;
  padding-right: 6px;
}
</style>
