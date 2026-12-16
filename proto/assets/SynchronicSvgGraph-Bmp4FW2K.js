import { a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, ag as Fragment, ah as renderList, al as withModifiers, ay as normalizeClass, au as createBaseVNode, ak as toDisplayString, e as computed, a9 as createCommentVNode, aA as normalizeStyle, r as ref, bL as reactive, C as watch, O as onBeforeUnmount, k as onMounted, n as nextTick, a6 as createBlock, af as createVNode, $ as QIcon, W as QBtn, b3 as QSeparator, aj as createTextVNode, bO as Teleport } from "./index-Df3EhI8O.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { c as computeSynchronicLayout, a as computeAllRelationGeometries } from "./edgeGeometry-KVg5GaZ2.js";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgEdges"
  },
  __name: "SynchronicSvgEdges",
  props: {
    relations: {}
  },
  emits: ["relationClick", "relationHover", "hoverEnd"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const __returned__ = { emit };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = { class: "sg-edges-layer" };
const _hoisted_2$2 = ["onClick", "onContextmenu"];
const _hoisted_3$2 = ["d", "onMouseenter", "onMousemove"];
const _hoisted_4$2 = ["d"];
const _hoisted_5$2 = ["d"];
const _hoisted_6$2 = ["points"];
const _hoisted_7$2 = ["x", "y", "width", "height"];
const _hoisted_8$2 = ["x", "y"];
const _hoisted_9$2 = ["x", "dy"];
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("g", _hoisted_1$2, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.relations, (rel) => {
      return openBlock(), createElementBlock("g", {
        key: rel.id,
        class: normalizeClass(["sg-relation", {
          "is-descriptem": rel.kind === "descriptem",
          "is-cross": rel.kind === "cross",
          "is-cycle": rel.kind === "cycle",
          "is-error": rel.isError,
          "is-warning": rel.isWarning
        }]),
        onClick: withModifiers(($event) => $setup.emit("relationClick", rel, $event), ["stop"]),
        onContextmenu: withModifiers(($event) => $setup.emit("relationClick", rel, $event), ["prevent", "stop"]),
        onMouseleave: _cache[0] || (_cache[0] = ($event) => $setup.emit("hoverEnd"))
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(rel.paths, (d, pIdx) => {
          return openBlock(), createElementBlock("path", {
            key: `${rel.id}-hit-${pIdx}`,
            d,
            class: "sg-edge-hit",
            fill: "none",
            onMouseenter: ($event) => $setup.emit("relationHover", rel, rel.pathChildIds?.[pIdx] ?? rel.childId, $event),
            onMousemove: ($event) => $setup.emit("relationHover", rel, rel.pathChildIds?.[pIdx] ?? rel.childId, $event)
          }, null, 40, _hoisted_3$2);
        }), 128)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(rel.paths, (d, pIdx) => {
          return openBlock(), createElementBlock("path", {
            key: `${rel.id}-p-${pIdx}`,
            d,
            class: normalizeClass(["sg-edge-path", { "is-dashed": rel.dashed }]),
            fill: "none"
          }, null, 10, _hoisted_4$2);
        }), 128)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(rel.markers, (m, mIdx) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `${rel.id}-m-${mIdx}`
          }, [
            m.d ? (openBlock(), createElementBlock("path", {
              key: 0,
              d: m.d,
              class: normalizeClass(["sg-marker", `sg-marker-${m.kind}`]),
              fill: "none"
            }, null, 10, _hoisted_5$2)) : (openBlock(), createElementBlock("polygon", {
              key: 1,
              points: m.points,
              class: normalizeClass(["sg-marker", `sg-marker-${m.kind}`])
            }, null, 10, _hoisted_6$2))
          ], 64);
        }), 128)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(rel.labels, (lbl, lIdx) => {
          return openBlock(), createElementBlock("g", {
            key: `${rel.id}-l-${lIdx}`,
            class: normalizeClass(["sg-edge-label", `sg-label-${lbl.kind}`])
          }, [
            createBaseVNode("rect", {
              x: lbl.x - lbl.width / 2,
              y: lbl.y - lbl.height / 2,
              width: lbl.width,
              height: lbl.height,
              rx: "4",
              class: "sg-label-pill"
            }, null, 8, _hoisted_7$2),
            createBaseVNode("text", {
              x: lbl.x,
              y: lbl.y - (lbl.lines.length - 1) * 12 / 2 + 3.5,
              "text-anchor": "middle",
              class: "sg-label-text"
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(lbl.lines, (line, li) => {
                return openBlock(), createElementBlock("tspan", {
                  key: li,
                  x: lbl.x,
                  dy: li === 0 ? 0 : 12
                }, toDisplayString(line), 9, _hoisted_9$2);
              }), 128))
            ], 8, _hoisted_8$2)
          ], 2);
        }), 128))
      ], 42, _hoisted_2$2);
    }), 128))
  ]);
}
const SynchronicSvgEdges = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-c70c923f"], ["__file", "SynchronicSvgEdges.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgNodes"
  },
  __name: "SynchronicSvgNodes",
  props: {
    nodes: {},
    descriptems: {},
    orientation: {},
    compact: { type: Boolean },
    editable: { type: Boolean },
    selectedNodeId: {},
    focusedNodeId: {},
    highlightedNodeId: {},
    highlightedDescriptemId: {},
    dragSourceId: {},
    dropTargetId: {}
  },
  emits: ["nodePointerDown", "nodeClick", "nodeDblClick", "nodeMenuClick", "nodeColorClick", "nodeNoteClick", "nodeContextMenu", "toggleCollapse", "nodeHover", "descriptemClick", "descriptemHover", "hoverEnd"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const nodeLineHeight = computed(() => props.compact ? 15 : 17);
    const descLineHeight = computed(() => props.compact ? 13.5 : 15);
    function nodeTextCenterX(ln) {
      const leftReserve = 22;
      const rightReserve = props.editable ? 48 : ln.node.note ? 22 : 8;
      return ln.x + leftReserve + (ln.width - leftReserve - rightReserve) / 2;
    }
    function nodeTextStartY(ln) {
      const totalTextH = (ln.lines.length - 1) * nodeLineHeight.value;
      return ln.y + ln.height / 2 - totalTextH / 2 + 4;
    }
    function descTextStartY(desc) {
      const totalTextH = (desc.lines.length - 1) * descLineHeight.value;
      return desc.y + desc.height / 2 - totalTextH / 2 + 3.5;
    }
    function rotatedDescTextStartY(desc) {
      const totalTextH = (desc.lines.length - 1) * descLineHeight.value;
      return -totalTextH / 2 + 3.5;
    }
    function nodeRectStyle(ln) {
      if (props.dragSourceId === ln.id) {
        return void 0;
      }
      if (ln.node.color) {
        return { fill: ln.node.color };
      }
      return void 0;
    }
    function collapseBtnTransform(ln) {
      return `translate(${ln.x + 14}, ${ln.y})`;
    }
    const __returned__ = { props, emit, nodeLineHeight, descLineHeight, nodeTextCenterX, nodeTextStartY, descTextStartY, rotatedDescTextStartY, nodeRectStyle, collapseBtnTransform };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = { class: "sg-nodes-layer" };
const _hoisted_2$1 = ["onClick", "onMouseenter"];
const _hoisted_3$1 = ["x", "y", "width", "height"];
const _hoisted_4$1 = ["transform"];
const _hoisted_5$1 = ["x", "y"];
const _hoisted_6$1 = ["x", "dy"];
const _hoisted_7$1 = ["transform"];
const _hoisted_8$1 = ["transform"];
const _hoisted_9$1 = ["x", "y"];
const _hoisted_10$1 = ["x", "dy"];
const _hoisted_11$1 = ["onPointerdown", "onClick", "onDblclick", "onContextmenu", "onMouseenter"];
const _hoisted_12$1 = ["x", "y", "width", "height"];
const _hoisted_13$1 = ["transform"];
const _hoisted_14$1 = ["x", "y"];
const _hoisted_15$1 = ["x", "dy"];
const _hoisted_16$1 = ["transform", "onClick"];
const _hoisted_17$1 = ["transform", "onClick"];
const _hoisted_18$1 = { transform: "translate(-6, -6) scale(0.5)" };
const _hoisted_19$1 = {
  key: 0,
  d: "M12,3C17.5,3 22,6.58 22,11C22,15.42 17.5,19 12,19C10.76,19 9.57,18.82 8.47,18.5C5.55,21 2,21 2,21C4.33,18.67 4.7,17.1 4.75,16.5C3.05,15.07 2,13.13 2,11C2,6.58 6.5,3 12,3Z",
  class: "sg-comment-icon-path"
};
const _hoisted_20$1 = {
  key: 1,
  d: "M12,3C6.5,3 2,6.58 2,11C2.05,13.15 3.06,15.17 4.75,16.5C4.75,17.1 4.33,18.67 2,21C4.37,20.89 6.64,20 8.47,18.5C9.61,18.83 10.81,19 12,19C17.5,19 22,15.42 22,11C22,6.58 17.5,3 12,3M12,17C7.58,17 4,14.31 4,11C4,7.69 7.58,5 12,5C16.42,5 20,7.69 20,11C20,14.31 16.42,17 12,17Z",
  class: "sg-comment-icon-path"
};
const _hoisted_21$1 = ["transform", "onClick"];
const _hoisted_22$1 = ["transform"];
const _hoisted_23$1 = {
  x: "0",
  y: "3.5",
  "text-anchor": "middle",
  class: "sg-badge-text"
};
const _hoisted_24$1 = ["transform"];
const _hoisted_25 = {
  x: "0",
  y: "3.5",
  "text-anchor": "middle",
  class: "sg-inst-badge-text"
};
const _hoisted_26 = ["transform", "onClick"];
const _hoisted_27 = ["x", "width"];
const _hoisted_28 = {
  x: "0",
  y: "3.5",
  "text-anchor": "middle",
  class: "sg-collapse-text"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("g", _hoisted_1$1, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.descriptems, (desc) => {
      return openBlock(), createElementBlock("g", {
        key: desc.id,
        class: normalizeClass(["sg-descriptem-box", { "is-desc-highlighted": Boolean($props.highlightedDescriptemId && desc.descriptemId === $props.highlightedDescriptemId) }]),
        onClick: withModifiers(($event) => $setup.emit("descriptemClick", desc, $event), ["stop"]),
        onMouseenter: ($event) => $setup.emit("descriptemHover", desc, $event),
        onMouseleave: _cache[0] || (_cache[0] = ($event) => $setup.emit("hoverEnd"))
      }, [
        createBaseVNode("rect", {
          x: desc.x,
          y: desc.y,
          width: desc.width,
          height: desc.height,
          rx: "4",
          class: "sg-desc-rect"
        }, null, 8, _hoisted_3$1),
        !desc.rotated ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("g", {
            class: "sg-desc-quote-icon",
            transform: `translate(${desc.x + 5}, ${desc.y + desc.height / 2 - 7}) scale(0.58)`
          }, [..._cache[6] || (_cache[6] = [
            createBaseVNode("path", {
              d: "M14,17H17L19,13V7H13V13H16L14,17M15,9H17V12.76L15.76,15H15.24L16.5,12.5V11H15V9M6,17H9L11,13V7H5V13H8L6,17M7,9H9V12.76L7.76,15H7.24L8.5,12.5V11H7V9Z",
              class: "sg-desc-quote-path"
            }, null, -1)
          ])], 8, _hoisted_4$1),
          createBaseVNode("text", {
            x: desc.x + 22,
            y: $setup.descTextStartY(desc),
            "text-anchor": "start",
            class: "sg-desc-text"
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(desc.lines, (line, li) => {
              return openBlock(), createElementBlock("tspan", {
                key: li,
                x: desc.x + 22,
                dy: li === 0 ? 0 : $setup.descLineHeight
              }, toDisplayString(line), 9, _hoisted_6$1);
            }), 128))
          ], 8, _hoisted_5$1)
        ], 64)) : (openBlock(), createElementBlock("g", {
          key: 1,
          transform: `translate(${desc.x + desc.width / 2}, ${desc.y + desc.height / 2}) rotate(-90)`
        }, [
          createBaseVNode("g", {
            class: "sg-desc-quote-icon",
            transform: `translate(${-desc.height / 2 + 5}, -7) scale(0.58)`
          }, [..._cache[7] || (_cache[7] = [
            createBaseVNode("path", {
              d: "M14,17H17L19,13V7H13V13H16L14,17M15,9H17V12.76L15.76,15H15.24L16.5,12.5V11H15V9M6,17H9L11,13V7H5V13H8L6,17M7,9H9V12.76L7.76,15H7.24L8.5,12.5V11H7V9Z",
              class: "sg-desc-quote-path"
            }, null, -1)
          ])], 8, _hoisted_8$1),
          createBaseVNode("text", {
            x: -desc.height / 2 + 22,
            y: $setup.rotatedDescTextStartY(desc),
            "text-anchor": "start",
            class: "sg-desc-text"
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(desc.lines, (line, li) => {
              return openBlock(), createElementBlock("tspan", {
                key: li,
                x: -desc.height / 2 + 22,
                dy: li === 0 ? 0 : $setup.descLineHeight
              }, toDisplayString(line), 9, _hoisted_10$1);
            }), 128))
          ], 8, _hoisted_9$1)
        ], 8, _hoisted_7$1))
      ], 42, _hoisted_2$1);
    }), 128)),
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.nodes, (ln) => {
      return openBlock(), createElementBlock("g", {
        key: ln.id,
        class: normalizeClass(["sg-category-node", {
          "is-root": ln.node.isRoot,
          "is-leaf": ln.isLeaf,
          "is-error": Boolean(ln.node.errors?.length),
          "is-selected": $props.selectedNodeId === ln.id,
          "is-focused": $props.focusedNodeId === ln.id,
          "is-highlighted": $props.highlightedNodeId === ln.id,
          "is-editable": $props.editable,
          "is-drag-source": $props.dragSourceId === ln.id,
          "is-drop-target": $props.dropTargetId === ln.id
        }]),
        onPointerdown: ($event) => $setup.emit("nodePointerDown", ln, $event),
        onClick: withModifiers(($event) => $setup.emit("nodeClick", ln, $event), ["stop"]),
        onDblclick: withModifiers(($event) => $setup.emit("nodeDblClick", ln, $event), ["stop"]),
        onContextmenu: withModifiers(($event) => $setup.emit("nodeContextMenu", ln, $event), ["prevent", "stop"]),
        onMouseenter: ($event) => $setup.emit("nodeHover", ln, $event),
        onMouseleave: _cache[5] || (_cache[5] = ($event) => $setup.emit("hoverEnd"))
      }, [
        createBaseVNode("rect", {
          x: ln.x,
          y: ln.y,
          width: ln.width,
          height: ln.height,
          rx: "6",
          class: "sg-node-rect",
          style: normalizeStyle($setup.nodeRectStyle(ln))
        }, null, 12, _hoisted_12$1),
        createBaseVNode("g", {
          class: "sg-s-icon",
          transform: `translate(${ln.x + 7}, ${ln.y + ln.height / 2 - 6})`
        }, [
          createBaseVNode("rect", {
            x: "0",
            y: "0",
            width: "12",
            height: "12",
            rx: "2",
            class: normalizeClass(ln.node.isGeneric ? "sg-s-box-generic" : "sg-s-box-specific")
          }, null, 2),
          createBaseVNode("text", {
            x: "6",
            y: "9.2",
            "text-anchor": "middle",
            class: normalizeClass(ln.node.isGeneric ? "sg-s-letter-generic" : "sg-s-letter-specific")
          }, " S ", 2)
        ], 8, _hoisted_13$1),
        createBaseVNode("text", {
          x: $setup.nodeTextCenterX(ln),
          y: $setup.nodeTextStartY(ln),
          "text-anchor": "middle",
          class: normalizeClass(["sg-node-text", { "is-compact": $props.compact }])
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ln.lines, (line, li) => {
            return openBlock(), createElementBlock("tspan", {
              key: li,
              x: $setup.nodeTextCenterX(ln),
              dy: li === 0 ? 0 : $setup.nodeLineHeight
            }, toDisplayString(line), 9, _hoisted_15$1);
          }), 128))
        ], 10, _hoisted_14$1),
        $props.editable ? (openBlock(), createElementBlock("g", {
          key: 0,
          class: "sg-action-btn sg-brush-btn",
          transform: `translate(${ln.x + ln.width - 40}, ${ln.y + ln.height / 2})`,
          onPointerdown: _cache[1] || (_cache[1] = withModifiers(() => {
          }, ["stop"])),
          onClick: withModifiers(($event) => $setup.emit("nodeColorClick", ln, $event), ["stop"])
        }, [..._cache[8] || (_cache[8] = [
          createBaseVNode("rect", {
            x: "-8",
            y: "-10",
            width: "16",
            height: "20",
            rx: "4",
            class: "sg-menu-hit"
          }, null, -1),
          createBaseVNode("g", { transform: "translate(-6, -6) scale(0.5)" }, [
            createBaseVNode("path", {
              d: "M20.71,4.63L19.37,3.29C19,2.9 18.35,2.9 17.96,3.29L9,12.25L11.75,15L20.71,6.04C21.1,5.65 21.1,5 20.71,4.63M7,14A3,3 0 0,0 4,17C4,18.31 2.84,19 2,19C2.92,20.22 4.5,21 6,21A4,4 0 0,0 10,17A3,3 0 0,0 7,14Z",
              class: "sg-action-icon-path"
            })
          ], -1)
        ])], 40, _hoisted_16$1)) : createCommentVNode("", true),
        $props.editable || ln.node.note ? (openBlock(), createElementBlock("g", {
          key: 1,
          class: normalizeClass(["sg-action-btn sg-note-indicator", { "is-empty-note": !ln.node.note }]),
          transform: `translate(${ln.x + ln.width - ($props.editable ? 24 : 14)}, ${ln.y + ln.height / 2})`,
          onPointerdown: _cache[2] || (_cache[2] = withModifiers(() => {
          }, ["stop"])),
          onClick: withModifiers(($event) => $props.editable ? $setup.emit("nodeNoteClick", ln) : void 0, ["stop"])
        }, [
          _cache[9] || (_cache[9] = createBaseVNode("rect", {
            x: "-8",
            y: "-10",
            width: "16",
            height: "20",
            rx: "4",
            class: "sg-menu-hit"
          }, null, -1)),
          createBaseVNode("g", _hoisted_18$1, [
            ln.node.note ? (openBlock(), createElementBlock("path", _hoisted_19$1)) : (openBlock(), createElementBlock("path", _hoisted_20$1))
          ])
        ], 42, _hoisted_17$1)) : createCommentVNode("", true),
        $props.editable ? (openBlock(), createElementBlock("g", {
          key: 2,
          class: "sg-menu-btn",
          transform: `translate(${ln.x + ln.width - 9}, ${ln.y + ln.height / 2})`,
          onPointerdown: _cache[3] || (_cache[3] = withModifiers(() => {
          }, ["stop"])),
          onClick: withModifiers(($event) => $setup.emit("nodeMenuClick", ln, $event), ["stop"])
        }, [..._cache[10] || (_cache[10] = [
          createBaseVNode("rect", {
            x: "-7",
            y: "-10",
            width: "14",
            height: "20",
            rx: "4",
            class: "sg-menu-hit"
          }, null, -1),
          createBaseVNode("circle", {
            cx: "0",
            cy: "-4.2",
            r: "1.35",
            class: "sg-menu-dot"
          }, null, -1),
          createBaseVNode("circle", {
            cx: "0",
            cy: "0",
            r: "1.35",
            class: "sg-menu-dot"
          }, null, -1),
          createBaseVNode("circle", {
            cx: "0",
            cy: "4.2",
            r: "1.35",
            class: "sg-menu-dot"
          }, null, -1)
        ])], 40, _hoisted_21$1)) : createCommentVNode("", true),
        ln.node.descriptems.length > 0 ? (openBlock(), createElementBlock("g", {
          key: 3,
          class: "sg-badge-group",
          transform: `translate(${ln.x + ln.width - 14}, ${ln.y + ln.height})`
        }, [
          _cache[11] || (_cache[11] = createBaseVNode("rect", {
            x: "-11",
            y: "-7",
            width: "22",
            height: "14",
            rx: "7",
            class: "sg-desc-badge-bg"
          }, null, -1)),
          createBaseVNode("text", _hoisted_23$1, " “" + toDisplayString(ln.node.descriptems.length) + "” ", 1)
        ], 8, _hoisted_22$1)) : createCommentVNode("", true),
        ln.node.isGeneric && (ln.node.instanceCount ?? 0) > 1 ? (openBlock(), createElementBlock("g", {
          key: 4,
          class: "sg-badge-group",
          transform: `translate(${ln.x + ln.width - 12}, ${ln.y + 1})`
        }, [
          _cache[12] || (_cache[12] = createBaseVNode("rect", {
            x: "-12",
            y: "-7",
            width: "24",
            height: "14",
            rx: "7",
            class: "sg-inst-badge-bg"
          }, null, -1)),
          createBaseVNode("text", _hoisted_25, toDisplayString(ln.node.instanceCount) + "× ", 1)
        ], 8, _hoisted_24$1)) : createCommentVNode("", true),
        !ln.isLeaf ? (openBlock(), createElementBlock("g", {
          key: 5,
          class: "sg-collapse-btn",
          transform: $setup.collapseBtnTransform(ln),
          onPointerdown: _cache[4] || (_cache[4] = withModifiers(() => {
          }, ["stop"])),
          onClick: withModifiers(($event) => $setup.emit("toggleCollapse", ln.id), ["stop"])
        }, [
          createBaseVNode("rect", {
            x: ln.isCollapsed ? -14 : -8,
            y: "-8",
            width: ln.isCollapsed ? 28 : 16,
            height: "16",
            rx: "8",
            class: normalizeClass(["sg-collapse-bg", { "is-collapsed": ln.isCollapsed }])
          }, null, 10, _hoisted_27),
          createBaseVNode("text", _hoisted_28, toDisplayString(ln.isCollapsed ? `+${ln.hiddenDescendantCount}` : "−"), 1)
        ], 40, _hoisted_26)) : createCommentVNode("", true)
      ], 42, _hoisted_11$1);
    }), 128))
  ]);
}
const SynchronicSvgNodes = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-7e1e1504"], ["__file", "SynchronicSvgNodes.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgGraph"
  },
  __name: "SynchronicSvgGraph",
  props: {
    data: {},
    orientation: { default: "horizontal" },
    notation: { default: "uml" },
    descriptemsMode: { default: "leaves" },
    shortenDescriptems: { type: Boolean, default: false },
    verticalDescriptems: { type: Boolean, default: false },
    directEdgeStyle: { default: "straight" },
    compact: { type: Boolean, default: false },
    editable: { type: Boolean, default: false },
    showControls: { type: Boolean, default: true },
    showLegend: { type: Boolean, default: true },
    selectedNodeId: { default: null },
    focusedNodeId: { default: null },
    highlightedDescriptemId: { default: null },
    emptyLabel: { default: "Empty synchronic graph" }
  },
  emits: ["nodeClick", "nodeDblClick", "nodeMenuClick", "nodeColorClick", "nodeNoteClick", "nodeContextMenu", "descriptemClick", "relationClick", "reparentNode", "externalDrop", "canvasClick"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const viewportRef = ref(null);
    const svgRef = ref(null);
    const collapsedIds = ref(/* @__PURE__ */ new Set());
    const hoveredNodeId = ref(null);
    const layoutOptions = computed(() => ({
      orientation: props.orientation,
      notation: props.notation,
      descriptemsMode: props.descriptemsMode,
      shortenDescriptems: props.shortenDescriptems,
      verticalDescriptems: props.verticalDescriptems,
      directEdgeStyle: props.directEdgeStyle,
      compact: props.compact,
      collapsedNodeIds: collapsedIds.value
    }));
    const layout = computed(() => computeSynchronicLayout(props.data, layoutOptions.value));
    const relations = computed(() => computeAllRelationGeometries(layout.value, layoutOptions.value));
    const viewBox = reactive({ x: 0, y: 0, w: 800, h: 500 });
    const zoomScale = ref(1);
    const isPanning = ref(false);
    let panStartClient = { x: 0, y: 0 };
    let panStartView = { x: 0, y: 0 };
    const viewBoxString = computed(
      () => `${viewBox.x.toFixed(1)} ${viewBox.y.toFixed(1)} ${Math.max(40, viewBox.w).toFixed(1)} ${Math.max(40, viewBox.h).toFixed(1)}`
    );
    function fitToView() {
      const el = viewportRef.value;
      const contentW = Math.max(120, layout.value.width);
      const contentH = Math.max(80, layout.value.height);
      if (!el || el.clientWidth === 0 || el.clientHeight === 0) {
        viewBox.x = 0;
        viewBox.y = 0;
        viewBox.w = contentW;
        viewBox.h = contentH;
        zoomScale.value = 1;
        return;
      }
      const vpW = el.clientWidth;
      const vpH = el.clientHeight;
      const fitScale = Math.min(1.15, Math.min((vpW - 24) / contentW, (vpH - 24) / contentH));
      const scale = Math.max(0.08, fitScale);
      const vbW = vpW / scale;
      const vbH = vpH / scale;
      viewBox.w = vbW;
      viewBox.h = vbH;
      viewBox.x = (contentW - vbW) / 2;
      viewBox.y = (contentH - vbH) / 2;
      zoomScale.value = scale;
    }
    function resetZoom() {
      const el = viewportRef.value;
      const contentW = Math.max(120, layout.value.width);
      const contentH = Math.max(80, layout.value.height);
      const vpW = el?.clientWidth || contentW;
      const vpH = el?.clientHeight || contentH;
      viewBox.w = vpW;
      viewBox.h = vpH;
      viewBox.x = (contentW - vpW) / 2;
      viewBox.y = (contentH - vpH) / 2;
      zoomScale.value = 1;
    }
    function zoomBy(factor, clientX, clientY) {
      const el = viewportRef.value;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nextScale = Math.min(4, Math.max(0.06, zoomScale.value * factor));
      const actualFactor = nextScale / zoomScale.value;
      if (Math.abs(actualFactor - 1) < 1e-4) return;
      const relX = clientX !== void 0 ? (clientX - rect.left) / rect.width : 0.5;
      const relY = clientY !== void 0 ? (clientY - rect.top) / rect.height : 0.5;
      const focusX = viewBox.x + relX * viewBox.w;
      const focusY = viewBox.y + relY * viewBox.h;
      const nextW = viewBox.w / actualFactor;
      const nextH = viewBox.h / actualFactor;
      viewBox.x = focusX - relX * nextW;
      viewBox.y = focusY - relY * nextH;
      viewBox.w = nextW;
      viewBox.h = nextH;
      zoomScale.value = nextScale;
    }
    function onWheel(e) {
      const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
      zoomBy(factor, e.clientX, e.clientY);
    }
    const tooltip = ref(null);
    const dragState = reactive({
      pending: false,
      active: false,
      sourceId: "",
      sourceIsRoot: false,
      targetId: null,
      dropAsNewRoot: false,
      startClientX: 0,
      startClientY: 0,
      grabOffsetX: 0,
      grabOffsetY: 0,
      ghostX: 0,
      ghostY: 0
    });
    let suppressNextClick = false;
    const dragGhostNode = computed(
      () => dragState.active && dragState.sourceId ? layout.value.nodeById[dragState.sourceId] ?? null : null
    );
    const graphContentBounds = computed(() => {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const n of layout.value.nodes) {
        minX = Math.min(minX, n.x);
        minY = Math.min(minY, n.y);
        maxX = Math.max(maxX, n.x + n.width);
        maxY = Math.max(maxY, n.y + n.height);
      }
      for (const d of layout.value.descriptems) {
        minX = Math.min(minX, d.x);
        minY = Math.min(minY, d.y);
        maxX = Math.max(maxX, d.x + d.width);
        maxY = Math.max(maxY, d.y + d.height);
      }
      return { minX, minY, maxX, maxY };
    });
    function clientToSvgPoint(clientX, clientY) {
      const el = viewportRef.value;
      if (!el || el.clientWidth === 0 || el.clientHeight === 0) {
        return { x: 0, y: 0 };
      }
      const rect = el.getBoundingClientRect();
      const rx = (clientX - rect.left) / rect.width;
      const ry = (clientY - rect.top) / rect.height;
      return {
        x: viewBox.x + rx * viewBox.w,
        y: viewBox.y + ry * viewBox.h
      };
    }
    function findNodeAtSvgPoint(sx, sy, excludeId) {
      for (const n of layout.value.nodes) {
        if (n.id === excludeId) continue;
        if (sx >= n.x && sx <= n.x + n.width && sy >= n.y && sy <= n.y + n.height) {
          return n.id;
        }
      }
      return null;
    }
    function isOutsideGraphBounds(sx, sy) {
      const b = graphContentBounds.value;
      if (!Number.isFinite(b.minX)) return false;
      return sx < b.minX || sx > b.maxX || sy < b.minY || sy > b.maxY;
    }
    function onWindowDragMove(e) {
      if (!dragState.pending && !dragState.active) return;
      const dist = Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY);
      if (!dragState.active && dist >= 5) {
        dragState.active = true;
        tooltip.value = null;
      }
      if (dragState.active) {
        const pt = clientToSvgPoint(e.clientX, e.clientY);
        dragState.ghostX = pt.x - dragState.grabOffsetX;
        dragState.ghostY = pt.y - dragState.grabOffsetY;
        const hitId = findNodeAtSvgPoint(pt.x, pt.y, dragState.sourceId);
        dragState.targetId = hitId;
        dragState.dropAsNewRoot = !hitId && !dragState.sourceIsRoot && isOutsideGraphBounds(pt.x, pt.y);
      }
    }
    function onWindowDragUp() {
      window.removeEventListener("pointermove", onWindowDragMove);
      window.removeEventListener("pointerup", onWindowDragUp);
      if (dragState.active) {
        const sourceId = dragState.sourceId;
        const targetId = dragState.targetId;
        const asNewRoot = dragState.dropAsNewRoot;
        suppressNextClick = true;
        if (targetId && targetId !== sourceId) {
          emit("reparentNode", sourceId, targetId);
        } else if (asNewRoot) {
          emit("reparentNode", sourceId, null);
        }
      }
      dragState.pending = false;
      dragState.active = false;
      dragState.sourceId = "";
      dragState.sourceIsRoot = false;
      dragState.targetId = null;
      dragState.dropAsNewRoot = false;
    }
    function detachDragWindowListeners() {
      window.removeEventListener("pointermove", onWindowDragMove);
      window.removeEventListener("pointerup", onWindowDragUp);
    }
    function onNodePointerDown(ln, e) {
      if (!props.editable || e.button !== 0) return;
      const target = e.target;
      if (target?.closest(".sg-collapse-btn") || target?.closest(".sg-menu-btn") || target?.closest(".sg-action-btn") || target?.closest(".sg-note-indicator")) {
        return;
      }
      e.stopPropagation();
      const pt = clientToSvgPoint(e.clientX, e.clientY);
      dragState.pending = true;
      dragState.active = false;
      dragState.sourceId = ln.id;
      dragState.sourceIsRoot = Boolean(ln.node.isRoot);
      dragState.targetId = null;
      dragState.dropAsNewRoot = false;
      dragState.startClientX = e.clientX;
      dragState.startClientY = e.clientY;
      dragState.grabOffsetX = pt.x - ln.x;
      dragState.grabOffsetY = pt.y - ln.y;
      dragState.ghostX = ln.x;
      dragState.ghostY = ln.y;
      window.addEventListener("pointermove", onWindowDragMove);
      window.addEventListener("pointerup", onWindowDragUp);
    }
    function onPointerDown(e) {
      if (e.button !== 0) return;
      const target = e.target;
      if (target?.closest(".sg-floating-controls") || target?.closest(".sg-collapse-btn") || target?.closest(".sg-menu-btn")) {
        return;
      }
      isPanning.value = true;
      panStartClient = { x: e.clientX, y: e.clientY };
      panStartView = { x: viewBox.x, y: viewBox.y };
    }
    function onPointerMove(e) {
      if (dragState.pending || dragState.active) return;
      if (!isPanning.value) return;
      const el = viewportRef.value;
      if (!el || el.clientWidth === 0 || el.clientHeight === 0) return;
      const dx = (e.clientX - panStartClient.x) / el.clientWidth * viewBox.w;
      const dy = (e.clientY - panStartClient.y) / el.clientHeight * viewBox.h;
      viewBox.x = panStartView.x - dx;
      viewBox.y = panStartView.y - dy;
    }
    function onPointerUp() {
      isPanning.value = false;
    }
    function toggleCollapse(nodeId) {
      const before = layout.value.nodeById[nodeId];
      const beforeX = before?.x ?? 0;
      const beforeY = before?.y ?? 0;
      const next = new Set(collapsedIds.value);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      collapsedIds.value = next;
      if (before) {
        const after = layout.value.nodeById[nodeId];
        if (after) {
          viewBox.x += after.x - beforeX;
          viewBox.y += after.y - beforeY;
        }
      }
    }
    const hasCollapsibleNodes = computed(() => props.data.edges.length > 0);
    function expandAll() {
      collapsedIds.value = /* @__PURE__ */ new Set();
      void nextTick(() => fitToView());
    }
    function collapseAll() {
      const parentIds = /* @__PURE__ */ new Set();
      for (const edge of props.data.edges) {
        parentIds.add(edge.parentId);
      }
      collapsedIds.value = parentIds;
      void nextTick(() => fitToView());
    }
    function positionTooltip(e) {
      const pad = 14;
      const maxX = window.innerWidth - 310;
      const maxY = window.innerHeight - 180;
      return {
        x: Math.min(maxX, e.clientX + pad),
        y: Math.min(maxY, e.clientY + pad)
      };
    }
    function onNodeHover(ln, e) {
      hoveredNodeId.value = ln.id;
      const pos = positionTooltip(e);
      const parts = [];
      if (ln.node.abstractionType) parts.push(ln.node.abstractionType);
      if (ln.node.criterion) parts.push(`criterion: ${ln.node.criterion}`);
      if (ln.node.instanceCount) parts.push(`${ln.node.instanceCount} instance(s)`);
      tooltip.value = {
        x: pos.x,
        y: pos.y,
        title: ln.node.fullName || ln.node.name,
        subtitle: parts.join(" · "),
        errors: ln.node.errors ?? [],
        quotes: ln.node.descriptems.map((d) => d.text)
      };
    }
    function onDescriptemHover(desc, e) {
      const pos = positionTooltip(e);
      tooltip.value = {
        x: pos.x,
        y: pos.y,
        title: t("synchronicSvg.descriptemTooltipTitle"),
        subtitle: desc.interviewLabel ? t("synchronicSvg.descriptemInterview", { interview: desc.interviewLabel }) : "",
        errors: [],
        quotes: [desc.fullText]
      };
    }
    function formatRelationTypeLabel(rel) {
      if (rel.kind === "cycle") {
        return t("synchronicSvg.relationTypeCycle");
      }
      if (rel.abstractionType === "aggregation") {
        return t("synchronicSvg.legendAggregation");
      }
      if (rel.abstractionType === "specialization") {
        return t("synchronicSvg.legendSpecialization");
      }
      return t("synchronicSvg.absGeneric");
    }
    function onRelationHover(rel, childId, e) {
      if (rel.kind === "descriptem") return;
      const pos = positionTooltip(e);
      const parentNode = layout.value.nodeById[rel.parentId]?.node;
      const parentName = parentNode ? parentNode.fullName || parentNode.name : rel.parentId;
      const typeLabel = formatRelationTypeLabel(rel);
      let subtitle = "";
      if (childId) {
        const childNode = layout.value.nodeById[childId]?.node;
        const childName = childNode ? childNode.fullName || childNode.name : childId;
        subtitle = `${childName} → ${parentName}`;
      } else if (rel.childIds && rel.childIds.length > 0) {
        const childNames = rel.childIds.map((cid) => {
          const cn = layout.value.nodeById[cid]?.node;
          return cn ? cn.fullName || cn.name : cid;
        });
        const preview = childNames.length > 4 ? `${childNames.slice(0, 4).join(", ")} (+${childNames.length - 4})` : childNames.join(", ");
        subtitle = `${preview} → ${parentName}`;
      } else {
        subtitle = parentName;
      }
      tooltip.value = {
        x: pos.x,
        y: pos.y,
        title: typeLabel,
        subtitle,
        errors: rel.isError ? [t("synchronicSvg.relationConflictWarning")] : [],
        quotes: []
      };
    }
    function onHoverEnd() {
      hoveredNodeId.value = null;
      tooltip.value = null;
    }
    function onNodeClick(ln, e) {
      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }
      tooltip.value = null;
      emit("nodeClick", ln, e);
    }
    function onNodeDblClick(ln, e) {
      tooltip.value = null;
      emit("nodeDblClick", ln, e);
    }
    function onNodeMenuClick(ln, e) {
      tooltip.value = null;
      emit("nodeMenuClick", ln, e);
    }
    function onNodeColorClick(ln, e) {
      tooltip.value = null;
      emit("nodeColorClick", ln, e);
    }
    function onNodeNoteClick(ln) {
      tooltip.value = null;
      emit("nodeNoteClick", ln);
    }
    function onNodeContextMenu(ln, e) {
      tooltip.value = null;
      emit("nodeContextMenu", ln, e);
    }
    const ACCEPTED_UPMT_DRAG_TYPES = [
      "upmt/genericsynchroniccategory",
      "upmt/specificsynchroniccategory",
      "upmt/descriptem",
      "upmt/annotation",
      "upmt/selection",
      "upmt/color"
    ];
    const externalDropState = reactive({
      targetNodeId: null,
      onCanvas: false
    });
    const activeDropTargetId = computed(() => {
      if (dragState.active) return dragState.targetId;
      return externalDropState.targetNodeId;
    });
    function hasAcceptedExternalDrag(e) {
      if (!props.editable || !e.dataTransfer) return false;
      const types = Array.from(e.dataTransfer.types);
      return types.some((t2) => ACCEPTED_UPMT_DRAG_TYPES.includes(t2));
    }
    function onExternalDragOver(e) {
      if (!hasAcceptedExternalDrag(e)) return;
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = "copy";
      }
      const pt = clientToSvgPoint(e.clientX, e.clientY);
      const hitId = layout.value.nodes.length > 0 ? findNodeAtSvgPoint(pt.x, pt.y, "") : null;
      externalDropState.targetNodeId = hitId;
      externalDropState.onCanvas = !hitId;
    }
    function onExternalDragLeave(e) {
      const el = viewportRef.value;
      const related = e.relatedTarget;
      if (el && related && el.contains(related)) return;
      externalDropState.targetNodeId = null;
      externalDropState.onCanvas = false;
    }
    function onExternalDrop(e) {
      const targetNodeId = externalDropState.targetNodeId;
      externalDropState.targetNodeId = null;
      externalDropState.onCanvas = false;
      if (!props.editable || !e.dataTransfer) return;
      const dt = e.dataTransfer;
      for (const dragType of Array.from(dt.types)) {
        if (ACCEPTED_UPMT_DRAG_TYPES.includes(dragType)) {
          const payload = dt.getData(dragType);
          const itemType = dragType.replace("upmt/", "");
          emit("externalDrop", { type: itemType, payload, targetNodeId });
          break;
        }
      }
    }
    function focusNode(nodeId) {
      const ln = layout.value.nodeById[nodeId];
      if (!ln) return;
      const pad = 28;
      const fullyInside = ln.x >= viewBox.x + pad && ln.x + ln.width <= viewBox.x + viewBox.w - pad && ln.y >= viewBox.y + pad && ln.y + ln.height <= viewBox.y + viewBox.h - pad;
      if (fullyInside) return;
      viewBox.x = ln.x + ln.width / 2 - viewBox.w / 2;
      viewBox.y = ln.y + ln.height / 2 - viewBox.h / 2;
    }
    function onDescriptemClick(desc, e) {
      emit("descriptemClick", desc, e);
    }
    function onRelationClick(rel, e) {
      tooltip.value = null;
      emit("relationClick", rel, e);
    }
    function exportSvgMarkup() {
      const el = svgRef.value;
      if (!el) return "";
      const clone = el.cloneNode(true);
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", String(layout.value.width));
      clone.setAttribute("height", String(layout.value.height));
      clone.setAttribute("viewBox", `0 0 ${layout.value.width} ${layout.value.height}`);
      const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
      styleEl.textContent = `
    .sg-edge-path { stroke: #334155; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; fill: none; }
    .sg-edge-path.is-dashed { stroke-dasharray: 4 3; }
    .sg-relation.is-descriptem .sg-edge-path { stroke: #64748b; stroke-width: 1.25; }
    .sg-relation.is-cross .sg-edge-path { stroke: #d97706; stroke-width: 1.3; opacity: 0.75; }
    .sg-relation.is-cycle .sg-edge-path, .sg-relation.is-error .sg-edge-path { stroke: #dc2626; stroke-width: 1.75; }
    .sg-marker-hollow-diamond, .sg-marker-hollow-triangle { fill: #ffffff; stroke: #334155; stroke-width: 1.5; stroke-linejoin: round; }
    .sg-marker-solid-triangle { fill: #334155; stroke: none; }
    .sg-marker-open-arrow { fill: none; stroke: #64748b; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
    .sg-relation.is-descriptem .sg-marker-solid-triangle { fill: #64748b; }
    .sg-node-rect { fill: #ffffff; stroke: #475569; stroke-width: 1.4; }
    .sg-category-node.is-error .sg-node-rect { stroke: #dc2626; stroke-width: 2; }
    .sg-node-text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12.5px; font-weight: 500; fill: #0f172a; }
    .sg-category-node.is-root .sg-node-text { font-weight: 600; }
    .sg-desc-rect { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1; stroke-dasharray: 3 2; }
    .sg-desc-text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; font-style: italic; fill: #1e293b; }
    .sg-desc-quote-path { fill: #64748b; }
    .sg-label-pill { fill: #f8fafc; stroke: #cbd5e1; stroke-width: 1; }
    .sg-label-text { font-family: sans-serif; font-size: 10px; fill: #475569; }
    .sg-desc-badge-bg { fill: #e2e8f0; stroke: #94a3b8; stroke-width: 0.8; }
    .sg-badge-text { font-family: sans-serif; font-size: 9px; font-weight: 600; fill: #334155; }
    .sg-inst-badge-bg { fill: #dbeafe; stroke: #60a5fa; stroke-width: 0.8; }
    .sg-inst-badge-text { font-family: sans-serif; font-size: 9px; font-weight: 700; fill: #1e40af; }
    .sg-s-box-specific { fill: #ffffff; stroke: #334155; stroke-width: 1.2; }
    .sg-s-box-generic { fill: #334155; stroke: #334155; stroke-width: 1; }
    .sg-s-letter-specific { font-family: sans-serif; font-size: 8.5px; font-weight: 700; fill: #334155; }
    .sg-s-letter-generic { font-family: sans-serif; font-size: 8.5px; font-weight: 700; fill: #ffffff; }
    .sg-comment-icon-path { fill: #475569; }
    .sg-collapse-btn, .sg-menu-btn, .sg-brush-btn, .sg-note-indicator.is-empty-note, .sg-drag-ghost { display: none; }
  `;
      clone.insertBefore(styleEl, clone.firstChild);
      return new XMLSerializer().serializeToString(clone);
    }
    __expose({
      fitToView,
      resetZoom,
      expandAll,
      collapseAll,
      focusNode,
      exportSvgMarkup
    });
    watch(
      () => [props.data, props.orientation, props.descriptemsMode, props.verticalDescriptems, props.compact],
      () => {
        void nextTick(() => fitToView());
      }
    );
    watch(
      () => props.data,
      () => {
        collapsedIds.value = /* @__PURE__ */ new Set();
        hoveredNodeId.value = null;
        tooltip.value = null;
      }
    );
    onBeforeUnmount(() => {
      detachDragWindowListeners();
      hoveredNodeId.value = null;
      tooltip.value = null;
    });
    onMounted(() => {
      void nextTick(() => fitToView());
    });
    const __returned__ = { props, emit, t, viewportRef, svgRef, collapsedIds, hoveredNodeId, layoutOptions, layout, relations, viewBox, zoomScale, isPanning, get panStartClient() {
      return panStartClient;
    }, set panStartClient(v) {
      panStartClient = v;
    }, get panStartView() {
      return panStartView;
    }, set panStartView(v) {
      panStartView = v;
    }, viewBoxString, fitToView, resetZoom, zoomBy, onWheel, tooltip, dragState, get suppressNextClick() {
      return suppressNextClick;
    }, set suppressNextClick(v) {
      suppressNextClick = v;
    }, dragGhostNode, graphContentBounds, clientToSvgPoint, findNodeAtSvgPoint, isOutsideGraphBounds, onWindowDragMove, onWindowDragUp, detachDragWindowListeners, onNodePointerDown, onPointerDown, onPointerMove, onPointerUp, toggleCollapse, hasCollapsibleNodes, expandAll, collapseAll, positionTooltip, onNodeHover, onDescriptemHover, formatRelationTypeLabel, onRelationHover, onHoverEnd, onNodeClick, onNodeDblClick, onNodeMenuClick, onNodeColorClick, onNodeNoteClick, onNodeContextMenu, ACCEPTED_UPMT_DRAG_TYPES, externalDropState, activeDropTargetId, hasAcceptedExternalDrag, onExternalDragOver, onExternalDragLeave, onExternalDrop, focusNode, onDescriptemClick, onRelationClick, exportSvgMarkup, SynchronicSvgEdges, SynchronicSvgNodes };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = {
  key: 0,
  class: "sg-empty-state"
};
const _hoisted_2 = { class: "q-mt-xs text-grey-6" };
const _hoisted_3 = {
  key: 0,
  class: "q-mt-xs text-caption text-grey-5"
};
const _hoisted_4 = ["viewBox", "aria-label"];
const _hoisted_5 = ["transform"];
const _hoisted_6 = ["width", "height"];
const _hoisted_7 = ["transform"];
const _hoisted_8 = ["x", "y"];
const _hoisted_9 = ["x", "dy"];
const _hoisted_10 = ["transform"];
const _hoisted_11 = {
  x: "0",
  y: "3.5",
  "text-anchor": "middle",
  class: "sg-new-root-text"
};
const _hoisted_12 = {
  key: 2,
  class: "sg-floating-controls"
};
const _hoisted_13 = {
  key: 3,
  class: "sg-legend"
};
const _hoisted_14 = { class: "sg-legend-item" };
const _hoisted_15 = { class: "sg-legend-item" };
const _hoisted_16 = { class: "sg-legend-item" };
const _hoisted_17 = { class: "sg-legend-item" };
const _hoisted_18 = { class: "sg-legend-item" };
const _hoisted_19 = { class: "sg-legend-item" };
const _hoisted_20 = { class: "sg-tt-title" };
const _hoisted_21 = {
  key: 0,
  class: "sg-tt-sub"
};
const _hoisted_22 = {
  key: 1,
  class: "sg-tt-errors"
};
const _hoisted_23 = {
  key: 2,
  class: "sg-tt-quotes"
};
const _hoisted_24 = {
  key: 0,
  class: "sg-tt-more"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    ref: "viewportRef",
    class: normalizeClass(["synchronic-svg-viewport", {
      "is-panning": $setup.isPanning,
      "is-external-drop-canvas": $setup.externalDropState.onCanvas
    }]),
    onWheel: withModifiers($setup.onWheel, ["prevent"]),
    onPointerdown: $setup.onPointerDown,
    onPointermove: $setup.onPointerMove,
    onPointerup: $setup.onPointerUp,
    onPointerleave: $setup.onPointerUp,
    onClick: _cache[6] || (_cache[6] = ($event) => $setup.emit("canvasClick")),
    onDragenter: withModifiers($setup.onExternalDragOver, ["prevent"]),
    onDragover: withModifiers($setup.onExternalDragOver, ["prevent"]),
    onDragleave: $setup.onExternalDragLeave,
    onDrop: withModifiers($setup.onExternalDrop, ["prevent"])
  }, [
    $setup.layout.nodes.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_1, [
      createVNode(QIcon, {
        name: "mdi-graph-outline",
        size: "36px",
        color: "grey-5"
      }),
      createBaseVNode("div", _hoisted_2, toDisplayString($props.emptyLabel), 1),
      $props.editable ? (openBlock(), createElementBlock("div", _hoisted_3, toDisplayString($setup.t("synchronicSvg.emptyDropHint")), 1)) : createCommentVNode("", true)
    ])) : (openBlock(), createElementBlock("svg", {
      key: 1,
      ref: "svgRef",
      class: "sg-canvas",
      viewBox: $setup.viewBoxString,
      preserveAspectRatio: "xMidYMid meet",
      xmlns: "http://www.w3.org/2000/svg",
      role: "img",
      "aria-label": $props.data.title || "Synchronic graph"
    }, [
      createVNode($setup["SynchronicSvgEdges"], {
        relations: $setup.relations,
        onRelationClick: $setup.onRelationClick,
        onRelationHover: $setup.onRelationHover,
        onHoverEnd: $setup.onHoverEnd
      }, null, 8, ["relations"]),
      createVNode($setup["SynchronicSvgNodes"], {
        nodes: $setup.layout.nodes,
        descriptems: $setup.layout.descriptems,
        orientation: $props.orientation ?? "horizontal",
        compact: $props.compact ?? false,
        editable: $props.editable ?? false,
        "selected-node-id": $props.selectedNodeId ?? null,
        "focused-node-id": $props.focusedNodeId ?? null,
        "highlighted-node-id": $setup.hoveredNodeId ?? null,
        "highlighted-descriptem-id": $props.highlightedDescriptemId ?? null,
        "drag-source-id": $setup.dragState.active ? $setup.dragState.sourceId : null,
        "drop-target-id": $setup.activeDropTargetId,
        onNodePointerDown: $setup.onNodePointerDown,
        onNodeClick: $setup.onNodeClick,
        onNodeDblClick: $setup.onNodeDblClick,
        onNodeMenuClick: $setup.onNodeMenuClick,
        onNodeColorClick: $setup.onNodeColorClick,
        onNodeNoteClick: $setup.onNodeNoteClick,
        onNodeContextMenu: $setup.onNodeContextMenu,
        onToggleCollapse: $setup.toggleCollapse,
        onNodeHover: $setup.onNodeHover,
        onDescriptemClick: $setup.onDescriptemClick,
        onDescriptemHover: $setup.onDescriptemHover,
        onHoverEnd: $setup.onHoverEnd
      }, null, 8, ["nodes", "descriptems", "orientation", "compact", "editable", "selected-node-id", "focused-node-id", "highlighted-node-id", "highlighted-descriptem-id", "drag-source-id", "drop-target-id"]),
      $setup.dragState.active && $setup.dragGhostNode ? (openBlock(), createElementBlock("g", {
        key: 0,
        class: "sg-drag-ghost",
        transform: `translate(${$setup.dragState.ghostX}, ${$setup.dragState.ghostY})`
      }, [
        createBaseVNode("rect", {
          x: "0",
          y: "0",
          width: $setup.dragGhostNode.width,
          height: $setup.dragGhostNode.height,
          rx: "6",
          class: normalizeClass(["sg-ghost-rect", { "is-new-root": $setup.dragState.dropAsNewRoot }])
        }, null, 10, _hoisted_6),
        createBaseVNode("g", {
          transform: `translate(7, ${$setup.dragGhostNode.height / 2 - 6})`
        }, [..._cache[7] || (_cache[7] = [
          createBaseVNode("rect", {
            x: "0",
            y: "0",
            width: "12",
            height: "12",
            rx: "2",
            class: "sg-ghost-s-box"
          }, null, -1),
          createBaseVNode("text", {
            x: "6",
            y: "9.2",
            "text-anchor": "middle",
            class: "sg-ghost-s-letter"
          }, "S", -1)
        ])], 8, _hoisted_7),
        createBaseVNode("text", {
          x: 22 + ($setup.dragGhostNode.width - 30) / 2,
          y: $setup.dragGhostNode.height / 2 - ($setup.dragGhostNode.lines.length - 1) * ($props.compact ? 15 : 17) / 2 + 4,
          "text-anchor": "middle",
          class: "sg-ghost-text"
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.dragGhostNode.lines, (line, li) => {
            return openBlock(), createElementBlock("tspan", {
              key: li,
              x: 22 + ($setup.dragGhostNode.width - 30) / 2,
              dy: li === 0 ? 0 : $props.compact ? 15 : 17
            }, toDisplayString(line), 9, _hoisted_9);
          }), 128))
        ], 8, _hoisted_8),
        $setup.dragState.dropAsNewRoot ? (openBlock(), createElementBlock("g", {
          key: 0,
          transform: `translate(${$setup.dragGhostNode.width / 2}, ${$setup.dragGhostNode.height + 12})`
        }, [
          _cache[8] || (_cache[8] = createBaseVNode("rect", {
            x: "-46",
            y: "-9",
            width: "92",
            height: "18",
            rx: "9",
            class: "sg-new-root-pill"
          }, null, -1)),
          createBaseVNode("text", _hoisted_11, toDisplayString($setup.t("synchronicSvg.dropNewRootBadge")), 1)
        ], 8, _hoisted_10)) : createCommentVNode("", true)
      ], 8, _hoisted_5)) : createCommentVNode("", true)
    ], 8, _hoisted_4)),
    $props.showControls && $setup.layout.nodes.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_12, [
      createVNode(QBtn, {
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-plus",
        title: $setup.t("synchronicSvg.zoomIn"),
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => $setup.zoomBy(1.25), ["stop"]))
      }, null, 8, ["title"]),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-minus",
        title: $setup.t("synchronicSvg.zoomOut"),
        onClick: _cache[1] || (_cache[1] = withModifiers(($event) => $setup.zoomBy(1 / 1.25), ["stop"]))
      }, null, 8, ["title"]),
      createVNode(QSeparator, { class: "q-my-xs full-width" }),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-fit-to-screen-outline",
        title: $setup.t("synchronicSvg.fitToView"),
        onClick: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.fitToView(), ["stop"]))
      }, null, 8, ["title"]),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-magnify-remove-outline",
        title: $setup.t("synchronicSvg.resetZoom"),
        onClick: _cache[3] || (_cache[3] = withModifiers(($event) => $setup.resetZoom(), ["stop"]))
      }, null, 8, ["title"]),
      $setup.collapsedIds.size > 0 ? (openBlock(), createBlock(QBtn, {
        key: 0,
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-unfold-more-horizontal",
        title: $setup.t("synchronicSvg.expandAll"),
        onClick: _cache[4] || (_cache[4] = withModifiers(($event) => $setup.expandAll(), ["stop"]))
      }, null, 8, ["title"])) : createCommentVNode("", true),
      $setup.hasCollapsibleNodes ? (openBlock(), createBlock(QBtn, {
        key: 1,
        flat: "",
        dense: "",
        round: "",
        size: "sm",
        icon: "mdi-unfold-less-horizontal",
        title: $setup.t("synchronicSvg.collapseAll"),
        onClick: _cache[5] || (_cache[5] = withModifiers(($event) => $setup.collapseAll(), ["stop"]))
      }, null, 8, ["title"])) : createCommentVNode("", true)
    ])) : createCommentVNode("", true),
    $props.showLegend && $setup.layout.nodes.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_13, [
      $props.notation === "uml" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createBaseVNode("span", _hoisted_14, [
          _cache[9] || (_cache[9] = createBaseVNode("svg", {
            width: "26",
            height: "12",
            viewBox: "0 0 26 12"
          }, [
            createBaseVNode("line", {
              x1: "0",
              y1: "6",
              x2: "12",
              y2: "6",
              stroke: "#334155",
              "stroke-width": "1.5"
            }),
            createBaseVNode("polygon", {
              points: "25,6 18.5,1.5 12,6 18.5,10.5",
              fill: "#fff",
              stroke: "#334155",
              "stroke-width": "1.4"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendAggregation")), 1)
        ]),
        createBaseVNode("span", _hoisted_15, [
          _cache[10] || (_cache[10] = createBaseVNode("svg", {
            width: "24",
            height: "12",
            viewBox: "0 0 24 12"
          }, [
            createBaseVNode("line", {
              x1: "0",
              y1: "6",
              x2: "12",
              y2: "6",
              stroke: "#334155",
              "stroke-width": "1.5"
            }),
            createBaseVNode("polygon", {
              points: "23,6 12,1.5 12,10.5",
              fill: "#fff",
              stroke: "#334155",
              "stroke-width": "1.4"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendSpecialization")), 1)
        ]),
        createBaseVNode("span", _hoisted_16, [
          _cache[11] || (_cache[11] = createBaseVNode("svg", {
            width: "24",
            height: "12",
            viewBox: "0 0 24 12"
          }, [
            createBaseVNode("line", {
              x1: "0",
              y1: "6",
              x2: "22",
              y2: "6",
              stroke: "#64748b",
              "stroke-width": "1.3",
              "stroke-dasharray": "4 3"
            }),
            createBaseVNode("path", {
              d: "M 15 2 L 22 6 L 15 10",
              fill: "none",
              stroke: "#64748b",
              "stroke-width": "1.4",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendDescriptem")), 1)
        ])
      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
        createBaseVNode("span", _hoisted_17, [
          _cache[12] || (_cache[12] = createBaseVNode("svg", {
            width: "28",
            height: "12",
            viewBox: "0 0 28 12"
          }, [
            createBaseVNode("line", {
              x1: "9",
              y1: "6",
              x2: "27",
              y2: "6",
              stroke: "#334155",
              "stroke-width": "1.5"
            }),
            createBaseVNode("line", {
              x1: "17",
              y1: "1.5",
              x2: "17",
              y2: "10.5",
              stroke: "#334155",
              "stroke-width": "1.5"
            }),
            createBaseVNode("polygon", {
              points: "1,6 10,2 10,10",
              fill: "#334155"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendAggregationHistoric")), 1)
        ]),
        createBaseVNode("span", _hoisted_18, [
          _cache[13] || (_cache[13] = createBaseVNode("svg", {
            width: "24",
            height: "12",
            viewBox: "0 0 24 12"
          }, [
            createBaseVNode("line", {
              x1: "1",
              y1: "6",
              x2: "15",
              y2: "6",
              stroke: "#334155",
              "stroke-width": "1.5"
            }),
            createBaseVNode("polygon", {
              points: "23,6 14,2 14,10",
              fill: "#334155"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendSpecializationHistoric")), 1)
        ]),
        createBaseVNode("span", _hoisted_19, [
          _cache[14] || (_cache[14] = createBaseVNode("svg", {
            width: "24",
            height: "12",
            viewBox: "0 0 24 12"
          }, [
            createBaseVNode("line", {
              x1: "9",
              y1: "6",
              x2: "23",
              y2: "6",
              stroke: "#64748b",
              "stroke-width": "1.3"
            }),
            createBaseVNode("polygon", {
              points: "1,6 10,2 10,10",
              fill: "#64748b"
            })
          ], -1)),
          createTextVNode(" " + toDisplayString($setup.t("synchronicSvg.legendDescriptemHistoric")), 1)
        ])
      ], 64))
    ])) : createCommentVNode("", true),
    (openBlock(), createBlock(Teleport, { to: "body" }, [
      $setup.tooltip ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "sg-floating-tooltip",
        style: normalizeStyle({ left: `${$setup.tooltip.x}px`, top: `${$setup.tooltip.y}px` })
      }, [
        createBaseVNode("div", _hoisted_20, toDisplayString($setup.tooltip.title), 1),
        $setup.tooltip.subtitle ? (openBlock(), createElementBlock("div", _hoisted_21, toDisplayString($setup.tooltip.subtitle), 1)) : createCommentVNode("", true),
        $setup.tooltip.errors.length ? (openBlock(), createElementBlock("div", _hoisted_22, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.tooltip.errors, (err, i) => {
            return openBlock(), createElementBlock("div", { key: i }, "⚠ " + toDisplayString(err), 1);
          }), 128))
        ])) : createCommentVNode("", true),
        $setup.tooltip.quotes.length ? (openBlock(), createElementBlock("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.tooltip.quotes.slice(0, 5), (q, i) => {
            return openBlock(), createElementBlock("div", {
              key: i,
              class: "sg-tt-quote"
            }, " “" + toDisplayString(q) + "” ", 1);
          }), 128)),
          $setup.tooltip.quotes.length > 5 ? (openBlock(), createElementBlock("div", _hoisted_24, " +" + toDisplayString($setup.tooltip.quotes.length - 5) + " … ", 1)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ], 4)) : createCommentVNode("", true)
    ]))
  ], 34);
}
const SynchronicSvgGraph = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4ff44a01"], ["__file", "SynchronicSvgGraph.vue"]]);
export {
  SynchronicSvgGraph as S
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU3luY2hyb25pY1N2Z0dyYXBoLUJtcDRGVzJLLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z0VkZ2VzLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL3N5bmNocm9uaWNHcmFwaC9TeW5jaHJvbmljU3ZnTm9kZXMudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvc3luY2hyb25pY0dyYXBoL1N5bmNocm9uaWNTdmdHcmFwaC52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUHVyZSBTVkcgbGF5ZXIgcmVuZGVyaW5nIHN5bmNocm9uaWMgcmVsYXRpb25zIChyYWtlcywgZGlyZWN0IGFycm93cyxcbiAgICBkZXNjcmlwdGVtIGxpbmtzLCBjcm9zcy1lZGdlcywgZXhhY3QgcG9seWdvbiBtYXJrZXJzLCBjcml0ZXJpYSBwaWxscyxcbiAgICBhbmQgbXVsdGlwbGljaXR5IGJhZGdlcykuXG4gIC0tPlxuICA8ZyBjbGFzcz1cInNnLWVkZ2VzLWxheWVyXCI+XG4gICAgPGdcbiAgICAgIHYtZm9yPVwicmVsIGluIHJlbGF0aW9uc1wiXG4gICAgICA6a2V5PVwicmVsLmlkXCJcbiAgICAgIGNsYXNzPVwic2ctcmVsYXRpb25cIlxuICAgICAgOmNsYXNzPVwie1xuICAgICAgICAnaXMtZGVzY3JpcHRlbSc6IHJlbC5raW5kID09PSAnZGVzY3JpcHRlbScsXG4gICAgICAgICdpcy1jcm9zcyc6IHJlbC5raW5kID09PSAnY3Jvc3MnLFxuICAgICAgICAnaXMtY3ljbGUnOiByZWwua2luZCA9PT0gJ2N5Y2xlJyxcbiAgICAgICAgJ2lzLWVycm9yJzogcmVsLmlzRXJyb3IsXG4gICAgICAgICdpcy13YXJuaW5nJzogcmVsLmlzV2FybmluZ1xuICAgICAgfVwiXG4gICAgICBAY2xpY2suc3RvcD1cImVtaXQoJ3JlbGF0aW9uQ2xpY2snLCByZWwsICRldmVudClcIlxuICAgICAgQGNvbnRleHRtZW51LnByZXZlbnQuc3RvcD1cImVtaXQoJ3JlbGF0aW9uQ2xpY2snLCByZWwsICRldmVudClcIlxuICAgICAgQG1vdXNlbGVhdmU9XCJlbWl0KCdob3ZlckVuZCcpXCJcbiAgICA+XG4gICAgICA8IS0tIFdpZGVyIHRyYW5zcGFyZW50IGhpdC1hcmVhIHNvIGNsaWNraW5nL2hvdmVyaW5nIHRoaW4gZWRnZXMgaXMgZWZmb3J0bGVzcyAtLT5cbiAgICAgIDxwYXRoXG4gICAgICAgIHYtZm9yPVwiKGQsIHBJZHgpIGluIHJlbC5wYXRoc1wiXG4gICAgICAgIDprZXk9XCJgJHtyZWwuaWR9LWhpdC0ke3BJZHh9YFwiXG4gICAgICAgIDpkPVwiZFwiXG4gICAgICAgIGNsYXNzPVwic2ctZWRnZS1oaXRcIlxuICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgIEBtb3VzZWVudGVyPVwiZW1pdCgncmVsYXRpb25Ib3ZlcicsIHJlbCwgcmVsLnBhdGhDaGlsZElkcz8uW3BJZHhdID8/IHJlbC5jaGlsZElkLCAkZXZlbnQpXCJcbiAgICAgICAgQG1vdXNlbW92ZT1cImVtaXQoJ3JlbGF0aW9uSG92ZXInLCByZWwsIHJlbC5wYXRoQ2hpbGRJZHM/LltwSWR4XSA/PyByZWwuY2hpbGRJZCwgJGV2ZW50KVwiXG4gICAgICAvPlxuXG4gICAgICA8IS0tIFJlbGF0aW9uIHBhdGhzIChhbHJlYWR5IHRyaW1tZWQgdG8gZXhhY3QgbWFya2VyIHJlYXIgY29ubmVjdGlvbiBwb2ludHMpIC0tPlxuICAgICAgPHBhdGhcbiAgICAgICAgdi1mb3I9XCIoZCwgcElkeCkgaW4gcmVsLnBhdGhzXCJcbiAgICAgICAgOmtleT1cImAke3JlbC5pZH0tcC0ke3BJZHh9YFwiXG4gICAgICAgIDpkPVwiZFwiXG4gICAgICAgIGNsYXNzPVwic2ctZWRnZS1wYXRoXCJcbiAgICAgICAgOmNsYXNzPVwieyAnaXMtZGFzaGVkJzogcmVsLmRhc2hlZCB9XCJcbiAgICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgLz5cblxuICAgICAgPCEtLSBFeGFjdCBnZW9tZXRyaWMgbWFya2VycyAodGlwIHRvdWNoZXMgdGFyZ2V0IGJvcmRlciwgemVybyBvdmVybGFwKSAtLT5cbiAgICAgIDx0ZW1wbGF0ZSB2LWZvcj1cIihtLCBtSWR4KSBpbiByZWwubWFya2Vyc1wiIDprZXk9XCJgJHtyZWwuaWR9LW0tJHttSWR4fWBcIj5cbiAgICAgICAgPHBhdGhcbiAgICAgICAgICB2LWlmPVwibS5kXCJcbiAgICAgICAgICA6ZD1cIm0uZFwiXG4gICAgICAgICAgY2xhc3M9XCJzZy1tYXJrZXJcIlxuICAgICAgICAgIDpjbGFzcz1cImBzZy1tYXJrZXItJHttLmtpbmR9YFwiXG4gICAgICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgICAvPlxuICAgICAgICA8cG9seWdvblxuICAgICAgICAgIHYtZWxzZVxuICAgICAgICAgIDpwb2ludHM9XCJtLnBvaW50c1wiXG4gICAgICAgICAgY2xhc3M9XCJzZy1tYXJrZXJcIlxuICAgICAgICAgIDpjbGFzcz1cImBzZy1tYXJrZXItJHttLmtpbmR9YFwiXG4gICAgICAgIC8+XG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8IS0tIExhYmVsczogY3JpdGVyaWEgcGlsbHMsIG11bHRpcGxpY2l0eSBjb3VudHMsIGN5Y2xlIGluZGljYXRvcnMgLS0+XG4gICAgICA8Z1xuICAgICAgICB2LWZvcj1cIihsYmwsIGxJZHgpIGluIHJlbC5sYWJlbHNcIlxuICAgICAgICA6a2V5PVwiYCR7cmVsLmlkfS1sLSR7bElkeH1gXCJcbiAgICAgICAgY2xhc3M9XCJzZy1lZGdlLWxhYmVsXCJcbiAgICAgICAgOmNsYXNzPVwiYHNnLWxhYmVsLSR7bGJsLmtpbmR9YFwiXG4gICAgICA+XG4gICAgICAgIDxyZWN0XG4gICAgICAgICAgOng9XCJsYmwueCAtIGxibC53aWR0aCAvIDJcIlxuICAgICAgICAgIDp5PVwibGJsLnkgLSBsYmwuaGVpZ2h0IC8gMlwiXG4gICAgICAgICAgOndpZHRoPVwibGJsLndpZHRoXCJcbiAgICAgICAgICA6aGVpZ2h0PVwibGJsLmhlaWdodFwiXG4gICAgICAgICAgcng9XCI0XCJcbiAgICAgICAgICBjbGFzcz1cInNnLWxhYmVsLXBpbGxcIlxuICAgICAgICAvPlxuICAgICAgICA8dGV4dFxuICAgICAgICAgIDp4PVwibGJsLnhcIlxuICAgICAgICAgIDp5PVwibGJsLnkgLSAoKGxibC5saW5lcy5sZW5ndGggLSAxKSAqIDEyKSAvIDIgKyAzLjVcIlxuICAgICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgICBjbGFzcz1cInNnLWxhYmVsLXRleHRcIlxuICAgICAgICA+XG4gICAgICAgICAgPHRzcGFuXG4gICAgICAgICAgICB2LWZvcj1cIihsaW5lLCBsaSkgaW4gbGJsLmxpbmVzXCJcbiAgICAgICAgICAgIDprZXk9XCJsaVwiXG4gICAgICAgICAgICA6eD1cImxibC54XCJcbiAgICAgICAgICAgIDpkeT1cImxpID09PSAwID8gMCA6IDEyXCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7eyBsaW5lIH19XG4gICAgICAgICAgPC90c3Bhbj5cbiAgICAgICAgPC90ZXh0PlxuICAgICAgPC9nPlxuICAgIDwvZz5cbiAgPC9nPlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB0eXBlIHsgUmVuZGVyZWRSZWxhdGlvbiB9IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnU3luY2hyb25pY1N2Z0VkZ2VzJ1xufSlcblxuZGVmaW5lUHJvcHM8e1xuICByZWxhdGlvbnM6IFJlbmRlcmVkUmVsYXRpb25bXVxufT4oKVxuXG5jb25zdCBlbWl0ID0gZGVmaW5lRW1pdHM8e1xuICAoZTogJ3JlbGF0aW9uQ2xpY2snLCByZWxhdGlvbjogUmVuZGVyZWRSZWxhdGlvbiwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkXG4gIChlOiAncmVsYXRpb25Ib3ZlcicsIHJlbGF0aW9uOiBSZW5kZXJlZFJlbGF0aW9uLCBjaGlsZElkOiBzdHJpbmcgfCB1bmRlZmluZWQsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ2hvdmVyRW5kJyk6IHZvaWRcbn0+KClcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnNnLXJlbGF0aW9uIHtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4uc2ctZWRnZS1oaXQge1xuICBzdHJva2U6IHRyYW5zcGFyZW50O1xuICBzdHJva2Utd2lkdGg6IDEyO1xuICBzdHJva2UtbGluZWNhcDogcm91bmQ7XG4gIHN0cm9rZS1saW5lam9pbjogcm91bmQ7XG59XG5cbi5zZy1lZGdlLXBhdGgge1xuICBzdHJva2U6ICMzMzQxNTU7XG4gIHN0cm9rZS13aWR0aDogMS41O1xuICBzdHJva2UtbGluZWNhcDogcm91bmQ7XG4gIHN0cm9rZS1saW5lam9pbjogcm91bmQ7XG4gIHRyYW5zaXRpb246IHN0cm9rZSAwLjEycyBlYXNlLCBzdHJva2Utd2lkdGggMC4xMnMgZWFzZTtcbn1cblxuLnNnLXJlbGF0aW9uOmhvdmVyIC5zZy1lZGdlLXBhdGgge1xuICBzdHJva2U6ICMyNTYzZWI7XG4gIHN0cm9rZS13aWR0aDogMjtcbn1cblxuLnNnLWVkZ2UtcGF0aC5pcy1kYXNoZWQge1xuICBzdHJva2UtZGFzaGFycmF5OiA0IDM7XG59XG5cbi5zZy1yZWxhdGlvbi5pcy1kZXNjcmlwdGVtIC5zZy1lZGdlLXBhdGgge1xuICBzdHJva2U6ICM2NDc0OGI7XG4gIHN0cm9rZS13aWR0aDogMS4yNTtcbn1cblxuLnNnLXJlbGF0aW9uLmlzLWNyb3NzIC5zZy1lZGdlLXBhdGgge1xuICBzdHJva2U6ICNkOTc3MDY7XG4gIHN0cm9rZS13aWR0aDogMS4zO1xuICBvcGFjaXR5OiAwLjc1O1xufVxuXG4vKiBFcnJvciAmIGN5Y2xlIHJlbGF0aW9ucyBNVVNUIGFsd2F5cyBzdGF5IHJlZCwgZXZlbiBvbiBob3ZlciAqL1xuLnNnLXJlbGF0aW9uLmlzLWN5Y2xlIC5zZy1lZGdlLXBhdGgsXG4uc2ctcmVsYXRpb24uaXMtZXJyb3IgLnNnLWVkZ2UtcGF0aCB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbiAgc3Ryb2tlLXdpZHRoOiAxLjc1O1xufVxuXG4uc2ctcmVsYXRpb24uaXMtY3ljbGU6aG92ZXIgLnNnLWVkZ2UtcGF0aCxcbi5zZy1yZWxhdGlvbi5pcy1lcnJvcjpob3ZlciAuc2ctZWRnZS1wYXRoIHtcbiAgc3Ryb2tlOiAjZGMyNjI2O1xuICBzdHJva2Utd2lkdGg6IDIuMjU7XG59XG5cbi8qIEV4YWN0IGdlb21ldHJpYyBtYXJrZXJzICovXG4uc2ctbWFya2VyLWhvbGxvdy1kaWFtb25kLFxuLnNnLW1hcmtlci1ob2xsb3ctdHJpYW5nbGUge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICMzMzQxNTU7XG4gIHN0cm9rZS13aWR0aDogMS41O1xuICBzdHJva2UtbGluZWpvaW46IHJvdW5kO1xufVxuXG4uc2ctbWFya2VyLXNvbGlkLXRyaWFuZ2xlIHtcbiAgZmlsbDogIzMzNDE1NTtcbiAgc3Ryb2tlOiBub25lO1xufVxuXG4uc2ctbWFya2VyLW9wZW4tYXJyb3cge1xuICBmaWxsOiBub25lO1xuICBzdHJva2U6ICM2NDc0OGI7XG4gIHN0cm9rZS13aWR0aDogMS40O1xuICBzdHJva2UtbGluZWNhcDogcm91bmQ7XG4gIHN0cm9rZS1saW5lam9pbjogcm91bmQ7XG59XG5cbi5zZy1yZWxhdGlvbjpob3ZlciAuc2ctbWFya2VyLWhvbGxvdy1kaWFtb25kLFxuLnNnLXJlbGF0aW9uOmhvdmVyIC5zZy1tYXJrZXItaG9sbG93LXRyaWFuZ2xlIHtcbiAgc3Ryb2tlOiAjMjU2M2ViO1xufVxuXG4uc2ctcmVsYXRpb246aG92ZXIgLnNnLW1hcmtlci1zb2xpZC10cmlhbmdsZSB7XG4gIGZpbGw6ICMyNTYzZWI7XG59XG5cbi5zZy1yZWxhdGlvbi5pcy1kZXNjcmlwdGVtIC5zZy1tYXJrZXItc29saWQtdHJpYW5nbGUge1xuICBmaWxsOiAjNjQ3NDhiO1xufVxuXG4uc2ctcmVsYXRpb24uaXMtY3Jvc3MgLnNnLW1hcmtlci1ob2xsb3ctZGlhbW9uZCxcbi5zZy1yZWxhdGlvbi5pcy1jcm9zcyAuc2ctbWFya2VyLWhvbGxvdy10cmlhbmdsZSB7XG4gIHN0cm9rZTogI2Q5NzcwNjtcbn1cblxuLnNnLXJlbGF0aW9uLmlzLWNyb3NzIC5zZy1tYXJrZXItc29saWQtdHJpYW5nbGUge1xuICBmaWxsOiAjZDk3NzA2O1xufVxuXG4uc2ctcmVsYXRpb24uaXMtZXJyb3IgLnNnLW1hcmtlci1ob2xsb3ctZGlhbW9uZCxcbi5zZy1yZWxhdGlvbi5pcy1lcnJvciAuc2ctbWFya2VyLWhvbGxvdy10cmlhbmdsZSxcbi5zZy1yZWxhdGlvbi5pcy1lcnJvcjpob3ZlciAuc2ctbWFya2VyLWhvbGxvdy1kaWFtb25kLFxuLnNnLXJlbGF0aW9uLmlzLWVycm9yOmhvdmVyIC5zZy1tYXJrZXItaG9sbG93LXRyaWFuZ2xlLFxuLnNnLXJlbGF0aW9uLmlzLWN5Y2xlIC5zZy1tYXJrZXItaG9sbG93LWRpYW1vbmQsXG4uc2ctcmVsYXRpb24uaXMtY3ljbGUgLnNnLW1hcmtlci1ob2xsb3ctdHJpYW5nbGUsXG4uc2ctcmVsYXRpb24uaXMtY3ljbGU6aG92ZXIgLnNnLW1hcmtlci1ob2xsb3ctZGlhbW9uZCxcbi5zZy1yZWxhdGlvbi5pcy1jeWNsZTpob3ZlciAuc2ctbWFya2VyLWhvbGxvdy10cmlhbmdsZSB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbn1cblxuLnNnLXJlbGF0aW9uLmlzLWVycm9yIC5zZy1tYXJrZXItc29saWQtdHJpYW5nbGUsXG4uc2ctcmVsYXRpb24uaXMtZXJyb3I6aG92ZXIgLnNnLW1hcmtlci1zb2xpZC10cmlhbmdsZSxcbi5zZy1yZWxhdGlvbi5pcy1jeWNsZSAuc2ctbWFya2VyLXNvbGlkLXRyaWFuZ2xlLFxuLnNnLXJlbGF0aW9uLmlzLWN5Y2xlOmhvdmVyIC5zZy1tYXJrZXItc29saWQtdHJpYW5nbGUge1xuICBmaWxsOiAjZGMyNjI2O1xufVxuXG4vKiBMYWJlbHMgKi9cbi5zZy1sYWJlbC1waWxsIHtcbiAgZmlsbDogI2Y4ZmFmYztcbiAgc3Ryb2tlOiAjY2JkNWUxO1xuICBzdHJva2Utd2lkdGg6IDE7XG59XG5cbi5zZy1sYWJlbC1jeWNsZSAuc2ctbGFiZWwtcGlsbCB7XG4gIGZpbGw6ICNmZWYyZjI7XG4gIHN0cm9rZTogI2ZjYTVhNTtcbn1cblxuLnNnLWxhYmVsLXRleHQge1xuICBmb250LWZhbWlseTogLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWY7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgZmlsbDogIzQ3NTU2OTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG59XG5cbi5zZy1sYWJlbC1jb3VudCAuc2ctbGFiZWwtdGV4dCB7XG4gIGZvbnQtc2l6ZTogOS41cHg7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGZpbGw6ICM2NDc0OGI7XG59XG5cbi5zZy1sYWJlbC1jeWNsZSAuc2ctbGFiZWwtdGV4dCB7XG4gIGZpbGw6ICNiOTFjMWM7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgUHVyZSBTVkcgbGF5ZXIgcmVuZGVyaW5nIHN5bmNocm9uaWMgY2F0ZWdvcnkgYm94ZXMgKFMtaW4tc3F1YXJlIGljb24sXG4gICAgbXVsdGktbGluZSB0ZXh0LCBjb2xvciwgcm9vdCBzdHlsaW5nLCBlcnJvciBoaWdobGlnaHQsIGV4aXN0aW5nIGNvbW1lbnQgaWNvbixcbiAgICBkZXNjcmlwdGVtL2luc3RhbmNlIGJhZGdlcywgMy1kb3RzIG1lbnUgdHJpZ2dlciBpbiBlZGl0IG1vZGUsIGNvbGxhcHNlIHRvZ2dsZSlcbiAgICBhbmQgYXR0YWNoZWQgdmVyYmF0aW0gZGVzY3JpcHRlbSBib3hlcyAoaG9yaXpvbnRhbCBvciAtOTBkZWcgcm90YXRlZCkuXG4gIC0tPlxuICA8ZyBjbGFzcz1cInNnLW5vZGVzLWxheWVyXCI+XG4gICAgPCEtLSBEZXNjcmlwdGVtIGJveGVzIC0tPlxuICAgIDxnXG4gICAgICB2LWZvcj1cImRlc2MgaW4gZGVzY3JpcHRlbXNcIlxuICAgICAgOmtleT1cImRlc2MuaWRcIlxuICAgICAgY2xhc3M9XCJzZy1kZXNjcmlwdGVtLWJveFwiXG4gICAgICA6Y2xhc3M9XCJ7ICdpcy1kZXNjLWhpZ2hsaWdodGVkJzogQm9vbGVhbihoaWdobGlnaHRlZERlc2NyaXB0ZW1JZCAmJiBkZXNjLmRlc2NyaXB0ZW1JZCA9PT0gaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQpIH1cIlxuICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdkZXNjcmlwdGVtQ2xpY2snLCBkZXNjLCAkZXZlbnQpXCJcbiAgICAgIEBtb3VzZWVudGVyPVwiZW1pdCgnZGVzY3JpcHRlbUhvdmVyJywgZGVzYywgJGV2ZW50KVwiXG4gICAgICBAbW91c2VsZWF2ZT1cImVtaXQoJ2hvdmVyRW5kJylcIlxuICAgID5cbiAgICAgIDxyZWN0XG4gICAgICAgIDp4PVwiZGVzYy54XCJcbiAgICAgICAgOnk9XCJkZXNjLnlcIlxuICAgICAgICA6d2lkdGg9XCJkZXNjLndpZHRoXCJcbiAgICAgICAgOmhlaWdodD1cImRlc2MuaGVpZ2h0XCJcbiAgICAgICAgcng9XCI0XCJcbiAgICAgICAgY2xhc3M9XCJzZy1kZXNjLXJlY3RcIlxuICAgICAgLz5cbiAgICAgIDwhLS0gSG9yaXpvbnRhbCBkZXNjcmlwdGVtOiBsYXJnZSBxdW90ZSBpY29uIChtZGktZm9ybWF0LXF1b3RlLWNsb3NlLW91dGxpbmUpICsgaXRhbGljIHRleHQgLS0+XG4gICAgICA8dGVtcGxhdGUgdi1pZj1cIiFkZXNjLnJvdGF0ZWRcIj5cbiAgICAgICAgPGdcbiAgICAgICAgICBjbGFzcz1cInNnLWRlc2MtcXVvdGUtaWNvblwiXG4gICAgICAgICAgOnRyYW5zZm9ybT1cImB0cmFuc2xhdGUoJHtkZXNjLnggKyA1fSwgJHtkZXNjLnkgKyBkZXNjLmhlaWdodCAvIDIgLSA3fSkgc2NhbGUoMC41OClgXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxwYXRoXG4gICAgICAgICAgICBkPVwiTTE0LDE3SDE3TDE5LDEzVjdIMTNWMTNIMTZMMTQsMTdNMTUsOUgxN1YxMi43NkwxNS43NiwxNUgxNS4yNEwxNi41LDEyLjVWMTFIMTVWOU02LDE3SDlMMTEsMTNWN0g1VjEzSDhMNiwxN003LDlIOVYxMi43Nkw3Ljc2LDE1SDcuMjRMOC41LDEyLjVWMTFIN1Y5WlwiXG4gICAgICAgICAgICBjbGFzcz1cInNnLWRlc2MtcXVvdGUtcGF0aFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC9nPlxuICAgICAgICA8dGV4dFxuICAgICAgICAgIDp4PVwiZGVzYy54ICsgMjJcIlxuICAgICAgICAgIDp5PVwiZGVzY1RleHRTdGFydFkoZGVzYylcIlxuICAgICAgICAgIHRleHQtYW5jaG9yPVwic3RhcnRcIlxuICAgICAgICAgIGNsYXNzPVwic2ctZGVzYy10ZXh0XCJcbiAgICAgICAgPlxuICAgICAgICAgIDx0c3BhblxuICAgICAgICAgICAgdi1mb3I9XCIobGluZSwgbGkpIGluIGRlc2MubGluZXNcIlxuICAgICAgICAgICAgOmtleT1cImxpXCJcbiAgICAgICAgICAgIDp4PVwiZGVzYy54ICsgMjJcIlxuICAgICAgICAgICAgOmR5PVwibGkgPT09IDAgPyAwIDogZGVzY0xpbmVIZWlnaHRcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7IGxpbmUgfX1cbiAgICAgICAgICA8L3RzcGFuPlxuICAgICAgICA8L3RleHQ+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgICAgPCEtLSBSb3RhdGVkICgtOTBkZWcpIHZlcnRpY2FsIGRlc2NyaXB0ZW06IGxhcmdlIHF1b3RlIGljb24gKyBpdGFsaWMgdGV4dCAtLT5cbiAgICAgIDxnXG4gICAgICAgIHYtZWxzZVxuICAgICAgICA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSgke2Rlc2MueCArIGRlc2Mud2lkdGggLyAyfSwgJHtkZXNjLnkgKyBkZXNjLmhlaWdodCAvIDJ9KSByb3RhdGUoLTkwKWBcIlxuICAgICAgPlxuICAgICAgICA8Z1xuICAgICAgICAgIGNsYXNzPVwic2ctZGVzYy1xdW90ZS1pY29uXCJcbiAgICAgICAgICA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSgkey1kZXNjLmhlaWdodCAvIDIgKyA1fSwgLTcpIHNjYWxlKDAuNTgpYFwiXG4gICAgICAgID5cbiAgICAgICAgICA8cGF0aFxuICAgICAgICAgICAgZD1cIk0xNCwxN0gxN0wxOSwxM1Y3SDEzVjEzSDE2TDE0LDE3TTE1LDlIMTdWMTIuNzZMMTUuNzYsMTVIMTUuMjRMMTYuNSwxMi41VjExSDE1VjlNNiwxN0g5TDExLDEzVjdINVYxM0g4TDYsMTdNNyw5SDlWMTIuNzZMNy43NiwxNUg3LjI0TDguNSwxMi41VjExSDdWOVpcIlxuICAgICAgICAgICAgY2xhc3M9XCJzZy1kZXNjLXF1b3RlLXBhdGhcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZz5cbiAgICAgICAgPHRleHRcbiAgICAgICAgICA6eD1cIi1kZXNjLmhlaWdodCAvIDIgKyAyMlwiXG4gICAgICAgICAgOnk9XCJyb3RhdGVkRGVzY1RleHRTdGFydFkoZGVzYylcIlxuICAgICAgICAgIHRleHQtYW5jaG9yPVwic3RhcnRcIlxuICAgICAgICAgIGNsYXNzPVwic2ctZGVzYy10ZXh0XCJcbiAgICAgICAgPlxuICAgICAgICAgIDx0c3BhblxuICAgICAgICAgICAgdi1mb3I9XCIobGluZSwgbGkpIGluIGRlc2MubGluZXNcIlxuICAgICAgICAgICAgOmtleT1cImxpXCJcbiAgICAgICAgICAgIDp4PVwiLWRlc2MuaGVpZ2h0IC8gMiArIDIyXCJcbiAgICAgICAgICAgIDpkeT1cImxpID09PSAwID8gMCA6IGRlc2NMaW5lSGVpZ2h0XCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICB7eyBsaW5lIH19XG4gICAgICAgICAgPC90c3Bhbj5cbiAgICAgICAgPC90ZXh0PlxuICAgICAgPC9nPlxuICAgIDwvZz5cblxuICAgIDwhLS0gQ2F0ZWdvcnkgbm9kZXMgLS0+XG4gICAgPGdcbiAgICAgIHYtZm9yPVwibG4gaW4gbm9kZXNcIlxuICAgICAgOmtleT1cImxuLmlkXCJcbiAgICAgIGNsYXNzPVwic2ctY2F0ZWdvcnktbm9kZVwiXG4gICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICdpcy1yb290JzogbG4ubm9kZS5pc1Jvb3QsXG4gICAgICAgICdpcy1sZWFmJzogbG4uaXNMZWFmLFxuICAgICAgICAnaXMtZXJyb3InOiBCb29sZWFuKGxuLm5vZGUuZXJyb3JzPy5sZW5ndGgpLFxuICAgICAgICAnaXMtc2VsZWN0ZWQnOiBzZWxlY3RlZE5vZGVJZCA9PT0gbG4uaWQsXG4gICAgICAgICdpcy1mb2N1c2VkJzogZm9jdXNlZE5vZGVJZCA9PT0gbG4uaWQsXG4gICAgICAgICdpcy1oaWdobGlnaHRlZCc6IGhpZ2hsaWdodGVkTm9kZUlkID09PSBsbi5pZCxcbiAgICAgICAgJ2lzLWVkaXRhYmxlJzogZWRpdGFibGUsXG4gICAgICAgICdpcy1kcmFnLXNvdXJjZSc6IGRyYWdTb3VyY2VJZCA9PT0gbG4uaWQsXG4gICAgICAgICdpcy1kcm9wLXRhcmdldCc6IGRyb3BUYXJnZXRJZCA9PT0gbG4uaWRcbiAgICAgIH1cIlxuICAgICAgQHBvaW50ZXJkb3duPVwiZW1pdCgnbm9kZVBvaW50ZXJEb3duJywgbG4sICRldmVudClcIlxuICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdub2RlQ2xpY2snLCBsbiwgJGV2ZW50KVwiXG4gICAgICBAZGJsY2xpY2suc3RvcD1cImVtaXQoJ25vZGVEYmxDbGljaycsIGxuLCAkZXZlbnQpXCJcbiAgICAgIEBjb250ZXh0bWVudS5wcmV2ZW50LnN0b3A9XCJlbWl0KCdub2RlQ29udGV4dE1lbnUnLCBsbiwgJGV2ZW50KVwiXG4gICAgICBAbW91c2VlbnRlcj1cImVtaXQoJ25vZGVIb3ZlcicsIGxuLCAkZXZlbnQpXCJcbiAgICAgIEBtb3VzZWxlYXZlPVwiZW1pdCgnaG92ZXJFbmQnKVwiXG4gICAgPlxuICAgICAgPHJlY3RcbiAgICAgICAgOng9XCJsbi54XCJcbiAgICAgICAgOnk9XCJsbi55XCJcbiAgICAgICAgOndpZHRoPVwibG4ud2lkdGhcIlxuICAgICAgICA6aGVpZ2h0PVwibG4uaGVpZ2h0XCJcbiAgICAgICAgcng9XCI2XCJcbiAgICAgICAgY2xhc3M9XCJzZy1ub2RlLXJlY3RcIlxuICAgICAgICA6c3R5bGU9XCJub2RlUmVjdFN0eWxlKGxuKVwiXG4gICAgICAvPlxuXG4gICAgICA8IS0tIFMtaW4tYS1zcXVhcmUgaWNvbiAob3V0bGluZSBmb3IgU3BlY2lmaWMsIGZpbGxlZCBmb3IgR2VuZXJpYykgLS0+XG4gICAgICA8Z1xuICAgICAgICBjbGFzcz1cInNnLXMtaWNvblwiXG4gICAgICAgIDp0cmFuc2Zvcm09XCJgdHJhbnNsYXRlKCR7bG4ueCArIDd9LCAke2xuLnkgKyBsbi5oZWlnaHQgLyAyIC0gNn0pYFwiXG4gICAgICA+XG4gICAgICAgIDxyZWN0XG4gICAgICAgICAgeD1cIjBcIlxuICAgICAgICAgIHk9XCIwXCJcbiAgICAgICAgICB3aWR0aD1cIjEyXCJcbiAgICAgICAgICBoZWlnaHQ9XCIxMlwiXG4gICAgICAgICAgcng9XCIyXCJcbiAgICAgICAgICA6Y2xhc3M9XCJsbi5ub2RlLmlzR2VuZXJpYyA/ICdzZy1zLWJveC1nZW5lcmljJyA6ICdzZy1zLWJveC1zcGVjaWZpYydcIlxuICAgICAgICAvPlxuICAgICAgICA8dGV4dFxuICAgICAgICAgIHg9XCI2XCJcbiAgICAgICAgICB5PVwiOS4yXCJcbiAgICAgICAgICB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiXG4gICAgICAgICAgOmNsYXNzPVwibG4ubm9kZS5pc0dlbmVyaWMgPyAnc2ctcy1sZXR0ZXItZ2VuZXJpYycgOiAnc2ctcy1sZXR0ZXItc3BlY2lmaWMnXCJcbiAgICAgICAgPlxuICAgICAgICAgIFNcbiAgICAgICAgPC90ZXh0PlxuICAgICAgPC9nPlxuXG4gICAgICA8IS0tIENhdGVnb3J5IGxhYmVsIChjZW50ZXJlZCBpbiB0aGUgc3BhY2UgYmV0d2VlbiBTLWljb24gYW5kIHJpZ2h0IGVkZ2UvbWVudSkgLS0+XG4gICAgICA8dGV4dFxuICAgICAgICA6eD1cIm5vZGVUZXh0Q2VudGVyWChsbilcIlxuICAgICAgICA6eT1cIm5vZGVUZXh0U3RhcnRZKGxuKVwiXG4gICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgY2xhc3M9XCJzZy1ub2RlLXRleHRcIlxuICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1jb21wYWN0JzogY29tcGFjdCB9XCJcbiAgICAgID5cbiAgICAgICAgPHRzcGFuXG4gICAgICAgICAgdi1mb3I9XCIobGluZSwgbGkpIGluIGxuLmxpbmVzXCJcbiAgICAgICAgICA6a2V5PVwibGlcIlxuICAgICAgICAgIDp4PVwibm9kZVRleHRDZW50ZXJYKGxuKVwiXG4gICAgICAgICAgOmR5PVwibGkgPT09IDAgPyAwIDogbm9kZUxpbmVIZWlnaHRcIlxuICAgICAgICA+XG4gICAgICAgICAge3sgbGluZSB9fVxuICAgICAgICA8L3RzcGFuPlxuICAgICAgPC90ZXh0PlxuXG4gICAgICA8IS0tIFJpZ2h0LXNpZGUgYWN0aW9uIGNocm9tZSAoY29oZXJlbnQgd2l0aCBNb21lbnQgY2FyZHMpOiBCcnVzaCAtPiBDb21tZW50IC0+IDMtZG90cyAtLT5cbiAgICAgIDwhLS0gMS4gQnJ1c2ggaWNvbiAoY29sb3IgcGlja2VyKSBpbiBlZGl0YWJsZSBtb2RlIC0tPlxuICAgICAgPGdcbiAgICAgICAgdi1pZj1cImVkaXRhYmxlXCJcbiAgICAgICAgY2xhc3M9XCJzZy1hY3Rpb24tYnRuIHNnLWJydXNoLWJ0blwiXG4gICAgICAgIDp0cmFuc2Zvcm09XCJgdHJhbnNsYXRlKCR7bG4ueCArIGxuLndpZHRoIC0gNDB9LCAke2xuLnkgKyBsbi5oZWlnaHQgLyAyfSlgXCJcbiAgICAgICAgQHBvaW50ZXJkb3duLnN0b3BcbiAgICAgICAgQGNsaWNrLnN0b3A9XCJlbWl0KCdub2RlQ29sb3JDbGljaycsIGxuLCAkZXZlbnQpXCJcbiAgICAgID5cbiAgICAgICAgPHJlY3QgeD1cIi04XCIgeT1cIi0xMFwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIyMFwiIHJ4PVwiNFwiIGNsYXNzPVwic2ctbWVudS1oaXRcIiAvPlxuICAgICAgICA8ZyB0cmFuc2Zvcm09XCJ0cmFuc2xhdGUoLTYsIC02KSBzY2FsZSgwLjUpXCI+XG4gICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgIGQ9XCJNMjAuNzEsNC42M0wxOS4zNywzLjI5QzE5LDIuOSAxOC4zNSwyLjkgMTcuOTYsMy4yOUw5LDEyLjI1TDExLjc1LDE1TDIwLjcxLDYuMDRDMjEuMSw1LjY1IDIxLjEsNSAyMC43MSw0LjYzTTcsMTRBMywzIDAgMCwwIDQsMTdDNCwxOC4zMSAyLjg0LDE5IDIsMTlDMi45MiwyMC4yMiA0LjUsMjEgNiwyMUE0LDQgMCAwLDAgMTAsMTdBMywzIDAgMCwwIDcsMTRaXCJcbiAgICAgICAgICAgIGNsYXNzPVwic2ctYWN0aW9uLWljb24tcGF0aFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC9nPlxuICAgICAgPC9nPlxuXG4gICAgICA8IS0tIDIuIENvbW1lbnQgaWNvbiAobWRpLWNoYXQgd2hlbiBmaWxsZWQsIG1kaS1jaGF0LW91dGxpbmUgZmFpbnQgd2hlbiBlbXB0eSkgcmlnaHQgdG8gdGhlIGxlZnQgb2YgMy1kb3RzIC0tPlxuICAgICAgPGdcbiAgICAgICAgdi1pZj1cImVkaXRhYmxlIHx8IGxuLm5vZGUubm90ZVwiXG4gICAgICAgIGNsYXNzPVwic2ctYWN0aW9uLWJ0biBzZy1ub3RlLWluZGljYXRvclwiXG4gICAgICAgIDpjbGFzcz1cInsgJ2lzLWVtcHR5LW5vdGUnOiAhbG4ubm9kZS5ub3RlIH1cIlxuICAgICAgICA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSgke2xuLnggKyBsbi53aWR0aCAtIChlZGl0YWJsZSA/IDI0IDogMTQpfSwgJHtsbi55ICsgbG4uaGVpZ2h0IC8gMn0pYFwiXG4gICAgICAgIEBwb2ludGVyZG93bi5zdG9wXG4gICAgICAgIEBjbGljay5zdG9wPVwiZWRpdGFibGUgPyBlbWl0KCdub2RlTm90ZUNsaWNrJywgbG4pIDogdW5kZWZpbmVkXCJcbiAgICAgID5cbiAgICAgICAgPHJlY3QgeD1cIi04XCIgeT1cIi0xMFwiIHdpZHRoPVwiMTZcIiBoZWlnaHQ9XCIyMFwiIHJ4PVwiNFwiIGNsYXNzPVwic2ctbWVudS1oaXRcIiAvPlxuICAgICAgICA8ZyB0cmFuc2Zvcm09XCJ0cmFuc2xhdGUoLTYsIC02KSBzY2FsZSgwLjUpXCI+XG4gICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgIHYtaWY9XCJsbi5ub2RlLm5vdGVcIlxuICAgICAgICAgICAgZD1cIk0xMiwzQzE3LjUsMyAyMiw2LjU4IDIyLDExQzIyLDE1LjQyIDE3LjUsMTkgMTIsMTlDMTAuNzYsMTkgOS41NywxOC44MiA4LjQ3LDE4LjVDNS41NSwyMSAyLDIxIDIsMjFDNC4zMywxOC42NyA0LjcsMTcuMSA0Ljc1LDE2LjVDMy4wNSwxNS4wNyAyLDEzLjEzIDIsMTFDMiw2LjU4IDYuNSwzIDEyLDNaXCJcbiAgICAgICAgICAgIGNsYXNzPVwic2ctY29tbWVudC1pY29uLXBhdGhcIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgIHYtZWxzZVxuICAgICAgICAgICAgZD1cIk0xMiwzQzYuNSwzIDIsNi41OCAyLDExQzIuMDUsMTMuMTUgMy4wNiwxNS4xNyA0Ljc1LDE2LjVDNC43NSwxNy4xIDQuMzMsMTguNjcgMiwyMUM0LjM3LDIwLjg5IDYuNjQsMjAgOC40NywxOC41QzkuNjEsMTguODMgMTAuODEsMTkgMTIsMTlDMTcuNSwxOSAyMiwxNS40MiAyMiwxMUMyMiw2LjU4IDE3LjUsMyAxMiwzTTEyLDE3QzcuNTgsMTcgNCwxNC4zMSA0LDExQzQsNy42OSA3LjU4LDUgMTIsNUMxNi40Miw1IDIwLDcuNjkgMjAsMTFDMjAsMTQuMzEgMTYuNDIsMTcgMTIsMTdaXCJcbiAgICAgICAgICAgIGNsYXNzPVwic2ctY29tbWVudC1pY29uLXBhdGhcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZz5cbiAgICAgIDwvZz5cblxuICAgICAgPCEtLSAzLiAzLXZlcnRpY2FsLWRvdHMgbWVudSBidXR0b24gKEVsZW1lbnRNZW51IHN0eWxlKSBpbiBlZGl0YWJsZSBtb2RlIC0tPlxuICAgICAgPGdcbiAgICAgICAgdi1pZj1cImVkaXRhYmxlXCJcbiAgICAgICAgY2xhc3M9XCJzZy1tZW51LWJ0blwiXG4gICAgICAgIDp0cmFuc2Zvcm09XCJgdHJhbnNsYXRlKCR7bG4ueCArIGxuLndpZHRoIC0gOX0sICR7bG4ueSArIGxuLmhlaWdodCAvIDJ9KWBcIlxuICAgICAgICBAcG9pbnRlcmRvd24uc3RvcFxuICAgICAgICBAY2xpY2suc3RvcD1cImVtaXQoJ25vZGVNZW51Q2xpY2snLCBsbiwgJGV2ZW50KVwiXG4gICAgICA+XG4gICAgICAgIDxyZWN0IHg9XCItN1wiIHk9XCItMTBcIiB3aWR0aD1cIjE0XCIgaGVpZ2h0PVwiMjBcIiByeD1cIjRcIiBjbGFzcz1cInNnLW1lbnUtaGl0XCIgLz5cbiAgICAgICAgPGNpcmNsZSBjeD1cIjBcIiBjeT1cIi00LjJcIiByPVwiMS4zNVwiIGNsYXNzPVwic2ctbWVudS1kb3RcIiAvPlxuICAgICAgICA8Y2lyY2xlIGN4PVwiMFwiIGN5PVwiMFwiIHI9XCIxLjM1XCIgY2xhc3M9XCJzZy1tZW51LWRvdFwiIC8+XG4gICAgICAgIDxjaXJjbGUgY3g9XCIwXCIgY3k9XCI0LjJcIiByPVwiMS4zNVwiIGNsYXNzPVwic2ctbWVudS1kb3RcIiAvPlxuICAgICAgPC9nPlxuXG4gICAgICA8IS0tIERlc2NyaXB0ZW0gY291bnQgYmFkZ2UgKGJvdHRvbS1yaWdodCkgd2hlbiBkZXNjcmlwdGVtcyBleGlzdCAtLT5cbiAgICAgIDxnXG4gICAgICAgIHYtaWY9XCJsbi5ub2RlLmRlc2NyaXB0ZW1zLmxlbmd0aCA+IDBcIlxuICAgICAgICBjbGFzcz1cInNnLWJhZGdlLWdyb3VwXCJcbiAgICAgICAgOnRyYW5zZm9ybT1cImB0cmFuc2xhdGUoJHtsbi54ICsgbG4ud2lkdGggLSAxNH0sICR7bG4ueSArIGxuLmhlaWdodH0pYFwiXG4gICAgICA+XG4gICAgICAgIDxyZWN0IHg9XCItMTFcIiB5PVwiLTdcIiB3aWR0aD1cIjIyXCIgaGVpZ2h0PVwiMTRcIiByeD1cIjdcIiBjbGFzcz1cInNnLWRlc2MtYmFkZ2UtYmdcIiAvPlxuICAgICAgICA8dGV4dCB4PVwiMFwiIHk9XCIzLjVcIiB0ZXh0LWFuY2hvcj1cIm1pZGRsZVwiIGNsYXNzPVwic2ctYmFkZ2UtdGV4dFwiPlxuICAgICAgICAgIOKAnHt7IGxuLm5vZGUuZGVzY3JpcHRlbXMubGVuZ3RoIH194oCdXG4gICAgICAgIDwvdGV4dD5cbiAgICAgIDwvZz5cblxuICAgICAgPCEtLSBJbnN0YW5jZSBjb3VudCBiYWRnZSAodG9wLXJpZ2h0KSBmb3IgZ2VuZXJpYyBncmFwaHMgLS0+XG4gICAgICA8Z1xuICAgICAgICB2LWlmPVwibG4ubm9kZS5pc0dlbmVyaWMgJiYgKGxuLm5vZGUuaW5zdGFuY2VDb3VudCA/PyAwKSA+IDFcIlxuICAgICAgICBjbGFzcz1cInNnLWJhZGdlLWdyb3VwXCJcbiAgICAgICAgOnRyYW5zZm9ybT1cImB0cmFuc2xhdGUoJHtsbi54ICsgbG4ud2lkdGggLSAxMn0sICR7bG4ueSArIDF9KWBcIlxuICAgICAgPlxuICAgICAgICA8cmVjdCB4PVwiLTEyXCIgeT1cIi03XCIgd2lkdGg9XCIyNFwiIGhlaWdodD1cIjE0XCIgcng9XCI3XCIgY2xhc3M9XCJzZy1pbnN0LWJhZGdlLWJnXCIgLz5cbiAgICAgICAgPHRleHQgeD1cIjBcIiB5PVwiMy41XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBjbGFzcz1cInNnLWluc3QtYmFkZ2UtdGV4dFwiPlxuICAgICAgICAgIHt7IGxuLm5vZGUuaW5zdGFuY2VDb3VudCB9fcOXXG4gICAgICAgIDwvdGV4dD5cbiAgICAgIDwvZz5cblxuICAgICAgPCEtLSBDb2xsYXBzZSAvIGV4cGFuZCB0b2dnbGUgYnV0dG9uIG9uIG5vbi1sZWFmIG5vZGVzICh0b3AtbGVmdCBjb3JuZXIpIC0tPlxuICAgICAgPGdcbiAgICAgICAgdi1pZj1cIiFsbi5pc0xlYWZcIlxuICAgICAgICBjbGFzcz1cInNnLWNvbGxhcHNlLWJ0blwiXG4gICAgICAgIDp0cmFuc2Zvcm09XCJjb2xsYXBzZUJ0blRyYW5zZm9ybShsbilcIlxuICAgICAgICBAcG9pbnRlcmRvd24uc3RvcFxuICAgICAgICBAY2xpY2suc3RvcD1cImVtaXQoJ3RvZ2dsZUNvbGxhcHNlJywgbG4uaWQpXCJcbiAgICAgID5cbiAgICAgICAgPHJlY3RcbiAgICAgICAgICA6eD1cImxuLmlzQ29sbGFwc2VkID8gLTE0IDogLThcIlxuICAgICAgICAgIHk9XCItOFwiXG4gICAgICAgICAgOndpZHRoPVwibG4uaXNDb2xsYXBzZWQgPyAyOCA6IDE2XCJcbiAgICAgICAgICBoZWlnaHQ9XCIxNlwiXG4gICAgICAgICAgcng9XCI4XCJcbiAgICAgICAgICBjbGFzcz1cInNnLWNvbGxhcHNlLWJnXCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1jb2xsYXBzZWQnOiBsbi5pc0NvbGxhcHNlZCB9XCJcbiAgICAgICAgLz5cbiAgICAgICAgPHRleHQgeD1cIjBcIiB5PVwiMy41XCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBjbGFzcz1cInNnLWNvbGxhcHNlLXRleHRcIj5cbiAgICAgICAgICB7eyBsbi5pc0NvbGxhcHNlZCA/IGArJHtsbi5oaWRkZW5EZXNjZW5kYW50Q291bnR9YCA6ICfiiJInIH19XG4gICAgICAgIDwvdGV4dD5cbiAgICAgIDwvZz5cbiAgICA8L2c+XG4gIDwvZz5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB0eXBlIHtcbiAgTGF5b3V0Q2F0ZWdvcnlOb2RlLFxuICBMYXlvdXREZXNjcmlwdGVtQm94LFxuICBTeW5jaHJvbmljT3JpZW50YXRpb25cbn0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdTeW5jaHJvbmljU3ZnTm9kZXMnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgbm9kZXM6IExheW91dENhdGVnb3J5Tm9kZVtdXG4gIGRlc2NyaXB0ZW1zOiBMYXlvdXREZXNjcmlwdGVtQm94W11cbiAgb3JpZW50YXRpb246IFN5bmNocm9uaWNPcmllbnRhdGlvblxuICBjb21wYWN0OiBib29sZWFuXG4gIGVkaXRhYmxlPzogYm9vbGVhblxuICBzZWxlY3RlZE5vZGVJZD86IHN0cmluZyB8IG51bGxcbiAgZm9jdXNlZE5vZGVJZD86IHN0cmluZyB8IG51bGxcbiAgaGlnaGxpZ2h0ZWROb2RlSWQ/OiBzdHJpbmcgfCBudWxsXG4gIGhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkPzogc3RyaW5nIHwgbnVsbFxuICBkcmFnU291cmNlSWQ/OiBzdHJpbmcgfCBudWxsXG4gIGRyb3BUYXJnZXRJZD86IHN0cmluZyB8IG51bGxcbn0+KClcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcbiAgKGU6ICdub2RlUG9pbnRlckRvd24nLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBQb2ludGVyRXZlbnQpOiB2b2lkXG4gIChlOiAnbm9kZUNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBldmVudDogTW91c2VFdmVudCk6IHZvaWRcbiAgKGU6ICdub2RlRGJsQ2xpY2snLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ25vZGVNZW51Q2xpY2snLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ25vZGVDb2xvckNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBldmVudDogTW91c2VFdmVudCk6IHZvaWRcbiAgKGU6ICdub2RlTm90ZUNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogdm9pZFxuICAoZTogJ25vZGVDb250ZXh0TWVudScsIG5vZGU6IExheW91dENhdGVnb3J5Tm9kZSwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkXG4gIChlOiAndG9nZ2xlQ29sbGFwc2UnLCBub2RlSWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdub2RlSG92ZXInLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ2Rlc2NyaXB0ZW1DbGljaycsIGRlc2M6IExheW91dERlc2NyaXB0ZW1Cb3gsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ2Rlc2NyaXB0ZW1Ib3ZlcicsIGRlc2M6IExheW91dERlc2NyaXB0ZW1Cb3gsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ2hvdmVyRW5kJyk6IHZvaWRcbn0+KClcblxuY29uc3Qgbm9kZUxpbmVIZWlnaHQgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMuY29tcGFjdCA/IDE1IDogMTcpKVxuY29uc3QgZGVzY0xpbmVIZWlnaHQgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMuY29tcGFjdCA/IDEzLjUgOiAxNSkpXG5cbmZ1bmN0aW9uIG5vZGVUZXh0Q2VudGVyWChsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogbnVtYmVyIHtcbiAgY29uc3QgbGVmdFJlc2VydmUgPSAyMlxuICBjb25zdCByaWdodFJlc2VydmUgPSBwcm9wcy5lZGl0YWJsZSA/IDQ4IDogKGxuLm5vZGUubm90ZSA/IDIyIDogOClcbiAgcmV0dXJuIGxuLnggKyBsZWZ0UmVzZXJ2ZSArIChsbi53aWR0aCAtIGxlZnRSZXNlcnZlIC0gcmlnaHRSZXNlcnZlKSAvIDJcbn1cblxuZnVuY3Rpb24gbm9kZVRleHRTdGFydFkobG46IExheW91dENhdGVnb3J5Tm9kZSk6IG51bWJlciB7XG4gIGNvbnN0IHRvdGFsVGV4dEggPSAobG4ubGluZXMubGVuZ3RoIC0gMSkgKiBub2RlTGluZUhlaWdodC52YWx1ZVxuICByZXR1cm4gbG4ueSArIGxuLmhlaWdodCAvIDIgLSB0b3RhbFRleHRIIC8gMiArIDRcbn1cblxuZnVuY3Rpb24gZGVzY1RleHRTdGFydFkoZGVzYzogTGF5b3V0RGVzY3JpcHRlbUJveCk6IG51bWJlciB7XG4gIGNvbnN0IHRvdGFsVGV4dEggPSAoZGVzYy5saW5lcy5sZW5ndGggLSAxKSAqIGRlc2NMaW5lSGVpZ2h0LnZhbHVlXG4gIHJldHVybiBkZXNjLnkgKyBkZXNjLmhlaWdodCAvIDIgLSB0b3RhbFRleHRIIC8gMiArIDMuNVxufVxuXG5mdW5jdGlvbiByb3RhdGVkRGVzY1RleHRTdGFydFkoZGVzYzogTGF5b3V0RGVzY3JpcHRlbUJveCk6IG51bWJlciB7XG4gIGNvbnN0IHRvdGFsVGV4dEggPSAoZGVzYy5saW5lcy5sZW5ndGggLSAxKSAqIGRlc2NMaW5lSGVpZ2h0LnZhbHVlXG4gIHJldHVybiAtdG90YWxUZXh0SCAvIDIgKyAzLjVcbn1cblxuZnVuY3Rpb24gbm9kZVJlY3RTdHlsZShsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiB8IHVuZGVmaW5lZCB7XG4gIGlmIChwcm9wcy5kcmFnU291cmNlSWQgPT09IGxuLmlkKSB7XG4gICAgcmV0dXJuIHVuZGVmaW5lZFxuICB9XG4gIGlmIChsbi5ub2RlLmNvbG9yKSB7XG4gICAgcmV0dXJuIHsgZmlsbDogbG4ubm9kZS5jb2xvciB9XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZFxufVxuXG5mdW5jdGlvbiBjb2xsYXBzZUJ0blRyYW5zZm9ybShsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogc3RyaW5nIHtcbiAgcmV0dXJuIGB0cmFuc2xhdGUoJHtsbi54ICsgMTR9LCAke2xuLnl9KWBcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnNnLWNhdGVnb3J5LW5vZGUge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5zZy1jYXRlZ29yeS1ub2RlLmlzLWVkaXRhYmxlIHtcbiAgY3Vyc29yOiBncmFiO1xufVxuXG4uc2ctbm9kZS1yZWN0IHtcbiAgZmlsbDogI2ZmZmZmZjtcbiAgc3Ryb2tlOiAjNDc1NTY5O1xuICBzdHJva2Utd2lkdGg6IDEuNDtcbiAgdHJhbnNpdGlvbjogc3Ryb2tlIDAuMTJzIGVhc2UsIHN0cm9rZS13aWR0aCAwLjEycyBlYXNlLCBmaWxsIDAuMTJzIGVhc2U7XG59XG5cbi5zZy1jYXRlZ29yeS1ub2RlLmlzLXNlbGVjdGVkIC5zZy1ub2RlLXJlY3QsXG4uc2ctY2F0ZWdvcnktbm9kZS5pcy1oaWdobGlnaHRlZCAuc2ctbm9kZS1yZWN0IHtcbiAgc3Ryb2tlOiAjMWQ0ZWQ4O1xuICBzdHJva2Utd2lkdGg6IDIuMjtcbn1cblxuLnNnLWNhdGVnb3J5LW5vZGU6aG92ZXIgLnNnLW5vZGUtcmVjdCB7XG4gIHN0cm9rZTogIzI1NjNlYjtcbn1cblxuLyogRXJyb3Igbm9kZXMgTVVTVCBhbHdheXMgc3RheSByZWQsIGV2ZW4gd2hlbiBob3ZlcmVkIG9yIHNlbGVjdGVkICovXG4uc2ctY2F0ZWdvcnktbm9kZS5pcy1lcnJvciAuc2ctbm9kZS1yZWN0LFxuLnNnLWNhdGVnb3J5LW5vZGUuaXMtZXJyb3I6aG92ZXIgLnNnLW5vZGUtcmVjdCxcbi5zZy1jYXRlZ29yeS1ub2RlLmlzLWVycm9yLmlzLXNlbGVjdGVkIC5zZy1ub2RlLXJlY3QsXG4uc2ctY2F0ZWdvcnktbm9kZS5pcy1lcnJvci5pcy1oaWdobGlnaHRlZCAuc2ctbm9kZS1yZWN0IHtcbiAgc3Ryb2tlOiAjZGMyNjI2O1xuICBzdHJva2Utd2lkdGg6IDIuMjtcbn1cblxuLyogU291cmNlIG5vZGUgdHVybnMgY2xlYXJseSBncmV5IHdoaWxlIGJlaW5nIGRyYWdnZWQgKi9cbi5zZy1jYXRlZ29yeS1ub2RlLmlzLWRyYWctc291cmNlIC5zZy1ub2RlLXJlY3Qge1xuICBmaWxsOiAjZTJlOGYwICFpbXBvcnRhbnQ7XG4gIHN0cm9rZTogIzk0YTNiOCAhaW1wb3J0YW50O1xuICBzdHJva2UtZGFzaGFycmF5OiA0IDM7XG59XG5cbi5zZy1jYXRlZ29yeS1ub2RlLmlzLWRyYWctc291cmNlIC5zZy1ub2RlLXRleHQge1xuICBmaWxsOiAjNjQ3NDhiO1xufVxuXG4uc2ctY2F0ZWdvcnktbm9kZS5pcy1kcm9wLXRhcmdldCAuc2ctbm9kZS1yZWN0IHtcbiAgc3Ryb2tlOiAjMjU2M2ViO1xuICBzdHJva2Utd2lkdGg6IDIuNjtcbiAgc3Ryb2tlLWRhc2hhcnJheTogNSAzO1xuICBmaWxsOiAjZGJlYWZlO1xufVxuXG4vKiBTLWluLXNxdWFyZSBpY29uICovXG4uc2ctcy1pY29uIHtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5zZy1zLWJveC1zcGVjaWZpYyB7XG4gIGZpbGw6ICNmZmZmZmY7XG4gIHN0cm9rZTogIzMzNDE1NTtcbiAgc3Ryb2tlLXdpZHRoOiAxLjI7XG59XG5cbi5zZy1zLWJveC1nZW5lcmljIHtcbiAgZmlsbDogIzMzNDE1NTtcbiAgc3Ryb2tlOiAjMzM0MTU1O1xuICBzdHJva2Utd2lkdGg6IDE7XG59XG5cbi5zZy1zLWxldHRlci1zcGVjaWZpYyB7XG4gIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiA4LjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogIzMzNDE1NTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG59XG5cbi5zZy1zLWxldHRlci1nZW5lcmljIHtcbiAgZm9udC1mYW1pbHk6IC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmO1xuICBmb250LXNpemU6IDguNXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBmaWxsOiAjZmZmZmZmO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbn1cblxuLnNnLW5vZGUtdGV4dCB7XG4gIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LXdlaWdodDogNTAwO1xuICBmaWxsOiAjMGYxNzJhO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5zZy1ub2RlLXRleHQuaXMtY29tcGFjdCB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbn1cblxuLnNnLWNhdGVnb3J5LW5vZGUuaXMtcm9vdCAuc2ctbm9kZS10ZXh0IHtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbn1cblxuLyogQWN0aW9uIGljb25zIChicnVzaCArIGNvbW1lbnQpICovXG4uc2ctYWN0aW9uLWJ0biB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjEycyBlYXNlO1xufVxuXG4uc2ctYnJ1c2gtYnRuIHtcbiAgb3BhY2l0eTogMDtcbn1cblxuLnNnLWNhdGVnb3J5LW5vZGU6aG92ZXIgLnNnLWJydXNoLWJ0bixcbi5zZy1jYXRlZ29yeS1ub2RlLmlzLXNlbGVjdGVkIC5zZy1icnVzaC1idG4sXG4uc2ctYnJ1c2gtYnRuOmhvdmVyIHtcbiAgb3BhY2l0eTogMC45O1xufVxuXG4uc2ctbm90ZS1pbmRpY2F0b3IuaXMtZW1wdHktbm90ZSB7XG4gIG9wYWNpdHk6IDAuMjg7XG59XG5cbi5zZy1jYXRlZ29yeS1ub2RlOmhvdmVyIC5zZy1ub3RlLWluZGljYXRvci5pcy1lbXB0eS1ub3RlLFxuLnNnLW5vdGUtaW5kaWNhdG9yOmhvdmVyIHtcbiAgb3BhY2l0eTogMTtcbn1cblxuLnNnLWFjdGlvbi1pY29uLXBhdGgsXG4uc2ctY29tbWVudC1pY29uLXBhdGgge1xuICBmaWxsOiAjNDc1NTY5O1xufVxuXG4uc2ctYWN0aW9uLWJ0bjpob3ZlciAuc2ctYWN0aW9uLWljb24tcGF0aCxcbi5zZy1ub3RlLWluZGljYXRvcjpob3ZlciAuc2ctY29tbWVudC1pY29uLXBhdGgge1xuICBmaWxsOiAjMWQ0ZWQ4O1xufVxuXG4uc2ctYWN0aW9uLWJ0bjpob3ZlciAuc2ctbWVudS1oaXQge1xuICBmaWxsOiByZ2JhKDM3LCA5OSwgMjM1LCAwLjEyKTtcbn1cblxuLyogMy1kb3RzIG1lbnUgYnV0dG9uICovXG4uc2ctbWVudS1idG4ge1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIG9wYWNpdHk6IDAuNDU7XG4gIHRyYW5zaXRpb246IG9wYWNpdHkgMC4xMnMgZWFzZTtcbn1cblxuLnNnLWNhdGVnb3J5LW5vZGU6aG92ZXIgLnNnLW1lbnUtYnRuLFxuLnNnLWNhdGVnb3J5LW5vZGUuaXMtc2VsZWN0ZWQgLnNnLW1lbnUtYnRuLFxuLnNnLW1lbnUtYnRuOmhvdmVyIHtcbiAgb3BhY2l0eTogMTtcbn1cblxuLnNnLW1lbnUtaGl0IHtcbiAgZmlsbDogdHJhbnNwYXJlbnQ7XG59XG5cbi5zZy1tZW51LWJ0bjpob3ZlciAuc2ctbWVudS1oaXQge1xuICBmaWxsOiByZ2JhKDM3LCA5OSwgMjM1LCAwLjEyKTtcbn1cblxuLnNnLW1lbnUtZG90IHtcbiAgZmlsbDogIzMzNDE1NTtcbn1cblxuLnNnLW1lbnUtYnRuOmhvdmVyIC5zZy1tZW51LWRvdCB7XG4gIGZpbGw6ICMxZDRlZDg7XG59XG5cbi8qIFN0cm9uZyB5ZWxsb3cgaGlnaGxpZ2h0IHdoZW4gZm9jdXNlZCBmcm9tIHRoZSBpbnRlcnZpZXcgdHJhbnNjcmlwdCAqL1xuLnNnLWNhdGVnb3J5LW5vZGUuaXMtZm9jdXNlZCAuc2ctbm9kZS1yZWN0IHtcbiAgZmlsbDogI2ZlZjA4YSAhaW1wb3J0YW50O1xuICBzdHJva2U6ICNlYWIzMDggIWltcG9ydGFudDtcbiAgc3Ryb2tlLXdpZHRoOiAzICFpbXBvcnRhbnQ7XG4gIGZpbHRlcjogZHJvcC1zaGFkb3coMCAwIDZweCByZ2JhKDI1MCwgMjA0LCAyMSwgMC43KSk7XG59XG5cbi8qIERlc2NyaXB0ZW0gYm94ZXMgKi9cbi5zZy1kZXNjcmlwdGVtLWJveCB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnNnLWRlc2MtcmVjdCB7XG4gIGZpbGw6ICNmOGZhZmM7XG4gIHN0cm9rZTogIzk0YTNiODtcbiAgc3Ryb2tlLXdpZHRoOiAxO1xuICBzdHJva2UtZGFzaGFycmF5OiAzIDI7XG59XG5cbi5zZy1kZXNjcmlwdGVtLWJveC5pcy1kZXNjLWhpZ2hsaWdodGVkIC5zZy1kZXNjLXJlY3Qge1xuICBmaWxsOiAjZmVmMDhhO1xuICBzdHJva2U6ICNlYWIzMDg7XG4gIHN0cm9rZS13aWR0aDogMjtcbiAgc3Ryb2tlLWRhc2hhcnJheTogbm9uZTtcbn1cblxuLnNnLWRlc2NyaXB0ZW0tYm94OmhvdmVyIC5zZy1kZXNjLXJlY3Qge1xuICBmaWxsOiAjZjFmNWY5O1xuICBzdHJva2U6ICM0NzU1Njk7XG59XG5cbi5zZy1kZXNjLXRleHQge1xuICBmb250LWZhbWlseTogLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWY7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC1zdHlsZTogaXRhbGljO1xuICBmaWxsOiAjMWUyOTNiO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG59XG5cbi5zZy1kZXNjLXF1b3RlLWljb24ge1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLnNnLWRlc2MtcXVvdGUtcGF0aCB7XG4gIGZpbGw6ICM2NDc0OGI7XG59XG5cbi8qIEJhZGdlcyAqL1xuLnNnLWRlc2MtYmFkZ2UtYmcge1xuICBmaWxsOiAjZTJlOGYwO1xuICBzdHJva2U6ICM5NGEzYjg7XG4gIHN0cm9rZS13aWR0aDogMC44O1xufVxuXG4uc2ctYmFkZ2UtdGV4dCB7XG4gIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiA5cHg7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGZpbGw6ICMzMzQxNTU7XG4gIHVzZXItc2VsZWN0OiBub25lO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbn1cblxuLnNnLWluc3QtYmFkZ2UtYmcge1xuICBmaWxsOiAjZGJlYWZlO1xuICBzdHJva2U6ICM2MGE1ZmE7XG4gIHN0cm9rZS13aWR0aDogMC44O1xufVxuXG4uc2ctaW5zdC1iYWRnZS10ZXh0IHtcbiAgZm9udC1mYW1pbHk6IC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmO1xuICBmb250LXNpemU6IDlweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogIzFlNDBhZjtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xufVxuXG4vKiBDb2xsYXBzZSBidXR0b24gKi9cbi5zZy1jb2xsYXBzZS1idG4ge1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIG9wYWNpdHk6IDAuNzU7XG4gIHRyYW5zaXRpb246IG9wYWNpdHkgMC4xMnMgZWFzZTtcbn1cblxuLnNnLWNhdGVnb3J5LW5vZGU6aG92ZXIgLnNnLWNvbGxhcHNlLWJ0bixcbi5zZy1jb2xsYXBzZS1idG46aG92ZXIge1xuICBvcGFjaXR5OiAxO1xufVxuXG4uc2ctY29sbGFwc2UtYmcge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICM2NDc0OGI7XG4gIHN0cm9rZS13aWR0aDogMS4yO1xufVxuXG4uc2ctY29sbGFwc2UtYmcuaXMtY29sbGFwc2VkIHtcbiAgZmlsbDogI2ZlZjNjNztcbiAgc3Ryb2tlOiAjZDk3NzA2O1xufVxuXG4uc2ctY29sbGFwc2UtdGV4dCB7XG4gIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiA5LjVweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogIzMzNDE1NTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPCEtLVxuICAgIEdlbmVyaWMsIHJldXNhYmxlIFNWRyBTeW5jaHJvbmljIEdyYXBoIGNvbXBvbmVudC5cbiAgICBQcm92aWRlczpcbiAgICAtIEV4YWN0IDE6MSBwaXhlbCBsYXlvdXQgJiBnZW9tZXRyaWNhbGx5IGV4YWN0IFNWRyByZWxhdGlvbnMgKFVNTCBvciBIaXN0b3JpYylcbiAgICAtIFNtb290aCBuYXRpdmUgdmlld0JveCBwYW4gLyBtb3VzZS13aGVlbCB6b29tIC8gRml0LXRvLXZpZXcgLyAxMDAlIHJlc2V0XG4gICAgLSBTdWJ0cmVlIGNvbGxhcHNlL2V4cGFuZFxuICAgIC0gUmljaCBob3ZlciB0b29sdGlwIGZvciB2ZXJiYXRpbXMsIGNyaXRlcmlhLCBhbmQgc3RydWN0dXJhbCBlcnJvcnNcbiAgICAtIFN0YW5kYWxvbmUgU1ZHIGV4cG9ydCB3aXRoIGVtYmVkZGVkIHN0eWxlc1xuICAtLT5cbiAgPGRpdlxuICAgIHJlZj1cInZpZXdwb3J0UmVmXCJcbiAgICBjbGFzcz1cInN5bmNocm9uaWMtc3ZnLXZpZXdwb3J0XCJcbiAgICA6Y2xhc3M9XCJ7XG4gICAgICAnaXMtcGFubmluZyc6IGlzUGFubmluZyxcbiAgICAgICdpcy1leHRlcm5hbC1kcm9wLWNhbnZhcyc6IGV4dGVybmFsRHJvcFN0YXRlLm9uQ2FudmFzXG4gICAgfVwiXG4gICAgQHdoZWVsLnByZXZlbnQ9XCJvbldoZWVsXCJcbiAgICBAcG9pbnRlcmRvd249XCJvblBvaW50ZXJEb3duXCJcbiAgICBAcG9pbnRlcm1vdmU9XCJvblBvaW50ZXJNb3ZlXCJcbiAgICBAcG9pbnRlcnVwPVwib25Qb2ludGVyVXBcIlxuICAgIEBwb2ludGVybGVhdmU9XCJvblBvaW50ZXJVcFwiXG4gICAgQGNsaWNrPVwiZW1pdCgnY2FudmFzQ2xpY2snKVwiXG4gICAgQGRyYWdlbnRlci5wcmV2ZW50PVwib25FeHRlcm5hbERyYWdPdmVyXCJcbiAgICBAZHJhZ292ZXIucHJldmVudD1cIm9uRXh0ZXJuYWxEcmFnT3ZlclwiXG4gICAgQGRyYWdsZWF2ZT1cIm9uRXh0ZXJuYWxEcmFnTGVhdmVcIlxuICAgIEBkcm9wLnByZXZlbnQ9XCJvbkV4dGVybmFsRHJvcFwiXG4gID5cbiAgICA8IS0tIEVtcHR5IHN0YXRlIChhbHNvIGFjdHMgYXMgYSBkcm9wIHRhcmdldCB3aGVuIGVkaXRhYmxlKSAtLT5cbiAgICA8ZGl2IHYtaWY9XCJsYXlvdXQubm9kZXMubGVuZ3RoID09PSAwXCIgY2xhc3M9XCJzZy1lbXB0eS1zdGF0ZVwiPlxuICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWdyYXBoLW91dGxpbmVcIiBzaXplPVwiMzZweFwiIGNvbG9yPVwiZ3JleS01XCIgLz5cbiAgICAgIDxkaXYgY2xhc3M9XCJxLW10LXhzIHRleHQtZ3JleS02XCI+e3sgZW1wdHlMYWJlbCB9fTwvZGl2PlxuICAgICAgPGRpdiB2LWlmPVwiZWRpdGFibGVcIiBjbGFzcz1cInEtbXQteHMgdGV4dC1jYXB0aW9uIHRleHQtZ3JleS01XCI+XG4gICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcuZW1wdHlEcm9wSGludCcpIH19XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gTWFpbiBTVkcgY2FudmFzIC0tPlxuICAgIDxzdmdcbiAgICAgIHYtZWxzZVxuICAgICAgcmVmPVwic3ZnUmVmXCJcbiAgICAgIGNsYXNzPVwic2ctY2FudmFzXCJcbiAgICAgIDp2aWV3Qm94PVwidmlld0JveFN0cmluZ1wiXG4gICAgICBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwieE1pZFlNaWQgbWVldFwiXG4gICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgIHJvbGU9XCJpbWdcIlxuICAgICAgOmFyaWEtbGFiZWw9XCJkYXRhLnRpdGxlIHx8ICdTeW5jaHJvbmljIGdyYXBoJ1wiXG4gICAgPlxuICAgICAgPFN5bmNocm9uaWNTdmdFZGdlc1xuICAgICAgICA6cmVsYXRpb25zPVwicmVsYXRpb25zXCJcbiAgICAgICAgQHJlbGF0aW9uLWNsaWNrPVwib25SZWxhdGlvbkNsaWNrXCJcbiAgICAgICAgQHJlbGF0aW9uLWhvdmVyPVwib25SZWxhdGlvbkhvdmVyXCJcbiAgICAgICAgQGhvdmVyLWVuZD1cIm9uSG92ZXJFbmRcIlxuICAgICAgLz5cbiAgICAgIDxTeW5jaHJvbmljU3ZnTm9kZXNcbiAgICAgICAgOm5vZGVzPVwibGF5b3V0Lm5vZGVzXCJcbiAgICAgICAgOmRlc2NyaXB0ZW1zPVwibGF5b3V0LmRlc2NyaXB0ZW1zXCJcbiAgICAgICAgOm9yaWVudGF0aW9uPVwib3JpZW50YXRpb24gPz8gJ2hvcml6b250YWwnXCJcbiAgICAgICAgOmNvbXBhY3Q9XCJjb21wYWN0ID8/IGZhbHNlXCJcbiAgICAgICAgOmVkaXRhYmxlPVwiZWRpdGFibGUgPz8gZmFsc2VcIlxuICAgICAgICA6c2VsZWN0ZWQtbm9kZS1pZD1cInNlbGVjdGVkTm9kZUlkID8/IG51bGxcIlxuICAgICAgICA6Zm9jdXNlZC1ub2RlLWlkPVwiZm9jdXNlZE5vZGVJZCA/PyBudWxsXCJcbiAgICAgICAgOmhpZ2hsaWdodGVkLW5vZGUtaWQ9XCJob3ZlcmVkTm9kZUlkID8/IG51bGxcIlxuICAgICAgICA6aGlnaGxpZ2h0ZWQtZGVzY3JpcHRlbS1pZD1cImhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkID8/IG51bGxcIlxuICAgICAgICA6ZHJhZy1zb3VyY2UtaWQ9XCJkcmFnU3RhdGUuYWN0aXZlID8gZHJhZ1N0YXRlLnNvdXJjZUlkIDogbnVsbFwiXG4gICAgICAgIDpkcm9wLXRhcmdldC1pZD1cImFjdGl2ZURyb3BUYXJnZXRJZFwiXG4gICAgICAgIEBub2RlLXBvaW50ZXItZG93bj1cIm9uTm9kZVBvaW50ZXJEb3duXCJcbiAgICAgICAgQG5vZGUtY2xpY2s9XCJvbk5vZGVDbGlja1wiXG4gICAgICAgIEBub2RlLWRibC1jbGljaz1cIm9uTm9kZURibENsaWNrXCJcbiAgICAgICAgQG5vZGUtbWVudS1jbGljaz1cIm9uTm9kZU1lbnVDbGlja1wiXG4gICAgICAgIEBub2RlLWNvbG9yLWNsaWNrPVwib25Ob2RlQ29sb3JDbGlja1wiXG4gICAgICAgIEBub2RlLW5vdGUtY2xpY2s9XCJvbk5vZGVOb3RlQ2xpY2tcIlxuICAgICAgICBAbm9kZS1jb250ZXh0LW1lbnU9XCJvbk5vZGVDb250ZXh0TWVudVwiXG4gICAgICAgIEB0b2dnbGUtY29sbGFwc2U9XCJ0b2dnbGVDb2xsYXBzZVwiXG4gICAgICAgIEBub2RlLWhvdmVyPVwib25Ob2RlSG92ZXJcIlxuICAgICAgICBAZGVzY3JpcHRlbS1jbGljaz1cIm9uRGVzY3JpcHRlbUNsaWNrXCJcbiAgICAgICAgQGRlc2NyaXB0ZW0taG92ZXI9XCJvbkRlc2NyaXB0ZW1Ib3ZlclwiXG4gICAgICAgIEBob3Zlci1lbmQ9XCJvbkhvdmVyRW5kXCJcbiAgICAgIC8+XG4gICAgICA8IS0tIEZsb2F0aW5nIGdob3N0IGNvcHkgb2YgdGhlIGRyYWdnZWQgY2F0ZWdvcnkgZm9sbG93aW5nIHRoZSBwb2ludGVyIC0tPlxuICAgICAgPGdcbiAgICAgICAgdi1pZj1cImRyYWdTdGF0ZS5hY3RpdmUgJiYgZHJhZ0dob3N0Tm9kZVwiXG4gICAgICAgIGNsYXNzPVwic2ctZHJhZy1naG9zdFwiXG4gICAgICAgIDp0cmFuc2Zvcm09XCJgdHJhbnNsYXRlKCR7ZHJhZ1N0YXRlLmdob3N0WH0sICR7ZHJhZ1N0YXRlLmdob3N0WX0pYFwiXG4gICAgICA+XG4gICAgICAgIDxyZWN0XG4gICAgICAgICAgeD1cIjBcIlxuICAgICAgICAgIHk9XCIwXCJcbiAgICAgICAgICA6d2lkdGg9XCJkcmFnR2hvc3ROb2RlLndpZHRoXCJcbiAgICAgICAgICA6aGVpZ2h0PVwiZHJhZ0dob3N0Tm9kZS5oZWlnaHRcIlxuICAgICAgICAgIHJ4PVwiNlwiXG4gICAgICAgICAgY2xhc3M9XCJzZy1naG9zdC1yZWN0XCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1uZXctcm9vdCc6IGRyYWdTdGF0ZS5kcm9wQXNOZXdSb290IH1cIlxuICAgICAgICAvPlxuICAgICAgICA8ZyA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSg3LCAke2RyYWdHaG9zdE5vZGUuaGVpZ2h0IC8gMiAtIDZ9KWBcIj5cbiAgICAgICAgICA8cmVjdCB4PVwiMFwiIHk9XCIwXCIgd2lkdGg9XCIxMlwiIGhlaWdodD1cIjEyXCIgcng9XCIyXCIgY2xhc3M9XCJzZy1naG9zdC1zLWJveFwiIC8+XG4gICAgICAgICAgPHRleHQgeD1cIjZcIiB5PVwiOS4yXCIgdGV4dC1hbmNob3I9XCJtaWRkbGVcIiBjbGFzcz1cInNnLWdob3N0LXMtbGV0dGVyXCI+UzwvdGV4dD5cbiAgICAgICAgPC9nPlxuICAgICAgICA8dGV4dFxuICAgICAgICAgIDp4PVwiMjIgKyAoZHJhZ0dob3N0Tm9kZS53aWR0aCAtIDMwKSAvIDJcIlxuICAgICAgICAgIDp5PVwiZHJhZ0dob3N0Tm9kZS5oZWlnaHQgLyAyIC0gKChkcmFnR2hvc3ROb2RlLmxpbmVzLmxlbmd0aCAtIDEpICogKGNvbXBhY3QgPyAxNSA6IDE3KSkgLyAyICsgNFwiXG4gICAgICAgICAgdGV4dC1hbmNob3I9XCJtaWRkbGVcIlxuICAgICAgICAgIGNsYXNzPVwic2ctZ2hvc3QtdGV4dFwiXG4gICAgICAgID5cbiAgICAgICAgICA8dHNwYW5cbiAgICAgICAgICAgIHYtZm9yPVwiKGxpbmUsIGxpKSBpbiBkcmFnR2hvc3ROb2RlLmxpbmVzXCJcbiAgICAgICAgICAgIDprZXk9XCJsaVwiXG4gICAgICAgICAgICA6eD1cIjIyICsgKGRyYWdHaG9zdE5vZGUud2lkdGggLSAzMCkgLyAyXCJcbiAgICAgICAgICAgIDpkeT1cImxpID09PSAwID8gMCA6IChjb21wYWN0ID8gMTUgOiAxNylcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7IGxpbmUgfX1cbiAgICAgICAgICA8L3RzcGFuPlxuICAgICAgICA8L3RleHQ+XG4gICAgICAgIDwhLS0gVmlzdWFsIGN1ZSB3aGVuIGhvdmVyaW5nIG91dHNpZGUgZ3JhcGggYm91bmRzIHRvIGNyZWF0ZSBhIG5ldyByb290IHRyZWUgLS0+XG4gICAgICAgIDxnXG4gICAgICAgICAgdi1pZj1cImRyYWdTdGF0ZS5kcm9wQXNOZXdSb290XCJcbiAgICAgICAgICA6dHJhbnNmb3JtPVwiYHRyYW5zbGF0ZSgke2RyYWdHaG9zdE5vZGUud2lkdGggLyAyfSwgJHtkcmFnR2hvc3ROb2RlLmhlaWdodCArIDEyfSlgXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxyZWN0IHg9XCItNDZcIiB5PVwiLTlcIiB3aWR0aD1cIjkyXCIgaGVpZ2h0PVwiMThcIiByeD1cIjlcIiBjbGFzcz1cInNnLW5ldy1yb290LXBpbGxcIiAvPlxuICAgICAgICAgIDx0ZXh0IHg9XCIwXCIgeT1cIjMuNVwiIHRleHQtYW5jaG9yPVwibWlkZGxlXCIgY2xhc3M9XCJzZy1uZXctcm9vdC10ZXh0XCI+XG4gICAgICAgICAgICB7eyB0KCdzeW5jaHJvbmljU3ZnLmRyb3BOZXdSb290QmFkZ2UnKSB9fVxuICAgICAgICAgIDwvdGV4dD5cbiAgICAgICAgPC9nPlxuICAgICAgPC9nPlxuICAgIDwvc3ZnPlxuXG4gICAgPCEtLSBWZXJ0aWNhbCBmbG9hdGluZyB6b29tIC8gZml0IC8gY29sbGFwc2UgY29udHJvbHMgKHRvcC1sZWZ0KSAtLT5cbiAgICA8ZGl2IHYtaWY9XCJzaG93Q29udHJvbHMgJiYgbGF5b3V0Lm5vZGVzLmxlbmd0aCA+IDBcIiBjbGFzcz1cInNnLWZsb2F0aW5nLWNvbnRyb2xzXCI+XG4gICAgICA8cS1idG5cbiAgICAgICAgZmxhdFxuICAgICAgICBkZW5zZVxuICAgICAgICByb3VuZFxuICAgICAgICBzaXplPVwic21cIlxuICAgICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgICA6dGl0bGU9XCJ0KCdzeW5jaHJvbmljU3ZnLnpvb21JbicpXCJcbiAgICAgICAgQGNsaWNrLnN0b3A9XCJ6b29tQnkoMS4yNSlcIlxuICAgICAgLz5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHJvdW5kXG4gICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgIGljb249XCJtZGktbWludXNcIlxuICAgICAgICA6dGl0bGU9XCJ0KCdzeW5jaHJvbmljU3ZnLnpvb21PdXQnKVwiXG4gICAgICAgIEBjbGljay5zdG9wPVwiem9vbUJ5KDEgLyAxLjI1KVwiXG4gICAgICAvPlxuICAgICAgPHEtc2VwYXJhdG9yIGNsYXNzPVwicS1teS14cyBmdWxsLXdpZHRoXCIgLz5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHJvdW5kXG4gICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgIGljb249XCJtZGktZml0LXRvLXNjcmVlbi1vdXRsaW5lXCJcbiAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy5maXRUb1ZpZXcnKVwiXG4gICAgICAgIEBjbGljay5zdG9wPVwiZml0VG9WaWV3KClcIlxuICAgICAgLz5cbiAgICAgIDxxLWJ0blxuICAgICAgICBmbGF0XG4gICAgICAgIGRlbnNlXG4gICAgICAgIHJvdW5kXG4gICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgIGljb249XCJtZGktbWFnbmlmeS1yZW1vdmUtb3V0bGluZVwiXG4gICAgICAgIDp0aXRsZT1cInQoJ3N5bmNocm9uaWNTdmcucmVzZXRab29tJylcIlxuICAgICAgICBAY2xpY2suc3RvcD1cInJlc2V0Wm9vbSgpXCJcbiAgICAgIC8+XG4gICAgICA8cS1idG5cbiAgICAgICAgdi1pZj1cImNvbGxhcHNlZElkcy5zaXplID4gMFwiXG4gICAgICAgIGZsYXRcbiAgICAgICAgZGVuc2VcbiAgICAgICAgcm91bmRcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgaWNvbj1cIm1kaS11bmZvbGQtbW9yZS1ob3Jpem9udGFsXCJcbiAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy5leHBhbmRBbGwnKVwiXG4gICAgICAgIEBjbGljay5zdG9wPVwiZXhwYW5kQWxsKClcIlxuICAgICAgLz5cbiAgICAgIDxxLWJ0blxuICAgICAgICB2LWlmPVwiaGFzQ29sbGFwc2libGVOb2Rlc1wiXG4gICAgICAgIGZsYXRcbiAgICAgICAgZGVuc2VcbiAgICAgICAgcm91bmRcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgaWNvbj1cIm1kaS11bmZvbGQtbGVzcy1ob3Jpem9udGFsXCJcbiAgICAgICAgOnRpdGxlPVwidCgnc3luY2hyb25pY1N2Zy5jb2xsYXBzZUFsbCcpXCJcbiAgICAgICAgQGNsaWNrLnN0b3A9XCJjb2xsYXBzZUFsbCgpXCJcbiAgICAgIC8+XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIER5bmFtaWMgbm90YXRpb24gbGVnZW5kIChib3R0b20tbGVmdCkgLS0+XG4gICAgPGRpdiB2LWlmPVwic2hvd0xlZ2VuZCAmJiBsYXlvdXQubm9kZXMubGVuZ3RoID4gMFwiIGNsYXNzPVwic2ctbGVnZW5kXCI+XG4gICAgICA8dGVtcGxhdGUgdi1pZj1cIm5vdGF0aW9uID09PSAndW1sJ1wiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInNnLWxlZ2VuZC1pdGVtXCI+XG4gICAgICAgICAgPHN2ZyB3aWR0aD1cIjI2XCIgaGVpZ2h0PVwiMTJcIiB2aWV3Qm94PVwiMCAwIDI2IDEyXCI+XG4gICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjZcIiB4Mj1cIjEyXCIgeTI9XCI2XCIgc3Ryb2tlPVwiIzMzNDE1NVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiIC8+XG4gICAgICAgICAgICA8cG9seWdvbiBwb2ludHM9XCIyNSw2IDE4LjUsMS41IDEyLDYgMTguNSwxMC41XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjMzM0MTU1XCIgc3Ryb2tlLXdpZHRoPVwiMS40XCIgLz5cbiAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICB7eyB0KCdzeW5jaHJvbmljU3ZnLmxlZ2VuZEFnZ3JlZ2F0aW9uJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInNnLWxlZ2VuZC1pdGVtXCI+XG4gICAgICAgICAgPHN2ZyB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiMTJcIiB2aWV3Qm94PVwiMCAwIDI0IDEyXCI+XG4gICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjZcIiB4Mj1cIjEyXCIgeTI9XCI2XCIgc3Ryb2tlPVwiIzMzNDE1NVwiIHN0cm9rZS13aWR0aD1cIjEuNVwiIC8+XG4gICAgICAgICAgICA8cG9seWdvbiBwb2ludHM9XCIyMyw2IDEyLDEuNSAxMiwxMC41XCIgZmlsbD1cIiNmZmZcIiBzdHJva2U9XCIjMzM0MTU1XCIgc3Ryb2tlLXdpZHRoPVwiMS40XCIgLz5cbiAgICAgICAgICA8L3N2Zz5cbiAgICAgICAgICB7eyB0KCdzeW5jaHJvbmljU3ZnLmxlZ2VuZFNwZWNpYWxpemF0aW9uJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInNnLWxlZ2VuZC1pdGVtXCI+XG4gICAgICAgICAgPHN2ZyB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiMTJcIiB2aWV3Qm94PVwiMCAwIDI0IDEyXCI+XG4gICAgICAgICAgICA8bGluZSB4MT1cIjBcIiB5MT1cIjZcIiB4Mj1cIjIyXCIgeTI9XCI2XCIgc3Ryb2tlPVwiIzY0NzQ4YlwiIHN0cm9rZS13aWR0aD1cIjEuM1wiIHN0cm9rZS1kYXNoYXJyYXk9XCI0IDNcIiAvPlxuICAgICAgICAgICAgPHBhdGggZD1cIk0gMTUgMiBMIDIyIDYgTCAxNSAxMFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiIzY0NzQ4YlwiIHN0cm9rZS13aWR0aD1cIjEuNFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIC8+XG4gICAgICAgICAgPC9zdmc+XG4gICAgICAgICAge3sgdCgnc3luY2hyb25pY1N2Zy5sZWdlbmREZXNjcmlwdGVtJykgfX1cbiAgICAgICAgPC9zcGFuPlxuICAgICAgPC90ZW1wbGF0ZT5cbiAgICAgIDx0ZW1wbGF0ZSB2LWVsc2U+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwic2ctbGVnZW5kLWl0ZW1cIj5cbiAgICAgICAgICA8c3ZnIHdpZHRoPVwiMjhcIiBoZWlnaHQ9XCIxMlwiIHZpZXdCb3g9XCIwIDAgMjggMTJcIj5cbiAgICAgICAgICAgIDxsaW5lIHgxPVwiOVwiIHkxPVwiNlwiIHgyPVwiMjdcIiB5Mj1cIjZcIiBzdHJva2U9XCIjMzM0MTU1XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIgLz5cbiAgICAgICAgICAgIDxsaW5lIHgxPVwiMTdcIiB5MT1cIjEuNVwiIHgyPVwiMTdcIiB5Mj1cIjEwLjVcIiBzdHJva2U9XCIjMzM0MTU1XCIgc3Ryb2tlLXdpZHRoPVwiMS41XCIgLz5cbiAgICAgICAgICAgIDxwb2x5Z29uIHBvaW50cz1cIjEsNiAxMCwyIDEwLDEwXCIgZmlsbD1cIiMzMzQxNTVcIiAvPlxuICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcubGVnZW5kQWdncmVnYXRpb25IaXN0b3JpYycpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzZy1sZWdlbmQtaXRlbVwiPlxuICAgICAgICAgIDxzdmcgd2lkdGg9XCIyNFwiIGhlaWdodD1cIjEyXCIgdmlld0JveD1cIjAgMCAyNCAxMlwiPlxuICAgICAgICAgICAgPGxpbmUgeDE9XCIxXCIgeTE9XCI2XCIgeDI9XCIxNVwiIHkyPVwiNlwiIHN0cm9rZT1cIiMzMzQxNTVcIiBzdHJva2Utd2lkdGg9XCIxLjVcIiAvPlxuICAgICAgICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMjMsNiAxNCwyIDE0LDEwXCIgZmlsbD1cIiMzMzQxNTVcIiAvPlxuICAgICAgICAgIDwvc3ZnPlxuICAgICAgICAgIHt7IHQoJ3N5bmNocm9uaWNTdmcubGVnZW5kU3BlY2lhbGl6YXRpb25IaXN0b3JpYycpIH19XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJzZy1sZWdlbmQtaXRlbVwiPlxuICAgICAgICAgIDxzdmcgd2lkdGg9XCIyNFwiIGhlaWdodD1cIjEyXCIgdmlld0JveD1cIjAgMCAyNCAxMlwiPlxuICAgICAgICAgICAgPGxpbmUgeDE9XCI5XCIgeTE9XCI2XCIgeDI9XCIyM1wiIHkyPVwiNlwiIHN0cm9rZT1cIiM2NDc0OGJcIiBzdHJva2Utd2lkdGg9XCIxLjNcIiAvPlxuICAgICAgICAgICAgPHBvbHlnb24gcG9pbnRzPVwiMSw2IDEwLDIgMTAsMTBcIiBmaWxsPVwiIzY0NzQ4YlwiIC8+XG4gICAgICAgICAgPC9zdmc+XG4gICAgICAgICAge3sgdCgnc3luY2hyb25pY1N2Zy5sZWdlbmREZXNjcmlwdGVtSGlzdG9yaWMnKSB9fVxuICAgICAgICA8L3NwYW4+XG4gICAgICA8L3RlbXBsYXRlPlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBIb3ZlciB0b29sdGlwICh2ZXJiYXRpbXMsIGNyaXRlcmlvbiwgZXJyb3JzKSAtLT5cbiAgICA8VGVsZXBvcnQgdG89XCJib2R5XCI+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtaWY9XCJ0b29sdGlwXCJcbiAgICAgICAgY2xhc3M9XCJzZy1mbG9hdGluZy10b29sdGlwXCJcbiAgICAgICAgOnN0eWxlPVwieyBsZWZ0OiBgJHt0b29sdGlwLnh9cHhgLCB0b3A6IGAke3Rvb2x0aXAueX1weGAgfVwiXG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZy10dC10aXRsZVwiPnt7IHRvb2x0aXAudGl0bGUgfX08L2Rpdj5cbiAgICAgICAgPGRpdiB2LWlmPVwidG9vbHRpcC5zdWJ0aXRsZVwiIGNsYXNzPVwic2ctdHQtc3ViXCI+e3sgdG9vbHRpcC5zdWJ0aXRsZSB9fTwvZGl2PlxuICAgICAgICA8ZGl2IHYtaWY9XCJ0b29sdGlwLmVycm9ycy5sZW5ndGhcIiBjbGFzcz1cInNnLXR0LWVycm9yc1wiPlxuICAgICAgICAgIDxkaXYgdi1mb3I9XCIoZXJyLCBpKSBpbiB0b29sdGlwLmVycm9yc1wiIDprZXk9XCJpXCI+4pqgIHt7IGVyciB9fTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiB2LWlmPVwidG9vbHRpcC5xdW90ZXMubGVuZ3RoXCIgY2xhc3M9XCJzZy10dC1xdW90ZXNcIj5cbiAgICAgICAgICA8ZGl2IHYtZm9yPVwiKHEsIGkpIGluIHRvb2x0aXAucXVvdGVzLnNsaWNlKDAsIDUpXCIgOmtleT1cImlcIiBjbGFzcz1cInNnLXR0LXF1b3RlXCI+XG4gICAgICAgICAgICDigJx7eyBxIH194oCdXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiB2LWlmPVwidG9vbHRpcC5xdW90ZXMubGVuZ3RoID4gNVwiIGNsYXNzPVwic2ctdHQtbW9yZVwiPlxuICAgICAgICAgICAgK3t7IHRvb2x0aXAucXVvdGVzLmxlbmd0aCAtIDUgfX0g4oCmXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9UZWxlcG9ydD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIG5leHRUaWNrLCBvbkJlZm9yZVVubW91bnQsIG9uTW91bnRlZCwgcmVhY3RpdmUsIHJlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VEaWFjaHJvbmljSTE4biB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VEaWFjaHJvbmljSTE4bidcbmltcG9ydCB7IGNvbXB1dGVTeW5jaHJvbmljTGF5b3V0IH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC9sYXlvdXQnXG5pbXBvcnQgeyBjb21wdXRlQWxsUmVsYXRpb25HZW9tZXRyaWVzIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC9lZGdlR2VvbWV0cnknXG5pbXBvcnQgdHlwZSB7XG4gIExheW91dENhdGVnb3J5Tm9kZSxcbiAgTGF5b3V0RGVzY3JpcHRlbUJveCxcbiAgUmVuZGVyZWRSZWxhdGlvbixcbiAgU3luY2hyb25pY0Rlc2NyaXB0ZW1zTW9kZSxcbiAgU3luY2hyb25pY0RpcmVjdEVkZ2VTdHlsZSxcbiAgU3luY2hyb25pY0dyYXBoRGF0YSxcbiAgU3luY2hyb25pY0xheW91dE9wdGlvbnMsXG4gIFN5bmNocm9uaWNOb3RhdGlvbixcbiAgU3luY2hyb25pY09yaWVudGF0aW9uXG59IGZyb20gJ3NyYy91dGlscy9zeW5jaHJvbmljR3JhcGgvdHlwZXMnXG5pbXBvcnQgU3luY2hyb25pY1N2Z0VkZ2VzIGZyb20gJy4vU3luY2hyb25pY1N2Z0VkZ2VzLnZ1ZSdcbmltcG9ydCBTeW5jaHJvbmljU3ZnTm9kZXMgZnJvbSAnLi9TeW5jaHJvbmljU3ZnTm9kZXMudnVlJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1N5bmNocm9uaWNTdmdHcmFwaCdcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKFxuICBkZWZpbmVQcm9wczx7XG4gICAgZGF0YTogU3luY2hyb25pY0dyYXBoRGF0YVxuICAgIG9yaWVudGF0aW9uPzogU3luY2hyb25pY09yaWVudGF0aW9uXG4gICAgbm90YXRpb24/OiBTeW5jaHJvbmljTm90YXRpb25cbiAgICBkZXNjcmlwdGVtc01vZGU/OiBTeW5jaHJvbmljRGVzY3JpcHRlbXNNb2RlXG4gICAgc2hvcnRlbkRlc2NyaXB0ZW1zPzogYm9vbGVhblxuICAgIHZlcnRpY2FsRGVzY3JpcHRlbXM/OiBib29sZWFuXG4gICAgZGlyZWN0RWRnZVN0eWxlPzogU3luY2hyb25pY0RpcmVjdEVkZ2VTdHlsZVxuICAgIGNvbXBhY3Q/OiBib29sZWFuXG4gICAgZWRpdGFibGU/OiBib29sZWFuXG4gICAgc2hvd0NvbnRyb2xzPzogYm9vbGVhblxuICAgIHNob3dMZWdlbmQ/OiBib29sZWFuXG4gICAgc2VsZWN0ZWROb2RlSWQ/OiBzdHJpbmcgfCBudWxsXG4gICAgZm9jdXNlZE5vZGVJZD86IHN0cmluZyB8IG51bGxcbiAgICBoaWdobGlnaHRlZERlc2NyaXB0ZW1JZD86IHN0cmluZyB8IG51bGxcbiAgICBlbXB0eUxhYmVsPzogc3RyaW5nXG4gIH0+KCksXG4gIHtcbiAgICBvcmllbnRhdGlvbjogJ2hvcml6b250YWwnLFxuICAgIG5vdGF0aW9uOiAndW1sJyxcbiAgICBkZXNjcmlwdGVtc01vZGU6ICdsZWF2ZXMnLFxuICAgIHNob3J0ZW5EZXNjcmlwdGVtczogZmFsc2UsXG4gICAgdmVydGljYWxEZXNjcmlwdGVtczogZmFsc2UsXG4gICAgZGlyZWN0RWRnZVN0eWxlOiAnc3RyYWlnaHQnLFxuICAgIGNvbXBhY3Q6IGZhbHNlLFxuICAgIGVkaXRhYmxlOiBmYWxzZSxcbiAgICBzaG93Q29udHJvbHM6IHRydWUsXG4gICAgc2hvd0xlZ2VuZDogdHJ1ZSxcbiAgICBzZWxlY3RlZE5vZGVJZDogbnVsbCxcbiAgICBmb2N1c2VkTm9kZUlkOiBudWxsLFxuICAgIGhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkOiBudWxsLFxuICAgIGVtcHR5TGFiZWw6ICdFbXB0eSBzeW5jaHJvbmljIGdyYXBoJ1xuICB9XG4pXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAnbm9kZUNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBldmVudDogTW91c2VFdmVudCk6IHZvaWRcbiAgKGU6ICdub2RlRGJsQ2xpY2snLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ25vZGVNZW51Q2xpY2snLCBub2RlOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZFxuICAoZTogJ25vZGVDb2xvckNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBldmVudDogTW91c2VFdmVudCk6IHZvaWRcbiAgKGU6ICdub2RlTm90ZUNsaWNrJywgbm9kZTogTGF5b3V0Q2F0ZWdvcnlOb2RlKTogdm9pZFxuICAoZTogJ25vZGVDb250ZXh0TWVudScsIG5vZGU6IExheW91dENhdGVnb3J5Tm9kZSwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkXG4gIChlOiAnZGVzY3JpcHRlbUNsaWNrJywgZGVzYzogTGF5b3V0RGVzY3JpcHRlbUJveCwgZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkXG4gIChlOiAncmVsYXRpb25DbGljaycsIHJlbGF0aW9uOiBSZW5kZXJlZFJlbGF0aW9uLCBldmVudDogTW91c2VFdmVudCk6IHZvaWRcbiAgKGU6ICdyZXBhcmVudE5vZGUnLCBzb3VyY2VJZDogc3RyaW5nLCB0YXJnZXRQYXJlbnRJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWRcbiAgKGU6ICdleHRlcm5hbERyb3AnLCBwYXlsb2FkOiB7IHR5cGU6IHN0cmluZzsgcGF5bG9hZDogc3RyaW5nOyB0YXJnZXROb2RlSWQ6IHN0cmluZyB8IG51bGwgfSk6IHZvaWRcbiAgKGU6ICdjYW52YXNDbGljaycpOiB2b2lkXG59PigpXG5cbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuXG5jb25zdCB2aWV3cG9ydFJlZiA9IHJlZjxIVE1MRWxlbWVudCB8IG51bGw+KG51bGwpXG5jb25zdCBzdmdSZWYgPSByZWY8U1ZHU1ZHRWxlbWVudCB8IG51bGw+KG51bGwpXG5cbmNvbnN0IGNvbGxhcHNlZElkcyA9IHJlZjxTZXQ8c3RyaW5nPj4obmV3IFNldCgpKVxuY29uc3QgaG92ZXJlZE5vZGVJZCA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuXG5jb25zdCBsYXlvdXRPcHRpb25zID0gY29tcHV0ZWQ8U3luY2hyb25pY0xheW91dE9wdGlvbnM+KCgpID0+ICh7XG4gIG9yaWVudGF0aW9uOiBwcm9wcy5vcmllbnRhdGlvbixcbiAgbm90YXRpb246IHByb3BzLm5vdGF0aW9uLFxuICBkZXNjcmlwdGVtc01vZGU6IHByb3BzLmRlc2NyaXB0ZW1zTW9kZSxcbiAgc2hvcnRlbkRlc2NyaXB0ZW1zOiBwcm9wcy5zaG9ydGVuRGVzY3JpcHRlbXMsXG4gIHZlcnRpY2FsRGVzY3JpcHRlbXM6IHByb3BzLnZlcnRpY2FsRGVzY3JpcHRlbXMsXG4gIGRpcmVjdEVkZ2VTdHlsZTogcHJvcHMuZGlyZWN0RWRnZVN0eWxlLFxuICBjb21wYWN0OiBwcm9wcy5jb21wYWN0LFxuICBjb2xsYXBzZWROb2RlSWRzOiBjb2xsYXBzZWRJZHMudmFsdWVcbn0pKVxuXG5jb25zdCBsYXlvdXQgPSBjb21wdXRlZCgoKSA9PiBjb21wdXRlU3luY2hyb25pY0xheW91dChwcm9wcy5kYXRhLCBsYXlvdXRPcHRpb25zLnZhbHVlKSlcbmNvbnN0IHJlbGF0aW9ucyA9IGNvbXB1dGVkKCgpID0+IGNvbXB1dGVBbGxSZWxhdGlvbkdlb21ldHJpZXMobGF5b3V0LnZhbHVlLCBsYXlvdXRPcHRpb25zLnZhbHVlKSlcblxuLy8gLS0tIE5hdGl2ZSBTVkcgdmlld0JveCBwYW4gJiB6b29tIC0tLVxuY29uc3Qgdmlld0JveCA9IHJlYWN0aXZlKHsgeDogMCwgeTogMCwgdzogODAwLCBoOiA1MDAgfSlcbmNvbnN0IHpvb21TY2FsZSA9IHJlZigxKVxuY29uc3QgaXNQYW5uaW5nID0gcmVmKGZhbHNlKVxubGV0IHBhblN0YXJ0Q2xpZW50ID0geyB4OiAwLCB5OiAwIH1cbmxldCBwYW5TdGFydFZpZXcgPSB7IHg6IDAsIHk6IDAgfVxuXG5jb25zdCB2aWV3Qm94U3RyaW5nID0gY29tcHV0ZWQoXG4gICgpID0+IGAke3ZpZXdCb3gueC50b0ZpeGVkKDEpfSAke3ZpZXdCb3gueS50b0ZpeGVkKDEpfSAke01hdGgubWF4KDQwLCB2aWV3Qm94LncpLnRvRml4ZWQoMSl9ICR7TWF0aC5tYXgoNDAsIHZpZXdCb3guaCkudG9GaXhlZCgxKX1gXG4pXG5cbmZ1bmN0aW9uIGZpdFRvVmlldygpOiB2b2lkIHtcbiAgY29uc3QgZWwgPSB2aWV3cG9ydFJlZi52YWx1ZVxuICBjb25zdCBjb250ZW50VyA9IE1hdGgubWF4KDEyMCwgbGF5b3V0LnZhbHVlLndpZHRoKVxuICBjb25zdCBjb250ZW50SCA9IE1hdGgubWF4KDgwLCBsYXlvdXQudmFsdWUuaGVpZ2h0KVxuXG4gIGlmICghZWwgfHwgZWwuY2xpZW50V2lkdGggPT09IDAgfHwgZWwuY2xpZW50SGVpZ2h0ID09PSAwKSB7XG4gICAgdmlld0JveC54ID0gMFxuICAgIHZpZXdCb3gueSA9IDBcbiAgICB2aWV3Qm94LncgPSBjb250ZW50V1xuICAgIHZpZXdCb3guaCA9IGNvbnRlbnRIXG4gICAgem9vbVNjYWxlLnZhbHVlID0gMVxuICAgIHJldHVyblxuICB9XG5cbiAgY29uc3QgdnBXID0gZWwuY2xpZW50V2lkdGhcbiAgY29uc3QgdnBIID0gZWwuY2xpZW50SGVpZ2h0XG4gIGNvbnN0IGZpdFNjYWxlID0gTWF0aC5taW4oMS4xNSwgTWF0aC5taW4oKHZwVyAtIDI0KSAvIGNvbnRlbnRXLCAodnBIIC0gMjQpIC8gY29udGVudEgpKVxuICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KDAuMDgsIGZpdFNjYWxlKVxuXG4gIGNvbnN0IHZiVyA9IHZwVyAvIHNjYWxlXG4gIGNvbnN0IHZiSCA9IHZwSCAvIHNjYWxlXG4gIHZpZXdCb3gudyA9IHZiV1xuICB2aWV3Qm94LmggPSB2YkhcbiAgdmlld0JveC54ID0gKGNvbnRlbnRXIC0gdmJXKSAvIDJcbiAgdmlld0JveC55ID0gKGNvbnRlbnRIIC0gdmJIKSAvIDJcbiAgem9vbVNjYWxlLnZhbHVlID0gc2NhbGVcbn1cblxuZnVuY3Rpb24gcmVzZXRab29tKCk6IHZvaWQge1xuICBjb25zdCBlbCA9IHZpZXdwb3J0UmVmLnZhbHVlXG4gIGNvbnN0IGNvbnRlbnRXID0gTWF0aC5tYXgoMTIwLCBsYXlvdXQudmFsdWUud2lkdGgpXG4gIGNvbnN0IGNvbnRlbnRIID0gTWF0aC5tYXgoODAsIGxheW91dC52YWx1ZS5oZWlnaHQpXG4gIGNvbnN0IHZwVyA9IGVsPy5jbGllbnRXaWR0aCB8fCBjb250ZW50V1xuICBjb25zdCB2cEggPSBlbD8uY2xpZW50SGVpZ2h0IHx8IGNvbnRlbnRIXG4gIHZpZXdCb3gudyA9IHZwV1xuICB2aWV3Qm94LmggPSB2cEhcbiAgdmlld0JveC54ID0gKGNvbnRlbnRXIC0gdnBXKSAvIDJcbiAgdmlld0JveC55ID0gKGNvbnRlbnRIIC0gdnBIKSAvIDJcbiAgem9vbVNjYWxlLnZhbHVlID0gMVxufVxuXG5mdW5jdGlvbiB6b29tQnkoZmFjdG9yOiBudW1iZXIsIGNsaWVudFg/OiBudW1iZXIsIGNsaWVudFk/OiBudW1iZXIpOiB2b2lkIHtcbiAgY29uc3QgZWwgPSB2aWV3cG9ydFJlZi52YWx1ZVxuICBpZiAoIWVsKSByZXR1cm5cbiAgY29uc3QgcmVjdCA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gIGNvbnN0IG5leHRTY2FsZSA9IE1hdGgubWluKDQsIE1hdGgubWF4KDAuMDYsIHpvb21TY2FsZS52YWx1ZSAqIGZhY3RvcikpXG4gIGNvbnN0IGFjdHVhbEZhY3RvciA9IG5leHRTY2FsZSAvIHpvb21TY2FsZS52YWx1ZVxuICBpZiAoTWF0aC5hYnMoYWN0dWFsRmFjdG9yIC0gMSkgPCAwLjAwMDEpIHJldHVyblxuXG4gIGNvbnN0IHJlbFggPSBjbGllbnRYICE9PSB1bmRlZmluZWQgPyAoY2xpZW50WCAtIHJlY3QubGVmdCkgLyByZWN0LndpZHRoIDogMC41XG4gIGNvbnN0IHJlbFkgPSBjbGllbnRZICE9PSB1bmRlZmluZWQgPyAoY2xpZW50WSAtIHJlY3QudG9wKSAvIHJlY3QuaGVpZ2h0IDogMC41XG5cbiAgY29uc3QgZm9jdXNYID0gdmlld0JveC54ICsgcmVsWCAqIHZpZXdCb3gud1xuICBjb25zdCBmb2N1c1kgPSB2aWV3Qm94LnkgKyByZWxZICogdmlld0JveC5oXG5cbiAgY29uc3QgbmV4dFcgPSB2aWV3Qm94LncgLyBhY3R1YWxGYWN0b3JcbiAgY29uc3QgbmV4dEggPSB2aWV3Qm94LmggLyBhY3R1YWxGYWN0b3JcblxuICB2aWV3Qm94LnggPSBmb2N1c1ggLSByZWxYICogbmV4dFdcbiAgdmlld0JveC55ID0gZm9jdXNZIC0gcmVsWSAqIG5leHRIXG4gIHZpZXdCb3gudyA9IG5leHRXXG4gIHZpZXdCb3guaCA9IG5leHRIXG4gIHpvb21TY2FsZS52YWx1ZSA9IG5leHRTY2FsZVxufVxuXG5mdW5jdGlvbiBvbldoZWVsKGU6IFdoZWVsRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgZmFjdG9yID0gZS5kZWx0YVkgPCAwID8gMS4xNCA6IDEgLyAxLjE0XG4gIHpvb21CeShmYWN0b3IsIGUuY2xpZW50WCwgZS5jbGllbnRZKVxufVxuXG4vLyAtLS0gVG9vbHRpcCAtLS1cbmNvbnN0IHRvb2x0aXAgPSByZWY8e1xuICB4OiBudW1iZXJcbiAgeTogbnVtYmVyXG4gIHRpdGxlOiBzdHJpbmdcbiAgc3VidGl0bGU6IHN0cmluZ1xuICBlcnJvcnM6IHN0cmluZ1tdXG4gIHF1b3Rlczogc3RyaW5nW11cbn0gfCBudWxsPihudWxsKVxuXG4vLyAtLS0gRHJhZy10by1yZXBhcmVudCB3aXRoIGdob3N0IGNhcmQgJiBkcm9wLW91dHNpZGUtdG8tbmV3LXJvb3QgLS0tXG5jb25zdCBkcmFnU3RhdGUgPSByZWFjdGl2ZSh7XG4gIHBlbmRpbmc6IGZhbHNlLFxuICBhY3RpdmU6IGZhbHNlLFxuICBzb3VyY2VJZDogJycsXG4gIHNvdXJjZUlzUm9vdDogZmFsc2UsXG4gIHRhcmdldElkOiBudWxsIGFzIHN0cmluZyB8IG51bGwsXG4gIGRyb3BBc05ld1Jvb3Q6IGZhbHNlLFxuICBzdGFydENsaWVudFg6IDAsXG4gIHN0YXJ0Q2xpZW50WTogMCxcbiAgZ3JhYk9mZnNldFg6IDAsXG4gIGdyYWJPZmZzZXRZOiAwLFxuICBnaG9zdFg6IDAsXG4gIGdob3N0WTogMFxufSlcbmxldCBzdXBwcmVzc05leHRDbGljayA9IGZhbHNlXG5cbmNvbnN0IGRyYWdHaG9zdE5vZGUgPSBjb21wdXRlZDxMYXlvdXRDYXRlZ29yeU5vZGUgfCBudWxsPigoKSA9PlxuICBkcmFnU3RhdGUuYWN0aXZlICYmIGRyYWdTdGF0ZS5zb3VyY2VJZCA/IChsYXlvdXQudmFsdWUubm9kZUJ5SWRbZHJhZ1N0YXRlLnNvdXJjZUlkXSA/PyBudWxsKSA6IG51bGxcbilcblxuY29uc3QgZ3JhcGhDb250ZW50Qm91bmRzID0gY29tcHV0ZWQoKCkgPT4ge1xuICBsZXQgbWluWCA9IEluZmluaXR5XG4gIGxldCBtaW5ZID0gSW5maW5pdHlcbiAgbGV0IG1heFggPSAtSW5maW5pdHlcbiAgbGV0IG1heFkgPSAtSW5maW5pdHlcbiAgZm9yIChjb25zdCBuIG9mIGxheW91dC52YWx1ZS5ub2Rlcykge1xuICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBuLngpXG4gICAgbWluWSA9IE1hdGgubWluKG1pblksIG4ueSlcbiAgICBtYXhYID0gTWF0aC5tYXgobWF4WCwgbi54ICsgbi53aWR0aClcbiAgICBtYXhZID0gTWF0aC5tYXgobWF4WSwgbi55ICsgbi5oZWlnaHQpXG4gIH1cbiAgZm9yIChjb25zdCBkIG9mIGxheW91dC52YWx1ZS5kZXNjcmlwdGVtcykge1xuICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBkLngpXG4gICAgbWluWSA9IE1hdGgubWluKG1pblksIGQueSlcbiAgICBtYXhYID0gTWF0aC5tYXgobWF4WCwgZC54ICsgZC53aWR0aClcbiAgICBtYXhZID0gTWF0aC5tYXgobWF4WSwgZC55ICsgZC5oZWlnaHQpXG4gIH1cbiAgcmV0dXJuIHsgbWluWCwgbWluWSwgbWF4WCwgbWF4WSB9XG59KVxuXG5mdW5jdGlvbiBjbGllbnRUb1N2Z1BvaW50KGNsaWVudFg6IG51bWJlciwgY2xpZW50WTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgY29uc3QgZWwgPSB2aWV3cG9ydFJlZi52YWx1ZVxuICBpZiAoIWVsIHx8IGVsLmNsaWVudFdpZHRoID09PSAwIHx8IGVsLmNsaWVudEhlaWdodCA9PT0gMCkge1xuICAgIHJldHVybiB7IHg6IDAsIHk6IDAgfVxuICB9XG4gIGNvbnN0IHJlY3QgPSBlbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBjb25zdCByeCA9IChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGhcbiAgY29uc3QgcnkgPSAoY2xpZW50WSAtIHJlY3QudG9wKSAvIHJlY3QuaGVpZ2h0XG4gIHJldHVybiB7XG4gICAgeDogdmlld0JveC54ICsgcnggKiB2aWV3Qm94LncsXG4gICAgeTogdmlld0JveC55ICsgcnkgKiB2aWV3Qm94LmhcbiAgfVxufVxuXG5mdW5jdGlvbiBmaW5kTm9kZUF0U3ZnUG9pbnQoc3g6IG51bWJlciwgc3k6IG51bWJlciwgZXhjbHVkZUlkOiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgZm9yIChjb25zdCBuIG9mIGxheW91dC52YWx1ZS5ub2Rlcykge1xuICAgIGlmIChuLmlkID09PSBleGNsdWRlSWQpIGNvbnRpbnVlXG4gICAgaWYgKHN4ID49IG4ueCAmJiBzeCA8PSBuLnggKyBuLndpZHRoICYmIHN5ID49IG4ueSAmJiBzeSA8PSBuLnkgKyBuLmhlaWdodCkge1xuICAgICAgcmV0dXJuIG4uaWRcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG51bGxcbn1cblxuZnVuY3Rpb24gaXNPdXRzaWRlR3JhcGhCb3VuZHMoc3g6IG51bWJlciwgc3k6IG51bWJlcik6IGJvb2xlYW4ge1xuICBjb25zdCBiID0gZ3JhcGhDb250ZW50Qm91bmRzLnZhbHVlXG4gIGlmICghTnVtYmVyLmlzRmluaXRlKGIubWluWCkpIHJldHVybiBmYWxzZVxuICByZXR1cm4gc3ggPCBiLm1pblggfHwgc3ggPiBiLm1heFggfHwgc3kgPCBiLm1pblkgfHwgc3kgPiBiLm1heFlcbn1cblxuZnVuY3Rpb24gb25XaW5kb3dEcmFnTW92ZShlOiBQb2ludGVyRXZlbnQpOiB2b2lkIHtcbiAgaWYgKCFkcmFnU3RhdGUucGVuZGluZyAmJiAhZHJhZ1N0YXRlLmFjdGl2ZSkgcmV0dXJuXG4gIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGUuY2xpZW50WCAtIGRyYWdTdGF0ZS5zdGFydENsaWVudFgsIGUuY2xpZW50WSAtIGRyYWdTdGF0ZS5zdGFydENsaWVudFkpXG4gIGlmICghZHJhZ1N0YXRlLmFjdGl2ZSAmJiBkaXN0ID49IDUpIHtcbiAgICBkcmFnU3RhdGUuYWN0aXZlID0gdHJ1ZVxuICAgIHRvb2x0aXAudmFsdWUgPSBudWxsXG4gIH1cbiAgaWYgKGRyYWdTdGF0ZS5hY3RpdmUpIHtcbiAgICBjb25zdCBwdCA9IGNsaWVudFRvU3ZnUG9pbnQoZS5jbGllbnRYLCBlLmNsaWVudFkpXG4gICAgZHJhZ1N0YXRlLmdob3N0WCA9IHB0LnggLSBkcmFnU3RhdGUuZ3JhYk9mZnNldFhcbiAgICBkcmFnU3RhdGUuZ2hvc3RZID0gcHQueSAtIGRyYWdTdGF0ZS5ncmFiT2Zmc2V0WVxuICAgIGNvbnN0IGhpdElkID0gZmluZE5vZGVBdFN2Z1BvaW50KHB0LngsIHB0LnksIGRyYWdTdGF0ZS5zb3VyY2VJZClcbiAgICBkcmFnU3RhdGUudGFyZ2V0SWQgPSBoaXRJZFxuICAgIGRyYWdTdGF0ZS5kcm9wQXNOZXdSb290ID0gIWhpdElkICYmICFkcmFnU3RhdGUuc291cmNlSXNSb290ICYmIGlzT3V0c2lkZUdyYXBoQm91bmRzKHB0LngsIHB0LnkpXG4gIH1cbn1cblxuZnVuY3Rpb24gb25XaW5kb3dEcmFnVXAoKTogdm9pZCB7XG4gIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIG9uV2luZG93RHJhZ01vdmUpXG4gIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBvbldpbmRvd0RyYWdVcClcbiAgaWYgKGRyYWdTdGF0ZS5hY3RpdmUpIHtcbiAgICBjb25zdCBzb3VyY2VJZCA9IGRyYWdTdGF0ZS5zb3VyY2VJZFxuICAgIGNvbnN0IHRhcmdldElkID0gZHJhZ1N0YXRlLnRhcmdldElkXG4gICAgY29uc3QgYXNOZXdSb290ID0gZHJhZ1N0YXRlLmRyb3BBc05ld1Jvb3RcbiAgICBzdXBwcmVzc05leHRDbGljayA9IHRydWVcbiAgICBpZiAodGFyZ2V0SWQgJiYgdGFyZ2V0SWQgIT09IHNvdXJjZUlkKSB7XG4gICAgICBlbWl0KCdyZXBhcmVudE5vZGUnLCBzb3VyY2VJZCwgdGFyZ2V0SWQpXG4gICAgfSBlbHNlIGlmIChhc05ld1Jvb3QpIHtcbiAgICAgIGVtaXQoJ3JlcGFyZW50Tm9kZScsIHNvdXJjZUlkLCBudWxsKVxuICAgIH1cbiAgfVxuICBkcmFnU3RhdGUucGVuZGluZyA9IGZhbHNlXG4gIGRyYWdTdGF0ZS5hY3RpdmUgPSBmYWxzZVxuICBkcmFnU3RhdGUuc291cmNlSWQgPSAnJ1xuICBkcmFnU3RhdGUuc291cmNlSXNSb290ID0gZmFsc2VcbiAgZHJhZ1N0YXRlLnRhcmdldElkID0gbnVsbFxuICBkcmFnU3RhdGUuZHJvcEFzTmV3Um9vdCA9IGZhbHNlXG59XG5cbmZ1bmN0aW9uIGRldGFjaERyYWdXaW5kb3dMaXN0ZW5lcnMoKTogdm9pZCB7XG4gIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIG9uV2luZG93RHJhZ01vdmUpXG4gIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBvbldpbmRvd0RyYWdVcClcbn1cblxuZnVuY3Rpb24gb25Ob2RlUG9pbnRlckRvd24obG46IExheW91dENhdGVnb3J5Tm9kZSwgZTogUG9pbnRlckV2ZW50KTogdm9pZCB7XG4gIGlmICghcHJvcHMuZWRpdGFibGUgfHwgZS5idXR0b24gIT09IDApIHJldHVyblxuICBjb25zdCB0YXJnZXQgPSBlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGxcbiAgaWYgKFxuICAgIHRhcmdldD8uY2xvc2VzdCgnLnNnLWNvbGxhcHNlLWJ0bicpIHx8XG4gICAgdGFyZ2V0Py5jbG9zZXN0KCcuc2ctbWVudS1idG4nKSB8fFxuICAgIHRhcmdldD8uY2xvc2VzdCgnLnNnLWFjdGlvbi1idG4nKSB8fFxuICAgIHRhcmdldD8uY2xvc2VzdCgnLnNnLW5vdGUtaW5kaWNhdG9yJylcbiAgKSB7XG4gICAgcmV0dXJuXG4gIH1cbiAgZS5zdG9wUHJvcGFnYXRpb24oKVxuICBjb25zdCBwdCA9IGNsaWVudFRvU3ZnUG9pbnQoZS5jbGllbnRYLCBlLmNsaWVudFkpXG4gIGRyYWdTdGF0ZS5wZW5kaW5nID0gdHJ1ZVxuICBkcmFnU3RhdGUuYWN0aXZlID0gZmFsc2VcbiAgZHJhZ1N0YXRlLnNvdXJjZUlkID0gbG4uaWRcbiAgZHJhZ1N0YXRlLnNvdXJjZUlzUm9vdCA9IEJvb2xlYW4obG4ubm9kZS5pc1Jvb3QpXG4gIGRyYWdTdGF0ZS50YXJnZXRJZCA9IG51bGxcbiAgZHJhZ1N0YXRlLmRyb3BBc05ld1Jvb3QgPSBmYWxzZVxuICBkcmFnU3RhdGUuc3RhcnRDbGllbnRYID0gZS5jbGllbnRYXG4gIGRyYWdTdGF0ZS5zdGFydENsaWVudFkgPSBlLmNsaWVudFlcbiAgZHJhZ1N0YXRlLmdyYWJPZmZzZXRYID0gcHQueCAtIGxuLnhcbiAgZHJhZ1N0YXRlLmdyYWJPZmZzZXRZID0gcHQueSAtIGxuLnlcbiAgZHJhZ1N0YXRlLmdob3N0WCA9IGxuLnhcbiAgZHJhZ1N0YXRlLmdob3N0WSA9IGxuLnlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgb25XaW5kb3dEcmFnTW92ZSlcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIG9uV2luZG93RHJhZ1VwKVxufVxuXG5mdW5jdGlvbiBvblBvaW50ZXJEb3duKGU6IFBvaW50ZXJFdmVudCk6IHZvaWQge1xuICBpZiAoZS5idXR0b24gIT09IDApIHJldHVyblxuICBjb25zdCB0YXJnZXQgPSBlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGxcbiAgaWYgKFxuICAgIHRhcmdldD8uY2xvc2VzdCgnLnNnLWZsb2F0aW5nLWNvbnRyb2xzJykgfHxcbiAgICB0YXJnZXQ/LmNsb3Nlc3QoJy5zZy1jb2xsYXBzZS1idG4nKSB8fFxuICAgIHRhcmdldD8uY2xvc2VzdCgnLnNnLW1lbnUtYnRuJylcbiAgKSB7XG4gICAgcmV0dXJuXG4gIH1cbiAgaXNQYW5uaW5nLnZhbHVlID0gdHJ1ZVxuICBwYW5TdGFydENsaWVudCA9IHsgeDogZS5jbGllbnRYLCB5OiBlLmNsaWVudFkgfVxuICBwYW5TdGFydFZpZXcgPSB7IHg6IHZpZXdCb3gueCwgeTogdmlld0JveC55IH1cbn1cblxuZnVuY3Rpb24gb25Qb2ludGVyTW92ZShlOiBQb2ludGVyRXZlbnQpOiB2b2lkIHtcbiAgaWYgKGRyYWdTdGF0ZS5wZW5kaW5nIHx8IGRyYWdTdGF0ZS5hY3RpdmUpIHJldHVyblxuICBpZiAoIWlzUGFubmluZy52YWx1ZSkgcmV0dXJuXG4gIGNvbnN0IGVsID0gdmlld3BvcnRSZWYudmFsdWVcbiAgaWYgKCFlbCB8fCBlbC5jbGllbnRXaWR0aCA9PT0gMCB8fCBlbC5jbGllbnRIZWlnaHQgPT09IDApIHJldHVyblxuICBjb25zdCBkeCA9ICgoZS5jbGllbnRYIC0gcGFuU3RhcnRDbGllbnQueCkgLyBlbC5jbGllbnRXaWR0aCkgKiB2aWV3Qm94LndcbiAgY29uc3QgZHkgPSAoKGUuY2xpZW50WSAtIHBhblN0YXJ0Q2xpZW50LnkpIC8gZWwuY2xpZW50SGVpZ2h0KSAqIHZpZXdCb3guaFxuICB2aWV3Qm94LnggPSBwYW5TdGFydFZpZXcueCAtIGR4XG4gIHZpZXdCb3gueSA9IHBhblN0YXJ0Vmlldy55IC0gZHlcbn1cblxuZnVuY3Rpb24gb25Qb2ludGVyVXAoKTogdm9pZCB7XG4gIGlzUGFubmluZy52YWx1ZSA9IGZhbHNlXG59XG5cbi8vIC0tLSBDb2xsYXBzZSAvIEV4cGFuZCAoYW5jaG9yZWQgc28gdGhlIGNsaWNrZWQgbm9kZSBuZXZlciBqdW1wcyBvbiBzY3JlZW4pIC0tLVxuZnVuY3Rpb24gdG9nZ2xlQ29sbGFwc2Uobm9kZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgY29uc3QgYmVmb3JlID0gbGF5b3V0LnZhbHVlLm5vZGVCeUlkW25vZGVJZF1cbiAgY29uc3QgYmVmb3JlWCA9IGJlZm9yZT8ueCA/PyAwXG4gIGNvbnN0IGJlZm9yZVkgPSBiZWZvcmU/LnkgPz8gMFxuXG4gIGNvbnN0IG5leHQgPSBuZXcgU2V0KGNvbGxhcHNlZElkcy52YWx1ZSlcbiAgaWYgKG5leHQuaGFzKG5vZGVJZCkpIHtcbiAgICBuZXh0LmRlbGV0ZShub2RlSWQpXG4gIH0gZWxzZSB7XG4gICAgbmV4dC5hZGQobm9kZUlkKVxuICB9XG4gIGNvbGxhcHNlZElkcy52YWx1ZSA9IG5leHRcblxuICBpZiAoYmVmb3JlKSB7XG4gICAgY29uc3QgYWZ0ZXIgPSBsYXlvdXQudmFsdWUubm9kZUJ5SWRbbm9kZUlkXVxuICAgIGlmIChhZnRlcikge1xuICAgICAgdmlld0JveC54ICs9IGFmdGVyLnggLSBiZWZvcmVYXG4gICAgICB2aWV3Qm94LnkgKz0gYWZ0ZXIueSAtIGJlZm9yZVlcbiAgICB9XG4gIH1cbn1cblxuY29uc3QgaGFzQ29sbGFwc2libGVOb2RlcyA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmRhdGEuZWRnZXMubGVuZ3RoID4gMClcblxuZnVuY3Rpb24gZXhwYW5kQWxsKCk6IHZvaWQge1xuICBjb2xsYXBzZWRJZHMudmFsdWUgPSBuZXcgU2V0KClcbiAgdm9pZCBuZXh0VGljaygoKSA9PiBmaXRUb1ZpZXcoKSlcbn1cblxuZnVuY3Rpb24gY29sbGFwc2VBbGwoKTogdm9pZCB7XG4gIGNvbnN0IHBhcmVudElkcyA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgZWRnZSBvZiBwcm9wcy5kYXRhLmVkZ2VzKSB7XG4gICAgcGFyZW50SWRzLmFkZChlZGdlLnBhcmVudElkKVxuICB9XG4gIGNvbGxhcHNlZElkcy52YWx1ZSA9IHBhcmVudElkc1xuICB2b2lkIG5leHRUaWNrKCgpID0+IGZpdFRvVmlldygpKVxufVxuXG5mdW5jdGlvbiBwb3NpdGlvblRvb2x0aXAoZTogTW91c2VFdmVudCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gIGNvbnN0IHBhZCA9IDE0XG4gIGNvbnN0IG1heFggPSB3aW5kb3cuaW5uZXJXaWR0aCAtIDMxMFxuICBjb25zdCBtYXhZID0gd2luZG93LmlubmVySGVpZ2h0IC0gMTgwXG4gIHJldHVybiB7XG4gICAgeDogTWF0aC5taW4obWF4WCwgZS5jbGllbnRYICsgcGFkKSxcbiAgICB5OiBNYXRoLm1pbihtYXhZLCBlLmNsaWVudFkgKyBwYWQpXG4gIH1cbn1cblxuZnVuY3Rpb24gb25Ob2RlSG92ZXIobG46IExheW91dENhdGVnb3J5Tm9kZSwgZTogTW91c2VFdmVudCk6IHZvaWQge1xuICBob3ZlcmVkTm9kZUlkLnZhbHVlID0gbG4uaWRcbiAgY29uc3QgcG9zID0gcG9zaXRpb25Ub29sdGlwKGUpXG4gIGNvbnN0IHBhcnRzOiBzdHJpbmdbXSA9IFtdXG4gIGlmIChsbi5ub2RlLmFic3RyYWN0aW9uVHlwZSkgcGFydHMucHVzaChsbi5ub2RlLmFic3RyYWN0aW9uVHlwZSlcbiAgaWYgKGxuLm5vZGUuY3JpdGVyaW9uKSBwYXJ0cy5wdXNoKGBjcml0ZXJpb246ICR7bG4ubm9kZS5jcml0ZXJpb259YClcbiAgaWYgKGxuLm5vZGUuaW5zdGFuY2VDb3VudCkgcGFydHMucHVzaChgJHtsbi5ub2RlLmluc3RhbmNlQ291bnR9IGluc3RhbmNlKHMpYClcbiAgdG9vbHRpcC52YWx1ZSA9IHtcbiAgICB4OiBwb3MueCxcbiAgICB5OiBwb3MueSxcbiAgICB0aXRsZTogbG4ubm9kZS5mdWxsTmFtZSB8fCBsbi5ub2RlLm5hbWUsXG4gICAgc3VidGl0bGU6IHBhcnRzLmpvaW4oJyDCtyAnKSxcbiAgICBlcnJvcnM6IGxuLm5vZGUuZXJyb3JzID8/IFtdLFxuICAgIHF1b3RlczogbG4ubm9kZS5kZXNjcmlwdGVtcy5tYXAoKGQpID0+IGQudGV4dClcbiAgfVxufVxuXG5mdW5jdGlvbiBvbkRlc2NyaXB0ZW1Ib3ZlcihkZXNjOiBMYXlvdXREZXNjcmlwdGVtQm94LCBlOiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIGNvbnN0IHBvcyA9IHBvc2l0aW9uVG9vbHRpcChlKVxuICB0b29sdGlwLnZhbHVlID0ge1xuICAgIHg6IHBvcy54LFxuICAgIHk6IHBvcy55LFxuICAgIHRpdGxlOiB0KCdzeW5jaHJvbmljU3ZnLmRlc2NyaXB0ZW1Ub29sdGlwVGl0bGUnKSxcbiAgICBzdWJ0aXRsZTogZGVzYy5pbnRlcnZpZXdMYWJlbFxuICAgICAgPyB0KCdzeW5jaHJvbmljU3ZnLmRlc2NyaXB0ZW1JbnRlcnZpZXcnLCB7IGludGVydmlldzogZGVzYy5pbnRlcnZpZXdMYWJlbCB9KVxuICAgICAgOiAnJyxcbiAgICBlcnJvcnM6IFtdLFxuICAgIHF1b3RlczogW2Rlc2MuZnVsbFRleHRdXG4gIH1cbn1cblxuZnVuY3Rpb24gZm9ybWF0UmVsYXRpb25UeXBlTGFiZWwocmVsOiBSZW5kZXJlZFJlbGF0aW9uKTogc3RyaW5nIHtcbiAgaWYgKHJlbC5raW5kID09PSAnY3ljbGUnKSB7XG4gICAgcmV0dXJuIHQoJ3N5bmNocm9uaWNTdmcucmVsYXRpb25UeXBlQ3ljbGUnKVxuICB9XG4gIGlmIChyZWwuYWJzdHJhY3Rpb25UeXBlID09PSAnYWdncmVnYXRpb24nKSB7XG4gICAgcmV0dXJuIHQoJ3N5bmNocm9uaWNTdmcubGVnZW5kQWdncmVnYXRpb24nKVxuICB9XG4gIGlmIChyZWwuYWJzdHJhY3Rpb25UeXBlID09PSAnc3BlY2lhbGl6YXRpb24nKSB7XG4gICAgcmV0dXJuIHQoJ3N5bmNocm9uaWNTdmcubGVnZW5kU3BlY2lhbGl6YXRpb24nKVxuICB9XG4gIHJldHVybiB0KCdzeW5jaHJvbmljU3ZnLmFic0dlbmVyaWMnKVxufVxuXG5mdW5jdGlvbiBvblJlbGF0aW9uSG92ZXIoXG4gIHJlbDogUmVuZGVyZWRSZWxhdGlvbixcbiAgY2hpbGRJZDogc3RyaW5nIHwgdW5kZWZpbmVkLFxuICBlOiBNb3VzZUV2ZW50XG4pOiB2b2lkIHtcbiAgaWYgKHJlbC5raW5kID09PSAnZGVzY3JpcHRlbScpIHJldHVyblxuICBjb25zdCBwb3MgPSBwb3NpdGlvblRvb2x0aXAoZSlcbiAgY29uc3QgcGFyZW50Tm9kZSA9IGxheW91dC52YWx1ZS5ub2RlQnlJZFtyZWwucGFyZW50SWRdPy5ub2RlXG4gIGNvbnN0IHBhcmVudE5hbWUgPSBwYXJlbnROb2RlID8gKHBhcmVudE5vZGUuZnVsbE5hbWUgfHwgcGFyZW50Tm9kZS5uYW1lKSA6IHJlbC5wYXJlbnRJZFxuICBjb25zdCB0eXBlTGFiZWwgPSBmb3JtYXRSZWxhdGlvblR5cGVMYWJlbChyZWwpXG5cbiAgbGV0IHN1YnRpdGxlID0gJydcbiAgaWYgKGNoaWxkSWQpIHtcbiAgICBjb25zdCBjaGlsZE5vZGUgPSBsYXlvdXQudmFsdWUubm9kZUJ5SWRbY2hpbGRJZF0/Lm5vZGVcbiAgICBjb25zdCBjaGlsZE5hbWUgPSBjaGlsZE5vZGUgPyAoY2hpbGROb2RlLmZ1bGxOYW1lIHx8IGNoaWxkTm9kZS5uYW1lKSA6IGNoaWxkSWRcbiAgICBzdWJ0aXRsZSA9IGAke2NoaWxkTmFtZX0g4oaSICR7cGFyZW50TmFtZX1gXG4gIH0gZWxzZSBpZiAocmVsLmNoaWxkSWRzICYmIHJlbC5jaGlsZElkcy5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgY2hpbGROYW1lcyA9IHJlbC5jaGlsZElkcy5tYXAoKGNpZCkgPT4ge1xuICAgICAgY29uc3QgY24gPSBsYXlvdXQudmFsdWUubm9kZUJ5SWRbY2lkXT8ubm9kZVxuICAgICAgcmV0dXJuIGNuID8gKGNuLmZ1bGxOYW1lIHx8IGNuLm5hbWUpIDogY2lkXG4gICAgfSlcbiAgICBjb25zdCBwcmV2aWV3ID0gY2hpbGROYW1lcy5sZW5ndGggPiA0XG4gICAgICA/IGAke2NoaWxkTmFtZXMuc2xpY2UoMCwgNCkuam9pbignLCAnKX0gKCske2NoaWxkTmFtZXMubGVuZ3RoIC0gNH0pYFxuICAgICAgOiBjaGlsZE5hbWVzLmpvaW4oJywgJylcbiAgICBzdWJ0aXRsZSA9IGAke3ByZXZpZXd9IOKGkiAke3BhcmVudE5hbWV9YFxuICB9IGVsc2Uge1xuICAgIHN1YnRpdGxlID0gcGFyZW50TmFtZVxuICB9XG5cbiAgdG9vbHRpcC52YWx1ZSA9IHtcbiAgICB4OiBwb3MueCxcbiAgICB5OiBwb3MueSxcbiAgICB0aXRsZTogdHlwZUxhYmVsLFxuICAgIHN1YnRpdGxlLFxuICAgIGVycm9yczogcmVsLmlzRXJyb3IgPyBbdCgnc3luY2hyb25pY1N2Zy5yZWxhdGlvbkNvbmZsaWN0V2FybmluZycpXSA6IFtdLFxuICAgIHF1b3RlczogW11cbiAgfVxufVxuXG5mdW5jdGlvbiBvbkhvdmVyRW5kKCk6IHZvaWQge1xuICBob3ZlcmVkTm9kZUlkLnZhbHVlID0gbnVsbFxuICB0b29sdGlwLnZhbHVlID0gbnVsbFxufVxuXG5mdW5jdGlvbiBvbk5vZGVDbGljayhsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBlOiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIGlmIChzdXBwcmVzc05leHRDbGljaykge1xuICAgIHN1cHByZXNzTmV4dENsaWNrID0gZmFsc2VcbiAgICByZXR1cm5cbiAgfVxuICB0b29sdGlwLnZhbHVlID0gbnVsbFxuICBlbWl0KCdub2RlQ2xpY2snLCBsbiwgZSlcbn1cblxuZnVuY3Rpb24gb25Ob2RlRGJsQ2xpY2sobG46IExheW91dENhdGVnb3J5Tm9kZSwgZTogTW91c2VFdmVudCk6IHZvaWQge1xuICB0b29sdGlwLnZhbHVlID0gbnVsbFxuICBlbWl0KCdub2RlRGJsQ2xpY2snLCBsbiwgZSlcbn1cblxuZnVuY3Rpb24gb25Ob2RlTWVudUNsaWNrKGxuOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGU6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgdG9vbHRpcC52YWx1ZSA9IG51bGxcbiAgZW1pdCgnbm9kZU1lbnVDbGljaycsIGxuLCBlKVxufVxuXG5mdW5jdGlvbiBvbk5vZGVDb2xvckNsaWNrKGxuOiBMYXlvdXRDYXRlZ29yeU5vZGUsIGU6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgdG9vbHRpcC52YWx1ZSA9IG51bGxcbiAgZW1pdCgnbm9kZUNvbG9yQ2xpY2snLCBsbiwgZSlcbn1cblxuZnVuY3Rpb24gb25Ob2RlTm90ZUNsaWNrKGxuOiBMYXlvdXRDYXRlZ29yeU5vZGUpOiB2b2lkIHtcbiAgdG9vbHRpcC52YWx1ZSA9IG51bGxcbiAgZW1pdCgnbm9kZU5vdGVDbGljaycsIGxuKVxufVxuXG5mdW5jdGlvbiBvbk5vZGVDb250ZXh0TWVudShsbjogTGF5b3V0Q2F0ZWdvcnlOb2RlLCBlOiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIHRvb2x0aXAudmFsdWUgPSBudWxsXG4gIGVtaXQoJ25vZGVDb250ZXh0TWVudScsIGxuLCBlKVxufVxuXG4vLyAtLS0gSFRNTDUgRXh0ZXJuYWwgRHJhZyAmIERyb3AgKGZyb20gR2VuZXJpYyBzaWRlYmFyLCB0cmFuc2NyaXB0IHNlbGVjdGlvbnMsIGFubm90YXRpb25zLCBkZXNjcmlwdGVtcykgLS0tXG5jb25zdCBBQ0NFUFRFRF9VUE1UX0RSQUdfVFlQRVMgPSBbXG4gICd1cG10L2dlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnknLFxuICAndXBtdC9zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeScsXG4gICd1cG10L2Rlc2NyaXB0ZW0nLFxuICAndXBtdC9hbm5vdGF0aW9uJyxcbiAgJ3VwbXQvc2VsZWN0aW9uJyxcbiAgJ3VwbXQvY29sb3InXG5dXG5cbmNvbnN0IGV4dGVybmFsRHJvcFN0YXRlID0gcmVhY3RpdmUoe1xuICB0YXJnZXROb2RlSWQ6IG51bGwgYXMgc3RyaW5nIHwgbnVsbCxcbiAgb25DYW52YXM6IGZhbHNlXG59KVxuXG5jb25zdCBhY3RpdmVEcm9wVGFyZ2V0SWQgPSBjb21wdXRlZDxzdHJpbmcgfCBudWxsPigoKSA9PiB7XG4gIGlmIChkcmFnU3RhdGUuYWN0aXZlKSByZXR1cm4gZHJhZ1N0YXRlLnRhcmdldElkXG4gIHJldHVybiBleHRlcm5hbERyb3BTdGF0ZS50YXJnZXROb2RlSWRcbn0pXG5cbmZ1bmN0aW9uIGhhc0FjY2VwdGVkRXh0ZXJuYWxEcmFnKGU6IERyYWdFdmVudCk6IGJvb2xlYW4ge1xuICBpZiAoIXByb3BzLmVkaXRhYmxlIHx8ICFlLmRhdGFUcmFuc2ZlcikgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IHR5cGVzID0gQXJyYXkuZnJvbShlLmRhdGFUcmFuc2Zlci50eXBlcylcbiAgcmV0dXJuIHR5cGVzLnNvbWUoKHQpID0+IEFDQ0VQVEVEX1VQTVRfRFJBR19UWVBFUy5pbmNsdWRlcyh0KSlcbn1cblxuZnVuY3Rpb24gb25FeHRlcm5hbERyYWdPdmVyKGU6IERyYWdFdmVudCk6IHZvaWQge1xuICBpZiAoIWhhc0FjY2VwdGVkRXh0ZXJuYWxEcmFnKGUpKSByZXR1cm5cbiAgaWYgKGUuZGF0YVRyYW5zZmVyKSB7XG4gICAgZS5kYXRhVHJhbnNmZXIuZHJvcEVmZmVjdCA9ICdjb3B5J1xuICB9XG4gIGNvbnN0IHB0ID0gY2xpZW50VG9TdmdQb2ludChlLmNsaWVudFgsIGUuY2xpZW50WSlcbiAgY29uc3QgaGl0SWQgPSBsYXlvdXQudmFsdWUubm9kZXMubGVuZ3RoID4gMCA/IGZpbmROb2RlQXRTdmdQb2ludChwdC54LCBwdC55LCAnJykgOiBudWxsXG4gIGV4dGVybmFsRHJvcFN0YXRlLnRhcmdldE5vZGVJZCA9IGhpdElkXG4gIGV4dGVybmFsRHJvcFN0YXRlLm9uQ2FudmFzID0gIWhpdElkXG59XG5cbmZ1bmN0aW9uIG9uRXh0ZXJuYWxEcmFnTGVhdmUoZTogRHJhZ0V2ZW50KTogdm9pZCB7XG4gIGNvbnN0IGVsID0gdmlld3BvcnRSZWYudmFsdWVcbiAgY29uc3QgcmVsYXRlZCA9IGUucmVsYXRlZFRhcmdldCBhcyBOb2RlIHwgbnVsbFxuICBpZiAoZWwgJiYgcmVsYXRlZCAmJiBlbC5jb250YWlucyhyZWxhdGVkKSkgcmV0dXJuXG4gIGV4dGVybmFsRHJvcFN0YXRlLnRhcmdldE5vZGVJZCA9IG51bGxcbiAgZXh0ZXJuYWxEcm9wU3RhdGUub25DYW52YXMgPSBmYWxzZVxufVxuXG5mdW5jdGlvbiBvbkV4dGVybmFsRHJvcChlOiBEcmFnRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgdGFyZ2V0Tm9kZUlkID0gZXh0ZXJuYWxEcm9wU3RhdGUudGFyZ2V0Tm9kZUlkXG4gIGV4dGVybmFsRHJvcFN0YXRlLnRhcmdldE5vZGVJZCA9IG51bGxcbiAgZXh0ZXJuYWxEcm9wU3RhdGUub25DYW52YXMgPSBmYWxzZVxuICBpZiAoIXByb3BzLmVkaXRhYmxlIHx8ICFlLmRhdGFUcmFuc2ZlcikgcmV0dXJuXG5cbiAgY29uc3QgZHQgPSBlLmRhdGFUcmFuc2ZlclxuICBmb3IgKGNvbnN0IGRyYWdUeXBlIG9mIEFycmF5LmZyb20oZHQudHlwZXMpKSB7XG4gICAgaWYgKEFDQ0VQVEVEX1VQTVRfRFJBR19UWVBFUy5pbmNsdWRlcyhkcmFnVHlwZSkpIHtcbiAgICAgIGNvbnN0IHBheWxvYWQgPSBkdC5nZXREYXRhKGRyYWdUeXBlKVxuICAgICAgY29uc3QgaXRlbVR5cGUgPSBkcmFnVHlwZS5yZXBsYWNlKCd1cG10LycsICcnKVxuICAgICAgZW1pdCgnZXh0ZXJuYWxEcm9wJywgeyB0eXBlOiBpdGVtVHlwZSwgcGF5bG9hZCwgdGFyZ2V0Tm9kZUlkIH0pXG4gICAgICBicmVha1xuICAgIH1cbiAgfVxufVxuXG4vKipcbiAqIEVuc3VyZSBhIHNwZWNpZmljIG5vZGUgaXMgdmlzaWJsZSBpbiB0aGUgdmlld3BvcnQgKHBhbm5pbmcgc21vb3RobHkgdG8gY2VudGVyXG4gKiBpdCBpZiBpdCBpcyBjdXJyZW50bHkgY2xpcHBlZCBvciBvZmYtc2NyZWVuKS5cbiAqL1xuZnVuY3Rpb24gZm9jdXNOb2RlKG5vZGVJZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IGxuID0gbGF5b3V0LnZhbHVlLm5vZGVCeUlkW25vZGVJZF1cbiAgaWYgKCFsbikgcmV0dXJuXG4gIGNvbnN0IHBhZCA9IDI4XG4gIGNvbnN0IGZ1bGx5SW5zaWRlID1cbiAgICBsbi54ID49IHZpZXdCb3gueCArIHBhZCAmJlxuICAgIGxuLnggKyBsbi53aWR0aCA8PSB2aWV3Qm94LnggKyB2aWV3Qm94LncgLSBwYWQgJiZcbiAgICBsbi55ID49IHZpZXdCb3gueSArIHBhZCAmJlxuICAgIGxuLnkgKyBsbi5oZWlnaHQgPD0gdmlld0JveC55ICsgdmlld0JveC5oIC0gcGFkXG4gIGlmIChmdWxseUluc2lkZSkgcmV0dXJuXG4gIHZpZXdCb3gueCA9IGxuLnggKyBsbi53aWR0aCAvIDIgLSB2aWV3Qm94LncgLyAyXG4gIHZpZXdCb3gueSA9IGxuLnkgKyBsbi5oZWlnaHQgLyAyIC0gdmlld0JveC5oIC8gMlxufVxuXG5mdW5jdGlvbiBvbkRlc2NyaXB0ZW1DbGljayhkZXNjOiBMYXlvdXREZXNjcmlwdGVtQm94LCBlOiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gIGVtaXQoJ2Rlc2NyaXB0ZW1DbGljaycsIGRlc2MsIGUpXG59XG5cbmZ1bmN0aW9uIG9uUmVsYXRpb25DbGljayhyZWw6IFJlbmRlcmVkUmVsYXRpb24sIGU6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgdG9vbHRpcC52YWx1ZSA9IG51bGxcbiAgZW1pdCgncmVsYXRpb25DbGljaycsIHJlbCwgZSlcbn1cblxuLyoqXG4gKiBTZXJpYWxpemUgYSBjbGVhbiwgc3RhbmRhbG9uZSBTVkcgc3RyaW5nIHdpdGggZW1iZWRkZWQgQ1NTIHN0eWxlcyBhbmQgZnVsbFxuICogYm91bmRpbmctYm94IHZpZXdCb3gsIHJlYWR5IGZvciBkb3dubG9hZCBvciBwdWJsaWNhdGlvbi5cbiAqL1xuZnVuY3Rpb24gZXhwb3J0U3ZnTWFya3VwKCk6IHN0cmluZyB7XG4gIGNvbnN0IGVsID0gc3ZnUmVmLnZhbHVlXG4gIGlmICghZWwpIHJldHVybiAnJ1xuICBjb25zdCBjbG9uZSA9IGVsLmNsb25lTm9kZSh0cnVlKSBhcyBTVkdTVkdFbGVtZW50XG4gIGNsb25lLnNldEF0dHJpYnV0ZSgneG1sbnMnLCAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnKVxuICBjbG9uZS5zZXRBdHRyaWJ1dGUoJ3dpZHRoJywgU3RyaW5nKGxheW91dC52YWx1ZS53aWR0aCkpXG4gIGNsb25lLnNldEF0dHJpYnV0ZSgnaGVpZ2h0JywgU3RyaW5nKGxheW91dC52YWx1ZS5oZWlnaHQpKVxuICBjbG9uZS5zZXRBdHRyaWJ1dGUoJ3ZpZXdCb3gnLCBgMCAwICR7bGF5b3V0LnZhbHVlLndpZHRofSAke2xheW91dC52YWx1ZS5oZWlnaHR9YClcblxuICBjb25zdCBzdHlsZUVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKCdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycsICdzdHlsZScpXG4gIHN0eWxlRWwudGV4dENvbnRlbnQgPSBgXG4gICAgLnNnLWVkZ2UtcGF0aCB7IHN0cm9rZTogIzMzNDE1NTsgc3Ryb2tlLXdpZHRoOiAxLjU7IHN0cm9rZS1saW5lY2FwOiByb3VuZDsgc3Ryb2tlLWxpbmVqb2luOiByb3VuZDsgZmlsbDogbm9uZTsgfVxuICAgIC5zZy1lZGdlLXBhdGguaXMtZGFzaGVkIHsgc3Ryb2tlLWRhc2hhcnJheTogNCAzOyB9XG4gICAgLnNnLXJlbGF0aW9uLmlzLWRlc2NyaXB0ZW0gLnNnLWVkZ2UtcGF0aCB7IHN0cm9rZTogIzY0NzQ4Yjsgc3Ryb2tlLXdpZHRoOiAxLjI1OyB9XG4gICAgLnNnLXJlbGF0aW9uLmlzLWNyb3NzIC5zZy1lZGdlLXBhdGggeyBzdHJva2U6ICNkOTc3MDY7IHN0cm9rZS13aWR0aDogMS4zOyBvcGFjaXR5OiAwLjc1OyB9XG4gICAgLnNnLXJlbGF0aW9uLmlzLWN5Y2xlIC5zZy1lZGdlLXBhdGgsIC5zZy1yZWxhdGlvbi5pcy1lcnJvciAuc2ctZWRnZS1wYXRoIHsgc3Ryb2tlOiAjZGMyNjI2OyBzdHJva2Utd2lkdGg6IDEuNzU7IH1cbiAgICAuc2ctbWFya2VyLWhvbGxvdy1kaWFtb25kLCAuc2ctbWFya2VyLWhvbGxvdy10cmlhbmdsZSB7IGZpbGw6ICNmZmZmZmY7IHN0cm9rZTogIzMzNDE1NTsgc3Ryb2tlLXdpZHRoOiAxLjU7IHN0cm9rZS1saW5lam9pbjogcm91bmQ7IH1cbiAgICAuc2ctbWFya2VyLXNvbGlkLXRyaWFuZ2xlIHsgZmlsbDogIzMzNDE1NTsgc3Ryb2tlOiBub25lOyB9XG4gICAgLnNnLW1hcmtlci1vcGVuLWFycm93IHsgZmlsbDogbm9uZTsgc3Ryb2tlOiAjNjQ3NDhiOyBzdHJva2Utd2lkdGg6IDEuNDsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2UtbGluZWpvaW46IHJvdW5kOyB9XG4gICAgLnNnLXJlbGF0aW9uLmlzLWRlc2NyaXB0ZW0gLnNnLW1hcmtlci1zb2xpZC10cmlhbmdsZSB7IGZpbGw6ICM2NDc0OGI7IH1cbiAgICAuc2ctbm9kZS1yZWN0IHsgZmlsbDogI2ZmZmZmZjsgc3Ryb2tlOiAjNDc1NTY5OyBzdHJva2Utd2lkdGg6IDEuNDsgfVxuICAgIC5zZy1jYXRlZ29yeS1ub2RlLmlzLWVycm9yIC5zZy1ub2RlLXJlY3QgeyBzdHJva2U6ICNkYzI2MjY7IHN0cm9rZS13aWR0aDogMjsgfVxuICAgIC5zZy1ub2RlLXRleHQgeyBmb250LWZhbWlseTogLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWY7IGZvbnQtc2l6ZTogMTIuNXB4OyBmb250LXdlaWdodDogNTAwOyBmaWxsOiAjMGYxNzJhOyB9XG4gICAgLnNnLWNhdGVnb3J5LW5vZGUuaXMtcm9vdCAuc2ctbm9kZS10ZXh0IHsgZm9udC13ZWlnaHQ6IDYwMDsgfVxuICAgIC5zZy1kZXNjLXJlY3QgeyBmaWxsOiAjZjhmYWZjOyBzdHJva2U6ICM5NGEzYjg7IHN0cm9rZS13aWR0aDogMTsgc3Ryb2tlLWRhc2hhcnJheTogMyAyOyB9XG4gICAgLnNnLWRlc2MtdGV4dCB7IGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjsgZm9udC1zaXplOiAxMXB4OyBmb250LXN0eWxlOiBpdGFsaWM7IGZpbGw6ICMxZTI5M2I7IH1cbiAgICAuc2ctZGVzYy1xdW90ZS1wYXRoIHsgZmlsbDogIzY0NzQ4YjsgfVxuICAgIC5zZy1sYWJlbC1waWxsIHsgZmlsbDogI2Y4ZmFmYzsgc3Ryb2tlOiAjY2JkNWUxOyBzdHJva2Utd2lkdGg6IDE7IH1cbiAgICAuc2ctbGFiZWwtdGV4dCB7IGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmOyBmb250LXNpemU6IDEwcHg7IGZpbGw6ICM0NzU1Njk7IH1cbiAgICAuc2ctZGVzYy1iYWRnZS1iZyB7IGZpbGw6ICNlMmU4ZjA7IHN0cm9rZTogIzk0YTNiODsgc3Ryb2tlLXdpZHRoOiAwLjg7IH1cbiAgICAuc2ctYmFkZ2UtdGV4dCB7IGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmOyBmb250LXNpemU6IDlweDsgZm9udC13ZWlnaHQ6IDYwMDsgZmlsbDogIzMzNDE1NTsgfVxuICAgIC5zZy1pbnN0LWJhZGdlLWJnIHsgZmlsbDogI2RiZWFmZTsgc3Ryb2tlOiAjNjBhNWZhOyBzdHJva2Utd2lkdGg6IDAuODsgfVxuICAgIC5zZy1pbnN0LWJhZGdlLXRleHQgeyBmb250LWZhbWlseTogc2Fucy1zZXJpZjsgZm9udC1zaXplOiA5cHg7IGZvbnQtd2VpZ2h0OiA3MDA7IGZpbGw6ICMxZTQwYWY7IH1cbiAgICAuc2ctcy1ib3gtc3BlY2lmaWMgeyBmaWxsOiAjZmZmZmZmOyBzdHJva2U6ICMzMzQxNTU7IHN0cm9rZS13aWR0aDogMS4yOyB9XG4gICAgLnNnLXMtYm94LWdlbmVyaWMgeyBmaWxsOiAjMzM0MTU1OyBzdHJva2U6ICMzMzQxNTU7IHN0cm9rZS13aWR0aDogMTsgfVxuICAgIC5zZy1zLWxldHRlci1zcGVjaWZpYyB7IGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmOyBmb250LXNpemU6IDguNXB4OyBmb250LXdlaWdodDogNzAwOyBmaWxsOiAjMzM0MTU1OyB9XG4gICAgLnNnLXMtbGV0dGVyLWdlbmVyaWMgeyBmb250LWZhbWlseTogc2Fucy1zZXJpZjsgZm9udC1zaXplOiA4LjVweDsgZm9udC13ZWlnaHQ6IDcwMDsgZmlsbDogI2ZmZmZmZjsgfVxuICAgIC5zZy1jb21tZW50LWljb24tcGF0aCB7IGZpbGw6ICM0NzU1Njk7IH1cbiAgICAuc2ctY29sbGFwc2UtYnRuLCAuc2ctbWVudS1idG4sIC5zZy1icnVzaC1idG4sIC5zZy1ub3RlLWluZGljYXRvci5pcy1lbXB0eS1ub3RlLCAuc2ctZHJhZy1naG9zdCB7IGRpc3BsYXk6IG5vbmU7IH1cbiAgYFxuICBjbG9uZS5pbnNlcnRCZWZvcmUoc3R5bGVFbCwgY2xvbmUuZmlyc3RDaGlsZClcbiAgcmV0dXJuIG5ldyBYTUxTZXJpYWxpemVyKCkuc2VyaWFsaXplVG9TdHJpbmcoY2xvbmUpXG59XG5cbmRlZmluZUV4cG9zZSh7XG4gIGZpdFRvVmlldyxcbiAgcmVzZXRab29tLFxuICBleHBhbmRBbGwsXG4gIGNvbGxhcHNlQWxsLFxuICBmb2N1c05vZGUsXG4gIGV4cG9ydFN2Z01hcmt1cFxufSlcblxuLy8gQXV0by1maXQgd2hlbiBncmFwaCBkYXRhIG9yIG9yaWVudGF0aW9uIGNoYW5nZXNcbndhdGNoKFxuICAoKSA9PiBbcHJvcHMuZGF0YSwgcHJvcHMub3JpZW50YXRpb24sIHByb3BzLmRlc2NyaXB0ZW1zTW9kZSwgcHJvcHMudmVydGljYWxEZXNjcmlwdGVtcywgcHJvcHMuY29tcGFjdF0sXG4gICgpID0+IHtcbiAgICB2b2lkIG5leHRUaWNrKCgpID0+IGZpdFRvVmlldygpKVxuICB9XG4pXG5cbndhdGNoKFxuICAoKSA9PiBwcm9wcy5kYXRhLFxuICAoKSA9PiB7XG4gICAgY29sbGFwc2VkSWRzLnZhbHVlID0gbmV3IFNldCgpXG4gICAgaG92ZXJlZE5vZGVJZC52YWx1ZSA9IG51bGxcbiAgICB0b29sdGlwLnZhbHVlID0gbnVsbFxuICB9XG4pXG5cbm9uQmVmb3JlVW5tb3VudCgoKSA9PiB7XG4gIGRldGFjaERyYWdXaW5kb3dMaXN0ZW5lcnMoKVxuICBob3ZlcmVkTm9kZUlkLnZhbHVlID0gbnVsbFxuICB0b29sdGlwLnZhbHVlID0gbnVsbFxufSlcblxub25Nb3VudGVkKCgpID0+IHtcbiAgdm9pZCBuZXh0VGljaygoKSA9PiBmaXRUb1ZpZXcoKSlcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5zeW5jaHJvbmljLXN2Zy12aWV3cG9ydCB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgbWluLWhlaWdodDogMzYwcHg7XG4gIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgMXB4IDFweCwgI2UyZThmMCAxcHgsIHRyYW5zcGFyZW50IDApIDAgMCAvIDIwcHggMjBweCwgI2ZmZmZmZjtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgY3Vyc29yOiBncmFiO1xuICB1c2VyLXNlbGVjdDogbm9uZTtcbn1cblxuLnN5bmNocm9uaWMtc3ZnLXZpZXdwb3J0LmlzLXBhbm5pbmcge1xuICBjdXJzb3I6IGdyYWJiaW5nO1xufVxuXG4uc3luY2hyb25pYy1zdmctdmlld3BvcnQuaXMtZXh0ZXJuYWwtZHJvcC1jYW52YXMge1xuICBvdXRsaW5lOiAycHggZGFzaGVkICMyNTYzZWI7XG4gIG91dGxpbmUtb2Zmc2V0OiAtNHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZWZmNmZmO1xufVxuXG4uc2ctY2FudmFzIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5zZy1kcmFnLWdob3N0IHtcbiAgcG9pbnRlci1ldmVudHM6IG5vbmU7XG4gIGZpbHRlcjogZHJvcC1zaGFkb3coMCA2cHggMTRweCByZ2JhKDE1LCAyMywgNDIsIDAuMjIpKTtcbn1cblxuLnNnLWdob3N0LXJlY3Qge1xuICBmaWxsOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTQpO1xuICBzdHJva2U6ICMyNTYzZWI7XG4gIHN0cm9rZS13aWR0aDogMS44O1xufVxuXG4uc2ctZ2hvc3QtcmVjdC5pcy1uZXctcm9vdCB7XG4gIGZpbGw6IHJnYmEoMjM2LCAyNTMsIDI0NSwgMC45Nik7XG4gIHN0cm9rZTogIzA1OTY2OTtcbiAgc3Ryb2tlLXdpZHRoOiAyO1xufVxuXG4uc2ctZ2hvc3Qtcy1ib3gge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICMyNTYzZWI7XG4gIHN0cm9rZS13aWR0aDogMS4yO1xufVxuXG4uc2ctZ2hvc3Qtcy1sZXR0ZXIge1xuICBmb250LWZhbWlseTogLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWY7XG4gIGZvbnQtc2l6ZTogOC41cHg7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGZpbGw6ICMyNTYzZWI7XG59XG5cbi5zZy1naG9zdC10ZXh0IHtcbiAgZm9udC1mYW1pbHk6IC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmO1xuICBmb250LXNpemU6IDEycHg7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGZpbGw6ICMwZjE3MmE7XG59XG5cbi5zZy1uZXctcm9vdC1waWxsIHtcbiAgZmlsbDogIzA1OTY2OTtcbn1cblxuLnNnLW5ldy1yb290LXRleHQge1xuICBmb250LWZhbWlseTogLWFwcGxlLXN5c3RlbSwgQmxpbmtNYWNTeXN0ZW1Gb250LCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWY7XG4gIGZvbnQtc2l6ZTogMTBweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogI2ZmZmZmZjtcbn1cblxuLnNnLWVtcHR5LXN0YXRlIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBpbnNldDogMDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi5zZy1mbG9hdGluZy1jb250cm9scyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAxMHB4O1xuICBsZWZ0OiAxMHB4O1xuICB6LWluZGV4OiAyMDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAycHg7XG4gIHBhZGRpbmc6IDZweCA0cHg7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45NCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjYmQ1ZTE7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMTUsIDIzLCA0MiwgMC4wOCk7XG59XG5cbi5zZy1sZWdlbmQge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGxlZnQ6IDEycHg7XG4gIGJvdHRvbTogMTJweDtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEycHg7XG4gIHBhZGRpbmc6IDVweCAxMHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTQpO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2JkNWUxO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgY29sb3I6ICMzMzQxNTU7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDE1LCAyMywgNDIsIDAuMDYpO1xufVxuXG4uc2ctbGVnZW5kLWl0ZW0ge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA1cHg7XG59XG5cbi5zZy1mbG9hdGluZy10b29sdGlwIHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICB6LWluZGV4OiA5OTk5O1xuICBtYXgtd2lkdGg6IDMwMHB4O1xuICBwYWRkaW5nOiA4cHggMTBweDtcbiAgYmFja2dyb3VuZDogcmdiYSgxNSwgMjMsIDQyLCAwLjk2KTtcbiAgY29sb3I6ICNmOGZhZmM7XG4gIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgZm9udC1zaXplOiAxMS41cHg7XG4gIGxpbmUtaGVpZ2h0OiAxLjQ7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICBib3gtc2hhZG93OiAwIDZweCAyMHB4IHJnYmEoMTUsIDIzLCA0MiwgMC4yOCk7XG59XG5cbi5zZy10dC10aXRsZSB7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cblxuLnNnLXR0LXN1YiB7XG4gIGNvbG9yOiAjOTRhM2I4O1xuICBmb250LXNpemU6IDEwLjVweDtcbiAgbWFyZ2luLXRvcDogMnB4O1xufVxuXG4uc2ctdHQtZXJyb3JzIHtcbiAgbWFyZ2luLXRvcDogNXB4O1xuICBjb2xvcjogI2ZjYTVhNTtcbiAgZm9udC1zaXplOiAxMXB4O1xufVxuXG4uc2ctdHQtcXVvdGVzIHtcbiAgbWFyZ2luLXRvcDogNnB4O1xuICBwYWRkaW5nLXRvcDogNXB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgxNDgsIDE2MywgMTg0LCAwLjI1KTtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiA0cHg7XG59XG5cbi5zZy10dC1xdW90ZSB7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgY29sb3I6ICNlMmU4ZjA7XG59XG5cbi5zZy10dC1tb3JlIHtcbiAgY29sb3I6ICM5NGEzYjg7XG4gIGZvbnQtc2l6ZTogMTAuNXB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfaG9pc3RlZF8xIiwiX29wZW5CbG9jayIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl9ub3JtYWxpemVDbGFzcyIsIl93aXRoTW9kaWZpZXJzIiwiX2hvaXN0ZWRfMyIsIl9ob2lzdGVkXzQiLCJfaG9pc3RlZF81IiwiX2hvaXN0ZWRfNiIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfaG9pc3RlZF83IiwiX3RvRGlzcGxheVN0cmluZyIsIl9ob2lzdGVkXzkiLCJfaG9pc3RlZF8xOCIsIl9ob2lzdGVkXzEwIiwiX25vcm1hbGl6ZVN0eWxlIiwiX2hvaXN0ZWRfMTIiLCJfaG9pc3RlZF8xMyIsIl9ob2lzdGVkXzE1IiwiX2hvaXN0ZWRfMTkiLCJfaG9pc3RlZF8yMCIsIl9ob2lzdGVkXzIzIiwiX2hvaXN0ZWRfMjIiLCJfY3JlYXRlQ29tbWVudFZOb2RlIiwiX2hvaXN0ZWRfMjQiLCJ0IiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZUJsb2NrIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl9UZWxlcG9ydCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUEwR0EsVUFBTSxPQUFPOzs7Ozs7QUFwR1IsTUFBQUEsZUFBQSxFQUFBLE9BQU0saUJBQUE7Ozs7Ozs7Ozs7QUFBVCxTQUFBQyxVQUFBLEdBQUFDLG1CQXNGSSxLQXRGSkYsY0FzRkk7QUFBQSxLQUFBQyxVQUFBLElBQUEsR0FyRkZDLG1CQW9GSUMsVUFBQSxNQUFBQyxXQW5GWSxPQUFBLFdBQVMsQ0FBaEIsUUFBRzswQkFEWkYsbUJBb0ZJLEtBQUE7QUFBQSxRQWxGRCxLQUFLLElBQUk7QUFBQSxRQUNWLE9BQUtHLGdCQUFDLGVBQWE7QUFBQSxVQUFBLGlCQUNnQixJQUFJLFNBQUk7QUFBQSxVQUFBLFlBQXVDLElBQUksU0FBSTtBQUFBLFVBQUEsWUFBa0MsSUFBSSxTQUFJO0FBQUEsVUFBQSxZQUFrQyxJQUFJO0FBQUEsVUFBQSxjQUErQixJQUFJO0FBQUEsUUFBQSxDQUFBLENBQUE7QUFBQSxRQU81TSxTQUFLQyxjQUFBLENBQUEsV0FBTyxPQUFBLEtBQUksaUJBQWtCLEtBQUssTUFBTSxHQUFBLENBQUEsTUFBQSxDQUFBO0FBQUEsUUFDN0MsZUFBV0EsY0FBQSxDQUFBLFdBQWUsT0FBQSxLQUFJLGlCQUFrQixLQUFLLE1BQU0sR0FBQSxDQUFBLFdBQUEsTUFBQSxDQUFBO0FBQUEsUUFDM0QsY0FBVSxzQ0FBRSxPQUFBLEtBQUksVUFBQTtBQUFBLE1BQUEsR0FBQTtBQUFBLFNBR2pCTCxVQUFBLElBQUEsR0FBQUMsbUJBUUVDLFVBQUEsTUFBQUMsV0FQb0IsSUFBSSxPQUFLLENBQXJCLEdBQUcsU0FBSTs4QkFEakJGLG1CQVFFLFFBQUE7QUFBQSxZQU5DLEtBQUcsR0FBSyxJQUFJLEVBQUUsUUFBUSxJQUFJO0FBQUEsWUFDMUI7QUFBQSxZQUNELE9BQU07QUFBQSxZQUNOLE1BQUs7QUFBQSxZQUNKLGNBQVUsQ0FBQSxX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
