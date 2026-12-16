import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { a4 as defineComponent, e as computed, a5 as _export_sfc, az as resolveComponent, aa as createElementBlock, a9 as createCommentVNode, a7 as openBlock, au as createBaseVNode, af as createVNode, ak as toDisplayString, a8 as withCtx, aj as createTextVNode, W as QBtn, aA as normalizeStyle, ag as Fragment, ah as renderList, a6 as createBlock, $ as QIcon, bK as toRef, r as ref, bL as reactive, C as watch, by as timestampAdd, al as withModifiers, u as useProjectStore } from "./index-Df3EhI8O.js";
import { D as DiachronicViewLayout } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { Q as QChip } from "./QChip-CgljVNog.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { e as exportFile } from "./export-file-lpTZqdHO.js";
import { c as getGdcVisualMeta, a as getGdcAncestorChain, u as useDiachronicProjectData, g as getGdcDescendantIds, t as truncateText } from "./useDiachronicProjectData-B2T3KYVg.js";
import { F as FloatingDetailTooltip } from "./FloatingDetailTooltip-tm01_RrF.js";
import { I as InterviewFilterBar } from "./InterviewFilterBar-DrWTkpJE.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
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
import "./QForm-DbDao9mR.js";
import "./useSynchronicMutations-CnEETnbP.js";
function resolveVisibleGraphGdcId(rawGdcId, expandedIds, gdcMap) {
  const chain = getGdcAncestorChain(rawGdcId, gdcMap);
  if (!chain.length) return rawGdcId;
  let visible = chain[0];
  for (let i = 0; i < chain.length - 1; i++) {
    const current = chain[i];
    if (expandedIds.includes(current.id)) {
      visible = chain[i + 1];
    } else {
      break;
    }
  }
  return visible.id;
}
function computeExpandedIdsForLevel(level, gdcMap) {
  if (level <= 1) return [];
  return Object.values(gdcMap).filter((g) => g.depth < level && g.children.length > 0).map((g) => g.id);
}
function inferGraphDepthLevel(expandedIds, gdcMap, maxDepth) {
  if (expandedIds.length === 0 || maxDepth <= 1) return 1;
  let deepestExpanded = 0;
  for (const id of expandedIds) {
    const node = gdcMap[id];
    if (node && node.children.length > 0 && node.depth > deepestExpanded) {
      deepestExpanded = node.depth;
    }
  }
  return Math.min(maxDepth, deepestExpanded + 1);
}
function computeTransitionGraph(activeInterviews, expandedIds, gdcMap, preOrderIndex, labels) {
  const nodesDict = {};
  const edgesDict = {};
  let stepSeqCounter = 0;
  for (const pi of activeInterviews) {
    let lastCat = null;
    let pendingUncat = [];
    let catStepIndexInInt = 0;
    for (const m of pi.sequenceMoments) {
      if (m.gdc) {
        const visId = resolveVisibleGraphGdcId(m.gdc.id, expandedIds, gdcMap);
        const gObj = gdcMap[visId];
        if (!nodesDict[visId]) {
          const meta = getGdcVisualMeta(visId, gdcMap);
          const isSelfExpanded = expandedIds.includes(visId);
          const hasChildren = (gObj?.children.length || 0) > 0;
          const canCollapseToId = isSelfExpanded ? visId : gObj?.parentId || null;
          const collapseTargetName = canCollapseToId ? gdcMap[canCollapseToId]?.name || "" : "";
          nodesDict[visId] = {
            id: visId,
            gdcId: visId,
            name: gObj ? gObj.name : m.gdc.name,
            parentLabel: isSelfExpanded && hasChildren && gObj ? `${gObj.name} ${labels.directSuffix}` : gObj?.parentName || labels.rootFolderLabel,
            depth: gObj?.depth || 1,
            canExpand: hasChildren && !isSelfExpanded,
            childCategoriesCount: gObj?.children.length || 0,
            canCollapseToId,
            collapseTargetName,
            count: 0,
            minStepInInt: catStepIndexInInt,
            firstOrder: stepSeqCounter++,
            interviewIdsSet: /* @__PURE__ */ new Set(),
            shortInterviewsSet: /* @__PURE__ */ new Set(),
            bg: meta.bg,
            headerBg: meta.badgeBg,
            border: meta.border,
            rank: 0,
            orderY: 0,
            x: 0,
            y: 0,
            width: 148,
            height: 78
          };
        } else {
          nodesDict[visId].minStepInInt = Math.min(
            nodesDict[visId].minStepInInt,
            catStepIndexInInt
          );
        }
        catStepIndexInInt++;
        const node = nodesDict[visId];
        node.count++;
        node.interviewIdsSet.add(pi.interview.id);
        node.shortInterviewsSet.add(m.interviewShort);
        if (lastCat !== null) {
          const edgeId = `${lastCat.visId}__to__${visId}`;
          if (!edgesDict[edgeId]) {
            edgesDict[edgeId] = {
              id: edgeId,
              sourceId: lastCat.visId,
              targetId: visId,
              sourceGdcId: lastCat.visId,
              targetGdcId: visId,
              count: 0,
              interviewIdsSet: /* @__PURE__ */ new Set(),
              uncategorizedMoments: [],
              isSelfLoop: false,
              isBackEdge: false
            };
          }
          const edge = edgesDict[edgeId];
          edge.count++;
          edge.interviewIdsSet.add(pi.interview.id);
          for (const um of pendingUncat) {
            edge.uncategorizedMoments.push(um);
          }
        }
        lastCat = { visId, moment: m };
        pendingUncat = [];
      } else if (lastCat !== null) {
        pendingUncat.push(m);
      }
    }
  }
  const mutableNodes = Object.values(nodesDict).sort((a, b) => {
    if (a.minStepInInt !== b.minStepInInt) return a.minStepInInt - b.minStepInInt;
    return (preOrderIndex[a.id] ?? 999) - (preOrderIndex[b.id] ?? 999);
  });
  if (!mutableNodes.length) {
    return { width: 760, height: 260, nodes: [], edges: [] };
  }
  const outTotals = {};
  for (const e of Object.values(edgesDict)) {
    outTotals[e.sourceId] = (outTotals[e.sourceId] || 0) + e.count;
  }
  const orderIdxMap = {};
  mutableNodes.forEach((n, idx) => {
    orderIdxMap[n.id] = idx;
  });
  const adj = {};
  for (const n of mutableNodes) adj[n.id] = [];
  for (const e of Object.values(edgesDict)) {
    if (e.sourceId !== e.targetId) {
      adj[e.sourceId]?.push(e.targetId);
    }
  }
  function canReach(startId, goalId) {
    const visited = /* @__PURE__ */ new Set([startId]);
    const queue = [startId];
    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur === goalId) return true;
      for (const nxt of adj[cur] || []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    return false;
  }
  const forwardEdges = [];
  for (const e of Object.values(edgesDict)) {
    e.isSelfLoop = e.sourceId === e.targetId;
    const inTrueCycle = !e.isSelfLoop && canReach(e.targetId, e.sourceId);
    e.isBackEdge = inTrueCycle && (orderIdxMap[e.sourceId] ?? 0) > (orderIdxMap[e.targetId] ?? 0);
    if (!e.isSelfLoop && !e.isBackEdge) {
      forwardEdges.push(e);
    }
  }
  const ranks = {};
  for (const n of mutableNodes) ranks[n.id] = 0;
  for (let iter = 0; iter < mutableNodes.length; iter++) {
    for (const e of forwardEdges) {
      const srcRank = ranks[e.sourceId] ?? 0;
      const tgtRank = ranks[e.targetId] ?? 0;
      if (tgtRank < srcRank + 1) {
        ranks[e.targetId] = srcRank + 1;
      }
    }
  }
  const maxRank = Math.max(0, ...Object.values(ranks));
  const nodesByRank = {};
  for (let r = 0; r <= maxRank; r++) nodesByRank[r] = [];
  for (const n of mutableNodes) {
    n.rank = ranks[n.id] ?? 0;
    nodesByRank[n.rank].push(n);
  }
  for (let r = 0; r <= maxRank; r++) {
    const col = nodesByRank[r];
    col.sort((a, b) => {
      const predsA = forwardEdges.filter((e) => e.targetId === a.id).map((e) => nodesDict[e.sourceId]?.orderY ?? preOrderIndex[e.sourceId] ?? 0);
      const predsB = forwardEdges.filter((e) => e.targetId === b.id).map((e) => nodesDict[e.sourceId]?.orderY ?? preOrderIndex[e.sourceId] ?? 0);
      const baryA = predsA.length ? predsA.reduce((s, v) => s + v, 0) / predsA.length : preOrderIndex[a.id] ?? 0;
      const baryB = predsB.length ? predsB.reduce((s, v) => s + v, 0) / predsB.length : preOrderIndex[b.id] ?? 0;
      if (Math.abs(baryA - baryB) > 0.01) return baryA - baryB;
      return (preOrderIndex[a.id] ?? 0) - (preOrderIndex[b.id] ?? 0);
    });
    col.forEach((n, idx) => {
      n.orderY = idx;
    });
  }
  const nodeW = 148;
  const nodeH = 78;
  const vGap = 54;
  const maxColLen = Math.max(1, ...Object.values(nodesByRank).map((c) => c.length));
  const width = Math.max(760, Math.min(1400, 180 + (maxRank + 1) * 215));
  const hasLoopsOrBackEdges = Object.values(edgesDict).some((e) => e.isSelfLoop || e.isBackEdge);
  const contentH = maxColLen * nodeH + Math.max(0, maxColLen - 1) * vGap;
  const height = Math.max(hasLoopsOrBackEdges ? 360 : 325, contentH + (hasLoopsOrBackEdges ? 160 : 90));
  const marginX = maxRank <= 1 ? 120 : 24;
  const usableW = width - 2 * marginX - nodeW;
  const stepX = maxRank > 0 ? usableW / maxRank : 0;
  for (let r = 0; r <= maxRank; r++) {
    const colNodes = nodesByRank[r];
    const rx = Math.round(marginX + r * stepX);
    const hasSkipOverThisRank = forwardEdges.some(
      (e) => (ranks[e.sourceId] ?? 0) < r && (ranks[e.targetId] ?? 0) > r
    );
    if (colNodes.length === 1 && hasSkipOverThisRank) {
      const single = colNodes[0];
      single.x = rx;
      single.y = Math.round(height * 0.56);
      single.width = nodeW;
      single.height = nodeH;
    } else {
      const totalH = colNodes.length * nodeH + Math.max(0, colNodes.length - 1) * vGap;
      const startY = Math.max(hasLoopsOrBackEdges ? 72 : 36, Math.round((height - totalH) / 2));
      colNodes.forEach((n, idx) => {
        n.x = rx;
        n.y = startY + idx * (nodeH + vGap);
        n.width = nodeW;
        n.height = nodeH;
      });
    }
  }
  const edges = Object.values(edgesDict).map((e) => {
    const src = nodesDict[e.sourceId];
    const tgt = nodesDict[e.targetId];
    const srcOut = outTotals[e.sourceId] || 1;
    const probabilityPct = Math.round(e.count / srcOut * 100);
    const probLabel = `${probabilityPct}% (${e.count}/${srcOut})`;
    const uncatCount = e.uncategorizedMoments.length;
    let path = "";
    let labelX = 0;
    let labelY = 0;
    if (e.isSelfLoop) {
      const sx = src.x + src.width * 0.32;
      const sy = src.y;
      const ex = src.x + src.width * 0.68;
      const ey = src.y;
      const loopTop = src.y - 72;
      path = `M ${sx} ${sy} C ${sx - 26} ${loopTop}, ${ex + 26} ${loopTop}, ${ex} ${ey}`;
      labelX = Math.round(src.x + src.width * 0.5);
      labelY = Math.round(src.y - 52);
    } else if (e.isBackEdge) {
      const x1 = src.x + src.width * 0.35;
      const y1 = src.y + src.height;
      const x2 = tgt.x + tgt.width * 0.65;
      const y2 = tgt.y + tgt.height;
      const archY = Math.max(y1, y2) + 82;
      path = `M ${x1} ${y1} C ${x1 - 20} ${archY}, ${x2 + 20} ${archY}, ${x2} ${y2}`;
      labelX = Math.round((x1 + x2) / 2);
      labelY = Math.round(0.25 * y1 + 0.75 * archY);
    } else {
      const x1 = src.x + src.width;
      const y1 = src.y + src.height / 2;
      const x2 = tgt.x;
      const y2 = tgt.y + tgt.height / 2;
      const dx = Math.max(44, (x2 - x1) * 0.45);
      let cy1 = y1;
      let cy2 = y2;
      if (tgt.rank - src.rank > 1) {
        cy1 = 38;
        cy2 = 38;
      } else if (maxRank === 1) {
        cy1 = y1 - 26;
        cy2 = y2 - 26;
      }
      path = `M ${x1} ${y1} C ${x1 + dx} ${cy1}, ${x2 - dx} ${cy2}, ${x2} ${y2}`;
      labelX = Math.round(0.125 * x1 + 0.375 * (x1 + dx) + 0.375 * (x2 - dx) + 0.125 * x2);
      labelY = Math.round(0.125 * y1 + 0.375 * cy1 + 0.375 * cy2 + 0.125 * y2);
    }
    return {
      id: e.id,
      sourceId: e.sourceId,
      targetId: e.targetId,
      sourceGdcId: e.sourceGdcId,
      targetGdcId: e.targetGdcId,
      sourceName: src.name,
      targetName: tgt.name,
      count: e.count,
      probabilityPct,
      probLabel,
      interviewIds: Array.from(e.interviewIdsSet),
      uncategorizedMoments: e.uncategorizedMoments,
      uncatCount,
      isSelfLoop: e.isSelfLoop,
      isBackEdge: e.isBackEdge,
      path,
      labelX,
      labelY
    };
  });
  const nodes = mutableNodes.map((n) => ({
    id: n.id,
    gdcId: n.gdcId,
    name: n.name,
    parentLabel: n.parentLabel,
    depth: n.depth,
    canExpand: n.canExpand,
    childCategoriesCount: n.childCategoriesCount,
    canCollapseToId: n.canCollapseToId,
    collapseTargetName: n.collapseTargetName,
    count: n.count,
    minStepInInt: n.minStepInInt,
    firstOrder: n.firstOrder,
    interviewIds: Array.from(n.interviewIdsSet),
    shortInterviews: Array.from(n.shortInterviewsSet).join(", "),
    bg: n.bg,
    headerBg: n.headerBg,
    border: n.border,
    rank: n.rank,
    orderY: n.orderY,
    x: n.x,
    y: n.y,
    width: n.width,
    height: n.height
  }));
  return { width, height, nodes, edges };
}
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "TransitionInspectionPanel"
  },
  __name: "TransitionInspectionPanel",
  props: {
    projectId: {},
    gdcNode: {},
    gdcMeta: {},
    moments: {},
    pinned: { type: Boolean }
  },
  emits: ["togglePin"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const totalDescriptems = computed(
      () => props.moments.reduce((sum, m) => sum + m.descriptems.length, 0)
    );
    const __returned__ = { props, emit, t, totalDescriptems };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = {
  key: 0,
  class: "inspection-panel column no-wrap"
};
const _hoisted_2$1 = { class: "inspection-header q-pa-sm" };
const _hoisted_3$1 = { class: "row items-center justify-between q-mb-xs" };
const _hoisted_4$1 = { class: "inspection-kicker" };
const _hoisted_5$1 = { class: "col ellipsis" };
const _hoisted_6$1 = { class: "text-weight-bold text-body2 text-grey-10 ellipsis" };
const _hoisted_7$1 = { class: "text-caption text-grey-8 ellipsis" };
const _hoisted_8$1 = { class: "row items-center q-gutter-xs q-mt-xs text-caption text-grey-9" };
const _hoisted_9$1 = { class: "inspection-body col q-pa-sm" };
const _hoisted_10$1 = {
  key: 0,
  class: "text-center text-grey-6 text-italic q-pa-md"
};
const _hoisted_11$1 = { class: "row items-center no-wrap q-gutter-xs ellipsis" };
const _hoisted_12$1 = { class: "text-weight-bold ellipsis" };
const _hoisted_13$1 = { key: 0 };
const _hoisted_14$1 = { class: "inspected-moment-content q-pa-xs" };
const _hoisted_15$1 = { class: "row items-center justify-between text-caption text-grey-8 q-mb-xs" };
const _hoisted_16$1 = {
  key: 0,
  class: "q-mb-xs"
};
const _hoisted_17$1 = { class: "section-mini-title" };
const _hoisted_18$1 = { class: "verbatim-text" };
const _hoisted_19$1 = { class: "verbatim-meta" };
const _hoisted_20$1 = { key: 1 };
const _hoisted_21$1 = { class: "section-mini-title" };
const _hoisted_22$1 = { class: "column q-gutter-xs" };
const _hoisted_23$1 = {
  key: 0,
  class: "sync-verbatim"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  return $props.gdcNode ? (openBlock(), createElementBlock("aside", _hoisted_1$1, [
    createBaseVNode("div", _hoisted_2$1, [
      createBaseVNode("div", _hoisted_3$1, [
        createBaseVNode("span", _hoisted_4$1, toDisplayString($setup.t("diachronicViews.transitions.inspectionTitle")), 1),
        createVNode(QBtn, {
          dense: "",
          size: "xs",
          "no-caps": "",
          outline: !$props.pinned,
          unelevated: $props.pinned,
          color: $props.pinned ? "primary" : "grey-8",
          icon: "mdi-pin",
          label: $props.pinned ? $setup.t("diachronicViews.transitions.pinned") : $setup.t("diachronicViews.transitions.hoverActive"),
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.emit("togglePin"))
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.transitions.pinTooltip")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["outline", "unelevated", "color", "label"])
      ]),
      createBaseVNode("div", {
        class: "gdc-summary-card row items-center no-wrap q-gutter-xs",
        style: normalizeStyle({ backgroundColor: $props.gdcMeta.bg })
      }, [
        createBaseVNode("span", {
          class: "gdc-d-badge",
          style: normalizeStyle({ backgroundColor: $props.gdcMeta.badgeBg })
        }, " D ", 4),
        createBaseVNode("div", _hoisted_5$1, [
          createBaseVNode("div", _hoisted_6$1, toDisplayString($props.gdcNode.name), 1),
          createBaseVNode("div", _hoisted_7$1, toDisplayString($setup.t("diachronicViews.transitions.pathLabel")) + " " + toDisplayString($props.gdcNode.fullName), 1)
        ])
      ], 4),
      createBaseVNode("div", _hoisted_8$1, [
        createBaseVNode("span", null, [
          createBaseVNode("strong", null, toDisplayString($props.moments.length), 1),
          createTextVNode(" " + toDisplayString($setup.t("diachronicViews.common.momentsCount", { count: $props.moments.length }).replace(`${$props.moments.length} `, "")), 1)
        ]),
        _cache[1] || (_cache[1] = createBaseVNode("span", null, "•", -1)),
        createBaseVNode("span", null, [
          createBaseVNode("strong", null, toDisplayString($setup.totalDescriptems), 1),
          createTextVNode(" " + toDisplayString($setup.t("diachronicViews.common.descriptemsCount", { count: $setup.totalDescriptems }).replace(`${$setup.totalDescriptems} `, "")), 1)
        ])
      ])
    ]),
    createBaseVNode("div", _hoisted_9$1, [
      !$props.moments.length ? (openBlock(), createElementBlock("div", _hoisted_10$1, toDisplayString($setup.t("diachronicViews.transitions.noMatchingMoments")), 1)) : createCommentVNode("", true),
      (openBlock(true), createElementBlock(Fragment, null, renderList($props.moments, (m) => {
        return openBlock(), createElementBlock("div", {
          key: m.id,
          class: "inspected-moment-card q-mb-sm"
        }, [
          createBaseVNode("div", {
            class: "inspected-moment-top row items-center justify-between no-wrap",
            style: normalizeStyle({ backgroundColor: m.color || (m.isTransitional ? "#bbb" : "#f4f6f8") })
          }, [
            createBaseVNode("div", _hoisted_11$1, [
              _cache[2] || (_cache[2] = createBaseVNode("span", { class: "d-outline-icon" }, "D", -1)),
              createBaseVNode("span", _hoisted_12$1, toDisplayString(m.name), 1)
            ]),
            createVNode(_component_router_link, {
              class: "interview-pill-link",
              to: { name: "project", params: { projectId: $props.projectId }, query: { tab: m.interviewName } },
              title: $setup.t("diachronicViews.common.openInterview")
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(m.interviewName), 1),
                m.participantName ? (openBlock(), createElementBlock("span", _hoisted_13$1, " (" + toDisplayString(m.participantName) + ")", 1)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["to", "title"])
          ], 4),
          createBaseVNode("div", _hoisted_14$1, [
            createBaseVNode("div", _hoisted_15$1, [
              createBaseVNode("span", null, [
                createTextVNode(toDisplayString($setup.t("diachronicViews.transitions.categoryLabel")) + " ", 1),
                createBaseVNode("strong", null, toDisplayString(m.gdc ? m.gdc.name : $setup.t("diachronicViews.transitions.inheritedOrUnassigned")), 1)
              ]),
              m.isTransitional ? (openBlock(), createBlock(QBadge, {
                key: 0,
                color: "grey-4",
                "text-color": "grey-10",
                label: $setup.t("diachronicViews.common.transitionalMoment")
              }, null, 8, ["label"])) : createCommentVNode("", true)
            ]),
            m.descriptems.length ? (openBlock(), createElementBlock("div", _hoisted_16$1, [
              createBaseVNode("div", _hoisted_17$1, [
                createVNode(QIcon, {
                  name: "mdi-format-quote-open",
                  size: "12px"
                }),
                createTextVNode(" " + toDisplayString($setup.t("diachronicViews.transitions.verbatimsTitle")), 1)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(m.descriptems, (d) => {
                return openBlock(), createElementBlock("div", {
                  key: d.id,
                  class: "verbatim-box"
                }, [
                  createBaseVNode("span", _hoisted_18$1, "“" + toDisplayString(d.text) + "”", 1),
                  createBaseVNode("small", _hoisted_19$1, toDisplayString($setup.t("diachronicViews.transitions.charsRange", { start: d.startIndex, end: d.endIndex })) + " • " + toDisplayString(m.interviewName), 1)
                ]);
              }), 128))
            ])) : createCommentVNode("", true),
            m.synchronicCategoriesFlat.length ? (openBlock(), createElementBlock("div", _hoisted_20$1, [
              createBaseVNode("div", _hoisted_21$1, [
                _cache[3] || (_cache[3] = createBaseVNode("span", { class: "s-filled-icon" }, "S", -1)),
                createTextVNode(" " + toDisplayString($setup.t("diachronicViews.transitions.synchronicTitle", { count: m.synchronicCategoriesFlat.length })), 1)
              ]),
              createBaseVNode("div", _hoisted_22$1, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(m.synchronicCategoriesFlat, (sc) => {
                  return openBlock(), createElementBlock("div", {
                    key: sc.id,
                    class: "synchronic-chip"
                  }, [
                    _cache[4] || (_cache[4] = createBaseVNode("span", { class: "s-filled-icon" }, "S", -1)),
                    createBaseVNode("strong", null, toDisplayString(sc.path.join(" › ")), 1),
                    sc.descriptems.length ? (openBlock(), createElementBlock("span", _hoisted_23$1, " (“" + toDisplayString(sc.descriptems.map((d) => d.text).join("”, “")) + "”) ", 1)) : createCommentVNode("", true)
                  ]);
                }), 128))
              ])
            ])) : createCommentVNode("", true)
          ])
        ]);
      }), 128))
    ])
  ])) : createCommentVNode("", true);
}
const TransitionInspectionPanel = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-84bf8dbe"], ["__file", "TransitionInspectionPanel.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "TransitionGraphView"
  },
  __name: "TransitionGraphView",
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
      gdcPreOrderIndex,
      gdcMaxDepth,
      getGdcMeta,
      parsedInterviews,
      activeInterviewIds,
      activeParsedInterviews,
      toggleInterviewFilter,
      resetInterviewFilters
    } = useDiachronicProjectData(toRef(props, "projectId"));
    const svgRef = ref(null);
    const graphExpandedIds = ref([]);
    const highlightedInterviewIds = ref([]);
    const inspectedGdcId = ref(null);
    const inspectionPinned = ref(false);
    const tooltip = reactive({
      visible: false,
      x: 0,
      y: 0,
      title: "",
      subtitle: "",
      items: []
    });
    watch(
      () => [gdcMaxDepth.value, Object.keys(gdcMap.value).join(",")],
      ([maxDepth]) => {
        graphExpandedIds.value = computeExpandedIdsForLevel(maxDepth, gdcMap.value);
      },
      { immediate: true }
    );
    const interviewSummaries = computed(
      () => parsedInterviews.value.map((pi) => pi.interview)
    );
    const activeInterviewSummaries = computed(
      () => activeParsedInterviews.value.map((pi) => pi.interview)
    );
    const depthLevels = computed(() => {
      const levels = [];
      for (let l = 1; l <= gdcMaxDepth.value; l++) {
        levels.push(l);
      }
      return levels;
    });
    const currentDepthLevel = computed(
      () => inferGraphDepthLevel(graphExpandedIds.value, gdcMap.value, gdcMaxDepth.value)
    );
    const graphData = computed(
      () => computeTransitionGraph(
        activeParsedInterviews.value,
        graphExpandedIds.value,
        gdcMap.value,
        gdcPreOrderIndex.value,
        {
          directSuffix: t("diachronicViews.transitions.directSuffix"),
          rootFolderLabel: rootFolderName.value || t("diachronicViews.transitions.rootFolderLabel")
        }
      )
    );
    watch(
      () => graphData.value.nodes,
      (nodes) => {
        if (!nodes.length) {
          inspectedGdcId.value = null;
        } else if (!inspectedGdcId.value || !gdcMap.value[inspectedGdcId.value]) {
          inspectedGdcId.value = nodes[0]?.gdcId ?? null;
        }
      },
      { immediate: true }
    );
    const inspectedGdcNode = computed(
      () => inspectedGdcId.value ? gdcMap.value[inspectedGdcId.value] ?? null : null
    );
    const inspectedMoments = computed(() => {
      if (!inspectedGdcId.value) return [];
      const targetIds = getGdcDescendantIds(inspectedGdcId.value, gdcMap.value);
      const out = [];
      for (const pi of activeParsedInterviews.value) {
        for (const m of pi.allMomentsFlat) {
          if (m.gdc && targetIds.includes(m.gdc.id)) {
            out.push(m);
          }
        }
      }
      return out;
    });
    function formatLevelLabel(level) {
      if (level === 1) return t("diachronicViews.common.levelRoot");
      if (level === gdcMaxDepth.value && gdcMaxDepth.value > 1) {
        return t("diachronicViews.common.levelFull", { level });
      }
      return t("diachronicViews.common.level", { level });
    }
    function setGraphDepthLevel(level) {
      graphExpandedIds.value = computeExpandedIdsForLevel(level, gdcMap.value);
    }
    function expandGraphNode(gdcId) {
      if (!graphExpandedIds.value.includes(gdcId)) {
        graphExpandedIds.value.push(gdcId);
      }
    }
    function collapseGraphNode(gdcId) {
      const descIds = getGdcDescendantIds(gdcId, gdcMap.value);
      graphExpandedIds.value = graphExpandedIds.value.filter((id) => !descIds.includes(id));
      inspectedGdcId.value = gdcId;
    }
    function toggleInterviewHighlight(interviewId) {
      const idx = highlightedInterviewIds.value.indexOf(interviewId);
      if (idx > -1) {
        highlightedInterviewIds.value.splice(idx, 1);
      } else {
        highlightedInterviewIds.value.push(interviewId);
      }
    }
    function selectGdc(gdcId, pin = false) {
      inspectedGdcId.value = gdcId;
      if (pin) inspectionPinned.value = true;
    }
    function onHoverNode(gdcId) {
      if (!inspectionPinned.value) {
        inspectedGdcId.value = gdcId;
      }
    }
    function getNodeOpacity(node) {
      if (!highlightedInterviewIds.value.length) return 1;
      return highlightedInterviewIds.value.some((id) => node.interviewIds.includes(id)) ? 1 : 0.22;
    }
    function getEdgeOpacity(edge) {
      if (!highlightedInterviewIds.value.length) return 1;
      return highlightedInterviewIds.value.some((id) => edge.interviewIds.includes(id)) ? 1 : 0.16;
    }
    function isNodeHighlighted(node) {
      if (highlightedInterviewIds.value.length > 0) {
        return highlightedInterviewIds.value.some((id) => node.interviewIds.includes(id));
      }
      return inspectedGdcId.value === node.gdcId;
    }
    function isEdgeHighlighted(edge) {
      if (highlightedInterviewIds.value.length > 0) {
        return highlightedInterviewIds.value.some((id) => edge.interviewIds.includes(id));
      }
      if (!inspectedGdcId.value) return false;
      const ids = getGdcDescendantIds(inspectedGdcId.value, gdcMap.value);
      return ids.includes(edge.sourceGdcId) || ids.includes(edge.targetGdcId);
    }
    function positionTooltip(evt) {
      const pad = 14;
      const maxX = window.innerWidth - 370;
      const maxY = window.innerHeight - 240;
      tooltip.x = Math.max(12, Math.min(maxX, evt.clientX + pad));
      tooltip.y = Math.max(12, Math.min(maxY, evt.clientY + pad));
    }
    function onHoverEdge(edge, evt) {
      onHoverNode(edge.targetGdcId);
      positionTooltip(evt);
      tooltip.title = `${edge.sourceName} → ${edge.targetName} : ${edge.probLabel}`;
      if (edge.uncatCount > 0) {
        tooltip.subtitle = t("diachronicViews.transitions.intermediateUncat", {
          count: edge.uncatCount
        });
        tooltip.items = edge.uncategorizedMoments.map((m) => ({
          momentName: m.name,
          interviewLabel: m.participantName ? `${m.interviewName} (${m.participantName})` : m.interviewName,
          verbatims: m.descriptems.map((d) => d.text)
        }));
      } else {
        tooltip.subtitle = t("diachronicViews.transitions.directTransition");
        tooltip.items = [];
      }
      tooltip.visible = true;
    }
    function moveTooltip(evt) {
      if (tooltip.visible) {
        positionTooltip(evt);
      }
    }
    function hideTooltip() {
      tooltip.visible = false;
    }
    function exportGraphSvg() {
      if (!svgRef.value) return;
      const filename = timestampAdd(`${project.value?.name || "project"}-transitions.svg`);
      exportFile(filename, svgRef.value.outerHTML, "image/svg+xml");
    }
    const __returned__ = { props, t, project, rootFolderName, gdcMap, gdcRoots, gdcPreOrderIndex, gdcMaxDepth, getGdcMeta, parsedInterviews, activeInterviewIds, activeParsedInterviews, toggleInterviewFilter, resetInterviewFilters, svgRef, graphExpandedIds, highlightedInterviewIds, inspectedGdcId, inspectionPinned, tooltip, interviewSummaries, activeInterviewSummaries, depthLevels, currentDepthLevel, graphData, inspectedGdcNode, inspectedMoments, formatLevelLabel, setGraphDepthLevel, expandGraphNode, collapseGraphNode, toggleInterviewHighlight, selectGdc, onHoverNode, getNodeOpacity, getEdgeOpacity, isNodeHighlighted, isEdgeHighlighted, positionTooltip, onHoverEdge, moveTooltip, hideTooltip, exportGraphSvg, get truncateText() {
      return truncateText;
    }, FloatingDetailTooltip, InterviewFilterBar, TransitionInspectionPanel };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "transition-graph-root column fit no-wrap" };
const _hoisted_2 = { class: "view-header-bar row items-center justify-between q-px-md q-py-xs bg-white" };
const _hoisted_3 = { class: "row items-center q-gutter-sm" };
const _hoisted_4 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_5 = { class: "view-toolbar row items-center q-px-md q-py-xs q-gutter-sm" };
const _hoisted_6 = { class: "row items-center q-gutter-xs" };
const _hoisted_7 = { class: "text-caption text-weight-bold" };
const _hoisted_8 = { class: "text-caption text-grey-7 gt-sm" };
const _hoisted_9 = { class: "col row no-wrap overflow-hidden" };
const _hoisted_10 = { class: "col graph-canvas-area q-pa-md" };
const _hoisted_11 = {
  key: 0,
  class: "flex flex-center text-grey-6 q-pa-xl"
};
const _hoisted_12 = {
  key: 1,
  class: "graph-card q-pa-md"
};
const _hoisted_13 = { class: "q-mb-sm" };
const _hoisted_14 = { class: "text-subtitle2 text-weight-bold" };
const _hoisted_15 = { class: "text-caption text-grey-7" };
const _hoisted_16 = { class: "graph-interview-highlight-bar row items-center q-gutter-xs q-mb-sm" };
const _hoisted_17 = { class: "text-caption text-weight-bold text-blue-grey-9" };
const _hoisted_18 = {
  key: 0,
  class: "q-ml-xs text-weight-regular"
};
const _hoisted_19 = { class: "svg-wrapper" };
const _hoisted_20 = ["viewBox", "width", "height"];
const _hoisted_21 = ["d", "stroke", "stroke-width", "stroke-opacity", "onMouseenter", "onClick"];
const _hoisted_22 = ["d", "stroke", "stroke-width", "marker-end", "onMouseenter", "onClick"];
const _hoisted_23 = ["transform", "onMouseenter", "onClick"];
const _hoisted_24 = ["y", "height", "stroke"];
const _hoisted_25 = ["y"];
const _hoisted_26 = { key: 0 };
const _hoisted_27 = {
  x: "0",
  y: "10",
  "text-anchor": "middle",
  "font-size": "8",
  "font-weight": "700",
  fill: "#92400e"
};
const _hoisted_28 = ["transform", "onMouseenter", "onClick"];
const _hoisted_29 = ["width", "height", "fill", "stroke", "stroke-width"];
const _hoisted_30 = ["width", "fill"];
const _hoisted_31 = {
  x: "22",
  y: "14",
  "font-size": "9",
  "font-weight": "700",
  fill: "#fff"
};
const _hoisted_32 = ["transform", "onClick"];
const _hoisted_33 = {
  x: "7",
  y: "37",
  "font-size": "11",
  "font-weight": "700",
  fill: "#111"
};
const _hoisted_34 = {
  x: "7",
  y: "52",
  "font-size": "9.5",
  fill: "#333"
};
const _hoisted_35 = { "font-weight": "700" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = {
  x: "56",
  y: "11.5",
  "text-anchor": "middle",
  "font-size": "8.5",
  "font-weight": "700",
  fill: "#0d47a1"
};
const _hoisted_38 = {
  key: 2,
  x: "7",
  y: "67",
  "font-size": "9",
  fill: "#555"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("div", _hoisted_3, [
        createVNode(QIcon, {
          name: "mdi-transit-connection-variant",
          color: "primary",
          size: "sm"
        }),
        createBaseVNode("span", _hoisted_4, toDisplayString($setup.t("diachronicViews.transitions.title")), 1)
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
          name: "mdi-file-tree",
          size: "xs",
          color: "grey-8"
        }),
        createBaseVNode("span", _hoisted_7, toDisplayString($setup.t("diachronicViews.transitions.hierarchyDepth")), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.depthLevels, (lvl) => {
          return openBlock(), createBlock(QBtn, {
            key: lvl,
            dense: "",
            "no-caps": "",
            size: "sm",
            unelevated: $setup.currentDepthLevel === lvl,
            outline: $setup.currentDepthLevel !== lvl,
            color: $setup.currentDepthLevel === lvl ? "primary" : "grey-8",
            label: $setup.formatLevelLabel(lvl),
            onClick: ($event) => $setup.setGraphDepthLevel(lvl)
          }, null, 8, ["unelevated", "outline", "color", "label", "onClick"]);
        }), 128))
      ]),
      createVNode(QBtn, {
        dense: "",
        outline: "",
        "no-caps": "",
        size: "sm",
        color: "grey-8",
        icon: "mdi-download",
        label: $setup.t("diachronicViews.common.exportSvg"),
        disable: !$setup.graphData.nodes.length,
        onClick: $setup.exportGraphSvg
      }, null, 8, ["label", "disable"]),
      createVNode(QSpace),
      createBaseVNode("span", _hoisted_8, [
        createVNode(QIcon, {
          name: "mdi-information-outline",
          size: "xs"
        }),
        createTextVNode(" " + toDisplayString($setup.t("diachronicViews.transitions.expandHint")), 1)
      ])
    ]),
    createBaseVNode("div", _hoisted_9, [
      createBaseVNode("div", _hoisted_10, [
        !$setup.graphData.nodes.length ? (openBlock(), createElementBlock("div", _hoisted_11, toDisplayString($setup.gdcRoots.length ? $setup.t("diachronicViews.common.noData") : $setup.t("diachronicViews.common.noGdcDefined")), 1)) : (openBlock(), createElementBlock("div", _hoisted_12, [
          createBaseVNode("div", _hoisted_13, [
            createBaseVNode("div", _hoisted_14, toDisplayString($setup.t("diachronicViews.transitions.title")), 1),
            createBaseVNode("div", _hoisted_15, toDisplayString($setup.t("diachronicViews.transitions.subtitle")), 1)
          ]),
          createBaseVNode("div", _hoisted_16, [
            createBaseVNode("span", _hoisted_17, [
              createVNode(QIcon, {
                name: "mdi-routes",
                color: "primary",
                size: "xs"
              }),
              createTextVNode(" " + toDisplayString($setup.t("diachronicViews.transitions.highlightInterview")), 1)
            ]),
            createVNode(QChip, {
              clickable: "",
              dense: "",
              size: "sm",
              outline: $setup.highlightedInterviewIds.length > 0,
              color: $setup.highlightedInterviewIds.length === 0 ? "primary" : "grey-7",
              "text-color": $setup.highlightedInterviewIds.length === 0 ? "white" : "grey-9",
              onClick: _cache[0] || (_cache[0] = ($event) => $setup.highlightedInterviewIds = [])
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.transitions.highlightAll")), 1)
              ]),
              _: 1
            }, 8, ["outline", "color", "text-color"]),
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.activeInterviewSummaries, (intv) => {
              return openBlock(), createBlock(QChip, {
                key: `hl-${intv.id}`,
                clickable: "",
                dense: "",
                size: "sm",
                icon: "mdi-comment-text-outline",
                outline: !$setup.highlightedInterviewIds.includes(intv.id),
                color: $setup.highlightedInterviewIds.includes(intv.id) ? "primary" : "grey-7",
                "text-color": $setup.highlightedInterviewIds.includes(intv.id) ? "white" : "grey-9",
                onClick: ($event) => $setup.toggleInterviewHighlight(intv.id)
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(intv.name) + " ", 1),
                  intv.participantName ? (openBlock(), createElementBlock("span", _hoisted_18, " (" + toDisplayString(intv.participantName) + ") ", 1)) : createCommentVNode("", true)
                ]),
                _: 2
              }, 1032, ["outline", "color", "text-color", "onClick"]);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_19, [
            (openBlock(), createElementBlock("svg", {
              ref: "svgRef",
              viewBox: `0 0 ${$setup.graphData.width} ${$setup.graphData.height}`,
              width: $setup.graphData.width,
              height: $setup.graphData.height,
              class: "transition-svg"
            }, [
              _cache[11] || (_cache[11] = createBaseVNode("defs", null, [
                createBaseVNode("marker", {
                  id: "upmt-arrow-head",
                  viewBox: "0 0 10 10",
                  refX: "8.5",
                  refY: "5",
                  markerWidth: "6",
                  markerHeight: "6",
                  orient: "auto-start-reverse"
                }, [
                  createBaseVNode("path", {
                    d: "M 0 1.5 L 8.5 5 L 0 8.5 z",
                    fill: "#455a64"
                  })
                ]),
                createBaseVNode("marker", {
                  id: "upmt-arrow-head-active",
                  viewBox: "0 0 10 10",
                  refX: "8.5",
                  refY: "5",
                  markerWidth: "6",
                  markerHeight: "6",
                  orient: "auto-start-reverse"
                }, [
                  createBaseVNode("path", {
                    d: "M 0 1.5 L 8.5 5 L 0 8.5 z",
                    fill: "#1976D2"
                  })
                ])
              ], -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.graphData.edges, (edge) => {
                return openBlock(), createElementBlock("g", {
                  key: edge.id,
                  style: normalizeStyle({ opacity: $setup.getEdgeOpacity(edge), transition: "opacity 0.18s" })
                }, [
                  createBaseVNode("path", {
                    d: edge.path,
                    fill: "none",
                    stroke: $setup.isEdgeHighlighted(edge) ? "#1976D2" : "#94a3b8",
                    "stroke-width": Math.max(5, Math.round(edge.probabilityPct / 14) + 4),
                    "stroke-opacity": $setup.isEdgeHighlighted(edge) ? 0.36 : 0.22,
                    "stroke-linecap": "round",
                    class: "interactive-svg-el",
                    onMouseenter: ($event) => $setup.onHoverEdge(edge, $event),
                    onMousemove: _cache[1] || (_cache[1] = ($event) => $setup.moveTooltip($event)),
                    onMouseleave: $setup.hideTooltip,
                    onClick: ($event) => $setup.selectGdc(edge.targetGdcId, true)
                  }, null, 40, _hoisted_21),
                  createBaseVNode("path", {
                    d: edge.path,
                    fill: "none",
                    stroke: $setup.isEdgeHighlighted(edge) ? "#1976D2" : "#475569",
                    "stroke-width": $setup.isEdgeHighlighted(edge) ? 2.5 : 1.8,
                    "marker-end": $setup.isEdgeHighlighted(edge) ? "url(#upmt-arrow-head-active)" : "url(#upmt-arrow-head)",
                    class: "interactive-svg-el",
                    onMouseenter: ($event) => $setup.onHoverEdge(edge, $event),
                    onMousemove: _cache[2] || (_cache[2] = ($event) => $setup.moveTooltip($event)),
                    onMouseleave: $setup.hideTooltip,
                    onClick: ($event) => $setup.selectGdc(edge.targetGdcId, true)
                  }, null, 40, _hoisted_22),
                  createBaseVNode("g", {
                    transform: `translate(${edge.labelX}, ${edge.labelY})`,
                    class: "interactive-svg-el",
                    onMouseenter: ($event) => $setup.onHoverEdge(edge, $event),
                    onMousemove: _cache[3] || (_cache[3] = ($event) => $setup.moveTooltip($event)),
                    onMouseleave: $setup.hideTooltip,
                    onClick: ($event) => $setup.selectGdc(edge.targetGdcId, true)
                  }, [
                    createBaseVNode("rect", {
                      x: -45,
                      y: edge.uncatCount > 0 ? -17 : -11,
                      width: "90",
                      height: edge.uncatCount > 0 ? 34 : 22,
                      rx: "10",
                      fill: "#ffffff",
                      stroke: $setup.isEdgeHighlighted(edge) ? "#1976D2" : "#64748b",
                      "stroke-width": "1.4"
                    }, null, 8, _hoisted_24),
                    createBaseVNode("text", {
                      x: "0",
                      y: edge.uncatCount > 0 ? -3.5 : 3.5,
                      "text-anchor": "middle",
                      "font-size": "9.5",
                      "font-weight": "700",
                      fill: "#0d47a1"
                    }, toDisplayString(edge.probLabel), 9, _hoisted_25),
                    edge.uncatCount > 0 ? (openBlock(), createElementBlock("g", _hoisted_26, [
                      _cache[5] || (_cache[5] = createBaseVNode("rect", {
                        x: "-40",
                        y: "1",
                        width: "80",
                        height: "13",
                        rx: "6.5",
                        fill: "#fef3c7",
                        stroke: "#d97706",
                        "stroke-width": "0.9"
                      }, null, -1)),
                      createBaseVNode("text", _hoisted_27, toDisplayString($setup.t("diachronicViews.transitions.uncatBadge", { count: edge.uncatCount })), 1)
                    ])) : createCommentVNode("", true)
                  ], 40, _hoisted_23)
                ], 4);
              }), 128)),
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.graphData.nodes, (node) => {
                return openBlock(), createElementBlock("g", {
                  key: node.id,
                  transform: `translate(${node.x}, ${node.y})`,
                  class: "interactive-svg-el",
                  style: normalizeStyle({ opacity: $setup.getNodeOpacity(node), transition: "opacity 0.18s" }),
                  onMouseenter: ($event) => $setup.onHoverNode(node.gdcId),
                  onClick: ($event) => $setup.selectGdc(node.gdcId, true)
                }, [
                  createBaseVNode("rect", {
                    width: node.width,
                    height: node.height,
                    rx: "5",
                    fill: node.bg,
                    stroke: $setup.isNodeHighlighted(node) ? "#0d47a1" : node.border,
                    "stroke-width": $setup.isNodeHighlighted(node) ? 3 : 1.5
                  }, null, 8, _hoisted_29),
                  createBaseVNode("rect", {
                    width: node.width,
                    height: "21",
                    rx: "4",
                    fill: node.headerBg
                  }, null, 8, _hoisted_30),
                  _cache[9] || (_cache[9] = createBaseVNode("rect", {
                    x: "5",
                    y: "3.5",
                    width: "13",
                    height: "13",
                    rx: "2",
                    fill: "rgba(0,0,0,0.3)"
                  }, null, -1)),
                  _cache[10] || (_cache[10] = createBaseVNode("text", {
                    x: "11.5",
                    y: "13.5",
                    "text-anchor": "middle",
                    "font-size": "9",
                    "font-weight": "700",
                    fill: "#fff"
                  }, " D ", -1)),
                  createBaseVNode("text", _hoisted_31, toDisplayString($setup.truncateText(node.parentLabel, 17)), 1),
                  node.canCollapseToId ? (openBlock(), createElementBlock("g", {
                    key: 0,
                    transform: `translate(${node.width - 21}, 2.5)`,
                    onClick: withModifiers(($event) => $setup.collapseGraphNode(node.canCollapseToId), ["stop"])
                  }, [
                    createBaseVNode("title", null, toDisplayString($setup.t("diachronicViews.transitions.collapseTooltip", { name: node.collapseTargetName })), 1),
                    _cache[6] || (_cache[6] = createBaseVNode("rect", {
                      width: "17",
                      height: "15",
                      rx: "3",
                      fill: "rgba(255,255,255,0.26)",
                      stroke: "rgba(255,255,255,0.65)",
                      "stroke-width": "0.8"
                    }, null, -1)),
                    _cache[7] || (_cache[7] = createBaseVNode("text", {
                      x: "8.5",
                      y: "11",
                      "text-anchor": "middle",
                      "font-size": "12",
                      "font-weight": "700",
                      fill: "#fff"
                    }, " − ", -1))
                  ], 8, _hoisted_32)) : createCommentVNode("", true),
                  createBaseVNode("text", _hoisted_33, toDisplayString($setup.truncateText(node.name, 21)), 1),
                  createBaseVNode("text", _hoisted_34, [
                    createTextVNode(toDisplayString($setup.t("diachronicViews.transitions.momentsLabel")) + " ", 1),
                    createBaseVNode("tspan", _hoisted_35, toDisplayString(node.count), 1),
                    createTextVNode(" (" + toDisplayString(node.shortInterviews) + ") ", 1)
                  ]),
                  node.canExpand ? (openBlock(), createElementBlock("g", {
                    key: 1,
                    transform: "translate(7, 57)",
                    onClick: withModifiers(($event) => $setup.expandGraphNode(node.gdcId), ["stop"])
                  }, [
                    createBaseVNode("title", null, toDisplayString($setup.t("diachronicViews.transitions.expandTooltip", {
                      count: node.childCategoriesCount,
                      name: node.name
                    })), 1),
                    _cache[8] || (_cache[8] = createBaseVNode("rect", {
                      width: "112",
                      height: "16",
                      rx: "3",
                      fill: "#ffffff",
                      stroke: "#1976D2",
                      "stroke-width": "1"
                    }, null, -1)),
                    createBaseVNode("text", _hoisted_37, toDisplayString($setup.t("diachronicViews.transitions.expandLabel", { count: node.childCategoriesCount })), 1)
                  ], 8, _hoisted_36)) : (openBlock(), createElementBlock("text", _hoisted_38, toDisplayString($setup.t("diachronicViews.transitions.activeLeafLabel", { depth: node.depth })), 1))
                ], 44, _hoisted_28);
              }), 128))
            ], 8, _hoisted_20))
          ])
        ]))
      ]),
      createVNode($setup["TransitionInspectionPanel"], {
        "project-id": $props.projectId,
        "gdc-node": $setup.inspectedGdcNode,
        "gdc-meta": $setup.getGdcMeta($setup.inspectedGdcId),
        moments: $setup.inspectedMoments,
        pinned: $setup.inspectionPinned,
        onTogglePin: _cache[4] || (_cache[4] = ($event) => $setup.inspectionPinned = !$setup.inspectionPinned)
      }, null, 8, ["project-id", "gdc-node", "gdc-meta", "moments", "pinned"])
    ]),
    createVNode($setup["FloatingDetailTooltip"], { tooltip: $setup.tooltip }, null, 8, ["tooltip"])
  ]);
}
const TransitionGraphView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-739f99ee"], ["__file", "TransitionGraphView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "TransitionGraphPage"
  },
  __name: "TransitionGraphPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const __returned__ = { props, store, project, DiachronicViewLayout, TransitionGraphView };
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
          createVNode($setup["TransitionGraphView"], { "project-id": $props.projectId }, null, 8, ["project-id"])
        ]),
        _: 1
      }, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const TransitionGraphPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "TransitionGraphPage.vue"]]);
export {
  TransitionGraphPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiVHJhbnNpdGlvbkdyYXBoUGFnZS1EZ0E2VGI2Mi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL3V0aWxzL2RpYWNocm9uaWMvdHJhbnNpdGlvbkdyYXBoLnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9UcmFuc2l0aW9uSW5zcGVjdGlvblBhbmVsLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvVHJhbnNpdGlvbkdyYXBoVmlldy52dWUiLCIuLi8uLi8uLi9zcmMvcGFnZXMvVHJhbnNpdGlvbkdyYXBoUGFnZS52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBQdXJlIGNvbXB1dGF0aW9uIGVuZ2luZSBmb3IgVmlldyAyOiBUcmFuc2l0aW9uIEdyYXBoLlxuICpcbiAqIEV4dHJhY3RzIGRpcmVjdGVkIHRyYW5zaXRpb24gcGF0dGVybnMgYmV0d2VlbiBpbnN0YW5jZXMgb2YgR2VuZXJpY1xuICogRGlhY2hyb25pYyBDYXRlZ29yaWVzIChHRENzKSBvYnNlcnZlZCBjaHJvbm9sb2dpY2FsbHkgaW5zaWRlIGludGVydmlld3MsXG4gKiBjb21wdXRlcyBjb25kaXRpb25hbCBvdXRnb2luZyBwcm9iYWJpbGl0aWVzIFAodGFyZ2V0IHwgc291cmNlKSBhbmQgc2tpcHBlZFxuICogdW5hc3NpZ25lZCBpbnRlcm1lZGlhdGUgbW9tZW50cywgYW5kIGxheXMgb3V0IGEgZnJlZSBsZWZ0LXRvLXJpZ2h0XG4gKiB0b3BvbG9naWNhbCBEQUcgKGhhbmRsaW5nIHRydWUgY3ljbGVzIGFzIHJldHVybiBhcmNoZXMgYW5kIHNlbGYtbG9vcHMpLlxuICovXG5cbmltcG9ydCB7IGdldEdkY0FuY2VzdG9yQ2hhaW4sIGdldEdkY1Zpc3VhbE1ldGEgfSBmcm9tICcuL2dkY1RyZWUnXG5pbXBvcnQgdHlwZSB7XG4gIEdkY05vZGUsXG4gIFBhcnNlZEludGVydmlldyxcbiAgUGFyc2VkTW9tZW50LFxuICBUcmFuc2l0aW9uR3JhcGhFZGdlLFxuICBUcmFuc2l0aW9uR3JhcGhOb2RlLFxuICBUcmFuc2l0aW9uR3JhcGhSZXN1bHRcbn0gZnJvbSAnLi90eXBlcydcblxuLyoqIEludGVybmFsIG11dGFibGUgbm9kZSBhY2N1bXVsYXRvciBkdXJpbmcgZ3JhcGggYWdncmVnYXRpb24uICovXG5pbnRlcmZhY2UgTXV0YWJsZUdyYXBoTm9kZSBleHRlbmRzIE9taXQ8VHJhbnNpdGlvbkdyYXBoTm9kZSwgJ2ludGVydmlld0lkcycgfCAnc2hvcnRJbnRlcnZpZXdzJz4ge1xuICBpbnRlcnZpZXdJZHNTZXQ6IFNldDxzdHJpbmc+XG4gIHNob3J0SW50ZXJ2aWV3c1NldDogU2V0PHN0cmluZz5cbn1cblxuLyoqIEludGVybmFsIG11dGFibGUgZWRnZSBhY2N1bXVsYXRvciBkdXJpbmcgZ3JhcGggYWdncmVnYXRpb24uICovXG5pbnRlcmZhY2UgTXV0YWJsZUdyYXBoRWRnZSB7XG4gIGlkOiBzdHJpbmdcbiAgc291cmNlSWQ6IHN0cmluZ1xuICB0YXJnZXRJZDogc3RyaW5nXG4gIHNvdXJjZUdkY0lkOiBzdHJpbmdcbiAgdGFyZ2V0R2RjSWQ6IHN0cmluZ1xuICBjb3VudDogbnVtYmVyXG4gIGludGVydmlld0lkc1NldDogU2V0PHN0cmluZz5cbiAgdW5jYXRlZ29yaXplZE1vbWVudHM6IFBhcnNlZE1vbWVudFtdXG4gIGlzU2VsZkxvb3A6IGJvb2xlYW5cbiAgaXNCYWNrRWRnZTogYm9vbGVhblxufVxuXG4vKipcbiAqIFJlc29sdmUgd2hpY2ggR0RDIElEIGlzIGN1cnJlbnRseSB2aXNpYmxlIGluIHRoZSBncmFwaCBmb3IgYSByYXcgbW9tZW50IEdEQyxcbiAqIHdhbGtpbmcgZnJvbSByb290IGRvd24gdG8gdGhlIGRlZXBlc3QgZXhwYW5kZWQgYW5jZXN0b3IuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlVmlzaWJsZUdyYXBoR2RjSWQgKFxuICByYXdHZGNJZDogc3RyaW5nLFxuICBleHBhbmRlZElkczogc3RyaW5nW10sXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbik6IHN0cmluZyB7XG4gIGNvbnN0IGNoYWluID0gZ2V0R2RjQW5jZXN0b3JDaGFpbihyYXdHZGNJZCwgZ2RjTWFwKVxuICBpZiAoIWNoYWluLmxlbmd0aCkgcmV0dXJuIHJhd0dkY0lkXG4gIGxldCB2aXNpYmxlID0gY2hhaW5bMF0hXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY2hhaW4ubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgY29uc3QgY3VycmVudCA9IGNoYWluW2ldIVxuICAgIGlmIChleHBhbmRlZElkcy5pbmNsdWRlcyhjdXJyZW50LmlkKSkge1xuICAgICAgdmlzaWJsZSA9IGNoYWluW2kgKyAxXSFcbiAgICB9IGVsc2Uge1xuICAgICAgYnJlYWtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHZpc2libGUuaWRcbn1cblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3Qgb2YgcGFyZW50IEdEQyBJRHMgdG8gZXhwYW5kIGZvciBhIHRhcmdldCBoaWVyYXJjaHkgZGVwdGhcbiAqIChsZXZlbCAxID0gbm8gcGFyZW50cyBleHBhbmRlZCwgbGV2ZWwgMiA9IGRlcHRoIDEgcGFyZW50cyBleHBhbmRlZCwgZXRjLikuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlRXhwYW5kZWRJZHNGb3JMZXZlbCAoXG4gIGxldmVsOiBudW1iZXIsXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbik6IHN0cmluZ1tdIHtcbiAgaWYgKGxldmVsIDw9IDEpIHJldHVybiBbXVxuICByZXR1cm4gT2JqZWN0LnZhbHVlcyhnZGNNYXApXG4gICAgLmZpbHRlcigoZykgPT4gZy5kZXB0aCA8IGxldmVsICYmIGcuY2hpbGRyZW4ubGVuZ3RoID4gMClcbiAgICAubWFwKChnKSA9PiBnLmlkKVxufVxuXG4vKipcbiAqIEluZmVyIHRoZSBjdXJyZW50IGVmZmVjdGl2ZSBoaWVyYXJjaHkgZGVwdGggaW5kaWNhdG9yICgxLi5tYXhEZXB0aCkgZnJvbVxuICogdGhlIHNldCBvZiBleHBhbmRlZCBwYXJlbnQgR0RDIElEcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGluZmVyR3JhcGhEZXB0aExldmVsIChcbiAgZXhwYW5kZWRJZHM6IHN0cmluZ1tdLFxuICBnZGNNYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+LFxuICBtYXhEZXB0aDogbnVtYmVyXG4pOiBudW1iZXIge1xuICBpZiAoZXhwYW5kZWRJZHMubGVuZ3RoID09PSAwIHx8IG1heERlcHRoIDw9IDEpIHJldHVybiAxXG4gIGxldCBkZWVwZXN0RXhwYW5kZWQgPSAwXG4gIGZvciAoY29uc3QgaWQgb2YgZXhwYW5kZWRJZHMpIHtcbiAgICBjb25zdCBub2RlID0gZ2RjTWFwW2lkXVxuICAgIGlmIChub2RlICYmIG5vZGUuY2hpbGRyZW4ubGVuZ3RoID4gMCAmJiBub2RlLmRlcHRoID4gZGVlcGVzdEV4cGFuZGVkKSB7XG4gICAgICBkZWVwZXN0RXhwYW5kZWQgPSBub2RlLmRlcHRoXG4gICAgfVxuICB9XG4gIHJldHVybiBNYXRoLm1pbihtYXhEZXB0aCwgZGVlcGVzdEV4cGFuZGVkICsgMSlcbn1cblxuLyoqXG4gKiBDb21wdXRlIHRoZSBjb21wbGV0ZSBmcmVlIHRvcG9sb2dpY2FsIHRyYW5zaXRpb24gZ3JhcGggKG5vZGVzLCBkaXJlY3RlZFxuICogZWRnZXMsIHByb2JhYmlsaXRpZXMsIELDqXppZXIgcGF0aHMsIGFuZCBub24tb3ZlcmxhcHBpbmcgbGFiZWwgcG9zaXRpb25zKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVUcmFuc2l0aW9uR3JhcGggKFxuICBhY3RpdmVJbnRlcnZpZXdzOiBQYXJzZWRJbnRlcnZpZXdbXSxcbiAgZXhwYW5kZWRJZHM6IHN0cmluZ1tdLFxuICBnZGNNYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+LFxuICBwcmVPcmRlckluZGV4OiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+LFxuICBsYWJlbHM6IHsgZGlyZWN0U3VmZml4OiBzdHJpbmc7IHJvb3RGb2xkZXJMYWJlbDogc3RyaW5nIH1cbik6IFRyYW5zaXRpb25HcmFwaFJlc3VsdCB7XG4gIGNvbnN0IG5vZGVzRGljdDogUmVjb3JkPHN0cmluZywgTXV0YWJsZUdyYXBoTm9kZT4gPSB7fVxuICBjb25zdCBlZGdlc0RpY3Q6IFJlY29yZDxzdHJpbmcsIE11dGFibGVHcmFwaEVkZ2U+ID0ge31cbiAgbGV0IHN0ZXBTZXFDb3VudGVyID0gMFxuXG4gIGZvciAoY29uc3QgcGkgb2YgYWN0aXZlSW50ZXJ2aWV3cykge1xuICAgIGxldCBsYXN0Q2F0OiB7IHZpc0lkOiBzdHJpbmc7IG1vbWVudDogUGFyc2VkTW9tZW50IH0gfCBudWxsID0gbnVsbFxuICAgIGxldCBwZW5kaW5nVW5jYXQ6IFBhcnNlZE1vbWVudFtdID0gW11cbiAgICBsZXQgY2F0U3RlcEluZGV4SW5JbnQgPSAwXG5cbiAgICBmb3IgKGNvbnN0IG0gb2YgcGkuc2VxdWVuY2VNb21lbnRzKSB7XG4gICAgICBpZiAobS5nZGMpIHtcbiAgICAgICAgY29uc3QgdmlzSWQgPSByZXNvbHZlVmlzaWJsZUdyYXBoR2RjSWQobS5nZGMuaWQsIGV4cGFuZGVkSWRzLCBnZGNNYXApXG4gICAgICAgIGNvbnN0IGdPYmogPSBnZGNNYXBbdmlzSWRdXG5cbiAgICAgICAgaWYgKCFub2Rlc0RpY3RbdmlzSWRdKSB7XG4gICAgICAgICAgY29uc3QgbWV0YSA9IGdldEdkY1Zpc3VhbE1ldGEodmlzSWQsIGdkY01hcClcbiAgICAgICAgICBjb25zdCBpc1NlbGZFeHBhbmRlZCA9IGV4cGFuZGVkSWRzLmluY2x1ZGVzKHZpc0lkKVxuICAgICAgICAgIGNvbnN0IGhhc0NoaWxkcmVuID0gKGdPYmo/LmNoaWxkcmVuLmxlbmd0aCB8fCAwKSA+IDBcbiAgICAgICAgICBjb25zdCBjYW5Db2xsYXBzZVRvSWQgPSBpc1NlbGZFeHBhbmRlZCA/IHZpc0lkIDogKGdPYmo/LnBhcmVudElkIHx8IG51bGwpXG4gICAgICAgICAgY29uc3QgY29sbGFwc2VUYXJnZXROYW1lID0gY2FuQ29sbGFwc2VUb0lkID8gKGdkY01hcFtjYW5Db2xsYXBzZVRvSWRdPy5uYW1lIHx8ICcnKSA6ICcnXG5cbiAgICAgICAgICBub2Rlc0RpY3RbdmlzSWRdID0ge1xuICAgICAgICAgICAgaWQ6IHZpc0lkLFxuICAgICAgICAgICAgZ2RjSWQ6IHZpc0lkLFxuICAgICAgICAgICAgbmFtZTogZ09iaiA/IGdPYmoubmFtZSA6IG0uZ2RjLm5hbWUsXG4gICAgICAgICAgICBwYXJlbnRMYWJlbDpcbiAgICAgICAgICAgICAgaXNTZWxmRXhwYW5kZWQgJiYgaGFzQ2hpbGRyZW4gJiYgZ09ialxuICAgICAgICAgICAgICAgID8gYCR7Z09iai5uYW1lfSAke2xhYmVscy5kaXJlY3RTdWZmaXh9YFxuICAgICAgICAgICAgICAgIDogZ09iaj8ucGFyZW50TmFtZSB8fCBsYWJlbHMucm9vdEZvbGRlckxhYmVsLFxuICAgICAgICAgICAgZGVwdGg6IGdPYmo/LmRlcHRoIHx8IDEsXG4gICAgICAgICAgICBjYW5FeHBhbmQ6IGhhc0NoaWxkcmVuICYmICFpc1NlbGZFeHBhbmRlZCxcbiAgICAgICAgICAgIGNoaWxkQ2F0ZWdvcmllc0NvdW50OiBnT2JqPy5jaGlsZHJlbi5sZW5ndGggfHwgMCxcbiAgICAgICAgICAgIGNhbkNvbGxhcHNlVG9JZCxcbiAgICAgICAgICAgIGNvbGxhcHNlVGFyZ2V0TmFtZSxcbiAgICAgICAgICAgIGNvdW50OiAwLFxuICAgICAgICAgICAgbWluU3RlcEluSW50OiBjYXRTdGVwSW5kZXhJbkludCxcbiAgICAgICAgICAgIGZpcnN0T3JkZXI6IHN0ZXBTZXFDb3VudGVyKyssXG4gICAgICAgICAgICBpbnRlcnZpZXdJZHNTZXQ6IG5ldyBTZXQ8c3RyaW5nPigpLFxuICAgICAgICAgICAgc2hvcnRJbnRlcnZpZXdzU2V0OiBuZXcgU2V0PHN0cmluZz4oKSxcbiAgICAgICAgICAgIGJnOiBtZXRhLmJnLFxuICAgICAgICAgICAgaGVhZGVyQmc6IG1ldGEuYmFkZ2VCZyxcbiAgICAgICAgICAgIGJvcmRlcjogbWV0YS5ib3JkZXIsXG4gICAgICAgICAgICByYW5rOiAwLFxuICAgICAgICAgICAgb3JkZXJZOiAwLFxuICAgICAgICAgICAgeDogMCxcbiAgICAgICAgICAgIHk6IDAsXG4gICAgICAgICAgICB3aWR0aDogMTQ4LFxuICAgICAgICAgICAgaGVpZ2h0OiA3OFxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBub2Rlc0RpY3RbdmlzSWRdLm1pblN0ZXBJbkludCA9IE1hdGgubWluKFxuICAgICAgICAgICAgbm9kZXNEaWN0W3Zpc0lkXS5taW5TdGVwSW5JbnQsXG4gICAgICAgICAgICBjYXRTdGVwSW5kZXhJbkludFxuICAgICAgICAgIClcbiAgICAgICAgfVxuICAgICAgICBjYXRTdGVwSW5kZXhJbkludCsrXG5cbiAgICAgICAgY29uc3Qgbm9kZSA9IG5vZGVzRGljdFt2aXNJZF1cbiAgICAgICAgbm9kZS5jb3VudCsrXG4gICAgICAgIG5vZGUuaW50ZXJ2aWV3SWRzU2V0LmFkZChwaS5pbnRlcnZpZXcuaWQpXG4gICAgICAgIG5vZGUuc2hvcnRJbnRlcnZpZXdzU2V0LmFkZChtLmludGVydmlld1Nob3J0KVxuXG4gICAgICAgIGlmIChsYXN0Q2F0ICE9PSBudWxsKSB7XG4gICAgICAgICAgY29uc3QgZWRnZUlkID0gYCR7bGFzdENhdC52aXNJZH1fX3RvX18ke3Zpc0lkfWBcbiAgICAgICAgICBpZiAoIWVkZ2VzRGljdFtlZGdlSWRdKSB7XG4gICAgICAgICAgICBlZGdlc0RpY3RbZWRnZUlkXSA9IHtcbiAgICAgICAgICAgICAgaWQ6IGVkZ2VJZCxcbiAgICAgICAgICAgICAgc291cmNlSWQ6IGxhc3RDYXQudmlzSWQsXG4gICAgICAgICAgICAgIHRhcmdldElkOiB2aXNJZCxcbiAgICAgICAgICAgICAgc291cmNlR2RjSWQ6IGxhc3RDYXQudmlzSWQsXG4gICAgICAgICAgICAgIHRhcmdldEdkY0lkOiB2aXNJZCxcbiAgICAgICAgICAgICAgY291bnQ6IDAsXG4gICAgICAgICAgICAgIGludGVydmlld0lkc1NldDogbmV3IFNldDxzdHJpbmc+KCksXG4gICAgICAgICAgICAgIHVuY2F0ZWdvcml6ZWRNb21lbnRzOiBbXSxcbiAgICAgICAgICAgICAgaXNTZWxmTG9vcDogZmFsc2UsXG4gICAgICAgICAgICAgIGlzQmFja0VkZ2U6IGZhbHNlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGVkZ2UgPSBlZGdlc0RpY3RbZWRnZUlkXVxuICAgICAgICAgIGVkZ2UuY291bnQrK1xuICAgICAgICAgIGVkZ2UuaW50ZXJ2aWV3SWRzU2V0LmFkZChwaS5pbnRlcnZpZXcuaWQpXG4gICAgICAgICAgZm9yIChjb25zdCB1bSBvZiBwZW5kaW5nVW5jYXQpIHtcbiAgICAgICAgICAgIGVkZ2UudW5jYXRlZ29yaXplZE1vbWVudHMucHVzaCh1bSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsYXN0Q2F0ID0geyB2aXNJZCwgbW9tZW50OiBtIH1cbiAgICAgICAgcGVuZGluZ1VuY2F0ID0gW11cbiAgICAgIH0gZWxzZSBpZiAobGFzdENhdCAhPT0gbnVsbCkge1xuICAgICAgICBwZW5kaW5nVW5jYXQucHVzaChtKVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IG11dGFibGVOb2RlcyA9IE9iamVjdC52YWx1ZXMobm9kZXNEaWN0KS5zb3J0KChhLCBiKSA9PiB7XG4gICAgaWYgKGEubWluU3RlcEluSW50ICE9PSBiLm1pblN0ZXBJbkludCkgcmV0dXJuIGEubWluU3RlcEluSW50IC0gYi5taW5TdGVwSW5JbnRcbiAgICByZXR1cm4gKHByZU9yZGVySW5kZXhbYS5pZF0gPz8gOTk5KSAtIChwcmVPcmRlckluZGV4W2IuaWRdID8/IDk5OSlcbiAgfSlcblxuICBpZiAoIW11dGFibGVOb2Rlcy5sZW5ndGgpIHtcbiAgICByZXR1cm4geyB3aWR0aDogNzYwLCBoZWlnaHQ6IDI2MCwgbm9kZXM6IFtdLCBlZGdlczogW10gfVxuICB9XG5cbiAgLy8gT3V0Z29pbmcgdHJhbnNpdGlvbiB0b3RhbHMgZm9yIGNvbmRpdGlvbmFsIHByb2JhYmlsaXRpZXMgUCh0YXJnZXQgfCBzb3VyY2UpXG4gIGNvbnN0IG91dFRvdGFsczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9XG4gIGZvciAoY29uc3QgZSBvZiBPYmplY3QudmFsdWVzKGVkZ2VzRGljdCkpIHtcbiAgICBvdXRUb3RhbHNbZS5zb3VyY2VJZF0gPSAob3V0VG90YWxzW2Uuc291cmNlSWRdIHx8IDApICsgZS5jb3VudFxuICB9XG5cbiAgY29uc3Qgb3JkZXJJZHhNYXA6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fVxuICBtdXRhYmxlTm9kZXMuZm9yRWFjaCgobiwgaWR4KSA9PiB7XG4gICAgb3JkZXJJZHhNYXBbbi5pZF0gPSBpZHhcbiAgfSlcblxuICAvLyBBZGphY2VuY3kgZm9yIGN5Y2xlIGRldGVjdGlvbiAob25seSBtYXJrIGJhY2stZWRnZXMgdGhhdCBiZWxvbmcgdG8gYW4gYWN0dWFsIGN5Y2xlKVxuICBjb25zdCBhZGo6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHt9XG4gIGZvciAoY29uc3QgbiBvZiBtdXRhYmxlTm9kZXMpIGFkaltuLmlkXSA9IFtdXG4gIGZvciAoY29uc3QgZSBvZiBPYmplY3QudmFsdWVzKGVkZ2VzRGljdCkpIHtcbiAgICBpZiAoZS5zb3VyY2VJZCAhPT0gZS50YXJnZXRJZCkge1xuICAgICAgYWRqW2Uuc291cmNlSWRdPy5wdXNoKGUudGFyZ2V0SWQpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gY2FuUmVhY2ggKHN0YXJ0SWQ6IHN0cmluZywgZ29hbElkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KFtzdGFydElkXSlcbiAgICBjb25zdCBxdWV1ZTogc3RyaW5nW10gPSBbc3RhcnRJZF1cbiAgICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgY3VyID0gcXVldWUuc2hpZnQoKSFcbiAgICAgIGlmIChjdXIgPT09IGdvYWxJZCkgcmV0dXJuIHRydWVcbiAgICAgIGZvciAoY29uc3Qgbnh0IG9mIGFkaltjdXJdIHx8IFtdKSB7XG4gICAgICAgIGlmICghdmlzaXRlZC5oYXMobnh0KSkge1xuICAgICAgICAgIHZpc2l0ZWQuYWRkKG54dClcbiAgICAgICAgICBxdWV1ZS5wdXNoKG54dClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGNvbnN0IGZvcndhcmRFZGdlczogTXV0YWJsZUdyYXBoRWRnZVtdID0gW11cbiAgZm9yIChjb25zdCBlIG9mIE9iamVjdC52YWx1ZXMoZWRnZXNEaWN0KSkge1xuICAgIGUuaXNTZWxmTG9vcCA9IGUuc291cmNlSWQgPT09IGUudGFyZ2V0SWRcbiAgICBjb25zdCBpblRydWVDeWNsZSA9ICFlLmlzU2VsZkxvb3AgJiYgY2FuUmVhY2goZS50YXJnZXRJZCwgZS5zb3VyY2VJZClcbiAgICBlLmlzQmFja0VkZ2UgPSBpblRydWVDeWNsZSAmJiAob3JkZXJJZHhNYXBbZS5zb3VyY2VJZF0gPz8gMCkgPiAob3JkZXJJZHhNYXBbZS50YXJnZXRJZF0gPz8gMClcbiAgICBpZiAoIWUuaXNTZWxmTG9vcCAmJiAhZS5pc0JhY2tFZGdlKSB7XG4gICAgICBmb3J3YXJkRWRnZXMucHVzaChlKVxuICAgIH1cbiAgfVxuXG4gIC8vIExvbmdlc3QtcGF0aCB0b3BvbG9naWNhbCByYW5rIGZyb20gc291cmNlc1xuICBjb25zdCByYW5rczogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHt9XG4gIGZvciAoY29uc3QgbiBvZiBtdXRhYmxlTm9kZXMpIHJhbmtzW24uaWRdID0gMFxuICBmb3IgKGxldCBpdGVyID0gMDsgaXRlciA8IG11dGFibGVOb2Rlcy5sZW5ndGg7IGl0ZXIrKykge1xuICAgIGZvciAoY29uc3QgZSBvZiBmb3J3YXJkRWRnZXMpIHtcbiAgICAgIGNvbnN0IHNyY1JhbmsgPSByYW5rc1tlLnNvdXJjZUlkXSA/PyAwXG4gICAgICBjb25zdCB0Z3RSYW5rID0gcmFua3NbZS50YXJnZXRJZF0gPz8gMFxuICAgICAgaWYgKHRndFJhbmsgPCBzcmNSYW5rICsgMSkge1xuICAgICAgICByYW5rc1tlLnRhcmdldElkXSA9IHNyY1JhbmsgKyAxXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbWF4UmFuayA9IE1hdGgubWF4KDAsIC4uLk9iamVjdC52YWx1ZXMocmFua3MpKVxuICBjb25zdCBub2Rlc0J5UmFuazogUmVjb3JkPG51bWJlciwgTXV0YWJsZUdyYXBoTm9kZVtdPiA9IHt9XG4gIGZvciAobGV0IHIgPSAwOyByIDw9IG1heFJhbms7IHIrKykgbm9kZXNCeVJhbmtbcl0gPSBbXVxuICBmb3IgKGNvbnN0IG4gb2YgbXV0YWJsZU5vZGVzKSB7XG4gICAgbi5yYW5rID0gcmFua3Nbbi5pZF0gPz8gMFxuICAgIG5vZGVzQnlSYW5rW24ucmFua10hLnB1c2gobilcbiAgfVxuXG4gIC8vIFZlcnRpY2FsIG9yZGVyaW5nIHdpdGhpbiBlYWNoIHJhbmsgdmlhIHByZWRlY2Vzc29yIGJhcnljZW50ZXIgKyBHREMgcHJlLW9yZGVyIHRpZS1icmVha1xuICBmb3IgKGxldCByID0gMDsgciA8PSBtYXhSYW5rOyByKyspIHtcbiAgICBjb25zdCBjb2wgPSBub2Rlc0J5UmFua1tyXSFcbiAgICBjb2wuc29ydCgoYSwgYikgPT4ge1xuICAgICAgY29uc3QgcHJlZHNBID0gZm9yd2FyZEVkZ2VzXG4gICAgICAgIC5maWx0ZXIoKGUpID0+IGUudGFyZ2V0SWQgPT09IGEuaWQpXG4gICAgICAgIC5tYXAoKGUpID0+IG5vZGVzRGljdFtlLnNvdXJjZUlkXT8ub3JkZXJZID8/IHByZU9yZGVySW5kZXhbZS5zb3VyY2VJZF0gPz8gMClcbiAgICAgIGNvbnN0IHByZWRzQiA9IGZvcndhcmRFZGdlc1xuICAgICAgICAuZmlsdGVyKChlKSA9PiBlLnRhcmdldElkID09PSBiLmlkKVxuICAgICAgICAubWFwKChlKSA9PiBub2Rlc0RpY3RbZS5zb3VyY2VJZF0/Lm9yZGVyWSA/PyBwcmVPcmRlckluZGV4W2Uuc291cmNlSWRdID8/IDApXG4gICAgICBjb25zdCBiYXJ5QSA9IHByZWRzQS5sZW5ndGhcbiAgICAgICAgPyBwcmVkc0EucmVkdWNlKChzLCB2KSA9PiBzICsgdiwgMCkgLyBwcmVkc0EubGVuZ3RoXG4gICAgICAgIDogKHByZU9yZGVySW5kZXhbYS5pZF0gPz8gMClcbiAgICAgIGNvbnN0IGJhcnlCID0gcHJlZHNCLmxlbmd0aFxuICAgICAgICA/IHByZWRzQi5yZWR1Y2UoKHMsIHYpID0+IHMgKyB2LCAwKSAvIHByZWRzQi5sZW5ndGhcbiAgICAgICAgOiAocHJlT3JkZXJJbmRleFtiLmlkXSA/PyAwKVxuICAgICAgaWYgKE1hdGguYWJzKGJhcnlBIC0gYmFyeUIpID4gMC4wMSkgcmV0dXJuIGJhcnlBIC0gYmFyeUJcbiAgICAgIHJldHVybiAocHJlT3JkZXJJbmRleFthLmlkXSA/PyAwKSAtIChwcmVPcmRlckluZGV4W2IuaWRdID8/IDApXG4gICAgfSlcbiAgICBjb2wuZm9yRWFjaCgobiwgaWR4KSA9PiB7XG4gICAgICBuLm9yZGVyWSA9IGlkeFxuICAgIH0pXG4gIH1cblxuICBjb25zdCBub2RlVyA9IDE0OFxuICBjb25zdCBub2RlSCA9IDc4XG4gIGNvbnN0IHZHYXAgPSA1NFxuICBjb25zdCBtYXhDb2xMZW4gPSBNYXRoLm1heCgxLCAuLi5PYmplY3QudmFsdWVzKG5vZGVzQnlSYW5rKS5tYXAoKGMpID0+IGMubGVuZ3RoKSlcbiAgY29uc3Qgd2lkdGggPSBNYXRoLm1heCg3NjAsIE1hdGgubWluKDE0MDAsIDE4MCArIChtYXhSYW5rICsgMSkgKiAyMTUpKVxuICBjb25zdCBoYXNMb29wc09yQmFja0VkZ2VzID0gT2JqZWN0LnZhbHVlcyhlZGdlc0RpY3QpLnNvbWUoKGUpID0+IGUuaXNTZWxmTG9vcCB8fCBlLmlzQmFja0VkZ2UpXG4gIGNvbnN0IGNvbnRlbnRIID0gbWF4Q29sTGVuICogbm9kZUggKyBNYXRoLm1heCgwLCBtYXhDb2xMZW4gLSAxKSAqIHZHYXBcbiAgY29uc3QgaGVpZ2h0ID0gTWF0aC5tYXgoaGFzTG9vcHNPckJhY2tFZGdlcyA/IDM2MCA6IDMyNSwgY29udGVudEggKyAoaGFzTG9vcHNPckJhY2tFZGdlcyA/IDE2MCA6IDkwKSlcblxuICBjb25zdCBtYXJnaW5YID0gbWF4UmFuayA8PSAxID8gMTIwIDogMjRcbiAgY29uc3QgdXNhYmxlVyA9IHdpZHRoIC0gMiAqIG1hcmdpblggLSBub2RlV1xuICBjb25zdCBzdGVwWCA9IG1heFJhbmsgPiAwID8gdXNhYmxlVyAvIG1heFJhbmsgOiAwXG5cbiAgZm9yIChsZXQgciA9IDA7IHIgPD0gbWF4UmFuazsgcisrKSB7XG4gICAgY29uc3QgY29sTm9kZXMgPSBub2Rlc0J5UmFua1tyXSFcbiAgICBjb25zdCByeCA9IE1hdGgucm91bmQobWFyZ2luWCArIHIgKiBzdGVwWClcblxuICAgIGNvbnN0IGhhc1NraXBPdmVyVGhpc1JhbmsgPSBmb3J3YXJkRWRnZXMuc29tZShcbiAgICAgIChlKSA9PiAocmFua3NbZS5zb3VyY2VJZF0gPz8gMCkgPCByICYmIChyYW5rc1tlLnRhcmdldElkXSA/PyAwKSA+IHJcbiAgICApXG5cbiAgICBpZiAoY29sTm9kZXMubGVuZ3RoID09PSAxICYmIGhhc1NraXBPdmVyVGhpc1JhbmspIHtcbiAgICAgIGNvbnN0IHNpbmdsZSA9IGNvbE5vZGVzWzBdIVxuICAgICAgc2luZ2xlLnggPSByeFxuICAgICAgc2luZ2xlLnkgPSBNYXRoLnJvdW5kKGhlaWdodCAqIDAuNTYpXG4gICAgICBzaW5nbGUud2lkdGggPSBub2RlV1xuICAgICAgc2luZ2xlLmhlaWdodCA9IG5vZGVIXG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHRvdGFsSCA9IGNvbE5vZGVzLmxlbmd0aCAqIG5vZGVIICsgTWF0aC5tYXgoMCwgY29sTm9kZXMubGVuZ3RoIC0gMSkgKiB2R2FwXG4gICAgICBjb25zdCBzdGFydFkgPSBNYXRoLm1heChoYXNMb29wc09yQmFja0VkZ2VzID8gNzIgOiAzNiwgTWF0aC5yb3VuZCgoaGVpZ2h0IC0gdG90YWxIKSAvIDIpKVxuICAgICAgY29sTm9kZXMuZm9yRWFjaCgobiwgaWR4KSA9PiB7XG4gICAgICAgIG4ueCA9IHJ4XG4gICAgICAgIG4ueSA9IHN0YXJ0WSArIGlkeCAqIChub2RlSCArIHZHYXApXG4gICAgICAgIG4ud2lkdGggPSBub2RlV1xuICAgICAgICBuLmhlaWdodCA9IG5vZGVIXG4gICAgICB9KVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGVkZ2VzOiBUcmFuc2l0aW9uR3JhcGhFZGdlW10gPSBPYmplY3QudmFsdWVzKGVkZ2VzRGljdCkubWFwKChlKSA9PiB7XG4gICAgY29uc3Qgc3JjID0gbm9kZXNEaWN0W2Uuc291cmNlSWRdIVxuICAgIGNvbnN0IHRndCA9IG5vZGVzRGljdFtlLnRhcmdldElkXSFcbiAgICBjb25zdCBzcmNPdXQgPSBvdXRUb3RhbHNbZS5zb3VyY2VJZF0gfHwgMVxuICAgIGNvbnN0IHByb2JhYmlsaXR5UGN0ID0gTWF0aC5yb3VuZCgoZS5jb3VudCAvIHNyY091dCkgKiAxMDApXG4gICAgY29uc3QgcHJvYkxhYmVsID0gYCR7cHJvYmFiaWxpdHlQY3R9JSAoJHtlLmNvdW50fS8ke3NyY091dH0pYFxuICAgIGNvbnN0IHVuY2F0Q291bnQgPSBlLnVuY2F0ZWdvcml6ZWRNb21lbnRzLmxlbmd0aFxuXG4gICAgbGV0IHBhdGggPSAnJ1xuICAgIGxldCBsYWJlbFggPSAwXG4gICAgbGV0IGxhYmVsWSA9IDBcblxuICAgIGlmIChlLmlzU2VsZkxvb3ApIHtcbiAgICAgIGNvbnN0IHN4ID0gc3JjLnggKyBzcmMud2lkdGggKiAwLjMyXG4gICAgICBjb25zdCBzeSA9IHNyYy55XG4gICAgICBjb25zdCBleCA9IHNyYy54ICsgc3JjLndpZHRoICogMC42OFxuICAgICAgY29uc3QgZXkgPSBzcmMueVxuICAgICAgY29uc3QgbG9vcFRvcCA9IHNyYy55IC0gNzJcbiAgICAgIHBhdGggPSBgTSAke3N4fSAke3N5fSBDICR7c3ggLSAyNn0gJHtsb29wVG9wfSwgJHtleCArIDI2fSAke2xvb3BUb3B9LCAke2V4fSAke2V5fWBcbiAgICAgIGxhYmVsWCA9IE1hdGgucm91bmQoc3JjLnggKyBzcmMud2lkdGggKiAwLjUpXG4gICAgICBsYWJlbFkgPSBNYXRoLnJvdW5kKHNyYy55IC0gNTIpXG4gICAgfSBlbHNlIGlmIChlLmlzQmFja0VkZ2UpIHtcbiAgICAgIGNvbnN0IHgxID0gc3JjLnggKyBzcmMud2lkdGggKiAwLjM1XG4gICAgICBjb25zdCB5MSA9IHNyYy55ICsgc3JjLmhlaWdodFxuICAgICAgY29uc3QgeDIgPSB0Z3QueCArIHRndC53aWR0aCAqIDAuNjVcbiAgICAgIGNvbnN0IHkyID0gdGd0LnkgKyB0Z3QuaGVpZ2h0XG4gICAgICBjb25zdCBhcmNoWSA9IE1hdGgubWF4KHkxLCB5MikgKyA4MlxuICAgICAgcGF0aCA9IGBNICR7eDF9ICR7eTF9IEMgJHt4MSAtIDIwfSAke2FyY2hZfSwgJHt4MiArIDIwfSAke2FyY2hZfSwgJHt4Mn0gJHt5Mn1gXG4gICAgICBsYWJlbFggPSBNYXRoLnJvdW5kKCh4MSArIHgyKSAvIDIpXG4gICAgICBsYWJlbFkgPSBNYXRoLnJvdW5kKDAuMjUgKiB5MSArIDAuNzUgKiBhcmNoWSlcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgeDEgPSBzcmMueCArIHNyYy53aWR0aFxuICAgICAgY29uc3QgeTEgPSBzcmMueSArIHNyYy5oZWlnaHQgLyAyXG4gICAgICBjb25zdCB4MiA9IHRndC54XG4gICAgICBjb25zdCB5MiA9IHRndC55ICsgdGd0LmhlaWdodCAvIDJcbiAgICAgIGNvbnN0IGR4ID0gTWF0aC5tYXgoNDQsICh4MiAtIHgxKSAqIDAuNDUpXG5cbiAgICAgIGxldCBjeTEgPSB5MVxuICAgICAgbGV0IGN5MiA9IHkyXG4gICAgICBpZiAodGd0LnJhbmsgLSBzcmMucmFuayA+IDEpIHtcbiAgICAgICAgY3kxID0gMzhcbiAgICAgICAgY3kyID0gMzhcbiAgICAgIH0gZWxzZSBpZiAobWF4UmFuayA9PT0gMSkge1xuICAgICAgICBjeTEgPSB5MSAtIDI2XG4gICAgICAgIGN5MiA9IHkyIC0gMjZcbiAgICAgIH1cblxuICAgICAgcGF0aCA9IGBNICR7eDF9ICR7eTF9IEMgJHt4MSArIGR4fSAke2N5MX0sICR7eDIgLSBkeH0gJHtjeTJ9LCAke3gyfSAke3kyfWBcbiAgICAgIGxhYmVsWCA9IE1hdGgucm91bmQoMC4xMjUgKiB4MSArIDAuMzc1ICogKHgxICsgZHgpICsgMC4zNzUgKiAoeDIgLSBkeCkgKyAwLjEyNSAqIHgyKVxuICAgICAgbGFiZWxZID0gTWF0aC5yb3VuZCgwLjEyNSAqIHkxICsgMC4zNzUgKiBjeTEgKyAwLjM3NSAqIGN5MiArIDAuMTI1ICogeTIpXG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiBlLmlkLFxuICAgICAgc291cmNlSWQ6IGUuc291cmNlSWQsXG4gICAgICB0YXJnZXRJZDogZS50YXJnZXRJZCxcbiAgICAgIHNvdXJjZUdkY0lkOiBlLnNvdXJjZUdkY0lkLFxuICAgICAgdGFyZ2V0R2RjSWQ6IGUudGFyZ2V0R2RjSWQsXG4gICAgICBzb3VyY2VOYW1lOiBzcmMubmFtZSxcbiAgICAgIHRhcmdldE5hbWU6IHRndC5uYW1lLFxuICAgICAgY291bnQ6IGUuY291bnQsXG4gICAgICBwcm9iYWJpbGl0eVBjdCxcbiAgICAgIHByb2JMYWJlbCxcbiAgICAgIGludGVydmlld0lkczogQXJyYXkuZnJvbShlLmludGVydmlld0lkc1NldCksXG4gICAgICB1bmNhdGVnb3JpemVkTW9tZW50czogZS51bmNhdGVnb3JpemVkTW9tZW50cyxcbiAgICAgIHVuY2F0Q291bnQsXG4gICAgICBpc1NlbGZMb29wOiBlLmlzU2VsZkxvb3AsXG4gICAgICBpc0JhY2tFZGdlOiBlLmlzQmFja0VkZ2UsXG4gICAgICBwYXRoLFxuICAgICAgbGFiZWxYLFxuICAgICAgbGFiZWxZXG4gICAgfVxuICB9KVxuXG4gIGNvbnN0IG5vZGVzOiBUcmFuc2l0aW9uR3JhcGhOb2RlW10gPSBtdXRhYmxlTm9kZXMubWFwKChuKSA9PiAoe1xuICAgIGlkOiBuLmlkLFxuICAgIGdkY0lkOiBuLmdkY0lkLFxuICAgIG5hbWU6IG4ubmFtZSxcbiAgICBwYXJlbnRMYWJlbDogbi5wYXJlbnRMYWJlbCxcbiAgICBkZXB0aDogbi5kZXB0aCxcbiAgICBjYW5FeHBhbmQ6IG4uY2FuRXhwYW5kLFxuICAgIGNoaWxkQ2F0ZWdvcmllc0NvdW50OiBuLmNoaWxkQ2F0ZWdvcmllc0NvdW50LFxuICAgIGNhbkNvbGxhcHNlVG9JZDogbi5jYW5Db2xsYXBzZVRvSWQsXG4gICAgY29sbGFwc2VUYXJnZXROYW1lOiBuLmNvbGxhcHNlVGFyZ2V0TmFtZSxcbiAgICBjb3VudDogbi5jb3VudCxcbiAgICBtaW5TdGVwSW5JbnQ6IG4ubWluU3RlcEluSW50LFxuICAgIGZpcnN0T3JkZXI6IG4uZmlyc3RPcmRlcixcbiAgICBpbnRlcnZpZXdJZHM6IEFycmF5LmZyb20obi5pbnRlcnZpZXdJZHNTZXQpLFxuICAgIHNob3J0SW50ZXJ2aWV3czogQXJyYXkuZnJvbShuLnNob3J0SW50ZXJ2aWV3c1NldCkuam9pbignLCAnKSxcbiAgICBiZzogbi5iZyxcbiAgICBoZWFkZXJCZzogbi5oZWFkZXJCZyxcbiAgICBib3JkZXI6IG4uYm9yZGVyLFxuICAgIHJhbms6IG4ucmFuayxcbiAgICBvcmRlclk6IG4ub3JkZXJZLFxuICAgIHg6IG4ueCxcbiAgICB5OiBuLnksXG4gICAgd2lkdGg6IG4ud2lkdGgsXG4gICAgaGVpZ2h0OiBuLmhlaWdodFxuICB9KSlcblxuICByZXR1cm4geyB3aWR0aCwgaGVpZ2h0LCBub2RlcywgZWRnZXMgfVxufVxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUmlnaHQtaGFuZCBpbnNwZWN0aW9uIHBhbmVsIGRpc3BsYXllZCBleGNsdXNpdmVseSBpbiB0aGUgVHJhbnNpdGlvbiBHcmFwaCB2aWV3LlxuICAgIFNob3dzIHRoZSBjdXJyZW50bHkgaG92ZXJlZC9waW5uZWQgR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3J5LCBpdHMgZnVsbCBwYXRoLFxuICAgIGFuZCBhbGwgbWF0Y2hpbmcgc3BlY2lmaWMgbW9tZW50cyB3aXRoIHRoZWlyIGRlc2NyaXB0ZW1zIGFuZCBzeW5jaHJvbmljIGNhdGVnb3JpZXMuXG4gIC0tPlxuICA8YXNpZGUgdi1pZj1cImdkY05vZGVcIiBjbGFzcz1cImluc3BlY3Rpb24tcGFuZWwgY29sdW1uIG5vLXdyYXBcIj5cbiAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdGlvbi1oZWFkZXIgcS1wYS1zbVwiPlxuICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHEtbWIteHNcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnNwZWN0aW9uLWtpY2tlclwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5pbnNwZWN0aW9uVGl0bGUnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgOm91dGxpbmU9XCIhcGlubmVkXCJcbiAgICAgICAgICA6dW5lbGV2YXRlZD1cInBpbm5lZFwiXG4gICAgICAgICAgOmNvbG9yPVwicGlubmVkID8gJ3ByaW1hcnknIDogJ2dyZXktOCdcIlxuICAgICAgICAgIGljb249XCJtZGktcGluXCJcbiAgICAgICAgICA6bGFiZWw9XCJwaW5uZWQgPyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMucGlubmVkJykgOiB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMuaG92ZXJBY3RpdmUnKVwiXG4gICAgICAgICAgQGNsaWNrPVwiZW1pdCgndG9nZ2xlUGluJylcIlxuICAgICAgICA+XG4gICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMucGluVG9vbHRpcCcpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgIDwvcS1idG4+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdlxuICAgICAgICBjbGFzcz1cImdkYy1zdW1tYXJ5LWNhcmQgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwIHEtZ3V0dGVyLXhzXCJcbiAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdkY01ldGEuYmcgfVwiXG4gICAgICA+XG4gICAgICAgIDxzcGFuXG4gICAgICAgICAgY2xhc3M9XCJnZGMtZC1iYWRnZVwiXG4gICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdkY01ldGEuYmFkZ2VCZyB9XCJcbiAgICAgICAgPlxuICAgICAgICAgIERcbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29sIGVsbGlwc2lzXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGQgdGV4dC1ib2R5MiB0ZXh0LWdyZXktMTAgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIHt7IGdkY05vZGUubmFtZSB9fVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTggZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5wYXRoTGFiZWwnKSB9fSB7eyBnZGNOb2RlLmZ1bGxOYW1lIH19XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIHEtbXQteHMgdGV4dC1jYXB0aW9uIHRleHQtZ3JleS05XCI+XG4gICAgICAgIDxzcGFuPlxuICAgICAgICAgIDxzdHJvbmc+e3sgbW9tZW50cy5sZW5ndGggfX08L3N0cm9uZz5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm1vbWVudHNDb3VudCcsIHsgY291bnQ6IG1vbWVudHMubGVuZ3RoIH0pLnJlcGxhY2UoYCR7bW9tZW50cy5sZW5ndGh9IGAsICcnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxzcGFuPuKAojwvc3Bhbj5cbiAgICAgICAgPHNwYW4+XG4gICAgICAgICAgPHN0cm9uZz57eyB0b3RhbERlc2NyaXB0ZW1zIH19PC9zdHJvbmc+XG4gICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi5kZXNjcmlwdGVtc0NvdW50JywgeyBjb3VudDogdG90YWxEZXNjcmlwdGVtcyB9KS5yZXBsYWNlKGAke3RvdGFsRGVzY3JpcHRlbXN9IGAsICcnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0aW9uLWJvZHkgY29sIHEtcGEtc21cIj5cbiAgICAgIDxkaXZcbiAgICAgICAgdi1pZj1cIiFtb21lbnRzLmxlbmd0aFwiXG4gICAgICAgIGNsYXNzPVwidGV4dC1jZW50ZXIgdGV4dC1ncmV5LTYgdGV4dC1pdGFsaWMgcS1wYS1tZFwiXG4gICAgICA+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5ub01hdGNoaW5nTW9tZW50cycpIH19XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdlxuICAgICAgICB2LWZvcj1cIm0gaW4gbW9tZW50c1wiXG4gICAgICAgIDprZXk9XCJtLmlkXCJcbiAgICAgICAgY2xhc3M9XCJpbnNwZWN0ZWQtbW9tZW50LWNhcmQgcS1tYi1zbVwiXG4gICAgICA+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICBjbGFzcz1cImluc3BlY3RlZC1tb21lbnQtdG9wIHJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIG5vLXdyYXBcIlxuICAgICAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBtLmNvbG9yIHx8IChtLmlzVHJhbnNpdGlvbmFsID8gJyNiYmInIDogJyNmNGY2ZjgnKSB9XCJcbiAgICAgICAgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgcS1ndXR0ZXIteHMgZWxsaXBzaXNcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZC1vdXRsaW5lLWljb25cIj5EPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXdlaWdodC1ib2xkIGVsbGlwc2lzXCI+e3sgbS5uYW1lIH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxyb3V0ZXItbGlua1xuICAgICAgICAgICAgY2xhc3M9XCJpbnRlcnZpZXctcGlsbC1saW5rXCJcbiAgICAgICAgICAgIDp0bz1cInsgbmFtZTogJ3Byb2plY3QnLCBwYXJhbXM6IHsgcHJvamVjdElkIH0sIHF1ZXJ5OiB7IHRhYjogbS5pbnRlcnZpZXdOYW1lIH0gfVwiXG4gICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm9wZW5JbnRlcnZpZXcnKVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgbS5pbnRlcnZpZXdOYW1lIH19PHNwYW4gdi1pZj1cIm0ucGFydGljaXBhbnROYW1lXCI+ICh7eyBtLnBhcnRpY2lwYW50TmFtZSB9fSk8L3NwYW4+XG4gICAgICAgICAgPC9yb3V0ZXItbGluaz5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3RlZC1tb21lbnQtY29udGVudCBxLXBhLXhzXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHRleHQtY2FwdGlvbiB0ZXh0LWdyZXktOCBxLW1iLXhzXCI+XG4gICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLmNhdGVnb3J5TGFiZWwnKSB9fVxuICAgICAgICAgICAgICA8c3Ryb25nPnt7IG0uZ2RjID8gbS5nZGMubmFtZSA6IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5pbmhlcml0ZWRPclVuYXNzaWduZWQnKSB9fTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHEtYmFkZ2VcbiAgICAgICAgICAgICAgdi1pZj1cIm0uaXNUcmFuc2l0aW9uYWxcIlxuICAgICAgICAgICAgICBjb2xvcj1cImdyZXktNFwiXG4gICAgICAgICAgICAgIHRleHQtY29sb3I9XCJncmV5LTEwXCJcbiAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi50cmFuc2l0aW9uYWxNb21lbnQnKVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBEZXNjcmlwdGVtcyAtLT5cbiAgICAgICAgICA8ZGl2IHYtaWY9XCJtLmRlc2NyaXB0ZW1zLmxlbmd0aFwiIGNsYXNzPVwicS1tYi14c1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbWluaS10aXRsZVwiPlxuICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktZm9ybWF0LXF1b3RlLW9wZW5cIiBzaXplPVwiMTJweFwiIC8+XG4gICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy52ZXJiYXRpbXNUaXRsZScpIH19XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgdi1mb3I9XCJkIGluIG0uZGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgICA6a2V5PVwiZC5pZFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwidmVyYmF0aW0tYm94XCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ2ZXJiYXRpbS10ZXh0XCI+4oCce3sgZC50ZXh0IH194oCdPC9zcGFuPlxuICAgICAgICAgICAgICA8c21hbGwgY2xhc3M9XCJ2ZXJiYXRpbS1tZXRhXCI+XG4gICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLmNoYXJzUmFuZ2UnLCB7IHN0YXJ0OiBkLnN0YXJ0SW5kZXgsIGVuZDogZC5lbmRJbmRleCB9KSB9fVxuICAgICAgICAgICAgICAgIOKAoiB7eyBtLmludGVydmlld05hbWUgfX1cbiAgICAgICAgICAgICAgPC9zbWFsbD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBTeW5jaHJvbmljIENhdGVnb3JpZXMgLS0+XG4gICAgICAgICAgPGRpdiB2LWlmPVwibS5zeW5jaHJvbmljQ2F0ZWdvcmllc0ZsYXQubGVuZ3RoXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1taW5pLXRpdGxlXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicy1maWxsZWQtaWNvblwiPlM8L3NwYW4+XG4gICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5zeW5jaHJvbmljVGl0bGUnLCB7IGNvdW50OiBtLnN5bmNocm9uaWNDYXRlZ29yaWVzRmxhdC5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbHVtbiBxLWd1dHRlci14c1wiPlxuICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgdi1mb3I9XCJzYyBpbiBtLnN5bmNocm9uaWNDYXRlZ29yaWVzRmxhdFwiXG4gICAgICAgICAgICAgICAgOmtleT1cInNjLmlkXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInN5bmNocm9uaWMtY2hpcFwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInMtZmlsbGVkLWljb25cIj5TPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzdHJvbmc+e3sgc2MucGF0aC5qb2luKCcg4oC6ICcpIH19PC9zdHJvbmc+XG4gICAgICAgICAgICAgICAgPHNwYW4gdi1pZj1cInNjLmRlc2NyaXB0ZW1zLmxlbmd0aFwiIGNsYXNzPVwic3luYy12ZXJiYXRpbVwiPlxuICAgICAgICAgICAgICAgICAgKOKAnHt7IHNjLmRlc2NyaXB0ZW1zLm1hcCgoZCkgPT4gZC50ZXh0KS5qb2luKCfigJ0sIOKAnCcpIH194oCdKVxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9hc2lkZT5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHR5cGUgeyBHZGNOb2RlLCBHZGNWaXN1YWxNZXRhLCBQYXJzZWRNb21lbnQgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90eXBlcydcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdUcmFuc2l0aW9uSW5zcGVjdGlvblBhbmVsJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBY3RpdmUgzrxQTVQgcHJvamVjdCBpZGVudGlmaWVyIChmb3IgZGVlcC1saW5raW5nIHRvIHRoZSBpbnRlcnZpZXcgZWRpdG9yKS4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbiAgLyoqIEluc3BlY3RlZCBHZW5lcmljIERpYWNocm9uaWMgQ2F0ZWdvcnkgbm9kZS4gKi9cbiAgZ2RjTm9kZTogR2RjTm9kZSB8IG51bGxcbiAgLyoqIFZpc3VhbCBwYWxldHRlIGZvciB0aGUgaW5zcGVjdGVkIEdEQy4gKi9cbiAgZ2RjTWV0YTogR2RjVmlzdWFsTWV0YVxuICAvKiogTWF0Y2hpbmcgc3BlY2lmaWMgbW9tZW50cyB1bmRlciB0aGlzIEdEQyAoaW5jbHVkaW5nIGRlc2NlbmRhbnRzKS4gKi9cbiAgbW9tZW50czogUGFyc2VkTW9tZW50W11cbiAgLyoqIFdoZXRoZXIgdGhlIHNlbGVjdGlvbiBpcyBwaW5uZWQgYWdhaW5zdCBob3ZlciB1cGRhdGVzLiAqL1xuICBwaW5uZWQ6IGJvb2xlYW5cbn0+KClcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd0b2dnbGVQaW4nKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3QgdG90YWxEZXNjcmlwdGVtcyA9IGNvbXB1dGVkKCgpID0+XG4gIHByb3BzLm1vbWVudHMucmVkdWNlKChzdW0sIG0pID0+IHN1bSArIG0uZGVzY3JpcHRlbXMubGVuZ3RoLCAwKVxuKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uaW5zcGVjdGlvbi1wYW5lbCB7XG4gIHdpZHRoOiAzNDBweDtcbiAgbWluLXdpZHRoOiAzMDBweDtcbiAgbWF4LXdpZHRoOiAzNjBweDtcbiAgaGVpZ2h0OiAxMDAlO1xuICBib3JkZXItbGVmdDogMXB4IHNvbGlkICNkNmRiZTA7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uaW5zcGVjdGlvbi1oZWFkZXIge1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbn1cblxuLmluc3BlY3Rpb24ta2lja2VyIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gIGxldHRlci1zcGFjaW5nOiAwLjA0ZW07XG4gIGNvbG9yOiAjNDc1NTY5O1xufVxuXG4uZ2RjLXN1bW1hcnktY2FyZCB7XG4gIHBhZGRpbmc6IDZweCA4cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAwLCAwLCAwLjE4KTtcbn1cblxuLmdkYy1kLWJhZGdlIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogMThweDtcbiAgaGVpZ2h0OiAxOHB4O1xuICBib3JkZXItcmFkaXVzOiAycHg7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICNmZmY7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uaW5zcGVjdGlvbi1ib2R5IHtcbiAgb3ZlcmZsb3cteTogYXV0bztcbn1cblxuLmluc3BlY3RlZC1tb21lbnQtY2FyZCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbn1cblxuLmluc3BlY3RlZC1tb21lbnQtdG9wIHtcbiAgcGFkZGluZzogNHB4IDdweDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgwLCAwLCAwLCAwLjEyKTtcbn1cblxuLmQtb3V0bGluZS1pY29uIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogMTNweDtcbiAgaGVpZ2h0OiAxM3B4O1xuICBmb250LXNpemU6IDlweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgYm9yZGVyOiAxLjVweCBzb2xpZCAjMjIyO1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucy1maWxsZWQtaWNvbiB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IDExcHg7XG4gIGhlaWdodDogMTFweDtcbiAgZm9udC1zaXplOiA4cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGJhY2tncm91bmQ6ICM2NjY7XG4gIGNvbG9yOiAjZmZmO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uaW50ZXJ2aWV3LXBpbGwtbGluayB7XG4gIGZvbnQtc2l6ZTogMTAuNXB4O1xuICBmb250LXdlaWdodDogNjAwO1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuODgpO1xuICBwYWRkaW5nOiAxcHggNnB4O1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDAsIDAsIDAuMik7XG4gIGNvbG9yOiAjMGQ0N2ExO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi5pbnRlcnZpZXctcGlsbC1saW5rOmhvdmVyIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG59XG5cbi5zZWN0aW9uLW1pbmktdGl0bGUge1xuICBmb250LXdlaWdodDogNzAwO1xuICBmb250LXNpemU6IDExcHg7XG4gIGNvbG9yOiAjMzMzO1xuICBtYXJnaW4tYm90dG9tOiAzcHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogNHB4O1xufVxuXG4udmVyYmF0aW0tYm94IHtcbiAgbWFyZ2luLWJvdHRvbTogNHB4O1xuICBsaW5lLWhlaWdodDogMS4zNTtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgcGFkZGluZzogNHB4IDZweDtcbiAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjMjFiYTQ1O1xuICBib3JkZXItcmFkaXVzOiAycHg7XG4gIGZvbnQtc2l6ZTogMTEuNXB4O1xufVxuXG4udmVyYmF0aW0tdGV4dCB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTIzLCAyMDcsIDEyMywgMC4yMik7XG4gIHBhZGRpbmc6IDAgMnB4O1xufVxuXG4udmVyYmF0aW0tbWV0YSB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBjb2xvcjogIzY0NzQ4YjtcbiAgZm9udC1zaXplOiAxMHB4O1xuICBtYXJnaW4tdG9wOiAycHg7XG59XG5cbi5zeW5jaHJvbmljLWNoaXAge1xuICBmb250LXNpemU6IDExcHg7XG4gIGJhY2tncm91bmQ6ICNmMWY1Zjk7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbiAgcGFkZGluZzogMnB4IDVweDtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDRweDtcbn1cblxuLnN5bmMtdmVyYmF0aW0ge1xuICBjb2xvcjogIzFiNWUyMDtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFZpZXcgMiDigJQgVHJhbnNpdGlvbiBHcmFwaDpcbiAgICAtIEZyZWUgbGVmdC10by1yaWdodCB0b3BvbG9naWNhbCBEQUcgb2YgR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3J5IHBhdHRlcm5zXG4gICAgICBvYnNlcnZlZCBhY3Jvc3Mgc3BlY2lmaWMgbW9tZW50cyBpbiBhY3RpdmUgaW50ZXJ2aWV3c1xuICAgIC0gRHluYW1pYyBoaWVyYXJjaHkgZGVwdGggYnV0dG9ucyArIGluZGl2aWR1YWwgcGVyLW5vZGUgKCsgLyDiiJIpIGV4cGFuZC9jb2xsYXBzZVxuICAgIC0gT3V0Z29pbmcgY29uZGl0aW9uYWwgcHJvYmFiaWxpdGllcyBQKHRhcmdldCB8IHNvdXJjZSkgJiBpbnRlcm1lZGlhdGVcbiAgICAgIHVuYXNzaWduZWQgbW9tZW50IGJhZGdlcyB3aXRoIGZsb2F0aW5nIHRvb2x0aXBcbiAgICAtIEludGVydmlldyB0cmFqZWN0b3J5IGhpZ2hsaWdodGluZyBiYXIgJiByaWdodC1oYW5kIGluc3BlY3Rpb24gcGFuZWxcbiAgLS0+XG4gIDxkaXYgY2xhc3M9XCJ0cmFuc2l0aW9uLWdyYXBoLXJvb3QgY29sdW1uIGZpdCBuby13cmFwXCI+XG4gICAgPCEtLSBUb3AgQmFyOiBUaXRsZSArIEludGVydmlldyBGaWx0ZXJzIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlci1iYXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1weC1tZCBxLXB5LXhzIGJnLXdoaXRlXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci1zbVwiPlxuICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktdHJhbnNpdC1jb25uZWN0aW9uLXZhcmlhbnRcIiBjb2xvcj1cInByaW1hcnlcIiBzaXplPVwic21cIiAvPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtc3VidGl0bGUxIHRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMudGl0bGUnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxJbnRlcnZpZXdGaWx0ZXJCYXJcbiAgICAgICAgOmludGVydmlld3M9XCJpbnRlcnZpZXdTdW1tYXJpZXNcIlxuICAgICAgICA6YWN0aXZlLWlkcz1cImFjdGl2ZUludGVydmlld0lkc1wiXG4gICAgICAgIEB0b2dnbGU9XCJ0b2dnbGVJbnRlcnZpZXdGaWx0ZXJcIlxuICAgICAgICBAcmVzZXQ9XCJyZXNldEludGVydmlld0ZpbHRlcnNcIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gQ29udGV4dHVhbCBUb29sYmFyIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJ2aWV3LXRvb2xiYXIgcm93IGl0ZW1zLWNlbnRlciBxLXB4LW1kIHEtcHkteHMgcS1ndXR0ZXItc21cIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1maWxlLXRyZWVcIiBzaXplPVwieHNcIiBjb2xvcj1cImdyZXktOFwiIC8+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMuaGllcmFyY2h5RGVwdGgnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIHYtZm9yPVwibHZsIGluIGRlcHRoTGV2ZWxzXCJcbiAgICAgICAgICA6a2V5PVwibHZsXCJcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgIDp1bmVsZXZhdGVkPVwiY3VycmVudERlcHRoTGV2ZWwgPT09IGx2bFwiXG4gICAgICAgICAgOm91dGxpbmU9XCJjdXJyZW50RGVwdGhMZXZlbCAhPT0gbHZsXCJcbiAgICAgICAgICA6Y29sb3I9XCJjdXJyZW50RGVwdGhMZXZlbCA9PT0gbHZsID8gJ3ByaW1hcnknIDogJ2dyZXktOCdcIlxuICAgICAgICAgIDpsYWJlbD1cImZvcm1hdExldmVsTGFiZWwobHZsKVwiXG4gICAgICAgICAgQGNsaWNrPVwic2V0R3JhcGhEZXB0aExldmVsKGx2bClcIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxxLWJ0blxuICAgICAgICBkZW5zZVxuICAgICAgICBvdXRsaW5lXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgY29sb3I9XCJncmV5LThcIlxuICAgICAgICBpY29uPVwibWRpLWRvd25sb2FkXCJcbiAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLmNvbW1vbi5leHBvcnRTdmcnKVwiXG4gICAgICAgIDpkaXNhYmxlPVwiIWdyYXBoRGF0YS5ub2Rlcy5sZW5ndGhcIlxuICAgICAgICBAY2xpY2s9XCJleHBvcnRHcmFwaFN2Z1wiXG4gICAgICAvPlxuXG4gICAgICA8cS1zcGFjZSAvPlxuXG4gICAgICA8c3BhbiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktNyBndC1zbVwiPlxuICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktaW5mb3JtYXRpb24tb3V0bGluZVwiIHNpemU9XCJ4c1wiIC8+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5leHBhbmRIaW50JykgfX1cbiAgICAgIDwvc3Bhbj5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gTWFpbiBCb2R5ICsgUmlnaHQgSW5zcGVjdGlvbiBQYW5lbCAtLT5cbiAgICA8ZGl2IGNsYXNzPVwiY29sIHJvdyBuby13cmFwIG92ZXJmbG93LWhpZGRlblwiPlxuICAgICAgPGRpdiBjbGFzcz1cImNvbCBncmFwaC1jYW52YXMtYXJlYSBxLXBhLW1kXCI+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICB2LWlmPVwiIWdyYXBoRGF0YS5ub2Rlcy5sZW5ndGhcIlxuICAgICAgICAgIGNsYXNzPVwiZmxleCBmbGV4LWNlbnRlciB0ZXh0LWdyZXktNiBxLXBhLXhsXCJcbiAgICAgICAgPlxuICAgICAgICAgIHt7IGdkY1Jvb3RzLmxlbmd0aCA/IHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ubm9EYXRhJykgOiB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLm5vR2RjRGVmaW5lZCcpIH19XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgdi1lbHNlIGNsYXNzPVwiZ3JhcGgtY2FyZCBxLXBhLW1kXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInEtbWItc21cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMiB0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy50aXRsZScpIH19XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTdcIj5cbiAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLnN1YnRpdGxlJykgfX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBJbnRlcnZpZXcgVHJhamVjdG9yeSBIaWdobGlnaHQgQmFyIC0tPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJncmFwaC1pbnRlcnZpZXctaGlnaGxpZ2h0LWJhciByb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIHEtbWItc21cIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LWJvbGQgdGV4dC1ibHVlLWdyZXktOVwiPlxuICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktcm91dGVzXCIgY29sb3I9XCJwcmltYXJ5XCIgc2l6ZT1cInhzXCIgLz5cbiAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLmhpZ2hsaWdodEludGVydmlldycpIH19XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8cS1jaGlwXG4gICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICA6b3V0bGluZT1cImhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLmxlbmd0aCA+IDBcIlxuICAgICAgICAgICAgICA6Y29sb3I9XCJoaWdobGlnaHRlZEludGVydmlld0lkcy5sZW5ndGggPT09IDAgPyAncHJpbWFyeScgOiAnZ3JleS03J1wiXG4gICAgICAgICAgICAgIDp0ZXh0LWNvbG9yPVwiaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMubGVuZ3RoID09PSAwID8gJ3doaXRlJyA6ICdncmV5LTknXCJcbiAgICAgICAgICAgICAgQGNsaWNrPVwiaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMgPSBbXVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5oaWdobGlnaHRBbGwnKSB9fVxuICAgICAgICAgICAgPC9xLWNoaXA+XG4gICAgICAgICAgICA8cS1jaGlwXG4gICAgICAgICAgICAgIHYtZm9yPVwiaW50diBpbiBhY3RpdmVJbnRlcnZpZXdTdW1tYXJpZXNcIlxuICAgICAgICAgICAgICA6a2V5PVwiYGhsLSR7aW50di5pZH1gXCJcbiAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgIGljb249XCJtZGktY29tbWVudC10ZXh0LW91dGxpbmVcIlxuICAgICAgICAgICAgICA6b3V0bGluZT1cIiFoaWdobGlnaHRlZEludGVydmlld0lkcy5pbmNsdWRlcyhpbnR2LmlkKVwiXG4gICAgICAgICAgICAgIDpjb2xvcj1cImhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLmluY2x1ZGVzKGludHYuaWQpID8gJ3ByaW1hcnknIDogJ2dyZXktNydcIlxuICAgICAgICAgICAgICA6dGV4dC1jb2xvcj1cImhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLmluY2x1ZGVzKGludHYuaWQpID8gJ3doaXRlJyA6ICdncmV5LTknXCJcbiAgICAgICAgICAgICAgQGNsaWNrPVwidG9nZ2xlSW50ZXJ2aWV3SGlnaGxpZ2h0KGludHYuaWQpXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgaW50di5uYW1lIH19XG4gICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJpbnR2LnBhcnRpY2lwYW50TmFtZVwiIGNsYXNzPVwicS1tbC14cyB0ZXh0LXdlaWdodC1yZWd1bGFyXCI+XG4gICAgICAgICAgICAgICAgKHt7IGludHYucGFydGljaXBhbnROYW1lIH19KVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8L3EtY2hpcD5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDwhLS0gRnJlZSBUb3BvbG9naWNhbCBTVkcgR3JhcGggLS0+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN2Zy13cmFwcGVyXCI+XG4gICAgICAgICAgICA8c3ZnXG4gICAgICAgICAgICAgIHJlZj1cInN2Z1JlZlwiXG4gICAgICAgICAgICAgIDp2aWV3Qm94PVwiYDAgMCAke2dyYXBoRGF0YS53aWR0aH0gJHtncmFwaERhdGEuaGVpZ2h0fWBcIlxuICAgICAgICAgICAgICA6d2lkdGg9XCJncmFwaERhdGEud2lkdGhcIlxuICAgICAgICAgICAgICA6aGVpZ2h0PVwiZ3JhcGhEYXRhLmhlaWdodFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwidHJhbnNpdGlvbi1zdmdcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8ZGVmcz5cbiAgICAgICAgICAgICAgICA8bWFya2VyXG4gICAgICAgICAgICAgICAgICBpZD1cInVwbXQtYXJyb3ctaGVhZFwiXG4gICAgICAgICAgICAgICAgICB2aWV3Qm94PVwiMCAwIDEwIDEwXCJcbiAgICAgICAgICAgICAgICAgIHJlZlg9XCI4LjVcIlxuICAgICAgICAgICAgICAgICAgcmVmWT1cIjVcIlxuICAgICAgICAgICAgICAgICAgbWFya2VyV2lkdGg9XCI2XCJcbiAgICAgICAgICAgICAgICAgIG1hcmtlckhlaWdodD1cIjZcIlxuICAgICAgICAgICAgICAgICAgb3JpZW50PVwiYXV0by1zdGFydC1yZXZlcnNlXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cGF0aCBkPVwiTSAwIDEuNSBMIDguNSA1IEwgMCA4LjUgelwiIGZpbGw9XCIjNDU1YTY0XCIgLz5cbiAgICAgICAgICAgICAgICA8L21hcmtlcj5cbiAgICAgICAgICAgICAgICA8bWFya2VyXG4gICAgICAgICAgICAgICAgICBpZD1cInVwbXQtYXJyb3ctaGVhZC1hY3RpdmVcIlxuICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAxMCAxMFwiXG4gICAgICAgICAgICAgICAgICByZWZYPVwiOC41XCJcbiAgICAgICAgICAgICAgICAgIHJlZlk9XCI1XCJcbiAgICAgICAgICAgICAgICAgIG1hcmtlcldpZHRoPVwiNlwiXG4gICAgICAgICAgICAgICAgICBtYXJrZXJIZWlnaHQ9XCI2XCJcbiAgICAgICAgICAgICAgICAgIG9yaWVudD1cImF1dG8tc3RhcnQtcmV2ZXJzZVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHBhdGggZD1cIk0gMCAxLjUgTCA4LjUgNSBMIDAgOC41IHpcIiBmaWxsPVwiIzE5NzZEMlwiIC8+XG4gICAgICAgICAgICAgICAgPC9tYXJrZXI+XG4gICAgICAgICAgICAgIDwvZGVmcz5cblxuICAgICAgICAgICAgICA8IS0tIERpcmVjdGVkIFRyYW5zaXRpb24gRWRnZXMgLS0+XG4gICAgICAgICAgICAgIDxnXG4gICAgICAgICAgICAgICAgdi1mb3I9XCJlZGdlIGluIGdyYXBoRGF0YS5lZGdlc1wiXG4gICAgICAgICAgICAgICAgOmtleT1cImVkZ2UuaWRcIlxuICAgICAgICAgICAgICAgIDpzdHlsZT1cInsgb3BhY2l0eTogZ2V0RWRnZU9wYWNpdHkoZWRnZSksIHRyYW5zaXRpb246ICdvcGFjaXR5IDAuMThzJyB9XCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxwYXRoXG4gICAgICAgICAgICAgICAgICA6ZD1cImVkZ2UucGF0aFwiXG4gICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICA6c3Ryb2tlPVwiaXNFZGdlSGlnaGxpZ2h0ZWQoZWRnZSkgPyAnIzE5NzZEMicgOiAnIzk0YTNiOCdcIlxuICAgICAgICAgICAgICAgICAgOnN0cm9rZS13aWR0aD1cIk1hdGgubWF4KDUsIE1hdGgucm91bmQoZWRnZS5wcm9iYWJpbGl0eVBjdCAvIDE0KSArIDQpXCJcbiAgICAgICAgICAgICAgICAgIDpzdHJva2Utb3BhY2l0eT1cImlzRWRnZUhpZ2hsaWdodGVkKGVkZ2UpID8gMC4zNiA6IDAuMjJcIlxuICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImludGVyYWN0aXZlLXN2Zy1lbFwiXG4gICAgICAgICAgICAgICAgICBAbW91c2VlbnRlcj1cIm9uSG92ZXJFZGdlKGVkZ2UsICRldmVudClcIlxuICAgICAgICAgICAgICAgICAgQG1vdXNlbW92ZT1cIm1vdmVUb29sdGlwKCRldmVudClcIlxuICAgICAgICAgICAgICAgICAgQG1vdXNlbGVhdmU9XCJoaWRlVG9vbHRpcFwiXG4gICAgICAgICAgICAgICAgICBAY2xpY2s9XCJzZWxlY3RHZGMoZWRnZS50YXJnZXRHZGNJZCwgdHJ1ZSlcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgICAgICAgIDpkPVwiZWRnZS5wYXRoXCJcbiAgICAgICAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAgICAgICAgIDpzdHJva2U9XCJpc0VkZ2VIaWdobGlnaHRlZChlZGdlKSA/ICcjMTk3NkQyJyA6ICcjNDc1NTY5J1wiXG4gICAgICAgICAgICAgICAgICA6c3Ryb2tlLXdpZHRoPVwiaXNFZGdlSGlnaGxpZ2h0ZWQoZWRnZSkgPyAyLjUgOiAxLjhcIlxuICAgICAgICAgICAgICAgICAgOm1hcmtlci1lbmQ9XCJpc0VkZ2VIaWdobGlnaHRlZChlZGdlKSA/ICd1cmwoI3VwbXQtYXJyb3ctaGVhZC1hY3RpdmUpJyA6ICd1cmwoI3VwbXQtYXJyb3ctaGVhZCknXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwiaW50ZXJhY3RpdmUtc3ZnLWVsXCJcbiAgICAgICAgICAgICAgICAgIEBtb3VzZWVudGVyPVwib25Ib3ZlckVkZ2UoZWRnZSwgJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICBAbW91c2Vtb3ZlPVwibW92ZVRvb2x0aXAoJGV2ZW50KVwiXG4gICAgICAgICAgICAgICAgICBAbW91c2VsZWF2ZT1cImhpZGVUb29sdGlwXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljaz1cInNlbGVjdEdkYyhlZGdlLnRhcmdldEdkY0lkLCB0cnVlKVwiXG4gICAgICAgICAgICAgICAgLz5cblxuICAgICAgICAgICAgICAgIDwhLS0gUHJvYmFiaWxpdHkgKyBVbmFzc2lnbmVkIEludGVybWVkaWF0ZSBNb21lbnRzIEJhZGdlIC0tPlxuICAgICAgICAgICAgICAgIDxnXG4gICAgICAgICAgICAgICAgICA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSgke2VkZ2UubGFiZWxYfSwgJHtlZGdlLmxhYmVsWX0pYFwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImludGVyYWN0aXZlLXN2Zy1lbFwiXG4gICAgICAgICAgICAgICAgICBAbW91c2VlbnRlcj1cIm9uSG92ZXJFZGdlKGVkZ2UsICRldmVudClcIlxuICAgICAgICAgICAgICAgICAgQG1vdXNlbW92ZT1cIm1vdmVUb29sdGlwKCRldmVudClcIlxuICAgICAgICAgICAgICAgICAgQG1vdXNlbGVhdmU9XCJoaWRlVG9vbHRpcFwiXG4gICAgICAgICAgICAgICAgICBAY2xpY2s9XCJzZWxlY3RHZGMoZWRnZS50YXJnZXRHZGNJZCwgdHJ1ZSlcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxyZWN0XG4gICAgICAgICAgICAgICAgICAgIDp4PVwiLTQ1XCJcbiAgICAgICAgICAgICAgICAgICAgOnk9XCJlZGdlLnVuY2F0Q291bnQgPiAwID8gLTE3IDogLTExXCJcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg9XCI5MFwiXG4gICAgICAgICAgICAgICAgICAgIDpoZWlnaHQ9XCJlZGdlLnVuY2F0Q291bnQgPiAwID8gMzQgOiAyMlwiXG4gICAgICAgICAgICAgICAgICAgIHJ4PVwiMTBcIlxuICAgICAgICAgICAgICAgICAgICBmaWxsPVwiI2ZmZmZmZlwiXG4gICAgICAgICAgICAgICAgICAgIDpzdHJva2U9XCJpc0VkZ2VIaWdobGlnaHRlZChlZGdlKSA/ICcjMTk3NkQyJyA6ICcjNjQ3NDhiJ1wiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjEuNFwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPHRleHRcbiAgICAgICAgICAgICAgICAgICAgeD1cIjBcIlxuICAgICAgICAgICAgICAgICAgICA6eT1cImVkZ2UudW5jYXRDb3VudCA+IDAgPyAtMy41IDogMy41XCJcbiAgICAgICAgICAgICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICAgICAgICAgICAgICBmb250LXNpemU9XCI5LjVcIlxuICAgICAgICAgICAgICAgICAgICBmb250LXdlaWdodD1cIjcwMFwiXG4gICAgICAgICAgICAgICAgICAgIGZpbGw9XCIjMGQ0N2ExXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAge3sgZWRnZS5wcm9iTGFiZWwgfX1cbiAgICAgICAgICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgICAgICAgICAgIDxnIHYtaWY9XCJlZGdlLnVuY2F0Q291bnQgPiAwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxyZWN0XG4gICAgICAgICAgICAgICAgICAgICAgeD1cIi00MFwiXG4gICAgICAgICAgICAgICAgICAgICAgeT1cIjFcIlxuICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiODBcIlxuICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjEzXCJcbiAgICAgICAgICAgICAgICAgICAgICByeD1cIjYuNVwiXG4gICAgICAgICAgICAgICAgICAgICAgZmlsbD1cIiNmZWYzYzdcIlxuICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZT1cIiNkOTc3MDZcIlxuICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjAuOVwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgIDx0ZXh0XG4gICAgICAgICAgICAgICAgICAgICAgeD1cIjBcIlxuICAgICAgICAgICAgICAgICAgICAgIHk9XCIxMFwiXG4gICAgICAgICAgICAgICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICAgICAgICAgICAgICAgIGZvbnQtc2l6ZT1cIjhcIlxuICAgICAgICAgICAgICAgICAgICAgIGZvbnQtd2VpZ2h0PVwiNzAwXCJcbiAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwiIzkyNDAwZVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMudW5jYXRCYWRnZScsIHsgY291bnQ6IGVkZ2UudW5jYXRDb3VudCB9KSB9fVxuICAgICAgICAgICAgICAgICAgICA8L3RleHQ+XG4gICAgICAgICAgICAgICAgICA8L2c+XG4gICAgICAgICAgICAgICAgPC9nPlxuICAgICAgICAgICAgICA8L2c+XG5cbiAgICAgICAgICAgICAgPCEtLSBDYXRlZ29yeSBOb2RlcyB3aXRoIEluZGl2aWR1YWwgRXhwYW5kIC8gQ29sbGFwc2UgQ29udHJvbHMgLS0+XG4gICAgICAgICAgICAgIDxnXG4gICAgICAgICAgICAgICAgdi1mb3I9XCJub2RlIGluIGdyYXBoRGF0YS5ub2Rlc1wiXG4gICAgICAgICAgICAgICAgOmtleT1cIm5vZGUuaWRcIlxuICAgICAgICAgICAgICAgIDp0cmFuc2Zvcm09XCJgdHJhbnNsYXRlKCR7bm9kZS54fSwgJHtub2RlLnl9KWBcIlxuICAgICAgICAgICAgICAgIGNsYXNzPVwiaW50ZXJhY3RpdmUtc3ZnLWVsXCJcbiAgICAgICAgICAgICAgICA6c3R5bGU9XCJ7IG9wYWNpdHk6IGdldE5vZGVPcGFjaXR5KG5vZGUpLCB0cmFuc2l0aW9uOiAnb3BhY2l0eSAwLjE4cycgfVwiXG4gICAgICAgICAgICAgICAgQG1vdXNlZW50ZXI9XCJvbkhvdmVyTm9kZShub2RlLmdkY0lkKVwiXG4gICAgICAgICAgICAgICAgQGNsaWNrPVwic2VsZWN0R2RjKG5vZGUuZ2RjSWQsIHRydWUpXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxyZWN0XG4gICAgICAgICAgICAgICAgICA6d2lkdGg9XCJub2RlLndpZHRoXCJcbiAgICAgICAgICAgICAgICAgIDpoZWlnaHQ9XCJub2RlLmhlaWdodFwiXG4gICAgICAgICAgICAgICAgICByeD1cIjVcIlxuICAgICAgICAgICAgICAgICAgOmZpbGw9XCJub2RlLmJnXCJcbiAgICAgICAgICAgICAgICAgIDpzdHJva2U9XCJpc05vZGVIaWdobGlnaHRlZChub2RlKSA/ICcjMGQ0N2ExJyA6IG5vZGUuYm9yZGVyXCJcbiAgICAgICAgICAgICAgICAgIDpzdHJva2Utd2lkdGg9XCJpc05vZGVIaWdobGlnaHRlZChub2RlKSA/IDMgOiAxLjVcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPHJlY3QgOndpZHRoPVwibm9kZS53aWR0aFwiIGhlaWdodD1cIjIxXCIgcng9XCI0XCIgOmZpbGw9XCJub2RlLmhlYWRlckJnXCIgLz5cbiAgICAgICAgICAgICAgICA8cmVjdCB4PVwiNVwiIHk9XCIzLjVcIiB3aWR0aD1cIjEzXCIgaGVpZ2h0PVwiMTNcIiByeD1cIjJcIiBmaWxsPVwicmdiYSgwLDAsMCwwLjMpXCIgLz5cbiAgICAgICAgICAgICAgICA8dGV4dCB4PVwiMTEuNVwiIHk9XCIxMy41XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXNpemU9XCI5XCIgZm9udC13ZWlnaHQ9XCI3MDBcIiBmaWxsPVwiI2ZmZlwiPlxuICAgICAgICAgICAgICAgICAgRFxuICAgICAgICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgICAgICAgICA8dGV4dCB4PVwiMjJcIiB5PVwiMTRcIiBmb250LXNpemU9XCI5XCIgZm9udC13ZWlnaHQ9XCI3MDBcIiBmaWxsPVwiI2ZmZlwiPlxuICAgICAgICAgICAgICAgICAge3sgdHJ1bmNhdGVUZXh0KG5vZGUucGFyZW50TGFiZWwsIDE3KSB9fVxuICAgICAgICAgICAgICAgIDwvdGV4dD5cblxuICAgICAgICAgICAgICAgIDwhLS0gQ29sbGFwc2UgYnV0dG9uICjiiJIpIC0tPlxuICAgICAgICAgICAgICAgIDxnXG4gICAgICAgICAgICAgICAgICB2LWlmPVwibm9kZS5jYW5Db2xsYXBzZVRvSWRcIlxuICAgICAgICAgICAgICAgICAgOnRyYW5zZm9ybT1cImB0cmFuc2xhdGUoJHtub2RlLndpZHRoIC0gMjF9LCAyLjUpYFwiXG4gICAgICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cImNvbGxhcHNlR3JhcGhOb2RlKG5vZGUuY2FuQ29sbGFwc2VUb0lkKVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHRpdGxlPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5jb2xsYXBzZVRvb2x0aXAnLCB7IG5hbWU6IG5vZGUuY29sbGFwc2VUYXJnZXROYW1lIH0pIH19PC90aXRsZT5cbiAgICAgICAgICAgICAgICAgIDxyZWN0XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTdcIlxuICAgICAgICAgICAgICAgICAgICBoZWlnaHQ9XCIxNVwiXG4gICAgICAgICAgICAgICAgICAgIHJ4PVwiM1wiXG4gICAgICAgICAgICAgICAgICAgIGZpbGw9XCJyZ2JhKDI1NSwyNTUsMjU1LDAuMjYpXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwicmdiYSgyNTUsMjU1LDI1NSwwLjY1KVwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjAuOFwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPHRleHQgeD1cIjguNVwiIHk9XCIxMVwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCIgZm9udC1zaXplPVwiMTJcIiBmb250LXdlaWdodD1cIjcwMFwiIGZpbGw9XCIjZmZmXCI+XG4gICAgICAgICAgICAgICAgICAgIOKIklxuICAgICAgICAgICAgICAgICAgPC90ZXh0PlxuICAgICAgICAgICAgICAgIDwvZz5cblxuICAgICAgICAgICAgICAgIDx0ZXh0IHg9XCI3XCIgeT1cIjM3XCIgZm9udC1zaXplPVwiMTFcIiBmb250LXdlaWdodD1cIjcwMFwiIGZpbGw9XCIjMTExXCI+XG4gICAgICAgICAgICAgICAgICB7eyB0cnVuY2F0ZVRleHQobm9kZS5uYW1lLCAyMSkgfX1cbiAgICAgICAgICAgICAgICA8L3RleHQ+XG4gICAgICAgICAgICAgICAgPHRleHQgeD1cIjdcIiB5PVwiNTJcIiBmb250LXNpemU9XCI5LjVcIiBmaWxsPVwiIzMzM1wiPlxuICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLm1vbWVudHNMYWJlbCcpIH19XG4gICAgICAgICAgICAgICAgICA8dHNwYW4gZm9udC13ZWlnaHQ9XCI3MDBcIj57eyBub2RlLmNvdW50IH19PC90c3Bhbj5cbiAgICAgICAgICAgICAgICAgICh7eyBub2RlLnNob3J0SW50ZXJ2aWV3cyB9fSlcbiAgICAgICAgICAgICAgICA8L3RleHQ+XG5cbiAgICAgICAgICAgICAgICA8IS0tIEV4cGFuZCBidXR0b24gKCspIC0tPlxuICAgICAgICAgICAgICAgIDxnXG4gICAgICAgICAgICAgICAgICB2LWlmPVwibm9kZS5jYW5FeHBhbmRcIlxuICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDcsIDU3KVwiXG4gICAgICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cImV4cGFuZEdyYXBoTm9kZShub2RlLmdkY0lkKVwiXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgPHRpdGxlPlxuICAgICAgICAgICAgICAgICAgICB7e1xuICAgICAgICAgICAgICAgICAgICAgIHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5leHBhbmRUb29sdGlwJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgY291bnQ6IG5vZGUuY2hpbGRDYXRlZ29yaWVzQ291bnQsXG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lOiBub2RlLm5hbWVcbiAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgPC90aXRsZT5cbiAgICAgICAgICAgICAgICAgIDxyZWN0IHdpZHRoPVwiMTEyXCIgaGVpZ2h0PVwiMTZcIiByeD1cIjNcIiBmaWxsPVwiI2ZmZmZmZlwiIHN0cm9rZT1cIiMxOTc2RDJcIiBzdHJva2Utd2lkdGg9XCIxXCIgLz5cbiAgICAgICAgICAgICAgICAgIDx0ZXh0IHg9XCI1NlwiIHk9XCIxMS41XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBmb250LXNpemU9XCI4LjVcIiBmb250LXdlaWdodD1cIjcwMFwiIGZpbGw9XCIjMGQ0N2ExXCI+XG4gICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5leHBhbmRMYWJlbCcsIHsgY291bnQ6IG5vZGUuY2hpbGRDYXRlZ29yaWVzQ291bnQgfSkgfX1cbiAgICAgICAgICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgICAgICAgICA8L2c+XG4gICAgICAgICAgICAgICAgPHRleHQgdi1lbHNlIHg9XCI3XCIgeT1cIjY3XCIgZm9udC1zaXplPVwiOVwiIGZpbGw9XCIjNTU1XCI+XG4gICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMuYWN0aXZlTGVhZkxhYmVsJywgeyBkZXB0aDogbm9kZS5kZXB0aCB9KSB9fVxuICAgICAgICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgICAgICAgPC9nPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDwhLS0gUmlnaHQgSW5zcGVjdGlvbiBQYW5lbCAtLT5cbiAgICAgIDxUcmFuc2l0aW9uSW5zcGVjdGlvblBhbmVsXG4gICAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgICAgOmdkYy1ub2RlPVwiaW5zcGVjdGVkR2RjTm9kZVwiXG4gICAgICAgIDpnZGMtbWV0YT1cImdldEdkY01ldGEoaW5zcGVjdGVkR2RjSWQpXCJcbiAgICAgICAgOm1vbWVudHM9XCJpbnNwZWN0ZWRNb21lbnRzXCJcbiAgICAgICAgOnBpbm5lZD1cImluc3BlY3Rpb25QaW5uZWRcIlxuICAgICAgICBAdG9nZ2xlLXBpbj1cImluc3BlY3Rpb25QaW5uZWQgPSAhaW5zcGVjdGlvblBpbm5lZFwiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuXG4gICAgPEZsb2F0aW5nRGV0YWlsVG9vbHRpcCA6dG9vbHRpcD1cInRvb2x0aXBcIiAvPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgcmVhY3RpdmUsIHJlZiwgdG9SZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgeyBleHBvcnRGaWxlIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHsgdGltZXN0YW1wQWRkIH0gZnJvbSAnc3RvcmVzL3V0aWwnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljUHJvamVjdERhdGEgfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY1Byb2plY3REYXRhJ1xuaW1wb3J0IHsgZ2V0R2RjRGVzY2VuZGFudElkcywgdHJ1bmNhdGVUZXh0IH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvZ2RjVHJlZSdcbmltcG9ydCB7XG4gIGNvbXB1dGVFeHBhbmRlZElkc0ZvckxldmVsLFxuICBjb21wdXRlVHJhbnNpdGlvbkdyYXBoLFxuICBpbmZlckdyYXBoRGVwdGhMZXZlbFxufSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90cmFuc2l0aW9uR3JhcGgnXG5pbXBvcnQgdHlwZSB7XG4gIEZsb2F0aW5nVG9vbHRpcFN0YXRlLFxuICBQYXJzZWRNb21lbnQsXG4gIFRyYW5zaXRpb25HcmFwaEVkZ2UsXG4gIFRyYW5zaXRpb25HcmFwaE5vZGVcbn0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5pbXBvcnQgRmxvYXRpbmdEZXRhaWxUb29sdGlwIGZyb20gJy4vRmxvYXRpbmdEZXRhaWxUb29sdGlwLnZ1ZSdcbmltcG9ydCBJbnRlcnZpZXdGaWx0ZXJCYXIgZnJvbSAnLi9JbnRlcnZpZXdGaWx0ZXJCYXIudnVlJ1xuaW1wb3J0IFRyYW5zaXRpb25JbnNwZWN0aW9uUGFuZWwgZnJvbSAnLi9UcmFuc2l0aW9uSW5zcGVjdGlvblBhbmVsLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdUcmFuc2l0aW9uR3JhcGhWaWV3J1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBY3RpdmUgzrxQTVQgcHJvamVjdCBpZGVudGlmaWVyLiAqL1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qge1xuICBwcm9qZWN0LFxuICByb290Rm9sZGVyTmFtZSxcbiAgZ2RjTWFwLFxuICBnZGNSb290cyxcbiAgZ2RjUHJlT3JkZXJJbmRleCxcbiAgZ2RjTWF4RGVwdGgsXG4gIGdldEdkY01ldGEsXG4gIHBhcnNlZEludGVydmlld3MsXG4gIGFjdGl2ZUludGVydmlld0lkcyxcbiAgYWN0aXZlUGFyc2VkSW50ZXJ2aWV3cyxcbiAgdG9nZ2xlSW50ZXJ2aWV3RmlsdGVyLFxuICByZXNldEludGVydmlld0ZpbHRlcnNcbn0gPSB1c2VEaWFjaHJvbmljUHJvamVjdERhdGEodG9SZWYocHJvcHMsICdwcm9qZWN0SWQnKSlcblxuY29uc3Qgc3ZnUmVmID0gcmVmPFNWR1NWR0VsZW1lbnQgfCBudWxsPihudWxsKVxuY29uc3QgZ3JhcGhFeHBhbmRlZElkcyA9IHJlZjxzdHJpbmdbXT4oW10pXG5jb25zdCBoaWdobGlnaHRlZEludGVydmlld0lkcyA9IHJlZjxzdHJpbmdbXT4oW10pXG5jb25zdCBpbnNwZWN0ZWRHZGNJZCA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuY29uc3QgaW5zcGVjdGlvblBpbm5lZCA9IHJlZihmYWxzZSlcblxuY29uc3QgdG9vbHRpcCA9IHJlYWN0aXZlPEZsb2F0aW5nVG9vbHRpcFN0YXRlPih7XG4gIHZpc2libGU6IGZhbHNlLFxuICB4OiAwLFxuICB5OiAwLFxuICB0aXRsZTogJycsXG4gIHN1YnRpdGxlOiAnJyxcbiAgaXRlbXM6IFtdXG59KVxuXG4vLyBEZWZhdWx0IHRvIGZ1bGwgZGVwdGggd2hlbiB0aGUgcHJvamVjdCdzIEdEQyB0cmVlIGxvYWRzXG53YXRjaChcbiAgKCkgPT4gW2dkY01heERlcHRoLnZhbHVlLCBPYmplY3Qua2V5cyhnZGNNYXAudmFsdWUpLmpvaW4oJywnKV0gYXMgY29uc3QsXG4gIChbbWF4RGVwdGhdKSA9PiB7XG4gICAgZ3JhcGhFeHBhbmRlZElkcy52YWx1ZSA9IGNvbXB1dGVFeHBhbmRlZElkc0ZvckxldmVsKG1heERlcHRoLCBnZGNNYXAudmFsdWUpXG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH1cbilcblxuY29uc3QgaW50ZXJ2aWV3U3VtbWFyaWVzID0gY29tcHV0ZWQoKCkgPT5cbiAgcGFyc2VkSW50ZXJ2aWV3cy52YWx1ZS5tYXAoKHBpKSA9PiBwaS5pbnRlcnZpZXcpXG4pXG5cbmNvbnN0IGFjdGl2ZUludGVydmlld1N1bW1hcmllcyA9IGNvbXB1dGVkKCgpID0+XG4gIGFjdGl2ZVBhcnNlZEludGVydmlld3MudmFsdWUubWFwKChwaSkgPT4gcGkuaW50ZXJ2aWV3KVxuKVxuXG5jb25zdCBkZXB0aExldmVscyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgbGV2ZWxzOiBudW1iZXJbXSA9IFtdXG4gIGZvciAobGV0IGwgPSAxOyBsIDw9IGdkY01heERlcHRoLnZhbHVlOyBsKyspIHtcbiAgICBsZXZlbHMucHVzaChsKVxuICB9XG4gIHJldHVybiBsZXZlbHNcbn0pXG5cbmNvbnN0IGN1cnJlbnREZXB0aExldmVsID0gY29tcHV0ZWQoKCkgPT5cbiAgaW5mZXJHcmFwaERlcHRoTGV2ZWwoZ3JhcGhFeHBhbmRlZElkcy52YWx1ZSwgZ2RjTWFwLnZhbHVlLCBnZGNNYXhEZXB0aC52YWx1ZSlcbilcblxuY29uc3QgZ3JhcGhEYXRhID0gY29tcHV0ZWQoKCkgPT5cbiAgY29tcHV0ZVRyYW5zaXRpb25HcmFwaChcbiAgICBhY3RpdmVQYXJzZWRJbnRlcnZpZXdzLnZhbHVlLFxuICAgIGdyYXBoRXhwYW5kZWRJZHMudmFsdWUsXG4gICAgZ2RjTWFwLnZhbHVlLFxuICAgIGdkY1ByZU9yZGVySW5kZXgudmFsdWUsXG4gICAge1xuICAgICAgZGlyZWN0U3VmZml4OiB0KCdkaWFjaHJvbmljVmlld3MudHJhbnNpdGlvbnMuZGlyZWN0U3VmZml4JyksXG4gICAgICByb290Rm9sZGVyTGFiZWw6IHJvb3RGb2xkZXJOYW1lLnZhbHVlIHx8IHQoJ2RpYWNocm9uaWNWaWV3cy50cmFuc2l0aW9ucy5yb290Rm9sZGVyTGFiZWwnKVxuICAgIH1cbiAgKVxuKVxuXG4vLyBBdXRvLXNlbGVjdCBmaXJzdCBub2RlIGZvciB0aGUgaW5zcGVjdGlvbiBwYW5lbCB3aGVuIG5vdGhpbmcgaXMgc2VsZWN0ZWRcbndhdGNoKFxuICAoKSA9PiBncmFwaERhdGEudmFsdWUubm9kZXMsXG4gIChub2RlcykgPT4ge1xuICAgIGlmICghbm9kZXMubGVuZ3RoKSB7XG4gICAgICBpbnNwZWN0ZWRHZGNJZC52YWx1ZSA9IG51bGxcbiAgICB9IGVsc2UgaWYgKCFpbnNwZWN0ZWRHZGNJZC52YWx1ZSB8fCAhZ2RjTWFwLnZhbHVlW2luc3BlY3RlZEdkY0lkLnZhbHVlXSkge1xuICAgICAgaW5zcGVjdGVkR2RjSWQudmFsdWUgPSBub2Rlc1swXT8uZ2RjSWQgPz8gbnVsbFxuICAgIH1cbiAgfSxcbiAgeyBpbW1lZGlhdGU6IHRydWUgfVxuKVxuXG5jb25zdCBpbnNwZWN0ZWRHZGNOb2RlID0gY29tcHV0ZWQoKCkgPT5cbiAgaW5zcGVjdGVkR2RjSWQudmFsdWUgPyAoZ2RjTWFwLnZhbHVlW2luc3BlY3RlZEdkY0lkLnZhbHVlXSA/PyBudWxsKSA6IG51bGxcbilcblxuY29uc3QgaW5zcGVjdGVkTW9tZW50cyA9IGNvbXB1dGVkPFBhcnNlZE1vbWVudFtdPigoKSA9PiB7XG4gIGlmICghaW5zcGVjdGVkR2RjSWQudmFsdWUpIHJldHVybiBbXVxuICBjb25zdCB0YXJnZXRJZHMgPSBnZXRHZGNEZXNjZW5kYW50SWRzKGluc3BlY3RlZEdkY0lkLnZhbHVlLCBnZGNNYXAudmFsdWUpXG4gIGNvbnN0IG91dDogUGFyc2VkTW9tZW50W10gPSBbXVxuICBmb3IgKGNvbnN0IHBpIG9mIGFjdGl2ZVBhcnNlZEludGVydmlld3MudmFsdWUpIHtcbiAgICBmb3IgKGNvbnN0IG0gb2YgcGkuYWxsTW9tZW50c0ZsYXQpIHtcbiAgICAgIGlmIChtLmdkYyAmJiB0YXJnZXRJZHMuaW5jbHVkZXMobS5nZGMuaWQpKSB7XG4gICAgICAgIG91dC5wdXNoKG0pXG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBvdXRcbn0pXG5cbmZ1bmN0aW9uIGZvcm1hdExldmVsTGFiZWwgKGxldmVsOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAobGV2ZWwgPT09IDEpIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmxldmVsUm9vdCcpXG4gIGlmIChsZXZlbCA9PT0gZ2RjTWF4RGVwdGgudmFsdWUgJiYgZ2RjTWF4RGVwdGgudmFsdWUgPiAxKSB7XG4gICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ubGV2ZWxGdWxsJywgeyBsZXZlbCB9KVxuICB9XG4gIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3MuY29tbW9uLmxldmVsJywgeyBsZXZlbCB9KVxufVxuXG5mdW5jdGlvbiBzZXRHcmFwaERlcHRoTGV2ZWwgKGxldmVsOiBudW1iZXIpOiB2b2lkIHtcbiAgZ3JhcGhFeHBhbmRlZElkcy52YWx1ZSA9IGNvbXB1dGVFeHBhbmRlZElkc0ZvckxldmVsKGxldmVsLCBnZGNNYXAudmFsdWUpXG59XG5cbmZ1bmN0aW9uIGV4cGFuZEdyYXBoTm9kZSAoZ2RjSWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIWdyYXBoRXhwYW5kZWRJZHMudmFsdWUuaW5jbHVkZXMoZ2RjSWQpKSB7XG4gICAgZ3JhcGhFeHBhbmRlZElkcy52YWx1ZS5wdXNoKGdkY0lkKVxuICB9XG59XG5cbmZ1bmN0aW9uIGNvbGxhcHNlR3JhcGhOb2RlIChnZGNJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGRlc2NJZHMgPSBnZXRHZGNEZXNjZW5kYW50SWRzKGdkY0lkLCBnZGNNYXAudmFsdWUpXG4gIGdyYXBoRXhwYW5kZWRJZHMudmFsdWUgPSBncmFwaEV4cGFuZGVkSWRzLnZhbHVlLmZpbHRlcigoaWQpID0+ICFkZXNjSWRzLmluY2x1ZGVzKGlkKSlcbiAgaW5zcGVjdGVkR2RjSWQudmFsdWUgPSBnZGNJZFxufVxuXG5mdW5jdGlvbiB0b2dnbGVJbnRlcnZpZXdIaWdobGlnaHQgKGludGVydmlld0lkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgaWR4ID0gaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMudmFsdWUuaW5kZXhPZihpbnRlcnZpZXdJZClcbiAgaWYgKGlkeCA+IC0xKSB7XG4gICAgaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMudmFsdWUuc3BsaWNlKGlkeCwgMSlcbiAgfSBlbHNlIHtcbiAgICBoaWdobGlnaHRlZEludGVydmlld0lkcy52YWx1ZS5wdXNoKGludGVydmlld0lkKVxuICB9XG59XG5cbmZ1bmN0aW9uIHNlbGVjdEdkYyAoZ2RjSWQ6IHN0cmluZywgcGluID0gZmFsc2UpOiB2b2lkIHtcbiAgaW5zcGVjdGVkR2RjSWQudmFsdWUgPSBnZGNJZFxuICBpZiAocGluKSBpbnNwZWN0aW9uUGlubmVkLnZhbHVlID0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBvbkhvdmVyTm9kZSAoZ2RjSWQ6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoIWluc3BlY3Rpb25QaW5uZWQudmFsdWUpIHtcbiAgICBpbnNwZWN0ZWRHZGNJZC52YWx1ZSA9IGdkY0lkXG4gIH1cbn1cblxuZnVuY3Rpb24gZ2V0Tm9kZU9wYWNpdHkgKG5vZGU6IFRyYW5zaXRpb25HcmFwaE5vZGUpOiBudW1iZXIge1xuICBpZiAoIWhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLmxlbmd0aCkgcmV0dXJuIDFcbiAgcmV0dXJuIGhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLnNvbWUoKGlkKSA9PiBub2RlLmludGVydmlld0lkcy5pbmNsdWRlcyhpZCkpID8gMSA6IDAuMjJcbn1cblxuZnVuY3Rpb24gZ2V0RWRnZU9wYWNpdHkgKGVkZ2U6IFRyYW5zaXRpb25HcmFwaEVkZ2UpOiBudW1iZXIge1xuICBpZiAoIWhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLmxlbmd0aCkgcmV0dXJuIDFcbiAgcmV0dXJuIGhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLnNvbWUoKGlkKSA9PiBlZGdlLmludGVydmlld0lkcy5pbmNsdWRlcyhpZCkpID8gMSA6IDAuMTZcbn1cblxuZnVuY3Rpb24gaXNOb2RlSGlnaGxpZ2h0ZWQgKG5vZGU6IFRyYW5zaXRpb25HcmFwaE5vZGUpOiBib29sZWFuIHtcbiAgaWYgKGhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLmxlbmd0aCA+IDApIHtcbiAgICByZXR1cm4gaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMudmFsdWUuc29tZSgoaWQpID0+IG5vZGUuaW50ZXJ2aWV3SWRzLmluY2x1ZGVzKGlkKSlcbiAgfVxuICByZXR1cm4gaW5zcGVjdGVkR2RjSWQudmFsdWUgPT09IG5vZGUuZ2RjSWRcbn1cblxuZnVuY3Rpb24gaXNFZGdlSGlnaGxpZ2h0ZWQgKGVkZ2U6IFRyYW5zaXRpb25HcmFwaEVkZ2UpOiBib29sZWFuIHtcbiAgaWYgKGhpZ2hsaWdodGVkSW50ZXJ2aWV3SWRzLnZhbHVlLmxlbmd0aCA+IDApIHtcbiAgICByZXR1cm4gaGlnaGxpZ2h0ZWRJbnRlcnZpZXdJZHMudmFsdWUuc29tZSgoaWQpID0+IGVkZ2UuaW50ZXJ2aWV3SWRzLmluY2x1ZGVzKGlkKSlcbiAgfVxuICBpZiAoIWluc3BlY3RlZEdkY0lkLnZhbHVlKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgaWRzID0gZ2V0R2RjRGVzY2VuZGFudElkcyhpbnNwZWN0ZWRHZGNJZC52YWx1ZSwgZ2RjTWFwLnZhbHVlKVxuICByZXR1cm4gaWRzLmluY2x1ZGVzKGVkZ2Uuc291cmNlR2RjSWQpIHx8IGlkcy5pbmNsdWRlcyhlZGdlLnRhcmdldEdkY0lkKVxufVxuXG5mdW5jdGlvbiBwb3NpdGlvblRvb2x0aXAgKGV2dDogTW91c2VFdmVudCk6IHZvaWQge1xuICBjb25zdCBwYWQgPSAxNFxuICBjb25zdCBtYXhYID0gd2luZG93LmlubmVyV2lkdGggLSAzNzBcbiAgY29uc3QgbWF4WSA9IHdpbmRvdy5pbm5lckhlaWdodCAtIDI0MFxuICB0b29sdGlwLnggPSBNYXRoLm1heCgxMiwgTWF0aC5taW4obWF4WCwgZXZ0LmNsaWVudFggKyBwYWQpKVxuICB0b29sdGlwLnkgPSBNYXRoLm1heCgxMiwgTWF0aC5taW4obWF4WSwgZXZ0LmNsaWVudFkgKyBwYWQpKVxufVxuXG5mdW5jdGlvbiBvbkhvdmVyRWRnZSAoZWRnZTogVHJhbnNpdGlvbkdyYXBoRWRnZSwgZXZ0OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIG9uSG92ZXJOb2RlKGVkZ2UudGFyZ2V0R2RjSWQpXG4gIHBvc2l0aW9uVG9vbHRpcChldnQpXG4gIHRvb2x0aXAudGl0bGUgPSBgJHtlZGdlLnNvdXJjZU5hbWV9IOKGkiAke2VkZ2UudGFyZ2V0TmFtZX0gOiAke2VkZ2UucHJvYkxhYmVsfWBcbiAgaWYgKGVkZ2UudW5jYXRDb3VudCA+IDApIHtcbiAgICB0b29sdGlwLnN1YnRpdGxlID0gdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLmludGVybWVkaWF0ZVVuY2F0Jywge1xuICAgICAgY291bnQ6IGVkZ2UudW5jYXRDb3VudFxuICAgIH0pXG4gICAgdG9vbHRpcC5pdGVtcyA9IGVkZ2UudW5jYXRlZ29yaXplZE1vbWVudHMubWFwKChtKSA9PiAoe1xuICAgICAgbW9tZW50TmFtZTogbS5uYW1lLFxuICAgICAgaW50ZXJ2aWV3TGFiZWw6IG0ucGFydGljaXBhbnROYW1lXG4gICAgICAgID8gYCR7bS5pbnRlcnZpZXdOYW1lfSAoJHttLnBhcnRpY2lwYW50TmFtZX0pYFxuICAgICAgICA6IG0uaW50ZXJ2aWV3TmFtZSxcbiAgICAgIHZlcmJhdGltczogbS5kZXNjcmlwdGVtcy5tYXAoKGQpID0+IGQudGV4dClcbiAgICB9KSlcbiAgfSBlbHNlIHtcbiAgICB0b29sdGlwLnN1YnRpdGxlID0gdCgnZGlhY2hyb25pY1ZpZXdzLnRyYW5zaXRpb25zLmRpcmVjdFRyYW5zaXRpb24nKVxuICAgIHRvb2x0aXAuaXRlbXMgPSBbXVxuICB9XG4gIHRvb2x0aXAudmlzaWJsZSA9IHRydWVcbn1cblxuZnVuY3Rpb24gbW92ZVRvb2x0aXAgKGV2dDogTW91c2VFdmVudCk6IHZvaWQge1xuICBpZiAodG9vbHRpcC52aXNpYmxlKSB7XG4gICAgcG9zaXRpb25Ub29sdGlwKGV2dClcbiAgfVxufVxuXG5mdW5jdGlvbiBoaWRlVG9vbHRpcCAoKTogdm9pZCB7XG4gIHRvb2x0aXAudmlzaWJsZSA9IGZhbHNlXG59XG5cbmZ1bmN0aW9uIGV4cG9ydEdyYXBoU3ZnICgpOiB2b2lkIHtcbiAgaWYgKCFzdmdSZWYudmFsdWUpIHJldHVyblxuICBjb25zdCBmaWxlbmFtZSA9IHRpbWVzdGFtcEFkZChgJHtwcm9qZWN0LnZhbHVlPy5uYW1lIHx8ICdwcm9qZWN0J30tdHJhbnNpdGlvbnMuc3ZnYClcbiAgZXhwb3J0RmlsZShmaWxlbmFtZSwgc3ZnUmVmLnZhbHVlLm91dGVySFRNTCwgJ2ltYWdlL3N2Zyt4bWwnKVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4udHJhbnNpdGlvbi1ncmFwaC1yb290IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZhZmFmYTtcbiAgaGVpZ2h0OiBjYWxjKDEwMHZoIC0gNTBweCk7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG5cbi52aWV3LWhlYWRlci1iYXIge1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RjZGNkYztcbiAgbWluLWhlaWdodDogNDJweDtcbn1cblxuLnZpZXctdG9vbGJhciB7XG4gIGJhY2tncm91bmQ6ICNmNWY3ZmE7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTJlOGYwO1xuICBtaW4taGVpZ2h0OiA0MHB4O1xufVxuXG4uZ3JhcGgtY2FudmFzLWFyZWEge1xuICBvdmVyZmxvdzogYXV0bztcbiAgaGVpZ2h0OiAxMDAlO1xufVxuXG4uZ3JhcGgtY2FyZCB7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNkY2RjZGM7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgYm94LXNoYWRvdzogMCAxcHggM3B4IHJnYmEoMCwgMCwgMCwgMC4wNCk7XG59XG5cbi5ncmFwaC1pbnRlcnZpZXctaGlnaGxpZ2h0LWJhciB7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgcGFkZGluZzogNXB4IDhweDtcbn1cblxuLnN2Zy13cmFwcGVyIHtcbiAgb3ZlcmZsb3cteDogYXV0bztcbn1cblxuLnRyYW5zaXRpb24tc3ZnIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogYXV0bztcbiAgbWF4LWhlaWdodDogNTAwcHg7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBiYWNrZ3JvdW5kOiAjZmNmZGZlO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZWVmMmY2O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG59XG5cbi5pbnRlcmFjdGl2ZS1zdmctZWwge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwiZml0XCI+XG4gICAgPERpYWNocm9uaWNWaWV3TGF5b3V0XG4gICAgICB2LWlmPVwicHJvamVjdFwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgPlxuICAgICAgPFRyYW5zaXRpb25HcmFwaFZpZXcgOnByb2plY3QtaWQ9XCJwcm9qZWN0SWRcIiAvPlxuICAgIDwvRGlhY2hyb25pY1ZpZXdMYXlvdXQ+XG4gIDwvcS1wYWdlPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCBEaWFjaHJvbmljVmlld0xheW91dCBmcm9tICdjb21wb25lbnRzL2RpYWNocm9uaWMvRGlhY2hyb25pY1ZpZXdMYXlvdXQudnVlJ1xuaW1wb3J0IFRyYW5zaXRpb25HcmFwaFZpZXcgZnJvbSAnY29tcG9uZW50cy9kaWFjaHJvbmljL1RyYW5zaXRpb25HcmFwaFZpZXcudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1RyYW5zaXRpb25HcmFwaFBhZ2UnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIgZnJvbSByb3V0ZSBwYXJhbXMuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IHByb2plY3QgPSBjb21wdXRlZCgoKSA9PiBzdG9yZS5hY3RpdmF0ZVByb2plY3QocHJvcHMucHJvamVjdElkKSlcbjwvc2NyaXB0PlxuIl0sIm5hbWVzIjpbIl9ob2lzdGVkXzIiLCJfaG9pc3RlZF8zIiwiX2hvaXN0ZWRfNCIsIl9ob2lzdGVkXzUiLCJfaG9pc3RlZF82IiwiX2hvaXN0ZWRfNyIsIl9ob2lzdGVkXzgiLCJfaG9pc3RlZF85IiwiX2hvaXN0ZWRfMTEiLCJfaG9pc3RlZF8xMiIsIl9ob2lzdGVkXzE0IiwiX2hvaXN0ZWRfMTUiLCJfaG9pc3RlZF8xNyIsIl9ob2lzdGVkXzE4IiwiX2hvaXN0ZWRfMTkiLCJfaG9pc3RlZF8yMSIsIl9ob2lzdGVkXzIyIiwiX29wZW5CbG9jayIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfaG9pc3RlZF8xIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlVk5vZGUiLCJfd2l0aEN0eCIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfbm9ybWFsaXplU3R5bGUiLCJfaG9pc3RlZF8xMCIsIl9jcmVhdGVDb21tZW50Vk5vZGUiLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl9ob2lzdGVkXzEzIiwiX2NyZWF0ZUJsb2NrIiwiX2hvaXN0ZWRfMTYiLCJfaG9pc3RlZF8yMCIsIl9ob2lzdGVkXzIzIiwiX3dpdGhNb2RpZmllcnMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUE0Q08sU0FBUyx5QkFDZCxVQUNBLGFBQ0EsUUFDUTtBQUNSLFFBQU0sUUFBUSxvQkFBb0IsVUFBVSxNQUFNO0FBQ2xELE1BQUksQ0FBQyxNQUFNLE9BQVEsUUFBTztBQUMxQixNQUFJLFVBQVUsTUFBTSxDQUFDO0FBQ3JCLFdBQVMsSUFBSSxHQUFHLElBQUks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
