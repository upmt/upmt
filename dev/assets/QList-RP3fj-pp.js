import { c as createComponent, H as useDarkProps, b as computed, I as provide, J as listKey, K as useDark, h, F as hSlot, n as useQuasar } from "./index-CJavRn58.js";
const roleAttrExceptions = ["ul", "ol"];
const QList = /* @__PURE__ */ createComponent({
  name: "QList",
  props: {
    ...useDarkProps,
    bordered: Boolean,
    dense: Boolean,
    separator: Boolean,
    padding: Boolean,
    role: String,
    tag: {
      type: String,
      default: "div"
    }
  },
  setup(props, { slots }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const role = computed(
      () => props.role !== void 0 ? props.role : roleAttrExceptions.includes(props.tag) ? null : "list"
    );
    provide(
      listKey,
      computed(() => props.role !== void 0 ? props.role : "list")
    );
    const classes = computed(
      () => "q-list" + (props.bordered ? " q-list--bordered" : "") + (props.dense ? " q-list--dense" : "") + (props.separator ? " q-list--separator" : "") + (isDark() ? " q-list--dark" : "") + (props.padding ? " q-list--padding" : "")
    );
    return () => h(
      props.tag,
      { class: classes.value, role: role.value },
      hSlot(slots.default)
    );
  }
});
export {
  QList as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUxpc3QtUlAzZmotcHAuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvaXRlbS9RTGlzdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjb21wdXRlZCwgaCwgcHJvdmlkZSB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcbmltcG9ydCB7IGxpc3RLZXkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5jb25zdCByb2xlQXR0ckV4Y2VwdGlvbnMgPSBbJ3VsJywgJ29sJ11cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUxpc3QnLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRGFya1Byb3BzLFxuXG4gICAgYm9yZGVyZWQ6IEJvb2xlYW4sXG4gICAgZGVuc2U6IEJvb2xlYW4sXG4gICAgc2VwYXJhdG9yOiBCb29sZWFuLFxuICAgIHBhZGRpbmc6IEJvb2xlYW4sXG5cbiAgICByb2xlOiBTdHJpbmcsXG5cbiAgICB0YWc6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdkaXYnXG4gICAgfVxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzIH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG5cbiAgICBjb25zdCByb2xlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLnJvbGUgIT09IHZvaWQgMFxuICAgICAgICA/IHByb3BzLnJvbGVcbiAgICAgICAgOiByb2xlQXR0ckV4Y2VwdGlvbnMuaW5jbHVkZXMocHJvcHMudGFnKVxuICAgICAgICAgID8gbnVsbCAvLyB1bC9vbCBhbHJlYWR5IGhhdmUgYW4gaW1wbGljaXQgbGlzdCByb2xlXG4gICAgICAgICAgOiAnbGlzdCdcbiAgICApXG5cbiAgICAvLyB0aGUgbGlzdCBzZW1hbnRpY3MgdGhhdCBRSXRlbSBjaGlsZHJlbiBkZXJpdmUgdGhlaXIgZGVmYXVsdCByb2xlIGZyb21cbiAgICBwcm92aWRlKFxuICAgICAgbGlzdEtleSxcbiAgICAgIGNvbXB1dGVkKCgpID0+IChwcm9wcy5yb2xlICE9PSB2b2lkIDAgPyBwcm9wcy5yb2xlIDogJ2xpc3QnKSlcbiAgICApXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1saXN0JyArXG4gICAgICAgIChwcm9wcy5ib3JkZXJlZCA/ICcgcS1saXN0LS1ib3JkZXJlZCcgOiAnJykgK1xuICAgICAgICAocHJvcHMuZGVuc2UgPyAnIHEtbGlzdC0tZGVuc2UnIDogJycpICtcbiAgICAgICAgKHByb3BzLnNlcGFyYXRvciA/ICcgcS1saXN0LS1zZXBhcmF0b3InIDogJycpICtcbiAgICAgICAgKGlzRGFyaygpID8gJyBxLWxpc3QtLWRhcmsnIDogJycpICtcbiAgICAgICAgKHByb3BzLnBhZGRpbmcgPyAnIHEtbGlzdC0tcGFkZGluZycgOiAnJylcbiAgICApXG5cbiAgICByZXR1cm4gKCkgPT5cbiAgICAgIGgoXG4gICAgICAgIHByb3BzLnRhZyxcbiAgICAgICAgeyBjbGFzczogY2xhc3Nlcy52YWx1ZSwgcm9sZTogcm9sZS52YWx1ZSB9LFxuICAgICAgICBoU2xvdChzbG90cy5kZWZhdWx0KVxuICAgICAgKVxuICB9XG59KVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFVQSxNQUFNLHFCQUFxQixDQUFDLE1BQU0sSUFBSTtBQUV0QyxNQUFBLFFBQTZCLGdDQUFnQjtBQUFBLEVBQzNDLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLEdBQUc7QUFBQSxJQUVILFVBQVU7QUFBQSxJQUNWLE9BQU87QUFBQSxJQUNQLFdBQVc7QUFBQSxJQUNYLFNBQVM7QUFBQSxJQUVULE1BQU07QUFBQSxJQUVOLEtBQUs7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJQUNmO0FBQUEsRUFDQTtBQUFBLEVBRUUsTUFBTSxPQUFPLEVBQUUsU0FBUztBQUN0QixVQUFNLEtBQUssVUFBUztBQUNwQixVQUFNLFNBQVMsUUFBUSxPQUFPLEVBQUU7QUFFaEMsVUFBTSxPQUFPO0FBQUEsTUFBUyxNQUNwQixNQUFNLFNBQVMsU0FDWCxNQUFNLE9BQ04sbUJBQW1CLFNBQVMsTUFBTSxHQUFHLElBQ25DLE9BQ0E7QUFBQSxJQUNaO0FBR0k7QUFBQSxNQUNFO0FBQUEsTUFDQSxTQUFTLE1BQU8sTUFBTSxTQUFTLFNBQVMsTUFBTSxPQUFPLE1BQU87QUFBQSxJQUNsRTtBQUVJLFVBQU0sVUFBVTtBQUFBLE1BQ2QsTUFDRSxZQUNDLE1BQU0sV0FBVyxzQkFBc0IsT0FDdkMsTUFBTSxRQUFRLG1CQUFtQixPQUNqQyxNQUFNLFlBQVksdUJBQXVCLE9BQ3pDLE9BQU0sSUFBSyxrQkFBa0IsT0FDN0IsTUFBTSxVQUFVLHFCQUFxQjtBQUFBLElBQzlDO0FBRUksV0FBTyxNQUNMO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixFQUFFLE9BQU8sUUFBUSxPQUFPLE1BQU0sS0FBSyxNQUFLO0FBQUEsTUFDeEMsTUFBTSxNQUFNLE9BQU87QUFBQSxJQUMzQjtBQUFBLEVBQ0U7QUFDRixDQUFDOyIsInhfZ29vZ2xlX2lnbm9yZUxpc3QiOlswXX0=
