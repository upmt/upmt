import { Q as QChip } from "./QChip-CgljVNog.js";
import { a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, au as createBaseVNode, a6 as createBlock, a9 as createCommentVNode, ak as toDisplayString, ag as Fragment, ah as renderList, W as QBtn, a8 as withCtx, aj as createTextVNode } from "./index-Df3EhI8O.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewFilterBar"
  },
  __name: "InterviewFilterBar",
  props: {
    interviews: {},
    activeIds: {}
  },
  emits: ["toggle", "reset"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const { t } = useDiachronicI18n();
    const __returned__ = { emit, t };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "interview-filter-bar row items-center q-gutter-xs no-wrap" };
const _hoisted_2 = { class: "text-caption text-weight-bold text-grey-8 q-mr-xs" };
const _hoisted_3 = {
  key: 0,
  class: "q-ml-xs text-weight-regular"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createBaseVNode("span", _hoisted_2, toDisplayString($setup.t("diachronicViews.common.interviewsFilter")), 1),
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.interviews, (item) => {
      return openBlock(), createBlock(QChip, {
        key: item.id,
        clickable: "",
        dense: "",
        square: "",
        size: "sm",
        outline: !$props.activeIds.includes(item.id),
        color: $props.activeIds.includes(item.id) ? "primary" : "grey-6",
        "text-color": $props.activeIds.includes(item.id) ? "white" : "grey-8",
        icon: "mdi-comment-text-outline",
        onClick: ($event) => $setup.emit("toggle", item.id)
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(item.name) + " ", 1),
          item.participantName ? (openBlock(), createElementBlock("span", _hoisted_3, " (" + toDisplayString(item.participantName) + ") ", 1)) : createCommentVNode("", true)
        ]),
        _: 2
      }, 1032, ["outline", "color", "text-color", "onClick"]);
    }), 128)),
    $props.activeIds.length < $props.interviews.length ? (openBlock(), createBlock(QBtn, {
      key: 0,
      flat: "",
      dense: "",
      size: "xs",
      color: "primary",
      icon: "mdi-restore",
      label: $setup.t("diachronicViews.common.resetFilters"),
      "no-caps": "",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.emit("reset"))
    }, null, 8, ["label"])) : createCommentVNode("", true)
  ]);
}
const InterviewFilterBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0a2b1452"], ["__file", "InterviewFilterBar.vue"]]);
export {
  InterviewFilterBar as I
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSW50ZXJ2aWV3RmlsdGVyQmFyLURyV1RrcEpFLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL0ludGVydmlld0ZpbHRlckJhci52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgU2hhcmVkIFF1YXNhciBpbnRlcnZpZXcgZmlsdGVyIGJhciBkaXNwbGF5ZWQgYXQgdGhlIHRvcCBvZiBlYWNoIGRpYWNocm9uaWMgdmlldy5cbiAgICBBbGxvd3MgdG9nZ2xpbmcgaW5kaXZpZHVhbCBpbnRlcnZpZXdzIGluL291dCBvZiB0aGUgYWN0aXZlIGFuYWx5c2lzIGNvcnB1cy5cbiAgLS0+XG4gIDxkaXYgY2xhc3M9XCJpbnRlcnZpZXctZmlsdGVyLWJhciByb3cgaXRlbXMtY2VudGVyIHEtZ3V0dGVyLXhzIG5vLXdyYXBcIj5cbiAgICA8c3BhbiBjbGFzcz1cInRleHQtY2FwdGlvbiB0ZXh0LXdlaWdodC1ib2xkIHRleHQtZ3JleS04IHEtbXIteHNcIj5cbiAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24uaW50ZXJ2aWV3c0ZpbHRlcicpIH19XG4gICAgPC9zcGFuPlxuICAgIDxxLWNoaXBcbiAgICAgIHYtZm9yPVwiaXRlbSBpbiBpbnRlcnZpZXdzXCJcbiAgICAgIDprZXk9XCJpdGVtLmlkXCJcbiAgICAgIGNsaWNrYWJsZVxuICAgICAgZGVuc2VcbiAgICAgIHNxdWFyZVxuICAgICAgc2l6ZT1cInNtXCJcbiAgICAgIDpvdXRsaW5lPVwiIWFjdGl2ZUlkcy5pbmNsdWRlcyhpdGVtLmlkKVwiXG4gICAgICA6Y29sb3I9XCJhY3RpdmVJZHMuaW5jbHVkZXMoaXRlbS5pZCkgPyAncHJpbWFyeScgOiAnZ3JleS02J1wiXG4gICAgICA6dGV4dC1jb2xvcj1cImFjdGl2ZUlkcy5pbmNsdWRlcyhpdGVtLmlkKSA/ICd3aGl0ZScgOiAnZ3JleS04J1wiXG4gICAgICBpY29uPVwibWRpLWNvbW1lbnQtdGV4dC1vdXRsaW5lXCJcbiAgICAgIEBjbGljaz1cImVtaXQoJ3RvZ2dsZScsIGl0ZW0uaWQpXCJcbiAgICA+XG4gICAgICB7eyBpdGVtLm5hbWUgfX1cbiAgICAgIDxzcGFuIHYtaWY9XCJpdGVtLnBhcnRpY2lwYW50TmFtZVwiIGNsYXNzPVwicS1tbC14cyB0ZXh0LXdlaWdodC1yZWd1bGFyXCI+XG4gICAgICAgICh7eyBpdGVtLnBhcnRpY2lwYW50TmFtZSB9fSlcbiAgICAgIDwvc3Bhbj5cbiAgICA8L3EtY2hpcD5cbiAgICA8cS1idG5cbiAgICAgIHYtaWY9XCJhY3RpdmVJZHMubGVuZ3RoIDwgaW50ZXJ2aWV3cy5sZW5ndGhcIlxuICAgICAgZmxhdFxuICAgICAgZGVuc2VcbiAgICAgIHNpemU9XCJ4c1wiXG4gICAgICBjb2xvcj1cInByaW1hcnlcIlxuICAgICAgaWNvbj1cIm1kaS1yZXN0b3JlXCJcbiAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5jb21tb24ucmVzZXRGaWx0ZXJzJylcIlxuICAgICAgbm8tY2Fwc1xuICAgICAgQGNsaWNrPVwiZW1pdCgncmVzZXQnKVwiXG4gICAgLz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgdXNlRGlhY2hyb25pY0kxOG4gfSBmcm9tICdzcmMvY29tcG9zYWJsZXMvdXNlRGlhY2hyb25pY0kxOG4nXG5pbXBvcnQgdHlwZSB7IFBhcnNlZEludGVydmlld1N1bW1hcnkgfSBmcm9tICdzcmMvdXRpbHMvZGlhY2hyb25pYy90eXBlcydcblxuZGVmaW5lT3B0aW9ucyh7XG4gIG5hbWU6ICdJbnRlcnZpZXdGaWx0ZXJCYXInXG59KVxuXG5kZWZpbmVQcm9wczx7XG4gIC8qKiBBbGwgaW50ZXJ2aWV3cyBhdmFpbGFibGUgaW4gdGhlIGN1cnJlbnQgcHJvamVjdC4gKi9cbiAgaW50ZXJ2aWV3czogUGFyc2VkSW50ZXJ2aWV3U3VtbWFyeVtdXG4gIC8qKiBJRHMgb2YgaW50ZXJ2aWV3cyBjdXJyZW50bHkgaW5jbHVkZWQgaW4gdGhlIGFuYWx5c2lzLiAqL1xuICBhY3RpdmVJZHM6IHN0cmluZ1tdXG59PigpXG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG4gIChlOiAndG9nZ2xlJywgaW50ZXJ2aWV3SWQ6IHN0cmluZyk6IHZvaWRcbiAgKGU6ICdyZXNldCcpOiB2b2lkXG59PigpXG5cbmNvbnN0IHsgdCB9ID0gdXNlRGlhY2hyb25pY0kxOG4oKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uaW50ZXJ2aWV3LWZpbHRlci1iYXIge1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIiwiX0ZyYWdtZW50IiwiX3JlbmRlckxpc3QiLCJfY3JlYXRlQmxvY2siLCJfY3JlYXRlVGV4dFZOb2RlIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBd0RBLFVBQU0sT0FBTztBQUtiLFVBQU0sRUFBRSxFQUFBLElBQU0sa0JBQUE7Ozs7OztBQXhEUCxNQUFBLGFBQUEsRUFBQSxPQUFNLDREQUFBO0FBQ0gsTUFBQSxhQUFBLEVBQUEsT0FBTSxvREFBQTs7O0VBaUJ3QixPQUFNOzs7QUFsQjVDLFNBQUFBLFVBQUEsR0FBQUMsbUJBaUNNLE9BakNOLFlBaUNNO0FBQUEsSUFoQ0pDLGdCQUVPLFFBRlAsWUFFT0MsZ0JBREYsT0FBQSxFQUFDLHlDQUFBLENBQUEsR0FBQSxDQUFBO0FBQUEsS0FBQUgsVUFBQSxJQUFBLEdBRU5DLG1CQWlCU0csVUFBQSxNQUFBQyxXQWhCUSxPQUFBLFlBQVUsQ0FBbEIsU0FBSTswQkFEYkMsWUFpQlMsT0FBQTtBQUFBLFFBZk4sS0FBSyxLQUFLO0FBQUEsUUFDWCxXQUFBO0FBQUEsUUFDQSxPQUFBO0FBQUEsUUFDQSxRQUFBO0FBQUEsUUFDQSxNQUFLO0FBQUEsUUFDSixTQUFPLENBQUcsT0FBQSxVQUFVLFNBQVMsS0FBSyxFQUFFO0FBQUEsUUFDcEMsT0FBTyxPQUFBLFVBQVUsU0FBUyxLQUFLLEVBQUUsSUFBQSxZQUFBO0FBQUEsUUFDakMsY0FBWSxPQUFBLFVBQVUsU0FBUyxLQUFLLEVBQUUsSUFBQSxVQUFBO0FBQUEsUUFDdkMsTUFBSztBQUFBLFFBQ0osU0FBSyxDQUFBLFdBQUUsT0FBQSxLQUFJLFVBQVcsS0FBSyxFQUFFO0FBQUEsTUFBQSxHQUFBO0FBQUEseUJBRTlCLE1BQWU7QUFBQSxVQUFBQyxnQkFBQUosZ0JBQVosS0FBSyxJQUFJLElBQUcsS0FDZixDQUFBO0FBQUEsVUFBWSxLQUFLLG1CQUFBSCxVQUFBLEdBQWpCQyxtQkFFTyxRQUZQLFlBQXNFLE9BQ25FRSxnQkFBRyxLQUFLLGVBQWUsSUFBRyxNQUM3QixDQUFBLEtBQUFLLG1CQUFBLElBQUEsSUFBQTtBQUFBOzs7O0lBR00sT0FBQSxVQUFVLFNBQVMsT0FBQSxXQUFXLFVBQUFSLFVBQUEsR0FEdENNLFlBVUUsTUFBQTtBQUFBLE1BQUEsS0FBQTtBQUFBLE1BUkEsTUFBQTtBQUFBLE1BQ0EsT0FBQTtBQUFBLE1BQ0EsTUFBSztBQUFBLE1BQ0wsT0FBTTtBQUFBLE1BQ04sTUFBSztBQUFBLE1BQ0osT0FBTyxPQUFBLEVBQUMscUNBQUE7QUFBQSxNQUNULFdBQUE7QUFBQSxNQUNDLFNBQUssc0NBQUUsT0FBQSxLQUFJLE9BQUE7QUFBQSxJQUFBLEdBQUEsTUFBQSxHQUFBLENBQUEsT0FBQSxDQUFBLEtBQUFFLG1CQUFBLElBQUEsSUFBQTtBQUFBOzs7In0=
