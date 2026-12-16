import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { a4 as defineComponent, u as useProjectStore, e as computed, r as ref, by as timestampAdd, a5 as _export_sfc, az as resolveComponent, aa as createElementBlock, a7 as openBlock, au as createBaseVNode, af as createVNode, a6 as createBlock, a9 as createCommentVNode, $ as QIcon, ak as toDisplayString, a8 as withCtx, aj as createTextVNode, W as QBtn, b3 as QSeparator, ag as Fragment, bz as QCheckbox } from "./index-Df3EhI8O.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
import { Q as QSelect } from "./QSelect-B5I4aG_s.js";
import { a as QItem, b as QItemSection } from "./QMenu-BwrWUEip.js";
import { Q as QBtnToggle } from "./QBtnToggle-Ckoa0nwg.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { e as exportFile } from "./export-file-lpTZqdHO.js";
import { u as useSharedGenericGraphs } from "./useSharedGenericGraphs-QJcwFXqg.js";
import { b as buildGraphFromGenericGraphs } from "./adapters-CPycJn6F.js";
import { S as SynchronicSvgGraph } from "./SynchronicSvgGraph-Bmp4FW2K.js";
import "./QChip-CgljVNog.js";
import "./QItemLabel-CyzrZWeI.js";
import "./rtl-DDpZOXNn.js";
import "./format-uFo9bUB2.js";
import "./position-engine-BQ4QwRW5.js";
import "./QBtnGroup-DcHLDA4o.js";
import "./edgeGeometry-KVg5GaZ2.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "GenericSynchronicGraphView"
  },
  __name: "GenericSynchronicGraphView",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const { t } = useDiachronicI18n();
    const store = useProjectStore();
    const projectIdRef = computed(() => props.projectId);
    const genericGraphs = useSharedGenericGraphs(projectIdRef);
    const notation = ref("uml");
    const orientation = ref("horizontal");
    const descriptemsMode = ref("none");
    const shortenDescriptems = ref(true);
    const verticalDescriptems = ref(false);
    const directEdgeStyle = ref("straight");
    const hideSingletons = ref(false);
    const compact = ref(false);
    const rootFilterName = ref(null);
    const jumpTargetId = ref(null);
    const selectedNodeId = ref(null);
    const focusedNodeId = ref(null);
    const categoryFilterQuery = ref("");
    const graphRef = ref(null);
    const descriptemsBySscId = computed(() => {
      if (descriptemsMode.value === "none") return void 0;
      const map = {};
      for (const d of store.getDescriptemsByProject(props.projectId)) {
        const parentId = d.justification?.parentId;
        if (!parentId) continue;
        if (!map[parentId]) {
          map[parentId] = [];
        }
        map[parentId].push(d);
      }
      return map;
    });
    const projectName = computed(() => store.getProject(props.projectId)?.name ?? "synchronic-graph");
    const graphData = computed(() => {
      const opts = {
        title: projectName.value,
        hideSingletons: hideSingletons.value,
        rootFilterName: rootFilterName.value
      };
      if (descriptemsBySscId.value) {
        opts.descriptemsBySscId = descriptemsBySscId.value;
      }
      return buildGraphFromGenericGraphs(genericGraphs.value, opts);
    });
    const rootCount = computed(() => graphData.value.rootIds.length);
    const rootFilterOptions = computed(() => {
      const allEntries = Object.values(genericGraphs.value.byName ?? {});
      const childSet = /* @__PURE__ */ new Set();
      for (const gc of allEntries) {
        for (const ch of gc.childrenNames ?? []) {
          childSet.add(ch);
        }
      }
      const roots = allEntries.filter((gc) => gc.isRoot || !childSet.has(gc.name)).sort((a, b) => a.name.localeCompare(b.name));
      return roots.map((gc) => ({
        label: `${gc.name} (${gc.instances?.length ?? 0})`,
        value: gc.name
      }));
    });
    const allCategoryOptions = computed(
      () => [...graphData.value.nodes].sort((a, b) => a.name.localeCompare(b.name)).map((n) => ({
        label: n.instanceCount ? `${n.name} (${n.instanceCount})` : n.name,
        value: n.id
      }))
    );
    const filteredCategoryOptions = computed(() => {
      const q = categoryFilterQuery.value.trim().toLowerCase();
      if (!q) return allCategoryOptions.value.slice(0, 80);
      return allCategoryOptions.value.filter((opt) => opt.label.toLowerCase().includes(q)).slice(0, 80);
    });
    function onFilterCategories(val, update) {
      update(() => {
        categoryFilterQuery.value = val;
      });
    }
    function onJumpToCategory(nodeId) {
      if (!nodeId) {
        focusedNodeId.value = null;
        return;
      }
      selectedNodeId.value = nodeId;
      focusedNodeId.value = nodeId;
      graphRef.value?.focusNode(nodeId);
    }
    function onNodeClick(node) {
      selectedNodeId.value = node.id;
      focusedNodeId.value = node.id;
    }
    function onExportSvg() {
      const markup = graphRef.value?.exportSvgMarkup();
      if (!markup) return;
      const safeName = projectName.value.replace(/[^a-zA-Z0-9_-]+/g, "_");
      exportFile(timestampAdd(`${safeName}_synchronic_graph.svg`), markup, "image/svg+xml");
    }
    const __returned__ = { props, t, store, projectIdRef, genericGraphs, notation, orientation, descriptemsMode, shortenDescriptems, verticalDescriptems, directEdgeStyle, hideSingletons, compact, rootFilterName, jumpTargetId, selectedNodeId, focusedNodeId, categoryFilterQuery, graphRef, descriptemsBySscId, projectName, graphData, rootCount, rootFilterOptions, allCategoryOptions, filteredCategoryOptions, onFilterCategories, onJumpToCategory, onNodeClick, onExportSvg, SynchronicSvgGraph };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "generic-synchronic-graph-view" };
const _hoisted_2 = { class: "gsg-header" };
const _hoisted_3 = { class: "gsg-header-left" };
const _hoisted_4 = { class: "gsg-title" };
const _hoisted_5 = { class: "gsg-organizer-hint" };
const _hoisted_6 = { class: "gsg-header-right" };
const _hoisted_7 = { class: "gsg-toolbar" };
const _hoisted_8 = { class: "gsg-control-group" };
const _hoisted_9 = { class: "gsg-control-label" };
const _hoisted_10 = { class: "gsg-control-group" };
const _hoisted_11 = { class: "gsg-control-label" };
const _hoisted_12 = { class: "gsg-control-group" };
const _hoisted_13 = { class: "gsg-control-label" };
const _hoisted_14 = { class: "gsg-control-group" };
const _hoisted_15 = { class: "gsg-control-label" };
const _hoisted_16 = { class: "gsg-canvas" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("div", _hoisted_3, [
        createVNode(QIcon, {
          name: "mdi-graph",
          size: "22px",
          color: "primary"
        }),
        createBaseVNode("span", _hoisted_4, toDisplayString($setup.t("diachronicViews.genericSynchronicGraph.title")), 1),
        createVNode(QBadge, {
          color: "grey-3",
          "text-color": "grey-9",
          class: "gsg-stat-badge"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($setup.t("synchronicSvg.statsSummary", { nodes: $setup.graphData.nodes.length, edges: $setup.graphData.edges.length })), 1)
          ]),
          _: 1
        }),
        $setup.rootCount > 0 ? (openBlock(), createBlock(QBadge, {
          key: 0,
          color: "blue-grey-1",
          "text-color": "blue-grey-9",
          class: "gsg-stat-badge"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($setup.t("diachronicViews.genericSynchronicGraph.rootsCount", { count: $setup.rootCount })), 1)
          ]),
          _: 1
        })) : createCommentVNode("", true),
        $setup.genericGraphs.errorCount > 0 ? (openBlock(), createBlock(QBadge, {
          key: 1,
          color: "red-1",
          "text-color": "red-9",
          class: "gsg-stat-badge"
        }, {
          default: withCtx(() => [
            createVNode(QIcon, {
              name: "mdi-alert-circle-outline",
              size: "13px",
              class: "q-mr-xs"
            }),
            createTextVNode(" " + toDisplayString($setup.t("diachronicViews.genericSynchronicGraph.errorsCount", { count: $setup.genericGraphs.errorCount })), 1)
          ]),
          _: 1
        })) : createCommentVNode("", true),
        createBaseVNode("span", _hoisted_5, [
          createTextVNode(toDisplayString($setup.t("diachronicViews.genericSynchronicGraph.fixIssuesHint")) + " ", 1),
          createVNode(_component_router_link, {
            to: `/synchronic-organizer/${$props.projectId}`,
            class: "gsg-organizer-link"
          }, {
            default: withCtx(() => [
              createVNode(QIcon, {
                name: "mdi-file-tree-outline",
                size: "14px",
                class: "q-mr-xs"
              }),
              createTextVNode(toDisplayString($setup.t("diachronicViews.genericSynchronicGraph.organizerLink")), 1)
            ]),
            _: 1
          }, 8, ["to"])
        ])
      ]),
      createBaseVNode("div", _hoisted_6, [
        createVNode(QSelect, {
          modelValue: $setup.rootFilterName,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.rootFilterName = $event),
          options: $setup.rootFilterOptions,
          label: $setup.t("synchronicSvg.rootFilterLabel"),
          dense: "",
          outlined: "",
          clearable: "",
          "emit-value": "",
          "map-options": "",
          "options-dense": "",
          class: "gsg-select gsg-root-select"
        }, null, 8, ["modelValue", "options", "label"]),
        createVNode(QSelect, {
          modelValue: $setup.jumpTargetId,
          "onUpdate:modelValue": [
            _cache[1] || (_cache[1] = ($event) => $setup.jumpTargetId = $event),
            $setup.onJumpToCategory
          ],
          options: $setup.filteredCategoryOptions,
          label: $setup.t("diachronicViews.genericSynchronicGraph.jumpToCategory"),
          dense: "",
          outlined: "",
          clearable: "",
          "use-input": "",
          "input-debounce": "100",
          "emit-value": "",
          "map-options": "",
          "options-dense": "",
          class: "gsg-select gsg-jump-select",
          onFilter: $setup.onFilterCategories
        }, {
          prepend: withCtx(() => [
            createVNode(QIcon, {
              name: "mdi-magnify",
              size: "16px"
            })
          ]),
          "no-option": withCtx(() => [
            createVNode(QItem, null, {
              default: withCtx(() => [
                createVNode(QItemSection, { class: "text-grey text-caption" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.t("synchronicSvg.noTreeMatches")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue", "options", "label"]),
        createVNode(QBtn, {
          flat: "",
          dense: "",
          "no-caps": "",
          size: "sm",
          icon: "mdi-download-outline",
          label: $setup.t("synchronicSvg.exportSvg"),
          color: "primary",
          disable: $setup.graphData.nodes.length === 0,
          onClick: $setup.onExportSvg
        }, null, 8, ["label", "disable"])
      ])
    ]),
    createBaseVNode("div", _hoisted_7, [
      createBaseVNode("div", _hoisted_8, [
        createBaseVNode("span", _hoisted_9, toDisplayString($setup.t("synchronicSvg.notationLabel")), 1),
        createVNode(QBtnToggle, {
          modelValue: $setup.notation,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.notation = $event),
          dense: "",
          "no-caps": "",
          unelevated: "",
          size: "sm",
          "toggle-color": "primary",
          color: "grey-2",
          "text-color": "grey-9",
          options: [
            { label: $setup.t("synchronicSvg.notationUml"), value: "uml" },
            { label: $setup.t("synchronicSvg.notationHistoric"), value: "historic" }
          ]
        }, null, 8, ["modelValue", "options"])
      ]),
      createVNode(QSeparator, {
        vertical: "",
        inset: "",
        class: "q-mx-xs"
      }),
      createBaseVNode("div", _hoisted_10, [
        createBaseVNode("span", _hoisted_11, toDisplayString($setup.t("synchronicSvg.orientationLabel")), 1),
        createVNode(QBtnToggle, {
          modelValue: $setup.orientation,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.orientation = $event),
          dense: "",
          "no-caps": "",
          unelevated: "",
          size: "sm",
          "toggle-color": "primary",
          color: "grey-2",
          "text-color": "grey-9",
          options: [
            { label: $setup.t("synchronicSvg.horizontal"), value: "horizontal", icon: "mdi-arrow-right" },
            { label: $setup.t("synchronicSvg.vertical"), value: "vertical", icon: "mdi-arrow-down" }
          ]
        }, null, 8, ["modelValue", "options"])
      ]),
      createVNode(QSeparator, {
        vertical: "",
        inset: "",
        class: "q-mx-xs"
      }),
      createBaseVNode("div", _hoisted_12, [
        createBaseVNode("span", _hoisted_13, toDisplayString($setup.t("synchronicSvg.descriptemsLabel")), 1),
        createVNode(QBtnToggle, {
          modelValue: $setup.descriptemsMode,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.descriptemsMode = $event),
          dense: "",
          "no-caps": "",
          unelevated: "",
          size: "sm",
          "toggle-color": "primary",
          color: "grey-2",
          "text-color": "grey-9",
          options: [
            { label: $setup.t("synchronicSvg.descNone"), value: "none" },
            { label: $setup.t("synchronicSvg.descLeaves"), value: "leaves" },
            { label: $setup.t("synchronicSvg.descAll"), value: "all" }
          ]
        }, null, 8, ["modelValue", "options"])
      ]),
      $setup.descriptemsMode !== "none" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createVNode(QCheckbox, {
          modelValue: $setup.shortenDescriptems,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.shortenDescriptems = $event),
          dense: "",
          size: "sm",
          label: $setup.t("synchronicSvg.shorten"),
          class: "gsg-checkbox"
        }, null, 8, ["modelValue", "label"]),
        createVNode(QCheckbox, {
          modelValue: $setup.verticalDescriptems,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.verticalDescriptems = $event),
          dense: "",
          size: "sm",
          label: $setup.t("synchronicSvg.verticalDescriptemsShort"),
          class: "gsg-checkbox"
        }, null, 8, ["modelValue", "label"])
      ], 64)) : createCommentVNode("", true),
      $setup.notation === "historic" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
        createVNode(QSeparator, {
          vertical: "",
          inset: "",
          class: "q-mx-xs"
        }),
        createBaseVNode("div", _hoisted_14, [
          createBaseVNode("span", _hoisted_15, toDisplayString($setup.t("synchronicSvg.directEdgesLabel")), 1),
          createVNode(QBtnToggle, {
            modelValue: $setup.directEdgeStyle,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.directEdgeStyle = $event),
            dense: "",
            "no-caps": "",
            unelevated: "",
            size: "sm",
            "toggle-color": "primary",
            color: "grey-2",
            "text-color": "grey-9",
            options: [
              { label: $setup.t("synchronicSvg.straight"), value: "straight" },
              { label: $setup.t("synchronicSvg.curved"), value: "curved" }
            ]
          }, null, 8, ["modelValue", "options"])
        ])
      ], 64)) : createCommentVNode("", true),
      createVNode(QSeparator, {
        vertical: "",
        inset: "",
        class: "q-mx-xs"
      }),
      createVNode(QCheckbox, {
        modelValue: $setup.hideSingletons,
        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.hideSingletons = $event),
        dense: "",
        size: "sm",
        label: $setup.t("synchronicSvg.hideSingletons"),
        class: "gsg-checkbox"
      }, null, 8, ["modelValue", "label"]),
      createVNode(QCheckbox, {
        modelValue: $setup.compact,
        "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.compact = $event),
        dense: "",
        size: "sm",
        label: $setup.t("synchronicSvg.compact"),
        class: "gsg-checkbox"
      }, null, 8, ["modelValue", "label"])
    ]),
    createBaseVNode("div", _hoisted_16, [
      createVNode($setup["SynchronicSvgGraph"], {
        ref: "graphRef",
        data: $setup.graphData,
        notation: $setup.notation,
        orientation: $setup.orientation,
        "descriptems-mode": $setup.descriptemsMode,
        "shorten-descriptems": $setup.shortenDescriptems,
        "vertical-descriptems": $setup.verticalDescriptems,
        "direct-edge-style": $setup.directEdgeStyle,
        compact: $setup.compact,
        "selected-node-id": $setup.selectedNodeId,
        "focused-node-id": $setup.focusedNodeId,
        "show-controls": true,
        "show-legend": true,
        "empty-label": $setup.t("synchronicSvg.emptyGraph"),
        onNodeClick: $setup.onNodeClick
      }, null, 8, ["data", "notation", "orientation", "descriptems-mode", "shorten-descriptems", "vertical-descriptems", "direct-edge-style", "compact", "selected-node-id", "focused-node-id", "empty-label"])
    ])
  ]);
}
const GenericSynchronicGraphView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-4e866a25"], ["__file", "GenericSynchronicGraphView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "GenericSynchronicGraphPage"
  },
  __name: "GenericSynchronicGraphPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const __returned__ = { props, store, project, GenericSynchronicGraphView };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "fit" }, {
    default: withCtx(() => [
      $setup.project ? (openBlock(), createBlock($setup["GenericSynchronicGraphView"], {
        key: 0,
        "project-id": $props.projectId
      }, null, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const GenericSynchronicGraphPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "GenericSynchronicGraphPage.vue"]]);
export {
  GenericSynchronicGraphPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiR2VuZXJpY1N5bmNocm9uaWNHcmFwaFBhZ2UtRGVkSEhOcXkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvR2VuZXJpY1N5bmNocm9uaWNHcmFwaFZpZXcudnVlIiwiLi4vLi4vLi4vc3JjL3BhZ2VzL0dlbmVyaWNTeW5jaHJvbmljR3JhcGhQYWdlLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJnZW5lcmljLXN5bmNocm9uaWMtZ3JhcGgtdmlld1wiPlxuICAgIDwhLS0gVG9wIGhlYWRlciBiYXIgLS0+XG4gICAgPGRpdiBjbGFzcz1cImdzZy1oZWFkZXJcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJnc2ctaGVhZGVyLWxlZnRcIj5cbiAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWdyYXBoXCIgc2l6ZT1cIjIycHhcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImdzZy10aXRsZVwiPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5nZW5lcmljU3luY2hyb25pY0dyYXBoLnRpdGxlJykgfX08L3NwYW4+XG4gICAgICAgIDxxLWJhZGdlIGNvbG9yPVwiZ3JleS0zXCIgdGV4dC1jb2xvcj1cImdyZXktOVwiIGNsYXNzPVwiZ3NnLXN0YXQtYmFkZ2VcIj5cbiAgICAgICAgICB7eyB0KCdzeW5jaHJvbmljU3ZnLnN0YXRzU3VtbWFyeScsIHsgbm9kZXM6IGdyYXBoRGF0YS5ub2Rlcy5sZW5ndGgsIGVkZ2VzOiBncmFwaERhdGEuZWRnZXMubGVuZ3RoIH0pIH19XG4gICAgICAgIDwvcS1iYWRnZT5cbiAgICAgICAgPHEtYmFkZ2VcbiAgICAgICAgICB2LWlmPVwicm9vdENvdW50ID4gMFwiXG4gICAgICAgICAgY29sb3I9XCJibHVlLWdyZXktMVwiXG4gICAgICAgICAgdGV4dC1jb2xvcj1cImJsdWUtZ3JleS05XCJcbiAgICAgICAgICBjbGFzcz1cImdzZy1zdGF0LWJhZGdlXCJcbiAgICAgICAgPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5nZW5lcmljU3luY2hyb25pY0dyYXBoLnJvb3RzQ291bnQnLCB7IGNvdW50OiByb290Q291bnQgfSkgfX1cbiAgICAgICAgPC9xLWJhZGdlPlxuICAgICAgICA8cS1iYWRnZVxuICAgICAgICAgIHYtaWY9XCJnZW5lcmljR3JhcGhzLmVycm9yQ291bnQgPiAwXCJcbiAgICAgICAgICBjb2xvcj1cInJlZC0xXCJcbiAgICAgICAgICB0ZXh0LWNvbG9yPVwicmVkLTlcIlxuICAgICAgICAgIGNsYXNzPVwiZ3NnLXN0YXQtYmFkZ2VcIlxuICAgICAgICA+XG4gICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWFsZXJ0LWNpcmNsZS1vdXRsaW5lXCIgc2l6ZT1cIjEzcHhcIiBjbGFzcz1cInEtbXIteHNcIiAvPlxuICAgICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5nZW5lcmljU3luY2hyb25pY0dyYXBoLmVycm9yc0NvdW50JywgeyBjb3VudDogZ2VuZXJpY0dyYXBocy5lcnJvckNvdW50IH0pIH19XG4gICAgICAgIDwvcS1iYWRnZT5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJnc2ctb3JnYW5pemVyLWhpbnRcIj5cbiAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuZ2VuZXJpY1N5bmNocm9uaWNHcmFwaC5maXhJc3N1ZXNIaW50JykgfX1cbiAgICAgICAgICA8cm91dGVyLWxpbmtcbiAgICAgICAgICAgIDp0bz1cImAvc3luY2hyb25pYy1vcmdhbml6ZXIvJHtwcm9qZWN0SWR9YFwiXG4gICAgICAgICAgICBjbGFzcz1cImdzZy1vcmdhbml6ZXItbGlua1wiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHEtaWNvbiBuYW1lPVwibWRpLWZpbGUtdHJlZS1vdXRsaW5lXCIgc2l6ZT1cIjE0cHhcIiBjbGFzcz1cInEtbXIteHNcIiAvPnt7IHQoJ2RpYWNocm9uaWNWaWV3cy5nZW5lcmljU3luY2hyb25pY0dyYXBoLm9yZ2FuaXplckxpbmsnKSB9fVxuICAgICAgICAgIDwvcm91dGVyLWxpbms+XG4gICAgICAgIDwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ3NnLWhlYWRlci1yaWdodFwiPlxuICAgICAgICA8IS0tIFJvb3Qgc3VidHJlZSBmaWx0ZXIgLS0+XG4gICAgICAgIDxxLXNlbGVjdFxuICAgICAgICAgIHYtbW9kZWw9XCJyb290RmlsdGVyTmFtZVwiXG4gICAgICAgICAgOm9wdGlvbnM9XCJyb290RmlsdGVyT3B0aW9uc1wiXG4gICAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5yb290RmlsdGVyTGFiZWwnKVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBvdXRsaW5lZFxuICAgICAgICAgIGNsZWFyYWJsZVxuICAgICAgICAgIGVtaXQtdmFsdWVcbiAgICAgICAgICBtYXAtb3B0aW9uc1xuICAgICAgICAgIG9wdGlvbnMtZGVuc2VcbiAgICAgICAgICBjbGFzcz1cImdzZy1zZWxlY3QgZ3NnLXJvb3Qtc2VsZWN0XCJcbiAgICAgICAgLz5cblxuICAgICAgICA8IS0tIFF1aWNrIGp1bXAgdG8gY2F0ZWdvcnkgLS0+XG4gICAgICAgIDxxLXNlbGVjdFxuICAgICAgICAgIHYtbW9kZWw9XCJqdW1wVGFyZ2V0SWRcIlxuICAgICAgICAgIDpvcHRpb25zPVwiZmlsdGVyZWRDYXRlZ29yeU9wdGlvbnNcIlxuICAgICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5nZW5lcmljU3luY2hyb25pY0dyYXBoLmp1bXBUb0NhdGVnb3J5JylcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgb3V0bGluZWRcbiAgICAgICAgICBjbGVhcmFibGVcbiAgICAgICAgICB1c2UtaW5wdXRcbiAgICAgICAgICBpbnB1dC1kZWJvdW5jZT1cIjEwMFwiXG4gICAgICAgICAgZW1pdC12YWx1ZVxuICAgICAgICAgIG1hcC1vcHRpb25zXG4gICAgICAgICAgb3B0aW9ucy1kZW5zZVxuICAgICAgICAgIGNsYXNzPVwiZ3NnLXNlbGVjdCBnc2ctanVtcC1zZWxlY3RcIlxuICAgICAgICAgIEBmaWx0ZXI9XCJvbkZpbHRlckNhdGVnb3JpZXNcIlxuICAgICAgICAgIEB1cGRhdGU6bW9kZWwtdmFsdWU9XCJvbkp1bXBUb0NhdGVnb3J5XCJcbiAgICAgICAgPlxuICAgICAgICAgIDx0ZW1wbGF0ZSAjcHJlcGVuZD5cbiAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1tYWduaWZ5XCIgc2l6ZT1cIjE2cHhcIiAvPlxuICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgICAgPHRlbXBsYXRlICNuby1vcHRpb24+XG4gICAgICAgICAgICA8cS1pdGVtPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gY2xhc3M9XCJ0ZXh0LWdyZXkgdGV4dC1jYXB0aW9uXCI+XG4gICAgICAgICAgICAgICAge3sgdCgnc3luY2hyb25pY1N2Zy5ub1RyZWVNYXRjaGVzJykgfX1cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgIDwvcS1zZWxlY3Q+XG5cbiAgICAgICAgPCEtLSBFeHBvcnQgU1ZHIC0tPlxuICAgICAgICA8cS1idG5cbiAgICAgICAgICBmbGF0XG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICBpY29uPVwibWRpLWRvd25sb2FkLW91dGxpbmVcIlxuICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcuZXhwb3J0U3ZnJylcIlxuICAgICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgOmRpc2FibGU9XCJncmFwaERhdGEubm9kZXMubGVuZ3RoID09PSAwXCJcbiAgICAgICAgICBAY2xpY2s9XCJvbkV4cG9ydFN2Z1wiXG4gICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0gRGlzcGxheSBjb21mb3J0IHRvb2xiYXIgLS0+XG4gICAgPGRpdiBjbGFzcz1cImdzZy10b29sYmFyXCI+XG4gICAgICA8IS0tIE5vdGF0aW9uOiBVTUwgLyBIaXN0b3JpYyAtLT5cbiAgICAgIDxkaXYgY2xhc3M9XCJnc2ctY29udHJvbC1ncm91cFwiPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImdzZy1jb250cm9sLWxhYmVsXCI+e3sgdCgnc3luY2hyb25pY1N2Zy5ub3RhdGlvbkxhYmVsJykgfX08L3NwYW4+XG4gICAgICAgIDxxLWJ0bi10b2dnbGVcbiAgICAgICAgICB2LW1vZGVsPVwibm90YXRpb25cIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgIHVuZWxldmF0ZWRcbiAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgIHRvZ2dsZS1jb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgIGNvbG9yPVwiZ3JleS0yXCJcbiAgICAgICAgICB0ZXh0LWNvbG9yPVwiZ3JleS05XCJcbiAgICAgICAgICA6b3B0aW9ucz1cIltcbiAgICAgICAgICAgIHsgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcubm90YXRpb25VbWwnKSwgdmFsdWU6ICd1bWwnIH0sXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLm5vdGF0aW9uSGlzdG9yaWMnKSwgdmFsdWU6ICdoaXN0b3JpYycgfVxuICAgICAgICAgIF1cIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxxLXNlcGFyYXRvciB2ZXJ0aWNhbCBpbnNldCBjbGFzcz1cInEtbXgteHNcIiAvPlxuXG4gICAgICA8IS0tIE9yaWVudGF0aW9uOiBIb3Jpem9udGFsIC8gVmVydGljYWwgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwiZ3NnLWNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJnc2ctY29udHJvbC1sYWJlbFwiPnt7IHQoJ3N5bmNocm9uaWNTdmcub3JpZW50YXRpb25MYWJlbCcpIH19PC9zcGFuPlxuICAgICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgICAgdi1tb2RlbD1cIm9yaWVudGF0aW9uXCJcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICB1bmVsZXZhdGVkXG4gICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICB0b2dnbGUtY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgICBjb2xvcj1cImdyZXktMlwiXG4gICAgICAgICAgdGV4dC1jb2xvcj1cImdyZXktOVwiXG4gICAgICAgICAgOm9wdGlvbnM9XCJbXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLmhvcml6b250YWwnKSwgdmFsdWU6ICdob3Jpem9udGFsJywgaWNvbjogJ21kaS1hcnJvdy1yaWdodCcgfSxcbiAgICAgICAgICAgIHsgbGFiZWw6IHQoJ3N5bmNocm9uaWNTdmcudmVydGljYWwnKSwgdmFsdWU6ICd2ZXJ0aWNhbCcsIGljb246ICdtZGktYXJyb3ctZG93bicgfVxuICAgICAgICAgIF1cIlxuICAgICAgICAvPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxxLXNlcGFyYXRvciB2ZXJ0aWNhbCBpbnNldCBjbGFzcz1cInEtbXgteHNcIiAvPlxuXG4gICAgICA8IS0tIERlc2NyaXB0ZW1zOiBPZmYgLyBMZWF2ZXMgLyBBbGwgLS0+XG4gICAgICA8ZGl2IGNsYXNzPVwiZ3NnLWNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJnc2ctY29udHJvbC1sYWJlbFwiPnt7IHQoJ3N5bmNocm9uaWNTdmcuZGVzY3JpcHRlbXNMYWJlbCcpIH19PC9zcGFuPlxuICAgICAgICA8cS1idG4tdG9nZ2xlXG4gICAgICAgICAgdi1tb2RlbD1cImRlc2NyaXB0ZW1zTW9kZVwiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBuby1jYXBzXG4gICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgdG9nZ2xlLWNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICAgIHRleHQtY29sb3I9XCJncmV5LTlcIlxuICAgICAgICAgIDpvcHRpb25zPVwiW1xuICAgICAgICAgICAgeyBsYWJlbDogdCgnc3luY2hyb25pY1N2Zy5kZXNjTm9uZScpLCB2YWx1ZTogJ25vbmUnIH0sXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLmRlc2NMZWF2ZXMnKSwgdmFsdWU6ICdsZWF2ZXMnIH0sXG4gICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLmRlc2NBbGwnKSwgdmFsdWU6ICdhbGwnIH1cbiAgICAgICAgICBdXCJcbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8dGVtcGxhdGUgdi1pZj1cImRlc2NyaXB0ZW1zTW9kZSAhPT0gJ25vbmUnXCI+XG4gICAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgICAgdi1tb2RlbD1cInNob3J0ZW5EZXNjcmlwdGVtc1wiXG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICBzaXplPVwic21cIlxuICAgICAgICAgIDpsYWJlbD1cInQoJ3N5bmNocm9uaWNTdmcuc2hvcnRlbicpXCJcbiAgICAgICAgICBjbGFzcz1cImdzZy1jaGVja2JveFwiXG4gICAgICAgIC8+XG4gICAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgICAgdi1tb2RlbD1cInZlcnRpY2FsRGVzY3JpcHRlbXNcIlxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICA6bGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLnZlcnRpY2FsRGVzY3JpcHRlbXNTaG9ydCcpXCJcbiAgICAgICAgICBjbGFzcz1cImdzZy1jaGVja2JveFwiXG4gICAgICAgIC8+XG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8IS0tIFNwZWNpYWxpemF0aW9uIGVkZ2VzOiBTdHJhaWdodCAvIEN1cnZlZCAoSGlzdG9yaWMgbm90YXRpb24gb25seSkgLS0+XG4gICAgICA8dGVtcGxhdGUgdi1pZj1cIm5vdGF0aW9uID09PSAnaGlzdG9yaWMnXCI+XG4gICAgICAgIDxxLXNlcGFyYXRvciB2ZXJ0aWNhbCBpbnNldCBjbGFzcz1cInEtbXgteHNcIiAvPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ3NnLWNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdzZy1jb250cm9sLWxhYmVsXCI+e3sgdCgnc3luY2hyb25pY1N2Zy5kaXJlY3RFZGdlc0xhYmVsJykgfX08L3NwYW4+XG4gICAgICAgICAgPHEtYnRuLXRvZ2dsZVxuICAgICAgICAgICAgdi1tb2RlbD1cImRpcmVjdEVkZ2VTdHlsZVwiXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgICAgIHRvZ2dsZS1jb2xvcj1cInByaW1hcnlcIlxuICAgICAgICAgICAgY29sb3I9XCJncmV5LTJcIlxuICAgICAgICAgICAgdGV4dC1jb2xvcj1cImdyZXktOVwiXG4gICAgICAgICAgICA6b3B0aW9ucz1cIltcbiAgICAgICAgICAgICAgeyBsYWJlbDogdCgnc3luY2hyb25pY1N2Zy5zdHJhaWdodCcpLCB2YWx1ZTogJ3N0cmFpZ2h0JyB9LFxuICAgICAgICAgICAgICB7IGxhYmVsOiB0KCdzeW5jaHJvbmljU3ZnLmN1cnZlZCcpLCB2YWx1ZTogJ2N1cnZlZCcgfVxuICAgICAgICAgICAgXVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8cS1zZXBhcmF0b3IgdmVydGljYWwgaW5zZXQgY2xhc3M9XCJxLW14LXhzXCIgLz5cblxuICAgICAgPCEtLSBIaWRlIHNpbmdsZXRvbnMgJiBDb21wYWN0IC0tPlxuICAgICAgPHEtY2hlY2tib3hcbiAgICAgICAgdi1tb2RlbD1cImhpZGVTaW5nbGV0b25zXCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5oaWRlU2luZ2xldG9ucycpXCJcbiAgICAgICAgY2xhc3M9XCJnc2ctY2hlY2tib3hcIlxuICAgICAgLz5cbiAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgIHYtbW9kZWw9XCJjb21wYWN0XCJcbiAgICAgICAgZGVuc2VcbiAgICAgICAgc2l6ZT1cInNtXCJcbiAgICAgICAgOmxhYmVsPVwidCgnc3luY2hyb25pY1N2Zy5jb21wYWN0JylcIlxuICAgICAgICBjbGFzcz1cImdzZy1jaGVja2JveFwiXG4gICAgICAvPlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSBNYWluIGludGVyYWN0aXZlIFNWRyBncmFwaCBjYW52YXMgLS0+XG4gICAgPGRpdiBjbGFzcz1cImdzZy1jYW52YXNcIj5cbiAgICAgIDxTeW5jaHJvbmljU3ZnR3JhcGhcbiAgICAgICAgcmVmPVwiZ3JhcGhSZWZcIlxuICAgICAgICA6ZGF0YT1cImdyYXBoRGF0YVwiXG4gICAgICAgIDpub3RhdGlvbj1cIm5vdGF0aW9uXCJcbiAgICAgICAgOm9yaWVudGF0aW9uPVwib3JpZW50YXRpb25cIlxuICAgICAgICA6ZGVzY3JpcHRlbXMtbW9kZT1cImRlc2NyaXB0ZW1zTW9kZVwiXG4gICAgICAgIDpzaG9ydGVuLWRlc2NyaXB0ZW1zPVwic2hvcnRlbkRlc2NyaXB0ZW1zXCJcbiAgICAgICAgOnZlcnRpY2FsLWRlc2NyaXB0ZW1zPVwidmVydGljYWxEZXNjcmlwdGVtc1wiXG4gICAgICAgIDpkaXJlY3QtZWRnZS1zdHlsZT1cImRpcmVjdEVkZ2VTdHlsZVwiXG4gICAgICAgIDpjb21wYWN0PVwiY29tcGFjdFwiXG4gICAgICAgIDpzZWxlY3RlZC1ub2RlLWlkPVwic2VsZWN0ZWROb2RlSWRcIlxuICAgICAgICA6Zm9jdXNlZC1ub2RlLWlkPVwiZm9jdXNlZE5vZGVJZFwiXG4gICAgICAgIDpzaG93LWNvbnRyb2xzPVwidHJ1ZVwiXG4gICAgICAgIDpzaG93LWxlZ2VuZD1cInRydWVcIlxuICAgICAgICA6ZW1wdHktbGFiZWw9XCJ0KCdzeW5jaHJvbmljU3ZnLmVtcHR5R3JhcGgnKVwiXG4gICAgICAgIEBub2RlLWNsaWNrPVwib25Ob2RlQ2xpY2tcIlxuICAgICAgLz5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHJlZiB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgZXhwb3J0RmlsZSB9IGZyb20gJ3F1YXNhcidcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgdHlwZSBEZXNjcmlwdGVtIGZyb20gJ3N0b3Jlcy9tb2RlbHMvZGVzY3JpcHRlbSdcbmltcG9ydCB7IHRpbWVzdGFtcEFkZCB9IGZyb20gJ3N0b3Jlcy91dGlsJ1xuaW1wb3J0IHsgdXNlU2hhcmVkR2VuZXJpY0dyYXBocyB9IGZyb20gJ3NyYy9jb21wb3NhYmxlcy91c2VTaGFyZWRHZW5lcmljR3JhcGhzJ1xuaW1wb3J0IHsgYnVpbGRHcmFwaEZyb21HZW5lcmljR3JhcGhzIH0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC9hZGFwdGVycydcbmltcG9ydCB0eXBlIHtcbiAgU3luY2hyb25pY0Rlc2NyaXB0ZW1zTW9kZSxcbiAgU3luY2hyb25pY0RpcmVjdEVkZ2VTdHlsZSxcbiAgU3luY2hyb25pY0dyYXBoTm9kZSxcbiAgU3luY2hyb25pY05vdGF0aW9uLFxuICBTeW5jaHJvbmljT3JpZW50YXRpb25cbn0gZnJvbSAnc3JjL3V0aWxzL3N5bmNocm9uaWNHcmFwaC90eXBlcydcbmltcG9ydCBTeW5jaHJvbmljU3ZnR3JhcGggZnJvbSAnY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z0dyYXBoLnZ1ZSdcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdHZW5lcmljU3luY2hyb25pY0dyYXBoVmlldydcbn0pXG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAvKiogQWN0aXZlIM68UE1UIHByb2plY3QgaWRlbnRpZmllci4gKi9cbiAgcHJvamVjdElkOiBzdHJpbmdcbn0+KClcblxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5jb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbmNvbnN0IHByb2plY3RJZFJlZiA9IGNvbXB1dGVkKCgpID0+IHByb3BzLnByb2plY3RJZClcbmNvbnN0IGdlbmVyaWNHcmFwaHMgPSB1c2VTaGFyZWRHZW5lcmljR3JhcGhzKHByb2plY3RJZFJlZilcblxuLy8gRGlzcGxheSBjb21mb3J0IGNvbnRyb2xzIChwdXJlbHkgdmlzdWFsIGxvY2FsIHN0YXRlKVxuY29uc3Qgbm90YXRpb24gPSByZWY8U3luY2hyb25pY05vdGF0aW9uPigndW1sJylcbmNvbnN0IG9yaWVudGF0aW9uID0gcmVmPFN5bmNocm9uaWNPcmllbnRhdGlvbj4oJ2hvcml6b250YWwnKVxuY29uc3QgZGVzY3JpcHRlbXNNb2RlID0gcmVmPFN5bmNocm9uaWNEZXNjcmlwdGVtc01vZGU+KCdub25lJylcbmNvbnN0IHNob3J0ZW5EZXNjcmlwdGVtcyA9IHJlZih0cnVlKVxuY29uc3QgdmVydGljYWxEZXNjcmlwdGVtcyA9IHJlZihmYWxzZSlcbmNvbnN0IGRpcmVjdEVkZ2VTdHlsZSA9IHJlZjxTeW5jaHJvbmljRGlyZWN0RWRnZVN0eWxlPignc3RyYWlnaHQnKVxuY29uc3QgaGlkZVNpbmdsZXRvbnMgPSByZWYoZmFsc2UpXG5jb25zdCBjb21wYWN0ID0gcmVmKGZhbHNlKVxuY29uc3Qgcm9vdEZpbHRlck5hbWUgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IGp1bXBUYXJnZXRJZCA9IHJlZjxzdHJpbmcgfCBudWxsPihudWxsKVxuY29uc3Qgc2VsZWN0ZWROb2RlSWQgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IGZvY3VzZWROb2RlSWQgPSByZWY8c3RyaW5nIHwgbnVsbD4obnVsbClcbmNvbnN0IGNhdGVnb3J5RmlsdGVyUXVlcnkgPSByZWYoJycpXG5cbmludGVyZmFjZSBTeW5jaHJvbmljU3ZnR3JhcGhIYW5kbGUge1xuICBmb2N1c05vZGU6IChub2RlSWQ6IHN0cmluZykgPT4gdm9pZFxuICBleHBvcnRTdmdNYXJrdXA6ICgpID0+IHN0cmluZ1xufVxuXG5jb25zdCBncmFwaFJlZiA9IHJlZjxTeW5jaHJvbmljU3ZnR3JhcGhIYW5kbGUgfCBudWxsPihudWxsKVxuXG4vKipcbiAqIExhemlseSBtYXAgU1NDIGlkIC0+IERlc2NyaXB0ZW1zIG9ubHkgd2hlbiBkZXNjcmlwdGVtcyBkaXNwbGF5IGlzIGVuYWJsZWQsXG4gKiBrZWVwaW5nIGluaXRpYWwgcmVuZGVyaW5nIGluc3RhbnQgb24gbGFyZ2UgcHJvamVjdHMgc3VjaCBhcyBTVEhfMlMuXG4gKi9cbmNvbnN0IGRlc2NyaXB0ZW1zQnlTc2NJZCA9IGNvbXB1dGVkPFJlY29yZDxzdHJpbmcsIERlc2NyaXB0ZW1bXT4gfCB1bmRlZmluZWQ+KCgpID0+IHtcbiAgaWYgKGRlc2NyaXB0ZW1zTW9kZS52YWx1ZSA9PT0gJ25vbmUnKSByZXR1cm4gdW5kZWZpbmVkXG4gIGNvbnN0IG1hcDogUmVjb3JkPHN0cmluZywgRGVzY3JpcHRlbVtdPiA9IHt9XG4gIGZvciAoY29uc3QgZCBvZiBzdG9yZS5nZXREZXNjcmlwdGVtc0J5UHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKSB7XG4gICAgY29uc3QgcGFyZW50SWQgPSBkLmp1c3RpZmljYXRpb24/LnBhcmVudElkXG4gICAgaWYgKCFwYXJlbnRJZCkgY29udGludWVcbiAgICBpZiAoIW1hcFtwYXJlbnRJZF0pIHtcbiAgICAgIG1hcFtwYXJlbnRJZF0gPSBbXVxuICAgIH1cbiAgICBtYXBbcGFyZW50SWRdLnB1c2goZClcbiAgfVxuICByZXR1cm4gbWFwXG59KVxuXG5jb25zdCBwcm9qZWN0TmFtZSA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldFByb2plY3QocHJvcHMucHJvamVjdElkKT8ubmFtZSA/PyAnc3luY2hyb25pYy1ncmFwaCcpXG5cbmNvbnN0IGdyYXBoRGF0YSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgY29uc3Qgb3B0czoge1xuICAgIHRpdGxlOiBzdHJpbmdcbiAgICBkZXNjcmlwdGVtc0J5U3NjSWQ/OiBSZWNvcmQ8c3RyaW5nLCBEZXNjcmlwdGVtW10+XG4gICAgaGlkZVNpbmdsZXRvbnM6IGJvb2xlYW5cbiAgICByb290RmlsdGVyTmFtZTogc3RyaW5nIHwgbnVsbFxuICB9ID0ge1xuICAgIHRpdGxlOiBwcm9qZWN0TmFtZS52YWx1ZSxcbiAgICBoaWRlU2luZ2xldG9uczogaGlkZVNpbmdsZXRvbnMudmFsdWUsXG4gICAgcm9vdEZpbHRlck5hbWU6IHJvb3RGaWx0ZXJOYW1lLnZhbHVlXG4gIH1cbiAgaWYgKGRlc2NyaXB0ZW1zQnlTc2NJZC52YWx1ZSkge1xuICAgIG9wdHMuZGVzY3JpcHRlbXNCeVNzY0lkID0gZGVzY3JpcHRlbXNCeVNzY0lkLnZhbHVlXG4gIH1cbiAgcmV0dXJuIGJ1aWxkR3JhcGhGcm9tR2VuZXJpY0dyYXBocyhnZW5lcmljR3JhcGhzLnZhbHVlLCBvcHRzKVxufSlcblxuY29uc3Qgcm9vdENvdW50ID0gY29tcHV0ZWQoKCkgPT4gZ3JhcGhEYXRhLnZhbHVlLnJvb3RJZHMubGVuZ3RoKVxuXG4vKiogU29ydGVkIHJvb3QgY2F0ZWdvcmllcyBhdmFpbGFibGUgZm9yIHN1YnRyZWUgZmlsdGVyaW5nLiAqL1xuY29uc3Qgcm9vdEZpbHRlck9wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGNvbnN0IGFsbEVudHJpZXMgPSBPYmplY3QudmFsdWVzKGdlbmVyaWNHcmFwaHMudmFsdWUuYnlOYW1lID8/IHt9KVxuICBjb25zdCBjaGlsZFNldCA9IG5ldyBTZXQ8c3RyaW5nPigpXG4gIGZvciAoY29uc3QgZ2Mgb2YgYWxsRW50cmllcykge1xuICAgIGZvciAoY29uc3QgY2ggb2YgZ2MuY2hpbGRyZW5OYW1lcyA/PyBbXSkge1xuICAgICAgY2hpbGRTZXQuYWRkKGNoKVxuICAgIH1cbiAgfVxuICBjb25zdCByb290cyA9IGFsbEVudHJpZXNcbiAgICAuZmlsdGVyKChnYykgPT4gZ2MuaXNSb290IHx8ICFjaGlsZFNldC5oYXMoZ2MubmFtZSkpXG4gICAgLnNvcnQoKGEsIGIpID0+IGEubmFtZS5sb2NhbGVDb21wYXJlKGIubmFtZSkpXG4gIHJldHVybiByb290cy5tYXAoKGdjKSA9PiAoe1xuICAgIGxhYmVsOiBgJHtnYy5uYW1lfSAoJHtnYy5pbnN0YW5jZXM/Lmxlbmd0aCA/PyAwfSlgLFxuICAgIHZhbHVlOiBnYy5uYW1lXG4gIH0pKVxufSlcblxuY29uc3QgYWxsQ2F0ZWdvcnlPcHRpb25zID0gY29tcHV0ZWQoKCkgPT5cbiAgWy4uLmdyYXBoRGF0YS52YWx1ZS5ub2Rlc11cbiAgICAuc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSlcbiAgICAubWFwKChuKSA9PiAoe1xuICAgICAgbGFiZWw6IG4uaW5zdGFuY2VDb3VudCA/IGAke24ubmFtZX0gKCR7bi5pbnN0YW5jZUNvdW50fSlgIDogbi5uYW1lLFxuICAgICAgdmFsdWU6IG4uaWRcbiAgICB9KSlcbilcblxuY29uc3QgZmlsdGVyZWRDYXRlZ29yeU9wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gIGNvbnN0IHEgPSBjYXRlZ29yeUZpbHRlclF1ZXJ5LnZhbHVlLnRyaW0oKS50b0xvd2VyQ2FzZSgpXG4gIGlmICghcSkgcmV0dXJuIGFsbENhdGVnb3J5T3B0aW9ucy52YWx1ZS5zbGljZSgwLCA4MClcbiAgcmV0dXJuIGFsbENhdGVnb3J5T3B0aW9ucy52YWx1ZVxuICAgIC5maWx0ZXIoKG9wdCkgPT4gb3B0LmxhYmVsLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMocSkpXG4gICAgLnNsaWNlKDAsIDgwKVxufSlcblxuZnVuY3Rpb24gb25GaWx0ZXJDYXRlZ29yaWVzICh2YWw6IHN0cmluZywgdXBkYXRlOiAoZm46ICgpID0+IHZvaWQpID0+IHZvaWQpOiB2b2lkIHtcbiAgdXBkYXRlKCgpID0+IHtcbiAgICBjYXRlZ29yeUZpbHRlclF1ZXJ5LnZhbHVlID0gdmFsXG4gIH0pXG59XG5cbmZ1bmN0aW9uIG9uSnVtcFRvQ2F0ZWdvcnkgKG5vZGVJZDogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICBpZiAoIW5vZGVJZCkge1xuICAgIGZvY3VzZWROb2RlSWQudmFsdWUgPSBudWxsXG4gICAgcmV0dXJuXG4gIH1cbiAgc2VsZWN0ZWROb2RlSWQudmFsdWUgPSBub2RlSWRcbiAgZm9jdXNlZE5vZGVJZC52YWx1ZSA9IG5vZGVJZFxuICBncmFwaFJlZi52YWx1ZT8uZm9jdXNOb2RlKG5vZGVJZClcbn1cblxuZnVuY3Rpb24gb25Ob2RlQ2xpY2sgKG5vZGU6IFN5bmNocm9uaWNHcmFwaE5vZGUpOiB2b2lkIHtcbiAgc2VsZWN0ZWROb2RlSWQudmFsdWUgPSBub2RlLmlkXG4gIGZvY3VzZWROb2RlSWQudmFsdWUgPSBub2RlLmlkXG59XG5cbmZ1bmN0aW9uIG9uRXhwb3J0U3ZnICgpOiB2b2lkIHtcbiAgY29uc3QgbWFya3VwID0gZ3JhcGhSZWYudmFsdWU/LmV4cG9ydFN2Z01hcmt1cCgpXG4gIGlmICghbWFya3VwKSByZXR1cm5cbiAgY29uc3Qgc2FmZU5hbWUgPSBwcm9qZWN0TmFtZS52YWx1ZS5yZXBsYWNlKC9bXmEtekEtWjAtOV8tXSsvZywgJ18nKVxuICBleHBvcnRGaWxlKHRpbWVzdGFtcEFkZChgJHtzYWZlTmFtZX1fc3luY2hyb25pY19ncmFwaC5zdmdgKSwgbWFya3VwLCAnaW1hZ2Uvc3ZnK3htbCcpXG59XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljLXN5bmNocm9uaWMtZ3JhcGgtdmlldyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDUwcHgpO1xuICB3aWR0aDogMTAwJTtcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuLmdzZy1oZWFkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgZ2FwOiAxMHB4O1xuICBwYWRkaW5nOiA4cHggMTRweDtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uZ3NnLWhlYWRlci1sZWZ0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA4cHg7XG4gIG1pbi13aWR0aDogMDtcbn1cblxuLmdzZy10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMTVweDtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgY29sb3I6ICMwZjE3MmE7XG59XG5cbi5nc2ctc3RhdC1iYWRnZSB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgcGFkZGluZzogM3B4IDdweDtcbn1cblxuLmdzZy1vcmdhbml6ZXItaGludCB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6ICM0NzU1Njk7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDRweDtcbn1cblxuLmdzZy1vcmdhbml6ZXItbGluayB7XG4gIGNvbG9yOiAjMTk3NmQyO1xuICBmb250LXdlaWdodDogNjAwO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uZ3NnLW9yZ2FuaXplci1saW5rOmhvdmVyIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG59XG5cbi5nc2ctaGVhZGVyLXJpZ2h0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDhweDtcbn1cblxuLmdzZy1zZWxlY3Qge1xuICBtaW4td2lkdGg6IDE5MHB4O1xuICBtYXgtd2lkdGg6IDI0MHB4O1xufVxuXG4uZ3NnLXRvb2xiYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGdhcDogOHB4O1xuICBwYWRkaW5nOiA2cHggMTRweDtcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNlMmU4ZjA7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uZ3NnLWNvbnRyb2wtZ3JvdXAge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDZweDtcbn1cblxuLmdzZy1jb250cm9sLWxhYmVsIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LXdlaWdodDogNTAwO1xuICBjb2xvcjogIzQ3NTU2OTtcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLmdzZy1jaGVja2JveCB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6ICMzMzQxNTU7XG59XG5cbi5nc2ctY2FudmFzIHtcbiAgZmxleDogMSAxIGF1dG87XG4gIG1pbi1oZWlnaHQ6IDA7XG4gIHdpZHRoOiAxMDAlO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwiZml0XCI+XG4gICAgPEdlbmVyaWNTeW5jaHJvbmljR3JhcGhWaWV3XG4gICAgICB2LWlmPVwicHJvamVjdFwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgLz5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5pbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuaW1wb3J0IEdlbmVyaWNTeW5jaHJvbmljR3JhcGhWaWV3IGZyb20gJ2NvbXBvbmVudHMvZGlhY2hyb25pYy9HZW5lcmljU3luY2hyb25pY0dyYXBoVmlldy52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnR2VuZXJpY1N5bmNocm9uaWNHcmFwaFBhZ2UnXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFjdGl2ZSDOvFBNVCBwcm9qZWN0IGlkZW50aWZpZXIgZnJvbSByb3V0ZSBwYXJhbXMuICovXG4gIHByb2plY3RJZDogc3RyaW5nXG59PigpXG5cbmNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcbmNvbnN0IHByb2plY3QgPSBjb21wdXRlZCgoKSA9PiBzdG9yZS5hY3RpdmF0ZVByb2plY3QocHJvcHMucHJvamVjdElkKSlcbjwvc2NyaXB0PlxuIl0sIm5hbWVzIjpbIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9jcmVhdGVWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlVGV4dFZOb2RlIiwiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfRnJhZ21lbnQiLCJfY3JlYXRlQ29tbWVudFZOb2RlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBd1FBLFVBQU0sUUFBUTtBQUtkLFVBQU0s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
