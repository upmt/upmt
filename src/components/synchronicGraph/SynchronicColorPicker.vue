<template>
  <!--
    Unified, modern color picker shared by BOTH Moment cards and SVG Synchronic
    Category nodes for strict UI consistency across uPMT.

    Supports two modes:
    - `mode="button"` (Moments): renders a draggable brush icon button (`mdi-brush`)
      that opens the palette in a Quasar `q-menu`.
    - `mode="popover"` (SVG nodes): renders the exact same palette floating at
      screen coordinates `(x, y)` inside a `Teleport` backdrop.
  -->
  <DragElement
    v-if="mode === 'button'"
    type="color"
    :data="color ?? ''"
  >
    <q-btn
      size="xs"
      dense
      flat
      round
      icon="mdi-brush"
      class="scp-trigger-btn"
      :title="t('synchronicSvg.colorSection')"
      @click.stop
    >
      <q-menu
        v-model="menuOpen"
        anchor="bottom right"
        self="top right"
        class="scp-qmenu"
      >
        <div class="scp-panel" @click.stop>
          <div class="scp-header row items-center justify-between no-wrap">
            <div class="row items-center no-wrap q-gutter-xs">
              <span
                class="scp-preview-dot"
                :style="{ backgroundColor: color || '#ffffff' }"
              />
              <span class="scp-title">{{ t('synchronicSvg.colorSection') }}</span>
            </div>
            <q-btn
              flat
              dense
              no-caps
              size="xs"
              color="grey-7"
              icon="mdi-format-color-reset"
              :label="t('synchronicSvg.clearColor')"
              @click="pickColor('')"
            />
          </div>

          <div class="scp-grid">
            <button
              v-for="swatch in PALETTE"
              :key="swatch"
              type="button"
              class="scp-swatch"
              :class="{ 'is-active': normalizedCurrent === swatch.toLowerCase() }"
              :style="{ backgroundColor: swatch }"
              :title="swatch"
              @click="pickColor(swatch)"
            >
              <q-icon
                v-if="normalizedCurrent === swatch.toLowerCase()"
                name="mdi-check"
                size="12px"
                class="scp-check"
              />
            </button>
          </div>

          <div class="scp-footer row items-center justify-between no-wrap">
            <label class="scp-custom-label row items-center no-wrap cursor-pointer">
              <input
                type="color"
                class="scp-native-input"
                :value="color || '#ffffff'"
                @input="onNativeColorInput"
              />
              <span>{{ t('synchronicSvg.customColor') }}</span>
            </label>
            <span class="scp-hex">{{ color || '—' }}</span>
          </div>
        </div>
      </q-menu>
    </q-btn>
  </DragElement>

  <!-- Floating popover mode (for SVG category nodes) -->
  <Teleport v-else to="body">
    <div
      v-if="open"
      class="scp-backdrop"
      @click="emit('update:open', false)"
      @contextmenu.prevent="emit('update:open', false)"
    >
      <div
        class="scp-panel scp-floating"
        :style="floatingStyle"
        @click.stop
      >
        <div class="scp-header row items-center justify-between no-wrap">
          <div class="row items-center no-wrap q-gutter-xs">
            <span
              class="scp-preview-dot"
              :style="{ backgroundColor: color || '#ffffff' }"
            />
            <span class="scp-title">{{ t('synchronicSvg.colorSection') }}</span>
          </div>
          <q-btn
            flat
            dense
            no-caps
            size="xs"
            color="grey-7"
            icon="mdi-format-color-reset"
            :label="t('synchronicSvg.clearColor')"
            @click="pickColor('')"
          />
        </div>

        <div class="scp-grid">
          <button
            v-for="swatch in PALETTE"
            :key="swatch"
            type="button"
            class="scp-swatch"
            :class="{ 'is-active': normalizedCurrent === swatch.toLowerCase() }"
            :style="{ backgroundColor: swatch }"
            :title="swatch"
            @click="pickColor(swatch)"
          >
            <q-icon
              v-if="normalizedCurrent === swatch.toLowerCase()"
              name="mdi-check"
              size="12px"
              class="scp-check"
            />
          </button>
        </div>

        <div class="scp-footer row items-center justify-between no-wrap">
          <label class="scp-custom-label row items-center no-wrap cursor-pointer">
            <input
              type="color"
              class="scp-native-input"
              :value="color || '#ffffff'"
              @input="onNativeColorInput"
            />
            <span>{{ t('synchronicSvg.customColor') }}</span>
          </label>
          <span class="scp-hex">{{ color || '—' }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import DragElement from 'components/DragElement.vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'

defineOptions({
  name: 'SynchronicColorPicker'
})

// Curated harmonious palette (soft pastels for readability, medium tones, and neutrals)
const PALETTE = [
  // Row 1: Soft pastels (ideal for moment cards & category boxes)
  '#fee2e2', '#ffedd5', '#fef3c7', '#fef9c3', '#dcfce7', '#d1fae5', '#e0f2fe', '#dbeafe', '#ede9fe', '#fce7f3',
  // Row 2: Medium pastels
  '#fecaca', '#fed7aa', '#fde68a', '#fef08a', '#bbf7d0', '#a7f3d0', '#bae6fd', '#bfdbfe', '#ddd6fe', '#fbcfe8',
  // Row 3: Vivid soft accents
  '#fca5a5', '#fdba74', '#fcd34d', '#fde047', '#86efac', '#6ee7b7', '#7dd3fc', '#93c5fd', '#c4b5fd', '#f9a8d4',
  // Row 4: Rich accents
  '#f87171', '#fb923c', '#fbbf24', '#facc15', '#4ade80', '#34d399', '#38bdf8', '#60a5fa', '#a78bfa', '#f472b6',
  // Row 5: Clean neutrals
  '#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#d6d3d1', '#e7e5e4', '#fef2f2', '#fffbeb', '#f0fdf4'
]

const props = withDefaults(
  defineProps<{
    mode?: 'button' | 'popover'
    modelValue?: string | null
    open?: boolean
    x?: number
    y?: number
  }>(),
  {
    mode: 'button',
    modelValue: '',
    open: false,
    x: 0,
    y: 0
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'update:open', value: boolean): void
  (e: 'select', value: string): void
}>()

const { t } = useDiachronicI18n()
const menuOpen = ref(false)

const color = computed(() => props.modelValue || '')
const normalizedCurrent = computed(() => (props.modelValue || '').trim().toLowerCase())

const floatingStyle = computed(() => {
  const panelW = 264
  const panelH = 212
  const left = Math.max(8, Math.min(window.innerWidth - panelW - 8, props.x))
  const top = Math.max(8, Math.min(window.innerHeight - panelH - 8, props.y))
  return {
    left: `${left}px`,
    top: `${top}px`
  }
})

function pickColor(next: string): void {
  emit('update:modelValue', next)
  emit('select', next)
  menuOpen.value = false
  emit('update:open', false)
}

function onNativeColorInput(event: Event): void {
  const val = (event.target as HTMLInputElement | null)?.value || ''
  if (val) {
    emit('update:modelValue', val)
    emit('select', val)
  }
}
</script>

<style scoped>
.scp-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9998;
}

.scp-panel {
  width: 264px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18);
  padding: 8px 10px;
}

.scp-floating {
  position: fixed;
  z-index: 9999;
}

.scp-header {
  padding-bottom: 6px;
  margin-bottom: 6px;
  border-bottom: 1px solid #e2e8f0;
}

.scp-preview-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid #94a3b8;
  display: inline-block;
}

.scp-title {
  font-size: 11.5px;
  font-weight: 700;
  color: #0f172a;
}

.scp-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 5px;
  padding: 2px 0;
}

.scp-swatch {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid rgba(15, 23, 42, 0.16);
  cursor: pointer;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.scp-swatch:hover {
  transform: scale(1.18);
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.2);
}

.scp-swatch.is-active {
  outline: 2px solid #2563eb;
  outline-offset: 1px;
}

.scp-check {
  color: #0f172a;
}

.scp-footer {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid #e2e8f0;
  font-size: 11px;
  color: #475569;
}

.scp-custom-label {
  gap: 6px;
  font-weight: 500;
}

.scp-native-input {
  width: 20px;
  height: 20px;
  border: none;
  padding: 0;
  background: transparent;
  cursor: pointer;
}

.scp-hex {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10.5px;
  color: #64748b;
}
</style>
