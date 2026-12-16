import { u as useProjectStore, b as useInterfaceStore, c as useHistory, a4 as defineComponent, e as computed, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, au as createBaseVNode, ag as Fragment, ah as renderList, ak as toDisplayString, aA as normalizeStyle, ay as normalizeClass, r as ref, C as watch, af as createVNode, a9 as createCommentVNode, a6 as createBlock, $ as QIcon, aj as createTextVNode, a8 as withCtx, b3 as QSeparator, al as withModifiers, W as QBtn } from "./index-Df3EhI8O.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import { c as computeSynchronicLayout, a as computeAllRelationGeometries } from "./edgeGeometry-KVg5GaZ2.js";
import { u as useSynchronicCategoryFocus } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { Q as QItemLabel } from "./QItemLabel-CyzrZWeI.js";
import { a as QItem, b as QItemSection, Q as QMenu } from "./QMenu-BwrWUEip.js";
import { Q as QList } from "./QList-Dwk8zVYo.js";
function useDiachronicMutations() {
  const store = useProjectStore();
  const istore = useInterfaceStore();
  const history = useHistory();
  function assignGdcToMoment(categoryId, momentId) {
    store.addGenericDiachronicCategoryToMoment(categoryId, momentId);
    istore.setModified(true);
  }
  function removeGdcFromMoment(categoryId, momentId) {
    store.removeGenericDiachronicCategory(categoryId, momentId);
    istore.setModified(true);
  }
  function replaceMomentGdc(oldCategoryIds, newCategoryId, momentId, momentName, newCategoryName) {
    const repo = store.getRepo();
    history.beginTransaction(
      `Replace GDC on "${momentName}" with "${newCategoryName}"`
    );
    try {
      for (const oldId of oldCategoryIds) {
        repo.DiachronicAssociation.where((assoc) => {
          const record = assoc;
          return record["genericDiachronicCategoryId"] === oldId && record["momentId"] === momentId;
        }).delete();
      }
      repo.Moment.save({
        id: momentId,
        genericdiachroniccategories: [{ id: newCategoryId }]
      });
      history.commitTransaction();
      istore.setModified(true);
    } catch (error) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction();
      }
      throw error;
    }
  }
  function createAndAssignRootGdc(name, projectId, momentId, momentName, oldCategoryIds = []) {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const project = store.getProject(projectId);
    if (!project?.modelfolder) return null;
    const repo = store.getRepo();
    history.beginTransaction(
      `Create GDC "${trimmed}" and assign to "${momentName}"`
    );
    try {
      const created = repo.GenericDiachronicCategory.save({
        name: trimmed,
        folder: project.modelfolder
      });
      for (const oldId of oldCategoryIds) {
        repo.DiachronicAssociation.where((assoc) => {
          const record = assoc;
          return record["genericDiachronicCategoryId"] === oldId && record["momentId"] === momentId;
        }).delete();
      }
      repo.Moment.save({
        id: momentId,
        genericdiachroniccategories: [{ id: created.id }]
      });
      history.commitTransaction();
      istore.setModified(true);
      return created.id;
    } catch (error) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction();
      }
      throw error;
    }
  }
  return {
    assignGdcToMoment,
    removeGdcFromMoment,
    replaceMomentGdc,
    createAndAssignRootGdc
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicSvgMiniPreview"
  },
  __name: "SynchronicSvgMiniPreview",
  props: {
    data: {},
    notation: { default: "uml" },
    orientation: { default: "horizontal" },
    directEdgeStyle: { default: "straight" },
    maxHeight: { default: 112 },
    emptyLabel: { default: "" },
    framed: { type: Boolean, default: false }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const { t } = useDiachronicI18n();
    const { focusedSscId } = useSynchronicCategoryFocus();
    const resolvedEmptyLabel = computed(
      () => props.emptyLabel || t("synchronicSvg.emptyModel")
    );
    function isNodeHighlighted(nodeId) {
      return Boolean(focusedSscId.value && focusedSscId.value === nodeId);
    }
    const EMPTY_SET = /* @__PURE__ */ new Set();
    const layoutOptions = computed(() => ({
      orientation: props.orientation,
      notation: props.notation,
      descriptemsMode: "none",
      shortenDescriptems: false,
      directEdgeStyle: props.directEdgeStyle,
      compact: true,
      mini: true,
      collapsedNodeIds: EMPTY_SET
    }));
    const layout = computed(() => computeSynchronicLayout(props.data, layoutOptions.value));
    const relations = computed(() => computeAllRelationGeometries(layout.value, layoutOptions.value));
    function miniTextStartY(ln) {
      const totalH = (ln.lines.length - 1) * 8.5;
      return ln.y + ln.height / 2 - totalH / 2 + 2.3;
    }
    const __returned__ = { props, t, focusedSscId, resolvedEmptyLabel, isNodeHighlighted, EMPTY_SET, layoutOptions, layout, relations, miniTextStartY };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["width", "height", "viewBox", "aria-label"];
const _hoisted_2$1 = { class: "sg-mini-edges" };
const _hoisted_3$1 = ["d"];
const _hoisted_4$1 = ["points"];
const _hoisted_5$1 = { class: "sg-mini-nodes" };
const _hoisted_6 = ["data-mini-node-id"];
const _hoisted_7 = ["x", "y", "width", "height"];
const _hoisted_8 = ["x", "y"];
const _hoisted_9 = ["x", "dy"];
const _hoisted_10 = {
  key: 1,
  class: "sg-mini-empty"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["synchronic-svg-mini-preview", { "is-framed": $props.framed }]),
    style: normalizeStyle({ maxHeight: `${$props.maxHeight}px` })
  }, [
    $setup.layout.nodes.length > 0 ? (openBlock(), createElementBlock("svg", {
      key: 0,
      class: "sg-mini-svg",
      width: $setup.layout.width,
      height: $setup.layout.height,
      viewBox: `0 0 ${$setup.layout.width} ${$setup.layout.height}`,
      preserveAspectRatio: "xMinYMid meet",
      xmlns: "http://www.w3.org/2000/svg",
      role: "img",
      "aria-label": $props.data.title || "Synchronic mini preview"
    }, [
      createBaseVNode("g", _hoisted_2$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.relations, (rel) => {
          return openBlock(), createElementBlock("g", {
            key: rel.id,
            class: normalizeClass({ "is-error": rel.isError })
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(rel.paths, (d, idx) => {
              return openBlock(), createElementBlock("path", {
                key: `${rel.id}-p-${idx}`,
                d,
                class: normalizeClass(["sg-mini-path", { "is-dashed": rel.dashed }]),
                fill: "none"
              }, null, 10, _hoisted_3$1);
            }), 128)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(rel.markers, (m, idx) => {
              return openBlock(), createElementBlock("polygon", {
                key: `${rel.id}-m-${idx}`,
                points: m.points,
                class: normalizeClass(`sg-mini-marker-${m.kind}`)
              }, null, 10, _hoisted_4$1);
            }), 128))
          ], 2);
        }), 128))
      ]),
      createBaseVNode("g", _hoisted_5$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.layout.nodes, (ln) => {
          return openBlock(), createElementBlock("g", {
            key: ln.id,
            "data-mini-node-id": ln.id,
            class: normalizeClass({
              "is-root": ln.node.isRoot,
              "is-error": Boolean(ln.node.errors?.length),
              "is-highlighted": $setup.isNodeHighlighted(ln.id)
            })
          }, [
            createBaseVNode("title", null, toDisplayString(ln.node.fullName || ln.node.name), 1),
            createBaseVNode("rect", {
              x: ln.x,
              y: ln.y,
              width: ln.width,
              height: ln.height,
              rx: "2.5",
              class: "sg-mini-rect",
              style: normalizeStyle(ln.node.color ? { fill: ln.node.color } : void 0)
            }, null, 12, _hoisted_7),
            createBaseVNode("text", {
              x: ln.x + ln.width / 2,
              y: $setup.miniTextStartY(ln),
              "text-anchor": "middle",
              class: "sg-mini-text"
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(ln.lines, (line, li) => {
                return openBlock(), createElementBlock("tspan", {
                  key: li,
                  x: ln.x + ln.width / 2,
                  dy: li === 0 ? 0 : 9
                }, toDisplayString(line), 9, _hoisted_9);
              }), 128))
            ], 8, _hoisted_8)
          ], 10, _hoisted_6);
        }), 128))
      ])
    ], 8, _hoisted_1$1)) : (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString($setup.resolvedEmptyLabel), 1))
  ], 6);
}
const SynchronicSvgMiniPreview = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-5daa84e6"], ["__file", "SynchronicSvgMiniPreview.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "DiachronicMomentBanner"
  },
  __name: "DiachronicMomentBanner",
  props: {
    gdc: {},
    gdcMeta: {},
    gdcRoots: {},
    gdcMap: {},
    isPivotMatch: { type: Boolean }
  },
  emits: ["remove", "selectGdc", "createRootGdc"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const isMenuOpen = ref(false);
    const isPickerOpen = ref(false);
    const hasPicker = computed(() => props.gdcRoots !== void 0);
    const hasExplicitColor = computed(() => Boolean(props.gdc?.color?.trim()));
    const bannerStyle = computed(() => {
      if (!props.gdc) return void 0;
      if (hasExplicitColor.value) {
        return {
          backgroundColor: props.gdcMeta.badgeBg,
          color: "#ffffff"
        };
      }
      return {
        backgroundColor: "#f1f5f9",
        color: "#1e293b"
      };
    });
    const flatHierarchyItems = computed(() => {
      const roots = props.gdcRoots ?? [];
      const items = [];
      function walk(node, isLast) {
        const connector = node.depth > 1 ? isLast ? "└─" : "├─" : "";
        items.push({ node, connector });
        node.children.forEach((child, idx) => {
          walk(child, idx === node.children.length - 1);
        });
      }
      roots.forEach((root, idx) => {
        walk(root, idx === roots.length - 1);
      });
      return items;
    });
    watch(
      () => props.gdc?.id,
      () => {
        isMenuOpen.value = false;
        isPickerOpen.value = false;
      }
    );
    function onClickRemove() {
      isMenuOpen.value = false;
      emit("remove");
    }
    function onSelectGdc(categoryId) {
      isPickerOpen.value = false;
      emit("selectGdc", categoryId);
    }
    function onCreateRootGdc() {
      isPickerOpen.value = false;
      emit("createRootGdc");
    }
    function openPicker() {
      if (hasPicker.value) {
        isPickerOpen.value = true;
      }
    }
    __expose({
      openPicker
    });
    const __returned__ = { props, emit, t, isMenuOpen, isPickerOpen, hasPicker, hasExplicitColor, bannerStyle, flatHierarchyItems, onClickRemove, onSelectGdc, onCreateRootGdc, openPicker };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["title"];
const _hoisted_2 = { class: "gdc-banner-label" };
const _hoisted_3 = {
  key: 0,
  class: "picker-branch-glyph"
};
const _hoisted_4 = { class: "ellipsis" };
const _hoisted_5 = {
  key: 0,
  class: "pivot-match-pill"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["gdc-tag-banner", {
      unassigned: !$props.gdc,
      "uncolored-gdc": !!$props.gdc && !$setup.hasExplicitColor,
      "menu-open": $setup.isMenuOpen || $setup.isPickerOpen,
      "is-interactive": $setup.hasPicker
    }]),
    style: normalizeStyle($setup.bannerStyle),
    title: $props.gdc ? $props.gdc.fullName : $setup.t("diachronicViews.alignment.assignGdcMenuTitle")
  }, [
    createVNode(QIcon, {
      name: "mdi-alpha-d-box",
      size: "15px",
      class: normalizeClass(["gdc-d-icon", {
        "on-colored": $setup.hasExplicitColor,
        "on-neutral": !$setup.hasExplicitColor
      }])
    }, null, 8, ["class"]),
    createBaseVNode("span", _hoisted_2, [
      $props.gdc ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createTextVNode(toDisplayString($props.gdc.parentName ? `${$props.gdc.parentName} › ` : "") + toDisplayString($props.gdc.name), 1)
      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
        createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.unassignedBanner")), 1)
      ], 64)),
      $setup.hasPicker ? (openBlock(), createBlock(QMenu, {
        key: 2,
        modelValue: $setup.isPickerOpen,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.isPickerOpen = $event),
        "auto-close": "",
        anchor: "bottom left",
        self: "top left"
      }, {
        default: withCtx(() => [
          createVNode(QList, {
            dense: "",
            class: "gdc-picker-list"
          }, {
            default: withCtx(() => [
              createVNode(QItemLabel, {
                header: "",
                class: "gdc-picker-header"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.assignGdcMenuTitle")), 1)
                ]),
                _: 1
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.flatHierarchyItems, (item) => {
                return openBlock(), createBlock(QItem, {
                  key: item.node.id,
                  clickable: "",
                  active: $props.gdc?.id === item.node.id,
                  "active-class": "gdc-picker-active-item",
                  onClick: ($event) => $setup.onSelectGdc(item.node.id)
                }, {
                  default: withCtx(() => [
                    createVNode(QItemSection, null, {
                      default: withCtx(() => [
                        createBaseVNode("div", {
                          class: "row items-center no-wrap gdc-picker-row",
                          style: normalizeStyle({ paddingLeft: `${(item.node.depth - 1) * 14}px` })
                        }, [
                          item.connector ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(item.connector), 1)) : createCommentVNode("", true),
                          createBaseVNode("span", {
                            class: "row items-center no-wrap gdc-picker-chip",
                            style: normalizeStyle({ backgroundColor: item.node.color || "transparent" })
                          }, [
                            createVNode(QIcon, {
                              name: "mdi-alpha-d-box",
                              size: "15px",
                              class: "picker-d-icon"
                            }),
                            createBaseVNode("span", _hoisted_4, toDisplayString(item.node.name), 1)
                          ], 4)
                        ], 4)
                      ]),
                      _: 2
                    }, 1024),
                    $props.gdc?.id === item.node.id ? (openBlock(), createBlock(QItemSection, {
                      key: 0,
                      side: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(QIcon, {
                          name: "mdi-check",
                          size: "xs",
                          color: "primary"
                        })
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ]),
                  _: 2
                }, 1032, ["active", "onClick"]);
              }), 128)),
              createVNode(QSeparator, { class: "q-my-xs" }),
              createVNode(QItem, {
                clickable: "",
                onClick: $setup.onCreateRootGdc
              }, {
                default: withCtx(() => [
                  createVNode(QItemSection, {
                    avatar: "",
                    style: { "min-width": "26px" }
                  }, {
                    default: withCtx(() => [
                      createVNode(QIcon, {
                        name: "mdi-plus-circle-outline",
                        size: "xs",
                        color: "primary"
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(QItemSection, { class: "text-primary text-weight-medium" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.createNewRootGdc")), 1)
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
      }, 8, ["modelValue"])) : createCommentVNode("", true)
    ]),
    $props.gdc && $props.isPivotMatch ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString($setup.t("diachronicViews.alignment.pivotTag")), 1)) : createCommentVNode("", true),
    $props.gdc ? (openBlock(), createBlock(QBtn, {
      key: 1,
      flat: "",
      dense: "",
      round: "",
      size: "xs",
      icon: "mdi-dots-vertical",
      class: "gdc-banner-menu-btn",
      "aria-label": $setup.t("diachronicViews.alignment.gdcMenuTooltip"),
      title: $setup.t("diachronicViews.alignment.gdcMenuTooltip"),
      onClick: _cache[2] || (_cache[2] = withModifiers(() => {
      }, ["stop"]))
    }, {
      default: withCtx(() => [
        createVNode(QMenu, {
          modelValue: $setup.isMenuOpen,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.isMenuOpen = $event),
          "auto-close": "",
          anchor: "bottom right",
          self: "top right"
        }, {
          default: withCtx(() => [
            createVNode(QList, {
              dense: "",
              style: { "min-width": "190px" }
            }, {
              default: withCtx(() => [
                createVNode(QItem, {
                  clickable: "",
                  onClick: $setup.onClickRemove
                }, {
                  default: withCtx(() => [
                    createVNode(QItemSection, {
                      avatar: "",
                      style: { "min-width": "28px" }
                    }, {
                      default: withCtx(() => [
                        createVNode(QIcon, {
                          name: "mdi-link-variant-off",
                          size: "xs",
                          color: "negative"
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(QItemSection, null, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString($setup.t("diachronicViews.alignment.removeGdcAction")), 1)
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
        }, 8, ["modelValue"])
      ]),
      _: 1
    }, 8, ["aria-label", "title"])) : createCommentVNode("", true)
  ], 14, _hoisted_1);
}
const DiachronicMomentBanner = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-20c95d15"], ["__file", "DiachronicMomentBanner.vue"]]);
export {
  DiachronicMomentBanner as D,
  SynchronicSvgMiniPreview as S,
  useDiachronicMutations as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRGlhY2hyb25pY01vbWVudEJhbm5lci1DN2tFdDJ6cy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNNdXRhdGlvbnMudHMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9zeW5jaHJvbmljR3JhcGgvU3luY2hyb25pY1N2Z01pbmlQcmV2aWV3LnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL2RpYWNocm9uaWMvRGlhY2hyb25pY01vbWVudEJhbm5lci52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBDb21wb3NhYmxlIGVuY2Fwc3VsYXRpbmcgYWxsIHVuZG9hYmxlIGRhdGEgbXV0YXRpb25zIHRyaWdnZXJlZCBmcm9tIHRoZVxuICogZ2VuZXJpYyBkaWFjaHJvbmljIHZpZXdzLlxuICpcbiAqIEV2ZXJ5IG11dGF0aW9uIGdvZXMgdGhyb3VnaCDOvFBNVCdzIG5hdGl2ZSBgcGluaWFIaXN0b3J5YCB0cmFuc2FjdGlvblxuICogbWVjaGFuaXNtIChgdXNlSGlzdG9yeWApIHNvIHRoYXQgc2luZ2xlIGFuZCBjb21wb3VuZCBhY3Rpb25zIChzdWNoIGFzXG4gKiByZXBsYWNpbmcgYW4gZXhpc3RpbmcgR0RDIG9uIGEgbW9tZW50KSBhcmUgcmVjb3JkZWQgYXMgb25lIGF0b21pY1xuICogVW5kbyAvIFJlZG8gc3RlcCB3aXRob3V0IG1vZGlmeWluZyBgc3JjL3N0b3Jlcy9wcm9qZWN0U3RvcmUudHNgLlxuICovXG5cbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5pbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuXG4vKipcbiAqIFByb3ZpZGVzIGF0b21pYywgdW5kb2FibGUgYWN0aW9ucyB0byBhc3NpZ24sIHJlcGxhY2UsIG9yIHJlbW92ZSBHZW5lcmljXG4gKiBEaWFjaHJvbmljIENhdGVnb3JpZXMgb24gc3BlY2lmaWMgbW9tZW50cy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZURpYWNocm9uaWNNdXRhdGlvbnMgKCkge1xuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcbiAgY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuXG4gIC8qKlxuICAgKiBBc3NvY2lhdGUgYSBHZW5lcmljIERpYWNocm9uaWMgQ2F0ZWdvcnkgd2l0aCBhbiB1bmFzc2lnbmVkIG1vbWVudC5cbiAgICogVXNlcyB0aGUgbmF0aXZlIHN0b3JlIGFjdGlvbiAod2hpY2ggY29tbWl0cyBvbmUgYHBpbmlhSGlzdG9yeWAgZW50cnkpLlxuICAgKi9cbiAgZnVuY3Rpb24gYXNzaWduR2RjVG9Nb21lbnQgKGNhdGVnb3J5SWQ6IHN0cmluZywgbW9tZW50SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIHN0b3JlLmFkZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlUb01vbWVudChjYXRlZ29yeUlkLCBtb21lbnRJZClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfVxuXG4gIC8qKlxuICAgKiBSZW1vdmUgYSBHZW5lcmljIERpYWNocm9uaWMgQ2F0ZWdvcnkgYXNzb2NpYXRpb24gZnJvbSBhIG1vbWVudC5cbiAgICogVXNlcyB0aGUgbmF0aXZlIHN0b3JlIGFjdGlvbiAod2hpY2ggY29tbWl0cyBvbmUgYHBpbmlhSGlzdG9yeWAgZW50cnkpLlxuICAgKi9cbiAgZnVuY3Rpb24gcmVtb3ZlR2RjRnJvbU1vbWVudCAoY2F0ZWdvcnlJZDogc3RyaW5nLCBtb21lbnRJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgc3RvcmUucmVtb3ZlR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShjYXRlZ29yeUlkLCBtb21lbnRJZClcbiAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgfVxuXG4gIC8qKlxuICAgKiBBdG9taWNhbGx5IHJlcGxhY2UgYWxsIGV4aXN0aW5nIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSBhc3NvY2lhdGlvbnNcbiAgICogb24gYSBtb21lbnQgd2l0aCBgbmV3Q2F0ZWdvcnlJZGAgaW5zaWRlIGEgc2luZ2xlIGBwaW5pYUhpc3RvcnlgXG4gICAqIHRyYW5zYWN0aW9uIHNvIG9uZSBVbmRvIHJlc3RvcmVzIHRoZSBleGFjdCBwcmV2aW91cyBjYXRlZ29yeS5cbiAgICovXG4gIGZ1bmN0aW9uIHJlcGxhY2VNb21lbnRHZGMgKFxuICAgIG9sZENhdGVnb3J5SWRzOiBzdHJpbmdbXSxcbiAgICBuZXdDYXRlZ29yeUlkOiBzdHJpbmcsXG4gICAgbW9tZW50SWQ6IHN0cmluZyxcbiAgICBtb21lbnROYW1lOiBzdHJpbmcsXG4gICAgbmV3Q2F0ZWdvcnlOYW1lOiBzdHJpbmdcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgcmVwbyA9IHN0b3JlLmdldFJlcG8oKVxuICAgIGhpc3RvcnkuYmVnaW5UcmFuc2FjdGlvbihcbiAgICAgIGBSZXBsYWNlIEdEQyBvbiBcIiR7bW9tZW50TmFtZX1cIiB3aXRoIFwiJHtuZXdDYXRlZ29yeU5hbWV9XCJgXG4gICAgKVxuICAgIHRyeSB7XG4gICAgICBmb3IgKGNvbnN0IG9sZElkIG9mIG9sZENhdGVnb3J5SWRzKSB7XG4gICAgICAgIHJlcG8uRGlhY2hyb25pY0Fzc29jaWF0aW9uXG4gICAgICAgICAgLndoZXJlKChhc3NvYykgPT4ge1xuICAgICAgICAgICAgY29uc3QgcmVjb3JkID0gYXNzb2MgYXMgdW5rbm93biBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgcmVjb3JkWydnZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5SWQnXSA9PT0gb2xkSWQgJiZcbiAgICAgICAgICAgICAgcmVjb3JkWydtb21lbnRJZCddID09PSBtb21lbnRJZFxuICAgICAgICAgICAgKVxuICAgICAgICAgIH0pXG4gICAgICAgICAgLmRlbGV0ZSgpXG4gICAgICB9XG4gICAgICByZXBvLk1vbWVudC5zYXZlKHtcbiAgICAgICAgaWQ6IG1vbWVudElkLFxuICAgICAgICBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXM6IFt7IGlkOiBuZXdDYXRlZ29yeUlkIH1dXG4gICAgICB9KVxuICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICBpc3RvcmUuc2V0TW9kaWZpZWQodHJ1ZSlcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIHtcbiAgICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICAgIH1cbiAgICAgIHRocm93IGVycm9yXG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIEF0b21pY2FsbHkgY3JlYXRlIGEgbmV3IHJvb3QgR2VuZXJpYyBEaWFjaHJvbmljIENhdGVnb3J5IHVuZGVyIHRoZVxuICAgKiBwcm9qZWN0J3MgdG9wLWxldmVsIE1vZGVsIGZvbGRlciBhbmQgYXNzaWduIGl0IHRvIGBtb21lbnRJZGAgKHJlcGxhY2luZ1xuICAgKiBhbnkgZXhpc3RpbmcgR0RDIGFzc29jaWF0aW9ucykgaW5zaWRlIG9uZSBgcGluaWFIaXN0b3J5YCB0cmFuc2FjdGlvbi5cbiAgICovXG4gIGZ1bmN0aW9uIGNyZWF0ZUFuZEFzc2lnblJvb3RHZGMgKFxuICAgIG5hbWU6IHN0cmluZyxcbiAgICBwcm9qZWN0SWQ6IHN0cmluZyxcbiAgICBtb21lbnRJZDogc3RyaW5nLFxuICAgIG1vbWVudE5hbWU6IHN0cmluZyxcbiAgICBvbGRDYXRlZ29yeUlkczogc3RyaW5nW10gPSBbXVxuICApOiBzdHJpbmcgfCBudWxsIHtcbiAgICBjb25zdCB0cmltbWVkID0gbmFtZS50cmltKClcbiAgICBpZiAoIXRyaW1tZWQpIHJldHVybiBudWxsXG4gICAgY29uc3QgcHJvamVjdCA9IHN0b3JlLmdldFByb2plY3QocHJvamVjdElkKVxuICAgIGlmICghcHJvamVjdD8ubW9kZWxmb2xkZXIpIHJldHVybiBudWxsXG5cbiAgICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gICAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKFxuICAgICAgYENyZWF0ZSBHREMgXCIke3RyaW1tZWR9XCIgYW5kIGFzc2lnbiB0byBcIiR7bW9tZW50TmFtZX1cImBcbiAgICApXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNyZWF0ZWQgPSByZXBvLkdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkuc2F2ZSh7XG4gICAgICAgIG5hbWU6IHRyaW1tZWQsXG4gICAgICAgIGZvbGRlcjogcHJvamVjdC5tb2RlbGZvbGRlclxuICAgICAgfSlcbiAgICAgIGZvciAoY29uc3Qgb2xkSWQgb2Ygb2xkQ2F0ZWdvcnlJZHMpIHtcbiAgICAgICAgcmVwby5EaWFjaHJvbmljQXNzb2NpYXRpb25cbiAgICAgICAgICAud2hlcmUoKGFzc29jKSA9PiB7XG4gICAgICAgICAgICBjb25zdCByZWNvcmQgPSBhc3NvYyBhcyB1bmtub3duIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICByZWNvcmRbJ2dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlJZCddID09PSBvbGRJZCAmJlxuICAgICAgICAgICAgICByZWNvcmRbJ21vbWVudElkJ10gPT09IG1vbWVudElkXG4gICAgICAgICAgICApXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuZGVsZXRlKClcbiAgICAgIH1cbiAgICAgIHJlcG8uTW9tZW50LnNhdmUoe1xuICAgICAgICBpZDogbW9tZW50SWQsXG4gICAgICAgIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllczogW3sgaWQ6IGNyZWF0ZWQuaWQgfV1cbiAgICAgIH0pXG4gICAgICBoaXN0b3J5LmNvbW1pdFRyYW5zYWN0aW9uKClcbiAgICAgIGlzdG9yZS5zZXRNb2RpZmllZCh0cnVlKVxuICAgICAgcmV0dXJuIGNyZWF0ZWQuaWRcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgaWYgKGhpc3RvcnkuaXNUcmFuc2FjdGlvbk9wZW4pIHtcbiAgICAgICAgaGlzdG9yeS5yb2xsYmFja1RyYW5zYWN0aW9uKClcbiAgICAgIH1cbiAgICAgIHRocm93IGVycm9yXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBhc3NpZ25HZGNUb01vbWVudCxcbiAgICByZW1vdmVHZGNGcm9tTW9tZW50LFxuICAgIHJlcGxhY2VNb21lbnRHZGMsXG4gICAgY3JlYXRlQW5kQXNzaWduUm9vdEdkY1xuICB9XG59XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBHZW5lcmljLCBsaWdodHdlaWdodCBtaW5pYXR1cmUgU1ZHIHByZXZpZXcgb2YgYSBTcGVjaWZpYyBTeW5jaHJvbmljIE1vZGVsLFxuICAgIGRlc2lnbmVkIHRvIGVtYmVkIGNsZWFubHkgaW5zaWRlIE1vbWVudCBjYXJkcyBhY3Jvc3MgdVBNVCB2aWV3cy5cbiAgICBVc2VzIHRoZSBleGFjdCBzYW1lIGxheW91dCAmIFNWRyByZWxhdGlvbiBnZW9tZXRyeSBlbmdpbmUgYXMgdGhlIGZ1bGwgdmlld1xuICAgICh1bmlmb3JtIG1pbmlhdHVyZSBib3hlcywgZXhhY3QgVU1MIG9yIEhpc3RvcmljIG1hcmtlcnMsIHplcm8gY2xpcHBpbmcpLlxuICAtLT5cbiAgPGRpdlxuICAgIGNsYXNzPVwic3luY2hyb25pYy1zdmctbWluaS1wcmV2aWV3XCJcbiAgICA6Y2xhc3M9XCJ7ICdpcy1mcmFtZWQnOiBmcmFtZWQgfVwiXG4gICAgOnN0eWxlPVwieyBtYXhIZWlnaHQ6IGAke21heEhlaWdodH1weGAgfVwiXG4gID5cbiAgICA8c3ZnXG4gICAgICB2LWlmPVwibGF5b3V0Lm5vZGVzLmxlbmd0aCA+IDBcIlxuICAgICAgY2xhc3M9XCJzZy1taW5pLXN2Z1wiXG4gICAgICA6d2lkdGg9XCJsYXlvdXQud2lkdGhcIlxuICAgICAgOmhlaWdodD1cImxheW91dC5oZWlnaHRcIlxuICAgICAgOnZpZXdCb3g9XCJgMCAwICR7bGF5b3V0LndpZHRofSAke2xheW91dC5oZWlnaHR9YFwiXG4gICAgICBwcmVzZXJ2ZUFzcGVjdFJhdGlvPVwieE1pbllNaWQgbWVldFwiXG4gICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgIHJvbGU9XCJpbWdcIlxuICAgICAgOmFyaWEtbGFiZWw9XCJkYXRhLnRpdGxlIHx8ICdTeW5jaHJvbmljIG1pbmkgcHJldmlldydcIlxuICAgID5cbiAgICAgIDwhLS0gUmVsYXRpb25zIC0tPlxuICAgICAgPGcgY2xhc3M9XCJzZy1taW5pLWVkZ2VzXCI+XG4gICAgICAgIDxnXG4gICAgICAgICAgdi1mb3I9XCJyZWwgaW4gcmVsYXRpb25zXCJcbiAgICAgICAgICA6a2V5PVwicmVsLmlkXCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7ICdpcy1lcnJvcic6IHJlbC5pc0Vycm9yIH1cIlxuICAgICAgICA+XG4gICAgICAgICAgPHBhdGhcbiAgICAgICAgICAgIHYtZm9yPVwiKGQsIGlkeCkgaW4gcmVsLnBhdGhzXCJcbiAgICAgICAgICAgIDprZXk9XCJgJHtyZWwuaWR9LXAtJHtpZHh9YFwiXG4gICAgICAgICAgICA6ZD1cImRcIlxuICAgICAgICAgICAgY2xhc3M9XCJzZy1taW5pLXBhdGhcIlxuICAgICAgICAgICAgOmNsYXNzPVwieyAnaXMtZGFzaGVkJzogcmVsLmRhc2hlZCB9XCJcbiAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAvPlxuICAgICAgICAgIDxwb2x5Z29uXG4gICAgICAgICAgICB2LWZvcj1cIihtLCBpZHgpIGluIHJlbC5tYXJrZXJzXCJcbiAgICAgICAgICAgIDprZXk9XCJgJHtyZWwuaWR9LW0tJHtpZHh9YFwiXG4gICAgICAgICAgICA6cG9pbnRzPVwibS5wb2ludHNcIlxuICAgICAgICAgICAgOmNsYXNzPVwiYHNnLW1pbmktbWFya2VyLSR7bS5raW5kfWBcIlxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZz5cbiAgICAgIDwvZz5cblxuICAgICAgPCEtLSBVbmlmb3JtIG1pbmlhdHVyZSBjYXRlZ29yeSBib3hlcyAtLT5cbiAgICAgIDxnIGNsYXNzPVwic2ctbWluaS1ub2Rlc1wiPlxuICAgICAgICA8Z1xuICAgICAgICAgIHYtZm9yPVwibG4gaW4gbGF5b3V0Lm5vZGVzXCJcbiAgICAgICAgICA6a2V5PVwibG4uaWRcIlxuICAgICAgICAgIDpkYXRhLW1pbmktbm9kZS1pZD1cImxuLmlkXCJcbiAgICAgICAgICA6Y2xhc3M9XCJ7XG4gICAgICAgICAgICAnaXMtcm9vdCc6IGxuLm5vZGUuaXNSb290LFxuICAgICAgICAgICAgJ2lzLWVycm9yJzogQm9vbGVhbihsbi5ub2RlLmVycm9ycz8ubGVuZ3RoKSxcbiAgICAgICAgICAgICdpcy1oaWdobGlnaHRlZCc6IGlzTm9kZUhpZ2hsaWdodGVkKGxuLmlkKVxuICAgICAgICAgIH1cIlxuICAgICAgICA+XG4gICAgICAgICAgPHRpdGxlPnt7IGxuLm5vZGUuZnVsbE5hbWUgfHwgbG4ubm9kZS5uYW1lIH19PC90aXRsZT5cbiAgICAgICAgICA8cmVjdFxuICAgICAgICAgICAgOng9XCJsbi54XCJcbiAgICAgICAgICAgIDp5PVwibG4ueVwiXG4gICAgICAgICAgICA6d2lkdGg9XCJsbi53aWR0aFwiXG4gICAgICAgICAgICA6aGVpZ2h0PVwibG4uaGVpZ2h0XCJcbiAgICAgICAgICAgIHJ4PVwiMi41XCJcbiAgICAgICAgICAgIGNsYXNzPVwic2ctbWluaS1yZWN0XCJcbiAgICAgICAgICAgIDpzdHlsZT1cImxuLm5vZGUuY29sb3IgPyB7IGZpbGw6IGxuLm5vZGUuY29sb3IgfSA6IHVuZGVmaW5lZFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8dGV4dFxuICAgICAgICAgICAgOng9XCJsbi54ICsgbG4ud2lkdGggLyAyXCJcbiAgICAgICAgICAgIDp5PVwibWluaVRleHRTdGFydFkobG4pXCJcbiAgICAgICAgICAgIHRleHQtYW5jaG9yPVwibWlkZGxlXCJcbiAgICAgICAgICAgIGNsYXNzPVwic2ctbWluaS10ZXh0XCJcbiAgICAgICAgICA+XG4gICAgICAgICAgICA8dHNwYW5cbiAgICAgICAgICAgICAgdi1mb3I9XCIobGluZSwgbGkpIGluIGxuLmxpbmVzXCJcbiAgICAgICAgICAgICAgOmtleT1cImxpXCJcbiAgICAgICAgICAgICAgOng9XCJsbi54ICsgbG4ud2lkdGggLyAyXCJcbiAgICAgICAgICAgICAgOmR5PVwibGkgPT09IDAgPyAwIDogOVwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIHt7IGxpbmUgfX1cbiAgICAgICAgICAgIDwvdHNwYW4+XG4gICAgICAgICAgPC90ZXh0PlxuICAgICAgICA8L2c+XG4gICAgICA8L2c+XG4gICAgPC9zdmc+XG5cbiAgICA8ZGl2IHYtZWxzZSBjbGFzcz1cInNnLW1pbmktZW1wdHlcIj5cbiAgICAgIHt7IHJlc29sdmVkRW1wdHlMYWJlbCB9fVxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IHsgY29tcHV0ZVN5bmNocm9uaWNMYXlvdXQgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL2xheW91dCdcbmltcG9ydCB7IGNvbXB1dGVBbGxSZWxhdGlvbkdlb21ldHJpZXMgfSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL2VkZ2VHZW9tZXRyeSdcbmltcG9ydCB7IHVzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZVN5bmNocm9uaWNDYXRlZ29yeUZvY3VzJ1xuaW1wb3J0IHR5cGUge1xuICBMYXlvdXRDYXRlZ29yeU5vZGUsXG4gIFN5bmNocm9uaWNEaXJlY3RFZGdlU3R5bGUsXG4gIFN5bmNocm9uaWNHcmFwaERhdGEsXG4gIFN5bmNocm9uaWNMYXlvdXRPcHRpb25zLFxuICBTeW5jaHJvbmljTm90YXRpb24sXG4gIFN5bmNocm9uaWNPcmllbnRhdGlvblxufSBmcm9tICdzcmMvdXRpbHMvc3luY2hyb25pY0dyYXBoL3R5cGVzJ1xuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ1N5bmNocm9uaWNTdmdNaW5pUHJldmlldydcbn0pXG5cbmNvbnN0IHByb3BzID0gd2l0aERlZmF1bHRzKFxuICBkZWZpbmVQcm9wczx7XG4gICAgZGF0YTogU3luY2hyb25pY0dyYXBoRGF0YVxuICAgIG5vdGF0aW9uPzogU3luY2hyb25pY05vdGF0aW9uXG4gICAgb3JpZW50YXRpb24/OiBTeW5jaHJvbmljT3JpZW50YXRpb25cbiAgICBkaXJlY3RFZGdlU3R5bGU/OiBTeW5jaHJvbmljRGlyZWN0RWRnZVN0eWxlXG4gICAgbWF4SGVpZ2h0PzogbnVtYmVyXG4gICAgZW1wdHlMYWJlbD86IHN0cmluZ1xuICAgIC8qKiBXaGVuIHRydWUsIHJlbmRlcnMgdGhlIHN0YW5kYWxvbmUgcm91bmRlZCBjYXJkIGZyYW1lIChubyBoZWFkZXIvdG9nZ2xlIGJhcikuICovXG4gICAgZnJhbWVkPzogYm9vbGVhblxuICB9PigpLFxuICB7XG4gICAgbm90YXRpb246ICd1bWwnLFxuICAgIG9yaWVudGF0aW9uOiAnaG9yaXpvbnRhbCcsXG4gICAgZGlyZWN0RWRnZVN0eWxlOiAnc3RyYWlnaHQnLFxuICAgIG1heEhlaWdodDogMTEyLFxuICAgIGVtcHR5TGFiZWw6ICcnLFxuICAgIGZyYW1lZDogZmFsc2VcbiAgfVxuKVxuXG5jb25zdCB7IHQgfSA9IHVzZURpYWNocm9uaWNJMThuKClcbmNvbnN0IHsgZm9jdXNlZFNzY0lkIH0gPSB1c2VTeW5jaHJvbmljQ2F0ZWdvcnlGb2N1cygpXG5cbmNvbnN0IHJlc29sdmVkRW1wdHlMYWJlbCA9IGNvbXB1dGVkKCgpID0+XG4gIHByb3BzLmVtcHR5TGFiZWwgfHwgdCgnc3luY2hyb25pY1N2Zy5lbXB0eU1vZGVsJylcbilcblxuZnVuY3Rpb24gaXNOb2RlSGlnaGxpZ2h0ZWQgKG5vZGVJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBCb29sZWFuKGZvY3VzZWRTc2NJZC52YWx1ZSAmJiBmb2N1c2VkU3NjSWQudmFsdWUgPT09IG5vZGVJZClcbn1cblxuY29uc3QgRU1QVFlfU0VUOiBSZWFkb25seVNldDxzdHJpbmc+ID0gbmV3IFNldCgpXG5cbmNvbnN0IGxheW91dE9wdGlvbnMgPSBjb21wdXRlZDxTeW5jaHJvbmljTGF5b3V0T3B0aW9ucz4oKCkgPT4gKHtcbiAgb3JpZW50YXRpb246IHByb3BzLm9yaWVudGF0aW9uLFxuICBub3RhdGlvbjogcHJvcHMubm90YXRpb24sXG4gIGRlc2NyaXB0ZW1zTW9kZTogJ25vbmUnLFxuICBzaG9ydGVuRGVzY3JpcHRlbXM6IGZhbHNlLFxuICBkaXJlY3RFZGdlU3R5bGU6IHByb3BzLmRpcmVjdEVkZ2VTdHlsZSxcbiAgY29tcGFjdDogdHJ1ZSxcbiAgbWluaTogdHJ1ZSxcbiAgY29sbGFwc2VkTm9kZUlkczogRU1QVFlfU0VUXG59KSlcblxuY29uc3QgbGF5b3V0ID0gY29tcHV0ZWQoKCkgPT4gY29tcHV0ZVN5bmNocm9uaWNMYXlvdXQocHJvcHMuZGF0YSwgbGF5b3V0T3B0aW9ucy52YWx1ZSkpXG5jb25zdCByZWxhdGlvbnMgPSBjb21wdXRlZCgoKSA9PiBjb21wdXRlQWxsUmVsYXRpb25HZW9tZXRyaWVzKGxheW91dC52YWx1ZSwgbGF5b3V0T3B0aW9ucy52YWx1ZSkpXG5cbmZ1bmN0aW9uIG1pbmlUZXh0U3RhcnRZKGxuOiBMYXlvdXRDYXRlZ29yeU5vZGUpOiBudW1iZXIge1xuICBjb25zdCB0b3RhbEggPSAobG4ubGluZXMubGVuZ3RoIC0gMSkgKiA4LjVcbiAgcmV0dXJuIGxuLnkgKyBsbi5oZWlnaHQgLyAyIC0gdG90YWxIIC8gMiArIDIuM1xufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uc3luY2hyb25pYy1zdmctbWluaS1wcmV2aWV3IHtcbiAgd2lkdGg6IDEwMCU7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogZmxleC1zdGFydDtcbiAgb3ZlcmZsb3cteDogYXV0bztcbiAgb3ZlcmZsb3cteTogaGlkZGVuO1xuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICBib3JkZXItcmFkaXVzOiAzcHg7XG59XG5cbi5zeW5jaHJvbmljLXN2Zy1taW5pLXByZXZpZXcuaXMtZnJhbWVkIHtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk0KTtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NiZDVlMTtcbiAgYm9yZGVyLXJhZGl1czogNXB4O1xuICBwYWRkaW5nOiAzcHggNHB4O1xufVxuXG4uc2ctbWluaS1zdmcge1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogYXV0bztcbiAgbWF4LWhlaWdodDogaW5oZXJpdDtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5zZy1taW5pLXBhdGgge1xuICBzdHJva2U6ICM0NzU1Njk7XG4gIHN0cm9rZS13aWR0aDogMC45NTtcbiAgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kO1xuICBzdHJva2UtbGluZWpvaW46IHJvdW5kO1xufVxuXG4uc2ctbWluaS1wYXRoLmlzLWRhc2hlZCB7XG4gIHN0cm9rZS1kYXNoYXJyYXk6IDIgMS41O1xufVxuXG4uaXMtZXJyb3IgLnNnLW1pbmktcGF0aCB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbn1cblxuLnNnLW1pbmktbWFya2VyLWhvbGxvdy1kaWFtb25kLFxuLnNnLW1pbmktbWFya2VyLWhvbGxvdy10cmlhbmdsZSB7XG4gIGZpbGw6ICNmZmZmZmY7XG4gIHN0cm9rZTogIzQ3NTU2OTtcbiAgc3Ryb2tlLXdpZHRoOiAwLjk1O1xuICBzdHJva2UtbGluZWpvaW46IHJvdW5kO1xufVxuXG4uc2ctbWluaS1tYXJrZXItc29saWQtdHJpYW5nbGUge1xuICBmaWxsOiAjNDc1NTY5O1xuICBzdHJva2U6IG5vbmU7XG59XG5cbi5pcy1lcnJvciAuc2ctbWluaS1tYXJrZXItaG9sbG93LWRpYW1vbmQsXG4uaXMtZXJyb3IgLnNnLW1pbmktbWFya2VyLWhvbGxvdy10cmlhbmdsZSB7XG4gIHN0cm9rZTogI2RjMjYyNjtcbn1cblxuLmlzLWVycm9yIC5zZy1taW5pLW1hcmtlci1zb2xpZC10cmlhbmdsZSB7XG4gIGZpbGw6ICNkYzI2MjY7XG59XG5cbi5zZy1taW5pLXJlY3Qge1xuICBmaWxsOiAjZmZmZmZmO1xuICBzdHJva2U6ICM2NDc0OGI7XG4gIHN0cm9rZS13aWR0aDogMC44NTtcbn1cblxuLmlzLWVycm9yIC5zZy1taW5pLXJlY3Qge1xuICBzdHJva2U6ICNkYzI2MjY7XG4gIHN0cm9rZS13aWR0aDogMS4yO1xufVxuXG4uaXMtaGlnaGxpZ2h0ZWQgLnNnLW1pbmktcmVjdCB7XG4gIGZpbGw6ICNmZWYwOGEgIWltcG9ydGFudDtcbiAgc3Ryb2tlOiAjZWFiMzA4ICFpbXBvcnRhbnQ7XG4gIHN0cm9rZS13aWR0aDogMS44ICFpbXBvcnRhbnQ7XG59XG5cbi5pcy1oaWdobGlnaHRlZCAuc2ctbWluaS10ZXh0IHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgZmlsbDogIzc4MzUwZjtcbn1cblxuLnNnLW1pbmktdGV4dCB7XG4gIGZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZjtcbiAgZm9udC1zaXplOiA2LjhweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgZmlsbDogIzBmMTcyYTtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG59XG5cbi5pcy1yb290IC5zZy1taW5pLXRleHQge1xuICBmb250LXdlaWdodDogNjAwO1xufVxuXG4uc2ctbWluaS1lbXB0eSB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgY29sb3I6ICM5NGEzYjg7XG4gIHBhZGRpbmc6IDhweDtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBNb2R1bGFyIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSAoR0RDKSB0aXRsZSBiYW5uZXIgZm9yIGEgc3BlY2lmaWMgbW9tZW50LlxuICAgIC0gRGlzcGxheXMgdGhlIG1vZGVsJ3MgR0RDIGNvbG9yIChvciBuZXV0cmFsIHNsYXRlIHdoZW4gdW5jb2xvcmVkKVxuICAgIC0gQ2xpY2tpbmcgdGhlIGJhbm5lciB0ZXh0IG9wZW5zIGEgaGllcmFyY2hpY2FsIG1lbnUgdG8gYXNzaWduIGFuIGV4aXN0aW5nXG4gICAgICBHREMgb3IgY3JlYXRlIGEgbmV3IHRvcC1sZXZlbCBHREMgdW5kZXIgTW9kZWxcbiAgICAtIEhvdmVyaW5nIGFuIGFzc2lnbmVkIGJhbm5lciByZXZlYWxzIHRoZSBxdWljayByZW1vdmUgbWVudSBidXR0b25cbiAgLS0+XG4gIDxkaXZcbiAgICBjbGFzcz1cImdkYy10YWctYmFubmVyXCJcbiAgICA6Y2xhc3M9XCJ7XG4gICAgICB1bmFzc2lnbmVkOiAhZ2RjLFxuICAgICAgJ3VuY29sb3JlZC1nZGMnOiAhIWdkYyAmJiAhaGFzRXhwbGljaXRDb2xvcixcbiAgICAgICdtZW51LW9wZW4nOiBpc01lbnVPcGVuIHx8IGlzUGlja2VyT3BlbixcbiAgICAgICdpcy1pbnRlcmFjdGl2ZSc6IGhhc1BpY2tlclxuICAgIH1cIlxuICAgIDpzdHlsZT1cImJhbm5lclN0eWxlXCJcbiAgICA6dGl0bGU9XCJnZGMgPyBnZGMuZnVsbE5hbWUgOiB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmFzc2lnbkdkY01lbnVUaXRsZScpXCJcbiAgPlxuICAgIDxxLWljb25cbiAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3hcIlxuICAgICAgc2l6ZT1cIjE1cHhcIlxuICAgICAgY2xhc3M9XCJnZGMtZC1pY29uXCJcbiAgICAgIDpjbGFzcz1cIntcbiAgICAgICAgJ29uLWNvbG9yZWQnOiBoYXNFeHBsaWNpdENvbG9yLFxuICAgICAgICAnb24tbmV1dHJhbCc6ICFoYXNFeHBsaWNpdENvbG9yXG4gICAgICB9XCJcbiAgICAvPlxuXG4gICAgPHNwYW4gY2xhc3M9XCJnZGMtYmFubmVyLWxhYmVsXCI+XG4gICAgICA8dGVtcGxhdGUgdi1pZj1cImdkY1wiPlxuICAgICAgICB7eyBnZGMucGFyZW50TmFtZSA/IGAke2dkYy5wYXJlbnROYW1lfSDigLogYCA6ICcnIH19e3sgZ2RjLm5hbWUgfX1cbiAgICAgIDwvdGVtcGxhdGU+XG4gICAgICA8dGVtcGxhdGUgdi1lbHNlPlxuICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnVuYXNzaWduZWRCYW5uZXInKSB9fVxuICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgPCEtLSBIaWVyYXJjaGljYWwgR0RDIGFzc2lnbm1lbnQgLyBjcmVhdGlvbiBtZW51IG9uIGJhbm5lciB0ZXh0IGNsaWNrIC0tPlxuICAgICAgPHEtbWVudVxuICAgICAgICB2LWlmPVwiaGFzUGlja2VyXCJcbiAgICAgICAgdi1tb2RlbD1cImlzUGlja2VyT3BlblwiXG4gICAgICAgIGF1dG8tY2xvc2VcbiAgICAgICAgYW5jaG9yPVwiYm90dG9tIGxlZnRcIlxuICAgICAgICBzZWxmPVwidG9wIGxlZnRcIlxuICAgICAgPlxuICAgICAgICA8cS1saXN0IGRlbnNlIGNsYXNzPVwiZ2RjLXBpY2tlci1saXN0XCI+XG4gICAgICAgICAgPHEtaXRlbS1sYWJlbCBoZWFkZXIgY2xhc3M9XCJnZGMtcGlja2VyLWhlYWRlclwiPlxuICAgICAgICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5hc3NpZ25HZGNNZW51VGl0bGUnKSB9fVxuICAgICAgICAgIDwvcS1pdGVtLWxhYmVsPlxuXG4gICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgdi1mb3I9XCJpdGVtIGluIGZsYXRIaWVyYXJjaHlJdGVtc1wiXG4gICAgICAgICAgICA6a2V5PVwiaXRlbS5ub2RlLmlkXCJcbiAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgOmFjdGl2ZT1cImdkYz8uaWQgPT09IGl0ZW0ubm9kZS5pZFwiXG4gICAgICAgICAgICBhY3RpdmUtY2xhc3M9XCJnZGMtcGlja2VyLWFjdGl2ZS1pdGVtXCJcbiAgICAgICAgICAgIEBjbGljaz1cIm9uU2VsZWN0R2RjKGl0ZW0ubm9kZS5pZClcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgIGNsYXNzPVwicm93IGl0ZW1zLWNlbnRlciBuby13cmFwIGdkYy1waWNrZXItcm93XCJcbiAgICAgICAgICAgICAgICA6c3R5bGU9XCJ7IHBhZGRpbmdMZWZ0OiBgJHsoaXRlbS5ub2RlLmRlcHRoIC0gMSkgKiAxNH1weGAgfVwiXG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8c3BhbiB2LWlmPVwiaXRlbS5jb25uZWN0b3JcIiBjbGFzcz1cInBpY2tlci1icmFuY2gtZ2x5cGhcIj57eyBpdGVtLmNvbm5lY3RvciB9fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAgZ2RjLXBpY2tlci1jaGlwXCJcbiAgICAgICAgICAgICAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBpdGVtLm5vZGUuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCJcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICAgICAgICAgIG5hbWU9XCJtZGktYWxwaGEtZC1ib3hcIlxuICAgICAgICAgICAgICAgICAgICBzaXplPVwiMTVweFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicGlja2VyLWQtaWNvblwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJlbGxpcHNpc1wiPnt7IGl0ZW0ubm9kZS5uYW1lIH19PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIHYtaWY9XCJnZGM/LmlkID09PSBpdGVtLm5vZGUuaWRcIiBzaWRlPlxuICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktY2hlY2tcIiBzaXplPVwieHNcIiBjb2xvcj1cInByaW1hcnlcIiAvPlxuICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICA8L3EtaXRlbT5cblxuICAgICAgICAgIDxxLXNlcGFyYXRvciBjbGFzcz1cInEtbXkteHNcIiAvPlxuXG4gICAgICAgICAgPHEtaXRlbSBjbGlja2FibGUgQGNsaWNrPVwib25DcmVhdGVSb290R2RjXCI+XG4gICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIHN0eWxlPVwibWluLXdpZHRoOiAyNnB4O1wiPlxuICAgICAgICAgICAgICA8cS1pY29uIG5hbWU9XCJtZGktcGx1cy1jaXJjbGUtb3V0bGluZVwiIHNpemU9XCJ4c1wiIGNvbG9yPVwicHJpbWFyeVwiIC8+XG4gICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uIGNsYXNzPVwidGV4dC1wcmltYXJ5IHRleHQtd2VpZ2h0LW1lZGl1bVwiPlxuICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmNyZWF0ZU5ld1Jvb3RHZGMnKSB9fVxuICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgPC9xLWxpc3Q+XG4gICAgICA8L3EtbWVudT5cbiAgICA8L3NwYW4+XG5cbiAgICA8c3BhbiB2LWlmPVwiZ2RjICYmIGlzUGl2b3RNYXRjaFwiIGNsYXNzPVwicGl2b3QtbWF0Y2gtcGlsbFwiPlxuICAgICAge3sgdCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5waXZvdFRhZycpIH19XG4gICAgPC9zcGFuPlxuXG4gICAgPHEtYnRuXG4gICAgICB2LWlmPVwiZ2RjXCJcbiAgICAgIGZsYXRcbiAgICAgIGRlbnNlXG4gICAgICByb3VuZFxuICAgICAgc2l6ZT1cInhzXCJcbiAgICAgIGljb249XCJtZGktZG90cy12ZXJ0aWNhbFwiXG4gICAgICBjbGFzcz1cImdkYy1iYW5uZXItbWVudS1idG5cIlxuICAgICAgOmFyaWEtbGFiZWw9XCJ0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LmdkY01lbnVUb29sdGlwJylcIlxuICAgICAgOnRpdGxlPVwidCgnZGlhY2hyb25pY1ZpZXdzLmFsaWdubWVudC5nZGNNZW51VG9vbHRpcCcpXCJcbiAgICAgIEBjbGljay5zdG9wXG4gICAgPlxuICAgICAgPHEtbWVudVxuICAgICAgICB2LW1vZGVsPVwiaXNNZW51T3BlblwiXG4gICAgICAgIGF1dG8tY2xvc2VcbiAgICAgICAgYW5jaG9yPVwiYm90dG9tIHJpZ2h0XCJcbiAgICAgICAgc2VsZj1cInRvcCByaWdodFwiXG4gICAgICA+XG4gICAgICAgIDxxLWxpc3QgZGVuc2Ugc3R5bGU9XCJtaW4td2lkdGg6IDE5MHB4O1wiPlxuICAgICAgICAgIDxxLWl0ZW0gY2xpY2thYmxlIEBjbGljaz1cIm9uQ2xpY2tSZW1vdmVcIj5cbiAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbiBhdmF0YXIgc3R5bGU9XCJtaW4td2lkdGg6IDI4cHg7XCI+XG4gICAgICAgICAgICAgIDxxLWljb24gbmFtZT1cIm1kaS1saW5rLXZhcmlhbnQtb2ZmXCIgc2l6ZT1cInhzXCIgY29sb3I9XCJuZWdhdGl2ZVwiIC8+XG4gICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuYWxpZ25tZW50LnJlbW92ZUdkY0FjdGlvbicpIH19XG4gICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICA8L3EtbGlzdD5cbiAgICAgIDwvcS1tZW51PlxuICAgIDwvcS1idG4+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGNvbXB1dGVkLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7IEdkY05vZGUsIEdkY1Zpc3VhbE1ldGEgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90eXBlcydcblxuaW50ZXJmYWNlIEZsYXRIaWVyYXJjaHlJdGVtIHtcbiAgbm9kZTogR2RjTm9kZVxuICBjb25uZWN0b3I6IHN0cmluZ1xufVxuXG5kZWZpbmVPcHRpb25zKHtcbiAgbmFtZTogJ0RpYWNocm9uaWNNb21lbnRCYW5uZXInXG59KVxuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgLyoqIEFzc2lnbmVkIEdlbmVyaWMgRGlhY2hyb25pYyBDYXRlZ29yeSBub2RlLCBvciBudWxsIGlmIHVuYXNzaWduZWQuICovXG4gIGdkYzogR2RjTm9kZSB8IG51bGxcbiAgLyoqIFZpc3VhbCBwYWxldHRlIGRlcml2ZWQgc3RyaWN0bHkgZnJvbSB0aGUgR0RDIG1vZGVsIGNvbG9yIChvciBuZXV0cmFsKS4gKi9cbiAgZ2RjTWV0YTogR2RjVmlzdWFsTWV0YVxuICAvKiogT3B0aW9uYWwgcm9vdCBHREMgdHJlZSBub2RlcyBmb3IgdGhlIGhpZXJhcmNoaWNhbCBhc3NpZ25tZW50IG1lbnUuICovXG4gIGdkY1Jvb3RzPzogR2RjTm9kZVtdXG4gIC8qKiBPcHRpb25hbCBHREMgbWFwIHVzZWQgdG8gcmVzb2x2ZSBlYWNoIGNhdGVnb3J5J3MgbW9kZWwgY29sb3IgaW4gdGhlIHBpY2tlci4gKi9cbiAgZ2RjTWFwPzogUmVjb3JkPHN0cmluZywgR2RjTm9kZT5cbiAgLyoqIE9wdGlvbmFsIHBpdm90IGhpZ2hsaWdodCBiYWRnZSAodXNlZCBpbiBTZXF1ZW5jZSBBbGlnbm1lbnQpLiAqL1xuICBpc1Bpdm90TWF0Y2g/OiBib29sZWFuXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAncmVtb3ZlJyk6IHZvaWRcbiAgKGU6ICdzZWxlY3RHZGMnLCBjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkXG4gIChlOiAnY3JlYXRlUm9vdEdkYycpOiB2b2lkXG59PigpXG5cbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuY29uc3QgaXNNZW51T3BlbiA9IHJlZihmYWxzZSlcbmNvbnN0IGlzUGlja2VyT3BlbiA9IHJlZihmYWxzZSlcblxuY29uc3QgaGFzUGlja2VyID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuZ2RjUm9vdHMgIT09IHVuZGVmaW5lZClcbmNvbnN0IGhhc0V4cGxpY2l0Q29sb3IgPSBjb21wdXRlZCgoKSA9PiBCb29sZWFuKHByb3BzLmdkYz8uY29sb3I/LnRyaW0oKSkpXG5cbmNvbnN0IGJhbm5lclN0eWxlID0gY29tcHV0ZWQoKCkgPT4ge1xuICBpZiAoIXByb3BzLmdkYykgcmV0dXJuIHVuZGVmaW5lZFxuICBpZiAoaGFzRXhwbGljaXRDb2xvci52YWx1ZSkge1xuICAgIHJldHVybiB7XG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IHByb3BzLmdkY01ldGEuYmFkZ2VCZyxcbiAgICAgIGNvbG9yOiAnI2ZmZmZmZidcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjFmNWY5JyxcbiAgICBjb2xvcjogJyMxZTI5M2InXG4gIH1cbn0pXG5cbmNvbnN0IGZsYXRIaWVyYXJjaHlJdGVtcyA9IGNvbXB1dGVkPEZsYXRIaWVyYXJjaHlJdGVtW10+KCgpID0+IHtcbiAgY29uc3Qgcm9vdHMgPSBwcm9wcy5nZGNSb290cyA/PyBbXVxuICBjb25zdCBpdGVtczogRmxhdEhpZXJhcmNoeUl0ZW1bXSA9IFtdXG5cbiAgZnVuY3Rpb24gd2FsayAobm9kZTogR2RjTm9kZSwgaXNMYXN0OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgY29ubmVjdG9yID0gbm9kZS5kZXB0aCA+IDEgPyAoaXNMYXN0ID8gJ+KUlOKUgCcgOiAn4pSc4pSAJykgOiAnJ1xuICAgIGl0ZW1zLnB1c2goeyBub2RlLCBjb25uZWN0b3IgfSlcbiAgICBub2RlLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkLCBpZHgpID0+IHtcbiAgICAgIHdhbGsoY2hpbGQsIGlkeCA9PT0gbm9kZS5jaGlsZHJlbi5sZW5ndGggLSAxKVxuICAgIH0pXG4gIH1cblxuICByb290cy5mb3JFYWNoKChyb290LCBpZHgpID0+IHtcbiAgICB3YWxrKHJvb3QsIGlkeCA9PT0gcm9vdHMubGVuZ3RoIC0gMSlcbiAgfSlcbiAgcmV0dXJuIGl0ZW1zXG59KVxuXG4vLyBBbHdheXMgY2xvc2UgbWVudXMgd2hlbiB0aGUgdW5kZXJseWluZyBHREMgY2hhbmdlcyAoZS5nLiBVbmRvIC8gUmVkbylcbndhdGNoKFxuICAoKSA9PiBwcm9wcy5nZGM/LmlkLFxuICAoKSA9PiB7XG4gICAgaXNNZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gICAgaXNQaWNrZXJPcGVuLnZhbHVlID0gZmFsc2VcbiAgfVxuKVxuXG5mdW5jdGlvbiBvbkNsaWNrUmVtb3ZlICgpOiB2b2lkIHtcbiAgaXNNZW51T3Blbi52YWx1ZSA9IGZhbHNlXG4gIGVtaXQoJ3JlbW92ZScpXG59XG5cbmZ1bmN0aW9uIG9uU2VsZWN0R2RjIChjYXRlZ29yeUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgaXNQaWNrZXJPcGVuLnZhbHVlID0gZmFsc2VcbiAgZW1pdCgnc2VsZWN0R2RjJywgY2F0ZWdvcnlJZClcbn1cblxuZnVuY3Rpb24gb25DcmVhdGVSb290R2RjICgpOiB2b2lkIHtcbiAgaXNQaWNrZXJPcGVuLnZhbHVlID0gZmFsc2VcbiAgZW1pdCgnY3JlYXRlUm9vdEdkYycpXG59XG5cbmZ1bmN0aW9uIG9wZW5QaWNrZXIgKCk6IHZvaWQge1xuICBpZiAoaGFzUGlja2VyLnZhbHVlKSB7XG4gICAgaXNQaWNrZXJPcGVuLnZhbHVlID0gdHJ1ZVxuICB9XG59XG5cbmRlZmluZUV4cG9zZSh7XG4gIG9wZW5QaWNrZXJcbn0pXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZGMtZC1pY29uIHtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5nZGMtZC1pY29uLm9uLWNvbG9yZWQge1xuICBjb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkyKTtcbn1cblxuLmdkYy1kLWljb24ub24tbmV1dHJhbCB7XG4gIGNvbG9yOiAjMWUyOTNiO1xufVxuXG4uZ2RjLXRhZy1iYW5uZXIudW5jb2xvcmVkLWdkYyAuZ2RjLWJhbm5lci1tZW51LWJ0biB7XG4gIGNvbG9yOiAjNDc1NTY5O1xufVxuXG4uZ2RjLXRhZy1iYW5uZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDVweDtcbiAgcGFkZGluZzogM3B4IDZweDtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBmb250LXdlaWdodDogNzAwO1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDAsIDAsIDAuMjUpO1xuICBib3JkZXItYm90dG9tOiBub25lO1xuICBib3JkZXItcmFkaXVzOiAzcHggM3B4IDAgMDtcbiAgdXNlci1zZWxlY3Q6IG5vbmU7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xufVxuXG4uZ2RjLXRhZy1iYW5uZXIuaXMtaW50ZXJhY3RpdmUgLmdkYy1iYW5uZXItbGFiZWwge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5nZGMtdGFnLWJhbm5lci5pcy1pbnRlcmFjdGl2ZSAuZ2RjLWJhbm5lci1sYWJlbDpob3ZlciB7XG4gIHRleHQtZGVjb3JhdGlvbjogdW5kZXJsaW5lO1xufVxuXG4uZ2RjLXRhZy1iYW5uZXIudW5hc3NpZ25lZCB7XG4gIGJhY2tncm91bmQ6ICNmMWYzZjU7XG4gIGNvbG9yOiAjNjY2O1xuICBmb250LXdlaWdodDogNDAwO1xuICBmb250LXN0eWxlOiBpdGFsaWM7XG4gIGJvcmRlci1zdHlsZTogZGFzaGVkO1xufVxuXG4uZ2RjLWJhbm5lci1sYWJlbCB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICBmbGV4OiAxO1xufVxuXG4ucGl2b3QtbWF0Y2gtcGlsbCB7XG4gIGJhY2tncm91bmQ6ICNmZWYwOGE7XG4gIGNvbG9yOiAjNzgzNTBmO1xuICBmb250LXNpemU6IDlweDtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgcGFkZGluZzogMCA0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbiAgZmxleC1zaHJpbms6IDA7XG59XG5cbi5nZGMtYmFubmVyLW1lbnUtYnRuIHtcbiAgb3BhY2l0eTogMDtcbiAgY29sb3I6ICNmZmY7XG4gIHdpZHRoOiAxOHB4O1xuICBoZWlnaHQ6IDE4cHg7XG4gIG1pbi13aWR0aDogMThweDtcbiAgbWluLWhlaWdodDogMThweDtcbiAgcGFkZGluZzogMDtcbiAgZmxleC1zaHJpbms6IDA7XG4gIHRyYW5zaXRpb246IG9wYWNpdHkgMC4xMnMgZWFzZTtcbn1cblxuLmdkYy10YWctYmFubmVyOmhvdmVyIC5nZGMtYmFubmVyLW1lbnUtYnRuLFxuLmdkYy10YWctYmFubmVyOmZvY3VzLXdpdGhpbiAuZ2RjLWJhbm5lci1tZW51LWJ0bixcbi5nZGMtdGFnLWJhbm5lci5tZW51LW9wZW4gLmdkYy1iYW5uZXItbWVudS1idG4ge1xuICBvcGFjaXR5OiAxO1xufVxuXG4uZ2RjLXBpY2tlci1saXN0IHtcbiAgbWluLXdpZHRoOiAyMjBweDtcbiAgbWF4LXdpZHRoOiAzMjBweDtcbiAgbWF4LWhlaWdodDogMzIwcHg7XG4gIG92ZXJmbG93LXk6IGF1dG87XG59XG5cbi5nZGMtcGlja2VyLWhlYWRlciB7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgcGFkZGluZzogNnB4IDEycHggNHB4IDEycHg7XG4gIGNvbG9yOiAjNDc1NTY5O1xufVxuXG4uZ2RjLXBpY2tlci1yb3cge1xuICBnYXA6IDVweDtcbiAgZm9udC1zaXplOiAxMnB4O1xufVxuXG4ucGlja2VyLWJyYW5jaC1nbHlwaCB7XG4gIGZvbnQtZmFtaWx5OiB1aS1tb25vc3BhY2UsIFNGTW9uby1SZWd1bGFyLCBNZW5sbywgbW9ub3NwYWNlO1xuICBjb2xvcjogIzk0YTNiODtcbiAgZm9udC1zaXplOiAxMXB4O1xufVxuXG4uZ2RjLXBpY2tlci1jaGlwIHtcbiAgZ2FwOiA0cHg7XG4gIHBhZGRpbmc6IDFweCA1cHggMXB4IDJweDtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xuICBtaW4td2lkdGg6IDA7XG59XG5cbi5waWNrZXItZC1pY29uIHtcbiAgY29sb3I6ICMxZTI5M2I7XG4gIGZsZXgtc2hyaW5rOiAwO1xufVxuXG4uZ2RjLXBpY2tlci1hY3RpdmUtaXRlbSB7XG4gIGJhY2tncm91bmQ6ICNlM2YyZmQ7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9ob2lzdGVkXzIiLCJfaG9pc3RlZF81IiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9ub3JtYWxpemVDbGFzcyIsIl9ub3JtYWxpemVTdHlsZSIsIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX0ZyYWdtZW50IiwiX3JlbmRlckxpc3QiLCJfaG9pc3RlZF8zIiwiX2hvaXN0ZWRfNCIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlVk5vZGUiLCJfY3JlYXRlVGV4dFZOb2RlIiwiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfY3JlYXRlQ29tbWVudFZOb2RlIiwiX3dpdGhNb2RpZmllcnMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFrQk8sU0FBUyx5QkFBMEI7QUFDeEMsUUFBTSxRQUFRLGdCQUFBO0FBQ2QsUUFBTSxTQUFTLGtCQUFBO0FBQ2YsUUFBTSxVQUFVLFdBQUE7QUFNaEIsV0FBUyxrQkFBbUIsWUFBb0IsVUFBd0I7QUFDdEUsVUFBTSxxQ0FBcUMsWUFBWSxRQUFRO0FBQy9ELFdBQU8sWUFBWSxJQUFJO0FBQUEsRUFDekI7QUFNQSxXQUFTLG9CQUFxQixZQUFvQixVQUF3QjtBQUN4RSxVQUFNLGdDQUFnQyxZQUFZLFFBQVE7QUFDMUQsV0FBTyxZQUFZLElBQUk7QUFBQSxFQUN6QjtBQU9BLFdBQVMsaUJBQ1AsZ0JBQ0EsZUFDQSxVQUNBLFlBQ0EsaUJBQ007QUFDTixVQUFNLE9BQU8sTUFBTSxRQUFBO0FBQ25CLFlBQVE7QUFBQSxNQUNOLG1CQUFtQixVQUFVLFdBQVcsZUFBZTtBQUFBLElBQUE7QUFFekQsUUFBSTtBQUNGLGlCQUFXLFNBQVMsZ0JBQWdCO0FBQ2xDLGFBQUssc0JBQ0YsTUFBTSxDQUFDLFVBQVU7QUFDaEIsZ0JBQU0sU0FBUztBQUNmLGlCQUNFLE9BQU8sNkJBQTZCLE1BQU0sU0FDMUMsT0FBTyxVQUFVLE1BQU07QUFBQSxRQUUzQixDQUFDLEVBQ0EsT0FBQTtBQUFBLE1BQ0w7QUFDQSxXQUFLLE9BQU8sS0FBSztBQUFBLFFBQ2YsSUFBSTtBQUFBLFFBQ0osNkJBQTZCLENBQUMsRUFBRSxJQUFJLGVBQWU7QUFBQSxNQUFBLENBQ3BEO0FBQ0QsY0FBUSxrQkFBQTtBQUNSLGFBQU8sWUFBWSxJQUFJO0FBQUEsSUFDekIsU0FBUyxPQUFPO0FBQ2QsVUFBSSxRQUFRLG1CQUFtQjtBQUM3QixnQkFBUSxvQkFBQTtBQUFBLE1BQ1Y7QUFDQSxZQUFNO0FBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFPQSxXQUFTLHVCQUNQLE1BQ0EsV0FDQSxVQUNBLFlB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
