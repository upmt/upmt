import { T as TouchPan } from "./TouchPan-6JnZjKe9.js";
import { f as createComponent, z as useDarkProps, l as getCurrentInstance, A as useDark, r as ref, e as computed, C as watch, n as nextTick, h, g as hSlot, D as hDir, E as hMergeSlot } from "./index-Df3EhI8O.js";
const QSplitter = createComponent({
  name: "QSplitter",
  props: {
    ...useDarkProps,
    modelValue: {
      type: Number,
      required: true
    },
    reverse: Boolean,
    unit: {
      type: String,
      default: "%",
      validator: (v) => ["%", "px"].includes(v)
    },
    limits: {
      type: Array,
      validator: (v) => {
        if (v.length !== 2) return false;
        if (typeof v[0] !== "number" || typeof v[1] !== "number") return false;
        return v[0] >= 0 && v[0] <= v[1];
      }
    },
    emitImmediately: Boolean,
    horizontal: Boolean,
    disable: Boolean,
    beforeClass: [Array, String, Object],
    afterClass: [Array, String, Object],
    separatorClass: [Array, String, Object],
    separatorStyle: [Array, String, Object]
  },
  emits: ["update:modelValue"],
  setup(props, { slots, emit }) {
    const { proxy: { $q } } = getCurrentInstance();
    const isDark = useDark(props, $q);
    const rootRef = ref(null);
    const sideRefs = {
      before: ref(null),
      after: ref(null)
    };
    const classes = computed(
      () => `q-splitter no-wrap ${props.horizontal === true ? "q-splitter--horizontal column" : "q-splitter--vertical row"} q-splitter--${props.disable === true ? "disabled" : "workable"}` + (isDark.value === true ? " q-splitter--dark" : "")
    );
    const propName = computed(() => props.horizontal === true ? "height" : "width");
    const side = computed(() => props.reverse !== true ? "before" : "after");
    const computedLimits = computed(() => props.limits !== void 0 ? props.limits : props.unit === "%" ? [10, 90] : [50, Infinity]);
    function getCSSValue(value) {
      return (props.unit === "%" ? value : Math.round(value)) + props.unit;
    }
    const styles = computed(() => ({
      [side.value]: {
        [propName.value]: getCSSValue(props.modelValue)
      }
    }));
    let __dir, __maxValue, __value, __multiplier, __normalized;
    function pan(evt) {
      if (evt.isFirst === true) {
        const size = rootRef.value.getBoundingClientRect()[propName.value];
        __dir = props.horizontal === true ? "up" : "left";
        __maxValue = props.unit === "%" ? 100 : size;
        __value = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], props.modelValue));
        __multiplier = (props.reverse !== true ? 1 : -1) * (props.horizontal === true ? 1 : $q.lang.rtl === true ? -1 : 1) * (props.unit === "%" ? size === 0 ? 0 : 100 / size : 1);
        rootRef.value.classList.add("q-splitter--active");
        return;
      }
      if (evt.isFinal === true) {
        if (__normalized !== props.modelValue) {
          emit("update:modelValue", __normalized);
        }
        rootRef.value.classList.remove("q-splitter--active");
        return;
      }
      const val = __value + __multiplier * (evt.direction === __dir ? -1 : 1) * evt.distance[props.horizontal === true ? "y" : "x"];
      __normalized = Math.min(__maxValue, computedLimits.value[1], Math.max(computedLimits.value[0], val));
      sideRefs[side.value].value.style[propName.value] = getCSSValue(__normalized);
      if (props.emitImmediately === true && props.modelValue !== __normalized) {
        emit("update:modelValue", __normalized);
      }
    }
    const sepDirective = computed(() => {
      return [[
        TouchPan,
        pan,
        void 0,
        {
          [props.horizontal === true ? "vertical" : "horizontal"]: true,
          prevent: true,
          stop: true,
          mouse: true,
          mouseAllDir: true
        }
      ]];
    });
    function normalize(val, limits) {
      if (val < limits[0]) {
        emit("update:modelValue", limits[0]);
      } else if (val > limits[1]) {
        emit("update:modelValue", limits[1]);
      }
    }
    watch(() => props.modelValue, (v) => {
      normalize(v, computedLimits.value);
    });
    watch(() => props.limits, () => {
      nextTick(() => {
        normalize(props.modelValue, computedLimits.value);
      });
    });
    return () => {
      const child = [
        h("div", {
          ref: sideRefs.before,
          class: [
            "q-splitter__panel q-splitter__before" + (props.reverse === true ? " col" : ""),
            props.beforeClass
          ],
          style: styles.value.before
        }, hSlot(slots.before)),
        h("div", {
          class: [
            "q-splitter__separator",
            props.separatorClass
          ],
          style: props.separatorStyle,
          "aria-disabled": props.disable === true ? "true" : void 0
        }, [
          hDir(
            "div",
            { class: "q-splitter__separator-area absolute-full" },
            hSlot(slots.separator),
            "sep",
            props.disable !== true,
            () => sepDirective.value
          )
        ]),
        h("div", {
          ref: sideRefs.after,
          class: [
            "q-splitter__panel q-splitter__after" + (props.reverse === true ? "" : " col"),
            props.afterClass
          ],
          style: styles.value.after
        }, hSlot(slots.after))
      ];
      return h("div", {
        class: classes.value,
        ref: rootRef
      }, hMergeSlot(slots.default, child));
    };
  }
});
export {
  QSplitter as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVNwbGl0dGVyLUMyc2JsTzl6LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3NwbGl0dGVyL1FTcGxpdHRlci5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBoLCByZWYsIGNvbXB1dGVkLCB3YXRjaCwgbmV4dFRpY2ssIGdldEN1cnJlbnRJbnN0YW5jZSB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFRvdWNoUGFuIGZyb20gJy4uLy4uL2RpcmVjdGl2ZXMvdG91Y2gtcGFuL1RvdWNoUGFuLmpzJ1xuXG5pbXBvcnQgdXNlRGFyaywgeyB1c2VEYXJrUHJvcHMgfSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1kYXJrL3VzZS1kYXJrLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCwgaE1lcmdlU2xvdCwgaERpciB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FTcGxpdHRlcicsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VEYXJrUHJvcHMsXG5cbiAgICBtb2RlbFZhbHVlOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICByZXF1aXJlZDogdHJ1ZVxuICAgIH0sXG4gICAgcmV2ZXJzZTogQm9vbGVhbixcbiAgICB1bml0OiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnJScsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gWyAnJScsICdweCcgXS5pbmNsdWRlcyh2KVxuICAgIH0sXG5cbiAgICBsaW1pdHM6IHtcbiAgICAgIHR5cGU6IEFycmF5LFxuICAgICAgdmFsaWRhdG9yOiB2ID0+IHtcbiAgICAgICAgaWYgKHYubGVuZ3RoICE9PSAyKSByZXR1cm4gZmFsc2VcbiAgICAgICAgaWYgKHR5cGVvZiB2WyAwIF0gIT09ICdudW1iZXInIHx8IHR5cGVvZiB2WyAxIF0gIT09ICdudW1iZXInKSByZXR1cm4gZmFsc2VcbiAgICAgICAgcmV0dXJuIHZbIDAgXSA+PSAwICYmIHZbIDAgXSA8PSB2WyAxIF1cbiAgICAgIH1cbiAgICB9LFxuXG4gICAgZW1pdEltbWVkaWF0ZWx5OiBCb29sZWFuLFxuXG4gICAgaG9yaXpvbnRhbDogQm9vbGVhbixcbiAgICBkaXNhYmxlOiBCb29sZWFuLFxuXG4gICAgYmVmb3JlQ2xhc3M6IFsgQXJyYXksIFN0cmluZywgT2JqZWN0IF0sXG4gICAgYWZ0ZXJDbGFzczogWyBBcnJheSwgU3RyaW5nLCBPYmplY3QgXSxcblxuICAgIHNlcGFyYXRvckNsYXNzOiBbIEFycmF5LCBTdHJpbmcsIE9iamVjdCBdLFxuICAgIHNlcGFyYXRvclN0eWxlOiBbIEFycmF5LCBTdHJpbmcsIE9iamVjdCBdXG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3VwZGF0ZTptb2RlbFZhbHVlJyBdLFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eTogeyAkcSB9IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuXG4gICAgY29uc3Qgcm9vdFJlZiA9IHJlZihudWxsKVxuICAgIGNvbnN0IHNpZGVSZWZzID0ge1xuICAgICAgYmVmb3JlOiByZWYobnVsbCksXG4gICAgICBhZnRlcjogcmVmKG51bGwpXG4gICAgfVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS1zcGxpdHRlciBuby13cmFwICdcbiAgICAgICsgYCR7IHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAncS1zcGxpdHRlci0taG9yaXpvbnRhbCBjb2x1bW4nIDogJ3Etc3BsaXR0ZXItLXZlcnRpY2FsIHJvdycgfWBcbiAgICAgICsgYCBxLXNwbGl0dGVyLS0keyBwcm9wcy5kaXNhYmxlID09PSB0cnVlID8gJ2Rpc2FibGVkJyA6ICd3b3JrYWJsZScgfWBcbiAgICAgICsgKGlzRGFyay52YWx1ZSA9PT0gdHJ1ZSA/ICcgcS1zcGxpdHRlci0tZGFyaycgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBwcm9wTmFtZSA9IGNvbXB1dGVkKCgpID0+IChwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gJ2hlaWdodCcgOiAnd2lkdGgnKSlcbiAgICBjb25zdCBzaWRlID0gY29tcHV0ZWQoKCkgPT4gKHByb3BzLnJldmVyc2UgIT09IHRydWUgPyAnYmVmb3JlJyA6ICdhZnRlcicpKVxuXG4gICAgY29uc3QgY29tcHV0ZWRMaW1pdHMgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBwcm9wcy5saW1pdHMgIT09IHZvaWQgMFxuICAgICAgICA/IHByb3BzLmxpbWl0c1xuICAgICAgICA6IChwcm9wcy51bml0ID09PSAnJScgPyBbIDEwLCA5MCBdIDogWyA1MCwgSW5maW5pdHkgXSlcbiAgICApKVxuXG4gICAgZnVuY3Rpb24gZ2V0Q1NTVmFsdWUgKHZhbHVlKSB7XG4gICAgICByZXR1cm4gKHByb3BzLnVuaXQgPT09ICclJyA/IHZhbHVlIDogTWF0aC5yb3VuZCh2YWx1ZSkpICsgcHJvcHMudW5pdFxuICAgIH1cblxuICAgIGNvbnN0IHN0eWxlcyA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBbIHNpZGUudmFsdWUgXToge1xuICAgICAgICBbIHByb3BOYW1lLnZhbHVlIF06IGdldENTU1ZhbHVlKHByb3BzLm1vZGVsVmFsdWUpXG4gICAgICB9XG4gICAgfSkpXG5cbiAgICBsZXQgX19kaXIsIF9fbWF4VmFsdWUsIF9fdmFsdWUsIF9fbXVsdGlwbGllciwgX19ub3JtYWxpemVkXG5cbiAgICBmdW5jdGlvbiBwYW4gKGV2dCkge1xuICAgICAgaWYgKGV2dC5pc0ZpcnN0ID09PSB0cnVlKSB7XG4gICAgICAgIGNvbnN0IHNpemUgPSByb290UmVmLnZhbHVlLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpWyBwcm9wTmFtZS52YWx1ZSBdXG5cbiAgICAgICAgX19kaXIgPSBwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gJ3VwJyA6ICdsZWZ0J1xuICAgICAgICBfX21heFZhbHVlID0gcHJvcHMudW5pdCA9PT0gJyUnID8gMTAwIDogc2l6ZVxuICAgICAgICBfX3ZhbHVlID0gTWF0aC5taW4oX19tYXhWYWx1ZSwgY29tcHV0ZWRMaW1pdHMudmFsdWVbIDEgXSwgTWF0aC5tYXgoY29tcHV0ZWRMaW1pdHMudmFsdWVbIDAgXSwgcHJvcHMubW9kZWxWYWx1ZSkpXG4gICAgICAgIF9fbXVsdGlwbGllciA9IChwcm9wcy5yZXZlcnNlICE9PSB0cnVlID8gMSA6IC0xKVxuICAgICAgICAgICogKHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAxIDogKCRxLmxhbmcucnRsID09PSB0cnVlID8gLTEgOiAxKSlcbiAgICAgICAgICAqIChwcm9wcy51bml0ID09PSAnJScgPyAoc2l6ZSA9PT0gMCA/IDAgOiAxMDAgLyBzaXplKSA6IDEpXG5cbiAgICAgICAgcm9vdFJlZi52YWx1ZS5jbGFzc0xpc3QuYWRkKCdxLXNwbGl0dGVyLS1hY3RpdmUnKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaWYgKGV2dC5pc0ZpbmFsID09PSB0cnVlKSB7XG4gICAgICAgIGlmIChfX25vcm1hbGl6ZWQgIT09IHByb3BzLm1vZGVsVmFsdWUpIHtcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIF9fbm9ybWFsaXplZClcbiAgICAgICAgfVxuXG4gICAgICAgIHJvb3RSZWYudmFsdWUuY2xhc3NMaXN0LnJlbW92ZSgncS1zcGxpdHRlci0tYWN0aXZlJylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHZhbCA9IF9fdmFsdWVcbiAgICAgICAgKyBfX211bHRpcGxpZXJcbiAgICAgICAgKiAoZXZ0LmRpcmVjdGlvbiA9PT0gX19kaXIgPyAtMSA6IDEpXG4gICAgICAgICogZXZ0LmRpc3RhbmNlWyBwcm9wcy5ob3Jpem9udGFsID09PSB0cnVlID8gJ3knIDogJ3gnIF1cblxuICAgICAgX19ub3JtYWxpemVkID0gTWF0aC5taW4oX19tYXhWYWx1ZSwgY29tcHV0ZWRMaW1pdHMudmFsdWVbIDEgXSwgTWF0aC5tYXgoY29tcHV0ZWRMaW1pdHMudmFsdWVbIDAgXSwgdmFsKSlcblxuICAgICAgc2lkZVJlZnNbIHNpZGUudmFsdWUgXS52YWx1ZS5zdHlsZVsgcHJvcE5hbWUudmFsdWUgXSA9IGdldENTU1ZhbHVlKF9fbm9ybWFsaXplZClcblxuICAgICAgaWYgKHByb3BzLmVtaXRJbW1lZGlhdGVseSA9PT0gdHJ1ZSAmJiBwcm9wcy5tb2RlbFZhbHVlICE9PSBfX25vcm1hbGl6ZWQpIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBfX25vcm1hbGl6ZWQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc2VwRGlyZWN0aXZlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgLy8gaWYgcHJvcHMuZGlzYWJsZSAhPT0gdHJ1ZVxuICAgICAgcmV0dXJuIFsgW1xuICAgICAgICBUb3VjaFBhbixcbiAgICAgICAgcGFuLFxuICAgICAgICB2b2lkIDAsXG4gICAgICAgIHtcbiAgICAgICAgICBbIHByb3BzLmhvcml6b250YWwgPT09IHRydWUgPyAndmVydGljYWwnIDogJ2hvcml6b250YWwnIF06IHRydWUsXG4gICAgICAgICAgcHJldmVudDogdHJ1ZSxcbiAgICAgICAgICBzdG9wOiB0cnVlLFxuICAgICAgICAgIG1vdXNlOiB0cnVlLFxuICAgICAgICAgIG1vdXNlQWxsRGlyOiB0cnVlXG4gICAgICAgIH1cbiAgICAgIF0gXVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBub3JtYWxpemUgKHZhbCwgbGltaXRzKSB7XG4gICAgICBpZiAodmFsIDwgbGltaXRzWyAwIF0pIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBsaW1pdHNbIDAgXSlcbiAgICAgIH1cbiAgICAgIGVsc2UgaWYgKHZhbCA+IGxpbWl0c1sgMSBdKSB7XG4gICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbGltaXRzWyAxIF0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSwgdiA9PiB7XG4gICAgICBub3JtYWxpemUodiwgY29tcHV0ZWRMaW1pdHMudmFsdWUpXG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLmxpbWl0cywgKCkgPT4ge1xuICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICBub3JtYWxpemUocHJvcHMubW9kZWxWYWx1ZSwgY29tcHV0ZWRMaW1pdHMudmFsdWUpXG4gICAgICB9KVxuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY29uc3QgY2hpbGQgPSBbXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICByZWY6IHNpZGVSZWZzLmJlZm9yZSxcbiAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgJ3Etc3BsaXR0ZXJfX3BhbmVsIHEtc3BsaXR0ZXJfX2JlZm9yZScgKyAocHJvcHMucmV2ZXJzZSA9PT0gdHJ1ZSA/ICcgY29sJyA6ICcnKSxcbiAgICAgICAgICAgIHByb3BzLmJlZm9yZUNsYXNzXG4gICAgICAgICAgXSxcbiAgICAgICAgICBzdHlsZTogc3R5bGVzLnZhbHVlLmJlZm9yZVxuICAgICAgICB9LCBoU2xvdChzbG90cy5iZWZvcmUpKSxcblxuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgY2xhc3M6IFtcbiAgICAgICAgICAgICdxLXNwbGl0dGVyX19zZXBhcmF0b3InLFxuICAgICAgICAgICAgcHJvcHMuc2VwYXJhdG9yQ2xhc3NcbiAgICAgICAgICBdLFxuICAgICAgICAgIHN0eWxlOiBwcm9wcy5zZXBhcmF0b3JTdHlsZSxcbiAgICAgICAgICAnYXJpYS1kaXNhYmxlZCc6IHByb3BzLmRpc2FibGUgPT09IHRydWUgPyAndHJ1ZScgOiB2b2lkIDBcbiAgICAgICAgfSwgW1xuICAgICAgICAgIGhEaXIoXG4gICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgIHsgY2xhc3M6ICdxLXNwbGl0dGVyX19zZXBhcmF0b3ItYXJlYSBhYnNvbHV0ZS1mdWxsJyB9LFxuICAgICAgICAgICAgaFNsb3Qoc2xvdHMuc2VwYXJhdG9yKSxcbiAgICAgICAgICAgICdzZXAnLFxuICAgICAgICAgICAgcHJvcHMuZGlzYWJsZSAhPT0gdHJ1ZSxcbiAgICAgICAgICAgICgpID0+IHNlcERpcmVjdGl2ZS52YWx1ZVxuICAgICAgICAgIClcbiAgICAgICAgXSksXG5cbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIHJlZjogc2lkZVJlZnMuYWZ0ZXIsXG4gICAgICAgICAgY2xhc3M6IFtcbiAgICAgICAgICAgICdxLXNwbGl0dGVyX19wYW5lbCBxLXNwbGl0dGVyX19hZnRlcicgKyAocHJvcHMucmV2ZXJzZSA9PT0gdHJ1ZSA/ICcnIDogJyBjb2wnKSxcbiAgICAgICAgICAgIHByb3BzLmFmdGVyQ2xhc3NcbiAgICAgICAgICBdLFxuICAgICAgICAgIHN0eWxlOiBzdHlsZXMudmFsdWUuYWZ0ZXJcbiAgICAgICAgfSwgaFNsb3Qoc2xvdHMuYWZ0ZXIpKVxuICAgICAgXVxuXG4gICAgICByZXR1cm4gaCgnZGl2Jywge1xuICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgcmVmOiByb290UmVmXG4gICAgICB9LCBoTWVyZ2VTbG90KHNsb3RzLmRlZmF1bHQsIGNoaWxkKSlcbiAgICB9XG4gIH1cbn0pXG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFTQSxNQUFBLFlBQWUsZ0JBQWdCO0FBQUEsRUFDN0IsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBRUgsWUFBWTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04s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
