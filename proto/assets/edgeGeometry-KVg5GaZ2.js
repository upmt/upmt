function getMetrics(compact, mini) {
  if (mini) {
    return {
      padding: 3,
      nodeMinWidth: 52,
      nodeMaxWidth: 52,
      nodeMinHeight: 13,
      nodePadX: 3,
      nodePadY: 1,
      lineHeight: 8.5,
      charWidth: 4.1,
      maxNodeLines: 1,
      descWidth: 96,
      descPadX: 4,
      descPadY: 2,
      descLineHeight: 9,
      descCharWidth: 4.4,
      maxDescLines: 2,
      siblingGap: 2,
      rootGap: 5,
      levelGapH: 15,
      levelGapV: 13,
      descGapH: 14,
      descGapV: 12
    };
  }
  if (compact) {
    return {
      padding: 24,
      nodeMinWidth: 138,
      nodeMaxWidth: 178,
      nodeMinHeight: 36,
      nodePadX: 10,
      nodePadY: 6,
      lineHeight: 15,
      charWidth: 6.8,
      maxNodeLines: 2,
      descWidth: 185,
      descPadX: 8,
      descPadY: 5,
      descLineHeight: 13.5,
      descCharWidth: 5.9,
      maxDescLines: 3,
      siblingGap: 10,
      rootGap: 26,
      levelGapH: 64,
      levelGapV: 54,
      descGapH: 42,
      descGapV: 34
    };
  }
  return {
    padding: 32,
    nodeMinWidth: 158,
    nodeMaxWidth: 208,
    nodeMinHeight: 42,
    nodePadX: 12,
    nodePadY: 8,
    lineHeight: 17,
    charWidth: 7.4,
    maxNodeLines: 3,
    descWidth: 228,
    descPadX: 10,
    descPadY: 7,
    descLineHeight: 15,
    descCharWidth: 6.4,
    maxDescLines: 4,
    siblingGap: 14,
    rootGap: 36,
    levelGapH: 82,
    levelGapV: 66,
    descGapH: 52,
    descGapV: 42
  };
}
function wrapText(text, maxChars, maxLines) {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean) return [""];
  const words = clean.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      if (word.length <= maxChars) {
        current = word;
      } else {
        let rest = word;
        while (rest.length > maxChars && lines.length < maxLines - 1) {
          lines.push(rest.slice(0, maxChars - 1) + "–");
          rest = rest.slice(maxChars - 1);
        }
        current = rest;
      }
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines) {
        break;
      }
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length >= maxLines) {
    const joinedWords = words.join(" ");
    const rendered = lines.slice(0, maxLines).join(" ");
    if (rendered.length < joinedWords.length || lines[maxLines - 1].length > maxChars) {
      const last = lines[maxLines - 1];
      lines[maxLines - 1] = last.length >= maxChars ? `${last.slice(0, Math.max(1, maxChars - 1))}…` : `${last}…`;
    }
    return lines.slice(0, maxLines);
  }
  return lines;
}
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
function measureCategoryText(node, metrics) {
  const chromeWidth = metrics.nodeMinWidth < 100 ? 6 : 64;
  const usableMaxWidth = Math.max(54, metrics.nodeMaxWidth - metrics.nodePadX * 2 - chromeWidth);
  const maxChars = Math.max(9, Math.floor(usableMaxWidth / metrics.charWidth));
  const lines = wrapText(node.name, maxChars, metrics.maxNodeLines);
  const longestLine = Math.max(...lines.map((l) => l.length), 4);
  const textWidth = longestLine * metrics.charWidth;
  const desiredWidth = Math.min(
    metrics.nodeMaxWidth,
    Math.max(metrics.nodeMinWidth, Math.ceil(textWidth + metrics.nodePadX * 2 + chromeWidth))
  );
  const desiredHeight = Math.max(
    metrics.nodeMinHeight,
    lines.length * metrics.lineHeight + metrics.nodePadY * 2
  );
  return { desiredWidth, desiredHeight, lines };
}
function measureDescriptemBox(text, metrics, rotated) {
  const quoteIconReserve = 18;
  if (rotated) {
    const tallSpan = Math.min(200, Math.max(136, Math.round(metrics.descWidth * 0.8)));
    const usableSpan = tallSpan - metrics.descPadX * 2 - quoteIconReserve;
    const maxChars2 = Math.max(12, Math.floor(usableSpan / metrics.descCharWidth));
    const lines2 = wrapText(text, maxChars2, 3);
    const width2 = Math.max(
      24,
      Math.ceil(lines2.length * metrics.descLineHeight + metrics.descPadY * 2)
    );
    const longest = Math.max(...lines2.map((l) => l.length), 8);
    const height2 = Math.min(
      tallSpan,
      Math.max(88, Math.ceil(longest * metrics.descCharWidth + metrics.descPadX * 2 + quoteIconReserve))
    );
    return { width: width2, height: height2, lines: lines2, rotated: true };
  }
  const usableWidth = metrics.descWidth - metrics.descPadX * 2 - quoteIconReserve;
  const maxChars = Math.max(12, Math.floor(usableWidth / metrics.descCharWidth));
  const lines = wrapText(text, maxChars, metrics.maxDescLines);
  const width = metrics.descWidth;
  const height = Math.max(
    metrics.descLineHeight + metrics.descPadY * 2,
    lines.length * metrics.descLineHeight + metrics.descPadY * 2
  );
  return { width, height, lines, rotated: false };
}
function computeSynchronicLayout(data, options) {
  const isMini = Boolean(options.mini);
  const metrics = getMetrics(options.compact, isMini);
  const nodeMap = /* @__PURE__ */ new Map();
  for (const n of data.nodes) {
    nodeMap.set(n.id, n);
  }
  const edgesByParent = /* @__PURE__ */ new Map();
  for (const e of data.edges) {
    if (!nodeMap.has(e.parentId) || !nodeMap.has(e.childId)) continue;
    const list = edgesByParent.get(e.parentId) ?? [];
    list.push(e);
    edgesByParent.set(e.parentId, list);
  }
  const claimed = /* @__PURE__ */ new Set();
  const hiddenByCollapse = /* @__PURE__ */ new Set();
  const crossEdges = [];
  const relationGroups = [];
  const fullLevelFromLeaf = /* @__PURE__ */ new Map();
  function computeFullLevel(nodeId, visiting) {
    const cached = fullLevelFromLeaf.get(nodeId);
    if (cached !== void 0) return cached;
    if (visiting.has(nodeId)) return 0;
    visiting.add(nodeId);
    const out = edgesByParent.get(nodeId) ?? [];
    let lvl = 0;
    for (const e of out) {
      if (!visiting.has(e.childId)) {
        lvl = Math.max(lvl, 1 + computeFullLevel(e.childId, visiting));
      }
    }
    visiting.delete(nodeId);
    fullLevelFromLeaf.set(nodeId, lvl);
    return lvl;
  }
  for (const n of data.nodes) {
    computeFullLevel(n.id, /* @__PURE__ */ new Set());
  }
  function markCollapsedDescendants(nodeId) {
    let count = 0;
    for (const e of edgesByParent.get(nodeId) ?? []) {
      if (hiddenByCollapse.has(e.childId) || claimed.has(e.childId)) continue;
      hiddenByCollapse.add(e.childId);
      count += 1 + markCollapsedDescendants(e.childId);
    }
    return count;
  }
  const allBuiltNodes = [];
  function buildTree(nodeId, depth, ancestors) {
    const node = nodeMap.get(nodeId);
    if (!node) return null;
    claimed.add(nodeId);
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(nodeId);
    const outEdges = edgesByParent.get(nodeId) ?? [];
    const isCollapsed = !isMini && options.collapsedNodeIds.has(nodeId) && outEdges.length > 0;
    const children = [];
    const groupChildIds = [];
    const groupEdgeCounts = {};
    let groupHasConflict = Boolean(
      node.errors?.some((err) => err.toLowerCase().includes("abstraction"))
    );
    if (!isCollapsed) {
      for (const e of outEdges) {
        if (nextAncestors.has(e.childId)) {
          crossEdges.push({
            id: e.id,
            parentId: e.parentId,
            childId: e.childId,
            abstractionType: e.abstractionType,
            count: e.count,
            isCycle: true,
            hasConflict: Boolean(e.hasConflict)
          });
          continue;
        }
        if (claimed.has(e.childId)) {
          crossEdges.push({
            id: e.id,
            parentId: e.parentId,
            childId: e.childId,
            abstractionType: e.abstractionType,
            count: e.count,
            isCycle: false,
            hasConflict: Boolean(e.hasConflict)
          });
          continue;
        }
        const childTree = buildTree(e.childId, depth + 1, nextAncestors);
        if (childTree) {
          children.push(childTree);
          groupChildIds.push(childTree.id);
          if (e.count !== void 0) {
            groupEdgeCounts[childTree.id] = e.count;
          }
          if (e.hasConflict) {
            groupHasConflict = true;
          }
        }
      }
    }
    if (groupChildIds.length > 0) {
      relationGroups.push({
        id: `rel-${nodeId}`,
        parentId: nodeId,
        childIds: groupChildIds,
        abstractionType: node.abstractionType,
        criterion: node.criterion,
        hasConflict: groupHasConflict,
        edgeCounts: groupEdgeCounts
      });
    }
    const isLeaf = outEdges.length === 0;
    const showDescriptems = !isMini && !isCollapsed && node.descriptems.length > 0 && (options.descriptemsMode === "all" || options.descriptemsMode === "leaves" && isLeaf);
    const useRotatedDesc = options.orientation === "vertical" && Boolean(options.verticalDescriptems);
    const descBoxes = showDescriptems ? node.descriptems.map((d, idx) => {
      const display = options.shortenDescriptems ? d.shortText || d.text : d.text;
      const measured2 = measureDescriptemBox(display, metrics, useRotatedDesc);
      return {
        id: `${nodeId}__desc__${d.id || idx}`,
        descriptemId: d.id,
        width: measured2.width,
        height: measured2.height,
        lines: measured2.lines,
        fullText: d.text,
        interviewLabel: d.interviewLabel,
        rotated: measured2.rotated
      };
    }) : [];
    const measured = measureCategoryText(node, metrics);
    const hiddenDescendantCount = isCollapsed ? markCollapsedDescendants(nodeId) : 0;
    const levelFromLeaf = fullLevelFromLeaf.get(nodeId) ?? 0;
    const built = {
      id: nodeId,
      node,
      depth,
      levelFromLeaf,
      children,
      isLeaf,
      isCollapsed,
      hiddenDescendantCount,
      width: measured.desiredWidth,
      height: measured.desiredHeight,
      lines: measured.lines,
      descBoxes,
      span: 0,
      x: 0,
      y: 0
    };
    allBuiltNodes.push(built);
    return built;
  }
  const roots = [];
  for (const rid of data.rootIds) {
    if (!claimed.has(rid)) {
      const t = buildTree(rid, 0, /* @__PURE__ */ new Set());
      if (t) roots.push(t);
    }
  }
  for (const n of data.nodes) {
    if (!claimed.has(n.id) && !hiddenByCollapse.has(n.id)) {
      const t = buildTree(n.id, 0, /* @__PURE__ */ new Set());
      if (t) roots.push(t);
    }
  }
  if (roots.length === 0) {
    return {
      width: 240,
      height: 120,
      nodes: [],
      nodeById: {},
      descriptems: [],
      relationGroups: [],
      crossEdges: []
    };
  }
  let uniformW = metrics.nodeMinWidth;
  let uniformH = metrics.nodeMinHeight;
  if (!isMini) {
    for (const n of data.nodes) {
      const m = measureCategoryText(n, metrics);
      uniformW = Math.max(uniformW, m.desiredWidth);
      uniformH = Math.max(uniformH, m.desiredHeight);
    }
  }
  for (const n of allBuiltNodes) {
    n.width = uniformW;
    n.height = uniformH;
  }
  const hasAnyCriteria = data.nodes.some((n) => Boolean(n.criterion?.trim()));
  const hasLeafDescriptems = !isMini && options.descriptemsMode !== "none" && data.nodes.some((n) => (fullLevelFromLeaf.get(n.id) ?? 0) === 0 && n.descriptems.length > 0);
  const maxLevelFromLeaf = Math.max(...Array.from(fullLevelFromLeaf.values()), 0);
  const layoutNodes = [];
  const nodeById = {};
  const layoutDescriptems = [];
  if (options.orientation === "horizontal") {
    const colGap = metrics.levelGapH + (hasAnyCriteria ? 24 : 0);
    const descColLeft = metrics.padding;
    const baseCatLeft = hasLeafDescriptems ? metrics.padding + metrics.descWidth + metrics.descGapH : metrics.padding;
    const descGap = Math.max(6, metrics.siblingGap - 4);
    const computeSpanH = (t) => {
      const childSpans = t.children.map((c) => computeSpanH(c));
      const childrenTotalH = childSpans.length > 0 ? childSpans.reduce((a, b) => a + b, 0) + (childSpans.length - 1) * metrics.siblingGap : 0;
      const descTotalH = t.descBoxes.length > 0 ? t.descBoxes.reduce((a, d) => a + d.height, 0) + (t.descBoxes.length - 1) * descGap : 0;
      let combinedSubH = childrenTotalH;
      if (descTotalH > 0) {
        combinedSubH = childrenTotalH > 0 ? childrenTotalH + metrics.siblingGap + descTotalH : descTotalH;
      }
      t.span = Math.max(t.height, combinedSubH);
      return t.span;
    };
    roots.forEach((r) => computeSpanH(r));
    const placeH = (t, topY) => {
      t.x = baseCatLeft + t.levelFromLeaf * (uniformW + colGap);
      const childSpansTotal = t.children.length > 0 ? t.children.reduce((a, c) => a + c.span, 0) + (t.children.length - 1) * metrics.siblingGap : 0;
      const descTotalH = t.descBoxes.length > 0 ? t.descBoxes.reduce((a, d) => a + d.height, 0) + (t.descBoxes.length - 1) * descGap : 0;
      const combinedSubH = childSpansTotal > 0 && descTotalH > 0 ? childSpansTotal + metrics.siblingGap + descTotalH : Math.max(childSpansTotal, descTotalH);
      let cursorY = topY + Math.max(0, (t.span - combinedSubH) / 2);
      for (const child of t.children) {
        placeH(child, cursorY);
        cursorY += child.span + metrics.siblingGap;
      }
      const descX = t.levelFromLeaf === 0 ? descColLeft : Math.max(metrics.padding, t.x - metrics.descGapH - metrics.descWidth);
      const descStartIndex = layoutDescriptems.length;
      for (const db of t.descBoxes) {
        layoutDescriptems.push({
          id: db.id,
          descriptemId: db.descriptemId,
          ownerNodeId: t.id,
          x: descX,
          y: cursorY,
          width: db.width,
          height: db.height,
          lines: db.lines,
          fullText: db.fullText,
          interviewLabel: db.interviewLabel,
          rotated: db.rotated
        });
        cursorY += db.height + descGap;
      }
      if (t.children.length > 0) {
        let targetCy;
        if (t.children.length % 2 === 1) {
          const mid = t.children[Math.floor(t.children.length / 2)];
          targetCy = mid.y + mid.height / 2;
        } else {
          const firstCy = t.children[0].y + t.children[0].height / 2;
          const lastCy = t.children[t.children.length - 1].y + t.children[t.children.length - 1].height / 2;
          targetCy = (firstCy + lastCy) / 2;
        }
        t.y = clamp(targetCy - t.height / 2, topY, topY + t.span - t.height);
      } else if (t.descBoxes.length > 0) {
        const owned = layoutDescriptems.slice(descStartIndex);
        let targetCy;
        if (owned.length % 2 === 1) {
          const mid = owned[Math.floor(owned.length / 2)];
          targetCy = mid.y + mid.height / 2;
        } else {
          const firstCy = owned[0].y + owned[0].height / 2;
          const lastCy = owned[owned.length - 1].y + owned[owned.length - 1].height / 2;
          targetCy = (firstCy + lastCy) / 2;
        }
        t.y = clamp(targetCy - t.height / 2, topY, topY + t.span - t.height);
      } else {
        t.y = topY + (t.span - t.height) / 2;
      }
      const ln = {
        id: t.id,
        node: t.node,
        x: t.x,
        y: t.y,
        width: t.width,
        height: t.height,
        lines: t.lines,
        depth: t.depth,
        isLeaf: t.isLeaf,
        isCollapsed: t.isCollapsed,
        hiddenDescendantCount: t.hiddenDescendantCount
      };
      layoutNodes.push(ln);
      nodeById[t.id] = ln;
    };
    let rootCursorY = metrics.padding;
    for (const root of roots) {
      placeH(root, rootCursorY);
      rootCursorY += root.span + metrics.rootGap;
    }
  } else {
    const rowGap = metrics.levelGapV + (hasAnyCriteria ? 20 : 0);
    const descGap = Math.max(8, metrics.siblingGap - 2);
    const leafRowY = metrics.padding + maxLevelFromLeaf * (uniformH + rowGap);
    const leafDescTopY = leafRowY + uniformH + metrics.descGapV;
    const computeSpanV = (t) => {
      const childSpans = t.children.map((c) => computeSpanV(c));
      const childrenTotalW = childSpans.length > 0 ? childSpans.reduce((a, b) => a + b, 0) + (childSpans.length - 1) * metrics.siblingGap : 0;
      const descTotalW = t.descBoxes.length > 0 ? t.descBoxes.reduce((a, d) => a + d.width, 0) + (t.descBoxes.length - 1) * descGap : 0;
      let combinedSubW = childrenTotalW;
      if (descTotalW > 0) {
        combinedSubW = childrenTotalW > 0 ? childrenTotalW + metrics.siblingGap + descTotalW : descTotalW;
      }
      t.span = Math.max(t.width, combinedSubW);
      return t.span;
    };
    roots.forEach((r) => computeSpanV(r));
    const placeV = (t, leftX) => {
      t.y = leafRowY - t.levelFromLeaf * (uniformH + rowGap);
      const childSpansTotal = t.children.length > 0 ? t.children.reduce((a, c) => a + c.span, 0) + (t.children.length - 1) * metrics.siblingGap : 0;
      const descTotalW = t.descBoxes.length > 0 ? t.descBoxes.reduce((a, d) => a + d.width, 0) + (t.descBoxes.length - 1) * descGap : 0;
      const combinedSubW = childSpansTotal > 0 && descTotalW > 0 ? childSpansTotal + metrics.siblingGap + descTotalW : Math.max(childSpansTotal, descTotalW);
      let cursorX = leftX + Math.max(0, (t.span - combinedSubW) / 2);
      for (const child of t.children) {
        placeV(child, cursorX);
        cursorX += child.span + metrics.siblingGap;
      }
      const descY = t.levelFromLeaf === 0 ? leafDescTopY : t.y + uniformH + metrics.descGapV;
      const descStartIndex = layoutDescriptems.length;
      for (const db of t.descBoxes) {
        layoutDescriptems.push({
          id: db.id,
          descriptemId: db.descriptemId,
          ownerNodeId: t.id,
          x: cursorX,
          y: descY,
          width: db.width,
          height: db.height,
          lines: db.lines,
          fullText: db.fullText,
          interviewLabel: db.interviewLabel,
          rotated: db.rotated
        });
        cursorX += db.width + descGap;
      }
      if (t.children.length > 0) {
        let targetCx;
        if (t.children.length % 2 === 1) {
          const mid = t.children[Math.floor(t.children.length / 2)];
          targetCx = mid.x + mid.width / 2;
        } else {
          const firstCx = t.children[0].x + t.children[0].width / 2;
          const lastCx = t.children[t.children.length - 1].x + t.children[t.children.length - 1].width / 2;
          targetCx = (firstCx + lastCx) / 2;
        }
        t.x = clamp(targetCx - t.width / 2, leftX, leftX + t.span - t.width);
      } else if (t.descBoxes.length > 0) {
        const owned = layoutDescriptems.slice(descStartIndex);
        let targetCx;
        if (owned.length % 2 === 1) {
          const mid = owned[Math.floor(owned.length / 2)];
          targetCx = mid.x + mid.width / 2;
        } else {
          const firstCx = owned[0].x + owned[0].width / 2;
          const lastCx = owned[owned.length - 1].x + owned[owned.length - 1].width / 2;
          targetCx = (firstCx + lastCx) / 2;
        }
        t.x = clamp(targetCx - t.width / 2, leftX, leftX + t.span - t.width);
      } else {
        t.x = leftX + (t.span - t.width) / 2;
      }
      const ln = {
        id: t.id,
        node: t.node,
        x: t.x,
        y: t.y,
        width: t.width,
        height: t.height,
        lines: t.lines,
        depth: t.depth,
        isLeaf: t.isLeaf,
        isCollapsed: t.isCollapsed,
        hiddenDescendantCount: t.hiddenDescendantCount
      };
      layoutNodes.push(ln);
      nodeById[t.id] = ln;
    };
    let rootCursorX = metrics.padding;
    for (const root of roots) {
      placeV(root, rootCursorX);
      rootCursorX += root.span + metrics.rootGap;
    }
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const n of layoutNodes) {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + n.width);
    maxY = Math.max(maxY, n.y + n.height);
  }
  for (const d of layoutDescriptems) {
    minX = Math.min(minX, d.x);
    minY = Math.min(minY, d.y);
    maxX = Math.max(maxX, d.x + d.width);
    maxY = Math.max(maxY, d.y + d.height);
  }
  const shiftX = Number.isFinite(minX) ? metrics.padding - minX : 0;
  const shiftY = Number.isFinite(minY) ? metrics.padding - minY : 0;
  if (shiftX !== 0 || shiftY !== 0) {
    for (const n of layoutNodes) {
      n.x += shiftX;
      n.y += shiftY;
    }
    for (const d of layoutDescriptems) {
      d.x += shiftX;
      d.y += shiftY;
    }
    maxX += shiftX;
    maxY += shiftY;
  }
  return {
    width: Math.max(isMini ? 40 : 120, Math.ceil(maxX + metrics.padding)),
    height: Math.max(isMini ? 20 : 60, Math.ceil(maxY + metrics.padding)),
    nodes: layoutNodes,
    nodeById,
    descriptems: layoutDescriptems,
    relationGroups,
    crossEdges
  };
}
const DIAMOND_LEN = 14;
const DIAMOND_HALF_W = 5.5;
const HOLLOW_TRI_LEN = 12;
const HOLLOW_TRI_HALF_W = 5.5;
const SOLID_TRI_LEN = 10;
const SOLID_TRI_HALF_W = 4.5;
const OPEN_ARROW_LEN = 8;
const OPEN_ARROW_HALF_W = 4.5;
function fmt(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}
function buildMarkerGeometry(kind, tipX, tipY, angleRad, scale = 1) {
  const ux = Math.cos(angleRad);
  const uy = Math.sin(angleRad);
  const nx = -uy;
  const ny = ux;
  if (kind === "hollow-diamond") {
    const len2 = DIAMOND_LEN * scale;
    const hw2 = DIAMOND_HALF_W * scale;
    const midX = tipX - len2 / 2 * ux;
    const midY = tipY - len2 / 2 * uy;
    const backX = tipX - len2 * ux;
    const backY = tipY - len2 * uy;
    const p1x = midX + hw2 * nx;
    const p1y = midY + hw2 * ny;
    const p2x = midX - hw2 * nx;
    const p2y = midY - hw2 * ny;
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: `${fmt(tipX)},${fmt(tipY)} ${fmt(p1x)},${fmt(p1y)} ${fmt(backX)},${fmt(backY)} ${fmt(p2x)},${fmt(p2y)}`
      },
      backX,
      backY
    };
  }
  if (kind === "hollow-triangle") {
    const len2 = HOLLOW_TRI_LEN * scale;
    const hw2 = HOLLOW_TRI_HALF_W * scale;
    const backX = tipX - len2 * ux;
    const backY = tipY - len2 * uy;
    const b1x2 = backX + hw2 * nx;
    const b1y2 = backY + hw2 * ny;
    const b2x2 = backX - hw2 * nx;
    const b2y2 = backY - hw2 * ny;
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: `${fmt(tipX)},${fmt(tipY)} ${fmt(b1x2)},${fmt(b1y2)} ${fmt(b2x2)},${fmt(b2y2)}`
      },
      backX,
      backY
    };
  }
  if (kind === "open-arrow") {
    const len2 = OPEN_ARROW_LEN * scale;
    const hw2 = OPEN_ARROW_HALF_W * scale;
    const baseX2 = tipX - len2 * ux;
    const baseY2 = tipY - len2 * uy;
    const w1x = baseX2 + hw2 * nx;
    const w1y = baseY2 + hw2 * ny;
    const w2x = baseX2 - hw2 * nx;
    const w2y = baseY2 - hw2 * ny;
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: "",
        d: `M ${fmt(w1x)} ${fmt(w1y)} L ${fmt(tipX)} ${fmt(tipY)} L ${fmt(w2x)} ${fmt(w2y)}`
      },
      backX: tipX,
      backY: tipY
    };
  }
  const len = SOLID_TRI_LEN * scale;
  const hw = SOLID_TRI_HALF_W * scale;
  const baseX = tipX - len * ux;
  const baseY = tipY - len * uy;
  const b1x = baseX + hw * nx;
  const b1y = baseY + hw * ny;
  const b2x = baseX - hw * nx;
  const b2y = baseY - hw * ny;
  return {
    marker: {
      kind,
      tipX,
      tipY,
      points: `${fmt(tipX)},${fmt(tipY)} ${fmt(b1x)},${fmt(b1y)} ${fmt(b2x)},${fmt(b2y)}`
    },
    backX: tipX - (len - 0.6 * scale) * ux,
    backY: tipY - (len - 0.6 * scale) * uy
  };
}
function buildCriterionLabel(text, cx, cy) {
  const lines = wrapText(text, 18, 2);
  const longest = Math.max(...lines.map((l) => l.length), 4);
  const width = Math.min(126, Math.max(44, Math.ceil(longest * 5.8 + 12)));
  const height = lines.length * 12 + 6;
  return {
    x: cx,
    y: cy,
    text,
    width,
    height,
    lines,
    kind: "criterion"
  };
}
function distributePorts(center, boxSpan, count) {
  if (count <= 1) return [center];
  const usable = Math.max(4, boxSpan - 12);
  const desiredStep = Math.min(7, usable / Math.max(1, count - 1));
  const totalSpread = desiredStep * (count - 1);
  const start = center - totalSpread / 2;
  return Array.from({ length: count }, (_, i) => start + i * desiredStep);
}
function renderRakeGroup(group, parent, children, options) {
  const paths = [];
  const pathChildIds = [];
  const markers = [];
  const labels = [];
  const isHorizontal = options.orientation === "horizontal";
  const isHistoricAgg = options.notation === "historic" && group.abstractionType === "aggregation";
  const isUml = options.notation === "uml";
  const mScale = options.mini ? 0.56 : 1;
  const singleChildId = children.length === 1 ? children[0]?.id : void 0;
  if (isHorizontal) {
    const parentPortX = parent.x;
    const parentPortY = parent.y + parent.height / 2;
    const maxChildRightX = Math.max(...children.map((c) => c.x + c.width));
    const parentSymbolReserve = isUml ? group.abstractionType === "aggregation" ? DIAMOND_LEN * mScale : group.abstractionType === "specialization" ? HOLLOW_TRI_LEN * mScale : 0 : 0;
    const childSymbolReserve = isHistoricAgg ? SOLID_TRI_LEN * mScale + 6 : 6;
    const availableGap = parentPortX - maxChildRightX;
    const barX = maxChildRightX + Math.max(
      childSymbolReserve,
      Math.min(availableGap - parentSymbolReserve - 6, (availableGap - parentSymbolReserve + childSymbolReserve) * 0.45)
    );
    let stemEndX = parentPortX;
    if (isUml && group.abstractionType === "aggregation") {
      const geom = buildMarkerGeometry("hollow-diamond", parentPortX, parentPortY, 0, mScale);
      markers.push(geom.marker);
      stemEndX = geom.backX;
    } else if (isUml && group.abstractionType === "specialization") {
      const geom = buildMarkerGeometry("hollow-triangle", parentPortX, parentPortY, 0, mScale);
      markers.push(geom.marker);
      stemEndX = geom.backX;
    }
    paths.push(`M ${fmt(barX)} ${fmt(parentPortY)} L ${fmt(stemEndX)} ${fmt(parentPortY)}`);
    pathChildIds.push(singleChildId);
    const childCentersY = children.map((c) => c.y + c.height / 2);
    const minY = Math.min(...childCentersY, parentPortY);
    const maxY = Math.max(...childCentersY, parentPortY);
    if (maxY - minY > 0.5) {
      paths.push(`M ${fmt(barX)} ${fmt(minY)} L ${fmt(barX)} ${fmt(maxY)}`);
      pathChildIds.push(singleChildId);
    }
    for (const child of children) {
      const cy = child.y + child.height / 2;
      const childPortX = child.x + child.width;
      if (isHistoricAgg) {
        const geom = buildMarkerGeometry("solid-triangle", childPortX, cy, Math.PI, mScale);
        markers.push(geom.marker);
        paths.push(`M ${fmt(barX)} ${fmt(cy)} L ${fmt(geom.backX)} ${fmt(cy)}`);
      } else {
        paths.push(`M ${fmt(childPortX)} ${fmt(cy)} L ${fmt(barX)} ${fmt(cy)}`);
      }
      pathChildIds.push(child.id);
      const count = group.edgeCounts[child.id];
      if (count && count > 1) {
        labels.push({
          x: (childPortX + barX) / 2,
          y: cy - 8,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: "count"
        });
      }
    }
    if (group.criterion?.trim()) {
      labels.push(buildCriterionLabel(group.criterion.trim(), (barX + stemEndX) / 2, parentPortY - 16));
    }
  } else {
    const parentPortX = parent.x + parent.width / 2;
    const parentPortY = parent.y + parent.height;
    const minChildTopY = Math.min(...children.map((c) => c.y));
    const parentSymbolReserve = isUml ? group.abstractionType === "aggregation" ? DIAMOND_LEN * mScale : group.abstractionType === "specialization" ? HOLLOW_TRI_LEN * mScale : 0 : 0;
    const childSymbolReserve = isHistoricAgg ? SOLID_TRI_LEN * mScale + 6 : 6;
    const availableGap = minChildTopY - parentPortY;
    const barY = parentPortY + Math.max(
      parentSymbolReserve + 6,
      Math.min(availableGap - childSymbolReserve, (availableGap + parentSymbolReserve - childSymbolReserve) * 0.55)
    );
    let stemEndY = parentPortY;
    if (isUml && group.abstractionType === "aggregation") {
      const geom = buildMarkerGeometry("hollow-diamond", parentPortX, parentPortY, -Math.PI / 2, mScale);
      markers.push(geom.marker);
      stemEndY = geom.backY;
    } else if (isUml && group.abstractionType === "specialization") {
      const geom = buildMarkerGeometry("hollow-triangle", parentPortX, parentPortY, -Math.PI / 2, mScale);
      markers.push(geom.marker);
      stemEndY = geom.backY;
    }
    paths.push(`M ${fmt(parentPortX)} ${fmt(barY)} L ${fmt(parentPortX)} ${fmt(stemEndY)}`);
    pathChildIds.push(singleChildId);
    const childCentersX = children.map((c) => c.x + c.width / 2);
    const minX = Math.min(...childCentersX, parentPortX);
    const maxX = Math.max(...childCentersX, parentPortX);
    if (maxX - minX > 0.5) {
      paths.push(`M ${fmt(minX)} ${fmt(barY)} L ${fmt(maxX)} ${fmt(barY)}`);
      pathChildIds.push(singleChildId);
    }
    for (const child of children) {
      const cx = child.x + child.width / 2;
      const childPortY = child.y;
      if (isHistoricAgg) {
        const geom = buildMarkerGeometry("solid-triangle", cx, childPortY, Math.PI / 2, mScale);
        markers.push(geom.marker);
        paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(geom.backY)}`);
      } else {
        paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(childPortY)}`);
      }
      pathChildIds.push(child.id);
      const count = group.edgeCounts[child.id];
      if (count && count > 1) {
        labels.push({
          x: cx + 14,
          y: (barY + childPortY) / 2,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: "count"
        });
      }
    }
    if (group.criterion?.trim()) {
      labels.push(buildCriterionLabel(group.criterion.trim(), parentPortX, (barY + stemEndY) / 2));
    }
  }
  return {
    id: group.id,
    parentId: group.parentId,
    childIds: children.map((c) => c.id),
    pathChildIds,
    kind: "rake",
    abstractionType: group.abstractionType,
    paths,
    markers,
    labels,
    dashed: false,
    isError: group.hasConflict,
    isWarning: false
  };
}
function renderDirectSpecializationGroup(group, parent, children, options) {
  const paths = [];
  const pathChildIds = [];
  const markers = [];
  const labels = [];
  const isHorizontal = options.orientation === "horizontal";
  const curved = options.directEdgeStyle === "curved";
  const mScale = options.mini ? 0.56 : 1;
  if (isHorizontal) {
    const sorted = [...children].sort((a, b) => a.y - b.y);
    const portsY = distributePorts(parent.y + parent.height / 2, parent.height, sorted.length);
    const tipX = parent.x;
    sorted.forEach((child, idx) => {
      const startX = child.x + child.width;
      const startY = child.y + child.height / 2;
      const tipY = portsY[idx];
      if (curved) {
        const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, 0, mScale);
        markers.push(geom.marker);
        const dx = Math.max(12, (geom.backX - startX) * 0.52);
        paths.push(
          `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX + dx)} ${fmt(startY)}, ${fmt(geom.backX - dx)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
        );
      } else {
        const angle = Math.atan2(tipY - startY, tipX - startX);
        const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle, mScale);
        markers.push(geom.marker);
        paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
      }
      pathChildIds.push(child.id);
      const count = group.edgeCounts[child.id];
      if (count && count > 1) {
        labels.push({
          x: startX + (tipX - startX) * 0.35,
          y: startY + (tipY - startY) * 0.35 - 7,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: "count"
        });
      }
    });
    if (group.criterion?.trim()) {
      const maxChildRight = Math.max(...children.map((c) => c.x + c.width));
      labels.push(
        buildCriterionLabel(
          group.criterion.trim(),
          (maxChildRight + tipX) / 2,
          parent.y - 12
        )
      );
    }
  } else {
    const sorted = [...children].sort((a, b) => a.x - b.x);
    const portsX = distributePorts(parent.x + parent.width / 2, parent.width, sorted.length);
    const tipY = parent.y + parent.height;
    sorted.forEach((child, idx) => {
      const startX = child.x + child.width / 2;
      const startY = child.y;
      const tipX = portsX[idx];
      if (curved) {
        const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, -Math.PI / 2, mScale);
        markers.push(geom.marker);
        const dy = Math.max(10, (startY - geom.backY) * 0.52);
        paths.push(
          `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX)} ${fmt(startY - dy)}, ${fmt(tipX)} ${fmt(geom.backY + dy)}, ${fmt(tipX)} ${fmt(geom.backY)}`
        );
      } else {
        const angle = Math.atan2(tipY - startY, tipX - startX);
        const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle, mScale);
        markers.push(geom.marker);
        paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
      }
      pathChildIds.push(child.id);
      const count = group.edgeCounts[child.id];
      if (count && count > 1) {
        labels.push({
          x: startX + (tipX - startX) * 0.35 + 12,
          y: startY + (tipY - startY) * 0.35,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: "count"
        });
      }
    });
    if (group.criterion?.trim()) {
      const minChildTop = Math.min(...children.map((c) => c.y));
      labels.push(
        buildCriterionLabel(
          group.criterion.trim(),
          parent.x + parent.width / 2,
          (tipY + minChildTop) / 2
        )
      );
    }
  }
  return {
    id: group.id,
    parentId: group.parentId,
    childIds: children.map((c) => c.id),
    pathChildIds,
    kind: "direct",
    abstractionType: group.abstractionType,
    paths,
    markers,
    labels,
    dashed: false,
    isError: group.hasConflict,
    isWarning: false
  };
}
function renderDescriptemRelations(owner, boxes, options) {
  const paths = [];
  const markers = [];
  const isHorizontal = options.orientation === "horizontal";
  const isHistoric = options.notation === "historic";
  const curved = options.directEdgeStyle === "curved";
  const isNonLeaf = !owner.isLeaf;
  if (isNonLeaf) {
    if (isHorizontal) {
      const anchorX = owner.x + Math.min(36, owner.width * 0.28);
      const anchorY = owner.y + owner.height;
      const sorted = [...boxes].sort((a, b) => a.y - b.y);
      if (isHistoric) {
        const startPortsX = distributePorts(anchorX, Math.min(48, owner.width * 0.4), sorted.length);
        sorted.forEach((box, idx) => {
          const sx = startPortsX[idx];
          const sy = anchorY;
          const tipX = box.x + box.width;
          const tipY = box.y + box.height / 2;
          if (curved) {
            const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, Math.PI);
            markers.push(geom.marker);
            paths.push(
              `M ${fmt(sx)} ${fmt(sy)} C ${fmt(sx)} ${fmt(tipY)}, ${fmt(geom.backX + 18)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
            );
          } else {
            const angle = Math.atan2(tipY - sy, tipX - sx);
            const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle);
            markers.push(geom.marker);
            paths.push(`M ${fmt(sx)} ${fmt(sy)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
          }
        });
      } else {
        const arrow = buildMarkerGeometry("open-arrow", anchorX, anchorY, -Math.PI / 2);
        markers.push(arrow.marker);
        const maxY = Math.max(...sorted.map((b) => b.y + b.height / 2));
        paths.push(`M ${fmt(anchorX)} ${fmt(maxY)} L ${fmt(anchorX)} ${fmt(arrow.backY)}`);
        for (const box of sorted) {
          const cy = box.y + box.height / 2;
          paths.push(`M ${fmt(box.x + box.width)} ${fmt(cy)} L ${fmt(anchorX)} ${fmt(cy)}`);
        }
      }
    } else {
      const anchorX = owner.x + owner.width;
      const anchorY = owner.y + owner.height * 0.65;
      const sorted = [...boxes].sort((a, b) => a.x - b.x);
      if (isHistoric) {
        const startPortsY = distributePorts(anchorY, Math.min(24, owner.height * 0.5), sorted.length);
        sorted.forEach((box, idx) => {
          const sx = anchorX;
          const sy = startPortsY[idx];
          const tipX = box.x + box.width / 2;
          const tipY = box.y;
          if (curved) {
            const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, Math.PI / 2);
            markers.push(geom.marker);
            paths.push(
              `M ${fmt(sx)} ${fmt(sy)} C ${fmt(tipX)} ${fmt(sy)}, ${fmt(tipX)} ${fmt(geom.backY - 14)}, ${fmt(tipX)} ${fmt(geom.backY)}`
            );
          } else {
            const angle = Math.atan2(tipY - sy, tipX - sx);
            const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle);
            markers.push(geom.marker);
            paths.push(`M ${fmt(sx)} ${fmt(sy)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
          }
        });
      } else {
        const arrow = buildMarkerGeometry("open-arrow", anchorX, anchorY, Math.PI);
        markers.push(arrow.marker);
        const maxX = Math.max(...sorted.map((b) => b.x + b.width / 2));
        paths.push(`M ${fmt(maxX)} ${fmt(anchorY)} L ${fmt(arrow.backX)} ${fmt(anchorY)}`);
        for (const box of sorted) {
          const cx = box.x + box.width / 2;
          paths.push(`M ${fmt(cx)} ${fmt(box.y)} L ${fmt(cx)} ${fmt(anchorY)}`);
        }
      }
    }
    return {
      id: `desc-rel-${owner.id}`,
      parentId: owner.id,
      kind: "descriptem",
      abstractionType: "",
      paths,
      markers,
      labels: [],
      dashed: !isHistoric,
      isError: false,
      isWarning: false
    };
  }
  if (isHistoric) {
    if (isHorizontal) {
      const sorted = [...boxes].sort((a, b) => a.y - b.y);
      const startPortsY = distributePorts(owner.y + owner.height / 2, owner.height, sorted.length);
      const startX = owner.x;
      sorted.forEach((box, idx) => {
        const startY = startPortsY[idx];
        const tipX = box.x + box.width;
        const tipY = box.y + box.height / 2;
        if (curved) {
          const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, Math.PI);
          markers.push(geom.marker);
          const dx = Math.max(12, (startX - geom.backX) * 0.5);
          paths.push(
            `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX - dx)} ${fmt(startY)}, ${fmt(geom.backX + dx)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
          );
        } else {
          const angle = Math.atan2(tipY - startY, tipX - startX);
          const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle);
          markers.push(geom.marker);
          paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
        }
      });
    } else {
      const sorted = [...boxes].sort((a, b) => a.x - b.x);
      const startPortsX = distributePorts(owner.x + owner.width / 2, owner.width, sorted.length);
      const startY = owner.y + owner.height;
      sorted.forEach((box, idx) => {
        const startX = startPortsX[idx];
        const tipX = box.x + box.width / 2;
        const tipY = box.y;
        if (curved) {
          const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, Math.PI / 2);
          markers.push(geom.marker);
          const dy = Math.max(10, (geom.backY - startY) * 0.5);
          paths.push(
            `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX)} ${fmt(startY + dy)}, ${fmt(tipX)} ${fmt(geom.backY - dy)}, ${fmt(tipX)} ${fmt(geom.backY)}`
          );
        } else {
          const angle = Math.atan2(tipY - startY, tipX - startX);
          const geom = buildMarkerGeometry("solid-triangle", tipX, tipY, angle);
          markers.push(geom.marker);
          paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`);
        }
      });
    }
  } else if (isHorizontal) {
    const ownerPortX = owner.x;
    const ownerPortY = owner.y + owner.height / 2;
    const maxDescRight = Math.max(...boxes.map((b) => b.x + b.width));
    const barX = maxDescRight + (ownerPortX - maxDescRight) * 0.45;
    const arrow = buildMarkerGeometry("open-arrow", ownerPortX, ownerPortY, 0);
    markers.push(arrow.marker);
    paths.push(`M ${fmt(barX)} ${fmt(ownerPortY)} L ${fmt(arrow.backX)} ${fmt(ownerPortY)}`);
    const centersY = boxes.map((b) => b.y + b.height / 2);
    const minY = Math.min(...centersY, ownerPortY);
    const maxY = Math.max(...centersY, ownerPortY);
    if (maxY - minY > 0.5) {
      paths.push(`M ${fmt(barX)} ${fmt(minY)} L ${fmt(barX)} ${fmt(maxY)}`);
    }
    for (const box of boxes) {
      const cy = box.y + box.height / 2;
      paths.push(`M ${fmt(box.x + box.width)} ${fmt(cy)} L ${fmt(barX)} ${fmt(cy)}`);
    }
  } else {
    const ownerPortX = owner.x + owner.width / 2;
    const ownerPortY = owner.y + owner.height;
    const minDescTop = Math.min(...boxes.map((b) => b.y));
    const barY = ownerPortY + (minDescTop - ownerPortY) * 0.55;
    const arrow = buildMarkerGeometry("open-arrow", ownerPortX, ownerPortY, -Math.PI / 2);
    markers.push(arrow.marker);
    paths.push(`M ${fmt(ownerPortX)} ${fmt(barY)} L ${fmt(ownerPortX)} ${fmt(arrow.backY)}`);
    const centersX = boxes.map((b) => b.x + b.width / 2);
    const minX = Math.min(...centersX, ownerPortX);
    const maxX = Math.max(...centersX, ownerPortX);
    if (maxX - minX > 0.5) {
      paths.push(`M ${fmt(minX)} ${fmt(barY)} L ${fmt(maxX)} ${fmt(barY)}`);
    }
    for (const box of boxes) {
      const cx = box.x + box.width / 2;
      paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(box.y)}`);
    }
  }
  return {
    id: `desc-rel-${owner.id}`,
    parentId: owner.id,
    kind: "descriptem",
    abstractionType: "",
    paths,
    markers,
    labels: [],
    dashed: !isHistoric,
    isError: false,
    isWarning: false
  };
}
function computeAllRelationGeometries(layout, options) {
  const relations = [];
  for (const group of layout.relationGroups) {
    const parent = layout.nodeById[group.parentId];
    if (!parent) continue;
    const children = group.childIds.map((id) => layout.nodeById[id]).filter((n) => Boolean(n));
    if (children.length === 0) continue;
    const useDirect = options.notation === "historic" && group.abstractionType === "specialization";
    if (useDirect) {
      relations.push(renderDirectSpecializationGroup(group, parent, children, options));
    } else {
      relations.push(renderRakeGroup(group, parent, children, options));
    }
  }
  const descByOwner = /* @__PURE__ */ new Map();
  for (const d of layout.descriptems) {
    const list = descByOwner.get(d.ownerNodeId) ?? [];
    list.push(d);
    descByOwner.set(d.ownerNodeId, list);
  }
  for (const [ownerId, boxes] of descByOwner.entries()) {
    const owner = layout.nodeById[ownerId];
    if (!owner || boxes.length === 0) continue;
    relations.push(renderDescriptemRelations(owner, boxes, options));
  }
  const isHorizontal = options.orientation === "horizontal";
  for (const cross of layout.crossEdges) {
    const parent = layout.nodeById[cross.parentId];
    const child = layout.nodeById[cross.childId];
    if (!parent || !child) continue;
    const startX = isHorizontal ? child.x + child.width : child.x + child.width / 2;
    const startY = isHorizontal ? child.y + child.height / 2 : child.y;
    const endX = isHorizontal ? parent.x : parent.x + parent.width / 2;
    const endY = isHorizontal ? parent.y + parent.height / 2 : parent.y + parent.height;
    const markers = [];
    const labels = [];
    let pathD = "";
    if (cross.isCycle) {
      const arcOffset = 34;
      const mx = (startX + endX) / 2;
      const my = Math.min(startY, endY) - arcOffset;
      const angle = Math.atan2(endY - my, endX - mx);
      const geom = buildMarkerGeometry("solid-triangle", endX, endY, angle);
      markers.push(geom.marker);
      pathD = `M ${fmt(startX)} ${fmt(startY)} Q ${fmt(mx)} ${fmt(my)}, ${fmt(geom.backX)} ${fmt(geom.backY)}`;
      labels.push({
        x: mx,
        y: my - 4,
        text: "↺ cycle",
        width: 48,
        height: 14,
        lines: ["↺ cycle"],
        kind: "cycle"
      });
    } else {
      const isHistoricAgg = options.notation === "historic" && cross.abstractionType === "aggregation";
      const markerKind = options.notation === "uml" ? cross.abstractionType === "aggregation" ? "hollow-diamond" : cross.abstractionType === "specialization" ? "hollow-triangle" : null : cross.abstractionType === "aggregation" || cross.abstractionType === "specialization" ? "solid-triangle" : null;
      const c1x = isHorizontal ? startX + Math.max(36, Math.abs(endX - startX) * 0.45) : startX;
      const c1y = isHorizontal ? startY : startY - Math.max(36, Math.abs(endY - startY) * 0.45);
      const c2x = isHorizontal ? endX - Math.max(36, Math.abs(endX - startX) * 0.45) : endX;
      const c2y = isHorizontal ? endY : endY + Math.max(36, Math.abs(endY - startY) * 0.45);
      let pStartX = startX;
      let pStartY = startY;
      let pEndX = endX;
      let pEndY = endY;
      if (markerKind) {
        if (isHistoricAgg) {
          const angle = isHorizontal ? Math.PI : Math.PI / 2;
          const geom = buildMarkerGeometry(markerKind, startX, startY, angle);
          markers.push(geom.marker);
          pStartX = geom.backX;
          pStartY = geom.backY;
        } else {
          const angle = isHorizontal ? 0 : -Math.PI / 2;
          const geom = buildMarkerGeometry(markerKind, endX, endY, angle);
          markers.push(geom.marker);
          pEndX = geom.backX;
          pEndY = geom.backY;
        }
      }
      pathD = `M ${fmt(pStartX)} ${fmt(pStartY)} C ${fmt(c1x)} ${fmt(c1y)}, ${fmt(c2x)} ${fmt(c2y)}, ${fmt(pEndX)} ${fmt(pEndY)}`;
    }
    relations.push({
      id: cross.id,
      parentId: cross.parentId,
      childId: cross.childId,
      kind: cross.isCycle ? "cycle" : "cross",
      abstractionType: cross.abstractionType,
      paths: [pathD],
      markers,
      labels,
      dashed: true,
      isError: cross.isCycle || cross.hasConflict,
      isWarning: !cross.isCycle && !cross.hasConflict
    });
  }
  return relations;
}
export {
  computeAllRelationGeometries as a,
  buildMarkerGeometry as b,
  computeSynchronicLayout as c
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZWRnZUdlb21ldHJ5LUtWZzVHYVoyLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL2xheW91dC50cyIsIi4uLy4uLy4uL3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvZWRnZUdlb21ldHJ5LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogUHVyZSBUeXBlU2NyaXB0IGxheW91dCBlbmdpbmUgZm9yIHN5bmNocm9uaWMgZ3JhcGhzIChmb3Jlc3RzICYgREFHcykuXG4gKlxuICogS2V5IHZpc3VhbCBndWFyYW50ZWVzOlxuICogMS4gVW5pZm9ybSBub2RlIHNpemluZzogZXZlcnkgY2F0ZWdvcnkgbm9kZSBpbiB0aGUgZ3JhcGggc2hhcmVzIHRoZSBleGFjdCBzYW1lXG4gKiAgICB3aWR0aCBhbmQgaGVpZ2h0IChgdW5pZm9ybVcgw5cgdW5pZm9ybUhgKSBmb3IgY2xlYW4gYXJjaGl0ZWN0dXJhbCByaHl0aG0uXG4gKiAyLiBMZWZ0IC8gQm90dG9tIGxlYWYgYWxpZ25tZW50OlxuICogICAgLSBIb3Jpem9udGFsOiBkZXNjcmlwdGVtcyBhbGlnbmVkIG9uIHRoZSBmYXIgbGVmdCwgbGVhdmVzIGFsaWduZWQgb24gY29sdW1uIDAsXG4gKiAgICAgIGFic3RyYWN0aW5nIGxlZnQtdG8tcmlnaHQgdG93YXJkIHJvb3RzLlxuICogICAgLSBWZXJ0aWNhbDogZGVzY3JpcHRlbXMgYWxpZ25lZCBvbiB0aGUgZmFyIGJvdHRvbSwgbGVhdmVzIGFsaWduZWQgb24gcm93IDAsXG4gKiAgICAgIGFic3RyYWN0aW5nIGJvdHRvbS10by10b3AgdG93YXJkIHJvb3RzLlxuICogMy4gVW5icm9rZW4gb2RkLWJyYW5jaCByYWtlczogd2hlbiBhIHBhcmVudCBoYXMgYW4gb2RkIG51bWJlciBvZiBjaGlsZHJlbiwgaXQgaXNcbiAqICAgIGFsaWduZWQgZGlyZWN0bHkgd2l0aCBpdHMgbWlkZGxlIGNoaWxkIHNvIHRoZSBjZW50cmFsIHRpbmUgYW5kIHBhcmVudCBzdGVtIGZvcm1cbiAqICAgIGEgc2luZ2xlIGNvbnRpbnVvdXMgc3RyYWlnaHQgbGluZSB3aXRoIHplcm8ga2luay5cbiAqL1xuXG5pbXBvcnQgdHlwZSB7XG4gIExheW91dENhdGVnb3J5Tm9kZSxcbiAgTGF5b3V0Q3Jvc3NFZGdlLFxuICBMYXlvdXREZXNjcmlwdGVtQm94LFxuICBMYXlvdXRSZWxhdGlvbkdyb3VwLFxuICBTeW5jaHJvbmljR3JhcGhEYXRhLFxuICBTeW5jaHJvbmljR3JhcGhFZGdlLFxuICBTeW5jaHJvbmljR3JhcGhOb2RlLFxuICBTeW5jaHJvbmljTGF5b3V0T3B0aW9ucyxcbiAgU3luY2hyb25pY0xheW91dFJlc3VsdFxufSBmcm9tICcuL3R5cGVzJ1xuXG5pbnRlcmZhY2UgTWV0cmljcyB7XG4gIHBhZGRpbmc6IG51bWJlclxuICBub2RlTWluV2lkdGg6IG51bWJlclxuICBub2RlTWF4V2lkdGg6IG51bWJlclxuICBub2RlTWluSGVpZ2h0OiBudW1iZXJcbiAgbm9kZVBhZFg6IG51bWJlclxuICBub2RlUGFkWTogbnVtYmVyXG4gIGxpbmVIZWlnaHQ6IG51bWJlclxuICBjaGFyV2lkdGg6IG51bWJlclxuICBtYXhOb2RlTGluZXM6IG51bWJlclxuICBkZXNjV2lkdGg6IG51bWJlclxuICBkZXNjUGFkWDogbnVtYmVyXG4gIGRlc2NQYWRZOiBudW1iZXJcbiAgZGVzY0xpbmVIZWlnaHQ6IG51bWJlclxuICBkZXNjQ2hhcldpZHRoOiBudW1iZXJcbiAgbWF4RGVzY0xpbmVzOiBudW1iZXJcbiAgc2libGluZ0dhcDogbnVtYmVyXG4gIHJvb3RHYXA6IG51bWJlclxuICBsZXZlbEdhcEg6IG51bWJlclxuICBsZXZlbEdhcFY6IG51bWJlclxuICBkZXNjR2FwSDogbnVtYmVyXG4gIGRlc2NHYXBWOiBudW1iZXJcbn1cblxuZnVuY3Rpb24gZ2V0TWV0cmljcyhjb21wYWN0OiBib29sZWFuLCBtaW5pOiBib29sZWFuKTogTWV0cmljcyB7XG4gIGlmIChtaW5pKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHBhZGRpbmc6IDMsXG4gICAgICBub2RlTWluV2lkdGg6IDUyLFxuICAgICAgbm9kZU1heFdpZHRoOiA1MixcbiAgICAgIG5vZGVNaW5IZWlnaHQ6IDEzLFxuICAgICAgbm9kZVBhZFg6IDMsXG4gICAgICBub2RlUGFkWTogMSxcbiAgICAgIGxpbmVIZWlnaHQ6IDguNSxcbiAgICAgIGNoYXJXaWR0aDogNC4xLFxuICAgICAgbWF4Tm9kZUxpbmVzOiAxLFxuICAgICAgZGVzY1dpZHRoOiA5NixcbiAgICAgIGRlc2NQYWRYOiA0LFxuICAgICAgZGVzY1BhZFk6IDIsXG4gICAgICBkZXNjTGluZUhlaWdodDogOSxcbiAgICAgIGRlc2NDaGFyV2lkdGg6IDQuNCxcbiAgICAgIG1heERlc2NMaW5lczogMixcbiAgICAgIHNpYmxpbmdHYXA6IDIsXG4gICAgICByb290R2FwOiA1LFxuICAgICAgbGV2ZWxHYXBIOiAxNSxcbiAgICAgIGxldmVsR2FwVjogMTMsXG4gICAgICBkZXNjR2FwSDogMTQsXG4gICAgICBkZXNjR2FwVjogMTJcbiAgICB9XG4gIH1cbiAgaWYgKGNvbXBhY3QpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGFkZGluZzogMjQsXG4gICAgICBub2RlTWluV2lkdGg6IDEzOCxcbiAgICAgIG5vZGVNYXhXaWR0aDogMTc4LFxuICAgICAgbm9kZU1pbkhlaWdodDogMzYsXG4gICAgICBub2RlUGFkWDogMTAsXG4gICAgICBub2RlUGFkWTogNixcbiAgICAgIGxpbmVIZWlnaHQ6IDE1LFxuICAgICAgY2hhcldpZHRoOiA2LjgsXG4gICAgICBtYXhOb2RlTGluZXM6IDIsXG4gICAgICBkZXNjV2lkdGg6IDE4NSxcbiAgICAgIGRlc2NQYWRYOiA4LFxuICAgICAgZGVzY1BhZFk6IDUsXG4gICAgICBkZXNjTGluZUhlaWdodDogMTMuNSxcbiAgICAgIGRlc2NDaGFyV2lkdGg6IDUuOSxcbiAgICAgIG1heERlc2NMaW5lczogMyxcbiAgICAgIHNpYmxpbmdHYXA6IDEwLFxuICAgICAgcm9vdEdhcDogMjYsXG4gICAgICBsZXZlbEdhcEg6IDY0LFxuICAgICAgbGV2ZWxHYXBWOiA1NCxcbiAgICAgIGRlc2NHYXBIOiA0MixcbiAgICAgIGRlc2NHYXBWOiAzNFxuICAgIH1cbiAgfVxuICByZXR1cm4ge1xuICAgIHBhZGRpbmc6IDMyLFxuICAgIG5vZGVNaW5XaWR0aDogMTU4LFxuICAgIG5vZGVNYXhXaWR0aDogMjA4LFxuICAgIG5vZGVNaW5IZWlnaHQ6IDQyLFxuICAgIG5vZGVQYWRYOiAxMixcbiAgICBub2RlUGFkWTogOCxcbiAgICBsaW5lSGVpZ2h0OiAxNyxcbiAgICBjaGFyV2lkdGg6IDcuNCxcbiAgICBtYXhOb2RlTGluZXM6IDMsXG4gICAgZGVzY1dpZHRoOiAyMjgsXG4gICAgZGVzY1BhZFg6IDEwLFxuICAgIGRlc2NQYWRZOiA3LFxuICAgIGRlc2NMaW5lSGVpZ2h0OiAxNSxcbiAgICBkZXNjQ2hhcldpZHRoOiA2LjQsXG4gICAgbWF4RGVzY0xpbmVzOiA0LFxuICAgIHNpYmxpbmdHYXA6IDE0LFxuICAgIHJvb3RHYXA6IDM2LFxuICAgIGxldmVsR2FwSDogODIsXG4gICAgbGV2ZWxHYXBWOiA2NixcbiAgICBkZXNjR2FwSDogNTIsXG4gICAgZGVzY0dhcFY6IDQyXG4gIH1cbn1cblxuLyoqXG4gKiBXb3JkLXdyYXAgYSBsYWJlbCBpbnRvIGF0IG1vc3QgYG1heExpbmVzYCBsaW5lcywgYWRkaW5nIGFuIGVsbGlwc2lzIG9ubHlcbiAqIHdoZW4gdGhlIHRleHQgZXhjZWVkcyB0aGUgbGluZSBidWRnZXQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB3cmFwVGV4dCh0ZXh0OiBzdHJpbmcsIG1heENoYXJzOiBudW1iZXIsIG1heExpbmVzOiBudW1iZXIpOiBzdHJpbmdbXSB7XG4gIGNvbnN0IGNsZWFuID0gKHRleHQgfHwgJycpLnJlcGxhY2UoL1xccysvZywgJyAnKS50cmltKClcbiAgaWYgKCFjbGVhbikgcmV0dXJuIFsnJ11cblxuICBjb25zdCB3b3JkcyA9IGNsZWFuLnNwbGl0KCcgJylcbiAgY29uc3QgbGluZXM6IHN0cmluZ1tdID0gW11cbiAgbGV0IGN1cnJlbnQgPSAnJ1xuXG4gIGZvciAoY29uc3Qgd29yZCBvZiB3b3Jkcykge1xuICAgIGlmICghY3VycmVudCkge1xuICAgICAgaWYgKHdvcmQubGVuZ3RoIDw9IG1heENoYXJzKSB7XG4gICAgICAgIGN1cnJlbnQgPSB3b3JkXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsZXQgcmVzdCA9IHdvcmRcbiAgICAgICAgd2hpbGUgKHJlc3QubGVuZ3RoID4gbWF4Q2hhcnMgJiYgbGluZXMubGVuZ3RoIDwgbWF4TGluZXMgLSAxKSB7XG4gICAgICAgICAgbGluZXMucHVzaChyZXN0LnNsaWNlKDAsIG1heENoYXJzIC0gMSkgKyAn4oCTJylcbiAgICAgICAgICByZXN0ID0gcmVzdC5zbGljZShtYXhDaGFycyAtIDEpXG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudCA9IHJlc3RcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGN1cnJlbnQubGVuZ3RoICsgMSArIHdvcmQubGVuZ3RoIDw9IG1heENoYXJzKSB7XG4gICAgICBjdXJyZW50ID0gYCR7Y3VycmVudH0gJHt3b3JkfWBcbiAgICB9IGVsc2Uge1xuICAgICAgbGluZXMucHVzaChjdXJyZW50KVxuICAgICAgY3VycmVudCA9IHdvcmRcbiAgICAgIGlmIChsaW5lcy5sZW5ndGggPT09IG1heExpbmVzKSB7XG4gICAgICAgIGJyZWFrXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgaWYgKGN1cnJlbnQgJiYgbGluZXMubGVuZ3RoIDwgbWF4TGluZXMpIHtcbiAgICBsaW5lcy5wdXNoKGN1cnJlbnQpXG4gIH1cblxuICBpZiAobGluZXMubGVuZ3RoID49IG1heExpbmVzKSB7XG4gICAgY29uc3Qgam9pbmVkV29yZHMgPSB3b3Jkcy5qb2luKCcgJylcbiAgICBjb25zdCByZW5kZXJlZCA9IGxpbmVzLnNsaWNlKDAsIG1heExpbmVzKS5qb2luKCcgJylcbiAgICBpZiAocmVuZGVyZWQubGVuZ3RoIDwgam9pbmVkV29yZHMubGVuZ3RoIHx8IGxpbmVzW21heExpbmVzIC0gMV0hLmxlbmd0aCA+IG1heENoYXJzKSB7XG4gICAgICBjb25zdCBsYXN0ID0gbGluZXNbbWF4TGluZXMgLSAxXSFcbiAgICAgIGxpbmVzW21heExpbmVzIC0gMV0gPVxuICAgICAgICBsYXN0Lmxlbmd0aCA+PSBtYXhDaGFycyA/IGAke2xhc3Quc2xpY2UoMCwgTWF0aC5tYXgoMSwgbWF4Q2hhcnMgLSAxKSl94oCmYCA6IGAke2xhc3R94oCmYFxuICAgIH1cbiAgICByZXR1cm4gbGluZXMuc2xpY2UoMCwgbWF4TGluZXMpXG4gIH1cblxuICByZXR1cm4gbGluZXNcbn1cblxuaW50ZXJmYWNlIFRyZWVCdWlsZE5vZGUge1xuICBpZDogc3RyaW5nXG4gIG5vZGU6IFN5bmNocm9uaWNHcmFwaE5vZGVcbiAgZGVwdGg6IG51bWJlclxuICAvKiogMCBmb3IgbGVhZi9jb2xsYXBzZWQgbm9kZXMsIDEgKyBtYXgoY2hpbGQubGV2ZWxGcm9tTGVhZikgZm9yIHBhcmVudHMuICovXG4gIGxldmVsRnJvbUxlYWY6IG51bWJlclxuICBjaGlsZHJlbjogVHJlZUJ1aWxkTm9kZVtdXG4gIGlzTGVhZjogYm9vbGVhblxuICBpc0NvbGxhcHNlZDogYm9vbGVhblxuICBoaWRkZW5EZXNjZW5kYW50Q291bnQ6IG51bWJlclxuICB3aWR0aDogbnVtYmVyXG4gIGhlaWdodDogbnVtYmVyXG4gIGxpbmVzOiBzdHJpbmdbXVxuICBkZXNjQm94ZXM6IEFycmF5PHtcbiAgICBpZDogc3RyaW5nXG4gICAgZGVzY3JpcHRlbUlkOiBzdHJpbmdcbiAgICB3aWR0aDogbnVtYmVyXG4gICAgaGVpZ2h0OiBudW1iZXJcbiAgICBsaW5lczogc3RyaW5nW11cbiAgICBmdWxsVGV4dDogc3RyaW5nXG4gICAgaW50ZXJ2aWV3TGFiZWw/OiBzdHJpbmcgfCB1bmRlZmluZWRcbiAgICByb3RhdGVkOiBib29sZWFuXG4gIH0+XG4gIC8qKiBTdWJ0cmVlIGJvdW5kaW5nIHNwYW4gYWxvbmcgdGhlIHRyYW5zdmVyc2UgYXhpcyAoaGVpZ2h0IGluIEgsIHdpZHRoIGluIFYpLiAqL1xuICBzcGFuOiBudW1iZXJcbiAgeDogbnVtYmVyXG4gIHk6IG51bWJlclxufVxuXG5mdW5jdGlvbiBjbGFtcCh2YWw6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KG1pbiwgTWF0aC5taW4obWF4LCB2YWwpKVxufVxuXG5mdW5jdGlvbiBtZWFzdXJlQ2F0ZWdvcnlUZXh0KFxuICBub2RlOiBTeW5jaHJvbmljR3JhcGhOb2RlLFxuICBtZXRyaWNzOiBNZXRyaWNzXG4pOiB7IGRlc2lyZWRXaWR0aDogbnVtYmVyOyBkZXNpcmVkSGVpZ2h0OiBudW1iZXI7IGxpbmVzOiBzdHJpbmdbXSB9IHtcbiAgLy8gUmVzZXJ2ZSByb29tIGZvciBsZWZ0IFMtaW4tc3F1YXJlIGljb24gKyByaWdodCBicnVzaCwgY29tbWVudCwgYW5kIDMtZG90cyBpY29uc1xuICBjb25zdCBjaHJvbWVXaWR0aCA9IG1ldHJpY3Mubm9kZU1pbldpZHRoIDwgMTAwID8gNiA6IDY0XG4gIGNvbnN0IHVzYWJsZU1heFdpZHRoID0gTWF0aC5tYXgoNTQsIG1ldHJpY3Mubm9kZU1heFdpZHRoIC0gbWV0cmljcy5ub2RlUGFkWCAqIDIgLSBjaHJvbWVXaWR0aClcbiAgY29uc3QgbWF4Q2hhcnMgPSBNYXRoLm1heCg5LCBNYXRoLmZsb29yKHVzYWJsZU1heFdpZHRoIC8gbWV0cmljcy5jaGFyV2lkdGgpKVxuICBjb25zdCBsaW5lcyA9IHdyYXBUZXh0KG5vZGUubmFtZSwgbWF4Q2hhcnMsIG1ldHJpY3MubWF4Tm9kZUxpbmVzKVxuXG4gIGNvbnN0IGxvbmdlc3RMaW5lID0gTWF0aC5tYXgoLi4ubGluZXMubWFwKChsKSA9PiBsLmxlbmd0aCksIDQpXG4gIGNvbnN0IHRleHRXaWR0aCA9IGxvbmdlc3RMaW5lICogbWV0cmljcy5jaGFyV2lkdGhcbiAgY29uc3QgZGVzaXJlZFdpZHRoID0gTWF0aC5taW4oXG4gICAgbWV0cmljcy5ub2RlTWF4V2lkdGgsXG4gICAgTWF0aC5tYXgobWV0cmljcy5ub2RlTWluV2lkdGgsIE1hdGguY2VpbCh0ZXh0V2lkdGggKyBtZXRyaWNzLm5vZGVQYWRYICogMiArIGNocm9tZVdpZHRoKSlcbiAgKVxuICBjb25zdCBkZXNpcmVkSGVpZ2h0ID0gTWF0aC5tYXgoXG4gICAgbWV0cmljcy5ub2RlTWluSGVpZ2h0LFxuICAgIGxpbmVzLmxlbmd0aCAqIG1ldHJpY3MubGluZUhlaWdodCArIG1ldHJpY3Mubm9kZVBhZFkgKiAyXG4gIClcblxuICByZXR1cm4geyBkZXNpcmVkV2lkdGgsIGRlc2lyZWRIZWlnaHQsIGxpbmVzIH1cbn1cblxuZnVuY3Rpb24gbWVhc3VyZURlc2NyaXB0ZW1Cb3goXG4gIHRleHQ6IHN0cmluZyxcbiAgbWV0cmljczogTWV0cmljcyxcbiAgcm90YXRlZDogYm9vbGVhblxuKTogeyB3aWR0aDogbnVtYmVyOyBoZWlnaHQ6IG51bWJlcjsgbGluZXM6IHN0cmluZ1tdOyByb3RhdGVkOiBib29sZWFuIH0ge1xuICBjb25zdCBxdW90ZUljb25SZXNlcnZlID0gMThcbiAgaWYgKHJvdGF0ZWQpIHtcbiAgICBjb25zdCB0YWxsU3BhbiA9IE1hdGgubWluKDIwMCwgTWF0aC5tYXgoMTM2LCBNYXRoLnJvdW5kKG1ldHJpY3MuZGVzY1dpZHRoICogMC44KSkpXG4gICAgY29uc3QgdXNhYmxlU3BhbiA9IHRhbGxTcGFuIC0gbWV0cmljcy5kZXNjUGFkWCAqIDIgLSBxdW90ZUljb25SZXNlcnZlXG4gICAgY29uc3QgbWF4Q2hhcnMgPSBNYXRoLm1heCgxMiwgTWF0aC5mbG9vcih1c2FibGVTcGFuIC8gbWV0cmljcy5kZXNjQ2hhcldpZHRoKSlcbiAgICBjb25zdCBsaW5lcyA9IHdyYXBUZXh0KHRleHQsIG1heENoYXJzLCAzKVxuICAgIGNvbnN0IHdpZHRoID0gTWF0aC5tYXgoXG4gICAgICAyNCxcbiAgICAgIE1hdGguY2VpbChsaW5lcy5sZW5ndGggKiBtZXRyaWNzLmRlc2NMaW5lSGVpZ2h0ICsgbWV0cmljcy5kZXNjUGFkWSAqIDIpXG4gICAgKVxuICAgIGNvbnN0IGxvbmdlc3QgPSBNYXRoLm1heCguLi5saW5lcy5tYXAoKGwpID0+IGwubGVuZ3RoKSwgOClcbiAgICBjb25zdCBoZWlnaHQgPSBNYXRoLm1pbihcbiAgICAgIHRhbGxTcGFuLFxuICAgICAgTWF0aC5tYXgoODgsIE1hdGguY2VpbChsb25nZXN0ICogbWV0cmljcy5kZXNjQ2hhcldpZHRoICsgbWV0cmljcy5kZXNjUGFkWCAqIDIgKyBxdW90ZUljb25SZXNlcnZlKSlcbiAgICApXG4gICAgcmV0dXJuIHsgd2lkdGgsIGhlaWdodCwgbGluZXMsIHJvdGF0ZWQ6IHRydWUgfVxuICB9XG5cbiAgY29uc3QgdXNhYmxlV2lkdGggPSBtZXRyaWNzLmRlc2NXaWR0aCAtIG1ldHJpY3MuZGVzY1BhZFggKiAyIC0gcXVvdGVJY29uUmVzZXJ2ZVxuICBjb25zdCBtYXhDaGFycyA9IE1hdGgubWF4KDEyLCBNYXRoLmZsb29yKHVzYWJsZVdpZHRoIC8gbWV0cmljcy5kZXNjQ2hhcldpZHRoKSlcbiAgY29uc3QgbGluZXMgPSB3cmFwVGV4dCh0ZXh0LCBtYXhDaGFycywgbWV0cmljcy5tYXhEZXNjTGluZXMpXG4gIGNvbnN0IHdpZHRoID0gbWV0cmljcy5kZXNjV2lkdGhcbiAgY29uc3QgaGVpZ2h0ID0gTWF0aC5tYXgoXG4gICAgbWV0cmljcy5kZXNjTGluZUhlaWdodCArIG1ldHJpY3MuZGVzY1BhZFkgKiAyLFxuICAgIGxpbmVzLmxlbmd0aCAqIG1ldHJpY3MuZGVzY0xpbmVIZWlnaHQgKyBtZXRyaWNzLmRlc2NQYWRZICogMlxuICApXG4gIHJldHVybiB7IHdpZHRoLCBoZWlnaHQsIGxpbmVzLCByb3RhdGVkOiBmYWxzZSB9XG59XG5cbi8qKlxuICogQ29tcHV0ZSB0aGUgY29tcGxldGUgMkQgcGl4ZWwgbGF5b3V0IGZvciBhIGBTeW5jaHJvbmljR3JhcGhEYXRhYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVTeW5jaHJvbmljTGF5b3V0KFxuICBkYXRhOiBTeW5jaHJvbmljR3JhcGhEYXRhLFxuICBvcHRpb25zOiBTeW5jaHJvbmljTGF5b3V0T3B0aW9uc1xuKTogU3luY2hyb25pY0xheW91dFJlc3VsdCB7XG4gIGNvbnN0IGlzTWluaSA9IEJvb2xlYW4ob3B0aW9ucy5taW5pKVxuICBjb25zdCBtZXRyaWNzID0gZ2V0TWV0cmljcyhvcHRpb25zLmNvbXBhY3QsIGlzTWluaSlcbiAgY29uc3Qgbm9kZU1hcCA9IG5ldyBNYXA8c3RyaW5nLCBTeW5jaHJvbmljR3JhcGhOb2RlPigpXG4gIGZvciAoY29uc3QgbiBvZiBkYXRhLm5vZGVzKSB7XG4gICAgbm9kZU1hcC5zZXQobi5pZCwgbilcbiAgfVxuXG4gIGNvbnN0IGVkZ2VzQnlQYXJlbnQgPSBuZXcgTWFwPHN0cmluZywgU3luY2hyb25pY0dyYXBoRWRnZVtdPigpXG4gIGZvciAoY29uc3QgZSBvZiBkYXRhLmVkZ2VzKSB7XG4gICAgaWYgKCFub2RlTWFwLmhhcyhlLnBhcmVudElkKSB8fCAhbm9kZU1hcC5oYXMoZS5jaGlsZElkKSkgY29udGludWVcbiAgICBjb25zdCBsaXN0ID0gZWRnZXNCeVBhcmVudC5nZXQoZS5wYXJlbnRJZCkgPz8gW11cbiAgICBsaXN0LnB1c2goZSlcbiAgICBlZGdlc0J5UGFyZW50LnNldChlLnBhcmVudElkLCBsaXN0KVxuICB9XG5cbiAgY29uc3QgY2xhaW1lZCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGNvbnN0IGhpZGRlbkJ5Q29sbGFwc2UgPSBuZXcgU2V0PHN0cmluZz4oKVxuICBjb25zdCBjcm9zc0VkZ2VzOiBMYXlvdXRDcm9zc0VkZ2VbXSA9IFtdXG4gIGNvbnN0IHJlbGF0aW9uR3JvdXBzOiBMYXlvdXRSZWxhdGlvbkdyb3VwW10gPSBbXVxuXG4gIC8vIFByZWNvbXB1dGUgZnVsbC1ncmFwaCBzdHJ1Y3R1cmFsIGxldmVsRnJvbUxlYWYgKGluZGVwZW5kZW50IG9mIGNvbGxhcHNlZE5vZGVJZHMpXG4gIC8vIHNvIGNvbGxhcHNpbmcgYSBwYXJlbnQga2VlcHMgaXQgZmlybWx5IGluIGl0cyBvcmlnaW5hbCBjb2x1bW4vcm93IGluc3RlYWQgb2YganVtcGluZy5cbiAgY29uc3QgZnVsbExldmVsRnJvbUxlYWYgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpXG4gIGZ1bmN0aW9uIGNvbXB1dGVGdWxsTGV2ZWwobm9kZUlkOiBzdHJpbmcsIHZpc2l0aW5nOiBTZXQ8c3RyaW5nPik6IG51bWJlciB7XG4gICAgY29uc3QgY2FjaGVkID0gZnVsbExldmVsRnJvbUxlYWYuZ2V0KG5vZGVJZClcbiAgICBpZiAoY2FjaGVkICE9PSB1bmRlZmluZWQpIHJldHVybiBjYWNoZWRcbiAgICBpZiAodmlzaXRpbmcuaGFzKG5vZGVJZCkpIHJldHVybiAwXG4gICAgdmlzaXRpbmcuYWRkKG5vZGVJZClcbiAgICBjb25zdCBvdXQgPSBlZGdlc0J5UGFyZW50LmdldChub2RlSWQpID8/IFtdXG4gICAgbGV0IGx2bCA9IDBcbiAgICBmb3IgKGNvbnN0IGUgb2Ygb3V0KSB7XG4gICAgICBpZiAoIXZpc2l0aW5nLmhhcyhlLmNoaWxkSWQpKSB7XG4gICAgICAgIGx2bCA9IE1hdGgubWF4KGx2bCwgMSArIGNvbXB1dGVGdWxsTGV2ZWwoZS5jaGlsZElkLCB2aXNpdGluZykpXG4gICAgICB9XG4gICAgfVxuICAgIHZpc2l0aW5nLmRlbGV0ZShub2RlSWQpXG4gICAgZnVsbExldmVsRnJvbUxlYWYuc2V0KG5vZGVJZCwgbHZsKVxuICAgIHJldHVybiBsdmxcbiAgfVxuICBmb3IgKGNvbnN0IG4gb2YgZGF0YS5ub2Rlcykge1xuICAgIGNvbXB1dGVGdWxsTGV2ZWwobi5pZCwgbmV3IFNldCgpKVxuICB9XG5cbiAgZnVuY3Rpb24gbWFya0NvbGxhcHNlZERlc2NlbmRhbnRzKG5vZGVJZDogc3RyaW5nKTogbnVtYmVyIHtcbiAgICBsZXQgY291bnQgPSAwXG4gICAgZm9yIChjb25zdCBlIG9mIGVkZ2VzQnlQYXJlbnQuZ2V0KG5vZGVJZCkgPz8gW10pIHtcbiAgICAgIGlmIChoaWRkZW5CeUNvbGxhcHNlLmhhcyhlLmNoaWxkSWQpIHx8IGNsYWltZWQuaGFzKGUuY2hpbGRJZCkpIGNvbnRpbnVlXG4gICAgICBoaWRkZW5CeUNvbGxhcHNlLmFkZChlLmNoaWxkSWQpXG4gICAgICBjb3VudCArPSAxICsgbWFya0NvbGxhcHNlZERlc2NlbmRhbnRzKGUuY2hpbGRJZClcbiAgICB9XG4gICAgcmV0dXJuIGNvdW50XG4gIH1cblxuICBjb25zdCBhbGxCdWlsdE5vZGVzOiBUcmVlQnVpbGROb2RlW10gPSBbXVxuXG4gIGZ1bmN0aW9uIGJ1aWxkVHJlZShcbiAgICBub2RlSWQ6IHN0cmluZyxcbiAgICBkZXB0aDogbnVtYmVyLFxuICAgIGFuY2VzdG9yczogU2V0PHN0cmluZz5cbiAgKTogVHJlZUJ1aWxkTm9kZSB8IG51bGwge1xuICAgIGNvbnN0IG5vZGUgPSBub2RlTWFwLmdldChub2RlSWQpXG4gICAgaWYgKCFub2RlKSByZXR1cm4gbnVsbFxuXG4gICAgY2xhaW1lZC5hZGQobm9kZUlkKVxuICAgIGNvbnN0IG5leHRBbmNlc3RvcnMgPSBuZXcgU2V0KGFuY2VzdG9ycylcbiAgICBuZXh0QW5jZXN0b3JzLmFkZChub2RlSWQpXG5cbiAgICBjb25zdCBvdXRFZGdlcyA9IGVkZ2VzQnlQYXJlbnQuZ2V0KG5vZGVJZCkgPz8gW11cbiAgICBjb25zdCBpc0NvbGxhcHNlZCA9ICFpc01pbmkgJiYgb3B0aW9ucy5jb2xsYXBzZWROb2RlSWRzLmhhcyhub2RlSWQpICYmIG91dEVkZ2VzLmxlbmd0aCA+IDBcbiAgICBjb25zdCBjaGlsZHJlbjogVHJlZUJ1aWxkTm9kZVtdID0gW11cbiAgICBjb25zdCBncm91cENoaWxkSWRzOiBzdHJpbmdbXSA9IFtdXG4gICAgY29uc3QgZ3JvdXBFZGdlQ291bnRzOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge31cbiAgICBsZXQgZ3JvdXBIYXNDb25mbGljdCA9IEJvb2xlYW4oXG4gICAgICBub2RlLmVycm9ycz8uc29tZSgoZXJyKSA9PiBlcnIudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygnYWJzdHJhY3Rpb24nKSlcbiAgICApXG5cbiAgICBpZiAoIWlzQ29sbGFwc2VkKSB7XG4gICAgICBmb3IgKGNvbnN0IGUgb2Ygb3V0RWRnZXMpIHtcbiAgICAgICAgaWYgKG5leHRBbmNlc3RvcnMuaGFzKGUuY2hpbGRJZCkpIHtcbiAgICAgICAgICBjcm9zc0VkZ2VzLnB1c2goe1xuICAgICAgICAgICAgaWQ6IGUuaWQsXG4gICAgICAgICAgICBwYXJlbnRJZDogZS5wYXJlbnRJZCxcbiAgICAgICAgICAgIGNoaWxkSWQ6IGUuY2hpbGRJZCxcbiAgICAgICAgICAgIGFic3RyYWN0aW9uVHlwZTogZS5hYnN0cmFjdGlvblR5cGUsXG4gICAgICAgICAgICBjb3VudDogZS5jb3VudCxcbiAgICAgICAgICAgIGlzQ3ljbGU6IHRydWUsXG4gICAgICAgICAgICBoYXNDb25mbGljdDogQm9vbGVhbihlLmhhc0NvbmZsaWN0KVxuICAgICAgICAgIH0pXG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuICAgICAgICBpZiAoY2xhaW1lZC5oYXMoZS5jaGlsZElkKSkge1xuICAgICAgICAgIGNyb3NzRWRnZXMucHVzaCh7XG4gICAgICAgICAgICBpZDogZS5pZCxcbiAgICAgICAgICAgIHBhcmVudElkOiBlLnBhcmVudElkLFxuICAgICAgICAgICAgY2hpbGRJZDogZS5jaGlsZElkLFxuICAgICAgICAgICAgYWJzdHJhY3Rpb25UeXBlOiBlLmFic3RyYWN0aW9uVHlwZSxcbiAgICAgICAgICAgIGNvdW50OiBlLmNvdW50LFxuICAgICAgICAgICAgaXNDeWNsZTogZmFsc2UsXG4gICAgICAgICAgICBoYXNDb25mbGljdDogQm9vbGVhbihlLmhhc0NvbmZsaWN0KVxuICAgICAgICAgIH0pXG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGNoaWxkVHJlZSA9IGJ1aWxkVHJlZShlLmNoaWxkSWQsIGRlcHRoICsgMSwgbmV4dEFuY2VzdG9ycylcbiAgICAgICAgaWYgKGNoaWxkVHJlZSkge1xuICAgICAgICAgIGNoaWxkcmVuLnB1c2goY2hpbGRUcmVlKVxuICAgICAgICAgIGdyb3VwQ2hpbGRJZHMucHVzaChjaGlsZFRyZWUuaWQpXG4gICAgICAgICAgaWYgKGUuY291bnQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgZ3JvdXBFZGdlQ291bnRzW2NoaWxkVHJlZS5pZF0gPSBlLmNvdW50XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChlLmhhc0NvbmZsaWN0KSB7XG4gICAgICAgICAgICBncm91cEhhc0NvbmZsaWN0ID0gdHJ1ZVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChncm91cENoaWxkSWRzLmxlbmd0aCA+IDApIHtcbiAgICAgIHJlbGF0aW9uR3JvdXBzLnB1c2goe1xuICAgICAgICBpZDogYHJlbC0ke25vZGVJZH1gLFxuICAgICAgICBwYXJlbnRJZDogbm9kZUlkLFxuICAgICAgICBjaGlsZElkczogZ3JvdXBDaGlsZElkcyxcbiAgICAgICAgYWJzdHJhY3Rpb25UeXBlOiBub2RlLmFic3RyYWN0aW9uVHlwZSxcbiAgICAgICAgY3JpdGVyaW9uOiBub2RlLmNyaXRlcmlvbixcbiAgICAgICAgaGFzQ29uZmxpY3Q6IGdyb3VwSGFzQ29uZmxpY3QsXG4gICAgICAgIGVkZ2VDb3VudHM6IGdyb3VwRWRnZUNvdW50c1xuICAgICAgfSlcbiAgICB9XG5cbiAgICBjb25zdCBpc0xlYWYgPSBvdXRFZGdlcy5sZW5ndGggPT09IDBcbiAgICBjb25zdCBzaG93RGVzY3JpcHRlbXMgPVxuICAgICAgIWlzTWluaSAmJlxuICAgICAgIWlzQ29sbGFwc2VkICYmXG4gICAgICBub2RlLmRlc2NyaXB0ZW1zLmxlbmd0aCA+IDAgJiZcbiAgICAgIChvcHRpb25zLmRlc2NyaXB0ZW1zTW9kZSA9PT0gJ2FsbCcgfHwgKG9wdGlvbnMuZGVzY3JpcHRlbXNNb2RlID09PSAnbGVhdmVzJyAmJiBpc0xlYWYpKVxuXG4gICAgY29uc3QgdXNlUm90YXRlZERlc2MgPVxuICAgICAgb3B0aW9ucy5vcmllbnRhdGlvbiA9PT0gJ3ZlcnRpY2FsJyAmJiBCb29sZWFuKG9wdGlvbnMudmVydGljYWxEZXNjcmlwdGVtcylcblxuICAgIGNvbnN0IGRlc2NCb3hlcyA9IHNob3dEZXNjcmlwdGVtc1xuICAgICAgPyBub2RlLmRlc2NyaXB0ZW1zLm1hcCgoZCwgaWR4KSA9PiB7XG4gICAgICAgICAgY29uc3QgZGlzcGxheSA9IG9wdGlvbnMuc2hvcnRlbkRlc2NyaXB0ZW1zID8gZC5zaG9ydFRleHQgfHwgZC50ZXh0IDogZC50ZXh0XG4gICAgICAgICAgY29uc3QgbWVhc3VyZWQgPSBtZWFzdXJlRGVzY3JpcHRlbUJveChkaXNwbGF5LCBtZXRyaWNzLCB1c2VSb3RhdGVkRGVzYylcbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgaWQ6IGAke25vZGVJZH1fX2Rlc2NfXyR7ZC5pZCB8fCBpZHh9YCxcbiAgICAgICAgICAgIGRlc2NyaXB0ZW1JZDogZC5pZCxcbiAgICAgICAgICAgIHdpZHRoOiBtZWFzdXJlZC53aWR0aCxcbiAgICAgICAgICAgIGhlaWdodDogbWVhc3VyZWQuaGVpZ2h0LFxuICAgICAgICAgICAgbGluZXM6IG1lYXN1cmVkLmxpbmVzLFxuICAgICAgICAgICAgZnVsbFRleHQ6IGQudGV4dCxcbiAgICAgICAgICAgIGludGVydmlld0xhYmVsOiBkLmludGVydmlld0xhYmVsLFxuICAgICAgICAgICAgcm90YXRlZDogbWVhc3VyZWQucm90YXRlZFxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgIDogW11cblxuICAgIGNvbnN0IG1lYXN1cmVkID0gbWVhc3VyZUNhdGVnb3J5VGV4dChub2RlLCBtZXRyaWNzKVxuICAgIGNvbnN0IGhpZGRlbkRlc2NlbmRhbnRDb3VudCA9IGlzQ29sbGFwc2VkID8gbWFya0NvbGxhcHNlZERlc2NlbmRhbnRzKG5vZGVJZCkgOiAwXG4gICAgY29uc3QgbGV2ZWxGcm9tTGVhZiA9IGZ1bGxMZXZlbEZyb21MZWFmLmdldChub2RlSWQpID8/IDBcblxuICAgIGNvbnN0IGJ1aWx0OiBUcmVlQnVpbGROb2RlID0ge1xuICAgICAgaWQ6IG5vZGVJZCxcbiAgICAgIG5vZGUsXG4gICAgICBkZXB0aCxcbiAgICAgIGxldmVsRnJvbUxlYWYsXG4gICAgICBjaGlsZHJlbixcbiAgICAgIGlzTGVhZixcbiAgICAgIGlzQ29sbGFwc2VkLFxuICAgICAgaGlkZGVuRGVzY2VuZGFudENvdW50LFxuICAgICAgd2lkdGg6IG1lYXN1cmVkLmRlc2lyZWRXaWR0aCxcbiAgICAgIGhlaWdodDogbWVhc3VyZWQuZGVzaXJlZEhlaWdodCxcbiAgICAgIGxpbmVzOiBtZWFzdXJlZC5saW5lcyxcbiAgICAgIGRlc2NCb3hlcyxcbiAgICAgIHNwYW46IDAsXG4gICAgICB4OiAwLFxuICAgICAgeTogMFxuICAgIH1cbiAgICBhbGxCdWlsdE5vZGVzLnB1c2goYnVpbHQpXG4gICAgcmV0dXJuIGJ1aWx0XG4gIH1cblxuICBjb25zdCByb290czogVHJlZUJ1aWxkTm9kZVtdID0gW11cbiAgZm9yIChjb25zdCByaWQgb2YgZGF0YS5yb290SWRzKSB7XG4gICAgaWYgKCFjbGFpbWVkLmhhcyhyaWQpKSB7XG4gICAgICBjb25zdCB0ID0gYnVpbGRUcmVlKHJpZCwgMCwgbmV3IFNldCgpKVxuICAgICAgaWYgKHQpIHJvb3RzLnB1c2godClcbiAgICB9XG4gIH1cbiAgZm9yIChjb25zdCBuIG9mIGRhdGEubm9kZXMpIHtcbiAgICBpZiAoIWNsYWltZWQuaGFzKG4uaWQpICYmICFoaWRkZW5CeUNvbGxhcHNlLmhhcyhuLmlkKSkge1xuICAgICAgY29uc3QgdCA9IGJ1aWxkVHJlZShuLmlkLCAwLCBuZXcgU2V0KCkpXG4gICAgICBpZiAodCkgcm9vdHMucHVzaCh0KVxuICAgIH1cbiAgfVxuXG4gIGlmIChyb290cy5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4ge1xuICAgICAgd2lkdGg6IDI0MCxcbiAgICAgIGhlaWdodDogMTIwLFxuICAgICAgbm9kZXM6IFtdLFxuICAgICAgbm9kZUJ5SWQ6IHt9LFxuICAgICAgZGVzY3JpcHRlbXM6IFtdLFxuICAgICAgcmVsYXRpb25Hcm91cHM6IFtdLFxuICAgICAgY3Jvc3NFZGdlczogW11cbiAgICB9XG4gIH1cblxuICAvLyBFbmZvcmNlIHN0cmljdCB1bmlmb3JtIHdpZHRoICYgaGVpZ2h0IGFjcm9zcyBhbGwgY2F0ZWdvcnkgbm9kZXMgaW4gdGhlIGZ1bGwgZ3JhcGguXG4gIC8vIEluIGBtaW5pYCBtb2RlLCBsb2NrIGV2ZXJ5IG1pbmlhdHVyZSBncmFwaCB0byB0aGUgZXhhY3Qgc2FtZSBtaW5pbWFsIGJveCBzaXplIHNvIGFsbFxuICAvLyBtb21lbnQgcHJldmlld3MgYWNyb3NzIHRoZSBpbnRlcnZpZXcgc2hhcmUgaWRlbnRpY2FsLCB1bHRyYS1jb21wYWN0IGNhdGVnb3J5IGJveGVzLlxuICBsZXQgdW5pZm9ybVcgPSBtZXRyaWNzLm5vZGVNaW5XaWR0aFxuICBsZXQgdW5pZm9ybUggPSBtZXRyaWNzLm5vZGVNaW5IZWlnaHRcbiAgaWYgKCFpc01pbmkpIHtcbiAgICBmb3IgKGNvbnN0IG4gb2YgZGF0YS5ub2Rlcykge1xuICAgICAgY29uc3QgbSA9IG1lYXN1cmVDYXRlZ29yeVRleHQobiwgbWV0cmljcylcbiAgICAgIHVuaWZvcm1XID0gTWF0aC5tYXgodW5pZm9ybVcsIG0uZGVzaXJlZFdpZHRoKVxuICAgICAgdW5pZm9ybUggPSBNYXRoLm1heCh1bmlmb3JtSCwgbS5kZXNpcmVkSGVpZ2h0KVxuICAgIH1cbiAgfVxuICBmb3IgKGNvbnN0IG4gb2YgYWxsQnVpbHROb2Rlcykge1xuICAgIG4ud2lkdGggPSB1bmlmb3JtV1xuICAgIG4uaGVpZ2h0ID0gdW5pZm9ybUhcbiAgfVxuXG4gIGNvbnN0IGhhc0FueUNyaXRlcmlhID0gZGF0YS5ub2Rlcy5zb21lKChuKSA9PiBCb29sZWFuKG4uY3JpdGVyaW9uPy50cmltKCkpKVxuICBjb25zdCBoYXNMZWFmRGVzY3JpcHRlbXMgPVxuICAgICFpc01pbmkgJiZcbiAgICBvcHRpb25zLmRlc2NyaXB0ZW1zTW9kZSAhPT0gJ25vbmUnICYmXG4gICAgZGF0YS5ub2Rlcy5zb21lKChuKSA9PiAoZnVsbExldmVsRnJvbUxlYWYuZ2V0KG4uaWQpID8/IDApID09PSAwICYmIG4uZGVzY3JpcHRlbXMubGVuZ3RoID4gMClcbiAgY29uc3QgbWF4TGV2ZWxGcm9tTGVhZiA9IE1hdGgubWF4KC4uLkFycmF5LmZyb20oZnVsbExldmVsRnJvbUxlYWYudmFsdWVzKCkpLCAwKVxuXG4gIGNvbnN0IGxheW91dE5vZGVzOiBMYXlvdXRDYXRlZ29yeU5vZGVbXSA9IFtdXG4gIGNvbnN0IG5vZGVCeUlkOiBSZWNvcmQ8c3RyaW5nLCBMYXlvdXRDYXRlZ29yeU5vZGU+ID0ge31cbiAgY29uc3QgbGF5b3V0RGVzY3JpcHRlbXM6IExheW91dERlc2NyaXB0ZW1Cb3hbXSA9IFtdXG5cbiAgaWYgKG9wdGlvbnMub3JpZW50YXRpb24gPT09ICdob3Jpem9udGFsJykge1xuICAgIC8vIC0tLSBIT1JJWk9OVEFMOiBEZXNjcmlwdGVtcyBhbGlnbmVkIGZhci1sZWZ0IC0+IExlYXZlcyBhbGlnbmVkIG9uIGNvbCAwIC0+IFJvb3RzIHJpZ2h0IC0tLVxuICAgIGNvbnN0IGNvbEdhcCA9IG1ldHJpY3MubGV2ZWxHYXBIICsgKGhhc0FueUNyaXRlcmlhID8gMjQgOiAwKVxuICAgIGNvbnN0IGRlc2NDb2xMZWZ0ID0gbWV0cmljcy5wYWRkaW5nXG4gICAgY29uc3QgYmFzZUNhdExlZnQgPSBoYXNMZWFmRGVzY3JpcHRlbXNcbiAgICAgID8gbWV0cmljcy5wYWRkaW5nICsgbWV0cmljcy5kZXNjV2lkdGggKyBtZXRyaWNzLmRlc2NHYXBIXG4gICAgICA6IG1ldHJpY3MucGFkZGluZ1xuICAgIGNvbnN0IGRlc2NHYXAgPSBNYXRoLm1heCg2LCBtZXRyaWNzLnNpYmxpbmdHYXAgLSA0KVxuXG4gICAgY29uc3QgY29tcHV0ZVNwYW5IID0gKHQ6IFRyZWVCdWlsZE5vZGUpOiBudW1iZXIgPT4ge1xuICAgICAgY29uc3QgY2hpbGRTcGFucyA9IHQuY2hpbGRyZW4ubWFwKChjKSA9PiBjb21wdXRlU3BhbkgoYykpXG4gICAgICBjb25zdCBjaGlsZHJlblRvdGFsSCA9XG4gICAgICAgIGNoaWxkU3BhbnMubGVuZ3RoID4gMFxuICAgICAgICAgID8gY2hpbGRTcGFucy5yZWR1Y2UoKGEsIGIpID0+IGEgKyBiLCAwKSArIChjaGlsZFNwYW5zLmxlbmd0aCAtIDEpICogbWV0cmljcy5zaWJsaW5nR2FwXG4gICAgICAgICAgOiAwXG4gICAgICBjb25zdCBkZXNjVG90YWxIID1cbiAgICAgICAgdC5kZXNjQm94ZXMubGVuZ3RoID4gMFxuICAgICAgICAgID8gdC5kZXNjQm94ZXMucmVkdWNlKChhLCBkKSA9PiBhICsgZC5oZWlnaHQsIDApICsgKHQuZGVzY0JveGVzLmxlbmd0aCAtIDEpICogZGVzY0dhcFxuICAgICAgICAgIDogMFxuXG4gICAgICBsZXQgY29tYmluZWRTdWJIID0gY2hpbGRyZW5Ub3RhbEhcbiAgICAgIGlmIChkZXNjVG90YWxIID4gMCkge1xuICAgICAgICBjb21iaW5lZFN1YkggPSBjaGlsZHJlblRvdGFsSCA+IDAgPyBjaGlsZHJlblRvdGFsSCArIG1ldHJpY3Muc2libGluZ0dhcCArIGRlc2NUb3RhbEggOiBkZXNjVG90YWxIXG4gICAgICB9XG5cbiAgICAgIHQuc3BhbiA9IE1hdGgubWF4KHQuaGVpZ2h0LCBjb21iaW5lZFN1YkgpXG4gICAgICByZXR1cm4gdC5zcGFuXG4gICAgfVxuXG4gICAgcm9vdHMuZm9yRWFjaCgocikgPT4gY29tcHV0ZVNwYW5IKHIpKVxuXG4gICAgY29uc3QgcGxhY2VIID0gKHQ6IFRyZWVCdWlsZE5vZGUsIHRvcFk6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgICAgLy8gQWxpZ24gYWxsIGxlYXZlcyB0byB0aGUgbGVmdCAobGV2ZWxGcm9tTGVhZiA9IDAgYXQgYmFzZUNhdExlZnQpXG4gICAgICB0LnggPSBiYXNlQ2F0TGVmdCArIHQubGV2ZWxGcm9tTGVhZiAqICh1bmlmb3JtVyArIGNvbEdhcClcblxuICAgICAgY29uc3QgY2hpbGRTcGFuc1RvdGFsID1cbiAgICAgICAgdC5jaGlsZHJlbi5sZW5ndGggPiAwXG4gICAgICAgICAgPyB0LmNoaWxkcmVuLnJlZHVjZSgoYSwgYykgPT4gYSArIGMuc3BhbiwgMCkgKyAodC5jaGlsZHJlbi5sZW5ndGggLSAxKSAqIG1ldHJpY3Muc2libGluZ0dhcFxuICAgICAgICAgIDogMFxuICAgICAgY29uc3QgZGVzY1RvdGFsSCA9XG4gICAgICAgIHQuZGVzY0JveGVzLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IHQuZGVzY0JveGVzLnJlZHVjZSgoYSwgZCkgPT4gYSArIGQuaGVpZ2h0LCAwKSArICh0LmRlc2NCb3hlcy5sZW5ndGggLSAxKSAqIGRlc2NHYXBcbiAgICAgICAgICA6IDBcbiAgICAgIGNvbnN0IGNvbWJpbmVkU3ViSCA9XG4gICAgICAgIGNoaWxkU3BhbnNUb3RhbCA+IDAgJiYgZGVzY1RvdGFsSCA+IDBcbiAgICAgICAgICA/IGNoaWxkU3BhbnNUb3RhbCArIG1ldHJpY3Muc2libGluZ0dhcCArIGRlc2NUb3RhbEhcbiAgICAgICAgICA6IE1hdGgubWF4KGNoaWxkU3BhbnNUb3RhbCwgZGVzY1RvdGFsSClcblxuICAgICAgbGV0IGN1cnNvclkgPSB0b3BZICsgTWF0aC5tYXgoMCwgKHQuc3BhbiAtIGNvbWJpbmVkU3ViSCkgLyAyKVxuXG4gICAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIHQuY2hpbGRyZW4pIHtcbiAgICAgICAgcGxhY2VIKGNoaWxkLCBjdXJzb3JZKVxuICAgICAgICBjdXJzb3JZICs9IGNoaWxkLnNwYW4gKyBtZXRyaWNzLnNpYmxpbmdHYXBcbiAgICAgIH1cblxuICAgICAgLy8gUGxhY2UgZGVzY3JpcHRlbXM6IGxlYWYgZGVzY3JpcHRlbXMgYWxpZ24gYXQgZmFyLWxlZnQ7IG5vbi1sZWFmIGRlc2NyaXB0ZW1zIHNpdCBpbW1lZGlhdGVseSBsZWZ0IG9mIHRoZWlyIG93bmVyXG4gICAgICBjb25zdCBkZXNjWCA9XG4gICAgICAgIHQubGV2ZWxGcm9tTGVhZiA9PT0gMFxuICAgICAgICAgID8gZGVzY0NvbExlZnRcbiAgICAgICAgICA6IE1hdGgubWF4KG1ldHJpY3MucGFkZGluZywgdC54IC0gbWV0cmljcy5kZXNjR2FwSCAtIG1ldHJpY3MuZGVzY1dpZHRoKVxuICAgICAgY29uc3QgZGVzY1N0YXJ0SW5kZXggPSBsYXlvdXREZXNjcmlwdGVtcy5sZW5ndGhcbiAgICAgIGZvciAoY29uc3QgZGIgb2YgdC5kZXNjQm94ZXMpIHtcbiAgICAgICAgbGF5b3V0RGVzY3JpcHRlbXMucHVzaCh7XG4gICAgICAgICAgaWQ6IGRiLmlkLFxuICAgICAgICAgIGRlc2NyaXB0ZW1JZDogZGIuZGVzY3JpcHRlbUlkLFxuICAgICAgICAgIG93bmVyTm9kZUlkOiB0LmlkLFxuICAgICAgICAgIHg6IGRlc2NYLFxuICAgICAgICAgIHk6IGN1cnNvclksXG4gICAgICAgICAgd2lkdGg6IGRiLndpZHRoLFxuICAgICAgICAgIGhlaWdodDogZGIuaGVpZ2h0LFxuICAgICAgICAgIGxpbmVzOiBkYi5saW5lcyxcbiAgICAgICAgICBmdWxsVGV4dDogZGIuZnVsbFRleHQsXG4gICAgICAgICAgaW50ZXJ2aWV3TGFiZWw6IGRiLmludGVydmlld0xhYmVsLFxuICAgICAgICAgIHJvdGF0ZWQ6IGRiLnJvdGF0ZWRcbiAgICAgICAgfSlcbiAgICAgICAgY3Vyc29yWSArPSBkYi5oZWlnaHQgKyBkZXNjR2FwXG4gICAgICB9XG5cbiAgICAgIC8vIEFsaWduIHBhcmVudCB2ZXJ0aWNhbGx5OlxuICAgICAgLy8gT2RkIG51bWJlciBvZiBjaGlsZHJlbiAtPiBhbGlnbiBkaXJlY3RseSBvbiBtaWRkbGUgY2hpbGQgc28gcmFrZSBoYXMgemVybyBraW5rIVxuICAgICAgLy8gRXZlbiBudW1iZXIgb2YgY2hpbGRyZW4gLT4gY2VudGVyIGJldHdlZW4gZmlyc3QgYW5kIGxhc3QgY2hpbGQuXG4gICAgICBpZiAodC5jaGlsZHJlbi5sZW5ndGggPiAwKSB7XG4gICAgICAgIGxldCB0YXJnZXRDeTogbnVtYmVyXG4gICAgICAgIGlmICh0LmNoaWxkcmVuLmxlbmd0aCAlIDIgPT09IDEpIHtcbiAgICAgICAgICBjb25zdCBtaWQgPSB0LmNoaWxkcmVuW01hdGguZmxvb3IodC5jaGlsZHJlbi5sZW5ndGggLyAyKV0hXG4gICAgICAgICAgdGFyZ2V0Q3kgPSBtaWQueSArIG1pZC5oZWlnaHQgLyAyXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgZmlyc3RDeSA9IHQuY2hpbGRyZW5bMF0hLnkgKyB0LmNoaWxkcmVuWzBdIS5oZWlnaHQgLyAyXG4gICAgICAgICAgY29uc3QgbGFzdEN5ID0gdC5jaGlsZHJlblt0LmNoaWxkcmVuLmxlbmd0aCAtIDFdIS55ICsgdC5jaGlsZHJlblt0LmNoaWxkcmVuLmxlbmd0aCAtIDFdIS5oZWlnaHQgLyAyXG4gICAgICAgICAgdGFyZ2V0Q3kgPSAoZmlyc3RDeSArIGxhc3RDeSkgLyAyXG4gICAgICAgIH1cbiAgICAgICAgdC55ID0gY2xhbXAodGFyZ2V0Q3kgLSB0LmhlaWdodCAvIDIsIHRvcFksIHRvcFkgKyB0LnNwYW4gLSB0LmhlaWdodClcbiAgICAgIH0gZWxzZSBpZiAodC5kZXNjQm94ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBvd25lZCA9IGxheW91dERlc2NyaXB0ZW1zLnNsaWNlKGRlc2NTdGFydEluZGV4KVxuICAgICAgICBsZXQgdGFyZ2V0Q3k6IG51bWJlclxuICAgICAgICBpZiAob3duZWQubGVuZ3RoICUgMiA9PT0gMSkge1xuICAgICAgICAgIGNvbnN0IG1pZCA9IG93bmVkW01hdGguZmxvb3Iob3duZWQubGVuZ3RoIC8gMildIVxuICAgICAgICAgIHRhcmdldEN5ID0gbWlkLnkgKyBtaWQuaGVpZ2h0IC8gMlxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGZpcnN0Q3kgPSBvd25lZFswXSEueSArIG93bmVkWzBdIS5oZWlnaHQgLyAyXG4gICAgICAgICAgY29uc3QgbGFzdEN5ID0gb3duZWRbb3duZWQubGVuZ3RoIC0gMV0hLnkgKyBvd25lZFtvd25lZC5sZW5ndGggLSAxXSEuaGVpZ2h0IC8gMlxuICAgICAgICAgIHRhcmdldEN5ID0gKGZpcnN0Q3kgKyBsYXN0Q3kpIC8gMlxuICAgICAgICB9XG4gICAgICAgIHQueSA9IGNsYW1wKHRhcmdldEN5IC0gdC5oZWlnaHQgLyAyLCB0b3BZLCB0b3BZICsgdC5zcGFuIC0gdC5oZWlnaHQpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0LnkgPSB0b3BZICsgKHQuc3BhbiAtIHQuaGVpZ2h0KSAvIDJcbiAgICAgIH1cblxuICAgICAgY29uc3QgbG46IExheW91dENhdGVnb3J5Tm9kZSA9IHtcbiAgICAgICAgaWQ6IHQuaWQsXG4gICAgICAgIG5vZGU6IHQubm9kZSxcbiAgICAgICAgeDogdC54LFxuICAgICAgICB5OiB0LnksXG4gICAgICAgIHdpZHRoOiB0LndpZHRoLFxuICAgICAgICBoZWlnaHQ6IHQuaGVpZ2h0LFxuICAgICAgICBsaW5lczogdC5saW5lcyxcbiAgICAgICAgZGVwdGg6IHQuZGVwdGgsXG4gICAgICAgIGlzTGVhZjogdC5pc0xlYWYsXG4gICAgICAgIGlzQ29sbGFwc2VkOiB0LmlzQ29sbGFwc2VkLFxuICAgICAgICBoaWRkZW5EZXNjZW5kYW50Q291bnQ6IHQuaGlkZGVuRGVzY2VuZGFudENvdW50XG4gICAgICB9XG4gICAgICBsYXlvdXROb2Rlcy5wdXNoKGxuKVxuICAgICAgbm9kZUJ5SWRbdC5pZF0gPSBsblxuICAgIH1cblxuICAgIGxldCByb290Q3Vyc29yWSA9IG1ldHJpY3MucGFkZGluZ1xuICAgIGZvciAoY29uc3Qgcm9vdCBvZiByb290cykge1xuICAgICAgcGxhY2VIKHJvb3QsIHJvb3RDdXJzb3JZKVxuICAgICAgcm9vdEN1cnNvclkgKz0gcm9vdC5zcGFuICsgbWV0cmljcy5yb290R2FwXG4gICAgfVxuICB9IGVsc2Uge1xuICAgIC8vIC0tLSBWRVJUSUNBTDogRGVzY3JpcHRlbXMgYWxpZ25lZCBmYXItYm90dG9tIC0+IExlYXZlcyBhbGlnbmVkIG9uIHJvdyAwIC0+IFJvb3RzIHRvcCAtLS1cbiAgICBjb25zdCByb3dHYXAgPSBtZXRyaWNzLmxldmVsR2FwViArIChoYXNBbnlDcml0ZXJpYSA/IDIwIDogMClcbiAgICBjb25zdCBkZXNjR2FwID0gTWF0aC5tYXgoOCwgbWV0cmljcy5zaWJsaW5nR2FwIC0gMilcbiAgICBjb25zdCBsZWFmUm93WSA9IG1ldHJpY3MucGFkZGluZyArIG1heExldmVsRnJvbUxlYWYgKiAodW5pZm9ybUggKyByb3dHYXApXG4gICAgY29uc3QgbGVhZkRlc2NUb3BZID0gbGVhZlJvd1kgKyB1bmlmb3JtSCArIG1ldHJpY3MuZGVzY0dhcFZcblxuICAgIGNvbnN0IGNvbXB1dGVTcGFuViA9ICh0OiBUcmVlQnVpbGROb2RlKTogbnVtYmVyID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkU3BhbnMgPSB0LmNoaWxkcmVuLm1hcCgoYykgPT4gY29tcHV0ZVNwYW5WKGMpKVxuICAgICAgY29uc3QgY2hpbGRyZW5Ub3RhbFcgPVxuICAgICAgICBjaGlsZFNwYW5zLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IGNoaWxkU3BhbnMucmVkdWNlKChhLCBiKSA9PiBhICsgYiwgMCkgKyAoY2hpbGRTcGFucy5sZW5ndGggLSAxKSAqIG1ldHJpY3Muc2libGluZ0dhcFxuICAgICAgICAgIDogMFxuICAgICAgY29uc3QgZGVzY1RvdGFsVyA9XG4gICAgICAgIHQuZGVzY0JveGVzLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IHQuZGVzY0JveGVzLnJlZHVjZSgoYSwgZCkgPT4gYSArIGQud2lkdGgsIDApICsgKHQuZGVzY0JveGVzLmxlbmd0aCAtIDEpICogZGVzY0dhcFxuICAgICAgICAgIDogMFxuXG4gICAgICBsZXQgY29tYmluZWRTdWJXID0gY2hpbGRyZW5Ub3RhbFdcbiAgICAgIGlmIChkZXNjVG90YWxXID4gMCkge1xuICAgICAgICBjb21iaW5lZFN1YlcgPSBjaGlsZHJlblRvdGFsVyA+IDAgPyBjaGlsZHJlblRvdGFsVyArIG1ldHJpY3Muc2libGluZ0dhcCArIGRlc2NUb3RhbFcgOiBkZXNjVG90YWxXXG4gICAgICB9XG5cbiAgICAgIHQuc3BhbiA9IE1hdGgubWF4KHQud2lkdGgsIGNvbWJpbmVkU3ViVylcbiAgICAgIHJldHVybiB0LnNwYW5cbiAgICB9XG5cbiAgICByb290cy5mb3JFYWNoKChyKSA9PiBjb21wdXRlU3BhblYocikpXG5cbiAgICBjb25zdCBwbGFjZVYgPSAodDogVHJlZUJ1aWxkTm9kZSwgbGVmdFg6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgICAgLy8gQWxpZ24gYWxsIGxlYXZlcyB0byB0aGUgYm90dG9tIChsZXZlbEZyb21MZWFmID0gMCBhdCBsZWFmUm93WSlcbiAgICAgIHQueSA9IGxlYWZSb3dZIC0gdC5sZXZlbEZyb21MZWFmICogKHVuaWZvcm1IICsgcm93R2FwKVxuXG4gICAgICBjb25zdCBjaGlsZFNwYW5zVG90YWwgPVxuICAgICAgICB0LmNoaWxkcmVuLmxlbmd0aCA+IDBcbiAgICAgICAgICA/IHQuY2hpbGRyZW4ucmVkdWNlKChhLCBjKSA9PiBhICsgYy5zcGFuLCAwKSArICh0LmNoaWxkcmVuLmxlbmd0aCAtIDEpICogbWV0cmljcy5zaWJsaW5nR2FwXG4gICAgICAgICAgOiAwXG4gICAgICBjb25zdCBkZXNjVG90YWxXID1cbiAgICAgICAgdC5kZXNjQm94ZXMubGVuZ3RoID4gMFxuICAgICAgICAgID8gdC5kZXNjQm94ZXMucmVkdWNlKChhLCBkKSA9PiBhICsgZC53aWR0aCwgMCkgKyAodC5kZXNjQm94ZXMubGVuZ3RoIC0gMSkgKiBkZXNjR2FwXG4gICAgICAgICAgOiAwXG4gICAgICBjb25zdCBjb21iaW5lZFN1YlcgPVxuICAgICAgICBjaGlsZFNwYW5zVG90YWwgPiAwICYmIGRlc2NUb3RhbFcgPiAwXG4gICAgICAgICAgPyBjaGlsZFNwYW5zVG90YWwgKyBtZXRyaWNzLnNpYmxpbmdHYXAgKyBkZXNjVG90YWxXXG4gICAgICAgICAgOiBNYXRoLm1heChjaGlsZFNwYW5zVG90YWwsIGRlc2NUb3RhbFcpXG5cbiAgICAgIGxldCBjdXJzb3JYID0gbGVmdFggKyBNYXRoLm1heCgwLCAodC5zcGFuIC0gY29tYmluZWRTdWJXKSAvIDIpXG5cbiAgICAgIGZvciAoY29uc3QgY2hpbGQgb2YgdC5jaGlsZHJlbikge1xuICAgICAgICBwbGFjZVYoY2hpbGQsIGN1cnNvclgpXG4gICAgICAgIGN1cnNvclggKz0gY2hpbGQuc3BhbiArIG1ldHJpY3Muc2libGluZ0dhcFxuICAgICAgfVxuXG4gICAgICBjb25zdCBkZXNjWSA9IHQubGV2ZWxGcm9tTGVhZiA9PT0gMCA/IGxlYWZEZXNjVG9wWSA6IHQueSArIHVuaWZvcm1IICsgbWV0cmljcy5kZXNjR2FwVlxuICAgICAgY29uc3QgZGVzY1N0YXJ0SW5kZXggPSBsYXlvdXREZXNjcmlwdGVtcy5sZW5ndGhcbiAgICAgIGZvciAoY29uc3QgZGIgb2YgdC5kZXNjQm94ZXMpIHtcbiAgICAgICAgbGF5b3V0RGVzY3JpcHRlbXMucHVzaCh7XG4gICAgICAgICAgaWQ6IGRiLmlkLFxuICAgICAgICAgIGRlc2NyaXB0ZW1JZDogZGIuZGVzY3JpcHRlbUlkLFxuICAgICAgICAgIG93bmVyTm9kZUlkOiB0LmlkLFxuICAgICAgICAgIHg6IGN1cnNvclgsXG4gICAgICAgICAgeTogZGVzY1ksXG4gICAgICAgICAgd2lkdGg6IGRiLndpZHRoLFxuICAgICAgICAgIGhlaWdodDogZGIuaGVpZ2h0LFxuICAgICAgICAgIGxpbmVzOiBkYi5saW5lcyxcbiAgICAgICAgICBmdWxsVGV4dDogZGIuZnVsbFRleHQsXG4gICAgICAgICAgaW50ZXJ2aWV3TGFiZWw6IGRiLmludGVydmlld0xhYmVsLFxuICAgICAgICAgIHJvdGF0ZWQ6IGRiLnJvdGF0ZWRcbiAgICAgICAgfSlcbiAgICAgICAgY3Vyc29yWCArPSBkYi53aWR0aCArIGRlc2NHYXBcbiAgICAgIH1cblxuICAgICAgLy8gQWxpZ24gcGFyZW50IGhvcml6b250YWxseTpcbiAgICAgIC8vIE9kZCBudW1iZXIgb2YgY2hpbGRyZW4gLT4gYWxpZ24gZGlyZWN0bHkgYWJvdmUgbWlkZGxlIGNoaWxkICh6ZXJvIGtpbmsgaW4gcmFrZSEpXG4gICAgICAvLyBFdmVuIG51bWJlciBvZiBjaGlsZHJlbiAtPiBjZW50ZXIgYmV0d2VlbiBmaXJzdCBhbmQgbGFzdCBjaGlsZC5cbiAgICAgIGlmICh0LmNoaWxkcmVuLmxlbmd0aCA+IDApIHtcbiAgICAgICAgbGV0IHRhcmdldEN4OiBudW1iZXJcbiAgICAgICAgaWYgKHQuY2hpbGRyZW4ubGVuZ3RoICUgMiA9PT0gMSkge1xuICAgICAgICAgIGNvbnN0IG1pZCA9IHQuY2hpbGRyZW5bTWF0aC5mbG9vcih0LmNoaWxkcmVuLmxlbmd0aCAvIDIpXSFcbiAgICAgICAgICB0YXJnZXRDeCA9IG1pZC54ICsgbWlkLndpZHRoIC8gMlxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGZpcnN0Q3ggPSB0LmNoaWxkcmVuWzBdIS54ICsgdC5jaGlsZHJlblswXSEud2lkdGggLyAyXG4gICAgICAgICAgY29uc3QgbGFzdEN4ID0gdC5jaGlsZHJlblt0LmNoaWxkcmVuLmxlbmd0aCAtIDFdIS54ICsgdC5jaGlsZHJlblt0LmNoaWxkcmVuLmxlbmd0aCAtIDFdIS53aWR0aCAvIDJcbiAgICAgICAgICB0YXJnZXRDeCA9IChmaXJzdEN4ICsgbGFzdEN4KSAvIDJcbiAgICAgICAgfVxuICAgICAgICB0LnggPSBjbGFtcCh0YXJnZXRDeCAtIHQud2lkdGggLyAyLCBsZWZ0WCwgbGVmdFggKyB0LnNwYW4gLSB0LndpZHRoKVxuICAgICAgfSBlbHNlIGlmICh0LmRlc2NCb3hlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IG93bmVkID0gbGF5b3V0RGVzY3JpcHRlbXMuc2xpY2UoZGVzY1N0YXJ0SW5kZXgpXG4gICAgICAgIGxldCB0YXJnZXRDeDogbnVtYmVyXG4gICAgICAgIGlmIChvd25lZC5sZW5ndGggJSAyID09PSAxKSB7XG4gICAgICAgICAgY29uc3QgbWlkID0gb3duZWRbTWF0aC5mbG9vcihvd25lZC5sZW5ndGggLyAyKV0hXG4gICAgICAgICAgdGFyZ2V0Q3ggPSBtaWQueCArIG1pZC53aWR0aCAvIDJcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBmaXJzdEN4ID0gb3duZWRbMF0hLnggKyBvd25lZFswXSEud2lkdGggLyAyXG4gICAgICAgICAgY29uc3QgbGFzdEN4ID0gb3duZWRbb3duZWQubGVuZ3RoIC0gMV0hLnggKyBvd25lZFtvd25lZC5sZW5ndGggLSAxXSEud2lkdGggLyAyXG4gICAgICAgICAgdGFyZ2V0Q3ggPSAoZmlyc3RDeCArIGxhc3RDeCkgLyAyXG4gICAgICAgIH1cbiAgICAgICAgdC54ID0gY2xhbXAodGFyZ2V0Q3ggLSB0LndpZHRoIC8gMiwgbGVmdFgsIGxlZnRYICsgdC5zcGFuIC0gdC53aWR0aClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHQueCA9IGxlZnRYICsgKHQuc3BhbiAtIHQud2lkdGgpIC8gMlxuICAgICAgfVxuXG4gICAgICBjb25zdCBsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlID0ge1xuICAgICAgICBpZDogdC5pZCxcbiAgICAgICAgbm9kZTogdC5ub2RlLFxuICAgICAgICB4OiB0LngsXG4gICAgICAgIHk6IHQueSxcbiAgICAgICAgd2lkdGg6IHQud2lkdGgsXG4gICAgICAgIGhlaWdodDogdC5oZWlnaHQsXG4gICAgICAgIGxpbmVzOiB0LmxpbmVzLFxuICAgICAgICBkZXB0aDogdC5kZXB0aCxcbiAgICAgICAgaXNMZWFmOiB0LmlzTGVhZixcbiAgICAgICAgaXNDb2xsYXBzZWQ6IHQuaXNDb2xsYXBzZWQsXG4gICAgICAgIGhpZGRlbkRlc2NlbmRhbnRDb3VudDogdC5oaWRkZW5EZXNjZW5kYW50Q291bnRcbiAgICAgIH1cbiAgICAgIGxheW91dE5vZGVzLnB1c2gobG4pXG4gICAgICBub2RlQnlJZFt0LmlkXSA9IGxuXG4gICAgfVxuXG4gICAgbGV0IHJvb3RDdXJzb3JYID0gbWV0cmljcy5wYWRkaW5nXG4gICAgZm9yIChjb25zdCByb290IG9mIHJvb3RzKSB7XG4gICAgICBwbGFjZVYocm9vdCwgcm9vdEN1cnNvclgpXG4gICAgICByb290Q3Vyc29yWCArPSByb290LnNwYW4gKyBtZXRyaWNzLnJvb3RHYXBcbiAgICB9XG4gIH1cblxuICAvLyBOb3JtYWxpemUgYm91bmRpbmcgYm94IHNvIG1pbmltdW0geC95IHN0YXJ0cyBjbGVhbmx5IGF0IGBtZXRyaWNzLnBhZGRpbmdgXG4gIGxldCBtaW5YID0gSW5maW5pdHlcbiAgbGV0IG1pblkgPSBJbmZpbml0eVxuICBsZXQgbWF4WCA9IC1JbmZpbml0eVxuICBsZXQgbWF4WSA9IC1JbmZpbml0eVxuXG4gIGZvciAoY29uc3QgbiBvZiBsYXlvdXROb2Rlcykge1xuICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBuLngpXG4gICAgbWluWSA9IE1hdGgubWluKG1pblksIG4ueSlcbiAgICBtYXhYID0gTWF0aC5tYXgobWF4WCwgbi54ICsgbi53aWR0aClcbiAgICBtYXhZID0gTWF0aC5tYXgobWF4WSwgbi55ICsgbi5oZWlnaHQpXG4gIH1cbiAgZm9yIChjb25zdCBkIG9mIGxheW91dERlc2NyaXB0ZW1zKSB7XG4gICAgbWluWCA9IE1hdGgubWluKG1pblgsIGQueClcbiAgICBtaW5ZID0gTWF0aC5taW4obWluWSwgZC55KVxuICAgIG1heFggPSBNYXRoLm1heChtYXhYLCBkLnggKyBkLndpZHRoKVxuICAgIG1heFkgPSBNYXRoLm1heChtYXhZLCBkLnkgKyBkLmhlaWdodClcbiAgfVxuXG4gIGNvbnN0IHNoaWZ0WCA9IE51bWJlci5pc0Zpbml0ZShtaW5YKSA/IG1ldHJpY3MucGFkZGluZyAtIG1pblggOiAwXG4gIGNvbnN0IHNoaWZ0WSA9IE51bWJlci5pc0Zpbml0ZShtaW5ZKSA/IG1ldHJpY3MucGFkZGluZyAtIG1pblkgOiAwXG5cbiAgaWYgKHNoaWZ0WCAhPT0gMCB8fCBzaGlmdFkgIT09IDApIHtcbiAgICBmb3IgKGNvbnN0IG4gb2YgbGF5b3V0Tm9kZXMpIHtcbiAgICAgIG4ueCArPSBzaGlmdFhcbiAgICAgIG4ueSArPSBzaGlmdFlcbiAgICB9XG4gICAgZm9yIChjb25zdCBkIG9mIGxheW91dERlc2NyaXB0ZW1zKSB7XG4gICAgICBkLnggKz0gc2hpZnRYXG4gICAgICBkLnkgKz0gc2hpZnRZXG4gICAgfVxuICAgIG1heFggKz0gc2hpZnRYXG4gICAgbWF4WSArPSBzaGlmdFlcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgd2lkdGg6IE1hdGgubWF4KGlzTWluaSA/IDQwIDogMTIwLCBNYXRoLmNlaWwobWF4WCArIG1ldHJpY3MucGFkZGluZykpLFxuICAgIGhlaWdodDogTWF0aC5tYXgoaXNNaW5pID8gMjAgOiA2MCwgTWF0aC5jZWlsKG1heFkgKyBtZXRyaWNzLnBhZGRpbmcpKSxcbiAgICBub2RlczogbGF5b3V0Tm9kZXMsXG4gICAgbm9kZUJ5SWQsXG4gICAgZGVzY3JpcHRlbXM6IGxheW91dERlc2NyaXB0ZW1zLFxuICAgIHJlbGF0aW9uR3JvdXBzLFxuICAgIGNyb3NzRWRnZXNcbiAgfVxufVxuIiwiLyoqXG4gKiBFeGFjdCBTVkcgZWRnZSAmIG1hcmtlciBnZW9tZXRyeSBnZW5lcmF0b3IgZm9yIHN5bmNocm9uaWMgZ3JhcGhzLlxuICpcbiAqIERlc2lnbiBpbnZhcmlhbnRzOlxuICogMS4gRXZlcnkgbWFya2VyJ3MgdGlwIHRvdWNoZXMgdGhlIGV4YWN0IGFuY2hvciBwb3J0IG9uIHRoZSB0YXJnZXQgYm94IGJvcmRlci5cbiAqIDIuIEV2ZXJ5IHBhdGggdGVybWluYXRlcyBhdCB0aGUgZXhhY3QgcmVhciBjb25uZWN0aW9uIHBvaW50IG9mIGl0cyBtYXJrZXJcbiAqICAgICh6ZXJvIG92ZXJsYXAgaW5zaWRlIGhvbGxvdyBkaWFtb25kcy90cmlhbmdsZXMsIHplcm8gZ2FwIG9yIGZsb2F0aW5nIG9mZnNldCkuXG4gKiAzLiBTdXBwb3J0cyBib3RoIG5vdGF0aW9ucyBjbGVhbmx5IGluIEhvcml6b250YWwgYW5kIFZlcnRpY2FsIG9yaWVudGF0aW9uczpcbiAqICAgIC0gYHVtbGA6XG4gKiAgICAgICAgLSBhZ2dyZWdhdGlvbjogcmFrZSArIGhvbGxvdyBkaWFtb25kIGF0IHBhcmVudCBib3JkZXJcbiAqICAgICAgICAtIHNwZWNpYWxpemF0aW9uOiByYWtlICsgaG9sbG93IHRyaWFuZ2xlIGF0IHBhcmVudCBib3JkZXJcbiAqICAgICAgICAtIGdlbmVyaWM6IHBsYWluIHJha2VcbiAqICAgICAgICAtIGRlc2NyaXB0ZW06IGRhc2hlZCByYWtlL2xpbmUgdG8gY2F0ZWdvcnlcbiAqICAgIC0gYGhpc3RvcmljYDpcbiAqICAgICAgICAtIGFnZ3JlZ2F0aW9uOiByYWtlIGZyb20gcGFyZW50ICsgc29saWQgdHJpYW5nbGUgYXQgZWFjaCBjb21wb25lbnQvY2hpbGQgYm9yZGVyXG4gKiAgICAgICAgLSBzcGVjaWFsaXphdGlvbjogZGlyZWN0IGFycm93cyAoc3RyYWlnaHQgb3IgY3VydmVkKSBmcm9tIGVhY2ggY2hpbGQgKyBzb2xpZCB0cmlhbmdsZSBhdCBwYXJlbnQgYm9yZGVyXG4gKiAgICAgICAgLSBnZW5lcmljOiBwbGFpbiByYWtlXG4gKiAgICAgICAgLSBkZXNjcmlwdGVtOiBsaW5lL3Jha2UgZnJvbSBjYXRlZ29yeSArIHNvbGlkIHRyaWFuZ2xlIGF0IGVhY2ggZGVzY3JpcHRlbSBib3JkZXJcbiAqL1xuXG5pbXBvcnQgdHlwZSB7XG4gIExheW91dENhdGVnb3J5Tm9kZSxcbiAgTGF5b3V0RGVzY3JpcHRlbUJveCxcbiAgTGF5b3V0UmVsYXRpb25Hcm91cCxcbiAgTWFya2VyS2luZCxcbiAgUmVuZGVyZWRFZGdlTGFiZWwsXG4gIFJlbmRlcmVkTWFya2VyLFxuICBSZW5kZXJlZFJlbGF0aW9uLFxuICBTeW5jaHJvbmljTGF5b3V0T3B0aW9ucyxcbiAgU3luY2hyb25pY0xheW91dFJlc3VsdFxufSBmcm9tICcuL3R5cGVzJ1xuaW1wb3J0IHsgd3JhcFRleHQgfSBmcm9tICcuL2xheW91dCdcblxuY29uc3QgRElBTU9ORF9MRU4gPSAxNFxuY29uc3QgRElBTU9ORF9IQUxGX1cgPSA1LjVcbmNvbnN0IEhPTExPV19UUklfTEVOID0gMTJcbmNvbnN0IEhPTExPV19UUklfSEFMRl9XID0gNS41XG5jb25zdCBTT0xJRF9UUklfTEVOID0gMTBcbmNvbnN0IFNPTElEX1RSSV9IQUxGX1cgPSA0LjVcbmNvbnN0IE9QRU5fQVJST1dfTEVOID0gOFxuY29uc3QgT1BFTl9BUlJPV19IQUxGX1cgPSA0LjVcblxuaW50ZXJmYWNlIE1hcmtlckdlb21ldHJ5IHtcbiAgbWFya2VyOiBSZW5kZXJlZE1hcmtlclxuICAvKiogRXhhY3QgcG9pbnQgd2hlcmUgdGhlIGluY29taW5nIHBhdGggbXVzdCB0ZXJtaW5hdGUuICovXG4gIGJhY2tYOiBudW1iZXJcbiAgYmFja1k6IG51bWJlclxufVxuXG5mdW5jdGlvbiBmbXQobjogbnVtYmVyKTogc3RyaW5nIHtcbiAgcmV0dXJuIE51bWJlci5pc0ludGVnZXIobikgPyBTdHJpbmcobikgOiBuLnRvRml4ZWQoMilcbn1cblxuLyoqXG4gKiBCdWlsZCBhIG1hcmtlciBwb2x5Z29uIHdob3NlIHRpcCBzaXRzIGF0IGAodGlwWCwgdGlwWSlgIGFuZCBwb2ludHMgYWxvbmcgYGFuZ2xlUmFkYFxuICogKGRpcmVjdGlvbiBmcm9tIHBhdGggdG93YXJkIHRhcmdldCBib3JkZXIpLiBSZXR1cm5zIHRoZSBleGFjdCByZWFyIGNvbm5lY3Rpb24gcG9pbnQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZE1hcmtlckdlb21ldHJ5KFxuICBraW5kOiBNYXJrZXJLaW5kLFxuICB0aXBYOiBudW1iZXIsXG4gIHRpcFk6IG51bWJlcixcbiAgYW5nbGVSYWQ6IG51bWJlcixcbiAgc2NhbGUgPSAxXG4pOiBNYXJrZXJHZW9tZXRyeSB7XG4gIGNvbnN0IHV4ID0gTWF0aC5jb3MoYW5nbGVSYWQpXG4gIGNvbnN0IHV5ID0gTWF0aC5zaW4oYW5nbGVSYWQpXG4gIGNvbnN0IG54ID0gLXV5XG4gIGNvbnN0IG55ID0gdXhcblxuICBpZiAoa2luZCA9PT0gJ2hvbGxvdy1kaWFtb25kJykge1xuICAgIGNvbnN0IGxlbiA9IERJQU1PTkRfTEVOICogc2NhbGVcbiAgICBjb25zdCBodyA9IERJQU1PTkRfSEFMRl9XICogc2NhbGVcbiAgICBjb25zdCBtaWRYID0gdGlwWCAtIChsZW4gLyAyKSAqIHV4XG4gICAgY29uc3QgbWlkWSA9IHRpcFkgLSAobGVuIC8gMikgKiB1eVxuICAgIGNvbnN0IGJhY2tYID0gdGlwWCAtIGxlbiAqIHV4XG4gICAgY29uc3QgYmFja1kgPSB0aXBZIC0gbGVuICogdXlcbiAgICBjb25zdCBwMXggPSBtaWRYICsgaHcgKiBueFxuICAgIGNvbnN0IHAxeSA9IG1pZFkgKyBodyAqIG55XG4gICAgY29uc3QgcDJ4ID0gbWlkWCAtIGh3ICogbnhcbiAgICBjb25zdCBwMnkgPSBtaWRZIC0gaHcgKiBueVxuICAgIHJldHVybiB7XG4gICAgICBtYXJrZXI6IHtcbiAgICAgICAga2luZCxcbiAgICAgICAgdGlwWCxcbiAgICAgICAgdGlwWSxcbiAgICAgICAgcG9pbnRzOiBgJHtmbXQodGlwWCl9LCR7Zm10KHRpcFkpfSAke2ZtdChwMXgpfSwke2ZtdChwMXkpfSAke2ZtdChiYWNrWCl9LCR7Zm10KGJhY2tZKX0gJHtmbXQocDJ4KX0sJHtmbXQocDJ5KX1gXG4gICAgICB9LFxuICAgICAgYmFja1gsXG4gICAgICBiYWNrWVxuICAgIH1cbiAgfVxuXG4gIGlmIChraW5kID09PSAnaG9sbG93LXRyaWFuZ2xlJykge1xuICAgIGNvbnN0IGxlbiA9IEhPTExPV19UUklfTEVOICogc2NhbGVcbiAgICBjb25zdCBodyA9IEhPTExPV19UUklfSEFMRl9XICogc2NhbGVcbiAgICBjb25zdCBiYWNrWCA9IHRpcFggLSBsZW4gKiB1eFxuICAgIGNvbnN0IGJhY2tZID0gdGlwWSAtIGxlbiAqIHV5XG4gICAgY29uc3QgYjF4ID0gYmFja1ggKyBodyAqIG54XG4gICAgY29uc3QgYjF5ID0gYmFja1kgKyBodyAqIG55XG4gICAgY29uc3QgYjJ4ID0gYmFja1ggLSBodyAqIG54XG4gICAgY29uc3QgYjJ5ID0gYmFja1kgLSBodyAqIG55XG4gICAgcmV0dXJuIHtcbiAgICAgIG1hcmtlcjoge1xuICAgICAgICBraW5kLFxuICAgICAgICB0aXBYLFxuICAgICAgICB0aXBZLFxuICAgICAgICBwb2ludHM6IGAke2ZtdCh0aXBYKX0sJHtmbXQodGlwWSl9ICR7Zm10KGIxeCl9LCR7Zm10KGIxeSl9ICR7Zm10KGIyeCl9LCR7Zm10KGIyeSl9YFxuICAgICAgfSxcbiAgICAgIGJhY2tYLFxuICAgICAgYmFja1lcbiAgICB9XG4gIH1cblxuICBpZiAoa2luZCA9PT0gJ29wZW4tYXJyb3cnKSB7XG4gICAgY29uc3QgbGVuID0gT1BFTl9BUlJPV19MRU4gKiBzY2FsZVxuICAgIGNvbnN0IGh3ID0gT1BFTl9BUlJPV19IQUxGX1cgKiBzY2FsZVxuICAgIGNvbnN0IGJhc2VYID0gdGlwWCAtIGxlbiAqIHV4XG4gICAgY29uc3QgYmFzZVkgPSB0aXBZIC0gbGVuICogdXlcbiAgICBjb25zdCB3MXggPSBiYXNlWCArIGh3ICogbnhcbiAgICBjb25zdCB3MXkgPSBiYXNlWSArIGh3ICogbnlcbiAgICBjb25zdCB3MnggPSBiYXNlWCAtIGh3ICogbnhcbiAgICBjb25zdCB3MnkgPSBiYXNlWSAtIGh3ICogbnlcbiAgICByZXR1cm4ge1xuICAgICAgbWFya2VyOiB7XG4gICAgICAgIGtpbmQsXG4gICAgICAgIHRpcFgsXG4gICAgICAgIHRpcFksXG4gICAgICAgIHBvaW50czogJycsXG4gICAgICAgIGQ6IGBNICR7Zm10KHcxeCl9ICR7Zm10KHcxeSl9IEwgJHtmbXQodGlwWCl9ICR7Zm10KHRpcFkpfSBMICR7Zm10KHcyeCl9ICR7Zm10KHcyeSl9YFxuICAgICAgfSxcbiAgICAgIGJhY2tYOiB0aXBYLFxuICAgICAgYmFja1k6IHRpcFlcbiAgICB9XG4gIH1cblxuICAvLyBzb2xpZC10cmlhbmdsZTogb3ZlcmxhcCBwYXRoIGJ5IDAuNnB4IGludG8gYmFzZSB0byBhdm9pZCBzdWItcGl4ZWwgYW50aWFsaWFzaW5nIHNlYW1cbiAgY29uc3QgbGVuID0gU09MSURfVFJJX0xFTiAqIHNjYWxlXG4gIGNvbnN0IGh3ID0gU09MSURfVFJJX0hBTEZfVyAqIHNjYWxlXG4gIGNvbnN0IGJhc2VYID0gdGlwWCAtIGxlbiAqIHV4XG4gIGNvbnN0IGJhc2VZID0gdGlwWSAtIGxlbiAqIHV5XG4gIGNvbnN0IGIxeCA9IGJhc2VYICsgaHcgKiBueFxuICBjb25zdCBiMXkgPSBiYXNlWSArIGh3ICogbnlcbiAgY29uc3QgYjJ4ID0gYmFzZVggLSBodyAqIG54XG4gIGNvbnN0IGIyeSA9IGJhc2VZIC0gaHcgKiBueVxuICByZXR1cm4ge1xuICAgIG1hcmtlcjoge1xuICAgICAga2luZCxcbiAgICAgIHRpcFgsXG4gICAgICB0aXBZLFxuICAgICAgcG9pbnRzOiBgJHtmbXQodGlwWCl9LCR7Zm10KHRpcFkpfSAke2ZtdChiMXgpfSwke2ZtdChiMXkpfSAke2ZtdChiMngpfSwke2ZtdChiMnkpfWBcbiAgICB9LFxuICAgIGJhY2tYOiB0aXBYIC0gKGxlbiAtIDAuNiAqIHNjYWxlKSAqIHV4LFxuICAgIGJhY2tZOiB0aXBZIC0gKGxlbiAtIDAuNiAqIHNjYWxlKSAqIHV5XG4gIH1cbn1cblxuZnVuY3Rpb24gYnVpbGRDcml0ZXJpb25MYWJlbCh0ZXh0OiBzdHJpbmcsIGN4OiBudW1iZXIsIGN5OiBudW1iZXIpOiBSZW5kZXJlZEVkZ2VMYWJlbCB7XG4gIGNvbnN0IGxpbmVzID0gd3JhcFRleHQodGV4dCwgMTgsIDIpXG4gIGNvbnN0IGxvbmdlc3QgPSBNYXRoLm1heCguLi5saW5lcy5tYXAoKGwpID0+IGwubGVuZ3RoKSwgNClcbiAgY29uc3Qgd2lkdGggPSBNYXRoLm1pbigxMjYsIE1hdGgubWF4KDQ0LCBNYXRoLmNlaWwobG9uZ2VzdCAqIDUuOCArIDEyKSkpXG4gIGNvbnN0IGhlaWdodCA9IGxpbmVzLmxlbmd0aCAqIDEyICsgNlxuICByZXR1cm4ge1xuICAgIHg6IGN4LFxuICAgIHk6IGN5LFxuICAgIHRleHQsXG4gICAgd2lkdGgsXG4gICAgaGVpZ2h0LFxuICAgIGxpbmVzLFxuICAgIGtpbmQ6ICdjcml0ZXJpb24nXG4gIH1cbn1cblxuLyoqXG4gKiBEaXN0cmlidXRlIE4gYW5jaG9yIHBvc2l0aW9ucyBhbG9uZyBhIGJveCBlZGdlIGBbY2VudGVyIC0gbWF4U3ByZWFkLCBjZW50ZXIgKyBtYXhTcHJlYWRdYC5cbiAqL1xuZnVuY3Rpb24gZGlzdHJpYnV0ZVBvcnRzKGNlbnRlcjogbnVtYmVyLCBib3hTcGFuOiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiBudW1iZXJbXSB7XG4gIGlmIChjb3VudCA8PSAxKSByZXR1cm4gW2NlbnRlcl1cbiAgY29uc3QgdXNhYmxlID0gTWF0aC5tYXgoNCwgYm94U3BhbiAtIDEyKVxuICBjb25zdCBkZXNpcmVkU3RlcCA9IE1hdGgubWluKDcsIHVzYWJsZSAvIE1hdGgubWF4KDEsIGNvdW50IC0gMSkpXG4gIGNvbnN0IHRvdGFsU3ByZWFkID0gZGVzaXJlZFN0ZXAgKiAoY291bnQgLSAxKVxuICBjb25zdCBzdGFydCA9IGNlbnRlciAtIHRvdGFsU3ByZWFkIC8gMlxuICByZXR1cm4gQXJyYXkuZnJvbSh7IGxlbmd0aDogY291bnQgfSwgKF8sIGkpID0+IHN0YXJ0ICsgaSAqIGRlc2lyZWRTdGVwKVxufVxuXG5mdW5jdGlvbiByZW5kZXJSYWtlR3JvdXAoXG4gIGdyb3VwOiBMYXlvdXRSZWxhdGlvbkdyb3VwLFxuICBwYXJlbnQ6IExheW91dENhdGVnb3J5Tm9kZSxcbiAgY2hpbGRyZW46IExheW91dENhdGVnb3J5Tm9kZVtdLFxuICBvcHRpb25zOiBTeW5jaHJvbmljTGF5b3V0T3B0aW9uc1xuKTogUmVuZGVyZWRSZWxhdGlvbiB7XG4gIGNvbnN0IHBhdGhzOiBzdHJpbmdbXSA9IFtdXG4gIGNvbnN0IHBhdGhDaGlsZElkczogQXJyYXk8c3RyaW5nIHwgdW5kZWZpbmVkPiA9IFtdXG4gIGNvbnN0IG1hcmtlcnM6IFJlbmRlcmVkTWFya2VyW10gPSBbXVxuICBjb25zdCBsYWJlbHM6IFJlbmRlcmVkRWRnZUxhYmVsW10gPSBbXVxuICBjb25zdCBpc0hvcml6b250YWwgPSBvcHRpb25zLm9yaWVudGF0aW9uID09PSAnaG9yaXpvbnRhbCdcbiAgY29uc3QgaXNIaXN0b3JpY0FnZyA9IG9wdGlvbnMubm90YXRpb24gPT09ICdoaXN0b3JpYycgJiYgZ3JvdXAuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXG4gIGNvbnN0IGlzVW1sID0gb3B0aW9ucy5ub3RhdGlvbiA9PT0gJ3VtbCdcbiAgY29uc3QgbVNjYWxlID0gb3B0aW9ucy5taW5pID8gMC41NiA6IDFcbiAgY29uc3Qgc2luZ2xlQ2hpbGRJZCA9IGNoaWxkcmVuLmxlbmd0aCA9PT0gMSA/IGNoaWxkcmVuWzBdPy5pZCA6IHVuZGVmaW5lZFxuXG4gIGlmIChpc0hvcml6b250YWwpIHtcbiAgICBjb25zdCBwYXJlbnRQb3J0WCA9IHBhcmVudC54XG4gICAgY29uc3QgcGFyZW50UG9ydFkgPSBwYXJlbnQueSArIHBhcmVudC5oZWlnaHQgLyAyXG4gICAgY29uc3QgbWF4Q2hpbGRSaWdodFggPSBNYXRoLm1heCguLi5jaGlsZHJlbi5tYXAoKGMpID0+IGMueCArIGMud2lkdGgpKVxuXG4gICAgLy8gUGxhY2UgdmVydGljYWwgcmFrZSBiYXIgY2xlYW5seSBiZXR3ZWVuIGNoaWxkcmVuIGFuZCBwYXJlbnQgKGxlYXZpbmcgcm9vbSBmb3IgcGFyZW50IHN5bWJvbClcbiAgICBjb25zdCBwYXJlbnRTeW1ib2xSZXNlcnZlID0gaXNVbWxcbiAgICAgID8gZ3JvdXAuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXG4gICAgICAgID8gRElBTU9ORF9MRU4gKiBtU2NhbGVcbiAgICAgICAgOiBncm91cC5hYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbidcbiAgICAgICAgICA/IEhPTExPV19UUklfTEVOICogbVNjYWxlXG4gICAgICAgICAgOiAwXG4gICAgICA6IDBcbiAgICBjb25zdCBjaGlsZFN5bWJvbFJlc2VydmUgPSBpc0hpc3RvcmljQWdnID8gU09MSURfVFJJX0xFTiAqIG1TY2FsZSArIDYgOiA2XG4gICAgY29uc3QgYXZhaWxhYmxlR2FwID0gcGFyZW50UG9ydFggLSBtYXhDaGlsZFJpZ2h0WFxuICAgIGNvbnN0IGJhclggPVxuICAgICAgbWF4Q2hpbGRSaWdodFggK1xuICAgICAgTWF0aC5tYXgoXG4gICAgICAgIGNoaWxkU3ltYm9sUmVzZXJ2ZSxcbiAgICAgICAgTWF0aC5taW4oYXZhaWxhYmxlR2FwIC0gcGFyZW50U3ltYm9sUmVzZXJ2ZSAtIDYsIChhdmFpbGFibGVHYXAgLSBwYXJlbnRTeW1ib2xSZXNlcnZlICsgY2hpbGRTeW1ib2xSZXNlcnZlKSAqIDAuNDUpXG4gICAgICApXG5cbiAgICAvLyAxLiBTdGVtIGZyb20gcmFrZSBiYXIgdG8gcGFyZW50IGJvcmRlclxuICAgIGxldCBzdGVtRW5kWCA9IHBhcmVudFBvcnRYXG4gICAgaWYgKGlzVW1sICYmIGdyb3VwLmFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJykge1xuICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ2hvbGxvdy1kaWFtb25kJywgcGFyZW50UG9ydFgsIHBhcmVudFBvcnRZLCAwLCBtU2NhbGUpXG4gICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICBzdGVtRW5kWCA9IGdlb20uYmFja1hcbiAgICB9IGVsc2UgaWYgKGlzVW1sICYmIGdyb3VwLmFic3RyYWN0aW9uVHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJykge1xuICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ2hvbGxvdy10cmlhbmdsZScsIHBhcmVudFBvcnRYLCBwYXJlbnRQb3J0WSwgMCwgbVNjYWxlKVxuICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgc3RlbUVuZFggPSBnZW9tLmJhY2tYXG4gICAgfVxuICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoYmFyWCl9ICR7Zm10KHBhcmVudFBvcnRZKX0gTCAke2ZtdChzdGVtRW5kWCl9ICR7Zm10KHBhcmVudFBvcnRZKX1gKVxuICAgIHBhdGhDaGlsZElkcy5wdXNoKHNpbmdsZUNoaWxkSWQpXG5cbiAgICAvLyAyLiBWZXJ0aWNhbCBiYXIgY29ubmVjdGluZyBhbGwgY2hpbGRyZW4gY2VudGVycyAoYW5kIHBhcmVudCBjZW50ZXIpXG4gICAgY29uc3QgY2hpbGRDZW50ZXJzWSA9IGNoaWxkcmVuLm1hcCgoYykgPT4gYy55ICsgYy5oZWlnaHQgLyAyKVxuICAgIGNvbnN0IG1pblkgPSBNYXRoLm1pbiguLi5jaGlsZENlbnRlcnNZLCBwYXJlbnRQb3J0WSlcbiAgICBjb25zdCBtYXhZID0gTWF0aC5tYXgoLi4uY2hpbGRDZW50ZXJzWSwgcGFyZW50UG9ydFkpXG4gICAgaWYgKG1heFkgLSBtaW5ZID4gMC41KSB7XG4gICAgICBwYXRocy5wdXNoKGBNICR7Zm10KGJhclgpfSAke2ZtdChtaW5ZKX0gTCAke2ZtdChiYXJYKX0gJHtmbXQobWF4WSl9YClcbiAgICAgIHBhdGhDaGlsZElkcy5wdXNoKHNpbmdsZUNoaWxkSWQpXG4gICAgfVxuXG4gICAgLy8gMy4gVGluZXMgdG8gZWFjaCBjaGlsZFxuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgY2hpbGRyZW4pIHtcbiAgICAgIGNvbnN0IGN5ID0gY2hpbGQueSArIGNoaWxkLmhlaWdodCAvIDJcbiAgICAgIGNvbnN0IGNoaWxkUG9ydFggPSBjaGlsZC54ICsgY2hpbGQud2lkdGhcbiAgICAgIGlmIChpc0hpc3RvcmljQWdnKSB7XG4gICAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIGNoaWxkUG9ydFgsIGN5LCBNYXRoLlBJLCBtU2NhbGUpXG4gICAgICAgIG1hcmtlcnMucHVzaChnZW9tLm1hcmtlcilcbiAgICAgICAgcGF0aHMucHVzaChgTSAke2ZtdChiYXJYKX0gJHtmbXQoY3kpfSBMICR7Zm10KGdlb20uYmFja1gpfSAke2ZtdChjeSl9YClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoY2hpbGRQb3J0WCl9ICR7Zm10KGN5KX0gTCAke2ZtdChiYXJYKX0gJHtmbXQoY3kpfWApXG4gICAgICB9XG4gICAgICBwYXRoQ2hpbGRJZHMucHVzaChjaGlsZC5pZClcblxuICAgICAgY29uc3QgY291bnQgPSBncm91cC5lZGdlQ291bnRzW2NoaWxkLmlkXVxuICAgICAgaWYgKGNvdW50ICYmIGNvdW50ID4gMSkge1xuICAgICAgICBsYWJlbHMucHVzaCh7XG4gICAgICAgICAgeDogKGNoaWxkUG9ydFggKyBiYXJYKSAvIDIsXG4gICAgICAgICAgeTogY3kgLSA4LFxuICAgICAgICAgIHRleHQ6IGAke2NvdW50fcOXYCxcbiAgICAgICAgICB3aWR0aDogMjQsXG4gICAgICAgICAgaGVpZ2h0OiAxMyxcbiAgICAgICAgICBsaW5lczogW2Ake2NvdW50fcOXYF0sXG4gICAgICAgICAga2luZDogJ2NvdW50J1xuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChncm91cC5jcml0ZXJpb24/LnRyaW0oKSkge1xuICAgICAgbGFiZWxzLnB1c2goYnVpbGRDcml0ZXJpb25MYWJlbChncm91cC5jcml0ZXJpb24udHJpbSgpLCAoYmFyWCArIHN0ZW1FbmRYKSAvIDIsIHBhcmVudFBvcnRZIC0gMTYpKVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyBWRVJUSUNBTDogcGFyZW50IG9uIHRvcCAoYm90dG9tIGJvcmRlciksIGNoaWxkcmVuIGJlbG93ICh0b3AgYm9yZGVyKVxuICAgIGNvbnN0IHBhcmVudFBvcnRYID0gcGFyZW50LnggKyBwYXJlbnQud2lkdGggLyAyXG4gICAgY29uc3QgcGFyZW50UG9ydFkgPSBwYXJlbnQueSArIHBhcmVudC5oZWlnaHRcbiAgICBjb25zdCBtaW5DaGlsZFRvcFkgPSBNYXRoLm1pbiguLi5jaGlsZHJlbi5tYXAoKGMpID0+IGMueSkpXG5cbiAgICBjb25zdCBwYXJlbnRTeW1ib2xSZXNlcnZlID0gaXNVbWxcbiAgICAgID8gZ3JvdXAuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXG4gICAgICAgID8gRElBTU9ORF9MRU4gKiBtU2NhbGVcbiAgICAgICAgOiBncm91cC5hYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbidcbiAgICAgICAgICA/IEhPTExPV19UUklfTEVOICogbVNjYWxlXG4gICAgICAgICAgOiAwXG4gICAgICA6IDBcbiAgICBjb25zdCBjaGlsZFN5bWJvbFJlc2VydmUgPSBpc0hpc3RvcmljQWdnID8gU09MSURfVFJJX0xFTiAqIG1TY2FsZSArIDYgOiA2XG4gICAgY29uc3QgYXZhaWxhYmxlR2FwID0gbWluQ2hpbGRUb3BZIC0gcGFyZW50UG9ydFlcbiAgICBjb25zdCBiYXJZID1cbiAgICAgIHBhcmVudFBvcnRZICtcbiAgICAgIE1hdGgubWF4KFxuICAgICAgICBwYXJlbnRTeW1ib2xSZXNlcnZlICsgNixcbiAgICAgICAgTWF0aC5taW4oYXZhaWxhYmxlR2FwIC0gY2hpbGRTeW1ib2xSZXNlcnZlLCAoYXZhaWxhYmxlR2FwICsgcGFyZW50U3ltYm9sUmVzZXJ2ZSAtIGNoaWxkU3ltYm9sUmVzZXJ2ZSkgKiAwLjU1KVxuICAgICAgKVxuXG4gICAgLy8gMS4gU3RlbSBmcm9tIHJha2UgYmFyIHVwIHRvIHBhcmVudCBib3R0b20gYm9yZGVyXG4gICAgbGV0IHN0ZW1FbmRZID0gcGFyZW50UG9ydFlcbiAgICBpZiAoaXNVbWwgJiYgZ3JvdXAuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nKSB7XG4gICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnaG9sbG93LWRpYW1vbmQnLCBwYXJlbnRQb3J0WCwgcGFyZW50UG9ydFksIC1NYXRoLlBJIC8gMiwgbVNjYWxlKVxuICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgc3RlbUVuZFkgPSBnZW9tLmJhY2tZXG4gICAgfSBlbHNlIGlmIChpc1VtbCAmJiBncm91cC5hYnN0cmFjdGlvblR5cGUgPT09ICdzcGVjaWFsaXphdGlvbicpIHtcbiAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdob2xsb3ctdHJpYW5nbGUnLCBwYXJlbnRQb3J0WCwgcGFyZW50UG9ydFksIC1NYXRoLlBJIC8gMiwgbVNjYWxlKVxuICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgc3RlbUVuZFkgPSBnZW9tLmJhY2tZXG4gICAgfVxuICAgIHBhdGhzLnB1c2goYE0gJHtmbXQocGFyZW50UG9ydFgpfSAke2ZtdChiYXJZKX0gTCAke2ZtdChwYXJlbnRQb3J0WCl9ICR7Zm10KHN0ZW1FbmRZKX1gKVxuICAgIHBhdGhDaGlsZElkcy5wdXNoKHNpbmdsZUNoaWxkSWQpXG5cbiAgICAvLyAyLiBIb3Jpem9udGFsIGJhciBjb25uZWN0aW5nIGFsbCBjaGlsZHJlbiBjZW50ZXJzXG4gICAgY29uc3QgY2hpbGRDZW50ZXJzWCA9IGNoaWxkcmVuLm1hcCgoYykgPT4gYy54ICsgYy53aWR0aCAvIDIpXG4gICAgY29uc3QgbWluWCA9IE1hdGgubWluKC4uLmNoaWxkQ2VudGVyc1gsIHBhcmVudFBvcnRYKVxuICAgIGNvbnN0IG1heFggPSBNYXRoLm1heCguLi5jaGlsZENlbnRlcnNYLCBwYXJlbnRQb3J0WClcbiAgICBpZiAobWF4WCAtIG1pblggPiAwLjUpIHtcbiAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQobWluWCl9ICR7Zm10KGJhclkpfSBMICR7Zm10KG1heFgpfSAke2ZtdChiYXJZKX1gKVxuICAgICAgcGF0aENoaWxkSWRzLnB1c2goc2luZ2xlQ2hpbGRJZClcbiAgICB9XG5cbiAgICAvLyAzLiBUaW5lcyBkb3duIHRvIGVhY2ggY2hpbGRcbiAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIGNoaWxkcmVuKSB7XG4gICAgICBjb25zdCBjeCA9IGNoaWxkLnggKyBjaGlsZC53aWR0aCAvIDJcbiAgICAgIGNvbnN0IGNoaWxkUG9ydFkgPSBjaGlsZC55XG4gICAgICBpZiAoaXNIaXN0b3JpY0FnZykge1xuICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCBjeCwgY2hpbGRQb3J0WSwgTWF0aC5QSSAvIDIsIG1TY2FsZSlcbiAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KGN4KX0gJHtmbXQoYmFyWSl9IEwgJHtmbXQoY3gpfSAke2ZtdChnZW9tLmJhY2tZKX1gKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcGF0aHMucHVzaChgTSAke2ZtdChjeCl9ICR7Zm10KGJhclkpfSBMICR7Zm10KGN4KX0gJHtmbXQoY2hpbGRQb3J0WSl9YClcbiAgICAgIH1cbiAgICAgIHBhdGhDaGlsZElkcy5wdXNoKGNoaWxkLmlkKVxuXG4gICAgICBjb25zdCBjb3VudCA9IGdyb3VwLmVkZ2VDb3VudHNbY2hpbGQuaWRdXG4gICAgICBpZiAoY291bnQgJiYgY291bnQgPiAxKSB7XG4gICAgICAgIGxhYmVscy5wdXNoKHtcbiAgICAgICAgICB4OiBjeCArIDE0LFxuICAgICAgICAgIHk6IChiYXJZICsgY2hpbGRQb3J0WSkgLyAyLFxuICAgICAgICAgIHRleHQ6IGAke2NvdW50fcOXYCxcbiAgICAgICAgICB3aWR0aDogMjQsXG4gICAgICAgICAgaGVpZ2h0OiAxMyxcbiAgICAgICAgICBsaW5lczogW2Ake2NvdW50fcOXYF0sXG4gICAgICAgICAga2luZDogJ2NvdW50J1xuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChncm91cC5jcml0ZXJpb24/LnRyaW0oKSkge1xuICAgICAgbGFiZWxzLnB1c2goYnVpbGRDcml0ZXJpb25MYWJlbChncm91cC5jcml0ZXJpb24udHJpbSgpLCBwYXJlbnRQb3J0WCwgKGJhclkgKyBzdGVtRW5kWSkgLyAyKSlcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGlkOiBncm91cC5pZCxcbiAgICBwYXJlbnRJZDogZ3JvdXAucGFyZW50SWQsXG4gICAgY2hpbGRJZHM6IGNoaWxkcmVuLm1hcCgoYykgPT4gYy5pZCksXG4gICAgcGF0aENoaWxkSWRzLFxuICAgIGtpbmQ6ICdyYWtlJyxcbiAgICBhYnN0cmFjdGlvblR5cGU6IGdyb3VwLmFic3RyYWN0aW9uVHlwZSxcbiAgICBwYXRocyxcbiAgICBtYXJrZXJzLFxuICAgIGxhYmVscyxcbiAgICBkYXNoZWQ6IGZhbHNlLFxuICAgIGlzRXJyb3I6IGdyb3VwLmhhc0NvbmZsaWN0LFxuICAgIGlzV2FybmluZzogZmFsc2VcbiAgfVxufVxuXG4vKipcbiAqIFJlbmRlciBIaXN0b3JpYyBTcGVjaWFsaXphdGlvbjogZGlyZWN0IGFycm93cyAoc3RyYWlnaHQgb3IgY3VydmVkKSBmcm9tIGVhY2hcbiAqIGNoaWxkIGRpcmVjdGx5IHRvIHRoZSBtb3JlIGdlbmVyYWwgcGFyZW50IGNsYXNzLCB3aXRoIHNvbGlkIHRyaWFuZ2xlcyBhdCB0aGUgcGFyZW50IGJvcmRlci5cbiAqL1xuZnVuY3Rpb24gcmVuZGVyRGlyZWN0U3BlY2lhbGl6YXRpb25Hcm91cChcbiAgZ3JvdXA6IExheW91dFJlbGF0aW9uR3JvdXAsXG4gIHBhcmVudDogTGF5b3V0Q2F0ZWdvcnlOb2RlLFxuICBjaGlsZHJlbjogTGF5b3V0Q2F0ZWdvcnlOb2RlW10sXG4gIG9wdGlvbnM6IFN5bmNocm9uaWNMYXlvdXRPcHRpb25zXG4pOiBSZW5kZXJlZFJlbGF0aW9uIHtcbiAgY29uc3QgcGF0aHM6IHN0cmluZ1tdID0gW11cbiAgY29uc3QgcGF0aENoaWxkSWRzOiBBcnJheTxzdHJpbmcgfCB1bmRlZmluZWQ+ID0gW11cbiAgY29uc3QgbWFya2VyczogUmVuZGVyZWRNYXJrZXJbXSA9IFtdXG4gIGNvbnN0IGxhYmVsczogUmVuZGVyZWRFZGdlTGFiZWxbXSA9IFtdXG4gIGNvbnN0IGlzSG9yaXpvbnRhbCA9IG9wdGlvbnMub3JpZW50YXRpb24gPT09ICdob3Jpem9udGFsJ1xuICBjb25zdCBjdXJ2ZWQgPSBvcHRpb25zLmRpcmVjdEVkZ2VTdHlsZSA9PT0gJ2N1cnZlZCdcbiAgY29uc3QgbVNjYWxlID0gb3B0aW9ucy5taW5pID8gMC41NiA6IDFcblxuICBpZiAoaXNIb3Jpem9udGFsKSB7XG4gICAgY29uc3Qgc29ydGVkID0gWy4uLmNoaWxkcmVuXS5zb3J0KChhLCBiKSA9PiBhLnkgLSBiLnkpXG4gICAgY29uc3QgcG9ydHNZID0gZGlzdHJpYnV0ZVBvcnRzKHBhcmVudC55ICsgcGFyZW50LmhlaWdodCAvIDIsIHBhcmVudC5oZWlnaHQsIHNvcnRlZC5sZW5ndGgpXG4gICAgY29uc3QgdGlwWCA9IHBhcmVudC54XG5cbiAgICBzb3J0ZWQuZm9yRWFjaCgoY2hpbGQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnRYID0gY2hpbGQueCArIGNoaWxkLndpZHRoXG4gICAgICBjb25zdCBzdGFydFkgPSBjaGlsZC55ICsgY2hpbGQuaGVpZ2h0IC8gMlxuICAgICAgY29uc3QgdGlwWSA9IHBvcnRzWVtpZHhdIVxuXG4gICAgICBpZiAoY3VydmVkKSB7XG4gICAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIHRpcFgsIHRpcFksIDAsIG1TY2FsZSlcbiAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICBjb25zdCBkeCA9IE1hdGgubWF4KDEyLCAoZ2VvbS5iYWNrWCAtIHN0YXJ0WCkgKiAwLjUyKVxuICAgICAgICBwYXRocy5wdXNoKFxuICAgICAgICAgIGBNICR7Zm10KHN0YXJ0WCl9ICR7Zm10KHN0YXJ0WSl9IEMgJHtmbXQoc3RhcnRYICsgZHgpfSAke2ZtdChzdGFydFkpfSwgJHtmbXQoZ2VvbS5iYWNrWCAtIGR4KX0gJHtmbXQodGlwWSl9LCAke2ZtdChnZW9tLmJhY2tYKX0gJHtmbXQodGlwWSl9YFxuICAgICAgICApXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIodGlwWSAtIHN0YXJ0WSwgdGlwWCAtIHN0YXJ0WClcbiAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgYW5nbGUsIG1TY2FsZSlcbiAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KHN0YXJ0WCl9ICR7Zm10KHN0YXJ0WSl9IEwgJHtmbXQoZ2VvbS5iYWNrWCl9ICR7Zm10KGdlb20uYmFja1kpfWApXG4gICAgICB9XG4gICAgICBwYXRoQ2hpbGRJZHMucHVzaChjaGlsZC5pZClcblxuICAgICAgY29uc3QgY291bnQgPSBncm91cC5lZGdlQ291bnRzW2NoaWxkLmlkXVxuICAgICAgaWYgKGNvdW50ICYmIGNvdW50ID4gMSkge1xuICAgICAgICBsYWJlbHMucHVzaCh7XG4gICAgICAgICAgeDogc3RhcnRYICsgKHRpcFggLSBzdGFydFgpICogMC4zNSxcbiAgICAgICAgICB5OiBzdGFydFkgKyAodGlwWSAtIHN0YXJ0WSkgKiAwLjM1IC0gNyxcbiAgICAgICAgICB0ZXh0OiBgJHtjb3VudH3Dl2AsXG4gICAgICAgICAgd2lkdGg6IDI0LFxuICAgICAgICAgIGhlaWdodDogMTMsXG4gICAgICAgICAgbGluZXM6IFtgJHtjb3VudH3Dl2BdLFxuICAgICAgICAgIGtpbmQ6ICdjb3VudCdcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgaWYgKGdyb3VwLmNyaXRlcmlvbj8udHJpbSgpKSB7XG4gICAgICBjb25zdCBtYXhDaGlsZFJpZ2h0ID0gTWF0aC5tYXgoLi4uY2hpbGRyZW4ubWFwKChjKSA9PiBjLnggKyBjLndpZHRoKSlcbiAgICAgIGxhYmVscy5wdXNoKFxuICAgICAgICBidWlsZENyaXRlcmlvbkxhYmVsKFxuICAgICAgICAgIGdyb3VwLmNyaXRlcmlvbi50cmltKCksXG4gICAgICAgICAgKG1heENoaWxkUmlnaHQgKyB0aXBYKSAvIDIsXG4gICAgICAgICAgcGFyZW50LnkgLSAxMlxuICAgICAgICApXG4gICAgICApXG4gICAgfVxuICB9IGVsc2Uge1xuICAgIC8vIFZFUlRJQ0FMOiBmcm9tIGVhY2ggY2hpbGQncyB0b3AgZWRnZSBkaXJlY3RseSB1cCB0byBwYXJlbnQncyBib3R0b20gZWRnZVxuICAgIGNvbnN0IHNvcnRlZCA9IFsuLi5jaGlsZHJlbl0uc29ydCgoYSwgYikgPT4gYS54IC0gYi54KVxuICAgIGNvbnN0IHBvcnRzWCA9IGRpc3RyaWJ1dGVQb3J0cyhwYXJlbnQueCArIHBhcmVudC53aWR0aCAvIDIsIHBhcmVudC53aWR0aCwgc29ydGVkLmxlbmd0aClcbiAgICBjb25zdCB0aXBZID0gcGFyZW50LnkgKyBwYXJlbnQuaGVpZ2h0XG5cbiAgICBzb3J0ZWQuZm9yRWFjaCgoY2hpbGQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnRYID0gY2hpbGQueCArIGNoaWxkLndpZHRoIC8gMlxuICAgICAgY29uc3Qgc3RhcnRZID0gY2hpbGQueVxuICAgICAgY29uc3QgdGlwWCA9IHBvcnRzWFtpZHhdIVxuXG4gICAgICBpZiAoY3VydmVkKSB7XG4gICAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIHRpcFgsIHRpcFksIC1NYXRoLlBJIC8gMiwgbVNjYWxlKVxuICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgIGNvbnN0IGR5ID0gTWF0aC5tYXgoMTAsIChzdGFydFkgLSBnZW9tLmJhY2tZKSAqIDAuNTIpXG4gICAgICAgIHBhdGhzLnB1c2goXG4gICAgICAgICAgYE0gJHtmbXQoc3RhcnRYKX0gJHtmbXQoc3RhcnRZKX0gQyAke2ZtdChzdGFydFgpfSAke2ZtdChzdGFydFkgLSBkeSl9LCAke2ZtdCh0aXBYKX0gJHtmbXQoZ2VvbS5iYWNrWSArIGR5KX0sICR7Zm10KHRpcFgpfSAke2ZtdChnZW9tLmJhY2tZKX1gXG4gICAgICAgIClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMih0aXBZIC0gc3RhcnRZLCB0aXBYIC0gc3RhcnRYKVxuICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCB0aXBYLCB0aXBZLCBhbmdsZSwgbVNjYWxlKVxuICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoc3RhcnRYKX0gJHtmbXQoc3RhcnRZKX0gTCAke2ZtdChnZW9tLmJhY2tYKX0gJHtmbXQoZ2VvbS5iYWNrWSl9YClcbiAgICAgIH1cbiAgICAgIHBhdGhDaGlsZElkcy5wdXNoKGNoaWxkLmlkKVxuXG4gICAgICBjb25zdCBjb3VudCA9IGdyb3VwLmVkZ2VDb3VudHNbY2hpbGQuaWRdXG4gICAgICBpZiAoY291bnQgJiYgY291bnQgPiAxKSB7XG4gICAgICAgIGxhYmVscy5wdXNoKHtcbiAgICAgICAgICB4OiBzdGFydFggKyAodGlwWCAtIHN0YXJ0WCkgKiAwLjM1ICsgMTIsXG4gICAgICAgICAgeTogc3RhcnRZICsgKHRpcFkgLSBzdGFydFkpICogMC4zNSxcbiAgICAgICAgICB0ZXh0OiBgJHtjb3VudH3Dl2AsXG4gICAgICAgICAgd2lkdGg6IDI0LFxuICAgICAgICAgIGhlaWdodDogMTMsXG4gICAgICAgICAgbGluZXM6IFtgJHtjb3VudH3Dl2BdLFxuICAgICAgICAgIGtpbmQ6ICdjb3VudCdcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgaWYgKGdyb3VwLmNyaXRlcmlvbj8udHJpbSgpKSB7XG4gICAgICBjb25zdCBtaW5DaGlsZFRvcCA9IE1hdGgubWluKC4uLmNoaWxkcmVuLm1hcCgoYykgPT4gYy55KSlcbiAgICAgIGxhYmVscy5wdXNoKFxuICAgICAgICBidWlsZENyaXRlcmlvbkxhYmVsKFxuICAgICAgICAgIGdyb3VwLmNyaXRlcmlvbi50cmltKCksXG4gICAgICAgICAgcGFyZW50LnggKyBwYXJlbnQud2lkdGggLyAyLFxuICAgICAgICAgICh0aXBZICsgbWluQ2hpbGRUb3ApIC8gMlxuICAgICAgICApXG4gICAgICApXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBpZDogZ3JvdXAuaWQsXG4gICAgcGFyZW50SWQ6IGdyb3VwLnBhcmVudElkLFxuICAgIGNoaWxkSWRzOiBjaGlsZHJlbi5tYXAoKGMpID0+IGMuaWQpLFxuICAgIHBhdGhDaGlsZElkcyxcbiAgICBraW5kOiAnZGlyZWN0JyxcbiAgICBhYnN0cmFjdGlvblR5cGU6IGdyb3VwLmFic3RyYWN0aW9uVHlwZSxcbiAgICBwYXRocyxcbiAgICBtYXJrZXJzLFxuICAgIGxhYmVscyxcbiAgICBkYXNoZWQ6IGZhbHNlLFxuICAgIGlzRXJyb3I6IGdyb3VwLmhhc0NvbmZsaWN0LFxuICAgIGlzV2FybmluZzogZmFsc2VcbiAgfVxufVxuXG4vKipcbiAqIFJlbmRlciByZWxhdGlvbnMgYmV0d2VlbiBhIGNhdGVnb3J5IG5vZGUgYW5kIGl0cyBhdHRhY2hlZCBkZXNjcmlwdGVtIGJveGVzLlxuICpcbiAqIC0gRm9yICoqbm9uLWxlYWYqKiBjYXRlZ29yaWVzIChgIW93bmVyLmlzTGVhZmApLCBhbmNob3IgZGVzY3JpcHRlbXMgY2xlYW5seVxuICogICBvbiB0aGUgc2Vjb25kYXJ5IGJvcmRlciAoYm90dG9tIGJvcmRlciBpbiBIb3Jpem9udGFsLCByaWdodCBib3JkZXIgaW4gVmVydGljYWwpXG4gKiAgIHNvIGRlc2NyaXB0ZW0gY29ubmVjdG9ycyBORVZFUiBvdmVybGFwIG9yIGNvcnJ1cHQgdGhlIGNoaWxkLT5wYXJlbnQgYWJzdHJhY3Rpb25cbiAqICAgcmVsYXRpb24gYW5kIGl0cyBkaWFtb25kL3RyaWFuZ2xlIG1hcmtlci5cbiAqIC0gSW4gYGhpc3RvcmljYCBub3RhdGlvbjogZGlyZWN0IGFycm93cyAobm8gcmFrZSEpIHBvaW50aW5nIGludG8gZWFjaCBkZXNjcmlwdGVtXG4gKiAgIGJvcmRlciB3aXRoIGEgc29saWQgdHJpYW5nbGUuXG4gKiAtIEluIGB1bWxgIG5vdGF0aW9uOiBkYXNoZWQgbGluZS9yYWtlIHdpdGggYW4gb3BlbiBhcnJvdyBwb2ludGluZyBpbnRvIHRoZSBjYXRlZ29yeS5cbiAqL1xuZnVuY3Rpb24gcmVuZGVyRGVzY3JpcHRlbVJlbGF0aW9ucyhcbiAgb3duZXI6IExheW91dENhdGVnb3J5Tm9kZSxcbiAgYm94ZXM6IExheW91dERlc2NyaXB0ZW1Cb3hbXSxcbiAgb3B0aW9uczogU3luY2hyb25pY0xheW91dE9wdGlvbnNcbik6IFJlbmRlcmVkUmVsYXRpb24ge1xuICBjb25zdCBwYXRoczogc3RyaW5nW10gPSBbXVxuICBjb25zdCBtYXJrZXJzOiBSZW5kZXJlZE1hcmtlcltdID0gW11cbiAgY29uc3QgaXNIb3Jpem9udGFsID0gb3B0aW9ucy5vcmllbnRhdGlvbiA9PT0gJ2hvcml6b250YWwnXG4gIGNvbnN0IGlzSGlzdG9yaWMgPSBvcHRpb25zLm5vdGF0aW9uID09PSAnaGlzdG9yaWMnXG4gIGNvbnN0IGN1cnZlZCA9IG9wdGlvbnMuZGlyZWN0RWRnZVN0eWxlID09PSAnY3VydmVkJ1xuICBjb25zdCBpc05vbkxlYWYgPSAhb3duZXIuaXNMZWFmXG5cbiAgaWYgKGlzTm9uTGVhZikge1xuICAgIC8vIE5vbi1sZWFmIG93bmVyOiByb3V0ZSBmcm9tL3RvIHNlY29uZGFyeSBib3JkZXIgKGJvdHRvbSBpbiBILCByaWdodCBpbiBWKVxuICAgIC8vIHRvIHN0YXkgMTAwJSBjbGVhciBvZiB0aGUgY2hpbGQtPnBhcmVudCByZWxhdGlvbiBvbiB0aGUgcHJpbWFyeSBib3JkZXIuXG4gICAgaWYgKGlzSG9yaXpvbnRhbCkge1xuICAgICAgY29uc3QgYW5jaG9yWCA9IG93bmVyLnggKyBNYXRoLm1pbigzNiwgb3duZXIud2lkdGggKiAwLjI4KVxuICAgICAgY29uc3QgYW5jaG9yWSA9IG93bmVyLnkgKyBvd25lci5oZWlnaHRcbiAgICAgIGNvbnN0IHNvcnRlZCA9IFsuLi5ib3hlc10uc29ydCgoYSwgYikgPT4gYS55IC0gYi55KVxuXG4gICAgICBpZiAoaXNIaXN0b3JpYykge1xuICAgICAgICBjb25zdCBzdGFydFBvcnRzWCA9IGRpc3RyaWJ1dGVQb3J0cyhhbmNob3JYLCBNYXRoLm1pbig0OCwgb3duZXIud2lkdGggKiAwLjQpLCBzb3J0ZWQubGVuZ3RoKVxuICAgICAgICBzb3J0ZWQuZm9yRWFjaCgoYm94LCBpZHgpID0+IHtcbiAgICAgICAgICBjb25zdCBzeCA9IHN0YXJ0UG9ydHNYW2lkeF0hXG4gICAgICAgICAgY29uc3Qgc3kgPSBhbmNob3JZXG4gICAgICAgICAgY29uc3QgdGlwWCA9IGJveC54ICsgYm94LndpZHRoXG4gICAgICAgICAgY29uc3QgdGlwWSA9IGJveC55ICsgYm94LmhlaWdodCAvIDJcbiAgICAgICAgICBpZiAoY3VydmVkKSB7XG4gICAgICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCB0aXBYLCB0aXBZLCBNYXRoLlBJKVxuICAgICAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICAgICAgcGF0aHMucHVzaChcbiAgICAgICAgICAgICAgYE0gJHtmbXQoc3gpfSAke2ZtdChzeSl9IEMgJHtmbXQoc3gpfSAke2ZtdCh0aXBZKX0sICR7Zm10KGdlb20uYmFja1ggKyAxOCl9ICR7Zm10KHRpcFkpfSwgJHtmbXQoZ2VvbS5iYWNrWCl9ICR7Zm10KHRpcFkpfWBcbiAgICAgICAgICAgIClcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRpcFkgLSBzeSwgdGlwWCAtIHN4KVxuICAgICAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgYW5nbGUpXG4gICAgICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KHN4KX0gJHtmbXQoc3kpfSBMICR7Zm10KGdlb20uYmFja1gpfSAke2ZtdChnZW9tLmJhY2tZKX1gKVxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFVNTDogZGFzaGVkIEwtc2hhcGVkIHRydW5rIHJpc2luZyBjbGVhbmx5IGludG8gdGhlIGJvdHRvbSBib3JkZXIgd2l0aCBhbiB1cHdhcmQgb3Blbi1hcnJvd1xuICAgICAgICBjb25zdCBhcnJvdyA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ29wZW4tYXJyb3cnLCBhbmNob3JYLCBhbmNob3JZLCAtTWF0aC5QSSAvIDIpXG4gICAgICAgIG1hcmtlcnMucHVzaChhcnJvdy5tYXJrZXIpXG4gICAgICAgIGNvbnN0IG1heFkgPSBNYXRoLm1heCguLi5zb3J0ZWQubWFwKChiKSA9PiBiLnkgKyBiLmhlaWdodCAvIDIpKVxuICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KGFuY2hvclgpfSAke2ZtdChtYXhZKX0gTCAke2ZtdChhbmNob3JYKX0gJHtmbXQoYXJyb3cuYmFja1kpfWApXG4gICAgICAgIGZvciAoY29uc3QgYm94IG9mIHNvcnRlZCkge1xuICAgICAgICAgIGNvbnN0IGN5ID0gYm94LnkgKyBib3guaGVpZ2h0IC8gMlxuICAgICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoYm94LnggKyBib3gud2lkdGgpfSAke2ZtdChjeSl9IEwgJHtmbXQoYW5jaG9yWCl9ICR7Zm10KGN5KX1gKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIFZFUlRJQ0FMIG5vbi1sZWFmOiBhbmNob3Igb24gcmlnaHQgYm9yZGVyIG9mIG93bmVyIChjbGVhciBvZiBib3R0b20gY2hpbGQtPnBhcmVudCByZWxhdGlvbilcbiAgICAgIGNvbnN0IGFuY2hvclggPSBvd25lci54ICsgb3duZXIud2lkdGhcbiAgICAgIGNvbnN0IGFuY2hvclkgPSBvd25lci55ICsgb3duZXIuaGVpZ2h0ICogMC42NVxuICAgICAgY29uc3Qgc29ydGVkID0gWy4uLmJveGVzXS5zb3J0KChhLCBiKSA9PiBhLnggLSBiLngpXG5cbiAgICAgIGlmIChpc0hpc3RvcmljKSB7XG4gICAgICAgIGNvbnN0IHN0YXJ0UG9ydHNZID0gZGlzdHJpYnV0ZVBvcnRzKGFuY2hvclksIE1hdGgubWluKDI0LCBvd25lci5oZWlnaHQgKiAwLjUpLCBzb3J0ZWQubGVuZ3RoKVxuICAgICAgICBzb3J0ZWQuZm9yRWFjaCgoYm94LCBpZHgpID0+IHtcbiAgICAgICAgICBjb25zdCBzeCA9IGFuY2hvclhcbiAgICAgICAgICBjb25zdCBzeSA9IHN0YXJ0UG9ydHNZW2lkeF0hXG4gICAgICAgICAgY29uc3QgdGlwWCA9IGJveC54ICsgYm94LndpZHRoIC8gMlxuICAgICAgICAgIGNvbnN0IHRpcFkgPSBib3gueVxuICAgICAgICAgIGlmIChjdXJ2ZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIHRpcFgsIHRpcFksIE1hdGguUEkgLyAyKVxuICAgICAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICAgICAgcGF0aHMucHVzaChcbiAgICAgICAgICAgICAgYE0gJHtmbXQoc3gpfSAke2ZtdChzeSl9IEMgJHtmbXQodGlwWCl9ICR7Zm10KHN5KX0sICR7Zm10KHRpcFgpfSAke2ZtdChnZW9tLmJhY2tZIC0gMTQpfSwgJHtmbXQodGlwWCl9ICR7Zm10KGdlb20uYmFja1kpfWBcbiAgICAgICAgICAgIClcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRpcFkgLSBzeSwgdGlwWCAtIHN4KVxuICAgICAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgYW5nbGUpXG4gICAgICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KHN4KX0gJHtmbXQoc3kpfSBMICR7Zm10KGdlb20uYmFja1gpfSAke2ZtdChnZW9tLmJhY2tZKX1gKVxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGFycm93ID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnb3Blbi1hcnJvdycsIGFuY2hvclgsIGFuY2hvclksIE1hdGguUEkpXG4gICAgICAgIG1hcmtlcnMucHVzaChhcnJvdy5tYXJrZXIpXG4gICAgICAgIGNvbnN0IG1heFggPSBNYXRoLm1heCguLi5zb3J0ZWQubWFwKChiKSA9PiBiLnggKyBiLndpZHRoIC8gMikpXG4gICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQobWF4WCl9ICR7Zm10KGFuY2hvclkpfSBMICR7Zm10KGFycm93LmJhY2tYKX0gJHtmbXQoYW5jaG9yWSl9YClcbiAgICAgICAgZm9yIChjb25zdCBib3ggb2Ygc29ydGVkKSB7XG4gICAgICAgICAgY29uc3QgY3ggPSBib3gueCArIGJveC53aWR0aCAvIDJcbiAgICAgICAgICBwYXRocy5wdXNoKGBNICR7Zm10KGN4KX0gJHtmbXQoYm94LnkpfSBMICR7Zm10KGN4KX0gJHtmbXQoYW5jaG9yWSl9YClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBpZDogYGRlc2MtcmVsLSR7b3duZXIuaWR9YCxcbiAgICAgIHBhcmVudElkOiBvd25lci5pZCxcbiAgICAgIGtpbmQ6ICdkZXNjcmlwdGVtJyxcbiAgICAgIGFic3RyYWN0aW9uVHlwZTogJycsXG4gICAgICBwYXRocyxcbiAgICAgIG1hcmtlcnMsXG4gICAgICBsYWJlbHM6IFtdLFxuICAgICAgZGFzaGVkOiAhaXNIaXN0b3JpYyxcbiAgICAgIGlzRXJyb3I6IGZhbHNlLFxuICAgICAgaXNXYXJuaW5nOiBmYWxzZVxuICAgIH1cbiAgfVxuXG4gIGlmIChpc0hpc3RvcmljKSB7XG4gICAgLy8gRGlyZWN0IGFycm93cyAobm8gcmFrZSEpIGZyb20gY2F0ZWdvcnkgLT4gZWFjaCBkZXNjcmlwdGVtIHdpdGggc29saWQgdHJpYW5nbGUgYXQgZGVzY3JpcHRlbSBib3JkZXJcbiAgICBpZiAoaXNIb3Jpem9udGFsKSB7XG4gICAgICBjb25zdCBzb3J0ZWQgPSBbLi4uYm94ZXNdLnNvcnQoKGEsIGIpID0+IGEueSAtIGIueSlcbiAgICAgIGNvbnN0IHN0YXJ0UG9ydHNZID0gZGlzdHJpYnV0ZVBvcnRzKG93bmVyLnkgKyBvd25lci5oZWlnaHQgLyAyLCBvd25lci5oZWlnaHQsIHNvcnRlZC5sZW5ndGgpXG4gICAgICBjb25zdCBzdGFydFggPSBvd25lci54XG5cbiAgICAgIHNvcnRlZC5mb3JFYWNoKChib3gsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBzdGFydFkgPSBzdGFydFBvcnRzWVtpZHhdIVxuICAgICAgICBjb25zdCB0aXBYID0gYm94LnggKyBib3gud2lkdGhcbiAgICAgICAgY29uc3QgdGlwWSA9IGJveC55ICsgYm94LmhlaWdodCAvIDJcblxuICAgICAgICBpZiAoY3VydmVkKSB7XG4gICAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgTWF0aC5QSSlcbiAgICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgICAgY29uc3QgZHggPSBNYXRoLm1heCgxMiwgKHN0YXJ0WCAtIGdlb20uYmFja1gpICogMC41KVxuICAgICAgICAgIHBhdGhzLnB1c2goXG4gICAgICAgICAgICBgTSAke2ZtdChzdGFydFgpfSAke2ZtdChzdGFydFkpfSBDICR7Zm10KHN0YXJ0WCAtIGR4KX0gJHtmbXQoc3RhcnRZKX0sICR7Zm10KGdlb20uYmFja1ggKyBkeCl9ICR7Zm10KHRpcFkpfSwgJHtmbXQoZ2VvbS5iYWNrWCl9ICR7Zm10KHRpcFkpfWBcbiAgICAgICAgICApXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRpcFkgLSBzdGFydFksIHRpcFggLSBzdGFydFgpXG4gICAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgYW5nbGUpXG4gICAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoc3RhcnRYKX0gJHtmbXQoc3RhcnRZKX0gTCAke2ZtdChnZW9tLmJhY2tYKX0gJHtmbXQoZ2VvbS5iYWNrWSl9YClcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gVkVSVElDQUw6IGZyb20gY2F0ZWdvcnkgYm90dG9tIGVkZ2UgZGlyZWN0bHkgZG93biB0byBlYWNoIGRlc2NyaXB0ZW0gdG9wIGVkZ2VcbiAgICAgIGNvbnN0IHNvcnRlZCA9IFsuLi5ib3hlc10uc29ydCgoYSwgYikgPT4gYS54IC0gYi54KVxuICAgICAgY29uc3Qgc3RhcnRQb3J0c1ggPSBkaXN0cmlidXRlUG9ydHMob3duZXIueCArIG93bmVyLndpZHRoIC8gMiwgb3duZXIud2lkdGgsIHNvcnRlZC5sZW5ndGgpXG4gICAgICBjb25zdCBzdGFydFkgPSBvd25lci55ICsgb3duZXIuaGVpZ2h0XG5cbiAgICAgIHNvcnRlZC5mb3JFYWNoKChib3gsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBzdGFydFggPSBzdGFydFBvcnRzWFtpZHhdIVxuICAgICAgICBjb25zdCB0aXBYID0gYm94LnggKyBib3gud2lkdGggLyAyXG4gICAgICAgIGNvbnN0IHRpcFkgPSBib3gueVxuXG4gICAgICAgIGlmIChjdXJ2ZWQpIHtcbiAgICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeSgnc29saWQtdHJpYW5nbGUnLCB0aXBYLCB0aXBZLCBNYXRoLlBJIC8gMilcbiAgICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgICAgY29uc3QgZHkgPSBNYXRoLm1heCgxMCwgKGdlb20uYmFja1kgLSBzdGFydFkpICogMC41KVxuICAgICAgICAgIHBhdGhzLnB1c2goXG4gICAgICAgICAgICBgTSAke2ZtdChzdGFydFgpfSAke2ZtdChzdGFydFkpfSBDICR7Zm10KHN0YXJ0WCl9ICR7Zm10KHN0YXJ0WSArIGR5KX0sICR7Zm10KHRpcFgpfSAke2ZtdChnZW9tLmJhY2tZIC0gZHkpfSwgJHtmbXQodGlwWCl9ICR7Zm10KGdlb20uYmFja1kpfWBcbiAgICAgICAgICApXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLmF0YW4yKHRpcFkgLSBzdGFydFksIHRpcFggLSBzdGFydFgpXG4gICAgICAgICAgY29uc3QgZ2VvbSA9IGJ1aWxkTWFya2VyR2VvbWV0cnkoJ3NvbGlkLXRyaWFuZ2xlJywgdGlwWCwgdGlwWSwgYW5nbGUpXG4gICAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoc3RhcnRYKX0gJHtmbXQoc3RhcnRZKX0gTCAke2ZtdChnZW9tLmJhY2tYKX0gJHtmbXQoZ2VvbS5iYWNrWSl9YClcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9XG4gIH0gZWxzZSBpZiAoaXNIb3Jpem9udGFsKSB7XG4gICAgLy8gVU1MIEhvcml6b250YWw6IGRhc2hlZCByYWtlIHdpdGggb3BlbiBhcnJvdyBwb2ludGluZyBpbnRvIHRoZSBjYXRlZ29yeSBsZWZ0IGJvcmRlclxuICAgIGNvbnN0IG93bmVyUG9ydFggPSBvd25lci54XG4gICAgY29uc3Qgb3duZXJQb3J0WSA9IG93bmVyLnkgKyBvd25lci5oZWlnaHQgLyAyXG4gICAgY29uc3QgbWF4RGVzY1JpZ2h0ID0gTWF0aC5tYXgoLi4uYm94ZXMubWFwKChiKSA9PiBiLnggKyBiLndpZHRoKSlcbiAgICBjb25zdCBiYXJYID0gbWF4RGVzY1JpZ2h0ICsgKG93bmVyUG9ydFggLSBtYXhEZXNjUmlnaHQpICogMC40NVxuXG4gICAgY29uc3QgYXJyb3cgPSBidWlsZE1hcmtlckdlb21ldHJ5KCdvcGVuLWFycm93Jywgb3duZXJQb3J0WCwgb3duZXJQb3J0WSwgMClcbiAgICBtYXJrZXJzLnB1c2goYXJyb3cubWFya2VyKVxuICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoYmFyWCl9ICR7Zm10KG93bmVyUG9ydFkpfSBMICR7Zm10KGFycm93LmJhY2tYKX0gJHtmbXQob3duZXJQb3J0WSl9YClcblxuICAgIGNvbnN0IGNlbnRlcnNZID0gYm94ZXMubWFwKChiKSA9PiBiLnkgKyBiLmhlaWdodCAvIDIpXG4gICAgY29uc3QgbWluWSA9IE1hdGgubWluKC4uLmNlbnRlcnNZLCBvd25lclBvcnRZKVxuICAgIGNvbnN0IG1heFkgPSBNYXRoLm1heCguLi5jZW50ZXJzWSwgb3duZXJQb3J0WSlcbiAgICBpZiAobWF4WSAtIG1pblkgPiAwLjUpIHtcbiAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoYmFyWCl9ICR7Zm10KG1pblkpfSBMICR7Zm10KGJhclgpfSAke2ZtdChtYXhZKX1gKVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgYm94IG9mIGJveGVzKSB7XG4gICAgICBjb25zdCBjeSA9IGJveC55ICsgYm94LmhlaWdodCAvIDJcbiAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoYm94LnggKyBib3gud2lkdGgpfSAke2ZtdChjeSl9IEwgJHtmbXQoYmFyWCl9ICR7Zm10KGN5KX1gKVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICAvLyBVTUwgVmVydGljYWw6IGRhc2hlZCByYWtlIHdpdGggb3BlbiBhcnJvdyBwb2ludGluZyB1cCBpbnRvIHRoZSBjYXRlZ29yeSBib3R0b20gYm9yZGVyXG4gICAgY29uc3Qgb3duZXJQb3J0WCA9IG93bmVyLnggKyBvd25lci53aWR0aCAvIDJcbiAgICBjb25zdCBvd25lclBvcnRZID0gb3duZXIueSArIG93bmVyLmhlaWdodFxuICAgIGNvbnN0IG1pbkRlc2NUb3AgPSBNYXRoLm1pbiguLi5ib3hlcy5tYXAoKGIpID0+IGIueSkpXG4gICAgY29uc3QgYmFyWSA9IG93bmVyUG9ydFkgKyAobWluRGVzY1RvcCAtIG93bmVyUG9ydFkpICogMC41NVxuXG4gICAgY29uc3QgYXJyb3cgPSBidWlsZE1hcmtlckdlb21ldHJ5KCdvcGVuLWFycm93Jywgb3duZXJQb3J0WCwgb3duZXJQb3J0WSwgLU1hdGguUEkgLyAyKVxuICAgIG1hcmtlcnMucHVzaChhcnJvdy5tYXJrZXIpXG4gICAgcGF0aHMucHVzaChgTSAke2ZtdChvd25lclBvcnRYKX0gJHtmbXQoYmFyWSl9IEwgJHtmbXQob3duZXJQb3J0WCl9ICR7Zm10KGFycm93LmJhY2tZKX1gKVxuXG4gICAgY29uc3QgY2VudGVyc1ggPSBib3hlcy5tYXAoKGIpID0+IGIueCArIGIud2lkdGggLyAyKVxuICAgIGNvbnN0IG1pblggPSBNYXRoLm1pbiguLi5jZW50ZXJzWCwgb3duZXJQb3J0WClcbiAgICBjb25zdCBtYXhYID0gTWF0aC5tYXgoLi4uY2VudGVyc1gsIG93bmVyUG9ydFgpXG4gICAgaWYgKG1heFggLSBtaW5YID4gMC41KSB7XG4gICAgICBwYXRocy5wdXNoKGBNICR7Zm10KG1pblgpfSAke2ZtdChiYXJZKX0gTCAke2ZtdChtYXhYKX0gJHtmbXQoYmFyWSl9YClcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IGJveCBvZiBib3hlcykge1xuICAgICAgY29uc3QgY3ggPSBib3gueCArIGJveC53aWR0aCAvIDJcbiAgICAgIHBhdGhzLnB1c2goYE0gJHtmbXQoY3gpfSAke2ZtdChiYXJZKX0gTCAke2ZtdChjeCl9ICR7Zm10KGJveC55KX1gKVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaWQ6IGBkZXNjLXJlbC0ke293bmVyLmlkfWAsXG4gICAgcGFyZW50SWQ6IG93bmVyLmlkLFxuICAgIGtpbmQ6ICdkZXNjcmlwdGVtJyxcbiAgICBhYnN0cmFjdGlvblR5cGU6ICcnLFxuICAgIHBhdGhzLFxuICAgIG1hcmtlcnMsXG4gICAgbGFiZWxzOiBbXSxcbiAgICBkYXNoZWQ6ICFpc0hpc3RvcmljLFxuICAgIGlzRXJyb3I6IGZhbHNlLFxuICAgIGlzV2FybmluZzogZmFsc2VcbiAgfVxufVxuXG4vKipcbiAqIENvbXB1dGUgYWxsIHJlbmRlcmVkIFNWRyByZWxhdGlvbiBnZW9tZXRyaWVzIGZvciBhIGxhaWQtb3V0IGdyYXBoLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUFsbFJlbGF0aW9uR2VvbWV0cmllcyhcbiAgbGF5b3V0OiBTeW5jaHJvbmljTGF5b3V0UmVzdWx0LFxuICBvcHRpb25zOiBTeW5jaHJvbmljTGF5b3V0T3B0aW9uc1xuKTogUmVuZGVyZWRSZWxhdGlvbltdIHtcbiAgY29uc3QgcmVsYXRpb25zOiBSZW5kZXJlZFJlbGF0aW9uW10gPSBbXVxuXG4gIC8vIDEuIFByaW1hcnkgdHJlZSByZWxhdGlvbiBncm91cHNcbiAgZm9yIChjb25zdCBncm91cCBvZiBsYXlvdXQucmVsYXRpb25Hcm91cHMpIHtcbiAgICBjb25zdCBwYXJlbnQgPSBsYXlvdXQubm9kZUJ5SWRbZ3JvdXAucGFyZW50SWRdXG4gICAgaWYgKCFwYXJlbnQpIGNvbnRpbnVlXG4gICAgY29uc3QgY2hpbGRyZW4gPSBncm91cC5jaGlsZElkc1xuICAgICAgLm1hcCgoaWQpID0+IGxheW91dC5ub2RlQnlJZFtpZF0pXG4gICAgICAuZmlsdGVyKChuKTogbiBpcyBMYXlvdXRDYXRlZ29yeU5vZGUgPT4gQm9vbGVhbihuKSlcbiAgICBpZiAoY2hpbGRyZW4ubGVuZ3RoID09PSAwKSBjb250aW51ZVxuXG4gICAgY29uc3QgdXNlRGlyZWN0ID1cbiAgICAgIG9wdGlvbnMubm90YXRpb24gPT09ICdoaXN0b3JpYycgJiYgZ3JvdXAuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nXG5cbiAgICBpZiAodXNlRGlyZWN0KSB7XG4gICAgICByZWxhdGlvbnMucHVzaChyZW5kZXJEaXJlY3RTcGVjaWFsaXphdGlvbkdyb3VwKGdyb3VwLCBwYXJlbnQsIGNoaWxkcmVuLCBvcHRpb25zKSlcbiAgICB9IGVsc2Uge1xuICAgICAgcmVsYXRpb25zLnB1c2gocmVuZGVyUmFrZUdyb3VwKGdyb3VwLCBwYXJlbnQsIGNoaWxkcmVuLCBvcHRpb25zKSlcbiAgICB9XG4gIH1cblxuICAvLyAyLiBEZXNjcmlwdGVtIHJlbGF0aW9ucyBncm91cGVkIGJ5IG93bmVyIG5vZGVcbiAgY29uc3QgZGVzY0J5T3duZXIgPSBuZXcgTWFwPHN0cmluZywgTGF5b3V0RGVzY3JpcHRlbUJveFtdPigpXG4gIGZvciAoY29uc3QgZCBvZiBsYXlvdXQuZGVzY3JpcHRlbXMpIHtcbiAgICBjb25zdCBsaXN0ID0gZGVzY0J5T3duZXIuZ2V0KGQub3duZXJOb2RlSWQpID8/IFtdXG4gICAgbGlzdC5wdXNoKGQpXG4gICAgZGVzY0J5T3duZXIuc2V0KGQub3duZXJOb2RlSWQsIGxpc3QpXG4gIH1cbiAgZm9yIChjb25zdCBbb3duZXJJZCwgYm94ZXNdIG9mIGRlc2NCeU93bmVyLmVudHJpZXMoKSkge1xuICAgIGNvbnN0IG93bmVyID0gbGF5b3V0Lm5vZGVCeUlkW293bmVySWRdXG4gICAgaWYgKCFvd25lciB8fCBib3hlcy5sZW5ndGggPT09IDApIGNvbnRpbnVlXG4gICAgcmVsYXRpb25zLnB1c2gocmVuZGVyRGVzY3JpcHRlbVJlbGF0aW9ucyhvd25lciwgYm94ZXMsIG9wdGlvbnMpKVxuICB9XG5cbiAgLy8gMy4gQ3Jvc3MtZWRnZXMgKG11bHRpLXBhcmVudCBEQUcgbGlua3MgYW5kIGN5Y2xlcylcbiAgY29uc3QgaXNIb3Jpem9udGFsID0gb3B0aW9ucy5vcmllbnRhdGlvbiA9PT0gJ2hvcml6b250YWwnXG4gIGZvciAoY29uc3QgY3Jvc3Mgb2YgbGF5b3V0LmNyb3NzRWRnZXMpIHtcbiAgICBjb25zdCBwYXJlbnQgPSBsYXlvdXQubm9kZUJ5SWRbY3Jvc3MucGFyZW50SWRdXG4gICAgY29uc3QgY2hpbGQgPSBsYXlvdXQubm9kZUJ5SWRbY3Jvc3MuY2hpbGRJZF1cbiAgICBpZiAoIXBhcmVudCB8fCAhY2hpbGQpIGNvbnRpbnVlXG5cbiAgICBjb25zdCBzdGFydFggPSBpc0hvcml6b250YWwgPyBjaGlsZC54ICsgY2hpbGQud2lkdGggOiBjaGlsZC54ICsgY2hpbGQud2lkdGggLyAyXG4gICAgY29uc3Qgc3RhcnRZID0gaXNIb3Jpem9udGFsID8gY2hpbGQueSArIGNoaWxkLmhlaWdodCAvIDIgOiBjaGlsZC55XG4gICAgY29uc3QgZW5kWCA9IGlzSG9yaXpvbnRhbCA/IHBhcmVudC54IDogcGFyZW50LnggKyBwYXJlbnQud2lkdGggLyAyXG4gICAgY29uc3QgZW5kWSA9IGlzSG9yaXpvbnRhbCA/IHBhcmVudC55ICsgcGFyZW50LmhlaWdodCAvIDIgOiBwYXJlbnQueSArIHBhcmVudC5oZWlnaHRcblxuICAgIGNvbnN0IG1hcmtlcnM6IFJlbmRlcmVkTWFya2VyW10gPSBbXVxuICAgIGNvbnN0IGxhYmVsczogUmVuZGVyZWRFZGdlTGFiZWxbXSA9IFtdXG4gICAgbGV0IHBhdGhEID0gJydcblxuICAgIGlmIChjcm9zcy5pc0N5Y2xlKSB7XG4gICAgICBjb25zdCBhcmNPZmZzZXQgPSAzNFxuICAgICAgY29uc3QgbXggPSAoc3RhcnRYICsgZW5kWCkgLyAyXG4gICAgICBjb25zdCBteSA9IE1hdGgubWluKHN0YXJ0WSwgZW5kWSkgLSBhcmNPZmZzZXRcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMihlbmRZIC0gbXksIGVuZFggLSBteClcbiAgICAgIGNvbnN0IGdlb20gPSBidWlsZE1hcmtlckdlb21ldHJ5KCdzb2xpZC10cmlhbmdsZScsIGVuZFgsIGVuZFksIGFuZ2xlKVxuICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgcGF0aEQgPSBgTSAke2ZtdChzdGFydFgpfSAke2ZtdChzdGFydFkpfSBRICR7Zm10KG14KX0gJHtmbXQobXkpfSwgJHtmbXQoZ2VvbS5iYWNrWCl9ICR7Zm10KGdlb20uYmFja1kpfWBcbiAgICAgIGxhYmVscy5wdXNoKHtcbiAgICAgICAgeDogbXgsXG4gICAgICAgIHk6IG15IC0gNCxcbiAgICAgICAgdGV4dDogJ+KGuiBjeWNsZScsXG4gICAgICAgIHdpZHRoOiA0OCxcbiAgICAgICAgaGVpZ2h0OiAxNCxcbiAgICAgICAgbGluZXM6IFsn4oa6IGN5Y2xlJ10sXG4gICAgICAgIGtpbmQ6ICdjeWNsZSdcbiAgICAgIH0pXG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGlzSGlzdG9yaWNBZ2cgPSBvcHRpb25zLm5vdGF0aW9uID09PSAnaGlzdG9yaWMnICYmIGNyb3NzLmFic3RyYWN0aW9uVHlwZSA9PT0gJ2FnZ3JlZ2F0aW9uJ1xuICAgICAgY29uc3QgbWFya2VyS2luZDogTWFya2VyS2luZCB8IG51bGwgPVxuICAgICAgICBvcHRpb25zLm5vdGF0aW9uID09PSAndW1sJ1xuICAgICAgICAgID8gY3Jvc3MuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nXG4gICAgICAgICAgICA/ICdob2xsb3ctZGlhbW9uZCdcbiAgICAgICAgICAgIDogY3Jvc3MuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nXG4gICAgICAgICAgICAgID8gJ2hvbGxvdy10cmlhbmdsZSdcbiAgICAgICAgICAgICAgOiBudWxsXG4gICAgICAgICAgOiBjcm9zcy5hYnN0cmFjdGlvblR5cGUgPT09ICdhZ2dyZWdhdGlvbicgfHwgY3Jvc3MuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nXG4gICAgICAgICAgICA/ICdzb2xpZC10cmlhbmdsZSdcbiAgICAgICAgICAgIDogbnVsbFxuXG4gICAgICBjb25zdCBjMXggPSBpc0hvcml6b250YWwgPyBzdGFydFggKyBNYXRoLm1heCgzNiwgTWF0aC5hYnMoZW5kWCAtIHN0YXJ0WCkgKiAwLjQ1KSA6IHN0YXJ0WFxuICAgICAgY29uc3QgYzF5ID0gaXNIb3Jpem9udGFsID8gc3RhcnRZIDogc3RhcnRZIC0gTWF0aC5tYXgoMzYsIE1hdGguYWJzKGVuZFkgLSBzdGFydFkpICogMC40NSlcbiAgICAgIGNvbnN0IGMyeCA9IGlzSG9yaXpvbnRhbCA/IGVuZFggLSBNYXRoLm1heCgzNiwgTWF0aC5hYnMoZW5kWCAtIHN0YXJ0WCkgKiAwLjQ1KSA6IGVuZFhcbiAgICAgIGNvbnN0IGMyeSA9IGlzSG9yaXpvbnRhbCA/IGVuZFkgOiBlbmRZICsgTWF0aC5tYXgoMzYsIE1hdGguYWJzKGVuZFkgLSBzdGFydFkpICogMC40NSlcblxuICAgICAgbGV0IHBTdGFydFggPSBzdGFydFhcbiAgICAgIGxldCBwU3RhcnRZID0gc3RhcnRZXG4gICAgICBsZXQgcEVuZFggPSBlbmRYXG4gICAgICBsZXQgcEVuZFkgPSBlbmRZXG5cbiAgICAgIGlmIChtYXJrZXJLaW5kKSB7XG4gICAgICAgIGlmIChpc0hpc3RvcmljQWdnKSB7XG4gICAgICAgICAgY29uc3QgYW5nbGUgPSBpc0hvcml6b250YWwgPyBNYXRoLlBJIDogTWF0aC5QSSAvIDJcbiAgICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeShtYXJrZXJLaW5kLCBzdGFydFgsIHN0YXJ0WSwgYW5nbGUpXG4gICAgICAgICAgbWFya2Vycy5wdXNoKGdlb20ubWFya2VyKVxuICAgICAgICAgIHBTdGFydFggPSBnZW9tLmJhY2tYXG4gICAgICAgICAgcFN0YXJ0WSA9IGdlb20uYmFja1lcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBhbmdsZSA9IGlzSG9yaXpvbnRhbCA/IDAgOiAtTWF0aC5QSSAvIDJcbiAgICAgICAgICBjb25zdCBnZW9tID0gYnVpbGRNYXJrZXJHZW9tZXRyeShtYXJrZXJLaW5kLCBlbmRYLCBlbmRZLCBhbmdsZSlcbiAgICAgICAgICBtYXJrZXJzLnB1c2goZ2VvbS5tYXJrZXIpXG4gICAgICAgICAgcEVuZFggPSBnZW9tLmJhY2tYXG4gICAgICAgICAgcEVuZFkgPSBnZW9tLmJhY2tZXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcGF0aEQgPSBgTSAke2ZtdChwU3RhcnRYKX0gJHtmbXQocFN0YXJ0WSl9IEMgJHtmbXQoYzF4KX0gJHtmbXQoYzF5KX0sICR7Zm10KGMyeCl9ICR7Zm10KGMyeSl9LCAke2ZtdChwRW5kWCl9ICR7Zm10KHBFbmRZKX1gXG4gICAgfVxuXG4gICAgcmVsYXRpb25zLnB1c2goe1xuICAgICAgaWQ6IGNyb3NzLmlkLFxuICAgICAgcGFyZW50SWQ6IGNyb3NzLnBhcmVudElkLFxuICAgICAgY2hpbGRJZDogY3Jvc3MuY2hpbGRJZCxcbiAgICAgIGtpbmQ6IGNyb3NzLmlzQ3ljbGUgPyAnY3ljbGUnIDogJ2Nyb3NzJyxcbiAgICAgIGFic3RyYWN0aW9uVHlwZTogY3Jvc3MuYWJzdHJhY3Rpb25UeXBlLFxuICAgICAgcGF0aHM6IFtwYXRoRF0sXG4gICAgICBtYXJrZXJzLFxuICAgICAgbGFiZWxzLFxuICAgICAgZGFzaGVkOiB0cnVlLFxuICAgICAgaXNFcnJvcjogY3Jvc3MuaXNDeWNsZSB8fCBjcm9zcy5oYXNDb25mbGljdCxcbiAgICAgIGlzV2FybmluZzogIWNyb3NzLmlzQ3ljbGUgJiYgIWNyb3NzLmhhc0NvbmZsaWN0XG4gICAgfSlcbiAgfVxuXG4gIHJldHVybiByZWxhdGlvbnNcbn1cbiJdLCJuYW1lcyI6WyJtYXhDaGFycyIsImxpbmVzIiwid2lkdGgiLCJoZWlnaHQiLCJtZWFzdXJlZCIsImxlbiIsImh3IiwiYjF4IiwiYjF5IiwiYjJ4IiwiYjJ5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
