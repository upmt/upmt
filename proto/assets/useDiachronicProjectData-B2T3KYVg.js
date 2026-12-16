import { u as useProjectStore, c as useHistory, r as ref, C as watch, e as computed } from "./index-Df3EhI8O.js";
const UNCATEGORIZED_META = {
  bg: "#f1f5f9",
  badgeBg: "#64748b",
  momentBg: "#ffffff",
  text: "#1e293b",
  border: "#94a3b8"
};
function truncateText(text, maxLen = 60) {
  if (!text) return "";
  return text.length > maxLen ? `${text.slice(0, maxLen - 1).trimEnd()}…` : text;
}
function parseHexColor(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    const r = parseInt(clean.charAt(0) + clean.charAt(0), 16);
    const g = parseInt(clean.charAt(1) + clean.charAt(1), 16);
    const b = parseInt(clean.charAt(2) + clean.charAt(2), 16);
    return { r, g, b };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return { r, g, b };
  }
  return null;
}
function tintRgb(r, g, b, whiteRatio) {
  const mr = Math.round(r + (255 - r) * whiteRatio);
  const mg = Math.round(g + (255 - g) * whiteRatio);
  const mb = Math.round(b + (255 - b) * whiteRatio);
  return `rgb(${mr}, ${mg}, ${mb})`;
}
function shadeRgb(r, g, b, factor) {
  const mr = Math.round(r * factor);
  const mg = Math.round(g * factor);
  const mb = Math.round(b * factor);
  return `rgb(${mr}, ${mg}, ${mb})`;
}
function buildGdcTree(rawCategories) {
  const map = {};
  rawCategories.forEach((raw, idx) => {
    map[raw.id] = {
      id: raw.id,
      name: raw.name || "Unnamed category",
      color: raw.color || "",
      parentId: raw.parentId || null,
      parentName: null,
      depth: 1,
      fullName: raw.name || "Unnamed category",
      rawOrder: idx,
      children: []
    };
  });
  const roots = [];
  for (const node of Object.values(map)) {
    if (node.parentId && map[node.parentId] && node.parentId !== node.id) {
      const parent = map[node.parentId];
      parent.children.push(node);
      node.parentName = parent.name;
    } else {
      node.parentId = null;
      roots.push(node);
    }
  }
  let maxDepth = 0;
  const visited = /* @__PURE__ */ new Set();
  function populateDepth(node, depth, prefix) {
    if (visited.has(node.id)) return;
    visited.add(node.id);
    node.depth = depth;
    node.fullName = prefix ? `${prefix} / ${node.name}` : node.name;
    if (depth > maxDepth) maxDepth = depth;
    for (const child of node.children) {
      populateDepth(child, depth + 1, node.fullName);
    }
  }
  for (const root of roots) {
    populateDepth(root, 1, "");
  }
  const preOrderIndex = {};
  let counter = 0;
  function walkPreOrder(node) {
    preOrderIndex[node.id] = counter++;
    for (const child of node.children) {
      walkPreOrder(child);
    }
  }
  for (const root of roots) {
    walkPreOrder(root);
  }
  return { map, roots, preOrderIndex, maxDepth };
}
function getGdcDescendantIds(gdcId, gdcMap) {
  if (gdcId === "UNCATEGORIZED") return ["UNCATEGORIZED"];
  const node = gdcMap[gdcId];
  if (!node) return [gdcId];
  const out = [node.id];
  for (const child of node.children) {
    out.push(...getGdcDescendantIds(child.id, gdcMap));
  }
  return out;
}
function getGdcAncestorChain(gdcId, gdcMap) {
  const chain = [];
  const seen = /* @__PURE__ */ new Set();
  let cur = gdcMap[gdcId];
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    chain.unshift(cur);
    cur = cur.parentId ? gdcMap[cur.parentId] : void 0;
  }
  return chain;
}
function getGdcVisualMeta(gdcId, gdcMap) {
  if (!gdcId || gdcId === "UNCATEGORIZED") {
    return UNCATEGORIZED_META;
  }
  const node = gdcMap[gdcId];
  if (!node) {
    return UNCATEGORIZED_META;
  }
  const explicitColor = node.color.trim();
  if (!explicitColor) {
    return UNCATEGORIZED_META;
  }
  const rgb = parseHexColor(explicitColor);
  if (rgb) {
    return {
      bg: tintRgb(rgb.r, rgb.g, rgb.b, 0.82),
      badgeBg: shadeRgb(rgb.r, rgb.g, rgb.b, 0.78),
      momentBg: tintRgb(rgb.r, rgb.g, rgb.b, 0.68),
      text: shadeRgb(rgb.r, rgb.g, rgb.b, 0.42),
      border: explicitColor
    };
  }
  return {
    bg: explicitColor,
    badgeBg: explicitColor,
    momentBg: explicitColor,
    text: "#1e293b",
    border: explicitColor
  };
}
function buildPivotOptionGroups(gdcRoots) {
  const byDepth = {};
  function walk(node) {
    if (!byDepth[node.depth]) {
      byDepth[node.depth] = [];
    }
    const label = node.parentName ? node.depth >= 3 ? `↳ ${node.name} (${node.parentName})` : `${node.parentName} › ${node.name}` : node.name;
    byDepth[node.depth].push({
      id: node.id,
      label,
      fullName: node.fullName
    });
    for (const child of node.children) {
      walk(child);
    }
  }
  for (const root of gdcRoots) {
    walk(root);
  }
  return Object.keys(byDepth).map(Number).sort((a, b) => a - b).map((depth) => ({
    depth,
    options: byDepth[depth] ?? []
  }));
}
function extractDescriptems(descriptems, interviewText) {
  if (!descriptems || !descriptems.length) return [];
  return descriptems.map((d) => {
    const sliced = interviewText ? interviewText.slice(d.startIndex, d.endIndex).trim() : "";
    const resolvedText = sliced || (d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : "");
    return {
      id: d.id,
      startIndex: d.startIndex,
      endIndex: d.endIndex,
      text: resolvedText || interviewText.slice(d.startIndex, d.endIndex).trim() || d.text
    };
  });
}
function buildGenericSynchronicTree(rootCategories) {
  function convert(gc, ancestors) {
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(gc.name);
    const children = [];
    for (const ch of gc.children || []) {
      if (!nextAncestors.has(ch.name)) {
        children.push(convert(ch, nextAncestors));
      }
    }
    return {
      name: gc.name,
      abstractionType: gc.abstractionType || "",
      color: gc.color || "",
      children
    };
  }
  return rootCategories.map((root) => convert(root, /* @__PURE__ */ new Set()));
}
function makeInterviewShortLabel(name, index) {
  const numMatch = name.match(/(\d+)\s*$/);
  if (numMatch && numMatch[1]) {
    return `I${numMatch[1]}`;
  }
  return `I${index + 1}`;
}
function collectProjectGdcRecords(store, projectId) {
  if (!projectId) return [];
  const repo = store.getRepo();
  const byId = /* @__PURE__ */ new Map();
  const allFolders = repo.ModelFolder.get();
  const allGdcs = repo.GenericDiachronicCategory.get();
  const subFoldersByParent = /* @__PURE__ */ new Map();
  for (const f of allFolders) {
    if (f.parentId) {
      const list = subFoldersByParent.get(f.parentId);
      if (list) list.push(f.id);
      else subFoldersByParent.set(f.parentId, [f.id]);
    }
  }
  const gdcsByFolder = /* @__PURE__ */ new Map();
  const gdcsByParent = /* @__PURE__ */ new Map();
  for (const g of allGdcs) {
    if (g.modelfolderId) {
      const list = gdcsByFolder.get(g.modelfolderId);
      if (list) list.push(g);
      else gdcsByFolder.set(g.modelfolderId, [g]);
    }
    if (g.parentId) {
      const list = gdcsByParent.get(g.parentId);
      if (list) list.push(g);
      else gdcsByParent.set(g.parentId, [g]);
    }
  }
  const visitedFolders = /* @__PURE__ */ new Set();
  const visitedGdcs = /* @__PURE__ */ new Set();
  function visitGdc(g) {
    if (!g.id || visitedGdcs.has(g.id)) return;
    visitedGdcs.add(g.id);
    const live = store.getGenericDiachronicCategory(g.id);
    byId.set(g.id, {
      id: g.id,
      name: live?.name ?? g.name,
      color: live?.color ?? g.color,
      parentId: (live?.parentId ?? g.parentId) || null
    });
    for (const child of gdcsByParent.get(g.id) ?? []) {
      visitGdc(child);
    }
  }
  function visitFolder(folderId) {
    if (!folderId || visitedFolders.has(folderId)) return;
    visitedFolders.add(folderId);
    for (const gdc of gdcsByFolder.get(folderId) ?? []) {
      visitGdc(gdc);
    }
    for (const subId of subFoldersByParent.get(folderId) ?? []) {
      visitFolder(subId);
    }
  }
  const project = store.getProject(projectId);
  if (project?.modelfolder?.id) {
    visitFolder(project.modelfolder.id);
  }
  for (const g of allGdcs) {
    if (g.projectId === projectId && !byId.has(g.id)) {
      const live = store.getGenericDiachronicCategory(g.id);
      byId.set(g.id, {
        id: g.id,
        name: live?.name ?? g.name,
        color: live?.color ?? g.color,
        parentId: (live?.parentId ?? g.parentId) || null
      });
    }
  }
  return Array.from(byId.values());
}
function useDiachronicProjectData(projectId) {
  const store = useProjectStore();
  const history = useHistory();
  const historyRevision = ref(0);
  watch(
    () => [history.undoStack.length, history.redoStack.length],
    () => {
      historyRevision.value += 1;
    },
    { flush: "post" }
  );
  const project = computed(() => {
    if (!projectId.value) return null;
    store.activateProject(projectId.value);
    return store.getProject(projectId.value);
  });
  const rootFolderName = computed(() => project.value?.modelfolder?.name || "Model");
  const gdcHierarchy = computed(() => {
    void historyRevision.value;
    if (!projectId.value) {
      return buildGdcTree([]);
    }
    return buildGdcTree(collectProjectGdcRecords(store, projectId.value));
  });
  const gdcMap = computed(() => gdcHierarchy.value.map);
  const gdcRoots = computed(() => gdcHierarchy.value.roots);
  const gdcPreOrderIndex = computed(() => gdcHierarchy.value.preOrderIndex);
  const gdcMaxDepth = computed(() => Math.max(1, gdcHierarchy.value.maxDepth));
  function getGdcMeta(gdcId) {
    return getGdcVisualMeta(gdcId, gdcMap.value);
  }
  const genericSynchronicTree = computed(() => {
    if (!projectId.value) return [];
    const graphInfo = store.getGenericSynchronicGraphs(projectId.value);
    return buildGenericSynchronicTree(graphInfo.categories || []);
  });
  const parsedInterviews = computed(() => {
    void historyRevision.value;
    if (!projectId.value) return [];
    const repo = store.getRepo();
    const interviews = store.getInterviewsByProject(projectId.value);
    const allMoments = repo.Moment.where("projectId", projectId.value).with("genericdiachroniccategories").with(
      "justification",
      (qj) => qj.with("descriptems", (qd) => qd.orderBy("startIndex"))
    ).with("specificsynchronicmodel").orderBy("childIndex").get();
    const allSscs = repo.SpecificSynchronicCategory.where("projectId", projectId.value).with("parent").with(
      "justification",
      (qj) => qj.with("descriptems", (qd) => qd.orderBy("startIndex"))
    ).get();
    const momentsByParent = {};
    const rootMomentByAnalysis = {};
    for (const m of allMoments) {
      if (m.parentId) {
        if (!momentsByParent[m.parentId]) momentsByParent[m.parentId] = [];
        momentsByParent[m.parentId].push(m);
      } else if (m.analysisId) {
        rootMomentByAnalysis[m.analysisId] = m;
      }
    }
    for (const list of Object.values(momentsByParent)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
    }
    const sscByParent = {};
    const rootSscByModel = {};
    for (const ssc of allSscs) {
      if (ssc.parentId) {
        if (!sscByParent[ssc.parentId]) sscByParent[ssc.parentId] = [];
        sscByParent[ssc.parentId].push(ssc);
      }
      if (ssc.specificsynchronicmodelId) {
        if (!rootSscByModel[ssc.specificsynchronicmodelId]) {
          rootSscByModel[ssc.specificsynchronicmodelId] = [];
        }
        rootSscByModel[ssc.specificsynchronicmodelId].push(ssc);
      }
    }
    for (const list of Object.values(sscByParent)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
    }
    for (const list of Object.values(rootSscByModel)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0));
    }
    return interviews.map((interview, intIdx) => {
      const interviewText = interview.text || "";
      const shortLabel = makeInterviewShortLabel(interview.name || interview.label, intIdx);
      const summary = {
        id: interview.id,
        name: interview.name || interview.label,
        label: interview.label,
        shortLabel,
        participantName: interview.participantName || "",
        date: interview.date || "",
        color: interview.color || "",
        isActive: interview.isActive
      };
      function extractSynchronicFlat(roots, path = [], visited = /* @__PURE__ */ new Set()) {
        const out = [];
        for (const ssc of roots) {
          if (visited.has(ssc.id)) continue;
          visited.add(ssc.id);
          const qualifiedName = ssc.fullName || ssc.name;
          const curPath = [...path, qualifiedName];
          out.push({
            id: ssc.id,
            name: qualifiedName,
            abstractionType: ssc.abstractionType || "",
            path: curPath,
            descriptems: extractDescriptems(ssc.justification?.descriptems, interviewText)
          });
          const kids = sscByParent[ssc.id] || [];
          if (kids.length) {
            out.push(...extractSynchronicFlat(kids, curPath, visited));
          }
        }
        return out;
      }
      function buildMiniSyncTree(roots) {
        const branches = [];
        for (const rootCat of roots) {
          const dims = sscByParent[rootCat.id] || [];
          if (!dims.length) {
            branches.push({
              root: rootCat.name,
              dimension: rootCat.name,
              leaves: [rootCat.name]
            });
            continue;
          }
          for (const dimCat of dims) {
            const leafCats = sscByParent[dimCat.id] || [];
            const leaves = leafCats.map((l) => l.name);
            branches.push({
              root: rootCat.name,
              dimension: dimCat.name,
              leaves: leaves.length ? leaves : [dimCat.name]
            });
          }
        }
        return branches;
      }
      function parseMoment(m, parentGdc, visited = /* @__PURE__ */ new Set()) {
        visited.add(m.id);
        const rawGdc = m.genericdiachroniccategories?.[0] || null;
        const resolvedGdc = rawGdc ? gdcMap.value[rawGdc.id] ?? null : null;
        const ssmId = m.specificsynchronicmodel?.id || "";
        const rootSscs = ssmId ? rootSscByModel[ssmId] || [] : [];
        const synchronicFlat = extractSynchronicFlat(rootSscs);
        const synchronicTree = buildMiniSyncTree(rootSscs);
        const rawChildren = (momentsByParent[m.id] || []).filter((ch) => !visited.has(ch.id));
        const children = rawChildren.map(
          (ch) => parseMoment(ch, resolvedGdc || parentGdc, new Set(visited))
        );
        const synchronicLeaves = synchronicFlat.filter((s) => s.path.length >= 3).map((s) => s.name);
        return {
          id: m.id,
          name: (m.name || "").trim(),
          color: m.color || "",
          isTransitional: Boolean(m.isTransitional),
          childIndex: m.childIndex ?? 0,
          interviewId: interview.id,
          interviewName: summary.name,
          interviewShort: shortLabel,
          participantName: summary.participantName,
          descriptems: extractDescriptems(m.justification?.descriptems, interviewText),
          gdc: resolvedGdc,
          inheritedGdc: resolvedGdc || parentGdc,
          synchronicTree,
          synchronicCategoriesFlat: synchronicFlat,
          synchronicLeaves,
          children
        };
      }
      const rootMoment = interview.analysis?.id ? rootMomentByAnalysis[interview.analysis.id] : void 0;
      const rootChildren = rootMoment ? momentsByParent[rootMoment.id] || [] : [];
      let macroRaw = rootMoment;
      let sequenceRaw = rootChildren;
      if (rootChildren.length === 1) {
        const singleChild = rootChildren[0];
        const grandChildren = momentsByParent[singleChild.id] || [];
        if (grandChildren.length > 0) {
          macroRaw = singleChild;
          sequenceRaw = grandChildren;
        }
      }
      const macroMoment = macroRaw ? {
        id: macroRaw.id,
        name: macroRaw.name || summary.name,
        descriptems: extractDescriptems(macroRaw.justification?.descriptems, interviewText)
      } : { id: "root", name: summary.name, descriptems: [] };
      const sequenceMoments = sequenceRaw.map((m) => parseMoment(m, null));
      const allMomentsFlat = [];
      function collectFlat(m) {
        allMomentsFlat.push(m);
        for (const ch of m.children) {
          collectFlat(ch);
        }
      }
      for (const sm of sequenceMoments) {
        collectFlat(sm);
      }
      return {
        interview: summary,
        macroMoment,
        sequenceMoments,
        allMomentsFlat
      };
    });
  });
  const activeInterviewIds = ref([]);
  watch(
    () => parsedInterviews.value.map((pi) => pi.interview.id),
    (ids) => {
      if (!activeInterviewIds.value.length) {
        activeInterviewIds.value = [...ids];
      } else {
        const valid = activeInterviewIds.value.filter((id) => ids.includes(id));
        activeInterviewIds.value = valid.length ? valid : [...ids];
      }
    },
    { immediate: true }
  );
  function toggleInterviewFilter(interviewId) {
    const idx = activeInterviewIds.value.indexOf(interviewId);
    if (idx > -1) {
      if (activeInterviewIds.value.length > 1) {
        activeInterviewIds.value.splice(idx, 1);
      }
    } else {
      activeInterviewIds.value.push(interviewId);
    }
  }
  function resetInterviewFilters() {
    activeInterviewIds.value = parsedInterviews.value.map((pi) => pi.interview.id);
  }
  const activeParsedInterviews = computed(
    () => parsedInterviews.value.filter((pi) => activeInterviewIds.value.includes(pi.interview.id))
  );
  return {
    project,
    rootFolderName,
    gdcMap,
    gdcRoots,
    gdcPreOrderIndex,
    gdcMaxDepth,
    getGdcMeta,
    genericSynchronicTree,
    parsedInterviews,
    activeInterviewIds,
    activeParsedInterviews,
    toggleInterviewFilter,
    resetInterviewFilters
  };
}
export {
  getGdcAncestorChain as a,
  buildPivotOptionGroups as b,
  getGdcVisualMeta as c,
  buildGdcTree as d,
  collectProjectGdcRecords as e,
  getGdcDescendantIds as g,
  truncateText as t,
  useDiachronicProjectData as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidXNlRGlhY2hyb25pY1Byb2plY3REYXRhLUIyVDNLWVZnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvdXRpbHMvZGlhY2hyb25pYy9nZGNUcmVlLnRzIiwiLi4vLi4vLi4vc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNQcm9qZWN0RGF0YS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIFB1cmUgdXRpbGl0eSBmdW5jdGlvbnMgZm9yIHdvcmtpbmcgd2l0aCBhIHByb2plY3QncyBHZW5lcmljIERpYWNocm9uaWNcbiAqIENhdGVnb3J5IChHREMpIGhpZXJhcmNoeTogdHJlZSBjb25zdHJ1Y3Rpb24sIHByZS1vcmRlciB0cmF2ZXJzYWwsIGFuY2VzdG9yXG4gKiBhbmQgZGVzY2VuZGFudCByZXNvbHV0aW9uLCBkeW5hbWljIGRlcHRoIGRpc2NvdmVyeSwgYW5kIGNvbG9yIGRlcml2YXRpb24uXG4gKi9cblxuaW1wb3J0IHR5cGUgeyBHZGNOb2RlLCBHZGNQaXZvdE9wdGlvbkdyb3VwLCBHZGNWaXN1YWxNZXRhIH0gZnJvbSAnLi90eXBlcydcblxuLyoqIE1pbmltYWwgaW5wdXQgc2hhcGUgbmVlZGVkIHRvIGJ1aWxkIGEgR0RDIHRyZWUgZnJvbSBzdG9yZSBtb2RlbHMuICovXG5leHBvcnQgaW50ZXJmYWNlIFJhd0dkY0lucHV0IHtcbiAgaWQ6IHN0cmluZ1xuICBuYW1lOiBzdHJpbmdcbiAgY29sb3I/OiBzdHJpbmdcbiAgcGFyZW50SWQ/OiBzdHJpbmcgfCBudWxsXG59XG5cbi8qKiBOZXV0cmFsIHBhbGV0dGUgdXNlZCBmb3IgdW5hc3NpZ25lZCBtb21lbnRzIG9yIEdEQ3Mgd2l0aG91dCBhIG1vZGVsIGNvbG9yLiAqL1xuZXhwb3J0IGNvbnN0IFVOQ0FURUdPUklaRURfTUVUQTogR2RjVmlzdWFsTWV0YSA9IHtcbiAgYmc6ICcjZjFmNWY5JyxcbiAgYmFkZ2VCZzogJyM2NDc0OGInLFxuICBtb21lbnRCZzogJyNmZmZmZmYnLFxuICB0ZXh0OiAnIzFlMjkzYicsXG4gIGJvcmRlcjogJyM5NGEzYjgnXG59XG5cbi8qKlxuICogVHJ1bmNhdGUgdGV4dCBjbGVhbmx5IHdpdGggYW4gZWxsaXBzaXMgd2hlbiBleGNlZWRpbmcgYG1heExlbmAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB0cnVuY2F0ZVRleHQgKHRleHQ6IHN0cmluZywgbWF4TGVuID0gNjApOiBzdHJpbmcge1xuICBpZiAoIXRleHQpIHJldHVybiAnJ1xuICByZXR1cm4gdGV4dC5sZW5ndGggPiBtYXhMZW4gPyBgJHt0ZXh0LnNsaWNlKDAsIG1heExlbiAtIDEpLnRyaW1FbmQoKX3igKZgIDogdGV4dFxufVxuXG4vKipcbiAqIENvbnZlcnQgYSBoZXggY29sb3Igc3RyaW5nICgjcmdiIG9yICNycmdnYmIpIGludG8gUkdCIGNvbXBvbmVudHMuXG4gKiBSZXR1cm5zIG51bGwgaWYgdGhlIHN0cmluZyBpcyBub3QgYSB2YWxpZCBoZXggY29sb3IuXG4gKi9cbmZ1bmN0aW9uIHBhcnNlSGV4Q29sb3IgKGhleDogc3RyaW5nKTogeyByOiBudW1iZXI7IGc6IG51bWJlcjsgYjogbnVtYmVyIH0gfCBudWxsIHtcbiAgY29uc3QgY2xlYW4gPSBoZXgudHJpbSgpLnJlcGxhY2UoL14jLywgJycpXG4gIGlmICgvXlswLTlhLWZBLUZdezN9JC8udGVzdChjbGVhbikpIHtcbiAgICBjb25zdCByID0gcGFyc2VJbnQoY2xlYW4uY2hhckF0KDApICsgY2xlYW4uY2hhckF0KDApLCAxNilcbiAgICBjb25zdCBnID0gcGFyc2VJbnQoY2xlYW4uY2hhckF0KDEpICsgY2xlYW4uY2hhckF0KDEpLCAxNilcbiAgICBjb25zdCBiID0gcGFyc2VJbnQoY2xlYW4uY2hhckF0KDIpICsgY2xlYW4uY2hhckF0KDIpLCAxNilcbiAgICByZXR1cm4geyByLCBnLCBiIH1cbiAgfVxuICBpZiAoL15bMC05YS1mQS1GXXs2fSQvLnRlc3QoY2xlYW4pKSB7XG4gICAgY29uc3QgciA9IHBhcnNlSW50KGNsZWFuLnNsaWNlKDAsIDIpLCAxNilcbiAgICBjb25zdCBnID0gcGFyc2VJbnQoY2xlYW4uc2xpY2UoMiwgNCksIDE2KVxuICAgIGNvbnN0IGIgPSBwYXJzZUludChjbGVhbi5zbGljZSg0LCA2KSwgMTYpXG4gICAgcmV0dXJuIHsgciwgZywgYiB9XG4gIH1cbiAgcmV0dXJuIG51bGxcbn1cblxuLyoqXG4gKiBNaXggYW4gUkdCIGNvbG9yIHdpdGggd2hpdGUgKGFtb3VudCBpbiAwLi4xKSB0byBwcm9kdWNlIGEgc29mdCBwYXN0ZWwgdGludC5cbiAqL1xuZnVuY3Rpb24gdGludFJnYiAocjogbnVtYmVyLCBnOiBudW1iZXIsIGI6IG51bWJlciwgd2hpdGVSYXRpbzogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgbXIgPSBNYXRoLnJvdW5kKHIgKyAoMjU1IC0gcikgKiB3aGl0ZVJhdGlvKVxuICBjb25zdCBtZyA9IE1hdGgucm91bmQoZyArICgyNTUgLSBnKSAqIHdoaXRlUmF0aW8pXG4gIGNvbnN0IG1iID0gTWF0aC5yb3VuZChiICsgKDI1NSAtIGIpICogd2hpdGVSYXRpbylcbiAgcmV0dXJuIGByZ2IoJHttcn0sICR7bWd9LCAke21ifSlgXG59XG5cbi8qKlxuICogRGFya2VuIGFuIFJHQiBjb2xvciAoZmFjdG9yIGluIDAuLjEpIGZvciByZWFkYWJsZSB0ZXh0IG9yIGJhZGdlIGJhY2tncm91bmRzLlxuICovXG5mdW5jdGlvbiBzaGFkZVJnYiAocjogbnVtYmVyLCBnOiBudW1iZXIsIGI6IG51bWJlciwgZmFjdG9yOiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBtciA9IE1hdGgucm91bmQociAqIGZhY3RvcilcbiAgY29uc3QgbWcgPSBNYXRoLnJvdW5kKGcgKiBmYWN0b3IpXG4gIGNvbnN0IG1iID0gTWF0aC5yb3VuZChiICogZmFjdG9yKVxuICByZXR1cm4gYHJnYigke21yfSwgJHttZ30sICR7bWJ9KWBcbn1cblxuLyoqXG4gKiBCdWlsZCBhIGNvbXBsZXRlIEdEQyBoaWVyYXJjaHkgbWFwIGFuZCByb290IGxpc3QgZnJvbSBmbGF0IHN0b3JlIHJlY29yZHMuXG4gKiBDb21wdXRlcyBgZGVwdGhgICgxLWJhc2VkKSwgYHBhcmVudE5hbWVgLCBhbmQgYGZ1bGxOYW1lYCByZWN1cnNpdmVseS5cbiAqIEd1YXJkcyBhZ2FpbnN0IG9ycGhhbiBgcGFyZW50SWRgIHJlZmVyZW5jZXMgYW5kIGFjY2lkZW50YWwgY3ljbGVzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRHZGNUcmVlIChyYXdDYXRlZ29yaWVzOiBSYXdHZGNJbnB1dFtdKToge1xuICBtYXA6IFJlY29yZDxzdHJpbmcsIEdkY05vZGU+XG4gIHJvb3RzOiBHZGNOb2RlW11cbiAgcHJlT3JkZXJJbmRleDogUmVjb3JkPHN0cmluZywgbnVtYmVyPlxuICBtYXhEZXB0aDogbnVtYmVyXG59IHtcbiAgY29uc3QgbWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPiA9IHt9XG4gIHJhd0NhdGVnb3JpZXMuZm9yRWFjaCgocmF3LCBpZHgpID0+IHtcbiAgICBtYXBbcmF3LmlkXSA9IHtcbiAgICAgIGlkOiByYXcuaWQsXG4gICAgICBuYW1lOiByYXcubmFtZSB8fCAnVW5uYW1lZCBjYXRlZ29yeScsXG4gICAgICBjb2xvcjogcmF3LmNvbG9yIHx8ICcnLFxuICAgICAgcGFyZW50SWQ6IHJhdy5wYXJlbnRJZCB8fCBudWxsLFxuICAgICAgcGFyZW50TmFtZTogbnVsbCxcbiAgICAgIGRlcHRoOiAxLFxuICAgICAgZnVsbE5hbWU6IHJhdy5uYW1lIHx8ICdVbm5hbWVkIGNhdGVnb3J5JyxcbiAgICAgIHJhd09yZGVyOiBpZHgsXG4gICAgICBjaGlsZHJlbjogW11cbiAgICB9XG4gIH0pXG5cbiAgY29uc3Qgcm9vdHM6IEdkY05vZGVbXSA9IFtdXG4gIGZvciAoY29uc3Qgbm9kZSBvZiBPYmplY3QudmFsdWVzKG1hcCkpIHtcbiAgICBpZiAobm9kZS5wYXJlbnRJZCAmJiBtYXBbbm9kZS5wYXJlbnRJZF0gJiYgbm9kZS5wYXJlbnRJZCAhPT0gbm9kZS5pZCkge1xuICAgICAgY29uc3QgcGFyZW50ID0gbWFwW25vZGUucGFyZW50SWRdIVxuICAgICAgcGFyZW50LmNoaWxkcmVuLnB1c2gobm9kZSlcbiAgICAgIG5vZGUucGFyZW50TmFtZSA9IHBhcmVudC5uYW1lXG4gICAgfSBlbHNlIHtcbiAgICAgIG5vZGUucGFyZW50SWQgPSBudWxsXG4gICAgICByb290cy5wdXNoKG5vZGUpXG4gICAgfVxuICB9XG5cbiAgbGV0IG1heERlcHRoID0gMFxuICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KClcblxuICBmdW5jdGlvbiBwb3B1bGF0ZURlcHRoIChub2RlOiBHZGNOb2RlLCBkZXB0aDogbnVtYmVyLCBwcmVmaXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICh2aXNpdGVkLmhhcyhub2RlLmlkKSkgcmV0dXJuXG4gICAgdmlzaXRlZC5hZGQobm9kZS5pZClcbiAgICBub2RlLmRlcHRoID0gZGVwdGhcbiAgICBub2RlLmZ1bGxOYW1lID0gcHJlZml4ID8gYCR7cHJlZml4fSAvICR7bm9kZS5uYW1lfWAgOiBub2RlLm5hbWVcbiAgICBpZiAoZGVwdGggPiBtYXhEZXB0aCkgbWF4RGVwdGggPSBkZXB0aFxuICAgIGZvciAoY29uc3QgY2hpbGQgb2Ygbm9kZS5jaGlsZHJlbikge1xuICAgICAgcG9wdWxhdGVEZXB0aChjaGlsZCwgZGVwdGggKyAxLCBub2RlLmZ1bGxOYW1lKVxuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3Qgcm9vdCBvZiByb290cykge1xuICAgIHBvcHVsYXRlRGVwdGgocm9vdCwgMSwgJycpXG4gIH1cblxuICBjb25zdCBwcmVPcmRlckluZGV4OiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge31cbiAgbGV0IGNvdW50ZXIgPSAwXG4gIGZ1bmN0aW9uIHdhbGtQcmVPcmRlciAobm9kZTogR2RjTm9kZSk6IHZvaWQge1xuICAgIHByZU9yZGVySW5kZXhbbm9kZS5pZF0gPSBjb3VudGVyKytcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIG5vZGUuY2hpbGRyZW4pIHtcbiAgICAgIHdhbGtQcmVPcmRlcihjaGlsZClcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCByb290IG9mIHJvb3RzKSB7XG4gICAgd2Fsa1ByZU9yZGVyKHJvb3QpXG4gIH1cblxuICByZXR1cm4geyBtYXAsIHJvb3RzLCBwcmVPcmRlckluZGV4LCBtYXhEZXB0aCB9XG59XG5cbi8qKlxuICogUmV0dXJuIGFsbCBkZXNjZW5kYW50IElEcyBvZiBhIEdEQyBub2RlLCBpbmNsdWRpbmcgYGdkY0lkYCBpdHNlbGYuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRHZGNEZXNjZW5kYW50SWRzIChcbiAgZ2RjSWQ6IHN0cmluZyxcbiAgZ2RjTWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPlxuKTogc3RyaW5nW10ge1xuICBpZiAoZ2RjSWQgPT09ICdVTkNBVEVHT1JJWkVEJykgcmV0dXJuIFsnVU5DQVRFR09SSVpFRCddXG4gIGNvbnN0IG5vZGUgPSBnZGNNYXBbZ2RjSWRdXG4gIGlmICghbm9kZSkgcmV0dXJuIFtnZGNJZF1cbiAgY29uc3Qgb3V0OiBzdHJpbmdbXSA9IFtub2RlLmlkXVxuICBmb3IgKGNvbnN0IGNoaWxkIG9mIG5vZGUuY2hpbGRyZW4pIHtcbiAgICBvdXQucHVzaCguLi5nZXRHZGNEZXNjZW5kYW50SWRzKGNoaWxkLmlkLCBnZGNNYXApKVxuICB9XG4gIHJldHVybiBvdXRcbn1cblxuLyoqXG4gKiBSZXR1cm4gdGhlIGFuY2VzdG9yIGNoYWluIGZyb20gdG9wLWxldmVsIHJvb3QgZG93biB0byBgZ2RjSWRgIChpbmNsdXNpdmUpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0R2RjQW5jZXN0b3JDaGFpbiAoXG4gIGdkY0lkOiBzdHJpbmcsXG4gIGdkY01hcDogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbik6IEdkY05vZGVbXSB7XG4gIGNvbnN0IGNoYWluOiBHZGNOb2RlW10gPSBbXVxuICBjb25zdCBzZWVuID0gbmV3IFNldDxzdHJpbmc+KClcbiAgbGV0IGN1cjogR2RjTm9kZSB8IHVuZGVmaW5lZCA9IGdkY01hcFtnZGNJZF1cbiAgd2hpbGUgKGN1ciAmJiAhc2Vlbi5oYXMoY3VyLmlkKSkge1xuICAgIHNlZW4uYWRkKGN1ci5pZClcbiAgICBjaGFpbi51bnNoaWZ0KGN1cilcbiAgICBjdXIgPSBjdXIucGFyZW50SWQgPyBnZGNNYXBbY3VyLnBhcmVudElkXSA6IHVuZGVmaW5lZFxuICB9XG4gIHJldHVybiBjaGFpblxufVxuXG4vKipcbiAqIERlcml2ZSBhIHJlYWRhYmxlIHZpc3VhbCBwYWxldHRlIHN0cmljdGx5IGZyb20gdGhlIEdEQyBtb2RlbCdzIGBjb2xvcmAgZmllbGQuXG4gKlxuICogLSBJZiB0aGUgR0RDIGRlZmluZXMgYSBgY29sb3JgIGluIM68UE1ULCBkZXJpdmUgaGFybW9uaW91cyBiYWNrZ3JvdW5kLCBiYWRnZSxcbiAqICAgdGV4dCwgYW5kIGJvcmRlciBzdHlsZXMgZnJvbSB0aGF0IGV4YWN0IGNvbG9yLlxuICogLSBJZiB0aGUgR0RDIGhhcyBubyBgY29sb3JgIGluIHRoZSBtb2RlbCwgbmV2ZXIgaW52ZW50IGEgc3ludGhldGljIGNvbG9yOlxuICogICByZXR1cm4gdGhlIG5ldXRyYWwgYFVOQ0FURUdPUklaRURfTUVUQWAgcGFsZXR0ZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEdkY1Zpc3VhbE1ldGEgKFxuICBnZGNJZDogc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCxcbiAgZ2RjTWFwOiBSZWNvcmQ8c3RyaW5nLCBHZGNOb2RlPlxuKTogR2RjVmlzdWFsTWV0YSB7XG4gIGlmICghZ2RjSWQgfHwgZ2RjSWQgPT09ICdVTkNBVEVHT1JJWkVEJykge1xuICAgIHJldHVybiBVTkNBVEVHT1JJWkVEX01FVEFcbiAgfVxuICBjb25zdCBub2RlID0gZ2RjTWFwW2dkY0lkXVxuICBpZiAoIW5vZGUpIHtcbiAgICByZXR1cm4gVU5DQVRFR09SSVpFRF9NRVRBXG4gIH1cblxuICBjb25zdCBleHBsaWNpdENvbG9yID0gbm9kZS5jb2xvci50cmltKClcbiAgaWYgKCFleHBsaWNpdENvbG9yKSB7XG4gICAgcmV0dXJuIFVOQ0FURUdPUklaRURfTUVUQVxuICB9XG5cbiAgY29uc3QgcmdiID0gcGFyc2VIZXhDb2xvcihleHBsaWNpdENvbG9yKVxuICBpZiAocmdiKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGJnOiB0aW50UmdiKHJnYi5yLCByZ2IuZywgcmdiLmIsIDAuODIpLFxuICAgICAgYmFkZ2VCZzogc2hhZGVSZ2IocmdiLnIsIHJnYi5nLCByZ2IuYiwgMC43OCksXG4gICAgICBtb21lbnRCZzogdGludFJnYihyZ2IuciwgcmdiLmcsIHJnYi5iLCAwLjY4KSxcbiAgICAgIHRleHQ6IHNoYWRlUmdiKHJnYi5yLCByZ2IuZywgcmdiLmIsIDAuNDIpLFxuICAgICAgYm9yZGVyOiBleHBsaWNpdENvbG9yXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBiZzogZXhwbGljaXRDb2xvcixcbiAgICBiYWRnZUJnOiBleHBsaWNpdENvbG9yLFxuICAgIG1vbWVudEJnOiBleHBsaWNpdENvbG9yLFxuICAgIHRleHQ6ICcjMWUyOTNiJyxcbiAgICBib3JkZXI6IGV4cGxpY2l0Q29sb3JcbiAgfVxufVxuXG4vKipcbiAqIEJ1aWxkIGdyb3VwZWQgcGl2b3Qgb3B0aW9ucyBvcmRlcmVkIGJ5IGRlcHRoIGxldmVsICgxLCAyLCAzLi4uKSBmb3IgdGhlXG4gKiBTZXF1ZW5jZSBBbGlnbm1lbnQgcGl2b3Qgc2VsZWN0b3IuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFBpdm90T3B0aW9uR3JvdXBzIChcbiAgZ2RjUm9vdHM6IEdkY05vZGVbXVxuKTogR2RjUGl2b3RPcHRpb25Hcm91cFtdIHtcbiAgY29uc3QgYnlEZXB0aDogUmVjb3JkPG51bWJlciwgR2RjUGl2b3RPcHRpb25Hcm91cFsnb3B0aW9ucyddPiA9IHt9XG5cbiAgZnVuY3Rpb24gd2FsayAobm9kZTogR2RjTm9kZSk6IHZvaWQge1xuICAgIGlmICghYnlEZXB0aFtub2RlLmRlcHRoXSkge1xuICAgICAgYnlEZXB0aFtub2RlLmRlcHRoXSA9IFtdXG4gICAgfVxuICAgIGNvbnN0IGxhYmVsID0gbm9kZS5wYXJlbnROYW1lXG4gICAgICA/IChub2RlLmRlcHRoID49IDMgPyBg4oazICR7bm9kZS5uYW1lfSAoJHtub2RlLnBhcmVudE5hbWV9KWAgOiBgJHtub2RlLnBhcmVudE5hbWV9IOKAuiAke25vZGUubmFtZX1gKVxuICAgICAgOiBub2RlLm5hbWVcbiAgICBieURlcHRoW25vZGUuZGVwdGhdIS5wdXNoKHtcbiAgICAgIGlkOiBub2RlLmlkLFxuICAgICAgbGFiZWwsXG4gICAgICBmdWxsTmFtZTogbm9kZS5mdWxsTmFtZVxuICAgIH0pXG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiBub2RlLmNoaWxkcmVuKSB7XG4gICAgICB3YWxrKGNoaWxkKVxuICAgIH1cbiAgfVxuXG4gIGZvciAoY29uc3Qgcm9vdCBvZiBnZGNSb290cykge1xuICAgIHdhbGsocm9vdClcbiAgfVxuXG4gIHJldHVybiBPYmplY3Qua2V5cyhieURlcHRoKVxuICAgIC5tYXAoTnVtYmVyKVxuICAgIC5zb3J0KChhLCBiKSA9PiBhIC0gYilcbiAgICAubWFwKChkZXB0aCkgPT4gKHtcbiAgICAgIGRlcHRoLFxuICAgICAgb3B0aW9uczogYnlEZXB0aFtkZXB0aF0gPz8gW11cbiAgICB9KSlcbn1cbiIsIi8qKlxuICogUmVhY3RpdmUgY29tcG9zYWJsZSB3aXJpbmcgzrxQTVQncyBQaW5pYSBPUk0gYHVzZVByb2plY3RTdG9yZWAgdG8gdGhlIHB1cmVcbiAqIGRpYWNocm9uaWMgYW5hbHlzaXMgdXRpbGl0aWVzLlxuICpcbiAqIEV4dHJhY3RzIGludGVydmlld3MsIG9yZGVyZWQgbW9tZW50IGhpZXJhcmNoaWVzLCBkZXNjcmlwdGVtcyAodmVyYmF0aW1zKSxcbiAqIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yaWVzIChHREMpLCBhbmQgdGhlIG1lcmdlZCBHZW5lcmljIFN5bmNocm9uaWNcbiAqIENhdGVnb3J5IHRyZWUgZGlyZWN0bHkgZnJvbSBsaXZlIHN0b3JlIHN0YXRlICh6ZXJvIGhhcmRjb2RlZCBkYXRhKS5cbiAqL1xuXG5pbXBvcnQgeyBjb21wdXRlZCwgcmVmLCB3YXRjaCwgdHlwZSBSZWYgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUsIHR5cGUgR2VuZXJpY0NhdGVnb3J5IH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbmltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG5pbXBvcnQgdHlwZSBNb21lbnQgZnJvbSAnc3RvcmVzL21vZGVscy9tb21lbnQnXG5pbXBvcnQgdHlwZSBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5J1xuaW1wb3J0IHR5cGUgRGVzY3JpcHRlbSBmcm9tICdzdG9yZXMvbW9kZWxzL2Rlc2NyaXB0ZW0nXG5pbXBvcnQgeyBidWlsZEdkY1RyZWUsIGdldEdkY1Zpc3VhbE1ldGEsIHR5cGUgUmF3R2RjSW5wdXQgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy9nZGNUcmVlJ1xuaW1wb3J0IHR5cGUge1xuICBHZGNOb2RlLFxuICBHZGNWaXN1YWxNZXRhLFxuICBHZW5lcmljU3luY2hyb25pY1RyZWVOb2RlLFxuICBNaW5pU3luY0JyYW5jaCxcbiAgUGFyc2VkRGVzY3JpcHRlbSxcbiAgUGFyc2VkSW50ZXJ2aWV3LFxuICBQYXJzZWRJbnRlcnZpZXdTdW1tYXJ5LFxuICBQYXJzZWRNYWNyb01vbWVudCxcbiAgUGFyc2VkTW9tZW50LFxuICBQYXJzZWRTeW5jaHJvbmljQ2F0ZWdvcnlcbn0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5cbi8qKlxuICogRXh0cmFjdCB2ZXJiYXRpbSBkZXNjcmlwdGVtcyBmcm9tIGEganVzdGlmaWNhdGlvbidzIGRlc2NyaXB0ZW0gbGlzdCB1c2luZ1xuICogdGhlIHBhcmVudCBpbnRlcnZpZXcncyB0cmFuc2NyaXB0IHRleHQuXG4gKi9cbmZ1bmN0aW9uIGV4dHJhY3REZXNjcmlwdGVtcyAoXG4gIGRlc2NyaXB0ZW1zOiBEZXNjcmlwdGVtW10gfCB1bmRlZmluZWQsXG4gIGludGVydmlld1RleHQ6IHN0cmluZ1xuKTogUGFyc2VkRGVzY3JpcHRlbVtdIHtcbiAgaWYgKCFkZXNjcmlwdGVtcyB8fCAhZGVzY3JpcHRlbXMubGVuZ3RoKSByZXR1cm4gW11cbiAgcmV0dXJuIGRlc2NyaXB0ZW1zLm1hcCgoZCkgPT4ge1xuICAgIGNvbnN0IHNsaWNlZCA9IGludGVydmlld1RleHRcbiAgICAgID8gaW50ZXJ2aWV3VGV4dC5zbGljZShkLnN0YXJ0SW5kZXgsIGQuZW5kSW5kZXgpLnRyaW0oKVxuICAgICAgOiAnJ1xuICAgIGNvbnN0IHJlc29sdmVkVGV4dCA9IHNsaWNlZCB8fCAoZC50ZXh0ICYmICEvXlxcW1xcZCstXFxkK1xcXSQvLnRlc3QoZC50ZXh0KSA/IGQudGV4dC50cmltKCkgOiAnJylcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6IGQuaWQsXG4gICAgICBzdGFydEluZGV4OiBkLnN0YXJ0SW5kZXgsXG4gICAgICBlbmRJbmRleDogZC5lbmRJbmRleCxcbiAgICAgIHRleHQ6IHJlc29sdmVkVGV4dCB8fCBpbnRlcnZpZXdUZXh0LnNsaWNlKGQuc3RhcnRJbmRleCwgZC5lbmRJbmRleCkudHJpbSgpIHx8IGQudGV4dFxuICAgIH1cbiAgfSlcbn1cblxuLyoqXG4gKiBDb252ZXJ0IGBzdG9yZS5nZXRHZW5lcmljU3luY2hyb25pY0dyYXBocyhwcm9qZWN0SWQpLmNhdGVnb3JpZXNgIGludG8gYVxuICogY3ljbGUtc2FmZSBgR2VuZXJpY1N5bmNocm9uaWNUcmVlTm9kZVtdYCBoaWVyYXJjaHkgZm9yIHRoZSBtYXRyaXggdmlldy5cbiAqL1xuZnVuY3Rpb24gYnVpbGRHZW5lcmljU3luY2hyb25pY1RyZWUgKFxuICByb290Q2F0ZWdvcmllczogR2VuZXJpY0NhdGVnb3J5W11cbik6IEdlbmVyaWNTeW5jaHJvbmljVHJlZU5vZGVbXSB7XG4gIGZ1bmN0aW9uIGNvbnZlcnQgKFxuICAgIGdjOiBHZW5lcmljQ2F0ZWdvcnksXG4gICAgYW5jZXN0b3JzOiBTZXQ8c3RyaW5nPlxuICApOiBHZW5lcmljU3luY2hyb25pY1RyZWVOb2RlIHtcbiAgICBjb25zdCBuZXh0QW5jZXN0b3JzID0gbmV3IFNldChhbmNlc3RvcnMpXG4gICAgbmV4dEFuY2VzdG9ycy5hZGQoZ2MubmFtZSlcbiAgICBjb25zdCBjaGlsZHJlbjogR2VuZXJpY1N5bmNocm9uaWNUcmVlTm9kZVtdID0gW11cbiAgICBmb3IgKGNvbnN0IGNoIG9mIGdjLmNoaWxkcmVuIHx8IFtdKSB7XG4gICAgICBpZiAoIW5leHRBbmNlc3RvcnMuaGFzKGNoLm5hbWUpKSB7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY29udmVydChjaCwgbmV4dEFuY2VzdG9ycykpXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBuYW1lOiBnYy5uYW1lLFxuICAgICAgYWJzdHJhY3Rpb25UeXBlOiBnYy5hYnN0cmFjdGlvblR5cGUgfHwgJycsXG4gICAgICBjb2xvcjogZ2MuY29sb3IgfHwgJycsXG4gICAgICBjaGlsZHJlblxuICAgIH1cbiAgfVxuXG4gIHJldHVybiByb290Q2F0ZWdvcmllcy5tYXAoKHJvb3QpID0+IGNvbnZlcnQocm9vdCwgbmV3IFNldDxzdHJpbmc+KCkpKVxufVxuXG4vKipcbiAqIEJ1aWxkIGEgY29tcGFjdCBzaG9ydCB0YWcgKGUuZy4gYEkxYCwgYEkyYCkgZm9yIGFuIGludGVydmlldyB1c2VkIGluc2lkZVxuICogdGlnaHQgZ3JhcGggbm9kZXMgYW5kIG1hdHJpeCBiYWRnZXMuXG4gKi9cbmZ1bmN0aW9uIG1ha2VJbnRlcnZpZXdTaG9ydExhYmVsIChuYW1lOiBzdHJpbmcsIGluZGV4OiBudW1iZXIpOiBzdHJpbmcge1xuICBjb25zdCBudW1NYXRjaCA9IG5hbWUubWF0Y2goLyhcXGQrKVxccyokLylcbiAgaWYgKG51bU1hdGNoICYmIG51bU1hdGNoWzFdKSB7XG4gICAgcmV0dXJuIGBJJHtudW1NYXRjaFsxXX1gXG4gIH1cbiAgcmV0dXJuIGBJJHtpbmRleCArIDF9YFxufVxuXG4vKipcbiAqIENvbGxlY3QgYWxsIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yaWVzIGJlbG9uZ2luZyB0byBgcHJvamVjdElkYCBieVxuICogdHJhdmVyc2luZyBgcHJvamVjdC5tb2RlbGZvbGRlcmAgKG1hdGNoaW5nIM68UE1UJ3MgYE1vZGVsRm9sZGVyUmVwcmVzZW50YXRpb25gXG4gKiBoaWVyYXJjaHksIHdoaWNoIGluY2x1ZGVzIGNhdGVnb3JpZXMgYWRkZWQgdmlhIGBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5YFxuICogdGhhdCBkbyBub3QgcG9wdWxhdGUgYHByb2plY3RJZGApIGFuZCBtZXJnaW5nIHdpdGggYW55IGRpcmVjdCBgcHJvamVjdElkYCByZWNvcmRzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29sbGVjdFByb2plY3RHZGNSZWNvcmRzIChcbiAgc3RvcmU6IFJldHVyblR5cGU8dHlwZW9mIHVzZVByb2plY3RTdG9yZT4sXG4gIHByb2plY3RJZDogc3RyaW5nXG4pOiBSYXdHZGNJbnB1dFtdIHtcbiAgaWYgKCFwcm9qZWN0SWQpIHJldHVybiBbXVxuICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gIGNvbnN0IGJ5SWQgPSBuZXcgTWFwPHN0cmluZywgUmF3R2RjSW5wdXQ+KClcblxuICAvLyBMb2FkIGFsbCBmb2xkZXJzIGFuZCBHRENzIHZpYSBxdWVyeSgpLmdldCgpIHNvIFBpbmlhIE9STSBhbHdheXMgcmVmbGVjdHNcbiAgLy8gcmVzdG9yZWQgcGluaWFIaXN0b3J5IHNuYXBzaG90cyAoVW5kby9SZWRvKSBpbW1lZGlhdGVseS5cbiAgY29uc3QgYWxsRm9sZGVycyA9IHJlcG8uTW9kZWxGb2xkZXIuZ2V0KClcbiAgY29uc3QgYWxsR2RjcyA9IHJlcG8uR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeS5nZXQoKVxuXG4gIGNvbnN0IHN1YkZvbGRlcnNCeVBhcmVudCA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmdbXT4oKVxuICBmb3IgKGNvbnN0IGYgb2YgYWxsRm9sZGVycykge1xuICAgIGlmIChmLnBhcmVudElkKSB7XG4gICAgICBjb25zdCBsaXN0ID0gc3ViRm9sZGVyc0J5UGFyZW50LmdldChmLnBhcmVudElkKVxuICAgICAgaWYgKGxpc3QpIGxpc3QucHVzaChmLmlkKVxuICAgICAgZWxzZSBzdWJGb2xkZXJzQnlQYXJlbnQuc2V0KGYucGFyZW50SWQsIFtmLmlkXSlcbiAgICB9XG4gIH1cblxuICBjb25zdCBnZGNzQnlGb2xkZXIgPSBuZXcgTWFwPHN0cmluZywgdHlwZW9mIGFsbEdkY3M+KClcbiAgY29uc3QgZ2Rjc0J5UGFyZW50ID0gbmV3IE1hcDxzdHJpbmcsIHR5cGVvZiBhbGxHZGNzPigpXG4gIGZvciAoY29uc3QgZyBvZiBhbGxHZGNzKSB7XG4gICAgaWYgKGcubW9kZWxmb2xkZXJJZCkge1xuICAgICAgY29uc3QgbGlzdCA9IGdkY3NCeUZvbGRlci5nZXQoZy5tb2RlbGZvbGRlcklkKVxuICAgICAgaWYgKGxpc3QpIGxpc3QucHVzaChnKVxuICAgICAgZWxzZSBnZGNzQnlGb2xkZXIuc2V0KGcubW9kZWxmb2xkZXJJZCwgW2ddKVxuICAgIH1cbiAgICBpZiAoZy5wYXJlbnRJZCkge1xuICAgICAgY29uc3QgbGlzdCA9IGdkY3NCeVBhcmVudC5nZXQoZy5wYXJlbnRJZClcbiAgICAgIGlmIChsaXN0KSBsaXN0LnB1c2goZylcbiAgICAgIGVsc2UgZ2Rjc0J5UGFyZW50LnNldChnLnBhcmVudElkLCBbZ10pXG4gICAgfVxuICB9XG5cbiAgY29uc3QgdmlzaXRlZEZvbGRlcnMgPSBuZXcgU2V0PHN0cmluZz4oKVxuICBjb25zdCB2aXNpdGVkR2RjcyA9IG5ldyBTZXQ8c3RyaW5nPigpXG5cbiAgZnVuY3Rpb24gdmlzaXRHZGMgKGc6ICh0eXBlb2YgYWxsR2RjcylbbnVtYmVyXSk6IHZvaWQge1xuICAgIGlmICghZy5pZCB8fCB2aXNpdGVkR2Rjcy5oYXMoZy5pZCkpIHJldHVyblxuICAgIHZpc2l0ZWRHZGNzLmFkZChnLmlkKVxuICAgIGNvbnN0IGxpdmUgPSBzdG9yZS5nZXRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KGcuaWQpXG4gICAgYnlJZC5zZXQoZy5pZCwge1xuICAgICAgaWQ6IGcuaWQsXG4gICAgICBuYW1lOiBsaXZlPy5uYW1lID8/IGcubmFtZSxcbiAgICAgIGNvbG9yOiBsaXZlPy5jb2xvciA/PyBnLmNvbG9yLFxuICAgICAgcGFyZW50SWQ6IChsaXZlPy5wYXJlbnRJZCA/PyBnLnBhcmVudElkKSB8fCBudWxsXG4gICAgfSlcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIGdkY3NCeVBhcmVudC5nZXQoZy5pZCkgPz8gW10pIHtcbiAgICAgIHZpc2l0R2RjKGNoaWxkKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHZpc2l0Rm9sZGVyIChmb2xkZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKCFmb2xkZXJJZCB8fCB2aXNpdGVkRm9sZGVycy5oYXMoZm9sZGVySWQpKSByZXR1cm5cbiAgICB2aXNpdGVkRm9sZGVycy5hZGQoZm9sZGVySWQpXG4gICAgZm9yIChjb25zdCBnZGMgb2YgZ2Rjc0J5Rm9sZGVyLmdldChmb2xkZXJJZCkgPz8gW10pIHtcbiAgICAgIHZpc2l0R2RjKGdkYylcbiAgICB9XG4gICAgZm9yIChjb25zdCBzdWJJZCBvZiBzdWJGb2xkZXJzQnlQYXJlbnQuZ2V0KGZvbGRlcklkKSA/PyBbXSkge1xuICAgICAgdmlzaXRGb2xkZXIoc3ViSWQpXG4gICAgfVxuICB9XG5cbiAgY29uc3QgcHJvamVjdCA9IHN0b3JlLmdldFByb2plY3QocHJvamVjdElkKVxuICBpZiAocHJvamVjdD8ubW9kZWxmb2xkZXI/LmlkKSB7XG4gICAgdmlzaXRGb2xkZXIocHJvamVjdC5tb2RlbGZvbGRlci5pZClcbiAgfVxuXG4gIC8vIEFsc28gaW5jbHVkZSBhbnkgcmVjb3JkcyBsaW5rZWQgZGlyZWN0bHkgYnkgcHJvamVjdElkIChkZWR1cGxpY2F0ZWQpXG4gIGZvciAoY29uc3QgZyBvZiBhbGxHZGNzKSB7XG4gICAgaWYgKGcucHJvamVjdElkID09PSBwcm9qZWN0SWQgJiYgIWJ5SWQuaGFzKGcuaWQpKSB7XG4gICAgICBjb25zdCBsaXZlID0gc3RvcmUuZ2V0R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShnLmlkKVxuICAgICAgYnlJZC5zZXQoZy5pZCwge1xuICAgICAgICBpZDogZy5pZCxcbiAgICAgICAgbmFtZTogbGl2ZT8ubmFtZSA/PyBnLm5hbWUsXG4gICAgICAgIGNvbG9yOiBsaXZlPy5jb2xvciA/PyBnLmNvbG9yLFxuICAgICAgICBwYXJlbnRJZDogKGxpdmU/LnBhcmVudElkID8/IGcucGFyZW50SWQpIHx8IG51bGxcbiAgICAgIH0pXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIEFycmF5LmZyb20oYnlJZC52YWx1ZXMoKSlcbn1cblxuLyoqXG4gKiBSZWFjdGl2ZSBkYXRhIHByb3ZpZGVyIHNoYXJlZCBieSBhbGwgdGhyZWUgZ2VuZXJpYyBkaWFjaHJvbmljIHZpZXdzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlRGlhY2hyb25pY1Byb2plY3REYXRhIChwcm9qZWN0SWQ6IFJlZjxzdHJpbmc+KSB7XG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbiAgY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuICBjb25zdCBoaXN0b3J5UmV2aXNpb24gPSByZWYoMClcblxuICB3YXRjaChcbiAgICAoKSA9PiBbaGlzdG9yeS51bmRvU3RhY2subGVuZ3RoLCBoaXN0b3J5LnJlZG9TdGFjay5sZW5ndGhdLFxuICAgICgpID0+IHtcbiAgICAgIGhpc3RvcnlSZXZpc2lvbi52YWx1ZSArPSAxXG4gICAgfSxcbiAgICB7IGZsdXNoOiAncG9zdCcgfVxuICApXG5cbiAgY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBpZiAoIXByb2plY3RJZC52YWx1ZSkgcmV0dXJuIG51bGxcbiAgICBzdG9yZS5hY3RpdmF0ZVByb2plY3QocHJvamVjdElkLnZhbHVlKVxuICAgIHJldHVybiBzdG9yZS5nZXRQcm9qZWN0KHByb2plY3RJZC52YWx1ZSlcbiAgfSlcblxuICBjb25zdCByb290Rm9sZGVyTmFtZSA9IGNvbXB1dGVkKCgpID0+IHByb2plY3QudmFsdWU/Lm1vZGVsZm9sZGVyPy5uYW1lIHx8ICdNb2RlbCcpXG5cbiAgLy8gMS4gR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3JpZXMgaGllcmFyY2h5IChyZWFkLW9ubHkgdmlhIG1vZGVsZm9sZGVyICsgc3RvcmUuZ2V0UmVwbygpKVxuICBjb25zdCBnZGNIaWVyYXJjaHkgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgdm9pZCBoaXN0b3J5UmV2aXNpb24udmFsdWVcbiAgICBpZiAoIXByb2plY3RJZC52YWx1ZSkge1xuICAgICAgcmV0dXJuIGJ1aWxkR2RjVHJlZShbXSlcbiAgICB9XG4gICAgcmV0dXJuIGJ1aWxkR2RjVHJlZShjb2xsZWN0UHJvamVjdEdkY1JlY29yZHMoc3RvcmUsIHByb2plY3RJZC52YWx1ZSkpXG4gIH0pXG5cbiAgY29uc3QgZ2RjTWFwID0gY29tcHV0ZWQoKCkgPT4gZ2RjSGllcmFyY2h5LnZhbHVlLm1hcClcbiAgY29uc3QgZ2RjUm9vdHMgPSBjb21wdXRlZCgoKSA9PiBnZGNIaWVyYXJjaHkudmFsdWUucm9vdHMpXG4gIGNvbnN0IGdkY1ByZU9yZGVySW5kZXggPSBjb21wdXRlZCgoKSA9PiBnZGNIaWVyYXJjaHkudmFsdWUucHJlT3JkZXJJbmRleClcbiAgY29uc3QgZ2RjTWF4RGVwdGggPSBjb21wdXRlZCgoKSA9PiBNYXRoLm1heCgxLCBnZGNIaWVyYXJjaHkudmFsdWUubWF4RGVwdGgpKVxuXG4gIGZ1bmN0aW9uIGdldEdkY01ldGEgKGdkY0lkOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogR2RjVmlzdWFsTWV0YSB7XG4gICAgcmV0dXJuIGdldEdkY1Zpc3VhbE1ldGEoZ2RjSWQsIGdkY01hcC52YWx1ZSlcbiAgfVxuXG4gIC8vIDIuIE1lcmdlZCBHZW5lcmljIFN5bmNocm9uaWMgQ2F0ZWdvcnkgdHJlZSAoZnJvbSBzdG9yZS5nZXRHZW5lcmljU3luY2hyb25pY0dyYXBocylcbiAgY29uc3QgZ2VuZXJpY1N5bmNocm9uaWNUcmVlID0gY29tcHV0ZWQ8R2VuZXJpY1N5bmNocm9uaWNUcmVlTm9kZVtdPigoKSA9PiB7XG4gICAgaWYgKCFwcm9qZWN0SWQudmFsdWUpIHJldHVybiBbXVxuICAgIGNvbnN0IGdyYXBoSW5mbyA9IHN0b3JlLmdldEdlbmVyaWNTeW5jaHJvbmljR3JhcGhzKHByb2plY3RJZC52YWx1ZSlcbiAgICByZXR1cm4gYnVpbGRHZW5lcmljU3luY2hyb25pY1RyZWUoZ3JhcGhJbmZvLmNhdGVnb3JpZXMgfHwgW10pXG4gIH0pXG5cbiAgLy8gMy4gUGFyc2VkIGludGVydmlld3Mgd2l0aCBvcmRlcmVkIG1vbWVudCBzZXF1ZW5jZXMsIGRlc2NyaXB0ZW1zLCBHRENzLCBhbmQgc3luY2hyb25pYyB0cmVlc1xuICBjb25zdCBwYXJzZWRJbnRlcnZpZXdzID0gY29tcHV0ZWQ8UGFyc2VkSW50ZXJ2aWV3W10+KCgpID0+IHtcbiAgICB2b2lkIGhpc3RvcnlSZXZpc2lvbi52YWx1ZVxuICAgIGlmICghcHJvamVjdElkLnZhbHVlKSByZXR1cm4gW11cbiAgICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gICAgY29uc3QgaW50ZXJ2aWV3cyA9IHN0b3JlLmdldEludGVydmlld3NCeVByb2plY3QocHJvamVjdElkLnZhbHVlKVxuICAgIGNvbnN0IGFsbE1vbWVudHMgPSByZXBvLk1vbWVudFxuICAgICAgLndoZXJlKCdwcm9qZWN0SWQnLCBwcm9qZWN0SWQudmFsdWUpXG4gICAgICAud2l0aCgnZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzJylcbiAgICAgIC53aXRoKCdqdXN0aWZpY2F0aW9uJywgKHFqKSA9PlxuICAgICAgICBxai53aXRoKCdkZXNjcmlwdGVtcycsIChxZCkgPT4gcWQub3JkZXJCeSgnc3RhcnRJbmRleCcpKVxuICAgICAgKVxuICAgICAgLndpdGgoJ3NwZWNpZmljc3luY2hyb25pY21vZGVsJylcbiAgICAgIC5vcmRlckJ5KCdjaGlsZEluZGV4JylcbiAgICAgIC5nZXQoKVxuICAgIGNvbnN0IGFsbFNzY3MgPSByZXBvLlNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5XG4gICAgICAud2hlcmUoJ3Byb2plY3RJZCcsIHByb2plY3RJZC52YWx1ZSlcbiAgICAgIC53aXRoKCdwYXJlbnQnKVxuICAgICAgLndpdGgoJ2p1c3RpZmljYXRpb24nLCAocWopID0+XG4gICAgICAgIHFqLndpdGgoJ2Rlc2NyaXB0ZW1zJywgKHFkKSA9PiBxZC5vcmRlckJ5KCdzdGFydEluZGV4JykpXG4gICAgICApXG4gICAgICAuZ2V0KClcblxuICAgIC8vIEluZGV4IG1vbWVudHMgYnkgcGFyZW50SWQgYW5kIGJ5IGFuYWx5c2lzSWQgZm9yIE8oMSkgdHJlZSBhc3NlbWJseVxuICAgIGNvbnN0IG1vbWVudHNCeVBhcmVudDogUmVjb3JkPHN0cmluZywgTW9tZW50W10+ID0ge31cbiAgICBjb25zdCByb290TW9tZW50QnlBbmFseXNpczogUmVjb3JkPHN0cmluZywgTW9tZW50PiA9IHt9XG4gICAgZm9yIChjb25zdCBtIG9mIGFsbE1vbWVudHMpIHtcbiAgICAgIGlmIChtLnBhcmVudElkKSB7XG4gICAgICAgIGlmICghbW9tZW50c0J5UGFyZW50W20ucGFyZW50SWRdKSBtb21lbnRzQnlQYXJlbnRbbS5wYXJlbnRJZF0gPSBbXVxuICAgICAgICBtb21lbnRzQnlQYXJlbnRbbS5wYXJlbnRJZF0hLnB1c2gobSlcbiAgICAgIH0gZWxzZSBpZiAobS5hbmFseXNpc0lkKSB7XG4gICAgICAgIHJvb3RNb21lbnRCeUFuYWx5c2lzW20uYW5hbHlzaXNJZF0gPSBtXG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgbGlzdCBvZiBPYmplY3QudmFsdWVzKG1vbWVudHNCeVBhcmVudCkpIHtcbiAgICAgIGxpc3Quc29ydCgoYSwgYikgPT4gKGEuY2hpbGRJbmRleCA/PyAwKSAtIChiLmNoaWxkSW5kZXggPz8gMCkpXG4gICAgfVxuXG4gICAgLy8gSW5kZXggU1NDcyBieSBwYXJlbnRJZCBhbmQgYnkgc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZCBmb3IgTygxKSB0cmVlIGFzc2VtYmx5XG4gICAgY29uc3Qgc3NjQnlQYXJlbnQ6IFJlY29yZDxzdHJpbmcsIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5W10+ID0ge31cbiAgICBjb25zdCByb290U3NjQnlNb2RlbDogUmVjb3JkPHN0cmluZywgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlbXT4gPSB7fVxuICAgIGZvciAoY29uc3Qgc3NjIG9mIGFsbFNzY3MpIHtcbiAgICAgIGlmIChzc2MucGFyZW50SWQpIHtcbiAgICAgICAgaWYgKCFzc2NCeVBhcmVudFtzc2MucGFyZW50SWRdKSBzc2NCeVBhcmVudFtzc2MucGFyZW50SWRdID0gW11cbiAgICAgICAgc3NjQnlQYXJlbnRbc3NjLnBhcmVudElkXSEucHVzaChzc2MpXG4gICAgICB9XG4gICAgICBpZiAoc3NjLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQpIHtcbiAgICAgICAgaWYgKCFyb290U3NjQnlNb2RlbFtzc2Muc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZF0pIHtcbiAgICAgICAgICByb290U3NjQnlNb2RlbFtzc2Muc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZF0gPSBbXVxuICAgICAgICB9XG4gICAgICAgIHJvb3RTc2NCeU1vZGVsW3NzYy5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkXSEucHVzaChzc2MpXG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgbGlzdCBvZiBPYmplY3QudmFsdWVzKHNzY0J5UGFyZW50KSkge1xuICAgICAgbGlzdC5zb3J0KChhLCBiKSA9PiAoYS5jaGlsZEluZGV4ID8/IDApIC0gKGIuY2hpbGRJbmRleCA/PyAwKSlcbiAgICB9XG4gICAgZm9yIChjb25zdCBsaXN0IG9mIE9iamVjdC52YWx1ZXMocm9vdFNzY0J5TW9kZWwpKSB7XG4gICAgICBsaXN0LnNvcnQoKGEsIGIpID0+IChhLmNoaWxkSW5kZXggPz8gMCkgLSAoYi5jaGlsZEluZGV4ID8/IDApKVxuICAgIH1cblxuICAgIHJldHVybiBpbnRlcnZpZXdzLm1hcCgoaW50ZXJ2aWV3LCBpbnRJZHgpID0+IHtcbiAgICAgIGNvbnN0IGludGVydmlld1RleHQgPSBpbnRlcnZpZXcudGV4dCB8fCAnJ1xuICAgICAgY29uc3Qgc2hvcnRMYWJlbCA9IG1ha2VJbnRlcnZpZXdTaG9ydExhYmVsKGludGVydmlldy5uYW1lIHx8IGludGVydmlldy5sYWJlbCwgaW50SWR4KVxuICAgICAgY29uc3Qgc3VtbWFyeTogUGFyc2VkSW50ZXJ2aWV3U3VtbWFyeSA9IHtcbiAgICAgICAgaWQ6IGludGVydmlldy5pZCxcbiAgICAgICAgbmFtZTogaW50ZXJ2aWV3Lm5hbWUgfHwgaW50ZXJ2aWV3LmxhYmVsLFxuICAgICAgICBsYWJlbDogaW50ZXJ2aWV3LmxhYmVsLFxuICAgICAgICBzaG9ydExhYmVsLFxuICAgICAgICBwYXJ0aWNpcGFudE5hbWU6IGludGVydmlldy5wYXJ0aWNpcGFudE5hbWUgfHwgJycsXG4gICAgICAgIGRhdGU6IGludGVydmlldy5kYXRlIHx8ICcnLFxuICAgICAgICBjb2xvcjogaW50ZXJ2aWV3LmNvbG9yIHx8ICcnLFxuICAgICAgICBpc0FjdGl2ZTogaW50ZXJ2aWV3LmlzQWN0aXZlXG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIGV4dHJhY3RTeW5jaHJvbmljRmxhdCAoXG4gICAgICAgIHJvb3RzOiBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVtdLFxuICAgICAgICBwYXRoOiBzdHJpbmdbXSA9IFtdLFxuICAgICAgICB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KClcbiAgICAgICk6IFBhcnNlZFN5bmNocm9uaWNDYXRlZ29yeVtdIHtcbiAgICAgICAgY29uc3Qgb3V0OiBQYXJzZWRTeW5jaHJvbmljQ2F0ZWdvcnlbXSA9IFtdXG4gICAgICAgIGZvciAoY29uc3Qgc3NjIG9mIHJvb3RzKSB7XG4gICAgICAgICAgaWYgKHZpc2l0ZWQuaGFzKHNzYy5pZCkpIGNvbnRpbnVlXG4gICAgICAgICAgdmlzaXRlZC5hZGQoc3NjLmlkKVxuICAgICAgICAgIGNvbnN0IHF1YWxpZmllZE5hbWUgPSBzc2MuZnVsbE5hbWUgfHwgc3NjLm5hbWVcbiAgICAgICAgICBjb25zdCBjdXJQYXRoID0gWy4uLnBhdGgsIHF1YWxpZmllZE5hbWVdXG4gICAgICAgICAgb3V0LnB1c2goe1xuICAgICAgICAgICAgaWQ6IHNzYy5pZCxcbiAgICAgICAgICAgIG5hbWU6IHF1YWxpZmllZE5hbWUsXG4gICAgICAgICAgICBhYnN0cmFjdGlvblR5cGU6IHNzYy5hYnN0cmFjdGlvblR5cGUgfHwgJycsXG4gICAgICAgICAgICBwYXRoOiBjdXJQYXRoLFxuICAgICAgICAgICAgZGVzY3JpcHRlbXM6IGV4dHJhY3REZXNjcmlwdGVtcyhzc2MuanVzdGlmaWNhdGlvbj8uZGVzY3JpcHRlbXMsIGludGVydmlld1RleHQpXG4gICAgICAgICAgfSlcbiAgICAgICAgICBjb25zdCBraWRzID0gc3NjQnlQYXJlbnRbc3NjLmlkXSB8fCBbXVxuICAgICAgICAgIGlmIChraWRzLmxlbmd0aCkge1xuICAgICAgICAgICAgb3V0LnB1c2goLi4uZXh0cmFjdFN5bmNocm9uaWNGbGF0KGtpZHMsIGN1clBhdGgsIHZpc2l0ZWQpKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gb3V0XG4gICAgICB9XG5cbiAgICAgIGZ1bmN0aW9uIGJ1aWxkTWluaVN5bmNUcmVlIChyb290czogU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlbXSk6IE1pbmlTeW5jQnJhbmNoW10ge1xuICAgICAgICBjb25zdCBicmFuY2hlczogTWluaVN5bmNCcmFuY2hbXSA9IFtdXG4gICAgICAgIGZvciAoY29uc3Qgcm9vdENhdCBvZiByb290cykge1xuICAgICAgICAgIGNvbnN0IGRpbXMgPSBzc2NCeVBhcmVudFtyb290Q2F0LmlkXSB8fCBbXVxuICAgICAgICAgIGlmICghZGltcy5sZW5ndGgpIHtcbiAgICAgICAgICAgIGJyYW5jaGVzLnB1c2goe1xuICAgICAgICAgICAgICByb290OiByb290Q2F0Lm5hbWUsXG4gICAgICAgICAgICAgIGRpbWVuc2lvbjogcm9vdENhdC5uYW1lLFxuICAgICAgICAgICAgICBsZWF2ZXM6IFtyb290Q2F0Lm5hbWVdXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICB9XG4gICAgICAgICAgZm9yIChjb25zdCBkaW1DYXQgb2YgZGltcykge1xuICAgICAgICAgICAgY29uc3QgbGVhZkNhdHMgPSBzc2NCeVBhcmVudFtkaW1DYXQuaWRdIHx8IFtdXG4gICAgICAgICAgICBjb25zdCBsZWF2ZXMgPSBsZWFmQ2F0cy5tYXAoKGwpID0+IGwubmFtZSlcbiAgICAgICAgICAgIGJyYW5jaGVzLnB1c2goe1xuICAgICAgICAgICAgICByb290OiByb290Q2F0Lm5hbWUsXG4gICAgICAgICAgICAgIGRpbWVuc2lvbjogZGltQ2F0Lm5hbWUsXG4gICAgICAgICAgICAgIGxlYXZlczogbGVhdmVzLmxlbmd0aCA/IGxlYXZlcyA6IFtkaW1DYXQubmFtZV1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBicmFuY2hlc1xuICAgICAgfVxuXG4gICAgICBmdW5jdGlvbiBwYXJzZU1vbWVudCAoXG4gICAgICAgIG06IE1vbWVudCxcbiAgICAgICAgcGFyZW50R2RjOiBHZGNOb2RlIHwgbnVsbCxcbiAgICAgICAgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gICAgICApOiBQYXJzZWRNb21lbnQge1xuICAgICAgICB2aXNpdGVkLmFkZChtLmlkKVxuICAgICAgICBjb25zdCByYXdHZGMgPSBtLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllcz8uWzBdIHx8IG51bGxcbiAgICAgICAgY29uc3QgcmVzb2x2ZWRHZGMgPSByYXdHZGMgPyAoZ2RjTWFwLnZhbHVlW3Jhd0dkYy5pZF0gPz8gbnVsbCkgOiBudWxsXG4gICAgICAgIGNvbnN0IHNzbUlkID0gbS5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbD8uaWQgfHwgJydcbiAgICAgICAgY29uc3Qgcm9vdFNzY3MgPSBzc21JZCA/IChyb290U3NjQnlNb2RlbFtzc21JZF0gfHwgW10pIDogW11cblxuICAgICAgICBjb25zdCBzeW5jaHJvbmljRmxhdCA9IGV4dHJhY3RTeW5jaHJvbmljRmxhdChyb290U3NjcylcbiAgICAgICAgY29uc3Qgc3luY2hyb25pY1RyZWUgPSBidWlsZE1pbmlTeW5jVHJlZShyb290U3NjcylcbiAgICAgICAgY29uc3QgcmF3Q2hpbGRyZW4gPSAobW9tZW50c0J5UGFyZW50W20uaWRdIHx8IFtdKS5maWx0ZXIoKGNoKSA9PiAhdmlzaXRlZC5oYXMoY2guaWQpKVxuICAgICAgICBjb25zdCBjaGlsZHJlbiA9IHJhd0NoaWxkcmVuLm1hcCgoY2gpID0+XG4gICAgICAgICAgcGFyc2VNb21lbnQoY2gsIHJlc29sdmVkR2RjIHx8IHBhcmVudEdkYywgbmV3IFNldCh2aXNpdGVkKSlcbiAgICAgICAgKVxuICAgICAgICBjb25zdCBzeW5jaHJvbmljTGVhdmVzID0gc3luY2hyb25pY0ZsYXRcbiAgICAgICAgICAuZmlsdGVyKChzKSA9PiBzLnBhdGgubGVuZ3RoID49IDMpXG4gICAgICAgICAgLm1hcCgocykgPT4gcy5uYW1lKVxuXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgaWQ6IG0uaWQsXG4gICAgICAgICAgbmFtZTogKG0ubmFtZSB8fCAnJykudHJpbSgpLFxuICAgICAgICAgIGNvbG9yOiBtLmNvbG9yIHx8ICcnLFxuICAgICAgICAgIGlzVHJhbnNpdGlvbmFsOiBCb29sZWFuKG0uaXNUcmFuc2l0aW9uYWwpLFxuICAgICAgICAgIGNoaWxkSW5kZXg6IG0uY2hpbGRJbmRleCA/PyAwLFxuICAgICAgICAgIGludGVydmlld0lkOiBpbnRlcnZpZXcuaWQsXG4gICAgICAgICAgaW50ZXJ2aWV3TmFtZTogc3VtbWFyeS5uYW1lLFxuICAgICAgICAgIGludGVydmlld1Nob3J0OiBzaG9ydExhYmVsLFxuICAgICAgICAgIHBhcnRpY2lwYW50TmFtZTogc3VtbWFyeS5wYXJ0aWNpcGFudE5hbWUsXG4gICAgICAgICAgZGVzY3JpcHRlbXM6IGV4dHJhY3REZXNjcmlwdGVtcyhtLmp1c3RpZmljYXRpb24/LmRlc2NyaXB0ZW1zLCBpbnRlcnZpZXdUZXh0KSxcbiAgICAgICAgICBnZGM6IHJlc29sdmVkR2RjLFxuICAgICAgICAgIGluaGVyaXRlZEdkYzogcmVzb2x2ZWRHZGMgfHwgcGFyZW50R2RjLFxuICAgICAgICAgIHN5bmNocm9uaWNUcmVlLFxuICAgICAgICAgIHN5bmNocm9uaWNDYXRlZ29yaWVzRmxhdDogc3luY2hyb25pY0ZsYXQsXG4gICAgICAgICAgc3luY2hyb25pY0xlYXZlcyxcbiAgICAgICAgICBjaGlsZHJlblxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJvb3RNb21lbnQgPSBpbnRlcnZpZXcuYW5hbHlzaXM/LmlkXG4gICAgICAgID8gcm9vdE1vbWVudEJ5QW5hbHlzaXNbaW50ZXJ2aWV3LmFuYWx5c2lzLmlkXVxuICAgICAgICA6IHVuZGVmaW5lZFxuICAgICAgY29uc3Qgcm9vdENoaWxkcmVuID0gcm9vdE1vbWVudCA/IChtb21lbnRzQnlQYXJlbnRbcm9vdE1vbWVudC5pZF0gfHwgW10pIDogW11cblxuICAgICAgLy8gU3RhbmRhcmQgzrxQTVQgY29udmVudGlvbjogYSBzaW5nbGUgbWFjcm8tbW9tZW50IHVuZGVyIHJvb3RNb21lbnQgd3JhcHMgdGhlIGVwaXNvZGUgc2VxdWVuY2VcbiAgICAgIGxldCBtYWNyb1JhdzogTW9tZW50IHwgdW5kZWZpbmVkID0gcm9vdE1vbWVudFxuICAgICAgbGV0IHNlcXVlbmNlUmF3OiBNb21lbnRbXSA9IHJvb3RDaGlsZHJlblxuICAgICAgaWYgKHJvb3RDaGlsZHJlbi5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgY29uc3Qgc2luZ2xlQ2hpbGQgPSByb290Q2hpbGRyZW5bMF0hXG4gICAgICAgIGNvbnN0IGdyYW5kQ2hpbGRyZW4gPSBtb21lbnRzQnlQYXJlbnRbc2luZ2xlQ2hpbGQuaWRdIHx8IFtdXG4gICAgICAgIGlmIChncmFuZENoaWxkcmVuLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICBtYWNyb1JhdyA9IHNpbmdsZUNoaWxkXG4gICAgICAgICAgc2VxdWVuY2VSYXcgPSBncmFuZENoaWxkcmVuXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgbWFjcm9Nb21lbnQ6IFBhcnNlZE1hY3JvTW9tZW50ID0gbWFjcm9SYXdcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBpZDogbWFjcm9SYXcuaWQsXG4gICAgICAgICAgICBuYW1lOiBtYWNyb1Jhdy5uYW1lIHx8IHN1bW1hcnkubmFtZSxcbiAgICAgICAgICAgIGRlc2NyaXB0ZW1zOiBleHRyYWN0RGVzY3JpcHRlbXMobWFjcm9SYXcuanVzdGlmaWNhdGlvbj8uZGVzY3JpcHRlbXMsIGludGVydmlld1RleHQpXG4gICAgICAgICAgfVxuICAgICAgICA6IHsgaWQ6ICdyb290JywgbmFtZTogc3VtbWFyeS5uYW1lLCBkZXNjcmlwdGVtczogW10gfVxuXG4gICAgICBjb25zdCBzZXF1ZW5jZU1vbWVudHMgPSBzZXF1ZW5jZVJhdy5tYXAoKG0pID0+IHBhcnNlTW9tZW50KG0sIG51bGwpKVxuXG4gICAgICBjb25zdCBhbGxNb21lbnRzRmxhdDogUGFyc2VkTW9tZW50W10gPSBbXVxuICAgICAgZnVuY3Rpb24gY29sbGVjdEZsYXQgKG06IFBhcnNlZE1vbWVudCk6IHZvaWQge1xuICAgICAgICBhbGxNb21lbnRzRmxhdC5wdXNoKG0pXG4gICAgICAgIGZvciAoY29uc3QgY2ggb2YgbS5jaGlsZHJlbikge1xuICAgICAgICAgIGNvbGxlY3RGbGF0KGNoKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHNtIG9mIHNlcXVlbmNlTW9tZW50cykge1xuICAgICAgICBjb2xsZWN0RmxhdChzbSlcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaW50ZXJ2aWV3OiBzdW1tYXJ5LFxuICAgICAgICBtYWNyb01vbWVudCxcbiAgICAgICAgc2VxdWVuY2VNb21lbnRzLFxuICAgICAgICBhbGxNb21lbnRzRmxhdFxuICAgICAgfVxuICAgIH0pXG4gIH0pXG5cbiAgLy8gNC4gQWN0aXZlIGludGVydmlldyBmaWx0ZXIgc3RhdGUgKGRlZmF1bHRzIHRvIGFsbCBpbnRlcnZpZXdzIGluIHRoZSBwcm9qZWN0KVxuICBjb25zdCBhY3RpdmVJbnRlcnZpZXdJZHMgPSByZWY8c3RyaW5nW10+KFtdKVxuXG4gIHdhdGNoKFxuICAgICgpID0+IHBhcnNlZEludGVydmlld3MudmFsdWUubWFwKChwaSkgPT4gcGkuaW50ZXJ2aWV3LmlkKSxcbiAgICAoaWRzKSA9PiB7XG4gICAgICBpZiAoIWFjdGl2ZUludGVydmlld0lkcy52YWx1ZS5sZW5ndGgpIHtcbiAgICAgICAgYWN0aXZlSW50ZXJ2aWV3SWRzLnZhbHVlID0gWy4uLmlkc11cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHZhbGlkID0gYWN0aXZlSW50ZXJ2aWV3SWRzLnZhbHVlLmZpbHRlcigoaWQpID0+IGlkcy5pbmNsdWRlcyhpZCkpXG4gICAgICAgIGFjdGl2ZUludGVydmlld0lkcy52YWx1ZSA9IHZhbGlkLmxlbmd0aCA/IHZhbGlkIDogWy4uLmlkc11cbiAgICAgIH1cbiAgICB9LFxuICAgIHsgaW1tZWRpYXRlOiB0cnVlIH1cbiAgKVxuXG4gIGZ1bmN0aW9uIHRvZ2dsZUludGVydmlld0ZpbHRlciAoaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IGFjdGl2ZUludGVydmlld0lkcy52YWx1ZS5pbmRleE9mKGludGVydmlld0lkKVxuICAgIGlmIChpZHggPiAtMSkge1xuICAgICAgaWYgKGFjdGl2ZUludGVydmlld0lkcy52YWx1ZS5sZW5ndGggPiAxKSB7XG4gICAgICAgIGFjdGl2ZUludGVydmlld0lkcy52YWx1ZS5zcGxpY2UoaWR4LCAxKVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBhY3RpdmVJbnRlcnZpZXdJZHMudmFsdWUucHVzaChpbnRlcnZpZXdJZClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiByZXNldEludGVydmlld0ZpbHRlcnMgKCk6IHZvaWQge1xuICAgIGFjdGl2ZUludGVydmlld0lkcy52YWx1ZSA9IHBhcnNlZEludGVydmlld3MudmFsdWUubWFwKChwaSkgPT4gcGkuaW50ZXJ2aWV3LmlkKVxuICB9XG5cbiAgY29uc3QgYWN0aXZlUGFyc2VkSW50ZXJ2aWV3cyA9IGNvbXB1dGVkKCgpID0+XG4gICAgcGFyc2VkSW50ZXJ2aWV3cy52YWx1ZS5maWx0ZXIoKHBpKSA9PiBhY3RpdmVJbnRlcnZpZXdJZHMudmFsdWUuaW5jbHVkZXMocGkuaW50ZXJ2aWV3LmlkKSlcbiAgKVxuXG4gIHJldHVybiB7XG4gICAgcHJvamVjdCxcbiAgICByb290Rm9sZGVyTmFtZSxcbiAgICBnZGNNYXAsXG4gICAgZ2RjUm9vdHMsXG4gICAgZ2RjUHJlT3JkZXJJbmRleCxcbiAgICBnZGNNYXhEZXB0aCxcbiAgICBnZXRHZGNNZXRhLFxuICAgIGdlbmVyaWNTeW5jaHJvbmljVHJlZSxcbiAgICBwYXJzZWRJbnRlcnZpZXdzLFxuICAgIGFjdGl2ZUludGVydmlld0lkcyxcbiAgICBhY3RpdmVQYXJzZWRJbnRlcnZpZXdzLFxuICAgIHRvZ2dsZUludGVydmlld0ZpbHRlcixcbiAgICByZXNldEludGVydmlld0ZpbHRlcnNcbiAgfVxufVxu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
