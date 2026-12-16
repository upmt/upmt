import { a4 as defineComponent, aE as mergeModels, aF as useModel, e as computed, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, au as createBaseVNode, af as createVNode, aG as renderSlot, ay as normalizeClass, al as withModifiers, $ as QIcon } from "./index-Df3EhI8O.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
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
const _hoisted_1 = { class: "expansion-header row items-center" };
const _hoisted_2 = { class: "expansion-body" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass($setup.itemClass)
  }, [
    createBaseVNode("div", _hoisted_1, [
      createVNode(QIcon, {
        class: normalizeClass(["expansion-icon", $props.expandIconClass]),
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => $setup.isExpanded = !$setup.isExpanded, ["stop"])),
        name: $setup.isExpanded ? $props.expandedIcon : $props.expandIcon
      }, null, 8, ["class", "name"]),
      renderSlot(_ctx.$slots, "header", {}, void 0, true)
    ]),
    createBaseVNode("div", _hoisted_2, [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ])
  ], 2);
}
const CustomExpansionItem = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e7755e11"], ["__file", "CustomExpansionItem.vue"]]);
export {
  CustomExpansionItem as C
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ3VzdG9tRXhwYW5zaW9uSXRlbS1EMnE5UGdSMi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvQ3VzdG9tRXhwYW5zaW9uSXRlbS52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IDpjbGFzcz1cIml0ZW1DbGFzc1wiPlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24taGVhZGVyIHJvdyBpdGVtcy1jZW50ZXJcIj5cbiAgICAgIDxxLWljb25cbiAgICAgICAgY2xhc3M9XCJleHBhbnNpb24taWNvblwiXG4gICAgICAgIDpjbGFzcz1cImV4cGFuZEljb25DbGFzc1wiXG4gICAgICAgIEBjbGljay5zdG9wPVwiaXNFeHBhbmRlZCA9ICFpc0V4cGFuZGVkXCJcbiAgICAgICAgOm5hbWU9XCJpc0V4cGFuZGVkID8gZXhwYW5kZWRJY29uIDogZXhwYW5kSWNvblwiIC8+XG4gICAgICA8c2xvdCBuYW1lPVwiaGVhZGVyXCI+PC9zbG90PlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJleHBhbnNpb24tYm9keVwiPlxuICAgICAgPHNsb3Q+PC9zbG90PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGludGVyZmFjZSBQcm9wcyB7XG4gICAgICBleHBhbmRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kZWRJY29uPzogc3RyaW5nLFxuICAgICAgZXhwYW5kSWNvbkNsYXNzPzogb2JqZWN0IHwgc3RyaW5nXG4gIH1cbiAgd2l0aERlZmF1bHRzKGRlZmluZVByb3BzPFByb3BzPigpLCB7XG4gICAgICBleHBhbmRJY29uOiBcIm1kaS1wbHVzXCIsXG4gICAgICBleHBhbmRlZEljb246IFwibWRpLW1pbnVzXCIsXG4gICAgICBleHBhbmRJY29uQ2xhc3M6IFwiXCJcbiAgfSlcblxuICBjb25zdCBpc0V4cGFuZGVkID0gZGVmaW5lTW9kZWwoeyBkZWZhdWx0OiB0cnVlIH0pXG5cbiAgY29uc3QgaXRlbUNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIGlzRXhwYW5kZWQudmFsdWUgPyBcImV4cGFuc2lvbi1pdGVtIGNvbHVtbiBleHBhbmRlZFwiIDogXCJleHBhbnNpb24taXRlbSBjb2x1bW4gY29sbGFwc2VkXCJcbiAgfSlcbjwvc2NyaXB0PlxuPHN0eWxlIHNjb3BlZD5cbi5jb2xsYXBzZWQgLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBkaXNwbGF5OiBub25lO1xufVxuLmV4cGFuc2lvbi1ib2R5IHtcbiAgICBtYXJnaW4tbGVmdDogMTZweDtcbn1cbi5leHBhbnNpb24taGVhZGVyIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB0cmFuc3BhcmVudDtcbn1cbi5leHBhbnNpb24taGVhZGVyOmhvdmVyIHtcbiAgICBib3JkZXI6IDFweCBkYXNoZWQgI2NjYztcbn1cbi5leHBhbnNpb24taWNvbiB7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfdXNlTW9kZWwiLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX25vcm1hbGl6ZUNsYXNzIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9jcmVhdGVWTm9kZSIsIl93aXRoTW9kaWZpZXJzIiwiX3JlbmRlclNsb3QiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBOEJFLFVBQU0sYUFBYUEsU0FBVyxTQUFBLFlBQWtCO0FBRWhELFVBQU0sWUFBWSxTQUFTLE1BQU07QUFDN0IsYUFBTyxXQUFXLFFBQVEsbUNBQW1DO0FBQUEsSUFDakUsQ0FBQzs7Ozs7O0FBaENNLE1BQUEsYUFBQSxFQUFBLE9BQU0sb0NBQUE7QUFRTixNQUFBLGFBQUEsRUFBQSxPQUFNLGlCQUFBOztzQkFUYkMsbUJBWU0sT0FBQTtBQUFBLElBWkEsT0FBS0MsZUFBRSxPQUFBLFNBQVM7QUFBQSxFQUFBLEdBQUE7QUFBQSxJQUNwQkMsZ0JBT00sT0FQTixZQU9NO0FBQUEsTUFOSkMsWUFJbUQsT0FBQTtBQUFBLFFBSGpELE9BQUtGLGVBQUEsQ0FBQyxrQkFDRSxPQUFBLGVBQWUsQ0FBQTtBQUFBLFFBQ3RCLFNBQUssT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUFHLGNBQUEsQ0FBQSxXQUFPLE9BQUEsYUFBVSxDQUFJLE9BQUEsWUFBVSxDQUFBLE1BQUEsQ0FBQTtBQUFBLFFBQ3BDLE1BQU0sb0JBQWEsT0FBQSxlQUFlLE9BQUE7QUFBQSxNQUFBLEdBQUEsTUFBQSxHQUFBLENBQUEsU0FBQSxNQUFBLENBQUE7QUFBQSxNQUNyQ0MsV0FBMkIsS0FBQSxRQUFBLFVBQUEsQ0FBQSxHQUFBLFFBQUEsSUFBQTtBQUFBLElBQUEsQ0FBQTtBQUFBLElBRTdCSCxnQkFFTSxPQUZOLFlBRU07QUFBQSxNQURKRyxXQUFhLEtBQUEsUUFBQSxXQUFBLENBQUEsR0FBQSxRQUFBLElBQUE7QUFBQSxJQUFBLENBQUE7QUFBQTs7OyJ9
