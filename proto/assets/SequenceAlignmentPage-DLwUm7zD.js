import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { a4 as defineComponent, r as ref, e as computed, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, af as createVNode, au as createBaseVNode, a9 as createCommentVNode, ak as toDisplayString, aA as normalizeStyle, ag as Fragment, ah as renderList, ay as normalizeClass, $ as QIcon, u as useProjectStore, c as useHistory, bK as toRef, bL as reactive, k as onMounted, bM as onUnmounted, az as resolveComponent, a6 as createBlock, ai as withDirectives, bN as vModelSelect, W as QBtn, aj as createTextVNode, bz as QCheckbox, a8 as withCtx } from "./index-Df3EhI8O.js";
import { a as useDiachronicHighlight, D as DiachronicViewLayout } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { Q as QBtnToggle } from "./QBtnToggle-Ckoa0nwg.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { D as DiachronicMomentBanner, S as SynchronicSvgMiniPreview, u as useDiachronicMutations } from "./DiachronicMomentBanner-C7kEt2zs.js";
import { g as getGdcDescendantIds, a as getGdcAncestorChain, t as truncateText, u as useDiachronicProjectData, b as buildPivotOptionGroups } from "./useDiachronicProjectData-B2T3KYVg.js";
import { a as buildGraphFromSpecificModel } from "./adapters-CPycJn6F.js";
import { I as InterviewFilterBar } from "./InterviewFilterBar-DrWTkpJE.js";
import "./QSplitter-C2sblO9z.js";
import "./TouchPan-6JnZjKe9.js";
import "./position-engine-BQ4QwRW5.js";
import "./util-Ce-O5Z6W.js";
import "./useSharedGenericGraphs-QJcwFXqg.js";
import "./DetachedModelsRepresentation-DLeBNxTc.js";
import "./QTooltip-CuvOWdCF.js";
import "./DropZone-DuenLU6H.js";
import "./ElementMenu-DO9y4S2G.js";
import "./QMenu-BwrWUEip.js";
import "./QList-Dwk8zVYo.js";
import "./ClosePopup-f3a33tc3.js";
import "./QPopupEdit-B2BENMlt.js";
import "./CustomExpansionItem-D2q9PgR2.js";
import "./QBadge-DEJ71Q7a.js";
import "./QForm-DbDao9mR.js";
import "./useSynchronicMutations-CnEETnbP.js";
import "./QBtnGroup-DcHLDA4o.js";
import "./edgeGeometry-KVg5GaZ2.js";
import "./QItemLabel-CyzrZWeI.js";
import "./QChip-CgljVNog.js";
const NO_PIVOT_ID = "NONE";
function momentMatchesPivot(moment, pivotId, gdcMap) {
  if (!moment || !moment.gdc || pivotId === NO_PIVOT_ID) return false;
  const targetIds = getGdcDescendantIds(pivotId, gdcMap);
  return targetIds.includes(moment.gdc.id);
}
function countTotalManualGaps(manualGaps) {
  let sum = 0;
  for (const mapForInt of Object.values(manualGaps)) {
    for (const arr of Object.values(mapForInt)) {
      sum += arr.length;
    }
  }
  return sum;
}
function buildRulerColumnHierarchy(momentsAtCol, gdcRoots, gdcMap, isPivotCol = false, pivotId = NO_PIVOT_ID) {
  const directCounts = {};
  for (const m of momentsAtCol) {
    if (m.gdc) {
      directCounts[m.gdc.id] = (directCounts[m.gdc.id] || 0) + 1;
    }
  }
  const presentIds = Object.keys(directCounts);
  if (!presentIds.length) return [];
  const pivotDescendantIds = isPivotCol && pivotId !== NO_PIVOT_ID ? getGdcDescendantIds(pivotId, gdcMap) : [];
  const includedSet = /* @__PURE__ */ new Set();
  for (const id of presentIds) {
    for (const anc of getGdcAncestorChain(id, gdcMap)) {
      includedSet.add(anc.id);
    }
  }
  function buildInduced(node) {
    if (!includedSet.has(node.id)) return null;
    const activeChildren = node.children.map(buildInduced).filter((ch) => ch !== null);
    return {
      gdcId: node.id,
      name: node.name,
      fullName: node.fullName,
      directCount: directCounts[node.id] || 0,
      children: activeChildren
    };
  }
  let roots = gdcRoots.map(buildInduced).filter((r) => r !== null);
  roots = roots.map((r) => {
    const isRootExactPivot = isPivotCol && r.gdcId === pivotId;
    const firstChild = r.children[0];
    if (!isRootExactPivot && r.directCount === 0 && r.children.length === 1 && firstChild && firstChild.children.length > 0) {
      return firstChild;
    }
    return r;
  });
  const rows = [];
  function flattenTree(node, depth, isLast) {
    const connector = depth > 0 ? isLast ? "└─" : "├─" : "";
    const isExactPivot = isPivotCol && pivotId !== NO_PIVOT_ID && node.gdcId === pivotId;
    const isPivotDescendant = isPivotCol && pivotId !== NO_PIVOT_ID && !isExactPivot && pivotDescendantIds.includes(node.gdcId);
    rows.push({
      key: `${node.gdcId}_d${depth}`,
      gdcId: node.gdcId,
      name: node.name,
      fullName: node.fullName,
      depth,
      connector,
      directCount: node.directCount,
      isExactPivot,
      isPivotDescendant
    });
    node.children.forEach((ch, idx) => {
      flattenTree(ch, depth + 1, idx === node.children.length - 1);
    });
  }
  roots.forEach((r, idx) => flattenTree(r, 0, idx === roots.length - 1));
  return rows;
}
function computeSequenceAlignment(activeInterviews, pivotId, manualGapsByInterview, gdcRoots, gdcMap) {
  if (!activeInterviews.length) {
    return { columns: [], tracks: [] };
  }
  const trackInfos = activeInterviews.map((track, originalOrder) => {
    const intGaps = manualGapsByInterview[track.interview.id] || {};
    const expandedItems = [];
    let manualGapsCount = 0;
    for (const m of track.sequenceMoments) {
      const beforeArr = intGaps[m.id] || [];
      for (const gapId of beforeArr) {
        expandedItems.push({
          itemType: "manual-gap",
          gapId,
          insertAnchorKey: m.id
        });
        manualGapsCount++;
      }
      expandedItems.push({
        itemType: "moment",
        moment: m,
        insertBeforeKey: m.id
      });
    }
    const endArr = intGaps["END"] || [];
    for (const gapId of endArr) {
      expandedItems.push({
        itemType: "manual-gap",
        gapId,
        insertAnchorKey: "END"
      });
      manualGapsCount++;
    }
    let pivotIdx = 0;
    let hasPivot = true;
    if (pivotId !== NO_PIVOT_ID) {
      const found = expandedItems.findIndex(
        (it) => it.itemType === "moment" && momentMatchesPivot(it.moment, pivotId, gdcMap)
      );
      hasPivot = found !== -1;
      pivotIdx = hasPivot ? found : 0;
    }
    return {
      ...track,
      originalOrder,
      expandedItems,
      manualGapsCount,
      hasPivot,
      pivotIdx
    };
  });
  if (pivotId !== NO_PIVOT_ID) {
    trackInfos.sort((a, b) => {
      if (a.hasPivot === b.hasPivot) return a.originalOrder - b.originalOrder;
      return a.hasPivot ? -1 : 1;
    });
  }
  const minRel = Math.min(0, ...trackInfos.map((t) => -t.pivotIdx));
  const maxRel = Math.max(
    0,
    ...trackInfos.map((t) => Math.max(0, t.expandedItems.length - 1 - t.pivotIdx))
  );
  const relIndices = [];
  for (let r = minRel; r <= maxRel; r++) {
    relIndices.push(r);
  }
  const tracksWithSlots = trackInfos.map((t) => {
    const firstMomentId = t.sequenceMoments[0]?.id || "END";
    const slots = relIndices.map((relIdx, colPos) => {
      const seqIdx = relIdx + t.pivotIdx;
      const item = seqIdx >= 0 && seqIdx < t.expandedItems.length ? t.expandedItems[seqIdx] ?? null : null;
      const nextItem = seqIdx + 1 >= 0 && seqIdx + 1 < t.expandedItems.length ? t.expandedItems[seqIdx + 1] ?? null : null;
      let canInsertBefore = null;
      if (colPos === 0 && seqIdx === 0) {
        canInsertBefore = item?.itemType === "moment" ? item.moment.id : item?.insertAnchorKey || firstMomentId;
      }
      let canInsertAfter = null;
      if (seqIdx === -1) {
        const firstIt = t.expandedItems[0];
        canInsertAfter = firstIt?.itemType === "moment" ? firstIt.moment.id : firstIt?.insertAnchorKey || firstMomentId;
      } else if (seqIdx >= 0 && seqIdx < t.expandedItems.length) {
        if (nextItem) {
          canInsertAfter = nextItem.itemType === "moment" ? nextItem.moment.id : nextItem.insertAnchorKey;
        } else {
          canInsertAfter = "END";
        }
      }
      if (!item) {
        return {
          key: `${t.interview.id}_rel_${relIdx}`,
          relIndex: relIdx,
          slotType: "passive-empty",
          moment: null,
          isPivotMatch: false,
          canInsertBefore,
          canInsertAfter
        };
      }
      if (item.itemType === "manual-gap") {
        return {
          key: `${t.interview.id}_gap_${item.gapId}`,
          relIndex: relIdx,
          slotType: "manual-gap",
          gapId: item.gapId,
          insertAnchorKey: item.insertAnchorKey,
          moment: null,
          isPivotMatch: false,
          canInsertBefore,
          canInsertAfter
        };
      }
      return {
        key: `${t.interview.id}_mom_${item.moment.id}`,
        relIndex: relIdx,
        slotType: "moment",
        moment: item.moment,
        isPivotMatch: pivotId !== NO_PIVOT_ID && relIdx === 0 && momentMatchesPivot(item.moment, pivotId, gdcMap),
        canInsertBefore,
        canInsertAfter
      };
    });
    return {
      interview: t.interview,
      macroMoment: t.macroMoment,
      sequenceMoments: t.sequenceMoments,
      allMomentsFlat: t.allMomentsFlat,
      originalOrder: t.originalOrder,
      manualGapsCount: t.manualGapsCount,
      hasPivot: t.hasPivot,
      pivotIdx: t.pivotIdx,
      slots
    };
  });
  const columns = relIndices.map((relIdx) => {
    const momentsAtCol = tracksWithSlots.map((t) => t.slots.find((s) => s.relIndex === relIdx)?.moment ?? null).filter((m) => m !== null);
    const isPivotCol = pivotId !== NO_PIVOT_ID && relIdx === 0;
    const hierarchyRows = buildRulerColumnHierarchy(
      momentsAtCol,
      gdcRoots,
      gdcMap,
      isPivotCol,
      pivotId
    );
    const uncategorizedCount = momentsAtCol.filter((m) => !m.gdc).length;
    return {
      relIndex: relIdx,
      isPivot: isPivotCol,
      momentsCount: momentsAtCol.length,
      hierarchyRows,
      uncategorizedCount
    };
  });
  return {
    columns,
    tracks: tracksWithSlots
  };
}
const GDC_MIME_TYPE = "upmt/genericdiachroniccategory";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "AlignmentMomentCard"
  },
  __name: "AlignmentMomentCard",
  props: {
    moment: {},
    gdcMeta: {},
    gdcRoots: {},
    gdcMap: {},
    isPivotMatch: { type: Boolean },
    colorMode: {},
    showDescriptems: { type: Boolean },
    showSynchronic: { type: Boolean },
    syncGraphData: {},
    syncGraphsByMoment: {},
    synchronicNotation: {},
    highlightedGdcId: {}
  },
  emits: ["toggleSynchronic", "dropGdc", "removeGdc", "selectGdc", "createRootGdc"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const dragDepth = ref(0);
    const isGdcDropTarget = ref(false);
    function isGdcDragEvent(event) {
      const types = event.dataTransfer?.types;
      if (!types) return false;
      return Array.from(types).includes(GDC_MIME_TYPE);
    }
    function onDragEnter(event) {
      if (!isGdcDragEvent(event)) return;
      event.preventDefault();
      dragDepth.value += 1;
      isGdcDropTarget.value = true;
    }
    function onDragOver(event) {
      if (!isGdcDragEvent(event)) return;
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "copy";
      }
      isGdcDropTarget.value = true;
    }
    function onDragLeave(event) {
      if (!isGdcDropTarget.value) return;
      if (!isGdcDragEvent(event)) return;
      dragDepth.value = Math.max(0, dragDepth.value - 1);
      if (dragDepth.value === 0) {
        isGdcDropTarget.value = false;
      }
    }
    function onDrop(event) {
      dragDepth.value = 0;
      isGdcDropTarget.value = false;
      const categoryId = event.dataTransfer?.getData(GDC_MIME_TYPE);
      if (!categoryId) return;
      event.preventDefault();
      emit("dropGdc", props.moment, categoryId);
    }
    const visibleDescriptems = computed(
      () => props.showSynchronic ? props.moment.descriptems : props.moment.descriptems.slice(0, 1)
    );
    const isMomentHighlighted = computed(
      () => Boolean(props.highlightedGdcId && props.moment.gdc?.id === props.highlightedGdcId)
    );
    const boxBackground = computed(() => {
      if (props.moment.isTransitional) return "#bbbbbb";
      if (props.colorMode === "moment") {
        return props.moment.color || "#ffffff";
      }
      if (props.moment.gdc) {
        return props.gdcMeta.momentBg || "#ffffff";
      }
      return props.moment.color || "#ffffff";
    });
    const __returned__ = { GDC_MIME_TYPE, props, emit, dragDepth, isGdcDropTarget, isGdcDragEvent, onDragEnter, onDragOver, onDragLeave, onDrop, visibleDescriptems, isMomentHighlighted, boxBackground, get truncateText() {
      return truncateText;
    }, SynchronicSvgMiniPreview, DiachronicMomentBanner };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = { class: "upmt-moment-header" };
const _hoisted_2$1 = ["title"];
const _hoisted_3$1 = ["title"];
const _hoisted_4$1 = {
  key: 0,
  class: "upmt-moment-descriptems"
};
const _hoisted_5$1 = ["title"];
const _hoisted_6$1 = {
  key: 1,
  class: "moment-svg-mini-slot"
};
const _hoisted_7$1 = {
  key: 2,
  class: "nested-children-row"
};
const _hoisted_8$1 = { class: "nested-child-title" };
const _hoisted_9$1 = {
  key: 0,
  class: "nested-child-verbatim"
};
const _hoisted_10$1 = {
  key: 1,
  class: "moment-svg-mini-slot"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["moment-card-wrapper", { "is-gdc-drop-target": $setup.isGdcDropTarget }]),
    onDragenter: $setup.onDragEnter,
    onDragover: $setup.onDragOver,
    onDragleave: $setup.onDragLeave,
    onDrop: $setup.onDrop
  }, [
    createVNode($setup["DiachronicMomentBanner"], {
      gdc: $props.moment.gdc,
      "gdc-meta": $props.gdcMeta,
      "gdc-roots": $props.gdcRoots,
      "gdc-map": $props.gdcMap,
      "is-pivot-match": $props.isPivotMatch,
      onRemove: _cache[0] || (_cache[0] = ($event) => $setup.emit("removeGdc", $props.moment)),
      onSelectGdc: _cache[1] || (_cache[1] = ($event) => $setup.emit("selectGdc", $props.moment, $event)),
      onCreateRootGdc: _cache[2] || (_cache[2] = ($event) => $setup.emit("createRootGdc", $props.moment))
    }, null, 8, ["gdc", "gdc-meta", "gdc-roots", "gdc-map", "is-pivot-match"]),
    createBaseVNode("div", {
      class: normalizeClass(["upmt-moment", {
        transitional: $props.moment.isTransitional,
        "is-pivot-match": $props.isPivotMatch,
        "is-gdc-highlighted": $setup.isMomentHighlighted
      }]),
      style: normalizeStyle({ backgroundColor: $setup.boxBackground })
    }, [
      createBaseVNode("div", _hoisted_1$1, [
        _cache[3] || (_cache[3] = createBaseVNode("span", null, "−", -1)),
        _cache[4] || (_cache[4] = createBaseVNode("span", { class: "upmt-box-icon d-outline" }, "D", -1)),
        createBaseVNode("span", {
          class: "moment-title-text",
          title: $props.moment.name
        }, toDisplayString($props.moment.name), 9, _hoisted_2$1),
        $props.moment.gdc ? (openBlock(), createElementBlock("span", {
          key: 0,
          class: "upmt-box-icon d-filled",
          style: normalizeStyle({ backgroundColor: $props.gdcMeta.badgeBg }),
          title: $props.moment.gdc.fullName
        }, " D ", 12, _hoisted_3$1)) : createCommentVNode("", true)
      ]),
      $props.showDescriptems && $props.moment.descriptems.length ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.visibleDescriptems, (d) => {
          return openBlock(), createElementBlock("div", {
            key: d.id,
            class: "descriptem-line",
            title: d.text
          }, [
            createVNode(QIcon, {
              name: "mdi-format-quote-open",
              size: "12px",
              color: "grey-9"
            }),
            createBaseVNode("span", null, toDisplayString($setup.truncateText(d.text, $props.showSynchronic ? 68 : 48)), 1)
          ], 8, _hoisted_5$1);
        }), 128))
      ])) : createCommentVNode("", true),
      $props.showSynchronic && $props.syncGraphData && $props.syncGraphData.nodes.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_6$1, [
        createVNode($setup["SynchronicSvgMiniPreview"], {
          data: $props.syncGraphData,
          notation: $props.synchronicNotation ?? "uml",
          "max-height": 96,
          framed: ""
        }, null, 8, ["data", "notation"])
      ])) : createCommentVNode("", true),
      $props.moment.children.length ? (openBlock(), createElementBlock("div", _hoisted_7$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($props.moment.children, (sub) => {
          return openBlock(), createElementBlock("div", {
            key: sub.id,
            class: normalizeClass(["nested-child-moment", { "is-gdc-highlighted": Boolean($props.highlightedGdcId && sub.gdc?.id === $props.highlightedGdcId) }])
          }, [
            createBaseVNode("div", _hoisted_8$1, [
              _cache[5] || (_cache[5] = createBaseVNode("span", { class: "upmt-box-icon d-outline mini-d" }, "D", -1)),
              createBaseVNode("span", null, toDisplayString(sub.name), 1)
            ]),
            $props.showDescriptems && sub.descriptems.length ? (openBlock(), createElementBlock("div", _hoisted_9$1, " ❝ " + toDisplayString($setup.truncateText(sub.descriptems[0]?.text || "", 55)), 1)) : createCommentVNode("", true),
            $props.showSynchronic && $props.syncGraphsByMoment?.[sub.id]?.nodes.length ? (openBlock(), createElementBlock("div", _hoisted_10$1, [
              createVNode($setup["SynchronicSvgMiniPreview"], {
                data: $props.syncGraphsByMoment[sub.id],
                notation: $props.synchronicNotation ?? "uml",
                "max-height": 64,
                framed: ""
              }, null, 8, ["data", "notation"])
            ])) : createCommentVNode("", true)
          ], 2);
        }), 128))
      ])) : createCommentVNode("", true)
    ], 6)
  ], 34);
}
const AlignmentMomentCard = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-c860d115"], ["__file", "AlignmentMomentCard.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SequenceAlignmentView"
  },
  __name: "SequenceAlignmentView",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const $q = useQuasar();
    const store = useProjectStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const { highlightedGdcId, clearHighlightedGdc } = useDiachronicHighlight();
    const {
      assignGdcToMoment,
      removeGdcFromMoment,
      replaceMomentGdc,
      createAndAssignRootGdc
    } = useDiachronicMutations();
    const {
      gdcMap,
      gdcRoots,
      getGdcMeta,
      parsedInterviews,
      activeInterviewIds,
      activeParsedInterviews,
      toggleInterviewFilter,
      resetInterviewFilters
    } = useDiachronicProjectData(toRef(props, "projectId"));
    const alignmentPivotId = ref(NO_PIVOT_ID);
    const colorMode = ref("gdc");
    const showDescriptemsInBoxes = ref(true);
    const showSynchronicInBoxes = ref(true);
    const synchronicNotation = ref("uml");
    const syncGraphsByMomentId = computed(() => {
      const genericGraphs = store.getGenericSynchronicGraphs(props.projectId);
      const allSscs = store.getSpecificSynchronicCategoriesByProject(props.projectId);
      const categoriesById = Object.fromEntries(allSscs.map((c) => [c.id, c]));
      const models = store.getSpecificSynchronicModels(props.projectId);
      const result = {};
      for (const model of models) {
        if (!model.momentId || !model.categories?.length) continue;
        result[model.momentId] = buildGraphFromSpecificModel(model, {
          title: model.moment?.name || model.name || model.id,
          genericGraphs,
          categoriesById
        });
      }
      return result;
    });
    const manualGapsByInterview = reactive({});
    let gapIdSeq = 1;
    const interviewSummaries = computed(
      () => parsedInterviews.value.map((pi) => pi.interview)
    );
    const pivotOptionGroups = computed(() => buildPivotOptionGroups(gdcRoots.value));
    const colorModeOptions = computed(() => [
      { label: t("diachronicViews.alignment.colorByGdc"), value: "gdc" },
      { label: t("diachronicViews.alignment.colorByMoment"), value: "moment" }
    ]);
    const totalManualGaps = computed(() => countTotalManualGaps(manualGapsByInterview));
    const alignmentResult = computed(
      () => computeSequenceAlignment(
        activeParsedInterviews.value,
        alignmentPivotId.value,
        manualGapsByInterview,
        gdcRoots.value,
        gdcMap.value
      )
    );
    function formatDeltaLabel(relIndex, isPivot) {
      if (alignmentPivotId.value === NO_PIVOT_ID) {
        return t("diachronicViews.alignment.deltaStart", { delta: relIndex });
      }
      if (isPivot) {
        return t("diachronicViews.alignment.deltaPivot");
      }
      if (relIndex < 0) {
        return t("diachronicViews.alignment.deltaBefore", { delta: relIndex });
      }
      return t("diachronicViews.alignment.deltaAfter", { delta: relIndex });
    }
    function insertManualGap(interviewId, anchorKey) {
      if (!anchorKey) return;
      if (!manualGapsByInterview[interviewId]) {
        manualGapsByInterview[interviewId] = {};
      }
      const intMap = manualGapsByInterview[interviewId];
      if (!intMap[anchorKey]) {
        intMap[anchorKey] = [];
      }
      intMap[anchorKey].push(`manual_gap_${gapIdSeq++}`);
    }
    function removeManualGap(interviewId, gapId) {
      const intMap = manualGapsByInterview[interviewId];
      if (!intMap) return;
      for (const anchorKey of Object.keys(intMap)) {
        const arr = intMap[anchorKey];
        if (!arr) continue;
        const idx = arr.indexOf(gapId);
        if (idx > -1) {
          arr.splice(idx, 1);
          return;
        }
      }
    }
    function clearAllManualGaps() {
      for (const k of Object.keys(manualGapsByInterview)) {
        delete manualGapsByInterview[k];
      }
    }
    function onDropGdcOnMoment(moment, categoryId) {
      const targetGdc = gdcMap.value[categoryId];
      if (!targetGdc) return;
      if (!moment.gdc) {
        assignGdcToMoment(categoryId, moment.id);
        $q.notify({
          type: "positive",
          message: t("diachronicViews.alignment.gdcAssignedNotify", {
            category: targetGdc.name,
            moment: moment.name
          }),
          timeout: 2200
        });
        return;
      }
      if (moment.gdc.id === categoryId) {
        return;
      }
      const currentGdc = moment.gdc;
      $q.dialog({
        title: t("diachronicViews.alignment.replaceGdcTitle"),
        message: t("diachronicViews.alignment.replaceGdcMessage", {
          moment: moment.name,
          current: currentGdc.fullName,
          next: targetGdc.fullName
        }),
        cancel: true,
        persistent: true
      }).onOk(() => {
        const rawMoment = store.getMoment(moment.id);
        const existingIds = rawMoment?.genericdiachroniccategories?.length ? rawMoment.genericdiachroniccategories.map((g) => g.id) : [currentGdc.id];
        replaceMomentGdc(existingIds, categoryId, moment.id, moment.name, targetGdc.name);
        $q.notify({
          type: "positive",
          message: t("diachronicViews.alignment.gdcReplacedNotify", {
            moment: moment.name,
            category: targetGdc.name
          }),
          timeout: 2200
        });
      });
    }
    function onRemoveGdcFromMoment(moment) {
      if (!moment.gdc) return;
      const removedName = moment.gdc.name;
      removeGdcFromMoment(moment.gdc.id, moment.id);
      $q.notify({
        type: "info",
        message: t("diachronicViews.alignment.gdcRemovedNotify", {
          category: removedName,
          moment: moment.name
        }),
        timeout: 2200
      });
    }
    function onSelectGdcFromMenu(moment, categoryId) {
      const targetGdc = gdcMap.value[categoryId];
      if (!targetGdc) return;
      if (moment.gdc?.id === categoryId) return;
      if (!moment.gdc) {
        assignGdcToMoment(categoryId, moment.id);
        $q.notify({
          type: "positive",
          message: t("diachronicViews.alignment.gdcAssignedNotify", {
            category: targetGdc.name,
            moment: moment.name
          }),
          timeout: 2200
        });
        return;
      }
      const rawMoment = store.getMoment(moment.id);
      const existingIds = rawMoment?.genericdiachroniccategories?.length ? rawMoment.genericdiachroniccategories.map((g) => g.id) : [moment.gdc.id];
      replaceMomentGdc(existingIds, categoryId, moment.id, moment.name, targetGdc.name);
      $q.notify({
        type: "positive",
        message: t("diachronicViews.alignment.gdcReplacedNotify", {
          moment: moment.name,
          category: targetGdc.name
        }),
        timeout: 2200
      });
    }
    function onCreateRootGdcForMoment(moment) {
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
        const rawMoment = store.getMoment(moment.id);
        const existingIds = rawMoment?.genericdiachroniccategories?.length ? rawMoment.genericdiachroniccategories.map((g) => g.id) : [];
        const createdId = createAndAssignRootGdc(
          trimmed,
          props.projectId,
          moment.id,
          moment.name,
          existingIds
        );
        if (createdId) {
          $q.notify({
            type: "positive",
            message: t("diachronicViews.alignment.gdcCreatedAndAssignedNotify", {
              category: trimmed,
              moment: moment.name
            }),
            timeout: 2200
          });
        }
      });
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
      clearHighlightedGdc();
    });
    const __returned__ = { props, $q, store, history, t, highlightedGdcId, clearHighlightedGdc, assignGdcToMoment, removeGdcFromMoment, replaceMomentGdc, createAndAssignRootGdc, gdcMap, gdcRoots, getGdcMeta, parsedInterviews, activeInterviewIds, activeParsedInterviews, toggleInterviewFilter, resetInterviewFilters, alignmentPivotId, colorMode, showDescriptemsInBoxes, showSynchronicInBoxes, synchronicNotation, syncGraphsByMomentId, manualGapsByInterview, get gapIdSeq() {
      return gapIdSeq;
    }, set gapIdSeq(v) {
      gapIdSeq = v;
    }, interviewSummaries, pivotOptionGroups, colorModeOptions, totalManualGaps, alignmentResult, formatDeltaLabel, insertManualGap, removeManualGap, clearAllManualGaps, onDropGdcOnMoment, onRemoveGdcFromMoment, onSelectGdcFromMenu, onCreateRootGdcForMoment, onKeydownUndoRedo, get NO_PIVOT_ID() {
      return NO_PIVOT_ID;
    }, AlignmentMomentCard, InterviewFilterBar };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "sequence-alignment-root column fit no-wrap" };
const _hoisted_2 = { class: "view-header-bar row items-center justify-between q-px-md q-py-xs bg-white" };
const _hoisted_3 = { class: "row items-center q-gutter-sm" };
const _hoisted_4 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_5 = { class: "view-toolbar row items-center q-px-md q-py-xs q-gutter-sm" };
const _hoisted_6 = { class: "row items-center q-gutter-xs" };
const _hoisted_7 = { class: "text-caption text-weight-bold" };
const _hoisted_8 = ["value"];
const _hoisted_9 = ["label"];
const _hoisted_10 = ["value"];
const _hoisted_11 = { class: "row items-center q-gutter-xs" };
const _hoisted_12 = { class: "text-caption text-weight-bold" };
const _hoisted_13 = { class: "row items-center q-gutter-sm" };
const _hoisted_14 = { class: "text-caption text-grey-7 gt-sm" };
const _hoisted_15 = {
  key: 0,
  class: "col flex flex-center text-grey-6 q-pa-xl"
};
const _hoisted_16 = {
  key: 1,
  class: "alignment-shared-scroller col"
};
const _hoisted_17 = { class: "canonical-alignment-band" };
const _hoisted_18 = { class: "canonical-cols-track" };
const _hoisted_19 = { class: "row items-center justify-between no-wrap q-gutter-xs" };
const _hoisted_20 = { class: "col-moments-count" };
const _hoisted_21 = {
  key: 0,
  class: "ruler-tree-list"
};
const _hoisted_22 = ["title"];
const _hoisted_23 = {
  key: 0,
  class: "tree-branch-glyph"
};
const _hoisted_24 = { class: "ellipsis" };
const _hoisted_25 = {
  key: 1,
  class: "pivot-node-tag"
};
const _hoisted_26 = {
  key: 2,
  class: "ruler-direct-count"
};
const _hoisted_27 = {
  key: 1,
  class: "ruler-unassigned-note"
};
const _hoisted_28 = {
  key: 2,
  class: "ruler-gap-note"
};
const _hoisted_29 = { class: "interview-track-header" };
const _hoisted_30 = { class: "interview-track-sticky-info" };
const _hoisted_31 = { class: "row items-center q-gutter-xs no-wrap" };
const _hoisted_32 = {
  key: 0,
  class: "text-grey-7"
};
const _hoisted_33 = { key: 0 };
const _hoisted_34 = { class: "text-caption text-grey-7 q-ml-xs" };
const _hoisted_35 = { class: "text-caption text-grey-7" };
const _hoisted_36 = {
  key: 0,
  class: "pivot-presence-badge has-pivot"
};
const _hoisted_37 = {
  key: 1,
  class: "pivot-presence-badge missing-pivot"
};
const _hoisted_38 = { class: "interview-track-body" };
const _hoisted_39 = { class: "macro-moment-box" };
const _hoisted_40 = { class: "macro-moment-header" };
const _hoisted_41 = {
  key: 0,
  class: "macro-moment-descriptem"
};
const _hoisted_42 = { class: "moments-sequence-row" };
const _hoisted_43 = ["title", "onClick"];
const _hoisted_44 = { class: "trigger-text" };
const _hoisted_45 = { key: 0 };
const _hoisted_46 = {
  key: 1,
  class: "manual-gap-card"
};
const _hoisted_47 = ["title", "onClick"];
const _hoisted_48 = {
  class: "text-weight-bold",
  style: { "font-size": "11px" }
};
const _hoisted_49 = { style: { "font-size": "10px", "color": "#64748b" } };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = ["title", "onClick"];
const _hoisted_52 = { class: "trigger-text" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("div", _hoisted_3, [
        createVNode(QIcon, {
          name: "mdi-align-horizontal-left",
          color: "primary",
          size: "sm"
        }),
        createBaseVNode("span", _hoisted_4, toDisplayString($setup.t("diachronicViews.alignment.title")), 1)
      ]),
      createVNode($setup["InterviewFilterBar"], {
        interviews: $setup.interviewSummaries,
        "active-ids": $setup.activeInterviewIds,
        onToggle: $setup.toggleInterviewFilter,
        onReset: $setup.resetInterviewFilters
      }, null, 8, ["interviews", "active-ids", "onToggle", "onReset"])
    ]),
    createBaseVNode("div", _hoisted_5, [
      createBaseVNode("div", _hoisted_6, [
        createVNode(QIcon, {
          name: "mdi-axis-x-arrow",
          size: "xs",
          color: "grey-8"
        }),
        createBaseVNode("span", _hoisted_7, toDisplayString($setup.t("diachronicViews.alignment.pivotLabel")), 1),
        withDirectives(createBaseVNode("select", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.alignmentPivotId = $event),
          class: "upmt-select"
        }, [
          createBaseVNode("option", { value: $setup.NO_PIVOT_ID }, toDisplayString($setup.t("diachronicViews.alignment.noPivot")), 9, _hoisted_8),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.pivotOptionGroups, (group) => {
            return openBlock(), createElementBlock("optgroup", {
              key: group.depth,
              label: $setup.t("diachronicViews.alignment.levelGroup", { level: group.depth })
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(group.options, (opt) => {
                return openBlock(), createElementBlock("option", {
                  key: opt.id,
                  value: opt.id
                }, toDisplayString(opt.label), 9, _hoisted_10);
              }), 128))
            ], 8, _hoisted_9);
          }), 128))
        ], 512), [
          [vModelSelect, $setup.alignmentPivotId]
        ])
      ]),
      createBaseVNode("div", _hoisted_11, [
        createBaseVNode("span", _hoisted_12, toDisplayString($setup.t("diachronicViews.alignment.colorModeLabel")), 1),
        createVNode(QBtnToggle, {
          modelValue: $setup.colorMode,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.colorMode = $event),
          dense: "",
          "no-caps": "",
          size: "sm",
          unelevated: "",
          "toggle-color": "primary",
          color: "white",
          "text-color": "grey-9",
          options: $setup.colorModeOptions
        }, null, 8, ["modelValue", "options"])
      ]),
      $setup.totalManualGaps > 0 ? (openBlock(), createBlock(QBtn, {
        key: 0,
        dense: "",
        outline: "",
        "no-caps": "",
        size: "sm",
        color: "primary",
        icon: "mdi-restore",
        label: $setup.t("diachronicViews.alignment.resetGaps", { count: $setup.totalManualGaps }),
        onClick: $setup.clearAllManualGaps
      }, null, 8, ["label"])) : createCommentVNode("", true),
      createVNode(QSpace),
      createBaseVNode("div", _hoisted_13, [
        createBaseVNode("span", _hoisted_14, [
          createVNode(QIcon, {
            name: "mdi-plus-circle-outline",
            color: "primary",
            size: "xs"
          }),
          createTextVNode(" " + toDisplayString($setup.t("diachronicViews.alignment.gapHint")), 1)
        ]),
        createVNode(QCheckbox, {
          modelValue: $setup.showDescriptemsInBoxes,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.showDescriptemsInBoxes = $event),
          dense: "",
          size: "xs",
          label: $setup.t("diachronicViews.alignment.showVerbatims")
        }, null, 8, ["modelValue", "label"]),
        createVNode(QCheckbox, {
          modelValue: $setup.showSynchronicInBoxes,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.showSynchronicInBoxes = $event),
          dense: "",
          size: "xs",
          label: $setup.t("diachronicViews.alignment.showSynchronic")
        }, null, 8, ["modelValue", "label"]),
        $setup.showSynchronicInBoxes ? (openBlock(), createBlock(QBtnToggle, {
          key: 0,
          modelValue: $setup.synchronicNotation,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.synchronicNotation = $event),
          dense: "",
          "no-caps": "",
          unelevated: "",
          size: "xs",
          "toggle-color": "primary",
          color: "white",
          "text-color": "grey-9",
          options: [
            { label: $setup.t("synchronicSvg.notationUml"), value: "uml" },
            { label: $setup.t("synchronicSvg.notationHistoric"), value: "historic" }
          ]
        }, null, 8, ["modelValue", "options"])) : createCommentVNode("", true)
      ])
    ]),
    !$setup.alignmentResult.tracks.length ? (openBlock(), createElementBlock("div", _hoisted_15, toDisplayString($setup.t("diachronicViews.common.noData")), 1)) : (openBlock(), createElementBlock("div", _hoisted_16, [
      createBaseVNode("div", {
        class: normalizeClass(["alignment-locked-grid", {
          "compact-sync-grid": !$setup.showSynchronicInBoxes,
          "no-verbatims-grid": !$setup.showSynchronicInBoxes && !$setup.showDescriptemsInBoxes
        }])
      }, [
        createBaseVNode("div", _hoisted_17, [
          createBaseVNode("div", _hoisted_18, [
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "ruler-gutter-spacer" }, null, -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.alignmentResult.columns, (col) => {
              return openBlock(), createElementBlock(Fragment, {
                key: `col-hdr-${col.relIndex}`
              }, [
                createBaseVNode("div", {
                  class: normalizeClass(["canonical-col-header", {
                    "is-pivot-col": col.isPivot,
                    "is-before-pivot": $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && col.relIndex < 0,
                    "is-after-pivot": $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && col.relIndex > 0
                  }])
                }, [
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("span", {
                      class: normalizeClass(["delta-pill", {
                        "is-pivot": col.isPivot,
                        "is-before": $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && col.relIndex < 0,
                        "is-after": $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && col.relIndex > 0
                      }])
                    }, toDisplayString($setup.formatDeltaLabel(col.relIndex, col.isPivot)), 3),
                    createBaseVNode("span", _hoisted_20, toDisplayString($setup.t("diachronicViews.common.momentsShort", { count: col.momentsCount })), 1)
                  ]),
                  col.hierarchyRows.length ? (openBlock(), createElementBlock("div", _hoisted_21, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(col.hierarchyRows, (hRow) => {
                      return openBlock(), createElementBlock("div", {
                        key: hRow.key,
                        class: normalizeClass(["ruler-tree-row", {
                          "is-parent": hRow.depth === 0,
                          "is-child": hRow.depth > 0,
                          "is-exact-pivot": hRow.isExactPivot,
                          "is-pivot-descendant": hRow.isPivotDescendant
                        }]),
                        style: normalizeStyle({ paddingLeft: `${hRow.depth > 0 ? (hRow.depth - 1) * 12 + 4 : 4}px` }),
                        title: hRow.isExactPivot ? `${hRow.fullName} — ${$setup.t("diachronicViews.alignment.pivotNodeTooltip")}` : hRow.fullName
                      }, [
                        hRow.connector ? (openBlock(), createElementBlock("span", _hoisted_23, toDisplayString(hRow.connector), 1)) : createCommentVNode("", true),
                        createBaseVNode("span", {
                          class: "ruler-d-icon",
                          style: normalizeStyle({ backgroundColor: $setup.getGdcMeta(hRow.gdcId).badgeBg })
                        }, " D ", 4),
                        createBaseVNode("span", _hoisted_24, toDisplayString(hRow.name), 1),
                        hRow.isExactPivot ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString($setup.t("diachronicViews.alignment.pivotTag")), 1)) : createCommentVNode("", true),
                        hRow.directCount > 0 ? (openBlock(), createElementBlock("span", _hoisted_26, " (" + toDisplayString(hRow.directCount) + ") ", 1)) : createCommentVNode("", true)
                      ], 14, _hoisted_22);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  col.uncategorizedCount > 0 ? (openBlock(), createElementBlock("div", _hoisted_27, toDisplayString(col.hierarchyRows.length ? "+ " : "") + " " + toDisplayString($setup.t("diachronicViews.alignment.unassignedMoments", { count: col.uncategorizedCount })), 1)) : createCommentVNode("", true),
                  !col.hierarchyRows.length && col.uncategorizedCount === 0 ? (openBlock(), createElementBlock("div", _hoisted_28, toDisplayString($setup.t("diachronicViews.alignment.alignmentGapLabel")), 1)) : createCommentVNode("", true)
                ], 2),
                _cache[6] || (_cache[6] = createBaseVNode("div", { class: "ruler-gutter-spacer" }, null, -1))
              ], 64);
            }), 128))
          ])
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.alignmentResult.tracks, (track) => {
          return openBlock(), createElementBlock("div", {
            key: track.interview.id,
            class: normalizeClass(["interview-track-card", { "no-pivot-track": $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && !track.hasPivot }])
          }, [
            createBaseVNode("div", _hoisted_29, [
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("div", _hoisted_31, [
                  createVNode(QIcon, {
                    name: "mdi-comment-text-outline",
                    color: "primary",
                    size: "xs"
                  }),
                  createVNode(_component_router_link, {
                    class: "interview-link text-weight-bold",
                    to: { name: "project", params: { projectId: $props.projectId }, query: { tab: track.interview.label } },
                    title: $setup.t("diachronicViews.common.openInterview")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(track.interview.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["to", "title"]),
                  track.interview.participantName ? (openBlock(), createElementBlock("span", _hoisted_32, [
                    createTextVNode(" — " + toDisplayString(track.interview.participantName) + " ", 1),
                    track.interview.date ? (openBlock(), createElementBlock("span", _hoisted_33, "(" + toDisplayString(track.interview.date) + ")", 1)) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true),
                  createBaseVNode("span", _hoisted_34, [
                    createTextVNode(" • " + toDisplayString($setup.t("diachronicViews.alignment.macroMomentPrefix")) + " ", 1),
                    createBaseVNode("strong", null, toDisplayString(track.macroMoment.name), 1)
                  ])
                ]),
                createBaseVNode("span", _hoisted_35, [
                  createTextVNode(" (" + toDisplayString($setup.t("diachronicViews.common.momentsCount", { count: track.sequenceMoments.length })) + " ", 1),
                  track.manualGapsCount > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.gapsSummary", { count: track.manualGapsCount })), 1)
                  ], 64)) : createCommentVNode("", true),
                  _cache[8] || (_cache[8] = createTextVNode(") ", -1))
                ]),
                $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && track.hasPivot ? (openBlock(), createElementBlock("span", _hoisted_36, toDisplayString($setup.t("diachronicViews.alignment.hasPivotBadge")), 1)) : $setup.alignmentPivotId !== $setup.NO_PIVOT_ID && !track.hasPivot ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString($setup.t("diachronicViews.alignment.missingPivotBadge")), 1)) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_38, [
              createBaseVNode("div", _hoisted_39, [
                createBaseVNode("div", _hoisted_40, [
                  _cache[9] || (_cache[9] = createBaseVNode("span", null, "−", -1)),
                  _cache[10] || (_cache[10] = createBaseVNode("span", { class: "macro-d-outline" }, "D", -1)),
                  createBaseVNode("span", null, toDisplayString(track.macroMoment.name), 1),
                  track.macroMoment.descriptems.length ? (openBlock(), createElementBlock("span", _hoisted_41, " ❝ " + toDisplayString(track.macroMoment.descriptems[0]?.text), 1)) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", _hoisted_42, [
                  createBaseVNode("div", {
                    class: normalizeClass(["slot-insert-gutter", { "is-active-gutter": track.slots[0]?.canInsertBefore !== null }])
                  }, [
                    track.slots[0]?.canInsertBefore ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "insert-gap-trigger",
                      title: $setup.t("diachronicViews.alignment.insertGapTooltip"),
                      onClick: ($event) => $setup.insertManualGap(track.interview.id, track.slots[0].canInsertBefore)
                    }, [
                      _cache[11] || (_cache[11] = createBaseVNode("span", null, "+", -1)),
                      createBaseVNode("span", _hoisted_44, toDisplayString($setup.t("diachronicViews.alignment.insertGap")), 1)
                    ], 8, _hoisted_43)) : createCommentVNode("", true)
                  ], 2),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(track.slots, (slot) => {
                    return openBlock(), createElementBlock(Fragment, {
                      key: slot.key
                    }, [
                      createBaseVNode("div", {
                        class: normalizeClass(["upmt-moment-slot", { "passive-padding-slot": slot.slotType === "passive-empty" }])
                      }, [
                        slot.slotType === "passive-empty" ? (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString($setup.t("diachronicViews.alignment.outsideSequence", {
                          delta: slot.relIndex > 0 ? `+${slot.relIndex}` : `${slot.relIndex}`
                        })), 1)) : slot.slotType === "manual-gap" && slot.gapId ? (openBlock(), createElementBlock("div", _hoisted_46, [
                          createBaseVNode("button", {
                            type: "button",
                            class: "manual-gap-remove-btn",
                            title: $setup.t("diachronicViews.alignment.removeGapTooltip"),
                            onClick: ($event) => $setup.removeManualGap(track.interview.id, slot.gapId)
                          }, " × ", 8, _hoisted_47),
                          $setup.showSynchronicInBoxes ? (openBlock(), createBlock(QIcon, {
                            key: 0,
                            name: "mdi-arrow-expand-horizontal",
                            size: "18px",
                            color: "blue-grey-7"
                          })) : createCommentVNode("", true),
                          createBaseVNode("div", _hoisted_48, toDisplayString($setup.t("diachronicViews.alignment.alignmentGapLabel")), 1),
                          createBaseVNode("div", _hoisted_49, " Δt = " + toDisplayString(slot.relIndex > 0 ? `+${slot.relIndex}` : slot.relIndex), 1),
                          $setup.showSynchronicInBoxes && slot.insertAnchorKey ? (openBlock(), createElementBlock("button", {
                            key: 1,
                            type: "button",
                            class: "gap-add-more-btn",
                            onClick: ($event) => $setup.insertManualGap(track.interview.id, slot.insertAnchorKey)
                          }, toDisplayString($setup.t("diachronicViews.alignment.addAnotherGap")), 9, _hoisted_50)) : createCommentVNode("", true)
                        ])) : slot.slotType === "moment" && slot.moment ? (openBlock(), createBlock($setup["AlignmentMomentCard"], {
                          key: 2,
                          moment: slot.moment,
                          "gdc-meta": $setup.getGdcMeta(slot.moment.gdc?.id),
                          "gdc-roots": $setup.gdcRoots,
                          "gdc-map": $setup.gdcMap,
                          "is-pivot-match": slot.isPivotMatch,
                          "color-mode": $setup.colorMode,
                          "show-descriptems": $setup.showDescriptemsInBoxes,
                          "show-synchronic": $setup.showSynchronicInBoxes,
                          "sync-graph-data": $setup.syncGraphsByMomentId[slot.moment.id] ?? null,
                          "sync-graphs-by-moment": $setup.syncGraphsByMomentId,
                          "synchronic-notation": $setup.synchronicNotation,
                          "highlighted-gdc-id": $setup.highlightedGdcId,
                          onToggleSynchronic: _cache[5] || (_cache[5] = ($event) => $setup.showSynchronicInBoxes = $event),
                          onDropGdc: $setup.onDropGdcOnMoment,
                          onRemoveGdc: $setup.onRemoveGdcFromMoment,
                          onSelectGdc: $setup.onSelectGdcFromMenu,
                          onCreateRootGdc: $setup.onCreateRootGdcForMoment
                        }, null, 8, ["moment", "gdc-meta", "gdc-roots", "gdc-map", "is-pivot-match", "color-mode", "show-descriptems", "show-synchronic", "sync-graph-data", "sync-graphs-by-moment", "synchronic-notation", "highlighted-gdc-id"])) : createCommentVNode("", true)
                      ], 2),
                      createBaseVNode("div", {
                        class: normalizeClass(["slot-insert-gutter", { "is-active-gutter": slot.canInsertAfter !== null }])
                      }, [
                        slot.canInsertAfter ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          type: "button",
                          class: "insert-gap-trigger",
                          title: $setup.t("diachronicViews.alignment.insertGapTooltip"),
                          onClick: ($event) => $setup.insertManualGap(track.interview.id, slot.canInsertAfter)
                        }, [
                          _cache[12] || (_cache[12] = createBaseVNode("span", null, "+", -1)),
                          createBaseVNode("span", _hoisted_52, toDisplayString($setup.t("diachronicViews.alignment.insertGap")), 1)
                        ], 8, _hoisted_51)) : createCommentVNode("", true)
                      ], 2)
                    ], 64);
                  }), 128))
                ])
              ])
            ])
          ], 2);
        }), 128))
      ], 2)
    ]))
  ]);
}
const SequenceAlignmentView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-ee245bd5"], ["__file", "SequenceAlignmentView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "SequenceAlignmentPage"
  },
  __name: "SequenceAlignmentPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const __returned__ = { props, store, project, DiachronicViewLayout, SequenceAlignmentView };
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
        "diachronic-only": ""
      }, {
        default: withCtx(() => [
          createVNode($setup["SequenceAlignmentView"], { "project-id": $props.projectId }, null, 8, ["project-id"])
        ]),
        _: 1
      }, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const SequenceAlignmentPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "SequenceAlignmentPage.vue"]]);
export {
  SequenceAlignmentPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU2VxdWVuY2VBbGlnbm1lbnRQYWdlLURMd1VtN3pELmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvdXRpbHMvZGlhY2hyb25pYy9zZXF1ZW5jZUFsaWdubWVudC50cyIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvQWxpZ25tZW50TW9tZW50Q2FyZC52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL1NlcXVlbmNlQWxpZ25tZW50Vmlldy52dWUiLCIuLi8uLi8uLi9zcmMvcGFnZXMvU2VxdWVuY2VBbGlnbm1lbnRQYWdlLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIFB1cmUgY29tcHV0YXRpb24gZW5naW5lIGZvciBWaWV3IDE6IFNlcXVlbmNlIEFsaWdubWVudC5cbiAqXG4gKiBBbGlnbnMgc3BlY2lmaWMgbW9tZW50IHNlcXVlbmNlcyBhY3Jvc3MgaW50ZXJ2aWV3cyBhcm91bmQgYW4gb3B0aW9uYWxcbiAqIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSAoR0RDKSBwaXZvdCAobWF0Y2hpbmcgdGhlIHBpdm90IG9yIGFueSBvZiBpdHNcbiAqIGRlc2NlbmRhbnRzKSwgc3VwcG9ydHMgdXNlci1pbnNlcnRlZCBtYW51YWwgYWxpZ25tZW50IHNoaWZ0cyAoZ2FwcyksIHNvcnRzXG4gKiBwaXZvdC1tYXRjaGluZyBpbnRlcnZpZXdzIHRvIHRoZSB0b3AsIGFuZCBjb21wdXRlcyB0aGUgaW5kdWNlZCBHREMgaGllcmFyY2h5XG4gKiBmb3IgZWFjaCBEZWx0YS10IHJ1bGVyIGNvbHVtbi5cbiAqL1xuXG5pbXBvcnQgeyBnZXRHZGNBbmNlc3RvckNoYWluLCBnZXRHZGNEZXNjZW5kYW50SWRzIH0gZnJvbSAnLi9nZGNUcmVlJ1xuaW1wb3J0IHR5cGUge1xuICBBbGlnbmVkQ29sdW1uLFxuICBBbGlnbmVkSW50ZXJ2aWV3VHJhY2ssXG4gIEFsaWduZWRTbG90LFxuICBHZGNOb2RlLFxuICBNYW51YWxHYXBzQnlJbnRlcnZpZXcsXG4gIFBhcnNlZEludGVydmlldyxcbiAgUGFyc2VkTW9tZW50LFxuICBSdWxlckhpZXJhcmNoeVJvdyxcbiAgU2VxdWVuY2VBbGlnbm1lbnRSZXN1bHRcbn0gZnJvbSAnLi90eXBlcydcblxuLyoqIFNlbnRpbmVsIHBpdm90IElEIG1lYW5pbmcgXCJubyBwaXZvdCDigJQgYWxpZ24gZXZlcnkgaW50ZXJ2aWV3IGF0IHQgPSAwXCIuICovXG5leHBvcnQgY29uc3QgTk9fUElWT1RfSUQgPSAnTk9ORSdcblxuLyoqIEludGVybmFsIGV4cGFuZGVkIHNlcXVlbmNlIGl0ZW0gY29tYmluaW5nIHJlYWwgbW9tZW50cyBhbmQgbWFudWFsIGdhcHMuICovXG50eXBlIEV4cGFuZGVkSXRlbSA9XG4gIHwgeyBpdGVtVHlwZTogJ21hbnVhbC1nYXAnOyBnYXBJZDogc3RyaW5nOyBpbnNlcnRBbmNob3JLZXk6IHN0cmluZyB9XG4gIHwgeyBpdGVtVHlwZTogJ21vbWVudCc7IG1vbWVudDogUGFyc2VkTW9tZW50OyBpbnNlcnRCZWZvcmVLZXk6IHN0cmluZyB9XG5cbi8qKiBJbnRlcm5hbCBpbmR1Y2VkIEdEQyB0cmVlIG5vZGUgdXNlZCB3aGVuIGJ1aWxkaW5nIGEgRGVsdGEtdCBydWxlciBjb2x1bW4uICovXG5pbnRlcmZhY2UgSW5kdWNlZE5vZGUge1xuICBnZGNJZDogc3RyaW5nXG4gIG5hbWU6IHN0cmluZ1xuICBmdWxsTmFtZTogc3RyaW5nXG4gIGRpcmVjdENvdW50OiBudW1iZXJcbiAgY2hpbGRyZW46IEluZHVjZWROb2RlW11cbn1cblxuLyoqXG4gKiBDaGVjayB3aGV0aGVyIGEgbW9tZW50IG1hdGNoZXMgdGhlIHNlbGVjdGVkIHBpdm90IEdEQyAoZGlyZWN0bHkgb3IgdmlhIGFueVxuICogZGVzY2VuZGFudCBHREMgaW4gdGhlIHByb2plY3QncyBoaWVyYXJjaHkpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gbW9tZW50TWF0Y2hlc1Bpdm90IChcbiAgbW9tZW50OiBQYXJzZWRNb21lbnQgfCBudWxsLFxuICBwaXZvdElkOiBzdHJpbmcsXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbik6IGJvb2xlYW4ge1xuICBpZiAoIW1vbWVudCB8fCAhbW9tZW50LmdkYyB8fCBwaXZvdElkID09PSBOT19QSVZPVF9JRCkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHRhcmdldElkcyA9IGdldEdkY0Rlc2NlbmRhbnRJZHMocGl2b3RJZCwgZ2RjTWFwKVxuICByZXR1cm4gdGFyZ2V0SWRzLmluY2x1ZGVzKG1vbWVudC5nZGMuaWQpXG59XG5cbi8qKlxuICogQ291bnQgdGhlIHRvdGFsIG51bWJlciBvZiBtYW51YWwgYWxpZ25tZW50IHNoaWZ0cyBhY3Jvc3MgYWxsIGludGVydmlld3MuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb3VudFRvdGFsTWFudWFsR2FwcyAobWFudWFsR2FwczogTWFudWFsR2Fwc0J5SW50ZXJ2aWV3KTogbnVtYmVyIHtcbiAgbGV0IHN1bSA9IDBcbiAgZm9yIChjb25zdCBtYXBGb3JJbnQgb2YgT2JqZWN0LnZhbHVlcyhtYW51YWxHYXBzKSkge1xuICAgIGZvciAoY29uc3QgYXJyIG9mIE9iamVjdC52YWx1ZXMobWFwRm9ySW50KSkge1xuICAgICAgc3VtICs9IGFyci5sZW5ndGhcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHN1bVxufVxuXG4vKipcbiAqIEJ1aWxkIHRoZSBpbmRlbnRlZCBpbmR1Y2VkIEdEQyBoaWVyYXJjaHkgcm93cyBkaXNwbGF5ZWQgaW5zaWRlIGEgc2luZ2xlXG4gKiBEZWx0YS10IHJ1bGVyIGNvbHVtbiwgaGlnaGxpZ2h0aW5nIHRoZSBleGFjdCBwaXZvdCBub2RlIGFuZCBpdHMgZGVzY2VuZGFudHNcbiAqIHdoZW4gYGlzUGl2b3RDb2xgIGlzIHRydWUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFJ1bGVyQ29sdW1uSGllcmFyY2h5IChcbiAgbW9tZW50c0F0Q29sOiBQYXJzZWRNb21lbnRbXSxcbiAgZ2RjUm9vdHM6IEdkY05vZGVbXSxcbiAgZ2RjTWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPixcbiAgaXNQaXZvdENvbCA9IGZhbHNlLFxuICBwaXZvdElkID0gTk9fUElWT1RfSURcbik6IFJ1bGVySGllcmFyY2h5Um93W10ge1xuICBjb25zdCBkaXJlY3RDb3VudHM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fVxuICBmb3IgKGNvbnN0IG0gb2YgbW9tZW50c0F0Q29sKSB7XG4gICAgaWYgKG0uZ2RjKSB7XG4gICAgICBkaXJlY3RDb3VudHNbbS5nZGMuaWRdID0gKGRpcmVjdENvdW50c1ttLmdkYy5pZF0gfHwgMCkgKyAxXG4gICAgfVxuICB9XG4gIGNvbnN0IHByZXNlbnRJZHMgPSBPYmplY3Qua2V5cyhkaXJlY3RDb3VudHMpXG4gIGlmICghcHJlc2VudElkcy5sZW5ndGgpIHJldHVybiBbXVxuXG4gIGNvbnN0IHBpdm90RGVzY2VuZGFudElkcyA9XG4gICAgaXNQaXZvdENvbCAmJiBwaXZvdElkICE9PSBOT19QSVZPVF9JRFxuICAgICAgPyBnZXRHZGNEZXNjZW5kYW50SWRzKHBpdm90SWQsIGdkY01hcClcbiAgICAgIDogW11cblxuICAvLyBDb2xsZWN0IGFsbCBhbmNlc3RvcnMgb2YgcHJlc2VudCBHRENzIHRvIGJ1aWxkIHRoZSBpbmR1Y2VkIGZvcmVzdFxuICBjb25zdCBpbmNsdWRlZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgaWQgb2YgcHJlc2VudElkcykge1xuICAgIGZvciAoY29uc3QgYW5jIG9mIGdldEdkY0FuY2VzdG9yQ2hhaW4oaWQsIGdkY01hcCkpIHtcbiAgICAgIGluY2x1ZGVkU2V0LmFkZChhbmMuaWQpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gYnVpbGRJbmR1Y2VkIChub2RlOiBHZGNOb2RlKTogSW5kdWNlZE5vZGUgfCBudWxsIHtcbiAgICBpZiAoIWluY2x1ZGVkU2V0Lmhhcyhub2RlLmlkKSkgcmV0dXJuIG51bGxcbiAgICBjb25zdCBhY3RpdmVDaGlsZHJlbiA9IG5vZGUuY2hpbGRyZW5cbiAgICAgIC5tYXAoYnVpbGRJbmR1Y2VkKVxuICAgICAgLmZpbHRlcigoY2gpOiBjaCBpcyBJbmR1Y2VkTm9kZSA9PiBjaCAhPT0gbnVsbClcbiAgICByZXR1cm4ge1xuICAgICAgZ2RjSWQ6IG5vZGUuaWQsXG4gICAgICBuYW1lOiBub2RlLm5hbWUsXG4gICAgICBmdWxsTmFtZTogbm9kZS5mdWxsTmFtZSxcbiAgICAgIGRpcmVjdENvdW50OiBkaXJlY3RDb3VudHNbbm9kZS5pZF0gfHwgMCxcbiAgICAgIGNoaWxkcmVuOiBhY3RpdmVDaGlsZHJlblxuICAgIH1cbiAgfVxuXG4gIGxldCByb290cyA9IGdkY1Jvb3RzXG4gICAgLm1hcChidWlsZEluZHVjZWQpXG4gICAgLmZpbHRlcigocik6IHIgaXMgSW5kdWNlZE5vZGUgPT4gciAhPT0gbnVsbClcblxuICAvLyBDb21wYWN0IGEgc2luZ2xlLWNoaWxkIHVucG9wdWxhdGVkIHJvb3QgVU5MRVNTIHRoYXQgcm9vdCBpcyB0aGUgZXhhY3QgcGl2b3RcbiAgcm9vdHMgPSByb290cy5tYXAoKHIpID0+IHtcbiAgICBjb25zdCBpc1Jvb3RFeGFjdFBpdm90ID0gaXNQaXZvdENvbCAmJiByLmdkY0lkID09PSBwaXZvdElkXG4gICAgY29uc3QgZmlyc3RDaGlsZCA9IHIuY2hpbGRyZW5bMF1cbiAgICBpZiAoXG4gICAgICAhaXNSb290RXhhY3RQaXZvdCAmJlxuICAgICAgci5kaXJlY3RDb3VudCA9PT0gMCAmJlxuICAgICAgci5jaGlsZHJlbi5sZW5ndGggPT09IDEgJiZcbiAgICAgIGZpcnN0Q2hpbGQgJiZcbiAgICAgIGZpcnN0Q2hpbGQuY2hpbGRyZW4ubGVuZ3RoID4gMFxuICAgICkge1xuICAgICAgcmV0dXJuIGZpcnN0Q2hpbGRcbiAgICB9XG4gICAgcmV0dXJuIHJcbiAgfSlcblxuICBjb25zdCByb3dzOiBSdWxlckhpZXJhcmNoeVJvd1tdID0gW11cblxuICBmdW5jdGlvbiBmbGF0dGVuVHJlZSAobm9kZTogSW5kdWNlZE5vZGUsIGRlcHRoOiBudW1iZXIsIGlzTGFzdDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGNvbm5lY3RvciA9IGRlcHRoID4gMCA/IChpc0xhc3QgPyAn4pSU4pSAJyA6ICfilJzilIAnKSA6ICcnXG4gICAgY29uc3QgaXNFeGFjdFBpdm90ID0gaXNQaXZvdENvbCAmJiBwaXZvdElkICE9PSBOT19QSVZPVF9JRCAmJiBub2RlLmdkY0lkID09PSBwaXZvdElkXG4gICAgY29uc3QgaXNQaXZvdERlc2NlbmRhbnQgPVxuICAgICAgaXNQaXZvdENvbCAmJlxuICAgICAgcGl2b3RJZCAhPT0gTk9fUElWT1RfSUQgJiZcbiAgICAgICFpc0V4YWN0UGl2b3QgJiZcbiAgICAgIHBpdm90RGVzY2VuZGFudElkcy5pbmNsdWRlcyhub2RlLmdkY0lkKVxuXG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleTogYCR7bm9kZS5nZGNJZH1fZCR7ZGVwdGh9YCxcbiAgICAgIGdkY0lkOiBub2RlLmdkY0lkLFxuICAgICAgbmFtZTogbm9kZS5uYW1lLFxuICAgICAgZnVsbE5hbWU6IG5vZGUuZnVsbE5hbWUsXG4gICAgICBkZXB0aCxcbiAgICAgIGNvbm5lY3RvcixcbiAgICAgIGRpcmVjdENvdW50OiBub2RlLmRpcmVjdENvdW50LFxuICAgICAgaXNFeGFjdFBpdm90LFxuICAgICAgaXNQaXZvdERlc2NlbmRhbnRcbiAgICB9KVxuXG4gICAgbm9kZS5jaGlsZHJlbi5mb3JFYWNoKChjaCwgaWR4KSA9PiB7XG4gICAgICBmbGF0dGVuVHJlZShjaCwgZGVwdGggKyAxLCBpZHggPT09IG5vZGUuY2hpbGRyZW4ubGVuZ3RoIC0gMSlcbiAgICB9KVxuICB9XG5cbiAgcm9vdHMuZm9yRWFjaCgociwgaWR4KSA9PiBmbGF0dGVuVHJlZShyLCAwLCBpZHggPT09IHJvb3RzLmxlbmd0aCAtIDEpKVxuICByZXR1cm4gcm93c1xufVxuXG4vKipcbiAqIENvbXB1dGUgdGhlIGNvbXBsZXRlIGFsaWduZWQgZ3JpZCAoY29sdW1ucyArIHNvcnRlZCBpbnRlcnZpZXcgdHJhY2tzKSBmb3JcbiAqIHRoZSBzZWxlY3RlZCBpbnRlcnZpZXdzLCBwaXZvdCBHREMsIGFuZCBtYW51YWwgYWxpZ25tZW50IHNoaWZ0cy5cbiAqXG4gKiBXaGVuIGEgcGl2b3QgaXMgYWN0aXZlLCBpbnRlcnZpZXdzIGNvbnRhaW5pbmcgdGhlIHBpdm90IGFyZSBhbHdheXMgc29ydGVkXG4gKiBhYm92ZSBpbnRlcnZpZXdzIHdpdGhvdXQgaXQgKHByZXNlcnZpbmcgcmVsYXRpdmUgb3JkZXIgd2l0aGluIGVhY2ggZ3JvdXApLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNlcXVlbmNlQWxpZ25tZW50IChcbiAgYWN0aXZlSW50ZXJ2aWV3czogUGFyc2VkSW50ZXJ2aWV3W10sXG4gIHBpdm90SWQ6IHN0cmluZyxcbiAgbWFudWFsR2Fwc0J5SW50ZXJ2aWV3OiBNYW51YWxHYXBzQnlJbnRlcnZpZXcsXG4gIGdkY1Jvb3RzOiBHZGNOb2RlW10sXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbik6IFNlcXVlbmNlQWxpZ25tZW50UmVzdWx0IHtcbiAgaWYgKCFhY3RpdmVJbnRlcnZpZXdzLmxlbmd0aCkge1xuICAgIHJldHVybiB7IGNvbHVtbnM6IFtdLCB0cmFja3M6IFtdIH1cbiAgfVxuXG4gIGNvbnN0IHRyYWNrSW5mb3MgPSBhY3RpdmVJbnRlcnZpZXdzLm1hcCgodHJhY2ssIG9yaWdpbmFsT3JkZXIpID0+IHtcbiAgICBjb25zdCBpbnRHYXBzID0gbWFudWFsR2Fwc0J5SW50ZXJ2aWV3W3RyYWNrLmludGVydmlldy5pZF0gfHwge31cbiAgICBjb25zdCBleHBhbmRlZEl0ZW1zOiBFeHBhbmRlZEl0ZW1bXSA9IFtdXG4gICAgbGV0IG1hbnVhbEdhcHNDb3VudCA9IDBcblxuICAgIGZvciAoY29uc3QgbSBvZiB0cmFjay5zZXF1ZW5jZU1vbWVudHMpIHtcbiAgICAgIGNvbnN0IGJlZm9yZUFyciA9IGludEdhcHNbbS5pZF0gfHwgW11cbiAgICAgIGZvciAoY29uc3QgZ2FwSWQgb2YgYmVmb3JlQXJyKSB7XG4gICAgICAgIGV4cGFuZGVkSXRlbXMucHVzaCh7XG4gICAgICAgICAgaXRlbVR5cGU6ICdtYW51YWwtZ2FwJyxcbiAgICAgICAgICBnYXBJZCxcbiAgICAgICAgICBpbnNlcnRBbmNob3JLZXk6IG0uaWRcbiAgICAgICAgfSlcbiAgICAgICAgbWFudWFsR2Fwc0NvdW50KytcbiAgICAgIH1cbiAgICAgIGV4cGFuZGVkSXRlbXMucHVzaCh7XG4gICAgICAgIGl0ZW1UeXBlOiAnbW9tZW50JyxcbiAgICAgICAgbW9tZW50OiBtLFxuICAgICAgICBpbnNlcnRCZWZvcmVLZXk6IG0uaWRcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgY29uc3QgZW5kQXJyID0gaW50R2Fwc1snRU5EJ10gfHwgW11cbiAgICBmb3IgKGNvbnN0IGdhcElkIG9mIGVuZEFycikge1xuICAgICAgZXhwYW5kZWRJdGVtcy5wdXNoKHtcbiAgICAgICAgaXRlbVR5cGU6ICdtYW51YWwtZ2FwJyxcbiAgICAgICAgZ2FwSWQsXG4gICAgICAgIGluc2VydEFuY2hvcktleTogJ0VORCdcbiAgICAgIH0pXG4gICAgICBtYW51YWxHYXBzQ291bnQrK1xuICAgIH1cblxuICAgIGxldCBwaXZvdElkeCA9IDBcbiAgICBsZXQgaGFzUGl2b3QgPSB0cnVlXG4gICAgaWYgKHBpdm90SWQgIT09IE5PX1BJVk9UX0lEKSB7XG4gICAgICBjb25zdCBmb3VuZCA9IGV4cGFuZGVkSXRlbXMuZmluZEluZGV4KFxuICAgICAgICAoaXQpID0+IGl0Lml0ZW1UeXBlID09PSAnbW9tZW50JyAmJiBtb21lbnRNYXRjaGVzUGl2b3QoaXQubW9tZW50LCBwaXZvdElkLCBnZGNNYXApXG4gICAgICApXG4gICAgICBoYXNQaXZvdCA9IGZvdW5kICE9PSAtMVxuICAgICAgcGl2b3RJZHggPSBoYXNQaXZvdCA/IGZvdW5kIDogMFxuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAuLi50cmFjayxcbiAgICAgIG9yaWdpbmFsT3JkZXIsXG4gICAgICBleHBhbmRlZEl0ZW1zLFxuICAgICAgbWFudWFsR2Fwc0NvdW50LFxuICAgICAgaGFzUGl2b3QsXG4gICAgICBwaXZvdElkeFxuICAgIH1cbiAgfSlcblxuICAvLyBQcmlvcml0aXplIGludGVydmlld3MgY29udGFpbmluZyB0aGUgc2VsZWN0ZWQgcGl2b3QgYXQgdGhlIHRvcFxuICBpZiAocGl2b3RJZCAhPT0gTk9fUElWT1RfSUQpIHtcbiAgICB0cmFja0luZm9zLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgIGlmIChhLmhhc1Bpdm90ID09PSBiLmhhc1Bpdm90KSByZXR1cm4gYS5vcmlnaW5hbE9yZGVyIC0gYi5vcmlnaW5hbE9yZGVyXG4gICAgICByZXR1cm4gYS5oYXNQaXZvdCA/IC0xIDogMVxuICAgIH0pXG4gIH1cblxuICBjb25zdCBtaW5SZWwgPSBNYXRoLm1pbigwLCAuLi50cmFja0luZm9zLm1hcCgodCkgPT4gLXQucGl2b3RJZHgpKVxuICBjb25zdCBtYXhSZWwgPSBNYXRoLm1heChcbiAgICAwLFxuICAgIC4uLnRyYWNrSW5mb3MubWFwKCh0KSA9PiBNYXRoLm1heCgwLCB0LmV4cGFuZGVkSXRlbXMubGVuZ3RoIC0gMSAtIHQucGl2b3RJZHgpKVxuICApXG5cbiAgY29uc3QgcmVsSW5kaWNlczogbnVtYmVyW10gPSBbXVxuICBmb3IgKGxldCByID0gbWluUmVsOyByIDw9IG1heFJlbDsgcisrKSB7XG4gICAgcmVsSW5kaWNlcy5wdXNoKHIpXG4gIH1cblxuICBjb25zdCB0cmFja3NXaXRoU2xvdHM6IEFsaWduZWRJbnRlcnZpZXdUcmFja1tdID0gdHJhY2tJbmZvcy5tYXAoKHQpID0+IHtcbiAgICBjb25zdCBmaXJzdE1vbWVudElkID0gdC5zZXF1ZW5jZU1vbWVudHNbMF0/LmlkIHx8ICdFTkQnXG5cbiAgICBjb25zdCBzbG90czogQWxpZ25lZFNsb3RbXSA9IHJlbEluZGljZXMubWFwKChyZWxJZHgsIGNvbFBvcykgPT4ge1xuICAgICAgY29uc3Qgc2VxSWR4ID0gcmVsSWR4ICsgdC5waXZvdElkeFxuICAgICAgY29uc3QgaXRlbSA9XG4gICAgICAgIHNlcUlkeCA+PSAwICYmIHNlcUlkeCA8IHQuZXhwYW5kZWRJdGVtcy5sZW5ndGhcbiAgICAgICAgICA/IHQuZXhwYW5kZWRJdGVtc1tzZXFJZHhdID8/IG51bGxcbiAgICAgICAgICA6IG51bGxcbiAgICAgIGNvbnN0IG5leHRJdGVtID1cbiAgICAgICAgc2VxSWR4ICsgMSA+PSAwICYmIHNlcUlkeCArIDEgPCB0LmV4cGFuZGVkSXRlbXMubGVuZ3RoXG4gICAgICAgICAgPyB0LmV4cGFuZGVkSXRlbXNbc2VxSWR4ICsgMV0gPz8gbnVsbFxuICAgICAgICAgIDogbnVsbFxuXG4gICAgICBsZXQgY2FuSW5zZXJ0QmVmb3JlOiBzdHJpbmcgfCBudWxsID0gbnVsbFxuICAgICAgaWYgKGNvbFBvcyA9PT0gMCAmJiBzZXFJZHggPT09IDApIHtcbiAgICAgICAgY2FuSW5zZXJ0QmVmb3JlID1cbiAgICAgICAgICBpdGVtPy5pdGVtVHlwZSA9PT0gJ21vbWVudCdcbiAgICAgICAgICAgID8gaXRlbS5tb21lbnQuaWRcbiAgICAgICAgICAgIDogaXRlbT8uaW5zZXJ0QW5jaG9yS2V5IHx8IGZpcnN0TW9tZW50SWRcbiAgICAgIH1cblxuICAgICAgbGV0IGNhbkluc2VydEFmdGVyOiBzdHJpbmcgfCBudWxsID0gbnVsbFxuICAgICAgaWYgKHNlcUlkeCA9PT0gLTEpIHtcbiAgICAgICAgY29uc3QgZmlyc3RJdCA9IHQuZXhwYW5kZWRJdGVtc1swXVxuICAgICAgICBjYW5JbnNlcnRBZnRlciA9XG4gICAgICAgICAgZmlyc3RJdD8uaXRlbVR5cGUgPT09ICdtb21lbnQnXG4gICAgICAgICAgICA/IGZpcnN0SXQubW9tZW50LmlkXG4gICAgICAgICAgICA6IGZpcnN0SXQ/Lmluc2VydEFuY2hvcktleSB8fCBmaXJzdE1vbWVudElkXG4gICAgICB9IGVsc2UgaWYgKHNlcUlkeCA+PSAwICYmIHNlcUlkeCA8IHQuZXhwYW5kZWRJdGVtcy5sZW5ndGgpIHtcbiAgICAgICAgaWYgKG5leHRJdGVtKSB7XG4gICAgICAgICAgY2FuSW5zZXJ0QWZ0ZXIgPVxuICAgICAgICAgICAgbmV4dEl0ZW0uaXRlbVR5cGUgPT09ICdtb21lbnQnID8gbmV4dEl0ZW0ubW9tZW50LmlkIDogbmV4dEl0ZW0uaW5zZXJ0QW5jaG9yS2V5XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY2FuSW5zZXJ0QWZ0ZXIgPSAnRU5EJ1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICghaXRlbSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGtleTogYCR7dC5pbnRlcnZpZXcuaWR9X3JlbF8ke3JlbElkeH1gLFxuICAgICAgICAgIHJlbEluZGV4OiByZWxJZHgsXG4gICAgICAgICAgc2xvdFR5cGU6ICdwYXNzaXZlLWVtcHR5JyxcbiAgICAgICAgICBtb21lbnQ6IG51bGwsXG4gICAgICAgICAgaXNQaXZvdE1hdGNoOiBmYWxzZSxcbiAgICAgICAgICBjYW5JbnNlcnRCZWZvcmUsXG4gICAgICAgICAgY2FuSW5zZXJ0QWZ0ZXJcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoaXRlbS5pdGVtVHlwZSA9PT0gJ21hbnVhbC1nYXAnKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAga2V5OiBgJHt0LmludGVydmlldy5pZH1fZ2FwXyR7aXRlbS5nYXBJZH1gLFxuICAgICAgICAgIHJlbEluZGV4OiByZWxJZHgsXG4gICAgICAgICAgc2xvdFR5cGU6ICdtYW51YWwtZ2FwJyxcbiAgICAgICAgICBnYXBJZDogaXRlbS5nYXBJZCxcbiAgICAgICAgICBpbnNlcnRBbmNob3JLZXk6IGl0ZW0uaW5zZXJ0QW5jaG9yS2V5LFxuICAgICAgICAgIG1vbWVudDogbnVsbCxcbiAgICAgICAgICBpc1Bpdm90TWF0Y2g6IGZhbHNlLFxuICAgICAgICAgIGNhbkluc2VydEJlZm9yZSxcbiAgICAgICAgICBjYW5JbnNlcnRBZnRlclxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIGtleTogYCR7dC5pbnRlcnZpZXcuaWR9X21vbV8ke2l0ZW0ubW9tZW50LmlkfWAsXG4gICAgICAgIHJlbEluZGV4OiByZWxJZHgsXG4gICAgICAgIHNsb3RUeXBlOiAnbW9tZW50JyxcbiAgICAgICAgbW9tZW50OiBpdGVtLm1vbWVudCxcbiAgICAgICAgaXNQaXZvdE1hdGNoOlxuICAgICAgICAgIHBpdm90SWQgIT09IE5PX1BJVk9UX0lEICYmXG4gICAgICAgICAgcmVsSWR4ID09PSAwICYmXG4gICAgICAgICAgbW9tZW50TWF0Y2hlc1Bpdm90KGl0ZW0ubW9tZW50LCBwaXZvdElkLCBnZGNNYXApLFxuICAgICAgICBjYW5JbnNlcnRCZWZvcmUsXG4gICAgICAgIGNhbkluc2VydEFmdGVyXG4gICAgICB9XG4gICAgfSlcblxuICAgIHJldHVybiB7XG4gICAgICBpbnRlcnZpZXc6IHQuaW50ZXJ2aWV3LFxuICAgICAgbWFjcm9Nb21lbnQ6IHQubWFjcm9Nb21lbnQsXG4gICAgICBzZXF1ZW5jZU1vbWVudHM6IHQuc2VxdWVuY2VNb21lbnRzLFxuICAgICAgYWxsTW9tZW50c0ZsYXQ6IHQuYWxsTW9tZW50c0ZsYXQsXG4gICAgICBvcmlnaW5hbE9yZGVyOiB0Lm9yaWdpbmFsT3JkZXIsXG4gICAgICBtYW51YWxHYXBzQ291bnQ6IHQubWFudWFsR2Fwc0NvdW50LFxuICAgICAgaGFzUGl2b3Q6IHQuaGFzUGl2b3QsXG4gICAgICBwaXZvdElkeDogdC5waXZvdElkeCxcbiAgICAgIHNsb3RzXG4gICAgfVxuICB9KVxuXG4gIGNvbnN0IGNvbHVtbnM6IEFsaWduZWRDb2x1bW5bXSA9IHJlbEluZGljZXMubWFwKChyZWxJZHgpID0+IHtcbiAgICBjb25zdCBtb21lbnRzQXRDb2wgPSB0cmFja3NXaXRoU2xvdHNcbiAgICAgIC5tYXAoKHQpID0+IHQuc2xvdHMuZmluZCgocykgPT4gcy5yZWxJbmRleCA9PT0gcmVsSWR4KT8ubW9tZW50ID8/IG51bGwpXG4gICAgICAuZmlsdGVyKChtKTogbSBpcyBQYXJzZWRNb21lbnQgPT4gbSAhPT0gbnVsbClcblxuICAgIGNvbnN0IGlzUGl2b3RDb2wgPSBwaXZvdElkICE9PSBOT19QSVZPVF9JRCAmJiByZWxJZHggPT09IDBcbiAgICBjb25zdCBoaWVyYXJjaHlSb3dzID0gYnVpbGRSdWxlckNvbHVtbkhpZXJhcmNoeShcbiAgICAgIG1vbWVudHNBdENvbCxcbiAgICAgIGdkY1Jvb3RzLFxuICAgICAgZ2RjTWFwLFxuICAgICAgaXNQaXZvdENvbCxcbiAgICAgIHBpdm90SWRcbiAgICApXG4gICAgY29uc3QgdW5jYXRlZ29yaXplZENvdW50ID0gbW9tZW50c0F0Q29sLmZpbHRlcigobSkgPT4gIW0uZ2RjKS5sZW5ndGhcblxuICAgIHJldHVybiB7XG4gICAgICByZWxJbmRleDogcmVsSWR4LFxuICAgICAgaXNQaXZvdDogaXNQaXZvdENvbCxcbiAgICAgIG1vbWVudHNDb3VudDogbW9tZW50c0F0Q29sLmxlbmd0aCxcbiAgICAgIGhpZXJhcmNoeVJvd3MsXG4gICAgICB1bmNhdGVnb3JpemVkQ291bnRcbiAgICB9XG4gIH0pXG5cbiAgcmV0dXJuIHtcbiAgICBjb2x1bW5zLFxuICAgIHRyYWNrczogdHJhY2tzV2l0aFNsb3RzXG4gIH1cbn1cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFJlbmRlcnMgYSBzaW5nbGUgzrxQTVQgc3BlY2lmaWMgbW9tZW50IGJveCBpbnNpZGUgdGhlIFNlcXVlbmNlIEFsaWdubWVudCBncmlkOlxuICAgIC0gVG9wIEdEQyBiYW5uZXIgKG9yIFVuYXNzaWduZWQgZGFzaGVkIGJhbm5lcikgd2l0aCBvcHRpb25hbCBQaXZvdCBiYWRnZVxuICAgIC0gTW9tZW50IG5hbWUgJiB2ZXJiYXRpbXMgKGRlc2NyaXB0ZW1zKVxuICAgIC0gQ29sbGFwc2libGUgbWluaSBzeW5jaHJvbmljIHRyZWUgKG9yIGNvbXBhY3QgYm90dG9tIHN1bW1hcnkgYmFyKVxuICAgIC0gTmVzdGVkIGNoaWxkIHN1Yi1tb21lbnRzXG4gIC0tPlxuICA8ZGl2XG4gICAgY2xhc3M9XCJtb21lbnQtY2FyZC13cmFwcGVyXCJcbiAgICA6Y2xhc3M9XCJ7ICdpcy1nZGMtZHJvcC10YXJnZXQnOiBpc0dkY0Ryb3BUYXJnZXQgfVwiXG4gICAgQGRyYWdlbnRlcj1cIm9uRHJhZ0VudGVyXCJcbiAgICBAZHJhZ292ZXI9XCJvbkRyYWdPdmVyXCJcbiAgICBAZHJhZ2xlYXZlPVwib25EcmFnTGVhdmVcIlxuICAgIEBkcm9wPVwib25Ecm9wXCJcbiAgPlxuICAgIDxEaWFjaHJvbmljTW9tZW50QmFubmVyXG4gICAgICA6Z2RjPVwibW9tZW50LmdkY1wiXG4gICAgICA6Z2RjLW1ldGE9XCJnZGNNZXRhXCJcbiAgICAgIDpnZGMtcm9vdHM9XCJnZGNSb290c1wiXG4gICAgICA6Z2RjLW1hcD1cImdkY01hcFwiXG4gICAgICA6aXMtcGl2b3QtbWF0Y2g9XCJpc1Bpdm90TWF0Y2hcIlxuICAgICAgQHJlbW92ZT1cImVtaXQoJ3JlbW92ZUdkYycsIG1vbWVudClcIlxuICAgICAgQHNlbGVjdC1nZGM9XCJlbWl0KCdzZWxlY3RHZGMnLCBtb21lbnQsICRldmVudClcIlxuICAgICAgQGNyZWF0ZS1yb290LWdkYz1cImVtaXQoJ2NyZWF0ZVJvb3RHZGMnLCBtb21lbnQpXCJcbiAgICAvPlxuXG4gICAgPGRpdlxuICAgICAgY2xhc3M9XCJ1cG10LW1vbWVudFwiXG4gICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgIHRyYW5zaXRpb25hbDogbW9tZW50LmlzVHJhbnNpdGlvbmFsLFxuICAgICAgICAnaXMtcGl2b3QtbWF0Y2gnOiBpc1Bpdm90TWF0Y2gsXG4gICAgICAgICdpcy1nZGMtaGlnaGxpZ2h0ZWQnOiBpc01vbWVudEhpZ2hsaWdodGVkXG4gICAgICB9XCJcbiAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBib3hCYWNrZ3JvdW5kIH1cIlxuICAgID5cbiAgICAgIDxkaXYgY2xhc3M9XCJ1cG10LW1vbWVudC1oZWFkZXJcIj5cbiAgICAgICAgPHNwYW4+4oiSPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInVwbXQtYm94LWljb24gZC1vdXRsaW5lXCI+RDwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJtb21lbnQtdGl0bGUtdGV4dFwiIDp0aXRsZT1cIm1vbWVudC5uYW1lXCI+e3sgbW9tZW50Lm5hbWUgfX08L3NwYW4+XG4gICAgICAgIDxzcGFuXG4gICAgICAgICAgdi1pZj1cIm1vbWVudC5nZGNcIlxuICAgICAgICAgIGNsYXNzPVwidXBtdC1ib3gtaWNvbiBkLWZpbGxlZFwiXG4gICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdkY01ldGEuYmFkZ2VCZyB9XCJcbiAgICAgICAgICA6dGl0bGU9XCJtb21lbnQuZ2RjLmZ1bGxOYW1lXCJcbiAgICAgICAgPlxuICAgICAgICAgIERcbiAgICAgICAgPC9zcGFuPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gVmVyYmF0aW1zIChEZXNjcmlwdGVtcykgLS0+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtaWY9XCJzaG93RGVzY3JpcHRlbXMgJiYgbW9tZW50LmRlc2NyaXB0ZW1zLmxlbmd0aFwiXG4gICAgICAgIGNsYXNzPVwidXBtdC1tb21lbnQtZGVzY3JpcHRlbXNcIlxuICAgICAgPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgdi1mb3I9XCJkIGluIHZpc2libGVEZXNjcmlwdGVtc1wiXG4gICAgICAgICAgOmtleT1cImQuaWRcIlxuICAgICAgICAgIGNsYXNzPVwiZGVzY3JpcHRlbS1saW5lXCJcbiAgICAgICAgICA6dGl0bGU9XCJkLnRleHRcIlxuICAgICAgICA+XG4gICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWZvcm1hdC1xdW90ZS1vcGVuXCIgc2l6ZT1cIjEycHhcIiBjb2xvcj1cImdyZXktOVwiIC8+XG4gICAgICAgICAgPHNwYW4+e3sgdHJ1bmNhdGVUZXh0KGQudGV4dCwgc2hvd1N5bmNocm9uaWMgPyA2OCA6IDQ4KSB9fTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBTdGFuZGFsb25lIE1pbmkgU3luY2hyb25pYyBHcmFwaCAoYmFybGVzcyBTVkcgbWluaWF0dXJlLCBpZGVudGljYWwgYXQgZXZlcnkgaGllcmFyY2h5IGxldmVsKSAtLT5cbiAgICAgIDxkaXZcbiAgICAgICAgdi1pZj1cInNob3dTeW5jaHJvbmljICYmIHN5bmNHcmFwaERhdGEgJiYgc3luY0dyYXBoRGF0YS5ub2Rlcy5sZW5ndGggPiAwXCJcbiAgICAgICAgY2xhc3M9XCJtb21lbnQtc3ZnLW1pbmktc2xvdFwiXG4gICAgICA+XG4gICAgICAgIDxTeW5jaHJvbmljU3ZnTWluaVByZXZpZXdcbiAgICAgICAgICA6ZGF0YT1cInN5bmNHcmFwaERhdGFcIlxuICAgICAgICAgIDpub3RhdGlvbj1cInN5bmNocm9uaWNOb3RhdGlvbiA/PyAndW1sJ1wiXG4gICAgICAgICAgOm1heC1oZWlnaHQ9XCI5NlwiXG4gICAgICAgICAgZnJhbWVkXG4gICAgICAgIC8+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBOZXN0ZWQgU3ViLW1vbWVudHMgKGFsd2F5cyB2aXNpYmxlIHJlZ2FyZGxlc3Mgb2Ygc3luY2hyb25pYyBtaW5pLXRyZWUgdG9nZ2xlKSAtLT5cbiAgICAgIDxkaXZcbiAgICAgICAgdi1pZj1cIm1vbWVudC5jaGlsZHJlbi5sZW5ndGhcIlxuICAgICAgICBjbGFzcz1cIm5lc3RlZC1jaGlsZHJlbi1yb3dcIlxuICAgICAgPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgdi1mb3I9XCJzdWIgaW4gbW9tZW50LmNoaWxkcmVuXCJcbiAgICAgICAgICA6a2V5PVwic3ViLmlkXCJcbiAgICAgICAgICBjbGFzcz1cIm5lc3RlZC1jaGlsZC1tb21lbnRcIlxuICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWdkYy1oaWdobGlnaHRlZCc6IEJvb2xlYW4oaGlnaGxpZ2h0ZWRHZGNJZCAmJiBzdWIuZ2RjPy5pZCA9PT0gaGlnaGxpZ2h0ZWRHZGNJZCkgfVwiXG4gICAgICAgID5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibmVzdGVkLWNoaWxkLXRpdGxlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInVwbXQtYm94LWljb24gZC1vdXRsaW5lIG1pbmktZFwiPkQ8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj57eyBzdWIubmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWlmPVwic2hvd0Rlc2NyaXB0ZW1zICYmIHN1Yi5kZXNjcmlwdGVtcy5sZW5ndGhcIlxuICAgICAgICAgICAgY2xhc3M9XCJuZXN0ZWQtY2hpbGQtdmVyYmF0aW1cIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIOKdnSB7eyB0cnVuY2F0ZVRleHQoc3ViLmRlc2NyaXB0ZW1zWzBdPy50ZXh0IHx8ICcnLCA1NSkgfX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWlmPVwic2hvd1N5bmNocm9uaWMgJiYgc3luY0dyYXBoc0J5TW9tZW50Py5bc3ViLmlkXT8ubm9kZXMubGVuZ3RoXCJcbiAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LXN2Zy1taW5pLXNsb3RcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxTeW5jaHJvbmljU3ZnTWluaVByZXZpZXdcbiAgICAgICAgICAgICAgOmRhdGE9XCJzeW5jR3JhcGhzQnlNb21lbnRbc3ViLmlkXSFcIlxuICAgICAgICAgICAgICA6bm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb24gPz8gJ3VtbCdcIlxuICAgICAgICAgICAgICA6bWF4LWhlaWdodD1cIjY0XCJcbiAgICAgICAgICAgICAgZnJhbWVkXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdHJ1bmNhdGVUZXh0IH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvZ2RjVHJlZSdcbmltcG9ydCB0eXBlIHsgR2RjTm9kZSwgR2RjVmlzdWFsTWV0YSwgUGFyc2VkTW9tZW50IH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNHcmFwaERhdGEsIFN5bmNocm9uaWNOb3RhdGlvbiB9IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5pbXBvcnQgU3luY2hyb25pY1N2Z01pbmlQcmV2aWV3IGZyb20gJ3NyYy9jb21wb25lbnRzL3N5bmNocm9uaWNHcmFwaC9TeW5jaHJvbmljU3ZnTWluaVByZXZpZXcudnVlJ1xuaW1wb3J0IERpYWNocm9uaWNNb21lbnRCYW5uZXIgZnJvbSAnLi9EaWFjaHJvbmljTW9tZW50QmFubmVyLnZ1ZSdcblxuY29uc3QgR0RDX01JTUVfVFlQRSA9ICd1cG10L2dlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnknXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnQWxpZ25tZW50TW9tZW50Q2FyZCdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogU3BlY2lmaWMgbW9tZW50IHJlbmRlcmVkIGluIHRoaXMgc2xvdC4gKi9cbiAgbW9tZW50OiBQYXJzZWRNb21lbnRcbiAgLyoqIFZpc3VhbCBwYWxldHRlIGRlcml2ZWQgZm9yIHRoZSBtb21lbnQncyBHREMuICovXG4gIGdkY01ldGE6IEdkY1Zpc3VhbE1ldGFcbiAgLyoqIFByb2plY3Qgcm9vdCBHREMgdHJlZSBub2RlcyAoZm9yIGhpZXJhcmNoaWNhbCBhc3NpZ25tZW50IG1lbnUpLiAqL1xuICBnZGNSb290czogR2RjTm9kZVtdXG4gIC8qKiBQcm9qZWN0IEdEQyBsb29rdXAgbWFwIChmb3IgbW9kZWwgY29sb3JzIGluc2lkZSBwaWNrZXIpLiAqL1xuICBnZGNNYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+XG4gIC8qKiBXaGV0aGVyIHRoaXMgbW9tZW50IG1hdGNoZXMgdGhlIGFjdGl2ZSBhbGlnbm1lbnQgcGl2b3QgYXQgzpR0ID0gMC4gKi9cbiAgaXNQaXZvdE1hdGNoOiBib29sZWFuXG4gIC8qKiBBY3RpdmUgY29sb3JpbmcgbW9kZSAoJ2dkYycgb3IgJ21vbWVudCcpLiAqL1xuICBjb2xvck1vZGU6ICdnZGMnIHwgJ21vbWVudCdcbiAgLyoqIFdoZXRoZXIgdmVyYmF0aW0gZGVzY3JpcHRlbXMgYXJlIGRpc3BsYXllZCBpbnNpZGUgbW9tZW50IGJveGVzLiAqL1xuICBzaG93RGVzY3JpcHRlbXM6IGJvb2xlYW5cbiAgLyoqIFdoZXRoZXIgc3luY2hyb25pYyBtaW5pLXRyZWVzIGFyZSBleHBhbmRlZC4gKi9cbiAgc2hvd1N5bmNocm9uaWM6IGJvb2xlYW5cbiAgLyoqIE9wdGlvbmFsIFNWRyBzeW5jaHJvbmljIGdyYXBoIGRhdGEgZm9yIHRoaXMgbW9tZW50LiAqL1xuICBzeW5jR3JhcGhEYXRhPzogU3luY2hyb25pY0dyYXBoRGF0YSB8IG51bGwgfCB1bmRlZmluZWRcbiAgLyoqIE9wdGlvbmFsIGxvb2t1cCBvZiBTVkcgc3luY2hyb25pYyBncmFwaHMgYnkgbW9tZW50IElEIChmb3IgbmVzdGVkIHN1Yi1tb21lbnRzKS4gKi9cbiAgc3luY0dyYXBoc0J5TW9tZW50PzogUmVjb3JkPHN0cmluZywgU3luY2hyb25pY0dyYXBoRGF0YT4gfCB1bmRlZmluZWRcbiAgLyoqIEFjdGl2ZSBTVkcgcmVsYXRpb24gbm90YXRpb24gKFVNTCB2cyBIaXN0b3JpYykuICovXG4gIHN5bmNocm9uaWNOb3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvbiB8IHVuZGVmaW5lZFxuICAvKiogT3B0aW9uYWwgR0RDIElEIGhpZ2hsaWdodGVkIGZyb20gdGhlIGxlZnQgc2lkZWJhciBjb3VudCBwaWxsLiAqL1xuICBoaWdobGlnaHRlZEdkY0lkPzogc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZFxufT4oKVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3RvZ2dsZVN5bmNocm9uaWMnLCBuZXh0U3RhdGU6IGJvb2xlYW4pOiB2b2lkXG4gIChlOiAnZHJvcEdkYycsIG1vbWVudDogUGFyc2VkTW9tZW50LCBjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAncmVtb3ZlR2RjJywgbW9tZW50OiBQYXJzZWRNb21lbnQpOiB2b2lkXG4gIChlOiAnc2VsZWN0R2RjJywgbW9tZW50OiBQYXJzZWRNb21lbnQsIGNhdGVnb3J5SWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdjcmVhdGVSb290R2RjJywgbW9tZW50OiBQYXJzZWRNb21lbnQpOiB2b2lkXG59PigpXG5cbmNvbnN0IGRyYWdEZXB0aCA9IHJlZigwKVxuY29uc3QgaXNHZGNEcm9wVGFyZ2V0ID0gcmVmKGZhbHNlKVxuXG5mdW5jdGlvbiBpc0dkY0RyYWdFdmVudCAoZXZlbnQ6IERyYWdFdmVudCk6IGJvb2xlYW4ge1xuICBjb25zdCB0eXBlcyA9IGV2ZW50LmRhdGFUcmFuc2Zlcj8udHlwZXNcbiAgaWYgKCF0eXBlcykgcmV0dXJuIGZhbHNlXG4gIHJldHVybiBBcnJheS5mcm9tKHR5cGVzKS5pbmNsdWRlcyhHRENfTUlNRV9UWVBFKVxufVxuXG5mdW5jdGlvbiBvbkRyYWdFbnRlciAoZXZlbnQ6IERyYWdFdmVudCk6IHZvaWQge1xuICBpZiAoIWlzR2RjRHJhZ0V2ZW50KGV2ZW50KSkgcmV0dXJuXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgZHJhZ0RlcHRoLnZhbHVlICs9IDFcbiAgaXNHZGNEcm9wVGFyZ2V0LnZhbHVlID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBvbkRyYWdPdmVyIChldmVudDogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGlmICghaXNHZGNEcmFnRXZlbnQoZXZlbnQpKSByZXR1cm5cbiAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICBpZiAoZXZlbnQuZGF0YVRyYW5zZmVyKSB7XG4gICAgZXZlbnQuZGF0YVRyYW5zZmVyLmRyb3BFZmZlY3QgPSAnY29weSdcbiAgfVxuICBpc0dkY0Ryb3BUYXJnZXQudmFsdWUgPSB0cnVlXG59XG5cbmZ1bmN0aW9uIG9uRHJhZ0xlYXZlIChldmVudDogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGlmICghaXNHZGNEcm9wVGFyZ2V0LnZhbHVlKSByZXR1cm5cbiAgaWYgKCFpc0dkY0RyYWdFdmVudChldmVudCkpIHJldHVyblxuICBkcmFnRGVwdGgudmFsdWUgPSBNYXRoLm1heCgwLCBkcmFnRGVwdGgudmFsdWUgLSAxKVxuICBpZiAoZHJhZ0RlcHRoLnZhbHVlID09PSAwKSB7XG4gICAgaXNHZGNEcm9wVGFyZ2V0LnZhbHVlID0gZmFsc2VcbiAgfVxufVxuXG5mdW5jdGlvbiBvbkRyb3AgKGV2ZW50OiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgZHJhZ0RlcHRoLnZhbHVlID0gMFxuICBpc0dkY0Ryb3BUYXJnZXQudmFsdWUgPSBmYWxzZVxuICBjb25zdCBjYXRlZ29yeUlkID0gZXZlbnQuZGF0YVRyYW5zZmVyPy5nZXREYXRhKEdEQ19NSU1FX1RZUEUpXG4gIGlmICghY2F0ZWdvcnlJZCkgcmV0dXJuXG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgZW1pdCgnZHJvcEdkYycsIHByb3BzLm1vbWVudCwgY2F0ZWdvcnlJZClcbn1cblxuY29uc3QgdmlzaWJsZURlc2NyaXB0ZW1zID0gY29tcHV0ZWQoKCkgPT5cbiAgcHJvcHMuc2hvd1N5bmNocm9uaWMgPyBwcm9wcy5tb21lbnQuZGVzY3JpcHRlbXMgOiBwcm9wcy5tb21lbnQuZGVzY3JpcHRlbXMuc2xpY2UoMCwgMSlcbilcblxuY29uc3QgaXNNb21lbnRIaWdobGlnaHRlZCA9IGNvbXB1dGVkKCgpID0+XG4gIEJvb2xlYW4ocHJvcHMuaGlnaGxpZ2h0ZWRHZGNJZCAmJiBwcm9wcy5tb21lbnQuZ2RjPy5pZCA9PT0gcHJvcHMuaGlnaGxpZ2h0ZWRHZGNJZClcbilcblxuY29uc3QgYm94QmFja2dyb3VuZCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgaWYgKHByb3BzLm1vbWVudC5pc1RyYW5zaXRpb25hbCkgcmV0dXJuICcjYmJiYmJiJ1xuICBpZiAocHJvcHMuY29sb3JNb2RlID09PSAnbW9tZW50Jykge1xuICAgIHJldHVybiBwcm9wcy5tb21lbnQuY29sb3IgfHwgJyNmZmZmZmYnXG4gIH1cbiAgaWYgKHByb3BzLm1vbWVudC5nZGMpIHtcbiAgICByZXR1cm4gcHJvcHMuZ2RjTWV0YS5tb21lbnRCZyB8fCAnI2ZmZmZmZidcbiAgfVxuICByZXR1cm4gcHJvcHMubW9tZW50LmNvbG9yIHx8ICcjZmZmZmZmJ1xufSlcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLm1vbWVudC1jYXJkLXdyYXBwZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBmbGV4OiAxO1xuICBtaW4taGVpZ2h0OiAwO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIHRyYW5zaXRpb246IGJveC1zaGFkb3cgMC4xMnMsIG91dGxpbmUgMC4xMnM7XG59XG5cbi5tb21lbnQtY2FyZC13cmFwcGVyLmlzLWdkYy1kcm9wLXRhcmdldCB7XG4gIG91dGxpbmU6IDJweCBkYXNoZWQgIzE5NzZkMjtcbiAgb3V0bGluZS1vZmZzZXQ6IDJweDtcbiAgYm94LXNoYWRvdzogMCAwIDAgNHB4IHJnYmEoMjUsIDExOCwgMjEwLCAwLjE2KTtcbn1cblxuLnVwbXQtYm94LWljb24ge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHdpZHRoOiAxNHB4O1xuICBoZWlnaHQ6IDE0cHg7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgZmxleC1zaHJpbms6IDA7XG4gIGxpbmUtaGVpZ2h0OiAxO1xufVxuXG4udXBtdC1ib3gtaWNvbi5kLWZpbGxlZCB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC4yOCk7XG4gIGNvbG9yOiAjZmZmO1xufVxuXG4udXBtdC1ib3gtaWNvbi5kLWZpbGxlZC51bmFzc2lnbmVkLWQge1xuICBiYWNrZ3JvdW5kOiAjNDc1NTY5O1xuICBjb2xvcjogI2ZmZjtcbn1cblxuLnVwbXQtYm94LWljb24uZC1vdXRsaW5lIHtcbiAgYm9yZGVyOiAxLjVweCBzb2xpZCAjMjIyO1xuICBjb2xvcjogIzIyMjtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbn1cblxuLnVwbXQtYm94LWljb24ubWluaS1kIHtcbiAgd2lkdGg6IDExcHg7XG4gIGhlaWdodDogMTFweDtcbiAgZm9udC1zaXplOiA3LjVweDtcbn1cblxuLmdkYy10YWctYmFubmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA1cHg7XG4gIHBhZGRpbmc6IDNweCA2cHg7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAwLCAwLCAwLjI1KTtcbiAgYm9yZGVyLWJvdHRvbTogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogM3B4IDNweCAwIDA7XG4gIHVzZXItc2VsZWN0OiBub25lO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbn1cblxuLmdkYy10YWctYmFubmVyLnVuYXNzaWduZWQge1xuICBiYWNrZ3JvdW5kOiAjZjFmM2Y1O1xuICBjb2xvcjogIzY2NjtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBib3JkZXItc3R5bGU6IGRhc2hlZDtcbn1cblxuLmdkYy1iYW5uZXItbGFiZWwge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgZmxleDogMTtcbn1cblxuLnBpdm90LW1hdGNoLXBpbGwge1xuICBiYWNrZ3JvdW5kOiAjZmVmMDhhO1xuICBjb2xvcjogIzc4MzUwZjtcbiAgZm9udC1zaXplOiA5cHg7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG4gIHBhZGRpbmc6IDAgNHB4O1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uZ2RjLWJhbm5lci1tZW51LWJ0biB7XG4gIG9wYWNpdHk6IDA7XG4gIGNvbG9yOiAjZmZmO1xuICB3aWR0aDogMThweDtcbiAgaGVpZ2h0OiAxOHB4O1xuICBtaW4td2lkdGg6IDE4cHg7XG4gIG1pbi1oZWlnaHQ6IDE4cHg7XG4gIHBhZGRpbmc6IDA7XG4gIGZsZXgtc2hyaW5rOiAwO1xuICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuMTJzIGVhc2U7XG59XG5cbi5nZGMtdGFnLWJhbm5lcjpob3ZlciAuZ2RjLWJhbm5lci1tZW51LWJ0bixcbi5nZGMtdGFnLWJhbm5lcjpmb2N1cy13aXRoaW4gLmdkYy1iYW5uZXItbWVudS1idG4sXG4uZ2RjLXRhZy1iYW5uZXIubWVudS1vcGVuIC5nZGMtYmFubmVyLW1lbnUtYnRuIHtcbiAgb3BhY2l0eTogMTtcbn1cblxuLnVwbXQtbW9tZW50IHtcbiAgYm9yZGVyOiAxcHggc29saWQgIzgwODA4MDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgd2lkdGg6IDEwMCU7XG4gIGZsZXg6IDE7XG4gIG1pbi1oZWlnaHQ6IDcwcHg7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgcGFkZGluZzogM3B4IDVweCA2cHggNXB4O1xuICB0cmFuc2l0aW9uOiBib3gtc2hhZG93IDAuMTVzLCBib3JkZXItY29sb3IgMC4xNXM7XG59XG5cbi51cG10LW1vbWVudDpob3ZlciB7XG4gIGJveC1zaGFkb3c6IDAgM3B4IDEwcHggcmdiYSgwLCAwLCAwLCAwLjE0KTtcbn1cblxuLnVwbXQtbW9tZW50LmlzLXBpdm90LW1hdGNoIHtcbiAgYm9yZGVyOiAyLjVweCBzb2xpZCAjZDk3NzA2ICFpbXBvcnRhbnQ7XG4gIGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDIxNywgMTE5LCA2LCAwLjI4KTtcbn1cblxuLnVwbXQtbW9tZW50LmlzLWdkYy1oaWdobGlnaHRlZCxcbi5uZXN0ZWQtY2hpbGQtbW9tZW50LmlzLWdkYy1oaWdobGlnaHRlZCB7XG4gIG91dGxpbmU6IDNweCBzb2xpZCAjZmFjYzE1O1xuICBvdXRsaW5lLW9mZnNldDogMXB4O1xuICBib3gtc2hhZG93OiAwIDAgMCA2cHggcmdiYSgyNTAsIDIwNCwgMjEsIDAuMzYpO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHotaW5kZXg6IDY7XG59XG5cbi51cG10LW1vbWVudC50cmFuc2l0aW9uYWwge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjYmJiICFpbXBvcnRhbnQ7XG59XG5cbi51cG10LW1vbWVudC50cmFuc2l0aW9uYWw6OmFmdGVyIHtcbiAgY29udGVudDogJyAnO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGxlZnQ6IGNhbGMoNTAlIC0gN3B4KTtcbiAgdG9wOiAxMDAlO1xuICBoZWlnaHQ6IDE2cHg7XG4gIHdpZHRoOiAxNHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjYmJiO1xuICB6LWluZGV4OiAyO1xufVxuXG4udXBtdC1tb21lbnQtaGVhZGVyIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgZ2FwOiA0cHg7XG4gIHBhZGRpbmc6IDJweCAycHggNHB4IDJweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IGRvdHRlZCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIG1hcmdpbi1ib3R0b206IDRweDtcbn1cblxuLm1vbWVudC10aXRsZS10ZXh0IHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi51cG10LW1vbWVudC1kZXNjcmlwdGVtcyB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgbGluZS1oZWlnaHQ6IDEuMztcbiAgY29sb3I6ICMxMTE7XG4gIG1hcmdpbi1ib3R0b206IDVweDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAzcHg7XG59XG5cbi5kZXNjcmlwdGVtLWxpbmUge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgZ2FwOiAzcHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC42KTtcbiAgcGFkZGluZzogMnB4IDRweDtcbiAgYm9yZGVyLXJhZGl1czogMnB4O1xufVxuXG4uc3NtLW1pbmktdHJlZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMnB4O1xuICBwYWRkaW5nOiA0cHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC40NSk7XG4gIGJvcmRlci10b3A6IDFweCBkb3R0ZWQgcmdiYSgwLCAwLCAwLCAwLjIpO1xuICBtYXJnaW4tdG9wOiAycHg7XG59XG5cbi5zc20tbWluaS10cmVlLXRvZ2dsZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgZm9udC1zaXplOiA5LjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMzMzQxNTU7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC43OCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwgMCwgMCwgMC4xOCk7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgcGFkZGluZzogMXB4IDVweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbn1cblxuLnNzbS1taW5pLXRyZWUtdG9nZ2xlOmhvdmVyIHtcbiAgYmFja2dyb3VuZDogI2UzZjJmZDtcbiAgYm9yZGVyLWNvbG9yOiAjMTk3NmQyO1xuICBjb2xvcjogIzBkNDdhMTtcbn1cblxuLmNvbXBhY3QtYm90dG9tLWJhciB7XG4gIG1hcmdpbi10b3A6IDJweDtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA0cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG5cbi5jb21wYWN0LXRvZ2dsZSB7XG4gIGZsZXg6IDE7XG59XG5cbi5zc20tYnJhbmNoLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogM3B4O1xuICBmb250LXNpemU6IDkuNXB4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5zc20tY29ubmVjdG9yIHtcbiAgZm9udC1zaXplOiA5cHg7XG4gIGNvbG9yOiAjMzMzO1xufVxuXG4uc3NtLW5vZGUtYm94IHtcbiAgYm9yZGVyOiAxcHggc29saWQgIzAwMDtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjg1KTtcbiAgcGFkZGluZzogMCA0cHg7XG4gIGhlaWdodDogMTVweDtcbiAgbGluZS1oZWlnaHQ6IDEzcHg7XG4gIGZvbnQtc2l6ZTogOXB4O1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgbWF4LXdpZHRoOiA3MnB4O1xufVxuXG4uc3NtLW5vZGUtYm94LmxlYWYge1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4uY29tcGFjdC1zdWJtb21lbnRzLWlubGluZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogM3B4O1xuICBmb250LXNpemU6IDkuNXB4O1xuICBjb2xvcjogIzFlMjkzYjtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjc1KTtcbiAgYm9yZGVyOiAxcHggZGFzaGVkICM2NDc0OGI7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgcGFkZGluZzogMXB4IDRweDtcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLm5lc3RlZC1jaGlsZHJlbi1yb3cge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDRweDtcbiAgbWFyZ2luLXRvcDogNXB4O1xuICBwYWRkaW5nLXRvcDogNHB4O1xuICBib3JkZXItdG9wOiAxcHggZGFzaGVkIHJnYmEoMCwgMCwgMCwgMC4zKTtcbn1cblxuLm5lc3RlZC1jaGlsZC1tb21lbnQge1xuICBib3JkZXI6IDFweCBzb2xpZCAjNjY2O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuODUpO1xuICBwYWRkaW5nOiAzcHggNXB4O1xuICBmb250LXNpemU6IDExcHg7XG59XG5cbi5uZXN0ZWQtY2hpbGQtdGl0bGUge1xuICBmb250LXdlaWdodDogNzAwO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDRweDtcbn1cblxuLm5lc3RlZC1jaGlsZC12ZXJiYXRpbSB7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgY29sb3I6ICMzMzM7XG4gIG1hcmdpbi10b3A6IDJweDtcbn1cblxuLm1vbWVudC1zdmctbWluaS1zbG90IHtcbiAgbWFyZ2luLXRvcDogM3B4O1xufVxuXG4ubmVzdGVkLWNoaWxkLWxlYXZlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgZ2FwOiAycHg7XG4gIG1hcmdpbi10b3A6IDNweDtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBWaWV3IDEg4oCUIFNlcXVlbmNlIEFsaWdubWVudDpcbiAgICAtIFBpdm90IEdEQyBzZWxlY3RvciBncm91cGVkIGR5bmFtaWNhbGx5IGJ5IGhpZXJhcmNoeSBkZXB0aFxuICAgIC0gU3RpY2t5IERlbHRhLXQgcnVsZXIgZGlzcGxheWluZyB0aGUgaW5kdWNlZCBHREMgaGllcmFyY2h5IHBlciBjb2x1bW5cbiAgICAtIFN5bmNocm9uaXplZCBob3Jpem9udGFsIHNjcm9sbCBncmlkIHdpdGggcHJpb3JpdHkgc29ydGluZyBvZiBwaXZvdC1tYXRjaGluZ1xuICAgICAgaW50ZXJ2aWV3cyBhdCB0aGUgdG9wXG4gICAgLSBJbnRlcmFjdGl2ZSBtYW51YWwgYWxpZ25tZW50IHNoaWZ0cyAoKyBTaGlmdCkgaW5zZXJ0ZWQgYmV0d2VlbiBtb21lbnRzXG4gICAgLSBVbmlmb3JtIGNvbXBhY3QgYm94IHNpemluZyB3aGVuIHN5bmNocm9uaWMgbWluaS10cmVlcyBhcmUgY2xvc2VkXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwic2VxdWVuY2UtYWxpZ25tZW50LXJvb3QgY29sdW1uIGZpdCBuby13cmFwXCI+XG4gICAgPCEtLSBUb3AgQmFyOiBUaXRsZSArIEludGVydmlldyBGaWx0ZXJzIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlci1iYXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1weC1tZCBxLXB5LXhzIGJnLXdoaXRlXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci1zbVwiPlxuICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxpZ24taG9yaXpvbnRhbC1sZWZ0XCIgY29sb3I9XCJwcmltYXJ5XCIgc2l6ZT1cInNtXCIgLz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMSB0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC50aXRsZScpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPEludGVydmlld0ZpbHRlckJhclxuICAgICAgICA6aW50ZXJ2aWV3cz1cImludGVydmlld1N1bW1hcmllc1wiXG4gICAgICAgIDphY3RpdmUtaWRzPVwiYWN0aXZlSW50ZXJ2aWV3SWRzXCJcbiAgICAgICAgQHRvZ2dsZT1cInRvZ2dsZUludGVydmlld0ZpbHRlclwiXG4gICAgICAgIEByZXNldD1cInJlc2V0SW50ZXJ2aWV3RmlsdGVyc1wiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBDb250ZXh0dWFsIENvbnRyb2xzIFRvb2xiYXIgLS0+XG4gICAgPGRpdiBjbGFzcz1cInZpZXctdG9vbGJhciByb3cgaXRlbXMtY2VudGVyIHEtcHgtbWQgcS1weS14cyBxLWd1dHRlci1zbVwiPlxuICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWF4aXMteC1hcnJvd1wiIHNpemU9XCJ4c1wiIGNvbG9yPVwiZ3JleS04XCIgLz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQucGl2b3RMYWJlbCcpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPHNlbGVjdCB2LW1vZGVsPVwiYWxpZ25tZW50UGl2b3RJZFwiIGNsYXNzPVwidXBtdC1zZWxlY3RcIj5cbiAgICAgICAgICA8b3B0aW9uIDp2YWx1ZT1cIk5PX1BJVk9UX0lEXCI+XG4gICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50Lm5vUGl2b3QnKSB9fVxuICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgIDxvcHRncm91cFxuICAgICAgICAgICAgdi1mb3I9XCJncm91cCBpbiBwaXZvdE9wdGlvbkdyb3Vwc1wiXG4gICAgICAgICAgICA6a2V5PVwiZ3JvdXAuZGVwdGhcIlxuICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5sZXZlbEdyb3VwJywgeyBsZXZlbDogZ3JvdXAuZGVwdGggfSlcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxvcHRpb25cbiAgICAgICAgICAgICAgdi1mb3I9XCJvcHQgaW4gZ3JvdXAub3B0aW9uc1wiXG4gICAgICAgICAgICAgIDprZXk9XCJvcHQuaWRcIlxuICAgICAgICAgICAgICA6dmFsdWU9XCJvcHQuaWRcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICB7eyBvcHQubGFiZWwgfX1cbiAgICAgICAgICAgIDwvb3B0aW9uPlxuICAgICAgICAgIDwvb3B0Z3JvdXA+XG4gICAgICAgIDwvc2VsZWN0PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmNvbG9yTW9kZUxhYmVsJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgICAgdi1tb2RlbD1cImNvbG9yTW9kZVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgdG9nZ2xlLWNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgY29sb3I9XCJ3aGl0ZVwiXG4gICAgICAgICAgdGV4dC1jb2xvcj1cImdyZXktOVwiXG4gICAgICAgICAgOm9wdGlvbnM9XCJjb2xvck1vZGVPcHRpb25zXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8cS1idG5cbiAgICAgICAgdi1pZj1cInRvdGFsTWFudWFsR2FwcyA+IDBcIlxuICAgICAgICBkZW5zZVxuICAgICAgICBvdXRsaW5lXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgaWNvbj1cIm1kaS1yZXN0b3JlXCJcbiAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5yZXNldEdhcHMnLCB7IGNvdW50OiB0b3RhbE1hbnVhbEdhcHMgfSlcIlxuICAgICAgICBAY2xpY2s9XCJjbGVhckFsbE1hbnVhbEdhcHNcIlxuICAgICAgLz5cblxuICAgICAgPHEtc3BhY2UgLz5cblxuICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXItc21cIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTcgZ3Qtc21cIj5cbiAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktcGx1cy1jaXJjbGUtb3V0bGluZVwiIGNvbG9yPVwicHJpbWFyeVwiIHNpemU9XCJ4c1wiIC8+XG4gICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5nYXBIaW50JykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8cS1jaGVja2JveFxuICAgICAgICAgIHYtbW9kZWw9XCJzaG93RGVzY3JpcHRlbXNJbkJveGVzXCJcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5zaG93VmVyYmF0aW1zJylcIlxuICAgICAgICAvPlxuICAgICAgICA8cS1jaGVja2JveFxuICAgICAgICAgIHYtbW9kZWw9XCJzaG93U3luY2hyb25pY0luQm94ZXNcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnNob3dTeW5jaHJvbmljJylcIlxuICAgICAgICAvPlxuICAgICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgICAgdi1pZj1cInNob3dTeW5jaHJvbmljSW5Cb3hlc1wiXG4gICAgICAgICAgdi1tb2RlbD1cInN5bmNocm9uaWNOb3RhdGlvblwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgdG9nZ2xlLWNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgY29sb3I9XCJ3aGl0ZVwiXG4gICAgICAgICAgdGV4dC1jb2xvcj1cImdyZXktOVwiXG4gICAgICAgICAgOm9wdGlvbnM9XCJbXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLm5vdGF0aW9uVW1sJyksIHZhbHVlOiAndW1sJyB9LFxuICAgICAgICAgICAgeyBsYWJlbDogdCgnc3luY2hyb25pY1N2Zy5ub3RhdGlvbkhpc3RvcmljJyksIHZhbHVlOiAnaGlzdG9yaWMnIH1cbiAgICAgICAgICBdXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBFbXB0eSBTdGF0ZSAtLT5cbiAgICA8ZGl2XG4gICAgICB2LWlmPVwiIWFsaWdubWVudFJlc3VsdC50cmFja3MubGVuZ3RoXCJcbiAgICAgIGNsYXNzPVwiY29sIGZsZXggZmxleC1jZW50ZXIgdGV4dC1ncmV5LTYgcS1wYS14bFwiXG4gICAgPlxuICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi5ub0RhdGEnKSB9fVxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBTaGFyZWQgU3luY2hyb25pemVkIEhvcml6b250YWwgU2Nyb2xsZXIgLS0+XG4gICAgPGRpdiB2LWVsc2UgY2xhc3M9XCJhbGlnbm1lbnQtc2hhcmVkLXNjcm9sbGVyIGNvbFwiPlxuICAgICAgPGRpdlxuICAgICAgICBjbGFzcz1cImFsaWdubWVudC1sb2NrZWQtZ3JpZFwiXG4gICAgICAgIDpjbGFzcz1cIntcbiAgICAgICAgICAnY29tcGFjdC1zeW5jLWdyaWQnOiAhc2hvd1N5bmNocm9uaWNJbkJveGVzLFxuICAgICAgICAgICduby12ZXJiYXRpbXMtZ3JpZCc6ICFzaG93U3luY2hyb25pY0luQm94ZXMgJiYgIXNob3dEZXNjcmlwdGVtc0luQm94ZXNcbiAgICAgICAgfVwiXG4gICAgICA+XG4gICAgICAgIDwhLS0gU3RpY2t5IFRvcCBEZWx0YS10IFJ1bGVyIC0tPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2Fub25pY2FsLWFsaWdubWVudC1iYW5kXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhbm9uaWNhbC1jb2xzLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnVsZXItZ3V0dGVyLXNwYWNlclwiIC8+XG4gICAgICAgICAgICA8dGVtcGxhdGVcbiAgICAgICAgICAgICAgdi1mb3I9XCJjb2wgaW4gYWxpZ25tZW50UmVzdWx0LmNvbHVtbnNcIlxuICAgICAgICAgICAgICA6a2V5PVwiYGNvbC1oZHItJHtjb2wucmVsSW5kZXh9YFwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICBjbGFzcz1cImNhbm9uaWNhbC1jb2wtaGVhZGVyXCJcbiAgICAgICAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICAgICAgICAnaXMtcGl2b3QtY29sJzogY29sLmlzUGl2b3QsXG4gICAgICAgICAgICAgICAgICAnaXMtYmVmb3JlLXBpdm90JzogYWxpZ25tZW50UGl2b3RJZCAhPT0gTk9fUElWT1RfSUQgJiYgY29sLnJlbEluZGV4IDwgMCxcbiAgICAgICAgICAgICAgICAgICdpcy1hZnRlci1waXZvdCc6IGFsaWdubWVudFBpdm90SWQgIT09IE5PX1BJVk9UX0lEICYmIGNvbC5yZWxJbmRleCA+IDBcbiAgICAgICAgICAgICAgICB9XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBuby13cmFwIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImRlbHRhLXBpbGxcIlxuICAgICAgICAgICAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICAgICAgICAgICAgJ2lzLXBpdm90JzogY29sLmlzUGl2b3QsXG4gICAgICAgICAgICAgICAgICAgICAgJ2lzLWJlZm9yZSc6IGFsaWdubWVudFBpdm90SWQgIT09IE5PX1BJVk9UX0lEICYmIGNvbC5yZWxJbmRleCA8IDAsXG4gICAgICAgICAgICAgICAgICAgICAgJ2lzLWFmdGVyJzogYWxpZ25tZW50UGl2b3RJZCAhPT0gTk9fUElWT1RfSUQgJiYgY29sLnJlbEluZGV4ID4gMFxuICAgICAgICAgICAgICAgICAgICB9XCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAge3sgZm9ybWF0RGVsdGFMYWJlbChjb2wucmVsSW5kZXgsIGNvbC5pc1Bpdm90KSB9fVxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2wtbW9tZW50cy1jb3VudFwiPlxuICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm1vbWVudHNTaG9ydCcsIHsgY291bnQ6IGNvbC5tb21lbnRzQ291bnQgfSkgfX1cbiAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDwhLS0gSW5kdWNlZCBIaWVyYXJjaGljYWwgVHJlZSBvZiBHRENzIGluIHRoaXMgRGVsdGEtdCBDb2x1bW4gLS0+XG4gICAgICAgICAgICAgICAgPGRpdiB2LWlmPVwiY29sLmhpZXJhcmNoeVJvd3MubGVuZ3RoXCIgY2xhc3M9XCJydWxlci10cmVlLWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJoUm93IGluIGNvbC5oaWVyYXJjaHlSb3dzXCJcbiAgICAgICAgICAgICAgICAgICAgOmtleT1cImhSb3cua2V5XCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJydWxlci10cmVlLXJvd1wiXG4gICAgICAgICAgICAgICAgICAgIDpjbGFzcz1cIntcbiAgICAgICAgICAgICAgICAgICAgICAnaXMtcGFyZW50JzogaFJvdy5kZXB0aCA9PT0gMCxcbiAgICAgICAgICAgICAgICAgICAgICAnaXMtY2hpbGQnOiBoUm93LmRlcHRoID4gMCxcbiAgICAgICAgICAgICAgICAgICAgICAnaXMtZXhhY3QtcGl2b3QnOiBoUm93LmlzRXhhY3RQaXZvdCxcbiAgICAgICAgICAgICAgICAgICAgICAnaXMtcGl2b3QtZGVzY2VuZGFudCc6IGhSb3cuaXNQaXZvdERlc2NlbmRhbnRcbiAgICAgICAgICAgICAgICAgICAgfVwiXG4gICAgICAgICAgICAgICAgICAgIDpzdHlsZT1cInsgcGFkZGluZ0xlZnQ6IGAke2hSb3cuZGVwdGggPiAwID8gKGhSb3cuZGVwdGggLSAxKSAqIDEyICsgNCA6IDR9cHhgIH1cIlxuICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJoUm93LmlzRXhhY3RQaXZvdCA/IGAke2hSb3cuZnVsbE5hbWV9IOKAlCAke3QoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQucGl2b3ROb2RlVG9vbHRpcCcpfWAgOiBoUm93LmZ1bGxOYW1lXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gdi1pZj1cImhSb3cuY29ubmVjdG9yXCIgY2xhc3M9XCJ0cmVlLWJyYW5jaC1nbHlwaFwiPnt7IGhSb3cuY29ubmVjdG9yIH19PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicnVsZXItZC1pY29uXCJcbiAgICAgICAgICAgICAgICAgICAgICA6c3R5bGU9XCJ7IGJhY2tncm91bmRDb2xvcjogZ2V0R2RjTWV0YShoUm93LmdkY0lkKS5iYWRnZUJnIH1cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgRFxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZWxsaXBzaXNcIj57eyBoUm93Lm5hbWUgfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJoUm93LmlzRXhhY3RQaXZvdFwiIGNsYXNzPVwicGl2b3Qtbm9kZS10YWdcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnBpdm90VGFnJykgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiB2LWlmPVwiaFJvdy5kaXJlY3RDb3VudCA+IDBcIiBjbGFzcz1cInJ1bGVyLWRpcmVjdC1jb3VudFwiPlxuICAgICAgICAgICAgICAgICAgICAgICh7eyBoUm93LmRpcmVjdENvdW50IH19KVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDxkaXYgdi1pZj1cImNvbC51bmNhdGVnb3JpemVkQ291bnQgPiAwXCIgY2xhc3M9XCJydWxlci11bmFzc2lnbmVkLW5vdGVcIj5cbiAgICAgICAgICAgICAgICAgIHt7IGNvbC5oaWVyYXJjaHlSb3dzLmxlbmd0aCA/ICcrICcgOiAnJyB9fVxuICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC51bmFzc2lnbmVkTW9tZW50cycsIHsgY291bnQ6IGNvbC51bmNhdGVnb3JpemVkQ291bnQgfSkgfX1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICB2LWlmPVwiIWNvbC5oaWVyYXJjaHlSb3dzLmxlbmd0aCAmJiBjb2wudW5jYXRlZ29yaXplZENvdW50ID09PSAwXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwicnVsZXItZ2FwLW5vdGVcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuYWxpZ25tZW50R2FwTGFiZWwnKSB9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJ1bGVyLWd1dHRlci1zcGFjZXJcIiAvPlxuICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPCEtLSBBbGlnbmVkIEludGVydmlldyBUcmFja3MgLS0+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICB2LWZvcj1cInRyYWNrIGluIGFsaWdubWVudFJlc3VsdC50cmFja3NcIlxuICAgICAgICAgIDprZXk9XCJ0cmFjay5pbnRlcnZpZXcuaWRcIlxuICAgICAgICAgIGNsYXNzPVwiaW50ZXJ2aWV3LXRyYWNrLWNhcmRcIlxuICAgICAgICAgIDpjbGFzcz1cInsgJ25vLXBpdm90LXRyYWNrJzogYWxpZ25tZW50UGl2b3RJZCAhPT0gTk9fUElWT1RfSUQgJiYgIXRyYWNrLmhhc1Bpdm90IH1cIlxuICAgICAgICA+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImludGVydmlldy10cmFjay1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJpbnRlcnZpZXctdHJhY2stc3RpY2t5LWluZm9cIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHMgbm8td3JhcFwiPlxuICAgICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1jb21tZW50LXRleHQtb3V0bGluZVwiIGNvbG9yPVwicHJpbWFyeVwiIHNpemU9XCJ4c1wiIC8+XG4gICAgICAgICAgICAgICAgPHJvdXRlci1saW5rXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImludGVydmlldy1saW5rIHRleHQtd2VpZ2h0LWJvbGRcIlxuICAgICAgICAgICAgICAgICAgOnRvPVwieyBuYW1lOiAncHJvamVjdCcsIHBhcmFtczogeyBwcm9qZWN0SWQgfSwgcXVlcnk6IHsgdGFiOiB0cmFjay5pbnRlcnZpZXcubGFiZWwgfSB9XCJcbiAgICAgICAgICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ub3BlbkludGVydmlldycpXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICB7eyB0cmFjay5pbnRlcnZpZXcubmFtZSB9fVxuICAgICAgICAgICAgICAgIDwvcm91dGVyLWxpbms+XG4gICAgICAgICAgICAgICAgPHNwYW4gdi1pZj1cInRyYWNrLmludGVydmlldy5wYXJ0aWNpcGFudE5hbWVcIiBjbGFzcz1cInRleHQtZ3JleS03XCI+XG4gICAgICAgICAgICAgICAgICDigJQge3sgdHJhY2suaW50ZXJ2aWV3LnBhcnRpY2lwYW50TmFtZSB9fVxuICAgICAgICAgICAgICAgICAgPHNwYW4gdi1pZj1cInRyYWNrLmludGVydmlldy5kYXRlXCI+KHt7IHRyYWNrLmludGVydmlldy5kYXRlIH19KTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTcgcS1tbC14c1wiPlxuICAgICAgICAgICAgICAgICAg4oCiIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQubWFjcm9Nb21lbnRQcmVmaXgnKSB9fVxuICAgICAgICAgICAgICAgICAgPHN0cm9uZz57eyB0cmFjay5tYWNyb01vbWVudC5uYW1lIH19PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktN1wiPlxuICAgICAgICAgICAgICAgICh7eyB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm1vbWVudHNDb3VudCcsIHsgY291bnQ6IHRyYWNrLnNlcXVlbmNlTW9tZW50cy5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cInRyYWNrLm1hbnVhbEdhcHNDb3VudCA+IDBcIj5cbiAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZ2Fwc1N1bW1hcnknLCB7IGNvdW50OiB0cmFjay5tYW51YWxHYXBzQ291bnQgfSkgfX1cbiAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPilcbiAgICAgICAgICAgICAgPC9zcGFuPlxuXG4gICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgdi1pZj1cImFsaWdubWVudFBpdm90SWQgIT09IE5PX1BJVk9UX0lEICYmIHRyYWNrLmhhc1Bpdm90XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInBpdm90LXByZXNlbmNlLWJhZGdlIGhhcy1waXZvdFwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50Lmhhc1Bpdm90QmFkZ2UnKSB9fVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgdi1lbHNlLWlmPVwiYWxpZ25tZW50UGl2b3RJZCAhPT0gTk9fUElWT1RfSUQgJiYgIXRyYWNrLmhhc1Bpdm90XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInBpdm90LXByZXNlbmNlLWJhZGdlIG1pc3NpbmctcGl2b3RcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5taXNzaW5nUGl2b3RCYWRnZScpIH19XG4gICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImludGVydmlldy10cmFjay1ib2R5XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFjcm8tbW9tZW50LWJveFwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWFjcm8tbW9tZW50LWhlYWRlclwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPuKIkjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1hY3JvLWQtb3V0bGluZVwiPkQ8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4+e3sgdHJhY2subWFjcm9Nb21lbnQubmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgdi1pZj1cInRyYWNrLm1hY3JvTW9tZW50LmRlc2NyaXB0ZW1zLmxlbmd0aFwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cIm1hY3JvLW1vbWVudC1kZXNjcmlwdGVtXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICDinZ0ge3sgdHJhY2subWFjcm9Nb21lbnQuZGVzY3JpcHRlbXNbMF0/LnRleHQgfX1cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb21lbnRzLXNlcXVlbmNlLXJvd1wiPlxuICAgICAgICAgICAgICAgIDwhLS0gTGVhZGluZyBHdXR0ZXIgLS0+XG4gICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJzbG90LWluc2VydC1ndXR0ZXJcIlxuICAgICAgICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtYWN0aXZlLWd1dHRlcic6IHRyYWNrLnNsb3RzWzBdPy5jYW5JbnNlcnRCZWZvcmUgIT09IG51bGwgfVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICB2LWlmPVwidHJhY2suc2xvdHNbMF0/LmNhbkluc2VydEJlZm9yZVwiXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImluc2VydC1nYXAtdHJpZ2dlclwiXG4gICAgICAgICAgICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuaW5zZXJ0R2FwVG9vbHRpcCcpXCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiaW5zZXJ0TWFudWFsR2FwKHRyYWNrLmludGVydmlldy5pZCwgdHJhY2suc2xvdHNbMF0uY2FuSW5zZXJ0QmVmb3JlKVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPis8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJpZ2dlci10ZXh0XCI+e3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5pbnNlcnRHYXAnKSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtZm9yPVwic2xvdCBpbiB0cmFjay5zbG90c1wiIDprZXk9XCJzbG90LmtleVwiPlxuICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInVwbXQtbW9tZW50LXNsb3RcIlxuICAgICAgICAgICAgICAgICAgICA6Y2xhc3M9XCJ7ICdwYXNzaXZlLXBhZGRpbmctc2xvdCc6IHNsb3Quc2xvdFR5cGUgPT09ICdwYXNzaXZlLWVtcHR5JyB9XCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPCEtLSBQYXNzaXZlIE91dHNpZGUtU2VxdWVuY2UgUGFkZGluZyAtLT5cbiAgICAgICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtaWY9XCJzbG90LnNsb3RUeXBlID09PSAncGFzc2l2ZS1lbXB0eSdcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQub3V0c2lkZVNlcXVlbmNlJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbHRhOiBzbG90LnJlbEluZGV4ID4gMCA/IGArJHtzbG90LnJlbEluZGV4fWAgOiBgJHtzbG90LnJlbEluZGV4fWBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgICAgICAgICAgIDwhLS0gSW50ZXJhY3RpdmUgTWFudWFsIEdhcCBCbG9jayAtLT5cbiAgICAgICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtZWxzZS1pZj1cInNsb3Quc2xvdFR5cGUgPT09ICdtYW51YWwtZ2FwJyAmJiBzbG90LmdhcElkXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1hbnVhbC1nYXAtY2FyZFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJtYW51YWwtZ2FwLXJlbW92ZS1idG5cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnJlbW92ZUdhcFRvb2x0aXAnKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInJlbW92ZU1hbnVhbEdhcCh0cmFjay5pbnRlcnZpZXcuaWQsIHNsb3QuZ2FwSWQpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgw5dcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICAgICAgICAgICAgICB2LWlmPVwic2hvd1N5bmNocm9uaWNJbkJveGVzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hcnJvdy1leHBhbmQtaG9yaXpvbnRhbFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCIxOHB4XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29sb3I9XCJibHVlLWdyZXktN1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGRcIiBzdHlsZT1cImZvbnQtc2l6ZTogMTFweDtcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5hbGlnbm1lbnRHYXBMYWJlbCcpIH19XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6IDEwcHg7IGNvbG9yOiAjNjQ3NDhiO1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICDOlHQgPSB7eyBzbG90LnJlbEluZGV4ID4gMCA/IGArJHtzbG90LnJlbEluZGV4fWAgOiBzbG90LnJlbEluZGV4IH19XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgdi1pZj1cInNob3dTeW5jaHJvbmljSW5Cb3hlcyAmJiBzbG90Lmluc2VydEFuY2hvcktleVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImdhcC1hZGQtbW9yZS1idG5cIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJpbnNlcnRNYW51YWxHYXAodHJhY2suaW50ZXJ2aWV3LmlkLCBzbG90Lmluc2VydEFuY2hvcktleSlcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmFkZEFub3RoZXJHYXAnKSB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgICAgICAgICAgICAgPCEtLSBTcGVjaWZpYyBNb21lbnQgQm94IC0tPlxuICAgICAgICAgICAgICAgICAgICA8QWxpZ25tZW50TW9tZW50Q2FyZFxuICAgICAgICAgICAgICAgICAgICAgIHYtZWxzZS1pZj1cInNsb3Quc2xvdFR5cGUgPT09ICdtb21lbnQnICYmIHNsb3QubW9tZW50XCJcbiAgICAgICAgICAgICAgICAgICAgICA6bW9tZW50PVwic2xvdC5tb21lbnRcIlxuICAgICAgICAgICAgICAgICAgICAgIDpnZGMtbWV0YT1cImdldEdkY01ldGEoc2xvdC5tb21lbnQuZ2RjPy5pZClcIlxuICAgICAgICAgICAgICAgICAgICAgIDpnZGMtcm9vdHM9XCJnZGNSb290c1wiXG4gICAgICAgICAgICAgICAgICAgICAgOmdkYy1tYXA9XCJnZGNNYXBcIlxuICAgICAgICAgICAgICAgICAgICAgIDppcy1waXZvdC1tYXRjaD1cInNsb3QuaXNQaXZvdE1hdGNoXCJcbiAgICAgICAgICAgICAgICAgICAgICA6Y29sb3ItbW9kZT1cImNvbG9yTW9kZVwiXG4gICAgICAgICAgICAgICAgICAgICAgOnNob3ctZGVzY3JpcHRlbXM9XCJzaG93RGVzY3JpcHRlbXNJbkJveGVzXCJcbiAgICAgICAgICAgICAgICAgICAgICA6c2hvdy1zeW5jaHJvbmljPVwic2hvd1N5bmNocm9uaWNJbkJveGVzXCJcbiAgICAgICAgICAgICAgICAgICAgICA6c3luYy1ncmFwaC1kYXRhPVwic3luY0dyYXBoc0J5TW9tZW50SWRbc2xvdC5tb21lbnQuaWRdID8/IG51bGxcIlxuICAgICAgICAgICAgICAgICAgICAgIDpzeW5jLWdyYXBocy1ieS1tb21lbnQ9XCJzeW5jR3JhcGhzQnlNb21lbnRJZFwiXG4gICAgICAgICAgICAgICAgICAgICAgOnN5bmNocm9uaWMtbm90YXRpb249XCJzeW5jaHJvbmljTm90YXRpb25cIlxuICAgICAgICAgICAgICAgICAgICAgIDpoaWdobGlnaHRlZC1nZGMtaWQ9XCJoaWdobGlnaHRlZEdkY0lkXCJcbiAgICAgICAgICAgICAgICAgICAgICBAdG9nZ2xlLXN5bmNocm9uaWM9XCJzaG93U3luY2hyb25pY0luQm94ZXMgPSAkZXZlbnRcIlxuICAgICAgICAgICAgICAgICAgICAgIEBkcm9wLWdkYz1cIm9uRHJvcEdkY09uTW9tZW50XCJcbiAgICAgICAgICAgICAgICAgICAgICBAcmVtb3ZlLWdkYz1cIm9uUmVtb3ZlR2RjRnJvbU1vbWVudFwiXG4gICAgICAgICAgICAgICAgICAgICAgQHNlbGVjdC1nZGM9XCJvblNlbGVjdEdkY0Zyb21NZW51XCJcbiAgICAgICAgICAgICAgICAgICAgICBAY3JlYXRlLXJvb3QtZ2RjPVwib25DcmVhdGVSb290R2RjRm9yTW9tZW50XCJcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICA8IS0tIFRyYWlsaW5nIEd1dHRlciBhZnRlciBTbG90IC0tPlxuICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInNsb3QtaW5zZXJ0LWd1dHRlclwiXG4gICAgICAgICAgICAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWFjdGl2ZS1ndXR0ZXInOiBzbG90LmNhbkluc2VydEFmdGVyICE9PSBudWxsIH1cIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgdi1pZj1cInNsb3QuY2FuSW5zZXJ0QWZ0ZXJcIlxuICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiaW5zZXJ0LWdhcC10cmlnZ2VyXCJcbiAgICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50Lmluc2VydEdhcFRvb2x0aXAnKVwiXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiaW5zZXJ0TWFudWFsR2FwKHRyYWNrLmludGVydmlldy5pZCwgc2xvdC5jYW5JbnNlcnRBZnRlcilcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHNwYW4+Kzwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyaWdnZXItdGV4dFwiPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuaW5zZXJ0R2FwJykgfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIG9uTW91bnRlZCwgb25Vbm1vdW50ZWQsIHJlYWN0aXZlLCByZWYsIHRvUmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUXVhc2FyIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB7IHVzZURpYWNocm9uaWNIaWdobGlnaHQgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0hpZ2hsaWdodCdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNNdXRhdGlvbnMgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY011dGF0aW9ucydcbmltcG9ydCB7IHVzZURpYWNocm9uaWNQcm9qZWN0RGF0YSB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljUHJvamVjdERhdGEnXG5pbXBvcnQgeyBidWlsZFBpdm90T3B0aW9uR3JvdXBzIH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvZ2RjVHJlZSdcbmltcG9ydCB7XG4gIE5PX1BJVk9UX0lELFxuICBjb21wdXRlU2VxdWVuY2VBbGlnbm1lbnQsXG4gIGNvdW50VG90YWxNYW51YWxHYXBzXG59IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3NlcXVlbmNlQWxpZ25tZW50J1xuaW1wb3J0IHR5cGUgeyBNYW51YWxHYXBzQnlJbnRlcnZpZXcsIFBhcnNlZE1vbWVudCB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3R5cGVzJ1xuaW1wb3J0IHsgYnVpbGRHcmFwaEZyb21TcGVjaWZpY01vZGVsIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC9hZGFwdGVycydcbmltcG9ydCB0eXBlIHsgU3luY2hyb25pY0dyYXBoRGF0YSwgU3luY2hyb25pY05vdGF0aW9uIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcbmltcG9ydCBBbGlnbm1lbnRNb21lbnRDYXJkIGZyb20gJy4vQWxpZ25tZW50TW9tZW50Q2FyZC52dWUnXG5pbXBvcnQgSW50ZXJ2aWV3RmlsdGVyQmFyIGZyb20gJy4vSW50ZXJ2aWV3RmlsdGVyQmFyLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTZXF1ZW5jZUFsaWdubWVudFZpZXcnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0ICRxID0gdXNlUXVhc2FyKClcbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuY29uc3QgeyBoaWdobGlnaHRlZEdkY0lkLCBjbGVhckhpZ2hsaWdodGVkR2RjIH0gPSB1c2VEaWFjaHJvbmljSGlnaGxpZ2h0KClcbmNvbnN0IHtcbiAgYXNzaWduR2RjVG9Nb21lbnQsXG4gIHJlbW92ZUdkY0Zyb21Nb21lbnQsXG4gIHJlcGxhY2VNb21lbnRHZGMsXG4gIGNyZWF0ZUFuZEFzc2lnblJvb3RHZGNcbn0gPSB1c2VEaWFjaHJvbmljTXV0YXRpb25zKClcblxuY29uc3Qge1xuICBnZGNNYXAsXG4gIGdkY1Jvb3RzLFxuICBnZXRHZGNNZXRhLFxuICBwYXJzZWRJbnRlcnZpZXdzLFxuICBhY3RpdmVJbnRlcnZpZXdJZHMsXG4gIGFjdGl2ZVBhcnNlZEludGVydmlld3MsXG4gIHRvZ2dsZUludGVydmlld0ZpbHRlcixcbiAgcmVzZXRJbnRlcnZpZXdGaWx0ZXJzXG59ID0gdXNlRGlhY2hyb25pY1Byb2plY3REYXRhKHRvUmVmKHByb3BzLCAncHJvamVjdElkJykpXG5cbmNvbnN0IGFsaWdubWVudFBpdm90SWQgPSByZWY8c3RyaW5nPihOT19QSVZPVF9JRClcbmNvbnN0IGNvbG9yTW9kZSA9IHJlZjwnZ2RjJyB8ICdtb21lbnQnPignZ2RjJylcbmNvbnN0IHNob3dEZXNjcmlwdGVtc0luQm94ZXMgPSByZWYodHJ1ZSlcbmNvbnN0IHNob3dTeW5jaHJvbmljSW5Cb3hlcyA9IHJlZih0cnVlKVxuY29uc3Qgc3luY2hyb25pY05vdGF0aW9uID0gcmVmPFN5bmNocm9uaWNOb3RhdGlvbj4oJ3VtbCcpXG5cbmNvbnN0IHN5bmNHcmFwaHNCeU1vbWVudElkID0gY29tcHV0ZWQ8UmVjb3JkPHN0cmluZywgU3luY2hyb25pY0dyYXBoRGF0YT4+KCgpID0+IHtcbiAgY29uc3QgZ2VuZXJpY0dyYXBocyA9IHN0b3JlLmdldEdlbmVyaWNTeW5jaHJvbmljR3JhcGhzKHByb3BzLnByb2plY3RJZClcbiAgY29uc3QgYWxsU3NjcyA9IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3JpZXNCeVByb2plY3QocHJvcHMucHJvamVjdElkKVxuICBjb25zdCBjYXRlZ29yaWVzQnlJZCA9IE9iamVjdC5mcm9tRW50cmllcyhhbGxTc2NzLm1hcCgoYykgPT4gW2MuaWQsIGNdKSlcbiAgY29uc3QgbW9kZWxzID0gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljTW9kZWxzKHByb3BzLnByb2plY3RJZClcbiAgY29uc3QgcmVzdWx0OiBSZWNvcmQ8c3RyaW5nLCBTeW5jaHJvbmljR3JhcGhEYXRhPiA9IHt9XG4gIGZvciAoY29uc3QgbW9kZWwgb2YgbW9kZWxzKSB7XG4gICAgaWYgKCFtb2RlbC5tb21lbnRJZCB8fCAhbW9kZWwuY2F0ZWdvcmllcz8ubGVuZ3RoKSBjb250aW51ZVxuICAgIHJlc3VsdFttb2RlbC5tb21lbnRJZF0gPSBidWlsZEdyYXBoRnJvbVNwZWNpZmljTW9kZWwobW9kZWwsIHtcbiAgICAgIHRpdGxlOiBtb2RlbC5tb21lbnQ/Lm5hbWUgfHwgbW9kZWwubmFtZSB8fCBtb2RlbC5pZCxcbiAgICAgIGdlbmVyaWNHcmFwaHMsXG4gICAgICBjYXRlZ29yaWVzQnlJZFxuICAgIH0pXG4gIH1cbiAgcmV0dXJuIHJlc3VsdFxufSlcblxuY29uc3QgbWFudWFsR2Fwc0J5SW50ZXJ2aWV3ID0gcmVhY3RpdmU8TWFudWFsR2Fwc0J5SW50ZXJ2aWV3Pih7fSlcbmxldCBnYXBJZFNlcSA9IDFcblxuY29uc3QgaW50ZXJ2aWV3U3VtbWFyaWVzID0gY29tcHV0ZWQoKCkgPT5cbiAgcGFyc2VkSW50ZXJ2aWV3cy52YWx1ZS5tYXAoKHBpKSA9PiBwaS5pbnRlcnZpZXcpXG4pXG5cbmNvbnN0IHBpdm90T3B0aW9uR3JvdXBzID0gY29tcHV0ZWQoKCkgPT4gYnVpbGRQaXZvdE9wdGlvbkdyb3VwcyhnZGNSb290cy52YWx1ZSkpXG5cbmNvbnN0IGNvbG9yTW9kZU9wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiBbXG4gIHsgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuY29sb3JCeUdkYycpLCB2YWx1ZTogJ2dkYycgfSxcbiAgeyBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5jb2xvckJ5TW9tZW50JyksIHZhbHVlOiAnbW9tZW50JyB9XG5dKVxuXG5jb25zdCB0b3RhbE1hbnVhbEdhcHMgPSBjb21wdXRlZCgoKSA9PiBjb3VudFRvdGFsTWFudWFsR2FwcyhtYW51YWxHYXBzQnlJbnRlcnZpZXcpKVxuXG5jb25zdCBhbGlnbm1lbnRSZXN1bHQgPSBjb21wdXRlZCgoKSA9PlxuICBjb21wdXRlU2VxdWVuY2VBbGlnbm1lbnQoXG4gICAgYWN0aXZlUGFyc2VkSW50ZXJ2aWV3cy52YWx1ZSxcbiAgICBhbGlnbm1lbnRQaXZvdElkLnZhbHVlLFxuICAgIG1hbnVhbEdhcHNCeUludGVydmlldyxcbiAgICBnZGNSb290cy52YWx1ZSxcbiAgICBnZGNNYXAudmFsdWVcbiAgKVxuKVxuXG4vKipcbiAqIEZvcm1hdCB0aGUgcmVsYXRpdmUgdGltZSBjb2x1bW4gcGlsbCBhY2NvcmRpbmcgdG8gd2hldGhlciBhIHBpdm90IGlzIGFjdGl2ZS5cbiAqL1xuZnVuY3Rpb24gZm9ybWF0RGVsdGFMYWJlbCAocmVsSW5kZXg6IG51bWJlciwgaXNQaXZvdDogYm9vbGVhbik6IHN0cmluZyB7XG4gIGlmIChhbGlnbm1lbnRQaXZvdElkLnZhbHVlID09PSBOT19QSVZPVF9JRCkge1xuICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmRlbHRhU3RhcnQnLCB7IGRlbHRhOiByZWxJbmRleCB9KVxuICB9XG4gIGlmIChpc1Bpdm90KSB7XG4gICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZGVsdGFQaXZvdCcpXG4gIH1cbiAgaWYgKHJlbEluZGV4IDwgMCkge1xuICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmRlbHRhQmVmb3JlJywgeyBkZWx0YTogcmVsSW5kZXggfSlcbiAgfVxuICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5kZWx0YUFmdGVyJywgeyBkZWx0YTogcmVsSW5kZXggfSlcbn1cblxuLyoqXG4gKiBJbnNlcnQgYSBtYW51YWwgYWxpZ25tZW50IHNoaWZ0IGJlZm9yZSBhIHNwZWNpZmljIG1vbWVudCAob3IgYXQgYCdFTkQnYCkuXG4gKi9cbmZ1bmN0aW9uIGluc2VydE1hbnVhbEdhcCAoaW50ZXJ2aWV3SWQ6IHN0cmluZywgYW5jaG9yS2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFhbmNob3JLZXkpIHJldHVyblxuICBpZiAoIW1hbnVhbEdhcHNCeUludGVydmlld1tpbnRlcnZpZXdJZF0pIHtcbiAgICBtYW51YWxHYXBzQnlJbnRlcnZpZXdbaW50ZXJ2aWV3SWRdID0ge31cbiAgfVxuICBjb25zdCBpbnRNYXAgPSBtYW51YWxHYXBzQnlJbnRlcnZpZXdbaW50ZXJ2aWV3SWRdXG4gIGlmICghaW50TWFwW2FuY2hvcktleV0pIHtcbiAgICBpbnRNYXBbYW5jaG9yS2V5XSA9IFtdXG4gIH1cbiAgaW50TWFwW2FuY2hvcktleV0ucHVzaChgbWFudWFsX2dhcF8ke2dhcElkU2VxKyt9YClcbn1cblxuLyoqXG4gKiBSZW1vdmUgYSBzcGVjaWZpYyBtYW51YWwgYWxpZ25tZW50IHNoaWZ0IGZyb20gYW4gaW50ZXJ2aWV3IHRyYWNrLlxuICovXG5mdW5jdGlvbiByZW1vdmVNYW51YWxHYXAgKGludGVydmlld0lkOiBzdHJpbmcsIGdhcElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgaW50TWFwID0gbWFudWFsR2Fwc0J5SW50ZXJ2aWV3W2ludGVydmlld0lkXVxuICBpZiAoIWludE1hcCkgcmV0dXJuXG4gIGZvciAoY29uc3QgYW5jaG9yS2V5IG9mIE9iamVjdC5rZXlzKGludE1hcCkpIHtcbiAgICBjb25zdCBhcnIgPSBpbnRNYXBbYW5jaG9yS2V5XVxuICAgIGlmICghYXJyKSBjb250aW51ZVxuICAgIGNvbnN0IGlkeCA9IGFyci5pbmRleE9mKGdhcElkKVxuICAgIGlmIChpZHggPiAtMSkge1xuICAgICAgYXJyLnNwbGljZShpZHgsIDEpXG4gICAgICByZXR1cm5cbiAgICB9XG4gIH1cbn1cblxuLyoqXG4gKiBSZW1vdmUgYWxsIG1hbnVhbCBhbGlnbm1lbnQgc2hpZnRzIGFjcm9zcyBhbGwgaW50ZXJ2aWV3cy5cbiAqL1xuZnVuY3Rpb24gY2xlYXJBbGxNYW51YWxHYXBzICgpOiB2b2lkIHtcbiAgZm9yIChjb25zdCBrIG9mIE9iamVjdC5rZXlzKG1hbnVhbEdhcHNCeUludGVydmlldykpIHtcbiAgICBkZWxldGUgbWFudWFsR2Fwc0J5SW50ZXJ2aWV3W2tdXG4gIH1cbn1cblxuLyoqXG4gKiBIYW5kbGUgZHJvcHBpbmcgYSBHZW5lcmljIERpYWNocm9uaWMgQ2F0ZWdvcnkgZnJvbSB0aGUgbGVmdCBzaWRlYmFyIG9udG8gYVxuICogbW9tZW50IGNhcmQuIEFzc29jaWF0ZXMgaW1tZWRpYXRlbHkgaWYgdGhlIG1vbWVudCBoYXMgbm8gR0RDOyBhc2tzIGZvclxuICogY29uZmlybWF0aW9uIGJlZm9yZSBhdG9taWNhbGx5IHJlcGxhY2luZyB3aGVuIHRoZSBtb21lbnQgYWxyZWFkeSBoYXMgYVxuICogZGlmZmVyZW50IEdEQy4gQWxsIG11dGF0aW9ucyBhcmUgcmVjb3JkZWQgaW4gzrxQTVQncyBVbmRvIC8gUmVkbyBoaXN0b3J5LlxuICovXG5mdW5jdGlvbiBvbkRyb3BHZGNPbk1vbWVudCAobW9tZW50OiBQYXJzZWRNb21lbnQsIGNhdGVnb3J5SWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCB0YXJnZXRHZGMgPSBnZGNNYXAudmFsdWVbY2F0ZWdvcnlJZF1cbiAgaWYgKCF0YXJnZXRHZGMpIHJldHVyblxuXG4gIGlmICghbW9tZW50LmdkYykge1xuICAgIGFzc2lnbkdkY1RvTW9tZW50KGNhdGVnb3J5SWQsIG1vbWVudC5pZClcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZ2RjQXNzaWduZWROb3RpZnknLCB7XG4gICAgICAgIGNhdGVnb3J5OiB0YXJnZXRHZGMubmFtZSxcbiAgICAgICAgbW9tZW50OiBtb21lbnQubmFtZVxuICAgICAgfSksXG4gICAgICB0aW1lb3V0OiAyMjAwXG4gICAgfSlcbiAgICByZXR1cm5cbiAgfVxuXG4gIGlmIChtb21lbnQuZ2RjLmlkID09PSBjYXRlZ29yeUlkKSB7XG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBjdXJyZW50R2RjID0gbW9tZW50LmdkY1xuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnJlcGxhY2VHZGNUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQucmVwbGFjZUdkY01lc3NhZ2UnLCB7XG4gICAgICBtb21lbnQ6IG1vbWVudC5uYW1lLFxuICAgICAgY3VycmVudDogY3VycmVudEdkYy5mdWxsTmFtZSxcbiAgICAgIG5leHQ6IHRhcmdldEdkYy5mdWxsTmFtZVxuICAgIH0pLFxuICAgIGNhbmNlbDogdHJ1ZSxcbiAgICBwZXJzaXN0ZW50OiB0cnVlXG4gIH0pLm9uT2soKCkgPT4ge1xuICAgIGNvbnN0IHJhd01vbWVudCA9IHN0b3JlLmdldE1vbWVudChtb21lbnQuaWQpXG4gICAgY29uc3QgZXhpc3RpbmdJZHMgPSByYXdNb21lbnQ/LmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcz8ubGVuZ3RoXG4gICAgICA/IHJhd01vbWVudC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMubWFwKChnKSA9PiBnLmlkKVxuICAgICAgOiBbY3VycmVudEdkYy5pZF1cbiAgICByZXBsYWNlTW9tZW50R2RjKGV4aXN0aW5nSWRzLCBjYXRlZ29yeUlkLCBtb21lbnQuaWQsIG1vbWVudC5uYW1lLCB0YXJnZXRHZGMubmFtZSlcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuZ2RjUmVwbGFjZWROb3RpZnknLCB7XG4gICAgICAgIG1vbWVudDogbW9tZW50Lm5hbWUsXG4gICAgICAgIGNhdGVnb3J5OiB0YXJnZXRHZGMubmFtZVxuICAgICAgfSksXG4gICAgICB0aW1lb3V0OiAyMjAwXG4gICAgfSlcbiAgfSlcbn1cblxuLyoqXG4gKiBSZW1vdmUgdGhlIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSBjdXJyZW50bHkgYXNzb2NpYXRlZCB3aXRoIGEgbW9tZW50LlxuICogUmVjb3JkZWQgaW4gzrxQTVQncyBuYXRpdmUgVW5kbyAvIFJlZG8gaGlzdG9yeS5cbiAqL1xuZnVuY3Rpb24gb25SZW1vdmVHZGNGcm9tTW9tZW50IChtb21lbnQ6IFBhcnNlZE1vbWVudCk6IHZvaWQge1xuICBpZiAoIW1vbWVudC5nZGMpIHJldHVyblxuICBjb25zdCByZW1vdmVkTmFtZSA9IG1vbWVudC5nZGMubmFtZVxuICByZW1vdmVHZGNGcm9tTW9tZW50KG1vbWVudC5nZGMuaWQsIG1vbWVudC5pZClcbiAgJHEubm90aWZ5KHtcbiAgICB0eXBlOiAnaW5mbycsXG4gICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5nZGNSZW1vdmVkTm90aWZ5Jywge1xuICAgICAgY2F0ZWdvcnk6IHJlbW92ZWROYW1lLFxuICAgICAgbW9tZW50OiBtb21lbnQubmFtZVxuICAgIH0pLFxuICAgIHRpbWVvdXQ6IDIyMDBcbiAgfSlcbn1cblxuLyoqXG4gKiBBc3NpZ24gb3IgcmVwbGFjZSBhIG1vbWVudCdzIEdEQyBkaXJlY3RseSBmcm9tIHRoZSBoaWVyYXJjaGljYWwgYmFubmVyIG1lbnUuXG4gKi9cbmZ1bmN0aW9uIG9uU2VsZWN0R2RjRnJvbU1lbnUgKG1vbWVudDogUGFyc2VkTW9tZW50LCBjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgdGFyZ2V0R2RjID0gZ2RjTWFwLnZhbHVlW2NhdGVnb3J5SWRdXG4gIGlmICghdGFyZ2V0R2RjKSByZXR1cm5cbiAgaWYgKG1vbWVudC5nZGM/LmlkID09PSBjYXRlZ29yeUlkKSByZXR1cm5cblxuICBpZiAoIW1vbWVudC5nZGMpIHtcbiAgICBhc3NpZ25HZGNUb01vbWVudChjYXRlZ29yeUlkLCBtb21lbnQuaWQpXG4gICAgJHEubm90aWZ5KHtcbiAgICAgIHR5cGU6ICdwb3NpdGl2ZScsXG4gICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmdkY0Fzc2lnbmVkTm90aWZ5Jywge1xuICAgICAgICBjYXRlZ29yeTogdGFyZ2V0R2RjLm5hbWUsXG4gICAgICAgIG1vbWVudDogbW9tZW50Lm5hbWVcbiAgICAgIH0pLFxuICAgICAgdGltZW91dDogMjIwMFxuICAgIH0pXG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCByYXdNb21lbnQgPSBzdG9yZS5nZXRNb21lbnQobW9tZW50LmlkKVxuICBjb25zdCBleGlzdGluZ0lkcyA9IHJhd01vbWVudD8uZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzPy5sZW5ndGhcbiAgICA/IHJhd01vbWVudC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMubWFwKChnKSA9PiBnLmlkKVxuICAgIDogW21vbWVudC5nZGMuaWRdXG4gIHJlcGxhY2VNb21lbnRHZGMoZXhpc3RpbmdJZHMsIGNhdGVnb3J5SWQsIG1vbWVudC5pZCwgbW9tZW50Lm5hbWUsIHRhcmdldEdkYy5uYW1lKVxuICAkcS5ub3RpZnkoe1xuICAgIHR5cGU6ICdwb3NpdGl2ZScsXG4gICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5nZGNSZXBsYWNlZE5vdGlmeScsIHtcbiAgICAgIG1vbWVudDogbW9tZW50Lm5hbWUsXG4gICAgICBjYXRlZ29yeTogdGFyZ2V0R2RjLm5hbWVcbiAgICB9KSxcbiAgICB0aW1lb3V0OiAyMjAwXG4gIH0pXG59XG5cbi8qKlxuICogUHJvbXB0IGZvciBhIG5ldyByb290IEdEQyBuYW1lIHVuZGVyIE1vZGVsIGFuZCBhdG9taWNhbGx5IGNyZWF0ZSAmIGFzc2lnbiBpdC5cbiAqL1xuZnVuY3Rpb24gb25DcmVhdGVSb290R2RjRm9yTW9tZW50IChtb21lbnQ6IFBhcnNlZE1vbWVudCk6IHZvaWQge1xuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmNyZWF0ZU5ld1Jvb3RHZGNUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5hbGlnbm1lbnQuY3JlYXRlTmV3Um9vdEdkY01lc3NhZ2UnKSxcbiAgICBwcm9tcHQ6IHtcbiAgICAgIG1vZGVsOiAnJyxcbiAgICAgIHR5cGU6ICd0ZXh0J1xuICAgIH0sXG4gICAgY2FuY2VsOiB0cnVlLFxuICAgIHBlcnNpc3RlbnQ6IHRydWVcbiAgfSkub25PaygobmV3TmFtZTogc3RyaW5nKSA9PiB7XG4gICAgY29uc3QgdHJpbW1lZCA9IChuZXdOYW1lIHx8ICcnKS50cmltKClcbiAgICBpZiAoIXRyaW1tZWQpIHJldHVyblxuICAgIGNvbnN0IHJhd01vbWVudCA9IHN0b3JlLmdldE1vbWVudChtb21lbnQuaWQpXG4gICAgY29uc3QgZXhpc3RpbmdJZHMgPSByYXdNb21lbnQ/LmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcz8ubGVuZ3RoXG4gICAgICA/IHJhd01vbWVudC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMubWFwKChnKSA9PiBnLmlkKVxuICAgICAgOiBbXVxuICAgIGNvbnN0IGNyZWF0ZWRJZCA9IGNyZWF0ZUFuZEFzc2lnblJvb3RHZGMoXG4gICAgICB0cmltbWVkLFxuICAgICAgcHJvcHMucHJvamVjdElkLFxuICAgICAgbW9tZW50LmlkLFxuICAgICAgbW9tZW50Lm5hbWUsXG4gICAgICBleGlzdGluZ0lkc1xuICAgIClcbiAgICBpZiAoY3JlYXRlZElkKSB7XG4gICAgICAkcS5ub3RpZnkoe1xuICAgICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmdkY0NyZWF0ZWRBbmRBc3NpZ25lZE5vdGlmeScsIHtcbiAgICAgICAgICBjYXRlZ29yeTogdHJpbW1lZCxcbiAgICAgICAgICBtb21lbnQ6IG1vbWVudC5uYW1lXG4gICAgICAgIH0pLFxuICAgICAgICB0aW1lb3V0OiAyMjAwXG4gICAgICB9KVxuICAgIH1cbiAgfSlcbn1cblxuLyoqXG4gKiBTdXBwb3J0IHN0YW5kYXJkIFVuZG8gKEN0cmwvQ21kK1opIGFuZCBSZWRvIChDdHJsL0NtZCtTaGlmdCtaIG9yIEN0cmwrWSlcbiAqIGtleWJvYXJkIHNob3J0Y3V0cyB3aGVuIGZvY3VzIGlzIG5vdCBpbnNpZGUgYW4gZWRpdGFibGUgaW5wdXQuXG4gKi9cbmZ1bmN0aW9uIG9uS2V5ZG93blVuZG9SZWRvIChldmVudDogS2V5Ym9hcmRFdmVudCk6IHZvaWQge1xuICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsXG4gIGlmIChcbiAgICB0YXJnZXQgJiZcbiAgICAodGFyZ2V0LnRhZ05hbWUgPT09ICdJTlBVVCcgfHxcbiAgICAgIHRhcmdldC50YWdOYW1lID09PSAnVEVYVEFSRUEnIHx8XG4gICAgICB0YXJnZXQuaXNDb250ZW50RWRpdGFibGUpXG4gICkge1xuICAgIHJldHVyblxuICB9XG4gIGNvbnN0IG1vZCA9IGV2ZW50Lm1ldGFLZXkgfHwgZXZlbnQuY3RybEtleVxuICBpZiAoIW1vZCkgcmV0dXJuXG4gIGNvbnN0IGtleSA9IGV2ZW50LmtleS50b0xvd2VyQ2FzZSgpXG4gIGlmIChrZXkgPT09ICd6JyAmJiAhZXZlbnQuc2hpZnRLZXkpIHtcbiAgICBpZiAoaGlzdG9yeS5jYW5VbmRvKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBoaXN0b3J5LnVuZG8oKVxuICAgIH1cbiAgfSBlbHNlIGlmICgoa2V5ID09PSAneicgJiYgZXZlbnQuc2hpZnRLZXkpIHx8IChrZXkgPT09ICd5JyAmJiAhZXZlbnQubWV0YUtleSkpIHtcbiAgICBpZiAoaGlzdG9yeS5jYW5SZWRvKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBoaXN0b3J5LnJlZG8oKVxuICAgIH1cbiAgfVxufVxuXG5vbk1vdW50ZWQoKCkgPT4ge1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5ZG93blVuZG9SZWRvKVxufSlcblxub25Vbm1vdW50ZWQoKCkgPT4ge1xuICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5ZG93blVuZG9SZWRvKVxuICBjbGVhckhpZ2hsaWdodGVkR2RjKClcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5zZXF1ZW5jZS1hbGlnbm1lbnQtcm9vdCB7XG4gIC0tYWxpZ24tY29sLXdpZHRoOiAyMjJweDtcbiAgLS1hbGlnbi1ndXR0ZXItd2lkdGg6IDE2cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmE7XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDUwcHgpO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuXG4udmlldy1oZWFkZXItYmFyIHtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkY2RjZGM7XG4gIG1pbi1oZWlnaHQ6IDQycHg7XG59XG5cbi52aWV3LXRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiAjZjVmN2ZhO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbiAgbWluLWhlaWdodDogNDBweDtcbn1cblxuLnVwbXQtc2VsZWN0IHtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIGZvbnQtc2l6ZTogMTIuNXB4O1xuICBwYWRkaW5nOiA0cHggOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjYjBiZWM1O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGNvbG9yOiAjMTExO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIG1heC13aWR0aDogMzAwcHg7XG59XG5cbi5hbGlnbm1lbnQtc2hhcmVkLXNjcm9sbGVyIHtcbiAgb3ZlcmZsb3c6IGF1dG87XG4gIHBhZGRpbmc6IDAgMTRweCAxOHB4IDE0cHg7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZCB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBtaW4td2lkdGg6IG1heC1jb250ZW50O1xuICBwYWRkaW5nLWJvdHRvbTogOHB4O1xufVxuXG4uY2Fub25pY2FsLWFsaWdubWVudC1iYW5kIHtcbiAgcG9zaXRpb246IHN0aWNreTtcbiAgdG9wOiAwO1xuICB6LWluZGV4OiAzMDtcbiAgYmFja2dyb3VuZDogI2VlZjRmYjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2I2ZDRmZTtcbiAgYm9yZGVyLXRvcDogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogMCAwIDVweCA1cHg7XG4gIHBhZGRpbmc6IDhweCAxMXB4O1xuICBtYXJnaW4tYm90dG9tOiAxMnB4O1xuICBib3gtc2hhZG93OiAwIDJweCA2cHggcmdiYSgxMywgNzEsIDE2MSwgMC4wOCk7XG59XG5cbi5jYW5vbmljYWwtY29scy10cmFjayB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xufVxuXG4ucnVsZXItZ3V0dGVyLXNwYWNlciB7XG4gIHdpZHRoOiB2YXIoLS1hbGlnbi1ndXR0ZXItd2lkdGgpO1xuICBtaW4td2lkdGg6IHZhcigtLWFsaWduLWd1dHRlci13aWR0aCk7XG4gIG1heC13aWR0aDogdmFyKC0tYWxpZ24tZ3V0dGVyLXdpZHRoKTtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5jYW5vbmljYWwtY29sLWhlYWRlciB7XG4gIHdpZHRoOiB2YXIoLS1hbGlnbi1jb2wtd2lkdGgpO1xuICBtaW4td2lkdGg6IHZhcigtLWFsaWduLWNvbC13aWR0aCk7XG4gIG1heC13aWR0aDogdmFyKC0tYWxpZ24tY29sLXdpZHRoKTtcbiAgcGFkZGluZzogNnB4IDhweDtcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2ZkOGRjO1xuICBmb250LXNpemU6IDExLjVweDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiA0cHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uY2Fub25pY2FsLWNvbC1oZWFkZXIuaXMtYmVmb3JlLXBpdm90IHtcbiAgYm9yZGVyLXRvcDogM3B4IHNvbGlkICM2NDc0OGI7XG4gIGJhY2tncm91bmQ6ICNmYWZjZmU7XG59XG5cbi5jYW5vbmljYWwtY29sLWhlYWRlci5pcy1hZnRlci1waXZvdCB7XG4gIGJvcmRlci10b3A6IDNweCBzb2xpZCAjMDI4NGM3O1xuICBiYWNrZ3JvdW5kOiAjZmFmY2ZlO1xufVxuXG4uY2Fub25pY2FsLWNvbC1oZWFkZXIuaXMtcGl2b3QtY29sIHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgI2RiZWFmZSAwJSwgI2VmZjZmZiAxMDAlKTtcbiAgYm9yZGVyOiAyLjVweCBzb2xpZCAjMGQ0N2ExO1xuICBib3gtc2hhZG93OiAwIDNweCAxMnB4IHJnYmEoMTMsIDcxLCAxNjEsIDAuMjQpO1xufVxuXG4uZGVsdGEtcGlsbCB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IDExcHg7XG4gIHBhZGRpbmc6IDJweCA3cHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJhY2tncm91bmQ6ICNmMWY1Zjk7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2JkNWUxO1xufVxuXG4uZGVsdGEtcGlsbC5pcy1waXZvdCB7XG4gIGJhY2tncm91bmQ6ICMwZDQ3YTE7XG4gIGNvbG9yOiAjZmZmO1xuICBib3JkZXItY29sb3I6ICMwZDQ3YTE7XG59XG5cbi5kZWx0YS1waWxsLmlzLWFmdGVyIHtcbiAgYmFja2dyb3VuZDogI2UwZjJmZTtcbiAgY29sb3I6ICMwMzY5YTE7XG4gIGJvcmRlci1jb2xvcjogIzdkZDNmYztcbn1cblxuLmNvbC1tb21lbnRzLWNvdW50IHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICBmb250LXdlaWdodDogNjAwO1xufVxuXG4ucnVsZXItdHJlZS1saXN0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAycHg7XG4gIG1hcmdpbi10b3A6IDJweDtcbn1cblxuLnJ1bGVyLXRyZWUtcm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA0cHg7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgbGluZS1oZWlnaHQ6IDEuMjU7XG4gIHBhZGRpbmc6IDJweCA1cHg7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG59XG5cbi5ydWxlci10cmVlLXJvdy5pcy1wYXJlbnQge1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzFlMjkzYjtcbiAgYmFja2dyb3VuZDogcmdiYSgyNDEsIDI0NSwgMjQ5LCAwLjkpO1xuICBib3JkZXItY29sb3I6ICNlMmU4ZjA7XG59XG5cbi5ydWxlci10cmVlLXJvdy5pcy1jaGlsZCB7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGNvbG9yOiAjMGYxNzJhO1xufVxuXG4ucnVsZXItdHJlZS1yb3cuaXMtZXhhY3QtcGl2b3Qge1xuICBiYWNrZ3JvdW5kOiAjZmVmMDhhICFpbXBvcnRhbnQ7XG4gIGJvcmRlcjogMS41cHggc29saWQgI2Q5NzcwNiAhaW1wb3J0YW50O1xuICBjb2xvcjogIzc4MzUwZiAhaW1wb3J0YW50O1xuICBmb250LXdlaWdodDogODAwICFpbXBvcnRhbnQ7XG59XG5cbi5ydWxlci10cmVlLXJvdy5pcy1waXZvdC1kZXNjZW5kYW50IHtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTQsIDI0MCwgMTM4LCAwLjM4KTtcbiAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjZDk3NzA2O1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4ucnVsZXItZC1pY29uIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogMTJweDtcbiAgaGVpZ2h0OiAxMnB4O1xuICBmb250LXNpemU6IDguNXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG4gIGNvbG9yOiAjZmZmO1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLnBpdm90LW5vZGUtdGFnIHtcbiAgYmFja2dyb3VuZDogI2I0NTMwOTtcbiAgY29sb3I6ICNmZmY7XG4gIGZvbnQtc2l6ZTogOXB4O1xuICBmb250LXdlaWdodDogODAwO1xuICBwYWRkaW5nOiAwIDRweDtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLnRyZWUtYnJhbmNoLWdseXBoIHtcbiAgZm9udC1mYW1pbHk6IHVpLW1vbm9zcGFjZSwgU0ZNb25vLVJlZ3VsYXIsIE1lbmxvLCBtb25vc3BhY2U7XG4gIGNvbG9yOiAjNjQ3NDhiO1xuICBmb250LXNpemU6IDExcHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucnVsZXItZGlyZWN0LWNvdW50IHtcbiAgbWFyZ2luLWxlZnQ6IGF1dG87XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgY29sb3I6ICMzMzQxNTU7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi5ydWxlci11bmFzc2lnbmVkLW5vdGUge1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgY29sb3I6ICM2NDc0OGI7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbn1cblxuLnJ1bGVyLWdhcC1ub3RlIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjOTRhM2I4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG59XG5cbi5pbnRlcnZpZXctdHJhY2stY2FyZCB7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNkY2RjZGM7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgbWFyZ2luLWJvdHRvbTogMTJweDtcbiAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwgMCwgMCwgMC4wNCk7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4uaW50ZXJ2aWV3LXRyYWNrLWNhcmQubm8tcGl2b3QtdHJhY2sge1xuICBib3JkZXItc3R5bGU6IGRhc2hlZDtcbiAgYm9yZGVyLWNvbG9yOiAjY2JkNWUxO1xuICBiYWNrZ3JvdW5kOiAjZmNmZGZlO1xufVxuXG4uaW50ZXJ2aWV3LXRyYWNrLWhlYWRlciB7XG4gIGJhY2tncm91bmQ6ICNmMmY0Zjc7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTBlMGUwO1xuICBwYWRkaW5nOiA1cHggMTJweDtcbn1cblxuLmludGVydmlldy10cmFjay1zdGlja3ktaW5mbyB7XG4gIHBvc2l0aW9uOiBzdGlja3k7XG4gIGxlZnQ6IDEycHg7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEwcHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbn1cblxuLmludGVydmlldy1saW5rIHtcbiAgY29sb3I6ICMwZDQ3YTE7XG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbn1cblxuLmludGVydmlldy1saW5rOmhvdmVyIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG59XG5cbi5waXZvdC1wcmVzZW5jZS1iYWRnZSB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIHBhZGRpbmc6IDFweCA4cHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG59XG5cbi5waXZvdC1wcmVzZW5jZS1iYWRnZS5oYXMtcGl2b3Qge1xuICBiYWNrZ3JvdW5kOiAjZGJlYWZlO1xuICBjb2xvcjogIzBkNDdhMTtcbiAgYm9yZGVyOiAxcHggc29saWQgIzkzYzVmZDtcbn1cblxuLnBpdm90LXByZXNlbmNlLWJhZGdlLm1pc3NpbmctcGl2b3Qge1xuICBiYWNrZ3JvdW5kOiAjZmVmM2M3O1xuICBjb2xvcjogIzkyNDAwZTtcbiAgYm9yZGVyOiAxcHggc29saWQgI2ZjZDM0ZDtcbn1cblxuLmludGVydmlldy10cmFjay1ib2R5IHtcbiAgcGFkZGluZzogNXB4IDVweCAxOHB4IDVweDtcbn1cblxuLm1hY3JvLW1vbWVudC1ib3gge1xuICBib3JkZXI6IDFweCBzb2xpZCAjOWU5ZTllO1xuICBiYWNrZ3JvdW5kOiAjZmFmYWZhO1xuICBwYWRkaW5nOiA1cHg7XG59XG5cbi5tYWNyby1tb21lbnQtaGVhZGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA1cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgbWFyZ2luLWJvdHRvbTogNnB4O1xuICBwYWRkaW5nLWJvdHRvbTogNHB4O1xuICBib3JkZXItYm90dG9tOiAxcHggZG90dGVkICNiZGJkYmQ7XG59XG5cbi5tYWNyby1kLW91dGxpbmUge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHdpZHRoOiAxNHB4O1xuICBoZWlnaHQ6IDE0cHg7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGJvcmRlcjogMS41cHggc29saWQgIzIyMjtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm9yZGVyLXJhZGl1czogMnB4O1xufVxuXG4ubWFjcm8tbW9tZW50LWRlc2NyaXB0ZW0ge1xuICBmb250LXdlaWdodDogNDAwO1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICBmb250LXNpemU6IDExcHg7XG4gIG1hcmdpbi1sZWZ0OiA2cHg7XG59XG5cbi5tb21lbnRzLXNlcXVlbmNlLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xufVxuXG4uc2xvdC1pbnNlcnQtZ3V0dGVyIHtcbiAgd2lkdGg6IHZhcigtLWFsaWduLWd1dHRlci13aWR0aCk7XG4gIG1pbi13aWR0aDogdmFyKC0tYWxpZ24tZ3V0dGVyLXdpZHRoKTtcbiAgbWF4LXdpZHRoOiB2YXIoLS1hbGlnbi1ndXR0ZXItd2lkdGgpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLmluc2VydC1nYXAtdHJpZ2dlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgei1pbmRleDogNjtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBnYXA6IDNweDtcbiAgd2lkdGg6IDE2cHg7XG4gIGhlaWdodDogMjRweDtcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgYm9yZGVyOiAxcHggc29saWQgI2IwYmVjNTtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgY29sb3I6ICM0NzU1Njk7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBwYWRkaW5nOiAwO1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xNHMgZWFzZTtcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLmluc2VydC1nYXAtdHJpZ2dlciAudHJpZ2dlci10ZXh0IHtcbiAgZGlzcGxheTogbm9uZTtcbiAgZm9udC1zaXplOiAxMC41cHg7XG59XG5cbi5zbG90LWluc2VydC1ndXR0ZXIuaXMtYWN0aXZlLWd1dHRlcjpob3ZlciAuaW5zZXJ0LWdhcC10cmlnZ2VyLFxuLmluc2VydC1nYXAtdHJpZ2dlcjpmb2N1cyB7XG4gIHdpZHRoOiBhdXRvO1xuICBwYWRkaW5nOiAwIDhweDtcbiAgYmFja2dyb3VuZDogIzE5NzZkMjtcbiAgYm9yZGVyLWNvbG9yOiAjMGQ0N2ExO1xuICBjb2xvcjogI2ZmZjtcbn1cblxuLnNsb3QtaW5zZXJ0LWd1dHRlci5pcy1hY3RpdmUtZ3V0dGVyOmhvdmVyIC5pbnNlcnQtZ2FwLXRyaWdnZXIgLnRyaWdnZXItdGV4dCxcbi5pbnNlcnQtZ2FwLXRyaWdnZXI6Zm9jdXMgLnRyaWdnZXItdGV4dCB7XG4gIGRpc3BsYXk6IGlubGluZTtcbn1cblxuLnVwbXQtbW9tZW50LXNsb3Qge1xuICB3aWR0aDogdmFyKC0tYWxpZ24tY29sLXdpZHRoKTtcbiAgbWluLXdpZHRoOiB2YXIoLS1hbGlnbi1jb2wtd2lkdGgpO1xuICBtYXgtd2lkdGg6IHZhcigtLWFsaWduLWNvbC13aWR0aCk7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi51cG10LW1vbWVudC1zbG90LnBhc3NpdmUtcGFkZGluZy1zbG90IHtcbiAgbWluLWhlaWdodDogMTEwcHg7XG4gIGJvcmRlcjogMXB4IGRhc2hlZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGJhY2tncm91bmQ6IHJlcGVhdGluZy1saW5lYXItZ3JhZGllbnQoXG4gICAgLTQ1ZGVnLFxuICAgIHJnYmEoMjQ4LCAyNTAsIDI1MiwgMC41KSxcbiAgICByZ2JhKDI0OCwgMjUwLCAyNTIsIDAuNSkgOHB4LFxuICAgIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC43KSA4cHgsXG4gICAgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjcpIDE2cHhcbiAgKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGNvbG9yOiAjOTRhM2I4O1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBwYWRkaW5nOiA4cHg7XG59XG5cbi5tYW51YWwtZ2FwLWNhcmQge1xuICBmbGV4OiAxO1xuICBtaW4taGVpZ2h0OiAxMTVweDtcbiAgYm9yZGVyOiAxLjVweCBkYXNoZWQgIzY0NzQ4YjtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBiYWNrZ3JvdW5kOiByZXBlYXRpbmctbGluZWFyLWdyYWRpZW50KFxuICAgIC00NWRlZyxcbiAgICAjZjFmNWY5LFxuICAgICNmMWY1ZjkgOHB4LFxuICAgICNmOGZhZmMgOHB4LFxuICAgICNmOGZhZmMgMTZweFxuICApO1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgcGFkZGluZzogOHB4O1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICBnYXA6IDVweDtcbn1cblxuLm1hbnVhbC1nYXAtcmVtb3ZlLWJ0biB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiA0cHg7XG4gIHJpZ2h0OiA0cHg7XG4gIHdpZHRoOiAyMHB4O1xuICBoZWlnaHQ6IDIwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgYm9yZGVyOiAxcHggc29saWQgIzk0YTNiODtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgY29sb3I6ICNiOTFjMWM7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uZ2FwLWFkZC1tb3JlLWJ0biB7XG4gIGZvbnQtc2l6ZTogMTAuNXB4O1xuICBwYWRkaW5nOiAycHggN3B4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjOTRhM2I4O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLyogVW5pZm9ybSBjb21wYWN0IGJveCBzaXppbmcgd2hlbiBzeW5jaHJvbmljIG1pbmktdHJlZXMgYXJlIGNsb3NlZCAqL1xuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZCAuaW50ZXJ2aWV3LXRyYWNrLWNhcmQge1xuICBtYXJnaW4tYm90dG9tOiA4cHg7XG59XG5cbi5hbGlnbm1lbnQtbG9ja2VkLWdyaWQuY29tcGFjdC1zeW5jLWdyaWQgLmludGVydmlldy10cmFjay1ib2R5IHtcbiAgcGFkZGluZzogNXB4IDVweCAxMnB4IDVweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZCAudXBtdC1tb21lbnQtc2xvdCB7XG4gIGhlaWdodDogYXV0bztcbiAgbWluLWhlaWdodDogOTJweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZC5uby12ZXJiYXRpbXMtZ3JpZCAudXBtdC1tb21lbnQtc2xvdCB7XG4gIGhlaWdodDogYXV0bztcbiAgbWluLWhlaWdodDogNjBweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZCAudXBtdC1tb21lbnQtc2xvdC5wYXNzaXZlLXBhZGRpbmctc2xvdCB7XG4gIGhlaWdodDogYXV0bztcbiAgbWluLWhlaWdodDogOTJweDtcbiAgcGFkZGluZzogNHB4IDZweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZC5uby12ZXJiYXRpbXMtZ3JpZCAudXBtdC1tb21lbnQtc2xvdC5wYXNzaXZlLXBhZGRpbmctc2xvdCB7XG4gIGhlaWdodDogYXV0bztcbiAgbWluLWhlaWdodDogNjBweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZCAubWFudWFsLWdhcC1jYXJkIHtcbiAgbWluLWhlaWdodDogMDtcbiAgaGVpZ2h0OiAxMDAlO1xuICBwYWRkaW5nOiA0cHggNnB4O1xuICBnYXA6IDJweDtcbn1cblxuLmFsaWdubWVudC1sb2NrZWQtZ3JpZC5jb21wYWN0LXN5bmMtZ3JpZCA6ZGVlcCgudXBtdC1tb21lbnQpIHtcbiAgbWluLWhlaWdodDogMDtcbiAgcGFkZGluZzogMnB4IDVweCA0cHggNXB4O1xufVxuXG4uYWxpZ25tZW50LWxvY2tlZC1ncmlkLmNvbXBhY3Qtc3luYy1ncmlkIDpkZWVwKC51cG10LW1vbWVudC1oZWFkZXIpIHtcbiAgcGFkZGluZzogMXB4IDJweCAycHggMnB4O1xuICBtYXJnaW4tYm90dG9tOiAycHg7XG4gIGZvbnQtc2l6ZTogMTEuNXB4O1xufVxuXG4uYWxpZ25tZW50LWxvY2tlZC1ncmlkLmNvbXBhY3Qtc3luYy1ncmlkIDpkZWVwKC5kZXNjcmlwdGVtLWxpbmUpIHtcbiAgcGFkZGluZzogMXB4IDRweDtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPHEtcGFnZSBjbGFzcz1cImZpdFwiPlxuICAgIDxEaWFjaHJvbmljVmlld0xheW91dFxuICAgICAgdi1pZj1cInByb2plY3RcIlxuICAgICAgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgZGlhY2hyb25pYy1vbmx5XG4gICAgPlxuICAgICAgPFNlcXVlbmNlQWxpZ25tZW50VmlldyA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiIC8+XG4gICAgPC9EaWFjaHJvbmljVmlld0xheW91dD5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IERpYWNocm9uaWNWaWV3TGF5b3V0IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9EaWFjaHJvbmljVmlld0xheW91dC52dWUnXG5pbXBvcnQgU2VxdWVuY2VBbGlnbm1lbnRWaWV3IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9TZXF1ZW5jZUFsaWdubWVudFZpZXcudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1NlcXVlbmNlQWxpZ25tZW50UGFnZSdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIM68UE1UIHByb2plY3QgaWRlbnRpZmllciBmcm9tIHJvdXRlIHBhcmFtcy4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbn0+KClcblxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmFjdGl2YXRlUHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKVxuPC9zY3JpcHQ+XG4iXSwibmFtZXMiOlsiX2hvaXN0ZWRfMSIsIl9ob2lzdGVkXzgiLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX25vcm1hbGl6ZUNsYXNzIiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9ub3JtYWxpemVTdHlsZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfaG9pc3RlZF8yIiwiX2hvaXN0ZWRfMyIsIl9jcmVhdGVDb21tZW50Vk5vZGUiLCJfb3BlbkJsb2NrIiwiX2hvaXN0ZWRfNCIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX2hvaXN0ZWRfNSIsIl9ob2lzdGVkXzYiLCJfaG9pc3RlZF83IiwiX2hvaXN0ZWRfOSIsIl9ob2lzdGVkXzEwIiwiX3dpdGhEaXJlY3RpdmVzIiwiX2NyZWF0ZUJsb2NrIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl93aXRoQ3R4Il0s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
