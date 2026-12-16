import { c as createComponent, ab as useSizeProps, H as useDarkProps, b as computed, n as useQuasar, K as useDark, ac as createSizeStyle, a8 as withDirectives, ad as Ripple, h, ae as stopAndPrevent, af as QIcon, ag as hMergeSlotSafely, F as hSlot } from "./index-CJavRn58.js";
function preventSpace(e) {
  if (e.keyCode === 32) stopAndPrevent(e);
}
const defaultSizes = {
  xs: 8,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 24
};
const getSizeStyle = /* @__PURE__ */ createSizeStyle(defaultSizes);
const QChip = /* @__PURE__ */ createComponent({
  name: "QChip",
  props: {
    ...useDarkProps,
    ...useSizeProps,
    dense: Boolean,
    icon: String,
    iconRight: String,
    iconRemove: String,
    iconSelected: String,
    label: [String, Number],
    color: String,
    textColor: String,
    modelValue: {
      type: Boolean,
      default: true
    },
    selected: {
      type: Boolean,
      default: null
    },
    square: Boolean,
    outline: Boolean,
    clickable: {
      type: Boolean,
      default: null
    },
    // declared as a prop (and "click" left out of emits, as the API
    // validator forbids declaring both) so the presence of a click
    // listener is observable: it implies clickability when the
    // clickable prop is not set
    onClick: Function,
    removable: Boolean,
    removeAriaLabel: String,
    tabindex: [String, Number],
    disable: Boolean,
    ripple: {
      type: [Boolean, Object],
      default: true
    }
  },
  emits: ["update:modelValue", "update:selected", "remove"],
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const hasLeftIcon = computed(() => props.selected || props.icon !== void 0);
    const leftIcon = computed(
      () => props.selected ? props.iconSelected || $q.iconSet.chip.selected : props.icon
    );
    const removeIcon = computed(
      () => props.iconRemove || $q.iconSet.chip.remove
    );
    const isActionable = computed(
      () => (props.clickable === null ? props.onClick !== void 0 : props.clickable) || props.selected !== null
    );
    const isClickable = computed(() => !props.disable && isActionable.value);
    const classes = computed(() => {
      const text = props.outline ? props.color || props.textColor : props.textColor;
      return "q-chip row inline no-wrap items-center" + (!props.outline && props.color !== void 0 ? ` bg-${props.color}` : "") + (text ? ` text-${text} q-chip--colored` : "") + (props.disable ? " disabled" : "") + (props.dense ? " q-chip--dense" : "") + (props.outline ? " q-chip--outline" : "") + (props.selected ? " q-chip--selected" : "") + (isClickable.value ? " q-chip--clickable cursor-pointer non-selectable q-hoverable" : "") + (props.square ? " q-chip--square" : "") + (isDark() ? " q-chip--dark q-dark" : "");
    });
    const attributes = computed(() => {
      const chip = props.disable ? { role: "button", tabindex: -1, "aria-disabled": "true" } : {
        role: "button",
        tabindex: props.tabindex || 0,
        // aria-pressed only for actual toggle chips —
        // plain action chips must not announce as (unpressed) toggles
        ...props.selected !== null ? { "aria-pressed": props.selected ? "true" : "false" } : {}
      };
      const remove = {
        role: "button",
        "aria-hidden": "false",
        "aria-label": props.removeAriaLabel || $q.lang.label.remove,
        ...props.disable ? { tabindex: -1, "aria-disabled": "true" } : { tabindex: props.tabindex || 0 }
      };
      return { chip, remove };
    });
    function onKeyup(e) {
      if ([13, 32].includes(e.keyCode)) {
        onClick(e);
        stopAndPrevent(e);
      }
    }
    function onClick(e) {
      if (!props.disable) {
        emit("update:selected", !props.selected);
        emit("click", e);
      }
    }
    function onRemove(e) {
      if (e.keyCode === void 0 || [13, 32].includes(e.keyCode)) {
        stopAndPrevent(e);
        if (!props.disable) {
          emit("update:modelValue", false);
          emit("remove");
        }
      }
    }
    function getContent() {
      const child = [];
      if (isClickable.value) {
        child.push(h("div", { class: "q-focus-helper" }));
      }
      if (hasLeftIcon.value) {
        child.push(
          h(QIcon, {
            class: "q-chip__icon q-chip__icon--left",
            name: leftIcon.value
          })
        );
      }
      const label = props.label !== void 0 ? [h("div", { class: "ellipsis" }, [props.label])] : void 0;
      child.push(
        h(
          "div",
          {
            class: "q-chip__content col row no-wrap items-center q-anchor--skip"
          },
          hMergeSlotSafely(slots.default, label)
        )
      );
      if (props.iconRight) {
        child.push(
          h(QIcon, {
            class: "q-chip__icon q-chip__icon--right",
            name: props.iconRight
          })
        );
      }
      if (props.removable) {
        child.push(
          h(QIcon, {
            class: "q-chip__icon q-chip__icon--remove cursor-pointer",
            name: removeIcon.value,
            ...attributes.value.remove,
            onClick: onRemove,
            onKeydown: preventSpace,
            onKeyup: onRemove
          })
        );
      }
      return child;
    }
    return () => {
      if (!props.modelValue) return;
      const data = { class: classes.value };
      if (props.size !== void 0) {
        data.style = getSizeStyle(props.size);
      }
      if (isActionable.value) {
        Object.assign(data, attributes.value.chip);
      }
      if (isClickable.value) {
        Object.assign(data, {
          onClick,
          onKeydown: preventSpace,
          onKeyup
        });
      }
      return withDirectives(h("div", data, getContent()), [
        [Ripple, props.disable || props.ripple === false ? false : props.ripple]
      ]);
    };
  }
});
const QItemLabel = /* @__PURE__ */ createComponent({
  name: "QItemLabel",
  props: {
    overline: Boolean,
    caption: Boolean,
    header: Boolean,
    lines: [Number, String]
  },
  setup(props, { slots }) {
    const parsedLines = computed(() => Number.parseInt(props.lines, 10));
    const classes = computed(
      () => "q-item__label" + (props.overline ? " q-item__label--overline text-overline" : "") + (props.caption ? " q-item__label--caption text-caption" : "") + (props.header ? " q-item__label--header" : "") + (parsedLines.value === 1 ? " ellipsis" : "")
    );
    const style = computed(
      () => props.lines !== void 0 && parsedLines.value > 1 ? {
        overflow: "hidden",
        display: "-webkit-box",
        "-webkit-box-orient": "vertical",
        "-webkit-line-clamp": parsedLines.value
      } : null
    );
    return () => h(
      "div",
      {
        style: style.value,
        class: classes.value
      },
      hSlot(slots.default)
    );
  }
});
export {
  QChip as Q,
  QItemLabel as a
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUl0ZW1MYWJlbC1tOEVub29Ucy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9jaGlwL1FDaGlwLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9pdGVtL1FJdGVtTGFiZWwuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY29tcHV0ZWQsIGgsIHdpdGhEaXJlY3RpdmVzIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUUljb24gZnJvbSAnLi4vaWNvbi9RSWNvbi5qcydcblxuaW1wb3J0IFJpcHBsZSBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL3JpcHBsZS9SaXBwbGUuanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQge1xuICBjcmVhdGVTaXplU3R5bGUsXG4gIHVzZVNpemVQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1zaXplL3VzZS1zaXplLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBzdG9wQW5kUHJldmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgaE1lcmdlU2xvdFNhZmVseSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZnVuY3Rpb24gcHJldmVudFNwYWNlKGUpIHtcbiAgaWYgKGUua2V5Q29kZSA9PT0gMzIpIHN0b3BBbmRQcmV2ZW50KGUpXG59XG5cbmV4cG9ydCBjb25zdCBkZWZhdWx0U2l6ZXMgPSB7XG4gIHhzOiA4LFxuICBzbTogMTAsXG4gIG1kOiAxNCxcbiAgbGc6IDIwLFxuICB4bDogMjRcbn1cblxuY29uc3QgZ2V0U2l6ZVN0eWxlID0gLyojX19QVVJFX18qLyBjcmVhdGVTaXplU3R5bGUoZGVmYXVsdFNpemVzKVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRQ2hpcCcsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VEYXJrUHJvcHMsXG4gICAgLi4udXNlU2l6ZVByb3BzLFxuXG4gICAgZGVuc2U6IEJvb2xlYW4sXG5cbiAgICBpY29uOiBTdHJpbmcsXG4gICAgaWNvblJpZ2h0OiBTdHJpbmcsXG4gICAgaWNvblJlbW92ZTogU3RyaW5nLFxuICAgIGljb25TZWxlY3RlZDogU3RyaW5nLFxuICAgIGxhYmVsOiBbU3RyaW5nLCBOdW1iZXJdLFxuXG4gICAgY29sb3I6IFN0cmluZyxcbiAgICB0ZXh0Q29sb3I6IFN0cmluZyxcblxuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiB0cnVlXG4gICAgfSxcbiAgICBzZWxlY3RlZDoge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6IG51bGxcbiAgICB9LFxuXG4gICAgc3F1YXJlOiBCb29sZWFuLFxuICAgIG91dGxpbmU6IEJvb2xlYW4sXG4gICAgY2xpY2thYmxlOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogbnVsbFxuICAgIH0sXG4gICAgLy8gZGVjbGFyZWQgYXMgYSBwcm9wIChhbmQgXCJjbGlja1wiIGxlZnQgb3V0IG9mIGVtaXRzLCBhcyB0aGUgQVBJXG4gICAgLy8gdmFsaWRhdG9yIGZvcmJpZHMgZGVjbGFyaW5nIGJvdGgpIHNvIHRoZSBwcmVzZW5jZSBvZiBhIGNsaWNrXG4gICAgLy8gbGlzdGVuZXIgaXMgb2JzZXJ2YWJsZTogaXQgaW1wbGllcyBjbGlja2FiaWxpdHkgd2hlbiB0aGVcbiAgICAvLyBjbGlja2FibGUgcHJvcCBpcyBub3Qgc2V0XG4gICAgb25DbGljazogRnVuY3Rpb24sXG4gICAgcmVtb3ZhYmxlOiBCb29sZWFuLFxuXG4gICAgcmVtb3ZlQXJpYUxhYmVsOiBTdHJpbmcsXG5cbiAgICB0YWJpbmRleDogW1N0cmluZywgTnVtYmVyXSxcbiAgICBkaXNhYmxlOiBCb29sZWFuLFxuXG4gICAgcmlwcGxlOiB7XG4gICAgICB0eXBlOiBbQm9vbGVhbiwgT2JqZWN0XSxcbiAgICAgIGRlZmF1bHQ6IHRydWVcbiAgICB9XG4gIH0sXG5cbiAgZW1pdHM6IFsndXBkYXRlOm1vZGVsVmFsdWUnLCAndXBkYXRlOnNlbGVjdGVkJywgJ3JlbW92ZSddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG5cbiAgICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcblxuICAgIGNvbnN0IGhhc0xlZnRJY29uID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuc2VsZWN0ZWQgfHwgcHJvcHMuaWNvbiAhPT0gdm9pZCAwKVxuXG4gICAgY29uc3QgbGVmdEljb24gPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuc2VsZWN0ZWRcbiAgICAgICAgPyBwcm9wcy5pY29uU2VsZWN0ZWQgfHwgJHEuaWNvblNldC5jaGlwLnNlbGVjdGVkXG4gICAgICAgIDogcHJvcHMuaWNvblxuICAgIClcblxuICAgIGNvbnN0IHJlbW92ZUljb24gPSBjb21wdXRlZChcbiAgICAgICgpID0+IHByb3BzLmljb25SZW1vdmUgfHwgJHEuaWNvblNldC5jaGlwLnJlbW92ZVxuICAgIClcblxuICAgIGNvbnN0IGlzQWN0aW9uYWJsZSA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgKHByb3BzLmNsaWNrYWJsZSA9PT0gbnVsbFxuICAgICAgICAgID8gcHJvcHMub25DbGljayAhPT0gdm9pZCAwXG4gICAgICAgICAgOiBwcm9wcy5jbGlja2FibGUpIHx8IHByb3BzLnNlbGVjdGVkICE9PSBudWxsXG4gICAgKVxuICAgIGNvbnN0IGlzQ2xpY2thYmxlID0gY29tcHV0ZWQoKCkgPT4gIXByb3BzLmRpc2FibGUgJiYgaXNBY3Rpb25hYmxlLnZhbHVlKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IHRleHQgPSBwcm9wcy5vdXRsaW5lXG4gICAgICAgID8gcHJvcHMuY29sb3IgfHwgcHJvcHMudGV4dENvbG9yXG4gICAgICAgIDogcHJvcHMudGV4dENvbG9yXG5cbiAgICAgIHJldHVybiAoXG4gICAgICAgICdxLWNoaXAgcm93IGlubGluZSBuby13cmFwIGl0ZW1zLWNlbnRlcicgK1xuICAgICAgICAoIXByb3BzLm91dGxpbmUgJiYgcHJvcHMuY29sb3IgIT09IHZvaWQgMCA/IGAgYmctJHtwcm9wcy5jb2xvcn1gIDogJycpICtcbiAgICAgICAgKHRleHQgPyBgIHRleHQtJHt0ZXh0fSBxLWNoaXAtLWNvbG9yZWRgIDogJycpICtcbiAgICAgICAgKHByb3BzLmRpc2FibGUgPyAnIGRpc2FibGVkJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5kZW5zZSA/ICcgcS1jaGlwLS1kZW5zZScgOiAnJykgK1xuICAgICAgICAocHJvcHMub3V0bGluZSA/ICcgcS1jaGlwLS1vdXRsaW5lJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5zZWxlY3RlZCA/ICcgcS1jaGlwLS1zZWxlY3RlZCcgOiAnJykgK1xuICAgICAgICAoaXNDbGlja2FibGUudmFsdWVcbiAgICAgICAgICA/ICcgcS1jaGlwLS1jbGlja2FibGUgY3Vyc29yLXBvaW50ZXIgbm9uLXNlbGVjdGFibGUgcS1ob3ZlcmFibGUnXG4gICAgICAgICAgOiAnJykgK1xuICAgICAgICAocHJvcHMuc3F1YXJlID8gJyBxLWNoaXAtLXNxdWFyZScgOiAnJykgK1xuICAgICAgICAoaXNEYXJrKCkgPyAnIHEtY2hpcC0tZGFyayBxLWRhcmsnIDogJycpXG4gICAgICApXG4gICAgfSlcblxuICAgIGNvbnN0IGF0dHJpYnV0ZXMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBjaGlwID0gcHJvcHMuZGlzYWJsZVxuICAgICAgICA/IHsgcm9sZTogJ2J1dHRvbicsIHRhYmluZGV4OiAtMSwgJ2FyaWEtZGlzYWJsZWQnOiAndHJ1ZScgfVxuICAgICAgICA6IHtcbiAgICAgICAgICAgIHJvbGU6ICdidXR0b24nLFxuICAgICAgICAgICAgdGFiaW5kZXg6IHByb3BzLnRhYmluZGV4IHx8IDAsXG4gICAgICAgICAgICAvLyBhcmlhLXByZXNzZWQgb25seSBmb3IgYWN0dWFsIHRvZ2dsZSBjaGlwcyDigJRcbiAgICAgICAgICAgIC8vIHBsYWluIGFjdGlvbiBjaGlwcyBtdXN0IG5vdCBhbm5vdW5jZSBhcyAodW5wcmVzc2VkKSB0b2dnbGVzXG4gICAgICAgICAgICAuLi4ocHJvcHMuc2VsZWN0ZWQgIT09IG51bGxcbiAgICAgICAgICAgICAgPyB7ICdhcmlhLXByZXNzZWQnOiBwcm9wcy5zZWxlY3RlZCA/ICd0cnVlJyA6ICdmYWxzZScgfVxuICAgICAgICAgICAgICA6IHt9KVxuICAgICAgICAgIH1cblxuICAgICAgY29uc3QgcmVtb3ZlID0ge1xuICAgICAgICByb2xlOiAnYnV0dG9uJyxcbiAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ2ZhbHNlJyxcbiAgICAgICAgJ2FyaWEtbGFiZWwnOiBwcm9wcy5yZW1vdmVBcmlhTGFiZWwgfHwgJHEubGFuZy5sYWJlbC5yZW1vdmUsXG4gICAgICAgIC4uLihwcm9wcy5kaXNhYmxlXG4gICAgICAgICAgPyB7IHRhYmluZGV4OiAtMSwgJ2FyaWEtZGlzYWJsZWQnOiAndHJ1ZScgfVxuICAgICAgICAgIDogeyB0YWJpbmRleDogcHJvcHMudGFiaW5kZXggfHwgMCB9KVxuICAgICAgfVxuXG4gICAgICByZXR1cm4geyBjaGlwLCByZW1vdmUgfVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBvbktleXVwKGUpIHtcbiAgICAgIGlmIChbMTMsIDMyXS5pbmNsdWRlcyhlLmtleUNvZGUpKSB7XG4gICAgICAgIG9uQ2xpY2soZSlcbiAgICAgICAgc3RvcEFuZFByZXZlbnQoZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNsaWNrKGUpIHtcbiAgICAgIGlmICghcHJvcHMuZGlzYWJsZSkge1xuICAgICAgICBlbWl0KCd1cGRhdGU6c2VsZWN0ZWQnLCAhcHJvcHMuc2VsZWN0ZWQpXG4gICAgICAgIGVtaXQoJ2NsaWNrJywgZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblJlbW92ZShlKSB7XG4gICAgICBpZiAoZS5rZXlDb2RlID09PSB2b2lkIDAgfHwgWzEzLCAzMl0uaW5jbHVkZXMoZS5rZXlDb2RlKSkge1xuICAgICAgICBzdG9wQW5kUHJldmVudChlKVxuICAgICAgICBpZiAoIXByb3BzLmRpc2FibGUpIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGZhbHNlKVxuICAgICAgICAgIGVtaXQoJ3JlbW92ZScpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRDb250ZW50KCkge1xuICAgICAgY29uc3QgY2hpbGQgPSBbXVxuXG4gICAgICBpZiAoaXNDbGlja2FibGUudmFsdWUpIHtcbiAgICAgICAgY2hpbGQucHVzaChoKCdkaXYnLCB7IGNsYXNzOiAncS1mb2N1cy1oZWxwZXInIH0pKVxuICAgICAgfVxuXG4gICAgICBpZiAoaGFzTGVmdEljb24udmFsdWUpIHtcbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKFFJY29uLCB7XG4gICAgICAgICAgICBjbGFzczogJ3EtY2hpcF9faWNvbiBxLWNoaXBfX2ljb24tLWxlZnQnLFxuICAgICAgICAgICAgbmFtZTogbGVmdEljb24udmFsdWVcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxhYmVsID1cbiAgICAgICAgcHJvcHMubGFiZWwgIT09IHZvaWQgMFxuICAgICAgICAgID8gW2goJ2RpdicsIHsgY2xhc3M6ICdlbGxpcHNpcycgfSwgW3Byb3BzLmxhYmVsXSldXG4gICAgICAgICAgOiB2b2lkIDBcblxuICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgaChcbiAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBjbGFzczogJ3EtY2hpcF9fY29udGVudCBjb2wgcm93IG5vLXdyYXAgaXRlbXMtY2VudGVyIHEtYW5jaG9yLS1za2lwJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAgaE1lcmdlU2xvdFNhZmVseShzbG90cy5kZWZhdWx0LCBsYWJlbClcbiAgICAgICAgKVxuICAgICAgKVxuXG4gICAgICBpZiAocHJvcHMuaWNvblJpZ2h0KSB7XG4gICAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgICAgaChRSWNvbiwge1xuICAgICAgICAgICAgY2xhc3M6ICdxLWNoaXBfX2ljb24gcS1jaGlwX19pY29uLS1yaWdodCcsXG4gICAgICAgICAgICBuYW1lOiBwcm9wcy5pY29uUmlnaHRcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChwcm9wcy5yZW1vdmFibGUpIHtcbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKFFJY29uLCB7XG4gICAgICAgICAgICBjbGFzczogJ3EtY2hpcF9faWNvbiBxLWNoaXBfX2ljb24tLXJlbW92ZSBjdXJzb3ItcG9pbnRlcicsXG4gICAgICAgICAgICBuYW1lOiByZW1vdmVJY29uLnZhbHVlLFxuICAgICAgICAgICAgLi4uYXR0cmlidXRlcy52YWx1ZS5yZW1vdmUsXG4gICAgICAgICAgICBvbkNsaWNrOiBvblJlbW92ZSxcbiAgICAgICAgICAgIG9uS2V5ZG93bjogcHJldmVudFNwYWNlLFxuICAgICAgICAgICAgb25LZXl1cDogb25SZW1vdmVcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBjaGlsZFxuICAgIH1cblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAoIXByb3BzLm1vZGVsVmFsdWUpIHJldHVyblxuXG4gICAgICBjb25zdCBkYXRhID0geyBjbGFzczogY2xhc3Nlcy52YWx1ZSB9XG4gICAgICBpZiAocHJvcHMuc2l6ZSAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGRhdGEuc3R5bGUgPSBnZXRTaXplU3R5bGUocHJvcHMuc2l6ZSlcbiAgICAgIH1cblxuICAgICAgaWYgKGlzQWN0aW9uYWJsZS52YWx1ZSkge1xuICAgICAgICAvLyBhIGRpc2FibGVkIGFjdGlvbmFibGUgY2hpcCBrZWVwcyBpdHMgcm9sZSAocGVyY2VpdmFibGUsXG4gICAgICAgIC8vIGFubm91bmNlZCBhcyBkaW1tZWQpIGJ1dCBsZWF2ZXMgdGhlIHRhYiBvcmRlclxuICAgICAgICBPYmplY3QuYXNzaWduKGRhdGEsIGF0dHJpYnV0ZXMudmFsdWUuY2hpcClcbiAgICAgIH1cblxuICAgICAgaWYgKGlzQ2xpY2thYmxlLnZhbHVlKSB7XG4gICAgICAgIE9iamVjdC5hc3NpZ24oZGF0YSwge1xuICAgICAgICAgIG9uQ2xpY2ssXG4gICAgICAgICAgb25LZXlkb3duOiBwcmV2ZW50U3BhY2UsXG4gICAgICAgICAgb25LZXl1cFxuICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICAvLyBzYW1lIHNoYXBlIGFzIFFCdG46IFJpcHBsZSBzdGF5cyBhdHRhY2hlZCBhbmQgaXMgc3dpdGNoZWQgb2ZmIHRocm91Z2hcbiAgICAgIC8vIGl0cyB2YWx1ZSwgc28gdG9nZ2xpbmcgZGlzYWJsZSBuZXZlciByZS1jcmVhdGVzIHRoZSBjb250ZW50XG4gICAgICByZXR1cm4gd2l0aERpcmVjdGl2ZXMoaCgnZGl2JywgZGF0YSwgZ2V0Q29udGVudCgpKSwgW1xuICAgICAgICBbUmlwcGxlLCBwcm9wcy5kaXNhYmxlIHx8IHByb3BzLnJpcHBsZSA9PT0gZmFsc2UgPyBmYWxzZSA6IHByb3BzLnJpcHBsZV1cbiAgICAgIF0pXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQsIGggfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRSXRlbUxhYmVsJyxcblxuICBwcm9wczoge1xuICAgIG92ZXJsaW5lOiBCb29sZWFuLFxuICAgIGNhcHRpb246IEJvb2xlYW4sXG4gICAgaGVhZGVyOiBCb29sZWFuLFxuICAgIGxpbmVzOiBbTnVtYmVyLCBTdHJpbmddXG4gIH0sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IHBhcnNlZExpbmVzID0gY29tcHV0ZWQoKCkgPT4gTnVtYmVyLnBhcnNlSW50KHByb3BzLmxpbmVzLCAxMCkpXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1pdGVtX19sYWJlbCcgK1xuICAgICAgICAocHJvcHMub3ZlcmxpbmUgPyAnIHEtaXRlbV9fbGFiZWwtLW92ZXJsaW5lIHRleHQtb3ZlcmxpbmUnIDogJycpICtcbiAgICAgICAgKHByb3BzLmNhcHRpb24gPyAnIHEtaXRlbV9fbGFiZWwtLWNhcHRpb24gdGV4dC1jYXB0aW9uJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5oZWFkZXIgPyAnIHEtaXRlbV9fbGFiZWwtLWhlYWRlcicgOiAnJykgK1xuICAgICAgICAocGFyc2VkTGluZXMudmFsdWUgPT09IDEgPyAnIGVsbGlwc2lzJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IHN0eWxlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLmxpbmVzICE9PSB2b2lkIDAgJiYgcGFyc2VkTGluZXMudmFsdWUgPiAxXG4gICAgICAgID8ge1xuICAgICAgICAgICAgb3ZlcmZsb3c6ICdoaWRkZW4nLFxuICAgICAgICAgICAgZGlzcGxheTogJy13ZWJraXQtYm94JyxcbiAgICAgICAgICAgICctd2Via2l0LWJveC1vcmllbnQnOiAndmVydGljYWwnLFxuICAgICAgICAgICAgJy13ZWJraXQtbGluZS1jbGFtcCc6IHBhcnNlZExpbmVzLnZhbHVlXG4gICAgICAgICAgfVxuICAgICAgICA6IG51bGxcbiAgICApXG5cbiAgICByZXR1cm4gKCkgPT5cbiAgICAgIGgoXG4gICAgICAgICdkaXYnLFxuICAgICAgICB7XG4gICAgICAgICAgc3R5bGU6IHN0eWxlLnZhbHVlLFxuICAgICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlXG4gICAgICAgIH0sXG4gICAgICAgIGhTbG90KHNsb3RzLmRlZmF1bHQpXG4gICAgICApXG4gIH1cbn0pXG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQW1CQSxTQUFTLGFBQWEsR0FBRztBQUN2QixNQUFJLEVBQUUsWUFBWSxHQUFJLGdCQUFlLENBQUM7QUFDeEM7QUFFTyxNQUFNLGVBQWU7QUFBQSxFQUMxQixJQUFJO0FBQUEsRUFDSixJQUFJO0FBQUEsRUFDSixJQUFJO0FBQUEsRUFDSixJQUFJO0FBQUEsRUFDSixJQUFJO0FBQ047QUFFQSxNQUFNLGVBQTZCLGdDQUFnQixZQUFZO0FBRS9ELE1BQUEsUUFBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBRUgsT0FBTztBQUFBLElBRVAsTUFBTTtBQUFBLElBQ04sV0FBVztBQUFBLElBQ1gsWUFBWTtBQUFBLElBQ1osY0FBYztBQUFBLElBQ2QsT0FBTyxDQUFDLFFBQVEsTUFBTTtBQUFBLElBRXRCLE9BQU87QUFBQSxJQUNQLFdBQVc7QUFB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
