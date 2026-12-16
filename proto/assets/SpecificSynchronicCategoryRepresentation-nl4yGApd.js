import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { a as DragElement, D as DropZone } from "./DropZone-DuenLU6H.js";
import { a4 as defineComponent, r as ref, bL as reactive, e as computed, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, au as createBaseVNode, a9 as createCommentVNode, ay as normalizeClass, az as resolveComponent, aA as normalizeStyle, ag as Fragment, ah as renderList, af as createVNode, a6 as createBlock, a8 as withCtx, ak as toDisplayString, aj as createTextVNode, S as SpecificSynchronicCategory, u as useProjectStore, aC as withKeys, W as QBtn, bz as QCheckbox, b as useInterfaceStore, bU as storeToRefs, aB as QInput, al as withModifiers, ai as withDirectives, $ as QIcon } from "./index-Df3EhI8O.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { a as QItem, b as QItemSection, Q as QMenu } from "./QMenu-BwrWUEip.js";
import { Q as QList } from "./QList-Dwk8zVYo.js";
import { Q as QBadge } from "./QBadge-DEJ71Q7a.js";
import { C as ClosePopup } from "./ClosePopup-f3a33tc3.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { s as stripContextFromName } from "./util-Ce-O5Z6W.js";
import { J as JustificationRepresentation, D as DescriptemRepresentation } from "./JustificationRepresentation-Bn2rTv8x.js";
import { Q as QSelect } from "./QSelect-B5I4aG_s.js";
import { C as ColorizeIcon } from "./ColorizeIcon-CcHDpALC.js";
import { N as NoteIcon } from "./NoteIcon-DGx7T3QL.js";
import { E as ElementMenu } from "./ElementMenu-DO9y4S2G.js";
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "SpecificSynchronicCategoryRelation",
  props: {
    childrenCount: { type: Number, default: 1 },
    direction: { type: String, default: "horizontal" },
    type: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const container = ref(null);
    const dimensions = reactive({
      width: 100,
      height: 100
    });
    const strokeWidth = ref(1);
    const symbolHalfWidth = computed(() => {
      return 20;
    });
    const symbolHalfHeight = computed(() => {
      const count = props.childrenCount;
      return 6 / 1.05 ** count;
    });
    const isAggregation = computed(() => props.type === "aggregation");
    const isSpecialization = computed(() => props.type === "specialization");
    const isProperty = computed(() => props.childrenCount === 0);
    const parentPosition = computed(() => ({
      x: dimensions.width,
      y: dimensions.height / 2
    }));
    const barPosition = computed(() => ({
      x: dimensions.width / 2,
      y: dimensions.height / props.childrenCount / 2
    }));
    const __returned__ = { props, container, dimensions, strokeWidth, symbolHalfWidth, symbolHalfHeight, isAggregation, isSpecialization, isProperty, parentPosition, barPosition };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$4 = {
  ref: "container",
  class: "tree-box",
  style: { width: "100%", height: "100%", position: "relative" }
};
const _hoisted_2$3 = {
  viewBox: "0 0 100 100",
  preserveAspectRatio: "none",
  xmlns: "http://www.w3.org/2000/svg"
};
const _hoisted_3$3 = ["data-children-count"];
const _hoisted_4$3 = ["y1", "y2", "stroke-width"];
const _hoisted_5$3 = ["y1", "x2", "y2", "stroke-width"];
const _hoisted_6$3 = ["d", "stroke-width"];
const _hoisted_7$2 = ["d", "stroke-width"];
const _hoisted_8$2 = ["d", "stroke-width"];
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$4, [
    (openBlock(), createElementBlock("svg", _hoisted_2$3, [
      createBaseVNode("g", {
        class: normalizeClass($props.direction),
        "data-children-count": $props.childrenCount
      }, [
        $props.childrenCount > 1 ? (openBlock(), createElementBlock("line", {
          key: 0,
          "vector-effect": "non-scaling-stroke",
          x1: 0,
          y1: $setup.barPosition.y,
          x2: 0,
          y2: $setup.dimensions.height - $setup.barPosition.y,
          stroke: "black",
          "stroke-width": $setup.strokeWidth,
          class: "relation-perpendicular"
        }, null, 8, _hoisted_4$3)) : createCommentVNode("", true),
        createBaseVNode("line", {
          "vector-effect": "non-scaling-stroke",
          x1: 0,
          y1: $setup.parentPosition.y,
          x2: $setup.parentPosition.x,
          y2: $setup.parentPosition.y,
          stroke: "black",
          "stroke-width": $setup.strokeWidth,
          class: "relation-line"
        }, null, 8, _hoisted_5$3),
        $setup.isAggregation ? (openBlock(), createElementBlock("path", {
          key: 1,
          "vector-effect": "non-scaling-stroke",
          d: `M${$setup.parentPosition.x} ${$setup.parentPosition.y} l -${$setup.symbolHalfWidth} -${$setup.symbolHalfHeight} l -${$setup.symbolHalfWidth} ${$setup.symbolHalfHeight} l ${$setup.symbolHalfWidth} ${$setup.symbolHalfHeight} Z`,
          fill: "white",
          stroke: "black",
          "stroke-width": $setup.strokeWidth
        }, null, 8, _hoisted_6$3)) : createCommentVNode("", true),
        $setup.isSpecialization ? (openBlock(), createElementBlock("path", {
          key: 2,
          d: `M${$setup.parentPosition.x} ${$setup.parentPosition.y} l -${2 * $setup.symbolHalfWidth} -${2 * $setup.symbolHalfHeight} l 0 ${4 * $setup.symbolHalfHeight} Z`,
          fill: "white",
          stroke: "black",
          "stroke-width": $setup.strokeWidth
        }, null, 8, _hoisted_7$2)) : createCommentVNode("", true),
        $setup.isProperty ? (openBlock(), createElementBlock("path", {
          key: 3,
          d: `M${$setup.parentPosition.x - $setup.symbolHalfWidth} ${$setup.parentPosition.y - $setup.symbolHalfHeight} l ${$setup.symbolHalfWidth} ${$setup.symbolHalfHeight} l -${$setup.symbolHalfWidth} ${$setup.symbolHalfHeight}`,
          fill: "none",
          stroke: "black",
          "stroke-width": $setup.strokeWidth
        }, null, 8, _hoisted_8$2)) : createCommentVNode("", true)
      ], 10, _hoisted_3$3)
    ]))
  ], 512);
}
const SpecificSynchronicCategoryRelation = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4], ["__scopeId", "data-v-73d73011"], ["__file", "SpecificSynchronicCategoryRelation.vue"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "GenericSynchronicCategoryOverview",
  props: {
    projectId: {},
    category: {},
    currentInterviewId: {},
    layout: { default: "horizontal" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const abstractionType = computed(() => props.category.instances[0]?.abstractionType || "");
    const __returned__ = { props, abstractionType, DragElement, SpecificSynchronicCategoryRelation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$3 = ["data-genericsynchroniccategory"];
const _hoisted_2$2 = ["data-genericsynchroniccategory"];
const _hoisted_3$2 = { class: "genericsynchroniccategory-children" };
const _hoisted_4$2 = {
  key: 0,
  class: "genericsynchroniccategory-relation"
};
const _hoisted_5$2 = { class: "genericsynchroniccategory-name" };
const _hoisted_6$2 = {
  key: 1,
  class: "genericsynchroniccategory-filler"
};
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_GenericSynchronicCategoryOverview = resolveComponent("GenericSynchronicCategoryOverview", true);
  return openBlock(), createElementBlock("div", {
    ref: "container",
    class: normalizeClass(["genericsynchroniccategory-container", `genericsynchroniccategory-${$props.category.name}`]),
    "data-genericsynchroniccategory": $props.category.name
  }, [
    $props.category ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["genericsynchroniccategory", { "root-generic-synchronic-category": $props.category.isRoot }]),
      style: normalizeStyle({ backgroundColor: $props.category.color || "transparent" }),
      "data-genericsynchroniccategory": $props.category.name
    }, [
      createBaseVNode("div", _hoisted_3$2, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($props.category.children, (c) => {
          return openBlock(), createElementBlock("div", {
            key: c.name
          }, [
            createVNode(_component_GenericSynchronicCategoryOverview, {
              projectId: $props.projectId,
              layout: $props.layout,
              currentInterviewId: $props.currentInterviewId,
              category: c
            }, null, 8, ["projectId", "layout", "currentInterviewId", "category"])
          ]);
        }), 128))
      ]),
      $props.category.children?.length ? (openBlock(), createElementBlock("div", _hoisted_4$2, [
        createVNode($setup["SpecificSynchronicCategoryRelation"], {
          type: $setup.abstractionType,
          direction: $props.layout,
          childrenCount: $props.category.children?.length
        }, null, 8, ["type", "direction", "childrenCount"])
      ])) : createCommentVNode("", true),
      createBaseVNode("div", {
        class: normalizeClass(["genericsynchroniccategory-header", { "has-error": $props.category.errors?.length }])
      }, [
        createVNode($setup["DragElement"], {
          class: "flex justify-center items-center content-center",
          type: "genericsynchroniccategory",
          data: $props.category.name
        }, {
          default: withCtx(() => [
            createBaseVNode("span", _hoisted_5$2, toDisplayString($props.category.name), 1)
          ]),
          _: 1
        }, 8, ["data"]),
        $props.category.errors?.length ? (openBlock(), createBlock(QTooltip, {
          key: 0,
          class: "bg-red-5",
          anchor: "top right",
          self: "top left"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($props.category.name) + " ", 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList($props.category.errors, (error, key) => {
              return openBlock(), createElementBlock("div", { key }, toDisplayString(error), 1);
            }), 128))
          ]),
          _: 1
        })) : (openBlock(), createBlock(QTooltip, {
          key: 1,
          anchor: "top right",
          self: "top left"
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($props.category.name), 1)
          ]),
          _: 1
        }))
      ], 2),
      !$props.category.isRoot ? (openBlock(), createElementBlock("div", _hoisted_6$2, [
        createVNode($setup["SpecificSynchronicCategoryRelation"], {
          direction: $props.layout,
          childrenCount: 1
        }, null, 8, ["direction"])
      ])) : createCommentVNode("", true)
    ], 14, _hoisted_2$2)) : createCommentVNode("", true)
  ], 10, _hoisted_1$3);
}
const GenericSynchronicCategoryOverview = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-49504b1c"], ["__file", "GenericSynchronicCategoryOverview.vue"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "GenericCategoriesOverview",
  props: {
    projectId: { default: "" },
    categories: {},
    currentInterviewId: { default: "" },
    layout: { default: "horizontal" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const __returned__ = { GenericSynchronicCategoryOverview };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["data-project"];
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["genericcategories-container", $props.layout]),
    key: $props.projectId,
    "data-project": $props.projectId
  }, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.categories, (category) => {
      return openBlock(), createBlock($setup["GenericSynchronicCategoryOverview"], {
        key: category.name,
        projectId: $props.projectId,
        layout: $props.layout,
        currentInterviewId: $props.currentInterviewId,
        category
      }, null, 8, ["projectId", "layout", "currentInterviewId", "category"]);
    }), 128))
  ], 10, _hoisted_1$2);
}
const GenericCategoriesOverview = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-1dd7df50"], ["__file", "GenericCategoriesOverview.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "CategoryNameInput",
  props: {
    category: { type: SpecificSynchronicCategory, default: null },
    genericGraphs: { type: Object, default: null }
  },
  emits: ["change"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const store = useProjectStore();
    const emit = __emit;
    const props = __props;
    const name = ref(props.category.name);
    const newChildren = ref([]);
    const completions = ref([]);
    const childrenNames = computed(() => new Set(props.category?.children.map((c) => c.name) ?? []));
    function validate() {
      if (props.category) {
        const genericSource = props.genericGraphs ? props.genericGraphs.byName[props.category.qualifiedName(name.value)] : {};
        const abstractionType = genericSource?.abstractionType || "";
        store.updateElement(props.category, { name: name.value, abstractionType });
      }
      newChildren.value.forEach((n) => {
        const genericSource = props.genericGraphs ? props.genericGraphs.byName[props.category.qualifiedName(n)] : {};
        const abstractionType = genericSource?.abstractionType || "";
        store.addSpecificSynchronicCategory(
          n,
          props.category.specificsynchronicmodelId,
          `in:${props.category.id}`,
          null,
          abstractionType
        );
      });
      newChildren.value = [];
      emit("change", name.value);
    }
    function cancel() {
      emit("change", props.category.name);
    }
    const context = computed(() => {
      const categories = store.getSpecificSynchronicCategoriesByName(props.category.projectId, name.value);
      const completions2 = store.getSpecificSynchronicCategoryNamesByPrefix(props.category.projectId, name.value);
      if (!categories.length) {
        return {
          original: true,
          completions: completions2
        };
      } else {
        const children = Object.fromEntries(categories.map((c) => c.children.map((child) => [child.name, child])).flat());
        const parents = Object.fromEntries(categories.filter((c) => c.parent).map((c) => [c.parent?.name, c.parent]));
        return {
          reference: categories[0],
          children: [...Object.values(children)],
          parents: [...Object.values(parents)],
          completions: completions2
        };
      }
    });
    function isCurrentChild(name2) {
      return childrenNames.value.has(name2);
    }
    function isCurrentParent(name2) {
      return props.category.parent?.name == name2;
    }
    function isCurrentName(name2) {
      return props.category?.name === name2;
    }
    function setName(value) {
      name.value = value;
    }
    function filterNames(_val, update) {
      update(() => {
        completions.value = context.value?.completions ?? [];
      });
    }
    const __returned__ = { store, emit, props, name, newChildren, completions, childrenNames, validate, cancel, context, isCurrentChild, isCurrentParent, isCurrentName, setName, filterNames, SpecificSynchronicCategoryRelation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = {
  key: 0,
  class: "context"
};
const _hoisted_2$1 = {
  key: 1,
  class: "context"
};
const _hoisted_3$1 = { class: "children" };
const _hoisted_4$1 = ["title"];
const _hoisted_5$1 = { class: "child-category-name" };
const _hoisted_6$1 = { class: "relation" };
const _hoisted_7$1 = ["title"];
const _hoisted_8$1 = { class: "parents" };
const _hoisted_9$1 = ["title"];
const _hoisted_10$1 = { class: "row wrap justify-between" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock(Fragment, null, [
    $setup.context.original ? (openBlock(), createElementBlock("div", _hoisted_1$1, [..._cache[2] || (_cache[2] = [
      createBaseVNode("em", null, "Nom original", -1)
    ])])) : (openBlock(), createElementBlock("div", _hoisted_2$1, [
      createBaseVNode("div", _hoisted_3$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.context.children, (c) => {
          return openBlock(), createElementBlock("div", {
            class: normalizeClass(["category", { "has-child": $setup.isCurrentChild(c.name) }]),
            title: c.name,
            key: c.id
          }, [
            !$setup.isCurrentChild(c.name) ? (openBlock(), createBlock(QCheckbox, {
              key: 0,
              size: "10pt",
              modelValue: $setup.newChildren,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.newChildren = $event),
              val: c.name
            }, null, 8, ["modelValue", "val"])) : createCommentVNode("", true),
            createBaseVNode("span", _hoisted_5$1, toDisplayString(c.name), 1)
          ], 10, _hoisted_4$1);
        }), 128))
      ]),
      createBaseVNode("div", _hoisted_6$1, [
        $setup.context.reference ? (openBlock(), createBlock($setup["SpecificSynchronicCategoryRelation"], {
          key: 0,
          type: $setup.context.reference.abstractionType,
          childrenCount: $setup.context.children.length
        }, null, 8, ["type", "childrenCount"])) : createCommentVNode("", true)
      ]),
      $setup.context.reference ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: normalizeClass(["category reference", { "is-current": $setup.isCurrentName($setup.context.reference.name) }]),
        title: $setup.context.reference.name
      }, toDisplayString($setup.context.reference.name), 11, _hoisted_7$1)) : createCommentVNode("", true),
      createBaseVNode("div", _hoisted_8$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.context.parents, (parent) => {
          return openBlock(), createElementBlock("div", {
            class: normalizeClass(["category parent", { "has-parent": $setup.isCurrentParent(parent?.name) }]),
            title: parent?.name ?? "",
            key: parent?.id ?? ""
          }, toDisplayString(parent?.name ?? ""), 11, _hoisted_9$1);
        }), 128))
      ])
    ])),
    createVNode(QSelect, {
      dense: "",
      onFocus: _cache[1] || (_cache[1] = ($event) => $event.target.select()),
      filled: "",
      "model-value": $setup.name,
      "use-input": "",
      "hide-selected": "",
      "fill-input": "",
      "menu-anchor": "top right",
      "input-debounce": 0,
      options: $setup.context?.completions ?? [],
      onFilter: $setup.filterNames,
      onInputValue: $setup.setName,
      onKeyup: withKeys($setup.validate, ["enter"]),
      autofocus: ""
    }, {
      "no-option": withCtx(() => [
        createVNode(QItem, null, {
          default: withCtx(() => [
            createVNode(QItemSection, { class: "text-grey" }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode(" No results ", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "options"]),
    createBaseVNode("div", _hoisted_10$1, [
      createVNode(QBtn, {
        flat: "",
        size: "sm",
        onClick: $setup.cancel
      }, {
        default: withCtx(() => [..._cache[4] || (_cache[4] = [
          createTextVNode("Cancel", -1)
        ])]),
        _: 1
      }),
      createVNode(QBtn, {
        flat: "",
        size: "sm",
        onClick: $setup.validate
      }, {
        default: withCtx(() => [..._cache[5] || (_cache[5] = [
          createTextVNode("OK", -1)
        ])]),
        _: 1
      })
    ])
  ], 64);
}
const CategoryNameInput = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-55ee85a3"], ["__file", "CategoryNameInput.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SpecificSynchronicCategoryRepresentation",
  props: {
    categoryId: { type: String, default: "" },
    genericGraphs: { type: Object, default: null },
    layout: { type: String, default: "horizontal" },
    // horizontal or vertical
    hideJustifications: { type: Boolean, default: false },
    isGeneric: { type: Boolean, default: false },
    withChildren: { type: Boolean, default: true }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const $q = useQuasar();
    const istore = useInterfaceStore();
    const store = useProjectStore();
    const { currentProjectId } = storeToRefs(istore);
    const props = __props;
    const category = computed(() => store.getSpecificSynchronicCategory(props.categoryId));
    const categoryName = computed({
      get() {
        return category.value ? category.value.name : "";
      },
      set(value) {
        const fullName = category.value?.qualifiedName(value) ?? value;
        const genericSource = props.genericGraphs ? props.genericGraphs.byName[fullName] : {};
        const abstractionType = genericSource?.abstractionType || "";
        store.updateSpecificSynchronicCategory(props.categoryId, { name: value, abstractionType });
      }
    });
    const categoryColor = computed({
      get() {
        return category.value ? category.value.color : "";
      },
      set(color) {
        store.updateSynchronicCategoryColor(category.value?.projectId, category.value?.name, color);
      }
    });
    const categoryIcon = computed(() => props.isGeneric ? "mdi-alpha-s-box" : "mdi-alpha-s-box-outline");
    const criterion = computed({
      get: () => category.value?.criterion ?? "",
      set: (value) => {
        store.updateSpecificSynchronicCategory(props.categoryId, { criterion: value });
      }
    });
    const isLeaf = computed(() => {
      return !category.value?.children.length;
    });
    const isVertical = computed(() => props.layout == "vertical");
    const displayJustification = ref(false);
    const isJustificationVisible = computed(() => {
      return category.value?.justification?.descriptems?.length && displayJustification.value;
    });
    const categoryDescriptems = computed(() => {
      if (!category.value || !currentProjectId.value) {
        return [];
      }
      if (props.isGeneric) {
        const categories = store.getSpecificSynchronicCategoriesByName(currentProjectId.value, category.value.name);
        return categories.map((cat) => cat.justification?.descriptems || []).flat();
      } else {
        return category.value?.justification?.descriptems || [];
      }
    });
    const categoryDescriptemCount = computed(() => {
      return categoryDescriptems.value.length;
    });
    if (isLeaf.value) {
      displayJustification.value = !props.hideJustifications || categoryDescriptemCount.value > 0;
    }
    const genericElement = computed(() => {
      if (category.value && props.genericGraphs) {
        return props.genericGraphs.byName[category.value.fullName] || { childrenNames: /* @__PURE__ */ new Set() };
      }
      return {};
    });
    const proposedChildrenNames = computed(() => {
      const currentChildren = new Set((category.value?.children || []).map((child) => child.fullName));
      const childrenNames = [...genericElement.value.childrenNames.difference(currentChildren)].toSorted();
      return [
        ["New child category", ""],
        ...childrenNames.map((name) => [name, stripContextFromName(name)])
      ];
    });
    function debug() {
      window.category = category.value;
      console.log("SpecificSynchronicCategory", { category: category.value });
    }
    function showContent() {
      console.log("Should expand SSC");
    }
    function createSpecificSynchronicCategory(where, name = "") {
      if (category.value) {
        if (!name) {
          name = istore.newSSCId();
        }
        const fullName = category.value.qualifiedName(name);
        const genericSource = props.genericGraphs ? props.genericGraphs.byName[fullName] : {};
        const abstractionType = genericSource?.abstractionType || "";
        store.addSpecificSynchronicCategory(
          name,
          category.value.specificsynchronicmodelId,
          where,
          null,
          abstractionType
        );
        showContent();
      }
    }
    function droppedSpecificSynchronicCategory(categoryId) {
      if (!categoryId) {
        createSpecificSynchronicCategory(`in:${props.categoryId}`);
      }
      const source = store.getSpecificSynchronicCategory(categoryId);
      if (categoryId !== props.categoryId && source) {
        const specificsynchronicmodelId = source.specificsynchronicmodelId;
        if (specificsynchronicmodelId) {
          source.children.forEach((child) => store.updateSpecificSynchronicCategory(child.id, {
            specificsynchronicmodelId,
            parentId: null
          }));
        }
        store.updateSpecificSynchronicCategory(categoryId, {
          specificsynchronicmodelId: null,
          parentId: props.categoryId
        });
      }
    }
    function droppedGenericSynchronicCategory(categoryName2, where) {
      if (where === "add") {
        where = `in:${props.categoryId}`;
      }
      if (category.value) {
        const genericSource = props.genericGraphs ? props.genericGraphs.byName[categoryName2] : {};
        const abstractionType = genericSource?.abstractionType || "";
        store.addSpecificSynchronicCategory(
          stripContextFromName(categoryName2),
          category.value.specificsynchronicmodelId,
          where,
          null,
          abstractionType
        );
        showContent();
      }
    }
    function droppedDescriptem(descriptemId) {
      const descriptem = store.getDescriptem(descriptemId);
      if (descriptem) {
        store.addTextSelectionToSpecificSynchronicCategory(descriptem.toJSON(), props.categoryId);
        store.deleteDescriptem(descriptemId);
      }
    }
    function droppedAnnotation(annotationId) {
      const annotation = store.getAnnotation(annotationId);
      if (annotation) {
        store.addTextSelectionToSpecificSynchronicCategory(annotation.toJSON(), props.categoryId);
      }
    }
    function droppedSelection(selectionData) {
      try {
        const selection = JSON.parse(selectionData);
        store.addTextSelectionToSpecificSynchronicCategory(selection, props.categoryId);
      } catch (e) {
        console.log(`Cannot parse ${selectionData}: ${e}`);
      }
    }
    function droppedColor(color) {
      store.updateSynchronicCategoryColor(category.value?.projectId, category.value?.name, color);
    }
    function droppedCreatingDescriptem(descriptemId, where) {
      const descriptem = store.getDescriptem(descriptemId);
      if (descriptem && category.value) {
        store.addSpecificSynchronicCategory(
          istore.newSSCId(),
          category.value.specificsynchronicmodelId,
          where,
          descriptem.toJSON()
        );
        showContent();
      }
    }
    function droppedCreatingAnnotation(annotationId, where) {
      const annotation = store.getAnnotation(annotationId);
      if (annotation && category.value) {
        store.addSpecificSynchronicCategory(
          istore.newSSCId(),
          category.value.specificsynchronicmodelId,
          where,
          annotation.toJSON()
        );
        showContent();
      }
    }
    function droppedCreatingSelection(selectionData, where) {
      try {
        const selection = JSON.parse(selectionData);
        if (selection && category.value) {
          store.addSpecificSynchronicCategory(
            istore.newSSCId(),
            category.value.specificsynchronicmodelId,
            where,
            selection
          );
          showContent();
        }
      } catch (e) {
        console.log(`Cannot parse ${selectionData}: ${e}`);
      }
    }
    function updateAbstractionType(value) {
      store.updateSpecificSynchronicCategory(props.categoryId, { abstractionType: value });
    }
    function createChildCategory(name = "") {
      createSpecificSynchronicCategory(`in:${props.categoryId}`, name);
    }
    function criterionPopup() {
      const criterion2 = category.value?.criterion || "";
      $q.dialog({
        title: "Enter a criterion for this relation",
        html: true,
        message: "You can specify a criterion for this relation or the associated category.",
        prompt: {
          model: criterion2,
          type: "text"
          // optional
        },
        cancel: true,
        persistent: true
      }).onOk((newValue) => {
        if (newValue) {
          store.updateSpecificSynchronicCategory(props.categoryId, { criterion: newValue });
        }
      });
    }
    const menuActions = computed(() => {
      const actions = [
        ["Delete this category only", () => store.deleteSpecificSynchronicCategory(props.categoryId, false)],
        ["Delete this category and its children", () => store.deleteSpecificSynchronicCategory(props.categoryId, true)]
      ];
      if (category.value) {
        const name = categoryName.value;
        if (name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER)) {
          actions.push(["Standard consistency check", () => {
            categoryName.value = name.substr(0, name.length - 1);
          }]);
        } else {
          actions.push(["Contextualized consistency check", () => {
            categoryName.value = name + SpecificSynchronicCategory.CONTEXT_MARKER;
          }]);
        }
      }
      return actions;
    });
    const relationActions = [
      ["Create a new child category", () => createChildCategory()],
      ["Set as generic abstraction", () => updateAbstractionType("")],
      ["Set as aggregation abstraction ⋄", () => updateAbstractionType("aggregation")],
      ["Set as specialization abstraction ⧍", () => updateAbstractionType("specialization")],
      ["Define a criterion for this abstraction relation", () => criterionPopup()]
    ];
    const __returned__ = { $q, istore, store, currentProjectId, props, category, categoryName, categoryColor, categoryIcon, criterion, isLeaf, isVertical, displayJustification, isJustificationVisible, categoryDescriptems, categoryDescriptemCount, genericElement, proposedChildrenNames, debug, showContent, createSpecificSynchronicCategory, droppedSpecificSynchronicCategory, droppedGenericSynchronicCategory, droppedDescriptem, droppedAnnotation, droppedSelection, droppedColor, droppedCreatingDescriptem, droppedCreatingAnnotation, droppedCreatingSelection, updateAbstractionType, createChildCategory, criterionPopup, menuActions, relationActions, DescriptemRepresentation, JustificationRepresentation, DropZone, DragElement, CategoryNameInput, ColorizeIcon, NoteIcon, ElementMenu, SpecificSynchronicCategoryRelation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["data-specificsynchroniccategory"];
const _hoisted_2 = ["data-specificsynchroniccategory"];
const _hoisted_3 = {
  key: 0,
  class: /* @__PURE__ */ normalizeClass(["specificsynchroniccategory-children"])
};
const _hoisted_4 = {
  key: 0,
  class: "specificsynchroniccategory-justification"
};
const _hoisted_5 = {
  key: 0,
  class: "justification-descriptems"
};
const _hoisted_6 = { class: "specificsynchroniccategory-relation" };
const _hoisted_7 = { class: "specificsynchroniccategory-relationinfo" };
const _hoisted_8 = { class: "specificsynchroniccategory-criterion" };
const _hoisted_9 = {
  key: 0,
  class: "criterion-tooltip"
};
const _hoisted_10 = { class: "specificsynchroniccategory-name" };
const _hoisted_11 = { class: "element-toolbar" };
const _hoisted_12 = { class: "element-toolbar-secondary on-name-hover" };
const _hoisted_13 = {
  key: 2,
  class: "specificsynchroniccategory-filler"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SpecificSynchronicCategoryRepresentation = resolveComponent("SpecificSynchronicCategoryRepresentation", true);
  return openBlock(), createElementBlock("div", {
    ref: "container",
    class: normalizeClass([
      "specificsynchroniccategory-container",
      `specificsynchroniccategory-${$props.categoryId}`,
      $props.layout
    ]),
    "data-specificsynchroniccategory": $props.categoryId
  }, [
    $setup.category ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["specificsynchroniccategory"]),
      style: normalizeStyle({ backgroundColor: $setup.category.color || "transparent" }),
      "data-specificsynchroniccategory": $props.categoryId
    }, [
      $props.withChildren ? (openBlock(), createElementBlock("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($setup.category.children, (c) => {
          return openBlock(), createBlock(_component_SpecificSynchronicCategoryRepresentation, {
            key: c.id,
            isGeneric: $props.isGeneric,
            genericGraphs: $props.genericGraphs,
            layout: $props.layout,
            withChildren: $props.withChildren,
            hideJustifications: $props.hideJustifications,
            categoryId: c.id
          }, null, 8, ["isGeneric", "genericGraphs", "layout", "withChildren", "hideJustifications", "categoryId"]);
        }), 128))
      ])) : createCommentVNode("", true),
      createVNode($setup["DropZone"], {
        data: "add",
        types: "upmt/descriptem upmt/annotation upmt/selection",
        class: "row justify-center",
        onAnnotation: $setup.droppedAnnotation,
        onSelection: $setup.droppedSelection,
        onDescriptem: $setup.droppedDescriptem
      }, {
        default: withCtx(() => [
          $setup.isJustificationVisible ? (openBlock(), createElementBlock("div", _hoisted_4, [
            $props.isGeneric ? (openBlock(), createElementBlock("ul", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList($setup.categoryDescriptems, (descriptem) => {
                return openBlock(), createElementBlock("li", {
                  key: descriptem.id
                }, [
                  createVNode($setup["DescriptemRepresentation"], {
                    descriptemId: descriptem.id,
                    withMenu: false,
                    isReadonly: true
                  }, null, 8, ["descriptemId"])
                ]);
              }), 128))
            ])) : (openBlock(), createBlock($setup["JustificationRepresentation"], {
              key: 1,
              justificationId: $setup.category.justification?.id ?? ""
            }, null, 8, ["justificationId"]))
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      }),
      createVNode($setup["DropZone"], {
        data: `in:${$props.categoryId}`,
        types: "upmt/specificsynchroniccategory upmt/genericsynchroniccategory upmt/selection upmt/descriptem upmt/annotation",
        onAnnotation: $setup.droppedCreatingAnnotation,
        onSelection: $setup.droppedCreatingSelection,
        onDescriptem: $setup.droppedCreatingDescriptem
      }, {
        default: withCtx(() => [
          createBaseVNode("div", _hoisted_6, [
            createVNode($setup["SpecificSynchronicCategoryRelation"], {
              type: $setup.category.abstractionType,
              direction: $props.layout,
              childrenCount: $setup.category.children.length
            }, null, 8, ["type", "direction", "childrenCount"]),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("div", _hoisted_8, [
                createTextVNode(toDisplayString($setup.criterion) + " ", 1),
                createVNode(QTooltip, {
                  flat: "",
                  dense: ""
                }, {
                  default: withCtx(() => [
                    $setup.criterion ? (openBlock(), createElementBlock("div", _hoisted_9, toDisplayString($setup.criterion), 1)) : createCommentVNode("", true),
                    _cache[5] || (_cache[5] = createTextVNode(" Criterion ", -1))
                  ]),
                  _: 1
                }),
                createVNode(QPopupEdit, {
                  modelValue: $setup.criterion,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.criterion = $event),
                  "auto-save": "",
                  buttons: ""
                }, {
                  default: withCtx((scope) => [
                    createVNode(QInput, {
                      label: "Criterion",
                      type: "textarea",
                      modelValue: scope.value,
                      "onUpdate:modelValue": ($event) => scope.value = $event,
                      onKeyup: [
                        withKeys(withModifiers(scope.set, ["ctrl"]), ["enter"]),
                        withKeys(scope.cancel, ["esc"])
                      ],
                      dense: "",
                      autogrow: "",
                      autofocus: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createVNode($setup["ElementMenu"], {
                class: "specificsynchroniccategory-relationmenu",
                actions: $setup.relationActions
              }),
              createVNode(QBtn, {
                class: "print-removed",
                size: "xs",
                flat: "",
                round: "",
                dense: "",
                title: "Create a new child category",
                icon: "mdi-plus"
              }, {
                default: withCtx(() => [
                  createVNode(QMenu, { "touch-position": "" }, {
                    default: withCtx(() => [
                      createVNode(QList, {
                        dense: "",
                        style: { "min-width": "100px" }
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.proposedChildrenNames, ([label, name], i) => {
                            return withDirectives((openBlock(), createBlock(QItem, {
                              clickable: "",
                              key: i,
                              onClick: withModifiers(($event) => $setup.createChildCategory(name), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(label), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])), [
                              [ClosePopup]
                            ]);
                          }), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])
          ])
        ]),
        _: 1
      }, 8, ["data"]),
      createVNode($setup["DropZone"], {
        data: "add",
        types: "upmt/specificsynchroniccategory upmt/genericsynchroniccategory upmt/selection upmt/descriptem upmt/annotation upmt/color",
        class: "row justify-center",
        onSpecificsynchroniccategory: $setup.droppedSpecificSynchronicCategory,
        onGenericsynchroniccategory: $setup.droppedGenericSynchronicCategory,
        onAnnotation: $setup.droppedAnnotation,
        onSelection: $setup.droppedSelection,
        onDescriptem: $setup.droppedDescriptem,
        onColor: $setup.droppedColor
      }, {
        default: withCtx(() => [
          createBaseVNode("div", {
            class: normalizeClass(["specificsynchroniccategory-header", { "has-error": $setup.genericElement.errors?.length }])
          }, [
            createVNode($setup["DragElement"], {
              type: "specificsynchroniccategory",
              data: $props.categoryId,
              onClick: withModifiers($setup.debug, ["meta"])
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  size: "xs",
                  name: $setup.categoryIcon
                }, null, 8, ["name"]),
                createBaseVNode("span", _hoisted_10, [
                  createTextVNode(toDisplayString($setup.categoryName) + " ", 1),
                  createVNode(QPopupEdit, {
                    modelValue: $setup.categoryName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.categoryName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode($setup["CategoryNameInput"], {
                        onChange: scope.cancel,
                        genericGraphs: $props.genericGraphs,
                        category: $setup.category
                      }, null, 8, ["onChange", "genericGraphs", "category"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                $setup.genericElement.errors?.length ? (openBlock(), createBlock(QTooltip, {
                  key: 0,
                  class: "bg-red-5",
                  anchor: "top right",
                  self: "top left"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.categoryName) + " ", 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList($setup.genericElement.errors, (error, key) => {
                      return openBlock(), createElementBlock("div", { key }, toDisplayString(error), 1);
                    }), 128))
                  ]),
                  _: 1
                })) : (openBlock(), createBlock(QTooltip, { key: 1 }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($setup.categoryName) + " (" + toDisplayString($props.isGeneric ? "Generic Synchronic Category" : "Specific Synchronic Category"), 1)
                  ]),
                  _: 1
                }))
              ]),
              _: 1
            }, 8, ["data"]),
            createBaseVNode("div", _hoisted_11, [
              createVNode(QBadge, {
                onClick: _cache[2] || (_cache[2] = ($event) => $setup.displayJustification = !$setup.displayJustification),
                class: "descriptems-badge",
                color: "grey-6",
                title: `${$setup.categoryDescriptemCount} descriptems`,
                rounded: ""
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString($setup.categoryDescriptemCount), 1)
                ]),
                _: 1
              }, 8, ["title"]),
              createVNode($setup["NoteIcon"], { element: $setup.category }, null, 8, ["element"]),
              createBaseVNode("div", _hoisted_12, [
                createVNode($setup["ColorizeIcon"], {
                  modelValue: $setup.categoryColor,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.categoryColor = $event)
                }, null, 8, ["modelValue"]),
                createVNode($setup["ElementMenu"], { actions: $setup.menuActions }, null, 8, ["actions"])
              ])
            ])
          ], 2)
        ]),
        _: 1
      }),
      $setup.category.specificsynchronicmodelId ? (openBlock(), createBlock($setup["DropZone"], {
        key: 1,
        data: `before:${$props.categoryId}`,
        types: "upmt/specificsynchroniccategory upmt/genericsynchroniccategory upmt/selection upmt/descriptem upmt/annotation",
        class: "empty-padding newssc-dropzone",
        onSpecificsynchroniccategory: $setup.droppedSpecificSynchronicCategory,
        onGenericsynchroniccategory: $setup.droppedGenericSynchronicCategory,
        onAnnotation: $setup.droppedCreatingAnnotation,
        onSelection: $setup.droppedCreatingSelection,
        onDescriptem: $setup.droppedCreatingDescriptem
      }, {
        default: withCtx(() => [
          createVNode(QBtn, {
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.createSpecificSynchronicCategory(`before:${$props.categoryId}`)),
            dense: "",
            class: "newssc-button print-hidden",
            icon: $setup.isVertical ? "mdi-menu-up" : "mdi-menu-right"
          }, {
            default: withCtx(() => [
              createVNode(QTooltip, null, {
                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                  createTextVNode("Create a parent category", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["icon"])
        ]),
        _: 1
      }, 8, ["data"])) : createCommentVNode("", true),
      $setup.category.parentId && $props.withChildren ? (openBlock(), createElementBlock("div", _hoisted_13, [
        createVNode($setup["SpecificSynchronicCategoryRelation"], {
          direction: $props.layout,
          childrenCount: 1
        }, null, 8, ["direction"])
      ])) : createCommentVNode("", true)
    ], 12, _hoisted_2)) : createCommentVNode("", true)
  ], 10, _hoisted_1);
}
const SpecificSynchronicCategoryRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-322af428"], ["__file", "SpecificSynchronicCategoryRepresentation.vue"]]);
export {
  GenericCategoriesOverview as G,
  SpecificSynchronicCategoryRepresentation as S,
  SpecificSynchronicCategoryRelation as a
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi1ubDR5R0FwZC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbi52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9HZW5lcmljU3luY2hyb25pY0NhdGVnb3J5T3ZlcnZpZXcudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvR2VuZXJpY0NhdGVnb3JpZXNPdmVydmlldy52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9DYXRlZ29yeU5hbWVJbnB1dC52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgcmVmPVwiY29udGFpbmVyXCJcbiAgICAgICBjbGFzcz1cInRyZWUtYm94XCJcbiAgICAgICA6c3R5bGU9XCJ7IHdpZHRoOiAnMTAwJScsIGhlaWdodDogJzEwMCUnLCBwb3NpdGlvbjogJ3JlbGF0aXZlJyB9XCI+XG4gICAgPHN2Z1xuICAgICAgdmlld0JveD1cIjAgMCAxMDAgMTAwXCJcbiAgICAgIHByZXNlcnZlQXNwZWN0UmF0aW89XCJub25lXCJcbiAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIj5cbiAgICAgIDxnIDpjbGFzcz1cImRpcmVjdGlvblwiXG4gICAgICAgICA6ZGF0YS1jaGlsZHJlbi1jb3VudD1cImNoaWxkcmVuQ291bnRcIj5cbiAgICAgICAgPGxpbmVcbiAgICAgICAgICB2LWlmPVwiY2hpbGRyZW5Db3VudCA+IDFcIlxuICAgICAgICAgIHZlY3Rvci1lZmZlY3Q9XCJub24tc2NhbGluZy1zdHJva2VcIlxuICAgICAgICAgIDp4MT1cIjBcIlxuICAgICAgICAgIDp5MT1cImJhclBvc2l0aW9uLnlcIlxuICAgICAgICAgIDp4Mj1cIjBcIlxuICAgICAgICAgIDp5Mj1cImRpbWVuc2lvbnMuaGVpZ2h0IC0gYmFyUG9zaXRpb24ueVwiXG4gICAgICAgICAgc3Ryb2tlPVwiYmxhY2tcIlxuICAgICAgICAgIDpzdHJva2Utd2lkdGg9XCJzdHJva2VXaWR0aFwiXG4gICAgICAgICAgY2xhc3M9XCJyZWxhdGlvbi1wZXJwZW5kaWN1bGFyXCJcbiAgICAgICAgICAvPlxuICAgICAgICA8bGluZVxuICAgICAgICAgIHZlY3Rvci1lZmZlY3Q9XCJub24tc2NhbGluZy1zdHJva2VcIlxuICAgICAgICAgIDp4MT1cIjBcIlxuICAgICAgICAgIDp5MT1cInBhcmVudFBvc2l0aW9uLnlcIlxuICAgICAgICAgIDp4Mj1cInBhcmVudFBvc2l0aW9uLnhcIlxuICAgICAgICAgIDp5Mj1cInBhcmVudFBvc2l0aW9uLnlcIlxuICAgICAgICAgIHN0cm9rZT1cImJsYWNrXCJcbiAgICAgICAgICA6c3Ryb2tlLXdpZHRoPVwic3Ryb2tlV2lkdGhcIlxuICAgICAgICAgIGNsYXNzPVwicmVsYXRpb24tbGluZVwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPHBhdGhcbiAgICAgICAgICB2ZWN0b3ItZWZmZWN0PVwibm9uLXNjYWxpbmctc3Ryb2tlXCJcbiAgICAgICAgICB2LWlmPVwiaXNBZ2dyZWdhdGlvblwiXG4gICAgICAgICAgOmQ9XCJgTSR7cGFyZW50UG9zaXRpb24ueH0gJHtwYXJlbnRQb3NpdGlvbi55fSBsIC0ke3N5bWJvbEhhbGZXaWR0aH0gLSR7c3ltYm9sSGFsZkhlaWdodH0gbCAtJHtzeW1ib2xIYWxmV2lkdGh9ICR7c3ltYm9sSGFsZkhlaWdodH0gbCAke3N5bWJvbEhhbGZXaWR0aH0gJHtzeW1ib2xIYWxmSGVpZ2h0fSBaYFwiXG4gICAgICAgICAgZmlsbD1cIndoaXRlXCJcbiAgICAgICAgICBzdHJva2U9XCJibGFja1wiXG4gICAgICAgICAgOnN0cm9rZS13aWR0aD1cInN0cm9rZVdpZHRoXCIgLz5cbiAgICAgICAgPHBhdGhcbiAgICAgICAgICB2LWlmPVwiaXNTcGVjaWFsaXphdGlvblwiXG4gICAgICAgICAgOmQ9XCJgTSR7cGFyZW50UG9zaXRpb24ueH0gJHtwYXJlbnRQb3NpdGlvbi55fSBsIC0keyAyICogc3ltYm9sSGFsZldpZHRoIH0gLSR7MiAqIHN5bWJvbEhhbGZIZWlnaHR9IGwgMCAkezQgKiBzeW1ib2xIYWxmSGVpZ2h0fSBaYFwiXG4gICAgICAgICAgZmlsbD1cIndoaXRlXCJcbiAgICAgICAgICBzdHJva2U9XCJibGFja1wiXG4gICAgICAgICAgOnN0cm9rZS13aWR0aD1cInN0cm9rZVdpZHRoXCIgLz5cbiAgICAgICAgPHBhdGhcbiAgICAgICAgICB2LWlmPVwiaXNQcm9wZXJ0eVwiXG4gICAgICAgICAgOmQ9XCJgTSR7cGFyZW50UG9zaXRpb24ueCAtIHN5bWJvbEhhbGZXaWR0aH0gJHtwYXJlbnRQb3NpdGlvbi55IC0gc3ltYm9sSGFsZkhlaWdodH0gbCAke3N5bWJvbEhhbGZXaWR0aH0gJHtzeW1ib2xIYWxmSGVpZ2h0fSBsIC0ke3N5bWJvbEhhbGZXaWR0aH0gJHtzeW1ib2xIYWxmSGVpZ2h0fWBcIlxuICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICBzdHJva2U9XCJibGFja1wiXG4gICAgICAgICAgOnN0cm9rZS13aWR0aD1cInN0cm9rZVdpZHRoXCIgLz5cbiAgICAgIDwvZz5cbiAgICA8L3N2Zz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IHJlZiwgcmVhY3RpdmUsIGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgY2hpbGRyZW5Db3VudDogeyB0eXBlOiBOdW1iZXIsIGRlZmF1bHQ6IDEgfSxcbiAgICAgIGRpcmVjdGlvbjogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6ICdob3Jpem9udGFsJyB9LFxuICAgICAgdHlwZTogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuXG4gIGNvbnN0IGNvbnRhaW5lciA9IHJlZihudWxsKVxuICBjb25zdCBkaW1lbnNpb25zID0gcmVhY3RpdmUoe1xuICAgICAgd2lkdGg6IDEwMCxcbiAgICAgIGhlaWdodDogMTAwXG4gIH0pXG5cbiAgY29uc3Qgc3Ryb2tlV2lkdGggPSByZWYoMSlcblxuICBjb25zdCBzeW1ib2xIYWxmV2lkdGggPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICByZXR1cm4gMjBcbiAgfSlcblxuICBjb25zdCBzeW1ib2xIYWxmSGVpZ2h0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgY291bnQgPSBwcm9wcy5jaGlsZHJlbkNvdW50XG4gICAgICByZXR1cm4gNiAvICgxLjA1ICoqIGNvdW50KVxuICB9KVxuXG4gIGNvbnN0IGlzQWdncmVnYXRpb24gPSBjb21wdXRlZCgoKSA9PiBwcm9wcy50eXBlID09PSAnYWdncmVnYXRpb24nKVxuICBjb25zdCBpc1NwZWNpYWxpemF0aW9uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMudHlwZSA9PT0gJ3NwZWNpYWxpemF0aW9uJylcbiAgY29uc3QgaXNQcm9wZXJ0eSA9IGNvbXB1dGVkKCgpID0+IHByb3BzLmNoaWxkcmVuQ291bnQgPT09IDApXG5cbiAgY29uc3QgcGFyZW50UG9zaXRpb24gPSBjb21wdXRlZCgoKSA9PiAoe1xuICAgICAgeDogZGltZW5zaW9ucy53aWR0aCxcbiAgICAgIHk6IGRpbWVuc2lvbnMuaGVpZ2h0IC8gMlxuICB9KSlcblxuICBjb25zdCBiYXJQb3NpdGlvbiA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICB4OiBkaW1lbnNpb25zLndpZHRoIC8gMixcbiAgICAgIHk6IGRpbWVuc2lvbnMuaGVpZ2h0IC8gcHJvcHMuY2hpbGRyZW5Db3VudCAvIDJcbiAgfSkpXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLnRyZWUtYm94IHN2ZyB7XG4gICAgICB3aWR0aDogMTAwJTtcbiAgICAgIGhlaWdodDogMTAwJTtcbiAgfVxuICBnLnZlcnRpY2FsIHtcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7XG4gICAgICB0cmFuc2Zvcm0tb3JpZ2luOiBjZW50ZXIgY2VudGVyO1xuICAgICAgdHJhbnNmb3JtLWJveDogZmlsbC1ib3g7XG4gIH1cbiAgZ1tkYXRhLWNoaWxkcmVuLWNvdW50PVwiMFwiXSAucmVsYXRpb24tbGluZSB7XG4gICAgICBzdHJva2UtZGFzaGFycmF5OiAzO1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IHJlZj1cImNvbnRhaW5lclwiXG4gICAgICAgOmNsYXNzPVwiWyAnZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1jb250YWluZXInLCBgZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS0ke2NhdGVnb3J5Lm5hbWV9YCBdXCJcbiAgICAgICA6ZGF0YS1nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5PVwiY2F0ZWdvcnkubmFtZVwiPlxuXG4gICAgPGRpdiBjbGFzcz1cImdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgICAgOmNsYXNzPVwieyAncm9vdC1nZW5lcmljLXN5bmNocm9uaWMtY2F0ZWdvcnknOiBjYXRlZ29yeS5pc1Jvb3QgfVwiXG4gICAgICAgICA6c3R5bGU9XCJ7IGJhY2tncm91bmRDb2xvcjogY2F0ZWdvcnkuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCJcbiAgICAgICAgIHYtaWY9XCJjYXRlZ29yeVwiXG4gICAgICAgICA6ZGF0YS1nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5PVwiY2F0ZWdvcnkubmFtZVwiPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlblwiPlxuICAgICAgICA8ZGl2IHYtZm9yPVwiYyBpbiBjYXRlZ29yeS5jaGlsZHJlblwiIDprZXk9XCJjLm5hbWVcIj5cbiAgICAgICAgICA8R2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeU92ZXJ2aWV3XG4gICAgICAgICAgICA6cHJvamVjdElkPVwicHJvamVjdElkXCJcbiAgICAgICAgICAgIDpsYXlvdXQ9XCJsYXlvdXRcIlxuICAgICAgICAgICAgOmN1cnJlbnRJbnRlcnZpZXdJZD1cImN1cnJlbnRJbnRlcnZpZXdJZFwiXG4gICAgICAgICAgICA6Y2F0ZWdvcnk9XCJjXCI+XG4gICAgICAgICAgPC9HZW5lcmljU3luY2hyb25pY0NhdGVnb3J5T3ZlcnZpZXc+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LXJlbGF0aW9uXCJcbiAgICAgICAgICAgdi1pZj1cImNhdGVnb3J5LmNoaWxkcmVuPy5sZW5ndGhcIj5cbiAgICAgICAgPFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5UmVsYXRpb25cbiAgICAgICAgICA6dHlwZT1cImFic3RyYWN0aW9uVHlwZVwiXG4gICAgICAgICAgOmRpcmVjdGlvbj1cImxheW91dFwiXG4gICAgICAgICAgOmNoaWxkcmVuQ291bnQ9XCJjYXRlZ29yeS5jaGlsZHJlbj8ubGVuZ3RoXCI+XG4gICAgICAgIDwvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1oZWFkZXJcIlxuICAgICAgICAgICA6Y2xhc3M9XCJ7ICdoYXMtZXJyb3InOiBjYXRlZ29yeS5lcnJvcnM/Lmxlbmd0aCB9XCI+XG4gICAgICAgIDxEcmFnRWxlbWVudFxuICAgICAgICAgIGNsYXNzPVwiZmxleCBqdXN0aWZ5LWNlbnRlciBpdGVtcy1jZW50ZXIgY29udGVudC1jZW50ZXJcIlxuICAgICAgICAgIHR5cGU9XCJnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5XCJcbiAgICAgICAgICA6ZGF0YT1cImNhdGVnb3J5Lm5hbWVcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnktbmFtZVwiPnt7IGNhdGVnb3J5Lm5hbWUgfX1cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPHEtdG9vbHRpcCAgY2xhc3M9XCJiZy1yZWQtNVwiIGFuY2hvcj1cInRvcCByaWdodFwiIHNlbGY9XCJ0b3AgbGVmdFwiIHYtaWY9XCJjYXRlZ29yeS5lcnJvcnM/Lmxlbmd0aFwiPlxuICAgICAgICAgICAge3sgY2F0ZWdvcnkubmFtZSB9fVxuICAgICAgICAgICAgPGRpdiB2LWZvcj1cImVycm9yLCBrZXkgaW4gY2F0ZWdvcnkuZXJyb3JzXCJcbiAgICAgICAgICAgICAgICAgOmtleT1cImtleVwiPlxuICAgICAgICAgICAgICB7eyBlcnJvciB9fVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgPHEtdG9vbHRpcCBhbmNob3I9XCJ0b3AgcmlnaHRcIiBzZWxmPVwidG9wIGxlZnRcIiB2LWVsc2U+XG4gICAgICAgICAgICB7eyBjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdlxuICAgICAgICB2LWlmPVwiIWNhdGVnb3J5LmlzUm9vdFwiXG4gICAgICAgIGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1maWxsZXJcIlxuICAgICAgICA+XG4gICAgICAgIDxTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlbGF0aW9uXG4gICAgICAgICAgOmRpcmVjdGlvbj1cImxheW91dFwiXG4gICAgICAgICAgOmNoaWxkcmVuQ291bnQ9XCIxXCIgLz5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cblxuICBpbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbiAgaW1wb3J0IERyYWdFbGVtZW50IGZyb20gJy4vRHJhZ0VsZW1lbnQudnVlJ1xuICBpbXBvcnQgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbiBmcm9tICcuL1NwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5UmVsYXRpb24udnVlJ1xuXG4gIGltcG9ydCB0eXBlIHsgR2VuZXJpY0NhdGVnb3J5IH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcblxuICAvLyBpbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuICAvLyBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgY29uc3QgcHJvcHMgPSB3aXRoRGVmYXVsdHMoZGVmaW5lUHJvcHM8e1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBjYXRlZ29yeTogIEdlbmVyaWNDYXRlZ29yeSxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogc3RyaW5nIHwgbnVsbCxcbiAgICAgIGxheW91dDogc3RyaW5nXG4gIH0+KCksIHtcbiAgICAgIGxheW91dDogJ2hvcml6b250YWwnXG4gIH0pXG5cbiAgLy8gRklYTUU6IGRldGVjdCBpbmNvbnNpc3RlbmNpZXNcbiAgY29uc3QgYWJzdHJhY3Rpb25UeXBlID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuY2F0ZWdvcnkuaW5zdGFuY2VzWzBdPy5hYnN0cmFjdGlvblR5cGUgfHwgXCJcIilcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuICAuZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeSB7XG4gICAgICAgbWFyZ2luOiAwO1xuICAgICAgIHBhZGRpbmc6IDA7XG4gICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgIGZsZXg6IDE7XG4gICAgICAgaGVpZ2h0OiAxMDAlO1xuICB9XG4gIC52ZXJ0aWNhbCAuZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeSB7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uLXJldmVyc2U7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuIHtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIHBhZGRpbmc6IDA7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcbiAgICAgIH1cbiAgLnZlcnRpY2FsIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuIHtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICB9XG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNvbnRhaW5lciB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICAgIH1cbiAgLnZlcnRpY2FsIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWNvbnRhaW5lciB7XG4gICAgICBtYXJnaW46IDAgNHB4O1xuICB9XG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LW5hbWUge1xuICAgICBhbGlnbi1zZWxmOiBjZW50ZXI7XG4gICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICB9XG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWhlYWRlciB7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCBibGFjaztcbiAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICBmb250LXNpemU6IHZhcigtLW92ZXJ2aWV3LWZvbnQtc2l6ZSk7XG4gICAgICB3aWR0aDogdmFyKC0tb3ZlcnZpZXctd2lkdGgpO1xuICAgICAgaGVpZ2h0OiB2YXIoLS1vdmVydmlldy1oZWlnaHQpICFpbXBvcnRhbnQ7XG4gICAgICBhbGlnbi1zZWxmOiBjZW50ZXI7XG4gIH1cbiAgLmdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnktcmVsYXRpb24sXG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWZpbGxlciB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBwYWRkaW5nOiAwO1xuICAgICAgd2lkdGg6IDEwcHg7XG4gICAgICBsaW5lLWhlaWdodDogY2FsYyh2YXIoLS1vdmVydmlldy1oZWlnaHQpICsgMnB4KTtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBoZWlnaHQ6IC13ZWJraXQtZmlsbC1hdmFpbGFibGU7XG4gICAgICBoZWlnaHQ6IC1tb3otYXZhaWxhYmxlO1xuICB9XG4gIC52ZXJ0aWNhbCAuZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1yZWxhdGlvbiB7XG4gICAgICB3aWR0aDogODAlO1xuICAgICAgaGVpZ2h0OiBjYWxjKHZhcigtLW92ZXJ2aWV3LWhlaWdodCkgKyAycHgpO1xuICB9XG4gIC5nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5LWZpbGxlciB7XG4gICAgICBoZWlnaHQ6IGNhbGModmFyKC0tb3ZlcnZpZXctaGVpZ2h0KSArIDJweCk7XG4gICAgICBhbGlnbi1zZWxmOiBjZW50ZXI7XG4gICAgICBmbGV4OiAxO1xuICB9XG4gIC52ZXJ0aWNhbCAuZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1maWxsZXIge1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgfVxuICAuZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1oZWFkZXIuaGFzLWVycm9yIHtcbiAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHJlZDtcbiAgfVxuICAucm9vdC1nZW5lcmljLXN5bmNocm9uaWMtY2F0ZWdvcnk6aG92ZXIge1xuICAgICAgYm9yZGVyOiAxcHggZGFzaGVkICNkZGQ7XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJnZW5lcmljY2F0ZWdvcmllcy1jb250YWluZXJcIlxuICAgICAgIDpjbGFzcz1cImxheW91dFwiXG4gICAgICAgOmtleT1cInByb2plY3RJZFwiXG4gICAgICAgOmRhdGEtcHJvamVjdD1cInByb2plY3RJZFwiPlxuXG4gICAgPEdlbmVyaWNTeW5jaHJvbmljQ2F0ZWdvcnlPdmVydmlld1xuICAgICAgdi1mb3I9XCJjYXRlZ29yeSBpbiBjYXRlZ29yaWVzXCJcbiAgICAgIDprZXk9XCJjYXRlZ29yeS5uYW1lXCJcbiAgICAgIDpwcm9qZWN0SWQ9XCJwcm9qZWN0SWRcIlxuICAgICAgOmxheW91dD1cImxheW91dFwiXG4gICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgIDpjYXRlZ29yeT1cImNhdGVnb3J5XCI+XG4gICAgPC9HZW5lcmljU3luY2hyb25pY0NhdGVnb3J5T3ZlcnZpZXc+XG5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCBHZW5lcmljU3luY2hyb25pY0NhdGVnb3J5T3ZlcnZpZXcgZnJvbSAnLi9HZW5lcmljU3luY2hyb25pY0NhdGVnb3J5T3ZlcnZpZXcudnVlJ1xuXG4gIGltcG9ydCB0eXBlIHsgR2VuZXJpY0NhdGVnb3J5IH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcblxuICBpbnRlcmZhY2UgUHJvcHMge1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBjYXRlZ29yaWVzOiBHZW5lcmljQ2F0ZWdvcnlbXSxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogc3RyaW5nLFxuICAgICAgbGF5b3V0OiBzdHJpbmdcbiAgfVxuXG4gIHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczxQcm9wcz4oKSwge1xuICAgICAgcHJvamVjdElkOiBcIlwiLFxuICAgICAgY3VycmVudEludGVydmlld0lkOiBcIlwiLFxuICAgICAgbGF5b3V0OiAnaG9yaXpvbnRhbCdcbiAgfSlcblxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gICAgLmdlbmVyaWNjYXRlZ29yaWVzLWNvbnRhaW5lciBkaXYge1xuICAgICAgICBtYXJnaW46IDhweDtcbiAgICB9XG4gICAgLmdlbmVyaWNjYXRlZ29yaWVzLWNvbnRhaW5lciB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgfVxuICAgIC5nZW5lcmljY2F0ZWdvcmllcy1jb250YWluZXIudmVydGljYWwge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgICBmbGV4LXdyYXA6IHdyYXA7XG4gICAgIH1cbiAgICAgLmdlbmVyaWNjYXRlZ29yaWVzLWNvbnRhaW5lciA+ICoge1xuICAgICAgICAgcGFkZGluZzogMWVtO1xuICAgICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiY29udGV4dFwiXG4gICAgICAgdi1pZj1cImNvbnRleHQub3JpZ2luYWxcIj5cbiAgICA8ZW0+Tm9tIG9yaWdpbmFsPC9lbT5cbiAgPC9kaXY+XG4gIDxkaXYgY2xhc3M9XCJjb250ZXh0XCJcbiAgICAgICB2LWVsc2U+XG4gICAgPGRpdiBjbGFzcz1cImNoaWxkcmVuXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2F0ZWdvcnlcIlxuICAgICAgICAgICA6dGl0bGU9XCJjLm5hbWVcIlxuICAgICAgICAgICA6Y2xhc3M9XCJ7ICdoYXMtY2hpbGQnOiBpc0N1cnJlbnRDaGlsZChjLm5hbWUpIH1cIlxuICAgICAgICAgICB2LWZvcj1cImMgaW4gY29udGV4dC5jaGlsZHJlblwiXG4gICAgICAgICAgIDprZXk9XCJjLmlkXCI+XG4gICAgICAgIDxxLWNoZWNrYm94XG4gICAgICAgICAgc2l6ZT1cIjEwcHRcIlxuICAgICAgICAgIHYtaWY9XCIhIGlzQ3VycmVudENoaWxkKGMubmFtZSlcIlxuICAgICAgICAgIHYtbW9kZWw9XCJuZXdDaGlsZHJlblwiXG4gICAgICAgICAgOnZhbD1cImMubmFtZVwiIC8+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hpbGQtY2F0ZWdvcnktbmFtZVwiPnt7Yy5uYW1lfX08L3NwYW4+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgICA8ZGl2IGNsYXNzPVwicmVsYXRpb25cIj5cbiAgICAgIDxTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlbGF0aW9uXG4gICAgICAgIHYtaWY9XCJjb250ZXh0LnJlZmVyZW5jZVwiXG4gICAgICAgIDp0eXBlPVwiY29udGV4dC5yZWZlcmVuY2UuYWJzdHJhY3Rpb25UeXBlXCJcbiAgICAgICAgOmNoaWxkcmVuQ291bnQ9XCJjb250ZXh0LmNoaWxkcmVuLmxlbmd0aFwiPlxuICAgICAgPC9TcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlbGF0aW9uPlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJjYXRlZ29yeSByZWZlcmVuY2VcIlxuICAgICAgICAgdi1pZj1cImNvbnRleHQucmVmZXJlbmNlXCJcbiAgICAgICAgIDpjbGFzcz1cInsgJ2lzLWN1cnJlbnQnOiBpc0N1cnJlbnROYW1lKGNvbnRleHQucmVmZXJlbmNlLm5hbWUpIH1cIlxuICAgICAgICAgOnRpdGxlPVwiY29udGV4dC5yZWZlcmVuY2UubmFtZVwiPlxuICAgICAge3tjb250ZXh0LnJlZmVyZW5jZS5uYW1lfX1cbiAgICA8L2Rpdj5cbiAgICA8ZGl2IGNsYXNzPVwicGFyZW50c1wiPlxuICAgICAgPGRpdiBjbGFzcz1cImNhdGVnb3J5IHBhcmVudFwiXG4gICAgICAgICAgIDp0aXRsZT1cInBhcmVudD8ubmFtZSA/PyAnJ1wiXG4gICAgICAgICAgIDpjbGFzcz1cInsgJ2hhcy1wYXJlbnQnOiBpc0N1cnJlbnRQYXJlbnQocGFyZW50Py5uYW1lKSB9XCJcbiAgICAgICAgICAgdi1mb3I9XCJwYXJlbnQgaW4gY29udGV4dC5wYXJlbnRzXCJcbiAgICAgICAgICAgOmtleT1cInBhcmVudD8uaWQgPz8gJydcIj5cbiAgICAgICAge3twYXJlbnQ/Lm5hbWUgPz8gJyd9fVxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuICA8cS1zZWxlY3RcbiAgICBkZW5zZVxuICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICBmaWxsZWRcbiAgICA6bW9kZWwtdmFsdWU9XCJuYW1lXCJcbiAgICB1c2UtaW5wdXRcbiAgICBoaWRlLXNlbGVjdGVkXG4gICAgZmlsbC1pbnB1dFxuICAgIG1lbnUtYW5jaG9yPVwidG9wIHJpZ2h0XCJcbiAgICA6aW5wdXQtZGVib3VuY2U9XCIwXCJcbiAgICA6b3B0aW9ucz1cImNvbnRleHQ/LmNvbXBsZXRpb25zID8/IFtdXCJcbiAgICBAZmlsdGVyPVwiZmlsdGVyTmFtZXNcIlxuICAgIEBpbnB1dC12YWx1ZT1cInNldE5hbWVcIlxuICAgIEBrZXl1cC5lbnRlcj1cInZhbGlkYXRlXCJcbiAgICBhdXRvZm9jdXNcbiAgICA+XG4gICAgPHRlbXBsYXRlIHYtc2xvdDpuby1vcHRpb24+XG4gICAgICA8cS1pdGVtPlxuICAgICAgICA8cS1pdGVtLXNlY3Rpb24gY2xhc3M9XCJ0ZXh0LWdyZXlcIj5cbiAgICAgICAgICBObyByZXN1bHRzXG4gICAgICAgIDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICA8L3EtaXRlbT5cbiAgICA8L3RlbXBsYXRlPlxuICA8L3Etc2VsZWN0PlxuICA8ZGl2IGNsYXNzPVwicm93IHdyYXAganVzdGlmeS1iZXR3ZWVuXCI+XG4gICAgPHEtYnRuXG4gICAgICBmbGF0XG4gICAgICBzaXplPVwic21cIlxuICAgICAgQGNsaWNrPVwiY2FuY2VsXCI+Q2FuY2VsPC9xLWJ0bj5cbiAgICA8cS1idG5cbiAgICAgIGZsYXRcbiAgICAgIHNpemU9XCJzbVwiXG4gICAgICBAY2xpY2s9XCJ2YWxpZGF0ZVwiPk9LPC9xLWJ0bj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeSBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5J1xuICBpbXBvcnQgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbiBmcm9tICcuL1NwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5UmVsYXRpb24udnVlJ1xuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCBlbWl0ID0gZGVmaW5lRW1pdHMoWyAnY2hhbmdlJyBdKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgY2F0ZWdvcnk6IHsgdHlwZTogU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksIGRlZmF1bHQ6IG51bGwgfSxcbiAgICAgIGdlbmVyaWNHcmFwaHM6IHsgdHlwZTogT2JqZWN0LCBkZWZhdWx0OiBudWxsIH1cbiAgfSlcblxuICBjb25zdCBuYW1lID0gcmVmKHByb3BzLmNhdGVnb3J5Lm5hbWUpXG5cbiAgY29uc3QgbmV3Q2hpbGRyZW4gPSByZWYoW10pXG5cbiAgY29uc3QgY29tcGxldGlvbnMgPSByZWYoW10gYXMgc3RyaW5nW10pXG5cbiAgY29uc3QgY2hpbGRyZW5OYW1lcyA9IGNvbXB1dGVkKCgpID0+IG5ldyBTZXQocHJvcHMuY2F0ZWdvcnk/LmNoaWxkcmVuLm1hcChjID0+IGMubmFtZSkgPz8gW10pKVxuXG4gIGZ1bmN0aW9uIHZhbGlkYXRlICgpIHtcbiAgICAgIC8vIElmIHRoZSBzZWxlY3QgaGFzIGZvY3VzLCB0aGVuIHVzZSB0aGUgc2VsZWN0ZWQgbmFtZS4gRWxzZSB1c2UgdGhlIGlucHV0IG5hbWUgdmFsdWUuXG5cbiAgICAgIGlmIChwcm9wcy5jYXRlZ29yeSkge1xuICAgICAgICAgIC8qIElmIHRoZSBuZXcgbmFtZSBpcyBmcm9tIGFuIGV4aXN0aW5nIGNhdGVnb3J5IHRoYXQgaGFzIGFuIGFic3RyYWN0aW9uVHlwZSwgdGhlbiBhbHNvIHVwZGF0ZSBpdHMgYWJzdHJhY3Rpb25UeXBlICovXG4gICAgICAgICAgY29uc3QgZ2VuZXJpY1NvdXJjZSA9IHByb3BzLmdlbmVyaWNHcmFwaHMgPyBwcm9wcy5nZW5lcmljR3JhcGhzLmJ5TmFtZVtwcm9wcy5jYXRlZ29yeS5xdWFsaWZpZWROYW1lKG5hbWUudmFsdWUpXSA6IHt9XG4gICAgICAgICAgY29uc3QgYWJzdHJhY3Rpb25UeXBlID0gZ2VuZXJpY1NvdXJjZT8uYWJzdHJhY3Rpb25UeXBlIHx8ICcnXG4gICAgICAgICAgc3RvcmUudXBkYXRlRWxlbWVudChwcm9wcy5jYXRlZ29yeSwgeyBuYW1lOiBuYW1lLnZhbHVlLCBhYnN0cmFjdGlvblR5cGUgfSlcbiAgICAgIH1cblxuICAgICAgbmV3Q2hpbGRyZW4udmFsdWUuZm9yRWFjaChuID0+IHtcbiAgICAgICAgICBjb25zdCBnZW5lcmljU291cmNlID0gcHJvcHMuZ2VuZXJpY0dyYXBocyA/IHByb3BzLmdlbmVyaWNHcmFwaHMuYnlOYW1lW3Byb3BzLmNhdGVnb3J5LnF1YWxpZmllZE5hbWUobildIDoge31cbiAgICAgICAgICBjb25zdCBhYnN0cmFjdGlvblR5cGUgPSBnZW5lcmljU291cmNlPy5hYnN0cmFjdGlvblR5cGUgfHwgJydcbiAgICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShuLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb3BzLmNhdGVnb3J5LnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYGluOiR7cHJvcHMuY2F0ZWdvcnkuaWR9YCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBudWxsLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFic3RyYWN0aW9uVHlwZSlcbiAgICAgIH0pXG4gICAgICAvLyBTaW5jZSB2YWxpZGF0ZSBtYXkgYmUgY2FsbGVkIHR3aWNlLCByZXNldCB0aGUgbmV3Q2hpbGRyZW4gYXJyYXlcbiAgICAgIG5ld0NoaWxkcmVuLnZhbHVlID0gW11cblxuICAgICAgZW1pdCgnY2hhbmdlJywgbmFtZS52YWx1ZSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGNhbmNlbCAoKSB7XG4gICAgICBlbWl0KCdjaGFuZ2UnLCBwcm9wcy5jYXRlZ29yeS5uYW1lKVxuICB9XG5cbiAgY29uc3QgY29udGV4dCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNhdGVnb3JpZXMgPSBzdG9yZS5nZXRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yaWVzQnlOYW1lKHByb3BzLmNhdGVnb3J5LnByb2plY3RJZCwgbmFtZS52YWx1ZSlcbiAgICAgIGNvbnN0IGNvbXBsZXRpb25zID0gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlOYW1lc0J5UHJlZml4KHByb3BzLmNhdGVnb3J5LnByb2plY3RJZCwgbmFtZS52YWx1ZSlcbiAgICAgIGlmICghY2F0ZWdvcmllcy5sZW5ndGgpIHtcbiAgICAgICAgICByZXR1cm4geyBvcmlnaW5hbDogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICBjb21wbGV0aW9ucyB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGNoaWxkcmVuID0gT2JqZWN0LmZyb21FbnRyaWVzKGNhdGVnb3JpZXMubWFwKGMgPT4gYy5jaGlsZHJlbi5tYXAoY2hpbGQgPT4gWyBjaGlsZC5uYW1lLCBjaGlsZCBdKSkuZmxhdCgpKVxuICAgICAgICAgIGNvbnN0IHBhcmVudHMgPSBPYmplY3QuZnJvbUVudHJpZXMoY2F0ZWdvcmllcy5maWx0ZXIoYyA9PiBjLnBhcmVudCkubWFwKGMgPT4gW2MucGFyZW50Py5uYW1lLCBjLnBhcmVudCBdKSlcbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICByZWZlcmVuY2U6IGNhdGVnb3JpZXNbMF0sXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbIC4uLk9iamVjdC52YWx1ZXMoY2hpbGRyZW4pIF0gYXMgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlbXSxcbiAgICAgICAgICAgICAgcGFyZW50czogWyAuLi5PYmplY3QudmFsdWVzKHBhcmVudHMpIF0gYXMgU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlbXSxcbiAgICAgICAgICAgICAgY29tcGxldGlvbnNcbiAgICAgICAgICB9XG4gICAgICB9XG4gIH0pXG5cbiAgZnVuY3Rpb24gaXNDdXJyZW50Q2hpbGQgKG5hbWU6IHN0cmluZykge1xuICAgICAgcmV0dXJuIGNoaWxkcmVuTmFtZXMudmFsdWUuaGFzKG5hbWUpXG4gIH1cblxuICBmdW5jdGlvbiBpc0N1cnJlbnRQYXJlbnQgKG5hbWU6IHN0cmluZykge1xuICAgICAgcmV0dXJuIHByb3BzLmNhdGVnb3J5LnBhcmVudD8ubmFtZSA9PSBuYW1lXG4gIH1cblxuICBmdW5jdGlvbiBpc0N1cnJlbnROYW1lIChuYW1lOiBzdHJpbmcpIHtcbiAgICAgIHJldHVybiBwcm9wcy5jYXRlZ29yeT8ubmFtZSA9PT0gbmFtZVxuICB9XG5cbiAgZnVuY3Rpb24gc2V0TmFtZSAodmFsdWU6IHN0cmluZykge1xuICAgICAgbmFtZS52YWx1ZSA9IHZhbHVlXG4gIH1cblxuICBmdW5jdGlvbiBmaWx0ZXJOYW1lcyAoX3ZhbDogc3RyaW5nLCB1cGRhdGU6IChjYjogKCkgPT4gdm9pZCkgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgLy8gY29uc29sZS5sb2coXCJmaWx0ZXJOYW1lc1wiLCB2YWwsIGNvbnRleHQudmFsdWU/LmNvbXBsZXRpb25zKVxuICAgICAgdXBkYXRlKCgpID0+IHtcbiAgICAgICAgICBjb21wbGV0aW9ucy52YWx1ZSA9IGNvbnRleHQudmFsdWU/LmNvbXBsZXRpb25zID8/IFtdXG4gICAgICB9KVxuICB9XG48L3NjcmlwdD5cblxuICA8c3R5bGUgc2NvcGVkPlxuICAuY2F0ZWdvcnkge1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgYmxhY2s7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgbWFyZ2luOiAycHg7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgICAgZm9udC1zaXplOiA4cHg7XG4gICAgICB3aWR0aDogdmFyKC0tb3ZlcnZpZXctd2lkdGgpICFpbXBvcnRhbnQ7XG4gICAgICBoZWlnaHQ6IHZhcigtLW92ZXJ2aWV3LWhlaWdodCkgIWltcG9ydGFudDtcbiAgICAgIGFsaWduLXNlbGY6IGNlbnRlcjtcbiAgfVxuICAuY29udGV4dCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICAgIGZsZXg6IDA7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5jaGlsZHJlbiwgLnBhcmVudHMge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBmbGV4OiAwO1xuICB9XG4gIC5yZWZlcmVuY2Uge1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICBib3JkZXI6IDJweCBzb2xpZCBibGFjaztcbiAgfVxuICAucmVsYXRpb24ge1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgcGFkZGluZzogMDtcbiAgICAgIHdpZHRoOiAxMHB4O1xuICAgICAgbWluLWhlaWdodDogdmFyKC0tb3ZlcnZpZXctaGVpZ2h0KTtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxNHB4O1xuICB9XG4gIC5jb21wbGV0aW9ucyB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIG1heC1oZWlnaHQ6IDVlbTtcbiAgICAgIG92ZXJmbG93LXg6IGhpZGRlbjtcbiAgICAgIG92ZXJmbG93LXk6IGF1dG87XG4gIH1cbiAgLmhhcy1jaGlsZCxcbiAgLmhhcy1wYXJlbnQsXG4gIC5pcy1jdXJyZW50IHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IGxpZ2h0Z3JlZW47XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgcmVmPVwiY29udGFpbmVyXCJcbiAgICAgICA6Y2xhc3M9XCJbXG4gICAgICAgICAgICAgICAnc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktY29udGFpbmVyJyxcbiAgICAgICAgICAgICAgIGBzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS0ke2NhdGVnb3J5SWR9YCxcbiAgICAgICAgICAgICAgIGxheW91dFxuICAgICAgICAgICAgICAgXVwiXG4gICAgICAgOmRhdGEtc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnk9XCJjYXRlZ29yeUlkXCI+XG5cbiAgICA8ZGl2IDpjbGFzcz1cIlsgJ3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5JyBdXCJcbiAgICAgICAgIDpzdHlsZT1cInsgYmFja2dyb3VuZENvbG9yOiBjYXRlZ29yeS5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIlxuICAgICAgICAgdi1pZj1cImNhdGVnb3J5XCJcbiAgICAgICAgIDpkYXRhLXNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5PVwiY2F0ZWdvcnlJZFwiPlxuXG4gICAgICA8ZGl2IDpjbGFzcz1cIlsgJ3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWNoaWxkcmVuJyBdXCJcbiAgICAgICAgICAgdi1pZj1cIndpdGhDaGlsZHJlblwiPlxuICAgICAgICA8U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvblxuICAgICAgICAgIHYtZm9yPVwiYyBpbiBjYXRlZ29yeS5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImMuaWRcIlxuICAgICAgICAgIDppc0dlbmVyaWM9XCJpc0dlbmVyaWNcIlxuICAgICAgICAgIDpnZW5lcmljR3JhcGhzPVwiZ2VuZXJpY0dyYXBoc1wiXG4gICAgICAgICAgOmxheW91dD1cImxheW91dFwiXG4gICAgICAgICAgOndpdGhDaGlsZHJlbj1cIndpdGhDaGlsZHJlblwiXG4gICAgICAgICAgOmhpZGVKdXN0aWZpY2F0aW9ucz1cImhpZGVKdXN0aWZpY2F0aW9uc1wiXG4gICAgICAgICAgOmNhdGVnb3J5SWQ9XCJjLmlkXCI+XG4gICAgICAgIDwvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8RHJvcFpvbmUgZGF0YT1cImFkZFwiXG4gICAgICAgICAgICAgICAgdHlwZXM9XCJ1cG10L2Rlc2NyaXB0ZW0gdXBtdC9hbm5vdGF0aW9uIHVwbXQvc2VsZWN0aW9uXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cInJvdyBqdXN0aWZ5LWNlbnRlclwiXG4gICAgICAgICAgICAgICAgQGFubm90YXRpb249XCJkcm9wcGVkQW5ub3RhdGlvblwiXG4gICAgICAgICAgICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRTZWxlY3Rpb25cIlxuICAgICAgICAgICAgICAgIEBkZXNjcmlwdGVtPVwiZHJvcHBlZERlc2NyaXB0ZW1cIj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktanVzdGlmaWNhdGlvblwiXG4gICAgICAgICAgICAgdi1pZj1cImlzSnVzdGlmaWNhdGlvblZpc2libGVcIj5cbiAgICAgICAgICA8dWwgdi1pZj1cImlzR2VuZXJpY1wiXG4gICAgICAgICAgICAgIGNsYXNzPVwianVzdGlmaWNhdGlvbi1kZXNjcmlwdGVtc1wiPlxuICAgICAgICAgICAgPGxpIHYtZm9yPVwiZGVzY3JpcHRlbSBpbiBjYXRlZ29yeURlc2NyaXB0ZW1zXCIgOmtleT1cImRlc2NyaXB0ZW0uaWRcIj5cbiAgICAgICAgICAgICAgPERlc2NyaXB0ZW1SZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgICAgIDpkZXNjcmlwdGVtSWQ9XCJkZXNjcmlwdGVtLmlkXCJcbiAgICAgICAgICAgICAgICA6d2l0aE1lbnU9XCJmYWxzZVwiXG4gICAgICAgICAgICAgICAgOmlzUmVhZG9ubHk9XCJ0cnVlXCI+XG4gICAgICAgICAgICAgIDwvRGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uPlxuICAgICAgICAgICAgPC9saT5cbiAgICAgICAgICA8L3VsPlxuICAgICAgICAgIDxKdXN0aWZpY2F0aW9uUmVwcmVzZW50YXRpb25cbiAgICAgICAgICAgIHYtZWxzZVxuICAgICAgICAgICAgOmp1c3RpZmljYXRpb25JZD1cImNhdGVnb3J5Lmp1c3RpZmljYXRpb24/LmlkID8/ICcnXCI+XG4gICAgICAgICAgPC9KdXN0aWZpY2F0aW9uUmVwcmVzZW50YXRpb24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8RHJvcFpvbmUgOmRhdGE9XCJgaW46JHtjYXRlZ29yeUlkfWBcIlxuICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeSB1cG10L2dlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnkgdXBtdC9zZWxlY3Rpb24gdXBtdC9kZXNjcmlwdGVtIHVwbXQvYW5ub3RhdGlvblwiXG4gICAgICAgICAgICAgICAgQGFubm90YXRpb249XCJkcm9wcGVkQ3JlYXRpbmdBbm5vdGF0aW9uXCJcbiAgICAgICAgICAgICAgICBAc2VsZWN0aW9uPVwiZHJvcHBlZENyZWF0aW5nU2VsZWN0aW9uXCJcbiAgICAgICAgICAgICAgICBAZGVzY3JpcHRlbT1cImRyb3BwZWRDcmVhdGluZ0Rlc2NyaXB0ZW1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LXJlbGF0aW9uXCI+XG4gICAgICAgICAgPFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5UmVsYXRpb25cbiAgICAgICAgICAgIDp0eXBlPVwiY2F0ZWdvcnkuYWJzdHJhY3Rpb25UeXBlXCJcbiAgICAgICAgICAgIDpkaXJlY3Rpb249XCJsYXlvdXRcIlxuICAgICAgICAgICAgOmNoaWxkcmVuQ291bnQ9XCJjYXRlZ29yeS5jaGlsZHJlbi5sZW5ndGhcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1yZWxhdGlvbmluZm9cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1jcml0ZXJpb25cIj5cbiAgICAgICAgICAgICAge3sgY3JpdGVyaW9uIH19XG4gICAgICAgICAgICAgIDxxLXRvb2x0aXBcbiAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgZGVuc2U+XG4gICAgICAgICAgICAgICAgPGRpdiB2LWlmPVwiY3JpdGVyaW9uXCJcbiAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwiY3JpdGVyaW9uLXRvb2x0aXBcIj57eyBjcml0ZXJpb24gfX08L2Rpdj5cbiAgICAgICAgICAgICAgICBDcml0ZXJpb25cbiAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICAgIDxxLXBvcHVwLWVkaXQgdi1tb2RlbD1cImNyaXRlcmlvblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYXV0by1zYXZlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnV0dG9uc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHYtc2xvdD1cInNjb3BlXCI+XG4gICAgICAgICAgICAgICAgPHEtaW5wdXRcbiAgICAgICAgICAgICAgICAgIGxhYmVsPVwiQ3JpdGVyaW9uXCJcbiAgICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXh0YXJlYVwiXG4gICAgICAgICAgICAgICAgICB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgQGtleXVwLmN0cmwuZW50ZXI9XCJzY29wZS5zZXRcIlxuICAgICAgICAgICAgICAgICAgQGtleXVwLmVzYz1cInNjb3BlLmNhbmNlbFwiXG4gICAgICAgICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgICAgICAgYXV0b2dyb3dcbiAgICAgICAgICAgICAgICAgIGF1dG9mb2N1cyAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPEVsZW1lbnRNZW51XG4gICAgICAgICAgICAgIGNsYXNzPVwic3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktcmVsYXRpb25tZW51XCJcbiAgICAgICAgICAgICAgOmFjdGlvbnM9XCJyZWxhdGlvbkFjdGlvbnNcIiAvPlxuICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgIGNsYXNzPVwicHJpbnQtcmVtb3ZlZFwiXG4gICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgICAgdGl0bGU9XCJDcmVhdGUgYSBuZXcgY2hpbGQgY2F0ZWdvcnlcIlxuICAgICAgICAgICAgICBpY29uPVwibWRpLXBsdXNcIj5cbiAgICAgICAgICAgICAgPHEtbWVudVxuICAgICAgICAgICAgICAgIHRvdWNoLXBvc2l0aW9uPlxuICAgICAgICAgICAgICAgIDxxLWxpc3QgZGVuc2Ugc3R5bGU9XCJtaW4td2lkdGg6IDEwMHB4XCI+XG4gICAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICAgIHYtZm9yPVwiKFtsYWJlbCwgbmFtZV0sIGkpIGluIHByb3Bvc2VkQ2hpbGRyZW5OYW1lc1wiXG4gICAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZVxuICAgICAgICAgICAgICAgICAgICA6a2V5PVwiaVwiXG4gICAgICAgICAgICAgICAgICAgIEBjbGljay5zdG9wPVwiY3JlYXRlQ2hpbGRDYXRlZ29yeShuYW1lKVwiXG4gICAgICAgICAgICAgICAgICAgIHYtY2xvc2UtcG9wdXA+XG4gICAgICAgICAgICAgICAgICAgIHt7IGxhYmVsIH19XG4gICAgICAgICAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgICAgICAgICA8L3EtbGlzdD5cbiAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvRHJvcFpvbmU+XG5cbiAgICAgIDxEcm9wWm9uZSBkYXRhPVwiYWRkXCJcbiAgICAgICAgICAgICAgICB0eXBlcz1cInVwbXQvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnkgdXBtdC9nZW5lcmljc3luY2hyb25pY2NhdGVnb3J5IHVwbXQvc2VsZWN0aW9uIHVwbXQvZGVzY3JpcHRlbSB1cG10L2Fubm90YXRpb24gdXBtdC9jb2xvclwiXG4gICAgICAgICAgICAgICAgY2xhc3M9XCJyb3cganVzdGlmeS1jZW50ZXJcIlxuICAgICAgICAgICAgICAgIEBzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeT1cImRyb3BwZWRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgICAgICAgICAgQGdlbmVyaWNzeW5jaHJvbmljY2F0ZWdvcnk9XCJkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeVwiXG4gICAgICAgICAgICAgICAgQGFubm90YXRpb249XCJkcm9wcGVkQW5ub3RhdGlvblwiXG4gICAgICAgICAgICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRTZWxlY3Rpb25cIlxuICAgICAgICAgICAgICAgIEBkZXNjcmlwdGVtPVwiZHJvcHBlZERlc2NyaXB0ZW1cIlxuICAgICAgICAgICAgICAgIEBjb2xvcj1cImRyb3BwZWRDb2xvclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktaGVhZGVyXCJcbiAgICAgICAgICAgICA6Y2xhc3M9XCJ7ICdoYXMtZXJyb3InOiBnZW5lcmljRWxlbWVudC5lcnJvcnM/Lmxlbmd0aCB9XCI+XG4gICAgICAgICAgPERyYWdFbGVtZW50XG4gICAgICAgICAgICB0eXBlPVwic3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgICAgICAgOmRhdGE9XCJjYXRlZ29yeUlkXCJcbiAgICAgICAgICAgIEBjbGljay5tZXRhPVwiZGVidWdcIj5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgOm5hbWU9XCJjYXRlZ29yeUljb25cIj5cbiAgICAgICAgICAgIDwvcS1pY29uPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1uYW1lXCI+e3sgY2F0ZWdvcnlOYW1lIH19XG4gICAgICAgICAgICAgIDxxLXBvcHVwLWVkaXQgdi1tb2RlbD1cImNhdGVnb3J5TmFtZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF1dG8tc2F2ZT5cbiAgICAgICAgICAgICAgICA8Q2F0ZWdvcnlOYW1lSW5wdXQgQGNoYW5nZT1cInNjb3BlLmNhbmNlbFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDpnZW5lcmljR3JhcGhzPVwiZ2VuZXJpY0dyYXBoc1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDpjYXRlZ29yeT1cImNhdGVnb3J5XCIgLz5cbiAgICAgICAgICAgICAgPC9xLXBvcHVwLWVkaXQ+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8cS10b29sdGlwICBjbGFzcz1cImJnLXJlZC01XCIgYW5jaG9yPVwidG9wIHJpZ2h0XCIgc2VsZj1cInRvcCBsZWZ0XCIgdi1pZj1cImdlbmVyaWNFbGVtZW50LmVycm9ycz8ubGVuZ3RoXCI+XG4gICAgICAgICAgICAgIHt7IGNhdGVnb3J5TmFtZSB9fVxuICAgICAgICAgICAgICA8ZGl2IHYtZm9yPVwiZXJyb3IsIGtleSBpbiBnZW5lcmljRWxlbWVudC5lcnJvcnNcIlxuICAgICAgICAgICAgICAgICAgIDprZXk9XCJrZXlcIj5cbiAgICAgICAgICAgICAgICB7eyBlcnJvciB9fVxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvcS10b29sdGlwPlxuICAgICAgICAgICAgPHEtdG9vbHRpcCB2LWVsc2U+XG4gICAgICAgICAgICAgIHt7IGNhdGVnb3J5TmFtZSB9fSAoe3sgaXNHZW5lcmljID8gJ0dlbmVyaWMgU3luY2hyb25pYyBDYXRlZ29yeScgOiAnU3BlY2lmaWMgU3luY2hyb25pYyBDYXRlZ29yeScgfX1cbiAgICAgICAgICAgIDwvcS10b29sdGlwPlxuICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVsZW1lbnQtdG9vbGJhclwiPlxuICAgICAgICAgICAgPHEtYmFkZ2VcbiAgICAgICAgICAgICAgQGNsaWNrPVwiZGlzcGxheUp1c3RpZmljYXRpb24gPSAhZGlzcGxheUp1c3RpZmljYXRpb25cIlxuICAgICAgICAgICAgICBjbGFzcz1cImRlc2NyaXB0ZW1zLWJhZGdlXCJcbiAgICAgICAgICAgICAgY29sb3I9XCJncmV5LTZcIlxuICAgICAgICAgICAgICA6dGl0bGU9XCJgJHtjYXRlZ29yeURlc2NyaXB0ZW1Db3VudH0gZGVzY3JpcHRlbXNgXCJcbiAgICAgICAgICAgICAgcm91bmRlZD57eyBjYXRlZ29yeURlc2NyaXB0ZW1Db3VudCB9fTwvcS1iYWRnZT5cbiAgICAgICAgICAgIDxOb3RlSWNvblxuICAgICAgICAgICAgICA6ZWxlbWVudD1cImNhdGVnb3J5XCIgLz5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbGVtZW50LXRvb2xiYXItc2Vjb25kYXJ5IG9uLW5hbWUtaG92ZXJcIj5cbiAgICAgICAgICAgICAgPENvbG9yaXplSWNvblxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJjYXRlZ29yeUNvbG9yXCIgLz5cbiAgICAgICAgICAgICAgPEVsZW1lbnRNZW51XG4gICAgICAgICAgICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiIC8+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8RHJvcFpvbmUgOmRhdGE9XCJgYmVmb3JlOiR7Y2F0ZWdvcnlJZH1gXCJcbiAgICAgICAgICAgICAgICB2LWlmPVwiY2F0ZWdvcnkuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZFwiXG4gICAgICAgICAgICAgICAgdHlwZXM9XCJ1cG10L3NwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5IHVwbXQvZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeSB1cG10L3NlbGVjdGlvbiB1cG10L2Rlc2NyaXB0ZW0gdXBtdC9hbm5vdGF0aW9uXCJcbiAgICAgICAgICAgICAgICBjbGFzcz1cImVtcHR5LXBhZGRpbmcgbmV3c3NjLWRyb3B6b25lXCJcbiAgICAgICAgICAgICAgICBAc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnk9XCJkcm9wcGVkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICAgICAgICAgIEBnZW5lcmljc3luY2hyb25pY2NhdGVnb3J5PVwiZHJvcHBlZEdlbmVyaWNTeW5jaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICAgICAgICAgIEBhbm5vdGF0aW9uPVwiZHJvcHBlZENyZWF0aW5nQW5ub3RhdGlvblwiXG4gICAgICAgICAgICAgICAgQHNlbGVjdGlvbj1cImRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvblwiXG4gICAgICAgICAgICAgICAgQGRlc2NyaXB0ZW09XCJkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtXCI+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIEBjbGljaz1cImNyZWF0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGBiZWZvcmU6JHtjYXRlZ29yeUlkfWApXCJcbiAgICAgICAgICBkZW5zZVxuICAgICAgICAgIGNsYXNzPVwibmV3c3NjLWJ1dHRvbiBwcmludC1oaWRkZW5cIlxuICAgICAgICAgIDppY29uPVwiaXNWZXJ0aWNhbCA/ICdtZGktbWVudS11cCcgOiAnbWRpLW1lbnUtcmlnaHQnXCI+XG4gICAgICAgICAgPHEtdG9vbHRpcD5DcmVhdGUgYSBwYXJlbnQgY2F0ZWdvcnk8L3EtdG9vbHRpcD5cbiAgICAgICAgPC9xLWJ0bj5cbiAgICAgIDwvRHJvcFpvbmU+XG5cbiAgICAgIDxkaXZcbiAgICAgICAgdi1pZj1cImNhdGVnb3J5LnBhcmVudElkICYmIHdpdGhDaGlsZHJlblwiXG4gICAgICAgIGNsYXNzPVwic3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktZmlsbGVyXCJcbiAgICAgICAgPlxuICAgICAgICA8U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbiA6ZGlyZWN0aW9uPVwibGF5b3V0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOmNoaWxkcmVuQ291bnQ9XCIxXCIgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgPC9kaXY+XG5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHN0b3JlVG9SZWZzIH0gZnJvbSAncGluaWEnXG4gIGltcG9ydCB7IHVzZVF1YXNhciB9IGZyb20gJ3F1YXNhcidcbiAgaW1wb3J0IHsgc3RyaXBDb250ZXh0RnJvbU5hbWUgfSBmcm9tICcuL3V0aWwnXG5cbiAgaW1wb3J0IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IGZyb20gJ3N0b3Jlcy9tb2RlbHMvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknXG5cbiAgaW1wb3J0IERlc2NyaXB0ZW1SZXByZXNlbnRhdGlvbiBmcm9tICcuL0Rlc2NyaXB0ZW1SZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCBKdXN0aWZpY2F0aW9uUmVwcmVzZW50YXRpb24gZnJvbSAnLi9KdXN0aWZpY2F0aW9uUmVwcmVzZW50YXRpb24udnVlJ1xuICBpbXBvcnQgRHJvcFpvbmUgZnJvbSAnLi9Ecm9wWm9uZS52dWUnXG4gIGltcG9ydCBEcmFnRWxlbWVudCBmcm9tICcuL0RyYWdFbGVtZW50LnZ1ZSdcbiAgaW1wb3J0IENhdGVnb3J5TmFtZUlucHV0IGZyb20gJy4vQ2F0ZWdvcnlOYW1lSW5wdXQudnVlJ1xuICBpbXBvcnQgQ29sb3JpemVJY29uIGZyb20gJy4vQ29sb3JpemVJY29uLnZ1ZSdcbiAgaW1wb3J0IE5vdGVJY29uIGZyb20gJy4vTm90ZUljb24udnVlJ1xuICBpbXBvcnQgRWxlbWVudE1lbnUgZnJvbSAnLi9FbGVtZW50TWVudS52dWUnXG4gIGltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlbGF0aW9uIGZyb20gJy4vU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZWxhdGlvbi52dWUnXG5cbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuXG4gIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICBjb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IHsgY3VycmVudFByb2plY3RJZCB9ID0gc3RvcmVUb1JlZnMoaXN0b3JlKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgY2F0ZWdvcnlJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfSxcbiAgICAgIGdlbmVyaWNHcmFwaHM6IHsgdHlwZTogT2JqZWN0LCBkZWZhdWx0OiBudWxsIH0sXG4gICAgICBsYXlvdXQ6IHsgdHlwZTogU3RyaW5nLCBkZWZhdWx0OiBcImhvcml6b250YWxcIiB9LCAvLyBob3Jpem9udGFsIG9yIHZlcnRpY2FsXG4gICAgICBoaWRlSnVzdGlmaWNhdGlvbnM6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogZmFsc2UgfSxcbiAgICAgIGlzR2VuZXJpYzogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiBmYWxzZSB9LFxuICAgICAgd2l0aENoaWxkcmVuOiB7IHR5cGU6IEJvb2xlYW4sIGRlZmF1bHQ6IHRydWUgfVxuICB9KVxuXG4gIGNvbnN0IGNhdGVnb3J5ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCkpXG5cbiAgY29uc3QgY2F0ZWdvcnlOYW1lID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gY2F0ZWdvcnkudmFsdWUgPyBjYXRlZ29yeS52YWx1ZS5uYW1lIDogXCJcIlxuICAgICAgfSxcbiAgICAgIHNldCAodmFsdWU6IHN0cmluZykge1xuICAgICAgICAgIC8qIElmIHRoZSBuZXcgbmFtZSBpcyBmcm9tIGFuIGV4aXN0aW5nIGNhdGVnb3J5IHRoYXQgaGFzIGFuIGFic3RyYWN0aW9uVHlwZSwgdGhlbiBhbHNvIHVwZGF0ZSBpdHMgYWJzdHJhY3Rpb25UeXBlICovXG4gICAgICAgICAgY29uc3QgZnVsbE5hbWUgPSBjYXRlZ29yeS52YWx1ZT8ucXVhbGlmaWVkTmFtZSh2YWx1ZSkgPz8gdmFsdWVcbiAgICAgICAgICBjb25zdCBnZW5lcmljU291cmNlID0gcHJvcHMuZ2VuZXJpY0dyYXBocyA/IHByb3BzLmdlbmVyaWNHcmFwaHMuYnlOYW1lW2Z1bGxOYW1lXSA6IHt9XG4gICAgICAgICAgY29uc3QgYWJzdHJhY3Rpb25UeXBlID0gZ2VuZXJpY1NvdXJjZT8uYWJzdHJhY3Rpb25UeXBlIHx8ICcnXG4gICAgICAgICAgc3RvcmUudXBkYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCwgeyBuYW1lOiB2YWx1ZSwgYWJzdHJhY3Rpb25UeXBlOiBhYnN0cmFjdGlvblR5cGUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeUNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gY2F0ZWdvcnkudmFsdWUgPyBjYXRlZ29yeS52YWx1ZS5jb2xvciA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVTeW5jaHJvbmljQ2F0ZWdvcnlDb2xvcihjYXRlZ29yeS52YWx1ZT8ucHJvamVjdElkLCBjYXRlZ29yeS52YWx1ZT8ubmFtZSwgY29sb3IpXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgY2F0ZWdvcnlJY29uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuaXNHZW5lcmljID8gIFwibWRpLWFscGhhLXMtYm94XCIgOiBcIm1kaS1hbHBoYS1zLWJveC1vdXRsaW5lXCIpXG5cbiAgY29uc3QgY3JpdGVyaW9uID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0OiAoKSA9PiBjYXRlZ29yeS52YWx1ZT8uY3JpdGVyaW9uID8/ICcnLFxuICAgICAgc2V0OiAodmFsdWUpID0+IHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShwcm9wcy5jYXRlZ29yeUlkLCB7IGNyaXRlcmlvbjogdmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBpc0xlYWYgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICByZXR1cm4gIWNhdGVnb3J5LnZhbHVlPy5jaGlsZHJlbi5sZW5ndGhcbiAgfSlcblxuICBjb25zdCBpc1ZlcnRpY2FsID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMubGF5b3V0ID09ICd2ZXJ0aWNhbCcpXG5cbiAgLy8gSW5pdGlhbCBzdGF0ZSBmb3IgZGlzcGxheUp1c3RpZmljYXRpb25cbiAgLy8gSGlkZSBieSBkZWZhdWx0XG4gIGNvbnN0IGRpc3BsYXlKdXN0aWZpY2F0aW9uID0gcmVmKGZhbHNlKVxuXG4gIGNvbnN0IGlzSnVzdGlmaWNhdGlvblZpc2libGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICByZXR1cm4gY2F0ZWdvcnkudmFsdWU/Lmp1c3RpZmljYXRpb24/LmRlc2NyaXB0ZW1zPy5sZW5ndGggJiYgZGlzcGxheUp1c3RpZmljYXRpb24udmFsdWVcbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeURlc2NyaXB0ZW1zID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKCEgY2F0ZWdvcnkudmFsdWUgfHwgISBjdXJyZW50UHJvamVjdElkLnZhbHVlKSB7XG4gICAgICAgICAgcmV0dXJuIFtdXG4gICAgICB9XG4gICAgICBpZiAocHJvcHMuaXNHZW5lcmljKSB7XG4gICAgICAgICAgLy8gUXVlcnkgZm9yIGFsbCBkZXNjcmlwdGVtcyBmb3IgYWxsIGNhdGVnb3JpZXNcbiAgICAgICAgICBjb25zdCBjYXRlZ29yaWVzID0gc3RvcmUuZ2V0U3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcmllc0J5TmFtZSAoY3VycmVudFByb2plY3RJZC52YWx1ZSwgY2F0ZWdvcnkudmFsdWUubmFtZSlcbiAgICAgICAgICByZXR1cm4gY2F0ZWdvcmllcy5tYXAoY2F0ID0+IGNhdC5qdXN0aWZpY2F0aW9uPy5kZXNjcmlwdGVtcyB8fCBbXSkuZmxhdCgpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBjYXRlZ29yeS52YWx1ZT8uanVzdGlmaWNhdGlvbj8uZGVzY3JpcHRlbXMgfHwgW11cbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeURlc2NyaXB0ZW1Db3VudCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIHJldHVybiBjYXRlZ29yeURlc2NyaXB0ZW1zLnZhbHVlLmxlbmd0aFxuICB9KVxuXG4gIGlmIChpc0xlYWYudmFsdWUpIHtcbiAgICAgIGRpc3BsYXlKdXN0aWZpY2F0aW9uLnZhbHVlID0gISBwcm9wcy5oaWRlSnVzdGlmaWNhdGlvbnMgfHwgY2F0ZWdvcnlEZXNjcmlwdGVtQ291bnQudmFsdWUgPiAwXG4gIH1cblxuICBjb25zdCBnZW5lcmljRWxlbWVudCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGlmIChjYXRlZ29yeS52YWx1ZSAmJiBwcm9wcy5nZW5lcmljR3JhcGhzKSB7XG4gICAgICAgICAgcmV0dXJuICBwcm9wcy5nZW5lcmljR3JhcGhzLmJ5TmFtZVtjYXRlZ29yeS52YWx1ZS5mdWxsTmFtZV0gfHwgeyBjaGlsZHJlbk5hbWVzOiBuZXcgU2V0KCkgfVxuICAgICAgfVxuICAgICAgLy8gSW4gYWxsIG90aGVyIGNhc2VzLCByZXR1cm4gZW1wdHkgZGljdFxuICAgICAgcmV0dXJuIHt9XG4gIH0pXG5cbiAgY29uc3QgcHJvcG9zZWRDaGlsZHJlbk5hbWVzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgY3VycmVudENoaWxkcmVuID0gbmV3IFNldCgoY2F0ZWdvcnkudmFsdWU/LmNoaWxkcmVuIHx8IFtdKS5tYXAoY2hpbGQgPT4gY2hpbGQuZnVsbE5hbWUpKVxuICAgICAgY29uc3QgY2hpbGRyZW5OYW1lcyA9IFsgLi4uZ2VuZXJpY0VsZW1lbnQudmFsdWUuY2hpbGRyZW5OYW1lcy5kaWZmZXJlbmNlKGN1cnJlbnRDaGlsZHJlbikgXS50b1NvcnRlZCgpXG4gICAgICByZXR1cm4gWyBbXCJOZXcgY2hpbGQgY2F0ZWdvcnlcIiwgXCJcIl0sXG4gICAgICAgICAgICAgICAuLi5jaGlsZHJlbk5hbWVzLm1hcCgobmFtZTogc3RyaW5nKSA9PiBbIG5hbWUsIHN0cmlwQ29udGV4dEZyb21OYW1lKG5hbWUpIF0pIF1cbiAgfSlcblxuICBmdW5jdGlvbiBkZWJ1ZyAoKSB7XG4gICAgICAod2luZG93IGFzIGFueSkuY2F0ZWdvcnkgPSBjYXRlZ29yeS52YWx1ZTtcbiAgICAgIGNvbnNvbGUubG9nKFwiU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlcIiwgeyBjYXRlZ29yeTogY2F0ZWdvcnkudmFsdWUgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIHNob3dDb250ZW50ICgpIHtcbiAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgY29udGVudCBpcyBleHBhbmRlZCBhbmQgdmlzaWJsZVxuICAgICAgY29uc29sZS5sb2coXCJTaG91bGQgZXhwYW5kIFNTQ1wiKVxuICB9XG5cbiAgZnVuY3Rpb24gY3JlYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkgKHdoZXJlOiBzdHJpbmcsIG5hbWU6IHN0cmluZyA9IFwiXCIpIHtcbiAgICAgIGlmIChjYXRlZ29yeS52YWx1ZSkge1xuICAgICAgICAgIGlmICghIG5hbWUpIHtcbiAgICAgICAgICAgICAgbmFtZSA9IGlzdG9yZS5uZXdTU0NJZCgpXG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnN0IGZ1bGxOYW1lID0gY2F0ZWdvcnkudmFsdWUucXVhbGlmaWVkTmFtZShuYW1lKVxuICAgICAgICAgIGNvbnN0IGdlbmVyaWNTb3VyY2UgPSBwcm9wcy5nZW5lcmljR3JhcGhzID8gcHJvcHMuZ2VuZXJpY0dyYXBocy5ieU5hbWVbZnVsbE5hbWVdIDoge31cbiAgICAgICAgICBjb25zdCBhYnN0cmFjdGlvblR5cGUgPSBnZW5lcmljU291cmNlPy5hYnN0cmFjdGlvblR5cGUgfHwgJydcbiAgICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShuYW1lLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhdGVnb3J5LnZhbHVlLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2hlcmUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhYnN0cmFjdGlvblR5cGUpXG4gICAgICAgICAgc2hvd0NvbnRlbnQoKVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IChjYXRlZ29yeUlkOiBzdHJpbmcpIHtcbiAgICAgIC8vIERORCBvbiBhIGNhdGVnb3J5IHRvIHJlcGFyZW50XG4gICAgICBpZiAoIWNhdGVnb3J5SWQpIHtcbiAgICAgICAgICAvLyBFbXB0eSBjYXRlZ29yeUlkOiBjcmVhdGUgYSBuZXcgY2hpbGRcbiAgICAgICAgICBjcmVhdGVTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShgaW46JHtwcm9wcy5jYXRlZ29yeUlkfWApXG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBzdG9yZS5nZXRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShjYXRlZ29yeUlkKVxuICAgICAgaWYgKGNhdGVnb3J5SWQgIT09IHByb3BzLmNhdGVnb3J5SWQgJiYgc291cmNlKSB7XG4gICAgICAgICAgLy8gSXQgd2FzIG1heWJlIGEgcm9vdCBjYXRlZ29yeS4gUmVtb3ZlIGl0IGZyb20gdGhlIHJvb3RcbiAgICAgICAgICAvLyBjYXRlZ29yaWVzIGFuZCByZXBhcmVudC5cbiAgICAgICAgICBjb25zdCBzcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkID0gc291cmNlLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWRcbiAgICAgICAgICBpZiAoc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZCkge1xuICAgICAgICAgICAgICAvLyBJdCB3YXMgYSByb290IGNhdGVnb3J5IC0gbW92ZSBhbGwgaXRzIGNoaWxkcmVuIGFzIHJvb3QgY2F0ZWdvcmllc1xuICAgICAgICAgICAgICBzb3VyY2UuY2hpbGRyZW4uZm9yRWFjaChjaGlsZCA9PiBzdG9yZS51cGRhdGVTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShjaGlsZC5pZCwgeyBzcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJlbnRJZDogbnVsbCB9KSlcbiAgICAgICAgICB9XG4gICAgICAgICAgc3RvcmUudXBkYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoY2F0ZWdvcnlJZCwge1xuICAgICAgICAgICAgICBzcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkOiBudWxsLFxuICAgICAgICAgICAgICBwYXJlbnRJZDogcHJvcHMuY2F0ZWdvcnlJZFxuICAgICAgICAgIH0pXG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkR2VuZXJpY1N5bmNocm9uaWNDYXRlZ29yeSAoY2F0ZWdvcnlOYW1lOiBzdHJpbmcsIHdoZXJlOiBzdHJpbmcpIHtcbiAgICAgIGlmICh3aGVyZSA9PT0gJ2FkZCcpIHtcbiAgICAgICAgICAvLyBUaGVyZSBpcyBubyBcImFkZFwiIGZvciBub3dcbiAgICAgICAgICB3aGVyZSA9IGBpbjoke3Byb3BzLmNhdGVnb3J5SWR9YFxuICAgICAgfVxuICAgICAgaWYgKGNhdGVnb3J5LnZhbHVlKSB7XG4gICAgICAgICAgY29uc3QgZ2VuZXJpY1NvdXJjZSA9IHByb3BzLmdlbmVyaWNHcmFwaHMgPyBwcm9wcy5nZW5lcmljR3JhcGhzLmJ5TmFtZVtjYXRlZ29yeU5hbWVdIDoge31cbiAgICAgICAgICBjb25zdCBhYnN0cmFjdGlvblR5cGUgPSBnZW5lcmljU291cmNlPy5hYnN0cmFjdGlvblR5cGUgfHwgJydcbiAgICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShzdHJpcENvbnRleHRGcm9tTmFtZShjYXRlZ29yeU5hbWUpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhdGVnb3J5LnZhbHVlLnNwZWNpZmljc3luY2hyb25pY21vZGVsSWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2hlcmUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhYnN0cmFjdGlvblR5cGUpXG4gICAgICAgICAgc2hvd0NvbnRlbnQoKVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZERlc2NyaXB0ZW0gKGRlc2NyaXB0ZW1JZDogc3RyaW5nKSB7XG4gICAgICBjb25zdCBkZXNjcmlwdGVtID0gc3RvcmUuZ2V0RGVzY3JpcHRlbShkZXNjcmlwdGVtSWQpXG4gICAgICBpZiAoZGVzY3JpcHRlbSkge1xuICAgICAgICAgIHN0b3JlLmFkZFRleHRTZWxlY3Rpb25Ub1NwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGRlc2NyaXB0ZW0udG9KU09OKCksIHByb3BzLmNhdGVnb3J5SWQpXG4gICAgICAgICAgc3RvcmUuZGVsZXRlRGVzY3JpcHRlbShkZXNjcmlwdGVtSWQpXG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkQW5ub3RhdGlvbiAoYW5ub3RhdGlvbklkOiBzdHJpbmcpIHtcbiAgICAgIGNvbnN0IGFubm90YXRpb24gPSBzdG9yZS5nZXRBbm5vdGF0aW9uKGFubm90YXRpb25JZClcbiAgICAgIGlmIChhbm5vdGF0aW9uKSB7XG4gICAgICAgICAgc3RvcmUuYWRkVGV4dFNlbGVjdGlvblRvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoYW5ub3RhdGlvbi50b0pTT04oKSwgcHJvcHMuY2F0ZWdvcnlJZClcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWRTZWxlY3Rpb24gKHNlbGVjdGlvbkRhdGE6IHN0cmluZykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBzZWxlY3Rpb24gPSBKU09OLnBhcnNlKHNlbGVjdGlvbkRhdGEpXG4gICAgICAgICAgc3RvcmUuYWRkVGV4dFNlbGVjdGlvblRvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoc2VsZWN0aW9uLCBwcm9wcy5jYXRlZ29yeUlkKVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGBDYW5ub3QgcGFyc2UgJHtzZWxlY3Rpb25EYXRhfTogJHtlfWApXG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBkcm9wcGVkQ29sb3IgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZVN5bmNocm9uaWNDYXRlZ29yeUNvbG9yKGNhdGVnb3J5LnZhbHVlPy5wcm9qZWN0SWQsIGNhdGVnb3J5LnZhbHVlPy5uYW1lLCBjb2xvcilcbiAgfVxuXG4gIC8vIERyb3BwZWQgc2VsZWN0aW9ucyB0byBjcmVhdGUgYSBTU0NhdGVnb3J5LiBkYXRhIGlzIGJlZm9yZSBvciBhZnRlclxuICBmdW5jdGlvbiBkcm9wcGVkQ3JlYXRpbmdEZXNjcmlwdGVtIChkZXNjcmlwdGVtSWQ6IHN0cmluZywgd2hlcmU6IHN0cmluZykge1xuICAgICAgY29uc3QgZGVzY3JpcHRlbSA9IHN0b3JlLmdldERlc2NyaXB0ZW0oZGVzY3JpcHRlbUlkKVxuICAgICAgaWYgKGRlc2NyaXB0ZW0gJiYgY2F0ZWdvcnkudmFsdWUpIHtcbiAgICAgICAgICBzdG9yZS5hZGRTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeShpc3RvcmUubmV3U1NDSWQoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXRlZ29yeS52YWx1ZS5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdoZXJlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlc2NyaXB0ZW0udG9KU09OKCkpXG4gICAgICAgICAgc2hvd0NvbnRlbnQoKVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZENyZWF0aW5nQW5ub3RhdGlvbiAoYW5ub3RhdGlvbklkOiBzdHJpbmcsIHdoZXJlOiBzdHJpbmcpIHtcbiAgICAgIGNvbnN0IGFubm90YXRpb24gPSBzdG9yZS5nZXRBbm5vdGF0aW9uKGFubm90YXRpb25JZClcbiAgICAgIGlmIChhbm5vdGF0aW9uICYmIGNhdGVnb3J5LnZhbHVlKSB7XG4gICAgICAgICAgc3RvcmUuYWRkU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoaXN0b3JlLm5ld1NTQ0lkKCksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2F0ZWdvcnkudmFsdWUuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWxJZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aGVyZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbm5vdGF0aW9uLnRvSlNPTigpKVxuICAgICAgICAgIHNob3dDb250ZW50KClcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGRyb3BwZWRDcmVhdGluZ1NlbGVjdGlvbiAoc2VsZWN0aW9uRGF0YTogc3RyaW5nLCB3aGVyZTogc3RyaW5nKSB7XG4gICAgICB0cnkge1xuICAgICAgICAgIGNvbnN0IHNlbGVjdGlvbiA9IEpTT04ucGFyc2Uoc2VsZWN0aW9uRGF0YSlcbiAgICAgICAgICBpZiAoc2VsZWN0aW9uICYmIGNhdGVnb3J5LnZhbHVlKSB7XG4gICAgICAgICAgICAgIHN0b3JlLmFkZFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KGlzdG9yZS5uZXdTU0NJZCgpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXRlZ29yeS52YWx1ZS5zcGVjaWZpY3N5bmNocm9uaWNtb2RlbElkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aGVyZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2VsZWN0aW9uKVxuICAgICAgICAgICAgICBzaG93Q29udGVudCgpXG4gICAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGBDYW5ub3QgcGFyc2UgJHtzZWxlY3Rpb25EYXRhfTogJHtlfWApXG4gICAgICB9XG4gIH1cblxuICBmdW5jdGlvbiB1cGRhdGVBYnN0cmFjdGlvblR5cGUgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KHByb3BzLmNhdGVnb3J5SWQsIHsgYWJzdHJhY3Rpb25UeXBlOiB2YWx1ZSB9KVxuICB9XG5cbiAgZnVuY3Rpb24gY3JlYXRlQ2hpbGRDYXRlZ29yeSAobmFtZTogc3RyaW5nID0gXCJcIikge1xuICAgICAgY3JlYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkoYGluOiR7cHJvcHMuY2F0ZWdvcnlJZH1gLCBuYW1lKVxuICB9XG5cbiAgZnVuY3Rpb24gY3JpdGVyaW9uUG9wdXAgKCkge1xuICAgICAgY29uc3QgY3JpdGVyaW9uID0gY2F0ZWdvcnkudmFsdWU/LmNyaXRlcmlvbiB8fCBcIlwiXG4gICAgICAkcS5kaWFsb2coe1xuICAgICAgICAgIHRpdGxlOiAnRW50ZXIgYSBjcml0ZXJpb24gZm9yIHRoaXMgcmVsYXRpb24nLFxuICAgICAgICAgIGh0bWw6IHRydWUsXG4gICAgICAgICAgbWVzc2FnZTogJ1lvdSBjYW4gc3BlY2lmeSBhIGNyaXRlcmlvbiBmb3IgdGhpcyByZWxhdGlvbiBvciB0aGUgYXNzb2NpYXRlZCBjYXRlZ29yeS4nLFxuICAgICAgICAgIHByb21wdDoge1xuICAgICAgICAgICAgICBtb2RlbDogY3JpdGVyaW9uLFxuICAgICAgICAgICAgICB0eXBlOiAndGV4dCcgLy8gb3B0aW9uYWxcbiAgICAgICAgICB9LFxuICAgICAgICAgIGNhbmNlbDogdHJ1ZSxcbiAgICAgICAgICBwZXJzaXN0ZW50OiB0cnVlXG4gICAgICB9KS5vbk9rKG5ld1ZhbHVlID0+IHtcbiAgICAgICAgICBpZiAobmV3VmFsdWUpIHtcbiAgICAgICAgICAgICAgc3RvcmUudXBkYXRlU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCwgeyBjcml0ZXJpb246IG5ld1ZhbHVlIH0pXG4gICAgICAgICAgfVxuICAgICAgfSlcbiAgfVxuXG4gIGltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwudHMnXG5cbiAgY29uc3QgbWVudUFjdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY3Rpb25zOiBOYW1lZEFjdGlvbltdID0gW1xuICAgICAgICAgIFsgXCJEZWxldGUgdGhpcyBjYXRlZ29yeSBvbmx5XCIsICgpID0+IHN0b3JlLmRlbGV0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KHByb3BzLmNhdGVnb3J5SWQsIGZhbHNlKSBdLFxuICAgICAgICAgIFsgXCJEZWxldGUgdGhpcyBjYXRlZ29yeSBhbmQgaXRzIGNoaWxkcmVuXCIsICgpID0+IHN0b3JlLmRlbGV0ZVNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5KHByb3BzLmNhdGVnb3J5SWQsIHRydWUpIF0sXG4gICAgICBdXG4gICAgICBpZiAoY2F0ZWdvcnkudmFsdWUpIHtcbiAgICAgICAgICBjb25zdCBuYW1lID0gY2F0ZWdvcnlOYW1lLnZhbHVlXG4gICAgICAgICAgaWYgKG5hbWUuZW5kc1dpdGgoU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnkuQ09OVEVYVF9NQVJLRVIpKSB7XG4gICAgICAgICAgICAgIGFjdGlvbnMucHVzaChbIFwiU3RhbmRhcmQgY29uc2lzdGVuY3kgY2hlY2tcIiwgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgLy8gU3RyaXAgdHJhaWxpbmcgL1xuICAgICAgICAgICAgICAgICAgY2F0ZWdvcnlOYW1lLnZhbHVlID0gbmFtZS5zdWJzdHIoMCwgbmFtZS5sZW5ndGggLSAxKVxuICAgICAgICAgICAgICB9IF0pXG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgYWN0aW9ucy5wdXNoKFsgXCJDb250ZXh0dWFsaXplZCBjb25zaXN0ZW5jeSBjaGVja1wiLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAvLyBBZGQgdHJhaWxpbmcgL1xuICAgICAgICAgICAgICAgICAgY2F0ZWdvcnlOYW1lLnZhbHVlID0gbmFtZSArIFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5LkNPTlRFWFRfTUFSS0VSXG4gICAgICAgICAgICAgIH0gXSlcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gYWN0aW9uc1xuICB9KVxuXG4gIGNvbnN0IHJlbGF0aW9uQWN0aW9uczogTmFtZWRBY3Rpb25bXSA9IFtcbiAgICAgIFsgXCJDcmVhdGUgYSBuZXcgY2hpbGQgY2F0ZWdvcnlcIiwgKCkgPT4gY3JlYXRlQ2hpbGRDYXRlZ29yeSgpIF0sXG4gICAgICBbIFwiU2V0IGFzIGdlbmVyaWMgYWJzdHJhY3Rpb25cIiwgKCkgPT4gdXBkYXRlQWJzdHJhY3Rpb25UeXBlKCcnKSBdLFxuICAgICAgWyBcIlNldCBhcyBhZ2dyZWdhdGlvbiBhYnN0cmFjdGlvbiDii4RcIiwgKCkgPT4gdXBkYXRlQWJzdHJhY3Rpb25UeXBlKCdhZ2dyZWdhdGlvbicpIF0sXG4gICAgICBbIFwiU2V0IGFzIHNwZWNpYWxpemF0aW9uIGFic3RyYWN0aW9uIOKnjVwiLCAoKSA9PiB1cGRhdGVBYnN0cmFjdGlvblR5cGUoJ3NwZWNpYWxpemF0aW9uJykgXSxcbiAgICAgIFsgXCJEZWZpbmUgYSBjcml0ZXJpb24gZm9yIHRoaXMgYWJzdHJhY3Rpb24gcmVsYXRpb25cIiwgKCkgPT4gY3JpdGVyaW9uUG9wdXAoKSBdXG4gIF1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuICAuaGVhZGVyLWNsYXNzIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB9XG4gIC5lbGVtZW50LXRvb2xiYXIsIC5lbGVtZW50LXRvb2xiYXItc2Vjb25kYXJ5IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlbiB7XG4gICAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBhbGlnbi1zZWxmOiBjZW50ZXI7XG4gIH1cbiAgLnZlcnRpY2FsIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlbiB7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgbWFyZ2luOiAwIDFlbTtcbiAgfVxuICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktY2hpbGRyZW4uaG9yaXpvbnRhbCB7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1jb250YWluZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5IHtcbiAgICAgIG1pbi13aWR0aDogdmFyKC0tbW9tZW50LW1pbmltdW0td2lkdGgpO1xuICAgICAgbWluLWhlaWdodDogNDBweDtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgICBmbGV4OiAxO1xuICB9XG4gIC52ZXJ0aWNhbCAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnkge1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbi1yZXZlcnNlO1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgfVxuICAuaGlnaGxpZ2h0ZWQgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5IHtcbiAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWhpZ2hsaWdodGVkLWNvbG9yKTtcbiAgfVxuICAuaGlnaGxpZ2h0ZWQgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWhlYWRlciB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1oaWdobGlnaHRlZC1jb2xvcik7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWp1c3RpZmljYXRpb24ge1xuICAgICAgd2lkdGg6IGNhbGModmFyKC0tc3luY2hyb25pYy1jYXRlZ29yeS1kZXNjcmlwdGVtLXdpZHRoKSArIDUwcHgpO1xuICB9XG4gIC52ZXJ0aWNhbCAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktanVzdGlmaWNhdGlvbiB7XG4gICAgICB3aWR0aDogdmFyKC0tc3luY2hyb25pYy1jYXRlZ29yeS1kZXNjcmlwdGVtLXdpZHRoKTtcbiAgfVxuICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktaGVhZGVyIHtcbiAgICAgIHdpZHRoOiB2YXIoLS1zeW5jaHJvbmljLWNhdGVnb3J5LWhlYWRlci13aWR0aCk7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWp1c3RpZmljYXRpb24ge1xuICAgICAgYm9yZGVyOiAxcHggZGFzaGVkIGdyZXk7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWhlYWRlciB7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCBncmV5O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1oZWFkZXIuaGFzLWVycm9yIHtcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHJlZDtcbiAgfVxuICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktYm9keSB7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCBncmV5O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZ3JvdzogMTtcbiAgfVxuICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktYm9keSAucS1pdGVtIHtcbiAgICAgIHBhZGRpbmc6IDA7XG4gIH1cbiAgLnEtaXRlbV9fc2VjdGlvbi0tYXZhdGFyIHtcbiAgICAgIG1pbi13aWR0aDogMnB4O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1oYW5kbGUge1xuICAgICAgb3BhY2l0eTogLjU7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWhhbmRsZTpob3ZlciB7XG4gICAgICBvcGFjaXR5OiAuODtcbiAgfVxuICAub24tbmFtZS1ob3ZlciB7XG4gICAgICBvcGFjaXR5OiAwO1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1uYW1lIHtcbiAgICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgICAgd2lkdGg6IGNhbGMoMTAwJSAtIDE4cHgpO1xuICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgICAgIC8qIFNpbmNlIHdlIGRpc3BsYXkgYSBib3JkZXIgb24gaG92ZXIsIG1hdGNoIHRoZSBzcGFjZSBpbiBub24taG92ZXIgc3RhdGUgKi9cbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHRyYW5zcGFyZW50O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1uYW1lOmhvdmVyIHtcbiAgICAgIGJvcmRlcjogMXB4IGRhc2hlZCAjY2NjY2NjZWU7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWp1c3RpZmljYXRpb24ge1xuICAgICAgYWxpZ24tc2VsZjogY2VudGVyO1xuICAgICAgbWluLWhlaWdodDogMTZweDtcbiAgICAgIG9wYWNpdHk6IDEuMDtcbiAgICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMS41cyBlYXNlO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgfVxuICBAc3RhcnRpbmctc3R5bGUge1xuICAgICAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWp1c3RpZmljYXRpb24ge1xuICAgICAgICAgIG9wYWNpdHk6IDA7XG4gICAgICB9XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWhlYWRlciB7XG4gICAgICBhbGlnbi1zZWxmOiBjZW50ZXI7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1yZWxhdGlvbiB7XG4gICAgICB3aWR0aDogdmFyKC0tc3luY2hyb25pYy1jYXRlZ29yeS1yZWxhdGlvbi13aWR0aCk7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIH1cbiAgLnZlcnRpY2FsIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1yZWxhdGlvbiB7XG4gICAgICBoZWlnaHQ6IHZhcigtLXN5bmNocm9uaWMtY2F0ZWdvcnktcmVsYXRpb24td2lkdGgpO1xuICAgICAgd2lkdGg6IDEwMCU7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LXJlbGF0aW9uaW5mbyB7XG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICBib3R0b206IGNhbGMoNTAlICsgMTBweCk7XG4gICAgICB3aWR0aDogdmFyKC0tc3luY2hyb25pYy1jYXRlZ29yeS1yZWxhdGlvbi13aWR0aCk7XG4gICAgICBsZWZ0OiAwO1xuICAgICAgb3BhY2l0eTogMC4yO1xuICB9XG4gIC52ZXJ0aWNhbCAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktcmVsYXRpb25pbmZvIHtcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIHRvcDogMDtcbiAgICAgIHdpZHRoOiB2YXIoLS1zeW5jaHJvbmljLWNhdGVnb3J5LXJlbGF0aW9uLXdpZHRoKTtcbiAgICAgIGxlZnQ6IGNhbGMoNTAlIC0gNDBweCk7XG4gIH1cblxuICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktcmVsYXRpb246aG92ZXIgICAuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnktcmVsYXRpb25pbmZvIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWNyaXRlcmlvbiB7XG4gICAgICBib3JkZXI6IDFweCBkYXNoZWQgbGlnaHRncmV5O1xuICAgICAgd2lkdGg6IHZhcigtLXN5bmNocm9uaWMtY2F0ZWdvcnktcmVsYXRpb24td2lkdGgpO1xuICAgICAgbWluLWhlaWdodDogMWVtO1xuICAgICAgbWF4LWhlaWdodDogMjRweDtcblxuICAgICAgY29sb3I6ICM0NDQ7XG4gICAgICBmb250LXNpemU6IDlweDtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICB9XG5cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWhlYWRlcjpob3ZlciAub24tbmFtZS1ob3ZlciB7XG4gICAgICBvcGFjaXR5OiAxO1xuICB9XG4gIC5lbGVtZW50LXRvb2xiYXIge1xuICAgICAgaGVpZ2h0OiAyNHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5LWZpbGxlciB7XG4gICAgICBtYXJnaW46IGF1dG87XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgIGhlaWdodDogMjRweDtcbiAgICAgIGZsZXg6IDE7XG4gIH1cbiAgLnZlcnRpY2FsIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1maWxsZXIge1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIHdpZHRoOiAyNHB4O1xuICAgICAgaGVpZ2h0OiAyNHB4O1xuICB9XG4gIC5kZXNjcmlwdGVtcy1iYWRnZSB7XG4gICAgICBvcGFjaXR5OiAuNjtcbiAgfVxuICAuZGVzY3JpcHRlbXMtYmFkZ2U6aG92ZXIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgfVxuICAubmV3c3NjLWJ1dHRvbiB7XG4gICAgICB3aWR0aDogOHB4O1xuICAgICAgb3BhY2l0eTogLjU7XG4gIH1cbiAgLnZlcnRpY2FsIC5uZXdzc2MtYnV0dG9uIHtcbiAgICAgIGhlaWdodDogOHB4O1xuICAgICAgd2lkdGg6IDQ4cHg7XG4gIH1cbiAgLmNyaXRlcmlvbi10b29sdGlwIHtcbiAgICAgIHdoaXRlLXNwYWNlOiBwcmUtbGluZTtcbiAgfVxuICAuanVzdGlmaWNhdGlvbi1kZXNjcmlwdGVtcyB7XG4gICAgbGlzdC1zdHlsZTogbm9uZTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgbWFyZ2luOiAwO1xuICAgIHBhZGRpbmctbGVmdDogOHB4O1xuICB9XG4gIC5zcGVjaWZpY3N5bmNocm9uaWNjYXRlZ29yeS1jcml0ZXJpb24ge1xuICAgICAgY3Vyc29yOiB0ZXh0O1xuICB9XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2hvaXN0ZWRfMSIsIl9ob2lzdGVkXzIiLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX25vcm1hbGl6ZUNsYXNzIiwiX2hvaXN0ZWRfNCIsIl9jcmVhdGVDb21tZW50Vk5vZGUiLCJfaG9pc3RlZF81IiwiX2hvaXN0ZWRfNiIsIl9ob2lzdGVkXzciLCJfaG9pc3RlZF84IiwiX2hvaXN0ZWRfMyIsIl9ub3JtYWxpemVTdHlsZSIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX2NyZWF0ZVZOb2RlIiwiX3RvRGlzcGxheVN0cmluZyIsIl9jcmVhdGVCbG9jayIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJjb21wbGV0aW9ucyIsIm5hbWUiLCJfaG9pc3RlZF8xMCIsIl9ob2lzdGVkXzkiLCJfd2l0aEtleXMiLCJfd2l0aEN0eCIsImNhdGVnb3J5TmFtZSIsImNyaXRlcmlvbiIsIl93aXRoTW9kaWZpZXJzIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUEyREUsVUFBTSxRQUFRO0FBTWQsVUFBTSxZQUFZLElBQUksSUFBSTtBQUMxQixVQUFNLGFBQWEsU0FBUztBQUFBLE1BQ3hCLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxJQUFBLENBQ1g7QUFFRCxVQUFNLGNBQWMsSUFBSSxDQUFDO0FBRXpCLFVBQU0sa0JBQWtCLFNBQVMsTUFBTTtBQUNuQyxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBRUQsVUFBTSxtQkFBbUIsU0FBUyxNQUFNO0FBQ3BDLFlBQU0sUUFBUSxNQUFNO0FBQ3BCLGFBQU8sSUFBSyxRQUFRO0FBQUEsSUFDeEIsQ0FBQztBQUVELFVBQU0sZ0JBQWdCLFNBQVMsTUFBTSxNQUFNLFNBQVMsYUFBYTtBQUNqRSxVQUFNLG1CQUFtQixTQUFTLE1BQU0sTUFBTSxTQUFTLGdCQUFnQjtBQUN2RSxVQUFNLGFBQWEsU0FBUyxNQUFNLE1BQU0sa0JBQWtCLENBQUM7QUFFM0QsVUFBTSxpQkFBaUIsU0FBUyxPQUFPO0FBQUEsTUFDbkMsR0FBRyxXQUFXO0FBQUEsTUFDZCxHQUFHLFdBQVcsU0FBUztBQUFBLElBQUEsRUFDekI7QUFFRixVQUFNLGNBQWMsU0FBUyxPQUFPO0FBQUEsTUFDaEMsR0FBRyxXQUFXLFFBQVE7QUFBQSxNQUN0QixHQUFHLFdBQVcsU0FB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
