import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { u as useProjectStore, b as useInterfaceStore, c as useHistory, S as SpecificSynchronicCategory, a4 as defineComponent, e as computed, a5 as _export_sfc, a6 as createBlock, a7 as openBlock, aa as createElementBlock, a9 as createCommentVNode, au as createBaseVNode, af as createVNode, $ as QIcon, ak as toDisplayString, W as QBtn, ag as Fragment, ah as renderList, a8 as withCtx, aj as createTextVNode, b3 as QSeparator, al as withModifiers, aA as normalizeStyle, bO as Teleport, r as ref, C as watch, n as nextTick, aw as QCard, ax as QCardSection, aB as QInput, aC as withKeys, ay as normalizeClass, c1 as QCardActions, aT as QDialog, bx as useRouter, bU as storeToRefs, bL as reactive, by as timestampAdd, bz as QCheckbox, aG as renderSlot, bK as toRef, az as resolveComponent, ce as resolveDynamicComponent, cf as ellipsize, k as onMounted, bM as onUnmounted, aD as Moment, cg as createSlots } from "./index-Df3EhI8O.js";
import { S as SynchronicColorPicker, u as useSynchronicCategoryFocus, D as DiachronicViewLayout } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
import { Q as QSlider } from "./QSlider-D6yyhLB0.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { Q as QBtnToggle } from "./QBtnToggle-Ckoa0nwg.js";
import { Q as QSplitter } from "./QSplitter-C2sblO9z.js";
import { E as ElementNameInput, m as me } from "./ElementNameInput-Dwz02SdK.js";
import { D as DropZone, a as DragElement } from "./DropZone-DuenLU6H.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { e as exportFile } from "./export-file-lpTZqdHO.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { M as MomentNameInput } from "./MomentNameInput-hWkDwx5c.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { s as stripContextFromName, A as ANNOTATION_COLORS } from "./util-Ce-O5Z6W.js";
import { a as buildGraphFromSpecificModel } from "./adapters-CPycJn6F.js";
import { S as SynchronicSvgGraph } from "./SynchronicSvgGraph-Bmp4FW2K.js";
import { a as QItem, b as QItemSection, Q as QMenu } from "./QMenu-BwrWUEip.js";
import { Q as QChip } from "./QChip-CgljVNog.js";
import { Q as QList } from "./QList-Dwk8zVYo.js";
import { u as useSharedGenericGraphs } from "./useSharedGenericGraphs-QJcwFXqg.js";
import { c as getGdcVisualMeta, d as buildGdcTree, e as collectProjectGdcRecords } from "./useDiachronicProjectData-B2T3KYVg.js";
import { u as useDiachronicMutations, D as DiachronicMomentBanner, S as SynchronicSvgMiniPreview } from "./DiachronicMomentBanner-C7kEt2zs.js";
import { C as CustomExpansionItem } from "./CustomExpansionItem-D2q9PgR2.js";
import { J as JustificationRepresentation, D as DescriptemRepresentation, A as AnnotatedText } from "./JustificationRepresentation-Bn2rTv8x.js";
import "./DetachedModelsRepresentation-DLeBNxTc.js";
import "./ElementMenu-DO9y4S2G.js";
import "./ClosePopup-f3a33tc3.js";
import "./QForm-DbDao9mR.js";
import "./useSynchronicMutations-CnEETnbP.js";
import "./position-engine-BQ4QwRW5.js";
import "./TouchPan-6JnZjKe9.js";
import "./format-uFo9bUB2.js";
import "./QBtnGroup-DcHLDA4o.js";
import "./QSelect-B5I4aG_s.js";
import "./QItemLabel-CyzrZWeI.js";
import "./rtl-DDpZOXNn.js";
import "./edgeGeometry-KVg5GaZ2.js";
function useSynchronicSvgEditing(projectId, activeModelId, genericGraphs) {
  const store = useProjectStore();
  const istore = useInterfaceStore();
  const history = useHistory();
  function runAtomic(label, work) {
    history.beginTransaction(label);
    try {
      work();
      history.commitTransaction();
      istore.setModified(true);
    } catch (error) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction();
      }
      throw error;
    }
  }
  function getCategory(categoryId) {
    return store.getSpecificSynchronicCategory(categoryId);
  }
  function getProposedChildren(categoryId) {
    const cat = getCategory(categoryId);
    if (!cat || !genericGraphs.value) {
      return [];
    }
    const genericEl = genericGraphs.value.byName[cat.fullName];
    if (!genericEl?.childrenNames) {
      return [];
    }
    const existing = new Set((cat.children ?? []).map((ch) => ch.fullName));
    const suggestions = [];
    for (const childFullName of genericEl.childrenNames) {
      if (!existing.has(childFullName)) {
        suggestions.push(childFullName);
      }
    }
    suggestions.sort((a, b) => a.localeCompare(b));
    return suggestions.map((fullName) => ({
      label: fullName,
      name: stripContextFromName(fullName)
    }));
  }
  function getProposedParents(categoryId) {
    const cat = getCategory(categoryId);
    if (!cat || !genericGraphs.value) return [];
    const targetFull = cat.fullName;
    const targetBare = cat.name;
    const parents = [];
    for (const gc of Object.values(genericGraphs.value.byName)) {
      if (gc.name === targetFull || gc.name === targetBare) continue;
      if (gc.childrenNames?.has(targetFull) || gc.childrenNames?.has(targetBare)) {
        parents.push(gc.name);
      }
    }
    parents.sort((a, b) => a.localeCompare(b));
    return parents.map((fullName) => ({
      label: fullName,
      name: stripContextFromName(fullName)
    }));
  }
  function getKnownCategoryNames() {
    if (!genericGraphs.value) return [];
    return Object.keys(genericGraphs.value.byName).map((full) => stripContextFromName(full)).filter((v, i, arr) => Boolean(v) && arr.indexOf(v) === i).sort((a, b) => a.localeCompare(b));
  }
  function clearStaleLeafRelationFields(parentId) {
    if (!parentId) return;
    const repo = store.getRepo();
    const remainingChildren = repo.SpecificSynchronicCategory.where("parentId", parentId).get();
    if (remainingChildren.length > 0) return;
    const parent = getCategory(parentId);
    if (parent && (parent.abstractionType || parent.criterion)) {
      repo.SpecificSynchronicCategory.where("id", parentId).update({
        abstractionType: "",
        criterion: ""
      });
    }
  }
  function createRootCategory(name = "") {
    const modelId = activeModelId.value;
    if (!modelId) return;
    const finalName = name.trim() || istore.newSSCId();
    runAtomic(`Add root category "${finalName}"`, () => {
      store.addSpecificSynchronicCategory(
        finalName,
        modelId,
        `inmodel:${modelId}`,
        null,
        ""
      );
    });
  }
  function createChildCategory(parentId, name = "") {
    const parent = getCategory(parentId);
    if (!parent) return;
    const finalName = name.trim() || istore.newSSCId();
    runAtomic(`Add child "${finalName}" under "${parent.name}"`, () => {
      store.addSpecificSynchronicCategory(
        finalName,
        parent.specificsynchronicmodelId || activeModelId.value || "",
        `in:${parentId}`,
        null,
        ""
      );
    });
  }
  function createParentCategory(categoryId, name = "") {
    const cat = getCategory(categoryId);
    const modelId = cat?.specificsynchronicmodelId || activeModelId.value;
    if (!cat || !modelId || cat.parentId) return;
    const finalName = name.trim() || istore.newSSCId();
    const genericInfo = genericGraphs.value?.byName[finalName];
    const abstractionType = genericInfo?.abstractionType === "aggregation" || genericInfo?.abstractionType === "specialization" ? genericInfo.abstractionType : "";
    const repo = store.getRepo();
    runAtomic(`Create parent "${finalName}" for "${cat.name}"`, () => {
      const created = repo.SpecificSynchronicCategory.save({
        name: finalName,
        projectId: projectId.value,
        specificsynchronicmodelId: modelId,
        parentId: null,
        childIndex: cat.childIndex ?? 0,
        abstractionType,
        interviewId: cat.interviewId || "",
        justification: {
          name: "",
          descriptems: []
        }
      });
      store.updateSpecificSynchronicCategory(cat.id, {
        specificsynchronicmodelId: null,
        parentId: created.id
      });
    });
  }
  function renameCategory(categoryId, nextName) {
    const cat = getCategory(categoryId);
    const trimmed = nextName.trim();
    if (!cat || !trimmed || trimmed === cat.name) return;
    const hasChildren = (cat.children?.length ?? 0) > 0;
    const fullName = cat.qualifiedName(trimmed);
    const genericSource = genericGraphs.value?.byName[fullName];
    const abstractionType = hasChildren ? genericSource?.abstractionType || cat.abstractionType || "" : "";
    runAtomic(`Rename "${cat.name}" to "${trimmed}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, {
        name: trimmed,
        abstractionType
      });
    });
  }
  function setAbstractionType(categoryId, abstractionType) {
    const cat = getCategory(categoryId);
    if (!cat || (cat.children?.length ?? 0) === 0) return;
    const normalized = abstractionType === "generic" ? "" : abstractionType;
    runAtomic(`Set abstraction type on "${cat.name}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { abstractionType: normalized });
    });
  }
  function setCriterion(categoryId, criterion) {
    const cat = getCategory(categoryId);
    if (!cat || (cat.children?.length ?? 0) === 0) return;
    runAtomic(`Update criterion on "${cat.name}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { criterion });
    });
  }
  function setNote(categoryId, note) {
    const cat = getCategory(categoryId);
    runAtomic(`Update note on "${cat?.name ?? categoryId}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { note });
    });
  }
  function setCategoryColor(categoryId, color) {
    const cat = getCategory(categoryId);
    if (!cat) return;
    runAtomic(`Update color on "${cat.name}"`, () => {
      store.updateSynchronicCategoryColor(projectId.value, cat.name, color);
    });
  }
  function toggleContextualized(categoryId) {
    const cat = getCategory(categoryId);
    if (!cat) return;
    const marker = SpecificSynchronicCategory.CONTEXT_MARKER;
    const isContextualized = cat.name.endsWith(marker);
    if (!isContextualized && !cat.parentId) return;
    const nextName = isContextualized ? cat.name.slice(0, -marker.length) : `${cat.name}${marker}`;
    renameCategory(categoryId, nextName);
  }
  function deleteCategory(categoryId, withChildren) {
    const oldParentId = getCategory(categoryId)?.parentId ?? null;
    store.deleteSpecificSynchronicCategory(categoryId, withChildren);
    clearStaleLeafRelationFields(oldParentId);
    istore.setModified(true);
  }
  function isDescendantOf(possibleDescendantId, ancestorId) {
    let cursor = getCategory(possibleDescendantId);
    const visited = /* @__PURE__ */ new Set();
    while (cursor?.parentId) {
      if (cursor.parentId === ancestorId) return true;
      if (visited.has(cursor.parentId)) break;
      visited.add(cursor.parentId);
      cursor = getCategory(cursor.parentId);
    }
    return false;
  }
  function reparentCategory(sourceId, targetParentId) {
    if (!sourceId || sourceId === targetParentId) return false;
    const source = getCategory(sourceId);
    if (!source) return false;
    const oldParentId = source.parentId ?? null;
    if (targetParentId === null) {
      const modelId = activeModelId.value;
      if (!modelId || source.specificsynchronicmodelId === modelId) return false;
      const marker = SpecificSynchronicCategory.CONTEXT_MARKER;
      const patch = {
        parentId: null,
        specificsynchronicmodelId: modelId
      };
      if (source.name.endsWith(marker)) {
        patch["name"] = source.name.slice(0, -marker.length);
      }
      runAtomic(`Promote "${source.name}" to root`, () => {
        store.updateSpecificSynchronicCategory(sourceId, patch);
        clearStaleLeafRelationFields(oldParentId);
      });
      return true;
    }
    if (isDescendantOf(targetParentId, sourceId)) {
      return false;
    }
    if (source.parentId === targetParentId) {
      return false;
    }
    const target = getCategory(targetParentId);
    runAtomic(`Move "${source.name}" under "${target?.name ?? targetParentId}"`, () => {
      store.updateSpecificSynchronicCategory(sourceId, {
        specificsynchronicmodelId: null,
        parentId: targetParentId
      });
      clearStaleLeafRelationFields(oldParentId);
    });
    return true;
  }
  function handleExternalDrop(type, payload, targetNodeId) {
    const modelId = activeModelId.value;
    if (!modelId) return false;
    const where = targetNodeId ? `in:${targetNodeId}` : `inmodel:${modelId}`;
    if (type === "genericsynchroniccategory") {
      const cleanName = stripContextFromName(payload);
      if (!cleanName) return false;
      runAtomic(`Instantiate generic category "${cleanName}"`, () => {
        store.addSpecificSynchronicCategory(
          cleanName,
          modelId,
          where,
          null,
          ""
        );
      });
      return true;
    }
    if (type === "specificsynchroniccategory") {
      const source = getCategory(payload);
      if (!source) return false;
      runAtomic(`Copy category "${source.name}"`, () => {
        store.addSpecificSynchronicCategory(
          source.name,
          modelId,
          where,
          null,
          ""
        );
      });
      return true;
    }
    if (type === "descriptem") {
      const descriptem = store.getDescriptem(payload);
      if (!descriptem) return false;
      if (targetNodeId) {
        const target = getCategory(targetNodeId);
        runAtomic(`Attach descriptem to "${target?.name ?? targetNodeId}"`, () => {
          store.addTextSelectionToSpecificSynchronicCategory(descriptem.toJSON(), targetNodeId);
          store.deleteDescriptem(payload);
        });
      } else {
        const newName = istore.newSSCId();
        runAtomic(`Create category "${newName}" from descriptem`, () => {
          store.addSpecificSynchronicCategory(newName, modelId, where, descriptem.toJSON());
        });
      }
      return true;
    }
    if (type === "annotation") {
      const annotation = store.getAnnotation(payload);
      if (!annotation) return false;
      if (targetNodeId) {
        const target = getCategory(targetNodeId);
        runAtomic(`Attach annotation to "${target?.name ?? targetNodeId}"`, () => {
          store.addTextSelectionToSpecificSynchronicCategory(annotation.toJSON(), targetNodeId);
        });
      } else {
        const newName = istore.newSSCId();
        runAtomic(`Create category "${newName}" from annotation`, () => {
          store.addSpecificSynchronicCategory(newName, modelId, where, annotation.toJSON());
        });
      }
      return true;
    }
    if (type === "selection") {
      try {
        const selection = JSON.parse(payload);
        if (!selection) return false;
        if (targetNodeId) {
          const target = getCategory(targetNodeId);
          runAtomic(`Attach text selection to "${target?.name ?? targetNodeId}"`, () => {
            store.addTextSelectionToSpecificSynchronicCategory(selection, targetNodeId);
          });
        } else {
          const newName = istore.newSSCId();
          runAtomic(`Create category "${newName}" from text selection`, () => {
            store.addSpecificSynchronicCategory(newName, modelId, where, selection);
          });
        }
        return true;
      } catch (e) {
        console.warn("Cannot parse dropped text selection:", e);
        return false;
      }
    }
    if (type === "color" && targetNodeId) {
      setCategoryColor(targetNodeId, payload);
      return true;
    }
    return false;
  }
  return {
    getCategory,
    getProposedChildren,
    getProposedParents,
    getKnownCategoryNames,
    createRootCategory,
    createChildCategory,
    createParentCategory,
    renameCategory,
    setAbstractionType,
    setCriterion,
    setNote,
    setCategoryColor,
    toggleContextualized,
    deleteCategory,
    reparentCategory,
    handleExternalDrop
  };
}
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgContextMenu"
  },
  __name: "SynchronicSvgContextMenu",
  props: {
    modelValue: { type: Boolean },
    x: {},
    y: {},
    targetKind: {},
    targetTitle: {},
    isRoot: { type: Boolean },
    hasChildren: { type: Boolean },
    isContextualized: { type: Boolean },
    abstractionType: {},
    criterion: {},
    note: {},
    proposedChildren: {},
    proposedParents: {},
    errors: {},
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue", "action"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const menuStyle = computed(() => {
      const menuW = 264;
      const menuH = props.targetKind === "node" ? 400 : 210;
      const left = Math.max(8, Math.min(window.innerWidth - menuW - 8, props.x));
      const top = Math.max(8, Math.min(window.innerHeight - menuH - 8, props.y));
      return {
        left: `${left}px`,
        top: `${top}px`
      };
    });
    function close() {
      emit("update:modelValue", false);
    }
    function emitAndClose(actionName, payload) {
      emit("action", actionName, payload);
      close();
    }
    const __returned__ = { props, emit, t, menuStyle, close, emitAndClose };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$8 = { class: "sg-ctx-header row items-center justify-between no-wrap" };
const _hoisted_2$8 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_3$7 = { class: "sg-ctx-title ellipsis" };
const _hoisted_4$6 = {
  key: 0,
  class: "sg-ctx-error-box"
};
const _hoisted_5$5 = { class: "sg-ctx-error-title row items-center no-wrap" };
const _hoisted_6$5 = {
  key: 1,
  class: "sg-ctx-suggestions q-px-sm q-pb-xs"
};
const _hoisted_7$4 = { class: "sg-ctx-section-label" };
const _hoisted_8$3 = { class: "row q-gutter-xs q-mt-xs" };
const _hoisted_9$3 = {
  key: 0,
  class: "sg-ctx-suggestions q-px-sm q-pb-xs"
};
const _hoisted_10$3 = { class: "sg-ctx-section-label" };
const _hoisted_11$1 = { class: "row q-gutter-xs q-mt-xs" };
const _hoisted_12$1 = { class: "sg-ctx-section-label q-px-sm q-pt-xs" };
const _hoisted_13$1 = { class: "row q-px-sm q-py-xs q-gutter-xs" };
const _hoisted_14 = {
  key: 0,
  class: "sg-ctx-sub ellipsis"
};
const _hoisted_15 = {
  key: 0,
  class: "sg-ctx-sub ellipsis"
};
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(Teleport, { to: "body" }, [
    $props.modelValue ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: "sg-ctx-backdrop",
      onClick: $setup.close,
      onContextmenu: withModifiers($setup.close, ["prevent"])
    }, [
      createBaseVNode("div", {
        class: "sg-ctx-menu",
        style: normalizeStyle($setup.menuStyle),
        onClick: _cache[13] || (_cache[13] = withModifiers(() => {
        }, ["stop"]))
      }, [
        createBaseVNode("div", _hoisted_1$8, [
          createBaseVNode("div", _hoisted_2$8, [
            createVNode(QIcon, {
              name: $props.targetKind === "node" ? "mdi-alpha-s-box-outline" : "mdi-vector-polyline",
              size: "15px",
              class: "q-mr-xs text-primary"
            }, null, 8, ["name"]),
            createBaseVNode("span", _hoisted_3$7, toDisplayString($props.targetTitle), 1)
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
        $props.errors && $props.errors.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_4$6, [
          createBaseVNode("div", _hoisted_5$5, [
            createVNode(QIcon, {
              name: "mdi-alert-circle-outline",
              size: "14px",
              class: "q-mr-xs"
            }),
            createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.errorBannerTitle")), 1)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList($props.errors.slice(0, 2), (err, idx) => {
            return openBlock(), createElementBlock("div", {
              key: idx,
              class: "sg-ctx-error-msg"
            }, toDisplayString(err), 1);
          }), 128)),
          createVNode(QBtn, {
            dense: "",
            unelevated: "",
            "no-caps": "",
            size: "xs",
            color: "negative",
            icon: "mdi-file-tree-outline",
            class: "full-width q-mt-xs",
            label: $setup.t("synchronicSvg.inspectInOrganizer"),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.emitAndClose("openInOrganizer"))
          }, null, 8, ["label"])
        ])) : createCommentVNode("", true),
        !$props.readonly ? (openBlock(), createBlock(QList, {
          key: 1,
          dense: "",
          class: "sg-ctx-list"
        }, {
          default: withCtx(() => [
            $props.targetKind === "node" ? (openBlock(), createBlock(QItem, {
              key: 0,
              clickable: "",
              onClick: _cache[1] || (_cache[1] = ($event) => $setup.emitAndClose("rename"))
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, {
                  avatar: "",
                  class: "sg-ctx-avatar"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      name: "mdi-pencil-outline",
                      size: "16px"
                    })
                  ]),
                  _: 1
                }),
                createVNode(QItemSection, null, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.t("synchronicSvg.actionRename")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })) : createCommentVNode("", true),
            createVNode(QItem, {
              clickable: "",
              onClick: _cache[2] || (_cache[2] = ($event) => $setup.emitAndClose("addChild", ""))
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, {
                  avatar: "",
                  class: "sg-ctx-avatar"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      name: "mdi-plus-circle-outline",
                      size: "16px",
                      color: "primary"
                    })
                  ]),
                  _: 1
                }),
                createVNode(QItemSection, null, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.t("synchronicSvg.actionAddChild")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            $props.proposedChildren.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_6$5, [
              createBaseVNode("div", _hoisted_7$4, toDisplayString($setup.t("synchronicSvg.suggestedChildren")), 1),
              createBaseVNode("div", _hoisted_8$3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList($props.proposedChildren.slice(0, 6), (opt) => {
                  return openBlock(), createBlock(QChip, {
                    key: opt.label,
                    dense: "",
                    clickable: "",
                    size: "sm",
                    color: "blue-1",
                    "text-color": "primary",
                    onClick: ($event) => $setup.emitAndClose("addChild", opt.name)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" + " + toDisplayString(opt.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]);
                }), 128))
              ])
            ])) : createCommentVNode("", true),
            $props.targetKind === "node" && $props.isRoot ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createVNode(QItem, {
                clickable: "",
                onClick: _cache[3] || (_cache[3] = ($event) => $setup.emitAndClose("createParent", ""))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: "mdi-arrow-up-bold-box-outline",
                        size: "16px"
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($setup.t("synchronicSvg.actionCreateParent")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              $props.proposedParents && $props.proposedParents.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_9$3, [
                createBaseVNode("div", _hoisted_10$3, toDisplayString($setup.t("synchronicSvg.suggestedParents")), 1),
                createBaseVNode("div", _hoisted_11$1, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList($props.proposedParents.slice(0, 6), (opt) => {
                    return openBlock(), createBlock(QChip, {
                      key: opt.label,
                      dense: "",
                      clickable: "",
                      size: "sm",
                      color: "indigo-1",
                      "text-color": "indigo-9",
                      onClick: ($event) => $setup.emitAndClose("createParent", opt.name)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" ↑ " + toDisplayString(opt.name), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ], 64)) : createCommentVNode("", true),
            $props.targetKind === "node" && !$props.isRoot ? (openBlock(), createBlock(QItem, {
              key: 3,
              clickable: "",
              onClick: _cache[4] || (_cache[4] = ($event) => $setup.emitAndClose("promoteRoot"))
            }, {
              default: withCtx(() => [
                createVNode(QItemSection, {
                  avatar: "",
                  class: "sg-ctx-avatar"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      name: "mdi-arrow-collapse-right",
                      size: "16px"
                    })
                  ]),
                  _: 1
                }),
                createVNode(QItemSection, null, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.t("synchronicSvg.actionPromoteRoot")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })) : createCommentVNode("", true),
            $props.targetKind === "relation" ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
              createVNode(QSeparator, { class: "q-my-xs" }),
              createBaseVNode("div", _hoisted_12$1, toDisplayString($setup.t("synchronicSvg.abstractionTypeSection")), 1),
              createBaseVNode("div", _hoisted_13$1, [
                createVNode(QBtn, {
                  dense: "",
                  "no-caps": "",
                  size: "xs",
                  unelevated: $props.abstractionType === "" || $props.abstractionType === "generic",
                  outline: $props.abstractionType !== "" && $props.abstractionType !== "generic",
                  color: "primary",
                  label: $setup.t("synchronicSvg.absGeneric"),
                  onClick: _cache[5] || (_cache[5] = ($event) => $setup.emitAndClose("setAbstraction", ""))
                }, null, 8, ["unelevated", "outline", "label"]),
                createVNode(QBtn, {
                  dense: "",
                  "no-caps": "",
                  size: "xs",
                  unelevated: $props.abstractionType === "aggregation",
                  outline: $props.abstractionType !== "aggregation",
                  color: "primary",
                  label: $setup.t("synchronicSvg.absAggregation"),
                  onClick: _cache[6] || (_cache[6] = ($event) => $setup.emitAndClose("setAbstraction", "aggregation"))
                }, null, 8, ["unelevated", "outline", "label"]),
                createVNode(QBtn, {
                  dense: "",
                  "no-caps": "",
                  size: "xs",
                  unelevated: $props.abstractionType === "specialization",
                  outline: $props.abstractionType !== "specialization",
                  color: "primary",
                  label: $setup.t("synchronicSvg.absSpecialization"),
                  onClick: _cache[7] || (_cache[7] = ($event) => $setup.emitAndClose("setAbstraction", "specialization"))
                }, null, 8, ["unelevated", "outline", "label"])
              ]),
              createVNode(QItem, {
                clickable: "",
                onClick: _cache[8] || (_cache[8] = ($event) => $setup.emitAndClose("editCriterion"))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: "mdi-tag-text-outline",
                        size: "16px"
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.actionCriterion")), 1),
                      $props.criterion ? (openBlock(), createElementBlock("span", _hoisted_14, "“" + toDisplayString($props.criterion) + "”", 1)) : createCommentVNode("", true)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ], 64)) : createCommentVNode("", true),
            $props.targetKind === "node" ? (openBlock(), createElementBlock(Fragment, { key: 5 }, [
              createVNode(QSeparator, { class: "q-my-xs" }),
              createVNode(QItem, {
                clickable: "",
                onClick: _cache[9] || (_cache[9] = ($event) => $setup.emitAndClose("editNote"))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: $props.note ? "mdi-chat" : "mdi-chat-outline",
                        size: "16px"
                      }, null, 8, ["name"])
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.actionNote")), 1),
                      $props.note ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString($props.note), 1)) : createCommentVNode("", true)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              !$props.isRoot || $props.isContextualized ? (openBlock(), createBlock(QItem, {
                key: 0,
                clickable: "",
                onClick: _cache[10] || (_cache[10] = ($event) => $setup.emitAndClose("toggleContextualized"))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: "mdi-slash-forward",
                        size: "16px"
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($props.isContextualized ? $setup.t("synchronicSvg.actionStandardCheck") : $setup.t("synchronicSvg.actionContextualizedCheck")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(QSeparator, { class: "q-my-xs" }),
              createVNode(QItem, {
                clickable: "",
                class: "text-negative",
                onClick: _cache[11] || (_cache[11] = ($event) => $setup.emitAndClose("deleteOnly"))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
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
                      createTextVNode(toDisplayString($setup.t("synchronicSvg.actionDeleteOnly")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              $props.hasChildren ? (openBlock(), createBlock(QItem, {
                key: 1,
                clickable: "",
                class: "text-negative",
                onClick: _cache[12] || (_cache[12] = ($event) => $setup.emitAndClose("deleteWithChildren"))
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    class: "sg-ctx-avatar"
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: "mdi-delete-sweep-outline",
                        size: "16px",
                        color: "negative"
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, null, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($setup.t("synchronicSvg.actionDeleteWithChildren")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ], 64)) : createCommentVNode("", true)
          ]),
          _: 1
        })) : createCommentVNode("", true)
      ], 4)
    ], 32)) : createCommentVNode("", true)
  ]);
}
const SynchronicSvgContextMenu = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-9cc7396e"], ["__file", "SynchronicSvgContextMenu.vue"]]);
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgRenameDialog"
  },
  __name: "SynchronicSvgRenameDialog",
  props: {
    modelValue: { type: Boolean },
    initialName: {},
    genericGraphs: {}
  },
  emits: ["update:modelValue", "confirm"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const inputRef = ref(null);
    const draftName = ref("");
    const hasTypedSinceOpen = ref(false);
    watch(
      () => [props.modelValue, props.initialName],
      ([open, initial]) => {
        if (open) {
          draftName.value = initial || "";
          hasTypedSinceOpen.value = false;
          void nextTick(() => {
            inputRef.value?.focus();
            const nativeEl = inputRef.value?.nativeEl;
            nativeEl?.select();
          });
        }
      },
      { immediate: true }
    );
    watch(draftName, (val) => {
      if (val === null || val === void 0) {
        draftName.value = "";
        hasTypedSinceOpen.value = false;
        return;
      }
      if (val !== (props.initialName || "")) {
        hasTypedSinceOpen.value = true;
      }
    });
    function onInputFocus(event) {
      const target = event.target;
      target?.select();
    }
    function onClearInput() {
      draftName.value = "";
      hasTypedSinceOpen.value = false;
      void nextTick(() => inputRef.value?.focus());
    }
    function abstractionSymbol(type) {
      if (type === "aggregation") return "◊";
      if (type === "specialization") return "△";
      return "";
    }
    const fullTreeRows = computed(() => {
      const roots = props.genericGraphs?.categories ?? [];
      const rows = [];
      function walk(cat, depth, pathKey, ancestors) {
        if (!cat || ancestors.has(cat.name)) return;
        const nextAnc = new Set(ancestors);
        nextAnc.add(cat.name);
        const key = `${pathKey}/${cat.name}`;
        rows.push({
          key,
          cleanName: stripContextFromName(cat.name),
          depth,
          symbol: abstractionSymbol(cat.abstractionType),
          count: cat.instances?.length ?? 0
        });
        const sortedChildren = [...cat.children ?? []].sort((a, b) => a.name.localeCompare(b.name));
        for (const ch of sortedChildren) {
          walk(ch, depth + 1, key, nextAnc);
        }
      }
      const sortedRoots = [...roots].sort((a, b) => a.name.localeCompare(b.name));
      for (const r of sortedRoots) {
        walk(r, 0, "", /* @__PURE__ */ new Set());
      }
      return rows;
    });
    const flatTreeRows = computed(() => {
      const needle = (draftName.value || "").trim().toLowerCase();
      if (!needle || !hasTypedSinceOpen.value) {
        return fullTreeRows.value;
      }
      return fullTreeRows.value.filter((r) => r.cleanName.toLowerCase().includes(needle));
    });
    function close() {
      emit("update:modelValue", false);
    }
    function confirm() {
      const trimmed = (draftName.value || "").trim();
      if (!trimmed) return;
      emit("confirm", trimmed);
      close();
    }
    function selectRow(name) {
      draftName.value = name;
    }
    function selectAndConfirm(name) {
      draftName.value = name;
      confirm();
    }
    const __returned__ = { props, emit, t, inputRef, draftName, hasTypedSinceOpen, onInputFocus, onClearInput, abstractionSymbol, fullTreeRows, flatTreeRows, close, confirm, selectRow, selectAndConfirm };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$7 = { class: "text-subtitle2 text-weight-bold" };
const _hoisted_2$7 = { class: "tree-caption row items-center justify-between q-mb-xs" };
const _hoisted_3$6 = { class: "text-grey-6" };
const _hoisted_4$5 = { class: "generic-tree-scroll" };
const _hoisted_5$4 = {
  key: 0,
  class: "text-caption text-grey-6 q-pa-sm text-center"
};
const _hoisted_6$4 = ["onClick", "onDblclick"];
const _hoisted_7$3 = {
  key: 0,
  class: "tree-branch"
};
const _hoisted_8$2 = { class: "tree-label ellipsis" };
const _hoisted_9$2 = {
  key: 1,
  class: "tree-sym q-ml-xs"
};
const _hoisted_10$2 = {
  key: 2,
  class: "tree-count"
};
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    "model-value": $props.modelValue,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.emit("update:modelValue", $event))
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "rename-tree-dialog" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "row items-center justify-between q-py-sm q-px-md bg-grey-1" }, {
            default: withCtx(() => [
              createBaseVNode("span", _hoisted_1$7, toDisplayString($setup.t("synchronicSvg.renameDialogTitle")), 1),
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
          createVNode(QCardSection, { class: "q-pt-sm q-pb-xs" }, {
            default: withCtx(() => [
              createVNode(QInput, {
                ref: "inputRef",
                modelValue: $setup.draftName,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.draftName = $event),
                dense: "",
                outlined: "",
                autofocus: "",
                clearable: "",
                label: $setup.t("synchronicSvg.renameDialogPlaceholder"),
                onFocus: $setup.onInputFocus,
                onClear: $setup.onClearInput,
                onKeyup: withKeys($setup.confirm, ["enter"])
              }, {
                prepend: withCtx(() => [
                  createVNode(QIcon, {
                    name: "mdi-alpha-s-box-outline",
                    size: "18px",
                    color: "primary"
                  })
                ]),
                _: 1
              }, 8, ["modelValue", "label"])
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "q-pt-xs q-pb-sm" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_2$7, [
                createBaseVNode("span", null, toDisplayString($setup.t("synchronicSvg.genericTreeBrowse")), 1),
                createBaseVNode("span", _hoisted_3$6, toDisplayString($setup.flatTreeRows.length), 1)
              ]),
              createBaseVNode("div", _hoisted_4$5, [
                $setup.flatTreeRows.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5$4, toDisplayString($setup.t("synchronicSvg.noTreeMatches")), 1)) : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList($setup.flatTreeRows, (row) => {
                  return openBlock(), createElementBlock("div", {
                    key: row.key,
                    class: normalizeClass(["tree-row row items-center no-wrap", { "is-selected": row.cleanName === $setup.draftName.trim() }]),
                    style: normalizeStyle({ paddingLeft: `${row.depth * 16 + 6}px` }),
                    onClick: ($event) => $setup.selectRow(row.cleanName),
                    onDblclick: ($event) => $setup.selectAndConfirm(row.cleanName)
                  }, [
                    row.depth > 0 ? (openBlock(), createElementBlock("span", _hoisted_7$3, "└")) : createCommentVNode("", true),
                    createVNode(QIcon, {
                      name: "mdi-alpha-s-box",
                      size: "14px",
                      class: "q-mr-xs text-grey-8"
                    }),
                    createBaseVNode("span", _hoisted_8$2, toDisplayString(row.cleanName), 1),
                    row.symbol ? (openBlock(), createElementBlock("span", _hoisted_9$2, toDisplayString(row.symbol), 1)) : createCommentVNode("", true),
                    createVNode(QSpace),
                    row.count > 0 ? (openBlock(), createElementBlock("span", _hoisted_10$2, toDisplayString(row.count) + "×", 1)) : createCommentVNode("", true)
                  ], 46, _hoisted_6$4);
                }), 128))
              ])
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
                "no-caps": "",
                label: $setup.t("synchronicSvg.cancel"),
                onClick: $setup.close
              }, null, 8, ["label"]),
              createVNode(QBtn, {
                unelevated: "",
                "no-caps": "",
                color: "primary",
                disable: !$setup.draftName || !$setup.draftName.trim(),
                label: $setup.t("synchronicSvg.ok"),
                onClick: $setup.confirm
              }, null, 8, ["disable", "label"])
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
const SynchronicSvgRenameDialog = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8], ["__scopeId", "data-v-0cf2e522"], ["__file", "SynchronicSvgRenameDialog.vue"]]);
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgModelEditor"
  },
  __name: "SynchronicSvgModelEditor",
  props: {
    projectId: {},
    modelId: {},
    genericGraphs: {},
    notation: { default: "uml" },
    focusedNodeId: { default: null }
  },
  emits: ["update:notation", "clearFocus"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const $q = useQuasar();
    const router = useRouter();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const { highlightedDescriptemId } = storeToRefs(istore);
    const graphRef = ref(null);
    const orientation = ref("horizontal");
    const descriptemsMode = ref("leaves");
    const verticalDescriptems = ref(false);
    const selectedNodeId = ref(null);
    const editedModel = computed(() => store.getSpecificSynchronicModel(props.modelId));
    const isDetachedModelEmpty = computed(
      () => Boolean(editedModel.value?.detachedModelId) && (editedModel.value?.categories?.length ?? 0) === 0
    );
    const editedModelName = computed({
      get() {
        if (editedModel.value?.moment) {
          return editedModel.value.moment.name;
        }
        return editedModel.value?.name ?? "";
      },
      set(value) {
        if (!editedModel.value) return;
        history.beginTransaction(`Rename "${value}"`);
        try {
          if (editedModel.value.moment) {
            store.updateMoment(editedModel.value.moment.id, { name: value });
          } else {
            store.updateElement(editedModel.value, { name: value });
          }
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) history.rollbackTransaction();
          throw err;
        }
      }
    });
    const categoriesById = computed(() => {
      if (!props.projectId) return {};
      const all = store.getSpecificSynchronicCategoriesByProject(props.projectId);
      return Object.fromEntries(all.map((c) => [c.id, c]));
    });
    const graphData = computed(() => {
      if (!editedModel.value) {
        return { isGeneric: false, nodes: [], edges: [], rootIds: [] };
      }
      return buildGraphFromSpecificModel(editedModel.value, {
        title: editedModel.value.moment?.name || editedModel.value.name || editedModel.value.id,
        genericGraphs: props.genericGraphs,
        categoriesById: categoriesById.value
      });
    });
    const editing = useSynchronicSvgEditing(
      computed(() => props.projectId),
      computed(() => props.modelId || null),
      computed(() => props.genericGraphs)
    );
    watch(
      () => props.focusedNodeId,
      (nodeId) => {
        if (nodeId) {
          void nextTick(() => graphRef.value?.focusNode(nodeId));
        }
      }
    );
    const ctxMenu = reactive({
      open: false,
      x: 0,
      y: 0,
      targetKind: "node",
      categoryId: "",
      genericKey: "",
      targetTitle: "",
      isRoot: false,
      hasChildren: false,
      isContextualized: false,
      abstractionType: "",
      criterion: "",
      note: "",
      proposedChildren: [],
      proposedParents: [],
      errors: []
    });
    function openContextMenuForCategory(categoryId, targetKind, event, knownHasChildren) {
      const cat = editing.getCategory(categoryId);
      if (!cat) return;
      const fullName = cat.fullName || cat.name;
      const genericRef = props.genericGraphs?.byName[fullName];
      ctxMenu.targetKind = targetKind;
      ctxMenu.categoryId = cat.id;
      ctxMenu.genericKey = fullName;
      ctxMenu.targetTitle = cat.name;
      ctxMenu.isRoot = Boolean(cat.specificsynchronicmodelId);
      ctxMenu.hasChildren = Boolean(knownHasChildren) || (cat.children?.length ?? 0) > 0;
      ctxMenu.isContextualized = cat.name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER);
      ctxMenu.abstractionType = cat.abstractionType || "";
      ctxMenu.criterion = cat.criterion || "";
      ctxMenu.note = cat.note || "";
      ctxMenu.proposedChildren = editing.getProposedChildren(cat.id);
      ctxMenu.proposedParents = editing.getProposedParents(cat.id);
      ctxMenu.errors = genericRef?.errors?.length ? [...genericRef.errors] : [];
      ctxMenu.x = event.clientX + 6;
      ctxMenu.y = event.clientY + 6;
      ctxMenu.open = true;
    }
    const colorPicker = reactive({
      open: false,
      x: 0,
      y: 0,
      categoryId: "",
      value: ""
    });
    function onNodeColorClick(ln, event) {
      const cat = editing.getCategory(ln.id);
      if (!cat) return;
      ctxMenu.open = false;
      selectedNodeId.value = ln.id;
      colorPicker.categoryId = cat.id;
      colorPicker.value = cat.color || "";
      colorPicker.x = event.clientX + 6;
      colorPicker.y = event.clientY + 6;
      colorPicker.open = true;
    }
    function onSelectNodeColor(nextColor) {
      if (colorPicker.categoryId) {
        editing.setCategoryColor(colorPicker.categoryId, nextColor);
      }
    }
    const renameDialog = reactive({
      open: false,
      categoryId: "",
      value: ""
    });
    function openRenameDialog(categoryId) {
      const cat = editing.getCategory(categoryId);
      if (!cat) return;
      renameDialog.categoryId = cat.id;
      renameDialog.value = cat.name;
      renameDialog.open = true;
    }
    function onConfirmRename(nextName) {
      if (nextName && renameDialog.categoryId) {
        editing.renameCategory(renameDialog.categoryId, nextName);
      }
    }
    function openCriterionDialog(categoryId) {
      const cat = editing.getCategory(categoryId);
      if (!cat) return;
      $q.dialog({
        title: t("synchronicSvg.criterionDialogTitle"),
        message: t("synchronicSvg.criterionDialogPlaceholder"),
        prompt: { model: cat.criterion || "", type: "text" },
        cancel: true
      }).onOk((val) => {
        editing.setCriterion(categoryId, val ?? "");
      });
    }
    function openNoteDialog(categoryId) {
      const cat = editing.getCategory(categoryId);
      if (!cat) return;
      $q.dialog({
        title: t("synchronicSvg.noteDialogTitle"),
        message: t("synchronicSvg.noteDialogPlaceholder"),
        prompt: { model: cat.note || "", type: "textarea" },
        cancel: true
      }).onOk((val) => {
        editing.setNote(categoryId, val ?? "");
      });
    }
    function onContextAction(actionName, payload) {
      if (actionName === "openInOrganizer") {
        void router.push({
          name: "synchronic-organizer",
          params: { projectId: props.projectId },
          query: { category: ctxMenu.genericKey }
        });
        return;
      }
      const id = ctxMenu.categoryId;
      if (!id) return;
      switch (actionName) {
        case "rename":
          openRenameDialog(id);
          break;
        case "addChild":
          editing.createChildCategory(id, payload ?? "");
          break;
        case "createParent":
          editing.createParentCategory(id, payload ?? "");
          break;
        case "promoteRoot":
          editing.reparentCategory(id, null);
          break;
        case "setAbstraction":
          editing.setAbstractionType(id, payload ?? "");
          break;
        case "editCriterion":
          openCriterionDialog(id);
          break;
        case "editNote":
          openNoteDialog(id);
          break;
        case "setColor":
          editing.setCategoryColor(id, payload ?? "");
          break;
        case "toggleContextualized":
          editing.toggleContextualized(id);
          break;
        case "deleteOnly":
          editing.deleteCategory(id, false);
          if (selectedNodeId.value === id) selectedNodeId.value = null;
          break;
        case "deleteWithChildren":
          editing.deleteCategory(id, true);
          if (selectedNodeId.value === id) selectedNodeId.value = null;
          break;
      }
    }
    function onNodeClick(ln) {
      selectedNodeId.value = ln.id;
      if (props.focusedNodeId === ln.id) {
        emit("clearFocus");
      }
    }
    function onNodeDblClick(ln) {
      ctxMenu.open = false;
      openRenameDialog(ln.id);
    }
    function onNodeMenuClick(ln, event) {
      selectedNodeId.value = ln.id;
      openContextMenuForCategory(ln.id, "node", event, !ln.isLeaf);
    }
    function onNodeNoteClick(ln) {
      selectedNodeId.value = ln.id;
      openNoteDialog(ln.id);
    }
    function onNodeContextMenu(ln, event) {
      selectedNodeId.value = ln.id;
      openContextMenuForCategory(ln.id, "node", event, !ln.isLeaf);
    }
    function onDescriptemClick(desc) {
      if (!desc.descriptemId) return;
      if (istore.highlightedDescriptemId === desc.descriptemId) {
        istore.highlightedDescriptemId = "";
      } else {
        istore.highlightedDescriptemId = desc.descriptemId;
      }
    }
    function onRelationClick(rel, event) {
      if (rel.kind === "descriptem") return;
      openContextMenuForCategory(rel.parentId, "relation", event);
    }
    function onReparentNode(sourceId, targetParentId) {
      const ok = editing.reparentCategory(sourceId, targetParentId);
      if (!ok && targetParentId !== null) {
        $q.notify({
          type: "warning",
          message: t("synchronicSvg.reparentCycleError")
        });
      }
    }
    function onExternalDrop(event) {
      editing.handleExternalDrop(event.type, event.payload, event.targetNodeId);
    }
    function onCanvasClick() {
      if (props.focusedNodeId) {
        emit("clearFocus");
      }
    }
    function updateDetachedModel() {
      if (editedModel.value) {
        store.buildSynchronicModelFromGraphs(editedModel.value, props.genericGraphs);
      }
    }
    function closeEditedModel() {
      istore.setEditedSpecificSynchronicModelId("");
    }
    function doExportSvg() {
      const markup = graphRef.value?.exportSvgMarkup();
      if (!markup) return;
      const filename = timestampAdd(`${props.projectId}-${props.modelId}-${props.notation}.svg`);
      exportFile(filename, markup, "image/svg+xml");
    }
    __expose({
      focusNode: (nodeId) => graphRef.value?.focusNode(nodeId)
    });
    const __returned__ = { props, emit, $q, router, store, istore, history, t, highlightedDescriptemId, graphRef, orientation, descriptemsMode, verticalDescriptems, selectedNodeId, editedModel, isDetachedModelEmpty, editedModelName, categoriesById, graphData, editing, ctxMenu, openContextMenuForCategory, colorPicker, onNodeColorClick, onSelectNodeColor, renameDialog, openRenameDialog, onConfirmRename, openCriterionDialog, openNoteDialog, onContextAction, onNodeClick, onNodeDblClick, onNodeMenuClick, onNodeNoteClick, onNodeContextMenu, onDescriptemClick, onRelationClick, onReparentNode, onExternalDrop, onCanvasClick, updateDetachedModel, closeEditedModel, doExportSvg, ElementNameInput, MomentNameInput, SynchronicSvgGraph, SynchronicSvgContextMenu, SynchronicSvgRenameDialog, SynchronicColorPicker };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$6 = {
  key: 0,
  class: "svg-model-editor column fit no-wrap"
};
const _hoisted_2$6 = { class: "svg-editor-toolbar row items-center q-px-sm q-py-xs q-gutter-xs no-wrap" };
const _hoisted_3$5 = { class: "row items-center no-wrap min-w-0 q-mr-xs" };
const _hoisted_4$4 = { class: "text-caption text-grey-7 q-mr-xs gt-sm" };
const _hoisted_5$3 = { class: "editor-moment-name ellipsis cursor-pointer" };
const _hoisted_6$3 = {
  key: 1,
  class: "editor-moment-name ellipsis"
};
const _hoisted_7$2 = { class: "col relative-position overflow-hidden" };
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.editedModel ? (openBlock(), createElementBlock("div", _hoisted_1$6, [
    createBaseVNode("div", _hoisted_2$6, [
      createVNode(QBtn, {
        icon: "mdi-close",
        flat: "",
        round: "",
        dense: "",
        size: "sm",
        onClick: $setup.closeEditedModel
      }),
      createBaseVNode("div", _hoisted_3$5, [
        $setup.editedModel.moment ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("span", _hoisted_4$4, toDisplayString($setup.t("synchronicSvg.editingMomentPrefix")), 1),
          createVNode(QIcon, {
            name: "mdi-alpha-d-box-outline",
            size: "16px",
            class: "cursor-pointer q-mr-xs text-primary",
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.istore.setHighlightedMomentId($setup.editedModel.moment.id))
          }),
          createBaseVNode("strong", _hoisted_5$3, [
            createTextVNode(toDisplayString($setup.editedModel.moment.name) + " ", 1),
            createVNode(QPopupEdit, {
              modelValue: $setup.editedModelName,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.editedModelName = $event),
              "auto-save": ""
            }, {
              default: withCtx((scope) => [
                createVNode($setup["MomentNameInput"], {
                  moment: $setup.editedModel.moment,
                  onChange: scope.cancel
                }, null, 8, ["moment", "onChange"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ], 64)) : (openBlock(), createElementBlock("strong", _hoisted_6$3, [
          createVNode($setup["ElementNameInput"], {
            element: $setup.editedModel,
            label: "Name"
          }, null, 8, ["element"])
        ]))
      ]),
      $setup.isDetachedModelEmpty ? (openBlock(), createBlock(QBtn, {
        key: 0,
        dense: "",
        outline: "",
        "no-caps": "",
        size: "xs",
        color: "primary",
        label: $setup.t("synchronicSvg.generateFromDynamic"),
        onClick: $setup.updateDetachedModel
      }, null, 8, ["label"])) : createCommentVNode("", true),
      createVNode(QBtn, {
        dense: "",
        outline: "",
        "no-caps": "",
        size: "xs",
        color: "primary",
        icon: "mdi-plus",
        label: $setup.t("synchronicSvg.newRootCategory"),
        onClick: _cache[2] || (_cache[2] = ($event) => $setup.editing.createRootCategory())
      }, null, 8, ["label"]),
      createVNode(QSpace),
      createVNode(QBtnToggle, {
        modelValue: $setup.orientation,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.orientation = $event),
        dense: "",
        "no-caps": "",
        unelevated: "",
        size: "xs",
        "toggle-color": "primary",
        color: "grey-2",
        "text-color": "grey-9",
        options: [
          { icon: "mdi-pan-horizontal", value: "horizontal" },
          { icon: "mdi-pan-vertical", value: "vertical" }
        ]
      }, null, 8, ["modelValue"]),
      createVNode(QBtnToggle, {
        modelValue: $setup.descriptemsMode,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.descriptemsMode = $event),
        dense: "",
        "no-caps": "",
        unelevated: "",
        size: "xs",
        "toggle-color": "primary",
        color: "grey-2",
        "text-color": "grey-9",
        options: [
          { label: $setup.t("synchronicSvg.descNone"), value: "none" },
          { label: $setup.t("synchronicSvg.descLeaves"), value: "leaves" },
          { label: $setup.t("synchronicSvg.descAll"), value: "all" }
        ]
      }, null, 8, ["modelValue", "options"]),
      $setup.orientation === "vertical" && $setup.descriptemsMode !== "none" ? (openBlock(), createBlock(QCheckbox, {
        key: 1,
        modelValue: $setup.verticalDescriptems,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.verticalDescriptems = $event),
        dense: "",
        size: "xs",
        label: $setup.t("synchronicSvg.verticalDescriptemsShort")
      }, null, 8, ["modelValue", "label"])) : createCommentVNode("", true),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        round: "",
        size: "xs",
        color: "grey-8",
        icon: "mdi-download",
        title: $setup.t("synchronicSvg.exportSvg"),
        onClick: $setup.doExportSvg
      }, null, 8, ["title"])
    ]),
    createBaseVNode("div", _hoisted_7$2, [
      createVNode($setup["SynchronicSvgGraph"], {
        ref: "graphRef",
        data: $setup.graphData,
        notation: $props.notation ?? "uml",
        orientation: $setup.orientation,
        "descriptems-mode": $setup.descriptemsMode,
        "vertical-descriptems": $setup.verticalDescriptems,
        editable: true,
        compact: true,
        "selected-node-id": $setup.selectedNodeId,
        "focused-node-id": $props.focusedNodeId ?? null,
        "highlighted-descriptem-id": $setup.highlightedDescriptemId || null,
        "empty-label": $setup.t("synchronicSvg.emptyGraph"),
        onNodeClick: $setup.onNodeClick,
        onNodeDblClick: $setup.onNodeDblClick,
        onNodeMenuClick: $setup.onNodeMenuClick,
        onNodeNoteClick: $setup.onNodeNoteClick,
        onNodeColorClick: $setup.onNodeColorClick,
        onNodeContextMenu: $setup.onNodeContextMenu,
        onDescriptemClick: $setup.onDescriptemClick,
        onRelationClick: $setup.onRelationClick,
        onReparentNode: $setup.onReparentNode,
        onExternalDrop: $setup.onExternalDrop,
        onCanvasClick: $setup.onCanvasClick
      }, null, 8, ["data", "notation", "orientation", "descriptems-mode", "vertical-descriptems", "selected-node-id", "focused-node-id", "highlighted-descriptem-id", "empty-label"])
    ]),
    createVNode($setup["SynchronicSvgContextMenu"], {
      modelValue: $setup.ctxMenu.open,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.ctxMenu.open = $event),
      x: $setup.ctxMenu.x,
      y: $setup.ctxMenu.y,
      "target-kind": $setup.ctxMenu.targetKind,
      "target-title": $setup.ctxMenu.targetTitle,
      "is-root": $setup.ctxMenu.isRoot,
      "has-children": $setup.ctxMenu.hasChildren,
      "is-contextualized": $setup.ctxMenu.isContextualized,
      "abstraction-type": $setup.ctxMenu.abstractionType,
      criterion: $setup.ctxMenu.criterion,
      note: $setup.ctxMenu.note,
      "proposed-children": $setup.ctxMenu.proposedChildren,
      "proposed-parents": $setup.ctxMenu.proposedParents,
      errors: $setup.ctxMenu.errors,
      onAction: $setup.onContextAction
    }, null, 8, ["modelValue", "x", "y", "target-kind", "target-title", "is-root", "has-children", "is-contextualized", "abstraction-type", "criterion", "note", "proposed-children", "proposed-parents", "errors"]),
    createVNode($setup["SynchronicColorPicker"], {
      modelValue: $setup.colorPicker.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.colorPicker.value = $event),
      open: $setup.colorPicker.open,
      "onUpdate:open": _cache[8] || (_cache[8] = ($event) => $setup.colorPicker.open = $event),
      mode: "popover",
      x: $setup.colorPicker.x,
      y: $setup.colorPicker.y,
      onSelect: $setup.onSelectNodeColor
    }, null, 8, ["modelValue", "open", "x", "y"]),
    createVNode($setup["SynchronicSvgRenameDialog"], {
      modelValue: $setup.renameDialog.open,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.renameDialog.open = $event),
      "initial-name": $setup.renameDialog.value,
      "generic-graphs": $props.genericGraphs,
      onConfirm: $setup.onConfirmRename
    }, null, 8, ["modelValue", "initial-name", "generic-graphs"])
  ])) : createCommentVNode("", true);
}
const SynchronicSvgModelEditor = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__scopeId", "data-v-b7dca2e2"], ["__file", "SynchronicSvgModelEditor.vue"]]);
function useInterviewMomentActions(params) {
  const $q = useQuasar();
  const store = useProjectStore();
  const istore = useInterfaceStore();
  const history = useHistory();
  const { t } = useDiachronicI18n();
  const {
    assignGdcToMoment,
    removeGdcFromMoment,
    replaceMomentGdc,
    createAndAssignRootGdc
  } = useDiachronicMutations();
  const { editedSpecificSynchronicModelId, highlightedMomentId } = storeToRefs(istore);
  const moment = computed(() => store.getMoment(params.momentId.value));
  const isHighlighted = computed(() => params.momentId.value === highlightedMomentId.value);
  const isEditedModel = computed(
    () => moment.value?.specificsynchronicmodel?.id === editedSpecificSynchronicModelId.value
  );
  const primaryGdcNode = computed(() => {
    const first = moment.value?.genericdiachroniccategories?.[0];
    if (!first) return null;
    return params.gdcMap.value[first.id] ?? null;
  });
  const primaryGdcMeta = computed(
    () => getGdcVisualMeta(primaryGdcNode.value?.id, params.gdcMap.value)
  );
  const expand = computed({
    get() {
      return moment.value ? moment.value.isExpanded : true;
    },
    set(value) {
      store.updateMoment(params.momentId.value, { isExpanded: value });
    }
  });
  const momentName = computed({
    get() {
      return moment.value ? moment.value.name : "";
    },
    set(value) {
      store.updateMoment(params.momentId.value, { name: value });
      istore.setModified(true);
    }
  });
  const momentColor = computed({
    get() {
      return moment.value ? moment.value.color : "";
    },
    set(color) {
      history.beginTransaction("Set moment color");
      try {
        store.updateMomentColor(params.momentId.value, color);
        history.commitTransaction();
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) {
          history.rollbackTransaction();
        }
        throw err;
      }
    }
  });
  function highlightToggle() {
    if (highlightedMomentId.value === params.momentId.value) {
      istore.setHighlightedMomentId("");
    } else {
      istore.setHighlightedMomentId(params.momentId.value);
    }
  }
  function showContent() {
    if (moment.value && !moment.value.isExpanded) {
      store.updateMoment(params.momentId.value, { isExpanded: true });
    }
  }
  function editModel(modelId) {
    let targetId = modelId;
    if (!targetId) {
      const specificsynchronicmodel = store.getRepo().SpecificSynchronicModel.make({
        name: "Initial",
        categories: []
      });
      store.updateMoment(params.momentId.value, { specificsynchronicmodel });
      targetId = specificsynchronicmodel.id;
    }
    if (editedSpecificSynchronicModelId.value === targetId) {
      istore.setEditedSpecificSynchronicModelId("");
    } else {
      istore.setEditedSpecificSynchronicModelId(targetId);
    }
  }
  function clearModel() {
    const modelId = moment.value?.specificsynchronicmodel?.id;
    if (modelId) {
      store.clearSpecificSynchronicModel(modelId);
      istore.setModified(true);
    }
  }
  function toggleTransitional() {
    if (moment.value) {
      store.updateMoment(params.momentId.value, {
        isTransitional: !moment.value.isTransitional
      });
      istore.setModified(true);
    }
  }
  function deleteMoment() {
    store.deleteMoment(params.momentId.value);
    istore.setModified(true);
  }
  function onRemoveGdc() {
    if (!moment.value || !primaryGdcNode.value) return;
    const removedName = primaryGdcNode.value.name;
    removeGdcFromMoment(primaryGdcNode.value.id, params.momentId.value);
    $q.notify({
      type: "info",
      message: t("diachronicViews.alignment.gdcRemovedNotify", {
        category: removedName,
        moment: moment.value.name
      }),
      timeout: 2200
    });
  }
  function onSelectGdcFromMenu(categoryId) {
    if (!moment.value) return;
    const targetGdc = params.gdcMap.value[categoryId];
    if (!targetGdc) return;
    if (primaryGdcNode.value?.id === categoryId) return;
    if (!primaryGdcNode.value) {
      assignGdcToMoment(categoryId, params.momentId.value);
      $q.notify({
        type: "positive",
        message: t("diachronicViews.alignment.gdcAssignedNotify", {
          category: targetGdc.name,
          moment: moment.value.name
        }),
        timeout: 2200
      });
      return;
    }
    const existingIds = moment.value.genericdiachroniccategories?.length ? moment.value.genericdiachroniccategories.map((g) => g.id) : [primaryGdcNode.value.id];
    replaceMomentGdc(
      existingIds,
      categoryId,
      params.momentId.value,
      moment.value.name,
      targetGdc.name
    );
    $q.notify({
      type: "positive",
      message: t("diachronicViews.alignment.gdcReplacedNotify", {
        moment: moment.value.name,
        category: targetGdc.name
      }),
      timeout: 2200
    });
  }
  function onCreateRootGdc() {
    if (!moment.value) return;
    const currentMomentName = moment.value.name;
    $q.dialog({
      title: t("diachronicViews.alignment.createNewRootGdcTitle"),
      message: t("diachronicViews.alignment.createNewRootGdcMessage"),
      prompt: {
        model: "",
        type: "text"
      },
      cancel: true,
      persistent: true
    }).onOk((newName) => {
      const trimmed = (newName || "").trim();
      if (!trimmed) return;
      const existingIds = moment.value?.genericdiachroniccategories?.length ? moment.value.genericdiachroniccategories.map((g) => g.id) : [];
      const createdId = createAndAssignRootGdc(
        trimmed,
        params.projectId.value,
        params.momentId.value,
        currentMomentName,
        existingIds
      );
      if (createdId) {
        $q.notify({
          type: "positive",
          message: t("diachronicViews.alignment.gdcCreatedAndAssignedNotify", {
            category: trimmed,
            moment: currentMomentName
          }),
          timeout: 2200
        });
      }
    });
  }
  function droppedGenericDiachronicCategory(categoryId) {
    if (!moment.value) return;
    const targetGdc = params.gdcMap.value[categoryId];
    if (!targetGdc || !primaryGdcNode.value) {
      assignGdcToMoment(categoryId, params.momentId.value);
      return;
    }
    if (primaryGdcNode.value.id === categoryId) return;
    const currentGdc = primaryGdcNode.value;
    const currentMomentName = moment.value.name;
    $q.dialog({
      title: t("diachronicViews.alignment.replaceGdcTitle"),
      message: t("diachronicViews.alignment.replaceGdcMessage", {
        moment: currentMomentName,
        current: currentGdc.fullName,
        next: targetGdc.fullName
      }),
      cancel: true,
      persistent: true
    }).onOk(() => {
      const existingIds = moment.value?.genericdiachroniccategories?.length ? moment.value.genericdiachroniccategories.map((g) => g.id) : [currentGdc.id];
      replaceMomentGdc(
        existingIds,
        categoryId,
        params.momentId.value,
        currentMomentName,
        targetGdc.name
      );
    });
  }
  function droppedDescriptem(descriptemId) {
    const descriptem = store.getDescriptem(descriptemId);
    if (descriptem) {
      store.addTextSelectionToMoment(descriptem.toJSON(), params.momentId.value);
      store.deleteDescriptem(descriptemId);
      istore.setModified(true);
      showContent();
    }
  }
  function droppedAnnotation(annotationId) {
    const annotation = store.getAnnotation(annotationId);
    if (annotation) {
      store.addTextSelectionToMoment(annotation.toJSON(), params.momentId.value);
      istore.setModified(true);
      showContent();
    }
  }
  function droppedSelection(selectionData) {
    try {
      const selection = JSON.parse(selectionData);
      store.addTextSelectionToMoment(selection, params.momentId.value);
      istore.setModified(true);
      showContent();
    } catch {
    }
  }
  function droppedMoment(sourceMomentId) {
    store.copyMoment(sourceMomentId, params.momentId.value);
    istore.setModified(true);
    showContent();
  }
  function droppedNewMoment(sourceMomentId, where) {
    if (sourceMomentId && sourceMomentId === params.momentId.value) {
      return;
    }
    if (!sourceMomentId) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where);
    } else {
      store.moveMoment(sourceMomentId, params.momentId.value, where);
    }
    istore.setModified(true);
    showContent();
  }
  function droppedSpecificSynchronicModel(ssmId) {
    const modelId = moment.value?.specificsynchronicmodel?.id;
    if (modelId) {
      store.copySpecificSynchronicModelToModel(ssmId, modelId);
      istore.setModified(true);
    }
  }
  function droppedColor(color) {
    history.beginTransaction("Drop moment color");
    try {
      store.updateMomentColor(params.momentId.value, color);
      history.commitTransaction();
      istore.setModified(true);
    } catch (err) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction();
      }
      throw err;
    }
  }
  function droppedSpecificSynchronicCategory(sscId) {
    const modelId = moment.value?.specificsynchronicmodel?.id;
    if (modelId) {
      store.copySpecificSynchronicCategoryToModel(sscId, modelId, true);
      istore.setModified(true);
    }
  }
  function droppedGenericSynchronicCategory(name) {
    const modelId = moment.value?.specificsynchronicmodel?.id;
    if (modelId && name) {
      const genericInfo = params.genericGraphs.value.byName[name];
      store.addSpecificSynchronicCategory(
        name,
        modelId,
        `inmodel:${modelId}`,
        null,
        genericInfo?.abstractionType ?? ""
      );
      istore.setModified(true);
    }
  }
  function droppedCreatingDescriptem(descriptemId, where) {
    const descriptem = store.getDescriptem(descriptemId);
    if (descriptem && moment.value) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where, descriptem.toJSON());
      istore.setModified(true);
      showContent();
    }
  }
  function droppedCreatingAnnotation(annotationId, where) {
    const annotation = store.getAnnotation(annotationId);
    if (annotation && moment.value) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where, annotation.toJSON());
      istore.setModified(true);
      showContent();
    }
  }
  function droppedCreatingSelection(selectionData, where) {
    try {
      const selection = JSON.parse(selectionData);
      if (moment.value) {
        store.addMoment(istore.newMomentId(), params.momentId.value, where, selection);
        istore.setModified(true);
        showContent();
      }
    } catch {
    }
  }
  const menuActions = computed(() => [
    [
      t("diachronicViews.interviews.editSynchronicModel"),
      () => editModel(moment.value?.specificsynchronicmodel?.id || ""),
      t("diachronicViews.interviews.editSynchronicModel")
    ],
    [
      t("diachronicViews.interviews.clearSynchronicModel"),
      () => clearModel(),
      t("diachronicViews.interviews.clearSynchronicModel")
    ],
    [
      t("diachronicViews.interviews.toggleTransitional"),
      () => toggleTransitional(),
      t("diachronicViews.interviews.toggleTransitional")
    ],
    [
      t("diachronicViews.interviews.deleteMoment"),
      () => deleteMoment(),
      t("diachronicViews.interviews.deleteMoment")
    ]
  ]);
  return {
    moment,
    isHighlighted,
    isEditedModel,
    primaryGdcNode,
    primaryGdcMeta,
    expand,
    momentName,
    momentColor,
    highlightToggle,
    editModel,
    onRemoveGdc,
    onSelectGdcFromMenu,
    onCreateRootGdc,
    droppedGenericDiachronicCategory,
    droppedDescriptem,
    droppedAnnotation,
    droppedSelection,
    droppedMoment,
    droppedNewMoment,
    droppedSpecificSynchronicModel,
    droppedColor,
    droppedSpecificSynchronicCategory,
    droppedGenericSynchronicCategory,
    droppedCreatingDescriptem,
    droppedCreatingAnnotation,
    droppedCreatingSelection,
    menuActions
  };
}
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewMomentContent"
  },
  __name: "InterviewMomentContent",
  props: {
    moment: {},
    isHighlighted: { type: Boolean },
    isEditedModel: { type: Boolean },
    primaryGdcNode: {},
    primaryGdcMeta: {},
    gdcRoots: {},
    gdcMap: {},
    syncGraphData: {},
    synchronicNotation: {},
    showDescriptems: { type: Boolean },
    showSynchronic: { type: Boolean },
    isCompactBox: { type: Boolean, default: false },
    transitionalStyle: { default: "short" },
    expand: { type: Boolean },
    momentName: {},
    momentColor: {},
    menuActions: {}
  },
  emits: ["update:expand", "update:momentName", "update:momentColor", "highlightToggle", "toggleSynchronic", "editModel", "removeGdc", "selectGdc", "createRootGdc", "droppedAnnotation", "droppedMoment", "droppedSelection", "droppedDescriptem", "droppedSpecificSynchronicCategory", "droppedGenericSynchronicCategory", "droppedSpecificSynchronicModel", "droppedGenericDiachronicCategory", "droppedColor"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const $q = useQuasar();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const bannerRef = ref(null);
    const isMomentMenuOpen = ref(false);
    const expandModel = computed({
      get: () => props.expand,
      set: (v) => emit("update:expand", v)
    });
    const momentNameModel = computed({
      get: () => props.momentName,
      set: (v) => emit("update:momentName", v)
    });
    const momentColorModel = computed({
      get: () => props.momentColor,
      set: (v) => emit("update:momentColor", v)
    });
    const miniDescriptemCount = computed(() => {
      if (!props.syncGraphData) return 0;
      return props.syncGraphData.nodes.reduce((sum, n) => sum + (n.descriptems?.length ?? 0), 0);
    });
    function runMenuAction(index) {
      const action = props.menuActions[index];
      isMomentMenuOpen.value = false;
      if (action) {
        action[1](props.moment);
      }
    }
    function onOpenGdcPickerFromMenu() {
      isMomentMenuOpen.value = false;
      void nextTick(() => {
        bannerRef.value?.openPicker();
      });
    }
    function openMomentNoteDialog() {
      $q.dialog({
        title: t("synchronicSvg.momentNoteDialogTitle"),
        message: t("synchronicSvg.momentNoteDialogPlaceholder"),
        prompt: {
          model: props.moment.note || "",
          type: "textarea"
        },
        cancel: true
      }).onOk((val) => {
        history.beginTransaction(`Update note on ${props.moment.name}`);
        try {
          store.updateMoment(props.moment.id, { note: val ?? "" });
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
    const __returned__ = { props, emit, $q, store, istore, history, t, bannerRef, isMomentMenuOpen, expandModel, momentNameModel, momentColorModel, miniDescriptemCount, runMenuAction, onOpenGdcPickerFromMenu, openMomentNoteDialog, CustomExpansionItem, DragElement, DropZone, JustificationRepresentation, MomentNameInput, SynchronicSvgMiniPreview, SynchronicColorPicker, DiachronicMomentBanner };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$5 = { class: "moment-title-row row items-center no-wrap" };
const _hoisted_2$5 = { class: "moment-name ellipsis" };
const _hoisted_3$4 = { class: "moment-hover-tool" };
const _hoisted_4$3 = { class: "moment-note-tooltip" };
const _hoisted_5$2 = { class: "moment-ctx-header row items-center justify-between no-wrap" };
const _hoisted_6$2 = { class: "row items-center no-wrap ellipsis" };
const _hoisted_7$1 = { class: "moment-ctx-title ellipsis" };
const _hoisted_8$1 = {
  key: 0,
  class: "moment-descriptems-section"
};
const _hoisted_9$1 = { class: "svg-mini-moment-header row items-center justify-between no-wrap" };
const _hoisted_10$1 = {
  key: 1,
  class: "svg-mini-compact-bar row items-center justify-between no-wrap"
};
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["moment-box-wrapper", {
      "is-highlighted": $props.isHighlighted,
      "has-transitional": $props.moment.isTransitional && $props.transitionalStyle === "short"
    }])
  }, [
    createVNode($setup["DiachronicMomentBanner"], {
      ref: "bannerRef",
      gdc: $props.primaryGdcNode,
      "gdc-meta": $props.primaryGdcMeta,
      "gdc-roots": $props.gdcRoots,
      "gdc-map": $props.gdcMap,
      onRemove: _cache[0] || (_cache[0] = ($event) => $setup.emit("removeGdc")),
      onSelectGdc: _cache[1] || (_cache[1] = ($event) => $setup.emit("selectGdc", $event)),
      onCreateRootGdc: _cache[2] || (_cache[2] = ($event) => $setup.emit("createRootGdc"))
    }, null, 8, ["gdc", "gdc-meta", "gdc-roots", "gdc-map"]),
    createBaseVNode("div", {
      class: normalizeClass(["moment-box", {
        transitional: $props.moment.isTransitional,
        "transitional-bar": $props.moment.isTransitional && $props.transitionalStyle === "bar",
        "is-compact-box": $props.isCompactBox
      }]),
      style: normalizeStyle({ backgroundColor: $props.moment.color || "#ffffff" })
    }, [
      createVNode($setup["DropZone"], {
        data: "header",
        types: "upmt/descriptem upmt/annotation upmt/selection upmt/color upmt/specificsynchroniccategory upmt/genericsynchroniccategory upmt/specificsynchronicmodel upmt/genericdiachroniccategory upmt/moment",
        class: "moment-header-dropzone",
        onAnnotation: _cache[20] || (_cache[20] = ($event) => $setup.emit("droppedAnnotation", $event)),
        onMoment: _cache[21] || (_cache[21] = ($event) => $setup.emit("droppedMoment", $event)),
        onSelection: _cache[22] || (_cache[22] = ($event) => $setup.emit("droppedSelection", $event)),
        onDescriptem: _cache[23] || (_cache[23] = ($event) => $setup.emit("droppedDescriptem", $event)),
        onSpecificsynchroniccategory: _cache[24] || (_cache[24] = ($event) => $setup.emit("droppedSpecificSynchronicCategory", $event)),
        onGenericsynchroniccategory: _cache[25] || (_cache[25] = ($event) => $setup.emit("droppedGenericSynchronicCategory", $event)),
        onSpecificsynchronicmodel: _cache[26] || (_cache[26] = ($event) => $setup.emit("droppedSpecificSynchronicModel", $event)),
        onGenericdiachroniccategory: _cache[27] || (_cache[27] = ($event) => $setup.emit("droppedGenericDiachronicCategory", $event)),
        onColor: _cache[28] || (_cache[28] = ($event) => $setup.emit("droppedColor", $event))
      }, {
        default: withCtx(() => [
          createVNode($setup["CustomExpansionItem"], {
            modelValue: $setup.expandModel,
            "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => $setup.expandModel = $event),
            class: "moment-expansion-body",
            dense: "",
            "dense-toggle": "",
            duration: 0,
            "expand-icon-toggle": "",
            "switch-toggle-side": "",
            "header-class": "moment-expansion-header q-pa-none",
            "expand-icon-class": "moment-expand-icon",
            title: $props.moment.note
          }, {
            header: withCtx(() => [
              createBaseVNode("div", _hoisted_1$5, [
                createVNode($setup["DragElement"], {
                  type: "moment",
                  data: $props.moment.id,
                  class: "row items-center no-wrap col min-w-0"
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      size: "xs",
                      name: "mdi-alpha-d-box-outline",
                      class: "moment-d-icon q-mr-xs",
                      onClick: _cache[3] || (_cache[3] = withModifiers(($event) => $setup.emit("highlightToggle"), ["stop"]))
                    }),
                    createBaseVNode("span", _hoisted_2$5, [
                      createTextVNode(toDisplayString($setup.momentNameModel) + " ", 1),
                      createVNode(QPopupEdit, {
                        modelValue: $setup.momentNameModel,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.momentNameModel = $event),
                        "auto-save": ""
                      }, {
                        default: withCtx((scope) => [
                          createVNode($setup["MomentNameInput"], {
                            moment: $props.moment,
                            onChange: scope.cancel
                          }, null, 8, ["moment", "onChange"])
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  _: 1
                }, 8, ["data"]),
                createBaseVNode("div", {
                  class: normalizeClass(["moment-right-tools row items-center no-wrap", { "is-menu-open": $setup.isMomentMenuOpen }])
                }, [
                  createBaseVNode("span", _hoisted_3$4, [
                    createVNode($setup["SynchronicColorPicker"], {
                      modelValue: $setup.momentColorModel,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.momentColorModel = $event),
                      mode: "button"
                    }, null, 8, ["modelValue"])
                  ]),
                  createVNode(QBtn, {
                    size: "xs",
                    flat: "",
                    round: "",
                    dense: "",
                    icon: $props.moment.note ? "mdi-chat" : "mdi-chat-outline",
                    class: normalizeClass(["moment-note-btn", { "is-empty": !$props.moment.note }]),
                    title: $setup.t("synchronicSvg.actionNote"),
                    onClick: withModifiers($setup.openMomentNoteDialog, ["stop"])
                  }, {
                    default: withCtx(() => [
                      $props.moment.note ? (openBlock(), createBlock(QTooltip, {
                        key: 0,
                        class: "bg-blue-grey-2 text-black"
                      }, {
                        default: withCtx(() => [
                          createBaseVNode("pre", _hoisted_4$3, toDisplayString($props.moment.note), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["icon", "class", "title"]),
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    round: "",
                    size: "xs",
                    icon: "mdi-dots-vertical",
                    class: "moment-hover-tool moment-menu-trigger",
                    onClick: _cache[13] || (_cache[13] = withModifiers(() => {
                    }, ["stop"]))
                  }, {
                    default: withCtx(() => [
                      createVNode(QMenu, {
                        modelValue: $setup.isMomentMenuOpen,
                        "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.isMomentMenuOpen = $event),
                        anchor: "bottom right",
                        self: "top right",
                        class: "moment-ctx-qmenu"
                      }, {
                        default: withCtx(() => [
                          createBaseVNode("div", {
                            class: "moment-ctx-menu",
                            onClick: _cache[11] || (_cache[11] = withModifiers(() => {
                            }, ["stop"]))
                          }, [
                            createBaseVNode("div", _hoisted_5$2, [
                              createBaseVNode("div", _hoisted_6$2, [
                                createVNode(QIcon, {
                                  name: "mdi-alpha-d-box-outline",
                                  size: "15px",
                                  class: "q-mr-xs text-primary"
                                }),
                                createBaseVNode("span", _hoisted_7$1, toDisplayString($setup.momentNameModel), 1)
                              ]),
                              createVNode(QBtn, {
                                flat: "",
                                dense: "",
                                round: "",
                                size: "xs",
                                icon: "mdi-close",
                                onClick: _cache[6] || (_cache[6] = ($event) => $setup.isMomentMenuOpen = false)
                              })
                            ]),
                            createVNode(QList, {
                              dense: "",
                              class: "moment-ctx-list"
                            }, {
                              default: withCtx(() => [
                                $props.menuActions[0] ? (openBlock(), createBlock(QItem, {
                                  key: 0,
                                  clickable: "",
                                  onClick: _cache[7] || (_cache[7] = ($event) => $setup.runMenuAction(0))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      avatar: "",
                                      class: "moment-ctx-avatar"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QIcon, {
                                          name: "mdi-graph-outline",
                                          size: "16px",
                                          color: "primary"
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString($props.menuActions[0][0]), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true),
                                $props.menuActions[1] ? (openBlock(), createBlock(QItem, {
                                  key: 1,
                                  clickable: "",
                                  onClick: _cache[8] || (_cache[8] = ($event) => $setup.runMenuAction(1))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      avatar: "",
                                      class: "moment-ctx-avatar"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QIcon, {
                                          name: "mdi-eraser",
                                          size: "16px"
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString($props.menuActions[1][0]), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true),
                                $props.menuActions[2] ? (openBlock(), createBlock(QItem, {
                                  key: 2,
                                  clickable: "",
                                  onClick: _cache[9] || (_cache[9] = ($event) => $setup.runMenuAction(2))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      avatar: "",
                                      class: "moment-ctx-avatar"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QIcon, {
                                          name: "mdi-transition",
                                          size: "16px"
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString($props.menuActions[2][0]), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true),
                                createVNode(QItem, {
                                  clickable: "",
                                  onClick: $setup.onOpenGdcPickerFromMenu
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      avatar: "",
                                      class: "moment-ctx-avatar"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(QIcon, {
                                          name: "mdi-alpha-d-box",
                                          size: "16px",
                                          color: "primary"
                                        })
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(QItemSection, null, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.assignGdcMenuTitle")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                $props.menuActions[3] ? (openBlock(), createBlock(QSeparator, {
                                  key: 3,
                                  class: "q-my-xs"
                                })) : createCommentVNode("", true),
                                $props.menuActions[3] ? (openBlock(), createBlock(QItem, {
                                  key: 4,
                                  clickable: "",
                                  class: "text-negative",
                                  onClick: _cache[10] || (_cache[10] = ($event) => $setup.runMenuAction(3))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(QItemSection, {
                                      avatar: "",
                                      class: "moment-ctx-avatar"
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
                                        createTextVNode(toDisplayString($props.menuActions[3][0]), 1)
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
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ], 2)
              ])
            ]),
            default: withCtx(() => [
              $props.showDescriptems ? (openBlock(), createElementBlock("div", _hoisted_8$1, [
                createVNode($setup["JustificationRepresentation"], {
                  "justification-id": $props.moment.justification?.id ?? ""
                }, null, 8, ["justification-id"])
              ])) : createCommentVNode("", true),
              $props.syncGraphData && $props.syncGraphData.nodes.length > 0 ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["svg-mini-moment-host", { "is-edited": $props.isEditedModel }])
              }, [
                $props.showSynchronic ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "svg-mini-moment-card",
                  onClick: _cache[16] || (_cache[16] = withModifiers(($event) => $setup.emit("editModel", $props.moment.specificsynchronicmodel?.id || ""), ["stop"]))
                }, [
                  createBaseVNode("div", _hoisted_9$1, [
                    createBaseVNode("span", {
                      class: "svg-mini-moment-toggle ellipsis",
                      onClick: _cache[14] || (_cache[14] = withModifiers(($event) => $setup.emit("toggleSynchronic", false), ["stop"]))
                    }, [
                      createTextVNode(" ▾ Sync. (" + toDisplayString($props.syncGraphData.nodes.length) + " cat.", 1),
                      $setup.miniDescriptemCount > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createTextVNode(" · " + toDisplayString($setup.miniDescriptemCount) + " desc.", 1)
                      ], 64)) : createCommentVNode("", true),
                      _cache[29] || (_cache[29] = createTextVNode(") ", -1))
                    ]),
                    $props.moment.specificsynchronicmodel?.id ? (openBlock(), createBlock($setup["DragElement"], {
                      key: 0,
                      type: "specificsynchronicmodel",
                      data: $props.moment.specificsynchronicmodel.id
                    }, {
                      default: withCtx(() => [
                        createVNode(QBtn, {
                          flat: "",
                          dense: "",
                          size: "xs",
                          icon: "mdi-graph-outline",
                          class: "svg-mini-edit-btn",
                          onClick: _cache[15] || (_cache[15] = withModifiers(($event) => $setup.emit("editModel", $props.moment.specificsynchronicmodel?.id || ""), ["stop"]))
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])) : createCommentVNode("", true)
                  ]),
                  createVNode($setup["SynchronicSvgMiniPreview"], {
                    data: $props.syncGraphData,
                    notation: $props.synchronicNotation ?? "uml",
                    "max-height": 96
                  }, null, 8, ["data", "notation"])
                ])) : (openBlock(), createElementBlock("div", _hoisted_10$1, [
                  createBaseVNode("span", {
                    class: "svg-mini-moment-toggle ellipsis",
                    onClick: _cache[17] || (_cache[17] = withModifiers(($event) => $setup.emit("toggleSynchronic", true), ["stop"]))
                  }, [
                    createTextVNode(" ▸ Sync. (" + toDisplayString($props.syncGraphData.nodes.length) + " cat.", 1),
                    $setup.miniDescriptemCount > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(" · " + toDisplayString($setup.miniDescriptemCount) + " desc.", 1)
                    ], 64)) : createCommentVNode("", true),
                    _cache[30] || (_cache[30] = createTextVNode(") + ", -1))
                  ]),
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    size: "xs",
                    icon: "mdi-graph-outline",
                    class: "svg-mini-edit-btn",
                    onClick: _cache[18] || (_cache[18] = withModifiers(($event) => $setup.emit("editModel", $props.moment.specificsynchronicmodel?.id || ""), ["stop"]))
                  })
                ]))
              ], 2)) : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }),
      renderSlot(_ctx.$slots, "inside", {}, void 0, true)
    ], 6)
  ], 2);
}
const InterviewMomentContent = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__scopeId", "data-v-c7d6af0f"], ["__file", "InterviewMomentContent.vue"]]);
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewMomentCard"
  },
  __name: "InterviewMomentCard",
  props: {
    projectId: {},
    momentId: {},
    genericGraphs: {},
    gdcMap: {},
    gdcRoots: {},
    syncGraphsByModel: {},
    synchronicNotation: { default: "uml" },
    showDescriptems: { type: Boolean },
    showSynchronic: { type: Boolean }
  },
  emits: ["toggleSynchronic"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const {
      moment,
      isHighlighted,
      isEditedModel,
      primaryGdcNode,
      primaryGdcMeta,
      expand,
      momentName,
      momentColor,
      highlightToggle,
      editModel,
      onRemoveGdc,
      onSelectGdcFromMenu,
      onCreateRootGdc,
      droppedGenericDiachronicCategory,
      droppedDescriptem,
      droppedAnnotation,
      droppedSelection,
      droppedMoment,
      droppedNewMoment,
      droppedSpecificSynchronicModel,
      droppedColor,
      droppedSpecificSynchronicCategory,
      droppedGenericSynchronicCategory,
      droppedCreatingDescriptem,
      droppedCreatingAnnotation,
      droppedCreatingSelection,
      menuActions
    } = useInterviewMomentActions({
      projectId: toRef(props, "projectId"),
      momentId: toRef(props, "momentId"),
      genericGraphs: toRef(props, "genericGraphs"),
      gdcMap: toRef(props, "gdcMap")
    });
    const syncGraphData = computed(() => {
      const modelId = moment.value?.specificsynchronicmodel?.id;
      if (!modelId || !props.syncGraphsByModel) return null;
      return props.syncGraphsByModel[modelId] ?? null;
    });
    const __returned__ = { props, emit, t, moment, isHighlighted, isEditedModel, primaryGdcNode, primaryGdcMeta, expand, momentName, momentColor, highlightToggle, editModel, onRemoveGdc, onSelectGdcFromMenu, onCreateRootGdc, droppedGenericDiachronicCategory, droppedDescriptem, droppedAnnotation, droppedSelection, droppedMoment, droppedNewMoment, droppedSpecificSynchronicModel, droppedColor, droppedSpecificSynchronicCategory, droppedGenericSynchronicCategory, droppedCreatingDescriptem, droppedCreatingAnnotation, droppedCreatingSelection, menuActions, syncGraphData, DropZone, InterviewMomentContent };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$4 = ["data-moment"];
const _hoisted_2$4 = ["data-moment"];
const _hoisted_3$3 = {
  key: 0,
  class: "moment-children-row"
};
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_InterviewMomentCard = resolveComponent("InterviewMomentCard", true);
  return openBlock(), createElementBlock("div", {
    class: normalizeClass([
      "interview-moment-container",
      `moment-${$props.momentId}`,
      { "is-highlighted": $setup.isHighlighted }
    ]),
    "data-moment": $props.momentId
  }, [
    createVNode($setup["DropZone"], {
      data: "before",
      class: "moment-edge-dropzone",
      types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
      onMoment: $setup.droppedNewMoment,
      onAnnotation: $setup.droppedCreatingAnnotation,
      onSelection: $setup.droppedCreatingSelection,
      onDescriptem: $setup.droppedCreatingDescriptem
    }, {
      default: withCtx(() => [
        createVNode(QBtn, {
          flat: "",
          dense: "",
          size: "xs",
          class: "new-moment-button",
          icon: "mdi-plus",
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.droppedCreatingSelection("{}", "before"))
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.createMomentHere")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["onMoment", "onAnnotation", "onSelection", "onDescriptem"]),
    $setup.moment ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: "moment-card-column",
      "data-moment": $setup.moment.id
    }, [
      createVNode($setup["InterviewMomentContent"], {
        expand: $setup.expand,
        "onUpdate:expand": _cache[2] || (_cache[2] = ($event) => $setup.expand = $event),
        "moment-name": $setup.momentName,
        "onUpdate:momentName": _cache[3] || (_cache[3] = ($event) => $setup.momentName = $event),
        "moment-color": $setup.momentColor,
        "onUpdate:momentColor": _cache[4] || (_cache[4] = ($event) => $setup.momentColor = $event),
        moment: $setup.moment,
        "is-highlighted": $setup.isHighlighted,
        "is-edited-model": $setup.isEditedModel,
        "primary-gdc-node": $setup.primaryGdcNode,
        "primary-gdc-meta": $setup.primaryGdcMeta,
        "gdc-roots": $props.gdcRoots,
        "gdc-map": $props.gdcMap,
        "sync-graph-data": $setup.syncGraphData,
        "synchronic-notation": $props.synchronicNotation,
        "show-descriptems": $props.showDescriptems,
        "show-synchronic": $props.showSynchronic,
        "is-compact-box": !$props.showSynchronic && !$setup.moment.children.length,
        "transitional-style": "short",
        "menu-actions": $setup.menuActions,
        onHighlightToggle: $setup.highlightToggle,
        onToggleSynchronic: _cache[5] || (_cache[5] = ($event) => $setup.emit("toggleSynchronic", $event)),
        onEditModel: $setup.editModel,
        onRemoveGdc: $setup.onRemoveGdc,
        onSelectGdc: $setup.onSelectGdcFromMenu,
        onCreateRootGdc: $setup.onCreateRootGdc,
        onDroppedAnnotation: $setup.droppedAnnotation,
        onDroppedMoment: $setup.droppedMoment,
        onDroppedSelection: $setup.droppedSelection,
        onDroppedDescriptem: $setup.droppedDescriptem,
        onDroppedSpecificSynchronicCategory: $setup.droppedSpecificSynchronicCategory,
        onDroppedGenericSynchronicCategory: $setup.droppedGenericSynchronicCategory,
        onDroppedSpecificSynchronicModel: $setup.droppedSpecificSynchronicModel,
        onDroppedGenericDiachronicCategory: $setup.droppedGenericDiachronicCategory,
        onDroppedColor: $setup.droppedColor
      }, {
        inside: withCtx(() => [
          $setup.moment.children.length ? (openBlock(), createElementBlock("div", _hoisted_3$3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.moment.children, (child) => {
              return openBlock(), createBlock(_component_InterviewMomentCard, {
                key: child.id,
                "project-id": $props.projectId,
                "moment-id": child.id,
                "generic-graphs": $props.genericGraphs,
                "gdc-map": $props.gdcMap,
                "gdc-roots": $props.gdcRoots,
                "sync-graphs-by-model": $props.syncGraphsByModel,
                "synchronic-notation": $props.synchronicNotation,
                "show-descriptems": $props.showDescriptems,
                "show-synchronic": $props.showSynchronic,
                onToggleSynchronic: _cache[1] || (_cache[1] = ($event) => $setup.emit("toggleSynchronic", $event))
              }, null, 8, ["project-id", "moment-id", "generic-graphs", "gdc-map", "gdc-roots", "sync-graphs-by-model", "synchronic-notation", "show-descriptems", "show-synchronic"]);
            }), 128))
          ])) : createCommentVNode("", true),
          !$setup.moment.children.length ? (openBlock(), createBlock($setup["DropZone"], {
            key: 1,
            data: `in:${$props.momentId}`,
            class: "moment-inside-dropzone",
            types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
            onMoment: $setup.droppedNewMoment,
            onAnnotation: $setup.droppedCreatingAnnotation,
            onSelection: $setup.droppedCreatingSelection,
            onDescriptem: $setup.droppedCreatingDescriptem
          }, null, 8, ["data", "onMoment", "onAnnotation", "onSelection", "onDescriptem"])) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["expand", "moment-name", "moment-color", "moment", "is-highlighted", "is-edited-model", "primary-gdc-node", "primary-gdc-meta", "gdc-roots", "gdc-map", "sync-graph-data", "synchronic-notation", "show-descriptems", "show-synchronic", "is-compact-box", "menu-actions", "onHighlightToggle", "onEditModel", "onRemoveGdc", "onSelectGdc", "onCreateRootGdc", "onDroppedAnnotation", "onDroppedMoment", "onDroppedSelection", "onDroppedDescriptem", "onDroppedSpecificSynchronicCategory", "onDroppedGenericSynchronicCategory", "onDroppedSpecificSynchronicModel", "onDroppedGenericDiachronicCategory", "onDroppedColor"])
    ], 8, _hoisted_2$4)) : createCommentVNode("", true),
    createVNode($setup["DropZone"], {
      data: "after",
      class: "moment-edge-dropzone",
      types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
      onMoment: $setup.droppedNewMoment,
      onAnnotation: $setup.droppedCreatingAnnotation,
      onSelection: $setup.droppedCreatingSelection,
      onDescriptem: $setup.droppedCreatingDescriptem
    }, {
      default: withCtx(() => [
        createVNode(QBtn, {
          flat: "",
          dense: "",
          size: "xs",
          class: "new-moment-button",
          icon: "mdi-plus",
          onClick: _cache[6] || (_cache[6] = ($event) => $setup.droppedCreatingSelection("{}", "after"))
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.createMomentHere")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["onMoment", "onAnnotation", "onSelection", "onDescriptem"])
  ], 10, _hoisted_1$4);
}
const InterviewMomentCard = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__scopeId", "data-v-4e8cfe24"], ["__file", "InterviewMomentCard.vue"]]);
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewMomentStackedNode"
  },
  __name: "InterviewMomentStackedNode",
  props: {
    projectId: {},
    momentId: {},
    genericGraphs: {},
    gdcMap: {},
    gdcRoots: {},
    syncGraphsByModel: {},
    synchronicNotation: { default: "uml" },
    showDescriptems: { type: Boolean },
    showSynchronic: { type: Boolean }
  },
  emits: ["toggleSynchronic"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const {
      moment,
      isHighlighted,
      isEditedModel,
      primaryGdcNode,
      primaryGdcMeta,
      expand,
      momentName,
      momentColor,
      highlightToggle,
      editModel,
      onRemoveGdc,
      onSelectGdcFromMenu,
      onCreateRootGdc,
      droppedGenericDiachronicCategory,
      droppedDescriptem,
      droppedAnnotation,
      droppedSelection,
      droppedMoment,
      droppedNewMoment,
      droppedSpecificSynchronicModel,
      droppedColor,
      droppedSpecificSynchronicCategory,
      droppedGenericSynchronicCategory,
      droppedCreatingDescriptem,
      droppedCreatingAnnotation,
      droppedCreatingSelection,
      menuActions
    } = useInterviewMomentActions({
      projectId: toRef(props, "projectId"),
      momentId: toRef(props, "momentId"),
      genericGraphs: toRef(props, "genericGraphs"),
      gdcMap: toRef(props, "gdcMap")
    });
    const syncGraphData = computed(() => {
      const modelId = moment.value?.specificsynchronicmodel?.id;
      if (!modelId || !props.syncGraphsByModel) return null;
      return props.syncGraphsByModel[modelId] ?? null;
    });
    const __returned__ = { props, emit, t, moment, isHighlighted, isEditedModel, primaryGdcNode, primaryGdcMeta, expand, momentName, momentColor, highlightToggle, editModel, onRemoveGdc, onSelectGdcFromMenu, onCreateRootGdc, droppedGenericDiachronicCategory, droppedDescriptem, droppedAnnotation, droppedSelection, droppedMoment, droppedNewMoment, droppedSpecificSynchronicModel, droppedColor, droppedSpecificSynchronicCategory, droppedGenericSynchronicCategory, droppedCreatingDescriptem, droppedCreatingAnnotation, droppedCreatingSelection, menuActions, syncGraphData, DropZone, InterviewMomentContent };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$3 = ["data-moment"];
const _hoisted_2$3 = ["data-moment"];
const _hoisted_3$2 = { class: "stacked-moment-self" };
const _hoisted_4$2 = {
  key: 0,
  class: "stacked-children-row"
};
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_InterviewMomentStackedNode = resolveComponent("InterviewMomentStackedNode", true);
  return openBlock(), createElementBlock("div", {
    class: normalizeClass([
      "stacked-moment-container",
      `moment-${$props.momentId}`,
      { "is-highlighted": $setup.isHighlighted }
    ]),
    "data-moment": $props.momentId
  }, [
    createVNode($setup["DropZone"], {
      data: "before",
      class: "stacked-edge-dropzone",
      types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
      onMoment: $setup.droppedNewMoment,
      onAnnotation: $setup.droppedCreatingAnnotation,
      onSelection: $setup.droppedCreatingSelection,
      onDescriptem: $setup.droppedCreatingDescriptem
    }, {
      default: withCtx(() => [
        createVNode(QBtn, {
          flat: "",
          dense: "",
          size: "xs",
          class: "new-moment-button",
          icon: "mdi-plus",
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.droppedCreatingSelection("{}", "before"))
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.createMomentHere")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["onMoment", "onAnnotation", "onSelection", "onDescriptem"]),
    $setup.moment ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: "stacked-moment-column",
      "data-moment": $setup.moment.id
    }, [
      createBaseVNode("div", _hoisted_3$2, [
        createVNode($setup["InterviewMomentContent"], {
          expand: $setup.expand,
          "onUpdate:expand": _cache[1] || (_cache[1] = ($event) => $setup.expand = $event),
          "moment-name": $setup.momentName,
          "onUpdate:momentName": _cache[2] || (_cache[2] = ($event) => $setup.momentName = $event),
          "moment-color": $setup.momentColor,
          "onUpdate:momentColor": _cache[3] || (_cache[3] = ($event) => $setup.momentColor = $event),
          moment: $setup.moment,
          "is-highlighted": $setup.isHighlighted,
          "is-edited-model": $setup.isEditedModel,
          "primary-gdc-node": $setup.primaryGdcNode,
          "primary-gdc-meta": $setup.primaryGdcMeta,
          "gdc-roots": $props.gdcRoots,
          "gdc-map": $props.gdcMap,
          "sync-graph-data": $setup.syncGraphData,
          "synchronic-notation": $props.synchronicNotation,
          "show-descriptems": $props.showDescriptems,
          "show-synchronic": $props.showSynchronic,
          "is-compact-box": !$props.showSynchronic,
          "transitional-style": "bar",
          "menu-actions": $setup.menuActions,
          onHighlightToggle: $setup.highlightToggle,
          onToggleSynchronic: _cache[4] || (_cache[4] = ($event) => $setup.emit("toggleSynchronic", $event)),
          onEditModel: $setup.editModel,
          onRemoveGdc: $setup.onRemoveGdc,
          onSelectGdc: $setup.onSelectGdcFromMenu,
          onCreateRootGdc: $setup.onCreateRootGdc,
          onDroppedAnnotation: $setup.droppedAnnotation,
          onDroppedMoment: $setup.droppedMoment,
          onDroppedSelection: $setup.droppedSelection,
          onDroppedDescriptem: $setup.droppedDescriptem,
          onDroppedSpecificSynchronicCategory: $setup.droppedSpecificSynchronicCategory,
          onDroppedGenericSynchronicCategory: $setup.droppedGenericSynchronicCategory,
          onDroppedSpecificSynchronicModel: $setup.droppedSpecificSynchronicModel,
          onDroppedGenericDiachronicCategory: $setup.droppedGenericDiachronicCategory,
          onDroppedColor: $setup.droppedColor
        }, null, 8, ["expand", "moment-name", "moment-color", "moment", "is-highlighted", "is-edited-model", "primary-gdc-node", "primary-gdc-meta", "gdc-roots", "gdc-map", "sync-graph-data", "synchronic-notation", "show-descriptems", "show-synchronic", "is-compact-box", "menu-actions", "onHighlightToggle", "onEditModel", "onRemoveGdc", "onSelectGdc", "onCreateRootGdc", "onDroppedAnnotation", "onDroppedMoment", "onDroppedSelection", "onDroppedDescriptem", "onDroppedSpecificSynchronicCategory", "onDroppedGenericSynchronicCategory", "onDroppedSpecificSynchronicModel", "onDroppedGenericDiachronicCategory", "onDroppedColor"])
      ]),
      $setup.moment.children.length ? (openBlock(), createElementBlock("div", _hoisted_4$2, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.moment.children, (child) => {
          return openBlock(), createBlock(_component_InterviewMomentStackedNode, {
            key: child.id,
            "project-id": $props.projectId,
            "moment-id": child.id,
            "generic-graphs": $props.genericGraphs,
            "gdc-map": $props.gdcMap,
            "gdc-roots": $props.gdcRoots,
            "sync-graphs-by-model": $props.syncGraphsByModel,
            "synchronic-notation": $props.synchronicNotation,
            "show-descriptems": $props.showDescriptems,
            "show-synchronic": $props.showSynchronic,
            onToggleSynchronic: _cache[5] || (_cache[5] = ($event) => $setup.emit("toggleSynchronic", $event))
          }, null, 8, ["project-id", "moment-id", "generic-graphs", "gdc-map", "gdc-roots", "sync-graphs-by-model", "synchronic-notation", "show-descriptems", "show-synchronic"]);
        }), 128))
      ])) : createCommentVNode("", true),
      !$setup.moment.children.length ? (openBlock(), createBlock($setup["DropZone"], {
        key: 1,
        data: `in:${$props.momentId}`,
        class: "stacked-inside-dropzone",
        types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
        onMoment: $setup.droppedNewMoment,
        onAnnotation: $setup.droppedCreatingAnnotation,
        onSelection: $setup.droppedCreatingSelection,
        onDescriptem: $setup.droppedCreatingDescriptem
      }, null, 8, ["data", "onMoment", "onAnnotation", "onSelection", "onDescriptem"])) : createCommentVNode("", true)
    ], 8, _hoisted_2$3)) : createCommentVNode("", true),
    createVNode($setup["DropZone"], {
      data: "after",
      class: "stacked-edge-dropzone",
      types: "upmt/moment upmt/selection upmt/descriptem upmt/annotation",
      onMoment: $setup.droppedNewMoment,
      onAnnotation: $setup.droppedCreatingAnnotation,
      onSelection: $setup.droppedCreatingSelection,
      onDescriptem: $setup.droppedCreatingDescriptem
    }, {
      default: withCtx(() => [
        createVNode(QBtn, {
          flat: "",
          dense: "",
          size: "xs",
          class: "new-moment-button",
          icon: "mdi-plus",
          onClick: _cache[6] || (_cache[6] = ($event) => $setup.droppedCreatingSelection("{}", "after"))
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.createMomentHere")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["onMoment", "onAnnotation", "onSelection", "onDescriptem"])
  ], 10, _hoisted_1$3);
}
const InterviewMomentStackedNode = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-7a46f53e"], ["__file", "InterviewMomentStackedNode.vue"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewAnalysisCanvas"
  },
  __name: "InterviewAnalysisCanvas",
  props: {
    projectId: {},
    analysisId: {},
    genericGraphs: {},
    showDescriptems: { type: Boolean },
    showSynchronic: { type: Boolean },
    layoutMode: { default: "stacked" },
    synchronicNotation: { default: "uml" }
  },
  emits: ["toggleSynchronic"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const store = useProjectStore();
    const analysis = computed(() => store.getAnalysis(props.analysisId));
    const gdcTreeData = computed(
      () => buildGdcTree(collectProjectGdcRecords(store, props.projectId))
    );
    const syncGraphsByModel = computed(() => {
      const currentInterviewId = analysis.value?.interviewId;
      const allSscs = store.getSpecificSynchronicCategoriesByProject(props.projectId);
      const categoriesById = Object.fromEntries(allSscs.map((c) => [c.id, c]));
      const models = store.getSpecificSynchronicModels(props.projectId);
      const result = {};
      for (const model of models) {
        if (!model.categories?.length) continue;
        if (currentInterviewId && model.moment && model.moment.interviewId !== currentInterviewId) {
          continue;
        }
        result[model.id] = buildGraphFromSpecificModel(model, {
          title: model.moment?.name || model.name || model.id,
          genericGraphs: props.genericGraphs,
          categoriesById
        });
      }
      return result;
    });
    const __returned__ = { props, emit, store, analysis, gdcTreeData, syncGraphsByModel, InterviewMomentCard, InterviewMomentStackedNode };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["data-moment", "data-layout-mode"];
const _hoisted_2$2 = { class: "analysis-root-row" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.analysis ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "interview-analysis-canvas",
    "data-moment": $props.analysisId,
    "data-layout-mode": $props.layoutMode
  }, [
    createBaseVNode("div", _hoisted_2$2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.analysis.rootMoment.children, (m) => {
        return openBlock(), createBlock(resolveDynamicComponent($props.layoutMode === "stacked" ? $setup.InterviewMomentStackedNode : $setup.InterviewMomentCard), {
          key: `${$props.layoutMode}-${m.id}`,
          "project-id": $props.projectId,
          "moment-id": m.id,
          "generic-graphs": $props.genericGraphs,
          "gdc-map": $setup.gdcTreeData.map,
          "gdc-roots": $setup.gdcTreeData.roots,
          "sync-graphs-by-model": $setup.syncGraphsByModel,
          "synchronic-notation": $props.synchronicNotation ?? "uml",
          "show-descriptems": $props.showDescriptems,
          "show-synchronic": $props.showSynchronic,
          onToggleSynchronic: _cache[0] || (_cache[0] = ($event) => $setup.emit("toggleSynchronic", $event))
        }, null, 40, ["project-id", "moment-id", "generic-graphs", "gdc-map", "gdc-roots", "sync-graphs-by-model", "synchronic-notation", "show-descriptems", "show-synchronic"]);
      }), 128))
    ])
  ], 8, _hoisted_1$2)) : createCommentVNode("", true);
}
const InterviewAnalysisCanvas = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-e7fa5498"], ["__file", "InterviewAnalysisCanvas.vue"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewTranscriptPanel"
  },
  __name: "InterviewTranscriptPanel",
  props: {
    interviewId: {}
  },
  emits: ["focusSynchronicCategory"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const scrollBodyRef = ref(null);
    const contextMenuRef = ref(null);
    const contextMenuVisible = ref(false);
    const contextMenuPos = reactive({ x: 0, y: 0 });
    const selectionColor = ref("");
    const activeAnnotations = ref([]);
    const activeDescriptems = ref([]);
    const currentSelection = ref(null);
    const menuDescriptems = ref([]);
    const menuAnnotations = ref([]);
    const menuSelectionShorttext = ref("");
    const menuSelectionData = ref("{}");
    const { highlightedDescriptemId } = storeToRefs(istore);
    const interview = computed(() => store.getInterview(props.interviewId));
    const interviewDescriptems = computed(
      () => store.getDescriptemsByInterview(props.interviewId).slice().sort((a, b) => a.startIndex - b.startIndex)
    );
    function annotation2class(a) {
      const mapping = {
        "#7084b0": "2",
        "#7bcf7b": "4",
        "#ff9797": "1",
        "#ffdc97": "3"
      };
      return `category${mapping[a.color] ?? "9"}`;
    }
    const annotations = computed(() => {
      const interviewAnnotations = store.getInterviewAnnotations(props.interviewId).map((a) => ({
        interviewId: a.interviewId,
        id: a.id,
        start: a.startIndex,
        length: a.endIndex - a.startIndex,
        color: a.color,
        class: annotation2class(a)
      }));
      const descriptemSpans = interviewDescriptems.value.map((d) => ({
        interviewId: d.interviewId,
        id: d.id,
        start: d.startIndex,
        length: d.endIndex - d.startIndex,
        color: null,
        class: "descriptem"
      }));
      return [...interviewAnnotations, ...descriptemSpans];
    });
    const selectionShorttext = computed(() => {
      if (!currentSelection.value) return "";
      const text = (interview.value?.text ?? "").slice(
        currentSelection.value.startIndex,
        currentSelection.value.endIndex
      );
      return ellipsize(text);
    });
    const currentSelectionDataAsString = computed(
      () => currentSelection.value ? JSON.stringify(currentSelection.value) : "{}"
    );
    function getSpanClasses(span) {
      const classes = span.annotations.map((a) => a.class);
      const descriptemCount = classes.filter((c) => c === "descriptem").length;
      if (descriptemCount >= 2) {
        classes.push("descriptems");
        classes.push(`descriptems${descriptemCount}`);
      }
      return [...new Set(classes)].join(" ");
    }
    function updateActiveItems(spanAnnotations) {
      activeDescriptems.value = spanAnnotations.filter((a) => a.class === "descriptem").map((a) => store.getDescriptem(a.id)).filter((d) => d !== null);
      activeAnnotations.value = spanAnnotations.filter((a) => a.class !== "descriptem").map((a) => store.getAnnotation(a.id)).filter((a) => a !== null);
    }
    const spanEvents = {
      mouseover: (_event, spanAnnotations) => {
        updateActiveItems(spanAnnotations);
      },
      contextmenu: (_event, spanAnnotations) => {
        updateActiveItems(spanAnnotations);
      }
    };
    function onOpenContextMenu(event) {
      const hasContent = activeDescriptems.value.length > 0 || activeAnnotations.value.length > 0 || selectionShorttext.value.length > 0;
      if (!hasContent) {
        contextMenuVisible.value = false;
        return;
      }
      menuDescriptems.value = [...activeDescriptems.value];
      menuAnnotations.value = [...activeAnnotations.value];
      menuSelectionShorttext.value = selectionShorttext.value;
      menuSelectionData.value = currentSelectionDataAsString.value;
      const menuW = 330;
      const menuH = 260;
      contextMenuPos.x = Math.max(8, Math.min(window.innerWidth - menuW - 8, event.clientX));
      contextMenuPos.y = Math.max(8, Math.min(window.innerHeight - menuH - 8, event.clientY));
      contextMenuVisible.value = true;
    }
    function closeContextMenu() {
      contextMenuVisible.value = false;
    }
    function onDocumentMouseDown(event) {
      if (!contextMenuVisible.value) return;
      const menuEl = contextMenuRef.value;
      if (menuEl && menuEl.contains(event.target)) return;
      closeContextMenu();
    }
    function onDocumentKeyDown(event) {
      if (event.key === "Escape" && contextMenuVisible.value) {
        closeContextMenu();
      }
    }
    function textSelection(data) {
      if (!interview.value) return;
      currentSelection.value = {
        startIndex: data.begin,
        endIndex: data.end,
        interviewId: props.interviewId,
        text: interview.value.fragment(data.begin, data.end)
      };
      if (selectionColor.value) {
        history.beginTransaction("Add transcript annotation");
        try {
          store.addAnnotation(currentSelection.value, selectionColor.value);
          history.commitTransaction();
          istore.setModified(true);
        } catch (err) {
          if (history.isTransactionOpen) history.rollbackTransaction();
          throw err;
        }
      }
    }
    function onDragStart(event) {
      if (event.dataTransfer) {
        event.dataTransfer.setData("upmt/selection", currentSelectionDataAsString.value);
      }
    }
    function annotationDelete(identifier) {
      history.beginTransaction("Delete transcript annotation");
      try {
        store.deleteAnnotation(identifier);
        history.commitTransaction();
        menuAnnotations.value = menuAnnotations.value.filter((a) => a.id !== identifier);
        istore.setModified(true);
      } catch (err) {
        if (history.isTransactionOpen) history.rollbackTransaction();
        throw err;
      }
    }
    function onClickActiveDescriptem(descriptemId) {
      const fullDesc = store.getDescriptem(descriptemId);
      const parentId = fullDesc?.justification?.parentId;
      if (!parentId) return;
      const parent = store.getJustificationParent(parentId);
      if (!parent) return;
      if (parent instanceof Moment) {
        istore.setHighlightedMomentId(parent.id);
        return;
      }
      if (parent instanceof SpecificSynchronicCategory) {
        const graphs = store.getGenericSynchronicGraphs(parent.projectId);
        const info = graphs.instanceIdToContainerInfo[parent.id];
        if (info) {
          emit("focusSynchronicCategory", {
            sscId: parent.id,
            modelId: info.specificSynchronicModelId,
            momentId: info.momentId
          });
        }
      }
    }
    watch(highlightedDescriptemId, () => {
      const root = scrollBodyRef.value;
      if (!root) return;
      root.querySelectorAll("[data-annotation-ids].highlighted").forEach((el) => el.classList.remove("highlighted"));
      if (highlightedDescriptemId.value) {
        const elements = root.querySelectorAll(
          `[data-annotation-ids*="${highlightedDescriptemId.value}"]`
        );
        elements.forEach((el) => el.classList.add("highlighted"));
        if (elements.length && elements[0]) {
          elements[0].scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }
    });
    onMounted(() => {
      document.addEventListener("mousedown", onDocumentMouseDown);
      document.addEventListener("keydown", onDocumentKeyDown);
    });
    onUnmounted(() => {
      document.removeEventListener("mousedown", onDocumentMouseDown);
      document.removeEventListener("keydown", onDocumentKeyDown);
    });
    const __returned__ = { props, emit, store, istore, history, t, scrollBodyRef, contextMenuRef, contextMenuVisible, contextMenuPos, selectionColor, activeAnnotations, activeDescriptems, currentSelection, menuDescriptems, menuAnnotations, menuSelectionShorttext, menuSelectionData, highlightedDescriptemId, interview, interviewDescriptems, annotation2class, annotations, selectionShorttext, currentSelectionDataAsString, getSpanClasses, updateActiveItems, spanEvents, onOpenContextMenu, closeContextMenu, onDocumentMouseDown, onDocumentKeyDown, textSelection, onDragStart, annotationDelete, onClickActiveDescriptem, AnnotatedText, DescriptemRepresentation, DragElement, get ANNOTATION_COLORS() {
      return ANNOTATION_COLORS;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = {
  key: 0,
  class: "interview-transcript-panel column fit no-wrap"
};
const _hoisted_2$1 = { class: "transcript-toolbar row items-center q-px-xs q-gutter-xs no-wrap print-removed" };
const _hoisted_3$1 = { class: "context-menu-header row items-center justify-between q-px-sm" };
const _hoisted_4$1 = { class: "context-menu-title" };
const _hoisted_5$1 = { class: "extract" };
const _hoisted_6$1 = { class: "extract" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.interview ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
    createBaseVNode("div", _hoisted_2$1, [
      createVNode(QSpace),
      createVNode(QBtn, {
        size: "xs",
        icon: "mdi-cursor-text",
        flat: $setup.selectionColor !== "",
        dense: "",
        onClick: _cache[0] || (_cache[0] = ($event) => $setup.selectionColor = "")
      }, null, 8, ["flat"]),
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.ANNOTATION_COLORS, (color) => {
        return openBlock(), createBlock(QBtn, {
          key: color,
          size: "xs",
          icon: "mdi-marker",
          flat: color !== $setup.selectionColor,
          dense: "",
          style: normalizeStyle({ color }),
          onClick: ($event) => $setup.selectionColor = color
        }, null, 8, ["flat", "style", "onClick"]);
      }), 128))
    ]),
    createBaseVNode("div", {
      ref: "scrollBodyRef",
      class: "transcript-scroll-body col q-pa-md",
      onContextmenu: withModifiers($setup.onOpenContextMenu, ["prevent"])
    }, [
      createVNode($setup["AnnotatedText"], {
        class: "transcript-annotated-text",
        text: $setup.interview.text,
        annotations: $setup.annotations,
        "get-span-classes": $setup.getSpanClasses,
        "span-events": $setup.spanEvents,
        onDragstart: _cache[1] || (_cache[1] = ($event) => $setup.onDragStart($event)),
        onSelection: $setup.textSelection
      }, null, 8, ["text", "annotations"])
    ], 544),
    (openBlock(), createBlock(Teleport, { to: "body" }, [
      $setup.contextMenuVisible ? (openBlock(), createElementBlock("div", {
        key: 0,
        ref: "contextMenuRef",
        class: "pinned-transcript-context-menu",
        style: normalizeStyle({ left: `${$setup.contextMenuPos.x}px`, top: `${$setup.contextMenuPos.y}px` }),
        onMousedown: _cache[2] || (_cache[2] = withModifiers(() => {
        }, ["stop"]))
      }, [
        createBaseVNode("div", _hoisted_3$1, [
          createBaseVNode("span", _hoisted_4$1, toDisplayString($setup.t("diachronicViews.interviews.contextMenuTitle")), 1),
          createVNode(QBtn, {
            flat: "",
            dense: "",
            round: "",
            size: "xs",
            icon: "mdi-close",
            onClick: $setup.closeContextMenu
          })
        ]),
        createVNode(QList, {
          dense: "",
          class: "context-menu-list"
        }, {
          default: withCtx(() => [
            $setup.menuSelectionShorttext ? (openBlock(), createBlock(QItem, {
              key: "current",
              clickable: ""
            }, {
              default: withCtx(() => [
                createVNode($setup["DragElement"], {
                  type: "selection",
                  data: $setup.menuSelectionData
                }, {
                  default: withCtx(() => [
                    createVNode(QIcon, {
                      size: "xs",
                      name: "mdi-select",
                      class: "q-mr-xs"
                    }),
                    createBaseVNode("span", _hoisted_5$1, toDisplayString($setup.menuSelectionShorttext), 1)
                  ]),
                  _: 1
                }, 8, ["data"])
              ]),
              _: 1
            })) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.menuDescriptems, (descriptem) => {
              return openBlock(), createBlock(QItem, {
                key: descriptem.id,
                clickable: "",
                onClick: ($event) => $setup.onClickActiveDescriptem(descriptem.id)
              }, {
                default: withCtx(() => [
                  createVNode($setup["DescriptemRepresentation"], {
                    class: "full-width",
                    "descriptem-id": descriptem.id,
                    "with-context": "",
                    "with-menu": false,
                    "is-readonly": ""
                  }, null, 8, ["descriptem-id"])
                ]),
                _: 2
              }, 1032, ["onClick"]);
            }), 128)),
            $setup.menuDescriptems.length && $setup.menuAnnotations.length ? (openBlock(), createBlock(QSeparator, { key: 1 })) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.menuAnnotations, (annotation) => {
              return openBlock(), createBlock(QItem, {
                key: annotation.id,
                clickable: ""
              }, {
                default: withCtx(() => [
                  createVNode($setup["DragElement"], {
                    type: "annotation",
                    data: annotation.id
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        size: "xs",
                        class: "q-mr-xs",
                        style: normalizeStyle({ backgroundColor: annotation.color || "transparent" }),
                        name: "mdi-comment-quote-outline"
                      }, null, 8, ["style"]),
                      createBaseVNode("span", _hoisted_6$1, toDisplayString(annotation.shorttext), 1)
                    ]),
                    _: 2
                  }, 1032, ["data"]),
                  createVNode(QSpace),
                  createVNode(QBtn, {
                    size: "xs",
                    flat: "",
                    dense: "",
                    icon: "mdi-delete-outline",
                    onClick: withModifiers(($event) => $setup.annotationDelete(annotation.id), ["stop"])
                  }, null, 8, ["onClick"])
                ]),
                _: 2
              }, 1024);
            }), 128))
          ]),
          _: 1
        })
      ], 36)) : createCommentVNode("", true)
    ]))
  ])) : createCommentVNode("", true);
}
const InterviewTranscriptPanel = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-afe84860"], ["__file", "InterviewTranscriptPanel.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewWorkspaceView"
  },
  __name: "InterviewWorkspaceView",
  props: {
    projectId: {},
    interviewId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const { editedSpecificSynchronicModelId, highlightedMomentId } = storeToRefs(istore);
    const workspaceRoot = ref(null);
    const zoomSurfaceRef = ref(null);
    const synchronicEditorRef = ref(null);
    const svgEditorRef = ref(null);
    const canvasPan = ref({ x: 0, y: 0 });
    const canvasZoom = ref(1);
    const {
      focusedSscId: highlightedSscId,
      focusRequest,
      clearFocusedSynchronicCategory
    } = useSynchronicCategoryFocus();
    const synchronicNotation = ref("uml");
    const momentWidth = ref(200);
    const showDescriptems = ref(true);
    const showSynchronic = ref(true);
    const showTranscript = ref(true);
    const diachronicLayoutMode = ref("stacked");
    const transcriptSplitter = ref(72);
    const modelEditorSplitter = ref(100);
    const layoutModeOptions = computed(() => [
      {
        value: "nested",
        label: t("diachronicViews.interviews.layoutNested"),
        icon: "mdi-card-multiple-outline"
      },
      {
        value: "stacked",
        label: t("diachronicViews.interviews.layoutStacked"),
        icon: "mdi-sitemap-outline"
      }
    ]);
    const notationOptions = computed(() => [
      {
        value: "uml",
        label: t("synchronicSvg.notationUml")
      },
      {
        value: "historic",
        label: t("synchronicSvg.notationHistoric")
      }
    ]);
    const interview = computed(() => store.getInterview(props.interviewId));
    const projectIdRef = computed(() => props.projectId);
    const genericGraphs = useSharedGenericGraphs(projectIdRef);
    watch(
      () => props.projectId,
      (pid) => {
        if (!pid) return;
        istore.resetIndexes(
          store.getSpecificSynchronicCategoryNamesByPrefix(pid, istore.SSCPrefix),
          store.getMomentsByProject(pid).map((moment) => moment.name)
        );
      },
      { immediate: true }
    );
    watch(
      interview,
      (current) => {
        istore.setCurrentInterview(current ?? null);
      },
      { immediate: true }
    );
    watch(showTranscript, (visible) => {
      transcriptSplitter.value = visible ? 72 : 100;
    });
    watch(
      editedSpecificSynchronicModelId,
      (modelId) => {
        if (modelId) {
          if (modelEditorSplitter.value > 75) {
            modelEditorSplitter.value = 52;
          }
        } else {
          modelEditorSplitter.value = 100;
        }
      },
      { immediate: true }
    );
    function clearHighlightedSsc() {
      const hadHighlight = Boolean(highlightedSscId.value);
      clearFocusedSynchronicCategory();
      if (hadHighlight && highlightedMomentId.value) {
        istore.setHighlightedMomentId("");
      }
    }
    async function ensureMomentVisibleInCanvas(momentId) {
      await nextTick();
      const surface = zoomSurfaceRef.value;
      if (!surface) return;
      const target = surface.querySelector(
        `[data-moment="${momentId}"] > .moment-card-column > .moment-box`
      ) ?? surface.querySelector(`[data-moment="${momentId}"]`);
      if (!target) return;
      const viewRect = surface.getBoundingClientRect();
      const elRect = target.getBoundingClientRect();
      const pad = 24;
      const completelyOutside = elRect.right <= viewRect.left || elRect.left >= viewRect.right || elRect.bottom <= viewRect.top || elRect.top >= viewRect.bottom;
      const fullyInside = elRect.left >= viewRect.left + pad && elRect.right <= viewRect.right - pad && elRect.top >= viewRect.top + pad && elRect.bottom <= viewRect.bottom - pad;
      if (fullyInside) return;
      let dx = 0;
      let dy = 0;
      if (completelyOutside || elRect.width > viewRect.width - 2 * pad) {
        dx = viewRect.left + viewRect.width / 2 - (elRect.left + elRect.width / 2);
      } else if (elRect.left < viewRect.left + pad) {
        dx = viewRect.left + pad - elRect.left;
      } else if (elRect.right > viewRect.right - pad) {
        dx = viewRect.right - pad - elRect.right;
      }
      if (completelyOutside || elRect.height > viewRect.height - 2 * pad) {
        dy = viewRect.top + viewRect.height / 2 - (elRect.top + elRect.height / 2);
      } else if (elRect.top < viewRect.top + pad) {
        dy = viewRect.top + pad - elRect.top;
      } else if (elRect.bottom > viewRect.bottom - pad) {
        dy = viewRect.bottom - pad - elRect.bottom;
      }
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        canvasPan.value = {
          x: Math.round(canvasPan.value.x + dx),
          y: Math.round(canvasPan.value.y + dy)
        };
      }
    }
    watch(highlightedMomentId, (momentId) => {
      if (momentId) {
        void ensureMomentVisibleInCanvas(momentId);
      }
    });
    async function applySynchronicFocus(payload, options) {
      if (payload.momentId) {
        if (options.highlightMomentBox) {
          if (highlightedMomentId.value !== payload.momentId) {
            istore.setHighlightedMomentId(payload.momentId);
          } else {
            void ensureMomentVisibleInCanvas(payload.momentId);
          }
        } else {
          if (highlightedMomentId.value) {
            istore.setHighlightedMomentId("");
          }
          void ensureMomentVisibleInCanvas(payload.momentId);
        }
      }
      if (payload.modelId) {
        istore.setEditedSpecificSynchronicModelId(payload.modelId);
      }
      await nextTick();
      highlightedSscId.value = payload.sscId;
      await nextTick();
      svgEditorRef.value?.focusNode(payload.sscId);
    }
    async function onFocusSynchronicCategory(payload) {
      if (highlightedSscId.value === payload.sscId) {
        clearHighlightedSsc();
        return;
      }
      await applySynchronicFocus(payload, { highlightMomentBox: true });
    }
    watch(focusRequest, (req) => {
      if (!req) return;
      void applySynchronicFocus(req, { highlightMomentBox: false });
    });
    watch(
      () => props.interviewId,
      () => {
        clearHighlightedSsc();
      }
    );
    function zoomDiachronicBy(factor) {
      const next = Math.max(0.25, Math.min(4, Math.round(canvasZoom.value * factor * 100) / 100));
      canvasZoom.value = next;
    }
    function fitDiachronicToView() {
      const surface = zoomSurfaceRef.value;
      if (!surface) return;
      const content = surface.querySelector(".analysis-root-row") ?? surface.querySelector(".workspace-analysis-root");
      if (!content) return;
      const viewRect = surface.getBoundingClientRect();
      const elRect = content.getBoundingClientRect();
      if (viewRect.width <= 0 || viewRect.height <= 0 || elRect.width <= 0 || elRect.height <= 0) return;
      const currentZoom = canvasZoom.value || 1;
      const unscaledW = elRect.width / currentZoom;
      const unscaledH = elRect.height / currentZoom;
      const pad = 28;
      const fitZoom = Math.min(
        (viewRect.width - pad * 2) / unscaledW,
        (viewRect.height - pad * 2) / unscaledH,
        1.25
      );
      const nextZoom = Math.max(0.25, Math.min(4, Math.round(fitZoom * 100) / 100));
      canvasZoom.value = nextZoom;
      void nextTick(() => {
        const updatedView = surface.getBoundingClientRect();
        const updatedEl = content.getBoundingClientRect();
        const dx = updatedView.left + updatedView.width / 2 - (updatedEl.left + updatedEl.width / 2);
        const dy = updatedView.top + updatedView.height / 2 - (updatedEl.top + updatedEl.height / 2);
        canvasPan.value = {
          x: Math.round(canvasPan.value.x + dx),
          y: Math.round(canvasPan.value.y + dy)
        };
      });
    }
    function resetDiachronicZoom() {
      canvasZoom.value = 1;
      canvasPan.value = { x: 0, y: 0 };
    }
    function createMoment() {
      if (!interview.value?.analysis) return;
      const analysis = store.getAnalysis(interview.value.analysis.id);
      if (!analysis) return;
      const moments = analysis.rootMoment.children;
      if (moments.length) {
        const lastMoment = moments[moments.length - 1];
        if (lastMoment) {
          store.addMoment(istore.newMomentId(), lastMoment.id, "after");
          istore.setModified(true);
        }
      } else {
        store.addMoment(istore.newMomentId(), analysis.rootMoment.id, `in:${analysis.rootMoment.id}`);
        istore.setModified(true);
      }
    }
    function onKeydownUndoRedo(event) {
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const mod = event.metaKey || event.ctrlKey;
      if (!mod) return;
      const key = event.key.toLowerCase();
      if (key === "z" && !event.shiftKey) {
        if (history.canUndo) {
          event.preventDefault();
          history.undo();
        }
      } else if (key === "z" && event.shiftKey || key === "y" && !event.metaKey) {
        if (history.canRedo) {
          event.preventDefault();
          history.redo();
        }
      }
    }
    onMounted(() => {
      window.addEventListener("keydown", onKeydownUndoRedo);
    });
    onUnmounted(() => {
      window.removeEventListener("keydown", onKeydownUndoRedo);
      istore.setCurrentInterview(null);
      istore.setEditedSpecificSynchronicModelId("");
    });
    const __returned__ = { props, store, istore, history, t, editedSpecificSynchronicModelId, highlightedMomentId, workspaceRoot, zoomSurfaceRef, synchronicEditorRef, svgEditorRef, canvasPan, canvasZoom, highlightedSscId, focusRequest, clearFocusedSynchronicCategory, synchronicNotation, momentWidth, showDescriptems, showSynchronic, showTranscript, diachronicLayoutMode, transcriptSplitter, modelEditorSplitter, layoutModeOptions, notationOptions, interview, projectIdRef, genericGraphs, clearHighlightedSsc, ensureMomentVisibleInCanvas, applySynchronicFocus, onFocusSynchronicCategory, zoomDiachronicBy, fitDiachronicToView, resetDiachronicZoom, createMoment, onKeydownUndoRedo, get VueZoomable() {
      return me;
    }, DragElement, SynchronicSvgModelEditor, InterviewAnalysisCanvas, InterviewTranscriptPanel };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = {
  key: 0,
  class: "fit flex flex-center text-grey-6 q-pa-xl"
};
const _hoisted_2 = { class: "view-header-bar row items-center q-px-md q-py-xs bg-white" };
const _hoisted_3 = { class: "row items-center q-gutter-sm no-wrap min-w-0" };
const _hoisted_4 = { class: "text-subtitle1 text-weight-bold ellipsis" };
const _hoisted_5 = {
  key: 0,
  class: "text-body2 text-grey-7 gt-xs"
};
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { class: "view-toolbar row items-center q-px-md q-py-xs q-gutter-sm print-removed" };
const _hoisted_8 = { class: "row items-center q-gutter-xs moment-width-control" };
const _hoisted_9 = { class: "row items-center q-gutter-sm" };
const _hoisted_10 = { class: "col workspace-body overflow-hidden" };
const _hoisted_11 = {
  ref: "zoomSurfaceRef",
  class: "zoom-canvas-surface col"
};
const _hoisted_12 = { class: "diachronic-floating-controls print-removed" };
const _hoisted_13 = {
  key: 0,
  ref: "synchronicEditorRef",
  class: "synchronic-editor-wrapper column fit no-wrap"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    ref: "workspaceRoot",
    class: "interview-workspace-root column no-wrap",
    style: normalizeStyle({ "--moment-minimum-width": `${$setup.momentWidth}px` })
  }, [
    !$setup.interview ? (openBlock(), createElementBlock("div", _hoisted_1, toDisplayString($setup.t("diachronicViews.interviews.notFound")), 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
      createBaseVNode("div", _hoisted_2, [
        createBaseVNode("div", _hoisted_3, [
          createVNode(QIcon, {
            name: "mdi-comment-text-outline",
            color: "primary",
            size: "sm"
          }),
          createBaseVNode("span", _hoisted_4, toDisplayString($setup.interview.name || $setup.interview.label), 1),
          $setup.interview.participantName ? (openBlock(), createElementBlock("span", _hoisted_5, [
            createTextVNode(" — " + toDisplayString($setup.interview.participantName) + " ", 1),
            $setup.interview.date ? (openBlock(), createElementBlock("span", _hoisted_6, "(" + toDisplayString($setup.interview.date) + ")", 1)) : createCommentVNode("", true)
          ])) : createCommentVNode("", true)
        ])
      ]),
      createBaseVNode("div", _hoisted_7, [
        createVNode($setup["DragElement"], {
          type: "moment",
          data: ""
        }, {
          default: withCtx(() => [
            createVNode(QBtn, {
              dense: "",
              unelevated: "",
              "no-caps": "",
              size: "sm",
              color: "primary",
              icon: "mdi-plus",
              label: $setup.t("diachronicViews.interviews.newMoment"),
              onClick: $setup.createMoment
            }, {
              default: withCtx(() => [
                createVNode(QTooltip, null, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.newMomentTooltip")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_8, [
          createVNode(QBadge, {
            color: "blue-1",
            "text-color": "primary",
            class: "text-weight-bold"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.momentWidth", { width: $setup.momentWidth })), 1)
            ]),
            _: 1
          }),
          createVNode(QSlider, {
            modelValue: $setup.momentWidth,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.momentWidth = $event),
            dense: "",
            color: "primary",
            class: "moment-width-slider",
            min: 50,
            max: 500,
            step: 10
          }, null, 8, ["modelValue"])
        ]),
        createVNode(QSpace),
        createBaseVNode("div", _hoisted_9, [
          createVNode(QBtnToggle, {
            modelValue: $setup.diachronicLayoutMode,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.diachronicLayoutMode = $event),
            dense: "",
            "no-caps": "",
            unelevated: "",
            size: "sm",
            "toggle-color": "primary",
            color: "grey-2",
            "text-color": "grey-8",
            class: "layout-mode-toggle",
            options: $setup.layoutModeOptions
          }, {
            default: withCtx(() => [
              createVNode(QTooltip, null, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.layoutToggleTooltip")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "options"]),
          createVNode(QBtnToggle, {
            modelValue: $setup.synchronicNotation,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.synchronicNotation = $event),
            dense: "",
            "no-caps": "",
            unelevated: "",
            size: "sm",
            "toggle-color": "primary",
            color: "grey-2",
            "text-color": "grey-8",
            class: "notation-mode-toggle",
            options: $setup.notationOptions
          }, {
            default: withCtx(() => [
              createVNode(QTooltip, null, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.t("diachronicViews.interviews.notationToggleTooltip")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "options"]),
          createVNode(QSeparator, {
            vertical: "",
            inset: ""
          }),
          createVNode(QCheckbox, {
            modelValue: $setup.showDescriptems,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.showDescriptems = $event),
            dense: "",
            size: "xs",
            label: $setup.t("diachronicViews.interviews.showDescriptems")
          }, null, 8, ["modelValue", "label"]),
          createVNode(QCheckbox, {
            modelValue: $setup.showSynchronic,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.showSynchronic = $event),
            dense: "",
            size: "xs",
            label: $setup.t("diachronicViews.interviews.showMiniTree")
          }, null, 8, ["modelValue", "label"]),
          createVNode(QBtn, {
            dense: "",
            "no-caps": "",
            size: "sm",
            unelevated: $setup.showTranscript,
            outline: !$setup.showTranscript,
            color: $setup.showTranscript ? "primary" : "grey-8",
            icon: "mdi-text-box-outline",
            label: $setup.t("diachronicViews.interviews.showTranscript"),
            onClick: _cache[5] || (_cache[5] = ($event) => $setup.showTranscript = !$setup.showTranscript)
          }, null, 8, ["unelevated", "outline", "color", "label"])
        ])
      ]),
      createBaseVNode("div", _hoisted_10, [
        createVNode(QSplitter, {
          modelValue: $setup.transcriptSplitter,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => $setup.transcriptSplitter = $event),
          class: "interview-outer-splitter",
          "before-class": "column no-wrap overflow-hidden full-height",
          "after-class": "print-removed column no-wrap overflow-hidden full-height",
          limits: $setup.showTranscript ? [25, 95] : [100, 100],
          disable: !$setup.showTranscript
        }, createSlots({
          before: withCtx(() => [
            createVNode(QSplitter, {
              modelValue: $setup.modelEditorSplitter,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => $setup.modelEditorSplitter = $event),
              class: "fit",
              horizontal: "",
              "separator-class": "bg-grey-3",
              "separator-style": "height: 3px",
              "before-class": "column no-scroll no-wrap model-pane-card",
              "after-class": "column no-scroll no-wrap synchronic-pane-card",
              limits: $setup.editedSpecificSynchronicModelId ? [20, 82] : [100, 100]
            }, {
              before: withCtx(() => [
                createBaseVNode("div", _hoisted_11, [
                  createVNode($setup["VueZoomable"], {
                    pan: $setup.canvasPan,
                    "onUpdate:pan": _cache[7] || (_cache[7] = ($event) => $setup.canvasPan = $event),
                    zoom: $setup.canvasZoom,
                    "onUpdate:zoom": _cache[8] || (_cache[8] = ($event) => $setup.canvasZoom = $event),
                    selector: ".workspace-analysis-root",
                    class: "fit",
                    "min-zoom": 0.25,
                    "max-zoom": 4,
                    "wheel-zoom-step": $setup.istore.settings.zoomStep
                  }, {
                    default: withCtx(() => [
                      $setup.interview.analysis ? (openBlock(), createBlock($setup["InterviewAnalysisCanvas"], {
                        key: 0,
                        class: "workspace-analysis-root",
                        "project-id": $props.projectId,
                        "generic-graphs": $setup.genericGraphs,
                        "analysis-id": $setup.interview.analysis.id,
                        "show-descriptems": $setup.showDescriptems,
                        "show-synchronic": $setup.showSynchronic,
                        "layout-mode": $setup.diachronicLayoutMode,
                        "synchronic-notation": $setup.synchronicNotation,
                        onToggleSynchronic: _cache[6] || (_cache[6] = ($event) => $setup.showSynchronic = $event)
                      }, null, 8, ["project-id", "generic-graphs", "analysis-id", "show-descriptems", "show-synchronic", "layout-mode", "synchronic-notation"])) : createCommentVNode("", true)
                    ]),
                    _: 1
                  }, 8, ["pan", "zoom", "wheel-zoom-step"]),
                  createBaseVNode("div", _hoisted_12, [
                    createVNode(QBtn, {
                      flat: "",
                      dense: "",
                      round: "",
                      size: "sm",
                      icon: "mdi-plus",
                      title: $setup.t("synchronicSvg.zoomIn"),
                      onClick: _cache[9] || (_cache[9] = withModifiers(($event) => $setup.zoomDiachronicBy(1.25), ["stop"]))
                    }, null, 8, ["title"]),
                    createVNode(QBtn, {
                      flat: "",
                      dense: "",
                      round: "",
                      size: "sm",
                      icon: "mdi-minus",
                      title: $setup.t("synchronicSvg.zoomOut"),
                      onClick: _cache[10] || (_cache[10] = withModifiers(($event) => $setup.zoomDiachronicBy(1 / 1.25), ["stop"]))
                    }, null, 8, ["title"]),
                    createVNode(QSeparator, { class: "q-my-xs full-width" }),
                    createVNode(QBtn, {
                      flat: "",
                      dense: "",
                      round: "",
                      size: "sm",
                      icon: "mdi-fit-to-screen-outline",
                      title: $setup.t("synchronicSvg.fitToView"),
                      onClick: _cache[11] || (_cache[11] = withModifiers(($event) => $setup.fitDiachronicToView(), ["stop"]))
                    }, null, 8, ["title"]),
                    createVNode(QBtn, {
                      flat: "",
                      dense: "",
                      round: "",
                      size: "sm",
                      icon: "mdi-magnify-remove-outline",
                      title: $setup.t("synchronicSvg.resetZoom"),
                      onClick: _cache[12] || (_cache[12] = withModifiers(($event) => $setup.resetDiachronicZoom(), ["stop"]))
                    }, null, 8, ["title"])
                  ])
                ], 512)
              ]),
              after: withCtx(() => [
                $setup.editedSpecificSynchronicModelId ? (openBlock(), createElementBlock("div", _hoisted_13, [
                  createVNode($setup["SynchronicSvgModelEditor"], {
                    ref: "svgEditorRef",
                    class: "col",
                    "project-id": $props.projectId,
                    "model-id": $setup.editedSpecificSynchronicModelId,
                    "generic-graphs": $setup.genericGraphs,
                    notation: $setup.synchronicNotation,
                    "onUpdate:notation": _cache[13] || (_cache[13] = ($event) => $setup.synchronicNotation = $event),
                    "focused-node-id": $setup.highlightedSscId,
                    onClearFocus: $setup.clearHighlightedSsc
                  }, null, 8, ["project-id", "model-id", "generic-graphs", "notation", "focused-node-id"])
                ], 512)) : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["modelValue", "limits"])
          ]),
          _: 2
        }, [
          $setup.showTranscript ? {
            name: "after",
            fn: withCtx(() => [
              createVNode($setup["InterviewTranscriptPanel"], {
                class: "fit",
                "interview-id": $setup.interview.id,
                onFocusSynchronicCategory: $setup.onFocusSynchronicCategory
              }, null, 8, ["interview-id"])
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["modelValue", "limits", "disable"])
      ])
    ], 64))
  ], 4);
}
const InterviewWorkspaceView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-ccc49c50"], ["__file", "InterviewWorkspaceView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewWorkspacePage"
  },
  __name: "InterviewWorkspacePage",
  props: {
    projectId: {},
    interviewId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const router = useRouter();
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const activeInterview = computed(
      () => props.interviewId ? store.getInterview(props.interviewId) : null
    );
    watch(activeInterview, (val) => {
      if (!val && project.value) {
        const remaining = store.getInterviewsByProject(props.projectId);
        if (remaining.length > 0 && remaining[0]) {
          void router.replace({
            name: "interview-detail",
            params: { projectId: props.projectId, interviewId: remaining[0].id }
          });
        } else {
          void router.replace({ name: "interviews", params: { projectId: props.projectId } });
        }
      }
    });
    const __returned__ = { props, router, store, project, activeInterview, DiachronicViewLayout, InterviewWorkspaceView };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "fit" }, {
    default: withCtx(() => [
      $setup.project ? (openBlock(), createBlock($setup["DiachronicViewLayout"], {
        key: 0,
        "project-id": $props.projectId,
        "current-interview-id": $props.interviewId
      }, {
        default: withCtx(() => [
          createVNode($setup["InterviewWorkspaceView"], {
            "project-id": $props.projectId,
            "interview-id": $props.interviewId
          }, null, 8, ["project-id", "interview-id"])
        ]),
        _: 1
      }, 8, ["project-id", "current-interview-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const InterviewWorkspacePage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "InterviewWorkspacePage.vue"]]);
export {
  InterviewWorkspacePage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSW50ZXJ2aWV3V29ya3NwYWNlUGFnZS1EQ2pKN0hpUy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvc2FibGVzL3VzZVN5bmNocm9uaWNTdmdFZGl0aW5nLnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvc3luY2hyb25pY0dyYXBoL1N5bmNocm9uaWNTdmdDb250ZXh0TWVudS52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z1JlbmFtZURpYWxvZy52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z01vZGVsRWRpdG9yLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb3NhYmxlcy91c2VJbnRlcnZpZXdNb21lbnRBY3Rpb25zLnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9JbnRlcnZpZXdNb21lbnRDb250ZW50LnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvSW50ZXJ2aWV3TW9tZW50Q2FyZC52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL0ludGVydmlld01vbWVudFN0YWNrZWROb2RlLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvSW50ZXJ2aWV3QW5hbHlzaXNDYW52YXMudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9JbnRlcnZpZXdUcmFuc2NyaXB0UGFuZWwudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9JbnRlcnZpZXdXb3Jrc3BhY2VWaWV3LnZ1ZSIsIi4uLy4uLy4uL3NyYy9wYWdlcy9JbnRlcnZpZXdXb3Jrc3BhY2VQYWdlLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIENvbXBvc2FibGUgZW5jYXBzdWxhdGluZyBhbGwgU3BlY2lmaWMgU3luY2hyb25pYyBNb2RlbCBlZGl0aW5nIGFjdGlvbnMgZm9yXG4gKiB0aGUgZ2VuZXJpYyBTVkcgZ3JhcGggY29tcG9uZW50cy5cbiAqXG4gKiBFdmVyeSBkYXRhIG11dGF0aW9uIGdvZXMgc3RyaWN0bHkgdGhyb3VnaCBgdXNlUHJvamVjdFN0b3JlKClgIGFjdGlvbnMgc29cbiAqIHVQTVQncyBuYXRpdmUgUGluaWEgaGlzdG9yeSAoVW5kbyAvIFJlZG8pIHdvcmtzIG91dCBvZiB0aGUgYm94IGFuZCBzdGF5c1xuICogMTAwJSBjb25zaXN0ZW50IGFjcm9zcyBhbGwgb3JpZ2luYWwgYW5kIG5ldyB2aWV3cy5cbiAqL1xuXG5pbXBvcnQgdHlwZSB7IENvbXB1dGVkUmVmLCBSZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHR5cGUgeyBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5J1xuaW1wb3J0IHsgc3RyaXBDb250ZXh0RnJvbU5hbWUgfSBmcm9tICdjb21wb25lbnRzL3V0aWwnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuXG5leHBvcnQgaW50ZXJmYWNlIFByb3Bvc2VkQ2hpbGRPcHRpb24ge1xuICBsYWJlbDogc3RyaW5nXG4gIG5hbWU6IHN0cmluZ1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlU3luY2hyb25pY1N2Z0VkaXRpbmcoXG4gIHByb2plY3RJZDogUmVmPHN0cmluZz4gfCBDb21wdXRlZFJlZjxzdHJpbmc+LFxuICBhY3RpdmVNb2RlbElkOiBSZWY8c3RyaW5nIHwgbnVsbD4gfCBDb21wdXRlZFJlZjxzdHJpbmcgfCBudWxsPixcbiAgZ2VuZXJpY0dyYXBoczogUmVmPEdyYXBoSW5mbyB8IG51bGw+IHwgQ29tcHV0ZWRSZWY8R3JhcGhJbmZvIHwgbnVsbD5cbikge1xuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbiAgY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuXG4gIC8qKlxuICAgKiBXcmFwIGV2ZXJ5IFBpbmlhLU9STSB3cml0ZSBpbnNpZGUgb25lIGF0b21pYyBgcGluaWFIaXN0b3J5YCB0cmFuc2FjdGlvbiBzb1xuICAgKiBhIHNpbmdsZSBVbmRvIGNsZWFubHkgcmVzdG9yZXMgdGhlIGV4YWN0IHByaW9yIHN0YXRlIChpbmNsdWRpbmcgbm90ZSxcbiAgICogcGFyZW50SWQsIHNwZWNpZmljc3luY2hyb25pY21vZGVsSWQsIGNvbG9yLCBjcml0ZXJpb24sIGFuZCBjcmVhdGVkIG5vZGVzKS5cbiAgICovXG4gIGZ1bmN0aW9uIHJ1bkF0b21pYyhsYWJlbDogc3RyaW5nLCB3b3JrOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGxhYmVsKVxuICAgIHRyeSB7XG4gICAgICB3b3JrKClcbiAgICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSB7XG4gICAgICAgIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgICB9XG4gICAgICB0aHJvdyBlcnJvclxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldENhdGVnb3J5KGNhdGVnb3J5SWQ6IHN0cmluZyk6IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IHwgbnVsbCB7XG4gICAgcmV0dXJuIHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQpXG4gIH1cblxuICAvKipcbiAgICogQ29tcHV0ZSBzdWdnZXN0ZWQgY2hpbGQgY2F0ZWdvcnkgbmFtZXMgZnJvbSBgZ2VuZXJpY0dyYXBoc2Agbm90IHlldCBwcmVzZW50XG4gICAqIHVuZGVyIGBjYXRlZ29yeUlkYCAoc2FtZSBsb2dpYyBhcyBgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWVgKS5cbiAgICovXG4gIGZ1bmN0aW9uIGdldFByb3Bvc2VkQ2hpbGRyZW4oY2F0ZWdvcnlJZDogc3RyaW5nKTogUHJvcG9zZWRDaGlsZE9wdGlvbltdIHtcbiAgICBjb25zdCBjYXQgPSBnZXRDYXRlZ29yeShjYXRlZ29yeUlkKVxuICAgIGlmICghY2F0IHx8ICFnZW5lcmljR3JhcGhzLnZhbHVlKSB7XG4gICAgICByZXR1cm4gW11cbiAgICB9XG4gICAgY29uc3QgZ2VuZXJpY0VsID0gZ2VuZXJpY0dyYXBocy52YWx1ZS5ieU5hbWVbY2F0LmZ1bGxOYW1lXVxuICAgIGlmICghZ2VuZXJpY0VsPy5jaGlsZHJlbk5hbWVzKSB7XG4gICAgICByZXR1cm4gW11cbiAgICB9XG4gICAgY29uc3QgZXhpc3RpbmcgPSBuZXcgU2V0KChjYXQuY2hpbGRyZW4gPz8gW10pLm1hcCgoY2gpID0+IGNoLmZ1bGxOYW1lKSlcbiAgICBjb25zdCBzdWdnZXN0aW9uczogc3RyaW5nW10gPSBbXVxuICAgIGZvciAoY29uc3QgY2hpbGRGdWxsTmFtZSBvZiBnZW5lcmljRWwuY2hpbGRyZW5OYW1lcykge1xuICAgICAgaWYgKCFleGlzdGluZy5oYXMoY2hpbGRGdWxsTmFtZSkpIHtcbiAgICAgICAgc3VnZ2VzdGlvbnMucHVzaChjaGlsZEZ1bGxOYW1lKVxuICAgICAgfVxuICAgIH1cbiAgICBzdWdnZXN0aW9ucy5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYikpXG4gICAgcmV0dXJuIHN1Z2dlc3Rpb25zLm1hcCgoZnVsbE5hbWUpID0+ICh7XG4gICAgICBsYWJlbDogZnVsbE5hbWUsXG4gICAgICBuYW1lOiBzdHJpcENvbnRleHRGcm9tTmFtZShmdWxsTmFtZSlcbiAgICB9KSlcbiAgfVxuXG4gIC8qKlxuICAgKiBDb21wdXRlIHN1Z2dlc3RlZCBwYXJlbnQgY2F0ZWdvcnkgbmFtZXMgZnJvbSBgZ2VuZXJpY0dyYXBoc2Agd2hlcmUgYW55XG4gICAqIGdlbmVyaWMgY2F0ZWdvcnkgaGFzIGBjYXQuZnVsbE5hbWVgIChvciBgY2F0Lm5hbWVgKSBhcyBhIGtub3duIGNoaWxkLlxuICAgKi9cbiAgZnVuY3Rpb24gZ2V0UHJvcG9zZWRQYXJlbnRzKGNhdGVnb3J5SWQ6IHN0cmluZyk6IFByb3Bvc2VkQ2hpbGRPcHRpb25bXSB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBpZiAoIWNhdCB8fCAhZ2VuZXJpY0dyYXBocy52YWx1ZSkgcmV0dXJuIFtdXG4gICAgY29uc3QgdGFyZ2V0RnVsbCA9IGNhdC5mdWxsTmFtZVxuICAgIGNvbnN0IHRhcmdldEJhcmUgPSBjYXQubmFtZVxuICAgIGNvbnN0IHBhcmVudHM6IHN0cmluZ1tdID0gW11cbiAgICBmb3IgKGNvbnN0IGdjIG9mIE9iamVjdC52YWx1ZXMoZ2VuZXJpY0dyYXBocy52YWx1ZS5ieU5hbWUpKSB7XG4gICAgICBpZiAoZ2MubmFtZSA9PT0gdGFyZ2V0RnVsbCB8fCBnYy5uYW1lID09PSB0YXJnZXRCYXJlKSBjb250aW51ZVxuICAgICAgaWYgKGdjLmNoaWxkcmVuTmFtZXM/Lmhhcyh0YXJnZXRGdWxsKSB8fCBnYy5jaGlsZHJlbk5hbWVzPy5oYXModGFyZ2V0QmFyZSkpIHtcbiAgICAgICAgcGFyZW50cy5wdXNoKGdjLm5hbWUpXG4gICAgICB9XG4gICAgfVxuICAgIHBhcmVudHMuc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKVxuICAgIHJldHVybiBwYXJlbnRzLm1hcCgoZnVsbE5hbWUpID0+ICh7XG4gICAgICBsYWJlbDogZnVsbE5hbWUsXG4gICAgICBuYW1lOiBzdHJpcENvbnRleHRGcm9tTmFtZShmdWxsTmFtZSlcbiAgICB9KSlcbiAgfVxuXG4gIC8qKiBSZXR1cm4gYWxsIGtub3duIGdlbmVyaWMgY2F0ZWdvcnkgbmFtZXMgZm9yIGF1dG9jb21wbGV0ZSB3aGVuIHJlbmFtaW5nLiAqL1xuICBmdW5jdGlvbiBnZXRLbm93bkNhdGVnb3J5TmFtZXMoKTogc3RyaW5nW10ge1xuICAgIGlmICghZ2VuZXJpY0dyYXBocy52YWx1ZSkgcmV0dXJuIFtdXG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKGdlbmVyaWNHcmFwaHMudmFsdWUuYnlOYW1lKVxuICAgICAgLm1hcCgoZnVsbCkgPT4gc3RyaXBDb250ZXh0RnJvbU5hbWUoZnVsbCkpXG4gICAgICAuZmlsdGVyKCh2LCBpLCBhcnIpID0+IEJvb2xlYW4odikgJiYgYXJyLmluZGV4T2YodikgPT09IGkpXG4gICAgICAuc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKVxuICB9XG5cbiAgLyoqXG4gICAqIENsZWFyIHN0YWxlIGBhYnN0cmFjdGlvblR5cGVgIGFuZCBgY3JpdGVyaW9uYCBvbiBhbnkgcGFyZW50IFNTQyB0aGF0IG5vXG4gICAqIGxvbmdlciBoYXMgYW55IGNoaWxkcmVuLCBwcmV2ZW50aW5nIGxlYWYtd2l0aC1hYnN0cmFjdGlvblR5cGUgcmVzaWR1ZXMuXG4gICAqL1xuICBmdW5jdGlvbiBjbGVhclN0YWxlTGVhZlJlbGF0aW9uRmllbGRzKHBhcmVudElkOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogdm9pZCB7XG4gICAgaWYgKCFwYXJlbnRJZCkgcmV0dXJuXG4gICAgY29uc3QgcmVwbyA9IHN0b3JlLmdldFJlcG8oKVxuICAgIGNvbnN0IHJlbWFpbmluZ0NoaWxkcmVuID0gcmVwby5TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeS53aGVyZSgncGFyZW50SWQnLCBwYXJlbnRJZCkuZ2V0KClcbiAgICBpZiAocmVtYWluaW5nQ2hpbGRyZW4ubGVuZ3RoID4gMCkgcmV0dXJuXG4gICAgY29uc3QgcGFyZW50ID0gZ2V0Q2F0ZWdvcnkocGFyZW50SWQpXG4gICAgaWYgKHBhcmVudCAmJiAocGFyZW50LmFic3RyYWN0aW9uVHlwZSB8fCBwYXJlbnQuY3JpdGVyaW9uKSkge1xuICAgICAgcmVwby5TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeS53aGVyZSgnaWQnLCBwYXJlbnRJZCkudXBkYXRlKHtcbiAgICAgICAgYWJzdHJhY3Rpb25UeXBlOiAnJyxcbiAgICAgICAgY3JpdGVyaW9uOiAnJ1xuICAgICAgfSlcbiAgICB9XG4gIH1cblxuICAvKiogQ3JlYXRlIGEgbmV3IHJvb3QgY2F0ZWdvcnkgaW4gdGhlIGFjdGl2ZSBzcGVjaWZpYyBzeW5jaHJvbmljIG1vZGVsIChhbHdheXMgYSBsZWFmIC0+IGVtcHR5IGFic3RyYWN0aW9uVHlwZSkuICovXG4gIGZ1bmN0aW9uIGNyZWF0ZVJvb3RDYXRlZ29yeShuYW1lID0gJycpOiB2b2lkIHtcbiAgICBjb25zdCBtb2RlbElkID0gYWN0aXZlTW9kZWxJZC52YWx1ZVxuICAgIGlmICghbW9kZWxJZCkgcmV0dXJuXG4gICAgY29uc3QgZmluYWxOYW1lID0gbmFtZS50cmltKCkgfHwgaXN0b3JlLm5ld1NTQ0lkKClcbiAgICBydW5BdG9taWMoYEFkZCByb290IGNhdGVnb3J5IFwiJHtmaW5hbE5hbWV9XCJgLCAoKSA9PiB7XG4gICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShcbiAgICAgICAgZmluYWxOYW1lLFxuICAgICAgICBtb2RlbElkLFxuICAgICAgICBgaW5tb2RlbDoke21vZGVsSWR9YCxcbiAgICAgICAgbnVsbCxcbiAgICAgICAgJydcbiAgICAgIClcbiAgICB9KVxuICB9XG5cbiAgLyoqIENyZWF0ZSBhIG5ldyBjaGlsZCBjYXRlZ29yeSB1bmRlciBgcGFyZW50SWRgIChjaGlsZCBzdGFydHMgYXMgYSBsZWFmIC0+IGVtcHR5IGFic3RyYWN0aW9uVHlwZSkuICovXG4gIGZ1bmN0aW9uIGNyZWF0ZUNoaWxkQ2F0ZWdvcnkocGFyZW50SWQ6IHN0cmluZywgbmFtZSA9ICcnKTogdm9pZCB7XG4gICAgY29uc3QgcGFyZW50ID0gZ2V0Q2F0ZWdvcnkocGFyZW50SWQpXG4gICAgaWYgKCFwYXJlbnQpIHJldHVyblxuICAgIGNvbnN0IGZpbmFsTmFtZSA9IG5hbWUudHJpbSgpIHx8IGlzdG9yZS5uZXdTU0NJZCgpXG4gICAgcnVuQXRvbWljKGBBZGQgY2hpbGQgXCIke2ZpbmFsTmFtZX1cIiB1bmRlciBcIiR7cGFyZW50Lm5hbWV9XCJgLCAoKSA9PiB7XG4gICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShcbiAgICAgICAgZmluYWxOYW1lLFxuICAgICAgICBwYXJlbnQuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZCB8fCBhY3RpdmVNb2RlbElkLnZhbHVlIHx8ICcnLFxuICAgICAgICBgaW46JHtwYXJlbnRJZH1gLFxuICAgICAgICBudWxsLFxuICAgICAgICAnJ1xuICAgICAgKVxuICAgIH0pXG4gIH1cblxuICAvKipcbiAgICogV3JhcCBhbiBleGlzdGluZyByb290IGNhdGVnb3J5IHVuZGVyIGEgbmV3bHkgY3JlYXRlZCBwYXJlbnQgY2F0ZWdvcnkgaW5cbiAgICogb25lIGF0b21pYyBVbmRvYWJsZSB0cmFuc2FjdGlvbiAoYXZvaWRzIG5lc3RlZCBgYmVnaW5UcmFuc2FjdGlvbmAgaW5cbiAgICogYHN0b3JlLmFkZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KCdiZWZvcmU6Li4uJylgKS5cbiAgICovXG4gIGZ1bmN0aW9uIGNyZWF0ZVBhcmVudENhdGVnb3J5KGNhdGVnb3J5SWQ6IHN0cmluZywgbmFtZSA9ICcnKTogdm9pZCB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBjb25zdCBtb2RlbElkID0gY2F0Py5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkIHx8IGFjdGl2ZU1vZGVsSWQudmFsdWVcbiAgICBpZiAoIWNhdCB8fCAhbW9kZWxJZCB8fCBjYXQucGFyZW50SWQpIHJldHVyblxuICAgIGNvbnN0IGZpbmFsTmFtZSA9IG5hbWUudHJpbSgpIHx8IGlzdG9yZS5uZXdTU0NJZCgpXG4gICAgY29uc3QgZ2VuZXJpY0luZm8gPSBnZW5lcmljR3JhcGhzLnZhbHVlPy5ieU5hbWVbZmluYWxOYW1lXVxuICAgIGNvbnN0IGFic3RyYWN0aW9uVHlwZSA9XG4gICAgICBnZW5lcmljSW5mbz8uYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nIHx8IGdlbmVyaWNJbmZvPy5hYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbidcbiAgICAgICAgPyBnZW5lcmljSW5mby5hYnN0cmFjdGlvblR5cGVcbiAgICAgICAgOiAnJ1xuICAgIGNvbnN0IHJlcG8gPSBzdG9yZS5nZXRSZXBvKClcbiAgICBydW5BdG9taWMoYENyZWF0ZSBwYXJlbnQgXCIke2ZpbmFsTmFtZX1cIiBmb3IgXCIke2NhdC5uYW1lfVwiYCwgKCkgPT4ge1xuICAgICAgY29uc3QgY3JlYXRlZCA9IHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuc2F2ZSh7XG4gICAgICAgIG5hbWU6IGZpbmFsTmFtZSxcbiAgICAgICAgcHJvamVjdElkOiBwcm9qZWN0SWQudmFsdWUsXG4gICAgICAgIHNwZWNpZmljc3luY2hyb25pY21vZGVsSWQ6IG1vZGVsSWQsXG4gICAgICAgIHBhcmVudElkOiBudWxsLFxuICAgICAgICBjaGlsZEluZGV4OiBjYXQuY2hpbGRJbmRleCA/PyAwLFxuICAgICAgICBhYnN0cmFjdGlvblR5cGUsXG4gICAgICAgIGludGVydmlld0lkOiBjYXQuaW50ZXJ2aWV3SWQgfHwgJycsXG4gICAgICAgIGp1c3RpZmljYXRpb246IHtcbiAgICAgICAgICBuYW1lOiAnJyxcbiAgICAgICAgICBkZXNjcmlwdGVtczogW11cbiAgICAgICAgfVxuICAgICAgfSlcbiAgICAgIHN0b3JlLnVwZGF0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGNhdC5pZCwge1xuICAgICAgICBzcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkOiBudWxsLFxuICAgICAgICBwYXJlbnRJZDogY3JlYXRlZC5pZFxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgLyoqIFJlbmFtZSBhIHNwZWNpZmljIHN5bmNocm9uaWMgY2F0ZWdvcnkgKHByb3BhZ2F0aW5nIGtub3duIGFic3RyYWN0aW9uVHlwZSBvbmx5IGlmIG5vbi1sZWFmKS4gKi9cbiAgZnVuY3Rpb24gcmVuYW1lQ2F0ZWdvcnkoY2F0ZWdvcnlJZDogc3RyaW5nLCBuZXh0TmFtZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBjb25zdCB0cmltbWVkID0gbmV4dE5hbWUudHJpbSgpXG4gICAgaWYgKCFjYXQgfHwgIXRyaW1tZWQgfHwgdHJpbW1lZCA9PT0gY2F0Lm5hbWUpIHJldHVyblxuICAgIGNvbnN0IGhhc0NoaWxkcmVuID0gKGNhdC5jaGlsZHJlbj8ubGVuZ3RoID8/IDApID4gMFxuICAgIGNvbnN0IGZ1bGxOYW1lID0gY2F0LnF1YWxpZmllZE5hbWUodHJpbW1lZClcbiAgICBjb25zdCBnZW5lcmljU291cmNlID0gZ2VuZXJpY0dyYXBocy52YWx1ZT8uYnlOYW1lW2Z1bGxOYW1lXVxuICAgIGNvbnN0IGFic3RyYWN0aW9uVHlwZSA9IGhhc0NoaWxkcmVuXG4gICAgICA/IChnZW5lcmljU291cmNlPy5hYnN0cmFjdGlvblR5cGUgfHwgY2F0LmFic3RyYWN0aW9uVHlwZSB8fCAnJylcbiAgICAgIDogJydcbiAgICBydW5BdG9taWMoYFJlbmFtZSBcIiR7Y2F0Lm5hbWV9XCIgdG8gXCIke3RyaW1tZWR9XCJgLCAoKSA9PiB7XG4gICAgICBzdG9yZS51cGRhdGVTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShjYXRlZ29yeUlkLCB7XG4gICAgICAgIG5hbWU6IHRyaW1tZWQsXG4gICAgICAgIGFic3RyYWN0aW9uVHlwZVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgLyoqIFVwZGF0ZSBhIGNhdGVnb3J5J3MgYWJzdHJhY3Rpb24gdHlwZSAoYCcnYCB8IGAnYWdncmVnYXRpb24nYCB8IGAnc3BlY2lhbGl6YXRpb24nYCkuIElnbm9yZWQgb24gbGVhdmVzLiAqL1xuICBmdW5jdGlvbiBzZXRBYnN0cmFjdGlvblR5cGUoY2F0ZWdvcnlJZDogc3RyaW5nLCBhYnN0cmFjdGlvblR5cGU6IFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUpOiB2b2lkIHtcbiAgICBjb25zdCBjYXQgPSBnZXRDYXRlZ29yeShjYXRlZ29yeUlkKVxuICAgIGlmICghY2F0IHx8IChjYXQuY2hpbGRyZW4/Lmxlbmd0aCA/PyAwKSA9PT0gMCkgcmV0dXJuXG4gICAgY29uc3Qgbm9ybWFsaXplZCA9IGFic3RyYWN0aW9uVHlwZSA9PT0gJ2dlbmVyaWMnID8gJycgOiBhYnN0cmFjdGlvblR5cGVcbiAgICBydW5BdG9taWMoYFNldCBhYnN0cmFjdGlvbiB0eXBlIG9uIFwiJHtjYXQubmFtZX1cImAsICgpID0+IHtcbiAgICAgIHN0b3JlLnVwZGF0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHsgYWJzdHJhY3Rpb25UeXBlOiBub3JtYWxpemVkIH0pXG4gICAgfSlcbiAgfVxuXG4gIC8qKiBVcGRhdGUgYSBjYXRlZ29yeSdzIGdyb3VwaW5nIGNyaXRlcmlvbi4gSWdub3JlZCBvbiBsZWF2ZXMuICovXG4gIGZ1bmN0aW9uIHNldENyaXRlcmlvbihjYXRlZ29yeUlkOiBzdHJpbmcsIGNyaXRlcmlvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBpZiAoIWNhdCB8fCAoY2F0LmNoaWxkcmVuPy5sZW5ndGggPz8gMCkgPT09IDApIHJldHVyblxuICAgIHJ1bkF0b21pYyhgVXBkYXRlIGNyaXRlcmlvbiBvbiBcIiR7Y2F0Lm5hbWV9XCJgLCAoKSA9PiB7XG4gICAgICBzdG9yZS51cGRhdGVTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShjYXRlZ29yeUlkLCB7IGNyaXRlcmlvbiB9KVxuICAgIH0pXG4gIH1cblxuICAvKiogVXBkYXRlIGEgY2F0ZWdvcnkncyBub3RlLiAqL1xuICBmdW5jdGlvbiBzZXROb3RlKGNhdGVnb3J5SWQ6IHN0cmluZywgbm90ZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBydW5BdG9taWMoYFVwZGF0ZSBub3RlIG9uIFwiJHtjYXQ/Lm5hbWUgPz8gY2F0ZWdvcnlJZH1cImAsICgpID0+IHtcbiAgICAgIHN0b3JlLnVwZGF0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHsgbm90ZSB9KVxuICAgIH0pXG4gIH1cblxuICAvKiogVXBkYXRlIGNvbG9yIGFjcm9zcyBhbGwgY2F0ZWdvcmllcyBzaGFyaW5nIHRoZSBzYW1lIG5hbWUgaW4gdGhlIHByb2plY3QuICovXG4gIGZ1bmN0aW9uIHNldENhdGVnb3J5Q29sb3IoY2F0ZWdvcnlJZDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgY2F0ID0gZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgICBpZiAoIWNhdCkgcmV0dXJuXG4gICAgcnVuQXRvbWljKGBVcGRhdGUgY29sb3Igb24gXCIke2NhdC5uYW1lfVwiYCwgKCkgPT4ge1xuICAgICAgc3RvcmUudXBkYXRlU3luY2hyb25pY0NhdGVnb3J5Q29sb3IocHJvamVjdElkLnZhbHVlLCBjYXQubmFtZSwgY29sb3IpXG4gICAgfSlcbiAgfVxuXG4gIC8qKlxuICAgKiBUb2dnbGUgdGhlIHRyYWlsaW5nIGAvYCBjb250ZXh0dWFsaXplZCBjb25zaXN0ZW5jeSBtYXJrZXIgb24gYSBjYXRlZ29yeSBuYW1lLlxuICAgKiBSZWZ1c2VzIGFkZGluZyBgL2Agb24gYSByb290IGNhdGVnb3J5IChubyBwYXJlbnQgdG8gY29udGV4dHVhbGl6ZSBhZ2FpbnN0KS5cbiAgICovXG4gIGZ1bmN0aW9uIHRvZ2dsZUNvbnRleHR1YWxpemVkKGNhdGVnb3J5SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNhdCA9IGdldENhdGVnb3J5KGNhdGVnb3J5SWQpXG4gICAgaWYgKCFjYXQpIHJldHVyblxuICAgIGNvbnN0IG1hcmtlciA9IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LkNPTlRFWFRfTUFSS0VSXG4gICAgY29uc3QgaXNDb250ZXh0dWFsaXplZCA9IGNhdC5uYW1lLmVuZHNXaXRoKG1hcmtlcilcbiAgICBpZiAoIWlzQ29udGV4dHVhbGl6ZWQgJiYgIWNhdC5wYXJlbnRJZCkgcmV0dXJuXG4gICAgY29uc3QgbmV4dE5hbWUgPSBpc0NvbnRleHR1YWxpemVkXG4gICAgICA/IGNhdC5uYW1lLnNsaWNlKDAsIC1tYXJrZXIubGVuZ3RoKVxuICAgICAgOiBgJHtjYXQubmFtZX0ke21hcmtlcn1gXG4gICAgcmVuYW1lQ2F0ZWdvcnkoY2F0ZWdvcnlJZCwgbmV4dE5hbWUpXG4gIH1cblxuICAvKipcbiAgICogRGVsZXRlIGEgY2F0ZWdvcnkgKG9wdGlvbmFsbHkga2VlcGluZyBpdHMgY2hpbGRyZW4gYnkgcmVhdHRhY2hpbmcgdGhlbSksXG4gICAqIGFuZCBjbGVhciBzdGFsZSBgYWJzdHJhY3Rpb25UeXBlYC9gY3JpdGVyaW9uYCBpZiBpdHMgZm9ybWVyIHBhcmVudCBiZWNvbWVzIGEgbGVhZi5cbiAgICovXG4gIGZ1bmN0aW9uIGRlbGV0ZUNhdGVnb3J5KGNhdGVnb3J5SWQ6IHN0cmluZywgd2l0aENoaWxkcmVuOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgb2xkUGFyZW50SWQgPSBnZXRDYXRlZ29yeShjYXRlZ29yeUlkKT8ucGFyZW50SWQgPz8gbnVsbFxuICAgIHN0b3JlLmRlbGV0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHdpdGhDaGlsZHJlbilcbiAgICBjbGVhclN0YWxlTGVhZlJlbGF0aW9uRmllbGRzKG9sZFBhcmVudElkKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9XG5cbiAgLyoqIENoZWNrIHdoZXRoZXIgYHBvc3NpYmxlRGVzY2VuZGFudElkYCBpcyBpbnNpZGUgYGFuY2VzdG9ySWRgJ3Mgc3VidHJlZS4gKi9cbiAgZnVuY3Rpb24gaXNEZXNjZW5kYW50T2YocG9zc2libGVEZXNjZW5kYW50SWQ6IHN0cmluZywgYW5jZXN0b3JJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgbGV0IGN1cnNvciA9IGdldENhdGVnb3J5KHBvc3NpYmxlRGVzY2VuZGFudElkKVxuICAgIGNvbnN0IHZpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICAgIHdoaWxlIChjdXJzb3I/LnBhcmVudElkKSB7XG4gICAgICBpZiAoY3Vyc29yLnBhcmVudElkID09PSBhbmNlc3RvcklkKSByZXR1cm4gdHJ1ZVxuICAgICAgaWYgKHZpc2l0ZWQuaGFzKGN1cnNvci5wYXJlbnRJZCkpIGJyZWFrXG4gICAgICB2aXNpdGVkLmFkZChjdXJzb3IucGFyZW50SWQpXG4gICAgICBjdXJzb3IgPSBnZXRDYXRlZ29yeShjdXJzb3IucGFyZW50SWQpXG4gICAgfVxuICAgIHJldHVybiBmYWxzZVxuICB9XG5cbiAgLyoqXG4gICAqIFJlcGFyZW50IGBzb3VyY2VJZGAgdW5kZXIgYHRhcmdldFBhcmVudElkYCAob3IgcHJvbW90ZSB0byByb290IHdoZW5cbiAgICogYHRhcmdldFBhcmVudElkID09PSBudWxsYCksIGd1YXJkaW5nIGFnYWluc3Qgc2VsZi1sb29wcyBhbmQgY3ljbGVzLlxuICAgKi9cbiAgZnVuY3Rpb24gcmVwYXJlbnRDYXRlZ29yeShzb3VyY2VJZDogc3RyaW5nLCB0YXJnZXRQYXJlbnRJZDogc3RyaW5nIHwgbnVsbCk6IGJvb2xlYW4ge1xuICAgIGlmICghc291cmNlSWQgfHwgc291cmNlSWQgPT09IHRhcmdldFBhcmVudElkKSByZXR1cm4gZmFsc2VcbiAgICBjb25zdCBzb3VyY2UgPSBnZXRDYXRlZ29yeShzb3VyY2VJZClcbiAgICBpZiAoIXNvdXJjZSkgcmV0dXJuIGZhbHNlXG5cbiAgICBjb25zdCBvbGRQYXJlbnRJZCA9IHNvdXJjZS5wYXJlbnRJZCA/PyBudWxsXG5cbiAgICBpZiAodGFyZ2V0UGFyZW50SWQgPT09IG51bGwpIHtcbiAgICAgIGNvbnN0IG1vZGVsSWQgPSBhY3RpdmVNb2RlbElkLnZhbHVlXG4gICAgICBpZiAoIW1vZGVsSWQgfHwgc291cmNlLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQgPT09IG1vZGVsSWQpIHJldHVybiBmYWxzZVxuICAgICAgY29uc3QgbWFya2VyID0gU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuQ09OVEVYVF9NQVJLRVJcbiAgICAgIGNvbnN0IHBhdGNoOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBudWxsPiA9IHtcbiAgICAgICAgcGFyZW50SWQ6IG51bGwsXG4gICAgICAgIHNwZWNpZmljc3luY2hyb25pY21vZGVsSWQ6IG1vZGVsSWRcbiAgICAgIH1cbiAgICAgIGlmIChzb3VyY2UubmFtZS5lbmRzV2l0aChtYXJrZXIpKSB7XG4gICAgICAgIHBhdGNoWyduYW1lJ10gPSBzb3VyY2UubmFtZS5zbGljZSgwLCAtbWFya2VyLmxlbmd0aClcbiAgICAgIH1cbiAgICAgIHJ1bkF0b21pYyhgUHJvbW90ZSBcIiR7c291cmNlLm5hbWV9XCIgdG8gcm9vdGAsICgpID0+IHtcbiAgICAgICAgc3RvcmUudXBkYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoc291cmNlSWQsIHBhdGNoKVxuICAgICAgICBjbGVhclN0YWxlTGVhZlJlbGF0aW9uRmllbGRzKG9sZFBhcmVudElkKVxuICAgICAgfSlcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgaWYgKGlzRGVzY2VuZGFudE9mKHRhcmdldFBhcmVudElkLCBzb3VyY2VJZCkpIHtcbiAgICAgIHJldHVybiBmYWxzZVxuICAgIH1cbiAgICBpZiAoc291cmNlLnBhcmVudElkID09PSB0YXJnZXRQYXJlbnRJZCkge1xuICAgICAgcmV0dXJuIGZhbHNlXG4gICAgfVxuXG4gICAgY29uc3QgdGFyZ2V0ID0gZ2V0Q2F0ZWdvcnkodGFyZ2V0UGFyZW50SWQpXG4gICAgcnVuQXRvbWljKGBNb3ZlIFwiJHtzb3VyY2UubmFtZX1cIiB1bmRlciBcIiR7dGFyZ2V0Py5uYW1lID8/IHRhcmdldFBhcmVudElkfVwiYCwgKCkgPT4ge1xuICAgICAgc3RvcmUudXBkYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoc291cmNlSWQsIHtcbiAgICAgICAgc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZDogbnVsbCxcbiAgICAgICAgcGFyZW50SWQ6IHRhcmdldFBhcmVudElkXG4gICAgICB9KVxuICAgICAgY2xlYXJTdGFsZUxlYWZSZWxhdGlvbkZpZWxkcyhvbGRQYXJlbnRJZClcbiAgICB9KVxuICAgIHJldHVybiB0cnVlXG4gIH1cblxuICAvKipcbiAgICogSGFuZGxlIEhUTUw1IGRyYWctYW5kLWRyb3AgZnJvbSDOvFBNVCdzIGxlZnQgR2VuZXJpYyBTeW5jaHJvbmljIHNpZGViYXIsXG4gICAqIG90aGVyIGNhdGVnb3JpZXMsIG9yIHRoZSBpbnRlcnZpZXcgdHJhbnNjcmlwdCAoYHVwbXQvZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeWAsXG4gICAqIGB1cG10L3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5YCwgYHVwbXQvZGVzY3JpcHRlbWAsIGB1cG10L2Fubm90YXRpb25gLFxuICAgKiBgdXBtdC9zZWxlY3Rpb25gLCBgdXBtdC9jb2xvcmApLlxuICAgKlxuICAgKiAtIERyb3BwaW5nIG9udG8gYW4gZXhpc3RpbmcgY2F0ZWdvcnkgbm9kZSAoYHRhcmdldE5vZGVJZCAhPT0gbnVsbGApIGF0dGFjaGVzXG4gICAqICAgdGV4dCBqdXN0aWZpY2F0aW9ucyBvciBjcmVhdGVzIGEgY2hpbGQgY2F0ZWdvcnkgdW5kZXIgdGhhdCBub2RlLlxuICAgKiAtIERyb3BwaW5nIG9udG8gdGhlIGVtcHR5IGNhbnZhcyAoYHRhcmdldE5vZGVJZCA9PT0gbnVsbGApIGNyZWF0ZXMgYSBuZXcgcm9vdFxuICAgKiAgIGNhdGVnb3J5IGluIHRoZSBhY3RpdmUgU3BlY2lmaWMgU3luY2hyb25pYyBNb2RlbC5cbiAgICovXG4gIGZ1bmN0aW9uIGhhbmRsZUV4dGVybmFsRHJvcChcbiAgICB0eXBlOiBzdHJpbmcsXG4gICAgcGF5bG9hZDogc3RyaW5nLFxuICAgIHRhcmdldE5vZGVJZDogc3RyaW5nIHwgbnVsbFxuICApOiBib29sZWFuIHtcbiAgICBjb25zdCBtb2RlbElkID0gYWN0aXZlTW9kZWxJZC52YWx1ZVxuICAgIGlmICghbW9kZWxJZCkgcmV0dXJuIGZhbHNlXG4gICAgY29uc3Qgd2hlcmUgPSB0YXJnZXROb2RlSWQgPyBgaW46JHt0YXJnZXROb2RlSWR9YCA6IGBpbm1vZGVsOiR7bW9kZWxJZH1gXG5cbiAgICBpZiAodHlwZSA9PT0gJ2dlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnknKSB7XG4gICAgICBjb25zdCBjbGVhbk5hbWUgPSBzdHJpcENvbnRleHRGcm9tTmFtZShwYXlsb2FkKVxuICAgICAgaWYgKCFjbGVhbk5hbWUpIHJldHVybiBmYWxzZVxuICAgICAgcnVuQXRvbWljKGBJbnN0YW50aWF0ZSBnZW5lcmljIGNhdGVnb3J5IFwiJHtjbGVhbk5hbWV9XCJgLCAoKSA9PiB7XG4gICAgICAgIHN0b3JlLmFkZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KFxuICAgICAgICAgIGNsZWFuTmFtZSxcbiAgICAgICAgICBtb2RlbElkLFxuICAgICAgICAgIHdoZXJlLFxuICAgICAgICAgIG51bGwsXG4gICAgICAgICAgJydcbiAgICAgICAgKVxuICAgICAgfSlcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgaWYgKHR5cGUgPT09ICdzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeScpIHtcbiAgICAgIGNvbnN0IHNvdXJjZSA9IGdldENhdGVnb3J5KHBheWxvYWQpXG4gICAgICBpZiAoIXNvdXJjZSkgcmV0dXJuIGZhbHNlXG4gICAgICBydW5BdG9taWMoYENvcHkgY2F0ZWdvcnkgXCIke3NvdXJjZS5uYW1lfVwiYCwgKCkgPT4ge1xuICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShcbiAgICAgICAgICBzb3VyY2UubmFtZSxcbiAgICAgICAgICBtb2RlbElkLFxuICAgICAgICAgIHdoZXJlLFxuICAgICAgICAgIG51bGwsXG4gICAgICAgICAgJydcbiAgICAgICAgKVxuICAgICAgfSlcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgaWYgKHR5cGUgPT09ICdkZXNjcmlwdGVtJykge1xuICAgICAgY29uc3QgZGVzY3JpcHRlbSA9IHN0b3JlLmdldERlc2NyaXB0ZW0ocGF5bG9hZClcbiAgICAgIGlmICghZGVzY3JpcHRlbSkgcmV0dXJuIGZhbHNlXG4gICAgICBpZiAodGFyZ2V0Tm9kZUlkKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGdldENhdGVnb3J5KHRhcmdldE5vZGVJZClcbiAgICAgICAgcnVuQXRvbWljKGBBdHRhY2ggZGVzY3JpcHRlbSB0byBcIiR7dGFyZ2V0Py5uYW1lID8/IHRhcmdldE5vZGVJZH1cImAsICgpID0+IHtcbiAgICAgICAgICBzdG9yZS5hZGRUZXh0U2VsZWN0aW9uVG9TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShkZXNjcmlwdGVtLnRvSlNPTigpLCB0YXJnZXROb2RlSWQpXG4gICAgICAgICAgc3RvcmUuZGVsZXRlRGVzY3JpcHRlbShwYXlsb2FkKVxuICAgICAgICB9KVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgbmV3TmFtZSA9IGlzdG9yZS5uZXdTU0NJZCgpXG4gICAgICAgIHJ1bkF0b21pYyhgQ3JlYXRlIGNhdGVnb3J5IFwiJHtuZXdOYW1lfVwiIGZyb20gZGVzY3JpcHRlbWAsICgpID0+IHtcbiAgICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShuZXdOYW1lLCBtb2RlbElkLCB3aGVyZSwgZGVzY3JpcHRlbS50b0pTT04oKSlcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgaWYgKHR5cGUgPT09ICdhbm5vdGF0aW9uJykge1xuICAgICAgY29uc3QgYW5ub3RhdGlvbiA9IHN0b3JlLmdldEFubm90YXRpb24ocGF5bG9hZClcbiAgICAgIGlmICghYW5ub3RhdGlvbikgcmV0dXJuIGZhbHNlXG4gICAgICBpZiAodGFyZ2V0Tm9kZUlkKSB7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGdldENhdGVnb3J5KHRhcmdldE5vZGVJZClcbiAgICAgICAgcnVuQXRvbWljKGBBdHRhY2ggYW5ub3RhdGlvbiB0byBcIiR7dGFyZ2V0Py5uYW1lID8/IHRhcmdldE5vZGVJZH1cImAsICgpID0+IHtcbiAgICAgICAgICBzdG9yZS5hZGRUZXh0U2VsZWN0aW9uVG9TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShhbm5vdGF0aW9uLnRvSlNPTigpLCB0YXJnZXROb2RlSWQpXG4gICAgICAgIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZXdOYW1lID0gaXN0b3JlLm5ld1NTQ0lkKClcbiAgICAgICAgcnVuQXRvbWljKGBDcmVhdGUgY2F0ZWdvcnkgXCIke25ld05hbWV9XCIgZnJvbSBhbm5vdGF0aW9uYCwgKCkgPT4ge1xuICAgICAgICAgIHN0b3JlLmFkZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KG5ld05hbWUsIG1vZGVsSWQsIHdoZXJlLCBhbm5vdGF0aW9uLnRvSlNPTigpKVxuICAgICAgICB9KVxuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWVcbiAgICB9XG5cbiAgICBpZiAodHlwZSA9PT0gJ3NlbGVjdGlvbicpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHNlbGVjdGlvbiA9IEpTT04ucGFyc2UocGF5bG9hZClcbiAgICAgICAgaWYgKCFzZWxlY3Rpb24pIHJldHVybiBmYWxzZVxuICAgICAgICBpZiAodGFyZ2V0Tm9kZUlkKSB7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0ID0gZ2V0Q2F0ZWdvcnkodGFyZ2V0Tm9kZUlkKVxuICAgICAgICAgIHJ1bkF0b21pYyhgQXR0YWNoIHRleHQgc2VsZWN0aW9uIHRvIFwiJHt0YXJnZXQ/Lm5hbWUgPz8gdGFyZ2V0Tm9kZUlkfVwiYCwgKCkgPT4ge1xuICAgICAgICAgICAgc3RvcmUuYWRkVGV4dFNlbGVjdGlvblRvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoc2VsZWN0aW9uLCB0YXJnZXROb2RlSWQpXG4gICAgICAgICAgfSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBuZXdOYW1lID0gaXN0b3JlLm5ld1NTQ0lkKClcbiAgICAgICAgICBydW5BdG9taWMoYENyZWF0ZSBjYXRlZ29yeSBcIiR7bmV3TmFtZX1cIiBmcm9tIHRleHQgc2VsZWN0aW9uYCwgKCkgPT4ge1xuICAgICAgICAgICAgc3RvcmUuYWRkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkobmV3TmFtZSwgbW9kZWxJZCwgd2hlcmUsIHNlbGVjdGlvbilcbiAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNvbnNvbGUud2FybignQ2Fubm90IHBhcnNlIGRyb3BwZWQgdGV4dCBzZWxlY3Rpb246JywgZSlcbiAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHR5cGUgPT09ICdjb2xvcicgJiYgdGFyZ2V0Tm9kZUlkKSB7XG4gICAgICBzZXRDYXRlZ29yeUNvbG9yKHRhcmdldE5vZGVJZCwgcGF5bG9hZClcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldENhdGVnb3J5LFxuICAgIGdldFByb3Bvc2VkQ2hpbGRyZW4sXG4gICAgZ2V0UHJvcG9zZWRQYXJlbnRzLFxuICAgIGdldEtub3duQ2F0ZWdvcnlOYW1lcyxcbiAgICBjcmVhdGVSb290Q2F0ZWdvcnksXG4gICAgY3JlYXRlQ2hpbGRDYXRlZ29yeSxcbiAgICBjcmVhdGVQYXJlbnRDYXRlZ29yeSxcbiAgICByZW5hbWVDYXRlZ29yeSxcbiAgICBzZXRBYnN0cmFjdGlvblR5cGUsXG4gICAgc2V0Q3JpdGVyaW9uLFxuICAgIHNldE5vdGUsXG4gICAgc2V0Q2F0ZWdvcnlDb2xvcixcbiAgICB0b2dnbGVDb250ZXh0dWFsaXplZCxcbiAgICBkZWxldGVDYXRlZ29yeSxcbiAgICByZXBhcmVudENhdGVnb3J5LFxuICAgIGhhbmRsZUV4dGVybmFsRHJvcFxuICB9XG59XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBGbG9hdGluZyBpbnRlcmFjdGl2ZSBjb250ZXh0IG1lbnUgZm9yIFNwZWNpZmljIFN5bmNocm9uaWMgTW9kZWwgZWRpdGluZ1xuICAgIG9uIHRvcCBvZiBgU3luY2hyb25pY1N2Z0dyYXBoYC4gU3VwcG9ydHMgYm90aCBub2RlIG1lbnVzIChyZW5hbWUsIGFkZCBjaGlsZCxcbiAgICBjcmVhdGUgcGFyZW50LCBhYnN0cmFjdGlvbiB0eXBlLCBjcml0ZXJpb24sIG5vdGUsIGNvbG9yLCBjb250ZXh0dWFsaXplIGAvYCxcbiAgICBwcm9tb3RlIHRvIHJvb3QsIGRlbGV0ZSkgYW5kIHJlbGF0aW9uIG1lbnVzIChhYnN0cmFjdGlvbiB0eXBlLCBjcml0ZXJpb24sXG4gICAgYWRkIGNoaWxkKS5cbiAgLS0+XG4gIDxUZWxlcG9ydCB0bz1cImJvZHlcIj5cbiAgICA8ZGl2XG4gICAgICB2LWlmPVwibW9kZWxWYWx1ZVwiXG4gICAgICBjbGFzcz1cInNnLWN0eC1iYWNrZHJvcFwiXG4gICAgICBAY2xpY2s9XCJjbG9zZVwiXG4gICAgICBAY29udGV4dG1lbnUucHJldmVudD1cImNsb3NlXCJcbiAgICA+XG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzPVwic2ctY3R4LW1lbnVcIlxuICAgICAgICA6c3R5bGU9XCJtZW51U3R5bGVcIlxuICAgICAgICBAY2xpY2suc3RvcFxuICAgICAgPlxuICAgICAgICA8IS0tIEhlYWRlciAtLT5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNnLWN0eC1oZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgOm5hbWU9XCJ0YXJnZXRLaW5kID09PSAnbm9kZScgPyAnbWRpLWFscGhhLXMtYm94LW91dGxpbmUnIDogJ21kaS12ZWN0b3ItcG9seWxpbmUnXCJcbiAgICAgICAgICAgICAgc2l6ZT1cIjE1cHhcIlxuICAgICAgICAgICAgICBjbGFzcz1cInEtbXIteHMgdGV4dC1wcmltYXJ5XCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNnLWN0eC10aXRsZSBlbGxpcHNpc1wiPnt7IHRhcmdldFRpdGxlIH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxxLWJ0biBmbGF0IGRlbnNlIHJvdW5kIHNpemU9XCJ4c1wiIGljb249XCJtZGktY2xvc2VcIiBAY2xpY2s9XCJjbG9zZVwiIC8+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDwhLS0gRXJyb3IgYmFubmVyICYgZGlyZWN0IGxpbmsgdG8gU3luY2hyb25pYyBPcmdhbml6ZXIgd2hlbiBjb25zaXN0ZW5jeSBpc3N1ZXMgZXhpc3QgLS0+XG4gICAgICAgIDxkaXYgdi1pZj1cImVycm9ycyAmJiBlcnJvcnMubGVuZ3RoID4gMFwiIGNsYXNzPVwic2ctY3R4LWVycm9yLWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZy1jdHgtZXJyb3ItdGl0bGUgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCI+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxlcnQtY2lyY2xlLW91dGxpbmVcIiBzaXplPVwiMTRweFwiIGNsYXNzPVwicS1tci14c1wiIC8+XG4gICAgICAgICAgICA8c3Bhbj57eyB0KCdzeW5jaHJvbmljU3ZnLmVycm9yQmFubmVyVGl0bGUnKSB9fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHYtZm9yPVwiKGVyciwgaWR4KSBpbiBlcnJvcnMuc2xpY2UoMCwgMilcIiA6a2V5PVwiaWR4XCIgY2xhc3M9XCJzZy1jdHgtZXJyb3ItbXNnXCI+XG4gICAgICAgICAgICB7eyBlcnIgfX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgY29sb3I9XCJuZWdhdGl2ZVwiXG4gICAgICAgICAgICBpY29uPVwibWRpLWZpbGUtdHJlZS1vdXRsaW5lXCJcbiAgICAgICAgICAgIGNsYXNzPVwiZnVsbC13aWR0aCBxLW10LXhzXCJcbiAgICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcuaW5zcGVjdEluT3JnYW5pemVyJylcIlxuICAgICAgICAgICAgQGNsaWNrPVwiZW1pdEFuZENsb3NlKCdvcGVuSW5Pcmdhbml6ZXInKVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPHEtbGlzdCB2LWlmPVwiIXJlYWRvbmx5XCIgZGVuc2UgY2xhc3M9XCJzZy1jdHgtbGlzdFwiPlxuICAgICAgICAgIDwhLS0gTk9ERS1PTkxZOiBSZW5hbWUgLS0+XG4gICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgdi1pZj1cInRhcmdldEtpbmQgPT09ICdub2RlJ1wiXG4gICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgIEBjbGljaz1cImVtaXRBbmRDbG9zZSgncmVuYW1lJylcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJzZy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1wZW5jaWwtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgLz5cbiAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+e3sgdCgnc3luY2hyb25pY1N2Zy5hY3Rpb25SZW5hbWUnKSB9fTwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICA8IS0tIEFkZCBjaGlsZCAod2l0aCBnZW5lcmljIHN1Z2dlc3Rpb25zIHN1Ym1lbnUpIC0tPlxuICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIEBjbGljaz1cImVtaXRBbmRDbG9zZSgnYWRkQ2hpbGQnLCAnJylcIj5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJzZy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1wbHVzLWNpcmNsZS1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj57eyB0KCdzeW5jaHJvbmljU3ZnLmFjdGlvbkFkZENoaWxkJykgfX08L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1pZj1cInByb3Bvc2VkQ2hpbGRyZW4ubGVuZ3RoID4gMFwiXG4gICAgICAgICAgICBjbGFzcz1cInNnLWN0eC1zdWdnZXN0aW9ucyBxLXB4LXNtIHEtcGIteHNcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZy1jdHgtc2VjdGlvbi1sYWJlbFwiPnt7IHQoJ3N5bmNocm9uaWNTdmcuc3VnZ2VzdGVkQ2hpbGRyZW4nKSB9fTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBxLWd1dHRlci14cyBxLW10LXhzXCI+XG4gICAgICAgICAgICAgIDxxLWNoaXBcbiAgICAgICAgICAgICAgICB2LWZvcj1cIm9wdCBpbiBwcm9wb3NlZENoaWxkcmVuLnNsaWNlKDAsIDYpXCJcbiAgICAgICAgICAgICAgICA6a2V5PVwib3B0LmxhYmVsXCJcbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgY29sb3I9XCJibHVlLTFcIlxuICAgICAgICAgICAgICAgIHRleHQtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0QW5kQ2xvc2UoJ2FkZENoaWxkJywgb3B0Lm5hbWUpXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICsge3sgb3B0Lm5hbWUgfX1cbiAgICAgICAgICAgICAgPC9xLWNoaXA+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDwhLS0gTk9ERS1PTkxZOiBDcmVhdGUgcGFyZW50IChmb3Igcm9vdCkgd2l0aCBTdWdnZXN0ZWQgUGFyZW50cywgb3IgUHJvbW90ZSB0byByb290IChmb3IgY2hpbGQpIC0tPlxuICAgICAgICAgIDx0ZW1wbGF0ZSB2LWlmPVwidGFyZ2V0S2luZCA9PT0gJ25vZGUnICYmIGlzUm9vdFwiPlxuICAgICAgICAgICAgPHEtaXRlbSBjbGlja2FibGUgQGNsaWNrPVwiZW1pdEFuZENsb3NlKCdjcmVhdGVQYXJlbnQnLCAnJylcIj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cInNnLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYXJyb3ctdXAtYm9sZC1ib3gtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgLz5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPnt7IHQoJ3N5bmNocm9uaWNTdmcuYWN0aW9uQ3JlYXRlUGFyZW50JykgfX08L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgdi1pZj1cInByb3Bvc2VkUGFyZW50cyAmJiBwcm9wb3NlZFBhcmVudHMubGVuZ3RoID4gMFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwic2ctY3R4LXN1Z2dlc3Rpb25zIHEtcHgtc20gcS1wYi14c1wiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZy1jdHgtc2VjdGlvbi1sYWJlbFwiPnt7IHQoJ3N5bmNocm9uaWNTdmcuc3VnZ2VzdGVkUGFyZW50cycpIH19PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgcS1ndXR0ZXIteHMgcS1tdC14c1wiPlxuICAgICAgICAgICAgICAgIDxxLWNoaXBcbiAgICAgICAgICAgICAgICAgIHYtZm9yPVwib3B0IGluIHByb3Bvc2VkUGFyZW50cy5zbGljZSgwLCA2KVwiXG4gICAgICAgICAgICAgICAgICA6a2V5PVwib3B0LmxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICBjb2xvcj1cImluZGlnby0xXCJcbiAgICAgICAgICAgICAgICAgIHRleHQtY29sb3I9XCJpbmRpZ28tOVwiXG4gICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0QW5kQ2xvc2UoJ2NyZWF0ZVBhcmVudCcsIG9wdC5uYW1lKVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAg4oaRIHt7IG9wdC5uYW1lIH19XG4gICAgICAgICAgICAgICAgPC9xLWNoaXA+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgICAgIDxxLWl0ZW1cbiAgICAgICAgICAgIHYtaWY9XCJ0YXJnZXRLaW5kID09PSAnbm9kZScgJiYgIWlzUm9vdFwiXG4gICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgIEBjbGljaz1cImVtaXRBbmRDbG9zZSgncHJvbW90ZVJvb3QnKVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cInNnLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWFycm93LWNvbGxhcHNlLXJpZ2h0XCIgc2l6ZT1cIjE2cHhcIiAvPlxuICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj57eyB0KCdzeW5jaHJvbmljU3ZnLmFjdGlvblByb21vdGVSb290JykgfX08L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgPCEtLSBSRUxBVElPTi1PTkxZOiBBYnN0cmFjdGlvbiBUeXBlICYgQ3JpdGVyaW9uIChuZXZlciBzaG93biBpbiBjYXRlZ29yeSBtZW51KSAtLT5cbiAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cInRhcmdldEtpbmQgPT09ICdyZWxhdGlvbidcIj5cbiAgICAgICAgICAgIDxxLXNlcGFyYXRvciBjbGFzcz1cInEtbXkteHNcIiAvPlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2ctY3R4LXNlY3Rpb24tbGFiZWwgcS1weC1zbSBxLXB0LXhzXCI+XG4gICAgICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcuYWJzdHJhY3Rpb25UeXBlU2VjdGlvbicpIH19XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgcS1weC1zbSBxLXB5LXhzIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgOnVuZWxldmF0ZWQ9XCJhYnN0cmFjdGlvblR5cGUgPT09ICcnIHx8IGFic3RyYWN0aW9uVHlwZSA9PT0gJ2dlbmVyaWMnXCJcbiAgICAgICAgICAgICAgICA6b3V0bGluZT1cImFic3RyYWN0aW9uVHlwZSAhPT0gJycgJiYgYWJzdHJhY3Rpb25UeXBlICE9PSAnZ2VuZXJpYydcIlxuICAgICAgICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5hYnNHZW5lcmljJylcIlxuICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXRBbmRDbG9zZSgnc2V0QWJzdHJhY3Rpb24nLCAnJylcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgIDp1bmVsZXZhdGVkPVwiYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXCJcbiAgICAgICAgICAgICAgICA6b3V0bGluZT1cImFic3RyYWN0aW9uVHlwZSAhPT0gJ2FnZ3JlZ2F0aW9uJ1wiXG4gICAgICAgICAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLmFic0FnZ3JlZ2F0aW9uJylcIlxuICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXRBbmRDbG9zZSgnc2V0QWJzdHJhY3Rpb24nLCAnYWdncmVnYXRpb24nKVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgOnVuZWxldmF0ZWQ9XCJhYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbidcIlxuICAgICAgICAgICAgICAgIDpvdXRsaW5lPVwiYWJzdHJhY3Rpb25UeXBlICE9PSAnc3BlY2lhbGl6YXRpb24nXCJcbiAgICAgICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcuYWJzU3BlY2lhbGl6YXRpb24nKVwiXG4gICAgICAgICAgICAgICAgQGNsaWNrPVwiZW1pdEFuZENsb3NlKCdzZXRBYnN0cmFjdGlvbicsICdzcGVjaWFsaXphdGlvbicpXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8cS1pdGVtIGNsaWNrYWJsZSBAY2xpY2s9XCJlbWl0QW5kQ2xvc2UoJ2VkaXRDcml0ZXJpb24nKVwiPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwic2ctY3R4LWF2YXRhclwiPlxuICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS10YWctdGV4dC1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiAvPlxuICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPHNwYW4+e3sgdCgnc3luY2hyb25pY1N2Zy5hY3Rpb25Dcml0ZXJpb24nKSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiB2LWlmPVwiY3JpdGVyaW9uXCIgY2xhc3M9XCJzZy1jdHgtc3ViIGVsbGlwc2lzXCI+4oCce3sgY3JpdGVyaW9uIH194oCdPC9zcGFuPlxuICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgICAgIDwhLS0gTk9ERS1PTkxZOiBOb3RlICh1c2luZyBleGlzdGluZyBjb21tZW50IGljb24pLCBDb250ZXh0dWFsaXplLCBEZWxldGUgKENvbG9yIG1vdmVkIHRvIGRpcmVjdCBicnVzaCBpY29uKSAtLT5cbiAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cInRhcmdldEtpbmQgPT09ICdub2RlJ1wiPlxuICAgICAgICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14c1wiIC8+XG5cbiAgICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIEBjbGljaz1cImVtaXRBbmRDbG9zZSgnZWRpdE5vdGUnKVwiPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwic2ctY3R4LWF2YXRhclwiPlxuICAgICAgICAgICAgICAgIDxxLWljb24gOm5hbWU9XCJub3RlID8gJ21kaS1jaGF0JyA6ICdtZGktY2hhdC1vdXRsaW5lJ1wiIHNpemU9XCIxNnB4XCIgLz5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgIDxzcGFuPnt7IHQoJ3N5bmNocm9uaWNTdmcuYWN0aW9uTm90ZScpIH19PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJub3RlXCIgY2xhc3M9XCJzZy1jdHgtc3ViIGVsbGlwc2lzXCI+e3sgbm90ZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgIHYtaWY9XCIhaXNSb290IHx8IGlzQ29udGV4dHVhbGl6ZWRcIlxuICAgICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgICAgQGNsaWNrPVwiZW1pdEFuZENsb3NlKCd0b2dnbGVDb250ZXh0dWFsaXplZCcpXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cInNnLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktc2xhc2gtZm9yd2FyZFwiIHNpemU9XCIxNnB4XCIgLz5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgIHt7XG4gICAgICAgICAgICAgICAgICBpc0NvbnRleHR1YWxpemVkXG4gICAgICAgICAgICAgICAgICAgID8gdCgnc3luY2hyb25pY1N2Zy5hY3Rpb25TdGFuZGFyZENoZWNrJylcbiAgICAgICAgICAgICAgICAgICAgOiB0KCdzeW5jaHJvbmljU3ZnLmFjdGlvbkNvbnRleHR1YWxpemVkQ2hlY2snKVxuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14c1wiIC8+XG5cbiAgICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIGNsYXNzPVwidGV4dC1uZWdhdGl2ZVwiIEBjbGljaz1cImVtaXRBbmRDbG9zZSgnZGVsZXRlT25seScpXCI+XG4gICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgY2xhc3M9XCJzZy1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWRlbGV0ZS1vdXRsaW5lXCIgc2l6ZT1cIjE2cHhcIiBjb2xvcj1cIm5lZ2F0aXZlXCIgLz5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPnt7IHQoJ3N5bmNocm9uaWNTdmcuYWN0aW9uRGVsZXRlT25seScpIH19PC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgIHYtaWY9XCJoYXNDaGlsZHJlblwiXG4gICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICBjbGFzcz1cInRleHQtbmVnYXRpdmVcIlxuICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0QW5kQ2xvc2UoJ2RlbGV0ZVdpdGhDaGlsZHJlbicpXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cInNnLWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZGVsZXRlLXN3ZWVwLW91dGxpbmVcIiBzaXplPVwiMTZweFwiIGNvbG9yPVwibmVnYXRpdmVcIiAvPlxuICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+e3sgdCgnc3luY2hyb25pY1N2Zy5hY3Rpb25EZWxldGVXaXRoQ2hpbGRyZW4nKSB9fTwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICA8L3EtbGlzdD5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L1RlbGVwb3J0PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7IFByb3Bvc2VkQ2hpbGRPcHRpb24gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlU3luY2hyb25pY1N2Z0VkaXRpbmcnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1N5bmNocm9uaWNTdmdDb250ZXh0TWVudSdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICBtb2RlbFZhbHVlOiBib29sZWFuXG4gIHg6IG51bWJlclxuICB5OiBudW1iZXJcbiAgdGFyZ2V0S2luZDogJ25vZGUnIHwgJ3JlbGF0aW9uJ1xuICB0YXJnZXRUaXRsZTogc3RyaW5nXG4gIGlzUm9vdDogYm9vbGVhblxuICBoYXNDaGlsZHJlbjogYm9vbGVhblxuICBpc0NvbnRleHR1YWxpemVkOiBib29sZWFuXG4gIGFic3RyYWN0aW9uVHlwZTogU3luY2hyb25pY0Fic3RyYWN0aW9uVHlwZVxuICBjcml0ZXJpb246IHN0cmluZ1xuICBub3RlOiBzdHJpbmdcbiAgcHJvcG9zZWRDaGlsZHJlbjogUHJvcG9zZWRDaGlsZE9wdGlvbltdXG4gIHByb3Bvc2VkUGFyZW50cz86IFByb3Bvc2VkQ2hpbGRPcHRpb25bXVxuICBlcnJvcnM/OiBzdHJpbmdbXVxuICByZWFkb25seT86IGJvb2xlYW5cbn0+KClcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd1cGRhdGU6bW9kZWxWYWx1ZScsIHZhbHVlOiBib29sZWFuKTogdm9pZFxuICAoZTogJ2FjdGlvbicsIGFjdGlvbk5hbWU6IHN0cmluZywgcGF5bG9hZD86IHN0cmluZyk6IHZvaWRcbn0+KClcblxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IG1lbnVTdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgbWVudVcgPSAyNjRcbiAgY29uc3QgbWVudUggPSBwcm9wcy50YXJnZXRLaW5kID09PSAnbm9kZScgPyA0MDAgOiAyMTBcbiAgY29uc3QgbGVmdCA9IE1hdGgubWF4KDgsIE1hdGgubWluKHdpbmRvdy5pbm5lcldpZHRoIC0gbWVudVcgLSA4LCBwcm9wcy54KSlcbiAgY29uc3QgdG9wID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gbWVudUggLSA4LCBwcm9wcy55KSlcbiAgcmV0dXJuIHtcbiAgICBsZWZ0OiBgJHtsZWZ0fXB4YCxcbiAgICB0b3A6IGAke3RvcH1weGBcbiAgfVxufSlcblxuZnVuY3Rpb24gY2xvc2UoKTogdm9pZCB7XG4gIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgZmFsc2UpXG59XG5cbmZ1bmN0aW9uIGVtaXRBbmRDbG9zZShhY3Rpb25OYW1lOiBzdHJpbmcsIHBheWxvYWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgZW1pdCgnYWN0aW9uJywgYWN0aW9uTmFtZSwgcGF5bG9hZClcbiAgY2xvc2UoKVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uc2ctY3R4LWJhY2tkcm9wIHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICBpbnNldDogMDtcbiAgei1pbmRleDogOTk5ODtcbn1cblxuLnNnLWN0eC1tZW51IHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICB3aWR0aDogMjY0cHg7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm94LXNoYWRvdzogMCAxMHB4IDI4cHggcmdiYSgxNSwgMjMsIDQyLCAwLjIpO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBmb250LXNpemU6IDEyLjVweDtcbn1cblxuLnNnLWN0eC1oZWFkZXIge1xuICBwYWRkaW5nOiA2cHggOHB4IDZweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbn1cblxuLnNnLWN0eC10aXRsZSB7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6ICMwZjE3MmE7XG59XG5cbi5zZy1jdHgtbGlzdCB7XG4gIHBhZGRpbmc6IDRweCAwO1xufVxuXG4uc2ctY3R4LWVycm9yLWJveCB7XG4gIHBhZGRpbmc6IDdweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2ZlY2FjYTtcbiAgY29sb3I6ICM5OTFiMWI7XG59XG5cbi5zZy1jdHgtZXJyb3ItdGl0bGUge1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiAjYjkxYzFjO1xufVxuXG4uc2ctY3R4LWVycm9yLW1zZyB7XG4gIGZvbnQtc2l6ZTogMTAuNXB4O1xuICBsaW5lLWhlaWdodDogMS4zO1xuICBtYXJnaW4tdG9wOiAycHg7XG4gIGNvbG9yOiAjN2YxZDFkO1xufVxuXG4uc2ctY3R4LWF2YXRhciB7XG4gIG1pbi13aWR0aDogMjhweDtcbn1cblxuLnNnLWN0eC1zZWN0aW9uLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMHB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICBsZXR0ZXItc3BhY2luZzogMC4wNGVtO1xuICBjb2xvcjogIzY0NzQ4Yjtcbn1cblxuLnNnLWN0eC1zdWIge1xuICBkaXNwbGF5OiBibG9jaztcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjNjQ3NDhiO1xuICBtYXgtd2lkdGg6IDE5MHB4O1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIENhdGVnb3J5IHJlbmFtZSBkaWFsb2cgd2l0aCBkaXJlY3QgYWNjZXNzIHRvIHRoZSBwcm9qZWN0J3MgR2VuZXJpY1xuICAgIFN5bmNocm9uaWMgaGllcmFyY2h5IHRyZWUgKG5vdCBqdXN0IGEgZmxhdCBsaXN0KS4gVHlwaW5nIGZpbHRlcnMgdGhlIHRyZWVcbiAgICBsaXZlOyBjbGlja2luZyBhIG5vZGUgZmlsbHMgdGhlIGlucHV0OyBkb3VibGUtY2xpY2tpbmcgdmFsaWRhdGVzIGltbWVkaWF0ZWx5LlxuICAtLT5cbiAgPHEtZGlhbG9nXG4gICAgOm1vZGVsLXZhbHVlPVwibW9kZWxWYWx1ZVwiXG4gICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cImVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgJGV2ZW50KVwiXG4gID5cbiAgICA8cS1jYXJkIGNsYXNzPVwicmVuYW1lLXRyZWUtZGlhbG9nXCI+XG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLXB5LXNtIHEtcHgtbWQgYmctZ3JleS0xXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1zdWJ0aXRsZTIgdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcucmVuYW1lRGlhbG9nVGl0bGUnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxxLWJ0biBmbGF0IGRlbnNlIHJvdW5kIHNpemU9XCJ4c1wiIGljb249XCJtZGktY2xvc2VcIiBAY2xpY2s9XCJjbG9zZVwiIC8+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJxLXB0LXNtIHEtcGIteHNcIj5cbiAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICByZWY9XCJpbnB1dFJlZlwiXG4gICAgICAgICAgdi1tb2RlbD1cImRyYWZ0TmFtZVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGF1dG9mb2N1c1xuICAgICAgICAgIGNsZWFyYWJsZVxuICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcucmVuYW1lRGlhbG9nUGxhY2Vob2xkZXInKVwiXG4gICAgICAgICAgQGZvY3VzPVwib25JbnB1dEZvY3VzXCJcbiAgICAgICAgICBAY2xlYXI9XCJvbkNsZWFySW5wdXRcIlxuICAgICAgICAgIEBrZXl1cC5lbnRlcj1cImNvbmZpcm1cIlxuICAgICAgICA+XG4gICAgICAgICAgPHRlbXBsYXRlICNwcmVwZW5kPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWFscGhhLXMtYm94LW91dGxpbmVcIiBzaXplPVwiMThweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgPC9xLWlucHV0PlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPCEtLSBHZW5lcmljIFN5bmNocm9uaWMgSGllcmFyY2h5IFRyZWUgLS0+XG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJxLXB0LXhzIHEtcGItc21cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRyZWUtY2FwdGlvbiByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLW1iLXhzXCI+XG4gICAgICAgICAgPHNwYW4+e3sgdCgnc3luY2hyb25pY1N2Zy5nZW5lcmljVHJlZUJyb3dzZScpIH19PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ncmV5LTZcIj57eyBmbGF0VHJlZVJvd3MubGVuZ3RoIH19PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpYy10cmVlLXNjcm9sbFwiPlxuICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgIHYtaWY9XCJmbGF0VHJlZVJvd3MubGVuZ3RoID09PSAwXCJcbiAgICAgICAgICAgIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS02IHEtcGEtc20gdGV4dC1jZW50ZXJcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcubm9UcmVlTWF0Y2hlcycpIH19XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1mb3I9XCJyb3cgaW4gZmxhdFRyZWVSb3dzXCJcbiAgICAgICAgICAgIDprZXk9XCJyb3cua2V5XCJcbiAgICAgICAgICAgIGNsYXNzPVwidHJlZS1yb3cgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCJcbiAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLXNlbGVjdGVkJzogcm93LmNsZWFuTmFtZSA9PT0gZHJhZnROYW1lLnRyaW0oKSB9XCJcbiAgICAgICAgICAgIDpzdHlsZT1cInsgcGFkZGluZ0xlZnQ6IGAke3Jvdy5kZXB0aCAqIDE2ICsgNn1weGAgfVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJzZWxlY3RSb3cocm93LmNsZWFuTmFtZSlcIlxuICAgICAgICAgICAgQGRibGNsaWNrPVwic2VsZWN0QW5kQ29uZmlybShyb3cuY2xlYW5OYW1lKVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHNwYW4gdi1pZj1cInJvdy5kZXB0aCA+IDBcIiBjbGFzcz1cInRyZWUtYnJhbmNoXCI+4pSUPC9zcGFuPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWFscGhhLXMtYm94XCIgc2l6ZT1cIjE0cHhcIiBjbGFzcz1cInEtbXIteHMgdGV4dC1ncmV5LThcIiAvPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0cmVlLWxhYmVsIGVsbGlwc2lzXCI+e3sgcm93LmNsZWFuTmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJyb3cuc3ltYm9sXCIgY2xhc3M9XCJ0cmVlLXN5bSBxLW1sLXhzXCI+e3sgcm93LnN5bWJvbCB9fTwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8c3BhbiB2LWlmPVwicm93LmNvdW50ID4gMFwiIGNsYXNzPVwidHJlZS1jb3VudFwiPnt7IHJvdy5jb3VudCB9fcOXPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG5cbiAgICAgIDxxLWNhcmQtYWN0aW9ucyBhbGlnbj1cInJpZ2h0XCIgY2xhc3M9XCJxLXB4LW1kIHEtcGItc21cIj5cbiAgICAgICAgPHEtYnRuIGZsYXQgbm8tY2FwcyA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLmNhbmNlbCcpXCIgQGNsaWNrPVwiY2xvc2VcIiAvPlxuICAgICAgICA8cS1idG5cbiAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgOmRpc2FibGU9XCIhZHJhZnROYW1lIHx8ICFkcmFmdE5hbWUudHJpbSgpXCJcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLm9rJylcIlxuICAgICAgICAgIEBjbGljaz1cImNvbmZpcm1cIlxuICAgICAgICAvPlxuICAgICAgPC9xLWNhcmQtYWN0aW9ucz5cbiAgICA8L3EtY2FyZD5cbiAgPC9xLWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgbmV4dFRpY2ssIHJlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgdHlwZSB7IFFJbnB1dCB9IGZyb20gJ3F1YXNhcidcbmltcG9ydCB0eXBlIHsgR2VuZXJpY0NhdGVnb3J5LCBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgc3RyaXBDb250ZXh0RnJvbU5hbWUgfSBmcm9tICdjb21wb25lbnRzL3V0aWwnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljU3ZnUmVuYW1lRGlhbG9nJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIG1vZGVsVmFsdWU6IGJvb2xlYW5cbiAgaW5pdGlhbE5hbWU6IHN0cmluZ1xuICBnZW5lcmljR3JhcGhzOiBHcmFwaEluZm8gfCBudWxsXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndXBkYXRlOm1vZGVsVmFsdWUnLCB2YWx1ZTogYm9vbGVhbik6IHZvaWRcbiAgKGU6ICdjb25maXJtJywgbmV4dE5hbWU6IHN0cmluZyk6IHZvaWRcbn0+KClcblxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5jb25zdCBpbnB1dFJlZiA9IHJlZjxRSW5wdXQgfCBudWxsPihudWxsKVxuY29uc3QgZHJhZnROYW1lID0gcmVmPHN0cmluZz4oJycpXG5jb25zdCBoYXNUeXBlZFNpbmNlT3BlbiA9IHJlZihmYWxzZSlcblxud2F0Y2goXG4gICgpID0+IFtwcm9wcy5tb2RlbFZhbHVlLCBwcm9wcy5pbml0aWFsTmFtZV0gYXMgY29uc3QsXG4gIChbb3BlbiwgaW5pdGlhbF0pID0+IHtcbiAgICBpZiAob3Blbikge1xuICAgICAgZHJhZnROYW1lLnZhbHVlID0gaW5pdGlhbCB8fCAnJ1xuICAgICAgaGFzVHlwZWRTaW5jZU9wZW4udmFsdWUgPSBmYWxzZVxuICAgICAgdm9pZCBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIGlucHV0UmVmLnZhbHVlPy5mb2N1cygpXG4gICAgICAgIGNvbnN0IG5hdGl2ZUVsID0gaW5wdXRSZWYudmFsdWU/Lm5hdGl2ZUVsIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCB1bmRlZmluZWRcbiAgICAgICAgbmF0aXZlRWw/LnNlbGVjdCgpXG4gICAgICB9KVxuICAgIH1cbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG53YXRjaChkcmFmdE5hbWUsICh2YWwpID0+IHtcbiAgaWYgKHZhbCA9PT0gbnVsbCB8fCB2YWwgPT09IHVuZGVmaW5lZCkge1xuICAgIGRyYWZ0TmFtZS52YWx1ZSA9ICcnXG4gICAgaGFzVHlwZWRTaW5jZU9wZW4udmFsdWUgPSBmYWxzZVxuICAgIHJldHVyblxuICB9XG4gIGlmICh2YWwgIT09IChwcm9wcy5pbml0aWFsTmFtZSB8fCAnJykpIHtcbiAgICBoYXNUeXBlZFNpbmNlT3Blbi52YWx1ZSA9IHRydWVcbiAgfVxufSlcblxuZnVuY3Rpb24gb25JbnB1dEZvY3VzKGV2ZW50OiBFdmVudCk6IHZvaWQge1xuICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCB8IG51bGxcbiAgdGFyZ2V0Py5zZWxlY3QoKVxufVxuXG5mdW5jdGlvbiBvbkNsZWFySW5wdXQoKTogdm9pZCB7XG4gIGRyYWZ0TmFtZS52YWx1ZSA9ICcnXG4gIGhhc1R5cGVkU2luY2VPcGVuLnZhbHVlID0gZmFsc2VcbiAgdm9pZCBuZXh0VGljaygoKSA9PiBpbnB1dFJlZi52YWx1ZT8uZm9jdXMoKSlcbn1cblxuaW50ZXJmYWNlIFRyZWVSb3cge1xuICBrZXk6IHN0cmluZ1xuICBjbGVhbk5hbWU6IHN0cmluZ1xuICBkZXB0aDogbnVtYmVyXG4gIHN5bWJvbDogc3RyaW5nXG4gIGNvdW50OiBudW1iZXJcbn1cblxuZnVuY3Rpb24gYWJzdHJhY3Rpb25TeW1ib2wodHlwZT86IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmICh0eXBlID09PSAnYWdncmVnYXRpb24nKSByZXR1cm4gJ+KXiidcbiAgaWYgKHR5cGUgPT09ICdzcGVjaWFsaXphdGlvbicpIHJldHVybiAn4pazJ1xuICByZXR1cm4gJydcbn1cblxuY29uc3QgZnVsbFRyZWVSb3dzID0gY29tcHV0ZWQ8VHJlZVJvd1tdPigoKSA9PiB7XG4gIGNvbnN0IHJvb3RzID0gcHJvcHMuZ2VuZXJpY0dyYXBocz8uY2F0ZWdvcmllcyA/PyBbXVxuICBjb25zdCByb3dzOiBUcmVlUm93W10gPSBbXVxuXG4gIGZ1bmN0aW9uIHdhbGsoY2F0OiBHZW5lcmljQ2F0ZWdvcnksIGRlcHRoOiBudW1iZXIsIHBhdGhLZXk6IHN0cmluZywgYW5jZXN0b3JzOiBTZXQ8c3RyaW5nPik6IHZvaWQge1xuICAgIGlmICghY2F0IHx8IGFuY2VzdG9ycy5oYXMoY2F0Lm5hbWUpKSByZXR1cm5cbiAgICBjb25zdCBuZXh0QW5jID0gbmV3IFNldChhbmNlc3RvcnMpXG4gICAgbmV4dEFuYy5hZGQoY2F0Lm5hbWUpXG4gICAgY29uc3Qga2V5ID0gYCR7cGF0aEtleX0vJHtjYXQubmFtZX1gXG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleSxcbiAgICAgIGNsZWFuTmFtZTogc3RyaXBDb250ZXh0RnJvbU5hbWUoY2F0Lm5hbWUpLFxuICAgICAgZGVwdGgsXG4gICAgICBzeW1ib2w6IGFic3RyYWN0aW9uU3ltYm9sKGNhdC5hYnN0cmFjdGlvblR5cGUpLFxuICAgICAgY291bnQ6IGNhdC5pbnN0YW5jZXM/Lmxlbmd0aCA/PyAwXG4gICAgfSlcbiAgICBjb25zdCBzb3J0ZWRDaGlsZHJlbiA9IFsuLi4oY2F0LmNoaWxkcmVuID8/IFtdKV0uc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSlcbiAgICBmb3IgKGNvbnN0IGNoIG9mIHNvcnRlZENoaWxkcmVuKSB7XG4gICAgICB3YWxrKGNoLCBkZXB0aCArIDEsIGtleSwgbmV4dEFuYylcbiAgICB9XG4gIH1cblxuICBjb25zdCBzb3J0ZWRSb290cyA9IFsuLi5yb290c10uc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSlcbiAgZm9yIChjb25zdCByIG9mIHNvcnRlZFJvb3RzKSB7XG4gICAgd2FsayhyLCAwLCAnJywgbmV3IFNldCgpKVxuICB9XG4gIHJldHVybiByb3dzXG59KVxuXG5jb25zdCBmbGF0VHJlZVJvd3MgPSBjb21wdXRlZDxUcmVlUm93W10+KCgpID0+IHtcbiAgY29uc3QgbmVlZGxlID0gKGRyYWZ0TmFtZS52YWx1ZSB8fCAnJykudHJpbSgpLnRvTG93ZXJDYXNlKClcbiAgaWYgKCFuZWVkbGUgfHwgIWhhc1R5cGVkU2luY2VPcGVuLnZhbHVlKSB7XG4gICAgcmV0dXJuIGZ1bGxUcmVlUm93cy52YWx1ZVxuICB9XG4gIHJldHVybiBmdWxsVHJlZVJvd3MudmFsdWUuZmlsdGVyKChyKSA9PiByLmNsZWFuTmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKG5lZWRsZSkpXG59KVxuXG5mdW5jdGlvbiBjbG9zZSgpOiB2b2lkIHtcbiAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBmYWxzZSlcbn1cblxuZnVuY3Rpb24gY29uZmlybSgpOiB2b2lkIHtcbiAgY29uc3QgdHJpbW1lZCA9IChkcmFmdE5hbWUudmFsdWUgfHwgJycpLnRyaW0oKVxuICBpZiAoIXRyaW1tZWQpIHJldHVyblxuICBlbWl0KCdjb25maXJtJywgdHJpbW1lZClcbiAgY2xvc2UoKVxufVxuXG5mdW5jdGlvbiBzZWxlY3RSb3cobmFtZTogc3RyaW5nKTogdm9pZCB7XG4gIGRyYWZ0TmFtZS52YWx1ZSA9IG5hbWVcbn1cblxuZnVuY3Rpb24gc2VsZWN0QW5kQ29uZmlybShuYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgZHJhZnROYW1lLnZhbHVlID0gbmFtZVxuICBjb25maXJtKClcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnJlbmFtZS10cmVlLWRpYWxvZyB7XG4gIHdpZHRoOiA0MjBweDtcbiAgbWF4LXdpZHRoOiA5MnZ3O1xufVxuXG4udHJlZS1jYXB0aW9uIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIGxldHRlci1zcGFjaW5nOiAwLjA0ZW07XG4gIGNvbG9yOiAjNjQ3NDhiO1xufVxuXG4uZ2VuZXJpYy10cmVlLXNjcm9sbCB7XG4gIG1heC1oZWlnaHQ6IDI3MHB4O1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG4gIHBhZGRpbmc6IDRweCAwO1xufVxuXG4udHJlZS1yb3cge1xuICBwYWRkaW5nOiA0cHggOHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIGZvbnQtc2l6ZTogMTIuNXB4O1xuICBjb2xvcjogIzFlMjkzYjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjFzIGVhc2U7XG59XG5cbi50cmVlLXJvdzpob3ZlciB7XG4gIGJhY2tncm91bmQ6ICNlMmU4ZjA7XG59XG5cbi50cmVlLXJvdy5pcy1zZWxlY3RlZCB7XG4gIGJhY2tncm91bmQ6ICNkYmVhZmU7XG4gIGNvbG9yOiAjMWU0MGFmO1xuICBmb250LXdlaWdodDogNjAwO1xufVxuXG4udHJlZS1icmFuY2gge1xuICBjb2xvcjogIzk0YTNiODtcbiAgbWFyZ2luLXJpZ2h0OiA0cHg7XG4gIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG4gIGZvbnQtc2l6ZTogMTFweDtcbn1cblxuLnRyZWUtc3ltIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBjb2xvcjogIzY0NzQ4Yjtcbn1cblxuLnRyZWUtY291bnQge1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgY29sb3I6ICM2NDc0OGI7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgRnVsbCBpbnRlcmFjdGl2ZSBTVkcgY291bnRlcnBhcnQgb2YgYFNwZWNpZmljU3luY2hyb25pY01vZGVsRWRpdG9yLnZ1ZWAsXG4gICAgZGVzaWduZWQgZm9yIHRoZSBib3R0b20gcGFuZSBvZiB0aGUgbmV3IEludGVydmlldyBXb3Jrc3BhY2UgKFYyKS5cbiAgICBQcmVzZXJ2ZXMgYWxsIHVQTVQgZWRpdGluZyBiZWhhdmlvcnMgKG1vbWVudCB0aXRsZSByZW5hbWUsIGhpZ2hsaWdodCBtb21lbnQsXG4gICAgZGV0YWNoZWQgbW9kZWwgZ2VuZXJhdGlvbiwgSFRNTDUgZHJhZyAmIGRyb3AgZnJvbSB0aGUgR2VuZXJpYyBTeW5jaHJvbmljXG4gICAgc2lkZWJhciBhbmQgaW50ZXJ2aWV3IHRyYW5zY3JpcHQsIGJpZGlyZWN0aW9uYWwgdHJhbnNjcmlwdCBoaWdobGlnaHRpbmcsXG4gICAgY29udGV4dCBtZW51cywgZ2hvc3QtY2FyZCBkcmFnLXRvLXJlcGFyZW50LCBhbmQgYXRvbWljIG5hdGl2ZSBVbmRvL1JlZG8pLlxuICAtLT5cbiAgPGRpdlxuICAgIHYtaWY9XCJlZGl0ZWRNb2RlbFwiXG4gICAgY2xhc3M9XCJzdmctbW9kZWwtZWRpdG9yIGNvbHVtbiBmaXQgbm8td3JhcFwiXG4gID5cbiAgICA8IS0tIEVkaXRvciBIZWFkZXIgVG9vbGJhciAtLT5cbiAgICA8ZGl2IGNsYXNzPVwic3ZnLWVkaXRvci10b29sYmFyIHJvdyBpdGVtcy1jZW50ZXIgcS1weC1zbSBxLXB5LXhzIHEtZ3V0dGVyLXhzIG5vLXdyYXBcIj5cbiAgICAgIDxxLWJ0blxuICAgICAgICBpY29uPVwibWRpLWNsb3NlXCJcbiAgICAgICAgZmxhdFxuICAgICAgICByb3VuZFxuICAgICAgICBkZW5zZVxuICAgICAgICBzaXplPVwic21cIlxuICAgICAgICBAY2xpY2s9XCJjbG9zZUVkaXRlZE1vZGVsXCJcbiAgICAgIC8+XG5cbiAgICAgIDwhLS0gTW9kZWwgLyBNb21lbnQgaWRlbnRpdHkgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIG1pbi13LTAgcS1tci14c1wiPlxuICAgICAgICA8dGVtcGxhdGUgdi1pZj1cImVkaXRlZE1vZGVsLm1vbWVudFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS03IHEtbXIteHMgZ3Qtc21cIj5cbiAgICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcuZWRpdGluZ01vbWVudFByZWZpeCcpIH19XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiXG4gICAgICAgICAgICBzaXplPVwiMTZweFwiXG4gICAgICAgICAgICBjbGFzcz1cImN1cnNvci1wb2ludGVyIHEtbXIteHMgdGV4dC1wcmltYXJ5XCJcbiAgICAgICAgICAgIEBjbGljaz1cImlzdG9yZS5zZXRIaWdobGlnaHRlZE1vbWVudElkKGVkaXRlZE1vZGVsLm1vbWVudC5pZClcIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPHN0cm9uZyBjbGFzcz1cImVkaXRvci1tb21lbnQtbmFtZSBlbGxpcHNpcyBjdXJzb3ItcG9pbnRlclwiPlxuICAgICAgICAgICAge3sgZWRpdGVkTW9kZWwubW9tZW50Lm5hbWUgfX1cbiAgICAgICAgICAgIDxxLXBvcHVwLWVkaXQgdi1tb2RlbD1cImVkaXRlZE1vZGVsTmFtZVwiIGF1dG8tc2F2ZSB2LXNsb3Q9XCJzY29wZVwiPlxuICAgICAgICAgICAgICA8TW9tZW50TmFtZUlucHV0IDptb21lbnQ9XCJlZGl0ZWRNb2RlbC5tb21lbnRcIiBAY2hhbmdlPVwic2NvcGUuY2FuY2VsXCIgLz5cbiAgICAgICAgICAgIDwvcS1wb3B1cC1lZGl0PlxuICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICAgIDxzdHJvbmcgY2xhc3M9XCJlZGl0b3ItbW9tZW50LW5hbWUgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIDxFbGVtZW50TmFtZUlucHV0IDplbGVtZW50PVwiZWRpdGVkTW9kZWxcIiBsYWJlbD1cIk5hbWVcIiAvPlxuICAgICAgICAgIDwvc3Ryb25nPlxuICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxxLWJ0blxuICAgICAgICB2LWlmPVwiaXNEZXRhY2hlZE1vZGVsRW1wdHlcIlxuICAgICAgICBkZW5zZVxuICAgICAgICBvdXRsaW5lXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5nZW5lcmF0ZUZyb21EeW5hbWljJylcIlxuICAgICAgICBAY2xpY2s9XCJ1cGRhdGVEZXRhY2hlZE1vZGVsXCJcbiAgICAgIC8+XG5cbiAgICAgIDxxLWJ0blxuICAgICAgICBkZW5zZVxuICAgICAgICBvdXRsaW5lXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgaWNvbj1cIm1kaS1wbHVzXCJcbiAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5uZXdSb290Q2F0ZWdvcnknKVwiXG4gICAgICAgIEBjbGljaz1cImVkaXRpbmcuY3JlYXRlUm9vdENhdGVnb3J5KClcIlxuICAgICAgLz5cblxuICAgICAgPHEtc3BhY2UgLz5cblxuICAgICAgPCEtLSBPcmllbnRhdGlvbiB0b2dnbGUgLS0+XG4gICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgIHYtbW9kZWw9XCJvcmllbnRhdGlvblwiXG4gICAgICAgIGRlbnNlXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS05XCJcbiAgICAgICAgOm9wdGlvbnM9XCJbXG4gICAgICAgICAgeyBpY29uOiAnbWRpLXBhbi1ob3Jpem9udGFsJywgdmFsdWU6ICdob3Jpem9udGFsJyB9LFxuICAgICAgICAgIHsgaWNvbjogJ21kaS1wYW4tdmVydGljYWwnLCB2YWx1ZTogJ3ZlcnRpY2FsJyB9XG4gICAgICAgIF1cIlxuICAgICAgLz5cblxuICAgICAgPCEtLSBEZXNjcmlwdGVtcyBkaXNwbGF5IHRvZ2dsZSAtLT5cbiAgICAgIDxxLWJ0bi10b2dnbGVcbiAgICAgICAgdi1tb2RlbD1cImRlc2NyaXB0ZW1zTW9kZVwiXG4gICAgICAgIGRlbnNlXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS05XCJcbiAgICAgICAgOm9wdGlvbnM9XCJbXG4gICAgICAgICAgeyBsYWJlbDogdCgnc3luY2hyb25pY1N2Zy5kZXNjTm9uZScpLCB2YWx1ZTogJ25vbmUnIH0sXG4gICAgICAgICAgeyBsYWJlbDogdCgnc3luY2hyb25pY1N2Zy5kZXNjTGVhdmVzJyksIHZhbHVlOiAnbGVhdmVzJyB9LFxuICAgICAgICAgIHsgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcuZGVzY0FsbCcpLCB2YWx1ZTogJ2FsbCcgfVxuICAgICAgICBdXCJcbiAgICAgIC8+XG5cbiAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgIHYtaWY9XCJvcmllbnRhdGlvbiA9PT0gJ3ZlcnRpY2FsJyAmJiBkZXNjcmlwdGVtc01vZGUgIT09ICdub25lJ1wiXG4gICAgICAgIHYtbW9kZWw9XCJ2ZXJ0aWNhbERlc2NyaXB0ZW1zXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy52ZXJ0aWNhbERlc2NyaXB0ZW1zU2hvcnQnKVwiXG4gICAgICAvPlxuXG4gICAgICA8cS1idG5cbiAgICAgICAgZmxhdFxuICAgICAgICBkZW5zZVxuICAgICAgICByb3VuZFxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBjb2xvcj1cImdyZXktOFwiXG4gICAgICAgIGljb249XCJtZGktZG93bmxvYWRcIlxuICAgICAgICA6dGl0bGU9XCJ0KCdzeW5jaHJvbmljU3ZnLmV4cG9ydFN2ZycpXCJcbiAgICAgICAgQGNsaWNrPVwiZG9FeHBvcnRTdmdcIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gTWFpbiBJbnRlcmFjdGl2ZSBTVkcgQ2FudmFzIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJjb2wgcmVsYXRpdmUtcG9zaXRpb24gb3ZlcmZsb3ctaGlkZGVuXCI+XG4gICAgICA8U3luY2hyb25pY1N2Z0dyYXBoXG4gICAgICAgIHJlZj1cImdyYXBoUmVmXCJcbiAgICAgICAgOmRhdGE9XCJncmFwaERhdGFcIlxuICAgICAgICA6bm90YXRpb249XCJub3RhdGlvbiA/PyAndW1sJ1wiXG4gICAgICAgIDpvcmllbnRhdGlvbj1cIm9yaWVudGF0aW9uXCJcbiAgICAgICAgOmRlc2NyaXB0ZW1zLW1vZGU9XCJkZXNjcmlwdGVtc01vZGVcIlxuICAgICAgICA6dmVydGljYWwtZGVzY3JpcHRlbXM9XCJ2ZXJ0aWNhbERlc2NyaXB0ZW1zXCJcbiAgICAgICAgOmVkaXRhYmxlPVwidHJ1ZVwiXG4gICAgICAgIDpjb21wYWN0PVwidHJ1ZVwiXG4gICAgICAgIDpzZWxlY3RlZC1ub2RlLWlkPVwic2VsZWN0ZWROb2RlSWRcIlxuICAgICAgICA6Zm9jdXNlZC1ub2RlLWlkPVwiZm9jdXNlZE5vZGVJZCA/PyBudWxsXCJcbiAgICAgICAgOmhpZ2hsaWdodGVkLWRlc2NyaXB0ZW0taWQ9XCJoaWdobGlnaHRlZERlc2NyaXB0ZW1JZCB8fCBudWxsXCJcbiAgICAgICAgOmVtcHR5LWxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5lbXB0eUdyYXBoJylcIlxuICAgICAgICBAbm9kZS1jbGljaz1cIm9uTm9kZUNsaWNrXCJcbiAgICAgICAgQG5vZGUtZGJsLWNsaWNrPVwib25Ob2RlRGJsQ2xpY2tcIlxuICAgICAgICBAbm9kZS1tZW51LWNsaWNrPVwib25Ob2RlTWVudUNsaWNrXCJcbiAgICAgICAgQG5vZGUtbm90ZS1jbGljaz1cIm9uTm9kZU5vdGVDbGlja1wiXG4gICAgICAgIEBub2RlLWNvbG9yLWNsaWNrPVwib25Ob2RlQ29sb3JDbGlja1wiXG4gICAgICAgIEBub2RlLWNvbnRleHQtbWVudT1cIm9uTm9kZUNvbnRleHRNZW51XCJcbiAgICAgICAgQGRlc2NyaXB0ZW0tY2xpY2s9XCJvbkRlc2NyaXB0ZW1DbGlja1wiXG4gICAgICAgIEByZWxhdGlvbi1jbGljaz1cIm9uUmVsYXRpb25DbGlja1wiXG4gICAgICAgIEByZXBhcmVudC1ub2RlPVwib25SZXBhcmVudE5vZGVcIlxuICAgICAgICBAZXh0ZXJuYWwtZHJvcD1cIm9uRXh0ZXJuYWxEcm9wXCJcbiAgICAgICAgQGNhbnZhcy1jbGljaz1cIm9uQ2FudmFzQ2xpY2tcIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gQ29udGV4dCBNZW51IChjYXRlZ29yeSBvciByZWxhdGlvbikgLS0+XG4gICAgPFN5bmNocm9uaWNTdmdDb250ZXh0TWVudVxuICAgICAgdi1tb2RlbD1cImN0eE1lbnUub3BlblwiXG4gICAgICA6eD1cImN0eE1lbnUueFwiXG4gICAgICA6eT1cImN0eE1lbnUueVwiXG4gICAgICA6dGFyZ2V0LWtpbmQ9XCJjdHhNZW51LnRhcmdldEtpbmRcIlxuICAgICAgOnRhcmdldC10aXRsZT1cImN0eE1lbnUudGFyZ2V0VGl0bGVcIlxuICAgICAgOmlzLXJvb3Q9XCJjdHhNZW51LmlzUm9vdFwiXG4gICAgICA6aGFzLWNoaWxkcmVuPVwiY3R4TWVudS5oYXNDaGlsZHJlblwiXG4gICAgICA6aXMtY29udGV4dHVhbGl6ZWQ9XCJjdHhNZW51LmlzQ29udGV4dHVhbGl6ZWRcIlxuICAgICAgOmFic3RyYWN0aW9uLXR5cGU9XCJjdHhNZW51LmFic3RyYWN0aW9uVHlwZVwiXG4gICAgICA6Y3JpdGVyaW9uPVwiY3R4TWVudS5jcml0ZXJpb25cIlxuICAgICAgOm5vdGU9XCJjdHhNZW51Lm5vdGVcIlxuICAgICAgOnByb3Bvc2VkLWNoaWxkcmVuPVwiY3R4TWVudS5wcm9wb3NlZENoaWxkcmVuXCJcbiAgICAgIDpwcm9wb3NlZC1wYXJlbnRzPVwiY3R4TWVudS5wcm9wb3NlZFBhcmVudHNcIlxuICAgICAgOmVycm9ycz1cImN0eE1lbnUuZXJyb3JzXCJcbiAgICAgIEBhY3Rpb249XCJvbkNvbnRleHRBY3Rpb25cIlxuICAgIC8+XG5cbiAgICA8IS0tIFNoYXJlZCBDb2xvciBQaWNrZXIgUG9wb3ZlciAodHJpZ2dlcmVkIGZyb20gbm9kZSBicnVzaCBpY29uKSAtLT5cbiAgICA8U3luY2hyb25pY0NvbG9yUGlja2VyXG4gICAgICB2LW1vZGVsPVwiY29sb3JQaWNrZXIudmFsdWVcIlxuICAgICAgdi1tb2RlbDpvcGVuPVwiY29sb3JQaWNrZXIub3BlblwiXG4gICAgICBtb2RlPVwicG9wb3ZlclwiXG4gICAgICA6eD1cImNvbG9yUGlja2VyLnhcIlxuICAgICAgOnk9XCJjb2xvclBpY2tlci55XCJcbiAgICAgIEBzZWxlY3Q9XCJvblNlbGVjdE5vZGVDb2xvclwiXG4gICAgLz5cblxuICAgIDwhLS0gUmVuYW1lIERpYWxvZyB3aXRoIEdlbmVyaWMgU3luY2hyb25pYyBoaWVyYXJjaHkgdHJlZSAtLT5cbiAgICA8U3luY2hyb25pY1N2Z1JlbmFtZURpYWxvZ1xuICAgICAgdi1tb2RlbD1cInJlbmFtZURpYWxvZy5vcGVuXCJcbiAgICAgIDppbml0aWFsLW5hbWU9XCJyZW5hbWVEaWFsb2cudmFsdWVcIlxuICAgICAgOmdlbmVyaWMtZ3JhcGhzPVwiZ2VuZXJpY0dyYXBoc1wiXG4gICAgICBAY29uZmlybT1cIm9uQ29uZmlybVJlbmFtZVwiXG4gICAgLz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIG5leHRUaWNrLCByZWFjdGl2ZSwgcmVmLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgeyBleHBvcnRGaWxlLCB1c2VRdWFzYXIgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgeyBzdG9yZVRvUmVmcyB9IGZyb20gJ3BpbmlhJ1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlLCB0eXBlIEdyYXBoSW5mbyB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuaW1wb3J0IHsgdGltZXN0YW1wQWRkIH0gZnJvbSAnc3RvcmVzL3V0aWwnXG5pbXBvcnQgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkgZnJvbSAnc3RvcmVzL21vZGVscy9zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeSdcbmltcG9ydCBFbGVtZW50TmFtZUlucHV0IGZyb20gJ2NvbXBvbmVudHMvRWxlbWVudE5hbWVJbnB1dC52dWUnXG5pbXBvcnQgTW9tZW50TmFtZUlucHV0IGZyb20gJ2NvbXBvbmVudHMvTW9tZW50TmFtZUlucHV0LnZ1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHtcbiAgdXNlU3luY2hyb25pY1N2Z0VkaXRpbmcsXG4gIHR5cGUgUHJvcG9zZWRDaGlsZE9wdGlvblxufSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlU3luY2hyb25pY1N2Z0VkaXRpbmcnXG5pbXBvcnQgeyBidWlsZEdyYXBoRnJvbVNwZWNpZmljTW9kZWwgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL2FkYXB0ZXJzJ1xuaW1wb3J0IHR5cGUge1xuICBMYXlvdXRDYXRlZ29yeU5vZGUsXG4gIExheW91dERlc2NyaXB0ZW1Cb3gsXG4gIFJlbmRlcmVkUmVsYXRpb24sXG4gIFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUsXG4gIFN5bmNocm9uaWNEZXNjcmlwdGVtc01vZGUsXG4gIFN5bmNocm9uaWNHcmFwaERhdGEsXG4gIFN5bmNocm9uaWNOb3RhdGlvbixcbiAgU3luY2hyb25pY09yaWVudGF0aW9uXG59IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5pbXBvcnQgU3luY2hyb25pY1N2Z0dyYXBoIGZyb20gJy4vU3luY2hyb25pY1N2Z0dyYXBoLnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljU3ZnQ29udGV4dE1lbnUgZnJvbSAnLi9TeW5jaHJvbmljU3ZnQ29udGV4dE1lbnUudnVlJ1xuaW1wb3J0IFN5bmNocm9uaWNTdmdSZW5hbWVEaWFsb2cgZnJvbSAnLi9TeW5jaHJvbmljU3ZnUmVuYW1lRGlhbG9nLnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljQ29sb3JQaWNrZXIgZnJvbSAnLi9TeW5jaHJvbmljQ29sb3JQaWNrZXIudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1N5bmNocm9uaWNTdmdNb2RlbEVkaXRvcidcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKFxuICBkZWZpbmVQcm9wczx7XG4gICAgcHJvamVjdElkOiBzdHJpbmdcbiAgICBtb2RlbElkOiBzdHJpbmdcbiAgICBnZW5lcmljR3JhcGhzOiBHcmFwaEluZm9cbiAgICBub3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvblxuICAgIGZvY3VzZWROb2RlSWQ/OiBzdHJpbmcgfCBudWxsXG4gIH0+KCksXG4gIHtcbiAgICBub3RhdGlvbjogJ3VtbCcsXG4gICAgZm9jdXNlZE5vZGVJZDogbnVsbFxuICB9XG4pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndXBkYXRlOm5vdGF0aW9uJywgdmFsdWU6IFN5bmNocm9uaWNOb3RhdGlvbik6IHZvaWRcbiAgKGU6ICdjbGVhckZvY3VzJyk6IHZvaWRcbn0+KClcblxuY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbmNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCB7IGhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkIH0gPSBzdG9yZVRvUmVmcyhpc3RvcmUpXG5cbmNvbnN0IGdyYXBoUmVmID0gcmVmPHtcbiAgZm9jdXNOb2RlOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWRcbiAgZXhwb3J0U3ZnTWFya3VwOiAoKSA9PiBzdHJpbmdcbn0gfCBudWxsPihudWxsKVxuXG5jb25zdCBvcmllbnRhdGlvbiA9IHJlZjxTeW5jaHJvbmljT3JpZW50YXRpb24+KCdob3Jpem9udGFsJylcbmNvbnN0IGRlc2NyaXB0ZW1zTW9kZSA9IHJlZjxTeW5jaHJvbmljRGVzY3JpcHRlbXNNb2RlPignbGVhdmVzJylcbmNvbnN0IHZlcnRpY2FsRGVzY3JpcHRlbXMgPSByZWY8Ym9vbGVhbj4oZmFsc2UpXG5jb25zdCBzZWxlY3RlZE5vZGVJZCA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuXG5jb25zdCBlZGl0ZWRNb2RlbCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY01vZGVsKHByb3BzLm1vZGVsSWQpKVxuXG5jb25zdCBpc0RldGFjaGVkTW9kZWxFbXB0eSA9IGNvbXB1dGVkKFxuICAoKSA9PiBCb29sZWFuKGVkaXRlZE1vZGVsLnZhbHVlPy5kZXRhY2hlZE1vZGVsSWQpICYmIChlZGl0ZWRNb2RlbC52YWx1ZT8uY2F0ZWdvcmllcz8ubGVuZ3RoID8/IDApID09PSAwXG4pXG5cbmNvbnN0IGVkaXRlZE1vZGVsTmFtZSA9IGNvbXB1dGVkKHtcbiAgZ2V0KCkge1xuICAgIGlmIChlZGl0ZWRNb2RlbC52YWx1ZT8ubW9tZW50KSB7XG4gICAgICByZXR1cm4gZWRpdGVkTW9kZWwudmFsdWUubW9tZW50Lm5hbWVcbiAgICB9XG4gICAgcmV0dXJuIGVkaXRlZE1vZGVsLnZhbHVlPy5uYW1lID8/ICcnXG4gIH0sXG4gIHNldCh2YWx1ZTogc3RyaW5nKSB7XG4gICAgaWYgKCFlZGl0ZWRNb2RlbC52YWx1ZSkgcmV0dXJuXG4gICAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGBSZW5hbWUgXCIke3ZhbHVlfVwiYClcbiAgICB0cnkge1xuICAgICAgaWYgKGVkaXRlZE1vZGVsLnZhbHVlLm1vbWVudCkge1xuICAgICAgICBzdG9yZS51cGRhdGVNb21lbnQoZWRpdGVkTW9kZWwudmFsdWUubW9tZW50LmlkLCB7IG5hbWU6IHZhbHVlIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdG9yZS51cGRhdGVFbGVtZW50KGVkaXRlZE1vZGVsLnZhbHVlLCB7IG5hbWU6IHZhbHVlIH0pXG4gICAgICB9XG4gICAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIGhpc3Rvcnkucm9sbGJhY2tUcmFuc2FjdGlvbigpXG4gICAgICB0aHJvdyBlcnJcbiAgICB9XG4gIH1cbn0pXG5cbmNvbnN0IGNhdGVnb3JpZXNCeUlkID0gY29tcHV0ZWQ8UmVjb3JkPHN0cmluZywgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnk+PigoKSA9PiB7XG4gIGlmICghcHJvcHMucHJvamVjdElkKSByZXR1cm4ge31cbiAgY29uc3QgYWxsID0gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcmllc0J5UHJvamVjdChwcm9wcy5wcm9qZWN0SWQpXG4gIHJldHVybiBPYmplY3QuZnJvbUVudHJpZXMoYWxsLm1hcCgoYykgPT4gW2MuaWQsIGNdKSlcbn0pXG5cbmNvbnN0IGdyYXBoRGF0YSA9IGNvbXB1dGVkPFN5bmNocm9uaWNHcmFwaERhdGE+KCgpID0+IHtcbiAgaWYgKCFlZGl0ZWRNb2RlbC52YWx1ZSkge1xuICAgIHJldHVybiB7IGlzR2VuZXJpYzogZmFsc2UsIG5vZGVzOiBbXSwgZWRnZXM6IFtdLCByb290SWRzOiBbXSB9XG4gIH1cbiAgcmV0dXJuIGJ1aWxkR3JhcGhGcm9tU3BlY2lmaWNNb2RlbChlZGl0ZWRNb2RlbC52YWx1ZSwge1xuICAgIHRpdGxlOiBlZGl0ZWRNb2RlbC52YWx1ZS5tb21lbnQ/Lm5hbWUgfHwgZWRpdGVkTW9kZWwudmFsdWUubmFtZSB8fCBlZGl0ZWRNb2RlbC52YWx1ZS5pZCxcbiAgICBnZW5lcmljR3JhcGhzOiBwcm9wcy5nZW5lcmljR3JhcGhzLFxuICAgIGNhdGVnb3JpZXNCeUlkOiBjYXRlZ29yaWVzQnlJZC52YWx1ZVxuICB9KVxufSlcblxuY29uc3QgZWRpdGluZyA9IHVzZVN5bmNocm9uaWNTdmdFZGl0aW5nKFxuICBjb21wdXRlZCgoKSA9PiBwcm9wcy5wcm9qZWN0SWQpLFxuICBjb21wdXRlZCgoKSA9PiBwcm9wcy5tb2RlbElkIHx8IG51bGwpLFxuICBjb21wdXRlZCgoKSA9PiBwcm9wcy5nZW5lcmljR3JhcGhzKVxuKVxuXG4vLyBDZW50ZXIgdmlld3BvcnQgd2hlbmV2ZXIgYSBjYXRlZ29yeSBpcyBmb2N1c2VkIGZyb20gdGhlIHRyYW5zY3JpcHRcbndhdGNoKFxuICAoKSA9PiBwcm9wcy5mb2N1c2VkTm9kZUlkLFxuICAobm9kZUlkKSA9PiB7XG4gICAgaWYgKG5vZGVJZCkge1xuICAgICAgdm9pZCBuZXh0VGljaygoKSA9PiBncmFwaFJlZi52YWx1ZT8uZm9jdXNOb2RlKG5vZGVJZCkpXG4gICAgfVxuICB9XG4pXG5cbi8vIC0tLSBDb250ZXh0IG1lbnUgLS0tXG5jb25zdCBjdHhNZW51ID0gcmVhY3RpdmUoe1xuICBvcGVuOiBmYWxzZSxcbiAgeDogMCxcbiAgeTogMCxcbiAgdGFyZ2V0S2luZDogJ25vZGUnIGFzICdub2RlJyB8ICdyZWxhdGlvbicsXG4gIGNhdGVnb3J5SWQ6ICcnLFxuICBnZW5lcmljS2V5OiAnJyxcbiAgdGFyZ2V0VGl0bGU6ICcnLFxuICBpc1Jvb3Q6IGZhbHNlLFxuICBoYXNDaGlsZHJlbjogZmFsc2UsXG4gIGlzQ29udGV4dHVhbGl6ZWQ6IGZhbHNlLFxuICBhYnN0cmFjdGlvblR5cGU6ICcnIGFzIFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUsXG4gIGNyaXRlcmlvbjogJycsXG4gIG5vdGU6ICcnLFxuICBwcm9wb3NlZENoaWxkcmVuOiBbXSBhcyBQcm9wb3NlZENoaWxkT3B0aW9uW10sXG4gIHByb3Bvc2VkUGFyZW50czogW10gYXMgUHJvcG9zZWRDaGlsZE9wdGlvbltdLFxuICBlcnJvcnM6IFtdIGFzIHN0cmluZ1tdXG59KVxuXG5mdW5jdGlvbiBvcGVuQ29udGV4dE1lbnVGb3JDYXRlZ29yeShcbiAgY2F0ZWdvcnlJZDogc3RyaW5nLFxuICB0YXJnZXRLaW5kOiAnbm9kZScgfCAncmVsYXRpb24nLFxuICBldmVudDogTW91c2VFdmVudCxcbiAga25vd25IYXNDaGlsZHJlbj86IGJvb2xlYW5cbik6IHZvaWQge1xuICBjb25zdCBjYXQgPSBlZGl0aW5nLmdldENhdGVnb3J5KGNhdGVnb3J5SWQpXG4gIGlmICghY2F0KSByZXR1cm5cbiAgY29uc3QgZnVsbE5hbWUgPSBjYXQuZnVsbE5hbWUgfHwgY2F0Lm5hbWVcbiAgY29uc3QgZ2VuZXJpY1JlZiA9IHByb3BzLmdlbmVyaWNHcmFwaHM/LmJ5TmFtZVtmdWxsTmFtZV1cbiAgY3R4TWVudS50YXJnZXRLaW5kID0gdGFyZ2V0S2luZFxuICBjdHhNZW51LmNhdGVnb3J5SWQgPSBjYXQuaWRcbiAgY3R4TWVudS5nZW5lcmljS2V5ID0gZnVsbE5hbWVcbiAgY3R4TWVudS50YXJnZXRUaXRsZSA9IGNhdC5uYW1lXG4gIGN0eE1lbnUuaXNSb290ID0gQm9vbGVhbihjYXQuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZClcbiAgY3R4TWVudS5oYXNDaGlsZHJlbiA9IEJvb2xlYW4oa25vd25IYXNDaGlsZHJlbikgfHwgKGNhdC5jaGlsZHJlbj8ubGVuZ3RoID8/IDApID4gMFxuICBjdHhNZW51LmlzQ29udGV4dHVhbGl6ZWQgPSBjYXQubmFtZS5lbmRzV2l0aChTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeS5DT05URVhUX01BUktFUilcbiAgY3R4TWVudS5hYnN0cmFjdGlvblR5cGUgPSAoY2F0LmFic3RyYWN0aW9uVHlwZSBhcyBTeW5jaHJvbmljQWJzdHJhY3Rpb25UeXBlKSB8fCAnJ1xuICBjdHhNZW51LmNyaXRlcmlvbiA9IGNhdC5jcml0ZXJpb24gfHwgJydcbiAgY3R4TWVudS5ub3RlID0gY2F0Lm5vdGUgfHwgJydcbiAgY3R4TWVudS5wcm9wb3NlZENoaWxkcmVuID0gZWRpdGluZy5nZXRQcm9wb3NlZENoaWxkcmVuKGNhdC5pZClcbiAgY3R4TWVudS5wcm9wb3NlZFBhcmVudHMgPSBlZGl0aW5nLmdldFByb3Bvc2VkUGFyZW50cyhjYXQuaWQpXG4gIGN0eE1lbnUuZXJyb3JzID0gZ2VuZXJpY1JlZj8uZXJyb3JzPy5sZW5ndGggPyBbLi4uZ2VuZXJpY1JlZi5lcnJvcnNdIDogW11cbiAgY3R4TWVudS54ID0gZXZlbnQuY2xpZW50WCArIDZcbiAgY3R4TWVudS55ID0gZXZlbnQuY2xpZW50WSArIDZcbiAgY3R4TWVudS5vcGVuID0gdHJ1ZVxufVxuXG4vLyAtLS0gQ29sb3IgcGlja2VyIHBvcG92ZXIgKGRpcmVjdCBicnVzaCBpY29uIG9uIFNWRyBub2RlcykgLS0tXG5jb25zdCBjb2xvclBpY2tlciA9IHJlYWN0aXZlKHtcbiAgb3BlbjogZmFsc2UsXG4gIHg6IDAsXG4gIHk6IDAsXG4gIGNhdGVnb3J5SWQ6ICcnLFxuICB2YWx1ZTogJydcbn0pXG5cbmZ1bmN0aW9uIG9uTm9kZUNvbG9yQ2xpY2sobG46IExheW91dENhdGVnb3J5Tm9kZSwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgY2F0ID0gZWRpdGluZy5nZXRDYXRlZ29yeShsbi5pZClcbiAgaWYgKCFjYXQpIHJldHVyblxuICBjdHhNZW51Lm9wZW4gPSBmYWxzZVxuICBzZWxlY3RlZE5vZGVJZC52YWx1ZSA9IGxuLmlkXG4gIGNvbG9yUGlja2VyLmNhdGVnb3J5SWQgPSBjYXQuaWRcbiAgY29sb3JQaWNrZXIudmFsdWUgPSBjYXQuY29sb3IgfHwgJydcbiAgY29sb3JQaWNrZXIueCA9IGV2ZW50LmNsaWVudFggKyA2XG4gIGNvbG9yUGlja2VyLnkgPSBldmVudC5jbGllbnRZICsgNlxuICBjb2xvclBpY2tlci5vcGVuID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBvblNlbGVjdE5vZGVDb2xvcihuZXh0Q29sb3I6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoY29sb3JQaWNrZXIuY2F0ZWdvcnlJZCkge1xuICAgIGVkaXRpbmcuc2V0Q2F0ZWdvcnlDb2xvcihjb2xvclBpY2tlci5jYXRlZ29yeUlkLCBuZXh0Q29sb3IpXG4gIH1cbn1cblxuLy8gLS0tIFJlbmFtZSBkaWFsb2cgKHdpdGggR2VuZXJpYyBTeW5jaHJvbmljIHRyZWUpIC0tLVxuY29uc3QgcmVuYW1lRGlhbG9nID0gcmVhY3RpdmUoe1xuICBvcGVuOiBmYWxzZSxcbiAgY2F0ZWdvcnlJZDogJycsXG4gIHZhbHVlOiAnJ1xufSlcblxuZnVuY3Rpb24gb3BlblJlbmFtZURpYWxvZyhjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgY2F0ID0gZWRpdGluZy5nZXRDYXRlZ29yeShjYXRlZ29yeUlkKVxuICBpZiAoIWNhdCkgcmV0dXJuXG4gIHJlbmFtZURpYWxvZy5jYXRlZ29yeUlkID0gY2F0LmlkXG4gIHJlbmFtZURpYWxvZy52YWx1ZSA9IGNhdC5uYW1lXG4gIHJlbmFtZURpYWxvZy5vcGVuID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBvbkNvbmZpcm1SZW5hbWUobmV4dE5hbWU6IHN0cmluZyk6IHZvaWQge1xuICBpZiAobmV4dE5hbWUgJiYgcmVuYW1lRGlhbG9nLmNhdGVnb3J5SWQpIHtcbiAgICBlZGl0aW5nLnJlbmFtZUNhdGVnb3J5KHJlbmFtZURpYWxvZy5jYXRlZ29yeUlkLCBuZXh0TmFtZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvcGVuQ3JpdGVyaW9uRGlhbG9nKGNhdGVnb3J5SWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBjYXQgPSBlZGl0aW5nLmdldENhdGVnb3J5KGNhdGVnb3J5SWQpXG4gIGlmICghY2F0KSByZXR1cm5cbiAgJHEuZGlhbG9nKHtcbiAgICB0aXRsZTogdCgnc3luY2hyb25pY1N2Zy5jcml0ZXJpb25EaWFsb2dUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ3N5bmNocm9uaWNTdmcuY3JpdGVyaW9uRGlhbG9nUGxhY2Vob2xkZXInKSxcbiAgICBwcm9tcHQ6IHsgbW9kZWw6IGNhdC5jcml0ZXJpb24gfHwgJycsIHR5cGU6ICd0ZXh0JyB9LFxuICAgIGNhbmNlbDogdHJ1ZVxuICB9KS5vbk9rKCh2YWw6IHN0cmluZykgPT4ge1xuICAgIGVkaXRpbmcuc2V0Q3JpdGVyaW9uKGNhdGVnb3J5SWQsIHZhbCA/PyAnJylcbiAgfSlcbn1cblxuZnVuY3Rpb24gb3Blbk5vdGVEaWFsb2coY2F0ZWdvcnlJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGNhdCA9IGVkaXRpbmcuZ2V0Q2F0ZWdvcnkoY2F0ZWdvcnlJZClcbiAgaWYgKCFjYXQpIHJldHVyblxuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdzeW5jaHJvbmljU3ZnLm5vdGVEaWFsb2dUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ3N5bmNocm9uaWNTdmcubm90ZURpYWxvZ1BsYWNlaG9sZGVyJyksXG4gICAgcHJvbXB0OiB7IG1vZGVsOiBjYXQubm90ZSB8fCAnJywgdHlwZTogJ3RleHRhcmVhJyB9LFxuICAgIGNhbmNlbDogdHJ1ZVxuICB9KS5vbk9rKCh2YWw6IHN0cmluZykgPT4ge1xuICAgIGVkaXRpbmcuc2V0Tm90ZShjYXRlZ29yeUlkLCB2YWwgPz8gJycpXG4gIH0pXG59XG5cbmZ1bmN0aW9uIG9uQ29udGV4dEFjdGlvbihhY3Rpb25OYW1lOiBzdHJpbmcsIHBheWxvYWQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKGFjdGlvbk5hbWUgPT09ICdvcGVuSW5Pcmdhbml6ZXInKSB7XG4gICAgdm9pZCByb3V0ZXIucHVzaCh7XG4gICAgICBuYW1lOiAnc3luY2hyb25pYy1vcmdhbml6ZXInLFxuICAgICAgcGFyYW1zOiB7IHByb2plY3RJZDogcHJvcHMucHJvamVjdElkIH0sXG4gICAgICBxdWVyeTogeyBjYXRlZ29yeTogY3R4TWVudS5nZW5lcmljS2V5IH1cbiAgICB9KVxuICAgIHJldHVyblxuICB9XG4gIGNvbnN0IGlkID0gY3R4TWVudS5jYXRlZ29yeUlkXG4gIGlmICghaWQpIHJldHVyblxuICBzd2l0Y2ggKGFjdGlvbk5hbWUpIHtcbiAgICBjYXNlICdyZW5hbWUnOlxuICAgICAgb3BlblJlbmFtZURpYWxvZyhpZClcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAnYWRkQ2hpbGQnOlxuICAgICAgZWRpdGluZy5jcmVhdGVDaGlsZENhdGVnb3J5KGlkLCBwYXlsb2FkID8/ICcnKVxuICAgICAgYnJlYWtcbiAgICBjYXNlICdjcmVhdGVQYXJlbnQnOlxuICAgICAgZWRpdGluZy5jcmVhdGVQYXJlbnRDYXRlZ29yeShpZCwgcGF5bG9hZCA/PyAnJylcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAncHJvbW90ZVJvb3QnOlxuICAgICAgZWRpdGluZy5yZXBhcmVudENhdGVnb3J5KGlkLCBudWxsKVxuICAgICAgYnJlYWtcbiAgICBjYXNlICdzZXRBYnN0cmFjdGlvbic6XG4gICAgICBlZGl0aW5nLnNldEFic3RyYWN0aW9uVHlwZShpZCwgKHBheWxvYWQgPz8gJycpIGFzIFN5bmNocm9uaWNBYnN0cmFjdGlvblR5cGUpXG4gICAgICBicmVha1xuICAgIGNhc2UgJ2VkaXRDcml0ZXJpb24nOlxuICAgICAgb3BlbkNyaXRlcmlvbkRpYWxvZyhpZClcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAnZWRpdE5vdGUnOlxuICAgICAgb3Blbk5vdGVEaWFsb2coaWQpXG4gICAgICBicmVha1xuICAgIGNhc2UgJ3NldENvbG9yJzpcbiAgICAgIGVkaXRpbmcuc2V0Q2F0ZWdvcnlDb2xvcihpZCwgcGF5bG9hZCA/PyAnJylcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAndG9nZ2xlQ29udGV4dHVhbGl6ZWQnOlxuICAgICAgZWRpdGluZy50b2dnbGVDb250ZXh0dWFsaXplZChpZClcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAnZGVsZXRlT25seSc6XG4gICAgICBlZGl0aW5nLmRlbGV0ZUNhdGVnb3J5KGlkLCBmYWxzZSlcbiAgICAgIGlmIChzZWxlY3RlZE5vZGVJZC52YWx1ZSA9PT0gaWQpIHNlbGVjdGVkTm9kZUlkLnZhbHVlID0gbnVsbFxuICAgICAgYnJlYWtcbiAgICBjYXNlICdkZWxldGVXaXRoQ2hpbGRyZW4nOlxuICAgICAgZWRpdGluZy5kZWxldGVDYXRlZ29yeShpZCwgdHJ1ZSlcbiAgICAgIGlmIChzZWxlY3RlZE5vZGVJZC52YWx1ZSA9PT0gaWQpIHNlbGVjdGVkTm9kZUlkLnZhbHVlID0gbnVsbFxuICAgICAgYnJlYWtcbiAgfVxufVxuXG5mdW5jdGlvbiBvbk5vZGVDbGljayhsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogdm9pZCB7XG4gIHNlbGVjdGVkTm9kZUlkLnZhbHVlID0gbG4uaWRcbiAgaWYgKHByb3BzLmZvY3VzZWROb2RlSWQgPT09IGxuLmlkKSB7XG4gICAgZW1pdCgnY2xlYXJGb2N1cycpXG4gIH1cbn1cblxuZnVuY3Rpb24gb25Ob2RlRGJsQ2xpY2sobG46IExheW91dENhdGVnb3J5Tm9kZSk6IHZvaWQge1xuICBjdHhNZW51Lm9wZW4gPSBmYWxzZVxuICBvcGVuUmVuYW1lRGlhbG9nKGxuLmlkKVxufVxuXG5mdW5jdGlvbiBvbk5vZGVNZW51Q2xpY2sobG46IExheW91dENhdGVnb3J5Tm9kZSwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgc2VsZWN0ZWROb2RlSWQudmFsdWUgPSBsbi5pZFxuICBvcGVuQ29udGV4dE1lbnVGb3JDYXRlZ29yeShsbi5pZCwgJ25vZGUnLCBldmVudCwgIWxuLmlzTGVhZilcbn1cblxuZnVuY3Rpb24gb25Ob2RlTm90ZUNsaWNrKGxuOiBMYXlvdXRDYXRlZ29yeU5vZGUpOiB2b2lkIHtcbiAgc2VsZWN0ZWROb2RlSWQudmFsdWUgPSBsbi5pZFxuICBvcGVuTm90ZURpYWxvZyhsbi5pZClcbn1cblxuZnVuY3Rpb24gb25Ob2RlQ29udGV4dE1lbnUobG46IExheW91dENhdGVnb3J5Tm9kZSwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgc2VsZWN0ZWROb2RlSWQudmFsdWUgPSBsbi5pZFxuICBvcGVuQ29udGV4dE1lbnVGb3JDYXRlZ29yeShsbi5pZCwgJ25vZGUnLCBldmVudCwgIWxuLmlzTGVhZilcbn1cblxuZnVuY3Rpb24gb25EZXNjcmlwdGVtQ2xpY2soZGVzYzogTGF5b3V0RGVzY3JpcHRlbUJveCk6IHZvaWQge1xuICBpZiAoIWRlc2MuZGVzY3JpcHRlbUlkKSByZXR1cm5cbiAgaWYgKGlzdG9yZS5oaWdobGlnaHRlZERlc2NyaXB0ZW1JZCA9PT0gZGVzYy5kZXNjcmlwdGVtSWQpIHtcbiAgICBpc3RvcmUuaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQgPSAnJ1xuICB9IGVsc2Uge1xuICAgIGlzdG9yZS5oaWdobGlnaHRlZERlc2NyaXB0ZW1JZCA9IGRlc2MuZGVzY3JpcHRlbUlkXG4gIH1cbn1cblxuZnVuY3Rpb24gb25SZWxhdGlvbkNsaWNrKHJlbDogUmVuZGVyZWRSZWxhdGlvbiwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgaWYgKHJlbC5raW5kID09PSAnZGVzY3JpcHRlbScpIHJldHVyblxuICBvcGVuQ29udGV4dE1lbnVGb3JDYXRlZ29yeShyZWwucGFyZW50SWQsICdyZWxhdGlvbicsIGV2ZW50KVxufVxuXG5mdW5jdGlvbiBvblJlcGFyZW50Tm9kZShzb3VyY2VJZDogc3RyaW5nLCB0YXJnZXRQYXJlbnRJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICBjb25zdCBvayA9IGVkaXRpbmcucmVwYXJlbnRDYXRlZ29yeShzb3VyY2VJZCwgdGFyZ2V0UGFyZW50SWQpXG4gIGlmICghb2sgJiYgdGFyZ2V0UGFyZW50SWQgIT09IG51bGwpIHtcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3dhcm5pbmcnLFxuICAgICAgbWVzc2FnZTogdCgnc3luY2hyb25pY1N2Zy5yZXBhcmVudEN5Y2xlRXJyb3InKVxuICAgIH0pXG4gIH1cbn1cblxuZnVuY3Rpb24gb25FeHRlcm5hbERyb3AoZXZlbnQ6IHtcbiAgdHlwZTogc3RyaW5nXG4gIHBheWxvYWQ6IHN0cmluZ1xuICB0YXJnZXROb2RlSWQ6IHN0cmluZyB8IG51bGxcbn0pOiB2b2lkIHtcbiAgZWRpdGluZy5oYW5kbGVFeHRlcm5hbERyb3AoZXZlbnQudHlwZSwgZXZlbnQucGF5bG9hZCwgZXZlbnQudGFyZ2V0Tm9kZUlkKVxufVxuXG5mdW5jdGlvbiBvbkNhbnZhc0NsaWNrKCk6IHZvaWQge1xuICBpZiAocHJvcHMuZm9jdXNlZE5vZGVJZCkge1xuICAgIGVtaXQoJ2NsZWFyRm9jdXMnKVxuICB9XG59XG5cbmZ1bmN0aW9uIHVwZGF0ZURldGFjaGVkTW9kZWwoKTogdm9pZCB7XG4gIGlmIChlZGl0ZWRNb2RlbC52YWx1ZSkge1xuICAgIHN0b3JlLmJ1aWxkU3luY2hyb25pY01vZGVsRnJvbUdyYXBocyhlZGl0ZWRNb2RlbC52YWx1ZSwgcHJvcHMuZ2VuZXJpY0dyYXBocylcbiAgfVxufVxuXG5mdW5jdGlvbiBjbG9zZUVkaXRlZE1vZGVsKCk6IHZvaWQge1xuICBpc3RvcmUuc2V0RWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCgnJylcbn1cblxuZnVuY3Rpb24gZG9FeHBvcnRTdmcoKTogdm9pZCB7XG4gIGNvbnN0IG1hcmt1cCA9IGdyYXBoUmVmLnZhbHVlPy5leHBvcnRTdmdNYXJrdXAoKVxuICBpZiAoIW1hcmt1cCkgcmV0dXJuXG4gIGNvbnN0IGZpbGVuYW1lID0gdGltZXN0YW1wQWRkKGAke3Byb3BzLnByb2plY3RJZH0tJHtwcm9wcy5tb2RlbElkfS0ke3Byb3BzLm5vdGF0aW9ufS5zdmdgKVxuICBleHBvcnRGaWxlKGZpbGVuYW1lLCBtYXJrdXAsICdpbWFnZS9zdmcreG1sJylcbn1cblxuZGVmaW5lRXhwb3NlKHtcbiAgZm9jdXNOb2RlOiAobm9kZUlkOiBzdHJpbmcpID0+IGdyYXBoUmVmLnZhbHVlPy5mb2N1c05vZGUobm9kZUlkKVxufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnN2Zy1tb2RlbC1lZGl0b3Ige1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xufVxuXG4uc3ZnLWVkaXRvci10b29sYmFyIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIG1pbi1oZWlnaHQ6IDM2cHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuXG4uZWRpdG9yLW1vbWVudC1uYW1lIHtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBtYXgtd2lkdGg6IDI0MHB4O1xufVxuXG4ubWluLXctMCB7XG4gIG1pbi13aWR0aDogMDtcbn1cbjwvc3R5bGU+XG4iLCIvKipcbiAqIFNoYXJlZCByZWFjdGl2ZSBzdGF0ZSBhbmQgdW5kb2FibGUgZWRpdGluZyAvIGRyYWctYW5kLWRyb3AgaGFuZGxlcnMgZm9yIGFcbiAqIHNwZWNpZmljIG1vbWVudCBpbnNpZGUgdGhlIGlzb2xhdGVkIEludGVydmlldyBXb3Jrc3BhY2UuXG4gKlxuICogUmV1c2VkIGlkZW50aWNhbGx5IGJ5IGJvdGggc3BlY2lmaWMgZGlhY2hyb25pYyBsYXlvdXQgbW9kZXM6XG4gKiAtIE5lc3RlZCB2aWV3IChgSW50ZXJ2aWV3TW9tZW50Q2FyZC52dWVgKVxuICogLSBTdGFja2VkIC8gb3JpZ2luYWwtc3R5bGUgdmlldyAoYEludGVydmlld01vbWVudFN0YWNrZWROb2RlLnZ1ZWApXG4gKi9cblxuaW1wb3J0IHsgY29tcHV0ZWQsIHR5cGUgUmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUXVhc2FyIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHsgc3RvcmVUb1JlZnMgfSBmcm9tICdwaW5pYSdcbmltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUsIHR5cGUgR3JhcGhJbmZvIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcbmltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB7IHVzZURpYWNocm9uaWNNdXRhdGlvbnMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY011dGF0aW9ucydcbmltcG9ydCB7IGdldEdkY1Zpc3VhbE1ldGEgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9nZGNUcmVlJ1xuaW1wb3J0IHR5cGUgeyBHZGNOb2RlIH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5cbi8qKiBSZWFjdGl2ZSBpbnB1dHMgcmVxdWlyZWQgYnkgYHVzZUludGVydmlld01vbWVudEFjdGlvbnNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBVc2VJbnRlcnZpZXdNb21lbnRBY3Rpb25zUGFyYW1zIHtcbiAgcHJvamVjdElkOiBSZWY8c3RyaW5nPlxuICBtb21lbnRJZDogUmVmPHN0cmluZz5cbiAgZ2VuZXJpY0dyYXBoczogUmVmPEdyYXBoSW5mbz5cbiAgZ2RjTWFwOiBSZWY8UmVjb3JkPHN0cmluZywgR2RjTm9kZT4+XG59XG5cbi8qKlxuICogUHJvdmlkZXMgcmVhY3RpdmUgbW9tZW50IHN0YXRlLCBHREMgYXNzaWdubWVudC9jcmVhdGlvbiBhY3Rpb25zLCBhbmQgYWxsXG4gKiBEcm9wWm9uZSAvIEVsZW1lbnRNZW51IGhhbmRsZXJzIGJhY2tlZCBieSDOvFBNVCdzIG5hdGl2ZSB1bmRvYWJsZSBzdG9yZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUludGVydmlld01vbWVudEFjdGlvbnMgKHBhcmFtczogVXNlSW50ZXJ2aWV3TW9tZW50QWN0aW9uc1BhcmFtcykge1xuICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbiAgY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuICBjb25zdCBoaXN0b3J5ID0gdXNlSGlzdG9yeSgpXG4gIGNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuICBjb25zdCB7XG4gICAgYXNzaWduR2RjVG9Nb21lbnQsXG4gICAgcmVtb3ZlR2RjRnJvbU1vbWVudCxcbiAgICByZXBsYWNlTW9tZW50R2RjLFxuICAgIGNyZWF0ZUFuZEFzc2lnblJvb3RHZGNcbiAgfSA9IHVzZURpYWNocm9uaWNNdXRhdGlvbnMoKVxuXG4gIGNvbnN0IHsgZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCwgaGlnaGxpZ2h0ZWRNb21lbnRJZCB9ID0gc3RvcmVUb1JlZnMoaXN0b3JlKVxuXG4gIGNvbnN0IG1vbWVudCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldE1vbWVudChwYXJhbXMubW9tZW50SWQudmFsdWUpKVxuXG4gIGNvbnN0IGlzSGlnaGxpZ2h0ZWQgPSBjb21wdXRlZCgoKSA9PiBwYXJhbXMubW9tZW50SWQudmFsdWUgPT09IGhpZ2hsaWdodGVkTW9tZW50SWQudmFsdWUpXG5cbiAgY29uc3QgaXNFZGl0ZWRNb2RlbCA9IGNvbXB1dGVkKFxuICAgICgpID0+IG1vbWVudC52YWx1ZT8uc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkID09PSBlZGl0ZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkLnZhbHVlXG4gIClcblxuICBjb25zdCBwcmltYXJ5R2RjTm9kZSA9IGNvbXB1dGVkPEdkY05vZGUgfCBudWxsPigoKSA9PiB7XG4gICAgY29uc3QgZmlyc3QgPSBtb21lbnQudmFsdWU/LmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcz8uWzBdXG4gICAgaWYgKCFmaXJzdCkgcmV0dXJuIG51bGxcbiAgICByZXR1cm4gcGFyYW1zLmdkY01hcC52YWx1ZVtmaXJzdC5pZF0gPz8gbnVsbFxuICB9KVxuXG4gIGNvbnN0IHByaW1hcnlHZGNNZXRhID0gY29tcHV0ZWQoKCkgPT5cbiAgICBnZXRHZGNWaXN1YWxNZXRhKHByaW1hcnlHZGNOb2RlLnZhbHVlPy5pZCwgcGFyYW1zLmdkY01hcC52YWx1ZSlcbiAgKVxuXG4gIGNvbnN0IGV4cGFuZCA9IGNvbXB1dGVkKHtcbiAgICBnZXQgKCkge1xuICAgICAgcmV0dXJuIG1vbWVudC52YWx1ZSA/IG1vbWVudC52YWx1ZS5pc0V4cGFuZGVkIDogdHJ1ZVxuICAgIH0sXG4gICAgc2V0ICh2YWx1ZTogYm9vbGVhbikge1xuICAgICAgc3RvcmUudXBkYXRlTW9tZW50KHBhcmFtcy5tb21lbnRJZC52YWx1ZSwgeyBpc0V4cGFuZGVkOiB2YWx1ZSB9KVxuICAgIH1cbiAgfSlcblxuICBjb25zdCBtb21lbnROYW1lID0gY29tcHV0ZWQoe1xuICAgIGdldCAoKSB7XG4gICAgICByZXR1cm4gbW9tZW50LnZhbHVlID8gbW9tZW50LnZhbHVlLm5hbWUgOiAnJ1xuICAgIH0sXG4gICAgc2V0ICh2YWx1ZTogc3RyaW5nKSB7XG4gICAgICBzdG9yZS51cGRhdGVNb21lbnQocGFyYW1zLm1vbWVudElkLnZhbHVlLCB7IG5hbWU6IHZhbHVlIH0pXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9XG4gIH0pXG5cbiAgY29uc3QgbW9tZW50Q29sb3IgPSBjb21wdXRlZCh7XG4gICAgZ2V0ICgpIHtcbiAgICAgIHJldHVybiBtb21lbnQudmFsdWUgPyBtb21lbnQudmFsdWUuY29sb3IgOiAnJ1xuICAgIH0sXG4gICAgc2V0IChjb2xvcjogc3RyaW5nKSB7XG4gICAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ1NldCBtb21lbnQgY29sb3InKVxuICAgICAgdHJ5IHtcbiAgICAgICAgc3RvcmUudXBkYXRlTW9tZW50Q29sb3IocGFyYW1zLm1vbWVudElkLnZhbHVlLCBjb2xvcilcbiAgICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSB7XG4gICAgICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICAgICAgfVxuICAgICAgICB0aHJvdyBlcnJcbiAgICAgIH1cbiAgICB9XG4gIH0pXG5cbiAgZnVuY3Rpb24gaGlnaGxpZ2h0VG9nZ2xlICgpOiB2b2lkIHtcbiAgICBpZiAoaGlnaGxpZ2h0ZWRNb21lbnRJZC52YWx1ZSA9PT0gcGFyYW1zLm1vbWVudElkLnZhbHVlKSB7XG4gICAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZCgnJylcbiAgICB9IGVsc2Uge1xuICAgICAgaXN0b3JlLnNldEhpZ2hsaWdodGVkTW9tZW50SWQocGFyYW1zLm1vbWVudElkLnZhbHVlKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHNob3dDb250ZW50ICgpOiB2b2lkIHtcbiAgICBpZiAobW9tZW50LnZhbHVlICYmICFtb21lbnQudmFsdWUuaXNFeHBhbmRlZCkge1xuICAgICAgc3RvcmUudXBkYXRlTW9tZW50KHBhcmFtcy5tb21lbnRJZC52YWx1ZSwgeyBpc0V4cGFuZGVkOiB0cnVlIH0pXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZWRpdE1vZGVsIChtb2RlbElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBsZXQgdGFyZ2V0SWQgPSBtb2RlbElkXG4gICAgaWYgKCF0YXJnZXRJZCkge1xuICAgICAgY29uc3Qgc3BlY2lmaWNzeW5jaHJvbmljbW9kZWwgPSBzdG9yZS5nZXRSZXBvKCkuU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwubWFrZSh7XG4gICAgICAgIG5hbWU6ICdJbml0aWFsJyxcbiAgICAgICAgY2F0ZWdvcmllczogW11cbiAgICAgIH0pXG4gICAgICBzdG9yZS51cGRhdGVNb21lbnQocGFyYW1zLm1vbWVudElkLnZhbHVlLCB7IHNwZWNpZmljc3luY2hyb25pY21vZGVsIH0pXG4gICAgICB0YXJnZXRJZCA9IHNwZWNpZmljc3luY2hyb25pY21vZGVsLmlkXG4gICAgfVxuICAgIGlmIChlZGl0ZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkLnZhbHVlID09PSB0YXJnZXRJZCkge1xuICAgICAgaXN0b3JlLnNldEVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQoJycpXG4gICAgfSBlbHNlIHtcbiAgICAgIGlzdG9yZS5zZXRFZGl0ZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkKHRhcmdldElkKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGNsZWFyTW9kZWwgKCk6IHZvaWQge1xuICAgIGNvbnN0IG1vZGVsSWQgPSBtb21lbnQudmFsdWU/LnNwZWNpZmljc3luY2hyb25pY21vZGVsPy5pZFxuICAgIGlmIChtb2RlbElkKSB7XG4gICAgICBzdG9yZS5jbGVhclNwZWNpZmljU3luY2hyb25pY01vZGVsKG1vZGVsSWQpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiB0b2dnbGVUcmFuc2l0aW9uYWwgKCk6IHZvaWQge1xuICAgIGlmIChtb21lbnQudmFsdWUpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZU1vbWVudChwYXJhbXMubW9tZW50SWQudmFsdWUsIHtcbiAgICAgICAgaXNUcmFuc2l0aW9uYWw6ICFtb21lbnQudmFsdWUuaXNUcmFuc2l0aW9uYWxcbiAgICAgIH0pXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkZWxldGVNb21lbnQgKCk6IHZvaWQge1xuICAgIHN0b3JlLmRlbGV0ZU1vbWVudChwYXJhbXMubW9tZW50SWQudmFsdWUpXG4gICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gIH1cblxuICBmdW5jdGlvbiBvblJlbW92ZUdkYyAoKTogdm9pZCB7XG4gICAgaWYgKCFtb21lbnQudmFsdWUgfHwgIXByaW1hcnlHZGNOb2RlLnZhbHVlKSByZXR1cm5cbiAgICBjb25zdCByZW1vdmVkTmFtZSA9IHByaW1hcnlHZGNOb2RlLnZhbHVlLm5hbWVcbiAgICByZW1vdmVHZGNGcm9tTW9tZW50KHByaW1hcnlHZGNOb2RlLnZhbHVlLmlkLCBwYXJhbXMubW9tZW50SWQudmFsdWUpXG4gICAgJHEubm90aWZ5KHtcbiAgICAgIHR5cGU6ICdpbmZvJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZ2RjUmVtb3ZlZE5vdGlmeScsIHtcbiAgICAgICAgY2F0ZWdvcnk6IHJlbW92ZWROYW1lLFxuICAgICAgICBtb21lbnQ6IG1vbWVudC52YWx1ZS5uYW1lXG4gICAgICB9KSxcbiAgICAgIHRpbWVvdXQ6IDIyMDBcbiAgICB9KVxuICB9XG5cbiAgZnVuY3Rpb24gb25TZWxlY3RHZGNGcm9tTWVudSAoY2F0ZWdvcnlJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCFtb21lbnQudmFsdWUpIHJldHVyblxuICAgIGNvbnN0IHRhcmdldEdkYyA9IHBhcmFtcy5nZGNNYXAudmFsdWVbY2F0ZWdvcnlJZF1cbiAgICBpZiAoIXRhcmdldEdkYykgcmV0dXJuXG4gICAgaWYgKHByaW1hcnlHZGNOb2RlLnZhbHVlPy5pZCA9PT0gY2F0ZWdvcnlJZCkgcmV0dXJuXG5cbiAgICBpZiAoIXByaW1hcnlHZGNOb2RlLnZhbHVlKSB7XG4gICAgICBhc3NpZ25HZGNUb01vbWVudChjYXRlZ29yeUlkLCBwYXJhbXMubW9tZW50SWQudmFsdWUpXG4gICAgICAkcS5ub3RpZnkoe1xuICAgICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmdkY0Fzc2lnbmVkTm90aWZ5Jywge1xuICAgICAgICAgIGNhdGVnb3J5OiB0YXJnZXRHZGMubmFtZSxcbiAgICAgICAgICBtb21lbnQ6IG1vbWVudC52YWx1ZS5uYW1lXG4gICAgICAgIH0pLFxuICAgICAgICB0aW1lb3V0OiAyMjAwXG4gICAgICB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgZXhpc3RpbmdJZHMgPSBtb21lbnQudmFsdWUuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzPy5sZW5ndGhcbiAgICAgID8gbW9tZW50LnZhbHVlLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcy5tYXAoKGcpID0+IGcuaWQpXG4gICAgICA6IFtwcmltYXJ5R2RjTm9kZS52YWx1ZS5pZF1cbiAgICByZXBsYWNlTW9tZW50R2RjKFxuICAgICAgZXhpc3RpbmdJZHMsXG4gICAgICBjYXRlZ29yeUlkLFxuICAgICAgcGFyYW1zLm1vbWVudElkLnZhbHVlLFxuICAgICAgbW9tZW50LnZhbHVlLm5hbWUsXG4gICAgICB0YXJnZXRHZGMubmFtZVxuICAgIClcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZ2RjUmVwbGFjZWROb3RpZnknLCB7XG4gICAgICAgIG1vbWVudDogbW9tZW50LnZhbHVlLm5hbWUsXG4gICAgICAgIGNhdGVnb3J5OiB0YXJnZXRHZGMubmFtZVxuICAgICAgfSksXG4gICAgICB0aW1lb3V0OiAyMjAwXG4gICAgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uQ3JlYXRlUm9vdEdkYyAoKTogdm9pZCB7XG4gICAgaWYgKCFtb21lbnQudmFsdWUpIHJldHVyblxuICAgIGNvbnN0IGN1cnJlbnRNb21lbnROYW1lID0gbW9tZW50LnZhbHVlLm5hbWVcbiAgICAkcS5kaWFsb2coe1xuICAgICAgdGl0bGU6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuY3JlYXRlTmV3Um9vdEdkY1RpdGxlJyksXG4gICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmNyZWF0ZU5ld1Jvb3RHZGNNZXNzYWdlJyksXG4gICAgICBwcm9tcHQ6IHtcbiAgICAgICAgbW9kZWw6ICcnLFxuICAgICAgICB0eXBlOiAndGV4dCdcbiAgICAgIH0sXG4gICAgICBjYW5jZWw6IHRydWUsXG4gICAgICBwZXJzaXN0ZW50OiB0cnVlXG4gICAgfSkub25PaygobmV3TmFtZTogc3RyaW5nKSA9PiB7XG4gICAgICBjb25zdCB0cmltbWVkID0gKG5ld05hbWUgfHwgJycpLnRyaW0oKVxuICAgICAgaWYgKCF0cmltbWVkKSByZXR1cm5cbiAgICAgIGNvbnN0IGV4aXN0aW5nSWRzID0gbW9tZW50LnZhbHVlPy5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXM/Lmxlbmd0aFxuICAgICAgICA/IG1vbWVudC52YWx1ZS5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMubWFwKChnKSA9PiBnLmlkKVxuICAgICAgICA6IFtdXG4gICAgICBjb25zdCBjcmVhdGVkSWQgPSBjcmVhdGVBbmRBc3NpZ25Sb290R2RjKFxuICAgICAgICB0cmltbWVkLFxuICAgICAgICBwYXJhbXMucHJvamVjdElkLnZhbHVlLFxuICAgICAgICBwYXJhbXMubW9tZW50SWQudmFsdWUsXG4gICAgICAgIGN1cnJlbnRNb21lbnROYW1lLFxuICAgICAgICBleGlzdGluZ0lkc1xuICAgICAgKVxuICAgICAgaWYgKGNyZWF0ZWRJZCkge1xuICAgICAgICAkcS5ub3RpZnkoe1xuICAgICAgICAgIHR5cGU6ICdwb3NpdGl2ZScsXG4gICAgICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5nZGNDcmVhdGVkQW5kQXNzaWduZWROb3RpZnknLCB7XG4gICAgICAgICAgICBjYXRlZ29yeTogdHJpbW1lZCxcbiAgICAgICAgICAgIG1vbWVudDogY3VycmVudE1vbWVudE5hbWVcbiAgICAgICAgICB9KSxcbiAgICAgICAgICB0aW1lb3V0OiAyMjAwXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5IChjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIW1vbWVudC52YWx1ZSkgcmV0dXJuXG4gICAgY29uc3QgdGFyZ2V0R2RjID0gcGFyYW1zLmdkY01hcC52YWx1ZVtjYXRlZ29yeUlkXVxuICAgIGlmICghdGFyZ2V0R2RjIHx8ICFwcmltYXJ5R2RjTm9kZS52YWx1ZSkge1xuICAgICAgYXNzaWduR2RjVG9Nb21lbnQoY2F0ZWdvcnlJZCwgcGFyYW1zLm1vbWVudElkLnZhbHVlKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGlmIChwcmltYXJ5R2RjTm9kZS52YWx1ZS5pZCA9PT0gY2F0ZWdvcnlJZCkgcmV0dXJuXG5cbiAgICBjb25zdCBjdXJyZW50R2RjID0gcHJpbWFyeUdkY05vZGUudmFsdWVcbiAgICBjb25zdCBjdXJyZW50TW9tZW50TmFtZSA9IG1vbWVudC52YWx1ZS5uYW1lXG4gICAgJHEuZGlhbG9nKHtcbiAgICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnJlcGxhY2VHZGNUaXRsZScpLFxuICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5yZXBsYWNlR2RjTWVzc2FnZScsIHtcbiAgICAgICAgbW9tZW50OiBjdXJyZW50TW9tZW50TmFtZSxcbiAgICAgICAgY3VycmVudDogY3VycmVudEdkYy5mdWxsTmFtZSxcbiAgICAgICAgbmV4dDogdGFyZ2V0R2RjLmZ1bGxOYW1lXG4gICAgICB9KSxcbiAgICAgIGNhbmNlbDogdHJ1ZSxcbiAgICAgIHBlcnNpc3RlbnQ6IHRydWVcbiAgICB9KS5vbk9rKCgpID0+IHtcbiAgICAgIGNvbnN0IGV4aXN0aW5nSWRzID0gbW9tZW50LnZhbHVlPy5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXM/Lmxlbmd0aFxuICAgICAgICA/IG1vbWVudC52YWx1ZS5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMubWFwKChnKSA9PiBnLmlkKVxuICAgICAgICA6IFtjdXJyZW50R2RjLmlkXVxuICAgICAgcmVwbGFjZU1vbWVudEdkYyhcbiAgICAgICAgZXhpc3RpbmdJZHMsXG4gICAgICAgIGNhdGVnb3J5SWQsXG4gICAgICAgIHBhcmFtcy5tb21lbnRJZC52YWx1ZSxcbiAgICAgICAgY3VycmVudE1vbWVudE5hbWUsXG4gICAgICAgIHRhcmdldEdkYy5uYW1lXG4gICAgICApXG4gICAgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWREZXNjcmlwdGVtIChkZXNjcmlwdGVtSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGRlc2NyaXB0ZW0gPSBzdG9yZS5nZXREZXNjcmlwdGVtKGRlc2NyaXB0ZW1JZClcbiAgICBpZiAoZGVzY3JpcHRlbSkge1xuICAgICAgc3RvcmUuYWRkVGV4dFNlbGVjdGlvblRvTW9tZW50KGRlc2NyaXB0ZW0udG9KU09OKCksIHBhcmFtcy5tb21lbnRJZC52YWx1ZSlcbiAgICAgIHN0b3JlLmRlbGV0ZURlc2NyaXB0ZW0oZGVzY3JpcHRlbUlkKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgICBzaG93Q29udGVudCgpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZEFubm90YXRpb24gKGFubm90YXRpb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgYW5ub3RhdGlvbiA9IHN0b3JlLmdldEFubm90YXRpb24oYW5ub3RhdGlvbklkKVxuICAgIGlmIChhbm5vdGF0aW9uKSB7XG4gICAgICBzdG9yZS5hZGRUZXh0U2VsZWN0aW9uVG9Nb21lbnQoYW5ub3RhdGlvbi50b0pTT04oKSwgcGFyYW1zLm1vbWVudElkLnZhbHVlKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgICBzaG93Q29udGVudCgpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZFNlbGVjdGlvbiAoc2VsZWN0aW9uRGF0YTogc3RyaW5nKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNlbGVjdGlvbiA9IEpTT04ucGFyc2Uoc2VsZWN0aW9uRGF0YSlcbiAgICAgIHN0b3JlLmFkZFRleHRTZWxlY3Rpb25Ub01vbWVudChzZWxlY3Rpb24sIHBhcmFtcy5tb21lbnRJZC52YWx1ZSlcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgICAgc2hvd0NvbnRlbnQoKVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIG1hbGZvcm1lZCBkcmFnIHBheWxvYWRcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkTW9tZW50IChzb3VyY2VNb21lbnRJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgc3RvcmUuY29weU1vbWVudChzb3VyY2VNb21lbnRJZCwgcGFyYW1zLm1vbWVudElkLnZhbHVlKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgIHNob3dDb250ZW50KClcbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWROZXdNb21lbnQgKHNvdXJjZU1vbWVudElkOiBzdHJpbmcsIHdoZXJlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoc291cmNlTW9tZW50SWQgJiYgc291cmNlTW9tZW50SWQgPT09IHBhcmFtcy5tb21lbnRJZC52YWx1ZSkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGlmICghc291cmNlTW9tZW50SWQpIHtcbiAgICAgIHN0b3JlLmFkZE1vbWVudChpc3RvcmUubmV3TW9tZW50SWQoKSwgcGFyYW1zLm1vbWVudElkLnZhbHVlLCB3aGVyZSlcbiAgICB9IGVsc2Uge1xuICAgICAgc3RvcmUubW92ZU1vbWVudChzb3VyY2VNb21lbnRJZCwgcGFyYW1zLm1vbWVudElkLnZhbHVlLCB3aGVyZSlcbiAgICB9XG4gICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgc2hvd0NvbnRlbnQoKVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZFNwZWNpZmljU3luY2hyb25pY01vZGVsIChzc21JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbW9kZWxJZCA9IG1vbWVudC52YWx1ZT8uc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkXG4gICAgaWYgKG1vZGVsSWQpIHtcbiAgICAgIHN0b3JlLmNvcHlTcGVjaWZpY1N5bmNocm9uaWNNb2RlbFRvTW9kZWwoc3NtSWQsIG1vZGVsSWQpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkQ29sb3IgKGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ0Ryb3AgbW9tZW50IGNvbG9yJylcbiAgICB0cnkge1xuICAgICAgc3RvcmUudXBkYXRlTW9tZW50Q29sb3IocGFyYW1zLm1vbWVudElkLnZhbHVlLCBjb2xvcilcbiAgICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3Blbikge1xuICAgICAgICBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgICAgfVxuICAgICAgdGhyb3cgZXJyXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IChzc2NJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbW9kZWxJZCA9IG1vbWVudC52YWx1ZT8uc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkXG4gICAgaWYgKG1vZGVsSWQpIHtcbiAgICAgIHN0b3JlLmNvcHlTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVRvTW9kZWwoc3NjSWQsIG1vZGVsSWQsIHRydWUpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeSAobmFtZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbW9kZWxJZCA9IG1vbWVudC52YWx1ZT8uc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkXG4gICAgaWYgKG1vZGVsSWQgJiYgbmFtZSkge1xuICAgICAgY29uc3QgZ2VuZXJpY0luZm8gPSBwYXJhbXMuZ2VuZXJpY0dyYXBocy52YWx1ZS5ieU5hbWVbbmFtZV1cbiAgICAgIHN0b3JlLmFkZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KFxuICAgICAgICBuYW1lLFxuICAgICAgICBtb2RlbElkLFxuICAgICAgICBgaW5tb2RlbDoke21vZGVsSWR9YCxcbiAgICAgICAgbnVsbCxcbiAgICAgICAgZ2VuZXJpY0luZm8/LmFic3RyYWN0aW9uVHlwZSA/PyAnJ1xuICAgICAgKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZENyZWF0aW5nRGVzY3JpcHRlbSAoZGVzY3JpcHRlbUlkOiBzdHJpbmcsIHdoZXJlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBkZXNjcmlwdGVtID0gc3RvcmUuZ2V0RGVzY3JpcHRlbShkZXNjcmlwdGVtSWQpXG4gICAgaWYgKGRlc2NyaXB0ZW0gJiYgbW9tZW50LnZhbHVlKSB7XG4gICAgICBzdG9yZS5hZGRNb21lbnQoaXN0b3JlLm5ld01vbWVudElkKCksIHBhcmFtcy5tb21lbnRJZC52YWx1ZSwgd2hlcmUsIGRlc2NyaXB0ZW0udG9KU09OKCkpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICAgIHNob3dDb250ZW50KClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uIChhbm5vdGF0aW9uSWQ6IHN0cmluZywgd2hlcmU6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGFubm90YXRpb24gPSBzdG9yZS5nZXRBbm5vdGF0aW9uKGFubm90YXRpb25JZClcbiAgICBpZiAoYW5ub3RhdGlvbiAmJiBtb21lbnQudmFsdWUpIHtcbiAgICAgIHN0b3JlLmFkZE1vbWVudChpc3RvcmUubmV3TW9tZW50SWQoKSwgcGFyYW1zLm1vbWVudElkLnZhbHVlLCB3aGVyZSwgYW5ub3RhdGlvbi50b0pTT04oKSlcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgICAgc2hvd0NvbnRlbnQoKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvbiAoc2VsZWN0aW9uRGF0YTogc3RyaW5nLCB3aGVyZTogc3RyaW5nKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNlbGVjdGlvbiA9IEpTT04ucGFyc2Uoc2VsZWN0aW9uRGF0YSlcbiAgICAgIGlmIChtb21lbnQudmFsdWUpIHtcbiAgICAgICAgc3RvcmUuYWRkTW9tZW50KGlzdG9yZS5uZXdNb21lbnRJZCgpLCBwYXJhbXMubW9tZW50SWQudmFsdWUsIHdoZXJlLCBzZWxlY3Rpb24pXG4gICAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgICAgICBzaG93Q29udGVudCgpXG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgbWFsZm9ybWVkIGRyYWcgcGF5bG9hZFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IG1lbnVBY3Rpb25zID0gY29tcHV0ZWQ8TmFtZWRBY3Rpb25bXT4oKCkgPT4gW1xuICAgIFtcbiAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmVkaXRTeW5jaHJvbmljTW9kZWwnKSxcbiAgICAgICgpID0+IGVkaXRNb2RlbChtb21lbnQudmFsdWU/LnNwZWNpZmljc3luY2hyb25pY21vZGVsPy5pZCB8fCAnJyksXG4gICAgICB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5lZGl0U3luY2hyb25pY01vZGVsJylcbiAgICBdLFxuICAgIFtcbiAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmNsZWFyU3luY2hyb25pY01vZGVsJyksXG4gICAgICAoKSA9PiBjbGVhck1vZGVsKCksXG4gICAgICB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5jbGVhclN5bmNocm9uaWNNb2RlbCcpXG4gICAgXSxcbiAgICBbXG4gICAgICB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy50b2dnbGVUcmFuc2l0aW9uYWwnKSxcbiAgICAgICgpID0+IHRvZ2dsZVRyYW5zaXRpb25hbCgpLFxuICAgICAgdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MudG9nZ2xlVHJhbnNpdGlvbmFsJylcbiAgICBdLFxuICAgIFtcbiAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmRlbGV0ZU1vbWVudCcpLFxuICAgICAgKCkgPT4gZGVsZXRlTW9tZW50KCksXG4gICAgICB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5kZWxldGVNb21lbnQnKVxuICAgIF1cbiAgXSlcblxuICByZXR1cm4ge1xuICAgIG1vbWVudCxcbiAgICBpc0hpZ2hsaWdodGVkLFxuICAgIGlzRWRpdGVkTW9kZWwsXG4gICAgcHJpbWFyeUdkY05vZGUsXG4gICAgcHJpbWFyeUdkY01ldGEsXG4gICAgZXhwYW5kLFxuICAgIG1vbWVudE5hbWUsXG4gICAgbW9tZW50Q29sb3IsXG4gICAgaGlnaGxpZ2h0VG9nZ2xlLFxuICAgIGVkaXRNb2RlbCxcbiAgICBvblJlbW92ZUdkYyxcbiAgICBvblNlbGVjdEdkY0Zyb21NZW51LFxuICAgIG9uQ3JlYXRlUm9vdEdkYyxcbiAgICBkcm9wcGVkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeSxcbiAgICBkcm9wcGVkRGVzY3JpcHRlbSxcbiAgICBkcm9wcGVkQW5ub3RhdGlvbixcbiAgICBkcm9wcGVkU2VsZWN0aW9uLFxuICAgIGRyb3BwZWRNb21lbnQsXG4gICAgZHJvcHBlZE5ld01vbWVudCxcbiAgICBkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwsXG4gICAgZHJvcHBlZENvbG9yLFxuICAgIGRyb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSxcbiAgICBkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeSxcbiAgICBkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtLFxuICAgIGRyb3BwZWRDcmVhdGluZ0Fubm90YXRpb24sXG4gICAgZHJvcHBlZENyZWF0aW5nU2VsZWN0aW9uLFxuICAgIG1lbnVBY3Rpb25zXG4gIH1cbn1cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFJldXNhYmxlIHNlbGYtY29udGFpbmVkIHNwZWNpZmljIG1vbWVudCBib3ggKEdEQyBiYW5uZXIgKyBtb21lbnQgaGVhZGVyXG4gICAgd2l0aCBkcmFnL2Ryb3AsIHJlbmFtZSwgY29sb3IsIG1lbnUgKyB0b2dnbGVhYmxlIGRlc2NyaXB0ZW1zICsgc3luY2hyb25pY1xuICAgIG1pbmktdHJlZSkuXG5cbiAgICBTaGFyZWQgaWRlbnRpY2FsbHkgYnkgYm90aCBzcGVjaWZpYyBkaWFjaHJvbmljIHByZXNlbnRhdGlvbnM6XG4gICAgLSBgSW50ZXJ2aWV3TW9tZW50Q2FyZC52dWVgIChuZXN0ZWQgdmlldyDigJQgcGFzc2VzIGNoaWxkcmVuIHZpYSBgI2luc2lkZWAgc2xvdClcbiAgICAtIGBJbnRlcnZpZXdNb21lbnRTdGFja2VkTm9kZS52dWVgIChzdGFja2VkL29yaWdpbmFsIHZpZXcg4oCUIHJlbmRlcnMgY2hpbGRyZW5cbiAgICAgIG91dHNpZGUgYW5kIGRpcmVjdGx5IGJlbG93IHRoaXMgYm94KVxuICAtLT5cbiAgPGRpdlxuICAgIGNsYXNzPVwibW9tZW50LWJveC13cmFwcGVyXCJcbiAgICA6Y2xhc3M9XCJ7XG4gICAgICAnaXMtaGlnaGxpZ2h0ZWQnOiBpc0hpZ2hsaWdodGVkLFxuICAgICAgJ2hhcy10cmFuc2l0aW9uYWwnOiBtb21lbnQuaXNUcmFuc2l0aW9uYWwgJiYgdHJhbnNpdGlvbmFsU3R5bGUgPT09ICdzaG9ydCdcbiAgICB9XCJcbiAgPlxuICAgIDwhLS0gVG9wIEdEQyBUaXRsZSBCYW5uZXIgLS0+XG4gICAgPERpYWNocm9uaWNNb21lbnRCYW5uZXJcbiAgICAgIHJlZj1cImJhbm5lclJlZlwiXG4gICAgICA6Z2RjPVwicHJpbWFyeUdkY05vZGVcIlxuICAgICAgOmdkYy1tZXRhPVwicHJpbWFyeUdkY01ldGFcIlxuICAgICAgOmdkYy1yb290cz1cImdkY1Jvb3RzXCJcbiAgICAgIDpnZGMtbWFwPVwiZ2RjTWFwXCJcbiAgICAgIEByZW1vdmU9XCJlbWl0KCdyZW1vdmVHZGMnKVwiXG4gICAgICBAc2VsZWN0LWdkYz1cImVtaXQoJ3NlbGVjdEdkYycsICRldmVudClcIlxuICAgICAgQGNyZWF0ZS1yb290LWdkYz1cImVtaXQoJ2NyZWF0ZVJvb3RHZGMnKVwiXG4gICAgLz5cblxuICAgIDwhLS0gTW9tZW50IEJvZHkgQm94IC0tPlxuICAgIDxkaXZcbiAgICAgIGNsYXNzPVwibW9tZW50LWJveFwiXG4gICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgIHRyYW5zaXRpb25hbDogbW9tZW50LmlzVHJhbnNpdGlvbmFsLFxuICAgICAgICAndHJhbnNpdGlvbmFsLWJhcic6IG1vbWVudC5pc1RyYW5zaXRpb25hbCAmJiB0cmFuc2l0aW9uYWxTdHlsZSA9PT0gJ2JhcicsXG4gICAgICAgICdpcy1jb21wYWN0LWJveCc6IGlzQ29tcGFjdEJveFxuICAgICAgfVwiXG4gICAgICA6c3R5bGU9XCJ7IGJhY2tncm91bmRDb2xvcjogbW9tZW50LmNvbG9yIHx8ICcjZmZmZmZmJyB9XCJcbiAgICA+XG4gICAgICA8RHJvcFpvbmVcbiAgICAgICAgZGF0YT1cImhlYWRlclwiXG4gICAgICAgIHR5cGVzPVwidXBtdC9kZXNjcmlwdGVtIHVwbXQvYW5ub3RhdGlvbiB1cG10L3NlbGVjdGlvbiB1cG10L2NvbG9yIHVwbXQvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnkgdXBtdC9nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5IHVwbXQvc3BlY2lmaWNzeW5jaHJvbmljbW9kZWwgdXBtdC9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5IHVwbXQvbW9tZW50XCJcbiAgICAgICAgY2xhc3M9XCJtb21lbnQtaGVhZGVyLWRyb3B6b25lXCJcbiAgICAgICAgQGFubm90YXRpb249XCJlbWl0KCdkcm9wcGVkQW5ub3RhdGlvbicsICRldmVudClcIlxuICAgICAgICBAbW9tZW50PVwiZW1pdCgnZHJvcHBlZE1vbWVudCcsICRldmVudClcIlxuICAgICAgICBAc2VsZWN0aW9uPVwiZW1pdCgnZHJvcHBlZFNlbGVjdGlvbicsICRldmVudClcIlxuICAgICAgICBAZGVzY3JpcHRlbT1cImVtaXQoJ2Ryb3BwZWREZXNjcmlwdGVtJywgJGV2ZW50KVwiXG4gICAgICAgIEBzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeT1cImVtaXQoJ2Ryb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeScsICRldmVudClcIlxuICAgICAgICBAZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeT1cImVtaXQoJ2Ryb3BwZWRHZW5lcmljU3luY2hyb25pY0NhdGVnb3J5JywgJGV2ZW50KVwiXG4gICAgICAgIEBzcGVjaWZpY3N5bmNocm9uaWNtb2RlbD1cImVtaXQoJ2Ryb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCcsICRldmVudClcIlxuICAgICAgICBAZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeT1cImVtaXQoJ2Ryb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5JywgJGV2ZW50KVwiXG4gICAgICAgIEBjb2xvcj1cImVtaXQoJ2Ryb3BwZWRDb2xvcicsICRldmVudClcIlxuICAgICAgPlxuICAgICAgICA8Y3VzdG9tLWV4cGFuc2lvbi1pdGVtXG4gICAgICAgICAgdi1tb2RlbD1cImV4cGFuZE1vZGVsXCJcbiAgICAgICAgICBjbGFzcz1cIm1vbWVudC1leHBhbnNpb24tYm9keVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBkZW5zZS10b2dnbGVcbiAgICAgICAgICA6ZHVyYXRpb249XCIwXCJcbiAgICAgICAgICBleHBhbmQtaWNvbi10b2dnbGVcbiAgICAgICAgICBzd2l0Y2gtdG9nZ2xlLXNpZGVcbiAgICAgICAgICBoZWFkZXItY2xhc3M9XCJtb21lbnQtZXhwYW5zaW9uLWhlYWRlciBxLXBhLW5vbmVcIlxuICAgICAgICAgIGV4cGFuZC1pY29uLWNsYXNzPVwibW9tZW50LWV4cGFuZC1pY29uXCJcbiAgICAgICAgICA6dGl0bGU9XCJtb21lbnQubm90ZVwiXG4gICAgICAgID5cbiAgICAgICAgICA8dGVtcGxhdGUgI2hlYWRlcj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb21lbnQtdGl0bGUtcm93IHJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcFwiPlxuICAgICAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgICAgICB0eXBlPVwibW9tZW50XCJcbiAgICAgICAgICAgICAgICA6ZGF0YT1cIm1vbWVudC5pZFwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgY29sIG1pbi13LTBcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cIm1vbWVudC1kLWljb24gcS1tci14c1wiXG4gICAgICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cImVtaXQoJ2hpZ2hsaWdodFRvZ2dsZScpXCJcbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9tZW50LW5hbWUgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgICAgICAgIHt7IG1vbWVudE5hbWVNb2RlbCB9fVxuICAgICAgICAgICAgICAgICAgPHEtcG9wdXAtZWRpdCB2LW1vZGVsPVwibW9tZW50TmFtZU1vZGVsXCIgYXV0by1zYXZlIHYtc2xvdD1cInNjb3BlXCI+XG4gICAgICAgICAgICAgICAgICAgIDxNb21lbnROYW1lSW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICA6bW9tZW50PVwibW9tZW50XCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2hhbmdlPVwic2NvcGUuY2FuY2VsXCJcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgIDwvcS1wb3B1cC1lZGl0PlxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9EcmFnRWxlbWVudD5cblxuICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgY2xhc3M9XCJtb21lbnQtcmlnaHQtdG9vbHMgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCJcbiAgICAgICAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1tZW51LW9wZW4nOiBpc01vbWVudE1lbnVPcGVuIH1cIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtb21lbnQtaG92ZXItdG9vbFwiPlxuICAgICAgICAgICAgICAgICAgPFN5bmNocm9uaWNDb2xvclBpY2tlclxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwibW9tZW50Q29sb3JNb2RlbFwiXG4gICAgICAgICAgICAgICAgICAgIG1vZGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG5cbiAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgIDppY29uPVwibW9tZW50Lm5vdGUgPyAnbWRpLWNoYXQnIDogJ21kaS1jaGF0LW91dGxpbmUnXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LW5vdGUtYnRuXCJcbiAgICAgICAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWVtcHR5JzogIW1vbWVudC5ub3RlIH1cIlxuICAgICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy5hY3Rpb25Ob3RlJylcIlxuICAgICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJvcGVuTW9tZW50Tm90ZURpYWxvZ1wiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcFxuICAgICAgICAgICAgICAgICAgICB2LWlmPVwibW9tZW50Lm5vdGVcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImJnLWJsdWUtZ3JleS0yIHRleHQtYmxhY2tcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8cHJlIGNsYXNzPVwibW9tZW50LW5vdGUtdG9vbHRpcFwiPnt7IG1vbWVudC5ub3RlIH19PC9wcmU+XG4gICAgICAgICAgICAgICAgICA8L3EtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICA8L3EtYnRuPlxuXG4gICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWRvdHMtdmVydGljYWxcIlxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJtb21lbnQtaG92ZXItdG9vbCBtb21lbnQtbWVudS10cmlnZ2VyXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwiaXNNb21lbnRNZW51T3BlblwiXG4gICAgICAgICAgICAgICAgICAgIGFuY2hvcj1cImJvdHRvbSByaWdodFwiXG4gICAgICAgICAgICAgICAgICAgIHNlbGY9XCJ0b3AgcmlnaHRcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cIm1vbWVudC1jdHgtcW1lbnVcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9tZW50LWN0eC1tZW51XCIgQGNsaWNrLnN0b3A+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vbWVudC1jdHgtaGVhZGVyIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG5vLXdyYXBcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cIjE1cHhcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicS1tci14cyB0ZXh0LXByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vbWVudC1jdHgtdGl0bGUgZWxsaXBzaXNcIj57eyBtb21lbnROYW1lTW9kZWwgfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktY2xvc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJpc01vbWVudE1lbnVPcGVuID0gZmFsc2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgIDxxLWxpc3QgZGVuc2UgY2xhc3M9XCJtb21lbnQtY3R4LWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgdi1pZj1cIm1lbnVBY3Rpb25zWzBdXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInJ1bk1lbnVBY3Rpb24oMClcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwibW9tZW50LWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZ3JhcGgtb3V0bGluZVwiIHNpemU9XCIxNnB4XCIgY29sb3I9XCJwcmltYXJ5XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPnt7IG1lbnVBY3Rpb25zWzBdWzBdIH19PC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtaWY9XCJtZW51QWN0aW9uc1sxXVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJydW5NZW51QWN0aW9uKDEpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cIm1vbWVudC1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWVyYXNlclwiIHNpemU9XCIxNnB4XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPnt7IG1lbnVBY3Rpb25zWzFdWzBdIH19PC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtaWY9XCJtZW51QWN0aW9uc1syXVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJydW5NZW51QWN0aW9uKDIpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGF2YXRhciBjbGFzcz1cIm1vbWVudC1jdHgtYXZhdGFyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLXRyYW5zaXRpb25cIiBzaXplPVwiMTZweFwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj57eyBtZW51QWN0aW9uc1syXVswXSB9fTwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwib25PcGVuR2RjUGlja2VyRnJvbU1lbnVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwibW9tZW50LWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtZC1ib3hcIiBzaXplPVwiMTZweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmFzc2lnbkdkY01lbnVUaXRsZScpIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtc2VwYXJhdG9yIHYtaWY9XCJtZW51QWN0aW9uc1szXVwiIGNsYXNzPVwicS1teS14c1wiIC8+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLWl0ZW1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgdi1pZj1cIm1lbnVBY3Rpb25zWzNdXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwidGV4dC1uZWdhdGl2ZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInJ1bk1lbnVBY3Rpb24oMylcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIGNsYXNzPVwibW9tZW50LWN0eC1hdmF0YXJcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZGVsZXRlLW91dGxpbmVcIiBzaXplPVwiMTZweFwiIGNvbG9yPVwibmVnYXRpdmVcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+e3sgbWVudUFjdGlvbnNbM11bMF0gfX08L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLWxpc3Q+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgPCEtLSBEZXNjcmlwdGVtcyAodG9nZ2xlZCBmcm9tIHRvcCB0b29sYmFyKSAtLT5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWlmPVwic2hvd0Rlc2NyaXB0ZW1zXCJcbiAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LWRlc2NyaXB0ZW1zLXNlY3Rpb25cIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxKdXN0aWZpY2F0aW9uUmVwcmVzZW50YXRpb25cbiAgICAgICAgICAgICAgOmp1c3RpZmljYXRpb24taWQ9XCJtb21lbnQuanVzdGlmaWNhdGlvbj8uaWQgPz8gJydcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDwhLS0gU3luY2hyb25pYyBNaW5pLVRyZWUgKFNWRyBtaW5pYXR1cmUpIC0tPlxuICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgIHYtaWY9XCJzeW5jR3JhcGhEYXRhICYmIHN5bmNHcmFwaERhdGEubm9kZXMubGVuZ3RoID4gMFwiXG4gICAgICAgICAgICBjbGFzcz1cInN2Zy1taW5pLW1vbWVudC1ob3N0XCJcbiAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWVkaXRlZCc6IGlzRWRpdGVkTW9kZWwgfVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICB2LWlmPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgICAgICBjbGFzcz1cInN2Zy1taW5pLW1vbWVudC1jYXJkXCJcbiAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdlZGl0TW9kZWwnLCBtb21lbnQuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkIHx8ICcnKVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdmctbWluaS1tb21lbnQtaGVhZGVyIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG5vLXdyYXBcIj5cbiAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJzdmctbWluaS1tb21lbnQtdG9nZ2xlIGVsbGlwc2lzXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwiZW1pdCgndG9nZ2xlU3luY2hyb25pYycsIGZhbHNlKVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAg4pa+IFN5bmMuICh7eyBzeW5jR3JhcGhEYXRhLm5vZGVzLmxlbmd0aCB9fSBjYXQuPHRlbXBsYXRlIHYtaWY9XCJtaW5pRGVzY3JpcHRlbUNvdW50ID4gMFwiPiDCtyB7eyBtaW5pRGVzY3JpcHRlbUNvdW50IH19IGRlc2MuPC90ZW1wbGF0ZT4pXG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxEcmFnRWxlbWVudFxuICAgICAgICAgICAgICAgICAgdi1pZj1cIm1vbWVudC5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbD8uaWRcIlxuICAgICAgICAgICAgICAgICAgdHlwZT1cInNwZWNpZmljc3luY2hyb25pY21vZGVsXCJcbiAgICAgICAgICAgICAgICAgIDpkYXRhPVwibW9tZW50LnNwZWNpZmljc3luY2hyb25pY21vZGVsLmlkXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWdyYXBoLW91dGxpbmVcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInN2Zy1taW5pLWVkaXQtYnRuXCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdlZGl0TW9kZWwnLCBtb21lbnQuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkIHx8ICcnKVwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8U3luY2hyb25pY1N2Z01pbmlQcmV2aWV3XG4gICAgICAgICAgICAgICAgOmRhdGE9XCJzeW5jR3JhcGhEYXRhXCJcbiAgICAgICAgICAgICAgICA6bm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb24gPz8gJ3VtbCdcIlxuICAgICAgICAgICAgICAgIDptYXgtaGVpZ2h0PVwiOTZcIlxuICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgdi1lbHNlIGNsYXNzPVwic3ZnLW1pbmktY29tcGFjdC1iYXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gbm8td3JhcFwiPlxuICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgIGNsYXNzPVwic3ZnLW1pbmktbW9tZW50LXRvZ2dsZSBlbGxpcHNpc1wiXG4gICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCd0b2dnbGVTeW5jaHJvbmljJywgdHJ1ZSlcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAg4pa4IFN5bmMuICh7eyBzeW5jR3JhcGhEYXRhLm5vZGVzLmxlbmd0aCB9fSBjYXQuPHRlbXBsYXRlIHYtaWY9XCJtaW5pRGVzY3JpcHRlbUNvdW50ID4gMFwiPiDCtyB7eyBtaW5pRGVzY3JpcHRlbUNvdW50IH19IGRlc2MuPC90ZW1wbGF0ZT4pICtcbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgIGljb249XCJtZGktZ3JhcGgtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJzdmctbWluaS1lZGl0LWJ0blwiXG4gICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdlZGl0TW9kZWwnLCBtb21lbnQuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWw/LmlkIHx8ICcnKVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG4gICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8IS0tIE9wdGlvbmFsIHNsb3QgZm9yIG5lc3RlZCBjaGlsZCBtb21lbnRzICh1c2VkIGJ5IEludGVydmlld01vbWVudENhcmQpIC0tPlxuICAgICAgPHNsb3QgbmFtZT1cImluc2lkZVwiIC8+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCBuZXh0VGljaywgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUXVhc2FyIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHR5cGUgTW9tZW50IGZyb20gJ3N0b3Jlcy9tb2RlbHMvbW9tZW50J1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcbmltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG5pbXBvcnQgQ3VzdG9tRXhwYW5zaW9uSXRlbSBmcm9tICdjb21wb25lbnRzL0N1c3RvbUV4cGFuc2lvbkl0ZW0udnVlJ1xuaW1wb3J0IERyYWdFbGVtZW50IGZyb20gJ2NvbXBvbmVudHMvRHJhZ0VsZW1lbnQudnVlJ1xuaW1wb3J0IERyb3Bab25lIGZyb20gJ2NvbXBvbmVudHMvRHJvcFpvbmUudnVlJ1xuaW1wb3J0IEp1c3RpZmljYXRpb25SZXByZXNlbnRhdGlvbiBmcm9tICdjb21wb25lbnRzL0p1c3RpZmljYXRpb25SZXByZXNlbnRhdGlvbi52dWUnXG5pbXBvcnQgTW9tZW50TmFtZUlucHV0IGZyb20gJ2NvbXBvbmVudHMvTW9tZW50TmFtZUlucHV0LnZ1ZSdcbmltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB0eXBlIHsgR2RjTm9kZSwgR2RjVmlzdWFsTWV0YSB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3R5cGVzJ1xuaW1wb3J0IHR5cGUgeyBTeW5jaHJvbmljR3JhcGhEYXRhLCBTeW5jaHJvbmljTm90YXRpb24gfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuaW1wb3J0IFN5bmNocm9uaWNTdmdNaW5pUHJldmlldyBmcm9tICdzcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z01pbmlQcmV2aWV3LnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljQ29sb3JQaWNrZXIgZnJvbSAnc3JjL2NvbXBvbmVudHMvc3luY2hyb25pY0dyYXBoL1N5bmNocm9uaWNDb2xvclBpY2tlci52dWUnXG5pbXBvcnQgRGlhY2hyb25pY01vbWVudEJhbm5lciBmcm9tICcuL0RpYWNocm9uaWNNb21lbnRCYW5uZXIudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0ludGVydmlld01vbWVudENvbnRlbnQnXG59KVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczx7XG4gIC8qKiBTcGVjaWZpYyBtb21lbnQgbW9kZWwgaW5zdGFuY2UuICovXG4gIG1vbWVudDogTW9tZW50XG4gIC8qKiBXaGV0aGVyIHRoaXMgbW9tZW50IGlzIGN1cnJlbnRseSBoaWdobGlnaHRlZCBmcm9tIHRoZSB0cmFuc2NyaXB0IG9yIHNpZGViYXIuICovXG4gIGlzSGlnaGxpZ2h0ZWQ6IGJvb2xlYW5cbiAgLyoqIFdoZXRoZXIgdGhpcyBtb21lbnQncyBzeW5jaHJvbmljIG1vZGVsIGlzIGN1cnJlbnRseSBvcGVuIGluIHRoZSBlZGl0b3IuICovXG4gIGlzRWRpdGVkTW9kZWw6IGJvb2xlYW5cbiAgLyoqIEFzc2lnbmVkIHByaW1hcnkgR0RDIG5vZGUsIG9yIG51bGwgaWYgdW5hc3NpZ25lZC4gKi9cbiAgcHJpbWFyeUdkY05vZGU6IEdkY05vZGUgfCBudWxsXG4gIC8qKiBEZXJpdmVkIHBhbGV0dGUgZm9yIHRoZSBwcmltYXJ5IEdEQyAoc3RyaWN0bHkgZnJvbSBtb2RlbCBjb2xvcikuICovXG4gIHByaW1hcnlHZGNNZXRhOiBHZGNWaXN1YWxNZXRhXG4gIC8qKiBQcm9qZWN0IHJvb3QgR0RDIG5vZGVzIGZvciB0aGUgaGllcmFyY2hpY2FsIGFzc2lnbm1lbnQgcGlja2VyLiAqL1xuICBnZGNSb290czogR2RjTm9kZVtdXG4gIC8qKiBQcm9qZWN0IEdEQyBtYXAgZm9yIG1vZGVsIGNvbG9yIHJlc29sdXRpb24uICovXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbiAgLyoqIE9wdGlvbmFsIFNWRyBzeW5jaHJvbmljIGdyYXBoIGRhdGEgZm9yIHRoaXMgbW9tZW50LiAqL1xuICBzeW5jR3JhcGhEYXRhPzogU3luY2hyb25pY0dyYXBoRGF0YSB8IG51bGwgfCB1bmRlZmluZWRcbiAgLyoqIEFjdGl2ZSBTVkcgcmVsYXRpb24gbm90YXRpb24gZm9yIG1pbmlhdHVyZXMuICovXG4gIHN5bmNocm9uaWNOb3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvbiB8IHVuZGVmaW5lZFxuICAvKiogV2hldGhlciBkZXNjcmlwdGVtcyBhcmUgdmlzaWJsZS4gKi9cbiAgc2hvd0Rlc2NyaXB0ZW1zOiBib29sZWFuXG4gIC8qKiBXaGV0aGVyIHN5bmNocm9uaWMgbWluaS10cmVlIGlzIGV4cGFuZGVkLiAqL1xuICBzaG93U3luY2hyb25pYzogYm9vbGVhblxuICAvKiogQ29tcGFjdCBoZWlnaHQgaGludCB3aGVuIGxlYWYgbWluaS10cmVlIGlzIGNvbGxhcHNlZC4gKi9cbiAgaXNDb21wYWN0Qm94PzogYm9vbGVhblxuICAvKiogVHJhbnNpdGlvbmFsIGluZGljYXRvciBzdHlsZTogc2hvcnQgcmVjdGFuZ2xlIChuZXN0ZWQpIG9yIHZlcnRpY2FsIGJhciAoc3RhY2tlZCkuICovXG4gIHRyYW5zaXRpb25hbFN0eWxlPzogJ3Nob3J0JyB8ICdiYXInXG4gIC8qKiBCb3VuZCBtb21lbnQgZXhwYW5zaW9uIHN0YXRlLiAqL1xuICBleHBhbmQ6IGJvb2xlYW5cbiAgLyoqIEJvdW5kIG1vbWVudCBuYW1lLiAqL1xuICBtb21lbnROYW1lOiBzdHJpbmdcbiAgLyoqIEJvdW5kIG1vbWVudCBjb2xvci4gKi9cbiAgbW9tZW50Q29sb3I6IHN0cmluZ1xuICAvKiogQ29udGV4dHVhbCBhY3Rpb25zIGZvciBFbGVtZW50TWVudS4gKi9cbiAgbWVudUFjdGlvbnM6IE5hbWVkQWN0aW9uW11cbn0+KCksIHtcbiAgaXNDb21wYWN0Qm94OiBmYWxzZSxcbiAgdHJhbnNpdGlvbmFsU3R5bGU6ICdzaG9ydCdcbn0pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndXBkYXRlOmV4cGFuZCcsIHZhbHVlOiBib29sZWFuKTogdm9pZFxuICAoZTogJ3VwZGF0ZTptb21lbnROYW1lJywgdmFsdWU6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICd1cGRhdGU6bW9tZW50Q29sb3InLCB2YWx1ZTogc3RyaW5nKTogdm9pZFxuICAoZTogJ2hpZ2hsaWdodFRvZ2dsZScpOiB2b2lkXG4gIChlOiAndG9nZ2xlU3luY2hyb25pYycsIG5leHRFeHBhbmRlZDogYm9vbGVhbik6IHZvaWRcbiAgKGU6ICdlZGl0TW9kZWwnLCBtb2RlbElkOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAncmVtb3ZlR2RjJyk6IHZvaWRcbiAgKGU6ICdzZWxlY3RHZGMnLCBjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAnY3JlYXRlUm9vdEdkYycpOiB2b2lkXG4gIChlOiAnZHJvcHBlZEFubm90YXRpb24nLCBhbm5vdGF0aW9uSWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdkcm9wcGVkTW9tZW50Jywgc291cmNlTW9tZW50SWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdkcm9wcGVkU2VsZWN0aW9uJywgc2VsZWN0aW9uRGF0YTogc3RyaW5nKTogdm9pZFxuICAoZTogJ2Ryb3BwZWREZXNjcmlwdGVtJywgZGVzY3JpcHRlbUlkOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAnZHJvcHBlZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5Jywgc3NjSWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeScsIG5hbWU6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwnLCBzc21JZDogc3RyaW5nKTogdm9pZFxuICAoZTogJ2Ryb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5JywgY2F0ZWdvcnlJZDogc3RyaW5nKTogdm9pZFxuICAoZTogJ2Ryb3BwZWRDb2xvcicsIGNvbG9yOiBzdHJpbmcpOiB2b2lkXG59PigpXG5cbmNvbnN0ICRxID0gdXNlUXVhc2FyKClcbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbmNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCBiYW5uZXJSZWYgPSByZWY8eyBvcGVuUGlja2VyOiAoKSA9PiB2b2lkIH0gfCBudWxsPihudWxsKVxuY29uc3QgaXNNb21lbnRNZW51T3BlbiA9IHJlZihmYWxzZSlcblxuY29uc3QgZXhwYW5kTW9kZWwgPSBjb21wdXRlZCh7XG4gIGdldDogKCkgPT4gcHJvcHMuZXhwYW5kLFxuICBzZXQ6ICh2OiBib29sZWFuKSA9PiBlbWl0KCd1cGRhdGU6ZXhwYW5kJywgdilcbn0pXG5cbmNvbnN0IG1vbWVudE5hbWVNb2RlbCA9IGNvbXB1dGVkKHtcbiAgZ2V0OiAoKSA9PiBwcm9wcy5tb21lbnROYW1lLFxuICBzZXQ6ICh2OiBzdHJpbmcpID0+IGVtaXQoJ3VwZGF0ZTptb21lbnROYW1lJywgdilcbn0pXG5cbmNvbnN0IG1vbWVudENvbG9yTW9kZWwgPSBjb21wdXRlZCh7XG4gIGdldDogKCkgPT4gcHJvcHMubW9tZW50Q29sb3IsXG4gIHNldDogKHY6IHN0cmluZykgPT4gZW1pdCgndXBkYXRlOm1vbWVudENvbG9yJywgdilcbn0pXG5cbmNvbnN0IG1pbmlEZXNjcmlwdGVtQ291bnQgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGlmICghcHJvcHMuc3luY0dyYXBoRGF0YSkgcmV0dXJuIDBcbiAgcmV0dXJuIHByb3BzLnN5bmNHcmFwaERhdGEubm9kZXMucmVkdWNlKChzdW0sIG4pID0+IHN1bSArIChuLmRlc2NyaXB0ZW1zPy5sZW5ndGggPz8gMCksIDApXG59KVxuXG5mdW5jdGlvbiBydW5NZW51QWN0aW9uIChpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGFjdGlvbiA9IHByb3BzLm1lbnVBY3Rpb25zW2luZGV4XVxuICBpc01vbWVudE1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgaWYgKGFjdGlvbikge1xuICAgIGFjdGlvblsxXShwcm9wcy5tb21lbnQpXG4gIH1cbn1cblxuZnVuY3Rpb24gb25PcGVuR2RjUGlja2VyRnJvbU1lbnUgKCk6IHZvaWQge1xuICBpc01vbWVudE1lbnVPcGVuLnZhbHVlID0gZmFsc2VcbiAgdm9pZCBuZXh0VGljaygoKSA9PiB7XG4gICAgYmFubmVyUmVmLnZhbHVlPy5vcGVuUGlja2VyKClcbiAgfSlcbn1cblxuZnVuY3Rpb24gb3Blbk1vbWVudE5vdGVEaWFsb2cgKCk6IHZvaWQge1xuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdzeW5jaHJvbmljU3ZnLm1vbWVudE5vdGVEaWFsb2dUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ3N5bmNocm9uaWNTdmcubW9tZW50Tm90ZURpYWxvZ1BsYWNlaG9sZGVyJyksXG4gICAgcHJvbXB0OiB7XG4gICAgICBtb2RlbDogcHJvcHMubW9tZW50Lm5vdGUgfHwgJycsXG4gICAgICB0eXBlOiAndGV4dGFyZWEnXG4gICAgfSxcbiAgICBjYW5jZWw6IHRydWVcbiAgfSkub25PaygodmFsOiBzdHJpbmcpID0+IHtcbiAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oYFVwZGF0ZSBub3RlIG9uICR7cHJvcHMubW9tZW50Lm5hbWV9YClcbiAgICB0cnkge1xuICAgICAgc3RvcmUudXBkYXRlTW9tZW50KHByb3BzLm1vbWVudC5pZCwgeyBub3RlOiB2YWwgPz8gJycgfSlcbiAgICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgICAgaXN0b3JlLnNldE1vZGlmaWVkKHRydWUpXG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3Blbikge1xuICAgICAgICBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgICAgfVxuICAgICAgdGhyb3cgZXJyXG4gICAgfVxuICB9KVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4ubW9tZW50LWJveC13cmFwcGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgd2lkdGg6IDEwMCU7XG4gIGZsZXg6IDE7XG59XG5cbi5tb21lbnQtYm94LXdyYXBwZXIuaGFzLXRyYW5zaXRpb25hbCB7XG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XG59XG5cbi5tb21lbnQtYm94LXdyYXBwZXIuaXMtaGlnaGxpZ2h0ZWQgPiAubW9tZW50LWJveCB7XG4gIG91dGxpbmU6IDVweCBzb2xpZCAjZmFjYzE1O1xuICBvdXRsaW5lLW9mZnNldDogMnB4O1xuICBib3gtc2hhZG93OiAwIDAgMCA4cHggcmdiYSgyNTAsIDIwNCwgMjEsIDAuNDIpLCAwIDRweCAxNnB4IHJnYmEoMjM0LCAxNzksIDgsIDAuMzIpO1xuICB6LWluZGV4OiAxMDtcbn1cblxuLm1vbWVudC1ib3gge1xuICBib3JkZXI6IDFweCBzb2xpZCAjODA4MDgwO1xuICBib3JkZXItcmFkaXVzOiAwIDAgNHB4IDRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZmxleDogMTtcbiAgbWluLWhlaWdodDogNjRweDtcbiAgcGFkZGluZzogNHB4IDZweCA2cHggNnB4O1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHRyYW5zaXRpb246IGJveC1zaGFkb3cgMC4xNXMgZWFzZTtcbn1cblxuLm1vbWVudC1ib3g6aG92ZXIge1xuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLCAwLCAwLCAwLjEyKTtcbn1cblxuLm1vbWVudC1ib3guaXMtY29tcGFjdC1ib3gge1xuICBtaW4taGVpZ2h0OiA0NHB4O1xufVxuXG4ubW9tZW50LWJveC50cmFuc2l0aW9uYWwge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS10cmFuc2l0aW9uYWwtY29sb3IsICNiYmJiYmIpICFpbXBvcnRhbnQ7XG59XG5cbi5tb21lbnQtYm94LnRyYW5zaXRpb25hbDo6YWZ0ZXIge1xuICBjb250ZW50OiAnICc7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgbGVmdDogY2FsYyg1MCUgLSA3cHgpO1xuICB0b3A6IDEwMCU7XG4gIGhlaWdodDogMThweDtcbiAgd2lkdGg6IDE0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRyYW5zaXRpb25hbC1jb2xvciwgI2JiYmJiYik7XG4gIHotaW5kZXg6IDI7XG59XG5cbi8qIFN0YWNrZWQvb3JpZ2luYWwgbW9kZTogdmVydGljYWwgdHJhbnNpdGlvbmFsIGJhciBleHRlbmRpbmcgYmVsb3cgdGhlIGJveCAobGlrZSBNb21lbnRSZXByZXNlbnRhdGlvbi52dWUpICovXG4ubW9tZW50LWJveC50cmFuc2l0aW9uYWwudHJhbnNpdGlvbmFsLWJhcjo6YWZ0ZXIge1xuICBsZWZ0OiBjYWxjKDUwJSAtIHZhcigtLXRyYW5zaXRpb25hbC1iYXItd2lkdGgsIDEwcHgpIC8gMik7XG4gIHdpZHRoOiB2YXIoLS10cmFuc2l0aW9uYWwtYmFyLXdpZHRoLCAxMHB4KTtcbiAgaGVpZ2h0OiA4MHZoO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLm1vbWVudC1oZWFkZXItZHJvcHpvbmUge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB3aWR0aDogMTAwJTtcbiAgZmxleDogMTtcbn1cblxuLm1vbWVudC1leHBhbnNpb24tYm9keSB7XG4gIHdpZHRoOiAxMDAlO1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBmbGV4OiAxO1xufVxuXG4ubW9tZW50LWV4cGFuc2lvbi1ib2R5IDpkZWVwKC5leHBhbnNpb24taGVhZGVyKSB7XG4gIGZsZXgtd3JhcDogbm93cmFwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDRweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IGRvdHRlZCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIHBhZGRpbmctYm90dG9tOiAzcHg7XG4gIG1hcmdpbi1ib3R0b206IDRweDtcbn1cblxuLm1vbWVudC1leHBhbnNpb24tYm9keSA6ZGVlcCguZXhwYW5zaW9uLWJvZHkpIHtcbiAgbWFyZ2luLWxlZnQ6IDA7XG59XG5cbi5tb21lbnQtdGl0bGUtcm93IHtcbiAgZmxleDogMTtcbiAgbWluLXdpZHRoOiAwO1xuICBnYXA6IDNweDtcbn1cblxuLm1vbWVudC1uYW1lIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogIzExMTtcbn1cblxuLm1vbWVudC1kLWljb24ge1xuICBjb2xvcjogIzIyMjtcbiAgZmxleC1zaHJpbms6IDA7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLm1vbWVudC1yaWdodC10b29scyB7XG4gIGdhcDogMXB4O1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLm1vbWVudC1ub3RlLWJ0bi5pcy1lbXB0eSB7XG4gIG9wYWNpdHk6IDAuMztcbn1cblxuLm1vbWVudC1ub3RlLWJ0bjpob3ZlciB7XG4gIG9wYWNpdHk6IDE7XG59XG5cbi5tb21lbnQtbm90ZS10b29sdGlwIHtcbiAgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7XG4gIG1hcmdpbjogMDtcbiAgd2hpdGUtc3BhY2U6IHByZS13cmFwO1xufVxuXG4ubW9tZW50LWhvdmVyLXRvb2wge1xuICBvcGFjaXR5OiAwO1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTJzIGVhc2U7XG59XG5cbi5tb21lbnQtdGl0bGUtcm93OmhvdmVyIC5tb21lbnQtaG92ZXItdG9vbCxcbi5tb21lbnQtdGl0bGUtcm93OmZvY3VzLXdpdGhpbiAubW9tZW50LWhvdmVyLXRvb2wsXG4ubW9tZW50LXJpZ2h0LXRvb2xzLmlzLW1lbnUtb3BlbiAubW9tZW50LWhvdmVyLXRvb2wge1xuICBvcGFjaXR5OiAxO1xufVxuXG4ubW9tZW50LWN0eC1tZW51IHtcbiAgd2lkdGg6IDI1NnB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2JkNWUxO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGZvbnQtc2l6ZTogMTIuNXB4O1xufVxuXG4ubW9tZW50LWN0eC1oZWFkZXIge1xuICBwYWRkaW5nOiA2cHggOHB4IDZweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbn1cblxuLm1vbWVudC1jdHgtdGl0bGUge1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IDEycHg7XG4gIGNvbG9yOiAjMGYxNzJhO1xufVxuXG4ubW9tZW50LWN0eC1saXN0IHtcbiAgcGFkZGluZzogNHB4IDA7XG59XG5cbi5tb21lbnQtY3R4LWF2YXRhciB7XG4gIG1pbi13aWR0aDogMjhweDtcbn1cblxuLm1vbWVudC1kZXNjcmlwdGVtcy1zZWN0aW9uIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBsaW5lLWhlaWdodDogMS4zO1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG59XG5cbi5taW4tdy0wIHtcbiAgbWluLXdpZHRoOiAwO1xufVxuXG4uc3ZnLW1pbmktbW9tZW50LWhvc3Qge1xuICBtYXJnaW4tdG9wOiAzcHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cblxuLnN2Zy1taW5pLW1vbWVudC1ob3N0LmlzLWVkaXRlZCAuc3ZnLW1pbmktbW9tZW50LWNhcmQsXG4uc3ZnLW1pbmktbW9tZW50LWhvc3QuaXMtZWRpdGVkIC5zdmctbWluaS1jb21wYWN0LWJhciB7XG4gIGJvcmRlci1jb2xvcjogIzI1NjNlYjtcbiAgYm94LXNoYWRvdzogMCAwIDAgMXB4IHJnYmEoMzcsIDk5LCAyMzUsIDAuMjUpO1xufVxuXG4uc3ZnLW1pbmktbW9tZW50LWNhcmQge1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2JkNWUxO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45Mik7XG4gIHBhZGRpbmc6IDJweCAzcHggM3B4IDNweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uc3ZnLW1pbmktbW9tZW50LWNhcmQ6aG92ZXIge1xuICBib3JkZXItY29sb3I6ICM2MGE1ZmE7XG59XG5cbi5zdmctbWluaS1tb21lbnQtaGVhZGVyIHtcbiAgZm9udC1zaXplOiA5LjVweDtcbiAgY29sb3I6ICM0NzU1Njk7XG4gIG1hcmdpbi1ib3R0b206IDJweDtcbn1cblxuLnN2Zy1taW5pLWNvbXBhY3QtYmFyIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI0OCwgMjUwLCAyNTIsIDAuOSk7XG4gIHBhZGRpbmc6IDFweCA0cHg7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgY29sb3I6ICM0NzU1Njk7XG59XG5cbi5zdmctbWluaS1tb21lbnQtdG9nZ2xlIHtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBmb250LXdlaWdodDogNjAwO1xufVxuXG4uc3ZnLW1pbmktZWRpdC1idG4ge1xuICBtaW4taGVpZ2h0OiAxNnB4O1xuICBtaW4td2lkdGg6IDE2cHg7XG4gIHBhZGRpbmc6IDAgMnB4O1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIE5lc3RlZCAoXCJlbWJvw650w6llXCIpIHNwZWNpZmljIGRpYWNocm9uaWMgcHJlc2VudGF0aW9uIGZvciBhIG1vbWVudC5cbiAgICBSZW5kZXJzIGNoaWxkIG1vbWVudHMgaW5zaWRlIHRoZSBwYXJlbnQncyBgLm1vbWVudC1ib3hgIGNvbnRhaW5lciB2aWEgdGhlXG4gICAgYCNpbnNpZGVgIHNsb3Qgb2YgYEludGVydmlld01vbWVudENvbnRlbnRgLlxuICAtLT5cbiAgPGRpdlxuICAgIDpjbGFzcz1cIltcbiAgICAgICdpbnRlcnZpZXctbW9tZW50LWNvbnRhaW5lcicsXG4gICAgICBgbW9tZW50LSR7bW9tZW50SWR9YCxcbiAgICAgIHsgJ2lzLWhpZ2hsaWdodGVkJzogaXNIaWdobGlnaHRlZCB9XG4gICAgXVwiXG4gICAgOmRhdGEtbW9tZW50PVwibW9tZW50SWRcIlxuICA+XG4gICAgPCEtLSBEcm9wWm9uZSBiZWZvcmUgbW9tZW50IC0tPlxuICAgIDxEcm9wWm9uZVxuICAgICAgZGF0YT1cImJlZm9yZVwiXG4gICAgICBjbGFzcz1cIm1vbWVudC1lZGdlLWRyb3B6b25lXCJcbiAgICAgIHR5cGVzPVwidXBtdC9tb21lbnQgdXBtdC9zZWxlY3Rpb24gdXBtdC9kZXNjcmlwdGVtIHVwbXQvYW5ub3RhdGlvblwiXG4gICAgICBAbW9tZW50PVwiZHJvcHBlZE5ld01vbWVudFwiXG4gICAgICBAYW5ub3RhdGlvbj1cImRyb3BwZWRDcmVhdGluZ0Fubm90YXRpb25cIlxuICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvblwiXG4gICAgICBAZGVzY3JpcHRlbT1cImRyb3BwZWRDcmVhdGluZ0Rlc2NyaXB0ZW1cIlxuICAgID5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIGNsYXNzPVwibmV3LW1vbWVudC1idXR0b25cIlxuICAgICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgICBAY2xpY2s9XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb24oJ3t9JywgJ2JlZm9yZScpXCJcbiAgICAgID5cbiAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5jcmVhdGVNb21lbnRIZXJlJykgfX08L3EtdG9vbHRpcD5cbiAgICAgIDwvcS1idG4+XG4gICAgPC9Ecm9wWm9uZT5cblxuICAgIDwhLS0gTWFpbiBNb21lbnQgQ2FyZCAoY2hpbGRyZW4gbmVzdGVkIGluc2lkZSBgLm1vbWVudC1ib3hgKSAtLT5cbiAgICA8ZGl2XG4gICAgICB2LWlmPVwibW9tZW50XCJcbiAgICAgIGNsYXNzPVwibW9tZW50LWNhcmQtY29sdW1uXCJcbiAgICAgIDpkYXRhLW1vbWVudD1cIm1vbWVudC5pZFwiXG4gICAgPlxuICAgICAgPEludGVydmlld01vbWVudENvbnRlbnRcbiAgICAgICAgdi1tb2RlbDpleHBhbmQ9XCJleHBhbmRcIlxuICAgICAgICB2LW1vZGVsOm1vbWVudC1uYW1lPVwibW9tZW50TmFtZVwiXG4gICAgICAgIHYtbW9kZWw6bW9tZW50LWNvbG9yPVwibW9tZW50Q29sb3JcIlxuICAgICAgICA6bW9tZW50PVwibW9tZW50XCJcbiAgICAgICAgOmlzLWhpZ2hsaWdodGVkPVwiaXNIaWdobGlnaHRlZFwiXG4gICAgICAgIDppcy1lZGl0ZWQtbW9kZWw9XCJpc0VkaXRlZE1vZGVsXCJcbiAgICAgICAgOnByaW1hcnktZ2RjLW5vZGU9XCJwcmltYXJ5R2RjTm9kZVwiXG4gICAgICAgIDpwcmltYXJ5LWdkYy1tZXRhPVwicHJpbWFyeUdkY01ldGFcIlxuICAgICAgICA6Z2RjLXJvb3RzPVwiZ2RjUm9vdHNcIlxuICAgICAgICA6Z2RjLW1hcD1cImdkY01hcFwiXG4gICAgICAgIDpzeW5jLWdyYXBoLWRhdGE9XCJzeW5jR3JhcGhEYXRhXCJcbiAgICAgICAgOnN5bmNocm9uaWMtbm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb25cIlxuICAgICAgICA6c2hvdy1kZXNjcmlwdGVtcz1cInNob3dEZXNjcmlwdGVtc1wiXG4gICAgICAgIDpzaG93LXN5bmNocm9uaWM9XCJzaG93U3luY2hyb25pY1wiXG4gICAgICAgIDppcy1jb21wYWN0LWJveD1cIiFzaG93U3luY2hyb25pYyAmJiAhbW9tZW50LmNoaWxkcmVuLmxlbmd0aFwiXG4gICAgICAgIHRyYW5zaXRpb25hbC1zdHlsZT1cInNob3J0XCJcbiAgICAgICAgOm1lbnUtYWN0aW9ucz1cIm1lbnVBY3Rpb25zXCJcbiAgICAgICAgQGhpZ2hsaWdodC10b2dnbGU9XCJoaWdobGlnaHRUb2dnbGVcIlxuICAgICAgICBAdG9nZ2xlLXN5bmNocm9uaWM9XCJlbWl0KCd0b2dnbGVTeW5jaHJvbmljJywgJGV2ZW50KVwiXG4gICAgICAgIEBlZGl0LW1vZGVsPVwiZWRpdE1vZGVsXCJcbiAgICAgICAgQHJlbW92ZS1nZGM9XCJvblJlbW92ZUdkY1wiXG4gICAgICAgIEBzZWxlY3QtZ2RjPVwib25TZWxlY3RHZGNGcm9tTWVudVwiXG4gICAgICAgIEBjcmVhdGUtcm9vdC1nZGM9XCJvbkNyZWF0ZVJvb3RHZGNcIlxuICAgICAgICBAZHJvcHBlZC1hbm5vdGF0aW9uPVwiZHJvcHBlZEFubm90YXRpb25cIlxuICAgICAgICBAZHJvcHBlZC1tb21lbnQ9XCJkcm9wcGVkTW9tZW50XCJcbiAgICAgICAgQGRyb3BwZWQtc2VsZWN0aW9uPVwiZHJvcHBlZFNlbGVjdGlvblwiXG4gICAgICAgIEBkcm9wcGVkLWRlc2NyaXB0ZW09XCJkcm9wcGVkRGVzY3JpcHRlbVwiXG4gICAgICAgIEBkcm9wcGVkLXNwZWNpZmljLXN5bmNocm9uaWMtY2F0ZWdvcnk9XCJkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICBAZHJvcHBlZC1nZW5lcmljLXN5bmNocm9uaWMtY2F0ZWdvcnk9XCJkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgIEBkcm9wcGVkLXNwZWNpZmljLXN5bmNocm9uaWMtbW9kZWw9XCJkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxcIlxuICAgICAgICBAZHJvcHBlZC1nZW5lcmljLWRpYWNocm9uaWMtY2F0ZWdvcnk9XCJkcm9wcGVkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgIEBkcm9wcGVkLWNvbG9yPVwiZHJvcHBlZENvbG9yXCJcbiAgICAgID5cbiAgICAgICAgPHRlbXBsYXRlICNpbnNpZGU+XG4gICAgICAgICAgPCEtLSBSZWN1cnNpdmUgSG9yaXpvbnRhbCBDaGlsZCBNb21lbnRzIG5lc3RlZCBpbnNpZGUgdGhlIGJveCAtLT5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWlmPVwibW9tZW50LmNoaWxkcmVuLmxlbmd0aFwiXG4gICAgICAgICAgICBjbGFzcz1cIm1vbWVudC1jaGlsZHJlbi1yb3dcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxJbnRlcnZpZXdNb21lbnRDYXJkXG4gICAgICAgICAgICAgIHYtZm9yPVwiY2hpbGQgaW4gbW9tZW50LmNoaWxkcmVuXCJcbiAgICAgICAgICAgICAgOmtleT1cImNoaWxkLmlkXCJcbiAgICAgICAgICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgICAgICAgICA6bW9tZW50LWlkPVwiY2hpbGQuaWRcIlxuICAgICAgICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgICAgICAgOmdkYy1tYXA9XCJnZGNNYXBcIlxuICAgICAgICAgICAgICA6Z2RjLXJvb3RzPVwiZ2RjUm9vdHNcIlxuICAgICAgICAgICAgICA6c3luYy1ncmFwaHMtYnktbW9kZWw9XCJzeW5jR3JhcGhzQnlNb2RlbFwiXG4gICAgICAgICAgICAgIDpzeW5jaHJvbmljLW5vdGF0aW9uPVwic3luY2hyb25pY05vdGF0aW9uXCJcbiAgICAgICAgICAgICAgOnNob3ctZGVzY3JpcHRlbXM9XCJzaG93RGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgICAgICBAdG9nZ2xlLXN5bmNocm9uaWM9XCJlbWl0KCd0b2dnbGVTeW5jaHJvbmljJywgJGV2ZW50KVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBEcm9wWm9uZSBpbnNpZGUgbGVhZiBtb21lbnQgLS0+XG4gICAgICAgICAgPERyb3Bab25lXG4gICAgICAgICAgICB2LWlmPVwiIW1vbWVudC5jaGlsZHJlbi5sZW5ndGhcIlxuICAgICAgICAgICAgOmRhdGE9XCJgaW46JHttb21lbnRJZH1gXCJcbiAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LWluc2lkZS1kcm9wem9uZVwiXG4gICAgICAgICAgICB0eXBlcz1cInVwbXQvbW9tZW50IHVwbXQvc2VsZWN0aW9uIHVwbXQvZGVzY3JpcHRlbSB1cG10L2Fubm90YXRpb25cIlxuICAgICAgICAgICAgQG1vbWVudD1cImRyb3BwZWROZXdNb21lbnRcIlxuICAgICAgICAgICAgQGFubm90YXRpb249XCJkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uXCJcbiAgICAgICAgICAgIEBzZWxlY3Rpb249XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb25cIlxuICAgICAgICAgICAgQGRlc2NyaXB0ZW09XCJkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgPC9JbnRlcnZpZXdNb21lbnRDb250ZW50PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBEcm9wWm9uZSBhZnRlciBtb21lbnQgLS0+XG4gICAgPERyb3Bab25lXG4gICAgICBkYXRhPVwiYWZ0ZXJcIlxuICAgICAgY2xhc3M9XCJtb21lbnQtZWRnZS1kcm9wem9uZVwiXG4gICAgICB0eXBlcz1cInVwbXQvbW9tZW50IHVwbXQvc2VsZWN0aW9uIHVwbXQvZGVzY3JpcHRlbSB1cG10L2Fubm90YXRpb25cIlxuICAgICAgQG1vbWVudD1cImRyb3BwZWROZXdNb21lbnRcIlxuICAgICAgQGFubm90YXRpb249XCJkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uXCJcbiAgICAgIEBzZWxlY3Rpb249XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb25cIlxuICAgICAgQGRlc2NyaXB0ZW09XCJkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtXCJcbiAgICA+XG4gICAgICA8cS1idG5cbiAgICAgICAgZmxhdFxuICAgICAgICBkZW5zZVxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBjbGFzcz1cIm5ldy1tb21lbnQtYnV0dG9uXCJcbiAgICAgICAgaWNvbj1cIm1kaS1wbHVzXCJcbiAgICAgICAgQGNsaWNrPVwiZHJvcHBlZENyZWF0aW5nU2VsZWN0aW9uKCd7fScsICdhZnRlcicpXCJcbiAgICAgID5cbiAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5jcmVhdGVNb21lbnRIZXJlJykgfX08L3EtdG9vbHRpcD5cbiAgICAgIDwvcS1idG4+XG4gICAgPC9Ecm9wWm9uZT5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHRvUmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IERyb3Bab25lIGZyb20gJ2NvbXBvbmVudHMvRHJvcFpvbmUudnVlJ1xuaW1wb3J0IHR5cGUgeyBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgeyB1c2VJbnRlcnZpZXdNb21lbnRBY3Rpb25zIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZUludGVydmlld01vbWVudEFjdGlvbnMnXG5pbXBvcnQgdHlwZSB7IEdkY05vZGUgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90eXBlcydcbmltcG9ydCB0eXBlIHsgU3luY2hyb25pY0dyYXBoRGF0YSwgU3luY2hyb25pY05vdGF0aW9uIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcbmltcG9ydCBJbnRlcnZpZXdNb21lbnRDb250ZW50IGZyb20gJy4vSW50ZXJ2aWV3TW9tZW50Q29udGVudC52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnSW50ZXJ2aWV3TW9tZW50Q2FyZCdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG4gIC8qKiBTcGVjaWZpYyBtb21lbnQgSUQgcmVuZGVyZWQgYnkgdGhpcyBjYXJkLiAqL1xuICBtb21lbnRJZDogc3RyaW5nXG4gIC8qKiBQcm9qZWN0IGdlbmVyaWMgc3luY2hyb25pYyBncmFwaCBpbmZvLiAqL1xuICBnZW5lcmljR3JhcGhzOiBHcmFwaEluZm9cbiAgLyoqIFByb2plY3QgR0RDIGhpZXJhcmNoeSBtYXAgKGZvciBiYW5uZXIgbGFiZWwgYW5kIG1vZGVsIGNvbG9yIGxvb2t1cCkuICovXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbiAgLyoqIFByb2plY3Qgcm9vdCBHREMgdHJlZSBub2RlcyAoZm9yIGhpZXJhcmNoaWNhbCBhc3NpZ25tZW50IG1lbnUpLiAqL1xuICBnZGNSb290czogR2RjTm9kZVtdXG4gIC8qKiBPcHRpb25hbCBwcmVjb21wdXRlZCBTVkcgc3luY2hyb25pYyBncmFwaHMgaW5kZXhlZCBieSBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCBJRC4gKi9cbiAgc3luY0dyYXBoc0J5TW9kZWw/OiBSZWNvcmQ8c3RyaW5nLCBTeW5jaHJvbmljR3JhcGhEYXRhPiB8IHVuZGVmaW5lZFxuICAvKiogQWN0aXZlIFNWRyByZWxhdGlvbiBub3RhdGlvbiBmb3IgbWluaWF0dXJlcy4gKi9cbiAgc3luY2hyb25pY05vdGF0aW9uPzogU3luY2hyb25pY05vdGF0aW9uIHwgdW5kZWZpbmVkXG4gIC8qKiBXaGV0aGVyIGRlc2NyaXB0ZW1zIChqdXN0aWZpY2F0aW9ucykgYXJlIGRpc3BsYXllZCBpbnNpZGUgbW9tZW50IGJveGVzLiAqL1xuICBzaG93RGVzY3JpcHRlbXM6IGJvb2xlYW5cbiAgLyoqIFdoZXRoZXIgc3luY2hyb25pYyBtaW5pLXRyZWVzIGFyZSBleHBhbmRlZC4gKi9cbiAgc2hvd1N5bmNocm9uaWM6IGJvb2xlYW5cbn0+KCksIHtcbiAgc3luY2hyb25pY05vdGF0aW9uOiAndW1sJ1xufSlcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd0b2dnbGVTeW5jaHJvbmljJywgbmV4dEV4cGFuZGVkOiBib29sZWFuKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qge1xuICBtb21lbnQsXG4gIGlzSGlnaGxpZ2h0ZWQsXG4gIGlzRWRpdGVkTW9kZWwsXG4gIHByaW1hcnlHZGNOb2RlLFxuICBwcmltYXJ5R2RjTWV0YSxcbiAgZXhwYW5kLFxuICBtb21lbnROYW1lLFxuICBtb21lbnRDb2xvcixcbiAgaGlnaGxpZ2h0VG9nZ2xlLFxuICBlZGl0TW9kZWwsXG4gIG9uUmVtb3ZlR2RjLFxuICBvblNlbGVjdEdkY0Zyb21NZW51LFxuICBvbkNyZWF0ZVJvb3RHZGMsXG4gIGRyb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5LFxuICBkcm9wcGVkRGVzY3JpcHRlbSxcbiAgZHJvcHBlZEFubm90YXRpb24sXG4gIGRyb3BwZWRTZWxlY3Rpb24sXG4gIGRyb3BwZWRNb21lbnQsXG4gIGRyb3BwZWROZXdNb21lbnQsXG4gIGRyb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCxcbiAgZHJvcHBlZENvbG9yLFxuICBkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksXG4gIGRyb3BwZWRHZW5lcmljU3luY2hyb25pY0NhdGVnb3J5LFxuICBkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtLFxuICBkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uLFxuICBkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb24sXG4gIG1lbnVBY3Rpb25zXG59ID0gdXNlSW50ZXJ2aWV3TW9tZW50QWN0aW9ucyh7XG4gIHByb2plY3RJZDogdG9SZWYocHJvcHMsICdwcm9qZWN0SWQnKSxcbiAgbW9tZW50SWQ6IHRvUmVmKHByb3BzLCAnbW9tZW50SWQnKSxcbiAgZ2VuZXJpY0dyYXBoczogdG9SZWYocHJvcHMsICdnZW5lcmljR3JhcGhzJyksXG4gIGdkY01hcDogdG9SZWYocHJvcHMsICdnZGNNYXAnKVxufSlcblxuY29uc3Qgc3luY0dyYXBoRGF0YSA9IGNvbXB1dGVkPFN5bmNocm9uaWNHcmFwaERhdGEgfCBudWxsPigoKSA9PiB7XG4gIGNvbnN0IG1vZGVsSWQgPSBtb21lbnQudmFsdWU/LnNwZWNpZmljc3luY2hyb25pY21vZGVsPy5pZFxuICBpZiAoIW1vZGVsSWQgfHwgIXByb3BzLnN5bmNHcmFwaHNCeU1vZGVsKSByZXR1cm4gbnVsbFxuICByZXR1cm4gcHJvcHMuc3luY0dyYXBoc0J5TW9kZWxbbW9kZWxJZF0gPz8gbnVsbFxufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLmludGVydmlldy1tb21lbnQtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cblxuLm1vbWVudC1lZGdlLWRyb3B6b25lIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gIG1pbi13aWR0aDogMTZweDtcbiAgcGFkZGluZzogMnB4O1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4xMnMgZWFzZSwgbWluLXdpZHRoIDAuMTJzIGVhc2U7XG59XG5cbi5tb21lbnQtZWRnZS1kcm9wem9uZS5pc19kcm9wcGFibGUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1LCAxMTgsIDIxMCwgMC4xNik7XG4gIGJvcmRlcjogMnB4IGRhc2hlZCAjMTk3NmQyO1xuICBtaW4td2lkdGg6IDI0cHg7XG59XG5cbi5uZXctbW9tZW50LWJ1dHRvbiB7XG4gIG9wYWNpdHk6IDA7XG4gIGNvbG9yOiAjNjQ3NDhiO1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTRzIGVhc2U7XG59XG5cbi5tb21lbnQtZWRnZS1kcm9wem9uZTpob3ZlciAubmV3LW1vbWVudC1idXR0b24ge1xuICBvcGFjaXR5OiAxO1xufVxuXG4ubW9tZW50LWNhcmQtY29sdW1uIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgbWluLXdpZHRoOiB2YXIoLS1tb21lbnQtbWluaW11bS13aWR0aCwgMjEwcHgpO1xufVxuXG4ubW9tZW50LWNoaWxkcmVuLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xuICBtYXJnaW4tdG9wOiA2cHg7XG4gIHBhZGRpbmctdG9wOiA2cHg7XG4gIGJvcmRlci10b3A6IDFweCBkYXNoZWQgcmdiYSgwLCAwLCAwLCAwLjIyKTtcbn1cblxuLm1vbWVudC1pbnNpZGUtZHJvcHpvbmUge1xuICBtaW4taGVpZ2h0OiA4cHg7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgU3RhY2tlZCAvIG9yaWdpbmFsLXN0eWxlIHNwZWNpZmljIGRpYWNocm9uaWMgcHJlc2VudGF0aW9uIGZvciBhIG1vbWVudFxuICAgIChmYWl0aGZ1bCB0byBgTW9tZW50UmVwcmVzZW50YXRpb24udnVlYCdzIGdlb21ldHJ5KTpcbiAgICAtIFNpYmxpbmcgbW9tZW50cyBzaXQgc2lkZS1ieS1zaWRlIGhvcml6b250YWxseVxuICAgIC0gQ2hpbGQgbW9tZW50cyBzaXQgZGlyZWN0bHkgQkVMT1cgdGhlaXIgcGFyZW50IG1vbWVudCdzIGJveCAobm90IG5lc3RlZFxuICAgICAgaW5zaWRlIGl0cyBib3JkZXIpLCByZXVzaW5nIGBJbnRlcnZpZXdNb21lbnRDb250ZW50YCBhbmRcbiAgICAgIGB1c2VJbnRlcnZpZXdNb21lbnRBY3Rpb25zYC5cbiAgLS0+XG4gIDxkaXZcbiAgICA6Y2xhc3M9XCJbXG4gICAgICAnc3RhY2tlZC1tb21lbnQtY29udGFpbmVyJyxcbiAgICAgIGBtb21lbnQtJHttb21lbnRJZH1gLFxuICAgICAgeyAnaXMtaGlnaGxpZ2h0ZWQnOiBpc0hpZ2hsaWdodGVkIH1cbiAgICBdXCJcbiAgICA6ZGF0YS1tb21lbnQ9XCJtb21lbnRJZFwiXG4gID5cbiAgICA8IS0tIERyb3Bab25lIGJlZm9yZSBtb21lbnQgLS0+XG4gICAgPERyb3Bab25lXG4gICAgICBkYXRhPVwiYmVmb3JlXCJcbiAgICAgIGNsYXNzPVwic3RhY2tlZC1lZGdlLWRyb3B6b25lXCJcbiAgICAgIHR5cGVzPVwidXBtdC9tb21lbnQgdXBtdC9zZWxlY3Rpb24gdXBtdC9kZXNjcmlwdGVtIHVwbXQvYW5ub3RhdGlvblwiXG4gICAgICBAbW9tZW50PVwiZHJvcHBlZE5ld01vbWVudFwiXG4gICAgICBAYW5ub3RhdGlvbj1cImRyb3BwZWRDcmVhdGluZ0Fubm90YXRpb25cIlxuICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvblwiXG4gICAgICBAZGVzY3JpcHRlbT1cImRyb3BwZWRDcmVhdGluZ0Rlc2NyaXB0ZW1cIlxuICAgID5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIGNsYXNzPVwibmV3LW1vbWVudC1idXR0b25cIlxuICAgICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgICBAY2xpY2s9XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb24oJ3t9JywgJ2JlZm9yZScpXCJcbiAgICAgID5cbiAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5jcmVhdGVNb21lbnRIZXJlJykgfX08L3EtdG9vbHRpcD5cbiAgICAgIDwvcS1idG4+XG4gICAgPC9Ecm9wWm9uZT5cblxuICAgIDwhLS0gQ29sdW1uOiBNb21lbnQgQm94IG9uIHRvcCwgQ2hpbGQgTW9tZW50cyByb3cgZGlyZWN0bHkgdW5kZXJuZWF0aCAtLT5cbiAgICA8ZGl2XG4gICAgICB2LWlmPVwibW9tZW50XCJcbiAgICAgIGNsYXNzPVwic3RhY2tlZC1tb21lbnQtY29sdW1uXCJcbiAgICAgIDpkYXRhLW1vbWVudD1cIm1vbWVudC5pZFwiXG4gICAgPlxuICAgICAgPGRpdiBjbGFzcz1cInN0YWNrZWQtbW9tZW50LXNlbGZcIj5cbiAgICAgICAgPEludGVydmlld01vbWVudENvbnRlbnRcbiAgICAgICAgICB2LW1vZGVsOmV4cGFuZD1cImV4cGFuZFwiXG4gICAgICAgICAgdi1tb2RlbDptb21lbnQtbmFtZT1cIm1vbWVudE5hbWVcIlxuICAgICAgICAgIHYtbW9kZWw6bW9tZW50LWNvbG9yPVwibW9tZW50Q29sb3JcIlxuICAgICAgICAgIDptb21lbnQ9XCJtb21lbnRcIlxuICAgICAgICAgIDppcy1oaWdobGlnaHRlZD1cImlzSGlnaGxpZ2h0ZWRcIlxuICAgICAgICAgIDppcy1lZGl0ZWQtbW9kZWw9XCJpc0VkaXRlZE1vZGVsXCJcbiAgICAgICAgICA6cHJpbWFyeS1nZGMtbm9kZT1cInByaW1hcnlHZGNOb2RlXCJcbiAgICAgICAgICA6cHJpbWFyeS1nZGMtbWV0YT1cInByaW1hcnlHZGNNZXRhXCJcbiAgICAgICAgICA6Z2RjLXJvb3RzPVwiZ2RjUm9vdHNcIlxuICAgICAgICAgIDpnZGMtbWFwPVwiZ2RjTWFwXCJcbiAgICAgICAgICA6c3luYy1ncmFwaC1kYXRhPVwic3luY0dyYXBoRGF0YVwiXG4gICAgICAgICAgOnN5bmNocm9uaWMtbm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb25cIlxuICAgICAgICAgIDpzaG93LWRlc2NyaXB0ZW1zPVwic2hvd0Rlc2NyaXB0ZW1zXCJcbiAgICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgIDppcy1jb21wYWN0LWJveD1cIiFzaG93U3luY2hyb25pY1wiXG4gICAgICAgICAgdHJhbnNpdGlvbmFsLXN0eWxlPVwiYmFyXCJcbiAgICAgICAgICA6bWVudS1hY3Rpb25zPVwibWVudUFjdGlvbnNcIlxuICAgICAgICAgIEBoaWdobGlnaHQtdG9nZ2xlPVwiaGlnaGxpZ2h0VG9nZ2xlXCJcbiAgICAgICAgICBAdG9nZ2xlLXN5bmNocm9uaWM9XCJlbWl0KCd0b2dnbGVTeW5jaHJvbmljJywgJGV2ZW50KVwiXG4gICAgICAgICAgQGVkaXQtbW9kZWw9XCJlZGl0TW9kZWxcIlxuICAgICAgICAgIEByZW1vdmUtZ2RjPVwib25SZW1vdmVHZGNcIlxuICAgICAgICAgIEBzZWxlY3QtZ2RjPVwib25TZWxlY3RHZGNGcm9tTWVudVwiXG4gICAgICAgICAgQGNyZWF0ZS1yb290LWdkYz1cIm9uQ3JlYXRlUm9vdEdkY1wiXG4gICAgICAgICAgQGRyb3BwZWQtYW5ub3RhdGlvbj1cImRyb3BwZWRBbm5vdGF0aW9uXCJcbiAgICAgICAgICBAZHJvcHBlZC1tb21lbnQ9XCJkcm9wcGVkTW9tZW50XCJcbiAgICAgICAgICBAZHJvcHBlZC1zZWxlY3Rpb249XCJkcm9wcGVkU2VsZWN0aW9uXCJcbiAgICAgICAgICBAZHJvcHBlZC1kZXNjcmlwdGVtPVwiZHJvcHBlZERlc2NyaXB0ZW1cIlxuICAgICAgICAgIEBkcm9wcGVkLXNwZWNpZmljLXN5bmNocm9uaWMtY2F0ZWdvcnk9XCJkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICAgIEBkcm9wcGVkLWdlbmVyaWMtc3luY2hyb25pYy1jYXRlZ29yeT1cImRyb3BwZWRHZW5lcmljU3luY2hyb25pY0NhdGVnb3J5XCJcbiAgICAgICAgICBAZHJvcHBlZC1zcGVjaWZpYy1zeW5jaHJvbmljLW1vZGVsPVwiZHJvcHBlZFNwZWNpZmljU3luY2hyb25pY01vZGVsXCJcbiAgICAgICAgICBAZHJvcHBlZC1nZW5lcmljLWRpYWNocm9uaWMtY2F0ZWdvcnk9XCJkcm9wcGVkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgICAgQGRyb3BwZWQtY29sb3I9XCJkcm9wcGVkQ29sb3JcIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gQ2hpbGQgbW9tZW50cyBwbGFjZWQgc2lkZS1ieS1zaWRlIGRpcmVjdGx5IEJFTE9XIHRoZSBwYXJlbnQgYm94IC0tPlxuICAgICAgPGRpdlxuICAgICAgICB2LWlmPVwibW9tZW50LmNoaWxkcmVuLmxlbmd0aFwiXG4gICAgICAgIGNsYXNzPVwic3RhY2tlZC1jaGlsZHJlbi1yb3dcIlxuICAgICAgPlxuICAgICAgICA8SW50ZXJ2aWV3TW9tZW50U3RhY2tlZE5vZGVcbiAgICAgICAgICB2LWZvcj1cImNoaWxkIGluIG1vbWVudC5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImNoaWxkLmlkXCJcbiAgICAgICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICAgICAgOm1vbWVudC1pZD1cImNoaWxkLmlkXCJcbiAgICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgICA6Z2RjLW1hcD1cImdkY01hcFwiXG4gICAgICAgICAgOmdkYy1yb290cz1cImdkY1Jvb3RzXCJcbiAgICAgICAgICA6c3luYy1ncmFwaHMtYnktbW9kZWw9XCJzeW5jR3JhcGhzQnlNb2RlbFwiXG4gICAgICAgICAgOnN5bmNocm9uaWMtbm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb25cIlxuICAgICAgICAgIDpzaG93LWRlc2NyaXB0ZW1zPVwic2hvd0Rlc2NyaXB0ZW1zXCJcbiAgICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgIEB0b2dnbGUtc3luY2hyb25pYz1cImVtaXQoJ3RvZ2dsZVN5bmNocm9uaWMnLCAkZXZlbnQpXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIERyb3Bab25lIHVuZGVybmVhdGggbGVhZiBtb21lbnQgKGNyZWF0ZXMgYSBjaGlsZCBtb21lbnQgYmVsb3cpIC0tPlxuICAgICAgPERyb3Bab25lXG4gICAgICAgIHYtaWY9XCIhbW9tZW50LmNoaWxkcmVuLmxlbmd0aFwiXG4gICAgICAgIDpkYXRhPVwiYGluOiR7bW9tZW50SWR9YFwiXG4gICAgICAgIGNsYXNzPVwic3RhY2tlZC1pbnNpZGUtZHJvcHpvbmVcIlxuICAgICAgICB0eXBlcz1cInVwbXQvbW9tZW50IHVwbXQvc2VsZWN0aW9uIHVwbXQvZGVzY3JpcHRlbSB1cG10L2Fubm90YXRpb25cIlxuICAgICAgICBAbW9tZW50PVwiZHJvcHBlZE5ld01vbWVudFwiXG4gICAgICAgIEBhbm5vdGF0aW9uPVwiZHJvcHBlZENyZWF0aW5nQW5ub3RhdGlvblwiXG4gICAgICAgIEBzZWxlY3Rpb249XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb25cIlxuICAgICAgICBAZGVzY3JpcHRlbT1cImRyb3BwZWRDcmVhdGluZ0Rlc2NyaXB0ZW1cIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gRHJvcFpvbmUgYWZ0ZXIgbW9tZW50IC0tPlxuICAgIDxEcm9wWm9uZVxuICAgICAgZGF0YT1cImFmdGVyXCJcbiAgICAgIGNsYXNzPVwic3RhY2tlZC1lZGdlLWRyb3B6b25lXCJcbiAgICAgIHR5cGVzPVwidXBtdC9tb21lbnQgdXBtdC9zZWxlY3Rpb24gdXBtdC9kZXNjcmlwdGVtIHVwbXQvYW5ub3RhdGlvblwiXG4gICAgICBAbW9tZW50PVwiZHJvcHBlZE5ld01vbWVudFwiXG4gICAgICBAYW5ub3RhdGlvbj1cImRyb3BwZWRDcmVhdGluZ0Fubm90YXRpb25cIlxuICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvblwiXG4gICAgICBAZGVzY3JpcHRlbT1cImRyb3BwZWRDcmVhdGluZ0Rlc2NyaXB0ZW1cIlxuICAgID5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIGNsYXNzPVwibmV3LW1vbWVudC1idXR0b25cIlxuICAgICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgICBAY2xpY2s9XCJkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb24oJ3t9JywgJ2FmdGVyJylcIlxuICAgICAgPlxuICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmNyZWF0ZU1vbWVudEhlcmUnKSB9fTwvcS10b29sdGlwPlxuICAgICAgPC9xLWJ0bj5cbiAgICA8L0Ryb3Bab25lPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgdG9SZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgRHJvcFpvbmUgZnJvbSAnY29tcG9uZW50cy9Ecm9wWm9uZS52dWUnXG5pbXBvcnQgdHlwZSB7IEdyYXBoSW5mbyB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB7IHVzZUludGVydmlld01vbWVudEFjdGlvbnMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlSW50ZXJ2aWV3TW9tZW50QWN0aW9ucydcbmltcG9ydCB0eXBlIHsgR2RjTm9kZSB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3R5cGVzJ1xuaW1wb3J0IHR5cGUgeyBTeW5jaHJvbmljR3JhcGhEYXRhLCBTeW5jaHJvbmljTm90YXRpb24gfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuaW1wb3J0IEludGVydmlld01vbWVudENvbnRlbnQgZnJvbSAnLi9JbnRlcnZpZXdNb21lbnRDb250ZW50LnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdJbnRlcnZpZXdNb21lbnRTdGFja2VkTm9kZSdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG4gIC8qKiBTcGVjaWZpYyBtb21lbnQgSUQgcmVuZGVyZWQgYnkgdGhpcyBub2RlLiAqL1xuICBtb21lbnRJZDogc3RyaW5nXG4gIC8qKiBQcm9qZWN0IGdlbmVyaWMgc3luY2hyb25pYyBncmFwaCBpbmZvLiAqL1xuICBnZW5lcmljR3JhcGhzOiBHcmFwaEluZm9cbiAgLyoqIFByb2plY3QgR0RDIGhpZXJhcmNoeSBtYXAgKGZvciBiYW5uZXIgbGFiZWwgYW5kIG1vZGVsIGNvbG9yIGxvb2t1cCkuICovXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbiAgLyoqIFByb2plY3Qgcm9vdCBHREMgdHJlZSBub2RlcyAoZm9yIGhpZXJhcmNoaWNhbCBhc3NpZ25tZW50IG1lbnUpLiAqL1xuICBnZGNSb290czogR2RjTm9kZVtdXG4gIC8qKiBPcHRpb25hbCBwcmVjb21wdXRlZCBTVkcgc3luY2hyb25pYyBncmFwaHMgaW5kZXhlZCBieSBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCBJRC4gKi9cbiAgc3luY0dyYXBoc0J5TW9kZWw/OiBSZWNvcmQ8c3RyaW5nLCBTeW5jaHJvbmljR3JhcGhEYXRhPiB8IHVuZGVmaW5lZFxuICAvKiogQWN0aXZlIFNWRyByZWxhdGlvbiBub3RhdGlvbiBmb3IgbWluaWF0dXJlcy4gKi9cbiAgc3luY2hyb25pY05vdGF0aW9uPzogU3luY2hyb25pY05vdGF0aW9uIHwgdW5kZWZpbmVkXG4gIC8qKiBXaGV0aGVyIGRlc2NyaXB0ZW1zIChqdXN0aWZpY2F0aW9ucykgYXJlIGRpc3BsYXllZCBpbnNpZGUgbW9tZW50IGJveGVzLiAqL1xuICBzaG93RGVzY3JpcHRlbXM6IGJvb2xlYW5cbiAgLyoqIFdoZXRoZXIgc3luY2hyb25pYyBtaW5pLXRyZWVzIGFyZSBleHBhbmRlZC4gKi9cbiAgc2hvd1N5bmNocm9uaWM6IGJvb2xlYW5cbn0+KCksIHtcbiAgc3luY2hyb25pY05vdGF0aW9uOiAndW1sJ1xufSlcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd0b2dnbGVTeW5jaHJvbmljJywgbmV4dEV4cGFuZGVkOiBib29sZWFuKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qge1xuICBtb21lbnQsXG4gIGlzSGlnaGxpZ2h0ZWQsXG4gIGlzRWRpdGVkTW9kZWwsXG4gIHByaW1hcnlHZGNOb2RlLFxuICBwcmltYXJ5R2RjTWV0YSxcbiAgZXhwYW5kLFxuICBtb21lbnROYW1lLFxuICBtb21lbnRDb2xvcixcbiAgaGlnaGxpZ2h0VG9nZ2xlLFxuICBlZGl0TW9kZWwsXG4gIG9uUmVtb3ZlR2RjLFxuICBvblNlbGVjdEdkY0Zyb21NZW51LFxuICBvbkNyZWF0ZVJvb3RHZGMsXG4gIGRyb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5LFxuICBkcm9wcGVkRGVzY3JpcHRlbSxcbiAgZHJvcHBlZEFubm90YXRpb24sXG4gIGRyb3BwZWRTZWxlY3Rpb24sXG4gIGRyb3BwZWRNb21lbnQsXG4gIGRyb3BwZWROZXdNb21lbnQsXG4gIGRyb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCxcbiAgZHJvcHBlZENvbG9yLFxuICBkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksXG4gIGRyb3BwZWRHZW5lcmljU3luY2hyb25pY0NhdGVnb3J5LFxuICBkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtLFxuICBkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uLFxuICBkcm9wcGVkQ3JlYXRpbmdTZWxlY3Rpb24sXG4gIG1lbnVBY3Rpb25zXG59ID0gdXNlSW50ZXJ2aWV3TW9tZW50QWN0aW9ucyh7XG4gIHByb2plY3RJZDogdG9SZWYocHJvcHMsICdwcm9qZWN0SWQnKSxcbiAgbW9tZW50SWQ6IHRvUmVmKHByb3BzLCAnbW9tZW50SWQnKSxcbiAgZ2VuZXJpY0dyYXBoczogdG9SZWYocHJvcHMsICdnZW5lcmljR3JhcGhzJyksXG4gIGdkY01hcDogdG9SZWYocHJvcHMsICdnZGNNYXAnKVxufSlcblxuY29uc3Qgc3luY0dyYXBoRGF0YSA9IGNvbXB1dGVkPFN5bmNocm9uaWNHcmFwaERhdGEgfCBudWxsPigoKSA9PiB7XG4gIGNvbnN0IG1vZGVsSWQgPSBtb21lbnQudmFsdWU/LnNwZWNpZmljc3luY2hyb25pY21vZGVsPy5pZFxuICBpZiAoIW1vZGVsSWQgfHwgIXByb3BzLnN5bmNHcmFwaHNCeU1vZGVsKSByZXR1cm4gbnVsbFxuICByZXR1cm4gcHJvcHMuc3luY0dyYXBoc0J5TW9kZWxbbW9kZWxJZF0gPz8gbnVsbFxufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnN0YWNrZWQtbW9tZW50LWNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5cbi5zdGFja2VkLWVkZ2UtZHJvcHpvbmUge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLXNlbGY6IHN0cmV0Y2g7XG4gIG1pbi13aWR0aDogMThweDtcbiAgcGFkZGluZzogMjRweCAycHggNHB4IDJweDtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMTJzIGVhc2UsIG1pbi13aWR0aCAwLjEycyBlYXNlO1xufVxuXG4uc3RhY2tlZC1lZGdlLWRyb3B6b25lLmlzX2Ryb3BwYWJsZSB7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjUsIDExOCwgMjEwLCAwLjE2KTtcbiAgYm9yZGVyOiAycHggZGFzaGVkICMxOTc2ZDI7XG4gIG1pbi13aWR0aDogMjZweDtcbn1cblxuLm5ldy1tb21lbnQtYnV0dG9uIHtcbiAgb3BhY2l0eTogMDtcbiAgY29sb3I6ICM2NDc0OGI7XG4gIHRyYW5zaXRpb246IG9wYWNpdHkgMC4xNHMgZWFzZTtcbn1cblxuLnN0YWNrZWQtZWRnZS1kcm9wem9uZTpob3ZlciAubmV3LW1vbWVudC1idXR0b24sXG4uc3RhY2tlZC1lZGdlLWRyb3B6b25lLmlzX2Ryb3BwYWJsZSAubmV3LW1vbWVudC1idXR0b24ge1xuICBvcGFjaXR5OiAxO1xufVxuXG4uc3RhY2tlZC1tb21lbnQtY29sdW1uIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIG1pbi13aWR0aDogdmFyKC0tbW9tZW50LW1pbmltdW0td2lkdGgsIDIwMHB4KTtcbn1cblxuLnN0YWNrZWQtbW9tZW50LXNlbGYge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB3aWR0aDogMTAwJTtcbn1cblxuLnN0YWNrZWQtY2hpbGRyZW4tcm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIG1hcmdpbi10b3A6IDZweDtcbn1cblxuLnN0YWNrZWQtaW5zaWRlLWRyb3B6b25lIHtcbiAgbWluLWhlaWdodDogMTZweDtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMTJzIGVhc2U7XG59XG5cbi5zdGFja2VkLWluc2lkZS1kcm9wem9uZS5pc19kcm9wcGFibGUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1LCAxMTgsIDIxMCwgMC4xNik7XG4gIGJvcmRlcjogMnB4IGRhc2hlZCAjMTk3NmQyO1xuICBtaW4taGVpZ2h0OiAyNHB4O1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIE1vZHVsYXIgaGFybW9uaXplZCBjb3VudGVycGFydCBvZiBgQW5hbHlzaXNSZXByZXNlbnRhdGlvbi52dWVgIGZvciB0aGVcbiAgICBpc29sYXRlZCBJbnRlcnZpZXcgV29ya3NwYWNlLiBDb21wdXRlcyB0aGUgcHJvamVjdCdzIEdEQyBtYXAgYW5kIHN5bmNocm9uaWNcbiAgICBtaW5pLXRyZWUgYnJhbmNoZXMgb25jZSwgdGhlbiByZW5kZXJzIHRoZSBtb21lbnQgaGllcmFyY2h5IHJlY3Vyc2l2ZWx5IHZpYVxuICAgIGBJbnRlcnZpZXdNb21lbnRDYXJkYC5cbiAgLS0+XG4gIDxkaXZcbiAgICB2LWlmPVwiYW5hbHlzaXNcIlxuICAgIGNsYXNzPVwiaW50ZXJ2aWV3LWFuYWx5c2lzLWNhbnZhc1wiXG4gICAgOmRhdGEtbW9tZW50PVwiYW5hbHlzaXNJZFwiXG4gICAgOmRhdGEtbGF5b3V0LW1vZGU9XCJsYXlvdXRNb2RlXCJcbiAgPlxuICAgIDxkaXYgY2xhc3M9XCJhbmFseXNpcy1yb290LXJvd1wiPlxuICAgICAgPGNvbXBvbmVudFxuICAgICAgICA6aXM9XCJsYXlvdXRNb2RlID09PSAnc3RhY2tlZCcgPyBJbnRlcnZpZXdNb21lbnRTdGFja2VkTm9kZSA6IEludGVydmlld01vbWVudENhcmRcIlxuICAgICAgICB2LWZvcj1cIm0gaW4gYW5hbHlzaXMucm9vdE1vbWVudC5jaGlsZHJlblwiXG4gICAgICAgIDprZXk9XCJgJHtsYXlvdXRNb2RlfS0ke20uaWR9YFwiXG4gICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgOm1vbWVudC1pZD1cIm0uaWRcIlxuICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgOmdkYy1tYXA9XCJnZGNUcmVlRGF0YS5tYXBcIlxuICAgICAgICA6Z2RjLXJvb3RzPVwiZ2RjVHJlZURhdGEucm9vdHNcIlxuICAgICAgICA6c3luYy1ncmFwaHMtYnktbW9kZWw9XCJzeW5jR3JhcGhzQnlNb2RlbFwiXG4gICAgICAgIDpzeW5jaHJvbmljLW5vdGF0aW9uPVwic3luY2hyb25pY05vdGF0aW9uID8/ICd1bWwnXCJcbiAgICAgICAgOnNob3ctZGVzY3JpcHRlbXM9XCJzaG93RGVzY3JpcHRlbXNcIlxuICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICBAdG9nZ2xlLXN5bmNocm9uaWM9XCJlbWl0KCd0b2dnbGVTeW5jaHJvbmljJywgJGV2ZW50KVwiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSwgdHlwZSBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgY29sbGVjdFByb2plY3RHZGNSZWNvcmRzIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNQcm9qZWN0RGF0YSdcbmltcG9ydCB7IGJ1aWxkR2RjVHJlZSB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL2dkY1RyZWUnXG5pbXBvcnQgeyBidWlsZEdyYXBoRnJvbVNwZWNpZmljTW9kZWwgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL2FkYXB0ZXJzJ1xuaW1wb3J0IHR5cGUgeyBTeW5jaHJvbmljR3JhcGhEYXRhLCBTeW5jaHJvbmljTm90YXRpb24gfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuaW1wb3J0IEludGVydmlld01vbWVudENhcmQgZnJvbSAnLi9JbnRlcnZpZXdNb21lbnRDYXJkLnZ1ZSdcbmltcG9ydCBJbnRlcnZpZXdNb21lbnRTdGFja2VkTm9kZSBmcm9tICcuL0ludGVydmlld01vbWVudFN0YWNrZWROb2RlLnZ1ZSdcblxuLyoqIFN1cHBvcnRlZCBwcmVzZW50YXRpb25zIGZvciB0aGUgc3BlY2lmaWMgZGlhY2hyb25pYyBtb2RlbCBjYW52YXMuICovXG5leHBvcnQgdHlwZSBTcGVjaWZpY0RpYWNocm9uaWNMYXlvdXRNb2RlID0gJ25lc3RlZCcgfCAnc3RhY2tlZCdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdJbnRlcnZpZXdBbmFseXNpc0NhbnZhcydcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG4gIC8qKiBJbnRlcnZpZXcgYW5hbHlzaXMgSUQgY29udGFpbmluZyB0aGUgcm9vdCBtb21lbnQgdHJlZS4gKi9cbiAgYW5hbHlzaXNJZDogc3RyaW5nXG4gIC8qKiBHZW5lcmljIHN5bmNocm9uaWMgZ3JhcGggaW5mbyBmb3IgdGhlIHByb2plY3QuICovXG4gIGdlbmVyaWNHcmFwaHM6IEdyYXBoSW5mb1xuICAvKiogV2hldGhlciBkZXNjcmlwdGVtcyBhcmUgZGlzcGxheWVkIGluc2lkZSBtb21lbnQgY2FyZHMuICovXG4gIHNob3dEZXNjcmlwdGVtczogYm9vbGVhblxuICAvKiogV2hldGhlciBzeW5jaHJvbmljIG1pbmktdHJlZXMgYXJlIGV4cGFuZGVkIGluc2lkZSBtb21lbnQgY2FyZHMuICovXG4gIHNob3dTeW5jaHJvbmljOiBib29sZWFuXG4gIC8qKiBTcGVjaWZpYyBkaWFjaHJvbmljIHByZXNlbnRhdGlvbjogbmVzdGVkIGJveGVzIG9yIHN0YWNrZWQgKG9yaWdpbmFsLXN0eWxlKS4gKi9cbiAgbGF5b3V0TW9kZT86IFNwZWNpZmljRGlhY2hyb25pY0xheW91dE1vZGVcbiAgLyoqIEFjdGl2ZSBTVkcgcmVsYXRpb24gbm90YXRpb24gZm9yIG1pbmlhdHVyZXMuICovXG4gIHN5bmNocm9uaWNOb3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvblxufT4oKSwge1xuICBsYXlvdXRNb2RlOiAnc3RhY2tlZCcsXG4gIHN5bmNocm9uaWNOb3RhdGlvbjogJ3VtbCdcbn0pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndG9nZ2xlU3luY2hyb25pYycsIG5leHRFeHBhbmRlZDogYm9vbGVhbik6IHZvaWRcbn0+KClcblxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG5jb25zdCBhbmFseXNpcyA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldEFuYWx5c2lzKHByb3BzLmFuYWx5c2lzSWQpKVxuXG4vLyBCdWlsZCB0aGUgcHJvamVjdCdzIEdEQyBoaWVyYXJjaHkgb25jZSBmb3IgYWxsIG1vbWVudCBjYXJkcyAodmlhIG1vZGVsZm9sZGVyICsgcHJvamVjdElkKVxuY29uc3QgZ2RjVHJlZURhdGEgPSBjb21wdXRlZCgoKSA9PlxuICBidWlsZEdkY1RyZWUoY29sbGVjdFByb2plY3RHZGNSZWNvcmRzKHN0b3JlLCBwcm9wcy5wcm9qZWN0SWQpKVxuKVxuXG4vLyBQcmVjb21wdXRlIGZ1bGwtZGVwdGggU1ZHIFN5bmNocm9uaWNHcmFwaERhdGEgT05MWSBmb3IgU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxzXG4vLyBiZWxvbmdpbmcgdG8gdGhlIGN1cnJlbnRseSBkaXNwbGF5ZWQgaW50ZXJ2aWV3IChtYWpvciBzcGVlZHVwIG9uIGxhcmdlIHByb2plY3RzIGxpa2UgU1RILTJTKS5cbmNvbnN0IHN5bmNHcmFwaHNCeU1vZGVsID0gY29tcHV0ZWQ8UmVjb3JkPHN0cmluZywgU3luY2hyb25pY0dyYXBoRGF0YT4+KCgpID0+IHtcbiAgY29uc3QgY3VycmVudEludGVydmlld0lkID0gYW5hbHlzaXMudmFsdWU/LmludGVydmlld0lkXG4gIGNvbnN0IGFsbFNzY3MgPSBzdG9yZS5nZXRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yaWVzQnlQcm9qZWN0KHByb3BzLnByb2plY3RJZClcbiAgY29uc3QgY2F0ZWdvcmllc0J5SWQgPSBPYmplY3QuZnJvbUVudHJpZXMoYWxsU3Njcy5tYXAoKGMpID0+IFtjLmlkLCBjXSkpXG4gIGNvbnN0IG1vZGVscyA9IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY01vZGVscyhwcm9wcy5wcm9qZWN0SWQpXG4gIGNvbnN0IHJlc3VsdDogUmVjb3JkPHN0cmluZywgU3luY2hyb25pY0dyYXBoRGF0YT4gPSB7fVxuICBmb3IgKGNvbnN0IG1vZGVsIG9mIG1vZGVscykge1xuICAgIGlmICghbW9kZWwuY2F0ZWdvcmllcz8ubGVuZ3RoKSBjb250aW51ZVxuICAgIGlmIChjdXJyZW50SW50ZXJ2aWV3SWQgJiYgbW9kZWwubW9tZW50ICYmIG1vZGVsLm1vbWVudC5pbnRlcnZpZXdJZCAhPT0gY3VycmVudEludGVydmlld0lkKSB7XG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICByZXN1bHRbbW9kZWwuaWRdID0gYnVpbGRHcmFwaEZyb21TcGVjaWZpY01vZGVsKG1vZGVsLCB7XG4gICAgICB0aXRsZTogbW9kZWwubW9tZW50Py5uYW1lIHx8IG1vZGVsLm5hbWUgfHwgbW9kZWwuaWQsXG4gICAgICBnZW5lcmljR3JhcGhzOiBwcm9wcy5nZW5lcmljR3JhcGhzLFxuICAgICAgY2F0ZWdvcmllc0J5SWRcbiAgICB9KVxuICB9XG4gIHJldHVybiByZXN1bHRcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5pbnRlcnZpZXctYW5hbHlzaXMtY2FudmFzIHtcbiAgcGFkZGluZzogMTJweDtcbn1cblxuLmFuYWx5c2lzLXJvb3Qtcm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgTW9kdWxhciBoYXJtb25pemVkIGNvdW50ZXJwYXJ0IG9mIGBUZXh0QW5ub3RhdGlvbi52dWVgIGZvciB0aGUgaXNvbGF0ZWRcbiAgICBJbnRlcnZpZXcgV29ya3NwYWNlLiBQcmVzZXJ2ZXMgMTAwJSBvZiDOvFBNVCdzIHRyYW5zY3JpcHQgZnVuY3Rpb25hbGl0eTpcbiAgICAtIFVuZGVybGluZWQgdXNlZCBkZXNjcmlwdGVtcyAoc2luZ2xlICYgZG91YmxlIHVuZGVybGluZSBmb3IgbXVsdGlwbGUgdXNlcylcbiAgICAtIENvbG9yZWQgbWFya2VyIGFubm90YXRpb25zICYgbWV0YWRhdGEgZWRpdGluZ1xuICAgIC0gVGV4dCBzZWxlY3Rpb24gJiBkcmFnLWFuZC1kcm9wIHRvIG1vbWVudHMgLyBzeW5jaHJvbmljIGNhdGVnb3JpZXNcbiAgICAtIFBpbm5lZCBmaXhlZC1wb3NpdGlvbiByaWdodC1jbGljayBjb250ZXh0IG1lbnUgdGhhdCBzdGF5cyBvcGVuIGF0IHRoZVxuICAgICAgZXhhY3Qgc2FtZSBjb29yZGluYXRlcyB3aGVuIGhpZ2hsaWdodGluZyBtb21lbnRzIG9yIHN5bmNocm9uaWMgY2F0ZWdvcmllc1xuICAtLT5cbiAgPGRpdlxuICAgIHYtaWY9XCJpbnRlcnZpZXdcIlxuICAgIGNsYXNzPVwiaW50ZXJ2aWV3LXRyYW5zY3JpcHQtcGFuZWwgY29sdW1uIGZpdCBuby13cmFwXCJcbiAgPlxuICAgIDwhLS0gVG9wIFRyYW5zY3JpcHQgVG9vbGJhciAobm9uLW92ZXJsYXBwaW5nIGZsZXggYmFyKSAtLT5cbiAgICA8ZGl2IGNsYXNzPVwidHJhbnNjcmlwdC10b29sYmFyIHJvdyBpdGVtcy1jZW50ZXIgcS1weC14cyBxLWd1dHRlci14cyBuby13cmFwIHByaW50LXJlbW92ZWRcIj5cbiAgICAgIDxxLXNwYWNlIC8+XG4gICAgICA8cS1idG5cbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgaWNvbj1cIm1kaS1jdXJzb3ItdGV4dFwiXG4gICAgICAgIDpmbGF0PVwic2VsZWN0aW9uQ29sb3IgIT09ICcnXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgQGNsaWNrPVwic2VsZWN0aW9uQ29sb3IgPSAnJ1wiXG4gICAgICAvPlxuICAgICAgPHEtYnRuXG4gICAgICAgIHYtZm9yPVwiY29sb3IgaW4gQU5OT1RBVElPTl9DT0xPUlNcIlxuICAgICAgICA6a2V5PVwiY29sb3JcIlxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBpY29uPVwibWRpLW1hcmtlclwiXG4gICAgICAgIDpmbGF0PVwiY29sb3IgIT09IHNlbGVjdGlvbkNvbG9yXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgOnN0eWxlPVwieyBjb2xvciB9XCJcbiAgICAgICAgQGNsaWNrPVwic2VsZWN0aW9uQ29sb3IgPSBjb2xvclwiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBTY3JvbGxhYmxlIEFubm90YXRlZCBUcmFuc2NyaXB0IEJvZHkgLS0+XG4gICAgPGRpdlxuICAgICAgcmVmPVwic2Nyb2xsQm9keVJlZlwiXG4gICAgICBjbGFzcz1cInRyYW5zY3JpcHQtc2Nyb2xsLWJvZHkgY29sIHEtcGEtbWRcIlxuICAgICAgQGNvbnRleHRtZW51LnByZXZlbnQ9XCJvbk9wZW5Db250ZXh0TWVudVwiXG4gICAgPlxuICAgICAgPEFubm90YXRlZFRleHRcbiAgICAgICAgY2xhc3M9XCJ0cmFuc2NyaXB0LWFubm90YXRlZC10ZXh0XCJcbiAgICAgICAgOnRleHQ9XCJpbnRlcnZpZXcudGV4dFwiXG4gICAgICAgIDphbm5vdGF0aW9ucz1cImFubm90YXRpb25zXCJcbiAgICAgICAgOmdldC1zcGFuLWNsYXNzZXM9XCJnZXRTcGFuQ2xhc3Nlc1wiXG4gICAgICAgIDpzcGFuLWV2ZW50cz1cInNwYW5FdmVudHNcIlxuICAgICAgICBAZHJhZ3N0YXJ0PVwib25EcmFnU3RhcnQoJGV2ZW50KVwiXG4gICAgICAgIEBzZWxlY3Rpb249XCJ0ZXh0U2VsZWN0aW9uXCJcbiAgICAgIC8+XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIEZpeGVkLVBvc2l0aW9uIENvbnRleHQgTWVudSAoc3RheXMgb3BlbiAmIGZpeGVkIGF0IGNsaWNrIGNvb3JkaW5hdGVzKSAtLT5cbiAgICA8VGVsZXBvcnQgdG89XCJib2R5XCI+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtaWY9XCJjb250ZXh0TWVudVZpc2libGVcIlxuICAgICAgICByZWY9XCJjb250ZXh0TWVudVJlZlwiXG4gICAgICAgIGNsYXNzPVwicGlubmVkLXRyYW5zY3JpcHQtY29udGV4dC1tZW51XCJcbiAgICAgICAgOnN0eWxlPVwieyBsZWZ0OiBgJHtjb250ZXh0TWVudVBvcy54fXB4YCwgdG9wOiBgJHtjb250ZXh0TWVudVBvcy55fXB4YCB9XCJcbiAgICAgICAgQG1vdXNlZG93bi5zdG9wXG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250ZXh0LW1lbnUtaGVhZGVyIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHEtcHgtc21cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvbnRleHQtbWVudS10aXRsZVwiPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MuY29udGV4dE1lbnVUaXRsZScpIH19XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgaWNvbj1cIm1kaS1jbG9zZVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJjbG9zZUNvbnRleHRNZW51XCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8cS1saXN0IGRlbnNlIGNsYXNzPVwiY29udGV4dC1tZW51LWxpc3RcIj5cbiAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICB2LWlmPVwibWVudVNlbGVjdGlvblNob3J0dGV4dFwiXG4gICAgICAgICAgICBrZXk9XCJjdXJyZW50XCJcbiAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxEcmFnRWxlbWVudFxuICAgICAgICAgICAgICB0eXBlPVwic2VsZWN0aW9uXCJcbiAgICAgICAgICAgICAgOmRhdGE9XCJtZW51U2VsZWN0aW9uRGF0YVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxxLWljb24gc2l6ZT1cInhzXCIgbmFtZT1cIm1kaS1zZWxlY3RcIiBjbGFzcz1cInEtbXIteHNcIiAvPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV4dHJhY3RcIj57eyBtZW51U2VsZWN0aW9uU2hvcnR0ZXh0IH19PC9zcGFuPlxuICAgICAgICAgICAgPC9EcmFnRWxlbWVudD5cbiAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgIDxxLWl0ZW1cbiAgICAgICAgICAgIHYtZm9yPVwiZGVzY3JpcHRlbSBpbiBtZW51RGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgOmtleT1cImRlc2NyaXB0ZW0uaWRcIlxuICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICBAY2xpY2s9XCJvbkNsaWNrQWN0aXZlRGVzY3JpcHRlbShkZXNjcmlwdGVtLmlkKVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPERlc2NyaXB0ZW1SZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgICBjbGFzcz1cImZ1bGwtd2lkdGhcIlxuICAgICAgICAgICAgICA6ZGVzY3JpcHRlbS1pZD1cImRlc2NyaXB0ZW0uaWRcIlxuICAgICAgICAgICAgICB3aXRoLWNvbnRleHRcbiAgICAgICAgICAgICAgOndpdGgtbWVudT1cImZhbHNlXCJcbiAgICAgICAgICAgICAgaXMtcmVhZG9ubHlcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICA8cS1zZXBhcmF0b3Igdi1pZj1cIm1lbnVEZXNjcmlwdGVtcy5sZW5ndGggJiYgbWVudUFubm90YXRpb25zLmxlbmd0aFwiIC8+XG5cbiAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICB2LWZvcj1cImFubm90YXRpb24gaW4gbWVudUFubm90YXRpb25zXCJcbiAgICAgICAgICAgIDprZXk9XCJhbm5vdGF0aW9uLmlkXCJcbiAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxEcmFnRWxlbWVudFxuICAgICAgICAgICAgICB0eXBlPVwiYW5ub3RhdGlvblwiXG4gICAgICAgICAgICAgIDpkYXRhPVwiYW5ub3RhdGlvbi5pZFwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwicS1tci14c1wiXG4gICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGFubm90YXRpb24uY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCJcbiAgICAgICAgICAgICAgICBuYW1lPVwibWRpLWNvbW1lbnQtcXVvdGUtb3V0bGluZVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXh0cmFjdFwiPnt7IGFubm90YXRpb24uc2hvcnR0ZXh0IH19PC9zcGFuPlxuICAgICAgICAgICAgPC9EcmFnRWxlbWVudD5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICBpY29uPVwibWRpLWRlbGV0ZS1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJhbm5vdGF0aW9uRGVsZXRlKGFubm90YXRpb24uaWQpXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgIDwvcS1saXN0PlxuICAgICAgPC9kaXY+XG4gICAgPC9UZWxlcG9ydD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIG9uTW91bnRlZCwgb25Vbm1vdW50ZWQsIHJlYWN0aXZlLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgc3RvcmVUb1JlZnMgfSBmcm9tICdwaW5pYSdcbmltcG9ydCBBbm5vdGF0ZWRUZXh0IGZyb20gJ2NvbXBvbmVudHMvQW5ub3RhdGVkVGV4dC52dWUnXG5pbXBvcnQgRGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uIGZyb20gJ2NvbXBvbmVudHMvRGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uLnZ1ZSdcbmltcG9ydCBEcmFnRWxlbWVudCBmcm9tICdjb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSdcbmltcG9ydCB7IEFOTk9UQVRJT05fQ09MT1JTLCB0eXBlIFRleHRTZWxlY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwnXG5pbXBvcnQgdHlwZSBBbm5vdGF0aW9uIGZyb20gJ3N0b3Jlcy9tb2RlbHMvYW5ub3RhdGlvbidcbmltcG9ydCB0eXBlIERlc2NyaXB0ZW0gZnJvbSAnc3RvcmVzL21vZGVscy9kZXNjcmlwdGVtJ1xuaW1wb3J0IE1vbWVudCBmcm9tICdzdG9yZXMvbW9kZWxzL21vbWVudCdcbmltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5J1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcbmltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG5pbXBvcnQgeyBlbGxpcHNpemUgfSBmcm9tICdzdG9yZXMvdXRpbCdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuXG4vKiogQW5ub3RhdGlvbiBzcGFuIHBheWxvYWQgZXhwZWN0ZWQgYnkgYEFubm90YXRlZFRleHRgLiAqL1xuaW50ZXJmYWNlIEJhc2VBbm5vdGF0aW9uIHtcbiAgaW50ZXJ2aWV3SWQ6IHN0cmluZ1xuICBpZDogc3RyaW5nXG4gIHN0YXJ0OiBudW1iZXJcbiAgbGVuZ3RoOiBudW1iZXJcbiAgY29sb3I6IHN0cmluZyB8IG51bGxcbiAgY2xhc3M6IHN0cmluZ1xufVxuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0ludGVydmlld1RyYW5zY3JpcHRQYW5lbCdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIGludGVydmlldyBpZGVudGlmaWVyLiAqL1xuICBpbnRlcnZpZXdJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAnZm9jdXNTeW5jaHJvbmljQ2F0ZWdvcnknLCBwYXlsb2FkOiB7IHNzY0lkOiBzdHJpbmc7IG1vZGVsSWQ6IHN0cmluZzsgbW9tZW50SWQ6IHN0cmluZyB9KTogdm9pZFxufT4oKVxuXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5jb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5jb25zdCBoaXN0b3J5ID0gdXNlSGlzdG9yeSgpXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qgc2Nyb2xsQm9keVJlZiA9IHJlZjxIVE1MRWxlbWVudCB8IG51bGw+KG51bGwpXG5jb25zdCBjb250ZXh0TWVudVJlZiA9IHJlZjxIVE1MRWxlbWVudCB8IG51bGw+KG51bGwpXG5jb25zdCBjb250ZXh0TWVudVZpc2libGUgPSByZWYoZmFsc2UpXG5jb25zdCBjb250ZXh0TWVudVBvcyA9IHJlYWN0aXZlKHsgeDogMCwgeTogMCB9KVxuY29uc3Qgc2VsZWN0aW9uQ29sb3IgPSByZWYoJycpXG5cbi8vIExpdmUgaG92ZXJlZCBzcGFuIGl0ZW1zXG5jb25zdCBhY3RpdmVBbm5vdGF0aW9ucyA9IHJlZjxBbm5vdGF0aW9uW10+KFtdKVxuY29uc3QgYWN0aXZlRGVzY3JpcHRlbXMgPSByZWY8RGVzY3JpcHRlbVtdPihbXSlcbmNvbnN0IGN1cnJlbnRTZWxlY3Rpb24gPSByZWY8VGV4dFNlbGVjdGlvbiB8IG51bGw+KG51bGwpXG5cbi8vIFNuYXBzaG90IG9mIGl0ZW1zIHNob3duIGluc2lkZSB0aGUgcGlubmVkIGNvbnRleHQgbWVudSAodW5hZmZlY3RlZCBieSBob3Zlci9zY3JvbGwpXG5jb25zdCBtZW51RGVzY3JpcHRlbXMgPSByZWY8RGVzY3JpcHRlbVtdPihbXSlcbmNvbnN0IG1lbnVBbm5vdGF0aW9ucyA9IHJlZjxBbm5vdGF0aW9uW10+KFtdKVxuY29uc3QgbWVudVNlbGVjdGlvblNob3J0dGV4dCA9IHJlZignJylcbmNvbnN0IG1lbnVTZWxlY3Rpb25EYXRhID0gcmVmKCd7fScpXG5cbmNvbnN0IHsgaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQgfSA9IHN0b3JlVG9SZWZzKGlzdG9yZSlcblxuY29uc3QgaW50ZXJ2aWV3ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0SW50ZXJ2aWV3KHByb3BzLmludGVydmlld0lkKSlcblxuY29uc3QgaW50ZXJ2aWV3RGVzY3JpcHRlbXMgPSBjb21wdXRlZCgoKSA9PlxuICBzdG9yZVxuICAgIC5nZXREZXNjcmlwdGVtc0J5SW50ZXJ2aWV3KHByb3BzLmludGVydmlld0lkKVxuICAgIC5zbGljZSgpXG4gICAgLnNvcnQoKGEsIGIpID0+IGEuc3RhcnRJbmRleCAtIGIuc3RhcnRJbmRleClcbilcblxuZnVuY3Rpb24gYW5ub3RhdGlvbjJjbGFzcyAoYTogQW5ub3RhdGlvbik6IHN0cmluZyB7XG4gIGNvbnN0IG1hcHBpbmc6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gICAgJyM3MDg0YjAnOiAnMicsXG4gICAgJyM3YmNmN2InOiAnNCcsXG4gICAgJyNmZjk3OTcnOiAnMScsXG4gICAgJyNmZmRjOTcnOiAnMydcbiAgfVxuICByZXR1cm4gYGNhdGVnb3J5JHttYXBwaW5nW2EuY29sb3JdID8/ICc5J31gXG59XG5cbmNvbnN0IGFubm90YXRpb25zID0gY29tcHV0ZWQ8QmFzZUFubm90YXRpb25bXT4oKCkgPT4ge1xuICBjb25zdCBpbnRlcnZpZXdBbm5vdGF0aW9uczogQmFzZUFubm90YXRpb25bXSA9IHN0b3JlXG4gICAgLmdldEludGVydmlld0Fubm90YXRpb25zKHByb3BzLmludGVydmlld0lkKVxuICAgIC5tYXAoKGEpID0+ICh7XG4gICAgICBpbnRlcnZpZXdJZDogYS5pbnRlcnZpZXdJZCxcbiAgICAgIGlkOiBhLmlkLFxuICAgICAgc3RhcnQ6IGEuc3RhcnRJbmRleCxcbiAgICAgIGxlbmd0aDogYS5lbmRJbmRleCAtIGEuc3RhcnRJbmRleCxcbiAgICAgIGNvbG9yOiBhLmNvbG9yLFxuICAgICAgY2xhc3M6IGFubm90YXRpb24yY2xhc3MoYSlcbiAgICB9KSlcblxuICBjb25zdCBkZXNjcmlwdGVtU3BhbnM6IEJhc2VBbm5vdGF0aW9uW10gPSBpbnRlcnZpZXdEZXNjcmlwdGVtcy52YWx1ZS5tYXAoKGQpID0+ICh7XG4gICAgaW50ZXJ2aWV3SWQ6IGQuaW50ZXJ2aWV3SWQsXG4gICAgaWQ6IGQuaWQsXG4gICAgc3RhcnQ6IGQuc3RhcnRJbmRleCxcbiAgICBsZW5ndGg6IGQuZW5kSW5kZXggLSBkLnN0YXJ0SW5kZXgsXG4gICAgY29sb3I6IG51bGwsXG4gICAgY2xhc3M6ICdkZXNjcmlwdGVtJ1xuICB9KSlcblxuICByZXR1cm4gWy4uLmludGVydmlld0Fubm90YXRpb25zLCAuLi5kZXNjcmlwdGVtU3BhbnNdXG59KVxuXG5jb25zdCBzZWxlY3Rpb25TaG9ydHRleHQgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGlmICghY3VycmVudFNlbGVjdGlvbi52YWx1ZSkgcmV0dXJuICcnXG4gIGNvbnN0IHRleHQgPSAoaW50ZXJ2aWV3LnZhbHVlPy50ZXh0ID8/ICcnKS5zbGljZShcbiAgICBjdXJyZW50U2VsZWN0aW9uLnZhbHVlLnN0YXJ0SW5kZXgsXG4gICAgY3VycmVudFNlbGVjdGlvbi52YWx1ZS5lbmRJbmRleFxuICApXG4gIHJldHVybiBlbGxpcHNpemUodGV4dClcbn0pXG5cbmNvbnN0IGN1cnJlbnRTZWxlY3Rpb25EYXRhQXNTdHJpbmcgPSBjb21wdXRlZCgoKSA9PlxuICBjdXJyZW50U2VsZWN0aW9uLnZhbHVlID8gSlNPTi5zdHJpbmdpZnkoY3VycmVudFNlbGVjdGlvbi52YWx1ZSkgOiAne30nXG4pXG5cbmZ1bmN0aW9uIGdldFNwYW5DbGFzc2VzIChzcGFuOiB7IGFubm90YXRpb25zOiBCYXNlQW5ub3RhdGlvbltdIH0pOiBzdHJpbmcge1xuICBjb25zdCBjbGFzc2VzID0gc3Bhbi5hbm5vdGF0aW9ucy5tYXAoKGEpID0+IGEuY2xhc3MpXG4gIGNvbnN0IGRlc2NyaXB0ZW1Db3VudCA9IGNsYXNzZXMuZmlsdGVyKChjKSA9PiBjID09PSAnZGVzY3JpcHRlbScpLmxlbmd0aFxuICBpZiAoZGVzY3JpcHRlbUNvdW50ID49IDIpIHtcbiAgICBjbGFzc2VzLnB1c2goJ2Rlc2NyaXB0ZW1zJylcbiAgICBjbGFzc2VzLnB1c2goYGRlc2NyaXB0ZW1zJHtkZXNjcmlwdGVtQ291bnR9YClcbiAgfVxuICByZXR1cm4gWy4uLm5ldyBTZXQoY2xhc3NlcyldLmpvaW4oJyAnKVxufVxuXG5mdW5jdGlvbiB1cGRhdGVBY3RpdmVJdGVtcyAoc3BhbkFubm90YXRpb25zOiBCYXNlQW5ub3RhdGlvbltdKTogdm9pZCB7XG4gIGFjdGl2ZURlc2NyaXB0ZW1zLnZhbHVlID0gc3BhbkFubm90YXRpb25zXG4gICAgLmZpbHRlcigoYSkgPT4gYS5jbGFzcyA9PT0gJ2Rlc2NyaXB0ZW0nKVxuICAgIC5tYXAoKGEpID0+IHN0b3JlLmdldERlc2NyaXB0ZW0oYS5pZCkpXG4gICAgLmZpbHRlcigoZCk6IGQgaXMgRGVzY3JpcHRlbSA9PiBkICE9PSBudWxsKVxuICBhY3RpdmVBbm5vdGF0aW9ucy52YWx1ZSA9IHNwYW5Bbm5vdGF0aW9uc1xuICAgIC5maWx0ZXIoKGEpID0+IGEuY2xhc3MgIT09ICdkZXNjcmlwdGVtJylcbiAgICAubWFwKChhKSA9PiBzdG9yZS5nZXRBbm5vdGF0aW9uKGEuaWQpKVxuICAgIC5maWx0ZXIoKGEpOiBhIGlzIEFubm90YXRpb24gPT4gYSAhPT0gbnVsbClcbn1cblxuY29uc3Qgc3BhbkV2ZW50cyA9IHtcbiAgbW91c2VvdmVyOiAoX2V2ZW50OiBFdmVudCwgc3BhbkFubm90YXRpb25zOiBCYXNlQW5ub3RhdGlvbltdKSA9PiB7XG4gICAgdXBkYXRlQWN0aXZlSXRlbXMoc3BhbkFubm90YXRpb25zKVxuICB9LFxuICBjb250ZXh0bWVudTogKF9ldmVudDogRXZlbnQsIHNwYW5Bbm5vdGF0aW9uczogQmFzZUFubm90YXRpb25bXSkgPT4ge1xuICAgIHVwZGF0ZUFjdGl2ZUl0ZW1zKHNwYW5Bbm5vdGF0aW9ucylcbiAgfVxufVxuXG4vKipcbiAqIE9wZW4gdGhlIHBpbm5lZCBjb250ZXh0IG1lbnUgYXQgdGhlIGV4YWN0IG1vdXNlIGNvb3JkaW5hdGVzLCBzbmFwc2hvdHRpbmdcbiAqIHRoZSBob3ZlcmVkIGRlc2NyaXB0ZW1zL2Fubm90YXRpb25zIHNvIGNhbnZhcyBwYW5uaW5nIG9yIHNjcm9sbGluZyBuZXZlclxuICogY2xvc2VzIG9yIG1vdmVzIHRoZSBtZW51LlxuICovXG5mdW5jdGlvbiBvbk9wZW5Db250ZXh0TWVudSAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgaGFzQ29udGVudCA9XG4gICAgYWN0aXZlRGVzY3JpcHRlbXMudmFsdWUubGVuZ3RoID4gMCB8fFxuICAgIGFjdGl2ZUFubm90YXRpb25zLnZhbHVlLmxlbmd0aCA+IDAgfHxcbiAgICBzZWxlY3Rpb25TaG9ydHRleHQudmFsdWUubGVuZ3RoID4gMFxuXG4gIGlmICghaGFzQ29udGVudCkge1xuICAgIGNvbnRleHRNZW51VmlzaWJsZS52YWx1ZSA9IGZhbHNlXG4gICAgcmV0dXJuXG4gIH1cblxuICBtZW51RGVzY3JpcHRlbXMudmFsdWUgPSBbLi4uYWN0aXZlRGVzY3JpcHRlbXMudmFsdWVdXG4gIG1lbnVBbm5vdGF0aW9ucy52YWx1ZSA9IFsuLi5hY3RpdmVBbm5vdGF0aW9ucy52YWx1ZV1cbiAgbWVudVNlbGVjdGlvblNob3J0dGV4dC52YWx1ZSA9IHNlbGVjdGlvblNob3J0dGV4dC52YWx1ZVxuICBtZW51U2VsZWN0aW9uRGF0YS52YWx1ZSA9IGN1cnJlbnRTZWxlY3Rpb25EYXRhQXNTdHJpbmcudmFsdWVcblxuICBjb25zdCBtZW51VyA9IDMzMFxuICBjb25zdCBtZW51SCA9IDI2MFxuICBjb250ZXh0TWVudVBvcy54ID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVyV2lkdGggLSBtZW51VyAtIDgsIGV2ZW50LmNsaWVudFgpKVxuICBjb250ZXh0TWVudVBvcy55ID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gbWVudUggLSA4LCBldmVudC5jbGllbnRZKSlcbiAgY29udGV4dE1lbnVWaXNpYmxlLnZhbHVlID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBjbG9zZUNvbnRleHRNZW51ICgpOiB2b2lkIHtcbiAgY29udGV4dE1lbnVWaXNpYmxlLnZhbHVlID0gZmFsc2Vcbn1cblxuZnVuY3Rpb24gb25Eb2N1bWVudE1vdXNlRG93biAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgaWYgKCFjb250ZXh0TWVudVZpc2libGUudmFsdWUpIHJldHVyblxuICBjb25zdCBtZW51RWwgPSBjb250ZXh0TWVudVJlZi52YWx1ZVxuICBpZiAobWVudUVsICYmIG1lbnVFbC5jb250YWlucyhldmVudC50YXJnZXQgYXMgTm9kZSkpIHJldHVyblxuICBjbG9zZUNvbnRleHRNZW51KClcbn1cblxuZnVuY3Rpb24gb25Eb2N1bWVudEtleURvd24gKGV2ZW50OiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XG4gIGlmIChldmVudC5rZXkgPT09ICdFc2NhcGUnICYmIGNvbnRleHRNZW51VmlzaWJsZS52YWx1ZSkge1xuICAgIGNsb3NlQ29udGV4dE1lbnUoKVxuICB9XG59XG5cbmZ1bmN0aW9uIHRleHRTZWxlY3Rpb24gKGRhdGE6IHsgYmVnaW46IG51bWJlcjsgZW5kOiBudW1iZXIgfSk6IHZvaWQge1xuICBpZiAoIWludGVydmlldy52YWx1ZSkgcmV0dXJuXG4gIGN1cnJlbnRTZWxlY3Rpb24udmFsdWUgPSB7XG4gICAgc3RhcnRJbmRleDogZGF0YS5iZWdpbixcbiAgICBlbmRJbmRleDogZGF0YS5lbmQsXG4gICAgaW50ZXJ2aWV3SWQ6IHByb3BzLmludGVydmlld0lkLFxuICAgIHRleHQ6IGludGVydmlldy52YWx1ZS5mcmFnbWVudChkYXRhLmJlZ2luLCBkYXRhLmVuZClcbiAgfVxuICBpZiAoc2VsZWN0aW9uQ29sb3IudmFsdWUpIHtcbiAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ0FkZCB0cmFuc2NyaXB0IGFubm90YXRpb24nKVxuICAgIHRyeSB7XG4gICAgICBzdG9yZS5hZGRBbm5vdGF0aW9uKGN1cnJlbnRTZWxlY3Rpb24udmFsdWUsIHNlbGVjdGlvbkNvbG9yLnZhbHVlKVxuICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGlmIChoaXN0b3J5LmlzVHJhbnNhY3Rpb25PcGVuKSBoaXN0b3J5LnJvbGxiYWNrVHJhbnNhY3Rpb24oKVxuICAgICAgdGhyb3cgZXJyXG4gICAgfVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRHJhZ1N0YXJ0IChldmVudDogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGlmIChldmVudC5kYXRhVHJhbnNmZXIpIHtcbiAgICBldmVudC5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndXBtdC9zZWxlY3Rpb24nLCBjdXJyZW50U2VsZWN0aW9uRGF0YUFzU3RyaW5nLnZhbHVlKVxuICB9XG59XG5cbmZ1bmN0aW9uIGFubm90YXRpb25EZWxldGUgKGlkZW50aWZpZXI6IHN0cmluZyk6IHZvaWQge1xuICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oJ0RlbGV0ZSB0cmFuc2NyaXB0IGFubm90YXRpb24nKVxuICB0cnkge1xuICAgIHN0b3JlLmRlbGV0ZUFubm90YXRpb24oaWRlbnRpZmllcilcbiAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICBtZW51QW5ub3RhdGlvbnMudmFsdWUgPSBtZW51QW5ub3RhdGlvbnMudmFsdWUuZmlsdGVyKChhKSA9PiBhLmlkICE9PSBpZGVudGlmaWVyKVxuICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICB9IGNhdGNoIChlcnIpIHtcbiAgICBpZiAoaGlzdG9yeS5pc1RyYW5zYWN0aW9uT3BlbikgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICB0aHJvdyBlcnJcbiAgfVxufVxuXG4vKipcbiAqIEhpZ2hsaWdodCBhbmQgYnJpbmcgaW50byB2aWV3IGVpdGhlciB0aGUgcGFyZW50IG1vbWVudCBvciBwYXJlbnQgc3BlY2lmaWNcbiAqIHN5bmNocm9uaWMgY2F0ZWdvcnkgb2YgYSBkZXNjcmlwdGVtIHdoaWxlIGtlZXBpbmcgdGhlIGNvbnRleHQgbWVudSBvcGVuIGFuZFxuICogZml4ZWQgYXQgaXRzIGN1cnJlbnQgc2NyZWVuIGNvb3JkaW5hdGVzLlxuICovXG5mdW5jdGlvbiBvbkNsaWNrQWN0aXZlRGVzY3JpcHRlbSAoZGVzY3JpcHRlbUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgZnVsbERlc2MgPSBzdG9yZS5nZXREZXNjcmlwdGVtKGRlc2NyaXB0ZW1JZClcbiAgY29uc3QgcGFyZW50SWQgPSBmdWxsRGVzYz8uanVzdGlmaWNhdGlvbj8ucGFyZW50SWRcbiAgaWYgKCFwYXJlbnRJZCkgcmV0dXJuXG4gIGNvbnN0IHBhcmVudCA9IHN0b3JlLmdldEp1c3RpZmljYXRpb25QYXJlbnQocGFyZW50SWQpXG4gIGlmICghcGFyZW50KSByZXR1cm5cblxuICBpZiAocGFyZW50IGluc3RhbmNlb2YgTW9tZW50KSB7XG4gICAgaXN0b3JlLnNldEhpZ2hsaWdodGVkTW9tZW50SWQocGFyZW50LmlkKVxuICAgIHJldHVyblxuICB9XG5cbiAgaWYgKHBhcmVudCBpbnN0YW5jZW9mIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KSB7XG4gICAgY29uc3QgZ3JhcGhzID0gc3RvcmUuZ2V0R2VuZXJpY1N5bmNocm9uaWNHcmFwaHMocGFyZW50LnByb2plY3RJZClcbiAgICBjb25zdCBpbmZvID0gZ3JhcGhzLmluc3RhbmNlSWRUb0NvbnRhaW5lckluZm9bcGFyZW50LmlkXVxuICAgIGlmIChpbmZvKSB7XG4gICAgICBlbWl0KCdmb2N1c1N5bmNocm9uaWNDYXRlZ29yeScsIHtcbiAgICAgICAgc3NjSWQ6IHBhcmVudC5pZCxcbiAgICAgICAgbW9kZWxJZDogaW5mby5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkLFxuICAgICAgICBtb21lbnRJZDogaW5mby5tb21lbnRJZFxuICAgICAgfSlcbiAgICB9XG4gIH1cbn1cblxud2F0Y2goaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQsICgpID0+IHtcbiAgY29uc3Qgcm9vdCA9IHNjcm9sbEJvZHlSZWYudmFsdWVcbiAgaWYgKCFyb290KSByZXR1cm5cbiAgcm9vdFxuICAgIC5xdWVyeVNlbGVjdG9yQWxsKCdbZGF0YS1hbm5vdGF0aW9uLWlkc10uaGlnaGxpZ2h0ZWQnKVxuICAgIC5mb3JFYWNoKChlbCkgPT4gZWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlnaGxpZ2h0ZWQnKSlcbiAgaWYgKGhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkLnZhbHVlKSB7XG4gICAgY29uc3QgZWxlbWVudHMgPSByb290LnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICBgW2RhdGEtYW5ub3RhdGlvbi1pZHMqPVwiJHtoaWdobGlnaHRlZERlc2NyaXB0ZW1JZC52YWx1ZX1cIl1gXG4gICAgKVxuICAgIGVsZW1lbnRzLmZvckVhY2goKGVsKSA9PiBlbC5jbGFzc0xpc3QuYWRkKCdoaWdobGlnaHRlZCcpKVxuICAgIGlmIChlbGVtZW50cy5sZW5ndGggJiYgZWxlbWVudHNbMF0pIHtcbiAgICAgIGVsZW1lbnRzWzBdLnNjcm9sbEludG9WaWV3KHsgYmxvY2s6ICdjZW50ZXInLCBiZWhhdmlvcjogJ3Ntb290aCcgfSlcbiAgICB9XG4gIH1cbn0pXG5cbm9uTW91bnRlZCgoKSA9PiB7XG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIG9uRG9jdW1lbnRNb3VzZURvd24pXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkRvY3VtZW50S2V5RG93bilcbn0pXG5cbm9uVW5tb3VudGVkKCgpID0+IHtcbiAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2Vkb3duJywgb25Eb2N1bWVudE1vdXNlRG93bilcbiAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uRG9jdW1lbnRLZXlEb3duKVxufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLmludGVydmlldy10cmFuc2NyaXB0LXBhbmVsIHtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgZmxleDogMSAxIGF1dG87XG4gIG1pbi1oZWlnaHQ6IDA7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG5cbi50cmFuc2NyaXB0LXRvb2xiYXIge1xuICBoZWlnaHQ6IDM2cHg7XG4gIG1pbi1oZWlnaHQ6IDM2cHg7XG4gIGJhY2tncm91bmQ6ICNmNWY3ZmE7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTJlOGYwO1xufVxuXG4udHJhbnNjcmlwdC1zY3JvbGwtYm9keSB7XG4gIG1pbi1oZWlnaHQ6IDA7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIG92ZXJmbG93LXg6IGhpZGRlbjtcbiAgbGluZS1oZWlnaHQ6IDEuNjU7XG4gIGZvbnQtc2l6ZTogMTMuNXB4O1xufVxuXG4uZXh0cmFjdCB7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbn1cblxuLnBpbm5lZC10cmFuc2NyaXB0LWNvbnRleHQtbWVudSB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgei1pbmRleDogMjYwMDtcbiAgbWluLXdpZHRoOiAyMjBweDtcbiAgbWF4LXdpZHRoOiAzNTBweDtcbiAgbWF4LWhlaWdodDogMzIwcHg7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDE1LCAyMywgNDIsIDAuMjIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuXG4uY29udGV4dC1tZW51LWhlYWRlciB7XG4gIGhlaWdodDogMjhweDtcbiAgbWluLWhlaWdodDogMjhweDtcbiAgYmFja2dyb3VuZDogI2Y1ZjdmYTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG59XG5cbi5jb250ZXh0LW1lbnUtdGl0bGUge1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiAjNDc1NTY5O1xufVxuXG4uY29udGV4dC1tZW51LWxpc3Qge1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBtYXgtaGVpZ2h0OiAyOTBweDtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBJc29sYXRlZCBlZGl0YWJsZSBjb3B5IG9mIM68UE1UJ3MgaW50ZXJ2aWV3IHdvcmtzcGFjZSAoc3BlY2lmaWMgZGlhY2hyb25pY1xuICAgIG1vZGVsLCBzcGVjaWZpYyBzeW5jaHJvbmljIG1vZGVsIGVkaXRvciwgYW5kIGZ1bGwtaGVpZ2h0IHRyYW5zY3JpcHQgY29sdW1uKSxcbiAgICBzdHlsZWQgaG9tb2dlbmVvdXNseSB3aXRoIHRoZSBnZW5lcmljIGRpYWNocm9uaWMgdmlld3MuXG4gIC0tPlxuICA8ZGl2XG4gICAgcmVmPVwid29ya3NwYWNlUm9vdFwiXG4gICAgY2xhc3M9XCJpbnRlcnZpZXctd29ya3NwYWNlLXJvb3QgY29sdW1uIG5vLXdyYXBcIlxuICAgIDpzdHlsZT1cInsgJy0tbW9tZW50LW1pbmltdW0td2lkdGgnOiBgJHttb21lbnRXaWR0aH1weGAgfVwiXG4gID5cbiAgICA8IS0tIE5vdCBGb3VuZCBTdGF0ZSAtLT5cbiAgICA8ZGl2XG4gICAgICB2LWlmPVwiIWludGVydmlld1wiXG4gICAgICBjbGFzcz1cImZpdCBmbGV4IGZsZXgtY2VudGVyIHRleHQtZ3JleS02IHEtcGEteGxcIlxuICAgID5cbiAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLm5vdEZvdW5kJykgfX1cbiAgICA8L2Rpdj5cblxuICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICA8IS0tIEhlYWRlciBCYXIgKGZ1bGwgd2lkdGggYWJvdmUgd29ya3NwYWNlICYgdHJhbnNjcmlwdCkgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwidmlldy1oZWFkZXItYmFyIHJvdyBpdGVtcy1jZW50ZXIgcS1weC1tZCBxLXB5LXhzIGJnLXdoaXRlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXNtIG5vLXdyYXAgbWluLXctMFwiPlxuICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1jb21tZW50LXRleHQtb3V0bGluZVwiIGNvbG9yPVwicHJpbWFyeVwiIHNpemU9XCJzbVwiIC8+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMSB0ZXh0LXdlaWdodC1ib2xkIGVsbGlwc2lzXCI+XG4gICAgICAgICAgICB7eyBpbnRlcnZpZXcubmFtZSB8fCBpbnRlcnZpZXcubGFiZWwgfX1cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gdi1pZj1cImludGVydmlldy5wYXJ0aWNpcGFudE5hbWVcIiBjbGFzcz1cInRleHQtYm9keTIgdGV4dC1ncmV5LTcgZ3QteHNcIj5cbiAgICAgICAgICAgIOKAlCB7eyBpbnRlcnZpZXcucGFydGljaXBhbnROYW1lIH19XG4gICAgICAgICAgICA8c3BhbiB2LWlmPVwiaW50ZXJ2aWV3LmRhdGVcIj4oe3sgaW50ZXJ2aWV3LmRhdGUgfX0pPC9zcGFuPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBDb250ZXh0dWFsIENvbnRyb2xzIFRvb2xiYXIgKGZ1bGwgd2lkdGggYWJvdmUgd29ya3NwYWNlICYgdHJhbnNjcmlwdCkgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwidmlldy10b29sYmFyIHJvdyBpdGVtcy1jZW50ZXIgcS1weC1tZCBxLXB5LXhzIHEtZ3V0dGVyLXNtIHByaW50LXJlbW92ZWRcIj5cbiAgICAgICAgPERyYWdFbGVtZW50IHR5cGU9XCJtb21lbnRcIiBkYXRhPVwiXCI+XG4gICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MubmV3TW9tZW50JylcIlxuICAgICAgICAgICAgQGNsaWNrPVwiY3JlYXRlTW9tZW50XCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8cS10b29sdGlwPlxuICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5uZXdNb21lbnRUb29sdGlwJykgfX1cbiAgICAgICAgICAgIDwvcS10b29sdGlwPlxuICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHMgbW9tZW50LXdpZHRoLWNvbnRyb2xcIj5cbiAgICAgICAgICA8cS1iYWRnZSBjb2xvcj1cImJsdWUtMVwiIHRleHQtY29sb3I9XCJwcmltYXJ5XCIgY2xhc3M9XCJ0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5tb21lbnRXaWR0aCcsIHsgd2lkdGg6IG1vbWVudFdpZHRoIH0pIH19XG4gICAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICAgIDxxLXNsaWRlclxuICAgICAgICAgICAgdi1tb2RlbD1cIm1vbWVudFdpZHRoXCJcbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgY2xhc3M9XCJtb21lbnQtd2lkdGgtc2xpZGVyXCJcbiAgICAgICAgICAgIDptaW49XCI1MFwiXG4gICAgICAgICAgICA6bWF4PVwiNTAwXCJcbiAgICAgICAgICAgIDpzdGVwPVwiMTBcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxxLXNwYWNlIC8+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXItc21cIj5cbiAgICAgICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgICAgICB2LW1vZGVsPVwiZGlhY2hyb25pY0xheW91dE1vZGVcIlxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgIGNvbG9yPVwiZ3JleS0yXCJcbiAgICAgICAgICAgIHRleHQtY29sb3I9XCJncmV5LThcIlxuICAgICAgICAgICAgY2xhc3M9XCJsYXlvdXQtbW9kZS10b2dnbGVcIlxuICAgICAgICAgICAgOm9wdGlvbnM9XCJsYXlvdXRNb2RlT3B0aW9uc1wiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5sYXlvdXRUb2dnbGVUb29sdGlwJykgfX08L3EtdG9vbHRpcD5cbiAgICAgICAgICA8L3EtYnRuLXRvZ2dsZT5cblxuICAgICAgICAgIDxxLWJ0bi10b2dnbGVcbiAgICAgICAgICAgIHYtbW9kZWw9XCJzeW5jaHJvbmljTm90YXRpb25cIlxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgIGNvbG9yPVwiZ3JleS0yXCJcbiAgICAgICAgICAgIHRleHQtY29sb3I9XCJncmV5LThcIlxuICAgICAgICAgICAgY2xhc3M9XCJub3RhdGlvbi1tb2RlLXRvZ2dsZVwiXG4gICAgICAgICAgICA6b3B0aW9ucz1cIm5vdGF0aW9uT3B0aW9uc1wiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5ub3RhdGlvblRvZ2dsZVRvb2x0aXAnKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgIDwvcS1idG4tdG9nZ2xlPlxuXG4gICAgICAgICAgPHEtc2VwYXJhdG9yIHZlcnRpY2FsIGluc2V0IC8+XG5cbiAgICAgICAgICA8cS1jaGVja2JveFxuICAgICAgICAgICAgdi1tb2RlbD1cInNob3dEZXNjcmlwdGVtc1wiXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLnNob3dEZXNjcmlwdGVtcycpXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgICAgICB2LW1vZGVsPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5zaG93TWluaVRyZWUnKVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgOnVuZWxldmF0ZWQ9XCJzaG93VHJhbnNjcmlwdFwiXG4gICAgICAgICAgICA6b3V0bGluZT1cIiFzaG93VHJhbnNjcmlwdFwiXG4gICAgICAgICAgICA6Y29sb3I9XCJzaG93VHJhbnNjcmlwdCA/ICdwcmltYXJ5JyA6ICdncmV5LTgnXCJcbiAgICAgICAgICAgIGljb249XCJtZGktdGV4dC1ib3gtb3V0bGluZVwiXG4gICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5zaG93VHJhbnNjcmlwdCcpXCJcbiAgICAgICAgICAgIEBjbGljaz1cInNob3dUcmFuc2NyaXB0ID0gIXNob3dUcmFuc2NyaXB0XCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIEJvZHkgU3BsaXR0ZXIgKGJlbG93IHRvb2xiYXIpOiBMZWZ0ID0gTW9kZWwgKyBTeW5jaHJvbmljIEVkaXRvciwgUmlnaHQgPSBGdWxsLUhlaWdodCBUcmFuc2NyaXB0IC0tPlxuICAgICAgPGRpdiBjbGFzcz1cImNvbCB3b3Jrc3BhY2UtYm9keSBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgPHEtc3BsaXR0ZXJcbiAgICAgICAgICB2LW1vZGVsPVwidHJhbnNjcmlwdFNwbGl0dGVyXCJcbiAgICAgICAgICBjbGFzcz1cImludGVydmlldy1vdXRlci1zcGxpdHRlclwiXG4gICAgICAgICAgYmVmb3JlLWNsYXNzPVwiY29sdW1uIG5vLXdyYXAgb3ZlcmZsb3ctaGlkZGVuIGZ1bGwtaGVpZ2h0XCJcbiAgICAgICAgICBhZnRlci1jbGFzcz1cInByaW50LXJlbW92ZWQgY29sdW1uIG5vLXdyYXAgb3ZlcmZsb3ctaGlkZGVuIGZ1bGwtaGVpZ2h0XCJcbiAgICAgICAgICA6bGltaXRzPVwic2hvd1RyYW5zY3JpcHQgPyBbMjUsIDk1XSA6IFsxMDAsIDEwMF1cIlxuICAgICAgICAgIDpkaXNhYmxlPVwiIXNob3dUcmFuc2NyaXB0XCJcbiAgICAgICAgPlxuICAgICAgICAgIDx0ZW1wbGF0ZSAjYmVmb3JlPlxuICAgICAgICAgICAgPHEtc3BsaXR0ZXJcbiAgICAgICAgICAgICAgdi1tb2RlbD1cIm1vZGVsRWRpdG9yU3BsaXR0ZXJcIlxuICAgICAgICAgICAgICBjbGFzcz1cImZpdFwiXG4gICAgICAgICAgICAgIGhvcml6b250YWxcbiAgICAgICAgICAgICAgc2VwYXJhdG9yLWNsYXNzPVwiYmctZ3JleS0zXCJcbiAgICAgICAgICAgICAgc2VwYXJhdG9yLXN0eWxlPVwiaGVpZ2h0OiAzcHhcIlxuICAgICAgICAgICAgICBiZWZvcmUtY2xhc3M9XCJjb2x1bW4gbm8tc2Nyb2xsIG5vLXdyYXAgbW9kZWwtcGFuZS1jYXJkXCJcbiAgICAgICAgICAgICAgYWZ0ZXItY2xhc3M9XCJjb2x1bW4gbm8tc2Nyb2xsIG5vLXdyYXAgc3luY2hyb25pYy1wYW5lLWNhcmRcIlxuICAgICAgICAgICAgICA6bGltaXRzPVwiZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCA/IFsyMCwgODJdIDogWzEwMCwgMTAwXVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDx0ZW1wbGF0ZSAjYmVmb3JlPlxuICAgICAgICAgICAgICAgIDxkaXYgcmVmPVwiem9vbVN1cmZhY2VSZWZcIiBjbGFzcz1cInpvb20tY2FudmFzLXN1cmZhY2UgY29sXCI+XG4gICAgICAgICAgICAgICAgICA8VnVlWm9vbWFibGVcbiAgICAgICAgICAgICAgICAgICAgdi1tb2RlbDpwYW49XCJjYW52YXNQYW5cIlxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsOnpvb209XCJjYW52YXNab29tXCJcbiAgICAgICAgICAgICAgICAgICAgc2VsZWN0b3I9XCIud29ya3NwYWNlLWFuYWx5c2lzLXJvb3RcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImZpdFwiXG4gICAgICAgICAgICAgICAgICAgIDptaW4tem9vbT1cIjAuMjVcIlxuICAgICAgICAgICAgICAgICAgICA6bWF4LXpvb209XCI0XCJcbiAgICAgICAgICAgICAgICAgICAgOndoZWVsLXpvb20tc3RlcD1cImlzdG9yZS5zZXR0aW5ncy56b29tU3RlcFwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxJbnRlcnZpZXdBbmFseXNpc0NhbnZhc1xuICAgICAgICAgICAgICAgICAgICAgIHYtaWY9XCJpbnRlcnZpZXcuYW5hbHlzaXNcIlxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwid29ya3NwYWNlLWFuYWx5c2lzLXJvb3RcIlxuICAgICAgICAgICAgICAgICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgICAgICAgICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgICAgICAgICAgICAgICA6YW5hbHlzaXMtaWQ9XCJpbnRlcnZpZXcuYW5hbHlzaXMuaWRcIlxuICAgICAgICAgICAgICAgICAgICAgIDpzaG93LWRlc2NyaXB0ZW1zPVwic2hvd0Rlc2NyaXB0ZW1zXCJcbiAgICAgICAgICAgICAgICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNcIlxuICAgICAgICAgICAgICAgICAgICAgIDpsYXlvdXQtbW9kZT1cImRpYWNocm9uaWNMYXlvdXRNb2RlXCJcbiAgICAgICAgICAgICAgICAgICAgICA6c3luY2hyb25pYy1ub3RhdGlvbj1cInN5bmNocm9uaWNOb3RhdGlvblwiXG4gICAgICAgICAgICAgICAgICAgICAgQHRvZ2dsZS1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWMgPSAkZXZlbnRcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9WdWVab29tYWJsZT5cblxuICAgICAgICAgICAgICAgICAgPCEtLSBWZXJ0aWNhbCBmbG9hdGluZyB6b29tIC8gZml0IC8gcmVzZXQgY29udHJvbHMgKHRvcC1sZWZ0LCBtYXRjaGluZyBTeW5jaHJvbmljU3ZnR3JhcGgpIC0tPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRpYWNocm9uaWMtZmxvYXRpbmctY29udHJvbHMgcHJpbnQtcmVtb3ZlZFwiPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1wbHVzXCJcbiAgICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdzeW5jaHJvbmljU3ZnLnpvb21JbicpXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cInpvb21EaWFjaHJvbmljQnkoMS4yNSlcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1taW51c1wiXG4gICAgICAgICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy56b29tT3V0JylcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwiem9vbURpYWNocm9uaWNCeSgxIC8gMS4yNSlcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICA8cS1zZXBhcmF0b3IgY2xhc3M9XCJxLW15LXhzIGZ1bGwtd2lkdGhcIiAvPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICByb3VuZFxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1maXQtdG8tc2NyZWVuLW91dGxpbmVcIlxuICAgICAgICAgICAgICAgICAgICAgIDp0aXRsZT1cInQoJ3N5bmNocm9uaWNTdmcuZml0VG9WaWV3JylcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwiZml0RGlhY2hyb25pY1RvVmlldygpXCJcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktbWFnbmlmeS1yZW1vdmUtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy5yZXNldFpvb20nKVwiXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJyZXNldERpYWNocm9uaWNab29tKClcIlxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgICAgICAgPHRlbXBsYXRlICNhZnRlcj5cbiAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICB2LWlmPVwiZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZFwiXG4gICAgICAgICAgICAgICAgICByZWY9XCJzeW5jaHJvbmljRWRpdG9yUmVmXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwic3luY2hyb25pYy1lZGl0b3Itd3JhcHBlciBjb2x1bW4gZml0IG5vLXdyYXBcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxTeW5jaHJvbmljU3ZnTW9kZWxFZGl0b3JcbiAgICAgICAgICAgICAgICAgICAgcmVmPVwic3ZnRWRpdG9yUmVmXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjb2xcIlxuICAgICAgICAgICAgICAgICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICAgICAgICAgICAgICAgIDptb2RlbC1pZD1cImVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWRcIlxuICAgICAgICAgICAgICAgICAgICA6Z2VuZXJpYy1ncmFwaHM9XCJnZW5lcmljR3JhcGhzXCJcbiAgICAgICAgICAgICAgICAgICAgdi1tb2RlbDpub3RhdGlvbj1cInN5bmNocm9uaWNOb3RhdGlvblwiXG4gICAgICAgICAgICAgICAgICAgIDpmb2N1c2VkLW5vZGUtaWQ9XCJoaWdobGlnaHRlZFNzY0lkXCJcbiAgICAgICAgICAgICAgICAgICAgQGNsZWFyLWZvY3VzPVwiY2xlYXJIaWdobGlnaHRlZFNzY1wiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICAgICAgPC9xLXNwbGl0dGVyPlxuICAgICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgICA8IS0tIFJpZ2h0IFRyYW5zY3JpcHQgQ29sdW1uIChiZWxvdyBpbnRlcnZpZXcgYnV0dG9uIGJhciwgZG93biB0byBib3R0b20gb2YgcGFnZSkgLS0+XG4gICAgICAgICAgPHRlbXBsYXRlIHYtaWY9XCJzaG93VHJhbnNjcmlwdFwiICNhZnRlcj5cbiAgICAgICAgICAgIDxJbnRlcnZpZXdUcmFuc2NyaXB0UGFuZWxcbiAgICAgICAgICAgICAgY2xhc3M9XCJmaXRcIlxuICAgICAgICAgICAgICA6aW50ZXJ2aWV3LWlkPVwiaW50ZXJ2aWV3LmlkXCJcbiAgICAgICAgICAgICAgQGZvY3VzLXN5bmNocm9uaWMtY2F0ZWdvcnk9XCJvbkZvY3VzU3luY2hyb25pY0NhdGVnb3J5XCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgPC9xLXNwbGl0dGVyPlxuICAgICAgPC9kaXY+XG4gICAgPC90ZW1wbGF0ZT5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIG5leHRUaWNrLCBvbk1vdW50ZWQsIG9uVW5tb3VudGVkLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgc3RvcmVUb1JlZnMgfSBmcm9tICdwaW5pYSdcbmltcG9ydCBWdWVab29tYWJsZSBmcm9tICd2dWUtem9vbWFibGUnXG5pbXBvcnQgJ3Z1ZS16b29tYWJsZS9kaXN0L3N0eWxlLmNzcydcbmltcG9ydCBEcmFnRWxlbWVudCBmcm9tICdjb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljU3ZnTW9kZWxFZGl0b3IgZnJvbSAnc3JjL2NvbXBvbmVudHMvc3luY2hyb25pY0dyYXBoL1N5bmNocm9uaWNTdmdNb2RlbEVkaXRvci52dWUnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNOb3RhdGlvbiB9IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuaW1wb3J0IHsgdXNlSGlzdG9yeSB9IGZyb20gJ3N0b3Jlcy9wbHVnaW5zL3BpbmlhSGlzdG9yeSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgdXNlU2hhcmVkR2VuZXJpY0dyYXBocyB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VTaGFyZWRHZW5lcmljR3JhcGhzJ1xuaW1wb3J0IHsgdXNlU3luY2hyb25pY0NhdGVnb3J5Rm9jdXMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlU3luY2hyb25pY0NhdGVnb3J5Rm9jdXMnXG5pbXBvcnQgSW50ZXJ2aWV3QW5hbHlzaXNDYW52YXMsIHsgdHlwZSBTcGVjaWZpY0RpYWNocm9uaWNMYXlvdXRNb2RlIH0gZnJvbSAnLi9JbnRlcnZpZXdBbmFseXNpc0NhbnZhcy52dWUnXG5pbXBvcnQgSW50ZXJ2aWV3VHJhbnNjcmlwdFBhbmVsIGZyb20gJy4vSW50ZXJ2aWV3VHJhbnNjcmlwdFBhbmVsLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdJbnRlcnZpZXdXb3Jrc3BhY2VWaWV3J1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBY3RpdmUgzrxQTVQgcHJvamVjdCBpZGVudGlmaWVyLiAqL1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xuICAvKiogU2VsZWN0ZWQgaW50ZXJ2aWV3IGlkZW50aWZpZXIuICovXG4gIGludGVydmlld0lkOiBzdHJpbmdcbn0+KClcblxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IHsgZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCwgaGlnaGxpZ2h0ZWRNb21lbnRJZCB9ID0gc3RvcmVUb1JlZnMoaXN0b3JlKVxuXG5jb25zdCB3b3Jrc3BhY2VSb290ID0gcmVmPEhUTUxFbGVtZW50IHwgbnVsbD4obnVsbClcbmNvbnN0IHpvb21TdXJmYWNlUmVmID0gcmVmPEhUTUxFbGVtZW50IHwgbnVsbD4obnVsbClcbmNvbnN0IHN5bmNocm9uaWNFZGl0b3JSZWYgPSByZWY8SFRNTEVsZW1lbnQgfCBudWxsPihudWxsKVxuY29uc3Qgc3ZnRWRpdG9yUmVmID0gcmVmPHsgZm9jdXNOb2RlOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWQgfSB8IG51bGw+KG51bGwpXG5jb25zdCBjYW52YXNQYW4gPSByZWYoeyB4OiAwLCB5OiAwIH0pXG5jb25zdCBjYW52YXNab29tID0gcmVmKDEpXG5jb25zdCB7XG4gIGZvY3VzZWRTc2NJZDogaGlnaGxpZ2h0ZWRTc2NJZCxcbiAgZm9jdXNSZXF1ZXN0LFxuICBjbGVhckZvY3VzZWRTeW5jaHJvbmljQ2F0ZWdvcnlcbn0gPSB1c2VTeW5jaHJvbmljQ2F0ZWdvcnlGb2N1cygpXG5jb25zdCBzeW5jaHJvbmljTm90YXRpb24gPSByZWY8U3luY2hyb25pY05vdGF0aW9uPigndW1sJylcbmNvbnN0IG1vbWVudFdpZHRoID0gcmVmKDIwMClcbmNvbnN0IHNob3dEZXNjcmlwdGVtcyA9IHJlZih0cnVlKVxuY29uc3Qgc2hvd1N5bmNocm9uaWMgPSByZWYodHJ1ZSlcbmNvbnN0IHNob3dUcmFuc2NyaXB0ID0gcmVmKHRydWUpXG5jb25zdCBkaWFjaHJvbmljTGF5b3V0TW9kZSA9IHJlZjxTcGVjaWZpY0RpYWNocm9uaWNMYXlvdXRNb2RlPignc3RhY2tlZCcpXG5jb25zdCB0cmFuc2NyaXB0U3BsaXR0ZXIgPSByZWYoNzIpXG5jb25zdCBtb2RlbEVkaXRvclNwbGl0dGVyID0gcmVmKDEwMClcblxuY29uc3QgbGF5b3V0TW9kZU9wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiBbXG4gIHtcbiAgICB2YWx1ZTogJ25lc3RlZCcsXG4gICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmxheW91dE5lc3RlZCcpLFxuICAgIGljb246ICdtZGktY2FyZC1tdWx0aXBsZS1vdXRsaW5lJ1xuICB9LFxuICB7XG4gICAgdmFsdWU6ICdzdGFja2VkJyxcbiAgICBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLmludGVydmlld3MubGF5b3V0U3RhY2tlZCcpLFxuICAgIGljb246ICdtZGktc2l0ZW1hcC1vdXRsaW5lJ1xuICB9XG5dKVxuXG5jb25zdCBub3RhdGlvbk9wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiBbXG4gIHtcbiAgICB2YWx1ZTogJ3VtbCcsXG4gICAgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcubm90YXRpb25VbWwnKVxuICB9LFxuICB7XG4gICAgdmFsdWU6ICdoaXN0b3JpYycsXG4gICAgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcubm90YXRpb25IaXN0b3JpYycpXG4gIH1cbl0pXG5cbmNvbnN0IGludGVydmlldyA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldEludGVydmlldyhwcm9wcy5pbnRlcnZpZXdJZCkpXG5cbmNvbnN0IHByb2plY3RJZFJlZiA9IGNvbXB1dGVkKCgpID0+IHByb3BzLnByb2plY3RJZClcbmNvbnN0IGdlbmVyaWNHcmFwaHMgPSB1c2VTaGFyZWRHZW5lcmljR3JhcGhzKHByb2plY3RJZFJlZilcblxuLy8gSW5pdGlhbGl6ZSBuZXdNb21lbnQgLyBuZXdTU0MgbmFtaW5nIGluZGV4ZXMgcGVyIHByb2plY3QgKG1hdGNoaW5nIFByb2plY3RJbnRlcnZpZXdTZWxlY3Rpb24pXG53YXRjaChcbiAgKCkgPT4gcHJvcHMucHJvamVjdElkLFxuICAocGlkKSA9PiB7XG4gICAgaWYgKCFwaWQpIHJldHVyblxuICAgIGlzdG9yZS5yZXNldEluZGV4ZXMoXG4gICAgICBzdG9yZS5nZXRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeU5hbWVzQnlQcmVmaXgocGlkLCBpc3RvcmUuU1NDUHJlZml4KSxcbiAgICAgIHN0b3JlLmdldE1vbWVudHNCeVByb2plY3QocGlkKS5tYXAoKG1vbWVudCkgPT4gbW9tZW50Lm5hbWUpXG4gICAgKVxuICB9LFxuICB7IGltbWVkaWF0ZTogdHJ1ZSB9XG4pXG5cbi8vIEtlZXAgaGVhZGVyIGludGVydmlldyBjb250ZXh0IHN5bmNocm9uaXplZCB3aXRoIHRoZSBvcGVuIGludGVydmlld1xud2F0Y2goXG4gIGludGVydmlldyxcbiAgKGN1cnJlbnQpID0+IHtcbiAgICBpc3RvcmUuc2V0Q3VycmVudEludGVydmlldyhjdXJyZW50ID8/IG51bGwpXG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH1cbilcblxud2F0Y2goc2hvd1RyYW5zY3JpcHQsICh2aXNpYmxlKSA9PiB7XG4gIHRyYW5zY3JpcHRTcGxpdHRlci52YWx1ZSA9IHZpc2libGUgPyA3MiA6IDEwMFxufSlcblxuLy8gQXV0b21hdGljYWxseSByZXZlYWwgdGhlIGJvdHRvbSBzeW5jaHJvbmljIGVkaXRvciBwYW5lIHdoZW5ldmVyIGEgbW9kZWwgaXMgb3BlbmVkXG53YXRjaChcbiAgZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCxcbiAgKG1vZGVsSWQpID0+IHtcbiAgICBpZiAobW9kZWxJZCkge1xuICAgICAgaWYgKG1vZGVsRWRpdG9yU3BsaXR0ZXIudmFsdWUgPiA3NSkge1xuICAgICAgICBtb2RlbEVkaXRvclNwbGl0dGVyLnZhbHVlID0gNTJcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgbW9kZWxFZGl0b3JTcGxpdHRlci52YWx1ZSA9IDEwMFxuICAgIH1cbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG4vKipcbiAqIFJlbW92ZSB5ZWxsb3cgaGlnaGxpZ2h0IHN0eWxpbmcgZnJvbSBhbnkgaGlnaGxpZ2h0ZWQgU3BlY2lmaWMgU3luY2hyb25pY1xuICogQ2F0ZWdvcnkgaW5zaWRlIHRoZSBzeW5jaHJvbmljIG1vZGVsIGVkaXRvci5cbiAqL1xuZnVuY3Rpb24gY2xlYXJIaWdobGlnaHRlZFNzYyAoKTogdm9pZCB7XG4gIGNvbnN0IGhhZEhpZ2hsaWdodCA9IEJvb2xlYW4oaGlnaGxpZ2h0ZWRTc2NJZC52YWx1ZSlcbiAgY2xlYXJGb2N1c2VkU3luY2hyb25pY0NhdGVnb3J5KClcbiAgaWYgKGhhZEhpZ2hsaWdodCAmJiBoaWdobGlnaHRlZE1vbWVudElkLnZhbHVlKSB7XG4gICAgaXN0b3JlLnNldEhpZ2hsaWdodGVkTW9tZW50SWQoJycpXG4gIH1cbn1cblxuLyoqXG4gKiBQYW4gdGhlIFZ1ZVpvb21hYmxlIGNhbnZhcyBzbyB0aGUgaGlnaGxpZ2h0ZWQgbW9tZW50IGlzIGNlbnRlcmVkIGlmXG4gKiBjb21wbGV0ZWx5IG9mZi1zY3JlZW4sIG9yIHNoaWZ0ZWQgbWluaW1hbGx5IHRvIGJlIGZ1bGx5IHZpc2libGUgd2l0aCBwYWRkaW5nXG4gKiBpZiBwYXJ0aWFsbHkgY2xpcHBlZC4gTGVhdmVzIHBhbiB1bnRvdWNoZWQgaWYgYWxyZWFkeSBmdWxseSB2aXNpYmxlLlxuICovXG5hc3luYyBmdW5jdGlvbiBlbnN1cmVNb21lbnRWaXNpYmxlSW5DYW52YXMgKG1vbWVudElkOiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgYXdhaXQgbmV4dFRpY2soKVxuICBjb25zdCBzdXJmYWNlID0gem9vbVN1cmZhY2VSZWYudmFsdWVcbiAgaWYgKCFzdXJmYWNlKSByZXR1cm5cbiAgY29uc3QgdGFyZ2V0ID0gc3VyZmFjZS5xdWVyeVNlbGVjdG9yKFxuICAgIGBbZGF0YS1tb21lbnQ9XCIke21vbWVudElkfVwiXSA+IC5tb21lbnQtY2FyZC1jb2x1bW4gPiAubW9tZW50LWJveGBcbiAgKSA/PyBzdXJmYWNlLnF1ZXJ5U2VsZWN0b3IoYFtkYXRhLW1vbWVudD1cIiR7bW9tZW50SWR9XCJdYClcbiAgaWYgKCF0YXJnZXQpIHJldHVyblxuXG4gIGNvbnN0IHZpZXdSZWN0ID0gc3VyZmFjZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBjb25zdCBlbFJlY3QgPSB0YXJnZXQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgY29uc3QgcGFkID0gMjRcblxuICBjb25zdCBjb21wbGV0ZWx5T3V0c2lkZSA9XG4gICAgZWxSZWN0LnJpZ2h0IDw9IHZpZXdSZWN0LmxlZnQgfHxcbiAgICBlbFJlY3QubGVmdCA+PSB2aWV3UmVjdC5yaWdodCB8fFxuICAgIGVsUmVjdC5ib3R0b20gPD0gdmlld1JlY3QudG9wIHx8XG4gICAgZWxSZWN0LnRvcCA+PSB2aWV3UmVjdC5ib3R0b21cblxuICBjb25zdCBmdWxseUluc2lkZSA9XG4gICAgZWxSZWN0LmxlZnQgPj0gdmlld1JlY3QubGVmdCArIHBhZCAmJlxuICAgIGVsUmVjdC5yaWdodCA8PSB2aWV3UmVjdC5yaWdodCAtIHBhZCAmJlxuICAgIGVsUmVjdC50b3AgPj0gdmlld1JlY3QudG9wICsgcGFkICYmXG4gICAgZWxSZWN0LmJvdHRvbSA8PSB2aWV3UmVjdC5ib3R0b20gLSBwYWRcblxuICBpZiAoZnVsbHlJbnNpZGUpIHJldHVyblxuXG4gIGxldCBkeCA9IDBcbiAgbGV0IGR5ID0gMFxuXG4gIGlmIChjb21wbGV0ZWx5T3V0c2lkZSB8fCBlbFJlY3Qud2lkdGggPiB2aWV3UmVjdC53aWR0aCAtIDIgKiBwYWQpIHtcbiAgICBkeCA9ICh2aWV3UmVjdC5sZWZ0ICsgdmlld1JlY3Qud2lkdGggLyAyKSAtIChlbFJlY3QubGVmdCArIGVsUmVjdC53aWR0aCAvIDIpXG4gIH0gZWxzZSBpZiAoZWxSZWN0LmxlZnQgPCB2aWV3UmVjdC5sZWZ0ICsgcGFkKSB7XG4gICAgZHggPSAodmlld1JlY3QubGVmdCArIHBhZCkgLSBlbFJlY3QubGVmdFxuICB9IGVsc2UgaWYgKGVsUmVjdC5yaWdodCA+IHZpZXdSZWN0LnJpZ2h0IC0gcGFkKSB7XG4gICAgZHggPSAodmlld1JlY3QucmlnaHQgLSBwYWQpIC0gZWxSZWN0LnJpZ2h0XG4gIH1cblxuICBpZiAoY29tcGxldGVseU91dHNpZGUgfHwgZWxSZWN0LmhlaWdodCA+IHZpZXdSZWN0LmhlaWdodCAtIDIgKiBwYWQpIHtcbiAgICBkeSA9ICh2aWV3UmVjdC50b3AgKyB2aWV3UmVjdC5oZWlnaHQgLyAyKSAtIChlbFJlY3QudG9wICsgZWxSZWN0LmhlaWdodCAvIDIpXG4gIH0gZWxzZSBpZiAoZWxSZWN0LnRvcCA8IHZpZXdSZWN0LnRvcCArIHBhZCkge1xuICAgIGR5ID0gKHZpZXdSZWN0LnRvcCArIHBhZCkgLSBlbFJlY3QudG9wXG4gIH0gZWxzZSBpZiAoZWxSZWN0LmJvdHRvbSA+IHZpZXdSZWN0LmJvdHRvbSAtIHBhZCkge1xuICAgIGR5ID0gKHZpZXdSZWN0LmJvdHRvbSAtIHBhZCkgLSBlbFJlY3QuYm90dG9tXG4gIH1cblxuICBpZiAoTWF0aC5hYnMoZHgpID4gMSB8fCBNYXRoLmFicyhkeSkgPiAxKSB7XG4gICAgY2FudmFzUGFuLnZhbHVlID0ge1xuICAgICAgeDogTWF0aC5yb3VuZChjYW52YXNQYW4udmFsdWUueCArIGR4KSxcbiAgICAgIHk6IE1hdGgucm91bmQoY2FudmFzUGFuLnZhbHVlLnkgKyBkeSlcbiAgICB9XG4gIH1cbn1cblxud2F0Y2goaGlnaGxpZ2h0ZWRNb21lbnRJZCwgKG1vbWVudElkKSA9PiB7XG4gIGlmIChtb21lbnRJZCkge1xuICAgIHZvaWQgZW5zdXJlTW9tZW50VmlzaWJsZUluQ2FudmFzKG1vbWVudElkKVxuICB9XG59KVxuXG5hc3luYyBmdW5jdGlvbiBhcHBseVN5bmNocm9uaWNGb2N1cyAoXG4gIHBheWxvYWQ6IHtcbiAgICBzc2NJZDogc3RyaW5nXG4gICAgbW9kZWxJZDogc3RyaW5nXG4gICAgbW9tZW50SWQ6IHN0cmluZ1xuICB9LFxuICBvcHRpb25zOiB7IGhpZ2hsaWdodE1vbWVudEJveDogYm9vbGVhbiB9XG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKHBheWxvYWQubW9tZW50SWQpIHtcbiAgICBpZiAob3B0aW9ucy5oaWdobGlnaHRNb21lbnRCb3gpIHtcbiAgICAgIGlmIChoaWdobGlnaHRlZE1vbWVudElkLnZhbHVlICE9PSBwYXlsb2FkLm1vbWVudElkKSB7XG4gICAgICAgIGlzdG9yZS5zZXRIaWdobGlnaHRlZE1vbWVudElkKHBheWxvYWQubW9tZW50SWQpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2b2lkIGVuc3VyZU1vbWVudFZpc2libGVJbkNhbnZhcyhwYXlsb2FkLm1vbWVudElkKVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBpZiAoaGlnaGxpZ2h0ZWRNb21lbnRJZC52YWx1ZSkge1xuICAgICAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZCgnJylcbiAgICAgIH1cbiAgICAgIHZvaWQgZW5zdXJlTW9tZW50VmlzaWJsZUluQ2FudmFzKHBheWxvYWQubW9tZW50SWQpXG4gICAgfVxuICB9XG4gIGlmIChwYXlsb2FkLm1vZGVsSWQpIHtcbiAgICBpc3RvcmUuc2V0RWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZChwYXlsb2FkLm1vZGVsSWQpXG4gIH1cbiAgYXdhaXQgbmV4dFRpY2soKVxuICBoaWdobGlnaHRlZFNzY0lkLnZhbHVlID0gcGF5bG9hZC5zc2NJZFxuICBhd2FpdCBuZXh0VGljaygpXG4gIHN2Z0VkaXRvclJlZi52YWx1ZT8uZm9jdXNOb2RlKHBheWxvYWQuc3NjSWQpXG59XG5cbi8qKlxuICogRm9jdXMgYW5kIHN0cm9uZ2x5IGhpZ2hsaWdodCBhIFNwZWNpZmljIFN5bmNocm9uaWMgQ2F0ZWdvcnkgcmVmZXJlbmNlZCBieSBhXG4gKiB0cmFuc2NyaXB0IGRlc2NyaXB0ZW0gKG9yIHRvZ2dsZSBpdCBvZmYgaWYgYWxyZWFkeSBoaWdobGlnaHRlZCkuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIG9uRm9jdXNTeW5jaHJvbmljQ2F0ZWdvcnkgKHBheWxvYWQ6IHtcbiAgc3NjSWQ6IHN0cmluZ1xuICBtb2RlbElkOiBzdHJpbmdcbiAgbW9tZW50SWQ6IHN0cmluZ1xufSk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoaGlnaGxpZ2h0ZWRTc2NJZC52YWx1ZSA9PT0gcGF5bG9hZC5zc2NJZCkge1xuICAgIGNsZWFySGlnaGxpZ2h0ZWRTc2MoKVxuICAgIHJldHVyblxuICB9XG4gIGF3YWl0IGFwcGx5U3luY2hyb25pY0ZvY3VzKHBheWxvYWQsIHsgaGlnaGxpZ2h0TW9tZW50Qm94OiB0cnVlIH0pXG59XG5cbndhdGNoKGZvY3VzUmVxdWVzdCwgKHJlcSkgPT4ge1xuICBpZiAoIXJlcSkgcmV0dXJuXG4gIHZvaWQgYXBwbHlTeW5jaHJvbmljRm9jdXMocmVxLCB7IGhpZ2hsaWdodE1vbWVudEJveDogZmFsc2UgfSlcbn0pXG5cbndhdGNoKFxuICAoKSA9PiBwcm9wcy5pbnRlcnZpZXdJZCxcbiAgKCkgPT4ge1xuICAgIGNsZWFySGlnaGxpZ2h0ZWRTc2MoKVxuICB9XG4pXG5cbmZ1bmN0aW9uIHpvb21EaWFjaHJvbmljQnkgKGZhY3RvcjogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IG5leHQgPSBNYXRoLm1heCgwLjI1LCBNYXRoLm1pbig0LCBNYXRoLnJvdW5kKGNhbnZhc1pvb20udmFsdWUgKiBmYWN0b3IgKiAxMDApIC8gMTAwKSlcbiAgY2FudmFzWm9vbS52YWx1ZSA9IG5leHRcbn1cblxuZnVuY3Rpb24gZml0RGlhY2hyb25pY1RvVmlldyAoKTogdm9pZCB7XG4gIGNvbnN0IHN1cmZhY2UgPSB6b29tU3VyZmFjZVJlZi52YWx1ZVxuICBpZiAoIXN1cmZhY2UpIHJldHVyblxuICBjb25zdCBjb250ZW50ID0gc3VyZmFjZS5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PignLmFuYWx5c2lzLXJvb3Qtcm93JylcbiAgICA/PyBzdXJmYWNlLnF1ZXJ5U2VsZWN0b3I8SFRNTEVsZW1lbnQ+KCcud29ya3NwYWNlLWFuYWx5c2lzLXJvb3QnKVxuICBpZiAoIWNvbnRlbnQpIHJldHVyblxuXG4gIGNvbnN0IHZpZXdSZWN0ID0gc3VyZmFjZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBjb25zdCBlbFJlY3QgPSBjb250ZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gIGlmICh2aWV3UmVjdC53aWR0aCA8PSAwIHx8IHZpZXdSZWN0LmhlaWdodCA8PSAwIHx8IGVsUmVjdC53aWR0aCA8PSAwIHx8IGVsUmVjdC5oZWlnaHQgPD0gMCkgcmV0dXJuXG5cbiAgY29uc3QgY3VycmVudFpvb20gPSBjYW52YXNab29tLnZhbHVlIHx8IDFcbiAgY29uc3QgdW5zY2FsZWRXID0gZWxSZWN0LndpZHRoIC8gY3VycmVudFpvb21cbiAgY29uc3QgdW5zY2FsZWRIID0gZWxSZWN0LmhlaWdodCAvIGN1cnJlbnRab29tXG4gIGNvbnN0IHBhZCA9IDI4XG4gIGNvbnN0IGZpdFpvb20gPSBNYXRoLm1pbihcbiAgICAodmlld1JlY3Qud2lkdGggLSBwYWQgKiAyKSAvIHVuc2NhbGVkVyxcbiAgICAodmlld1JlY3QuaGVpZ2h0IC0gcGFkICogMikgLyB1bnNjYWxlZEgsXG4gICAgMS4yNVxuICApXG4gIGNvbnN0IG5leHRab29tID0gTWF0aC5tYXgoMC4yNSwgTWF0aC5taW4oNCwgTWF0aC5yb3VuZChmaXRab29tICogMTAwKSAvIDEwMCkpXG4gIGNhbnZhc1pvb20udmFsdWUgPSBuZXh0Wm9vbVxuXG4gIHZvaWQgbmV4dFRpY2soKCkgPT4ge1xuICAgIGNvbnN0IHVwZGF0ZWRWaWV3ID0gc3VyZmFjZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICAgIGNvbnN0IHVwZGF0ZWRFbCA9IGNvbnRlbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICBjb25zdCBkeCA9ICh1cGRhdGVkVmlldy5sZWZ0ICsgdXBkYXRlZFZpZXcud2lkdGggLyAyKSAtICh1cGRhdGVkRWwubGVmdCArIHVwZGF0ZWRFbC53aWR0aCAvIDIpXG4gICAgY29uc3QgZHkgPSAodXBkYXRlZFZpZXcudG9wICsgdXBkYXRlZFZpZXcuaGVpZ2h0IC8gMikgLSAodXBkYXRlZEVsLnRvcCArIHVwZGF0ZWRFbC5oZWlnaHQgLyAyKVxuICAgIGNhbnZhc1Bhbi52YWx1ZSA9IHtcbiAgICAgIHg6IE1hdGgucm91bmQoY2FudmFzUGFuLnZhbHVlLnggKyBkeCksXG4gICAgICB5OiBNYXRoLnJvdW5kKGNhbnZhc1Bhbi52YWx1ZS55ICsgZHkpXG4gICAgfVxuICB9KVxufVxuXG5mdW5jdGlvbiByZXNldERpYWNocm9uaWNab29tICgpOiB2b2lkIHtcbiAgY2FudmFzWm9vbS52YWx1ZSA9IDFcbiAgY2FudmFzUGFuLnZhbHVlID0geyB4OiAwLCB5OiAwIH1cbn1cblxuZnVuY3Rpb24gY3JlYXRlTW9tZW50ICgpOiB2b2lkIHtcbiAgaWYgKCFpbnRlcnZpZXcudmFsdWU/LmFuYWx5c2lzKSByZXR1cm5cbiAgY29uc3QgYW5hbHlzaXMgPSBzdG9yZS5nZXRBbmFseXNpcyhpbnRlcnZpZXcudmFsdWUuYW5hbHlzaXMuaWQpXG4gIGlmICghYW5hbHlzaXMpIHJldHVyblxuICBjb25zdCBtb21lbnRzID0gYW5hbHlzaXMucm9vdE1vbWVudC5jaGlsZHJlblxuICBpZiAobW9tZW50cy5sZW5ndGgpIHtcbiAgICBjb25zdCBsYXN0TW9tZW50ID0gbW9tZW50c1ttb21lbnRzLmxlbmd0aCAtIDFdXG4gICAgaWYgKGxhc3RNb21lbnQpIHtcbiAgICAgIHN0b3JlLmFkZE1vbWVudChpc3RvcmUubmV3TW9tZW50SWQoKSwgbGFzdE1vbWVudC5pZCwgJ2FmdGVyJylcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBzdG9yZS5hZGRNb21lbnQoaXN0b3JlLm5ld01vbWVudElkKCksIGFuYWx5c2lzLnJvb3RNb21lbnQuaWQsIGBpbjoke2FuYWx5c2lzLnJvb3RNb21lbnQuaWR9YClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvbktleWRvd25VbmRvUmVkbyAoZXZlbnQ6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbFxuICBpZiAoXG4gICAgdGFyZ2V0ICYmXG4gICAgKHRhcmdldC50YWdOYW1lID09PSAnSU5QVVQnIHx8XG4gICAgICB0YXJnZXQudGFnTmFtZSA9PT0gJ1RFWFRBUkVBJyB8fFxuICAgICAgdGFyZ2V0LmlzQ29udGVudEVkaXRhYmxlKVxuICApIHtcbiAgICByZXR1cm5cbiAgfVxuICBjb25zdCBtb2QgPSBldmVudC5tZXRhS2V5IHx8IGV2ZW50LmN0cmxLZXlcbiAgaWYgKCFtb2QpIHJldHVyblxuICBjb25zdCBrZXkgPSBldmVudC5rZXkudG9Mb3dlckNhc2UoKVxuICBpZiAoa2V5ID09PSAneicgJiYgIWV2ZW50LnNoaWZ0S2V5KSB7XG4gICAgaWYgKGhpc3RvcnkuY2FuVW5kbykge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgaGlzdG9yeS51bmRvKClcbiAgICB9XG4gIH0gZWxzZSBpZiAoKGtleSA9PT0gJ3onICYmIGV2ZW50LnNoaWZ0S2V5KSB8fCAoa2V5ID09PSAneScgJiYgIWV2ZW50Lm1ldGFLZXkpKSB7XG4gICAgaWYgKGhpc3RvcnkuY2FuUmVkbykge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgaGlzdG9yeS5yZWRvKClcbiAgICB9XG4gIH1cbn1cblxub25Nb3VudGVkKCgpID0+IHtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbktleWRvd25VbmRvUmVkbylcbn0pXG5cbm9uVW5tb3VudGVkKCgpID0+IHtcbiAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbktleWRvd25VbmRvUmVkbylcbiAgaXN0b3JlLnNldEN1cnJlbnRJbnRlcnZpZXcobnVsbClcbiAgaXN0b3JlLnNldEVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQoJycpXG59KVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uaW50ZXJ2aWV3LXdvcmtzcGFjZS1yb290IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZhZmFmYTtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDUwcHgpO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuXG4uaW50ZXJ2aWV3LW91dGVyLXNwbGl0dGVyIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbn1cblxuLnZpZXctaGVhZGVyLWJhciB7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGNkY2RjO1xuICBtaW4taGVpZ2h0OiA0MnB4O1xufVxuXG4udmlldy10b29sYmFyIHtcbiAgYmFja2dyb3VuZDogI2Y1ZjdmYTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIG1pbi1oZWlnaHQ6IDQwcHg7XG59XG5cbi5tb21lbnQtd2lkdGgtY29udHJvbCB7XG4gIG1pbi13aWR0aDogMjEwcHg7XG59XG5cbi5tb21lbnQtd2lkdGgtc2xpZGVyIHtcbiAgd2lkdGg6IDExMHB4O1xufVxuXG4ud29ya3NwYWNlLWJvZHkge1xuICBiYWNrZ3JvdW5kOiAjZmFmYWZhO1xufVxuXG4uem9vbS1jYW52YXMtc3VyZmFjZSB7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cblxuLnBhbmUtbWluaS1oZWFkZXIge1xuICBoZWlnaHQ6IDI4cHg7XG4gIG1pbi1oZWlnaHQ6IDI4cHg7XG4gIGJhY2tncm91bmQ6ICNmNWY3ZmE7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTJlOGYwO1xuICBmb250LXNpemU6IDExLjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMzMzQxNTU7XG59XG5cbi5zeW5jaHJvbmljLWVkaXRvci13cmFwcGVyIHtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuLm1pbi13LTAge1xuICBtaW4td2lkdGg6IDA7XG59XG5cbi5vdmVyZmxvdy14LWF1dG8ge1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuXG4uZGlhY2hyb25pYy1mbG9hdGluZy1jb250cm9scyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAxMHB4O1xuICBsZWZ0OiAxMHB4O1xuICB6LWluZGV4OiAyMDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAycHg7XG4gIHBhZGRpbmc6IDZweCA0cHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45NCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMTUsIDIzLCA0MiwgMC4wOCk7XG59XG5cbjpkZWVwKC5jb250cm9sbF9fYnV0dG9ucykge1xuICBkaXNwbGF5OiBub25lICFpbXBvcnRhbnQ7XG59XG5cbjpkZWVwKC5kaWFjaHJvbmljLXNzYy1oaWdobGlnaHRlZCkge1xuICBvdXRsaW5lOiA1cHggc29saWQgI2ZhY2MxNSAhaW1wb3J0YW50O1xuICBvdXRsaW5lLW9mZnNldDogMnB4O1xuICBib3gtc2hhZG93OiAwIDAgMCA4cHggcmdiYSgyNTAsIDIwNCwgMjEsIDAuNDUpICFpbXBvcnRhbnQ7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgei1pbmRleDogMTI7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxxLXBhZ2UgY2xhc3M9XCJmaXRcIj5cbiAgICA8RGlhY2hyb25pY1ZpZXdMYXlvdXRcbiAgICAgIHYtaWY9XCJwcm9qZWN0XCJcbiAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgIDpjdXJyZW50LWludGVydmlldy1pZD1cImludGVydmlld0lkXCJcbiAgICA+XG4gICAgICA8SW50ZXJ2aWV3V29ya3NwYWNlVmlld1xuICAgICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgICAgIDppbnRlcnZpZXctaWQ9XCJpbnRlcnZpZXdJZFwiXG4gICAgICAvPlxuICAgIDwvRGlhY2hyb25pY1ZpZXdMYXlvdXQ+XG4gIDwvcS1wYWdlPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IERpYWNocm9uaWNWaWV3TGF5b3V0IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9EaWFjaHJvbmljVmlld0xheW91dC52dWUnXG5pbXBvcnQgSW50ZXJ2aWV3V29ya3NwYWNlVmlldyBmcm9tICdjb21wb25lbnRzL2RpYWNocm9uaWMvSW50ZXJ2aWV3V29ya3NwYWNlVmlldy52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnSW50ZXJ2aWV3V29ya3NwYWNlUGFnZSdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIM68UE1UIHByb2plY3QgaWRlbnRpZmllciBmcm9tIHJvdXRlIHBhcmFtcy4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbiAgLyoqIFNlbGVjdGVkIGludGVydmlldyBpZGVudGlmaWVyIGZyb20gcm91dGUgcGFyYW1zLiAqL1xuICBpbnRlcnZpZXdJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IHJvdXRlciA9IHVzZVJvdXRlcigpXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5jb25zdCBwcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuYWN0aXZhdGVQcm9qZWN0KHByb3BzLnByb2plY3RJZCkpXG5jb25zdCBhY3RpdmVJbnRlcnZpZXcgPSBjb21wdXRlZCgoKSA9PlxuICBwcm9wcy5pbnRlcnZpZXdJZCA/IHN0b3JlLmdldEludGVydmlldyhwcm9wcy5pbnRlcnZpZXdJZCkgOiBudWxsXG4pXG5cbi8vIFJlZGlyZWN0IHNtb290aGx5IHRvIHRoZSBmaXJzdCByZW1haW5pbmcgaW50ZXJ2aWV3IHdoZW4gdGhlIGN1cnJlbnQgb25lIGlzXG4vLyByZW1vdmVkIChmb3IgaW5zdGFuY2UgcmlnaHQgYWZ0ZXIgY2xpY2tpbmcgVW5kbyBvbiBpbnRlcnZpZXcgY3JlYXRpb24pLlxud2F0Y2goYWN0aXZlSW50ZXJ2aWV3LCAodmFsKSA9PiB7XG4gIGlmICghdmFsICYmIHByb2plY3QudmFsdWUpIHtcbiAgICBjb25zdCByZW1haW5pbmcgPSBzdG9yZS5nZXRJbnRlcnZpZXdzQnlQcm9qZWN0KHByb3BzLnByb2plY3RJZClcbiAgICBpZiAocmVtYWluaW5nLmxlbmd0aCA+IDAgJiYgcmVtYWluaW5nWzBdKSB7XG4gICAgICB2b2lkIHJvdXRlci5yZXBsYWNlKHtcbiAgICAgICAgbmFtZTogJ2ludGVydmlldy1kZXRhaWwnLFxuICAgICAgICBwYXJhbXM6IHsgcHJvamVjdElkOiBwcm9wcy5wcm9qZWN0SWQsIGludGVydmlld0lkOiByZW1haW5pbmdbMF0uaWQgfVxuICAgICAgfSlcbiAgICB9IGVsc2Uge1xuICAgICAgdm9pZCByb3V0ZXIucmVwbGFjZSh7IG5hbWU6ICdpbnRlcnZpZXdzJywgcGFyYW1zOiB7IHByb2plY3RJZDogcHJvcHMucHJvamVjdElkIH0gfSlcbiAgICB9XG4gIH1cbn0pXG48L3NjcmlwdD5cbiJdLCJuYW1lcyI6WyJfaG9pc3RlZF8xIiwiX2hvaXN0ZWRfMiIsIl9ob2lzdGVkXzMiLCJfaG9pc3RlZF81IiwiX2hvaXN0ZWRfNyIsIl9ob2lzdGVkXzgiLCJfaG9pc3RlZF8xMCIsIl9ob2lzdGVkXzExIiwiX2hvaXN0ZWRfMTIiLCJfaG9pc3RlZF8xMyIsIl9jcmVhdGVCbG9jayIsIl9UZWxlcG9ydCIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfd2l0aE1vZGlmaWVycyIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfbm9ybWFsaXplU3R5bGUiLCJfY3JlYXRlVk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIiwiX29wZW5CbG9jayIsIl9ob2lzdGVkXzQiLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl93aXRoQ3R4IiwiX2NyZWF0ZVRleHRWTm9kZSIsIl9ob2lzdGVkXzYiLCJfaG9pc3RlZF85IiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSIsIl93aXRoS2V5cyIsIl9ub3JtYWxpemVDbGFzcyIsIl9yZW5kZXJTbG90IiwiX3Jlc29sdmVEeW5hbWljQ29tcG9uZW50IiwiX2NyZWF0ZVNsb3RzIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBdUJPLFNBQVMsd0JBQ2QsV0FDQSxlQUNBLGVBQ0E7QUFDQSxRQUFNLFFBQVEsZ0JBQUE7QUFDZCxRQUFNLFNBQVMsa0JBQUE7QUFDZixRQUFNLFVBQVUsV0FBQTtBQU9oQixXQUFTLFVBQVUsT0FBZSxNQUF3QjtBQUN4RCxZQUFRLGlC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
