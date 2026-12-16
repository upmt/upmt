import { a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, aG as renderSlot, ag as Fragment, ah as renderList, be as mergeProps, bT as toHandlers, ak as toDisplayString, a4 as defineComponent, aE as mergeModels, u as useProjectStore, aF as useModel, e as computed, a9 as createCommentVNode, au as createBaseVNode, af as createVNode, aj as createTextVNode, b as useInterfaceStore, bU as storeToRefs, a8 as withCtx, $ as QIcon, al as withModifiers, a6 as createBlock } from "./index-Df3EhI8O.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { c as clamp } from "./util-Ce-O5Z6W.js";
import { a as DragElement } from "./DropZone-DuenLU6H.js";
import { E as ElementMenu } from "./ElementMenu-DO9y4S2G.js";
const OVERLAPPING_COLOR = "#deadbabe";
const sortedInsert = (arr, val) => {
  const l = arr.length;
  for (let i = 0; i < l; i++) {
    if (val <= arr[i]) {
      arr.splice(i, 0, val);
      return i;
    }
  }
  arr.push(val);
  return l;
};
const flatten = (ranges) => {
  const START = 1;
  const STOP = 0;
  let l, i;
  const indexes = [];
  const ids = [];
  const types = [];
  l = ranges.length;
  for (i = 0; i < l; i++) {
    const range = ranges[i];
    const startI = sortedInsert(indexes, range[1]);
    ids.splice(startI, 0, range[0]);
    types.splice(startI, 0, START);
    const endI = sortedInsert(indexes, range[1] + range[2]);
    ids.splice(endI, 0, range[0]);
    types.splice(endI, 0, STOP);
  }
  const state = /* @__PURE__ */ new Map();
  state.set(ids[0], true);
  l = ids.length;
  function* iterator() {
    for (i = 1; i < l; i++) {
      const index = indexes[i];
      const lastIndex = indexes[i - 1];
      if (index > lastIndex) {
        yield [
          index - lastIndex,
          Array.from(state.keys())
        ];
      }
      if (types[i] === START) {
        state.set(ids[i], true);
      } else {
        state.delete(ids[i]);
      }
    }
  }
  return { [Symbol.iterator]: iterator };
};
const buildSpanList = (text, annotations) => {
  let ranges = [];
  const fullRange = ["baseText", 0, text.length];
  ranges.push(fullRange);
  const annotationRanges = annotations.map((annotation) => {
    return [annotation.id, annotation.start, annotation.length];
  });
  ranges = ranges.concat(annotationRanges);
  const sections = Array.from(flatten(ranges));
  let sectionTextStart = 0;
  let spanId = 0;
  const spans = sections.map((section) => {
    const length = Number(section[0]);
    let annotationIds = section[1];
    annotationIds = annotationIds.filter((annotationId) => {
      return annotationId !== "baseText";
    });
    const start = sectionTextStart;
    const end = sectionTextStart + length;
    const sectionText = text.slice(start, end);
    const span = {
      id: spanId,
      start,
      length,
      text: sectionText,
      annotationIds,
      get annotations() {
        return annotations.filter((annotation) => {
          return annotationIds.includes(annotation.id);
        });
      }
    };
    spanId = spanId + 1;
    sectionTextStart = end;
    return span;
  });
  return spans;
};
const _sfc_main$3 = {
  name: "AnnotatedText",
  emits: ["selection"],
  props: {
    text: String,
    annotations: {
      type: Array,
      default: function() {
        return [];
      }
    },
    clearSelection: {
      type: Boolean,
      deefault: false
    },
    getAnnotationColor: {
      type: Function,
      /* eslint-disable @typescript-eslint/no-unused-vars */
      default: function(annotation) {
        return null;
      }
    },
    getAnnotationInfo: Function,
    spanEvents: {
      type: Object,
      default: function() {
        return {};
      }
    },
    getSpanClasses: {
      type: Function,
      default: function(span) {
        return () => {
        };
      }
    },
    spanAttributes: {
      type: Object,
      default: function() {
        return {};
      }
    }
  },
  computed: {
    spanClasses: {
      get() {
        return Object.fromEntries(this.spans.map((span) => [span.id, this.getSpanClasses(span)]));
      }
    },
    spans: function() {
      const spans = buildSpanList(this.text, this.annotations);
      return spans;
    },
    preppedSpanEvents() {
      const spanEvents = this.spanEvents;
      const preppedSpanEvents = {};
      Object.keys(spanEvents).forEach((eventType) => {
        const callback = spanEvents[eventType];
        const newCallback = (e) => {
          const spanId = this.elementSpanId(e.target);
          const span = this.spanById(spanId);
          const annotationIds = span.annotationIds;
          const annotations = this.getAnnotations(annotationIds);
          callback(e, annotations);
        };
        preppedSpanEvents[eventType] = newCallback;
      });
      return preppedSpanEvents;
    }
  },
  methods: {
    elementSpanId(el) {
      let spanId = el.attributes["data-span-id"].value;
      spanId = Number(spanId);
      return spanId;
    },
    spanById(spanId) {
      const spans = this.spans.filter((span2) => {
        return span2.id === spanId;
      });
      const span = spans[0];
      return span;
    },
    getAnnotations(annotationIds) {
      const annotations = this.annotations.filter((annotation) => {
        return annotationIds.includes(annotation.id);
      });
      return annotations;
    },
    getSpanStyle: function(span) {
      const color = this.getSpanColor(span);
      if (color) {
        return {
          backgroundColor: color
        };
      } else {
        return null;
      }
    },
    getSpanColor: function(span) {
      let color = null;
      const annotationIds = span.annotationIds;
      const annotations = this.getAnnotations(annotationIds);
      let colors = annotations.map(
        (annotation) => this.getAnnotationColor(annotation)
      ).filter((color2) => color2);
      colors = [...new Set(colors)];
      if (colors.length > 1) {
        color = OVERLAPPING_COLOR;
      } else if (colors.length) {
        color = colors[0];
      }
      return color;
    },
    getSelection: function() {
      const selection = document.getSelection();
      if (selection) {
        const range = selection.getRangeAt(0);
        const container = range.startContainer.parentElement.parentElement;
        if (container === this.$refs.transcript) {
          const begin = Number(range.startContainer.parentElement.dataset.textOffset) + range.startOffset;
          const end = Number(range.endContainer.parentElement.dataset.textOffset) + range.endOffset;
          if (this.clearSelection) {
            selection.removeAllRanges();
          }
          return {
            begin,
            end,
            text: this.text.slice(begin, end)
          };
        }
      }
      return null;
    },
    emitSelection: function() {
      const textSelection = this.getSelection();
      if (textSelection && textSelection.begin !== textSelection.end) {
        this.$emit("selection", textSelection);
      }
    }
  }
};
const _hoisted_1$3 = ["data-span-id", "data-annotation-ids", "data-text-offset"];
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "transcript",
    ref: "transcript",
    onMouseup: _cache[0] || (_cache[0] = (...args) => $options.emitSelection && $options.emitSelection(...args))
  }, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($options.spans, (span) => {
      return openBlock(), createElementBlock("span", mergeProps({
        key: span.id,
        "data-span-id": span.id,
        "data-annotation-ids": span.annotationIds,
        "data-text-offset": span.start,
        class: $options.spanClasses[span.id],
        style: $options.getSpanStyle(span)
      }, { ref_for: true }, $props.spanAttributes, toHandlers($options.preppedSpanEvents)), toDisplayString(span.text), 17, _hoisted_1$3);
    }), 128)),
    renderSlot(_ctx.$slots, "default", {}, void 0, true)
  ], 544);
}
const AnnotatedText = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3], ["__scopeId", "data-v-84769fd3"], ["__file", "AnnotatedText.vue"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "DescriptemModificationDialog",
  props: /* @__PURE__ */ mergeModels({
    initial: { type: Object }
  }, {
    "modelValue": {},
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const model = useModel(__props, "modelValue");
    const props = __props;
    const interview = computed(() => model.value ? store.getInterview(model.value.interviewId) : null);
    const contextText = computed(() => {
      if (interview.value) {
        return interview.value.text;
      } else {
        return "";
      }
    });
    function getSpanClasses(span) {
      const classes = span.annotations.map((a) => a.class);
      return [...new Set(classes)].join(" ");
    }
    const initialLength = computed(() => {
      if (props.initial) {
        return props.initial.endIndex - props.initial.startIndex;
      } else {
        return 0;
      }
    });
    const annotations = computed(() => {
      const out = [];
      if (model.value && props.initial) {
        const interviewId = model.value.interviewId;
        const maxIndex = interview.value?.text.length ?? 0;
        const length = model.value.endIndex - model.value.startIndex;
        const extractStart = clamp(
          props.initial.startIndex - initialLength.value - 1,
          0,
          maxIndex
        );
        const extractEnd = clamp(
          props.initial.endIndex + initialLength.value + 1,
          0,
          maxIndex
        );
        if (extractStart) {
          out.push({
            interviewId,
            id: "hidden_start",
            start: 0,
            length: extractStart,
            class: "hidden extractStart"
          });
        }
        out.push({
          interviewId,
          id: "current_extract",
          start: props.initial.startIndex,
          length: props.initial.endIndex - props.initial.startIndex,
          class: "extractOriginal"
        });
        out.push({
          interviewId,
          id: "new_selection",
          start: model.value.startIndex,
          length,
          class: "extractHighlight"
        });
        if (extractEnd < maxIndex) {
          out.push({
            interviewId,
            id: "hidden_end",
            start: extractEnd,
            length: maxIndex - extractEnd,
            class: "hidden extractEnd"
          });
        }
      }
      return out;
    });
    function textSelection(data) {
      if (model.value) {
        model.value.startIndex = data.begin;
        model.value.endIndex = data.end;
      }
    }
    const __returned__ = { store, model, props, interview, contextText, getSpanClasses, initialLength, annotations, textSelection, AnnotatedText };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = {
  key: 0,
  class: "descriptem-modification"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.model ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
    _cache[0] || (_cache[0] = createBaseVNode("p", { class: "no-margin no-padding" }, "To modify the descriptem, select the new text and validate.", -1)),
    _cache[1] || (_cache[1] = createBaseVNode("p", { class: "text-italic no-margin no-padding" }, [
      createTextVNode("The "),
      createBaseVNode("u", null, "original descriptem"),
      createTextVNode(" is underlined, the "),
      createBaseVNode("b", null, "new selection"),
      createTextVNode(" is bold.")
    ], -1)),
    createVNode($setup["AnnotatedText"], {
      class: "textAnnotationComponent",
      text: $setup.contextText,
      annotations: $setup.annotations,
      getSpanClasses: $setup.getSpanClasses,
      clearSelection: "",
      onSelection: $setup.textSelection
    }, null, 8, ["text", "annotations"])
  ])) : createCommentVNode("", true);
}
const DescriptemModificationDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-10e85d86"], ["__file", "DescriptemModificationDialog.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DescriptemRepresentation",
  props: {
    descriptemId: { type: String, default: "" },
    withContext: { type: Boolean, default: false },
    withMenu: { type: Boolean, default: true },
    isReadonly: { type: Boolean, default: false }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const props = __props;
    const descriptem = computed(() => store.getDescriptem(props.descriptemId));
    const {
      highlightedDescriptemId
    } = storeToRefs(istore);
    function debug() {
      window.descriptem = descriptem.value;
      console.log("Descriptem", descriptem.value?.toJSON());
    }
    function setHighlighted() {
      if (highlightedDescriptemId.value === props.descriptemId) {
        highlightedDescriptemId.value = "";
      } else {
        highlightedDescriptemId.value = props.descriptemId;
      }
    }
    const context = computed(() => {
      if (descriptem.value && descriptem.value.justification) {
        const parent = store.getJustificationParent(descriptem.value.justification.parentId);
        if (parent) {
          return parent.asContext;
        } else {
          return {};
        }
      } else {
        return {};
      }
    });
    const descriptemJson = computed({
      get: () => descriptem.value?.toJSON() ?? {},
      set: (value) => {
        store.updateDescriptem(props.descriptemId, {
          startIndex: value.startIndex,
          endIndex: value.endIndex
        });
      }
    });
    function jumpToMoment(identifier) {
      istore.setHighlightedMomentId(identifier);
    }
    const menuActions = [
      ["Duplicate", () => store.duplicateDescriptem(props.descriptemId)],
      ["Delete", () => store.deleteDescriptem(props.descriptemId)]
    ];
    const __returned__ = { store, istore, props, descriptem, highlightedDescriptemId, debug, setHighlighted, context, descriptemJson, jumpToMoment, menuActions, DescriptemModificationDialog, DragElement, ElementMenu };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["data-descriptem", "title"];
const _hoisted_2$1 = { class: "descriptem-label" };
const _hoisted_3$1 = {
  key: 0,
  class: "descriptem-context"
};
const _hoisted_4$1 = {
  key: 0,
  class: "context-item"
};
const _hoisted_5 = { class: "property-name" };
const _hoisted_6 = { class: "moment-name" };
const _hoisted_7 = {
  key: 1,
  class: "descriptem-menu"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.descriptem ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "descriptem",
    "data-descriptem": $setup.descriptem.id,
    title: $setup.descriptem.text
  }, [
    createVNode($setup["DragElement"], {
      type: "descriptem",
      class: "descriptem-header",
      data: $props.descriptemId
    }, {
      default: withCtx(() => [
        createVNode(QIcon, {
          ref: "handle",
          class: "descriptem-handle",
          size: "xs",
          onClick: [
            withModifiers($setup.debug, ["meta"]),
            $setup.setHighlighted
          ],
          name: "mdi-format-quote-close-outline"
        }, null, 512),
        createBaseVNode("span", null, [
          createBaseVNode("span", _hoisted_2$1, toDisplayString($setup.descriptem.text), 1),
          !$props.isReadonly ? (openBlock(), createBlock(QPopupEdit, {
            key: 0,
            title: "Select the appropriate text fragment",
            buttons: "",
            modelValue: $setup.descriptemJson,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.descriptemJson = $event)
          }, {
            default: withCtx((scope) => [
              createVNode($setup["DescriptemModificationDialog"], {
                modelValue: scope.value,
                "onUpdate:modelValue": ($event) => scope.value = $event,
                initial: scope.initialValue
              }, null, 8, ["modelValue", "onUpdate:modelValue", "initial"])
            ]),
            _: 1
          }, 8, ["modelValue"])) : createCommentVNode("", true)
        ]),
        createVNode(QSpace),
        $props.withContext ? (openBlock(), createElementBlock("div", _hoisted_3$1, [
          $setup.context.specificsynchroniccategory ? (openBlock(), createElementBlock("span", _hoisted_4$1, [
            createVNode(QIcon, {
              size: "xs",
              name: "mdi-alpha-s-box-outline"
            }),
            createBaseVNode("div", _hoisted_5, toDisplayString($setup.context.specificsynchroniccategory.name), 1)
          ])) : createCommentVNode("", true),
          $setup.context.moment ? (openBlock(), createElementBlock("span", {
            key: 1,
            class: "context-item",
            onClick: _cache[1] || (_cache[1] = withModifiers(($event) => $setup.jumpToMoment($setup.context.moment.id), ["stop"]))
          }, [
            createVNode(QIcon, {
              size: "xs",
              name: "mdi-alpha-d-box-outline"
            }),
            createBaseVNode("span", _hoisted_6, toDisplayString($setup.context.moment.name), 1)
          ])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        $props.withMenu ? (openBlock(), createElementBlock("div", _hoisted_7, [
          createVNode(QSpace),
          createVNode($setup["ElementMenu"], { actions: $setup.menuActions })
        ])) : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["data"])
  ], 8, _hoisted_1$1)) : createCommentVNode("", true);
}
const DescriptemRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-e00033da"], ["__file", "DescriptemRepresentation.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "JustificationRepresentation",
  props: {
    justificationId: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const props = __props;
    const justification = computed(() => store.getJustification(props.justificationId));
    const __returned__ = { store, props, justification, DescriptemRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["data-justification"];
const _hoisted_2 = { class: "justification-metadata" };
const _hoisted_3 = { class: "justification-name" };
const _hoisted_4 = { class: "justification-descriptems" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.justificationId ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "justification",
    "data-justification": $props.justificationId
  }, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("span", _hoisted_3, toDisplayString($setup.justification?.name), 1)
    ]),
    createBaseVNode("ul", _hoisted_4, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.justification?.descriptems, (descriptem) => {
        return openBlock(), createElementBlock("li", {
          key: descriptem.id
        }, [
          createVNode($setup["DescriptemRepresentation"], {
            descriptemId: descriptem.id
          }, null, 8, ["descriptemId"])
        ]);
      }), 128))
    ])
  ], 8, _hoisted_1)) : createCommentVNode("", true);
}
const JustificationRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5c575cb8"], ["__file", "JustificationRepresentation.vue"]]);
export {
  AnnotatedText as A,
  DescriptemRepresentation as D,
  JustificationRepresentation as J
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSnVzdGlmaWNhdGlvblJlcHJlc2VudGF0aW9uLUJuMnJUdjh4LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Bbm5vdGF0ZWRUZXh0LnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0Rlc2NyaXB0ZW1Nb2RpZmljYXRpb25EaWFsb2cudnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvRGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0p1c3RpZmljYXRpb25SZXByZXNlbnRhdGlvbi52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwidHJhbnNjcmlwdFwiXG4gICAgICAgcmVmPVwidHJhbnNjcmlwdFwiXG4gICAgICAgQG1vdXNldXA9XCJlbWl0U2VsZWN0aW9uXCI+XG4gICAgPHNwYW5cbiAgICAgIHYtZm9yPVwic3BhbiBpbiBzcGFuc1wiXG4gICAgICA6a2V5PVwic3Bhbi5pZFwiXG4gICAgICA6ZGF0YS1zcGFuLWlkPVwic3Bhbi5pZFwiXG4gICAgICA6ZGF0YS1hbm5vdGF0aW9uLWlkcz1cInNwYW4uYW5ub3RhdGlvbklkc1wiXG4gICAgICA6ZGF0YS10ZXh0LW9mZnNldD1cInNwYW4uc3RhcnRcIlxuICAgICAgOmNsYXNzPVwic3BhbkNsYXNzZXNbc3Bhbi5pZF1cIlxuICAgICAgOnN0eWxlPVwiZ2V0U3BhblN0eWxlKHNwYW4pXCJcbiAgICAgIHYtYmluZD1cInNwYW5BdHRyaWJ1dGVzXCJcbiAgICAgIHYtb249XCJwcmVwcGVkU3BhbkV2ZW50c1wiXG4gICAgICA+e3sgc3Bhbi50ZXh0IH19PC9zcGFuPlxuICAgIDxzbG90PlxuICAgIDwvc2xvdD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IGxhbmc9XCJ0c1wiPlxuICAvLyBAdHMtbm9jaGVja1xuICBjb25zdCBPVkVSTEFQUElOR19DT0xPUiA9IFwiI2RlYWRiYWJlXCJcblxuICAvLyBBZGFwdGVkIGZyb20gaHR0cHM6Ly9naXRodWIuY29tL2Rlcmh1ZXJzdC9mbGF0dGVuLW92ZXJsYXBwaW5nLXJhbmdlcy9cbiAgLy8gSVNDIExpY2Vuc2VcbiAgLy8gQ29weXJpZ2h0IChjKSAyMDE4LCBKYW5uaXMgUlxuICAvLyBQZXJtaXNzaW9uIHRvIHVzZSwgY29weSwgbW9kaWZ5LCBhbmQvb3IgZGlzdHJpYnV0ZSB0aGlzIHNvZnR3YXJlXG4gIC8vIGZvciBhbnkgcHVycG9zZSB3aXRoIG9yIHdpdGhvdXQgZmVlIGlzIGhlcmVieSBncmFudGVkLCBwcm92aWRlZFxuICAvLyB0aGF0IHRoZSBhYm92ZSBjb3B5cmlnaHQgbm90aWNlIGFuZCB0aGlzIHBlcm1pc3Npb24gbm90aWNlIGFwcGVhclxuICAvLyBpbiBhbGwgY29waWVzLlxuICAvLyBUSEUgU09GVFdBUkUgSVMgUFJPVklERUQgXCJBUyBJU1wiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTExcbiAgLy8gV0FSUkFOVElFUyBXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRFxuICAvLyBXQVJSQU5USUVTIE9GIE1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFXG4gIC8vIEFVVEhPUiBCRSBMSUFCTEUgRk9SIEFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUlxuICAvLyBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMgV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTVxuICAvLyBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOIEFDVElPTiBPRiBDT05UUkFDVCxcbiAgLy8gTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GIE9SIElOXG4gIC8vIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuXG5cbiAgY29uc3Qgc29ydGVkSW5zZXJ0ID0gKGFyciwgdmFsKSA9PiB7XG4gICAgICBjb25zdCBsID0gYXJyLmxlbmd0aFxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICBpZiAodmFsIDw9IGFycltpXSkge1xuICAgICAgICAgICAgICBhcnIuc3BsaWNlKGksIDAsIHZhbClcbiAgICAgICAgICAgICAgcmV0dXJuIGlcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICBhcnIucHVzaCh2YWwpXG4gICAgICByZXR1cm4gbFxuICB9XG5cbiAgY29uc3QgZmxhdHRlbiA9IChyYW5nZXMpID0+IHtcbiAgICAgIGNvbnN0IFNUQVJUID0gMVxuICAgICAgY29uc3QgU1RPUCA9IDBcblxuICAgICAgbGV0IGwsIGlcblxuICAgICAgY29uc3QgaW5kZXhlcyA9IFtdXG4gICAgICBjb25zdCBpZHMgPSBbXVxuICAgICAgY29uc3QgdHlwZXMgPSBbXVxuXG4gICAgICBsID0gcmFuZ2VzLmxlbmd0aFxuICAgICAgZm9yIChpID0gMDsgaSA8IGw7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHJhbmdlID0gcmFuZ2VzW2ldXG5cbiAgICAgICAgICBjb25zdCBzdGFydEkgPSBzb3J0ZWRJbnNlcnQoaW5kZXhlcywgcmFuZ2VbMV0pXG4gICAgICAgICAgaWRzLnNwbGljZShzdGFydEksIDAsIHJhbmdlWzBdKVxuICAgICAgICAgIHR5cGVzLnNwbGljZShzdGFydEksIDAsIFNUQVJUKVxuXG4gICAgICAgICAgY29uc3QgZW5kSSA9IHNvcnRlZEluc2VydChpbmRleGVzLCByYW5nZVsxXSArIHJhbmdlWzJdKVxuICAgICAgICAgIGlkcy5zcGxpY2UoZW5kSSwgMCwgcmFuZ2VbMF0pXG4gICAgICAgICAgdHlwZXMuc3BsaWNlKGVuZEksIDAsIFNUT1ApXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHN0YXRlID0gbmV3IE1hcCgpXG4gICAgICBzdGF0ZS5zZXQoaWRzWzBdLCB0cnVlKSAvLyBpbml0aWFsIHN0YXRlXG5cbiAgICAgIGwgPSBpZHMubGVuZ3RoXG4gICAgICBmdW5jdGlvbiogaXRlcmF0b3IgKCkge1xuICAgICAgICAgIGZvciAoaSA9IDE7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgICAgICAgY29uc3QgaW5kZXggPSBpbmRleGVzW2ldXG4gICAgICAgICAgICAgIGNvbnN0IGxhc3RJbmRleCA9IGluZGV4ZXNbaSAtIDFdXG5cbiAgICAgICAgICAgICAgaWYgKGluZGV4ID4gbGFzdEluZGV4KSB7XG4gICAgICAgICAgICAgICAgICB5aWVsZCBbXG4gICAgICAgICAgICAgICAgICAgICAgaW5kZXggLSBsYXN0SW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICAgQXJyYXkuZnJvbShzdGF0ZS5rZXlzKCkpXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgaWYgKHR5cGVzW2ldID09PSBTVEFSVCkge1xuICAgICAgICAgICAgICAgICAgc3RhdGUuc2V0KGlkc1tpXSwgdHJ1ZSlcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgIHN0YXRlLmRlbGV0ZShpZHNbaV0pXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7IFtTeW1ib2wuaXRlcmF0b3JdOiBpdGVyYXRvciB9XG4gIH1cblxuICAvLyBGcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9jeWNsZWN5Y2xlL3Z1ZS1hbm5vdGF0ZWQtdGV4dC9cbiAgLy8gTUlUIExpY2Vuc2VcbiAgLy8gQ29weXJpZ2h0IChjKSAyMDE5IE5pY2sgTW9ybGV5XG5cbiAgLy8gUGVybWlzc2lvbiBpcyBoZXJlYnkgZ3JhbnRlZCwgZnJlZSBvZiBjaGFyZ2UsIHRvIGFueSBwZXJzb25cbiAgLy8gb2J0YWluaW5nIGEgY29weSBvZiB0aGlzIHNvZnR3YXJlIGFuZCBhc3NvY2lhdGVkIGRvY3VtZW50YXRpb25cbiAgLy8gZmlsZXMgKHRoZSBcIlNvZnR3YXJlXCIpLCB0byBkZWFsIGluIHRoZSBTb2Z0d2FyZSB3aXRob3V0XG4gIC8vIHJlc3RyaWN0aW9uLCBpbmNsdWRpbmcgd2l0aG91dCBsaW1pdGF0aW9uIHRoZSByaWdodHMgdG8gdXNlLFxuICAvLyBjb3B5LCBtb2RpZnksIG1lcmdlLCBwdWJsaXNoLCBkaXN0cmlidXRlLCBzdWJsaWNlbnNlLCBhbmQvb3Igc2VsbFxuICAvLyBjb3BpZXMgb2YgdGhlIFNvZnR3YXJlLCBhbmQgdG8gcGVybWl0IHBlcnNvbnMgdG8gd2hvbSB0aGVcbiAgLy8gU29mdHdhcmUgaXMgZnVybmlzaGVkIHRvIGRvIHNvLCBzdWJqZWN0IHRvIHRoZSBmb2xsb3dpbmdcbiAgLy8gY29uZGl0aW9uczpcbiAgLy8gVGhlIGFib3ZlIGNvcHlyaWdodCBub3RpY2UgYW5kIHRoaXMgcGVybWlzc2lvbiBub3RpY2Ugc2hhbGwgYmVcbiAgLy8gaW5jbHVkZWQgaW4gYWxsIGNvcGllcyBvciBzdWJzdGFudGlhbCBwb3J0aW9ucyBvZiB0aGUgU29mdHdhcmUuXG4gIC8vIFRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCBcIkFTIElTXCIsIFdJVEhPVVQgV0FSUkFOVFkgT0YgQU5ZIEtJTkQsIEVYUFJFU1MgT1JcbiAgLy8gSU1QTElFRCwgSU5DTFVESU5HIEJVVCBOT1QgTElNSVRFRCBUTyBUSEUgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFksXG4gIC8vIEZJVE5FU1MgRk9SIEEgUEFSVElDVUxBUiBQVVJQT1NFIEFORCBOT05JTkZSSU5HRU1FTlQuIElOIE5PIEVWRU5UIFNIQUxMIFRIRVxuICAvLyBBVVRIT1JTIE9SIENPUFlSSUdIVCBIT0xERVJTIEJFIExJQUJMRSBGT1IgQU5ZIENMQUlNLCBEQU1BR0VTIE9SIE9USEVSXG4gIC8vIExJQUJJTElUWSwgV0hFVEhFUiBJTiBBTiBBQ1RJT04gT0YgQ09OVFJBQ1QsIFRPUlQgT1IgT1RIRVJXSVNFLCBBUklTSU5HIEZST00sXG4gIC8vIE9VVCBPRiBPUiBJTiBDT05ORUNUSU9OIFdJVEggVEhFIFNPRlRXQVJFIE9SIFRIRSBVU0UgT1IgT1RIRVIgREVBTElOR1MgSU4gVEhFXG4gIC8vIFNPRlRXQVJFLlxuICBjb25zdCBidWlsZFNwYW5MaXN0ID0gKHRleHQsIGFubm90YXRpb25zKSA9PiB7XG4gICAgICAvLyBQcmVwYXJlIHJhbmdlIGxpc3QgdG8gc2VuZCB0byBmbGF0dGVuLW92ZXJsYXBwaW5nLXNwYW5zLmZsYXR0ZW4oKVxuICAgICAgbGV0IHJhbmdlcyA9IFtdXG4gICAgICBjb25zdCBmdWxsUmFuZ2UgPSBbXCJiYXNlVGV4dFwiLCAwLCB0ZXh0Lmxlbmd0aF1cbiAgICAgIHJhbmdlcy5wdXNoKGZ1bGxSYW5nZSlcbiAgICAgIGNvbnN0IGFubm90YXRpb25SYW5nZXMgPSBhbm5vdGF0aW9ucy5tYXAoYW5ub3RhdGlvbiA9PiB7XG4gICAgICAgICAgcmV0dXJuIFthbm5vdGF0aW9uLmlkLCBhbm5vdGF0aW9uLnN0YXJ0LCBhbm5vdGF0aW9uLmxlbmd0aF1cbiAgICAgIH0pXG4gICAgICByYW5nZXMgPSByYW5nZXMuY29uY2F0KGFubm90YXRpb25SYW5nZXMpXG4gICAgICAvLyBGbGF0dGVuXG4gICAgICBjb25zdCBzZWN0aW9ucyA9IEFycmF5LmZyb20oZmxhdHRlbihyYW5nZXMpKVxuICAgICAgLy8gRWFjaCBzZWN0aW9uIGJlY29tZXMgYSBzcGFuXG4gICAgICBsZXQgc2VjdGlvblRleHRTdGFydCA9IDBcbiAgICAgIGxldCBzcGFuSWQgPSAwXG4gICAgICBjb25zdCBzcGFucyA9IHNlY3Rpb25zLm1hcChzZWN0aW9uID0+IHtcbiAgICAgICAgICBjb25zdCBsZW5ndGggPSBOdW1iZXIoc2VjdGlvblswXSlcbiAgICAgICAgICBsZXQgYW5ub3RhdGlvbklkcyA9IHNlY3Rpb25bMV1cbiAgICAgICAgICBhbm5vdGF0aW9uSWRzID0gYW5ub3RhdGlvbklkcy5maWx0ZXIoYW5ub3RhdGlvbklkID0+IHtcbiAgICAgICAgICAgICAgcmV0dXJuIGFubm90YXRpb25JZCAhPT0gJ2Jhc2VUZXh0J1xuICAgICAgICAgIH0pXG4gICAgICAgICAgY29uc3Qgc3RhcnQgPSBzZWN0aW9uVGV4dFN0YXJ0XG4gICAgICAgICAgY29uc3QgZW5kID0gc2VjdGlvblRleHRTdGFydCArIGxlbmd0aFxuICAgICAgICAgIGNvbnN0IHNlY3Rpb25UZXh0ID0gdGV4dC5zbGljZShzdGFydCwgZW5kKVxuICAgICAgICAgIGNvbnN0IHNwYW4gPSB7XG4gICAgICAgICAgICAgIGlkOiBzcGFuSWQsXG4gICAgICAgICAgICAgIHN0YXJ0LFxuICAgICAgICAgICAgICBsZW5ndGgsXG4gICAgICAgICAgICAgIHRleHQ6IHNlY3Rpb25UZXh0LFxuICAgICAgICAgICAgICBhbm5vdGF0aW9uSWRzLFxuICAgICAgICAgICAgICBnZXQgYW5ub3RhdGlvbnMgKCkge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIGFubm90YXRpb25zLmZpbHRlcihhbm5vdGF0aW9uID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gYW5ub3RhdGlvbklkcy5pbmNsdWRlcyhhbm5vdGF0aW9uLmlkKVxuICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICBzcGFuSWQgPSBzcGFuSWQgKyAxXG4gICAgICAgICAgc2VjdGlvblRleHRTdGFydCA9IGVuZFxuICAgICAgICAgIHJldHVybiBzcGFuXG4gICAgICB9KVxuICAgICAgcmV0dXJuIHNwYW5zXG4gIH1cblxuICBleHBvcnQgZGVmYXVsdCB7XG4gICAgICBuYW1lOiBcIkFubm90YXRlZFRleHRcIixcbiAgICAgIGVtaXRzOiBbIFwic2VsZWN0aW9uXCIgXSxcbiAgICAgIHByb3BzOiB7XG4gICAgICAgICAgdGV4dDogU3RyaW5nLFxuICAgICAgICAgIGFubm90YXRpb25zOiB7XG4gICAgICAgICAgICAgIHR5cGU6IEFycmF5LFxuICAgICAgICAgICAgICBkZWZhdWx0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gW11cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgY2xlYXJTZWxlY3Rpb246IHtcbiAgICAgICAgICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgICAgICAgICAgZGVlZmF1bHQ6IGZhbHNlXG4gICAgICAgICAgfSxcbiAgICAgICAgICBnZXRBbm5vdGF0aW9uQ29sb3I6IHtcbiAgICAgICAgICAgICAgdHlwZTogRnVuY3Rpb24sXG4gICAgICAgICAgICAgIC8qIGVzbGludC1kaXNhYmxlIEB0eXBlc2NyaXB0LWVzbGludC9uby11bnVzZWQtdmFycyAqL1xuICAgICAgICAgICAgICBkZWZhdWx0OiBmdW5jdGlvbiAoYW5ub3RhdGlvbikge1xuICAgICAgICAgICAgICAgICAgLy8gU2hvdWxkIHJldHVybiBhIHN0cmluZyByZXByZXNlbnRhdGlvbiBvZiB0aGUgY29sb3JcbiAgICAgICAgICAgICAgICAgIC8vIElmIG51bGwsIG5vIHN0eWxlIGF0dHJpYnV0ZSB3aWxsIGJlIGdlbmVyYXRlZFxuICAgICAgICAgICAgICAgICAgcmV0dXJuIG51bGxcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgZ2V0QW5ub3RhdGlvbkluZm86IEZ1bmN0aW9uLFxuICAgICAgICAgIHNwYW5FdmVudHM6IHtcbiAgICAgICAgICAgICAgdHlwZTogT2JqZWN0LFxuICAgICAgICAgICAgICBkZWZhdWx0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4ge31cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgZ2V0U3BhbkNsYXNzZXM6IHtcbiAgICAgICAgICAgICAgdHlwZTogRnVuY3Rpb24sXG4gICAgICAgICAgICAgIGRlZmF1bHQ6IGZ1bmN0aW9uIChzcGFuKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gKCkgPT4ge31cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgc3BhbkF0dHJpYnV0ZXM6IHtcbiAgICAgICAgICAgICAgdHlwZTogT2JqZWN0LFxuICAgICAgICAgICAgICBkZWZhdWx0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4ge31cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBjb21wdXRlZDoge1xuICAgICAgICAgIHNwYW5DbGFzc2VzOiB7XG4gICAgICAgICAgICAgIGdldCAoKSB7XG4gICAgICAgICAgICAgICAgICAvLyBHZW5lcmF0ZSBzcGFuIGNsYXNzZXMgZm9yIGVhY2ggc3BhbiBpZCB1c2luZyBnZXRTcGFuQ2xhc3Nlc1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIE9iamVjdC5mcm9tRW50cmllcyh0aGlzLnNwYW5zLm1hcChzcGFuID0+IFsgc3Bhbi5pZCwgdGhpcy5nZXRTcGFuQ2xhc3NlcyhzcGFuKSBdKSlcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgc3BhbnM6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgY29uc3Qgc3BhbnMgPSBidWlsZFNwYW5MaXN0KHRoaXMudGV4dCwgdGhpcy5hbm5vdGF0aW9ucylcbiAgICAgICAgICAgICAgcmV0dXJuIHNwYW5zXG4gICAgICAgICAgfSxcbiAgICAgICAgICBwcmVwcGVkU3BhbkV2ZW50cyAoKSB7XG4gICAgICAgICAgICAgIC8vIEdldCBhbm5vdGF0aW9ucyBhbmQgcGFzcyB0byB0aGUgZXZlbnQgY2FsbGJhY2tcbiAgICAgICAgICAgICAgY29uc3Qgc3BhbkV2ZW50cyA9IHRoaXMuc3BhbkV2ZW50c1xuICAgICAgICAgICAgICBjb25zdCBwcmVwcGVkU3BhbkV2ZW50cyA9IHt9XG4gICAgICAgICAgICAgIE9iamVjdC5rZXlzKHNwYW5FdmVudHMpLmZvckVhY2goKGV2ZW50VHlwZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgY2FsbGJhY2sgPSBzcGFuRXZlbnRzW2V2ZW50VHlwZV1cbiAgICAgICAgICAgICAgICAgIGNvbnN0IG5ld0NhbGxiYWNrID0gKGUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICBjb25zdCBzcGFuSWQgPSB0aGlzLmVsZW1lbnRTcGFuSWQoZS50YXJnZXQpXG4gICAgICAgICAgICAgICAgICAgICAgY29uc3Qgc3BhbiA9IHRoaXMuc3BhbkJ5SWQoc3BhbklkKVxuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGFubm90YXRpb25JZHMgPSBzcGFuLmFubm90YXRpb25JZHNcbiAgICAgICAgICAgICAgICAgICAgICBjb25zdCBhbm5vdGF0aW9ucyA9IHRoaXMuZ2V0QW5ub3RhdGlvbnMoYW5ub3RhdGlvbklkcylcbiAgICAgICAgICAgICAgICAgICAgICBjYWxsYmFjayhlLCBhbm5vdGF0aW9ucylcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIHByZXBwZWRTcGFuRXZlbnRzW2V2ZW50VHlwZV0gPSBuZXdDYWxsYmFja1xuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICByZXR1cm4gcHJlcHBlZFNwYW5FdmVudHNcbiAgICAgICAgICB9XG4gICAgICB9LFxuICAgICAgbWV0aG9kczoge1xuICAgICAgICAgIGVsZW1lbnRTcGFuSWQgKGVsKSB7XG4gICAgICAgICAgICAgIGxldCBzcGFuSWQgPSBlbC5hdHRyaWJ1dGVzW1wiZGF0YS1zcGFuLWlkXCJdLnZhbHVlXG4gICAgICAgICAgICAgIHNwYW5JZCA9IE51bWJlcihzcGFuSWQpXG4gICAgICAgICAgICAgIHJldHVybiBzcGFuSWRcbiAgICAgICAgICB9LFxuICAgICAgICAgIHNwYW5CeUlkIChzcGFuSWQpIHtcbiAgICAgICAgICAgICAgY29uc3Qgc3BhbnMgPSB0aGlzLnNwYW5zLmZpbHRlcigoc3BhbikgPT4ge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIHNwYW4uaWQgPT09IHNwYW5JZFxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBjb25zdCBzcGFuID0gc3BhbnNbMF1cbiAgICAgICAgICAgICAgcmV0dXJuIHNwYW5cbiAgICAgICAgICB9LFxuICAgICAgICAgIGdldEFubm90YXRpb25zIChhbm5vdGF0aW9uSWRzKSB7XG4gICAgICAgICAgICAgIGNvbnN0IGFubm90YXRpb25zID0gdGhpcy5hbm5vdGF0aW9ucy5maWx0ZXIoKGFubm90YXRpb24pID0+IHtcbiAgICAgICAgICAgICAgICAgIHJldHVybiBhbm5vdGF0aW9uSWRzLmluY2x1ZGVzKGFubm90YXRpb24uaWQpXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIHJldHVybiBhbm5vdGF0aW9uc1xuICAgICAgICAgIH0sXG4gICAgICAgICAgZ2V0U3BhblN0eWxlOiBmdW5jdGlvbiAoc3Bhbikge1xuICAgICAgICAgICAgICBjb25zdCBjb2xvciA9IHRoaXMuZ2V0U3BhbkNvbG9yKHNwYW4pXG4gICAgICAgICAgICAgIGlmIChjb2xvcikge1xuICAgICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGNvbG9yXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBnZXRTcGFuQ29sb3I6IGZ1bmN0aW9uIChzcGFuKSB7XG4gICAgICAgICAgICAgIGxldCBjb2xvciA9IG51bGxcbiAgICAgICAgICAgICAgY29uc3QgYW5ub3RhdGlvbklkcyA9IHNwYW4uYW5ub3RhdGlvbklkc1xuICAgICAgICAgICAgICBjb25zdCBhbm5vdGF0aW9ucyA9IHRoaXMuZ2V0QW5ub3RhdGlvbnMoYW5ub3RhdGlvbklkcylcbiAgICAgICAgICAgICAgbGV0IGNvbG9ycyA9IGFubm90YXRpb25zLm1hcCgoYW5ub3RhdGlvbikgPT5cbiAgICAgICAgICAgICAgICAgIHRoaXMuZ2V0QW5ub3RhdGlvbkNvbG9yKGFubm90YXRpb24pXG4gICAgICAgICAgICAgICkuZmlsdGVyKGNvbG9yID0+IGNvbG9yKVxuXG4gICAgICAgICAgICAgIGNvbG9ycyA9IFsuLi5uZXcgU2V0KGNvbG9ycyldXG4gICAgICAgICAgICAgIGlmIChjb2xvcnMubGVuZ3RoID4gMSkge1xuICAgICAgICAgICAgICAgICAgLy8gT3ZlcmxhcHBpbmcgc3BhbnMgLSB1c2UgdGhlIG92ZXJsYXAgY29sb3JcbiAgICAgICAgICAgICAgICAgIGNvbG9yID0gT1ZFUkxBUFBJTkdfQ09MT1JcbiAgICAgICAgICAgICAgfSBlbHNlIGlmIChjb2xvcnMubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICBjb2xvciA9IGNvbG9yc1swXVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIC8vIG51bGwgaWYgbm9uZSBzcGVjaWZpZWRcbiAgICAgICAgICAgICAgcmV0dXJuIGNvbG9yXG4gICAgICAgICAgfSxcbiAgICAgICAgICBnZXRTZWxlY3Rpb246IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgY29uc3Qgc2VsZWN0aW9uID0gZG9jdW1lbnQuZ2V0U2VsZWN0aW9uKClcbiAgICAgICAgICAgICAgaWYgKHNlbGVjdGlvbikge1xuICAgICAgICAgICAgICAgICAgY29uc3QgcmFuZ2UgPSBzZWxlY3Rpb24uZ2V0UmFuZ2VBdCgwKVxuICAgICAgICAgICAgICAgICAgY29uc3QgY29udGFpbmVyID0gcmFuZ2Uuc3RhcnRDb250YWluZXIucGFyZW50RWxlbWVudC5wYXJlbnRFbGVtZW50XG4gICAgICAgICAgICAgICAgICBpZiAoY29udGFpbmVyID09PSB0aGlzLiRyZWZzLnRyYW5zY3JpcHQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAvLyBXZSBhcmUgaW4gdGhlIHRyYW5zY3JpcHQgY29udGFpbmVyLlxuICAgICAgICAgICAgICAgICAgICAgIC8vIHN0YXJ0Q29udGFpbmVyL2VuZENvbnRhaW5lciBzaG91bGQgYmUgdGV4dCBlbGVtZW50IHdob3NlIHBhcmVudCBpcyBhIHNwYW5cbiAgICAgICAgICAgICAgICAgICAgICBjb25zdCBiZWdpbiA9IE51bWJlcihyYW5nZS5zdGFydENvbnRhaW5lci5wYXJlbnRFbGVtZW50LmRhdGFzZXQudGV4dE9mZnNldCkgKyByYW5nZS5zdGFydE9mZnNldFxuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGVuZCA9IE51bWJlcihyYW5nZS5lbmRDb250YWluZXIucGFyZW50RWxlbWVudC5kYXRhc2V0LnRleHRPZmZzZXQpICsgcmFuZ2UuZW5kT2Zmc2V0XG4gICAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuY2xlYXJTZWxlY3Rpb24pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2VsZWN0aW9uLnJlbW92ZUFsbFJhbmdlcygpXG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIGJlZ2luLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBlbmQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ6IHRoaXMudGV4dC5zbGljZShiZWdpbiwgZW5kKVxuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgICAgIH0sXG4gICAgICAgICAgZW1pdFNlbGVjdGlvbjogZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICBjb25zdCB0ZXh0U2VsZWN0aW9uID0gdGhpcy5nZXRTZWxlY3Rpb24oKVxuICAgICAgICAgICAgICBpZiAodGV4dFNlbGVjdGlvbiAmJiB0ZXh0U2VsZWN0aW9uLmJlZ2luICE9PSB0ZXh0U2VsZWN0aW9uLmVuZCkge1xuICAgICAgICAgICAgICAgICAgdGhpcy4kZW1pdChcInNlbGVjdGlvblwiLCB0ZXh0U2VsZWN0aW9uKVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgfVxuICB9XG48L3NjcmlwdD5cbjxzdHlsZSBzY29wZWQ+XG4gIC50cmFuc2NyaXB0IHtcbiAgICB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7XG4gIH1cbiAgLmNhdGVnb3J5MSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1hbm5vdGF0aW9uLWNvbG9yLXJlZCk7XG4gIH1cbiAgLmNhdGVnb3J5MiB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1hbm5vdGF0aW9uLWNvbG9yLWJsdWUpO1xuICB9XG4gIC5jYXRlZ29yeTMge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci15ZWxsb3cpO1xuICB9XG4gIC5jYXRlZ29yeTQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1ncmVlbik7XG4gIH1cbiAgLmNhdGVnb3J5MS5jYXRlZ29yeTIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLmNhdGVnb3J5MS5jYXRlZ29yeTMge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLmNhdGVnb3J5MS5jYXRlZ29yeTQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLmNhdGVnb3J5Mi5jYXRlZ29yeTMge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLmNhdGVnb3J5Mi5jYXRlZ29yeTQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLmNhdGVnb3J5My5jYXRlZ29yeTQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYW5ub3RhdGlvbi1jb2xvci1taXhlZCk7XG4gIH1cbiAgLyogRm9yIHVuZGVmaW5lZCBjYXRlZ29yaWVzICovXG4gIC5jYXRlZ29yeTkge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2I4NzRjMTtcbiAgfVxuICAuZGVzY3JpcHRlbSB7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTtcbiAgfVxuICAuZGVzY3JpcHRlbS5kZXNjcmlwdGVtcyB7XG4gICAgICB0ZXh0LWRlY29yYXRpb24tc3R5bGU6IGRvdWJsZTtcbiAgfVxuICAuZXh0cmFjdEhpZ2hsaWdodCB7XG4gICAgICBmb250LXdlaWdodDogYm9sZDtcbiAgfVxuICAuZXh0cmFjdE9yaWdpbmFsIHtcbiAgICAgIHRleHQtZGVjb3JhdGlvbjogdW5kZXJsaW5lO1xuICB9XG4gIC5oaWdobGlnaHRlZCxcbiAgLmRlc2NyaXB0ZW0uaGlnaGxpZ2h0ZWQsXG4gIC5jYXRlZ29yeTEuaGlnaGxpZ2h0ZWQsXG4gIC5jYXRlZ29yeTIuaGlnaGxpZ2h0ZWQsXG4gIC5jYXRlZ29yeTMuaGlnaGxpZ2h0ZWQsXG4gIC5jYXRlZ29yeTQuaGlnaGxpZ2h0ZWQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taGlnaGxpZ2h0ZWQtY29sb3IpICFpbXBvcnRhbnQ7XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJkZXNjcmlwdGVtLW1vZGlmaWNhdGlvblwiXG4gICAgICAgdi1pZj1cIm1vZGVsXCI+XG4gICAgPHAgY2xhc3M9XCJuby1tYXJnaW4gbm8tcGFkZGluZ1wiPlRvIG1vZGlmeSB0aGUgZGVzY3JpcHRlbSwgc2VsZWN0IHRoZSBuZXcgdGV4dCBhbmQgdmFsaWRhdGUuPC9wPlxuICAgIDxwIGNsYXNzPVwidGV4dC1pdGFsaWMgbm8tbWFyZ2luIG5vLXBhZGRpbmdcIj5UaGUgPHU+b3JpZ2luYWwgZGVzY3JpcHRlbTwvdT4gaXMgdW5kZXJsaW5lZCwgdGhlIDxiPm5ldyBzZWxlY3Rpb248L2I+IGlzIGJvbGQuPC9wPlxuICAgIDxBbm5vdGF0ZWRUZXh0XG4gICAgICBjbGFzcz1cInRleHRBbm5vdGF0aW9uQ29tcG9uZW50XCJcbiAgICAgIDp0ZXh0PVwiY29udGV4dFRleHRcIlxuICAgICAgOmFubm90YXRpb25zPVwiYW5ub3RhdGlvbnNcIlxuICAgICAgOmdldFNwYW5DbGFzc2VzPVwiZ2V0U3BhbkNsYXNzZXNcIlxuICAgICAgY2xlYXJTZWxlY3Rpb25cbiAgICAgIEBzZWxlY3Rpb249XCJ0ZXh0U2VsZWN0aW9uXCJcbiAgICAgIC8+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cblxuICBpbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IEFubm90YXRlZFRleHQgZnJvbSAnLi9Bbm5vdGF0ZWRUZXh0LnZ1ZSdcbiAgaW1wb3J0IHR5cGUgeyBUZXh0U2VsZWN0aW9uIH0gZnJvbSAnLi91dGlsJ1xuICBpbXBvcnQgeyBjbGFtcCB9IGZyb20gJy4vdXRpbCdcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgY29uc3QgbW9kZWwgPSBkZWZpbmVNb2RlbDxUZXh0U2VsZWN0aW9uPigpXG5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICBpbml0aWFsOiB7IHR5cGU6IE9iamVjdCB9XG4gIH0pXG5cbiAgY29uc3QgaW50ZXJ2aWV3ID0gY29tcHV0ZWQoKCkgPT4gbW9kZWwudmFsdWUgPyBzdG9yZS5nZXRJbnRlcnZpZXcobW9kZWwudmFsdWUuaW50ZXJ2aWV3SWQpIDogbnVsbClcblxuICBjb25zdCBjb250ZXh0VGV4dCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGlmIChpbnRlcnZpZXcudmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gaW50ZXJ2aWV3LnZhbHVlLnRleHRcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIFwiXCJcbiAgICAgIH1cbiAgfSlcblxuICBmdW5jdGlvbiBnZXRTcGFuQ2xhc3NlcyAoc3BhbjogYW55KSB7XG4gICAgICBjb25zdCBjbGFzc2VzID0gc3Bhbi5hbm5vdGF0aW9ucy5tYXAoKGE6IGFueSkgPT4gYS5jbGFzcylcbiAgICAgIHJldHVybiBbIC4uLm5ldyBTZXQoY2xhc3NlcykgXS5qb2luKFwiIFwiKVxuICB9XG5cbiAgY29uc3QgaW5pdGlhbExlbmd0aCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGlmIChwcm9wcy5pbml0aWFsKSB7XG4gICAgICAgICAgcmV0dXJuIHByb3BzLmluaXRpYWwuZW5kSW5kZXggLSBwcm9wcy5pbml0aWFsLnN0YXJ0SW5kZXhcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIDBcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBhbm5vdGF0aW9ucyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIC8vIFJldHVybiAzIGFubm90YXRpb25zOlxuICAgICAgLy8gLSBoaWdobGlnaHRlZCBvbmUgKGRlc2NyaXB0ZW0pXG4gICAgICAvLyAtIGhpZGRlbiBzdGFydFxuICAgICAgLy8gLSBoaWRkZW4gZW5kXG4gICAgICBjb25zdCBvdXQgPSBbXVxuICAgICAgaWYgKG1vZGVsLnZhbHVlICYmIHByb3BzLmluaXRpYWwpIHtcbiAgICAgICAgICBjb25zdCBpbnRlcnZpZXdJZCA9IG1vZGVsLnZhbHVlLmludGVydmlld0lkXG4gICAgICAgICAgY29uc3QgbWF4SW5kZXggPSBpbnRlcnZpZXcudmFsdWU/LnRleHQubGVuZ3RoID8/IDBcbiAgICAgICAgICBjb25zdCBsZW5ndGggPSBtb2RlbC52YWx1ZS5lbmRJbmRleCAtIG1vZGVsLnZhbHVlLnN0YXJ0SW5kZXhcbiAgICAgICAgICBjb25zdCBleHRyYWN0U3RhcnQgPSBjbGFtcChwcm9wcy5pbml0aWFsLnN0YXJ0SW5kZXggLSBpbml0aWFsTGVuZ3RoLnZhbHVlIC0gMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAwLCBtYXhJbmRleClcbiAgICAgICAgICBjb25zdCBleHRyYWN0RW5kID0gY2xhbXAocHJvcHMuaW5pdGlhbC5lbmRJbmRleCArIGluaXRpYWxMZW5ndGgudmFsdWUgKyAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAwLCBtYXhJbmRleClcbiAgICAgICAgICBpZiAoZXh0cmFjdFN0YXJ0KSB7XG4gICAgICAgICAgICAgIG91dC5wdXNoKHtcbiAgICAgICAgICAgICAgICAgIGludGVydmlld0lkLFxuICAgICAgICAgICAgICAgICAgaWQ6ICdoaWRkZW5fc3RhcnQnLFxuICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICBsZW5ndGg6IGV4dHJhY3RTdGFydCxcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiAnaGlkZGVuIGV4dHJhY3RTdGFydCdcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICB9XG4gICAgICAgICAgb3V0LnB1c2goe1xuICAgICAgICAgICAgICBpbnRlcnZpZXdJZCxcbiAgICAgICAgICAgICAgaWQ6ICdjdXJyZW50X2V4dHJhY3QnLFxuICAgICAgICAgICAgICBzdGFydDogcHJvcHMuaW5pdGlhbC5zdGFydEluZGV4LFxuICAgICAgICAgICAgICBsZW5ndGg6IHByb3BzLmluaXRpYWwuZW5kSW5kZXggLSBwcm9wcy5pbml0aWFsLnN0YXJ0SW5kZXgsXG4gICAgICAgICAgICAgIGNsYXNzOiAnZXh0cmFjdE9yaWdpbmFsJ1xuICAgICAgICAgIH0pXG4gICAgICAgICAgb3V0LnB1c2goe1xuICAgICAgICAgICAgICBpbnRlcnZpZXdJZCxcbiAgICAgICAgICAgICAgaWQ6ICduZXdfc2VsZWN0aW9uJyxcbiAgICAgICAgICAgICAgc3RhcnQ6IG1vZGVsLnZhbHVlLnN0YXJ0SW5kZXgsXG4gICAgICAgICAgICAgIGxlbmd0aCxcbiAgICAgICAgICAgICAgY2xhc3M6ICdleHRyYWN0SGlnaGxpZ2h0J1xuICAgICAgICAgIH0pXG4gICAgICAgICAgaWYgKGV4dHJhY3RFbmQgPCBtYXhJbmRleCkge1xuICAgICAgICAgICAgICBvdXQucHVzaCh7XG4gICAgICAgICAgICAgICAgICBpbnRlcnZpZXdJZCxcbiAgICAgICAgICAgICAgICAgIGlkOiAnaGlkZGVuX2VuZCcsXG4gICAgICAgICAgICAgICAgICBzdGFydDogZXh0cmFjdEVuZCxcbiAgICAgICAgICAgICAgICAgIGxlbmd0aDogbWF4SW5kZXggLSBleHRyYWN0RW5kLFxuICAgICAgICAgICAgICAgICAgY2xhc3M6ICdoaWRkZW4gZXh0cmFjdEVuZCdcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gb3V0XG4gIH0pXG5cbiAgZnVuY3Rpb24gdGV4dFNlbGVjdGlvbiAoZGF0YTogYW55KSB7XG4gICAgICBpZiAobW9kZWwudmFsdWUpIHtcbiAgICAgICAgICBtb2RlbC52YWx1ZS5zdGFydEluZGV4ID0gZGF0YS5iZWdpblxuICAgICAgICAgIG1vZGVsLnZhbHVlLmVuZEluZGV4ID0gZGF0YS5lbmRcbiAgICAgIH1cbiAgfVxuXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLnRleHRBbm5vdGF0aW9uQ29tcG9uZW50IHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCBibGFjaztcbiAgfVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImRlc2NyaXB0ZW1cIlxuICAgICAgIHYtaWY9XCJkZXNjcmlwdGVtXCJcbiAgICAgICA6ZGF0YS1kZXNjcmlwdGVtPVwiZGVzY3JpcHRlbS5pZFwiXG4gICAgICAgOnRpdGxlPVwiZGVzY3JpcHRlbS50ZXh0XCI+XG4gICAgPERyYWdFbGVtZW50XG4gICAgICB0eXBlPVwiZGVzY3JpcHRlbVwiXG4gICAgICBjbGFzcz1cImRlc2NyaXB0ZW0taGVhZGVyXCJcbiAgICAgIDpkYXRhPVwiZGVzY3JpcHRlbUlkXCI+XG4gICAgICA8cS1pY29uXG4gICAgICAgIHJlZj1cImhhbmRsZVwiXG4gICAgICAgIGNsYXNzPVwiZGVzY3JpcHRlbS1oYW5kbGVcIlxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBAY2xpY2subWV0YT1cImRlYnVnXCJcbiAgICAgICAgQGNsaWNrPVwic2V0SGlnaGxpZ2h0ZWRcIlxuICAgICAgICBuYW1lPVwibWRpLWZvcm1hdC1xdW90ZS1jbG9zZS1vdXRsaW5lXCI+PC9xLWljb24+XG4gICAgICA8c3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJkZXNjcmlwdGVtLWxhYmVsXCI+e3sgZGVzY3JpcHRlbS50ZXh0IH19PC9zcGFuPlxuICAgICAgICA8cS1wb3B1cC1lZGl0IHRpdGxlPVwiU2VsZWN0IHRoZSBhcHByb3ByaWF0ZSB0ZXh0IGZyYWdtZW50XCJcbiAgICAgICAgICAgICAgICAgICAgICB2LWlmPVwiIWlzUmVhZG9ubHlcIlxuICAgICAgICAgICAgICAgICAgICAgIGJ1dHRvbnNcbiAgICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZGVzY3JpcHRlbUpzb25cIlxuICAgICAgICAgICAgICAgICAgICAgIHYtc2xvdD1cInNjb3BlXCI+XG4gICAgICAgICAgPERlc2NyaXB0ZW1Nb2RpZmljYXRpb25EaWFsb2dcbiAgICAgICAgICAgIHYtbW9kZWw9XCJzY29wZS52YWx1ZVwiXG4gICAgICAgICAgICA6aW5pdGlhbD1cInNjb3BlLmluaXRpYWxWYWx1ZVwiXG4gICAgICAgICAgICAvPlxuICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgIDwvc3Bhbj5cbiAgICAgIDxxLXNwYWNlIC8+XG4gICAgICA8ZGl2IHYtaWY9XCJ3aXRoQ29udGV4dFwiXG4gICAgICAgICAgIGNsYXNzPVwiZGVzY3JpcHRlbS1jb250ZXh0XCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY29udGV4dC1pdGVtXCJcbiAgICAgICAgICAgICAgdi1pZj1cImNvbnRleHQuc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnlcIj5cbiAgICAgICAgICA8cS1pY29uXG4gICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1zLWJveC1vdXRsaW5lXCI+PC9xLWljb24+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByb3BlcnR5LW5hbWVcIj57eyBjb250ZXh0LnNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5Lm5hbWUgfX08L2Rpdj5cbiAgICAgICAgPC9zcGFuPlxuICAgICAgICA8c3BhblxuICAgICAgICAgIGNsYXNzPVwiY29udGV4dC1pdGVtXCJcbiAgICAgICAgICBAY2xpY2suc3RvcD1cImp1bXBUb01vbWVudChjb250ZXh0Lm1vbWVudC5pZClcIlxuICAgICAgICAgIHYtaWY9XCJjb250ZXh0Lm1vbWVudFwiPlxuICAgICAgICAgIDxxLWljb25cbiAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICBuYW1lPVwibWRpLWFscGhhLWQtYm94LW91dGxpbmVcIj48L3EtaWNvbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vbWVudC1uYW1lXCI+e3sgY29udGV4dC5tb21lbnQubmFtZSB9fTwvc3Bhbj5cbiAgICAgICAgPC9zcGFuPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgdi1pZj1cIndpdGhNZW51XCJcbiAgICAgICAgICAgY2xhc3M9XCJkZXNjcmlwdGVtLW1lbnVcIj5cbiAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgPEVsZW1lbnRNZW51XG4gICAgICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiIC8+XG4gICAgICA8L2Rpdj5cblxuICAgIDwvRHJhZ0VsZW1lbnQ+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cblxuICBpbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcbiAgaW1wb3J0IHsgc3RvcmVUb1JlZnMgfSBmcm9tICdwaW5pYSdcbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuICBpbXBvcnQgRGVzY3JpcHRlbU1vZGlmaWNhdGlvbkRpYWxvZyBmcm9tICcuL0Rlc2NyaXB0ZW1Nb2RpZmljYXRpb25EaWFsb2cudnVlJ1xuICBpbXBvcnQgRHJhZ0VsZW1lbnQgZnJvbSAnLi9EcmFnRWxlbWVudC52dWUnXG4gIGltcG9ydCBFbGVtZW50TWVudSBmcm9tICcuL0VsZW1lbnRNZW51LnZ1ZSdcbiAgaW1wb3J0IE1vbWVudCBmcm9tICdzdG9yZXMvbW9kZWxzL21vbWVudCdcbiAgaW1wb3J0IFNwZWNpZmljU3luY2hyb25pY0NhdGVnb3J5IGZyb20gJ3N0b3Jlcy9tb2RlbHMvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuICBjb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICBkZXNjcmlwdGVtSWQ6IHsgdHlwZTogU3RyaW5nLCBkZWZhdWx0OiBcIlwiIH0sXG4gICAgICB3aXRoQ29udGV4dDogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiBmYWxzZSB9LFxuICAgICAgd2l0aE1lbnU6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogdHJ1ZSB9LFxuICAgICAgaXNSZWFkb25seTogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiBmYWxzZSB9XG4gIH0pXG5cbiAgY29uc3QgZGVzY3JpcHRlbSA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldERlc2NyaXB0ZW0ocHJvcHMuZGVzY3JpcHRlbUlkKSlcblxuICBjb25zdCB7XG4gICAgICBoaWdobGlnaHRlZERlc2NyaXB0ZW1JZFxuICB9ID0gc3RvcmVUb1JlZnMoaXN0b3JlKVxuXG4gIGZ1bmN0aW9uIGRlYnVnICgpIHtcbiAgICAgICh3aW5kb3cgYXMgYW55KS5kZXNjcmlwdGVtID0gZGVzY3JpcHRlbS52YWx1ZVxuICAgICAgY29uc29sZS5sb2coXCJEZXNjcmlwdGVtXCIsIGRlc2NyaXB0ZW0udmFsdWU/LnRvSlNPTigpKVxuICB9XG5cbiAgZnVuY3Rpb24gc2V0SGlnaGxpZ2h0ZWQgKCkge1xuICAgICAgaWYgKGhpZ2hsaWdodGVkRGVzY3JpcHRlbUlkLnZhbHVlID09PSBwcm9wcy5kZXNjcmlwdGVtSWQpIHtcbiAgICAgICAgICBoaWdobGlnaHRlZERlc2NyaXB0ZW1JZC52YWx1ZSA9IFwiXCJcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaGlnaGxpZ2h0ZWREZXNjcmlwdGVtSWQudmFsdWUgPSBwcm9wcy5kZXNjcmlwdGVtSWRcbiAgICAgIH1cbiAgfVxuXG4gIHR5cGUgQ29udGV4dCA9IHtcbiAgICAgIG1vbWVudD86IE1vbWVudCxcbiAgICAgIHNwZWNpZmljc3luY2hyb25pY2NhdGVnb3J5PzogU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnksXG5cbiAgfVxuXG4gIC8vIGNvbnRleHQgaXMgYW4gb2JqZWN0IHdpdGggb3B0aW9uYWwgbW9tZW50IC8gc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnkgdmFsdWVzXG4gIGNvbnN0IGNvbnRleHQgPSBjb21wdXRlZCgoKTogQ29udGV4dCA9PiB7XG4gICAgICBpZiAoZGVzY3JpcHRlbS52YWx1ZSAmJiBkZXNjcmlwdGVtLnZhbHVlLmp1c3RpZmljYXRpb24pIHtcbiAgICAgICAgICBjb25zdCBwYXJlbnQgPSBzdG9yZS5nZXRKdXN0aWZpY2F0aW9uUGFyZW50KGRlc2NyaXB0ZW0udmFsdWUuanVzdGlmaWNhdGlvbi5wYXJlbnRJZClcbiAgICAgICAgICAvLyBNb21lbnQ6ICR7bW9tZW50Lm5hbWV9XG4gICAgICAgICAgLy8gQ2F0ZWdvcnk6ICR7Y2F0ZWdvcnkubW9tZW50Lm5hbWV9IHwgJHtjYXRlZ29yeS5uYW1lfVxuICAgICAgICAgIC8vIFByb3BlcnR5OiAke3Byb3BlcnR5LmNhdGVnb3J5aW5zdGFuY2UubW9tZW50Lm5hbWV9IHwgJHtwcm9wZXJ0eS5jYXRlZ29yeWluc3RhbmNlLm5hbWV9IHwgJHtwcm9wZXJ0eS5uYW1lfTogJHtwcm9wZXJ0eS52YWx1ZX1cbiAgICAgICAgICBpZiAocGFyZW50KSB7XG4gICAgICAgICAgICAgIHJldHVybiBwYXJlbnQuYXNDb250ZXh0XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHsgfVxuICAgICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIHsgfVxuICAgICAgfVxuICB9KVxuXG4gIGNvbnN0IGRlc2NyaXB0ZW1Kc29uID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0OiAoKSA9PiBkZXNjcmlwdGVtLnZhbHVlPy50b0pTT04oKSA/PyB7fSxcbiAgICAgIHNldDogKHZhbHVlKSA9PiB7XG4gICAgICAgICAgc3RvcmUudXBkYXRlRGVzY3JpcHRlbShwcm9wcy5kZXNjcmlwdGVtSWQsIHtcbiAgICAgICAgICAgICAgc3RhcnRJbmRleDogdmFsdWUuc3RhcnRJbmRleCxcbiAgICAgICAgICAgICAgZW5kSW5kZXg6IHZhbHVlLmVuZEluZGV4XG4gICAgICAgICAgfSlcbiAgICAgIH1cbiAgfSlcblxuICBmdW5jdGlvbiBqdW1wVG9Nb21lbnQgKGlkZW50aWZpZXI6IHN0cmluZykge1xuICAgICAgaXN0b3JlLnNldEhpZ2hsaWdodGVkTW9tZW50SWQoaWRlbnRpZmllcilcbiAgfVxuXG4gIGltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwudHMnXG5cbiAgY29uc3QgbWVudUFjdGlvbnM6IE5hbWVkQWN0aW9uW10gPSBbXG4gICAgICBbIFwiRHVwbGljYXRlXCIsICgpID0+IHN0b3JlLmR1cGxpY2F0ZURlc2NyaXB0ZW0ocHJvcHMuZGVzY3JpcHRlbUlkKSBdLFxuICAgICAgWyBcIkRlbGV0ZVwiLCAoKSA9PiBzdG9yZS5kZWxldGVEZXNjcmlwdGVtKHByb3BzLmRlc2NyaXB0ZW1JZCkgXVxuICBdXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLmRlc2NyaXB0ZW0ge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgICBoZWlnaHQ6IDEuMmVtO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgfVxuICAuZGVzY3JpcHRlbS1oZWFkZXIge1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24tY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgfVxuICAuZGVzY3JpcHRlbS1sYWJlbCB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBtYXgtd2lkdGg6IHZhcigtLXN5bmNocm9uaWMtY2F0ZWdvcnktZGVzY3JpcHRlbS13aWR0aCk7XG4gICAgICBoZWlnaHQ6IDEuMmVtO1xuICAgICAgZm9udC1zdHlsZTogaXRhbGljO1xuICB9XG4gIC5kZXNjcmlwdGVtLWhhbmRsZSB7XG4gICAgICBvcGFjaXR5OiAuNTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuZGVzY3JpcHRlbS1oYW5kbGU6aG92ZXIge1xuICAgICAgb3BhY2l0eTogLjc7XG4gIH1cbiAgLmRlc2NyaXB0ZW0tY29udGV4dCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgfVxuICAuY29udGV4dC1pdGVtIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgZm9udC1zaXplOiB4LXNtYWxsO1xuICB9XG4gIC5jb250ZXh0LWl0ZW0gKyAuY29udGV4dC1pdGVtIHtcbiAgICAgIGJvcmRlci1sZWZ0OiAxcHggc29saWQgYmxhY2s7XG4gICAgICBwYWRkaW5nOiAwIDRweDtcbiAgfVxuICAuZGVzY3JpcHRlbS1tZW51IHtcbiAgICAgIG9wYWNpdHk6IDA7XG4gIH1cbiAgLmRlc2NyaXB0ZW0taGVhZGVyOmhvdmVyIC5kZXNjcmlwdGVtLW1lbnUge1xuICAgICAgb3BhY2l0eTogMTtcbiAgfVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImp1c3RpZmljYXRpb25cIlxuICAgICAgIHYtaWY9XCJqdXN0aWZpY2F0aW9uSWRcIlxuICAgICAgIDpkYXRhLWp1c3RpZmljYXRpb249XCJqdXN0aWZpY2F0aW9uSWRcIj5cbiAgICA8ZGl2IGNsYXNzPVwianVzdGlmaWNhdGlvbi1tZXRhZGF0YVwiPlxuICAgICAgPHNwYW4gY2xhc3M9XCJqdXN0aWZpY2F0aW9uLW5hbWVcIj57eyBqdXN0aWZpY2F0aW9uPy5uYW1lIH19PC9zcGFuPlxuICAgIDwvZGl2PlxuICAgIDx1bCBjbGFzcz1cImp1c3RpZmljYXRpb24tZGVzY3JpcHRlbXNcIj5cbiAgICAgIDxsaSB2LWZvcj1cImRlc2NyaXB0ZW0gaW4ganVzdGlmaWNhdGlvbj8uZGVzY3JpcHRlbXNcIiA6a2V5PVwiZGVzY3JpcHRlbS5pZFwiPlxuICAgICAgICA8RGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uIDpkZXNjcmlwdGVtSWQ9XCJkZXNjcmlwdGVtLmlkXCI+XG4gICAgICAgIDwvRGVzY3JpcHRlbVJlcHJlc2VudGF0aW9uPlxuICAgICAgPC9saT5cbiAgICA8L3VsPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IERlc2NyaXB0ZW1SZXByZXNlbnRhdGlvbiBmcm9tICcuL0Rlc2NyaXB0ZW1SZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCBwcm9wcyA9IGRlZmluZVByb3BzKHtcbiAgICAgIGp1c3RpZmljYXRpb25JZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuICBjb25zdCBqdXN0aWZpY2F0aW9uID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0SnVzdGlmaWNhdGlvbihwcm9wcy5qdXN0aWZpY2F0aW9uSWQpKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gIC5qdXN0aWZpY2F0aW9uLWRlc2NyaXB0ZW1zIHtcbiAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBtYXJnaW46IDA7XG4gICAgcGFkZGluZy1sZWZ0OiA4cHg7XG4gICAgd2lkdGg6IGNhbGModmFyKC0tc3luY2hyb25pYy1jYXRlZ29yeS1kZXNjcmlwdGVtLXdpZHRoKSArIDUwcHgpO1xuICB9XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbInNwYW4iLCJjb2xvciIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfRnJhZ21lbnQiLCJfcmVuZGVyTGlzdCIsIl9vcGVuQmxvY2siLCJfbWVyZ2VQcm9wcyIsIl90b0hhbmRsZXJzIiwiX3RvRGlzcGxheVN0cmluZyIsIl9ob2lzdGVkXzEiLCJfcmVuZGVyU2xvdCIsIl91c2VNb2RlbCIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfY3JlYXRlVGV4dFZOb2RlIiwiX2NyZWF0ZVZOb2RlIiwiX2hvaXN0ZWRfMiIsIl93aXRoTW9kaWZpZXJzIiwiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfaG9pc3RlZF8zIiwiX2hvaXN0ZWRfNCIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7Ozs7OztBQXNCRSxNQUFNLG9CQUFvQjtBQWtCMUIsTUFBTSxlQUFlLENBQUMsS0FBSyxRQUFRO0FBQy9CLFFBQU0sSUFBSSxJQUFJO0FBQ2QsV0FBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDeEIsUUFBSSxPQUFPLElBQUksQ0FBQyxHQUFHO0FBQ2YsVUFBSSxPQUFPLEdBQUcsR0FBRyxHQUFHO0FBQ3BCLGFBQU87QUFBQSxJQUNYO0FBQUEsRUFDSjtBQUNBLE1BQUksS0FBSyxHQUFHO0FBQ1osU0FBTztBQUNYO0FBRUEsTUFBTSxVQUFVLENBQUMsV0FBVztBQUN4QixRQUFNLFFBQVE7QUFDZCxRQUFNLE9BQU87QUFFYixNQUFJLEdBQUc7QUFFUCxRQUFNLFVBQVUsQ0FBQTtBQUNoQixRQUFNLE1BQU0sQ0FBQTtBQUNaLFFBQU0sUUFBUSxDQUFBO0FBRWQsTUFBSSxPQUFPO0FBQ1gsT0FBSyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDcEIsVUFBTSxRQUFRLE9BQU8sQ0FBQztBQUV0QixVQUFNLFNBQVMsYUFBYSxTQUFTLE1BQU0sQ0FBQyxDQUFDO0FBQzdDLFFBQUksT0FBTyxRQUFRLEdBQUcsTUFBTSxDQUFDLENBQUM7QUFDOUIsVUFBTSxPQUFPLFFBQVEsR0FBRyxLQUFLO0FBRTdCLFVBQU0sT0FBTyxhQUFhLFNBQVMsTUFBTSxDQUFDLElBQUksTUFBTSxDQUFDLENBQUM7QUFDdEQsUUFBSSxPQUFPLE1BQU0sR0FBRyxNQUFNLENBQUMsQ0FBQztBQUM1QixVQUFNLE9BQU8sTUFBTSxHQUFHLElBQUk7QUFBQSxFQUM5QjtBQUVBLFFBQU0sNEJBQVksSUFBQTtBQUNsQixRQUFNLElBQUksSUFBSSxDQUFDLEdBQUcsSUFBSTtBQUV0QixNQUFJLElBQUk7QUFDUixZQUFVLFdBQVk7QUFDbEIsU0FBSyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDcEIsWUFBTSxRQUFRLFFBQVEsQ0FBQztBQUN2QixZQUFNLFlBQVksUUFBUSxJQUFJLENBQUM7QUFFL0IsVUFBSSxRQUFRLFdBQVc7QUFDbkIsY0FBTTtBQUFBLFVBQ0YsUUFBUTtBQUFBLFVBQ1IsTUFBTSxLQUFLLE1BQU0sS0FBQSxDQUFNO0FBQUEsUUFBQTtBQUFBLE1BRS9CO0FBQ0EsVUFBSSxNQUFNLENBQUMsTUFBTSxPQUFPO0FBQ3BCLGNBQU0sSUFBSSxJQUFJLENBQUMsR0FBRyxJQUFJO0FBQUEsTUFDMUIsT0FBTztBQUNILGNBQU0sT0FBTyxJQUFJLENBQUMsQ0FBQztBQUFBLE1BQ3ZCO0FBQUEsSUFDSjtBQUFBLEVBQ0o7QUFFQSxTQUFPLEVBQUUsQ0FBQyxPQUFPLFFBQVEsR0FBRyxTQUFBO0FBQ2hDO0FBdUJBLE1BQU0sZ0JBQWdCLENBQUMsTUFBTSxnQkFBZ0I7QUFFekMsTUFBSSxTQUFTLENBQUE7QUFDYixRQUFNLFlBQVksQ0FBQyxZQUFZLEdBQUcsS0FBSyxNQUFNO0FBQzdDLFNBQU8sS0FBSyxTQUFTO0FBQ3JCLFFBQU0sbUJBQW1CLFlBQVksSUFBSSxDQUFBLGVBQWM7QUFDbkQsV0FBTyxDQUFDLFdBQVcsSUFBSSxXQUFXLE9BQU8sV0FBVyxNQUFNO0FBQUEsRUFDOUQsQ0FBQztBQUNELFdBQVMsT0FBTyxPQUFPLGdCQUFnQjtBQUV2QyxRQUFNLFdBQVcsTUFBTSxLQUFLLFFBQVEsTUFBTSxDQUFDO0FBRTNDLE1BQUksbUJBQW1CO0FBQ3ZCLE1BQUksU0FBUztBQUNiLFFBQU0sUUFBUSxTQUFTLElBQUksQ0FBQSxZQUFXO0FBQ2xDLFVBQU0sU0FBUyxPQUFPLFFBQVEsQ0FBQyxDQUFDO0FBQ2hDLFFBQUksZ0JBQWdCLFFBQVEsQ0FBQztBQUM3QixvQkFBZ0IsY0FBYyxPQUFPLENBQUEsaUJBQWdCO0FBQ2pELGFBQU8saUJBQWlCO0FBQUEsSUFDNUIsQ0FBQztBQUNELFVBQU0sUUFBUTtBQUNkLFVBQU0sTUFBTSxtQkFBbUI7QUFDL0IsVUFBTSxjQUFjLEtBQUssTUFBTSxPQUFPLEdBQUc7QUFDekMsVUFBTSxPQUFPO0FBQUEsTUFDVCxJQUFJO0FBQUEsTUFDSjtBQUFBLE1BQ0E7QUFBQSxNQUNBLE1BQU07QUFBQSxNQUNOO0FBQUEsTUFDQSxJQUFJLGNBQWU7QUFDZixlQUFPLFlBQVksT0FBTyxDQUFBLGVBQWM7QUFDcEMsaUJBQU8sY0FBYyxTQUFTLFdBQVcsRUFBRTtBQUFBLFFBQy9DLENBQUM7QUFBQSxNQUNMO0FBQUEsSUFBQTtBQUVKLGFBQVMsU0FBUztBQUNsQix1QkFBbUI7QUFDbkIsV0FBTztBQUFBLEVBQ1gsQ0FBQztBQUNELFNBQU87QUFDWDtBQUVBLE1BQUEsY0FBZTtBQUFBLEVBQ1gsTUFBTTtBQUFBLEVBQ04sT0FBTyxDQUFFLFdBQVk7QUFBQSxFQUNyQixPQUFPO0FBQUEsSUFDSCxNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsTUFDVCxNQUFNO0FBQUEsTUFDTixTQUFTLFdBQVk7QUFDakIsZUFBTyxDQUFBO0FBQUEsTUFDWDtBQUFBLElBQUE7QUFBQSxJQUVKLGdCQUFnQjtBQUFBLE1BQ1osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLElBQUE7QUFBQSxJQUVkLG9CQUFvQjtBQUFBLE1BQ2hCLE1BQU07QUFBQTtBQUFBLE1BRU4sU0FBUyxTQUFVLFlBQVk7QUFHM0IsZUFBTztBQUFBLE1BQ1g7QUFBQSxJQUFBO0FBQUEsSUFFSixtQkFBbUI7QUFBQSxJQUNuQixZQUFZO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixTQUFTLFdBQVk7QUFDakIsZUFBTyxDQUFBO0FBQUEsTUFDWDtBQUFBLElBQUE7QUFBQSxJQUVKLGdCQUFnQjtBQUFBLE1BQ1osTUFBTTtBQUFBLE1BQ04sU0FBUyxTQUFVLE1BQU07QUFDckIsZUFBTyxNQUFNO0FBQUEsUUFBQztBQUFBLE1BQ2xCO0FBQUEsSUFBQTtBQUFBLElBRUosZ0JBQWdCO0FBQUEsTUFDWixNQUFNO0FBQUEsTUFDTixTQUFTLFdBQVk7QUFDakIsZUFBTyxDQUFBO0FBQUEsTUFDWDtBQUFBLElBQUE7QUFBQSxFQUNKO0FBQUEsRUFFSixVQUFVO0FBQUEsSUFDTixhQUFhO0FBQUEsTUFDVCxNQUFPO0FBRUgsZUFBTyxPQUFPLFlBQVksS0FBSyxNQUFNLElBQUksQ0FBQSxTQUFRLENBQUUsS0FBSyxJQUFJLEtBQUssZUFBZSxJQUFJLENBQUUsQ0FBQyxDQUFDO0FBQUEsTUFDNUY7QUFBQSxJQUFBO0FBQUEsSUFFSixPQUFPLFdBQVk7QUFDZixZQUFNLFFBQVEsY0FBYyxLQUFLLE1BQU0sS0FBSyxXQUFXO0FBQ3ZELGFBQU87QUFBQSxJQUNYO0FBQUEsSUFDQSxvQkFBcUI7QUFFakIsWUFBTSxhQUFhLEtBQUs7QUFDeEIsWUFBTSxvQkFBb0IsQ0FBQTtBQUMxQixhQUFPLEtBQUssVUFBVSxFQUFFLFFBQVEsQ0FBQyxjQUFjO0FBQzNDLGNBQU0sV0FBVyxXQUFXLFNBQVM7QUFDckMsY0FBTSxjQUFjLENBQUMsTUFBTTtBQUN2QixnQkFBTSxTQUFTLEtBQUssY0FBYyxFQUFFLE1BQU07QUFDMUMsZ0JBQU0sT0FBTyxLQUFLLFNBQVMsTUFBTTtBQUNqQyxnQkFBTSxnQkFBZ0IsS0FBSztBQUMzQixnQkFBTSxjQUFjLEtBQUssZUFBZSxhQUFhO0FBQ3JELG1CQUFTLEdBQUcsV0FBVztBQUFBLFFBQzNCO0FBQ0EsMEJBQWtCLFNBQVMsSUFBSTtBQUFBLE1BQ25DLENBQUM7QUFDRCxhQUFPO0FBQUEsSUFDWDtBQUFBLEVBQUE7QUFBQSxFQUVKLFNBQVM7QUFBQSxJQUNMLGNBQWUsSUFBSTtBQUNmLFVBQUksU0FBUyxHQUFHLFdBQVcsY0FBYyxFQUFFO0FBQzNDLGVBQVMsT0FBTyxNQUFNO0FBQ3RCLGFBQU87QUFBQSxJQUNYO0FBQUEsSUFDQSxTQUFVLFFBQVE7QUFDZCxZQUFNLFFBQVEsS0FBSyxNQUFNLE9BQU8sQ0FBQ0EsVUFBUztBQUN0QyxlQUFPQSxNQUFLLE9BQU87QUFBQSxNQUN2QixDQUFDO0FBQ0QsWUFBTSxPQUFPLE1BQU0sQ0FBQztBQUNwQixhQUFPO0FBQUEsSUFDWDtBQUFBLElBQ0EsZUFBZ0IsZUFBZTtBQUMzQixZQUFNLGNBQWMsS0FBSyxZQUFZLE9BQU8sQ0FBQyxlQUFlO0FBQ3hELGVBQU8sY0FBYyxTQUFTLFdBQVcsRUFBRTtBQUFBLE1BQy9DLENBQUM7QUFDRCxhQUFPO0FBQUEsSUFDWDtBQUFBLElBQ0EsY0FBYyxTQUFVLE1BQU07QUFDMUIsWUFBTSxRQUFRLEtBQUssYUFBYSxJQUFJO0FBQ3BDLFVBQUksT0FBTztBQUNQLGVBQU87QUFBQSxVQUNILGlCQUFpQjtBQUFBLFFBQUE7QUFBQSxNQUV6QixPQUFPO0FBQ0gsZUFBTztBQUFBLE1BQ1g7QUFBQSxJQUNKO0FBQUEsSUFDQSxjQUFjLFNBQVUsTUFBTTtBQUMxQixVQUFJLFFBQVE7QUFDWixZQUFNLGdCQUFnQixLQUFLO0FBQzNCLFlBQU0sY0FBYyxLQUFLLGVBQWUsYUFBYTtBQUNyRCxVQUFJLFNBQVMsWUFBWTtBQUFBLFFBQUksQ0FBQyxlQUMxQixLQUFLLG1CQUFtQixVQUFVO0FBQUEsTUFBQSxFQUNwQyxPQUFPLENBQUFDLFdBQVNBLE1BQUs7QUFFdkIsZUFBUyxDQUFDLEdBQUcsSUFBSSxJQUFJLE1BQU0sQ0FBQztBQUM1QixVQUFJLE9BQU8sU0FBUyxHQUFHO0FBRW5CLGdCQUFRO0FBQUEsTUFDWixXQUFXLE9BQU8sUUFBUTtBQUN0QixnQkFBUSxPQUFPLENBQUM7QUFBQSxNQUNwQjtBQUVBLGFBQU87QUFBQSxJQUNYO0FBQUEsSUFDQSxjQUFjLFdBQVk7QUFDdEIsWUFBTSxZQUFZLFNBQVMsYUFBQTtBQUMzQixVQUFJLFdBQVc7QUFDWCxjQUFNLFFBQVEsVUFBVSxXQUFXLENBQUM7QUFDcEMsY0FBTSxZQUFZLE1BQU0sZUFBZSxjQUFjO0FBQ3JELFlBQUksY0FBYyxLQUFLLE1BQU0sWUFBWTtBQUdyQyxnQkFBTSxRQUFRLE9BQU8sTUFBTSxlQUFlLGNBQWMsUUFBUSxVQUFVLElBQUksTUFBTTtBQUNwRixnQkFBTSxNQUFNLE9BQU8sTUFBTSxhQUFhLGNBQWMsUUFBUSxVQUFVLElBQUksTUFBTTtBQUNoRixjQUFJLEtBQUssZ0JBQWdCO0FBQ3JCLHNCQUFVLGdCQUFBO0FBQUEsVUFDZDtBQUNBLGlCQUFPO0FBQUEsWUFDSDtBQUFBLFlBQ0E7QUFBQSxZQUNBLE1BQU0sS0FBSyxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQUEsVUFBQTtBQUFBLFFBRXhDO0FBQUEsTUFDSjtBQUNBLGFBQU87QUFBQSxJQUNYO0FBQUEsSUFDQSxlQUFlLFdBQVk7QUFDdkIsWUFBTSxnQkFBZ0IsS0FBSyxhQUFBO0FBQzNCLFVBQUksaUJBQWlCLGNBQWMsVUFBVSxjQUFjLEtBQUs7QUFDNUQsYUFBSyxNQUFNLGFBQWEsYUFBYTtBQUFBLE1BQ3pDO0FBQUEsSUFDSjtBQUFBLEVBQUE7QUFFUjs7O3NCQXhUQUMsbUJBZ0JNLE9BQUE7QUFBQSxJQWhCRCxPQUFNO0FBQUEsSUFDTixLQUFJO0FBQUEsSUFDSCxXQUFPLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBLElBQUEsU0FBRSxTQUFBLGlCQUFBLFNBQUEsY0FBQSxHQUFBLElBQUE7QUFBQSxFQUFBLEdBQUE7QUFBQSxzQkFDYkEsbUJBVXlCQyxVQUFBLE1BQUFDLFdBVFIsU0FBQSxPQUFLLENBQWIsU0FBSTtBQURiLGFBQUFDLFVBQUEsR0FBQUgsbUJBVXlCLFFBVnpCSSxXQVV5QjtBQUFBLFFBUnRCLEtBQUssS0FBSztBQUFBLFFBQ1YsZ0JBQWMsS0FBSztBQUFBLFFBQ25CLHVCQUFxQixLQUFLO0FBQUEsUUFDMUIsb0JBQWtCLEtBQUs7QUFBQSxRQUN2QixPQUFPLFNBQUEsWUFBWSxLQUFLLEVBQUU7QUFBQSxRQUMxQixPQUFPLHNCQUFhLElBQUk7QUFBQSxNQUFBLEdBQUEsRUFBQSxTQUFBLEtBQUEsR0FDakIsdUJBQ1JDLFdBQXdCLFNBQWxCLGlCQUFpQixDQUFBLEdBQUFDLGdCQUNuQixLQUFLLElBQUksR0FBQSxJQUFBQyxZQUFBO0FBQUEsSUFBQSxDQUFBLEdBQUEsR0FBQTtBQUFBLElBQ2ZDLFdBQ08sS0FBQSxRQUFBLFdBQUEsQ0FBQSxHQUFBLFFBQUEsSUFBQTtBQUFBLEVBQUEsR0FBQSxHQUFBOzs7Ozs7Ozs7Ozs7OztBQ1FULFVBQU0sUUFBUSxnQkFBQTtBQUVkLFVBQU0sUUFBUUMsU0FBMEIsU0FBQSxZQUFDO0FBRXpDLFVBQU0sUUFBUTtBQUlkLFVBQU0sWUFBWSxTQUFTLE1BQU0sTUFBTSxRQUFRLE1BQU0sYUFBYSxNQUFNLE1BQU0sV0FBVyxJQUFJLElBQUk7QUFFakcsVUFBTSxjQUFjLFNBQVMsTUFBTTtBQUMvQixVQUFJLFVBQVUsT0FBTztBQUNqQixlQUFPLFVBQVUsTUFBTTtBQUFBLE1BQzNCLE9BQU87QUFDSCxlQUFPO0FBQUEsTUFDWDtBQUFBLElBQ0osQ0FBQztBQUVELGFBQVMsZUFBZ0IsTUFBVztBQUNoQyxZQUFNLFVBQVUsS0FBSyxZQUFZLElBQUksQ0FBQyxNQUFXLEVBQUUsS0FBSztBQUN4RCxhQUFPLENBQUUsR0FBRyxJQUFJLElBQUksT0FBTyxDQUFFLEVBQUUsS0FBSyxHQUFHO0FBQUEsSUFDM0M7QUFFQSxVQUFNLGdCQUFnQixTQUFTLE1BQU07QUFDakMsVUFBSSxNQUFNLFNBQVM7QUFDZixlQUFPLE1BQU0sUUFBUSxXQUFXLE1BQU0sUUFBUTtBQUFBLE1BQ2xELE9BQU87QUFDSCxlQUFPO0FBQUEsTUFDWDtBQUFBLElBQ0osQ0FBQztBQUVELFVBQU0sY0FBYyxTQUFTLE1BQU07QUFLL0IsWUFBTSxNQUFNLENBQUE7QUFDWixVQUFJLE1BQU0sU0FBUyxNQUFNLFNBQVM7QUFDOUIsY0FBTSxjQUFjLE1BQU0sTUFBTTtBQUNoQyxjQUFNLFdBQVcsVUFBVSxPQUFPLEtBQUssVUFBVTtBQUNqRCxjQUFNLFNBQVMsTUFBTSxNQUFNLFdBQVcsTUFBTSxNQUFNO0FBQ2xELGNBQU0sZUFBZTtBQUFBLFVBQU0sTUFBTSxRQUFRLGFBQWEsY0FBYyxRQUFRO0FBQUEsVUFDakQ7QUFBQSxVQUFHO0FBQUEsUUFBQTtBQUM5QixjQUFNLGFBQWE7QUFBQSxVQUFNLE1BQU0sUUFBUSxXQUFXLGNBQWMsUUFBUTtBQUFBLFVBQy9DO0FBQUEsVUFBRztBQUFBLFFBQUE7QUFDNUIsWUFBSSxjQUFjO0FBQ2QsY0FBSSxLQUFLO0FBQUEsWUFDTDtBQUFBLFlBQ0EsSUFBSTtBQUFBLFlBQ0osT0FBTztBQUFBLFlBQ1AsUUFBUTtBQUFBLFlBQ1IsT0FBTztBQUFBLFVBQUEsQ0FDVjtBQUFBLFFBQ0w7QUFDQSxZQUFJLEtBQUs7QUFBQSxVQUNMO0FBQUEsVUFDQSxJQUFJO0FBQUEsVUFDSixPQUFPLE1BQU0sUUFBUTtBQUFBLFVBQ3JCLFFBQVEsTUFBTSxRQUFRLFdBQVcsTUFBTSxRQUFRO0FBQUEsVUFDL0MsT0FBTztBQUFBLFFBQUEsQ0FDVjtBQUNELFlBQUksS0FBSztBQUFBLFVBQ0w7QUFBQSxVQUNBLElBQUk7QUFBQSxVQUNKLE9BQU8sTUFBTSxNQUFNO0FBQUEsVUFDbkI7QUFBQSxVQUNBLE9BQU87QUFBQSxRQUFBLENBQ1Y7QUFDRCxZQUFJLGFBQWEsVUFBVTtBQUN2QixjQUFJLEtBQUs7QUFBQSxZQUNMO0FBQUEsWUFDQSxJQUFJO0FBQUEsWUFDSixPQUFPO0FBQUEsWUFDUCxRQUFRLFdBQVc7QUFBQSxZQUNuQixPQUFPO0FBQUEsVUFBQSxDQUNWO0FBQUEsUUFDTDtBQUFBLE1BQ0o7QUFDQSxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBRUQsYUFBUyxjQUFlLE1BQVc7QUFDL0IsVUFBSSxNQUFNLE9BQU87QUFDYixjQUFNLE1BQU0sYUFBYSxLQUFLO0FBQzlCLGNBQU0sTUFBTSxXQUFXLEtBQUs7QUFBQSxNQUNoQztBQUFBLElBQ0o7Ozs7Ozs7O0VBN0dLLE9BQU07OztTQUNBLE9BQUEsU0FBQU4sVUFBQSxHQURYSCxtQkFZTSxPQVpOTyxjQVlNO0FBQUEsSUFBQSxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFWSkcsZ0JBQStGLEtBQUEsRUFBNUYsT0FBTSx1QkFBQSxHQUF1QiwrREFBMkQsRUFBQTtBQUFBLElBQUEsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQzNGQSxnQkFBK0gsS0FBQSxFQUE1SCxPQUFNLHNDQUFrQztBQUFBLE1BQUFDLGdCQUFDLE1BQUk7QUFBQSxNQUFBRCxnQkFBMEIsV0FBdkIscUJBQW1CO0FBQUEsTUFBQUMsZ0JBQUksc0JBQW9CO0FBQUEsTUFBQUQsZ0JBQW9CLFdBQWpCLGVBQWE7QUFBQSxNQUFBQyxnQkFBSSxXQUFTO0FBQUEsSUFBQSxHQUFBLEVBQUE7QUFBQSxJQUMzSEMsWUFPSSxPQUFBLGVBQUEsR0FBQTtBQUFBLE1BTkYsT0FBTTtBQUFBLE1BQ0wsTUFBTSxPQUFBO0FBQUEsTUFDTixhQUFhLE9BQUE7QUFBQSxNQUNiLGdCQUFnQixPQUFBO0FBQUEsTUFDakIsZ0JBQUE7QUFBQSxNQUNDLGFBQVcsT0FBQTtBQUFBLElBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxRQUFBLGFBQUEsQ0FBQTtBQUFBOzs7Ozs7Ozs7Ozs7O0FDOERoQixVQUFNLFFBQVEsZ0JBQUE7QUFDZCxVQUFNLFNBQVMsa0JBQUE7QUFFZixVQUFNLFFBQVE7QUFPZCxVQUFNLGFBQWEsU0FBUyxNQUFNLE1BQU0sY0FBYyxNQUFNLFlBQVksQ0FBQztBQUV6RSxVQUFNO0FBQUEsTUFDRjtBQUFBLElBQUEsSUFDQSxZQUFZLE1BQU07QUFFdEIsYUFBUyxRQUFTO0FBQ2IsYUFBZSxhQUFhLFdBQVc7QUFDeEMsY0FBUSxJQUFJLGNBQWMsV0FBVyxPQUFPLFFBQVE7QUFBQSxJQUN4RDtBQUVBLGFBQVMsaUJBQWtCO0FBQ3ZCLFVBQUksd0JBQXdCLFVBQVUsTUFBTSxjQUFjO0FBQ3RELGdDQUF3QixRQUFRO0FBQUEsTUFDcEMsT0FBTztBQUNILGdDQUF3QixRQUFRLE1BQU07QUFBQSxNQUMxQztBQUFBLElBQ0o7QUFTQSxVQUFNLFVBQVUsU0FBUyxNQUFlO0FBQ3BDLFVBQUksV0FBVyxTQUFTLFdBQVcsTUFBTSxlQUFlO0FBQ3BELGNBQU0sU0FBUyxNQUFNLHVCQUF1QixXQUFXLE1BQU0sY0FBYyxRQUFRO0FBSW5GLFlBQUksUUFBUTtBQUNSLGlCQUFPLE9BQU87QUFBQSxRQUNsQixPQUFPO0FBQ0gsaUJBQU8sQ0FBQTtBQUFBLFFBQ1g7QUFBQSxNQUNKLE9BQU87QUFDSCxlQUFPLENBQUE7QUFBQSxNQUNYO0FBQUEsSUFDSixDQUFDO0FBRUQsVUFBTSxpQkFBaUIsU0FBUztBQUFBLE1BQzVCLEtBQUssTUFBTSxXQUFXLE9BQU8sT0FBQSxLQUFZLENBQUE7QUFBQSxNQUN6QyxLQUFLLENBQUMsVUFBVTtBQUNaLGNBQU0saUJBQWlCLE1BQU0sY0FBYztBQUFBLFVBQ3ZDLFlBQVksTUFBTTtBQUFBLFVBQ2xCLFVBQVUsTUFBTTtBQUFBLFFBQUEsQ0FDbkI7QUFBQSxNQUNMO0FBQUEsSUFBQSxDQUNIO0FBRUQsYUFBUyxhQUFjLFlBQW9CO0FBQ3ZDLGFBQU8sdUJBQXVCLFVBQVU7QUFBQSxJQUM1QztBQUlBLFVBQU0sY0FBNkI7QUFBQSxNQUMvQixDQUFFLGFBQWEsTUFBTSxNQUFNLG9CQUFvQixNQUFNLFlBQVksQ0FBRTtBQUFBLE1BQ25FLENBQUUsVUFBVSxNQUFNLE1BQU0saUJBQWlCLE1BQU0sWUFBWSxDQUFFO0FBQUEsSUFBQTs7Ozs7OztBQTlIckQsTUFBQUMsZUFBQSxFQUFBLE9BQU0sbUJBQUE7OztFQWNULE9BQU07Ozs7RUFDSCxPQUFNOztBQUtMLE1BQUEsYUFBQSxFQUFBLE9BQU0sZ0JBQUE7QUFTTCxNQUFBLGFBQUEsRUFBQSxPQUFNLGNBQUE7OztFQUtYLE9BQU07OztBQWpESixTQUFBLE9BQUEsY0FBQVYsVUFBQSxHQURYSCxtQkF5RE0sT0FBQTtBQUFBLElBQUEsS0FBQTtBQUFBLElBekRELE9BQU07QUFBQSxJQUVMLG1CQUFpQixPQUFBLFdBQVc7QUFBQSxJQUM1QixPQUFPLE9BQUEsV0FBVztBQUFBLEVBQUEsR0FBQTtBQUFBLElBQ3RCWSxZQW9EYyxPQUFBLGFBQUEsR0FBQTtBQUFBLE1BbkRaLE1BQUs7QUFBQSxNQUNMLE9BQU07QUFBQSxNQUNMLE1BQU0sT0FBQTtBQUFBLElBQUEsR0FBQTtBQUFBLHVCQUNQLE1BTWlEO0FBQUEsUUFOakRBLFlBTWlELE9BQUE7QUFBQSxVQUwvQyxLQUFJO0FBQUEsVUFDSixPQUFNO0FBQUEsVUFDTixNQUFLO0FBQUEsVUFDSixTQUFLO0FBQUEsWUFBQUUsY0FBTyxPQUFBLE9BQUssQ0FBQSxNQUFBLENBQUE7QUFBQSxZQUNWLE9BQUE7QUFBQSxVQUFBO0FBQUEsVUFDUixNQUFLO0FBQUEsUUFBQSxHQUFBLE1BQUEsR0FBQTtBQUFBLFFBQ1BKLGdCQVlPLFFBQUEsTUFBQTtBQUFBLFVBWExBLGdCQUEyRCxRQUEzREcsY0FBMkRQLGdCQUF6QixrQkFBVyxJQUFJLEdBQUEsQ0FBQTtBQUFBLFVBQUEsQ0FFNUIsa0NBRHJCUyxZQVNlLFlBQUE7QUFBQSxZQUFBLEtBQUE7QUFBQSxZQVRELE9BQU07QUFBQSxZQUVOLFNBQUE7QUFBQSxZQUFBLFlBQ1MsT0FBQTtBQUFBLFlBQUEsdUJBQUEsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsQ0FBQSxXQUFBLE9BQUEsaUJBQWM7QUFBQSxVQUFBLEdBQUE7QUFBQSxZQUVuQyxTQUFBQyxRQUFBLENBR0ksVUFKcUI7QUFBQSxjQUN6QkosWUFHSSxPQUFBLDhCQUFBLEdBQUE7QUFBQSxnQkFBQSxZQUZPLE1BQU07QUFBQSxnQkFBQSx1QkFBQSxDQUFBLFdBQU4sTUFBTSxRQUFLO0FBQUEsZ0JBQ25CLFNBQVMsTUFBTTtBQUFBLGNBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxjQUFBLHVCQUFBLFNBQUEsQ0FBQTtBQUFBOzs7O1FBSXRCQSxZQUFXLE1BQUE7QUFBQSxRQUNBLE9BQUEsZUFBQVQsVUFBQSxHQUFYSCxtQkFrQk0sT0FsQk5pQixjQWtCTTtBQUFBLFVBZlEsT0FBQSxRQUFRLDhCQUFBZCxVQUFBLEdBRHBCSCxtQkFNTyxRQU5Qa0IsY0FNTztBQUFBLFlBSkxOLFlBRTBDLE9BQUE7QUFBQSxjQUR4QyxNQUFLO0FBQUEsY0FDTCxNQUFLO0FBQUEsWUFBQSxDQUFBO0FBQUEsWUFDUEYsZ0JBQThFLE9BQTlFLFlBQThFSixnQkFBaEQsT0FBQSxRQUFRLDJCQUEyQixJQUFJLEdBQUEsQ0FBQTtBQUFBLFVBQUEsQ0FBQSxLQUFBYSxtQkFBQSxJQUFBLElBQUE7QUFBQSxVQUsvRCxPQUFBLFFBQVEsdUJBSGhCbkIsbUJBUU8sUUFBQTtBQUFBLFlBQUEsS0FBQTtBQUFBLFlBUEwsT0FBTTtBQUFBLFlBQ0wsU0FBSyxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFBQWMsY0FBQSxDQUFBLFdBQU8sT0FBQSxhQUFhLE9BQUEsUUFBUSxPQUFPLEVBQUUsR0FBQSxDQUFBLE1BQUEsQ0FBQTtBQUFBLFVBQUEsR0FBQTtBQUFBLFlBRTNDRixZQUUwQyxPQUFBO0FBQUEsY0FEeEMsTUFBSztBQUFBLGNBQ0wsTUFBSztBQUFBLFlBQUEsQ0FBQTtBQUFBLFlBQ1BGLGdCQUEwRCxRQUExRCxZQUEwREosZ0JBQTdCLE9BQUEsUUFBUSxPQUFPLElBQUksR0FBQSxDQUFBO0FBQUEsVUFBQSxDQUFBLEtBQUFhLG1CQUFBLElBQUEsSUFBQTtBQUFBO1FBSXpDLE9BQUEsWUFBQWhCLFVBQUEsR0FBWEgsbUJBS00sT0FMTixZQUtNO0FBQUEsVUFISlksWUFBVyxNQUFBO0FBQUEsVUFDWEEsWUFDMkIsT0FBQSxhQUFBLEdBQUEsRUFBeEIsU0FBUyxPQUFBLFlBQUEsQ0FBVztBQUFBLFFBQUEsQ0FBQSxLQUFBTyxtQkFBQSxJQUFBLElBQUE7QUFBQTs7Ozs7Ozs7Ozs7OztBQ2hDN0IsVUFBTSxRQUFRLGdCQUFBO0FBRWQsVUFBTSxRQUFRO0FBR2QsVUFBTSxnQkFBZ0IsU0FBUyxNQUFNLE1BQU0saUJBQWlCLE1BQU0sZUFBZSxDQUFDOzs7Ozs7O0FBdkIzRSxNQUFBLGFBQUEsRUFBQSxPQUFNLHlCQUFBO0FBQ0gsTUFBQSxhQUFBLEVBQUEsT0FBTSxxQkFBQTtBQUVWLE1BQUEsYUFBQSxFQUFBLE9BQU0sNEJBQUE7O0FBTEQsU0FBQSxPQUFBLG1CQUFBaEIsVUFBQSxHQURYSCxtQkFZTSxPQUFBO0FBQUEsSUFBQSxLQUFBO0FBQUEsSUFaRCxPQUFNO0FBQUEsSUFFTCxzQkFBb0IsT0FBQTtBQUFBLEVBQUEsR0FBQTtBQUFBLElBQ3hCVSxnQkFFTSxPQUZOLFlBRU07QUFBQSxNQURKQSxnQkFBaUUsUUFBakUsWUFBaUVKLGdCQUE3QixzQkFBZSxJQUFJLEdBQUEsQ0FBQTtBQUFBLElBQUEsQ0FBQTtBQUFBLElBRXpESSxnQkFLSyxNQUxMLFlBS0s7QUFBQSxPQUFBUCxVQUFBLElBQUEsR0FKSEgsbUJBR0tDLFVBQUEsTUFBQUMsV0FIb0IsT0FBQSxlQUFlLGFBQVcsQ0FBeEMsZUFBVTs0QkFBckJGLG1CQUdLLE1BQUE7QUFBQSxVQUhpRCxLQUFLLFdBQVc7QUFBQSxRQUFBLEdBQUE7QUFBQSxVQUNwRVksWUFDMkIsT0FBQSwwQkFBQSxHQUFBO0FBQUEsWUFEQSxjQUFjLFdBQVc7QUFBQSxVQUFBLEdBQUEsTUFBQSxHQUFBLENBQUEsY0FBQSxDQUFBO0FBQUE7Ozs7OzsifQ==
