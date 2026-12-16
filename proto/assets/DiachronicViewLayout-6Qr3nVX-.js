import { ci as readonly, r as ref, a4 as defineComponent, e as computed, a5 as _export_sfc, a6 as createBlock, a7 as openBlock, a8 as withCtx, af as createVNode, W as QBtn, al as withModifiers, au as createBaseVNode, aA as normalizeStyle, ak as toDisplayString, aa as createElementBlock, ag as Fragment, ah as renderList, ay as normalizeClass, a9 as createCommentVNode, $ as QIcon, bO as Teleport, bx as useRouter, u as useProjectStore, b as useInterfaceStore, c as useHistory, az as resolveComponent, aj as createTextVNode, aB as QInput, aC as withKeys, ai as withDirectives, b3 as QSeparator, bL as reactive, C as watch, aw as QCard, ax as QCardSection, c1 as QCardActions, aT as QDialog, _ as Ripple, aG as renderSlot } from "./index-Df3EhI8O.js";
import { Q as QSplitter } from "./QSplitter-C2sblO9z.js";
import { s as stripContextFromName } from "./util-Ce-O5Z6W.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { p as provideSharedGenericGraphs } from "./useSharedGenericGraphs-QJcwFXqg.js";
import { D as DetachedModelsRepresentation } from "./DetachedModelsRepresentation-DLeBNxTc.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { Q as QMenu, a as QItem, b as QItemSection } from "./QMenu-BwrWUEip.js";
import { Q as QList } from "./QList-Dwk8zVYo.js";
import { C as CustomExpansionItem } from "./CustomExpansionItem-D2q9PgR2.js";
import { a as DragElement, D as DropZone } from "./DropZone-DuenLU6H.js";
import { C as ClosePopup } from "./ClosePopup-f3a33tc3.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
import { Q as QForm } from "./QForm-DbDao9mR.js";
import { u as useSynchronicMutations } from "./useSynchronicMutations-CnEETnbP.js";
const highlightedGdcId = ref(null);
function useDiachronicHighlight() {
  function toggleHighlightedGdc(categoryId) {
    if (!categoryId) return;
    highlightedGdcId.value = highlightedGdcId.value === categoryId ? null : categoryId;
  }
  function clearHighlightedGdc() {
    highlightedGdcId.value = null;
  }
  return {
    highlightedGdcId: readonly(highlightedGdcId),
    toggleHighlightedGdc,
    clearHighlightedGdc
  };
}
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicColorPicker"
  },
  __name: "SynchronicColorPicker",
  props: {
    mode: { default: "button" },
    modelValue: { default: "" },
    open: { type: Boolean, default: false },
    x: { default: 0 },
    y: { default: 0 }
  },
  emits: ["update:modelValue", "update:open", "select"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const PALETTE = [
      // Row 1: Soft pastels (ideal for moment cards & category boxes)
      "#fee2e2",
      "#ffedd5",
      "#fef3c7",
      "#fef9c3",
      "#dcfce7",
      "#d1fae5",
      "#e0f2fe",
      "#dbeafe",
      "#ede9fe",
      "#fce7f3",
      // Row 2: Medium pastels
      "#fecaca",
      "#fed7aa",
      "#fde68a",
      "#fef08a",
      "#bbf7d0",
      "#a7f3d0",
      "#bae6fd",
      "#bfdbfe",
      "#ddd6fe",
      "#fbcfe8",
      // Row 3: Vivid soft accents
      "#fca5a5",
      "#fdba74",
      "#fcd34d",
      "#fde047",
      "#86efac",
      "#6ee7b7",
      "#7dd3fc",
      "#93c5fd",
      "#c4b5fd",
      "#f9a8d4",
      // Row 4: Rich accents
      "#f87171",
      "#fb923c",
      "#fbbf24",
      "#facc15",
      "#4ade80",
      "#34d399",
      "#38bdf8",
      "#60a5fa",
      "#a78bfa",
      "#f472b6",
      // Row 5: Clean neutrals
      "#ffffff",
      "#f8fafc",
      "#f1f5f9",
      "#e2e8f0",
      "#cbd5e1",
      "#d6d3d1",
      "#e7e5e4",
      "#fef2f2",
      "#fffbeb",
      "#f0fdf4"
    ];
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const menuOpen = ref(false);
    const color = computed(() => props.modelValue || "");
    const normalizedCurrent = computed(() => (props.modelValue || "").trim().toLowerCase());
    const floatingStyle = computed(() => {
      const panelW = 264;
      const panelH = 212;
      const left = Math.max(8, Math.min(window.innerWidth - panelW - 8, props.x));
      const top = Math.max(8, Math.min(window.innerHeight - panelH - 8, props.y));
      return {
        left: `${left}px`,
        top: `${top}px`
      };
    });
    function pickColor(next) {
      emit("update:modelValue", next);
      emit("select", next);
      menuOpen.value = false;
      emit("update:open", false);
    }
    function onNativeColorInput(event) {
      const val = event.target?.value || "";
      if (val) {
        emit("update:modelValue", val);
        emit("select", val);
      }
    }
    const __returned__ = { PALETTE, props, emit, t, menuOpen, color, normalizedCurrent, floatingStyle, pickColor, onNativeColorInput, DragElement };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$9 = { class: "scp-header row items-center justify-between no-wrap" };
const _hoisted_2$8 = { class: "row items-center no-wrap q-gutter-xs" };
const _hoisted_3$6 = { class: "scp-title" };
const _hoisted_4$5 = { class: "scp-grid" };
const _hoisted_5$5 = ["title", "onClick"];
const _hoisted_6$5 = { class: "scp-footer row items-center justify-between no-wrap" };
const _hoisted_7$4 = { class: "scp-custom-label row items-center no-wrap cursor-pointer" };
const _hoisted_8$4 = ["value"];
const _hoisted_9$3 = { class: "scp-hex" };
const _hoisted_10$3 = { class: "scp-header row items-center justify-between no-wrap" };
const _hoisted_11$3 = { class: "row items-center no-wrap q-gutter-xs" };
const _hoisted_12$3 = { class: "scp-title" };
const _hoisted_13$1 = { class: "scp-grid" };
const _hoisted_14$1 = ["title", "onClick"];
const _hoisted_15$1 = { class: "scp-footer row items-center justify-between no-wrap" };
const _hoisted_16$1 = { class: "scp-custom-label row items-center no-wrap cursor-pointer" };
const _hoisted_17$1 = ["value"];
const _hoisted_18$1 = { class: "scp-hex" };
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.mode === "button" ? (openBlock(), createBlock($setup["DragElement"], {
    key: 0,
    type: "color",
    data: $setup.color ?? ""
  }, {
    default: withCtx(() => [
      createVNode(QBtn, {
        size: "xs",
        dense: "",
        flat: "",
        round: "",
        icon: "mdi-brush",
        class: "scp-trigger-btn",
        title: $setup.t("synchronicSvg.colorSection"),
        onClick: _cache[3] || (_cache[3] = withModifiers(() => {
        }, ["stop"]))
      }, {
        default: withCtx(() => [
          createVNode(QMenu, {
            modelValue: $setup.menuOpen,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.menuOpen = $event),
            anchor: "bottom right",
            self: "top right",
            class: "scp-qmenu"
          }, {
            default: withCtx(() => [
              createBaseVNode("div", {
                class: "scp-panel",
                onClick: _cache[1] || (_cache[1] = withModifiers(() => {
                }, ["stop"]))
              }, [
                createBaseVNode("div", _hoisted_1$9, [
                  createBaseVNode("div", _hoisted_2$8, [
                    createBaseVNode("span", {
                      class: "scp-preview-dot",
                      style: normalizeStyle({ backgroundColor: $setup.color || "#ffffff" })
                    }, null, 4),
                    createBaseVNode("span", _hoisted_3$6, toDisplayString($setup.t("synchronicSvg.colorSection")), 1)
                  ]),
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    "no-caps": "",
                    size: "xs",
                    color: "grey-7",
                    icon: "mdi-format-color-reset",
                    label: $setup.t("synchronicSvg.clearColor"),
                    onClick: _cache[0] || (_cache[0] = ($event) => $setup.pickColor(""))
                  }, null, 8, ["label"])
                ]),
                createBaseVNode("div", _hoisted_4$5, [
                  (openBlock(), createElementBlock(Fragment, null, renderList($setup.PALETTE, (swatch) => {
                    return createBaseVNode("button", {
                      key: swatch,
                      type: "button",
                      class: normalizeClass(["scp-swatch", { "is-active": $setup.normalizedCurrent === swatch.toLowerCase() }]),
                      style: normalizeStyle({ backgroundColor: swatch }),
                      title: swatch,
                      onClick: ($event) => $setup.pickColor(swatch)
                    }, [
                      $setup.normalizedCurrent === swatch.toLowerCase() ? (openBlock(), createBlock(QIcon, {
                        key: 0,
                        name: "mdi-check",
                        size: "12px",
                        class: "scp-check"
                      })) : createCommentVNode("", true)
                    ], 14, _hoisted_5$5);
                  }), 64))
                ]),
                createBaseVNode("div", _hoisted_6$5, [
                  createBaseVNode("label", _hoisted_7$4, [
                    createBaseVNode("input", {
                      type: "color",
                      class: "scp-native-input",
                      value: $setup.color || "#ffffff",
                      onInput: $setup.onNativeColorInput
                    }, null, 40, _hoisted_8$4),
                    createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.customColor")), 1)
                  ]),
                  createBaseVNode("span", _hoisted_9$3, toDisplayString($setup.color || "—"), 1)
                ])
              ])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        _: 1
      }, 8, ["title"])
    ]),
    _: 1
  }, 8, ["data"])) : (openBlock(), createBlock(Teleport, {
    key: 1,
    to: "body"
  }, [
    $props.open ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: "scp-backdrop",
      onClick: _cache[6] || (_cache[6] = ($event) => $setup.emit("update:open", false)),
      onContextmenu: _cache[7] || (_cache[7] = withModifiers(($event) => $setup.emit("update:open", false), ["prevent"]))
    }, [
      createBaseVNode("div", {
        class: "scp-panel scp-floating",
        style: normalizeStyle($setup.floatingStyle),
        onClick: _cache[5] || (_cache[5] = withModifiers(() => {
        }, ["stop"]))
      }, [
        createBaseVNode("div", _hoisted_10$3, [
          createBaseVNode("div", _hoisted_11$3, [
            createBaseVNode("span", {
              class: "scp-preview-dot",
              style: normalizeStyle({ backgroundColor: $setup.color || "#ffffff" })
            }, null, 4),
            createBaseVNode("span", _hoisted_12$3, toDisplayString($setup.t("synchronicSvg.colorSection")), 1)
          ]),
          createVNode(QBtn, {
            flat: "",
            dense: "",
            "no-caps": "",
            size: "xs",
            color: "grey-7",
            icon: "mdi-format-color-reset",
            label: $setup.t("synchronicSvg.clearColor"),
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.pickColor(""))
          }, null, 8, ["label"])
        ]),
        createBaseVNode("div", _hoisted_13$1, [
          (openBlock(), createElementBlock(Fragment, null, renderList($setup.PALETTE, (swatch) => {
            return createBaseVNode("button", {
              key: swatch,
              type: "button",
              class: normalizeClass(["scp-swatch", { "is-active": $setup.normalizedCurrent === swatch.toLowerCase() }]),
              style: normalizeStyle({ backgroundColor: swatch }),
              title: swatch,
              onClick: ($event) => $setup.pickColor(swatch)
            }, [
              $setup.normalizedCurrent === swatch.toLowerCase() ? (openBlock(), createBlock(QIcon, {
                key: 0,
                name: "mdi-check",
                size: "12px",
                class: "scp-check"
              })) : createCommentVNode("", true)
            ], 14, _hoisted_14$1);
          }), 64))
        ]),
        createBaseVNode("div", _hoisted_15$1, [
          createBaseVNode("label", _hoisted_16$1, [
            createBaseVNode("input", {
              type: "color",
              class: "scp-native-input",
              value: $setup.color || "#ffffff",
              onInput: $setup.onNativeColorInput
            }, null, 40, _hoisted_17$1),
            createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.customColor")), 1)
          ]),
          createBaseVNode("span", _hoisted_18$1, toDisplayString($setup.color || "—"), 1)
        ])
      ], 4)
    ], 32)) : createCommentVNode("", true)
  ]));
}
const SynchronicColorPicker = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-b71fbe4f"], ["__file", "SynchronicColorPicker.vue"]]);
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarDiachronicCategory"
  },
  __name: "SidebarDiachronicCategory",
  props: {
    projectId: {},
    categoryId: {},
    currentInterviewId: { default: "" },
    mode: { default: "interview" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const router = useRouter();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const { highlightedGdcId: highlightedGdcId2, toggleHighlightedGdc } = useDiachronicHighlight();
    const isGlobalMode = computed(() => props.mode === "global" || !props.currentInterviewId);
    const isHighlightedGdc = computed(() => highlightedGdcId2.value === props.categoryId);
    const menuOpen = ref(false);
    const currentMomentsMenuOpen = ref(false);
    const allMomentsMenuOpen = ref(false);
    const genericdiachroniccategory = computed(
      () => store.getGenericDiachronicCategory(props.categoryId)
    );
    const moments = computed(() => {
      void history.undoStack.length;
      void history.redoStack.length;
      const raw = genericdiachroniccategory.value?.moments ?? [];
      const validProjectMoments = props.projectId ? new Set(store.getMomentsByProject(props.projectId).map((m) => m.id)) : null;
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      for (const m of raw) {
        if (!m?.id || seen.has(m.id)) continue;
        if (validProjectMoments && !validProjectMoments.has(m.id)) continue;
        seen.add(m.id);
        out.push(m);
      }
      return out;
    });
    const currentMoments = computed(
      () => moments.value.filter((m) => m.interviewId === props.currentInterviewId)
    );
    const interviewCounts = computed(() => {
      if (!allMomentsMenuOpen.value) return [];
      const repo = store.getRepo();
      const labelById = new Map(
        repo.Interview.get().map((i) => [i.id, i.label])
      );
      const counts = /* @__PURE__ */ new Map();
      for (const m of moments.value) {
        if (!m.interviewId) continue;
        counts.set(m.interviewId, (counts.get(m.interviewId) ?? 0) + 1);
      }
      return Array.from(counts.entries()).map(([interviewId, count]) => ({
        interviewId,
        label: labelById.get(interviewId) ?? interviewId,
        count
      }));
    });
    const genericcategoryName = computed({
      get() {
        return genericdiachroniccategory.value ? genericdiachroniccategory.value.name : "";
      },
      set(value) {
        if (!genericdiachroniccategory.value) return;
        history.beginTransaction(`Rename ${genericdiachroniccategory.value.name}`);
        try {
          store.updateElement(genericdiachroniccategory.value, { name: value });
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) history.rollbackTransaction();
          throw err;
        }
      }
    });
    const categoryColor = computed({
      get() {
        return genericdiachroniccategory.value?.color ?? "";
      },
      set(color) {
        if (!genericdiachroniccategory.value) return;
        history.beginTransaction(`Set color on ${genericdiachroniccategory.value.name}`);
        try {
          store.updateGenericDiachronicCategory(props.categoryId, { color });
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) history.rollbackTransaction();
          throw err;
        }
      }
    });
    const currentInterviewMomentsLabel = computed(() => {
      const count = currentMoments.value.length;
      return count ? t("diachronicViews.diachronicModel.presentInCurrent", { count }) : t("diachronicViews.diachronicModel.notPresentInCurrent");
    });
    const momentsLabel = computed(() => {
      const count = moments.value.length;
      return count ? t("diachronicViews.diachronicModel.presentInAll", { count }) : t("diachronicViews.diachronicModel.notPresentInAny");
    });
    function onToggleGlobalHighlight() {
      if (moments.value.length === 0) return;
      toggleHighlightedGdc(props.categoryId);
    }
    function highlightMoment(momentId) {
      currentMomentsMenuOpen.value = false;
      istore.setHighlightedMomentId(momentId);
    }
    function interviewRoute(interviewId) {
      return {
        name: "interview-detail",
        params: {
          projectId: props.projectId,
          interviewId
        }
      };
    }
    function switchInterview(interviewId) {
      allMomentsMenuOpen.value = false;
      if (!props.projectId || !interviewId) return;
      void router.push(interviewRoute(interviewId));
    }
    function droppedGenericDiachronicCategory(sourceId) {
      if (!genericdiachroniccategory.value || sourceId === props.categoryId) return;
      history.beginTransaction("Reparent generic diachronic category");
      try {
        store.updateGenericDiachronicCategory(sourceId, {
          parentId: props.categoryId,
          folder: genericdiachroniccategory.value.folder
        });
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) history.rollbackTransaction();
        throw err;
      }
    }
    function droppedMoment(momentId) {
      store.addGenericDiachronicCategoryToMoment(props.categoryId, momentId);
      istore.setModified(true);
    }
    function addSubcategory() {
      menuOpen.value = false;
      if (!genericdiachroniccategory.value) return;
      store.addGenericDiachronicSubcategory(
        istore.newGDCId(),
        genericdiachroniccategory.value
      );
      istore.setModified(true);
    }
    function deleteCategory() {
      menuOpen.value = false;
      store.deleteGenericDiachronicCategory(props.categoryId);
      istore.setModified(true);
    }
    const __returned__ = { props, router, store, istore, history, t, highlightedGdcId: highlightedGdcId2, toggleHighlightedGdc, isGlobalMode, isHighlightedGdc, menuOpen, currentMomentsMenuOpen, allMomentsMenuOpen, genericdiachroniccategory, moments, currentMoments, interviewCounts, genericcategoryName, categoryColor, currentInterviewMomentsLabel, momentsLabel, onToggleGlobalHighlight, highlightMoment, interviewRoute, switchInterview, droppedGenericDiachronicCategory, droppedMoment, addSubcategory, deleteCategory, CustomExpansionItem, DragElement, DropZone, SynchronicColorPicker };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$8 = ["data-genericdiachroniccategory"];
const _hoisted_2$7 = { class: "genericdiachroniccategory-label" };
const _hoisted_3$5 = { class: "gdc-name-text" };
const _hoisted_4$4 = { class: "gdc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_5$4 = { class: "gdc-ctx-title ellipsis" };
const _hoisted_6$4 = { class: "gdc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_7$3 = { class: "gdc-ctx-title ellipsis" };
const _hoisted_8$3 = { class: "gdc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_9$2 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_10$2 = { class: "gdc-ctx-title ellipsis" };
const _hoisted_11$2 = { class: "on-name-hover" };
const _hoisted_12$2 = { class: "genericdiachroniccategory-children" };
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SidebarDiachronicCategory = resolveComponent("SidebarDiachronicCategory", true);
  return $setup.genericdiachroniccategory ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "genericdiachroniccategory-container row",
    "data-genericdiachroniccategory": $props.categoryId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericdiachroniccategory-body",
      "expand-icon-class": { invisible: $setup.genericdiachroniccategory.children?.length === 0 }
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "genericdiachroniccategory-header",
          types: "upmt/genericdiachroniccategory upmt/moment",
          onGenericdiachroniccategory: $setup.droppedGenericDiachronicCategory,
          onMoment: $setup.droppedMoment
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              class: "genericdiachroniccategory",
              style: normalizeStyle({ backgroundColor: $setup.genericdiachroniccategory.color || "transparent" }),
              type: "genericdiachroniccategory",
              data: $setup.genericdiachroniccategory.id
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  class: "genericdiachroniccategory-handle",
                  size: "xs",
                  name: "mdi-alpha-d-box"
                }),
                createBaseVNode("span", _hoisted_2$7, [
                  createBaseVNode("span", _hoisted_3$5, [
                    createTextVNode(toDisplayString($setup.genericdiachroniccategory.name) + " ", 1),
                    createVNode(QPopupEdit, {
                      modelValue: $setup.genericcategoryName,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.genericcategoryName = $event),
                      "auto-save": ""
                    }, {
                      default: withCtx((scope) => [
                        createVNode(QInput, {
                          modelValue: scope.value,
                          "onUpdate:modelValue": ($event) => scope.value = $event,
                          dense: "",
                          autofocus: "",
                          counter: "",
                          onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                          onKeyup: withKeys(scope.set, ["enter"])
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  $setup.isGlobalMode ? (openBlock(), createBlock(QBtn, {
                    key: 0,
                    title: $setup.momentsLabel,
                    size: "xs",
                    round: "",
                    dense: "",
                    disable: $setup.moments.length === 0,
                    color: $setup.isHighlightedGdc && $setup.moments.length > 0 ? "amber-4" : void 0,
                    "text-color": $setup.isHighlightedGdc && $setup.moments.length > 0 ? "grey-10" : void 0,
                    class: normalizeClass(["gdc-count-pill", { "is-highlighted-pill": $setup.isHighlightedGdc && $setup.moments.length > 0 }]),
                    onClick: withModifiers($setup.onToggleGlobalHighlight, ["stop"])
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($setup.moments.length), 1)
                    ]),
                    _: 1
                  }, 8, ["title", "disable", "color", "text-color", "class"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createVNode(QBtn, {
                      title: $setup.currentInterviewMomentsLabel,
                      size: "xs",
                      round: "",
                      dense: "",
                      class: "gdc-count-pill",
                      onClick: _cache[4] || (_cache[4] = withModifiers(() => {
                      }, ["stop"]))
                    }, {
                      default: withCtx(() => [
                        createVNode(QMenu, {
                          modelValue: $setup.currentMomentsMenuOpen,
                          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.currentMomentsMenuOpen = $event),
                          class: "gdc-pill-menu",
                          anchor: "bottom left",
                          self: "top left"
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("div", {
                              class: "gdc-ctx-menu",
                              onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                              }, ["stop"]))
                            }, [
                              createBaseVNode("div", _hoisted_4$4, [
                                createBaseVNode("span", _hoisted_5$4, toDisplayString($setup.t("diachronicViews.diachronicModel.currentInterviewMomentsTitle")), 1)
                              ]),
                              createVNode(QList, {
                                dense: "",
                                class: "gdc-ctx-list"
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList($setup.currentMoments, (moment) => {
                                    return withDirectives((openBlock(), createBlock(QItem, {
                                      key: moment.id,
                                      clickable: "",
                                      onClick: ($event) => $setup.highlightMoment(moment.id)
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QItemSection, {
                                          avatar: "",
                                          class: "gdc-ctx-avatar"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(QIcon, {
                                              name: "mdi-alpha-d-box-outline",
                                              size: "15px",
                                              style: normalizeStyle({
                                                backgroundColor: moment.color || "transparent",
                                                borderRadius: "3px"
                                              })
                                            }, null, 8, ["style"])
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(QItemSection, { class: "ellipsis" }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(moment.name), 1)
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"])), [
                                      [ClosePopup]
                                    ]);
                                  }), 128)),
                                  $setup.currentMoments.length === 0 ? (openBlock(), createBlock(QItem, {
                                    key: 0,
                                    class: "text-grey-6 text-caption"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.noMoments")), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  })) : createCommentVNode("", true)
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        createTextVNode(" " + toDisplayString($setup.currentMoments.length), 1)
                      ]),
                      _: 1
                    }, 8, ["title"]),
                    _cache[13] || (_cache[13] = createBaseVNode("span", { class: "gdc-pill-sep" }, "/", -1)),
                    createVNode(QBtn, {
                      title: $setup.momentsLabel,
                      size: "xs",
                      round: "",
                      dense: "",
                      class: "gdc-count-pill",
                      onClick: _cache[7] || (_cache[7] = withModifiers(() => {
                      }, ["stop"]))
                    }, {
                      default: withCtx(() => [
                        createVNode(QMenu, {
                          modelValue: $setup.allMomentsMenuOpen,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.allMomentsMenuOpen = $event),
                          class: "gdc-pill-menu",
                          anchor: "bottom left",
                          self: "top left"
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("div", {
                              class: "gdc-ctx-menu",
                              onClick: _cache[5] || (_cache[5] = withModifiers(() => {
                              }, ["stop"]))
                            }, [
                              createBaseVNode("div", _hoisted_6$4, [
                                createBaseVNode("span", _hoisted_7$3, toDisplayString($setup.t("diachronicViews.diachronicModel.allInterviewMomentsTitle")), 1)
                              ]),
                              createVNode(QList, {
                                dense: "",
                                class: "gdc-ctx-list"
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList($setup.interviewCounts, (entry) => {
                                    return withDirectives((openBlock(), createBlock(QItem, {
                                      key: entry.interviewId,
                                      clickable: "",
                                      active: entry.interviewId === $props.currentInterviewId,
                                      to: $setup.interviewRoute(entry.interviewId),
                                      onClick: ($event) => $setup.switchInterview(entry.interviewId)
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QItemSection, {
                                          avatar: "",
                                          class: "gdc-ctx-avatar"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(QIcon, {
                                              name: "mdi-comment-text-outline",
                                              size: "15px",
                                              color: "primary"
                                            })
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(QItemSection, { class: "ellipsis" }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(entry.label), 1)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(QItemSection, {
                                          side: "",
                                          class: "gdc-interview-count"
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(entry.count), 1)
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 2
                                    }, 1032, ["active", "to", "onClick"])), [
                                      [ClosePopup]
                                    ]);
                                  }), 128)),
                                  $setup.interviewCounts.length === 0 ? (openBlock(), createBlock(QItem, {
                                    key: 0,
                                    class: "text-grey-6 text-caption"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.noMoments")), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  })) : createCommentVNode("", true)
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        createTextVNode(" " + toDisplayString($setup.moments.length), 1)
                      ]),
                      _: 1
                    }, 8, ["title"])
                  ], 64))
                ]),
                createVNode(QSpace),
                createVNode(QBtn, {
                  flat: "",
                  dense: "",
                  round: "",
                  size: "xs",
                  icon: "mdi-dots-vertical",
                  class: normalizeClass(["gdc-menu-btn", { "is-menu-open": $setup.menuOpen }]),
                  onClick: _cache[11] || (_cache[11] = withModifiers(() => {
                  }, ["stop"]))
                }, {
                  default: withCtx(() => [
                    createVNode(QMenu, {
                      modelValue: $setup.menuOpen,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.menuOpen = $event),
                      anchor: "bottom right",
                      self: "top right"
                    }, {
                      default: withCtx(() => [
                        createBaseVNode("div", {
                          class: "gdc-ctx-menu",
                          onClick: _cache[9] || (_cache[9] = withModifiers(() => {
                          }, ["stop"]))
                        }, [
                          createBaseVNode("div", _hoisted_8$3, [
                            createBaseVNode("div", _hoisted_9$2, [
                              createVNode(QIcon, {
                                name: "mdi-alpha-d-box",
                                size: "15px",
                                class: "q-mr-xs text-primary"
                              }),
                              createBaseVNode("span", _hoisted_10$2, toDisplayString($setup.genericdiachroniccategory.name), 1)
                            ]),
                            createVNode(QBtn, {
                              flat: "",
                              dense: "",
                              round: "",
                              size: "xs",
                              icon: "mdi-close",
                              onClick: _cache[8] || (_cache[8] = ($event) => $setup.menuOpen = false)
                            })
                          ]),
                          createVNode(QList, {
                            dense: "",
                            class: "gdc-ctx-list"
                          }, {
                            default: withCtx(() => [
                              createVNode(QItem, {
                                clickable: "",
                                onClick: $setup.addSubcategory
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    avatar: "",
                                    class: "gdc-ctx-avatar"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QIcon, {
                                        name: "mdi-plus-box-outline",
                                        size: "16px",
                                        color: "primary"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QItemSection, null, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.addSubcategory")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QSeparator, { class: "q-my-xs" }),
                              createVNode(QItem, {
                                clickable: "",
                                class: "text-negative",
                                onClick: $setup.deleteCategory
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    avatar: "",
                                    class: "gdc-ctx-avatar"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QIcon, {
                                        name: "mdi-delete-outline",
                                        size: "16px",
                                        color: "negative"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QItemSection, null, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.deleteItem")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["class"]),
                createBaseVNode("span", _hoisted_11$2, [
                  createVNode($setup["SynchronicColorPicker"], {
                    modelValue: $setup.categoryColor,
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.categoryColor = $event),
                    mode: "button"
                  }, null, 8, ["modelValue"])
                ])
              ]),
              _: 1
            }, 8, ["style", "data"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_12$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.genericdiachroniccategory.children, (cat) => {
            return openBlock(), createBlock(_component_SidebarDiachronicCategory, {
              key: cat.id,
              "project-id": $props.projectId,
              "category-id": cat.id,
              "current-interview-id": $props.currentInterviewId ?? "",
              mode: $props.mode ?? "interview"
            }, null, 8, ["project-id", "category-id", "current-interview-id", "mode"]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["expand-icon-class"])
  ], 8, _hoisted_1$8)) : createCommentVNode("", true);
}
const SidebarDiachronicCategory = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8], ["__scopeId", "data-v-998a3364"], ["__file", "SidebarDiachronicCategory.vue"]]);
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarDiachronicFolder"
  },
  __name: "SidebarDiachronicFolder",
  props: {
    projectId: {},
    modelfolderId: {},
    currentInterviewId: { default: "" },
    mode: { default: "interview" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const menuOpen = ref(false);
    const modelfolder = computed(() => store.getFolder(props.modelfolderId));
    function droppedModelFolder(folderId) {
      if (folderId === props.modelfolderId) return;
      history.beginTransaction("Move model folder");
      try {
        store.updateModelFolder(folderId, { parentId: props.modelfolderId });
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) history.rollbackTransaction();
        throw err;
      }
    }
    const modelfolderName = computed({
      get() {
        return modelfolder.value ? modelfolder.value.name : "";
      },
      set(value) {
        history.beginTransaction("Rename model folder");
        try {
          store.updateModelFolder(props.modelfolderId, { name: value });
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) history.rollbackTransaction();
          throw err;
        }
      }
    });
    const expand = computed({
      get() {
        return modelfolder.value ? modelfolder.value.isExpanded : true;
      },
      set(isExpanded) {
        store.updateModelFolder(props.modelfolderId, { isExpanded });
      }
    });
    function addFolder() {
      menuOpen.value = false;
      history.beginTransaction("Add model folder");
      try {
        store.addModelFolder(props.modelfolderId, t("diachronicViews.diachronicModel.defaultFolderName"));
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) history.rollbackTransaction();
        throw err;
      }
    }
    function addCategory() {
      menuOpen.value = false;
      if (!modelfolder.value) return;
      store.addGenericDiachronicCategory(istore.newGDCId(), modelfolder.value);
      istore.setModified(true);
    }
    function deleteFolder() {
      menuOpen.value = false;
      store.deleteModelFolder(props.modelfolderId);
      istore.setModified(true);
    }
    const __returned__ = { props, store, istore, history, t, menuOpen, modelfolder, droppedModelFolder, modelfolderName, expand, addFolder, addCategory, deleteFolder, CustomExpansionItem, DropZone, DragElement, SidebarDiachronicCategory };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$7 = ["data-modelfolder"];
const _hoisted_2$6 = { class: "modelfolder-name" };
const _hoisted_3$4 = { class: "folder-ctx-header row items-center justify-between no-wrap" };
const _hoisted_4$3 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_5$3 = { class: "folder-ctx-title ellipsis" };
const _hoisted_6$3 = { class: "modelfolder-children" };
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SidebarDiachronicFolder = resolveComponent("SidebarDiachronicFolder", true);
  return $setup.modelfolder ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "modelfolder-container",
    style: normalizeStyle({ backgroundColor: $setup.modelfolder.color || "transparent" }),
    "data-modelfolder": $props.modelfolderId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      modelValue: $setup.expand,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.expand = $event),
      class: "genericdiachroniccategory-body"
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "modelfolder-header",
          types: "upmt/modelfolder",
          onModelfolder: $setup.droppedModelFolder
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              type: "modelfolder",
              data: $props.modelfolderId
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  size: "xs",
                  name: "mdi-folder-outline"
                }),
                createBaseVNode("span", _hoisted_2$6, [
                  createTextVNode(toDisplayString($setup.modelfolderName) + " ", 1),
                  createVNode(QPopupEdit, {
                    modelValue: $setup.modelfolderName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.modelfolderName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode(QInput, {
                        modelValue: scope.value,
                        "onUpdate:modelValue": ($event) => scope.value = $event,
                        dense: "",
                        autofocus: "",
                        counter: "",
                        onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                        onKeyup: withKeys(scope.set, ["enter"])
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ])
              ]),
              _: 1
            }, 8, ["data"]),
            createVNode(QSpace),
            createVNode(QBtn, {
              flat: "",
              dense: "",
              round: "",
              size: "xs",
              icon: "mdi-dots-vertical",
              class: normalizeClass(["folder-menu-btn", { "is-menu-open": $setup.menuOpen }]),
              onClick: _cache[5] || (_cache[5] = withModifiers(() => {
              }, ["stop"]))
            }, {
              default: withCtx(() => [
                createVNode(QMenu, {
                  modelValue: $setup.menuOpen,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.menuOpen = $event),
                  anchor: "bottom right",
                  self: "top right"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: "folder-ctx-menu",
                      onClick: _cache[3] || (_cache[3] = withModifiers(() => {
                      }, ["stop"]))
                    }, [
                      createBaseVNode("div", _hoisted_3$4, [
                        createBaseVNode("div", _hoisted_4$3, [
                          createVNode(QIcon, {
                            name: "mdi-folder-outline",
                            size: "15px",
                            class: "q-mr-xs text-primary"
                          }),
                          createBaseVNode("span", _hoisted_5$3, toDisplayString($setup.modelfolderName), 1)
                        ]),
                        createVNode(QBtn, {
                          flat: "",
                          dense: "",
                          round: "",
                          size: "xs",
                          icon: "mdi-close",
                          onClick: _cache[2] || (_cache[2] = ($event) => $setup.menuOpen = false)
                        })
                      ]),
                      createVNode(QList, {
                        dense: "",
                        class: "folder-ctx-list"
                      }, {
                        default: withCtx(() => [
                          createVNode(QItem, {
                            clickable: "",
                            onClick: $setup.addFolder
                          }, {
                            default: withCtx(() => [
                              createVNode(QItemSection, {
                                avatar: "",
                                class: "folder-ctx-avatar"
                              }, {
                                default: withCtx(() => [
                                  createVNode(QIcon, {
                                    name: "mdi-folder-plus-outline",
                                    size: "16px",
                                    color: "primary"
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QItemSection, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.addFolder")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(QItem, {
                            clickable: "",
                            onClick: $setup.addCategory
                          }, {
                            default: withCtx(() => [
                              createVNode(QItemSection, {
                                avatar: "",
                                class: "folder-ctx-avatar"
                              }, {
                                default: withCtx(() => [
                                  createVNode(QIcon, {
                                    name: "mdi-plus-box-outline",
                                    size: "16px",
                                    color: "primary"
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QItemSection, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.addCategory")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          $setup.modelfolder.parentId ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createVNode(QSeparator, { class: "q-my-xs" }),
                            createVNode(QItem, {
                              clickable: "",
                              class: "text-negative",
                              onClick: $setup.deleteFolder
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, {
                                  avatar: "",
                                  class: "folder-ctx-avatar"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QIcon, {
                                      name: "mdi-delete-outline",
                                      size: "16px",
                                      color: "negative"
                                    })
                                  ]),
                                  _: 1
                                }),
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.diachronicModel.deleteItem")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ], 64)) : createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["class"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_6$3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.folders, (f) => {
            return openBlock(), createElementBlock("div", {
              key: f.id
            }, [
              createVNode(_component_SidebarDiachronicFolder, {
                "project-id": $props.projectId,
                "modelfolder-id": f.id,
                "current-interview-id": $props.currentInterviewId ?? "",
                mode: $props.mode ?? "interview"
              }, null, 8, ["project-id", "modelfolder-id", "current-interview-id", "mode"])
            ]);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.genericdiachroniccategories, (c) => {
            return openBlock(), createElementBlock("div", {
              key: c.id
            }, [
              !c.parentId ? (openBlock(), createBlock($setup["SidebarDiachronicCategory"], {
                key: 0,
                "project-id": $props.projectId,
                "category-id": c.id,
                "current-interview-id": $props.currentInterviewId ?? "",
                mode: $props.mode ?? "interview"
              }, null, 8, ["project-id", "category-id", "current-interview-id", "mode"])) : createCommentVNode("", true)
            ]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 12, _hoisted_1$7)) : createCommentVNode("", true);
}
const SidebarDiachronicFolder = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__scopeId", "data-v-114bc54c"], ["__file", "SidebarDiachronicFolder.vue"]]);
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarDiachronicModel"
  },
  __name: "SidebarDiachronicModel",
  props: {
    projectId: {},
    currentInterviewId: { default: "" },
    title: { default: "" },
    mode: { default: "interview" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const { t } = useDiachronicI18n();
    const project = computed(() => store.activateProject(props.projectId));
    function addGenericDiachronicCategory() {
      if (project.value) {
        store.addGenericDiachronicCategory(
          istore.newGDCId(),
          project.value.modelfolder
        );
        istore.setModified(true);
      }
    }
    const __returned__ = { props, store, istore, t, project, addGenericDiachronicCategory, SidebarDiachronicFolder };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$6 = ["data-project"];
const _hoisted_2$5 = { class: "text-bold" };
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.project ? (openBlock(), createElementBlock("div", {
    key: $props.projectId,
    class: "genericdiachroniccategories-container",
    "data-project": $props.projectId
  }, [
    createBaseVNode("div", _hoisted_2$5, toDisplayString($props.title), 1),
    createVNode($setup["SidebarDiachronicFolder"], {
      "project-id": $props.projectId,
      "modelfolder-id": $setup.project.modelfolder.id,
      "current-interview-id": $props.currentInterviewId ?? "",
      mode: $props.mode ?? "interview"
    }, null, 8, ["project-id", "modelfolder-id", "current-interview-id", "mode"]),
    createVNode(QBtn, {
      flat: "",
      class: "genericdiachroniccategories-add",
      dense: "",
      size: "xs",
      title: $setup.t("diachronicViews.diachronicModel.addCategoryTooltip"),
      icon: "mdi-plus",
      "no-caps": "",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.addGenericDiachronicCategory())
    }, null, 8, ["title"])
  ], 8, _hoisted_1$6)) : createCommentVNode("", true);
}
const SidebarDiachronicModel = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__scopeId", "data-v-4198d7b5"], ["__file", "SidebarDiachronicModel.vue"]]);
function deleteInterviewAtomically(interviewId) {
  const store = useProjectStore();
  const istore = useInterfaceStore();
  const history = useHistory();
  const repo = store.getRepo();
  const interview = store.getInterview(interviewId);
  if (!interview) return false;
  const analyses = repo.Analysis.where("interviewId", interviewId).get();
  const analysisIds = new Set(analyses.map((a) => a.id));
  const momentIdSet = /* @__PURE__ */ new Set();
  for (const moment of repo.Moment.where("interviewId", interviewId).get()) {
    momentIdSet.add(moment.id);
  }
  for (const analysisId of analysisIds) {
    for (const moment of repo.Moment.where("analysisId", analysisId).get()) {
      momentIdSet.add(moment.id);
    }
  }
  let addedNested = true;
  while (addedNested) {
    addedNested = false;
    for (const moment of repo.Moment.get()) {
      if (moment.parentId && momentIdSet.has(moment.parentId) && !momentIdSet.has(moment.id)) {
        momentIdSet.add(moment.id);
        addedNested = true;
      }
    }
  }
  const ssmIdSet = /* @__PURE__ */ new Set();
  for (const ssm of repo.SpecificSynchronicModel.get()) {
    if (ssm.momentId && momentIdSet.has(ssm.momentId)) {
      ssmIdSet.add(ssm.id);
    }
  }
  const sscIdSet = /* @__PURE__ */ new Set();
  for (const ssc of repo.SpecificSynchronicCategory.get()) {
    if (ssc.interviewId === interviewId || ssc.specificsynchronicmodelId && ssmIdSet.has(ssc.specificsynchronicmodelId)) {
      sscIdSet.add(ssc.id);
    }
  }
  const justificationIdSet = /* @__PURE__ */ new Set();
  for (const justification of repo.Justification.get()) {
    if (justification.parentId && (momentIdSet.has(justification.parentId) || sscIdSet.has(justification.parentId))) {
      justificationIdSet.add(justification.id);
    }
  }
  const descriptemIdSet = /* @__PURE__ */ new Set();
  for (const descriptem of repo.Descriptem.get()) {
    if (descriptem.interviewId === interviewId || descriptem.justificationId && justificationIdSet.has(descriptem.justificationId)) {
      descriptemIdSet.add(descriptem.id);
    }
  }
  const label = interview.label || interview.id;
  history.beginTransaction(`Delete interview ${label}`);
  try {
    for (const id of descriptemIdSet) {
      repo.Descriptem.where("id", id).delete();
    }
    for (const id of justificationIdSet) {
      repo.Justification.where("id", id).delete();
    }
    for (const id of sscIdSet) {
      repo.SpecificSynchronicCategory.where("id", id).delete();
    }
    for (const id of ssmIdSet) {
      repo.SpecificSynchronicModel.where("id", id).delete();
    }
    repo.DiachronicAssociation.where((assoc) => {
      const mId = assoc.momentId;
      return Boolean(mId && momentIdSet.has(mId));
    }).delete();
    for (const momentId of momentIdSet) {
      repo.Moment.where("id", momentId).delete();
    }
    for (const analysisId of analysisIds) {
      repo.Analysis.where("id", analysisId).delete();
    }
    repo.Annotation.where("interviewId", interviewId).delete();
    repo.Interview.where("id", interviewId).delete();
    history.commitTransaction();
    istore.setModified(true);
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction();
    }
    throw err;
  }
  if (istore.editedSpecificSynchronicModelId && ssmIdSet.has(istore.editedSpecificSynchronicModelId)) {
    istore.setEditedSpecificSynchronicModelId("");
  }
  if (istore.highlightedMomentId && momentIdSet.has(istore.highlightedMomentId)) {
    istore.setHighlightedMomentId("");
  }
  if (istore.highlightedDescriptemId && descriptemIdSet.has(istore.highlightedDescriptemId)) {
    istore.highlightedDescriptemId = "";
  }
  return true;
}
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewMetadataDialog"
  },
  __name: "InterviewMetadataDialog",
  props: {
    modelValue: { type: Boolean },
    projectId: {},
    interviewId: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const draft = reactive({
      name: "",
      participantName: "",
      date: ""
    });
    watch(
      () => [props.modelValue, props.interviewId],
      ([open, id]) => {
        if (!open || !id) return;
        const interview = store.getInterview(id);
        if (!interview) return;
        draft.name = interview.name || "";
        draft.participantName = interview.participantName || "";
        draft.date = interview.date || "";
      },
      { immediate: true }
    );
    function close() {
      emit("update:modelValue", false);
    }
    function save() {
      const interview = props.interviewId ? store.getInterview(props.interviewId) : null;
      if (!interview) {
        close();
        return;
      }
      history.beginTransaction(`Update metadata on ${interview.label || interview.id}`);
      try {
        store.updateElement(interview, {
          name: draft.name.trim(),
          participantName: draft.participantName.trim(),
          date: draft.date.trim()
        });
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) {
          history.rollbackTransaction();
        }
        throw err;
      }
      close();
    }
    const __returned__ = { props, emit, store, istore, history, t, draft, close, save };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$5 = { class: "row items-center no-wrap q-gutter-xs min-w-0" };
const _hoisted_2$4 = { class: "text-subtitle2 text-weight-bold ellipsis" };
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    "model-value": $props.modelValue,
    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.emit("update:modelValue", $event))
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "interview-metadata-dialog" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "imd-header row items-center justify-between no-wrap" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_1$5, [
                createVNode(QIcon, {
                  name: "mdi-card-account-details-outline",
                  size: "18px",
                  color: "primary"
                }),
                createBaseVNode("span", _hoisted_2$4, toDisplayString($setup.t("diachronicViews.interviews.metadataDialogTitle")), 1)
              ]),
              createVNode(QBtn, {
                flat: "",
                dense: "",
                round: "",
                size: "xs",
                icon: "mdi-close",
                onClick: $setup.close
              })
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "q-pt-sm q-pb-sm q-gutter-sm" }, {
            default: withCtx(() => [
              createVNode(QInput, {
                modelValue: $setup.draft.name,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.draft.name = $event),
                dense: "",
                outlined: "",
                autofocus: "",
                label: $setup.t("diachronicViews.interviews.fieldName"),
                onKeyup: withKeys($setup.save, ["enter"])
              }, null, 8, ["modelValue", "label"]),
              createVNode(QInput, {
                modelValue: $setup.draft.participantName,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.draft.participantName = $event),
                dense: "",
                outlined: "",
                label: $setup.t("diachronicViews.interviews.fieldParticipant"),
                onKeyup: withKeys($setup.save, ["enter"])
              }, null, 8, ["modelValue", "label"]),
              createVNode(QInput, {
                modelValue: $setup.draft.date,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.draft.date = $event),
                dense: "",
                outlined: "",
                label: $setup.t("diachronicViews.interviews.fieldDate"),
                onKeyup: withKeys($setup.save, ["enter"])
              }, null, 8, ["modelValue", "label"])
            ]),
            _: 1
          }),
          createVNode(QCardActions, {
            align: "right",
            class: "q-px-md q-pb-sm"
          }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                flat: "",
                dense: "",
                "no-caps": "",
                color: "grey-7",
                label: $setup.t("synchronicSvg.cancel"),
                onClick: $setup.close
              }, null, 8, ["label"]),
              createVNode(QBtn, {
                unelevated: "",
                dense: "",
                "no-caps": "",
                color: "primary",
                label: $setup.t("synchronicSvg.ok"),
                onClick: $setup.save
              }, null, 8, ["label"])
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["model-value"]);
}
const InterviewMetadataDialog = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__scopeId", "data-v-e8eb9875"], ["__file", "InterviewMetadataDialog.vue"]]);
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewCreateDialog"
  },
  __name: "InterviewCreateDialog",
  props: {
    modelValue: { type: Boolean },
    projectId: {}
  },
  emits: ["update:modelValue", "created"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const $q = useQuasar();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const fileInputRef = ref(null);
    const loadedFileName = ref("");
    const isFileDragOver = ref(false);
    const draft = reactive({
      name: "",
      participantName: "",
      date: "",
      note: "",
      text: ""
    });
    const canCreate = computed(
      () => draft.name.trim().length > 0 && draft.text.trim().length > 0
    );
    function resetDraft() {
      const existingCount = props.projectId ? store.getInterviewsByProject(props.projectId).length : 0;
      draft.name = `Interview ${existingCount + 1}`;
      draft.participantName = "";
      draft.date = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      draft.note = "";
      draft.text = "";
      loadedFileName.value = "";
      isFileDragOver.value = false;
      if (fileInputRef.value) {
        fileInputRef.value.value = "";
      }
    }
    watch(
      () => props.modelValue,
      (open) => {
        if (open) {
          resetDraft();
        }
      }
    );
    function onDialogToggle(val) {
      emit("update:modelValue", val);
    }
    function close() {
      emit("update:modelValue", false);
    }
    function triggerFilePicker() {
      fileInputRef.value?.click();
    }
    function loadTextFile(file) {
      const reader = new FileReader();
      reader.onload = () => {
        draft.text = typeof reader.result === "string" ? reader.result : "";
        loadedFileName.value = file.name;
      };
      reader.onerror = () => {
        $q.notify({
          type: "negative",
          message: t("diachronicViews.interviews.fileReadError", {
            message: reader.error?.message || "Unknown error"
          })
        });
      };
      reader.readAsText(file);
    }
    function onFileInputChange(event) {
      const input = event.target;
      const file = input?.files?.[0];
      if (file) {
        loadTextFile(file);
      }
    }
    function onFileDrop(event) {
      isFileDragOver.value = false;
      const file = event.dataTransfer?.files?.[0];
      if (file) {
        loadTextFile(file);
      }
    }
    function createInterview() {
      if (!canCreate.value || !props.projectId) return;
      const name = draft.name.trim();
      const participantName = draft.participantName.trim();
      const date = draft.date.trim();
      const note = draft.note.trim();
      const text = draft.text;
      let createdId = "";
      history.beginTransaction(`Create interview "${name}"`);
      try {
        const created = store.getRepo().Interview.save({
          name,
          participantName,
          note,
          date,
          text,
          projectId: props.projectId,
          parentId: props.projectId,
          annotations: [],
          analysis: {
            name: "",
            projectId: props.projectId,
            rootMoment: {
              name: "Root moment",
              projectId: props.projectId,
              children: [
                {
                  name: "Moment 1",
                  projectId: props.projectId,
                  isExpanded: true,
                  specificsynchronicmodel: {
                    name: "Initial",
                    projectId: props.projectId,
                    categories: []
                  },
                  justification: {
                    name: "",
                    projectId: props.projectId,
                    descriptems: []
                  }
                }
              ]
            }
          }
        });
        createdId = created.id;
        const rootMoment = created.analysis?.rootMoment;
        if (rootMoment) {
          store.updateMoment(rootMoment.id, {
            interviewId: created.id,
            projectId: props.projectId
          });
          const firstChild = rootMoment.children?.[0];
          if (firstChild) {
            store.updateMoment(firstChild.id, {
              interviewId: created.id,
              projectId: props.projectId
            });
          }
        }
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) {
          history.rollbackTransaction();
        }
        throw err;
      }
      $q.notify({
        type: "info",
        message: t("diachronicViews.interviews.createdNotification", { name })
      });
      close();
      if (createdId) {
        emit("created", createdId);
      }
    }
    const __returned__ = { props, emit, $q, store, istore, history, t, fileInputRef, loadedFileName, isFileDragOver, draft, canCreate, resetDraft, onDialogToggle, close, triggerFilePicker, loadTextFile, onFileInputChange, onFileDrop, createInterview };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$4 = { class: "row items-center no-wrap q-gutter-xs min-w-0" };
const _hoisted_2$3 = { class: "text-subtitle2 text-weight-bold ellipsis" };
const _hoisted_3$3 = { class: "text-caption text-grey-7" };
const _hoisted_4$2 = { class: "row q-col-gutter-sm" };
const _hoisted_5$2 = { class: "col-12 col-sm-5" };
const _hoisted_6$2 = { class: "col-12 col-sm-4" };
const _hoisted_7$2 = { class: "col-12 col-sm-3" };
const _hoisted_8$2 = { class: "row items-center justify-between q-mb-xs q-gutter-xs" };
const _hoisted_9$1 = { class: "row items-center q-gutter-xs min-w-0" };
const _hoisted_10$1 = { class: "text-caption text-weight-medium text-grey-8" };
const _hoisted_11$1 = { class: "row items-center justify-between text-caption text-grey-6 q-mt-xs" };
const _hoisted_12$1 = { key: 0 };
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    "model-value": $props.modelValue,
    "onUpdate:modelValue": $setup.onDialogToggle
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "interview-create-dialog" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "icd-header row items-center justify-between no-wrap" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_1$4, [
                createVNode(QIcon, {
                  name: "mdi-comment-plus-outline",
                  size: "18px",
                  color: "primary"
                }),
                createBaseVNode("span", _hoisted_2$3, toDisplayString($setup.t("diachronicViews.interviews.createDialogTitle")), 1)
              ]),
              createVNode(QBtn, {
                flat: "",
                dense: "",
                round: "",
                size: "xs",
                icon: "mdi-close",
                onClick: $setup.close
              })
            ]),
            _: 1
          }),
          createVNode(QForm, {
            onSubmit: withModifiers($setup.createInterview, ["prevent"])
          }, {
            default: withCtx(() => [
              createVNode(QCardSection, { class: "q-pt-sm q-pb-sm q-gutter-sm" }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_3$3, toDisplayString($setup.t("diachronicViews.interviews.createDialogSubtitle")), 1),
                  createBaseVNode("div", _hoisted_4$2, [
                    createBaseVNode("div", _hoisted_5$2, [
                      createVNode(QInput, {
                        modelValue: $setup.draft.name,
                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.draft.name = $event),
                        dense: "",
                        outlined: "",
                        autofocus: "",
                        label: `${$setup.t("diachronicViews.interviews.fieldName")} *`
                      }, null, 8, ["modelValue", "label"])
                    ]),
                    createBaseVNode("div", _hoisted_6$2, [
                      createVNode(QInput, {
                        modelValue: $setup.draft.participantName,
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.draft.participantName = $event),
                        dense: "",
                        outlined: "",
                        label: $setup.t("diachronicViews.interviews.fieldParticipant")
                      }, null, 8, ["modelValue", "label"])
                    ]),
                    createBaseVNode("div", _hoisted_7$2, [
                      createVNode(QInput, {
                        modelValue: $setup.draft.date,
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.draft.date = $event),
                        dense: "",
                        outlined: "",
                        type: "date",
                        "stack-label": "",
                        label: $setup.t("diachronicViews.interviews.fieldDate")
                      }, null, 8, ["modelValue", "label"])
                    ])
                  ]),
                  createVNode(QInput, {
                    modelValue: $setup.draft.note,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.draft.note = $event),
                    dense: "",
                    outlined: "",
                    autogrow: "",
                    label: $setup.t("diachronicViews.interviews.fieldNote")
                  }, null, 8, ["modelValue", "label"]),
                  createBaseVNode("div", {
                    class: normalizeClass(["icd-text-section", { "is-file-dragover": $setup.isFileDragOver }]),
                    onDragover: _cache[5] || (_cache[5] = withModifiers(($event) => $setup.isFileDragOver = true, ["prevent"])),
                    onDragleave: _cache[6] || (_cache[6] = ($event) => $setup.isFileDragOver = false),
                    onDrop: withModifiers($setup.onFileDrop, ["prevent"])
                  }, [
                    createBaseVNode("div", _hoisted_8$2, [
                      createBaseVNode("div", _hoisted_9$1, [
                        createBaseVNode("span", _hoisted_10$1, toDisplayString($setup.t("diachronicViews.interviews.fieldText")), 1),
                        $setup.loadedFileName ? (openBlock(), createBlock(QBadge, {
                          key: 0,
                          color: "blue-1",
                          "text-color": "primary",
                          class: "ellipsis icd-file-badge"
                        }, {
                          default: withCtx(() => [
                            createVNode(QIcon, {
                              name: "mdi-file-document-outline",
                              size: "12px",
                              class: "q-mr-xs"
                            }),
                            createTextVNode(" " + toDisplayString($setup.loadedFileName), 1)
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ]),
                      createVNode(QBtn, {
                        unelevated: "",
                        dense: "",
                        "no-caps": "",
                        size: "sm",
                        color: "primary",
                        icon: "mdi-file-upload-outline",
                        class: "q-px-sm text-weight-medium icd-open-file-btn",
                        label: $setup.t("diachronicViews.interviews.openTextFile"),
                        onClick: $setup.triggerFilePicker
                      }, null, 8, ["label"]),
                      createBaseVNode("input", {
                        ref: "fileInputRef",
                        type: "file",
                        accept: ".txt,.md,.csv,.tsv,text/*",
                        class: "icd-hidden-input",
                        onChange: $setup.onFileInputChange
                      }, null, 544)
                    ]),
                    createVNode(QInput, {
                      modelValue: $setup.draft.text,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.draft.text = $event),
                      outlined: "",
                      dense: "",
                      type: "textarea",
                      rows: 8,
                      placeholder: $setup.t("diachronicViews.interviews.fieldTextPlaceholder"),
                      class: "icd-textarea"
                    }, null, 8, ["modelValue", "placeholder"]),
                    createBaseVNode("div", _hoisted_11$1, [
                      createBaseVNode("span", null, toDisplayString($setup.t("diachronicViews.interviews.dropFileHint")), 1),
                      $setup.draft.text.length > 0 ? (openBlock(), createElementBlock("span", _hoisted_12$1, toDisplayString($setup.t("diachronicViews.interviews.charCount", { count: $setup.draft.text.length })), 1)) : createCommentVNode("", true)
                    ])
                  ], 34)
                ]),
                _: 1
              }),
              createVNode(QCardActions, {
                align: "right",
                class: "q-px-md q-pb-sm icd-actions"
              }, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    "no-caps": "",
                    color: "grey-7",
                    label: $setup.t("synchronicSvg.cancel"),
                    onClick: $setup.close
                  }, null, 8, ["label"]),
                  createVNode(QBtn, {
                    unelevated: "",
                    dense: "",
                    "no-caps": "",
                    type: "submit",
                    color: "primary",
                    icon: "mdi-plus",
                    disable: !$setup.canCreate,
                    label: $setup.t("diachronicViews.interviews.createAction")
                  }, null, 8, ["disable", "label"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["model-value"]);
}
const InterviewCreateDialog = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-e647a1f3"], ["__file", "InterviewCreateDialog.vue"]]);
const INTERVIEW_REORDER_MIME = "upmt/interview-reorder";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarInterviewsList"
  },
  __name: "SidebarInterviewsList",
  props: {
    projectId: {},
    currentInterviewId: { default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const $q = useQuasar();
    const router = useRouter();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const dragSourceId = ref(null);
    const dropTargetId = ref(null);
    const dropPosition = ref("before");
    const openMenuInterviewId = ref(null);
    const metadataDialogOpen = ref(false);
    const metadataInterviewId = ref("");
    const createDialogOpen = ref(false);
    const orderedInterviews = computed(() => {
      void history.undoStack.length;
      void history.redoStack.length;
      if (!props.projectId) return [];
      return store.getInterviewsByProject(props.projectId);
    });
    function hasNote(interview) {
      return Boolean(interview.note?.trim());
    }
    function interviewLink(interview) {
      if (props.currentInterviewId) {
        return {
          name: "interview-detail",
          params: { projectId: props.projectId, interviewId: interview.id }
        };
      }
      return {
        name: "project",
        params: { projectId: props.projectId },
        query: { tab: interview.label }
      };
    }
    function onDragStart(interview, event) {
      const dt = event.dataTransfer;
      if (!dt) return;
      dragSourceId.value = interview.id;
      dt.effectAllowed = "move";
      dt.setData(INTERVIEW_REORDER_MIME, interview.id);
      const ghost = document.createElement("div");
      ghost.textContent = interview.label;
      Object.assign(ghost.style, {
        position: "fixed",
        top: "-1000px",
        left: "-1000px",
        padding: "4px 10px",
        background: "#ffffff",
        color: "#0f172a",
        border: "1px solid #3b82f6",
        borderRadius: "6px",
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.16)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "12.5px",
        fontWeight: "600",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        zIndex: "99999"
      });
      document.body.appendChild(ghost);
      dt.setDragImage(ghost, 12, 14);
      window.requestAnimationFrame(() => {
        ghost.remove();
      });
    }
    function isReorderDrag(event) {
      if (dragSourceId.value) return true;
      const types = event.dataTransfer?.types;
      return Boolean(types && Array.from(types).includes(INTERVIEW_REORDER_MIME));
    }
    function onDragOver(targetId, event) {
      if (!isReorderDrag(event)) return;
      if (dragSourceId.value === targetId) return;
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move";
      }
      const el = event.currentTarget;
      if (el) {
        const rect = el.getBoundingClientRect();
        dropPosition.value = event.clientY < rect.top + rect.height / 2 ? "before" : "after";
      }
      dropTargetId.value = targetId;
    }
    function onDragLeave(targetId) {
      if (dropTargetId.value === targetId) {
        dropTargetId.value = null;
      }
    }
    function reorderInterviews(sourceId, targetId, position) {
      const currentIds = orderedInterviews.value.map((i) => i.id);
      const fromIdx = currentIds.indexOf(sourceId);
      const targetIdx = currentIds.indexOf(targetId);
      if (fromIdx === -1 || targetIdx === -1) return;
      const nextIds = currentIds.filter((id) => id !== sourceId);
      let insertIdx = nextIds.indexOf(targetId);
      if (insertIdx === -1) return;
      if (position === "after") insertIdx += 1;
      nextIds.splice(insertIdx, 0, sourceId);
      if (nextIds.every((id, idx) => id === currentIds[idx])) return;
      const projectIdSet = new Set(currentIds);
      const interviewPiniaStore = store.getRepo().Interview.piniaStore();
      history.beginTransaction("Reorder interviews");
      try {
        interviewPiniaStore.$patch((state) => {
          const oldData = state.data;
          const nextData = {};
          let insertedProjectOrder = false;
          for (const [key, val] of Object.entries(oldData)) {
            if (projectIdSet.has(key)) {
              if (!insertedProjectOrder) {
                for (const orderedId of nextIds) {
                  const rec = oldData[orderedId];
                  if (rec) {
                    nextData[orderedId] = rec;
                  }
                }
                insertedProjectOrder = true;
              }
            } else {
              nextData[key] = val;
            }
          }
          if (!insertedProjectOrder) {
            for (const orderedId of nextIds) {
              const rec = oldData[orderedId];
              if (rec) {
                nextData[orderedId] = rec;
              }
            }
          }
          state.data = nextData;
        });
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) {
          history.rollbackTransaction();
        }
        throw err;
      }
    }
    function onDrop(targetId, event) {
      if (!isReorderDrag(event)) return;
      event.preventDefault();
      const sourceId = dragSourceId.value || event.dataTransfer?.getData(INTERVIEW_REORDER_MIME) || "";
      const position = dropPosition.value;
      dragSourceId.value = null;
      dropTargetId.value = null;
      if (!sourceId || sourceId === targetId) return;
      reorderInterviews(sourceId, targetId, position);
    }
    function onDragEnd() {
      dragSourceId.value = null;
      dropTargetId.value = null;
    }
    function openMetadataDialog(interview) {
      openMenuInterviewId.value = null;
      metadataInterviewId.value = interview.id;
      metadataDialogOpen.value = true;
    }
    function openNoteDialog(interview) {
      openMenuInterviewId.value = null;
      const liveInterview = store.getInterview(interview.id) ?? interview;
      $q.dialog({
        title: t("diachronicViews.interviews.noteDialogTitle"),
        message: t("diachronicViews.interviews.noteDialogPlaceholder"),
        prompt: {
          model: liveInterview.note || "",
          type: "textarea"
        },
        cancel: true
      }).onOk((val) => {
        history.beginTransaction(`Update note on ${liveInterview.label || liveInterview.id}`);
        try {
          store.updateElement(liveInterview, { note: val ?? "" });
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) {
            history.rollbackTransaction();
          }
          throw err;
        }
      });
    }
    function onInterviewCreated(interviewId) {
      void router.push({
        name: "interview-detail",
        params: {
          projectId: props.projectId,
          interviewId
        }
      });
    }
    function confirmDeleteInterview(interview) {
      openMenuInterviewId.value = null;
      const label = interview.label || interview.name || interview.id;
      $q.dialog({
        title: t("diachronicViews.interviews.deleteConfirmTitle"),
        message: t("diachronicViews.interviews.deleteConfirmMessage", { name: label }),
        cancel: true,
        persistent: true
      }).onOk(() => {
        const remaining = orderedInterviews.value.filter((i) => i.id !== interview.id);
        const wasCurrent = props.currentInterviewId === interview.id;
        const deleted = deleteInterviewAtomically(interview.id);
        if (!deleted) return;
        $q.notify({
          type: "info",
          message: t("diachronicViews.interviews.deletedNotification", { name: label })
        });
        if (wasCurrent) {
          const next = remaining[0];
          if (next) {
            void router.replace(`/interviews/${props.projectId}/${next.id}`);
          } else {
            void router.replace(`/interviews/${props.projectId}`);
          }
        }
      });
    }
    const __returned__ = { INTERVIEW_REORDER_MIME, props, $q, router, store, istore, history, t, dragSourceId, dropTargetId, dropPosition, openMenuInterviewId, metadataDialogOpen, metadataInterviewId, createDialogOpen, orderedInterviews, hasNote, interviewLink, onDragStart, isReorderDrag, onDragOver, onDragLeave, reorderInterviews, onDrop, onDragEnd, openMetadataDialog, openNoteDialog, onInterviewCreated, confirmDeleteInterview, InterviewMetadataDialog, InterviewCreateDialog };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$3 = { class: "sidebar-interviews-wrapper" };
const _hoisted_2$2 = ["onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_3$2 = { class: "row items-center no-wrap min-w-0 interview-label-row" };
const _hoisted_4$1 = { class: "ellipsis interview-label-text" };
const _hoisted_5$1 = { class: "interview-note-tooltip" };
const _hoisted_6$1 = { class: "interview-ctx-header row items-center justify-between no-wrap" };
const _hoisted_7$1 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_8$1 = { class: "interview-ctx-title ellipsis" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$3, [
    createVNode(QList, {
      dense: "",
      class: "upmt-interviews"
    }, {
      default: withCtx(() => [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.orderedInterviews, (interview) => {
          return openBlock(), createElementBlock("div", {
            key: interview.id,
            class: normalizeClass(["interview-drag-row", {
              "is-dragging": $setup.dragSourceId === interview.id,
              "is-drop-before": $setup.dropTargetId === interview.id && $setup.dropPosition === "before",
              "is-drop-after": $setup.dropTargetId === interview.id && $setup.dropPosition === "after"
            }]),
            draggable: "true",
            onDragstart: ($event) => $setup.onDragStart(interview, $event),
            onDragover: ($event) => $setup.onDragOver(interview.id, $event),
            onDragleave: ($event) => $setup.onDragLeave(interview.id),
            onDrop: ($event) => $setup.onDrop(interview.id, $event),
            onDragend: $setup.onDragEnd
          }, [
            withDirectives((openBlock(), createBlock(QItem, {
              clickable: "",
              dense: "",
              class: "interview-list-item",
              active: !!$props.currentInterviewId && interview.id === $props.currentInterviewId,
              "active-class": "active-interview-item",
              to: $setup.interviewLink(interview),
              title: interview.note || $setup.t("diachronicViews.common.openInterview")
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, {
                  avatar: "",
                  class: "interview-avatar"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      name: interview.isActive ? "mdi-comment-text-outline" : "mdi-comment-off-outline",
                      size: "xs"
                    }, null, 8, ["name"])
                  ]),
                  _: 2
                }, 1024),
                createVNode(QItemSection, { class: "interview-label-section min-w-0" }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_3$2, [
                      createBaseVNode("span", _hoisted_4$1, toDisplayString(interview.label), 1),
                      $setup.hasNote(interview) ? (openBlock(), createBlock(QBtn, {
                        key: 0,
                        flat: "",
                        dense: "",
                        round: "",
                        size: "xs",
                        icon: "mdi-chat",
                        class: "interview-note-btn",
                        title: $setup.t("diachronicViews.interviews.editNote"),
                        onClick: withModifiers(($event) => $setup.openNoteDialog(interview), ["prevent", "stop"])
                      }, {
                        default: withCtx(() => [
                          createVNode(QTooltip, { class: "bg-blue-grey-2 text-black" }, {
                            default: withCtx(() => [
                              createBaseVNode("pre", _hoisted_5$1, toDisplayString(interview.note), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["title", "onClick"])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 2
                }, 1024),
                createVNode(QItemSection, {
                  side: "",
                  class: "interview-menu-side"
                }, {
                  default: withCtx(() => [
                    createVNode(QBtn, {
                      flat: "",
                      dense: "",
                      round: "",
                      size: "xs",
                      icon: "mdi-dots-vertical",
                      class: normalizeClass(["interview-menu-btn", { "is-menu-open": $setup.openMenuInterviewId === interview.id }]),
                      onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                      }, ["prevent", "stop"]))
                    }, {
                      default: withCtx(() => [
                        createVNode(QMenu, {
                          "model-value": $setup.openMenuInterviewId === interview.id,
                          anchor: "bottom right",
                          self: "top right",
                          "onUpdate:modelValue": (val) => {
                            $setup.openMenuInterviewId = val ? interview.id : null;
                          }
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("div", {
                              class: "interview-ctx-menu",
                              onClick: _cache[1] || (_cache[1] = withModifiers(() => {
                              }, ["stop"]))
                            }, [
                              createBaseVNode("div", _hoisted_6$1, [
                                createBaseVNode("div", _hoisted_7$1, [
                                  createVNode(QIcon, {
                                    name: "mdi-comment-text-outline",
                                    size: "15px",
                                    class: "q-mr-xs text-primary"
                                  }),
                                  createBaseVNode("span", _hoisted_8$1, toDisplayString(interview.label), 1)
                                ]),
                                createVNode(QBtn, {
                                  flat: "",
                                  dense: "",
                                  round: "",
                                  size: "xs",
                                  icon: "mdi-close",
                                  onClick: _cache[0] || (_cache[0] = ($event) => $setup.openMenuInterviewId = null)
                                })
                              ]),
                              createVNode(QList, {
                                dense: "",
                                class: "interview-ctx-list"
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItem, {
                                    clickable: "",
                                    onClick: ($event) => $setup.openMetadataDialog(interview)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, {
                                        avatar: "",
                                        class: "interview-ctx-avatar"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(QIcon, {
                                            name: "mdi-card-account-details-outline",
                                            size: "16px",
                                            color: "primary"
                                          })
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.editMetadata")), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"]),
                                  createVNode(QItem, {
                                    clickable: "",
                                    onClick: ($event) => $setup.openNoteDialog(interview)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, {
                                        avatar: "",
                                        class: "interview-ctx-avatar"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(QIcon, {
                                            name: $setup.hasNote(interview) ? "mdi-chat" : "mdi-chat-outline",
                                            size: "16px"
                                          }, null, 8, ["name"])
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString($setup.hasNote(interview) ? $setup.t("diachronicViews.interviews.editNote") : $setup.t("diachronicViews.interviews.addNote")), 1)
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    _: 2
                                  }, 1032, ["onClick"]),
                                  createVNode(QSeparator, { class: "q-my-xs" }),
                                  createVNode(QItem, {
                                    clickable: "",
                                    class: "text-negative",
                                    onClick: ($event) => $setup.confirmDeleteInterview(interview)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QItemSection, {
                                        avatar: "",
                                        class: "interview-ctx-avatar"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(QIcon, {
                                            name: "mdi-delete-outline",
                                            size: "16px",
                                            color: "negative"
                                          })
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(QItemSection, null, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.deleteInterview")), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]),
                                _: 2
                              }, 1024)
                            ])
                          ]),
                          _: 2
                        }, 1032, ["model-value", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1032, ["class"])
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 2
            }, 1032, ["active", "to", "title"])), [
              [Ripple]
            ])
          ], 42, _hoisted_2$2);
        }), 128))
      ]),
      _: 1
    }),
    withDirectives((openBlock(), createBlock(QItem, {
      clickable: "",
      dense: "",
      class: "add-interview-item",
      onClick: _cache[3] || (_cache[3] = ($event) => $setup.createDialogOpen = true)
    }, {
      default: withCtx(() => [
        createVNode(QItemSection, {
          avatar: "",
          class: "interview-avatar"
        }, {
          default: withCtx(() => [
            createVNode(QIcon, {
              name: "mdi-plus",
              size: "xs",
              color: "primary"
            })
          ]),
          _: 1
        }),
        createVNode(QItemSection, { class: "add-interview-label" }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.addInterview")), 1)
          ]),
          _: 1
        })
      ]),
      _: 1
    })), [
      [Ripple]
    ]),
    createVNode($setup["InterviewMetadataDialog"], {
      modelValue: $setup.metadataDialogOpen,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.metadataDialogOpen = $event),
      "project-id": $props.projectId,
      "interview-id": $setup.metadataInterviewId
    }, null, 8, ["modelValue", "project-id", "interview-id"]),
    createVNode($setup["InterviewCreateDialog"], {
      modelValue: $setup.createDialogOpen,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.createDialogOpen = $event),
      "project-id": $props.projectId,
      onCreated: $setup.onInterviewCreated
    }, null, 8, ["modelValue", "project-id"])
  ]);
}
const SidebarInterviewsList = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-0d2e8c70"], ["__file", "SidebarInterviewsList.vue"]]);
const focusedSscId = ref(null);
const focusRequest = ref(null);
let nextSeq = 1;
function useSynchronicCategoryFocus() {
  function requestFocusSynchronicCategory(payload) {
    focusedSscId.value = payload.sscId || null;
    focusRequest.value = {
      ...payload,
      seq: nextSeq++
    };
  }
  function setFocusedSscId(sscId) {
    focusedSscId.value = sscId;
  }
  function clearFocusedSynchronicCategory() {
    focusedSscId.value = null;
  }
  return {
    focusedSscId,
    focusRequest,
    requestFocusSynchronicCategory,
    setFocusedSscId,
    clearFocusedSynchronicCategory
  };
}
function computeGenericSynchronicDeletionImpact(rootCategory, genericGraphs) {
  const store = useProjectStore();
  const repo = store.getRepo();
  const genericNames = /* @__PURE__ */ new Set();
  const sscIdSet = /* @__PURE__ */ new Set();
  function visitGeneric(cat) {
    if (!cat?.name || genericNames.has(cat.name)) return;
    genericNames.add(cat.name);
    for (const ssc of cat.instances ?? []) {
      if (ssc?.id) sscIdSet.add(ssc.id);
    }
    for (const child of cat.children ?? []) {
      visitGeneric(child);
    }
  }
  visitGeneric(rootCategory);
  const allSscs = repo.SpecificSynchronicCategory.get();
  let addedNested = true;
  while (addedNested) {
    addedNested = false;
    for (const ssc of allSscs) {
      if (ssc.parentId && sscIdSet.has(ssc.parentId) && !sscIdSet.has(ssc.id)) {
        sscIdSet.add(ssc.id);
        if (ssc.name) genericNames.add(ssc.name);
        addedNested = true;
      }
    }
  }
  const momentIdSet = /* @__PURE__ */ new Set();
  const detachedModelIdSet = /* @__PURE__ */ new Set();
  const allSsms = repo.SpecificSynchronicModel.get();
  const ssmById = new Map(
    allSsms.map((ssm) => [ssm.id, ssm])
  );
  for (const sscId of sscIdSet) {
    const info = genericGraphs.instanceIdToContainerInfo[sscId];
    if (info?.momentId) {
      momentIdSet.add(info.momentId);
    }
    if (info?.detachedModelId) {
      detachedModelIdSet.add(info.detachedModelId);
    }
    if (!info) {
      const ssc = allSscs.find((c) => c.id === sscId);
      const ssm = ssc?.specificsynchronicmodelId ? ssmById.get(ssc.specificsynchronicmodelId) : void 0;
      if (ssm?.momentId) momentIdSet.add(ssm.momentId);
      if (ssm?.detachedModelId) detachedModelIdSet.add(ssm.detachedModelId);
    }
  }
  const justificationIdSet = /* @__PURE__ */ new Set();
  for (const j of repo.Justification.get()) {
    if (j.parentId && sscIdSet.has(j.parentId)) {
      justificationIdSet.add(j.id);
    }
  }
  const descriptemIdSet = /* @__PURE__ */ new Set();
  for (const d of repo.Descriptem.get()) {
    if (d.justificationId && justificationIdSet.has(d.justificationId)) {
      descriptemIdSet.add(d.id);
    }
  }
  return {
    genericCategoryNames: Array.from(genericNames),
    specificCategoryIds: Array.from(sscIdSet),
    momentIds: Array.from(momentIdSet),
    detachedModelIds: Array.from(detachedModelIdSet),
    justificationIds: Array.from(justificationIdSet),
    descriptemIds: Array.from(descriptemIdSet)
  };
}
function deleteGenericSynchronicSubtreeAtomically(impact, rootLabel) {
  if (!impact.specificCategoryIds.length) return false;
  const store = useProjectStore();
  const istore = useInterfaceStore();
  const history = useHistory();
  const repo = store.getRepo();
  const { focusedSscId: focusedSscId2, clearFocusedSynchronicCategory } = useSynchronicCategoryFocus();
  const deletedIdSet = new Set(impact.specificCategoryIds);
  const survivingParentIds = /* @__PURE__ */ new Set();
  for (const id of impact.specificCategoryIds) {
    const ssc = repo.SpecificSynchronicCategory.find(id);
    if (ssc?.parentId && !deletedIdSet.has(ssc.parentId)) {
      survivingParentIds.add(ssc.parentId);
    }
  }
  history.beginTransaction(`Delete generic synchronic subtree "${rootLabel}"`);
  try {
    for (const id of impact.descriptemIds) {
      repo.Descriptem.where("id", id).delete();
    }
    for (const id of impact.justificationIds) {
      repo.Justification.where("id", id).delete();
    }
    for (const id of impact.specificCategoryIds) {
      repo.SpecificSynchronicCategory.where("id", id).delete();
    }
    for (const parentId of survivingParentIds) {
      const remaining = repo.SpecificSynchronicCategory.where("parentId", parentId).get();
      if (remaining.length > 0) continue;
      const parent = repo.SpecificSynchronicCategory.find(parentId);
      if (parent && (parent.abstractionType || parent.criterion)) {
        repo.SpecificSynchronicCategory.where("id", parentId).update({
          abstractionType: "",
          criterion: ""
        });
      }
    }
    history.commitTransaction();
    istore.setModified(true);
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction();
    }
    throw err;
  }
  if (focusedSscId2.value && impact.specificCategoryIds.includes(focusedSscId2.value)) {
    clearFocusedSynchronicCategory();
  }
  if (istore.highlightedDescriptemId && impact.descriptemIds.includes(istore.highlightedDescriptemId)) {
    istore.highlightedDescriptemId = "";
  }
  return true;
}
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarSynchronicCategory"
  },
  __name: "SidebarSynchronicCategory",
  props: {
    projectId: {},
    genericcategory: {},
    genericGraphs: {},
    currentInterviewId: { default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const $q = useQuasar();
    const router = useRouter();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const { t } = useDiachronicI18n();
    const {
      renameOrMergeInstances,
      unifyCategoryColor
    } = useSynchronicMutations();
    const { requestFocusSynchronicCategory } = useSynchronicCategoryFocus();
    const menuOpen = ref(false);
    const currentMenuOpen = ref(false);
    const allMenuOpen = ref(false);
    const displayName = computed(() => stripContextFromName(props.genericcategory.name));
    const isAggregation = computed(() => props.genericcategory.abstractionType === "aggregation");
    const isSpecialization = computed(() => props.genericcategory.abstractionType === "specialization");
    const moments = computed(() => {
      const momentIds = props.genericcategory.instances.map((ssc) => props.genericGraphs.instanceIdToContainerInfo[ssc.id]?.momentId).filter((id) => Boolean(id));
      return store.getMoments(momentIds);
    });
    const detachedModelInfos = computed(
      () => props.genericcategory.instances.map((ssc) => props.genericGraphs.instanceIdToContainerInfo[ssc.id]).filter((info) => Boolean(info?.detachedModelId))
    );
    const currentInterviewOccurrences = computed(() => {
      if (!props.currentInterviewId) return [];
      const momentById = new Map(moments.value.map((m) => [m.id, m]));
      const out = [];
      for (const ssc of props.genericcategory.instances) {
        const info = props.genericGraphs.instanceIdToContainerInfo[ssc.id];
        if (!info?.momentId) continue;
        const moment = momentById.get(info.momentId);
        if (!moment || moment.interviewId !== props.currentInterviewId) continue;
        out.push({
          sscId: ssc.id,
          momentId: moment.id,
          momentName: moment.name,
          momentColor: moment.color || "",
          modelId: info.specificSynchronicModelId || moment.specificsynchronicmodel?.id || ""
        });
      }
      return out;
    });
    const interviewCounts = computed(() => {
      if (!allMenuOpen.value) return [];
      const repo = store.getRepo();
      const labelById = new Map(
        repo.Interview.get().map((i) => [i.id, i.label])
      );
      const counts = /* @__PURE__ */ new Map();
      for (const m of moments.value) {
        if (!m.interviewId) continue;
        counts.set(m.interviewId, (counts.get(m.interviewId) ?? 0) + 1);
      }
      return Array.from(counts.entries()).map(([interviewId, count]) => ({
        interviewId,
        label: labelById.get(interviewId) ?? interviewId,
        count
      }));
    });
    const detachedModelEntries = computed(() => {
      if (!detachedModelInfos.value.length) return [];
      const repo = store.getRepo();
      const modelIds = detachedModelInfos.value.map((info) => info.specificSynchronicModelId);
      const models = repo.SpecificSynchronicModel.find(modelIds);
      const nameById = new Map(models.map((m) => [m.id, m.name]));
      const counts = /* @__PURE__ */ new Map();
      for (const id of modelIds) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
      return Array.from(counts.entries()).map(([modelId, count]) => ({
        modelId,
        name: nameById.get(modelId) ?? modelId,
        count
      }));
    });
    const associatedDescriptems = computed(() => {
      if (!menuOpen.value) return [];
      const repo = store.getRepo();
      const interviewLabelById = new Map(
        repo.Interview.get().map((i) => [i.id, i.label])
      );
      const seenIds = /* @__PURE__ */ new Set();
      const entries = [];
      for (const ssc of props.genericcategory.instances) {
        const fullSsc = store.getSpecificSynchronicCategory(ssc.id);
        const descriptems = fullSsc?.justification?.descriptems ?? [];
        const containerInfo = props.genericGraphs.instanceIdToContainerInfo[ssc.id];
        for (const d of descriptems) {
          if (!d?.id || seenIds.has(d.id)) continue;
          seenIds.add(d.id);
          const hydrated = store.getDescriptem(d.id);
          const text = (hydrated?.text || d.text || "").trim();
          if (!text) continue;
          entries.push({
            id: d.id,
            text,
            interviewId: d.interviewId || "",
            interviewLabel: interviewLabelById.get(d.interviewId) ?? "",
            sscId: ssc.id,
            modelId: containerInfo?.specificSynchronicModelId ?? "",
            momentId: containerInfo?.momentId ?? ""
          });
        }
      }
      return entries;
    });
    const categoryColor = computed({
      get() {
        return props.genericcategory.color ?? "";
      },
      set(color) {
        const ids = props.genericcategory.instances.map((ssc) => ssc.id);
        unifyCategoryColor(ids, displayName.value, color);
      }
    });
    const currentInterviewMomentsLabel = computed(() => {
      const count = currentInterviewOccurrences.value.length;
      return count ? t("diachronicViews.synchronicModel.presentInCurrent", { count }) : t("diachronicViews.synchronicModel.notPresentInCurrent");
    });
    const momentsLabel = computed(() => {
      const count = moments.value.length;
      const detached = detachedModelInfos.value.length;
      if (count && detached) {
        return t("diachronicViews.synchronicModel.presentInAllAndDetached", { count, detached });
      }
      if (count) {
        return t("diachronicViews.synchronicModel.presentInAll", { count });
      }
      if (detached) {
        return t("diachronicViews.synchronicModel.presentInAllAndDetached", { count: 0, detached });
      }
      return t("diachronicViews.synchronicModel.notPresentInAny");
    });
    function focusOccurrence(occ) {
      currentMenuOpen.value = false;
      requestFocusSynchronicCategory({
        sscId: occ.sscId,
        modelId: occ.modelId,
        momentId: occ.momentId
      });
    }
    function interviewRoute(interviewId) {
      return {
        name: "interview-detail",
        params: {
          projectId: props.projectId,
          interviewId
        }
      };
    }
    function switchInterview(interviewId) {
      allMenuOpen.value = false;
      if (!props.projectId || !interviewId) return;
      void router.push(interviewRoute(interviewId));
    }
    function openDetachedModel(modelId) {
      allMenuOpen.value = false;
      if (modelId) {
        istore.setEditedSpecificSynchronicModelId(modelId);
      }
    }
    function onClickDescriptem(desc) {
      menuOpen.value = false;
      if (desc.interviewId && desc.interviewId !== props.currentInterviewId) {
        void router.push(interviewRoute(desc.interviewId));
      } else if (desc.sscId && desc.modelId && desc.momentId) {
        requestFocusSynchronicCategory({
          sscId: desc.sscId,
          modelId: desc.modelId,
          momentId: desc.momentId
        });
      }
      if (desc.id) {
        istore.highlightedDescriptemId = desc.id;
      }
    }
    function openRenameDialog() {
      menuOpen.value = false;
      const instanceIds = props.genericcategory.instances.map((ssc) => ssc.id);
      const currentName = props.genericcategory.name;
      $q.dialog({
        title: t("diachronicViews.synchronicModel.renameDialogTitle"),
        message: t("diachronicViews.synchronicModel.renameDialogMessage", {
          name: currentName,
          count: instanceIds.length
        }),
        prompt: {
          model: currentName,
          type: "text"
        },
        cancel: true,
        persistent: true
      }).onOk((nextName) => {
        const trimmed = (nextName ?? "").trim();
        if (!trimmed || trimmed === currentName) return;
        const ok = renameOrMergeInstances(instanceIds, currentName, trimmed);
        if (ok) {
          $q.notify({
            type: "info",
            message: t("diachronicViews.synchronicModel.renamedNotification", {
              count: instanceIds.length,
              name: trimmed
            })
          });
        }
      });
    }
    function confirmDeleteCategory() {
      menuOpen.value = false;
      const impact = computeGenericSynchronicDeletionImpact(
        props.genericcategory,
        props.genericGraphs
      );
      const label = displayName.value;
      const message = impact.detachedModelIds.length > 0 ? t("diachronicViews.synchronicModel.deleteConfirmMessageWithDetached", {
        name: label,
        genericCount: impact.genericCategoryNames.length,
        specificCount: impact.specificCategoryIds.length,
        momentCount: impact.momentIds.length,
        detachedCount: impact.detachedModelIds.length,
        descriptemCount: impact.descriptemIds.length
      }) : t("diachronicViews.synchronicModel.deleteConfirmMessage", {
        name: label,
        genericCount: impact.genericCategoryNames.length,
        specificCount: impact.specificCategoryIds.length,
        momentCount: impact.momentIds.length,
        descriptemCount: impact.descriptemIds.length
      });
      $q.dialog({
        title: t("diachronicViews.synchronicModel.deleteConfirmTitle"),
        message,
        cancel: true,
        persistent: true
      }).onOk(() => {
        const ok = deleteGenericSynchronicSubtreeAtomically(impact, label);
        if (ok) {
          $q.notify({
            type: "info",
            message: t("diachronicViews.synchronicModel.deletedNotification", {
              name: label,
              count: impact.specificCategoryIds.length
            })
          });
        }
      });
    }
    const __returned__ = { props, $q, router, store, istore, t, renameOrMergeInstances, unifyCategoryColor, requestFocusSynchronicCategory, menuOpen, currentMenuOpen, allMenuOpen, displayName, isAggregation, isSpecialization, moments, detachedModelInfos, currentInterviewOccurrences, interviewCounts, detachedModelEntries, associatedDescriptems, categoryColor, currentInterviewMomentsLabel, momentsLabel, focusOccurrence, interviewRoute, switchInterview, openDetachedModel, onClickDescriptem, openRenameDialog, confirmDeleteCategory, CustomExpansionItem, DragElement, SynchronicColorPicker };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["data-genericcategory"];
const _hoisted_2$1 = { class: "genericsynchroniccategory-label" };
const _hoisted_3$1 = { class: "gsc-name-text" };
const _hoisted_4 = { class: "gsc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_5 = { class: "gsc-ctx-title ellipsis" };
const _hoisted_6 = { class: "gsc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_7 = { class: "gsc-ctx-title ellipsis" };
const _hoisted_8 = { class: "gsc-ctx-header row items-center justify-between no-wrap" };
const _hoisted_9 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_10 = { class: "gsc-ctx-title ellipsis" };
const _hoisted_11 = { class: "gsc-descriptems-header" };
const _hoisted_12 = { class: "gsc-descriptems-list" };
const _hoisted_13 = {
  key: 0,
  class: "gsc-descriptem-empty"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "gsc-descriptem-text" };
const _hoisted_16 = {
  key: 0,
  class: "gsc-descriptem-interview"
};
const _hoisted_17 = { class: "on-name-hover" };
const _hoisted_18 = { class: "genericsynchroniccategory-children" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SidebarSynchronicCategory = resolveComponent("SidebarSynchronicCategory", true);
  return $props.genericcategory ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "genericsynchroniccategory-container row",
    "data-genericcategory": $props.genericcategory.name
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericsynchroniccategory-body",
      "expand-icon-class": { invisible: $props.genericcategory.children?.length === 0 }
    }, {
      header: withCtx(() => [
        createVNode($setup["DragElement"], {
          class: normalizeClass(["genericsynchroniccategory-name", { "has-error": $props.genericcategory.errors?.length }]),
          style: normalizeStyle({ backgroundColor: $props.genericcategory.color || "transparent" }),
          type: "genericsynchroniccategory",
          data: $props.genericcategory.name
        }, {
          default: withCtx(() => [
            createVNode(QIcon, {
              class: "genericsynchroniccategory-handle",
              size: "xs",
              name: "mdi-alpha-s-box"
            }),
            $setup.isSpecialization ? (openBlock(), createBlock(QIcon, {
              key: 0,
              size: "xs",
              name: "mdi-triangle-outline"
            })) : createCommentVNode("", true),
            $setup.isAggregation ? (openBlock(), createBlock(QIcon, {
              key: 1,
              size: "xs",
              name: "mdi-cards-diamond-outline"
            })) : createCommentVNode("", true),
            $props.genericcategory.errors?.length ? (openBlock(), createBlock(QTooltip, {
              key: 2,
              class: "bg-red-5",
              anchor: "top right",
              self: "top left"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList($props.genericcategory.errors, (error, key) => {
                  return openBlock(), createElementBlock("div", { key }, toDisplayString(error), 1);
                }), 128))
              ]),
              _: 1
            })) : createCommentVNode("", true),
            createBaseVNode("span", _hoisted_2$1, [
              createBaseVNode("span", _hoisted_3$1, toDisplayString($setup.displayName), 1),
              createVNode(QBtn, {
                title: $setup.currentInterviewMomentsLabel,
                size: "xs",
                round: "",
                dense: "",
                class: "gsc-count-pill",
                onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                }, ["stop"]))
              }, {
                default: withCtx(() => [
                  createVNode(QMenu, {
                    modelValue: $setup.currentMenuOpen,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.currentMenuOpen = $event),
                    class: "gsc-pill-menu",
                    anchor: "bottom left",
                    self: "top left"
                  }, {
                    default: withCtx(() => [
                      createBaseVNode("div", {
                        class: "gsc-ctx-menu",
                        onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        createBaseVNode("div", _hoisted_4, [
                          createBaseVNode("span", _hoisted_5, toDisplayString($setup.t("diachronicViews.synchronicModel.currentInterviewMomentsTitle")), 1)
                        ]),
                        createVNode(QList, {
                          dense: "",
                          class: "gsc-ctx-list"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.currentInterviewOccurrences, (occ) => {
                              return withDirectives((openBlock(), createBlock(QItem, {
                                key: occ.sscId,
                                clickable: "",
                                onClick: ($event) => $setup.focusOccurrence(occ)
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    avatar: "",
                                    class: "gsc-ctx-avatar"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QIcon, {
                                        name: "mdi-alpha-d-box-outline",
                                        size: "15px",
                                        style: normalizeStyle({
                                          backgroundColor: occ.momentColor || "transparent",
                                          borderRadius: "3px"
                                        })
                                      }, null, 8, ["style"])
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(QItemSection, { class: "ellipsis" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(occ.momentName), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])), [
                                [ClosePopup]
                              ]);
                            }), 128)),
                            $setup.currentInterviewOccurrences.length === 0 ? (openBlock(), createBlock(QItem, {
                              key: 0,
                              class: "text-grey-6 text-caption"
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicModel.noMoments")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createTextVNode(" " + toDisplayString($setup.currentInterviewOccurrences.length), 1)
                ]),
                _: 1
              }, 8, ["title"]),
              _cache[11] || (_cache[11] = createBaseVNode("span", { class: "gsc-pill-sep" }, "/", -1)),
              createVNode(QBtn, {
                title: $setup.momentsLabel,
                size: "xs",
                round: "",
                dense: "",
                class: "gsc-count-pill",
                onClick: _cache[5] || (_cache[5] = withModifiers(() => {
                }, ["stop"]))
              }, {
                default: withCtx(() => [
                  createVNode(QMenu, {
                    modelValue: $setup.allMenuOpen,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.allMenuOpen = $event),
                    class: "gsc-pill-menu",
                    anchor: "bottom left",
                    self: "top left"
                  }, {
                    default: withCtx(() => [
                      createBaseVNode("div", {
                        class: "gsc-ctx-menu",
                        onClick: _cache[3] || (_cache[3] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        createBaseVNode("div", _hoisted_6, [
                          createBaseVNode("span", _hoisted_7, toDisplayString($setup.t("diachronicViews.synchronicModel.allOccurrencesTitle")), 1)
                        ]),
                        createVNode(QList, {
                          dense: "",
                          class: "gsc-ctx-list"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.interviewCounts, (entry) => {
                              return withDirectives((openBlock(), createBlock(QItem, {
                                key: entry.interviewId,
                                clickable: "",
                                active: entry.interviewId === $props.currentInterviewId,
                                to: $setup.interviewRoute(entry.interviewId),
                                onClick: ($event) => $setup.switchInterview(entry.interviewId)
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    avatar: "",
                                    class: "gsc-ctx-avatar"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QIcon, {
                                        name: "mdi-comment-text-outline",
                                        size: "15px",
                                        color: "primary"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QItemSection, { class: "ellipsis" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(entry.label), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(QItemSection, {
                                    side: "",
                                    class: "gsc-count-side"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(entry.count), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["active", "to", "onClick"])), [
                                [ClosePopup]
                              ]);
                            }), 128)),
                            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.detachedModelEntries, (dm) => {
                              return withDirectives((openBlock(), createBlock(QItem, {
                                key: dm.modelId,
                                clickable: "",
                                onClick: ($event) => $setup.openDetachedModel(dm.modelId)
                              }, {
                                default: withCtx(() => [
                                  createVNode(QItemSection, {
                                    avatar: "",
                                    class: "gsc-ctx-avatar"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(QIcon, {
                                        name: "mdi-cube-outline",
                                        size: "15px",
                                        color: "teal-7"
                                      })
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(QItemSection, { class: "ellipsis" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(dm.name), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(QItemSection, {
                                    side: "",
                                    class: "gsc-count-side"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(dm.count), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])), [
                                [ClosePopup]
                              ]);
                            }), 128)),
                            $setup.interviewCounts.length === 0 && $setup.detachedModelEntries.length === 0 ? (openBlock(), createBlock(QItem, {
                              key: 0,
                              class: "text-grey-6 text-caption"
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicModel.noMoments")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createTextVNode(" " + toDisplayString($setup.moments.length + $setup.detachedModelInfos.length), 1)
                ]),
                _: 1
              }, 8, ["title"])
            ]),
            createVNode(QSpace),
            createVNode(QBtn, {
              flat: "",
              dense: "",
              round: "",
              size: "xs",
              icon: "mdi-dots-vertical",
              class: normalizeClass(["gsc-menu-btn", { "is-menu-open": $setup.menuOpen }]),
              onClick: _cache[9] || (_cache[9] = withModifiers(() => {
              }, ["stop"]))
            }, {
              default: withCtx(() => [
                createVNode(QMenu, {
                  modelValue: $setup.menuOpen,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.menuOpen = $event),
                  anchor: "bottom right",
                  self: "top right"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: "gsc-ctx-menu gsc-ctx-menu-wide",
                      onClick: _cache[7] || (_cache[7] = withModifiers(() => {
                      }, ["stop"]))
                    }, [
                      createBaseVNode("div", _hoisted_8, [
                        createBaseVNode("div", _hoisted_9, [
                          createVNode(QIcon, {
                            name: "mdi-alpha-s-box",
                            size: "15px",
                            class: "q-mr-xs text-primary"
                          }),
                          createBaseVNode("span", _hoisted_10, toDisplayString($setup.displayName), 1)
                        ]),
                        createVNode(QBtn, {
                          flat: "",
                          dense: "",
                          round: "",
                          size: "xs",
                          icon: "mdi-close",
                          onClick: _cache[6] || (_cache[6] = ($event) => $setup.menuOpen = false)
                        })
                      ]),
                      createVNode(QList, {
                        dense: "",
                        class: "gsc-ctx-list"
                      }, {
                        default: withCtx(() => [
                          createVNode(QItem, {
                            clickable: "",
                            onClick: $setup.openRenameDialog
                          }, {
                            default: withCtx(() => [
                              createVNode(QItemSection, {
                                avatar: "",
                                class: "gsc-ctx-avatar"
                              }, {
                                default: withCtx(() => [
                                  createVNode(QIcon, {
                                    name: "mdi-pencil-outline",
                                    size: "16px",
                                    color: "primary"
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QItemSection, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicModel.renameCategory")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(QItem, {
                            clickable: "",
                            class: "text-negative",
                            onClick: $setup.confirmDeleteCategory
                          }, {
                            default: withCtx(() => [
                              createVNode(QItemSection, {
                                avatar: "",
                                class: "gsc-ctx-avatar"
                              }, {
                                default: withCtx(() => [
                                  createVNode(QIcon, {
                                    name: "mdi-delete-outline",
                                    size: "16px",
                                    color: "negative"
                                  })
                                ]),
                                _: 1
                              }),
                              createVNode(QItemSection, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicModel.deleteCategory")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(QSeparator),
                      createBaseVNode("div", _hoisted_11, toDisplayString($setup.t("diachronicViews.synchronicModel.descriptemsSectionTitle", {
                        count: $setup.associatedDescriptems.length
                      })), 1),
                      createBaseVNode("div", _hoisted_12, [
                        $setup.associatedDescriptems.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_13, toDisplayString($setup.t("diachronicViews.synchronicModel.noDescriptems")), 1)) : createCommentVNode("", true),
                        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.associatedDescriptems, (desc) => {
                          return openBlock(), createElementBlock("div", {
                            key: desc.id,
                            class: "gsc-descriptem-row",
                            onClick: ($event) => $setup.onClickDescriptem(desc)
                          }, [
                            createVNode(QIcon, {
                              name: "mdi-format-quote-open",
                              size: "12px",
                              color: "grey-6",
                              class: "gsc-descriptem-icon"
                            }),
                            createBaseVNode("span", _hoisted_15, toDisplayString(desc.text), 1),
                            desc.interviewLabel ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(desc.interviewLabel), 1)) : createCommentVNode("", true)
                          ], 8, _hoisted_14);
                        }), 128))
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["class"]),
            createBaseVNode("span", _hoisted_17, [
              createVNode($setup["SynchronicColorPicker"], {
                modelValue: $setup.categoryColor,
                "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.categoryColor = $event),
                mode: "button"
              }, null, 8, ["modelValue"])
            ])
          ]),
          _: 1
        }, 8, ["class", "style", "data"])
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_18, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($props.genericcategory.children, (cat) => {
            return openBlock(), createBlock(_component_SidebarSynchronicCategory, {
              key: cat.name,
              "project-id": $props.projectId,
              "generic-graphs": $props.genericGraphs,
              genericcategory: cat,
              "current-interview-id": $props.currentInterviewId ?? ""
            }, null, 8, ["project-id", "generic-graphs", "genericcategory", "current-interview-id"]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["expand-icon-class"])
  ], 8, _hoisted_1$2)) : createCommentVNode("", true);
}
const SidebarSynchronicCategory = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-1d687c72"], ["__file", "SidebarSynchronicCategory.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SidebarSynchronicModel"
  },
  __name: "SidebarSynchronicModel",
  props: {
    projectId: {},
    genericGraphs: {},
    currentInterviewId: { default: "" },
    title: { default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const { t } = useDiachronicI18n();
    const __returned__ = { t, SidebarSynchronicCategory };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["data-project"];
const _hoisted_2 = { class: "text-bold" };
const _hoisted_3 = { class: "genericcategories-list" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "genericcategories-container",
    key: $props.projectId,
    "data-project": $props.projectId
  }, [
    createBaseVNode("div", _hoisted_2, [
      createTextVNode(toDisplayString($props.title) + " ", 1),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        size: "xs",
        icon: "info",
        "no-caps": ""
      }, {
        default: withCtx(() => [
          createVNode(QTooltip, null, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicModel.infoTooltip")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    createBaseVNode("div", _hoisted_3, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($props.genericGraphs.categories, (category) => {
        return openBlock(), createBlock($setup["SidebarSynchronicCategory"], {
          key: category.name,
          "project-id": $props.projectId,
          "generic-graphs": $props.genericGraphs,
          genericcategory: category,
          "current-interview-id": $props.currentInterviewId ?? ""
        }, null, 8, ["project-id", "generic-graphs", "genericcategory", "current-interview-id"]);
      }), 128))
    ])
  ], 8, _hoisted_1$1);
}
const SidebarSynchronicModel = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-00766b85"], ["__file", "SidebarSynchronicModel.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "DiachronicViewLayout"
  },
  __name: "DiachronicViewLayout",
  props: {
    projectId: {},
    currentInterviewId: { default: "" },
    diachronicOnly: { type: Boolean, default: false }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const { t } = useDiachronicI18n();
    const store = useProjectStore();
    const splitterModel = ref(18);
    const activeInterviewId = computed(() => props.currentInterviewId || "");
    const projectIdRef = computed(() => props.projectId);
    const project = computed(() => store.getProject(props.projectId));
    const genericGraphs = computed(() => store.getGenericSynchronicGraphs(props.projectId));
    provideSharedGenericGraphs(projectIdRef, genericGraphs);
    function onSidebarDragStart(event) {
      const dt = event.dataTransfer;
      if (!dt) return;
      const types = Array.from(dt.types ?? []);
      const isGsc = types.includes("upmt/genericsynchroniccategory");
      const isGdc = types.includes("upmt/genericdiachroniccategory");
      if (!isGsc && !isGdc) return;
      const targetEl = event.target instanceof HTMLElement ? event.target : null;
      let label = "";
      if (isGsc) {
        const rawName = dt.getData("upmt/genericsynchroniccategory") || targetEl?.closest("[data-genericcategory]")?.getAttribute("data-genericcategory") || targetEl?.closest("[data-genericsynchroniccategory]")?.getAttribute("data-genericsynchroniccategory") || "";
        label = stripContextFromName(rawName.trim());
      } else if (isGdc) {
        const gdcId = dt.getData("upmt/genericdiachroniccategory") || targetEl?.closest("[data-genericdiachroniccategory]")?.getAttribute("data-genericdiachroniccategory") || "";
        const gdc = gdcId ? store.getGenericDiachronicCategory(gdcId) : null;
        label = (gdc?.name ?? "").trim();
      }
      if (!label) return;
      const ghost = document.createElement("div");
      ghost.textContent = label;
      Object.assign(ghost.style, {
        position: "fixed",
        top: "-1000px",
        left: "-1000px",
        padding: "4px 10px",
        background: "#ffffff",
        color: "#0f172a",
        border: "1px solid #3b82f6",
        borderRadius: "6px",
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.16)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "12.5px",
        fontWeight: "600",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        zIndex: "99999"
      });
      document.body.appendChild(ghost);
      dt.setDragImage(ghost, 12, 14);
      window.requestAnimationFrame(() => {
        ghost.remove();
      });
    }
    const __returned__ = { props, t, store, splitterModel, activeInterviewId, projectIdRef, project, genericGraphs, onSidebarDragStart, DetachedModelsRepresentation, SidebarDiachronicModel, SidebarInterviewsList, SidebarSynchronicModel };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "sidebar-section-title text-bold" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.project ? (openBlock(), createBlock(QSplitter, {
    key: 0,
    modelValue: $setup.splitterModel,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.splitterModel = $event),
    "before-class": "print-removed diachronic-sidebar-pane",
    "after-class": "diachronic-main-pane",
    class: "diachronic-view-layout",
    limits: [12, 45]
  }, {
    before: withCtx(() => [
      createBaseVNode("div", {
        class: "sidebar-scroll-content",
        onDragstart: $setup.onSidebarDragStart
      }, [
        !$props.diachronicOnly ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("div", _hoisted_1, toDisplayString($setup.t("diachronicViews.common.interviewsTitle")), 1),
          createVNode($setup["SidebarInterviewsList"], {
            "project-id": $props.projectId,
            "current-interview-id": $setup.activeInterviewId
          }, null, 8, ["project-id", "current-interview-id"]),
          createVNode(QSeparator, { class: "q-my-xs" })
        ], 64)) : createCommentVNode("", true),
        createVNode($setup["SidebarDiachronicModel"], {
          title: $setup.t("diachronicViews.common.genericDiachronicTitle"),
          class: "generic-diachronic-categories",
          "project-id": $props.projectId,
          "current-interview-id": $setup.activeInterviewId,
          mode: $setup.activeInterviewId ? "interview" : "global"
        }, null, 8, ["title", "project-id", "current-interview-id", "mode"]),
        !$props.diachronicOnly ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createVNode(QSeparator, { class: "q-my-xs" }),
          createVNode($setup["DetachedModelsRepresentation"], {
            title: $setup.t("diachronicViews.common.detachedModelsTitle"),
            class: "upmt-detached-models",
            "project-id": $props.projectId,
            "generic-graphs": $setup.genericGraphs,
            "current-interview-id": $setup.activeInterviewId
          }, null, 8, ["title", "project-id", "generic-graphs", "current-interview-id"]),
          createVNode(QSeparator, { class: "q-my-xs" }),
          createVNode($setup["SidebarSynchronicModel"], {
            title: $setup.t("diachronicViews.common.mergedSynchronicTitle"),
            "project-id": $props.projectId,
            "generic-graphs": $setup.genericGraphs,
            "current-interview-id": $setup.activeInterviewId
          }, null, 8, ["title", "project-id", "generic-graphs", "current-interview-id"])
        ], 64)) : createCommentVNode("", true)
      ], 32)
    ]),
    after: withCtx(() => [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ]),
    _: 3
  }, 8, ["modelValue"])) : createCommentVNode("", true);
}
const DiachronicViewLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-05d2343d"], ["__file", "DiachronicViewLayout.vue"]]);
export {
  DiachronicViewLayout as D,
  InterviewCreateDialog as I,
  SynchronicColorPicker as S,
  useDiachronicHighlight as a,
  useSynchronicCategoryFocus as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRGlhY2hyb25pY1ZpZXdMYXlvdXQtNlFyM25WWC0uanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSGlnaGxpZ2h0LnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvc3luY2hyb25pY0dyYXBoL1N5bmNocm9uaWNDb2xvclBpY2tlci52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL1NpZGViYXJEaWFjaHJvbmljQ2F0ZWdvcnkudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TaWRlYmFyRGlhY2hyb25pY0ZvbGRlci52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL1NpZGViYXJEaWFjaHJvbmljTW9kZWwudnVlIiwiLi4vLi4vLi4vc3JjL3V0aWxzL2RpYWNocm9uaWMvaW50ZXJ2aWV3RGVsZXRpb24udHMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL0ludGVydmlld01ldGFkYXRhRGlhbG9nLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvSW50ZXJ2aWV3Q3JlYXRlRGlhbG9nLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvU2lkZWJhckludGVydmlld3NMaXN0LnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb3NhYmxlcy91c2VTeW5jaHJvbmljQ2F0ZWdvcnlGb2N1cy50cyIsIi4uLy4uLy4uL3NyYy91dGlscy9kaWFjaHJvbmljL2dlbmVyaWNTeW5jaHJvbmljRGVsZXRpb24udHMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL1NpZGViYXJTeW5jaHJvbmljQ2F0ZWdvcnkudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TaWRlYmFyU3luY2hyb25pY01vZGVsLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvRGlhY2hyb25pY1ZpZXdMYXlvdXQudnVlIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogUHVyZSBVSS1vbmx5IHJlYWN0aXZlIHN0YXRlIGZvciBoaWdobGlnaHRpbmcgbW9tZW50cyBtYXRjaGluZyBhIEdlbmVyaWNcbiAqIERpYWNocm9uaWMgQ2F0ZWdvcnkgKEdEQykgYWNyb3NzIGdsb2JhbCBkaWFjaHJvbmljIHZpZXdzIChlLmcuIFNlcXVlbmNlXG4gKiBBbGlnbm1lbnQpIHdoZW4gY2xpY2tpbmcgYSBjYXRlZ29yeSdzIGluc3RhbmNlIGNvdW50IHBpbGwgaW4gdGhlIHNpZGViYXIuXG4gKlxuICogS2VwdCBzdHJpY3RseSBsb2NhbCB0byB2aWV3IFVJIHN0YXRlIChuZXZlciBlbnRlcnMgYHBpbmlhSGlzdG9yeWApLlxuICovXG5cbmltcG9ydCB7IHJlYWRvbmx5LCByZWYgfSBmcm9tICd2dWUnXG5cbmNvbnN0IGhpZ2hsaWdodGVkR2RjSWQgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcblxuZXhwb3J0IGZ1bmN0aW9uIHVzZURpYWNocm9uaWNIaWdobGlnaHQgKCkge1xuICBmdW5jdGlvbiB0b2dnbGVIaWdobGlnaHRlZEdkYyAoY2F0ZWdvcnlJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCFjYXRlZ29yeUlkKSByZXR1cm5cbiAgICBoaWdobGlnaHRlZEdkY0lkLnZhbHVlID0gaGlnaGxpZ2h0ZWRHZGNJZC52YWx1ZSA9PT0gY2F0ZWdvcnlJZCA/IG51bGwgOiBjYXRlZ29yeUlkXG4gIH1cblxuICBmdW5jdGlvbiBjbGVhckhpZ2hsaWdodGVkR2RjICgpOiB2b2lkIHtcbiAgICBoaWdobGlnaHRlZEdkY0lkLnZhbHVlID0gbnVsbFxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBoaWdobGlnaHRlZEdkY0lkOiByZWFkb25seShoaWdobGlnaHRlZEdkY0lkKSxcbiAgICB0b2dnbGVIaWdobGlnaHRlZEdkYyxcbiAgICBjbGVhckhpZ2hsaWdodGVkR2RjXG4gIH1cbn1cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFVuaWZpZWQsIG1vZGVybiBjb2xvciBwaWNrZXIgc2hhcmVkIGJ5IEJPVEggTW9tZW50IGNhcmRzIGFuZCBTVkcgU3luY2hyb25pY1xuICAgIENhdGVnb3J5IG5vZGVzIGZvciBzdHJpY3QgVUkgY29uc2lzdGVuY3kgYWNyb3NzIHVQTVQuXG5cbiAgICBTdXBwb3J0cyB0d28gbW9kZXM6XG4gICAgLSBgbW9kZT1cImJ1dHRvblwiYCAoTW9tZW50cyk6IHJlbmRlcnMgYSBkcmFnZ2FibGUgYnJ1c2ggaWNvbiBidXR0b24gKGBtZGktYnJ1c2hgKVxuICAgICAgdGhhdCBvcGVucyB0aGUgcGFsZXR0ZSBpbiBhIFF1YXNhciBgcS1tZW51YC5cbiAgICAtIGBtb2RlPVwicG9wb3ZlclwiYCAoU1ZHIG5vZGVzKTogcmVuZGVycyB0aGUgZXhhY3Qgc2FtZSBwYWxldHRlIGZsb2F0aW5nIGF0XG4gICAgICBzY3JlZW4gY29vcmRpbmF0ZXMgYCh4LCB5KWAgaW5zaWRlIGEgYFRlbGVwb3J0YCBiYWNrZHJvcC5cbiAgLS0+XG4gIDxEcmFnRWxlbWVudFxuICAgIHYtaWY9XCJtb2RlID09PSAnYnV0dG9uJ1wiXG4gICAgdHlwZT1cImNvbG9yXCJcbiAgICA6ZGF0YT1cImNvbG9yID8/ICcnXCJcbiAgPlxuICAgIDxxLWJ0blxuICAgICAgc2l6ZT1cInhzXCJcbiAgICAgIGRlbnNlXG4gICAgICBmbGF0XG4gICAgICByb3VuZFxuICAgICAgaWNvbj1cIm1kaS1icnVzaFwiXG4gICAgICBjbGFzcz1cInNjcC10cmlnZ2VyLWJ0blwiXG4gICAgICA6dGl0bGU9XCJ0KCdzeW5jaHJvbmljU3ZnLmNvbG9yU2VjdGlvbicpXCJcbiAgICAgIEBjbGljay5zdG9wXG4gICAgPlxuICAgICAgPHEtbWVudVxuICAgICAgICB2LW1vZGVsPVwibWVudU9wZW5cIlxuICAgICAgICBhbmNob3I9XCJib3R0b20gcmlnaHRcIlxuICAgICAgICBzZWxmPVwidG9wIHJpZ2h0XCJcbiAgICAgICAgY2xhc3M9XCJzY3AtcW1lbnVcIlxuICAgICAgPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2NwLXBhbmVsXCIgQGNsaWNrLnN0b3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjcC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcCBxLWd1dHRlci14c1wiPlxuICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgIGNsYXNzPVwic2NwLXByZXZpZXctZG90XCJcbiAgICAgICAgICAgICAgICA6c3R5bGU9XCJ7IGJhY2tncm91bmRDb2xvcjogY29sb3IgfHwgJyNmZmZmZmYnIH1cIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNjcC10aXRsZVwiPnt7IHQoJ3N5bmNocm9uaWNTdmcuY29sb3JTZWN0aW9uJykgfX08L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgY29sb3I9XCJncmV5LTdcIlxuICAgICAgICAgICAgICBpY29uPVwibWRpLWZvcm1hdC1jb2xvci1yZXNldFwiXG4gICAgICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcuY2xlYXJDb2xvcicpXCJcbiAgICAgICAgICAgICAgQGNsaWNrPVwicGlja0NvbG9yKCcnKVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjcC1ncmlkXCI+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIHYtZm9yPVwic3dhdGNoIGluIFBBTEVUVEVcIlxuICAgICAgICAgICAgICA6a2V5PVwic3dhdGNoXCJcbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIGNsYXNzPVwic2NwLXN3YXRjaFwiXG4gICAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWFjdGl2ZSc6IG5vcm1hbGl6ZWRDdXJyZW50ID09PSBzd2F0Y2gudG9Mb3dlckNhc2UoKSB9XCJcbiAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IHN3YXRjaCB9XCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwic3dhdGNoXCJcbiAgICAgICAgICAgICAgQGNsaWNrPVwicGlja0NvbG9yKHN3YXRjaClcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgdi1pZj1cIm5vcm1hbGl6ZWRDdXJyZW50ID09PSBzd2F0Y2gudG9Mb3dlckNhc2UoKVwiXG4gICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1jaGVja1wiXG4gICAgICAgICAgICAgICAgc2l6ZT1cIjEycHhcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwic2NwLWNoZWNrXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNjcC1mb290ZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgPGxhYmVsIGNsYXNzPVwic2NwLWN1c3RvbS1sYWJlbCByb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgY3Vyc29yLXBvaW50ZXJcIj5cbiAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgdHlwZT1cImNvbG9yXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInNjcC1uYXRpdmUtaW5wdXRcIlxuICAgICAgICAgICAgICAgIDp2YWx1ZT1cImNvbG9yIHx8ICcjZmZmZmZmJ1wiXG4gICAgICAgICAgICAgICAgQGlucHV0PVwib25OYXRpdmVDb2xvcklucHV0XCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgPHNwYW4+e3sgdCgnc3luY2hyb25pY1N2Zy5jdXN0b21Db2xvcicpIH19PC9zcGFuPlxuICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwic2NwLWhleFwiPnt7IGNvbG9yIHx8ICfigJQnIH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvcS1tZW51PlxuICAgIDwvcS1idG4+XG4gIDwvRHJhZ0VsZW1lbnQ+XG5cbiAgPCEtLSBGbG9hdGluZyBwb3BvdmVyIG1vZGUgKGZvciBTVkcgY2F0ZWdvcnkgbm9kZXMpIC0tPlxuICA8VGVsZXBvcnQgdi1lbHNlIHRvPVwiYm9keVwiPlxuICAgIDxkaXZcbiAgICAgIHYtaWY9XCJvcGVuXCJcbiAgICAgIGNsYXNzPVwic2NwLWJhY2tkcm9wXCJcbiAgICAgIEBjbGljaz1cImVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpXCJcbiAgICAgIEBjb250ZXh0bWVudS5wcmV2ZW50PVwiZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSlcIlxuICAgID5cbiAgICAgIDxkaXZcbiAgICAgICAgY2xhc3M9XCJzY3AtcGFuZWwgc2NwLWZsb2F0aW5nXCJcbiAgICAgICAgOnN0eWxlPVwiZmxvYXRpbmdTdHlsZVwiXG4gICAgICAgIEBjbGljay5zdG9wXG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzY3AtaGVhZGVyIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG5vLXdyYXBcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICBjbGFzcz1cInNjcC1wcmV2aWV3LWRvdFwiXG4gICAgICAgICAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBjb2xvciB8fCAnI2ZmZmZmZicgfVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzY3AtdGl0bGVcIj57eyB0KCdzeW5jaHJvbmljU3ZnLmNvbG9yU2VjdGlvbicpIH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICBjb2xvcj1cImdyZXktN1wiXG4gICAgICAgICAgICBpY29uPVwibWRpLWZvcm1hdC1jb2xvci1yZXNldFwiXG4gICAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLmNsZWFyQ29sb3InKVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJwaWNrQ29sb3IoJycpXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic2NwLWdyaWRcIj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB2LWZvcj1cInN3YXRjaCBpbiBQQUxFVFRFXCJcbiAgICAgICAgICAgIDprZXk9XCJzd2F0Y2hcIlxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzcz1cInNjcC1zd2F0Y2hcIlxuICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtYWN0aXZlJzogbm9ybWFsaXplZEN1cnJlbnQgPT09IHN3YXRjaC50b0xvd2VyQ2FzZSgpIH1cIlxuICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IHN3YXRjaCB9XCJcbiAgICAgICAgICAgIDp0aXRsZT1cInN3YXRjaFwiXG4gICAgICAgICAgICBAY2xpY2s9XCJwaWNrQ29sb3Ioc3dhdGNoKVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICB2LWlmPVwibm9ybWFsaXplZEN1cnJlbnQgPT09IHN3YXRjaC50b0xvd2VyQ2FzZSgpXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1jaGVja1wiXG4gICAgICAgICAgICAgIHNpemU9XCIxMnB4XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJzY3AtY2hlY2tcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNjcC1mb290ZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgIDxsYWJlbCBjbGFzcz1cInNjcC1jdXN0b20tbGFiZWwgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwIGN1cnNvci1wb2ludGVyXCI+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgdHlwZT1cImNvbG9yXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJzY3AtbmF0aXZlLWlucHV0XCJcbiAgICAgICAgICAgICAgOnZhbHVlPVwiY29sb3IgfHwgJyNmZmZmZmYnXCJcbiAgICAgICAgICAgICAgQGlucHV0PVwib25OYXRpdmVDb2xvcklucHV0XCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8c3Bhbj57eyB0KCdzeW5jaHJvbmljU3ZnLmN1c3RvbUNvbG9yJykgfX08L3NwYW4+XG4gICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInNjcC1oZXhcIj57eyBjb2xvciB8fCAn4oCUJyB9fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9UZWxlcG9ydD5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IERyYWdFbGVtZW50IGZyb20gJ2NvbXBvbmVudHMvRHJhZ0VsZW1lbnQudnVlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY0NvbG9yUGlja2VyJ1xufSlcblxuLy8gQ3VyYXRlZCBoYXJtb25pb3VzIHBhbGV0dGUgKHNvZnQgcGFzdGVscyBmb3IgcmVhZGFiaWxpdHksIG1lZGl1bSB0b25lcywgYW5kIG5ldXRyYWxzKVxuY29uc3QgUEFMRVRURSA9IFtcbiAgLy8gUm93IDE6IFNvZnQgcGFzdGVscyAoaWRlYWwgZm9yIG1vbWVudCBjYXJkcyAmIGNhdGVnb3J5IGJveGVzKVxuICAnI2ZlZTJlMicsICcjZmZlZGQ1JywgJyNmZWYzYzcnLCAnI2ZlZjljMycsICcjZGNmY2U3JywgJyNkMWZhZTUnLCAnI2UwZjJmZScsICcjZGJlYWZlJywgJyNlZGU5ZmUnLCAnI2ZjZTdmMycsXG4gIC8vIFJvdyAyOiBNZWRpdW0gcGFzdGVsc1xuICAnI2ZlY2FjYScsICcjZmVkN2FhJywgJyNmZGU2OGEnLCAnI2ZlZjA4YScsICcjYmJmN2QwJywgJyNhN2YzZDAnLCAnI2JhZTZmZCcsICcjYmZkYmZlJywgJyNkZGQ2ZmUnLCAnI2ZiY2ZlOCcsXG4gIC8vIFJvdyAzOiBWaXZpZCBzb2Z0IGFjY2VudHNcbiAgJyNmY2E1YTUnLCAnI2ZkYmE3NCcsICcjZmNkMzRkJywgJyNmZGUwNDcnLCAnIzg2ZWZhYycsICcjNmVlN2I3JywgJyM3ZGQzZmMnLCAnIzkzYzVmZCcsICcjYzRiNWZkJywgJyNmOWE4ZDQnLFxuICAvLyBSb3cgNDogUmljaCBhY2NlbnRzXG4gICcjZjg3MTcxJywgJyNmYjkyM2MnLCAnI2ZiYmYyNCcsICcjZmFjYzE1JywgJyM0YWRlODAnLCAnIzM0ZDM5OScsICcjMzhiZGY4JywgJyM2MGE1ZmEnLCAnI2E3OGJmYScsICcjZjQ3MmI2JyxcbiAgLy8gUm93IDU6IENsZWFuIG5ldXRyYWxzXG4gICcjZmZmZmZmJywgJyNmOGZhZmMnLCAnI2YxZjVmOScsICcjZTJlOGYwJywgJyNjYmQ1ZTEnLCAnI2Q2ZDNkMScsICcjZTdlNWU0JywgJyNmZWYyZjInLCAnI2ZmZmJlYicsICcjZjBmZGY0J1xuXVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhcbiAgZGVmaW5lUHJvcHM8e1xuICAgIG1vZGU/OiAnYnV0dG9uJyB8ICdwb3BvdmVyJ1xuICAgIG1vZGVsVmFsdWU/OiBzdHJpbmcgfCBudWxsXG4gICAgb3Blbj86IGJvb2xlYW5cbiAgICB4PzogbnVtYmVyXG4gICAgeT86IG51bWJlclxuICB9PigpLFxuICB7XG4gICAgbW9kZTogJ2J1dHRvbicsXG4gICAgbW9kZWxWYWx1ZTogJycsXG4gICAgb3BlbjogZmFsc2UsXG4gICAgeDogMCxcbiAgICB5OiAwXG4gIH1cbilcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd1cGRhdGU6bW9kZWxWYWx1ZScsIHZhbHVlOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAndXBkYXRlOm9wZW4nLCB2YWx1ZTogYm9vbGVhbik6IHZvaWRcbiAgKGU6ICdzZWxlY3QnLCB2YWx1ZTogc3RyaW5nKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcbmNvbnN0IG1lbnVPcGVuID0gcmVmKGZhbHNlKVxuXG5jb25zdCBjb2xvciA9IGNvbXB1dGVkKCgpID0+IHByb3BzLm1vZGVsVmFsdWUgfHwgJycpXG5jb25zdCBub3JtYWxpemVkQ3VycmVudCA9IGNvbXB1dGVkKCgpID0+IChwcm9wcy5tb2RlbFZhbHVlIHx8ICcnKS50cmltKCkudG9Mb3dlckNhc2UoKSlcblxuY29uc3QgZmxvYXRpbmdTdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgcGFuZWxXID0gMjY0XG4gIGNvbnN0IHBhbmVsSCA9IDIxMlxuICBjb25zdCBsZWZ0ID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVyV2lkdGggLSBwYW5lbFcgLSA4LCBwcm9wcy54KSlcbiAgY29uc3QgdG9wID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gcGFuZWxIIC0gOCwgcHJvcHMueSkpXG4gIHJldHVybiB7XG4gICAgbGVmdDogYCR7bGVmdH1weGAsXG4gICAgdG9wOiBgJHt0b3B9cHhgXG4gIH1cbn0pXG5cbmZ1bmN0aW9uIHBpY2tDb2xvcihuZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBuZXh0KVxuICBlbWl0KCdzZWxlY3QnLCBuZXh0KVxuICBtZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpXG59XG5cbmZ1bmN0aW9uIG9uTmF0aXZlQ29sb3JJbnB1dChldmVudDogRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgdmFsID0gKGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbCk/LnZhbHVlIHx8ICcnXG4gIGlmICh2YWwpIHtcbiAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIHZhbClcbiAgICBlbWl0KCdzZWxlY3QnLCB2YWwpXG4gIH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnNjcC1iYWNrZHJvcCB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgaW5zZXQ6IDA7XG4gIHotaW5kZXg6IDk5OTg7XG59XG5cbi5zY3AtcGFuZWwge1xuICB3aWR0aDogMjY0cHg7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJveC1zaGFkb3c6IDAgMTBweCAyOHB4IHJnYmEoMTUsIDIzLCA0MiwgMC4xOCk7XG4gIHBhZGRpbmc6IDhweCAxMHB4O1xufVxuXG4uc2NwLWZsb2F0aW5nIHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICB6LWluZGV4OiA5OTk5O1xufVxuXG4uc2NwLWhlYWRlciB7XG4gIHBhZGRpbmctYm90dG9tOiA2cHg7XG4gIG1hcmdpbi1ib3R0b206IDZweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG59XG5cbi5zY3AtcHJldmlldy1kb3Qge1xuICB3aWR0aDogMTRweDtcbiAgaGVpZ2h0OiAxNHB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGJvcmRlcjogMXB4IHNvbGlkICM5NGEzYjg7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbn1cblxuLnNjcC10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMTEuNXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzBmMTcyYTtcbn1cblxuLnNjcC1ncmlkIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMTAsIDFmcik7XG4gIGdhcDogNXB4O1xuICBwYWRkaW5nOiAycHggMDtcbn1cblxuLnNjcC1zd2F0Y2gge1xuICB3aWR0aDogMjBweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTUsIDIzLCA0MiwgMC4xNik7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgcGFkZGluZzogMDtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4xMnMgZWFzZSwgYm94LXNoYWRvdyAwLjEycyBlYXNlO1xufVxuXG4uc2NwLXN3YXRjaDpob3ZlciB7XG4gIHRyYW5zZm9ybTogc2NhbGUoMS4xOCk7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDZweCByZ2JhKDE1LCAyMywgNDIsIDAuMik7XG59XG5cbi5zY3Atc3dhdGNoLmlzLWFjdGl2ZSB7XG4gIG91dGxpbmU6IDJweCBzb2xpZCAjMjU2M2ViO1xuICBvdXRsaW5lLW9mZnNldDogMXB4O1xufVxuXG4uc2NwLWNoZWNrIHtcbiAgY29sb3I6ICMwZjE3MmE7XG59XG5cbi5zY3AtZm9vdGVyIHtcbiAgbWFyZ2luLXRvcDogOHB4O1xuICBwYWRkaW5nLXRvcDogNnB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2UyZThmMDtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBjb2xvcjogIzQ3NTU2OTtcbn1cblxuLnNjcC1jdXN0b20tbGFiZWwge1xuICBnYXA6IDZweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbn1cblxuLnNjcC1uYXRpdmUtaW5wdXQge1xuICB3aWR0aDogMjBweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBib3JkZXI6IG5vbmU7XG4gIHBhZGRpbmc6IDA7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5zY3AtaGV4IHtcbiAgZm9udC1mYW1pbHk6IHVpLW1vbm9zcGFjZSwgU0ZNb25vLVJlZ3VsYXIsIE1lbmxvLCBtb25vc3BhY2U7XG4gIGZvbnQtc2l6ZTogMTAuNXB4O1xuICBjb2xvcjogIzY0NzQ4Yjtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBIYXJtb25pemVkIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSB0cmVlIGl0ZW0gZm9yIHRoZSBJbnRlcnZpZXcgdmlldzpcbiAgICAtIEFkb3B0cyB0aGUgbW9kZXJuIGRlc2lnbiBmcm9tIHRoZSBTZXF1ZW5jZSBBbGlnbm1lbnQgdmlldyAodW5pZmllZFxuICAgICAgYFN5bmNocm9uaWNDb2xvclBpY2tlcmAgdHJhaWxpbmcgb24gaG92ZXIsIHN0eWxlZCAzLWRvdHMgY29udGV4dCBtZW51IHdpdGhcbiAgICAgIGhlYWRlciAmIGljb25zLCBjbGVhbiBhdG9taWMgVW5kby9SZWRvIHRyYW5zYWN0aW9ucykuXG4gICAgLSBQcmVzZXJ2ZXMgYWxsIG9yaWdpbmFsIEludGVydmlldy12aWV3IGZlYXR1cmVzOiBib3RoIGluc3RhbmNlIGNvdW50IHBpbGxzXG4gICAgICAoY3VycmVudCBpbnRlcnZpZXcgLyBhbGwgaW50ZXJ2aWV3cykgd2l0aCB0aGVpciBkcm9wZG93biBtZW51cyAoaGlnaGxpZ2h0XG4gICAgICBtb21lbnQgaW4gY3VycmVudCBpbnRlcnZpZXcsIHN3aXRjaCB0byBpbnRlcnZpZXcgYWNyb3NzIHByb2plY3QpLCBpbmxpbmVcbiAgICAgIHJlbmFtZSwgZHJhZy1hbmQtZHJvcCByZXBhcmVudGluZywgYW5kIG1vbWVudCBkcm9wIGFzc2lnbm1lbnQuXG4gIC0tPlxuICA8ZGl2XG4gICAgdi1pZj1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnlcIlxuICAgIGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1jb250YWluZXIgcm93XCJcbiAgICA6ZGF0YS1nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5PVwiY2F0ZWdvcnlJZFwiXG4gID5cbiAgICA8Y3VzdG9tLWV4cGFuc2lvbi1pdGVtXG4gICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktYm9keVwiXG4gICAgICA6ZXhwYW5kLWljb24tY2xhc3M9XCJ7IGludmlzaWJsZTogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlbj8ubGVuZ3RoID09PSAwIH1cIlxuICAgID5cbiAgICAgIDx0ZW1wbGF0ZSAjaGVhZGVyPlxuICAgICAgICA8RHJvcFpvbmVcbiAgICAgICAgICBkYXRhPVwiaGVhZGVyXCJcbiAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGVhZGVyXCJcbiAgICAgICAgICB0eXBlcz1cInVwbXQvZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSB1cG10L21vbWVudFwiXG4gICAgICAgICAgQGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk9XCJkcm9wcGVkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgICAgQG1vbWVudD1cImRyb3BwZWRNb21lbnRcIlxuICAgICAgICA+XG4gICAgICAgICAgPERyYWdFbGVtZW50XG4gICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCJcbiAgICAgICAgICAgIHR5cGU9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5XCJcbiAgICAgICAgICAgIDpkYXRhPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5pZFwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGFuZGxlXCJcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveFwiXG4gICAgICAgICAgICAvPlxuXG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbGFiZWxcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJnZGMtbmFtZS10ZXh0XCI+XG4gICAgICAgICAgICAgICAge3sgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgICAgICAgPHEtcG9wdXAtZWRpdFxuICAgICAgICAgICAgICAgICAgdi1tb2RlbD1cImdlbmVyaWNjYXRlZ29yeU5hbWVcIlxuICAgICAgICAgICAgICAgICAgYXV0by1zYXZlXG4gICAgICAgICAgICAgICAgICB2LXNsb3Q9XCJzY29wZVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgICAgICAgdi1tb2RlbD1cInNjb3BlLnZhbHVlXCJcbiAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgYXV0b2ZvY3VzXG4gICAgICAgICAgICAgICAgICAgIGNvdW50ZXJcbiAgICAgICAgICAgICAgICAgICAgQGZvY3VzPVwiKCRldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkuc2VsZWN0KClcIlxuICAgICAgICAgICAgICAgICAgICBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIlxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgICAgPC9zcGFuPlxuXG4gICAgICAgICAgICAgIDwhLS0gR2xvYmFsIHZpZXdzIG1vZGU6IHNpbmdsZSBjb3VudCBwaWxsIHRvZ2dsaW5nIG1vbWVudCBoaWdobGlnaHQgKGRpc2FibGVkIHdoZW4gMCBpbnN0YW5jZXMpIC0tPlxuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICB2LWlmPVwiaXNHbG9iYWxNb2RlXCJcbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJtb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIDpkaXNhYmxlPVwibW9tZW50cy5sZW5ndGggPT09IDBcIlxuICAgICAgICAgICAgICAgIDpjb2xvcj1cImlzSGlnaGxpZ2h0ZWRHZGMgJiYgbW9tZW50cy5sZW5ndGggPiAwID8gJ2FtYmVyLTQnIDogdW5kZWZpbmVkXCJcbiAgICAgICAgICAgICAgICA6dGV4dC1jb2xvcj1cImlzSGlnaGxpZ2h0ZWRHZGMgJiYgbW9tZW50cy5sZW5ndGggPiAwID8gJ2dyZXktMTAnIDogdW5kZWZpbmVkXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImdkYy1jb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1oaWdobGlnaHRlZC1waWxsJzogaXNIaWdobGlnaHRlZEdkYyAmJiBtb21lbnRzLmxlbmd0aCA+IDAgfVwiXG4gICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJvblRvZ2dsZUdsb2JhbEhpZ2hsaWdodFwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7eyBtb21lbnRzLmxlbmd0aCB9fVxuICAgICAgICAgICAgICA8L3EtYnRuPlxuXG4gICAgICAgICAgICAgIDwhLS0gSW50ZXJ2aWV3IHdvcmtzcGFjZSBtb2RlOiBjdXJyZW50IGludGVydmlldyAvIHRvdGFsIGNvdW50IHBpbGxzIHdpdGggZHJvcGRvd24gbWVudXMgLS0+XG4gICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICAgICAgICAgICAgPCEtLSBDdXJyZW50IGludGVydmlldyBjb3VudCBwaWxsICsgbW9tZW50cyBkcm9wZG93biBtZW51IC0tPlxuICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgOnRpdGxlPVwiY3VycmVudEludGVydmlld01vbWVudHNMYWJlbFwiXG4gICAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImdkYy1jb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwiY3VycmVudE1vbWVudHNNZW51T3BlblwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZ2RjLXBpbGwtbWVudVwiXG4gICAgICAgICAgICAgICAgICAgIGFuY2hvcj1cImJvdHRvbSBsZWZ0XCJcbiAgICAgICAgICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdkYy1jdHgtbWVudVwiIEBjbGljay5zdG9wPlxuICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnZGMtY3R4LWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdkYy1jdHgtdGl0bGUgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmRpYWNocm9uaWNNb2RlbC5jdXJyZW50SW50ZXJ2aWV3TW9tZW50c1RpdGxlJykgfX1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1saXN0IGRlbnNlIGNsYXNzPVwiZ2RjLWN0eC1saXN0XCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtZm9yPVwibW9tZW50IGluIGN1cnJlbnRNb21lbnRzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOmtleT1cIm1vbWVudC5pZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtY2xvc2UtcG9wdXBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cImhpZ2hsaWdodE1vbWVudChtb21lbnQuaWQpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImdkYy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCIxNXB4XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDpzdHlsZT1cIntcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBtb21lbnQuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiAnM3B4J1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGNsYXNzPVwiZWxsaXBzaXNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyBtb21lbnQubmFtZSB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtIHYtaWY9XCJjdXJyZW50TW9tZW50cy5sZW5ndGggPT09IDBcIiBjbGFzcz1cInRleHQtZ3JleS02IHRleHQtY2FwdGlvblwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmRpYWNocm9uaWNNb2RlbC5ub01vbWVudHMnKSB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWxpc3Q+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAgICB7eyBjdXJyZW50TW9tZW50cy5sZW5ndGggfX1cbiAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2RjLXBpbGwtc2VwXCI+Lzwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8IS0tIFRvdGFsIHByb2plY3QgY291bnQgcGlsbCArIGludGVydmlld3MgZHJvcGRvd24gbWVudSAtLT5cbiAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgIDp0aXRsZT1cIm1vbWVudHNMYWJlbFwiXG4gICAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImdkYy1jb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwiYWxsTW9tZW50c01lbnVPcGVuXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJnZGMtcGlsbC1tZW51XCJcbiAgICAgICAgICAgICAgICAgICAgYW5jaG9yPVwiYm90dG9tIGxlZnRcIlxuICAgICAgICAgICAgICAgICAgICBzZWxmPVwidG9wIGxlZnRcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2RjLWN0eC1tZW51XCIgQGNsaWNrLnN0b3A+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImdkYy1jdHgtaGVhZGVyIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG5vLXdyYXBcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2RjLWN0eC10aXRsZSBlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuZGlhY2hyb25pY01vZGVsLmFsbEludGVydmlld01vbWVudHNUaXRsZScpIH19XG4gICAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtbGlzdCBkZW5zZSBjbGFzcz1cImdkYy1jdHgtbGlzdFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgICAgICB2LWZvcj1cImVudHJ5IGluIGludGVydmlld0NvdW50c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJlbnRyeS5pbnRlcnZpZXdJZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtY2xvc2UtcG9wdXBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDphY3RpdmU9XCJlbnRyeS5pbnRlcnZpZXdJZCA9PT0gY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOnRvPVwiaW50ZXJ2aWV3Um91dGUoZW50cnkuaW50ZXJ2aWV3SWQpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwic3dpdGNoSW50ZXJ2aWV3KGVudHJ5LmludGVydmlld0lkKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJnZGMtY3R4LWF2YXRhclwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1jb21tZW50LXRleHQtb3V0bGluZVwiIHNpemU9XCIxNXB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGNsYXNzPVwiZWxsaXBzaXNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyBlbnRyeS5sYWJlbCB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gc2lkZSBjbGFzcz1cImdkYy1pbnRlcnZpZXctY291bnRcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyBlbnRyeS5jb3VudCB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtIHYtaWY9XCJpbnRlcnZpZXdDb3VudHMubGVuZ3RoID09PSAwXCIgY2xhc3M9XCJ0ZXh0LWdyZXktNiB0ZXh0LWNhcHRpb25cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwubm9Nb21lbnRzJykgfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1saXN0PlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvcS1tZW51PlxuICAgICAgICAgICAgICAgICAge3sgbW9tZW50cy5sZW5ndGggfX1cbiAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICAgICAgPC9zcGFuPlxuXG4gICAgICAgICAgICA8cS1zcGFjZSAvPlxuXG4gICAgICAgICAgICA8IS0tIEhhcm1vbml6ZWQgMy1kb3RzIGNvbnRleHQgbWVudSAtLT5cbiAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgIGljb249XCJtZGktZG90cy12ZXJ0aWNhbFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwiZ2RjLW1lbnUtYnRuXCJcbiAgICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtbWVudS1vcGVuJzogbWVudU9wZW4gfVwiXG4gICAgICAgICAgICAgIEBjbGljay5zdG9wXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxxLW1lbnVcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwibWVudU9wZW5cIlxuICAgICAgICAgICAgICAgIGFuY2hvcj1cImJvdHRvbSByaWdodFwiXG4gICAgICAgICAgICAgICAgc2VsZj1cInRvcCByaWdodFwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2RjLWN0eC1tZW51XCIgQGNsaWNrLnN0b3A+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ2RjLWN0eC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIGVsbGlwc2lzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzaXplPVwiMTVweFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInEtbXIteHMgdGV4dC1wcmltYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2RjLWN0eC10aXRsZSBlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktY2xvc2VcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cIm1lbnVPcGVuID0gZmFsc2VcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgIDxxLWxpc3QgZGVuc2UgY2xhc3M9XCJnZGMtY3R4LWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbSBjbGlja2FibGUgQGNsaWNrPVwiYWRkU3ViY2F0ZWdvcnlcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwiZ2RjLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1wbHVzLWJveC1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmRpYWNocm9uaWNNb2RlbC5hZGRTdWJjYXRlZ29yeScpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgICAgICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14c1wiIC8+XG5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbSBjbGlja2FibGUgY2xhc3M9XCJ0ZXh0LW5lZ2F0aXZlXCIgQGNsaWNrPVwiZGVsZXRlQ2F0ZWdvcnlcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwiZ2RjLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1kZWxldGUtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJuZWdhdGl2ZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuZGlhY2hyb25pY01vZGVsLmRlbGV0ZUl0ZW0nKSB9fVxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICAgICAgICAgICAgPC9xLWxpc3Q+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvcS1tZW51PlxuICAgICAgICAgICAgPC9xLWJ0bj5cblxuICAgICAgICAgICAgPCEtLSBVbmlmaWVkIGNvbG9yIHBpY2tlciBhdCBlbmQgb2Ygcm93LCB2aXNpYmxlIG9uIGhvdmVyIC0tPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJvbi1uYW1lLWhvdmVyXCI+XG4gICAgICAgICAgICAgIDxTeW5jaHJvbmljQ29sb3JQaWNrZXJcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiY2F0ZWdvcnlDb2xvclwiXG4gICAgICAgICAgICAgICAgbW9kZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPC9EcmFnRWxlbWVudD5cbiAgICAgICAgPC9Ecm9wWm9uZT5cbiAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuXCI+XG4gICAgICAgIDxTaWRlYmFyRGlhY2hyb25pY0NhdGVnb3J5XG4gICAgICAgICAgdi1mb3I9XCJjYXQgaW4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImNhdC5pZFwiXG4gICAgICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgICAgIDpjYXRlZ29yeS1pZD1cImNhdC5pZFwiXG4gICAgICAgICAgOmN1cnJlbnQtaW50ZXJ2aWV3LWlkPVwiY3VycmVudEludGVydmlld0lkID8/ICcnXCJcbiAgICAgICAgICA6bW9kZT1cIm1vZGUgPz8gJ2ludGVydmlldydcIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VSb3V0ZXIgfSBmcm9tICd2dWUtcm91dGVyJ1xuaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnY29tcG9uZW50cy9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbmltcG9ydCBEcmFnRWxlbWVudCBmcm9tICdjb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSdcbmltcG9ydCBEcm9wWm9uZSBmcm9tICdjb21wb25lbnRzL0Ryb3Bab25lLnZ1ZSdcbmltcG9ydCB0eXBlIE1vbWVudCBmcm9tICdzdG9yZXMvbW9kZWxzL21vbWVudCdcbmltcG9ydCB0eXBlIEludGVydmlldyBmcm9tICdzdG9yZXMvbW9kZWxzL2ludGVydmlldydcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSGlnaGxpZ2h0IH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNIaWdobGlnaHQnXG5pbXBvcnQgU3luY2hyb25pY0NvbG9yUGlja2VyIGZyb20gJ3NyYy9jb21wb25lbnRzL3N5bmNocm9uaWNHcmFwaC9TeW5jaHJvbmljQ29sb3JQaWNrZXIudnVlJ1xuXG5pbnRlcmZhY2UgSW50ZXJ2aWV3TW9tZW50Q291bnQge1xuICBpbnRlcnZpZXdJZDogc3RyaW5nXG4gIGxhYmVsOiBzdHJpbmdcbiAgY291bnQ6IG51bWJlclxufVxuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1NpZGViYXJEaWFjaHJvbmljQ2F0ZWdvcnknXG59KVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczx7XG4gIHByb2plY3RJZDogc3RyaW5nXG4gIGNhdGVnb3J5SWQ6IHN0cmluZ1xuICBjdXJyZW50SW50ZXJ2aWV3SWQ/OiBzdHJpbmdcbiAgbW9kZT86ICdpbnRlcnZpZXcnIHwgJ2dsb2JhbCdcbn0+KCksIHtcbiAgY3VycmVudEludGVydmlld0lkOiAnJyxcbiAgbW9kZTogJ2ludGVydmlldydcbn0pXG5cbmNvbnN0IHJvdXRlciA9IHVzZVJvdXRlcigpXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5jb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5jb25zdCBoaXN0b3J5ID0gdXNlSGlzdG9yeSgpXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcbmNvbnN0IHsgaGlnaGxpZ2h0ZWRHZGNJZCwgdG9nZ2xlSGlnaGxpZ2h0ZWRHZGMgfSA9IHVzZURpYWNocm9uaWNIaWdobGlnaHQoKVxuXG5jb25zdCBpc0dsb2JhbE1vZGUgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5tb2RlID09PSAnZ2xvYmFsJyB8fCAhcHJvcHMuY3VycmVudEludGVydmlld0lkKVxuY29uc3QgaXNIaWdobGlnaHRlZEdkYyA9IGNvbXB1dGVkKCgpID0+IGhpZ2hsaWdodGVkR2RjSWQudmFsdWUgPT09IHByb3BzLmNhdGVnb3J5SWQpXG5cbmNvbnN0IG1lbnVPcGVuID0gcmVmKGZhbHNlKVxuY29uc3QgY3VycmVudE1vbWVudHNNZW51T3BlbiA9IHJlZihmYWxzZSlcbmNvbnN0IGFsbE1vbWVudHNNZW51T3BlbiA9IHJlZihmYWxzZSlcblxuY29uc3QgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSA9IGNvbXB1dGVkKCgpID0+XG4gIHN0b3JlLmdldEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZClcbilcblxuY29uc3QgbW9tZW50cyA9IGNvbXB1dGVkKCgpOiBNb21lbnRbXSA9PiB7XG4gIHZvaWQgaGlzdG9yeS51bmRvU3RhY2subGVuZ3RoXG4gIHZvaWQgaGlzdG9yeS5yZWRvU3RhY2subGVuZ3RoXG4gIGNvbnN0IHJhdyA9IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWU/Lm1vbWVudHMgPz8gW11cbiAgY29uc3QgdmFsaWRQcm9qZWN0TW9tZW50cyA9IHByb3BzLnByb2plY3RJZFxuICAgID8gbmV3IFNldChzdG9yZS5nZXRNb21lbnRzQnlQcm9qZWN0KHByb3BzLnByb2plY3RJZCkubWFwKChtKSA9PiBtLmlkKSlcbiAgICA6IG51bGxcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGNvbnN0IG91dDogTW9tZW50W10gPSBbXVxuICBmb3IgKGNvbnN0IG0gb2YgcmF3KSB7XG4gICAgaWYgKCFtPy5pZCB8fCBzZWVuLmhhcyhtLmlkKSkgY29udGludWVcbiAgICBpZiAodmFsaWRQcm9qZWN0TW9tZW50cyAmJiAhdmFsaWRQcm9qZWN0TW9tZW50cy5oYXMobS5pZCkpIGNvbnRpbnVlXG4gICAgc2Vlbi5hZGQobS5pZClcbiAgICBvdXQucHVzaChtKVxuICB9XG4gIHJldHVybiBvdXRcbn0pXG5cbmNvbnN0IGN1cnJlbnRNb21lbnRzID0gY29tcHV0ZWQoKCk6IE1vbWVudFtdID0+XG4gIG1vbWVudHMudmFsdWUuZmlsdGVyKChtKSA9PiBtLmludGVydmlld0lkID09PSBwcm9wcy5jdXJyZW50SW50ZXJ2aWV3SWQpXG4pXG5cbmNvbnN0IGludGVydmlld0NvdW50cyA9IGNvbXB1dGVkKCgpOiBJbnRlcnZpZXdNb21lbnRDb3VudFtdID0+IHtcbiAgaWYgKCFhbGxNb21lbnRzTWVudU9wZW4udmFsdWUpIHJldHVybiBbXVxuICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gIGNvbnN0IGxhYmVsQnlJZCA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KFxuICAgIHJlcG8uSW50ZXJ2aWV3LmdldCgpLm1hcCgoaTogSW50ZXJ2aWV3KSA9PiBbaS5pZCwgaS5sYWJlbF0pXG4gIClcbiAgY29uc3QgY291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKVxuICBmb3IgKGNvbnN0IG0gb2YgbW9tZW50cy52YWx1ZSkge1xuICAgIGlmICghbS5pbnRlcnZpZXdJZCkgY29udGludWVcbiAgICBjb3VudHMuc2V0KG0uaW50ZXJ2aWV3SWQsIChjb3VudHMuZ2V0KG0uaW50ZXJ2aWV3SWQpID8/IDApICsgMSlcbiAgfVxuICByZXR1cm4gQXJyYXkuZnJvbShjb3VudHMuZW50cmllcygpKS5tYXAoKFtpbnRlcnZpZXdJZCwgY291bnRdKSA9PiAoe1xuICAgIGludGVydmlld0lkLFxuICAgIGxhYmVsOiBsYWJlbEJ5SWQuZ2V0KGludGVydmlld0lkKSA/PyBpbnRlcnZpZXdJZCxcbiAgICBjb3VudFxuICB9KSlcbn0pXG5cbmNvbnN0IGdlbmVyaWNjYXRlZ29yeU5hbWUgPSBjb21wdXRlZCh7XG4gIGdldCAoKSB7XG4gICAgcmV0dXJuIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUgPyBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlLm5hbWUgOiAnJ1xuICB9LFxuICBzZXQgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICBpZiAoIWdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIHJldHVyblxuICAgIGhpc3RvcnkuYmVnaW5UcmFuc2FjdGlvbihgUmVuYW1lICR7Z2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZS5uYW1lfWApXG4gICAgdHJ5IHtcbiAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQoZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSwgeyBuYW1lOiB2YWx1ZSB9KVxuICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgICAgdGhyb3cgZXJyXG4gICAgfVxuICB9XG59KVxuXG5jb25zdCBjYXRlZ29yeUNvbG9yID0gY29tcHV0ZWQoe1xuICBnZXQgKCkge1xuICAgIHJldHVybiBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlPy5jb2xvciA/PyAnJ1xuICB9LFxuICBzZXQgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICBpZiAoIWdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIHJldHVyblxuICAgIGhpc3RvcnkuYmVnaW5UcmFuc2FjdGlvbihgU2V0IGNvbG9yIG9uICR7Z2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZS5uYW1lfWApXG4gICAgdHJ5IHtcbiAgICAgIHN0b3JlLnVwZGF0ZUdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCwgeyBjb2xvciB9KVxuICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgICAgdGhyb3cgZXJyXG4gICAgfVxuICB9XG59KVxuXG5jb25zdCBjdXJyZW50SW50ZXJ2aWV3TW9tZW50c0xhYmVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICBjb25zdCBjb3VudCA9IGN1cnJlbnRNb21lbnRzLnZhbHVlLmxlbmd0aFxuICByZXR1cm4gY291bnRcbiAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwucHJlc2VudEluQ3VycmVudCcsIHsgY291bnQgfSlcbiAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwubm90UHJlc2VudEluQ3VycmVudCcpXG59KVxuXG5jb25zdCBtb21lbnRzTGFiZWwgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGNvbnN0IGNvdW50ID0gbW9tZW50cy52YWx1ZS5sZW5ndGhcbiAgcmV0dXJuIGNvdW50XG4gICAgPyB0KCdkaWFjaHJvbmljVmlld3MuZGlhY2hyb25pY01vZGVsLnByZXNlbnRJbkFsbCcsIHsgY291bnQgfSlcbiAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwubm90UHJlc2VudEluQW55Jylcbn0pXG5cbmZ1bmN0aW9uIG9uVG9nZ2xlR2xvYmFsSGlnaGxpZ2h0ICgpOiB2b2lkIHtcbiAgaWYgKG1vbWVudHMudmFsdWUubGVuZ3RoID09PSAwKSByZXR1cm5cbiAgdG9nZ2xlSGlnaGxpZ2h0ZWRHZGMocHJvcHMuY2F0ZWdvcnlJZClcbn1cblxuZnVuY3Rpb24gaGlnaGxpZ2h0TW9tZW50IChtb21lbnRJZDogc3RyaW5nKTogdm9pZCB7XG4gIGN1cnJlbnRNb21lbnRzTWVudU9wZW4udmFsdWUgPSBmYWxzZVxuICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZChtb21lbnRJZClcbn1cblxuZnVuY3Rpb24gaW50ZXJ2aWV3Um91dGUgKGludGVydmlld0lkOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lOiAnaW50ZXJ2aWV3LWRldGFpbCcsXG4gICAgcGFyYW1zOiB7XG4gICAgICBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCxcbiAgICAgIGludGVydmlld0lkXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHN3aXRjaEludGVydmlldyAoaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IHZvaWQge1xuICBhbGxNb21lbnRzTWVudU9wZW4udmFsdWUgPSBmYWxzZVxuICBpZiAoIXByb3BzLnByb2plY3RJZCB8fCAhaW50ZXJ2aWV3SWQpIHJldHVyblxuICB2b2lkIHJvdXRlci5wdXNoKGludGVydmlld1JvdXRlKGludGVydmlld0lkKSlcbn1cblxuZnVuY3Rpb24gZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgKHNvdXJjZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlIHx8IHNvdXJjZUlkID09PSBwcm9wcy5jYXRlZ29yeUlkKSByZXR1cm5cbiAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKCdSZXBhcmVudCBnZW5lcmljIGRpYWNocm9uaWMgY2F0ZWdvcnknKVxuICB0cnkge1xuICAgIHN0b3JlLnVwZGF0ZUdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkoc291cmNlSWQsIHtcbiAgICAgIHBhcmVudElkOiBwcm9wcy5jYXRlZ29yeUlkLFxuICAgICAgZm9sZGVyOiBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlLmZvbGRlclxuICAgIH0pXG4gICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gIH0gY2F0Y2ggKGVycikge1xuICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgIHRocm93IGVyclxuICB9XG59XG5cbmZ1bmN0aW9uIGRyb3BwZWRNb21lbnQgKG1vbWVudElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVRvTW9tZW50KHByb3BzLmNhdGVnb3J5SWQsIG1vbWVudElkKVxuICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbn1cblxuZnVuY3Rpb24gYWRkU3ViY2F0ZWdvcnkgKCk6IHZvaWQge1xuICBtZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGlmICghZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSkgcmV0dXJuXG4gIHN0b3JlLmFkZEdlbmVyaWNEaWFjaHJvbmljU3ViY2F0ZWdvcnkoXG4gICAgaXN0b3JlLm5ld0dEQ0lkKCksXG4gICAgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZVxuICApXG4gIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxufVxuXG5mdW5jdGlvbiBkZWxldGVDYXRlZ29yeSAoKTogdm9pZCB7XG4gIG1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgc3RvcmUuZGVsZXRlR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShwcm9wcy5jYXRlZ29yeUlkKVxuICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGFuZGxlIHtcbiAgb3BhY2l0eTogMC41O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWhhbmRsZTpob3ZlciB7XG4gIG9wYWNpdHk6IDAuNztcbn1cblxuLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkge1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uZ2RjLXBpbGwtc2VwIHtcbiAgbWFyZ2luOiAwIDJweDtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBjb2xvcjogIzY0NzQ4Yjtcbn1cblxuLmdkYy1tZW51LWJ0biB7XG4gIG9wYWNpdHk6IDAuNTU7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTJzIGVhc2U7XG59XG5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5OmhvdmVyIC5nZGMtbWVudS1idG4sXG4uZ2RjLW1lbnUtYnRuLmlzLW1lbnUtb3BlbiB7XG4gIG9wYWNpdHk6IDE7XG59XG5cbi5vbi1uYW1lLWhvdmVyIHtcbiAgb3BhY2l0eTogMDtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjEycyBlYXNlO1xufVxuXG4uZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeTpob3ZlciAub24tbmFtZS1ob3Zlcixcbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5OmZvY3VzLXdpdGhpbiAub24tbmFtZS1ob3ZlciB7XG4gIG9wYWNpdHk6IDE7XG59XG5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuIHtcbiAgYm9yZGVyLWxlZnQ6IDFweCBkb3R0ZWQgYmxhY2s7XG59XG5cbi5nZGMtY3R4LW1lbnUge1xuICBtaW4td2lkdGg6IDE5MHB4O1xuICBtYXgtd2lkdGg6IDI2MHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xufVxuXG4uZ2RjLWN0eC1oZWFkZXIge1xuICBwYWRkaW5nOiA2cHggOHB4IDZweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbiAgZ2FwOiA2cHg7XG59XG5cbi5nZGMtY3R4LXRpdGxlIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzFlMjkzYjtcbn1cblxuLmdkYy1jdHgtbGlzdCB7XG4gIHBhZGRpbmc6IDRweCAwO1xufVxuXG4uZ2RjLWN0eC1hdmF0YXIge1xuICBtaW4td2lkdGg6IDI0cHg7XG4gIHBhZGRpbmctcmlnaHQ6IDZweDtcbn1cblxuLmdkYy1pbnRlcnZpZXctY291bnQge1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IDEycHg7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICBwYWRkaW5nLWxlZnQ6IDhweDtcbn1cblxuLmdkYy1jb3VudC1waWxsLmlzLWhpZ2hsaWdodGVkLXBpbGwge1xuICBvdXRsaW5lOiAycHggc29saWQgI2NhOGEwNDtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBIYXJtb25pemVkIE1vZGVsRm9sZGVyIHRyZWUgbm9kZSBmb3IgdGhlIEludGVydmlldyB2aWV3J3MgR2VuZXJpYyBEaWFjaHJvbmljXG4gICAgTW9kZWwgZWRpdG9yOlxuICAgIC0gVXNlcyB0aGUgc3R5bGVkIDMtZG90cyBjb250ZXh0IG1lbnUgd2l0aCBoZWFkZXIgJiBpY29ucyAobWF0Y2hpbmcgdGhlXG4gICAgICBpbnRlcnZpZXdzIGxpc3QgYW5kIGFsaWdubWVudCB2aWV3IGRlc2lnbilcbiAgICAtIE9taXRzIHRoZSBjb2xvciBicnVzaCBvbiBNb2RlbCBmb2xkZXJzIChtYXRjaGluZyB0aGUgYWxpZ25tZW50IHZpZXcpXG4gICAgLSBEZWxlZ2F0ZXMgY2F0ZWdvcmllcyB0byBgU2lkZWJhckRpYWNocm9uaWNDYXRlZ29yeWAgKHByZXNlcnZpbmcgYm90aFxuICAgICAgY3VycmVudC1pbnRlcnZpZXcgJiB0b3RhbCBjb3VudCBwaWxscyBhbmQgdGhlaXIgZHJvcGRvd24gbWVudXMpXG4gIC0tPlxuICA8ZGl2XG4gICAgdi1pZj1cIm1vZGVsZm9sZGVyXCJcbiAgICBjbGFzcz1cIm1vZGVsZm9sZGVyLWNvbnRhaW5lclwiXG4gICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vZGVsZm9sZGVyLmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiXG4gICAgOmRhdGEtbW9kZWxmb2xkZXI9XCJtb2RlbGZvbGRlcklkXCJcbiAgPlxuICAgIDxjdXN0b20tZXhwYW5zaW9uLWl0ZW1cbiAgICAgIHYtbW9kZWw9XCJleHBhbmRcIlxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWJvZHlcIlxuICAgID5cbiAgICAgIDx0ZW1wbGF0ZSAjaGVhZGVyPlxuICAgICAgICA8RHJvcFpvbmVcbiAgICAgICAgICBkYXRhPVwiaGVhZGVyXCJcbiAgICAgICAgICBjbGFzcz1cIm1vZGVsZm9sZGVyLWhlYWRlclwiXG4gICAgICAgICAgdHlwZXM9XCJ1cG10L21vZGVsZm9sZGVyXCJcbiAgICAgICAgICBAbW9kZWxmb2xkZXI9XCJkcm9wcGVkTW9kZWxGb2xkZXJcIlxuICAgICAgICA+XG4gICAgICAgICAgPERyYWdFbGVtZW50XG4gICAgICAgICAgICB0eXBlPVwibW9kZWxmb2xkZXJcIlxuICAgICAgICAgICAgOmRhdGE9XCJtb2RlbGZvbGRlcklkXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgIG5hbWU9XCJtZGktZm9sZGVyLW91dGxpbmVcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kZWxmb2xkZXItbmFtZVwiPlxuICAgICAgICAgICAgICB7eyBtb2RlbGZvbGRlck5hbWUgfX1cbiAgICAgICAgICAgICAgPHEtcG9wdXAtZWRpdCB2LW1vZGVsPVwibW9kZWxmb2xkZXJOYW1lXCIgYXV0by1zYXZlIHYtc2xvdD1cInNjb3BlXCI+XG4gICAgICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJzY29wZS52YWx1ZVwiXG4gICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgYXV0b2ZvY3VzXG4gICAgICAgICAgICAgICAgICBjb3VudGVyXG4gICAgICAgICAgICAgICAgICBAZm9jdXM9XCIoJGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS5zZWxlY3QoKVwiXG4gICAgICAgICAgICAgICAgICBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvcS1wb3B1cC1lZGl0PlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgIGljb249XCJtZGktZG90cy12ZXJ0aWNhbFwiXG4gICAgICAgICAgICBjbGFzcz1cImZvbGRlci1tZW51LWJ0blwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1tZW51LW9wZW4nOiBtZW51T3BlbiB9XCJcbiAgICAgICAgICAgIEBjbGljay5zdG9wXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICB2LW1vZGVsPVwibWVudU9wZW5cIlxuICAgICAgICAgICAgICBhbmNob3I9XCJib3R0b20gcmlnaHRcIlxuICAgICAgICAgICAgICBzZWxmPVwidG9wIHJpZ2h0XCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZvbGRlci1jdHgtbWVudVwiIEBjbGljay5zdG9wPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xkZXItY3R4LWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIGVsbGlwc2lzXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgICAgICAgICBuYW1lPVwibWRpLWZvbGRlci1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwiMTVweFwiXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJxLW1yLXhzIHRleHQtcHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZm9sZGVyLWN0eC10aXRsZSBlbGxpcHNpc1wiPnt7IG1vZGVsZm9sZGVyTmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1jbG9zZVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljaz1cIm1lbnVPcGVuID0gZmFsc2VcIlxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDxxLWxpc3QgZGVuc2UgY2xhc3M9XCJmb2xkZXItY3R4LWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIEBjbGljaz1cImFkZEZvbGRlclwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwiZm9sZGVyLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZm9sZGVyLXBsdXMtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwuYWRkRm9sZGVyJykgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICAgICAgICA8cS1pdGVtIGNsaWNrYWJsZSBAY2xpY2s9XCJhZGRDYXRlZ29yeVwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwiZm9sZGVyLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktcGx1cy1ib3gtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwuYWRkQ2F0ZWdvcnknKSB9fVxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWlmPVwibW9kZWxmb2xkZXIucGFyZW50SWRcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14c1wiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIGNsYXNzPVwidGV4dC1uZWdhdGl2ZVwiIEBjbGljaz1cImRlbGV0ZUZvbGRlclwiPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJmb2xkZXItY3R4LWF2YXRhclwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWRlbGV0ZS1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiBjb2xvcj1cIm5lZ2F0aXZlXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwuZGVsZXRlSXRlbScpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICAgICAgICAgIDwvcS1saXN0PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvcS1tZW51PlxuICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgIDwvRHJvcFpvbmU+XG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kZWxmb2xkZXItY2hpbGRyZW5cIj5cbiAgICAgICAgPGRpdiB2LWZvcj1cImYgaW4gbW9kZWxmb2xkZXIuZm9sZGVyc1wiIDprZXk9XCJmLmlkXCI+XG4gICAgICAgICAgPFNpZGViYXJEaWFjaHJvbmljRm9sZGVyXG4gICAgICAgICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICAgICAgICA6bW9kZWxmb2xkZXItaWQ9XCJmLmlkXCJcbiAgICAgICAgICAgIDpjdXJyZW50LWludGVydmlldy1pZD1cImN1cnJlbnRJbnRlcnZpZXdJZCA/PyAnJ1wiXG4gICAgICAgICAgICA6bW9kZT1cIm1vZGUgPz8gJ2ludGVydmlldydcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHYtZm9yPVwiYyBpbiBtb2RlbGZvbGRlci5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXNcIiA6a2V5PVwiYy5pZFwiPlxuICAgICAgICAgIDxTaWRlYmFyRGlhY2hyb25pY0NhdGVnb3J5XG4gICAgICAgICAgICB2LWlmPVwiIWMucGFyZW50SWRcIlxuICAgICAgICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgICAgICAgOmNhdGVnb3J5LWlkPVwiYy5pZFwiXG4gICAgICAgICAgICA6Y3VycmVudC1pbnRlcnZpZXctaWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWQgPz8gJydcIlxuICAgICAgICAgICAgOm1vZGU9XCJtb2RlID8/ICdpbnRlcnZpZXcnXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvY3VzdG9tLWV4cGFuc2lvbi1pdGVtPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnY29tcG9uZW50cy9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbmltcG9ydCBEcm9wWm9uZSBmcm9tICdjb21wb25lbnRzL0Ryb3Bab25lLnZ1ZSdcbmltcG9ydCBEcmFnRWxlbWVudCBmcm9tICdjb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSdcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgU2lkZWJhckRpYWNocm9uaWNDYXRlZ29yeSBmcm9tICcuL1NpZGViYXJEaWFjaHJvbmljQ2F0ZWdvcnkudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1NpZGViYXJEaWFjaHJvbmljRm9sZGVyJ1xufSlcblxuY29uc3QgcHJvcHMgPSB3aXRoRGVmYXVsdHMoZGVmaW5lUHJvcHM8e1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xuICBtb2RlbGZvbGRlcklkOiBzdHJpbmdcbiAgY3VycmVudEludGVydmlld0lkPzogc3RyaW5nXG4gIG1vZGU/OiAnaW50ZXJ2aWV3JyB8ICdnbG9iYWwnXG59PigpLCB7XG4gIGN1cnJlbnRJbnRlcnZpZXdJZDogJycsXG4gIG1vZGU6ICdpbnRlcnZpZXcnXG59KVxuXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5jb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5jb25zdCBoaXN0b3J5ID0gdXNlSGlzdG9yeSgpXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3QgbWVudU9wZW4gPSByZWYoZmFsc2UpXG5cbmNvbnN0IG1vZGVsZm9sZGVyID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0Rm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpKVxuXG5mdW5jdGlvbiBkcm9wcGVkTW9kZWxGb2xkZXIgKGZvbGRlcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKGZvbGRlcklkID09PSBwcm9wcy5tb2RlbGZvbGRlcklkKSByZXR1cm5cbiAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKCdNb3ZlIG1vZGVsIGZvbGRlcicpXG4gIHRyeSB7XG4gICAgc3RvcmUudXBkYXRlTW9kZWxGb2xkZXIoZm9sZGVySWQsIHsgcGFyZW50SWQ6IHByb3BzLm1vZGVsZm9sZGVySWQgfSlcbiAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgdGhyb3cgZXJyXG4gIH1cbn1cblxuY29uc3QgbW9kZWxmb2xkZXJOYW1lID0gY29tcHV0ZWQoe1xuICBnZXQgKCkge1xuICAgIHJldHVybiBtb2RlbGZvbGRlci52YWx1ZSA/IG1vZGVsZm9sZGVyLnZhbHVlLm5hbWUgOiAnJ1xuICB9LFxuICBzZXQgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ1JlbmFtZSBtb2RlbCBmb2xkZXInKVxuICAgIHRyeSB7XG4gICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IG5hbWU6IHZhbHVlIH0pXG4gICAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgICB0aHJvdyBlcnJcbiAgICB9XG4gIH1cbn0pXG5cbmNvbnN0IGV4cGFuZCA9IGNvbXB1dGVkKHtcbiAgZ2V0ICgpIHtcbiAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5pc0V4cGFuZGVkIDogdHJ1ZVxuICB9LFxuICBzZXQgKGlzRXhwYW5kZWQ6IGJvb2xlYW4pIHtcbiAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IGlzRXhwYW5kZWQgfSlcbiAgfVxufSlcblxuZnVuY3Rpb24gYWRkRm9sZGVyICgpOiB2b2lkIHtcbiAgbWVudU9wZW4udmFsdWUgPSBmYWxzZVxuICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ0FkZCBtb2RlbCBmb2xkZXInKVxuICB0cnkge1xuICAgIHN0b3JlLmFkZE1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIHQoJ2RpYWNocm9uaWNWaWV3cy5kaWFjaHJvbmljTW9kZWwuZGVmYXVsdEZvbGRlck5hbWUnKSlcbiAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgdGhyb3cgZXJyXG4gIH1cbn1cblxuZnVuY3Rpb24gYWRkQ2F0ZWdvcnkgKCk6IHZvaWQge1xuICBtZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGlmICghbW9kZWxmb2xkZXIudmFsdWUpIHJldHVyblxuICBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KGlzdG9yZS5uZXdHRENJZCgpLCBtb2RlbGZvbGRlci52YWx1ZSlcbiAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG59XG5cbmZ1bmN0aW9uIGRlbGV0ZUZvbGRlciAoKTogdm9pZCB7XG4gIG1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgc3RvcmUuZGVsZXRlTW9kZWxGb2xkZXIocHJvcHMubW9kZWxmb2xkZXJJZClcbiAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5tb2RlbGZvbGRlci1jb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5cbi5tb2RlbGZvbGRlci1jaGlsZHJlbiB7XG4gIGxpc3Qtc3R5bGU6IG5vbmU7XG4gIG1pbi13aWR0aDogMjAwcHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGJvcmRlci1sZWZ0OiAxcHggZG90dGVkIGJsYWNrO1xufVxuXG4ubW9kZWxmb2xkZXItbmFtZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMnB4O1xufVxuXG4uZm9sZGVyLW1lbnUtYnRuIHtcbiAgb3BhY2l0eTogMC41NTtcbiAgY29sb3I6ICM0NzU1Njk7XG4gIHRyYW5zaXRpb246IG9wYWNpdHkgMC4xMnMgZWFzZTtcbn1cblxuLm1vZGVsZm9sZGVyLWhlYWRlcjpob3ZlciAuZm9sZGVyLW1lbnUtYnRuLFxuLmZvbGRlci1tZW51LWJ0bi5pcy1tZW51LW9wZW4ge1xuICBvcGFjaXR5OiAxO1xufVxuXG4uZm9sZGVyLWN0eC1tZW51IHtcbiAgbWluLXdpZHRoOiAxODVweDtcbiAgbWF4LXdpZHRoOiAyNDBweDtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbn1cblxuLmZvbGRlci1jdHgtaGVhZGVyIHtcbiAgcGFkZGluZzogNnB4IDhweCA2cHggMTBweDtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGdhcDogNnB4O1xufVxuXG4uZm9sZGVyLWN0eC10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMxZTI5M2I7XG59XG5cbi5mb2xkZXItY3R4LWxpc3Qge1xuICBwYWRkaW5nOiA0cHggMDtcbn1cblxuLmZvbGRlci1jdHgtYXZhdGFyIHtcbiAgbWluLXdpZHRoOiAyNHB4O1xuICBwYWRkaW5nLXJpZ2h0OiA2cHg7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgSGFybW9uaXplZCBHZW5lcmljIERpYWNocm9uaWMgTW9kZWwgcGFuZWwgZm9yIHRoZSBJbnRlcnZpZXcgd29ya3NwYWNlOlxuICAgIHByZXNlcnZlcyBhbGwgb3JpZ2luYWwgY2FwYWJpbGl0aWVzIChmb2xkZXJzLCBjYXRlZ29yaWVzLCBjdXJyZW50L3RvdGFsXG4gICAgY291bnQgcGlsbHMgd2l0aCBkcm9wZG93biBtZW51cywgZHJhZy1hbmQtZHJvcCwgaW5saW5lIHJlbmFtZSwgYWRkIGJ1dHRvbilcbiAgICB3aGlsZSBhZG9wdGluZyB0aGUgdW5pZmllZCBkZXNpZ24gKFN5bmNocm9uaWNDb2xvclBpY2tlciBvbiBob3Zlciwgc3R5bGVkXG4gICAgMy1kb3RzIGNvbnRleHQgbWVudXMsIGF0b21pYyBVbmRvL1JlZG8pLlxuICAtLT5cbiAgPGRpdlxuICAgIHYtaWY9XCJwcm9qZWN0XCJcbiAgICA6a2V5PVwicHJvamVjdElkXCJcbiAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcy1jb250YWluZXJcIlxuICAgIDpkYXRhLXByb2plY3Q9XCJwcm9qZWN0SWRcIlxuICA+XG4gICAgPGRpdiBjbGFzcz1cInRleHQtYm9sZFwiPnt7IHRpdGxlIH19PC9kaXY+XG5cbiAgICA8U2lkZWJhckRpYWNocm9uaWNGb2xkZXJcbiAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgIDptb2RlbGZvbGRlci1pZD1cInByb2plY3QubW9kZWxmb2xkZXIuaWRcIlxuICAgICAgOmN1cnJlbnQtaW50ZXJ2aWV3LWlkPVwiY3VycmVudEludGVydmlld0lkID8/ICcnXCJcbiAgICAgIDptb2RlPVwibW9kZSA/PyAnaW50ZXJ2aWV3J1wiXG4gICAgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZmxhdFxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtYWRkXCJcbiAgICAgIGRlbnNlXG4gICAgICBzaXplPVwieHNcIlxuICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLmRpYWNocm9uaWNNb2RlbC5hZGRDYXRlZ29yeVRvb2x0aXAnKVwiXG4gICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgbm8tY2Fwc1xuICAgICAgQGNsaWNrPVwiYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeSgpXCJcbiAgICAvPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCBTaWRlYmFyRGlhY2hyb25pY0ZvbGRlciBmcm9tICcuL1NpZGViYXJEaWFjaHJvbmljRm9sZGVyLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTaWRlYmFyRGlhY2hyb25pY01vZGVsJ1xufSlcblxuY29uc3QgcHJvcHMgPSB3aXRoRGVmYXVsdHMoZGVmaW5lUHJvcHM8e1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xuICBjdXJyZW50SW50ZXJ2aWV3SWQ/OiBzdHJpbmdcbiAgdGl0bGU/OiBzdHJpbmdcbiAgLyoqIERpc3BsYXkgbW9kZTogYCdpbnRlcnZpZXcnYCAoZHVhbCBjb3VudCBwaWxscyB3aXRoIG1lbnVzKSBvciBgJ2dsb2JhbCdgIChzaW5nbGUgaGlnaGxpZ2h0IHBpbGwpLiAqL1xuICBtb2RlPzogJ2ludGVydmlldycgfCAnZ2xvYmFsJ1xufT4oKSwge1xuICBjdXJyZW50SW50ZXJ2aWV3SWQ6ICcnLFxuICB0aXRsZTogJycsXG4gIG1vZGU6ICdpbnRlcnZpZXcnXG59KVxuXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5jb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmFjdGl2YXRlUHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKVxuXG5mdW5jdGlvbiBhZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5ICgpOiB2b2lkIHtcbiAgaWYgKHByb2plY3QudmFsdWUpIHtcbiAgICBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KFxuICAgICAgaXN0b3JlLm5ld0dEQ0lkKCksXG4gICAgICBwcm9qZWN0LnZhbHVlLm1vZGVsZm9sZGVyXG4gICAgKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9XG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgd2lkdGg6IDEwMCU7XG59XG5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtYWRkIHtcbiAgYWxpZ24taXRlbXM6IGVuZDtcbiAgcGFkZGluZy1yaWdodDogMjBweDtcbn1cbjwvc3R5bGU+XG4iLCJpbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcblxuLyoqXG4gKiBDbGVhbmx5IGFuZCBhdG9taWNhbGx5IGRlbGV0ZXMgYW4gaW50ZXJ2aWV3IGFuZCBldmVyeSBkZXBlbmRlbnQgUGluaWEgT1JNXG4gKiByZWNvcmQgKGRlc2NyaXB0ZW1zLCBqdXN0aWZpY2F0aW9ucywgc3BlY2lmaWMgc3luY2hyb25pYyBjYXRlZ29yaWVzIGFuZFxuICogbW9kZWxzLCBkaWFjaHJvbmljIGFzc29jaWF0aW9ucywgbW9tZW50cywgYW5hbHlzaXMsIGFubm90YXRpb25zLCBhbmQgdGhlXG4gKiBpbnRlcnZpZXcgaXRzZWxmKSBpbnNpZGUgYSBzaW5nbGUgYHBpbmlhSGlzdG9yeWAgdHJhbnNhY3Rpb24uXG4gKlxuICogVGhpcyBhdm9pZHMgdGhlIG9ycGhhbiByZWNvcmRzIGxlZnQgYmVoaW5kIGJ5IGBwcm9qZWN0U3RvcmUuZGVsZXRlSW50ZXJ2aWV3YFxuICogKHdoZXJlIGBBbmFseXNpcy5yb290TW9tZW50YCwgYE1vbWVudC5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbGAsXG4gKiBgTW9tZW50Lmp1c3RpZmljYXRpb25gLCBgRGlhY2hyb25pY0Fzc29jaWF0aW9uYCwgYW5kXG4gKiBgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuanVzdGlmaWNhdGlvbmAgZG8gbm90IGNhc2NhZGUpIGFuZCBndWFyYW50ZWVzXG4gKiBzaW5nbGUtc3RlcCBVbmRvL1JlZG8gcmVzdG9yYXRpb24gYWNyb3NzIGFsbCB2aWV3cy5cbiAqXG4gKiBAcGFyYW0gaW50ZXJ2aWV3SWQgLSBJZGVudGlmaWVyIG9mIHRoZSBpbnRlcnZpZXcgdG8gZGVsZXRlLlxuICogQHJldHVybnMgYHRydWVgIGlmIHRoZSBpbnRlcnZpZXcgZXhpc3RlZCBhbmQgd2FzIGRlbGV0ZWQsIGBmYWxzZWAgb3RoZXJ3aXNlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlSW50ZXJ2aWV3QXRvbWljYWxseSAoaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbiAgY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG5cbiAgY29uc3QgaW50ZXJ2aWV3ID0gc3RvcmUuZ2V0SW50ZXJ2aWV3KGludGVydmlld0lkKVxuICBpZiAoIWludGVydmlldykgcmV0dXJuIGZhbHNlXG5cbiAgY29uc3QgYW5hbHlzZXMgPSByZXBvLkFuYWx5c2lzLndoZXJlKCdpbnRlcnZpZXdJZCcsIGludGVydmlld0lkKS5nZXQoKVxuICBjb25zdCBhbmFseXNpc0lkcyA9IG5ldyBTZXQoYW5hbHlzZXMubWFwKChhKSA9PiBhLmlkKSlcblxuICAvLyBDb2xsZWN0IGFsbCBtb21lbnRzIGJlbG9uZ2luZyB0byB0aGlzIGludGVydmlldyAoZWl0aGVyIHZpYSBpbnRlcnZpZXdJZCBvciBhbmFseXNpc0lkKVxuICBjb25zdCBtb21lbnRJZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgbW9tZW50IG9mIHJlcG8uTW9tZW50LndoZXJlKCdpbnRlcnZpZXdJZCcsIGludGVydmlld0lkKS5nZXQoKSkge1xuICAgIG1vbWVudElkU2V0LmFkZChtb21lbnQuaWQpXG4gIH1cbiAgZm9yIChjb25zdCBhbmFseXNpc0lkIG9mIGFuYWx5c2lzSWRzKSB7XG4gICAgZm9yIChjb25zdCBtb21lbnQgb2YgcmVwby5Nb21lbnQud2hlcmUoJ2FuYWx5c2lzSWQnLCBhbmFseXNpc0lkKS5nZXQoKSkge1xuICAgICAgbW9tZW50SWRTZXQuYWRkKG1vbWVudC5pZClcbiAgICB9XG4gIH1cbiAgLy8gSW5jbHVkZSBhbnkgbmVzdGVkIGNoaWxkIG1vbWVudHMgd2hvc2UgcGFyZW50IGlzIGluIG1vbWVudElkU2V0XG4gIGxldCBhZGRlZE5lc3RlZCA9IHRydWVcbiAgd2hpbGUgKGFkZGVkTmVzdGVkKSB7XG4gICAgYWRkZWROZXN0ZWQgPSBmYWxzZVxuICAgIGZvciAoY29uc3QgbW9tZW50IG9mIHJlcG8uTW9tZW50LmdldCgpKSB7XG4gICAgICBpZiAobW9tZW50LnBhcmVudElkICYmIG1vbWVudElkU2V0Lmhhcyhtb21lbnQucGFyZW50SWQpICYmICFtb21lbnRJZFNldC5oYXMobW9tZW50LmlkKSkge1xuICAgICAgICBtb21lbnRJZFNldC5hZGQobW9tZW50LmlkKVxuICAgICAgICBhZGRlZE5lc3RlZCA9IHRydWVcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBDb2xsZWN0IGFsbCBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbHMgYXR0YWNoZWQgdG8gdGhvc2UgbW9tZW50c1xuICBjb25zdCBzc21JZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3Qgc3NtIG9mIHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwuZ2V0KCkpIHtcbiAgICBpZiAoc3NtLm1vbWVudElkICYmIG1vbWVudElkU2V0Lmhhcyhzc20ubW9tZW50SWQpKSB7XG4gICAgICBzc21JZFNldC5hZGQoc3NtLmlkKVxuICAgIH1cbiAgfVxuXG4gIC8vIENvbGxlY3QgYWxsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3JpZXMgYmVsb25naW5nIHRvIHRob3NlIG1vZGVscyBvciBpbnRlcnZpZXdcbiAgY29uc3Qgc3NjSWRTZXQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICBmb3IgKGNvbnN0IHNzYyBvZiByZXBvLlNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LmdldCgpKSB7XG4gICAgaWYgKFxuICAgICAgc3NjLmludGVydmlld0lkID09PSBpbnRlcnZpZXdJZCB8fFxuICAgICAgKHNzYy5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkICYmIHNzbUlkU2V0Lmhhcyhzc2Muc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZCkpXG4gICAgKSB7XG4gICAgICBzc2NJZFNldC5hZGQoc3NjLmlkKVxuICAgIH1cbiAgfVxuXG4gIC8vIENvbGxlY3QgYWxsIEp1c3RpZmljYXRpb25zIGF0dGFjaGVkIHRvIGRlbGV0ZWQgbW9tZW50cyBvciBTU0NzXG4gIGNvbnN0IGp1c3RpZmljYXRpb25JZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QganVzdGlmaWNhdGlvbiBvZiByZXBvLkp1c3RpZmljYXRpb24uZ2V0KCkpIHtcbiAgICBpZiAoXG4gICAgICBqdXN0aWZpY2F0aW9uLnBhcmVudElkICYmXG4gICAgICAobW9tZW50SWRTZXQuaGFzKGp1c3RpZmljYXRpb24ucGFyZW50SWQpIHx8IHNzY0lkU2V0LmhhcyhqdXN0aWZpY2F0aW9uLnBhcmVudElkKSlcbiAgICApIHtcbiAgICAgIGp1c3RpZmljYXRpb25JZFNldC5hZGQoanVzdGlmaWNhdGlvbi5pZClcbiAgICB9XG4gIH1cblxuICAvLyBDb2xsZWN0IGFsbCBEZXNjcmlwdGVtcyBhdHRhY2hlZCB0byB0aGlzIGludGVydmlldyBvciB0byBkZWxldGVkIGp1c3RpZmljYXRpb25zXG4gIGNvbnN0IGRlc2NyaXB0ZW1JZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgZGVzY3JpcHRlbSBvZiByZXBvLkRlc2NyaXB0ZW0uZ2V0KCkpIHtcbiAgICBpZiAoXG4gICAgICBkZXNjcmlwdGVtLmludGVydmlld0lkID09PSBpbnRlcnZpZXdJZCB8fFxuICAgICAgKGRlc2NyaXB0ZW0uanVzdGlmaWNhdGlvbklkICYmIGp1c3RpZmljYXRpb25JZFNldC5oYXMoZGVzY3JpcHRlbS5qdXN0aWZpY2F0aW9uSWQpKVxuICAgICkge1xuICAgICAgZGVzY3JpcHRlbUlkU2V0LmFkZChkZXNjcmlwdGVtLmlkKVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxhYmVsID0gaW50ZXJ2aWV3LmxhYmVsIHx8IGludGVydmlldy5pZFxuICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oYERlbGV0ZSBpbnRlcnZpZXcgJHtsYWJlbH1gKVxuICB0cnkge1xuICAgIC8vIDEuIExlYWYgZGVzY3JpcHRlbXNcbiAgICBmb3IgKGNvbnN0IGlkIG9mIGRlc2NyaXB0ZW1JZFNldCkge1xuICAgICAgcmVwby5EZXNjcmlwdGVtLndoZXJlKCdpZCcsIGlkKS5kZWxldGUoKVxuICAgIH1cbiAgICAvLyAyLiBKdXN0aWZpY2F0aW9uc1xuICAgIGZvciAoY29uc3QgaWQgb2YganVzdGlmaWNhdGlvbklkU2V0KSB7XG4gICAgICByZXBvLkp1c3RpZmljYXRpb24ud2hlcmUoJ2lkJywgaWQpLmRlbGV0ZSgpXG4gICAgfVxuICAgIC8vIDMuIFNwZWNpZmljIHN5bmNocm9uaWMgY2F0ZWdvcmllc1xuICAgIGZvciAoY29uc3QgaWQgb2Ygc3NjSWRTZXQpIHtcbiAgICAgIHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkud2hlcmUoJ2lkJywgaWQpLmRlbGV0ZSgpXG4gICAgfVxuICAgIC8vIDQuIFNwZWNpZmljIHN5bmNocm9uaWMgbW9kZWxzXG4gICAgZm9yIChjb25zdCBpZCBvZiBzc21JZFNldCkge1xuICAgICAgcmVwby5TcGVjaWZpY1N5bmNocm9uaWNNb2RlbC53aGVyZSgnaWQnLCBpZCkuZGVsZXRlKClcbiAgICB9XG4gICAgLy8gNS4gRGlhY2hyb25pYyBhc3NvY2lhdGlvbnMgKG1vbWVudCA8LT4gR0RDKVxuICAgIHJlcG8uRGlhY2hyb25pY0Fzc29jaWF0aW9uLndoZXJlKChhc3NvYykgPT4ge1xuICAgICAgY29uc3QgbUlkID0gKGFzc29jIGFzIHVua25vd24gYXMgeyBtb21lbnRJZD86IHN0cmluZyB9KS5tb21lbnRJZFxuICAgICAgcmV0dXJuIEJvb2xlYW4obUlkICYmIG1vbWVudElkU2V0LmhhcyhtSWQpKVxuICAgIH0pLmRlbGV0ZSgpXG4gICAgLy8gNi4gTW9tZW50c1xuICAgIGZvciAoY29uc3QgbW9tZW50SWQgb2YgbW9tZW50SWRTZXQpIHtcbiAgICAgIHJlcG8uTW9tZW50LndoZXJlKCdpZCcsIG1vbWVudElkKS5kZWxldGUoKVxuICAgIH1cbiAgICAvLyA3LiBBbmFseXNlcyAmIGFubm90YXRpb25zXG4gICAgZm9yIChjb25zdCBhbmFseXNpc0lkIG9mIGFuYWx5c2lzSWRzKSB7XG4gICAgICByZXBvLkFuYWx5c2lzLndoZXJlKCdpZCcsIGFuYWx5c2lzSWQpLmRlbGV0ZSgpXG4gICAgfVxuICAgIHJlcG8uQW5ub3RhdGlvbi53aGVyZSgnaW50ZXJ2aWV3SWQnLCBpbnRlcnZpZXdJZCkuZGVsZXRlKClcbiAgICAvLyA4LiBGaW5hbGx5IHRoZSBJbnRlcnZpZXcgaXRzZWxmXG4gICAgcmVwby5JbnRlcnZpZXcud2hlcmUoJ2lkJywgaW50ZXJ2aWV3SWQpLmRlbGV0ZSgpXG5cbiAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIHtcbiAgICAgIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgfVxuICAgIHRocm93IGVyclxuICB9XG5cbiAgLy8gQ2xlYXIgYW55IFVJIHNlbGVjdGlvbiBwb2ludGluZyB0byBkZWxldGVkIGVudGl0aWVzXG4gIGlmIChpc3RvcmUuZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCAmJiBzc21JZFNldC5oYXMoaXN0b3JlLmVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQpKSB7XG4gICAgaXN0b3JlLnNldEVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQoJycpXG4gIH1cbiAgaWYgKGlzdG9yZS5oaWdobGlnaHRlZE1vbWVudElkICYmIG1vbWVudElkU2V0Lmhhcyhpc3RvcmUuaGlnaGxpZ2h0ZWRNb21lbnRJZCkpIHtcbiAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZCgnJylcbiAgfVxuICBpZiAoaXN0b3JlLmhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkICYmIGRlc2NyaXB0ZW1JZFNldC5oYXMoaXN0b3JlLmhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkKSkge1xuICAgIGlzdG9yZS5oaWdobGlnaHRlZERlc2NyaXB0ZW1JZCA9ICcnXG4gIH1cblxuICByZXR1cm4gdHJ1ZVxufVxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgQ29tcGFjdCBtb2RhbCB3aWRnZXQgdG8gZWRpdCBhbiBJbnRlcnZpZXcncyBlZGl0YWJsZSBtZXRhZGF0YSBmaWVsZHNcbiAgICAobmFtZSwgcGFydGljaXBhbnQsIGFuZCBkYXRlKSwgcGVyc2lzdGVkIHZpYSBhIHNpbmdsZSBhdG9taWMgcGluaWFIaXN0b3J5XG4gICAgdHJhbnNhY3Rpb24gZm9yIGNsZWFuIFVuZG8vUmVkby5cbiAgLS0+XG4gIDxxLWRpYWxvZ1xuICAgIDptb2RlbC12YWx1ZT1cIm1vZGVsVmFsdWVcIlxuICAgIEB1cGRhdGU6bW9kZWwtdmFsdWU9XCJlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsICRldmVudClcIlxuICA+XG4gICAgPHEtY2FyZCBjbGFzcz1cImludGVydmlldy1tZXRhZGF0YS1kaWFsb2dcIj5cbiAgICAgIDxxLWNhcmQtc2VjdGlvbiBjbGFzcz1cImltZC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIHEtZ3V0dGVyLXhzIG1pbi13LTBcIj5cbiAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY2FyZC1hY2NvdW50LWRldGFpbHMtb3V0bGluZVwiIHNpemU9XCIxOHB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtc3VidGl0bGUyIHRleHQtd2VpZ2h0LWJvbGQgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLm1ldGFkYXRhRGlhbG9nVGl0bGUnKSB9fVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxxLWJ0biBmbGF0IGRlbnNlIHJvdW5kIHNpemU9XCJ4c1wiIGljb249XCJtZGktY2xvc2VcIiBAY2xpY2s9XCJjbG9zZVwiIC8+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJxLXB0LXNtIHEtcGItc20gcS1ndXR0ZXItc21cIj5cbiAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICB2LW1vZGVsPVwiZHJhZnQubmFtZVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGF1dG9mb2N1c1xuICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmZpZWxkTmFtZScpXCJcbiAgICAgICAgICBAa2V5dXAuZW50ZXI9XCJzYXZlXCJcbiAgICAgICAgLz5cblxuICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgIHYtbW9kZWw9XCJkcmFmdC5wYXJ0aWNpcGFudE5hbWVcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5maWVsZFBhcnRpY2lwYW50JylcIlxuICAgICAgICAgIEBrZXl1cC5lbnRlcj1cInNhdmVcIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cImRyYWZ0LmRhdGVcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5maWVsZERhdGUnKVwiXG4gICAgICAgICAgQGtleXVwLmVudGVyPVwic2F2ZVwiXG4gICAgICAgIC8+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1jYXJkLWFjdGlvbnMgYWxpZ249XCJyaWdodFwiIGNsYXNzPVwicS1weC1tZCBxLXBiLXNtXCI+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIGZsYXRcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBjb2xvcj1cImdyZXktN1wiXG4gICAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5jYW5jZWwnKVwiXG4gICAgICAgICAgQGNsaWNrPVwiY2xvc2VcIlxuICAgICAgICAvPlxuICAgICAgICA8cS1idG5cbiAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLm9rJylcIlxuICAgICAgICAgIEBjbGljaz1cInNhdmVcIlxuICAgICAgICAvPlxuICAgICAgPC9xLWNhcmQtYWN0aW9ucz5cbiAgICA8L3EtY2FyZD5cbiAgPC9xLWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyByZWFjdGl2ZSwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0ludGVydmlld01ldGFkYXRhRGlhbG9nJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIG1vZGVsVmFsdWU6IGJvb2xlYW5cbiAgcHJvamVjdElkOiBzdHJpbmdcbiAgaW50ZXJ2aWV3SWQ6IHN0cmluZ1xufT4oKVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3VwZGF0ZTptb2RlbFZhbHVlJywgdmFsdWU6IGJvb2xlYW4pOiB2b2lkXG59PigpXG5cbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbmNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCBkcmFmdCA9IHJlYWN0aXZlKHtcbiAgbmFtZTogJycsXG4gIHBhcnRpY2lwYW50TmFtZTogJycsXG4gIGRhdGU6ICcnXG59KVxuXG53YXRjaChcbiAgKCkgPT4gW3Byb3BzLm1vZGVsVmFsdWUsIHByb3BzLmludGVydmlld0lkXSBhcyBjb25zdCxcbiAgKFtvcGVuLCBpZF0pID0+IHtcbiAgICBpZiAoIW9wZW4gfHwgIWlkKSByZXR1cm5cbiAgICBjb25zdCBpbnRlcnZpZXcgPSBzdG9yZS5nZXRJbnRlcnZpZXcoaWQpXG4gICAgaWYgKCFpbnRlcnZpZXcpIHJldHVyblxuICAgIGRyYWZ0Lm5hbWUgPSBpbnRlcnZpZXcubmFtZSB8fCAnJ1xuICAgIGRyYWZ0LnBhcnRpY2lwYW50TmFtZSA9IGludGVydmlldy5wYXJ0aWNpcGFudE5hbWUgfHwgJydcbiAgICBkcmFmdC5kYXRlID0gaW50ZXJ2aWV3LmRhdGUgfHwgJydcbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG5mdW5jdGlvbiBjbG9zZSAoKTogdm9pZCB7XG4gIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgZmFsc2UpXG59XG5cbmZ1bmN0aW9uIHNhdmUgKCk6IHZvaWQge1xuICBjb25zdCBpbnRlcnZpZXcgPSBwcm9wcy5pbnRlcnZpZXdJZCA/IHN0b3JlLmdldEludGVydmlldyhwcm9wcy5pbnRlcnZpZXdJZCkgOiBudWxsXG4gIGlmICghaW50ZXJ2aWV3KSB7XG4gICAgY2xvc2UoKVxuICAgIHJldHVyblxuICB9XG5cbiAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGBVcGRhdGUgbWV0YWRhdGEgb24gJHtpbnRlcnZpZXcubGFiZWwgfHwgaW50ZXJ2aWV3LmlkfWApXG4gIHRyeSB7XG4gICAgc3RvcmUudXBkYXRlRWxlbWVudChpbnRlcnZpZXcsIHtcbiAgICAgIG5hbWU6IGRyYWZ0Lm5hbWUudHJpbSgpLFxuICAgICAgcGFydGljaXBhbnROYW1lOiBkcmFmdC5wYXJ0aWNpcGFudE5hbWUudHJpbSgpLFxuICAgICAgZGF0ZTogZHJhZnQuZGF0ZS50cmltKClcbiAgICB9KVxuICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3Blbikge1xuICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICB9XG4gICAgdGhyb3cgZXJyXG4gIH1cbiAgY2xvc2UoKVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uaW50ZXJ2aWV3LW1ldGFkYXRhLWRpYWxvZyB7XG4gIHdpZHRoOiAzNjBweDtcbiAgbWF4LXdpZHRoOiA5MnZ3O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xufVxuXG4uaW1kLWhlYWRlciB7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTJlOGYwO1xuICBwYWRkaW5nOiA4cHggMTBweCA4cHggMTRweDtcbn1cblxuLm1pbi13LTAge1xuICBtaW4td2lkdGg6IDA7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUmVkZXNpZ25lZCBJbnRlcnZpZXcgY3JlYXRpb24gZGlhbG9nIG1hdGNoaW5nIHRoZSBoYXJtb25pemVkIHVQTVQgVjIgc3R5bGU6XG4gICAgY29sbGVjdHMgaW50ZXJ2aWV3IG1ldGFkYXRhIChuYW1lKiwgcGFydGljaXBhbnQsIGRhdGUsIG9wdGlvbmFsIG5vdGUpIGFuZFxuICAgIHRyYW5zY3JpcHQgdGV4dCAodmlhIGRpcmVjdCBwYXN0ZSwgZmlsZSBwaWNrZXIgYnV0dG9uLCBvciBkcmFnLWFuZC1kcm9wIG9mXG4gICAgYSB0ZXh0IGZpbGUpLCBhbmQgY3JlYXRlcyB0aGUgaW50ZXJ2aWV3ICsgaW5pdGlhbCBBbmFseXNpcy9Nb21lbnQgYXRvbWljYWxseVxuICAgIGluc2lkZSBhIHNpbmdsZSBgcGluaWFIaXN0b3J5YCB0cmFuc2FjdGlvbiBmb3IgY2xlYW4gVW5kby9SZWRvLlxuICAtLT5cbiAgPHEtZGlhbG9nXG4gICAgOm1vZGVsLXZhbHVlPVwibW9kZWxWYWx1ZVwiXG4gICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cIm9uRGlhbG9nVG9nZ2xlXCJcbiAgPlxuICAgIDxxLWNhcmQgY2xhc3M9XCJpbnRlcnZpZXctY3JlYXRlLWRpYWxvZ1wiPlxuICAgICAgPHEtY2FyZC1zZWN0aW9uIGNsYXNzPVwiaWNkLWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgcS1ndXR0ZXIteHMgbWluLXctMFwiPlxuICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1jb21tZW50LXBsdXMtb3V0bGluZVwiIHNpemU9XCIxOHB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtc3VidGl0bGUyIHRleHQtd2VpZ2h0LWJvbGQgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmNyZWF0ZURpYWxvZ1RpdGxlJykgfX1cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cS1idG4gZmxhdCBkZW5zZSByb3VuZCBzaXplPVwieHNcIiBpY29uPVwibWRpLWNsb3NlXCIgQGNsaWNrPVwiY2xvc2VcIiAvPlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPHEtZm9ybSBAc3VibWl0LnByZXZlbnQ9XCJjcmVhdGVJbnRlcnZpZXdcIj5cbiAgICAgICAgPHEtY2FyZC1zZWN0aW9uIGNsYXNzPVwicS1wdC1zbSBxLXBiLXNtIHEtZ3V0dGVyLXNtXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktN1wiPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuY3JlYXRlRGlhbG9nU3VidGl0bGUnKSB9fVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBxLWNvbC1ndXR0ZXItc21cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2wtMTIgY29sLXNtLTVcIj5cbiAgICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZHJhZnQubmFtZVwiXG4gICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgICAgICAgIGF1dG9mb2N1c1xuICAgICAgICAgICAgICAgIDpsYWJlbD1cImAke3QoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmZpZWxkTmFtZScpfSAqYFwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2wtMTIgY29sLXNtLTRcIj5cbiAgICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZHJhZnQucGFydGljaXBhbnROYW1lXCJcbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIG91dGxpbmVkXG4gICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZmllbGRQYXJ0aWNpcGFudCcpXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbC0xMiBjb2wtc20tM1wiPlxuICAgICAgICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJkcmFmdC5kYXRlXCJcbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIG91dGxpbmVkXG4gICAgICAgICAgICAgICAgdHlwZT1cImRhdGVcIlxuICAgICAgICAgICAgICAgIHN0YWNrLWxhYmVsXG4gICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZmllbGREYXRlJylcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgICAgdi1tb2RlbD1cImRyYWZ0Lm5vdGVcIlxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG91dGxpbmVkXG4gICAgICAgICAgICBhdXRvZ3Jvd1xuICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZmllbGROb3RlJylcIlxuICAgICAgICAgIC8+XG5cbiAgICAgICAgICA8IS0tIFRyYW5zY3JpcHQgdGV4dCBhcmVhIHdpdGggZmlsZSBvcGVuIGJ1dHRvbiArIGRyYWctYW5kLWRyb3AgLS0+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgY2xhc3M9XCJpY2QtdGV4dC1zZWN0aW9uXCJcbiAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWZpbGUtZHJhZ292ZXInOiBpc0ZpbGVEcmFnT3ZlciB9XCJcbiAgICAgICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwiaXNGaWxlRHJhZ092ZXIgPSB0cnVlXCJcbiAgICAgICAgICAgIEBkcmFnbGVhdmU9XCJpc0ZpbGVEcmFnT3ZlciA9IGZhbHNlXCJcbiAgICAgICAgICAgIEBkcm9wLnByZXZlbnQ9XCJvbkZpbGVEcm9wXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1tYi14cyBxLWd1dHRlci14c1wiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci14cyBtaW4tdy0wXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtbWVkaXVtIHRleHQtZ3JleS04XCI+XG4gICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5maWVsZFRleHQnKSB9fVxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8cS1iYWRnZVxuICAgICAgICAgICAgICAgICAgdi1pZj1cImxvYWRlZEZpbGVOYW1lXCJcbiAgICAgICAgICAgICAgICAgIGNvbG9yPVwiYmx1ZS0xXCJcbiAgICAgICAgICAgICAgICAgIHRleHQtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZWxsaXBzaXMgaWNkLWZpbGUtYmFkZ2VcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1maWxlLWRvY3VtZW50LW91dGxpbmVcIiBzaXplPVwiMTJweFwiIGNsYXNzPVwicS1tci14c1wiIC8+XG4gICAgICAgICAgICAgICAgICB7eyBsb2FkZWRGaWxlTmFtZSB9fVxuICAgICAgICAgICAgICAgIDwvcS1iYWRnZT5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1maWxlLXVwbG9hZC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInEtcHgtc20gdGV4dC13ZWlnaHQtbWVkaXVtIGljZC1vcGVuLWZpbGUtYnRuXCJcbiAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5vcGVuVGV4dEZpbGUnKVwiXG4gICAgICAgICAgICAgICAgQGNsaWNrPVwidHJpZ2dlckZpbGVQaWNrZXJcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICByZWY9XCJmaWxlSW5wdXRSZWZcIlxuICAgICAgICAgICAgICAgIHR5cGU9XCJmaWxlXCJcbiAgICAgICAgICAgICAgICBhY2NlcHQ9XCIudHh0LC5tZCwuY3N2LC50c3YsdGV4dC8qXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImljZC1oaWRkZW4taW5wdXRcIlxuICAgICAgICAgICAgICAgIEBjaGFuZ2U9XCJvbkZpbGVJbnB1dENoYW5nZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgdi1tb2RlbD1cImRyYWZ0LnRleHRcIlxuICAgICAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICB0eXBlPVwidGV4dGFyZWFcIlxuICAgICAgICAgICAgICA6cm93cz1cIjhcIlxuICAgICAgICAgICAgICA6cGxhY2Vob2xkZXI9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5maWVsZFRleHRQbGFjZWhvbGRlcicpXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJpY2QtdGV4dGFyZWFcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiB0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTYgcS1tdC14c1wiPlxuICAgICAgICAgICAgICA8c3Bhbj57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5kcm9wRmlsZUhpbnQnKSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gdi1pZj1cImRyYWZ0LnRleHQubGVuZ3RoID4gMFwiPlxuICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmNoYXJDb3VudCcsIHsgY291bnQ6IGRyYWZ0LnRleHQubGVuZ3RoIH0pIH19XG4gICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICAgIDxxLWNhcmQtYWN0aW9ucyBhbGlnbj1cInJpZ2h0XCIgY2xhc3M9XCJxLXB4LW1kIHEtcGItc20gaWNkLWFjdGlvbnNcIj5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICBjb2xvcj1cImdyZXktN1wiXG4gICAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLmNhbmNlbCcpXCJcbiAgICAgICAgICAgIEBjbGljaz1cImNsb3NlXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHR5cGU9XCJzdWJtaXRcIlxuICAgICAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgIGljb249XCJtZGktcGx1c1wiXG4gICAgICAgICAgICA6ZGlzYWJsZT1cIiFjYW5DcmVhdGVcIlxuICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuY3JlYXRlQWN0aW9uJylcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvcS1jYXJkLWFjdGlvbnM+XG4gICAgICA8L3EtZm9ybT5cbiAgICA8L3EtY2FyZD5cbiAgPC9xLWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgcmVhY3RpdmUsIHJlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VRdWFzYXIgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0ludGVydmlld0NyZWF0ZURpYWxvZydcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICBtb2RlbFZhbHVlOiBib29sZWFuXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndXBkYXRlOm1vZGVsVmFsdWUnLCB2YWx1ZTogYm9vbGVhbik6IHZvaWRcbiAgKGU6ICdjcmVhdGVkJywgaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IHZvaWRcbn0+KClcblxuY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IGZpbGVJbnB1dFJlZiA9IHJlZjxIVE1MSW5wdXRFbGVtZW50IHwgbnVsbD4obnVsbClcbmNvbnN0IGxvYWRlZEZpbGVOYW1lID0gcmVmKCcnKVxuY29uc3QgaXNGaWxlRHJhZ092ZXIgPSByZWYoZmFsc2UpXG5cbmNvbnN0IGRyYWZ0ID0gcmVhY3RpdmUoe1xuICBuYW1lOiAnJyxcbiAgcGFydGljaXBhbnROYW1lOiAnJyxcbiAgZGF0ZTogJycsXG4gIG5vdGU6ICcnLFxuICB0ZXh0OiAnJ1xufSlcblxuY29uc3QgY2FuQ3JlYXRlID0gY29tcHV0ZWQoKCkgPT5cbiAgZHJhZnQubmFtZS50cmltKCkubGVuZ3RoID4gMCAmJiBkcmFmdC50ZXh0LnRyaW0oKS5sZW5ndGggPiAwXG4pXG5cbmZ1bmN0aW9uIHJlc2V0RHJhZnQgKCk6IHZvaWQge1xuICBjb25zdCBleGlzdGluZ0NvdW50ID0gcHJvcHMucHJvamVjdElkXG4gICAgPyBzdG9yZS5nZXRJbnRlcnZpZXdzQnlQcm9qZWN0KHByb3BzLnByb2plY3RJZCkubGVuZ3RoXG4gICAgOiAwXG4gIGRyYWZ0Lm5hbWUgPSBgSW50ZXJ2aWV3ICR7ZXhpc3RpbmdDb3VudCArIDF9YFxuICBkcmFmdC5wYXJ0aWNpcGFudE5hbWUgPSAnJ1xuICBkcmFmdC5kYXRlID0gbmV3IERhdGUoKS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDEwKVxuICBkcmFmdC5ub3RlID0gJydcbiAgZHJhZnQudGV4dCA9ICcnXG4gIGxvYWRlZEZpbGVOYW1lLnZhbHVlID0gJydcbiAgaXNGaWxlRHJhZ092ZXIudmFsdWUgPSBmYWxzZVxuICBpZiAoZmlsZUlucHV0UmVmLnZhbHVlKSB7XG4gICAgZmlsZUlucHV0UmVmLnZhbHVlLnZhbHVlID0gJydcbiAgfVxufVxuXG53YXRjaChcbiAgKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSxcbiAgKG9wZW4pID0+IHtcbiAgICBpZiAob3Blbikge1xuICAgICAgcmVzZXREcmFmdCgpXG4gICAgfVxuICB9XG4pXG5cbmZ1bmN0aW9uIG9uRGlhbG9nVG9nZ2xlICh2YWw6IGJvb2xlYW4pOiB2b2lkIHtcbiAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCB2YWwpXG59XG5cbmZ1bmN0aW9uIGNsb3NlICgpOiB2b2lkIHtcbiAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBmYWxzZSlcbn1cblxuZnVuY3Rpb24gdHJpZ2dlckZpbGVQaWNrZXIgKCk6IHZvaWQge1xuICBmaWxlSW5wdXRSZWYudmFsdWU/LmNsaWNrKClcbn1cblxuZnVuY3Rpb24gbG9hZFRleHRGaWxlIChmaWxlOiBGaWxlKTogdm9pZCB7XG4gIGNvbnN0IHJlYWRlciA9IG5ldyBGaWxlUmVhZGVyKClcbiAgcmVhZGVyLm9ubG9hZCA9ICgpID0+IHtcbiAgICBkcmFmdC50ZXh0ID0gdHlwZW9mIHJlYWRlci5yZXN1bHQgPT09ICdzdHJpbmcnID8gcmVhZGVyLnJlc3VsdCA6ICcnXG4gICAgbG9hZGVkRmlsZU5hbWUudmFsdWUgPSBmaWxlLm5hbWVcbiAgfVxuICByZWFkZXIub25lcnJvciA9ICgpID0+IHtcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ25lZ2F0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmZpbGVSZWFkRXJyb3InLCB7XG4gICAgICAgIG1lc3NhZ2U6IHJlYWRlci5lcnJvcj8ubWVzc2FnZSB8fCAnVW5rbm93biBlcnJvcidcbiAgICAgIH0pXG4gICAgfSlcbiAgfVxuICByZWFkZXIucmVhZEFzVGV4dChmaWxlKVxufVxuXG5mdW5jdGlvbiBvbkZpbGVJbnB1dENoYW5nZSAoZXZlbnQ6IEV2ZW50KTogdm9pZCB7XG4gIGNvbnN0IGlucHV0ID0gZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsXG4gIGNvbnN0IGZpbGUgPSBpbnB1dD8uZmlsZXM/LlswXVxuICBpZiAoZmlsZSkge1xuICAgIGxvYWRUZXh0RmlsZShmaWxlKVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRmlsZURyb3AgKGV2ZW50OiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgaXNGaWxlRHJhZ092ZXIudmFsdWUgPSBmYWxzZVxuICBjb25zdCBmaWxlID0gZXZlbnQuZGF0YVRyYW5zZmVyPy5maWxlcz8uWzBdXG4gIGlmIChmaWxlKSB7XG4gICAgbG9hZFRleHRGaWxlKGZpbGUpXG4gIH1cbn1cblxuZnVuY3Rpb24gY3JlYXRlSW50ZXJ2aWV3ICgpOiB2b2lkIHtcbiAgaWYgKCFjYW5DcmVhdGUudmFsdWUgfHwgIXByb3BzLnByb2plY3RJZCkgcmV0dXJuXG5cbiAgY29uc3QgbmFtZSA9IGRyYWZ0Lm5hbWUudHJpbSgpXG4gIGNvbnN0IHBhcnRpY2lwYW50TmFtZSA9IGRyYWZ0LnBhcnRpY2lwYW50TmFtZS50cmltKClcbiAgY29uc3QgZGF0ZSA9IGRyYWZ0LmRhdGUudHJpbSgpXG4gIGNvbnN0IG5vdGUgPSBkcmFmdC5ub3RlLnRyaW0oKVxuICBjb25zdCB0ZXh0ID0gZHJhZnQudGV4dFxuXG4gIGxldCBjcmVhdGVkSWQgPSAnJ1xuICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oYENyZWF0ZSBpbnRlcnZpZXcgXCIke25hbWV9XCJgKVxuICB0cnkge1xuICAgIGNvbnN0IGNyZWF0ZWQgPSBzdG9yZS5nZXRSZXBvKCkuSW50ZXJ2aWV3LnNhdmUoe1xuICAgICAgbmFtZSxcbiAgICAgIHBhcnRpY2lwYW50TmFtZSxcbiAgICAgIG5vdGUsXG4gICAgICBkYXRlLFxuICAgICAgdGV4dCxcbiAgICAgIHByb2plY3RJZDogcHJvcHMucHJvamVjdElkLFxuICAgICAgcGFyZW50SWQ6IHByb3BzLnByb2plY3RJZCxcbiAgICAgIGFubm90YXRpb25zOiBbXSxcbiAgICAgIGFuYWx5c2lzOiB7XG4gICAgICAgIG5hbWU6ICcnLFxuICAgICAgICBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCxcbiAgICAgICAgcm9vdE1vbWVudDoge1xuICAgICAgICAgIG5hbWU6ICdSb290IG1vbWVudCcsXG4gICAgICAgICAgcHJvamVjdElkOiBwcm9wcy5wcm9qZWN0SWQsXG4gICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgbmFtZTogJ01vbWVudCAxJyxcbiAgICAgICAgICAgICAgcHJvamVjdElkOiBwcm9wcy5wcm9qZWN0SWQsXG4gICAgICAgICAgICAgIGlzRXhwYW5kZWQ6IHRydWUsXG4gICAgICAgICAgICAgIHNwZWNpZmljc3luY2hyb25pY21vZGVsOiB7XG4gICAgICAgICAgICAgICAgbmFtZTogJ0luaXRpYWwnLFxuICAgICAgICAgICAgICAgIHByb2plY3RJZDogcHJvcHMucHJvamVjdElkLFxuICAgICAgICAgICAgICAgIGNhdGVnb3JpZXM6IFtdXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIGp1c3RpZmljYXRpb246IHtcbiAgICAgICAgICAgICAgICBuYW1lOiAnJyxcbiAgICAgICAgICAgICAgICBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCxcbiAgICAgICAgICAgICAgICBkZXNjcmlwdGVtczogW11cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pXG4gICAgY3JlYXRlZElkID0gY3JlYXRlZC5pZFxuXG4gICAgY29uc3Qgcm9vdE1vbWVudCA9IGNyZWF0ZWQuYW5hbHlzaXM/LnJvb3RNb21lbnRcbiAgICBpZiAocm9vdE1vbWVudCkge1xuICAgICAgc3RvcmUudXBkYXRlTW9tZW50KHJvb3RNb21lbnQuaWQsIHtcbiAgICAgICAgaW50ZXJ2aWV3SWQ6IGNyZWF0ZWQuaWQsXG4gICAgICAgIHByb2plY3RJZDogcHJvcHMucHJvamVjdElkXG4gICAgICB9KVxuICAgICAgY29uc3QgZmlyc3RDaGlsZCA9IHJvb3RNb21lbnQuY2hpbGRyZW4/LlswXVxuICAgICAgaWYgKGZpcnN0Q2hpbGQpIHtcbiAgICAgICAgc3RvcmUudXBkYXRlTW9tZW50KGZpcnN0Q2hpbGQuaWQsIHtcbiAgICAgICAgICBpbnRlcnZpZXdJZDogY3JlYXRlZC5pZCxcbiAgICAgICAgICBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZFxuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3Blbikge1xuICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICB9XG4gICAgdGhyb3cgZXJyXG4gIH1cblxuICAkcS5ub3RpZnkoe1xuICAgIHR5cGU6ICdpbmZvJyxcbiAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5jcmVhdGVkTm90aWZpY2F0aW9uJywgeyBuYW1lIH0pXG4gIH0pXG4gIGNsb3NlKClcbiAgaWYgKGNyZWF0ZWRJZCkge1xuICAgIGVtaXQoJ2NyZWF0ZWQnLCBjcmVhdGVkSWQpXG4gIH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLmludGVydmlldy1jcmVhdGUtZGlhbG9nIHtcbiAgd2lkdGg6IDYyMHB4O1xuICBtYXgtd2lkdGg6IDk0dnc7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG59XG5cbi5pY2QtaGVhZGVyIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIHBhZGRpbmc6IDhweCAxMHB4IDhweCAxNHB4O1xufVxuXG4uaWNkLXRleHQtc2VjdGlvbiB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG4gIHBhZGRpbmc6IDRweDtcbiAgbWFyZ2luOiAtNHB4O1xuICB0cmFuc2l0aW9uOiBib3JkZXItY29sb3IgMC4xMnMgZWFzZSwgYmFja2dyb3VuZC1jb2xvciAwLjEycyBlYXNlO1xufVxuXG4uaWNkLXRleHQtc2VjdGlvbi5pcy1maWxlLWRyYWdvdmVyIHtcbiAgYm9yZGVyLWNvbG9yOiAjMjU2M2ViO1xuICBib3JkZXItc3R5bGU6IGRhc2hlZDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2VmZjZmZjtcbn1cblxuLmljZC1oaWRkZW4taW5wdXQge1xuICBkaXNwbGF5OiBub25lO1xufVxuXG4uaWNkLWZpbGUtYmFkZ2Uge1xuICBtYXgtd2lkdGg6IDIxMHB4O1xuICBmb250LXNpemU6IDExcHg7XG59XG5cbi5pY2QtdGV4dGFyZWEgOmRlZXAodGV4dGFyZWEpIHtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBsaW5lLWhlaWdodDogMS40NTtcbn1cblxuLmljZC1hY3Rpb25zIHtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNmMWY1Zjk7XG59XG5cbi5taW4tdy0wIHtcbiAgbWluLXdpZHRoOiAwO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIERyYWdnYWJsZSwgcmVvcmRlcmFibGUgbGlzdCBvZiBwcm9qZWN0IEludGVydmlld3MgZm9yIHRoZSBsZWZ0IHNpZGViYXI6XG4gICAgLSBIVE1MNSBkcmFnICYgZHJvcCByZW9yZGVyaW5nIHBlcnNpc3RlZCBpbiBQaW5pYSBPUk0gdmlhIGF0b21pYyBwaW5pYUhpc3RvcnlcbiAgICAgIHRyYW5zYWN0aW9ucyAoMS1jbGljayBVbmRvIC8gUmVkbylcbiAgICAtIENvbW1lbnQgYnViYmxlIChgbWRpLWNoYXRgKSBkaXNwbGF5ZWQgbmV4dCB0byB0aGUgaW50ZXJ2aWV3IG5hbWUgd2hlbmV2ZXJcbiAgICAgIGEgbm9uLWVtcHR5IG5vdGUgZXhpc3RzOyBjbGlja2luZyBpdCBvcGVucyB0aGUgc2hhcmVkIG5vdGUgZWRpdG9yIGRpYWxvZ1xuICAgIC0gVW5pZmllZCAzLWRvdHMgKGDii65gKSBjb250ZXh0IG1lbnUgd2l0aDpcbiAgICAgICAgMS4gRWRpdCBpbnRlcnZpZXcgbWV0YWRhdGEuLi5cbiAgICAgICAgMi4gQWRkIC8gRWRpdCBub3RlLi4uXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwic2lkZWJhci1pbnRlcnZpZXdzLXdyYXBwZXJcIj5cbiAgICA8cS1saXN0IGRlbnNlIGNsYXNzPVwidXBtdC1pbnRlcnZpZXdzXCI+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtZm9yPVwiaW50ZXJ2aWV3IGluIG9yZGVyZWRJbnRlcnZpZXdzXCJcbiAgICAgICAgOmtleT1cImludGVydmlldy5pZFwiXG4gICAgICAgIGNsYXNzPVwiaW50ZXJ2aWV3LWRyYWctcm93XCJcbiAgICAgICAgOmNsYXNzPVwie1xuICAgICAgICAgICdpcy1kcmFnZ2luZyc6IGRyYWdTb3VyY2VJZCA9PT0gaW50ZXJ2aWV3LmlkLFxuICAgICAgICAgICdpcy1kcm9wLWJlZm9yZSc6IGRyb3BUYXJnZXRJZCA9PT0gaW50ZXJ2aWV3LmlkICYmIGRyb3BQb3NpdGlvbiA9PT0gJ2JlZm9yZScsXG4gICAgICAgICAgJ2lzLWRyb3AtYWZ0ZXInOiBkcm9wVGFyZ2V0SWQgPT09IGludGVydmlldy5pZCAmJiBkcm9wUG9zaXRpb24gPT09ICdhZnRlcidcbiAgICAgICAgfVwiXG4gICAgICAgIGRyYWdnYWJsZT1cInRydWVcIlxuICAgICAgICBAZHJhZ3N0YXJ0PVwib25EcmFnU3RhcnQoaW50ZXJ2aWV3LCAkZXZlbnQpXCJcbiAgICAgICAgQGRyYWdvdmVyPVwib25EcmFnT3ZlcihpbnRlcnZpZXcuaWQsICRldmVudClcIlxuICAgICAgICBAZHJhZ2xlYXZlPVwib25EcmFnTGVhdmUoaW50ZXJ2aWV3LmlkKVwiXG4gICAgICAgIEBkcm9wPVwib25Ecm9wKGludGVydmlldy5pZCwgJGV2ZW50KVwiXG4gICAgICAgIEBkcmFnZW5kPVwib25EcmFnRW5kXCJcbiAgICAgID5cbiAgICAgICAgPHEtaXRlbVxuICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgIHYtcmlwcGxlXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBjbGFzcz1cImludGVydmlldy1saXN0LWl0ZW1cIlxuICAgICAgICAgIDphY3RpdmU9XCIhIWN1cnJlbnRJbnRlcnZpZXdJZCAmJiBpbnRlcnZpZXcuaWQgPT09IGN1cnJlbnRJbnRlcnZpZXdJZFwiXG4gICAgICAgICAgYWN0aXZlLWNsYXNzPVwiYWN0aXZlLWludGVydmlldy1pdGVtXCJcbiAgICAgICAgICA6dG89XCJpbnRlcnZpZXdMaW5rKGludGVydmlldylcIlxuICAgICAgICAgIDp0aXRsZT1cImludGVydmlldy5ub3RlIHx8IHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ub3BlbkludGVydmlldycpXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJpbnRlcnZpZXctYXZhdGFyXCI+XG4gICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgIDpuYW1lPVwiaW50ZXJ2aWV3LmlzQWN0aXZlID8gJ21kaS1jb21tZW50LXRleHQtb3V0bGluZScgOiAnbWRpLWNvbW1lbnQtb2ZmLW91dGxpbmUnXCJcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cblxuICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBjbGFzcz1cImludGVydmlldy1sYWJlbC1zZWN0aW9uIG1pbi13LTBcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgbWluLXctMCBpbnRlcnZpZXctbGFiZWwtcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZWxsaXBzaXMgaW50ZXJ2aWV3LWxhYmVsLXRleHRcIj5cbiAgICAgICAgICAgICAgICB7eyBpbnRlcnZpZXcubGFiZWwgfX1cbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICB2LWlmPVwiaGFzTm90ZShpbnRlcnZpZXcpXCJcbiAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1jaGF0XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImludGVydmlldy1ub3RlLWJ0blwiXG4gICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZWRpdE5vdGUnKVwiXG4gICAgICAgICAgICAgICAgQGNsaWNrLnByZXZlbnQuc3RvcD1cIm9wZW5Ob3RlRGlhbG9nKGludGVydmlldylcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPHEtdG9vbHRpcCBjbGFzcz1cImJnLWJsdWUtZ3JleS0yIHRleHQtYmxhY2tcIj5cbiAgICAgICAgICAgICAgICAgIDxwcmUgY2xhc3M9XCJpbnRlcnZpZXctbm90ZS10b29sdGlwXCI+e3sgaW50ZXJ2aWV3Lm5vdGUgfX08L3ByZT5cbiAgICAgICAgICAgICAgICA8L3EtdG9vbHRpcD5cbiAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG5cbiAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gc2lkZSBjbGFzcz1cImludGVydmlldy1tZW51LXNpZGVcIj5cbiAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgIGljb249XCJtZGktZG90cy12ZXJ0aWNhbFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwiaW50ZXJ2aWV3LW1lbnUtYnRuXCJcbiAgICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtbWVudS1vcGVuJzogb3Blbk1lbnVJbnRlcnZpZXdJZCA9PT0gaW50ZXJ2aWV3LmlkIH1cIlxuICAgICAgICAgICAgICBAY2xpY2sucHJldmVudC5zdG9wXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxxLW1lbnVcbiAgICAgICAgICAgICAgICA6bW9kZWwtdmFsdWU9XCJvcGVuTWVudUludGVydmlld0lkID09PSBpbnRlcnZpZXcuaWRcIlxuICAgICAgICAgICAgICAgIGFuY2hvcj1cImJvdHRvbSByaWdodFwiXG4gICAgICAgICAgICAgICAgc2VsZj1cInRvcCByaWdodFwiXG4gICAgICAgICAgICAgICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cIih2YWwpID0+IHsgb3Blbk1lbnVJbnRlcnZpZXdJZCA9IHZhbCA/IGludGVydmlldy5pZCA6IG51bGwgfVwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW50ZXJ2aWV3LWN0eC1tZW51XCIgQGNsaWNrLnN0b3A+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW50ZXJ2aWV3LWN0eC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIGVsbGlwc2lzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1jb21tZW50LXRleHQtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzaXplPVwiMTVweFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInEtbXIteHMgdGV4dC1wcmltYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaW50ZXJ2aWV3LWN0eC10aXRsZSBlbGxpcHNpc1wiPnt7IGludGVydmlldy5sYWJlbCB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWNsb3NlXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJvcGVuTWVudUludGVydmlld0lkID0gbnVsbFwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgPHEtbGlzdCBkZW5zZSBjbGFzcz1cImludGVydmlldy1jdHgtbGlzdFwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwib3Blbk1ldGFkYXRhRGlhbG9nKGludGVydmlldylcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImludGVydmlldy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY2FyZC1hY2NvdW50LWRldGFpbHMtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmVkaXRNZXRhZGF0YScpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cIm9wZW5Ob3RlRGlhbG9nKGludGVydmlldylcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImludGVydmlldy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDpuYW1lPVwiaGFzTm90ZShpbnRlcnZpZXcpID8gJ21kaS1jaGF0JyA6ICdtZGktY2hhdC1vdXRsaW5lJ1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCIxNnB4XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICB7e1xuICAgICAgICAgICAgICAgICAgICAgICAgICBoYXNOb3RlKGludGVydmlldylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmVkaXROb3RlJylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmFkZE5vdGUnKVxuICAgICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgICAgICAgICA8cS1zZXBhcmF0b3IgY2xhc3M9XCJxLW15LXhzXCIgLz5cblxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LW5lZ2F0aXZlXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJjb25maXJtRGVsZXRlSW50ZXJ2aWV3KGludGVydmlldylcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImludGVydmlldy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZGVsZXRlLW91dGxpbmVcIiBzaXplPVwiMTZweFwiIGNvbG9yPVwibmVnYXRpdmVcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZGVsZXRlSW50ZXJ2aWV3JykgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgICAgICAgICAgIDwvcS1saXN0PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L3EtbWVudT5cbiAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgPC9xLWl0ZW0+XG4gICAgICA8L2Rpdj5cbiAgICA8L3EtbGlzdD5cblxuICAgIDxxLWl0ZW1cbiAgICAgIGNsaWNrYWJsZVxuICAgICAgdi1yaXBwbGVcbiAgICAgIGRlbnNlXG4gICAgICBjbGFzcz1cImFkZC1pbnRlcnZpZXctaXRlbVwiXG4gICAgICBAY2xpY2s9XCJjcmVhdGVEaWFsb2dPcGVuID0gdHJ1ZVwiXG4gICAgPlxuICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImludGVydmlldy1hdmF0YXJcIj5cbiAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLXBsdXNcIiBzaXplPVwieHNcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgIDxxLWl0ZW0tc2VjdGlvbiBjbGFzcz1cImFkZC1pbnRlcnZpZXctbGFiZWxcIj5cbiAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuYWRkSW50ZXJ2aWV3JykgfX1cbiAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgPC9xLWl0ZW0+XG5cbiAgICA8SW50ZXJ2aWV3TWV0YWRhdGFEaWFsb2dcbiAgICAgIHYtbW9kZWw9XCJtZXRhZGF0YURpYWxvZ09wZW5cIlxuICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgOmludGVydmlldy1pZD1cIm1ldGFkYXRhSW50ZXJ2aWV3SWRcIlxuICAgIC8+XG5cbiAgICA8SW50ZXJ2aWV3Q3JlYXRlRGlhbG9nXG4gICAgICB2LW1vZGVsPVwiY3JlYXRlRGlhbG9nT3BlblwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICBAY3JlYXRlZD1cIm9uSW50ZXJ2aWV3Q3JlYXRlZFwiXG4gICAgLz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHJlZiB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgeyB1c2VRdWFzYXIgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgdHlwZSBJbnRlcnZpZXcgZnJvbSAnc3RvcmVzL21vZGVscy9pbnRlcnZpZXcnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgZGVsZXRlSW50ZXJ2aWV3QXRvbWljYWxseSB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL2ludGVydmlld0RlbGV0aW9uJ1xuaW1wb3J0IEludGVydmlld01ldGFkYXRhRGlhbG9nIGZyb20gJy4vSW50ZXJ2aWV3TWV0YWRhdGFEaWFsb2cudnVlJ1xuaW1wb3J0IEludGVydmlld0NyZWF0ZURpYWxvZyBmcm9tICcuL0ludGVydmlld0NyZWF0ZURpYWxvZy52dWUnXG5cbmNvbnN0IElOVEVSVklFV19SRU9SREVSX01JTUUgPSAndXBtdC9pbnRlcnZpZXctcmVvcmRlcidcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTaWRlYmFySW50ZXJ2aWV3c0xpc3QnXG59KVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczx7XG4gIHByb2plY3RJZDogc3RyaW5nXG4gIGN1cnJlbnRJbnRlcnZpZXdJZD86IHN0cmluZ1xufT4oKSwge1xuICBjdXJyZW50SW50ZXJ2aWV3SWQ6ICcnXG59KVxuXG5jb25zdCAkcSA9IHVzZVF1YXNhcigpXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IGRyYWdTb3VyY2VJZCA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuY29uc3QgZHJvcFRhcmdldElkID0gcmVmPHN0cmluZyB8IG51bGw+KG51bGwpXG5jb25zdCBkcm9wUG9zaXRpb24gPSByZWY8J2JlZm9yZScgfCAnYWZ0ZXInPignYmVmb3JlJylcbmNvbnN0IG9wZW5NZW51SW50ZXJ2aWV3SWQgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IG1ldGFkYXRhRGlhbG9nT3BlbiA9IHJlZihmYWxzZSlcbmNvbnN0IG1ldGFkYXRhSW50ZXJ2aWV3SWQgPSByZWYoJycpXG5jb25zdCBjcmVhdGVEaWFsb2dPcGVuID0gcmVmKGZhbHNlKVxuXG5jb25zdCBvcmRlcmVkSW50ZXJ2aWV3cyA9IGNvbXB1dGVkPEludGVydmlld1tdPigoKSA9PiB7XG4gIHZvaWQgaGlzdG9yeS51bmRvU3RhY2subGVuZ3RoXG4gIHZvaWQgaGlzdG9yeS5yZWRvU3RhY2subGVuZ3RoXG4gIGlmICghcHJvcHMucHJvamVjdElkKSByZXR1cm4gW11cbiAgcmV0dXJuIHN0b3JlLmdldEludGVydmlld3NCeVByb2plY3QocHJvcHMucHJvamVjdElkKVxufSlcblxuZnVuY3Rpb24gaGFzTm90ZSAoaW50ZXJ2aWV3OiBJbnRlcnZpZXcpOiBib29sZWFuIHtcbiAgcmV0dXJuIEJvb2xlYW4oaW50ZXJ2aWV3Lm5vdGU/LnRyaW0oKSlcbn1cblxuZnVuY3Rpb24gaW50ZXJ2aWV3TGluayAoaW50ZXJ2aWV3OiB7IGlkOiBzdHJpbmc7IGxhYmVsOiBzdHJpbmcgfSkge1xuICBpZiAocHJvcHMuY3VycmVudEludGVydmlld0lkKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIG5hbWU6ICdpbnRlcnZpZXctZGV0YWlsJyxcbiAgICAgIHBhcmFtczogeyBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCwgaW50ZXJ2aWV3SWQ6IGludGVydmlldy5pZCB9XG4gICAgfVxuICB9XG4gIHJldHVybiB7XG4gICAgbmFtZTogJ3Byb2plY3QnLFxuICAgIHBhcmFtczogeyBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCB9LFxuICAgIHF1ZXJ5OiB7IHRhYjogaW50ZXJ2aWV3LmxhYmVsIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBvbkRyYWdTdGFydCAoaW50ZXJ2aWV3OiBJbnRlcnZpZXcsIGV2ZW50OiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgZHQgPSBldmVudC5kYXRhVHJhbnNmZXJcbiAgaWYgKCFkdCkgcmV0dXJuXG4gIGRyYWdTb3VyY2VJZC52YWx1ZSA9IGludGVydmlldy5pZFxuICBkdC5lZmZlY3RBbGxvd2VkID0gJ21vdmUnXG4gIGR0LnNldERhdGEoSU5URVJWSUVXX1JFT1JERVJfTUlNRSwgaW50ZXJ2aWV3LmlkKVxuXG4gIGNvbnN0IGdob3N0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcbiAgZ2hvc3QudGV4dENvbnRlbnQgPSBpbnRlcnZpZXcubGFiZWxcbiAgT2JqZWN0LmFzc2lnbihnaG9zdC5zdHlsZSwge1xuICAgIHBvc2l0aW9uOiAnZml4ZWQnLFxuICAgIHRvcDogJy0xMDAwcHgnLFxuICAgIGxlZnQ6ICctMTAwMHB4JyxcbiAgICBwYWRkaW5nOiAnNHB4IDEwcHgnLFxuICAgIGJhY2tncm91bmQ6ICcjZmZmZmZmJyxcbiAgICBjb2xvcjogJyMwZjE3MmEnLFxuICAgIGJvcmRlcjogJzFweCBzb2xpZCAjM2I4MmY2JyxcbiAgICBib3JkZXJSYWRpdXM6ICc2cHgnLFxuICAgIGJveFNoYWRvdzogJzAgNHB4IDEycHggcmdiYSgxNSwgMjMsIDQyLCAwLjE2KScsXG4gICAgZm9udEZhbWlseTogJ3N5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgc2Fucy1zZXJpZicsXG4gICAgZm9udFNpemU6ICcxMi41cHgnLFxuICAgIGZvbnRXZWlnaHQ6ICc2MDAnLFxuICAgIHdoaXRlU3BhY2U6ICdub3dyYXAnLFxuICAgIHBvaW50ZXJFdmVudHM6ICdub25lJyxcbiAgICB6SW5kZXg6ICc5OTk5OSdcbiAgfSlcbiAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChnaG9zdClcbiAgZHQuc2V0RHJhZ0ltYWdlKGdob3N0LCAxMiwgMTQpXG4gIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgIGdob3N0LnJlbW92ZSgpXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGlzUmVvcmRlckRyYWcgKGV2ZW50OiBEcmFnRXZlbnQpOiBib29sZWFuIHtcbiAgaWYgKGRyYWdTb3VyY2VJZC52YWx1ZSkgcmV0dXJuIHRydWVcbiAgY29uc3QgdHlwZXMgPSBldmVudC5kYXRhVHJhbnNmZXI/LnR5cGVzXG4gIHJldHVybiBCb29sZWFuKHR5cGVzICYmIEFycmF5LmZyb20odHlwZXMpLmluY2x1ZGVzKElOVEVSVklFV19SRU9SREVSX01JTUUpKVxufVxuXG5mdW5jdGlvbiBvbkRyYWdPdmVyICh0YXJnZXRJZDogc3RyaW5nLCBldmVudDogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGlmICghaXNSZW9yZGVyRHJhZyhldmVudCkpIHJldHVyblxuICBpZiAoZHJhZ1NvdXJjZUlkLnZhbHVlID09PSB0YXJnZXRJZCkgcmV0dXJuXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgaWYgKGV2ZW50LmRhdGFUcmFuc2Zlcikge1xuICAgIGV2ZW50LmRhdGFUcmFuc2Zlci5kcm9wRWZmZWN0ID0gJ21vdmUnXG4gIH1cbiAgY29uc3QgZWwgPSBldmVudC5jdXJyZW50VGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbFxuICBpZiAoZWwpIHtcbiAgICBjb25zdCByZWN0ID0gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICBkcm9wUG9zaXRpb24udmFsdWUgPSBldmVudC5jbGllbnRZIDwgcmVjdC50b3AgKyByZWN0LmhlaWdodCAvIDIgPyAnYmVmb3JlJyA6ICdhZnRlcidcbiAgfVxuICBkcm9wVGFyZ2V0SWQudmFsdWUgPSB0YXJnZXRJZFxufVxuXG5mdW5jdGlvbiBvbkRyYWdMZWF2ZSAodGFyZ2V0SWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoZHJvcFRhcmdldElkLnZhbHVlID09PSB0YXJnZXRJZCkge1xuICAgIGRyb3BUYXJnZXRJZC52YWx1ZSA9IG51bGxcbiAgfVxufVxuXG4vKipcbiAqIFJlb3JkZXIgaW50ZXJ2aWV3cyBpbiBQaW5pYSBPUk0ncyB1bmRlcmx5aW5nIGtleSBpbnNlcnRpb24gb3JkZXIgaW5zaWRlIGFcbiAqIHNpbmdsZSBhdG9taWMgYHBpbmlhSGlzdG9yeWAgdHJhbnNhY3Rpb24gc28gVW5kby9SZWRvIHJlc3RvcmVzIHRoZSBleGFjdFxuICogcHJpb3Igb3JkZXJpbmcgYWNyb3NzIGFsbCB2aWV3cy5cbiAqL1xuZnVuY3Rpb24gcmVvcmRlckludGVydmlld3MgKFxuICBzb3VyY2VJZDogc3RyaW5nLFxuICB0YXJnZXRJZDogc3RyaW5nLFxuICBwb3NpdGlvbjogJ2JlZm9yZScgfCAnYWZ0ZXInXG4pOiB2b2lkIHtcbiAgY29uc3QgY3VycmVudElkcyA9IG9yZGVyZWRJbnRlcnZpZXdzLnZhbHVlLm1hcCgoaSkgPT4gaS5pZClcbiAgY29uc3QgZnJvbUlkeCA9IGN1cnJlbnRJZHMuaW5kZXhPZihzb3VyY2VJZClcbiAgY29uc3QgdGFyZ2V0SWR4ID0gY3VycmVudElkcy5pbmRleE9mKHRhcmdldElkKVxuICBpZiAoZnJvbUlkeCA9PT0gLTEgfHwgdGFyZ2V0SWR4ID09PSAtMSkgcmV0dXJuXG5cbiAgY29uc3QgbmV4dElkcyA9IGN1cnJlbnRJZHMuZmlsdGVyKChpZCkgPT4gaWQgIT09IHNvdXJjZUlkKVxuICBsZXQgaW5zZXJ0SWR4ID0gbmV4dElkcy5pbmRleE9mKHRhcmdldElkKVxuICBpZiAoaW5zZXJ0SWR4ID09PSAtMSkgcmV0dXJuXG4gIGlmIChwb3NpdGlvbiA9PT0gJ2FmdGVyJykgaW5zZXJ0SWR4ICs9IDFcbiAgbmV4dElkcy5zcGxpY2UoaW5zZXJ0SWR4LCAwLCBzb3VyY2VJZClcblxuICAvLyBOby1vcCBpZiBvcmRlciBkaWQgbm90IGNoYW5nZVxuICBpZiAobmV4dElkcy5ldmVyeSgoaWQsIGlkeCkgPT4gaWQgPT09IGN1cnJlbnRJZHNbaWR4XSkpIHJldHVyblxuXG4gIGNvbnN0IHByb2plY3RJZFNldCA9IG5ldyBTZXQoY3VycmVudElkcylcbiAgY29uc3QgaW50ZXJ2aWV3UGluaWFTdG9yZSA9IHN0b3JlLmdldFJlcG8oKS5JbnRlcnZpZXcucGluaWFTdG9yZSgpIGFzIHtcbiAgICAkcGF0Y2g6IChcbiAgICAgIG11dGF0b3I6IChzdGF0ZTogeyBkYXRhOiBSZWNvcmQ8c3RyaW5nLCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4gfSkgPT4gdm9pZFxuICAgICkgPT4gdm9pZFxuICB9XG5cbiAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKCdSZW9yZGVyIGludGVydmlld3MnKVxuICB0cnkge1xuICAgIGludGVydmlld1BpbmlhU3RvcmUuJHBhdGNoKChzdGF0ZSkgPT4ge1xuICAgICAgY29uc3Qgb2xkRGF0YSA9IHN0YXRlLmRhdGFcbiAgICAgIGNvbnN0IG5leHREYXRhOiBSZWNvcmQ8c3RyaW5nLCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4gPSB7fVxuICAgICAgbGV0IGluc2VydGVkUHJvamVjdE9yZGVyID0gZmFsc2VcblxuICAgICAgZm9yIChjb25zdCBba2V5LCB2YWxdIG9mIE9iamVjdC5lbnRyaWVzKG9sZERhdGEpKSB7XG4gICAgICAgIGlmIChwcm9qZWN0SWRTZXQuaGFzKGtleSkpIHtcbiAgICAgICAgICBpZiAoIWluc2VydGVkUHJvamVjdE9yZGVyKSB7XG4gICAgICAgICAgICBmb3IgKGNvbnN0IG9yZGVyZWRJZCBvZiBuZXh0SWRzKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHJlYyA9IG9sZERhdGFbb3JkZXJlZElkXVxuICAgICAgICAgICAgICBpZiAocmVjKSB7XG4gICAgICAgICAgICAgICAgbmV4dERhdGFbb3JkZXJlZElkXSA9IHJlY1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpbnNlcnRlZFByb2plY3RPcmRlciA9IHRydWVcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgbmV4dERhdGFba2V5XSA9IHZhbFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICghaW5zZXJ0ZWRQcm9qZWN0T3JkZXIpIHtcbiAgICAgICAgZm9yIChjb25zdCBvcmRlcmVkSWQgb2YgbmV4dElkcykge1xuICAgICAgICAgIGNvbnN0IHJlYyA9IG9sZERhdGFbb3JkZXJlZElkXVxuICAgICAgICAgIGlmIChyZWMpIHtcbiAgICAgICAgICAgIG5leHREYXRhW29yZGVyZWRJZF0gPSByZWNcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgc3RhdGUuZGF0YSA9IG5leHREYXRhXG4gICAgfSlcbiAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIHtcbiAgICAgIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgfVxuICAgIHRocm93IGVyclxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRHJvcCAodGFyZ2V0SWQ6IHN0cmluZywgZXZlbnQ6IERyYWdFdmVudCk6IHZvaWQge1xuICBpZiAoIWlzUmVvcmRlckRyYWcoZXZlbnQpKSByZXR1cm5cbiAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICBjb25zdCBzb3VyY2VJZCA9IGRyYWdTb3VyY2VJZC52YWx1ZSB8fCBldmVudC5kYXRhVHJhbnNmZXI/LmdldERhdGEoSU5URVJWSUVXX1JFT1JERVJfTUlNRSkgfHwgJydcbiAgY29uc3QgcG9zaXRpb24gPSBkcm9wUG9zaXRpb24udmFsdWVcbiAgZHJhZ1NvdXJjZUlkLnZhbHVlID0gbnVsbFxuICBkcm9wVGFyZ2V0SWQudmFsdWUgPSBudWxsXG5cbiAgaWYgKCFzb3VyY2VJZCB8fCBzb3VyY2VJZCA9PT0gdGFyZ2V0SWQpIHJldHVyblxuICByZW9yZGVySW50ZXJ2aWV3cyhzb3VyY2VJZCwgdGFyZ2V0SWQsIHBvc2l0aW9uKVxufVxuXG5mdW5jdGlvbiBvbkRyYWdFbmQgKCk6IHZvaWQge1xuICBkcmFnU291cmNlSWQudmFsdWUgPSBudWxsXG4gIGRyb3BUYXJnZXRJZC52YWx1ZSA9IG51bGxcbn1cblxuZnVuY3Rpb24gb3Blbk1ldGFkYXRhRGlhbG9nIChpbnRlcnZpZXc6IEludGVydmlldyk6IHZvaWQge1xuICBvcGVuTWVudUludGVydmlld0lkLnZhbHVlID0gbnVsbFxuICBtZXRhZGF0YUludGVydmlld0lkLnZhbHVlID0gaW50ZXJ2aWV3LmlkXG4gIG1ldGFkYXRhRGlhbG9nT3Blbi52YWx1ZSA9IHRydWVcbn1cblxuZnVuY3Rpb24gb3Blbk5vdGVEaWFsb2cgKGludGVydmlldzogSW50ZXJ2aWV3KTogdm9pZCB7XG4gIG9wZW5NZW51SW50ZXJ2aWV3SWQudmFsdWUgPSBudWxsXG4gIGNvbnN0IGxpdmVJbnRlcnZpZXcgPSBzdG9yZS5nZXRJbnRlcnZpZXcoaW50ZXJ2aWV3LmlkKSA/PyBpbnRlcnZpZXdcbiAgJHEuZGlhbG9nKHtcbiAgICB0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3Mubm90ZURpYWxvZ1RpdGxlJyksXG4gICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3Mubm90ZURpYWxvZ1BsYWNlaG9sZGVyJyksXG4gICAgcHJvbXB0OiB7XG4gICAgICBtb2RlbDogbGl2ZUludGVydmlldy5ub3RlIHx8ICcnLFxuICAgICAgdHlwZTogJ3RleHRhcmVhJ1xuICAgIH0sXG4gICAgY2FuY2VsOiB0cnVlXG4gIH0pLm9uT2soKHZhbDogc3RyaW5nKSA9PiB7XG4gICAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGBVcGRhdGUgbm90ZSBvbiAke2xpdmVJbnRlcnZpZXcubGFiZWwgfHwgbGl2ZUludGVydmlldy5pZH1gKVxuICAgIHRyeSB7XG4gICAgICBzdG9yZS51cGRhdGVFbGVtZW50KGxpdmVJbnRlcnZpZXcsIHsgbm90ZTogdmFsID8/ICcnIH0pXG4gICAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIHtcbiAgICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICAgIH1cbiAgICAgIHRocm93IGVyclxuICAgIH1cbiAgfSlcbn1cblxuZnVuY3Rpb24gb25JbnRlcnZpZXdDcmVhdGVkIChpbnRlcnZpZXdJZDogc3RyaW5nKTogdm9pZCB7XG4gIHZvaWQgcm91dGVyLnB1c2goe1xuICAgIG5hbWU6ICdpbnRlcnZpZXctZGV0YWlsJyxcbiAgICBwYXJhbXM6IHtcbiAgICAgIHByb2plY3RJZDogcHJvcHMucHJvamVjdElkLFxuICAgICAgaW50ZXJ2aWV3SWRcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIGNvbmZpcm1EZWxldGVJbnRlcnZpZXcgKGludGVydmlldzogSW50ZXJ2aWV3KTogdm9pZCB7XG4gIG9wZW5NZW51SW50ZXJ2aWV3SWQudmFsdWUgPSBudWxsXG4gIGNvbnN0IGxhYmVsID0gaW50ZXJ2aWV3LmxhYmVsIHx8IGludGVydmlldy5uYW1lIHx8IGludGVydmlldy5pZFxuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5kZWxldGVDb25maXJtVGl0bGUnKSxcbiAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5kZWxldGVDb25maXJtTWVzc2FnZScsIHsgbmFtZTogbGFiZWwgfSksXG4gICAgY2FuY2VsOiB0cnVlLFxuICAgIHBlcnNpc3RlbnQ6IHRydWVcbiAgfSkub25PaygoKSA9PiB7XG4gICAgY29uc3QgcmVtYWluaW5nID0gb3JkZXJlZEludGVydmlld3MudmFsdWUuZmlsdGVyKChpKSA9PiBpLmlkICE9PSBpbnRlcnZpZXcuaWQpXG4gICAgY29uc3Qgd2FzQ3VycmVudCA9IHByb3BzLmN1cnJlbnRJbnRlcnZpZXdJZCA9PT0gaW50ZXJ2aWV3LmlkXG4gICAgY29uc3QgZGVsZXRlZCA9IGRlbGV0ZUludGVydmlld0F0b21pY2FsbHkoaW50ZXJ2aWV3LmlkKVxuICAgIGlmICghZGVsZXRlZCkgcmV0dXJuXG5cbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ2luZm8nLFxuICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuZGVsZXRlZE5vdGlmaWNhdGlvbicsIHsgbmFtZTogbGFiZWwgfSlcbiAgICB9KVxuXG4gICAgaWYgKHdhc0N1cnJlbnQpIHtcbiAgICAgIGNvbnN0IG5leHQgPSByZW1haW5pbmdbMF1cbiAgICAgIGlmIChuZXh0KSB7XG4gICAgICAgIHZvaWQgcm91dGVyLnJlcGxhY2UoYC9pbnRlcnZpZXdzLyR7cHJvcHMucHJvamVjdElkfS8ke25leHQuaWR9YClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZvaWQgcm91dGVyLnJlcGxhY2UoYC9pbnRlcnZpZXdzLyR7cHJvcHMucHJvamVjdElkfWApXG4gICAgICB9XG4gICAgfVxuICB9KVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uaW50ZXJ2aWV3LWRyYWctcm93IHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBib3JkZXItdG9wOiAycHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCB0cmFuc3BhcmVudDtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjEycyBlYXNlO1xufVxuXG4uaW50ZXJ2aWV3LWRyYWctcm93LmlzLWRyYWdnaW5nIHtcbiAgb3BhY2l0eTogMC40Mjtcbn1cblxuLmludGVydmlldy1kcmFnLXJvdy5pcy1kcm9wLWJlZm9yZSB7XG4gIGJvcmRlci10b3AtY29sb3I6ICMyNTYzZWI7XG59XG5cbi5pbnRlcnZpZXctZHJhZy1yb3cuaXMtZHJvcC1hZnRlciB7XG4gIGJvcmRlci1ib3R0b20tY29sb3I6ICMyNTYzZWI7XG59XG5cbi5pbnRlcnZpZXctbGlzdC1pdGVtIHtcbiAgbWluLWhlaWdodDogMjhweDtcbiAgcGFkZGluZzogMnB4IDRweCAycHggOHB4O1xufVxuXG4uaW50ZXJ2aWV3LWF2YXRhciB7XG4gIG1pbi13aWR0aDogMjJweDtcbiAgcGFkZGluZy1yaWdodDogNHB4O1xufVxuXG4uaW50ZXJ2aWV3LWxhYmVsLXJvdyB7XG4gIGdhcDogM3B4O1xufVxuXG4uaW50ZXJ2aWV3LWxhYmVsLXRleHQge1xuICBmb250LXNpemU6IDEzcHg7XG59XG5cbi5pbnRlcnZpZXctbm90ZS1idG4ge1xuICBmbGV4LXNocmluazogMDtcbiAgY29sb3I6ICMzMzQxNTU7XG59XG5cbi5pbnRlcnZpZXctbm90ZS10b29sdGlwIHtcbiAgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7XG4gIG1hcmdpbjogMDtcbiAgd2hpdGUtc3BhY2U6IHByZS13cmFwO1xufVxuXG4uaW50ZXJ2aWV3LW1lbnUtc2lkZSB7XG4gIHBhZGRpbmctbGVmdDogMnB4O1xufVxuXG4uaW50ZXJ2aWV3LW1lbnUtYnRuIHtcbiAgb3BhY2l0eTogMC40NTtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjEycyBlYXNlO1xufVxuXG4uaW50ZXJ2aWV3LWxpc3QtaXRlbTpob3ZlciAuaW50ZXJ2aWV3LW1lbnUtYnRuLFxuLmludGVydmlldy1saXN0LWl0ZW06Zm9jdXMtd2l0aGluIC5pbnRlcnZpZXctbWVudS1idG4sXG4uaW50ZXJ2aWV3LW1lbnUtYnRuLmlzLW1lbnUtb3BlbiB7XG4gIG9wYWNpdHk6IDE7XG59XG5cbi5hY3RpdmUtaW50ZXJ2aWV3LWl0ZW0ge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTNmMmZkO1xuICBjb2xvcjogIzE1NjVjMDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLmludGVydmlldy1jdHgtbWVudSB7XG4gIHdpZHRoOiAyNDRweDtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBmb250LXNpemU6IDEyLjVweDtcbn1cblxuLmludGVydmlldy1jdHgtaGVhZGVyIHtcbiAgcGFkZGluZzogNnB4IDhweCA2cHggMTBweDtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG59XG5cbi5pbnRlcnZpZXctY3R4LXRpdGxlIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogIzBmMTcyYTtcbn1cblxuLmludGVydmlldy1jdHgtbGlzdCB7XG4gIHBhZGRpbmc6IDRweCAwO1xufVxuXG4uaW50ZXJ2aWV3LWN0eC1hdmF0YXIge1xuICBtaW4td2lkdGg6IDI4cHg7XG59XG5cbi5taW4tdy0wIHtcbiAgbWluLXdpZHRoOiAwO1xufVxuXG4uYWRkLWludGVydmlldy1pdGVtIHtcbiAgbWluLWhlaWdodDogMjZweDtcbiAgcGFkZGluZzogMnB4IDZweDtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLmFkZC1pbnRlcnZpZXctbGFiZWwge1xuICBmb250LXNpemU6IDEyLjVweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbn1cbjwvc3R5bGU+XG4iLCJpbXBvcnQgeyByZWYgfSBmcm9tICd2dWUnXG5cbi8qKlxuICogUGF5bG9hZCBlbWl0dGVkIHdoZW4gYSB1c2VyIHJlcXVlc3RzIGZvY3VzaW5nIGEgc3BlY2lmaWMgc3luY2hyb25pYyBjYXRlZ29yeVxuICogaW5zdGFuY2UgZnJvbSB0aGUgc2lkZWJhciBnZW5lcmljIHN5bmNocm9uaWMgaGllcmFyY2h5IG9yIHRyYW5zY3JpcHQuXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU3luY2hyb25pY0NhdGVnb3J5Rm9jdXNQYXlsb2FkIHtcbiAgLyoqIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IGluc3RhbmNlIElEIHRvIGhpZ2hsaWdodCBpbiBtaW5pICYgZnVsbCBncmFwaHMuICovXG4gIHNzY0lkOiBzdHJpbmdcbiAgLyoqIFBhcmVudCBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCBJRCB0byBvcGVuIGluIHRoZSBmdWxsIHN5bmNocm9uaWMgZWRpdG9yLiAqL1xuICBtb2RlbElkOiBzdHJpbmdcbiAgLyoqIFBhcmVudCBNb21lbnQgSUQgdG8gY2VudGVyL2hpZ2hsaWdodCBpbiB0aGUgZGlhY2hyb25pYyB3b3Jrc3BhY2UuICovXG4gIG1vbWVudElkOiBzdHJpbmdcbn1cblxuaW50ZXJmYWNlIEZvY3VzUmVxdWVzdFN0YXRlIGV4dGVuZHMgU3luY2hyb25pY0NhdGVnb3J5Rm9jdXNQYXlsb2FkIHtcbiAgc2VxOiBudW1iZXJcbn1cblxuY29uc3QgZm9jdXNlZFNzY0lkID0gcmVmPHN0cmluZyB8IG51bGw+KG51bGwpXG5jb25zdCBmb2N1c1JlcXVlc3QgPSByZWY8Rm9jdXNSZXF1ZXN0U3RhdGUgfCBudWxsPihudWxsKVxubGV0IG5leHRTZXEgPSAxXG5cbi8qKlxuICogU2hhcmVkIHJlYWN0aXZlIHN0YXRlIGNvb3JkaW5hdGluZyBTcGVjaWZpYyBTeW5jaHJvbmljIENhdGVnb3J5IGhpZ2hsaWdodGluZ1xuICogYWNyb3NzIHRoZSBzaWRlYmFyIGdlbmVyaWMgc3luY2hyb25pYyBoaWVyYXJjaHksIG1vbWVudCBTVkcgbWluaS1ncmFwaHMsXG4gKiBhbmQgdGhlIGZ1bGwgc3luY2hyb25pYyBTVkcgZWRpdG9yIGluIGBJbnRlcnZpZXdXb3Jrc3BhY2VWaWV3YC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzICgpIHtcbiAgZnVuY3Rpb24gcmVxdWVzdEZvY3VzU3luY2hyb25pY0NhdGVnb3J5IChwYXlsb2FkOiBTeW5jaHJvbmljQ2F0ZWdvcnlGb2N1c1BheWxvYWQpOiB2b2lkIHtcbiAgICBmb2N1c2VkU3NjSWQudmFsdWUgPSBwYXlsb2FkLnNzY0lkIHx8IG51bGxcbiAgICBmb2N1c1JlcXVlc3QudmFsdWUgPSB7XG4gICAgICAuLi5wYXlsb2FkLFxuICAgICAgc2VxOiBuZXh0U2VxKytcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzZXRGb2N1c2VkU3NjSWQgKHNzY0lkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgZm9jdXNlZFNzY0lkLnZhbHVlID0gc3NjSWRcbiAgfVxuXG4gIGZ1bmN0aW9uIGNsZWFyRm9jdXNlZFN5bmNocm9uaWNDYXRlZ29yeSAoKTogdm9pZCB7XG4gICAgZm9jdXNlZFNzY0lkLnZhbHVlID0gbnVsbFxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBmb2N1c2VkU3NjSWQsXG4gICAgZm9jdXNSZXF1ZXN0LFxuICAgIHJlcXVlc3RGb2N1c1N5bmNocm9uaWNDYXRlZ29yeSxcbiAgICBzZXRGb2N1c2VkU3NjSWQsXG4gICAgY2xlYXJGb2N1c2VkU3luY2hyb25pY0NhdGVnb3J5XG4gIH1cbn1cbiIsImltcG9ydCB0eXBlIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IGZyb20gJ3N0b3Jlcy9tb2RlbHMvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknXG5pbXBvcnQgdHlwZSBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY21vZGVsJ1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlLCB0eXBlIEdlbmVyaWNDYXRlZ29yeSwgdHlwZSBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCB7IHVzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzJ1xuXG4vKipcbiAqIENvbXBsZXRlIGltcGFjdCBzdW1tYXJ5IG9mIHJlY3Vyc2l2ZWx5IGRlbGV0aW5nIGEgR2VuZXJpYyBTeW5jaHJvbmljIENhdGVnb3J5XG4gKiBhbmQgYWxsIG9mIGl0cyBkZXNjZW5kYW50IGdlbmVyaWMgY2F0ZWdvcmllcy5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBHZW5lcmljU3luY2hyb25pY0RlbGV0aW9uSW1wYWN0IHtcbiAgLyoqIERpc3RpbmN0IGdlbmVyaWMgc3luY2hyb25pYyBjYXRlZ29yeSBuYW1lcyBpbiB0aGUgZGVsZXRlZCBzdWJ0cmVlLiAqL1xuICBnZW5lcmljQ2F0ZWdvcnlOYW1lczogc3RyaW5nW11cbiAgLyoqIEFsbCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSBpbnN0YW5jZSBJRHMgdG8gYmUgZGVsZXRlZC4gKi9cbiAgc3BlY2lmaWNDYXRlZ29yeUlkczogc3RyaW5nW11cbiAgLyoqIFVuaXF1ZSBtb21lbnQgSURzIGltcGFjdGVkIGJ5IHRoZSBkZWxldGlvbi4gKi9cbiAgbW9tZW50SWRzOiBzdHJpbmdbXVxuICAvKiogVW5pcXVlIGRldGFjaGVkIHN5bmNocm9uaWMgbW9kZWwgSURzIGltcGFjdGVkIGJ5IHRoZSBkZWxldGlvbi4gKi9cbiAgZGV0YWNoZWRNb2RlbElkczogc3RyaW5nW11cbiAgLyoqIEp1c3RpZmljYXRpb24gSURzIGF0dGFjaGVkIHRvIHRoZSBkZWxldGVkIHNwZWNpZmljIGNhdGVnb3JpZXMuICovXG4gIGp1c3RpZmljYXRpb25JZHM6IHN0cmluZ1tdXG4gIC8qKiBEZXNjcmlwdGVtIElEcyBhdHRhY2hlZCB0byB0aG9zZSBqdXN0aWZpY2F0aW9ucy4gKi9cbiAgZGVzY3JpcHRlbUlkczogc3RyaW5nW11cbn1cblxuLyoqXG4gKiBSZWN1cnNpdmVseSBldmFsdWF0ZXMgdGhlIGZ1bGwgZGVsZXRpb24gaW1wYWN0IG9mIHJlbW92aW5nIGEgZ2VuZXJpY1xuICogc3luY2hyb25pYyBjYXRlZ29yeSB0b2dldGhlciB3aXRoIGFsbCBpdHMgY2hpbGQgZ2VuZXJpYyBjYXRlZ29yaWVzIChhbmRcbiAqIGV2ZXJ5IHNwZWNpZmljIGluc3RhbmNlLCBqdXN0aWZpY2F0aW9uLCBhbmQgZGVzY3JpcHRlbSBiZW5lYXRoIHRoZW0pLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUdlbmVyaWNTeW5jaHJvbmljRGVsZXRpb25JbXBhY3QgKFxuICByb290Q2F0ZWdvcnk6IEdlbmVyaWNDYXRlZ29yeSxcbiAgZ2VuZXJpY0dyYXBoczogR3JhcGhJbmZvXG4pOiBHZW5lcmljU3luY2hyb25pY0RlbGV0aW9uSW1wYWN0IHtcbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG5cbiAgY29uc3QgZ2VuZXJpY05hbWVzID0gbmV3IFNldDxzdHJpbmc+KClcbiAgY29uc3Qgc3NjSWRTZXQgPSBuZXcgU2V0PHN0cmluZz4oKVxuXG4gIGZ1bmN0aW9uIHZpc2l0R2VuZXJpYyAoY2F0OiBHZW5lcmljQ2F0ZWdvcnkpOiB2b2lkIHtcbiAgICBpZiAoIWNhdD8ubmFtZSB8fCBnZW5lcmljTmFtZXMuaGFzKGNhdC5uYW1lKSkgcmV0dXJuXG4gICAgZ2VuZXJpY05hbWVzLmFkZChjYXQubmFtZSlcbiAgICBmb3IgKGNvbnN0IHNzYyBvZiBjYXQuaW5zdGFuY2VzID8/IFtdKSB7XG4gICAgICBpZiAoc3NjPy5pZCkgc3NjSWRTZXQuYWRkKHNzYy5pZClcbiAgICB9XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiBjYXQuY2hpbGRyZW4gPz8gW10pIHtcbiAgICAgIHZpc2l0R2VuZXJpYyhjaGlsZClcbiAgICB9XG4gIH1cbiAgdmlzaXRHZW5lcmljKHJvb3RDYXRlZ29yeSlcblxuICAvLyBBbHNvIGluY2x1ZGUgYW55IGRlc2NlbmRhbnQgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcmllcyBpbiBQaW5pYSBPUk1cbiAgLy8gd2hvc2UgcGFyZW50SWQgaXMgaW5zaWRlIHNzY0lkU2V0IHNvIG5vIG9ycGhhbmVkIFNTQyBjaGlsZHJlbiByZW1haW4uXG4gIGNvbnN0IGFsbFNzY3M6IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5W10gPSByZXBvLlNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LmdldCgpXG4gIGxldCBhZGRlZE5lc3RlZCA9IHRydWVcbiAgd2hpbGUgKGFkZGVkTmVzdGVkKSB7XG4gICAgYWRkZWROZXN0ZWQgPSBmYWxzZVxuICAgIGZvciAoY29uc3Qgc3NjIG9mIGFsbFNzY3MpIHtcbiAgICAgIGlmIChzc2MucGFyZW50SWQgJiYgc3NjSWRTZXQuaGFzKHNzYy5wYXJlbnRJZCkgJiYgIXNzY0lkU2V0Lmhhcyhzc2MuaWQpKSB7XG4gICAgICAgIHNzY0lkU2V0LmFkZChzc2MuaWQpXG4gICAgICAgIGlmIChzc2MubmFtZSkgZ2VuZXJpY05hbWVzLmFkZChzc2MubmFtZSlcbiAgICAgICAgYWRkZWROZXN0ZWQgPSB0cnVlXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRXZhbHVhdGUgaW1wYWN0ZWQgbW9tZW50cyBhbmQgZGV0YWNoZWQgbW9kZWxzXG4gIGNvbnN0IG1vbWVudElkU2V0ID0gbmV3IFNldDxzdHJpbmc+KClcbiAgY29uc3QgZGV0YWNoZWRNb2RlbElkU2V0ID0gbmV3IFNldDxzdHJpbmc+KClcbiAgY29uc3QgYWxsU3NtczogU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxbXSA9IHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwuZ2V0KClcbiAgY29uc3Qgc3NtQnlJZCA9IG5ldyBNYXA8c3RyaW5nLCBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbD4oXG4gICAgYWxsU3Ntcy5tYXAoKHNzbSkgPT4gW3NzbS5pZCwgc3NtXSlcbiAgKVxuXG4gIGZvciAoY29uc3Qgc3NjSWQgb2Ygc3NjSWRTZXQpIHtcbiAgICBjb25zdCBpbmZvID0gZ2VuZXJpY0dyYXBocy5pbnN0YW5jZUlkVG9Db250YWluZXJJbmZvW3NzY0lkXVxuICAgIGlmIChpbmZvPy5tb21lbnRJZCkge1xuICAgICAgbW9tZW50SWRTZXQuYWRkKGluZm8ubW9tZW50SWQpXG4gICAgfVxuICAgIGlmIChpbmZvPy5kZXRhY2hlZE1vZGVsSWQpIHtcbiAgICAgIGRldGFjaGVkTW9kZWxJZFNldC5hZGQoaW5mby5kZXRhY2hlZE1vZGVsSWQpXG4gICAgfVxuICAgIGlmICghaW5mbykge1xuICAgICAgY29uc3Qgc3NjID0gYWxsU3Njcy5maW5kKChjKSA9PiBjLmlkID09PSBzc2NJZClcbiAgICAgIGNvbnN0IHNzbSA9IHNzYz8uc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZFxuICAgICAgICA/IHNzbUJ5SWQuZ2V0KHNzYy5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkKVxuICAgICAgICA6IHVuZGVmaW5lZFxuICAgICAgaWYgKHNzbT8ubW9tZW50SWQpIG1vbWVudElkU2V0LmFkZChzc20ubW9tZW50SWQpXG4gICAgICBpZiAoc3NtPy5kZXRhY2hlZE1vZGVsSWQpIGRldGFjaGVkTW9kZWxJZFNldC5hZGQoc3NtLmRldGFjaGVkTW9kZWxJZClcbiAgICB9XG4gIH1cblxuICAvLyBFdmFsdWF0ZSBpbXBhY3RlZCBqdXN0aWZpY2F0aW9ucyBhbmQgZGVzY3JpcHRlbXNcbiAgY29uc3QganVzdGlmaWNhdGlvbklkU2V0ID0gbmV3IFNldDxzdHJpbmc+KClcbiAgZm9yIChjb25zdCBqIG9mIHJlcG8uSnVzdGlmaWNhdGlvbi5nZXQoKSkge1xuICAgIGlmIChqLnBhcmVudElkICYmIHNzY0lkU2V0LmhhcyhqLnBhcmVudElkKSkge1xuICAgICAganVzdGlmaWNhdGlvbklkU2V0LmFkZChqLmlkKVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGRlc2NyaXB0ZW1JZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgZCBvZiByZXBvLkRlc2NyaXB0ZW0uZ2V0KCkpIHtcbiAgICBpZiAoZC5qdXN0aWZpY2F0aW9uSWQgJiYganVzdGlmaWNhdGlvbklkU2V0LmhhcyhkLmp1c3RpZmljYXRpb25JZCkpIHtcbiAgICAgIGRlc2NyaXB0ZW1JZFNldC5hZGQoZC5pZClcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdlbmVyaWNDYXRlZ29yeU5hbWVzOiBBcnJheS5mcm9tKGdlbmVyaWNOYW1lcyksXG4gICAgc3BlY2lmaWNDYXRlZ29yeUlkczogQXJyYXkuZnJvbShzc2NJZFNldCksXG4gICAgbW9tZW50SWRzOiBBcnJheS5mcm9tKG1vbWVudElkU2V0KSxcbiAgICBkZXRhY2hlZE1vZGVsSWRzOiBBcnJheS5mcm9tKGRldGFjaGVkTW9kZWxJZFNldCksXG4gICAganVzdGlmaWNhdGlvbklkczogQXJyYXkuZnJvbShqdXN0aWZpY2F0aW9uSWRTZXQpLFxuICAgIGRlc2NyaXB0ZW1JZHM6IEFycmF5LmZyb20oZGVzY3JpcHRlbUlkU2V0KVxuICB9XG59XG5cbi8qKlxuICogQXRvbWljYWxseSBkZWxldGVzIGFsbCBkZXNjcmlwdGVtcywganVzdGlmaWNhdGlvbnMsIGFuZCBzcGVjaWZpYyBzeW5jaHJvbmljXG4gKiBjYXRlZ29yeSBpbnN0YW5jZXMgaW4gYGltcGFjdGAgaW5zaWRlIGEgc2luZ2xlIGBwaW5pYUhpc3RvcnlgIHRyYW5zYWN0aW9uIHNvXG4gKiBVbmRvL1JlZG8gcmVzdG9yZXMgdGhlIGVudGlyZSBnZW5lcmljIHN5bmNocm9uaWMgc3VidHJlZSBpbiBvbmUgc3RlcC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlbGV0ZUdlbmVyaWNTeW5jaHJvbmljU3VidHJlZUF0b21pY2FsbHkgKFxuICBpbXBhY3Q6IEdlbmVyaWNTeW5jaHJvbmljRGVsZXRpb25JbXBhY3QsXG4gIHJvb3RMYWJlbDogc3RyaW5nXG4pOiBib29sZWFuIHtcbiAgaWYgKCFpbXBhY3Quc3BlY2lmaWNDYXRlZ29yeUlkcy5sZW5ndGgpIHJldHVybiBmYWxzZVxuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbiAgY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuICBjb25zdCBoaXN0b3J5ID0gdXNlSGlzdG9yeSgpXG4gIGNvbnN0IHJlcG8gPSBzdG9yZS5nZXRSZXBvKClcbiAgY29uc3QgeyBmb2N1c2VkU3NjSWQsIGNsZWFyRm9jdXNlZFN5bmNocm9uaWNDYXRlZ29yeSB9ID0gdXNlU3luY2hyb25pY0NhdGVnb3J5Rm9jdXMoKVxuXG4gIGNvbnN0IGRlbGV0ZWRJZFNldCA9IG5ldyBTZXQoaW1wYWN0LnNwZWNpZmljQ2F0ZWdvcnlJZHMpXG4gIGNvbnN0IHN1cnZpdmluZ1BhcmVudElkcyA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgaWQgb2YgaW1wYWN0LnNwZWNpZmljQ2F0ZWdvcnlJZHMpIHtcbiAgICBjb25zdCBzc2MgPSByZXBvLlNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LmZpbmQoaWQpXG4gICAgaWYgKHNzYz8ucGFyZW50SWQgJiYgIWRlbGV0ZWRJZFNldC5oYXMoc3NjLnBhcmVudElkKSkge1xuICAgICAgc3Vydml2aW5nUGFyZW50SWRzLmFkZChzc2MucGFyZW50SWQpXG4gICAgfVxuICB9XG5cbiAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGBEZWxldGUgZ2VuZXJpYyBzeW5jaHJvbmljIHN1YnRyZWUgXCIke3Jvb3RMYWJlbH1cImApXG4gIHRyeSB7XG4gICAgZm9yIChjb25zdCBpZCBvZiBpbXBhY3QuZGVzY3JpcHRlbUlkcykge1xuICAgICAgcmVwby5EZXNjcmlwdGVtLndoZXJlKCdpZCcsIGlkKS5kZWxldGUoKVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGlkIG9mIGltcGFjdC5qdXN0aWZpY2F0aW9uSWRzKSB7XG4gICAgICByZXBvLkp1c3RpZmljYXRpb24ud2hlcmUoJ2lkJywgaWQpLmRlbGV0ZSgpXG4gICAgfVxuICAgIGZvciAoY29uc3QgaWQgb2YgaW1wYWN0LnNwZWNpZmljQ2F0ZWdvcnlJZHMpIHtcbiAgICAgIHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkud2hlcmUoJ2lkJywgaWQpLmRlbGV0ZSgpXG4gICAgfVxuICAgIC8vIENsZWFyIHN0YWxlIGFic3RyYWN0aW9uVHlwZS9jcml0ZXJpb24gb24gYW55IHN1cnZpdmluZyBwYXJlbnQgdGhhdCBiZWNhbWUgYSBsZWFmXG4gICAgZm9yIChjb25zdCBwYXJlbnRJZCBvZiBzdXJ2aXZpbmdQYXJlbnRJZHMpIHtcbiAgICAgIGNvbnN0IHJlbWFpbmluZyA9IHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkud2hlcmUoJ3BhcmVudElkJywgcGFyZW50SWQpLmdldCgpXG4gICAgICBpZiAocmVtYWluaW5nLmxlbmd0aCA+IDApIGNvbnRpbnVlXG4gICAgICBjb25zdCBwYXJlbnQgPSByZXBvLlNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LmZpbmQocGFyZW50SWQpXG4gICAgICBpZiAocGFyZW50ICYmIChwYXJlbnQuYWJzdHJhY3Rpb25UeXBlIHx8IHBhcmVudC5jcml0ZXJpb24pKSB7XG4gICAgICAgIHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkud2hlcmUoJ2lkJywgcGFyZW50SWQpLnVwZGF0ZSh7XG4gICAgICAgICAgYWJzdHJhY3Rpb25UeXBlOiAnJyxcbiAgICAgICAgICBjcml0ZXJpb246ICcnXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3Blbikge1xuICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICB9XG4gICAgdGhyb3cgZXJyXG4gIH1cblxuICBpZiAoZm9jdXNlZFNzY0lkLnZhbHVlICYmIGltcGFjdC5zcGVjaWZpY0NhdGVnb3J5SWRzLmluY2x1ZGVzKGZvY3VzZWRTc2NJZC52YWx1ZSkpIHtcbiAgICBjbGVhckZvY3VzZWRTeW5jaHJvbmljQ2F0ZWdvcnkoKVxuICB9XG4gIGlmIChcbiAgICBpc3RvcmUuaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQgJiZcbiAgICBpbXBhY3QuZGVzY3JpcHRlbUlkcy5pbmNsdWRlcyhpc3RvcmUuaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQpXG4gICkge1xuICAgIGlzdG9yZS5oaWdobGlnaHRlZERlc2NyaXB0ZW1JZCA9ICcnXG4gIH1cblxuICByZXR1cm4gdHJ1ZVxufVxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgSGFybW9uaXplZCBHZW5lcmljIFN5bmNocm9uaWMgQ2F0ZWdvcnkgdHJlZSBub2RlIGZvciB0aGUgbGVmdCBzaWRlYmFyOlxuICAgIC0gVXNlcyB0aGUgdW5pZmllZCBgU3luY2hyb25pY0NvbG9yUGlja2VyYCB0cmFpbGluZyBvbiBob3ZlciB3aXRoIGF0b21pYyBVbmRvL1JlZG9cbiAgICAtIFNpbmdsZSBjbGlja2FibGUgZW50cnkgcGVyIG9jY3VycmVuY2UgaW4gdGhlIDFzdCBwaWxsIG1lbnU6IGNlbnRlcnMgb24gdGhlXG4gICAgICBtb21lbnQsIGhpZ2hsaWdodHMgdGhlIHNwZWNpZmljIGNhdGVnb3J5IGluIGJvdGggdGhlIG1vbWVudCdzIG1pbmktZ3JhcGhcbiAgICAgIGFuZCB0aGUgZnVsbCBzeW5jaHJvbmljIGdyYXBoIChvcGVuaW5nIGl0IGF1dG9tYXRpY2FsbHkpXG4gICAgLSBTdHlsZWQgMy1kb3RzIChg4ouuYCkgbWVudSB3aXRoIFJlbmFtZSAoYXRvbWljKSwgRGVsZXRlICh3aXRoIHdhcm5pbmcgZGlhbG9nXG4gICAgICBzaG93aW5nIGFmZmVjdGVkIGdlbmVyaWMgY2F0ZWdvcmllcywgc3BlY2lmaWMgaW5zdGFuY2VzLCBhbmQgbW9tZW50cyArXG4gICAgICBDYW5jZWwgKyBhdG9taWMgVW5kby9SZWRvKSwgYW5kIGEgY29tcGFjdCBsaXN0IG9mIGFsbCBhc3NvY2lhdGVkIGRlc2NyaXB0ZW1zXG4gIC0tPlxuICA8ZGl2XG4gICAgdi1pZj1cImdlbmVyaWNjYXRlZ29yeVwiXG4gICAgY2xhc3M9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNvbnRhaW5lciByb3dcIlxuICAgIDpkYXRhLWdlbmVyaWNjYXRlZ29yeT1cImdlbmVyaWNjYXRlZ29yeS5uYW1lXCJcbiAgPlxuICAgIDxjdXN0b20tZXhwYW5zaW9uLWl0ZW1cbiAgICAgIGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1ib2R5XCJcbiAgICAgIDpleHBhbmQtaWNvbi1jbGFzcz1cInsgaW52aXNpYmxlOiBnZW5lcmljY2F0ZWdvcnkuY2hpbGRyZW4/Lmxlbmd0aCA9PT0gMCB9XCJcbiAgICA+XG4gICAgICA8dGVtcGxhdGUgI2hlYWRlcj5cbiAgICAgICAgPERyYWdFbGVtZW50XG4gICAgICAgICAgY2xhc3M9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LW5hbWVcIlxuICAgICAgICAgIDpjbGFzcz1cInsgJ2hhcy1lcnJvcic6IGdlbmVyaWNjYXRlZ29yeS5lcnJvcnM/Lmxlbmd0aCB9XCJcbiAgICAgICAgICA6c3R5bGU9XCJ7IGJhY2tncm91bmRDb2xvcjogZ2VuZXJpY2NhdGVnb3J5LmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiXG4gICAgICAgICAgdHlwZT1cImdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgICAgIDpkYXRhPVwiZ2VuZXJpY2NhdGVnb3J5Lm5hbWVcIlxuICAgICAgICA+XG4gICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgY2xhc3M9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWhhbmRsZVwiXG4gICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1zLWJveFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICB2LWlmPVwiaXNTcGVjaWFsaXphdGlvblwiXG4gICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgbmFtZT1cIm1kaS10cmlhbmdsZS1vdXRsaW5lXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgIHYtaWY9XCJpc0FnZ3JlZ2F0aW9uXCJcbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICBuYW1lPVwibWRpLWNhcmRzLWRpYW1vbmQtb3V0bGluZVwiXG4gICAgICAgICAgLz5cblxuICAgICAgICAgIDxxLXRvb2x0aXBcbiAgICAgICAgICAgIHYtaWY9XCJnZW5lcmljY2F0ZWdvcnkuZXJyb3JzPy5sZW5ndGhcIlxuICAgICAgICAgICAgY2xhc3M9XCJiZy1yZWQtNVwiXG4gICAgICAgICAgICBhbmNob3I9XCJ0b3AgcmlnaHRcIlxuICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8ZGl2IHYtZm9yPVwiKGVycm9yLCBrZXkpIGluIGdlbmVyaWNjYXRlZ29yeS5lcnJvcnNcIiA6a2V5PVwia2V5XCI+XG4gICAgICAgICAgICAgIHt7IGVycm9yIH19XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L3EtdG9vbHRpcD5cblxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1sYWJlbFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJnc2MtbmFtZS10ZXh0XCI+XG4gICAgICAgICAgICAgIHt7IGRpc3BsYXlOYW1lIH19XG4gICAgICAgICAgICA8L3NwYW4+XG5cbiAgICAgICAgICAgIDwhLS0gMXN0IHBpbGw6IGN1cnJlbnQgaW50ZXJ2aWV3IG9jY3VycmVuY2VzIChzaW5nbGUgbGluayBwZXIgb2NjdXJyZW5jZSkgLS0+XG4gICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgOnRpdGxlPVwiY3VycmVudEludGVydmlld01vbWVudHNMYWJlbFwiXG4gICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgIGNsYXNzPVwiZ3NjLWNvdW50LXBpbGxcIlxuICAgICAgICAgICAgICBAY2xpY2suc3RvcFxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8cS1tZW51XG4gICAgICAgICAgICAgICAgdi1tb2RlbD1cImN1cnJlbnRNZW51T3BlblwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJnc2MtcGlsbC1tZW51XCJcbiAgICAgICAgICAgICAgICBhbmNob3I9XCJib3R0b20gbGVmdFwiXG4gICAgICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtY3R4LW1lbnVcIiBAY2xpY2suc3RvcD5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtY3R4LWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ3NjLWN0eC10aXRsZSBlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwuY3VycmVudEludGVydmlld01vbWVudHNUaXRsZScpIH19XG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPHEtbGlzdCBkZW5zZSBjbGFzcz1cImdzYy1jdHgtbGlzdFwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJvY2MgaW4gY3VycmVudEludGVydmlld09jY3VycmVuY2VzXCJcbiAgICAgICAgICAgICAgICAgICAgICA6a2V5PVwib2NjLnNzY0lkXCJcbiAgICAgICAgICAgICAgICAgICAgICB2LWNsb3NlLXBvcHVwXG4gICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiZm9jdXNPY2N1cnJlbmNlKG9jYylcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImdzYy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCIxNXB4XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgOnN0eWxlPVwie1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogb2NjLm1vbWVudENvbG9yIHx8ICd0cmFuc3BhcmVudCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyUmFkaXVzOiAnM3B4J1xuICAgICAgICAgICAgICAgICAgICAgICAgICB9XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gY2xhc3M9XCJlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgb2NjLm1vbWVudE5hbWUgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgIHYtaWY9XCJjdXJyZW50SW50ZXJ2aWV3T2NjdXJyZW5jZXMubGVuZ3RoID09PSAwXCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInRleHQtZ3JleS02IHRleHQtY2FwdGlvblwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLm5vTW9tZW50cycpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICA8L3EtbGlzdD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgIHt7IGN1cnJlbnRJbnRlcnZpZXdPY2N1cnJlbmNlcy5sZW5ndGggfX1cbiAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdzYy1waWxsLXNlcFwiPi88L3NwYW4+XG4gICAgICAgICAgICA8IS0tIDJuZCBwaWxsOiB0b3RhbCBvY2N1cnJlbmNlcyBhY3Jvc3MgaW50ZXJ2aWV3cyAmIGRldGFjaGVkIG1vZGVscyAtLT5cbiAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICA6dGl0bGU9XCJtb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICBjbGFzcz1cImdzYy1jb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgQGNsaWNrLnN0b3BcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJhbGxNZW51T3BlblwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJnc2MtcGlsbC1tZW51XCJcbiAgICAgICAgICAgICAgICBhbmNob3I9XCJib3R0b20gbGVmdFwiXG4gICAgICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtY3R4LW1lbnVcIiBAY2xpY2suc3RvcD5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtY3R4LWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ3NjLWN0eC10aXRsZSBlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwuYWxsT2NjdXJyZW5jZXNUaXRsZScpIH19XG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPHEtbGlzdCBkZW5zZSBjbGFzcz1cImdzYy1jdHgtbGlzdFwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJlbnRyeSBpbiBpbnRlcnZpZXdDb3VudHNcIlxuICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJlbnRyeS5pbnRlcnZpZXdJZFwiXG4gICAgICAgICAgICAgICAgICAgICAgdi1jbG9zZS1wb3B1cFxuICAgICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICAgIDphY3RpdmU9XCJlbnRyeS5pbnRlcnZpZXdJZCA9PT0gY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgICAgICAgICAgICA6dG89XCJpbnRlcnZpZXdSb3V0ZShlbnRyeS5pbnRlcnZpZXdJZClcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInN3aXRjaEludGVydmlldyhlbnRyeS5pbnRlcnZpZXdJZClcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImdzYy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY29tbWVudC10ZXh0LW91dGxpbmVcIiBzaXplPVwiMTVweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gY2xhc3M9XCJlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgZW50cnkubGFiZWwgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBzaWRlIGNsYXNzPVwiZ3NjLWNvdW50LXNpZGVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IGVudHJ5LmNvdW50IH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgIHYtZm9yPVwiZG0gaW4gZGV0YWNoZWRNb2RlbEVudHJpZXNcIlxuICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJkbS5tb2RlbElkXCJcbiAgICAgICAgICAgICAgICAgICAgICB2LWNsb3NlLXBvcHVwXG4gICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwib3BlbkRldGFjaGVkTW9kZWwoZG0ubW9kZWxJZClcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImdzYy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY3ViZS1vdXRsaW5lXCIgc2l6ZT1cIjE1cHhcIiBjb2xvcj1cInRlYWwtN1wiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gY2xhc3M9XCJlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgZG0ubmFtZSB9fVxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIHNpZGUgY2xhc3M9XCJnc2MtY291bnQtc2lkZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgZG0uY291bnQgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgdi1pZj1cImludGVydmlld0NvdW50cy5sZW5ndGggPT09IDAgJiYgZGV0YWNoZWRNb2RlbEVudHJpZXMubGVuZ3RoID09PSAwXCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInRleHQtZ3JleS02IHRleHQtY2FwdGlvblwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLm5vTW9tZW50cycpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICA8L3EtbGlzdD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgIHt7IG1vbWVudHMubGVuZ3RoICsgZGV0YWNoZWRNb2RlbEluZm9zLmxlbmd0aCB9fVxuICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICA8L3NwYW4+XG5cbiAgICAgICAgICA8cS1zcGFjZSAvPlxuXG4gICAgICAgICAgPCEtLSBIYXJtb25pemVkIDMtZG90cyBjb250ZXh0IG1lbnUgLS0+XG4gICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICBpY29uPVwibWRpLWRvdHMtdmVydGljYWxcIlxuICAgICAgICAgICAgY2xhc3M9XCJnc2MtbWVudS1idG5cIlxuICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtbWVudS1vcGVuJzogbWVudU9wZW4gfVwiXG4gICAgICAgICAgICBAY2xpY2suc3RvcFxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLW1lbnVcbiAgICAgICAgICAgICAgdi1tb2RlbD1cIm1lbnVPcGVuXCJcbiAgICAgICAgICAgICAgYW5jaG9yPVwiYm90dG9tIHJpZ2h0XCJcbiAgICAgICAgICAgICAgc2VsZj1cInRvcCByaWdodFwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtY3R4LW1lbnUgZ3NjLWN0eC1tZW51LXdpZGVcIiBAY2xpY2suc3RvcD5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3NjLWN0eC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcCBlbGxpcHNpc1wiPlxuICAgICAgICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1zLWJveFwiXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cIjE1cHhcIlxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicS1tci14cyB0ZXh0LXByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdzYy1jdHgtdGl0bGUgZWxsaXBzaXNcIj57eyBkaXNwbGF5TmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1jbG9zZVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljaz1cIm1lbnVPcGVuID0gZmFsc2VcIlxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDxxLWxpc3QgZGVuc2UgY2xhc3M9XCJnc2MtY3R4LWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIEBjbGljaz1cIm9wZW5SZW5hbWVEaWFsb2dcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cImdzYy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLXBlbmNpbC1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNNb2RlbC5yZW5hbWVDYXRlZ29yeScpIH19XG4gICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgICAgICAgPHEtaXRlbSBjbGlja2FibGUgY2xhc3M9XCJ0ZXh0LW5lZ2F0aXZlXCIgQGNsaWNrPVwiY29uZmlybURlbGV0ZUNhdGVnb3J5XCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJnc2MtY3R4LWF2YXRhclwiPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1kZWxldGUtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJuZWdhdGl2ZVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmRlbGV0ZUNhdGVnb3J5JykgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICAgICAgICAgIDwvcS1saXN0PlxuXG4gICAgICAgICAgICAgICAgPHEtc2VwYXJhdG9yIC8+XG5cbiAgICAgICAgICAgICAgICA8IS0tIENvbXBhY3QgbGlzdCBvZiBhbGwgZGVzY3JpcHRlbXMgdXNlZCBieSBhbGwgaW5zdGFuY2VzIC0tPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtZGVzY3JpcHRlbXMtaGVhZGVyXCI+XG4gICAgICAgICAgICAgICAgICB7e1xuICAgICAgICAgICAgICAgICAgICB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmRlc2NyaXB0ZW1zU2VjdGlvblRpdGxlJywge1xuICAgICAgICAgICAgICAgICAgICAgIGNvdW50OiBhc3NvY2lhdGVkRGVzY3JpcHRlbXMubGVuZ3RoXG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJnc2MtZGVzY3JpcHRlbXMtbGlzdFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICB2LWlmPVwiYXNzb2NpYXRlZERlc2NyaXB0ZW1zLmxlbmd0aCA9PT0gMFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZ3NjLWRlc2NyaXB0ZW0tZW1wdHlcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLm5vRGVzY3JpcHRlbXMnKSB9fVxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgIHYtZm9yPVwiZGVzYyBpbiBhc3NvY2lhdGVkRGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgICAgICAgICA6a2V5PVwiZGVzYy5pZFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZ3NjLWRlc2NyaXB0ZW0tcm93XCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwib25DbGlja0Rlc2NyaXB0ZW0oZGVzYylcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1mb3JtYXQtcXVvdGUtb3BlblwiXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cIjEycHhcIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwiZ3JleS02XCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImdzYy1kZXNjcmlwdGVtLWljb25cIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImdzYy1kZXNjcmlwdGVtLXRleHRcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7eyBkZXNjLnRleHQgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICAgIHYtaWY9XCJkZXNjLmludGVydmlld0xhYmVsXCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImdzYy1kZXNjcmlwdGVtLWludGVydmlld1wiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICB7eyBkZXNjLmludGVydmlld0xhYmVsIH19XG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvcS1tZW51PlxuICAgICAgICAgIDwvcS1idG4+XG5cbiAgICAgICAgICA8IS0tIFVuaWZpZWQgY29sb3IgcGlja2VyIGF0IGVuZCBvZiByb3csIHZpc2libGUgb24gaG92ZXIgLS0+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJvbi1uYW1lLWhvdmVyXCI+XG4gICAgICAgICAgICA8U3luY2hyb25pY0NvbG9yUGlja2VyXG4gICAgICAgICAgICAgIHYtbW9kZWw9XCJjYXRlZ29yeUNvbG9yXCJcbiAgICAgICAgICAgICAgbW9kZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9EcmFnRWxlbWVudD5cbiAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuXCI+XG4gICAgICAgIDxTaWRlYmFyU3luY2hyb25pY0NhdGVnb3J5XG4gICAgICAgICAgdi1mb3I9XCJjYXQgaW4gZ2VuZXJpY2NhdGVnb3J5LmNoaWxkcmVuXCJcbiAgICAgICAgICA6a2V5PVwiY2F0Lm5hbWVcIlxuICAgICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgICA6Z2VuZXJpY2NhdGVnb3J5PVwiY2F0XCJcbiAgICAgICAgICA6Y3VycmVudC1pbnRlcnZpZXctaWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWQgPz8gJydcIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG4gICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VSb3V0ZXIgfSBmcm9tICd2dWUtcm91dGVyJ1xuaW1wb3J0IHsgdXNlUXVhc2FyIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnY29tcG9uZW50cy9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbmltcG9ydCBEcmFnRWxlbWVudCBmcm9tICdjb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSdcbmltcG9ydCB7IHN0cmlwQ29udGV4dEZyb21OYW1lIH0gZnJvbSAnY29tcG9uZW50cy91dGlsJ1xuaW1wb3J0IHR5cGUgTW9tZW50IGZyb20gJ3N0b3Jlcy9tb2RlbHMvbW9tZW50J1xuaW1wb3J0IHR5cGUgSW50ZXJ2aWV3IGZyb20gJ3N0b3Jlcy9tb2RlbHMvaW50ZXJ2aWV3J1xuaW1wb3J0IHR5cGUgU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwgZnJvbSAnc3RvcmVzL21vZGVscy9zcGVjaWZpY3N5bmNocm9uaWNtb2RlbCdcbmltcG9ydCB7XG4gIHVzZVByb2plY3RTdG9yZSxcbiAgdHlwZSBHZW5lcmljQ2F0ZWdvcnksXG4gIHR5cGUgR3JhcGhJbmZvLFxuICB0eXBlIENvbnRhaW5lckluZm9cbn0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgdXNlU3luY2hyb25pY011dGF0aW9ucyB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VTeW5jaHJvbmljTXV0YXRpb25zJ1xuaW1wb3J0IHsgdXNlU3luY2hyb25pY0NhdGVnb3J5Rm9jdXMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlU3luY2hyb25pY0NhdGVnb3J5Rm9jdXMnXG5pbXBvcnQge1xuICBjb21wdXRlR2VuZXJpY1N5bmNocm9uaWNEZWxldGlvbkltcGFjdCxcbiAgZGVsZXRlR2VuZXJpY1N5bmNocm9uaWNTdWJ0cmVlQXRvbWljYWxseVxufSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9nZW5lcmljU3luY2hyb25pY0RlbGV0aW9uJ1xuaW1wb3J0IFN5bmNocm9uaWNDb2xvclBpY2tlciBmcm9tICdzcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY0NvbG9yUGlja2VyLnZ1ZSdcblxuaW50ZXJmYWNlIEN1cnJlbnRJbnRlcnZpZXdPY2N1cnJlbmNlIHtcbiAgc3NjSWQ6IHN0cmluZ1xuICBtb21lbnRJZDogc3RyaW5nXG4gIG1vbWVudE5hbWU6IHN0cmluZ1xuICBtb21lbnRDb2xvcjogc3RyaW5nXG4gIG1vZGVsSWQ6IHN0cmluZ1xufVxuXG5pbnRlcmZhY2UgSW50ZXJ2aWV3T2NjdXJyZW5jZUNvdW50IHtcbiAgaW50ZXJ2aWV3SWQ6IHN0cmluZ1xuICBsYWJlbDogc3RyaW5nXG4gIGNvdW50OiBudW1iZXJcbn1cblxuaW50ZXJmYWNlIERldGFjaGVkTW9kZWxFbnRyeSB7XG4gIG1vZGVsSWQ6IHN0cmluZ1xuICBuYW1lOiBzdHJpbmdcbiAgY291bnQ6IG51bWJlclxufVxuXG5pbnRlcmZhY2UgQXNzb2NpYXRlZERlc2NyaXB0ZW1FbnRyeSB7XG4gIGlkOiBzdHJpbmdcbiAgdGV4dDogc3RyaW5nXG4gIGludGVydmlld0lkOiBzdHJpbmdcbiAgaW50ZXJ2aWV3TGFiZWw6IHN0cmluZ1xuICBzc2NJZDogc3RyaW5nXG4gIG1vZGVsSWQ6IHN0cmluZ1xuICBtb21lbnRJZDogc3RyaW5nXG59XG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU2lkZWJhclN5bmNocm9uaWNDYXRlZ29yeSdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgcHJvamVjdElkOiBzdHJpbmdcbiAgZ2VuZXJpY2NhdGVnb3J5OiBHZW5lcmljQ2F0ZWdvcnlcbiAgZ2VuZXJpY0dyYXBoczogR3JhcGhJbmZvXG4gIGN1cnJlbnRJbnRlcnZpZXdJZD86IHN0cmluZ1xufT4oKSwge1xuICBjdXJyZW50SW50ZXJ2aWV3SWQ6ICcnXG59KVxuXG5jb25zdCAkcSA9IHVzZVF1YXNhcigpXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5jb25zdCB7XG4gIHJlbmFtZU9yTWVyZ2VJbnN0YW5jZXMsXG4gIHVuaWZ5Q2F0ZWdvcnlDb2xvclxufSA9IHVzZVN5bmNocm9uaWNNdXRhdGlvbnMoKVxuY29uc3QgeyByZXF1ZXN0Rm9jdXNTeW5jaHJvbmljQ2F0ZWdvcnkgfSA9IHVzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzKClcblxuY29uc3QgbWVudU9wZW4gPSByZWYoZmFsc2UpXG5jb25zdCBjdXJyZW50TWVudU9wZW4gPSByZWYoZmFsc2UpXG5jb25zdCBhbGxNZW51T3BlbiA9IHJlZihmYWxzZSlcblxuY29uc3QgZGlzcGxheU5hbWUgPSBjb21wdXRlZCgoKSA9PiBzdHJpcENvbnRleHRGcm9tTmFtZShwcm9wcy5nZW5lcmljY2F0ZWdvcnkubmFtZSkpXG5jb25zdCBpc0FnZ3JlZ2F0aW9uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuZ2VuZXJpY2NhdGVnb3J5LmFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJylcbmNvbnN0IGlzU3BlY2lhbGl6YXRpb24gPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5nZW5lcmljY2F0ZWdvcnkuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nKVxuXG5jb25zdCBtb21lbnRzID0gY29tcHV0ZWQoKCk6IE1vbWVudFtdID0+IHtcbiAgY29uc3QgbW9tZW50SWRzID0gcHJvcHMuZ2VuZXJpY2NhdGVnb3J5Lmluc3RhbmNlc1xuICAgIC5tYXAoKHNzYykgPT4gcHJvcHMuZ2VuZXJpY0dyYXBocy5pbnN0YW5jZUlkVG9Db250YWluZXJJbmZvW3NzYy5pZF0/Lm1vbWVudElkKVxuICAgIC5maWx0ZXIoKGlkKTogaWQgaXMgc3RyaW5nID0+IEJvb2xlYW4oaWQpKVxuICByZXR1cm4gc3RvcmUuZ2V0TW9tZW50cyhtb21lbnRJZHMpXG59KVxuXG5jb25zdCBkZXRhY2hlZE1vZGVsSW5mb3MgPSBjb21wdXRlZCgoKTogQ29udGFpbmVySW5mb1tdID0+XG4gIHByb3BzLmdlbmVyaWNjYXRlZ29yeS5pbnN0YW5jZXNcbiAgICAubWFwKChzc2MpID0+IHByb3BzLmdlbmVyaWNHcmFwaHMuaW5zdGFuY2VJZFRvQ29udGFpbmVySW5mb1tzc2MuaWRdKVxuICAgIC5maWx0ZXIoKGluZm8pOiBpbmZvIGlzIENvbnRhaW5lckluZm8gPT4gQm9vbGVhbihpbmZvPy5kZXRhY2hlZE1vZGVsSWQpKVxuKVxuXG5jb25zdCBjdXJyZW50SW50ZXJ2aWV3T2NjdXJyZW5jZXMgPSBjb21wdXRlZCgoKTogQ3VycmVudEludGVydmlld09jY3VycmVuY2VbXSA9PiB7XG4gIGlmICghcHJvcHMuY3VycmVudEludGVydmlld0lkKSByZXR1cm4gW11cbiAgY29uc3QgbW9tZW50QnlJZCA9IG5ldyBNYXA8c3RyaW5nLCBNb21lbnQ+KG1vbWVudHMudmFsdWUubWFwKChtKSA9PiBbbS5pZCwgbV0pKVxuICBjb25zdCBvdXQ6IEN1cnJlbnRJbnRlcnZpZXdPY2N1cnJlbmNlW10gPSBbXVxuICBmb3IgKGNvbnN0IHNzYyBvZiBwcm9wcy5nZW5lcmljY2F0ZWdvcnkuaW5zdGFuY2VzKSB7XG4gICAgY29uc3QgaW5mbyA9IHByb3BzLmdlbmVyaWNHcmFwaHMuaW5zdGFuY2VJZFRvQ29udGFpbmVySW5mb1tzc2MuaWRdXG4gICAgaWYgKCFpbmZvPy5tb21lbnRJZCkgY29udGludWVcbiAgICBjb25zdCBtb21lbnQgPSBtb21lbnRCeUlkLmdldChpbmZvLm1vbWVudElkKVxuICAgIGlmICghbW9tZW50IHx8IG1vbWVudC5pbnRlcnZpZXdJZCAhPT0gcHJvcHMuY3VycmVudEludGVydmlld0lkKSBjb250aW51ZVxuICAgIG91dC5wdXNoKHtcbiAgICAgIHNzY0lkOiBzc2MuaWQsXG4gICAgICBtb21lbnRJZDogbW9tZW50LmlkLFxuICAgICAgbW9tZW50TmFtZTogbW9tZW50Lm5hbWUsXG4gICAgICBtb21lbnRDb2xvcjogbW9tZW50LmNvbG9yIHx8ICcnLFxuICAgICAgbW9kZWxJZDogaW5mby5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkIHx8IG1vbWVudC5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbD8uaWQgfHwgJydcbiAgICB9KVxuICB9XG4gIHJldHVybiBvdXRcbn0pXG5cbmNvbnN0IGludGVydmlld0NvdW50cyA9IGNvbXB1dGVkKCgpOiBJbnRlcnZpZXdPY2N1cnJlbmNlQ291bnRbXSA9PiB7XG4gIGlmICghYWxsTWVudU9wZW4udmFsdWUpIHJldHVybiBbXVxuICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gIGNvbnN0IGxhYmVsQnlJZCA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KFxuICAgIHJlcG8uSW50ZXJ2aWV3LmdldCgpLm1hcCgoaTogSW50ZXJ2aWV3KSA9PiBbaS5pZCwgaS5sYWJlbF0pXG4gIClcbiAgY29uc3QgY291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKVxuICBmb3IgKGNvbnN0IG0gb2YgbW9tZW50cy52YWx1ZSkge1xuICAgIGlmICghbS5pbnRlcnZpZXdJZCkgY29udGludWVcbiAgICBjb3VudHMuc2V0KG0uaW50ZXJ2aWV3SWQsIChjb3VudHMuZ2V0KG0uaW50ZXJ2aWV3SWQpID8/IDApICsgMSlcbiAgfVxuICByZXR1cm4gQXJyYXkuZnJvbShjb3VudHMuZW50cmllcygpKS5tYXAoKFtpbnRlcnZpZXdJZCwgY291bnRdKSA9PiAoe1xuICAgIGludGVydmlld0lkLFxuICAgIGxhYmVsOiBsYWJlbEJ5SWQuZ2V0KGludGVydmlld0lkKSA/PyBpbnRlcnZpZXdJZCxcbiAgICBjb3VudFxuICB9KSlcbn0pXG5cbmNvbnN0IGRldGFjaGVkTW9kZWxFbnRyaWVzID0gY29tcHV0ZWQoKCk6IERldGFjaGVkTW9kZWxFbnRyeVtdID0+IHtcbiAgaWYgKCFkZXRhY2hlZE1vZGVsSW5mb3MudmFsdWUubGVuZ3RoKSByZXR1cm4gW11cbiAgY29uc3QgcmVwbyA9IHN0b3JlLmdldFJlcG8oKVxuICBjb25zdCBtb2RlbElkcyA9IGRldGFjaGVkTW9kZWxJbmZvcy52YWx1ZS5tYXAoKGluZm8pID0+IGluZm8uc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZClcbiAgY29uc3QgbW9kZWxzID0gcmVwby5TcGVjaWZpY1N5bmNocm9uaWNNb2RlbC5maW5kKG1vZGVsSWRzKSBhcyBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbFtdXG4gIGNvbnN0IG5hbWVCeUlkID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4obW9kZWxzLm1hcCgobSkgPT4gW20uaWQsIG0ubmFtZV0pKVxuICBjb25zdCBjb3VudHMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpXG4gIGZvciAoY29uc3QgaWQgb2YgbW9kZWxJZHMpIHtcbiAgICBjb3VudHMuc2V0KGlkLCAoY291bnRzLmdldChpZCkgPz8gMCkgKyAxKVxuICB9XG4gIHJldHVybiBBcnJheS5mcm9tKGNvdW50cy5lbnRyaWVzKCkpLm1hcCgoW21vZGVsSWQsIGNvdW50XSkgPT4gKHtcbiAgICBtb2RlbElkLFxuICAgIG5hbWU6IG5hbWVCeUlkLmdldChtb2RlbElkKSA/PyBtb2RlbElkLFxuICAgIGNvdW50XG4gIH0pKVxufSlcblxuLyoqXG4gKiBMYXppbHkgY29sbGVjdCBhbGwgZGVzY3JpcHRlbXMgdXNlZCBhY3Jvc3MgYWxsIGBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeWBcbiAqIGluc3RhbmNlcyBvZiB0aGlzIGdlbmVyaWMgY2F0ZWdvcnkgKG9ubHkgY29tcHV0ZWQgd2hpbGUgdGhlIGDii65gIG1lbnUgaXMgb3BlblxuICogc28gbGFyZ2UgcHJvamVjdHMgbGlrZSBTVEgyUyByZW1haW4gaW5zdGFudCB0byByZW5kZXIpLlxuICovXG5jb25zdCBhc3NvY2lhdGVkRGVzY3JpcHRlbXMgPSBjb21wdXRlZCgoKTogQXNzb2NpYXRlZERlc2NyaXB0ZW1FbnRyeVtdID0+IHtcbiAgaWYgKCFtZW51T3Blbi52YWx1ZSkgcmV0dXJuIFtdXG4gIGNvbnN0IHJlcG8gPSBzdG9yZS5nZXRSZXBvKClcbiAgY29uc3QgaW50ZXJ2aWV3TGFiZWxCeUlkID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oXG4gICAgcmVwby5JbnRlcnZpZXcuZ2V0KCkubWFwKChpOiBJbnRlcnZpZXcpID0+IFtpLmlkLCBpLmxhYmVsXSlcbiAgKVxuICBjb25zdCBzZWVuSWRzID0gbmV3IFNldDxzdHJpbmc+KClcbiAgY29uc3QgZW50cmllczogQXNzb2NpYXRlZERlc2NyaXB0ZW1FbnRyeVtdID0gW11cblxuICBmb3IgKGNvbnN0IHNzYyBvZiBwcm9wcy5nZW5lcmljY2F0ZWdvcnkuaW5zdGFuY2VzKSB7XG4gICAgY29uc3QgZnVsbFNzYyA9IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KHNzYy5pZClcbiAgICBjb25zdCBkZXNjcmlwdGVtcyA9IGZ1bGxTc2M/Lmp1c3RpZmljYXRpb24/LmRlc2NyaXB0ZW1zID8/IFtdXG4gICAgY29uc3QgY29udGFpbmVySW5mbyA9IHByb3BzLmdlbmVyaWNHcmFwaHMuaW5zdGFuY2VJZFRvQ29udGFpbmVySW5mb1tzc2MuaWRdXG4gICAgZm9yIChjb25zdCBkIG9mIGRlc2NyaXB0ZW1zKSB7XG4gICAgICBpZiAoIWQ/LmlkIHx8IHNlZW5JZHMuaGFzKGQuaWQpKSBjb250aW51ZVxuICAgICAgc2Vlbklkcy5hZGQoZC5pZClcbiAgICAgIGNvbnN0IGh5ZHJhdGVkID0gc3RvcmUuZ2V0RGVzY3JpcHRlbShkLmlkKVxuICAgICAgY29uc3QgdGV4dCA9IChoeWRyYXRlZD8udGV4dCB8fCBkLnRleHQgfHwgJycpLnRyaW0oKVxuICAgICAgaWYgKCF0ZXh0KSBjb250aW51ZVxuICAgICAgZW50cmllcy5wdXNoKHtcbiAgICAgICAgaWQ6IGQuaWQsXG4gICAgICAgIHRleHQsXG4gICAgICAgIGludGVydmlld0lkOiBkLmludGVydmlld0lkIHx8ICcnLFxuICAgICAgICBpbnRlcnZpZXdMYWJlbDogaW50ZXJ2aWV3TGFiZWxCeUlkLmdldChkLmludGVydmlld0lkKSA/PyAnJyxcbiAgICAgICAgc3NjSWQ6IHNzYy5pZCxcbiAgICAgICAgbW9kZWxJZDogY29udGFpbmVySW5mbz8uc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCA/PyAnJyxcbiAgICAgICAgbW9tZW50SWQ6IGNvbnRhaW5lckluZm8/Lm1vbWVudElkID8/ICcnXG4gICAgICB9KVxuICAgIH1cbiAgfVxuICByZXR1cm4gZW50cmllc1xufSlcblxuY29uc3QgY2F0ZWdvcnlDb2xvciA9IGNvbXB1dGVkKHtcbiAgZ2V0ICgpIHtcbiAgICByZXR1cm4gcHJvcHMuZ2VuZXJpY2NhdGVnb3J5LmNvbG9yID8/ICcnXG4gIH0sXG4gIHNldCAoY29sb3I6IHN0cmluZykge1xuICAgIGNvbnN0IGlkcyA9IHByb3BzLmdlbmVyaWNjYXRlZ29yeS5pbnN0YW5jZXMubWFwKChzc2MpID0+IHNzYy5pZClcbiAgICB1bmlmeUNhdGVnb3J5Q29sb3IoaWRzLCBkaXNwbGF5TmFtZS52YWx1ZSwgY29sb3IpXG4gIH1cbn0pXG5cbmNvbnN0IGN1cnJlbnRJbnRlcnZpZXdNb21lbnRzTGFiZWwgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGNvbnN0IGNvdW50ID0gY3VycmVudEludGVydmlld09jY3VycmVuY2VzLnZhbHVlLmxlbmd0aFxuICByZXR1cm4gY291bnRcbiAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwucHJlc2VudEluQ3VycmVudCcsIHsgY291bnQgfSlcbiAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwubm90UHJlc2VudEluQ3VycmVudCcpXG59KVxuXG5jb25zdCBtb21lbnRzTGFiZWwgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGNvbnN0IGNvdW50ID0gbW9tZW50cy52YWx1ZS5sZW5ndGhcbiAgY29uc3QgZGV0YWNoZWQgPSBkZXRhY2hlZE1vZGVsSW5mb3MudmFsdWUubGVuZ3RoXG4gIGlmIChjb3VudCAmJiBkZXRhY2hlZCkge1xuICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLnByZXNlbnRJbkFsbEFuZERldGFjaGVkJywgeyBjb3VudCwgZGV0YWNoZWQgfSlcbiAgfVxuICBpZiAoY291bnQpIHtcbiAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNNb2RlbC5wcmVzZW50SW5BbGwnLCB7IGNvdW50IH0pXG4gIH1cbiAgaWYgKGRldGFjaGVkKSB7XG4gICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwucHJlc2VudEluQWxsQW5kRGV0YWNoZWQnLCB7IGNvdW50OiAwLCBkZXRhY2hlZCB9KVxuICB9XG4gIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLm5vdFByZXNlbnRJbkFueScpXG59KVxuXG5mdW5jdGlvbiBmb2N1c09jY3VycmVuY2UgKG9jYzogQ3VycmVudEludGVydmlld09jY3VycmVuY2UpOiB2b2lkIHtcbiAgY3VycmVudE1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgcmVxdWVzdEZvY3VzU3luY2hyb25pY0NhdGVnb3J5KHtcbiAgICBzc2NJZDogb2NjLnNzY0lkLFxuICAgIG1vZGVsSWQ6IG9jYy5tb2RlbElkLFxuICAgIG1vbWVudElkOiBvY2MubW9tZW50SWRcbiAgfSlcbn1cblxuZnVuY3Rpb24gaW50ZXJ2aWV3Um91dGUgKGludGVydmlld0lkOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lOiAnaW50ZXJ2aWV3LWRldGFpbCcsXG4gICAgcGFyYW1zOiB7XG4gICAgICBwcm9qZWN0SWQ6IHByb3BzLnByb2plY3RJZCxcbiAgICAgIGludGVydmlld0lkXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIHN3aXRjaEludGVydmlldyAoaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IHZvaWQge1xuICBhbGxNZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGlmICghcHJvcHMucHJvamVjdElkIHx8ICFpbnRlcnZpZXdJZCkgcmV0dXJuXG4gIHZvaWQgcm91dGVyLnB1c2goaW50ZXJ2aWV3Um91dGUoaW50ZXJ2aWV3SWQpKVxufVxuXG5mdW5jdGlvbiBvcGVuRGV0YWNoZWRNb2RlbCAobW9kZWxJZDogc3RyaW5nKTogdm9pZCB7XG4gIGFsbE1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgaWYgKG1vZGVsSWQpIHtcbiAgICBpc3RvcmUuc2V0RWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZChtb2RlbElkKVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uQ2xpY2tEZXNjcmlwdGVtIChkZXNjOiBBc3NvY2lhdGVkRGVzY3JpcHRlbUVudHJ5KTogdm9pZCB7XG4gIG1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgaWYgKGRlc2MuaW50ZXJ2aWV3SWQgJiYgZGVzYy5pbnRlcnZpZXdJZCAhPT0gcHJvcHMuY3VycmVudEludGVydmlld0lkKSB7XG4gICAgdm9pZCByb3V0ZXIucHVzaChpbnRlcnZpZXdSb3V0ZShkZXNjLmludGVydmlld0lkKSlcbiAgfSBlbHNlIGlmIChkZXNjLnNzY0lkICYmIGRlc2MubW9kZWxJZCAmJiBkZXNjLm1vbWVudElkKSB7XG4gICAgcmVxdWVzdEZvY3VzU3luY2hyb25pY0NhdGVnb3J5KHtcbiAgICAgIHNzY0lkOiBkZXNjLnNzY0lkLFxuICAgICAgbW9kZWxJZDogZGVzYy5tb2RlbElkLFxuICAgICAgbW9tZW50SWQ6IGRlc2MubW9tZW50SWRcbiAgICB9KVxuICB9XG4gIGlmIChkZXNjLmlkKSB7XG4gICAgaXN0b3JlLmhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkID0gZGVzYy5pZFxuICB9XG59XG5cbmZ1bmN0aW9uIG9wZW5SZW5hbWVEaWFsb2cgKCk6IHZvaWQge1xuICBtZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGNvbnN0IGluc3RhbmNlSWRzID0gcHJvcHMuZ2VuZXJpY2NhdGVnb3J5Lmluc3RhbmNlcy5tYXAoKHNzYykgPT4gc3NjLmlkKVxuICBjb25zdCBjdXJyZW50TmFtZSA9IHByb3BzLmdlbmVyaWNjYXRlZ29yeS5uYW1lXG4gICRxLmRpYWxvZyh7XG4gICAgdGl0bGU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljTW9kZWwucmVuYW1lRGlhbG9nVGl0bGUnKSxcbiAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLnJlbmFtZURpYWxvZ01lc3NhZ2UnLCB7XG4gICAgICBuYW1lOiBjdXJyZW50TmFtZSxcbiAgICAgIGNvdW50OiBpbnN0YW5jZUlkcy5sZW5ndGhcbiAgICB9KSxcbiAgICBwcm9tcHQ6IHtcbiAgICAgIG1vZGVsOiBjdXJyZW50TmFtZSxcbiAgICAgIHR5cGU6ICd0ZXh0J1xuICAgIH0sXG4gICAgY2FuY2VsOiB0cnVlLFxuICAgIHBlcnNpc3RlbnQ6IHRydWVcbiAgfSkub25PaygobmV4dE5hbWU6IHN0cmluZykgPT4ge1xuICAgIGNvbnN0IHRyaW1tZWQgPSAobmV4dE5hbWUgPz8gJycpLnRyaW0oKVxuICAgIGlmICghdHJpbW1lZCB8fCB0cmltbWVkID09PSBjdXJyZW50TmFtZSkgcmV0dXJuXG4gICAgY29uc3Qgb2sgPSByZW5hbWVPck1lcmdlSW5zdGFuY2VzKGluc3RhbmNlSWRzLCBjdXJyZW50TmFtZSwgdHJpbW1lZClcbiAgICBpZiAob2spIHtcbiAgICAgICRxLm5vdGlmeSh7XG4gICAgICAgIHR5cGU6ICdpbmZvJyxcbiAgICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNNb2RlbC5yZW5hbWVkTm90aWZpY2F0aW9uJywge1xuICAgICAgICAgIGNvdW50OiBpbnN0YW5jZUlkcy5sZW5ndGgsXG4gICAgICAgICAgbmFtZTogdHJpbW1lZFxuICAgICAgICB9KVxuICAgICAgfSlcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIGNvbmZpcm1EZWxldGVDYXRlZ29yeSAoKTogdm9pZCB7XG4gIG1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgY29uc3QgaW1wYWN0ID0gY29tcHV0ZUdlbmVyaWNTeW5jaHJvbmljRGVsZXRpb25JbXBhY3QoXG4gICAgcHJvcHMuZ2VuZXJpY2NhdGVnb3J5LFxuICAgIHByb3BzLmdlbmVyaWNHcmFwaHNcbiAgKVxuICBjb25zdCBsYWJlbCA9IGRpc3BsYXlOYW1lLnZhbHVlXG4gIGNvbnN0IG1lc3NhZ2UgPSBpbXBhY3QuZGV0YWNoZWRNb2RlbElkcy5sZW5ndGggPiAwXG4gICAgPyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmRlbGV0ZUNvbmZpcm1NZXNzYWdlV2l0aERldGFjaGVkJywge1xuICAgICAgbmFtZTogbGFiZWwsXG4gICAgICBnZW5lcmljQ291bnQ6IGltcGFjdC5nZW5lcmljQ2F0ZWdvcnlOYW1lcy5sZW5ndGgsXG4gICAgICBzcGVjaWZpY0NvdW50OiBpbXBhY3Quc3BlY2lmaWNDYXRlZ29yeUlkcy5sZW5ndGgsXG4gICAgICBtb21lbnRDb3VudDogaW1wYWN0Lm1vbWVudElkcy5sZW5ndGgsXG4gICAgICBkZXRhY2hlZENvdW50OiBpbXBhY3QuZGV0YWNoZWRNb2RlbElkcy5sZW5ndGgsXG4gICAgICBkZXNjcmlwdGVtQ291bnQ6IGltcGFjdC5kZXNjcmlwdGVtSWRzLmxlbmd0aFxuICAgIH0pXG4gICAgOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmRlbGV0ZUNvbmZpcm1NZXNzYWdlJywge1xuICAgICAgbmFtZTogbGFiZWwsXG4gICAgICBnZW5lcmljQ291bnQ6IGltcGFjdC5nZW5lcmljQ2F0ZWdvcnlOYW1lcy5sZW5ndGgsXG4gICAgICBzcGVjaWZpY0NvdW50OiBpbXBhY3Quc3BlY2lmaWNDYXRlZ29yeUlkcy5sZW5ndGgsXG4gICAgICBtb21lbnRDb3VudDogaW1wYWN0Lm1vbWVudElkcy5sZW5ndGgsXG4gICAgICBkZXNjcmlwdGVtQ291bnQ6IGltcGFjdC5kZXNjcmlwdGVtSWRzLmxlbmd0aFxuICAgIH0pXG5cbiAgJHEuZGlhbG9nKHtcbiAgICB0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNNb2RlbC5kZWxldGVDb25maXJtVGl0bGUnKSxcbiAgICBtZXNzYWdlLFxuICAgIGNhbmNlbDogdHJ1ZSxcbiAgICBwZXJzaXN0ZW50OiB0cnVlXG4gIH0pLm9uT2soKCkgPT4ge1xuICAgIGNvbnN0IG9rID0gZGVsZXRlR2VuZXJpY1N5bmNocm9uaWNTdWJ0cmVlQXRvbWljYWxseShpbXBhY3QsIGxhYmVsKVxuICAgIGlmIChvaykge1xuICAgICAgJHEubm90aWZ5KHtcbiAgICAgICAgdHlwZTogJ2luZm8nLFxuICAgICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmRlbGV0ZWROb3RpZmljYXRpb24nLCB7XG4gICAgICAgICAgbmFtZTogbGFiZWwsXG4gICAgICAgICAgY291bnQ6IGltcGFjdC5zcGVjaWZpY0NhdGVnb3J5SWRzLmxlbmd0aFxuICAgICAgICB9KVxuICAgICAgfSlcbiAgICB9XG4gIH0pXG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWhhbmRsZSB7XG4gIG9wYWNpdHk6IDAuNTtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1oYW5kbGU6aG92ZXIge1xuICBvcGFjaXR5OiAwLjc7XG59XG5cbi5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LW5hbWUge1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uZ3NjLXBpbGwtc2VwIHtcbiAgbWFyZ2luOiAwIDJweDtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBjb2xvcjogIzY0NzQ4Yjtcbn1cblxuLmdzYy1tZW51LWJ0biB7XG4gIG9wYWNpdHk6IDAuNTU7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTJzIGVhc2U7XG59XG5cbi5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LW5hbWU6aG92ZXIgLmdzYy1tZW51LWJ0bixcbi5nc2MtbWVudS1idG4uaXMtbWVudS1vcGVuIHtcbiAgb3BhY2l0eTogMTtcbn1cblxuLm9uLW5hbWUtaG92ZXIge1xuICBvcGFjaXR5OiAwO1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTJzIGVhc2U7XG59XG5cbi5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LW5hbWU6aG92ZXIgLm9uLW5hbWUtaG92ZXIsXG4uZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1uYW1lOmZvY3VzLXdpdGhpbiAub24tbmFtZS1ob3ZlciB7XG4gIG9wYWNpdHk6IDE7XG59XG5cbi5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuIHtcbiAgYm9yZGVyLWxlZnQ6IDFweCBkb3R0ZWQgYmxhY2s7XG59XG5cbi5oYXMtZXJyb3Ige1xuICBib3JkZXI6IDJweCBzb2xpZCByZWQ7XG59XG5cbi5nc2MtY3R4LW1lbnUge1xuICBtaW4td2lkdGg6IDE5NXB4O1xuICBtYXgtd2lkdGg6IDI4MHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xufVxuXG4uZ3NjLWN0eC1tZW51LXdpZGUge1xuICBtaW4td2lkdGg6IDI0MHB4O1xuICBtYXgtd2lkdGg6IDMyMHB4O1xufVxuXG4uZ3NjLWN0eC1oZWFkZXIge1xuICBwYWRkaW5nOiA2cHggOHB4IDZweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbiAgZ2FwOiA2cHg7XG59XG5cbi5nc2MtY3R4LXRpdGxlIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzFlMjkzYjtcbn1cblxuLmdzYy1jdHgtbGlzdCB7XG4gIHBhZGRpbmc6IDRweCAwO1xufVxuXG4uZ3NjLWN0eC1hdmF0YXIge1xuICBtaW4td2lkdGg6IDI0cHg7XG4gIHBhZGRpbmctcmlnaHQ6IDZweDtcbn1cblxuLmdzYy1jb3VudC1zaWRlIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogIzMzNDE1NTtcbiAgcGFkZGluZy1sZWZ0OiA4cHg7XG59XG5cbi5nc2MtZGVzY3JpcHRlbXMtaGVhZGVyIHtcbiAgcGFkZGluZzogNXB4IDEwcHggM3B4O1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMDNlbTtcbiAgY29sb3I6ICM2NDc0OGI7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG59XG5cbi5nc2MtZGVzY3JpcHRlbXMtbGlzdCB7XG4gIG1heC1oZWlnaHQ6IDE2NXB4O1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBwYWRkaW5nOiAzcHggNnB4IDZweDtcbn1cblxuLmdzYy1kZXNjcmlwdGVtLWVtcHR5IHtcbiAgcGFkZGluZzogNHB4IDZweDtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIGNvbG9yOiAjOTRhM2I4O1xufVxuXG4uZ3NjLWRlc2NyaXB0ZW0tcm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA1cHg7XG4gIHBhZGRpbmc6IDNweCA2cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgZm9udC1zaXplOiAxMS41cHg7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5nc2MtZGVzY3JpcHRlbS1yb3c6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiAjZjFmNWY5O1xufVxuXG4uZ3NjLWRlc2NyaXB0ZW0taWNvbiB7XG4gIGZsZXg6IDAgMCBhdXRvO1xufVxuXG4uZ3NjLWRlc2NyaXB0ZW0tdGV4dCB7XG4gIGZsZXg6IDEgMSBhdXRvO1xuICBtaW4td2lkdGg6IDA7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgbGluZS1oZWlnaHQ6IDEuMztcbiAgd29yZC1icmVhazogYnJlYWstd29yZDtcbn1cblxuLmdzYy1kZXNjcmlwdGVtLWludGVydmlldyB7XG4gIGZsZXg6IDAgMCBhdXRvO1xuICBmb250LXNpemU6IDEwcHg7XG4gIGNvbG9yOiAjNjQ3NDhiO1xuICBiYWNrZ3JvdW5kOiAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIHBhZGRpbmc6IDAgNHB4O1xuICBtYXgtd2lkdGg6IDg1cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIEhhcm1vbml6ZWQgTWVyZ2VkIEdlbmVyaWMgU3luY2hyb25pYyBNb2RlbCBwYW5lbCBmb3IgdGhlIGxlZnQgc2lkZWJhcixcbiAgICBkZWxlZ2F0aW5nIGVhY2ggZ2VuZXJpYyBzeW5jaHJvbmljIGNhdGVnb3J5IHRyZWUgdG8gYFNpZGViYXJTeW5jaHJvbmljQ2F0ZWdvcnlgLlxuICAtLT5cbiAgPGRpdlxuICAgIGNsYXNzPVwiZ2VuZXJpY2NhdGVnb3JpZXMtY29udGFpbmVyXCJcbiAgICA6a2V5PVwicHJvamVjdElkXCJcbiAgICA6ZGF0YS1wcm9qZWN0PVwicHJvamVjdElkXCJcbiAgPlxuICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWJvbGRcIj5cbiAgICAgIHt7IHRpdGxlIH19XG4gICAgICA8cS1idG5cbiAgICAgICAgZmxhdFxuICAgICAgICBkZW5zZVxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBpY29uPVwiaW5mb1wiXG4gICAgICAgIG5vLWNhcHNcbiAgICAgID5cbiAgICAgICAgPHEtdG9vbHRpcD5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY01vZGVsLmluZm9Ub29sdGlwJykgfX1cbiAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICA8L3EtYnRuPlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImdlbmVyaWNjYXRlZ29yaWVzLWxpc3RcIj5cbiAgICAgIDxTaWRlYmFyU3luY2hyb25pY0NhdGVnb3J5XG4gICAgICAgIHYtZm9yPVwiY2F0ZWdvcnkgaW4gZ2VuZXJpY0dyYXBocy5jYXRlZ29yaWVzXCJcbiAgICAgICAgOmtleT1cImNhdGVnb3J5Lm5hbWVcIlxuICAgICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICAgIDpnZW5lcmljLWdyYXBocz1cImdlbmVyaWNHcmFwaHNcIlxuICAgICAgICA6Z2VuZXJpY2NhdGVnb3J5PVwiY2F0ZWdvcnlcIlxuICAgICAgICA6Y3VycmVudC1pbnRlcnZpZXctaWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWQgPz8gJydcIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHR5cGUgeyBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgU2lkZWJhclN5bmNocm9uaWNDYXRlZ29yeSBmcm9tICcuL1NpZGViYXJTeW5jaHJvbmljQ2F0ZWdvcnkudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1NpZGViYXJTeW5jaHJvbmljTW9kZWwnXG59KVxuXG53aXRoRGVmYXVsdHMoZGVmaW5lUHJvcHM8e1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xuICBnZW5lcmljR3JhcGhzOiBHcmFwaEluZm9cbiAgY3VycmVudEludGVydmlld0lkPzogc3RyaW5nXG4gIHRpdGxlPzogc3RyaW5nXG59PigpLCB7XG4gIGN1cnJlbnRJbnRlcnZpZXdJZDogJycsXG4gIHRpdGxlOiAnJ1xufSlcblxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljY2F0ZWdvcmllcy1jb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB3aWR0aDogMTAwJTtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBTaGFyZWQgc3BsaXQgbGF5b3V0IHByZXNlcnZpbmcgzrxQTVQncyBzdGFuZGFyZCBsZWZ0LWhhbmQgcHJvamVjdCBzaWRlYmFyXG4gICAgKEludGVydmlld3MsIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yaWVzLCBEZXRhY2hlZCBNb2RlbHMsIGFuZCBNZXJnZWRcbiAgICBHZW5lcmljIFN5bmNocm9uaWMgTW9kZWwpIGFsb25nc2lkZSBlYWNoIG9mIHRoZSB0aHJlZSBnZW5lcmljIGRpYWNocm9uaWMgdmlld3MuXG4gIC0tPlxuICA8cS1zcGxpdHRlclxuICAgIHYtaWY9XCJwcm9qZWN0XCJcbiAgICB2LW1vZGVsPVwic3BsaXR0ZXJNb2RlbFwiXG4gICAgYmVmb3JlLWNsYXNzPVwicHJpbnQtcmVtb3ZlZCBkaWFjaHJvbmljLXNpZGViYXItcGFuZVwiXG4gICAgYWZ0ZXItY2xhc3M9XCJkaWFjaHJvbmljLW1haW4tcGFuZVwiXG4gICAgY2xhc3M9XCJkaWFjaHJvbmljLXZpZXctbGF5b3V0XCJcbiAgICA6bGltaXRzPVwiWzEyLCA0NV1cIlxuICA+XG4gICAgPHRlbXBsYXRlICNiZWZvcmU+XG4gICAgICA8ZGl2IGNsYXNzPVwic2lkZWJhci1zY3JvbGwtY29udGVudFwiIEBkcmFnc3RhcnQ9XCJvblNpZGViYXJEcmFnU3RhcnRcIj5cbiAgICAgICAgPHRlbXBsYXRlIHYtaWY9XCIhZGlhY2hyb25pY09ubHlcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZWJhci1zZWN0aW9uLXRpdGxlIHRleHQtYm9sZFwiPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi5pbnRlcnZpZXdzVGl0bGUnKSB9fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxTaWRlYmFySW50ZXJ2aWV3c0xpc3RcbiAgICAgICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgICAgIDpjdXJyZW50LWludGVydmlldy1pZD1cImFjdGl2ZUludGVydmlld0lkXCJcbiAgICAgICAgICAvPlxuXG4gICAgICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14c1wiIC8+XG4gICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgPFNpZGViYXJEaWFjaHJvbmljTW9kZWxcbiAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmdlbmVyaWNEaWFjaHJvbmljVGl0bGUnKVwiXG4gICAgICAgICAgY2xhc3M9XCJnZW5lcmljLWRpYWNocm9uaWMtY2F0ZWdvcmllc1wiXG4gICAgICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgICAgIDpjdXJyZW50LWludGVydmlldy1pZD1cImFjdGl2ZUludGVydmlld0lkXCJcbiAgICAgICAgICA6bW9kZT1cImFjdGl2ZUludGVydmlld0lkID8gJ2ludGVydmlldycgOiAnZ2xvYmFsJ1wiXG4gICAgICAgIC8+XG5cbiAgICAgICAgPHRlbXBsYXRlIHYtaWY9XCIhZGlhY2hyb25pY09ubHlcIj5cbiAgICAgICAgICA8cS1zZXBhcmF0b3IgY2xhc3M9XCJxLW15LXhzXCIgLz5cblxuICAgICAgICAgIDxEZXRhY2hlZE1vZGVsc1JlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmRldGFjaGVkTW9kZWxzVGl0bGUnKVwiXG4gICAgICAgICAgICBjbGFzcz1cInVwbXQtZGV0YWNoZWQtbW9kZWxzXCJcbiAgICAgICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgICAgIDpnZW5lcmljLWdyYXBocz1cImdlbmVyaWNHcmFwaHNcIlxuICAgICAgICAgICAgOmN1cnJlbnQtaW50ZXJ2aWV3LWlkPVwiYWN0aXZlSW50ZXJ2aWV3SWRcIlxuICAgICAgICAgIC8+XG5cbiAgICAgICAgICA8cS1zZXBhcmF0b3IgY2xhc3M9XCJxLW15LXhzXCIgLz5cblxuICAgICAgICAgIDxTaWRlYmFyU3luY2hyb25pY01vZGVsXG4gICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm1lcmdlZFN5bmNocm9uaWNUaXRsZScpXCJcbiAgICAgICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgICAgIDpnZW5lcmljLWdyYXBocz1cImdlbmVyaWNHcmFwaHNcIlxuICAgICAgICAgICAgOmN1cnJlbnQtaW50ZXJ2aWV3LWlkPVwiYWN0aXZlSW50ZXJ2aWV3SWRcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICA8L2Rpdj5cbiAgICA8L3RlbXBsYXRlPlxuXG4gICAgPHRlbXBsYXRlICNhZnRlcj5cbiAgICAgIDxzbG90IC8+XG4gICAgPC90ZW1wbGF0ZT5cbiAgPC9xLXNwbGl0dGVyPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyBzdHJpcENvbnRleHRGcm9tTmFtZSB9IGZyb20gJ2NvbXBvbmVudHMvdXRpbCdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgcHJvdmlkZVNoYXJlZEdlbmVyaWNHcmFwaHMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlU2hhcmVkR2VuZXJpY0dyYXBocydcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgRGV0YWNoZWRNb2RlbHNSZXByZXNlbnRhdGlvbiBmcm9tICdjb21wb25lbnRzL0RldGFjaGVkTW9kZWxzUmVwcmVzZW50YXRpb24udnVlJ1xuaW1wb3J0IFNpZGViYXJEaWFjaHJvbmljTW9kZWwgZnJvbSAnLi9TaWRlYmFyRGlhY2hyb25pY01vZGVsLnZ1ZSdcbmltcG9ydCBTaWRlYmFySW50ZXJ2aWV3c0xpc3QgZnJvbSAnLi9TaWRlYmFySW50ZXJ2aWV3c0xpc3QudnVlJ1xuaW1wb3J0IFNpZGViYXJTeW5jaHJvbmljTW9kZWwgZnJvbSAnLi9TaWRlYmFyU3luY2hyb25pY01vZGVsLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdEaWFjaHJvbmljVmlld0xheW91dCdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG4gIC8qKiBPcHRpb25hbCBjdXJyZW50bHkgb3BlbiBpbnRlcnZpZXcgSUQgKGZvciBzaWRlYmFyIGNvdW50ZXJzICYgYWN0aXZlIHN0YXRlKS4gKi9cbiAgY3VycmVudEludGVydmlld0lkPzogc3RyaW5nXG4gIC8qKiBXaGVuIHRydWUsIG9ubHkgcmVuZGVycyB0aGUgR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3JpZXMgdHJlZSBpbiB0aGUgbGVmdCBzaWRlYmFyLiAqL1xuICBkaWFjaHJvbmljT25seT86IGJvb2xlYW5cbn0+KCksIHtcbiAgY3VycmVudEludGVydmlld0lkOiAnJyxcbiAgZGlhY2hyb25pY09ubHk6IGZhbHNlXG59KVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuY29uc3Qgc3BsaXR0ZXJNb2RlbCA9IHJlZigxOClcblxuY29uc3QgYWN0aXZlSW50ZXJ2aWV3SWQgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5jdXJyZW50SW50ZXJ2aWV3SWQgfHwgJycpXG5jb25zdCBwcm9qZWN0SWRSZWYgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5wcm9qZWN0SWQpXG5jb25zdCBwcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0UHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKVxuY29uc3QgZ2VuZXJpY0dyYXBocyA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldEdlbmVyaWNTeW5jaHJvbmljR3JhcGhzKHByb3BzLnByb2plY3RJZCkpXG5wcm92aWRlU2hhcmVkR2VuZXJpY0dyYXBocyhwcm9qZWN0SWRSZWYsIGdlbmVyaWNHcmFwaHMpXG5cbi8qKlxuICogU2hvdyBhIGNsZWFuLCBuYW1lLW9ubHkgZHJhZyBwcmV2aWV3IHdoZW4gZHJhZ2dpbmcgYSBHZW5lcmljIFN5bmNocm9uaWMgb3JcbiAqIEdlbmVyaWMgRGlhY2hyb25pYyBjYXRlZ29yeSBmcm9tIHRoZSBzaWRlYmFyIChpbnN0ZWFkIG9mIHRoZSB3aG9sZSB0cmVlIHJvd1xuICogd2l0aCBjb3VudGVycywgaWNvbnMsIGFuZCBuZXN0ZWQgY2hpbGRyZW4pLlxuICovXG5mdW5jdGlvbiBvblNpZGViYXJEcmFnU3RhcnQgKGV2ZW50OiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgZHQgPSBldmVudC5kYXRhVHJhbnNmZXJcbiAgaWYgKCFkdCkgcmV0dXJuXG4gIGNvbnN0IHR5cGVzID0gQXJyYXkuZnJvbShkdC50eXBlcyA/PyBbXSlcbiAgY29uc3QgaXNHc2MgPSB0eXBlcy5pbmNsdWRlcygndXBtdC9nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5JylcbiAgY29uc3QgaXNHZGMgPSB0eXBlcy5pbmNsdWRlcygndXBtdC9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5JylcbiAgaWYgKCFpc0dzYyAmJiAhaXNHZGMpIHJldHVyblxuXG4gIGNvbnN0IHRhcmdldEVsID0gZXZlbnQudGFyZ2V0IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgPyBldmVudC50YXJnZXQgOiBudWxsXG4gIGxldCBsYWJlbCA9ICcnXG5cbiAgaWYgKGlzR3NjKSB7XG4gICAgY29uc3QgcmF3TmFtZSA9IGR0LmdldERhdGEoJ3VwbXQvZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeScpXG4gICAgICB8fCB0YXJnZXRFbD8uY2xvc2VzdCgnW2RhdGEtZ2VuZXJpY2NhdGVnb3J5XScpPy5nZXRBdHRyaWJ1dGUoJ2RhdGEtZ2VuZXJpY2NhdGVnb3J5JylcbiAgICAgIHx8IHRhcmdldEVsPy5jbG9zZXN0KCdbZGF0YS1nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5XScpPy5nZXRBdHRyaWJ1dGUoJ2RhdGEtZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeScpXG4gICAgICB8fCAnJ1xuICAgIGxhYmVsID0gc3RyaXBDb250ZXh0RnJvbU5hbWUocmF3TmFtZS50cmltKCkpXG4gIH0gZWxzZSBpZiAoaXNHZGMpIHtcbiAgICBjb25zdCBnZGNJZCA9IGR0LmdldERhdGEoJ3VwbXQvZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeScpXG4gICAgICB8fCB0YXJnZXRFbD8uY2xvc2VzdCgnW2RhdGEtZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeV0nKT8uZ2V0QXR0cmlidXRlKCdkYXRhLWdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnknKVxuICAgICAgfHwgJydcbiAgICBjb25zdCBnZGMgPSBnZGNJZCA/IHN0b3JlLmdldEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkoZ2RjSWQpIDogbnVsbFxuICAgIGxhYmVsID0gKGdkYz8ubmFtZSA/PyAnJykudHJpbSgpXG4gIH1cblxuICBpZiAoIWxhYmVsKSByZXR1cm5cblxuICBjb25zdCBnaG9zdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpXG4gIGdob3N0LnRleHRDb250ZW50ID0gbGFiZWxcbiAgT2JqZWN0LmFzc2lnbihnaG9zdC5zdHlsZSwge1xuICAgIHBvc2l0aW9uOiAnZml4ZWQnLFxuICAgIHRvcDogJy0xMDAwcHgnLFxuICAgIGxlZnQ6ICctMTAwMHB4JyxcbiAgICBwYWRkaW5nOiAnNHB4IDEwcHgnLFxuICAgIGJhY2tncm91bmQ6ICcjZmZmZmZmJyxcbiAgICBjb2xvcjogJyMwZjE3MmEnLFxuICAgIGJvcmRlcjogJzFweCBzb2xpZCAjM2I4MmY2JyxcbiAgICBib3JkZXJSYWRpdXM6ICc2cHgnLFxuICAgIGJveFNoYWRvdzogJzAgNHB4IDEycHggcmdiYSgxNSwgMjMsIDQyLCAwLjE2KScsXG4gICAgZm9udEZhbWlseTogJ3N5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgc2Fucy1zZXJpZicsXG4gICAgZm9udFNpemU6ICcxMi41cHgnLFxuICAgIGZvbnRXZWlnaHQ6ICc2MDAnLFxuICAgIHdoaXRlU3BhY2U6ICdub3dyYXAnLFxuICAgIHBvaW50ZXJFdmVudHM6ICdub25lJyxcbiAgICB6SW5kZXg6ICc5OTk5OSdcbiAgfSlcbiAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChnaG9zdClcbiAgZHQuc2V0RHJhZ0ltYWdlKGdob3N0LCAxMiwgMTQpXG4gIHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgIGdob3N0LnJlbW92ZSgpXG4gIH0pXG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5kaWFjaHJvbmljLXZpZXctbGF5b3V0IHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDUwcHgpO1xufVxuXG4uc2lkZWJhci1zY3JvbGwtY29udGVudCB7XG4gIGhlaWdodDogMTAwJTtcbiAgb3ZlcmZsb3cteTogYXV0bztcbiAgb3ZlcmZsb3cteDogaGlkZGVuO1xuICBwYWRkaW5nOiA2cHggNHB4IDEycHggNHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xufVxuXG4uc2lkZWJhci1zZWN0aW9uLXRpdGxlIHtcbiAgcGFkZGluZzogMnB4IDhweDtcbiAgZm9udC1zaXplOiAxMy41cHg7XG59XG5cbjpkZWVwKC5kaWFjaHJvbmljLW1haW4tcGFuZSkge1xuICBoZWlnaHQ6IDEwMCU7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9ob2lzdGVkXzEiLCJfaG9pc3RlZF8yIiwiX2hvaXN0ZWRfMyIsIl9ob2lzdGVkXzQiLCJfaG9pc3RlZF82IiwiX2hvaXN0ZWRfNyIsIl9ob2lzdGVkXzkiLCJfaG9pc3RlZF8xMCIsIl9ob2lzdGVkXzExIiwiX2hvaXN0ZWRfMTIiLCJfaG9pc3RlZF8xMyIsIl9ob2lzdGVkXzE1IiwiX2hvaXN0ZWRfMTYiLCJfaG9pc3RlZF8xOCIsIl9jcmVhdGVCbG9jayIsIl9jcmVhdGVWTm9kZSIsIl93aXRoTW9kaWZpZXJzIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9ub3JtYWxpemVTdHlsZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX25vcm1hbGl6ZUNsYXNzIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSIsIl9ob2lzdGVkXzgiLCJfVGVsZXBvcnQiLCJfaG9pc3RlZF8xNyIsImhpZ2hsaWdodGVkR2RjSWQiLCJfaG9pc3RlZF81IiwiX3dpdGhDdHgiLCJfY3JlYXRlVGV4dFZOb2RlIiwiX3dpdGhLZXlzIiwiZm9jdXNlZFNzY0lkIiwiX3JlbmRlclNsb3QiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQVVBLE1BQU0sbUJBQW1CLElBQW1CLElBQUk7QUFFekMsU0FBUyx5QkFBMEI7QUFDeEMsV0FBUyxxQkFBc0IsWUFBMEI7QUFDdkQsUUFBSSxDQUFDLFdBQVk7QUFDakIscUJBQWlCLFFBQVEsaUJBQWlCLFVBQVUsYUFBYSxPQUFPO0FBQUEsRUFDMUU7QUFFQSxXQUFTLHNCQUE2QjtBQUNwQyxxQkFBaUIsUUFBUTtBQUFBLEVBQzNCO0FBRUEsU0FBTztBQUFBLElBQ0wsa0JBQWtCLFNBQVMsZ0JBQWdCO0FBQUEsSUFDM0M7QUFBQSxJQUNBO0FBQUEsRUFBQTtBQUVKOzs7Ozs7Ozs7Ozs7Ozs7O0FDK0lBLFVBQU0sVUFBVTtBQUFBO0FBQUEsTUFFZDtBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBO0FBQUEsTUFFbkc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQTtBQUFBLE1BRW5HO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUE7QUFBQSxNQUVuRztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBLE1BQVc7QUFBQSxNQUFXO0FBQUEsTUFBVztBQUFBO0FBQUEsTUFFbkc7QUFBQSxNQUFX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
