import { c as createComponent, b as computed, h, F as hSlot } from "./index-CJavRn58.js";
const QBtnGroup = /* @__PURE__ */ createComponent({
  name: "QBtnGroup",
  props: {
    unelevated: Boolean,
    outline: Boolean,
    flat: Boolean,
    rounded: Boolean,
    square: Boolean,
    push: Boolean,
    stretch: Boolean,
    glossy: Boolean,
    spread: Boolean,
    vertical: Boolean
  },
  setup(props, { slots }) {
    const classes = computed(() => {
      const cls = [
        "unelevated",
        "outline",
        "flat",
        "rounded",
        "square",
        "push",
        "stretch",
        "glossy"
      ].filter((t) => props[t]).map((t) => `q-btn-group--${t}`).join(" ");
      return "q-btn-group no-wrap q-btn-group--" + (props.vertical ? "vertical column" : "horizontal row") + (cls.length !== 0 ? " " + cls : "") + (props.spread ? " q-btn-group--spread" : " inline");
    });
    return () => h("div", { class: classes.value }, hSlot(slots.default));
  }
});
export {
  QBtnGroup as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUJ0bkdyb3VwLURJRmp2ZGhOLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2J0bi1ncm91cC9RQnRuR3JvdXAuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY29tcHV0ZWQsIGggfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRQnRuR3JvdXAnLFxuXG4gIHByb3BzOiB7XG4gICAgdW5lbGV2YXRlZDogQm9vbGVhbixcbiAgICBvdXRsaW5lOiBCb29sZWFuLFxuICAgIGZsYXQ6IEJvb2xlYW4sXG4gICAgcm91bmRlZDogQm9vbGVhbixcbiAgICBzcXVhcmU6IEJvb2xlYW4sXG4gICAgcHVzaDogQm9vbGVhbixcbiAgICBzdHJldGNoOiBCb29sZWFuLFxuICAgIGdsb3NzeTogQm9vbGVhbixcbiAgICBzcHJlYWQ6IEJvb2xlYW4sXG4gICAgdmVydGljYWw6IEJvb2xlYW5cbiAgfSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cyB9KSB7XG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNscyA9IFtcbiAgICAgICAgJ3VuZWxldmF0ZWQnLFxuICAgICAgICAnb3V0bGluZScsXG4gICAgICAgICdmbGF0JyxcbiAgICAgICAgJ3JvdW5kZWQnLFxuICAgICAgICAnc3F1YXJlJyxcbiAgICAgICAgJ3B1c2gnLFxuICAgICAgICAnc3RyZXRjaCcsXG4gICAgICAgICdnbG9zc3knXG4gICAgICBdXG4gICAgICAgIC5maWx0ZXIodCA9PiBwcm9wc1t0XSlcbiAgICAgICAgLm1hcCh0ID0+IGBxLWJ0bi1ncm91cC0tJHt0fWApXG4gICAgICAgIC5qb2luKCcgJylcblxuICAgICAgcmV0dXJuIChcbiAgICAgICAgJ3EtYnRuLWdyb3VwIG5vLXdyYXAgcS1idG4tZ3JvdXAtLScgK1xuICAgICAgICAocHJvcHMudmVydGljYWwgPyAndmVydGljYWwgY29sdW1uJyA6ICdob3Jpem9udGFsIHJvdycpICtcbiAgICAgICAgKGNscy5sZW5ndGggIT09IDAgPyAnICcgKyBjbHMgOiAnJykgK1xuICAgICAgICAocHJvcHMuc3ByZWFkID8gJyBxLWJ0bi1ncm91cC0tc3ByZWFkJyA6ICcgaW5saW5lJylcbiAgICAgIClcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IGgoJ2RpdicsIHsgY2xhc3M6IGNsYXNzZXMudmFsdWUgfSwgaFNsb3Qoc2xvdHMuZGVmYXVsdCkpXG4gIH1cbn0pXG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUtBLE1BQUEsWUFBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsWUFBWTtBQUFBLElBQ1osU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLElBQ04sU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLElBQ1IsTUFBTTtBQUFBLElBQ04sU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLEVBQ2Q7QUFBQSxFQUVFLE1BQU0sT0FBTyxFQUFFLFNBQVM7QUFDdEIsVUFBTSxVQUFVLFNBQVMsTUFBTTtBQUM3QixZQUFNLE1BQU07QUFBQSxRQUNWO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ1IsRUFDUyxPQUFPLE9BQUssTUFBTSxDQUFDLENBQUMsRUFDcEIsSUFBSSxPQUFLLGdCQUFnQixDQUFDLEVBQUUsRUFDNUIsS0FBSyxHQUFHO0FBRVgsYUFDRSx1Q0FDQyxNQUFNLFdBQVcsb0JBQW9CLHFCQUNyQyxJQUFJLFdBQVcsSUFBSSxNQUFNLE1BQU0sT0FDL0IsTUFBTSxTQUFTLHlCQUF5QjtBQUFBLElBRTdDLENBQUM7QUFFRCxXQUFPLE1BQU0sRUFBRSxPQUFPLEVBQUUsT0FBTyxRQUFRLFNBQVMsTUFBTSxNQUFNLE9BQU8sQ0FBQztBQUFBLEVBQ3RFO0FBQ0YsQ0FBQzsiLCJ4X2dvb2dsZV9pZ25vcmVMaXN0IjpbMF19
