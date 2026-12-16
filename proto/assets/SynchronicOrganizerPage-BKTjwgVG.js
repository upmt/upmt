import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { u as useProjectStore, e as computed, S as SpecificSynchronicCategory, a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, af as createVNode, a6 as createBlock, a9 as createCommentVNode, W as QBtn, b3 as QSeparator, a8 as withCtx, aj as createTextVNode, ak as toDisplayString, $ as QIcon, aB as QInput, aw as QCard, ax as QCardSection, au as createBaseVNode, ag as Fragment, ah as renderList, ay as normalizeClass, c1 as QCardActions, aT as QDialog, r as ref, C as watch, n as nextTick, al as withModifiers, aA as normalizeStyle, bb as createStaticVNode, bL as reactive, k as onMounted, bO as Teleport, aC as withKeys, ch as useRoute, bx as useRouter, b as useInterfaceStore, c as useHistory, bK as toRef, bM as onUnmounted } from "./index-Df3EhI8O.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { Q as QBtnToggle } from "./QBtnToggle-Ckoa0nwg.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
import { Q as QSplitter } from "./QSplitter-C2sblO9z.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { u as useSynchronicMutations } from "./useSynchronicMutations-CnEETnbP.js";
import { Q as QChip } from "./QChip-CgljVNog.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { Q as QTab, a as QTabs, b as QTabPanel, c as QTabPanels } from "./QTabPanels-w7O2nTTJ.js";
import { b as buildMarkerGeometry } from "./edgeGeometry-KVg5GaZ2.js";
import "./position-engine-BQ4QwRW5.js";
import "./QBtnGroup-DcHLDA4o.js";
import "./TouchPan-6JnZjKe9.js";
import "./rtl-DDpZOXNn.js";
const DEFAULT_NAME_REGEX = /^(ssc\s*\d*|category\s*\d*|new\s*category\s*\d*)$/i;
function normalizeCategoryLabel(label) {
  const stripped = label.replace(/\/$/, "").trim().toLowerCase();
  const noAccents = stripped.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return noAccents.replace(/\s+/g, " ");
}
function boundedLevenshtein(a, b, maxDist = 1) {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  let prev = new Array(lb + 1);
  let curr = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lb];
}
function detectNearDuplicateGroups(categoryKeys, displayByKey) {
  const byNorm = /* @__PURE__ */ new Map();
  for (const key of categoryKeys) {
    const label = displayByKey[key] ?? key;
    if (label.endsWith("/")) continue;
    if (DEFAULT_NAME_REGEX.test(label.trim())) continue;
    const norm = normalizeCategoryLabel(label);
    if (!norm) continue;
    const bucket = byNorm.get(norm);
    if (bucket) {
      bucket.push(key);
    } else {
      byNorm.set(norm, [key]);
    }
  }
  const norms = Array.from(byNorm.keys());
  const parent = /* @__PURE__ */ new Map();
  for (const n of norms) parent.set(n, n);
  function find(x) {
    let cur = x;
    while (parent.get(cur) !== cur) {
      cur = parent.get(cur);
    }
    let node = x;
    while (parent.get(node) !== cur) {
      const next = parent.get(node);
      parent.set(node, cur);
      node = next;
    }
    return cur;
  }
  function union(a, b) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(rb, ra);
  }
  if (norms.length <= 600) {
    const byLen = /* @__PURE__ */ new Map();
    for (const n of norms) {
      if (n.length < 4) continue;
      const bucket = byLen.get(n.length);
      if (bucket) bucket.push(n);
      else byLen.set(n.length, [n]);
    }
    for (const [len, sameLen] of byLen.entries()) {
      for (let i = 0; i < sameLen.length; i++) {
        const a = sameLen[i];
        const aNoDigits = a.replace(/\d/g, "");
        for (let j = i + 1; j < sameLen.length; j++) {
          const b = sameLen[j];
          if (aNoDigits === b.replace(/\d/g, "")) continue;
          if (boundedLevenshtein(a, b, 1) <= 1) {
            union(a, b);
          }
        }
      }
      const nextLen = byLen.get(len + 1);
      if (nextLen) {
        for (const a of sameLen) {
          const aNoDigits = a.replace(/\d/g, "");
          for (const b of nextLen) {
            if (aNoDigits === b.replace(/\d/g, "")) continue;
            if (boundedLevenshtein(a, b, 1) <= 1) {
              union(a, b);
            }
          }
        }
      }
    }
  }
  const merged = /* @__PURE__ */ new Map();
  for (const n of norms) {
    const root = find(n);
    const keys = byNorm.get(n) ?? [];
    const existing = merged.get(root);
    if (existing) {
      existing.push(...keys);
    } else {
      merged.set(root, [...keys]);
    }
  }
  const groups = [];
  for (const [normalizedKey, keys] of merged.entries()) {
    if (keys.length > 1) {
      groups.push({
        normalizedKey,
        categoryKeys: [...keys].sort((a, b) => a.localeCompare(b))
      });
    }
  }
  return groups.sort((a, b) => a.normalizedKey.localeCompare(b.normalizedKey));
}
function detectCycles(allNames, adj) {
  const cyclePathByNode = /* @__PURE__ */ new Map();
  const state = /* @__PURE__ */ new Map();
  const stack = [];
  function dfs(node) {
    state.set(node, 1);
    stack.push(node);
    for (const next of adj[node] ?? []) {
      const st = state.get(next) ?? 0;
      if (st === 1) {
        const idx = stack.indexOf(next);
        if (idx !== -1) {
          const cycle = [...stack.slice(idx), next];
          for (let i = idx; i < stack.length; i++) {
            const member = stack[i];
            if (!cyclePathByNode.has(member)) {
              cyclePathByNode.set(member, cycle);
            }
          }
        }
      } else if (st === 0) {
        dfs(next);
      }
    }
    stack.pop();
    state.set(node, 2);
  }
  for (const name of allNames) {
    if ((state.get(name) ?? 0) === 0) {
      dfs(name);
    }
  }
  return cyclePathByNode;
}
function severityRank(sev) {
  if (sev === "error") return 3;
  if (sev === "warning") return 2;
  if (sev === "info") return 1;
  return 0;
}
function computeSynchronicAudit(records) {
  const grouped = /* @__PURE__ */ new Map();
  for (const rec of records) {
    const list = grouped.get(rec.genericName);
    if (list) {
      list.push(rec);
    } else {
      grouped.set(rec.genericName, [rec]);
    }
  }
  const allKeys = Array.from(grouped.keys()).sort((a, b) => a.localeCompare(b));
  const adj = {};
  const displayByKey = {};
  for (const key of allKeys) {
    const insts = grouped.get(key);
    displayByKey[key] = insts[0]?.displayName ?? key;
    const childSet = /* @__PURE__ */ new Set();
    for (const inst of insts) {
      for (const ch of inst.childrenGenericNames) {
        childSet.add(ch);
      }
    }
    adj[key] = Array.from(childSet).sort((a, b) => a.localeCompare(b));
  }
  const cyclePathByNode = detectCycles(allKeys, adj);
  const nearDuplicateGroups = detectNearDuplicateGroups(allKeys, displayByKey);
  const nearDupPeersByKey = /* @__PURE__ */ new Map();
  for (const group of nearDuplicateGroups) {
    for (const key of group.categoryKeys) {
      nearDupPeersByKey.set(
        key,
        group.categoryKeys.filter((other) => other !== key)
      );
    }
  }
  const strictRoots = [];
  const partialRoots = [];
  for (const key of allKeys) {
    const insts = grouped.get(key);
    const rootCount = insts.filter((i) => i.isRootInstance).length;
    if (rootCount === insts.length) {
      strictRoots.push(key);
    } else if (rootCount > 0) {
      partialRoots.push(key);
    }
  }
  const reachable = /* @__PURE__ */ new Set();
  const queue = [...strictRoots];
  while (queue.length) {
    const cur = queue.pop();
    if (reachable.has(cur)) continue;
    reachable.add(cur);
    for (const next of adj[cur] ?? []) {
      if (!reachable.has(next)) {
        queue.push(next);
      }
    }
  }
  const unreachableNames = allKeys.filter((k) => !reachable.has(k));
  const nodesByName = {};
  const allIssues = [];
  const counts = {
    totalCategories: allKeys.length,
    totalInstances: records.length,
    error: 0,
    warning: 0,
    info: 0,
    multiParent: 0,
    partialRoot: 0,
    missingDescriptem: 0,
    nearDuplicate: 0,
    noParent: 0,
    singleton: 0,
    defaultName: 0
  };
  for (const key of allKeys) {
    const insts = grouped.get(key);
    const first = insts[0];
    const rootCount = insts.filter((i) => i.isRootInstance).length;
    const isStrictRoot = rootCount === insts.length;
    const isPartialRoot = rootCount > 0 && rootCount < insts.length;
    const isUnreachable = !reachable.has(key);
    const interviewIds = new Set(insts.map((i) => i.interviewId).filter(Boolean));
    const descriptemCount = insts.reduce((acc, i) => acc + i.descriptems.length, 0);
    const parentCounts = /* @__PURE__ */ new Map();
    for (const inst of insts) {
      if (inst.parentGenericName) {
        parentCounts.set(
          inst.parentGenericName,
          (parentCounts.get(inst.parentGenericName) ?? 0) + 1
        );
      }
    }
    const parents = Array.from(parentCounts.entries()).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    const internalInsts = insts.filter((i) => i.childrenGenericNames.length > 0);
    const leafInsts = insts.filter((i) => i.childrenGenericNames.length === 0);
    const abstractionTypes = {};
    for (const inst of internalInsts) {
      const t = inst.abstractionType || "generic";
      abstractionTypes[t] = (abstractionTypes[t] ?? 0) + 1;
    }
    const explicitTypes = Object.keys(abstractionTypes).filter(
      (t) => t === "aggregation" || t === "specialization"
    );
    let dominantAbstractionType = "";
    if (explicitTypes.length === 1) {
      dominantAbstractionType = explicitTypes[0];
    } else if (explicitTypes.length > 1) {
      const agg = abstractionTypes["aggregation"] ?? 0;
      const spec = abstractionTypes["specialization"] ?? 0;
      dominantAbstractionType = agg >= spec ? "aggregation" : "specialization";
    }
    const distinctColors = Array.from(new Set(insts.map((i) => i.color || "")));
    const firstColor = insts.find((i) => i.color)?.color ?? "";
    const issues = [];
    const pushIssue = (severity, type, details) => {
      const issue = {
        id: `${key}::${type}`,
        categoryKey: key,
        severity,
        type,
        details
      };
      issues.push(issue);
      allIssues.push(issue);
    };
    const cyclePath = cyclePathByNode.get(key);
    if (cyclePath) {
      pushIssue("error", "cycle", { cyclePath });
    }
    const absKeys = Object.keys(abstractionTypes);
    if (absKeys.length > 1) {
      const isOnlyEmptyMix = absKeys.includes("generic") && explicitTypes.length === 1;
      pushIssue("error", "abstraction_conflict", {
        abstractionTypes: absKeys.sort(),
        isOnlyEmptyMix,
        suggestedAbstractionType: dominantAbstractionType
      });
    }
    if (parents.length > 1) {
      pushIssue("warning", "multi_parent", {
        parents: parents.map((p) => p.name)
      });
      counts.multiParent++;
    }
    if (isPartialRoot) {
      pushIssue("warning", "partial_root", {
        rootCount,
        totalCount: insts.length,
        parents: parents.map((p) => p.name)
      });
      counts.partialRoot++;
    }
    const missingLeafDescCount = leafInsts.filter((i) => i.descriptems.length === 0).length;
    if (missingLeafDescCount > 0) {
      pushIssue("warning", "missing_descriptem", {
        missingDescriptemCount: missingLeafDescCount,
        totalCount: leafInsts.length,
        totalCategoryInstances: insts.length
      });
      counts.missingDescriptem++;
    }
    if (internalInsts.length > 0 && leafInsts.length > 0) {
      pushIssue("warning", "dual_role", {
        internalCount: internalInsts.length,
        leafCount: leafInsts.length
      });
    }
    if (distinctColors.length > 1) {
      pushIssue("warning", "color_conflict", {
        colors: distinctColors
      });
    }
    const peers = nearDupPeersByKey.get(key);
    if (peers && peers.length > 0) {
      pushIssue("info", "near_duplicate", {
        nearDuplicatePeers: peers
      });
      counts.nearDuplicate++;
    }
    const trimmedRaw = first.rawName.trim();
    if (!trimmedRaw || DEFAULT_NAME_REGEX.test(trimmedRaw)) {
      pushIssue("info", "default_name", {});
      counts.defaultName++;
    }
    if (isStrictRoot && (adj[key].length === 0 || strictRoots.length > 1)) {
      pushIssue("info", "no_parent", {});
      counts.noParent++;
    }
    if (insts.length === 1) {
      pushIssue("info", "singleton", {});
      counts.singleton++;
    }
    let maxSeverity = null;
    for (const iss of issues) {
      if (severityRank(iss.severity) > severityRank(maxSeverity)) {
        maxSeverity = iss.severity;
      }
    }
    if (issues.some((i) => i.severity === "error")) counts.error++;
    if (issues.some((i) => i.severity === "warning")) counts.warning++;
    if (issues.some((i) => i.severity === "info")) counts.info++;
    nodesByName[key] = {
      key,
      displayName: first.displayName,
      isContextualized: first.isContextualized,
      instances: insts,
      instanceCount: insts.length,
      interviewCount: interviewIds.size,
      descriptemCount,
      isStrictRoot,
      isPartialRoot,
      isUnreachable,
      rootCount,
      parents,
      childrenNames: adj[key] ?? [],
      abstractionTypes,
      dominantAbstractionType,
      color: firstColor,
      issues,
      maxSeverity
    };
  }
  return {
    nodesByName,
    strictRoots,
    partialRoots,
    unreachableNames,
    issues: allIssues,
    nearDuplicateGroups,
    counts
  };
}
function resolveGenericName(ssc, byId) {
  const name = ssc.name || "";
  if (name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER) && ssc.parentId) {
    const parent = byId.get(ssc.parentId);
    if (parent) {
      return `${name}${parent.name}`;
    }
  }
  return name;
}
function useSynchronicAuditData(projectId) {
  const store = useProjectStore();
  const rawRecords = computed(() => {
    const pid = projectId.value;
    if (!pid) return [];
    store.activateProject(pid);
    const repo = store.getRepo();
    const interviews = store.getInterviewsByProject(pid);
    const interviewById = new Map(interviews.map((iv) => [iv.id, iv]));
    const moments = repo.Moment.where("projectId", pid).with(
      "justification",
      (qj) => qj.with("descriptems", (qd) => qd.orderBy("startIndex"))
    ).get();
    const momentById = new Map(moments.map((m) => [m.id, m]));
    const allSscs = repo.SpecificSynchronicCategory.where("projectId", pid).with("model").with(
      "justification",
      (qj) => qj.with("descriptems", (qd) => qd.orderBy("startIndex"))
    ).get();
    const byId = /* @__PURE__ */ new Map();
    const childrenByParentId = /* @__PURE__ */ new Map();
    for (const ssc of allSscs) {
      byId.set(ssc.id, ssc);
      if (ssc.parentId) {
        const list = childrenByParentId.get(ssc.parentId);
        if (list) list.push(ssc);
        else childrenByParentId.set(ssc.parentId, [ssc]);
      }
    }
    const containerBySscId = /* @__PURE__ */ new Map();
    function propagate(ssc, inherited) {
      if (containerBySscId.has(ssc.id)) return;
      let meta = inherited;
      if (!meta && ssc.model) {
        const momentId = ssc.model.momentId || "";
        const moment = momentId ? momentById.get(momentId) : null;
        const interview = moment ? interviewById.get(moment.interviewId) : null;
        meta = {
          momentId,
          specificSynchronicModelId: ssc.model.id,
          active: Boolean(momentId && interview && interview.isActive)
        };
      }
      if (!meta) return;
      containerBySscId.set(ssc.id, meta);
      for (const ch of childrenByParentId.get(ssc.id) ?? []) {
        propagate(ch, meta);
      }
    }
    for (const ssc of allSscs) {
      if (ssc.specificsynchronicmodelId) {
        propagate(ssc, null);
      }
    }
    const records = [];
    for (const ssc of allSscs) {
      const container = containerBySscId.get(ssc.id);
      if (!container || !container.active) continue;
      const moment = momentById.get(container.momentId);
      const interview = moment ? interviewById.get(moment.interviewId) : null;
      const interviewText = interview?.text ?? "";
      const genericName = resolveGenericName(ssc, byId);
      const parentSsc = ssc.parentId ? byId.get(ssc.parentId) ?? null : null;
      const parentGenericName = parentSsc ? resolveGenericName(parentSsc, byId) : null;
      const directChildren = childrenByParentId.get(ssc.id) ?? [];
      const descriptems = (ssc.justification?.descriptems ?? []).map((d) => {
        const sliced = interviewText ? interviewText.slice(d.startIndex, d.endIndex).trim() : "";
        const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : "";
        return {
          id: d.id,
          startIndex: d.startIndex,
          endIndex: d.endIndex,
          text: sliced || fallback || d.text || ""
        };
      }).filter((d) => d.text.length > 0);
      const momentDescriptems = (moment?.justification?.descriptems ?? []).map((d) => {
        const sliced = interviewText ? interviewText.slice(d.startIndex, d.endIndex).trim() : "";
        const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : "";
        return {
          id: d.id,
          startIndex: d.startIndex,
          endIndex: d.endIndex,
          text: sliced || fallback || d.text || ""
        };
      }).filter((d) => d.text.length > 0);
      const rawIvLabel = (interview?.label ?? interview?.name ?? "").trim();
      const interviewLabel = rawIvLabel && rawIvLabel !== "---" ? rawIvLabel : interview?.participantName ? `${rawIvLabel || "Interview"} (${interview.participantName})` : rawIvLabel;
      records.push({
        id: ssc.id,
        rawName: ssc.name || "",
        genericName,
        displayName: ssc.name || "",
        isContextualized: (ssc.name || "").endsWith(SpecificSynchronicCategory.CONTEXT_MARKER),
        parentId: ssc.parentId || null,
        parentGenericName,
        specificSynchronicModelId: container.specificSynchronicModelId,
        isRootInstance: Boolean(ssc.specificsynchronicmodelId) && !ssc.parentId,
        childIndex: ssc.childIndex ?? 0,
        abstractionType: ssc.abstractionType || "",
        criterion: ssc.criterion || "",
        color: ssc.color || "",
        note: ssc.note || "",
        childrenGenericNames: directChildren.map((ch) => resolveGenericName(ch, byId)),
        interviewId: interview?.id ?? "",
        interviewLabel,
        momentId: moment?.id ?? "",
        momentName: moment?.name ?? "",
        momentDescriptems,
        descriptems
      });
    }
    return records;
  });
  const recordsByModelId = computed(() => {
    const map = /* @__PURE__ */ new Map();
    for (const rec of rawRecords.value) {
      if (!rec.specificSynchronicModelId) continue;
      const list = map.get(rec.specificSynchronicModelId);
      if (list) list.push(rec);
      else map.set(rec.specificSynchronicModelId, [rec]);
    }
    return map;
  });
  const auditReport = computed(
    () => computeSynchronicAudit(rawRecords.value)
  );
  const allCategoryKeys = computed(
    () => Object.keys(auditReport.value.nodesByName).sort((a, b) => a.localeCompare(b))
  );
  return {
    rawRecords,
    recordsByModelId,
    auditReport,
    allCategoryKeys
  };
}
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicAuditSummaryBar"
  },
  __name: "SynchronicAuditSummaryBar",
  props: {
    counts: {},
    activeFilter: {},
    searchQuery: {}
  },
  emits: ["update:activeFilter", "update:searchQuery"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    function toggleFilter(filter) {
      emit("update:activeFilter", props.activeFilter === filter ? "all" : filter);
    }
    const __returned__ = { props, emit, t, toggleFilter };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$8 = { class: "synchronic-audit-summary-bar row items-center q-px-md q-py-xs q-gutter-xs" };
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$8, [
    createVNode(QBtn, {
      dense: "",
      "no-caps": "",
      size: "sm",
      unelevated: $props.activeFilter === "all",
      outline: $props.activeFilter !== "all",
      color: $props.activeFilter === "all" ? "primary" : "grey-7",
      label: $setup.t("diachronicViews.synchronicOrganizer.filterAll", { count: $props.counts.totalCategories }),
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.emit("update:activeFilter", "all"))
    }, null, 8, ["unelevated", "outline", "color", "label"]),
    createVNode(QBtn, {
      dense: "",
      "no-caps": "",
      size: "sm",
      icon: "mdi-alert-circle-outline",
      unelevated: $props.activeFilter === "error",
      outline: $props.activeFilter !== "error",
      color: $props.counts.error > 0 ? "negative" : "grey-6",
      label: $setup.t("diachronicViews.synchronicOrganizer.filterErrors", { count: $props.counts.error }),
      onClick: _cache[1] || (_cache[1] = ($event) => $setup.toggleFilter("error"))
    }, null, 8, ["unelevated", "outline", "color", "label"]),
    createVNode(QBtn, {
      dense: "",
      "no-caps": "",
      size: "sm",
      icon: "mdi-alert-outline",
      unelevated: $props.activeFilter === "warning",
      outline: $props.activeFilter !== "warning",
      color: $props.counts.warning > 0 ? "warning" : "grey-6",
      "text-color": $props.activeFilter === "warning" ? "dark" : void 0,
      label: $setup.t("diachronicViews.synchronicOrganizer.filterWarnings", { count: $props.counts.warning }),
      onClick: _cache[2] || (_cache[2] = ($event) => $setup.toggleFilter("warning"))
    }, null, 8, ["unelevated", "outline", "color", "text-color", "label"]),
    createVNode(QSeparator, {
      vertical: "",
      inset: "",
      class: "q-mx-xs"
    }),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-source-branch",
      outline: $props.activeFilter !== "multi_parent",
      color: $props.activeFilter === "multi_parent" ? "amber-9" : $props.counts.multiParent > 0 ? "amber-9" : "grey-6",
      "text-color": $props.activeFilter === "multi_parent" ? "white" : "amber-10",
      onClick: _cache[3] || (_cache[3] = ($event) => $setup.toggleFilter("multi_parent"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterMultiParent", { count: $props.counts.multiParent })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-file-tree-outline",
      outline: $props.activeFilter !== "partial_root",
      color: $props.activeFilter === "partial_root" ? "amber-9" : $props.counts.partialRoot > 0 ? "amber-9" : "grey-6",
      "text-color": $props.activeFilter === "partial_root" ? "white" : "amber-10",
      onClick: _cache[4] || (_cache[4] = ($event) => $setup.toggleFilter("partial_root"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterPartialRoots", { count: $props.counts.partialRoot })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-comment-alert-outline",
      outline: $props.activeFilter !== "missing_descriptem",
      color: $props.activeFilter === "missing_descriptem" ? "amber-9" : $props.counts.missingDescriptem > 0 ? "amber-9" : "grey-6",
      "text-color": $props.activeFilter === "missing_descriptem" ? "white" : "amber-10",
      onClick: _cache[5] || (_cache[5] = ($event) => $setup.toggleFilter("missing_descriptem"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterMissingDescriptem", { count: $props.counts.missingDescriptem })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    createVNode(QSeparator, {
      vertical: "",
      inset: "",
      class: "q-mx-xs"
    }),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-content-duplicate",
      outline: $props.activeFilter !== "near_duplicate",
      color: $props.activeFilter === "near_duplicate" ? "light-blue-8" : $props.counts.nearDuplicate > 0 ? "light-blue-8" : "grey-6",
      "text-color": $props.activeFilter === "near_duplicate" ? "white" : "light-blue-10",
      onClick: _cache[6] || (_cache[6] = ($event) => $setup.toggleFilter("near_duplicate"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterNearDuplicates", { count: $props.counts.nearDuplicate })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-folder-outline",
      outline: $props.activeFilter !== "no_parent",
      color: $props.activeFilter === "no_parent" ? "light-blue-8" : $props.counts.noParent > 0 ? "light-blue-8" : "grey-6",
      "text-color": $props.activeFilter === "no_parent" ? "white" : "light-blue-10",
      onClick: _cache[7] || (_cache[7] = ($event) => $setup.toggleFilter("no_parent"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterNoParent", { count: $props.counts.noParent })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    createVNode(QChip, {
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-numeric-1-circle-outline",
      outline: $props.activeFilter !== "singleton",
      color: $props.activeFilter === "singleton" ? "light-blue-8" : $props.counts.singleton > 0 ? "light-blue-8" : "grey-6",
      "text-color": $props.activeFilter === "singleton" ? "white" : "light-blue-10",
      onClick: _cache[8] || (_cache[8] = ($event) => $setup.toggleFilter("singleton"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterSingletons", { count: $props.counts.singleton })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"]),
    $props.counts.defaultName > 0 ? (openBlock(), createBlock(QChip, {
      key: 0,
      clickable: "",
      dense: "",
      square: "",
      size: "sm",
      icon: "mdi-tag-off-outline",
      outline: $props.activeFilter !== "default_name",
      color: $props.activeFilter === "default_name" ? "light-blue-8" : "light-blue-8",
      "text-color": $props.activeFilter === "default_name" ? "white" : "light-blue-10",
      onClick: _cache[9] || (_cache[9] = ($event) => $setup.toggleFilter("default_name"))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.filterDefaultNames", { count: $props.counts.defaultName })), 1)
      ]),
      _: 1
    }, 8, ["outline", "color", "text-color"])) : createCommentVNode("", true),
    createVNode(QSpace),
    createVNode(QInput, {
      "model-value": $props.searchQuery,
      dense: "",
      outlined: "",
      clearable: "",
      class: "audit-search-input",
      placeholder: $setup.t("diachronicViews.synchronicOrganizer.searchPlaceholder"),
      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.emit("update:searchQuery", String($event ?? "")))
    }, {
      prepend: withCtx(() => [
        createVNode(QIcon, {
          name: "mdi-magnify",
          size: "xs"
        })
      ]),
      _: 1
    }, 8, ["model-value", "placeholder"])
  ]);
}
const SynchronicAuditSummaryBar = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-b3f301f6"], ["__file", "SynchronicAuditSummaryBar.vue"]]);
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicAuditHelpDialog"
  },
  __name: "SynchronicAuditHelpDialog",
  props: {
    modelValue: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const sections = computed(() => [
      {
        severity: "error",
        title: t("diachronicViews.synchronicOrganizer.helpGroupErrors"),
        icon: "mdi-alert-circle",
        color: "negative",
        badgeBg: "red-1",
        badgeText: "negative",
        entries: [
          {
            key: "cycle",
            name: t("diachronicViews.synchronicOrganizer.tabIssueCycle"),
            explanation: t("diachronicViews.synchronicOrganizer.helpCycleExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpCycleExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpCycleFixes")
          },
          {
            key: "abstraction_conflict",
            name: t("diachronicViews.synchronicOrganizer.tabIssueAbstraction"),
            explanation: t("diachronicViews.synchronicOrganizer.helpAbstractionExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpAbstractionExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpAbstractionFixes")
          }
        ]
      },
      {
        severity: "warning",
        title: t("diachronicViews.synchronicOrganizer.helpGroupWarnings"),
        icon: "mdi-alert",
        color: "amber-10",
        badgeBg: "amber-2",
        badgeText: "amber-10",
        entries: [
          {
            key: "multi_parent",
            name: t("diachronicViews.synchronicOrganizer.tabIssueMultiParent"),
            explanation: t("diachronicViews.synchronicOrganizer.helpMultiParentExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpMultiParentExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpMultiParentFixes")
          },
          {
            key: "partial_root",
            name: t("diachronicViews.synchronicOrganizer.tabIssuePartialRoot"),
            explanation: t("diachronicViews.synchronicOrganizer.helpPartialRootExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpPartialRootExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpPartialRootFixes")
          },
          {
            key: "missing_descriptem",
            name: t("diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem"),
            explanation: t("diachronicViews.synchronicOrganizer.helpMissingDescriptemExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpMissingDescriptemExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpMissingDescriptemFixes")
          },
          {
            key: "dual_role",
            name: t("diachronicViews.synchronicOrganizer.tabIssueDualRole"),
            explanation: t("diachronicViews.synchronicOrganizer.helpDualRoleExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpDualRoleExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpDualRoleFixes")
          },
          {
            key: "color_conflict",
            name: t("diachronicViews.synchronicOrganizer.tabIssueColor"),
            explanation: t("diachronicViews.synchronicOrganizer.helpColorExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpColorExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpColorFixes")
          }
        ]
      },
      {
        severity: "info",
        title: t("diachronicViews.synchronicOrganizer.helpGroupInfo"),
        icon: "mdi-information-outline",
        color: "light-blue-9",
        badgeBg: "light-blue-1",
        badgeText: "light-blue-10",
        entries: [
          {
            key: "near_duplicate",
            name: t("diachronicViews.synchronicOrganizer.tabIssueNearDuplicate"),
            explanation: t("diachronicViews.synchronicOrganizer.helpDuplicateExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpDuplicateExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpDuplicateFixes")
          },
          {
            key: "default_name",
            name: t("diachronicViews.synchronicOrganizer.tabIssueDefaultName"),
            explanation: t("diachronicViews.synchronicOrganizer.helpDefaultNameExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpDefaultNameExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpDefaultNameFixes")
          },
          {
            key: "no_parent",
            name: t("diachronicViews.synchronicOrganizer.tabIssueNoParent"),
            explanation: t("diachronicViews.synchronicOrganizer.helpNoParentExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpNoParentExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpNoParentFixes")
          },
          {
            key: "singleton",
            name: t("diachronicViews.synchronicOrganizer.tabIssueSingleton"),
            explanation: t("diachronicViews.synchronicOrganizer.helpSingletonExplanation"),
            example: t("diachronicViews.synchronicOrganizer.helpSingletonExample"),
            fixes: t("diachronicViews.synchronicOrganizer.helpSingletonFixes")
          }
        ]
      }
    ]);
    const __returned__ = { emit, t, sections };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$7 = { class: "row items-center q-gutter-sm" };
const _hoisted_2$7 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_3$7 = { class: "text-caption text-grey-7" };
const _hoisted_4$7 = { class: "row items-center q-gutter-xs q-mb-sm" };
const _hoisted_5$7 = { class: "row items-center q-gutter-sm q-mb-xs" };
const _hoisted_6$7 = { class: "help-field q-mb-xs" };
const _hoisted_7$7 = { class: "help-field-label" };
const _hoisted_8$6 = { class: "help-field q-mb-xs" };
const _hoisted_9$5 = { class: "help-field-label" };
const _hoisted_10$5 = { class: "text-italic" };
const _hoisted_11$5 = { class: "help-field" };
const _hoisted_12$5 = { class: "help-field-label" };
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    "model-value": $props.modelValue,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.emit("update:modelValue", $event))
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "audit-help-card column no-wrap" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "row items-center justify-between q-pb-sm help-header" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_1$7, [
                createVNode(QIcon, {
                  name: "mdi-help-circle-outline",
                  size: "24px",
                  color: "primary"
                }),
                createBaseVNode("div", null, [
                  createBaseVNode("div", _hoisted_2$7, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpDialogTitle")), 1),
                  createBaseVNode("div", _hoisted_3$7, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpDialogSubtitle")), 1)
                ])
              ]),
              createVNode(QBtn, {
                flat: "",
                dense: "",
                round: "",
                icon: "mdi-close",
                color: "grey-7",
                onClick: _cache[0] || (_cache[0] = ($event) => $setup.emit("update:modelValue", false))
              })
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardSection, { class: "col help-body q-pa-md" }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.sections, (section) => {
                return openBlock(), createElementBlock("div", {
                  key: section.severity,
                  class: "q-mb-lg"
                }, [
                  createBaseVNode("div", _hoisted_4$7, [
                    createVNode(QIcon, {
                      name: section.icon,
                      size: "18px",
                      color: section.color
                    }, null, 8, ["name", "color"]),
                    createBaseVNode("span", {
                      class: normalizeClass(["text-subtitle2 text-weight-bold", `text-${section.color}`])
                    }, toDisplayString(section.title), 3)
                  ]),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(section.entries, (entry) => {
                    return openBlock(), createElementBlock("div", {
                      key: entry.key,
                      class: normalizeClass(["help-entry q-pa-sm q-mb-sm", `help-entry-${section.severity}`])
                    }, [
                      createBaseVNode("div", _hoisted_5$7, [
                        createVNode(QBadge, {
                          color: section.badgeBg,
                          "text-color": section.badgeText,
                          class: "text-weight-bold"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(entry.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["color", "text-color"])
                      ]),
                      createBaseVNode("div", _hoisted_6$7, [
                        createBaseVNode("span", _hoisted_7$7, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpFieldExplanation")) + ": ", 1),
                        createBaseVNode("span", null, toDisplayString(entry.explanation), 1)
                      ]),
                      createBaseVNode("div", _hoisted_8$6, [
                        createBaseVNode("span", _hoisted_9$5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpFieldExamples")) + ": ", 1),
                        createBaseVNode("span", _hoisted_10$5, toDisplayString(entry.example), 1)
                      ]),
                      createBaseVNode("div", _hoisted_11$5, [
                        createBaseVNode("span", _hoisted_12$5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpFieldFixes")) + ": ", 1),
                        createBaseVNode("span", null, toDisplayString(entry.fixes), 1)
                      ])
                    ], 2);
                  }), 128))
                ]);
              }), 128))
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardActions, {
            align: "right",
            class: "q-px-md q-py-sm"
          }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                unelevated: "",
                "no-caps": "",
                color: "primary",
                label: $setup.t("diachronicViews.synchronicOrganizer.helpCloseAction"),
                onClick: _cache[1] || (_cache[1] = ($event) => $setup.emit("update:modelValue", false))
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
const SynchronicAuditHelpDialog = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8], ["__scopeId", "data-v-6c90621c"], ["__file", "SynchronicAuditHelpDialog.vue"]]);
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicHierarchyTree"
  },
  __name: "SynchronicHierarchyTree",
  props: {
    report: {},
    filteredKeys: {},
    selectedKey: {},
    hasActiveFilter: { type: Boolean, default: false }
  },
  emits: ["select", "dropCategory"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const viewMode = ref(props.hasActiveFilter ? "list" : "tree");
    const bodyRef = ref(null);
    const collapsedSet = ref(/* @__PURE__ */ new Set());
    const draggedKey = ref(null);
    const dragOverKey = ref(null);
    watch(
      () => props.hasActiveFilter,
      (active) => {
        viewMode.value = active ? "list" : "tree";
      }
    );
    watch(
      [() => props.selectedKey, viewMode],
      async ([key]) => {
        if (!key) return;
        if (collapsedSet.value.size > 0) {
          const next = new Set(collapsedSet.value);
          let changed = false;
          for (const rowId of collapsedSet.value) {
            if (rowId.includes(`>${key}`) || rowId.endsWith(`:${key}`)) continue;
            const lastSep = Math.max(rowId.lastIndexOf(">"), rowId.lastIndexOf(":"));
            const nodeKey = lastSep >= 0 ? rowId.slice(lastSep + 1) : rowId;
            const visited = /* @__PURE__ */ new Set();
            const stack = [nodeKey];
            let found = false;
            while (stack.length && !found) {
              const cur = stack.pop();
              if (visited.has(cur)) continue;
              visited.add(cur);
              const n = props.report.nodesByName[cur];
              if (!n) continue;
              for (const ch of n.childrenNames) {
                if (ch === key) {
                  found = true;
                  break;
                }
                if (!visited.has(ch)) stack.push(ch);
              }
            }
            if (found) {
              next.delete(rowId);
              changed = true;
            }
          }
          if (changed) {
            collapsedSet.value = next;
          }
        }
        await nextTick();
        const el = bodyRef.value?.querySelector(".tree-row.selected");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    );
    const modeOptions = computed(() => [
      {
        value: "tree",
        label: t("diachronicViews.synchronicOrganizer.modeTree"),
        icon: "mdi-file-tree"
      },
      {
        value: "list",
        label: t("diachronicViews.synchronicOrganizer.modeList"),
        icon: "mdi-format-list-checks"
      }
    ]);
    const matchingKeySet = computed(() => new Set(props.filteredKeys));
    const subtreeMatchMap = computed(() => {
      const memo = /* @__PURE__ */ new Map();
      const visiting = /* @__PURE__ */ new Set();
      const nodes = props.report.nodesByName;
      const matches = matchingKeySet.value;
      function evalNode(key) {
        const cached = memo.get(key);
        if (cached !== void 0) return cached;
        if (matches.has(key)) {
          memo.set(key, true);
          return true;
        }
        if (visiting.has(key)) return false;
        visiting.add(key);
        const node = nodes[key];
        let result = false;
        if (node) {
          for (const ch of node.childrenNames) {
            if (evalNode(ch)) {
              result = true;
              break;
            }
          }
        }
        visiting.delete(key);
        memo.set(key, result);
        return result;
      }
      for (const key of Object.keys(nodes)) {
        evalNode(key);
      }
      return memo;
    });
    function subtreeMatches(key) {
      return subtreeMatchMap.value.get(key) === true;
    }
    function buildFlatRows(rootKeys, prefix) {
      const rows = [];
      function walk(key, depth, pathKey, ancestors) {
        const node = props.report.nodesByName[key];
        if (!node) return;
        if (!subtreeMatches(key)) return;
        const rowId = `${prefix}:${pathKey}`;
        const isCycleStop = ancestors.has(key);
        const visibleChildren = isCycleStop ? [] : node.childrenNames.filter((ch) => subtreeMatches(ch));
        rows.push({
          rowId,
          node,
          depth,
          hasChildren: visibleChildren.length > 0,
          isCycleStop
        });
        if (isCycleStop || collapsedSet.value.has(rowId)) return;
        const nextAncestors = new Set(ancestors);
        nextAncestors.add(key);
        for (const ch of visibleChildren) {
          walk(ch, depth + 1, `${pathKey}>${ch}`, nextAncestors);
        }
      }
      for (const rk of rootKeys) {
        walk(rk, 0, rk, /* @__PURE__ */ new Set());
      }
      return rows;
    }
    const strictRootTreeRows = computed(
      () => buildFlatRows(props.report.strictRoots, "strict")
    );
    const partialRootTreeRows = computed(
      () => buildFlatRows(props.report.partialRoots, "partial")
    );
    const unreachableTreeRows = computed(
      () => buildFlatRows(props.report.unreachableNames, "unreachable")
    );
    const visibleStrictRootsCount = computed(
      () => strictRootTreeRows.value.filter((r) => r.depth === 0).length
    );
    const visiblePartialRootsCount = computed(
      () => partialRootTreeRows.value.filter((r) => r.depth === 0).length
    );
    function severityRank2(sev) {
      if (sev === "error") return 3;
      if (sev === "warning") return 2;
      if (sev === "info") return 1;
      return 0;
    }
    const sortedListNodes = computed(
      () => props.filteredKeys.map((k) => props.report.nodesByName[k]).filter((n) => Boolean(n)).sort((a, b) => {
        const diff = severityRank2(b.maxSeverity) - severityRank2(a.maxSeverity);
        if (diff !== 0) return diff;
        if (b.issues.length !== a.issues.length) return b.issues.length - a.issues.length;
        if (b.instanceCount !== a.instanceCount) return b.instanceCount - a.instanceCount;
        return a.key.localeCompare(b.key);
      })
    );
    function toggleCollapse(rowId) {
      const next = new Set(collapsedSet.value);
      if (next.has(rowId)) next.delete(rowId);
      else next.add(rowId);
      collapsedSet.value = next;
    }
    function expandAll() {
      collapsedSet.value = /* @__PURE__ */ new Set();
    }
    function collapseAll() {
      const next = /* @__PURE__ */ new Set();
      for (const r of [
        ...strictRootTreeRows.value,
        ...partialRootTreeRows.value,
        ...unreachableTreeRows.value
      ]) {
        if (r.hasChildren) next.add(r.rowId);
      }
      collapsedSet.value = next;
    }
    function severityDotClass(sev) {
      if (sev === "error") return "dot-error";
      if (sev === "warning") return "dot-warning";
      if (sev === "info") return "dot-info";
      return "dot-clean";
    }
    function severityBadgeColor(sev) {
      if (sev === "error") return "negative";
      if (sev === "warning") return "warning";
      if (sev === "info") return "info";
      return "grey-5";
    }
    function severityTooltip(sev) {
      if (sev === "error") return t("diachronicViews.synchronicOrganizer.tooltipSeverityError");
      if (sev === "warning") return t("diachronicViews.synchronicOrganizer.tooltipSeverityWarning");
      if (sev === "info") return t("diachronicViews.synchronicOrganizer.tooltipSeverityInfo");
      return t("diachronicViews.synchronicOrganizer.tooltipSeverityClean");
    }
    function onDragStart(event, key) {
      draggedKey.value = key;
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", key);
      }
    }
    function onDragOver(targetKey) {
      if (draggedKey.value && draggedKey.value !== targetKey) {
        dragOverKey.value = targetKey;
      }
    }
    function onDragLeave(targetKey) {
      if (dragOverKey.value === targetKey) {
        dragOverKey.value = null;
      }
    }
    function onDrop(targetKey) {
      const sourceKey = draggedKey.value;
      draggedKey.value = null;
      dragOverKey.value = null;
      if (sourceKey && sourceKey !== targetKey) {
        emit("dropCategory", { sourceKey, targetKey });
      }
    }
    const __returned__ = { props, emit, t, viewMode, bodyRef, collapsedSet, draggedKey, dragOverKey, modeOptions, matchingKeySet, subtreeMatchMap, subtreeMatches, buildFlatRows, strictRootTreeRows, partialRootTreeRows, unreachableTreeRows, visibleStrictRootsCount, visiblePartialRootsCount, severityRank: severityRank2, sortedListNodes, toggleCollapse, expandAll, collapseAll, severityDotClass, severityBadgeColor, severityTooltip, onDragStart, onDragOver, onDragLeave, onDrop };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$6 = { class: "synchronic-hierarchy-explorer column fit no-wrap" };
const _hoisted_2$6 = { class: "explorer-subheader row items-center justify-between q-px-sm q-py-xs" };
const _hoisted_3$6 = { class: "row items-center q-gutter-xs" };
const _hoisted_4$6 = {
  ref: "bodyRef",
  class: "explorer-body col q-pa-xs"
};
const _hoisted_5$6 = {
  key: 0,
  class: "text-center text-grey-6 q-pa-lg text-caption"
};
const _hoisted_6$6 = {
  key: 0,
  class: "tree-section section-error q-mb-sm"
};
const _hoisted_7$6 = { class: "section-label text-negative cursor-help" };
const _hoisted_8$5 = ["onClick", "onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_9$4 = {
  key: 1,
  class: "tree-caret-spacer"
};
const _hoisted_10$4 = ["title"];
const _hoisted_11$4 = ["title"];
const _hoisted_12$4 = {
  key: 1,
  class: "tree-section section-warning q-mb-sm"
};
const _hoisted_13$3 = { class: "section-label text-amber-10 cursor-help" };
const _hoisted_14$3 = ["onClick", "onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_15$3 = {
  key: 1,
  class: "tree-caret-spacer"
};
const _hoisted_16$3 = ["title"];
const _hoisted_17$3 = ["title"];
const _hoisted_18$3 = ["title"];
const _hoisted_19$3 = { class: "tree-section" };
const _hoisted_20$3 = { class: "section-label text-grey-8 cursor-help" };
const _hoisted_21$3 = ["onClick", "onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_22$3 = {
  key: 1,
  class: "tree-caret-spacer"
};
const _hoisted_23$3 = {
  key: 4,
  class: "cycle-pill"
};
const _hoisted_24$3 = ["title"];
const _hoisted_25$3 = ["title"];
const _hoisted_26$3 = ["onClick", "onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_27$3 = ["title"];
const _hoisted_28$3 = { class: "col min-w-0" };
const _hoisted_29$3 = { class: "row items-center no-wrap q-gutter-xs" };
const _hoisted_30$2 = {
  key: 0,
  class: "ctx-pill"
};
const _hoisted_31$2 = {
  key: 0,
  class: "text-caption text-grey-6 ellipsis list-parents-line"
};
const _hoisted_32$2 = ["title"];
const _hoisted_33$2 = { class: "explorer-footer text-caption text-grey-7 q-px-sm q-py-xs" };
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$6, [
    createBaseVNode("div", _hoisted_2$6, [
      createVNode(QBtnToggle, {
        modelValue: $setup.viewMode,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.viewMode = $event),
        dense: "",
        "no-caps": "",
        unelevated: "",
        size: "xs",
        "toggle-color": "primary",
        color: "grey-2",
        "text-color": "grey-8",
        options: $setup.modeOptions
      }, null, 8, ["modelValue", "options"]),
      createBaseVNode("div", _hoisted_3$6, [
        $setup.viewMode === "tree" ? (openBlock(), createBlock(QBtn, {
          key: 0,
          flat: "",
          dense: "",
          size: "xs",
          icon: "mdi-unfold-more-horizontal",
          title: $setup.t("diachronicViews.synchronicOrganizer.expandAll"),
          onClick: $setup.expandAll
        }, null, 8, ["title"])) : createCommentVNode("", true),
        $setup.viewMode === "tree" ? (openBlock(), createBlock(QBtn, {
          key: 1,
          flat: "",
          dense: "",
          size: "xs",
          icon: "mdi-unfold-less-horizontal",
          title: $setup.t("diachronicViews.synchronicOrganizer.collapseAll"),
          onClick: $setup.collapseAll
        }, null, 8, ["title"])) : createCommentVNode("", true)
      ])
    ]),
    createBaseVNode("div", _hoisted_4$6, [
      $props.filteredKeys.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5$6, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noMatchingCategories")), 1)) : $setup.viewMode === "tree" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
        $setup.unreachableTreeRows.length ? (openBlock(), createElementBlock("div", _hoisted_6$6, [
          createBaseVNode("div", _hoisted_7$6, [
            createVNode(QIcon, {
              name: "mdi-alert-circle",
              size: "13px",
              class: "q-mr-xs"
            }),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.sectionUnreachable", { count: $props.report.unreachableNames.length })) + " ", 1),
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipSectionUnreachable")), 1)
              ]),
              _: 1
            })
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.unreachableTreeRows, (row) => {
            return openBlock(), createElementBlock("div", {
              key: row.rowId,
              class: normalizeClass(["tree-row row items-center no-wrap", {
                selected: $props.selectedKey === row.node.key,
                "drop-target": $setup.dragOverKey === row.node.key,
                "is-dimmed": !$setup.matchingKeySet.has(row.node.key)
              }]),
              style: normalizeStyle({ paddingLeft: `${8 + row.depth * 16}px` }),
              draggable: "true",
              onClick: ($event) => $setup.emit("select", row.node.key),
              onDragstart: ($event) => $setup.onDragStart($event, row.node.key),
              onDragover: withModifiers(($event) => $setup.onDragOver(row.node.key), ["prevent"]),
              onDragleave: ($event) => $setup.onDragLeave(row.node.key),
              onDrop: withModifiers(($event) => $setup.onDrop(row.node.key), ["prevent"])
            }, [
              row.hasChildren ? (openBlock(), createBlock(QIcon, {
                key: 0,
                name: $setup.collapsedSet.has(row.rowId) ? "mdi-chevron-right" : "mdi-chevron-down",
                size: "14px",
                class: "tree-caret q-mr-xs",
                onClick: withModifiers(($event) => $setup.toggleCollapse(row.rowId), ["stop"])
              }, null, 8, ["name", "onClick"])) : (openBlock(), createElementBlock("span", _hoisted_9$4)),
              createVNode(QIcon, {
                name: "mdi-alpha-s-box",
                size: "14px",
                class: "q-mr-xs text-grey-8"
              }),
              createBaseVNode("span", {
                class: "node-label ellipsis",
                style: normalizeStyle({ backgroundColor: row.node.color || "transparent" })
              }, toDisplayString(row.node.displayName), 5),
              createVNode(QSpace),
              createBaseVNode("span", {
                class: normalizeClass(["severity-dot", $setup.severityDotClass(row.node.maxSeverity)]),
                title: $setup.severityTooltip(row.node.maxSeverity)
              }, null, 10, _hoisted_10$4),
              createBaseVNode("span", {
                class: "count-pill",
                title: $setup.t("diachronicViews.synchronicOrganizer.tooltipInstanceCount", { count: row.node.instanceCount })
              }, toDisplayString(row.node.instanceCount), 9, _hoisted_11$4)
            ], 46, _hoisted_8$5);
          }), 128))
        ])) : createCommentVNode("", true),
        $setup.partialRootTreeRows.length ? (openBlock(), createElementBlock("div", _hoisted_12$4, [
          createBaseVNode("div", _hoisted_13$3, [
            createVNode(QIcon, {
              name: "mdi-file-tree-outline",
              size: "13px",
              class: "q-mr-xs"
            }),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.sectionPartialRoots", { count: $setup.visiblePartialRootsCount })) + " ", 1),
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipSectionPartialRoots")), 1)
              ]),
              _: 1
            })
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.partialRootTreeRows, (row) => {
            return openBlock(), createElementBlock("div", {
              key: row.rowId,
              class: normalizeClass(["tree-row row items-center no-wrap", {
                selected: $props.selectedKey === row.node.key,
                "drop-target": $setup.dragOverKey === row.node.key,
                "is-dimmed": !$setup.matchingKeySet.has(row.node.key)
              }]),
              style: normalizeStyle({ paddingLeft: `${8 + row.depth * 16}px` }),
              draggable: "true",
              onClick: ($event) => $setup.emit("select", row.node.key),
              onDragstart: ($event) => $setup.onDragStart($event, row.node.key),
              onDragover: withModifiers(($event) => $setup.onDragOver(row.node.key), ["prevent"]),
              onDragleave: ($event) => $setup.onDragLeave(row.node.key),
              onDrop: withModifiers(($event) => $setup.onDrop(row.node.key), ["prevent"])
            }, [
              row.hasChildren ? (openBlock(), createBlock(QIcon, {
                key: 0,
                name: $setup.collapsedSet.has(row.rowId) ? "mdi-chevron-right" : "mdi-chevron-down",
                size: "14px",
                class: "tree-caret q-mr-xs",
                onClick: withModifiers(($event) => $setup.toggleCollapse(row.rowId), ["stop"])
              }, null, 8, ["name", "onClick"])) : (openBlock(), createElementBlock("span", _hoisted_15$3)),
              createVNode(QIcon, {
                name: "mdi-alpha-s-box",
                size: "14px",
                class: "q-mr-xs text-grey-8"
              }),
              row.node.dominantAbstractionType === "specialization" ? (openBlock(), createBlock(QIcon, {
                key: 2,
                name: "mdi-triangle-outline",
                size: "12px",
                class: "q-mr-xs text-grey-7"
              })) : row.node.dominantAbstractionType === "aggregation" ? (openBlock(), createBlock(QIcon, {
                key: 3,
                name: "mdi-cards-diamond-outline",
                size: "12px",
                class: "q-mr-xs text-grey-7"
              })) : createCommentVNode("", true),
              createBaseVNode("span", {
                class: "node-label ellipsis",
                style: normalizeStyle({ backgroundColor: row.node.color || "transparent" })
              }, toDisplayString(row.node.displayName), 5),
              row.depth === 0 ? (openBlock(), createElementBlock("span", {
                key: 4,
                class: "partial-ratio-pill",
                title: $setup.t("diachronicViews.synchronicOrganizer.tooltipPartialRatio", { roots: row.node.rootCount, total: row.node.instanceCount })
              }, toDisplayString(row.node.rootCount) + "/" + toDisplayString(row.node.instanceCount), 9, _hoisted_16$3)) : createCommentVNode("", true),
              createVNode(QSpace),
              row.node.maxSeverity ? (openBlock(), createElementBlock("span", {
                key: 5,
                class: normalizeClass(["severity-dot", $setup.severityDotClass(row.node.maxSeverity)]),
                title: $setup.severityTooltip(row.node.maxSeverity)
              }, null, 10, _hoisted_17$3)) : createCommentVNode("", true),
              createBaseVNode("span", {
                class: "count-pill",
                title: $setup.t("diachronicViews.synchronicOrganizer.tooltipInstanceCount", { count: row.node.instanceCount })
              }, toDisplayString(row.node.instanceCount), 9, _hoisted_18$3)
            ], 46, _hoisted_14$3);
          }), 128))
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_19$3, [
          createBaseVNode("div", _hoisted_20$3, [
            createVNode(QIcon, {
              name: "mdi-sitemap-outline",
              size: "13px",
              class: "q-mr-xs"
            }),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.sectionStrictRoots", { count: $setup.visibleStrictRootsCount })) + " ", 1),
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipSectionStrictRoots")), 1)
              ]),
              _: 1
            })
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.strictRootTreeRows, (row) => {
            return openBlock(), createElementBlock("div", {
              key: row.rowId,
              class: normalizeClass(["tree-row row items-center no-wrap", {
                selected: $props.selectedKey === row.node.key,
                "drop-target": $setup.dragOverKey === row.node.key,
                "is-dimmed": !$setup.matchingKeySet.has(row.node.key)
              }]),
              style: normalizeStyle({ paddingLeft: `${8 + row.depth * 16}px` }),
              draggable: "true",
              onClick: ($event) => $setup.emit("select", row.node.key),
              onDragstart: ($event) => $setup.onDragStart($event, row.node.key),
              onDragover: withModifiers(($event) => $setup.onDragOver(row.node.key), ["prevent"]),
              onDragleave: ($event) => $setup.onDragLeave(row.node.key),
              onDrop: withModifiers(($event) => $setup.onDrop(row.node.key), ["prevent"])
            }, [
              row.hasChildren ? (openBlock(), createBlock(QIcon, {
                key: 0,
                name: $setup.collapsedSet.has(row.rowId) ? "mdi-chevron-right" : "mdi-chevron-down",
                size: "14px",
                class: "tree-caret q-mr-xs",
                onClick: withModifiers(($event) => $setup.toggleCollapse(row.rowId), ["stop"])
              }, null, 8, ["name", "onClick"])) : (openBlock(), createElementBlock("span", _hoisted_22$3)),
              createVNode(QIcon, {
                name: "mdi-alpha-s-box",
                size: "14px",
                class: "q-mr-xs text-grey-8"
              }),
              row.node.dominantAbstractionType === "specialization" ? (openBlock(), createBlock(QIcon, {
                key: 2,
                name: "mdi-triangle-outline",
                size: "12px",
                class: "q-mr-xs text-grey-7"
              })) : row.node.dominantAbstractionType === "aggregation" ? (openBlock(), createBlock(QIcon, {
                key: 3,
                name: "mdi-cards-diamond-outline",
                size: "12px",
                class: "q-mr-xs text-grey-7"
              })) : createCommentVNode("", true),
              createBaseVNode("span", {
                class: "node-label ellipsis",
                style: normalizeStyle({ backgroundColor: row.node.color || "transparent" })
              }, toDisplayString(row.node.displayName), 5),
              row.isCycleStop ? (openBlock(), createElementBlock("span", _hoisted_23$3, "↺")) : createCommentVNode("", true),
              createVNode(QSpace),
              row.node.maxSeverity ? (openBlock(), createElementBlock("span", {
                key: 5,
                class: normalizeClass(["severity-dot", $setup.severityDotClass(row.node.maxSeverity)]),
                title: $setup.severityTooltip(row.node.maxSeverity)
              }, null, 10, _hoisted_24$3)) : createCommentVNode("", true),
              createBaseVNode("span", {
                class: "count-pill",
                title: $setup.t("diachronicViews.synchronicOrganizer.tooltipInstanceCount", { count: row.node.instanceCount })
              }, toDisplayString(row.node.instanceCount), 9, _hoisted_25$3)
            ], 46, _hoisted_21$3);
          }), 128))
        ])
      ], 64)) : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList($setup.sortedListNodes, (node) => {
        return openBlock(), createElementBlock("div", {
          key: node.key,
          class: normalizeClass(["tree-row list-row row items-center no-wrap", {
            selected: $props.selectedKey === node.key,
            "drop-target": $setup.dragOverKey === node.key
          }]),
          draggable: "true",
          onClick: ($event) => $setup.emit("select", node.key),
          onDragstart: ($event) => $setup.onDragStart($event, node.key),
          onDragover: withModifiers(($event) => $setup.onDragOver(node.key), ["prevent"]),
          onDragleave: ($event) => $setup.onDragLeave(node.key),
          onDrop: withModifiers(($event) => $setup.onDrop(node.key), ["prevent"])
        }, [
          createBaseVNode("span", {
            class: normalizeClass(["severity-dot q-mr-xs", $setup.severityDotClass(node.maxSeverity)]),
            title: $setup.severityTooltip(node.maxSeverity)
          }, null, 10, _hoisted_27$3),
          createVNode(QIcon, {
            name: "mdi-alpha-s-box",
            size: "14px",
            class: "q-mr-xs text-grey-8"
          }),
          createBaseVNode("div", _hoisted_28$3, [
            createBaseVNode("div", _hoisted_29$3, [
              createBaseVNode("span", {
                class: "node-label ellipsis",
                style: normalizeStyle({ backgroundColor: node.color || "transparent" })
              }, toDisplayString(node.displayName), 5),
              node.isContextualized ? (openBlock(), createElementBlock("span", _hoisted_30$2, "/")) : createCommentVNode("", true)
            ]),
            node.parents.length ? (openBlock(), createElementBlock("div", _hoisted_31$2, " ← " + toDisplayString(node.parents.map((p) => p.name).join(", ")), 1)) : createCommentVNode("", true)
          ]),
          node.issues.length ? (openBlock(), createBlock(QBadge, {
            key: 0,
            dense: "",
            color: $setup.severityBadgeColor(node.maxSeverity),
            "text-color": node.maxSeverity === "warning" ? "dark" : "white",
            class: "q-mr-xs",
            title: $setup.t("diachronicViews.synchronicOrganizer.tooltipIssueCount", { count: node.issues.length })
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(node.issues.length), 1)
            ]),
            _: 2
          }, 1032, ["color", "text-color", "title"])) : createCommentVNode("", true),
          createBaseVNode("span", {
            class: "count-pill",
            title: $setup.t("diachronicViews.synchronicOrganizer.tooltipInstanceCount", { count: node.instanceCount })
          }, toDisplayString(node.instanceCount), 9, _hoisted_32$2)
        ], 42, _hoisted_26$3);
      }), 128))
    ], 512),
    createBaseVNode("div", _hoisted_33$2, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.dragHint")), 1)
  ]);
}
const SynchronicHierarchyTree = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7], ["__scopeId", "data-v-ca2a590b"], ["__file", "SynchronicHierarchyTree.vue"]]);
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicCategoryPickerDialog"
  },
  __name: "SynchronicCategoryPickerDialog",
  props: {
    modelValue: { type: Boolean },
    report: {},
    excludeKey: {},
    sourceDisplayName: {}
  },
  emits: ["update:modelValue", "confirm"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const search = ref("");
    const selectedTargetKey = ref(null);
    const collapsedSet = ref(/* @__PURE__ */ new Set());
    watch(
      () => props.modelValue,
      (open) => {
        if (open) {
          search.value = "";
          selectedTargetKey.value = null;
          collapsedSet.value = /* @__PURE__ */ new Set();
        }
      }
    );
    const normalizedQuery = computed(() => (search.value || "").trim().toLowerCase());
    function nodeMatches(key) {
      if (!normalizedQuery.value) return true;
      const node = props.report.nodesByName[key];
      if (!node) return false;
      return `${node.displayName} ${node.key}`.toLowerCase().includes(normalizedQuery.value);
    }
    function subtreeMatches(key, visited = /* @__PURE__ */ new Set()) {
      if (nodeMatches(key)) return true;
      if (visited.has(key)) return false;
      visited.add(key);
      const node = props.report.nodesByName[key];
      if (!node) return false;
      return node.childrenNames.some((ch) => subtreeMatches(ch, visited));
    }
    function buildRows(rootKeys, prefix) {
      const rows = [];
      function walk(key, depth, pathKey, ancestors) {
        const node = props.report.nodesByName[key];
        if (!node || !subtreeMatches(key)) return;
        const rowId = `${prefix}:${pathKey}`;
        const isCycleStop = ancestors.has(key);
        const visibleChildren = isCycleStop ? [] : node.childrenNames.filter((ch) => subtreeMatches(ch));
        rows.push({
          rowId,
          node,
          depth,
          hasChildren: visibleChildren.length > 0
        });
        if (isCycleStop || !normalizedQuery.value && collapsedSet.value.has(rowId)) return;
        const nextAncestors = new Set(ancestors);
        nextAncestors.add(key);
        for (const ch of visibleChildren) {
          walk(ch, depth + 1, `${pathKey}>${ch}`, nextAncestors);
        }
      }
      for (const rk of rootKeys) {
        walk(rk, 0, rk, /* @__PURE__ */ new Set());
      }
      return rows;
    }
    const visibleRows = computed(() => [
      ...buildRows(props.report.unreachableNames, "u"),
      ...buildRows(props.report.partialRoots, "p"),
      ...buildRows(props.report.strictRoots, "s")
    ]);
    const selectedTargetNode = computed(
      () => selectedTargetKey.value ? props.report.nodesByName[selectedTargetKey.value] ?? null : null
    );
    function toggleCollapse(rowId) {
      const next = new Set(collapsedSet.value);
      if (next.has(rowId)) next.delete(rowId);
      else next.add(rowId);
      collapsedSet.value = next;
    }
    function onConfirm() {
      const target = selectedTargetNode.value;
      if (!target || target.key === props.excludeKey) return;
      emit("confirm", target.displayName);
      emit("update:modelValue", false);
    }
    function onSelectRow(key) {
      if (key === props.excludeKey) return;
      selectedTargetKey.value = key;
    }
    function onDoubleClickRow(key) {
      if (key === props.excludeKey) return;
      selectedTargetKey.value = key;
      onConfirm();
    }
    const __returned__ = { props, emit, t, search, selectedTargetKey, collapsedSet, normalizedQuery, nodeMatches, subtreeMatches, buildRows, visibleRows, selectedTargetNode, toggleCollapse, onConfirm, onSelectRow, onDoubleClickRow };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$5 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_2$5 = { class: "text-caption text-grey-7" };
const _hoisted_3$5 = {
  key: 0,
  class: "text-center text-grey-6 q-pa-md text-caption"
};
const _hoisted_4$5 = ["onClick", "onDblclick"];
const _hoisted_5$5 = {
  key: 1,
  class: "picker-caret-spacer"
};
const _hoisted_6$5 = {
  key: 2,
  class: "text-caption text-grey-6 q-ml-xs ellipsis"
};
const _hoisted_7$5 = { class: "picker-count-pill" };
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    "model-value": $props.modelValue,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.emit("update:modelValue", $event))
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "category-picker-card column no-wrap" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "q-pb-xs" }, {
            default: withCtx(() => [
              createBaseVNode("div", _hoisted_1$5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.mergeDialogTitle")), 1),
              createBaseVNode("div", _hoisted_2$5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.mergePickerSubtitle", { source: $props.sourceDisplayName })), 1)
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "q-py-xs" }, {
            default: withCtx(() => [
              createVNode(QInput, {
                modelValue: $setup.search,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.search = $event),
                dense: "",
                outlined: "",
                clearable: "",
                autofocus: "",
                placeholder: $setup.t("diachronicViews.synchronicOrganizer.searchPlaceholder")
              }, {
                prepend: withCtx(() => [
                  createVNode(QIcon, {
                    name: "mdi-magnify",
                    size: "16px"
                  })
                ]),
                _: 1
              }, 8, ["modelValue", "placeholder"])
            ]),
            _: 1
          }),
          createVNode(QCardSection, { class: "picker-tree-body col q-pt-xs q-pb-sm" }, {
            default: withCtx(() => [
              $setup.visibleRows.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_3$5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noMatchingCategories")), 1)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList($setup.visibleRows, (row) => {
                return openBlock(), createElementBlock("div", {
                  key: row.rowId,
                  class: normalizeClass(["picker-row row items-center no-wrap", {
                    selected: $setup.selectedTargetKey === row.node.key,
                    disabled: row.node.key === $props.excludeKey
                  }]),
                  style: normalizeStyle({ paddingLeft: `${8 + row.depth * 16}px` }),
                  onClick: ($event) => $setup.onSelectRow(row.node.key),
                  onDblclick: ($event) => $setup.onDoubleClickRow(row.node.key)
                }, [
                  row.hasChildren ? (openBlock(), createBlock(QIcon, {
                    key: 0,
                    name: $setup.collapsedSet.has(row.rowId) ? "mdi-chevron-right" : "mdi-chevron-down",
                    size: "14px",
                    class: "picker-caret q-mr-xs",
                    onClick: withModifiers(($event) => $setup.toggleCollapse(row.rowId), ["stop"])
                  }, null, 8, ["name", "onClick"])) : (openBlock(), createElementBlock("span", _hoisted_5$5)),
                  createVNode(QIcon, {
                    name: "mdi-alpha-s-box",
                    size: "14px",
                    class: "q-mr-xs text-grey-8"
                  }),
                  createBaseVNode("span", {
                    class: "ellipsis picker-label",
                    style: normalizeStyle({ backgroundColor: row.node.color || "transparent" })
                  }, toDisplayString(row.node.displayName), 5),
                  row.node.isContextualized && row.node.parents.length === 1 ? (openBlock(), createElementBlock("span", _hoisted_6$5, " (" + toDisplayString(row.node.parents[0].name) + ") ", 1)) : createCommentVNode("", true),
                  createVNode(QSpace),
                  createBaseVNode("span", _hoisted_7$5, toDisplayString(row.node.instanceCount), 1)
                ], 46, _hoisted_4$5);
              }), 128))
            ]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QCardActions, {
            align: "right",
            class: "q-px-md q-py-sm"
          }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                flat: "",
                "no-caps": "",
                color: "grey-8",
                label: $setup.t("diachronicViews.synchronicOrganizer.cancelAction"),
                onClick: _cache[1] || (_cache[1] = ($event) => $setup.emit("update:modelValue", false))
              }, null, 8, ["label"]),
              createVNode(QBtn, {
                unelevated: "",
                "no-caps": "",
                color: "primary",
                icon: "mdi-merge",
                disable: !$setup.selectedTargetNode,
                label: $setup.t("diachronicViews.synchronicOrganizer.mergeAction"),
                onClick: $setup.onConfirm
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
const SynchronicCategoryPickerDialog = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6], ["__scopeId", "data-v-ecf04d10"], ["__file", "SynchronicCategoryPickerDialog.vue"]]);
const MAX_VISIBLE = 5;
const svgWidth = 560;
const nodeW$1 = 148;
const nodeH$1 = 26;
const rowGap$1 = 8;
const padY$1 = 24;
const leftX = 12;
const centerX = 206;
const rightX = 400;
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicContextMiniGraph"
  },
  __name: "SynchronicContextMiniGraph",
  props: {
    node: {},
    notation: { default: "uml" }
  },
  emits: ["selectCategory"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const rawParentEntries = computed(() => {
      const entries = [];
      if (props.node.rootCount > 0) {
        entries.push({
          id: "__root__",
          key: "",
          label: `[${t("diachronicViews.synchronicOrganizer.rootBadge")}]`,
          count: props.node.rootCount,
          isRootPlaceholder: true
        });
      }
      for (const p of props.node.parents) {
        entries.push({
          id: p.name,
          key: p.name,
          label: p.name,
          count: p.count,
          isRootPlaceholder: false
        });
      }
      return entries;
    });
    const visibleParentEntries = computed(() => rawParentEntries.value.slice(0, MAX_VISIBLE));
    const hiddenParentsCount = computed(() => Math.max(0, rawParentEntries.value.length - MAX_VISIBLE));
    const rawChildEntries = computed(() => {
      const entries = [];
      const leafCount = props.node.instances.filter((i) => i.childrenGenericNames.length === 0).length;
      if (leafCount > 0) {
        entries.push({
          id: "__leaf__",
          key: "",
          label: "",
          count: leafCount,
          isLeafPlaceholder: true,
          abstractionType: ""
        });
      }
      const childCounts = /* @__PURE__ */ new Map();
      const childAbsCounts = /* @__PURE__ */ new Map();
      for (const inst of props.node.instances) {
        for (const ch of inst.childrenGenericNames) {
          childCounts.set(ch, (childCounts.get(ch) ?? 0) + 1);
          const acc = childAbsCounts.get(ch) ?? { agg: 0, spec: 0 };
          if (inst.abstractionType === "aggregation") acc.agg++;
          else if (inst.abstractionType === "specialization") acc.spec++;
          childAbsCounts.set(ch, acc);
        }
      }
      const sortedChildren = [...props.node.childrenNames].sort(
        (a, b) => (childCounts.get(b) ?? 0) - (childCounts.get(a) ?? 0) || a.localeCompare(b)
      );
      for (const name of sortedChildren) {
        const abs = childAbsCounts.get(name);
        let abstractionType = "";
        if (abs && (abs.agg > 0 || abs.spec > 0)) {
          abstractionType = abs.agg >= abs.spec ? "aggregation" : "specialization";
        }
        entries.push({
          id: name,
          key: name,
          label: name,
          count: childCounts.get(name) ?? 0,
          isLeafPlaceholder: false,
          abstractionType
        });
      }
      return entries;
    });
    const visibleChildEntries = computed(() => rawChildEntries.value.slice(0, MAX_VISIBLE));
    const hiddenChildrenCount = computed(() => Math.max(0, rawChildEntries.value.length - MAX_VISIBLE));
    const maxRows = computed(
      () => Math.max(1, visibleParentEntries.value.length, visibleChildEntries.value.length)
    );
    const svgHeight = computed(() => {
      const contentH = maxRows.value * nodeH$1 + Math.max(0, maxRows.value - 1) * rowGap$1;
      const extraBottom = hiddenParentsCount.value > 0 || hiddenChildrenCount.value > 0 ? 18 : 0;
      return Math.max(96, padY$1 * 2 + contentH + extraBottom);
    });
    const centerY = computed(() => Math.round((svgHeight.value - nodeH$1) / 2));
    function columnY(index, count) {
      const colH = count * nodeH$1 + Math.max(0, count - 1) * rowGap$1;
      const startY = Math.round((svgHeight.value - colH) / 2);
      return startY + index * (nodeH$1 + rowGap$1);
    }
    const leftChildNodes = computed(
      () => visibleChildEntries.value.map((entry, idx) => ({
        ...entry,
        x: leftX,
        y: columnY(idx, visibleChildEntries.value.length)
      }))
    );
    const rightParentNodes = computed(
      () => visibleParentEntries.value.map((entry, idx) => ({
        ...entry,
        x: rightX,
        y: columnY(idx, visibleParentEntries.value.length)
      }))
    );
    const activeNotation = computed(() => props.notation ?? "uml");
    const hasAbstractionConflict = computed(
      () => props.node.issues.some((i) => i.type === "abstraction_conflict")
    );
    const hasCycle = computed(
      () => props.node.issues.some((i) => i.type === "cycle")
    );
    const leftRelations = computed(() => {
      const paths = [];
      const markers = [];
      const counts = [];
      const cy = centerY.value + nodeH$1 / 2;
      const childRight = leftX + nodeW$1;
      const spineX = Math.round(childRight + (centerX - childRight) * 0.52);
      const leafPlaceholder = leftChildNodes.value.find((c) => c.isLeafPlaceholder);
      const realChildren = leftChildNodes.value.filter((c) => !c.isLeafPlaceholder);
      if (leafPlaceholder) {
        const ly = leafPlaceholder.y + nodeH$1 / 2;
        const leafSpineX = spineX - 10;
        paths.push({
          d: `M ${childRight} ${ly} L ${leafSpineX} ${ly} L ${leafSpineX} ${cy} L ${centerX} ${cy}`,
          cls: "edge-dashed-leaf"
        });
        counts.push({
          id: leafPlaceholder.id,
          x: Math.round((childRight + leafSpineX) / 2),
          y: ly - 4,
          text: `${leafPlaceholder.count}×`
        });
      }
      if (realChildren.length === 0) {
        return { paths, markers, counts };
      }
      const errCls = hasAbstractionConflict.value ? "edge-error" : "";
      const mkErrCls = hasAbstractionConflict.value ? "marker-error" : "";
      const distinctTypes = new Set(realChildren.map((c) => c.abstractionType));
      const uniformType = distinctTypes.size === 1 ? realChildren[0].abstractionType : "";
      const markerScale = 0.85;
      if (activeNotation.value === "historic" && uniformType === "specialization" && !hasAbstractionConflict.value) {
        for (const ch of realChildren) {
          const sy = ch.y + nodeH$1 / 2;
          const angle = Math.atan2(cy - sy, centerX - childRight);
          const mk = buildMarkerGeometry("solid-triangle", centerX, cy, angle, markerScale);
          paths.push({
            d: `M ${childRight} ${sy} L ${mk.backX} ${mk.backY}`,
            cls: errCls
          });
          markers.push({
            kind: "solid-triangle",
            points: mk.marker.points,
            cls: mkErrCls
          });
          counts.push({
            id: ch.id,
            x: Math.round(childRight + (centerX - childRight) * 0.36),
            y: Math.round(sy + (cy - sy) * 0.36) - 4,
            text: `${ch.count}×`
          });
        }
        return { paths, markers, counts };
      }
      if (activeNotation.value === "historic" && uniformType === "aggregation" && !hasAbstractionConflict.value) {
        paths.push({ d: `M ${centerX} ${cy} L ${spineX} ${cy}`, cls: errCls });
        if (realChildren.length > 1) {
          const minY = Math.min(cy, ...realChildren.map((c) => c.y + nodeH$1 / 2));
          const maxY = Math.max(cy, ...realChildren.map((c) => c.y + nodeH$1 / 2));
          paths.push({ d: `M ${spineX} ${minY} L ${spineX} ${maxY}`, cls: errCls });
        }
        for (const ch of realChildren) {
          const sy = ch.y + nodeH$1 / 2;
          const mk = buildMarkerGeometry("solid-triangle", childRight, sy, Math.PI, markerScale);
          paths.push({ d: `M ${spineX} ${sy} L ${mk.backX} ${mk.backY}`, cls: errCls });
          markers.push({ kind: "solid-triangle", points: mk.marker.points, cls: mkErrCls });
          counts.push({
            id: ch.id,
            x: Math.round((mk.backX + spineX) / 2),
            y: sy - 4,
            text: `${ch.count}×`
          });
        }
        return { paths, markers, counts };
      }
      let stemEndX = centerX;
      if (activeNotation.value === "uml" && (uniformType === "aggregation" || uniformType === "specialization")) {
        const kind = uniformType === "aggregation" ? "hollow-diamond" : "hollow-triangle";
        const mk = buildMarkerGeometry(kind, centerX, cy, 0, markerScale);
        stemEndX = mk.backX;
        markers.push({ kind, points: mk.marker.points, cls: mkErrCls });
      }
      for (const ch of realChildren) {
        const sy = ch.y + nodeH$1 / 2;
        paths.push({ d: `M ${childRight} ${sy} L ${spineX} ${sy}`, cls: errCls });
        counts.push({
          id: ch.id,
          x: Math.round((childRight + spineX) / 2),
          y: sy - 4,
          text: `${ch.count}×`
        });
      }
      if (realChildren.length > 1) {
        const minY = Math.min(cy, ...realChildren.map((c) => c.y + nodeH$1 / 2));
        const maxY = Math.max(cy, ...realChildren.map((c) => c.y + nodeH$1 / 2));
        paths.push({ d: `M ${spineX} ${minY} L ${spineX} ${maxY}`, cls: errCls });
      }
      paths.push({ d: `M ${spineX} ${cy} L ${stemEndX} ${cy}`, cls: errCls });
      return { paths, markers, counts };
    });
    const rightRelations = computed(() => {
      const paths = [];
      const counts = [];
      if (rightParentNodes.value.length === 0) return { paths, counts };
      const startX = centerX + nodeW$1;
      const cy = centerY.value + nodeH$1 / 2;
      const spineX = Math.round(startX + (rightX - startX) * 0.48);
      const isMultiParent = rightParentNodes.value.length > 1;
      for (const p of rightParentNodes.value) {
        const py = p.y + nodeH$1 / 2;
        const cls = p.isRootPlaceholder ? "edge-dashed" : isMultiParent ? "edge-warning" : "";
        paths.push({
          d: `M ${startX} ${cy} L ${spineX} ${cy} L ${spineX} ${py} L ${rightX} ${py}`,
          cls
        });
        counts.push({
          id: p.id,
          x: Math.round((spineX + rightX) / 2),
          y: py - 4,
          text: `${p.count}×`
        });
      }
      return { paths, counts };
    });
    const centerSeverityClass = computed(() => {
      if (props.node.maxSeverity === "error") return "rect-severity-error";
      if (props.node.maxSeverity === "warning") return "rect-severity-warning";
      if (props.node.maxSeverity === "info") return "rect-severity-info";
      return "rect-severity-clean";
    });
    function truncate(text, maxLen) {
      if (!text) return "";
      return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
    }
    const __returned__ = { props, emit, t, MAX_VISIBLE, svgWidth, nodeW: nodeW$1, nodeH: nodeH$1, rowGap: rowGap$1, padY: padY$1, leftX, centerX, rightX, rawParentEntries, visibleParentEntries, hiddenParentsCount, rawChildEntries, visibleChildEntries, hiddenChildrenCount, maxRows, svgHeight, centerY, columnY, leftChildNodes, rightParentNodes, activeNotation, hasAbstractionConflict, hasCycle, leftRelations, rightRelations, centerSeverityClass, truncate };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$4 = { class: "context-mini-graph-wrapper" };
const _hoisted_2$4 = { class: "row items-center justify-between q-mb-xs" };
const _hoisted_3$4 = { class: "mini-graph-caption" };
const _hoisted_4$4 = { class: "mini-graph-legend row items-center q-gutter-xs" };
const _hoisted_5$4 = { class: "legend-item row items-center no-wrap" };
const _hoisted_6$4 = { class: "legend-item row items-center no-wrap" };
const _hoisted_7$4 = { class: "legend-item row items-center no-wrap" };
const _hoisted_8$4 = { class: "legend-item row items-center no-wrap" };
const _hoisted_9$3 = { class: "context-mini-graph-scroll" };
const _hoisted_10$3 = ["height", "viewBox", "aria-label"];
const _hoisted_11$3 = ["d"];
const _hoisted_12$3 = ["points"];
const _hoisted_13$2 = ["x", "y"];
const _hoisted_14$2 = ["d"];
const _hoisted_15$2 = ["x", "y"];
const _hoisted_16$2 = { key: 0 };
const _hoisted_17$2 = ["d"];
const _hoisted_18$2 = ["x", "y"];
const _hoisted_19$2 = ["onClick"];
const _hoisted_20$2 = ["x", "y"];
const _hoisted_21$2 = ["x", "y"];
const _hoisted_22$2 = ["x", "y"];
const _hoisted_23$2 = { class: "graph-node-center" };
const _hoisted_24$2 = ["y"];
const _hoisted_25$2 = ["x", "y"];
const _hoisted_26$2 = ["onClick"];
const _hoisted_27$2 = ["x", "y"];
const _hoisted_28$2 = ["x", "y"];
const _hoisted_29$2 = ["x", "y"];
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$4, [
    createBaseVNode("div", _hoisted_2$4, [
      createBaseVNode("span", _hoisted_3$4, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.contextGraphTitle")), 1),
      createBaseVNode("span", _hoisted_4$4, [
        $setup.activeNotation === "uml" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("span", _hoisted_5$4, [
            _cache[0] || (_cache[0] = createBaseVNode("svg", {
              width: "20",
              height: "10",
              viewBox: "0 0 20 10",
              class: "q-mr-xs"
            }, [
              createBaseVNode("line", {
                x1: "0",
                y1: "5",
                x2: "8",
                y2: "5",
                stroke: "#475569",
                "stroke-width": "1.3"
              }),
              createBaseVNode("polygon", {
                points: "19,5 13.5,1.2 8,5 13.5,8.8",
                fill: "#fff",
                stroke: "#475569",
                "stroke-width": "1.2"
              })
            ], -1)),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.legendAggregation")), 1)
          ]),
          createBaseVNode("span", _hoisted_6$4, [
            _cache[1] || (_cache[1] = createBaseVNode("svg", {
              width: "18",
              height: "10",
              viewBox: "0 0 18 10",
              class: "q-mr-xs"
            }, [
              createBaseVNode("line", {
                x1: "0",
                y1: "5",
                x2: "8",
                y2: "5",
                stroke: "#475569",
                "stroke-width": "1.3"
              }),
              createBaseVNode("polygon", {
                points: "17,5 8,1.2 8,8.8",
                fill: "#fff",
                stroke: "#475569",
                "stroke-width": "1.2"
              })
            ], -1)),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.legendSpecialization")), 1)
          ])
        ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("span", _hoisted_7$4, [
            _cache[2] || (_cache[2] = createBaseVNode("svg", {
              width: "20",
              height: "10",
              viewBox: "0 0 20 10",
              class: "q-mr-xs"
            }, [
              createBaseVNode("line", {
                x1: "7",
                y1: "5",
                x2: "19",
                y2: "5",
                stroke: "#475569",
                "stroke-width": "1.3"
              }),
              createBaseVNode("line", {
                x1: "13",
                y1: "1.5",
                x2: "13",
                y2: "8.5",
                stroke: "#475569",
                "stroke-width": "1.3"
              }),
              createBaseVNode("polygon", {
                points: "1,5 8,1.8 8,8.2",
                fill: "#475569"
              })
            ], -1)),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.legendAggregation")), 1)
          ]),
          createBaseVNode("span", _hoisted_8$4, [
            _cache[3] || (_cache[3] = createBaseVNode("svg", {
              width: "18",
              height: "10",
              viewBox: "0 0 18 10",
              class: "q-mr-xs"
            }, [
              createBaseVNode("line", {
                x1: "1",
                y1: "5",
                x2: "11",
                y2: "5",
                stroke: "#475569",
                "stroke-width": "1.3"
              }),
              createBaseVNode("polygon", {
                points: "17,5 10,1.8 10,8.2",
                fill: "#475569"
              })
            ], -1)),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.legendSpecialization")), 1)
          ])
        ], 64))
      ])
    ]),
    createBaseVNode("div", _hoisted_9$3, [
      (openBlock(), createElementBlock("svg", {
        class: "context-mini-graph-svg",
        width: $setup.svgWidth,
        height: $setup.svgHeight,
        viewBox: `0 0 ${$setup.svgWidth} ${$setup.svgHeight}`,
        role: "img",
        "aria-label": $props.node.displayName
      }, [
        createBaseVNode("g", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.leftRelations.paths, (seg, idx) => {
            return openBlock(), createElementBlock("path", {
              key: `lpath-${idx}`,
              d: seg.d,
              class: normalizeClass(["graph-edge", seg.cls])
            }, null, 10, _hoisted_11$3);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.leftRelations.markers, (mk, idx) => {
            return openBlock(), createElementBlock("polygon", {
              key: `lmk-${idx}`,
              points: mk.points,
              class: normalizeClass([
                mk.kind === "solid-triangle" ? "relation-shape-solid" : "relation-shape",
                mk.cls
              ])
            }, null, 10, _hoisted_12$3);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.leftRelations.counts, (lbl) => {
            return openBlock(), createElementBlock("text", {
              key: `lcnt-${lbl.id}`,
              x: lbl.x,
              y: lbl.y,
              class: "edge-count-label",
              "text-anchor": "middle"
            }, toDisplayString(lbl.text), 9, _hoisted_13$2);
          }), 128))
        ]),
        createBaseVNode("g", null, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.rightRelations.paths, (seg, idx) => {
            return openBlock(), createElementBlock("path", {
              key: `rpath-${idx}`,
              d: seg.d,
              class: normalizeClass(["graph-edge", seg.cls])
            }, null, 10, _hoisted_14$2);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.rightRelations.counts, (lbl) => {
            return openBlock(), createElementBlock("text", {
              key: `rcnt-${lbl.id}`,
              x: lbl.x,
              y: lbl.y,
              class: "edge-count-label",
              "text-anchor": "middle"
            }, toDisplayString(lbl.text), 9, _hoisted_15$2);
          }), 128))
        ]),
        $setup.hasCycle ? (openBlock(), createElementBlock("g", _hoisted_16$2, [
          createBaseVNode("path", {
            d: `M ${$setup.centerX + $setup.nodeW / 2} ${$setup.centerY} C ${$setup.centerX + $setup.nodeW / 2} ${Math.max(4, $setup.centerY - 34)}, ${$setup.centerX - 46} ${Math.max(4, $setup.centerY - 34)}, ${$setup.centerX} ${$setup.centerY + 6}`,
            class: "graph-edge edge-cycle"
          }, null, 8, _hoisted_17$2),
          createBaseVNode("text", {
            x: $setup.centerX - 20,
            y: Math.max(12, $setup.centerY - 14),
            class: "cycle-label",
            "text-anchor": "end"
          }, " ↺ cycle ", 8, _hoisted_18$2)
        ])) : createCommentVNode("", true),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.leftChildNodes, (ch) => {
          return openBlock(), createElementBlock("g", {
            key: `node-ch-${ch.id}`,
            class: normalizeClass(ch.isLeafPlaceholder ? "graph-node-static" : "graph-node-clickable"),
            onClick: ($event) => !ch.isLeafPlaceholder && $setup.emit("selectCategory", ch.key)
          }, [
            createBaseVNode("rect", {
              x: ch.x,
              y: ch.y,
              width: $setup.nodeW,
              height: $setup.nodeH,
              rx: "4",
              class: normalizeClass(["node-rect", ch.isLeafPlaceholder ? "rect-leaf-placeholder" : "rect-child"])
            }, null, 10, _hoisted_20$2),
            !ch.isLeafPlaceholder ? (openBlock(), createElementBlock("text", {
              key: 0,
              x: ch.x + $setup.nodeW / 2,
              y: ch.y + $setup.nodeH / 2 + 4,
              class: "node-text",
              "text-anchor": "middle"
            }, toDisplayString($setup.truncate(ch.label, 20)), 9, _hoisted_21$2)) : createCommentVNode("", true),
            createBaseVNode("title", null, toDisplayString(ch.isLeafPlaceholder ? `${$setup.t("diachronicViews.synchronicOrganizer.leafNodeLabel")} (${ch.count}×)` : `${ch.label} (${ch.count}×)`), 1)
          ], 10, _hoisted_19$2);
        }), 128)),
        $setup.hiddenChildrenCount > 0 ? (openBlock(), createElementBlock("text", {
          key: 1,
          x: $setup.leftX + $setup.nodeW / 2,
          y: $setup.svgHeight - 6,
          class: "overflow-label",
          "text-anchor": "middle"
        }, " +" + toDisplayString($setup.hiddenChildrenCount) + " " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.moreLabel")), 9, _hoisted_22$2)) : createCommentVNode("", true),
        createBaseVNode("g", _hoisted_23$2, [
          createBaseVNode("rect", {
            x: $setup.centerX,
            y: $setup.centerY,
            width: $setup.nodeW,
            height: $setup.nodeH,
            rx: "5",
            class: normalizeClass(["node-rect rect-center", $setup.centerSeverityClass]),
            style: normalizeStyle($props.node.color ? { fill: $props.node.color } : void 0)
          }, null, 14, _hoisted_24$2),
          createBaseVNode("text", {
            x: $setup.centerX + $setup.nodeW / 2,
            y: $setup.centerY + $setup.nodeH / 2 + 4,
            class: "node-text node-text-center",
            "text-anchor": "middle"
          }, toDisplayString($setup.truncate($props.node.displayName, 20)), 9, _hoisted_25$2),
          createBaseVNode("title", null, toDisplayString($props.node.displayName), 1)
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.rightParentNodes, (p) => {
          return openBlock(), createElementBlock("g", {
            key: `node-p-${p.id}`,
            class: normalizeClass(p.isRootPlaceholder ? "graph-node-static" : "graph-node-clickable"),
            onClick: ($event) => !p.isRootPlaceholder && $setup.emit("selectCategory", p.key)
          }, [
            createBaseVNode("rect", {
              x: p.x,
              y: p.y,
              width: $setup.nodeW,
              height: $setup.nodeH,
              rx: "4",
              class: normalizeClass(["node-rect", p.isRootPlaceholder ? "rect-root-placeholder" : "rect-neighbor"])
            }, null, 10, _hoisted_27$2),
            createBaseVNode("text", {
              x: p.x + $setup.nodeW / 2,
              y: p.y + $setup.nodeH / 2 + 4,
              class: normalizeClass(["node-text", { "text-root-placeholder": p.isRootPlaceholder }]),
              "text-anchor": "middle"
            }, toDisplayString($setup.truncate(p.label, 20)), 11, _hoisted_28$2),
            createBaseVNode("title", null, toDisplayString(p.label) + " (" + toDisplayString(p.count) + "×)", 1)
          ], 10, _hoisted_26$2);
        }), 128)),
        $setup.hiddenParentsCount > 0 ? (openBlock(), createElementBlock("text", {
          key: 2,
          x: $setup.rightX + $setup.nodeW / 2,
          y: $setup.svgHeight - 6,
          class: "overflow-label",
          "text-anchor": "middle"
        }, " +" + toDisplayString($setup.hiddenParentsCount) + " " + toDisplayString($setup.t("diachronicViews.synchronicOrganizer.moreLabel")), 9, _hoisted_29$2)) : createCommentVNode("", true)
      ], 8, _hoisted_10$3))
    ])
  ]);
}
const SynchronicContextMiniGraph = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5], ["__scopeId", "data-v-157436b7"], ["__file", "SynchronicContextMiniGraph.vue"]]);
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicIssueDiagram"
  },
  __name: "SynchronicIssueDiagram",
  props: {
    issue: {},
    displayName: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const cycleA = computed(() => props.issue.details.cyclePath?.[0] ?? props.displayName);
    const cycleB = computed(() => props.issue.details.cyclePath?.[1] ?? "…");
    const firstAbsType = computed(() => props.issue.details.abstractionTypes?.[0] ?? "generic");
    const secondAbsType = computed(() => props.issue.details.abstractionTypes?.[1] ?? "specialization");
    const parentA = computed(() => props.issue.details.parents?.[0] ?? "Parent 1");
    const parentB = computed(() => props.issue.details.parents?.[1] ?? "Parent 2");
    const firstPeer = computed(() => props.issue.details.nearDuplicatePeers?.[0] ?? "…");
    const firstColor = computed(() => props.issue.details.colors?.[0] ?? "");
    const secondColor = computed(() => props.issue.details.colors?.[1] ?? "");
    function typeSymbol(absType) {
      if (absType === "aggregation") return "◊";
      if (absType === "specialization") return "△";
      return "?";
    }
    function trunc(text, maxLen) {
      if (!text) return "";
      return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
    }
    const __returned__ = { props, cycleA, cycleB, firstAbsType, secondAbsType, parentA, parentB, firstPeer, firstColor, secondColor, typeSymbol, trunc };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$3 = { class: "issue-visual-diagram" };
const _hoisted_2$3 = {
  key: 0,
  class: "diagram-svg",
  width: "380",
  height: "72",
  viewBox: "0 0 380 72"
};
const _hoisted_3$3 = {
  x: "86",
  y: "45",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_4$3 = {
  x: "294",
  y: "45",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_5$3 = {
  key: 1,
  class: "diagram-svg",
  width: "464",
  height: "60",
  viewBox: "0 0 464 60"
};
const _hoisted_6$3 = {
  x: "51",
  y: "24",
  class: "sym sym-error",
  "text-anchor": "middle"
};
const _hoisted_7$3 = {
  x: "142",
  y: "34",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_8$3 = {
  x: "289",
  y: "24",
  class: "sym sym-error",
  "text-anchor": "middle"
};
const _hoisted_9$2 = {
  x: "380",
  y: "34",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_10$2 = {
  key: 2,
  class: "diagram-svg",
  width: "704",
  height: "78",
  viewBox: "0 0 704 78"
};
const _hoisted_11$2 = {
  x: "84",
  y: "43",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_12$2 = {
  x: "264",
  y: "25",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_13$1 = {
  x: "264",
  y: "61",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_14$1 = {
  x: "448",
  y: "25",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_15$1 = {
  x: "618",
  y: "25",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_16$1 = {
  x: "448",
  y: "61",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_17$1 = {
  x: "618",
  y: "61",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_18$1 = {
  key: 3,
  class: "diagram-svg",
  width: "704",
  height: "66",
  viewBox: "0 0 704 66"
};
const _hoisted_19$1 = {
  x: "84",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_20$1 = {
  x: "84",
  y: "55",
  class: "lbl-xs",
  "text-anchor": "middle"
};
const _hoisted_21$1 = {
  x: "446",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_22$1 = {
  x: "620",
  y: "31",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_23$1 = {
  x: "446",
  y: "55",
  class: "lbl-xs",
  "text-anchor": "middle"
};
const _hoisted_24$1 = {
  key: 4,
  class: "diagram-svg",
  width: "380",
  height: "54",
  viewBox: "0 0 380 54"
};
const _hoisted_25$1 = {
  x: "190",
  y: "21",
  class: "lbl-xs",
  "text-anchor": "middle"
};
const _hoisted_26$1 = {
  x: "294",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_27$1 = {
  key: 5,
  class: "diagram-svg",
  width: "416",
  height: "66",
  viewBox: "0 0 416 66"
};
const _hoisted_28$1 = {
  x: "134",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_29$1 = {
  x: "134",
  y: "55",
  class: "lbl-xs",
  "text-anchor": "middle"
};
const _hoisted_30$1 = {
  x: "330",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_31$1 = {
  x: "330",
  y: "55",
  class: "lbl-xs",
  "text-anchor": "middle"
};
const _hoisted_32$1 = {
  key: 6,
  class: "diagram-svg",
  width: "364",
  height: "54",
  viewBox: "0 0 364 54"
};
const _hoisted_33$1 = {
  x: "86",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_34$1 = {
  x: "278",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_35$1 = {
  key: 7,
  class: "diagram-svg",
  width: "364",
  height: "54",
  viewBox: "0 0 364 54"
};
const _hoisted_36$1 = {
  x: "86",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_37$1 = {
  x: "278",
  y: "31",
  class: "lbl",
  "text-anchor": "middle"
};
const _hoisted_38$1 = {
  key: 8,
  class: "diagram-svg",
  width: "364",
  height: "54",
  viewBox: "0 0 364 54"
};
const _hoisted_39$1 = {
  x: "86",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_40$1 = {
  key: 9,
  class: "diagram-svg",
  width: "380",
  height: "54",
  viewBox: "0 0 380 54"
};
const _hoisted_41$1 = {
  x: "86",
  y: "31",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
const _hoisted_42$1 = {
  key: 10,
  class: "diagram-svg",
  width: "172",
  height: "50",
  viewBox: "0 0 172 50"
};
const _hoisted_43$1 = {
  x: "86",
  y: "29",
  class: "lbl lbl-bold",
  "text-anchor": "middle"
};
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$3, [
    $props.issue.type === "cycle" ? (openBlock(), createElementBlock("svg", _hoisted_2$3, [
      _cache[0] || (_cache[0] = createBaseVNode("rect", {
        x: "12",
        y: "28",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_3$3, toDisplayString($setup.trunc($setup.cycleA, 18)), 1),
      _cache[1] || (_cache[1] = createBaseVNode("line", {
        x1: "160",
        y1: "41",
        x2: "218",
        y2: "41",
        class: "line line-error"
      }, null, -1)),
      _cache[2] || (_cache[2] = createBaseVNode("polygon", {
        points: "220,41 213,37 213,45",
        class: "arrow-error"
      }, null, -1)),
      _cache[3] || (_cache[3] = createBaseVNode("rect", {
        x: "220",
        y: "28",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_4$3, toDisplayString($setup.trunc($setup.cycleB, 18)), 1),
      _cache[4] || (_cache[4] = createBaseVNode("path", {
        d: "M 294 28 C 294 4, 86 4, 86 28",
        class: "line line-error line-dashed"
      }, null, -1)),
      _cache[5] || (_cache[5] = createBaseVNode("polygon", {
        points: "86,28 82,21 90,21",
        class: "arrow-error"
      }, null, -1))
    ])) : $props.issue.type === "abstraction_conflict" ? (openBlock(), createElementBlock("svg", _hoisted_5$3, [
      _cache[6] || (_cache[6] = createBaseVNode("rect", {
        x: "10",
        y: "20",
        width: "24",
        height: "20",
        rx: "3",
        class: "box box-muted"
      }, null, -1)),
      _cache[7] || (_cache[7] = createBaseVNode("text", {
        x: "22",
        y: "34",
        class: "lbl-sm",
        "text-anchor": "middle"
      }, "…", -1)),
      _cache[8] || (_cache[8] = createBaseVNode("line", {
        x1: "34",
        y1: "30",
        x2: "68",
        y2: "30",
        class: "line line-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_6$3, toDisplayString($setup.typeSymbol($setup.firstAbsType)), 1),
      _cache[9] || (_cache[9] = createBaseVNode("rect", {
        x: "68",
        y: "17",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_7$3, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[10] || (_cache[10] = createBaseVNode("text", {
        x: "232",
        y: "35",
        class: "sym sym-error",
        "text-anchor": "middle"
      }, "≠", -1)),
      _cache[11] || (_cache[11] = createBaseVNode("rect", {
        x: "248",
        y: "20",
        width: "24",
        height: "20",
        rx: "3",
        class: "box box-muted"
      }, null, -1)),
      _cache[12] || (_cache[12] = createBaseVNode("text", {
        x: "260",
        y: "34",
        class: "lbl-sm",
        "text-anchor": "middle"
      }, "…", -1)),
      _cache[13] || (_cache[13] = createBaseVNode("line", {
        x1: "272",
        y1: "30",
        x2: "306",
        y2: "30",
        class: "line line-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_8$3, toDisplayString($setup.typeSymbol($setup.secondAbsType)), 1),
      _cache[14] || (_cache[14] = createBaseVNode("rect", {
        x: "306",
        y: "17",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-error"
      }, null, -1)),
      createBaseVNode("text", _hoisted_9$2, toDisplayString($setup.trunc($props.displayName, 18)), 1)
    ])) : $props.issue.type === "multi_parent" ? (openBlock(), createElementBlock("svg", _hoisted_10$2, [
      _cache[15] || (_cache[15] = createBaseVNode("rect", {
        x: "10",
        y: "26",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_11$2, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[16] || (_cache[16] = createBaseVNode("line", {
        x1: "158",
        y1: "36",
        x2: "190",
        y2: "21",
        class: "line line-warn"
      }, null, -1)),
      _cache[17] || (_cache[17] = createBaseVNode("line", {
        x1: "158",
        y1: "42",
        x2: "190",
        y2: "57",
        class: "line line-warn"
      }, null, -1)),
      _cache[18] || (_cache[18] = createBaseVNode("rect", {
        x: "190",
        y: "8",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn"
      }, null, -1)),
      createBaseVNode("text", _hoisted_12$2, toDisplayString($setup.trunc($setup.parentA, 18)), 1),
      _cache[19] || (_cache[19] = createBaseVNode("rect", {
        x: "190",
        y: "44",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn"
      }, null, -1)),
      createBaseVNode("text", _hoisted_13$1, toDisplayString($setup.trunc($setup.parentB, 18)), 1),
      _cache[20] || (_cache[20] = createBaseVNode("text", {
        x: "356",
        y: "43",
        class: "sym sym-ok",
        "text-anchor": "middle"
      }, "⇒", -1)),
      _cache[21] || (_cache[21] = createBaseVNode("rect", {
        x: "374",
        y: "8",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-ok-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_14$1, toDisplayString($setup.trunc($props.displayName, 17)) + "/", 1),
      _cache[22] || (_cache[22] = createBaseVNode("line", {
        x1: "522",
        y1: "21",
        x2: "544",
        y2: "21",
        class: "line line-ok"
      }, null, -1)),
      _cache[23] || (_cache[23] = createBaseVNode("rect", {
        x: "544",
        y: "8",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-ok"
      }, null, -1)),
      createBaseVNode("text", _hoisted_15$1, toDisplayString($setup.trunc($setup.parentA, 18)), 1),
      _cache[24] || (_cache[24] = createBaseVNode("rect", {
        x: "374",
        y: "44",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-ok-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_16$1, toDisplayString($setup.trunc($props.displayName, 17)) + "/", 1),
      _cache[25] || (_cache[25] = createBaseVNode("line", {
        x1: "522",
        y1: "57",
        x2: "544",
        y2: "57",
        class: "line line-ok"
      }, null, -1)),
      _cache[26] || (_cache[26] = createBaseVNode("rect", {
        x: "544",
        y: "44",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-ok"
      }, null, -1)),
      createBaseVNode("text", _hoisted_17$1, toDisplayString($setup.trunc($setup.parentB, 18)), 1)
    ])) : $props.issue.type === "partial_root" ? (openBlock(), createElementBlock("svg", _hoisted_18$1, [
      _cache[27] || (_cache[27] = createBaseVNode("rect", {
        x: "10",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_19$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[28] || (_cache[28] = createBaseVNode("line", {
        x1: "158",
        y1: "27",
        x2: "184",
        y2: "27",
        class: "line line-warn line-dashed"
      }, null, -1)),
      _cache[29] || (_cache[29] = createBaseVNode("rect", {
        x: "184",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn line-dashed"
      }, null, -1)),
      _cache[30] || (_cache[30] = createBaseVNode("text", {
        x: "258",
        y: "31",
        class: "lbl",
        "text-anchor": "middle"
      }, "[Root]", -1)),
      createBaseVNode("text", _hoisted_20$1, toDisplayString($props.issue.details.rootCount ?? 0) + "×", 1),
      _cache[31] || (_cache[31] = createBaseVNode("text", {
        x: "352",
        y: "32",
        class: "sym sym-warn",
        "text-anchor": "middle"
      }, "/", -1)),
      _cache[32] || (_cache[32] = createBaseVNode("rect", {
        x: "372",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_21$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[33] || (_cache[33] = createBaseVNode("line", {
        x1: "520",
        y1: "27",
        x2: "546",
        y2: "27",
        class: "line line-warn"
      }, null, -1)),
      _cache[34] || (_cache[34] = createBaseVNode("rect", {
        x: "546",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn"
      }, null, -1)),
      createBaseVNode("text", _hoisted_22$1, toDisplayString($setup.trunc($setup.parentA, 18)), 1),
      createBaseVNode("text", _hoisted_23$1, toDisplayString(($props.issue.details.totalCount ?? 0) - ($props.issue.details.rootCount ?? 0)) + "× ", 1)
    ])) : $props.issue.type === "missing_descriptem" ? (openBlock(), createElementBlock("svg", _hoisted_24$1, [
      _cache[35] || (_cache[35] = createBaseVNode("rect", {
        x: "12",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn line-dashed"
      }, null, -1)),
      _cache[36] || (_cache[36] = createBaseVNode("text", {
        x: "86",
        y: "31",
        class: "lbl",
        "text-anchor": "middle"
      }, "“ ? ” (0)", -1)),
      _cache[37] || (_cache[37] = createBaseVNode("line", {
        x1: "160",
        y1: "27",
        x2: "220",
        y2: "27",
        class: "line line-warn line-dashed"
      }, null, -1)),
      createBaseVNode("text", _hoisted_25$1, toDisplayString($props.issue.details.missingDescriptemCount ?? 0), 1),
      _cache[38] || (_cache[38] = createBaseVNode("rect", {
        x: "220",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_26$1, toDisplayString($setup.trunc($props.displayName, 18)), 1)
    ])) : $props.issue.type === "dual_role" ? (openBlock(), createElementBlock("svg", _hoisted_27$1, [
      _cache[39] || (_cache[39] = createStaticVNode('<rect x="10" y="10" width="22" height="14" rx="3" class="box box-muted" data-v-34406603></rect><rect x="10" y="30" width="22" height="14" rx="3" class="box box-muted" data-v-34406603></rect><line x1="32" y1="17" x2="60" y2="27" class="line line-warn" data-v-34406603></line><line x1="32" y1="37" x2="60" y2="27" class="line line-warn" data-v-34406603></line><rect x="60" y="14" width="148" height="26" rx="4" class="box box-warn-fill" data-v-34406603></rect>', 5)),
      createBaseVNode("text", _hoisted_28$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      createBaseVNode("text", _hoisted_29$1, toDisplayString($props.issue.details.internalCount ?? 0) + "×", 1),
      _cache[40] || (_cache[40] = createBaseVNode("text", {
        x: "232",
        y: "32",
        class: "sym sym-warn",
        "text-anchor": "middle"
      }, "/", -1)),
      _cache[41] || (_cache[41] = createBaseVNode("rect", {
        x: "256",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn"
      }, null, -1)),
      createBaseVNode("text", _hoisted_30$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      createBaseVNode("text", _hoisted_31$1, toDisplayString($props.issue.details.leafCount ?? 0) + "× (leaf)", 1)
    ])) : $props.issue.type === "color_conflict" ? (openBlock(), createElementBlock("svg", _hoisted_32$1, [
      createBaseVNode("rect", {
        x: "12",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn",
        style: normalizeStyle({ fill: $setup.firstColor || "#ffffff" })
      }, null, 4),
      createBaseVNode("text", _hoisted_33$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[42] || (_cache[42] = createBaseVNode("text", {
        x: "182",
        y: "32",
        class: "sym sym-warn",
        "text-anchor": "middle"
      }, "≠", -1)),
      createBaseVNode("rect", {
        x: "204",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-warn",
        style: normalizeStyle({ fill: $setup.secondColor || "#ffffff" })
      }, null, 4),
      createBaseVNode("text", _hoisted_34$1, toDisplayString($setup.trunc($props.displayName, 18)), 1)
    ])) : $props.issue.type === "near_duplicate" ? (openBlock(), createElementBlock("svg", _hoisted_35$1, [
      _cache[43] || (_cache[43] = createBaseVNode("rect", {
        x: "12",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_36$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[44] || (_cache[44] = createBaseVNode("text", {
        x: "182",
        y: "32",
        class: "sym sym-info",
        "text-anchor": "middle"
      }, "≈", -1)),
      _cache[45] || (_cache[45] = createBaseVNode("rect", {
        x: "204",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info line-dashed"
      }, null, -1)),
      createBaseVNode("text", _hoisted_37$1, toDisplayString($setup.trunc($setup.firstPeer, 18)), 1)
    ])) : $props.issue.type === "default_name" ? (openBlock(), createElementBlock("svg", _hoisted_38$1, [
      _cache[46] || (_cache[46] = createBaseVNode("rect", {
        x: "12",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info line-dashed"
      }, null, -1)),
      createBaseVNode("text", _hoisted_39$1, toDisplayString($setup.trunc($props.displayName || "?", 18)), 1),
      _cache[47] || (_cache[47] = createBaseVNode("text", {
        x: "182",
        y: "32",
        class: "sym sym-info",
        "text-anchor": "middle"
      }, "→", -1)),
      _cache[48] || (_cache[48] = createBaseVNode("rect", {
        x: "204",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-ok"
      }, null, -1)),
      _cache[49] || (_cache[49] = createBaseVNode("text", {
        x: "278",
        y: "31",
        class: "lbl",
        "text-anchor": "middle"
      }, "…", -1))
    ])) : $props.issue.type === "no_parent" ? (openBlock(), createElementBlock("svg", _hoisted_40$1, [
      _cache[50] || (_cache[50] = createBaseVNode("rect", {
        x: "12",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_41$1, toDisplayString($setup.trunc($props.displayName, 18)), 1),
      _cache[51] || (_cache[51] = createBaseVNode("line", {
        x1: "160",
        y1: "27",
        x2: "220",
        y2: "27",
        class: "line line-info line-dashed"
      }, null, -1)),
      _cache[52] || (_cache[52] = createBaseVNode("rect", {
        x: "220",
        y: "14",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info line-dashed"
      }, null, -1)),
      _cache[53] || (_cache[53] = createBaseVNode("text", {
        x: "294",
        y: "31",
        class: "lbl",
        "text-anchor": "middle"
      }, "Parent ?", -1))
    ])) : $props.issue.type === "singleton" ? (openBlock(), createElementBlock("svg", _hoisted_42$1, [
      _cache[54] || (_cache[54] = createBaseVNode("rect", {
        x: "12",
        y: "12",
        width: "148",
        height: "26",
        rx: "4",
        class: "box box-info-fill"
      }, null, -1)),
      createBaseVNode("text", _hoisted_43$1, toDisplayString($setup.trunc($props.displayName, 14)) + " (1×)", 1)
    ])) : createCommentVNode("", true)
  ]);
}
const SynchronicIssueDiagram = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-34406603"], ["__file", "SynchronicIssueDiagram.vue"]]);
const nodeW = 148;
const nodeH = 26;
const colGap = 46;
const rowGap = 8;
const padX = 10;
const padY = 10;
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicMomentModelGraph"
  },
  __name: "SynchronicMomentModelGraph",
  props: {
    modelId: {},
    highlightedSscId: {},
    interviewId: { default: "" },
    modelRecords: { default: void 0 },
    notation: { default: "uml" }
  },
  emits: ["selectCategory"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const store = useProjectStore();
    const { t } = useDiachronicI18n();
    const wrapperRef = ref(null);
    const hoveredNode = ref(null);
    const tooltipPos = reactive({ x: 0, y: 0 });
    function resolveKey(ssc, byId) {
      const name = ssc.name || "";
      if (name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER) && ssc.parentId) {
        const parent = byId.get(ssc.parentId);
        if (parent) return `${name}${parent.name}`;
      }
      return name;
    }
    const graphLayout = computed(() => {
      if (!props.modelId) {
        return { nodes: [], relations: [], width: 320, height: 60 };
      }
      let roots = [];
      let maxDepth = 0;
      if (props.modelRecords && props.modelRecords.length > 0) {
        const byId = /* @__PURE__ */ new Map();
        const childrenMap = /* @__PURE__ */ new Map();
        for (const rec of props.modelRecords) {
          byId.set(rec.id, rec);
          if (rec.parentId) {
            const list = childrenMap.get(rec.parentId);
            if (list) list.push(rec);
            else childrenMap.set(rec.parentId, [rec]);
          }
        }
        for (const list of childrenMap.values()) {
          list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
        }
        const rootRecs = props.modelRecords.filter((r) => !r.parentId || !byId.has(r.parentId)).sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
        const visited = /* @__PURE__ */ new Set();
        const buildFromRec = (rec, depth) => {
          visited.add(rec.id);
          if (depth > maxDepth) maxDepth = depth;
          const kids = (childrenMap.get(rec.id) ?? []).filter((ch) => !visited.has(ch.id)).map((ch) => buildFromRec(ch, depth + 1));
          return {
            id: rec.id,
            name: rec.rawName || "",
            genericKey: rec.genericName,
            color: rec.color || "",
            abstractionType: rec.abstractionType || "",
            isRoot: rec.isRootInstance,
            isLeaf: kids.length === 0,
            descriptems: rec.descriptems.map((d) => d.text),
            children: kids
          };
        };
        roots = rootRecs.filter((r) => !visited.has(r.id)).map((r) => buildFromRec(r, 0));
      } else {
        const all = store.getSpecificSynchronicCategoriesByModel(props.modelId);
        if (!all.length) {
          return { nodes: [], relations: [], width: 320, height: 60 };
        }
        const interview = props.interviewId ? store.getInterview(props.interviewId) : null;
        const interviewText = interview?.text ?? "";
        const byId = /* @__PURE__ */ new Map();
        const childrenMap = /* @__PURE__ */ new Map();
        for (const ssc of all) {
          byId.set(ssc.id, ssc);
          if (ssc.parentId) {
            const list = childrenMap.get(ssc.parentId);
            if (list) list.push(ssc);
            else childrenMap.set(ssc.parentId, [ssc]);
          }
        }
        for (const list of childrenMap.values()) {
          list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
        }
        const rootSscs = all.filter((s) => !s.parentId || !byId.has(s.parentId)).sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
        const visited = /* @__PURE__ */ new Set();
        const buildNode = (ssc, depth) => {
          visited.add(ssc.id);
          if (depth > maxDepth) maxDepth = depth;
          const full = store.getSpecificSynchronicCategory(ssc.id);
          const rawDescs = full?.justification?.descriptems ?? [];
          const descriptems = rawDescs.map((d) => {
            const sliced = interviewText ? interviewText.slice(d.startIndex, d.endIndex).trim() : "";
            const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : "";
            return sliced || fallback || d.text || "";
          }).filter(Boolean);
          const kids = (childrenMap.get(ssc.id) ?? []).filter((ch) => !visited.has(ch.id)).map((ch) => buildNode(ch, depth + 1));
          return {
            id: ssc.id,
            name: ssc.name || "",
            genericKey: resolveKey(ssc, byId),
            color: ssc.color || "",
            abstractionType: ssc.abstractionType || "",
            isRoot: !ssc.parentId,
            isLeaf: kids.length === 0,
            descriptems,
            children: kids
          };
        };
        roots = rootSscs.filter((r) => !visited.has(r.id)).map((r) => buildNode(r, 0));
      }
      const nodes = [];
      const relations = [];
      const activeNotation = props.notation ?? "uml";
      let nextRow = 0;
      function buildRelationGroup(parent, parentX, parentY, childCenters) {
        const paths = [];
        const markers = [];
        const parentActive = parent.id === props.highlightedSscId;
        const anyActive = parentActive || childCenters.some((c) => c.ch.id === props.highlightedSscId);
        const absType = parent.abstractionType || "";
        const markerScale = 0.85;
        if (activeNotation === "historic" && absType === "specialization") {
          for (const item of childCenters) {
            const sx = item.x + nodeW;
            const sy = item.yCenter;
            const angle = Math.atan2(parentY - sy, parentX - sx);
            const mk = buildMarkerGeometry("solid-triangle", parentX, parentY, angle, markerScale);
            const isActive = parentActive || item.ch.id === props.highlightedSscId;
            paths.push({
              d: `M ${sx} ${sy} L ${mk.backX} ${mk.backY}`,
              active: isActive
            });
            markers.push({
              kind: "solid-triangle",
              points: mk.marker.points,
              active: isActive
            });
          }
          return { id: `rel-${parent.id}`, paths, markers };
        }
        const maxChildRight = Math.max(...childCenters.map((c) => c.x + nodeW));
        const spineX = Math.round(maxChildRight + (parentX - maxChildRight) * 0.48);
        if (activeNotation === "historic" && absType === "aggregation") {
          paths.push({
            d: `M ${parentX} ${parentY} L ${spineX} ${parentY}`,
            active: anyActive
          });
          if (childCenters.length > 1) {
            const minY = Math.min(parentY, ...childCenters.map((c) => c.yCenter));
            const maxY = Math.max(parentY, ...childCenters.map((c) => c.yCenter));
            paths.push({
              d: `M ${spineX} ${minY} L ${spineX} ${maxY}`,
              active: anyActive
            });
          }
          for (const item of childCenters) {
            const tipX = item.x + nodeW;
            const ty = item.yCenter;
            const mk = buildMarkerGeometry("solid-triangle", tipX, ty, Math.PI, markerScale);
            const isActive = parentActive || item.ch.id === props.highlightedSscId;
            paths.push({
              d: `M ${spineX} ${ty} L ${mk.backX} ${mk.backY}`,
              active: isActive
            });
            markers.push({
              kind: "solid-triangle",
              points: mk.marker.points,
              active: isActive
            });
          }
          return { id: `rel-${parent.id}`, paths, markers };
        }
        let stemEndX = parentX;
        if (activeNotation === "uml" && (absType === "aggregation" || absType === "specialization")) {
          const kind = absType === "aggregation" ? "hollow-diamond" : "hollow-triangle";
          const mk = buildMarkerGeometry(kind, parentX, parentY, 0, markerScale);
          stemEndX = mk.backX;
          markers.push({
            kind,
            points: mk.marker.points,
            active: anyActive
          });
        }
        for (const item of childCenters) {
          const sx = item.x + nodeW;
          const sy = item.yCenter;
          const isActive = parentActive || item.ch.id === props.highlightedSscId;
          paths.push({
            d: `M ${sx} ${sy} L ${spineX} ${sy}`,
            active: isActive
          });
        }
        if (childCenters.length > 1) {
          const minY = Math.min(parentY, ...childCenters.map((c) => c.yCenter));
          const maxY = Math.max(parentY, ...childCenters.map((c) => c.yCenter));
          paths.push({
            d: `M ${spineX} ${minY} L ${spineX} ${maxY}`,
            active: anyActive
          });
        }
        paths.push({
          d: `M ${spineX} ${parentY} L ${stemEndX} ${parentY}`,
          active: anyActive
        });
        return { id: `rel-${parent.id}`, paths, markers };
      }
      function place(node, depth) {
        const colIndex = maxDepth - depth;
        const x = padX + colIndex * (nodeW + colGap);
        let y;
        if (node.children.length === 0) {
          y = padY + nextRow * (nodeH + rowGap);
          nextRow++;
        } else {
          const childCenters = node.children.map((ch) => {
            const res = place(ch, depth + 1);
            return { ch, ...res };
          });
          const center = childCenters.length % 2 === 1 ? childCenters[Math.floor(childCenters.length / 2)].yCenter : (childCenters[0].yCenter + childCenters[childCenters.length - 1].yCenter) / 2;
          y = Math.round(center - nodeH / 2);
          relations.push(buildRelationGroup(node, x, y + nodeH / 2, childCenters));
        }
        const isHighlighted = node.id === props.highlightedSscId;
        nodes.push({
          id: node.id,
          name: node.name,
          genericKey: node.genericKey,
          color: node.color,
          isLeaf: node.isLeaf,
          descriptems: node.descriptems,
          isHighlighted,
          x,
          y
        });
        return { yCenter: y + nodeH / 2, x };
      }
      for (const r of roots) {
        place(r, 0);
      }
      const width = padX * 2 + (maxDepth + 1) * nodeW + maxDepth * colGap;
      const height = Math.max(46, padY * 2 + Math.max(1, nextRow) * nodeH + Math.max(0, nextRow - 1) * rowGap);
      return { nodes, relations, width, height };
    });
    const layoutNodes = computed(() => graphLayout.value.nodes);
    const layoutRelations = computed(() => graphLayout.value.relations);
    const svgWidth2 = computed(() => graphLayout.value.width);
    const svgHeight = computed(() => graphLayout.value.height);
    async function centerHighlightedNode() {
      await nextTick();
      const container = wrapperRef.value;
      if (!container) return;
      const target = layoutNodes.value.find((n) => n.isHighlighted);
      if (!target) return;
      const cx = target.x + nodeW / 2;
      const cy = target.y + nodeH / 2;
      const nextLeft = Math.max(0, cx - container.clientWidth / 2);
      const nextTop = Math.max(0, cy - container.clientHeight / 2);
      container.scrollTo({ left: nextLeft, top: nextTop, behavior: "auto" });
    }
    onMounted(() => {
      void centerHighlightedNode();
    });
    watch(
      [() => props.highlightedSscId, () => props.modelId, svgWidth2, svgHeight],
      () => {
        void centerHighlightedNode();
      }
    );
    function truncate(text, maxLen) {
      if (!text) return "";
      return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text;
    }
    function updateTooltipPos(event) {
      const w = 290;
      const h = 140;
      tooltipPos.x = Math.max(8, Math.min(window.innerWidth - w - 12, event.clientX + 14));
      tooltipPos.y = Math.max(8, Math.min(window.innerHeight - h - 12, event.clientY + 14));
    }
    function onHoverNode(event, node) {
      hoveredNode.value = node;
      updateTooltipPos(event);
    }
    function onMoveHover(event) {
      if (hoveredNode.value) {
        updateTooltipPos(event);
      }
    }
    const __returned__ = { props, emit, store, t, wrapperRef, hoveredNode, tooltipPos, nodeW, nodeH, colGap, rowGap, padX, padY, resolveKey, graphLayout, layoutNodes, layoutRelations, svgWidth: svgWidth2, svgHeight, centerHighlightedNode, truncate, updateTooltipPos, onHoverNode, onMoveHover };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["width", "height", "viewBox"];
const _hoisted_2$2 = ["d"];
const _hoisted_3$2 = ["points"];
const _hoisted_4$2 = ["onClick", "onMouseenter"];
const _hoisted_5$2 = ["x", "y"];
const _hoisted_6$2 = ["x", "y"];
const _hoisted_7$2 = ["x", "y"];
const _hoisted_8$2 = { class: "tooltip-header row items-center justify-between q-gutter-xs" };
const _hoisted_9$1 = { class: "text-weight-bold" };
const _hoisted_10$1 = { class: "tooltip-count" };
const _hoisted_11$1 = {
  key: 0,
  class: "tooltip-quotes q-mt-xs"
};
const _hoisted_12$1 = {
  key: 1,
  class: "tooltip-empty q-mt-xs"
};
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.layoutNodes.length ? (openBlock(), createElementBlock("div", {
    key: 0,
    ref: "wrapperRef",
    class: "moment-model-graph-wrapper",
    onMouseleave: _cache[2] || (_cache[2] = ($event) => $setup.hoveredNode = null)
  }, [
    (openBlock(), createElementBlock("svg", {
      class: "moment-model-graph-svg",
      width: $setup.svgWidth,
      height: $setup.svgHeight,
      viewBox: `0 0 ${$setup.svgWidth} ${$setup.svgHeight}`,
      role: "img"
    }, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.layoutRelations, (rel) => {
        return openBlock(), createElementBlock("g", {
          key: rel.id
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rel.paths, (seg, si) => {
            return openBlock(), createElementBlock("path", {
              key: `p-${si}`,
              d: seg.d,
              class: normalizeClass(["mgraph-edge", { "edge-active": seg.active }])
            }, null, 10, _hoisted_2$2);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(rel.markers, (mk, mi) => {
            return openBlock(), createElementBlock("polygon", {
              key: `m-${mi}`,
              points: mk.points,
              class: normalizeClass([
                mk.kind === "solid-triangle" ? "mgraph-marker-solid" : "mgraph-marker-hollow",
                { "marker-active": mk.active }
              ])
            }, null, 10, _hoisted_3$2);
          }), 128))
        ]);
      }), 128)),
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.layoutNodes, (node) => {
        return openBlock(), createElementBlock("g", {
          key: node.id,
          class: normalizeClass(["mgraph-node", { "is-highlighted": node.isHighlighted }]),
          onClick: ($event) => {
            $setup.hoveredNode = null;
            $setup.emit("selectCategory", node.genericKey);
          },
          onMouseenter: ($event) => $setup.onHoverNode($event, node),
          onMousemove: _cache[0] || (_cache[0] = ($event) => $setup.onMoveHover($event)),
          onMouseleave: _cache[1] || (_cache[1] = ($event) => $setup.hoveredNode = null)
        }, [
          createBaseVNode("rect", {
            x: node.x,
            y: node.y,
            width: $setup.nodeW,
            height: $setup.nodeH,
            rx: "4",
            class: normalizeClass(["mgraph-rect", {
              "rect-highlighted": node.isHighlighted,
              "rect-no-desc": node.isLeaf && node.descriptems.length === 0 && !node.isHighlighted
            }]),
            style: normalizeStyle(!node.isHighlighted && node.color ? { fill: node.color } : void 0)
          }, null, 14, _hoisted_5$2),
          createBaseVNode("text", {
            x: node.x + 8,
            y: node.y + $setup.nodeH / 2 + 4,
            class: normalizeClass(["mgraph-label", { "label-highlighted": node.isHighlighted }])
          }, toDisplayString($setup.truncate(node.name, 16)), 11, _hoisted_6$2),
          node.descriptems.length > 0 ? (openBlock(), createElementBlock("text", {
            key: 0,
            x: node.x + $setup.nodeW - 6,
            y: node.y + $setup.nodeH / 2 + 3.5,
            class: "mgraph-desc-badge",
            "text-anchor": "end"
          }, " “" + toDisplayString(node.descriptems.length) + "” ", 9, _hoisted_7$2)) : createCommentVNode("", true)
        ], 42, _hoisted_4$2);
      }), 128))
    ], 8, _hoisted_1$2)),
    (openBlock(), createBlock(Teleport, { to: "body" }, [
      $setup.hoveredNode ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "mgraph-floating-tooltip",
        style: normalizeStyle({ left: `${$setup.tooltipPos.x}px`, top: `${$setup.tooltipPos.y}px` })
      }, [
        createBaseVNode("div", _hoisted_8$2, [
          createBaseVNode("span", _hoisted_9$1, toDisplayString($setup.hoveredNode.name), 1),
          createBaseVNode("span", _hoisted_10$1, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.descriptemsCount", { count: $setup.hoveredNode.descriptems.length })), 1)
        ]),
        $setup.hoveredNode.descriptems.length ? (openBlock(), createElementBlock("div", _hoisted_11$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.hoveredNode.descriptems, (quote, idx) => {
            return openBlock(), createElementBlock("div", {
              key: idx,
              class: "tooltip-quote"
            }, " “" + toDisplayString(quote) + "” ", 1);
          }), 128))
        ])) : (openBlock(), createElementBlock("div", _hoisted_12$1, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noDescriptemsOnInstance")), 1))
      ], 4)) : createCommentVNode("", true)
    ]))
  ], 544)) : createCommentVNode("", true);
}
const SynchronicMomentModelGraph = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-2653c306"], ["__file", "SynchronicMomentModelGraph.vue"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicCategoryInspector"
  },
  __name: "SynchronicCategoryInspector",
  props: {
    node: {},
    report: {},
    recordsByModelId: { default: void 0 },
    allCategoryKeys: {},
    preferredIssueFilter: { default: "all" },
    notation: { default: "uml" }
  },
  emits: ["selectCategory", "renameOrMerge", "mergeInto", "unifyAbstraction", "toggleSlash", "harmonizeColor", "groupUnderParent", "groupRootsUnderParent", "deleteCategory", "openMoment"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const $q = useQuasar();
    const { t } = useDiachronicI18n();
    const draftName = ref("");
    const activeTab = ref("instances");
    const mergePickerOpen = ref(false);
    function issueSeverityRank(sev) {
      if (sev === "error") return 3;
      if (sev === "warning") return 2;
      return 1;
    }
    const sortedIssues = computed(() => {
      if (!props.node) return [];
      return [...props.node.issues].sort(
        (a, b) => issueSeverityRank(b.severity) - issueSeverityRank(a.severity)
      );
    });
    function pickDefaultTab(node) {
      if (!node) return "instances";
      const pref = props.preferredIssueFilter;
      if (pref && pref !== "all") {
        const exactMatch = node.issues.find((i) => i.type === pref);
        if (exactMatch) return `issue:${exactMatch.type}`;
        if (pref === "error" || pref === "warning" || pref === "info") {
          const sevMatch = [...node.issues].sort((a, b) => issueSeverityRank(b.severity) - issueSeverityRank(a.severity)).find((i) => i.severity === pref);
          if (sevMatch) return `issue:${sevMatch.type}`;
        }
      }
      return "instances";
    }
    watch(
      [() => props.node?.key, () => props.preferredIssueFilter],
      () => {
        draftName.value = props.node?.displayName ?? "";
        activeTab.value = pickDefaultTab(props.node);
      },
      { immediate: true }
    );
    watch(
      () => props.node?.issues.map((i) => i.type).join(","),
      () => {
        if (!props.node) return;
        if (activeTab.value.startsWith("issue:")) {
          const targetType = activeTab.value.slice("issue:".length);
          const stillExists = props.node.issues.some((i) => i.type === targetType);
          if (!stillExists) {
            activeTab.value = pickDefaultTab(props.node);
          }
        }
      }
    );
    const trimmedDraft = computed(() => draftName.value.trim());
    const allCategoryDescriptems = computed(() => {
      if (!props.node) return [];
      const items = [];
      for (const inst of props.node.instances) {
        for (const d of inst.descriptems) {
          items.push({
            id: `${inst.id}:${d.id}`,
            text: d.text,
            interviewLabel: inst.interviewLabel,
            momentName: inst.momentName
          });
        }
      }
      return items;
    });
    function instanceProblemBadges(inst, scopeIssueType) {
      const node = props.node;
      if (!node) return [];
      const issueByType = new Map(
        node.issues.map((i) => [i.type, i])
      );
      const badges = [];
      const getIssue = (type) => {
        if (scopeIssueType && scopeIssueType !== type) return void 0;
        return issueByType.get(type);
      };
      const cycleIssue = getIssue("cycle");
      if (cycleIssue) {
        badges.push({
          key: "cycle",
          label: t("diachronicViews.synchronicOrganizer.tabIssueCycle"),
          color: "red-1",
          textColor: "negative",
          tooltip: t("diachronicViews.synchronicOrganizer.issueCycleDesc", {
            path: (cycleIssue.details.cyclePath ?? []).join(" → ")
          })
        });
      }
      if (getIssue("abstraction_conflict") && inst.childrenGenericNames.length > 0) {
        const absLabel = inst.abstractionType === "aggregation" ? t("diachronicViews.synchronicOrganizer.legendAggregation") : inst.abstractionType === "specialization" ? t("diachronicViews.synchronicOrganizer.legendSpecialization") : t("diachronicViews.synchronicOrganizer.abstractionGenericLabel");
        badges.push({
          key: "abstraction_conflict",
          label: `${t("diachronicViews.synchronicOrganizer.tabIssueAbstraction")}: ${absLabel}`,
          color: "red-1",
          textColor: "negative",
          tooltip: t("diachronicViews.synchronicOrganizer.instanceProblemAbstractionTooltip", {
            type: absLabel,
            category: node.displayName
          })
        });
      }
      if (getIssue("multi_parent") && inst.parentGenericName) {
        badges.push({
          key: "multi_parent",
          label: `${t("diachronicViews.synchronicOrganizer.tabIssueMultiParent")}: → ${inst.parentGenericName}`,
          color: "amber-2",
          textColor: "amber-10",
          tooltip: t("diachronicViews.synchronicOrganizer.instanceProblemMultiParentTooltip", {
            parent: inst.parentGenericName,
            category: node.displayName
          })
        });
      }
      if (getIssue("partial_root")) {
        if (!inst.isRootInstance && inst.parentGenericName) {
          badges.push({
            key: "partial_root_child",
            label: `${t("diachronicViews.synchronicOrganizer.tabIssuePartialRoot")}: → ${inst.parentGenericName}`,
            color: "amber-2",
            textColor: "amber-10",
            tooltip: t("diachronicViews.synchronicOrganizer.instanceProblemPartialRootChildTooltip", {
              parent: inst.parentGenericName,
              category: node.displayName
            })
          });
        } else if (inst.isRootInstance) {
          badges.push({
            key: "partial_root_root",
            label: `${t("diachronicViews.synchronicOrganizer.tabIssuePartialRoot")}: ${t("diachronicViews.synchronicOrganizer.rootBadge")}`,
            color: "amber-2",
            textColor: "amber-10",
            tooltip: t("diachronicViews.synchronicOrganizer.instanceProblemPartialRootRootTooltip", {
              category: node.displayName
            })
          });
        }
      }
      if (getIssue("missing_descriptem") && inst.childrenGenericNames.length === 0 && inst.descriptems.length === 0) {
        badges.push({
          key: "missing_descriptem",
          label: t("diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem"),
          color: "amber-2",
          textColor: "amber-10",
          tooltip: t("diachronicViews.synchronicOrganizer.noDescriptemsOnInstance")
        });
      }
      if (getIssue("dual_role")) {
        const isInternal = inst.childrenGenericNames.length > 0;
        const roleLabel = isInternal ? t("diachronicViews.synchronicOrganizer.instanceRoleInternalBadge") : t("diachronicViews.synchronicOrganizer.instanceRoleLeafBadge");
        badges.push({
          key: "dual_role",
          label: `${t("diachronicViews.synchronicOrganizer.tabIssueDualRole")}: ${roleLabel}`,
          color: "amber-2",
          textColor: "amber-10",
          tooltip: isInternal ? t("diachronicViews.synchronicOrganizer.instanceProblemDualRoleInternalTooltip", {
            category: node.displayName
          }) : t("diachronicViews.synchronicOrganizer.instanceProblemDualRoleLeafTooltip", {
            category: node.displayName
          })
        });
      }
      if (getIssue("color_conflict")) {
        badges.push({
          key: "color_conflict",
          label: t("diachronicViews.synchronicOrganizer.tabIssueColor"),
          color: "amber-2",
          textColor: "amber-10",
          tooltip: t("diachronicViews.synchronicOrganizer.instanceProblemColorTooltip", {
            category: node.displayName
          })
        });
      }
      const nearDupIssue = getIssue("near_duplicate");
      if (nearDupIssue) {
        badges.push({
          key: "near_duplicate",
          label: t("diachronicViews.synchronicOrganizer.tabIssueNearDuplicate"),
          color: "light-blue-1",
          textColor: "light-blue-10",
          tooltip: t("diachronicViews.synchronicOrganizer.issueNearDuplicateDesc", {
            peers: (nearDupIssue.details.nearDuplicatePeers ?? []).join(", ")
          })
        });
      }
      if (getIssue("default_name")) {
        badges.push({
          key: "default_name",
          label: t("diachronicViews.synchronicOrganizer.tabIssueDefaultName"),
          color: "light-blue-1",
          textColor: "light-blue-10",
          tooltip: t("diachronicViews.synchronicOrganizer.issueDefaultNameDesc")
        });
      }
      if (getIssue("no_parent")) {
        badges.push({
          key: "no_parent",
          label: t("diachronicViews.synchronicOrganizer.tabIssueNoParent"),
          color: "light-blue-1",
          textColor: "light-blue-10",
          tooltip: t("diachronicViews.synchronicOrganizer.issueNoParentDesc")
        });
      }
      if (getIssue("singleton")) {
        badges.push({
          key: "singleton",
          label: t("diachronicViews.synchronicOrganizer.tabIssueSingleton"),
          color: "light-blue-1",
          textColor: "light-blue-10",
          tooltip: t("diachronicViews.synchronicOrganizer.issueSingletonDesc")
        });
      }
      return badges;
    }
    function instancesForIssue(issue) {
      const all = props.node?.instances ?? [];
      switch (issue.type) {
        case "missing_descriptem":
          return all.filter((i) => i.childrenGenericNames.length === 0 && i.descriptems.length === 0);
        case "partial_root":
          return [...all].sort((a, b) => Number(b.isRootInstance) - Number(a.isRootInstance));
        case "abstraction_conflict":
          return all.filter((i) => i.childrenGenericNames.length > 0);
        case "multi_parent":
          return all.filter((i) => !i.isRootInstance && Boolean(i.parentGenericName));
        default:
          return all;
      }
    }
    const canApplyRename = computed(
      () => Boolean(props.node && trimmedDraft.value && trimmedDraft.value !== props.node.displayName)
    );
    const isMergeTarget = computed(
      () => Boolean(
        props.node && trimmedDraft.value && trimmedDraft.value !== props.node.displayName && props.allCategoryKeys.includes(trimmedDraft.value)
      )
    );
    function onApplyRename() {
      if (!props.node || !canApplyRename.value) return;
      emit("renameOrMerge", {
        sourceKey: props.node.key,
        targetName: trimmedDraft.value
      });
    }
    function onPromptMergeInto() {
      if (!props.node) return;
      mergePickerOpen.value = true;
    }
    function onConfirmMergeTarget(targetName) {
      if (!props.node) return;
      const trimmed = (targetName || "").trim();
      if (trimmed && trimmed !== props.node.key) {
        emit("mergeInto", { sourceKey: props.node.key, targetName: trimmed });
      }
    }
    function onPromptGroupUnderParent() {
      if (!props.node) return;
      const currentKey = props.node.key;
      $q.dialog({
        title: t("diachronicViews.synchronicOrganizer.groupUnderDialogTitle"),
        message: t("diachronicViews.synchronicOrganizer.groupUnderDialogMessage", {
          category: props.node.displayName
        }),
        prompt: {
          model: "",
          type: "text"
        },
        cancel: true,
        persistent: true
      }).onOk((parentName) => {
        const trimmed = (parentName || "").trim();
        if (trimmed && trimmed !== props.node?.displayName) {
          emit("groupUnderParent", { categoryKey: currentKey, parentName: trimmed });
        }
      });
    }
    function onPromptGroupRootsUnderParent() {
      if (!props.node) return;
      const currentKey = props.node.key;
      $q.dialog({
        title: t("diachronicViews.synchronicOrganizer.groupRootsDialogTitle"),
        message: t("diachronicViews.synchronicOrganizer.groupRootsDialogMessage", {
          count: props.node.rootCount,
          category: props.node.displayName
        }),
        prompt: {
          model: "",
          type: "text"
        },
        cancel: true,
        persistent: true
      }).onOk((parentName) => {
        const trimmed = (parentName || "").trim();
        if (trimmed && trimmed !== props.node?.displayName) {
          emit("groupRootsUnderParent", { categoryKey: currentKey, parentName: trimmed });
        }
      });
    }
    function onConfirmDeleteCategory() {
      if (!props.node) return;
      const currentKey = props.node.key;
      $q.dialog({
        title: t("diachronicViews.synchronicOrganizer.deleteDialogTitle"),
        message: t("diachronicViews.synchronicOrganizer.deleteDialogMessage", {
          category: props.node.displayName || currentKey,
          count: props.node.instanceCount
        }),
        cancel: true,
        persistent: true,
        ok: {
          color: "negative",
          unelevated: true,
          noCaps: true,
          label: t("diachronicViews.synchronicOrganizer.deleteCategoryAction")
        }
      }).onOk(() => {
        emit("deleteCategory", currentKey);
      });
    }
    function issueHasActions(issue) {
      switch (issue.type) {
        case "abstraction_conflict":
        case "partial_root":
        case "color_conflict":
        case "singleton":
        case "no_parent":
        case "default_name":
          return true;
        case "multi_parent":
          return Boolean(props.node && !props.node.isContextualized);
        case "near_duplicate":
          return Boolean(issue.details.nearDuplicatePeers?.length);
        default:
          return false;
      }
    }
    function issueIcon(sev) {
      if (sev === "error") return "mdi-alert-circle";
      if (sev === "warning") return "mdi-alert";
      return "mdi-information-outline";
    }
    function formatIssueTabLabel(issue) {
      switch (issue.type) {
        case "cycle":
          return t("diachronicViews.synchronicOrganizer.tabIssueCycle");
        case "abstraction_conflict":
          return t("diachronicViews.synchronicOrganizer.tabIssueAbstraction");
        case "multi_parent":
          return t("diachronicViews.synchronicOrganizer.tabIssueMultiParent");
        case "partial_root":
          return t("diachronicViews.synchronicOrganizer.tabIssuePartialRoot");
        case "missing_descriptem":
          return t("diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem");
        case "dual_role":
          return t("diachronicViews.synchronicOrganizer.tabIssueDualRole");
        case "color_conflict":
          return t("diachronicViews.synchronicOrganizer.tabIssueColor");
        case "near_duplicate":
          return t("diachronicViews.synchronicOrganizer.tabIssueNearDuplicate");
        case "default_name":
          return t("diachronicViews.synchronicOrganizer.tabIssueDefaultName");
        case "singleton":
          return t("diachronicViews.synchronicOrganizer.tabIssueSingleton");
        case "no_parent":
          return t("diachronicViews.synchronicOrganizer.tabIssueNoParent");
      }
    }
    function formatIssueTitle(issue) {
      switch (issue.type) {
        case "cycle":
          return t("diachronicViews.synchronicOrganizer.issueCycleTitle");
        case "abstraction_conflict":
          return issue.details.isOnlyEmptyMix ? t("diachronicViews.synchronicOrganizer.issueAbstractionMissingTitle") : t("diachronicViews.synchronicOrganizer.issueAbstractionConflictTitle");
        case "multi_parent":
          return t("diachronicViews.synchronicOrganizer.issueMultiParentTitle");
        case "partial_root":
          return t("diachronicViews.synchronicOrganizer.issuePartialRootTitle");
        case "missing_descriptem":
          return t("diachronicViews.synchronicOrganizer.issueMissingDescriptemTitle");
        case "dual_role":
          return t("diachronicViews.synchronicOrganizer.issueDualRoleTitle");
        case "color_conflict":
          return t("diachronicViews.synchronicOrganizer.issueColorConflictTitle");
        case "near_duplicate":
          return t("diachronicViews.synchronicOrganizer.issueNearDuplicateTitle");
        case "default_name":
          return t("diachronicViews.synchronicOrganizer.issueDefaultNameTitle");
        case "singleton":
          return t("diachronicViews.synchronicOrganizer.issueSingletonTitle");
        case "no_parent":
          return t("diachronicViews.synchronicOrganizer.issueNoParentTitle");
      }
    }
    function formatIssueDescription(issue) {
      switch (issue.type) {
        case "cycle":
          return t("diachronicViews.synchronicOrganizer.issueCycleDesc", {
            path: (issue.details.cyclePath ?? []).join(" → ")
          });
        case "abstraction_conflict":
          return t("diachronicViews.synchronicOrganizer.issueAbstractionConflictDesc", {
            types: (issue.details.abstractionTypes ?? []).join(", ")
          });
        case "multi_parent":
          return t("diachronicViews.synchronicOrganizer.issueMultiParentDesc", {
            count: issue.details.parents?.length ?? 0,
            parents: (issue.details.parents ?? []).join(", ")
          });
        case "partial_root":
          return t("diachronicViews.synchronicOrganizer.issuePartialRootDesc", {
            roots: issue.details.rootCount ?? 0,
            total: issue.details.totalCount ?? 0,
            parents: (issue.details.parents ?? []).join(", ")
          });
        case "missing_descriptem": {
          const leafTotal = issue.details.totalCount ?? 0;
          const allTotal = issue.details.totalCategoryInstances ?? leafTotal;
          return allTotal > leafTotal ? t("diachronicViews.synchronicOrganizer.issueMissingDescriptemDescWithTotal", {
            missing: issue.details.missingDescriptemCount ?? 0,
            total: leafTotal,
            allTotal
          }) : t("diachronicViews.synchronicOrganizer.issueMissingDescriptemDesc", {
            missing: issue.details.missingDescriptemCount ?? 0,
            total: leafTotal
          });
        }
        case "dual_role":
          return t("diachronicViews.synchronicOrganizer.issueDualRoleDesc", {
            internal: issue.details.internalCount ?? 0,
            leaf: issue.details.leafCount ?? 0
          });
        case "color_conflict":
          return t("diachronicViews.synchronicOrganizer.issueColorConflictDesc");
        case "near_duplicate":
          return t("diachronicViews.synchronicOrganizer.issueNearDuplicateDesc", {
            peers: (issue.details.nearDuplicatePeers ?? []).join(", ")
          });
        case "default_name":
          return t("diachronicViews.synchronicOrganizer.issueDefaultNameDesc");
        case "singleton":
          return t("diachronicViews.synchronicOrganizer.issueSingletonDesc");
        case "no_parent":
          return t("diachronicViews.synchronicOrganizer.issueNoParentDesc");
      }
    }
    const __returned__ = { props, emit, $q, t, draftName, activeTab, mergePickerOpen, issueSeverityRank, sortedIssues, pickDefaultTab, trimmedDraft, allCategoryDescriptems, instanceProblemBadges, instancesForIssue, canApplyRename, isMergeTarget, onApplyRename, onPromptMergeInto, onConfirmMergeTarget, onPromptGroupUnderParent, onPromptGroupRootsUnderParent, onConfirmDeleteCategory, issueHasActions, issueIcon, formatIssueTabLabel, formatIssueTitle, formatIssueDescription, SynchronicCategoryPickerDialog, SynchronicContextMiniGraph, SynchronicIssueDiagram, SynchronicMomentModelGraph };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = { class: "synchronic-category-inspector column fit no-wrap" };
const _hoisted_2$1 = {
  key: 0,
  class: "fit flex flex-center column text-grey-6 q-pa-xl text-center"
};
const _hoisted_3$1 = { class: "text-subtitle2" };
const _hoisted_4$1 = { class: "text-caption q-mt-xs" };
const _hoisted_5$1 = { class: "inspector-header q-px-md q-py-sm bg-white" };
const _hoisted_6$1 = { class: "row items-center justify-between q-gutter-sm no-wrap" };
const _hoisted_7$1 = { class: "row items-center q-gutter-xs col min-w-0" };
const _hoisted_8$1 = { class: "row items-center q-gutter-xs q-mt-xs" };
const _hoisted_9 = { class: "text-weight-bold text-caption q-mb-xs" };
const _hoisted_10 = {
  key: 0,
  class: "column q-gutter-xs"
};
const _hoisted_11 = { class: "text-caption text-grey-7" };
const _hoisted_12 = {
  key: 1,
  class: "text-caption text-grey-6 text-italic"
};
const _hoisted_13 = { class: "row items-center q-col-gutter-md" };
const _hoisted_14 = { class: "row items-center q-gutter-xs text-weight-bold issue-title" };
const _hoisted_15 = { class: "text-body2 q-mt-xs issue-desc" };
const _hoisted_16 = {
  key: 0,
  class: "col-12 col-md-4 issue-actions-col"
};
const _hoisted_17 = { class: "column items-stretch q-gutter-xs" };
const _hoisted_18 = {
  key: 0,
  class: "q-mt-md"
};
const _hoisted_19 = { class: "section-title q-mb-xs" };
const _hoisted_20 = { class: "row items-center justify-between q-gutter-xs q-mb-xs" };
const _hoisted_21 = { class: "row items-center q-gutter-xs col min-w-0" };
const _hoisted_22 = { class: "text-weight-bold text-caption" };
const _hoisted_23 = { class: "text-caption text-weight-medium ellipsis moment-name-trigger" };
const _hoisted_24 = { class: "text-weight-bold text-caption q-mb-xs" };
const _hoisted_25 = {
  key: 0,
  class: "column q-gutter-xs"
};
const _hoisted_26 = {
  key: 1,
  class: "text-caption text-grey-6 text-italic"
};
const _hoisted_27 = { class: "row items-center q-gutter-xs" };
const _hoisted_28 = { class: "row items-center justify-between q-gutter-xs q-mb-xs" };
const _hoisted_29 = { class: "row items-center q-gutter-xs col min-w-0" };
const _hoisted_30 = { class: "text-weight-bold text-caption" };
const _hoisted_31 = { class: "text-caption text-weight-medium ellipsis moment-name-trigger" };
const _hoisted_32 = { class: "text-weight-bold text-caption q-mb-xs" };
const _hoisted_33 = {
  key: 0,
  class: "column q-gutter-xs"
};
const _hoisted_34 = {
  key: 1,
  class: "text-caption text-grey-6 text-italic"
};
const _hoisted_35 = { class: "row items-center q-gutter-xs" };
const _hoisted_36 = { class: "row q-col-gutter-sm q-mb-md" };
const _hoisted_37 = { class: "col-12 col-md-6" };
const _hoisted_38 = { class: "inspector-card q-pa-sm full-height" };
const _hoisted_39 = { class: "text-caption text-weight-bold text-grey-8 q-mb-xs" };
const _hoisted_40 = {
  key: 0,
  class: "row q-gutter-xs"
};
const _hoisted_41 = {
  key: 1,
  class: "text-caption text-grey-6 text-italic"
};
const _hoisted_42 = { class: "col-12 col-md-6" };
const _hoisted_43 = { class: "inspector-card q-pa-sm full-height" };
const _hoisted_44 = { class: "text-caption text-weight-bold text-grey-8 q-mb-xs" };
const _hoisted_45 = {
  key: 0,
  class: "row q-gutter-xs"
};
const _hoisted_46 = {
  key: 1,
  class: "text-caption text-grey-6 text-italic"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$1, [
    !$props.node ? (openBlock(), createElementBlock("div", _hoisted_2$1, [
      createVNode(QIcon, {
        name: "mdi-alpha-s-box-outline",
        size: "42px",
        class: "q-mb-sm text-grey-4"
      }),
      createBaseVNode("div", _hoisted_3$1, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.emptySelectionTitle")), 1),
      createBaseVNode("div", _hoisted_4$1, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.emptySelectionHint")), 1)
    ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
      createBaseVNode("div", _hoisted_5$1, [
        createBaseVNode("div", _hoisted_6$1, [
          createBaseVNode("div", _hoisted_7$1, [
            createVNode(QIcon, {
              name: "mdi-alpha-s-box",
              size: "20px",
              color: "primary"
            }),
            createVNode(QInput, {
              modelValue: $setup.draftName,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.draftName = $event),
              dense: "",
              outlined: "",
              class: "col rename-input",
              label: $setup.t("diachronicViews.synchronicOrganizer.categoryNameLabel"),
              onKeyup: withKeys($setup.onApplyRename, ["enter"])
            }, null, 8, ["modelValue", "label"]),
            createVNode(QBtn, {
              dense: "",
              unelevated: "",
              "no-caps": "",
              size: "sm",
              color: "primary",
              icon: "mdi-check",
              disable: !$setup.canApplyRename,
              label: $setup.isMergeTarget ? $setup.t("diachronicViews.synchronicOrganizer.mergeAction") : $setup.t("diachronicViews.synchronicOrganizer.renameAction"),
              onClick: $setup.onApplyRename
            }, null, 8, ["disable", "label"])
          ]),
          createVNode(QBtn, {
            dense: "",
            outline: "",
            "no-caps": "",
            size: "sm",
            color: "grey-8",
            icon: "mdi-merge",
            label: $setup.t("diachronicViews.synchronicOrganizer.mergeIntoAction"),
            onClick: $setup.onPromptMergeInto
          }, null, 8, ["label"])
        ]),
        createBaseVNode("div", _hoisted_8$1, [
          createVNode(QBadge, {
            color: "blue-1",
            "text-color": "primary",
            class: "text-weight-bold"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.instancesCount", { count: $props.node.instanceCount })), 1)
            ]),
            _: 1
          }),
          createVNode(QBadge, {
            color: "grey-2",
            "text-color": "grey-9"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.interviewsCount", { count: $props.node.interviewCount })), 1)
            ]),
            _: 1
          }),
          createVNode(QBadge, {
            color: "teal-1",
            "text-color": "teal-10",
            class: "cursor-help category-descriptems-badge"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.descriptemsCount", { count: $props.node.descriptemCount })) + " ", 1),
              createVNode(QTooltip, {
                anchor: "bottom left",
                self: "top left",
                class: "bg-white text-grey-9 shadow-3 moment-desc-tooltip"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_9, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.categoryDescriptemsTooltipTitle", { count: $setup.allCategoryDescriptems.length })), 1),
                  $setup.allCategoryDescriptems.length ? (openBlock(), createElementBlock("div", _hoisted_10, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList($setup.allCategoryDescriptems, (item) => {
                      return openBlock(), createElementBlock("div", {
                        key: item.id,
                        class: "moment-tooltip-quote"
                      }, [
                        createBaseVNode("div", _hoisted_11, toDisplayString(item.interviewLabel) + " › " + toDisplayString(item.momentName), 1),
                        createBaseVNode("div", null, "“" + toDisplayString(item.text) + "”", 1)
                      ]);
                    }), 128))
                  ])) : (openBlock(), createElementBlock("div", _hoisted_12, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noDescriptemsOnInstance")), 1))
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          $props.node.isContextualized ? (openBlock(), createBlock(QBadge, {
            key: 0,
            color: "indigo-1",
            "text-color": "indigo-10"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString($props.node.parents.length === 1 ? $setup.t("diachronicViews.synchronicOrganizer.contextualizedWithParentBadge", { parent: $props.node.parents[0].name }) : $setup.t("diachronicViews.synchronicOrganizer.contextualizedBadge")), 1)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(QSpace),
          !$props.node.isContextualized && $props.node.parents.length > 0 ? (openBlock(), createBlock(QBtn, {
            key: 1,
            flat: "",
            dense: "",
            "no-caps": "",
            size: "xs",
            color: "primary",
            icon: "mdi-slash-forward-box",
            label: $setup.t("diachronicViews.synchronicOrganizer.addSlashAction"),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.emit("toggleSlash", { categoryKey: $props.node.key, enable: true }))
          }, null, 8, ["label"])) : $props.node.isContextualized ? (openBlock(), createBlock(QBtn, {
            key: 2,
            flat: "",
            dense: "",
            "no-caps": "",
            size: "xs",
            color: "grey-8",
            icon: "mdi-slash-forward-box",
            label: $setup.t("diachronicViews.synchronicOrganizer.removeSlashAction"),
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.emit("toggleSlash", { categoryKey: $props.node.key, enable: false }))
          }, null, 8, ["label"])) : createCommentVNode("", true)
        ])
      ]),
      createVNode(QTabs, {
        modelValue: $setup.activeTab,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.activeTab = $event),
        dense: "",
        "no-caps": "",
        align: "left",
        "outside-arrows": "",
        "mobile-arrows": "",
        "active-color": "primary",
        "indicator-color": "primary",
        class: "inspector-tabs bg-white"
      }, {
        default: withCtx(() => [
          createVNode(QTab, {
            name: "instances",
            icon: "mdi-graph-outline",
            label: $setup.t("diachronicViews.synchronicOrganizer.tabAllInstances", { count: $props.node.instanceCount })
          }, null, 8, ["label"]),
          createVNode(QTab, {
            name: "hierarchy",
            icon: "mdi-sitemap-outline",
            label: $setup.t("diachronicViews.synchronicOrganizer.tabHierarchy")
          }, null, 8, ["label"]),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.sortedIssues, (issue) => {
            return openBlock(), createBlock(QTab, {
              key: issue.id,
              name: `issue:${issue.type}`,
              icon: $setup.issueIcon(issue.severity),
              class: normalizeClass(`tab-sev-${issue.severity}`),
              label: $setup.formatIssueTabLabel(issue)
            }, null, 8, ["name", "icon", "class", "label"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(QTabPanels, {
        modelValue: $setup.activeTab,
        "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.activeTab = $event),
        animated: "",
        "transition-prev": "fade",
        "transition-next": "fade",
        class: "col inspector-panels"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.sortedIssues, (issue) => {
            return openBlock(), createBlock(QTabPanel, {
              key: issue.id,
              name: `issue:${issue.type}`,
              class: "q-pa-md"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", {
                  class: normalizeClass(["issue-banner q-pa-md", `issue-${issue.severity}`])
                }, [
                  createBaseVNode("div", _hoisted_13, [
                    createBaseVNode("div", {
                      class: normalizeClass($setup.issueHasActions(issue) ? "col-12 col-md-8" : "col-12")
                    }, [
                      createBaseVNode("div", _hoisted_14, [
                        createVNode(QIcon, {
                          name: $setup.issueIcon(issue.severity),
                          size: "18px"
                        }, null, 8, ["name"]),
                        createBaseVNode("span", null, toDisplayString($setup.formatIssueTitle(issue)), 1)
                      ]),
                      createBaseVNode("div", _hoisted_15, toDisplayString($setup.formatIssueDescription(issue)), 1),
                      createVNode($setup["SynchronicIssueDiagram"], {
                        issue,
                        "display-name": $props.node.displayName
                      }, null, 8, ["issue", "display-name"])
                    ], 2),
                    $setup.issueHasActions(issue) ? (openBlock(), createElementBlock("div", _hoisted_16, [
                      createBaseVNode("div", _hoisted_17, [
                        issue.type === "abstraction_conflict" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(QBtn, {
                            dense: "",
                            unelevated: "",
                            "no-caps": "",
                            size: "sm",
                            color: "primary",
                            icon: "mdi-cards-diamond-outline",
                            label: $setup.t("diachronicViews.synchronicOrganizer.fixUnifyAggregation"),
                            onClick: _cache[4] || (_cache[4] = ($event) => $setup.emit("unifyAbstraction", { categoryKey: $props.node.key, targetType: "aggregation" }))
                          }, {
                            default: withCtx(() => [
                              createVNode(QTooltip, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixUnifyAggregation")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(QBtn, {
                            dense: "",
                            unelevated: "",
                            "no-caps": "",
                            size: "sm",
                            color: "secondary",
                            icon: "mdi-triangle-outline",
                            label: $setup.t("diachronicViews.synchronicOrganizer.fixUnifySpecialization"),
                            onClick: _cache[5] || (_cache[5] = ($event) => $setup.emit("unifyAbstraction", { categoryKey: $props.node.key, targetType: "specialization" }))
                          }, {
                            default: withCtx(() => [
                              createVNode(QTooltip, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixUnifySpecialization")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(QBtn, {
                            dense: "",
                            outline: "",
                            "no-caps": "",
                            size: "sm",
                            color: "grey-8",
                            icon: "mdi-minus",
                            label: $setup.t("diachronicViews.synchronicOrganizer.fixUnifyGeneric"),
                            onClick: _cache[6] || (_cache[6] = ($event) => $setup.emit("unifyAbstraction", { categoryKey: $props.node.key, targetType: "" }))
                          }, {
                            default: withCtx(() => [
                              createVNode(QTooltip, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixUnifyGeneric")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ], 64)) : issue.type === "multi_parent" && !$props.node.isContextualized ? (openBlock(), createBlock(QBtn, {
                          key: 1,
                          dense: "",
                          unelevated: "",
                          "no-caps": "",
                          size: "sm",
                          color: "amber-9",
                          icon: "mdi-slash-forward-box",
                          label: $setup.t("diachronicViews.synchronicOrganizer.fixContextualizeSlash"),
                          onClick: _cache[7] || (_cache[7] = ($event) => $setup.emit("toggleSlash", { categoryKey: $props.node.key, enable: true }))
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixContextualizeSlash")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label"])) : issue.type === "partial_root" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList((issue.details.parents ?? []).slice(0, 3), (parentName) => {
                            return openBlock(), createBlock(QBtn, {
                              key: parentName,
                              dense: "",
                              unelevated: "",
                              "no-caps": "",
                              size: "sm",
                              color: "amber-9",
                              icon: "mdi-folder-move-outline",
                              label: $setup.t("diachronicViews.synchronicOrganizer.fixGroupRootsUnder", { parent: parentName }),
                              onClick: ($event) => $setup.emit("groupRootsUnderParent", { categoryKey: $props.node.key, parentName })
                            }, {
                              default: withCtx(() => [
                                createVNode(QTooltip, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixGroupRootsUnder", {
                                      count: issue.details.rootCount ?? 0,
                                      parent: parentName
                                    })), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["label", "onClick"]);
                          }), 128)),
                          createVNode(QBtn, {
                            dense: "",
                            outline: "",
                            "no-caps": "",
                            size: "sm",
                            color: "amber-10",
                            icon: "mdi-folder-plus-outline",
                            label: $setup.t("diachronicViews.synchronicOrganizer.fixGroupRootsUnderOther"),
                            onClick: $setup.onPromptGroupRootsUnderParent
                          }, {
                            default: withCtx(() => [
                              createVNode(QTooltip, null, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixGroupRootsUnderOther", {
                                    count: issue.details.rootCount ?? 0
                                  })), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["label"])
                        ], 64)) : issue.type === "near_duplicate" ? (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(issue.details.nearDuplicatePeers ?? [], (peer) => {
                          return openBlock(), createElementBlock(Fragment, { key: peer }, [
                            createVNode(QBtn, {
                              dense: "",
                              unelevated: "",
                              "no-caps": "",
                              size: "sm",
                              color: "info",
                              icon: "mdi-merge",
                              label: $setup.t("diachronicViews.synchronicOrganizer.fixMergeSourceIntoTarget", {
                                source: $props.node.displayName,
                                target: peer
                              }),
                              onClick: ($event) => $setup.emit("mergeInto", { sourceKey: $props.node.key, targetName: peer })
                            }, {
                              default: withCtx(() => [
                                createVNode(QTooltip, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixMergeDirection", {
                                      source: $props.node.displayName,
                                      target: peer
                                    })), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["label", "onClick"]),
                            createVNode(QBtn, {
                              dense: "",
                              outline: "",
                              "no-caps": "",
                              size: "sm",
                              color: "info",
                              icon: "mdi-merge",
                              label: $setup.t("diachronicViews.synchronicOrganizer.fixMergeSourceIntoTarget", {
                                source: peer,
                                target: $props.node.displayName
                              }),
                              onClick: ($event) => $setup.emit("mergeInto", { sourceKey: peer, targetName: $props.node.displayName })
                            }, {
                              default: withCtx(() => [
                                createVNode(QTooltip, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixMergeDirection", {
                                      source: peer,
                                      target: $props.node.displayName
                                    })), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["label", "onClick"])
                          ], 64);
                        }), 128)) : issue.type === "color_conflict" ? (openBlock(), createBlock(QBtn, {
                          key: 4,
                          dense: "",
                          unelevated: "",
                          "no-caps": "",
                          size: "sm",
                          color: "primary",
                          icon: "mdi-palette-outline",
                          label: $setup.t("diachronicViews.synchronicOrganizer.fixHarmonizeColor"),
                          onClick: _cache[8] || (_cache[8] = ($event) => $setup.emit("harmonizeColor", { categoryKey: $props.node.key, color: $props.node.color || "" }))
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixHarmonizeColor")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label"])) : issue.type === "singleton" ? (openBlock(), createBlock(QBtn, {
                          key: 5,
                          dense: "",
                          outline: "",
                          "no-caps": "",
                          size: "sm",
                          color: "grey-8",
                          icon: "mdi-merge",
                          label: $setup.t("diachronicViews.synchronicOrganizer.mergeIntoAction"),
                          onClick: $setup.onPromptMergeInto
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixMergeIntoHierarchy")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label"])) : issue.type === "no_parent" ? (openBlock(), createBlock(QBtn, {
                          key: 6,
                          dense: "",
                          unelevated: "",
                          "no-caps": "",
                          size: "sm",
                          color: "primary",
                          icon: "mdi-folder-move-outline",
                          label: $setup.t("diachronicViews.synchronicOrganizer.groupUnderParentAction"),
                          onClick: $setup.onPromptGroupUnderParent
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixGroupUnderParent")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label"])) : issue.type === "default_name" ? (openBlock(), createBlock(QBtn, {
                          key: 7,
                          dense: "",
                          unelevated: "",
                          "no-caps": "",
                          size: "sm",
                          color: "negative",
                          icon: "mdi-delete-outline",
                          label: $setup.t("diachronicViews.synchronicOrganizer.deleteCategoryAction"),
                          onClick: $setup.onConfirmDeleteCategory
                        }, {
                          default: withCtx(() => [
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.tooltipFixDeleteCategory")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["label"])) : createCommentVNode("", true)
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ], 2),
                $setup.instancesForIssue(issue).length ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  createBaseVNode("div", _hoisted_19, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.affectedInstancesTitle", { count: $setup.instancesForIssue(issue).length })), 1),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($setup.instancesForIssue(issue), (inst) => {
                    return openBlock(), createElementBlock("div", {
                      key: inst.id,
                      class: "instance-card q-pa-sm q-mb-sm"
                    }, [
                      createBaseVNode("div", _hoisted_20, [
                        createBaseVNode("div", _hoisted_21, [
                          createVNode(QIcon, {
                            name: "mdi-comment-text-outline",
                            size: "14px",
                            color: "primary"
                          }),
                          createBaseVNode("span", _hoisted_22, toDisplayString(inst.interviewLabel), 1),
                          _cache[14] || (_cache[14] = createBaseVNode("span", { class: "text-grey-5" }, "›", -1)),
                          createVNode(QIcon, {
                            name: "mdi-alpha-d-box-outline",
                            size: "14px",
                            color: "grey-8"
                          }),
                          createBaseVNode("span", _hoisted_23, [
                            createTextVNode(toDisplayString(inst.momentName) + " ", 1),
                            createVNode(QTooltip, {
                              anchor: "bottom left",
                              self: "top left",
                              class: "bg-white text-grey-9 shadow-3 moment-desc-tooltip"
                            }, {
                              default: withCtx(() => [
                                createBaseVNode("div", _hoisted_24, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.momentDescriptemsTooltipTitle", { count: inst.momentDescriptems.length })), 1),
                                inst.momentDescriptems.length ? (openBlock(), createElementBlock("div", _hoisted_25, [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(inst.momentDescriptems, (md) => {
                                    return openBlock(), createElementBlock("div", {
                                      key: md.id,
                                      class: "moment-tooltip-quote"
                                    }, " “" + toDisplayString(md.text) + "” ", 1);
                                  }), 128))
                                ])) : (openBlock(), createElementBlock("div", _hoisted_26, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noMomentDescriptems")), 1))
                              ]),
                              _: 2
                            }, 1024)
                          ])
                        ]),
                        createBaseVNode("div", _hoisted_27, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.instanceProblemBadges(inst, issue.type), (badge) => {
                            return openBlock(), createBlock(QBadge, {
                              key: badge.key,
                              dense: "",
                              color: badge.color,
                              "text-color": badge.textColor,
                              class: "cursor-help"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(badge.label) + " ", 1),
                                createVNode(QTooltip, null, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(badge.tooltip), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["color", "text-color"]);
                          }), 128)),
                          createVNode(QBtn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            color: "primary",
                            icon: "mdi-open-in-new",
                            title: $setup.t("diachronicViews.synchronicOrganizer.openMomentTooltip"),
                            onClick: ($event) => $setup.emit("openMoment", { interviewId: inst.interviewId, momentId: inst.momentId, modelId: inst.specificSynchronicModelId })
                          }, null, 8, ["title", "onClick"])
                        ])
                      ]),
                      createVNode($setup["SynchronicMomentModelGraph"], {
                        "model-id": inst.specificSynchronicModelId,
                        "highlighted-ssc-id": inst.id,
                        "interview-id": inst.interviewId,
                        "model-records": $props.recordsByModelId?.get(inst.specificSynchronicModelId),
                        notation: $props.notation ?? "uml",
                        onSelectCategory: _cache[9] || (_cache[9] = ($event) => $setup.emit("selectCategory", $event))
                      }, null, 8, ["model-id", "highlighted-ssc-id", "interview-id", "model-records", "notation"])
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1032, ["name"]);
          }), 128)),
          createVNode(QTabPanel, {
            name: "instances",
            class: "q-pa-md"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList($props.node.instances, (inst) => {
                return openBlock(), createElementBlock("div", {
                  key: inst.id,
                  class: "instance-card q-pa-sm q-mb-md"
                }, [
                  createBaseVNode("div", _hoisted_28, [
                    createBaseVNode("div", _hoisted_29, [
                      createVNode(QIcon, {
                        name: "mdi-comment-text-outline",
                        size: "14px",
                        color: "primary"
                      }),
                      createBaseVNode("span", _hoisted_30, toDisplayString(inst.interviewLabel), 1),
                      _cache[15] || (_cache[15] = createBaseVNode("span", { class: "text-grey-5" }, "›", -1)),
                      createVNode(QIcon, {
                        name: "mdi-alpha-d-box-outline",
                        size: "14px",
                        color: "grey-8"
                      }),
                      createBaseVNode("span", _hoisted_31, [
                        createTextVNode(toDisplayString(inst.momentName) + " ", 1),
                        createVNode(QTooltip, {
                          anchor: "bottom left",
                          self: "top left",
                          class: "bg-white text-grey-9 shadow-3 moment-desc-tooltip"
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("div", _hoisted_32, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.momentDescriptemsTooltipTitle", { count: inst.momentDescriptems.length })), 1),
                            inst.momentDescriptems.length ? (openBlock(), createElementBlock("div", _hoisted_33, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(inst.momentDescriptems, (md) => {
                                return openBlock(), createElementBlock("div", {
                                  key: md.id,
                                  class: "moment-tooltip-quote"
                                }, " “" + toDisplayString(md.text) + "” ", 1);
                              }), 128))
                            ])) : (openBlock(), createElementBlock("div", _hoisted_34, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noMomentDescriptems")), 1))
                          ]),
                          _: 2
                        }, 1024)
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_35, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.instanceProblemBadges(inst), (badge) => {
                        return openBlock(), createBlock(QBadge, {
                          key: badge.key,
                          dense: "",
                          color: badge.color,
                          "text-color": badge.textColor,
                          class: "cursor-help"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(badge.label) + " ", 1),
                            createVNode(QTooltip, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(badge.tooltip), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1032, ["color", "text-color"]);
                      }), 128)),
                      createVNode(QBtn, {
                        flat: "",
                        dense: "",
                        size: "xs",
                        color: "primary",
                        icon: "mdi-open-in-new",
                        title: $setup.t("diachronicViews.synchronicOrganizer.openMomentTooltip"),
                        onClick: ($event) => $setup.emit("openMoment", { interviewId: inst.interviewId, momentId: inst.momentId, modelId: inst.specificSynchronicModelId })
                      }, null, 8, ["title", "onClick"])
                    ])
                  ]),
                  createVNode($setup["SynchronicMomentModelGraph"], {
                    "model-id": inst.specificSynchronicModelId,
                    "highlighted-ssc-id": inst.id,
                    "interview-id": inst.interviewId,
                    "model-records": $props.recordsByModelId?.get(inst.specificSynchronicModelId),
                    notation: $props.notation ?? "uml",
                    onSelectCategory: _cache[10] || (_cache[10] = ($event) => $setup.emit("selectCategory", $event))
                  }, null, 8, ["model-id", "highlighted-ssc-id", "interview-id", "model-records", "notation"])
                ]);
              }), 128))
            ]),
            _: 1
          }),
          createVNode(QTabPanel, {
            name: "hierarchy",
            class: "q-pa-md"
          }, {
            default: withCtx(() => [
              createVNode($setup["SynchronicContextMiniGraph"], {
                node: $props.node,
                notation: $props.notation ?? "uml",
                onSelectCategory: _cache[11] || (_cache[11] = ($event) => $setup.emit("selectCategory", $event))
              }, null, 8, ["node", "notation"]),
              createBaseVNode("div", _hoisted_36, [
                createBaseVNode("div", _hoisted_37, [
                  createBaseVNode("div", _hoisted_38, [
                    createBaseVNode("div", _hoisted_39, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.parentsLabel")), 1),
                    $props.node.parents.length ? (openBlock(), createElementBlock("div", _hoisted_40, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList($props.node.parents, (p) => {
                        return openBlock(), createBlock(QChip, {
                          key: p.name,
                          clickable: "",
                          dense: "",
                          square: "",
                          size: "sm",
                          color: "grey-2",
                          "text-color": "grey-9",
                          icon: "mdi-arrow-up-left",
                          onClick: ($event) => $setup.emit("selectCategory", p.name)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(p.name) + " (" + toDisplayString(p.count) + ") ", 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"]);
                      }), 128))
                    ])) : (openBlock(), createElementBlock("div", _hoisted_41, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.rootInAllInstances")), 1))
                  ])
                ]),
                createBaseVNode("div", _hoisted_42, [
                  createBaseVNode("div", _hoisted_43, [
                    createBaseVNode("div", _hoisted_44, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.childrenLabel")), 1),
                    $props.node.childrenNames.length ? (openBlock(), createElementBlock("div", _hoisted_45, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList($props.node.childrenNames, (ch) => {
                        return openBlock(), createBlock(QChip, {
                          key: ch,
                          clickable: "",
                          dense: "",
                          square: "",
                          size: "sm",
                          color: "blue-1",
                          "text-color": "primary",
                          icon: "mdi-subdirectory-arrow-right",
                          onClick: ($event) => $setup.emit("selectCategory", ch)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(ch), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"]);
                      }), 128))
                    ])) : (openBlock(), createElementBlock("div", _hoisted_46, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.noChildren")), 1))
                  ])
                ])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode($setup["SynchronicCategoryPickerDialog"], {
        modelValue: $setup.mergePickerOpen,
        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $setup.mergePickerOpen = $event),
        report: $props.report,
        "exclude-key": $props.node.key,
        "source-display-name": $props.node.displayName,
        onConfirm: $setup.onConfirmMergeTarget
      }, null, 8, ["modelValue", "report", "exclude-key", "source-display-name"])
    ], 64))
  ]);
}
const SynchronicCategoryInspector = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-420538e7"], ["__file", "SynchronicCategoryInspector.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicOrganizerView"
  },
  __name: "SynchronicOrganizerView",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const $q = useQuasar();
    const route = useRoute();
    const router = useRouter();
    const istore = useInterfaceStore();
    const history = useHistory();
    const { t } = useDiachronicI18n();
    const { auditReport, recordsByModelId, allCategoryKeys } = useSynchronicAuditData(toRef(props, "projectId"));
    const {
      renameOrMergeInstances,
      unifyAbstractionType,
      toggleContextualizeInstances,
      unifyCategoryColor,
      reparentInstancesUnderCategory,
      deleteCategoryInstances
    } = useSynchronicMutations();
    const activeFilter = ref("all");
    const searchQuery = ref("");
    const selectedKey = ref(null);
    const splitterRatio = ref(26);
    const helpDialogOpen = ref(false);
    const notation = ref("uml");
    let lastSidebarHighlightedEls = [];
    const navHistory = ref([]);
    const navIndex = ref(-1);
    let isNavigatingHistory = false;
    function findPreviousValidNavIndex() {
      const nodes = auditReport.value.nodesByName;
      for (let i = navIndex.value - 1; i >= 0; i--) {
        const key = navHistory.value[i];
        if (key && nodes[key] && key !== selectedKey.value) return i;
      }
      return -1;
    }
    function findNextValidNavIndex() {
      const nodes = auditReport.value.nodesByName;
      for (let i = navIndex.value + 1; i < navHistory.value.length; i++) {
        const key = navHistory.value[i];
        if (key && nodes[key] && key !== selectedKey.value) return i;
      }
      return -1;
    }
    const canGoBack = computed(() => findPreviousValidNavIndex() !== -1);
    const canGoForward = computed(() => findNextValidNavIndex() !== -1);
    function goBack() {
      const idx = findPreviousValidNavIndex();
      if (idx === -1) return;
      isNavigatingHistory = true;
      navIndex.value = idx;
      selectedKey.value = navHistory.value[idx] ?? null;
      isNavigatingHistory = false;
    }
    function goForward() {
      const idx = findNextValidNavIndex();
      if (idx === -1) return;
      isNavigatingHistory = true;
      navIndex.value = idx;
      selectedKey.value = navHistory.value[idx] ?? null;
      isNavigatingHistory = false;
    }
    async function focusCategoryInLeftSidebar(categoryKey) {
      for (const el of lastSidebarHighlightedEls) {
        el.style.outline = "";
        el.style.borderRadius = "";
      }
      lastSidebarHighlightedEls = [];
      if (!categoryKey) return;
      const sidebar = document.querySelector(".diachronic-sidebar-pane");
      if (!sidebar) return;
      const containers = sidebar.querySelectorAll("[data-genericcategory]");
      const targets = [];
      for (const el of containers) {
        if (el.getAttribute("data-genericcategory") === categoryKey) {
          targets.push(el);
        }
      }
      if (!targets.length) return;
      let cursor = targets[0].parentElement;
      let expandedAny = false;
      while (cursor && cursor !== sidebar) {
        if (cursor.classList.contains("expansion-body") && cursor.style.display === "none") {
          const parentItem = cursor.parentElement;
          const toggleBtn = parentItem?.querySelector(":scope > .expansion-header .expansion-icon");
          if (toggleBtn) {
            toggleBtn.click();
            expandedAny = true;
          }
        }
        cursor = cursor.parentElement;
      }
      if (expandedAny) {
        await nextTick();
      }
      for (const target of targets) {
        const headerEl = target.querySelector(".genericsynchroniccategory-name") ?? target;
        headerEl.style.outline = "2px solid #1976d2";
        headerEl.style.borderRadius = "3px";
        lastSidebarHighlightedEls.push(headerEl);
      }
      lastSidebarHighlightedEls[0]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    watch(selectedKey, (key) => {
      if (key && !isNavigatingHistory) {
        const current = navHistory.value[navIndex.value];
        if (current !== key) {
          const nextStack = navHistory.value.slice(0, navIndex.value + 1);
          nextStack.push(key);
          if (nextStack.length > 100) {
            nextStack.shift();
          }
          navHistory.value = nextStack;
          navIndex.value = nextStack.length - 1;
        }
      }
      void focusCategoryInLeftSidebar(key);
    }, { immediate: true });
    const filteredKeys = computed(() => {
      const query = searchQuery.value.trim().toLowerCase();
      const filter = activeFilter.value;
      const nodes = auditReport.value.nodesByName;
      return allCategoryKeys.value.filter((key) => {
        const node = nodes[key];
        if (!node) return false;
        if (query) {
          const hay = `${node.displayName} ${node.key}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        if (filter === "all") return true;
        if (filter === "error" || filter === "warning" || filter === "info") {
          return node.issues.some((iss) => iss.severity === filter);
        }
        return node.issues.some((iss) => iss.type === filter);
      });
    });
    const selectedNode = computed(
      () => selectedKey.value ? auditReport.value.nodesByName[selectedKey.value] ?? null : null
    );
    watch(
      [() => route.query.category, () => auditReport.value.nodesByName],
      ([rawCat, nodesByName]) => {
        const requested = typeof rawCat === "string" ? rawCat : "";
        if (requested && nodesByName[requested]) {
          activeFilter.value = "all";
          searchQuery.value = "";
          selectedKey.value = requested;
        }
      },
      { immediate: true }
    );
    watch(
      [filteredKeys, () => auditReport.value.nodesByName],
      () => {
        if (!filteredKeys.value.length) {
          if (selectedKey.value && !auditReport.value.nodesByName[selectedKey.value]) {
            selectedKey.value = null;
          }
          return;
        }
        if (!selectedKey.value || !filteredKeys.value.includes(selectedKey.value)) {
          selectedKey.value = filteredKeys.value[0] ?? null;
        }
      },
      { immediate: true }
    );
    function findKeyForInstanceId(instanceId) {
      if (!instanceId) return null;
      for (const [key, node] of Object.entries(auditReport.value.nodesByName)) {
        if (node.instances.some((i) => i.id === instanceId)) {
          return key;
        }
      }
      return null;
    }
    function onRenameOrMerge(payload) {
      const source = auditReport.value.nodesByName[payload.sourceKey];
      if (!source) return;
      const targetNode = auditReport.value.nodesByName[payload.targetName];
      const firstInstId = source.instances[0]?.id;
      const ok = renameOrMergeInstances(
        source.instances.map((i) => i.id),
        source.displayName,
        payload.targetName,
        targetNode ? targetNode.color : void 0
      );
      if (ok) {
        selectedKey.value = findKeyForInstanceId(firstInstId) ?? payload.targetName;
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.renamedNotify", {
            source: source.displayName,
            target: payload.targetName,
            count: source.instanceCount
          }),
          timeout: 2400
        });
      }
    }
    function onUnifyAbstraction(payload) {
      const node = auditReport.value.nodesByName[payload.categoryKey];
      if (!node) return;
      const internalIds = node.instances.filter((i) => i.childrenGenericNames.length > 0).map((i) => i.id);
      if (!internalIds.length) return;
      if (unifyAbstractionType(internalIds, node.displayName, payload.targetType)) {
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.unifiedAbstractionNotify", {
            category: node.displayName,
            type: payload.targetType || "generic"
          }),
          timeout: 2200
        });
      }
    }
    function onToggleSlash(payload) {
      const node = auditReport.value.nodesByName[payload.categoryKey];
      if (!node) return;
      const baseName = node.displayName.replace(/\/$/, "");
      const eligibleInstances = payload.enable ? node.instances.filter((i) => !i.isRootInstance) : node.instances;
      const firstUpdatedId = eligibleInstances[0]?.id;
      const result = toggleContextualizeInstances(
        node.instances.map((i) => ({
          id: i.id,
          rawName: i.rawName,
          isRootInstance: i.isRootInstance
        })),
        node.displayName,
        payload.enable
      );
      if (result.updatedCount > 0) {
        const nextKey = findKeyForInstanceId(firstUpdatedId);
        if (nextKey) {
          selectedKey.value = nextKey;
        }
        if (payload.enable) {
          const updatedIdSet = new Set(eligibleInstances.map((i) => i.id));
          const createdGroupCount = Object.values(auditReport.value.nodesByName).filter(
            (n) => n.instances.some((i) => updatedIdSet.has(i.id))
          ).length;
          $q.notify({
            type: "positive",
            message: result.skippedRootCount > 0 ? t("diachronicViews.synchronicOrganizer.contextualizedWithRootsNotify", {
              category: baseName,
              groups: createdGroupCount,
              count: result.updatedCount,
              skipped: result.skippedRootCount
            }) : t("diachronicViews.synchronicOrganizer.contextualizedSplitNotify", {
              category: baseName,
              groups: createdGroupCount,
              count: result.updatedCount
            }),
            timeout: 4200
          });
        } else {
          $q.notify({
            type: "positive",
            message: t("diachronicViews.synchronicOrganizer.decontextualizedNotify", {
              category: node.displayName
            }),
            timeout: 2400
          });
        }
      }
    }
    function onHarmonizeColor(payload) {
      const node = auditReport.value.nodesByName[payload.categoryKey];
      if (!node) return;
      if (unifyCategoryColor(node.instances.map((i) => i.id), node.displayName, payload.color)) {
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.harmonizedColorNotify", {
            category: node.displayName
          }),
          timeout: 2200
        });
      }
    }
    function onGroupRootsUnderParent(payload) {
      const node = auditReport.value.nodesByName[payload.categoryKey];
      if (!node) return;
      const rootInsts = node.instances.filter((i) => i.isRootInstance);
      if (!rootInsts.length) return;
      const trimmedParent = payload.parentName.trim();
      const existingParent = auditReport.value.nodesByName[trimmedParent];
      const firstInstId = rootInsts[0]?.id;
      const ok = reparentInstancesUnderCategory(
        rootInsts.map((i) => ({
          id: i.id,
          specificSynchronicModelId: i.specificSynchronicModelId,
          interviewId: i.interviewId
        })),
        node.displayName,
        trimmedParent,
        props.projectId,
        existingParent?.dominantAbstractionType ?? "",
        existingParent?.color ?? ""
      );
      if (ok) {
        const nextKey = findKeyForInstanceId(firstInstId);
        if (nextKey) selectedKey.value = nextKey;
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.groupedRootsUnderNotify", {
            count: rootInsts.length,
            category: node.displayName,
            parent: trimmedParent
          }),
          timeout: 2400
        });
      }
    }
    function onDeleteCategory(categoryKey) {
      const node = auditReport.value.nodesByName[categoryKey];
      if (!node) return;
      const ok = deleteCategoryInstances(
        node.instances.map((i) => i.id),
        node.displayName || categoryKey
      );
      if (ok) {
        const remainingDefault = Object.keys(auditReport.value.nodesByName).filter((k) => auditReport.value.nodesByName[k]?.issues.some((i) => i.type === "default_name")).sort((a, b) => a.localeCompare(b));
        if (remainingDefault.length > 0) {
          selectedKey.value = remainingDefault[0];
        } else {
          activeFilter.value = "all";
          searchQuery.value = "";
          selectedKey.value = allCategoryKeys.value[0] ?? null;
        }
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.deletedNotify", {
            category: node.displayName || categoryKey,
            count: node.instanceCount
          }),
          timeout: 2400
        });
      }
    }
    function onGroupUnderParent(payload) {
      const node = auditReport.value.nodesByName[payload.categoryKey];
      if (!node) return;
      const trimmedParent = payload.parentName.trim();
      const existingParent = auditReport.value.nodesByName[trimmedParent];
      const firstInstId = node.instances[0]?.id;
      const ok = reparentInstancesUnderCategory(
        node.instances.map((i) => ({
          id: i.id,
          specificSynchronicModelId: i.specificSynchronicModelId,
          interviewId: i.interviewId
        })),
        node.displayName,
        trimmedParent,
        props.projectId,
        existingParent?.dominantAbstractionType ?? "",
        existingParent?.color ?? ""
      );
      if (ok) {
        const nextKey = findKeyForInstanceId(firstInstId);
        if (nextKey) selectedKey.value = nextKey;
        $q.notify({
          type: "positive",
          message: t("diachronicViews.synchronicOrganizer.groupedUnderNotify", {
            category: node.displayName,
            parent: trimmedParent
          }),
          timeout: 2400
        });
      }
    }
    function onDropCategory(payload) {
      const source = auditReport.value.nodesByName[payload.sourceKey];
      const target = auditReport.value.nodesByName[payload.targetKey];
      if (!source || !target) return;
      $q.dialog({
        title: t("diachronicViews.synchronicOrganizer.dropChoiceTitle"),
        message: t("diachronicViews.synchronicOrganizer.dropChoiceMessage", {
          source: source.displayName,
          target: target.displayName
        }),
        options: {
          type: "radio",
          model: "reparent",
          items: [
            {
              label: t("diachronicViews.synchronicOrganizer.dropOptionReparent", {
                source: source.displayName,
                target: target.displayName
              }),
              value: "reparent"
            },
            {
              label: t("diachronicViews.synchronicOrganizer.dropOptionMerge", {
                source: source.displayName,
                target: target.displayName
              }),
              value: "merge"
            }
          ]
        },
        cancel: true,
        persistent: true
      }).onOk((choice) => {
        if (choice === "merge") {
          onRenameOrMerge({ sourceKey: source.key, targetName: target.displayName });
        } else {
          onGroupUnderParent({ categoryKey: source.key, parentName: target.displayName });
        }
      });
    }
    function onOpenMoment(payload) {
      if (!payload.interviewId) return;
      if (payload.momentId) {
        istore.setHighlightedMomentId(payload.momentId);
      }
      if (payload.modelId) {
        istore.setEditedSpecificSynchronicModelId(payload.modelId);
      }
      void router.push({
        name: "interview-detail",
        params: {
          projectId: props.projectId,
          interviewId: payload.interviewId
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
      void focusCategoryInLeftSidebar(null);
    });
    const __returned__ = { props, $q, route, router, istore, history, t, auditReport, recordsByModelId, allCategoryKeys, renameOrMergeInstances, unifyAbstractionType, toggleContextualizeInstances, unifyCategoryColor, reparentInstancesUnderCategory, deleteCategoryInstances, activeFilter, searchQuery, selectedKey, splitterRatio, helpDialogOpen, notation, get lastSidebarHighlightedEls() {
      return lastSidebarHighlightedEls;
    }, set lastSidebarHighlightedEls(v) {
      lastSidebarHighlightedEls = v;
    }, navHistory, navIndex, get isNavigatingHistory() {
      return isNavigatingHistory;
    }, set isNavigatingHistory(v) {
      isNavigatingHistory = v;
    }, findPreviousValidNavIndex, findNextValidNavIndex, canGoBack, canGoForward, goBack, goForward, focusCategoryInLeftSidebar, filteredKeys, selectedNode, findKeyForInstanceId, onRenameOrMerge, onUnifyAbstraction, onToggleSlash, onHarmonizeColor, onGroupRootsUnderParent, onDeleteCategory, onGroupUnderParent, onDropCategory, onOpenMoment, onKeydownUndoRedo, SynchronicAuditSummaryBar, SynchronicAuditHelpDialog, SynchronicHierarchyTree, SynchronicCategoryInspector };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "synchronic-organizer-root column no-wrap" };
const _hoisted_2 = { class: "view-header-bar row items-center justify-between q-px-md q-py-xs bg-white" };
const _hoisted_3 = { class: "row items-center q-gutter-sm no-wrap min-w-0" };
const _hoisted_4 = { class: "row items-center no-wrap nav-history-group" };
const _hoisted_5 = { class: "text-subtitle1 text-weight-bold ellipsis" };
const _hoisted_6 = { class: "text-caption text-grey-7 gt-sm" };
const _hoisted_7 = { class: "row items-center q-gutter-xs" };
const _hoisted_8 = { class: "col organizer-body overflow-hidden" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("div", _hoisted_3, [
        createBaseVNode("div", _hoisted_4, [
          createVNode(QBtn, {
            flat: "",
            dense: "",
            round: "",
            size: "sm",
            icon: "mdi-arrow-left",
            color: "grey-8",
            disable: !$setup.canGoBack,
            "aria-label": $setup.t("diachronicViews.synchronicOrganizer.navBackTooltip"),
            onClick: $setup.goBack
          }, {
            default: withCtx(() => [
              createVNode(QTooltip, null, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.navBackTooltip")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["disable", "aria-label"]),
          createVNode(QBtn, {
            flat: "",
            dense: "",
            round: "",
            size: "sm",
            icon: "mdi-arrow-right",
            color: "grey-8",
            disable: !$setup.canGoForward,
            "aria-label": $setup.t("diachronicViews.synchronicOrganizer.navForwardTooltip"),
            onClick: $setup.goForward
          }, {
            default: withCtx(() => [
              createVNode(QTooltip, null, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.navForwardTooltip")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["disable", "aria-label"])
        ]),
        createVNode(QSeparator, {
          vertical: "",
          inset: "",
          class: "q-mx-xs"
        }),
        createVNode(QIcon, {
          name: "mdi-file-tree-outline",
          color: "primary",
          size: "sm"
        }),
        createBaseVNode("span", _hoisted_5, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.title")), 1),
        createBaseVNode("span", _hoisted_6, toDisplayString($setup.t("diachronicViews.synchronicOrganizer.subtitle")), 1)
      ]),
      createBaseVNode("div", _hoisted_7, [
        createVNode(QBtnToggle, {
          modelValue: $setup.notation,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.notation = $event),
          dense: "",
          "no-caps": "",
          unelevated: "",
          size: "xs",
          "toggle-color": "primary",
          color: "grey-2",
          "text-color": "grey-9",
          options: [
            { label: $setup.t("synchronicSvg.notationUml"), value: "uml" },
            { label: $setup.t("synchronicSvg.notationHistoric"), value: "historic" }
          ]
        }, null, 8, ["modelValue", "options"]),
        createVNode(QSeparator, {
          vertical: "",
          inset: "",
          class: "q-mx-xs"
        }),
        createVNode(QBadge, {
          color: "blue-1",
          "text-color": "primary",
          class: "text-weight-bold"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.headerStats", {
              categories: $setup.auditReport.counts.totalCategories,
              instances: $setup.auditReport.counts.totalInstances
            })), 1)
          ]),
          _: 1
        }),
        createVNode(QBtn, {
          flat: "",
          dense: "",
          "no-caps": "",
          size: "sm",
          color: "primary",
          icon: "mdi-help-circle-outline",
          label: $setup.t("diachronicViews.synchronicOrganizer.helpButtonLabel"),
          onClick: _cache[1] || (_cache[1] = ($event) => $setup.helpDialogOpen = true)
        }, {
          default: withCtx(() => [
            createVNode(QTooltip, null, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.t("diachronicViews.synchronicOrganizer.helpButtonTooltip")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ]),
    createVNode($setup["SynchronicAuditSummaryBar"], {
      "active-filter": $setup.activeFilter,
      "onUpdate:activeFilter": _cache[2] || (_cache[2] = ($event) => $setup.activeFilter = $event),
      "search-query": $setup.searchQuery,
      "onUpdate:searchQuery": _cache[3] || (_cache[3] = ($event) => $setup.searchQuery = $event),
      counts: $setup.auditReport.counts
    }, null, 8, ["active-filter", "search-query", "counts"]),
    createBaseVNode("div", _hoisted_8, [
      createVNode(QSplitter, {
        modelValue: $setup.splitterRatio,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.splitterRatio = $event),
        class: "organizer-splitter",
        "before-class": "column no-wrap overflow-hidden full-height",
        "after-class": "column no-wrap overflow-hidden full-height",
        limits: [18, 42]
      }, {
        before: withCtx(() => [
          createVNode($setup["SynchronicHierarchyTree"], {
            report: $setup.auditReport,
            "filtered-keys": $setup.filteredKeys,
            "selected-key": $setup.selectedKey,
            "has-active-filter": $setup.activeFilter !== "all",
            onSelect: _cache[4] || (_cache[4] = ($event) => $setup.selectedKey = $event),
            onDropCategory: $setup.onDropCategory
          }, null, 8, ["report", "filtered-keys", "selected-key", "has-active-filter"])
        ]),
        after: withCtx(() => [
          createVNode($setup["SynchronicCategoryInspector"], {
            node: $setup.selectedNode,
            report: $setup.auditReport,
            "records-by-model-id": $setup.recordsByModelId,
            "all-category-keys": $setup.allCategoryKeys,
            "preferred-issue-filter": $setup.activeFilter,
            notation: $setup.notation,
            onSelectCategory: _cache[5] || (_cache[5] = ($event) => $setup.selectedKey = $event),
            onRenameOrMerge: $setup.onRenameOrMerge,
            onMergeInto: $setup.onRenameOrMerge,
            onUnifyAbstraction: $setup.onUnifyAbstraction,
            onToggleSlash: $setup.onToggleSlash,
            onHarmonizeColor: $setup.onHarmonizeColor,
            onGroupUnderParent: $setup.onGroupUnderParent,
            onGroupRootsUnderParent: $setup.onGroupRootsUnderParent,
            onDeleteCategory: $setup.onDeleteCategory,
            onOpenMoment: $setup.onOpenMoment
          }, null, 8, ["node", "report", "records-by-model-id", "all-category-keys", "preferred-issue-filter", "notation"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode($setup["SynchronicAuditHelpDialog"], {
      modelValue: $setup.helpDialogOpen,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.helpDialogOpen = $event)
    }, null, 8, ["modelValue"])
  ]);
}
const SynchronicOrganizerView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-389eb882"], ["__file", "SynchronicOrganizerView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicOrganizerPage"
  },
  __name: "SynchronicOrganizerPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const __returned__ = { props, store, project, SynchronicOrganizerView };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "fit" }, {
    default: withCtx(() => [
      $setup.project ? (openBlock(), createBlock($setup["SynchronicOrganizerView"], {
        key: 0,
        "project-id": $props.projectId
      }, null, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const SynchronicOrganizerPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "SynchronicOrganizerPage.vue"]]);
export {
  SynchronicOrganizerPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU3luY2hyb25pY09yZ2FuaXplclBhZ2UtQktUandnVkcuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdC50cyIsIi4uLy4uLy4uL3NyYy9jb21wb3NhYmxlcy91c2VTeW5jaHJvbmljQXVkaXREYXRhLnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TeW5jaHJvbmljQXVkaXRTdW1tYXJ5QmFyLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvU3luY2hyb25pY0F1ZGl0SGVscERpYWxvZy52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL1N5bmNocm9uaWNIaWVyYXJjaHlUcmVlLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvU3luY2hyb25pY0NhdGVnb3J5UGlja2VyRGlhbG9nLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvU3luY2hyb25pY0NvbnRleHRNaW5pR3JhcGgudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TeW5jaHJvbmljSXNzdWVEaWFncmFtLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvU3luY2hyb25pY01vbWVudE1vZGVsR3JhcGgudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TeW5jaHJvbmljQ2F0ZWdvcnlJbnNwZWN0b3IudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvZGlhY2hyb25pYy9TeW5jaHJvbmljT3JnYW5pemVyVmlldy52dWUiLCIuLi8uLi8uLi9zcmMvcGFnZXMvU3luY2hyb25pY09yZ2FuaXplclBhZ2UudnVlIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogUHVyZSBhdWRpdCAmIHN0cnVjdHVyYWwgYW5hbHlzaXMgZW5naW5lIGZvciDOvFBNVCdzIG1lcmdlZCBHZW5lcmljIFN5bmNocm9uaWNcbiAqIE1vZGVsLlxuICpcbiAqIENvbXB1dGVzIDMgc2V2ZXJpdHkgbGV2ZWxzIG9mIGRpYWdub3N0aWNzIGZyb20gZmxhdCBgUmF3U3NjUmVjb3JkYCBlbnRyaWVzXG4gKiAoZXh0cmFjdGVkIGZyb20gYWN0aXZlIGludGVydmlld3MnIGBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeWAgaW5zdGFuY2VzKTpcbiAqIDEuIGBlcnJvcmAgICDigJQgU3RyaWN0IGluY29uc2lzdGVuY2llcyAoaGllcmFyY2hpY2FsIGN5Y2xlcyBpbmNsdWRpbmcgaXNvbGF0ZWRcbiAqICAgICAgICAgICAgICAgIHBhcnRpYWwtcm9vdCBsb29wcywgYGFic3RyYWN0aW9uVHlwZWAgY29uZmxpY3RzKVxuICogMi4gYHdhcm5pbmdgIOKAlCBTdHJ1Y3R1cmFsIGFtYmlndWl0aWVzIChtdWx0aS1wYXJlbnQgY2F0ZWdvcmllcyAvIGNhbmRpZGF0ZXNcbiAqICAgICAgICAgICAgICAgIGZvciBgL2AgY29udGV4dHVhbGl6YXRpb24sIHBhcnRpYWwgcm9vdHMsIGR1YWwgaW50ZXJuYWwvbGVhZlxuICogICAgICAgICAgICAgICAgcm9sZXMsIGNvbG9yIGNvbmZsaWN0cylcbiAqIDMuIGBpbmZvYCAgICDigJQgQ29udmVyZ2VuY2UgJiBjbGVhbnVwIG9wcG9ydHVuaXRpZXMgKGxleGljYWwgbmVhci1kdXBsaWNhdGVzLFxuICogICAgICAgICAgICAgICAgcmVzaWR1YWwgZGVmYXVsdCBuYW1lcyBsaWtlIGBTU0M1N2AsIHNpbmdsZXRvbnMpXG4gKi9cblxuLyoqIERpYWdub3N0aWMgc2V2ZXJpdHkgbGV2ZWwgZGlzcGxheWVkIGluIHRoZSBTeW5jaHJvbmljIE9yZ2FuaXplci4gKi9cbmV4cG9ydCB0eXBlIFN5bmNocm9uaWNJc3N1ZVNldmVyaXR5ID0gJ2Vycm9yJyB8ICd3YXJuaW5nJyB8ICdpbmZvJ1xuXG4vKiogTWFjaGluZS1yZWFkYWJsZSBkaWFnbm9zdGljIGNhdGVnb3J5IGlkZW50aWZpZXIuICovXG5leHBvcnQgdHlwZSBTeW5jaHJvbmljSXNzdWVUeXBlID1cbiAgfCAnY3ljbGUnXG4gIHwgJ2Fic3RyYWN0aW9uX2NvbmZsaWN0J1xuICB8ICdtdWx0aV9wYXJlbnQnXG4gIHwgJ3BhcnRpYWxfcm9vdCdcbiAgfCAnbWlzc2luZ19kZXNjcmlwdGVtJ1xuICB8ICdkdWFsX3JvbGUnXG4gIHwgJ2NvbG9yX2NvbmZsaWN0J1xuICB8ICduZWFyX2R1cGxpY2F0ZSdcbiAgfCAnZGVmYXVsdF9uYW1lJ1xuICB8ICdub19wYXJlbnQnXG4gIHwgJ3NpbmdsZXRvbidcblxuLyoqIEZpbHRlciBtb2RlIHN1cHBvcnRlZCBieSB0aGUgcmV1c2FibGUgYFN5bmNocm9uaWNBdWRpdFN1bW1hcnlCYXJgLiAqL1xuZXhwb3J0IHR5cGUgU3luY2hyb25pY0F1ZGl0RmlsdGVyID1cbiAgfCAnYWxsJ1xuICB8ICdlcnJvcidcbiAgfCAnd2FybmluZydcbiAgfCAnaW5mbydcbiAgfCAnbXVsdGlfcGFyZW50J1xuICB8ICdwYXJ0aWFsX3Jvb3QnXG4gIHwgJ21pc3NpbmdfZGVzY3JpcHRlbSdcbiAgfCAnbmVhcl9kdXBsaWNhdGUnXG4gIHwgJ25vX3BhcmVudCdcbiAgfCAnc2luZ2xldG9uJ1xuICB8ICdkZWZhdWx0X25hbWUnXG5cbi8qKiBWZXJiYXRpbSBkZXNjcmlwdGVtIGF0dGFjaGVkIHRvIGEgU3BlY2lmaWMgU3luY2hyb25pYyBDYXRlZ29yeSBpbnN0YW5jZS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgUmF3U3NjRGVzY3JpcHRlbSB7XG4gIGlkOiBzdHJpbmdcbiAgc3RhcnRJbmRleDogbnVtYmVyXG4gIGVuZEluZGV4OiBudW1iZXJcbiAgdGV4dDogc3RyaW5nXG59XG5cbi8qKiBGbGF0IGlucHV0IHJlY29yZCByZXByZXNlbnRpbmcgb25lIGBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeWAgaW5zdGFuY2UuICovXG5leHBvcnQgaW50ZXJmYWNlIFJhd1NzY1JlY29yZCB7XG4gIGlkOiBzdHJpbmdcbiAgcmF3TmFtZTogc3RyaW5nXG4gIC8qKiBFZmZlY3RpdmUgZ2VuZXJpYyBrZXkgKGFwcGx5aW5nIM68UE1UJ3MgdHJhaWxpbmcgYC9gIHBhcmVudCBxdWFsaWZpY2F0aW9uKS4gKi9cbiAgZ2VuZXJpY05hbWU6IHN0cmluZ1xuICAvKiogRGlzcGxheSBsYWJlbCB3aXRob3V0IHBhcmVudCBzdWZmaXggKHByZXNlcnZpbmcgdHJhaWxpbmcgYC9gIGlmIHByZXNlbnQpLiAqL1xuICBkaXNwbGF5TmFtZTogc3RyaW5nXG4gIC8qKiBXaGV0aGVyIHRoZSByYXcgbmFtZSBlbmRzIHdpdGggzrxQTVQncyBgL2AgY29udGV4dCBtYXJrZXIuICovXG4gIGlzQ29udGV4dHVhbGl6ZWQ6IGJvb2xlYW5cbiAgcGFyZW50SWQ6IHN0cmluZyB8IG51bGxcbiAgcGFyZW50R2VuZXJpY05hbWU6IHN0cmluZyB8IG51bGxcbiAgc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZDogc3RyaW5nXG4gIGlzUm9vdEluc3RhbmNlOiBib29sZWFuXG4gIGNoaWxkSW5kZXg/OiBudW1iZXJcbiAgYWJzdHJhY3Rpb25UeXBlOiBzdHJpbmdcbiAgY3JpdGVyaW9uOiBzdHJpbmdcbiAgY29sb3I6IHN0cmluZ1xuICBub3RlOiBzdHJpbmdcbiAgY2hpbGRyZW5HZW5lcmljTmFtZXM6IHN0cmluZ1tdXG4gIGludGVydmlld0lkOiBzdHJpbmdcbiAgaW50ZXJ2aWV3TGFiZWw6IHN0cmluZ1xuICBtb21lbnRJZDogc3RyaW5nXG4gIG1vbWVudE5hbWU6IHN0cmluZ1xuICBtb21lbnREZXNjcmlwdGVtczogUmF3U3NjRGVzY3JpcHRlbVtdXG4gIGRlc2NyaXB0ZW1zOiBSYXdTc2NEZXNjcmlwdGVtW11cbn1cblxuLyoqIFNpbmdsZSBkaWFnbm9zdGljIGl0ZW0gYXR0YWNoZWQgdG8gYSBnZW5lcmljIHN5bmNocm9uaWMgY2F0ZWdvcnkuICovXG5leHBvcnQgaW50ZXJmYWNlIFN5bmNocm9uaWNJc3N1ZSB7XG4gIGlkOiBzdHJpbmdcbiAgY2F0ZWdvcnlLZXk6IHN0cmluZ1xuICBzZXZlcml0eTogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHlcbiAgdHlwZTogU3luY2hyb25pY0lzc3VlVHlwZVxuICAvKiogU3RydWN0dXJlZCBtZXRhZGF0YSBjb25zdW1lZCBieSB0aGUgVUkgZm9yIGkxOG4gZm9ybWF0dGluZyBhbmQgcXVpY2sgZml4ZXMuICovXG4gIGRldGFpbHM6IHtcbiAgICBhYnN0cmFjdGlvblR5cGVzPzogc3RyaW5nW11cbiAgICBpc09ubHlFbXB0eU1peD86IGJvb2xlYW5cbiAgICBzdWdnZXN0ZWRBYnN0cmFjdGlvblR5cGU/OiAnYWdncmVnYXRpb24nIHwgJ3NwZWNpYWxpemF0aW9uJyB8ICcnXG4gICAgY3ljbGVQYXRoPzogc3RyaW5nW11cbiAgICBwYXJlbnRzPzogc3RyaW5nW11cbiAgICByb290Q291bnQ/OiBudW1iZXJcbiAgICB0b3RhbENvdW50PzogbnVtYmVyXG4gICAgdG90YWxDYXRlZ29yeUluc3RhbmNlcz86IG51bWJlclxuICAgIG1pc3NpbmdEZXNjcmlwdGVtQ291bnQ/OiBudW1iZXJcbiAgICBpbnRlcm5hbENvdW50PzogbnVtYmVyXG4gICAgbGVhZkNvdW50PzogbnVtYmVyXG4gICAgY29sb3JzPzogc3RyaW5nW11cbiAgICBuZWFyRHVwbGljYXRlUGVlcnM/OiBzdHJpbmdbXVxuICB9XG59XG5cbi8qKiBBZ2dyZWdhdGVkIHBhcmVudCByZWZlcmVuY2Ugd2l0aCBvY2N1cnJlbmNlIGNvdW50LiAqL1xuZXhwb3J0IGludGVyZmFjZSBHZW5lcmljUGFyZW50UmVmIHtcbiAgbmFtZTogc3RyaW5nXG4gIGNvdW50OiBudW1iZXJcbn1cblxuLyoqIEVucmljaGVkIGdlbmVyaWMgc3luY2hyb25pYyBjYXRlZ29yeSBub2RlIGNvbXB1dGVkIGJ5IGBjb21wdXRlU3luY2hyb25pY0F1ZGl0YC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGUge1xuICBrZXk6IHN0cmluZ1xuICBkaXNwbGF5TmFtZTogc3RyaW5nXG4gIGlzQ29udGV4dHVhbGl6ZWQ6IGJvb2xlYW5cbiAgaW5zdGFuY2VzOiBSYXdTc2NSZWNvcmRbXVxuICBpbnN0YW5jZUNvdW50OiBudW1iZXJcbiAgaW50ZXJ2aWV3Q291bnQ6IG51bWJlclxuICBkZXNjcmlwdGVtQ291bnQ6IG51bWJlclxuICBpc1N0cmljdFJvb3Q6IGJvb2xlYW5cbiAgaXNQYXJ0aWFsUm9vdDogYm9vbGVhblxuICBpc1VucmVhY2hhYmxlOiBib29sZWFuXG4gIHJvb3RDb3VudDogbnVtYmVyXG4gIHBhcmVudHM6IEdlbmVyaWNQYXJlbnRSZWZbXVxuICBjaGlsZHJlbk5hbWVzOiBzdHJpbmdbXVxuICBhYnN0cmFjdGlvblR5cGVzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+XG4gIGRvbWluYW50QWJzdHJhY3Rpb25UeXBlOiAnJyB8ICdhZ2dyZWdhdGlvbicgfCAnc3BlY2lhbGl6YXRpb24nXG4gIGNvbG9yOiBzdHJpbmdcbiAgaXNzdWVzOiBTeW5jaHJvbmljSXNzdWVbXVxuICBtYXhTZXZlcml0eTogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHkgfCBudWxsXG59XG5cbi8qKiBHcm91cCBvZiBsZXhpY2FsbHkgY2xvc2UgY2F0ZWdvcnkgbmFtZXMgKHBvdGVudGlhbCBkdXBsaWNhdGVzIHRvIG1lcmdlKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgTmVhckR1cGxpY2F0ZUdyb3VwIHtcbiAgbm9ybWFsaXplZEtleTogc3RyaW5nXG4gIGNhdGVnb3J5S2V5czogc3RyaW5nW11cbn1cblxuLyoqIEFnZ3JlZ2F0ZSBjb3VudGVycyBmb3IgdGhlIGF1ZGl0IHN1bW1hcnkgYmFyLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTeW5jaHJvbmljQXVkaXRDb3VudHMge1xuICB0b3RhbENhdGVnb3JpZXM6IG51bWJlclxuICB0b3RhbEluc3RhbmNlczogbnVtYmVyXG4gIGVycm9yOiBudW1iZXJcbiAgd2FybmluZzogbnVtYmVyXG4gIGluZm86IG51bWJlclxuICBtdWx0aVBhcmVudDogbnVtYmVyXG4gIHBhcnRpYWxSb290OiBudW1iZXJcbiAgbWlzc2luZ0Rlc2NyaXB0ZW06IG51bWJlclxuICBuZWFyRHVwbGljYXRlOiBudW1iZXJcbiAgbm9QYXJlbnQ6IG51bWJlclxuICBzaW5nbGV0b246IG51bWJlclxuICBkZWZhdWx0TmFtZTogbnVtYmVyXG59XG5cbi8qKiBDb21wbGV0ZSBvdXRwdXQgb2YgYGNvbXB1dGVTeW5jaHJvbmljQXVkaXRgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTeW5jaHJvbmljQXVkaXRSZXBvcnQge1xuICBub2Rlc0J5TmFtZTogUmVjb3JkPHN0cmluZywgR2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGU+XG4gIHN0cmljdFJvb3RzOiBzdHJpbmdbXVxuICBwYXJ0aWFsUm9vdHM6IHN0cmluZ1tdXG4gIHVucmVhY2hhYmxlTmFtZXM6IHN0cmluZ1tdXG4gIGlzc3VlczogU3luY2hyb25pY0lzc3VlW11cbiAgbmVhckR1cGxpY2F0ZUdyb3VwczogTmVhckR1cGxpY2F0ZUdyb3VwW11cbiAgY291bnRzOiBTeW5jaHJvbmljQXVkaXRDb3VudHNcbn1cblxuY29uc3QgREVGQVVMVF9OQU1FX1JFR0VYID0gL14oc3NjXFxzKlxcZCp8Y2F0ZWdvcnlcXHMqXFxkKnxuZXdcXHMqY2F0ZWdvcnlcXHMqXFxkKikkL2lcblxuLyoqXG4gKiBOb3JtYWxpemUgYSBjYXRlZ29yeSBsYWJlbCBmb3IgbGV4aWNhbCBuZWFyLWR1cGxpY2F0ZSBkZXRlY3Rpb25cbiAqICh0cmltLCBsb3dlcmNhc2UsIHN0cmlwIGRpYWNyaXRpY3MsIGNvbGxhcHNlIHdoaXRlc3BhY2UsIHN0cmlwIHRyYWlsaW5nIGAvYCkuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpemVDYXRlZ29yeUxhYmVsIChsYWJlbDogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3Qgc3RyaXBwZWQgPSBsYWJlbC5yZXBsYWNlKC9cXC8kLywgJycpLnRyaW0oKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IG5vQWNjZW50cyA9IHN0cmlwcGVkLm5vcm1hbGl6ZSgnTkZEJykucmVwbGFjZSgvW1xcdTAzMDAtXFx1MDM2Zl0vZywgJycpXG4gIHJldHVybiBub0FjY2VudHMucmVwbGFjZSgvXFxzKy9nLCAnICcpXG59XG5cbi8qKlxuICogQ29tcHV0ZSBMZXZlbnNodGVpbiBlZGl0IGRpc3RhbmNlIHdpdGggYW4gZWFybHkgY3V0b2ZmIGZvciBwZXJmb3JtYW5jZS5cbiAqL1xuZnVuY3Rpb24gYm91bmRlZExldmVuc2h0ZWluIChhOiBzdHJpbmcsIGI6IHN0cmluZywgbWF4RGlzdCA9IDEpOiBudW1iZXIge1xuICBpZiAoYSA9PT0gYikgcmV0dXJuIDBcbiAgY29uc3QgbGEgPSBhLmxlbmd0aFxuICBjb25zdCBsYiA9IGIubGVuZ3RoXG4gIGlmIChNYXRoLmFicyhsYSAtIGxiKSA+IG1heERpc3QpIHJldHVybiBtYXhEaXN0ICsgMVxuXG4gIGxldCBwcmV2ID0gbmV3IEFycmF5PG51bWJlcj4obGIgKyAxKVxuICBsZXQgY3VyciA9IG5ldyBBcnJheTxudW1iZXI+KGxiICsgMSlcbiAgZm9yIChsZXQgaiA9IDA7IGogPD0gbGI7IGorKykgcHJldltqXSA9IGpcblxuICBmb3IgKGxldCBpID0gMTsgaSA8PSBsYTsgaSsrKSB7XG4gICAgY3VyclswXSA9IGlcbiAgICBsZXQgcm93TWluID0gaVxuICAgIGZvciAobGV0IGogPSAxOyBqIDw9IGxiOyBqKyspIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBhLmNoYXJDb2RlQXQoaSAtIDEpID09PSBiLmNoYXJDb2RlQXQoaiAtIDEpID8gMCA6IDFcbiAgICAgIGNvbnN0IHZhbCA9IE1hdGgubWluKFxuICAgICAgICBwcmV2W2pdISArIDEsXG4gICAgICAgIGN1cnJbaiAtIDFdISArIDEsXG4gICAgICAgIHByZXZbaiAtIDFdISArIGNvc3RcbiAgICAgIClcbiAgICAgIGN1cnJbal0gPSB2YWxcbiAgICAgIGlmICh2YWwgPCByb3dNaW4pIHJvd01pbiA9IHZhbFxuICAgIH1cbiAgICBpZiAocm93TWluID4gbWF4RGlzdCkgcmV0dXJuIG1heERpc3QgKyAxXG4gICAgY29uc3QgdG1wID0gcHJldlxuICAgIHByZXYgPSBjdXJyXG4gICAgY3VyciA9IHRtcFxuICB9XG4gIHJldHVybiBwcmV2W2xiXSFcbn1cblxuLyoqXG4gKiBEZXRlY3QgZ3JvdXBzIG9mIGxleGljYWxseSBuZWFyLWR1cGxpY2F0ZSBjYXRlZ29yeSBrZXlzOlxuICogLSBleGFjdCBtYXRjaCBhZnRlciBjYXNlL3doaXRlc3BhY2UvYWNjZW50IG5vcm1hbGl6YXRpb24sIE9SXG4gKiAtIGVkaXQgZGlzdGFuY2UgPD0gMSAoZS5nLiB0eXBvIGB3ZWlndGhgL2B3ZWlnaHRgIG9yIHNpbXBsZSBwbHVyYWwgYHNgKVxuICogICBmb3IgbGFiZWxzIG9mIGxlbmd0aCA+PSA0LlxuICovXG5mdW5jdGlvbiBkZXRlY3ROZWFyRHVwbGljYXRlR3JvdXBzIChcbiAgY2F0ZWdvcnlLZXlzOiBzdHJpbmdbXSxcbiAgZGlzcGxheUJ5S2V5OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+XG4pOiBOZWFyRHVwbGljYXRlR3JvdXBbXSB7XG4gIGNvbnN0IGJ5Tm9ybSA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmdbXT4oKVxuICBmb3IgKGNvbnN0IGtleSBvZiBjYXRlZ29yeUtleXMpIHtcbiAgICAvLyBEbyBub3QgZ3JvdXAgY29udGV4dHVhbGl6ZWQgYXR0cmlidXRlcyBvciBkZWZhdWx0IHBsYWNlaG9sZGVyIG5hbWVzIChTU0MxMywgU1NDMTQuLi4pXG4gICAgY29uc3QgbGFiZWwgPSBkaXNwbGF5QnlLZXlba2V5XSA/PyBrZXlcbiAgICBpZiAobGFiZWwuZW5kc1dpdGgoJy8nKSkgY29udGludWVcbiAgICBpZiAoREVGQVVMVF9OQU1FX1JFR0VYLnRlc3QobGFiZWwudHJpbSgpKSkgY29udGludWVcbiAgICBjb25zdCBub3JtID0gbm9ybWFsaXplQ2F0ZWdvcnlMYWJlbChsYWJlbClcbiAgICBpZiAoIW5vcm0pIGNvbnRpbnVlXG4gICAgY29uc3QgYnVja2V0ID0gYnlOb3JtLmdldChub3JtKVxuICAgIGlmIChidWNrZXQpIHtcbiAgICAgIGJ1Y2tldC5wdXNoKGtleSlcbiAgICB9IGVsc2Uge1xuICAgICAgYnlOb3JtLnNldChub3JtLCBba2V5XSlcbiAgICB9XG4gIH1cblxuICAvLyBVbmlvbi1GaW5kIG92ZXIgbm9ybWFsaXplZCBsYWJlbHMgdG8gYWxzbyBjb25uZWN0IGVkaXQtZGlzdGFuY2UtMSBuZWlnaGJvcnNcbiAgY29uc3Qgbm9ybXMgPSBBcnJheS5mcm9tKGJ5Tm9ybS5rZXlzKCkpXG4gIGNvbnN0IHBhcmVudCA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KClcbiAgZm9yIChjb25zdCBuIG9mIG5vcm1zKSBwYXJlbnQuc2V0KG4sIG4pXG5cbiAgZnVuY3Rpb24gZmluZCAoeDogc3RyaW5nKTogc3RyaW5nIHtcbiAgICBsZXQgY3VyID0geFxuICAgIHdoaWxlIChwYXJlbnQuZ2V0KGN1cikgIT09IGN1cikge1xuICAgICAgY3VyID0gcGFyZW50LmdldChjdXIpIVxuICAgIH1cbiAgICBsZXQgbm9kZSA9IHhcbiAgICB3aGlsZSAocGFyZW50LmdldChub2RlKSAhPT0gY3VyKSB7XG4gICAgICBjb25zdCBuZXh0ID0gcGFyZW50LmdldChub2RlKSFcbiAgICAgIHBhcmVudC5zZXQobm9kZSwgY3VyKVxuICAgICAgbm9kZSA9IG5leHRcbiAgICB9XG4gICAgcmV0dXJuIGN1clxuICB9XG5cbiAgZnVuY3Rpb24gdW5pb24gKGE6IHN0cmluZywgYjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcmEgPSBmaW5kKGEpXG4gICAgY29uc3QgcmIgPSBmaW5kKGIpXG4gICAgaWYgKHJhICE9PSByYikgcGFyZW50LnNldChyYiwgcmEpXG4gIH1cblxuICAvLyBCdWNrZXQgbm9ybWFsaXplZCBsYWJlbHMgYnkgbGVuZ3RoIHNvIHdlIG9ubHkgY29tcGFyZSBsZW5ndGhzIEwgd2l0aCBMIGFuZCBMKzFcbiAgaWYgKG5vcm1zLmxlbmd0aCA8PSA2MDApIHtcbiAgICBjb25zdCBieUxlbiA9IG5ldyBNYXA8bnVtYmVyLCBzdHJpbmdbXT4oKVxuICAgIGZvciAoY29uc3QgbiBvZiBub3Jtcykge1xuICAgICAgaWYgKG4ubGVuZ3RoIDwgNCkgY29udGludWVcbiAgICAgIGNvbnN0IGJ1Y2tldCA9IGJ5TGVuLmdldChuLmxlbmd0aClcbiAgICAgIGlmIChidWNrZXQpIGJ1Y2tldC5wdXNoKG4pXG4gICAgICBlbHNlIGJ5TGVuLnNldChuLmxlbmd0aCwgW25dKVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2xlbiwgc2FtZUxlbl0gb2YgYnlMZW4uZW50cmllcygpKSB7XG4gICAgICAvLyBDb21wYXJlIHBhaXJzIG9mIGVxdWFsIGxlbmd0aFxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzYW1lTGVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGEgPSBzYW1lTGVuW2ldIVxuICAgICAgICBjb25zdCBhTm9EaWdpdHMgPSBhLnJlcGxhY2UoL1xcZC9nLCAnJylcbiAgICAgICAgZm9yIChsZXQgaiA9IGkgKyAxOyBqIDwgc2FtZUxlbi5sZW5ndGg7IGorKykge1xuICAgICAgICAgIGNvbnN0IGIgPSBzYW1lTGVuW2pdIVxuICAgICAgICAgIC8vIE5ldmVyIHRyZWF0IGxhYmVscyB0aGF0IG9ubHkgZGlmZmVyIGJ5IGEgZGlnaXQgKGUuZy4gXCJwaGFzZSAxXCIgdnMgXCJwaGFzZSAyXCIpIGFzIHR5cG9zXG4gICAgICAgICAgaWYgKGFOb0RpZ2l0cyA9PT0gYi5yZXBsYWNlKC9cXGQvZywgJycpKSBjb250aW51ZVxuICAgICAgICAgIGlmIChib3VuZGVkTGV2ZW5zaHRlaW4oYSwgYiwgMSkgPD0gMSkge1xuICAgICAgICAgICAgdW5pb24oYSwgYilcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIENvbXBhcmUgcGFpcnMgb2YgbGVuZ3RoIGxlbiB2cyBsZW4gKyAxXG4gICAgICBjb25zdCBuZXh0TGVuID0gYnlMZW4uZ2V0KGxlbiArIDEpXG4gICAgICBpZiAobmV4dExlbikge1xuICAgICAgICBmb3IgKGNvbnN0IGEgb2Ygc2FtZUxlbikge1xuICAgICAgICAgIGNvbnN0IGFOb0RpZ2l0cyA9IGEucmVwbGFjZSgvXFxkL2csICcnKVxuICAgICAgICAgIGZvciAoY29uc3QgYiBvZiBuZXh0TGVuKSB7XG4gICAgICAgICAgICBpZiAoYU5vRGlnaXRzID09PSBiLnJlcGxhY2UoL1xcZC9nLCAnJykpIGNvbnRpbnVlXG4gICAgICAgICAgICBpZiAoYm91bmRlZExldmVuc2h0ZWluKGEsIGIsIDEpIDw9IDEpIHtcbiAgICAgICAgICAgICAgdW5pb24oYSwgYilcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBtZXJnZWQgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nW10+KClcbiAgZm9yIChjb25zdCBuIG9mIG5vcm1zKSB7XG4gICAgY29uc3Qgcm9vdCA9IGZpbmQobilcbiAgICBjb25zdCBrZXlzID0gYnlOb3JtLmdldChuKSA/PyBbXVxuICAgIGNvbnN0IGV4aXN0aW5nID0gbWVyZ2VkLmdldChyb290KVxuICAgIGlmIChleGlzdGluZykge1xuICAgICAgZXhpc3RpbmcucHVzaCguLi5rZXlzKVxuICAgIH0gZWxzZSB7XG4gICAgICBtZXJnZWQuc2V0KHJvb3QsIFsuLi5rZXlzXSlcbiAgICB9XG4gIH1cblxuICBjb25zdCBncm91cHM6IE5lYXJEdXBsaWNhdGVHcm91cFtdID0gW11cbiAgZm9yIChjb25zdCBbbm9ybWFsaXplZEtleSwga2V5c10gb2YgbWVyZ2VkLmVudHJpZXMoKSkge1xuICAgIGlmIChrZXlzLmxlbmd0aCA+IDEpIHtcbiAgICAgIGdyb3Vwcy5wdXNoKHtcbiAgICAgICAgbm9ybWFsaXplZEtleSxcbiAgICAgICAgY2F0ZWdvcnlLZXlzOiBbLi4ua2V5c10uc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKVxuICAgICAgfSlcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGdyb3Vwcy5zb3J0KChhLCBiKSA9PiBhLm5vcm1hbGl6ZWRLZXkubG9jYWxlQ29tcGFyZShiLm5vcm1hbGl6ZWRLZXkpKVxufVxuXG4vKipcbiAqIEZpbmQgYWxsIGNhdGVnb3JpZXMgcGFydGljaXBhdGluZyBpbiBhdCBsZWFzdCBvbmUgZGlyZWN0ZWQgY3ljbGUgaW4gYGFkamAsXG4gKiByZXR1cm5pbmcgb25lIHJlcHJlc2VudGF0aXZlIGN5Y2xlIHBhdGggcGVyIGN5Y2xlIG1lbWJlci5cbiAqL1xuZnVuY3Rpb24gZGV0ZWN0Q3ljbGVzIChcbiAgYWxsTmFtZXM6IHN0cmluZ1tdLFxuICBhZGo6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPlxuKTogTWFwPHN0cmluZywgc3RyaW5nW10+IHtcbiAgY29uc3QgY3ljbGVQYXRoQnlOb2RlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZ1tdPigpXG4gIGNvbnN0IHN0YXRlID0gbmV3IE1hcDxzdHJpbmcsIDAgfCAxIHwgMj4oKSAvLyAwPXVudmlzaXRlZCwgMT12aXNpdGluZywgMj1kb25lXG4gIGNvbnN0IHN0YWNrOiBzdHJpbmdbXSA9IFtdXG5cbiAgZnVuY3Rpb24gZGZzIChub2RlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBzdGF0ZS5zZXQobm9kZSwgMSlcbiAgICBzdGFjay5wdXNoKG5vZGUpXG5cbiAgICBmb3IgKGNvbnN0IG5leHQgb2YgYWRqW25vZGVdID8/IFtdKSB7XG4gICAgICBjb25zdCBzdCA9IHN0YXRlLmdldChuZXh0KSA/PyAwXG4gICAgICBpZiAoc3QgPT09IDEpIHtcbiAgICAgICAgY29uc3QgaWR4ID0gc3RhY2suaW5kZXhPZihuZXh0KVxuICAgICAgICBpZiAoaWR4ICE9PSAtMSkge1xuICAgICAgICAgIGNvbnN0IGN5Y2xlID0gWy4uLnN0YWNrLnNsaWNlKGlkeCksIG5leHRdXG4gICAgICAgICAgZm9yIChsZXQgaSA9IGlkeDsgaSA8IHN0YWNrLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBtZW1iZXIgPSBzdGFja1tpXSFcbiAgICAgICAgICAgIGlmICghY3ljbGVQYXRoQnlOb2RlLmhhcyhtZW1iZXIpKSB7XG4gICAgICAgICAgICAgIGN5Y2xlUGF0aEJ5Tm9kZS5zZXQobWVtYmVyLCBjeWNsZSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoc3QgPT09IDApIHtcbiAgICAgICAgZGZzKG5leHQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgc3RhY2sucG9wKClcbiAgICBzdGF0ZS5zZXQobm9kZSwgMilcbiAgfVxuXG4gIGZvciAoY29uc3QgbmFtZSBvZiBhbGxOYW1lcykge1xuICAgIGlmICgoc3RhdGUuZ2V0KG5hbWUpID8/IDApID09PSAwKSB7XG4gICAgICBkZnMobmFtZSlcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGN5Y2xlUGF0aEJ5Tm9kZVxufVxuXG5mdW5jdGlvbiBzZXZlcml0eVJhbmsgKHNldjogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHkgfCBudWxsKTogbnVtYmVyIHtcbiAgaWYgKHNldiA9PT0gJ2Vycm9yJykgcmV0dXJuIDNcbiAgaWYgKHNldiA9PT0gJ3dhcm5pbmcnKSByZXR1cm4gMlxuICBpZiAoc2V2ID09PSAnaW5mbycpIHJldHVybiAxXG4gIHJldHVybiAwXG59XG5cbi8qKlxuICogQ29tcHV0ZSB0aGUgY29tcGxldGUgc3luY2hyb25pYyBhdWRpdCByZXBvcnQgZnJvbSBmbGF0IFNTQyByZWNvcmRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVN5bmNocm9uaWNBdWRpdCAoXG4gIHJlY29yZHM6IFJhd1NzY1JlY29yZFtdXG4pOiBTeW5jaHJvbmljQXVkaXRSZXBvcnQge1xuICBjb25zdCBncm91cGVkID0gbmV3IE1hcDxzdHJpbmcsIFJhd1NzY1JlY29yZFtdPigpXG4gIGZvciAoY29uc3QgcmVjIG9mIHJlY29yZHMpIHtcbiAgICBjb25zdCBsaXN0ID0gZ3JvdXBlZC5nZXQocmVjLmdlbmVyaWNOYW1lKVxuICAgIGlmIChsaXN0KSB7XG4gICAgICBsaXN0LnB1c2gocmVjKVxuICAgIH0gZWxzZSB7XG4gICAgICBncm91cGVkLnNldChyZWMuZ2VuZXJpY05hbWUsIFtyZWNdKVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFsbEtleXMgPSBBcnJheS5mcm9tKGdyb3VwZWQua2V5cygpKS5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYikpXG4gIGNvbnN0IGFkajogUmVjb3JkPHN0cmluZywgc3RyaW5nW10+ID0ge31cbiAgY29uc3QgZGlzcGxheUJ5S2V5OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge31cblxuICBmb3IgKGNvbnN0IGtleSBvZiBhbGxLZXlzKSB7XG4gICAgY29uc3QgaW5zdHMgPSBncm91cGVkLmdldChrZXkpIVxuICAgIGRpc3BsYXlCeUtleVtrZXldID0gaW5zdHNbMF0/LmRpc3BsYXlOYW1lID8/IGtleVxuICAgIGNvbnN0IGNoaWxkU2V0ID0gbmV3IFNldDxzdHJpbmc+KClcbiAgICBmb3IgKGNvbnN0IGluc3Qgb2YgaW5zdHMpIHtcbiAgICAgIGZvciAoY29uc3QgY2ggb2YgaW5zdC5jaGlsZHJlbkdlbmVyaWNOYW1lcykge1xuICAgICAgICBjaGlsZFNldC5hZGQoY2gpXG4gICAgICB9XG4gICAgfVxuICAgIGFkaltrZXldID0gQXJyYXkuZnJvbShjaGlsZFNldCkuc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKVxuICB9XG5cbiAgLy8gRGV0ZWN0IGN5Y2xlcyBhY3Jvc3MgdGhlIGVudGlyZSBncmFwaCAoaW5jbHVkaW5nIGlzb2xhdGVkIHBhcnRpYWwtcm9vdCBsb29wcylcbiAgY29uc3QgY3ljbGVQYXRoQnlOb2RlID0gZGV0ZWN0Q3ljbGVzKGFsbEtleXMsIGFkailcblxuICAvLyBEZXRlY3QgbGV4aWNhbCBuZWFyLWR1cGxpY2F0ZSBncm91cHNcbiAgY29uc3QgbmVhckR1cGxpY2F0ZUdyb3VwcyA9IGRldGVjdE5lYXJEdXBsaWNhdGVHcm91cHMoYWxsS2V5cywgZGlzcGxheUJ5S2V5KVxuICBjb25zdCBuZWFyRHVwUGVlcnNCeUtleSA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmdbXT4oKVxuICBmb3IgKGNvbnN0IGdyb3VwIG9mIG5lYXJEdXBsaWNhdGVHcm91cHMpIHtcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBncm91cC5jYXRlZ29yeUtleXMpIHtcbiAgICAgIG5lYXJEdXBQZWVyc0J5S2V5LnNldChcbiAgICAgICAga2V5LFxuICAgICAgICBncm91cC5jYXRlZ29yeUtleXMuZmlsdGVyKChvdGhlcikgPT4gb3RoZXIgIT09IGtleSlcbiAgICAgIClcbiAgICB9XG4gIH1cblxuICAvLyBGaXJzdCBwYXNzOiBpZGVudGlmeSBzdHJpY3Qgcm9vdHMgYW5kIGNvbXB1dGUgcmVhY2hhYmlsaXR5IGZyb20gc3RyaWN0IHJvb3RzXG4gIGNvbnN0IHN0cmljdFJvb3RzOiBzdHJpbmdbXSA9IFtdXG4gIGNvbnN0IHBhcnRpYWxSb290czogc3RyaW5nW10gPSBbXVxuICBmb3IgKGNvbnN0IGtleSBvZiBhbGxLZXlzKSB7XG4gICAgY29uc3QgaW5zdHMgPSBncm91cGVkLmdldChrZXkpIVxuICAgIGNvbnN0IHJvb3RDb3VudCA9IGluc3RzLmZpbHRlcigoaSkgPT4gaS5pc1Jvb3RJbnN0YW5jZSkubGVuZ3RoXG4gICAgaWYgKHJvb3RDb3VudCA9PT0gaW5zdHMubGVuZ3RoKSB7XG4gICAgICBzdHJpY3RSb290cy5wdXNoKGtleSlcbiAgICB9IGVsc2UgaWYgKHJvb3RDb3VudCA+IDApIHtcbiAgICAgIHBhcnRpYWxSb290cy5wdXNoKGtleSlcbiAgICB9XG4gIH1cblxuICBjb25zdCByZWFjaGFibGUgPSBuZXcgU2V0PHN0cmluZz4oKVxuICBjb25zdCBxdWV1ZSA9IFsuLi5zdHJpY3RSb290c11cbiAgd2hpbGUgKHF1ZXVlLmxlbmd0aCkge1xuICAgIGNvbnN0IGN1ciA9IHF1ZXVlLnBvcCgpIVxuICAgIGlmIChyZWFjaGFibGUuaGFzKGN1cikpIGNvbnRpbnVlXG4gICAgcmVhY2hhYmxlLmFkZChjdXIpXG4gICAgZm9yIChjb25zdCBuZXh0IG9mIGFkaltjdXJdID8/IFtdKSB7XG4gICAgICBpZiAoIXJlYWNoYWJsZS5oYXMobmV4dCkpIHtcbiAgICAgICAgcXVldWUucHVzaChuZXh0KVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHVucmVhY2hhYmxlTmFtZXMgPSBhbGxLZXlzLmZpbHRlcigoaykgPT4gIXJlYWNoYWJsZS5oYXMoaykpXG4gIGNvbnN0IG5vZGVzQnlOYW1lOiBSZWNvcmQ8c3RyaW5nLCBHZW5lcmljU3luY2hyb25pY0F1ZGl0Tm9kZT4gPSB7fVxuICBjb25zdCBhbGxJc3N1ZXM6IFN5bmNocm9uaWNJc3N1ZVtdID0gW11cblxuICBjb25zdCBjb3VudHM6IFN5bmNocm9uaWNBdWRpdENvdW50cyA9IHtcbiAgICB0b3RhbENhdGVnb3JpZXM6IGFsbEtleXMubGVuZ3RoLFxuICAgIHRvdGFsSW5zdGFuY2VzOiByZWNvcmRzLmxlbmd0aCxcbiAgICBlcnJvcjogMCxcbiAgICB3YXJuaW5nOiAwLFxuICAgIGluZm86IDAsXG4gICAgbXVsdGlQYXJlbnQ6IDAsXG4gICAgcGFydGlhbFJvb3Q6IDAsXG4gICAgbWlzc2luZ0Rlc2NyaXB0ZW06IDAsXG4gICAgbmVhckR1cGxpY2F0ZTogMCxcbiAgICBub1BhcmVudDogMCxcbiAgICBzaW5nbGV0b246IDAsXG4gICAgZGVmYXVsdE5hbWU6IDBcbiAgfVxuXG4gIGZvciAoY29uc3Qga2V5IG9mIGFsbEtleXMpIHtcbiAgICBjb25zdCBpbnN0cyA9IGdyb3VwZWQuZ2V0KGtleSkhXG4gICAgY29uc3QgZmlyc3QgPSBpbnN0c1swXSFcbiAgICBjb25zdCByb290Q291bnQgPSBpbnN0cy5maWx0ZXIoKGkpID0+IGkuaXNSb290SW5zdGFuY2UpLmxlbmd0aFxuICAgIGNvbnN0IGlzU3RyaWN0Um9vdCA9IHJvb3RDb3VudCA9PT0gaW5zdHMubGVuZ3RoXG4gICAgY29uc3QgaXNQYXJ0aWFsUm9vdCA9IHJvb3RDb3VudCA+IDAgJiYgcm9vdENvdW50IDwgaW5zdHMubGVuZ3RoXG4gICAgY29uc3QgaXNVbnJlYWNoYWJsZSA9ICFyZWFjaGFibGUuaGFzKGtleSlcblxuICAgIGNvbnN0IGludGVydmlld0lkcyA9IG5ldyBTZXQoaW5zdHMubWFwKChpKSA9PiBpLmludGVydmlld0lkKS5maWx0ZXIoQm9vbGVhbikpXG4gICAgY29uc3QgZGVzY3JpcHRlbUNvdW50ID0gaW5zdHMucmVkdWNlKChhY2MsIGkpID0+IGFjYyArIGkuZGVzY3JpcHRlbXMubGVuZ3RoLCAwKVxuXG4gICAgY29uc3QgcGFyZW50Q291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKVxuICAgIGZvciAoY29uc3QgaW5zdCBvZiBpbnN0cykge1xuICAgICAgaWYgKGluc3QucGFyZW50R2VuZXJpY05hbWUpIHtcbiAgICAgICAgcGFyZW50Q291bnRzLnNldChcbiAgICAgICAgICBpbnN0LnBhcmVudEdlbmVyaWNOYW1lLFxuICAgICAgICAgIChwYXJlbnRDb3VudHMuZ2V0KGluc3QucGFyZW50R2VuZXJpY05hbWUpID8/IDApICsgMVxuICAgICAgICApXG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHBhcmVudHM6IEdlbmVyaWNQYXJlbnRSZWZbXSA9IEFycmF5LmZyb20ocGFyZW50Q291bnRzLmVudHJpZXMoKSlcbiAgICAgIC5tYXAoKFtuYW1lLCBjb3VudF0pID0+ICh7IG5hbWUsIGNvdW50IH0pKVxuICAgICAgLnNvcnQoKGEsIGIpID0+IGIuY291bnQgLSBhLmNvdW50IHx8IGEubmFtZS5sb2NhbGVDb21wYXJlKGIubmFtZSkpXG5cbiAgICAvLyBBYnN0cmFjdGlvbiB0eXBlcyBhY3Jvc3MgaW50ZXJuYWwgaW5zdGFuY2VzIChpbnN0YW5jZXMgd2l0aCBjaGlsZHJlbilcbiAgICBjb25zdCBpbnRlcm5hbEluc3RzID0gaW5zdHMuZmlsdGVyKChpKSA9PiBpLmNoaWxkcmVuR2VuZXJpY05hbWVzLmxlbmd0aCA+IDApXG4gICAgY29uc3QgbGVhZkluc3RzID0gaW5zdHMuZmlsdGVyKChpKSA9PiBpLmNoaWxkcmVuR2VuZXJpY05hbWVzLmxlbmd0aCA9PT0gMClcbiAgICBjb25zdCBhYnN0cmFjdGlvblR5cGVzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge31cbiAgICBmb3IgKGNvbnN0IGluc3Qgb2YgaW50ZXJuYWxJbnN0cykge1xuICAgICAgY29uc3QgdCA9IGluc3QuYWJzdHJhY3Rpb25UeXBlIHx8ICdnZW5lcmljJ1xuICAgICAgYWJzdHJhY3Rpb25UeXBlc1t0XSA9IChhYnN0cmFjdGlvblR5cGVzW3RdID8/IDApICsgMVxuICAgIH1cblxuICAgIGNvbnN0IGV4cGxpY2l0VHlwZXMgPSBPYmplY3Qua2V5cyhhYnN0cmFjdGlvblR5cGVzKS5maWx0ZXIoXG4gICAgICAodCkgPT4gdCA9PT0gJ2FnZ3JlZ2F0aW9uJyB8fCB0ID09PSAnc3BlY2lhbGl6YXRpb24nXG4gICAgKVxuICAgIGxldCBkb21pbmFudEFic3RyYWN0aW9uVHlwZTogJycgfCAnYWdncmVnYXRpb24nIHwgJ3NwZWNpYWxpemF0aW9uJyA9ICcnXG4gICAgaWYgKGV4cGxpY2l0VHlwZXMubGVuZ3RoID09PSAxKSB7XG4gICAgICBkb21pbmFudEFic3RyYWN0aW9uVHlwZSA9IGV4cGxpY2l0VHlwZXNbMF0gYXMgJ2FnZ3JlZ2F0aW9uJyB8ICdzcGVjaWFsaXphdGlvbidcbiAgICB9IGVsc2UgaWYgKGV4cGxpY2l0VHlwZXMubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3QgYWdnID0gYWJzdHJhY3Rpb25UeXBlc1snYWdncmVnYXRpb24nXSA/PyAwXG4gICAgICBjb25zdCBzcGVjID0gYWJzdHJhY3Rpb25UeXBlc1snc3BlY2lhbGl6YXRpb24nXSA/PyAwXG4gICAgICBkb21pbmFudEFic3RyYWN0aW9uVHlwZSA9IGFnZyA+PSBzcGVjID8gJ2FnZ3JlZ2F0aW9uJyA6ICdzcGVjaWFsaXphdGlvbidcbiAgICB9XG5cbiAgICBjb25zdCBkaXN0aW5jdENvbG9ycyA9IEFycmF5LmZyb20obmV3IFNldChpbnN0cy5tYXAoKGkpID0+IGkuY29sb3IgfHwgJycpKSlcbiAgICBjb25zdCBmaXJzdENvbG9yID0gaW5zdHMuZmluZCgoaSkgPT4gaS5jb2xvcik/LmNvbG9yID8/ICcnXG5cbiAgICBjb25zdCBpc3N1ZXM6IFN5bmNocm9uaWNJc3N1ZVtdID0gW11cbiAgICBjb25zdCBwdXNoSXNzdWUgPSAoXG4gICAgICBzZXZlcml0eTogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHksXG4gICAgICB0eXBlOiBTeW5jaHJvbmljSXNzdWVUeXBlLFxuICAgICAgZGV0YWlsczogU3luY2hyb25pY0lzc3VlWydkZXRhaWxzJ11cbiAgICApOiB2b2lkID0+IHtcbiAgICAgIGNvbnN0IGlzc3VlOiBTeW5jaHJvbmljSXNzdWUgPSB7XG4gICAgICAgIGlkOiBgJHtrZXl9Ojoke3R5cGV9YCxcbiAgICAgICAgY2F0ZWdvcnlLZXk6IGtleSxcbiAgICAgICAgc2V2ZXJpdHksXG4gICAgICAgIHR5cGUsXG4gICAgICAgIGRldGFpbHNcbiAgICAgIH1cbiAgICAgIGlzc3Vlcy5wdXNoKGlzc3VlKVxuICAgICAgYWxsSXNzdWVzLnB1c2goaXNzdWUpXG4gICAgfVxuXG4gICAgLy8gMS4gRVJST1JTXG4gICAgY29uc3QgY3ljbGVQYXRoID0gY3ljbGVQYXRoQnlOb2RlLmdldChrZXkpXG4gICAgaWYgKGN5Y2xlUGF0aCkge1xuICAgICAgcHVzaElzc3VlKCdlcnJvcicsICdjeWNsZScsIHsgY3ljbGVQYXRoIH0pXG4gICAgfVxuXG4gICAgY29uc3QgYWJzS2V5cyA9IE9iamVjdC5rZXlzKGFic3RyYWN0aW9uVHlwZXMpXG4gICAgaWYgKGFic0tleXMubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3QgaXNPbmx5RW1wdHlNaXggPSBhYnNLZXlzLmluY2x1ZGVzKCdnZW5lcmljJykgJiYgZXhwbGljaXRUeXBlcy5sZW5ndGggPT09IDFcbiAgICAgIHB1c2hJc3N1ZSgnZXJyb3InLCAnYWJzdHJhY3Rpb25fY29uZmxpY3QnLCB7XG4gICAgICAgIGFic3RyYWN0aW9uVHlwZXM6IGFic0tleXMuc29ydCgpLFxuICAgICAgICBpc09ubHlFbXB0eU1peCxcbiAgICAgICAgc3VnZ2VzdGVkQWJzdHJhY3Rpb25UeXBlOiBkb21pbmFudEFic3RyYWN0aW9uVHlwZVxuICAgICAgfSlcbiAgICB9XG5cbiAgICAvLyAyLiBXQVJOSU5HU1xuICAgIGlmIChwYXJlbnRzLmxlbmd0aCA+IDEpIHtcbiAgICAgIHB1c2hJc3N1ZSgnd2FybmluZycsICdtdWx0aV9wYXJlbnQnLCB7XG4gICAgICAgIHBhcmVudHM6IHBhcmVudHMubWFwKChwKSA9PiBwLm5hbWUpXG4gICAgICB9KVxuICAgICAgY291bnRzLm11bHRpUGFyZW50KytcbiAgICB9XG5cbiAgICBpZiAoaXNQYXJ0aWFsUm9vdCkge1xuICAgICAgcHVzaElzc3VlKCd3YXJuaW5nJywgJ3BhcnRpYWxfcm9vdCcsIHtcbiAgICAgICAgcm9vdENvdW50LFxuICAgICAgICB0b3RhbENvdW50OiBpbnN0cy5sZW5ndGgsXG4gICAgICAgIHBhcmVudHM6IHBhcmVudHMubWFwKChwKSA9PiBwLm5hbWUpXG4gICAgICB9KVxuICAgICAgY291bnRzLnBhcnRpYWxSb290KytcbiAgICB9XG5cbiAgICBjb25zdCBtaXNzaW5nTGVhZkRlc2NDb3VudCA9IGxlYWZJbnN0cy5maWx0ZXIoKGkpID0+IGkuZGVzY3JpcHRlbXMubGVuZ3RoID09PSAwKS5sZW5ndGhcbiAgICBpZiAobWlzc2luZ0xlYWZEZXNjQ291bnQgPiAwKSB7XG4gICAgICBwdXNoSXNzdWUoJ3dhcm5pbmcnLCAnbWlzc2luZ19kZXNjcmlwdGVtJywge1xuICAgICAgICBtaXNzaW5nRGVzY3JpcHRlbUNvdW50OiBtaXNzaW5nTGVhZkRlc2NDb3VudCxcbiAgICAgICAgdG90YWxDb3VudDogbGVhZkluc3RzLmxlbmd0aCxcbiAgICAgICAgdG90YWxDYXRlZ29yeUluc3RhbmNlczogaW5zdHMubGVuZ3RoXG4gICAgICB9KVxuICAgICAgY291bnRzLm1pc3NpbmdEZXNjcmlwdGVtKytcbiAgICB9XG5cbiAgICBpZiAoaW50ZXJuYWxJbnN0cy5sZW5ndGggPiAwICYmIGxlYWZJbnN0cy5sZW5ndGggPiAwKSB7XG4gICAgICBwdXNoSXNzdWUoJ3dhcm5pbmcnLCAnZHVhbF9yb2xlJywge1xuICAgICAgICBpbnRlcm5hbENvdW50OiBpbnRlcm5hbEluc3RzLmxlbmd0aCxcbiAgICAgICAgbGVhZkNvdW50OiBsZWFmSW5zdHMubGVuZ3RoXG4gICAgICB9KVxuICAgIH1cblxuICAgIGlmIChkaXN0aW5jdENvbG9ycy5sZW5ndGggPiAxKSB7XG4gICAgICBwdXNoSXNzdWUoJ3dhcm5pbmcnLCAnY29sb3JfY29uZmxpY3QnLCB7XG4gICAgICAgIGNvbG9yczogZGlzdGluY3RDb2xvcnNcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgLy8gMy4gSU5GTyAvIENPTlZFUkdFTkNFXG4gICAgY29uc3QgcGVlcnMgPSBuZWFyRHVwUGVlcnNCeUtleS5nZXQoa2V5KVxuICAgIGlmIChwZWVycyAmJiBwZWVycy5sZW5ndGggPiAwKSB7XG4gICAgICBwdXNoSXNzdWUoJ2luZm8nLCAnbmVhcl9kdXBsaWNhdGUnLCB7XG4gICAgICAgIG5lYXJEdXBsaWNhdGVQZWVyczogcGVlcnNcbiAgICAgIH0pXG4gICAgICBjb3VudHMubmVhckR1cGxpY2F0ZSsrXG4gICAgfVxuXG4gICAgY29uc3QgdHJpbW1lZFJhdyA9IGZpcnN0LnJhd05hbWUudHJpbSgpXG4gICAgaWYgKCF0cmltbWVkUmF3IHx8IERFRkFVTFRfTkFNRV9SRUdFWC50ZXN0KHRyaW1tZWRSYXcpKSB7XG4gICAgICBwdXNoSXNzdWUoJ2luZm8nLCAnZGVmYXVsdF9uYW1lJywge30pXG4gICAgICBjb3VudHMuZGVmYXVsdE5hbWUrK1xuICAgIH1cblxuICAgIGlmIChpc1N0cmljdFJvb3QgJiYgKGFkaltrZXldIS5sZW5ndGggPT09IDAgfHwgc3RyaWN0Um9vdHMubGVuZ3RoID4gMSkpIHtcbiAgICAgIHB1c2hJc3N1ZSgnaW5mbycsICdub19wYXJlbnQnLCB7fSlcbiAgICAgIGNvdW50cy5ub1BhcmVudCsrXG4gICAgfVxuXG4gICAgaWYgKGluc3RzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgcHVzaElzc3VlKCdpbmZvJywgJ3NpbmdsZXRvbicsIHt9KVxuICAgICAgY291bnRzLnNpbmdsZXRvbisrXG4gICAgfVxuXG4gICAgbGV0IG1heFNldmVyaXR5OiBTeW5jaHJvbmljSXNzdWVTZXZlcml0eSB8IG51bGwgPSBudWxsXG4gICAgZm9yIChjb25zdCBpc3Mgb2YgaXNzdWVzKSB7XG4gICAgICBpZiAoc2V2ZXJpdHlSYW5rKGlzcy5zZXZlcml0eSkgPiBzZXZlcml0eVJhbmsobWF4U2V2ZXJpdHkpKSB7XG4gICAgICAgIG1heFNldmVyaXR5ID0gaXNzLnNldmVyaXR5XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGlzc3Vlcy5zb21lKChpKSA9PiBpLnNldmVyaXR5ID09PSAnZXJyb3InKSkgY291bnRzLmVycm9yKytcbiAgICBpZiAoaXNzdWVzLnNvbWUoKGkpID0+IGkuc2V2ZXJpdHkgPT09ICd3YXJuaW5nJykpIGNvdW50cy53YXJuaW5nKytcbiAgICBpZiAoaXNzdWVzLnNvbWUoKGkpID0+IGkuc2V2ZXJpdHkgPT09ICdpbmZvJykpIGNvdW50cy5pbmZvKytcblxuICAgIG5vZGVzQnlOYW1lW2tleV0gPSB7XG4gICAgICBrZXksXG4gICAgICBkaXNwbGF5TmFtZTogZmlyc3QuZGlzcGxheU5hbWUsXG4gICAgICBpc0NvbnRleHR1YWxpemVkOiBmaXJzdC5pc0NvbnRleHR1YWxpemVkLFxuICAgICAgaW5zdGFuY2VzOiBpbnN0cyxcbiAgICAgIGluc3RhbmNlQ291bnQ6IGluc3RzLmxlbmd0aCxcbiAgICAgIGludGVydmlld0NvdW50OiBpbnRlcnZpZXdJZHMuc2l6ZSxcbiAgICAgIGRlc2NyaXB0ZW1Db3VudCxcbiAgICAgIGlzU3RyaWN0Um9vdCxcbiAgICAgIGlzUGFydGlhbFJvb3QsXG4gICAgICBpc1VucmVhY2hhYmxlLFxuICAgICAgcm9vdENvdW50LFxuICAgICAgcGFyZW50cyxcbiAgICAgIGNoaWxkcmVuTmFtZXM6IGFkaltrZXldID8/IFtdLFxuICAgICAgYWJzdHJhY3Rpb25UeXBlcyxcbiAgICAgIGRvbWluYW50QWJzdHJhY3Rpb25UeXBlLFxuICAgICAgY29sb3I6IGZpcnN0Q29sb3IsXG4gICAgICBpc3N1ZXMsXG4gICAgICBtYXhTZXZlcml0eVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgbm9kZXNCeU5hbWUsXG4gICAgc3RyaWN0Um9vdHMsXG4gICAgcGFydGlhbFJvb3RzLFxuICAgIHVucmVhY2hhYmxlTmFtZXMsXG4gICAgaXNzdWVzOiBhbGxJc3N1ZXMsXG4gICAgbmVhckR1cGxpY2F0ZUdyb3VwcyxcbiAgICBjb3VudHNcbiAgfVxufVxuIiwiLyoqXG4gKiBSZWFjdGl2ZSBjb21wb3NhYmxlIGV4dHJhY3RpbmcgYWxsIGFjdGl2ZSBTcGVjaWZpYyBTeW5jaHJvbmljIENhdGVnb3JpZXNcbiAqICh3aXRoIHRoZWlyIHBhcmVudC9jaGlsZCBsaW5rcywgbW9tZW50L2ludGVydmlldyBjb250ZXh0LCBhbmQgdmVyYmF0aW1cbiAqIGRlc2NyaXB0ZW1zKSBmcm9tIM68UE1UJ3MgYHVzZVByb2plY3RTdG9yZWAgYW5kIGNvbXB1dGluZyBhIGxpdmVcbiAqIGBTeW5jaHJvbmljQXVkaXRSZXBvcnRgLlxuICpcbiAqIFJldXNhYmxlIGFjcm9zcyB0aGUgU3luY2hyb25pYyBPcmdhbml6ZXIgdmlldyBhbmQgb3RoZXIgaW50ZXJmYWNlcyAoc3VjaCBhc1xuICogdGhlIEludGVydmlldyBXb3Jrc3BhY2UpLlxuICovXG5cbmltcG9ydCB7IGNvbXB1dGVkLCB0eXBlIFJlZiB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkgZnJvbSAnc3RvcmVzL21vZGVscy9zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeSdcbmltcG9ydCB7XG4gIGNvbXB1dGVTeW5jaHJvbmljQXVkaXQsXG4gIHR5cGUgUmF3U3NjRGVzY3JpcHRlbSxcbiAgdHlwZSBSYXdTc2NSZWNvcmQsXG4gIHR5cGUgU3luY2hyb25pY0F1ZGl0UmVwb3J0XG59IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdCdcblxuLyoqXG4gKiBSZXNvbHZlIHRoZSBlZmZlY3RpdmUgZ2VuZXJpYyBrZXkgb2YgYW4gU1NDIGZvbGxvd2luZyDOvFBNVCdzIGV4YWN0IHJ1bGU6XG4gKiBpZiBgc3NjLm5hbWVgIGVuZHMgd2l0aCBgL2AsIHF1YWxpZnkgaXQgd2l0aCBpdHMgcGFyZW50J3MgbmFtZS5cbiAqL1xuZnVuY3Rpb24gcmVzb2x2ZUdlbmVyaWNOYW1lIChcbiAgc3NjOiBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSxcbiAgYnlJZDogTWFwPHN0cmluZywgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnk+XG4pOiBzdHJpbmcge1xuICBjb25zdCBuYW1lID0gc3NjLm5hbWUgfHwgJydcbiAgaWYgKG5hbWUuZW5kc1dpdGgoU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuQ09OVEVYVF9NQVJLRVIpICYmIHNzYy5wYXJlbnRJZCkge1xuICAgIGNvbnN0IHBhcmVudCA9IGJ5SWQuZ2V0KHNzYy5wYXJlbnRJZClcbiAgICBpZiAocGFyZW50KSB7XG4gICAgICByZXR1cm4gYCR7bmFtZX0ke3BhcmVudC5uYW1lfWBcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG5hbWVcbn1cblxuLyoqXG4gKiBSZWFjdGl2ZSBkYXRhIHByb3ZpZGVyIGZvciBzeW5jaHJvbmljIG1vZGVsIGF1ZGl0aW5nIGFuZCBvcmdhbml6YXRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VTeW5jaHJvbmljQXVkaXREYXRhIChwcm9qZWN0SWQ6IFJlZjxzdHJpbmc+KSB7XG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCByYXdSZWNvcmRzID0gY29tcHV0ZWQ8UmF3U3NjUmVjb3JkW10+KCgpID0+IHtcbiAgICBjb25zdCBwaWQgPSBwcm9qZWN0SWQudmFsdWVcbiAgICBpZiAoIXBpZCkgcmV0dXJuIFtdXG5cbiAgICBzdG9yZS5hY3RpdmF0ZVByb2plY3QocGlkKVxuICAgIGNvbnN0IHJlcG8gPSBzdG9yZS5nZXRSZXBvKClcblxuICAgIGNvbnN0IGludGVydmlld3MgPSBzdG9yZS5nZXRJbnRlcnZpZXdzQnlQcm9qZWN0KHBpZClcbiAgICBjb25zdCBpbnRlcnZpZXdCeUlkID0gbmV3IE1hcChpbnRlcnZpZXdzLm1hcCgoaXYpID0+IFtpdi5pZCwgaXZdKSlcblxuICAgIGNvbnN0IG1vbWVudHMgPSByZXBvLk1vbWVudFxuICAgICAgLndoZXJlKCdwcm9qZWN0SWQnLCBwaWQpXG4gICAgICAud2l0aCgnanVzdGlmaWNhdGlvbicsIChxaikgPT5cbiAgICAgICAgcWoud2l0aCgnZGVzY3JpcHRlbXMnLCAocWQpID0+IHFkLm9yZGVyQnkoJ3N0YXJ0SW5kZXgnKSlcbiAgICAgIClcbiAgICAgIC5nZXQoKVxuICAgIGNvbnN0IG1vbWVudEJ5SWQgPSBuZXcgTWFwKG1vbWVudHMubWFwKChtKSA9PiBbbS5pZCwgbV0pKVxuXG4gICAgY29uc3QgYWxsU3NjcyA9IHJlcG8uU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlcbiAgICAgIC53aGVyZSgncHJvamVjdElkJywgcGlkKVxuICAgICAgLndpdGgoJ21vZGVsJylcbiAgICAgIC53aXRoKCdqdXN0aWZpY2F0aW9uJywgKHFqKSA9PlxuICAgICAgICBxai53aXRoKCdkZXNjcmlwdGVtcycsIChxZCkgPT4gcWQub3JkZXJCeSgnc3RhcnRJbmRleCcpKVxuICAgICAgKVxuICAgICAgLmdldCgpXG5cbiAgICBjb25zdCBieUlkID0gbmV3IE1hcDxzdHJpbmcsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5PigpXG4gICAgY29uc3QgY2hpbGRyZW5CeVBhcmVudElkID0gbmV3IE1hcDxzdHJpbmcsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5W10+KClcbiAgICBmb3IgKGNvbnN0IHNzYyBvZiBhbGxTc2NzKSB7XG4gICAgICBieUlkLnNldChzc2MuaWQsIHNzYylcbiAgICAgIGlmIChzc2MucGFyZW50SWQpIHtcbiAgICAgICAgY29uc3QgbGlzdCA9IGNoaWxkcmVuQnlQYXJlbnRJZC5nZXQoc3NjLnBhcmVudElkKVxuICAgICAgICBpZiAobGlzdCkgbGlzdC5wdXNoKHNzYylcbiAgICAgICAgZWxzZSBjaGlsZHJlbkJ5UGFyZW50SWQuc2V0KHNzYy5wYXJlbnRJZCwgW3NzY10pXG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUHJvcGFnYXRlIGNvbnRhaW5lciAobW9tZW50SWQsIHNwZWNpZmljU3luY2hyb25pY01vZGVsSWQsIGFjdGl2ZSkgZnJvbSByb290IFNTQ3NcbiAgICBpbnRlcmZhY2UgQ29udGFpbmVyTWV0YSB7XG4gICAgICBtb21lbnRJZDogc3RyaW5nXG4gICAgICBzcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkOiBzdHJpbmdcbiAgICAgIGFjdGl2ZTogYm9vbGVhblxuICAgIH1cbiAgICBjb25zdCBjb250YWluZXJCeVNzY0lkID0gbmV3IE1hcDxzdHJpbmcsIENvbnRhaW5lck1ldGE+KClcblxuICAgIGZ1bmN0aW9uIHByb3BhZ2F0ZSAoc3NjOiBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSwgaW5oZXJpdGVkOiBDb250YWluZXJNZXRhIHwgbnVsbCk6IHZvaWQge1xuICAgICAgaWYgKGNvbnRhaW5lckJ5U3NjSWQuaGFzKHNzYy5pZCkpIHJldHVyblxuICAgICAgbGV0IG1ldGEgPSBpbmhlcml0ZWRcbiAgICAgIGlmICghbWV0YSAmJiBzc2MubW9kZWwpIHtcbiAgICAgICAgLy8gT25seSBpbmNsdWRlIGludGVydmlldy1vd25lZCBzcGVjaWZpYyBzeW5jaHJvbmljIG1vZGVscyAoZXhjbHVkZSBkZXRhY2hlZCBtb2RlbHMpXG4gICAgICAgIGNvbnN0IG1vbWVudElkID0gc3NjLm1vZGVsLm1vbWVudElkIHx8ICcnXG4gICAgICAgIGNvbnN0IG1vbWVudCA9IG1vbWVudElkID8gbW9tZW50QnlJZC5nZXQobW9tZW50SWQpIDogbnVsbFxuICAgICAgICBjb25zdCBpbnRlcnZpZXcgPSBtb21lbnQgPyBpbnRlcnZpZXdCeUlkLmdldChtb21lbnQuaW50ZXJ2aWV3SWQpIDogbnVsbFxuICAgICAgICBtZXRhID0ge1xuICAgICAgICAgIG1vbWVudElkLFxuICAgICAgICAgIHNwZWNpZmljU3luY2hyb25pY01vZGVsSWQ6IHNzYy5tb2RlbC5pZCxcbiAgICAgICAgICBhY3RpdmU6IEJvb2xlYW4obW9tZW50SWQgJiYgaW50ZXJ2aWV3ICYmIGludGVydmlldy5pc0FjdGl2ZSlcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKCFtZXRhKSByZXR1cm5cbiAgICAgIGNvbnRhaW5lckJ5U3NjSWQuc2V0KHNzYy5pZCwgbWV0YSlcbiAgICAgIGZvciAoY29uc3QgY2ggb2YgY2hpbGRyZW5CeVBhcmVudElkLmdldChzc2MuaWQpID8/IFtdKSB7XG4gICAgICAgIHByb3BhZ2F0ZShjaCwgbWV0YSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHNzYyBvZiBhbGxTc2NzKSB7XG4gICAgICBpZiAoc3NjLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQpIHtcbiAgICAgICAgcHJvcGFnYXRlKHNzYywgbnVsbClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByZWNvcmRzOiBSYXdTc2NSZWNvcmRbXSA9IFtdXG4gICAgZm9yIChjb25zdCBzc2Mgb2YgYWxsU3Njcykge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gY29udGFpbmVyQnlTc2NJZC5nZXQoc3NjLmlkKVxuICAgICAgaWYgKCFjb250YWluZXIgfHwgIWNvbnRhaW5lci5hY3RpdmUpIGNvbnRpbnVlXG5cbiAgICAgIGNvbnN0IG1vbWVudCA9IG1vbWVudEJ5SWQuZ2V0KGNvbnRhaW5lci5tb21lbnRJZClcbiAgICAgIGNvbnN0IGludGVydmlldyA9IG1vbWVudCA/IGludGVydmlld0J5SWQuZ2V0KG1vbWVudC5pbnRlcnZpZXdJZCkgOiBudWxsXG4gICAgICBjb25zdCBpbnRlcnZpZXdUZXh0ID0gaW50ZXJ2aWV3Py50ZXh0ID8/ICcnXG5cbiAgICAgIGNvbnN0IGdlbmVyaWNOYW1lID0gcmVzb2x2ZUdlbmVyaWNOYW1lKHNzYywgYnlJZClcbiAgICAgIGNvbnN0IHBhcmVudFNzYyA9IHNzYy5wYXJlbnRJZCA/IGJ5SWQuZ2V0KHNzYy5wYXJlbnRJZCkgPz8gbnVsbCA6IG51bGxcbiAgICAgIGNvbnN0IHBhcmVudEdlbmVyaWNOYW1lID0gcGFyZW50U3NjID8gcmVzb2x2ZUdlbmVyaWNOYW1lKHBhcmVudFNzYywgYnlJZCkgOiBudWxsXG4gICAgICBjb25zdCBkaXJlY3RDaGlsZHJlbiA9IGNoaWxkcmVuQnlQYXJlbnRJZC5nZXQoc3NjLmlkKSA/PyBbXVxuXG4gICAgICBjb25zdCBkZXNjcmlwdGVtczogUmF3U3NjRGVzY3JpcHRlbVtdID0gKHNzYy5qdXN0aWZpY2F0aW9uPy5kZXNjcmlwdGVtcyA/PyBbXSlcbiAgICAgICAgLm1hcCgoZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHNsaWNlZCA9IGludGVydmlld1RleHRcbiAgICAgICAgICAgID8gaW50ZXJ2aWV3VGV4dC5zbGljZShkLnN0YXJ0SW5kZXgsIGQuZW5kSW5kZXgpLnRyaW0oKVxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIGNvbnN0IGZhbGxiYWNrID0gZC50ZXh0ICYmICEvXlxcW1xcZCstXFxkK1xcXSQvLnRlc3QoZC50ZXh0KSA/IGQudGV4dC50cmltKCkgOiAnJ1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBpZDogZC5pZCxcbiAgICAgICAgICAgIHN0YXJ0SW5kZXg6IGQuc3RhcnRJbmRleCxcbiAgICAgICAgICAgIGVuZEluZGV4OiBkLmVuZEluZGV4LFxuICAgICAgICAgICAgdGV4dDogc2xpY2VkIHx8IGZhbGxiYWNrIHx8IGQudGV4dCB8fCAnJ1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmZpbHRlcigoZCkgPT4gZC50ZXh0Lmxlbmd0aCA+IDApXG5cbiAgICAgIGNvbnN0IG1vbWVudERlc2NyaXB0ZW1zOiBSYXdTc2NEZXNjcmlwdGVtW10gPSAobW9tZW50Py5qdXN0aWZpY2F0aW9uPy5kZXNjcmlwdGVtcyA/PyBbXSlcbiAgICAgICAgLm1hcCgoZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHNsaWNlZCA9IGludGVydmlld1RleHRcbiAgICAgICAgICAgID8gaW50ZXJ2aWV3VGV4dC5zbGljZShkLnN0YXJ0SW5kZXgsIGQuZW5kSW5kZXgpLnRyaW0oKVxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIGNvbnN0IGZhbGxiYWNrID0gZC50ZXh0ICYmICEvXlxcW1xcZCstXFxkK1xcXSQvLnRlc3QoZC50ZXh0KSA/IGQudGV4dC50cmltKCkgOiAnJ1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBpZDogZC5pZCxcbiAgICAgICAgICAgIHN0YXJ0SW5kZXg6IGQuc3RhcnRJbmRleCxcbiAgICAgICAgICAgIGVuZEluZGV4OiBkLmVuZEluZGV4LFxuICAgICAgICAgICAgdGV4dDogc2xpY2VkIHx8IGZhbGxiYWNrIHx8IGQudGV4dCB8fCAnJ1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmZpbHRlcigoZCkgPT4gZC50ZXh0Lmxlbmd0aCA+IDApXG5cbiAgICAgIGNvbnN0IHJhd0l2TGFiZWwgPSAoaW50ZXJ2aWV3Py5sYWJlbCA/PyBpbnRlcnZpZXc/Lm5hbWUgPz8gJycpLnRyaW0oKVxuICAgICAgY29uc3QgaW50ZXJ2aWV3TGFiZWwgPVxuICAgICAgICByYXdJdkxhYmVsICYmIHJhd0l2TGFiZWwgIT09ICctLS0nXG4gICAgICAgICAgPyByYXdJdkxhYmVsXG4gICAgICAgICAgOiBpbnRlcnZpZXc/LnBhcnRpY2lwYW50TmFtZVxuICAgICAgICAgICAgPyBgJHtyYXdJdkxhYmVsIHx8ICdJbnRlcnZpZXcnfSAoJHtpbnRlcnZpZXcucGFydGljaXBhbnROYW1lfSlgXG4gICAgICAgICAgICA6IHJhd0l2TGFiZWxcblxuICAgICAgcmVjb3Jkcy5wdXNoKHtcbiAgICAgICAgaWQ6IHNzYy5pZCxcbiAgICAgICAgcmF3TmFtZTogc3NjLm5hbWUgfHwgJycsXG4gICAgICAgIGdlbmVyaWNOYW1lLFxuICAgICAgICBkaXNwbGF5TmFtZTogc3NjLm5hbWUgfHwgJycsXG4gICAgICAgIGlzQ29udGV4dHVhbGl6ZWQ6IChzc2MubmFtZSB8fCAnJykuZW5kc1dpdGgoU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuQ09OVEVYVF9NQVJLRVIpLFxuICAgICAgICBwYXJlbnRJZDogc3NjLnBhcmVudElkIHx8IG51bGwsXG4gICAgICAgIHBhcmVudEdlbmVyaWNOYW1lLFxuICAgICAgICBzcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkOiBjb250YWluZXIuc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCxcbiAgICAgICAgaXNSb290SW5zdGFuY2U6IEJvb2xlYW4oc3NjLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQpICYmICFzc2MucGFyZW50SWQsXG4gICAgICAgIGNoaWxkSW5kZXg6IHNzYy5jaGlsZEluZGV4ID8/IDAsXG4gICAgICAgIGFic3RyYWN0aW9uVHlwZTogc3NjLmFic3RyYWN0aW9uVHlwZSB8fCAnJyxcbiAgICAgICAgY3JpdGVyaW9uOiBzc2MuY3JpdGVyaW9uIHx8ICcnLFxuICAgICAgICBjb2xvcjogc3NjLmNvbG9yIHx8ICcnLFxuICAgICAgICBub3RlOiBzc2Mubm90ZSB8fCAnJyxcbiAgICAgICAgY2hpbGRyZW5HZW5lcmljTmFtZXM6IGRpcmVjdENoaWxkcmVuLm1hcCgoY2gpID0+IHJlc29sdmVHZW5lcmljTmFtZShjaCwgYnlJZCkpLFxuICAgICAgICBpbnRlcnZpZXdJZDogaW50ZXJ2aWV3Py5pZCA/PyAnJyxcbiAgICAgICAgaW50ZXJ2aWV3TGFiZWwsXG4gICAgICAgIG1vbWVudElkOiBtb21lbnQ/LmlkID8/ICcnLFxuICAgICAgICBtb21lbnROYW1lOiBtb21lbnQ/Lm5hbWUgPz8gJycsXG4gICAgICAgIG1vbWVudERlc2NyaXB0ZW1zLFxuICAgICAgICBkZXNjcmlwdGVtc1xuICAgICAgfSlcbiAgICB9XG5cbiAgICByZXR1cm4gcmVjb3Jkc1xuICB9KVxuXG4gIGNvbnN0IHJlY29yZHNCeU1vZGVsSWQgPSBjb21wdXRlZDxNYXA8c3RyaW5nLCBSYXdTc2NSZWNvcmRbXT4+KCgpID0+IHtcbiAgICBjb25zdCBtYXAgPSBuZXcgTWFwPHN0cmluZywgUmF3U3NjUmVjb3JkW10+KClcbiAgICBmb3IgKGNvbnN0IHJlYyBvZiByYXdSZWNvcmRzLnZhbHVlKSB7XG4gICAgICBpZiAoIXJlYy5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkKSBjb250aW51ZVxuICAgICAgY29uc3QgbGlzdCA9IG1hcC5nZXQocmVjLnNwZWNpZmljU3luY2hyb25pY01vZGVsSWQpXG4gICAgICBpZiAobGlzdCkgbGlzdC5wdXNoKHJlYylcbiAgICAgIGVsc2UgbWFwLnNldChyZWMuc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCwgW3JlY10pXG4gICAgfVxuICAgIHJldHVybiBtYXBcbiAgfSlcblxuICBjb25zdCBhdWRpdFJlcG9ydCA9IGNvbXB1dGVkPFN5bmNocm9uaWNBdWRpdFJlcG9ydD4oKCkgPT5cbiAgICBjb21wdXRlU3luY2hyb25pY0F1ZGl0KHJhd1JlY29yZHMudmFsdWUpXG4gIClcblxuICBjb25zdCBhbGxDYXRlZ29yeUtleXMgPSBjb21wdXRlZDxzdHJpbmdbXT4oKCkgPT5cbiAgICBPYmplY3Qua2V5cyhhdWRpdFJlcG9ydC52YWx1ZS5ub2Rlc0J5TmFtZSkuc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKVxuICApXG5cbiAgcmV0dXJuIHtcbiAgICByYXdSZWNvcmRzLFxuICAgIHJlY29yZHNCeU1vZGVsSWQsXG4gICAgYXVkaXRSZXBvcnQsXG4gICAgYWxsQ2F0ZWdvcnlLZXlzXG4gIH1cbn1cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFJldXNhYmxlIGhlYWx0aCAmIGZpbHRlciB0b29sYmFyIGZvciB0aGUgR2VuZXJpYyBTeW5jaHJvbmljIE1vZGVsIGF1ZGl0LlxuICAgIERpc3BsYXlzIHRoZSAzIGRpYWdub3N0aWMgc2V2ZXJpdHkgbGV2ZWxzIChFcnJvcnMsIFdhcm5pbmdzLCBDb252ZXJnZW5jZSlcbiAgICBwbHVzIHRhcmdldGVkIHF1aWNrLWZpbHRlciBjaGlwcyBhbmQgYSBsaXZlIHNlYXJjaCBmaWVsZC5cbiAgLS0+XG4gIDxkaXYgY2xhc3M9XCJzeW5jaHJvbmljLWF1ZGl0LXN1bW1hcnktYmFyIHJvdyBpdGVtcy1jZW50ZXIgcS1weC1tZCBxLXB5LXhzIHEtZ3V0dGVyLXhzXCI+XG4gICAgPHEtYnRuXG4gICAgICBkZW5zZVxuICAgICAgbm8tY2Fwc1xuICAgICAgc2l6ZT1cInNtXCJcbiAgICAgIDp1bmVsZXZhdGVkPVwiYWN0aXZlRmlsdGVyID09PSAnYWxsJ1wiXG4gICAgICA6b3V0bGluZT1cImFjdGl2ZUZpbHRlciAhPT0gJ2FsbCdcIlxuICAgICAgOmNvbG9yPVwiYWN0aXZlRmlsdGVyID09PSAnYWxsJyA/ICdwcmltYXJ5JyA6ICdncmV5LTcnXCJcbiAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmZpbHRlckFsbCcsIHsgY291bnQ6IGNvdW50cy50b3RhbENhdGVnb3JpZXMgfSlcIlxuICAgICAgQGNsaWNrPVwiZW1pdCgndXBkYXRlOmFjdGl2ZUZpbHRlcicsICdhbGwnKVwiXG4gICAgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZGVuc2VcbiAgICAgIG5vLWNhcHNcbiAgICAgIHNpemU9XCJzbVwiXG4gICAgICBpY29uPVwibWRpLWFsZXJ0LWNpcmNsZS1vdXRsaW5lXCJcbiAgICAgIDp1bmVsZXZhdGVkPVwiYWN0aXZlRmlsdGVyID09PSAnZXJyb3InXCJcbiAgICAgIDpvdXRsaW5lPVwiYWN0aXZlRmlsdGVyICE9PSAnZXJyb3InXCJcbiAgICAgIDpjb2xvcj1cImNvdW50cy5lcnJvciA+IDAgPyAnbmVnYXRpdmUnIDogJ2dyZXktNidcIlxuICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZmlsdGVyRXJyb3JzJywgeyBjb3VudDogY291bnRzLmVycm9yIH0pXCJcbiAgICAgIEBjbGljaz1cInRvZ2dsZUZpbHRlcignZXJyb3InKVwiXG4gICAgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZGVuc2VcbiAgICAgIG5vLWNhcHNcbiAgICAgIHNpemU9XCJzbVwiXG4gICAgICBpY29uPVwibWRpLWFsZXJ0LW91dGxpbmVcIlxuICAgICAgOnVuZWxldmF0ZWQ9XCJhY3RpdmVGaWx0ZXIgPT09ICd3YXJuaW5nJ1wiXG4gICAgICA6b3V0bGluZT1cImFjdGl2ZUZpbHRlciAhPT0gJ3dhcm5pbmcnXCJcbiAgICAgIDpjb2xvcj1cImNvdW50cy53YXJuaW5nID4gMCA/ICd3YXJuaW5nJyA6ICdncmV5LTYnXCJcbiAgICAgIDp0ZXh0LWNvbG9yPVwiYWN0aXZlRmlsdGVyID09PSAnd2FybmluZycgPyAnZGFyaycgOiB1bmRlZmluZWRcIlxuICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZmlsdGVyV2FybmluZ3MnLCB7IGNvdW50OiBjb3VudHMud2FybmluZyB9KVwiXG4gICAgICBAY2xpY2s9XCJ0b2dnbGVGaWx0ZXIoJ3dhcm5pbmcnKVwiXG4gICAgLz5cblxuICAgIDxxLXNlcGFyYXRvciB2ZXJ0aWNhbCBpbnNldCBjbGFzcz1cInEtbXgteHNcIiAvPlxuXG4gICAgPHEtY2hpcFxuICAgICAgY2xpY2thYmxlXG4gICAgICBkZW5zZVxuICAgICAgc3F1YXJlXG4gICAgICBzaXplPVwic21cIlxuICAgICAgaWNvbj1cIm1kaS1zb3VyY2UtYnJhbmNoXCJcbiAgICAgIDpvdXRsaW5lPVwiYWN0aXZlRmlsdGVyICE9PSAnbXVsdGlfcGFyZW50J1wiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdtdWx0aV9wYXJlbnQnID8gJ2FtYmVyLTknIDogKGNvdW50cy5tdWx0aVBhcmVudCA+IDAgPyAnYW1iZXItOScgOiAnZ3JleS02JylcIlxuICAgICAgOnRleHQtY29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdtdWx0aV9wYXJlbnQnID8gJ3doaXRlJyA6ICdhbWJlci0xMCdcIlxuICAgICAgQGNsaWNrPVwidG9nZ2xlRmlsdGVyKCdtdWx0aV9wYXJlbnQnKVwiXG4gICAgPlxuICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZmlsdGVyTXVsdGlQYXJlbnQnLCB7IGNvdW50OiBjb3VudHMubXVsdGlQYXJlbnQgfSkgfX1cbiAgICA8L3EtY2hpcD5cblxuICAgIDxxLWNoaXBcbiAgICAgIGNsaWNrYWJsZVxuICAgICAgZGVuc2VcbiAgICAgIHNxdWFyZVxuICAgICAgc2l6ZT1cInNtXCJcbiAgICAgIGljb249XCJtZGktZmlsZS10cmVlLW91dGxpbmVcIlxuICAgICAgOm91dGxpbmU9XCJhY3RpdmVGaWx0ZXIgIT09ICdwYXJ0aWFsX3Jvb3QnXCJcbiAgICAgIDpjb2xvcj1cImFjdGl2ZUZpbHRlciA9PT0gJ3BhcnRpYWxfcm9vdCcgPyAnYW1iZXItOScgOiAoY291bnRzLnBhcnRpYWxSb290ID4gMCA/ICdhbWJlci05JyA6ICdncmV5LTYnKVwiXG4gICAgICA6dGV4dC1jb2xvcj1cImFjdGl2ZUZpbHRlciA9PT0gJ3BhcnRpYWxfcm9vdCcgPyAnd2hpdGUnIDogJ2FtYmVyLTEwJ1wiXG4gICAgICBAY2xpY2s9XCJ0b2dnbGVGaWx0ZXIoJ3BhcnRpYWxfcm9vdCcpXCJcbiAgICA+XG4gICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maWx0ZXJQYXJ0aWFsUm9vdHMnLCB7IGNvdW50OiBjb3VudHMucGFydGlhbFJvb3QgfSkgfX1cbiAgICA8L3EtY2hpcD5cblxuICAgIDxxLWNoaXBcbiAgICAgIGNsaWNrYWJsZVxuICAgICAgZGVuc2VcbiAgICAgIHNxdWFyZVxuICAgICAgc2l6ZT1cInNtXCJcbiAgICAgIGljb249XCJtZGktY29tbWVudC1hbGVydC1vdXRsaW5lXCJcbiAgICAgIDpvdXRsaW5lPVwiYWN0aXZlRmlsdGVyICE9PSAnbWlzc2luZ19kZXNjcmlwdGVtJ1wiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdtaXNzaW5nX2Rlc2NyaXB0ZW0nID8gJ2FtYmVyLTknIDogKGNvdW50cy5taXNzaW5nRGVzY3JpcHRlbSA+IDAgPyAnYW1iZXItOScgOiAnZ3JleS02JylcIlxuICAgICAgOnRleHQtY29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdtaXNzaW5nX2Rlc2NyaXB0ZW0nID8gJ3doaXRlJyA6ICdhbWJlci0xMCdcIlxuICAgICAgQGNsaWNrPVwidG9nZ2xlRmlsdGVyKCdtaXNzaW5nX2Rlc2NyaXB0ZW0nKVwiXG4gICAgPlxuICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZmlsdGVyTWlzc2luZ0Rlc2NyaXB0ZW0nLCB7IGNvdW50OiBjb3VudHMubWlzc2luZ0Rlc2NyaXB0ZW0gfSkgfX1cbiAgICA8L3EtY2hpcD5cblxuICAgIDxxLXNlcGFyYXRvciB2ZXJ0aWNhbCBpbnNldCBjbGFzcz1cInEtbXgteHNcIiAvPlxuXG4gICAgPHEtY2hpcFxuICAgICAgY2xpY2thYmxlXG4gICAgICBkZW5zZVxuICAgICAgc3F1YXJlXG4gICAgICBzaXplPVwic21cIlxuICAgICAgaWNvbj1cIm1kaS1jb250ZW50LWR1cGxpY2F0ZVwiXG4gICAgICA6b3V0bGluZT1cImFjdGl2ZUZpbHRlciAhPT0gJ25lYXJfZHVwbGljYXRlJ1wiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICduZWFyX2R1cGxpY2F0ZScgPyAnbGlnaHQtYmx1ZS04JyA6IChjb3VudHMubmVhckR1cGxpY2F0ZSA+IDAgPyAnbGlnaHQtYmx1ZS04JyA6ICdncmV5LTYnKVwiXG4gICAgICA6dGV4dC1jb2xvcj1cImFjdGl2ZUZpbHRlciA9PT0gJ25lYXJfZHVwbGljYXRlJyA/ICd3aGl0ZScgOiAnbGlnaHQtYmx1ZS0xMCdcIlxuICAgICAgQGNsaWNrPVwidG9nZ2xlRmlsdGVyKCduZWFyX2R1cGxpY2F0ZScpXCJcbiAgICA+XG4gICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maWx0ZXJOZWFyRHVwbGljYXRlcycsIHsgY291bnQ6IGNvdW50cy5uZWFyRHVwbGljYXRlIH0pIH19XG4gICAgPC9xLWNoaXA+XG5cbiAgICA8cS1jaGlwXG4gICAgICBjbGlja2FibGVcbiAgICAgIGRlbnNlXG4gICAgICBzcXVhcmVcbiAgICAgIHNpemU9XCJzbVwiXG4gICAgICBpY29uPVwibWRpLWZvbGRlci1vdXRsaW5lXCJcbiAgICAgIDpvdXRsaW5lPVwiYWN0aXZlRmlsdGVyICE9PSAnbm9fcGFyZW50J1wiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdub19wYXJlbnQnID8gJ2xpZ2h0LWJsdWUtOCcgOiAoY291bnRzLm5vUGFyZW50ID4gMCA/ICdsaWdodC1ibHVlLTgnIDogJ2dyZXktNicpXCJcbiAgICAgIDp0ZXh0LWNvbG9yPVwiYWN0aXZlRmlsdGVyID09PSAnbm9fcGFyZW50JyA/ICd3aGl0ZScgOiAnbGlnaHQtYmx1ZS0xMCdcIlxuICAgICAgQGNsaWNrPVwidG9nZ2xlRmlsdGVyKCdub19wYXJlbnQnKVwiXG4gICAgPlxuICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZmlsdGVyTm9QYXJlbnQnLCB7IGNvdW50OiBjb3VudHMubm9QYXJlbnQgfSkgfX1cbiAgICA8L3EtY2hpcD5cblxuICAgIDxxLWNoaXBcbiAgICAgIGNsaWNrYWJsZVxuICAgICAgZGVuc2VcbiAgICAgIHNxdWFyZVxuICAgICAgc2l6ZT1cInNtXCJcbiAgICAgIGljb249XCJtZGktbnVtZXJpYy0xLWNpcmNsZS1vdXRsaW5lXCJcbiAgICAgIDpvdXRsaW5lPVwiYWN0aXZlRmlsdGVyICE9PSAnc2luZ2xldG9uJ1wiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdzaW5nbGV0b24nID8gJ2xpZ2h0LWJsdWUtOCcgOiAoY291bnRzLnNpbmdsZXRvbiA+IDAgPyAnbGlnaHQtYmx1ZS04JyA6ICdncmV5LTYnKVwiXG4gICAgICA6dGV4dC1jb2xvcj1cImFjdGl2ZUZpbHRlciA9PT0gJ3NpbmdsZXRvbicgPyAnd2hpdGUnIDogJ2xpZ2h0LWJsdWUtMTAnXCJcbiAgICAgIEBjbGljaz1cInRvZ2dsZUZpbHRlcignc2luZ2xldG9uJylcIlxuICAgID5cbiAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmZpbHRlclNpbmdsZXRvbnMnLCB7IGNvdW50OiBjb3VudHMuc2luZ2xldG9uIH0pIH19XG4gICAgPC9xLWNoaXA+XG5cbiAgICA8cS1jaGlwXG4gICAgICB2LWlmPVwiY291bnRzLmRlZmF1bHROYW1lID4gMFwiXG4gICAgICBjbGlja2FibGVcbiAgICAgIGRlbnNlXG4gICAgICBzcXVhcmVcbiAgICAgIHNpemU9XCJzbVwiXG4gICAgICBpY29uPVwibWRpLXRhZy1vZmYtb3V0bGluZVwiXG4gICAgICA6b3V0bGluZT1cImFjdGl2ZUZpbHRlciAhPT0gJ2RlZmF1bHRfbmFtZSdcIlxuICAgICAgOmNvbG9yPVwiYWN0aXZlRmlsdGVyID09PSAnZGVmYXVsdF9uYW1lJyA/ICdsaWdodC1ibHVlLTgnIDogJ2xpZ2h0LWJsdWUtOCdcIlxuICAgICAgOnRleHQtY29sb3I9XCJhY3RpdmVGaWx0ZXIgPT09ICdkZWZhdWx0X25hbWUnID8gJ3doaXRlJyA6ICdsaWdodC1ibHVlLTEwJ1wiXG4gICAgICBAY2xpY2s9XCJ0b2dnbGVGaWx0ZXIoJ2RlZmF1bHRfbmFtZScpXCJcbiAgICA+XG4gICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maWx0ZXJEZWZhdWx0TmFtZXMnLCB7IGNvdW50OiBjb3VudHMuZGVmYXVsdE5hbWUgfSkgfX1cbiAgICA8L3EtY2hpcD5cblxuICAgIDxxLXNwYWNlIC8+XG5cbiAgICA8cS1pbnB1dFxuICAgICAgOm1vZGVsLXZhbHVlPVwic2VhcmNoUXVlcnlcIlxuICAgICAgZGVuc2VcbiAgICAgIG91dGxpbmVkXG4gICAgICBjbGVhcmFibGVcbiAgICAgIGNsYXNzPVwiYXVkaXQtc2VhcmNoLWlucHV0XCJcbiAgICAgIDpwbGFjZWhvbGRlcj1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnNlYXJjaFBsYWNlaG9sZGVyJylcIlxuICAgICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cImVtaXQoJ3VwZGF0ZTpzZWFyY2hRdWVyeScsIFN0cmluZygkZXZlbnQgPz8gJycpKVwiXG4gICAgPlxuICAgICAgPHRlbXBsYXRlICNwcmVwZW5kPlxuICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktbWFnbmlmeVwiIHNpemU9XCJ4c1wiIC8+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgIDwvcS1pbnB1dD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7XG4gIFN5bmNocm9uaWNBdWRpdENvdW50cyxcbiAgU3luY2hyb25pY0F1ZGl0RmlsdGVyXG59IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdCdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljQXVkaXRTdW1tYXJ5QmFyJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBZ2dyZWdhdGUgaXNzdWUgYW5kIGNhdGVnb3J5IGNvdW50cyBmcm9tIGBjb21wdXRlU3luY2hyb25pY0F1ZGl0YC4gKi9cbiAgY291bnRzOiBTeW5jaHJvbmljQXVkaXRDb3VudHNcbiAgLyoqIEFjdGl2ZSBmaWx0ZXIgcGlsbC4gKi9cbiAgYWN0aXZlRmlsdGVyOiBTeW5jaHJvbmljQXVkaXRGaWx0ZXJcbiAgLyoqIEN1cnJlbnQgdGV4dCBzZWFyY2ggcXVlcnkuICovXG4gIHNlYXJjaFF1ZXJ5OiBzdHJpbmdcbn0+KClcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICd1cGRhdGU6YWN0aXZlRmlsdGVyJywgdmFsdWU6IFN5bmNocm9uaWNBdWRpdEZpbHRlcik6IHZvaWRcbiAgKGU6ICd1cGRhdGU6c2VhcmNoUXVlcnknLCB2YWx1ZTogc3RyaW5nKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuZnVuY3Rpb24gdG9nZ2xlRmlsdGVyIChmaWx0ZXI6IFN5bmNocm9uaWNBdWRpdEZpbHRlcik6IHZvaWQge1xuICBlbWl0KCd1cGRhdGU6YWN0aXZlRmlsdGVyJywgcHJvcHMuYWN0aXZlRmlsdGVyID09PSBmaWx0ZXIgPyAnYWxsJyA6IGZpbHRlcilcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnN5bmNocm9uaWMtYXVkaXQtc3VtbWFyeS1iYXIge1xuICBiYWNrZ3JvdW5kOiAjZjVmN2ZhO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbiAgbWluLWhlaWdodDogNDRweDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICByb3ctZ2FwOiA0cHg7XG59XG5cbi5hdWRpdC1zZWFyY2gtaW5wdXQge1xuICBtaW4td2lkdGg6IDE1MHB4O1xuICBtYXgtd2lkdGg6IDIxMHB4O1xuICBmbGV4OiAwIDEgMTkwcHg7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgU3RydWN0dXJlZCByZWZlcmVuY2UgZ3VpZGUgZG9jdW1lbnRpbmcgZXZlcnkgZGlhZ25vc3RpYyBkZXRlY3RlZCBieSB0aGVcbiAgICBTeW5jaHJvbmljIE1vZGVsIE9yZ2FuaXplciAoTmFtZSwgRXhwbGFuYXRpb24sIEV4YW1wbGUocyksIFByb3Bvc2VkIGZpeChlcykpLFxuICAgIGdyb3VwZWQgYnkgc2V2ZXJpdHkgbGV2ZWwgKEVycm9ycywgV2FybmluZ3MsIEluZm8pLlxuICAtLT5cbiAgPHEtZGlhbG9nXG4gICAgOm1vZGVsLXZhbHVlPVwibW9kZWxWYWx1ZVwiXG4gICAgQHVwZGF0ZTptb2RlbC12YWx1ZT1cImVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgJGV2ZW50KVwiXG4gID5cbiAgICA8cS1jYXJkIGNsYXNzPVwiYXVkaXQtaGVscC1jYXJkIGNvbHVtbiBuby13cmFwXCI+XG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLXBiLXNtIGhlbHAtaGVhZGVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXNtXCI+XG4gICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWhlbHAtY2lyY2xlLW91dGxpbmVcIiBzaXplPVwiMjRweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMSB0ZXh0LXdlaWdodC1ib2xkXCI+XG4gICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBEaWFsb2dUaXRsZScpIH19XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTdcIj5cbiAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscERpYWxvZ1N1YnRpdGxlJykgfX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgZmxhdFxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgcm91bmRcbiAgICAgICAgICBpY29uPVwibWRpLWNsb3NlXCJcbiAgICAgICAgICBjb2xvcj1cImdyZXktN1wiXG4gICAgICAgICAgQGNsaWNrPVwiZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBmYWxzZSlcIlxuICAgICAgICAvPlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPHEtc2VwYXJhdG9yIC8+XG5cbiAgICAgIDxxLWNhcmQtc2VjdGlvbiBjbGFzcz1cImNvbCBoZWxwLWJvZHkgcS1wYS1tZFwiPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgdi1mb3I9XCJzZWN0aW9uIGluIHNlY3Rpb25zXCJcbiAgICAgICAgICA6a2V5PVwic2VjdGlvbi5zZXZlcml0eVwiXG4gICAgICAgICAgY2xhc3M9XCJxLW1iLWxnXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIHEtbWItc21cIj5cbiAgICAgICAgICAgIDxxLWljb24gOm5hbWU9XCJzZWN0aW9uLmljb25cIiBzaXplPVwiMThweFwiIDpjb2xvcj1cInNlY3Rpb24uY29sb3JcIiAvPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXN1YnRpdGxlMiB0ZXh0LXdlaWdodC1ib2xkXCIgOmNsYXNzPVwiYHRleHQtJHtzZWN0aW9uLmNvbG9yfWBcIj5cbiAgICAgICAgICAgICAge3sgc2VjdGlvbi50aXRsZSB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1mb3I9XCJlbnRyeSBpbiBzZWN0aW9uLmVudHJpZXNcIlxuICAgICAgICAgICAgOmtleT1cImVudHJ5LmtleVwiXG4gICAgICAgICAgICBjbGFzcz1cImhlbHAtZW50cnkgcS1wYS1zbSBxLW1iLXNtXCJcbiAgICAgICAgICAgIDpjbGFzcz1cImBoZWxwLWVudHJ5LSR7c2VjdGlvbi5zZXZlcml0eX1gXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci1zbSBxLW1iLXhzXCI+XG4gICAgICAgICAgICAgIDxxLWJhZGdlXG4gICAgICAgICAgICAgICAgOmNvbG9yPVwic2VjdGlvbi5iYWRnZUJnXCJcbiAgICAgICAgICAgICAgICA6dGV4dC1jb2xvcj1cInNlY3Rpb24uYmFkZ2VUZXh0XCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGRcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAge3sgZW50cnkubmFtZSB9fVxuICAgICAgICAgICAgICA8L3EtYmFkZ2U+XG4gICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhlbHAtZmllbGQgcS1tYi14c1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImhlbHAtZmllbGQtbGFiZWxcIj5cbiAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRmllbGRFeHBsYW5hdGlvbicpIH19OlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPnt7IGVudHJ5LmV4cGxhbmF0aW9uIH19PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJoZWxwLWZpZWxkIHEtbWIteHNcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJoZWxwLWZpZWxkLWxhYmVsXCI+XG4gICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscEZpZWxkRXhhbXBsZXMnKSB9fTpcbiAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtaXRhbGljXCI+e3sgZW50cnkuZXhhbXBsZSB9fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGVscC1maWVsZFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImhlbHAtZmllbGQtbGFiZWxcIj5cbiAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRmllbGRGaXhlcycpIH19OlxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuPnt7IGVudHJ5LmZpeGVzIH19PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPHEtc2VwYXJhdG9yIC8+XG5cbiAgICAgIDxxLWNhcmQtYWN0aW9ucyBhbGlnbj1cInJpZ2h0XCIgY2xhc3M9XCJxLXB4LW1kIHEtcHktc21cIj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBDbG9zZUFjdGlvbicpXCJcbiAgICAgICAgICBAY2xpY2s9XCJlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGZhbHNlKVwiXG4gICAgICAgIC8+XG4gICAgICA8L3EtY2FyZC1hY3Rpb25zPlxuICAgIDwvcS1jYXJkPlxuICA8L3EtZGlhbG9nPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNJc3N1ZVNldmVyaXR5IH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvc3luY2hyb25pY0F1ZGl0J1xuXG5pbnRlcmZhY2UgSGVscEVudHJ5IHtcbiAga2V5OiBzdHJpbmdcbiAgbmFtZTogc3RyaW5nXG4gIGV4cGxhbmF0aW9uOiBzdHJpbmdcbiAgZXhhbXBsZTogc3RyaW5nXG4gIGZpeGVzOiBzdHJpbmdcbn1cblxuaW50ZXJmYWNlIEhlbHBTZWN0aW9uIHtcbiAgc2V2ZXJpdHk6IFN5bmNocm9uaWNJc3N1ZVNldmVyaXR5XG4gIHRpdGxlOiBzdHJpbmdcbiAgaWNvbjogc3RyaW5nXG4gIGNvbG9yOiBzdHJpbmdcbiAgYmFkZ2VCZzogc3RyaW5nXG4gIGJhZGdlVGV4dDogc3RyaW5nXG4gIGVudHJpZXM6IEhlbHBFbnRyeVtdXG59XG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY0F1ZGl0SGVscERpYWxvZydcbn0pXG5cbmRlZmluZVByb3BzPHtcbiAgLyoqIERpYWxvZyBvcGVuIHN0YXRlLiAqL1xuICBtb2RlbFZhbHVlOiBib29sZWFuXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndXBkYXRlOm1vZGVsVmFsdWUnLCBvcGVuOiBib29sZWFuKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qgc2VjdGlvbnMgPSBjb21wdXRlZDxIZWxwU2VjdGlvbltdPigoKSA9PiBbXG4gIHtcbiAgICBzZXZlcml0eTogJ2Vycm9yJyxcbiAgICB0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscEdyb3VwRXJyb3JzJyksXG4gICAgaWNvbjogJ21kaS1hbGVydC1jaXJjbGUnLFxuICAgIGNvbG9yOiAnbmVnYXRpdmUnLFxuICAgIGJhZGdlQmc6ICdyZWQtMScsXG4gICAgYmFkZ2VUZXh0OiAnbmVnYXRpdmUnLFxuICAgIGVudHJpZXM6IFtcbiAgICAgIHtcbiAgICAgICAga2V5OiAnY3ljbGUnLFxuICAgICAgICBuYW1lOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUN5Y2xlJyksXG4gICAgICAgIGV4cGxhbmF0aW9uOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwQ3ljbGVFeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwQ3ljbGVFeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwQ3ljbGVGaXhlcycpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdhYnN0cmFjdGlvbl9jb25mbGljdCcsXG4gICAgICAgIG5hbWU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlQWJzdHJhY3Rpb24nKSxcbiAgICAgICAgZXhwbGFuYXRpb246IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBBYnN0cmFjdGlvbkV4cGxhbmF0aW9uJyksXG4gICAgICAgIGV4YW1wbGU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBBYnN0cmFjdGlvbkV4YW1wbGUnKSxcbiAgICAgICAgZml4ZXM6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBBYnN0cmFjdGlvbkZpeGVzJylcbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICBzZXZlcml0eTogJ3dhcm5pbmcnLFxuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwR3JvdXBXYXJuaW5ncycpLFxuICAgIGljb246ICdtZGktYWxlcnQnLFxuICAgIGNvbG9yOiAnYW1iZXItMTAnLFxuICAgIGJhZGdlQmc6ICdhbWJlci0yJyxcbiAgICBiYWRnZVRleHQ6ICdhbWJlci0xMCcsXG4gICAgZW50cmllczogW1xuICAgICAge1xuICAgICAgICBrZXk6ICdtdWx0aV9wYXJlbnQnLFxuICAgICAgICBuYW1lOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZU11bHRpUGFyZW50JyksXG4gICAgICAgIGV4cGxhbmF0aW9uOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTXVsdGlQYXJlbnRFeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTXVsdGlQYXJlbnRFeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTXVsdGlQYXJlbnRGaXhlcycpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdwYXJ0aWFsX3Jvb3QnLFxuICAgICAgICBuYW1lOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZVBhcnRpYWxSb290JyksXG4gICAgICAgIGV4cGxhbmF0aW9uOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwUGFydGlhbFJvb3RFeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwUGFydGlhbFJvb3RFeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwUGFydGlhbFJvb3RGaXhlcycpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdtaXNzaW5nX2Rlc2NyaXB0ZW0nLFxuICAgICAgICBuYW1lOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZU1pc3NpbmdEZXNjcmlwdGVtJyksXG4gICAgICAgIGV4cGxhbmF0aW9uOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTWlzc2luZ0Rlc2NyaXB0ZW1FeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTWlzc2luZ0Rlc2NyaXB0ZW1FeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwTWlzc2luZ0Rlc2NyaXB0ZW1GaXhlcycpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdkdWFsX3JvbGUnLFxuICAgICAgICBuYW1lOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUR1YWxSb2xlJyksXG4gICAgICAgIGV4cGxhbmF0aW9uOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRHVhbFJvbGVFeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRHVhbFJvbGVFeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRHVhbFJvbGVGaXhlcycpXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBrZXk6ICdjb2xvcl9jb25mbGljdCcsXG4gICAgICAgIG5hbWU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlQ29sb3InKSxcbiAgICAgICAgZXhwbGFuYXRpb246IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBDb2xvckV4cGxhbmF0aW9uJyksXG4gICAgICAgIGV4YW1wbGU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBDb2xvckV4YW1wbGUnKSxcbiAgICAgICAgZml4ZXM6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBDb2xvckZpeGVzJylcbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICBzZXZlcml0eTogJ2luZm8nLFxuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwR3JvdXBJbmZvJyksXG4gICAgaWNvbjogJ21kaS1pbmZvcm1hdGlvbi1vdXRsaW5lJyxcbiAgICBjb2xvcjogJ2xpZ2h0LWJsdWUtOScsXG4gICAgYmFkZ2VCZzogJ2xpZ2h0LWJsdWUtMScsXG4gICAgYmFkZ2VUZXh0OiAnbGlnaHQtYmx1ZS0xMCcsXG4gICAgZW50cmllczogW1xuICAgICAge1xuICAgICAgICBrZXk6ICduZWFyX2R1cGxpY2F0ZScsXG4gICAgICAgIG5hbWU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlTmVhckR1cGxpY2F0ZScpLFxuICAgICAgICBleHBsYW5hdGlvbjogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscER1cGxpY2F0ZUV4cGxhbmF0aW9uJyksXG4gICAgICAgIGV4YW1wbGU6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBEdXBsaWNhdGVFeGFtcGxlJyksXG4gICAgICAgIGZpeGVzOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwRHVwbGljYXRlRml4ZXMnKVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2V5OiAnZGVmYXVsdF9uYW1lJyxcbiAgICAgICAgbmFtZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVEZWZhdWx0TmFtZScpLFxuICAgICAgICBleHBsYW5hdGlvbjogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscERlZmF1bHROYW1lRXhwbGFuYXRpb24nKSxcbiAgICAgICAgZXhhbXBsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscERlZmF1bHROYW1lRXhhbXBsZScpLFxuICAgICAgICBmaXhlczogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscERlZmF1bHROYW1lRml4ZXMnKVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2V5OiAnbm9fcGFyZW50JyxcbiAgICAgICAgbmFtZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVOb1BhcmVudCcpLFxuICAgICAgICBleHBsYW5hdGlvbjogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscE5vUGFyZW50RXhwbGFuYXRpb24nKSxcbiAgICAgICAgZXhhbXBsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscE5vUGFyZW50RXhhbXBsZScpLFxuICAgICAgICBmaXhlczogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscE5vUGFyZW50Rml4ZXMnKVxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAga2V5OiAnc2luZ2xldG9uJyxcbiAgICAgICAgbmFtZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVTaW5nbGV0b24nKSxcbiAgICAgICAgZXhwbGFuYXRpb246IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBTaW5nbGV0b25FeHBsYW5hdGlvbicpLFxuICAgICAgICBleGFtcGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5oZWxwU2luZ2xldG9uRXhhbXBsZScpLFxuICAgICAgICBmaXhlczogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscFNpbmdsZXRvbkZpeGVzJylcbiAgICAgIH1cbiAgICBdXG4gIH1cbl0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5hdWRpdC1oZWxwLWNhcmQge1xuICB3aWR0aDogNzYwcHg7XG4gIG1heC13aWR0aDogOTR2dztcbiAgbWF4LWhlaWdodDogODZ2aDtcbn1cblxuLmhlbHAtaGVhZGVyIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbn1cblxuLmhlbHAtYm9keSB7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIG1pbi1oZWlnaHQ6IDA7XG59XG5cbi5oZWxwLWVudHJ5IHtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBib3JkZXItbGVmdDogNHB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2UyZThmMDtcbiAgYm9yZGVyLXJpZ2h0OiAxcHggc29saWQgI2UyZThmMDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG59XG5cbi5oZWxwLWVudHJ5LWVycm9yIHtcbiAgYm9yZGVyLWxlZnQtY29sb3I6ICNkYzI2MjY7XG4gIGJhY2tncm91bmQ6ICNmZmZhZmE7XG59XG5cbi5oZWxwLWVudHJ5LXdhcm5pbmcge1xuICBib3JkZXItbGVmdC1jb2xvcjogI2Q5NzcwNjtcbiAgYmFja2dyb3VuZDogI2ZmZmRmNztcbn1cblxuLmhlbHAtZW50cnktaW5mbyB7XG4gIGJvcmRlci1sZWZ0LWNvbG9yOiAjMDI4NGM3O1xuICBiYWNrZ3JvdW5kOiAjZjhmY2ZmO1xufVxuXG4uaGVscC1maWVsZCB7XG4gIGZvbnQtc2l6ZTogMTIuNXB4O1xuICBsaW5lLWhlaWdodDogMS40NTtcbiAgY29sb3I6ICMxZTI5M2I7XG59XG5cbi5oZWxwLWZpZWxkLWxhYmVsIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMzMzQxNTU7XG4gIG1hcmdpbi1yaWdodDogNHB4O1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFJldXNhYmxlIGludGVyYWN0aXZlIGV4cGxvcmVyIGZvciB0aGUgbWVyZ2VkIEdlbmVyaWMgU3luY2hyb25pYyBNb2RlbC5cbiAgICBTdXBwb3J0cyB0d28gc3luY2hyb25pemVkIG1vZGVzOlxuICAgIC0gYHRyZWVgIDogaGllcmFyY2hpY2FsIHRyZWUgKFN0cmljdCByb290cywgUGFydGlhbCByb290cywgVW5yZWFjaGFibGUvQ3ljbGVzKVxuICAgICAgICAgICAgICAgd2l0aCBkcmFnLWFuZC1kcm9wIG9udG8gYW5vdGhlciBjYXRlZ29yeSB0byBtZXJnZSBvciByZXBhcmVudFxuICAgIC0gYGxpc3RgIDogZmxhdCBkaWFnbm9zdGljIGxpc3Qgc29ydGVkIGJ5IHNldmVyaXR5IChFcnJvciAtPiBXYXJuaW5nIC0+IEluZm8pXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwic3luY2hyb25pYy1oaWVyYXJjaHktZXhwbG9yZXIgY29sdW1uIGZpdCBuby13cmFwXCI+XG4gICAgPCEtLSBNb2RlICYgQ29sbGFwc2UgSGVhZGVyIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJleHBsb3Jlci1zdWJoZWFkZXIgcm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1weC1zbSBxLXB5LXhzXCI+XG4gICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgIHYtbW9kZWw9XCJ2aWV3TW9kZVwiXG4gICAgICAgIGRlbnNlXG4gICAgICAgIG5vLWNhcHNcbiAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS04XCJcbiAgICAgICAgOm9wdGlvbnM9XCJtb2RlT3B0aW9uc1wiXG4gICAgICAvPlxuICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdi1pZj1cInZpZXdNb2RlID09PSAndHJlZSdcIlxuICAgICAgICAgIGZsYXRcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgaWNvbj1cIm1kaS11bmZvbGQtbW9yZS1ob3Jpem9udGFsXCJcbiAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5leHBhbmRBbGwnKVwiXG4gICAgICAgICAgQGNsaWNrPVwiZXhwYW5kQWxsXCJcbiAgICAgICAgLz5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdi1pZj1cInZpZXdNb2RlID09PSAndHJlZSdcIlxuICAgICAgICAgIGZsYXRcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgaWNvbj1cIm1kaS11bmZvbGQtbGVzcy1ob3Jpem9udGFsXCJcbiAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5jb2xsYXBzZUFsbCcpXCJcbiAgICAgICAgICBAY2xpY2s9XCJjb2xsYXBzZUFsbFwiXG4gICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gU2Nyb2xsYWJsZSBUcmVlIC8gTGlzdCBCb2R5IC0tPlxuICAgIDxkaXYgcmVmPVwiYm9keVJlZlwiIGNsYXNzPVwiZXhwbG9yZXItYm9keSBjb2wgcS1wYS14c1wiPlxuICAgICAgPGRpdlxuICAgICAgICB2LWlmPVwiZmlsdGVyZWRLZXlzLmxlbmd0aCA9PT0gMFwiXG4gICAgICAgIGNsYXNzPVwidGV4dC1jZW50ZXIgdGV4dC1ncmV5LTYgcS1wYS1sZyB0ZXh0LWNhcHRpb25cIlxuICAgICAgPlxuICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5ub01hdGNoaW5nQ2F0ZWdvcmllcycpIH19XG4gICAgICA8L2Rpdj5cblxuICAgICAgPCEtLSBUUkVFIE1PREUgLS0+XG4gICAgICA8dGVtcGxhdGUgdi1lbHNlLWlmPVwidmlld01vZGUgPT09ICd0cmVlJ1wiPlxuICAgICAgICA8IS0tIFNlY3Rpb246IFVucmVhY2hhYmxlIC8gQ3ljbGUgbm9kZXMgKGFsd2F5cyBzdXJmYWNlZCBhdCB0b3AgaW4gcmVkKSAtLT5cbiAgICAgICAgPGRpdiB2LWlmPVwidW5yZWFjaGFibGVUcmVlUm93cy5sZW5ndGhcIiBjbGFzcz1cInRyZWUtc2VjdGlvbiBzZWN0aW9uLWVycm9yIHEtbWItc21cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbCB0ZXh0LW5lZ2F0aXZlIGN1cnNvci1oZWxwXCI+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxlcnQtY2lyY2xlXCIgc2l6ZT1cIjEzcHhcIiBjbGFzcz1cInEtbXIteHNcIiAvPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuc2VjdGlvblVucmVhY2hhYmxlJywgeyBjb3VudDogcmVwb3J0LnVucmVhY2hhYmxlTmFtZXMubGVuZ3RoIH0pIH19XG4gICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBTZWN0aW9uVW5yZWFjaGFibGUnKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgIHYtZm9yPVwicm93IGluIHVucmVhY2hhYmxlVHJlZVJvd3NcIlxuICAgICAgICAgICAgOmtleT1cInJvdy5yb3dJZFwiXG4gICAgICAgICAgICBjbGFzcz1cInRyZWUtcm93IHJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcFwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICAgIHNlbGVjdGVkOiBzZWxlY3RlZEtleSA9PT0gcm93Lm5vZGUua2V5LFxuICAgICAgICAgICAgICAnZHJvcC10YXJnZXQnOiBkcmFnT3ZlcktleSA9PT0gcm93Lm5vZGUua2V5LFxuICAgICAgICAgICAgICAnaXMtZGltbWVkJzogIW1hdGNoaW5nS2V5U2V0Lmhhcyhyb3cubm9kZS5rZXkpXG4gICAgICAgICAgICB9XCJcbiAgICAgICAgICAgIDpzdHlsZT1cInsgcGFkZGluZ0xlZnQ6IGAkezggKyByb3cuZGVwdGggKiAxNn1weGAgfVwiXG4gICAgICAgICAgICBkcmFnZ2FibGU9XCJ0cnVlXCJcbiAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ3NlbGVjdCcsIHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgICAgQGRyYWdzdGFydD1cIm9uRHJhZ1N0YXJ0KCRldmVudCwgcm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgICBAZHJhZ292ZXIucHJldmVudD1cIm9uRHJhZ092ZXIocm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgICBAZHJhZ2xlYXZlPVwib25EcmFnTGVhdmUocm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgICBAZHJvcC5wcmV2ZW50PVwib25Ecm9wKHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgdi1pZj1cInJvdy5oYXNDaGlsZHJlblwiXG4gICAgICAgICAgICAgIDpuYW1lPVwiY29sbGFwc2VkU2V0Lmhhcyhyb3cucm93SWQpID8gJ21kaS1jaGV2cm9uLXJpZ2h0JyA6ICdtZGktY2hldnJvbi1kb3duJ1wiXG4gICAgICAgICAgICAgIHNpemU9XCIxNHB4XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ0cmVlLWNhcmV0IHEtbXIteHNcIlxuICAgICAgICAgICAgICBAY2xpY2suc3RvcD1cInRvZ2dsZUNvbGxhcHNlKHJvdy5yb3dJZClcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxzcGFuIHYtZWxzZSBjbGFzcz1cInRyZWUtY2FyZXQtc3BhY2VyXCIgLz5cbiAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1hbHBoYS1zLWJveFwiIHNpemU9XCIxNHB4XCIgY2xhc3M9XCJxLW1yLXhzIHRleHQtZ3JleS04XCIgLz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibm9kZS1sYWJlbCBlbGxpcHNpc1wiIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiByb3cubm9kZS5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIj5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuZGlzcGxheU5hbWUgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICBjbGFzcz1cInNldmVyaXR5LWRvdFwiXG4gICAgICAgICAgICAgIDpjbGFzcz1cInNldmVyaXR5RG90Q2xhc3Mocm93Lm5vZGUubWF4U2V2ZXJpdHkpXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwic2V2ZXJpdHlUb29sdGlwKHJvdy5ub2RlLm1heFNldmVyaXR5KVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgY2xhc3M9XCJjb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEluc3RhbmNlQ291bnQnLCB7IGNvdW50OiByb3cubm9kZS5pbnN0YW5jZUNvdW50IH0pXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuaW5zdGFuY2VDb3VudCB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8IS0tIFNlY3Rpb246IFBhcnRpYWwgUm9vdHMgKHN1cmZhY2VkIGNsZWFybHkgaW4gYW1iZXIpIC0tPlxuICAgICAgICA8ZGl2IHYtaWY9XCJwYXJ0aWFsUm9vdFRyZWVSb3dzLmxlbmd0aFwiIGNsYXNzPVwidHJlZS1zZWN0aW9uIHNlY3Rpb24td2FybmluZyBxLW1iLXNtXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWwgdGV4dC1hbWJlci0xMCBjdXJzb3ItaGVscFwiPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWZpbGUtdHJlZS1vdXRsaW5lXCIgc2l6ZT1cIjEzcHhcIiBjbGFzcz1cInEtbXIteHNcIiAvPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuc2VjdGlvblBhcnRpYWxSb290cycsIHsgY291bnQ6IHZpc2libGVQYXJ0aWFsUm9vdHNDb3VudCB9KSB9fVxuICAgICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50b29sdGlwU2VjdGlvblBhcnRpYWxSb290cycpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1mb3I9XCJyb3cgaW4gcGFydGlhbFJvb3RUcmVlUm93c1wiXG4gICAgICAgICAgICA6a2V5PVwicm93LnJvd0lkXCJcbiAgICAgICAgICAgIGNsYXNzPVwidHJlZS1yb3cgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCJcbiAgICAgICAgICAgIDpjbGFzcz1cIntcbiAgICAgICAgICAgICAgc2VsZWN0ZWQ6IHNlbGVjdGVkS2V5ID09PSByb3cubm9kZS5rZXksXG4gICAgICAgICAgICAgICdkcm9wLXRhcmdldCc6IGRyYWdPdmVyS2V5ID09PSByb3cubm9kZS5rZXksXG4gICAgICAgICAgICAgICdpcy1kaW1tZWQnOiAhbWF0Y2hpbmdLZXlTZXQuaGFzKHJvdy5ub2RlLmtleSlcbiAgICAgICAgICAgIH1cIlxuICAgICAgICAgICAgOnN0eWxlPVwieyBwYWRkaW5nTGVmdDogYCR7OCArIHJvdy5kZXB0aCAqIDE2fXB4YCB9XCJcbiAgICAgICAgICAgIGRyYWdnYWJsZT1cInRydWVcIlxuICAgICAgICAgICAgQGNsaWNrPVwiZW1pdCgnc2VsZWN0Jywgcm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgICBAZHJhZ3N0YXJ0PVwib25EcmFnU3RhcnQoJGV2ZW50LCByb3cubm9kZS5rZXkpXCJcbiAgICAgICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwib25EcmFnT3Zlcihyb3cubm9kZS5rZXkpXCJcbiAgICAgICAgICAgIEBkcmFnbGVhdmU9XCJvbkRyYWdMZWF2ZShyb3cubm9kZS5rZXkpXCJcbiAgICAgICAgICAgIEBkcm9wLnByZXZlbnQ9XCJvbkRyb3Aocm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICB2LWlmPVwicm93Lmhhc0NoaWxkcmVuXCJcbiAgICAgICAgICAgICAgOm5hbWU9XCJjb2xsYXBzZWRTZXQuaGFzKHJvdy5yb3dJZCkgPyAnbWRpLWNoZXZyb24tcmlnaHQnIDogJ21kaS1jaGV2cm9uLWRvd24nXCJcbiAgICAgICAgICAgICAgc2l6ZT1cIjE0cHhcIlxuICAgICAgICAgICAgICBjbGFzcz1cInRyZWUtY2FyZXQgcS1tci14c1wiXG4gICAgICAgICAgICAgIEBjbGljay5zdG9wPVwidG9nZ2xlQ29sbGFwc2Uocm93LnJvd0lkKVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW4gdi1lbHNlIGNsYXNzPVwidHJlZS1jYXJldC1zcGFjZXJcIiAvPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWFscGhhLXMtYm94XCIgc2l6ZT1cIjE0cHhcIiBjbGFzcz1cInEtbXIteHMgdGV4dC1ncmV5LThcIiAvPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICB2LWlmPVwicm93Lm5vZGUuZG9taW5hbnRBYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbidcIlxuICAgICAgICAgICAgICBuYW1lPVwibWRpLXRyaWFuZ2xlLW91dGxpbmVcIlxuICAgICAgICAgICAgICBzaXplPVwiMTJweFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwicS1tci14cyB0ZXh0LWdyZXktN1wiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICB2LWVsc2UtaWY9XCJyb3cubm9kZS5kb21pbmFudEFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJ1wiXG4gICAgICAgICAgICAgIG5hbWU9XCJtZGktY2FyZHMtZGlhbW9uZC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgc2l6ZT1cIjEycHhcIlxuICAgICAgICAgICAgICBjbGFzcz1cInEtbXIteHMgdGV4dC1ncmV5LTdcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibm9kZS1sYWJlbCBlbGxpcHNpc1wiIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiByb3cubm9kZS5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIj5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuZGlzcGxheU5hbWUgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgIHYtaWY9XCJyb3cuZGVwdGggPT09IDBcIlxuICAgICAgICAgICAgICBjbGFzcz1cInBhcnRpYWwtcmF0aW8tcGlsbFwiXG4gICAgICAgICAgICAgIDp0aXRsZT1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBQYXJ0aWFsUmF0aW8nLCB7IHJvb3RzOiByb3cubm9kZS5yb290Q291bnQsIHRvdGFsOiByb3cubm9kZS5pbnN0YW5jZUNvdW50IH0pXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUucm9vdENvdW50IH19L3t7IHJvdy5ub2RlLmluc3RhbmNlQ291bnQgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICB2LWlmPVwicm93Lm5vZGUubWF4U2V2ZXJpdHlcIlxuICAgICAgICAgICAgICBjbGFzcz1cInNldmVyaXR5LWRvdFwiXG4gICAgICAgICAgICAgIDpjbGFzcz1cInNldmVyaXR5RG90Q2xhc3Mocm93Lm5vZGUubWF4U2V2ZXJpdHkpXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwic2V2ZXJpdHlUb29sdGlwKHJvdy5ub2RlLm1heFNldmVyaXR5KVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgY2xhc3M9XCJjb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEluc3RhbmNlQ291bnQnLCB7IGNvdW50OiByb3cubm9kZS5pbnN0YW5jZUNvdW50IH0pXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuaW5zdGFuY2VDb3VudCB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8IS0tIFNlY3Rpb246IFN0cmljdCBSb290cyAoU3RhbmRhcmQgTWVyZ2VkIFN5bmNocm9uaWMgSGllcmFyY2h5KSAtLT5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRyZWUtc2VjdGlvblwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsIHRleHQtZ3JleS04IGN1cnNvci1oZWxwXCI+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktc2l0ZW1hcC1vdXRsaW5lXCIgc2l6ZT1cIjEzcHhcIiBjbGFzcz1cInEtbXIteHNcIiAvPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuc2VjdGlvblN0cmljdFJvb3RzJywgeyBjb3VudDogdmlzaWJsZVN0cmljdFJvb3RzQ291bnQgfSkgfX1cbiAgICAgICAgICAgIDxxLXRvb2x0aXA+e3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcFNlY3Rpb25TdHJpY3RSb290cycpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1mb3I9XCJyb3cgaW4gc3RyaWN0Um9vdFRyZWVSb3dzXCJcbiAgICAgICAgICAgIDprZXk9XCJyb3cucm93SWRcIlxuICAgICAgICAgICAgY2xhc3M9XCJ0cmVlLXJvdyByb3cgaXRlbXMtY2VudGVyIG5vLXdyYXBcIlxuICAgICAgICAgICAgOmNsYXNzPVwie1xuICAgICAgICAgICAgICBzZWxlY3RlZDogc2VsZWN0ZWRLZXkgPT09IHJvdy5ub2RlLmtleSxcbiAgICAgICAgICAgICAgJ2Ryb3AtdGFyZ2V0JzogZHJhZ092ZXJLZXkgPT09IHJvdy5ub2RlLmtleSxcbiAgICAgICAgICAgICAgJ2lzLWRpbW1lZCc6ICFtYXRjaGluZ0tleVNldC5oYXMocm93Lm5vZGUua2V5KVxuICAgICAgICAgICAgfVwiXG4gICAgICAgICAgICA6c3R5bGU9XCJ7IHBhZGRpbmdMZWZ0OiBgJHs4ICsgcm93LmRlcHRoICogMTZ9cHhgIH1cIlxuICAgICAgICAgICAgZHJhZ2dhYmxlPVwidHJ1ZVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdzZWxlY3QnLCByb3cubm9kZS5rZXkpXCJcbiAgICAgICAgICAgIEBkcmFnc3RhcnQ9XCJvbkRyYWdTdGFydCgkZXZlbnQsIHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgICAgQGRyYWdvdmVyLnByZXZlbnQ9XCJvbkRyYWdPdmVyKHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgICAgQGRyYWdsZWF2ZT1cIm9uRHJhZ0xlYXZlKHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgICAgQGRyb3AucHJldmVudD1cIm9uRHJvcChyb3cubm9kZS5rZXkpXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgIHYtaWY9XCJyb3cuaGFzQ2hpbGRyZW5cIlxuICAgICAgICAgICAgICA6bmFtZT1cImNvbGxhcHNlZFNldC5oYXMocm93LnJvd0lkKSA/ICdtZGktY2hldnJvbi1yaWdodCcgOiAnbWRpLWNoZXZyb24tZG93bidcIlxuICAgICAgICAgICAgICBzaXplPVwiMTRweFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwidHJlZS1jYXJldCBxLW1yLXhzXCJcbiAgICAgICAgICAgICAgQGNsaWNrLnN0b3A9XCJ0b2dnbGVDb2xsYXBzZShyb3cucm93SWQpXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8c3BhbiB2LWVsc2UgY2xhc3M9XCJ0cmVlLWNhcmV0LXNwYWNlclwiIC8+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtcy1ib3hcIiBzaXplPVwiMTRweFwiIGNsYXNzPVwicS1tci14cyB0ZXh0LWdyZXktOFwiIC8+XG4gICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgIHYtaWY9XCJyb3cubm9kZS5kb21pbmFudEFic3RyYWN0aW9uVHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJ1wiXG4gICAgICAgICAgICAgIG5hbWU9XCJtZGktdHJpYW5nbGUtb3V0bGluZVwiXG4gICAgICAgICAgICAgIHNpemU9XCIxMnB4XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJxLW1yLXhzIHRleHQtZ3JleS03XCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgIHYtZWxzZS1pZj1cInJvdy5ub2RlLmRvbWluYW50QWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1jYXJkcy1kaWFtb25kLW91dGxpbmVcIlxuICAgICAgICAgICAgICBzaXplPVwiMTJweFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwicS1tci14cyB0ZXh0LWdyZXktN1wiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJub2RlLWxhYmVsIGVsbGlwc2lzXCIgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IHJvdy5ub2RlLmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiPlxuICAgICAgICAgICAgICB7eyByb3cubm9kZS5kaXNwbGF5TmFtZSB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gdi1pZj1cInJvdy5pc0N5Y2xlU3RvcFwiIGNsYXNzPVwiY3ljbGUtcGlsbFwiPuKGujwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICB2LWlmPVwicm93Lm5vZGUubWF4U2V2ZXJpdHlcIlxuICAgICAgICAgICAgICBjbGFzcz1cInNldmVyaXR5LWRvdFwiXG4gICAgICAgICAgICAgIDpjbGFzcz1cInNldmVyaXR5RG90Q2xhc3Mocm93Lm5vZGUubWF4U2V2ZXJpdHkpXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwic2V2ZXJpdHlUb29sdGlwKHJvdy5ub2RlLm1heFNldmVyaXR5KVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgY2xhc3M9XCJjb3VudC1waWxsXCJcbiAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEluc3RhbmNlQ291bnQnLCB7IGNvdW50OiByb3cubm9kZS5pbnN0YW5jZUNvdW50IH0pXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuaW5zdGFuY2VDb3VudCB9fVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgIDwhLS0gRkxBVCBESUFHTk9TVElDIExJU1QgTU9ERSAtLT5cbiAgICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICB2LWZvcj1cIm5vZGUgaW4gc29ydGVkTGlzdE5vZGVzXCJcbiAgICAgICAgICA6a2V5PVwibm9kZS5rZXlcIlxuICAgICAgICAgIGNsYXNzPVwidHJlZS1yb3cgbGlzdC1yb3cgcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICBzZWxlY3RlZDogc2VsZWN0ZWRLZXkgPT09IG5vZGUua2V5LFxuICAgICAgICAgICAgJ2Ryb3AtdGFyZ2V0JzogZHJhZ092ZXJLZXkgPT09IG5vZGUua2V5XG4gICAgICAgICAgfVwiXG4gICAgICAgICAgZHJhZ2dhYmxlPVwidHJ1ZVwiXG4gICAgICAgICAgQGNsaWNrPVwiZW1pdCgnc2VsZWN0Jywgbm9kZS5rZXkpXCJcbiAgICAgICAgICBAZHJhZ3N0YXJ0PVwib25EcmFnU3RhcnQoJGV2ZW50LCBub2RlLmtleSlcIlxuICAgICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwib25EcmFnT3Zlcihub2RlLmtleSlcIlxuICAgICAgICAgIEBkcmFnbGVhdmU9XCJvbkRyYWdMZWF2ZShub2RlLmtleSlcIlxuICAgICAgICAgIEBkcm9wLnByZXZlbnQ9XCJvbkRyb3Aobm9kZS5rZXkpXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICBjbGFzcz1cInNldmVyaXR5LWRvdCBxLW1yLXhzXCJcbiAgICAgICAgICAgIDpjbGFzcz1cInNldmVyaXR5RG90Q2xhc3Mobm9kZS5tYXhTZXZlcml0eSlcIlxuICAgICAgICAgICAgOnRpdGxlPVwic2V2ZXJpdHlUb29sdGlwKG5vZGUubWF4U2V2ZXJpdHkpXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1hbHBoYS1zLWJveFwiIHNpemU9XCIxNHB4XCIgY2xhc3M9XCJxLW1yLXhzIHRleHQtZ3JleS04XCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29sIG1pbi13LTBcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJub2RlLWxhYmVsIGVsbGlwc2lzXCIgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG5vZGUuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCI+XG4gICAgICAgICAgICAgICAge3sgbm9kZS5kaXNwbGF5TmFtZSB9fVxuICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJub2RlLmlzQ29udGV4dHVhbGl6ZWRcIiBjbGFzcz1cImN0eC1waWxsXCI+Lzwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiB2LWlmPVwibm9kZS5wYXJlbnRzLmxlbmd0aFwiIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS02IGVsbGlwc2lzIGxpc3QtcGFyZW50cy1saW5lXCI+XG4gICAgICAgICAgICAgIOKGkCB7eyBub2RlLnBhcmVudHMubWFwKChwKSA9PiBwLm5hbWUpLmpvaW4oJywgJykgfX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxxLWJhZGdlXG4gICAgICAgICAgICB2LWlmPVwibm9kZS5pc3N1ZXMubGVuZ3RoXCJcbiAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICA6Y29sb3I9XCJzZXZlcml0eUJhZGdlQ29sb3Iobm9kZS5tYXhTZXZlcml0eSlcIlxuICAgICAgICAgICAgOnRleHQtY29sb3I9XCJub2RlLm1heFNldmVyaXR5ID09PSAnd2FybmluZycgPyAnZGFyaycgOiAnd2hpdGUnXCJcbiAgICAgICAgICAgIGNsYXNzPVwicS1tci14c1wiXG4gICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50b29sdGlwSXNzdWVDb3VudCcsIHsgY291bnQ6IG5vZGUuaXNzdWVzLmxlbmd0aCB9KVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgbm9kZS5pc3N1ZXMubGVuZ3RoIH19XG4gICAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICBjbGFzcz1cImNvdW50LXBpbGxcIlxuICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEluc3RhbmNlQ291bnQnLCB7IGNvdW50OiBub2RlLmluc3RhbmNlQ291bnQgfSlcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7IG5vZGUuaW5zdGFuY2VDb3VudCB9fVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImV4cGxvcmVyLWZvb3RlciB0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTcgcS1weC1zbSBxLXB5LXhzXCI+XG4gICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kcmFnSGludCcpIH19XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCBuZXh0VGljaywgcmVmLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHR5cGUge1xuICBHZW5lcmljU3luY2hyb25pY0F1ZGl0Tm9kZSxcbiAgU3luY2hyb25pY0F1ZGl0UmVwb3J0LFxuICBTeW5jaHJvbmljSXNzdWVTZXZlcml0eVxufSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9zeW5jaHJvbmljQXVkaXQnXG5cbmludGVyZmFjZSBGbGF0VHJlZVJvdyB7XG4gIHJvd0lkOiBzdHJpbmdcbiAgbm9kZTogR2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGVcbiAgZGVwdGg6IG51bWJlclxuICBoYXNDaGlsZHJlbjogYm9vbGVhblxuICBpc0N5Y2xlU3RvcDogYm9vbGVhblxufVxuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1N5bmNocm9uaWNIaWVyYXJjaHlUcmVlJ1xufSlcblxuY29uc3QgcHJvcHMgPSB3aXRoRGVmYXVsdHMoZGVmaW5lUHJvcHM8e1xuICAvKiogQ29tcGxldGUgYXVkaXQgcmVwb3J0IGNvbXB1dGVkIGZyb20gbGl2ZSBzdG9yZSBzdGF0ZS4gKi9cbiAgcmVwb3J0OiBTeW5jaHJvbmljQXVkaXRSZXBvcnRcbiAgLyoqIENhdGVnb3J5IGtleXMgbWF0Y2hpbmcgdGhlIGFjdGl2ZSBmaWx0ZXIgYW5kIHNlYXJjaCBxdWVyeS4gKi9cbiAgZmlsdGVyZWRLZXlzOiBzdHJpbmdbXVxuICAvKiogQ3VycmVudGx5IHNlbGVjdGVkIGdlbmVyaWMgY2F0ZWdvcnkga2V5LiAqL1xuICBzZWxlY3RlZEtleTogc3RyaW5nIHwgbnVsbFxuICAvKiogV2hldGhlciBhIHRhcmdldGVkIGRpYWdub3N0aWMgZmlsdGVyIChvdGhlciB0aGFuICdhbGwnKSBpcyBjdXJyZW50bHkgYWN0aXZlLiAqL1xuICBoYXNBY3RpdmVGaWx0ZXI/OiBib29sZWFuXG59PigpLCB7XG4gIGhhc0FjdGl2ZUZpbHRlcjogZmFsc2Vcbn0pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAnc2VsZWN0JywgY2F0ZWdvcnlLZXk6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdkcm9wQ2F0ZWdvcnknLCBwYXlsb2FkOiB7IHNvdXJjZUtleTogc3RyaW5nOyB0YXJnZXRLZXk6IHN0cmluZyB9KTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qgdmlld01vZGUgPSByZWY8J3RyZWUnIHwgJ2xpc3QnPihwcm9wcy5oYXNBY3RpdmVGaWx0ZXIgPyAnbGlzdCcgOiAndHJlZScpXG5jb25zdCBib2R5UmVmID0gcmVmPEhUTUxFbGVtZW50IHwgbnVsbD4obnVsbClcbmNvbnN0IGNvbGxhcHNlZFNldCA9IHJlZjxTZXQ8c3RyaW5nPj4obmV3IFNldCgpKVxuY29uc3QgZHJhZ2dlZEtleSA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuY29uc3QgZHJhZ092ZXJLZXkgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcblxuLy8gU3dpdGNoIGF1dG9tYXRpY2FsbHkgdG8gdGhlIGV4YWN0IGZsYXQgQXVkaXQgbGlzdCB3aGVuIGEgZGlhZ25vc3RpYyBmaWx0ZXIgaXNcbi8vIGNsaWNrZWQgKHNvIHRoZSBkaXNwbGF5ZWQgY291bnQgbWF0Y2hlcyB0aGUgZmlsdGVyIGNoaXAgMS10by0xKSwgYW5kIGJhY2sgdG9cbi8vIEhpZXJhcmNoeSB3aGVuIHJldHVybmluZyB0byBcIkFsbFwiLlxud2F0Y2goXG4gICgpID0+IHByb3BzLmhhc0FjdGl2ZUZpbHRlcixcbiAgKGFjdGl2ZSkgPT4ge1xuICAgIHZpZXdNb2RlLnZhbHVlID0gYWN0aXZlID8gJ2xpc3QnIDogJ3RyZWUnXG4gIH1cbilcblxuLy8gQXV0by1leHBhbmQgYW5jZXN0b3JzIGFuZCBzY3JvbGwgdGhlIHNlbGVjdGVkIGNhdGVnb3J5IGludG8gdmlldyBpbiB0aGUgZXhwbG9yZXJcbndhdGNoKFxuICBbKCkgPT4gcHJvcHMuc2VsZWN0ZWRLZXksIHZpZXdNb2RlXSxcbiAgYXN5bmMgKFtrZXldKSA9PiB7XG4gICAgaWYgKCFrZXkpIHJldHVyblxuICAgIC8vIFVuY29sbGFwc2UgYW55IGNvbGxhcHNlZCByb3cgdGhhdCBpcyBhbiBhbmNlc3RvciBwcmVmaXggb2YgYGtleWBcbiAgICBpZiAoY29sbGFwc2VkU2V0LnZhbHVlLnNpemUgPiAwKSB7XG4gICAgICBjb25zdCBuZXh0ID0gbmV3IFNldChjb2xsYXBzZWRTZXQudmFsdWUpXG4gICAgICBsZXQgY2hhbmdlZCA9IGZhbHNlXG4gICAgICBmb3IgKGNvbnN0IHJvd0lkIG9mIGNvbGxhcHNlZFNldC52YWx1ZSkge1xuICAgICAgICBpZiAocm93SWQuaW5jbHVkZXMoYD4ke2tleX1gKSB8fCByb3dJZC5lbmRzV2l0aChgOiR7a2V5fWApKSBjb250aW51ZVxuICAgICAgICAvLyBDaGVjayBpZiBga2V5YCBpcyByZWFjaGFibGUgYmVsb3cgdGhpcyBjb2xsYXBzZWQgbm9kZVxuICAgICAgICBjb25zdCBsYXN0U2VwID0gTWF0aC5tYXgocm93SWQubGFzdEluZGV4T2YoJz4nKSwgcm93SWQubGFzdEluZGV4T2YoJzonKSlcbiAgICAgICAgY29uc3Qgbm9kZUtleSA9IGxhc3RTZXAgPj0gMCA/IHJvd0lkLnNsaWNlKGxhc3RTZXAgKyAxKSA6IHJvd0lkXG4gICAgICAgIGNvbnN0IHZpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICAgICAgICBjb25zdCBzdGFjayA9IFtub2RlS2V5XVxuICAgICAgICBsZXQgZm91bmQgPSBmYWxzZVxuICAgICAgICB3aGlsZSAoc3RhY2subGVuZ3RoICYmICFmb3VuZCkge1xuICAgICAgICAgIGNvbnN0IGN1ciA9IHN0YWNrLnBvcCgpIVxuICAgICAgICAgIGlmICh2aXNpdGVkLmhhcyhjdXIpKSBjb250aW51ZVxuICAgICAgICAgIHZpc2l0ZWQuYWRkKGN1cilcbiAgICAgICAgICBjb25zdCBuID0gcHJvcHMucmVwb3J0Lm5vZGVzQnlOYW1lW2N1cl1cbiAgICAgICAgICBpZiAoIW4pIGNvbnRpbnVlXG4gICAgICAgICAgZm9yIChjb25zdCBjaCBvZiBuLmNoaWxkcmVuTmFtZXMpIHtcbiAgICAgICAgICAgIGlmIChjaCA9PT0ga2V5KSB7XG4gICAgICAgICAgICAgIGZvdW5kID0gdHJ1ZVxuICAgICAgICAgICAgICBicmVha1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCF2aXNpdGVkLmhhcyhjaCkpIHN0YWNrLnB1c2goY2gpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChmb3VuZCkge1xuICAgICAgICAgIG5leHQuZGVsZXRlKHJvd0lkKVxuICAgICAgICAgIGNoYW5nZWQgPSB0cnVlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChjaGFuZ2VkKSB7XG4gICAgICAgIGNvbGxhcHNlZFNldC52YWx1ZSA9IG5leHRcbiAgICAgIH1cbiAgICB9XG4gICAgYXdhaXQgbmV4dFRpY2soKVxuICAgIGNvbnN0IGVsID0gYm9keVJlZi52YWx1ZT8ucXVlcnlTZWxlY3RvcignLnRyZWUtcm93LnNlbGVjdGVkJylcbiAgICBpZiAoZWwpIHtcbiAgICAgIGVsLnNjcm9sbEludG9WaWV3KHsgYmVoYXZpb3I6ICdzbW9vdGgnLCBibG9jazogJ25lYXJlc3QnIH0pXG4gICAgfVxuICB9XG4pXG5cbmNvbnN0IG1vZGVPcHRpb25zID0gY29tcHV0ZWQoKCkgPT4gW1xuICB7XG4gICAgdmFsdWU6ICd0cmVlJyxcbiAgICBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubW9kZVRyZWUnKSxcbiAgICBpY29uOiAnbWRpLWZpbGUtdHJlZSdcbiAgfSxcbiAge1xuICAgIHZhbHVlOiAnbGlzdCcsXG4gICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1vZGVMaXN0JyksXG4gICAgaWNvbjogJ21kaS1mb3JtYXQtbGlzdC1jaGVja3MnXG4gIH1cbl0pXG5cbmNvbnN0IG1hdGNoaW5nS2V5U2V0ID0gY29tcHV0ZWQoKCkgPT4gbmV3IFNldChwcm9wcy5maWx0ZXJlZEtleXMpKVxuXG4vKipcbiAqIFByZS1jb21wdXRlZCBPKFYgKyBFKSBtZW1vaXplZCBtYXAgb2Ygd2hldGhlciBga2V5YCBvciBhbnkgb2YgaXRzIGRlc2NlbmRhbnRzXG4gKiBtYXRjaGVzIHRoZSBhY3RpdmUgZmlsdGVyIChhdm9pZHMgZXhwb25lbnRpYWwgcmUtdHJhdmVyc2FsIGluIG11bHRpLXBhcmVudCBEQUdzKS5cbiAqL1xuY29uc3Qgc3VidHJlZU1hdGNoTWFwID0gY29tcHV0ZWQ8TWFwPHN0cmluZywgYm9vbGVhbj4+KCgpID0+IHtcbiAgY29uc3QgbWVtbyA9IG5ldyBNYXA8c3RyaW5nLCBib29sZWFuPigpXG4gIGNvbnN0IHZpc2l0aW5nID0gbmV3IFNldDxzdHJpbmc+KClcbiAgY29uc3Qgbm9kZXMgPSBwcm9wcy5yZXBvcnQubm9kZXNCeU5hbWVcbiAgY29uc3QgbWF0Y2hlcyA9IG1hdGNoaW5nS2V5U2V0LnZhbHVlXG5cbiAgZnVuY3Rpb24gZXZhbE5vZGUgKGtleTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY2FjaGVkID0gbWVtby5nZXQoa2V5KVxuICAgIGlmIChjYWNoZWQgIT09IHVuZGVmaW5lZCkgcmV0dXJuIGNhY2hlZFxuICAgIGlmIChtYXRjaGVzLmhhcyhrZXkpKSB7XG4gICAgICBtZW1vLnNldChrZXksIHRydWUpXG4gICAgICByZXR1cm4gdHJ1ZVxuICAgIH1cbiAgICBpZiAodmlzaXRpbmcuaGFzKGtleSkpIHJldHVybiBmYWxzZVxuICAgIHZpc2l0aW5nLmFkZChrZXkpXG4gICAgY29uc3Qgbm9kZSA9IG5vZGVzW2tleV1cbiAgICBsZXQgcmVzdWx0ID0gZmFsc2VcbiAgICBpZiAobm9kZSkge1xuICAgICAgZm9yIChjb25zdCBjaCBvZiBub2RlLmNoaWxkcmVuTmFtZXMpIHtcbiAgICAgICAgaWYgKGV2YWxOb2RlKGNoKSkge1xuICAgICAgICAgIHJlc3VsdCA9IHRydWVcbiAgICAgICAgICBicmVha1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHZpc2l0aW5nLmRlbGV0ZShrZXkpXG4gICAgbWVtby5zZXQoa2V5LCByZXN1bHQpXG4gICAgcmV0dXJuIHJlc3VsdFxuICB9XG5cbiAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMobm9kZXMpKSB7XG4gICAgZXZhbE5vZGUoa2V5KVxuICB9XG4gIHJldHVybiBtZW1vXG59KVxuXG5mdW5jdGlvbiBzdWJ0cmVlTWF0Y2hlcyAoa2V5OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgcmV0dXJuIHN1YnRyZWVNYXRjaE1hcC52YWx1ZS5nZXQoa2V5KSA9PT0gdHJ1ZVxufVxuXG5mdW5jdGlvbiBidWlsZEZsYXRSb3dzIChyb290S2V5czogc3RyaW5nW10sIHByZWZpeDogc3RyaW5nKTogRmxhdFRyZWVSb3dbXSB7XG4gIGNvbnN0IHJvd3M6IEZsYXRUcmVlUm93W10gPSBbXVxuXG4gIGZ1bmN0aW9uIHdhbGsgKGtleTogc3RyaW5nLCBkZXB0aDogbnVtYmVyLCBwYXRoS2V5OiBzdHJpbmcsIGFuY2VzdG9yczogU2V0PHN0cmluZz4pOiB2b2lkIHtcbiAgICBjb25zdCBub2RlID0gcHJvcHMucmVwb3J0Lm5vZGVzQnlOYW1lW2tleV1cbiAgICBpZiAoIW5vZGUpIHJldHVyblxuICAgIGlmICghc3VidHJlZU1hdGNoZXMoa2V5KSkgcmV0dXJuXG5cbiAgICBjb25zdCByb3dJZCA9IGAke3ByZWZpeH06JHtwYXRoS2V5fWBcbiAgICBjb25zdCBpc0N5Y2xlU3RvcCA9IGFuY2VzdG9ycy5oYXMoa2V5KVxuICAgIGNvbnN0IHZpc2libGVDaGlsZHJlbiA9IGlzQ3ljbGVTdG9wXG4gICAgICA/IFtdXG4gICAgICA6IG5vZGUuY2hpbGRyZW5OYW1lcy5maWx0ZXIoKGNoKSA9PiBzdWJ0cmVlTWF0Y2hlcyhjaCkpXG5cbiAgICByb3dzLnB1c2goe1xuICAgICAgcm93SWQsXG4gICAgICBub2RlLFxuICAgICAgZGVwdGgsXG4gICAgICBoYXNDaGlsZHJlbjogdmlzaWJsZUNoaWxkcmVuLmxlbmd0aCA+IDAsXG4gICAgICBpc0N5Y2xlU3RvcFxuICAgIH0pXG5cbiAgICBpZiAoaXNDeWNsZVN0b3AgfHwgY29sbGFwc2VkU2V0LnZhbHVlLmhhcyhyb3dJZCkpIHJldHVyblxuICAgIGNvbnN0IG5leHRBbmNlc3RvcnMgPSBuZXcgU2V0KGFuY2VzdG9ycylcbiAgICBuZXh0QW5jZXN0b3JzLmFkZChrZXkpXG4gICAgZm9yIChjb25zdCBjaCBvZiB2aXNpYmxlQ2hpbGRyZW4pIHtcbiAgICAgIHdhbGsoY2gsIGRlcHRoICsgMSwgYCR7cGF0aEtleX0+JHtjaH1gLCBuZXh0QW5jZXN0b3JzKVxuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3Qgcmsgb2Ygcm9vdEtleXMpIHtcbiAgICB3YWxrKHJrLCAwLCByaywgbmV3IFNldCgpKVxuICB9XG4gIHJldHVybiByb3dzXG59XG5cbmNvbnN0IHN0cmljdFJvb3RUcmVlUm93cyA9IGNvbXB1dGVkKCgpID0+XG4gIGJ1aWxkRmxhdFJvd3MocHJvcHMucmVwb3J0LnN0cmljdFJvb3RzLCAnc3RyaWN0JylcbilcblxuY29uc3QgcGFydGlhbFJvb3RUcmVlUm93cyA9IGNvbXB1dGVkKCgpID0+XG4gIGJ1aWxkRmxhdFJvd3MocHJvcHMucmVwb3J0LnBhcnRpYWxSb290cywgJ3BhcnRpYWwnKVxuKVxuXG5jb25zdCB1bnJlYWNoYWJsZVRyZWVSb3dzID0gY29tcHV0ZWQoKCkgPT5cbiAgYnVpbGRGbGF0Um93cyhwcm9wcy5yZXBvcnQudW5yZWFjaGFibGVOYW1lcywgJ3VucmVhY2hhYmxlJylcbilcblxuY29uc3QgdmlzaWJsZVN0cmljdFJvb3RzQ291bnQgPSBjb21wdXRlZChcbiAgKCkgPT4gc3RyaWN0Um9vdFRyZWVSb3dzLnZhbHVlLmZpbHRlcigocikgPT4gci5kZXB0aCA9PT0gMCkubGVuZ3RoXG4pXG5cbmNvbnN0IHZpc2libGVQYXJ0aWFsUm9vdHNDb3VudCA9IGNvbXB1dGVkKFxuICAoKSA9PiBwYXJ0aWFsUm9vdFRyZWVSb3dzLnZhbHVlLmZpbHRlcigocikgPT4gci5kZXB0aCA9PT0gMCkubGVuZ3RoXG4pXG5cbmZ1bmN0aW9uIHNldmVyaXR5UmFuayAoc2V2OiBTeW5jaHJvbmljSXNzdWVTZXZlcml0eSB8IG51bGwpOiBudW1iZXIge1xuICBpZiAoc2V2ID09PSAnZXJyb3InKSByZXR1cm4gM1xuICBpZiAoc2V2ID09PSAnd2FybmluZycpIHJldHVybiAyXG4gIGlmIChzZXYgPT09ICdpbmZvJykgcmV0dXJuIDFcbiAgcmV0dXJuIDBcbn1cblxuY29uc3Qgc29ydGVkTGlzdE5vZGVzID0gY29tcHV0ZWQ8R2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGVbXT4oKCkgPT5cbiAgcHJvcHMuZmlsdGVyZWRLZXlzXG4gICAgLm1hcCgoaykgPT4gcHJvcHMucmVwb3J0Lm5vZGVzQnlOYW1lW2tdKVxuICAgIC5maWx0ZXIoKG4pOiBuIGlzIEdlbmVyaWNTeW5jaHJvbmljQXVkaXROb2RlID0+IEJvb2xlYW4obikpXG4gICAgLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgIGNvbnN0IGRpZmYgPSBzZXZlcml0eVJhbmsoYi5tYXhTZXZlcml0eSkgLSBzZXZlcml0eVJhbmsoYS5tYXhTZXZlcml0eSlcbiAgICAgIGlmIChkaWZmICE9PSAwKSByZXR1cm4gZGlmZlxuICAgICAgaWYgKGIuaXNzdWVzLmxlbmd0aCAhPT0gYS5pc3N1ZXMubGVuZ3RoKSByZXR1cm4gYi5pc3N1ZXMubGVuZ3RoIC0gYS5pc3N1ZXMubGVuZ3RoXG4gICAgICBpZiAoYi5pbnN0YW5jZUNvdW50ICE9PSBhLmluc3RhbmNlQ291bnQpIHJldHVybiBiLmluc3RhbmNlQ291bnQgLSBhLmluc3RhbmNlQ291bnRcbiAgICAgIHJldHVybiBhLmtleS5sb2NhbGVDb21wYXJlKGIua2V5KVxuICAgIH0pXG4pXG5cbmZ1bmN0aW9uIHRvZ2dsZUNvbGxhcHNlIChyb3dJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IG5leHQgPSBuZXcgU2V0KGNvbGxhcHNlZFNldC52YWx1ZSlcbiAgaWYgKG5leHQuaGFzKHJvd0lkKSkgbmV4dC5kZWxldGUocm93SWQpXG4gIGVsc2UgbmV4dC5hZGQocm93SWQpXG4gIGNvbGxhcHNlZFNldC52YWx1ZSA9IG5leHRcbn1cblxuZnVuY3Rpb24gZXhwYW5kQWxsICgpOiB2b2lkIHtcbiAgY29sbGFwc2VkU2V0LnZhbHVlID0gbmV3IFNldCgpXG59XG5cbmZ1bmN0aW9uIGNvbGxhcHNlQWxsICgpOiB2b2lkIHtcbiAgY29uc3QgbmV4dCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgciBvZiBbXG4gICAgLi4uc3RyaWN0Um9vdFRyZWVSb3dzLnZhbHVlLFxuICAgIC4uLnBhcnRpYWxSb290VHJlZVJvd3MudmFsdWUsXG4gICAgLi4udW5yZWFjaGFibGVUcmVlUm93cy52YWx1ZVxuICBdKSB7XG4gICAgaWYgKHIuaGFzQ2hpbGRyZW4pIG5leHQuYWRkKHIucm93SWQpXG4gIH1cbiAgY29sbGFwc2VkU2V0LnZhbHVlID0gbmV4dFxufVxuXG5mdW5jdGlvbiBzZXZlcml0eURvdENsYXNzIChzZXY6IFN5bmNocm9uaWNJc3N1ZVNldmVyaXR5IHwgbnVsbCk6IHN0cmluZyB7XG4gIGlmIChzZXYgPT09ICdlcnJvcicpIHJldHVybiAnZG90LWVycm9yJ1xuICBpZiAoc2V2ID09PSAnd2FybmluZycpIHJldHVybiAnZG90LXdhcm5pbmcnXG4gIGlmIChzZXYgPT09ICdpbmZvJykgcmV0dXJuICdkb3QtaW5mbydcbiAgcmV0dXJuICdkb3QtY2xlYW4nXG59XG5cbmZ1bmN0aW9uIHNldmVyaXR5QmFkZ2VDb2xvciAoc2V2OiBTeW5jaHJvbmljSXNzdWVTZXZlcml0eSB8IG51bGwpOiBzdHJpbmcge1xuICBpZiAoc2V2ID09PSAnZXJyb3InKSByZXR1cm4gJ25lZ2F0aXZlJ1xuICBpZiAoc2V2ID09PSAnd2FybmluZycpIHJldHVybiAnd2FybmluZydcbiAgaWYgKHNldiA9PT0gJ2luZm8nKSByZXR1cm4gJ2luZm8nXG4gIHJldHVybiAnZ3JleS01J1xufVxuXG5mdW5jdGlvbiBzZXZlcml0eVRvb2x0aXAgKHNldjogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHkgfCBudWxsKTogc3RyaW5nIHtcbiAgaWYgKHNldiA9PT0gJ2Vycm9yJykgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBTZXZlcml0eUVycm9yJylcbiAgaWYgKHNldiA9PT0gJ3dhcm5pbmcnKSByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcFNldmVyaXR5V2FybmluZycpXG4gIGlmIChzZXYgPT09ICdpbmZvJykgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBTZXZlcml0eUluZm8nKVxuICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcFNldmVyaXR5Q2xlYW4nKVxufVxuXG5mdW5jdGlvbiBvbkRyYWdTdGFydCAoZXZlbnQ6IERyYWdFdmVudCwga2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgZHJhZ2dlZEtleS52YWx1ZSA9IGtleVxuICBpZiAoZXZlbnQuZGF0YVRyYW5zZmVyKSB7XG4gICAgZXZlbnQuZGF0YVRyYW5zZmVyLmVmZmVjdEFsbG93ZWQgPSAnbW92ZSdcbiAgICBldmVudC5kYXRhVHJhbnNmZXIuc2V0RGF0YSgndGV4dC9wbGFpbicsIGtleSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvbkRyYWdPdmVyICh0YXJnZXRLZXk6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoZHJhZ2dlZEtleS52YWx1ZSAmJiBkcmFnZ2VkS2V5LnZhbHVlICE9PSB0YXJnZXRLZXkpIHtcbiAgICBkcmFnT3ZlcktleS52YWx1ZSA9IHRhcmdldEtleVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRHJhZ0xlYXZlICh0YXJnZXRLZXk6IHN0cmluZyk6IHZvaWQge1xuICBpZiAoZHJhZ092ZXJLZXkudmFsdWUgPT09IHRhcmdldEtleSkge1xuICAgIGRyYWdPdmVyS2V5LnZhbHVlID0gbnVsbFxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRHJvcCAodGFyZ2V0S2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3Qgc291cmNlS2V5ID0gZHJhZ2dlZEtleS52YWx1ZVxuICBkcmFnZ2VkS2V5LnZhbHVlID0gbnVsbFxuICBkcmFnT3ZlcktleS52YWx1ZSA9IG51bGxcbiAgaWYgKHNvdXJjZUtleSAmJiBzb3VyY2VLZXkgIT09IHRhcmdldEtleSkge1xuICAgIGVtaXQoJ2Ryb3BDYXRlZ29yeScsIHsgc291cmNlS2V5LCB0YXJnZXRLZXkgfSlcbiAgfVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uc3luY2hyb25pYy1oaWVyYXJjaHktZXhwbG9yZXIge1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCAjZTJlOGYwO1xufVxuXG4uZXhwbG9yZXItc3ViaGVhZGVyIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIG1pbi1oZWlnaHQ6IDM2cHg7XG59XG5cbi5leHBsb3Jlci1ib2R5IHtcbiAgb3ZlcmZsb3cteTogYXV0bztcbiAgbWluLWhlaWdodDogMDtcbn1cblxuLnRyZWUtc2VjdGlvbiB7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cblxuLnNlY3Rpb24tZXJyb3Ige1xuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZmVjYWNhO1xuICBwYWRkaW5nOiA0cHg7XG59XG5cbi5zZWN0aW9uLXdhcm5pbmcge1xuICBiYWNrZ3JvdW5kOiAjZmZmYmViO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZmRlNjhhO1xuICBwYWRkaW5nOiA0cHg7XG59XG5cbi5zZWN0aW9uLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBwYWRkaW5nOiAycHggNnB4IDRweCA2cHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi50cmVlLXJvdyB7XG4gIG1pbi1oZWlnaHQ6IDI2cHg7XG4gIHBhZGRpbmc6IDJweCA4cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgZm9udC1zaXplOiAxMi41cHg7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4xcyBlYXNlO1xufVxuXG4udHJlZS1yb3c6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiAjZjFmNWY5O1xufVxuXG4udHJlZS1yb3cuc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kOiAjZTNmMmZkO1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4udHJlZS1yb3cuZHJvcC10YXJnZXQge1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1LCAxMTgsIDIxMCwgMC4xNik7XG4gIG91dGxpbmU6IDJweCBkYXNoZWQgIzE5NzZkMjtcbn1cblxuLnRyZWUtcm93LmlzLWRpbW1lZCB7XG4gIG9wYWNpdHk6IDAuNTI7XG59XG5cbi5saXN0LXJvdyB7XG4gIHBhZGRpbmc6IDVweCA4cHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjFmNWY5O1xufVxuXG4ubGlzdC1wYXJlbnRzLWxpbmUge1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgbGluZS1oZWlnaHQ6IDEuMjtcbn1cblxuLnRyZWUtY2FyZXQge1xuICBjb2xvcjogIzY0NzQ4YjtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi50cmVlLWNhcmV0LXNwYWNlciB7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgd2lkdGg6IDE4cHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ubm9kZS1sYWJlbCB7XG4gIHBhZGRpbmc6IDAgM3B4O1xuICBib3JkZXItcmFkaXVzOiAycHg7XG59XG5cbi5jb3VudC1waWxsIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICBiYWNrZ3JvdW5kOiAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBwYWRkaW5nOiAwIDZweDtcbiAgbWluLXdpZHRoOiAyMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucGFydGlhbC1yYXRpby1waWxsIHtcbiAgZm9udC1zaXplOiAxMHB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzkyNDAwZTtcbiAgYmFja2dyb3VuZDogI2ZkZTY4YTtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBwYWRkaW5nOiAwIDVweDtcbiAgbWFyZ2luLWxlZnQ6IDRweDtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5jdHgtcGlsbCB7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgY29sb3I6ICMxZDRlZDg7XG4gIGJhY2tncm91bmQ6ICNkYmVhZmU7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbiAgcGFkZGluZzogMCA0cHg7XG59XG5cbi5jeWNsZS1waWxsIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogODAwO1xuICBjb2xvcjogI2RjMjYyNjtcbiAgbWFyZ2luLWxlZnQ6IDRweDtcbn1cblxuLnNldmVyaXR5LWRvdCB7XG4gIHdpZHRoOiA4cHg7XG4gIGhlaWdodDogOHB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIG1hcmdpbi1yaWdodDogNnB4O1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLmRvdC1lcnJvciB7XG4gIGJhY2tncm91bmQ6ICNkYzI2MjY7XG59XG5cbi5kb3Qtd2FybmluZyB7XG4gIGJhY2tncm91bmQ6ICNkOTc3MDY7XG59XG5cbi5kb3QtaW5mbyB7XG4gIGJhY2tncm91bmQ6ICMwMjg0Yzc7XG59XG5cbi5kb3QtY2xlYW4ge1xuICBiYWNrZ3JvdW5kOiAjY2JkNWUxO1xufVxuXG4uZXhwbG9yZXItZm9vdGVyIHtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGZvbnQtc2l6ZTogMTFweDtcbn1cblxuLm1pbi13LTAge1xuICBtaW4td2lkdGg6IDA7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUmV1c2FibGUgaGllcmFyY2hpY2FsIGNhdGVnb3J5IHBpY2tlciBkaWFsb2cgYWxsb3dpbmcgdGhlIHVzZXIgdG8gYnJvd3NlXG4gICAgdGhlIG1lcmdlZCBHZW5lcmljIFN5bmNocm9uaWMgaGllcmFyY2h5ICh3aXRoIGluc3RhbnQgc2VhcmNoIGZpbHRlcmluZykgYW5kXG4gICAgc2VsZWN0IGEgdGFyZ2V0IGNhdGVnb3J5IHRvIG1lcmdlIGludG8uXG4gIC0tPlxuICA8cS1kaWFsb2dcbiAgICA6bW9kZWwtdmFsdWU9XCJtb2RlbFZhbHVlXCJcbiAgICBAdXBkYXRlOm1vZGVsLXZhbHVlPVwiZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCAkZXZlbnQpXCJcbiAgPlxuICAgIDxxLWNhcmQgY2xhc3M9XCJjYXRlZ29yeS1waWNrZXItY2FyZCBjb2x1bW4gbm8td3JhcFwiPlxuICAgICAgPHEtY2FyZC1zZWN0aW9uIGNsYXNzPVwicS1wYi14c1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1zdWJ0aXRsZTEgdGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1lcmdlRGlhbG9nVGl0bGUnKSB9fVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktN1wiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1lcmdlUGlja2VyU3VidGl0bGUnLCB7IHNvdXJjZTogc291cmNlRGlzcGxheU5hbWUgfSkgfX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1jYXJkLXNlY3Rpb24gY2xhc3M9XCJxLXB5LXhzXCI+XG4gICAgICAgIDxxLWlucHV0XG4gICAgICAgICAgdi1tb2RlbD1cInNlYXJjaFwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGNsZWFyYWJsZVxuICAgICAgICAgIGF1dG9mb2N1c1xuICAgICAgICAgIDpwbGFjZWhvbGRlcj1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnNlYXJjaFBsYWNlaG9sZGVyJylcIlxuICAgICAgICA+XG4gICAgICAgICAgPHRlbXBsYXRlICNwcmVwZW5kPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLW1hZ25pZnlcIiBzaXplPVwiMTZweFwiIC8+XG4gICAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgPC9xLWlucHV0PlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPHEtY2FyZC1zZWN0aW9uIGNsYXNzPVwicGlja2VyLXRyZWUtYm9keSBjb2wgcS1wdC14cyBxLXBiLXNtXCI+XG4gICAgICAgIDxkaXZcbiAgICAgICAgICB2LWlmPVwidmlzaWJsZVJvd3MubGVuZ3RoID09PSAwXCJcbiAgICAgICAgICBjbGFzcz1cInRleHQtY2VudGVyIHRleHQtZ3JleS02IHEtcGEtbWQgdGV4dC1jYXB0aW9uXCJcbiAgICAgICAgPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm5vTWF0Y2hpbmdDYXRlZ29yaWVzJykgfX1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPHRlbXBsYXRlIHYtZWxzZT5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWZvcj1cInJvdyBpbiB2aXNpYmxlUm93c1wiXG4gICAgICAgICAgICA6a2V5PVwicm93LnJvd0lkXCJcbiAgICAgICAgICAgIGNsYXNzPVwicGlja2VyLXJvdyByb3cgaXRlbXMtY2VudGVyIG5vLXdyYXBcIlxuICAgICAgICAgICAgOmNsYXNzPVwie1xuICAgICAgICAgICAgICBzZWxlY3RlZDogc2VsZWN0ZWRUYXJnZXRLZXkgPT09IHJvdy5ub2RlLmtleSxcbiAgICAgICAgICAgICAgZGlzYWJsZWQ6IHJvdy5ub2RlLmtleSA9PT0gZXhjbHVkZUtleVxuICAgICAgICAgICAgfVwiXG4gICAgICAgICAgICA6c3R5bGU9XCJ7IHBhZGRpbmdMZWZ0OiBgJHs4ICsgcm93LmRlcHRoICogMTZ9cHhgIH1cIlxuICAgICAgICAgICAgQGNsaWNrPVwib25TZWxlY3RSb3cocm93Lm5vZGUua2V5KVwiXG4gICAgICAgICAgICBAZGJsY2xpY2s9XCJvbkRvdWJsZUNsaWNrUm93KHJvdy5ub2RlLmtleSlcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgdi1pZj1cInJvdy5oYXNDaGlsZHJlblwiXG4gICAgICAgICAgICAgIDpuYW1lPVwiY29sbGFwc2VkU2V0Lmhhcyhyb3cucm93SWQpID8gJ21kaS1jaGV2cm9uLXJpZ2h0JyA6ICdtZGktY2hldnJvbi1kb3duJ1wiXG4gICAgICAgICAgICAgIHNpemU9XCIxNHB4XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJwaWNrZXItY2FyZXQgcS1tci14c1wiXG4gICAgICAgICAgICAgIEBjbGljay5zdG9wPVwidG9nZ2xlQ29sbGFwc2Uocm93LnJvd0lkKVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHNwYW4gdi1lbHNlIGNsYXNzPVwicGlja2VyLWNhcmV0LXNwYWNlclwiIC8+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtcy1ib3hcIiBzaXplPVwiMTRweFwiIGNsYXNzPVwicS1tci14cyB0ZXh0LWdyZXktOFwiIC8+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImVsbGlwc2lzIHBpY2tlci1sYWJlbFwiIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiByb3cubm9kZS5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIj5cbiAgICAgICAgICAgICAge3sgcm93Lm5vZGUuZGlzcGxheU5hbWUgfX1cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgIHYtaWY9XCJyb3cubm9kZS5pc0NvbnRleHR1YWxpemVkICYmIHJvdy5ub2RlLnBhcmVudHMubGVuZ3RoID09PSAxXCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTYgcS1tbC14cyBlbGxpcHNpc1wiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgICh7eyByb3cubm9kZS5wYXJlbnRzWzBdIS5uYW1lIH19KVxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGlja2VyLWNvdW50LXBpbGxcIj57eyByb3cubm9kZS5pbnN0YW5jZUNvdW50IH19PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgPC9xLWNhcmQtc2VjdGlvbj5cblxuICAgICAgPHEtc2VwYXJhdG9yIC8+XG5cbiAgICAgIDxxLWNhcmQtYWN0aW9ucyBhbGlnbj1cInJpZ2h0XCIgY2xhc3M9XCJxLXB4LW1kIHEtcHktc21cIj5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgZmxhdFxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBjb2xvcj1cImdyZXktOFwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuY2FuY2VsQWN0aW9uJylcIlxuICAgICAgICAgIEBjbGljaz1cImVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgZmFsc2UpXCJcbiAgICAgICAgLz5cbiAgICAgICAgPHEtYnRuXG4gICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIGljb249XCJtZGktbWVyZ2VcIlxuICAgICAgICAgIDpkaXNhYmxlPVwiIXNlbGVjdGVkVGFyZ2V0Tm9kZVwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubWVyZ2VBY3Rpb24nKVwiXG4gICAgICAgICAgQGNsaWNrPVwib25Db25maXJtXCJcbiAgICAgICAgLz5cbiAgICAgIDwvcS1jYXJkLWFjdGlvbnM+XG4gICAgPC9xLWNhcmQ+XG4gIDwvcS1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHJlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB0eXBlIHtcbiAgR2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGUsXG4gIFN5bmNocm9uaWNBdWRpdFJlcG9ydFxufSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9zeW5jaHJvbmljQXVkaXQnXG5cbmludGVyZmFjZSBQaWNrZXJUcmVlUm93IHtcbiAgcm93SWQ6IHN0cmluZ1xuICBub2RlOiBHZW5lcmljU3luY2hyb25pY0F1ZGl0Tm9kZVxuICBkZXB0aDogbnVtYmVyXG4gIGhhc0NoaWxkcmVuOiBib29sZWFuXG59XG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY0NhdGVnb3J5UGlja2VyRGlhbG9nJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBEaWFsb2cgb3BlbiBzdGF0ZS4gKi9cbiAgbW9kZWxWYWx1ZTogYm9vbGVhblxuICAvKiogQ29tcGxldGUgbGl2ZSBzeW5jaHJvbmljIGF1ZGl0IHJlcG9ydCBwcm92aWRpbmcgdGhlIG1lcmdlZCBoaWVyYXJjaHkuICovXG4gIHJlcG9ydDogU3luY2hyb25pY0F1ZGl0UmVwb3J0XG4gIC8qKiBTb3VyY2UgY2F0ZWdvcnkga2V5IHRoYXQgY2Fubm90IGJlIHNlbGVjdGVkIGFzIGl0cyBvd24gbWVyZ2UgdGFyZ2V0LiAqL1xuICBleGNsdWRlS2V5OiBzdHJpbmdcbiAgLyoqIERpc3BsYXkgbmFtZSBvZiB0aGUgc291cmNlIGNhdGVnb3J5IGJlaW5nIG1lcmdlZC4gKi9cbiAgc291cmNlRGlzcGxheU5hbWU6IHN0cmluZ1xufT4oKVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3VwZGF0ZTptb2RlbFZhbHVlJywgb3BlbjogYm9vbGVhbik6IHZvaWRcbiAgKGU6ICdjb25maXJtJywgdGFyZ2V0TmFtZTogc3RyaW5nKTogdm9pZFxufT4oKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcblxuY29uc3Qgc2VhcmNoID0gcmVmKCcnKVxuY29uc3Qgc2VsZWN0ZWRUYXJnZXRLZXkgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IGNvbGxhcHNlZFNldCA9IHJlZjxTZXQ8c3RyaW5nPj4obmV3IFNldCgpKVxuXG53YXRjaChcbiAgKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSxcbiAgKG9wZW4pID0+IHtcbiAgICBpZiAob3Blbikge1xuICAgICAgc2VhcmNoLnZhbHVlID0gJydcbiAgICAgIHNlbGVjdGVkVGFyZ2V0S2V5LnZhbHVlID0gbnVsbFxuICAgICAgY29sbGFwc2VkU2V0LnZhbHVlID0gbmV3IFNldCgpXG4gICAgfVxuICB9XG4pXG5cbmNvbnN0IG5vcm1hbGl6ZWRRdWVyeSA9IGNvbXB1dGVkKCgpID0+IChzZWFyY2gudmFsdWUgfHwgJycpLnRyaW0oKS50b0xvd2VyQ2FzZSgpKVxuXG5mdW5jdGlvbiBub2RlTWF0Y2hlcyAoa2V5OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgaWYgKCFub3JtYWxpemVkUXVlcnkudmFsdWUpIHJldHVybiB0cnVlXG4gIGNvbnN0IG5vZGUgPSBwcm9wcy5yZXBvcnQubm9kZXNCeU5hbWVba2V5XVxuICBpZiAoIW5vZGUpIHJldHVybiBmYWxzZVxuICByZXR1cm4gYCR7bm9kZS5kaXNwbGF5TmFtZX0gJHtub2RlLmtleX1gLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZFF1ZXJ5LnZhbHVlKVxufVxuXG5mdW5jdGlvbiBzdWJ0cmVlTWF0Y2hlcyAoa2V5OiBzdHJpbmcsIHZpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKSk6IGJvb2xlYW4ge1xuICBpZiAobm9kZU1hdGNoZXMoa2V5KSkgcmV0dXJuIHRydWVcbiAgaWYgKHZpc2l0ZWQuaGFzKGtleSkpIHJldHVybiBmYWxzZVxuICB2aXNpdGVkLmFkZChrZXkpXG4gIGNvbnN0IG5vZGUgPSBwcm9wcy5yZXBvcnQubm9kZXNCeU5hbWVba2V5XVxuICBpZiAoIW5vZGUpIHJldHVybiBmYWxzZVxuICByZXR1cm4gbm9kZS5jaGlsZHJlbk5hbWVzLnNvbWUoKGNoKSA9PiBzdWJ0cmVlTWF0Y2hlcyhjaCwgdmlzaXRlZCkpXG59XG5cbmZ1bmN0aW9uIGJ1aWxkUm93cyAocm9vdEtleXM6IHN0cmluZ1tdLCBwcmVmaXg6IHN0cmluZyk6IFBpY2tlclRyZWVSb3dbXSB7XG4gIGNvbnN0IHJvd3M6IFBpY2tlclRyZWVSb3dbXSA9IFtdXG5cbiAgZnVuY3Rpb24gd2FsayAoa2V5OiBzdHJpbmcsIGRlcHRoOiBudW1iZXIsIHBhdGhLZXk6IHN0cmluZywgYW5jZXN0b3JzOiBTZXQ8c3RyaW5nPik6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSBwcm9wcy5yZXBvcnQubm9kZXNCeU5hbWVba2V5XVxuICAgIGlmICghbm9kZSB8fCAhc3VidHJlZU1hdGNoZXMoa2V5KSkgcmV0dXJuXG5cbiAgICBjb25zdCByb3dJZCA9IGAke3ByZWZpeH06JHtwYXRoS2V5fWBcbiAgICBjb25zdCBpc0N5Y2xlU3RvcCA9IGFuY2VzdG9ycy5oYXMoa2V5KVxuICAgIGNvbnN0IHZpc2libGVDaGlsZHJlbiA9IGlzQ3ljbGVTdG9wXG4gICAgICA/IFtdXG4gICAgICA6IG5vZGUuY2hpbGRyZW5OYW1lcy5maWx0ZXIoKGNoKSA9PiBzdWJ0cmVlTWF0Y2hlcyhjaCkpXG5cbiAgICByb3dzLnB1c2goe1xuICAgICAgcm93SWQsXG4gICAgICBub2RlLFxuICAgICAgZGVwdGgsXG4gICAgICBoYXNDaGlsZHJlbjogdmlzaWJsZUNoaWxkcmVuLmxlbmd0aCA+IDBcbiAgICB9KVxuXG4gICAgaWYgKGlzQ3ljbGVTdG9wIHx8ICghbm9ybWFsaXplZFF1ZXJ5LnZhbHVlICYmIGNvbGxhcHNlZFNldC52YWx1ZS5oYXMocm93SWQpKSkgcmV0dXJuXG4gICAgY29uc3QgbmV4dEFuY2VzdG9ycyA9IG5ldyBTZXQoYW5jZXN0b3JzKVxuICAgIG5leHRBbmNlc3RvcnMuYWRkKGtleSlcbiAgICBmb3IgKGNvbnN0IGNoIG9mIHZpc2libGVDaGlsZHJlbikge1xuICAgICAgd2FsayhjaCwgZGVwdGggKyAxLCBgJHtwYXRoS2V5fT4ke2NofWAsIG5leHRBbmNlc3RvcnMpXG4gICAgfVxuICB9XG5cbiAgZm9yIChjb25zdCByayBvZiByb290S2V5cykge1xuICAgIHdhbGsocmssIDAsIHJrLCBuZXcgU2V0KCkpXG4gIH1cbiAgcmV0dXJuIHJvd3Ncbn1cblxuY29uc3QgdmlzaWJsZVJvd3MgPSBjb21wdXRlZDxQaWNrZXJUcmVlUm93W10+KCgpID0+IFtcbiAgLi4uYnVpbGRSb3dzKHByb3BzLnJlcG9ydC51bnJlYWNoYWJsZU5hbWVzLCAndScpLFxuICAuLi5idWlsZFJvd3MocHJvcHMucmVwb3J0LnBhcnRpYWxSb290cywgJ3AnKSxcbiAgLi4uYnVpbGRSb3dzKHByb3BzLnJlcG9ydC5zdHJpY3RSb290cywgJ3MnKVxuXSlcblxuY29uc3Qgc2VsZWN0ZWRUYXJnZXROb2RlID0gY29tcHV0ZWQoKCkgPT5cbiAgc2VsZWN0ZWRUYXJnZXRLZXkudmFsdWUgPyBwcm9wcy5yZXBvcnQubm9kZXNCeU5hbWVbc2VsZWN0ZWRUYXJnZXRLZXkudmFsdWVdID8/IG51bGwgOiBudWxsXG4pXG5cbmZ1bmN0aW9uIHRvZ2dsZUNvbGxhcHNlIChyb3dJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IG5leHQgPSBuZXcgU2V0KGNvbGxhcHNlZFNldC52YWx1ZSlcbiAgaWYgKG5leHQuaGFzKHJvd0lkKSkgbmV4dC5kZWxldGUocm93SWQpXG4gIGVsc2UgbmV4dC5hZGQocm93SWQpXG4gIGNvbGxhcHNlZFNldC52YWx1ZSA9IG5leHRcbn1cblxuZnVuY3Rpb24gb25Db25maXJtICgpOiB2b2lkIHtcbiAgY29uc3QgdGFyZ2V0ID0gc2VsZWN0ZWRUYXJnZXROb2RlLnZhbHVlXG4gIGlmICghdGFyZ2V0IHx8IHRhcmdldC5rZXkgPT09IHByb3BzLmV4Y2x1ZGVLZXkpIHJldHVyblxuICBlbWl0KCdjb25maXJtJywgdGFyZ2V0LmRpc3BsYXlOYW1lKVxuICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGZhbHNlKVxufVxuXG5mdW5jdGlvbiBvblNlbGVjdFJvdyAoa2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKGtleSA9PT0gcHJvcHMuZXhjbHVkZUtleSkgcmV0dXJuXG4gIHNlbGVjdGVkVGFyZ2V0S2V5LnZhbHVlID0ga2V5XG59XG5cbmZ1bmN0aW9uIG9uRG91YmxlQ2xpY2tSb3cgKGtleTogc3RyaW5nKTogdm9pZCB7XG4gIGlmIChrZXkgPT09IHByb3BzLmV4Y2x1ZGVLZXkpIHJldHVyblxuICBzZWxlY3RlZFRhcmdldEtleS52YWx1ZSA9IGtleVxuICBvbkNvbmZpcm0oKVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uY2F0ZWdvcnktcGlja2VyLWNhcmQge1xuICB3aWR0aDogNDYwcHg7XG4gIG1heC13aWR0aDogOTJ2dztcbiAgbWF4LWhlaWdodDogNzZ2aDtcbn1cblxuLnBpY2tlci10cmVlLWJvZHkge1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBtaW4taGVpZ2h0OiAyMjBweDtcbiAgbWF4LWhlaWdodDogNDZ2aDtcbn1cblxuLnBpY2tlci1yb3cge1xuICBtaW4taGVpZ2h0OiAyOHB4O1xuICBwYWRkaW5nOiAycHggOHB4O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gIGZvbnQtc2l6ZTogMTIuNXB4O1xufVxuXG4ucGlja2VyLXJvdzpob3Zlcjpub3QoLmRpc2FibGVkKSB7XG4gIGJhY2tncm91bmQ6ICNmMWY1Zjk7XG59XG5cbi5waWNrZXItcm93LnNlbGVjdGVkIHtcbiAgYmFja2dyb3VuZDogI2UzZjJmZDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLnBpY2tlci1yb3cuZGlzYWJsZWQge1xuICBvcGFjaXR5OiAwLjQyO1xuICBjdXJzb3I6IG5vdC1hbGxvd2VkO1xufVxuXG4ucGlja2VyLWNhcmV0IHtcbiAgY29sb3I6ICM2NDc0OGI7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucGlja2VyLWNhcmV0LXNwYWNlciB7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgd2lkdGg6IDE4cHg7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4ucGlja2VyLWxhYmVsIHtcbiAgcGFkZGluZzogMCAzcHg7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbn1cblxuLnBpY2tlci1jb3VudC1waWxsIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiAjNDc1NTY5O1xuICBiYWNrZ3JvdW5kOiAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBwYWRkaW5nOiAwIDZweDtcbiAgbWluLXdpZHRoOiAyMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIFJldXNhYmxlIGludGVyYWN0aXZlIFNWRyBuZWlnaGJvcmhvb2QgZ3JhcGggY2VudGVyZWQgb24gYSBHZW5lcmljIFN5bmNocm9uaWNcbiAgICBDYXRlZ29yeSwgb3JpZW50ZWQgTGVhdmVzIChsZWZ0KSAtPiBSb290cyAocmlnaHQpIHRvIG1hdGNoIM68UE1UJ3MgaG9yaXpvbnRhbFxuICAgIHN5bmNocm9uaWMgZ3JhbW1hcjpcbiAgICBDaGlsZHJlbiBvbiB0aGUgbGVmdCB3aXRoIGFnZ3JlZ2F0aW9uICjil4opIC8gc3BlY2lhbGl6YXRpb24gKOKWsykgbWFya2VycyxcbiAgICBTZWxlY3RlZCBDYXRlZ29yeSBpbiB0aGUgY2VudGVyLCBhbmQgUGFyZW50cyAvIFtSb290XSBvbiB0aGUgcmlnaHQuXG4gICAgQ2xpY2tpbmcgYW55IGNoaWxkIG9yIHBhcmVudCBub2RlIG5hdmlnYXRlcyBkaXJlY3RseSB0byB0aGF0IGNhdGVnb3J5LlxuICAtLT5cbiAgPGRpdiBjbGFzcz1cImNvbnRleHQtbWluaS1ncmFwaC13cmFwcGVyXCI+XG4gICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHEtbWIteHNcIj5cbiAgICAgIDxzcGFuIGNsYXNzPVwibWluaS1ncmFwaC1jYXB0aW9uXCI+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmNvbnRleHRHcmFwaFRpdGxlJykgfX1cbiAgICAgIDwvc3Bhbj5cbiAgICAgIDxzcGFuIGNsYXNzPVwibWluaS1ncmFwaC1sZWdlbmQgcm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci14c1wiPlxuICAgICAgICA8dGVtcGxhdGUgdi1pZj1cImFjdGl2ZU5vdGF0aW9uID09PSAndW1sJ1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGVnZW5kLWl0ZW0gcm93IGl0ZW1zLWNlbnRlciBuby13cmFwXCI+XG4gICAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjBcIiBoZWlnaHQ9XCIxMFwiIHZpZXdCb3g9XCIwIDAgMjAgMTBcIiBjbGFzcz1cInEtbXIteHNcIj5cbiAgICAgICAgICAgICAgPGxpbmUgeDE9XCIwXCIgeTE9XCI1XCIgeDI9XCI4XCIgeTI9XCI1XCIgc3Ryb2tlPVwiIzQ3NTU2OVwiIHN0cm9rZS13aWR0aD1cIjEuM1wiIC8+XG4gICAgICAgICAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjE5LDUgMTMuNSwxLjIgOCw1IDEzLjUsOC44XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjNDc1NTY5XCIgc3Ryb2tlLXdpZHRoPVwiMS4yXCIgLz5cbiAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubGVnZW5kQWdncmVnYXRpb24nKSB9fVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlZ2VuZC1pdGVtIHJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcFwiPlxuICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjE4XCIgaGVpZ2h0PVwiMTBcIiB2aWV3Qm94PVwiMCAwIDE4IDEwXCIgY2xhc3M9XCJxLW1yLXhzXCI+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMFwiIHkxPVwiNVwiIHgyPVwiOFwiIHkyPVwiNVwiIHN0cm9rZT1cIiM0NzU1NjlcIiBzdHJva2Utd2lkdGg9XCIxLjNcIiAvPlxuICAgICAgICAgICAgICA8cG9seWdvbiBwb2ludHM9XCIxNyw1IDgsMS4yIDgsOC44XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjNDc1NTY5XCIgc3Ryb2tlLXdpZHRoPVwiMS4yXCIgLz5cbiAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubGVnZW5kU3BlY2lhbGl6YXRpb24nKSB9fVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgICAgPHRlbXBsYXRlIHYtZWxzZT5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlZ2VuZC1pdGVtIHJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcFwiPlxuICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjIwXCIgaGVpZ2h0PVwiMTBcIiB2aWV3Qm94PVwiMCAwIDIwIDEwXCIgY2xhc3M9XCJxLW1yLXhzXCI+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiN1wiIHkxPVwiNVwiIHgyPVwiMTlcIiB5Mj1cIjVcIiBzdHJva2U9XCIjNDc1NTY5XCIgc3Ryb2tlLXdpZHRoPVwiMS4zXCIgLz5cbiAgICAgICAgICAgICAgPGxpbmUgeDE9XCIxM1wiIHkxPVwiMS41XCIgeDI9XCIxM1wiIHkyPVwiOC41XCIgc3Ryb2tlPVwiIzQ3NTU2OVwiIHN0cm9rZS13aWR0aD1cIjEuM1wiIC8+XG4gICAgICAgICAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjEsNSA4LDEuOCA4LDguMlwiIGZpbGw9XCIjNDc1NTY5XCIgLz5cbiAgICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubGVnZW5kQWdncmVnYXRpb24nKSB9fVxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImxlZ2VuZC1pdGVtIHJvdyBpdGVtcy1jZW50ZXIgbm8td3JhcFwiPlxuICAgICAgICAgICAgPHN2ZyB3aWR0aD1cIjE4XCIgaGVpZ2h0PVwiMTBcIiB2aWV3Qm94PVwiMCAwIDE4IDEwXCIgY2xhc3M9XCJxLW1yLXhzXCI+XG4gICAgICAgICAgICAgIDxsaW5lIHgxPVwiMVwiIHkxPVwiNVwiIHgyPVwiMTFcIiB5Mj1cIjVcIiBzdHJva2U9XCIjNDc1NTY5XCIgc3Ryb2tlLXdpZHRoPVwiMS4zXCIgLz5cbiAgICAgICAgICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMTcsNSAxMCwxLjggMTAsOC4yXCIgZmlsbD1cIiM0NzU1NjlcIiAvPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5sZWdlbmRTcGVjaWFsaXphdGlvbicpIH19XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgPC9zcGFuPlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImNvbnRleHQtbWluaS1ncmFwaC1zY3JvbGxcIj5cbiAgICAgIDxzdmdcbiAgICAgICAgY2xhc3M9XCJjb250ZXh0LW1pbmktZ3JhcGgtc3ZnXCJcbiAgICAgICAgOndpZHRoPVwic3ZnV2lkdGhcIlxuICAgICAgICA6aGVpZ2h0PVwic3ZnSGVpZ2h0XCJcbiAgICAgICAgOnZpZXdCb3g9XCJgMCAwICR7c3ZnV2lkdGh9ICR7c3ZnSGVpZ2h0fWBcIlxuICAgICAgICByb2xlPVwiaW1nXCJcbiAgICAgICAgOmFyaWEtbGFiZWw9XCJub2RlLmRpc3BsYXlOYW1lXCJcbiAgICAgID5cbiAgICAgICAgPCEtLSBMZWZ0IFJlbGF0aW9uczogQ2hpbGRyZW4gLyBbTGVhZl0gKGxlZnQpIC0+IENlbnRlciAoVU1MIG9yIEhpc3RvcmljKSAtLT5cbiAgICAgICAgPGc+XG4gICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgIHYtZm9yPVwiKHNlZywgaWR4KSBpbiBsZWZ0UmVsYXRpb25zLnBhdGhzXCJcbiAgICAgICAgICAgIDprZXk9XCJgbHBhdGgtJHtpZHh9YFwiXG4gICAgICAgICAgICA6ZD1cInNlZy5kXCJcbiAgICAgICAgICAgIGNsYXNzPVwiZ3JhcGgtZWRnZVwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJzZWcuY2xzXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxwb2x5Z29uXG4gICAgICAgICAgICB2LWZvcj1cIihtaywgaWR4KSBpbiBsZWZ0UmVsYXRpb25zLm1hcmtlcnNcIlxuICAgICAgICAgICAgOmtleT1cImBsbWstJHtpZHh9YFwiXG4gICAgICAgICAgICA6cG9pbnRzPVwibWsucG9pbnRzXCJcbiAgICAgICAgICAgIDpjbGFzcz1cIltcbiAgICAgICAgICAgICAgbWsua2luZCA9PT0gJ3NvbGlkLXRyaWFuZ2xlJyA/ICdyZWxhdGlvbi1zaGFwZS1zb2xpZCcgOiAncmVsYXRpb24tc2hhcGUnLFxuICAgICAgICAgICAgICBtay5jbHNcbiAgICAgICAgICAgIF1cIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPHRleHRcbiAgICAgICAgICAgIHYtZm9yPVwibGJsIGluIGxlZnRSZWxhdGlvbnMuY291bnRzXCJcbiAgICAgICAgICAgIDprZXk9XCJgbGNudC0ke2xibC5pZH1gXCJcbiAgICAgICAgICAgIDp4PVwibGJsLnhcIlxuICAgICAgICAgICAgOnk9XCJsYmwueVwiXG4gICAgICAgICAgICBjbGFzcz1cImVkZ2UtY291bnQtbGFiZWxcIlxuICAgICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7IGxibC50ZXh0IH19XG4gICAgICAgICAgPC90ZXh0PlxuICAgICAgICA8L2c+XG5cbiAgICAgICAgPCEtLSBSaWdodCBSZWxhdGlvbnM6IENlbnRlciAtPiBQYXJlbnRzIC8gW1Jvb3RdIChyaWdodCkgLS0+XG4gICAgICAgIDxnPlxuICAgICAgICAgIDxwYXRoXG4gICAgICAgICAgICB2LWZvcj1cIihzZWcsIGlkeCkgaW4gcmlnaHRSZWxhdGlvbnMucGF0aHNcIlxuICAgICAgICAgICAgOmtleT1cImBycGF0aC0ke2lkeH1gXCJcbiAgICAgICAgICAgIDpkPVwic2VnLmRcIlxuICAgICAgICAgICAgY2xhc3M9XCJncmFwaC1lZGdlXCJcbiAgICAgICAgICAgIDpjbGFzcz1cInNlZy5jbHNcIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPHRleHRcbiAgICAgICAgICAgIHYtZm9yPVwibGJsIGluIHJpZ2h0UmVsYXRpb25zLmNvdW50c1wiXG4gICAgICAgICAgICA6a2V5PVwiYHJjbnQtJHtsYmwuaWR9YFwiXG4gICAgICAgICAgICA6eD1cImxibC54XCJcbiAgICAgICAgICAgIDp5PVwibGJsLnlcIlxuICAgICAgICAgICAgY2xhc3M9XCJlZGdlLWNvdW50LWxhYmVsXCJcbiAgICAgICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7eyBsYmwudGV4dCB9fVxuICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgPC9nPlxuXG4gICAgICAgIDwhLS0gQ3ljbGUgQmFjay1FZGdlIChpZiBjYXRlZ29yeSBwYXJ0aWNpcGF0ZXMgaW4gYSBjeWNsZSkgLS0+XG4gICAgICAgIDxnIHYtaWY9XCJoYXNDeWNsZVwiPlxuICAgICAgICAgIDxwYXRoXG4gICAgICAgICAgICA6ZD1cImBNICR7Y2VudGVyWCArIG5vZGVXIC8gMn0gJHtjZW50ZXJZfSBDICR7Y2VudGVyWCArIG5vZGVXIC8gMn0gJHtNYXRoLm1heCg0LCBjZW50ZXJZIC0gMzQpfSwgJHtjZW50ZXJYIC0gNDZ9ICR7TWF0aC5tYXgoNCwgY2VudGVyWSAtIDM0KX0sICR7Y2VudGVyWH0gJHtjZW50ZXJZICsgNn1gXCJcbiAgICAgICAgICAgIGNsYXNzPVwiZ3JhcGgtZWRnZSBlZGdlLWN5Y2xlXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDx0ZXh0XG4gICAgICAgICAgICA6eD1cImNlbnRlclggLSAyMFwiXG4gICAgICAgICAgICA6eT1cIk1hdGgubWF4KDEyLCBjZW50ZXJZIC0gMTQpXCJcbiAgICAgICAgICAgIGNsYXNzPVwiY3ljbGUtbGFiZWxcIlxuICAgICAgICAgICAgdGV4dC1hbmNob3I9XCJlbmRcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIOKGuiBjeWNsZVxuICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgPC9nPlxuXG4gICAgICAgIDwhLS0gTGVmdCBDb2x1bW4gTm9kZXM6IENoaWxkcmVuICsgb3B0aW9uYWwgZW1wdHkgW0xlYWZdIHBsYWNlaG9sZGVyIC0tPlxuICAgICAgICA8Z1xuICAgICAgICAgIHYtZm9yPVwiY2ggaW4gbGVmdENoaWxkTm9kZXNcIlxuICAgICAgICAgIDprZXk9XCJgbm9kZS1jaC0ke2NoLmlkfWBcIlxuICAgICAgICAgIDpjbGFzcz1cImNoLmlzTGVhZlBsYWNlaG9sZGVyID8gJ2dyYXBoLW5vZGUtc3RhdGljJyA6ICdncmFwaC1ub2RlLWNsaWNrYWJsZSdcIlxuICAgICAgICAgIEBjbGljaz1cIiFjaC5pc0xlYWZQbGFjZWhvbGRlciAmJiBlbWl0KCdzZWxlY3RDYXRlZ29yeScsIGNoLmtleSlcIlxuICAgICAgICA+XG4gICAgICAgICAgPHJlY3RcbiAgICAgICAgICAgIDp4PVwiY2gueFwiXG4gICAgICAgICAgICA6eT1cImNoLnlcIlxuICAgICAgICAgICAgOndpZHRoPVwibm9kZVdcIlxuICAgICAgICAgICAgOmhlaWdodD1cIm5vZGVIXCJcbiAgICAgICAgICAgIHJ4PVwiNFwiXG4gICAgICAgICAgICBjbGFzcz1cIm5vZGUtcmVjdFwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJjaC5pc0xlYWZQbGFjZWhvbGRlciA/ICdyZWN0LWxlYWYtcGxhY2Vob2xkZXInIDogJ3JlY3QtY2hpbGQnXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDx0ZXh0XG4gICAgICAgICAgICB2LWlmPVwiIWNoLmlzTGVhZlBsYWNlaG9sZGVyXCJcbiAgICAgICAgICAgIDp4PVwiY2gueCArIG5vZGVXIC8gMlwiXG4gICAgICAgICAgICA6eT1cImNoLnkgKyBub2RlSCAvIDIgKyA0XCJcbiAgICAgICAgICAgIGNsYXNzPVwibm9kZS10ZXh0XCJcbiAgICAgICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7eyB0cnVuY2F0ZShjaC5sYWJlbCwgMjApIH19XG4gICAgICAgICAgPC90ZXh0PlxuICAgICAgICAgIDx0aXRsZT5cbiAgICAgICAgICAgIHt7IGNoLmlzTGVhZlBsYWNlaG9sZGVyXG4gICAgICAgICAgICAgID8gYCR7dCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubGVhZk5vZGVMYWJlbCcpfSAoJHtjaC5jb3VudH3DlylgXG4gICAgICAgICAgICAgIDogYCR7Y2gubGFiZWx9ICgke2NoLmNvdW50fcOXKWAgfX1cbiAgICAgICAgICA8L3RpdGxlPlxuICAgICAgICA8L2c+XG5cbiAgICAgICAgPHRleHRcbiAgICAgICAgICB2LWlmPVwiaGlkZGVuQ2hpbGRyZW5Db3VudCA+IDBcIlxuICAgICAgICAgIDp4PVwibGVmdFggKyBub2RlVyAvIDJcIlxuICAgICAgICAgIDp5PVwic3ZnSGVpZ2h0IC0gNlwiXG4gICAgICAgICAgY2xhc3M9XCJvdmVyZmxvdy1sYWJlbFwiXG4gICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICA+XG4gICAgICAgICAgK3t7IGhpZGRlbkNoaWxkcmVuQ291bnQgfX0ge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubW9yZUxhYmVsJykgfX1cbiAgICAgICAgPC90ZXh0PlxuXG4gICAgICAgIDwhLS0gQ2VudGVyIE5vZGU6IFNlbGVjdGVkIENhdGVnb3J5IC0tPlxuICAgICAgICA8ZyBjbGFzcz1cImdyYXBoLW5vZGUtY2VudGVyXCI+XG4gICAgICAgICAgPHJlY3RcbiAgICAgICAgICAgIDp4PVwiY2VudGVyWFwiXG4gICAgICAgICAgICA6eT1cImNlbnRlcllcIlxuICAgICAgICAgICAgOndpZHRoPVwibm9kZVdcIlxuICAgICAgICAgICAgOmhlaWdodD1cIm5vZGVIXCJcbiAgICAgICAgICAgIHJ4PVwiNVwiXG4gICAgICAgICAgICBjbGFzcz1cIm5vZGUtcmVjdCByZWN0LWNlbnRlclwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJjZW50ZXJTZXZlcml0eUNsYXNzXCJcbiAgICAgICAgICAgIDpzdHlsZT1cIm5vZGUuY29sb3IgPyB7IGZpbGw6IG5vZGUuY29sb3IgfSA6IHVuZGVmaW5lZFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8dGV4dFxuICAgICAgICAgICAgOng9XCJjZW50ZXJYICsgbm9kZVcgLyAyXCJcbiAgICAgICAgICAgIDp5PVwiY2VudGVyWSArIG5vZGVIIC8gMiArIDRcIlxuICAgICAgICAgICAgY2xhc3M9XCJub2RlLXRleHQgbm9kZS10ZXh0LWNlbnRlclwiXG4gICAgICAgICAgICB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgdHJ1bmNhdGUobm9kZS5kaXNwbGF5TmFtZSwgMjApIH19XG4gICAgICAgICAgPC90ZXh0PlxuICAgICAgICAgIDx0aXRsZT57eyBub2RlLmRpc3BsYXlOYW1lIH19PC90aXRsZT5cbiAgICAgICAgPC9nPlxuXG4gICAgICAgIDwhLS0gUmlnaHQgQ29sdW1uIE5vZGVzOiBQYXJlbnRzICsgb3B0aW9uYWwgW1Jvb3RdIGluZGljYXRvciAocm9vdHMgb24gdGhlIHJpZ2h0KSAtLT5cbiAgICAgICAgPGdcbiAgICAgICAgICB2LWZvcj1cInAgaW4gcmlnaHRQYXJlbnROb2Rlc1wiXG4gICAgICAgICAgOmtleT1cImBub2RlLXAtJHtwLmlkfWBcIlxuICAgICAgICAgIDpjbGFzcz1cInAuaXNSb290UGxhY2Vob2xkZXIgPyAnZ3JhcGgtbm9kZS1zdGF0aWMnIDogJ2dyYXBoLW5vZGUtY2xpY2thYmxlJ1wiXG4gICAgICAgICAgQGNsaWNrPVwiIXAuaXNSb290UGxhY2Vob2xkZXIgJiYgZW1pdCgnc2VsZWN0Q2F0ZWdvcnknLCBwLmtleSlcIlxuICAgICAgICA+XG4gICAgICAgICAgPHJlY3RcbiAgICAgICAgICAgIDp4PVwicC54XCJcbiAgICAgICAgICAgIDp5PVwicC55XCJcbiAgICAgICAgICAgIDp3aWR0aD1cIm5vZGVXXCJcbiAgICAgICAgICAgIDpoZWlnaHQ9XCJub2RlSFwiXG4gICAgICAgICAgICByeD1cIjRcIlxuICAgICAgICAgICAgY2xhc3M9XCJub2RlLXJlY3RcIlxuICAgICAgICAgICAgOmNsYXNzPVwicC5pc1Jvb3RQbGFjZWhvbGRlciA/ICdyZWN0LXJvb3QtcGxhY2Vob2xkZXInIDogJ3JlY3QtbmVpZ2hib3InXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDx0ZXh0XG4gICAgICAgICAgICA6eD1cInAueCArIG5vZGVXIC8gMlwiXG4gICAgICAgICAgICA6eT1cInAueSArIG5vZGVIIC8gMiArIDRcIlxuICAgICAgICAgICAgY2xhc3M9XCJub2RlLXRleHRcIlxuICAgICAgICAgICAgOmNsYXNzPVwieyAndGV4dC1yb290LXBsYWNlaG9sZGVyJzogcC5pc1Jvb3RQbGFjZWhvbGRlciB9XCJcbiAgICAgICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7eyB0cnVuY2F0ZShwLmxhYmVsLCAyMCkgfX1cbiAgICAgICAgICA8L3RleHQ+XG4gICAgICAgICAgPHRpdGxlPnt7IHAubGFiZWwgfX0gKHt7IHAuY291bnQgfX3Dlyk8L3RpdGxlPlxuICAgICAgICA8L2c+XG5cbiAgICAgICAgPHRleHRcbiAgICAgICAgICB2LWlmPVwiaGlkZGVuUGFyZW50c0NvdW50ID4gMFwiXG4gICAgICAgICAgOng9XCJyaWdodFggKyBub2RlVyAvIDJcIlxuICAgICAgICAgIDp5PVwic3ZnSGVpZ2h0IC0gNlwiXG4gICAgICAgICAgY2xhc3M9XCJvdmVyZmxvdy1sYWJlbFwiXG4gICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICA+XG4gICAgICAgICAgK3t7IGhpZGRlblBhcmVudHNDb3VudCB9fSB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5tb3JlTGFiZWwnKSB9fVxuICAgICAgICA8L3RleHQ+XG4gICAgICA8L3N2Zz5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB0eXBlIHsgR2VuZXJpY1N5bmNocm9uaWNBdWRpdE5vZGUgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9zeW5jaHJvbmljQXVkaXQnXG5pbXBvcnQgeyBidWlsZE1hcmtlckdlb21ldHJ5IH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC9lZGdlR2VvbWV0cnknXG5pbXBvcnQgdHlwZSB7IE1hcmtlcktpbmQsIFN5bmNocm9uaWNOb3RhdGlvbiB9IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5cbmludGVyZmFjZSBQYXJlbnRHcmFwaE5vZGUge1xuICBpZDogc3RyaW5nXG4gIGtleTogc3RyaW5nXG4gIGxhYmVsOiBzdHJpbmdcbiAgY291bnQ6IG51bWJlclxuICBpc1Jvb3RQbGFjZWhvbGRlcjogYm9vbGVhblxuICB4OiBudW1iZXJcbiAgeTogbnVtYmVyXG59XG5cbmludGVyZmFjZSBDaGlsZEdyYXBoTm9kZSB7XG4gIGlkOiBzdHJpbmdcbiAga2V5OiBzdHJpbmdcbiAgbGFiZWw6IHN0cmluZ1xuICBjb3VudDogbnVtYmVyXG4gIGlzTGVhZlBsYWNlaG9sZGVyOiBib29sZWFuXG4gIGFic3RyYWN0aW9uVHlwZTogJycgfCAnYWdncmVnYXRpb24nIHwgJ3NwZWNpYWxpemF0aW9uJ1xuICB4OiBudW1iZXJcbiAgeTogbnVtYmVyXG59XG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY0NvbnRleHRNaW5pR3JhcGgnXG59KVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczx7XG4gIC8qKiBDdXJyZW50bHkgaW5zcGVjdGVkIGdlbmVyaWMgc3luY2hyb25pYyBjYXRlZ29yeSBub2RlLiAqL1xuICBub2RlOiBHZW5lcmljU3luY2hyb25pY0F1ZGl0Tm9kZVxuICAvKiogQWN0aXZlIFNWRyByZWxhdGlvbiBub3RhdGlvbiAoVU1MIHZzIEhpc3RvcmljKS4gKi9cbiAgbm90YXRpb24/OiBTeW5jaHJvbmljTm90YXRpb25cbn0+KCksIHtcbiAgbm90YXRpb246ICd1bWwnXG59KVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3NlbGVjdENhdGVnb3J5Jywga2V5OiBzdHJpbmcpOiB2b2lkXG59PigpXG5cbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCBNQVhfVklTSUJMRSA9IDVcbmNvbnN0IHN2Z1dpZHRoID0gNTYwXG5jb25zdCBub2RlVyA9IDE0OFxuY29uc3Qgbm9kZUggPSAyNlxuY29uc3Qgcm93R2FwID0gOFxuY29uc3QgcGFkWSA9IDI0XG5jb25zdCBsZWZ0WCA9IDEyXG5jb25zdCBjZW50ZXJYID0gMjA2XG5jb25zdCByaWdodFggPSA0MDBcblxuY29uc3QgcmF3UGFyZW50RW50cmllcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgZW50cmllczogQXJyYXk8eyBpZDogc3RyaW5nOyBrZXk6IHN0cmluZzsgbGFiZWw6IHN0cmluZzsgY291bnQ6IG51bWJlcjsgaXNSb290UGxhY2Vob2xkZXI6IGJvb2xlYW4gfT4gPSBbXVxuICBpZiAocHJvcHMubm9kZS5yb290Q291bnQgPiAwKSB7XG4gICAgZW50cmllcy5wdXNoKHtcbiAgICAgIGlkOiAnX19yb290X18nLFxuICAgICAga2V5OiAnJyxcbiAgICAgIGxhYmVsOiBgWyR7dCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIucm9vdEJhZGdlJyl9XWAsXG4gICAgICBjb3VudDogcHJvcHMubm9kZS5yb290Q291bnQsXG4gICAgICBpc1Jvb3RQbGFjZWhvbGRlcjogdHJ1ZVxuICAgIH0pXG4gIH1cbiAgZm9yIChjb25zdCBwIG9mIHByb3BzLm5vZGUucGFyZW50cykge1xuICAgIGVudHJpZXMucHVzaCh7XG4gICAgICBpZDogcC5uYW1lLFxuICAgICAga2V5OiBwLm5hbWUsXG4gICAgICBsYWJlbDogcC5uYW1lLFxuICAgICAgY291bnQ6IHAuY291bnQsXG4gICAgICBpc1Jvb3RQbGFjZWhvbGRlcjogZmFsc2VcbiAgICB9KVxuICB9XG4gIHJldHVybiBlbnRyaWVzXG59KVxuXG5jb25zdCB2aXNpYmxlUGFyZW50RW50cmllcyA9IGNvbXB1dGVkKCgpID0+IHJhd1BhcmVudEVudHJpZXMudmFsdWUuc2xpY2UoMCwgTUFYX1ZJU0lCTEUpKVxuY29uc3QgaGlkZGVuUGFyZW50c0NvdW50ID0gY29tcHV0ZWQoKCkgPT4gTWF0aC5tYXgoMCwgcmF3UGFyZW50RW50cmllcy52YWx1ZS5sZW5ndGggLSBNQVhfVklTSUJMRSkpXG5cbmNvbnN0IHJhd0NoaWxkRW50cmllcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgZW50cmllczogQXJyYXk8e1xuICAgIGlkOiBzdHJpbmdcbiAgICBrZXk6IHN0cmluZ1xuICAgIGxhYmVsOiBzdHJpbmdcbiAgICBjb3VudDogbnVtYmVyXG4gICAgaXNMZWFmUGxhY2Vob2xkZXI6IGJvb2xlYW5cbiAgICBhYnN0cmFjdGlvblR5cGU6ICcnIHwgJ2FnZ3JlZ2F0aW9uJyB8ICdzcGVjaWFsaXphdGlvbidcbiAgfT4gPSBbXVxuICBjb25zdCBsZWFmQ291bnQgPSBwcm9wcy5ub2RlLmluc3RhbmNlcy5maWx0ZXIoKGkpID0+IGkuY2hpbGRyZW5HZW5lcmljTmFtZXMubGVuZ3RoID09PSAwKS5sZW5ndGhcbiAgaWYgKGxlYWZDb3VudCA+IDApIHtcbiAgICBlbnRyaWVzLnB1c2goe1xuICAgICAgaWQ6ICdfX2xlYWZfXycsXG4gICAgICBrZXk6ICcnLFxuICAgICAgbGFiZWw6ICcnLFxuICAgICAgY291bnQ6IGxlYWZDb3VudCxcbiAgICAgIGlzTGVhZlBsYWNlaG9sZGVyOiB0cnVlLFxuICAgICAgYWJzdHJhY3Rpb25UeXBlOiAnJ1xuICAgIH0pXG4gIH1cbiAgY29uc3QgY2hpbGRDb3VudHMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpXG4gIGNvbnN0IGNoaWxkQWJzQ291bnRzID0gbmV3IE1hcDxzdHJpbmcsIHsgYWdnOiBudW1iZXI7IHNwZWM6IG51bWJlciB9PigpXG4gIGZvciAoY29uc3QgaW5zdCBvZiBwcm9wcy5ub2RlLmluc3RhbmNlcykge1xuICAgIGZvciAoY29uc3QgY2ggb2YgaW5zdC5jaGlsZHJlbkdlbmVyaWNOYW1lcykge1xuICAgICAgY2hpbGRDb3VudHMuc2V0KGNoLCAoY2hpbGRDb3VudHMuZ2V0KGNoKSA/PyAwKSArIDEpXG4gICAgICBjb25zdCBhY2MgPSBjaGlsZEFic0NvdW50cy5nZXQoY2gpID8/IHsgYWdnOiAwLCBzcGVjOiAwIH1cbiAgICAgIGlmIChpbnN0LmFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJykgYWNjLmFnZysrXG4gICAgICBlbHNlIGlmIChpbnN0LmFic3RyYWN0aW9uVHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJykgYWNjLnNwZWMrK1xuICAgICAgY2hpbGRBYnNDb3VudHMuc2V0KGNoLCBhY2MpXG4gICAgfVxuICB9XG4gIGNvbnN0IHNvcnRlZENoaWxkcmVuID0gWy4uLnByb3BzLm5vZGUuY2hpbGRyZW5OYW1lc10uc29ydChcbiAgICAoYSwgYikgPT4gKGNoaWxkQ291bnRzLmdldChiKSA/PyAwKSAtIChjaGlsZENvdW50cy5nZXQoYSkgPz8gMCkgfHwgYS5sb2NhbGVDb21wYXJlKGIpXG4gIClcbiAgZm9yIChjb25zdCBuYW1lIG9mIHNvcnRlZENoaWxkcmVuKSB7XG4gICAgY29uc3QgYWJzID0gY2hpbGRBYnNDb3VudHMuZ2V0KG5hbWUpXG4gICAgbGV0IGFic3RyYWN0aW9uVHlwZTogJycgfCAnYWdncmVnYXRpb24nIHwgJ3NwZWNpYWxpemF0aW9uJyA9ICcnXG4gICAgaWYgKGFicyAmJiAoYWJzLmFnZyA+IDAgfHwgYWJzLnNwZWMgPiAwKSkge1xuICAgICAgYWJzdHJhY3Rpb25UeXBlID0gYWJzLmFnZyA+PSBhYnMuc3BlYyA/ICdhZ2dyZWdhdGlvbicgOiAnc3BlY2lhbGl6YXRpb24nXG4gICAgfVxuICAgIGVudHJpZXMucHVzaCh7XG4gICAgICBpZDogbmFtZSxcbiAgICAgIGtleTogbmFtZSxcbiAgICAgIGxhYmVsOiBuYW1lLFxuICAgICAgY291bnQ6IGNoaWxkQ291bnRzLmdldChuYW1lKSA/PyAwLFxuICAgICAgaXNMZWFmUGxhY2Vob2xkZXI6IGZhbHNlLFxuICAgICAgYWJzdHJhY3Rpb25UeXBlXG4gICAgfSlcbiAgfVxuICByZXR1cm4gZW50cmllc1xufSlcblxuY29uc3QgdmlzaWJsZUNoaWxkRW50cmllcyA9IGNvbXB1dGVkKCgpID0+IHJhd0NoaWxkRW50cmllcy52YWx1ZS5zbGljZSgwLCBNQVhfVklTSUJMRSkpXG5jb25zdCBoaWRkZW5DaGlsZHJlbkNvdW50ID0gY29tcHV0ZWQoKCkgPT4gTWF0aC5tYXgoMCwgcmF3Q2hpbGRFbnRyaWVzLnZhbHVlLmxlbmd0aCAtIE1BWF9WSVNJQkxFKSlcblxuY29uc3QgbWF4Um93cyA9IGNvbXB1dGVkKCgpID0+XG4gIE1hdGgubWF4KDEsIHZpc2libGVQYXJlbnRFbnRyaWVzLnZhbHVlLmxlbmd0aCwgdmlzaWJsZUNoaWxkRW50cmllcy52YWx1ZS5sZW5ndGgpXG4pXG5cbmNvbnN0IHN2Z0hlaWdodCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgY29udGVudEggPSBtYXhSb3dzLnZhbHVlICogbm9kZUggKyBNYXRoLm1heCgwLCBtYXhSb3dzLnZhbHVlIC0gMSkgKiByb3dHYXBcbiAgY29uc3QgZXh0cmFCb3R0b20gPSBoaWRkZW5QYXJlbnRzQ291bnQudmFsdWUgPiAwIHx8IGhpZGRlbkNoaWxkcmVuQ291bnQudmFsdWUgPiAwID8gMTggOiAwXG4gIHJldHVybiBNYXRoLm1heCg5NiwgcGFkWSAqIDIgKyBjb250ZW50SCArIGV4dHJhQm90dG9tKVxufSlcblxuY29uc3QgY2VudGVyWSA9IGNvbXB1dGVkKCgpID0+IE1hdGgucm91bmQoKHN2Z0hlaWdodC52YWx1ZSAtIG5vZGVIKSAvIDIpKVxuXG5mdW5jdGlvbiBjb2x1bW5ZIChpbmRleDogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogbnVtYmVyIHtcbiAgY29uc3QgY29sSCA9IGNvdW50ICogbm9kZUggKyBNYXRoLm1heCgwLCBjb3VudCAtIDEpICogcm93R2FwXG4gIGNvbnN0IHN0YXJ0WSA9IE1hdGgucm91bmQoKHN2Z0hlaWdodC52YWx1ZSAtIGNvbEgpIC8gMilcbiAgcmV0dXJuIHN0YXJ0WSArIGluZGV4ICogKG5vZGVIICsgcm93R2FwKVxufVxuXG5jb25zdCBsZWZ0Q2hpbGROb2RlcyA9IGNvbXB1dGVkPENoaWxkR3JhcGhOb2RlW10+KCgpID0+XG4gIHZpc2libGVDaGlsZEVudHJpZXMudmFsdWUubWFwKChlbnRyeSwgaWR4KSA9PiAoe1xuICAgIC4uLmVudHJ5LFxuICAgIHg6IGxlZnRYLFxuICAgIHk6IGNvbHVtblkoaWR4LCB2aXNpYmxlQ2hpbGRFbnRyaWVzLnZhbHVlLmxlbmd0aClcbiAgfSkpXG4pXG5cbmNvbnN0IHJpZ2h0UGFyZW50Tm9kZXMgPSBjb21wdXRlZDxQYXJlbnRHcmFwaE5vZGVbXT4oKCkgPT5cbiAgdmlzaWJsZVBhcmVudEVudHJpZXMudmFsdWUubWFwKChlbnRyeSwgaWR4KSA9PiAoe1xuICAgIC4uLmVudHJ5LFxuICAgIHg6IHJpZ2h0WCxcbiAgICB5OiBjb2x1bW5ZKGlkeCwgdmlzaWJsZVBhcmVudEVudHJpZXMudmFsdWUubGVuZ3RoKVxuICB9KSlcbilcblxuY29uc3QgYWN0aXZlTm90YXRpb24gPSBjb21wdXRlZDxTeW5jaHJvbmljTm90YXRpb24+KCgpID0+IHByb3BzLm5vdGF0aW9uID8/ICd1bWwnKVxuXG5jb25zdCBoYXNBYnN0cmFjdGlvbkNvbmZsaWN0ID0gY29tcHV0ZWQoKCkgPT5cbiAgcHJvcHMubm9kZS5pc3N1ZXMuc29tZSgoaSkgPT4gaS50eXBlID09PSAnYWJzdHJhY3Rpb25fY29uZmxpY3QnKVxuKVxuXG5jb25zdCBoYXNDeWNsZSA9IGNvbXB1dGVkKCgpID0+XG4gIHByb3BzLm5vZGUuaXNzdWVzLnNvbWUoKGkpID0+IGkudHlwZSA9PT0gJ2N5Y2xlJylcbilcblxuY29uc3QgbGVmdFJlbGF0aW9ucyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3QgcGF0aHM6IEFycmF5PHsgZDogc3RyaW5nOyBjbHM6IHN0cmluZyB9PiA9IFtdXG4gIGNvbnN0IG1hcmtlcnM6IEFycmF5PHsga2luZDogTWFya2VyS2luZDsgcG9pbnRzOiBzdHJpbmc7IGNsczogc3RyaW5nIH0+ID0gW11cbiAgY29uc3QgY291bnRzOiBBcnJheTx7IGlkOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB0ZXh0OiBzdHJpbmcgfT4gPSBbXVxuXG4gIGNvbnN0IGN5ID0gY2VudGVyWS52YWx1ZSArIG5vZGVIIC8gMlxuICBjb25zdCBjaGlsZFJpZ2h0ID0gbGVmdFggKyBub2RlV1xuICBjb25zdCBzcGluZVggPSBNYXRoLnJvdW5kKGNoaWxkUmlnaHQgKyAoY2VudGVyWCAtIGNoaWxkUmlnaHQpICogMC41MilcbiAgY29uc3QgbGVhZlBsYWNlaG9sZGVyID0gbGVmdENoaWxkTm9kZXMudmFsdWUuZmluZCgoYykgPT4gYy5pc0xlYWZQbGFjZWhvbGRlcilcbiAgY29uc3QgcmVhbENoaWxkcmVuID0gbGVmdENoaWxkTm9kZXMudmFsdWUuZmlsdGVyKChjKSA9PiAhYy5pc0xlYWZQbGFjZWhvbGRlcilcblxuICAvLyBPcHRpb25hbCBbTGVhZl0gZGFzaGVkIG9ydGhvZ29uYWwgY29ubmVjdG9yXG4gIGlmIChsZWFmUGxhY2Vob2xkZXIpIHtcbiAgICBjb25zdCBseSA9IGxlYWZQbGFjZWhvbGRlci55ICsgbm9kZUggLyAyXG4gICAgY29uc3QgbGVhZlNwaW5lWCA9IHNwaW5lWCAtIDEwXG4gICAgcGF0aHMucHVzaCh7XG4gICAgICBkOiBgTSAke2NoaWxkUmlnaHR9ICR7bHl9IEwgJHtsZWFmU3BpbmVYfSAke2x5fSBMICR7bGVhZlNwaW5lWH0gJHtjeX0gTCAke2NlbnRlclh9ICR7Y3l9YCxcbiAgICAgIGNsczogJ2VkZ2UtZGFzaGVkLWxlYWYnXG4gICAgfSlcbiAgICBjb3VudHMucHVzaCh7XG4gICAgICBpZDogbGVhZlBsYWNlaG9sZGVyLmlkLFxuICAgICAgeDogTWF0aC5yb3VuZCgoY2hpbGRSaWdodCArIGxlYWZTcGluZVgpIC8gMiksXG4gICAgICB5OiBseSAtIDQsXG4gICAgICB0ZXh0OiBgJHtsZWFmUGxhY2Vob2xkZXIuY291bnR9w5dgXG4gICAgfSlcbiAgfVxuXG4gIGlmIChyZWFsQ2hpbGRyZW4ubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuIHsgcGF0aHMsIG1hcmtlcnMsIGNvdW50cyB9XG4gIH1cblxuICBjb25zdCBlcnJDbHMgPSBoYXNBYnN0cmFjdGlvbkNvbmZsaWN0LnZhbHVlID8gJ2VkZ2UtZXJyb3InIDogJydcbiAgY29uc3QgbWtFcnJDbHMgPSBoYXNBYnN0cmFjdGlvbkNvbmZsaWN0LnZhbHVlID8gJ21hcmtlci1lcnJvcicgOiAnJ1xuICBjb25zdCBkaXN0aW5jdFR5cGVzID0gbmV3IFNldChyZWFsQ2hpbGRyZW4ubWFwKChjKSA9PiBjLmFic3RyYWN0aW9uVHlwZSkpXG4gIGNvbnN0IHVuaWZvcm1UeXBlID0gZGlzdGluY3RUeXBlcy5zaXplID09PSAxID8gcmVhbENoaWxkcmVuWzBdIS5hYnN0cmFjdGlvblR5cGUgOiAnJ1xuICBjb25zdCBtYXJrZXJTY2FsZSA9IDAuODVcblxuICBpZiAoYWN0aXZlTm90YXRpb24udmFsdWUgPT09ICdoaXN0b3JpYycgJiYgdW5pZm9ybVR5cGUgPT09ICdzcGVjaWFsaXphdGlvbicgJiYgIWhhc0Fic3RyYWN0aW9uQ29uZmxpY3QudmFsdWUpIHtcbiAgICAvLyBIaXN0b3JpYyBTcGVjaWFsaXphdGlvbjogZGlyZWN0IHN0cmFpZ2h0IGFycm93cyB3aXRoIHNvbGlkIHRyaWFuZ2xlcyBlbnRlcmluZyBDZW50ZXJcbiAgICBmb3IgKGNvbnN0IGNoIG9mIHJlYWxDaGlsZHJlbikge1xuICAgICAgY29uc3Qgc3kgPSBjaC55ICsgbm9kZUggLyAyXG4gICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoY3kgLSBzeSwgY2VudGVyWCAtIGNoaWxkUmlnaHQpXG4gICAgICBjb25zdCBtayA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgY2VudGVyWCwgY3ksIGFuZ2xlLCBtYXJrZXJTY2FsZSlcbiAgICAgIHBhdGhzLnB1c2goe1xuICAgICAgICBkOiBgTSAke2NoaWxkUmlnaHR9ICR7c3l9IEwgJHttay5iYWNrWH0gJHttay5iYWNrWX1gLFxuICAgICAgICBjbHM6IGVyckNsc1xuICAgICAgfSlcbiAgICAgIG1hcmtlcnMucHVzaCh7XG4gICAgICAgIGtpbmQ6ICdzb2xpZC10cmlhbmdsZScsXG4gICAgICAgIHBvaW50czogbWsubWFya2VyLnBvaW50cyxcbiAgICAgICAgY2xzOiBta0VyckNsc1xuICAgICAgfSlcbiAgICAgIGNvdW50cy5wdXNoKHtcbiAgICAgICAgaWQ6IGNoLmlkLFxuICAgICAgICB4OiBNYXRoLnJvdW5kKGNoaWxkUmlnaHQgKyAoY2VudGVyWCAtIGNoaWxkUmlnaHQpICogMC4zNiksXG4gICAgICAgIHk6IE1hdGgucm91bmQoc3kgKyAoY3kgLSBzeSkgKiAwLjM2KSAtIDQsXG4gICAgICAgIHRleHQ6IGAke2NoLmNvdW50fcOXYFxuICAgICAgfSlcbiAgICB9XG4gICAgcmV0dXJuIHsgcGF0aHMsIG1hcmtlcnMsIGNvdW50cyB9XG4gIH1cblxuICBpZiAoYWN0aXZlTm90YXRpb24udmFsdWUgPT09ICdoaXN0b3JpYycgJiYgdW5pZm9ybVR5cGUgPT09ICdhZ2dyZWdhdGlvbicgJiYgIWhhc0Fic3RyYWN0aW9uQ29uZmxpY3QudmFsdWUpIHtcbiAgICAvLyBIaXN0b3JpYyBBZ2dyZWdhdGlvbjogb3J0aG9nb25hbCByYWtlIGZyb20gQ2VudGVyICsgc29saWQgdHJpYW5nbGVzIHBvaW50aW5nIExFRlQgaW50byBjaGlsZHJlblxuICAgIHBhdGhzLnB1c2goeyBkOiBgTSAke2NlbnRlclh9ICR7Y3l9IEwgJHtzcGluZVh9ICR7Y3l9YCwgY2xzOiBlcnJDbHMgfSlcbiAgICBpZiAocmVhbENoaWxkcmVuLmxlbmd0aCA+IDEpIHtcbiAgICAgIGNvbnN0IG1pblkgPSBNYXRoLm1pbihjeSwgLi4ucmVhbENoaWxkcmVuLm1hcCgoYykgPT4gYy55ICsgbm9kZUggLyAyKSlcbiAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1heChjeSwgLi4ucmVhbENoaWxkcmVuLm1hcCgoYykgPT4gYy55ICsgbm9kZUggLyAyKSlcbiAgICAgIHBhdGhzLnB1c2goeyBkOiBgTSAke3NwaW5lWH0gJHttaW5ZfSBMICR7c3BpbmVYfSAke21heFl9YCwgY2xzOiBlcnJDbHMgfSlcbiAgICB9XG4gICAgZm9yIChjb25zdCBjaCBvZiByZWFsQ2hpbGRyZW4pIHtcbiAgICAgIGNvbnN0IHN5ID0gY2gueSArIG5vZGVIIC8gMlxuICAgICAgY29uc3QgbWsgPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIGNoaWxkUmlnaHQsIHN5LCBNYXRoLlBJLCBtYXJrZXJTY2FsZSlcbiAgICAgIHBhdGhzLnB1c2goeyBkOiBgTSAke3NwaW5lWH0gJHtzeX0gTCAke21rLmJhY2tYfSAke21rLmJhY2tZfWAsIGNsczogZXJyQ2xzIH0pXG4gICAgICBtYXJrZXJzLnB1c2goeyBraW5kOiAnc29saWQtdHJpYW5nbGUnLCBwb2ludHM6IG1rLm1hcmtlci5wb2ludHMsIGNsczogbWtFcnJDbHMgfSlcbiAgICAgIGNvdW50cy5wdXNoKHtcbiAgICAgICAgaWQ6IGNoLmlkLFxuICAgICAgICB4OiBNYXRoLnJvdW5kKChtay5iYWNrWCArIHNwaW5lWCkgLyAyKSxcbiAgICAgICAgeTogc3kgLSA0LFxuICAgICAgICB0ZXh0OiBgJHtjaC5jb3VudH3Dl2BcbiAgICAgIH0pXG4gICAgfVxuICAgIHJldHVybiB7IHBhdGhzLCBtYXJrZXJzLCBjb3VudHMgfVxuICB9XG5cbiAgLy8gVU1MIChvciBtaXhlZC9jb25mbGljdGluZyB0eXBlcyk6IGNsZWFuIG9ydGhvZ29uYWwgcmFrZSBpbnRvIENlbnRlclxuICBsZXQgc3RlbUVuZFggPSBjZW50ZXJYXG4gIGlmIChhY3RpdmVOb3RhdGlvbi52YWx1ZSA9PT0gJ3VtbCcgJiYgKHVuaWZvcm1UeXBlID09PSAnYWdncmVnYXRpb24nIHx8IHVuaWZvcm1UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nKSkge1xuICAgIGNvbnN0IGtpbmQ6IE1hcmtlcktpbmQgPSB1bmlmb3JtVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJyA/ICdob2xsb3ctZGlhbW9uZCcgOiAnaG9sbG93LXRyaWFuZ2xlJ1xuICAgIGNvbnN0IG1rID0gYnVpbGRNYXJrZXJHZW9tZXRyeShraW5kLCBjZW50ZXJYLCBjeSwgMCwgbWFya2VyU2NhbGUpXG4gICAgc3RlbUVuZFggPSBtay5iYWNrWFxuICAgIG1hcmtlcnMucHVzaCh7IGtpbmQsIHBvaW50czogbWsubWFya2VyLnBvaW50cywgY2xzOiBta0VyckNscyB9KVxuICB9XG5cbiAgZm9yIChjb25zdCBjaCBvZiByZWFsQ2hpbGRyZW4pIHtcbiAgICBjb25zdCBzeSA9IGNoLnkgKyBub2RlSCAvIDJcbiAgICBwYXRocy5wdXNoKHsgZDogYE0gJHtjaGlsZFJpZ2h0fSAke3N5fSBMICR7c3BpbmVYfSAke3N5fWAsIGNsczogZXJyQ2xzIH0pXG4gICAgY291bnRzLnB1c2goe1xuICAgICAgaWQ6IGNoLmlkLFxuICAgICAgeDogTWF0aC5yb3VuZCgoY2hpbGRSaWdodCArIHNwaW5lWCkgLyAyKSxcbiAgICAgIHk6IHN5IC0gNCxcbiAgICAgIHRleHQ6IGAke2NoLmNvdW50fcOXYFxuICAgIH0pXG4gIH1cbiAgaWYgKHJlYWxDaGlsZHJlbi5sZW5ndGggPiAxKSB7XG4gICAgY29uc3QgbWluWSA9IE1hdGgubWluKGN5LCAuLi5yZWFsQ2hpbGRyZW4ubWFwKChjKSA9PiBjLnkgKyBub2RlSCAvIDIpKVxuICAgIGNvbnN0IG1heFkgPSBNYXRoLm1heChjeSwgLi4ucmVhbENoaWxkcmVuLm1hcCgoYykgPT4gYy55ICsgbm9kZUggLyAyKSlcbiAgICBwYXRocy5wdXNoKHsgZDogYE0gJHtzcGluZVh9ICR7bWluWX0gTCAke3NwaW5lWH0gJHttYXhZfWAsIGNsczogZXJyQ2xzIH0pXG4gIH1cbiAgcGF0aHMucHVzaCh7IGQ6IGBNICR7c3BpbmVYfSAke2N5fSBMICR7c3RlbUVuZFh9ICR7Y3l9YCwgY2xzOiBlcnJDbHMgfSlcblxuICByZXR1cm4geyBwYXRocywgbWFya2VycywgY291bnRzIH1cbn0pXG5cbmNvbnN0IHJpZ2h0UmVsYXRpb25zID0gY29tcHV0ZWQoKCkgPT4ge1xuICBjb25zdCBwYXRoczogQXJyYXk8eyBkOiBzdHJpbmc7IGNsczogc3RyaW5nIH0+ID0gW11cbiAgY29uc3QgY291bnRzOiBBcnJheTx7IGlkOiBzdHJpbmc7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB0ZXh0OiBzdHJpbmcgfT4gPSBbXVxuICBpZiAocmlnaHRQYXJlbnROb2Rlcy52YWx1ZS5sZW5ndGggPT09IDApIHJldHVybiB7IHBhdGhzLCBjb3VudHMgfVxuXG4gIGNvbnN0IHN0YXJ0WCA9IGNlbnRlclggKyBub2RlV1xuICBjb25zdCBjeSA9IGNlbnRlclkudmFsdWUgKyBub2RlSCAvIDJcbiAgY29uc3Qgc3BpbmVYID0gTWF0aC5yb3VuZChzdGFydFggKyAocmlnaHRYIC0gc3RhcnRYKSAqIDAuNDgpXG4gIGNvbnN0IGlzTXVsdGlQYXJlbnQgPSByaWdodFBhcmVudE5vZGVzLnZhbHVlLmxlbmd0aCA+IDFcblxuICBmb3IgKGNvbnN0IHAgb2YgcmlnaHRQYXJlbnROb2Rlcy52YWx1ZSkge1xuICAgIGNvbnN0IHB5ID0gcC55ICsgbm9kZUggLyAyXG4gICAgY29uc3QgY2xzID0gcC5pc1Jvb3RQbGFjZWhvbGRlclxuICAgICAgPyAnZWRnZS1kYXNoZWQnXG4gICAgICA6IGlzTXVsdGlQYXJlbnRcbiAgICAgICAgPyAnZWRnZS13YXJuaW5nJ1xuICAgICAgICA6ICcnXG4gICAgcGF0aHMucHVzaCh7XG4gICAgICBkOiBgTSAke3N0YXJ0WH0gJHtjeX0gTCAke3NwaW5lWH0gJHtjeX0gTCAke3NwaW5lWH0gJHtweX0gTCAke3JpZ2h0WH0gJHtweX1gLFxuICAgICAgY2xzXG4gICAgfSlcbiAgICBjb3VudHMucHVzaCh7XG4gICAgICBpZDogcC5pZCxcbiAgICAgIHg6IE1hdGgucm91bmQoKHNwaW5lWCArIHJpZ2h0WCkgLyAyKSxcbiAgICAgIHk6IHB5IC0gNCxcbiAgICAgIHRleHQ6IGAke3AuY291bnR9w5dgXG4gICAgfSlcbiAgfVxuICByZXR1cm4geyBwYXRocywgY291bnRzIH1cbn0pXG5cbmNvbnN0IGNlbnRlclNldmVyaXR5Q2xhc3MgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGlmIChwcm9wcy5ub2RlLm1heFNldmVyaXR5ID09PSAnZXJyb3InKSByZXR1cm4gJ3JlY3Qtc2V2ZXJpdHktZXJyb3InXG4gIGlmIChwcm9wcy5ub2RlLm1heFNldmVyaXR5ID09PSAnd2FybmluZycpIHJldHVybiAncmVjdC1zZXZlcml0eS13YXJuaW5nJ1xuICBpZiAocHJvcHMubm9kZS5tYXhTZXZlcml0eSA9PT0gJ2luZm8nKSByZXR1cm4gJ3JlY3Qtc2V2ZXJpdHktaW5mbydcbiAgcmV0dXJuICdyZWN0LXNldmVyaXR5LWNsZWFuJ1xufSlcblxuZnVuY3Rpb24gdHJ1bmNhdGUgKHRleHQ6IHN0cmluZywgbWF4TGVuOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoIXRleHQpIHJldHVybiAnJ1xuICByZXR1cm4gdGV4dC5sZW5ndGggPiBtYXhMZW4gPyBgJHt0ZXh0LnNsaWNlKDAsIG1heExlbiAtIDEpfeKApmAgOiB0ZXh0XG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5jb250ZXh0LW1pbmktZ3JhcGgtd3JhcHBlciB7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgcGFkZGluZzogNnB4IDhweDtcbiAgbWFyZ2luLWJvdHRvbTogOHB4O1xufVxuXG4ubWluaS1ncmFwaC1jYXB0aW9uIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzQ3NTU2OTtcbn1cblxuLm1pbmktZ3JhcGgtbGVnZW5kIHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjNjQ3NDhiO1xufVxuXG4ubGVnZW5kLWl0ZW0ge1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG4gIHBhZGRpbmc6IDAgNXB4O1xufVxuXG4uY29udGV4dC1taW5pLWdyYXBoLXNjcm9sbCB7XG4gIG92ZXJmbG93LXg6IGF1dG87XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4uY29udGV4dC1taW5pLWdyYXBoLXN2ZyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBmbGV4LXNocmluazogMDtcbn1cblxuLmdyYXBoLWVkZ2Uge1xuICBmaWxsOiBub25lO1xuICBzdHJva2U6ICM0NzU1Njk7XG4gIHN0cm9rZS13aWR0aDogMS41O1xuICBzdHJva2UtbGluZWNhcDogcm91bmQ7XG4gIHN0cm9rZS1saW5lam9pbjogcm91bmQ7XG59XG5cbi5lZGdlLWRhc2hlZCB7XG4gIHN0cm9rZS1kYXNoYXJyYXk6IDQgMztcbiAgc3Ryb2tlOiAjZDk3NzA2O1xufVxuXG4uZWRnZS1kYXNoZWQtbGVhZiB7XG4gIHN0cm9rZS1kYXNoYXJyYXk6IDQgMztcbiAgc3Ryb2tlOiAjOTRhM2I4O1xufVxuXG4uZWRnZS13YXJuaW5nIHtcbiAgc3Ryb2tlOiAjZWE1ODBjO1xufVxuXG4uZWRnZS1lcnJvciB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbiAgc3Ryb2tlLWRhc2hhcnJheTogNCAyO1xufVxuXG4uZWRnZS1jeWNsZSB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbiAgc3Ryb2tlLXdpZHRoOiAyO1xuICBzdHJva2UtZGFzaGFycmF5OiA1IDM7XG59XG5cbi5lZGdlLWNvdW50LWxhYmVsIHtcbiAgZm9udC1zaXplOiA5LjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogIzY0NzQ4Yjtcbn1cblxuLnJlbGF0aW9uLXNoYXBlIHtcbiAgZmlsbDogI2ZmZmZmZjtcbiAgc3Ryb2tlOiAjNDc1NTY5O1xuICBzdHJva2Utd2lkdGg6IDEuNDtcbiAgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDtcbn1cblxuLnJlbGF0aW9uLXNoYXBlLm1hcmtlci1lcnJvciB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbn1cblxuLnJlbGF0aW9uLXNoYXBlLXNvbGlkIHtcbiAgZmlsbDogIzQ3NTU2OTtcbiAgc3Ryb2tlOiBub25lO1xufVxuXG4ucmVsYXRpb24tc2hhcGUtc29saWQubWFya2VyLWVycm9yIHtcbiAgZmlsbDogI2RjMjYyNjtcbn1cblxuLmN5Y2xlLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMHB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBmaWxsOiAjZGMyNjI2O1xufVxuXG4uZ3JhcGgtbm9kZS1jbGlja2FibGUge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5ncmFwaC1ub2RlLWNsaWNrYWJsZTpob3ZlciAubm9kZS1yZWN0IHtcbiAgc3Ryb2tlOiAjMTk3NmQyO1xuICBzdHJva2Utd2lkdGg6IDI7XG4gIGZpbGw6ICNlM2YyZmQ7XG59XG5cbi5ub2RlLXJlY3Qge1xuICBzdHJva2Utd2lkdGg6IDEuNDtcbn1cblxuLnJlY3QtbmVpZ2hib3Ige1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICM2NDc0OGI7XG59XG5cbi5yZWN0LWNoaWxkIHtcbiAgZmlsbDogI2VmZjZmZjtcbiAgc3Ryb2tlOiAjM2I4MmY2O1xufVxuXG4ucmVjdC1yb290LXBsYWNlaG9sZGVyIHtcbiAgZmlsbDogI2ZmZmJlYjtcbiAgc3Ryb2tlOiAjZDk3NzA2O1xuICBzdHJva2UtZGFzaGFycmF5OiA0IDM7XG59XG5cbi5yZWN0LWxlYWYtcGxhY2Vob2xkZXIge1xuICBmaWxsOiAjZjhmYWZjO1xuICBzdHJva2U6ICNjYmQ1ZTE7XG4gIHN0cm9rZS1kYXNoYXJyYXk6IDMgMztcbn1cblxuLnJlY3QtY2VudGVyIHtcbiAgZmlsbDogI2ZmZmZmZjtcbiAgc3Ryb2tlLXdpZHRoOiAyLjI7XG59XG5cbi5yZWN0LXNldmVyaXR5LWVycm9yIHtcbiAgc3Ryb2tlOiAjZGMyNjI2O1xufVxuXG4ucmVjdC1zZXZlcml0eS13YXJuaW5nIHtcbiAgc3Ryb2tlOiAjZDk3NzA2O1xufVxuXG4ucmVjdC1zZXZlcml0eS1pbmZvIHtcbiAgc3Ryb2tlOiAjMDI4NGM3O1xufVxuXG4ucmVjdC1zZXZlcml0eS1jbGVhbiB7XG4gIHN0cm9rZTogIzE5NzZkMjtcbn1cblxuLm5vZGUtdGV4dCB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZmlsbDogIzFlMjkzYjtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5ub2RlLXRleHQtY2VudGVyIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLnRleHQtcm9vdC1wbGFjZWhvbGRlciB7XG4gIGZpbGw6ICM5MjQwMGU7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi50ZXh0LWxlYWYtcGxhY2Vob2xkZXIge1xuICBmaWxsOiAjOTRhM2I4O1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG59XG5cbi5vdmVyZmxvdy1sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgZmlsbDogIzY0NzQ4YjtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIEJlc3Bva2UgdmlzdWFsIFNWRyBtaW5pLWRpYWdyYW0gZW1iZWRkZWQgaW5zaWRlIGVhY2ggZGlhZ25vc3RpYyBiYW5uZXIgc29cbiAgICB1c2VycyB3aG8gY29uY2VwdHVhbGl6ZSBzeW5jaHJvbmljIG1vZGVscyBhcyBncmFwaHMgaW1tZWRpYXRlbHkgU0VFIHRoZVxuICAgIGV4YWN0IHN0cnVjdHVyYWwgcGF0dGVybiAoYW5kIHByb3Bvc2VkIGZpeCkgdXNpbmcgdGhlaXIgcmVhbCBjYXRlZ29yeSBuYW1lcy5cbiAgICBBbGwgY2F0ZWdvcnkgYm94ZXMgYXJlIG5vcm1hbGl6ZWQgdG8gMTQ4w5cyNiBweCAoMToxIHBpeGVsIHNjYWxlKSBtYXRjaGluZ1xuICAgIGBTeW5jaHJvbmljTW9tZW50TW9kZWxHcmFwaGAgYW5kIGBTeW5jaHJvbmljQ29udGV4dE1pbmlHcmFwaGAuXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwiaXNzdWUtdmlzdWFsLWRpYWdyYW1cIj5cbiAgICA8IS0tIDEuIENZQ0xFOiBBIC0+IEIgLT4gLi4uIC0+IEEgLS0+XG4gICAgPHN2Z1xuICAgICAgdi1pZj1cImlzc3VlLnR5cGUgPT09ICdjeWNsZSdcIlxuICAgICAgY2xhc3M9XCJkaWFncmFtLXN2Z1wiXG4gICAgICB3aWR0aD1cIjM4MFwiXG4gICAgICBoZWlnaHQ9XCI3MlwiXG4gICAgICB2aWV3Qm94PVwiMCAwIDM4MCA3MlwiXG4gICAgPlxuICAgICAgPHJlY3QgeD1cIjEyXCIgeT1cIjI4XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1lcnJvclwiIC8+XG4gICAgICA8dGV4dCB4PVwiODZcIiB5PVwiNDVcIiBjbGFzcz1cImxibCBsYmwtYm9sZFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMoY3ljbGVBLCAxOCkgfX08L3RleHQ+XG4gICAgICA8bGluZSB4MT1cIjE2MFwiIHkxPVwiNDFcIiB4Mj1cIjIxOFwiIHkyPVwiNDFcIiBjbGFzcz1cImxpbmUgbGluZS1lcnJvclwiIC8+XG4gICAgICA8cG9seWdvbiBwb2ludHM9XCIyMjAsNDEgMjEzLDM3IDIxMyw0NVwiIGNsYXNzPVwiYXJyb3ctZXJyb3JcIiAvPlxuICAgICAgPHJlY3QgeD1cIjIyMFwiIHk9XCIyOFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtZXJyb3JcIiAvPlxuICAgICAgPHRleHQgeD1cIjI5NFwiIHk9XCI0NVwiIGNsYXNzPVwibGJsXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhjeWNsZUIsIDE4KSB9fTwvdGV4dD5cbiAgICAgIDxwYXRoIGQ9XCJNIDI5NCAyOCBDIDI5NCA0LCA4NiA0LCA4NiAyOFwiIGNsYXNzPVwibGluZSBsaW5lLWVycm9yIGxpbmUtZGFzaGVkXCIgLz5cbiAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjg2LDI4IDgyLDIxIDkwLDIxXCIgY2xhc3M9XCJhcnJvdy1lcnJvclwiIC8+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIDIuIEFCU1RSQUNUSU9OIENPTkZMSUNUOiBMZWFmL2NoaWxkcmVuIChsZWZ0KSB0byBDYXRlZ29yeSAocmlnaHQpIHdpdGggY29uZmxpY3RpbmcgbWFya2VycyAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnYWJzdHJhY3Rpb25fY29uZmxpY3QnXCJcbiAgICAgIGNsYXNzPVwiZGlhZ3JhbS1zdmdcIlxuICAgICAgd2lkdGg9XCI0NjRcIlxuICAgICAgaGVpZ2h0PVwiNjBcIlxuICAgICAgdmlld0JveD1cIjAgMCA0NjQgNjBcIlxuICAgID5cbiAgICAgIDxyZWN0IHg9XCIxMFwiIHk9XCIyMFwiIHdpZHRoPVwiMjRcIiBoZWlnaHQ9XCIyMFwiIHJ4PVwiM1wiIGNsYXNzPVwiYm94IGJveC1tdXRlZFwiIC8+XG4gICAgICA8dGV4dCB4PVwiMjJcIiB5PVwiMzRcIiBjbGFzcz1cImxibC1zbVwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+4oCmPC90ZXh0PlxuICAgICAgPGxpbmUgeDE9XCIzNFwiIHkxPVwiMzBcIiB4Mj1cIjY4XCIgeTI9XCIzMFwiIGNsYXNzPVwibGluZSBsaW5lLWVycm9yXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCI1MVwiIHk9XCIyNFwiIGNsYXNzPVwic3ltIHN5bS1lcnJvclwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHlwZVN5bWJvbChmaXJzdEFic1R5cGUpIH19PC90ZXh0PlxuICAgICAgPHJlY3QgeD1cIjY4XCIgeT1cIjE3XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1lcnJvclwiIC8+XG4gICAgICA8dGV4dCB4PVwiMTQyXCIgeT1cIjM0XCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG5cbiAgICAgIDx0ZXh0IHg9XCIyMzJcIiB5PVwiMzVcIiBjbGFzcz1cInN5bSBzeW0tZXJyb3JcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKJoDwvdGV4dD5cblxuICAgICAgPHJlY3QgeD1cIjI0OFwiIHk9XCIyMFwiIHdpZHRoPVwiMjRcIiBoZWlnaHQ9XCIyMFwiIHJ4PVwiM1wiIGNsYXNzPVwiYm94IGJveC1tdXRlZFwiIC8+XG4gICAgICA8dGV4dCB4PVwiMjYwXCIgeT1cIjM0XCIgY2xhc3M9XCJsYmwtc21cIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKApjwvdGV4dD5cbiAgICAgIDxsaW5lIHgxPVwiMjcyXCIgeTE9XCIzMFwiIHgyPVwiMzA2XCIgeTI9XCIzMFwiIGNsYXNzPVwibGluZSBsaW5lLWVycm9yXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIyODlcIiB5PVwiMjRcIiBjbGFzcz1cInN5bSBzeW0tZXJyb3JcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHR5cGVTeW1ib2woc2Vjb25kQWJzVHlwZSkgfX08L3RleHQ+XG4gICAgICA8cmVjdCB4PVwiMzA2XCIgeT1cIjE3XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1lcnJvclwiIC8+XG4gICAgICA8dGV4dCB4PVwiMzgwXCIgeT1cIjM0XCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIDMuIE1VTFRJLVBBUkVOVDogQ2F0ZWdvcnkgKGxlZnQpIHRvIFBhcmVudHMgKHJpZ2h0KSBhbmQgY29udGV4dHVhbGl6ZWQgc3BsaXQgLS0+XG4gICAgPHN2Z1xuICAgICAgdi1lbHNlLWlmPVwiaXNzdWUudHlwZSA9PT0gJ211bHRpX3BhcmVudCdcIlxuICAgICAgY2xhc3M9XCJkaWFncmFtLXN2Z1wiXG4gICAgICB3aWR0aD1cIjcwNFwiXG4gICAgICBoZWlnaHQ9XCI3OFwiXG4gICAgICB2aWV3Qm94PVwiMCAwIDcwNCA3OFwiXG4gICAgPlxuICAgICAgPCEtLSBDdXJyZW50IHNoYXJlZCBub2RlIG9uIGxlZnQgZmVlZGluZyB0d28gcGFyZW50cyBvbiByaWdodCAtLT5cbiAgICAgIDxyZWN0IHg9XCIxMFwiIHk9XCIyNlwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtd2Fybi1maWxsXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCI4NFwiIHk9XCI0M1wiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTgpIH19PC90ZXh0PlxuICAgICAgPGxpbmUgeDE9XCIxNThcIiB5MT1cIjM2XCIgeDI9XCIxOTBcIiB5Mj1cIjIxXCIgY2xhc3M9XCJsaW5lIGxpbmUtd2FyblwiIC8+XG4gICAgICA8bGluZSB4MT1cIjE1OFwiIHkxPVwiNDJcIiB4Mj1cIjE5MFwiIHkyPVwiNTdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuXCIgLz5cbiAgICAgIDxyZWN0IHg9XCIxOTBcIiB5PVwiOFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtd2FyblwiIC8+XG4gICAgICA8dGV4dCB4PVwiMjY0XCIgeT1cIjI1XCIgY2xhc3M9XCJsYmxcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKHBhcmVudEEsIDE4KSB9fTwvdGV4dD5cbiAgICAgIDxyZWN0IHg9XCIxOTBcIiB5PVwiNDRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LXdhcm5cIiAvPlxuICAgICAgPHRleHQgeD1cIjI2NFwiIHk9XCI2MVwiIGNsYXNzPVwibGJsXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhwYXJlbnRCLCAxOCkgfX08L3RleHQ+XG5cbiAgICAgIDwhLS0gQXJyb3cgdG8gY29udGV4dHVhbGl6ZWQgcHJldmlldyAtLT5cbiAgICAgIDx0ZXh0IHg9XCIzNTZcIiB5PVwiNDNcIiBjbGFzcz1cInN5bSBzeW0tb2tcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKHkjwvdGV4dD5cblxuICAgICAgPCEtLSBDb250ZXh0dWFsaXplZCB3aXRoIC8gKGNoaWxkIG9uIGxlZnQsIHBhcmVudCBvbiByaWdodCkgLS0+XG4gICAgICA8cmVjdCB4PVwiMzc0XCIgeT1cIjhcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LW9rLWZpbGxcIiAvPlxuICAgICAgPHRleHQgeD1cIjQ0OFwiIHk9XCIyNVwiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTcpIH19LzwvdGV4dD5cbiAgICAgIDxsaW5lIHgxPVwiNTIyXCIgeTE9XCIyMVwiIHgyPVwiNTQ0XCIgeTI9XCIyMVwiIGNsYXNzPVwibGluZSBsaW5lLW9rXCIgLz5cbiAgICAgIDxyZWN0IHg9XCI1NDRcIiB5PVwiOFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtb2tcIiAvPlxuICAgICAgPHRleHQgeD1cIjYxOFwiIHk9XCIyNVwiIGNsYXNzPVwibGJsXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhwYXJlbnRBLCAxOCkgfX08L3RleHQ+XG5cbiAgICAgIDxyZWN0IHg9XCIzNzRcIiB5PVwiNDRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LW9rLWZpbGxcIiAvPlxuICAgICAgPHRleHQgeD1cIjQ0OFwiIHk9XCI2MVwiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTcpIH19LzwvdGV4dD5cbiAgICAgIDxsaW5lIHgxPVwiNTIyXCIgeTE9XCI1N1wiIHgyPVwiNTQ0XCIgeTI9XCI1N1wiIGNsYXNzPVwibGluZSBsaW5lLW9rXCIgLz5cbiAgICAgIDxyZWN0IHg9XCI1NDRcIiB5PVwiNDRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LW9rXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCI2MThcIiB5PVwiNjFcIiBjbGFzcz1cImxibFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMocGFyZW50QiwgMTgpIH19PC90ZXh0PlxuICAgIDwvc3ZnPlxuXG4gICAgPCEtLSA0LiBQQVJUSUFMIFJPT1Q6IENhdGVnb3J5IHRvIFtSb290XSB2cyBDYXRlZ29yeSB0byBQYXJlbnQgLS0+XG4gICAgPHN2Z1xuICAgICAgdi1lbHNlLWlmPVwiaXNzdWUudHlwZSA9PT0gJ3BhcnRpYWxfcm9vdCdcIlxuICAgICAgY2xhc3M9XCJkaWFncmFtLXN2Z1wiXG4gICAgICB3aWR0aD1cIjcwNFwiXG4gICAgICBoZWlnaHQ9XCI2NlwiXG4gICAgICB2aWV3Qm94PVwiMCAwIDcwNCA2NlwiXG4gICAgPlxuICAgICAgPHJlY3QgeD1cIjEwXCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC13YXJuLWZpbGxcIiAvPlxuICAgICAgPHRleHQgeD1cIjg0XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG4gICAgICA8bGluZSB4MT1cIjE1OFwiIHkxPVwiMjdcIiB4Mj1cIjE4NFwiIHkyPVwiMjdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuIGxpbmUtZGFzaGVkXCIgLz5cbiAgICAgIDxyZWN0IHg9XCIxODRcIiB5PVwiMTRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LXdhcm4gbGluZS1kYXNoZWRcIiAvPlxuICAgICAgPHRleHQgeD1cIjI1OFwiIHk9XCIzMVwiIGNsYXNzPVwibGJsXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj5bUm9vdF08L3RleHQ+XG4gICAgICA8dGV4dCB4PVwiODRcIiB5PVwiNTVcIiBjbGFzcz1cImxibC14c1wiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgaXNzdWUuZGV0YWlscy5yb290Q291bnQgPz8gMCB9fcOXPC90ZXh0PlxuXG4gICAgICA8dGV4dCB4PVwiMzUyXCIgeT1cIjMyXCIgY2xhc3M9XCJzeW0gc3ltLXdhcm5cIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPi88L3RleHQ+XG5cbiAgICAgIDxyZWN0IHg9XCIzNzJcIiB5PVwiMTRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LXdhcm4tZmlsbFwiIC8+XG4gICAgICA8dGV4dCB4PVwiNDQ2XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG4gICAgICA8bGluZSB4MT1cIjUyMFwiIHkxPVwiMjdcIiB4Mj1cIjU0NlwiIHkyPVwiMjdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuXCIgLz5cbiAgICAgIDxyZWN0IHg9XCI1NDZcIiB5PVwiMTRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LXdhcm5cIiAvPlxuICAgICAgPHRleHQgeD1cIjYyMFwiIHk9XCIzMVwiIGNsYXNzPVwibGJsXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhwYXJlbnRBLCAxOCkgfX08L3RleHQ+XG4gICAgICA8dGV4dCB4PVwiNDQ2XCIgeT1cIjU1XCIgY2xhc3M9XCJsYmwteHNcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPlxuICAgICAgICB7eyAoaXNzdWUuZGV0YWlscy50b3RhbENvdW50ID8/IDApIC0gKGlzc3VlLmRldGFpbHMucm9vdENvdW50ID8/IDApIH19w5dcbiAgICAgIDwvdGV4dD5cbiAgICA8L3N2Zz5cblxuICAgIDwhLS0gNGIuIE1JU1NJTkcgREVTQ1JJUFRFTTogRW1wdHkgcXVvdGUgYm94IChsZWZ0KSBmZWVkaW5nIGxlYWYgY2F0ZWdvcnkgKHJpZ2h0KSAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnbWlzc2luZ19kZXNjcmlwdGVtJ1wiXG4gICAgICBjbGFzcz1cImRpYWdyYW0tc3ZnXCJcbiAgICAgIHdpZHRoPVwiMzgwXCJcbiAgICAgIGhlaWdodD1cIjU0XCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgMzgwIDU0XCJcbiAgICA+XG4gICAgICA8cmVjdCB4PVwiMTJcIiB5PVwiMTRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LXdhcm4gbGluZS1kYXNoZWRcIiAvPlxuICAgICAgPHRleHQgeD1cIjg2XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmxcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKAnCA/IOKAnSAoMCk8L3RleHQ+XG4gICAgICA8bGluZSB4MT1cIjE2MFwiIHkxPVwiMjdcIiB4Mj1cIjIyMFwiIHkyPVwiMjdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuIGxpbmUtZGFzaGVkXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIxOTBcIiB5PVwiMjFcIiBjbGFzcz1cImxibC14c1wiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+XG4gICAgICAgIHt7IGlzc3VlLmRldGFpbHMubWlzc2luZ0Rlc2NyaXB0ZW1Db3VudCA/PyAwIH19XG4gICAgICA8L3RleHQ+XG4gICAgICA8cmVjdCB4PVwiMjIwXCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC13YXJuLWZpbGxcIiAvPlxuICAgICAgPHRleHQgeD1cIjI5NFwiIHk9XCIzMVwiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTgpIH19PC90ZXh0PlxuICAgIDwvc3ZnPlxuXG4gICAgPCEtLSA1LiBEVUFMIFJPTEU6IENoaWxkcmVuIChsZWZ0KSB0byBDYXRlZ29yeSAocmlnaHQpIHZzIENhdGVnb3J5IChsZWFmKSAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnZHVhbF9yb2xlJ1wiXG4gICAgICBjbGFzcz1cImRpYWdyYW0tc3ZnXCJcbiAgICAgIHdpZHRoPVwiNDE2XCJcbiAgICAgIGhlaWdodD1cIjY2XCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgNDE2IDY2XCJcbiAgICA+XG4gICAgICA8cmVjdCB4PVwiMTBcIiB5PVwiMTBcIiB3aWR0aD1cIjIyXCIgaGVpZ2h0PVwiMTRcIiByeD1cIjNcIiBjbGFzcz1cImJveCBib3gtbXV0ZWRcIiAvPlxuICAgICAgPHJlY3QgeD1cIjEwXCIgeT1cIjMwXCIgd2lkdGg9XCIyMlwiIGhlaWdodD1cIjE0XCIgcng9XCIzXCIgY2xhc3M9XCJib3ggYm94LW11dGVkXCIgLz5cbiAgICAgIDxsaW5lIHgxPVwiMzJcIiB5MT1cIjE3XCIgeDI9XCI2MFwiIHkyPVwiMjdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuXCIgLz5cbiAgICAgIDxsaW5lIHgxPVwiMzJcIiB5MT1cIjM3XCIgeDI9XCI2MFwiIHkyPVwiMjdcIiBjbGFzcz1cImxpbmUgbGluZS13YXJuXCIgLz5cbiAgICAgIDxyZWN0IHg9XCI2MFwiIHk9XCIxNFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtd2Fybi1maWxsXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIxMzRcIiB5PVwiMzFcIiBjbGFzcz1cImxibCBsYmwtYm9sZFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMoZGlzcGxheU5hbWUsIDE4KSB9fTwvdGV4dD5cbiAgICAgIDx0ZXh0IHg9XCIxMzRcIiB5PVwiNTVcIiBjbGFzcz1cImxibC14c1wiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgaXNzdWUuZGV0YWlscy5pbnRlcm5hbENvdW50ID8/IDAgfX3DlzwvdGV4dD5cblxuICAgICAgPHRleHQgeD1cIjIzMlwiIHk9XCIzMlwiIGNsYXNzPVwic3ltIHN5bS13YXJuXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj4vPC90ZXh0PlxuXG4gICAgICA8cmVjdCB4PVwiMjU2XCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC13YXJuXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIzMzBcIiB5PVwiMzFcIiBjbGFzcz1cImxibCBsYmwtYm9sZFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMoZGlzcGxheU5hbWUsIDE4KSB9fTwvdGV4dD5cbiAgICAgIDx0ZXh0IHg9XCIzMzBcIiB5PVwiNTVcIiBjbGFzcz1cImxibC14c1wiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgaXNzdWUuZGV0YWlscy5sZWFmQ291bnQgPz8gMCB9fcOXIChsZWFmKTwvdGV4dD5cbiAgICA8L3N2Zz5cblxuICAgIDwhLS0gNi4gQ09MT1IgQ09ORkxJQ1Q6IHR3byBib3hlcyB3aXRoIGRpc3RpbmN0IGNvbG9ycyAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnY29sb3JfY29uZmxpY3QnXCJcbiAgICAgIGNsYXNzPVwiZGlhZ3JhbS1zdmdcIlxuICAgICAgd2lkdGg9XCIzNjRcIlxuICAgICAgaGVpZ2h0PVwiNTRcIlxuICAgICAgdmlld0JveD1cIjAgMCAzNjQgNTRcIlxuICAgID5cbiAgICAgIDxyZWN0XG4gICAgICAgIHg9XCIxMlwiXG4gICAgICAgIHk9XCIxNFwiXG4gICAgICAgIHdpZHRoPVwiMTQ4XCJcbiAgICAgICAgaGVpZ2h0PVwiMjZcIlxuICAgICAgICByeD1cIjRcIlxuICAgICAgICBjbGFzcz1cImJveCBib3gtd2FyblwiXG4gICAgICAgIDpzdHlsZT1cInsgZmlsbDogZmlyc3RDb2xvciB8fCAnI2ZmZmZmZicgfVwiXG4gICAgICAvPlxuICAgICAgPHRleHQgeD1cIjg2XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG4gICAgICA8dGV4dCB4PVwiMTgyXCIgeT1cIjMyXCIgY2xhc3M9XCJzeW0gc3ltLXdhcm5cIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKJoDwvdGV4dD5cbiAgICAgIDxyZWN0XG4gICAgICAgIHg9XCIyMDRcIlxuICAgICAgICB5PVwiMTRcIlxuICAgICAgICB3aWR0aD1cIjE0OFwiXG4gICAgICAgIGhlaWdodD1cIjI2XCJcbiAgICAgICAgcng9XCI0XCJcbiAgICAgICAgY2xhc3M9XCJib3ggYm94LXdhcm5cIlxuICAgICAgICA6c3R5bGU9XCJ7IGZpbGw6IHNlY29uZENvbG9yIHx8ICcjZmZmZmZmJyB9XCJcbiAgICAgIC8+XG4gICAgICA8dGV4dCB4PVwiMjc4XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lLCAxOCkgfX08L3RleHQ+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIDcuIE5FQVIgRFVQTElDQVRFOiBbQV0g4omIIFtCXSAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnbmVhcl9kdXBsaWNhdGUnXCJcbiAgICAgIGNsYXNzPVwiZGlhZ3JhbS1zdmdcIlxuICAgICAgd2lkdGg9XCIzNjRcIlxuICAgICAgaGVpZ2h0PVwiNTRcIlxuICAgICAgdmlld0JveD1cIjAgMCAzNjQgNTRcIlxuICAgID5cbiAgICAgIDxyZWN0IHg9XCIxMlwiIHk9XCIxNFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtaW5mby1maWxsXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCI4NlwiIHk9XCIzMVwiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTgpIH19PC90ZXh0PlxuICAgICAgPHRleHQgeD1cIjE4MlwiIHk9XCIzMlwiIGNsYXNzPVwic3ltIHN5bS1pbmZvXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj7iiYg8L3RleHQ+XG4gICAgICA8cmVjdCB4PVwiMjA0XCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1pbmZvIGxpbmUtZGFzaGVkXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIyNzhcIiB5PVwiMzFcIiBjbGFzcz1cImxibFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMoZmlyc3RQZWVyLCAxOCkgfX08L3RleHQ+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIDguIERFRkFVTFQgTkFNRTogW1NTQzU3XSAtPiBbUmVuYW1lXSAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnZGVmYXVsdF9uYW1lJ1wiXG4gICAgICBjbGFzcz1cImRpYWdyYW0tc3ZnXCJcbiAgICAgIHdpZHRoPVwiMzY0XCJcbiAgICAgIGhlaWdodD1cIjU0XCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgMzY0IDU0XCJcbiAgICA+XG4gICAgICA8cmVjdCB4PVwiMTJcIiB5PVwiMTRcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LWluZm8gbGluZS1kYXNoZWRcIiAvPlxuICAgICAgPHRleHQgeD1cIjg2XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmwgbGJsLWJvbGRcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPnt7IHRydW5jKGRpc3BsYXlOYW1lIHx8ICc/JywgMTgpIH19PC90ZXh0PlxuICAgICAgPHRleHQgeD1cIjE4MlwiIHk9XCIzMlwiIGNsYXNzPVwic3ltIHN5bS1pbmZvXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj7ihpI8L3RleHQ+XG4gICAgICA8cmVjdCB4PVwiMjA0XCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1va1wiIC8+XG4gICAgICA8dGV4dCB4PVwiMjc4XCIgeT1cIjMxXCIgY2xhc3M9XCJsYmxcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiPuKApjwvdGV4dD5cbiAgICA8L3N2Zz5cblxuICAgIDwhLS0gOS4gTk8gUEFSRU5UOiBjYXRlZ29yeSBvbiBsZWZ0IHdpdGggZGFzaGVkIGFycm93IHRvIG1pc3NpbmcgcGFyZW50IG9uIHJpZ2h0IC0tPlxuICAgIDxzdmdcbiAgICAgIHYtZWxzZS1pZj1cImlzc3VlLnR5cGUgPT09ICdub19wYXJlbnQnXCJcbiAgICAgIGNsYXNzPVwiZGlhZ3JhbS1zdmdcIlxuICAgICAgd2lkdGg9XCIzODBcIlxuICAgICAgaGVpZ2h0PVwiNTRcIlxuICAgICAgdmlld0JveD1cIjAgMCAzODAgNTRcIlxuICAgID5cbiAgICAgIDxyZWN0IHg9XCIxMlwiIHk9XCIxNFwiIHdpZHRoPVwiMTQ4XCIgaGVpZ2h0PVwiMjZcIiByeD1cIjRcIiBjbGFzcz1cImJveCBib3gtaW5mby1maWxsXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCI4NlwiIHk9XCIzMVwiIGNsYXNzPVwibGJsIGxibC1ib2xkXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIj57eyB0cnVuYyhkaXNwbGF5TmFtZSwgMTgpIH19PC90ZXh0PlxuICAgICAgPGxpbmUgeDE9XCIxNjBcIiB5MT1cIjI3XCIgeDI9XCIyMjBcIiB5Mj1cIjI3XCIgY2xhc3M9XCJsaW5lIGxpbmUtaW5mbyBsaW5lLWRhc2hlZFwiIC8+XG4gICAgICA8cmVjdCB4PVwiMjIwXCIgeT1cIjE0XCIgd2lkdGg9XCIxNDhcIiBoZWlnaHQ9XCIyNlwiIHJ4PVwiNFwiIGNsYXNzPVwiYm94IGJveC1pbmZvIGxpbmUtZGFzaGVkXCIgLz5cbiAgICAgIDx0ZXh0IHg9XCIyOTRcIiB5PVwiMzFcIiBjbGFzcz1cImxibFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+UGFyZW50ID88L3RleHQ+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIDEwLiBTSU5HTEVUT046IHNpbmdsZSBub3JtYWxpemVkIDE0OHgyNiBib3ggd2l0aCAxeCB1c2FnZSBiYWRnZSAtLT5cbiAgICA8c3ZnXG4gICAgICB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnc2luZ2xldG9uJ1wiXG4gICAgICBjbGFzcz1cImRpYWdyYW0tc3ZnXCJcbiAgICAgIHdpZHRoPVwiMTcyXCJcbiAgICAgIGhlaWdodD1cIjUwXCJcbiAgICAgIHZpZXdCb3g9XCIwIDAgMTcyIDUwXCJcbiAgICA+XG4gICAgICA8cmVjdCB4PVwiMTJcIiB5PVwiMTJcIiB3aWR0aD1cIjE0OFwiIGhlaWdodD1cIjI2XCIgcng9XCI0XCIgY2xhc3M9XCJib3ggYm94LWluZm8tZmlsbFwiIC8+XG4gICAgICA8dGV4dCB4PVwiODZcIiB5PVwiMjlcIiBjbGFzcz1cImxibCBsYmwtYm9sZFwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCI+e3sgdHJ1bmMoZGlzcGxheU5hbWUsIDE0KSB9fSAoMcOXKTwvdGV4dD5cbiAgICA8L3N2Zz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNJc3N1ZSB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdCdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljSXNzdWVEaWFncmFtJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBEaWFnbm9zdGljIGl0ZW0gdG8gdmlzdWFsaXplLiAqL1xuICBpc3N1ZTogU3luY2hyb25pY0lzc3VlXG4gIC8qKiBEaXNwbGF5IGxhYmVsIG9mIHRoZSBpbnNwZWN0ZWQgZ2VuZXJpYyBjYXRlZ29yeS4gKi9cbiAgZGlzcGxheU5hbWU6IHN0cmluZ1xufT4oKVxuXG5jb25zdCBjeWNsZUEgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5pc3N1ZS5kZXRhaWxzLmN5Y2xlUGF0aD8uWzBdID8/IHByb3BzLmRpc3BsYXlOYW1lKVxuY29uc3QgY3ljbGVCID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuaXNzdWUuZGV0YWlscy5jeWNsZVBhdGg/LlsxXSA/PyAn4oCmJylcbmNvbnN0IGZpcnN0QWJzVHlwZSA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmlzc3VlLmRldGFpbHMuYWJzdHJhY3Rpb25UeXBlcz8uWzBdID8/ICdnZW5lcmljJylcbmNvbnN0IHNlY29uZEFic1R5cGUgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5pc3N1ZS5kZXRhaWxzLmFic3RyYWN0aW9uVHlwZXM/LlsxXSA/PyAnc3BlY2lhbGl6YXRpb24nKVxuY29uc3QgcGFyZW50QSA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmlzc3VlLmRldGFpbHMucGFyZW50cz8uWzBdID8/ICdQYXJlbnQgMScpXG5jb25zdCBwYXJlbnRCID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuaXNzdWUuZGV0YWlscy5wYXJlbnRzPy5bMV0gPz8gJ1BhcmVudCAyJylcbmNvbnN0IGZpcnN0UGVlciA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmlzc3VlLmRldGFpbHMubmVhckR1cGxpY2F0ZVBlZXJzPy5bMF0gPz8gJ+KApicpXG5jb25zdCBmaXJzdENvbG9yID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuaXNzdWUuZGV0YWlscy5jb2xvcnM/LlswXSA/PyAnJylcbmNvbnN0IHNlY29uZENvbG9yID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuaXNzdWUuZGV0YWlscy5jb2xvcnM/LlsxXSA/PyAnJylcblxuZnVuY3Rpb24gdHlwZVN5bWJvbCAoYWJzVHlwZTogc3RyaW5nKTogc3RyaW5nIHtcbiAgaWYgKGFic1R5cGUgPT09ICdhZ2dyZWdhdGlvbicpIHJldHVybiAn4peKJ1xuICBpZiAoYWJzVHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJykgcmV0dXJuICfilrMnXG4gIHJldHVybiAnPydcbn1cblxuZnVuY3Rpb24gdHJ1bmMgKHRleHQ6IHN0cmluZywgbWF4TGVuOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoIXRleHQpIHJldHVybiAnJ1xuICByZXR1cm4gdGV4dC5sZW5ndGggPiBtYXhMZW4gPyBgJHt0ZXh0LnNsaWNlKDAsIG1heExlbiAtIDEpfeKApmAgOiB0ZXh0XG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5pc3N1ZS12aXN1YWwtZGlhZ3JhbSB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC43OCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTUsIDIzLCA0MiwgMC4xKTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBwYWRkaW5nOiA0cHggNnB4O1xuICBtYXJnaW4tdG9wOiA2cHg7XG4gIHdpZHRoOiBmaXQtY29udGVudDtcbiAgbWF4LXdpZHRoOiAxMDAlO1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuXG4uZGlhZ3JhbS1zdmcge1xuICBkaXNwbGF5OiBibG9jaztcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5ib3gge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2Utd2lkdGg6IDEuNDtcbn1cblxuLmJveC1lcnJvciB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbiAgZmlsbDogI2ZmZjVmNTtcbn1cblxuLmJveC13YXJuIHtcbiAgc3Ryb2tlOiAjZDk3NzA2O1xuICBmaWxsOiAjZmZmZmZmO1xufVxuXG4uYm94LXdhcm4tZmlsbCB7XG4gIHN0cm9rZTogI2Q5NzcwNjtcbiAgZmlsbDogI2ZlZjNjNztcbn1cblxuLmJveC1pbmZvIHtcbiAgc3Ryb2tlOiAjMDI4NGM3O1xuICBmaWxsOiAjZmZmZmZmO1xufVxuXG4uYm94LWluZm8tZmlsbCB7XG4gIHN0cm9rZTogIzAyODRjNztcbiAgZmlsbDogI2UwZjJmZTtcbn1cblxuLmJveC1vayB7XG4gIHN0cm9rZTogIzE2YTM0YTtcbiAgZmlsbDogI2ZmZmZmZjtcbn1cblxuLmJveC1vay1maWxsIHtcbiAgc3Ryb2tlOiAjMTZhMzRhO1xuICBmaWxsOiAjZGNmY2U3O1xufVxuXG4uYm94LW11dGVkIHtcbiAgc3Ryb2tlOiAjOTRhM2I4O1xuICBmaWxsOiAjZjhmYWZjO1xufVxuXG4ubGluZSB7XG4gIGZpbGw6IG5vbmU7XG4gIHN0cm9rZS13aWR0aDogMS41O1xufVxuXG4ubGluZS1lcnJvciB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbn1cblxuLmxpbmUtd2FybiB7XG4gIHN0cm9rZTogI2Q5NzcwNjtcbn1cblxuLmxpbmUtaW5mbyB7XG4gIHN0cm9rZTogIzAyODRjNztcbn1cblxuLmxpbmUtb2sge1xuICBzdHJva2U6ICMxNmEzNGE7XG59XG5cbi5saW5lLWRhc2hlZCB7XG4gIHN0cm9rZS1kYXNoYXJyYXk6IDQgMztcbn1cblxuLmFycm93LWVycm9yIHtcbiAgZmlsbDogI2RjMjYyNjtcbn1cblxuLmxibCB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZmlsbDogIzFlMjkzYjtcbn1cblxuLmxibC1zbSB7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgZmlsbDogIzFlMjkzYjtcbn1cblxuLmxibC14cyB7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGZpbGw6ICM2NDc0OGI7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi5sYmwtYm9sZCB7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi5zeW0ge1xuICBmb250LXNpemU6IDEzcHg7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG59XG5cbi5zeW0tZXJyb3Ige1xuICBmaWxsOiAjZGMyNjI2O1xufVxuXG4uc3ltLXdhcm4ge1xuICBmaWxsOiAjZDk3NzA2O1xufVxuXG4uc3ltLWluZm8ge1xuICBmaWxsOiAjMDI4NGM3O1xufVxuXG4uc3ltLW9rIHtcbiAgZmlsbDogIzE2YTM0YTtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBSZXVzYWJsZSBTVkcgcmVuZGVyZXIgb2YgYSBtb21lbnQncyBDT01QTEVURSBTcGVjaWZpYyBTeW5jaHJvbmljIE1vZGVsOlxuICAgIC0gVW5pZm9ybSBmaXhlZCBwaXhlbCBub2RlIHNpemluZyBhY3Jvc3MgYWxsIG1vbWVudHMgKG5vIHZpZXdCb3ggZGlzdG9ydGlvbilcbiAgICAtIE9yaWVudGVkIExlYXZlcyAobGVmdCkgdG8gUm9vdHMgKHJpZ2h0KSB0byBtYXRjaCDOvFBNVCdzIGhvcml6b250YWxcbiAgICAgIHN5bmNocm9uaWMgZ3JhbW1hciAoTGVhZiDihpIgRGltZW5zaW9uIOKGkiBSb290KVxuICAgIC0gSG92ZXJpbmcgYW55IG5vZGUgcmV2ZWFscyBpdHMgdmVyYmF0aW0gZGVzY3JpcHRlbXMgaW4gYW4gaW5saW5lIHRvb2x0aXBcbiAgICAtIFdoZW4gdGhlIGhpZ2hsaWdodGVkIGluc3RhbmNlIGlzIG5vdCBhIHJvb3QsIGV4cG9zZXMgYSBkaXJlY3QgcHJvbW90ZS10by1yb290XG4gICAgICBhY3Rpb24gYnV0dG9uIHJpZ2h0IG9uIHRoZSBoaWdobGlnaHRlZCBjYXRlZ29yeSBub2RlXG4gIC0tPlxuICA8ZGl2XG4gICAgdi1pZj1cImxheW91dE5vZGVzLmxlbmd0aFwiXG4gICAgcmVmPVwid3JhcHBlclJlZlwiXG4gICAgY2xhc3M9XCJtb21lbnQtbW9kZWwtZ3JhcGgtd3JhcHBlclwiXG4gICAgQG1vdXNlbGVhdmU9XCJob3ZlcmVkTm9kZSA9IG51bGxcIlxuICA+XG4gICAgPHN2Z1xuICAgICAgY2xhc3M9XCJtb21lbnQtbW9kZWwtZ3JhcGgtc3ZnXCJcbiAgICAgIDp3aWR0aD1cInN2Z1dpZHRoXCJcbiAgICAgIDpoZWlnaHQ9XCJzdmdIZWlnaHRcIlxuICAgICAgOnZpZXdCb3g9XCJgMCAwICR7c3ZnV2lkdGh9ICR7c3ZnSGVpZ2h0fWBcIlxuICAgICAgcm9sZT1cImltZ1wiXG4gICAgPlxuICAgICAgPCEtLSBTVkcgUmVsYXRpb25zOiBDaGlsZChyZW4pIChsZWZ0KSAtPiBQYXJlbnQgKHJpZ2h0KSBpbiBVTUwgb3IgSGlzdG9yaWMgbm90YXRpb24gLS0+XG4gICAgICA8ZyB2LWZvcj1cInJlbCBpbiBsYXlvdXRSZWxhdGlvbnNcIiA6a2V5PVwicmVsLmlkXCI+XG4gICAgICAgIDxwYXRoXG4gICAgICAgICAgdi1mb3I9XCIoc2VnLCBzaSkgaW4gcmVsLnBhdGhzXCJcbiAgICAgICAgICA6a2V5PVwiYHAtJHtzaX1gXCJcbiAgICAgICAgICA6ZD1cInNlZy5kXCJcbiAgICAgICAgICBjbGFzcz1cIm1ncmFwaC1lZGdlXCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7ICdlZGdlLWFjdGl2ZSc6IHNlZy5hY3RpdmUgfVwiXG4gICAgICAgIC8+XG4gICAgICAgIDxwb2x5Z29uXG4gICAgICAgICAgdi1mb3I9XCIobWssIG1pKSBpbiByZWwubWFya2Vyc1wiXG4gICAgICAgICAgOmtleT1cImBtLSR7bWl9YFwiXG4gICAgICAgICAgOnBvaW50cz1cIm1rLnBvaW50c1wiXG4gICAgICAgICAgOmNsYXNzPVwiW1xuICAgICAgICAgICAgbWsua2luZCA9PT0gJ3NvbGlkLXRyaWFuZ2xlJyA/ICdtZ3JhcGgtbWFya2VyLXNvbGlkJyA6ICdtZ3JhcGgtbWFya2VyLWhvbGxvdycsXG4gICAgICAgICAgICB7ICdtYXJrZXItYWN0aXZlJzogbWsuYWN0aXZlIH1cbiAgICAgICAgICBdXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZz5cblxuICAgICAgPCEtLSBOb2RlcyAtLT5cbiAgICAgIDxnXG4gICAgICAgIHYtZm9yPVwibm9kZSBpbiBsYXlvdXROb2Rlc1wiXG4gICAgICAgIDprZXk9XCJub2RlLmlkXCJcbiAgICAgICAgY2xhc3M9XCJtZ3JhcGgtbm9kZVwiXG4gICAgICAgIDpjbGFzcz1cInsgJ2lzLWhpZ2hsaWdodGVkJzogbm9kZS5pc0hpZ2hsaWdodGVkIH1cIlxuICAgICAgICBAY2xpY2s9XCJob3ZlcmVkTm9kZSA9IG51bGw7IGVtaXQoJ3NlbGVjdENhdGVnb3J5Jywgbm9kZS5nZW5lcmljS2V5KVwiXG4gICAgICAgIEBtb3VzZWVudGVyPVwib25Ib3Zlck5vZGUoJGV2ZW50LCBub2RlKVwiXG4gICAgICAgIEBtb3VzZW1vdmU9XCJvbk1vdmVIb3ZlcigkZXZlbnQpXCJcbiAgICAgICAgQG1vdXNlbGVhdmU9XCJob3ZlcmVkTm9kZSA9IG51bGxcIlxuICAgICAgPlxuICAgICAgICA8cmVjdFxuICAgICAgICAgIDp4PVwibm9kZS54XCJcbiAgICAgICAgICA6eT1cIm5vZGUueVwiXG4gICAgICAgICAgOndpZHRoPVwibm9kZVdcIlxuICAgICAgICAgIDpoZWlnaHQ9XCJub2RlSFwiXG4gICAgICAgICAgcng9XCI0XCJcbiAgICAgICAgICBjbGFzcz1cIm1ncmFwaC1yZWN0XCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICAncmVjdC1oaWdobGlnaHRlZCc6IG5vZGUuaXNIaWdobGlnaHRlZCxcbiAgICAgICAgICAgICdyZWN0LW5vLWRlc2MnOiBub2RlLmlzTGVhZiAmJiBub2RlLmRlc2NyaXB0ZW1zLmxlbmd0aCA9PT0gMCAmJiAhbm9kZS5pc0hpZ2hsaWdodGVkXG4gICAgICAgICAgfVwiXG4gICAgICAgICAgOnN0eWxlPVwiIW5vZGUuaXNIaWdobGlnaHRlZCAmJiBub2RlLmNvbG9yID8geyBmaWxsOiBub2RlLmNvbG9yIH0gOiB1bmRlZmluZWRcIlxuICAgICAgICAvPlxuICAgICAgICA8dGV4dFxuICAgICAgICAgIDp4PVwibm9kZS54ICsgOFwiXG4gICAgICAgICAgOnk9XCJub2RlLnkgKyBub2RlSCAvIDIgKyA0XCJcbiAgICAgICAgICBjbGFzcz1cIm1ncmFwaC1sYWJlbFwiXG4gICAgICAgICAgOmNsYXNzPVwieyAnbGFiZWwtaGlnaGxpZ2h0ZWQnOiBub2RlLmlzSGlnaGxpZ2h0ZWQgfVwiXG4gICAgICAgID5cbiAgICAgICAgICB7eyB0cnVuY2F0ZShub2RlLm5hbWUsIDE2KSB9fVxuICAgICAgICA8L3RleHQ+XG4gICAgICAgIDx0ZXh0XG4gICAgICAgICAgdi1pZj1cIm5vZGUuZGVzY3JpcHRlbXMubGVuZ3RoID4gMFwiXG4gICAgICAgICAgOng9XCJub2RlLnggKyBub2RlVyAtIDZcIlxuICAgICAgICAgIDp5PVwibm9kZS55ICsgbm9kZUggLyAyICsgMy41XCJcbiAgICAgICAgICBjbGFzcz1cIm1ncmFwaC1kZXNjLWJhZGdlXCJcbiAgICAgICAgICB0ZXh0LWFuY2hvcj1cImVuZFwiXG4gICAgICAgID5cbiAgICAgICAgICDigJx7eyBub2RlLmRlc2NyaXB0ZW1zLmxlbmd0aCB9feKAnVxuICAgICAgICA8L3RleHQ+XG4gICAgICA8L2c+XG4gICAgPC9zdmc+XG5cbiAgICA8IS0tIFJpY2ggSG92ZXIgVG9vbHRpcCBzaG93aW5nIHRoZSBub2RlJ3MgdmVyYmF0aW0gZGVzY3JpcHRlbXMgLS0+XG4gICAgPFRlbGVwb3J0IHRvPVwiYm9keVwiPlxuICAgICAgPGRpdlxuICAgICAgICB2LWlmPVwiaG92ZXJlZE5vZGVcIlxuICAgICAgICBjbGFzcz1cIm1ncmFwaC1mbG9hdGluZy10b29sdGlwXCJcbiAgICAgICAgOnN0eWxlPVwieyBsZWZ0OiBgJHt0b29sdGlwUG9zLnh9cHhgLCB0b3A6IGAke3Rvb2x0aXBQb3MueX1weGAgfVwiXG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sdGlwLWhlYWRlciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLWd1dHRlci14c1wiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC13ZWlnaHQtYm9sZFwiPnt7IGhvdmVyZWROb2RlLm5hbWUgfX08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0b29sdGlwLWNvdW50XCI+XG4gICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kZXNjcmlwdGVtc0NvdW50JywgeyBjb3VudDogaG92ZXJlZE5vZGUuZGVzY3JpcHRlbXMubGVuZ3RoIH0pIH19XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiB2LWlmPVwiaG92ZXJlZE5vZGUuZGVzY3JpcHRlbXMubGVuZ3RoXCIgY2xhc3M9XCJ0b29sdGlwLXF1b3RlcyBxLW10LXhzXCI+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgdi1mb3I9XCIocXVvdGUsIGlkeCkgaW4gaG92ZXJlZE5vZGUuZGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgOmtleT1cImlkeFwiXG4gICAgICAgICAgICBjbGFzcz1cInRvb2x0aXAtcXVvdGVcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIOKAnHt7IHF1b3RlIH194oCdXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHYtZWxzZSBjbGFzcz1cInRvb2x0aXAtZW1wdHkgcS1tdC14c1wiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm5vRGVzY3JpcHRlbXNPbkluc3RhbmNlJykgfX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L1RlbGVwb3J0PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgbmV4dFRpY2ssIG9uTW91bnRlZCwgcmVhY3RpdmUsIHJlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IGZyb20gJ3N0b3Jlcy9tb2RlbHMvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB0eXBlIHsgUmF3U3NjUmVjb3JkIH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvc3luY2hyb25pY0F1ZGl0J1xuaW1wb3J0IHsgYnVpbGRNYXJrZXJHZW9tZXRyeSB9IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvZWRnZUdlb21ldHJ5J1xuaW1wb3J0IHR5cGUgeyBNYXJrZXJLaW5kLCBTeW5jaHJvbmljTm90YXRpb24gfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuXG5pbnRlcmZhY2UgVHJlZU5vZGUge1xuICBpZDogc3RyaW5nXG4gIG5hbWU6IHN0cmluZ1xuICBnZW5lcmljS2V5OiBzdHJpbmdcbiAgY29sb3I6IHN0cmluZ1xuICBhYnN0cmFjdGlvblR5cGU6IHN0cmluZ1xuICBpc1Jvb3Q6IGJvb2xlYW5cbiAgaXNMZWFmOiBib29sZWFuXG4gIGRlc2NyaXB0ZW1zOiBzdHJpbmdbXVxuICBjaGlsZHJlbjogVHJlZU5vZGVbXVxufVxuXG5pbnRlcmZhY2UgUG9zaXRpb25lZE5vZGUge1xuICBpZDogc3RyaW5nXG4gIG5hbWU6IHN0cmluZ1xuICBnZW5lcmljS2V5OiBzdHJpbmdcbiAgY29sb3I6IHN0cmluZ1xuICBpc0xlYWY6IGJvb2xlYW5cbiAgZGVzY3JpcHRlbXM6IHN0cmluZ1tdXG4gIGlzSGlnaGxpZ2h0ZWQ6IGJvb2xlYW5cbiAgeDogbnVtYmVyXG4gIHk6IG51bWJlclxufVxuXG5pbnRlcmZhY2UgUmVuZGVyZWRSZWxhdGlvbkdyb3VwIHtcbiAgaWQ6IHN0cmluZ1xuICBwYXRoczogQXJyYXk8eyBkOiBzdHJpbmc7IGFjdGl2ZTogYm9vbGVhbiB9PlxuICBtYXJrZXJzOiBBcnJheTx7IGtpbmQ6IE1hcmtlcktpbmQ7IHBvaW50czogc3RyaW5nOyBhY3RpdmU6IGJvb2xlYW4gfT5cbn1cblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljTW9tZW50TW9kZWxHcmFwaCdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPHtcbiAgLyoqIFNwZWNpZmljU3luY2hyb25pY01vZGVsIElEIHdob3NlIGNvbXBsZXRlIHRyZWUgc2hvdWxkIGJlIHJlbmRlcmVkLiAqL1xuICBtb2RlbElkOiBzdHJpbmdcbiAgLyoqIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IElEIHRvIHZpc3VhbGx5IGhpZ2hsaWdodCBpbnNpZGUgdGhlIGdyYXBoLiAqL1xuICBoaWdobGlnaHRlZFNzY0lkOiBzdHJpbmdcbiAgLyoqIE9wdGlvbmFsIGludGVydmlldyBJRCB1c2VkIHRvIHNsaWNlIHZlcmJhdGltIGRlc2NyaXB0ZW1zIGZvciBub2RlIHRvb2x0aXBzLiAqL1xuICBpbnRlcnZpZXdJZD86IHN0cmluZ1xuICAvKipcbiAgICogT3B0aW9uYWwgcHJlLWxvYWRlZCBmbGF0IHJlY29yZHMgZm9yIHRoaXMgbW9kZWwgKGZyb20gYHVzZVN5bmNocm9uaWNBdWRpdERhdGFgKS5cbiAgICogV2hlbiBwcm92aWRlZCwgYnVpbGRzIHRoZSBlbnRpcmUgZ3JhcGggaW4tbWVtb3J5IHdpdGggWkVSTyBQaW5pYSBPUk0gcXVlcmllcy5cbiAgICovXG4gIG1vZGVsUmVjb3Jkcz86IFJhd1NzY1JlY29yZFtdIHwgdW5kZWZpbmVkXG4gIC8qKiBBY3RpdmUgU1ZHIHJlbGF0aW9uIG5vdGF0aW9uIChVTUwgdnMgSGlzdG9yaWMpLiAqL1xuICBub3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvblxufT4oKSwge1xuICBpbnRlcnZpZXdJZDogJycsXG4gIG1vZGVsUmVjb3JkczogdW5kZWZpbmVkLFxuICBub3RhdGlvbjogJ3VtbCdcbn0pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAnc2VsZWN0Q2F0ZWdvcnknLCBnZW5lcmljS2V5OiBzdHJpbmcpOiB2b2lkXG59PigpXG5cbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCB3cmFwcGVyUmVmID0gcmVmPEhUTUxFbGVtZW50IHwgbnVsbD4obnVsbClcbmNvbnN0IGhvdmVyZWROb2RlID0gcmVmPFBvc2l0aW9uZWROb2RlIHwgbnVsbD4obnVsbClcbmNvbnN0IHRvb2x0aXBQb3MgPSByZWFjdGl2ZSh7IHg6IDAsIHk6IDAgfSlcblxuLy8gVW5pZm9ybSBmaXhlZCBwaXhlbCBub2RlIHNpemluZyBhY3Jvc3MgYWxsIG1vbWVudHNcbmNvbnN0IG5vZGVXID0gMTQ4XG5jb25zdCBub2RlSCA9IDI2XG5jb25zdCBjb2xHYXAgPSA0NlxuY29uc3Qgcm93R2FwID0gOFxuY29uc3QgcGFkWCA9IDEwXG5jb25zdCBwYWRZID0gMTBcblxuZnVuY3Rpb24gcmVzb2x2ZUtleSAoXG4gIHNzYzogU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksXG4gIGJ5SWQ6IE1hcDxzdHJpbmcsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5PlxuKTogc3RyaW5nIHtcbiAgY29uc3QgbmFtZSA9IHNzYy5uYW1lIHx8ICcnXG4gIGlmIChuYW1lLmVuZHNXaXRoKFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LkNPTlRFWFRfTUFSS0VSKSAmJiBzc2MucGFyZW50SWQpIHtcbiAgICBjb25zdCBwYXJlbnQgPSBieUlkLmdldChzc2MucGFyZW50SWQpXG4gICAgaWYgKHBhcmVudCkgcmV0dXJuIGAke25hbWV9JHtwYXJlbnQubmFtZX1gXG4gIH1cbiAgcmV0dXJuIG5hbWVcbn1cblxuY29uc3QgZ3JhcGhMYXlvdXQgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGlmICghcHJvcHMubW9kZWxJZCkge1xuICAgIHJldHVybiB7IG5vZGVzOiBbXSBhcyBQb3NpdGlvbmVkTm9kZVtdLCByZWxhdGlvbnM6IFtdIGFzIFJlbmRlcmVkUmVsYXRpb25Hcm91cFtdLCB3aWR0aDogMzIwLCBoZWlnaHQ6IDYwIH1cbiAgfVxuXG4gIGxldCByb290czogVHJlZU5vZGVbXSA9IFtdXG4gIGxldCBtYXhEZXB0aCA9IDBcblxuICBpZiAocHJvcHMubW9kZWxSZWNvcmRzICYmIHByb3BzLm1vZGVsUmVjb3Jkcy5sZW5ndGggPiAwKSB7XG4gICAgLy8gRmFzdCBwYXRoOiAwIFBpbmlhIE9STSBxdWVyaWVzIOKAlCBhc3NlbWJsZSBkaXJlY3RseSBmcm9tIHByZS1pbmRleGVkIGF1ZGl0IHJlY29yZHNcbiAgICBjb25zdCBieUlkID0gbmV3IE1hcDxzdHJpbmcsIFJhd1NzY1JlY29yZD4oKVxuICAgIGNvbnN0IGNoaWxkcmVuTWFwID0gbmV3IE1hcDxzdHJpbmcsIFJhd1NzY1JlY29yZFtdPigpXG4gICAgZm9yIChjb25zdCByZWMgb2YgcHJvcHMubW9kZWxSZWNvcmRzKSB7XG4gICAgICBieUlkLnNldChyZWMuaWQsIHJlYylcbiAgICAgIGlmIChyZWMucGFyZW50SWQpIHtcbiAgICAgICAgY29uc3QgbGlzdCA9IGNoaWxkcmVuTWFwLmdldChyZWMucGFyZW50SWQpXG4gICAgICAgIGlmIChsaXN0KSBsaXN0LnB1c2gocmVjKVxuICAgICAgICBlbHNlIGNoaWxkcmVuTWFwLnNldChyZWMucGFyZW50SWQsIFtyZWNdKVxuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IGxpc3Qgb2YgY2hpbGRyZW5NYXAudmFsdWVzKCkpIHtcbiAgICAgIGxpc3Quc29ydCgoYSwgYikgPT4gKGEuY2hpbGRJbmRleCA/PyAwKSAtIChiLmNoaWxkSW5kZXggPz8gMCkpXG4gICAgfVxuXG4gICAgY29uc3Qgcm9vdFJlY3MgPSBwcm9wcy5tb2RlbFJlY29yZHNcbiAgICAgIC5maWx0ZXIoKHIpID0+ICFyLnBhcmVudElkIHx8ICFieUlkLmhhcyhyLnBhcmVudElkKSlcbiAgICAgIC5zb3J0KChhLCBiKSA9PiAoYS5jaGlsZEluZGV4ID8/IDApIC0gKGIuY2hpbGRJbmRleCA/PyAwKSlcblxuICAgIGNvbnN0IHZpc2l0ZWQgPSBuZXcgU2V0PHN0cmluZz4oKVxuICAgIGNvbnN0IGJ1aWxkRnJvbVJlYyA9IChyZWM6IFJhd1NzY1JlY29yZCwgZGVwdGg6IG51bWJlcik6IFRyZWVOb2RlID0+IHtcbiAgICAgIHZpc2l0ZWQuYWRkKHJlYy5pZClcbiAgICAgIGlmIChkZXB0aCA+IG1heERlcHRoKSBtYXhEZXB0aCA9IGRlcHRoXG4gICAgICBjb25zdCBraWRzID0gKGNoaWxkcmVuTWFwLmdldChyZWMuaWQpID8/IFtdKVxuICAgICAgICAuZmlsdGVyKChjaCkgPT4gIXZpc2l0ZWQuaGFzKGNoLmlkKSlcbiAgICAgICAgLm1hcCgoY2gpID0+IGJ1aWxkRnJvbVJlYyhjaCwgZGVwdGggKyAxKSlcblxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6IHJlYy5pZCxcbiAgICAgICAgbmFtZTogcmVjLnJhd05hbWUgfHwgJycsXG4gICAgICAgIGdlbmVyaWNLZXk6IHJlYy5nZW5lcmljTmFtZSxcbiAgICAgICAgY29sb3I6IHJlYy5jb2xvciB8fCAnJyxcbiAgICAgICAgYWJzdHJhY3Rpb25UeXBlOiByZWMuYWJzdHJhY3Rpb25UeXBlIHx8ICcnLFxuICAgICAgICBpc1Jvb3Q6IHJlYy5pc1Jvb3RJbnN0YW5jZSxcbiAgICAgICAgaXNMZWFmOiBraWRzLmxlbmd0aCA9PT0gMCxcbiAgICAgICAgZGVzY3JpcHRlbXM6IHJlYy5kZXNjcmlwdGVtcy5tYXAoKGQpID0+IGQudGV4dCksXG4gICAgICAgIGNoaWxkcmVuOiBraWRzXG4gICAgICB9XG4gICAgfVxuXG4gICAgcm9vdHMgPSByb290UmVjcy5maWx0ZXIoKHIpID0+ICF2aXNpdGVkLmhhcyhyLmlkKSkubWFwKChyKSA9PiBidWlsZEZyb21SZWMociwgMCkpXG4gIH0gZWxzZSB7XG4gICAgLy8gRmFsbGJhY2sgcGF0aCB3aGVuIHJlbmRlcmVkIHN0YW5kYWxvbmUgd2l0aG91dCBwcmUtbG9hZGVkIGBtb2RlbFJlY29yZHNgXG4gICAgY29uc3QgYWxsID0gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcmllc0J5TW9kZWwocHJvcHMubW9kZWxJZClcbiAgICBpZiAoIWFsbC5sZW5ndGgpIHtcbiAgICAgIHJldHVybiB7IG5vZGVzOiBbXSBhcyBQb3NpdGlvbmVkTm9kZVtdLCByZWxhdGlvbnM6IFtdIGFzIFJlbmRlcmVkUmVsYXRpb25Hcm91cFtdLCB3aWR0aDogMzIwLCBoZWlnaHQ6IDYwIH1cbiAgICB9XG5cbiAgICBjb25zdCBpbnRlcnZpZXcgPSBwcm9wcy5pbnRlcnZpZXdJZCA/IHN0b3JlLmdldEludGVydmlldyhwcm9wcy5pbnRlcnZpZXdJZCkgOiBudWxsXG4gICAgY29uc3QgaW50ZXJ2aWV3VGV4dCA9IGludGVydmlldz8udGV4dCA/PyAnJ1xuXG4gICAgY29uc3QgYnlJZCA9IG5ldyBNYXA8c3RyaW5nLCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeT4oKVxuICAgIGNvbnN0IGNoaWxkcmVuTWFwID0gbmV3IE1hcDxzdHJpbmcsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5W10+KClcbiAgICBmb3IgKGNvbnN0IHNzYyBvZiBhbGwpIHtcbiAgICAgIGJ5SWQuc2V0KHNzYy5pZCwgc3NjKVxuICAgICAgaWYgKHNzYy5wYXJlbnRJZCkge1xuICAgICAgICBjb25zdCBsaXN0ID0gY2hpbGRyZW5NYXAuZ2V0KHNzYy5wYXJlbnRJZClcbiAgICAgICAgaWYgKGxpc3QpIGxpc3QucHVzaChzc2MpXG4gICAgICAgIGVsc2UgY2hpbGRyZW5NYXAuc2V0KHNzYy5wYXJlbnRJZCwgW3NzY10pXG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgbGlzdCBvZiBjaGlsZHJlbk1hcC52YWx1ZXMoKSkge1xuICAgICAgbGlzdC5zb3J0KChhLCBiKSA9PiAoYS5jaGlsZEluZGV4ID8/IDApIC0gKGIuY2hpbGRJbmRleCA/PyAwKSlcbiAgICB9XG5cbiAgICBjb25zdCByb290U3NjcyA9IGFsbFxuICAgICAgLmZpbHRlcigocykgPT4gIXMucGFyZW50SWQgfHwgIWJ5SWQuaGFzKHMucGFyZW50SWQpKVxuICAgICAgLnNvcnQoKGEsIGIpID0+IChhLmNoaWxkSW5kZXggPz8gMCkgLSAoYi5jaGlsZEluZGV4ID8/IDApKVxuXG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gICAgY29uc3QgYnVpbGROb2RlID0gKHNzYzogU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksIGRlcHRoOiBudW1iZXIpOiBUcmVlTm9kZSA9PiB7XG4gICAgICB2aXNpdGVkLmFkZChzc2MuaWQpXG4gICAgICBpZiAoZGVwdGggPiBtYXhEZXB0aCkgbWF4RGVwdGggPSBkZXB0aFxuICAgICAgY29uc3QgZnVsbCA9IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KHNzYy5pZClcbiAgICAgIGNvbnN0IHJhd0Rlc2NzID0gZnVsbD8uanVzdGlmaWNhdGlvbj8uZGVzY3JpcHRlbXMgPz8gW11cbiAgICAgIGNvbnN0IGRlc2NyaXB0ZW1zID0gcmF3RGVzY3NcbiAgICAgICAgLm1hcCgoZCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHNsaWNlZCA9IGludGVydmlld1RleHRcbiAgICAgICAgICAgID8gaW50ZXJ2aWV3VGV4dC5zbGljZShkLnN0YXJ0SW5kZXgsIGQuZW5kSW5kZXgpLnRyaW0oKVxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIGNvbnN0IGZhbGxiYWNrID0gZC50ZXh0ICYmICEvXlxcW1xcZCstXFxkK1xcXSQvLnRlc3QoZC50ZXh0KSA/IGQudGV4dC50cmltKCkgOiAnJ1xuICAgICAgICAgIHJldHVybiBzbGljZWQgfHwgZmFsbGJhY2sgfHwgZC50ZXh0IHx8ICcnXG4gICAgICAgIH0pXG4gICAgICAgIC5maWx0ZXIoQm9vbGVhbilcblxuICAgICAgY29uc3Qga2lkcyA9IChjaGlsZHJlbk1hcC5nZXQoc3NjLmlkKSA/PyBbXSlcbiAgICAgICAgLmZpbHRlcigoY2gpID0+ICF2aXNpdGVkLmhhcyhjaC5pZCkpXG4gICAgICAgIC5tYXAoKGNoKSA9PiBidWlsZE5vZGUoY2gsIGRlcHRoICsgMSkpXG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiBzc2MuaWQsXG4gICAgICAgIG5hbWU6IHNzYy5uYW1lIHx8ICcnLFxuICAgICAgICBnZW5lcmljS2V5OiByZXNvbHZlS2V5KHNzYywgYnlJZCksXG4gICAgICAgIGNvbG9yOiBzc2MuY29sb3IgfHwgJycsXG4gICAgICAgIGFic3RyYWN0aW9uVHlwZTogc3NjLmFic3RyYWN0aW9uVHlwZSB8fCAnJyxcbiAgICAgICAgaXNSb290OiAhc3NjLnBhcmVudElkLFxuICAgICAgICBpc0xlYWY6IGtpZHMubGVuZ3RoID09PSAwLFxuICAgICAgICBkZXNjcmlwdGVtcyxcbiAgICAgICAgY2hpbGRyZW46IGtpZHNcbiAgICAgIH1cbiAgICB9XG5cbiAgICByb290cyA9IHJvb3RTc2NzLmZpbHRlcigocikgPT4gIXZpc2l0ZWQuaGFzKHIuaWQpKS5tYXAoKHIpID0+IGJ1aWxkTm9kZShyLCAwKSlcbiAgfVxuXG4gIC8vIExlYWYtdG8tUm9vdCBob3Jpem9udGFsIGxheW91dDogZGVlcGVzdCBsZWF2ZXMgb24gdGhlIExFRlQsIHJvb3RzIG9uIHRoZSBSSUdIVFxuICBjb25zdCBub2RlczogUG9zaXRpb25lZE5vZGVbXSA9IFtdXG4gIGNvbnN0IHJlbGF0aW9uczogUmVuZGVyZWRSZWxhdGlvbkdyb3VwW10gPSBbXVxuICBjb25zdCBhY3RpdmVOb3RhdGlvbjogU3luY2hyb25pY05vdGF0aW9uID0gcHJvcHMubm90YXRpb24gPz8gJ3VtbCdcbiAgbGV0IG5leHRSb3cgPSAwXG5cbiAgZnVuY3Rpb24gYnVpbGRSZWxhdGlvbkdyb3VwIChcbiAgICBwYXJlbnQ6IFRyZWVOb2RlLFxuICAgIHBhcmVudFg6IG51bWJlcixcbiAgICBwYXJlbnRZOiBudW1iZXIsXG4gICAgY2hpbGRDZW50ZXJzOiBBcnJheTx7IGNoOiBUcmVlTm9kZTsgeDogbnVtYmVyOyB5Q2VudGVyOiBudW1iZXIgfT5cbiAgKTogUmVuZGVyZWRSZWxhdGlvbkdyb3VwIHtcbiAgICBjb25zdCBwYXRoczogQXJyYXk8eyBkOiBzdHJpbmc7IGFjdGl2ZTogYm9vbGVhbiB9PiA9IFtdXG4gICAgY29uc3QgbWFya2VyczogQXJyYXk8eyBraW5kOiBNYXJrZXJLaW5kOyBwb2ludHM6IHN0cmluZzsgYWN0aXZlOiBib29sZWFuIH0+ID0gW11cbiAgICBjb25zdCBwYXJlbnRBY3RpdmUgPSBwYXJlbnQuaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWRcbiAgICBjb25zdCBhbnlBY3RpdmUgPSBwYXJlbnRBY3RpdmUgfHwgY2hpbGRDZW50ZXJzLnNvbWUoKGMpID0+IGMuY2guaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWQpXG4gICAgY29uc3QgYWJzVHlwZSA9IHBhcmVudC5hYnN0cmFjdGlvblR5cGUgfHwgJydcbiAgICBjb25zdCBtYXJrZXJTY2FsZSA9IDAuODVcblxuICAgIC8vIEhpc3RvcmljIFNwZWNpYWxpemF0aW9uOiBkaXJlY3Qgc3RyYWlnaHQgYXJyb3dzIHdpdGggc29saWQgZmlsbGVkIHRyaWFuZ2xlcyBhdCBwYXJlbnQgYm9yZGVyXG4gICAgaWYgKGFjdGl2ZU5vdGF0aW9uID09PSAnaGlzdG9yaWMnICYmIGFic1R5cGUgPT09ICdzcGVjaWFsaXphdGlvbicpIHtcbiAgICAgIGZvciAoY29uc3QgaXRlbSBvZiBjaGlsZENlbnRlcnMpIHtcbiAgICAgICAgY29uc3Qgc3ggPSBpdGVtLnggKyBub2RlV1xuICAgICAgICBjb25zdCBzeSA9IGl0ZW0ueUNlbnRlclxuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIocGFyZW50WSAtIHN5LCBwYXJlbnRYIC0gc3gpXG4gICAgICAgIGNvbnN0IG1rID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCBwYXJlbnRYLCBwYXJlbnRZLCBhbmdsZSwgbWFya2VyU2NhbGUpXG4gICAgICAgIGNvbnN0IGlzQWN0aXZlID0gcGFyZW50QWN0aXZlIHx8IGl0ZW0uY2guaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWRcbiAgICAgICAgcGF0aHMucHVzaCh7XG4gICAgICAgICAgZDogYE0gJHtzeH0gJHtzeX0gTCAke21rLmJhY2tYfSAke21rLmJhY2tZfWAsXG4gICAgICAgICAgYWN0aXZlOiBpc0FjdGl2ZVxuICAgICAgICB9KVxuICAgICAgICBtYXJrZXJzLnB1c2goe1xuICAgICAgICAgIGtpbmQ6ICdzb2xpZC10cmlhbmdsZScsXG4gICAgICAgICAgcG9pbnRzOiBtay5tYXJrZXIucG9pbnRzLFxuICAgICAgICAgIGFjdGl2ZTogaXNBY3RpdmVcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICAgIHJldHVybiB7IGlkOiBgcmVsLSR7cGFyZW50LmlkfWAsIHBhdGhzLCBtYXJrZXJzIH1cbiAgICB9XG5cbiAgICAvLyBPcnRob2dvbmFsIHJha2UgZ2VvbWV0cnkgKFVNTCBhZ2dyZWdhdGlvbi9zcGVjaWFsaXphdGlvbi9nZW5lcmljLCBIaXN0b3JpYyBhZ2dyZWdhdGlvbi9nZW5lcmljKVxuICAgIGNvbnN0IG1heENoaWxkUmlnaHQgPSBNYXRoLm1heCguLi5jaGlsZENlbnRlcnMubWFwKChjKSA9PiBjLnggKyBub2RlVykpXG4gICAgY29uc3Qgc3BpbmVYID0gTWF0aC5yb3VuZChtYXhDaGlsZFJpZ2h0ICsgKHBhcmVudFggLSBtYXhDaGlsZFJpZ2h0KSAqIDAuNDgpXG5cbiAgICBpZiAoYWN0aXZlTm90YXRpb24gPT09ICdoaXN0b3JpYycgJiYgYWJzVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJykge1xuICAgICAgLy8gSGlzdG9yaWMgQWdncmVnYXRpb246IHJha2UgZnJvbSBwYXJlbnQgKyBzb2xpZCB0cmlhbmdsZXMgcG9pbnRpbmcgTEVGVCBpbnRvIGVhY2ggY2hpbGRcbiAgICAgIHBhdGhzLnB1c2goe1xuICAgICAgICBkOiBgTSAke3BhcmVudFh9ICR7cGFyZW50WX0gTCAke3NwaW5lWH0gJHtwYXJlbnRZfWAsXG4gICAgICAgIGFjdGl2ZTogYW55QWN0aXZlXG4gICAgICB9KVxuICAgICAgaWYgKGNoaWxkQ2VudGVycy5sZW5ndGggPiAxKSB7XG4gICAgICAgIGNvbnN0IG1pblkgPSBNYXRoLm1pbihwYXJlbnRZLCAuLi5jaGlsZENlbnRlcnMubWFwKChjKSA9PiBjLnlDZW50ZXIpKVxuICAgICAgICBjb25zdCBtYXhZID0gTWF0aC5tYXgocGFyZW50WSwgLi4uY2hpbGRDZW50ZXJzLm1hcCgoYykgPT4gYy55Q2VudGVyKSlcbiAgICAgICAgcGF0aHMucHVzaCh7XG4gICAgICAgICAgZDogYE0gJHtzcGluZVh9ICR7bWluWX0gTCAke3NwaW5lWH0gJHttYXhZfWAsXG4gICAgICAgICAgYWN0aXZlOiBhbnlBY3RpdmVcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICAgIGZvciAoY29uc3QgaXRlbSBvZiBjaGlsZENlbnRlcnMpIHtcbiAgICAgICAgY29uc3QgdGlwWCA9IGl0ZW0ueCArIG5vZGVXXG4gICAgICAgIGNvbnN0IHR5ID0gaXRlbS55Q2VudGVyXG4gICAgICAgIGNvbnN0IG1rID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCB0aXBYLCB0eSwgTWF0aC5QSSwgbWFya2VyU2NhbGUpXG4gICAgICAgIGNvbnN0IGlzQWN0aXZlID0gcGFyZW50QWN0aXZlIHx8IGl0ZW0uY2guaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWRcbiAgICAgICAgcGF0aHMucHVzaCh7XG4gICAgICAgICAgZDogYE0gJHtzcGluZVh9ICR7dHl9IEwgJHttay5iYWNrWH0gJHttay5iYWNrWX1gLFxuICAgICAgICAgIGFjdGl2ZTogaXNBY3RpdmVcbiAgICAgICAgfSlcbiAgICAgICAgbWFya2Vycy5wdXNoKHtcbiAgICAgICAgICBraW5kOiAnc29saWQtdHJpYW5nbGUnLFxuICAgICAgICAgIHBvaW50czogbWsubWFya2VyLnBvaW50cyxcbiAgICAgICAgICBhY3RpdmU6IGlzQWN0aXZlXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgICByZXR1cm4geyBpZDogYHJlbC0ke3BhcmVudC5pZH1gLCBwYXRocywgbWFya2VycyB9XG4gICAgfVxuXG4gICAgLy8gVU1MIEFnZ3JlZ2F0aW9uIC8gU3BlY2lhbGl6YXRpb24gLyBHZW5lcmljIChvciBIaXN0b3JpYyBHZW5lcmljKTogcmFrZSBlbnRlcmluZyBwYXJlbnRcbiAgICBsZXQgc3RlbUVuZFggPSBwYXJlbnRYXG4gICAgaWYgKGFjdGl2ZU5vdGF0aW9uID09PSAndW1sJyAmJiAoYWJzVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJyB8fCBhYnNUeXBlID09PSAnc3BlY2lhbGl6YXRpb24nKSkge1xuICAgICAgY29uc3Qga2luZDogTWFya2VyS2luZCA9IGFic1R5cGUgPT09ICdhZ2dyZWdhdGlvbicgPyAnaG9sbG93LWRpYW1vbmQnIDogJ2hvbGxvdy10cmlhbmdsZSdcbiAgICAgIGNvbnN0IG1rID0gYnVpbGRNYXJrZXJHZW9tZXRyeShraW5kLCBwYXJlbnRYLCBwYXJlbnRZLCAwLCBtYXJrZXJTY2FsZSlcbiAgICAgIHN0ZW1FbmRYID0gbWsuYmFja1hcbiAgICAgIG1hcmtlcnMucHVzaCh7XG4gICAgICAgIGtpbmQsXG4gICAgICAgIHBvaW50czogbWsubWFya2VyLnBvaW50cyxcbiAgICAgICAgYWN0aXZlOiBhbnlBY3RpdmVcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBpdGVtIG9mIGNoaWxkQ2VudGVycykge1xuICAgICAgY29uc3Qgc3ggPSBpdGVtLnggKyBub2RlV1xuICAgICAgY29uc3Qgc3kgPSBpdGVtLnlDZW50ZXJcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gcGFyZW50QWN0aXZlIHx8IGl0ZW0uY2guaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWRcbiAgICAgIHBhdGhzLnB1c2goe1xuICAgICAgICBkOiBgTSAke3N4fSAke3N5fSBMICR7c3BpbmVYfSAke3N5fWAsXG4gICAgICAgIGFjdGl2ZTogaXNBY3RpdmVcbiAgICAgIH0pXG4gICAgfVxuICAgIGlmIChjaGlsZENlbnRlcnMubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3QgbWluWSA9IE1hdGgubWluKHBhcmVudFksIC4uLmNoaWxkQ2VudGVycy5tYXAoKGMpID0+IGMueUNlbnRlcikpXG4gICAgICBjb25zdCBtYXhZID0gTWF0aC5tYXgocGFyZW50WSwgLi4uY2hpbGRDZW50ZXJzLm1hcCgoYykgPT4gYy55Q2VudGVyKSlcbiAgICAgIHBhdGhzLnB1c2goe1xuICAgICAgICBkOiBgTSAke3NwaW5lWH0gJHttaW5ZfSBMICR7c3BpbmVYfSAke21heFl9YCxcbiAgICAgICAgYWN0aXZlOiBhbnlBY3RpdmVcbiAgICAgIH0pXG4gICAgfVxuICAgIHBhdGhzLnB1c2goe1xuICAgICAgZDogYE0gJHtzcGluZVh9ICR7cGFyZW50WX0gTCAke3N0ZW1FbmRYfSAke3BhcmVudFl9YCxcbiAgICAgIGFjdGl2ZTogYW55QWN0aXZlXG4gICAgfSlcbiAgICByZXR1cm4geyBpZDogYHJlbC0ke3BhcmVudC5pZH1gLCBwYXRocywgbWFya2VycyB9XG4gIH1cblxuICBmdW5jdGlvbiBwbGFjZSAobm9kZTogVHJlZU5vZGUsIGRlcHRoOiBudW1iZXIpOiB7IHlDZW50ZXI6IG51bWJlcjsgeDogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGNvbEluZGV4ID0gbWF4RGVwdGggLSBkZXB0aFxuICAgIGNvbnN0IHggPSBwYWRYICsgY29sSW5kZXggKiAobm9kZVcgKyBjb2xHYXApXG4gICAgbGV0IHk6IG51bWJlclxuXG4gICAgaWYgKG5vZGUuY2hpbGRyZW4ubGVuZ3RoID09PSAwKSB7XG4gICAgICB5ID0gcGFkWSArIG5leHRSb3cgKiAobm9kZUggKyByb3dHYXApXG4gICAgICBuZXh0Um93KytcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY2hpbGRDZW50ZXJzID0gbm9kZS5jaGlsZHJlbi5tYXAoKGNoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHBsYWNlKGNoLCBkZXB0aCArIDEpXG4gICAgICAgIHJldHVybiB7IGNoLCAuLi5yZXMgfVxuICAgICAgfSlcbiAgICAgIC8vIEFsaWduIHBhcmVudCBkaXJlY3RseSB3aXRoIG1pZGRsZSBjaGlsZCB3aGVuIG9kZCBjb3VudCAtPiB1bmJyb2tlbiBjZW50cmFsIHRpbmVcbiAgICAgIGNvbnN0IGNlbnRlciA9IGNoaWxkQ2VudGVycy5sZW5ndGggJSAyID09PSAxXG4gICAgICAgID8gY2hpbGRDZW50ZXJzW01hdGguZmxvb3IoY2hpbGRDZW50ZXJzLmxlbmd0aCAvIDIpXSEueUNlbnRlclxuICAgICAgICA6IChjaGlsZENlbnRlcnNbMF0hLnlDZW50ZXIgKyBjaGlsZENlbnRlcnNbY2hpbGRDZW50ZXJzLmxlbmd0aCAtIDFdIS55Q2VudGVyKSAvIDJcbiAgICAgIHkgPSBNYXRoLnJvdW5kKGNlbnRlciAtIG5vZGVIIC8gMilcblxuICAgICAgcmVsYXRpb25zLnB1c2goYnVpbGRSZWxhdGlvbkdyb3VwKG5vZGUsIHgsIHkgKyBub2RlSCAvIDIsIGNoaWxkQ2VudGVycykpXG4gICAgfVxuXG4gICAgY29uc3QgaXNIaWdobGlnaHRlZCA9IG5vZGUuaWQgPT09IHByb3BzLmhpZ2hsaWdodGVkU3NjSWRcbiAgICBub2Rlcy5wdXNoKHtcbiAgICAgIGlkOiBub2RlLmlkLFxuICAgICAgbmFtZTogbm9kZS5uYW1lLFxuICAgICAgZ2VuZXJpY0tleTogbm9kZS5nZW5lcmljS2V5LFxuICAgICAgY29sb3I6IG5vZGUuY29sb3IsXG4gICAgICBpc0xlYWY6IG5vZGUuaXNMZWFmLFxuICAgICAgZGVzY3JpcHRlbXM6IG5vZGUuZGVzY3JpcHRlbXMsXG4gICAgICBpc0hpZ2hsaWdodGVkLFxuICAgICAgeCxcbiAgICAgIHlcbiAgICB9KVxuICAgIHJldHVybiB7IHlDZW50ZXI6IHkgKyBub2RlSCAvIDIsIHggfVxuICB9XG5cbiAgZm9yIChjb25zdCByIG9mIHJvb3RzKSB7XG4gICAgcGxhY2UociwgMClcbiAgfVxuXG4gIGNvbnN0IHdpZHRoID0gcGFkWCAqIDIgKyAobWF4RGVwdGggKyAxKSAqIG5vZGVXICsgbWF4RGVwdGggKiBjb2xHYXBcbiAgY29uc3QgaGVpZ2h0ID0gTWF0aC5tYXgoNDYsIHBhZFkgKiAyICsgTWF0aC5tYXgoMSwgbmV4dFJvdykgKiBub2RlSCArIE1hdGgubWF4KDAsIG5leHRSb3cgLSAxKSAqIHJvd0dhcClcbiAgcmV0dXJuIHsgbm9kZXMsIHJlbGF0aW9ucywgd2lkdGgsIGhlaWdodCB9XG59KVxuXG5jb25zdCBsYXlvdXROb2RlcyA9IGNvbXB1dGVkKCgpID0+IGdyYXBoTGF5b3V0LnZhbHVlLm5vZGVzKVxuY29uc3QgbGF5b3V0UmVsYXRpb25zID0gY29tcHV0ZWQoKCkgPT4gZ3JhcGhMYXlvdXQudmFsdWUucmVsYXRpb25zKVxuY29uc3Qgc3ZnV2lkdGggPSBjb21wdXRlZCgoKSA9PiBncmFwaExheW91dC52YWx1ZS53aWR0aClcbmNvbnN0IHN2Z0hlaWdodCA9IGNvbXB1dGVkKCgpID0+IGdyYXBoTGF5b3V0LnZhbHVlLmhlaWdodClcblxuLyoqXG4gKiBDZW50ZXIgdGhlIGJvdW5kZWQgc2Nyb2xsIHZpZXdwb3J0IG9mIHRoaXMgbW9tZW50IGdyYXBoIG9uIHRoZSBoaWdobGlnaHRlZFxuICogY2F0ZWdvcnkgbm9kZSAoYm90aCBob3Jpem9udGFsbHkgYW5kIHZlcnRpY2FsbHkpIHNvIGxhcmdlIG1vbWVudHMgKDMw4oCTNDUrXG4gKiBub2RlcykgaW1tZWRpYXRlbHkgZGlzcGxheSB0aGUgcmVsZXZhbnQgbG9jYWwgbmVpZ2hib3Job29kLlxuICovXG5hc3luYyBmdW5jdGlvbiBjZW50ZXJIaWdobGlnaHRlZE5vZGUgKCk6IFByb21pc2U8dm9pZD4ge1xuICBhd2FpdCBuZXh0VGljaygpXG4gIGNvbnN0IGNvbnRhaW5lciA9IHdyYXBwZXJSZWYudmFsdWVcbiAgaWYgKCFjb250YWluZXIpIHJldHVyblxuICBjb25zdCB0YXJnZXQgPSBsYXlvdXROb2Rlcy52YWx1ZS5maW5kKChuKSA9PiBuLmlzSGlnaGxpZ2h0ZWQpXG4gIGlmICghdGFyZ2V0KSByZXR1cm5cblxuICBjb25zdCBjeCA9IHRhcmdldC54ICsgbm9kZVcgLyAyXG4gIGNvbnN0IGN5ID0gdGFyZ2V0LnkgKyBub2RlSCAvIDJcbiAgY29uc3QgbmV4dExlZnQgPSBNYXRoLm1heCgwLCBjeCAtIGNvbnRhaW5lci5jbGllbnRXaWR0aCAvIDIpXG4gIGNvbnN0IG5leHRUb3AgPSBNYXRoLm1heCgwLCBjeSAtIGNvbnRhaW5lci5jbGllbnRIZWlnaHQgLyAyKVxuICBjb250YWluZXIuc2Nyb2xsVG8oeyBsZWZ0OiBuZXh0TGVmdCwgdG9wOiBuZXh0VG9wLCBiZWhhdmlvcjogJ2F1dG8nIH0pXG59XG5cbm9uTW91bnRlZCgoKSA9PiB7XG4gIHZvaWQgY2VudGVySGlnaGxpZ2h0ZWROb2RlKClcbn0pXG5cbndhdGNoKFxuICBbKCkgPT4gcHJvcHMuaGlnaGxpZ2h0ZWRTc2NJZCwgKCkgPT4gcHJvcHMubW9kZWxJZCwgc3ZnV2lkdGgsIHN2Z0hlaWdodF0sXG4gICgpID0+IHtcbiAgICB2b2lkIGNlbnRlckhpZ2hsaWdodGVkTm9kZSgpXG4gIH1cbilcblxuZnVuY3Rpb24gdHJ1bmNhdGUgKHRleHQ6IHN0cmluZywgbWF4TGVuOiBudW1iZXIpOiBzdHJpbmcge1xuICBpZiAoIXRleHQpIHJldHVybiAnJ1xuICByZXR1cm4gdGV4dC5sZW5ndGggPiBtYXhMZW4gPyBgJHt0ZXh0LnNsaWNlKDAsIG1heExlbiAtIDEpfeKApmAgOiB0ZXh0XG59XG5cbmZ1bmN0aW9uIHVwZGF0ZVRvb2x0aXBQb3MgKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIGNvbnN0IHcgPSAyOTBcbiAgY29uc3QgaCA9IDE0MFxuICB0b29sdGlwUG9zLnggPSBNYXRoLm1heCg4LCBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCAtIHcgLSAxMiwgZXZlbnQuY2xpZW50WCArIDE0KSlcbiAgdG9vbHRpcFBvcy55ID0gTWF0aC5tYXgoOCwgTWF0aC5taW4od2luZG93LmlubmVySGVpZ2h0IC0gaCAtIDEyLCBldmVudC5jbGllbnRZICsgMTQpKVxufVxuXG5mdW5jdGlvbiBvbkhvdmVyTm9kZSAoZXZlbnQ6IE1vdXNlRXZlbnQsIG5vZGU6IFBvc2l0aW9uZWROb2RlKTogdm9pZCB7XG4gIGhvdmVyZWROb2RlLnZhbHVlID0gbm9kZVxuICB1cGRhdGVUb29sdGlwUG9zKGV2ZW50KVxufVxuXG5mdW5jdGlvbiBvbk1vdmVIb3ZlciAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgaWYgKGhvdmVyZWROb2RlLnZhbHVlKSB7XG4gICAgdXBkYXRlVG9vbHRpcFBvcyhldmVudClcbiAgfVxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4ubW9tZW50LW1vZGVsLWdyYXBoLXdyYXBwZXIge1xuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG4gIHBhZGRpbmc6IDZweDtcbiAgbWF4LWhlaWdodDogMjgwcHg7XG4gIG92ZXJmbG93OiBhdXRvO1xufVxuXG4ubW9tZW50LW1vZGVsLWdyYXBoLXN2ZyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBtYXgtd2lkdGg6IG5vbmU7XG59XG5cbi5tZ3JhcGgtZWRnZSB7XG4gIGZpbGw6IG5vbmU7XG4gIHN0cm9rZTogIzQ3NTU2OTtcbiAgc3Ryb2tlLXdpZHRoOiAxLjU7XG4gIHN0cm9rZS1saW5lY2FwOiByb3VuZDtcbiAgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDtcbn1cblxuLm1ncmFwaC1lZGdlLmVkZ2UtYWN0aXZlIHtcbiAgc3Ryb2tlOiAjY2E4YTA0O1xuICBzdHJva2Utd2lkdGg6IDIuMjtcbn1cblxuLm1ncmFwaC1tYXJrZXItaG9sbG93IHtcbiAgZmlsbDogI2ZmZmZmZjtcbiAgc3Ryb2tlOiAjNDc1NTY5O1xuICBzdHJva2Utd2lkdGg6IDEuNDtcbiAgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDtcbn1cblxuLm1ncmFwaC1tYXJrZXItaG9sbG93Lm1hcmtlci1hY3RpdmUge1xuICBzdHJva2U6ICNjYThhMDQ7XG4gIHN0cm9rZS13aWR0aDogMS44O1xufVxuXG4ubWdyYXBoLW1hcmtlci1zb2xpZCB7XG4gIGZpbGw6ICM0NzU1Njk7XG4gIHN0cm9rZTogbm9uZTtcbn1cblxuLm1ncmFwaC1tYXJrZXItc29saWQubWFya2VyLWFjdGl2ZSB7XG4gIGZpbGw6ICNjYThhMDQ7XG59XG5cbi5tZ3JhcGgtbm9kZSB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLm1ncmFwaC1ub2RlOmhvdmVyIC5tZ3JhcGgtcmVjdCB7XG4gIHN0cm9rZTogIzE5NzZkMjtcbiAgc3Ryb2tlLXdpZHRoOiAyO1xufVxuXG4ubWdyYXBoLXJlY3Qge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICM2NDc0OGI7XG4gIHN0cm9rZS13aWR0aDogMS4zO1xufVxuXG4ubWdyYXBoLXJlY3QucmVjdC1uby1kZXNjIHtcbiAgc3Ryb2tlLWRhc2hhcnJheTogMyAyO1xuICBzdHJva2U6ICNkOTc3MDY7XG59XG5cbi5tZ3JhcGgtcmVjdC5yZWN0LWhpZ2hsaWdodGVkIHtcbiAgZmlsbDogI2ZlZjA4YTtcbiAgc3Ryb2tlOiAjY2E4YTA0O1xuICBzdHJva2Utd2lkdGg6IDIuODtcbn1cblxuLm1ncmFwaC1sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZmlsbDogIzFlMjkzYjtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5tZ3JhcGgtbGFiZWwubGFiZWwtaGlnaGxpZ2h0ZWQge1xuICBmb250LXdlaWdodDogODAwO1xuICBmaWxsOiAjNzEzZjEyO1xufVxuXG4ubWdyYXBoLWRlc2MtYmFkZ2Uge1xuICBmb250LXNpemU6IDkuNXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBmaWxsOiAjMGY3NjZlO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLm1ncmFwaC1wcm9tb3RlLWJ0biB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnByb21vdGUtYnRuLWJnIHtcbiAgZmlsbDogI2ZmZmZmZjtcbiAgc3Ryb2tlOiAjY2E4YTA0O1xuICBzdHJva2Utd2lkdGg6IDEuMjtcbn1cblxuLm1ncmFwaC1wcm9tb3RlLWJ0bjpob3ZlciAucHJvbW90ZS1idG4tYmcge1xuICBmaWxsOiAjMTk3NmQyO1xuICBzdHJva2U6ICMxOTc2ZDI7XG59XG5cbi5wcm9tb3RlLWJ0bi1pY29uIHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogODAwO1xuICBmaWxsOiAjNzEzZjEyO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLm1ncmFwaC1wcm9tb3RlLWJ0bjpob3ZlciAucHJvbW90ZS1idG4taWNvbiB7XG4gIGZpbGw6ICNmZmZmZmY7XG59XG5cbi5tZ3JhcGgtZmxvYXRpbmctdG9vbHRpcCB7XG4gIHBvc2l0aW9uOiBmaXhlZDtcbiAgei1pbmRleDogMjgwMDtcbiAgd2lkdGg6IDI4MHB4O1xuICBtYXgtaGVpZ2h0OiAyMjBweDtcbiAgb3ZlcmZsb3cteTogYXV0bztcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBib3gtc2hhZG93OiAwIDhweCAyMnB4IHJnYmEoMTUsIDIzLCA0MiwgMC4yMik7XG4gIHBhZGRpbmc6IDhweCAxMHB4O1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogIzFlMjkzYjtcbn1cblxuLnRvb2x0aXAtaGVhZGVyIHtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIHBhZGRpbmctYm90dG9tOiA0cHg7XG59XG5cbi50b29sdGlwLWNvdW50IHtcbiAgZm9udC1zaXplOiAxMC41cHg7XG4gIGNvbG9yOiAjMGY3NjZlO1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4udG9vbHRpcC1xdW90ZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDRweDtcbn1cblxuLnRvb2x0aXAtcXVvdGUge1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIGZvbnQtc2l6ZTogMTEuNXB4O1xuICBsaW5lLWhlaWdodDogMS4zNTtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjOTRhM2I4O1xuICBwYWRkaW5nOiAzcHggNnB4O1xuICBib3JkZXItcmFkaXVzOiAwIDNweCAzcHggMDtcbn1cblxuLnRvb2x0aXAtZW1wdHkge1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgY29sb3I6ICM2NDc0OGI7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUmV1c2FibGUgdGFiYmVkIGRldGFpbCAmIHJlb3JnYW5pemF0aW9uIGluc3BlY3RvciBmb3IgYSBzZWxlY3RlZCBHZW5lcmljXG4gICAgU3luY2hyb25pYyBDYXRlZ29yeTpcbiAgICAtIENvbXBhY3QgcmVuYW1lIC8gbWVyZ2UgLyBjb250ZXh0dWFsaXplIGhlYWRlclxuICAgIC0gT25lIGNvbXBhY3QgdGFiIHBlciBkZXRlY3RlZCBkaWFnbm9zdGljICh3aXRoIGJlc3Bva2UgU1ZHIG1pbmktZGlhZ3JhbSAmXG4gICAgICAxLWNsaWNrIGF0b21pYyBmaXhlcyksIHNvIGRpYWdub3N0aWNzIG5ldmVyIGNvbnN1bWUgZXhjZXNzaXZlIHZlcnRpY2FsIHNwYWNlXG4gICAgLSBEZWRpY2F0ZWQgYEluc3RhbmNlc2AgdGFiIHNob3dpbmcgZWFjaCBtb21lbnQncyBDT01QTEVURSBzcGVjaWZpY1xuICAgICAgc3luY2hyb25pYyBncmFwaCAoYFN5bmNocm9uaWNNb21lbnRNb2RlbEdyYXBoYCkgd2l0aCB0aGUgY2F0ZWdvcnlcbiAgICAgIGhpZ2hsaWdodGVkICsgdmVyYmF0aW0gZGVzY3JpcHRlbXMgKyBkaXJlY3QganVtcCB0byB0aGUgbW9tZW50XG4gICAgLSBEZWRpY2F0ZWQgYEhpZXJhcmNoeWAgdGFiIHdpdGggaW50ZXJhY3RpdmUgbmVpZ2hib3Job29kIGdyYXBoXG4gICAgICAoYFN5bmNocm9uaWNDb250ZXh0TWluaUdyYXBoYCkgYW5kIGNsZWFyIHBsYWluLWxhbmd1YWdlIHJlb3JnYW5pemF0aW9uXG4gICAgICBhY3Rpb25zXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwic3luY2hyb25pYy1jYXRlZ29yeS1pbnNwZWN0b3IgY29sdW1uIGZpdCBuby13cmFwXCI+XG4gICAgPGRpdlxuICAgICAgdi1pZj1cIiFub2RlXCJcbiAgICAgIGNsYXNzPVwiZml0IGZsZXggZmxleC1jZW50ZXIgY29sdW1uIHRleHQtZ3JleS02IHEtcGEteGwgdGV4dC1jZW50ZXJcIlxuICAgID5cbiAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1hbHBoYS1zLWJveC1vdXRsaW5lXCIgc2l6ZT1cIjQycHhcIiBjbGFzcz1cInEtbWItc20gdGV4dC1ncmV5LTRcIiAvPlxuICAgICAgPGRpdiBjbGFzcz1cInRleHQtc3VidGl0bGUyXCI+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmVtcHR5U2VsZWN0aW9uVGl0bGUnKSB9fVxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jYXB0aW9uIHEtbXQteHNcIj5cbiAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZW1wdHlTZWxlY3Rpb25IaW50JykgfX1cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPHRlbXBsYXRlIHYtZWxzZT5cbiAgICAgIDwhLS0gQ29tcGFjdCBDYXRlZ29yeSBJZGVudGl0eSAmIFJlbmFtZSAvIE1lcmdlIEhlYWRlciAtLT5cbiAgICAgIDxkaXYgY2xhc3M9XCJpbnNwZWN0b3ItaGVhZGVyIHEtcHgtbWQgcS1weS1zbSBiZy13aGl0ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1ndXR0ZXItc20gbm8td3JhcFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIGNvbCBtaW4tdy0wXCI+XG4gICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtcy1ib3hcIiBzaXplPVwiMjBweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICA8cS1pbnB1dFxuICAgICAgICAgICAgICB2LW1vZGVsPVwiZHJhZnROYW1lXCJcbiAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICAgICAgY2xhc3M9XCJjb2wgcmVuYW1lLWlucHV0XCJcbiAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuY2F0ZWdvcnlOYW1lTGFiZWwnKVwiXG4gICAgICAgICAgICAgIEBrZXl1cC5lbnRlcj1cIm9uQXBwbHlSZW5hbWVcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgaWNvbj1cIm1kaS1jaGVja1wiXG4gICAgICAgICAgICAgIDpkaXNhYmxlPVwiIWNhbkFwcGx5UmVuYW1lXCJcbiAgICAgICAgICAgICAgOmxhYmVsPVwiaXNNZXJnZVRhcmdldCA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1lcmdlQWN0aW9uJykgOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5yZW5hbWVBY3Rpb24nKVwiXG4gICAgICAgICAgICAgIEBjbGljaz1cIm9uQXBwbHlSZW5hbWVcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG91dGxpbmVcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICBjb2xvcj1cImdyZXktOFwiXG4gICAgICAgICAgICBpY29uPVwibWRpLW1lcmdlXCJcbiAgICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1lcmdlSW50b0FjdGlvbicpXCJcbiAgICAgICAgICAgIEBjbGljaz1cIm9uUHJvbXB0TWVyZ2VJbnRvXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8IS0tIENvbXBhY3QgTWV0YWRhdGEgJiBTbGFzaCBDb250ZXh0dWFsaXphdGlvbiBTdHJpcCAtLT5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHMgcS1tdC14c1wiPlxuICAgICAgICAgIDxxLWJhZGdlIGNvbG9yPVwiYmx1ZS0xXCIgdGV4dC1jb2xvcj1cInByaW1hcnlcIiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGRcIj5cbiAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmluc3RhbmNlc0NvdW50JywgeyBjb3VudDogbm9kZS5pbnN0YW5jZUNvdW50IH0pIH19XG4gICAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICAgIDxxLWJhZGdlIGNvbG9yPVwiZ3JleS0yXCIgdGV4dC1jb2xvcj1cImdyZXktOVwiPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaW50ZXJ2aWV3c0NvdW50JywgeyBjb3VudDogbm9kZS5pbnRlcnZpZXdDb3VudCB9KSB9fVxuICAgICAgICAgIDwvcS1iYWRnZT5cbiAgICAgICAgICA8cS1iYWRnZVxuICAgICAgICAgICAgY29sb3I9XCJ0ZWFsLTFcIlxuICAgICAgICAgICAgdGV4dC1jb2xvcj1cInRlYWwtMTBcIlxuICAgICAgICAgICAgY2xhc3M9XCJjdXJzb3ItaGVscCBjYXRlZ29yeS1kZXNjcmlwdGVtcy1iYWRnZVwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZGVzY3JpcHRlbXNDb3VudCcsIHsgY291bnQ6IG5vZGUuZGVzY3JpcHRlbUNvdW50IH0pIH19XG4gICAgICAgICAgICA8cS10b29sdGlwXG4gICAgICAgICAgICAgIGFuY2hvcj1cImJvdHRvbSBsZWZ0XCJcbiAgICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICAgICAgY2xhc3M9XCJiZy13aGl0ZSB0ZXh0LWdyZXktOSBzaGFkb3ctMyBtb21lbnQtZGVzYy10b29sdGlwXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGQgdGV4dC1jYXB0aW9uIHEtbWIteHNcIj5cbiAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5jYXRlZ29yeURlc2NyaXB0ZW1zVG9vbHRpcFRpdGxlJywgeyBjb3VudDogYWxsQ2F0ZWdvcnlEZXNjcmlwdGVtcy5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgdi1pZj1cImFsbENhdGVnb3J5RGVzY3JpcHRlbXMubGVuZ3RoXCIgY2xhc3M9XCJjb2x1bW4gcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICB2LWZvcj1cIml0ZW0gaW4gYWxsQ2F0ZWdvcnlEZXNjcmlwdGVtc1wiXG4gICAgICAgICAgICAgICAgICA6a2V5PVwiaXRlbS5pZFwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cIm1vbWVudC10b29sdGlwLXF1b3RlXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS03XCI+XG4gICAgICAgICAgICAgICAgICAgIHt7IGl0ZW0uaW50ZXJ2aWV3TGFiZWwgfX0g4oC6IHt7IGl0ZW0ubW9tZW50TmFtZSB9fVxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2PuKAnHt7IGl0ZW0udGV4dCB9feKAnTwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiB2LWVsc2UgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTYgdGV4dC1pdGFsaWNcIj5cbiAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5ub0Rlc2NyaXB0ZW1zT25JbnN0YW5jZScpIH19XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICAgIDxxLWJhZGdlXG4gICAgICAgICAgICB2LWlmPVwibm9kZS5pc0NvbnRleHR1YWxpemVkXCJcbiAgICAgICAgICAgIGNvbG9yPVwiaW5kaWdvLTFcIlxuICAgICAgICAgICAgdGV4dC1jb2xvcj1cImluZGlnby0xMFwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAge3sgbm9kZS5wYXJlbnRzLmxlbmd0aCA9PT0gMVxuICAgICAgICAgICAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmNvbnRleHR1YWxpemVkV2l0aFBhcmVudEJhZGdlJywgeyBwYXJlbnQ6IG5vZGUucGFyZW50c1swXSEubmFtZSB9KVxuICAgICAgICAgICAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmNvbnRleHR1YWxpemVkQmFkZ2UnKSB9fVxuICAgICAgICAgIDwvcS1iYWRnZT5cbiAgICAgICAgICA8cS1zcGFjZSAvPlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgdi1pZj1cIiFub2RlLmlzQ29udGV4dHVhbGl6ZWQgJiYgbm9kZS5wYXJlbnRzLmxlbmd0aCA+IDBcIlxuICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgaWNvbj1cIm1kaS1zbGFzaC1mb3J3YXJkLWJveFwiXG4gICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5hZGRTbGFzaEFjdGlvbicpXCJcbiAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ3RvZ2dsZVNsYXNoJywgeyBjYXRlZ29yeUtleTogbm9kZS5rZXksIGVuYWJsZTogdHJ1ZSB9KVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIHYtZWxzZS1pZj1cIm5vZGUuaXNDb250ZXh0dWFsaXplZFwiXG4gICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgIGNvbG9yPVwiZ3JleS04XCJcbiAgICAgICAgICAgIGljb249XCJtZGktc2xhc2gtZm9yd2FyZC1ib3hcIlxuICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIucmVtb3ZlU2xhc2hBY3Rpb24nKVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCd0b2dnbGVTbGFzaCcsIHsgY2F0ZWdvcnlLZXk6IG5vZGUua2V5LCBlbmFibGU6IGZhbHNlIH0pXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8IS0tIENvbXBhY3QgVGFiczogQWxsIGluc3RhbmNlcywgdGhlbiBIaWVyYXJjaHkgKGFsd2F5cyB2aXNpYmxlKSwgdGhlbiBJc3N1ZXMgc29ydGVkIGJ5IHNldmVyaXR5IC0tPlxuICAgICAgPHEtdGFic1xuICAgICAgICB2LW1vZGVsPVwiYWN0aXZlVGFiXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgbm8tY2Fwc1xuICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICBvdXRzaWRlLWFycm93c1xuICAgICAgICBtb2JpbGUtYXJyb3dzXG4gICAgICAgIGFjdGl2ZS1jb2xvcj1cInByaW1hcnlcIlxuICAgICAgICBpbmRpY2F0b3ItY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgY2xhc3M9XCJpbnNwZWN0b3ItdGFicyBiZy13aGl0ZVwiXG4gICAgICA+XG4gICAgICAgIDxxLXRhYlxuICAgICAgICAgIG5hbWU9XCJpbnN0YW5jZXNcIlxuICAgICAgICAgIGljb249XCJtZGktZ3JhcGgtb3V0bGluZVwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiQWxsSW5zdGFuY2VzJywgeyBjb3VudDogbm9kZS5pbnN0YW5jZUNvdW50IH0pXCJcbiAgICAgICAgLz5cblxuICAgICAgICA8cS10YWJcbiAgICAgICAgICBuYW1lPVwiaGllcmFyY2h5XCJcbiAgICAgICAgICBpY29uPVwibWRpLXNpdGVtYXAtb3V0bGluZVwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSGllcmFyY2h5JylcIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxxLXRhYlxuICAgICAgICAgIHYtZm9yPVwiaXNzdWUgaW4gc29ydGVkSXNzdWVzXCJcbiAgICAgICAgICA6a2V5PVwiaXNzdWUuaWRcIlxuICAgICAgICAgIDpuYW1lPVwiYGlzc3VlOiR7aXNzdWUudHlwZX1gXCJcbiAgICAgICAgICA6aWNvbj1cImlzc3VlSWNvbihpc3N1ZS5zZXZlcml0eSlcIlxuICAgICAgICAgIDpjbGFzcz1cImB0YWItc2V2LSR7aXNzdWUuc2V2ZXJpdHl9YFwiXG4gICAgICAgICAgOmxhYmVsPVwiZm9ybWF0SXNzdWVUYWJMYWJlbChpc3N1ZSlcIlxuICAgICAgICAvPlxuICAgICAgPC9xLXRhYnM+XG5cbiAgICAgIDwhLS0gVGFiIFBhbmVscyAtLT5cbiAgICAgIDxxLXRhYi1wYW5lbHNcbiAgICAgICAgdi1tb2RlbD1cImFjdGl2ZVRhYlwiXG4gICAgICAgIGFuaW1hdGVkXG4gICAgICAgIHRyYW5zaXRpb24tcHJldj1cImZhZGVcIlxuICAgICAgICB0cmFuc2l0aW9uLW5leHQ9XCJmYWRlXCJcbiAgICAgICAgY2xhc3M9XCJjb2wgaW5zcGVjdG9yLXBhbmVsc1wiXG4gICAgICA+XG4gICAgICAgIDwhLS0gSXNzdWUgVGFiIFBhbmVscyAoMSBkZWRpY2F0ZWQgY29tcGFjdCBwYW5lbCBwZXIgaXNzdWUsIG9yZGVyZWQgYnkgc2V2ZXJpdHkpIC0tPlxuICAgICAgICA8cS10YWItcGFuZWxcbiAgICAgICAgICB2LWZvcj1cImlzc3VlIGluIHNvcnRlZElzc3Vlc1wiXG4gICAgICAgICAgOmtleT1cImlzc3VlLmlkXCJcbiAgICAgICAgICA6bmFtZT1cImBpc3N1ZToke2lzc3VlLnR5cGV9YFwiXG4gICAgICAgICAgY2xhc3M9XCJxLXBhLW1kXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpc3N1ZS1iYW5uZXIgcS1wYS1tZFwiIDpjbGFzcz1cImBpc3N1ZS0ke2lzc3VlLnNldmVyaXR5fWBcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtY29sLWd1dHRlci1tZFwiPlxuICAgICAgICAgICAgICA8IS0tIEV4cGxhbmF0aW9uICsgdmlzdWFsIGRpYWdyYW0gKDIvMyB3aWR0aCB3aGVuIGFjdGlvbnMgZXhpc3QsIGZ1bGwgd2lkdGggb3RoZXJ3aXNlKSAtLT5cbiAgICAgICAgICAgICAgPGRpdiA6Y2xhc3M9XCJpc3N1ZUhhc0FjdGlvbnMoaXNzdWUpID8gJ2NvbC0xMiBjb2wtbWQtOCcgOiAnY29sLTEyJ1wiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIHRleHQtd2VpZ2h0LWJvbGQgaXNzdWUtdGl0bGVcIj5cbiAgICAgICAgICAgICAgICAgIDxxLWljb24gOm5hbWU9XCJpc3N1ZUljb24oaXNzdWUuc2V2ZXJpdHkpXCIgc2l6ZT1cIjE4cHhcIiAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+e3sgZm9ybWF0SXNzdWVUaXRsZShpc3N1ZSkgfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1ib2R5MiBxLW10LXhzIGlzc3VlLWRlc2NcIj5cbiAgICAgICAgICAgICAgICAgIHt7IGZvcm1hdElzc3VlRGVzY3JpcHRpb24oaXNzdWUpIH19XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICA8U3luY2hyb25pY0lzc3VlRGlhZ3JhbVxuICAgICAgICAgICAgICAgICAgOmlzc3VlPVwiaXNzdWVcIlxuICAgICAgICAgICAgICAgICAgOmRpc3BsYXktbmFtZT1cIm5vZGUuZGlzcGxheU5hbWVcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgIDwhLS0gQ29udGV4dHVhbCAxLUNsaWNrIEF0b21pYyBGaXhlcyAocmlnaHQgMS8zIGNvbHVtbikgLS0+XG4gICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICB2LWlmPVwiaXNzdWVIYXNBY3Rpb25zKGlzc3VlKVwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJjb2wtMTIgY29sLW1kLTQgaXNzdWUtYWN0aW9ucy1jb2xcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbHVtbiBpdGVtcy1zdHJldGNoIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1pZj1cImlzc3VlLnR5cGUgPT09ICdhYnN0cmFjdGlvbl9jb25mbGljdCdcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWNhcmRzLWRpYW1vbmQtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZml4VW5pZnlBZ2dyZWdhdGlvbicpXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCd1bmlmeUFic3RyYWN0aW9uJywgeyBjYXRlZ29yeUtleTogbm9kZS5rZXksIHRhcmdldFR5cGU6ICdhZ2dyZWdhdGlvbicgfSlcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50b29sdGlwRml4VW5pZnlBZ2dyZWdhdGlvbicpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwic2Vjb25kYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLXRyaWFuZ2xlLW91dGxpbmVcIlxuICAgICAgICAgICAgICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmZpeFVuaWZ5U3BlY2lhbGl6YXRpb24nKVwiXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiZW1pdCgndW5pZnlBYnN0cmFjdGlvbicsIHsgY2F0ZWdvcnlLZXk6IG5vZGUua2V5LCB0YXJnZXRUeXBlOiAnc3BlY2lhbGl6YXRpb24nIH0pXCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLXRvb2x0aXA+e3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEZpeFVuaWZ5U3BlY2lhbGl6YXRpb24nKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICAgIG91dGxpbmVcbiAgICAgICAgICAgICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgICAgICAgICAgICBjb2xvcj1cImdyZXktOFwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1taW51c1wiXG4gICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZml4VW5pZnlHZW5lcmljJylcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ3VuaWZ5QWJzdHJhY3Rpb24nLCB7IGNhdGVnb3J5S2V5OiBub2RlLmtleSwgdGFyZ2V0VHlwZTogJycgfSlcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD57eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50b29sdGlwRml4VW5pZnlHZW5lcmljJykgfX08L3EtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnbXVsdGlfcGFyZW50JyAmJiAhbm9kZS5pc0NvbnRleHR1YWxpemVkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwiYW1iZXItOVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1zbGFzaC1mb3J3YXJkLWJveFwiXG4gICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZml4Q29udGV4dHVhbGl6ZVNsYXNoJylcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ3RvZ2dsZVNsYXNoJywgeyBjYXRlZ29yeUtleTogbm9kZS5rZXksIGVuYWJsZTogdHJ1ZSB9KVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhDb250ZXh0dWFsaXplU2xhc2gnKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtZWxzZS1pZj1cImlzc3VlLnR5cGUgPT09ICdwYXJ0aWFsX3Jvb3QnXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIHYtZm9yPVwicGFyZW50TmFtZSBpbiAoaXNzdWUuZGV0YWlscy5wYXJlbnRzID8/IFtdKS5zbGljZSgwLCAzKVwiXG4gICAgICAgICAgICAgICAgICAgICAgOmtleT1cInBhcmVudE5hbWVcIlxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwiYW1iZXItOVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1mb2xkZXItbW92ZS1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maXhHcm91cFJvb3RzVW5kZXInLCB7IHBhcmVudDogcGFyZW50TmFtZSB9KVwiXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiZW1pdCgnZ3JvdXBSb290c1VuZGVyUGFyZW50JywgeyBjYXRlZ29yeUtleTogbm9kZS5rZXksIHBhcmVudE5hbWUgfSlcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhHcm91cFJvb3RzVW5kZXInLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvdW50OiBpc3N1ZS5kZXRhaWxzLnJvb3RDb3VudCA/PyAwLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJlbnQ6IHBhcmVudE5hbWVcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgb3V0bGluZVxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwiYW1iZXItMTBcIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktZm9sZGVyLXBsdXMtb3V0bGluZVwiXG4gICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZml4R3JvdXBSb290c1VuZGVyT3RoZXInKVwiXG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwib25Qcm9tcHRHcm91cFJvb3RzVW5kZXJQYXJlbnRcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhHcm91cFJvb3RzVW5kZXJPdGhlcicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY291bnQ6IGlzc3VlLmRldGFpbHMucm9vdENvdW50ID8/IDBcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlLWlmPVwiaXNzdWUudHlwZSA9PT0gJ25lYXJfZHVwbGljYXRlJ1wiPlxuICAgICAgICAgICAgICAgICAgICA8dGVtcGxhdGVcbiAgICAgICAgICAgICAgICAgICAgICB2LWZvcj1cInBlZXIgaW4gaXNzdWUuZGV0YWlscy5uZWFyRHVwbGljYXRlUGVlcnMgPz8gW11cIlxuICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJwZWVyXCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcj1cImluZm9cIlxuICAgICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1tZXJnZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maXhNZXJnZVNvdXJjZUludG9UYXJnZXQnLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNvdXJjZTogbm9kZS5kaXNwbGF5TmFtZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0OiBwZWVyXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdtZXJnZUludG8nLCB7IHNvdXJjZUtleTogbm9kZS5rZXksIHRhcmdldE5hbWU6IHBlZXIgfSlcIlxuICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxxLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhNZXJnZURpcmVjdGlvbicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzb3VyY2U6IG5vZGUuZGlzcGxheU5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0OiBwZWVyXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0pIH19XG4gICAgICAgICAgICAgICAgICAgICAgICA8L3EtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICAgIG91dGxpbmVcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2xvcj1cImluZm9cIlxuICAgICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1tZXJnZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maXhNZXJnZVNvdXJjZUludG9UYXJnZXQnLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNvdXJjZTogcGVlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0OiBub2RlLmRpc3BsYXlOYW1lXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdtZXJnZUludG8nLCB7IHNvdXJjZUtleTogcGVlciwgdGFyZ2V0TmFtZTogbm9kZS5kaXNwbGF5TmFtZSB9KVwiXG4gICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudG9vbHRpcEZpeE1lcmdlRGlyZWN0aW9uJywge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNvdXJjZTogcGVlcixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXJnZXQ6IG5vZGUuZGlzcGxheU5hbWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSkgfX1cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvcS10b29sdGlwPlxuICAgICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlLWlmPVwiaXNzdWUudHlwZSA9PT0gJ2NvbG9yX2NvbmZsaWN0J1wiPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktcGFsZXR0ZS1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5maXhIYXJtb25pemVDb2xvcicpXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdoYXJtb25pemVDb2xvcicsIHsgY2F0ZWdvcnlLZXk6IG5vZGUua2V5LCBjb2xvcjogbm9kZS5jb2xvciB8fCAnJyB9KVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhIYXJtb25pemVDb2xvcicpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICAgICAgICAgICAgICA8dGVtcGxhdGUgdi1lbHNlLWlmPVwiaXNzdWUudHlwZSA9PT0gJ3NpbmdsZXRvbidcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgICAgICBvdXRsaW5lXG4gICAgICAgICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgY29sb3I9XCJncmV5LThcIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktbWVyZ2VcIlxuICAgICAgICAgICAgICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1lcmdlSW50b0FjdGlvbicpXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJvblByb21wdE1lcmdlSW50b1wiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhNZXJnZUludG9IaWVyYXJjaHknKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgICAgICAgICAgICAgPHRlbXBsYXRlIHYtZWxzZS1pZj1cImlzc3VlLnR5cGUgPT09ICdub19wYXJlbnQnXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1mb2xkZXItbW92ZS1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5ncm91cFVuZGVyUGFyZW50QWN0aW9uJylcIlxuICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cIm9uUHJvbXB0R3JvdXBVbmRlclBhcmVudFwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhHcm91cFVuZGVyUGFyZW50JykgfX08L3EtdG9vbHRpcD5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgICAgIDwvdGVtcGxhdGU+XG5cbiAgICAgICAgICAgICAgICAgIDx0ZW1wbGF0ZSB2LWVsc2UtaWY9XCJpc3N1ZS50eXBlID09PSAnZGVmYXVsdF9uYW1lJ1wiPlxuICAgICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICAgICAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgICAgICAgICAgICBjb2xvcj1cIm5lZ2F0aXZlXCJcbiAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWRlbGV0ZS1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICA6bGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kZWxldGVDYXRlZ29yeUFjdGlvbicpXCJcbiAgICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJvbkNvbmZpcm1EZWxldGVDYXRlZ29yeVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRvb2x0aXBGaXhEZWxldGVDYXRlZ29yeScpIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgICAgICAgICA8L3RlbXBsYXRlPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPCEtLSBBZmZlY3RlZCBpbnN0YW5jZXMgZm9yIFRISVMgc3BlY2lmaWMgaXNzdWUgb25seSAtLT5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWlmPVwiaW5zdGFuY2VzRm9ySXNzdWUoaXNzdWUpLmxlbmd0aFwiXG4gICAgICAgICAgICBjbGFzcz1cInEtbXQtbWRcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlIHEtbWIteHNcIj5cbiAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuYWZmZWN0ZWRJbnN0YW5jZXNUaXRsZScsIHsgY291bnQ6IGluc3RhbmNlc0Zvcklzc3VlKGlzc3VlKS5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgIHYtZm9yPVwiaW5zdCBpbiBpbnN0YW5jZXNGb3JJc3N1ZShpc3N1ZSlcIlxuICAgICAgICAgICAgICA6a2V5PVwiaW5zdC5pZFwiXG4gICAgICAgICAgICAgIGNsYXNzPVwiaW5zdGFuY2UtY2FyZCBxLXBhLXNtIHEtbWItc21cIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gcS1ndXR0ZXIteHMgcS1tYi14c1wiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIGNvbCBtaW4tdy0wXCI+XG4gICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY29tbWVudC10ZXh0LW91dGxpbmVcIiBzaXplPVwiMTRweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGQgdGV4dC1jYXB0aW9uXCI+e3sgaW5zdC5pbnRlcnZpZXdMYWJlbCB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1ncmV5LTVcIj7igLo8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiIHNpemU9XCIxNHB4XCIgY29sb3I9XCJncmV5LThcIiAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtbWVkaXVtIGVsbGlwc2lzIG1vbWVudC1uYW1lLXRyaWdnZXJcIj5cbiAgICAgICAgICAgICAgICAgICAge3sgaW5zdC5tb21lbnROYW1lIH19XG4gICAgICAgICAgICAgICAgICAgIDxxLXRvb2x0aXBcbiAgICAgICAgICAgICAgICAgICAgICBhbmNob3I9XCJib3R0b20gbGVmdFwiXG4gICAgICAgICAgICAgICAgICAgICAgc2VsZj1cInRvcCBsZWZ0XCJcbiAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImJnLXdoaXRlIHRleHQtZ3JleS05IHNoYWRvdy0zIG1vbWVudC1kZXNjLXRvb2x0aXBcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRleHQtd2VpZ2h0LWJvbGQgdGV4dC1jYXB0aW9uIHEtbWIteHNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1vbWVudERlc2NyaXB0ZW1zVG9vbHRpcFRpdGxlJywgeyBjb3VudDogaW5zdC5tb21lbnREZXNjcmlwdGVtcy5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IHYtaWY9XCJpbnN0Lm1vbWVudERlc2NyaXB0ZW1zLmxlbmd0aFwiIGNsYXNzPVwiY29sdW1uIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHYtZm9yPVwibWQgaW4gaW5zdC5tb21lbnREZXNjcmlwdGVtc1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJtZC5pZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LXRvb2x0aXAtcXVvdGVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICDigJx7eyBtZC50ZXh0IH194oCdXG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IHYtZWxzZSBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktNiB0ZXh0LWl0YWxpY1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubm9Nb21lbnREZXNjcmlwdGVtcycpIH19XG4gICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDwvcS10b29sdGlwPlxuICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgICAgICAgICAgIDxxLWJhZGdlXG4gICAgICAgICAgICAgICAgICAgIHYtZm9yPVwiYmFkZ2UgaW4gaW5zdGFuY2VQcm9ibGVtQmFkZ2VzKGluc3QsIGlzc3VlLnR5cGUpXCJcbiAgICAgICAgICAgICAgICAgICAgOmtleT1cImJhZGdlLmtleVwiXG4gICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgIDpjb2xvcj1cImJhZGdlLmNvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgOnRleHQtY29sb3I9XCJiYWRnZS50ZXh0Q29sb3JcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImN1cnNvci1oZWxwXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAge3sgYmFkZ2UubGFiZWwgfX1cbiAgICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD57eyBiYWRnZS50b29sdGlwIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgICA8L3EtYmFkZ2U+XG4gICAgICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLW9wZW4taW4tbmV3XCJcbiAgICAgICAgICAgICAgICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIub3Blbk1vbWVudFRvb2x0aXAnKVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ29wZW5Nb21lbnQnLCB7IGludGVydmlld0lkOiBpbnN0LmludGVydmlld0lkLCBtb21lbnRJZDogaW5zdC5tb21lbnRJZCwgbW9kZWxJZDogaW5zdC5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkIH0pXCJcbiAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgIDxTeW5jaHJvbmljTW9tZW50TW9kZWxHcmFwaFxuICAgICAgICAgICAgICAgIDptb2RlbC1pZD1cImluc3Quc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZFwiXG4gICAgICAgICAgICAgICAgOmhpZ2hsaWdodGVkLXNzYy1pZD1cImluc3QuaWRcIlxuICAgICAgICAgICAgICAgIDppbnRlcnZpZXctaWQ9XCJpbnN0LmludGVydmlld0lkXCJcbiAgICAgICAgICAgICAgICA6bW9kZWwtcmVjb3Jkcz1cInJlY29yZHNCeU1vZGVsSWQ/LmdldChpbnN0LnNwZWNpZmljU3luY2hyb25pY01vZGVsSWQpXCJcbiAgICAgICAgICAgICAgICA6bm90YXRpb249XCJub3RhdGlvbiA/PyAndW1sJ1wiXG4gICAgICAgICAgICAgICAgQHNlbGVjdC1jYXRlZ29yeT1cImVtaXQoJ3NlbGVjdENhdGVnb3J5JywgJGV2ZW50KVwiXG4gICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9xLXRhYi1wYW5lbD5cblxuICAgICAgICA8IS0tIEluc3RhbmNlcyBUYWIgUGFuZWw6IEZ1bGwgTW9tZW50IEdyYXBoICsgSGlnaGxpZ2h0ZWQgQ2F0ZWdvcnkgKyBEZXNjcmlwdGVtcyAtLT5cbiAgICAgICAgPHEtdGFiLXBhbmVsIG5hbWU9XCJpbnN0YW5jZXNcIiBjbGFzcz1cInEtcGEtbWRcIj5cbiAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICB2LWZvcj1cImluc3QgaW4gbm9kZS5pbnN0YW5jZXNcIlxuICAgICAgICAgICAgOmtleT1cImluc3QuaWRcIlxuICAgICAgICAgICAgY2xhc3M9XCJpbnN0YW5jZS1jYXJkIHEtcGEtc20gcS1tYi1tZFwiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIHEtZ3V0dGVyLXhzIHEtbWIteHNcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBpdGVtcy1jZW50ZXIgcS1ndXR0ZXIteHMgY29sIG1pbi13LTBcIj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY29tbWVudC10ZXh0LW91dGxpbmVcIiBzaXplPVwiMTRweFwiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LXdlaWdodC1ib2xkIHRleHQtY2FwdGlvblwiPnt7IGluc3QuaW50ZXJ2aWV3TGFiZWwgfX08L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXh0LWdyZXktNVwiPuKAujwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiIHNpemU9XCIxNHB4XCIgY29sb3I9XCJncmV5LThcIiAvPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LW1lZGl1bSBlbGxpcHNpcyBtb21lbnQtbmFtZS10cmlnZ2VyXCI+XG4gICAgICAgICAgICAgICAgICB7eyBpbnN0Lm1vbWVudE5hbWUgfX1cbiAgICAgICAgICAgICAgICAgIDxxLXRvb2x0aXBcbiAgICAgICAgICAgICAgICAgICAgYW5jaG9yPVwiYm90dG9tIGxlZnRcIlxuICAgICAgICAgICAgICAgICAgICBzZWxmPVwidG9wIGxlZnRcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImJnLXdoaXRlIHRleHQtZ3JleS05IHNoYWRvdy0zIG1vbWVudC1kZXNjLXRvb2x0aXBcIlxuICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC13ZWlnaHQtYm9sZCB0ZXh0LWNhcHRpb24gcS1tYi14c1wiPlxuICAgICAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm1vbWVudERlc2NyaXB0ZW1zVG9vbHRpcFRpdGxlJywgeyBjb3VudDogaW5zdC5tb21lbnREZXNjcmlwdGVtcy5sZW5ndGggfSkgfX1cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgdi1pZj1cImluc3QubW9tZW50RGVzY3JpcHRlbXMubGVuZ3RoXCIgY2xhc3M9XCJjb2x1bW4gcS1ndXR0ZXIteHNcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgICAgICB2LWZvcj1cIm1kIGluIGluc3QubW9tZW50RGVzY3JpcHRlbXNcIlxuICAgICAgICAgICAgICAgICAgICAgICAgOmtleT1cIm1kLmlkXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9tZW50LXRvb2x0aXAtcXVvdGVcIlxuICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIOKAnHt7IG1kLnRleHQgfX3igJ1cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgdi1lbHNlIGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtZ3JleS02IHRleHQtaXRhbGljXCI+XG4gICAgICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubm9Nb21lbnREZXNjcmlwdGVtcycpIH19XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBxLWd1dHRlci14c1wiPlxuICAgICAgICAgICAgICAgIDxxLWJhZGdlXG4gICAgICAgICAgICAgICAgICB2LWZvcj1cImJhZGdlIGluIGluc3RhbmNlUHJvYmxlbUJhZGdlcyhpbnN0KVwiXG4gICAgICAgICAgICAgICAgICA6a2V5PVwiYmFkZ2Uua2V5XCJcbiAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICA6Y29sb3I9XCJiYWRnZS5jb2xvclwiXG4gICAgICAgICAgICAgICAgICA6dGV4dC1jb2xvcj1cImJhZGdlLnRleHRDb2xvclwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImN1cnNvci1oZWxwXCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICB7eyBiYWRnZS5sYWJlbCB9fVxuICAgICAgICAgICAgICAgICAgPHEtdG9vbHRpcD57eyBiYWRnZS50b29sdGlwIH19PC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1vcGVuLWluLW5ld1wiXG4gICAgICAgICAgICAgICAgICA6dGl0bGU9XCJ0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5vcGVuTW9tZW50VG9vbHRpcCcpXCJcbiAgICAgICAgICAgICAgICAgIEBjbGljaz1cImVtaXQoJ29wZW5Nb21lbnQnLCB7IGludGVydmlld0lkOiBpbnN0LmludGVydmlld0lkLCBtb21lbnRJZDogaW5zdC5tb21lbnRJZCwgbW9kZWxJZDogaW5zdC5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkIH0pXCJcbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8IS0tIENvbXBsZXRlIE1vbWVudCBTcGVjaWZpYyBTeW5jaHJvbmljIEdyYXBoIChMZWFmIC0+IFJvb3QpIHdpdGggaGlnaGxpZ2h0ZWQgY2F0ZWdvcnkgLS0+XG4gICAgICAgICAgICA8U3luY2hyb25pY01vbWVudE1vZGVsR3JhcGhcbiAgICAgICAgICAgICAgOm1vZGVsLWlkPVwiaW5zdC5zcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkXCJcbiAgICAgICAgICAgICAgOmhpZ2hsaWdodGVkLXNzYy1pZD1cImluc3QuaWRcIlxuICAgICAgICAgICAgICA6aW50ZXJ2aWV3LWlkPVwiaW5zdC5pbnRlcnZpZXdJZFwiXG4gICAgICAgICAgICAgIDptb2RlbC1yZWNvcmRzPVwicmVjb3Jkc0J5TW9kZWxJZD8uZ2V0KGluc3Quc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZClcIlxuICAgICAgICAgICAgICA6bm90YXRpb249XCJub3RhdGlvbiA/PyAndW1sJ1wiXG4gICAgICAgICAgICAgIEBzZWxlY3QtY2F0ZWdvcnk9XCJlbWl0KCdzZWxlY3RDYXRlZ29yeScsICRldmVudClcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9xLXRhYi1wYW5lbD5cblxuICAgICAgICA8IS0tIEhpZXJhcmNoeSBUYWIgUGFuZWw6IEFsd2F5cyBhY2Nlc3NpYmxlIG9iamVjdGl2ZSB2aWV3IG9mIHRoZSBjYXRlZ29yeSdzIG5laWdoYm9yaG9vZCAtLT5cbiAgICAgICAgPHEtdGFiLXBhbmVsIG5hbWU9XCJoaWVyYXJjaHlcIiBjbGFzcz1cInEtcGEtbWRcIj5cbiAgICAgICAgICA8U3luY2hyb25pY0NvbnRleHRNaW5pR3JhcGhcbiAgICAgICAgICAgIDpub2RlPVwibm9kZVwiXG4gICAgICAgICAgICA6bm90YXRpb249XCJub3RhdGlvbiA/PyAndW1sJ1wiXG4gICAgICAgICAgICBAc2VsZWN0LWNhdGVnb3J5PVwiZW1pdCgnc2VsZWN0Q2F0ZWdvcnknLCAkZXZlbnQpXCJcbiAgICAgICAgICAvPlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvdyBxLWNvbC1ndXR0ZXItc20gcS1tYi1tZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbC0xMiBjb2wtbWQtNlwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaW5zcGVjdG9yLWNhcmQgcS1wYS1zbSBmdWxsLWhlaWdodFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC13ZWlnaHQtYm9sZCB0ZXh0LWdyZXktOCBxLW1iLXhzXCI+XG4gICAgICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5wYXJlbnRzTGFiZWwnKSB9fVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgdi1pZj1cIm5vZGUucGFyZW50cy5sZW5ndGhcIiBjbGFzcz1cInJvdyBxLWd1dHRlci14c1wiPlxuICAgICAgICAgICAgICAgICAgPHEtY2hpcFxuICAgICAgICAgICAgICAgICAgICB2LWZvcj1cInAgaW4gbm9kZS5wYXJlbnRzXCJcbiAgICAgICAgICAgICAgICAgICAgOmtleT1cInAubmFtZVwiXG4gICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgICBzcXVhcmVcbiAgICAgICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgICAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICAgICAgICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS05XCJcbiAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1hcnJvdy11cC1sZWZ0XCJcbiAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiZW1pdCgnc2VsZWN0Q2F0ZWdvcnknLCBwLm5hbWUpXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAge3sgcC5uYW1lIH19ICh7eyBwLmNvdW50IH19KVxuICAgICAgICAgICAgICAgICAgPC9xLWNoaXA+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiB2LWVsc2UgY2xhc3M9XCJ0ZXh0LWNhcHRpb24gdGV4dC1ncmV5LTYgdGV4dC1pdGFsaWNcIj5cbiAgICAgICAgICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnJvb3RJbkFsbEluc3RhbmNlcycpIH19XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2wtMTIgY29sLW1kLTZcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImluc3BlY3Rvci1jYXJkIHEtcGEtc20gZnVsbC1oZWlnaHRcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGV4dC1jYXB0aW9uIHRleHQtd2VpZ2h0LWJvbGQgdGV4dC1ncmV5LTggcS1tYi14c1wiPlxuICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuY2hpbGRyZW5MYWJlbCcpIH19XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiB2LWlmPVwibm9kZS5jaGlsZHJlbk5hbWVzLmxlbmd0aFwiIGNsYXNzPVwicm93IHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgICAgICAgICAgICA8cS1jaGlwXG4gICAgICAgICAgICAgICAgICAgIHYtZm9yPVwiY2ggaW4gbm9kZS5jaGlsZHJlbk5hbWVzXCJcbiAgICAgICAgICAgICAgICAgICAgOmtleT1cImNoXCJcbiAgICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgICAgICAgICAgIHNxdWFyZVxuICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgICAgICAgICAgICBjb2xvcj1cImJsdWUtMVwiXG4gICAgICAgICAgICAgICAgICAgIHRleHQtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICAgICAgICAgICAgaWNvbj1cIm1kaS1zdWJkaXJlY3RvcnktYXJyb3ctcmlnaHRcIlxuICAgICAgICAgICAgICAgICAgICBAY2xpY2s9XCJlbWl0KCdzZWxlY3RDYXRlZ29yeScsIGNoKVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIHt7IGNoIH19XG4gICAgICAgICAgICAgICAgICA8L3EtY2hpcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IHYtZWxzZSBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktNiB0ZXh0LWl0YWxpY1wiPlxuICAgICAgICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubm9DaGlsZHJlbicpIH19XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvcS10YWItcGFuZWw+XG4gICAgICA8L3EtdGFiLXBhbmVscz5cblxuICAgICAgPFN5bmNocm9uaWNDYXRlZ29yeVBpY2tlckRpYWxvZ1xuICAgICAgICB2LW1vZGVsPVwibWVyZ2VQaWNrZXJPcGVuXCJcbiAgICAgICAgOnJlcG9ydD1cInJlcG9ydFwiXG4gICAgICAgIDpleGNsdWRlLWtleT1cIm5vZGUua2V5XCJcbiAgICAgICAgOnNvdXJjZS1kaXNwbGF5LW5hbWU9XCJub2RlLmRpc3BsYXlOYW1lXCJcbiAgICAgICAgQGNvbmZpcm09XCJvbkNvbmZpcm1NZXJnZVRhcmdldFwiXG4gICAgICAvPlxuICAgIDwvdGVtcGxhdGU+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUXVhc2FyIH0gZnJvbSAncXVhc2FyJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7XG4gIEdlbmVyaWNTeW5jaHJvbmljQXVkaXROb2RlLFxuICBSYXdTc2NSZWNvcmQsXG4gIFN5bmNocm9uaWNBdWRpdEZpbHRlcixcbiAgU3luY2hyb25pY0F1ZGl0UmVwb3J0LFxuICBTeW5jaHJvbmljSXNzdWUsXG4gIFN5bmNocm9uaWNJc3N1ZVNldmVyaXR5LFxuICBTeW5jaHJvbmljSXNzdWVUeXBlXG59IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdCdcbmltcG9ydCB0eXBlIHsgU3luY2hyb25pY05vdGF0aW9uIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcbmltcG9ydCBTeW5jaHJvbmljQ2F0ZWdvcnlQaWNrZXJEaWFsb2cgZnJvbSAnLi9TeW5jaHJvbmljQ2F0ZWdvcnlQaWNrZXJEaWFsb2cudnVlJ1xuaW1wb3J0IFN5bmNocm9uaWNDb250ZXh0TWluaUdyYXBoIGZyb20gJy4vU3luY2hyb25pY0NvbnRleHRNaW5pR3JhcGgudnVlJ1xuaW1wb3J0IFN5bmNocm9uaWNJc3N1ZURpYWdyYW0gZnJvbSAnLi9TeW5jaHJvbmljSXNzdWVEaWFncmFtLnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljTW9tZW50TW9kZWxHcmFwaCBmcm9tICcuL1N5bmNocm9uaWNNb21lbnRNb2RlbEdyYXBoLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljQ2F0ZWdvcnlJbnNwZWN0b3InXG59KVxuXG5jb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczx7XG4gIC8qKiBDdXJyZW50bHkgc2VsZWN0ZWQgZ2VuZXJpYyBzeW5jaHJvbmljIGNhdGVnb3J5IG5vZGUsIG9yIG51bGwuICovXG4gIG5vZGU6IEdlbmVyaWNTeW5jaHJvbmljQXVkaXROb2RlIHwgbnVsbFxuICAvKiogQ29tcGxldGUgbGl2ZSBzeW5jaHJvbmljIGF1ZGl0IHJlcG9ydCAodXNlZCBieSB0aGUgaGllcmFyY2hpY2FsIE1lcmdlIHBpY2tlcikuICovXG4gIHJlcG9ydDogU3luY2hyb25pY0F1ZGl0UmVwb3J0XG4gIC8qKiBQcmUtaW5kZXhlZCBTU0MgcmVjb3JkcyBncm91cGVkIGJ5IG1vZGVsSWQgZm9yIHplcm8tT1JNIG1vbWVudCBncmFwaCByZW5kZXJpbmcuICovXG4gIHJlY29yZHNCeU1vZGVsSWQ/OiBNYXA8c3RyaW5nLCBSYXdTc2NSZWNvcmRbXT4gfCB1bmRlZmluZWRcbiAgLyoqIEFsbCBleGlzdGluZyBnZW5lcmljIGNhdGVnb3J5IGtleXMgaW4gdGhlIHByb2plY3QgKGZvciBtZXJnZSBoaW50cykuICovXG4gIGFsbENhdGVnb3J5S2V5czogc3RyaW5nW11cbiAgLyoqIEFjdGl2ZSB0b3AtYmFyIGRpYWdub3N0aWMgZmlsdGVyIHNvIHRoZSBtYXRjaGluZyBpc3N1ZSB0YWIgb3BlbnMgZmlyc3QuICovXG4gIHByZWZlcnJlZElzc3VlRmlsdGVyPzogU3luY2hyb25pY0F1ZGl0RmlsdGVyXG4gIC8qKiBBY3RpdmUgU1ZHIHJlbGF0aW9uIG5vdGF0aW9uIChVTUwgdnMgSGlzdG9yaWMpLiAqL1xuICBub3RhdGlvbj86IFN5bmNocm9uaWNOb3RhdGlvblxufT4oKSwge1xuICByZWNvcmRzQnlNb2RlbElkOiB1bmRlZmluZWQsXG4gIHByZWZlcnJlZElzc3VlRmlsdGVyOiAnYWxsJyxcbiAgbm90YXRpb246ICd1bWwnXG59KVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3NlbGVjdENhdGVnb3J5Jywga2V5OiBzdHJpbmcpOiB2b2lkXG4gIChlOiAncmVuYW1lT3JNZXJnZScsIHBheWxvYWQ6IHsgc291cmNlS2V5OiBzdHJpbmc7IHRhcmdldE5hbWU6IHN0cmluZyB9KTogdm9pZFxuICAoZTogJ21lcmdlSW50bycsIHBheWxvYWQ6IHsgc291cmNlS2V5OiBzdHJpbmc7IHRhcmdldE5hbWU6IHN0cmluZyB9KTogdm9pZFxuICAoZTogJ3VuaWZ5QWJzdHJhY3Rpb24nLCBwYXlsb2FkOiB7IGNhdGVnb3J5S2V5OiBzdHJpbmc7IHRhcmdldFR5cGU6ICcnIHwgJ2FnZ3JlZ2F0aW9uJyB8ICdzcGVjaWFsaXphdGlvbicgfSk6IHZvaWRcbiAgKGU6ICd0b2dnbGVTbGFzaCcsIHBheWxvYWQ6IHsgY2F0ZWdvcnlLZXk6IHN0cmluZzsgZW5hYmxlOiBib29sZWFuIH0pOiB2b2lkXG4gIChlOiAnaGFybW9uaXplQ29sb3InLCBwYXlsb2FkOiB7IGNhdGVnb3J5S2V5OiBzdHJpbmc7IGNvbG9yOiBzdHJpbmcgfSk6IHZvaWRcbiAgKGU6ICdncm91cFVuZGVyUGFyZW50JywgcGF5bG9hZDogeyBjYXRlZ29yeUtleTogc3RyaW5nOyBwYXJlbnROYW1lOiBzdHJpbmcgfSk6IHZvaWRcbiAgKGU6ICdncm91cFJvb3RzVW5kZXJQYXJlbnQnLCBwYXlsb2FkOiB7IGNhdGVnb3J5S2V5OiBzdHJpbmc7IHBhcmVudE5hbWU6IHN0cmluZyB9KTogdm9pZFxuICAoZTogJ2RlbGV0ZUNhdGVnb3J5JywgY2F0ZWdvcnlLZXk6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdvcGVuTW9tZW50JywgcGF5bG9hZDogeyBpbnRlcnZpZXdJZDogc3RyaW5nOyBtb21lbnRJZDogc3RyaW5nOyBtb2RlbElkOiBzdHJpbmcgfSk6IHZvaWRcbn0+KClcblxuY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IGRyYWZ0TmFtZSA9IHJlZignJylcbmNvbnN0IGFjdGl2ZVRhYiA9IHJlZignaW5zdGFuY2VzJylcbmNvbnN0IG1lcmdlUGlja2VyT3BlbiA9IHJlZihmYWxzZSlcblxuZnVuY3Rpb24gaXNzdWVTZXZlcml0eVJhbmsgKHNldjogU3luY2hyb25pY0lzc3VlU2V2ZXJpdHkpOiBudW1iZXIge1xuICBpZiAoc2V2ID09PSAnZXJyb3InKSByZXR1cm4gM1xuICBpZiAoc2V2ID09PSAnd2FybmluZycpIHJldHVybiAyXG4gIHJldHVybiAxXG59XG5cbmNvbnN0IHNvcnRlZElzc3VlcyA9IGNvbXB1dGVkPFN5bmNocm9uaWNJc3N1ZVtdPigoKSA9PiB7XG4gIGlmICghcHJvcHMubm9kZSkgcmV0dXJuIFtdXG4gIHJldHVybiBbLi4ucHJvcHMubm9kZS5pc3N1ZXNdLnNvcnQoXG4gICAgKGEsIGIpID0+IGlzc3VlU2V2ZXJpdHlSYW5rKGIuc2V2ZXJpdHkpIC0gaXNzdWVTZXZlcml0eVJhbmsoYS5zZXZlcml0eSlcbiAgKVxufSlcblxuZnVuY3Rpb24gcGlja0RlZmF1bHRUYWIgKG5vZGU6IEdlbmVyaWNTeW5jaHJvbmljQXVkaXROb2RlIHwgbnVsbCk6IHN0cmluZyB7XG4gIGlmICghbm9kZSkgcmV0dXJuICdpbnN0YW5jZXMnXG4gIGNvbnN0IHByZWYgPSBwcm9wcy5wcmVmZXJyZWRJc3N1ZUZpbHRlclxuICBpZiAocHJlZiAmJiBwcmVmICE9PSAnYWxsJykge1xuICAgIGNvbnN0IGV4YWN0TWF0Y2ggPSBub2RlLmlzc3Vlcy5maW5kKChpKSA9PiBpLnR5cGUgPT09IHByZWYpXG4gICAgaWYgKGV4YWN0TWF0Y2gpIHJldHVybiBgaXNzdWU6JHtleGFjdE1hdGNoLnR5cGV9YFxuICAgIGlmIChwcmVmID09PSAnZXJyb3InIHx8IHByZWYgPT09ICd3YXJuaW5nJyB8fCBwcmVmID09PSAnaW5mbycpIHtcbiAgICAgIGNvbnN0IHNldk1hdGNoID0gWy4uLm5vZGUuaXNzdWVzXVxuICAgICAgICAuc29ydCgoYSwgYikgPT4gaXNzdWVTZXZlcml0eVJhbmsoYi5zZXZlcml0eSkgLSBpc3N1ZVNldmVyaXR5UmFuayhhLnNldmVyaXR5KSlcbiAgICAgICAgLmZpbmQoKGkpID0+IGkuc2V2ZXJpdHkgPT09IHByZWYpXG4gICAgICBpZiAoc2V2TWF0Y2gpIHJldHVybiBgaXNzdWU6JHtzZXZNYXRjaC50eXBlfWBcbiAgICB9XG4gIH1cbiAgcmV0dXJuICdpbnN0YW5jZXMnXG59XG5cbndhdGNoKFxuICBbKCkgPT4gcHJvcHMubm9kZT8ua2V5LCAoKSA9PiBwcm9wcy5wcmVmZXJyZWRJc3N1ZUZpbHRlcl0sXG4gICgpID0+IHtcbiAgICBkcmFmdE5hbWUudmFsdWUgPSBwcm9wcy5ub2RlPy5kaXNwbGF5TmFtZSA/PyAnJ1xuICAgIGFjdGl2ZVRhYi52YWx1ZSA9IHBpY2tEZWZhdWx0VGFiKHByb3BzLm5vZGUpXG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH1cbilcblxuLy8gSWYgdGhlIGFjdGl2ZSBpc3N1ZSB0YWIgd2FzIHJlc29sdmVkIGJ5IGEgcXVpY2sgZml4LCBmYWxsIGJhY2sgY2xlYW5seVxud2F0Y2goXG4gICgpID0+IHByb3BzLm5vZGU/Lmlzc3Vlcy5tYXAoKGkpID0+IGkudHlwZSkuam9pbignLCcpLFxuICAoKSA9PiB7XG4gICAgaWYgKCFwcm9wcy5ub2RlKSByZXR1cm5cbiAgICBpZiAoYWN0aXZlVGFiLnZhbHVlLnN0YXJ0c1dpdGgoJ2lzc3VlOicpKSB7XG4gICAgICBjb25zdCB0YXJnZXRUeXBlID0gYWN0aXZlVGFiLnZhbHVlLnNsaWNlKCdpc3N1ZTonLmxlbmd0aClcbiAgICAgIGNvbnN0IHN0aWxsRXhpc3RzID0gcHJvcHMubm9kZS5pc3N1ZXMuc29tZSgoaSkgPT4gaS50eXBlID09PSB0YXJnZXRUeXBlKVxuICAgICAgaWYgKCFzdGlsbEV4aXN0cykge1xuICAgICAgICBhY3RpdmVUYWIudmFsdWUgPSBwaWNrRGVmYXVsdFRhYihwcm9wcy5ub2RlKVxuICAgICAgfVxuICAgIH1cbiAgfVxuKVxuXG5jb25zdCB0cmltbWVkRHJhZnQgPSBjb21wdXRlZCgoKSA9PiBkcmFmdE5hbWUudmFsdWUudHJpbSgpKVxuXG5jb25zdCBhbGxDYXRlZ29yeURlc2NyaXB0ZW1zID0gY29tcHV0ZWQoKCkgPT4ge1xuICBpZiAoIXByb3BzLm5vZGUpIHJldHVybiBbXVxuICBjb25zdCBpdGVtczogQXJyYXk8eyBpZDogc3RyaW5nOyB0ZXh0OiBzdHJpbmc7IGludGVydmlld0xhYmVsOiBzdHJpbmc7IG1vbWVudE5hbWU6IHN0cmluZyB9PiA9IFtdXG4gIGZvciAoY29uc3QgaW5zdCBvZiBwcm9wcy5ub2RlLmluc3RhbmNlcykge1xuICAgIGZvciAoY29uc3QgZCBvZiBpbnN0LmRlc2NyaXB0ZW1zKSB7XG4gICAgICBpdGVtcy5wdXNoKHtcbiAgICAgICAgaWQ6IGAke2luc3QuaWR9OiR7ZC5pZH1gLFxuICAgICAgICB0ZXh0OiBkLnRleHQsXG4gICAgICAgIGludGVydmlld0xhYmVsOiBpbnN0LmludGVydmlld0xhYmVsLFxuICAgICAgICBtb21lbnROYW1lOiBpbnN0Lm1vbWVudE5hbWVcbiAgICAgIH0pXG4gICAgfVxuICB9XG4gIHJldHVybiBpdGVtc1xufSlcblxuaW50ZXJmYWNlIEluc3RhbmNlUHJvYmxlbUJhZGdlIHtcbiAga2V5OiBzdHJpbmdcbiAgbGFiZWw6IHN0cmluZ1xuICBjb2xvcjogc3RyaW5nXG4gIHRleHRDb2xvcjogc3RyaW5nXG4gIHRvb2x0aXA6IHN0cmluZ1xufVxuXG4vKipcbiAqIFJldHVybiBPTkxZIHRoZSBpZGVudGlmaWVkIGRpYWdub3N0aWMgcHJvYmxlbSBiYWRnZXMgdGhhdCBhcHBseSB0byB0aGlzXG4gKiBzcGVjaWZpYyBtb21lbnQgaW5zdGFuY2UsIGNvdmVyaW5nIGFsbCAxMSBpc3N1ZSB0eXBlcyBzeXN0ZW1hdGljYWxseVxuICogKG9yZGVyZWQgRXJyb3IgLT4gV2FybmluZyAtPiBJbmZvKSwgZWFjaCB3aXRoIGFuIGV4cGxhbmF0b3J5IHRvb2x0aXAuXG4gKlxuICogLSBXaGVuIGBzY29wZUlzc3VlVHlwZWAgaXMgb21pdHRlZCAoYEFsbCBpbnN0YW5jZXNgIHRhYiksIHJldHVybnMgZXZlcnlcbiAqICAgcHJvYmxlbSBhZmZlY3RpbmcgYGluc3RgLlxuICogLSBXaGVuIGBzY29wZUlzc3VlVHlwZWAgaXMgcHJvdmlkZWQgKGFuIGlzc3VlIHRhYiksIHJldHVybnMgdGhlIGJhZGdlIGZvclxuICogICB0aGF0IHNwZWNpZmljIGlzc3VlIG9uIHRoZSBmaWx0ZXJlZCBpbnN0YW5jZS5cbiAqL1xuZnVuY3Rpb24gaW5zdGFuY2VQcm9ibGVtQmFkZ2VzIChcbiAgaW5zdDogUmF3U3NjUmVjb3JkLFxuICBzY29wZUlzc3VlVHlwZT86IFN5bmNocm9uaWNJc3N1ZVR5cGVcbik6IEluc3RhbmNlUHJvYmxlbUJhZGdlW10ge1xuICBjb25zdCBub2RlID0gcHJvcHMubm9kZVxuICBpZiAoIW5vZGUpIHJldHVybiBbXVxuXG4gIGNvbnN0IGlzc3VlQnlUeXBlID0gbmV3IE1hcDxTeW5jaHJvbmljSXNzdWVUeXBlLCBTeW5jaHJvbmljSXNzdWU+KFxuICAgIG5vZGUuaXNzdWVzLm1hcCgoaSkgPT4gW2kudHlwZSwgaV0pXG4gIClcbiAgY29uc3QgYmFkZ2VzOiBJbnN0YW5jZVByb2JsZW1CYWRnZVtdID0gW11cbiAgY29uc3QgZ2V0SXNzdWUgPSAodHlwZTogU3luY2hyb25pY0lzc3VlVHlwZSk6IFN5bmNocm9uaWNJc3N1ZSB8IHVuZGVmaW5lZCA9PiB7XG4gICAgaWYgKHNjb3BlSXNzdWVUeXBlICYmIHNjb3BlSXNzdWVUeXBlICE9PSB0eXBlKSByZXR1cm4gdW5kZWZpbmVkXG4gICAgcmV0dXJuIGlzc3VlQnlUeXBlLmdldCh0eXBlKVxuICB9XG5cbiAgLy8gMS4gRVJST1JTIChyZWQpXG4gIGNvbnN0IGN5Y2xlSXNzdWUgPSBnZXRJc3N1ZSgnY3ljbGUnKVxuICBpZiAoY3ljbGVJc3N1ZSkge1xuICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgIGtleTogJ2N5Y2xlJyxcbiAgICAgIGxhYmVsOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUN5Y2xlJyksXG4gICAgICBjb2xvcjogJ3JlZC0xJyxcbiAgICAgIHRleHRDb2xvcjogJ25lZ2F0aXZlJyxcbiAgICAgIHRvb2x0aXA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQ3ljbGVEZXNjJywge1xuICAgICAgICBwYXRoOiAoY3ljbGVJc3N1ZS5kZXRhaWxzLmN5Y2xlUGF0aCA/PyBbXSkuam9pbignIOKGkiAnKVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgaWYgKGdldElzc3VlKCdhYnN0cmFjdGlvbl9jb25mbGljdCcpICYmIGluc3QuY2hpbGRyZW5HZW5lcmljTmFtZXMubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGFic0xhYmVsID1cbiAgICAgIGluc3QuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXG4gICAgICAgID8gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubGVnZW5kQWdncmVnYXRpb24nKVxuICAgICAgICA6IGluc3QuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nXG4gICAgICAgICAgPyB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5sZWdlbmRTcGVjaWFsaXphdGlvbicpXG4gICAgICAgICAgOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5hYnN0cmFjdGlvbkdlbmVyaWNMYWJlbCcpXG4gICAgYmFkZ2VzLnB1c2goe1xuICAgICAga2V5OiAnYWJzdHJhY3Rpb25fY29uZmxpY3QnLFxuICAgICAgbGFiZWw6IGAke3QoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlQWJzdHJhY3Rpb24nKX06ICR7YWJzTGFiZWx9YCxcbiAgICAgIGNvbG9yOiAncmVkLTEnLFxuICAgICAgdGV4dENvbG9yOiAnbmVnYXRpdmUnLFxuICAgICAgdG9vbHRpcDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaW5zdGFuY2VQcm9ibGVtQWJzdHJhY3Rpb25Ub29sdGlwJywge1xuICAgICAgICB0eXBlOiBhYnNMYWJlbCxcbiAgICAgICAgY2F0ZWdvcnk6IG5vZGUuZGlzcGxheU5hbWVcbiAgICAgIH0pXG4gICAgfSlcbiAgfVxuXG4gIC8vIDIuIFdBUk5JTkdTIChhbWJlcilcbiAgaWYgKGdldElzc3VlKCdtdWx0aV9wYXJlbnQnKSAmJiBpbnN0LnBhcmVudEdlbmVyaWNOYW1lKSB7XG4gICAgYmFkZ2VzLnB1c2goe1xuICAgICAga2V5OiAnbXVsdGlfcGFyZW50JyxcbiAgICAgIGxhYmVsOiBgJHt0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZU11bHRpUGFyZW50Jyl9OiDihpIgJHtpbnN0LnBhcmVudEdlbmVyaWNOYW1lfWAsXG4gICAgICBjb2xvcjogJ2FtYmVyLTInLFxuICAgICAgdGV4dENvbG9yOiAnYW1iZXItMTAnLFxuICAgICAgdG9vbHRpcDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaW5zdGFuY2VQcm9ibGVtTXVsdGlQYXJlbnRUb29sdGlwJywge1xuICAgICAgICBwYXJlbnQ6IGluc3QucGFyZW50R2VuZXJpY05hbWUsXG4gICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lXG4gICAgICB9KVxuICAgIH0pXG4gIH1cblxuICBpZiAoZ2V0SXNzdWUoJ3BhcnRpYWxfcm9vdCcpKSB7XG4gICAgaWYgKCFpbnN0LmlzUm9vdEluc3RhbmNlICYmIGluc3QucGFyZW50R2VuZXJpY05hbWUpIHtcbiAgICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgICAga2V5OiAncGFydGlhbF9yb290X2NoaWxkJyxcbiAgICAgICAgbGFiZWw6IGAke3QoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlUGFydGlhbFJvb3QnKX06IOKGkiAke2luc3QucGFyZW50R2VuZXJpY05hbWV9YCxcbiAgICAgICAgY29sb3I6ICdhbWJlci0yJyxcbiAgICAgICAgdGV4dENvbG9yOiAnYW1iZXItMTAnLFxuICAgICAgICB0b29sdGlwOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pbnN0YW5jZVByb2JsZW1QYXJ0aWFsUm9vdENoaWxkVG9vbHRpcCcsIHtcbiAgICAgICAgICBwYXJlbnQ6IGluc3QucGFyZW50R2VuZXJpY05hbWUsXG4gICAgICAgICAgY2F0ZWdvcnk6IG5vZGUuZGlzcGxheU5hbWVcbiAgICAgICAgfSlcbiAgICAgIH0pXG4gICAgfSBlbHNlIGlmIChpbnN0LmlzUm9vdEluc3RhbmNlKSB7XG4gICAgICBiYWRnZXMucHVzaCh7XG4gICAgICAgIGtleTogJ3BhcnRpYWxfcm9vdF9yb290JyxcbiAgICAgICAgbGFiZWw6IGAke3QoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlUGFydGlhbFJvb3QnKX06ICR7dCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIucm9vdEJhZGdlJyl9YCxcbiAgICAgICAgY29sb3I6ICdhbWJlci0yJyxcbiAgICAgICAgdGV4dENvbG9yOiAnYW1iZXItMTAnLFxuICAgICAgICB0b29sdGlwOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pbnN0YW5jZVByb2JsZW1QYXJ0aWFsUm9vdFJvb3RUb29sdGlwJywge1xuICAgICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lXG4gICAgICAgIH0pXG4gICAgICB9KVxuICAgIH1cbiAgfVxuXG4gIGlmIChcbiAgICBnZXRJc3N1ZSgnbWlzc2luZ19kZXNjcmlwdGVtJykgJiZcbiAgICBpbnN0LmNoaWxkcmVuR2VuZXJpY05hbWVzLmxlbmd0aCA9PT0gMCAmJlxuICAgIGluc3QuZGVzY3JpcHRlbXMubGVuZ3RoID09PSAwXG4gICkge1xuICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgIGtleTogJ21pc3NpbmdfZGVzY3JpcHRlbScsXG4gICAgICBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVNaXNzaW5nRGVzY3JpcHRlbScpLFxuICAgICAgY29sb3I6ICdhbWJlci0yJyxcbiAgICAgIHRleHRDb2xvcjogJ2FtYmVyLTEwJyxcbiAgICAgIHRvb2x0aXA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm5vRGVzY3JpcHRlbXNPbkluc3RhbmNlJylcbiAgICB9KVxuICB9XG5cbiAgaWYgKGdldElzc3VlKCdkdWFsX3JvbGUnKSkge1xuICAgIGNvbnN0IGlzSW50ZXJuYWwgPSBpbnN0LmNoaWxkcmVuR2VuZXJpY05hbWVzLmxlbmd0aCA+IDBcbiAgICBjb25zdCByb2xlTGFiZWwgPSBpc0ludGVybmFsXG4gICAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmluc3RhbmNlUm9sZUludGVybmFsQmFkZ2UnKVxuICAgICAgOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pbnN0YW5jZVJvbGVMZWFmQmFkZ2UnKVxuICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgIGtleTogJ2R1YWxfcm9sZScsXG4gICAgICBsYWJlbDogYCR7dCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVEdWFsUm9sZScpfTogJHtyb2xlTGFiZWx9YCxcbiAgICAgIGNvbG9yOiAnYW1iZXItMicsXG4gICAgICB0ZXh0Q29sb3I6ICdhbWJlci0xMCcsXG4gICAgICB0b29sdGlwOiBpc0ludGVybmFsXG4gICAgICAgID8gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaW5zdGFuY2VQcm9ibGVtRHVhbFJvbGVJbnRlcm5hbFRvb2x0aXAnLCB7XG4gICAgICAgICAgY2F0ZWdvcnk6IG5vZGUuZGlzcGxheU5hbWVcbiAgICAgICAgfSlcbiAgICAgICAgOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pbnN0YW5jZVByb2JsZW1EdWFsUm9sZUxlYWZUb29sdGlwJywge1xuICAgICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lXG4gICAgICAgIH0pXG4gICAgfSlcbiAgfVxuXG4gIGlmIChnZXRJc3N1ZSgnY29sb3JfY29uZmxpY3QnKSkge1xuICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgIGtleTogJ2NvbG9yX2NvbmZsaWN0JyxcbiAgICAgIGxhYmVsOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUNvbG9yJyksXG4gICAgICBjb2xvcjogJ2FtYmVyLTInLFxuICAgICAgdGV4dENvbG9yOiAnYW1iZXItMTAnLFxuICAgICAgdG9vbHRpcDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaW5zdGFuY2VQcm9ibGVtQ29sb3JUb29sdGlwJywge1xuICAgICAgICBjYXRlZ29yeTogbm9kZS5kaXNwbGF5TmFtZVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgLy8gMy4gSU5GTyAvIENPTlZFUkdFTkNFIChsaWdodC1ibHVlKVxuICBjb25zdCBuZWFyRHVwSXNzdWUgPSBnZXRJc3N1ZSgnbmVhcl9kdXBsaWNhdGUnKVxuICBpZiAobmVhckR1cElzc3VlKSB7XG4gICAgYmFkZ2VzLnB1c2goe1xuICAgICAga2V5OiAnbmVhcl9kdXBsaWNhdGUnLFxuICAgICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlTmVhckR1cGxpY2F0ZScpLFxuICAgICAgY29sb3I6ICdsaWdodC1ibHVlLTEnLFxuICAgICAgdGV4dENvbG9yOiAnbGlnaHQtYmx1ZS0xMCcsXG4gICAgICB0b29sdGlwOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZU5lYXJEdXBsaWNhdGVEZXNjJywge1xuICAgICAgICBwZWVyczogKG5lYXJEdXBJc3N1ZS5kZXRhaWxzLm5lYXJEdXBsaWNhdGVQZWVycyA/PyBbXSkuam9pbignLCAnKVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgaWYgKGdldElzc3VlKCdkZWZhdWx0X25hbWUnKSkge1xuICAgIGJhZGdlcy5wdXNoKHtcbiAgICAgIGtleTogJ2RlZmF1bHRfbmFtZScsXG4gICAgICBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVEZWZhdWx0TmFtZScpLFxuICAgICAgY29sb3I6ICdsaWdodC1ibHVlLTEnLFxuICAgICAgdGV4dENvbG9yOiAnbGlnaHQtYmx1ZS0xMCcsXG4gICAgICB0b29sdGlwOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZURlZmF1bHROYW1lRGVzYycpXG4gICAgfSlcbiAgfVxuXG4gIGlmIChnZXRJc3N1ZSgnbm9fcGFyZW50JykpIHtcbiAgICBiYWRnZXMucHVzaCh7XG4gICAgICBrZXk6ICdub19wYXJlbnQnLFxuICAgICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlTm9QYXJlbnQnKSxcbiAgICAgIGNvbG9yOiAnbGlnaHQtYmx1ZS0xJyxcbiAgICAgIHRleHRDb2xvcjogJ2xpZ2h0LWJsdWUtMTAnLFxuICAgICAgdG9vbHRpcDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVOb1BhcmVudERlc2MnKVxuICAgIH0pXG4gIH1cblxuICBpZiAoZ2V0SXNzdWUoJ3NpbmdsZXRvbicpKSB7XG4gICAgYmFkZ2VzLnB1c2goe1xuICAgICAga2V5OiAnc2luZ2xldG9uJyxcbiAgICAgIGxhYmVsOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZVNpbmdsZXRvbicpLFxuICAgICAgY29sb3I6ICdsaWdodC1ibHVlLTEnLFxuICAgICAgdGV4dENvbG9yOiAnbGlnaHQtYmx1ZS0xMCcsXG4gICAgICB0b29sdGlwOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZVNpbmdsZXRvbkRlc2MnKVxuICAgIH0pXG4gIH1cblxuICByZXR1cm4gYmFkZ2VzXG59XG5cbi8qKlxuICogUmV0dXJuIE9OTFkgdGhlIHNwZWNpZmljIGluc3RhbmNlcyByZWxldmFudCB0byB0aGUgZ2l2ZW4gaXNzdWUgdGFiLlxuICovXG5mdW5jdGlvbiBpbnN0YW5jZXNGb3JJc3N1ZSAoaXNzdWU6IFN5bmNocm9uaWNJc3N1ZSk6IFJhd1NzY1JlY29yZFtdIHtcbiAgY29uc3QgYWxsID0gcHJvcHMubm9kZT8uaW5zdGFuY2VzID8/IFtdXG4gIHN3aXRjaCAoaXNzdWUudHlwZSkge1xuICAgIGNhc2UgJ21pc3NpbmdfZGVzY3JpcHRlbSc6XG4gICAgICByZXR1cm4gYWxsLmZpbHRlcigoaSkgPT4gaS5jaGlsZHJlbkdlbmVyaWNOYW1lcy5sZW5ndGggPT09IDAgJiYgaS5kZXNjcmlwdGVtcy5sZW5ndGggPT09IDApXG4gICAgY2FzZSAncGFydGlhbF9yb290JzpcbiAgICAgIHJldHVybiBbLi4uYWxsXS5zb3J0KChhLCBiKSA9PiBOdW1iZXIoYi5pc1Jvb3RJbnN0YW5jZSkgLSBOdW1iZXIoYS5pc1Jvb3RJbnN0YW5jZSkpXG4gICAgY2FzZSAnYWJzdHJhY3Rpb25fY29uZmxpY3QnOlxuICAgICAgcmV0dXJuIGFsbC5maWx0ZXIoKGkpID0+IGkuY2hpbGRyZW5HZW5lcmljTmFtZXMubGVuZ3RoID4gMClcbiAgICBjYXNlICdtdWx0aV9wYXJlbnQnOlxuICAgICAgcmV0dXJuIGFsbC5maWx0ZXIoKGkpID0+ICFpLmlzUm9vdEluc3RhbmNlICYmIEJvb2xlYW4oaS5wYXJlbnRHZW5lcmljTmFtZSkpXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBhbGxcbiAgfVxufVxuXG5jb25zdCBjYW5BcHBseVJlbmFtZSA9IGNvbXB1dGVkKCgpID0+XG4gIEJvb2xlYW4ocHJvcHMubm9kZSAmJiB0cmltbWVkRHJhZnQudmFsdWUgJiYgdHJpbW1lZERyYWZ0LnZhbHVlICE9PSBwcm9wcy5ub2RlLmRpc3BsYXlOYW1lKVxuKVxuXG5jb25zdCBpc01lcmdlVGFyZ2V0ID0gY29tcHV0ZWQoKCkgPT5cbiAgQm9vbGVhbihcbiAgICBwcm9wcy5ub2RlICYmXG4gICAgdHJpbW1lZERyYWZ0LnZhbHVlICYmXG4gICAgdHJpbW1lZERyYWZ0LnZhbHVlICE9PSBwcm9wcy5ub2RlLmRpc3BsYXlOYW1lICYmXG4gICAgcHJvcHMuYWxsQ2F0ZWdvcnlLZXlzLmluY2x1ZGVzKHRyaW1tZWREcmFmdC52YWx1ZSlcbiAgKVxuKVxuXG5mdW5jdGlvbiBvbkFwcGx5UmVuYW1lICgpOiB2b2lkIHtcbiAgaWYgKCFwcm9wcy5ub2RlIHx8ICFjYW5BcHBseVJlbmFtZS52YWx1ZSkgcmV0dXJuXG4gIGVtaXQoJ3JlbmFtZU9yTWVyZ2UnLCB7XG4gICAgc291cmNlS2V5OiBwcm9wcy5ub2RlLmtleSxcbiAgICB0YXJnZXROYW1lOiB0cmltbWVkRHJhZnQudmFsdWVcbiAgfSlcbn1cblxuZnVuY3Rpb24gb25Qcm9tcHRNZXJnZUludG8gKCk6IHZvaWQge1xuICBpZiAoIXByb3BzLm5vZGUpIHJldHVyblxuICBtZXJnZVBpY2tlck9wZW4udmFsdWUgPSB0cnVlXG59XG5cbmZ1bmN0aW9uIG9uQ29uZmlybU1lcmdlVGFyZ2V0ICh0YXJnZXROYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgaWYgKCFwcm9wcy5ub2RlKSByZXR1cm5cbiAgY29uc3QgdHJpbW1lZCA9ICh0YXJnZXROYW1lIHx8ICcnKS50cmltKClcbiAgaWYgKHRyaW1tZWQgJiYgdHJpbW1lZCAhPT0gcHJvcHMubm9kZS5rZXkpIHtcbiAgICBlbWl0KCdtZXJnZUludG8nLCB7IHNvdXJjZUtleTogcHJvcHMubm9kZS5rZXksIHRhcmdldE5hbWU6IHRyaW1tZWQgfSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvblByb21wdEdyb3VwVW5kZXJQYXJlbnQgKCk6IHZvaWQge1xuICBpZiAoIXByb3BzLm5vZGUpIHJldHVyblxuICBjb25zdCBjdXJyZW50S2V5ID0gcHJvcHMubm9kZS5rZXlcbiAgJHEuZGlhbG9nKHtcbiAgICB0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZ3JvdXBVbmRlckRpYWxvZ1RpdGxlJyksXG4gICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZ3JvdXBVbmRlckRpYWxvZ01lc3NhZ2UnLCB7XG4gICAgICBjYXRlZ29yeTogcHJvcHMubm9kZS5kaXNwbGF5TmFtZVxuICAgIH0pLFxuICAgIHByb21wdDoge1xuICAgICAgbW9kZWw6ICcnLFxuICAgICAgdHlwZTogJ3RleHQnXG4gICAgfSxcbiAgICBjYW5jZWw6IHRydWUsXG4gICAgcGVyc2lzdGVudDogdHJ1ZVxuICB9KS5vbk9rKChwYXJlbnROYW1lOiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCB0cmltbWVkID0gKHBhcmVudE5hbWUgfHwgJycpLnRyaW0oKVxuICAgIGlmICh0cmltbWVkICYmIHRyaW1tZWQgIT09IHByb3BzLm5vZGU/LmRpc3BsYXlOYW1lKSB7XG4gICAgICBlbWl0KCdncm91cFVuZGVyUGFyZW50JywgeyBjYXRlZ29yeUtleTogY3VycmVudEtleSwgcGFyZW50TmFtZTogdHJpbW1lZCB9KVxuICAgIH1cbiAgfSlcbn1cblxuZnVuY3Rpb24gb25Qcm9tcHRHcm91cFJvb3RzVW5kZXJQYXJlbnQgKCk6IHZvaWQge1xuICBpZiAoIXByb3BzLm5vZGUpIHJldHVyblxuICBjb25zdCBjdXJyZW50S2V5ID0gcHJvcHMubm9kZS5rZXlcbiAgJHEuZGlhbG9nKHtcbiAgICB0aXRsZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZ3JvdXBSb290c0RpYWxvZ1RpdGxlJyksXG4gICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZ3JvdXBSb290c0RpYWxvZ01lc3NhZ2UnLCB7XG4gICAgICBjb3VudDogcHJvcHMubm9kZS5yb290Q291bnQsXG4gICAgICBjYXRlZ29yeTogcHJvcHMubm9kZS5kaXNwbGF5TmFtZVxuICAgIH0pLFxuICAgIHByb21wdDoge1xuICAgICAgbW9kZWw6ICcnLFxuICAgICAgdHlwZTogJ3RleHQnXG4gICAgfSxcbiAgICBjYW5jZWw6IHRydWUsXG4gICAgcGVyc2lzdGVudDogdHJ1ZVxuICB9KS5vbk9rKChwYXJlbnROYW1lOiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCB0cmltbWVkID0gKHBhcmVudE5hbWUgfHwgJycpLnRyaW0oKVxuICAgIGlmICh0cmltbWVkICYmIHRyaW1tZWQgIT09IHByb3BzLm5vZGU/LmRpc3BsYXlOYW1lKSB7XG4gICAgICBlbWl0KCdncm91cFJvb3RzVW5kZXJQYXJlbnQnLCB7IGNhdGVnb3J5S2V5OiBjdXJyZW50S2V5LCBwYXJlbnROYW1lOiB0cmltbWVkIH0pXG4gICAgfVxuICB9KVxufVxuXG5mdW5jdGlvbiBvbkNvbmZpcm1EZWxldGVDYXRlZ29yeSAoKTogdm9pZCB7XG4gIGlmICghcHJvcHMubm9kZSkgcmV0dXJuXG4gIGNvbnN0IGN1cnJlbnRLZXkgPSBwcm9wcy5ub2RlLmtleVxuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kZWxldGVEaWFsb2dUaXRsZScpLFxuICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmRlbGV0ZURpYWxvZ01lc3NhZ2UnLCB7XG4gICAgICBjYXRlZ29yeTogcHJvcHMubm9kZS5kaXNwbGF5TmFtZSB8fCBjdXJyZW50S2V5LFxuICAgICAgY291bnQ6IHByb3BzLm5vZGUuaW5zdGFuY2VDb3VudFxuICAgIH0pLFxuICAgIGNhbmNlbDogdHJ1ZSxcbiAgICBwZXJzaXN0ZW50OiB0cnVlLFxuICAgIG9rOiB7XG4gICAgICBjb2xvcjogJ25lZ2F0aXZlJyxcbiAgICAgIHVuZWxldmF0ZWQ6IHRydWUsXG4gICAgICBub0NhcHM6IHRydWUsXG4gICAgICBsYWJlbDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZGVsZXRlQ2F0ZWdvcnlBY3Rpb24nKVxuICAgIH1cbiAgfSkub25PaygoKSA9PiB7XG4gICAgZW1pdCgnZGVsZXRlQ2F0ZWdvcnknLCBjdXJyZW50S2V5KVxuICB9KVxufVxuXG5mdW5jdGlvbiBpc3N1ZUhhc0FjdGlvbnMgKGlzc3VlOiBTeW5jaHJvbmljSXNzdWUpOiBib29sZWFuIHtcbiAgc3dpdGNoIChpc3N1ZS50eXBlKSB7XG4gICAgY2FzZSAnYWJzdHJhY3Rpb25fY29uZmxpY3QnOlxuICAgIGNhc2UgJ3BhcnRpYWxfcm9vdCc6XG4gICAgY2FzZSAnY29sb3JfY29uZmxpY3QnOlxuICAgIGNhc2UgJ3NpbmdsZXRvbic6XG4gICAgY2FzZSAnbm9fcGFyZW50JzpcbiAgICBjYXNlICdkZWZhdWx0X25hbWUnOlxuICAgICAgcmV0dXJuIHRydWVcbiAgICBjYXNlICdtdWx0aV9wYXJlbnQnOlxuICAgICAgcmV0dXJuIEJvb2xlYW4ocHJvcHMubm9kZSAmJiAhcHJvcHMubm9kZS5pc0NvbnRleHR1YWxpemVkKVxuICAgIGNhc2UgJ25lYXJfZHVwbGljYXRlJzpcbiAgICAgIHJldHVybiBCb29sZWFuKGlzc3VlLmRldGFpbHMubmVhckR1cGxpY2F0ZVBlZXJzPy5sZW5ndGgpXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBmYWxzZVxuICB9XG59XG5cbmZ1bmN0aW9uIGlzc3VlSWNvbiAoc2V2OiBTeW5jaHJvbmljSXNzdWVTZXZlcml0eSk6IHN0cmluZyB7XG4gIGlmIChzZXYgPT09ICdlcnJvcicpIHJldHVybiAnbWRpLWFsZXJ0LWNpcmNsZSdcbiAgaWYgKHNldiA9PT0gJ3dhcm5pbmcnKSByZXR1cm4gJ21kaS1hbGVydCdcbiAgcmV0dXJuICdtZGktaW5mb3JtYXRpb24tb3V0bGluZSdcbn1cblxuZnVuY3Rpb24gZm9ybWF0SXNzdWVUYWJMYWJlbCAoaXNzdWU6IFN5bmNocm9uaWNJc3N1ZSk6IHN0cmluZyB7XG4gIHN3aXRjaCAoaXNzdWUudHlwZSkge1xuICAgIGNhc2UgJ2N5Y2xlJzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUN5Y2xlJylcbiAgICBjYXNlICdhYnN0cmFjdGlvbl9jb25mbGljdCc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVBYnN0cmFjdGlvbicpXG4gICAgY2FzZSAnbXVsdGlfcGFyZW50JzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZU11bHRpUGFyZW50JylcbiAgICBjYXNlICdwYXJ0aWFsX3Jvb3QnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlUGFydGlhbFJvb3QnKVxuICAgIGNhc2UgJ21pc3NpbmdfZGVzY3JpcHRlbSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVNaXNzaW5nRGVzY3JpcHRlbScpXG4gICAgY2FzZSAnZHVhbF9yb2xlJzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZUR1YWxSb2xlJylcbiAgICBjYXNlICdjb2xvcl9jb25mbGljdCc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIudGFiSXNzdWVDb2xvcicpXG4gICAgY2FzZSAnbmVhcl9kdXBsaWNhdGUnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlTmVhckR1cGxpY2F0ZScpXG4gICAgY2FzZSAnZGVmYXVsdF9uYW1lJzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci50YWJJc3N1ZURlZmF1bHROYW1lJylcbiAgICBjYXNlICdzaW5nbGV0b24nOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlU2luZ2xldG9uJylcbiAgICBjYXNlICdub19wYXJlbnQnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRhYklzc3VlTm9QYXJlbnQnKVxuICB9XG59XG5cbmZ1bmN0aW9uIGZvcm1hdElzc3VlVGl0bGUgKGlzc3VlOiBTeW5jaHJvbmljSXNzdWUpOiBzdHJpbmcge1xuICBzd2l0Y2ggKGlzc3VlLnR5cGUpIHtcbiAgICBjYXNlICdjeWNsZSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVDeWNsZVRpdGxlJylcbiAgICBjYXNlICdhYnN0cmFjdGlvbl9jb25mbGljdCc6XG4gICAgICByZXR1cm4gaXNzdWUuZGV0YWlscy5pc09ubHlFbXB0eU1peFxuICAgICAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQWJzdHJhY3Rpb25NaXNzaW5nVGl0bGUnKVxuICAgICAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQWJzdHJhY3Rpb25Db25mbGljdFRpdGxlJylcbiAgICBjYXNlICdtdWx0aV9wYXJlbnQnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlTXVsdGlQYXJlbnRUaXRsZScpXG4gICAgY2FzZSAncGFydGlhbF9yb290JzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZVBhcnRpYWxSb290VGl0bGUnKVxuICAgIGNhc2UgJ21pc3NpbmdfZGVzY3JpcHRlbSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVNaXNzaW5nRGVzY3JpcHRlbVRpdGxlJylcbiAgICBjYXNlICdkdWFsX3JvbGUnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlRHVhbFJvbGVUaXRsZScpXG4gICAgY2FzZSAnY29sb3JfY29uZmxpY3QnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQ29sb3JDb25mbGljdFRpdGxlJylcbiAgICBjYXNlICduZWFyX2R1cGxpY2F0ZSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVOZWFyRHVwbGljYXRlVGl0bGUnKVxuICAgIGNhc2UgJ2RlZmF1bHRfbmFtZSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVEZWZhdWx0TmFtZVRpdGxlJylcbiAgICBjYXNlICdzaW5nbGV0b24nOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlU2luZ2xldG9uVGl0bGUnKVxuICAgIGNhc2UgJ25vX3BhcmVudCc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVOb1BhcmVudFRpdGxlJylcbiAgfVxufVxuXG5mdW5jdGlvbiBmb3JtYXRJc3N1ZURlc2NyaXB0aW9uIChpc3N1ZTogU3luY2hyb25pY0lzc3VlKTogc3RyaW5nIHtcbiAgc3dpdGNoIChpc3N1ZS50eXBlKSB7XG4gICAgY2FzZSAnY3ljbGUnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQ3ljbGVEZXNjJywge1xuICAgICAgICBwYXRoOiAoaXNzdWUuZGV0YWlscy5jeWNsZVBhdGggPz8gW10pLmpvaW4oJyDihpIgJylcbiAgICAgIH0pXG4gICAgY2FzZSAnYWJzdHJhY3Rpb25fY29uZmxpY3QnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlQWJzdHJhY3Rpb25Db25mbGljdERlc2MnLCB7XG4gICAgICAgIHR5cGVzOiAoaXNzdWUuZGV0YWlscy5hYnN0cmFjdGlvblR5cGVzID8/IFtdKS5qb2luKCcsICcpXG4gICAgICB9KVxuICAgIGNhc2UgJ211bHRpX3BhcmVudCc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVNdWx0aVBhcmVudERlc2MnLCB7XG4gICAgICAgIGNvdW50OiBpc3N1ZS5kZXRhaWxzLnBhcmVudHM/Lmxlbmd0aCA/PyAwLFxuICAgICAgICBwYXJlbnRzOiAoaXNzdWUuZGV0YWlscy5wYXJlbnRzID8/IFtdKS5qb2luKCcsICcpXG4gICAgICB9KVxuICAgIGNhc2UgJ3BhcnRpYWxfcm9vdCc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVQYXJ0aWFsUm9vdERlc2MnLCB7XG4gICAgICAgIHJvb3RzOiBpc3N1ZS5kZXRhaWxzLnJvb3RDb3VudCA/PyAwLFxuICAgICAgICB0b3RhbDogaXNzdWUuZGV0YWlscy50b3RhbENvdW50ID8/IDAsXG4gICAgICAgIHBhcmVudHM6IChpc3N1ZS5kZXRhaWxzLnBhcmVudHMgPz8gW10pLmpvaW4oJywgJylcbiAgICAgIH0pXG4gICAgY2FzZSAnbWlzc2luZ19kZXNjcmlwdGVtJzoge1xuICAgICAgY29uc3QgbGVhZlRvdGFsID0gaXNzdWUuZGV0YWlscy50b3RhbENvdW50ID8/IDBcbiAgICAgIGNvbnN0IGFsbFRvdGFsID0gaXNzdWUuZGV0YWlscy50b3RhbENhdGVnb3J5SW5zdGFuY2VzID8/IGxlYWZUb3RhbFxuICAgICAgcmV0dXJuIGFsbFRvdGFsID4gbGVhZlRvdGFsXG4gICAgICAgID8gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVNaXNzaW5nRGVzY3JpcHRlbURlc2NXaXRoVG90YWwnLCB7XG4gICAgICAgICAgbWlzc2luZzogaXNzdWUuZGV0YWlscy5taXNzaW5nRGVzY3JpcHRlbUNvdW50ID8/IDAsXG4gICAgICAgICAgdG90YWw6IGxlYWZUb3RhbCxcbiAgICAgICAgICBhbGxUb3RhbFxuICAgICAgICB9KVxuICAgICAgICA6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlTWlzc2luZ0Rlc2NyaXB0ZW1EZXNjJywge1xuICAgICAgICAgIG1pc3Npbmc6IGlzc3VlLmRldGFpbHMubWlzc2luZ0Rlc2NyaXB0ZW1Db3VudCA/PyAwLFxuICAgICAgICAgIHRvdGFsOiBsZWFmVG90YWxcbiAgICAgICAgfSlcbiAgICB9XG4gICAgY2FzZSAnZHVhbF9yb2xlJzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZUR1YWxSb2xlRGVzYycsIHtcbiAgICAgICAgaW50ZXJuYWw6IGlzc3VlLmRldGFpbHMuaW50ZXJuYWxDb3VudCA/PyAwLFxuICAgICAgICBsZWFmOiBpc3N1ZS5kZXRhaWxzLmxlYWZDb3VudCA/PyAwXG4gICAgICB9KVxuICAgIGNhc2UgJ2NvbG9yX2NvbmZsaWN0JzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZUNvbG9yQ29uZmxpY3REZXNjJylcbiAgICBjYXNlICduZWFyX2R1cGxpY2F0ZSc6XG4gICAgICByZXR1cm4gdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaXNzdWVOZWFyRHVwbGljYXRlRGVzYycsIHtcbiAgICAgICAgcGVlcnM6IChpc3N1ZS5kZXRhaWxzLm5lYXJEdXBsaWNhdGVQZWVycyA/PyBbXSkuam9pbignLCAnKVxuICAgICAgfSlcbiAgICBjYXNlICdkZWZhdWx0X25hbWUnOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlRGVmYXVsdE5hbWVEZXNjJylcbiAgICBjYXNlICdzaW5nbGV0b24nOlxuICAgICAgcmV0dXJuIHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmlzc3VlU2luZ2xldG9uRGVzYycpXG4gICAgY2FzZSAnbm9fcGFyZW50JzpcbiAgICAgIHJldHVybiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5pc3N1ZU5vUGFyZW50RGVzYycpXG4gIH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnN5bmNocm9uaWMtY2F0ZWdvcnktaW5zcGVjdG9yIHtcbiAgYmFja2dyb3VuZDogI2ZhZmFmYTtcbn1cblxuLmluc3BlY3Rvci1oZWFkZXIge1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2UyZThmMDtcbn1cblxuLnJlbmFtZS1pbnB1dCA6ZGVlcCgucS1maWVsZF9fbmF0aXZlKSB7XG4gIGZvbnQtc2l6ZTogMThweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICMwZjE3MmE7XG59XG5cbi5pbnNwZWN0b3ItdGFicyB7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZTJlOGYwO1xuICBtaW4taGVpZ2h0OiAzNnB4O1xufVxuXG4uaW5zcGVjdG9yLXRhYnMgOmRlZXAoLnRhYi1zZXYtZXJyb3IpIHtcbiAgY29sb3I6ICNkYzI2MjY7XG59XG5cbi5pbnNwZWN0b3ItdGFicyA6ZGVlcCgudGFiLXNldi13YXJuaW5nKSB7XG4gIGNvbG9yOiAjYjQ1MzA5O1xufVxuXG4uaW5zcGVjdG9yLXRhYnMgOmRlZXAoLnRhYi1zZXYtaW5mbykge1xuICBjb2xvcjogIzAzNjlhMTtcbn1cblxuLmluc3BlY3Rvci1wYW5lbHMge1xuICBiYWNrZ3JvdW5kOiAjZmFmYWZhO1xuICBvdmVyZmxvdy15OiBhdXRvO1xuICBtaW4taGVpZ2h0OiAwO1xufVxuXG4uaW5zcGVjdG9yLWNhcmQge1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG59XG5cbi5zZWN0aW9uLXRpdGxlIHtcbiAgZm9udC1zaXplOiAxMS41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGNvbG9yOiAjMzM0MTU1O1xuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xuICBsZXR0ZXItc3BhY2luZzogMC4wM2VtO1xufVxuXG4uaXNzdWUtYmFubmVyIHtcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xuICBib3JkZXItbGVmdDogNHB4IHNvbGlkIHRyYW5zcGFyZW50O1xufVxuXG4uaXNzdWUtZXJyb3Ige1xuICBiYWNrZ3JvdW5kOiAjZmVmMmYyO1xuICBib3JkZXItY29sb3I6ICNkYzI2MjY7XG4gIGNvbG9yOiAjN2YxZDFkO1xufVxuXG4uaXNzdWUtd2FybmluZyB7XG4gIGJhY2tncm91bmQ6ICNmZmZiZWI7XG4gIGJvcmRlci1jb2xvcjogI2Q5NzcwNjtcbiAgY29sb3I6ICM3ODM1MGY7XG59XG5cbi5pc3N1ZS1pbmZvIHtcbiAgYmFja2dyb3VuZDogI2YwZjlmZjtcbiAgYm9yZGVyLWNvbG9yOiAjMDI4NGM3O1xuICBjb2xvcjogIzBjNGE2ZTtcbn1cblxuLmlzc3VlLXRpdGxlIHtcbiAgZm9udC1zaXplOiAxMy41cHg7XG59XG5cbi5pc3N1ZS1kZXNjIHtcbiAgbGluZS1oZWlnaHQ6IDEuNDtcbn1cblxuLmlzc3VlLWFjdGlvbnMtY29sIHtcbiAgYm9yZGVyLWxlZnQ6IDFweCBzb2xpZCByZ2JhKDE1LCAyMywgNDIsIDAuMSk7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiAxMDIzcHgpIHtcbiAgLmlzc3VlLWFjdGlvbnMtY29sIHtcbiAgICBib3JkZXItbGVmdDogbm9uZTtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgxNSwgMjMsIDQyLCAwLjEpO1xuICAgIHBhZGRpbmctdG9wOiA4cHg7XG4gIH1cbn1cblxuLmluc3RhbmNlLWNhcmQge1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xuICBib3JkZXItcmFkaXVzOiA2cHg7XG59XG5cbi5tb21lbnQtbmFtZS10cmlnZ2VyIHtcbiAgY3Vyc29yOiBoZWxwO1xuICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZSBkb3R0ZWQgIzk0YTNiODtcbiAgdGV4dC11bmRlcmxpbmUtb2Zmc2V0OiAycHg7XG59XG5cbi5tb21lbnQtZGVzYy10b29sdGlwIHtcbiAgbWF4LXdpZHRoOiAzNDBweDtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbn1cblxuLm1vbWVudC10b29sdGlwLXF1b3RlIHtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBmb250LXNpemU6IDExLjVweDtcbiAgbGluZS1oZWlnaHQ6IDEuMzU7XG4gIGJhY2tncm91bmQ6ICNmOGZhZmM7XG4gIGJvcmRlci1sZWZ0OiAzcHggc29saWQgIzk0YTNiODtcbiAgcGFkZGluZzogM3B4IDZweDtcbiAgYm9yZGVyLXJhZGl1czogMCAzcHggM3B4IDA7XG59XG5cbi5taW4tdy0wIHtcbiAgbWluLXdpZHRoOiAwO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIEh5YnJpZCB3b3Jrc3BhY2UgZm9yIG9yZ2FuaXppbmcgYW5kIGNsZWFuaW5nIHVwIM68UE1UJ3MgbWVyZ2VkIEdlbmVyaWNcbiAgICBTeW5jaHJvbmljIE1vZGVsIGRpcmVjdGx5IGluIHRoZSB1bmRlcmx5aW5nIHNwZWNpZmljIG1vZGVscyAoc2luZ2xlLVVuZG9cbiAgICBhdG9taWMgdHJhbnNhY3Rpb25zLCB6ZXJvIGRldGFjaGVkIG1vZGVscykuXG4gIC0tPlxuICA8ZGl2IGNsYXNzPVwic3luY2hyb25pYy1vcmdhbml6ZXItcm9vdCBjb2x1bW4gbm8td3JhcFwiPlxuICAgIDwhLS0gVG9wIEhlYWRlciBCYXIgLS0+XG4gICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyLWJhciByb3cgaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBxLXB4LW1kIHEtcHkteHMgYmctd2hpdGVcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXNtIG5vLXdyYXAgbWluLXctMFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIG5hdi1oaXN0b3J5LWdyb3VwXCI+XG4gICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICBpY29uPVwibWRpLWFycm93LWxlZnRcIlxuICAgICAgICAgICAgY29sb3I9XCJncmV5LThcIlxuICAgICAgICAgICAgOmRpc2FibGU9XCIhY2FuR29CYWNrXCJcbiAgICAgICAgICAgIDphcmlhLWxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubmF2QmFja1Rvb2x0aXAnKVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJnb0JhY2tcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLXRvb2x0aXA+e3sgdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIubmF2QmFja1Rvb2x0aXAnKSB9fTwvcS10b29sdGlwPlxuICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICBpY29uPVwibWRpLWFycm93LXJpZ2h0XCJcbiAgICAgICAgICAgIGNvbG9yPVwiZ3JleS04XCJcbiAgICAgICAgICAgIDpkaXNhYmxlPVwiIWNhbkdvRm9yd2FyZFwiXG4gICAgICAgICAgICA6YXJpYS1sYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm5hdkZvcndhcmRUb29sdGlwJylcIlxuICAgICAgICAgICAgQGNsaWNrPVwiZ29Gb3J3YXJkXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLm5hdkZvcndhcmRUb29sdGlwJykgfX08L3EtdG9vbHRpcD5cbiAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHEtc2VwYXJhdG9yIHZlcnRpY2FsIGluc2V0IGNsYXNzPVwicS1teC14c1wiIC8+XG4gICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1maWxlLXRyZWUtb3V0bGluZVwiIGNvbG9yPVwicHJpbWFyeVwiIHNpemU9XCJzbVwiIC8+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGV4dC1zdWJ0aXRsZTEgdGV4dC13ZWlnaHQtYm9sZCBlbGxpcHNpc1wiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnRpdGxlJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LWdyZXktNyBndC1zbVwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnN1YnRpdGxlJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzXCI+XG4gICAgICAgIDxxLWJ0bi10b2dnbGVcbiAgICAgICAgICB2LW1vZGVsPVwibm90YXRpb25cIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgIHRvZ2dsZS1jb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIGNvbG9yPVwiZ3JleS0yXCJcbiAgICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS05XCJcbiAgICAgICAgICA6b3B0aW9ucz1cIltcbiAgICAgICAgICAgIHsgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcubm90YXRpb25VbWwnKSwgdmFsdWU6ICd1bWwnIH0sXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLm5vdGF0aW9uSGlzdG9yaWMnKSwgdmFsdWU6ICdoaXN0b3JpYycgfVxuICAgICAgICAgIF1cIlxuICAgICAgICAvPlxuICAgICAgICA8cS1zZXBhcmF0b3IgdmVydGljYWwgaW5zZXQgY2xhc3M9XCJxLW14LXhzXCIgLz5cbiAgICAgICAgPHEtYmFkZ2UgY29sb3I9XCJibHVlLTFcIiB0ZXh0LWNvbG9yPVwicHJpbWFyeVwiIGNsYXNzPVwidGV4dC13ZWlnaHQtYm9sZFwiPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlYWRlclN0YXRzJywge1xuICAgICAgICAgICAgY2F0ZWdvcmllczogYXVkaXRSZXBvcnQuY291bnRzLnRvdGFsQ2F0ZWdvcmllcyxcbiAgICAgICAgICAgIGluc3RhbmNlczogYXVkaXRSZXBvcnQuY291bnRzLnRvdGFsSW5zdGFuY2VzXG4gICAgICAgICAgfSkgfX1cbiAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICA8cS1idG5cbiAgICAgICAgICBmbGF0XG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIGljb249XCJtZGktaGVscC1jaXJjbGUtb3V0bGluZVwiXG4gICAgICAgICAgOmxhYmVsPVwidCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGVscEJ1dHRvbkxhYmVsJylcIlxuICAgICAgICAgIEBjbGljaz1cImhlbHBEaWFsb2dPcGVuID0gdHJ1ZVwiXG4gICAgICAgID5cbiAgICAgICAgICA8cS10b29sdGlwPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmhlbHBCdXR0b25Ub29sdGlwJykgfX08L3EtdG9vbHRpcD5cbiAgICAgICAgPC9xLWJ0bj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBSZXVzYWJsZSBBdWRpdCBTdW1tYXJ5ICYgRmlsdGVyIEJhciAtLT5cbiAgICA8U3luY2hyb25pY0F1ZGl0U3VtbWFyeUJhclxuICAgICAgdi1tb2RlbDphY3RpdmUtZmlsdGVyPVwiYWN0aXZlRmlsdGVyXCJcbiAgICAgIHYtbW9kZWw6c2VhcmNoLXF1ZXJ5PVwic2VhcmNoUXVlcnlcIlxuICAgICAgOmNvdW50cz1cImF1ZGl0UmVwb3J0LmNvdW50c1wiXG4gICAgLz5cblxuICAgIDwhLS0gTWFpbiBIeWJyaWQgU3BsaXQ6IEhpZXJhcmNoeSAvIEF1ZGl0IEV4cGxvcmVyIChsZWZ0KSArIEluc3BlY3RvciAmIFZlcmJhdGltcyAocmlnaHQpIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJjb2wgb3JnYW5pemVyLWJvZHkgb3ZlcmZsb3ctaGlkZGVuXCI+XG4gICAgICA8cS1zcGxpdHRlclxuICAgICAgICB2LW1vZGVsPVwic3BsaXR0ZXJSYXRpb1wiXG4gICAgICAgIGNsYXNzPVwib3JnYW5pemVyLXNwbGl0dGVyXCJcbiAgICAgICAgYmVmb3JlLWNsYXNzPVwiY29sdW1uIG5vLXdyYXAgb3ZlcmZsb3ctaGlkZGVuIGZ1bGwtaGVpZ2h0XCJcbiAgICAgICAgYWZ0ZXItY2xhc3M9XCJjb2x1bW4gbm8td3JhcCBvdmVyZmxvdy1oaWRkZW4gZnVsbC1oZWlnaHRcIlxuICAgICAgICA6bGltaXRzPVwiWzE4LCA0Ml1cIlxuICAgICAgPlxuICAgICAgICA8dGVtcGxhdGUgI2JlZm9yZT5cbiAgICAgICAgICA8U3luY2hyb25pY0hpZXJhcmNoeVRyZWVcbiAgICAgICAgICAgIDpyZXBvcnQ9XCJhdWRpdFJlcG9ydFwiXG4gICAgICAgICAgICA6ZmlsdGVyZWQta2V5cz1cImZpbHRlcmVkS2V5c1wiXG4gICAgICAgICAgICA6c2VsZWN0ZWQta2V5PVwic2VsZWN0ZWRLZXlcIlxuICAgICAgICAgICAgOmhhcy1hY3RpdmUtZmlsdGVyPVwiYWN0aXZlRmlsdGVyICE9PSAnYWxsJ1wiXG4gICAgICAgICAgICBAc2VsZWN0PVwic2VsZWN0ZWRLZXkgPSAkZXZlbnRcIlxuICAgICAgICAgICAgQGRyb3AtY2F0ZWdvcnk9XCJvbkRyb3BDYXRlZ29yeVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgICA8dGVtcGxhdGUgI2FmdGVyPlxuICAgICAgICAgIDxTeW5jaHJvbmljQ2F0ZWdvcnlJbnNwZWN0b3JcbiAgICAgICAgICAgIDpub2RlPVwic2VsZWN0ZWROb2RlXCJcbiAgICAgICAgICAgIDpyZXBvcnQ9XCJhdWRpdFJlcG9ydFwiXG4gICAgICAgICAgICA6cmVjb3Jkcy1ieS1tb2RlbC1pZD1cInJlY29yZHNCeU1vZGVsSWRcIlxuICAgICAgICAgICAgOmFsbC1jYXRlZ29yeS1rZXlzPVwiYWxsQ2F0ZWdvcnlLZXlzXCJcbiAgICAgICAgICAgIDpwcmVmZXJyZWQtaXNzdWUtZmlsdGVyPVwiYWN0aXZlRmlsdGVyXCJcbiAgICAgICAgICAgIDpub3RhdGlvbj1cIm5vdGF0aW9uXCJcbiAgICAgICAgICAgIEBzZWxlY3QtY2F0ZWdvcnk9XCJzZWxlY3RlZEtleSA9ICRldmVudFwiXG4gICAgICAgICAgICBAcmVuYW1lLW9yLW1lcmdlPVwib25SZW5hbWVPck1lcmdlXCJcbiAgICAgICAgICAgIEBtZXJnZS1pbnRvPVwib25SZW5hbWVPck1lcmdlXCJcbiAgICAgICAgICAgIEB1bmlmeS1hYnN0cmFjdGlvbj1cIm9uVW5pZnlBYnN0cmFjdGlvblwiXG4gICAgICAgICAgICBAdG9nZ2xlLXNsYXNoPVwib25Ub2dnbGVTbGFzaFwiXG4gICAgICAgICAgICBAaGFybW9uaXplLWNvbG9yPVwib25IYXJtb25pemVDb2xvclwiXG4gICAgICAgICAgICBAZ3JvdXAtdW5kZXItcGFyZW50PVwib25Hcm91cFVuZGVyUGFyZW50XCJcbiAgICAgICAgICAgIEBncm91cC1yb290cy11bmRlci1wYXJlbnQ9XCJvbkdyb3VwUm9vdHNVbmRlclBhcmVudFwiXG4gICAgICAgICAgICBAZGVsZXRlLWNhdGVnb3J5PVwib25EZWxldGVDYXRlZ29yeVwiXG4gICAgICAgICAgICBAb3Blbi1tb21lbnQ9XCJvbk9wZW5Nb21lbnRcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICA8L3Etc3BsaXR0ZXI+XG4gICAgPC9kaXY+XG5cbiAgICA8U3luY2hyb25pY0F1ZGl0SGVscERpYWxvZyB2LW1vZGVsPVwiaGVscERpYWxvZ09wZW5cIiAvPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCwgbmV4dFRpY2ssIG9uTW91bnRlZCwgb25Vbm1vdW50ZWQsIHJlZiwgdG9SZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGUsIHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5pbXBvcnQgeyB1c2VRdWFzYXIgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgeyB1c2VTeW5jaHJvbmljQXVkaXREYXRhIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZVN5bmNocm9uaWNBdWRpdERhdGEnXG5pbXBvcnQgeyB1c2VTeW5jaHJvbmljTXV0YXRpb25zIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZVN5bmNocm9uaWNNdXRhdGlvbnMnXG5pbXBvcnQgdHlwZSB7IFN5bmNocm9uaWNBdWRpdEZpbHRlciB9IGZyb20gJ3NyYy91dGlscy9kaWFjaHJvbmljL3N5bmNocm9uaWNBdWRpdCdcbmltcG9ydCB0eXBlIHsgU3luY2hyb25pY05vdGF0aW9uIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcbmltcG9ydCBTeW5jaHJvbmljQXVkaXRTdW1tYXJ5QmFyIGZyb20gJy4vU3luY2hyb25pY0F1ZGl0U3VtbWFyeUJhci52dWUnXG5pbXBvcnQgU3luY2hyb25pY0F1ZGl0SGVscERpYWxvZyBmcm9tICcuL1N5bmNocm9uaWNBdWRpdEhlbHBEaWFsb2cudnVlJ1xuaW1wb3J0IFN5bmNocm9uaWNIaWVyYXJjaHlUcmVlIGZyb20gJy4vU3luY2hyb25pY0hpZXJhcmNoeVRyZWUudnVlJ1xuaW1wb3J0IFN5bmNocm9uaWNDYXRlZ29yeUluc3BlY3RvciBmcm9tICcuL1N5bmNocm9uaWNDYXRlZ29yeUluc3BlY3Rvci52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY09yZ2FuaXplclZpZXcnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0ICRxID0gdXNlUXVhc2FyKClcbmNvbnN0IHJvdXRlID0gdXNlUm91dGUoKVxuY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcbmNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbmNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCB7IGF1ZGl0UmVwb3J0LCByZWNvcmRzQnlNb2RlbElkLCBhbGxDYXRlZ29yeUtleXMgfSA9IHVzZVN5bmNocm9uaWNBdWRpdERhdGEodG9SZWYocHJvcHMsICdwcm9qZWN0SWQnKSlcbmNvbnN0IHtcbiAgcmVuYW1lT3JNZXJnZUluc3RhbmNlcyxcbiAgdW5pZnlBYnN0cmFjdGlvblR5cGUsXG4gIHRvZ2dsZUNvbnRleHR1YWxpemVJbnN0YW5jZXMsXG4gIHVuaWZ5Q2F0ZWdvcnlDb2xvcixcbiAgcmVwYXJlbnRJbnN0YW5jZXNVbmRlckNhdGVnb3J5LFxuICBkZWxldGVDYXRlZ29yeUluc3RhbmNlc1xufSA9IHVzZVN5bmNocm9uaWNNdXRhdGlvbnMoKVxuXG5jb25zdCBhY3RpdmVGaWx0ZXIgPSByZWY8U3luY2hyb25pY0F1ZGl0RmlsdGVyPignYWxsJylcbmNvbnN0IHNlYXJjaFF1ZXJ5ID0gcmVmKCcnKVxuY29uc3Qgc2VsZWN0ZWRLZXkgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IHNwbGl0dGVyUmF0aW8gPSByZWYoMjYpXG5jb25zdCBoZWxwRGlhbG9nT3BlbiA9IHJlZihmYWxzZSlcbmNvbnN0IG5vdGF0aW9uID0gcmVmPFN5bmNocm9uaWNOb3RhdGlvbj4oJ3VtbCcpXG5sZXQgbGFzdFNpZGViYXJIaWdobGlnaHRlZEVsczogSFRNTEVsZW1lbnRbXSA9IFtdXG5cbi8vIExvY2FsIGludGVybmFsIEJhY2svRm9yd2FyZCBuYXZpZ2F0aW9uIGhpc3RvcnkgKFVJLW9ubHk7IG5ldmVyIHRvdWNoZXMgcGluaWFIaXN0b3J5KVxuY29uc3QgbmF2SGlzdG9yeSA9IHJlZjxzdHJpbmdbXT4oW10pXG5jb25zdCBuYXZJbmRleCA9IHJlZigtMSlcbmxldCBpc05hdmlnYXRpbmdIaXN0b3J5ID0gZmFsc2VcblxuZnVuY3Rpb24gZmluZFByZXZpb3VzVmFsaWROYXZJbmRleCAoKTogbnVtYmVyIHtcbiAgY29uc3Qgbm9kZXMgPSBhdWRpdFJlcG9ydC52YWx1ZS5ub2Rlc0J5TmFtZVxuICBmb3IgKGxldCBpID0gbmF2SW5kZXgudmFsdWUgLSAxOyBpID49IDA7IGktLSkge1xuICAgIGNvbnN0IGtleSA9IG5hdkhpc3RvcnkudmFsdWVbaV1cbiAgICBpZiAoa2V5ICYmIG5vZGVzW2tleV0gJiYga2V5ICE9PSBzZWxlY3RlZEtleS52YWx1ZSkgcmV0dXJuIGlcbiAgfVxuICByZXR1cm4gLTFcbn1cblxuZnVuY3Rpb24gZmluZE5leHRWYWxpZE5hdkluZGV4ICgpOiBudW1iZXIge1xuICBjb25zdCBub2RlcyA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lXG4gIGZvciAobGV0IGkgPSBuYXZJbmRleC52YWx1ZSArIDE7IGkgPCBuYXZIaXN0b3J5LnZhbHVlLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3Qga2V5ID0gbmF2SGlzdG9yeS52YWx1ZVtpXVxuICAgIGlmIChrZXkgJiYgbm9kZXNba2V5XSAmJiBrZXkgIT09IHNlbGVjdGVkS2V5LnZhbHVlKSByZXR1cm4gaVxuICB9XG4gIHJldHVybiAtMVxufVxuXG5jb25zdCBjYW5Hb0JhY2sgPSBjb21wdXRlZCgoKSA9PiBmaW5kUHJldmlvdXNWYWxpZE5hdkluZGV4KCkgIT09IC0xKVxuY29uc3QgY2FuR29Gb3J3YXJkID0gY29tcHV0ZWQoKCkgPT4gZmluZE5leHRWYWxpZE5hdkluZGV4KCkgIT09IC0xKVxuXG5mdW5jdGlvbiBnb0JhY2sgKCk6IHZvaWQge1xuICBjb25zdCBpZHggPSBmaW5kUHJldmlvdXNWYWxpZE5hdkluZGV4KClcbiAgaWYgKGlkeCA9PT0gLTEpIHJldHVyblxuICBpc05hdmlnYXRpbmdIaXN0b3J5ID0gdHJ1ZVxuICBuYXZJbmRleC52YWx1ZSA9IGlkeFxuICBzZWxlY3RlZEtleS52YWx1ZSA9IG5hdkhpc3RvcnkudmFsdWVbaWR4XSA/PyBudWxsXG4gIGlzTmF2aWdhdGluZ0hpc3RvcnkgPSBmYWxzZVxufVxuXG5mdW5jdGlvbiBnb0ZvcndhcmQgKCk6IHZvaWQge1xuICBjb25zdCBpZHggPSBmaW5kTmV4dFZhbGlkTmF2SW5kZXgoKVxuICBpZiAoaWR4ID09PSAtMSkgcmV0dXJuXG4gIGlzTmF2aWdhdGluZ0hpc3RvcnkgPSB0cnVlXG4gIG5hdkluZGV4LnZhbHVlID0gaWR4XG4gIHNlbGVjdGVkS2V5LnZhbHVlID0gbmF2SGlzdG9yeS52YWx1ZVtpZHhdID8/IG51bGxcbiAgaXNOYXZpZ2F0aW5nSGlzdG9yeSA9IGZhbHNlXG59XG5cbi8qKlxuICogSGlnaGxpZ2h0IEFMTCBvY2N1cnJlbmNlcyBvZiB0aGUgc2VsZWN0ZWQgZ2VuZXJpYyBjYXRlZ29yeSBpbnNpZGUgzrxQTVQnc1xuICogbGVmdCBwcm9qZWN0IHNpZGViYXIgKGBNZXJnZWQgZ2VuZXJpYyBzeW5jaHJvbmljIG1vZGVsYCksIGF1dG8tZXhwYW5kaW5nIGFueVxuICogY29sbGFwc2VkIGFuY2VzdG9yIGV4cGFuc2lvbiBpdGVtcyBzbyB0aGUgZmlyc3Qgb2NjdXJyZW5jZSBpcyBzY3JvbGxlZCBpbnRvIHZpZXcuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGZvY3VzQ2F0ZWdvcnlJbkxlZnRTaWRlYmFyIChjYXRlZ29yeUtleTogc3RyaW5nIHwgbnVsbCk6IFByb21pc2U8dm9pZD4ge1xuICBmb3IgKGNvbnN0IGVsIG9mIGxhc3RTaWRlYmFySGlnaGxpZ2h0ZWRFbHMpIHtcbiAgICBlbC5zdHlsZS5vdXRsaW5lID0gJydcbiAgICBlbC5zdHlsZS5ib3JkZXJSYWRpdXMgPSAnJ1xuICB9XG4gIGxhc3RTaWRlYmFySGlnaGxpZ2h0ZWRFbHMgPSBbXVxuICBpZiAoIWNhdGVnb3J5S2V5KSByZXR1cm5cblxuICBjb25zdCBzaWRlYmFyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmRpYWNocm9uaWMtc2lkZWJhci1wYW5lJylcbiAgaWYgKCFzaWRlYmFyKSByZXR1cm5cblxuICBjb25zdCBjb250YWluZXJzID0gc2lkZWJhci5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtZ2VuZXJpY2NhdGVnb3J5XScpXG4gIGNvbnN0IHRhcmdldHM6IEhUTUxFbGVtZW50W10gPSBbXVxuICBmb3IgKGNvbnN0IGVsIG9mIGNvbnRhaW5lcnMpIHtcbiAgICBpZiAoZWwuZ2V0QXR0cmlidXRlKCdkYXRhLWdlbmVyaWNjYXRlZ29yeScpID09PSBjYXRlZ29yeUtleSkge1xuICAgICAgdGFyZ2V0cy5wdXNoKGVsKVxuICAgIH1cbiAgfVxuICBpZiAoIXRhcmdldHMubGVuZ3RoKSByZXR1cm5cblxuICAvLyBFeHBhbmQgYW55IGNvbGxhcHNlZCBhbmNlc3RvciBleHBhbnNpb24gaXRlbXMgb2YgdGhlIGZpcnN0IG1hdGNoaW5nIG9jY3VycmVuY2VcbiAgbGV0IGN1cnNvcjogSFRNTEVsZW1lbnQgfCBudWxsID0gdGFyZ2V0c1swXSEucGFyZW50RWxlbWVudFxuICBsZXQgZXhwYW5kZWRBbnkgPSBmYWxzZVxuICB3aGlsZSAoY3Vyc29yICYmIGN1cnNvciAhPT0gc2lkZWJhcikge1xuICAgIGlmIChjdXJzb3IuY2xhc3NMaXN0LmNvbnRhaW5zKCdleHBhbnNpb24tYm9keScpICYmIGN1cnNvci5zdHlsZS5kaXNwbGF5ID09PSAnbm9uZScpIHtcbiAgICAgIGNvbnN0IHBhcmVudEl0ZW0gPSBjdXJzb3IucGFyZW50RWxlbWVudFxuICAgICAgY29uc3QgdG9nZ2xlQnRuID0gcGFyZW50SXRlbT8ucXVlcnlTZWxlY3RvcjxIVE1MRWxlbWVudD4oJzpzY29wZSA+IC5leHBhbnNpb24taGVhZGVyIC5leHBhbnNpb24taWNvbicpXG4gICAgICBpZiAodG9nZ2xlQnRuKSB7XG4gICAgICAgIHRvZ2dsZUJ0bi5jbGljaygpXG4gICAgICAgIGV4cGFuZGVkQW55ID0gdHJ1ZVxuICAgICAgfVxuICAgIH1cbiAgICBjdXJzb3IgPSBjdXJzb3IucGFyZW50RWxlbWVudFxuICB9XG4gIGlmIChleHBhbmRlZEFueSkge1xuICAgIGF3YWl0IG5leHRUaWNrKClcbiAgfVxuXG4gIGZvciAoY29uc3QgdGFyZ2V0IG9mIHRhcmdldHMpIHtcbiAgICBjb25zdCBoZWFkZXJFbCA9IHRhcmdldC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PignLmdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnktbmFtZScpID8/IHRhcmdldFxuICAgIGhlYWRlckVsLnN0eWxlLm91dGxpbmUgPSAnMnB4IHNvbGlkICMxOTc2ZDInXG4gICAgaGVhZGVyRWwuc3R5bGUuYm9yZGVyUmFkaXVzID0gJzNweCdcbiAgICBsYXN0U2lkZWJhckhpZ2hsaWdodGVkRWxzLnB1c2goaGVhZGVyRWwpXG4gIH1cblxuICBsYXN0U2lkZWJhckhpZ2hsaWdodGVkRWxzWzBdPy5zY3JvbGxJbnRvVmlldyh7IGJlaGF2aW9yOiAnc21vb3RoJywgYmxvY2s6ICdjZW50ZXInIH0pXG59XG5cbndhdGNoKHNlbGVjdGVkS2V5LCAoa2V5KSA9PiB7XG4gIGlmIChrZXkgJiYgIWlzTmF2aWdhdGluZ0hpc3RvcnkpIHtcbiAgICBjb25zdCBjdXJyZW50ID0gbmF2SGlzdG9yeS52YWx1ZVtuYXZJbmRleC52YWx1ZV1cbiAgICBpZiAoY3VycmVudCAhPT0ga2V5KSB7XG4gICAgICBjb25zdCBuZXh0U3RhY2sgPSBuYXZIaXN0b3J5LnZhbHVlLnNsaWNlKDAsIG5hdkluZGV4LnZhbHVlICsgMSlcbiAgICAgIG5leHRTdGFjay5wdXNoKGtleSlcbiAgICAgIC8vIENhcCBsb2NhbCBuYXZpZ2F0aW9uIGhpc3RvcnkgdG8ga2VlcCBtZW1vcnkgYm91bmRlZFxuICAgICAgaWYgKG5leHRTdGFjay5sZW5ndGggPiAxMDApIHtcbiAgICAgICAgbmV4dFN0YWNrLnNoaWZ0KClcbiAgICAgIH1cbiAgICAgIG5hdkhpc3RvcnkudmFsdWUgPSBuZXh0U3RhY2tcbiAgICAgIG5hdkluZGV4LnZhbHVlID0gbmV4dFN0YWNrLmxlbmd0aCAtIDFcbiAgICB9XG4gIH1cbiAgdm9pZCBmb2N1c0NhdGVnb3J5SW5MZWZ0U2lkZWJhcihrZXkpXG59LCB7IGltbWVkaWF0ZTogdHJ1ZSB9KVxuXG5jb25zdCBmaWx0ZXJlZEtleXMgPSBjb21wdXRlZDxzdHJpbmdbXT4oKCkgPT4ge1xuICBjb25zdCBxdWVyeSA9IHNlYXJjaFF1ZXJ5LnZhbHVlLnRyaW0oKS50b0xvd2VyQ2FzZSgpXG4gIGNvbnN0IGZpbHRlciA9IGFjdGl2ZUZpbHRlci52YWx1ZVxuICBjb25zdCBub2RlcyA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lXG5cbiAgcmV0dXJuIGFsbENhdGVnb3J5S2V5cy52YWx1ZS5maWx0ZXIoKGtleSkgPT4ge1xuICAgIGNvbnN0IG5vZGUgPSBub2Rlc1trZXldXG4gICAgaWYgKCFub2RlKSByZXR1cm4gZmFsc2VcblxuICAgIGlmIChxdWVyeSkge1xuICAgICAgY29uc3QgaGF5ID0gYCR7bm9kZS5kaXNwbGF5TmFtZX0gJHtub2RlLmtleX1gLnRvTG93ZXJDYXNlKClcbiAgICAgIGlmICghaGF5LmluY2x1ZGVzKHF1ZXJ5KSkgcmV0dXJuIGZhbHNlXG4gICAgfVxuXG4gICAgaWYgKGZpbHRlciA9PT0gJ2FsbCcpIHJldHVybiB0cnVlXG4gICAgaWYgKGZpbHRlciA9PT0gJ2Vycm9yJyB8fCBmaWx0ZXIgPT09ICd3YXJuaW5nJyB8fCBmaWx0ZXIgPT09ICdpbmZvJykge1xuICAgICAgcmV0dXJuIG5vZGUuaXNzdWVzLnNvbWUoKGlzcykgPT4gaXNzLnNldmVyaXR5ID09PSBmaWx0ZXIpXG4gICAgfVxuICAgIHJldHVybiBub2RlLmlzc3Vlcy5zb21lKChpc3MpID0+IGlzcy50eXBlID09PSBmaWx0ZXIpXG4gIH0pXG59KVxuXG5jb25zdCBzZWxlY3RlZE5vZGUgPSBjb21wdXRlZCgoKSA9PlxuICBzZWxlY3RlZEtleS52YWx1ZSA/IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3NlbGVjdGVkS2V5LnZhbHVlXSA/PyBudWxsIDogbnVsbFxuKVxuXG4vLyBBcHBseSBkZWVwLWxpbmtlZCBgP2NhdGVnb3J5PTxnZW5lcmljS2V5PmAgcXVlcnkgcGFyYW0gd2hlbiBuYXZpZ2F0aW5nIGZyb20gYW5vdGhlciB2aWV3XG53YXRjaChcbiAgWygpID0+IHJvdXRlLnF1ZXJ5LmNhdGVnb3J5LCAoKSA9PiBhdWRpdFJlcG9ydC52YWx1ZS5ub2Rlc0J5TmFtZV0sXG4gIChbcmF3Q2F0LCBub2Rlc0J5TmFtZV0pID0+IHtcbiAgICBjb25zdCByZXF1ZXN0ZWQgPSB0eXBlb2YgcmF3Q2F0ID09PSAnc3RyaW5nJyA/IHJhd0NhdCA6ICcnXG4gICAgaWYgKHJlcXVlc3RlZCAmJiBub2Rlc0J5TmFtZVtyZXF1ZXN0ZWRdKSB7XG4gICAgICBhY3RpdmVGaWx0ZXIudmFsdWUgPSAnYWxsJ1xuICAgICAgc2VhcmNoUXVlcnkudmFsdWUgPSAnJ1xuICAgICAgc2VsZWN0ZWRLZXkudmFsdWUgPSByZXF1ZXN0ZWRcbiAgICB9XG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH1cbilcblxuLy8gS2VlcCBzZWxlY3Rpb24gdmFsaWQgYW5kIGFsaWduZWQgd2l0aCB0aGUgYWN0aXZlIGZpbHRlciBhZnRlciBmaWx0ZXIgY2hhbmdlcywgcmVuYW1lcywgb3IgVW5kby9SZWRvXG53YXRjaChcbiAgW2ZpbHRlcmVkS2V5cywgKCkgPT4gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVdLFxuICAoKSA9PiB7XG4gICAgaWYgKCFmaWx0ZXJlZEtleXMudmFsdWUubGVuZ3RoKSB7XG4gICAgICBpZiAoc2VsZWN0ZWRLZXkudmFsdWUgJiYgIWF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3NlbGVjdGVkS2V5LnZhbHVlXSkge1xuICAgICAgICBzZWxlY3RlZEtleS52YWx1ZSA9IG51bGxcbiAgICAgIH1cbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAoIXNlbGVjdGVkS2V5LnZhbHVlIHx8ICFmaWx0ZXJlZEtleXMudmFsdWUuaW5jbHVkZXMoc2VsZWN0ZWRLZXkudmFsdWUpKSB7XG4gICAgICBzZWxlY3RlZEtleS52YWx1ZSA9IGZpbHRlcmVkS2V5cy52YWx1ZVswXSA/PyBudWxsXG4gICAgfVxuICB9LFxuICB7IGltbWVkaWF0ZTogdHJ1ZSB9XG4pXG5cbi8qKlxuICogTG9jYXRlIHRoZSBjdXJyZW50IGdlbmVyaWMgY2F0ZWdvcnkga2V5IHRoYXQgY29udGFpbnMgYGluc3RhbmNlSWRgIGFmdGVyIGFcbiAqIG11dGF0aW9uIChoYW5kbGVzIGNvbnRleHR1YWxpemVkIGAvYCBrZXkgY2hhbmdlcyBjbGVhbmx5KS5cbiAqL1xuZnVuY3Rpb24gZmluZEtleUZvckluc3RhbmNlSWQgKGluc3RhbmNlSWQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHN0cmluZyB8IG51bGwge1xuICBpZiAoIWluc3RhbmNlSWQpIHJldHVybiBudWxsXG4gIGZvciAoY29uc3QgW2tleSwgbm9kZV0gb2YgT2JqZWN0LmVudHJpZXMoYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWUpKSB7XG4gICAgaWYgKG5vZGUuaW5zdGFuY2VzLnNvbWUoKGkpID0+IGkuaWQgPT09IGluc3RhbmNlSWQpKSB7XG4gICAgICByZXR1cm4ga2V5XG4gICAgfVxuICB9XG4gIHJldHVybiBudWxsXG59XG5cbmZ1bmN0aW9uIG9uUmVuYW1lT3JNZXJnZSAocGF5bG9hZDogeyBzb3VyY2VLZXk6IHN0cmluZzsgdGFyZ2V0TmFtZTogc3RyaW5nIH0pOiB2b2lkIHtcbiAgY29uc3Qgc291cmNlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5zb3VyY2VLZXldXG4gIGlmICghc291cmNlKSByZXR1cm5cbiAgY29uc3QgdGFyZ2V0Tm9kZSA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3BheWxvYWQudGFyZ2V0TmFtZV1cbiAgY29uc3QgZmlyc3RJbnN0SWQgPSBzb3VyY2UuaW5zdGFuY2VzWzBdPy5pZFxuICBjb25zdCBvayA9IHJlbmFtZU9yTWVyZ2VJbnN0YW5jZXMoXG4gICAgc291cmNlLmluc3RhbmNlcy5tYXAoKGkpID0+IGkuaWQpLFxuICAgIHNvdXJjZS5kaXNwbGF5TmFtZSxcbiAgICBwYXlsb2FkLnRhcmdldE5hbWUsXG4gICAgdGFyZ2V0Tm9kZSA/IHRhcmdldE5vZGUuY29sb3IgOiB1bmRlZmluZWRcbiAgKVxuICBpZiAob2spIHtcbiAgICBzZWxlY3RlZEtleS52YWx1ZSA9IGZpbmRLZXlGb3JJbnN0YW5jZUlkKGZpcnN0SW5zdElkKSA/PyBwYXlsb2FkLnRhcmdldE5hbWVcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnJlbmFtZWROb3RpZnknLCB7XG4gICAgICAgIHNvdXJjZTogc291cmNlLmRpc3BsYXlOYW1lLFxuICAgICAgICB0YXJnZXQ6IHBheWxvYWQudGFyZ2V0TmFtZSxcbiAgICAgICAgY291bnQ6IHNvdXJjZS5pbnN0YW5jZUNvdW50XG4gICAgICB9KSxcbiAgICAgIHRpbWVvdXQ6IDI0MDBcbiAgICB9KVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uVW5pZnlBYnN0cmFjdGlvbiAocGF5bG9hZDoge1xuICBjYXRlZ29yeUtleTogc3RyaW5nXG4gIHRhcmdldFR5cGU6ICcnIHwgJ2FnZ3JlZ2F0aW9uJyB8ICdzcGVjaWFsaXphdGlvbidcbn0pOiB2b2lkIHtcbiAgY29uc3Qgbm9kZSA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3BheWxvYWQuY2F0ZWdvcnlLZXldXG4gIGlmICghbm9kZSkgcmV0dXJuXG4gIGNvbnN0IGludGVybmFsSWRzID0gbm9kZS5pbnN0YW5jZXNcbiAgICAuZmlsdGVyKChpKSA9PiBpLmNoaWxkcmVuR2VuZXJpY05hbWVzLmxlbmd0aCA+IDApXG4gICAgLm1hcCgoaSkgPT4gaS5pZClcbiAgaWYgKCFpbnRlcm5hbElkcy5sZW5ndGgpIHJldHVyblxuICBpZiAodW5pZnlBYnN0cmFjdGlvblR5cGUoaW50ZXJuYWxJZHMsIG5vZGUuZGlzcGxheU5hbWUsIHBheWxvYWQudGFyZ2V0VHlwZSkpIHtcbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLnVuaWZpZWRBYnN0cmFjdGlvbk5vdGlmeScsIHtcbiAgICAgICAgY2F0ZWdvcnk6IG5vZGUuZGlzcGxheU5hbWUsXG4gICAgICAgIHR5cGU6IHBheWxvYWQudGFyZ2V0VHlwZSB8fCAnZ2VuZXJpYydcbiAgICAgIH0pLFxuICAgICAgdGltZW91dDogMjIwMFxuICAgIH0pXG4gIH1cbn1cblxuZnVuY3Rpb24gb25Ub2dnbGVTbGFzaCAocGF5bG9hZDogeyBjYXRlZ29yeUtleTogc3RyaW5nOyBlbmFibGU6IGJvb2xlYW4gfSk6IHZvaWQge1xuICBjb25zdCBub2RlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5jYXRlZ29yeUtleV1cbiAgaWYgKCFub2RlKSByZXR1cm5cbiAgY29uc3QgYmFzZU5hbWUgPSBub2RlLmRpc3BsYXlOYW1lLnJlcGxhY2UoL1xcLyQvLCAnJylcbiAgY29uc3QgZWxpZ2libGVJbnN0YW5jZXMgPSBwYXlsb2FkLmVuYWJsZVxuICAgID8gbm9kZS5pbnN0YW5jZXMuZmlsdGVyKChpKSA9PiAhaS5pc1Jvb3RJbnN0YW5jZSlcbiAgICA6IG5vZGUuaW5zdGFuY2VzXG4gIGNvbnN0IGZpcnN0VXBkYXRlZElkID0gZWxpZ2libGVJbnN0YW5jZXNbMF0/LmlkXG5cbiAgY29uc3QgcmVzdWx0ID0gdG9nZ2xlQ29udGV4dHVhbGl6ZUluc3RhbmNlcyhcbiAgICBub2RlLmluc3RhbmNlcy5tYXAoKGkpID0+ICh7XG4gICAgICBpZDogaS5pZCxcbiAgICAgIHJhd05hbWU6IGkucmF3TmFtZSxcbiAgICAgIGlzUm9vdEluc3RhbmNlOiBpLmlzUm9vdEluc3RhbmNlXG4gICAgfSkpLFxuICAgIG5vZGUuZGlzcGxheU5hbWUsXG4gICAgcGF5bG9hZC5lbmFibGVcbiAgKVxuICBpZiAocmVzdWx0LnVwZGF0ZWRDb3VudCA+IDApIHtcbiAgICBjb25zdCBuZXh0S2V5ID0gZmluZEtleUZvckluc3RhbmNlSWQoZmlyc3RVcGRhdGVkSWQpXG4gICAgaWYgKG5leHRLZXkpIHtcbiAgICAgIHNlbGVjdGVkS2V5LnZhbHVlID0gbmV4dEtleVxuICAgIH1cblxuICAgIGlmIChwYXlsb2FkLmVuYWJsZSkge1xuICAgICAgY29uc3QgdXBkYXRlZElkU2V0ID0gbmV3IFNldChlbGlnaWJsZUluc3RhbmNlcy5tYXAoKGkpID0+IGkuaWQpKVxuICAgICAgY29uc3QgY3JlYXRlZEdyb3VwQ291bnQgPSBPYmplY3QudmFsdWVzKGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lKS5maWx0ZXIoKG4pID0+XG4gICAgICAgIG4uaW5zdGFuY2VzLnNvbWUoKGkpID0+IHVwZGF0ZWRJZFNldC5oYXMoaS5pZCkpXG4gICAgICApLmxlbmd0aFxuXG4gICAgICAkcS5ub3RpZnkoe1xuICAgICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgICBtZXNzYWdlOiByZXN1bHQuc2tpcHBlZFJvb3RDb3VudCA+IDBcbiAgICAgICAgICA/IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmNvbnRleHR1YWxpemVkV2l0aFJvb3RzTm90aWZ5Jywge1xuICAgICAgICAgICAgY2F0ZWdvcnk6IGJhc2VOYW1lLFxuICAgICAgICAgICAgZ3JvdXBzOiBjcmVhdGVkR3JvdXBDb3VudCxcbiAgICAgICAgICAgIGNvdW50OiByZXN1bHQudXBkYXRlZENvdW50LFxuICAgICAgICAgICAgc2tpcHBlZDogcmVzdWx0LnNraXBwZWRSb290Q291bnRcbiAgICAgICAgICB9KVxuICAgICAgICAgIDogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuY29udGV4dHVhbGl6ZWRTcGxpdE5vdGlmeScsIHtcbiAgICAgICAgICAgIGNhdGVnb3J5OiBiYXNlTmFtZSxcbiAgICAgICAgICAgIGdyb3VwczogY3JlYXRlZEdyb3VwQ291bnQsXG4gICAgICAgICAgICBjb3VudDogcmVzdWx0LnVwZGF0ZWRDb3VudFxuICAgICAgICAgIH0pLFxuICAgICAgICB0aW1lb3V0OiA0MjAwXG4gICAgICB9KVxuICAgIH0gZWxzZSB7XG4gICAgICAkcS5ub3RpZnkoe1xuICAgICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kZWNvbnRleHR1YWxpemVkTm90aWZ5Jywge1xuICAgICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lXG4gICAgICAgIH0pLFxuICAgICAgICB0aW1lb3V0OiAyNDAwXG4gICAgICB9KVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBvbkhhcm1vbml6ZUNvbG9yIChwYXlsb2FkOiB7IGNhdGVnb3J5S2V5OiBzdHJpbmc7IGNvbG9yOiBzdHJpbmcgfSk6IHZvaWQge1xuICBjb25zdCBub2RlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5jYXRlZ29yeUtleV1cbiAgaWYgKCFub2RlKSByZXR1cm5cbiAgaWYgKHVuaWZ5Q2F0ZWdvcnlDb2xvcihub2RlLmluc3RhbmNlcy5tYXAoKGkpID0+IGkuaWQpLCBub2RlLmRpc3BsYXlOYW1lLCBwYXlsb2FkLmNvbG9yKSkge1xuICAgICRxLm5vdGlmeSh7XG4gICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuaGFybW9uaXplZENvbG9yTm90aWZ5Jywge1xuICAgICAgICBjYXRlZ29yeTogbm9kZS5kaXNwbGF5TmFtZVxuICAgICAgfSksXG4gICAgICB0aW1lb3V0OiAyMjAwXG4gICAgfSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvbkdyb3VwUm9vdHNVbmRlclBhcmVudCAocGF5bG9hZDogeyBjYXRlZ29yeUtleTogc3RyaW5nOyBwYXJlbnROYW1lOiBzdHJpbmcgfSk6IHZvaWQge1xuICBjb25zdCBub2RlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5jYXRlZ29yeUtleV1cbiAgaWYgKCFub2RlKSByZXR1cm5cbiAgY29uc3Qgcm9vdEluc3RzID0gbm9kZS5pbnN0YW5jZXMuZmlsdGVyKChpKSA9PiBpLmlzUm9vdEluc3RhbmNlKVxuICBpZiAoIXJvb3RJbnN0cy5sZW5ndGgpIHJldHVyblxuICBjb25zdCB0cmltbWVkUGFyZW50ID0gcGF5bG9hZC5wYXJlbnROYW1lLnRyaW0oKVxuICBjb25zdCBleGlzdGluZ1BhcmVudCA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3RyaW1tZWRQYXJlbnRdXG4gIGNvbnN0IGZpcnN0SW5zdElkID0gcm9vdEluc3RzWzBdPy5pZFxuICBjb25zdCBvayA9IHJlcGFyZW50SW5zdGFuY2VzVW5kZXJDYXRlZ29yeShcbiAgICByb290SW5zdHMubWFwKChpKSA9PiAoe1xuICAgICAgaWQ6IGkuaWQsXG4gICAgICBzcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkOiBpLnNwZWNpZmljU3luY2hyb25pY01vZGVsSWQsXG4gICAgICBpbnRlcnZpZXdJZDogaS5pbnRlcnZpZXdJZFxuICAgIH0pKSxcbiAgICBub2RlLmRpc3BsYXlOYW1lLFxuICAgIHRyaW1tZWRQYXJlbnQsXG4gICAgcHJvcHMucHJvamVjdElkLFxuICAgIGV4aXN0aW5nUGFyZW50Py5kb21pbmFudEFic3RyYWN0aW9uVHlwZSA/PyAnJyxcbiAgICBleGlzdGluZ1BhcmVudD8uY29sb3IgPz8gJydcbiAgKVxuICBpZiAob2spIHtcbiAgICBjb25zdCBuZXh0S2V5ID0gZmluZEtleUZvckluc3RhbmNlSWQoZmlyc3RJbnN0SWQpXG4gICAgaWYgKG5leHRLZXkpIHNlbGVjdGVkS2V5LnZhbHVlID0gbmV4dEtleVxuICAgICRxLm5vdGlmeSh7XG4gICAgICB0eXBlOiAncG9zaXRpdmUnLFxuICAgICAgbWVzc2FnZTogdCgnZGlhY2hyb25pY1ZpZXdzLnN5bmNocm9uaWNPcmdhbml6ZXIuZ3JvdXBlZFJvb3RzVW5kZXJOb3RpZnknLCB7XG4gICAgICAgIGNvdW50OiByb290SW5zdHMubGVuZ3RoLFxuICAgICAgICBjYXRlZ29yeTogbm9kZS5kaXNwbGF5TmFtZSxcbiAgICAgICAgcGFyZW50OiB0cmltbWVkUGFyZW50XG4gICAgICB9KSxcbiAgICAgIHRpbWVvdXQ6IDI0MDBcbiAgICB9KVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uRGVsZXRlQ2F0ZWdvcnkgKGNhdGVnb3J5S2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZSA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW2NhdGVnb3J5S2V5XVxuICBpZiAoIW5vZGUpIHJldHVyblxuICBjb25zdCBvayA9IGRlbGV0ZUNhdGVnb3J5SW5zdGFuY2VzKFxuICAgIG5vZGUuaW5zdGFuY2VzLm1hcCgoaSkgPT4gaS5pZCksXG4gICAgbm9kZS5kaXNwbGF5TmFtZSB8fCBjYXRlZ29yeUtleVxuICApXG4gIGlmIChvaykge1xuICAgIC8vIE1vdmUgdG8gdGhlIG5leHQgcmVtYWluaW5nIGRlZmF1bHRfbmFtZSBjYXRlZ29yeSwgb3IgcmV0dXJuIHRvIHRoZSBnZW5lcmFsIHZpZXdcbiAgICBjb25zdCByZW1haW5pbmdEZWZhdWx0ID0gT2JqZWN0LmtleXMoYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWUpXG4gICAgICAuZmlsdGVyKChrKSA9PiBhdWRpdFJlcG9ydC52YWx1ZS5ub2Rlc0J5TmFtZVtrXT8uaXNzdWVzLnNvbWUoKGkpID0+IGkudHlwZSA9PT0gJ2RlZmF1bHRfbmFtZScpKVxuICAgICAgLnNvcnQoKGEsIGIpID0+IGEubG9jYWxlQ29tcGFyZShiKSlcblxuICAgIGlmIChyZW1haW5pbmdEZWZhdWx0Lmxlbmd0aCA+IDApIHtcbiAgICAgIHNlbGVjdGVkS2V5LnZhbHVlID0gcmVtYWluaW5nRGVmYXVsdFswXSFcbiAgICB9IGVsc2Uge1xuICAgICAgYWN0aXZlRmlsdGVyLnZhbHVlID0gJ2FsbCdcbiAgICAgIHNlYXJjaFF1ZXJ5LnZhbHVlID0gJydcbiAgICAgIHNlbGVjdGVkS2V5LnZhbHVlID0gYWxsQ2F0ZWdvcnlLZXlzLnZhbHVlWzBdID8/IG51bGxcbiAgICB9XG5cbiAgICAkcS5ub3RpZnkoe1xuICAgICAgdHlwZTogJ3Bvc2l0aXZlJyxcbiAgICAgIG1lc3NhZ2U6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmRlbGV0ZWROb3RpZnknLCB7XG4gICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lIHx8IGNhdGVnb3J5S2V5LFxuICAgICAgICBjb3VudDogbm9kZS5pbnN0YW5jZUNvdW50XG4gICAgICB9KSxcbiAgICAgIHRpbWVvdXQ6IDI0MDBcbiAgICB9KVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uR3JvdXBVbmRlclBhcmVudCAocGF5bG9hZDogeyBjYXRlZ29yeUtleTogc3RyaW5nOyBwYXJlbnROYW1lOiBzdHJpbmcgfSk6IHZvaWQge1xuICBjb25zdCBub2RlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5jYXRlZ29yeUtleV1cbiAgaWYgKCFub2RlKSByZXR1cm5cbiAgY29uc3QgdHJpbW1lZFBhcmVudCA9IHBheWxvYWQucGFyZW50TmFtZS50cmltKClcbiAgY29uc3QgZXhpc3RpbmdQYXJlbnQgPSBhdWRpdFJlcG9ydC52YWx1ZS5ub2Rlc0J5TmFtZVt0cmltbWVkUGFyZW50XVxuICBjb25zdCBmaXJzdEluc3RJZCA9IG5vZGUuaW5zdGFuY2VzWzBdPy5pZFxuICBjb25zdCBvayA9IHJlcGFyZW50SW5zdGFuY2VzVW5kZXJDYXRlZ29yeShcbiAgICBub2RlLmluc3RhbmNlcy5tYXAoKGkpID0+ICh7XG4gICAgICBpZDogaS5pZCxcbiAgICAgIHNwZWNpZmljU3luY2hyb25pY01vZGVsSWQ6IGkuc3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCxcbiAgICAgIGludGVydmlld0lkOiBpLmludGVydmlld0lkXG4gICAgfSkpLFxuICAgIG5vZGUuZGlzcGxheU5hbWUsXG4gICAgdHJpbW1lZFBhcmVudCxcbiAgICBwcm9wcy5wcm9qZWN0SWQsXG4gICAgZXhpc3RpbmdQYXJlbnQ/LmRvbWluYW50QWJzdHJhY3Rpb25UeXBlID8/ICcnLFxuICAgIGV4aXN0aW5nUGFyZW50Py5jb2xvciA/PyAnJ1xuICApXG4gIGlmIChvaykge1xuICAgIGNvbnN0IG5leHRLZXkgPSBmaW5kS2V5Rm9ySW5zdGFuY2VJZChmaXJzdEluc3RJZClcbiAgICBpZiAobmV4dEtleSkgc2VsZWN0ZWRLZXkudmFsdWUgPSBuZXh0S2V5XG4gICAgJHEubm90aWZ5KHtcbiAgICAgIHR5cGU6ICdwb3NpdGl2ZScsXG4gICAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5ncm91cGVkVW5kZXJOb3RpZnknLCB7XG4gICAgICAgIGNhdGVnb3J5OiBub2RlLmRpc3BsYXlOYW1lLFxuICAgICAgICBwYXJlbnQ6IHRyaW1tZWRQYXJlbnRcbiAgICAgIH0pLFxuICAgICAgdGltZW91dDogMjQwMFxuICAgIH0pXG4gIH1cbn1cblxuZnVuY3Rpb24gb25Ecm9wQ2F0ZWdvcnkgKHBheWxvYWQ6IHsgc291cmNlS2V5OiBzdHJpbmc7IHRhcmdldEtleTogc3RyaW5nIH0pOiB2b2lkIHtcbiAgY29uc3Qgc291cmNlID0gYXVkaXRSZXBvcnQudmFsdWUubm9kZXNCeU5hbWVbcGF5bG9hZC5zb3VyY2VLZXldXG4gIGNvbnN0IHRhcmdldCA9IGF1ZGl0UmVwb3J0LnZhbHVlLm5vZGVzQnlOYW1lW3BheWxvYWQudGFyZ2V0S2V5XVxuICBpZiAoIXNvdXJjZSB8fCAhdGFyZ2V0KSByZXR1cm5cblxuICAkcS5kaWFsb2coe1xuICAgIHRpdGxlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kcm9wQ2hvaWNlVGl0bGUnKSxcbiAgICBtZXNzYWdlOiB0KCdkaWFjaHJvbmljVmlld3Muc3luY2hyb25pY09yZ2FuaXplci5kcm9wQ2hvaWNlTWVzc2FnZScsIHtcbiAgICAgIHNvdXJjZTogc291cmNlLmRpc3BsYXlOYW1lLFxuICAgICAgdGFyZ2V0OiB0YXJnZXQuZGlzcGxheU5hbWVcbiAgICB9KSxcbiAgICBvcHRpb25zOiB7XG4gICAgICB0eXBlOiAncmFkaW8nLFxuICAgICAgbW9kZWw6ICdyZXBhcmVudCcsXG4gICAgICBpdGVtczogW1xuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmRyb3BPcHRpb25SZXBhcmVudCcsIHtcbiAgICAgICAgICAgIHNvdXJjZTogc291cmNlLmRpc3BsYXlOYW1lLFxuICAgICAgICAgICAgdGFyZ2V0OiB0YXJnZXQuZGlzcGxheU5hbWVcbiAgICAgICAgICB9KSxcbiAgICAgICAgICB2YWx1ZTogJ3JlcGFyZW50J1xuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6IHQoJ2RpYWNocm9uaWNWaWV3cy5zeW5jaHJvbmljT3JnYW5pemVyLmRyb3BPcHRpb25NZXJnZScsIHtcbiAgICAgICAgICAgIHNvdXJjZTogc291cmNlLmRpc3BsYXlOYW1lLFxuICAgICAgICAgICAgdGFyZ2V0OiB0YXJnZXQuZGlzcGxheU5hbWVcbiAgICAgICAgICB9KSxcbiAgICAgICAgICB2YWx1ZTogJ21lcmdlJ1xuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICBjYW5jZWw6IHRydWUsXG4gICAgcGVyc2lzdGVudDogdHJ1ZVxuICB9KS5vbk9rKChjaG9pY2U6IHN0cmluZykgPT4ge1xuICAgIGlmIChjaG9pY2UgPT09ICdtZXJnZScpIHtcbiAgICAgIG9uUmVuYW1lT3JNZXJnZSh7IHNvdXJjZUtleTogc291cmNlLmtleSwgdGFyZ2V0TmFtZTogdGFyZ2V0LmRpc3BsYXlOYW1lIH0pXG4gICAgfSBlbHNlIHtcbiAgICAgIG9uR3JvdXBVbmRlclBhcmVudCh7IGNhdGVnb3J5S2V5OiBzb3VyY2Uua2V5LCBwYXJlbnROYW1lOiB0YXJnZXQuZGlzcGxheU5hbWUgfSlcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIG9uT3Blbk1vbWVudCAocGF5bG9hZDoge1xuICBpbnRlcnZpZXdJZDogc3RyaW5nXG4gIG1vbWVudElkOiBzdHJpbmdcbiAgbW9kZWxJZDogc3RyaW5nXG59KTogdm9pZCB7XG4gIGlmICghcGF5bG9hZC5pbnRlcnZpZXdJZCkgcmV0dXJuXG4gIGlmIChwYXlsb2FkLm1vbWVudElkKSB7XG4gICAgaXN0b3JlLnNldEhpZ2hsaWdodGVkTW9tZW50SWQocGF5bG9hZC5tb21lbnRJZClcbiAgfVxuICBpZiAocGF5bG9hZC5tb2RlbElkKSB7XG4gICAgaXN0b3JlLnNldEVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQocGF5bG9hZC5tb2RlbElkKVxuICB9XG4gIHZvaWQgcm91dGVyLnB1c2goe1xuICAgIG5hbWU6ICdpbnRlcnZpZXctZGV0YWlsJyxcbiAgICBwYXJhbXM6IHtcbiAgICAgIHByb2plY3RJZDogcHJvcHMucHJvamVjdElkLFxuICAgICAgaW50ZXJ2aWV3SWQ6IHBheWxvYWQuaW50ZXJ2aWV3SWRcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIG9uS2V5ZG93blVuZG9SZWRvIChldmVudDogS2V5Ym9hcmRFdmVudCk6IHZvaWQge1xuICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTEVsZW1lbnQgfCBudWxsXG4gIGlmIChcbiAgICB0YXJnZXQgJiZcbiAgICAodGFyZ2V0LnRhZ05hbWUgPT09ICdJTlBVVCcgfHxcbiAgICAgIHRhcmdldC50YWdOYW1lID09PSAnVEVYVEFSRUEnIHx8XG4gICAgICB0YXJnZXQuaXNDb250ZW50RWRpdGFibGUpXG4gICkge1xuICAgIHJldHVyblxuICB9XG4gIGNvbnN0IG1vZCA9IGV2ZW50Lm1ldGFLZXkgfHwgZXZlbnQuY3RybEtleVxuICBpZiAoIW1vZCkgcmV0dXJuXG4gIGNvbnN0IGtleSA9IGV2ZW50LmtleS50b0xvd2VyQ2FzZSgpXG4gIGlmIChrZXkgPT09ICd6JyAmJiAhZXZlbnQuc2hpZnRLZXkpIHtcbiAgICBpZiAoaGlzdG9yeS5jYW5VbmRvKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBoaXN0b3J5LnVuZG8oKVxuICAgIH1cbiAgfSBlbHNlIGlmICgoa2V5ID09PSAneicgJiYgZXZlbnQuc2hpZnRLZXkpIHx8IChrZXkgPT09ICd5JyAmJiAhZXZlbnQubWV0YUtleSkpIHtcbiAgICBpZiAoaGlzdG9yeS5jYW5SZWRvKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBoaXN0b3J5LnJlZG8oKVxuICAgIH1cbiAgfVxufVxuXG5vbk1vdW50ZWQoKCkgPT4ge1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5ZG93blVuZG9SZWRvKVxufSlcblxub25Vbm1vdW50ZWQoKCkgPT4ge1xuICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uS2V5ZG93blVuZG9SZWRvKVxuICB2b2lkIGZvY3VzQ2F0ZWdvcnlJbkxlZnRTaWRlYmFyKG51bGwpXG59KVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uc3luY2hyb25pYy1vcmdhbml6ZXItcm9vdCB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IGNhbGMoMTAwdmggLSA1MHB4KTtcbiAgYmFja2dyb3VuZDogI2ZhZmFmYTtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuLnZpZXctaGVhZGVyLWJhciB7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZGNkY2RjO1xuICBtaW4taGVpZ2h0OiA0MnB4O1xufVxuXG4ub3JnYW5pemVyLWJvZHkge1xuICBtaW4taGVpZ2h0OiAwO1xufVxuXG4ub3JnYW5pemVyLXNwbGl0dGVyIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbn1cblxuLm1pbi13LTAge1xuICBtaW4td2lkdGg6IDA7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwiZml0XCI+XG4gICAgPFN5bmNocm9uaWNPcmdhbml6ZXJWaWV3XG4gICAgICB2LWlmPVwicHJvamVjdFwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgLz5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IFN5bmNocm9uaWNPcmdhbml6ZXJWaWV3IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9TeW5jaHJvbmljT3JnYW5pemVyVmlldy52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY09yZ2FuaXplclBhZ2UnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIgZnJvbSByb3V0ZSBwYXJhbXMuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IHByb2plY3QgPSBjb21wdXRlZCgoKSA9PiBzdG9yZS5hY3RpdmF0ZVByb2plY3QocHJvcHMucHJvamVjdElkKSlcbjwvc2NyaXB0PlxuIl0sIm5hbWVzIjpbIl9ob2lzdGVkXzEiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9jcmVhdGVWTm9kZSIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIiwiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfaG9pc3RlZF8yIiwiX2hvaXN0ZWRfMyIsIl9ob2lzdGVkXzQiLCJfaG9pc3RlZF81IiwiX2hvaXN0ZWRfNiIsIl9ob2lzdGVkXzciLCJfaG9pc3RlZF84IiwiX2hvaXN0ZWRfOSIsIl9ob2lzdGVkXzEwIiwiX2hvaXN0ZWRfMTEiLCJfaG9pc3RlZF8xMiIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl9ub3JtYWxpemVDbGFzcyIsInNldmVyaXR5UmFuayIsIl9ob2lzdGVkXzEzIiwiX2hvaXN0ZWRfMTkiLCJfaG9pc3RlZF8yMCIsIl9ob2lzdGVkXzI4IiwiX2hvaXN0ZWRfMjkiLCJfaG9pc3RlZF8zMyIsIl9jcmVhdGVDb21tZW50Vk5vZGUiLCJfbm9ybWFsaXplU3R5bGUiLCJfd2l0aE1vZGlmaWVycyIsIl9ob2lzdGVkXzE1IiwiX2hvaXN0ZWRfMTYiLCJfaG9pc3RlZF8xNyIsIl9ob2lzdGVkXzE4IiwiX2hvaXN0ZWRfMTQiLCJfaG9pc3RlZF8yMiIsIl9ob2lzdGVkXzIzIiwiX2hvaXN0ZWRfMjQiLCJfaG9pc3RlZF8yNSIsIl9ob2lzdGVkXzIxIiwiX2hvaXN0ZWRfMjciLCJfaG9pc3RlZF8zMCIsIl9ob2lzdGVkXzMxIiwiX2hvaXN0ZWRfMzIiLCJfaG9pc3RlZF8yNiIsIm5vZGVXIiwibm9kZUgiLCJyb3dHYXAiLCJwYWRZIiwiX2NyZWF0ZVN0YXRpY1ZOb2RlIiwiX2hvaXN0ZWRfMzQiLCJfaG9pc3RlZF8zNSIsIl9ob2lzdGVkXzM2IiwiX2hvaXN0ZWRfMzciLCJfaG9pc3RlZF8zOCIsIl9ob2lzdGVkXzM5IiwiX2hvaXN0ZWRfNDAiLCJfaG9pc3RlZF80MSIsIl9ob2lzdGVkXzQyIiwiX2hvaXN0ZWRfNDMiLCJzdmdXaWR0aCIsIl9UZWxlcG9ydCIsIl93aXRoS2V5cyJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUF1S0EsTUFBTSxxQkFBcUI7QUFNcEIsU0FBUyx1QkFBd0IsT0FBdUI7QUFDN0QsUUFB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
