<template>
  <!--
    Modular Generic Diachronic Category (GDC) title banner for a specific moment.
    - Displays the model's GDC color (or neutral slate when uncolored)
    - Clicking the banner text opens a hierarchical menu to assign an existing
      GDC or create a new top-level GDC under Model
    - Hovering an assigned banner reveals the quick remove menu button
  -->
  <div
    class="gdc-tag-banner"
    :class="{
      unassigned: !gdc,
      'uncolored-gdc': !!gdc && !hasExplicitColor,
      'menu-open': isMenuOpen || isPickerOpen,
      'is-interactive': hasPicker
    }"
    :style="bannerStyle"
    :title="gdc ? gdc.fullName : t('diachronicViews.alignment.assignGdcMenuTitle')"
  >
    <q-icon
      name="mdi-alpha-d-box"
      size="15px"
      class="gdc-d-icon"
      :class="{
        'on-colored': hasExplicitColor,
        'on-neutral': !hasExplicitColor
      }"
    />

    <span class="gdc-banner-label">
      <template v-if="gdc">
        {{ gdc.parentName ? `${gdc.parentName} › ` : '' }}{{ gdc.name }}
      </template>
      <template v-else>
        {{ t('diachronicViews.alignment.unassignedBanner') }}
      </template>

      <!-- Hierarchical GDC assignment / creation menu on banner text click -->
      <q-menu
        v-if="hasPicker"
        v-model="isPickerOpen"
        auto-close
        anchor="bottom left"
        self="top left"
      >
        <q-list dense class="gdc-picker-list">
          <q-item-label header class="gdc-picker-header">
            {{ t('diachronicViews.alignment.assignGdcMenuTitle') }}
          </q-item-label>

          <q-item
            v-for="item in flatHierarchyItems"
            :key="item.node.id"
            clickable
            :active="gdc?.id === item.node.id"
            active-class="gdc-picker-active-item"
            @click="onSelectGdc(item.node.id)"
          >
            <q-item-section>
              <div
                class="row items-center no-wrap gdc-picker-row"
                :style="{ paddingLeft: `${(item.node.depth - 1) * 14}px` }"
              >
                <span v-if="item.connector" class="picker-branch-glyph">{{ item.connector }}</span>
                <span
                  class="row items-center no-wrap gdc-picker-chip"
                  :style="{ backgroundColor: item.node.color || 'transparent' }"
                >
                  <q-icon
                    name="mdi-alpha-d-box"
                    size="15px"
                    class="picker-d-icon"
                  />
                  <span class="ellipsis">{{ item.node.name }}</span>
                </span>
              </div>
            </q-item-section>
            <q-item-section v-if="gdc?.id === item.node.id" side>
              <q-icon name="mdi-check" size="xs" color="primary" />
            </q-item-section>
          </q-item>

          <q-separator class="q-my-xs" />

          <q-item clickable @click="onCreateRootGdc">
            <q-item-section avatar style="min-width: 26px;">
              <q-icon name="mdi-plus-circle-outline" size="xs" color="primary" />
            </q-item-section>
            <q-item-section class="text-primary text-weight-medium">
              {{ t('diachronicViews.alignment.createNewRootGdc') }}
            </q-item-section>
          </q-item>
        </q-list>
      </q-menu>
    </span>

    <span v-if="gdc && isPivotMatch" class="pivot-match-pill">
      {{ t('diachronicViews.alignment.pivotTag') }}
    </span>

    <q-btn
      v-if="gdc"
      flat
      dense
      round
      size="xs"
      icon="mdi-dots-vertical"
      class="gdc-banner-menu-btn"
      :aria-label="t('diachronicViews.alignment.gdcMenuTooltip')"
      :title="t('diachronicViews.alignment.gdcMenuTooltip')"
      @click.stop
    >
      <q-menu
        v-model="isMenuOpen"
        auto-close
        anchor="bottom right"
        self="top right"
      >
        <q-list dense style="min-width: 190px;">
          <q-item clickable @click="onClickRemove">
            <q-item-section avatar style="min-width: 28px;">
              <q-icon name="mdi-link-variant-off" size="xs" color="negative" />
            </q-item-section>
            <q-item-section>
              {{ t('diachronicViews.alignment.removeGdcAction') }}
            </q-item-section>
          </q-item>
        </q-list>
      </q-menu>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { GdcNode, GdcVisualMeta } from 'src/utils/diachronic/types'

interface FlatHierarchyItem {
  node: GdcNode
  connector: string
}

defineOptions({
  name: 'DiachronicMomentBanner'
})

const props = defineProps<{
  /** Assigned Generic Diachronic Category node, or null if unassigned. */
  gdc: GdcNode | null
  /** Visual palette derived strictly from the GDC model color (or neutral). */
  gdcMeta: GdcVisualMeta
  /** Optional root GDC tree nodes for the hierarchical assignment menu. */
  gdcRoots?: GdcNode[]
  /** Optional GDC map used to resolve each category's model color in the picker. */
  gdcMap?: Record<string, GdcNode>
  /** Optional pivot highlight badge (used in Sequence Alignment). */
  isPivotMatch?: boolean
}>()

const emit = defineEmits<{
  (e: 'remove'): void
  (e: 'selectGdc', categoryId: string): void
  (e: 'createRootGdc'): void
}>()

const { t } = useDiachronicI18n()
const isMenuOpen = ref(false)
const isPickerOpen = ref(false)

const hasPicker = computed(() => props.gdcRoots !== undefined)
const hasExplicitColor = computed(() => Boolean(props.gdc?.color?.trim()))

const bannerStyle = computed(() => {
  if (!props.gdc) return undefined
  if (hasExplicitColor.value) {
    return {
      backgroundColor: props.gdcMeta.badgeBg,
      color: '#ffffff'
    }
  }
  return {
    backgroundColor: '#f1f5f9',
    color: '#1e293b'
  }
})

const flatHierarchyItems = computed<FlatHierarchyItem[]>(() => {
  const roots = props.gdcRoots ?? []
  const items: FlatHierarchyItem[] = []

  function walk (node: GdcNode, isLast: boolean): void {
    const connector = node.depth > 1 ? (isLast ? '└─' : '├─') : ''
    items.push({ node, connector })
    node.children.forEach((child, idx) => {
      walk(child, idx === node.children.length - 1)
    })
  }

  roots.forEach((root, idx) => {
    walk(root, idx === roots.length - 1)
  })
  return items
})

// Always close menus when the underlying GDC changes (e.g. Undo / Redo)
watch(
  () => props.gdc?.id,
  () => {
    isMenuOpen.value = false
    isPickerOpen.value = false
  }
)

function onClickRemove (): void {
  isMenuOpen.value = false
  emit('remove')
}

function onSelectGdc (categoryId: string): void {
  isPickerOpen.value = false
  emit('selectGdc', categoryId)
}

function onCreateRootGdc (): void {
  isPickerOpen.value = false
  emit('createRootGdc')
}

function openPicker (): void {
  if (hasPicker.value) {
    isPickerOpen.value = true
  }
}

defineExpose({
  openPicker
})
</script>

<style scoped>
.gdc-d-icon {
  flex-shrink: 0;
}

.gdc-d-icon.on-colored {
  color: rgba(255, 255, 255, 0.92);
}

.gdc-d-icon.on-neutral {
  color: #1e293b;
}

.gdc-tag-banner.uncolored-gdc .gdc-banner-menu-btn {
  color: #475569;
}

.gdc-tag-banner {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-bottom: none;
  border-radius: 3px 3px 0 0;
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gdc-tag-banner.is-interactive .gdc-banner-label {
  cursor: pointer;
}

.gdc-tag-banner.is-interactive .gdc-banner-label:hover {
  text-decoration: underline;
}

.gdc-tag-banner.unassigned {
  background: #f1f3f5;
  color: #666;
  font-weight: 400;
  font-style: italic;
  border-style: dashed;
}

.gdc-banner-label {
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.pivot-match-pill {
  background: #fef08a;
  color: #78350f;
  font-size: 9px;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 3px;
  flex-shrink: 0;
}

.gdc-banner-menu-btn {
  opacity: 0;
  color: #fff;
  width: 18px;
  height: 18px;
  min-width: 18px;
  min-height: 18px;
  padding: 0;
  flex-shrink: 0;
  transition: opacity 0.12s ease;
}

.gdc-tag-banner:hover .gdc-banner-menu-btn,
.gdc-tag-banner:focus-within .gdc-banner-menu-btn,
.gdc-tag-banner.menu-open .gdc-banner-menu-btn {
  opacity: 1;
}

.gdc-picker-list {
  min-width: 220px;
  max-width: 320px;
  max-height: 320px;
  overflow-y: auto;
}

.gdc-picker-header {
  font-size: 11px;
  font-weight: 700;
  padding: 6px 12px 4px 12px;
  color: #475569;
}

.gdc-picker-row {
  gap: 5px;
  font-size: 12px;
}

.picker-branch-glyph {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #94a3b8;
  font-size: 11px;
}

.gdc-picker-chip {
  gap: 4px;
  padding: 1px 5px 1px 2px;
  border-radius: 3px;
  min-width: 0;
}

.picker-d-icon {
  color: #1e293b;
  flex-shrink: 0;
}

.gdc-picker-active-item {
  background: #e3f2fd;
  font-weight: 700;
}
</style>
