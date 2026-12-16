import { T as TouchPan, Q as QPopupEdit } from "./QSlider-DIBkFNG-.js";
import { c as createComponent, E as useDarkProps, n as getCurrentInstance, F as useDark, r as ref, b as computed, x as watch, aj as nextTick, h, C as hSlot, a6 as hDir, e as hMergeSlot, M as defineComponent, bE as mergeModels, bF as useModel, _ as _export_sfc, X as createElementBlock, R as openBlock, aa as createBaseVNode, Y as createVNode, aW as renderSlot, ae as normalizeClass, a3 as withModifiers, a8 as QIcon, O as useInterfaceStore, N as useProjectStore, bG as useRouter, af as resolveComponent, V as createCommentVNode, U as withCtx, Z as Fragment, $ as renderList, P as createBlock, ag as normalizeStyle, a1 as createTextVNode, a2 as toDisplayString, Q as QBtn, be as QInput, ar as withKeys } from "./index-tXxOWQ91.js";
import { Q as QSpace } from "./QSpace-DYsAj03A.js";
import { D as DropZone, a as DragElement, C as ColorizeIcon } from "./DropZone-BYgV_G54.js";
import { E as ElementMenu } from "./ElementMenu-CzTU_RhN.js";
import { Q as QMenu } from "./format-BCkK6hbR.js";
import { g as groupBy } from "./util-KtQ2RJbN.js";
const QSplitter = createComponent({
  name: "QSplitter",
  props: {
    ...useDarkProps,
    modelValue: {
      type: Number,
      required: true
    },
    reverse: Boolean,
    unit: {
      type: String,
      default: "%",
      validator: (v) => ["%", "px"].includes(v)
    },
    limits: {
      type: Array,
      validator: (v) => {
        if (v.length !== 2) return false;
        if (typeof v[0] !== "number" || typeof v[1] !== "number") return false;
        return v[0] >= 0 && v[0] <= v[1];
      }
    },
    emitImmediately: Boolean,
    horizontal: Boolean,
    disable: Boolean,
    beforeClass: [Array, String, Object],
    afterClass: [Array, String, Object],
    separatorClass: [Array, String, Object],
    separatorStyle: [Array, String, Object]
  },
  emits: ["update:modelValue"],
  setup(props, { slots, emit }) {
    const { proxy: { $q } } = getCurrentInstance();
    const isDark = useDark(props, $q);
    const rootRef = ref(null);
    const sideRefs = {
      before: ref(null),
      after: ref(null)
    };
    const classes = computed(
      () => `q-splitter no-wrap ${props.horizontal === true ? "q-splitter--horizontal column" : "q-splitter--vertical row"} q-splitter--${props.disable === true ? "disabled" : "workable"}` + (isDark.value === true ? " q-splitter--dark" : "")
    );
    const propName = computed(() => props.horizontal === true ? "height" : "width");
    const side = computed(() => props.reverse !== true ? "before" : "after");
    const computedLimits = computed(() => props.limits !== void 0 ? props.limits : props.unit === "%" ? [10, 90] : [50, Infinity]);
    function getCSSValue(value) {
      return (props.unit === "%" ? value : Math.round(value)) + props.unit;
    }
    const styles = computed(() => ({
      [side.value]: {
        [propName.value]: getCSSValue(props.modelValue)
      }
    }));
    let __dir, __maxValue, __value, __multiplier, __normalized;
    function pan(evt) {
      if (evt.isFirst === true) {
        const size = rootRef.value.getBoundingClientRect()[propName.value];
        __dir = props.horizontal === true ? "up" : "left";
        __maxValue = props.unit === "%" ? 100 : size;
        __value = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], props.modelValue));
        __multiplier = (props.reverse !== true ? 1 : -1) * (props.horizontal === true ? 1 : $q.lang.rtl === true ? -1 : 1) * (props.unit === "%" ? size === 0 ? 0 : 100 / size : 1);
        rootRef.value.classList.add("q-splitter--active");
        return;
      }
      if (evt.isFinal === true) {
        if (__normalized !== props.modelValue) {
          emit("update:modelValue", __normalized);
        }
        rootRef.value.classList.remove("q-splitter--active");
        return;
      }
      const val = __value + __multiplier * (evt.direction === __dir ? -1 : 1) * evt.distance[props.horizontal === true ? "y" : "x"];
      __normalized = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], val));
      sideRefs[side.value].value.style[propName.value] = getCSSValue(__normalized);
      if (props.emitImmediately === true && props.modelValue !== __normalized) {
        emit("update:modelValue", __normalized);
      }
    }
    const sepDirective = computed(() => {
      return [[
        TouchPan,
        pan,
        void 0,
        {
          [props.horizontal === true ? "vertical" : "horizontal"]: true,
          prevent: true,
          stop: true,
          mouse: true,
          mouseAllDir: true
        }
      ]];
    });
    function normalize(val, limits) {
      if (val < limits[0]) {
        emit("update:modelValue", limits[0]);
      } else if (val > limits[1]) {
        emit("update:modelValue", limits[1]);
      }
    }
    watch(() => props.modelValue, (v) => {
      normalize(v, computedLimits.value);
    });
    watch(() => props.limits, () => {
      nextTick(() => {
        normalize(props.modelValue, computedLimits.value);
      });
    });
    return () => {
      const child = [
        h("div", {
          ref: sideRefs.before,
          class: [
            "q-splitter__panel q-splitter__before" + (props.reverse === true ? " col" : ""),
            props.beforeClass
          ],
          style: styles.value.before
        }, hSlot(slots.before)),
        h("div", {
          class: [
            "q-splitter__separator",
            props.separatorClass
          ],
          style: props.separatorStyle,
          "aria-disabled": props.disable === true ? "true" : void 0
        }, [
          hDir(
            "div",
            { class: "q-splitter__separator-area absolute-full" },
            hSlot(slots.separator),
            "sep",
            props.disable !== true,
            () => sepDirective.value
          )
        ]),
        h("div", {
          ref: sideRefs.after,
          class: [
            "q-splitter__panel q-splitter__after" + (props.reverse === true ? "" : " col"),
            props.afterClass
          ],
          style: styles.value.after
        }, hSlot(slots.after))
      ];
      return h("div", {
        class: classes.value,
        ref: rootRef
      }, hMergeSlot(slots.default, child));
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "CustomExpansionItem",
  props: /* @__PURE__ */ mergeModels({
    expandIcon: { default: "mdi-plus" },
    expandedIcon: { default: "mdi-minus" },
    expandIconClass: { default: "" }
  }, {
    "modelValue": { default: true },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose }) {
    __expose();
    const isExpanded = useModel(__props, "modelValue");
    const itemClass = computed(() => {
      return isExpanded.value ? "expansion-item column expanded" : "expansion-item column collapsed";
    });
    const __returned__ = { isExpanded, itemClass };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$3 = { class: "expansion-header row items-center" };
const _hoisted_2$3 = { class: "expansion-body" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass($setup.itemClass)
  }, [
    createBaseVNode("div", _hoisted_1$3, [
      createVNode(QIcon, {
        class: normalizeClass(["expansion-icon", $props.expandIconClass]),
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => $setup.isExpanded = !$setup.isExpanded, ["stop"])),
        name: $setup.isExpanded ? $props.expandedIcon : $props.expandIcon
      }, null, 8, ["class", "name"]),
      renderSlot(_ctx.$slots, "header", {}, void 0, true)
    ]),
    createBaseVNode("div", _hoisted_2$3, [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ])
  ], 2);
}
const CustomExpansionItem = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-e7755e11"], ["__file", "CustomExpansionItem.vue"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "GenericDiachronicCategoryRepresentation",
  props: {
    categoryId: {},
    currentInterviewId: { default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const istore = useInterfaceStore();
    const store = useProjectStore();
    const props = __props;
    const popupEdit = ref(null);
    const router = useRouter();
    const genericdiachroniccategory = computed(() => store.getGenericDiachronicCategory(props.categoryId));
    function debug() {
      window.genericdiachroniccategory = genericdiachroniccategory.value;
      console.log("genericdiachroniccategory", genericdiachroniccategory.value);
    }
    const moments = computed(() => {
      return genericdiachroniccategory.value?.moments ?? [];
    });
    const currentMoments = computed(() => moments.value?.filter((m) => m.interviewId === props.currentInterviewId) || []);
    const genericcategoryName = computed({
      get() {
        return genericdiachroniccategory.value ? genericdiachroniccategory.value.name : "";
      },
      set(value) {
        store.updateElement(genericdiachroniccategory.value, { name: value });
      }
    });
    const categoryColor = computed({
      get() {
        return genericdiachroniccategory.value?.color ?? "";
      },
      set(color) {
        store.updateElement(genericdiachroniccategory.value, { color });
      }
    });
    const currentInterviewMomentsLabel = computed(() => {
      const count = currentMoments.value.length;
      if (count) {
        return `Present in ${count} moments in the current interview`;
      } else {
        return "Not present in the current interview";
      }
    });
    const momentsLabel = computed(() => {
      let output = "";
      const count = moments.value.length;
      if (count) {
        output = `Present in ${count} moments`;
      } else {
        output = "Not present in any interview";
      }
      return output;
    });
    function highlightMoment(momentId) {
      istore.setHighlightedMomentId(momentId);
    }
    function byInterview(moments2) {
      const repo = store.getRepo();
      const names = Object.fromEntries(repo.Interview.get().map((i) => [i.id, i.label]));
      return Object.entries(groupBy(moments2, "interviewId")).map(([id, arr]) => [names[id], arr.length]);
    }
    function switchTab(interviewName) {
      router.push({
        query: {
          tab: interviewName
        }
      }).catch((e) => {
        console.log(`Error when switching view: ${e}`);
      });
    }
    function droppedGenericDiachronicCategory(categoryId) {
      if (genericdiachroniccategory.value) {
        store.updateGenericDiachronicCategory(categoryId, {
          parentId: props.categoryId,
          folder: genericdiachroniccategory.value.folder
        });
      }
    }
    function droppedMoment(momentId) {
      store.addGenericDiachronicCategoryToMoment(
        props.categoryId,
        momentId
      );
    }
    const menuActions = [
      ["Add subcategory", () => genericdiachroniccategory.value && store.addGenericDiachronicSubcategory("DiachronicCategory", genericdiachroniccategory.value)],
      ["Delete", () => store.deleteGenericDiachronicCategory(props.categoryId)],
      ["Debug", () => debug()]
    ];
    const __returned__ = { istore, store, props, popupEdit, router, genericdiachroniccategory, debug, moments, currentMoments, genericcategoryName, categoryColor, currentInterviewMomentsLabel, momentsLabel, highlightMoment, byInterview, switchTab, droppedGenericDiachronicCategory, droppedMoment, menuActions, CustomExpansionItem, ColorizeIcon, DragElement, DropZone, ElementMenu };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["data-genericdiachroniccategory"];
const _hoisted_2$2 = { class: "genericdiachroniccategory-label" };
const _hoisted_3$1 = { class: "interview-moment-count" };
const _hoisted_4 = { class: "genericsynchroniccategory-children" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_GenericDiachronicCategoryRepresentation = resolveComponent("GenericDiachronicCategoryRepresentation", true);
  return $setup.genericdiachroniccategory ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "genericdiachroniccategory-container row",
    "data-genericdiachroniccategory": $props.categoryId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericdiachroniccategory-body",
      "expand-icon-class": { "invisible": $setup.genericdiachroniccategory.children?.length == 0 }
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "genericdiachroniccategory-header",
          types: "upmt/genericdiachroniccategory upmt/moment",
          onGenericdiachroniccategory: $setup.droppedGenericDiachronicCategory,
          onMoment: $setup.droppedMoment
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              class: "genericdiachroniccategory",
              onClick: $setup.debug,
              type: "genericdiachroniccategory",
              data: $setup.genericdiachroniccategory.id
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  ref: "handle",
                  style: normalizeStyle({
                    color: $setup.genericdiachroniccategory.color || "black",
                    border: "1px solid gray"
                  }),
                  class: "genericdiachroniccategory-handle",
                  size: "xs",
                  name: "mdi-alpha-d-box"
                }, null, 8, ["style"]),
                createBaseVNode("span", _hoisted_2$2, [
                  createTextVNode(toDisplayString($setup.genericdiachroniccategory.name) + " ", 1),
                  createVNode(QBtn, {
                    title: $setup.currentInterviewMomentsLabel,
                    size: "xs",
                    round: "",
                    dense: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(QMenu, { class: "column" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.currentMoments, (moment) => {
                            return openBlock(), createElementBlock("div", {
                              class: "flex row justify-between",
                              key: moment.id
                            }, [
                              createVNode(QBtn, {
                                label: moment.name,
                                align: "left",
                                "no-caps": "",
                                flat: "",
                                onClick: ($event) => $setup.highlightMoment(moment.id),
                                size: "sm",
                                style: normalizeStyle({ backgroundColor: moment.color || "transparent" }),
                                icon: "mdi-alpha-d-box-outline"
                              }, null, 8, ["label", "onClick", "style"])
                            ]);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString($setup.currentMoments.length), 1)
                    ]),
                    _: 1
                  }, 8, ["title"]),
                  _cache[3] || (_cache[3] = createTextVNode(" / ", -1)),
                  createVNode(QBtn, {
                    title: $setup.momentsLabel,
                    size: "xs",
                    round: "",
                    dense: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(QMenu, { class: "column" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.byInterview($setup.moments), ([name, count]) => {
                            return openBlock(), createElementBlock("div", {
                              class: "row items-left no-wrap",
                              key: name
                            }, [
                              createVNode(QBtn, {
                                class: "full-width justify-content-between",
                                align: "left",
                                "no-caps": "",
                                flat: "",
                                label: name,
                                icon: "mdi-comment-text-outline",
                                onClick: ($event) => $setup.switchTab(name),
                                size: "sm"
                              }, null, 8, ["label", "onClick"]),
                              createBaseVNode("strong", _hoisted_3$1, toDisplayString(count), 1)
                            ]);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString($setup.moments.length), 1)
                    ]),
                    _: 1
                  }, 8, ["title"]),
                  createVNode(QPopupEdit, {
                    ref: "popupEdit",
                    modelValue: $setup.genericcategoryName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.genericcategoryName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode(QInput, {
                        modelValue: scope.value,
                        "onUpdate:modelValue": ($event) => scope.value = $event,
                        onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                        dense: "",
                        autofocus: "",
                        counter: "",
                        onKeyup: withKeys(scope.set, ["enter"])
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createVNode(QSpace),
                createVNode($setup["ElementMenu"], { actions: $setup.menuActions }),
                createVNode($setup["ColorizeIcon"], {
                  class: "on-name-hover",
                  modelValue: $setup.categoryColor,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.categoryColor = $event)
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.genericdiachroniccategory.children, (cat) => {
            return openBlock(), createBlock(_component_GenericDiachronicCategoryRepresentation, {
              key: cat.id,
              categoryId: cat.id,
              currentInterviewId: $props.currentInterviewId
            }, null, 8, ["categoryId", "currentInterviewId"]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["expand-icon-class"])
  ], 8, _hoisted_1$2)) : createCommentVNode("", true);
}
const GenericDiachronicCategoryRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-ba2a635c"], ["__file", "GenericDiachronicCategoryRepresentation.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ModelFolderRepresentation",
  props: {
    modelfolderId: { type: String, default: "" },
    currentInterviewId: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const props = __props;
    const modelfolder = computed(() => store.getFolder(props.modelfolderId));
    function debug() {
      window.modelfolder = modelfolder.value;
      console.log("Modelfolder", modelfolder.value);
    }
    function droppedModelFolder(modelfolderId) {
      store.updateModelFolder(modelfolderId, { parentId: props.modelfolderId });
    }
    const modelfolderName = computed({
      get() {
        return modelfolder.value ? modelfolder.value.name : "";
      },
      set(value) {
        store.updateModelFolder(props.modelfolderId, { name: value });
      }
    });
    const modelfolderColor = computed({
      get() {
        return modelfolder.value ? modelfolder.value.color : "";
      },
      set(color) {
        store.updateModelFolder(props.modelfolderId, { color });
      }
    });
    const expand = computed({
      get() {
        return modelfolder.value ? modelfolder.value.isExpanded : true;
      },
      set(isExpanded) {
        store.updateModelFolder(props.modelfolderId, { isExpanded });
      }
    });
    const menuActions = computed(() => {
      const actions = [
        [`Add a folder`, () => store.addModelFolder(props.modelfolderId, "newfolder")],
        [`Add a category`, () => modelfolder.value && store.addGenericDiachronicCategory("DiachronicCategory", modelfolder.value)]
      ];
      if (modelfolder.value && modelfolder.value.parentId) {
        actions.push(["Delete", () => store.deleteModelFolder(props.modelfolderId)]);
      }
      return actions;
    });
    const __returned__ = { store, props, modelfolder, debug, droppedModelFolder, modelfolderName, modelfolderColor, expand, menuActions, CustomExpansionItem, ColorizeIcon, DropZone, DragElement, ElementMenu, GenericDiachronicCategoryRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["data-modelfolder"];
const _hoisted_2$1 = { class: "modelfolder-name" };
const _hoisted_3 = { class: "modelfolder-children" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ModelFolderRepresentation = resolveComponent("ModelFolderRepresentation", true);
  return $setup.modelfolder ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "modelfolder-container",
    style: normalizeStyle({ backgroundColor: $setup.modelfolder.color || "transparent" }),
    "data-modelfolder": $props.modelfolderId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericdiachroniccategory-body",
      modelValue: $setup.expand,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.expand = $event)
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "modelfolder-header",
          types: "upmt/modelfolder",
          onModelfolder: $setup.droppedModelFolder
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              type: "modelfolder",
              data: $props.modelfolderId,
              onClick: withModifiers($setup.debug, ["meta"])
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  size: "xs",
                  name: "mdi-folder-outline"
                }),
                createBaseVNode("span", _hoisted_2$1, [
                  createTextVNode(toDisplayString($setup.modelfolderName) + " ", 1),
                  createVNode(QPopupEdit, {
                    modelValue: $setup.modelfolderName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.modelfolderName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode(QInput, {
                        modelValue: scope.value,
                        "onUpdate:modelValue": ($event) => scope.value = $event,
                        onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                        dense: "",
                        autofocus: "",
                        counter: "",
                        onKeyup: withKeys(scope.set, ["enter"])
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode($setup["ColorizeIcon"], {
                    modelValue: $setup.modelfolderColor,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.modelfolderColor = $event)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              _: 1
            }, 8, ["data"]),
            createVNode(QSpace),
            createVNode($setup["ElementMenu"], { actions: $setup.menuActions }, null, 8, ["actions"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.folders, (f) => {
            return openBlock(), createElementBlock("div", {
              key: f.id
            }, [
              createVNode(_component_ModelFolderRepresentation, {
                currentInterviewId: $props.currentInterviewId,
                modelfolderId: f.id
              }, null, 8, ["currentInterviewId", "modelfolderId"])
            ]);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.genericdiachroniccategories, (c) => {
            return openBlock(), createElementBlock("div", {
              key: c.id
            }, [
              !c.parentId ? (openBlock(), createBlock($setup["GenericDiachronicCategoryRepresentation"], {
                key: 0,
                currentInterviewId: $props.currentInterviewId,
                categoryId: c.id
              }, null, 8, ["currentInterviewId", "categoryId"])) : createCommentVNode("", true)
            ]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 12, _hoisted_1$1)) : createCommentVNode("", true);
}
const ModelFolderRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-48f83641"], ["__file", "ModelFolderRepresentation.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "GenericDiachronicCategoriesRepresentation",
  props: {
    projectId: {},
    currentInterviewId: {},
    title: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const project = computed(() => store.activateProject(props.projectId));
    function addGenericDiachronicCategory() {
      if (project.value) {
        const category = store.addGenericDiachronicCategory(
          istore.newGDCId(),
          project.value.modelfolder
        );
        console.log("New GenericDiachronicCategory", category);
      }
    }
    const __returned__ = { props, store, istore, project, addGenericDiachronicCategory, ModelFolderRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["data-project"];
const _hoisted_2 = { class: "text-bold" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.project ? (openBlock(), createElementBlock("div", {
    class: "genericdiachroniccategories-container",
    key: $props.projectId,
    "data-project": $props.projectId
  }, [
    createBaseVNode("div", _hoisted_2, toDisplayString($props.title), 1),
    createVNode($setup["ModelFolderRepresentation"], {
      modelfolderId: $setup.project.modelfolder.id,
      currentInterviewId: $props.currentInterviewId
    }, null, 8, ["modelfolderId", "currentInterviewId"]),
    createVNode(QBtn, {
      flat: "",
      class: "genericdiachroniccategories-add",
      dense: "",
      size: "xs",
      title: "Add generic diachronic category",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.addGenericDiachronicCategory()),
      icon: "mdi-plus",
      "no-caps": ""
    })
  ], 8, _hoisted_1)) : createCommentVNode("", true);
}
const GenericDiachronicCategoriesRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-751910fb"], ["__file", "GenericDiachronicCategoriesRepresentation.vue"]]);
export {
  CustomExpansionItem as C,
  GenericDiachronicCategoriesRepresentation as G,
  QSplitter as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yaWVzUmVwcmVzZW50YXRpb24tQ3NWNVZoazguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc3BsaXR0ZXIvUVNwbGl0dGVyLmpzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvQ3VzdG9tRXhwYW5zaW9uSXRlbS52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9HZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5UmVwcmVzZW50YXRpb24udnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbi52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9HZW5lcmljRGlhY2hyb25pY0NhdGVnb3JpZXNSZXByZXNlbnRhdGlvbi52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgaCwgcmVmLCBjb21wdXRlZCwgd2F0Y2gsIG5leHRUaWNrLCBnZXRDdXJyZW50SW5zdGFuY2UgfSBmcm9tICd2dWUnXG5cbmltcG9ydCBUb3VjaFBhbiBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL3RvdWNoLXBhbi9Ub3VjaFBhbi5qcydcblxuaW1wb3J0IHVzZURhcmssIHsgdXNlRGFya1Byb3BzIH0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QsIGhNZXJnZVNsb3QsIGhEaXIgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRU3BsaXR0ZXInLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRGFya1Byb3BzLFxuXG4gICAgbW9kZWxWYWx1ZToge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgcmVxdWlyZWQ6IHRydWVcbiAgICB9LFxuICAgIHJldmVyc2U6IEJvb2xlYW4sXG4gICAgdW5pdDoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJyUnLFxuICAgICAgdmFsaWRhdG9yOiB2ID0+IFsgJyUnLCAncHgnIF0uaW5jbHVkZXModilcbiAgICB9LFxuXG4gICAgbGltaXRzOiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiB7XG4gICAgICAgIGlmICh2Lmxlbmd0aCAhPT0gMikgcmV0dXJuIGZhbHNlXG4gICAgICAgIGlmICh0eXBlb2YgdlsgMCBdICE9PSAnbnVtYmVyJyB8fCB0eXBlb2YgdlsgMSBdICE9PSAnbnVtYmVyJykgcmV0dXJuIGZhbHNlXG4gICAgICAgIHJldHVybiB2WyAwIF0gPj0gMCAmJiB2WyAwIF0gPD0gdlsgMSBdXG4gICAgICB9XG4gICAgfSxcblxuICAgIGVtaXRJbW1lZGlhdGVseTogQm9vbGVhbixcblxuICAgIGhvcml6b250YWw6IEJvb2xlYW4sXG4gICAgZGlzYWJsZTogQm9vbGVhbixcblxuICAgIGJlZm9yZUNsYXNzOiBbIEFycmF5LCBTdHJpbmcsIE9iamVjdCBdLFxuICAgIGFmdGVyQ2xhc3M6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF0sXG5cbiAgICBzZXBhcmF0b3JDbGFzczogWyBBcnJheSwgU3RyaW5nLCBPYmplY3QgXSxcbiAgICBzZXBhcmF0b3JTdHlsZTogWyBBcnJheSwgU3RyaW5nLCBPYmplY3QgXVxuICB9LFxuXG4gIGVtaXRzOiBbICd1cGRhdGU6bW9kZWxWYWx1ZScgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHk6IHsgJHEgfSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcblxuICAgIGNvbnN0IHJvb3RSZWYgPSByZWYobnVsbClcbiAgICBjb25zdCBzaWRlUmVmcyA9IHtcbiAgICAgIGJlZm9yZTogcmVmKG51bGwpLFxuICAgICAgYWZ0ZXI6IHJlZihudWxsKVxuICAgIH1cblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgJ3Etc3BsaXR0ZXIgbm8td3JhcCAnXG4gICAgICArIGAkeyBwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gJ3Etc3BsaXR0ZXItLWhvcml6b250YWwgY29sdW1uJyA6ICdxLXNwbGl0dGVyLS12ZXJ0aWNhbCByb3cnIH1gXG4gICAgICArIGAgcS1zcGxpdHRlci0tJHsgcHJvcHMuZGlzYWJsZSA9PT0gdHJ1ZSA/ICdkaXNhYmxlZCcgOiAnd29ya2FibGUnIH1gXG4gICAgICArIChpc0RhcmsudmFsdWUgPT09IHRydWUgPyAnIHEtc3BsaXR0ZXItLWRhcmsnIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgcHJvcE5hbWUgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICdoZWlnaHQnIDogJ3dpZHRoJykpXG4gICAgY29uc3Qgc2lkZSA9IGNvbXB1dGVkKCgpID0+IChwcm9wcy5yZXZlcnNlICE9PSB0cnVlID8gJ2JlZm9yZScgOiAnYWZ0ZXInKSlcblxuICAgIGNvbnN0IGNvbXB1dGVkTGltaXRzID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgcHJvcHMubGltaXRzICE9PSB2b2lkIDBcbiAgICAgICAgPyBwcm9wcy5saW1pdHNcbiAgICAgICAgOiAocHJvcHMudW5pdCA9PT0gJyUnID8gWyAxMCwgOTAgXSA6IFsgNTAsIEluZmluaXR5IF0pXG4gICAgKSlcblxuICAgIGZ1bmN0aW9uIGdldENTU1ZhbHVlICh2YWx1ZSkge1xuICAgICAgcmV0dXJuIChwcm9wcy51bml0ID09PSAnJScgPyB2YWx1ZSA6IE1hdGgucm91bmQodmFsdWUpKSArIHByb3BzLnVuaXRcbiAgICB9XG5cbiAgICBjb25zdCBzdHlsZXMgPSBjb21wdXRlZCgoKSA9PiAoe1xuICAgICAgWyBzaWRlLnZhbHVlIF06IHtcbiAgICAgICAgWyBwcm9wTmFtZS52YWx1ZSBdOiBnZXRDU1NWYWx1ZShwcm9wcy5tb2RlbFZhbHVlKVxuICAgICAgfVxuICAgIH0pKVxuXG4gICAgbGV0IF9fZGlyLCBfX21heFZhbHVlLCBfX3ZhbHVlLCBfX211bHRpcGxpZXIsIF9fbm9ybWFsaXplZFxuXG4gICAgZnVuY3Rpb24gcGFuIChldnQpIHtcbiAgICAgIGlmIChldnQuaXNGaXJzdCA9PT0gdHJ1ZSkge1xuICAgICAgICBjb25zdCBzaXplID0gcm9vdFJlZi52YWx1ZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVsgcHJvcE5hbWUudmFsdWUgXVxuXG4gICAgICAgIF9fZGlyID0gcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICd1cCcgOiAnbGVmdCdcbiAgICAgICAgX19tYXhWYWx1ZSA9IHByb3BzLnVuaXQgPT09ICclJyA/IDEwMCA6IHNpemVcbiAgICAgICAgX192YWx1ZSA9IE1hdGgubWluKF9fbWF4VmFsdWUsIGNvbXB1dGVkTGltaXRzLnZhbHVlWyAxIF0sIE1hdGgubWF4KGNvbXB1dGVkTGltaXRzLnZhbHVlWyAwIF0sIHByb3BzLm1vZGVsVmFsdWUpKVxuICAgICAgICBfX211bHRpcGxpZXIgPSAocHJvcHMucmV2ZXJzZSAhPT0gdHJ1ZSA/IDEgOiAtMSlcbiAgICAgICAgICAqIChwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gMSA6ICgkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/IC0xIDogMSkpXG4gICAgICAgICAgKiAocHJvcHMudW5pdCA9PT0gJyUnID8gKHNpemUgPT09IDAgPyAwIDogMTAwIC8gc2l6ZSkgOiAxKVxuXG4gICAgICAgIHJvb3RSZWYudmFsdWUuY2xhc3NMaXN0LmFkZCgncS1zcGxpdHRlci0tYWN0aXZlJylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmIChldnQuaXNGaW5hbCA9PT0gdHJ1ZSkge1xuICAgICAgICBpZiAoX19ub3JtYWxpemVkICE9PSBwcm9wcy5tb2RlbFZhbHVlKSB7XG4gICAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBfX25vcm1hbGl6ZWQpXG4gICAgICAgIH1cblxuICAgICAgICByb290UmVmLnZhbHVlLmNsYXNzTGlzdC5yZW1vdmUoJ3Etc3BsaXR0ZXItLWFjdGl2ZScpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCB2YWwgPSBfX3ZhbHVlXG4gICAgICAgICsgX19tdWx0aXBsaWVyXG4gICAgICAgICogKGV2dC5kaXJlY3Rpb24gPT09IF9fZGlyID8gLTEgOiAxKVxuICAgICAgICAqIGV2dC5kaXN0YW5jZVsgcHJvcHMuaG9yaXpvbnRhbCA9PT0gdHJ1ZSA/ICd5JyA6ICd4JyBdXG5cbiAgICAgIF9fbm9ybWFsaXplZCA9IE1hdGgubWluKF9fbWF4VmFsdWUsIGNvbXB1dGVkTGltaXRzLnZhbHVlWyAxIF0sIE1hdGgubWF4KGNvbXB1dGVkTGltaXRzLnZhbHVlWyAwIF0sIHZhbCkpXG5cbiAgICAgIHNpZGVSZWZzWyBzaWRlLnZhbHVlIF0udmFsdWUuc3R5bGVbIHByb3BOYW1lLnZhbHVlIF0gPSBnZXRDU1NWYWx1ZShfX25vcm1hbGl6ZWQpXG5cbiAgICAgIGlmIChwcm9wcy5lbWl0SW1tZWRpYXRlbHkgPT09IHRydWUgJiYgcHJvcHMubW9kZWxWYWx1ZSAhPT0gX19ub3JtYWxpemVkKSB7XG4gICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgX19ub3JtYWxpemVkKVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHNlcERpcmVjdGl2ZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIC8vIGlmIHByb3BzLmRpc2FibGUgIT09IHRydWVcbiAgICAgIHJldHVybiBbIFtcbiAgICAgICAgVG91Y2hQYW4sXG4gICAgICAgIHBhbixcbiAgICAgICAgdm9pZCAwLFxuICAgICAgICB7XG4gICAgICAgICAgWyBwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gJ3ZlcnRpY2FsJyA6ICdob3Jpem9udGFsJyBdOiB0cnVlLFxuICAgICAgICAgIHByZXZlbnQ6IHRydWUsXG4gICAgICAgICAgc3RvcDogdHJ1ZSxcbiAgICAgICAgICBtb3VzZTogdHJ1ZSxcbiAgICAgICAgICBtb3VzZUFsbERpcjogdHJ1ZVxuICAgICAgICB9XG4gICAgICBdIF1cbiAgICB9KVxuXG4gICAgZnVuY3Rpb24gbm9ybWFsaXplICh2YWwsIGxpbWl0cykge1xuICAgICAgaWYgKHZhbCA8IGxpbWl0c1sgMCBdKSB7XG4gICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbGltaXRzWyAwIF0pXG4gICAgICB9XG4gICAgICBlbHNlIGlmICh2YWwgPiBsaW1pdHNbIDEgXSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGxpbWl0c1sgMSBdKVxuICAgICAgfVxuICAgIH1cblxuICAgIHdhdGNoKCgpID0+IHByb3BzLm1vZGVsVmFsdWUsIHYgPT4ge1xuICAgICAgbm9ybWFsaXplKHYsIGNvbXB1dGVkTGltaXRzLnZhbHVlKVxuICAgIH0pXG5cbiAgICB3YXRjaCgoKSA9PiBwcm9wcy5saW1pdHMsICgpID0+IHtcbiAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgbm9ybWFsaXplKHByb3BzLm1vZGVsVmFsdWUsIGNvbXB1dGVkTGltaXRzLnZhbHVlKVxuICAgICAgfSlcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gW1xuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgcmVmOiBzaWRlUmVmcy5iZWZvcmUsXG4gICAgICAgICAgY2xhc3M6IFtcbiAgICAgICAgICAgICdxLXNwbGl0dGVyX19wYW5lbCBxLXNwbGl0dGVyX19iZWZvcmUnICsgKHByb3BzLnJldmVyc2UgPT09IHRydWUgPyAnIGNvbCcgOiAnJyksXG4gICAgICAgICAgICBwcm9wcy5iZWZvcmVDbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IHN0eWxlcy52YWx1ZS5iZWZvcmVcbiAgICAgICAgfSwgaFNsb3Qoc2xvdHMuYmVmb3JlKSksXG5cbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAncS1zcGxpdHRlcl9fc2VwYXJhdG9yJyxcbiAgICAgICAgICAgIHByb3BzLnNlcGFyYXRvckNsYXNzXG4gICAgICAgICAgXSxcbiAgICAgICAgICBzdHlsZTogcHJvcHMuc2VwYXJhdG9yU3R5bGUsXG4gICAgICAgICAgJ2FyaWEtZGlzYWJsZWQnOiBwcm9wcy5kaXNhYmxlID09PSB0cnVlID8gJ3RydWUnIDogdm9pZCAwXG4gICAgICAgIH0sIFtcbiAgICAgICAgICBoRGlyKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7IGNsYXNzOiAncS1zcGxpdHRlcl9fc2VwYXJhdG9yLWFyZWEgYWJzb2x1dGUtZnVsbCcgfSxcbiAgICAgICAgICAgIGhTbG90KHNsb3RzLnNlcGFyYXRvciksXG4gICAgICAgICAgICAnc2VwJyxcbiAgICAgICAgICAgIHByb3BzLmRpc2FibGUgIT09IHRydWUsXG4gICAgICAgICAgICAoKSA9PiBzZXBEaXJlY3RpdmUudmFsdWVcbiAgICAgICAgICApXG4gICAgICAgIF0pLFxuXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICByZWY6IHNpZGVSZWZzLmFmdGVyLFxuICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAncS1zcGxpdHRlcl9fcGFuZWwgcS1zcGxpdHRlcl9fYWZ0ZXInICsgKHByb3BzLnJldmVyc2UgPT09IHRydWUgPyAnJyA6ICcgY29sJyksXG4gICAgICAgICAgICBwcm9wcy5hZnRlckNsYXNzXG4gICAgICAgICAgXSxcbiAgICAgICAgICBzdHlsZTogc3R5bGVzLnZhbHVlLmFmdGVyXG4gICAgICAgIH0sIGhTbG90KHNsb3RzLmFmdGVyKSlcbiAgICAgIF1cblxuICAgICAgcmV0dXJuIGgoJ2RpdicsIHtcbiAgICAgICAgY2xhc3M6IGNsYXNzZXMudmFsdWUsXG4gICAgICAgIHJlZjogcm9vdFJlZlxuICAgICAgfSwgaE1lcmdlU2xvdChzbG90cy5kZWZhdWx0LCBjaGlsZCkpXG4gICAgfVxuICB9XG59KVxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IDpjbGFzcz1cIml0ZW1DbGFzc1wiPlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24taGVhZGVyIHJvdyBpdGVtcy1jZW50ZXJcIj5cbiAgICAgIDxxLWljb25cbiAgICAgICAgY2xhc3M9XCJleHBhbnNpb24taWNvblwiXG4gICAgICAgIDpjbGFzcz1cImV4cGFuZEljb25DbGFzc1wiXG4gICAgICAgIEBjbGljay5zdG9wPVwiaXNFeHBhbmRlZCA9ICFpc0V4cGFuZGVkXCJcbiAgICAgICAgOm5hbWU9XCJpc0V4cGFuZGVkID8gZXhwYW5kZWRJY29uIDogZXhwYW5kSWNvblwiIC8+XG4gICAgICA8c2xvdCBuYW1lPVwiaGVhZGVyXCI+PC9zbG90PlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24tYm9keVwiPlxuICAgICAgPHNsb3Q+PC9zbG90PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGludGVyZmFjZSBQcm9wcyB7XG4gICAgICBleHBhbmRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kZWRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kSWNvbkNsYXNzPzogb2JqZWN0IHwgc3RyaW5nXG4gIH1cbiAgd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPFByb3BzPigpLCB7XG4gICAgICBleHBhbmRJY29uOiBcIm1kaS1wbHVzXCIsXG4gICAgICBleHBhbmRlZEljb246IFwibWRpLW1pbnVzXCIsXG4gICAgICBleHBhbmRJY29uQ2xhc3M6IFwiXCJcbiAgfSlcblxuICBjb25zdCBpc0V4cGFuZGVkID0gZGVmaW5lTW9kZWwoeyBkZWZhdWx0OiB0cnVlIH0pXG5cbiAgY29uc3QgaXRlbUNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIGlzRXhwYW5kZWQudmFsdWUgPyBcImV4cGFuc2lvbi1pdGVtIGNvbHVtbiBleHBhbmRlZFwiIDogXCJleHBhbnNpb24taXRlbSBjb2x1bW4gY29sbGFwc2VkXCJcbiAgfSlcbjwvc2NyaXB0PlxuPHN0eWxlIHNjb3BlZD5cbi5jb2xsYXBzZWQgLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBkaXNwbGF5OiBub25lO1xufVxuLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBtYXJnaW4tbGVmdDogMTZweDtcbn1cbi5leHBhbnNpb24taGVhZGVyIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB0cmFuc3BhcmVudDtcbn1cbi5leHBhbnNpb24taGVhZGVyOmhvdmVyIHtcbiAgICBib3JkZXI6IDFweCBkYXNoZWQgI2NjYztcbn1cbi5leHBhbnNpb24taWNvbiB7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktY29udGFpbmVyIHJvd1wiXG4gICAgICAgdi1pZj1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgIDpkYXRhLWdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk9XCJjYXRlZ29yeUlkXCI+XG4gICAgPGN1c3RvbS1leHBhbnNpb24taXRlbVxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWJvZHlcIlxuICAgICAgOmV4cGFuZC1pY29uLWNsYXNzPVwieyAnaW52aXNpYmxlJzogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlbj8ubGVuZ3RoID09IDAgfVwiXG4gICAgICA+XG5cbiAgICAgIDx0ZW1wbGF0ZSB2LXNsb3Q6aGVhZGVyPlxuICAgICAgICA8RHJvcFpvbmUgZGF0YT1cImhlYWRlclwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5IHVwbXQvbW9tZW50XCJcbiAgICAgICAgICAgICAgICAgIEBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5PVwiZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICAgICAgICAgICAgQG1vbWVudD1cImRyb3BwZWRNb21lbnRcIj5cbiAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgIGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJkZWJ1Z1wiXG4gICAgICAgICAgICB0eXBlPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiXG4gICAgICAgICAgICA6ZGF0YT1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkuaWRcIj5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgcmVmPVwiaGFuZGxlXCJcbiAgICAgICAgICAgICAgOnN0eWxlPVwieyBjb2xvcjogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jb2xvciB8fCAnYmxhY2snICxcbiAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAnMXB4IHNvbGlkIGdyYXknIH1cIlxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGFuZGxlXCJcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveFwiIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbGFiZWxcIj5cbiAgICAgICAgICAgICAge3sgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIDp0aXRsZT1cImN1cnJlbnRJbnRlcnZpZXdNb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2ICB2LWZvcj1cIm1vbWVudCBpbiBjdXJyZW50TW9tZW50c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImZsZXggcm93IGp1c3RpZnktYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6a2V5PVwibW9tZW50LmlkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIDpsYWJlbD1cIm1vbWVudC5uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiaGlnaGxpZ2h0TW9tZW50KG1vbWVudC5pZClcIlxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vbWVudC5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgY3VycmVudE1vbWVudHMubGVuZ3RoIH19PC9xLWJ0bj4gL1xuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJtb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWxlZnQgbm8td3JhcFwiXG4gICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJuYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJbIG5hbWUsIGNvdW50IF0gaW4gYnlJbnRlcnZpZXcobW9tZW50cylcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuIGNsYXNzPVwiZnVsbC13aWR0aCBqdXN0aWZ5LWNvbnRlbnQtYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwibmFtZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWNvbW1lbnQtdGV4dC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInN3aXRjaFRhYihuYW1lKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzcz1cImludGVydmlldy1tb21lbnQtY291bnRcIj57eyBjb3VudCB9fTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgbW9tZW50cy5sZW5ndGggfX08L3EtYnRuPlxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0XG4gICAgICAgICAgICAgICAgcmVmPVwicG9wdXBFZGl0XCJcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZ2VuZXJpY2NhdGVnb3J5TmFtZVwiXG4gICAgICAgICAgICAgICAgYXV0by1zYXZlXG4gICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiIC8+XG4gICAgICAgICAgICA8Q29sb3JpemVJY29uXG4gICAgICAgICAgICAgIGNsYXNzPVwib24tbmFtZS1ob3ZlclwiXG4gICAgICAgICAgICAgIHYtbW9kZWw9XCJjYXRlZ29yeUNvbG9yXCIgLz5cbiAgICAgICAgICA8L0RyYWdFbGVtZW50PlxuICAgICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlblwiPlxuICAgICAgICA8R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgdi1mb3I9XCJjYXQgaW4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImNhdC5pZFwiXG4gICAgICAgICAgOmNhdGVnb3J5SWQ9XCJjYXQuaWRcIlxuICAgICAgICAgIDpjdXJyZW50SW50ZXJ2aWV3SWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWRcIlxuICAgICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICA8L2N1c3RvbS1leHBhbnNpb24taXRlbT5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5cbiAgaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnLi9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbiAgaW1wb3J0IENvbG9yaXplSWNvbiBmcm9tICcuL0NvbG9yaXplSWNvbi52dWUnXG4gIGltcG9ydCBEcmFnRWxlbWVudCBmcm9tICcuL0RyYWdFbGVtZW50LnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRWxlbWVudE1lbnUgZnJvbSAnLi9FbGVtZW50TWVudS52dWUnXG5cbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgZnJvbSAnc3RvcmVzL21vZGVscy9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5J1xuXG4gIGltcG9ydCBNb21lbnQgZnJvbSAnc3RvcmVzL21vZGVscy9tb21lbnQnXG4gIGltcG9ydCBJbnRlcnZpZXcgZnJvbSAnc3RvcmVzL21vZGVscy9pbnRlcnZpZXcnXG5cbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuICBpbXBvcnQgeyBncm91cEJ5IH0gZnJvbSAnLi91dGlsJ1xuXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgaW50ZXJmYWNlIFByb3BzIHtcbiAgICAgIGNhdGVnb3J5SWQ6IHN0cmluZyxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogc3RyaW5nXG4gIH1cblxuICBjb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczxQcm9wcz4oKSwge1xuICAgICAgY3VycmVudEludGVydmlld0lkOiBcIlwiXG4gIH0pXG5cbiAgY29uc3QgcG9wdXBFZGl0ID0gcmVmKG51bGwpXG5cbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcblxuICBjb25zdCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShwcm9wcy5jYXRlZ29yeUlkKSlcblxuICBmdW5jdGlvbiBkZWJ1ZyAoKSB7XG4gICAgICAod2luZG93IGFzIGFueSkuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSA9IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWVcbiAgICAgIGNvbnNvbGUubG9nKFwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiLCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlKVxuICB9XG5cbiAgY29uc3QgbW9tZW50cyA9IGNvbXB1dGVkKCgpOiBNb21lbnRbXSA9PiB7XG4gICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8ubW9tZW50cyA/PyBbXVxuICB9KVxuXG4gIGNvbnN0IGN1cnJlbnRNb21lbnRzID0gY29tcHV0ZWQoKCkgPT4gbW9tZW50cy52YWx1ZT8uZmlsdGVyKChtOiBNb21lbnQpID0+IG0uaW50ZXJ2aWV3SWQgPT09IHByb3BzLmN1cnJlbnRJbnRlcnZpZXdJZCkgfHwgW10pXG5cbiAgY29uc3QgZ2VuZXJpY2NhdGVnb3J5TmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUgPyBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlLm5hbWUgOiBcIlwiXG4gICAgICB9LFxuICAgICAgc2V0ICh2YWx1ZTogc3RyaW5nKSB7XG4gICAgICAgICAgc3RvcmUudXBkYXRlRWxlbWVudChnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlIGFzIEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnksIHsgbmFtZTogdmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeUNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8uY29sb3IgPz8gXCJcIlxuICAgICAgfSxcbiAgICAgIHNldCAoY29sb3I6IHN0cmluZykge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQoZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSBhcyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5LCB7IGNvbG9yOiBjb2xvcn0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgY3VycmVudEludGVydmlld01vbWVudHNMYWJlbCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNvdW50ID0gY3VycmVudE1vbWVudHMudmFsdWUubGVuZ3RoXG4gICAgICBpZiAoY291bnQpIHtcbiAgICAgICAgICByZXR1cm4gYFByZXNlbnQgaW4gJHtjb3VudH0gbW9tZW50cyBpbiB0aGUgY3VycmVudCBpbnRlcnZpZXdgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBcIk5vdCBwcmVzZW50IGluIHRoZSBjdXJyZW50IGludGVydmlld1wiXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgbW9tZW50c0xhYmVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgbGV0IG91dHB1dCA9IFwiXCJcbiAgICAgIGNvbnN0IGNvdW50ID0gbW9tZW50cy52YWx1ZS5sZW5ndGhcbiAgICAgIGlmIChjb3VudCkge1xuICAgICAgICAgIG91dHB1dCA9IGBQcmVzZW50IGluICR7Y291bnR9IG1vbWVudHNgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIG91dHB1dCA9IFwiTm90IHByZXNlbnQgaW4gYW55IGludGVydmlld1wiXG4gICAgICB9XG4gICAgICByZXR1cm4gb3V0cHV0XG4gIH0pXG5cbiAgZnVuY3Rpb24gaGlnaGxpZ2h0TW9tZW50IChtb21lbnRJZDogc3RyaW5nKSB7XG4gICAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZChtb21lbnRJZClcbiAgfVxuXG4gIGZ1bmN0aW9uIGJ5SW50ZXJ2aWV3IChtb21lbnRzOiBBcnJheTxNb21lbnQ+KSB7XG4gICAgICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gICAgICBjb25zdCBuYW1lcyA9IE9iamVjdC5mcm9tRW50cmllcyhyZXBvLkludGVydmlldy5nZXQoKS5tYXAoKGk6IEludGVydmlldykgPT4gWyBpLmlkLCBpLmxhYmVsIF0pKVxuXG4gICAgICByZXR1cm4gT2JqZWN0LmVudHJpZXMoZ3JvdXBCeShtb21lbnRzLCAnaW50ZXJ2aWV3SWQnKSlcbiAgICAgICAgICAubWFwKChbaWQsIGFycl0pID0+IFsgbmFtZXNbaWRdLCAoYXJyIGFzIEFycmF5PGFueT4pLmxlbmd0aCBdKVxuICB9XG5cbiAgZnVuY3Rpb24gc3dpdGNoVGFiIChpbnRlcnZpZXdOYW1lOiBzdHJpbmcpIHtcbiAgICAgIHJvdXRlci5wdXNoKHtcbiAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICB0YWI6IGludGVydmlld05hbWVcbiAgICAgICAgICB9XG4gICAgICB9KS5jYXRjaChlID0+IHtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3Igd2hlbiBzd2l0Y2hpbmcgdmlldzogJHtlfWApXG4gICAgICB9KVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgKGNhdGVnb3J5SWQ6IHN0cmluZykge1xuICAgICAgaWYgKGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHtcbiAgICAgICAgICAgICAgcGFyZW50SWQ6IHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgIGZvbGRlcjogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZS5mb2xkZXJcbiAgICAgICAgICB9KVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vbWVudCAobW9tZW50SWQ6IHN0cmluZykge1xuICAgICAgc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVRvTW9tZW50KHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9tZW50SWQpXG4gIH1cblxuICBpbXBvcnQgdHlwZSB7IE5hbWVkQWN0aW9uIH0gZnJvbSAnY29tcG9uZW50cy91dGlsLnRzJ1xuICBjb25zdCBtZW51QWN0aW9uczogTmFtZWRBY3Rpb25bXSA9IFtcbiAgICAgIFsgXCJBZGQgc3ViY2F0ZWdvcnlcIiwgKCkgPT4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY1N1YmNhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIF0sXG4gICAgICBbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZUdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCkgXSxcbiAgICAgIFsgXCJEZWJ1Z1wiLCAoKSA9PiBkZWJ1ZygpIF1cbiAgXVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gIC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWhhbmRsZSB7XG4gICAgICBvcGFjaXR5OiAuNTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1oYW5kbGU6aG92ZXIge1xuICAgICAgb3BhY2l0eTogLjc7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbmFtZSB7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDA7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk6aG92ZXIgLm9uLW5hbWUtaG92ZXIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1jaGlsZHJlbiB7XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAucS1saXN0LS1kZW5zZSA+IC5xLWl0ZW0sIC5xLWl0ZW0tLWRlbnNlIHtcbiAgICBtaW4taGVpZ2h0OiAxOHB4O1xuICAgIHBhZGRpbmc6IDAgMnB4ICFpbXBvcnRhbnQ7XG4gICAgbGluZS1oZWlnaHQ6IDE7XG4gIH1cbiAgLmludGVydmlldy1uYW1lIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiAyMDA7XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJtb2RlbGZvbGRlci1jb250YWluZXJcIlxuICAgICAgIHYtaWY9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vZGVsZm9sZGVyLmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiXG4gICAgICAgOmRhdGEtbW9kZWxmb2xkZXI9XCJtb2RlbGZvbGRlcklkXCI+XG5cbiAgICA8Y3VzdG9tLWV4cGFuc2lvbi1pdGVtXG4gICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktYm9keVwiXG4gICAgICB2LW1vZGVsPVwiZXhwYW5kXCJcbiAgICAgID5cblxuICAgICAgPHRlbXBsYXRlIHYtc2xvdDpoZWFkZXI+XG4gICAgICAgIDxEcm9wWm9uZSBkYXRhPVwiaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9kZWxmb2xkZXItaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9tb2RlbGZvbGRlclwiXG4gICAgICAgICAgICAgICAgICBAbW9kZWxmb2xkZXI9XCJkcm9wcGVkTW9kZWxGb2xkZXJcIj5cbiAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgIHR5cGU9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgICAgICA6ZGF0YT1cIm1vZGVsZm9sZGVySWRcIlxuICAgICAgICAgICAgQGNsaWNrLm1ldGE9XCJkZWJ1Z1wiPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICBuYW1lPVwibWRpLWZvbGRlci1vdXRsaW5lXCI+XG4gICAgICAgICAgICA8L3EtaWNvbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kZWxmb2xkZXItbmFtZVwiPnt7IG1vZGVsZm9sZGVyTmFtZSB9fVxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0IHYtbW9kZWw9XCJtb2RlbGZvbGRlck5hbWVcIiBhdXRvLXNhdmUgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgICAgPENvbG9yaXplSWNvblxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJtb2RlbGZvbGRlckNvbG9yXCJcbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgIDphY3Rpb25zPVwibWVudUFjdGlvbnNcIiAvPlxuICAgICAgICA8L0Ryb3Bab25lPlxuICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGVsZm9sZGVyLWNoaWxkcmVuXCI+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJmIGluIG1vZGVsZm9sZGVyLmZvbGRlcnNcIiA6a2V5PVwiZi5pZFwiPlxuICAgICAgICAgIDxNb2RlbEZvbGRlclJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDptb2RlbGZvbGRlcklkPVwiZi5pZFwiPlxuICAgICAgICAgIDwvTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJjIGluIG1vZGVsZm9sZGVyLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllc1wiIDprZXk9XCJjLmlkXCI+XG4gICAgICAgICAgPEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgdi1pZj1cIiEgYy5wYXJlbnRJZFwiXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDpjYXRlZ29yeUlkPVwiYy5pZFwiPlxuICAgICAgICAgIDwvR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgQ3VzdG9tRXhwYW5zaW9uSXRlbSBmcm9tICcuL0N1c3RvbUV4cGFuc2lvbkl0ZW0udnVlJ1xuICBpbXBvcnQgQ29sb3JpemVJY29uIGZyb20gJy4vQ29sb3JpemVJY29uLnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRHJhZ0VsZW1lbnQgZnJvbSAnLi9EcmFnRWxlbWVudC52dWUnXG4gIGltcG9ydCBFbGVtZW50TWVudSBmcm9tICcuL0VsZW1lbnRNZW51LnZ1ZSdcbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbiBmcm9tICcuL0dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgbW9kZWxmb2xkZXJJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfSxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0Rm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpKVxuXG4gIGZ1bmN0aW9uIGRlYnVnICgpIHtcbiAgICAgICh3aW5kb3cgYXMgYW55KS5tb2RlbGZvbGRlciA9IG1vZGVsZm9sZGVyLnZhbHVlXG4gICAgICBjb25zb2xlLmxvZyhcIk1vZGVsZm9sZGVyXCIsIG1vZGVsZm9sZGVyLnZhbHVlKVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vZGVsRm9sZGVyIChtb2RlbGZvbGRlcklkOiBzdHJpbmcpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKG1vZGVsZm9sZGVySWQsIHsgcGFyZW50SWQ6IHByb3BzLm1vZGVsZm9sZGVySWQgfSlcbiAgfVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyTmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIG1vZGVsZm9sZGVyLnZhbHVlID8gbW9kZWxmb2xkZXIudmFsdWUubmFtZSA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IG5hbWU6dmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBtb2RlbGZvbGRlckNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5jb2xvciA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IGNvbG9yIH0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgZXhwYW5kID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5pc0V4cGFuZGVkIDogdHJ1ZVxuICAgICAgfSxcbiAgICAgIHNldCAoaXNFeHBhbmRlZDogYm9vbGVhbikge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIHsgaXNFeHBhbmRlZCB9KVxuICAgICAgfVxuICB9KVxuXG4gIGltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwudHMnXG5cbiAgY29uc3QgbWVudUFjdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY3Rpb25zOiBOYW1lZEFjdGlvbltdID0gW1xuICAgICAgICAgIFsgYEFkZCBhIGZvbGRlcmAsICgpID0+IHN0b3JlLmFkZE1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIFwibmV3Zm9sZGVyXCIpIF0sXG4gICAgICAgICAgWyBgQWRkIGEgY2F0ZWdvcnlgLCAoKSA9PiBtb2RlbGZvbGRlci52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIG1vZGVsZm9sZGVyLnZhbHVlKSBdXG4gICAgICBdXG5cbiAgICAgIGlmIChtb2RlbGZvbGRlci52YWx1ZSAmJiBtb2RlbGZvbGRlci52YWx1ZS5wYXJlbnRJZCkge1xuICAgICAgICAgIGFjdGlvbnMucHVzaChbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpIF0pXG4gICAgICB9XG4gICAgICByZXR1cm4gYWN0aW9uc1xuICB9KVxuXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLmhlYWRlci1jbGFzcyB7XG4gICAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuICAubW9kZWxmb2xkZXItY29udGFpbmVyIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB9XG4gIC5tb2RlbGZvbGRlci1ib2R5IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWdyb3c6IDE7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWNoaWxkcmVuIHtcbiAgICAgIGxpc3Qtc3R5bGU6IG5vbmU7XG4gICAgICBtaW4td2lkdGg6IDIwMHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAudHJhbnNpdGlvbmFsIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRyYW5zaXRpb25hbC1jb2xvcik7XG4gIH1cbiAgLnRyYW5zaXRpb25hbDo6YWZ0ZXIge1xuICAgICAgY29udGVudDogJyAnO1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgbGVmdDogY2FsYyggNTAlIC0gdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCkgLyAyICk7XG4gICAgICB0b3A6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDgwdmg7XG4gICAgICB3aWR0aDogdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCk7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS10cmFuc2l0aW9uYWwtY29sb3IpO1xuICB9XG4gIC5tb2RlbGZvbGRlci1oYW5kbGUge1xuICAgICAgb3BhY2l0eTogLjU7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWhhbmRsZTpob3ZlciB7XG4gICAgICBvcGFjaXR5OiAuODtcbiAgfVxuICAub24tbmFtZS1ob3ZlciB7XG4gICAgICBvcGFjaXR5OiAwO1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lOmhvdmVyIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gIH1cbiAgLnEtbGlzdC0tZGVuc2UgPiAucS1pdGVtLCAucS1pdGVtLS1kZW5zZSB7XG4gICAgbWluLWhlaWdodDogMThweDtcbiAgICBwYWRkaW5nOiAwIDJweDtcbiAgfVxuICAucS1pdGVtX19zZWN0aW9uLS1hdmF0YXIge1xuICAgICAgbWluLXdpZHRoOiAycHg7XG4gIH1cbiAgLnEtaXRlbV9fc2VjdGlvbi0tc2lkZSB7XG4gICAgICBwYWRkaW5nOiAwO1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWNvbnRhaW5lclwiXG4gICAgICAgdi1pZj1cInByb2plY3RcIlxuICAgICAgIDprZXk9XCJwcm9qZWN0SWRcIlxuICAgICAgIDpkYXRhLXByb2plY3Q9XCJwcm9qZWN0SWRcIj5cblxuICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWJvbGRcIj57eyB0aXRsZSB9fTwvZGl2PlxuXG4gICAgPE1vZGVsRm9sZGVyUmVwcmVzZW50YXRpb25cbiAgICAgIDptb2RlbGZvbGRlcklkPVwicHJvamVjdC5tb2RlbGZvbGRlci5pZFwiXG4gICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCIgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZmxhdFxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtYWRkXCJcbiAgICAgIGRlbnNlXG4gICAgICBzaXplPVwieHNcIlxuICAgICAgdGl0bGU9XCJBZGQgZ2VuZXJpYyBkaWFjaHJvbmljIGNhdGVnb3J5XCJcbiAgICAgIEBjbGljaz1cImFkZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkoKVwiXG4gICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgbm8tY2Fwcz5cbiAgICA8L3EtYnRuPlxuXG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcblxuICBpbXBvcnQgTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbiBmcm9tICcuL01vZGVsRm9sZGVyUmVwcmVzZW50YXRpb24udnVlJ1xuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBjdXJyZW50SW50ZXJ2aWV3SWQ6IHN0cmluZyxcbiAgICAgIHRpdGxlPzogc3RyaW5nXG4gIH0+KClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBwcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuYWN0aXZhdGVQcm9qZWN0KHByb3BzLnByb2plY3RJZCkpXG5cbiAgZnVuY3Rpb24gYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeSAoKSB7XG4gICAgICBpZiAocHJvamVjdC52YWx1ZSkge1xuICAgICAgICAgIGNvbnN0IGNhdGVnb3J5ID0gc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShpc3RvcmUubmV3R0RDSWQoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvamVjdC52YWx1ZS5tb2RlbGZvbGRlcilcbiAgICAgICAgICBjb25zb2xlLmxvZyhcIk5ldyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5XCIsIGNhdGVnb3J5KVxuICAgICAgfVxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgd2lkdGg6IDEwMCU7XG59XG4uZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWFkZCB7XG4gICAgYWxpZ24taXRlbXM6IGVuZDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfdXNlTW9kZWwiLCJfaG9pc3RlZF8xIiwiX2hvaXN0ZWRfMiIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfbm9ybWFsaXplQ2xhc3MiLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX2NyZWF0ZVZOb2RlIiwiX3dpdGhNb2RpZmllcnMiLCJfcmVuZGVyU2xvdCIsIm1vbWVudHMiLCJfaG9pc3RlZF8zIiwiX29wZW5CbG9jayIsIl93aXRoQ3R4IiwiX25vcm1hbGl6ZVN0eWxlIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl93aXRoS2V5cyIsIl9jcmVhdGVCbG9jayIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFTQSxNQUFBLFlBQWUsZ0JBQWdCO0FBQUEsRUFDN0IsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBRUgsWUFBWTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLElBQ2hCO0FBQUEsSUFDSSxTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxXQUFXLE9BQUssQ0FBRSxLQUFLLElBQUksRUFBRyxTQUFTLENBQUM7QUFBQSxJQUM5QztBQUFBLElBRUksUUFBUTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sV0FBVyxPQUFLO0FBQ2QsWUFBSSxFQUFFLFdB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V0FOVyxPQUFBLFlBQVksNkJBQTJCLENBQTVDLE1BQUM7Z0NBQWJkLG1CQU1NLE9BQUE7QUFBQSxjQU5xRCxLQUFLLEVBQUU7QUFBQSxZQUFBLEdBQUE7QUFBQSxjQUV0RCxDQUFBLEVBQUUseUJBRFpnQixZQUkwQyxPQUFBLHlDQUFBLEdBQUE7QUFBQSxnQkFBQSxLQUFBO0FBQUEsZ0JBRnZDLG9CQUFvQixPQUFBO0FBQUEsZ0JBQ3BCLFlBQVksRUFBRTtBQUFBLGNBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxzQkFBQSxZQUFBLENBQUEsS0FBQUMsbUJBQUEsSUFBQSxJQUFBO0FBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ25CekIsVUFBTSxRQUFRO0FBTWQsVUFBTSxRQUFRLGdCQUFBO0FBQ2QsVUFBTSxTQUFTLGtCQUFBO0FBRWYsVUFBTSxVQUFVLFNBQVMsTUFBTSxNQUFNLGdCQUFnQixNQUFNLFNBQVMsQ0FBQztBQUVyRSxhQUFTLCtCQUFnQztBQUNyQyxVQUFJLFFBQVEsT0FBTztBQUNmLGNBQU0sV0FBVyxNQUFNO0FBQUEsVUFBNkIsT0FBTyxTQUFBO0FBQUEsVUFDUCxRQUFRLE1BQU07QUFBQSxRQUFBO0FBQ2xFLGdCQUFRLElBQUksaUNBQWlDLFFBQVE7QUFBQSxNQUN6RDtBQUFBLElBQ0o7Ozs7Ozs7QUE1Q08sTUFBQSxhQUFBLEVBQUEsT0FBTSxZQUFBOztBQUpGLFNBQUEsT0FBQSxXQUFBVCxVQUFBLEdBRFhSLG1CQXNCTSxPQUFBO0FBQUEsSUF0QkQsT0FBTTtBQUFBLElBRUwsS0FBSyxPQUFBO0FBQUEsSUFDTCxnQkFBYyxPQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEsSUFFbEJFLGdCQUF3QyxPQUF4QyxZQUF3Q1UsZ0JBQWQsT0FBQSxLQUFLLEdBQUEsQ0FBQTtBQUFBLElBRS9CVCxZQUU2QyxPQUFBLDJCQUFBLEdBQUE7QUFBQSxNQUQxQyxlQUFlLGVBQVEsWUFBWTtBQUFBLE1BQ25DLG9CQUFvQixPQUFBO0FBQUEsSUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLGlCQUFBLG9CQUFBLENBQUE7QUFBQSxJQUV2QkEsWUFTUSxNQUFBO0FBQUEsTUFSTixNQUFBO0FBQUEsTUFDQSxPQUFNO0FBQUEsTUFDTixPQUFBO0FBQUEsTUFDQSxNQUFLO0FBQUEsTUFDTCxPQUFNO0FBQUEsTUFDTCxTQUFLLHNDQUFFLE9BQUE7TUFDUixNQUFLO0FBQUEsTUFDTCxXQUFBO0FBQUEsSUFBQSxDQUFBO0FBQUE7OzsiLCJ4X2dvb2dsZV9pZ25vcmVMaXN0IjpbMF19
