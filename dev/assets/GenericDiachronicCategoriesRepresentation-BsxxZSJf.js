import { T as TouchPan, Q as QPopupEdit } from "./QSlider-D4_zxOga.js";
import { c as createComponent, H as useDarkProps, s as shallowRef, m as useId, b as computed, K as useDark, n as useQuasar, w as watch, h, F as hSlot, a8 as withDirectives, e as hMergeSlot, ae as stopAndPrevent, ap as nextTick, W as defineComponent, bC as mergeModels, bD as useModel, _ as _export_sfc, a3 as createElementBlock, $ as openBlock, ah as createBaseVNode, a5 as createVNode, aT as renderSlot, al as normalizeClass, a4 as withModifiers, af as QIcon, Y as useInterfaceStore, X as useProjectStore, r as ref, bE as useRouter, a1 as createCommentVNode, a0 as withCtx, am as resolveComponent, a6 as Fragment, a7 as renderList, Z as createBlock, an as normalizeStyle, a9 as createTextVNode, aa as toDisplayString, Q as QBtn, bb as QInput, ax as withKeys } from "./index-CJavRn58.js";
import { Q as QSpace } from "./QSpace-DTf9VNg1.js";
import { D as DropZone, a as DragElement, C as ColorizeIcon } from "./DropZone-C1WgZp5d.js";
import { E as ElementMenu } from "./ElementMenu-CyRdg-eu.js";
import { Q as QMenu } from "./format-BICxIg1m.js";
import { g as groupBy } from "./util-rvmh5LX8.js";
const QSplitter = /* @__PURE__ */ createComponent({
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
    separatorStyle: [Array, String, Object],
    separatorAriaLabel: String
  },
  emits: ["update:modelValue"],
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const rootRef = shallowRef(null);
    const sideRefs = {
      before: shallowRef(null),
      after: shallowRef(null)
    };
    const panelId = useId();
    const classes = computed(
      () => `q-splitter no-wrap ${props.horizontal ? "q-splitter--horizontal column" : "q-splitter--vertical row"} q-splitter--${props.disable ? "disabled" : "workable"}` + (isDark() ? " q-splitter--dark" : "")
    );
    const propName = computed(() => props.horizontal ? "height" : "width");
    const side = computed(() => props.reverse ? "after" : "before");
    const computedLimits = computed(
      () => props.limits !== void 0 ? props.limits : props.unit === "%" ? [10, 90] : [50, Infinity]
    );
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
      if (evt.isFirst) {
        const size = rootRef.value.getBoundingClientRect()[propName.value];
        __dir = props.horizontal ? "up" : "left";
        __maxValue = props.unit === "%" ? 100 : size;
        __value = Math.min(
          __maxValue,
          computedLimits.value[1],
          Math.max(computedLimits.value[0], props.modelValue)
        );
        __multiplier = (props.reverse ? -1 : 1) * (props.horizontal ? 1 : $q.lang.rtl ? -1 : 1) * (props.unit === "%" ? size === 0 ? 0 : 100 / size : 1);
        rootRef.value.classList.add("q-splitter--active");
        return;
      }
      if (evt.isFinal) {
        if (__normalized !== props.modelValue) {
          emit("update:modelValue", __normalized);
        }
        rootRef.value.classList.remove("q-splitter--active");
        return;
      }
      const val = __value + __multiplier * (evt.direction === __dir ? -1 : 1) * evt.distance[props.horizontal ? "y" : "x"];
      __normalized = Math.min(
        __maxValue,
        computedLimits.value[1],
        Math.max(computedLimits.value[0], val)
      );
      sideRefs[side.value].value.style[propName.value] = getCSSValue(__normalized);
      if (props.emitImmediately && props.modelValue !== __normalized) {
        emit("update:modelValue", __normalized);
      }
    }
    const sepDirective = computed(() => [
      [
        TouchPan,
        // TouchPan only acquires while its value is a function; detaching the
        // directive instead would re-create the separator content (#12668)
        props.disable ? void 0 : pan,
        void 0,
        {
          [props.horizontal ? "vertical" : "horizontal"]: true,
          prevent: true,
          stop: true,
          mouse: true,
          mouseAllDir: true
        }
      ]
    ]);
    const separatorAttrs = computed(() => {
      const acc = {
        role: "separator",
        "aria-orientation": props.horizontal ? "horizontal" : "vertical",
        // a separator has presentational children, so it can only be
        // named through this attribute
        "aria-label": props.separatorAriaLabel || $q.lang.label.resize
      };
      if (props.disable) {
        acc["aria-disabled"] = "true";
      } else {
        const limits = computedLimits.value;
        acc.tabindex = 0;
        acc["aria-controls"] = panelId.value;
        acc["aria-valuemin"] = limits[0];
        if (limits[1] !== Infinity) {
          acc["aria-valuemax"] = limits[1];
        }
        acc["aria-valuenow"] = Math.round(props.modelValue * 100) / 100;
      }
      return acc;
    });
    let __restoreValue = null;
    function onSeparatorKeydown(evt) {
      const { keyCode } = evt;
      const arrowKeys = props.horizontal ? [38, 40] : [37, 39];
      if (keyCode !== 13 && keyCode !== 36 && keyCode !== 35 && !arrowKeys.includes(keyCode)) {
        return;
      }
      stopAndPrevent(evt);
      const limits = computedLimits.value;
      const maxValue = props.unit === "%" ? 100 : rootRef.value.getBoundingClientRect()[propName.value];
      let val;
      if (keyCode === 13) {
        if (props.modelValue !== limits[0]) {
          __restoreValue = props.modelValue;
          val = limits[0];
        } else {
          val = __restoreValue !== null ? __restoreValue : props.modelValue;
        }
      } else if (keyCode === 36) {
        val = limits[0];
      } else if (keyCode === 35) {
        val = limits[1];
      } else {
        const dir = (keyCode === arrowKeys[0] ? -1 : 1) * (props.reverse ? -1 : 1) * (props.horizontal ? 1 : $q.lang.rtl ? -1 : 1);
        val = props.modelValue + dir * (props.unit === "%" ? 1 : 10);
      }
      const normalized = Math.min(maxValue, limits[1], Math.max(limits[0], val));
      if (normalized !== props.modelValue) {
        emit("update:modelValue", normalized);
      }
    }
    function normalize(val, limits) {
      if (val < limits[0]) {
        emit("update:modelValue", limits[0]);
      } else if (val > limits[1]) {
        emit("update:modelValue", limits[1]);
      }
    }
    watch(
      () => props.modelValue,
      (v) => {
        normalize(v, computedLimits.value);
      }
    );
    watch(
      () => props.limits,
      () => {
        nextTick(() => {
          normalize(props.modelValue, computedLimits.value);
        });
      }
    );
    return () => {
      const child = [
        h(
          "div",
          {
            ref: sideRefs.before,
            id: side.value === "before" ? panelId.value : void 0,
            class: [
              "q-splitter__panel q-splitter__before" + (props.reverse ? " col" : ""),
              props.beforeClass
            ],
            style: styles.value.before
          },
          hSlot(slots.before)
        ),
        h(
          "div",
          {
            class: ["q-splitter__separator", props.separatorClass],
            style: props.separatorStyle,
            ...separatorAttrs.value,
            onKeydown: props.disable ? void 0 : onSeparatorKeydown
          },
          [
            withDirectives(
              h(
                "div",
                { class: "q-splitter__separator-area absolute-full" },
                hSlot(slots.separator)
              ),
              sepDirective.value
            )
          ]
        ),
        h(
          "div",
          {
            ref: sideRefs.after,
            id: side.value === "after" ? panelId.value : void 0,
            class: [
              "q-splitter__panel q-splitter__after" + (props.reverse ? "" : " col"),
              props.afterClass
            ],
            style: styles.value.after
          },
          hSlot(slots.after)
        )
      ];
      return h(
        "div",
        {
          class: classes.value,
          ref: rootRef
        },
        hMergeSlot(slots.default, child)
      );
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yaWVzUmVwcmVzZW50YXRpb24tQnN4eFpTSmYuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc3BsaXR0ZXIvUVNwbGl0dGVyLmpzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvQ3VzdG9tRXhwYW5zaW9uSXRlbS52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9HZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5UmVwcmVzZW50YXRpb24udnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbi52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9HZW5lcmljRGlhY2hyb25pY0NhdGVnb3JpZXNSZXByZXNlbnRhdGlvbi52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY29tcHV0ZWQsIGgsIG5leHRUaWNrLCBzaGFsbG93UmVmLCB3YXRjaCwgd2l0aERpcmVjdGl2ZXMgfSBmcm9tICd2dWUnXG5cbmltcG9ydCBUb3VjaFBhbiBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL3RvdWNoLXBhbi9Ub3VjaFBhbi5qcydcblxuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcbmltcG9ydCB1c2VJZCBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtaWQvdXNlLWlkLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoTWVyZ2VTbG90LCBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FTcGxpdHRlcicsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VEYXJrUHJvcHMsXG5cbiAgICBtb2RlbFZhbHVlOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICByZXF1aXJlZDogdHJ1ZVxuICAgIH0sXG4gICAgcmV2ZXJzZTogQm9vbGVhbixcbiAgICB1bml0OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnJScsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gWyclJywgJ3B4J10uaW5jbHVkZXModilcbiAgICB9LFxuXG4gICAgbGltaXRzOiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiB7XG4gICAgICAgIGlmICh2Lmxlbmd0aCAhPT0gMikgcmV0dXJuIGZhbHNlXG4gICAgICAgIGlmICh0eXBlb2YgdlswXSAhPT0gJ251bWJlcicgfHwgdHlwZW9mIHZbMV0gIT09ICdudW1iZXInKSByZXR1cm4gZmFsc2VcbiAgICAgICAgcmV0dXJuIHZbMF0gPj0gMCAmJiB2WzBdIDw9IHZbMV1cbiAgICAgIH1cbiAgICB9LFxuXG4gICAgZW1pdEltbWVkaWF0ZWx5OiBCb29sZWFuLFxuXG4gICAgaG9yaXpvbnRhbDogQm9vbGVhbixcbiAgICBkaXNhYmxlOiBCb29sZWFuLFxuXG4gICAgYmVmb3JlQ2xhc3M6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuICAgIGFmdGVyQ2xhc3M6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuXG4gICAgc2VwYXJhdG9yQ2xhc3M6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuICAgIHNlcGFyYXRvclN0eWxlOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XSxcblxuICAgIHNlcGFyYXRvckFyaWFMYWJlbDogU3RyaW5nXG4gIH0sXG5cbiAgZW1pdHM6IFsndXBkYXRlOm1vZGVsVmFsdWUnXSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuXG4gICAgY29uc3Qgcm9vdFJlZiA9IHNoYWxsb3dSZWYobnVsbClcbiAgICBjb25zdCBzaWRlUmVmcyA9IHtcbiAgICAgIGJlZm9yZTogc2hhbGxvd1JlZihudWxsKSxcbiAgICAgIGFmdGVyOiBzaGFsbG93UmVmKG51bGwpXG4gICAgfVxuXG4gICAgY29uc3QgcGFuZWxJZCA9IHVzZUlkKClcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLXNwbGl0dGVyIG5vLXdyYXAgJyArXG4gICAgICAgIGAke3Byb3BzLmhvcml6b250YWwgPyAncS1zcGxpdHRlci0taG9yaXpvbnRhbCBjb2x1bW4nIDogJ3Etc3BsaXR0ZXItLXZlcnRpY2FsIHJvdyd9YCArXG4gICAgICAgIGAgcS1zcGxpdHRlci0tJHtwcm9wcy5kaXNhYmxlID8gJ2Rpc2FibGVkJyA6ICd3b3JrYWJsZSd9YCArXG4gICAgICAgIChpc0RhcmsoKSA/ICcgcS1zcGxpdHRlci0tZGFyaycgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBwcm9wTmFtZSA9IGNvbXB1dGVkKCgpID0+IChwcm9wcy5ob3Jpem9udGFsID8gJ2hlaWdodCcgOiAnd2lkdGgnKSlcbiAgICBjb25zdCBzaWRlID0gY29tcHV0ZWQoKCkgPT4gKHByb3BzLnJldmVyc2UgPyAnYWZ0ZXInIDogJ2JlZm9yZScpKVxuXG4gICAgY29uc3QgY29tcHV0ZWRMaW1pdHMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMubGltaXRzICE9PSB2b2lkIDBcbiAgICAgICAgPyBwcm9wcy5saW1pdHNcbiAgICAgICAgOiBwcm9wcy51bml0ID09PSAnJSdcbiAgICAgICAgICA/IFsxMCwgOTBdXG4gICAgICAgICAgOiBbNTAsIEluZmluaXR5XVxuICAgIClcblxuICAgIGZ1bmN0aW9uIGdldENTU1ZhbHVlKHZhbHVlKSB7XG4gICAgICByZXR1cm4gKHByb3BzLnVuaXQgPT09ICclJyA/IHZhbHVlIDogTWF0aC5yb3VuZCh2YWx1ZSkpICsgcHJvcHMudW5pdFxuICAgIH1cblxuICAgIGNvbnN0IHN0eWxlcyA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBbc2lkZS52YWx1ZV06IHtcbiAgICAgICAgW3Byb3BOYW1lLnZhbHVlXTogZ2V0Q1NTVmFsdWUocHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgIH1cbiAgICB9KSlcblxuICAgIGxldCBfX2RpciwgX19tYXhWYWx1ZSwgX192YWx1ZSwgX19tdWx0aXBsaWVyLCBfX25vcm1hbGl6ZWRcblxuICAgIGZ1bmN0aW9uIHBhbihldnQpIHtcbiAgICAgIGlmIChldnQuaXNGaXJzdCkge1xuICAgICAgICBjb25zdCBzaXplID0gcm9vdFJlZi52YWx1ZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVtwcm9wTmFtZS52YWx1ZV1cblxuICAgICAgICBfX2RpciA9IHByb3BzLmhvcml6b250YWwgPyAndXAnIDogJ2xlZnQnXG4gICAgICAgIF9fbWF4VmFsdWUgPSBwcm9wcy51bml0ID09PSAnJScgPyAxMDAgOiBzaXplXG4gICAgICAgIF9fdmFsdWUgPSBNYXRoLm1pbihcbiAgICAgICAgICBfX21heFZhbHVlLFxuICAgICAgICAgIGNvbXB1dGVkTGltaXRzLnZhbHVlWzFdLFxuICAgICAgICAgIE1hdGgubWF4KGNvbXB1dGVkTGltaXRzLnZhbHVlWzBdLCBwcm9wcy5tb2RlbFZhbHVlKVxuICAgICAgICApXG4gICAgICAgIF9fbXVsdGlwbGllciA9XG4gICAgICAgICAgKHByb3BzLnJldmVyc2UgPyAtMSA6IDEpICpcbiAgICAgICAgICAocHJvcHMuaG9yaXpvbnRhbCA/IDEgOiAkcS5sYW5nLnJ0bCA/IC0xIDogMSkgKlxuICAgICAgICAgIChwcm9wcy51bml0ID09PSAnJScgPyAoc2l6ZSA9PT0gMCA/IDAgOiAxMDAgLyBzaXplKSA6IDEpXG5cbiAgICAgICAgcm9vdFJlZi52YWx1ZS5jbGFzc0xpc3QuYWRkKCdxLXNwbGl0dGVyLS1hY3RpdmUnKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaWYgKGV2dC5pc0ZpbmFsKSB7XG4gICAgICAgIGlmIChfX25vcm1hbGl6ZWQgIT09IHByb3BzLm1vZGVsVmFsdWUpIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIF9fbm9ybWFsaXplZClcbiAgICAgICAgfVxuXG4gICAgICAgIHJvb3RSZWYudmFsdWUuY2xhc3NMaXN0LnJlbW92ZSgncS1zcGxpdHRlci0tYWN0aXZlJylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHZhbCA9XG4gICAgICAgIF9fdmFsdWUgK1xuICAgICAgICBfX211bHRpcGxpZXIgKlxuICAgICAgICAgIChldnQuZGlyZWN0aW9uID09PSBfX2RpciA/IC0xIDogMSkgKlxuICAgICAgICAgIGV2dC5kaXN0YW5jZVtwcm9wcy5ob3Jpem9udGFsID8gJ3knIDogJ3gnXVxuXG4gICAgICBfX25vcm1hbGl6ZWQgPSBNYXRoLm1pbihcbiAgICAgICAgX19tYXhWYWx1ZSxcbiAgICAgICAgY29tcHV0ZWRMaW1pdHMudmFsdWVbMV0sXG4gICAgICAgIE1hdGgubWF4KGNvbXB1dGVkTGltaXRzLnZhbHVlWzBdLCB2YWwpXG4gICAgICApXG5cbiAgICAgIHNpZGVSZWZzW3NpZGUudmFsdWVdLnZhbHVlLnN0eWxlW3Byb3BOYW1lLnZhbHVlXSA9XG4gICAgICAgIGdldENTU1ZhbHVlKF9fbm9ybWFsaXplZClcblxuICAgICAgaWYgKHByb3BzLmVtaXRJbW1lZGlhdGVseSAmJiBwcm9wcy5tb2RlbFZhbHVlICE9PSBfX25vcm1hbGl6ZWQpIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBfX25vcm1hbGl6ZWQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc2VwRGlyZWN0aXZlID0gY29tcHV0ZWQoKCkgPT4gW1xuICAgICAgW1xuICAgICAgICBUb3VjaFBhbixcbiAgICAgICAgLy8gVG91Y2hQYW4gb25seSBhY3F1aXJlcyB3aGlsZSBpdHMgdmFsdWUgaXMgYSBmdW5jdGlvbjsgZGV0YWNoaW5nIHRoZVxuICAgICAgICAvLyBkaXJlY3RpdmUgaW5zdGVhZCB3b3VsZCByZS1jcmVhdGUgdGhlIHNlcGFyYXRvciBjb250ZW50ICgjMTI2NjgpXG4gICAgICAgIHByb3BzLmRpc2FibGUgPyB2b2lkIDAgOiBwYW4sXG4gICAgICAgIHZvaWQgMCxcbiAgICAgICAge1xuICAgICAgICAgIFtwcm9wcy5ob3Jpem9udGFsID8gJ3ZlcnRpY2FsJyA6ICdob3Jpem9udGFsJ106IHRydWUsXG4gICAgICAgICAgcHJldmVudDogdHJ1ZSxcbiAgICAgICAgICBzdG9wOiB0cnVlLFxuICAgICAgICAgIG1vdXNlOiB0cnVlLFxuICAgICAgICAgIG1vdXNlQWxsRGlyOiB0cnVlXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICBdKVxuXG4gICAgY29uc3Qgc2VwYXJhdG9yQXR0cnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY2MgPSB7XG4gICAgICAgIHJvbGU6ICdzZXBhcmF0b3InLFxuICAgICAgICAnYXJpYS1vcmllbnRhdGlvbic6IHByb3BzLmhvcml6b250YWwgPyAnaG9yaXpvbnRhbCcgOiAndmVydGljYWwnLFxuICAgICAgICAvLyBhIHNlcGFyYXRvciBoYXMgcHJlc2VudGF0aW9uYWwgY2hpbGRyZW4sIHNvIGl0IGNhbiBvbmx5IGJlXG4gICAgICAgIC8vIG5hbWVkIHRocm91Z2ggdGhpcyBhdHRyaWJ1dGVcbiAgICAgICAgJ2FyaWEtbGFiZWwnOiBwcm9wcy5zZXBhcmF0b3JBcmlhTGFiZWwgfHwgJHEubGFuZy5sYWJlbC5yZXNpemVcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLmRpc2FibGUpIHtcbiAgICAgICAgYWNjWydhcmlhLWRpc2FibGVkJ10gPSAndHJ1ZSdcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGxpbWl0cyA9IGNvbXB1dGVkTGltaXRzLnZhbHVlXG5cbiAgICAgICAgYWNjLnRhYmluZGV4ID0gMFxuICAgICAgICBhY2NbJ2FyaWEtY29udHJvbHMnXSA9IHBhbmVsSWQudmFsdWVcbiAgICAgICAgYWNjWydhcmlhLXZhbHVlbWluJ10gPSBsaW1pdHNbMF1cbiAgICAgICAgaWYgKGxpbWl0c1sxXSAhPT0gSW5maW5pdHkpIHtcbiAgICAgICAgICBhY2NbJ2FyaWEtdmFsdWVtYXgnXSA9IGxpbWl0c1sxXVxuICAgICAgICB9XG4gICAgICAgIGFjY1snYXJpYS12YWx1ZW5vdyddID0gTWF0aC5yb3VuZChwcm9wcy5tb2RlbFZhbHVlICogMTAwKSAvIDEwMFxuICAgICAgfVxuXG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGxldCBfX3Jlc3RvcmVWYWx1ZSA9IG51bGxcblxuICAgIGZ1bmN0aW9uIG9uU2VwYXJhdG9yS2V5ZG93bihldnQpIHtcbiAgICAgIGNvbnN0IHsga2V5Q29kZSB9ID0gZXZ0XG4gICAgICAvLyAzNyBBcnJvd0xlZnQsIDM5IEFycm93UmlnaHQgKHZlcnRpY2FsIHNwbGl0dGVyKVxuICAgICAgLy8gMzggQXJyb3dVcCwgNDAgQXJyb3dEb3duIChob3Jpem9udGFsIHNwbGl0dGVyKVxuICAgICAgY29uc3QgYXJyb3dLZXlzID0gcHJvcHMuaG9yaXpvbnRhbCA/IFszOCwgNDBdIDogWzM3LCAzOV1cblxuICAgICAgaWYgKFxuICAgICAgICBrZXlDb2RlICE9PSAxMyAvKiBFbnRlciAqLyAmJlxuICAgICAgICBrZXlDb2RlICE9PSAzNiAvKiBIb21lICovICYmXG4gICAgICAgIGtleUNvZGUgIT09IDM1IC8qIEVuZCAqLyAmJlxuICAgICAgICAhYXJyb3dLZXlzLmluY2x1ZGVzKGtleUNvZGUpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIHN0b3BBbmRQcmV2ZW50KGV2dClcblxuICAgICAgY29uc3QgbGltaXRzID0gY29tcHV0ZWRMaW1pdHMudmFsdWVcbiAgICAgIGNvbnN0IG1heFZhbHVlID1cbiAgICAgICAgcHJvcHMudW5pdCA9PT0gJyUnXG4gICAgICAgICAgPyAxMDBcbiAgICAgICAgICA6IHJvb3RSZWYudmFsdWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClbcHJvcE5hbWUudmFsdWVdXG5cbiAgICAgIGxldCB2YWxcblxuICAgICAgaWYgKGtleUNvZGUgPT09IDEzKSB7XG4gICAgICAgIC8vIGNvbGxhcHNlIHRoZSBtb2RlbC1jb250cm9sbGVkIHBhbmVsIHRvIGl0cyBtaW5pbXVtIGxpbWl0LFxuICAgICAgICAvLyBvciByZXN0b3JlIGl0cyBwcmUtY29sbGFwc2UgcG9zaXRpb25cbiAgICAgICAgaWYgKHByb3BzLm1vZGVsVmFsdWUgIT09IGxpbWl0c1swXSkge1xuICAgICAgICAgIF9fcmVzdG9yZVZhbHVlID0gcHJvcHMubW9kZWxWYWx1ZVxuICAgICAgICAgIHZhbCA9IGxpbWl0c1swXVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZhbCA9IF9fcmVzdG9yZVZhbHVlICE9PSBudWxsID8gX19yZXN0b3JlVmFsdWUgOiBwcm9wcy5tb2RlbFZhbHVlXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoa2V5Q29kZSA9PT0gMzYpIHtcbiAgICAgICAgdmFsID0gbGltaXRzWzBdXG4gICAgICB9IGVsc2UgaWYgKGtleUNvZGUgPT09IDM1KSB7XG4gICAgICAgIHZhbCA9IGxpbWl0c1sxXVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZGlyID1cbiAgICAgICAgICAoa2V5Q29kZSA9PT0gYXJyb3dLZXlzWzBdID8gLTEgOiAxKSAqXG4gICAgICAgICAgKHByb3BzLnJldmVyc2UgPyAtMSA6IDEpICpcbiAgICAgICAgICAocHJvcHMuaG9yaXpvbnRhbCA/IDEgOiAkcS5sYW5nLnJ0bCA/IC0xIDogMSlcblxuICAgICAgICB2YWwgPSBwcm9wcy5tb2RlbFZhbHVlICsgZGlyICogKHByb3BzLnVuaXQgPT09ICclJyA/IDEgOiAxMClcbiAgICAgIH1cblxuICAgICAgY29uc3Qgbm9ybWFsaXplZCA9IE1hdGgubWluKG1heFZhbHVlLCBsaW1pdHNbMV0sIE1hdGgubWF4KGxpbWl0c1swXSwgdmFsKSlcblxuICAgICAgaWYgKG5vcm1hbGl6ZWQgIT09IHByb3BzLm1vZGVsVmFsdWUpIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBub3JtYWxpemVkKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG5vcm1hbGl6ZSh2YWwsIGxpbWl0cykge1xuICAgICAgaWYgKHZhbCA8IGxpbWl0c1swXSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGxpbWl0c1swXSlcbiAgICAgIH0gZWxzZSBpZiAodmFsID4gbGltaXRzWzFdKSB7XG4gICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbGltaXRzWzFdKVxuICAgICAgfVxuICAgIH1cblxuICAgIHdhdGNoKFxuICAgICAgKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSxcbiAgICAgIHYgPT4ge1xuICAgICAgICBub3JtYWxpemUodiwgY29tcHV0ZWRMaW1pdHMudmFsdWUpXG4gICAgICB9XG4gICAgKVxuXG4gICAgd2F0Y2goXG4gICAgICAoKSA9PiBwcm9wcy5saW1pdHMsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgICBub3JtYWxpemUocHJvcHMubW9kZWxWYWx1ZSwgY29tcHV0ZWRMaW1pdHMudmFsdWUpXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gW1xuICAgICAgICBoKFxuICAgICAgICAgICdkaXYnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIHJlZjogc2lkZVJlZnMuYmVmb3JlLFxuICAgICAgICAgICAgaWQ6IHNpZGUudmFsdWUgPT09ICdiZWZvcmUnID8gcGFuZWxJZC52YWx1ZSA6IHZvaWQgMCxcbiAgICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAgICdxLXNwbGl0dGVyX19wYW5lbCBxLXNwbGl0dGVyX19iZWZvcmUnICtcbiAgICAgICAgICAgICAgICAocHJvcHMucmV2ZXJzZSA/ICcgY29sJyA6ICcnKSxcbiAgICAgICAgICAgICAgcHJvcHMuYmVmb3JlQ2xhc3NcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICBzdHlsZTogc3R5bGVzLnZhbHVlLmJlZm9yZVxuICAgICAgICAgIH0sXG4gICAgICAgICAgaFNsb3Qoc2xvdHMuYmVmb3JlKVxuICAgICAgICApLFxuXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6IFsncS1zcGxpdHRlcl9fc2VwYXJhdG9yJywgcHJvcHMuc2VwYXJhdG9yQ2xhc3NdLFxuICAgICAgICAgICAgc3R5bGU6IHByb3BzLnNlcGFyYXRvclN0eWxlLFxuICAgICAgICAgICAgLi4uc2VwYXJhdG9yQXR0cnMudmFsdWUsXG4gICAgICAgICAgICBvbktleWRvd246IHByb3BzLmRpc2FibGUgPyB2b2lkIDAgOiBvblNlcGFyYXRvcktleWRvd25cbiAgICAgICAgICB9LFxuICAgICAgICAgIFtcbiAgICAgICAgICAgIHdpdGhEaXJlY3RpdmVzKFxuICAgICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgICAgIHsgY2xhc3M6ICdxLXNwbGl0dGVyX19zZXBhcmF0b3ItYXJlYSBhYnNvbHV0ZS1mdWxsJyB9LFxuICAgICAgICAgICAgICAgIGhTbG90KHNsb3RzLnNlcGFyYXRvcilcbiAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICAgc2VwRGlyZWN0aXZlLnZhbHVlXG4gICAgICAgICAgICApXG4gICAgICAgICAgXVxuICAgICAgICApLFxuXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgcmVmOiBzaWRlUmVmcy5hZnRlcixcbiAgICAgICAgICAgIGlkOiBzaWRlLnZhbHVlID09PSAnYWZ0ZXInID8gcGFuZWxJZC52YWx1ZSA6IHZvaWQgMCxcbiAgICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAgICdxLXNwbGl0dGVyX19wYW5lbCBxLXNwbGl0dGVyX19hZnRlcicgK1xuICAgICAgICAgICAgICAgIChwcm9wcy5yZXZlcnNlID8gJycgOiAnIGNvbCcpLFxuICAgICAgICAgICAgICBwcm9wcy5hZnRlckNsYXNzXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgc3R5bGU6IHN0eWxlcy52YWx1ZS5hZnRlclxuICAgICAgICAgIH0sXG4gICAgICAgICAgaFNsb3Qoc2xvdHMuYWZ0ZXIpXG4gICAgICAgIClcbiAgICAgIF1cblxuICAgICAgcmV0dXJuIGgoXG4gICAgICAgICdkaXYnLFxuICAgICAgICB7XG4gICAgICAgICAgY2xhc3M6IGNsYXNzZXMudmFsdWUsXG4gICAgICAgICAgcmVmOiByb290UmVmXG4gICAgICAgIH0sXG4gICAgICAgIGhNZXJnZVNsb3Qoc2xvdHMuZGVmYXVsdCwgY2hpbGQpXG4gICAgICApXG4gICAgfVxuICB9XG59KVxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IDpjbGFzcz1cIml0ZW1DbGFzc1wiPlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24taGVhZGVyIHJvdyBpdGVtcy1jZW50ZXJcIj5cbiAgICAgIDxxLWljb25cbiAgICAgICAgY2xhc3M9XCJleHBhbnNpb24taWNvblwiXG4gICAgICAgIDpjbGFzcz1cImV4cGFuZEljb25DbGFzc1wiXG4gICAgICAgIEBjbGljay5zdG9wPVwiaXNFeHBhbmRlZCA9ICFpc0V4cGFuZGVkXCJcbiAgICAgICAgOm5hbWU9XCJpc0V4cGFuZGVkID8gZXhwYW5kZWRJY29uIDogZXhwYW5kSWNvblwiIC8+XG4gICAgICA8c2xvdCBuYW1lPVwiaGVhZGVyXCI+PC9zbG90PlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24tYm9keVwiPlxuICAgICAgPHNsb3Q+PC9zbG90PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGludGVyZmFjZSBQcm9wcyB7XG4gICAgICBleHBhbmRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kZWRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kSWNvbkNsYXNzPzogb2JqZWN0IHwgc3RyaW5nXG4gIH1cbiAgd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPFByb3BzPigpLCB7XG4gICAgICBleHBhbmRJY29uOiBcIm1kaS1wbHVzXCIsXG4gICAgICBleHBhbmRlZEljb246IFwibWRpLW1pbnVzXCIsXG4gICAgICBleHBhbmRJY29uQ2xhc3M6IFwiXCJcbiAgfSlcblxuICBjb25zdCBpc0V4cGFuZGVkID0gZGVmaW5lTW9kZWwoeyBkZWZhdWx0OiB0cnVlIH0pXG5cbiAgY29uc3QgaXRlbUNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIGlzRXhwYW5kZWQudmFsdWUgPyBcImV4cGFuc2lvbi1pdGVtIGNvbHVtbiBleHBhbmRlZFwiIDogXCJleHBhbnNpb24taXRlbSBjb2x1bW4gY29sbGFwc2VkXCJcbiAgfSlcbjwvc2NyaXB0PlxuPHN0eWxlIHNjb3BlZD5cbi5jb2xsYXBzZWQgLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBkaXNwbGF5OiBub25lO1xufVxuLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBtYXJnaW4tbGVmdDogMTZweDtcbn1cbi5leHBhbnNpb24taGVhZGVyIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB0cmFuc3BhcmVudDtcbn1cbi5leHBhbnNpb24taGVhZGVyOmhvdmVyIHtcbiAgICBib3JkZXI6IDFweCBkYXNoZWQgI2NjYztcbn1cbi5leHBhbnNpb24taWNvbiB7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktY29udGFpbmVyIHJvd1wiXG4gICAgICAgdi1pZj1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgIDpkYXRhLWdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk9XCJjYXRlZ29yeUlkXCI+XG4gICAgPGN1c3RvbS1leHBhbnNpb24taXRlbVxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWJvZHlcIlxuICAgICAgOmV4cGFuZC1pY29uLWNsYXNzPVwieyAnaW52aXNpYmxlJzogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlbj8ubGVuZ3RoID09IDAgfVwiXG4gICAgICA+XG5cbiAgICAgIDx0ZW1wbGF0ZSB2LXNsb3Q6aGVhZGVyPlxuICAgICAgICA8RHJvcFpvbmUgZGF0YT1cImhlYWRlclwiXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5IHVwbXQvbW9tZW50XCJcbiAgICAgICAgICAgICAgICAgIEBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5PVwiZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlcIlxuICAgICAgICAgICAgICAgICAgQG1vbWVudD1cImRyb3BwZWRNb21lbnRcIj5cbiAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgIGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiXG4gICAgICAgICAgICBAY2xpY2s9XCJkZWJ1Z1wiXG4gICAgICAgICAgICB0eXBlPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiXG4gICAgICAgICAgICA6ZGF0YT1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkuaWRcIj5cbiAgICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgICAgcmVmPVwiaGFuZGxlXCJcbiAgICAgICAgICAgICAgOnN0eWxlPVwieyBjb2xvcjogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jb2xvciB8fCAnYmxhY2snICxcbiAgICAgICAgICAgICAgICAgICAgICAgYm9yZGVyOiAnMXB4IHNvbGlkIGdyYXknIH1cIlxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGFuZGxlXCJcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveFwiIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbGFiZWxcIj5cbiAgICAgICAgICAgICAge3sgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIDp0aXRsZT1cImN1cnJlbnRJbnRlcnZpZXdNb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2ICB2LWZvcj1cIm1vbWVudCBpbiBjdXJyZW50TW9tZW50c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImZsZXggcm93IGp1c3RpZnktYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6a2V5PVwibW9tZW50LmlkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIDpsYWJlbD1cIm1vbWVudC5uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiaGlnaGxpZ2h0TW9tZW50KG1vbWVudC5pZClcIlxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vbWVudC5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgY3VycmVudE1vbWVudHMubGVuZ3RoIH19PC9xLWJ0bj4gL1xuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJtb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWxlZnQgbm8td3JhcFwiXG4gICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJuYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJbIG5hbWUsIGNvdW50IF0gaW4gYnlJbnRlcnZpZXcobW9tZW50cylcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuIGNsYXNzPVwiZnVsbC13aWR0aCBqdXN0aWZ5LWNvbnRlbnQtYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwibmFtZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWNvbW1lbnQtdGV4dC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInN3aXRjaFRhYihuYW1lKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzcz1cImludGVydmlldy1tb21lbnQtY291bnRcIj57eyBjb3VudCB9fTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgbW9tZW50cy5sZW5ndGggfX08L3EtYnRuPlxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0XG4gICAgICAgICAgICAgICAgcmVmPVwicG9wdXBFZGl0XCJcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZ2VuZXJpY2NhdGVnb3J5TmFtZVwiXG4gICAgICAgICAgICAgICAgYXV0by1zYXZlXG4gICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiIC8+XG4gICAgICAgICAgICA8Q29sb3JpemVJY29uXG4gICAgICAgICAgICAgIGNsYXNzPVwib24tbmFtZS1ob3ZlclwiXG4gICAgICAgICAgICAgIHYtbW9kZWw9XCJjYXRlZ29yeUNvbG9yXCIgLz5cbiAgICAgICAgICA8L0RyYWdFbGVtZW50PlxuICAgICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlblwiPlxuICAgICAgICA8R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgdi1mb3I9XCJjYXQgaW4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImNhdC5pZFwiXG4gICAgICAgICAgOmNhdGVnb3J5SWQ9XCJjYXQuaWRcIlxuICAgICAgICAgIDpjdXJyZW50SW50ZXJ2aWV3SWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWRcIlxuICAgICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICA8L2N1c3RvbS1leHBhbnNpb24taXRlbT5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5cbiAgaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnLi9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbiAgaW1wb3J0IENvbG9yaXplSWNvbiBmcm9tICcuL0NvbG9yaXplSWNvbi52dWUnXG4gIGltcG9ydCBEcmFnRWxlbWVudCBmcm9tICcuL0RyYWdFbGVtZW50LnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRWxlbWVudE1lbnUgZnJvbSAnLi9FbGVtZW50TWVudS52dWUnXG5cbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgZnJvbSAnc3RvcmVzL21vZGVscy9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5J1xuXG4gIGltcG9ydCBNb21lbnQgZnJvbSAnc3RvcmVzL21vZGVscy9tb21lbnQnXG4gIGltcG9ydCBJbnRlcnZpZXcgZnJvbSAnc3RvcmVzL21vZGVscy9pbnRlcnZpZXcnXG5cbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuICBpbXBvcnQgeyBncm91cEJ5IH0gZnJvbSAnLi91dGlsJ1xuXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgaW50ZXJmYWNlIFByb3BzIHtcbiAgICAgIGNhdGVnb3J5SWQ6IHN0cmluZyxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogc3RyaW5nXG4gIH1cblxuICBjb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczxQcm9wcz4oKSwge1xuICAgICAgY3VycmVudEludGVydmlld0lkOiBcIlwiXG4gIH0pXG5cbiAgY29uc3QgcG9wdXBFZGl0ID0gcmVmKG51bGwpXG5cbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcblxuICBjb25zdCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShwcm9wcy5jYXRlZ29yeUlkKSlcblxuICBmdW5jdGlvbiBkZWJ1ZyAoKSB7XG4gICAgICAod2luZG93IGFzIGFueSkuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSA9IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWVcbiAgICAgIGNvbnNvbGUubG9nKFwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiLCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlKVxuICB9XG5cbiAgY29uc3QgbW9tZW50cyA9IGNvbXB1dGVkKCgpOiBNb21lbnRbXSA9PiB7XG4gICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8ubW9tZW50cyA/PyBbXVxuICB9KVxuXG4gIGNvbnN0IGN1cnJlbnRNb21lbnRzID0gY29tcHV0ZWQoKCkgPT4gbW9tZW50cy52YWx1ZT8uZmlsdGVyKChtOiBNb21lbnQpID0+IG0uaW50ZXJ2aWV3SWQgPT09IHByb3BzLmN1cnJlbnRJbnRlcnZpZXdJZCkgfHwgW10pXG5cbiAgY29uc3QgZ2VuZXJpY2NhdGVnb3J5TmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUgPyBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlLm5hbWUgOiBcIlwiXG4gICAgICB9LFxuICAgICAgc2V0ICh2YWx1ZTogc3RyaW5nKSB7XG4gICAgICAgICAgc3RvcmUudXBkYXRlRWxlbWVudChnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlIGFzIEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnksIHsgbmFtZTogdmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeUNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8uY29sb3IgPz8gXCJcIlxuICAgICAgfSxcbiAgICAgIHNldCAoY29sb3I6IHN0cmluZykge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQoZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSBhcyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5LCB7IGNvbG9yOiBjb2xvcn0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgY3VycmVudEludGVydmlld01vbWVudHNMYWJlbCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNvdW50ID0gY3VycmVudE1vbWVudHMudmFsdWUubGVuZ3RoXG4gICAgICBpZiAoY291bnQpIHtcbiAgICAgICAgICByZXR1cm4gYFByZXNlbnQgaW4gJHtjb3VudH0gbW9tZW50cyBpbiB0aGUgY3VycmVudCBpbnRlcnZpZXdgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBcIk5vdCBwcmVzZW50IGluIHRoZSBjdXJyZW50IGludGVydmlld1wiXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgbW9tZW50c0xhYmVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgbGV0IG91dHB1dCA9IFwiXCJcbiAgICAgIGNvbnN0IGNvdW50ID0gbW9tZW50cy52YWx1ZS5sZW5ndGhcbiAgICAgIGlmIChjb3VudCkge1xuICAgICAgICAgIG91dHB1dCA9IGBQcmVzZW50IGluICR7Y291bnR9IG1vbWVudHNgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIG91dHB1dCA9IFwiTm90IHByZXNlbnQgaW4gYW55IGludGVydmlld1wiXG4gICAgICB9XG4gICAgICByZXR1cm4gb3V0cHV0XG4gIH0pXG5cbiAgZnVuY3Rpb24gaGlnaGxpZ2h0TW9tZW50IChtb21lbnRJZDogc3RyaW5nKSB7XG4gICAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZChtb21lbnRJZClcbiAgfVxuXG4gIGZ1bmN0aW9uIGJ5SW50ZXJ2aWV3IChtb21lbnRzOiBBcnJheTxNb21lbnQ+KSB7XG4gICAgICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gICAgICBjb25zdCBuYW1lcyA9IE9iamVjdC5mcm9tRW50cmllcyhyZXBvLkludGVydmlldy5nZXQoKS5tYXAoKGk6IEludGVydmlldykgPT4gWyBpLmlkLCBpLmxhYmVsIF0pKVxuXG4gICAgICByZXR1cm4gT2JqZWN0LmVudHJpZXMoZ3JvdXBCeShtb21lbnRzLCAnaW50ZXJ2aWV3SWQnKSlcbiAgICAgICAgICAubWFwKChbaWQsIGFycl0pID0+IFsgbmFtZXNbaWRdLCAoYXJyIGFzIEFycmF5PGFueT4pLmxlbmd0aCBdKVxuICB9XG5cbiAgZnVuY3Rpb24gc3dpdGNoVGFiIChpbnRlcnZpZXdOYW1lOiBzdHJpbmcpIHtcbiAgICAgIHJvdXRlci5wdXNoKHtcbiAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICB0YWI6IGludGVydmlld05hbWVcbiAgICAgICAgICB9XG4gICAgICB9KS5jYXRjaChlID0+IHtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3Igd2hlbiBzd2l0Y2hpbmcgdmlldzogJHtlfWApXG4gICAgICB9KVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgKGNhdGVnb3J5SWQ6IHN0cmluZykge1xuICAgICAgaWYgKGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHtcbiAgICAgICAgICAgICAgcGFyZW50SWQ6IHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgIGZvbGRlcjogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZS5mb2xkZXJcbiAgICAgICAgICB9KVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vbWVudCAobW9tZW50SWQ6IHN0cmluZykge1xuICAgICAgc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVRvTW9tZW50KHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9tZW50SWQpXG4gIH1cblxuICBpbXBvcnQgdHlwZSB7IE5hbWVkQWN0aW9uIH0gZnJvbSAnY29tcG9uZW50cy91dGlsLnRzJ1xuICBjb25zdCBtZW51QWN0aW9uczogTmFtZWRBY3Rpb25bXSA9IFtcbiAgICAgIFsgXCJBZGQgc3ViY2F0ZWdvcnlcIiwgKCkgPT4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY1N1YmNhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIF0sXG4gICAgICBbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZUdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCkgXSxcbiAgICAgIFsgXCJEZWJ1Z1wiLCAoKSA9PiBkZWJ1ZygpIF1cbiAgXVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gIC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWhhbmRsZSB7XG4gICAgICBvcGFjaXR5OiAuNTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1oYW5kbGU6aG92ZXIge1xuICAgICAgb3BhY2l0eTogLjc7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbmFtZSB7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDA7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk6aG92ZXIgLm9uLW5hbWUtaG92ZXIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1jaGlsZHJlbiB7XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAucS1saXN0LS1kZW5zZSA+IC5xLWl0ZW0sIC5xLWl0ZW0tLWRlbnNlIHtcbiAgICBtaW4taGVpZ2h0OiAxOHB4O1xuICAgIHBhZGRpbmc6IDAgMnB4ICFpbXBvcnRhbnQ7XG4gICAgbGluZS1oZWlnaHQ6IDE7XG4gIH1cbiAgLmludGVydmlldy1uYW1lIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiAyMDA7XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJtb2RlbGZvbGRlci1jb250YWluZXJcIlxuICAgICAgIHYtaWY9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vZGVsZm9sZGVyLmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiXG4gICAgICAgOmRhdGEtbW9kZWxmb2xkZXI9XCJtb2RlbGZvbGRlcklkXCI+XG5cbiAgICA8Y3VzdG9tLWV4cGFuc2lvbi1pdGVtXG4gICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktYm9keVwiXG4gICAgICB2LW1vZGVsPVwiZXhwYW5kXCJcbiAgICAgID5cblxuICAgICAgPHRlbXBsYXRlIHYtc2xvdDpoZWFkZXI+XG4gICAgICAgIDxEcm9wWm9uZSBkYXRhPVwiaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9kZWxmb2xkZXItaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9tb2RlbGZvbGRlclwiXG4gICAgICAgICAgICAgICAgICBAbW9kZWxmb2xkZXI9XCJkcm9wcGVkTW9kZWxGb2xkZXJcIj5cbiAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgIHR5cGU9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgICAgICA6ZGF0YT1cIm1vZGVsZm9sZGVySWRcIlxuICAgICAgICAgICAgQGNsaWNrLm1ldGE9XCJkZWJ1Z1wiPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICBuYW1lPVwibWRpLWZvbGRlci1vdXRsaW5lXCI+XG4gICAgICAgICAgICA8L3EtaWNvbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kZWxmb2xkZXItbmFtZVwiPnt7IG1vZGVsZm9sZGVyTmFtZSB9fVxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0IHYtbW9kZWw9XCJtb2RlbGZvbGRlck5hbWVcIiBhdXRvLXNhdmUgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgICAgPENvbG9yaXplSWNvblxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJtb2RlbGZvbGRlckNvbG9yXCJcbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgIDphY3Rpb25zPVwibWVudUFjdGlvbnNcIiAvPlxuICAgICAgICA8L0Ryb3Bab25lPlxuICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGVsZm9sZGVyLWNoaWxkcmVuXCI+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJmIGluIG1vZGVsZm9sZGVyLmZvbGRlcnNcIiA6a2V5PVwiZi5pZFwiPlxuICAgICAgICAgIDxNb2RlbEZvbGRlclJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDptb2RlbGZvbGRlcklkPVwiZi5pZFwiPlxuICAgICAgICAgIDwvTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJjIGluIG1vZGVsZm9sZGVyLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllc1wiIDprZXk9XCJjLmlkXCI+XG4gICAgICAgICAgPEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgdi1pZj1cIiEgYy5wYXJlbnRJZFwiXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDpjYXRlZ29yeUlkPVwiYy5pZFwiPlxuICAgICAgICAgIDwvR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgQ3VzdG9tRXhwYW5zaW9uSXRlbSBmcm9tICcuL0N1c3RvbUV4cGFuc2lvbkl0ZW0udnVlJ1xuICBpbXBvcnQgQ29sb3JpemVJY29uIGZyb20gJy4vQ29sb3JpemVJY29uLnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRHJhZ0VsZW1lbnQgZnJvbSAnLi9EcmFnRWxlbWVudC52dWUnXG4gIGltcG9ydCBFbGVtZW50TWVudSBmcm9tICcuL0VsZW1lbnRNZW51LnZ1ZSdcbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbiBmcm9tICcuL0dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgbW9kZWxmb2xkZXJJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfSxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0Rm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpKVxuXG4gIGZ1bmN0aW9uIGRlYnVnICgpIHtcbiAgICAgICh3aW5kb3cgYXMgYW55KS5tb2RlbGZvbGRlciA9IG1vZGVsZm9sZGVyLnZhbHVlXG4gICAgICBjb25zb2xlLmxvZyhcIk1vZGVsZm9sZGVyXCIsIG1vZGVsZm9sZGVyLnZhbHVlKVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vZGVsRm9sZGVyIChtb2RlbGZvbGRlcklkOiBzdHJpbmcpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKG1vZGVsZm9sZGVySWQsIHsgcGFyZW50SWQ6IHByb3BzLm1vZGVsZm9sZGVySWQgfSlcbiAgfVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyTmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIG1vZGVsZm9sZGVyLnZhbHVlID8gbW9kZWxmb2xkZXIudmFsdWUubmFtZSA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IG5hbWU6dmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBtb2RlbGZvbGRlckNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5jb2xvciA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IGNvbG9yIH0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgZXhwYW5kID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5pc0V4cGFuZGVkIDogdHJ1ZVxuICAgICAgfSxcbiAgICAgIHNldCAoaXNFeHBhbmRlZDogYm9vbGVhbikge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIHsgaXNFeHBhbmRlZCB9KVxuICAgICAgfVxuICB9KVxuXG4gIGltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwudHMnXG5cbiAgY29uc3QgbWVudUFjdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY3Rpb25zOiBOYW1lZEFjdGlvbltdID0gW1xuICAgICAgICAgIFsgYEFkZCBhIGZvbGRlcmAsICgpID0+IHN0b3JlLmFkZE1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIFwibmV3Zm9sZGVyXCIpIF0sXG4gICAgICAgICAgWyBgQWRkIGEgY2F0ZWdvcnlgLCAoKSA9PiBtb2RlbGZvbGRlci52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIG1vZGVsZm9sZGVyLnZhbHVlKSBdXG4gICAgICBdXG5cbiAgICAgIGlmIChtb2RlbGZvbGRlci52YWx1ZSAmJiBtb2RlbGZvbGRlci52YWx1ZS5wYXJlbnRJZCkge1xuICAgICAgICAgIGFjdGlvbnMucHVzaChbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpIF0pXG4gICAgICB9XG4gICAgICByZXR1cm4gYWN0aW9uc1xuICB9KVxuXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLmhlYWRlci1jbGFzcyB7XG4gICAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuICAubW9kZWxmb2xkZXItY29udGFpbmVyIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB9XG4gIC5tb2RlbGZvbGRlci1ib2R5IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWdyb3c6IDE7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWNoaWxkcmVuIHtcbiAgICAgIGxpc3Qtc3R5bGU6IG5vbmU7XG4gICAgICBtaW4td2lkdGg6IDIwMHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAudHJhbnNpdGlvbmFsIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRyYW5zaXRpb25hbC1jb2xvcik7XG4gIH1cbiAgLnRyYW5zaXRpb25hbDo6YWZ0ZXIge1xuICAgICAgY29udGVudDogJyAnO1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgbGVmdDogY2FsYyggNTAlIC0gdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCkgLyAyICk7XG4gICAgICB0b3A6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDgwdmg7XG4gICAgICB3aWR0aDogdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCk7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS10cmFuc2l0aW9uYWwtY29sb3IpO1xuICB9XG4gIC5tb2RlbGZvbGRlci1oYW5kbGUge1xuICAgICAgb3BhY2l0eTogLjU7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWhhbmRsZTpob3ZlciB7XG4gICAgICBvcGFjaXR5OiAuODtcbiAgfVxuICAub24tbmFtZS1ob3ZlciB7XG4gICAgICBvcGFjaXR5OiAwO1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lOmhvdmVyIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gIH1cbiAgLnEtbGlzdC0tZGVuc2UgPiAucS1pdGVtLCAucS1pdGVtLS1kZW5zZSB7XG4gICAgbWluLWhlaWdodDogMThweDtcbiAgICBwYWRkaW5nOiAwIDJweDtcbiAgfVxuICAucS1pdGVtX19zZWN0aW9uLS1hdmF0YXIge1xuICAgICAgbWluLXdpZHRoOiAycHg7XG4gIH1cbiAgLnEtaXRlbV9fc2VjdGlvbi0tc2lkZSB7XG4gICAgICBwYWRkaW5nOiAwO1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWNvbnRhaW5lclwiXG4gICAgICAgdi1pZj1cInByb2plY3RcIlxuICAgICAgIDprZXk9XCJwcm9qZWN0SWRcIlxuICAgICAgIDpkYXRhLXByb2plY3Q9XCJwcm9qZWN0SWRcIj5cblxuICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWJvbGRcIj57eyB0aXRsZSB9fTwvZGl2PlxuXG4gICAgPE1vZGVsRm9sZGVyUmVwcmVzZW50YXRpb25cbiAgICAgIDptb2RlbGZvbGRlcklkPVwicHJvamVjdC5tb2RlbGZvbGRlci5pZFwiXG4gICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCIgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZmxhdFxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtYWRkXCJcbiAgICAgIGRlbnNlXG4gICAgICBzaXplPVwieHNcIlxuICAgICAgdGl0bGU9XCJBZGQgZ2VuZXJpYyBkaWFjaHJvbmljIGNhdGVnb3J5XCJcbiAgICAgIEBjbGljaz1cImFkZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkoKVwiXG4gICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgbm8tY2Fwcz5cbiAgICA8L3EtYnRuPlxuXG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcblxuICBpbXBvcnQgTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbiBmcm9tICcuL01vZGVsRm9sZGVyUmVwcmVzZW50YXRpb24udnVlJ1xuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBjdXJyZW50SW50ZXJ2aWV3SWQ6IHN0cmluZyxcbiAgICAgIHRpdGxlPzogc3RyaW5nXG4gIH0+KClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBwcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuYWN0aXZhdGVQcm9qZWN0KHByb3BzLnByb2plY3RJZCkpXG5cbiAgZnVuY3Rpb24gYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeSAoKSB7XG4gICAgICBpZiAocHJvamVjdC52YWx1ZSkge1xuICAgICAgICAgIGNvbnN0IGNhdGVnb3J5ID0gc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShpc3RvcmUubmV3R0RDSWQoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvamVjdC52YWx1ZS5tb2RlbGZvbGRlcilcbiAgICAgICAgICBjb25zb2xlLmxvZyhcIk5ldyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5XCIsIGNhdGVnb3J5KVxuICAgICAgfVxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgd2lkdGg6IDEwMCU7XG59XG4uZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWFkZCB7XG4gICAgYWxpZ24taXRlbXM6IGVuZDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfdXNlTW9kZWwiLCJfaG9pc3RlZF8xIiwiX2hvaXN0ZWRfMiIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfbm9ybWFsaXplQ2xhc3MiLCJfY3JlYXRlRWxlbWVudFZOb2RlIiwiX2NyZWF0ZVZOb2RlIiwiX3dpdGhNb2RpZmllcnMiLCJfcmVuZGVyU2xvdCIsIm1vbWVudHMiLCJfaG9pc3RlZF8zIiwiX29wZW5CbG9jayIsIl93aXRoQ3R4IiwiX25vcm1hbGl6ZVN0eWxlIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl93aXRoS2V5cyIsIl9jcmVhdGVCbG9jayIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFjQSxNQUFBLFlBQTZCLGdDQUFnQjtBQUFBLEVBQzNDLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLEdBQUc7QUFBQSxJQUVILFlBQVk7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxJQUNoQjtBQUFBLElBQ0ksU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsV0FBVyxPQUFLLENBQUMsS0FBSyxJQUFJLEVBQUUsU0FBUyxDQUFDO0FBQUEsSUFDNUM7QUFBQSxJQUVJLFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLFdBQVcsT0FBSztBQUNkLFlBQUksRUFBRSxXQUFXLEVBQUcsUUFBTztBQUMzQixZQUFJLE9BQU8sRUFBRSxDQUFDLE1BQU0sWUFBWSxPQUFPLEVBQUUsQ0FBQyxNQUFNLFNBQVUsUUFBTztBQUNqRSxlQUFPLEVBQUUsQ0FBQyxLQUFLLEtBQUssRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO0FBQUEsTUFDakM7QUFBQSxJQUNOO0FBQUEsSUFFSSxpQkFBaUI7QUFBQSxJQUVqQixZQUFZO0FBQUEsSUFDWixTQUFTO0FBQUEsSUFFVCxhQUFhLENBQUMsT0FBTyxRQUFRLE1BQU07QUFBQSxJQUNuQyxZQUFZLENBQUMsT0FBTyxRQUFRLE1BQU07QUFBQSxJQUVsQyxnQkFBZ0IsQ0FBQyxPQUFPLFFBQVEsTUFBTTtBQUFBLElBQ3RDLGdCQUFnQixDQUFDLE9BQU8sUUFBUSxNQUFNO0FBQUEsSUFFdEMsb0JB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
