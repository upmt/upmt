import { c as createComponent, h, F as hSlot, u as useModelToggleEmits, H as useDarkProps, l as useModelToggleProps, o as useTimeout, P as emptyRenderFn, r as ref, R as inject, b as computed, n as useQuasar, q as useModelToggle, ao as useHistory, K as useDark, w as watch, a2 as onMounted, ap as nextTick, D as onBeforeUnmount, z as removeEscapeKey, a8 as withDirectives, aq as usePreventScroll, U as layoutKey, v as getCurrentInstance, G as addEscapeKey, s as shallowRef, ar as onDeactivated, as as onActivated, at as vmIsDestroyed, ae as stopAndPrevent, au as addFocusFn, I as provide, av as formKey } from "./index-CJavRn58.js";
import { T as TouchPan } from "./QSlider-D4_zxOga.js";
import { f as between } from "./format-BICxIg1m.js";
const QToolbarTitle = /* @__PURE__ */ createComponent({
  name: "QToolbarTitle",
  props: {
    shrink: Boolean
  },
  setup(props, { slots }) {
    return () => h(
      "div",
      {
        class: "q-toolbar__title ellipsis" + (props.shrink ? " col-shrink" : "")
      },
      hSlot(slots.default)
    );
  }
});
const duration = 150;
function updateLocal(prop, val) {
  if (prop.value !== val) {
    prop.value = val;
  }
}
const QDrawer = /* @__PURE__ */ createComponent({
  name: "QDrawer",
  inheritAttrs: false,
  props: {
    ...useModelToggleProps,
    ...useDarkProps,
    side: {
      type: String,
      default: "left",
      validator: (v) => ["left", "right"].includes(v)
    },
    width: {
      type: Number,
      default: 300
    },
    mini: Boolean,
    miniToOverlay: Boolean,
    miniWidth: {
      type: Number,
      default: 57
    },
    noMiniAnimation: Boolean,
    breakpoint: {
      type: Number,
      default: 1023
    },
    showIfAbove: Boolean,
    behavior: {
      type: String,
      validator: (v) => ["default", "desktop", "mobile"].includes(v),
      default: "default"
    },
    bordered: Boolean,
    elevated: Boolean,
    overlay: Boolean,
    persistent: Boolean,
    noSwipeOpen: Boolean,
    noSwipeClose: Boolean,
    noSwipeBackdrop: Boolean
  },
  emits: [...useModelToggleEmits, "onLayout", "miniState", "escapeKey", "pan"],
  setup(props, { slots, emit, attrs }) {
    const vm = getCurrentInstance();
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const { preventBodyScroll } = usePreventScroll();
    const { registerTimeout, removeTimeout } = useTimeout();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QDrawer needs to be child of QLayout");
      return emptyRenderFn;
    }
    let lastDesktopState, timerMini = null, layoutTotalWidthWatcher;
    const belowBreakpoint = ref(
      props.behavior === "mobile" || props.behavior !== "desktop" && $layout.totalWidth.value <= props.breakpoint
    );
    const isMini = computed(() => props.mini && !belowBreakpoint.value);
    const size = computed(() => isMini.value ? props.miniWidth : props.width);
    const fixed = computed(
      () => props.overlay || props.miniToOverlay || $layout.view.value.includes(rightSide.value ? "R" : "L") || $q.platform.is.ios && $layout.isContainer.value
    );
    const showing = ref(
      props.showIfAbove && !belowBreakpoint.value || props.modelValue === true
    );
    const onLayout = computed(
      () => !props.overlay && showing.value && !belowBreakpoint.value
    );
    const onScreenOverlay = computed(
      () => props.overlay && showing.value && !belowBreakpoint.value
    );
    const hideOnRouteChange = computed(
      () => !props.persistent && (belowBreakpoint.value || onScreenOverlay.value)
    );
    function handleShow(evt, noEvent) {
      addToHistory();
      if (evt !== false) $layout.animate();
      applyPosition(0);
      if (belowBreakpoint.value) {
        const otherInstance = $layout.instances[otherSide.value];
        if (otherInstance?.belowBreakpoint.value) {
          otherInstance.hide(false);
        }
        applyBackdrop(1);
        if (!$layout.isContainer.value) preventBodyScroll(true);
      } else {
        applyBackdrop(0);
        if (evt !== false) setScrollable(false);
      }
      registerTimeout(() => {
        if (evt !== false) setScrollable(true);
        if (!noEvent) emit("show", evt);
      }, duration);
    }
    function handleHide(evt, noEvent) {
      removeFromHistory();
      if (evt !== false) $layout.animate();
      applyBackdrop(0);
      applyPosition(stateDirection.value * size.value);
      cleanup();
      if (!noEvent) {
        registerTimeout(() => {
          emit("hide", evt);
        }, duration);
      } else {
        removeTimeout();
      }
    }
    const { show, hide } = useModelToggle({
      showing,
      hideOnRouteChange,
      handleShow,
      handleHide
    });
    const { addToHistory, removeFromHistory } = useHistory(
      showing,
      hide,
      hideOnRouteChange
    );
    const escapeState = computed(() => showing.value && hideOnRouteChange.value);
    function onEscapeKey(evt) {
      emit("escapeKey");
      hide(evt);
    }
    function applyEscapeKey(val) {
      if (val) {
        addEscapeKey(onEscapeKey);
      } else {
        removeEscapeKey(onEscapeKey);
      }
    }
    const instance = {
      belowBreakpoint,
      hide
    };
    const rightSide = computed(() => props.side === "right");
    const stateDirection = computed(
      () => ($q.lang.rtl ? -1 : 1) * (rightSide.value ? 1 : -1)
    );
    const flagBackdropBg = ref(0);
    const flagPanning = ref(false);
    const flagMiniAnimate = ref(false);
    const flagContentPosition = ref(
      // starting with "hidden" for SSR/SSG
      size.value * stateDirection.value
    );
    const otherSide = computed(() => rightSide.value ? "left" : "right");
    const offset = computed(
      () => showing.value && !belowBreakpoint.value && !props.overlay ? props.miniToOverlay ? props.miniWidth : size.value : 0
    );
    const backdropClass = computed(
      () => "fullscreen q-drawer__backdrop" + (!showing.value && !flagPanning.value ? " hidden" : "")
    );
    const backdropStyle = computed(() => ({
      backgroundColor: `rgba(0,0,0,${flagBackdropBg.value * 0.4})`
    }));
    const headerSlot = computed(
      () => rightSide.value ? $layout.rows.value.top[2] === "r" : $layout.rows.value.top[0] === "l"
    );
    const footerSlot = computed(
      () => rightSide.value ? $layout.rows.value.bottom[2] === "r" : $layout.rows.value.bottom[0] === "l"
    );
    const aboveStyle = computed(() => {
      const css = {};
      if ($layout.header.space && !headerSlot.value) {
        if (fixed.value) {
          css.top = `${$layout.header.offset}px`;
        } else if ($layout.header.space) {
          css.top = `${$layout.header.size}px`;
        }
      }
      if ($layout.footer.space && !footerSlot.value) {
        if (fixed.value) {
          css.bottom = `${$layout.footer.offset}px`;
        } else if ($layout.footer.space) {
          css.bottom = `${$layout.footer.size}px`;
        }
      }
      return css;
    });
    const style = computed(() => {
      const acc = {
        "--q-drawer-width": `${size.value}px`,
        transform: `translateX(${flagContentPosition.value}px)`
      };
      return belowBreakpoint.value ? acc : Object.assign(acc, aboveStyle.value);
    });
    const contentClass = computed(
      () => "q-drawer__content fit " + ($layout.isContainer.value ? "overflow-auto" : "scroll")
    );
    const classes = computed(
      () => `q-drawer q-drawer--${props.side}` + (flagMiniAnimate.value ? " q-drawer--mini-animate" : "") + (props.bordered ? " q-drawer--bordered" : "") + (isDark() ? " q-drawer--dark q-dark" : "") + (flagPanning.value ? " no-transition" : showing.value ? "" : " q-layout--prevent-focus") + (belowBreakpoint.value ? " fixed q-drawer--on-top q-drawer--mobile q-drawer--top-padding" : ` q-drawer--${isMini.value ? "mini" : "standard"}` + (fixed.value || !onLayout.value ? " fixed" : "") + (props.overlay || props.miniToOverlay ? " q-drawer--on-top" : "") + (headerSlot.value ? " q-drawer--top-padding" : ""))
    );
    const openDirective = computed(() => {
      const dir = $q.lang.rtl ? props.side : otherSide.value;
      return [
        [
          TouchPan,
          onOpenPan,
          void 0,
          {
            [dir]: true,
            mouse: true,
            // the strip sits on the screen edge, where iOS Safari runs
            // its back/forward navigation swipe; cancelling the detected
            // pan's touchmove is what keeps the browser out of it
            prevent: true
          }
        ]
      ];
    });
    const contentCloseDirective = computed(() => {
      const dir = $q.lang.rtl ? otherSide.value : props.side;
      return [
        [
          TouchPan,
          // TouchPan only acquires gestures while its value is a function,
          // so above the breakpoint or with no-swipe-close it gets disabled
          // in place; keying the directive on either would remount the whole
          // drawer content on every change (#17099, #12668)
          belowBreakpoint.value && !props.noSwipeClose ? onClosePan : void 0,
          void 0,
          {
            [dir]: true,
            mouse: true
          }
        ]
      ];
    });
    const backdropCloseDirective = computed(() => {
      const dir = $q.lang.rtl ? otherSide.value : props.side;
      return [
        [
          TouchPan,
          // disarmed in place while hidden or with no-swipe-backdrop, so the
          // backdrop element persists across open/close instead of being
          // re-created on every toggle
          showing.value && !props.noSwipeBackdrop ? onClosePan : void 0,
          void 0,
          {
            [dir]: true,
            mouse: true,
            mouseAllDir: true,
            // the backdrop reaches the opposite screen edge, see the
            // opener directive
            prevent: true
          }
        ]
      ];
    });
    function updateBelowBreakpoint() {
      updateLocal(
        belowBreakpoint,
        props.behavior === "mobile" || props.behavior !== "desktop" && $layout.totalWidth.value <= props.breakpoint
      );
    }
    watch(belowBreakpoint, (val) => {
      if (val) {
        lastDesktopState = showing.value;
        if (showing.value) hide(false);
      } else if (showing.value) {
        applyPosition(0);
        applyBackdrop(0);
        cleanup();
      } else if (!props.overlay && props.behavior !== "mobile" && lastDesktopState !== false) {
        show(false);
      }
    });
    watch(
      () => props.side,
      (newSide, oldSide) => {
        if ($layout.instances[oldSide] === instance) {
          $layout.instances[oldSide] = void 0;
          $layout[oldSide].space = false;
          $layout[oldSide].offset = 0;
        }
        $layout.instances[newSide] = instance;
        $layout[newSide].size = size.value;
        $layout[newSide].space = onLayout.value;
        $layout[newSide].offset = offset.value;
      }
    );
    watch($layout.totalWidth, () => {
      if ($layout.isContainer.value || !document.qScrollPrevented) {
        updateBelowBreakpoint();
      }
    });
    watch(() => props.behavior + props.breakpoint, updateBelowBreakpoint);
    watch($layout.isContainer, (val) => {
      if (showing.value) preventBodyScroll(!val);
      if (val) updateBelowBreakpoint();
    });
    watch($layout.scrollbarWidth, () => {
      applyPosition(showing.value ? 0 : void 0);
    });
    watch(offset, (val) => {
      updateLayout("offset", val);
    });
    watch(onLayout, (val) => {
      emit("onLayout", val);
      updateLayout("space", val);
    });
    watch(rightSide, () => {
      applyPosition();
    });
    watch(size, (val) => {
      applyPosition();
      updateSizeOnLayout(props.miniToOverlay, val);
    });
    watch(
      () => props.miniToOverlay,
      (val) => {
        updateSizeOnLayout(val, size.value);
      }
    );
    watch(
      () => $q.lang.rtl,
      () => {
        applyPosition();
      }
    );
    watch(
      () => props.mini,
      () => {
        if (props.noMiniAnimation) return;
        if (props.modelValue) {
          animateMini();
          $layout.animate();
        }
      }
    );
    watch(isMini, (val) => {
      emit("miniState", val);
    });
    function applyPosition(position) {
      if (position === void 0) {
        nextTick(() => {
          position = showing.value ? 0 : size.value;
          applyPosition(stateDirection.value * position);
        });
      } else {
        if ($layout.isContainer.value && rightSide.value && (belowBreakpoint.value || Math.abs(position) === size.value)) {
          position += stateDirection.value * $layout.scrollbarWidth.value;
        }
        flagContentPosition.value = position;
      }
    }
    function applyBackdrop(x) {
      flagBackdropBg.value = x;
    }
    function setScrollable(v) {
      const action = v ? "remove" : $layout.isContainer.value ? "" : "add";
      if (action !== "") {
        document.body.classList[action]("q-body--drawer-toggle");
      }
    }
    function animateMini() {
      if (timerMini !== null) clearTimeout(timerMini);
      if (vm.proxy && vm.proxy.$el) {
        vm.proxy.$el.classList.add("q-drawer--mini-animate");
      }
      flagMiniAnimate.value = true;
      timerMini = setTimeout(() => {
        timerMini = null;
        flagMiniAnimate.value = false;
        vm?.proxy?.$el?.classList.remove("q-drawer--mini-animate");
      }, 150);
    }
    function onOpenPan(evt) {
      if (showing.value) return;
      const width = size.value, position = between(evt.distance.x, 0, width);
      if (evt.isFinal) {
        const opened = position >= Math.min(75, width);
        if (opened) {
          show();
          emit("pan", { type: "open", stage: "end" });
        } else {
          $layout.animate();
          applyBackdrop(0);
          applyPosition(stateDirection.value * width);
          emit("pan", { type: "open", stage: "cancel" });
        }
        flagPanning.value = false;
        return;
      }
      applyPosition(
        ($q.lang.rtl ? !rightSide.value : rightSide.value) ? Math.max(width - position, 0) : Math.min(0, position - width)
      );
      applyBackdrop(between(position / width, 0, 1));
      if (evt.isFirst) {
        flagPanning.value = true;
        emit("pan", { type: "open", stage: "start" });
      }
    }
    function onClosePan(evt) {
      if (!showing.value) return;
      const width = size.value, dir = evt.direction === props.side, position = ($q.lang.rtl ? !dir : dir) ? between(evt.distance.x, 0, width) : 0;
      if (evt.isFinal) {
        const opened = Math.abs(position) < Math.min(75, width);
        if (opened) {
          $layout.animate();
          applyBackdrop(1);
          applyPosition(0);
          emit("pan", { type: "close", stage: "cancel" });
        } else {
          hide();
          emit("pan", { type: "close", stage: "end" });
        }
        flagPanning.value = false;
        return;
      }
      applyPosition(stateDirection.value * position);
      applyBackdrop(between(1 - position / width, 0, 1));
      if (evt.isFirst) {
        flagPanning.value = true;
        emit("pan", { type: "close", stage: "start" });
      }
    }
    function cleanup() {
      preventBodyScroll(false);
      setScrollable(true);
    }
    function updateLayout(prop, val) {
      $layout.update(props.side, prop, val);
    }
    function updateSizeOnLayout(miniToOverlay, newSize) {
      updateLayout("size", miniToOverlay ? props.miniWidth : newSize);
    }
    $layout.instances[props.side] = instance;
    updateSizeOnLayout(props.miniToOverlay, size.value);
    updateLayout("space", onLayout.value);
    updateLayout("offset", offset.value);
    if (props.showIfAbove && !props.modelValue && showing.value && props["onUpdate:modelValue"] !== void 0) {
      emit("update:modelValue", true);
    }
    onMounted(() => {
      emit("onLayout", onLayout.value);
      emit("miniState", isMini.value);
      watch(escapeState, applyEscapeKey, { immediate: true });
      lastDesktopState = props.showIfAbove;
      const fn = () => {
        const action = showing.value ? handleShow : handleHide;
        action(false, true);
      };
      if ($layout.totalWidth.value !== 0) {
        nextTick(fn);
        return;
      }
      layoutTotalWidthWatcher = watch($layout.totalWidth, () => {
        layoutTotalWidthWatcher();
        layoutTotalWidthWatcher = void 0;
        if (!showing.value && props.showIfAbove && !belowBreakpoint.value) {
          show(false);
        } else {
          fn();
        }
      });
    });
    onBeforeUnmount(() => {
      layoutTotalWidthWatcher?.();
      removeEscapeKey(onEscapeKey);
      if (timerMini !== null) {
        clearTimeout(timerMini);
        timerMini = null;
      }
      if (showing.value) cleanup();
      if ($layout.instances[props.side] === instance) {
        $layout.instances[props.side] = void 0;
        updateLayout("size", 0);
        updateLayout("offset", 0);
        updateLayout("space", false);
      }
    });
    return () => {
      const child = [];
      if (belowBreakpoint.value) {
        if (!props.noSwipeOpen) {
          child.push(
            withDirectives(
              h("div", {
                key: "open",
                class: `q-drawer__opener fixed-${props.side}`,
                "aria-hidden": "true"
              }),
              openDirective.value
            )
          );
        }
        child.push(
          withDirectives(
            h("div", {
              ref: "backdrop",
              class: backdropClass.value,
              style: backdropStyle.value,
              "aria-hidden": "true",
              onClick: hide
            }),
            backdropCloseDirective.value
          )
        );
      }
      const asideAttrs = {};
      const contentAttrs = {};
      for (const key in attrs) {
        if (key === "role" || key.startsWith("aria-")) {
          asideAttrs[key] = attrs[key];
        } else {
          contentAttrs[key] = attrs[key];
        }
      }
      const mini = isMini.value && slots.mini !== void 0;
      const content = [
        h(
          "div",
          {
            ...contentAttrs,
            key: String(mini),
            // required otherwise Vue will not diff correctly
            class: [contentClass.value, attrs.class]
          },
          mini ? slots.mini() : hSlot(slots.default)
        )
      ];
      if (props.elevated && showing.value) {
        content.push(
          h("div", {
            class: "q-layout__shadow absolute-full overflow-hidden no-pointer-events"
          })
        );
      }
      child.push(
        withDirectives(
          h(
            "aside",
            {
              ref: "content",
              class: classes.value,
              style: style.value,
              ...asideAttrs
            },
            content
          ),
          contentCloseDirective.value
        )
      );
      return h("div", { class: "q-drawer-container" }, child);
    };
  }
});
function validateComponent(comp) {
  let valid;
  try {
    valid = comp.validate();
  } catch (err) {
    return Promise.resolve({ valid: false, comp, err });
  }
  return typeof valid?.then === "function" ? valid.then(
    (isValid) => ({ valid: isValid, comp }),
    (err) => ({ valid: false, comp, err })
  ) : Promise.resolve({ valid, comp });
}
function emitOutcomeEvent(emit, res, compRef) {
  emit(`validation${res ? "Success" : "Error"}`, compRef);
}
const QForm = /* @__PURE__ */ createComponent({
  name: "QForm",
  props: {
    autofocus: Boolean,
    noErrorFocus: Boolean,
    noResetFocus: Boolean,
    greedy: Boolean,
    onSubmit: Function
  },
  emits: ["reset", "validationSuccess", "validationError"],
  setup(props, { slots, emit }) {
    const vm = getCurrentInstance();
    const rootRef = shallowRef(null);
    let validateIndex = 0;
    const registeredComponents = [];
    function validate(shouldFocus) {
      const localFocus = typeof shouldFocus === "boolean" ? shouldFocus : !props.noErrorFocus;
      const index = ++validateIndex;
      const errorsPromise = props.greedy ? Promise.all(registeredComponents.map(validateComponent)).then(
        (res) => res.filter((r) => !r.valid)
      ) : registeredComponents.reduce(
        (acc, comp) => acc.then(() => validateComponent(comp)).then((r) => {
          if (!r.valid) throw r;
        }),
        Promise.resolve()
      ).catch((err) => [err]);
      return errorsPromise.then((errors) => {
        if (errors === void 0 || errors.length === 0) {
          if (index === validateIndex) emitOutcomeEvent(emit, true);
          return true;
        }
        if (index === validateIndex) {
          const { comp, err } = errors[0];
          if (err !== void 0) console.error(err);
          emitOutcomeEvent(emit, false, comp);
          if (localFocus) {
            const activeError = errors.find(
              ({ comp: compRef }) => typeof compRef.focus === "function" && !vmIsDestroyed(compRef.$)
            );
            if (activeError !== void 0) {
              activeError.comp.focus();
            }
          }
        }
        return false;
      });
    }
    function resetValidation() {
      validateIndex++;
      registeredComponents.forEach((comp) => {
        if (typeof comp.resetValidation === "function") {
          comp.resetValidation();
        }
      });
    }
    function submit(evt) {
      if (evt !== void 0) stopAndPrevent(evt);
      const index = validateIndex + 1;
      validate().then((val) => {
        if (index === validateIndex && val) {
          if (props.onSubmit !== void 0) {
            emit("submit", evt);
          } else if (evt?.target !== void 0 && typeof evt.target.submit === "function") {
            evt.target.submit();
          }
        }
      });
    }
    function reset(evt) {
      if (evt !== void 0) stopAndPrevent(evt);
      emit("reset");
      nextTick(() => {
        resetValidation();
        if (props.autofocus && !props.noResetFocus) {
          focus();
        }
      });
    }
    function focus() {
      addFocusFn(() => {
        if (rootRef.value === null) return;
        const target = rootRef.value.querySelector(
          "[autofocus][tabindex], [data-autofocus][tabindex]"
        ) || rootRef.value.querySelector(
          "[autofocus] [tabindex], [data-autofocus] [tabindex]"
        ) || rootRef.value.querySelector("[autofocus], [data-autofocus]") || Array.prototype.find.call(
          rootRef.value.querySelectorAll("[tabindex]"),
          (el) => el.tabIndex !== -1
        );
        target?.focus({ preventScroll: true });
      });
    }
    provide(formKey, {
      bindComponent(vmProxy) {
        registeredComponents.push(vmProxy);
      },
      unbindComponent(vmProxy) {
        const index = registeredComponents.indexOf(vmProxy);
        if (index !== -1) {
          registeredComponents.splice(index, 1);
        }
      }
    });
    let shouldActivate = false;
    onDeactivated(() => {
      shouldActivate = true;
    });
    onActivated(() => {
      if (shouldActivate && props.autofocus) {
        focus();
      }
    });
    onMounted(() => {
      if (props.autofocus) focus();
    });
    Object.assign(vm.proxy, {
      validate,
      resetValidation,
      submit,
      reset,
      focus,
      getValidationComponents: () => registeredComponents
    });
    return () => h(
      "form",
      {
        class: "q-form",
        ref: rootRef,
        onSubmit: submit,
        onReset: reset
      },
      hSlot(slots.default)
    );
  }
});
export {
  QToolbarTitle as Q,
  QDrawer as a,
  QForm as b
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUZvcm0tRGRmNTlJNlEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdG9vbGJhci9RVG9vbGJhclRpdGxlLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9kcmF3ZXIvUURyYXdlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvZm9ybS9RRm9ybS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVRvb2xiYXJUaXRsZScsXG5cbiAgcHJvcHM6IHtcbiAgICBzaHJpbms6IEJvb2xlYW5cbiAgfSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cyB9KSB7XG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgJ3EtdG9vbGJhcl9fdGl0bGUgZWxsaXBzaXMnICsgKHByb3BzLnNocmluayA/ICcgY29sLXNocmluaycgOiAnJylcbiAgICAgICAgfSxcbiAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgIClcbiAgfVxufSlcbiIsImltcG9ydCB7XG4gIGNvbXB1dGVkLFxuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIGluamVjdCxcbiAgbmV4dFRpY2ssXG4gIG9uQmVmb3JlVW5tb3VudCxcbiAgb25Nb3VudGVkLFxuICByZWYsXG4gIHdhdGNoLFxuICB3aXRoRGlyZWN0aXZlc1xufSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZUhpc3RvcnkgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtaGlzdG9yeS91c2UtaGlzdG9yeS5qcydcbmltcG9ydCB1c2VNb2RlbFRvZ2dsZSwge1xuICB1c2VNb2RlbFRvZ2dsZUVtaXRzLFxuICB1c2VNb2RlbFRvZ2dsZVByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLW1vZGVsLXRvZ2dsZS91c2UtbW9kZWwtdG9nZ2xlLmpzJ1xuaW1wb3J0IHVzZVByZXZlbnRTY3JvbGwgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtcHJldmVudC1zY3JvbGwvdXNlLXByZXZlbnQtc2Nyb2xsLmpzJ1xuaW1wb3J0IHVzZVRpbWVvdXQgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXRpbWVvdXQvdXNlLXRpbWVvdXQuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcblxuaW1wb3J0IFRvdWNoUGFuIGZyb20gJy4uLy4uL2RpcmVjdGl2ZXMvdG91Y2gtcGFuL1RvdWNoUGFuLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBiZXR3ZWVuIH0gZnJvbSAnLi4vLi4vdXRpbHMvZm9ybWF0L2Zvcm1hdC5qcydcbmltcG9ydCB7XG4gIGFkZEVzY2FwZUtleSxcbiAgcmVtb3ZlRXNjYXBlS2V5XG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUua2V5Ym9hcmQvZXNjYXBlLWtleS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IHtcbiAgZW1wdHlSZW5kZXJGbixcbiAgbGF5b3V0S2V5XG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc3ltYm9scy9zeW1ib2xzLmpzJ1xuXG5jb25zdCBkdXJhdGlvbiA9IDE1MFxuXG5mdW5jdGlvbiB1cGRhdGVMb2NhbChwcm9wLCB2YWwpIHtcbiAgaWYgKHByb3AudmFsdWUgIT09IHZhbCkge1xuICAgIHByb3AudmFsdWUgPSB2YWxcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRRHJhd2VyJyxcblxuICBpbmhlcml0QXR0cnM6IGZhbHNlLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlTW9kZWxUb2dnbGVQcm9wcyxcbiAgICAuLi51c2VEYXJrUHJvcHMsXG5cbiAgICBzaWRlOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnbGVmdCcsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gWydsZWZ0JywgJ3JpZ2h0J10uaW5jbHVkZXModilcbiAgICB9LFxuXG4gICAgd2lkdGg6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDMwMFxuICAgIH0sXG5cbiAgICBtaW5pOiBCb29sZWFuLFxuICAgIG1pbmlUb092ZXJsYXk6IEJvb2xlYW4sXG4gICAgbWluaVdpZHRoOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiA1N1xuICAgIH0sXG4gICAgbm9NaW5pQW5pbWF0aW9uOiBCb29sZWFuLFxuXG4gICAgYnJlYWtwb2ludDoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMTAyM1xuICAgIH0sXG4gICAgc2hvd0lmQWJvdmU6IEJvb2xlYW4sXG5cbiAgICBiZWhhdmlvcjoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgdmFsaWRhdG9yOiB2ID0+IFsnZGVmYXVsdCcsICdkZXNrdG9wJywgJ21vYmlsZSddLmluY2x1ZGVzKHYpLFxuICAgICAgZGVmYXVsdDogJ2RlZmF1bHQnXG4gICAgfSxcblxuICAgIGJvcmRlcmVkOiBCb29sZWFuLFxuICAgIGVsZXZhdGVkOiBCb29sZWFuLFxuXG4gICAgb3ZlcmxheTogQm9vbGVhbixcbiAgICBwZXJzaXN0ZW50OiBCb29sZWFuLFxuICAgIG5vU3dpcGVPcGVuOiBCb29sZWFuLFxuICAgIG5vU3dpcGVDbG9zZTogQm9vbGVhbixcbiAgICBub1N3aXBlQmFja2Ryb3A6IEJvb2xlYW5cbiAgfSxcblxuICBlbWl0czogWy4uLnVzZU1vZGVsVG9nZ2xlRW1pdHMsICdvbkxheW91dCcsICdtaW5pU3RhdGUnLCAnZXNjYXBlS2V5JywgJ3BhbiddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0LCBhdHRycyB9KSB7XG4gICAgY29uc3Qgdm0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuICAgIGNvbnN0IHsgcHJldmVudEJvZHlTY3JvbGwgfSA9IHVzZVByZXZlbnRTY3JvbGwoKVxuICAgIGNvbnN0IHsgcmVnaXN0ZXJUaW1lb3V0LCByZW1vdmVUaW1lb3V0IH0gPSB1c2VUaW1lb3V0KClcblxuICAgIGNvbnN0ICRsYXlvdXQgPSBpbmplY3QobGF5b3V0S2V5LCBlbXB0eVJlbmRlckZuKVxuICAgIGlmICgkbGF5b3V0ID09PSBlbXB0eVJlbmRlckZuKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdRRHJhd2VyIG5lZWRzIHRvIGJlIGNoaWxkIG9mIFFMYXlvdXQnKVxuICAgICAgcmV0dXJuIGVtcHR5UmVuZGVyRm5cbiAgICB9XG5cbiAgICBsZXQgbGFzdERlc2t0b3BTdGF0ZSxcbiAgICAgIHRpbWVyTWluaSA9IG51bGwsXG4gICAgICBsYXlvdXRUb3RhbFdpZHRoV2F0Y2hlclxuXG4gICAgY29uc3QgYmVsb3dCcmVha3BvaW50ID0gcmVmKFxuICAgICAgcHJvcHMuYmVoYXZpb3IgPT09ICdtb2JpbGUnIHx8XG4gICAgICAgIChwcm9wcy5iZWhhdmlvciAhPT0gJ2Rlc2t0b3AnICYmXG4gICAgICAgICAgJGxheW91dC50b3RhbFdpZHRoLnZhbHVlIDw9IHByb3BzLmJyZWFrcG9pbnQpXG4gICAgKVxuXG4gICAgY29uc3QgaXNNaW5pID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMubWluaSAmJiAhYmVsb3dCcmVha3BvaW50LnZhbHVlKVxuICAgIGNvbnN0IHNpemUgPSBjb21wdXRlZCgoKSA9PiAoaXNNaW5pLnZhbHVlID8gcHJvcHMubWluaVdpZHRoIDogcHJvcHMud2lkdGgpKVxuICAgIGNvbnN0IGZpeGVkID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICBwcm9wcy5vdmVybGF5IHx8XG4gICAgICAgIHByb3BzLm1pbmlUb092ZXJsYXkgfHxcbiAgICAgICAgJGxheW91dC52aWV3LnZhbHVlLmluY2x1ZGVzKHJpZ2h0U2lkZS52YWx1ZSA/ICdSJyA6ICdMJykgfHxcbiAgICAgICAgKCRxLnBsYXRmb3JtLmlzLmlvcyAmJiAkbGF5b3V0LmlzQ29udGFpbmVyLnZhbHVlKVxuICAgIClcblxuICAgIGNvbnN0IHNob3dpbmcgPSByZWYoXG4gICAgICAocHJvcHMuc2hvd0lmQWJvdmUgJiYgIWJlbG93QnJlYWtwb2ludC52YWx1ZSkgfHwgcHJvcHMubW9kZWxWYWx1ZSA9PT0gdHJ1ZVxuICAgIClcblxuICAgIGNvbnN0IG9uTGF5b3V0ID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PiAhcHJvcHMub3ZlcmxheSAmJiBzaG93aW5nLnZhbHVlICYmICFiZWxvd0JyZWFrcG9pbnQudmFsdWVcbiAgICApXG5cbiAgICBjb25zdCBvblNjcmVlbk92ZXJsYXkgPSBjb21wdXRlZChcbiAgICAgICgpID0+IHByb3BzLm92ZXJsYXkgJiYgc2hvd2luZy52YWx1ZSAmJiAhYmVsb3dCcmVha3BvaW50LnZhbHVlXG4gICAgKVxuXG4gICAgY29uc3QgaGlkZU9uUm91dGVDaGFuZ2UgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICFwcm9wcy5wZXJzaXN0ZW50ICYmIChiZWxvd0JyZWFrcG9pbnQudmFsdWUgfHwgb25TY3JlZW5PdmVybGF5LnZhbHVlKVxuICAgIClcblxuICAgIGZ1bmN0aW9uIGhhbmRsZVNob3coZXZ0LCBub0V2ZW50KSB7XG4gICAgICBhZGRUb0hpc3RvcnkoKVxuXG4gICAgICBpZiAoZXZ0ICE9PSBmYWxzZSkgJGxheW91dC5hbmltYXRlKClcbiAgICAgIGFwcGx5UG9zaXRpb24oMClcblxuICAgICAgaWYgKGJlbG93QnJlYWtwb2ludC52YWx1ZSkge1xuICAgICAgICBjb25zdCBvdGhlckluc3RhbmNlID0gJGxheW91dC5pbnN0YW5jZXNbb3RoZXJTaWRlLnZhbHVlXVxuICAgICAgICAvLyB0aGUgbGF5b3V0IGhvbGRzIHRoZSByYXcgaW5zdGFuY2UsIHNvIHRoaXMgaXMgdGhlIHJlZiBpdHNlbGZcbiAgICAgICAgaWYgKG90aGVySW5zdGFuY2U/LmJlbG93QnJlYWtwb2ludC52YWx1ZSkge1xuICAgICAgICAgIG90aGVySW5zdGFuY2UuaGlkZShmYWxzZSlcbiAgICAgICAgfVxuXG4gICAgICAgIGFwcGx5QmFja2Ryb3AoMSlcbiAgICAgICAgaWYgKCEkbGF5b3V0LmlzQ29udGFpbmVyLnZhbHVlKSBwcmV2ZW50Qm9keVNjcm9sbCh0cnVlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXBwbHlCYWNrZHJvcCgwKVxuICAgICAgICBpZiAoZXZ0ICE9PSBmYWxzZSkgc2V0U2Nyb2xsYWJsZShmYWxzZSlcbiAgICAgIH1cblxuICAgICAgcmVnaXN0ZXJUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgaWYgKGV2dCAhPT0gZmFsc2UpIHNldFNjcm9sbGFibGUodHJ1ZSlcbiAgICAgICAgaWYgKCFub0V2ZW50KSBlbWl0KCdzaG93JywgZXZ0KVxuICAgICAgfSwgZHVyYXRpb24pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaGFuZGxlSGlkZShldnQsIG5vRXZlbnQpIHtcbiAgICAgIHJlbW92ZUZyb21IaXN0b3J5KClcblxuICAgICAgaWYgKGV2dCAhPT0gZmFsc2UpICRsYXlvdXQuYW5pbWF0ZSgpXG5cbiAgICAgIGFwcGx5QmFja2Ryb3AoMClcbiAgICAgIGFwcGx5UG9zaXRpb24oc3RhdGVEaXJlY3Rpb24udmFsdWUgKiBzaXplLnZhbHVlKVxuXG4gICAgICBjbGVhbnVwKClcblxuICAgICAgaWYgKCFub0V2ZW50KSB7XG4gICAgICAgIHJlZ2lzdGVyVGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgZW1pdCgnaGlkZScsIGV2dClcbiAgICAgICAgfSwgZHVyYXRpb24pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZW1vdmVUaW1lb3V0KClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB7IHNob3csIGhpZGUgfSA9IHVzZU1vZGVsVG9nZ2xlKHtcbiAgICAgIHNob3dpbmcsXG4gICAgICBoaWRlT25Sb3V0ZUNoYW5nZSxcbiAgICAgIGhhbmRsZVNob3csXG4gICAgICBoYW5kbGVIaWRlXG4gICAgfSlcblxuICAgIGNvbnN0IHsgYWRkVG9IaXN0b3J5LCByZW1vdmVGcm9tSGlzdG9yeSB9ID0gdXNlSGlzdG9yeShcbiAgICAgIHNob3dpbmcsXG4gICAgICBoaWRlLFxuICAgICAgaGlkZU9uUm91dGVDaGFuZ2VcbiAgICApXG5cbiAgICAvLyBJbiBpdHMgbW9kYWwgc3RhdGUgKGJlbG93IGJyZWFrcG9pbnQgb3Igc2hvd24gb3ZlcmxheSkgdGhlIGRyYXdlciBpc1xuICAgIC8vIGRpc21pc3NlZCB0aHJvdWdoIHBvaW50ZXItb25seSBwYXRocyAoYmFja2Ryb3AgY2xpY2ssIHN3aXBlKTsgV0NBR1xuICAgIC8vIGFza3MgZm9yIGEga2V5Ym9hcmQgcGF0aCBhcyB3ZWxsLCBzbyBFU0NBUEUgY2xvc2VzIGl0IC0tIHVuZGVyIHRoZVxuICAgIC8vIHNhbWUgY29uZGl0aW9ucywgbm9uLXBlcnNpc3RlbnQgb25seSAobW9iaWxlIGtlZXBzIHRoZSBiYWNrIGJ1dHRvblxuICAgIC8vIHRocm91Z2ggdGhlIEhpc3RvcnkgcGx1Z2luKVxuICAgIGNvbnN0IGVzY2FwZVN0YXRlID0gY29tcHV0ZWQoKCkgPT4gc2hvd2luZy52YWx1ZSAmJiBoaWRlT25Sb3V0ZUNoYW5nZS52YWx1ZSlcblxuICAgIGZ1bmN0aW9uIG9uRXNjYXBlS2V5KGV2dCkge1xuICAgICAgZW1pdCgnZXNjYXBlS2V5JylcbiAgICAgIGhpZGUoZXZ0KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGFwcGx5RXNjYXBlS2V5KHZhbCkge1xuICAgICAgLy8gYSB3YXRjaGVyIG9ubHkgZmlyZXMgb24gdmFsdWUgY2hhbmdlcywgc28gYWRkL3JlbW92ZVxuICAgICAgLy8gc3RyaWN0bHkgYWx0ZXJuYXRlIGFuZCBjYW4gbmV2ZXIgZG91YmxlLXJlZ2lzdGVyXG4gICAgICBpZiAodmFsKSB7XG4gICAgICAgIGFkZEVzY2FwZUtleShvbkVzY2FwZUtleSlcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJlbW92ZUVzY2FwZUtleShvbkVzY2FwZUtleSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBpbnN0YW5jZSA9IHtcbiAgICAgIGJlbG93QnJlYWtwb2ludCxcbiAgICAgIGhpZGVcbiAgICB9XG5cbiAgICBjb25zdCByaWdodFNpZGUgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5zaWRlID09PSAncmlnaHQnKVxuXG4gICAgY29uc3Qgc3RhdGVEaXJlY3Rpb24gPSBjb21wdXRlZChcbiAgICAgICgpID0+ICgkcS5sYW5nLnJ0bCA/IC0xIDogMSkgKiAocmlnaHRTaWRlLnZhbHVlID8gMSA6IC0xKVxuICAgIClcblxuICAgIGNvbnN0IGZsYWdCYWNrZHJvcEJnID0gcmVmKDApXG4gICAgY29uc3QgZmxhZ1Bhbm5pbmcgPSByZWYoZmFsc2UpXG4gICAgY29uc3QgZmxhZ01pbmlBbmltYXRlID0gcmVmKGZhbHNlKVxuICAgIGNvbnN0IGZsYWdDb250ZW50UG9zaXRpb24gPSByZWYoXG4gICAgICAvLyBzdGFydGluZyB3aXRoIFwiaGlkZGVuXCIgZm9yIFNTUi9TU0dcbiAgICAgIHNpemUudmFsdWUgKiBzdGF0ZURpcmVjdGlvbi52YWx1ZVxuICAgIClcblxuICAgIGNvbnN0IG90aGVyU2lkZSA9IGNvbXB1dGVkKCgpID0+IChyaWdodFNpZGUudmFsdWUgPyAnbGVmdCcgOiAncmlnaHQnKSlcbiAgICBjb25zdCBvZmZzZXQgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgc2hvd2luZy52YWx1ZSAmJiAhYmVsb3dCcmVha3BvaW50LnZhbHVlICYmICFwcm9wcy5vdmVybGF5XG4gICAgICAgID8gcHJvcHMubWluaVRvT3ZlcmxheVxuICAgICAgICAgID8gcHJvcHMubWluaVdpZHRoXG4gICAgICAgICAgOiBzaXplLnZhbHVlXG4gICAgICAgIDogMFxuICAgIClcblxuICAgIGNvbnN0IGJhY2tkcm9wQ2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdmdWxsc2NyZWVuIHEtZHJhd2VyX19iYWNrZHJvcCcgK1xuICAgICAgICAoIXNob3dpbmcudmFsdWUgJiYgIWZsYWdQYW5uaW5nLnZhbHVlID8gJyBoaWRkZW4nIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgYmFja2Ryb3BTdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IGByZ2JhKDAsMCwwLCR7ZmxhZ0JhY2tkcm9wQmcudmFsdWUgKiAwLjR9KWBcbiAgICB9KSlcblxuICAgIGNvbnN0IGhlYWRlclNsb3QgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcmlnaHRTaWRlLnZhbHVlXG4gICAgICAgID8gJGxheW91dC5yb3dzLnZhbHVlLnRvcFsyXSA9PT0gJ3InXG4gICAgICAgIDogJGxheW91dC5yb3dzLnZhbHVlLnRvcFswXSA9PT0gJ2wnXG4gICAgKVxuXG4gICAgY29uc3QgZm9vdGVyU2xvdCA9IGNvbXB1dGVkKCgpID0+XG4gICAgICByaWdodFNpZGUudmFsdWVcbiAgICAgICAgPyAkbGF5b3V0LnJvd3MudmFsdWUuYm90dG9tWzJdID09PSAncidcbiAgICAgICAgOiAkbGF5b3V0LnJvd3MudmFsdWUuYm90dG9tWzBdID09PSAnbCdcbiAgICApXG5cbiAgICBjb25zdCBhYm92ZVN0eWxlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgY3NzID0ge31cblxuICAgICAgaWYgKCRsYXlvdXQuaGVhZGVyLnNwYWNlICYmICFoZWFkZXJTbG90LnZhbHVlKSB7XG4gICAgICAgIGlmIChmaXhlZC52YWx1ZSkge1xuICAgICAgICAgIGNzcy50b3AgPSBgJHskbGF5b3V0LmhlYWRlci5vZmZzZXR9cHhgXG4gICAgICAgIH0gZWxzZSBpZiAoJGxheW91dC5oZWFkZXIuc3BhY2UpIHtcbiAgICAgICAgICBjc3MudG9wID0gYCR7JGxheW91dC5oZWFkZXIuc2l6ZX1weGBcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoJGxheW91dC5mb290ZXIuc3BhY2UgJiYgIWZvb3RlclNsb3QudmFsdWUpIHtcbiAgICAgICAgaWYgKGZpeGVkLnZhbHVlKSB7XG4gICAgICAgICAgY3NzLmJvdHRvbSA9IGAkeyRsYXlvdXQuZm9vdGVyLm9mZnNldH1weGBcbiAgICAgICAgfSBlbHNlIGlmICgkbGF5b3V0LmZvb3Rlci5zcGFjZSkge1xuICAgICAgICAgIGNzcy5ib3R0b20gPSBgJHskbGF5b3V0LmZvb3Rlci5zaXplfXB4YFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBjc3NcbiAgICB9KVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY2MgPSB7XG4gICAgICAgICctLXEtZHJhd2VyLXdpZHRoJzogYCR7c2l6ZS52YWx1ZX1weGAsXG4gICAgICAgIHRyYW5zZm9ybTogYHRyYW5zbGF0ZVgoJHtmbGFnQ29udGVudFBvc2l0aW9uLnZhbHVlfXB4KWBcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGJlbG93QnJlYWtwb2ludC52YWx1ZSA/IGFjYyA6IE9iamVjdC5hc3NpZ24oYWNjLCBhYm92ZVN0eWxlLnZhbHVlKVxuICAgIH0pXG5cbiAgICBjb25zdCBjb250ZW50Q2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLWRyYXdlcl9fY29udGVudCBmaXQgJyArXG4gICAgICAgICgkbGF5b3V0LmlzQ29udGFpbmVyLnZhbHVlID8gJ292ZXJmbG93LWF1dG8nIDogJ3Njcm9sbCcpXG4gICAgKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgYHEtZHJhd2VyIHEtZHJhd2VyLS0ke3Byb3BzLnNpZGV9YCArXG4gICAgICAgIChmbGFnTWluaUFuaW1hdGUudmFsdWUgPyAnIHEtZHJhd2VyLS1taW5pLWFuaW1hdGUnIDogJycpICtcbiAgICAgICAgKHByb3BzLmJvcmRlcmVkID8gJyBxLWRyYXdlci0tYm9yZGVyZWQnIDogJycpICtcbiAgICAgICAgKGlzRGFyaygpID8gJyBxLWRyYXdlci0tZGFyayBxLWRhcmsnIDogJycpICtcbiAgICAgICAgKGZsYWdQYW5uaW5nLnZhbHVlXG4gICAgICAgICAgPyAnIG5vLXRyYW5zaXRpb24nXG4gICAgICAgICAgOiBzaG93aW5nLnZhbHVlXG4gICAgICAgICAgICA/ICcnXG4gICAgICAgICAgICA6ICcgcS1sYXlvdXQtLXByZXZlbnQtZm9jdXMnKSArXG4gICAgICAgIChiZWxvd0JyZWFrcG9pbnQudmFsdWVcbiAgICAgICAgICA/ICcgZml4ZWQgcS1kcmF3ZXItLW9uLXRvcCBxLWRyYXdlci0tbW9iaWxlIHEtZHJhd2VyLS10b3AtcGFkZGluZydcbiAgICAgICAgICA6IGAgcS1kcmF3ZXItLSR7aXNNaW5pLnZhbHVlID8gJ21pbmknIDogJ3N0YW5kYXJkJ31gICtcbiAgICAgICAgICAgIChmaXhlZC52YWx1ZSB8fCAhb25MYXlvdXQudmFsdWUgPyAnIGZpeGVkJyA6ICcnKSArXG4gICAgICAgICAgICAocHJvcHMub3ZlcmxheSB8fCBwcm9wcy5taW5pVG9PdmVybGF5ID8gJyBxLWRyYXdlci0tb24tdG9wJyA6ICcnKSArXG4gICAgICAgICAgICAoaGVhZGVyU2xvdC52YWx1ZSA/ICcgcS1kcmF3ZXItLXRvcC1wYWRkaW5nJyA6ICcnKSlcbiAgICApXG5cbiAgICBjb25zdCBvcGVuRGlyZWN0aXZlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgLy8gaWYgcHJvcHMubm9Td2lwZU9wZW4gIT09IHRydWVcbiAgICAgIGNvbnN0IGRpciA9ICRxLmxhbmcucnRsID8gcHJvcHMuc2lkZSA6IG90aGVyU2lkZS52YWx1ZVxuXG4gICAgICByZXR1cm4gW1xuICAgICAgICBbXG4gICAgICAgICAgVG91Y2hQYW4sXG4gICAgICAgICAgb25PcGVuUGFuLFxuICAgICAgICAgIHZvaWQgMCxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBbZGlyXTogdHJ1ZSxcbiAgICAgICAgICAgIG1vdXNlOiB0cnVlLFxuICAgICAgICAgICAgLy8gdGhlIHN0cmlwIHNpdHMgb24gdGhlIHNjcmVlbiBlZGdlLCB3aGVyZSBpT1MgU2FmYXJpIHJ1bnNcbiAgICAgICAgICAgIC8vIGl0cyBiYWNrL2ZvcndhcmQgbmF2aWdhdGlvbiBzd2lwZTsgY2FuY2VsbGluZyB0aGUgZGV0ZWN0ZWRcbiAgICAgICAgICAgIC8vIHBhbidzIHRvdWNobW92ZSBpcyB3aGF0IGtlZXBzIHRoZSBicm93c2VyIG91dCBvZiBpdFxuICAgICAgICAgICAgcHJldmVudDogdHJ1ZVxuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgXVxuICAgIH0pXG5cbiAgICBjb25zdCBjb250ZW50Q2xvc2VEaXJlY3RpdmUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBkaXIgPSAkcS5sYW5nLnJ0bCA/IG90aGVyU2lkZS52YWx1ZSA6IHByb3BzLnNpZGVcblxuICAgICAgcmV0dXJuIFtcbiAgICAgICAgW1xuICAgICAgICAgIFRvdWNoUGFuLFxuICAgICAgICAgIC8vIFRvdWNoUGFuIG9ubHkgYWNxdWlyZXMgZ2VzdHVyZXMgd2hpbGUgaXRzIHZhbHVlIGlzIGEgZnVuY3Rpb24sXG4gICAgICAgICAgLy8gc28gYWJvdmUgdGhlIGJyZWFrcG9pbnQgb3Igd2l0aCBuby1zd2lwZS1jbG9zZSBpdCBnZXRzIGRpc2FibGVkXG4gICAgICAgICAgLy8gaW4gcGxhY2U7IGtleWluZyB0aGUgZGlyZWN0aXZlIG9uIGVpdGhlciB3b3VsZCByZW1vdW50IHRoZSB3aG9sZVxuICAgICAgICAgIC8vIGRyYXdlciBjb250ZW50IG9uIGV2ZXJ5IGNoYW5nZSAoIzE3MDk5LCAjMTI2NjgpXG4gICAgICAgICAgYmVsb3dCcmVha3BvaW50LnZhbHVlICYmICFwcm9wcy5ub1N3aXBlQ2xvc2UgPyBvbkNsb3NlUGFuIDogdm9pZCAwLFxuICAgICAgICAgIHZvaWQgMCxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBbZGlyXTogdHJ1ZSxcbiAgICAgICAgICAgIG1vdXNlOiB0cnVlXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICBdXG4gICAgfSlcblxuICAgIGNvbnN0IGJhY2tkcm9wQ2xvc2VEaXJlY3RpdmUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBkaXIgPSAkcS5sYW5nLnJ0bCA/IG90aGVyU2lkZS52YWx1ZSA6IHByb3BzLnNpZGVcblxuICAgICAgcmV0dXJuIFtcbiAgICAgICAgW1xuICAgICAgICAgIFRvdWNoUGFuLFxuICAgICAgICAgIC8vIGRpc2FybWVkIGluIHBsYWNlIHdoaWxlIGhpZGRlbiBvciB3aXRoIG5vLXN3aXBlLWJhY2tkcm9wLCBzbyB0aGVcbiAgICAgICAgICAvLyBiYWNrZHJvcCBlbGVtZW50IHBlcnNpc3RzIGFjcm9zcyBvcGVuL2Nsb3NlIGluc3RlYWQgb2YgYmVpbmdcbiAgICAgICAgICAvLyByZS1jcmVhdGVkIG9uIGV2ZXJ5IHRvZ2dsZVxuICAgICAgICAgIHNob3dpbmcudmFsdWUgJiYgIXByb3BzLm5vU3dpcGVCYWNrZHJvcCA/IG9uQ2xvc2VQYW4gOiB2b2lkIDAsXG4gICAgICAgICAgdm9pZCAwLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIFtkaXJdOiB0cnVlLFxuICAgICAgICAgICAgbW91c2U6IHRydWUsXG4gICAgICAgICAgICBtb3VzZUFsbERpcjogdHJ1ZSxcbiAgICAgICAgICAgIC8vIHRoZSBiYWNrZHJvcCByZWFjaGVzIHRoZSBvcHBvc2l0ZSBzY3JlZW4gZWRnZSwgc2VlIHRoZVxuICAgICAgICAgICAgLy8gb3BlbmVyIGRpcmVjdGl2ZVxuICAgICAgICAgICAgcHJldmVudDogdHJ1ZVxuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgXVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiB1cGRhdGVCZWxvd0JyZWFrcG9pbnQoKSB7XG4gICAgICB1cGRhdGVMb2NhbChcbiAgICAgICAgYmVsb3dCcmVha3BvaW50LFxuICAgICAgICBwcm9wcy5iZWhhdmlvciA9PT0gJ21vYmlsZScgfHxcbiAgICAgICAgICAocHJvcHMuYmVoYXZpb3IgIT09ICdkZXNrdG9wJyAmJlxuICAgICAgICAgICAgJGxheW91dC50b3RhbFdpZHRoLnZhbHVlIDw9IHByb3BzLmJyZWFrcG9pbnQpXG4gICAgICApXG4gICAgfVxuXG4gICAgd2F0Y2goYmVsb3dCcmVha3BvaW50LCB2YWwgPT4ge1xuICAgICAgaWYgKHZhbCkge1xuICAgICAgICAvLyBmcm9tIGxnIHRvIHhzXG4gICAgICAgIGxhc3REZXNrdG9wU3RhdGUgPSBzaG93aW5nLnZhbHVlXG4gICAgICAgIGlmIChzaG93aW5nLnZhbHVlKSBoaWRlKGZhbHNlKVxuICAgICAgfSBlbHNlIGlmIChzaG93aW5nLnZhbHVlKSB7XG4gICAgICAgIC8vIGZyb20geHMgdG8gbGc7IGEgZHJhd2VyIG9wZW5lZCBiZWxvdyB0aGUgYnJlYWtwb2ludCBob2xkcyB0aGVcbiAgICAgICAgLy8gYm9keSBzY3JvbGwgbG9jayBhbmQgdGhlIGJhY2tkcm9wLCBib3RoIG9mIHdoaWNoIG11c3QgZ29cbiAgICAgICAgLy8gcmVnYXJkbGVzcyBvZiBob3cgaXQgd2FzIGxlZnQgb24gZGVza3RvcCAoIzE2NjUxKVxuICAgICAgICBhcHBseVBvc2l0aW9uKDApXG4gICAgICAgIGFwcGx5QmFja2Ryb3AoMClcbiAgICAgICAgY2xlYW51cCgpXG4gICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAhcHJvcHMub3ZlcmxheSAmJlxuICAgICAgICBwcm9wcy5iZWhhdmlvciAhPT0gJ21vYmlsZScgJiZcbiAgICAgICAgbGFzdERlc2t0b3BTdGF0ZSAhPT0gZmFsc2VcbiAgICAgICkge1xuICAgICAgICBzaG93KGZhbHNlKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLnNpZGUsXG4gICAgICAobmV3U2lkZSwgb2xkU2lkZSkgPT4ge1xuICAgICAgICBpZiAoJGxheW91dC5pbnN0YW5jZXNbb2xkU2lkZV0gPT09IGluc3RhbmNlKSB7XG4gICAgICAgICAgJGxheW91dC5pbnN0YW5jZXNbb2xkU2lkZV0gPSB2b2lkIDBcbiAgICAgICAgICAkbGF5b3V0W29sZFNpZGVdLnNwYWNlID0gZmFsc2VcbiAgICAgICAgICAkbGF5b3V0W29sZFNpZGVdLm9mZnNldCA9IDBcbiAgICAgICAgfVxuXG4gICAgICAgICRsYXlvdXQuaW5zdGFuY2VzW25ld1NpZGVdID0gaW5zdGFuY2VcbiAgICAgICAgJGxheW91dFtuZXdTaWRlXS5zaXplID0gc2l6ZS52YWx1ZVxuICAgICAgICAkbGF5b3V0W25ld1NpZGVdLnNwYWNlID0gb25MYXlvdXQudmFsdWVcbiAgICAgICAgJGxheW91dFtuZXdTaWRlXS5vZmZzZXQgPSBvZmZzZXQudmFsdWVcbiAgICAgIH1cbiAgICApXG5cbiAgICB3YXRjaCgkbGF5b3V0LnRvdGFsV2lkdGgsICgpID0+IHtcbiAgICAgIGlmICgkbGF5b3V0LmlzQ29udGFpbmVyLnZhbHVlIHx8ICFkb2N1bWVudC5xU2Nyb2xsUHJldmVudGVkKSB7XG4gICAgICAgIHVwZGF0ZUJlbG93QnJlYWtwb2ludCgpXG4gICAgICB9XG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLmJlaGF2aW9yICsgcHJvcHMuYnJlYWtwb2ludCwgdXBkYXRlQmVsb3dCcmVha3BvaW50KVxuXG4gICAgd2F0Y2goJGxheW91dC5pc0NvbnRhaW5lciwgdmFsID0+IHtcbiAgICAgIGlmIChzaG93aW5nLnZhbHVlKSBwcmV2ZW50Qm9keVNjcm9sbCghdmFsKVxuICAgICAgaWYgKHZhbCkgdXBkYXRlQmVsb3dCcmVha3BvaW50KClcbiAgICB9KVxuXG4gICAgd2F0Y2goJGxheW91dC5zY3JvbGxiYXJXaWR0aCwgKCkgPT4ge1xuICAgICAgYXBwbHlQb3NpdGlvbihzaG93aW5nLnZhbHVlID8gMCA6IHZvaWQgMClcbiAgICB9KVxuXG4gICAgd2F0Y2gob2Zmc2V0LCB2YWwgPT4ge1xuICAgICAgdXBkYXRlTGF5b3V0KCdvZmZzZXQnLCB2YWwpXG4gICAgfSlcblxuICAgIHdhdGNoKG9uTGF5b3V0LCB2YWwgPT4ge1xuICAgICAgZW1pdCgnb25MYXlvdXQnLCB2YWwpXG4gICAgICB1cGRhdGVMYXlvdXQoJ3NwYWNlJywgdmFsKVxuICAgIH0pXG5cbiAgICB3YXRjaChyaWdodFNpZGUsICgpID0+IHtcbiAgICAgIGFwcGx5UG9zaXRpb24oKVxuICAgIH0pXG5cbiAgICB3YXRjaChzaXplLCB2YWwgPT4ge1xuICAgICAgYXBwbHlQb3NpdGlvbigpXG4gICAgICB1cGRhdGVTaXplT25MYXlvdXQocHJvcHMubWluaVRvT3ZlcmxheSwgdmFsKVxuICAgIH0pXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLm1pbmlUb092ZXJsYXksXG4gICAgICB2YWwgPT4ge1xuICAgICAgICB1cGRhdGVTaXplT25MYXlvdXQodmFsLCBzaXplLnZhbHVlKVxuICAgICAgfVxuICAgIClcblxuICAgIHdhdGNoKFxuICAgICAgKCkgPT4gJHEubGFuZy5ydGwsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGFwcGx5UG9zaXRpb24oKVxuICAgICAgfVxuICAgIClcblxuICAgIHdhdGNoKFxuICAgICAgKCkgPT4gcHJvcHMubWluaSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgaWYgKHByb3BzLm5vTWluaUFuaW1hdGlvbikgcmV0dXJuXG4gICAgICAgIGlmIChwcm9wcy5tb2RlbFZhbHVlKSB7XG4gICAgICAgICAgYW5pbWF0ZU1pbmkoKVxuICAgICAgICAgICRsYXlvdXQuYW5pbWF0ZSgpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICApXG5cbiAgICB3YXRjaChpc01pbmksIHZhbCA9PiB7XG4gICAgICBlbWl0KCdtaW5pU3RhdGUnLCB2YWwpXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIGFwcGx5UG9zaXRpb24ocG9zaXRpb24pIHtcbiAgICAgIGlmIChwb3NpdGlvbiA9PT0gdm9pZCAwKSB7XG4gICAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgICBwb3NpdGlvbiA9IHNob3dpbmcudmFsdWUgPyAwIDogc2l6ZS52YWx1ZVxuICAgICAgICAgIGFwcGx5UG9zaXRpb24oc3RhdGVEaXJlY3Rpb24udmFsdWUgKiBwb3NpdGlvbilcbiAgICAgICAgfSlcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAkbGF5b3V0LmlzQ29udGFpbmVyLnZhbHVlICYmXG4gICAgICAgICAgcmlnaHRTaWRlLnZhbHVlICYmXG4gICAgICAgICAgKGJlbG93QnJlYWtwb2ludC52YWx1ZSB8fCBNYXRoLmFicyhwb3NpdGlvbikgPT09IHNpemUudmFsdWUpXG4gICAgICAgICkge1xuICAgICAgICAgIHBvc2l0aW9uICs9IHN0YXRlRGlyZWN0aW9uLnZhbHVlICogJGxheW91dC5zY3JvbGxiYXJXaWR0aC52YWx1ZVxuICAgICAgICB9XG5cbiAgICAgICAgZmxhZ0NvbnRlbnRQb3NpdGlvbi52YWx1ZSA9IHBvc2l0aW9uXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYXBwbHlCYWNrZHJvcCh4KSB7XG4gICAgICBmbGFnQmFja2Ryb3BCZy52YWx1ZSA9IHhcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXRTY3JvbGxhYmxlKHYpIHtcbiAgICAgIGNvbnN0IGFjdGlvbiA9IHYgPyAncmVtb3ZlJyA6ICRsYXlvdXQuaXNDb250YWluZXIudmFsdWUgPyAnJyA6ICdhZGQnXG5cbiAgICAgIGlmIChhY3Rpb24gIT09ICcnKSB7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0W2FjdGlvbl0oJ3EtYm9keS0tZHJhd2VyLXRvZ2dsZScpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYW5pbWF0ZU1pbmkoKSB7XG4gICAgICBpZiAodGltZXJNaW5pICE9PSBudWxsKSBjbGVhclRpbWVvdXQodGltZXJNaW5pKVxuXG4gICAgICBpZiAodm0ucHJveHkgJiYgdm0ucHJveHkuJGVsKSB7XG4gICAgICAgIC8vIG5lZWQgdG8gc3BlZWQgaXQgdXAgYW5kIGFwcGx5IGl0IGltbWVkaWF0ZWx5LFxuICAgICAgICAvLyBldmVuIGZhc3RlciB0aGFuIFZ1ZSdzIG5leHRUaWNrIVxuICAgICAgICB2bS5wcm94eS4kZWwuY2xhc3NMaXN0LmFkZCgncS1kcmF3ZXItLW1pbmktYW5pbWF0ZScpXG4gICAgICB9XG5cbiAgICAgIGZsYWdNaW5pQW5pbWF0ZS52YWx1ZSA9IHRydWVcbiAgICAgIHRpbWVyTWluaSA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICB0aW1lck1pbmkgPSBudWxsXG4gICAgICAgIGZsYWdNaW5pQW5pbWF0ZS52YWx1ZSA9IGZhbHNlXG4gICAgICAgIHZtPy5wcm94eT8uJGVsPy5jbGFzc0xpc3QucmVtb3ZlKCdxLWRyYXdlci0tbWluaS1hbmltYXRlJylcbiAgICAgIH0sIDE1MClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbk9wZW5QYW4oZXZ0KSB7XG4gICAgICAvLyBzb21lIGJyb3dzZXJzIG1pZ2h0IGNhcHR1cmUgYW5kIHRyaWdnZXIgdGhpc1xuICAgICAgLy8gZXZlbiBpZiBEcmF3ZXIgaGFzIGp1c3QgYmVlbiBvcGVuZWQgKGJ1dCBhbmltYXRpb24gaXMgc3RpbGwgcGVuZGluZylcbiAgICAgIGlmIChzaG93aW5nLnZhbHVlKSByZXR1cm5cblxuICAgICAgY29uc3Qgd2lkdGggPSBzaXplLnZhbHVlLFxuICAgICAgICBwb3NpdGlvbiA9IGJldHdlZW4oZXZ0LmRpc3RhbmNlLngsIDAsIHdpZHRoKVxuXG4gICAgICBpZiAoZXZ0LmlzRmluYWwpIHtcbiAgICAgICAgY29uc3Qgb3BlbmVkID0gcG9zaXRpb24gPj0gTWF0aC5taW4oNzUsIHdpZHRoKVxuXG4gICAgICAgIGlmIChvcGVuZWQpIHtcbiAgICAgICAgICBzaG93KClcbiAgICAgICAgICBlbWl0KCdwYW4nLCB7IHR5cGU6ICdvcGVuJywgc3RhZ2U6ICdlbmQnIH0pXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgJGxheW91dC5hbmltYXRlKClcbiAgICAgICAgICBhcHBseUJhY2tkcm9wKDApXG4gICAgICAgICAgYXBwbHlQb3NpdGlvbihzdGF0ZURpcmVjdGlvbi52YWx1ZSAqIHdpZHRoKVxuICAgICAgICAgIGVtaXQoJ3BhbicsIHsgdHlwZTogJ29wZW4nLCBzdGFnZTogJ2NhbmNlbCcgfSlcbiAgICAgICAgfVxuXG4gICAgICAgIGZsYWdQYW5uaW5nLnZhbHVlID0gZmFsc2VcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGFwcGx5UG9zaXRpb24oXG4gICAgICAgICgkcS5sYW5nLnJ0bCA/ICFyaWdodFNpZGUudmFsdWUgOiByaWdodFNpZGUudmFsdWUpXG4gICAgICAgICAgPyBNYXRoLm1heCh3aWR0aCAtIHBvc2l0aW9uLCAwKVxuICAgICAgICAgIDogTWF0aC5taW4oMCwgcG9zaXRpb24gLSB3aWR0aClcbiAgICAgIClcbiAgICAgIGFwcGx5QmFja2Ryb3AoYmV0d2Vlbihwb3NpdGlvbiAvIHdpZHRoLCAwLCAxKSlcblxuICAgICAgaWYgKGV2dC5pc0ZpcnN0KSB7XG4gICAgICAgIGZsYWdQYW5uaW5nLnZhbHVlID0gdHJ1ZVxuICAgICAgICBlbWl0KCdwYW4nLCB7IHR5cGU6ICdvcGVuJywgc3RhZ2U6ICdzdGFydCcgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNsb3NlUGFuKGV2dCkge1xuICAgICAgLy8gc29tZSBicm93c2VycyBtaWdodCBjYXB0dXJlIGFuZCB0cmlnZ2VyIHRoaXNcbiAgICAgIC8vIGV2ZW4gaWYgRHJhd2VyIGhhcyBqdXN0IGJlZW4gY2xvc2VkIChidXQgYW5pbWF0aW9uIGlzIHN0aWxsIHBlbmRpbmcpXG4gICAgICBpZiAoIXNob3dpbmcudmFsdWUpIHJldHVyblxuXG4gICAgICBjb25zdCB3aWR0aCA9IHNpemUudmFsdWUsXG4gICAgICAgIGRpciA9IGV2dC5kaXJlY3Rpb24gPT09IHByb3BzLnNpZGUsXG4gICAgICAgIHBvc2l0aW9uID0gKCRxLmxhbmcucnRsID8gIWRpciA6IGRpcilcbiAgICAgICAgICA/IGJldHdlZW4oZXZ0LmRpc3RhbmNlLngsIDAsIHdpZHRoKVxuICAgICAgICAgIDogMFxuXG4gICAgICBpZiAoZXZ0LmlzRmluYWwpIHtcbiAgICAgICAgY29uc3Qgb3BlbmVkID0gTWF0aC5hYnMocG9zaXRpb24pIDwgTWF0aC5taW4oNzUsIHdpZHRoKVxuXG4gICAgICAgIGlmIChvcGVuZWQpIHtcbiAgICAgICAgICAkbGF5b3V0LmFuaW1hdGUoKVxuICAgICAgICAgIGFwcGx5QmFja2Ryb3AoMSlcbiAgICAgICAgICBhcHBseVBvc2l0aW9uKDApXG4gICAgICAgICAgZW1pdCgncGFuJywgeyB0eXBlOiAnY2xvc2UnLCBzdGFnZTogJ2NhbmNlbCcgfSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBoaWRlKClcbiAgICAgICAgICBlbWl0KCdwYW4nLCB7IHR5cGU6ICdjbG9zZScsIHN0YWdlOiAnZW5kJyB9KVxuICAgICAgICB9XG5cbiAgICAgICAgZmxhZ1Bhbm5pbmcudmFsdWUgPSBmYWxzZVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgYXBwbHlQb3NpdGlvbihzdGF0ZURpcmVjdGlvbi52YWx1ZSAqIHBvc2l0aW9uKVxuICAgICAgYXBwbHlCYWNrZHJvcChiZXR3ZWVuKDEgLSBwb3NpdGlvbiAvIHdpZHRoLCAwLCAxKSlcblxuICAgICAgaWYgKGV2dC5pc0ZpcnN0KSB7XG4gICAgICAgIGZsYWdQYW5uaW5nLnZhbHVlID0gdHJ1ZVxuICAgICAgICBlbWl0KCdwYW4nLCB7IHR5cGU6ICdjbG9zZScsIHN0YWdlOiAnc3RhcnQnIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gY2xlYW51cCgpIHtcbiAgICAgIHByZXZlbnRCb2R5U2Nyb2xsKGZhbHNlKVxuICAgICAgc2V0U2Nyb2xsYWJsZSh0cnVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZUxheW91dChwcm9wLCB2YWwpIHtcbiAgICAgICRsYXlvdXQudXBkYXRlKHByb3BzLnNpZGUsIHByb3AsIHZhbClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiB1cGRhdGVTaXplT25MYXlvdXQobWluaVRvT3ZlcmxheSwgbmV3U2l6ZSkge1xuICAgICAgdXBkYXRlTGF5b3V0KCdzaXplJywgbWluaVRvT3ZlcmxheSA/IHByb3BzLm1pbmlXaWR0aCA6IG5ld1NpemUpXG4gICAgfVxuXG4gICAgJGxheW91dC5pbnN0YW5jZXNbcHJvcHMuc2lkZV0gPSBpbnN0YW5jZVxuICAgIHVwZGF0ZVNpemVPbkxheW91dChwcm9wcy5taW5pVG9PdmVybGF5LCBzaXplLnZhbHVlKVxuICAgIHVwZGF0ZUxheW91dCgnc3BhY2UnLCBvbkxheW91dC52YWx1ZSlcbiAgICB1cGRhdGVMYXlvdXQoJ29mZnNldCcsIG9mZnNldC52YWx1ZSlcblxuICAgIGlmIChcbiAgICAgIHByb3BzLnNob3dJZkFib3ZlICYmXG4gICAgICAhcHJvcHMubW9kZWxWYWx1ZSAmJlxuICAgICAgc2hvd2luZy52YWx1ZSAmJlxuICAgICAgcHJvcHNbJ29uVXBkYXRlOm1vZGVsVmFsdWUnXSAhPT0gdm9pZCAwXG4gICAgKSB7XG4gICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIHRydWUpXG4gICAgfVxuXG4gICAgb25Nb3VudGVkKCgpID0+IHtcbiAgICAgIGVtaXQoJ29uTGF5b3V0Jywgb25MYXlvdXQudmFsdWUpXG4gICAgICBlbWl0KCdtaW5pU3RhdGUnLCBpc01pbmkudmFsdWUpXG5cbiAgICAgIC8vIHJlZ2lzdGVyZWQgb24gbW91bnQgc28gdGhhdCBpdCBzdGF5cyBhIGNsaWVudC1vbmx5IGNvbmNlcm5cbiAgICAgIC8vIChhIGRyYXdlciBjYW4gc3RhcnQgb3V0IGFscmVhZHkgc2hvd24gYmVsb3cgaXRzIGJyZWFrcG9pbnQpXG4gICAgICB3YXRjaChlc2NhcGVTdGF0ZSwgYXBwbHlFc2NhcGVLZXksIHsgaW1tZWRpYXRlOiB0cnVlIH0pXG5cbiAgICAgIGxhc3REZXNrdG9wU3RhdGUgPSBwcm9wcy5zaG93SWZBYm92ZVxuXG4gICAgICAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdW5pY29ybi9jb25zaXN0ZW50LWZ1bmN0aW9uLXNjb3BpbmdcbiAgICAgIGNvbnN0IGZuID0gKCkgPT4ge1xuICAgICAgICBjb25zdCBhY3Rpb24gPSBzaG93aW5nLnZhbHVlID8gaGFuZGxlU2hvdyA6IGhhbmRsZUhpZGVcbiAgICAgICAgYWN0aW9uKGZhbHNlLCB0cnVlKVxuICAgICAgfVxuXG4gICAgICBpZiAoJGxheW91dC50b3RhbFdpZHRoLnZhbHVlICE9PSAwKSB7XG4gICAgICAgIC8vIG1ha2Ugc3VyZSB0aGF0IGFsbCBjb21wdXRlZCBwcm9wZXJ0aWVzXG4gICAgICAgIC8vIGhhdmUgYmVlbiB1cGRhdGVkIGJlZm9yZSBjYWxsaW5nIGhhbmRsZVNob3cvaGFuZGxlSGlkZSgpXG4gICAgICAgIG5leHRUaWNrKGZuKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgbGF5b3V0VG90YWxXaWR0aFdhdGNoZXIgPSB3YXRjaCgkbGF5b3V0LnRvdGFsV2lkdGgsICgpID0+IHtcbiAgICAgICAgbGF5b3V0VG90YWxXaWR0aFdhdGNoZXIoKVxuICAgICAgICBsYXlvdXRUb3RhbFdpZHRoV2F0Y2hlciA9IHZvaWQgMFxuXG4gICAgICAgIGlmICghc2hvd2luZy52YWx1ZSAmJiBwcm9wcy5zaG93SWZBYm92ZSAmJiAhYmVsb3dCcmVha3BvaW50LnZhbHVlKSB7XG4gICAgICAgICAgc2hvdyhmYWxzZSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBmbigpXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSlcblxuICAgIG9uQmVmb3JlVW5tb3VudCgoKSA9PiB7XG4gICAgICBsYXlvdXRUb3RhbFdpZHRoV2F0Y2hlcj8uKClcbiAgICAgIHJlbW92ZUVzY2FwZUtleShvbkVzY2FwZUtleSlcblxuICAgICAgaWYgKHRpbWVyTWluaSAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQodGltZXJNaW5pKVxuICAgICAgICB0aW1lck1pbmkgPSBudWxsXG4gICAgICB9XG5cbiAgICAgIGlmIChzaG93aW5nLnZhbHVlKSBjbGVhbnVwKClcblxuICAgICAgaWYgKCRsYXlvdXQuaW5zdGFuY2VzW3Byb3BzLnNpZGVdID09PSBpbnN0YW5jZSkge1xuICAgICAgICAkbGF5b3V0Lmluc3RhbmNlc1twcm9wcy5zaWRlXSA9IHZvaWQgMFxuICAgICAgICB1cGRhdGVMYXlvdXQoJ3NpemUnLCAwKVxuICAgICAgICB1cGRhdGVMYXlvdXQoJ29mZnNldCcsIDApXG4gICAgICAgIHVwZGF0ZUxheW91dCgnc3BhY2UnLCBmYWxzZSlcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gW11cblxuICAgICAgaWYgKGJlbG93QnJlYWtwb2ludC52YWx1ZSkge1xuICAgICAgICBpZiAoIXByb3BzLm5vU3dpcGVPcGVuKSB7XG4gICAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICAgIHdpdGhEaXJlY3RpdmVzKFxuICAgICAgICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgICAgICAga2V5OiAnb3BlbicsXG4gICAgICAgICAgICAgICAgY2xhc3M6IGBxLWRyYXdlcl9fb3BlbmVyIGZpeGVkLSR7cHJvcHMuc2lkZX1gLFxuICAgICAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICd0cnVlJ1xuICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgb3BlbkRpcmVjdGl2ZS52YWx1ZVxuICAgICAgICAgICAgKVxuICAgICAgICAgIClcbiAgICAgICAgfVxuXG4gICAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgICAgd2l0aERpcmVjdGl2ZXMoXG4gICAgICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgICAgIHJlZjogJ2JhY2tkcm9wJyxcbiAgICAgICAgICAgICAgY2xhc3M6IGJhY2tkcm9wQ2xhc3MudmFsdWUsXG4gICAgICAgICAgICAgIHN0eWxlOiBiYWNrZHJvcFN0eWxlLnZhbHVlLFxuICAgICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgICAgICAgIG9uQ2xpY2s6IGhpZGVcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgYmFja2Ryb3BDbG9zZURpcmVjdGl2ZS52YWx1ZVxuICAgICAgICAgIClcbiAgICAgICAgKVxuICAgICAgfVxuXG4gICAgICAvLyB0aGUgYXNpZGUgaXMgdGhlIGV4cG9zZWQgbGFuZG1hcmssIHNvIHJvbGUgYW5kIGFyaWEtKiBkZXNjcmliZVxuICAgICAgLy8gaXQgYW5kIG11c3QgbGFuZCBvbiBpdDsgZXZlcnl0aGluZyBlbHNlIChpZCwgZGF0YS0qLCBsaXN0ZW5lcnMpXG4gICAgICAvLyBrZWVwcyB0YXJnZXRpbmcgdGhlIHNjcm9sbGluZyBjb250ZW50IGVsZW1lbnRcbiAgICAgIGNvbnN0IGFzaWRlQXR0cnMgPSB7fVxuICAgICAgY29uc3QgY29udGVudEF0dHJzID0ge31cbiAgICAgIGZvciAoY29uc3Qga2V5IGluIGF0dHJzKSB7XG4gICAgICAgIGlmIChrZXkgPT09ICdyb2xlJyB8fCBrZXkuc3RhcnRzV2l0aCgnYXJpYS0nKSkge1xuICAgICAgICAgIGFzaWRlQXR0cnNba2V5XSA9IGF0dHJzW2tleV1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb250ZW50QXR0cnNba2V5XSA9IGF0dHJzW2tleV1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBtaW5pID0gaXNNaW5pLnZhbHVlICYmIHNsb3RzLm1pbmkgIT09IHZvaWQgMFxuICAgICAgY29uc3QgY29udGVudCA9IFtcbiAgICAgICAgaChcbiAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICB7XG4gICAgICAgICAgICAuLi5jb250ZW50QXR0cnMsXG4gICAgICAgICAgICBrZXk6IFN0cmluZyhtaW5pKSwgLy8gcmVxdWlyZWQgb3RoZXJ3aXNlIFZ1ZSB3aWxsIG5vdCBkaWZmIGNvcnJlY3RseVxuICAgICAgICAgICAgY2xhc3M6IFtjb250ZW50Q2xhc3MudmFsdWUsIGF0dHJzLmNsYXNzXVxuICAgICAgICAgIH0sXG4gICAgICAgICAgbWluaSA/IHNsb3RzLm1pbmkoKSA6IGhTbG90KHNsb3RzLmRlZmF1bHQpXG4gICAgICAgIClcbiAgICAgIF1cblxuICAgICAgaWYgKHByb3BzLmVsZXZhdGVkICYmIHNob3dpbmcudmFsdWUpIHtcbiAgICAgICAgY29udGVudC5wdXNoKFxuICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAncS1sYXlvdXRfX3NoYWRvdyBhYnNvbHV0ZS1mdWxsIG92ZXJmbG93LWhpZGRlbiBuby1wb2ludGVyLWV2ZW50cydcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgIHdpdGhEaXJlY3RpdmVzKFxuICAgICAgICAgIGgoXG4gICAgICAgICAgICAnYXNpZGUnLFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICByZWY6ICdjb250ZW50JyxcbiAgICAgICAgICAgICAgY2xhc3M6IGNsYXNzZXMudmFsdWUsXG4gICAgICAgICAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZSxcbiAgICAgICAgICAgICAgLi4uYXNpZGVBdHRyc1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNvbnRlbnRcbiAgICAgICAgICApLFxuICAgICAgICAgIGNvbnRlbnRDbG9zZURpcmVjdGl2ZS52YWx1ZVxuICAgICAgICApXG4gICAgICApXG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7IGNsYXNzOiAncS1kcmF3ZXItY29udGFpbmVyJyB9LCBjaGlsZClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQge1xuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIG5leHRUaWNrLFxuICBvbkFjdGl2YXRlZCxcbiAgb25EZWFjdGl2YXRlZCxcbiAgb25Nb3VudGVkLFxuICBwcm92aWRlLFxuICBzaGFsbG93UmVmXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgc3RvcEFuZFByZXZlbnQgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7IGFkZEZvY3VzRm4gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmZvY3VzL2ZvY3VzLW1hbmFnZXIuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IGZvcm1LZXkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcbmltcG9ydCB7IHZtSXNEZXN0cm95ZWQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnZtL3ZtLmpzJ1xuXG5mdW5jdGlvbiB2YWxpZGF0ZUNvbXBvbmVudChjb21wKSB7XG4gIGxldCB2YWxpZFxuXG4gIHRyeSB7XG4gICAgdmFsaWQgPSBjb21wLnZhbGlkYXRlKClcbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgLy8gYSBzeW5jaHJvbm91c2x5IHRocm93aW5nIHJ1bGUgbXVzdCBmYWlsIHRoZSBzYW1lXG4gICAgLy8gd2F5IGFuIGFzeW5jaHJvbm91c2x5IHJlamVjdGluZyBvbmUgYWxyZWFkeSBkb2VzXG4gICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh7IHZhbGlkOiBmYWxzZSwgY29tcCwgZXJyIH0pXG4gIH1cblxuICAvLyBhIG51bGxpc2ggcmV0dXJuIChicm9rZW4gdmFsaWRhdGUoKSBjb250cmFjdClcbiAgLy8gbXVzdCBmYWlsIHRoZSBjb21wb25lbnQsIG5vdCBicmVhayB0aGUgZm9ybVxuICByZXR1cm4gdHlwZW9mIHZhbGlkPy50aGVuID09PSAnZnVuY3Rpb24nXG4gICAgPyB2YWxpZC50aGVuKFxuICAgICAgICBpc1ZhbGlkID0+ICh7IHZhbGlkOiBpc1ZhbGlkLCBjb21wIH0pLFxuICAgICAgICBlcnIgPT4gKHsgdmFsaWQ6IGZhbHNlLCBjb21wLCBlcnIgfSlcbiAgICAgIClcbiAgICA6IFByb21pc2UucmVzb2x2ZSh7IHZhbGlkLCBjb21wIH0pXG59XG5cbmZ1bmN0aW9uIGVtaXRPdXRjb21lRXZlbnQoZW1pdCwgcmVzLCBjb21wUmVmKSB7XG4gIGVtaXQoYHZhbGlkYXRpb24ke3JlcyA/ICdTdWNjZXNzJyA6ICdFcnJvcid9YCwgY29tcFJlZilcbn1cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUZvcm0nLFxuXG4gIHByb3BzOiB7XG4gICAgYXV0b2ZvY3VzOiBCb29sZWFuLFxuICAgIG5vRXJyb3JGb2N1czogQm9vbGVhbixcbiAgICBub1Jlc2V0Rm9jdXM6IEJvb2xlYW4sXG4gICAgZ3JlZWR5OiBCb29sZWFuLFxuXG4gICAgb25TdWJtaXQ6IEZ1bmN0aW9uXG4gIH0sXG5cbiAgZW1pdHM6IFsncmVzZXQnLCAndmFsaWRhdGlvblN1Y2Nlc3MnLCAndmFsaWRhdGlvbkVycm9yJ10sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHZtID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgICBjb25zdCByb290UmVmID0gc2hhbGxvd1JlZihudWxsKVxuXG4gICAgbGV0IHZhbGlkYXRlSW5kZXggPSAwXG4gICAgY29uc3QgcmVnaXN0ZXJlZENvbXBvbmVudHMgPSBbXVxuXG4gICAgZnVuY3Rpb24gdmFsaWRhdGUoc2hvdWxkRm9jdXMpIHtcbiAgICAgIGNvbnN0IGxvY2FsRm9jdXMgPVxuICAgICAgICB0eXBlb2Ygc2hvdWxkRm9jdXMgPT09ICdib29sZWFuJyA/IHNob3VsZEZvY3VzIDogIXByb3BzLm5vRXJyb3JGb2N1c1xuXG4gICAgICBjb25zdCBpbmRleCA9ICsrdmFsaWRhdGVJbmRleFxuXG4gICAgICBjb25zdCBlcnJvcnNQcm9taXNlID0gcHJvcHMuZ3JlZWR5XG4gICAgICAgID8gUHJvbWlzZS5hbGwocmVnaXN0ZXJlZENvbXBvbmVudHMubWFwKHZhbGlkYXRlQ29tcG9uZW50KSkudGhlbihyZXMgPT5cbiAgICAgICAgICAgIHJlcy5maWx0ZXIociA9PiAhci52YWxpZClcbiAgICAgICAgICApXG4gICAgICAgIDogcmVnaXN0ZXJlZENvbXBvbmVudHNcbiAgICAgICAgICAgIC5yZWR1Y2UoXG4gICAgICAgICAgICAgIChhY2MsIGNvbXApID0+XG4gICAgICAgICAgICAgICAgYWNjXG4gICAgICAgICAgICAgICAgICAudGhlbigoKSA9PiB2YWxpZGF0ZUNvbXBvbmVudChjb21wKSlcbiAgICAgICAgICAgICAgICAgIC50aGVuKHIgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAoIXIudmFsaWQpIHRocm93IHJcbiAgICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmNhdGNoKGVyciA9PiBbZXJyXSlcblxuICAgICAgcmV0dXJuIGVycm9yc1Byb21pc2UudGhlbihlcnJvcnMgPT4ge1xuICAgICAgICBpZiAoZXJyb3JzID09PSB2b2lkIDAgfHwgZXJyb3JzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgIGlmIChpbmRleCA9PT0gdmFsaWRhdGVJbmRleCkgZW1pdE91dGNvbWVFdmVudChlbWl0LCB0cnVlKVxuICAgICAgICAgIHJldHVybiB0cnVlXG4gICAgICAgIH1cblxuICAgICAgICAvLyBpZiBub3Qgb3V0ZGF0ZWQgYWxyZWFkeVxuICAgICAgICBpZiAoaW5kZXggPT09IHZhbGlkYXRlSW5kZXgpIHtcbiAgICAgICAgICBjb25zdCB7IGNvbXAsIGVyciB9ID0gZXJyb3JzWzBdXG5cbiAgICAgICAgICBpZiAoZXJyICE9PSB2b2lkIDApIGNvbnNvbGUuZXJyb3IoZXJyKVxuICAgICAgICAgIGVtaXRPdXRjb21lRXZlbnQoZW1pdCwgZmFsc2UsIGNvbXApXG5cbiAgICAgICAgICBpZiAobG9jYWxGb2N1cykge1xuICAgICAgICAgICAgLy8gVHJ5IHRvIGZvY3VzIGZpcnN0IG1vdW50ZWQgYW5kIGFjdGl2ZSBjb21wb25lbnRcbiAgICAgICAgICAgIGNvbnN0IGFjdGl2ZUVycm9yID0gZXJyb3JzLmZpbmQoXG4gICAgICAgICAgICAgICh7IGNvbXA6IGNvbXBSZWYgfSkgPT5cbiAgICAgICAgICAgICAgICB0eXBlb2YgY29tcFJlZi5mb2N1cyA9PT0gJ2Z1bmN0aW9uJyAmJiAhdm1Jc0Rlc3Ryb3llZChjb21wUmVmLiQpXG4gICAgICAgICAgICApXG5cbiAgICAgICAgICAgIGlmIChhY3RpdmVFcnJvciAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgIGFjdGl2ZUVycm9yLmNvbXAuZm9jdXMoKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBmYWxzZVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiByZXNldFZhbGlkYXRpb24oKSB7XG4gICAgICB2YWxpZGF0ZUluZGV4KytcblxuICAgICAgcmVnaXN0ZXJlZENvbXBvbmVudHMuZm9yRWFjaChjb21wID0+IHtcbiAgICAgICAgaWYgKHR5cGVvZiBjb21wLnJlc2V0VmFsaWRhdGlvbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGNvbXAucmVzZXRWYWxpZGF0aW9uKClcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzdWJtaXQoZXZ0KSB7XG4gICAgICBpZiAoZXZ0ICE9PSB2b2lkIDApIHN0b3BBbmRQcmV2ZW50KGV2dClcblxuICAgICAgY29uc3QgaW5kZXggPSB2YWxpZGF0ZUluZGV4ICsgMVxuXG4gICAgICB2YWxpZGF0ZSgpLnRoZW4odmFsID0+IHtcbiAgICAgICAgLy8gaWYgbm90IG91dGRhdGVkICYmIHZhbGlkYXRpb24gc3VjY2VlZGVkXG4gICAgICAgIGlmIChpbmRleCA9PT0gdmFsaWRhdGVJbmRleCAmJiB2YWwpIHtcbiAgICAgICAgICBpZiAocHJvcHMub25TdWJtaXQgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgZW1pdCgnc3VibWl0JywgZXZ0KVxuICAgICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgICBldnQ/LnRhcmdldCAhPT0gdm9pZCAwICYmXG4gICAgICAgICAgICB0eXBlb2YgZXZ0LnRhcmdldC5zdWJtaXQgPT09ICdmdW5jdGlvbidcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIGV2dC50YXJnZXQuc3VibWl0KClcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVzZXQoZXZ0KSB7XG4gICAgICBpZiAoZXZ0ICE9PSB2b2lkIDApIHN0b3BBbmRQcmV2ZW50KGV2dClcblxuICAgICAgZW1pdCgncmVzZXQnKVxuXG4gICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIC8vIGFsbG93IHVzZXJsYW5kIHRvIHJlc2V0IHZhbHVlcyBiZWZvcmVcbiAgICAgICAgcmVzZXRWYWxpZGF0aW9uKClcbiAgICAgICAgaWYgKHByb3BzLmF1dG9mb2N1cyAmJiAhcHJvcHMubm9SZXNldEZvY3VzKSB7XG4gICAgICAgICAgZm9jdXMoKVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGZvY3VzKCkge1xuICAgICAgYWRkRm9jdXNGbigoKSA9PiB7XG4gICAgICAgIGlmIChyb290UmVmLnZhbHVlID09PSBudWxsKSByZXR1cm5cblxuICAgICAgICBjb25zdCB0YXJnZXQgPVxuICAgICAgICAgIHJvb3RSZWYudmFsdWUucXVlcnlTZWxlY3RvcihcbiAgICAgICAgICAgICdbYXV0b2ZvY3VzXVt0YWJpbmRleF0sIFtkYXRhLWF1dG9mb2N1c11bdGFiaW5kZXhdJ1xuICAgICAgICAgICkgfHxcbiAgICAgICAgICByb290UmVmLnZhbHVlLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgICAgICAnW2F1dG9mb2N1c10gW3RhYmluZGV4XSwgW2RhdGEtYXV0b2ZvY3VzXSBbdGFiaW5kZXhdJ1xuICAgICAgICAgICkgfHxcbiAgICAgICAgICByb290UmVmLnZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ1thdXRvZm9jdXNdLCBbZGF0YS1hdXRvZm9jdXNdJykgfHxcbiAgICAgICAgICBBcnJheS5wcm90b3R5cGUuZmluZC5jYWxsKFxuICAgICAgICAgICAgcm9vdFJlZi52YWx1ZS5xdWVyeVNlbGVjdG9yQWxsKCdbdGFiaW5kZXhdJyksXG4gICAgICAgICAgICBlbCA9PiBlbC50YWJJbmRleCAhPT0gLTFcbiAgICAgICAgICApXG5cbiAgICAgICAgdGFyZ2V0Py5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgcHJvdmlkZShmb3JtS2V5LCB7XG4gICAgICBiaW5kQ29tcG9uZW50KHZtUHJveHkpIHtcbiAgICAgICAgcmVnaXN0ZXJlZENvbXBvbmVudHMucHVzaCh2bVByb3h5KVxuICAgICAgfSxcblxuICAgICAgdW5iaW5kQ29tcG9uZW50KHZtUHJveHkpIHtcbiAgICAgICAgY29uc3QgaW5kZXggPSByZWdpc3RlcmVkQ29tcG9uZW50cy5pbmRleE9mKHZtUHJveHkpXG4gICAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgICByZWdpc3RlcmVkQ29tcG9uZW50cy5zcGxpY2UoaW5kZXgsIDEpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KVxuXG4gICAgbGV0IHNob3VsZEFjdGl2YXRlID0gZmFsc2VcblxuICAgIG9uRGVhY3RpdmF0ZWQoKCkgPT4ge1xuICAgICAgc2hvdWxkQWN0aXZhdGUgPSB0cnVlXG4gICAgfSlcblxuICAgIG9uQWN0aXZhdGVkKCgpID0+IHtcbiAgICAgIGlmIChzaG91bGRBY3RpdmF0ZSAmJiBwcm9wcy5hdXRvZm9jdXMpIHtcbiAgICAgICAgZm9jdXMoKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgaWYgKHByb3BzLmF1dG9mb2N1cykgZm9jdXMoKVxuICAgIH0pXG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgICBPYmplY3QuYXNzaWduKHZtLnByb3h5LCB7XG4gICAgICB2YWxpZGF0ZSxcbiAgICAgIHJlc2V0VmFsaWRhdGlvbixcbiAgICAgIHN1Ym1pdCxcbiAgICAgIHJlc2V0LFxuICAgICAgZm9jdXMsXG4gICAgICBnZXRWYWxpZGF0aW9uQ29tcG9uZW50czogKCkgPT4gcmVnaXN0ZXJlZENvbXBvbmVudHNcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnZm9ybScsXG4gICAgICAgIHtcbiAgICAgICAgICBjbGFzczogJ3EtZm9ybScsXG4gICAgICAgICAgcmVmOiByb290UmVmLFxuICAgICAgICAgIG9uU3VibWl0OiBzdWJtaXQsXG4gICAgICAgICAgb25SZXNldDogcmVzZXRcbiAgICAgICAgfSxcbiAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgIClcbiAgfVxufSlcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFLQSxNQUFBLGdCQUE2QixnQ0FBZ0I7QUFBQSxFQUMzQyxNQUFNO0FBQUEsRUFFTixPQUFPO0FBQUEsSUFDTCxRQUFRO0FBQUEsRUFDWjtBQUFBLEVBRUUsTUFBTSxPQUFPLEVBQUUsU0FBUztBQUN0QixXQUFPLE1BQ0w7QUFBQSxNQUNFO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FDRSwrQkFBK0IsTUFBTSxTQUFTLGdCQUFnQjtBQUFBLE1BQzFFO0FBQUEsTUFDUSxNQUFNLE1BQU0sT0FBTztBQUFBLElBQzNCO0FBQUEsRUFDRTtBQUNGLENBQUM7QUNnQkQsTUFBTSxXQUFXO0FBRWpCLFNBQVMsWUFBWSxNQUFNLEtBQUs7QUFDOUIsTUFBSSxLQUFLLFVBQVUsS0FBSztBQUN0QixTQUFLLFFBQVE7QUFBQSxFQUNmO0FBQ0Y7QUFFQSxNQUFBLFVBQTZCLGdDQUFnQjtBQUFBLEVBQzNDLE1BQU07QUFBQSxFQUVOLGNBQWM7QUFBQSxFQUVkLE9BQU87QUFBQSxJQUNMLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUVILE1BQU07QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULFdBQVcsT0FBSyxDQUFDLFFBQVEsT0FBTyxFQUFFLFNBQVMsQ0FBQztBQUFBLElBQ2xEO0FBQUEsSUFFSSxPQUFPO0FBQUEsTUFDTCxNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDZjtBQUFBLElBRUksTUFBTTtBQUFBLElBQ04sZUFBZTtBQUFBLElBQ2YsV0FBVztBQUFBLE1BQ1QsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUNJLGlCQUFpQjtBQUFBLElBRWpCLFlBQVk7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJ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
