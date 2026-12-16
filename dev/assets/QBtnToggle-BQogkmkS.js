import { c as createComponent, L as useAlignProps, M as useFormProps, b as computed, N as getBtnDesignAttr, h, Q as QBtn, O as useFormInject, e as hMergeSlot } from "./index-CJavRn58.js";
import { Q as QBtnGroup } from "./QBtnGroup-DIFjvdhN.js";
const QBtnToggle = /* @__PURE__ */ createComponent({
  name: "QBtnToggle",
  props: {
    ...useFormProps,
    modelValue: {
      required: true
    },
    options: {
      type: Array,
      required: true,
      validator: (v) => v.every(
        (opt) => ("label" in opt || "icon" in opt || "slot" in opt) && "value" in opt
      )
    },
    // To avoid seeing the active raise shadow through
    // the transparent button, give it a color (even white)
    color: String,
    textColor: String,
    toggleColor: {
      type: String,
      default: "primary"
    },
    toggleTextColor: String,
    outline: Boolean,
    flat: Boolean,
    unelevated: Boolean,
    rounded: Boolean,
    push: Boolean,
    glossy: Boolean,
    size: String,
    padding: String,
    noCaps: Boolean,
    noWrap: Boolean,
    dense: Boolean,
    readonly: Boolean,
    disable: Boolean,
    align: useAlignProps.align,
    stack: Boolean,
    stretch: Boolean,
    spread: Boolean,
    vertical: Boolean,
    clearable: Boolean,
    ripple: {
      type: [Boolean, Object],
      default: true
    }
  },
  emits: ["update:modelValue", "clear", "click"],
  setup(props, { slots, emit }) {
    const hasActiveValue = computed(
      () => props.options.find((opt) => opt.value === props.modelValue) !== void 0
    );
    const formAttrs = () => ({
      type: "hidden",
      name: props.name,
      value: props.modelValue
    });
    const injectFormInput = useFormInject(formAttrs);
    const btnDesignAttr = computed(() => getBtnDesignAttr(props));
    const btnOptionDesign = computed(() => ({
      rounded: props.rounded,
      dense: props.dense,
      ...btnDesignAttr.value
    }));
    const btnOptions = computed(
      () => props.options.map((item, i) => {
        const { attrs, value, slot, ...opt } = item;
        return {
          slot,
          props: {
            key: i,
            "aria-pressed": value === props.modelValue ? "true" : "false",
            ...attrs,
            ...opt,
            ...btnOptionDesign.value,
            disable: props.disable || opt.disable === true,
            // Options that come from the button specific options first, then from general props
            color: value === props.modelValue ? mergeOpt(opt, "toggleColor") : mergeOpt(opt, "color"),
            textColor: value === props.modelValue ? mergeOpt(opt, "toggleTextColor") : mergeOpt(opt, "textColor"),
            noCaps: mergeOpt(opt, "noCaps") === true,
            noWrap: mergeOpt(opt, "noWrap") === true,
            size: mergeOpt(opt, "size"),
            padding: mergeOpt(opt, "padding"),
            ripple: mergeOpt(opt, "ripple"),
            align: mergeOpt(opt, "align"),
            stack: mergeOpt(opt, "stack") === true,
            stretch: mergeOpt(opt, "stretch") === true,
            onClick(e) {
              set(value, item, e);
            }
          }
        };
      })
    );
    function set(value, opt, e) {
      if (!props.readonly) {
        if (props.modelValue === value) {
          if (props.clearable) {
            emit("update:modelValue", null, null);
            emit("clear");
          }
        } else {
          emit("update:modelValue", value, opt);
        }
        emit("click", e);
      }
    }
    function mergeOpt(opt, key) {
      return opt[key] === void 0 ? props[key] : opt[key];
    }
    function getContent() {
      const child = btnOptions.value.map(
        (opt) => h(QBtn, opt.props, opt.slot !== void 0 ? slots[opt.slot] : void 0)
      );
      if (props.name !== void 0 && !props.disable && hasActiveValue.value) {
        injectFormInput(child, "push");
      }
      return hMergeSlot(slots.default, child);
    }
    return () => h(
      QBtnGroup,
      {
        class: "q-btn-toggle",
        ...btnDesignAttr.value,
        rounded: props.rounded,
        stretch: props.stretch,
        glossy: props.glossy,
        spread: props.spread,
        vertical: props.vertical
      },
      getContent
    );
  }
});
export {
  QBtnToggle as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUJ0blRvZ2dsZS1CUW9na21rUy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9idG4tdG9nZ2xlL1FCdG5Ub2dnbGUuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY29tcHV0ZWQsIGggfSBmcm9tICd2dWUnXG5cbmltcG9ydCBRQnRuIGZyb20gJy4uL2J0bi9RQnRuLmpzJ1xuaW1wb3J0IFFCdG5Hcm91cCBmcm9tICcuLi9idG4tZ3JvdXAvUUJ0bkdyb3VwLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQge1xuICB1c2VGb3JtSW5qZWN0LFxuICB1c2VGb3JtUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWZvcm0vcHJpdmF0ZS51c2UtZm9ybS5qcydcbmltcG9ydCB7IHVzZUFsaWduUHJvcHMgfSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1hbGlnbi91c2UtYWxpZ24uanMnXG5cbmltcG9ydCB7IGhNZXJnZVNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBnZXRCdG5EZXNpZ25BdHRyIH0gZnJvbSAnLi4vYnRuL3VzZS1idG4uanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FCdG5Ub2dnbGUnLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRm9ybVByb3BzLFxuXG4gICAgbW9kZWxWYWx1ZToge1xuICAgICAgcmVxdWlyZWQ6IHRydWVcbiAgICB9LFxuXG4gICAgb3B0aW9uczoge1xuICAgICAgdHlwZTogQXJyYXksXG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICAgIHZhbGlkYXRvcjogdiA9PlxuICAgICAgICB2LmV2ZXJ5KFxuICAgICAgICAgIG9wdCA9PlxuICAgICAgICAgICAgKCdsYWJlbCcgaW4gb3B0IHx8ICdpY29uJyBpbiBvcHQgfHwgJ3Nsb3QnIGluIG9wdCkgJiYgJ3ZhbHVlJyBpbiBvcHRcbiAgICAgICAgKVxuICAgIH0sXG5cbiAgICAvLyBUbyBhdm9pZCBzZWVpbmcgdGhlIGFjdGl2ZSByYWlzZSBzaGFkb3cgdGhyb3VnaFxuICAgIC8vIHRoZSB0cmFuc3BhcmVudCBidXR0b24sIGdpdmUgaXQgYSBjb2xvciAoZXZlbiB3aGl0ZSlcbiAgICBjb2xvcjogU3RyaW5nLFxuICAgIHRleHRDb2xvcjogU3RyaW5nLFxuICAgIHRvZ2dsZUNvbG9yOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAncHJpbWFyeSdcbiAgICB9LFxuICAgIHRvZ2dsZVRleHRDb2xvcjogU3RyaW5nLFxuXG4gICAgb3V0bGluZTogQm9vbGVhbixcbiAgICBmbGF0OiBCb29sZWFuLFxuICAgIHVuZWxldmF0ZWQ6IEJvb2xlYW4sXG4gICAgcm91bmRlZDogQm9vbGVhbixcbiAgICBwdXNoOiBCb29sZWFuLFxuICAgIGdsb3NzeTogQm9vbGVhbixcblxuICAgIHNpemU6IFN0cmluZyxcbiAgICBwYWRkaW5nOiBTdHJpbmcsXG5cbiAgICBub0NhcHM6IEJvb2xlYW4sXG4gICAgbm9XcmFwOiBCb29sZWFuLFxuICAgIGRlbnNlOiBCb29sZWFuLFxuICAgIHJlYWRvbmx5OiBCb29sZWFuLFxuICAgIGRpc2FibGU6IEJvb2xlYW4sXG5cbiAgICBhbGlnbjogdXNlQWxpZ25Qcm9wcy5hbGlnbixcbiAgICBzdGFjazogQm9vbGVhbixcbiAgICBzdHJldGNoOiBCb29sZWFuLFxuXG4gICAgc3ByZWFkOiBCb29sZWFuLFxuICAgIHZlcnRpY2FsOiBCb29sZWFuLFxuXG4gICAgY2xlYXJhYmxlOiBCb29sZWFuLFxuXG4gICAgcmlwcGxlOiB7XG4gICAgICB0eXBlOiBbQm9vbGVhbiwgT2JqZWN0XSxcbiAgICAgIGRlZmF1bHQ6IHRydWVcbiAgICB9XG4gIH0sXG5cbiAgZW1pdHM6IFsndXBkYXRlOm1vZGVsVmFsdWUnLCAnY2xlYXInLCAnY2xpY2snXSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgaGFzQWN0aXZlVmFsdWUgPSBjb21wdXRlZChcbiAgICAgICgpID0+IHByb3BzLm9wdGlvbnMuZmluZChvcHQgPT4gb3B0LnZhbHVlID09PSBwcm9wcy5tb2RlbFZhbHVlKSAhPT0gdm9pZCAwXG4gICAgKVxuXG4gICAgY29uc3QgZm9ybUF0dHJzID0gKCkgPT4gKHtcbiAgICAgIHR5cGU6ICdoaWRkZW4nLFxuICAgICAgbmFtZTogcHJvcHMubmFtZSxcbiAgICAgIHZhbHVlOiBwcm9wcy5tb2RlbFZhbHVlXG4gICAgfSlcblxuICAgIGNvbnN0IGluamVjdEZvcm1JbnB1dCA9IHVzZUZvcm1JbmplY3QoZm9ybUF0dHJzKVxuXG4gICAgY29uc3QgYnRuRGVzaWduQXR0ciA9IGNvbXB1dGVkKCgpID0+IGdldEJ0bkRlc2lnbkF0dHIocHJvcHMpKVxuXG4gICAgY29uc3QgYnRuT3B0aW9uRGVzaWduID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIHJvdW5kZWQ6IHByb3BzLnJvdW5kZWQsXG4gICAgICBkZW5zZTogcHJvcHMuZGVuc2UsXG4gICAgICAuLi5idG5EZXNpZ25BdHRyLnZhbHVlXG4gICAgfSkpXG5cbiAgICBjb25zdCBidG5PcHRpb25zID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLm9wdGlvbnMubWFwKChpdGVtLCBpKSA9PiB7XG4gICAgICAgIGNvbnN0IHsgYXR0cnMsIHZhbHVlLCBzbG90LCAuLi5vcHQgfSA9IGl0ZW1cblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHNsb3QsXG4gICAgICAgICAgcHJvcHM6IHtcbiAgICAgICAgICAgIGtleTogaSxcblxuICAgICAgICAgICAgJ2FyaWEtcHJlc3NlZCc6IHZhbHVlID09PSBwcm9wcy5tb2RlbFZhbHVlID8gJ3RydWUnIDogJ2ZhbHNlJyxcbiAgICAgICAgICAgIC4uLmF0dHJzLFxuICAgICAgICAgICAgLi4ub3B0LFxuICAgICAgICAgICAgLi4uYnRuT3B0aW9uRGVzaWduLnZhbHVlLFxuXG4gICAgICAgICAgICBkaXNhYmxlOiBwcm9wcy5kaXNhYmxlIHx8IG9wdC5kaXNhYmxlID09PSB0cnVlLFxuXG4gICAgICAgICAgICAvLyBPcHRpb25zIHRoYXQgY29tZSBmcm9tIHRoZSBidXR0b24gc3BlY2lmaWMgb3B0aW9ucyBmaXJzdCwgdGhlbiBmcm9tIGdlbmVyYWwgcHJvcHNcbiAgICAgICAgICAgIGNvbG9yOlxuICAgICAgICAgICAgICB2YWx1ZSA9PT0gcHJvcHMubW9kZWxWYWx1ZVxuICAgICAgICAgICAgICAgID8gbWVyZ2VPcHQob3B0LCAndG9nZ2xlQ29sb3InKVxuICAgICAgICAgICAgICAgIDogbWVyZ2VPcHQob3B0LCAnY29sb3InKSxcbiAgICAgICAgICAgIHRleHRDb2xvcjpcbiAgICAgICAgICAgICAgdmFsdWUgPT09IHByb3BzLm1vZGVsVmFsdWVcbiAgICAgICAgICAgICAgICA/IG1lcmdlT3B0KG9wdCwgJ3RvZ2dsZVRleHRDb2xvcicpXG4gICAgICAgICAgICAgICAgOiBtZXJnZU9wdChvcHQsICd0ZXh0Q29sb3InKSxcbiAgICAgICAgICAgIG5vQ2FwczogbWVyZ2VPcHQob3B0LCAnbm9DYXBzJykgPT09IHRydWUsXG4gICAgICAgICAgICBub1dyYXA6IG1lcmdlT3B0KG9wdCwgJ25vV3JhcCcpID09PSB0cnVlLFxuXG4gICAgICAgICAgICBzaXplOiBtZXJnZU9wdChvcHQsICdzaXplJyksXG4gICAgICAgICAgICBwYWRkaW5nOiBtZXJnZU9wdChvcHQsICdwYWRkaW5nJyksXG4gICAgICAgICAgICByaXBwbGU6IG1lcmdlT3B0KG9wdCwgJ3JpcHBsZScpLFxuICAgICAgICAgICAgYWxpZ246IG1lcmdlT3B0KG9wdCwgJ2FsaWduJyksXG4gICAgICAgICAgICBzdGFjazogbWVyZ2VPcHQob3B0LCAnc3RhY2snKSA9PT0gdHJ1ZSxcbiAgICAgICAgICAgIHN0cmV0Y2g6IG1lcmdlT3B0KG9wdCwgJ3N0cmV0Y2gnKSA9PT0gdHJ1ZSxcblxuICAgICAgICAgICAgb25DbGljayhlKSB7XG4gICAgICAgICAgICAgIHNldCh2YWx1ZSwgaXRlbSwgZSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgKVxuXG4gICAgZnVuY3Rpb24gc2V0KHZhbHVlLCBvcHQsIGUpIHtcbiAgICAgIGlmICghcHJvcHMucmVhZG9ubHkpIHtcbiAgICAgICAgaWYgKHByb3BzLm1vZGVsVmFsdWUgPT09IHZhbHVlKSB7XG4gICAgICAgICAgaWYgKHByb3BzLmNsZWFyYWJsZSkge1xuICAgICAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBudWxsLCBudWxsKVxuICAgICAgICAgICAgZW1pdCgnY2xlYXInKVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIHZhbHVlLCBvcHQpXG4gICAgICAgIH1cblxuICAgICAgICBlbWl0KCdjbGljaycsIGUpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gbWVyZ2VPcHQob3B0LCBrZXkpIHtcbiAgICAgIHJldHVybiBvcHRba2V5XSA9PT0gdm9pZCAwID8gcHJvcHNba2V5XSA6IG9wdFtrZXldXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Q29udGVudCgpIHtcbiAgICAgIGNvbnN0IGNoaWxkID0gYnRuT3B0aW9ucy52YWx1ZS5tYXAob3B0ID0+XG4gICAgICAgIGgoUUJ0biwgb3B0LnByb3BzLCBvcHQuc2xvdCAhPT0gdm9pZCAwID8gc2xvdHNbb3B0LnNsb3RdIDogdm9pZCAwKVxuICAgICAgKVxuXG4gICAgICBpZiAocHJvcHMubmFtZSAhPT0gdm9pZCAwICYmICFwcm9wcy5kaXNhYmxlICYmIGhhc0FjdGl2ZVZhbHVlLnZhbHVlKSB7XG4gICAgICAgIGluamVjdEZvcm1JbnB1dChjaGlsZCwgJ3B1c2gnKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaE1lcmdlU2xvdChzbG90cy5kZWZhdWx0LCBjaGlsZClcbiAgICB9XG5cbiAgICByZXR1cm4gKCkgPT5cbiAgICAgIGgoXG4gICAgICAgIFFCdG5Hcm91cCxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiAncS1idG4tdG9nZ2xlJyxcbiAgICAgICAgICAuLi5idG5EZXNpZ25BdHRyLnZhbHVlLFxuICAgICAgICAgIHJvdW5kZWQ6IHByb3BzLnJvdW5kZWQsXG4gICAgICAgICAgc3RyZXRjaDogcHJvcHMuc3RyZXRjaCxcbiAgICAgICAgICBnbG9zc3k6IHByb3BzLmdsb3NzeSxcbiAgICAgICAgICBzcHJlYWQ6IHByb3BzLnNwcmVhZCxcbiAgICAgICAgICB2ZXJ0aWNhbDogcHJvcHMudmVydGljYWxcbiAgICAgICAgfSxcbiAgICAgICAgZ2V0Q29udGVudFxuICAgICAgKVxuICB9XG59KVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBZUEsTUFBQSxhQUE2QixnQ0FBZ0I7QUFBQSxFQUMzQyxNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxHQUFHO0FBQUEsSUFFSCxZQUFZO0FBQUEsTUFDVixVQUFVO0FBQUEsSUFDaEI7QUFBQSxJQUVJLFNBQVM7QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFdBQVcsT0FDVCxFQUFFO0FBQUEsUUFDQSxVQUNHLFdBQVcsT0FBTyxVQUFVLE9BQU8sVUFBVSxRQUFRLFdBQVc7QUFBQSxNQUM3RTtBQUFBLElBQ0E7QUFBQTtBQUFBO0FBQUEsSUFJSSxPQUFPO0FBQUEsSUFDUCxXQUFXO0FBQUEsSUFDWCxhQUFhO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDZjtBQUFBLElBQ0ksaUJBQWlCO0FBQUEsSUFFakIsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFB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
