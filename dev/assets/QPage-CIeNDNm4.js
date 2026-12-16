import { c as createComponent, P as emptyRenderFn, b as computed, R as inject, n as useQuasar, h, F as hSlot, U as layoutKey, V as pageContainerKey } from "./index-CJavRn58.js";
const QPage = /* @__PURE__ */ createComponent({
  name: "QPage",
  props: {
    padding: Boolean,
    styleFn: Function
  },
  setup(props, { slots }) {
    const $q = useQuasar();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QPage needs to be a deep child of QLayout");
      return emptyRenderFn;
    }
    const $pageContainer = inject(pageContainerKey, emptyRenderFn);
    if ($pageContainer === emptyRenderFn) {
      console.error("QPage needs to be child of QPageContainer");
      return emptyRenderFn;
    }
    const style = computed(() => {
      const offset = ($layout.header.space ? $layout.header.size : 0) + ($layout.footer.space ? $layout.footer.size : 0);
      if (typeof props.styleFn === "function") {
        const height = $layout.isContainer.value ? $layout.containerHeight.value : $q.screen.height;
        return props.styleFn(offset, height);
      }
      return {
        minHeight: $layout.isContainer.value ? $layout.containerHeight.value - offset + "px" : $q.screen.height === 0 ? offset !== 0 ? `calc(100vh - ${offset}px)` : "100vh" : $q.screen.height - offset + "px"
      };
    });
    const classes = computed(
      () => `q-page${props.padding ? " q-layout-padding" : ""}`
    );
    return () => h(
      "main",
      {
        class: classes.value,
        style: style.value
      },
      hSlot(slots.default)
    );
  }
});
export {
  QPage as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVBhZ2UtQ0llTkRObTQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvcGFnZS9RUGFnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjb21wdXRlZCwgaCwgaW5qZWN0IH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQge1xuICBlbXB0eVJlbmRlckZuLFxuICBsYXlvdXRLZXksXG4gIHBhZ2VDb250YWluZXJLZXlcbn0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FQYWdlJyxcblxuICBwcm9wczoge1xuICAgIHBhZGRpbmc6IEJvb2xlYW4sXG4gICAgc3R5bGVGbjogRnVuY3Rpb25cbiAgfSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cyB9KSB7XG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3QgJGxheW91dCA9IGluamVjdChsYXlvdXRLZXksIGVtcHR5UmVuZGVyRm4pXG4gICAgaWYgKCRsYXlvdXQgPT09IGVtcHR5UmVuZGVyRm4pIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1FQYWdlIG5lZWRzIHRvIGJlIGEgZGVlcCBjaGlsZCBvZiBRTGF5b3V0JylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgY29uc3QgJHBhZ2VDb250YWluZXIgPSBpbmplY3QocGFnZUNvbnRhaW5lcktleSwgZW1wdHlSZW5kZXJGbilcbiAgICBpZiAoJHBhZ2VDb250YWluZXIgPT09IGVtcHR5UmVuZGVyRm4pIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1FQYWdlIG5lZWRzIHRvIGJlIGNoaWxkIG9mIFFQYWdlQ29udGFpbmVyJylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBvZmZzZXQgPVxuICAgICAgICAoJGxheW91dC5oZWFkZXIuc3BhY2UgPyAkbGF5b3V0LmhlYWRlci5zaXplIDogMCkgK1xuICAgICAgICAoJGxheW91dC5mb290ZXIuc3BhY2UgPyAkbGF5b3V0LmZvb3Rlci5zaXplIDogMClcblxuICAgICAgaWYgKHR5cGVvZiBwcm9wcy5zdHlsZUZuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGNvbnN0IGhlaWdodCA9ICRsYXlvdXQuaXNDb250YWluZXIudmFsdWVcbiAgICAgICAgICA/ICRsYXlvdXQuY29udGFpbmVySGVpZ2h0LnZhbHVlXG4gICAgICAgICAgOiAkcS5zY3JlZW4uaGVpZ2h0XG5cbiAgICAgICAgcmV0dXJuIHByb3BzLnN0eWxlRm4ob2Zmc2V0LCBoZWlnaHQpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIG1pbkhlaWdodDogJGxheW91dC5pc0NvbnRhaW5lci52YWx1ZVxuICAgICAgICAgID8gJGxheW91dC5jb250YWluZXJIZWlnaHQudmFsdWUgLSBvZmZzZXQgKyAncHgnXG4gICAgICAgICAgOiAkcS5zY3JlZW4uaGVpZ2h0ID09PSAwXG4gICAgICAgICAgICA/IG9mZnNldCAhPT0gMFxuICAgICAgICAgICAgICA/IGBjYWxjKDEwMHZoIC0gJHtvZmZzZXR9cHgpYFxuICAgICAgICAgICAgICA6ICcxMDB2aCdcbiAgICAgICAgICAgIDogJHEuc2NyZWVuLmhlaWdodCAtIG9mZnNldCArICdweCdcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT4gYHEtcGFnZSR7cHJvcHMucGFkZGluZyA/ICcgcS1sYXlvdXQtcGFkZGluZycgOiAnJ31gXG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnbWFpbicsXG4gICAgICAgIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogc3R5bGUudmFsdWVcbiAgICAgICAgfSxcbiAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgIClcbiAgfVxufSlcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBWUEsTUFBQSxRQUE2QixnQ0FBZ0I7QUFBQSxFQUMzQyxNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxTQUFTO0FBQUEsSUFDVCxTQUFTO0FBQUEsRUFDYjtBQUFBLEVBRUUsTUFBTSxPQUFPLEVBQUUsU0FBUztBQUN0QixVQUFNLEtBQUssVUFBUztBQUVwQixVQUFNLFVBQVUsT0FBTyxXQUFXLGFBQWE7QUFDL0MsUUFBSSxZQUFZLGVBQWU7QUFDN0IsY0FBUSxNQUFNLDJDQUEyQztBQUN6RCxhQUFPO0FBQUEsSUFDVDtBQUVBLFVBQU0saUJBQWlCLE9BQU8sa0JBQWtCLGFBQWE7QUFDN0QsUUFBSSxtQkFBbUIsZUFBZTtBQUNwQyxjQUFRLE1BQU0sMkNBQTJDO0FBQ3pELGFBQU87QUFBQSxJQUNUO0FBRUEsVUFBTSxRQUFRLFNBQVMsTUFBTTtBQUMzQixZQUFNLFVBQ0gsUUFBUSxPQUFPLFFBQVEsUUFBUSxPQUFPLE9BQU8sTUFDN0MsUUFBUSxPQUFPLFFBQVEsUUFBUSxPQUFPLE9BQU87QUFFaEQsVUFBSSxPQUFPLE1BQU0sWUFBWSxZQUFZO0FBQ3ZDLGNBQU0sU0FBUyxRQUFRLFlBQVksUUFDL0IsUUFBUSxnQkFBZ0IsUUFDeEIsR0FBRyxPQUFPO0FBRWQsZUFBTyxNQUFNLFFBQVEsUUFBUSxNQUFNO0FBQUEsTUFDckM7QUFFQSxhQUFPO0FBQUEsUUFDTCxXQUFXLFFBQVEsWUFBWSxRQUMzQixRQUFRLGdCQUFnQixRQUFRLFNBQVMsT0FDekMsR0FBRyxPQUFPLFdBQVcsSUFDbkIsV0FBVyxJQUNULGdCQUFnQixNQUFNLFFBQ3RCLFVBQ0YsR0FBRyxPQUFPLFNBQVMsU0FBUztBQUFBLE1BQzFDO0FBQUEsSUFDSSxDQUFDO0FBRUQsVUFBTSxVQUFVO0FBQUEsTUFDZCxNQUFNLFNBQVMsTUFBTSxVQUFVLHNCQUFzQixFQUFFO0FBQUEsSUFDN0Q7QUFFSSxXQUFPLE1BQ0w7QUFBQSxNQUNFO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FBTyxRQUFRO0FBQUEsUUFDZixPQUFPLE1BQU07QUFBQSxNQUN2QjtBQUFBLE1BQ1EsTUFBTSxNQUFNLE9BQU87QUFBQSxJQUMzQjtBQUFBLEVBQ0U7QUFDRixDQUFDOyIsInhfZ29vZ2xlX2lnbm9yZUxpc3QiOlswXX0=
