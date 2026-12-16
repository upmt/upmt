import { Q as QMenu } from "./QMenu-BwrWUEip.js";
import { f as createComponent, l as getCurrentInstance, r as ref, e as computed, am as injectProp, n as nextTick, an as isDeepEqual, h, W as QBtn } from "./index-Df3EhI8O.js";
function cloneDeep(data, hash = /* @__PURE__ */ new WeakMap()) {
  if (Object(data) !== data) return data;
  if (hash.has(data)) return hash.get(data);
  const result = data instanceof Date ? new Date(data) : data instanceof RegExp ? new RegExp(data.source, data.flags) : data instanceof Set ? /* @__PURE__ */ new Set() : data instanceof Map ? /* @__PURE__ */ new Map() : typeof data.constructor !== "function" ? /* @__PURE__ */ Object.create(null) : data.prototype !== void 0 && typeof data.prototype.constructor === "function" ? data : new data.constructor();
  if (typeof data.constructor === "function" && typeof data.valueOf === "function") {
    const val = data.valueOf();
    if (Object(val) !== val) {
      const result2 = new data.constructor(val);
      hash.set(data, result2);
      return result2;
    }
  }
  hash.set(data, result);
  if (data instanceof Set) {
    data.forEach((val) => {
      result.add(cloneDeep(val, hash));
    });
  } else if (data instanceof Map) {
    data.forEach((val, key) => {
      result.set(key, cloneDeep(val, hash));
    });
  }
  return Object.assign(
    result,
    ...Object.keys(data).map((key) => ({ [key]: cloneDeep(data[key], hash) }))
  );
}
const QPopupEdit = createComponent({
  name: "QPopupEdit",
  props: {
    modelValue: {
      required: true
    },
    title: String,
    buttons: Boolean,
    labelSet: String,
    labelCancel: String,
    color: {
      type: String,
      default: "primary"
    },
    validate: {
      type: Function,
      default: () => true
    },
    autoSave: Boolean,
    /* menu props overrides */
    cover: {
      type: Boolean,
      default: true
    },
    /* end of menu props */
    disable: Boolean
  },
  emits: [
    "update:modelValue",
    "save",
    "cancel",
    "beforeShow",
    "show",
    "beforeHide",
    "hide"
  ],
  setup(props, { slots, emit }) {
    const { proxy } = getCurrentInstance();
    const { $q } = proxy;
    const menuRef = ref(null);
    const initialValue = ref("");
    const currentModel = ref("");
    let validated = false;
    const scope = computed(() => {
      return injectProp({
        initialValue: initialValue.value,
        validate: props.validate,
        set,
        cancel,
        updatePosition
      }, "value", () => currentModel.value, (val) => {
        currentModel.value = val;
      });
    });
    function set() {
      if (props.validate(currentModel.value) === false) return;
      if (hasModelChanged() === true) {
        emit("save", currentModel.value, initialValue.value);
        emit("update:modelValue", currentModel.value);
      }
      closeMenu();
    }
    function cancel() {
      if (hasModelChanged() === true) {
        emit("cancel", currentModel.value, initialValue.value);
      }
      closeMenu();
    }
    function updatePosition() {
      nextTick(() => {
        menuRef.value.updatePosition();
      });
    }
    function hasModelChanged() {
      return isDeepEqual(currentModel.value, initialValue.value) === false;
    }
    function closeMenu() {
      validated = true;
      menuRef.value.hide();
    }
    function onBeforeShow() {
      validated = false;
      initialValue.value = cloneDeep(props.modelValue);
      currentModel.value = cloneDeep(props.modelValue);
      emit("beforeShow");
    }
    function onShow() {
      emit("show");
    }
    function onBeforeHide() {
      if (validated === false && hasModelChanged() === true) {
        if (props.autoSave === true && props.validate(currentModel.value) === true) {
          emit("save", currentModel.value, initialValue.value);
          emit("update:modelValue", currentModel.value);
        } else {
          emit("cancel", currentModel.value, initialValue.value);
        }
      }
      emit("beforeHide");
    }
    function onHide() {
      emit("hide");
    }
    function getContent() {
      const child = slots.default !== void 0 ? [].concat(slots.default(scope.value)) : [];
      props.title && child.unshift(
        h("div", { class: "q-dialog__title q-mt-sm q-mb-sm" }, props.title)
      );
      props.buttons === true && child.push(
        h("div", { class: "q-popup-edit__buttons row justify-center no-wrap" }, [
          h(QBtn, {
            flat: true,
            color: props.color,
            label: props.labelCancel || $q.lang.label.cancel,
            onClick: cancel
          }),
          h(QBtn, {
            flat: true,
            color: props.color,
            label: props.labelSet || $q.lang.label.set,
            onClick: set
          })
        ])
      );
      return child;
    }
    Object.assign(proxy, {
      set,
      cancel,
      show(e) {
        menuRef.value?.show(e);
      },
      hide(e) {
        menuRef.value?.hide(e);
      },
      updatePosition
    });
    return () => {
      if (props.disable === true) return;
      return h(QMenu, {
        ref: menuRef,
        class: "q-popup-edit",
        cover: props.cover,
        onBeforeShow,
        onShow,
        onBeforeHide,
        onHide,
        onEscapeKey: cancel
      }, getContent);
    };
  }
});
export {
  QPopupEdit as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVBvcHVwRWRpdC1CMkJFTk1sdC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvdXRpbHMvY2xvbmUvY2xvbmUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3BvcHVwLWVkaXQvUVBvcHVwRWRpdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBhZGFwdGVkIGZyb20gaHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9hLzQwMjk0MDU4XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGNsb25lRGVlcCAoZGF0YSwgaGFzaCA9IG5ldyBXZWFrTWFwKCkpIHtcbiAgaWYgKE9iamVjdChkYXRhKSAhPT0gZGF0YSkgcmV0dXJuIGRhdGFcbiAgaWYgKGhhc2guaGFzKGRhdGEpKSByZXR1cm4gaGFzaC5nZXQoZGF0YSlcblxuICBjb25zdCByZXN1bHQgPSBkYXRhIGluc3RhbmNlb2YgRGF0ZVxuICAgID8gbmV3IERhdGUoZGF0YSlcbiAgICA6IChkYXRhIGluc3RhbmNlb2YgUmVnRXhwXG4gICAgICAgID8gbmV3IFJlZ0V4cChkYXRhLnNvdXJjZSwgZGF0YS5mbGFncylcbiAgICAgICAgOiAoZGF0YSBpbnN0YW5jZW9mIFNldFxuICAgICAgICAgICAgPyBuZXcgU2V0KClcbiAgICAgICAgICAgIDogKGRhdGEgaW5zdGFuY2VvZiBNYXBcbiAgICAgICAgICAgICAgICA/IG5ldyBNYXAoKVxuICAgICAgICAgICAgICAgIDogKHR5cGVvZiBkYXRhLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgICAgICAgID8gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgICAgICAgICAgICAgICAgICA6IChkYXRhLnByb3RvdHlwZSAhPT0gdm9pZCAwICYmIHR5cGVvZiBkYXRhLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICAgICAgICAgICAgICAgICAgPyBkYXRhXG4gICAgICAgICAgICAgICAgICAgICAgICA6IG5ldyBkYXRhLmNvbnN0cnVjdG9yKClcbiAgICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICApXG4gICAgICApXG5cbiAgaWYgKHR5cGVvZiBkYXRhLmNvbnN0cnVjdG9yID09PSAnZnVuY3Rpb24nICYmIHR5cGVvZiBkYXRhLnZhbHVlT2YgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjb25zdCB2YWwgPSBkYXRhLnZhbHVlT2YoKVxuXG4gICAgaWYgKE9iamVjdCh2YWwpICE9PSB2YWwpIHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IG5ldyBkYXRhLmNvbnN0cnVjdG9yKHZhbClcblxuICAgICAgaGFzaC5zZXQoZGF0YSwgcmVzdWx0KVxuXG4gICAgICByZXR1cm4gcmVzdWx0XG4gICAgfVxuICB9XG5cbiAgaGFzaC5zZXQoZGF0YSwgcmVzdWx0KVxuXG4gIGlmIChkYXRhIGluc3RhbmNlb2YgU2V0KSB7XG4gICAgZGF0YS5mb3JFYWNoKHZhbCA9PiB7XG4gICAgICByZXN1bHQuYWRkKGNsb25lRGVlcCh2YWwsIGhhc2gpKVxuICAgIH0pXG4gIH1cbiAgZWxzZSBpZiAoZGF0YSBpbnN0YW5jZW9mIE1hcCkge1xuICAgIGRhdGEuZm9yRWFjaCgodmFsLCBrZXkpID0+IHtcbiAgICAgIHJlc3VsdC5zZXQoa2V5LCBjbG9uZURlZXAodmFsLCBoYXNoKSlcbiAgICB9KVxuICB9XG5cbiAgcmV0dXJuIE9iamVjdC5hc3NpZ24oXG4gICAgcmVzdWx0LFxuICAgIC4uLk9iamVjdC5rZXlzKGRhdGEpLm1hcChrZXkgPT4gKHsgWyBrZXkgXTogY2xvbmVEZWVwKGRhdGFbIGtleSBdLCBoYXNoKSB9KSlcbiAgKVxufVxuIiwiaW1wb3J0IHsgaCwgcmVmLCBjb21wdXRlZCwgbmV4dFRpY2ssIGdldEN1cnJlbnRJbnN0YW5jZSB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFFNZW51IGZyb20gJy4uL21lbnUvUU1lbnUuanMnXG5pbXBvcnQgUUJ0biBmcm9tICcuLi9idG4vUUJ0bi5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IGNsb25lIGZyb20gJy4uLy4uL3V0aWxzL2Nsb25lL2Nsb25lLmpzJ1xuaW1wb3J0IHsgaXNEZWVwRXF1YWwgfSBmcm9tICcuLi8uLi91dGlscy9pcy9pcy5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRUG9wdXBFZGl0JyxcblxuICBwcm9wczoge1xuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICB0aXRsZTogU3RyaW5nLFxuICAgIGJ1dHRvbnM6IEJvb2xlYW4sXG4gICAgbGFiZWxTZXQ6IFN0cmluZyxcbiAgICBsYWJlbENhbmNlbDogU3RyaW5nLFxuXG4gICAgY29sb3I6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdwcmltYXJ5J1xuICAgIH0sXG4gICAgdmFsaWRhdGU6IHtcbiAgICAgIHR5cGU6IEZ1bmN0aW9uLFxuICAgICAgZGVmYXVsdDogKCkgPT4gdHJ1ZVxuICAgIH0sXG5cbiAgICBhdXRvU2F2ZTogQm9vbGVhbixcblxuICAgIC8qIG1lbnUgcHJvcHMgb3ZlcnJpZGVzICovXG4gICAgY292ZXI6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiB0cnVlXG4gICAgfSxcbiAgICAvKiBlbmQgb2YgbWVudSBwcm9wcyAqL1xuXG4gICAgZGlzYWJsZTogQm9vbGVhblxuICB9LFxuXG4gIGVtaXRzOiBbXG4gICAgJ3VwZGF0ZTptb2RlbFZhbHVlJywgJ3NhdmUnLCAnY2FuY2VsJyxcbiAgICAnYmVmb3JlU2hvdycsICdzaG93JywgJ2JlZm9yZUhpZGUnLCAnaGlkZSdcbiAgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgeyAkcSB9ID0gcHJveHlcblxuICAgIGNvbnN0IG1lbnVSZWYgPSByZWYobnVsbClcblxuICAgIGNvbnN0IGluaXRpYWxWYWx1ZSA9IHJlZignJylcbiAgICBjb25zdCBjdXJyZW50TW9kZWwgPSByZWYoJycpXG5cbiAgICBsZXQgdmFsaWRhdGVkID0gZmFsc2VcblxuICAgIGNvbnN0IHNjb3BlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIGluamVjdFByb3Aoe1xuICAgICAgICBpbml0aWFsVmFsdWU6IGluaXRpYWxWYWx1ZS52YWx1ZSxcbiAgICAgICAgdmFsaWRhdGU6IHByb3BzLnZhbGlkYXRlLFxuICAgICAgICBzZXQsXG4gICAgICAgIGNhbmNlbCxcbiAgICAgICAgdXBkYXRlUG9zaXRpb25cbiAgICAgIH0sICd2YWx1ZScsICgpID0+IGN1cnJlbnRNb2RlbC52YWx1ZSwgdmFsID0+IHsgY3VycmVudE1vZGVsLnZhbHVlID0gdmFsIH0pXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIHNldCAoKSB7XG4gICAgICBpZiAocHJvcHMudmFsaWRhdGUoY3VycmVudE1vZGVsLnZhbHVlKSA9PT0gZmFsc2UpIHJldHVyblxuXG4gICAgICBpZiAoaGFzTW9kZWxDaGFuZ2VkKCkgPT09IHRydWUpIHtcbiAgICAgICAgZW1pdCgnc2F2ZScsIGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGN1cnJlbnRNb2RlbC52YWx1ZSlcbiAgICAgIH1cblxuICAgICAgY2xvc2VNZW51KClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjYW5jZWwgKCkge1xuICAgICAgaWYgKGhhc01vZGVsQ2hhbmdlZCgpID09PSB0cnVlKSB7XG4gICAgICAgIGVtaXQoJ2NhbmNlbCcsIGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgICAgfVxuXG4gICAgICBjbG9zZU1lbnUoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZVBvc2l0aW9uICgpIHtcbiAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgbWVudVJlZi52YWx1ZS51cGRhdGVQb3NpdGlvbigpXG4gICAgICB9KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGhhc01vZGVsQ2hhbmdlZCAoKSB7XG4gICAgICByZXR1cm4gaXNEZWVwRXF1YWwoY3VycmVudE1vZGVsLnZhbHVlLCBpbml0aWFsVmFsdWUudmFsdWUpID09PSBmYWxzZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGNsb3NlTWVudSAoKSB7XG4gICAgICB2YWxpZGF0ZWQgPSB0cnVlXG4gICAgICBtZW51UmVmLnZhbHVlLmhpZGUoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQmVmb3JlU2hvdyAoKSB7XG4gICAgICB2YWxpZGF0ZWQgPSBmYWxzZVxuICAgICAgaW5pdGlhbFZhbHVlLnZhbHVlID0gY2xvbmUocHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgIGN1cnJlbnRNb2RlbC52YWx1ZSA9IGNsb25lKHByb3BzLm1vZGVsVmFsdWUpXG4gICAgICBlbWl0KCdiZWZvcmVTaG93JylcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblNob3cgKCkge1xuICAgICAgZW1pdCgnc2hvdycpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25CZWZvcmVIaWRlICgpIHtcbiAgICAgIGlmICh2YWxpZGF0ZWQgPT09IGZhbHNlICYmIGhhc01vZGVsQ2hhbmdlZCgpID09PSB0cnVlKSB7XG4gICAgICAgIGlmIChwcm9wcy5hdXRvU2F2ZSA9PT0gdHJ1ZSAmJiBwcm9wcy52YWxpZGF0ZShjdXJyZW50TW9kZWwudmFsdWUpID09PSB0cnVlKSB7XG4gICAgICAgICAgZW1pdCgnc2F2ZScsIGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgY3VycmVudE1vZGVsLnZhbHVlKVxuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIGVtaXQoJ2NhbmNlbCcsIGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGVtaXQoJ2JlZm9yZUhpZGUnKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uSGlkZSAoKSB7XG4gICAgICBlbWl0KCdoaWRlJylcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRDb250ZW50ICgpIHtcbiAgICAgIGNvbnN0IGNoaWxkID0gc2xvdHMuZGVmYXVsdCAhPT0gdm9pZCAwXG4gICAgICAgID8gW10uY29uY2F0KHNsb3RzLmRlZmF1bHQoc2NvcGUudmFsdWUpKVxuICAgICAgICA6IFtdXG5cbiAgICAgIHByb3BzLnRpdGxlICYmIGNoaWxkLnVuc2hpZnQoXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLWRpYWxvZ19fdGl0bGUgcS1tdC1zbSBxLW1iLXNtJyB9LCBwcm9wcy50aXRsZSlcbiAgICAgIClcblxuICAgICAgcHJvcHMuYnV0dG9ucyA9PT0gdHJ1ZSAmJiBjaGlsZC5wdXNoKFxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1wb3B1cC1lZGl0X19idXR0b25zIHJvdyBqdXN0aWZ5LWNlbnRlciBuby13cmFwJyB9LCBbXG4gICAgICAgICAgaChRQnRuLCB7XG4gICAgICAgICAgICBmbGF0OiB0cnVlLFxuICAgICAgICAgICAgY29sb3I6IHByb3BzLmNvbG9yLFxuICAgICAgICAgICAgbGFiZWw6IHByb3BzLmxhYmVsQ2FuY2VsIHx8ICRxLmxhbmcubGFiZWwuY2FuY2VsLFxuICAgICAgICAgICAgb25DbGljazogY2FuY2VsXG4gICAgICAgICAgfSksXG4gICAgICAgICAgaChRQnRuLCB7XG4gICAgICAgICAgICBmbGF0OiB0cnVlLFxuICAgICAgICAgICAgY29sb3I6IHByb3BzLmNvbG9yLFxuICAgICAgICAgICAgbGFiZWw6IHByb3BzLmxhYmVsU2V0IHx8ICRxLmxhbmcubGFiZWwuc2V0LFxuICAgICAgICAgICAgb25DbGljazogc2V0XG4gICAgICAgICAgfSlcbiAgICAgICAgXSlcbiAgICAgIClcblxuICAgICAgcmV0dXJuIGNoaWxkXG4gICAgfVxuXG4gICAgLy8gZXhwb3NlIHB1YmxpYyBtZXRob2RzXG4gICAgT2JqZWN0LmFzc2lnbihwcm94eSwge1xuICAgICAgc2V0LFxuICAgICAgY2FuY2VsLFxuICAgICAgc2hvdyAoZSkgeyBtZW51UmVmLnZhbHVlPy5zaG93KGUpIH0sXG4gICAgICBoaWRlIChlKSB7IG1lbnVSZWYudmFsdWU/LmhpZGUoZSkgfSxcbiAgICAgIHVwZGF0ZVBvc2l0aW9uXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAocHJvcHMuZGlzYWJsZSA9PT0gdHJ1ZSkgcmV0dXJuXG5cbiAgICAgIHJldHVybiBoKFFNZW51LCB7XG4gICAgICAgIHJlZjogbWVudVJlZixcbiAgICAgICAgY2xhc3M6ICdxLXBvcHVwLWVkaXQnLFxuICAgICAgICBjb3ZlcjogcHJvcHMuY292ZXIsXG4gICAgICAgIG9uQmVmb3JlU2hvdyxcbiAgICAgICAgb25TaG93LFxuICAgICAgICBvbkJlZm9yZUhpZGUsXG4gICAgICAgIG9uSGlkZSxcbiAgICAgICAgb25Fc2NhcGVLZXk6IGNhbmNlbFxuICAgICAgfSwgZ2V0Q29udGVudClcbiAgICB9XG4gIH1cbn0pXG4iXSwibmFtZXMiOlsicmVzdWx0IiwiY2xvbmUiXSwibWFwcGluZ3MiOiI7O0FBRWUsU0FBUyxVQUFXLE1BQU0sT0FBTyxvQkFBSSxRQUFPLEdBQUk7QUFDN0QsTUFBSSxPQUFPLElBQUksTUFBTSxLQUFNLFFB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
