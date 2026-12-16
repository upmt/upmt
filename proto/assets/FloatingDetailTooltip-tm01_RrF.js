import { a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a9 as createCommentVNode, a7 as openBlock, au as createBaseVNode, ak as toDisplayString, ag as Fragment, ah as renderList, aA as normalizeStyle, aj as createTextVNode } from "./index-Df3EhI8O.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "FloatingDetailTooltip"
  },
  __name: "FloatingDetailTooltip",
  props: {
    tooltip: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const __returned__ = {};
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "tt-title" };
const _hoisted_2 = {
  key: 0,
  class: "tt-subtitle"
};
const _hoisted_3 = { class: "tt-moment-header" };
const _hoisted_4 = { class: "tt-interview-label" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.tooltip.visible ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "floating-detail-tooltip",
    style: normalizeStyle({ left: `${$props.tooltip.x}px`, top: `${$props.tooltip.y}px` })
  }, [
    createBaseVNode("div", _hoisted_1, toDisplayString($props.tooltip.title), 1),
    $props.tooltip.subtitle ? (openBlock(), createElementBlock("div", _hoisted_2, toDisplayString($props.tooltip.subtitle), 1)) : createCommentVNode("", true),
    (openBlock(true), createElementBlock(Fragment, null, renderList($props.tooltip.items, (item, idx) => {
      return openBlock(), createElementBlock("div", {
        key: idx,
        class: "tt-moment-item"
      }, [
        createBaseVNode("div", _hoisted_3, [
          createTextVNode(" [D] " + toDisplayString(item.momentName) + " ", 1),
          createBaseVNode("span", _hoisted_4, "— " + toDisplayString(item.interviewLabel), 1)
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(item.verbatims, (verbatim, vIdx) => {
          return openBlock(), createElementBlock("div", {
            key: vIdx,
            class: "tt-verbatim"
          }, " ❝ " + toDisplayString(verbatim) + " ❞ ", 1);
        }), 128))
      ]);
    }), 128))
  ], 4)) : createCommentVNode("", true);
}
const FloatingDetailTooltip = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-17d5ca32"], ["__file", "FloatingDetailTooltip.vue"]]);
export {
  FloatingDetailTooltip as F
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRmxvYXRpbmdEZXRhaWxUb29sdGlwLXRtMDFfUnJGLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL0Zsb2F0aW5nRGV0YWlsVG9vbHRpcC52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8IS0tXG4gICAgRmxvYXRpbmcgZGFyayBkZXRhaWwgdG9vbHRpcCBzaGFyZWQgYnkgdGhlIFRyYW5zaXRpb24gR3JhcGggKGFyYyBpbnRlcm1lZGlhdGVcbiAgICB1bmFzc2lnbmVkIG1vbWVudHMpIGFuZCB0aGUgRGlhY2hyb25pYyDDlyBTeW5jaHJvbmljIE1hdHJpeCAoY2VsbCB2ZXJiYXRpbXMpLlxuICAtLT5cbiAgPGRpdlxuICAgIHYtaWY9XCJ0b29sdGlwLnZpc2libGVcIlxuICAgIGNsYXNzPVwiZmxvYXRpbmctZGV0YWlsLXRvb2x0aXBcIlxuICAgIDpzdHlsZT1cInsgbGVmdDogYCR7dG9vbHRpcC54fXB4YCwgdG9wOiBgJHt0b29sdGlwLnl9cHhgIH1cIlxuICA+XG4gICAgPGRpdiBjbGFzcz1cInR0LXRpdGxlXCI+e3sgdG9vbHRpcC50aXRsZSB9fTwvZGl2PlxuICAgIDxkaXYgdi1pZj1cInRvb2x0aXAuc3VidGl0bGVcIiBjbGFzcz1cInR0LXN1YnRpdGxlXCI+XG4gICAgICB7eyB0b29sdGlwLnN1YnRpdGxlIH19XG4gICAgPC9kaXY+XG4gICAgPGRpdlxuICAgICAgdi1mb3I9XCIoaXRlbSwgaWR4KSBpbiB0b29sdGlwLml0ZW1zXCJcbiAgICAgIDprZXk9XCJpZHhcIlxuICAgICAgY2xhc3M9XCJ0dC1tb21lbnQtaXRlbVwiXG4gICAgPlxuICAgICAgPGRpdiBjbGFzcz1cInR0LW1vbWVudC1oZWFkZXJcIj5cbiAgICAgICAgW0RdIHt7IGl0ZW0ubW9tZW50TmFtZSB9fVxuICAgICAgICA8c3BhbiBjbGFzcz1cInR0LWludGVydmlldy1sYWJlbFwiPuKAlCB7eyBpdGVtLmludGVydmlld0xhYmVsIH19PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2XG4gICAgICAgIHYtZm9yPVwiKHZlcmJhdGltLCB2SWR4KSBpbiBpdGVtLnZlcmJhdGltc1wiXG4gICAgICAgIDprZXk9XCJ2SWR4XCJcbiAgICAgICAgY2xhc3M9XCJ0dC12ZXJiYXRpbVwiXG4gICAgICA+XG4gICAgICAgIOKdnSB7eyB2ZXJiYXRpbSB9fSDinZ5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQgdHlwZSB7IEZsb2F0aW5nVG9vbHRpcFN0YXRlIH0gZnJvbSAnc3JjL3V0aWxzL2RpYWNocm9uaWMvdHlwZXMnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnRmxvYXRpbmdEZXRhaWxUb29sdGlwJ1xufSlcblxuZGVmaW5lUHJvcHM8e1xuICAvKiogUmVhY3RpdmUgdG9vbHRpcCB2aXNpYmlsaXR5LCBzY3JlZW4gY29vcmRpbmF0ZXMsIGFuZCBjb250ZW50IGl0ZW1zLiAqL1xuICB0b29sdGlwOiBGbG9hdGluZ1Rvb2x0aXBTdGF0ZVxufT4oKVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uZmxvYXRpbmctZGV0YWlsLXRvb2x0aXAge1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIHotaW5kZXg6IDMwMDA7XG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICBtYXgtd2lkdGg6IDM2MHB4O1xuICBtYXgtaGVpZ2h0OiAyODBweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYmFja2dyb3VuZDogcmdiYSgxNSwgMjMsIDQyLCAwLjk2KTtcbiAgY29sb3I6ICNmOGZhZmM7XG4gIGJvcmRlcjogMXB4IHNvbGlkICMzMzQxNTU7XG4gIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgcGFkZGluZzogOHB4IDEwcHg7XG4gIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSgwLCAwLCAwLCAwLjM1KTtcbiAgZm9udC1zaXplOiAxMS41cHg7XG4gIGxpbmUtaGVpZ2h0OiAxLjM1O1xufVxuXG4udHQtdGl0bGUge1xuICBmb250LXdlaWdodDogNzAwO1xuICBjb2xvcjogIzkzYzVmZDtcbiAgbWFyZ2luLWJvdHRvbTogM3B4O1xufVxuXG4udHQtc3VidGl0bGUge1xuICBmb250LXNpemU6IDExcHg7XG4gIGNvbG9yOiAjY2JkNWUxO1xuICBtYXJnaW4tYm90dG9tOiA0cHg7XG59XG5cbi50dC1tb21lbnQtaXRlbSB7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDE0OCwgMTYzLCAxODQsIDAuMjUpO1xuICBwYWRkaW5nLXRvcDogNHB4O1xuICBtYXJnaW4tdG9wOiA0cHg7XG59XG5cbi50dC1tb21lbnQtaGVhZGVyIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgY29sb3I6ICNmZGU2OGE7XG4gIGZvbnQtc2l6ZTogMTEuNXB4O1xufVxuXG4udHQtaW50ZXJ2aWV3LWxhYmVsIHtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6ICNjYmQ1ZTE7XG59XG5cbi50dC12ZXJiYXRpbSB7XG4gIGZvbnQtc3R5bGU6IGl0YWxpYztcbiAgY29sb3I6ICNmMWY1Zjk7XG4gIGZvbnQtc2l6ZTogMTFweDtcbiAgbWFyZ2luLXRvcDogMnB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX25vcm1hbGl6ZVN0eWxlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX2NyZWF0ZVRleHRWTm9kZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQVVTLE1BQUEsYUFBQSxFQUFBLE9BQU0sV0FBQTs7O0VBQ2tCLE9BQU07O0FBUTVCLE1BQUEsYUFBQSxFQUFBLE9BQU0sbUJBQUE7QUFFSCxNQUFBLGFBQUEsRUFBQSxPQUFNLHFCQUFBOztBQWZWLFNBQUEsT0FBQSxRQUFRLHdCQURoQkEsbUJBMEJNLE9BQUE7QUFBQSxJQUFBLEtBQUE7QUFBQSxJQXhCSixPQUFNO0FBQUEsSUFDTCxPQUFLQyxlQUFBLEVBQUEsTUFBQSxHQUFhLE9BQUEsUUFBUSxDQUFDLE1BQUEsS0FBQSxHQUFjLGVBQVEsQ0FBQyxLQUFBLENBQUE7QUFBQSxFQUFBLEdBQUE7QUFBQSxJQUVuREMsZ0JBQStDLE9BQS9DLFlBQStDQyxnQkFBdEIsT0FBQSxRQUFRLEtBQUssR0FBQSxDQUFBO0FBQUEsSUFDM0IsZUFBUSxZQUFBQyxVQUFBLEdBQW5CSixtQkFFTSxPQUZOLFlBRU1HLGdCQURELGVBQVEsUUFBUSxHQUFBLENBQUEsS0FBQUUsbUJBQUEsSUFBQSxJQUFBO0FBQUEsS0FFckJELFVBQUEsSUFBQSxHQUFBSixtQkFnQk1NLFVBQUEsTUFBQUMsV0Fma0IsT0FBQSxRQUFRLE9BQUssQ0FBM0IsTUFBTSxRQUFHOzBCQURuQlAsbUJBZ0JNLE9BQUE7QUFBQSxRQWRILEtBQUs7QUFBQSxRQUNOLE9BQU07QUFBQSxNQUFBLEdBQUE7QUFBQSxRQUVORSxnQkFHTSxPQUhOLFlBR007QUFBQSxVQUFBTSxnQkFId0IsVUFDeEJMLGdCQUFHLEtBQUssVUFBVSxJQUFHLEtBQ3pCLENBQUE7QUFBQSxVQUFBRCxnQkFBbUUsUUFBbkUsWUFBaUMsT0FBRUMsZ0JBQUcsS0FBSyxjQUFjLEdBQUEsQ0FBQTtBQUFBLFFBQUEsQ0FBQTtBQUFBLFNBRTNEQyxVQUFBLElBQUEsR0FBQUosbUJBTU1NLFVBQUEsTUFBQUMsV0FMdUIsS0FBSyxXQUFTLENBQWpDLFVBQVUsU0FBSTs4QkFEeEJQLG1CQU1NLE9BQUE7QUFBQSxZQUpILEtBQUs7QUFBQSxZQUNOLE9BQU07QUFBQSxVQUFBLEdBQ1AsUUFDR0csZ0JBQUcsUUFBUSxJQUFHLE9BQ2xCLENBQUE7QUFBQSxRQUFBLENBQUEsR0FBQSxHQUFBO0FBQUE7Ozs7OyJ9
