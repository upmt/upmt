import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a9 as createCommentVNode, a7 as openBlock, au as createBaseVNode, ak as toDisplayString, a6 as createBlock, af as createVNode, W as QBtn, ag as Fragment, ah as renderList, aj as createTextVNode, bK as toRef, r as ref, bL as reactive, e as computed, C as watch, bw as exportDataAsCsv, by as timestampAdd, $ as QIcon, a8 as withCtx, bz as QCheckbox, aA as normalizeStyle, al as withModifiers, ay as normalizeClass, u as useProjectStore } from "./index-Df3EhI8O.js";
import { D as DiachronicViewLayout } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { e as exportFile } from "./export-file-lpTZqdHO.js";
import { c as getGdcVisualMeta, t as truncateText, g as getGdcDescendantIds, u as useDiachronicProjectData } from "./useDiachronicProjectData-B2T3KYVg.js";
import { F as FloatingDetailTooltip } from "./FloatingDetailTooltip-tm01_RrF.js";
import { I as InterviewFilterBar } from "./InterviewFilterBar-DrWTkpJE.js";
import "./QSplitter-C2sblO9z.js";
import "./TouchPan-6JnZjKe9.js";
import "./position-engine-BQ4QwRW5.js";
import "./util-Ce-O5Z6W.js";
import "./useSharedGenericGraphs-QJcwFXqg.js";
import "./DetachedModelsRepresentation-DLeBNxTc.js";
import "./DropZone-DuenLU6H.js";
import "./ElementMenu-DO9y4S2G.js";
import "./QMenu-BwrWUEip.js";
import "./QList-Dwk8zVYo.js";
import "./ClosePopup-f3a33tc3.js";
import "./QPopupEdit-B2BENMlt.js";
import "./CustomExpansionItem-D2q9PgR2.js";
import "./use-quasar-DYrDmf2J.js";
import "./QBadge-DEJ71Q7a.js";
import "./QForm-DbDao9mR.js";
import "./useSynchronicMutations-CnEETnbP.js";
import "./QChip-CgljVNog.js";
const UNCATEGORIZED_COL_KEY = "UNCATEGORIZED";
const EMPTY_MATRIX_CELL = {
  count: 0,
  interviews: [],
  sampleVerbatim: "",
  matchedItems: []
};
function countDirectMomentsForGdc(gdcId, activeInterviews) {
  let count = 0;
  for (const pi of activeInterviews) {
    for (const m of pi.allMomentsFlat) {
      if (m.gdc && m.gdc.id === gdcId) {
        count++;
      }
    }
  }
  return count;
}
function buildDefaultMatrixColumns(gdcRoots, gdcMap, activeInterviews, level, rootFolderName, directSuffix) {
  const cols = [];
  function walkTree(node) {
    if (node.depth === level) {
      const parentObj = node.parentId ? gdcMap[node.parentId] : null;
      cols.push({
        colKey: node.id,
        gdcId: node.id,
        label: node.name,
        directOnly: false,
        groupKey: parentObj ? parentObj.id : "MODEL_ROOT",
        groupLabel: parentObj ? parentObj.name : rootFolderName,
        groupGdcId: parentObj ? parentObj.id : null
      });
      return;
    }
    if (node.depth < level) {
      if (node.children.length === 0) {
        const parentObj = node.parentId ? gdcMap[node.parentId] : null;
        cols.push({
          colKey: node.id,
          gdcId: node.id,
          label: node.name,
          directOnly: false,
          groupKey: parentObj ? parentObj.id : node.id,
          groupLabel: parentObj ? parentObj.name : node.name,
          groupGdcId: parentObj ? parentObj.id : node.id
        });
      } else {
        const directCount = countDirectMomentsForGdc(node.id, activeInterviews);
        if (directCount > 0) {
          cols.push({
            colKey: `${node.id}__direct`,
            gdcId: node.id,
            label: `${node.name} ${directSuffix}`,
            directOnly: true,
            groupKey: node.id,
            groupLabel: node.name,
            groupGdcId: node.id
          });
        }
        for (const ch of node.children) {
          walkTree(ch);
        }
      }
    }
  }
  for (const root of gdcRoots) {
    walkTree(root);
  }
  return cols;
}
function applyCustomColumnOrder(defaults, customColKeys) {
  if (!customColKeys.length) return defaults;
  const byKey = {};
  for (const c of defaults) byKey[c.colKey] = c;
  const ordered = customColKeys.map((k) => byKey[k]).filter((c) => Boolean(c));
  for (const c of defaults) {
    if (!ordered.some((o) => o.colKey === c.colKey)) {
      ordered.push(c);
    }
  }
  return ordered;
}
function buildMatrixHeaderGroups(orderedCols, gdcMap) {
  const groups = [];
  for (const col of orderedCols) {
    const last = groups[groups.length - 1];
    if (last && last.groupKey === col.groupKey) {
      last.colspan++;
      last.colKeys.push(col.colKey);
    } else {
      groups.push({
        key: `${col.groupKey}__${groups.length}`,
        groupKey: col.groupKey,
        label: col.groupLabel,
        gdcId: col.groupGdcId,
        meta: col.groupGdcId ? getGdcVisualMeta(col.groupGdcId, gdcMap) : { bg: "#e9eef5", badgeBg: "#475569", momentBg: "#ffffff", text: "#1e293b", border: "#94a3b8" },
        colspan: 1,
        colKeys: [col.colKey]
      });
    }
  }
  return groups;
}
function momentMatchesMatrixColumn(moment, col, gdcMap, inheritParentGdc) {
  const effectiveGdc = inheritParentGdc ? moment.gdc || moment.inheritedGdc : moment.gdc;
  if (col.colKey === UNCATEGORIZED_COL_KEY) {
    return !effectiveGdc;
  }
  if (!effectiveGdc) return false;
  if (col.directOnly) {
    return effectiveGdc.id === col.gdcId;
  }
  const targetIds = getGdcDescendantIds(col.gdcId, gdcMap);
  return targetIds.includes(effectiveGdc.id);
}
function getMatrixColumnMomentCount(col, activeInterviews, gdcMap) {
  let count = 0;
  const targetIds = col.directOnly ? [col.gdcId] : getGdcDescendantIds(col.gdcId, gdcMap);
  for (const pi of activeInterviews) {
    for (const m of pi.allMomentsFlat) {
      if (!m.gdc) continue;
      if (targetIds.includes(m.gdc.id)) {
        count++;
      }
    }
  }
  return count;
}
function buildAllSyncRowMeta(syncRoots) {
  const rows = [];
  const parentNames = [];
  let maxDepth = 0;
  function collectDescendantLeaves(node, prefix = "") {
    const leaves = [];
    let totalNodes = 0;
    for (const ch of node.children) {
      totalNodes++;
      const chPath = prefix ? `${prefix} › ${ch.name}` : ch.name;
      if (ch.children.length === 0) {
        leaves.push({ name: ch.name, pathLabel: chPath });
      } else {
        const sub = collectDescendantLeaves(ch, chPath);
        leaves.push(...sub.leaves);
        totalNodes += sub.totalNodes;
      }
    }
    return { leaves, totalNodes };
  }
  function walkSync(node, depth = 0) {
    const level = depth + 1;
    if (level > maxDepth) maxDepth = level;
    const hasChildren = node.children.length > 0;
    if (hasChildren) parentNames.push(node.name);
    const { leaves, totalNodes } = collectDescendantLeaves(node);
    rows.push({
      name: node.name,
      abstractionType: node.abstractionType,
      depth,
      hasChildren,
      descendantLeafNodes: leaves,
      totalDescendantLeavesCount: leaves.length,
      totalDescendantNodesCount: totalNodes
    });
    for (const ch of node.children) {
      walkSync(ch, depth + 1);
    }
  }
  for (const root of syncRoots) {
    walkSync(root, 0);
  }
  return { rows, parentNames, maxDepth };
}
function computeVisibleMatrixRows(syncRoots, allRows, expandedRowNames) {
  const metaByName = {};
  for (const r of allRows) metaByName[r.name] = r;
  const out = [];
  function walkVisible(node, depth = 0) {
    const meta = metaByName[node.name];
    if (!meta) return;
    const hasChildren = node.children.length > 0;
    const isExpanded = hasChildren && expandedRowNames.includes(node.name);
    out.push({
      ...meta,
      depth,
      hasChildren,
      isExpanded,
      isFoldedParent: hasChildren && !isExpanded
    });
    if (isExpanded) {
      for (const ch of node.children) {
        walkVisible(ch, depth + 1);
      }
    }
  }
  for (const root of syncRoots) {
    walkVisible(root, 0);
  }
  return out;
}
function computeMatrixLookup(allSyncRows, orderedCols, activeInterviews, gdcMap, inheritParentGdc) {
  const table = {};
  const allCols = [
    ...orderedCols,
    { colKey: UNCATEGORIZED_COL_KEY, gdcId: UNCATEGORIZED_COL_KEY, directOnly: false }
  ];
  for (const row of allSyncRows) {
    const rowBucket = {};
    for (const col of allCols) {
      let count = 0;
      const interviewsSet = /* @__PURE__ */ new Set();
      let sampleVerbatim = "";
      const matchedItems = [];
      for (const pi of activeInterviews) {
        for (const m of pi.allMomentsFlat) {
          if (!momentMatchesMatrixColumn(m, col, gdcMap, inheritParentGdc)) continue;
          const syncMatches = m.synchronicCategoriesFlat.filter((s) => s.name === row.name);
          if (syncMatches.length > 0) {
            count += syncMatches.length;
            interviewsSet.add(m.interviewShort);
            const verbatims = syncMatches.flatMap((s) => s.descriptems.map((d) => d.text));
            const fallbackVerbatims = verbatims.length ? verbatims : m.descriptems.map((d) => d.text);
            if (!sampleVerbatim && fallbackVerbatims.length) {
              sampleVerbatim = truncateText(fallbackVerbatims[0] || "", 26);
            }
            matchedItems.push({
              momentName: m.name,
              subcatName: row.name,
              interviewId: m.interviewId,
              interviewLabel: m.participantName ? `${m.interviewName} (${m.participantName})` : m.interviewName,
              verbatims: fallbackVerbatims
            });
          }
        }
      }
      rowBucket[col.colKey] = {
        count,
        interviews: Array.from(interviewsSet),
        sampleVerbatim,
        matchedItems
      };
    }
    table[row.name] = rowBucket;
  }
  return table;
}
function computeFoldedCellInfo(row, colKey, lookup) {
  if (!row.descendantLeafNodes.length) {
    return {
      hiddenLeafOccurrences: 0,
      activeLeavesCount: 0,
      summaryNames: "",
      interviews: [],
      breakdown: [],
      absentNames: [],
      verbatimsList: []
    };
  }
  let hiddenLeafOccurrences = 0;
  const interviewsSet = /* @__PURE__ */ new Set();
  const breakdown = [];
  const absentNames = [];
  const verbatimsList = [];
  for (const leaf of row.descendantLeafNodes) {
    const leafCell = lookup[leaf.name]?.[colKey] ?? EMPTY_MATRIX_CELL;
    if (leafCell.count > 0) {
      hiddenLeafOccurrences += leafCell.count;
      for (const intLabel of leafCell.interviews) interviewsSet.add(intLabel);
      breakdown.push({
        name: leaf.name,
        pathLabel: leaf.pathLabel,
        count: leafCell.count,
        interviews: leafCell.interviews
      });
      for (const item of leafCell.matchedItems) {
        verbatimsList.push(item);
      }
    } else {
      absentNames.push(leaf.name);
    }
  }
  const summaryNames = breakdown.map((b) => `${b.name} (${b.count})`).join(", ");
  return {
    hiddenLeafOccurrences,
    activeLeavesCount: breakdown.length,
    summaryNames,
    interviews: Array.from(interviewsSet),
    breakdown,
    absentNames,
    verbatimsList
  };
}
function computeRowTotal(rowName, orderedCols, lookup) {
  let total = lookup[rowName]?.[UNCATEGORIZED_COL_KEY]?.count ?? 0;
  for (const col of orderedCols) {
    total += lookup[rowName]?.[col.colKey]?.count ?? 0;
  }
  return total;
}
function computeFoldedRowTotal(row, orderedCols, lookup) {
  let total = computeFoldedCellInfo(row, UNCATEGORIZED_COL_KEY, lookup).hiddenLeafOccurrences;
  for (const col of orderedCols) {
    total += computeFoldedCellInfo(row, col.colKey, lookup).hiddenLeafOccurrences;
  }
  return total;
}
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "MatrixCellPopover"
  },
  __name: "MatrixCellPopover",
  props: {
    cell: {}
  },
  emits: ["expand", "close"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const __returned__ = { emit, t };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = {
  key: 0,
  class: "matrix-detail-popover"
};
const _hoisted_2$1 = { class: "matrix-detail-popover-hdr" };
const _hoisted_3$1 = { class: "col ellipsis" };
const _hoisted_4$1 = {
  class: "text-weight-bold text-primary ellipsis",
  style: { "font-size": "12.5px" }
};
const _hoisted_5$1 = { class: "text-caption text-grey-8" };
const _hoisted_6$1 = { class: "row items-center q-gutter-xs no-wrap" };
const _hoisted_7$1 = { class: "matrix-detail-popover-body" };
const _hoisted_8$1 = {
  key: 0,
  class: "folded-breakdown-box"
};
const _hoisted_9$1 = { class: "folded-breakdown-title" };
const _hoisted_10$1 = { class: "text-weight-bold text-primary" };
const _hoisted_11$1 = {
  key: 0,
  class: "absent-subcats-note"
};
const _hoisted_12$1 = { key: 1 };
const _hoisted_13$1 = { class: "verbatims-section-title" };
const _hoisted_14$1 = { class: "popover-moment-header" };
const _hoisted_15$1 = { class: "text-weight-regular text-grey-8" };
const _hoisted_16$1 = {
  key: 0,
  class: "text-light-blue-9"
};
const _hoisted_17$1 = {
  key: 2,
  class: "text-grey-7 text-italic"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.cell ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
    createBaseVNode("div", _hoisted_2$1, [
      createBaseVNode("div", _hoisted_3$1, [
        createBaseVNode("div", _hoisted_4$1, toDisplayString($props.cell.colLabel) + " × " + toDisplayString($props.cell.rowName), 1),
        createBaseVNode("div", _hoisted_5$1, toDisplayString($props.cell.subtitle), 1)
      ]),
      createBaseVNode("div", _hoisted_6$1, [
        $props.cell.isFolded ? (openBlock(), createBlock(QBtn, {
          key: 0,
          dense: "",
          unelevated: "",
          "no-caps": "",
          size: "xs",
          color: "primary",
          label: $setup.t("diachronicViews.matrix.popoverExpandBtn", { name: $props.cell.rowName }),
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.emit("expand", $props.cell.rowName))
        }, null, 8, ["label"])) : createCommentVNode("", true),
        createVNode(QBtn, {
          dense: "",
          flat: "",
          round: "",
          size: "xs",
          icon: "mdi-close",
          title: $setup.t("diachronicViews.matrix.popoverCloseTooltip"),
          onClick: _cache[1] || (_cache[1] = ($event) => $setup.emit("close"))
        }, null, 8, ["title"])
      ])
    ]),
    createBaseVNode("div", _hoisted_7$1, [
      $props.cell.isFolded && $props.cell.breakdown.length ? (openBlock(), createElementBlock("div", _hoisted_8$1, [
        createBaseVNode("div", _hoisted_9$1, toDisplayString($setup.t("diachronicViews.matrix.popoverFoldedTitle")), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList($props.cell.breakdown, (b) => {
          return openBlock(), createElementBlock("div", {
            key: b.pathLabel,
            class: "folded-breakdown-row"
          }, [
            createBaseVNode("span", null, [
              _cache[2] || (_cache[2] = createBaseVNode("span", { class: "s-mini-icon" }, "S", -1)),
              createBaseVNode("strong", null, toDisplayString(b.pathLabel), 1)
            ]),
            createBaseVNode("span", _hoisted_10$1, toDisplayString(b.count) + " occ. (" + toDisplayString(b.interviews.join(", ")) + ") ", 1)
          ]);
        }), 128)),
        $props.cell.absentNames.length ? (openBlock(), createElementBlock("div", _hoisted_11$1, toDisplayString($setup.t("diachronicViews.matrix.popoverAbsentSubcats", {
          names: $props.cell.absentNames.join(", ")
        })), 1)) : createCommentVNode("", true)
      ])) : createCommentVNode("", true),
      $props.cell.verbatimsList.length ? (openBlock(), createElementBlock("div", _hoisted_12$1, [
        createBaseVNode("div", _hoisted_13$1, toDisplayString($setup.t("diachronicViews.matrix.popoverMomentsTitle")), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList($props.cell.verbatimsList, (item, idx) => {
          return openBlock(), createElementBlock("div", {
            key: idx,
            class: "popover-moment-item"
          }, [
            createBaseVNode("div", _hoisted_14$1, [
              createTextVNode(" [D] " + toDisplayString(item.momentName) + " — ", 1),
              createBaseVNode("span", _hoisted_15$1, toDisplayString(item.interviewLabel), 1),
              item.subcatName ? (openBlock(), createElementBlock("span", _hoisted_16$1, " • [S] " + toDisplayString(item.subcatName), 1)) : createCommentVNode("", true)
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(item.verbatims, (v, vIdx) => {
              return openBlock(), createElementBlock("div", {
                key: vIdx,
                class: "popover-verbatim"
              }, " “" + toDisplayString(v) + "” ", 1);
            }), 128))
          ]);
        }), 128))
      ])) : (openBlock(), createElementBlock("div", _hoisted_17$1, toDisplayString($setup.t("diachronicViews.matrix.popoverEmpty")), 1))
    ])
  ])) : createCommentVNode("", true);
}
const MatrixCellPopover = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-bd60e1fd"], ["__file", "MatrixCellPopover.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "DiachronicSynchronicMatrixView"
  },
  __name: "DiachronicSynchronicMatrixView",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const { t } = useDiachronicI18n();
    const {
      project,
      rootFolderName,
      gdcMap,
      gdcRoots,
      gdcMaxDepth,
      getGdcMeta,
      genericSynchronicTree,
      parsedInterviews,
      activeInterviewIds,
      activeParsedInterviews,
      toggleInterviewFilter,
      resetInterviewFilters
    } = useDiachronicProjectData(toRef(props, "projectId"));
    const matrixHierarchyLevel = ref(3);
    const inheritParentGdcInMatrix = ref(true);
    const customMatrixColOrder = ref([]);
    const matrixZoom = ref(1);
    const expandedSyncRowNames = ref([]);
    const pinnedCell = ref(null);
    const dragSourceColIdx = ref(null);
    const dragOverColIdx = ref(null);
    const dragSourceGroupIdx = ref(null);
    const dragOverGroupIdx = ref(null);
    const tooltip = reactive({
      visible: false,
      x: 0,
      y: 0,
      title: "",
      subtitle: "",
      items: []
    });
    const interviewSummaries = computed(
      () => parsedInterviews.value.map((pi) => pi.interview)
    );
    const gdcDepthLevels = computed(() => {
      const lvls = [];
      for (let l = 1; l <= gdcMaxDepth.value; l++) lvls.push(l);
      return lvls;
    });
    watch(
      gdcMaxDepth,
      (maxD) => {
        matrixHierarchyLevel.value = maxD;
      },
      { immediate: true }
    );
    const syncMeta = computed(() => buildAllSyncRowMeta(genericSynchronicTree.value));
    const syncMaxDepth = computed(() => Math.max(1, syncMeta.value.maxDepth));
    const syncDepthLevels = computed(() => {
      const lvls = [];
      for (let l = 1; l <= syncMaxDepth.value; l++) lvls.push(l);
      return lvls;
    });
    watch(
      () => syncMeta.value.parentNames.join("|"),
      () => {
        expandedSyncRowNames.value = [...syncMeta.value.parentNames];
      },
      { immediate: true }
    );
    const currentSyncLevel = computed(() => {
      if (!expandedSyncRowNames.value.length) return 1;
      const rootNames = genericSynchronicTree.value.map((r) => r.name);
      const anyDeeperExpanded = expandedSyncRowNames.value.some((n) => !rootNames.includes(n));
      if (anyDeeperExpanded) return syncMaxDepth.value;
      return Math.min(2, syncMaxDepth.value);
    });
    const defaultColumns = computed(
      () => buildDefaultMatrixColumns(
        gdcRoots.value,
        gdcMap.value,
        activeParsedInterviews.value,
        matrixHierarchyLevel.value,
        rootFolderName.value,
        t("diachronicViews.transitions.directSuffix")
      )
    );
    const orderedColumns = computed(
      () => applyCustomColumnOrder(defaultColumns.value, customMatrixColOrder.value)
    );
    const isMatrixOrderCustomized = computed(() => {
      const defKeys = defaultColumns.value.map((c) => c.colKey).join("|");
      const curKeys = orderedColumns.value.map((c) => c.colKey).join("|");
      return defKeys !== curKeys;
    });
    const headerGroups = computed(
      () => buildMatrixHeaderGroups(orderedColumns.value, gdcMap.value)
    );
    const visibleRows = computed(
      () => computeVisibleMatrixRows(
        genericSynchronicTree.value,
        syncMeta.value.rows,
        expandedSyncRowNames.value
      )
    );
    const matrixLookup = computed(
      () => computeMatrixLookup(
        syncMeta.value.rows,
        orderedColumns.value,
        activeParsedInterviews.value,
        gdcMap.value,
        inheritParentGdcInMatrix.value
      )
    );
    function formatSyncLevelLabel(level) {
      if (level === 1) return t("diachronicViews.common.levelRoot");
      if (level === syncMaxDepth.value && syncMaxDepth.value > 1) {
        return t("diachronicViews.common.levelFull", { level });
      }
      return t("diachronicViews.common.level", { level });
    }
    function setMatrixLevel(lvl) {
      matrixHierarchyLevel.value = lvl;
      customMatrixColOrder.value = [];
    }
    function resetMatrixColumnOrder() {
      customMatrixColOrder.value = [];
    }
    function setSyncHierarchyLevel(lvl) {
      if (lvl <= 1) {
        expandedSyncRowNames.value = [];
      } else if (lvl === 2) {
        expandedSyncRowNames.value = genericSynchronicTree.value.map((r) => r.name);
      } else {
        expandedSyncRowNames.value = [...syncMeta.value.parentNames];
      }
    }
    function toggleSyncRowExpand(rowName) {
      const idx = expandedSyncRowNames.value.indexOf(rowName);
      if (idx > -1) {
        expandedSyncRowNames.value.splice(idx, 1);
      } else {
        expandedSyncRowNames.value.push(rowName);
      }
    }
    function expandFromPopover(rowName) {
      if (!expandedSyncRowNames.value.includes(rowName)) {
        expandedSyncRowNames.value.push(rowName);
      }
      pinnedCell.value = null;
    }
    function adjustMatrixZoom(delta) {
      const next = Math.round((matrixZoom.value + delta) * 100) / 100;
      matrixZoom.value = Math.max(0.55, Math.min(1.6, next));
    }
    function resetMatrixZoom() {
      matrixZoom.value = 1;
    }
    function onMatrixWheel(evt) {
      const step = evt.deltaY < 0 ? 0.08 : -0.08;
      adjustMatrixZoom(step);
    }
    function moveMatrixColumn(colIdx, delta) {
      const keys = orderedColumns.value.map((c) => c.colKey);
      const targetIdx = colIdx + delta;
      if (targetIdx < 0 || targetIdx >= keys.length) return;
      const [moved] = keys.splice(colIdx, 1);
      if (moved) {
        keys.splice(targetIdx, 0, moved);
        customMatrixColOrder.value = keys;
      }
    }
    function moveMatrixGroup(groupIdx, delta) {
      const groups = headerGroups.value.map((g) => [...g.colKeys]);
      const targetIdx = groupIdx + delta;
      if (targetIdx < 0 || targetIdx >= groups.length) return;
      const [moved] = groups.splice(groupIdx, 1);
      if (moved) {
        groups.splice(targetIdx, 0, moved);
        customMatrixColOrder.value = groups.flat();
      }
    }
    function clearDragState() {
      dragSourceColIdx.value = null;
      dragOverColIdx.value = null;
      dragSourceGroupIdx.value = null;
      dragOverGroupIdx.value = null;
    }
    function onColDragStart(colIdx, evt) {
      dragSourceColIdx.value = colIdx;
      dragSourceGroupIdx.value = null;
      if (evt.dataTransfer) evt.dataTransfer.effectAllowed = "move";
    }
    function onColDrop(targetColIdx) {
      if (dragSourceColIdx.value !== null && dragSourceColIdx.value !== targetColIdx) {
        const keys = orderedColumns.value.map((c) => c.colKey);
        const [moved] = keys.splice(dragSourceColIdx.value, 1);
        if (moved) {
          keys.splice(targetColIdx, 0, moved);
          customMatrixColOrder.value = keys;
        }
      }
      clearDragState();
    }
    function onGroupDragStart(groupIdx, evt) {
      dragSourceGroupIdx.value = groupIdx;
      dragSourceColIdx.value = null;
      if (evt.dataTransfer) evt.dataTransfer.effectAllowed = "move";
    }
    function onGroupDrop(targetGroupIdx) {
      if (dragSourceGroupIdx.value !== null && dragSourceGroupIdx.value !== targetGroupIdx) {
        const groups = headerGroups.value.map((g) => [...g.colKeys]);
        const [moved] = groups.splice(dragSourceGroupIdx.value, 1);
        if (moved) {
          groups.splice(targetGroupIdx, 0, moved);
          customMatrixColOrder.value = groups.flat();
        }
      }
      clearDragState();
    }
    function getColMomentCount(col) {
      return getMatrixColumnMomentCount(col, activeParsedInterviews.value, gdcMap.value);
    }
    function getCell(rowName, colKey) {
      return matrixLookup.value[rowName]?.[colKey] ?? EMPTY_MATRIX_CELL;
    }
    function getFoldedInfo(row, colKey) {
      return computeFoldedCellInfo(row, colKey, matrixLookup.value);
    }
    function getCellStyle(row, colKey, gdcId) {
      const count = row.isFoldedParent ? getFoldedInfo(row, colKey).hiddenLeafOccurrences : getCell(row.name, colKey).count;
      if (count <= 0) return {};
      if (gdcId === UNCATEGORIZED_COL_KEY) {
        return { backgroundColor: "#f1f5f9" };
      }
      return { backgroundColor: getGdcMeta(gdcId).bg };
    }
    function positionTooltip(evt) {
      const pad = 14;
      const maxX = window.innerWidth - 370;
      const maxY = window.innerHeight - 240;
      tooltip.x = Math.max(12, Math.min(maxX, evt.clientX + pad));
      tooltip.y = Math.max(12, Math.min(maxY, evt.clientY + pad));
    }
    function onHoverCell(row, colKey, colLabel, evt) {
      positionTooltip(evt);
      tooltip.title = `${colLabel} × ${row.name}`;
      if (row.isFoldedParent) {
        const info = getFoldedInfo(row, colKey);
        if (info.hiddenLeafOccurrences === 0) {
          tooltip.visible = false;
          return;
        }
        tooltip.subtitle = t("diachronicViews.matrix.cellSubtitleFolded", {
          occ: info.hiddenLeafOccurrences,
          active: info.activeLeavesCount,
          total: row.totalDescendantLeavesCount
        });
        tooltip.items = info.verbatimsList.slice(0, 4).map((it) => ({
          momentName: `${it.momentName} • [S] ${it.subcatName}`,
          interviewLabel: it.interviewLabel,
          verbatims: it.verbatims.slice(0, 2)
        }));
      } else {
        const cell = getCell(row.name, colKey);
        if (cell.count === 0) {
          tooltip.visible = false;
          return;
        }
        tooltip.subtitle = t("diachronicViews.matrix.cellSubtitleNormal", {
          count: cell.count,
          interviews: cell.interviews.length
        });
        tooltip.items = cell.matchedItems.slice(0, 4).map((it) => ({
          momentName: it.momentName,
          interviewLabel: it.interviewLabel,
          verbatims: it.verbatims.slice(0, 2)
        }));
      }
      tooltip.visible = true;
    }
    function moveTooltip(evt) {
      if (tooltip.visible) positionTooltip(evt);
    }
    function hideTooltip() {
      tooltip.visible = false;
    }
    function onClickCell(row, colKey, colLabel) {
      if (row.isFoldedParent) {
        const info = getFoldedInfo(row, colKey);
        pinnedCell.value = {
          rowName: row.name,
          colKey,
          colLabel,
          subtitle: t("diachronicViews.matrix.cellSubtitleFolded", {
            occ: info.hiddenLeafOccurrences,
            active: info.activeLeavesCount,
            total: row.totalDescendantLeavesCount
          }),
          isFolded: true,
          breakdown: info.breakdown,
          absentNames: info.absentNames,
          verbatimsList: info.verbatimsList
        };
      } else {
        const cell = getCell(row.name, colKey);
        pinnedCell.value = {
          rowName: row.name,
          colKey,
          colLabel,
          subtitle: t("diachronicViews.matrix.cellSubtitleNormal", {
            count: cell.count,
            interviews: cell.interviews.length
          }),
          isFolded: false,
          breakdown: [],
          absentNames: [],
          verbatimsList: cell.matchedItems
        };
      }
    }
    function exportMatrixCsv() {
      const columns = [
        { name: "synchronic", label: t("diachronicViews.matrix.cornerTitle"), field: "synchronic" },
        ...orderedColumns.value.map((col) => ({
          name: col.colKey,
          label: col.label,
          field: col.colKey
        })),
        { name: UNCATEGORIZED_COL_KEY, label: t("diachronicViews.matrix.unassignedColTitle"), field: UNCATEGORIZED_COL_KEY },
        { name: "total", label: t("diachronicViews.matrix.totalColTitle"), field: "total" }
      ];
      const rows = visibleRows.value.map((row) => {
        const record = {
          synchronic: `${"  ".repeat(row.depth)}${row.name}`
        };
        for (const col of orderedColumns.value) {
          record[col.colKey] = row.isFoldedParent ? getFoldedInfo(row, col.colKey).hiddenLeafOccurrences : getCell(row.name, col.colKey).count;
        }
        record[UNCATEGORIZED_COL_KEY] = row.isFoldedParent ? getFoldedInfo(row, UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences : getCell(row.name, UNCATEGORIZED_COL_KEY).count;
        record["total"] = row.isFoldedParent ? computeFoldedRowTotal(row, orderedColumns.value, matrixLookup.value) : computeRowTotal(row.name, orderedColumns.value, matrixLookup.value);
        return record;
      });
      const csv = exportDataAsCsv(columns, rows);
      const filename = timestampAdd(`${project.value?.name || "project"}-diachronic-synchronic-matrix.csv`);
      exportFile(filename, csv, "text/csv");
    }
    const __returned__ = { props, t, project, rootFolderName, gdcMap, gdcRoots, gdcMaxDepth, getGdcMeta, genericSynchronicTree, parsedInterviews, activeInterviewIds, activeParsedInterviews, toggleInterviewFilter, resetInterviewFilters, matrixHierarchyLevel, inheritParentGdcInMatrix, customMatrixColOrder, matrixZoom, expandedSyncRowNames, pinnedCell, dragSourceColIdx, dragOverColIdx, dragSourceGroupIdx, dragOverGroupIdx, tooltip, interviewSummaries, gdcDepthLevels, syncMeta, syncMaxDepth, syncDepthLevels, currentSyncLevel, defaultColumns, orderedColumns, isMatrixOrderCustomized, headerGroups, visibleRows, matrixLookup, formatSyncLevelLabel, setMatrixLevel, resetMatrixColumnOrder, setSyncHierarchyLevel, toggleSyncRowExpand, expandFromPopover, adjustMatrixZoom, resetMatrixZoom, onMatrixWheel, moveMatrixColumn, moveMatrixGroup, clearDragState, onColDragStart, onColDrop, onGroupDragStart, onGroupDrop, getColMomentCount, getCell, getFoldedInfo, getCellStyle, positionTooltip, onHoverCell, moveTooltip, hideTooltip, onClickCell, exportMatrixCsv, get UNCATEGORIZED_COL_KEY() {
      return UNCATEGORIZED_COL_KEY;
    }, get computeFoldedRowTotal() {
      return computeFoldedRowTotal;
    }, get computeRowTotal() {
      return computeRowTotal;
    }, FloatingDetailTooltip, InterviewFilterBar, MatrixCellPopover };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "matrix-view-root column fit no-wrap" };
const _hoisted_2 = { class: "view-header-bar row items-center justify-between q-px-md q-py-xs bg-white" };
const _hoisted_3 = { class: "row items-center q-gutter-sm" };
const _hoisted_4 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_5 = { class: "view-toolbar row items-center q-px-md q-py-xs q-gutter-sm" };
const _hoisted_6 = { class: "row items-center q-gutter-xs" };
const _hoisted_7 = { class: "text-caption text-weight-bold" };
const _hoisted_8 = { class: "row items-center q-gutter-xs" };
const _hoisted_9 = { class: "text-caption text-weight-bold" };
const _hoisted_10 = { class: "row items-center q-gutter-xs" };
const _hoisted_11 = { class: "text-caption text-weight-bold" };
const _hoisted_12 = ["title"];
const _hoisted_13 = ["disabled", "title"];
const _hoisted_14 = ["title"];
const _hoisted_15 = ["disabled", "title"];
const _hoisted_16 = {
  key: 0,
  class: "col flex flex-center text-grey-6 q-pa-xl"
};
const _hoisted_17 = {
  key: 1,
  class: "col matrix-canvas q-pa-sm"
};
const _hoisted_18 = { class: "sticky-matrix-thead" };
const _hoisted_19 = {
  class: "matrix-corner-th",
  rowspan: "2"
};
const _hoisted_20 = { class: "text-weight-bold" };
const _hoisted_21 = { class: "corner-hint" };
const _hoisted_22 = ["colspan", "title", "onDragstart", "onDragover", "onDrop"];
const _hoisted_23 = { class: "col-header-controls" };
const _hoisted_24 = ["disabled", "title", "onClick"];
const _hoisted_25 = { class: "row items-center justify-center no-wrap q-gutter-xs text-weight-bold" };
const _hoisted_26 = ["disabled", "title", "onClick"];
const _hoisted_27 = {
  rowspan: "2",
  class: "unassigned-col-th"
};
const _hoisted_28 = { class: "unassigned-col-sub" };
const _hoisted_29 = {
  rowspan: "2",
  class: "total-col-th"
};
const _hoisted_30 = ["title", "onDragstart", "onDragover", "onDrop"];
const _hoisted_31 = { class: "col-header-controls" };
const _hoisted_32 = ["disabled", "title", "onClick"];
const _hoisted_33 = { class: "row items-center justify-center no-wrap q-gutter-xs text-weight-bold" };
const _hoisted_34 = ["disabled", "title", "onClick"];
const _hoisted_35 = { class: "col-moments-sub" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = { class: "row items-center no-wrap q-gutter-xs" };
const _hoisted_38 = {
  key: 0,
  class: "text-grey-6"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = {
  key: 2,
  class: "sync-leaf-spacer"
};
const _hoisted_41 = {
  key: 3,
  title: "Aggregation"
};
const _hoisted_42 = {
  key: 4,
  title: "Specialization"
};
const _hoisted_43 = {
  key: 5,
  class: "row-folded-pill"
};
const _hoisted_44 = ["onMouseenter", "onClick"];
const _hoisted_45 = { class: "cell-count-badge" };
const _hoisted_46 = { class: "folded-loss-badge" };
const _hoisted_47 = { class: "folded-subcats-preview" };
const _hoisted_48 = { class: "cell-interview-tags" };
const _hoisted_49 = {
  key: 1,
  class: "empty-cell-dash"
};
const _hoisted_50 = { class: "cell-count-badge" };
const _hoisted_51 = { class: "cell-interview-tags" };
const _hoisted_52 = {
  key: 0,
  class: "cell-verbatim-preview"
};
const _hoisted_53 = {
  key: 1,
  class: "empty-cell-dash"
};
const _hoisted_54 = ["onMouseenter", "onClick"];
const _hoisted_55 = { class: "cell-count-badge unassigned-badge" };
const _hoisted_56 = { class: "folded-loss-badge" };
const _hoisted_57 = { class: "folded-subcats-preview" };
const _hoisted_58 = {
  key: 1,
  class: "empty-cell-dash"
};
const _hoisted_59 = { class: "cell-count-badge unassigned-badge" };
const _hoisted_60 = { class: "cell-interview-tags" };
const _hoisted_61 = {
  key: 1,
  class: "empty-cell-dash"
};
const _hoisted_62 = { class: "row-total-cell" };
const _hoisted_63 = { class: "folded-total-sub" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("div", _hoisted_3, [
        createVNode(QIcon, {
          name: "mdi-grid",
          color: "primary",
          size: "sm"
        }),
        createBaseVNode("span", _hoisted_4, toDisplayString($setup.t("diachronicViews.matrix.title")), 1)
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
          name: "mdi-table-column",
          size: "xs",
          color: "grey-8"
        }),
        createBaseVNode("span", _hoisted_7, toDisplayString($setup.t("diachronicViews.matrix.diachronicColsLabel")), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.gdcDepthLevels, (lvl) => {
          return openBlock(), createBlock(QBtn, {
            key: `gdc-lvl-${lvl}`,
            dense: "",
            "no-caps": "",
            size: "xs",
            unelevated: $setup.matrixHierarchyLevel === lvl,
            outline: $setup.matrixHierarchyLevel !== lvl,
            color: $setup.matrixHierarchyLevel === lvl ? "primary" : "grey-8",
            label: $setup.t("diachronicViews.common.level", { level: lvl }),
            onClick: ($event) => $setup.setMatrixLevel(lvl)
          }, null, 8, ["unelevated", "outline", "color", "label", "onClick"]);
        }), 128))
      ]),
      createBaseVNode("div", _hoisted_8, [
        createVNode(QIcon, {
          name: "mdi-file-tree",
          size: "xs",
          color: "grey-8"
        }),
        createBaseVNode("span", _hoisted_9, toDisplayString($setup.t("diachronicViews.matrix.synchronicRowsLabel")), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.syncDepthLevels, (lvl) => {
          return openBlock(), createBlock(QBtn, {
            key: `sync-lvl-${lvl}`,
            dense: "",
            "no-caps": "",
            size: "xs",
            unelevated: $setup.currentSyncLevel === lvl,
            outline: $setup.currentSyncLevel !== lvl,
            color: $setup.currentSyncLevel === lvl ? "primary" : "grey-8",
            label: $setup.formatSyncLevelLabel(lvl),
            onClick: ($event) => $setup.setSyncHierarchyLevel(lvl)
          }, null, 8, ["unelevated", "outline", "color", "label", "onClick"]);
        }), 128))
      ]),
      createBaseVNode("div", _hoisted_10, [
        createVNode(QIcon, {
          name: "mdi-magnify",
          size: "xs",
          color: "grey-8"
        }),
        createBaseVNode("span", _hoisted_11, toDisplayString($setup.t("diachronicViews.matrix.zoomLabel")), 1),
        createBaseVNode("div", {
          class: "zoom-controls-pill",
          title: $setup.t("diachronicViews.matrix.zoomTooltip")
        }, [
          createBaseVNode("button", {
            type: "button",
            class: "zoom-step-btn",
            disabled: $setup.matrixZoom <= 0.55,
            title: $setup.t("diachronicViews.matrix.zoomOutTooltip"),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.adjustMatrixZoom(-0.15))
          }, " − ", 8, _hoisted_13),
          createBaseVNode("span", {
            class: "zoom-pct-display",
            title: $setup.t("diachronicViews.matrix.zoomResetTooltip"),
            onClick: $setup.resetMatrixZoom
          }, toDisplayString(Math.round($setup.matrixZoom * 100)) + "% ", 9, _hoisted_14),
          createBaseVNode("button", {
            type: "button",
            class: "zoom-step-btn",
            disabled: $setup.matrixZoom >= 1.6,
            title: $setup.t("diachronicViews.matrix.zoomInTooltip"),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.adjustMatrixZoom(0.15))
          }, " + ", 8, _hoisted_15)
        ], 8, _hoisted_12),
        Math.abs($setup.matrixZoom - 1) > 0.01 ? (openBlock(), createBlock(QBtn, {
          key: 0,
          dense: "",
          flat: "",
          "no-caps": "",
          size: "xs",
          color: "primary",
          label: $setup.t("diachronicViews.matrix.resetZoom"),
          onClick: $setup.resetMatrixZoom
        }, null, 8, ["label"])) : createCommentVNode("", true)
      ]),
      $setup.isMatrixOrderCustomized ? (openBlock(), createBlock(QBtn, {
        key: 0,
        dense: "",
        outline: "",
        "no-caps": "",
        size: "xs",
        color: "primary",
        icon: "mdi-restore",
        label: $setup.t("diachronicViews.matrix.resetOrder"),
        onClick: $setup.resetMatrixColumnOrder
      }, null, 8, ["label"])) : createCommentVNode("", true),
      createVNode(QBtn, {
        dense: "",
        outline: "",
        "no-caps": "",
        size: "xs",
        color: "grey-8",
        icon: "mdi-download",
        label: $setup.t("diachronicViews.common.exportCsv"),
        disable: !$setup.visibleRows.length,
        onClick: $setup.exportMatrixCsv
      }, null, 8, ["label", "disable"]),
      createVNode(QSpace),
      createVNode(QCheckbox, {
        modelValue: $setup.inheritParentGdcInMatrix,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.inheritParentGdcInMatrix = $event),
        dense: "",
        size: "xs",
        label: $setup.t("diachronicViews.matrix.inheritedSubmoments")
      }, {
        default: withCtx(() => [
          createVNode(QTooltip, null, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.matrix.inheritedSubmomentsTooltip")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "label"])
    ]),
    !$setup.visibleRows.length ? (openBlock(), createElementBlock("div", _hoisted_16, toDisplayString($setup.genericSynchronicTree.length ? $setup.t("diachronicViews.common.noData") : $setup.t("diachronicViews.matrix.noSynchronicModel")), 1)) : (openBlock(), createElementBlock("div", _hoisted_17, [
      createBaseVNode("div", {
        class: "matrix-card",
        onWheel: _cache[7] || (_cache[7] = withModifiers(($event) => $setup.onMatrixWheel($event), ["prevent"]))
      }, [
        createBaseVNode("table", {
          class: "upmt-matrix-table",
          style: normalizeStyle({ "--mz": $setup.matrixZoom })
        }, [
          createBaseVNode("thead", _hoisted_18, [
            createBaseVNode("tr", null, [
              createBaseVNode("th", _hoisted_19, [
                createBaseVNode("div", _hoisted_20, toDisplayString($setup.t("diachronicViews.matrix.cornerTitle")), 1),
                createBaseVNode("div", _hoisted_21, toDisplayString($setup.t("diachronicViews.matrix.cornerHint", { zoom: Math.round($setup.matrixZoom * 100) })), 1)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.headerGroups, (grp, gIdx) => {
                return openBlock(), createElementBlock("th", {
                  key: grp.key,
                  colspan: grp.colspan,
                  class: normalizeClass(["matrix-group-th", { "drag-over": $setup.dragOverGroupIdx === gIdx }]),
                  style: normalizeStyle({
                    backgroundColor: grp.meta.bg,
                    color: grp.meta.text,
                    borderBottom: `2px solid ${grp.meta.border}`
                  }),
                  draggable: "true",
                  title: $setup.t("diachronicViews.matrix.dragGroupTooltip"),
                  onDragstart: ($event) => $setup.onGroupDragStart(gIdx, $event),
                  onDragover: withModifiers(($event) => $setup.dragOverGroupIdx = gIdx, ["prevent"]),
                  onDragleave: _cache[3] || (_cache[3] = ($event) => $setup.dragOverGroupIdx = null),
                  onDrop: ($event) => $setup.onGroupDrop(gIdx),
                  onDragend: $setup.clearDragState
                }, [
                  createBaseVNode("div", _hoisted_23, [
                    createBaseVNode("button", {
                      type: "button",
                      class: "col-move-btn",
                      disabled: gIdx === 0,
                      title: $setup.t("diachronicViews.matrix.moveGroupLeft"),
                      onClick: withModifiers(($event) => $setup.moveMatrixGroup(gIdx, -1), ["stop"])
                    }, " ◀ ", 8, _hoisted_24),
                    createBaseVNode("div", _hoisted_25, [
                      grp.gdcId ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        class: "d-box-icon",
                        style: normalizeStyle({ backgroundColor: grp.meta.badgeBg })
                      }, " D ", 4)) : (openBlock(), createBlock(QIcon, {
                        key: 1,
                        name: "mdi-folder-outline",
                        size: "14px"
                      })),
                      createBaseVNode("span", null, toDisplayString(grp.label), 1)
                    ]),
                    createBaseVNode("button", {
                      type: "button",
                      class: "col-move-btn",
                      disabled: gIdx === $setup.headerGroups.length - 1,
                      title: $setup.t("diachronicViews.matrix.moveGroupRight"),
                      onClick: withModifiers(($event) => $setup.moveMatrixGroup(gIdx, 1), ["stop"])
                    }, " ▶ ", 8, _hoisted_26)
                  ])
                ], 46, _hoisted_22);
              }), 128)),
              createBaseVNode("th", _hoisted_27, [
                createBaseVNode("div", null, toDisplayString($setup.t("diachronicViews.matrix.unassignedColTitle")), 1),
                createBaseVNode("small", _hoisted_28, toDisplayString($setup.t("diachronicViews.matrix.unassignedColSub")), 1)
              ]),
              createBaseVNode("th", _hoisted_29, toDisplayString($setup.t("diachronicViews.matrix.totalColTitle")), 1)
            ]),
            createBaseVNode("tr", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.orderedColumns, (col, colIdx) => {
                return openBlock(), createElementBlock("th", {
                  key: col.colKey,
                  class: normalizeClass(["matrix-col-th", { "drag-over": $setup.dragOverColIdx === colIdx }]),
                  style: normalizeStyle({ backgroundColor: $setup.getGdcMeta(col.gdcId).bg }),
                  draggable: "true",
                  title: $setup.t("diachronicViews.matrix.dragColTooltip"),
                  onDragstart: ($event) => $setup.onColDragStart(colIdx, $event),
                  onDragover: withModifiers(($event) => $setup.dragOverColIdx = colIdx, ["prevent"]),
                  onDragleave: _cache[4] || (_cache[4] = ($event) => $setup.dragOverColIdx = null),
                  onDrop: ($event) => $setup.onColDrop(colIdx),
                  onDragend: $setup.clearDragState
                }, [
                  createBaseVNode("div", _hoisted_31, [
                    createBaseVNode("button", {
                      type: "button",
                      class: "col-move-btn",
                      disabled: colIdx === 0,
                      title: $setup.t("diachronicViews.matrix.moveColLeft"),
                      onClick: withModifiers(($event) => $setup.moveMatrixColumn(colIdx, -1), ["stop"])
                    }, " ◀ ", 8, _hoisted_32),
                    createBaseVNode("div", _hoisted_33, [
                      createBaseVNode("span", {
                        class: "d-box-icon",
                        style: normalizeStyle({ backgroundColor: $setup.getGdcMeta(col.gdcId).badgeBg })
                      }, " D ", 4),
                      createBaseVNode("span", null, toDisplayString(col.label), 1)
                    ]),
                    createBaseVNode("button", {
                      type: "button",
                      class: "col-move-btn",
                      disabled: colIdx === $setup.orderedColumns.length - 1,
                      title: $setup.t("diachronicViews.matrix.moveColRight"),
                      onClick: withModifiers(($event) => $setup.moveMatrixColumn(colIdx, 1), ["stop"])
                    }, " ▶ ", 8, _hoisted_34)
                  ]),
                  createBaseVNode("div", _hoisted_35, toDisplayString($setup.t("diachronicViews.common.momentsCount", { count: $setup.getColMomentCount(col) })), 1)
                ], 46, _hoisted_30);
              }), 128))
            ])
          ]),
          createBaseVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.visibleRows, (row) => {
              return openBlock(), createElementBlock("tr", {
                key: row.name
              }, [
                createBaseVNode("td", {
                  class: "matrix-row-header",
                  style: normalizeStyle({
                    paddingLeft: `calc(${row.depth * 16 + 8}px * var(--mz))`,
                    fontWeight: row.depth < 2 ? "700" : "400",
                    backgroundColor: row.isFoldedParent ? "#fffbeb" : row.depth === 0 ? "#f8fafc" : "#fff"
                  }),
                  onClick: ($event) => row.hasChildren ? $setup.toggleSyncRowExpand(row.name) : void 0
                }, [
                  createBaseVNode("div", _hoisted_37, [
                    row.depth > 0 ? (openBlock(), createElementBlock("span", _hoisted_38, "└")) : createCommentVNode("", true),
                    row.hasChildren ? (openBlock(), createElementBlock("button", {
                      key: 1,
                      type: "button",
                      class: "sync-fold-btn",
                      onClick: withModifiers(($event) => $setup.toggleSyncRowExpand(row.name), ["stop"])
                    }, toDisplayString(row.isExpanded ? "−" : "+"), 9, _hoisted_39)) : (openBlock(), createElementBlock("span", _hoisted_40)),
                    _cache[9] || (_cache[9] = createBaseVNode("span", { class: "s-box-icon" }, "S", -1)),
                    row.abstractionType === "aggregation" ? (openBlock(), createElementBlock("span", _hoisted_41, "◊")) : createCommentVNode("", true),
                    row.abstractionType === "specialization" ? (openBlock(), createElementBlock("span", _hoisted_42, "△")) : createCommentVNode("", true),
                    createBaseVNode("span", null, toDisplayString(row.name), 1),
                    row.isFoldedParent ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString($setup.t("diachronicViews.matrix.foldedNodesBadge", { count: row.totalDescendantNodesCount })), 1)) : createCommentVNode("", true)
                  ])
                ], 12, _hoisted_36),
                (openBlock(true), createElementBlock(Fragment, null, renderList($setup.orderedColumns, (col) => {
                  return openBlock(), createElementBlock("td", {
                    key: `${row.name}__${col.colKey}`,
                    class: normalizeClass(["matrix-cell", {
                      "is-folded-cell": row.isFoldedParent && $setup.getFoldedInfo(row, col.colKey).hiddenLeafOccurrences > 0,
                      "selected-cell": $setup.pinnedCell?.rowName === row.name && $setup.pinnedCell?.colKey === col.colKey
                    }]),
                    style: normalizeStyle($setup.getCellStyle(row, col.colKey, col.gdcId)),
                    onMouseenter: ($event) => $setup.onHoverCell(row, col.colKey, col.label, $event),
                    onMousemove: _cache[5] || (_cache[5] = ($event) => $setup.moveTooltip($event)),
                    onMouseleave: $setup.hideTooltip,
                    onClick: ($event) => $setup.onClickCell(row, col.colKey, col.label)
                  }, [
                    row.isFoldedParent ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      $setup.getFoldedInfo(row, col.colKey).hiddenLeafOccurrences > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createBaseVNode("div", null, [
                          createBaseVNode("span", _hoisted_45, toDisplayString($setup.t("diachronicViews.matrix.foldedOccBadge", { count: $setup.getFoldedInfo(row, col.colKey).hiddenLeafOccurrences })), 1)
                        ]),
                        createBaseVNode("div", _hoisted_46, toDisplayString($setup.t("diachronicViews.matrix.foldedMaskedBadge", {
                          active: $setup.getFoldedInfo(row, col.colKey).activeLeavesCount,
                          total: row.totalDescendantLeavesCount
                        })), 1),
                        createBaseVNode("div", _hoisted_47, toDisplayString($setup.getFoldedInfo(row, col.colKey).summaryNames), 1),
                        createBaseVNode("div", _hoisted_48, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.getFoldedInfo(row, col.colKey).interviews, (intLabel) => {
                            return openBlock(), createElementBlock("span", {
                              key: intLabel,
                              class: "mini-int-tag"
                            }, toDisplayString(intLabel), 1);
                          }), 128))
                        ])
                      ], 64)) : (openBlock(), createElementBlock("span", _hoisted_49, [
                        _cache[10] || (_cache[10] = createTextVNode(" — ", -1)),
                        createBaseVNode("small", null, "(0/" + toDisplayString(row.totalDescendantLeavesCount) + ")", 1)
                      ]))
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      $setup.getCell(row.name, col.colKey).count > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createBaseVNode("span", _hoisted_50, toDisplayString($setup.getCell(row.name, col.colKey).count), 1),
                        createBaseVNode("div", _hoisted_51, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.getCell(row.name, col.colKey).interviews, (intLabel) => {
                            return openBlock(), createElementBlock("span", {
                              key: intLabel,
                              class: "mini-int-tag"
                            }, toDisplayString(intLabel), 1);
                          }), 128))
                        ]),
                        $setup.getCell(row.name, col.colKey).sampleVerbatim && $setup.matrixZoom >= 0.72 ? (openBlock(), createElementBlock("div", _hoisted_52, " ❝ " + toDisplayString($setup.getCell(row.name, col.colKey).sampleVerbatim), 1)) : createCommentVNode("", true)
                      ], 64)) : (openBlock(), createElementBlock("span", _hoisted_53, "—"))
                    ], 64))
                  ], 46, _hoisted_44);
                }), 128)),
                createBaseVNode("td", {
                  class: normalizeClass(["matrix-cell", {
                    "is-folded-cell": row.isFoldedParent && $setup.getFoldedInfo(row, $setup.UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences > 0,
                    "selected-cell": $setup.pinnedCell?.rowName === row.name && $setup.pinnedCell?.colKey === $setup.UNCATEGORIZED_COL_KEY
                  }]),
                  style: normalizeStyle($setup.getCellStyle(row, $setup.UNCATEGORIZED_COL_KEY, $setup.UNCATEGORIZED_COL_KEY)),
                  onMouseenter: ($event) => $setup.onHoverCell(row, $setup.UNCATEGORIZED_COL_KEY, $setup.t("diachronicViews.matrix.unassignedColTitle"), $event),
                  onMousemove: _cache[6] || (_cache[6] = ($event) => $setup.moveTooltip($event)),
                  onMouseleave: $setup.hideTooltip,
                  onClick: ($event) => $setup.onClickCell(row, $setup.UNCATEGORIZED_COL_KEY, $setup.t("diachronicViews.matrix.unassignedColTitle"))
                }, [
                  row.isFoldedParent ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    $setup.getFoldedInfo(row, $setup.UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createBaseVNode("div", null, [
                        createBaseVNode("span", _hoisted_55, toDisplayString($setup.t("diachronicViews.matrix.foldedOccBadge", { count: $setup.getFoldedInfo(row, $setup.UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences })), 1)
                      ]),
                      createBaseVNode("div", _hoisted_56, toDisplayString($setup.t("diachronicViews.matrix.foldedMaskedBadge", {
                        active: $setup.getFoldedInfo(row, $setup.UNCATEGORIZED_COL_KEY).activeLeavesCount,
                        total: row.totalDescendantLeavesCount
                      })), 1),
                      createBaseVNode("div", _hoisted_57, toDisplayString($setup.getFoldedInfo(row, $setup.UNCATEGORIZED_COL_KEY).summaryNames), 1)
                    ], 64)) : (openBlock(), createElementBlock("span", _hoisted_58, "—"))
                  ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    $setup.getCell(row.name, $setup.UNCATEGORIZED_COL_KEY).count > 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createBaseVNode("span", _hoisted_59, toDisplayString($setup.getCell(row.name, $setup.UNCATEGORIZED_COL_KEY).count), 1),
                      createBaseVNode("div", _hoisted_60, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.getCell(row.name, $setup.UNCATEGORIZED_COL_KEY).interviews, (intLabel) => {
                          return openBlock(), createElementBlock("span", {
                            key: intLabel,
                            class: "mini-int-tag"
                          }, toDisplayString(intLabel), 1);
                        }), 128))
                      ])
                    ], 64)) : (openBlock(), createElementBlock("span", _hoisted_61, "—"))
                  ], 64))
                ], 46, _hoisted_54),
                createBaseVNode("td", _hoisted_62, [
                  row.isFoldedParent ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createBaseVNode("div", null, "∑ " + toDisplayString($setup.computeFoldedRowTotal(row, $setup.orderedColumns, $setup.matrixLookup)), 1),
                    createBaseVNode("small", _hoisted_63, toDisplayString($setup.t("diachronicViews.matrix.foldedSubcatsCount", { count: row.totalDescendantLeavesCount })), 1)
                  ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createTextVNode(toDisplayString($setup.computeRowTotal(row.name, $setup.orderedColumns, $setup.matrixLookup)), 1)
                  ], 64))
                ])
              ]);
            }), 128))
          ])
        ], 4)
      ], 32)
    ])),
    createVNode($setup["MatrixCellPopover"], {
      cell: $setup.pinnedCell,
      onExpand: $setup.expandFromPopover,
      onClose: _cache[8] || (_cache[8] = ($event) => $setup.pinnedCell = null)
    }, null, 8, ["cell"]),
    createVNode($setup["FloatingDetailTooltip"], { tooltip: $setup.tooltip }, null, 8, ["tooltip"])
  ]);
}
const DiachronicSynchronicMatrixView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-709b516e"], ["__file", "DiachronicSynchronicMatrixView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "DiachronicSynchronicMatrixPage"
  },
  __name: "DiachronicSynchronicMatrixPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const __returned__ = { props, store, project, DiachronicViewLayout, DiachronicSynchronicMatrixView };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "fit" }, {
    default: withCtx(() => [
      $setup.project ? (openBlock(), createBlock($setup["DiachronicViewLayout"], {
        key: 0,
        "project-id": $props.projectId
      }, {
        default: withCtx(() => [
          createVNode($setup["DiachronicSynchronicMatrixView"], { "project-id": $props.projectId }, null, 8, ["project-id"])
        ]),
        _: 1
      }, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const DiachronicSynchronicMatrixPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "DiachronicSynchronicMatrixPage.vue"]]);
export {
  DiachronicSynchronicMatrixPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRGlhY2hyb25pY1N5bmNocm9uaWNNYXRyaXhQYWdlLURUTWk1Z21nLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvdXRpbHMvZGlhY2hyb25pYy9kaWFjaHJvbmljU3luY2hyb25pY01hdHJpeC50cyIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvTWF0cml4Q2VsbFBvcG92ZXIudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9EaWFjaHJvbmljU3luY2hyb25pY01hdHJpeFZpZXcudnVlIiwiLi4vLi4vLi4vc3JjL3BhZ2VzL0RpYWNocm9uaWNTeW5jaHJvbmljTWF0cml4UGFnZS52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBQdXJlIGNvbXB1dGF0aW9uIGVuZ2luZSBmb3IgVmlldyAzOiBEaWFjaHJvbmljIMOXIFN5bmNocm9uaWMgTWF0cml4LlxuICpcbiAqIENyb3NzLXRhYnVsYXRlcyBHZW5lcmljIERpYWNocm9uaWMgQ2F0ZWdvcmllcyAoY29sdW1ucywgaW4gbmF0dXJhbCBHREMgdHJlZVxuICogcHJlLW9yZGVyIHdpdGggb3B0aW9uYWwgbWFudWFsIHJlb3JkZXJpbmcpIGFnYWluc3QgdGhlIEdlbmVyaWMgU3luY2hyb25pY1xuICogaGllcmFyY2h5IChyb3dzLCBmb2xkYWJsZS9leHBhbmRhYmxlIGF0IGFueSBsZXZlbCksIHdpdGggZXhwbGljaXQgc3VtbWFyaWVzXG4gKiBvZiBtYXNrZWQgZGVzY2VuZGFudCBzdWJjYXRlZ29yaWVzIHdoZW5ldmVyIGEgcGFyZW50IHN5bmNocm9uaWMgcm93IGlzIGZvbGRlZC5cbiAqL1xuXG5pbXBvcnQgeyBnZXRHZGNEZXNjZW5kYW50SWRzLCBnZXRHZGNWaXN1YWxNZXRhLCB0cnVuY2F0ZVRleHQgfSBmcm9tICcuL2dkY1RyZWUnXG5pbXBvcnQgdHlwZSB7XG4gIEZvbGRlZENlbGxJbmZvLFxuICBGb2xkZWRMZWFmQnJlYWtkb3duLFxuICBHZGNOb2RlLFxuICBHZW5lcmljU3luY2hyb25pY1RyZWVOb2RlLFxuICBNYXRyaXhDZWxsRGF0YSxcbiAgTWF0cml4Q29sdW1uLFxuICBNYXRyaXhIZWFkZXJHcm91cCxcbiAgTWF0cml4TWF0Y2hlZEl0ZW0sXG4gIE1hdHJpeFN5bmNSb3dNZXRhLFxuICBQYXJzZWRJbnRlcnZpZXcsXG4gIFBhcnNlZE1vbWVudCxcbiAgU3luY0Rlc2NlbmRhbnRMZWFmLFxuICBWaXNpYmxlTWF0cml4Um93XG59IGZyb20gJy4vdHlwZXMnXG5cbi8qKiBTZW50aW5lbCBjb2x1bW4ga2V5IGZvciBtb21lbnRzIG5vdCBhc3NpZ25lZCB0byBhbnkgR0RDLiAqL1xuZXhwb3J0IGNvbnN0IFVOQ0FURUdPUklaRURfQ09MX0tFWSA9ICdVTkNBVEVHT1JJWkVEJ1xuXG4vKiogRW1wdHkgY2VsbCBzaW5nbGV0b24gcmV0dXJuZWQgd2hlbiBubyBkYXRhIGV4aXN0cyBhdCAocm93LCBjb2wpLiAqL1xuZXhwb3J0IGNvbnN0IEVNUFRZX01BVFJJWF9DRUxMOiBNYXRyaXhDZWxsRGF0YSA9IHtcbiAgY291bnQ6IDAsXG4gIGludGVydmlld3M6IFtdLFxuICBzYW1wbGVWZXJiYXRpbTogJycsXG4gIG1hdGNoZWRJdGVtczogW11cbn1cblxuLyoqXG4gKiBDb3VudCBkaXJlY3QgbW9tZW50cyBhc3NpZ25lZCB0byBhIHNwZWNpZmljIEdEQyBhY3Jvc3MgYWN0aXZlIGludGVydmlld3MuXG4gKi9cbmZ1bmN0aW9uIGNvdW50RGlyZWN0TW9tZW50c0ZvckdkYyAoXG4gIGdkY0lkOiBzdHJpbmcsXG4gIGFjdGl2ZUludGVydmlld3M6IFBhcnNlZEludGVydmlld1tdXG4pOiBudW1iZXIge1xuICBsZXQgY291bnQgPSAwXG4gIGZvciAoY29uc3QgcGkgb2YgYWN0aXZlSW50ZXJ2aWV3cykge1xuICAgIGZvciAoY29uc3QgbSBvZiBwaS5hbGxNb21lbnRzRmxhdCkge1xuICAgICAgaWYgKG0uZ2RjICYmIG0uZ2RjLmlkID09PSBnZGNJZCkge1xuICAgICAgICBjb3VudCsrXG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBjb3VudFxufVxuXG4vKipcbiAqIEJ1aWxkIGRlZmF1bHQgbWF0cml4IGNvbHVtbnMgaW4gbmF0dXJhbCBwcmUtb3JkZXIgb2YgdGhlIHByb2plY3QncyBHREMgdHJlZVxuICogZm9yIGEgZ2l2ZW4gaGllcmFyY2h5IGxldmVsICgxLi5tYXhEZXB0aCkuIEludGVybmFsIG5vZGVzIHNoYWxsb3dlciB0aGFuIHRoZVxuICogdGFyZ2V0IGxldmVsIHRoYXQgY2FycnkgZGlyZWN0IG1vbWVudHMgcmVjZWl2ZSBhIGRlZGljYXRlZCBgKGRpcmVjdClgIGNvbHVtbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRGVmYXVsdE1hdHJpeENvbHVtbnMgKFxuICBnZGNSb290czogR2RjTm9kZVtdLFxuICBnZGNNYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+LFxuICBhY3RpdmVJbnRlcnZpZXdzOiBQYXJzZWRJbnRlcnZpZXdbXSxcbiAgbGV2ZWw6IG51bWJlcixcbiAgcm9vdEZvbGRlck5hbWU6IHN0cmluZyxcbiAgZGlyZWN0U3VmZml4OiBzdHJpbmdcbik6IE1hdHJpeENvbHVtbltdIHtcbiAgY29uc3QgY29sczogTWF0cml4Q29sdW1uW10gPSBbXVxuXG4gIGZ1bmN0aW9uIHdhbGtUcmVlIChub2RlOiBHZGNOb2RlKTogdm9pZCB7XG4gICAgaWYgKG5vZGUuZGVwdGggPT09IGxldmVsKSB7XG4gICAgICBjb25zdCBwYXJlbnRPYmogPSBub2RlLnBhcmVudElkID8gZ2RjTWFwW25vZGUucGFyZW50SWRdIDogbnVsbFxuICAgICAgY29scy5wdXNoKHtcbiAgICAgICAgY29sS2V5OiBub2RlLmlkLFxuICAgICAgICBnZGNJZDogbm9kZS5pZCxcbiAgICAgICAgbGFiZWw6IG5vZGUubmFtZSxcbiAgICAgICAgZGlyZWN0T25seTogZmFsc2UsXG4gICAgICAgIGdyb3VwS2V5OiBwYXJlbnRPYmogPyBwYXJlbnRPYmouaWQgOiAnTU9ERUxfUk9PVCcsXG4gICAgICAgIGdyb3VwTGFiZWw6IHBhcmVudE9iaiA/IHBhcmVudE9iai5uYW1lIDogcm9vdEZvbGRlck5hbWUsXG4gICAgICAgIGdyb3VwR2RjSWQ6IHBhcmVudE9iaiA/IHBhcmVudE9iai5pZCA6IG51bGxcbiAgICAgIH0pXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAobm9kZS5kZXB0aCA8IGxldmVsKSB7XG4gICAgICBpZiAobm9kZS5jaGlsZHJlbi5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgcGFyZW50T2JqID0gbm9kZS5wYXJlbnRJZCA/IGdkY01hcFtub2RlLnBhcmVudElkXSA6IG51bGxcbiAgICAgICAgY29scy5wdXNoKHtcbiAgICAgICAgICBjb2xLZXk6IG5vZGUuaWQsXG4gICAgICAgICAgZ2RjSWQ6IG5vZGUuaWQsXG4gICAgICAgICAgbGFiZWw6IG5vZGUubmFtZSxcbiAgICAgICAgICBkaXJlY3RPbmx5OiBmYWxzZSxcbiAgICAgICAgICBncm91cEtleTogcGFyZW50T2JqID8gcGFyZW50T2JqLmlkIDogbm9kZS5pZCxcbiAgICAgICAgICBncm91cExhYmVsOiBwYXJlbnRPYmogPyBwYXJlbnRPYmoubmFtZSA6IG5vZGUubmFtZSxcbiAgICAgICAgICBncm91cEdkY0lkOiBwYXJlbnRPYmogPyBwYXJlbnRPYmouaWQgOiBub2RlLmlkXG4gICAgICAgIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkaXJlY3RDb3VudCA9IGNvdW50RGlyZWN0TW9tZW50c0ZvckdkYyhub2RlLmlkLCBhY3RpdmVJbnRlcnZpZXdzKVxuICAgICAgICBpZiAoZGlyZWN0Q291bnQgPiAwKSB7XG4gICAgICAgICAgY29scy5wdXNoKHtcbiAgICAgICAgICAgIGNvbEtleTogYCR7bm9kZS5pZH1fX2RpcmVjdGAsXG4gICAgICAgICAgICBnZGNJZDogbm9kZS5pZCxcbiAgICAgICAgICAgIGxhYmVsOiBgJHtub2RlLm5hbWV9ICR7ZGlyZWN0U3VmZml4fWAsXG4gICAgICAgICAgICBkaXJlY3RPbmx5OiB0cnVlLFxuICAgICAgICAgICAgZ3JvdXBLZXk6IG5vZGUuaWQsXG4gICAgICAgICAgICBncm91cExhYmVsOiBub2RlLm5hbWUsXG4gICAgICAgICAgICBncm91cEdkY0lkOiBub2RlLmlkXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGNoIG9mIG5vZGUuY2hpbGRyZW4pIHtcbiAgICAgICAgICB3YWxrVHJlZShjaClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3Qgcm9vdCBvZiBnZGNSb290cykge1xuICAgIHdhbGtUcmVlKHJvb3QpXG4gIH1cbiAgcmV0dXJuIGNvbHNcbn1cblxuLyoqXG4gKiBBcHBseSBhbiBvcHRpb25hbCB1c2VyLWRlZmluZWQgY29sdW1uIG9yZGVyIChgY3VzdG9tQ29sS2V5c2ApIHdoaWxlIGtlZXBpbmdcbiAqIGFueSBuZXdseSBhcHBlYXJpbmcgY29sdW1ucyBhcHBlbmRlZCBpbiBuYXR1cmFsIHRyZWUgb3JkZXIuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhcHBseUN1c3RvbUNvbHVtbk9yZGVyIChcbiAgZGVmYXVsdHM6IE1hdHJpeENvbHVtbltdLFxuICBjdXN0b21Db2xLZXlzOiBzdHJpbmdbXVxuKTogTWF0cml4Q29sdW1uW10ge1xuICBpZiAoIWN1c3RvbUNvbEtleXMubGVuZ3RoKSByZXR1cm4gZGVmYXVsdHNcbiAgY29uc3QgYnlLZXk6IFJlY29yZDxzdHJpbmcsIE1hdHJpeENvbHVtbj4gPSB7fVxuICBmb3IgKGNvbnN0IGMgb2YgZGVmYXVsdHMpIGJ5S2V5W2MuY29sS2V5XSA9IGNcbiAgY29uc3Qgb3JkZXJlZCA9IGN1c3RvbUNvbEtleXNcbiAgICAubWFwKChrKSA9PiBieUtleVtrXSlcbiAgICAuZmlsdGVyKChjKTogYyBpcyBNYXRyaXhDb2x1bW4gPT4gQm9vbGVhbihjKSlcbiAgZm9yIChjb25zdCBjIG9mIGRlZmF1bHRzKSB7XG4gICAgaWYgKCFvcmRlcmVkLnNvbWUoKG8pID0+IG8uY29sS2V5ID09PSBjLmNvbEtleSkpIHtcbiAgICAgIG9yZGVyZWQucHVzaChjKVxuICAgIH1cbiAgfVxuICByZXR1cm4gb3JkZXJlZFxufVxuXG4vKipcbiAqIEdyb3VwIGNvbnRpZ3VvdXMgb3JkZXJlZCBjb2x1bW5zIGJ5IHRoZWlyIHBhcmVudCBgZ3JvdXBLZXlgIHRvIHJlbmRlclxuICogbXVsdGktY29sdW1uIHBhcmVudCBoZWFkZXJzIGNsZWFubHkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZE1hdHJpeEhlYWRlckdyb3VwcyAoXG4gIG9yZGVyZWRDb2xzOiBNYXRyaXhDb2x1bW5bXSxcbiAgZ2RjTWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPlxuKTogTWF0cml4SGVhZGVyR3JvdXBbXSB7XG4gIGNvbnN0IGdyb3VwczogTWF0cml4SGVhZGVyR3JvdXBbXSA9IFtdXG4gIGZvciAoY29uc3QgY29sIG9mIG9yZGVyZWRDb2xzKSB7XG4gICAgY29uc3QgbGFzdCA9IGdyb3Vwc1tncm91cHMubGVuZ3RoIC0gMV1cbiAgICBpZiAobGFzdCAmJiBsYXN0Lmdyb3VwS2V5ID09PSBjb2wuZ3JvdXBLZXkpIHtcbiAgICAgIGxhc3QuY29sc3BhbisrXG4gICAgICBsYXN0LmNvbEtleXMucHVzaChjb2wuY29sS2V5KVxuICAgIH0gZWxzZSB7XG4gICAgICBncm91cHMucHVzaCh7XG4gICAgICAgIGtleTogYCR7Y29sLmdyb3VwS2V5fV9fJHtncm91cHMubGVuZ3RofWAsXG4gICAgICAgIGdyb3VwS2V5OiBjb2wuZ3JvdXBLZXksXG4gICAgICAgIGxhYmVsOiBjb2wuZ3JvdXBMYWJlbCxcbiAgICAgICAgZ2RjSWQ6IGNvbC5ncm91cEdkY0lkLFxuICAgICAgICBtZXRhOiBjb2wuZ3JvdXBHZGNJZFxuICAgICAgICAgID8gZ2V0R2RjVmlzdWFsTWV0YShjb2wuZ3JvdXBHZGNJZCwgZ2RjTWFwKVxuICAgICAgICAgIDogeyBiZzogJyNlOWVlZjUnLCBiYWRnZUJnOiAnIzQ3NTU2OScsIG1vbWVudEJnOiAnI2ZmZmZmZicsIHRleHQ6ICcjMWUyOTNiJywgYm9yZGVyOiAnIzk0YTNiOCcgfSxcbiAgICAgICAgY29sc3BhbjogMSxcbiAgICAgICAgY29sS2V5czogW2NvbC5jb2xLZXldXG4gICAgICB9KVxuICAgIH1cbiAgfVxuICByZXR1cm4gZ3JvdXBzXG59XG5cbi8qKlxuICogQ2hlY2sgd2hldGhlciBhIG1vbWVudCBtYXRjaGVzIGEgZ2l2ZW4gZGlhY2hyb25pYyBtYXRyaXggY29sdW1uLFxuICogb3B0aW9uYWxseSBpbmhlcml0aW5nIGl0cyBwYXJlbnQgbW9tZW50J3MgR0RDIHdoZW4gYGluaGVyaXRQYXJlbnRHZGNgIGlzIHRydWUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBtb21lbnRNYXRjaGVzTWF0cml4Q29sdW1uIChcbiAgbW9tZW50OiBQYXJzZWRNb21lbnQsXG4gIGNvbDogUGljazxNYXRyaXhDb2x1bW4sICdjb2xLZXknIHwgJ2dkY0lkJyB8ICdkaXJlY3RPbmx5Jz4sXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT4sXG4gIGluaGVyaXRQYXJlbnRHZGM6IGJvb2xlYW5cbik6IGJvb2xlYW4ge1xuICBjb25zdCBlZmZlY3RpdmVHZGMgPSBpbmhlcml0UGFyZW50R2RjID8gKG1vbWVudC5nZGMgfHwgbW9tZW50LmluaGVyaXRlZEdkYykgOiBtb21lbnQuZ2RjXG4gIGlmIChjb2wuY29sS2V5ID09PSBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpIHtcbiAgICByZXR1cm4gIWVmZmVjdGl2ZUdkY1xuICB9XG4gIGlmICghZWZmZWN0aXZlR2RjKSByZXR1cm4gZmFsc2VcbiAgaWYgKGNvbC5kaXJlY3RPbmx5KSB7XG4gICAgcmV0dXJuIGVmZmVjdGl2ZUdkYy5pZCA9PT0gY29sLmdkY0lkXG4gIH1cbiAgY29uc3QgdGFyZ2V0SWRzID0gZ2V0R2RjRGVzY2VuZGFudElkcyhjb2wuZ2RjSWQsIGdkY01hcClcbiAgcmV0dXJuIHRhcmdldElkcy5pbmNsdWRlcyhlZmZlY3RpdmVHZGMuaWQpXG59XG5cbi8qKlxuICogQ291bnQgaG93IG1hbnkgZGlyZWN0bHktY2F0ZWdvcml6ZWQgbW9tZW50cyBiZWxvbmcgdG8gYSBtYXRyaXggY29sdW1uXG4gKiAoYXZvaWRzIGRvdWJsZS1jb3VudGluZyBzdWItbW9tZW50cyBpbiB0aGUgY29sdW1uIGhlYWRlciBzdW1tYXJ5KS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldE1hdHJpeENvbHVtbk1vbWVudENvdW50IChcbiAgY29sOiBNYXRyaXhDb2x1bW4sXG4gIGFjdGl2ZUludGVydmlld3M6IFBhcnNlZEludGVydmlld1tdLFxuICBnZGNNYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+XG4pOiBudW1iZXIge1xuICBsZXQgY291bnQgPSAwXG4gIGNvbnN0IHRhcmdldElkcyA9IGNvbC5kaXJlY3RPbmx5ID8gW2NvbC5nZGNJZF0gOiBnZXRHZGNEZXNjZW5kYW50SWRzKGNvbC5nZGNJZCwgZ2RjTWFwKVxuICBmb3IgKGNvbnN0IHBpIG9mIGFjdGl2ZUludGVydmlld3MpIHtcbiAgICBmb3IgKGNvbnN0IG0gb2YgcGkuYWxsTW9tZW50c0ZsYXQpIHtcbiAgICAgIGlmICghbS5nZGMpIGNvbnRpbnVlXG4gICAgICBpZiAodGFyZ2V0SWRzLmluY2x1ZGVzKG0uZ2RjLmlkKSkge1xuICAgICAgICBjb3VudCsrXG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBjb3VudFxufVxuXG4vKipcbiAqIEZsYXR0ZW4gdGhlIG1lcmdlZCBnZW5lcmljIHN5bmNocm9uaWMgdHJlZSBpbnRvIHJvdyBtZXRhZGF0YSB3aXRoIGVhY2hcbiAqIG5vZGUncyBkZXNjZW5kYW50IGxlYXZlcyBwcmVjb21wdXRlZCBmb3IgZm9sZGVkLWNlbGwgYWdncmVnYXRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEFsbFN5bmNSb3dNZXRhIChcbiAgc3luY1Jvb3RzOiBHZW5lcmljU3luY2hyb25pY1RyZWVOb2RlW11cbik6IHtcbiAgcm93czogTWF0cml4U3luY1Jvd01ldGFbXVxuICBwYXJlbnROYW1lczogc3RyaW5nW11cbiAgbWF4RGVwdGg6IG51bWJlclxufSB7XG4gIGNvbnN0IHJvd3M6IE1hdHJpeFN5bmNSb3dNZXRhW10gPSBbXVxuICBjb25zdCBwYXJlbnROYW1lczogc3RyaW5nW10gPSBbXVxuICBsZXQgbWF4RGVwdGggPSAwXG5cbiAgZnVuY3Rpb24gY29sbGVjdERlc2NlbmRhbnRMZWF2ZXMgKFxuICAgIG5vZGU6IEdlbmVyaWNTeW5jaHJvbmljVHJlZU5vZGUsXG4gICAgcHJlZml4ID0gJydcbiAgKTogeyBsZWF2ZXM6IFN5bmNEZXNjZW5kYW50TGVhZltdOyB0b3RhbE5vZGVzOiBudW1iZXIgfSB7XG4gICAgY29uc3QgbGVhdmVzOiBTeW5jRGVzY2VuZGFudExlYWZbXSA9IFtdXG4gICAgbGV0IHRvdGFsTm9kZXMgPSAwXG4gICAgZm9yIChjb25zdCBjaCBvZiBub2RlLmNoaWxkcmVuKSB7XG4gICAgICB0b3RhbE5vZGVzKytcbiAgICAgIGNvbnN0IGNoUGF0aCA9IHByZWZpeCA/IGAke3ByZWZpeH0g4oC6ICR7Y2gubmFtZX1gIDogY2gubmFtZVxuICAgICAgaWYgKGNoLmNoaWxkcmVuLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBsZWF2ZXMucHVzaCh7IG5hbWU6IGNoLm5hbWUsIHBhdGhMYWJlbDogY2hQYXRoIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBzdWIgPSBjb2xsZWN0RGVzY2VuZGFudExlYXZlcyhjaCwgY2hQYXRoKVxuICAgICAgICBsZWF2ZXMucHVzaCguLi5zdWIubGVhdmVzKVxuICAgICAgICB0b3RhbE5vZGVzICs9IHN1Yi50b3RhbE5vZGVzXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7IGxlYXZlcywgdG90YWxOb2RlcyB9XG4gIH1cblxuICBmdW5jdGlvbiB3YWxrU3luYyAobm9kZTogR2VuZXJpY1N5bmNocm9uaWNUcmVlTm9kZSwgZGVwdGggPSAwKTogdm9pZCB7XG4gICAgY29uc3QgbGV2ZWwgPSBkZXB0aCArIDFcbiAgICBpZiAobGV2ZWwgPiBtYXhEZXB0aCkgbWF4RGVwdGggPSBsZXZlbFxuICAgIGNvbnN0IGhhc0NoaWxkcmVuID0gbm9kZS5jaGlsZHJlbi5sZW5ndGggPiAwXG4gICAgaWYgKGhhc0NoaWxkcmVuKSBwYXJlbnROYW1lcy5wdXNoKG5vZGUubmFtZSlcbiAgICBjb25zdCB7IGxlYXZlcywgdG90YWxOb2RlcyB9ID0gY29sbGVjdERlc2NlbmRhbnRMZWF2ZXMobm9kZSlcbiAgICByb3dzLnB1c2goe1xuICAgICAgbmFtZTogbm9kZS5uYW1lLFxuICAgICAgYWJzdHJhY3Rpb25UeXBlOiBub2RlLmFic3RyYWN0aW9uVHlwZSxcbiAgICAgIGRlcHRoLFxuICAgICAgaGFzQ2hpbGRyZW4sXG4gICAgICBkZXNjZW5kYW50TGVhZk5vZGVzOiBsZWF2ZXMsXG4gICAgICB0b3RhbERlc2NlbmRhbnRMZWF2ZXNDb3VudDogbGVhdmVzLmxlbmd0aCxcbiAgICAgIHRvdGFsRGVzY2VuZGFudE5vZGVzQ291bnQ6IHRvdGFsTm9kZXNcbiAgICB9KVxuICAgIGZvciAoY29uc3QgY2ggb2Ygbm9kZS5jaGlsZHJlbikge1xuICAgICAgd2Fsa1N5bmMoY2gsIGRlcHRoICsgMSlcbiAgICB9XG4gIH1cblxuICBmb3IgKGNvbnN0IHJvb3Qgb2Ygc3luY1Jvb3RzKSB7XG4gICAgd2Fsa1N5bmMocm9vdCwgMClcbiAgfVxuICByZXR1cm4geyByb3dzLCBwYXJlbnROYW1lcywgbWF4RGVwdGggfVxufVxuXG4vKipcbiAqIENvbXB1dGUgd2hpY2ggc3luY2hyb25pYyByb3dzIGFyZSB2aXNpYmxlIGdpdmVuIHRoZSBjdXJyZW50IGBleHBhbmRlZFJvd05hbWVzYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVWaXNpYmxlTWF0cml4Um93cyAoXG4gIHN5bmNSb290czogR2VuZXJpY1N5bmNocm9uaWNUcmVlTm9kZVtdLFxuICBhbGxSb3dzOiBNYXRyaXhTeW5jUm93TWV0YVtdLFxuICBleHBhbmRlZFJvd05hbWVzOiBzdHJpbmdbXVxuKTogVmlzaWJsZU1hdHJpeFJvd1tdIHtcbiAgY29uc3QgbWV0YUJ5TmFtZTogUmVjb3JkPHN0cmluZywgTWF0cml4U3luY1Jvd01ldGE+ID0ge31cbiAgZm9yIChjb25zdCByIG9mIGFsbFJvd3MpIG1ldGFCeU5hbWVbci5uYW1lXSA9IHJcblxuICBjb25zdCBvdXQ6IFZpc2libGVNYXRyaXhSb3dbXSA9IFtdXG5cbiAgZnVuY3Rpb24gd2Fsa1Zpc2libGUgKG5vZGU6IEdlbmVyaWNTeW5jaHJvbmljVHJlZU5vZGUsIGRlcHRoID0gMCk6IHZvaWQge1xuICAgIGNvbnN0IG1ldGEgPSBtZXRhQnlOYW1lW25vZGUubmFtZV1cbiAgICBpZiAoIW1ldGEpIHJldHVyblxuICAgIGNvbnN0IGhhc0NoaWxkcmVuID0gbm9kZS5jaGlsZHJlbi5sZW5ndGggPiAwXG4gICAgY29uc3QgaXNFeHBhbmRlZCA9IGhhc0NoaWxkcmVuICYmIGV4cGFuZGVkUm93TmFtZXMuaW5jbHVkZXMobm9kZS5uYW1lKVxuICAgIG91dC5wdXNoKHtcbiAgICAgIC4uLm1ldGEsXG4gICAgICBkZXB0aCxcbiAgICAgIGhhc0NoaWxkcmVuLFxuICAgICAgaXNFeHBhbmRlZCxcbiAgICAgIGlzRm9sZGVkUGFyZW50OiBoYXNDaGlsZHJlbiAmJiAhaXNFeHBhbmRlZFxuICAgIH0pXG4gICAgaWYgKGlzRXhwYW5kZWQpIHtcbiAgICAgIGZvciAoY29uc3QgY2ggb2Ygbm9kZS5jaGlsZHJlbikge1xuICAgICAgICB3YWxrVmlzaWJsZShjaCwgZGVwdGggKyAxKVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3Qgcm9vdCBvZiBzeW5jUm9vdHMpIHtcbiAgICB3YWxrVmlzaWJsZShyb290LCAwKVxuICB9XG4gIHJldHVybiBvdXRcbn1cblxuLyoqXG4gKiBDb21wdXRlIHRoZSBmdWxsIGxvb2t1cCB0YWJsZSBgbG9va3VwW3Jvd05hbWVdW2NvbEtleV1gIGFjcm9zcyBhbGwgc3luY2hyb25pY1xuICogcm93cyAoZXZlbiBjdXJyZW50bHkgZm9sZGVkIG9uZXMpIGFuZCBhbGwgZGlhY2hyb25pYyBjb2x1bW5zICsgVU5DQVRFR09SSVpFRC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVNYXRyaXhMb29rdXAgKFxuICBhbGxTeW5jUm93czogTWF0cml4U3luY1Jvd01ldGFbXSxcbiAgb3JkZXJlZENvbHM6IE1hdHJpeENvbHVtbltdLFxuICBhY3RpdmVJbnRlcnZpZXdzOiBQYXJzZWRJbnRlcnZpZXdbXSxcbiAgZ2RjTWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPixcbiAgaW5oZXJpdFBhcmVudEdkYzogYm9vbGVhblxuKTogUmVjb3JkPHN0cmluZywgUmVjb3JkPHN0cmluZywgTWF0cml4Q2VsbERhdGE+PiB7XG4gIGNvbnN0IHRhYmxlOiBSZWNvcmQ8c3RyaW5nLCBSZWNvcmQ8c3RyaW5nLCBNYXRyaXhDZWxsRGF0YT4+ID0ge31cbiAgY29uc3QgYWxsQ29sczogQXJyYXk8UGljazxNYXRyaXhDb2x1bW4sICdjb2xLZXknIHwgJ2dkY0lkJyB8ICdkaXJlY3RPbmx5Jz4+ID0gW1xuICAgIC4uLm9yZGVyZWRDb2xzLFxuICAgIHsgY29sS2V5OiBVTkNBVEVHT1JJWkVEX0NPTF9LRVksIGdkY0lkOiBVTkNBVEVHT1JJWkVEX0NPTF9LRVksIGRpcmVjdE9ubHk6IGZhbHNlIH1cbiAgXVxuXG4gIGZvciAoY29uc3Qgcm93IG9mIGFsbFN5bmNSb3dzKSB7XG4gICAgY29uc3Qgcm93QnVja2V0OiBSZWNvcmQ8c3RyaW5nLCBNYXRyaXhDZWxsRGF0YT4gPSB7fVxuICAgIGZvciAoY29uc3QgY29sIG9mIGFsbENvbHMpIHtcbiAgICAgIGxldCBjb3VudCA9IDBcbiAgICAgIGNvbnN0IGludGVydmlld3NTZXQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICAgICAgbGV0IHNhbXBsZVZlcmJhdGltID0gJydcbiAgICAgIGNvbnN0IG1hdGNoZWRJdGVtczogTWF0cml4TWF0Y2hlZEl0ZW1bXSA9IFtdXG5cbiAgICAgIGZvciAoY29uc3QgcGkgb2YgYWN0aXZlSW50ZXJ2aWV3cykge1xuICAgICAgICBmb3IgKGNvbnN0IG0gb2YgcGkuYWxsTW9tZW50c0ZsYXQpIHtcbiAgICAgICAgICBpZiAoIW1vbWVudE1hdGNoZXNNYXRyaXhDb2x1bW4obSwgY29sLCBnZGNNYXAsIGluaGVyaXRQYXJlbnRHZGMpKSBjb250aW51ZVxuICAgICAgICAgIGNvbnN0IHN5bmNNYXRjaGVzID0gbS5zeW5jaHJvbmljQ2F0ZWdvcmllc0ZsYXQuZmlsdGVyKChzKSA9PiBzLm5hbWUgPT09IHJvdy5uYW1lKVxuICAgICAgICAgIGlmIChzeW5jTWF0Y2hlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb3VudCArPSBzeW5jTWF0Y2hlcy5sZW5ndGhcbiAgICAgICAgICAgIGludGVydmlld3NTZXQuYWRkKG0uaW50ZXJ2aWV3U2hvcnQpXG4gICAgICAgICAgICBjb25zdCB2ZXJiYXRpbXMgPSBzeW5jTWF0Y2hlcy5mbGF0TWFwKChzKSA9PiBzLmRlc2NyaXB0ZW1zLm1hcCgoZCkgPT4gZC50ZXh0KSlcbiAgICAgICAgICAgIGNvbnN0IGZhbGxiYWNrVmVyYmF0aW1zID0gdmVyYmF0aW1zLmxlbmd0aFxuICAgICAgICAgICAgICA/IHZlcmJhdGltc1xuICAgICAgICAgICAgICA6IG0uZGVzY3JpcHRlbXMubWFwKChkKSA9PiBkLnRleHQpXG4gICAgICAgICAgICBpZiAoIXNhbXBsZVZlcmJhdGltICYmIGZhbGxiYWNrVmVyYmF0aW1zLmxlbmd0aCkge1xuICAgICAgICAgICAgICBzYW1wbGVWZXJiYXRpbSA9IHRydW5jYXRlVGV4dChmYWxsYmFja1ZlcmJhdGltc1swXSB8fCAnJywgMjYpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBtYXRjaGVkSXRlbXMucHVzaCh7XG4gICAgICAgICAgICAgIG1vbWVudE5hbWU6IG0ubmFtZSxcbiAgICAgICAgICAgICAgc3ViY2F0TmFtZTogcm93Lm5hbWUsXG4gICAgICAgICAgICAgIGludGVydmlld0lkOiBtLmludGVydmlld0lkLFxuICAgICAgICAgICAgICBpbnRlcnZpZXdMYWJlbDogbS5wYXJ0aWNpcGFudE5hbWVcbiAgICAgICAgICAgICAgICA/IGAke20uaW50ZXJ2aWV3TmFtZX0gKCR7bS5wYXJ0aWNpcGFudE5hbWV9KWBcbiAgICAgICAgICAgICAgICA6IG0uaW50ZXJ2aWV3TmFtZSxcbiAgICAgICAgICAgICAgdmVyYmF0aW1zOiBmYWxsYmFja1ZlcmJhdGltc1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcm93QnVja2V0W2NvbC5jb2xLZXldID0ge1xuICAgICAgICBjb3VudCxcbiAgICAgICAgaW50ZXJ2aWV3czogQXJyYXkuZnJvbShpbnRlcnZpZXdzU2V0KSxcbiAgICAgICAgc2FtcGxlVmVyYmF0aW0sXG4gICAgICAgIG1hdGNoZWRJdGVtc1xuICAgICAgfVxuICAgIH1cbiAgICB0YWJsZVtyb3cubmFtZV0gPSByb3dCdWNrZXRcbiAgfVxuXG4gIHJldHVybiB0YWJsZVxufVxuXG4vKipcbiAqIENvbXB1dGUgdGhlIGV4cGxpY2l0IHN1bW1hcnkgb2YgbWFza2VkIGRlc2NlbmRhbnQgbGVhZiBvY2N1cnJlbmNlcyBmb3IgYVxuICogZm9sZGVkIHBhcmVudCBzeW5jaHJvbmljIHJvdyBhdCBhIGdpdmVuIGRpYWNocm9uaWMgY29sdW1uLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUZvbGRlZENlbGxJbmZvIChcbiAgcm93OiBNYXRyaXhTeW5jUm93TWV0YSxcbiAgY29sS2V5OiBzdHJpbmcsXG4gIGxvb2t1cDogUmVjb3JkPHN0cmluZywgUmVjb3JkPHN0cmluZywgTWF0cml4Q2VsbERhdGE+PlxuKTogRm9sZGVkQ2VsbEluZm8ge1xuICBpZiAoIXJvdy5kZXNjZW5kYW50TGVhZk5vZGVzLmxlbmd0aCkge1xuICAgIHJldHVybiB7XG4gICAgICBoaWRkZW5MZWFmT2NjdXJyZW5jZXM6IDAsXG4gICAgICBhY3RpdmVMZWF2ZXNDb3VudDogMCxcbiAgICAgIHN1bW1hcnlOYW1lczogJycsXG4gICAgICBpbnRlcnZpZXdzOiBbXSxcbiAgICAgIGJyZWFrZG93bjogW10sXG4gICAgICBhYnNlbnROYW1lczogW10sXG4gICAgICB2ZXJiYXRpbXNMaXN0OiBbXVxuICAgIH1cbiAgfVxuXG4gIGxldCBoaWRkZW5MZWFmT2NjdXJyZW5jZXMgPSAwXG4gIGNvbnN0IGludGVydmlld3NTZXQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICBjb25zdCBicmVha2Rvd246IEZvbGRlZExlYWZCcmVha2Rvd25bXSA9IFtdXG4gIGNvbnN0IGFic2VudE5hbWVzOiBzdHJpbmdbXSA9IFtdXG4gIGNvbnN0IHZlcmJhdGltc0xpc3Q6IE1hdHJpeE1hdGNoZWRJdGVtW10gPSBbXVxuXG4gIGZvciAoY29uc3QgbGVhZiBvZiByb3cuZGVzY2VuZGFudExlYWZOb2Rlcykge1xuICAgIGNvbnN0IGxlYWZDZWxsID0gbG9va3VwW2xlYWYubmFtZV0/Lltjb2xLZXldID8/IEVNUFRZX01BVFJJWF9DRUxMXG4gICAgaWYgKGxlYWZDZWxsLmNvdW50ID4gMCkge1xuICAgICAgaGlkZGVuTGVhZk9jY3VycmVuY2VzICs9IGxlYWZDZWxsLmNvdW50XG4gICAgICBmb3IgKGNvbnN0IGludExhYmVsIG9mIGxlYWZDZWxsLmludGVydmlld3MpIGludGVydmlld3NTZXQuYWRkKGludExhYmVsKVxuICAgICAgYnJlYWtkb3duLnB1c2goe1xuICAgICAgICBuYW1lOiBsZWFmLm5hbWUsXG4gICAgICAgIHBhdGhMYWJlbDogbGVhZi5wYXRoTGFiZWwsXG4gICAgICAgIGNvdW50OiBsZWFmQ2VsbC5jb3VudCxcbiAgICAgICAgaW50ZXJ2aWV3czogbGVhZkNlbGwuaW50ZXJ2aWV3c1xuICAgICAgfSlcbiAgICAgIGZvciAoY29uc3QgaXRlbSBvZiBsZWFmQ2VsbC5tYXRjaGVkSXRlbXMpIHtcbiAgICAgICAgdmVyYmF0aW1zTGlzdC5wdXNoKGl0ZW0pXG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGFic2VudE5hbWVzLnB1c2gobGVhZi5uYW1lKVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHN1bW1hcnlOYW1lcyA9IGJyZWFrZG93bi5tYXAoKGIpID0+IGAke2IubmFtZX0gKCR7Yi5jb3VudH0pYCkuam9pbignLCAnKVxuXG4gIHJldHVybiB7XG4gICAgaGlkZGVuTGVhZk9jY3VycmVuY2VzLFxuICAgIGFjdGl2ZUxlYXZlc0NvdW50OiBicmVha2Rvd24ubGVuZ3RoLFxuICAgIHN1bW1hcnlOYW1lcyxcbiAgICBpbnRlcnZpZXdzOiBBcnJheS5mcm9tKGludGVydmlld3NTZXQpLFxuICAgIGJyZWFrZG93bixcbiAgICBhYnNlbnROYW1lcyxcbiAgICB2ZXJiYXRpbXNMaXN0XG4gIH1cbn1cblxuLyoqXG4gKiBDb21wdXRlIHRoZSB0b3RhbCBvY2N1cnJlbmNlIGNvdW50IGFjcm9zcyBhbGwgY29sdW1ucyAoaW5jbHVkaW5nIFVuYXNzaWduZWQpXG4gKiBmb3IgYW4gZXhwYW5kZWQgb3IgbGVhZiBzeW5jaHJvbmljIHJvdy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVSb3dUb3RhbCAoXG4gIHJvd05hbWU6IHN0cmluZyxcbiAgb3JkZXJlZENvbHM6IE1hdHJpeENvbHVtbltdLFxuICBsb29rdXA6IFJlY29yZDxzdHJpbmcsIFJlY29yZDxzdHJpbmcsIE1hdHJpeENlbGxEYXRhPj5cbik6IG51bWJlciB7XG4gIGxldCB0b3RhbCA9IGxvb2t1cFtyb3dOYW1lXT8uW1VOQ0FURUdPUklaRURfQ09MX0tFWV0/LmNvdW50ID8/IDBcbiAgZm9yIChjb25zdCBjb2wgb2Ygb3JkZXJlZENvbHMpIHtcbiAgICB0b3RhbCArPSBsb29rdXBbcm93TmFtZV0/Lltjb2wuY29sS2V5XT8uY291bnQgPz8gMFxuICB9XG4gIHJldHVybiB0b3RhbFxufVxuXG4vKipcbiAqIENvbXB1dGUgdGhlIGFnZ3JlZ2F0ZWQgaGlkZGVuIGxlYWYgb2NjdXJyZW5jZSB0b3RhbCBhY3Jvc3MgYWxsIGNvbHVtbnMgZm9yXG4gKiBhIGZvbGRlZCBwYXJlbnQgc3luY2hyb25pYyByb3cuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlRm9sZGVkUm93VG90YWwgKFxuICByb3c6IE1hdHJpeFN5bmNSb3dNZXRhLFxuICBvcmRlcmVkQ29sczogTWF0cml4Q29sdW1uW10sXG4gIGxvb2t1cDogUmVjb3JkPHN0cmluZywgUmVjb3JkPHN0cmluZywgTWF0cml4Q2VsbERhdGE+PlxuKTogbnVtYmVyIHtcbiAgbGV0IHRvdGFsID0gY29tcHV0ZUZvbGRlZENlbGxJbmZvKHJvdywgVU5DQVRFR09SSVpFRF9DT0xfS0VZLCBsb29rdXApLmhpZGRlbkxlYWZPY2N1cnJlbmNlc1xuICBmb3IgKGNvbnN0IGNvbCBvZiBvcmRlcmVkQ29scykge1xuICAgIHRvdGFsICs9IGNvbXB1dGVGb2xkZWRDZWxsSW5mbyhyb3csIGNvbC5jb2xLZXksIGxvb2t1cCkuaGlkZGVuTGVhZk9jY3VycmVuY2VzXG4gIH1cbiAgcmV0dXJuIHRvdGFsXG59XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBQaW5uZWQgZGV0YWlsIHBvcG92ZXIgb3BlbmVkIHdoZW4gY2xpY2tpbmcgYSBjZWxsIGluIHRoZSBEaWFjaHJvbmljIMOXIFN5bmNocm9uaWNcbiAgICBNYXRyaXguIERpc3BsYXlzIGZvbGRlZCBzdWJjYXRlZ29yeSBicmVha2Rvd24gKHdpdGggYSBvbmUtY2xpY2sgRXhwYW5kIGJ1dHRvbilcbiAgICBhbmQgYWxsIG1hdGNoaW5nIHNwZWNpZmljIG1vbWVudHMgd2l0aCB0aGVpciB2ZXJiYXRpbXMuXG4gIC0tPlxuICA8ZGl2IHYtaWY9XCJjZWxsXCIgY2xhc3M9XCJtYXRyaXgtZGV0YWlsLXBvcG92ZXJcIj5cbiAgICA8ZGl2IGNsYXNzPVwibWF0cml4LWRldGFpbC1wb3BvdmVyLWhkclwiPlxuICAgICAgPGRpdiBjbGFzcz1cImNvbCBlbGxpcHNpc1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC13ZWlnaHQtYm9sZCB0ZXh0LXByaW1hcnkgZWxsaXBzaXNcIiBzdHlsZT1cImZvbnQtc2l6ZTogMTIuNXB4O1wiPlxuICAgICAgICAgIHt7IGNlbGwuY29sTGFiZWwgfX0gw5cge3sgY2VsbC5yb3dOYW1lIH19XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS04XCI+XG4gICAgICAgICAge3sgY2VsbC5zdWJ0aXRsZSB9fVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci14cyBuby13cmFwXCI+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIHYtaWY9XCJjZWxsLmlzRm9sZGVkXCJcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucG9wb3ZlckV4cGFuZEJ0bicsIHsgbmFtZTogY2VsbC5yb3dOYW1lIH0pXCJcbiAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdleHBhbmQnLCBjZWxsLnJvd05hbWUpXCJcbiAgICAgICAgLz5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBmbGF0XG4gICAgICAgICAgcm91bmRcbiAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgIGljb249XCJtZGktY2xvc2VcIlxuICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucG9wb3ZlckNsb3NlVG9vbHRpcCcpXCJcbiAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdjbG9zZScpXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cIm1hdHJpeC1kZXRhaWwtcG9wb3Zlci1ib2R5XCI+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtaWY9XCJjZWxsLmlzRm9sZGVkICYmIGNlbGwuYnJlYWtkb3duLmxlbmd0aFwiXG4gICAgICAgIGNsYXNzPVwiZm9sZGVkLWJyZWFrZG93bi1ib3hcIlxuICAgICAgPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZm9sZGVkLWJyZWFrZG93bi10aXRsZVwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucG9wb3ZlckZvbGRlZFRpdGxlJykgfX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICB2LWZvcj1cImIgaW4gY2VsbC5icmVha2Rvd25cIlxuICAgICAgICAgIDprZXk9XCJiLnBhdGhMYWJlbFwiXG4gICAgICAgICAgY2xhc3M9XCJmb2xkZWQtYnJlYWtkb3duLXJvd1wiXG4gICAgICAgID5cbiAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicy1taW5pLWljb25cIj5TPC9zcGFuPlxuICAgICAgICAgICAgPHN0cm9uZz57eyBiLnBhdGhMYWJlbCB9fTwvc3Ryb25nPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGQgdGV4dC1wcmltYXJ5XCI+XG4gICAgICAgICAgICB7eyBiLmNvdW50IH19IG9jYy4gKHt7IGIuaW50ZXJ2aWV3cy5qb2luKCcsICcpIH19KVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgdi1pZj1cImNlbGwuYWJzZW50TmFtZXMubGVuZ3RoXCIgY2xhc3M9XCJhYnNlbnQtc3ViY2F0cy1ub3RlXCI+XG4gICAgICAgICAge3tcbiAgICAgICAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucG9wb3ZlckFic2VudFN1YmNhdHMnLCB7XG4gICAgICAgICAgICAgIG5hbWVzOiBjZWxsLmFic2VudE5hbWVzLmpvaW4oJywgJylcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiB2LWlmPVwiY2VsbC52ZXJiYXRpbXNMaXN0Lmxlbmd0aFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidmVyYmF0aW1zLXNlY3Rpb24tdGl0bGVcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LnBvcG92ZXJNb21lbnRzVGl0bGUnKSB9fVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdlxuICAgICAgICAgIHYtZm9yPVwiKGl0ZW0sIGlkeCkgaW4gY2VsbC52ZXJiYXRpbXNMaXN0XCJcbiAgICAgICAgICA6a2V5PVwiaWR4XCJcbiAgICAgICAgICBjbGFzcz1cInBvcG92ZXItbW9tZW50LWl0ZW1cIlxuICAgICAgICA+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBvcG92ZXItbW9tZW50LWhlYWRlclwiPlxuICAgICAgICAgICAgW0RdIHt7IGl0ZW0ubW9tZW50TmFtZSB9fSDigJRcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC13ZWlnaHQtcmVndWxhciB0ZXh0LWdyZXktOFwiPnt7IGl0ZW0uaW50ZXJ2aWV3TGFiZWwgfX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiB2LWlmPVwiaXRlbS5zdWJjYXROYW1lXCIgY2xhc3M9XCJ0ZXh0LWxpZ2h0LWJsdWUtOVwiPlxuICAgICAgICAgICAgICDigKIgW1NdIHt7IGl0ZW0uc3ViY2F0TmFtZSB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgIHYtZm9yPVwiKHYsIHZJZHgpIGluIGl0ZW0udmVyYmF0aW1zXCJcbiAgICAgICAgICAgIDprZXk9XCJ2SWR4XCJcbiAgICAgICAgICAgIGNsYXNzPVwicG9wb3Zlci12ZXJiYXRpbVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAg4oCce3sgdiB9feKAnVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IHYtZWxzZSBjbGFzcz1cInRleHQtZ3JleS03IHRleHQtaXRhbGljXCI+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucG9wb3ZlckVtcHR5JykgfX1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB0eXBlIHsgUGlubmVkTWF0cml4Q2VsbFBheWxvYWQgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90eXBlcydcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdNYXRyaXhDZWxsUG9wb3Zlcidcbn0pXG5cbmRlZmluZVByb3BzPHtcbiAgLyoqIEN1cnJlbnRseSBwaW5uZWQgbWF0cml4IGNlbGwsIG9yIG51bGwgd2hlbiBjbG9zZWQuICovXG4gIGNlbGw6IFBpbm5lZE1hdHJpeENlbGxQYXlsb2FkIHwgbnVsbFxufT4oKVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ2V4cGFuZCcsIHJvd05hbWU6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdjbG9zZScpOiB2b2lkXG59PigpXG5cbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4ubWF0cml4LWRldGFpbC1wb3BvdmVyIHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICByaWdodDogMjJweDtcbiAgYm90dG9tOiAyMnB4O1xuICB3aWR0aDogMzkwcHg7XG4gIG1heC13aWR0aDogY2FsYygxMDB2dyAtIDMycHgpO1xuICBtYXgtaGVpZ2h0OiA0NDBweDtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYm9yZGVyOiAxLjVweCBzb2xpZCAjMGQ0N2ExO1xuICBib3JkZXItcmFkaXVzOiA3cHg7XG4gIGJveC1zaGFkb3c6IDAgMTBweCAzMHB4IHJnYmEoMTUsIDIzLCA0MiwgMC4yNCk7XG4gIHotaW5kZXg6IDIyMDA7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG5cbi5tYXRyaXgtZGV0YWlsLXBvcG92ZXItaGRyIHtcbiAgYmFja2dyb3VuZDogI2VmZjZmZjtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNiZmRiZmU7XG4gIHBhZGRpbmc6IDlweCAxMnB4O1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGdhcDogOHB4O1xufVxuXG4ubWF0cml4LWRldGFpbC1wb3BvdmVyLWJvZHkge1xuICBwYWRkaW5nOiAxMHB4IDEycHg7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogOHB4O1xuICBmb250LXNpemU6IDEycHg7XG59XG5cbi5mb2xkZWQtYnJlYWtkb3duLWJveCB7XG4gIGJhY2tncm91bmQ6ICNmZmZiZWI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNmY2QzNGQ7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbiAgcGFkZGluZzogN3B4IDlweDtcbn1cblxuLmZvbGRlZC1icmVha2Rvd24tdGl0bGUge1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzkyNDAwZTtcbiAgbWFyZ2luLWJvdHRvbTogNHB4O1xuICBmb250LXNpemU6IDExLjVweDtcbn1cblxuLmZvbGRlZC1icmVha2Rvd24tcm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDZweDtcbiAgcGFkZGluZzogMnB4IDA7XG4gIGJvcmRlci1ib3R0b206IDFweCBkYXNoZWQgcmdiYSgyMTcsIDExOSwgNiwgMC4yKTtcbn1cblxuLnMtbWluaS1pY29uIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogMTJweDtcbiAgaGVpZ2h0OiAxMnB4O1xuICBmb250LXNpemU6IDhweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgYmFja2dyb3VuZDogIzY2NjtcbiAgY29sb3I6ICNmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgbWFyZ2luLXJpZ2h0OiA0cHg7XG59XG5cbi5hYnNlbnQtc3ViY2F0cy1ub3RlIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjNjQ3NDhiO1xuICBtYXJnaW4tdG9wOiA1cHg7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbn1cblxuLnZlcmJhdGltcy1zZWN0aW9uLXRpdGxlIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMxZTI5M2I7XG4gIG1hcmdpbi1ib3R0b206IDRweDtcbiAgZm9udC1zaXplOiAxMS41cHg7XG59XG5cbi5wb3BvdmVyLW1vbWVudC1pdGVtIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjMjFiYTQ1O1xuICBwYWRkaW5nOiA1cHggOHB4O1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIG1hcmdpbi1ib3R0b206IDVweDtcbn1cblxuLnBvcG92ZXItbW9tZW50LWhlYWRlciB7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgY29sb3I6ICMwZjE3MmE7XG59XG5cbi5wb3BvdmVyLXZlcmJhdGltIHtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBjb2xvcjogIzFlMjkzYjtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBtYXJnaW4tdG9wOiAycHg7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgVmlldyAzIOKAlCBEaWFjaHJvbmljIMOXIFN5bmNocm9uaWMgTWF0cml4OlxuICAgIC0gQ29sdW1uczogR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3JpZXMgaW4gbmF0dXJhbCB0cmVlIHByZS1vcmRlciAoc2VsZWN0YWJsZVxuICAgICAgaGllcmFyY2h5IGRlcHRoLCBjb250aWd1b3VzIHBhcmVudCBncm91cCBoZWFkZXJzLCBtYW51YWwgZHJhZy1hbmQtZHJvcCAmXG4gICAgICBhcnJvdyByZW9yZGVyaW5nLCBwbHVzIFVuYXNzaWduZWQgY29sdW1uIGFuZCByb3cgdG90YWxzKVxuICAgIC0gUm93czogRm9sZGFibGUgR2VuZXJpYyBTeW5jaHJvbmljIGhpZXJhcmNoeSB3aXRoIGV4cGxpY2l0IGNlbGwgc3VtbWFyaWVzIG9mXG4gICAgICBtYXNrZWQgZGVzY2VuZGFudCBzdWJjYXRlZ29yaWVzIHdoZW5ldmVyIGEgcGFyZW50IHJvdyBpcyBmb2xkZWRcbiAgICAtIFNtb290aCBDU1MtdmFyaWFibGUgem9vbSAoYnV0dG9ucyArIG1vdXNlIHdoZWVsKSBwcmVzZXJ2aW5nIHJlYWRhYmxlIHN0aWNreSBoZWFkZXJzXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwibWF0cml4LXZpZXctcm9vdCBjb2x1bW4gZml0IG5vLXdyYXBcIj5cbiAgICA8IS0tIFRvcCBCYXI6IFRpdGxlICsgSW50ZXJ2aWV3IEZpbHRlcnMgLS0+XG4gICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyLWJhciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLXB4LW1kIHEtcHkteHMgYmctd2hpdGVcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXNtXCI+XG4gICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1ncmlkXCIgY29sb3I9XCJwcmltYXJ5XCIgc2l6ZT1cInNtXCIgLz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMSB0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC50aXRsZScpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPEludGVydmlld0ZpbHRlckJhclxuICAgICAgICA6aW50ZXJ2aWV3cz1cImludGVydmlld1N1bW1hcmllc1wiXG4gICAgICAgIDphY3RpdmUtaWRzPVwiYWN0aXZlSW50ZXJ2aWV3SWRzXCJcbiAgICAgICAgQHRvZ2dsZT1cInRvZ2dsZUludGVydmlld0ZpbHRlclwiXG4gICAgICAgIEByZXNldD1cInJlc2V0SW50ZXJ2aWV3RmlsdGVyc1wiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBDb250ZXh0dWFsIENvbnRyb2xzIFRvb2xiYXIgLS0+XG4gICAgPGRpdiBjbGFzcz1cInZpZXctdG9vbGJhciByb3cgaXRlbXMtY2VudGVyIHEtcHgtbWQgcS1weS14cyBxLWd1dHRlci1zbVwiPlxuICAgICAgPCEtLSBEaWFjaHJvbmljIENvbHVtbiBEZXB0aCAtLT5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS10YWJsZS1jb2x1bW5cIiBzaXplPVwieHNcIiBjb2xvcj1cImdyZXktOFwiIC8+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmRpYWNocm9uaWNDb2xzTGFiZWwnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIHYtZm9yPVwibHZsIGluIGdkY0RlcHRoTGV2ZWxzXCJcbiAgICAgICAgICA6a2V5PVwiYGdkYy1sdmwtJHtsdmx9YFwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICA6dW5lbGV2YXRlZD1cIm1hdHJpeEhpZXJhcmNoeUxldmVsID09PSBsdmxcIlxuICAgICAgICAgIDpvdXRsaW5lPVwibWF0cml4SGllcmFyY2h5TGV2ZWwgIT09IGx2bFwiXG4gICAgICAgICAgOmNvbG9yPVwibWF0cml4SGllcmFyY2h5TGV2ZWwgPT09IGx2bCA/ICdwcmltYXJ5JyA6ICdncmV5LTgnXCJcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmxldmVsJywgeyBsZXZlbDogbHZsIH0pXCJcbiAgICAgICAgICBAY2xpY2s9XCJzZXRNYXRyaXhMZXZlbChsdmwpXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIFN5bmNocm9uaWMgUm93IERlcHRoIC0tPlxuICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWZpbGUtdHJlZVwiIHNpemU9XCJ4c1wiIGNvbG9yPVwiZ3JleS04XCIgLz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguc3luY2hyb25pY1Jvd3NMYWJlbCcpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdi1mb3I9XCJsdmwgaW4gc3luY0RlcHRoTGV2ZWxzXCJcbiAgICAgICAgICA6a2V5PVwiYHN5bmMtbHZsLSR7bHZsfWBcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgOnVuZWxldmF0ZWQ9XCJjdXJyZW50U3luY0xldmVsID09PSBsdmxcIlxuICAgICAgICAgIDpvdXRsaW5lPVwiY3VycmVudFN5bmNMZXZlbCAhPT0gbHZsXCJcbiAgICAgICAgICA6Y29sb3I9XCJjdXJyZW50U3luY0xldmVsID09PSBsdmwgPyAncHJpbWFyeScgOiAnZ3JleS04J1wiXG4gICAgICAgICAgOmxhYmVsPVwiZm9ybWF0U3luY0xldmVsTGFiZWwobHZsKVwiXG4gICAgICAgICAgQGNsaWNrPVwic2V0U3luY0hpZXJhcmNoeUxldmVsKGx2bClcIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gU21vb3RoIFpvb20gQ29udHJvbHMgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci14c1wiPlxuICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktbWFnbmlmeVwiIHNpemU9XCJ4c1wiIGNvbG9yPVwiZ3JleS04XCIgLz5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguem9vbUxhYmVsJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3M9XCJ6b29tLWNvbnRyb2xzLXBpbGxcIlxuICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguem9vbVRvb2x0aXAnKVwiXG4gICAgICAgID5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgIGNsYXNzPVwiem9vbS1zdGVwLWJ0blwiXG4gICAgICAgICAgICA6ZGlzYWJsZWQ9XCJtYXRyaXhab29tIDw9IDAuNTVcIlxuICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC56b29tT3V0VG9vbHRpcCcpXCJcbiAgICAgICAgICAgIEBjbGljaz1cImFkanVzdE1hdHJpeFpvb20oLTAuMTUpXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICDiiJJcbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgY2xhc3M9XCJ6b29tLXBjdC1kaXNwbGF5XCJcbiAgICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguem9vbVJlc2V0VG9vbHRpcCcpXCJcbiAgICAgICAgICAgIEBjbGljaz1cInJlc2V0TWF0cml4Wm9vbVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgTWF0aC5yb3VuZChtYXRyaXhab29tICogMTAwKSB9fSVcbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICBjbGFzcz1cInpvb20tc3RlcC1idG5cIlxuICAgICAgICAgICAgOmRpc2FibGVkPVwibWF0cml4Wm9vbSA+PSAxLjZcIlxuICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC56b29tSW5Ub29sdGlwJylcIlxuICAgICAgICAgICAgQGNsaWNrPVwiYWRqdXN0TWF0cml4Wm9vbSgwLjE1KVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgK1xuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdi1pZj1cIk1hdGguYWJzKG1hdHJpeFpvb20gLSAxKSA+IDAuMDFcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgZmxhdFxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5yZXNldFpvb20nKVwiXG4gICAgICAgICAgQGNsaWNrPVwicmVzZXRNYXRyaXhab29tXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8cS1idG5cbiAgICAgICAgdi1pZj1cImlzTWF0cml4T3JkZXJDdXN0b21pemVkXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgb3V0bGluZVxuICAgICAgICBuby1jYXBzXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgIGljb249XCJtZGktcmVzdG9yZVwiXG4gICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgucmVzZXRPcmRlcicpXCJcbiAgICAgICAgQGNsaWNrPVwicmVzZXRNYXRyaXhDb2x1bW5PcmRlclwiXG4gICAgICAvPlxuXG4gICAgICA8cS1idG5cbiAgICAgICAgZGVuc2VcbiAgICAgICAgb3V0bGluZVxuICAgICAgICBuby1jYXBzXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIGNvbG9yPVwiZ3JleS04XCJcbiAgICAgICAgaWNvbj1cIm1kaS1kb3dubG9hZFwiXG4gICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24uZXhwb3J0Q3N2JylcIlxuICAgICAgICA6ZGlzYWJsZT1cIiF2aXNpYmxlUm93cy5sZW5ndGhcIlxuICAgICAgICBAY2xpY2s9XCJleHBvcnRNYXRyaXhDc3ZcIlxuICAgICAgLz5cblxuICAgICAgPHEtc3BhY2UgLz5cblxuICAgICAgPHEtY2hlY2tib3hcbiAgICAgICAgdi1tb2RlbD1cImluaGVyaXRQYXJlbnRHZGNJbk1hdHJpeFwiXG4gICAgICAgIGRlbnNlXG4gICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguaW5oZXJpdGVkU3VibW9tZW50cycpXCJcbiAgICAgID5cbiAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmluaGVyaXRlZFN1Ym1vbWVudHNUb29sdGlwJykgfX08L3EtdG9vbHRpcD5cbiAgICAgIDwvcS1jaGVja2JveD5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gRW1wdHkgU3RhdGUgLS0+XG4gICAgPGRpdlxuICAgICAgdi1pZj1cIiF2aXNpYmxlUm93cy5sZW5ndGhcIlxuICAgICAgY2xhc3M9XCJjb2wgZmxleCBmbGV4LWNlbnRlciB0ZXh0LWdyZXktNiBxLXBhLXhsXCJcbiAgICA+XG4gICAgICB7e1xuICAgICAgICBnZW5lcmljU3luY2hyb25pY1RyZWUubGVuZ3RoXG4gICAgICAgICAgPyB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm5vRGF0YScpXG4gICAgICAgICAgOiB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4Lm5vU3luY2hyb25pY01vZGVsJylcbiAgICAgIH19XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIFpvb21hYmxlIFN0aWNreS1IZWFkZXIgTWF0cml4IFRhYmxlIC0tPlxuICAgIDxkaXYgdi1lbHNlIGNsYXNzPVwiY29sIG1hdHJpeC1jYW52YXMgcS1wYS1zbVwiPlxuICAgICAgPGRpdiBjbGFzcz1cIm1hdHJpeC1jYXJkXCIgQHdoZWVsLnByZXZlbnQ9XCJvbk1hdHJpeFdoZWVsKCRldmVudClcIj5cbiAgICAgICAgPHRhYmxlIGNsYXNzPVwidXBtdC1tYXRyaXgtdGFibGVcIiA6c3R5bGU9XCJ7ICctLW16JzogbWF0cml4Wm9vbSB9XCI+XG4gICAgICAgICAgPHRoZWFkIGNsYXNzPVwic3RpY2t5LW1hdHJpeC10aGVhZFwiPlxuICAgICAgICAgICAgPCEtLSBSb3cgMTogUGFyZW50IENhdGVnb3J5IEdyb3VwIEhlYWRlcnMgLS0+XG4gICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgIDx0aCBjbGFzcz1cIm1hdHJpeC1jb3JuZXItdGhcIiByb3dzcGFuPVwiMlwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmNvcm5lclRpdGxlJykgfX1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29ybmVyLWhpbnRcIj5cbiAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguY29ybmVySGludCcsIHsgem9vbTogTWF0aC5yb3VuZChtYXRyaXhab29tICogMTAwKSB9KSB9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L3RoPlxuXG4gICAgICAgICAgICAgIDx0aFxuICAgICAgICAgICAgICAgIHYtZm9yPVwiKGdycCwgZ0lkeCkgaW4gaGVhZGVyR3JvdXBzXCJcbiAgICAgICAgICAgICAgICA6a2V5PVwiZ3JwLmtleVwiXG4gICAgICAgICAgICAgICAgOmNvbHNwYW49XCJncnAuY29sc3BhblwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJtYXRyaXgtZ3JvdXAtdGhcIlxuICAgICAgICAgICAgICAgIDpjbGFzcz1cInsgJ2RyYWctb3Zlcic6IGRyYWdPdmVyR3JvdXBJZHggPT09IGdJZHggfVwiXG4gICAgICAgICAgICAgICAgOnN0eWxlPVwie1xuICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBncnAubWV0YS5iZyxcbiAgICAgICAgICAgICAgICAgIGNvbG9yOiBncnAubWV0YS50ZXh0LFxuICAgICAgICAgICAgICAgICAgYm9yZGVyQm90dG9tOiBgMnB4IHNvbGlkICR7Z3JwLm1ldGEuYm9yZGVyfWBcbiAgICAgICAgICAgICAgICB9XCJcbiAgICAgICAgICAgICAgICBkcmFnZ2FibGU9XCJ0cnVlXCJcbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmRyYWdHcm91cFRvb2x0aXAnKVwiXG4gICAgICAgICAgICAgICAgQGRyYWdzdGFydD1cIm9uR3JvdXBEcmFnU3RhcnQoZ0lkeCwgJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgQGRyYWdvdmVyLnByZXZlbnQ9XCJkcmFnT3Zlckdyb3VwSWR4ID0gZ0lkeFwiXG4gICAgICAgICAgICAgICAgQGRyYWdsZWF2ZT1cImRyYWdPdmVyR3JvdXBJZHggPSBudWxsXCJcbiAgICAgICAgICAgICAgICBAZHJvcD1cIm9uR3JvdXBEcm9wKGdJZHgpXCJcbiAgICAgICAgICAgICAgICBAZHJhZ2VuZD1cImNsZWFyRHJhZ1N0YXRlXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2wtaGVhZGVyLWNvbnRyb2xzXCI+XG4gICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImNvbC1tb3ZlLWJ0blwiXG4gICAgICAgICAgICAgICAgICAgIDpkaXNhYmxlZD1cImdJZHggPT09IDBcIlxuICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MubWF0cml4Lm1vdmVHcm91cExlZnQnKVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwibW92ZU1hdHJpeEdyb3VwKGdJZHgsIC0xKVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIOKXgFxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBuby13cmFwIHEtZ3V0dGVyLXhzIHRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgICAgICAgICB2LWlmPVwiZ3JwLmdkY0lkXCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImQtYm94LWljb25cIlxuICAgICAgICAgICAgICAgICAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBncnAubWV0YS5iYWRnZUJnIH1cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgRFxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxxLWljb24gdi1lbHNlIG5hbWU9XCJtZGktZm9sZGVyLW91dGxpbmVcIiBzaXplPVwiMTRweFwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPnt7IGdycC5sYWJlbCB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjb2wtbW92ZS1idG5cIlxuICAgICAgICAgICAgICAgICAgICA6ZGlzYWJsZWQ9XCJnSWR4ID09PSBoZWFkZXJHcm91cHMubGVuZ3RoIC0gMVwiXG4gICAgICAgICAgICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgubW92ZUdyb3VwUmlnaHQnKVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwibW92ZU1hdHJpeEdyb3VwKGdJZHgsIDEpXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAg4pa2XG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC90aD5cblxuICAgICAgICAgICAgICA8dGggcm93c3Bhbj1cIjJcIiBjbGFzcz1cInVuYXNzaWduZWQtY29sLXRoXCI+XG4gICAgICAgICAgICAgICAgPGRpdj57eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LnVuYXNzaWduZWRDb2xUaXRsZScpIH19PC9kaXY+XG4gICAgICAgICAgICAgICAgPHNtYWxsIGNsYXNzPVwidW5hc3NpZ25lZC1jb2wtc3ViXCI+XG4gICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LnVuYXNzaWduZWRDb2xTdWInKSB9fVxuICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgIDwvdGg+XG4gICAgICAgICAgICAgIDx0aCByb3dzcGFuPVwiMlwiIGNsYXNzPVwidG90YWwtY29sLXRoXCI+XG4gICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC50b3RhbENvbFRpdGxlJykgfX1cbiAgICAgICAgICAgICAgPC90aD5cbiAgICAgICAgICAgIDwvdHI+XG5cbiAgICAgICAgICAgIDwhLS0gUm93IDI6IEluZGl2aWR1YWwgUmVvcmRlcmFibGUgRGlhY2hyb25pYyBDYXRlZ29yeSBDb2x1bW5zIC0tPlxuICAgICAgICAgICAgPHRyPlxuICAgICAgICAgICAgICA8dGhcbiAgICAgICAgICAgICAgICB2LWZvcj1cIihjb2wsIGNvbElkeCkgaW4gb3JkZXJlZENvbHVtbnNcIlxuICAgICAgICAgICAgICAgIDprZXk9XCJjb2wuY29sS2V5XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cIm1hdHJpeC1jb2wtdGhcIlxuICAgICAgICAgICAgICAgIDpjbGFzcz1cInsgJ2RyYWctb3Zlcic6IGRyYWdPdmVyQ29sSWR4ID09PSBjb2xJZHggfVwiXG4gICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdldEdkY01ldGEoY29sLmdkY0lkKS5iZyB9XCJcbiAgICAgICAgICAgICAgICBkcmFnZ2FibGU9XCJ0cnVlXCJcbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmRyYWdDb2xUb29sdGlwJylcIlxuICAgICAgICAgICAgICAgIEBkcmFnc3RhcnQ9XCJvbkNvbERyYWdTdGFydChjb2xJZHgsICRldmVudClcIlxuICAgICAgICAgICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwiZHJhZ092ZXJDb2xJZHggPSBjb2xJZHhcIlxuICAgICAgICAgICAgICAgIEBkcmFnbGVhdmU9XCJkcmFnT3ZlckNvbElkeCA9IG51bGxcIlxuICAgICAgICAgICAgICAgIEBkcm9wPVwib25Db2xEcm9wKGNvbElkeClcIlxuICAgICAgICAgICAgICAgIEBkcmFnZW5kPVwiY2xlYXJEcmFnU3RhdGVcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbC1oZWFkZXItY29udHJvbHNcIj5cbiAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiY29sLW1vdmUtYnRuXCJcbiAgICAgICAgICAgICAgICAgICAgOmRpc2FibGVkPVwiY29sSWR4ID09PSAwXCJcbiAgICAgICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5tb3ZlQ29sTGVmdCcpXCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJtb3ZlTWF0cml4Q29sdW1uKGNvbElkeCwgLTEpXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAg4peAXG4gICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIG5vLXdyYXAgcS1ndXR0ZXIteHMgdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiZC1ib3gtaWNvblwiXG4gICAgICAgICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdldEdkY01ldGEoY29sLmdkY0lkKS5iYWRnZUJnIH1cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgRFxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPnt7IGNvbC5sYWJlbCB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjb2wtbW92ZS1idG5cIlxuICAgICAgICAgICAgICAgICAgICA6ZGlzYWJsZWQ9XCJjb2xJZHggPT09IG9yZGVyZWRDb2x1bW5zLmxlbmd0aCAtIDFcIlxuICAgICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MubWF0cml4Lm1vdmVDb2xSaWdodCcpXCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJtb3ZlTWF0cml4Q29sdW1uKGNvbElkeCwgMSlcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICDilrZcbiAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2wtbW9tZW50cy1zdWJcIj5cbiAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ubW9tZW50c0NvdW50JywgeyBjb3VudDogZ2V0Q29sTW9tZW50Q291bnQoY29sKSB9KSB9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L3RoPlxuICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICA8L3RoZWFkPlxuXG4gICAgICAgICAgPHRib2R5PlxuICAgICAgICAgICAgPHRyIHYtZm9yPVwicm93IGluIHZpc2libGVSb3dzXCIgOmtleT1cInJvdy5uYW1lXCI+XG4gICAgICAgICAgICAgIDwhLS0gU3RpY2t5IExlZnQgU3luY2hyb25pYyBUcmVlIFJvdyBIZWFkZXIgLS0+XG4gICAgICAgICAgICAgIDx0ZFxuICAgICAgICAgICAgICAgIGNsYXNzPVwibWF0cml4LXJvdy1oZWFkZXJcIlxuICAgICAgICAgICAgICAgIDpzdHlsZT1cIntcbiAgICAgICAgICAgICAgICAgIHBhZGRpbmdMZWZ0OiBgY2FsYygke3Jvdy5kZXB0aCAqIDE2ICsgOH1weCAqIHZhcigtLW16KSlgLFxuICAgICAgICAgICAgICAgICAgZm9udFdlaWdodDogcm93LmRlcHRoIDwgMiA/ICc3MDAnIDogJzQwMCcsXG4gICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IHJvdy5pc0ZvbGRlZFBhcmVudCA/ICcjZmZmYmViJyA6IHJvdy5kZXB0aCA9PT0gMCA/ICcjZjhmYWZjJyA6ICcjZmZmJ1xuICAgICAgICAgICAgICAgIH1cIlxuICAgICAgICAgICAgICAgIEBjbGljaz1cInJvdy5oYXNDaGlsZHJlbiA/IHRvZ2dsZVN5bmNSb3dFeHBhbmQocm93Lm5hbWUpIDogdW5kZWZpbmVkXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJyb3cuZGVwdGggPiAwXCIgY2xhc3M9XCJ0ZXh0LWdyZXktNlwiPuKUlDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgdi1pZj1cInJvdy5oYXNDaGlsZHJlblwiXG4gICAgICAgICAgICAgICAgICAgIHR5cGU9XCJidXR0b25cIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInN5bmMtZm9sZC1idG5cIlxuICAgICAgICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cInRvZ2dsZVN5bmNSb3dFeHBhbmQocm93Lm5hbWUpXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAge3sgcm93LmlzRXhwYW5kZWQgPyAn4oiSJyA6ICcrJyB9fVxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8c3BhbiB2LWVsc2UgY2xhc3M9XCJzeW5jLWxlYWYtc3BhY2VyXCIgLz5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicy1ib3gtaWNvblwiPlM8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiB2LWlmPVwicm93LmFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJ1wiIHRpdGxlPVwiQWdncmVnYXRpb25cIj7il4o8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3BhbiB2LWlmPVwicm93LmFic3RyYWN0aW9uVHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJ1wiIHRpdGxlPVwiU3BlY2lhbGl6YXRpb25cIj7ilrM8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj57eyByb3cubmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJyb3cuaXNGb2xkZWRQYXJlbnRcIiBjbGFzcz1cInJvdy1mb2xkZWQtcGlsbFwiPlxuICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmZvbGRlZE5vZGVzQmFkZ2UnLCB7IGNvdW50OiByb3cudG90YWxEZXNjZW5kYW50Tm9kZXNDb3VudCB9KSB9fVxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L3RkPlxuXG4gICAgICAgICAgICAgIDwhLS0gRGlhY2hyb25pYyBDb2x1bW4gQ2VsbHMgLS0+XG4gICAgICAgICAgICAgIDx0ZFxuICAgICAgICAgICAgICAgIHYtZm9yPVwiY29sIGluIG9yZGVyZWRDb2x1bW5zXCJcbiAgICAgICAgICAgICAgICA6a2V5PVwiYCR7cm93Lm5hbWV9X18ke2NvbC5jb2xLZXl9YFwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJtYXRyaXgtY2VsbFwiXG4gICAgICAgICAgICAgICAgOmNsYXNzPVwie1xuICAgICAgICAgICAgICAgICAgJ2lzLWZvbGRlZC1jZWxsJzogcm93LmlzRm9sZGVkUGFyZW50ICYmIGdldEZvbGRlZEluZm8ocm93LCBjb2wuY29sS2V5KS5oaWRkZW5MZWFmT2NjdXJyZW5jZXMgPiAwLFxuICAgICAgICAgICAgICAgICAgJ3NlbGVjdGVkLWNlbGwnOiBwaW5uZWRDZWxsPy5yb3dOYW1lID09PSByb3cubmFtZSAmJiBwaW5uZWRDZWxsPy5jb2xLZXkgPT09IGNvbC5jb2xLZXlcbiAgICAgICAgICAgICAgICB9XCJcbiAgICAgICAgICAgICAgICA6c3R5bGU9XCJnZXRDZWxsU3R5bGUocm93LCBjb2wuY29sS2V5LCBjb2wuZ2RjSWQpXCJcbiAgICAgICAgICAgICAgICBAbW91c2VlbnRlcj1cIm9uSG92ZXJDZWxsKHJvdywgY29sLmNvbEtleSwgY29sLmxhYmVsLCAkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBAbW91c2Vtb3ZlPVwibW92ZVRvb2x0aXAoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgQG1vdXNlbGVhdmU9XCJoaWRlVG9vbHRpcFwiXG4gICAgICAgICAgICAgICAgQGNsaWNrPVwib25DbGlja0NlbGwocm93LCBjb2wuY29sS2V5LCBjb2wubGFiZWwpXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWlmPVwicm93LmlzRm9sZGVkUGFyZW50XCI+XG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cImdldEZvbGRlZEluZm8ocm93LCBjb2wuY29sS2V5KS5oaWRkZW5MZWFmT2NjdXJyZW5jZXMgPiAwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjZWxsLWNvdW50LWJhZGdlXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmZvbGRlZE9jY0JhZGdlJywgeyBjb3VudDogZ2V0Rm9sZGVkSW5mbyhyb3csIGNvbC5jb2xLZXkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyB9KSB9fVxuICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xkZWQtbG9zcy1iYWRnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7XG4gICAgICAgICAgICAgICAgICAgICAgICB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmZvbGRlZE1hc2tlZEJhZGdlJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBhY3RpdmU6IGdldEZvbGRlZEluZm8ocm93LCBjb2wuY29sS2V5KS5hY3RpdmVMZWF2ZXNDb3VudCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IHJvdy50b3RhbERlc2NlbmRhbnRMZWF2ZXNDb3VudFxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZvbGRlZC1zdWJjYXRzLXByZXZpZXdcIj5cbiAgICAgICAgICAgICAgICAgICAgICB7eyBnZXRGb2xkZWRJbmZvKHJvdywgY29sLmNvbEtleSkuc3VtbWFyeU5hbWVzIH19XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2VsbC1pbnRlcnZpZXctdGFnc1wiPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICB2LWZvcj1cImludExhYmVsIGluIGdldEZvbGRlZEluZm8ocm93LCBjb2wuY29sS2V5KS5pbnRlcnZpZXdzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJpbnRMYWJlbFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cIm1pbmktaW50LXRhZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgaW50TGFiZWwgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZW1wdHktY2VsbC1kYXNoXCI+XG4gICAgICAgICAgICAgICAgICAgICAg4oCUIDxzbWFsbD4oMC97eyByb3cudG90YWxEZXNjZW5kYW50TGVhdmVzQ291bnQgfX0pPC9zbWFsbD5cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtZWxzZT5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWlmPVwiZ2V0Q2VsbChyb3cubmFtZSwgY29sLmNvbEtleSkuY291bnQgPiAwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2VsbC1jb3VudC1iYWRnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IGdldENlbGwocm93Lm5hbWUsIGNvbC5jb2xLZXkpLmNvdW50IH19XG4gICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNlbGwtaW50ZXJ2aWV3LXRhZ3NcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJpbnRMYWJlbCBpbiBnZXRDZWxsKHJvdy5uYW1lLCBjb2wuY29sS2V5KS5pbnRlcnZpZXdzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJpbnRMYWJlbFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cIm1pbmktaW50LXRhZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgaW50TGFiZWwgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgICAgdi1pZj1cImdldENlbGwocm93Lm5hbWUsIGNvbC5jb2xLZXkpLnNhbXBsZVZlcmJhdGltICYmIG1hdHJpeFpvb20gPj0gMC43MlwiXG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjZWxsLXZlcmJhdGltLXByZXZpZXdcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAg4p2dIHt7IGdldENlbGwocm93Lm5hbWUsIGNvbC5jb2xLZXkpLnNhbXBsZVZlcmJhdGltIH19XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZW1wdHktY2VsbC1kYXNoXCI+4oCUPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICAgICAgICA8L3RkPlxuXG4gICAgICAgICAgICAgIDwhLS0gVW5hc3NpZ25lZCBDb2x1bW4gQ2VsbCAtLT5cbiAgICAgICAgICAgICAgPHRkXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJtYXRyaXgtY2VsbFwiXG4gICAgICAgICAgICAgICAgOmNsYXNzPVwie1xuICAgICAgICAgICAgICAgICAgJ2lzLWZvbGRlZC1jZWxsJzogcm93LmlzRm9sZGVkUGFyZW50ICYmIGdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyA+IDAsXG4gICAgICAgICAgICAgICAgICAnc2VsZWN0ZWQtY2VsbCc6IHBpbm5lZENlbGw/LnJvd05hbWUgPT09IHJvdy5uYW1lICYmIHBpbm5lZENlbGw/LmNvbEtleSA9PT0gVU5DQVRFR09SSVpFRF9DT0xfS0VZXG4gICAgICAgICAgICAgICAgfVwiXG4gICAgICAgICAgICAgICAgOnN0eWxlPVwiZ2V0Q2VsbFN0eWxlKHJvdywgVU5DQVRFR09SSVpFRF9DT0xfS0VZLCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpXCJcbiAgICAgICAgICAgICAgICBAbW91c2VlbnRlcj1cIm9uSG92ZXJDZWxsKHJvdywgVU5DQVRFR09SSVpFRF9DT0xfS0VZLCB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LnVuYXNzaWduZWRDb2xUaXRsZScpLCAkZXZlbnQpXCJcbiAgICAgICAgICAgICAgICBAbW91c2Vtb3ZlPVwibW92ZVRvb2x0aXAoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgQG1vdXNlbGVhdmU9XCJoaWRlVG9vbHRpcFwiXG4gICAgICAgICAgICAgICAgQGNsaWNrPVwib25DbGlja0NlbGwocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVksIHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgudW5hc3NpZ25lZENvbFRpdGxlJykpXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWlmPVwicm93LmlzRm9sZGVkUGFyZW50XCI+XG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cImdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyA+IDBcIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNlbGwtY291bnQtYmFkZ2UgdW5hc3NpZ25lZC1iYWRnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5mb2xkZWRPY2NCYWRnZScsIHsgY291bnQ6IGdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyB9KSB9fVxuICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb2xkZWQtbG9zcy1iYWRnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7XG4gICAgICAgICAgICAgICAgICAgICAgICB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmZvbGRlZE1hc2tlZEJhZGdlJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBhY3RpdmU6IGdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmFjdGl2ZUxlYXZlc0NvdW50LFxuICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogcm93LnRvdGFsRGVzY2VuZGFudExlYXZlc0NvdW50XG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9sZGVkLXN1YmNhdHMtcHJldmlld1wiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IGdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLnN1bW1hcnlOYW1lcyB9fVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImVtcHR5LWNlbGwtZGFzaFwiPuKAlDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtaWY9XCJnZXRDZWxsKHJvdy5uYW1lLCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmNvdW50ID4gMFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNlbGwtY291bnQtYmFkZ2UgdW5hc3NpZ25lZC1iYWRnZVwiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IGdldENlbGwocm93Lm5hbWUsIFVOQ0FURUdPUklaRURfQ09MX0tFWSkuY291bnQgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2VsbC1pbnRlcnZpZXctdGFnc1wiPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICB2LWZvcj1cImludExhYmVsIGluIGdldENlbGwocm93Lm5hbWUsIFVOQ0FURUdPUklaRURfQ09MX0tFWSkuaW50ZXJ2aWV3c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICA6a2V5PVwiaW50TGFiZWxcIlxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJtaW5pLWludC10YWdcIlxuICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IGludExhYmVsIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImVtcHR5LWNlbGwtZGFzaFwiPuKAlDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgPC90ZD5cblxuICAgICAgICAgICAgICA8IS0tIFJvdyBUb3RhbCAtLT5cbiAgICAgICAgICAgICAgPHRkIGNsYXNzPVwicm93LXRvdGFsLWNlbGxcIj5cbiAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cInJvdy5pc0ZvbGRlZFBhcmVudFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdj7iiJEge3sgY29tcHV0ZUZvbGRlZFJvd1RvdGFsKHJvdywgb3JkZXJlZENvbHVtbnMsIG1hdHJpeExvb2t1cCkgfX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxzbWFsbCBjbGFzcz1cImZvbGRlZC10b3RhbC1zdWJcIj5cbiAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5mb2xkZWRTdWJjYXRzQ291bnQnLCB7IGNvdW50OiByb3cudG90YWxEZXNjZW5kYW50TGVhdmVzQ291bnQgfSkgfX1cbiAgICAgICAgICAgICAgICAgIDwvc21hbGw+XG4gICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICAgICAgICAgICAge3sgY29tcHV0ZVJvd1RvdGFsKHJvdy5uYW1lLCBvcmRlcmVkQ29sdW1ucywgbWF0cml4TG9va3VwKSB9fVxuICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgIDwvdGQ+XG4gICAgICAgICAgICA8L3RyPlxuICAgICAgICAgIDwvdGJvZHk+XG4gICAgICAgIDwvdGFibGU+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxNYXRyaXhDZWxsUG9wb3ZlclxuICAgICAgOmNlbGw9XCJwaW5uZWRDZWxsXCJcbiAgICAgIEBleHBhbmQ9XCJleHBhbmRGcm9tUG9wb3ZlclwiXG4gICAgICBAY2xvc2U9XCJwaW5uZWRDZWxsID0gbnVsbFwiXG4gICAgLz5cblxuICAgIDxGbG9hdGluZ0RldGFpbFRvb2x0aXAgOnRvb2x0aXA9XCJ0b29sdGlwXCIgLz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHJlYWN0aXZlLCByZWYsIHRvUmVmLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgZXhwb3J0RmlsZSB9IGZyb20gJ3F1YXNhcidcbmltcG9ydCB7IGV4cG9ydERhdGFBc0NzdiwgdGltZXN0YW1wQWRkIH0gZnJvbSAnc3RvcmVzL3V0aWwnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljUHJvamVjdERhdGEgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY1Byb2plY3REYXRhJ1xuaW1wb3J0IHtcbiAgRU1QVFlfTUFUUklYX0NFTEwsXG4gIFVOQ0FURUdPUklaRURfQ09MX0tFWSxcbiAgYXBwbHlDdXN0b21Db2x1bW5PcmRlcixcbiAgYnVpbGRBbGxTeW5jUm93TWV0YSxcbiAgYnVpbGREZWZhdWx0TWF0cml4Q29sdW1ucyxcbiAgYnVpbGRNYXRyaXhIZWFkZXJHcm91cHMsXG4gIGNvbXB1dGVGb2xkZWRDZWxsSW5mbyxcbiAgY29tcHV0ZUZvbGRlZFJvd1RvdGFsLFxuICBjb21wdXRlTWF0cml4TG9va3VwLFxuICBjb21wdXRlUm93VG90YWwsXG4gIGNvbXB1dGVWaXNpYmxlTWF0cml4Um93cyxcbiAgZ2V0TWF0cml4Q29sdW1uTW9tZW50Q291bnRcbn0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvZGlhY2hyb25pY1N5bmNocm9uaWNNYXRyaXgnXG5pbXBvcnQgdHlwZSB7XG4gIEZsb2F0aW5nVG9vbHRpcFN0YXRlLFxuICBGb2xkZWRDZWxsSW5mbyxcbiAgTWF0cml4Q2VsbERhdGEsXG4gIE1hdHJpeENvbHVtbixcbiAgUGlubmVkTWF0cml4Q2VsbFBheWxvYWQsXG4gIFZpc2libGVNYXRyaXhSb3dcbn0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5pbXBvcnQgRmxvYXRpbmdEZXRhaWxUb29sdGlwIGZyb20gJy4vRmxvYXRpbmdEZXRhaWxUb29sdGlwLnZ1ZSdcbmltcG9ydCBJbnRlcnZpZXdGaWx0ZXJCYXIgZnJvbSAnLi9JbnRlcnZpZXdGaWx0ZXJCYXIudnVlJ1xuaW1wb3J0IE1hdHJpeENlbGxQb3BvdmVyIGZyb20gJy4vTWF0cml4Q2VsbFBvcG92ZXIudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0RpYWNocm9uaWNTeW5jaHJvbmljTWF0cml4Vmlldydcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIM68UE1UIHByb2plY3QgaWRlbnRpZmllci4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbn0+KClcblxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IHtcbiAgcHJvamVjdCxcbiAgcm9vdEZvbGRlck5hbWUsXG4gIGdkY01hcCxcbiAgZ2RjUm9vdHMsXG4gIGdkY01heERlcHRoLFxuICBnZXRHZGNNZXRhLFxuICBnZW5lcmljU3luY2hyb25pY1RyZWUsXG4gIHBhcnNlZEludGVydmlld3MsXG4gIGFjdGl2ZUludGVydmlld0lkcyxcbiAgYWN0aXZlUGFyc2VkSW50ZXJ2aWV3cyxcbiAgdG9nZ2xlSW50ZXJ2aWV3RmlsdGVyLFxuICByZXNldEludGVydmlld0ZpbHRlcnNcbn0gPSB1c2VEaWFjaHJvbmljUHJvamVjdERhdGEodG9SZWYocHJvcHMsICdwcm9qZWN0SWQnKSlcblxuY29uc3QgbWF0cml4SGllcmFyY2h5TGV2ZWwgPSByZWYoMylcbmNvbnN0IGluaGVyaXRQYXJlbnRHZGNJbk1hdHJpeCA9IHJlZih0cnVlKVxuY29uc3QgY3VzdG9tTWF0cml4Q29sT3JkZXIgPSByZWY8c3RyaW5nW10+KFtdKVxuY29uc3QgbWF0cml4Wm9vbSA9IHJlZigxLjApXG5jb25zdCBleHBhbmRlZFN5bmNSb3dOYW1lcyA9IHJlZjxzdHJpbmdbXT4oW10pXG5jb25zdCBwaW5uZWRDZWxsID0gcmVmPFBpbm5lZE1hdHJpeENlbGxQYXlsb2FkIHwgbnVsbD4obnVsbClcblxuY29uc3QgZHJhZ1NvdXJjZUNvbElkeCA9IHJlZjxudW1iZXIgfCBudWxsPihudWxsKVxuY29uc3QgZHJhZ092ZXJDb2xJZHggPSByZWY8bnVtYmVyIHwgbnVsbD4obnVsbClcbmNvbnN0IGRyYWdTb3VyY2VHcm91cElkeCA9IHJlZjxudW1iZXIgfCBudWxsPihudWxsKVxuY29uc3QgZHJhZ092ZXJHcm91cElkeCA9IHJlZjxudW1iZXIgfCBudWxsPihudWxsKVxuXG5jb25zdCB0b29sdGlwID0gcmVhY3RpdmU8RmxvYXRpbmdUb29sdGlwU3RhdGU+KHtcbiAgdmlzaWJsZTogZmFsc2UsXG4gIHg6IDAsXG4gIHk6IDAsXG4gIHRpdGxlOiAnJyxcbiAgc3VidGl0bGU6ICcnLFxuICBpdGVtczogW11cbn0pXG5cbmNvbnN0IGludGVydmlld1N1bW1hcmllcyA9IGNvbXB1dGVkKCgpID0+XG4gIHBhcnNlZEludGVydmlld3MudmFsdWUubWFwKChwaSkgPT4gcGkuaW50ZXJ2aWV3KVxuKVxuXG5jb25zdCBnZGNEZXB0aExldmVscyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgbHZsczogbnVtYmVyW10gPSBbXVxuICBmb3IgKGxldCBsID0gMTsgbCA8PSBnZGNNYXhEZXB0aC52YWx1ZTsgbCsrKSBsdmxzLnB1c2gobClcbiAgcmV0dXJuIGx2bHNcbn0pXG5cbndhdGNoKFxuICBnZGNNYXhEZXB0aCxcbiAgKG1heEQpID0+IHtcbiAgICBtYXRyaXhIaWVyYXJjaHlMZXZlbC52YWx1ZSA9IG1heERcbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG5jb25zdCBzeW5jTWV0YSA9IGNvbXB1dGVkKCgpID0+IGJ1aWxkQWxsU3luY1Jvd01ldGEoZ2VuZXJpY1N5bmNocm9uaWNUcmVlLnZhbHVlKSlcbmNvbnN0IHN5bmNNYXhEZXB0aCA9IGNvbXB1dGVkKCgpID0+IE1hdGgubWF4KDEsIHN5bmNNZXRhLnZhbHVlLm1heERlcHRoKSlcbmNvbnN0IHN5bmNEZXB0aExldmVscyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgbHZsczogbnVtYmVyW10gPSBbXVxuICBmb3IgKGxldCBsID0gMTsgbCA8PSBzeW5jTWF4RGVwdGgudmFsdWU7IGwrKykgbHZscy5wdXNoKGwpXG4gIHJldHVybiBsdmxzXG59KVxuXG4vLyBEZWZhdWx0IHRvIGFsbCBzeW5jaHJvbmljIHJvd3MgZXhwYW5kZWQgd2hlbiB0aGUgbW9kZWwgbG9hZHNcbndhdGNoKFxuICAoKSA9PiBzeW5jTWV0YS52YWx1ZS5wYXJlbnROYW1lcy5qb2luKCd8JyksXG4gICgpID0+IHtcbiAgICBleHBhbmRlZFN5bmNSb3dOYW1lcy52YWx1ZSA9IFsuLi5zeW5jTWV0YS52YWx1ZS5wYXJlbnROYW1lc11cbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG5jb25zdCBjdXJyZW50U3luY0xldmVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICBpZiAoIWV4cGFuZGVkU3luY1Jvd05hbWVzLnZhbHVlLmxlbmd0aCkgcmV0dXJuIDFcbiAgY29uc3Qgcm9vdE5hbWVzID0gZ2VuZXJpY1N5bmNocm9uaWNUcmVlLnZhbHVlLm1hcCgocikgPT4gci5uYW1lKVxuICBjb25zdCBhbnlEZWVwZXJFeHBhbmRlZCA9IGV4cGFuZGVkU3luY1Jvd05hbWVzLnZhbHVlLnNvbWUoKG4pID0+ICFyb290TmFtZXMuaW5jbHVkZXMobikpXG4gIGlmIChhbnlEZWVwZXJFeHBhbmRlZCkgcmV0dXJuIHN5bmNNYXhEZXB0aC52YWx1ZVxuICByZXR1cm4gTWF0aC5taW4oMiwgc3luY01heERlcHRoLnZhbHVlKVxufSlcblxuY29uc3QgZGVmYXVsdENvbHVtbnMgPSBjb21wdXRlZCgoKSA9PlxuICBidWlsZERlZmF1bHRNYXRyaXhDb2x1bW5zKFxuICAgIGdkY1Jvb3RzLnZhbHVlLFxuICAgIGdkY01hcC52YWx1ZSxcbiAgICBhY3RpdmVQYXJzZWRJbnRlcnZpZXdzLnZhbHVlLFxuICAgIG1hdHJpeEhpZXJhcmNoeUxldmVsLnZhbHVlLFxuICAgIHJvb3RGb2xkZXJOYW1lLnZhbHVlLFxuICAgIHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5kaXJlY3RTdWZmaXgnKVxuICApXG4pXG5cbmNvbnN0IG9yZGVyZWRDb2x1bW5zID0gY29tcHV0ZWQoKCkgPT5cbiAgYXBwbHlDdXN0b21Db2x1bW5PcmRlcihkZWZhdWx0Q29sdW1ucy52YWx1ZSwgY3VzdG9tTWF0cml4Q29sT3JkZXIudmFsdWUpXG4pXG5cbmNvbnN0IGlzTWF0cml4T3JkZXJDdXN0b21pemVkID0gY29tcHV0ZWQoKCkgPT4ge1xuICBjb25zdCBkZWZLZXlzID0gZGVmYXVsdENvbHVtbnMudmFsdWUubWFwKChjKSA9PiBjLmNvbEtleSkuam9pbignfCcpXG4gIGNvbnN0IGN1cktleXMgPSBvcmRlcmVkQ29sdW1ucy52YWx1ZS5tYXAoKGMpID0+IGMuY29sS2V5KS5qb2luKCd8JylcbiAgcmV0dXJuIGRlZktleXMgIT09IGN1cktleXNcbn0pXG5cbmNvbnN0IGhlYWRlckdyb3VwcyA9IGNvbXB1dGVkKCgpID0+XG4gIGJ1aWxkTWF0cml4SGVhZGVyR3JvdXBzKG9yZGVyZWRDb2x1bW5zLnZhbHVlLCBnZGNNYXAudmFsdWUpXG4pXG5cbmNvbnN0IHZpc2libGVSb3dzID0gY29tcHV0ZWQoKCkgPT5cbiAgY29tcHV0ZVZpc2libGVNYXRyaXhSb3dzKFxuICAgIGdlbmVyaWNTeW5jaHJvbmljVHJlZS52YWx1ZSxcbiAgICBzeW5jTWV0YS52YWx1ZS5yb3dzLFxuICAgIGV4cGFuZGVkU3luY1Jvd05hbWVzLnZhbHVlXG4gIClcbilcblxuY29uc3QgbWF0cml4TG9va3VwID0gY29tcHV0ZWQoKCkgPT5cbiAgY29tcHV0ZU1hdHJpeExvb2t1cChcbiAgICBzeW5jTWV0YS52YWx1ZS5yb3dzLFxuICAgIG9yZGVyZWRDb2x1bW5zLnZhbHVlLFxuICAgIGFjdGl2ZVBhcnNlZEludGVydmlld3MudmFsdWUsXG4gICAgZ2RjTWFwLnZhbHVlLFxuICAgIGluaGVyaXRQYXJlbnRHZGNJbk1hdHJpeC52YWx1ZVxuICApXG4pXG5cbmZ1bmN0aW9uIGZvcm1hdFN5bmNMZXZlbExhYmVsIChsZXZlbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKGxldmVsID09PSAxKSByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi5sZXZlbFJvb3QnKVxuICBpZiAobGV2ZWwgPT09IHN5bmNNYXhEZXB0aC52YWx1ZSAmJiBzeW5jTWF4RGVwdGgudmFsdWUgPiAxKSB7XG4gICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ubGV2ZWxGdWxsJywgeyBsZXZlbCB9KVxuICB9XG4gIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmxldmVsJywgeyBsZXZlbCB9KVxufVxuXG5mdW5jdGlvbiBzZXRNYXRyaXhMZXZlbCAobHZsOiBudW1iZXIpOiB2b2lkIHtcbiAgbWF0cml4SGllcmFyY2h5TGV2ZWwudmFsdWUgPSBsdmxcbiAgY3VzdG9tTWF0cml4Q29sT3JkZXIudmFsdWUgPSBbXVxufVxuXG5mdW5jdGlvbiByZXNldE1hdHJpeENvbHVtbk9yZGVyICgpOiB2b2lkIHtcbiAgY3VzdG9tTWF0cml4Q29sT3JkZXIudmFsdWUgPSBbXVxufVxuXG5mdW5jdGlvbiBzZXRTeW5jSGllcmFyY2h5TGV2ZWwgKGx2bDogbnVtYmVyKTogdm9pZCB7XG4gIGlmIChsdmwgPD0gMSkge1xuICAgIGV4cGFuZGVkU3luY1Jvd05hbWVzLnZhbHVlID0gW11cbiAgfSBlbHNlIGlmIChsdmwgPT09IDIpIHtcbiAgICBleHBhbmRlZFN5bmNSb3dOYW1lcy52YWx1ZSA9IGdlbmVyaWNTeW5jaHJvbmljVHJlZS52YWx1ZS5tYXAoKHIpID0+IHIubmFtZSlcbiAgfSBlbHNlIHtcbiAgICBleHBhbmRlZFN5bmNSb3dOYW1lcy52YWx1ZSA9IFsuLi5zeW5jTWV0YS52YWx1ZS5wYXJlbnROYW1lc11cbiAgfVxufVxuXG5mdW5jdGlvbiB0b2dnbGVTeW5jUm93RXhwYW5kIChyb3dOYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgaWR4ID0gZXhwYW5kZWRTeW5jUm93TmFtZXMudmFsdWUuaW5kZXhPZihyb3dOYW1lKVxuICBpZiAoaWR4ID4gLTEpIHtcbiAgICBleHBhbmRlZFN5bmNSb3dOYW1lcy52YWx1ZS5zcGxpY2UoaWR4LCAxKVxuICB9IGVsc2Uge1xuICAgIGV4cGFuZGVkU3luY1Jvd05hbWVzLnZhbHVlLnB1c2gocm93TmFtZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBleHBhbmRGcm9tUG9wb3ZlciAocm93TmFtZTogc3RyaW5nKTogdm9pZCB7XG4gIGlmICghZXhwYW5kZWRTeW5jUm93TmFtZXMudmFsdWUuaW5jbHVkZXMocm93TmFtZSkpIHtcbiAgICBleHBhbmRlZFN5bmNSb3dOYW1lcy52YWx1ZS5wdXNoKHJvd05hbWUpXG4gIH1cbiAgcGlubmVkQ2VsbC52YWx1ZSA9IG51bGxcbn1cblxuZnVuY3Rpb24gYWRqdXN0TWF0cml4Wm9vbSAoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBuZXh0ID0gTWF0aC5yb3VuZCgobWF0cml4Wm9vbS52YWx1ZSArIGRlbHRhKSAqIDEwMCkgLyAxMDBcbiAgbWF0cml4Wm9vbS52YWx1ZSA9IE1hdGgubWF4KDAuNTUsIE1hdGgubWluKDEuNiwgbmV4dCkpXG59XG5cbmZ1bmN0aW9uIHJlc2V0TWF0cml4Wm9vbSAoKTogdm9pZCB7XG4gIG1hdHJpeFpvb20udmFsdWUgPSAxLjBcbn1cblxuZnVuY3Rpb24gb25NYXRyaXhXaGVlbCAoZXZ0OiBXaGVlbEV2ZW50KTogdm9pZCB7XG4gIGNvbnN0IHN0ZXAgPSBldnQuZGVsdGFZIDwgMCA/IDAuMDggOiAtMC4wOFxuICBhZGp1c3RNYXRyaXhab29tKHN0ZXApXG59XG5cbmZ1bmN0aW9uIG1vdmVNYXRyaXhDb2x1bW4gKGNvbElkeDogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gIGNvbnN0IGtleXMgPSBvcmRlcmVkQ29sdW1ucy52YWx1ZS5tYXAoKGMpID0+IGMuY29sS2V5KVxuICBjb25zdCB0YXJnZXRJZHggPSBjb2xJZHggKyBkZWx0YVxuICBpZiAodGFyZ2V0SWR4IDwgMCB8fCB0YXJnZXRJZHggPj0ga2V5cy5sZW5ndGgpIHJldHVyblxuICBjb25zdCBbbW92ZWRdID0ga2V5cy5zcGxpY2UoY29sSWR4LCAxKVxuICBpZiAobW92ZWQpIHtcbiAgICBrZXlzLnNwbGljZSh0YXJnZXRJZHgsIDAsIG1vdmVkKVxuICAgIGN1c3RvbU1hdHJpeENvbE9yZGVyLnZhbHVlID0ga2V5c1xuICB9XG59XG5cbmZ1bmN0aW9uIG1vdmVNYXRyaXhHcm91cCAoZ3JvdXBJZHg6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBncm91cHMgPSBoZWFkZXJHcm91cHMudmFsdWUubWFwKChnKSA9PiBbLi4uZy5jb2xLZXlzXSlcbiAgY29uc3QgdGFyZ2V0SWR4ID0gZ3JvdXBJZHggKyBkZWx0YVxuICBpZiAodGFyZ2V0SWR4IDwgMCB8fCB0YXJnZXRJZHggPj0gZ3JvdXBzLmxlbmd0aCkgcmV0dXJuXG4gIGNvbnN0IFttb3ZlZF0gPSBncm91cHMuc3BsaWNlKGdyb3VwSWR4LCAxKVxuICBpZiAobW92ZWQpIHtcbiAgICBncm91cHMuc3BsaWNlKHRhcmdldElkeCwgMCwgbW92ZWQpXG4gICAgY3VzdG9tTWF0cml4Q29sT3JkZXIudmFsdWUgPSBncm91cHMuZmxhdCgpXG4gIH1cbn1cblxuZnVuY3Rpb24gY2xlYXJEcmFnU3RhdGUgKCk6IHZvaWQge1xuICBkcmFnU291cmNlQ29sSWR4LnZhbHVlID0gbnVsbFxuICBkcmFnT3ZlckNvbElkeC52YWx1ZSA9IG51bGxcbiAgZHJhZ1NvdXJjZUdyb3VwSWR4LnZhbHVlID0gbnVsbFxuICBkcmFnT3Zlckdyb3VwSWR4LnZhbHVlID0gbnVsbFxufVxuXG5mdW5jdGlvbiBvbkNvbERyYWdTdGFydCAoY29sSWR4OiBudW1iZXIsIGV2dDogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGRyYWdTb3VyY2VDb2xJZHgudmFsdWUgPSBjb2xJZHhcbiAgZHJhZ1NvdXJjZUdyb3VwSWR4LnZhbHVlID0gbnVsbFxuICBpZiAoZXZ0LmRhdGFUcmFuc2ZlcikgZXZ0LmRhdGFUcmFuc2Zlci5lZmZlY3RBbGxvd2VkID0gJ21vdmUnXG59XG5cbmZ1bmN0aW9uIG9uQ29sRHJvcCAodGFyZ2V0Q29sSWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgaWYgKGRyYWdTb3VyY2VDb2xJZHgudmFsdWUgIT09IG51bGwgJiYgZHJhZ1NvdXJjZUNvbElkeC52YWx1ZSAhPT0gdGFyZ2V0Q29sSWR4KSB7XG4gICAgY29uc3Qga2V5cyA9IG9yZGVyZWRDb2x1bW5zLnZhbHVlLm1hcCgoYykgPT4gYy5jb2xLZXkpXG4gICAgY29uc3QgW21vdmVkXSA9IGtleXMuc3BsaWNlKGRyYWdTb3VyY2VDb2xJZHgudmFsdWUsIDEpXG4gICAgaWYgKG1vdmVkKSB7XG4gICAgICBrZXlzLnNwbGljZSh0YXJnZXRDb2xJZHgsIDAsIG1vdmVkKVxuICAgICAgY3VzdG9tTWF0cml4Q29sT3JkZXIudmFsdWUgPSBrZXlzXG4gICAgfVxuICB9XG4gIGNsZWFyRHJhZ1N0YXRlKClcbn1cblxuZnVuY3Rpb24gb25Hcm91cERyYWdTdGFydCAoZ3JvdXBJZHg6IG51bWJlciwgZXZ0OiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgZHJhZ1NvdXJjZUdyb3VwSWR4LnZhbHVlID0gZ3JvdXBJZHhcbiAgZHJhZ1NvdXJjZUNvbElkeC52YWx1ZSA9IG51bGxcbiAgaWYgKGV2dC5kYXRhVHJhbnNmZXIpIGV2dC5kYXRhVHJhbnNmZXIuZWZmZWN0QWxsb3dlZCA9ICdtb3ZlJ1xufVxuXG5mdW5jdGlvbiBvbkdyb3VwRHJvcCAodGFyZ2V0R3JvdXBJZHg6IG51bWJlcik6IHZvaWQge1xuICBpZiAoZHJhZ1NvdXJjZUdyb3VwSWR4LnZhbHVlICE9PSBudWxsICYmIGRyYWdTb3VyY2VHcm91cElkeC52YWx1ZSAhPT0gdGFyZ2V0R3JvdXBJZHgpIHtcbiAgICBjb25zdCBncm91cHMgPSBoZWFkZXJHcm91cHMudmFsdWUubWFwKChnKSA9PiBbLi4uZy5jb2xLZXlzXSlcbiAgICBjb25zdCBbbW92ZWRdID0gZ3JvdXBzLnNwbGljZShkcmFnU291cmNlR3JvdXBJZHgudmFsdWUsIDEpXG4gICAgaWYgKG1vdmVkKSB7XG4gICAgICBncm91cHMuc3BsaWNlKHRhcmdldEdyb3VwSWR4LCAwLCBtb3ZlZClcbiAgICAgIGN1c3RvbU1hdHJpeENvbE9yZGVyLnZhbHVlID0gZ3JvdXBzLmZsYXQoKVxuICAgIH1cbiAgfVxuICBjbGVhckRyYWdTdGF0ZSgpXG59XG5cbmZ1bmN0aW9uIGdldENvbE1vbWVudENvdW50IChjb2w6IE1hdHJpeENvbHVtbik6IG51bWJlciB7XG4gIHJldHVybiBnZXRNYXRyaXhDb2x1bW5Nb21lbnRDb3VudChjb2wsIGFjdGl2ZVBhcnNlZEludGVydmlld3MudmFsdWUsIGdkY01hcC52YWx1ZSlcbn1cblxuZnVuY3Rpb24gZ2V0Q2VsbCAocm93TmFtZTogc3RyaW5nLCBjb2xLZXk6IHN0cmluZyk6IE1hdHJpeENlbGxEYXRhIHtcbiAgcmV0dXJuIG1hdHJpeExvb2t1cC52YWx1ZVtyb3dOYW1lXT8uW2NvbEtleV0gPz8gRU1QVFlfTUFUUklYX0NFTExcbn1cblxuZnVuY3Rpb24gZ2V0Rm9sZGVkSW5mbyAocm93OiBWaXNpYmxlTWF0cml4Um93LCBjb2xLZXk6IHN0cmluZyk6IEZvbGRlZENlbGxJbmZvIHtcbiAgcmV0dXJuIGNvbXB1dGVGb2xkZWRDZWxsSW5mbyhyb3csIGNvbEtleSwgbWF0cml4TG9va3VwLnZhbHVlKVxufVxuXG5mdW5jdGlvbiBnZXRDZWxsU3R5bGUgKHJvdzogVmlzaWJsZU1hdHJpeFJvdywgY29sS2V5OiBzdHJpbmcsIGdkY0lkOiBzdHJpbmcpOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+IHtcbiAgY29uc3QgY291bnQgPSByb3cuaXNGb2xkZWRQYXJlbnRcbiAgICA/IGdldEZvbGRlZEluZm8ocm93LCBjb2xLZXkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlc1xuICAgIDogZ2V0Q2VsbChyb3cubmFtZSwgY29sS2V5KS5jb3VudFxuICBpZiAoY291bnQgPD0gMCkgcmV0dXJuIHt9XG4gIGlmIChnZGNJZCA9PT0gVU5DQVRFR09SSVpFRF9DT0xfS0VZKSB7XG4gICAgcmV0dXJuIHsgYmFja2dyb3VuZENvbG9yOiAnI2YxZjVmOScgfVxuICB9XG4gIHJldHVybiB7IGJhY2tncm91bmRDb2xvcjogZ2V0R2RjTWV0YShnZGNJZCkuYmcgfVxufVxuXG5mdW5jdGlvbiBwb3NpdGlvblRvb2x0aXAgKGV2dDogTW91c2VFdmVudCk6IHZvaWQge1xuICBjb25zdCBwYWQgPSAxNFxuICBjb25zdCBtYXhYID0gd2luZG93LmlubmVyV2lkdGggLSAzNzBcbiAgY29uc3QgbWF4WSA9IHdpbmRvdy5pbm5lckhlaWdodCAtIDI0MFxuICB0b29sdGlwLnggPSBNYXRoLm1heCgxMiwgTWF0aC5taW4obWF4WCwgZXZ0LmNsaWVudFggKyBwYWQpKVxuICB0b29sdGlwLnkgPSBNYXRoLm1heCgxMiwgTWF0aC5taW4obWF4WSwgZXZ0LmNsaWVudFkgKyBwYWQpKVxufVxuXG5mdW5jdGlvbiBvbkhvdmVyQ2VsbCAocm93OiBWaXNpYmxlTWF0cml4Um93LCBjb2xLZXk6IHN0cmluZywgY29sTGFiZWw6IHN0cmluZywgZXZ0OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIHBvc2l0aW9uVG9vbHRpcChldnQpXG4gIHRvb2x0aXAudGl0bGUgPSBgJHtjb2xMYWJlbH0gw5cgJHtyb3cubmFtZX1gXG4gIGlmIChyb3cuaXNGb2xkZWRQYXJlbnQpIHtcbiAgICBjb25zdCBpbmZvID0gZ2V0Rm9sZGVkSW5mbyhyb3csIGNvbEtleSlcbiAgICBpZiAoaW5mby5oaWRkZW5MZWFmT2NjdXJyZW5jZXMgPT09IDApIHtcbiAgICAgIHRvb2x0aXAudmlzaWJsZSA9IGZhbHNlXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgdG9vbHRpcC5zdWJ0aXRsZSA9IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguY2VsbFN1YnRpdGxlRm9sZGVkJywge1xuICAgICAgb2NjOiBpbmZvLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyxcbiAgICAgIGFjdGl2ZTogaW5mby5hY3RpdmVMZWF2ZXNDb3VudCxcbiAgICAgIHRvdGFsOiByb3cudG90YWxEZXNjZW5kYW50TGVhdmVzQ291bnRcbiAgICB9KVxuICAgIHRvb2x0aXAuaXRlbXMgPSBpbmZvLnZlcmJhdGltc0xpc3Quc2xpY2UoMCwgNCkubWFwKChpdCkgPT4gKHtcbiAgICAgIG1vbWVudE5hbWU6IGAke2l0Lm1vbWVudE5hbWV9IOKAoiBbU10gJHtpdC5zdWJjYXROYW1lfWAsXG4gICAgICBpbnRlcnZpZXdMYWJlbDogaXQuaW50ZXJ2aWV3TGFiZWwsXG4gICAgICB2ZXJiYXRpbXM6IGl0LnZlcmJhdGltcy5zbGljZSgwLCAyKVxuICAgIH0pKVxuICB9IGVsc2Uge1xuICAgIGNvbnN0IGNlbGwgPSBnZXRDZWxsKHJvdy5uYW1lLCBjb2xLZXkpXG4gICAgaWYgKGNlbGwuY291bnQgPT09IDApIHtcbiAgICAgIHRvb2x0aXAudmlzaWJsZSA9IGZhbHNlXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgdG9vbHRpcC5zdWJ0aXRsZSA9IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXguY2VsbFN1YnRpdGxlTm9ybWFsJywge1xuICAgICAgY291bnQ6IGNlbGwuY291bnQsXG4gICAgICBpbnRlcnZpZXdzOiBjZWxsLmludGVydmlld3MubGVuZ3RoXG4gICAgfSlcbiAgICB0b29sdGlwLml0ZW1zID0gY2VsbC5tYXRjaGVkSXRlbXMuc2xpY2UoMCwgNCkubWFwKChpdCkgPT4gKHtcbiAgICAgIG1vbWVudE5hbWU6IGl0Lm1vbWVudE5hbWUsXG4gICAgICBpbnRlcnZpZXdMYWJlbDogaXQuaW50ZXJ2aWV3TGFiZWwsXG4gICAgICB2ZXJiYXRpbXM6IGl0LnZlcmJhdGltcy5zbGljZSgwLCAyKVxuICAgIH0pKVxuICB9XG4gIHRvb2x0aXAudmlzaWJsZSA9IHRydWVcbn1cblxuZnVuY3Rpb24gbW92ZVRvb2x0aXAgKGV2dDogTW91c2VFdmVudCk6IHZvaWQge1xuICBpZiAodG9vbHRpcC52aXNpYmxlKSBwb3NpdGlvblRvb2x0aXAoZXZ0KVxufVxuXG5mdW5jdGlvbiBoaWRlVG9vbHRpcCAoKTogdm9pZCB7XG4gIHRvb2x0aXAudmlzaWJsZSA9IGZhbHNlXG59XG5cbmZ1bmN0aW9uIG9uQ2xpY2tDZWxsIChyb3c6IFZpc2libGVNYXRyaXhSb3csIGNvbEtleTogc3RyaW5nLCBjb2xMYWJlbDogc3RyaW5nKTogdm9pZCB7XG4gIGlmIChyb3cuaXNGb2xkZWRQYXJlbnQpIHtcbiAgICBjb25zdCBpbmZvID0gZ2V0Rm9sZGVkSW5mbyhyb3csIGNvbEtleSlcbiAgICBwaW5uZWRDZWxsLnZhbHVlID0ge1xuICAgICAgcm93TmFtZTogcm93Lm5hbWUsXG4gICAgICBjb2xLZXksXG4gICAgICBjb2xMYWJlbCxcbiAgICAgIHN1YnRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3MubWF0cml4LmNlbGxTdWJ0aXRsZUZvbGRlZCcsIHtcbiAgICAgICAgb2NjOiBpbmZvLmhpZGRlbkxlYWZPY2N1cnJlbmNlcyxcbiAgICAgICAgYWN0aXZlOiBpbmZvLmFjdGl2ZUxlYXZlc0NvdW50LFxuICAgICAgICB0b3RhbDogcm93LnRvdGFsRGVzY2VuZGFudExlYXZlc0NvdW50XG4gICAgICB9KSxcbiAgICAgIGlzRm9sZGVkOiB0cnVlLFxuICAgICAgYnJlYWtkb3duOiBpbmZvLmJyZWFrZG93bixcbiAgICAgIGFic2VudE5hbWVzOiBpbmZvLmFic2VudE5hbWVzLFxuICAgICAgdmVyYmF0aW1zTGlzdDogaW5mby52ZXJiYXRpbXNMaXN0XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGNvbnN0IGNlbGwgPSBnZXRDZWxsKHJvdy5uYW1lLCBjb2xLZXkpXG4gICAgcGlubmVkQ2VsbC52YWx1ZSA9IHtcbiAgICAgIHJvd05hbWU6IHJvdy5uYW1lLFxuICAgICAgY29sS2V5LFxuICAgICAgY29sTGFiZWwsXG4gICAgICBzdWJ0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5jZWxsU3VidGl0bGVOb3JtYWwnLCB7XG4gICAgICAgIGNvdW50OiBjZWxsLmNvdW50LFxuICAgICAgICBpbnRlcnZpZXdzOiBjZWxsLmludGVydmlld3MubGVuZ3RoXG4gICAgICB9KSxcbiAgICAgIGlzRm9sZGVkOiBmYWxzZSxcbiAgICAgIGJyZWFrZG93bjogW10sXG4gICAgICBhYnNlbnROYW1lczogW10sXG4gICAgICB2ZXJiYXRpbXNMaXN0OiBjZWxsLm1hdGNoZWRJdGVtc1xuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBleHBvcnRNYXRyaXhDc3YgKCk6IHZvaWQge1xuICBjb25zdCBjb2x1bW5zID0gW1xuICAgIHsgbmFtZTogJ3N5bmNocm9uaWMnLCBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC5jb3JuZXJUaXRsZScpLCBmaWVsZDogJ3N5bmNocm9uaWMnIH0sXG4gICAgLi4ub3JkZXJlZENvbHVtbnMudmFsdWUubWFwKChjb2wpID0+ICh7XG4gICAgICBuYW1lOiBjb2wuY29sS2V5LFxuICAgICAgbGFiZWw6IGNvbC5sYWJlbCxcbiAgICAgIGZpZWxkOiBjb2wuY29sS2V5XG4gICAgfSkpLFxuICAgIHsgbmFtZTogVU5DQVRFR09SSVpFRF9DT0xfS0VZLCBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLm1hdHJpeC51bmFzc2lnbmVkQ29sVGl0bGUnKSwgZmllbGQ6IFVOQ0FURUdPUklaRURfQ09MX0tFWSB9LFxuICAgIHsgbmFtZTogJ3RvdGFsJywgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5tYXRyaXgudG90YWxDb2xUaXRsZScpLCBmaWVsZDogJ3RvdGFsJyB9XG4gIF1cblxuICBjb25zdCByb3dzID0gdmlzaWJsZVJvd3MudmFsdWUubWFwKChyb3cpID0+IHtcbiAgICBjb25zdCByZWNvcmQ6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bWJlcj4gPSB7XG4gICAgICBzeW5jaHJvbmljOiBgJHsnICAnLnJlcGVhdChyb3cuZGVwdGgpfSR7cm93Lm5hbWV9YFxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGNvbCBvZiBvcmRlcmVkQ29sdW1ucy52YWx1ZSkge1xuICAgICAgcmVjb3JkW2NvbC5jb2xLZXldID0gcm93LmlzRm9sZGVkUGFyZW50XG4gICAgICAgID8gZ2V0Rm9sZGVkSW5mbyhyb3csIGNvbC5jb2xLZXkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlc1xuICAgICAgICA6IGdldENlbGwocm93Lm5hbWUsIGNvbC5jb2xLZXkpLmNvdW50XG4gICAgfVxuICAgIHJlY29yZFtVTkNBVEVHT1JJWkVEX0NPTF9LRVldID0gcm93LmlzRm9sZGVkUGFyZW50XG4gICAgICA/IGdldEZvbGRlZEluZm8ocm93LCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmhpZGRlbkxlYWZPY2N1cnJlbmNlc1xuICAgICAgOiBnZXRDZWxsKHJvdy5uYW1lLCBVTkNBVEVHT1JJWkVEX0NPTF9LRVkpLmNvdW50XG4gICAgcmVjb3JkWyd0b3RhbCddID0gcm93LmlzRm9sZGVkUGFyZW50XG4gICAgICA/IGNvbXB1dGVGb2xkZWRSb3dUb3RhbChyb3csIG9yZGVyZWRDb2x1bW5zLnZhbHVlLCBtYXRyaXhMb29rdXAudmFsdWUpXG4gICAgICA6IGNvbXB1dGVSb3dUb3RhbChyb3cubmFtZSwgb3JkZXJlZENvbHVtbnMudmFsdWUsIG1hdHJpeExvb2t1cC52YWx1ZSlcbiAgICByZXR1cm4gcmVjb3JkXG4gIH0pXG5cbiAgY29uc3QgY3N2ID0gZXhwb3J0RGF0YUFzQ3N2KGNvbHVtbnMsIHJvd3MpXG4gIGNvbnN0IGZpbGVuYW1lID0gdGltZXN0YW1wQWRkKGAke3Byb2plY3QudmFsdWU/Lm5hbWUgfHwgJ3Byb2plY3QnfS1kaWFjaHJvbmljLXN5bmNocm9uaWMtbWF0cml4LmNzdmApXG4gIGV4cG9ydEZpbGUoZmlsZW5hbWUsIGNzdiwgJ3RleHQvY3N2Jylcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLm1hdHJpeC12aWV3LXJvb3Qge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmFmYWZhO1xuICBoZWlnaHQ6IGNhbGMoMTAwdmggLSA1MHB4KTtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuLnZpZXctaGVhZGVyLWJhciB7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGNkY2RjO1xuICBtaW4taGVpZ2h0OiA0MnB4O1xufVxuXG4udmlldy10b29sYmFyIHtcbiAgYmFja2dyb3VuZDogI2Y1ZjdmYTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIG1pbi1oZWlnaHQ6IDQwcHg7XG59XG5cbi5tYXRyaXgtY2FudmFzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cblxuLm1hdHJpeC1jYXJkIHtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2RjZGNkYztcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBvdmVyZmxvdzogYXV0bztcbiAgZmxleDogMTtcbiAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwgMCwgMCwgMC4wNCk7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cblxuLnVwbXQtbWF0cml4LXRhYmxlIHtcbiAgLS1tejogMTtcbiAgd2lkdGg6IDEwMCU7XG4gIGJvcmRlci1jb2xsYXBzZTogc2VwYXJhdGU7XG4gIGJvcmRlci1zcGFjaW5nOiAwO1xuICBmb250LXNpemU6IG1heCg5LjVweCwgY2FsYygxMnB4ICogdmFyKC0tbXopKSk7XG59XG5cbi51cG10LW1hdHJpeC10YWJsZSB0aCxcbi51cG10LW1hdHJpeC10YWJsZSB0ZCB7XG4gIGJvcmRlci1yaWdodDogMXB4IHNvbGlkICNkNmRiZTA7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZDZkYmUwO1xuICBwYWRkaW5nOiBtYXgoMnB4LCBjYWxjKDVweCAqIHZhcigtLW16KSkpIG1heCg0cHgsIGNhbGMoOHB4ICogdmFyKC0tbXopKSk7XG4gIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG59XG5cbi51cG10LW1hdHJpeC10YWJsZSB0ciB0aDpmaXJzdC1jaGlsZCxcbi51cG10LW1hdHJpeC10YWJsZSB0ciB0ZDpmaXJzdC1jaGlsZCB7XG4gIGJvcmRlci1sZWZ0OiAxcHggc29saWQgI2Q2ZGJlMDtcbn1cblxuLnVwbXQtbWF0cml4LXRhYmxlIHRoZWFkIHRyOmZpcnN0LWNoaWxkIHRoIHtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNkNmRiZTA7XG59XG5cbi51cG10LW1hdHJpeC10YWJsZSB0aGVhZC5zdGlja3ktbWF0cml4LXRoZWFkIHtcbiAgcG9zaXRpb246IHN0aWNreTtcbiAgdG9wOiAwO1xuICB6LWluZGV4OiAxMjtcbn1cblxuLnVwbXQtbWF0cml4LXRhYmxlIHRoZWFkIHRoIHtcbiAgYmFja2dyb3VuZDogI2Y0ZjZmOTtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgZm9udC1zaXplOiBtYXgoMTBweCwgY2FsYygxMnB4ICogdmFyKC0tbXopKSk7XG59XG5cbi5tYXRyaXgtY29ybmVyLXRoIHtcbiAgcG9zaXRpb246IHN0aWNreTtcbiAgbGVmdDogMDtcbiAgei1pbmRleDogMTYgIWltcG9ydGFudDtcbiAgYmFja2dyb3VuZDogI2U5ZWVmNSAhaW1wb3J0YW50O1xuICB0ZXh0LWFsaWduOiBsZWZ0ICFpbXBvcnRhbnQ7XG4gIGJveC1zaGFkb3c6IDJweCAwIDRweCByZ2JhKDAsIDAsIDAsIDAuMDYpO1xufVxuXG4uY29ybmVyLWhpbnQge1xuICBmb250LXNpemU6IDAuODRlbTtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6ICM0NzU1Njk7XG4gIG1hcmdpbi10b3A6IDJweDtcbn1cblxuLm1hdHJpeC1ncm91cC10aCB7XG4gIGN1cnNvcjogZ3JhYjtcbn1cblxuLm1hdHJpeC1ncm91cC10aC5kcmFnLW92ZXIsXG4ubWF0cml4LWNvbC10aC5kcmFnLW92ZXIge1xuICBvdXRsaW5lOiAycHggZGFzaGVkICMxOTc2ZDI7XG4gIG91dGxpbmUtb2Zmc2V0OiAtMnB4O1xufVxuXG4ubWF0cml4LWNvbC10aCB7XG4gIGN1cnNvcjogZ3JhYjtcbiAgbWluLXdpZHRoOiBjYWxjKDEwNHB4ICogdmFyKC0tbXopKTtcbn1cblxuLmNvbC1tb21lbnRzLXN1YiB7XG4gIGZvbnQtc2l6ZTogMC44NmVtO1xuICBmb250LXdlaWdodDogNDAwO1xuICBjb2xvcjogIzQ0NDtcbiAgbWFyZ2luLXRvcDogMnB4O1xufVxuXG4udW5hc3NpZ25lZC1jb2wtdGgge1xuICBiYWNrZ3JvdW5kOiAjZjFmNWY5ICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiAjNDc1NTY5O1xufVxuXG4udW5hc3NpZ25lZC1jb2wtc3ViIHtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgZm9udC1zaXplOiAwLjgyZW07XG59XG5cbi50b3RhbC1jb2wtdGgge1xuICBiYWNrZ3JvdW5kOiAjZTllZWY1ICFpbXBvcnRhbnQ7XG59XG5cbi5jb2wtaGVhZGVyLWNvbnRyb2xzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDRweDtcbn1cblxuLmNvbC1tb3ZlLWJ0biB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwgMCwgMCwgMC4xOCk7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC44NSk7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIHdpZHRoOiBtYXgoMTVweCwgY2FsYygxOXB4ICogdmFyKC0tbXopKSk7XG4gIGhlaWdodDogbWF4KDE1cHgsIGNhbGMoMTlweCAqIHZhcigtLW16KSkpO1xuICBmb250LXNpemU6IG1heCg5cHgsIGNhbGMoMTFweCAqIHZhcigtLW16KSkpO1xuICBsaW5lLWhlaWdodDogMTtcbiAgcGFkZGluZzogMDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uY29sLW1vdmUtYnRuOmhvdmVyOm5vdCg6ZGlzYWJsZWQpIHtcbiAgYmFja2dyb3VuZDogIzE5NzZkMjtcbiAgY29sb3I6ICNmZmY7XG59XG5cbi5jb2wtbW92ZS1idG46ZGlzYWJsZWQge1xuICBvcGFjaXR5OiAwLjI4O1xuICBjdXJzb3I6IGRlZmF1bHQ7XG59XG5cbi5kLWJveC1pY29uLFxuLnMtYm94LWljb24ge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHdpZHRoOiAxNHB4O1xuICBoZWlnaHQ6IDE0cHg7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbiAgY29sb3I6ICNmZmY7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucy1ib3gtaWNvbiB7XG4gIGJhY2tncm91bmQ6ICM2NjY7XG59XG5cbi5tYXRyaXgtcm93LWhlYWRlciB7XG4gIHBvc2l0aW9uOiBzdGlja3k7XG4gIGxlZnQ6IDA7XG4gIHotaW5kZXg6IDc7XG4gIHRleHQtYWxpZ246IGxlZnQ7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIG1pbi13aWR0aDogbWF4KDE1MHB4LCBjYWxjKDE3NXB4ICogdmFyKC0tbXopKSk7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgYm94LXNoYWRvdzogMnB4IDAgNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCk7XG4gIGZvbnQtc2l6ZTogbWF4KDEwcHgsIGNhbGMoMTJweCAqIHZhcigtLW16KSkpO1xufVxuXG4ubWF0cml4LXJvdy1oZWFkZXI6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiAjZjBmN2ZmICFpbXBvcnRhbnQ7XG59XG5cbi5zeW5jLWZvbGQtYnRuIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogMTZweDtcbiAgaGVpZ2h0OiAxNnB4O1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkICM5NGEzYjg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGNvbG9yOiAjMGYxNzJhO1xuICBmb250LXNpemU6IDExcHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgcGFkZGluZzogMDtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5zeW5jLWZvbGQtYnRuOmhvdmVyIHtcbiAgYmFja2dyb3VuZDogIzE5NzZkMjtcbiAgY29sb3I6ICNmZmY7XG4gIGJvcmRlci1jb2xvcjogIzBkNDdhMTtcbn1cblxuLnN5bmMtbGVhZi1zcGFjZXIge1xuICB3aWR0aDogMTZweDtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLnJvdy1mb2xkZWQtcGlsbCB7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGJhY2tncm91bmQ6ICNmZWYzYzc7XG4gIGNvbG9yOiAjOTI0MDBlO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZjU5ZTBiO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHBhZGRpbmc6IDAgNXB4O1xuICBtYXJnaW4tbGVmdDogNHB4O1xufVxuXG4ubWF0cml4LWNlbGwge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIG1pbi13aWR0aDogY2FsYyg5NnB4ICogdmFyKC0tbXopKTtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5cbi5tYXRyaXgtY2VsbDpob3ZlciB7XG4gIG91dGxpbmU6IDJweCBzb2xpZCAjMTk3NmQyO1xuICBvdXRsaW5lLW9mZnNldDogLTJweDtcbiAgei1pbmRleDogNDtcbn1cblxuLm1hdHJpeC1jZWxsLnNlbGVjdGVkLWNlbGwge1xuICBvdXRsaW5lOiAycHggc29saWQgIzBkNDdhMTtcbiAgYm94LXNoYWRvdzogaW5zZXQgMCAwIDAgMnB4ICMwZDQ3YTE7XG59XG5cbi5tYXRyaXgtY2VsbC5pcy1mb2xkZWQtY2VsbCB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IHJlcGVhdGluZy1saW5lYXItZ3JhZGllbnQoXG4gICAgLTQ1ZGVnLFxuICAgIHJnYmEoMjU1LCAyNTUsIDI1NSwgMCksXG4gICAgcmdiYSgyNTUsIDI1NSwgMjU1LCAwKSA2cHgsXG4gICAgcmdiYSgyNDUsIDE1OCwgMTEsIDAuMDgpIDZweCxcbiAgICByZ2JhKDI0NSwgMTU4LCAxMSwgMC4wOCkgMTJweFxuICApO1xufVxuXG4uY2VsbC1jb3VudC1iYWRnZSB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgbWluLXdpZHRoOiAyMnB4O1xuICBoZWlnaHQ6IDIycHg7XG4gIHBhZGRpbmc6IDAgNnB4O1xuICBib3JkZXItcmFkaXVzOiAxMXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IG1heCgxMHB4LCBjYWxjKDEycHggKiB2YXIoLS1teikpKTtcbiAgYmFja2dyb3VuZDogcmdiYSgyNSwgMTE4LCAyMTAsIDAuMTUpO1xuICBjb2xvcjogIzBkNDdhMTtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNSwgMTE4LCAyMTAsIDAuMzUpO1xufVxuXG4uY2VsbC1jb3VudC1iYWRnZS51bmFzc2lnbmVkLWJhZGdlIHtcbiAgYmFja2dyb3VuZDogI2UyZThmMDtcbiAgY29sb3I6ICMzMzQxNTU7XG4gIGJvcmRlci1jb2xvcjogIzk0YTNiODtcbn1cblxuLmZvbGRlZC1sb3NzLWJhZGdlIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBtYXJnaW4tdG9wOiAzcHg7XG4gIHBhZGRpbmc6IDFweCA2cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgYmFja2dyb3VuZDogI2ZmZmJlYjtcbiAgY29sb3I6ICM5MjQwMGU7XG4gIGJvcmRlcjogMXB4IGRhc2hlZCAjZDk3NzA2O1xuICBmb250LXNpemU6IG1heCg4LjVweCwgY2FsYygxMHB4ICogdmFyKC0tbXopKSk7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi5mb2xkZWQtc3ViY2F0cy1wcmV2aWV3IHtcbiAgZm9udC1zaXplOiBtYXgoOC41cHgsIGNhbGMoOS41cHggKiB2YXIoLS1teikpKTtcbiAgY29sb3I6ICM0NzU1Njk7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIG1hcmdpbi10b3A6IDJweDtcbiAgbWF4LXdpZHRoOiBjYWxjKDEyMHB4ICogdmFyKC0tbXopKTtcbiAgbWFyZ2luLWxlZnQ6IGF1dG87XG4gIG1hcmdpbi1yaWdodDogYXV0bztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG59XG5cbi5jZWxsLWludGVydmlldy10YWdzIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGdhcDogM3B4O1xuICBtYXJnaW4tdG9wOiAzcHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbn1cblxuLm1pbmktaW50LXRhZyB7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgcGFkZGluZzogMCA0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm9yZGVyOiAxcHggc29saWQgIzk5OTtcbiAgY29sb3I6ICMyMjI7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG59XG5cbi5jZWxsLXZlcmJhdGltLXByZXZpZXcge1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgY29sb3I6ICMzMzM7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgbWFyZ2luLXRvcDogMnB4O1xuICBtYXgtd2lkdGg6IDE0NXB4O1xuICBtYXJnaW4tbGVmdDogYXV0bztcbiAgbWFyZ2luLXJpZ2h0OiBhdXRvO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbn1cblxuLmVtcHR5LWNlbGwtZGFzaCB7XG4gIGNvbG9yOiAjY2JkNWUxO1xuICBmb250LXNpemU6IDAuOWVtO1xufVxuXG4ucm93LXRvdGFsLWNlbGwge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG59XG5cbi5mb2xkZWQtdG90YWwtc3ViIHtcbiAgZm9udC1zaXplOiAwLjhlbTtcbiAgY29sb3I6ICM5MjQwMGU7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG59XG5cbi56b29tLWNvbnRyb2xzLXBpbGwge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuXG4uem9vbS1zdGVwLWJ0biB7XG4gIGJvcmRlcjogbm9uZTtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGNvbG9yOiAjMWUyOTNiO1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IDE0cHg7XG4gIHdpZHRoOiAyNHB4O1xuICBoZWlnaHQ6IDI0cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnpvb20tc3RlcC1idG46aG92ZXI6bm90KDpkaXNhYmxlZCkge1xuICBiYWNrZ3JvdW5kOiAjZTNmMmZkO1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLnpvb20tc3RlcC1idG46ZGlzYWJsZWQge1xuICBvcGFjaXR5OiAwLjM1O1xuICBjdXJzb3I6IGRlZmF1bHQ7XG59XG5cbi56b29tLXBjdC1kaXNwbGF5IHtcbiAgcGFkZGluZzogMCA3cHg7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMwZDQ3YTE7XG4gIGJvcmRlci1sZWZ0OiAxcHggc29saWQgI2UyZThmMDtcbiAgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgI2UyZThmMDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBtaW4td2lkdGg6IDQ0cHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgbGluZS1oZWlnaHQ6IDI0cHg7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwiZml0XCI+XG4gICAgPERpYWNocm9uaWNWaWV3TGF5b3V0XG4gICAgICB2LWlmPVwicHJvamVjdFwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgPlxuICAgICAgPERpYWNocm9uaWNTeW5jaHJvbmljTWF0cml4VmlldyA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiIC8+XG4gICAgPC9EaWFjaHJvbmljVmlld0xheW91dD5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IERpYWNocm9uaWNWaWV3TGF5b3V0IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9EaWFjaHJvbmljVmlld0xheW91dC52dWUnXG5pbXBvcnQgRGlhY2hyb25pY1N5bmNocm9uaWNNYXRyaXhWaWV3IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9EaWFjaHJvbmljU3luY2hyb25pY01hdHJpeFZpZXcudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0RpYWNocm9uaWNTeW5jaHJvbmljTWF0cml4UGFnZSdcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIM68UE1UIHByb2plY3QgaWRlbnRpZmllciBmcm9tIHJvdXRlIHBhcmFtcy4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbn0+KClcblxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmFjdGl2YXRlUHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKVxuPC9zY3JpcHQ+XG4iXSwibmFtZXMiOlsiX2hvaXN0ZWRfMiIsIl9ob2lzdGVkXzMiLCJfaG9pc3RlZF81IiwiX2hvaXN0ZWRfNiIsIl9ob2lzdGVkXzciLCJfaG9pc3RlZF85IiwiX2hvaXN0ZWRfMTAiLCJfaG9pc3RlZF8xMyIsIl9ob2lzdGVkXzE0IiwiX2hvaXN0ZWRfMTUiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9ob2lzdGVkXzEiLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX2hvaXN0ZWRfNCIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlQmxvY2siLCJfY3JlYXRlQ29tbWVudFZOb2RlIiwiX2NyZWF0ZVZOb2RlIiwiX2hvaXN0ZWRfOCIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX2hvaXN0ZWRfMTEiLCJfaG9pc3RlZF8xMiIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfaG9pc3RlZF8xNiIsIl9ob2lzdGVkXzE3IiwiX3dpdGhDdHgiLCJfd2l0aE1vZGlmaWVycyIsIl9ub3JtYWxpemVTdHlsZSIsIl9ub3JtYWxpemVDbGFzcyJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQTJCTyxNQUFNLHdCQUF3QjtBQUc5QixNQUFNLG9CQUFvQztBQUFBLEVBQy9DLE9BQU87QUFBQSxFQUNQLFlBQVksQ0FBQTtBQUFBLEVBQ1osZ0JBQWdCO0FBQUEsRUFDaEIsY0FBYyxDQUFBO0FBQ2hCO0FBS0EsU0FBUyx5QkFDUCxPQUNBLGtCQUNRO0FBQ1IsTUFBSSxRQUFRO0FBQ1osYUFBVyxNQUFNLGtCQUFrQjtBQUNqQyxlQUFXLEtBQUssR0FBRyxnQkFBZ0I7QUFDakMsVUFBSSxFQUFFLE9BQU8sRUFBRSxJQUFJLE9BQU8sT0FBTztBQUMvQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNBLFNBQU87QUFDVDtBQU9PLFNBQVMsMEJBQ2QsVUFDQSxRQUNBLGtCQUNBLE9BQ0EsZ0JBQ0EsY0FDZ0I7QUFDaEIsUUFBTSxPQUF1QixDQUFBO0FBRTdCLFdBQVMsU0FBVSxNQUFxQjtBQUN0QyxRQUFJLEtBQUssVUFBVSxPQUFPO0FBQ3hCLFlBQU0sWUFBWSxLQUFLLFdBQVcsT0FBTyxLQUFLLFFBQVEsSUFBSTtBQUMxRCxXQUFLLEtBQUs7QUFBQSxRQUNSLFFBQVEsS0FBSztBQUFBLFFBQ2IsT0FBTyxLQUFLO0FBQUEsUUFDWixPQUFPLEtBQUs7QUFBQSxRQUNaLFlBQVk7QUFBQSxRQUNaLFVBQVUsWUFBWSxVQUFVLEtBQUs7QUFBQSxRQUNyQyxZQUFZLFlBQVksVUFBVSxPQUFPO0FBQUEsUUFDekMsWUFBWSxZQUFZLFVBQVUsS0FBSztBQUFBLE1BQUEsQ0FDeEM7QUFDRDtBQUFBLElBQ0Y7QUFFQSxRQUFJLEtBQUssUUFBUSxPQUFPO0FBQ3RCLFVBQUksS0FBSyxTQUFTLFdBQVcsR0FBRztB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
