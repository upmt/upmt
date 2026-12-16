import { a4 as defineComponent, u as useProjectStore, e as computed, c as useHistory, a5 as _export_sfc, a6 as createBlock, a7 as openBlock, a8 as withCtx, af as createVNode, a9 as createCommentVNode, aB as QInput, aC as withKeys, al as withModifiers, au as createBaseVNode, ak as toDisplayString, ay as normalizeClass, W as QBtn } from "./index-Df3EhI8O.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "NoteIcon",
  props: {
    element: { type: Object, default: null },
    elementType: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const props = __props;
    const note = computed({
      get: () => {
        return props.element ? props.element.note : "";
      },
      set: (value) => {
        if (props.element) {
          const history = useHistory();
          history.beginTransaction(`Update note on ${props.element.name}`);
          store.updateElement(props.element, { note: value });
          history.commitTransaction();
        }
      }
    });
    const noteClass = computed(() => {
      return note.value ? ["note"] : ["note", "note-is-empty"];
    });
    const noteIcon = computed(() => note.value ? "mdi-chat" : "mdi-chat-outline");
    const __returned__ = { store, props, note, noteClass, noteIcon };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "note-tooltip" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QBtn, {
    size: "xs",
    flat: "",
    round: "",
    class: normalizeClass($setup.noteClass),
    icon: $setup.noteIcon
  }, {
    default: withCtx(() => [
      createVNode(QPopupEdit, {
        modelValue: $setup.note,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.note = $event),
        "auto-save": "",
        buttons: ""
      }, {
        default: withCtx((scope) => [
          createVNode(QInput, {
            label: "Note",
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
      }, 8, ["modelValue"]),
      $setup.note ? (openBlock(), createBlock(QTooltip, {
        key: 0,
        class: "bg-blue-grey-2 text-black"
      }, {
        default: withCtx(() => [
          createBaseVNode("pre", _hoisted_1, toDisplayString($setup.note), 1)
        ]),
        _: 1
      })) : createCommentVNode("", true)
    ]),
    _: 1
  }, 8, ["class", "icon"]);
}
const NoteIcon = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f1469a54"], ["__file", "NoteIcon.vue"]]);
export {
  NoteIcon as N
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTm90ZUljb24tREd4N1QzUUwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL05vdGVJY29uLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxxLWJ0blxuICAgIHNpemU9XCJ4c1wiXG4gICAgZmxhdFxuICAgIHJvdW5kXG4gICAgOmNsYXNzPVwibm90ZUNsYXNzXCJcbiAgICA6aWNvbj1cIm5vdGVJY29uXCI+XG4gICAgPHEtcG9wdXAtZWRpdCB2LW1vZGVsPVwibm90ZVwiXG4gICAgICAgICAgICAgICAgICBhdXRvLXNhdmVcbiAgICAgICAgICAgICAgICAgIGJ1dHRvbnNcbiAgICAgICAgICAgICAgICAgIHYtc2xvdD1cInNjb3BlXCI+XG4gICAgICA8cS1pbnB1dFxuICAgICAgICBsYWJlbD1cIk5vdGVcIlxuICAgICAgICB0eXBlPVwidGV4dGFyZWFcIlxuICAgICAgICB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICBAa2V5dXAuY3RybC5lbnRlcj1cInNjb3BlLnNldFwiXG4gICAgICAgIEBrZXl1cC5lc2M9XCJzY29wZS5jYW5jZWxcIlxuICAgICAgICBkZW5zZVxuICAgICAgICBhdXRvZ3Jvd1xuICAgICAgICBhdXRvZm9jdXMgLz5cbiAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICA8cS10b29sdGlwXG4gICAgICBjbGFzcz1cImJnLWJsdWUtZ3JleS0yIHRleHQtYmxhY2tcIlxuICAgICAgdi1pZj1cIm5vdGVcIj5cbiAgICAgIDxwcmUgY2xhc3M9XCJub3RlLXRvb2x0aXBcIj57eyBub3RlIH19PC9wcmU+XG4gICAgPC9xLXRvb2x0aXA+XG4gIDwvcS1idG4+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuICBpbXBvcnQgeyB1c2VIaXN0b3J5IH0gZnJvbSAnc3RvcmVzL3BsdWdpbnMvcGluaWFIaXN0b3J5J1xuICBpbXBvcnQgQmFzZU1vZGVsIGZyb20gJ3N0b3Jlcy9tb2RlbHMvYmFzZW1vZGVsJ1xuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCBwcm9wcyA9IGRlZmluZVByb3BzKHtcbiAgICAgIGVsZW1lbnQ6IHsgdHlwZTogT2JqZWN0LCBkZWZhdWx0OiBudWxsIH0sXG4gICAgICBlbGVtZW50VHlwZTogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuXG4gIGNvbnN0IG5vdGUgPSBjb21wdXRlZCh7XG4gICAgICBnZXQ6ICgpID0+IHtcbiAgICAgICAgICByZXR1cm4gcHJvcHMuZWxlbWVudCA/IHByb3BzLmVsZW1lbnQubm90ZSA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQ6ICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGlmIChwcm9wcy5lbGVtZW50KSB7XG4gICAgICAgICAgICAgIGNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcbiAgICAgICAgICAgICAgaGlzdG9yeS5iZWdpblRyYW5zYWN0aW9uKGBVcGRhdGUgbm90ZSBvbiAke3Byb3BzLmVsZW1lbnQubmFtZX1gKVxuICAgICAgICAgICAgICBzdG9yZS51cGRhdGVFbGVtZW50KHByb3BzLmVsZW1lbnQgYXMgQmFzZU1vZGVsLCB7IG5vdGU6IHZhbHVlIH0pXG4gICAgICAgICAgICAgIGhpc3RvcnkuY29tbWl0VHJhbnNhY3Rpb24oKVxuICAgICAgICAgIH1cbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBub3RlQ2xhc3MgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICByZXR1cm4gbm90ZS52YWx1ZSA/IFsgXCJub3RlXCIgXSA6IFsgXCJub3RlXCIsIFwibm90ZS1pcy1lbXB0eVwiIF1cbiAgfSlcblxuICBjb25zdCBub3RlSWNvbiA9IGNvbXB1dGVkKCgpID0+IG5vdGUudmFsdWUgPyAnbWRpLWNoYXQnIDogJ21kaS1jaGF0LW91dGxpbmUnKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gIC5ub3RlLWlzLWVtcHR5IHtcbiAgICAgIG9wYWNpdHk6IC4zO1xuICB9XG4gIC50ZXh0LXByZS1saW5lIHtcbiAgICAgIC8qIFByZXNlcnZlIGFsbCB3aGl0ZS1zcGFjZSBjaGFyYWN0ZXJzLCBpbmNsdWRpbmcgbGluZSBicmVha3MgKi9cbiAgICAgIHdoaXRlLXNwYWNlLWNvbGxhcHNlOiBwcmVzZXJ2ZTtcbiAgfVxuICAubm90ZS10b29sdGlwIHtcbiAgICAgIGZvbnQtZmFtaWx5OiBzYW5zO1xuICB9XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbIl9jcmVhdGVCbG9jayIsIl9ub3JtYWxpemVDbGFzcyIsIl9jcmVhdGVWTm9kZSIsIl93aXRoQ3R4IiwiX3dpdGhLZXlzIiwiX3dpdGhNb2RpZmllcnMiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBb0NFLFVBQU0sUUFBUSxnQkFBQTtBQUVkLFVBQU0sUUFBUTtBQUtkLFVBQU0sT0FBTyxTQUFTO0FBQUEsTUFDbEIsS0FBSyxNQUFNO0FBQ1AsZUFBTyxNQUFNLFVBQVUsTUFBTSxRQUFRLE9BQU87QUFBQSxNQUNoRDtBQUFBLE1BQ0EsS0FBSyxDQUFDLFVBQVU7QUFDWixZQUFJLE1BQU0sU0FBUztBQUNmLGdCQUFNLFVBQVUsV0FBQTtBQUNoQixrQkFBUSxpQkFBaUIsa0JBQWtCLE1BQU0sUUFBUSxJQUFJLEVBQUU7QUFDL0QsZ0JBQU0sY0FBYyxNQUFNLFNBQXNCLEVBQUUsTUFBTSxPQUFPO0FBQy9ELGtCQUFRLGtCQUFBO0FBQUEsUUFDWjtBQUFBLE1BQ0o7QUFBQSxJQUFBLENBQ0g7QUFFRCxVQUFNLFlBQVksU0FBUyxNQUFNO0FBQzdCLGFBQU8sS0FBSyxRQUFRLENBQUUsTUFBTyxJQUFJLENBQUUsUUFBUSxlQUFnQjtBQUFBLElBQy9ELENBQUM7QUFFRCxVQUFNLFdBQVcsU0FBUyxNQUFNLEtBQUssUUFBUSxhQUFhLGtCQUFrQjs7Ozs7O0FBckNuRSxNQUFBLGFBQUEsRUFBQSxPQUFNLGVBQUE7O3NCQXZCZkEsWUF5QlEsTUFBQTtBQUFBLElBeEJOLE1BQUs7QUFBQSxJQUNMLE1BQUE7QUFBQSxJQUNBLE9BQUE7QUFBQSxJQUNDLE9BQUtDLGVBQUUsT0FBQSxTQUFTO0FBQUEsSUFDaEIsTUFBTSxPQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEscUJBQ1AsTUFhZTtBQUFBLE1BYmZDLFlBYWUsWUFBQTtBQUFBLFFBQUEsWUFiUSxPQUFBO0FBQUEsUUFBQSx1QkFBQSxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFBQSxDQUFBLFdBQUEsT0FBQSxPQUFJO0FBQUEsUUFDYixhQUFBO0FBQUEsUUFDQSxTQUFBO0FBQUEsTUFBQSxHQUFBO0FBQUEsUUFFWixTQUFBQyxRQUFBLENBUWMsVUFUVztBQUFBLFVBQ3pCRCxZQVFjLFFBQUE7QUFBQSxZQVBaLE9BQU07QUFBQSxZQUNOLE1BQUs7QUFBQSxZQUFBLFlBQ0ksTUFBTTtBQUFBLFlBQUEsdUJBQUEsQ0FBQSxXQUFOLE1BQU0sUUFBSztBQUFBLFlBQ25CLFNBQUs7QUFBQSxjQUFBRSxTQUFBQyxjQUFhLE1BQU0sS0FBRyxDQUFBLE1BQUEsQ0FBQSxHQUFBLENBQUEsT0FBQSxDQUFBO0FBQUEsY0FBQUQsU0FDaEIsTUFBTSxRQUFNLENBQUEsS0FBQSxDQUFBO0FBQUEsWUFBQTtBQUFBLFlBQ3hCLE9BQUE7QUFBQSxZQUNBLFVBQUE7QUFBQSxZQUNBLFdBQUE7QUFBQSxVQUFBLEdBQUEsTUFBQSxHQUFBLENBQUEsY0FBQSx1QkFBQSxTQUFBLENBQUE7QUFBQTs7O01BSUksT0FBQSxRQUFBRSxhQUZSTixZQUlZLFVBQUE7QUFBQSxRQUFBLEtBQUE7QUFBQSxRQUhWLE9BQU07QUFBQSxNQUFBLEdBQUE7QUFBQSx5QkFFTixNQUEwQztBQUFBLFVBQTFDTyxnQkFBMEMsT0FBMUMsWUFBMENDLGdCQUFiLE9BQUEsSUFBSSxHQUFBLENBQUE7QUFBQSxRQUFBLENBQUE7QUFBQTs7Ozs7OzsifQ==
