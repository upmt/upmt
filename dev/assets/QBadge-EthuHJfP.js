import { c as createComponent, b as computed, h, e as hMergeSlot } from "./index-CJavRn58.js";
const alignValues = ["top", "middle", "bottom"];
const QBadge = /* @__PURE__ */ createComponent({
  name: "QBadge",
  props: {
    color: String,
    textColor: String,
    floating: Boolean,
    transparent: Boolean,
    multiLine: Boolean,
    outline: Boolean,
    rounded: Boolean,
    label: [Number, String],
    align: {
      type: String,
      validator: (v) => alignValues.includes(v)
    }
  },
  setup(props, { slots }) {
    const style = computed(
      () => props.align !== void 0 ? { verticalAlign: props.align } : null
    );
    const classes = computed(() => {
      const text = props.outline ? props.color || props.textColor : props.textColor;
      return `q-badge flex inline items-center no-wrap q-badge--${props.multiLine ? "multi" : "single"}-line` + (props.outline ? " q-badge--outline" : props.color !== void 0 ? ` bg-${props.color}` : "") + (text !== void 0 ? ` text-${text}` : "") + (props.floating ? " q-badge--floating" : "") + (props.rounded ? " q-badge--rounded" : "") + (props.transparent ? " q-badge--transparent" : "");
    });
    return () => h(
      "div",
      {
        class: classes.value,
        style: style.value,
        role: "status",
        "aria-label": props.label
      },
      hMergeSlot(slots.default, props.label !== void 0 ? [props.label] : [])
    );
  }
});
export {
  QBadge as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUJhZGdlLUV0aHVISmZQLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2JhZGdlL1FCYWRnZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjb21wdXRlZCwgaCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaE1lcmdlU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuY29uc3QgYWxpZ25WYWx1ZXMgPSBbJ3RvcCcsICdtaWRkbGUnLCAnYm90dG9tJ11cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUJhZGdlJyxcblxuICBwcm9wczoge1xuICAgIGNvbG9yOiBTdHJpbmcsXG4gICAgdGV4dENvbG9yOiBTdHJpbmcsXG5cbiAgICBmbG9hdGluZzogQm9vbGVhbixcbiAgICB0cmFuc3BhcmVudDogQm9vbGVhbixcbiAgICBtdWx0aUxpbmU6IEJvb2xlYW4sXG4gICAgb3V0bGluZTogQm9vbGVhbixcbiAgICByb3VuZGVkOiBCb29sZWFuLFxuXG4gICAgbGFiZWw6IFtOdW1iZXIsIFN0cmluZ10sXG5cbiAgICBhbGlnbjoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgdmFsaWRhdG9yOiB2ID0+IGFsaWduVmFsdWVzLmluY2x1ZGVzKHYpXG4gICAgfVxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzIH0pIHtcbiAgICBjb25zdCBzdHlsZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5hbGlnbiAhPT0gdm9pZCAwID8geyB2ZXJ0aWNhbEFsaWduOiBwcm9wcy5hbGlnbiB9IDogbnVsbFxuICAgIClcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCB0ZXh0ID0gcHJvcHMub3V0bGluZVxuICAgICAgICA/IHByb3BzLmNvbG9yIHx8IHByb3BzLnRleHRDb2xvclxuICAgICAgICA6IHByb3BzLnRleHRDb2xvclxuXG4gICAgICByZXR1cm4gKFxuICAgICAgICAncS1iYWRnZSBmbGV4IGlubGluZSBpdGVtcy1jZW50ZXIgbm8td3JhcCcgK1xuICAgICAgICBgIHEtYmFkZ2UtLSR7cHJvcHMubXVsdGlMaW5lID8gJ211bHRpJyA6ICdzaW5nbGUnfS1saW5lYCArXG4gICAgICAgIChwcm9wcy5vdXRsaW5lXG4gICAgICAgICAgPyAnIHEtYmFkZ2UtLW91dGxpbmUnXG4gICAgICAgICAgOiBwcm9wcy5jb2xvciAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IGAgYmctJHtwcm9wcy5jb2xvcn1gXG4gICAgICAgICAgICA6ICcnKSArXG4gICAgICAgICh0ZXh0ICE9PSB2b2lkIDAgPyBgIHRleHQtJHt0ZXh0fWAgOiAnJykgK1xuICAgICAgICAocHJvcHMuZmxvYXRpbmcgPyAnIHEtYmFkZ2UtLWZsb2F0aW5nJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5yb3VuZGVkID8gJyBxLWJhZGdlLS1yb3VuZGVkJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy50cmFuc3BhcmVudCA/ICcgcS1iYWRnZS0tdHJhbnNwYXJlbnQnIDogJycpXG4gICAgICApXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PlxuICAgICAgaChcbiAgICAgICAgJ2RpdicsXG4gICAgICAgIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogc3R5bGUudmFsdWUsXG4gICAgICAgICAgcm9sZTogJ3N0YXR1cycsXG4gICAgICAgICAgJ2FyaWEtbGFiZWwnOiBwcm9wcy5sYWJlbFxuICAgICAgICB9LFxuICAgICAgICBoTWVyZ2VTbG90KHNsb3RzLmRlZmF1bHQsIHByb3BzLmxhYmVsICE9PSB2b2lkIDAgPyBbcHJvcHMubGFiZWxdIDogW10pXG4gICAgICApXG4gIH1cbn0pXG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUtBLE1BQU0sY0FBYyxDQUFDLE9BQU8sVUFBVSxRQUFRO0FBRTlDLE1BQUEsU0FBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsT0FBTztBQUFBLElBQ1AsV0FBVztBQUFBLElBRVgsVUFBVTtBQUFBLElBQ1YsYUFBYTtBQUFBLElBQ2IsV0FBVztBQUFBLElBQ1gsU0FBUztBQUFBLElBQ1QsU0FBUztBQUFBLElBRVQsT0FBTyxDQUFDLFFBQVEsTUFBTTtBQUFBLElBRXRCLE9BQU87QUFBQSxNQUNMLE1BQU07QUFBQSxNQUNOLFdBQVcsT0FBSyxZQUFZLFNBQVMsQ0FBQztBQUFBLElBQzVDO0FBQUEsRUFDQTtBQUFBLEVBRUUsTUFBTSxPQUFPLEVBQUUsU0FBUztBQUN0QixVQUFNLFFBQVE7QUFBQSxNQUFTLE1BQ3JCLE1BQU0sVUFBVSxTQUFTLEVBQUUsZUFBZSxNQUFNLFVBQVU7QUFBQSxJQUNoRTtBQUVJLFVBQU0sVUFBVSxTQUFTLE1BQU07QUFDN0IsWUFBTSxPQUFPLE1BQU0sVUFDZixNQUFNLFNBQVMsTUFBTSxZQUNyQixNQUFNO0FBRVYsYUFDRSxxREFDYSxNQUFNLFlBQVksVUFBVSxRQUFRLFdBQ2hELE1BQU0sVUFDSCxzQkFDQSxNQUFNLFVBQVUsU0FDZCxPQUFPLE1BQU0sS0FBSyxLQUNsQixPQUNMLFNBQVMsU0FBUyxTQUFTLElBQUksS0FBSyxPQUNwQyxNQUFNLFdBQVcsdUJBQXVCLE9BQ3hDLE1BQU0sVUFBVSxzQkFBc0IsT0FDdEMsTUFBTSxjQUFjLDBCQUEwQjtBQUFBLElBRW5ELENBQUM7QUFFRCxXQUFPLE1BQ0w7QUFBQSxNQUNFO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FBTyxRQUFRO0FBQUEsUUFDZixPQUFPLE1BQU07QUFBQSxRQUNiLE1BQU07QUFBQSxRQUNOLGNBQWMsTUFBTTtBQUFBLE1BQzlCO0FBQUEsTUFDUSxXQUFXLE1BQU0sU0FBUyxNQUFNLFVBQVUsU0FBUyxDQUFDLE1BQU0sS0FBSyxJQUFJLENBQUEsQ0FBRTtBQUFBLElBQzdFO0FBQUEsRUFDRTtBQUNGLENBQUM7IiwieF9nb29nbGVfaWdub3JlTGlzdCI6WzBdfQ==
