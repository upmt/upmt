import { c as createComponent, n as useQuasar, R as inject, P as emptyRenderFn, r as ref, b as computed, w as watch, D as onBeforeUnmount, bJ as hUniqueSlot, h, U as layoutKey, s as shallowRef, bi as ReactiveEffect, bk as toValue, bj as getTargetElement, bT as getScrollTarget, bv as listenOpts, bU as getVerticalScrollPosition, bV as getHorizontalScrollPosition, c1 as hasInjectionContext, v as getCurrentInstance, a2 as onMounted, a8 as withDirectives, H as useDarkProps, K as useDark, aC as debounce, ar as onDeactivated, as as onActivated, F as hSlot, c2 as setVerticalScrollPosition, c3 as setHorizontalScrollPosition, I as provide, V as pageContainerKey, c4 as isRuntimeSsrPreHydration, c5 as getScrollbarWidth, c6 as reactive, c7 as addPreventScrollReleaseListener, c8 as onUnmounted, c9 as removePreventScrollReleaseListener, W as defineComponent, ca as useDialogPluginComponent, Y as useInterfaceStore, _ as _export_sfc, Z as createBlock, $ as openBlock, a0 as withCtx, aO as QDialog, a5 as createVNode, aj as QCard, ah as createBaseVNode, ak as QCardSection, bs as QSeparator, a9 as createTextVNode, aa as toDisplayString, bh as QCheckbox, cb as QCardActions, Q as QBtn, an as normalizeStyle, a3 as createElementBlock, a1 as createCommentVNode, aT as renderSlot, al as normalizeClass, cc as Teleport, ap as nextTick, a4 as withModifiers, X as useProjectStore, bE as useRouter, cd as storeToRefs, aX as useHistory, ce as storeProject, a as axios, am as resolveComponent, a6 as Fragment, a7 as renderList, af as QIcon, bb as QInput, ax as withKeys, ad as Ripple } from "./index-CJavRn58.js";
import { Q as QToolbarTitle, a as QDrawer, b as QForm } from "./QForm-Ddf59I6Q.js";
import { Q as QTooltip } from "./QTooltip-D3QMMCMD.js";
import { f as between, Q as QMenu, e as QItem, g as QItemSection } from "./format-BICxIg1m.js";
import { u as useElementSize, T as TouchPan, a as QSlider, N as NoteIcon, Q as QPopupEdit } from "./QSlider-D4_zxOga.js";
import { Q as QList } from "./QList-RP3fj-pp.js";
import { Q as QToolbar } from "./QToolbar-CwfoiNrM.js";
import { C as ClosePopup } from "./ClosePopup-DDPYsAL0.js";
import { Q as QBadge } from "./QBadge-EthuHJfP.js";
function updateLocal(prop, val) {
  if (prop.value !== val) {
    prop.value = val;
  }
}
const QHeader = /* @__PURE__ */ createComponent({
  name: "QHeader",
  props: {
    modelValue: {
      type: Boolean,
      default: true
    },
    reveal: Boolean,
    revealOffset: {
      type: Number,
      default: 250
    },
    bordered: Boolean,
    elevated: Boolean,
    heightHint: {
      type: [String, Number],
      default: 50
    }
  },
  emits: ["reveal", "focusin"],
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QHeader needs to be child of QLayout");
      return emptyRenderFn;
    }
    const size = ref(Number.parseInt(props.heightHint, 10));
    const revealed = ref(true);
    const fixed = computed(
      () => props.reveal || $layout.view.value.includes("H") || $q.platform.is.ios && $layout.isContainer.value
    );
    const offset = computed(() => {
      if (!props.modelValue) return 0;
      if (fixed.value) return revealed.value ? size.value : 0;
      const localOffset = size.value - $layout.scroll.value.position;
      return Math.max(localOffset, 0);
    });
    const hidden = computed(
      () => !props.modelValue || fixed.value && !revealed.value
    );
    const revealOnFocus = computed(
      () => props.modelValue && hidden.value && props.reveal
    );
    const classes = computed(
      () => "q-header q-layout__section--marginal " + (fixed.value ? "fixed" : "absolute") + "-top" + (props.bordered ? " q-header--bordered" : "") + (hidden.value ? " q-header--hidden" : "") + (props.modelValue ? "" : " q-layout--prevent-focus")
    );
    const style = computed(() => {
      const view = $layout.rows.value.top, css = {};
      if (view[0] === "l" && $layout.left.space) {
        css[$q.lang.rtl ? "right" : "left"] = `${$layout.left.size}px`;
      }
      if (view[2] === "r" && $layout.right.space) {
        css[$q.lang.rtl ? "left" : "right"] = `${$layout.right.size}px`;
      }
      return css;
    });
    function updateLayout(prop, val) {
      $layout.update("header", prop, val);
    }
    useElementSize({
      debounce: 0,
      onResize({ height }) {
        updateLocal(size, height);
        updateLayout("size", height);
      }
    });
    function onFocusin(evt) {
      if (revealOnFocus.value) updateLocal(revealed, true);
      emit("focusin", evt);
    }
    watch(
      () => props.modelValue,
      (val) => {
        updateLayout("space", val);
        updateLocal(revealed, true);
        $layout.animate();
      }
    );
    watch(offset, (val) => {
      updateLayout("offset", val);
    });
    watch(
      () => props.reveal,
      (val) => {
        if (!val) updateLocal(revealed, props.modelValue);
      }
    );
    watch(revealed, (val) => {
      $layout.animate();
      emit("reveal", val);
    });
    watch($layout.scroll, (scroll) => {
      if (props.reveal) {
        updateLocal(
          revealed,
          scroll.direction === "up" || scroll.position <= props.revealOffset || scroll.position - scroll.inflectionPoint < 100
        );
      }
    });
    const instance = {};
    $layout.instances.header = instance;
    if (props.modelValue) updateLayout("size", size.value);
    updateLayout("space", props.modelValue);
    updateLayout("offset", offset.value);
    onBeforeUnmount(() => {
      if ($layout.instances.header === instance) {
        $layout.instances.header = void 0;
        updateLayout("size", 0);
        updateLayout("offset", 0);
        updateLayout("space", false);
      }
    });
    return () => {
      const child = hUniqueSlot(slots.default, []);
      if (props.elevated) {
        child.push(
          h("div", {
            class: "q-layout__shadow absolute-full overflow-hidden no-pointer-events"
          })
        );
      }
      return h(
        "header",
        {
          class: classes.value,
          style: style.value,
          onFocusin
        },
        child
      );
    };
  }
});
const { passive } = listenOpts;
function useScroll(options) {
  const scrollPosition = shallowRef({ top: 0, left: 0 });
  const scrollDirection = ref("down");
  const scrollDirectionChanged = ref(false);
  const scrollDelta = shallowRef({ top: 0, left: 0 });
  const scrollInflectionPoint = shallowRef({ top: 0, left: 0 });
  const state = {
    scrollPosition,
    scrollDirection,
    scrollDirectionChanged,
    scrollDelta,
    scrollInflectionPoint
  };
  const vm = getCurrentInstance();
  const $q = vm !== null || hasInjectionContext() ? useQuasar() : void 0;
  let container = null, listening = false, cancel = null, axis = "vertical", debounce2, rtl, onScroll, top = 0, left = 0, dir = "down", inflection = { top: 0, left: 0 };
  function clearPending() {
    if (cancel !== null) {
      cancel();
      cancel = null;
    }
  }
  function measure() {
    clearPending();
    if (container === null) return;
    const newTop = Math.max(0, getVerticalScrollPosition(container));
    const newLeft = getHorizontalScrollPosition(container);
    const deltaTop = newTop - top;
    const deltaLeft = newLeft - left;
    if (axis === "vertical" && deltaTop === 0 || axis === "horizontal" && deltaLeft === 0 || deltaTop === 0 && deltaLeft === 0) {
      return;
    }
    const newDirection = Math.abs(deltaTop) >= Math.abs(deltaLeft) ? deltaTop < 0 ? "up" : "down" : deltaLeft < 0 ? "left" : "right";
    const changed = dir !== newDirection;
    const newPosition = { top: newTop, left: newLeft };
    const newDelta = { top: deltaTop, left: deltaLeft };
    top = newTop;
    left = newLeft;
    scrollPosition.value = newPosition;
    scrollDelta.value = newDelta;
    scrollDirectionChanged.value = changed;
    if (changed) {
      dir = newDirection;
      inflection = newPosition;
      scrollDirection.value = newDirection;
      scrollInflectionPoint.value = newPosition;
    }
    onScroll?.({
      position: newPosition,
      direction: newDirection,
      directionChanged: changed,
      delta: newDelta,
      inflectionPoint: inflection
    });
  }
  function schedule() {
    if (debounce2 === 0) {
      measure();
    } else if (cancel === null) {
      if (debounce2 === void 0) {
        const id = requestAnimationFrame(measure);
        cancel = () => {
          cancelAnimationFrame(id);
        };
      } else {
        const id = setTimeout(measure, debounce2);
        cancel = () => {
          clearTimeout(id);
        };
      }
    }
  }
  function release() {
    clearPending();
    if (listening) {
      container.removeEventListener("scroll", schedule, passive);
      listening = false;
    }
  }
  const effect = new ReactiveEffect(() => {
    const opts = toValue(options) ?? {};
    const explicit = toValue(opts.scrollTarget);
    const anchor = getTargetElement(opts.target, vm);
    const newContainer = explicit !== void 0 && explicit !== null ? getScrollTarget(anchor, explicit) : anchor !== null ? getScrollTarget(anchor) : null;
    axis = opts.axis ?? "vertical";
    debounce2 = opts.debounce === void 0 || opts.debounce === null ? void 0 : Number(opts.debounce) || 0;
    onScroll = opts.onScroll;
    if (newContainer !== container) {
      release();
      container = newContainer;
      if (top !== 0 || left !== 0) {
        top = left = 0;
        scrollPosition.value = { top, left };
        scrollDelta.value = { top, left };
      }
      if (dir !== "down") {
        dir = "down";
        scrollDirection.value = dir;
      }
      if (scrollDirectionChanged.value) {
        scrollDirectionChanged.value = false;
      }
      if (inflection.top !== 0 || inflection.left !== 0) {
        inflection = { top: 0, left: 0 };
        scrollInflectionPoint.value = inflection;
      }
    }
    const newRtl = $q?.lang.rtl === true;
    const rtlChanged = rtl !== void 0 && rtl !== newRtl;
    rtl = newRtl;
    if (opts.disabled === true || container === null) {
      release();
      return;
    }
    if (!listening) {
      container.addEventListener("scroll", schedule, passive);
      listening = true;
      measure();
    } else if (rtlChanged) {
      measure();
    }
  });
  effect.scheduler = () => {
    effect.run();
  };
  if (vm !== null) {
    onMounted(() => {
      effect.run();
    });
    onBeforeUnmount(release);
  } else {
    effect.run();
  }
  return {
    ...state,
    // measures right away, skipping the debounce
    refreshScroll: measure,
    stopScroll() {
      release();
      container = null;
      effect.stop();
    }
  };
}
const ScrollAreaControls = /* @__PURE__ */ createComponent({
  props: ["store", "barStyle", "verticalBarStyle", "horizontalBarStyle"],
  setup(props) {
    return () => [
      h("div", {
        class: props.store.scroll.vertical.barClass.value,
        style: [props.barStyle, props.verticalBarStyle],
        "aria-hidden": "true",
        onMousedown: props.store.onVerticalMousedown
      }),
      h("div", {
        class: props.store.scroll.horizontal.barClass.value,
        style: [props.barStyle, props.horizontalBarStyle],
        "aria-hidden": "true",
        onMousedown: props.store.onHorizontalMousedown
      }),
      withDirectives(
        h("div", {
          ref: props.store.scroll.vertical.ref,
          class: props.store.scroll.vertical.thumbClass.value,
          style: props.store.scroll.vertical.style.value,
          "aria-hidden": "true"
        }),
        props.store.thumbVertDir
      ),
      withDirectives(
        h("div", {
          ref: props.store.scroll.horizontal.ref,
          class: props.store.scroll.horizontal.thumbClass.value,
          style: props.store.scroll.horizontal.style.value,
          "aria-hidden": "true"
        }),
        props.store.thumbHorizDir
      )
    ];
  }
});
const axisList = ["vertical", "horizontal"];
const dirProps = {
  vertical: { offset: "offsetY", scroll: "scrollTop", dir: "down", dist: "y" },
  horizontal: {
    offset: "offsetX",
    scroll: "scrollLeft",
    dir: "right",
    dist: "x"
  }
};
const panOpts = {
  prevent: true,
  mouse: true,
  mouseAllDir: true
};
const getMinThumbSize = (size) => size >= 250 ? 50 : Math.ceil(size / 5);
const getHorizontalPosition = (position, rtl) => rtl ? -position : position;
function isValidAxis(axis, methodName) {
  if (axisList.includes(axis)) return true;
  console.error(
    `[QScrollArea]: wrong first param of ${methodName} (vertical/horizontal)`
  );
  return false;
}
const QScrollArea = /* @__PURE__ */ createComponent({
  name: "QScrollArea",
  props: {
    ...useDarkProps,
    thumbStyle: Object,
    verticalThumbStyle: Object,
    horizontalThumbStyle: Object,
    barStyle: [Array, String, Object],
    verticalBarStyle: [Array, String, Object],
    horizontalBarStyle: [Array, String, Object],
    verticalOffset: {
      type: Array,
      default: () => [0, 0]
    },
    horizontalOffset: {
      type: Array,
      default: () => [0, 0]
    },
    contentStyle: [Array, String, Object],
    contentActiveStyle: [Array, String, Object],
    delay: {
      type: [String, Number],
      default: 1e3
    },
    visible: {
      type: Boolean,
      default: null
    },
    tabindex: [String, Number],
    onScroll: Function
  },
  setup(props, { slots, emit }) {
    const tempShowing = ref(false);
    const panning = ref(false);
    const hover = ref(false);
    const container = {
      vertical: ref(0),
      horizontal: ref(0)
    };
    const scroll = {
      vertical: {
        ref: shallowRef(null),
        position: ref(0),
        size: ref(0)
      },
      horizontal: {
        ref: shallowRef(null),
        position: ref(0),
        size: ref(0)
      }
    };
    const { proxy } = getCurrentInstance();
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    let timer = null, panRefPos;
    const targetRef = shallowRef(null);
    const contentRef = shallowRef(null);
    const classes = computed(
      () => "q-scrollarea" + (isDark() ? " q-scrollarea--dark" : "")
    );
    Object.assign(container, {
      verticalInner: computed(
        () => container.vertical.value - props.verticalOffset[0] - props.verticalOffset[1]
      ),
      horizontalInner: computed(
        () => container.horizontal.value - props.horizontalOffset[0] - props.horizontalOffset[1]
      )
    });
    scroll.vertical.percentage = computed(() => {
      const diff = scroll.vertical.size.value - container.vertical.value;
      if (diff <= 0) {
        return 0;
      }
      const p = between(scroll.vertical.position.value / diff, 0, 1);
      return Math.round(p * 1e4) / 1e4;
    });
    scroll.vertical.thumbHidden = computed(
      () => !(props.visible === null ? hover.value : props.visible) && !tempShowing.value && !panning.value || scroll.vertical.size.value <= container.vertical.value + 1
    );
    scroll.vertical.thumbStart = computed(
      () => props.verticalOffset[0] + scroll.vertical.percentage.value * (container.verticalInner.value - scroll.vertical.thumbSize.value)
    );
    scroll.vertical.thumbSize = computed(
      () => Math.round(
        between(
          container.verticalInner.value * container.verticalInner.value / scroll.vertical.size.value,
          getMinThumbSize(container.verticalInner.value),
          container.verticalInner.value
        )
      )
    );
    scroll.vertical.style = computed(() => ({
      ...props.thumbStyle,
      ...props.verticalThumbStyle,
      top: `${scroll.vertical.thumbStart.value}px`,
      height: `${scroll.vertical.thumbSize.value}px`,
      [$q.lang.rtl ? "left" : "right"]: `${props.horizontalOffset[$q.lang.rtl ? 0 : 1]}px`
    }));
    scroll.vertical.thumbClass = computed(
      () => "q-scrollarea__thumb q-scrollarea__thumb--v absolute-right" + (scroll.vertical.thumbHidden.value ? " q-scrollarea__thumb--invisible" : "")
    );
    scroll.vertical.barClass = computed(
      () => "q-scrollarea__bar q-scrollarea__bar--v absolute-right" + (scroll.vertical.thumbHidden.value ? " q-scrollarea__bar--invisible" : "")
    );
    scroll.horizontal.percentage = computed(() => {
      const diff = scroll.horizontal.size.value - container.horizontal.value;
      if (diff <= 0) {
        return 0;
      }
      const p = between(
        getHorizontalPosition(scroll.horizontal.position.value, $q.lang.rtl) / diff,
        0,
        1
      );
      return Math.round(p * 1e4) / 1e4;
    });
    scroll.horizontal.thumbHidden = computed(
      () => !(props.visible === null ? hover.value : props.visible) && !tempShowing.value && !panning.value || scroll.horizontal.size.value <= container.horizontal.value + 1
    );
    scroll.horizontal.thumbStart = computed(
      () => props.horizontalOffset[$q.lang.rtl ? 1 : 0] + scroll.horizontal.percentage.value * (container.horizontalInner.value - scroll.horizontal.thumbSize.value)
    );
    scroll.horizontal.thumbSize = computed(
      () => Math.round(
        between(
          container.horizontalInner.value * container.horizontalInner.value / scroll.horizontal.size.value,
          getMinThumbSize(container.horizontalInner.value),
          container.horizontalInner.value
        )
      )
    );
    scroll.horizontal.style = computed(() => ({
      ...props.thumbStyle,
      ...props.horizontalThumbStyle,
      [$q.lang.rtl ? "right" : "left"]: `${scroll.horizontal.thumbStart.value}px`,
      width: `${scroll.horizontal.thumbSize.value}px`,
      bottom: `${props.verticalOffset[1]}px`
    }));
    scroll.horizontal.thumbClass = computed(
      () => "q-scrollarea__thumb q-scrollarea__thumb--h absolute-bottom" + (scroll.horizontal.thumbHidden.value ? " q-scrollarea__thumb--invisible" : "")
    );
    scroll.horizontal.barClass = computed(
      () => "q-scrollarea__bar q-scrollarea__bar--h absolute-bottom" + (scroll.horizontal.thumbHidden.value ? " q-scrollarea__bar--invisible" : "")
    );
    const tabindex = computed(
      () => props.tabindex !== void 0 ? props.tabindex : scroll.vertical.size.value > container.vertical.value + 1 || scroll.horizontal.size.value > container.horizontal.value + 1 ? 0 : void 0
    );
    const mainStyle = computed(
      () => scroll.vertical.thumbHidden.value && scroll.horizontal.thumbHidden.value ? props.contentStyle : props.contentActiveStyle
    );
    function getScroll() {
      return {
        verticalPosition: scroll.vertical.position.value,
        verticalPercentage: scroll.vertical.percentage.value,
        verticalSize: scroll.vertical.size.value,
        verticalContainerSize: container.vertical.value,
        verticalContainerInnerSize: container.verticalInner.value,
        horizontalPosition: scroll.horizontal.position.value,
        horizontalPercentage: scroll.horizontal.percentage.value,
        horizontalSize: scroll.horizontal.size.value,
        horizontalContainerSize: container.horizontal.value,
        horizontalContainerInnerSize: container.horizontalInner.value
      };
    }
    const emitScroll = debounce(() => {
      const info = getScroll();
      info.ref = proxy;
      emit("scroll", info);
    }, 0);
    function localSetScrollPosition(axis, offset, duration) {
      if (!isValidAxis(axis, "setScrollPosition")) return;
      const fn = axis === "vertical" ? setVerticalScrollPosition : setHorizontalScrollPosition;
      fn(targetRef.value, offset, duration);
    }
    function updateContainer({ height, width }) {
      let change = false;
      if (container.vertical.value !== height) {
        container.vertical.value = height;
        change = true;
      }
      if (container.horizontal.value !== width) {
        container.horizontal.value = width;
        change = true;
      }
      if (change) startTimer();
    }
    function updateScroll({ position }) {
      let change = false;
      if (scroll.vertical.position.value !== position.top) {
        scroll.vertical.position.value = position.top;
        change = true;
      }
      if (scroll.horizontal.position.value !== position.left) {
        scroll.horizontal.position.value = position.left;
        change = true;
      }
      if (change) startTimer();
    }
    function updateScrollSize({ height, width }) {
      if (scroll.horizontal.size.value !== width) {
        scroll.horizontal.size.value = width;
        startTimer();
      }
      if (scroll.vertical.size.value !== height) {
        scroll.vertical.size.value = height;
        startTimer();
      }
    }
    useElementSize({ debounce: 0, onResize: updateContainer });
    useElementSize({
      target: contentRef,
      debounce: 0,
      onResize: updateScrollSize
    });
    useScroll({ scrollTarget: targetRef, axis: "both", onScroll: updateScroll });
    function onPanThumb(e, axis) {
      const data = scroll[axis];
      if (e.isFirst) {
        if (data.thumbHidden.value) return;
        panRefPos = axis === "horizontal" ? getHorizontalPosition(data.position.value, $q.lang.rtl) : data.position.value;
        panning.value = true;
      } else if (!panning.value) {
        return;
      }
      if (e.isFinal) panning.value = false;
      const dProp = dirProps[axis];
      const multiplier = (data.size.value - container[axis].value) / (container[axis + "Inner"].value - data.thumbSize.value);
      const distance = e.distance[dProp.dist];
      const direction = (e.direction === dProp.dir ? 1 : -1) * (axis === "horizontal" && $q.lang.rtl ? -1 : 1);
      const pos = panRefPos + direction * distance * multiplier;
      setScroll(
        axis === "horizontal" ? getHorizontalPosition(pos, $q.lang.rtl) : pos,
        axis
      );
    }
    function onMousedown(evt, axis) {
      const data = scroll[axis];
      if (!data.thumbHidden.value) {
        const isHorizontalRtl = axis === "horizontal" && $q.lang.rtl;
        const startOffset = axis === "vertical" ? props.verticalOffset[0] : props.horizontalOffset[isHorizontalRtl ? 1 : 0];
        const pointerOffset = isHorizontalRtl ? container.horizontal.value - evt.offsetX : evt[dirProps[axis].offset];
        const offset = pointerOffset - startOffset;
        const thumbStart = data.thumbStart.value - startOffset;
        if (offset < thumbStart || offset > thumbStart + data.thumbSize.value) {
          const targetThumbStart = offset - data.thumbSize.value / 2;
          const percentage = between(
            targetThumbStart / (container[axis + "Inner"].value - data.thumbSize.value),
            0,
            1
          );
          setScroll(
            isHorizontalRtl ? getHorizontalPosition(
              percentage * Math.max(0, data.size.value - container[axis].value),
              $q.lang.rtl
            ) : percentage * Math.max(0, data.size.value - container[axis].value),
            axis
          );
        }
        if (data.ref.value !== null) {
          data.ref.value.dispatchEvent(new MouseEvent(evt.type, evt));
        }
      }
    }
    function startTimer() {
      tempShowing.value = true;
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        tempShowing.value = false;
      }, props.delay);
      if (props.onScroll !== void 0) emitScroll();
    }
    function setScroll(offset, axis) {
      targetRef.value[dirProps[axis].scroll] = offset;
    }
    let mouseEventTimer = null;
    function onMouseenter() {
      if (mouseEventTimer !== null) {
        clearTimeout(mouseEventTimer);
      }
      mouseEventTimer = setTimeout(
        () => {
          mouseEventTimer = null;
          hover.value = true;
        },
        $q.platform.is.ios ? 50 : 0
      );
    }
    function onMouseleave() {
      if (mouseEventTimer !== null) {
        clearTimeout(mouseEventTimer);
        mouseEventTimer = null;
      }
      hover.value = false;
    }
    let scrollPosition = null;
    watch(
      () => $q.lang.rtl,
      (rtl, oldRtl) => {
        if (targetRef.value !== null) {
          setHorizontalScrollPosition(
            targetRef.value,
            getHorizontalPosition(
              getHorizontalPosition(scroll.horizontal.position.value, oldRtl),
              rtl
            )
          );
        }
      }
    );
    onDeactivated(() => {
      scrollPosition = {
        top: scroll.vertical.position.value,
        left: scroll.horizontal.position.value
      };
    });
    onActivated(() => {
      if (scrollPosition === null) return;
      const scrollTarget = targetRef.value;
      if (scrollTarget !== null) {
        setHorizontalScrollPosition(scrollTarget, scrollPosition.left);
        setVerticalScrollPosition(scrollTarget, scrollPosition.top);
      }
    });
    onBeforeUnmount(emitScroll.cancel);
    Object.assign(proxy, {
      getScrollTarget: () => targetRef.value,
      getScroll,
      getScrollPosition: () => ({
        top: scroll.vertical.position.value,
        left: scroll.horizontal.position.value
      }),
      getScrollPercentage: () => ({
        top: scroll.vertical.percentage.value,
        left: scroll.horizontal.percentage.value
      }),
      setScrollPosition: localSetScrollPosition,
      setScrollPercentage(axis, percentage, duration) {
        if (!isValidAxis(axis, "setScrollPercentage")) return;
        const offset = percentage * (scroll[axis].size.value - container[axis].value);
        localSetScrollPosition(
          axis,
          axis === "horizontal" ? getHorizontalPosition(offset, $q.lang.rtl) : offset,
          duration
        );
      }
    });
    const store = {
      scroll,
      thumbVertDir: [
        [
          TouchPan,
          (e) => {
            onPanThumb(e, "vertical");
          },
          void 0,
          { vertical: true, ...panOpts }
        ]
      ],
      thumbHorizDir: [
        [
          TouchPan,
          (e) => {
            onPanThumb(e, "horizontal");
          },
          void 0,
          { horizontal: true, ...panOpts }
        ]
      ],
      onVerticalMousedown(evt) {
        onMousedown(evt, "vertical");
      },
      onHorizontalMousedown(evt) {
        onMousedown(evt, "horizontal");
      }
    };
    return () => h(
      "div",
      {
        class: classes.value,
        onMouseenter,
        onMouseleave
      },
      [
        h(
          "div",
          {
            ref: targetRef,
            class: "q-scrollarea__container scroll relative-position fit hide-scrollbar",
            tabindex: tabindex.value
          },
          [
            h(
              "div",
              {
                ref: contentRef,
                class: "q-scrollarea__content absolute",
                style: mainStyle.value
              },
              hSlot(slots.default)
            )
          ]
        ),
        h(ScrollAreaControls, {
          store,
          barStyle: props.barStyle,
          verticalBarStyle: props.verticalBarStyle,
          horizontalBarStyle: props.horizontalBarStyle
        })
      ]
    );
  }
});
const QPageContainer = /* @__PURE__ */ createComponent({
  name: "QPageContainer",
  setup(_, { slots }) {
    const $q = useQuasar();
    const $layout = inject(layoutKey, emptyRenderFn);
    if ($layout === emptyRenderFn) {
      console.error("QPageContainer needs to be child of QLayout");
      return emptyRenderFn;
    }
    provide(pageContainerKey, true);
    const style = computed(() => {
      const css = {};
      if ($layout.header.space) {
        css.paddingTop = `${$layout.header.size}px`;
      }
      if ($layout.right.space) {
        css[`padding${$q.lang.rtl ? "Left" : "Right"}`] = `${$layout.right.size}px`;
      }
      if ($layout.footer.space) {
        css.paddingBottom = `${$layout.footer.size}px`;
      }
      if ($layout.left.space) {
        css[`padding${$q.lang.rtl ? "Right" : "Left"}`] = `${$layout.left.size}px`;
      }
      return css;
    });
    return () => h(
      "div",
      {
        class: "q-page-container",
        style: style.value
      },
      hSlot(slots.default)
    );
  }
});
const viewRE = /^(h|l)h(h|r) lpr (f|l)f(f|r)$/;
const QLayout = /* @__PURE__ */ createComponent({
  name: "QLayout",
  props: {
    container: Boolean,
    view: {
      type: String,
      default: "hhh lpr fff",
      validator: (v) => viewRE.test(v.toLowerCase())
    },
    onScroll: Function,
    onScrollHeight: Function,
    onResize: Function
  },
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const rootRef = shallowRef(null);
    const layoutRef = shallowRef(null);
    const getLayoutEl = () => props.container ? layoutRef.value : rootRef.value;
    const height = ref($q.screen.height);
    const width = ref(props.container ? 0 : $q.screen.width);
    const scroll = ref({ position: 0, direction: "down", inflectionPoint: 0 });
    const containerHeight = ref(0);
    const scrollbarWidth = ref(
      isRuntimeSsrPreHydration.value ? 0 : getScrollbarWidth()
    );
    const classes = computed(
      () => "q-layout q-layout--" + (props.container ? "containerized" : "standard")
    );
    const style = computed(
      () => props.container ? null : { minHeight: $q.screen.height + "px" }
    );
    const targetStyle = computed(
      () => scrollbarWidth.value !== 0 ? {
        [$q.lang.rtl ? "left" : "right"]: `${scrollbarWidth.value}px`
      } : null
    );
    const targetChildStyle = computed(
      () => scrollbarWidth.value !== 0 ? {
        [$q.lang.rtl ? "right" : "left"]: 0,
        [$q.lang.rtl ? "left" : "right"]: `-${scrollbarWidth.value}px`,
        width: `calc(100% + ${scrollbarWidth.value}px)`
      } : null
    );
    let suppressedScroll = null;
    function onPageScroll(data) {
      const info = {
        position: data.position.top,
        direction: data.direction,
        directionChanged: data.directionChanged,
        inflectionPoint: data.inflectionPoint.top,
        delta: data.delta.top
      };
      if (props.container || !document.qScrollPrevented) {
        suppressedScroll = null;
        applyPageScroll(info);
      } else {
        suppressedScroll = info;
      }
    }
    function applyPageScroll(info) {
      scroll.value = info;
      if (props.onScroll !== void 0) emit("scroll", info);
    }
    function onPageResize(data) {
      const { height: newHeight, width: newWidth } = data;
      let resized = false;
      if (height.value !== newHeight) {
        resized = true;
        height.value = newHeight;
        if (props.onScrollHeight !== void 0) emit("scrollHeight", newHeight);
        updateScrollbarWidth();
      }
      if (width.value !== newWidth) {
        resized = true;
        width.value = newWidth;
      }
      if (resized && props.onResize !== void 0) {
        emit("resize", data);
      }
    }
    function onContainerResize({ height: newHeight }) {
      if (containerHeight.value !== newHeight) {
        containerHeight.value = newHeight;
        updateScrollbarWidth();
      }
    }
    function updateScrollbarWidth() {
      if (props.container) {
        const newWidth = height.value > containerHeight.value ? getScrollbarWidth() : 0;
        if (scrollbarWidth.value !== newWidth) {
          scrollbarWidth.value = newWidth;
        }
      }
    }
    useScroll({ target: getLayoutEl, onScroll: onPageScroll });
    useElementSize({
      target: getLayoutEl,
      debounce: 100,
      onResize: onPageResize
    });
    useElementSize(() => ({
      target: rootRef,
      debounce: 100,
      disabled: props.container !== true,
      onResize: onContainerResize
    }));
    let animateTimer = null;
    const $layout = {
      instances: {},
      view: computed(() => props.view),
      isContainer: computed(() => props.container),
      rootRef,
      height,
      containerHeight,
      scrollbarWidth,
      // a standard layout is as wide as the window, which a page
      // scrollbar never changes; a containerized one is as wide as its
      // page plus its own scrollbar (#5606, #15506)
      totalWidth: computed(
        () => props.container ? width.value + scrollbarWidth.value : $q.screen.width
      ),
      rows: computed(() => {
        const rows = props.view.toLowerCase().split(" ");
        return {
          top: [...rows[0]],
          middle: [...rows[1]],
          bottom: [...rows[2]]
        };
      }),
      header: reactive({ size: 0, offset: 0, space: false }),
      right: reactive({ size: 300, offset: 0, space: false }),
      footer: reactive({ size: 0, offset: 0, space: false }),
      left: reactive({ size: 300, offset: 0, space: false }),
      scroll,
      animate() {
        if (animateTimer !== null) {
          clearTimeout(animateTimer);
        } else {
          document.body.classList.add("q-body--layout-animate");
        }
        animateTimer = setTimeout(() => {
          animateTimer = null;
          document.body.classList.remove("q-body--layout-animate");
        }, 155);
      },
      update(part, prop, val) {
        $layout[part][prop] = val;
      }
    };
    provide(layoutKey, $layout);
    {
      const onScrollLockRelease = () => {
        if (suppressedScroll !== null) {
          const info = suppressedScroll;
          suppressedScroll = null;
          applyPageScroll(info);
        }
      };
      addPreventScrollReleaseListener(onScrollLockRelease);
      onUnmounted(() => {
        removePreventScrollReleaseListener(onScrollLockRelease);
      });
    }
    if (getScrollbarWidth() > 0) {
      let timer = null;
      const el = document.documentElement;
      const restoreScrollbar = () => {
        timer = null;
        el.classList.remove("hide-scrollbar");
      };
      const hideScrollbar = () => {
        if (timer === null) {
          if (el.scrollHeight > $q.screen.height) return;
          el.classList.add("hide-scrollbar");
        } else {
          clearTimeout(timer);
        }
        timer = setTimeout(restoreScrollbar, 300);
      };
      const updateScrollEvent = (action) => {
        if (timer !== null && action === "remove") {
          clearTimeout(timer);
          restoreScrollbar();
        }
        window[`${action}EventListener`]("resize", hideScrollbar);
      };
      watch(() => props.container ? "remove" : "add", updateScrollEvent);
      if (!props.container) updateScrollEvent("add");
      onUnmounted(() => {
        updateScrollEvent("remove");
      });
    }
    return () => {
      const layout = h(
        "div",
        {
          class: classes.value,
          style: style.value,
          ref: props.container ? layoutRef : rootRef,
          tabindex: -1
        },
        hSlot(slots.default)
      );
      if (props.container) {
        return h(
          "div",
          {
            class: "q-layout-container overflow-hidden",
            ref: rootRef
          },
          [
            h(
              "div",
              {
                class: "absolute-full",
                style: targetStyle.value
              },
              [
                h(
                  "div",
                  {
                    class: "scroll",
                    style: targetChildStyle.value
                  },
                  [layout]
                )
              ]
            )
          ]
        );
      }
      return layout;
    };
  }
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SettingsEditor",
  emits: [
    ...useDialogPluginComponent.emits
  ],
  setup(__props, { expose: __expose }) {
    __expose();
    const istore = useInterfaceStore();
    const { dialogRef, onDialogHide, onDialogOK } = useDialogPluginComponent();
    const __returned__ = { istore, dialogRef, onDialogHide, onDialogOK };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = { class: "col" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QDialog, {
    ref: "dialogRef",
    onHide: $setup.onDialogHide
  }, {
    default: withCtx(() => [
      createVNode(QCard, { class: "settings-editor" }, {
        default: withCtx(() => [
          createVNode(QCardSection, null, {
            default: withCtx(() => [..._cache[3] || (_cache[3] = [
              createBaseVNode("div", { class: "text-h6" }, " Settings ", -1)
            ])]),
            _: 1
          }),
          createVNode(QSeparator),
          createVNode(QBadge, { color: "primary" }, {
            default: withCtx(() => [
              createTextVNode(" Zoom sensitivity: " + toDisplayString($setup.istore.settings.zoomStep) + " (0.05 to 0.5) ", 1)
            ]),
            _: 1
          }),
          createVNode(QSlider, {
            class: "q-py-lg",
            min: 0.05,
            max: 0.5,
            step: 0.05,
            label: "",
            "label-always": "",
            "switch-label-side": "",
            modelValue: $setup.istore.settings.zoomStep,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.istore.settings.zoomStep = $event)
          }, null, 8, ["modelValue"]),
          createBaseVNode("div", _hoisted_1$1, [
            createVNode(QCheckbox, {
              dense: "",
              label: "Touch lock",
              modelValue: $setup.istore.settings.zoomTouchLock,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.istore.settings.zoomTouchLock = $event)
            }, {
              default: withCtx(() => [
                createVNode(QTooltip, null, {
                  default: withCtx(() => [..._cache[4] || (_cache[4] = [
                    createTextVNode("When true, pan or zoom requires touch using two fingers.", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(QCheckbox, {
              dense: "",
              label: "Wheel lock",
              modelValue: $setup.istore.settings.zoomWheelLock,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.istore.settings.zoomWheelLock = $event)
            }, {
              default: withCtx(() => [
                createVNode(QTooltip, null, {
                  default: withCtx(() => [..._cache[5] || (_cache[5] = [
                    createTextVNode("When true, zoom using wheel is disabled until Control is pressed..", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createVNode(QCardActions, { align: "right" }, {
            default: withCtx(() => [
              createVNode(QBtn, {
                color: "primary",
                label: "OK",
                onClick: $setup.onDialogOK
              }, null, 8, ["onClick"])
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["onHide"]);
}
const SettingsEditor = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-a399e8a9"], ["__file", "SettingsEditor.vue"]]);
/*! NanoPop 2.4.2 MIT | https://github.com/Simonwep/nanopop */
const I = {
  variantFlipOrder: { start: "sme", middle: "mse", end: "ems" },
  positionFlipOrder: { top: "tbrl", right: "rltb", bottom: "btrl", left: "lrbt" },
  position: "bottom",
  margin: 8,
  padding: 0
}, J = (n, i, m) => {
  const {
    container: r,
    arrow: a,
    margin: e,
    padding: l,
    position: V,
    variantFlipOrder: C,
    positionFlipOrder: M
  } = {
    container: document.documentElement.getBoundingClientRect(),
    ...I,
    ...m
  }, { left: F, top: K } = i.style;
  i.style.left = "0", i.style.top = "0";
  const t = n.getBoundingClientRect(), o = i.getBoundingClientRect(), P = {
    t: t.top - o.height - e,
    b: t.bottom + e,
    r: t.right + e,
    l: t.left - o.width - e
  }, R = {
    vs: t.left,
    vm: t.left + t.width / 2 - o.width / 2,
    ve: t.left + t.width - o.width,
    hs: t.top,
    hm: t.bottom - t.height / 2 - o.height / 2,
    he: t.bottom - o.height
  }, [$, E = "middle"] = V.split("-"), L = M[$], j = C[E], { top: y, left: x, bottom: B, right: O } = r;
  for (const c of L) {
    const s = c === "t" || c === "b";
    let p = P[c];
    const [d, g] = s ? ["top", "left"] : ["left", "top"], [u, v] = s ? [o.height, o.width] : [o.width, o.height], [z, T] = s ? [B, O] : [O, B], [H, k] = s ? [y, x] : [x, y];
    if (!(p < H || p + u + l > z))
      for (const b of j) {
        let f = R[(s ? "v" : "h") + b];
        if (!(f < k || f + v + l > T)) {
          if (f -= o[g], p -= o[d], i.style[g] = `${f}px`, i.style[d] = `${p}px`, a) {
            const w = s ? t.width / 2 : t.height / 2, h2 = v / 2, S = w > h2, q = {
              s: S ? h2 : w,
              m: h2,
              e: S ? h2 : v - w
            }, A = {
              t: u,
              b: 0,
              r: 0,
              l: u
            }, D = f + q[b], G = p + A[c];
            a.style[g] = `${D}px`, a.style[d] = `${G}px`;
          }
          return c + b;
        }
      }
  }
  return i.style.left = F, i.style.top = K, null;
}, Q = (n, i, m) => {
  const r = typeof n == "object" && !(n instanceof HTMLElement) ? n : { reference: n, popper: i, ...m };
  return {
    /**
     * Repositions the current popper.
     * @param options Optional options which get merged with the current ones.
     */
    update(a = r) {
      const { reference: e, popper: l } = Object.assign(r, a);
      if (!l || !e)
        throw new Error("Popper- or reference-element missing.");
      return J(e, l, r);
    }
  };
};
var easeInOutQuad = function easeInOutQuad2(t, b, c, d) {
  t /= d / 2;
  if (t < 1) return c / 2 * t * t + b;
  t--;
  return -c / 2 * (t * (t - 2) - 1) + b;
};
var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
  return typeof obj;
} : function(obj) {
  return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
};
var jumper = function jumper2() {
  var element = void 0;
  var start = void 0;
  var stop = void 0;
  var offset = void 0;
  var easing = void 0;
  var a11y = void 0;
  var distance = void 0;
  var duration = void 0;
  var timeStart = void 0;
  var timeElapsed = void 0;
  var next = void 0;
  var callback = void 0;
  function location() {
    return window.scrollY || window.pageYOffset;
  }
  function top(element2) {
    return element2.getBoundingClientRect().top + start;
  }
  function loop(timeCurrent) {
    if (!timeStart) {
      timeStart = timeCurrent;
    }
    timeElapsed = timeCurrent - timeStart;
    next = easing(timeElapsed, start, distance, duration);
    window.scrollTo(0, next);
    timeElapsed < duration ? window.requestAnimationFrame(loop) : done();
  }
  function done() {
    window.scrollTo(0, start + distance);
    if (element && a11y) {
      element.setAttribute("tabindex", "-1");
      element.focus();
    }
    if (typeof callback === "function") {
      callback();
    }
    timeStart = false;
  }
  function jump(target) {
    var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    duration = options.duration || 1e3;
    offset = options.offset || 0;
    callback = options.callback;
    easing = options.easing || easeInOutQuad;
    a11y = options.a11y || false;
    start = location();
    switch (typeof target === "undefined" ? "undefined" : _typeof(target)) {
      // scroll from current position
      case "number":
        element = void 0;
        a11y = false;
        stop = start + target;
        break;
      // scroll to element (node)
      // bounding rect is relative to the viewport
      case "object":
        element = target;
        stop = top(element);
        break;
      // scroll to element (selector)
      // bounding rect is relative to the viewport
      case "string":
        element = document.querySelector(target);
        stop = top(element);
        break;
    }
    distance = stop - start + offset;
    switch (_typeof(options.duration)) {
      // number in ms
      case "number":
        duration = options.duration;
        break;
      // function passed the distance of the scroll
      case "function":
        duration = options.duration(distance);
        break;
    }
    window.requestAnimationFrame(loop);
  }
  return jump;
};
var singleton = jumper();
const Ee = (e, n, o, t) => (e /= t, o * e * e + n), Be = (e, n, o, t) => (e /= t, -o * e * (e - 2) + n), ie = (e, n, o, t) => (e /= t / 2, e < 1 ? o / 2 * e * e + n : (e--, -o / 2 * (e * (e - 2) - 1) + n)), De = (e, n, o, t) => (e /= t, o * e * e * e + n), je = (e, n, o, t) => (e /= t, e--, o * (e * e * e + 1) + n), Ie = (e, n, o, t) => (e /= t / 2, e < 1 ? o / 2 * e * e * e + n : (e -= 2, o / 2 * (e * e * e + 2) + n)), Oe = (e, n, o, t) => (e /= t, o * e * e * e * e + n), Pe = (e, n, o, t) => (e /= t, e--, -o * (e * e * e * e - 1) + n), _e = (e, n, o, t) => (e /= t / 2, e < 1 ? o / 2 * e * e * e * e + n : (e -= 2, -o / 2 * (e * e * e * e - 2) + n)), Ne = (e, n, o, t) => (e /= t, o * e * e * e * e * e + n), qe = (e, n, o, t) => (e /= t, e--, o * (e * e * e * e * e + 1) + n), Me = (e, n, o, t) => (e /= t / 2, e < 1 ? o / 2 * e * e * e * e * e + n : (e -= 2, o / 2 * (e * e * e * e * e + 2) + n)), Qe = {
  easeInQuad: Ee,
  easeOutQuad: Be,
  easeInOutQuad: ie,
  easeInCubic: De,
  easeOutCubic: je,
  easeInOutCubic: Ie,
  easeInQuart: Oe,
  easeOutQuart: Pe,
  easeInOutQuart: _e,
  easeInQuint: Ne,
  easeOutQuint: qe,
  easeInOutQuint: Me
}, ze = ["data-hidden"], Ve = ["id", "data-hidden"], Re = ["id", "aria-modal", "aria-label", "aria-describedby", "tabindex", "data-hidden"], Fe = {
  key: 0,
  role: "status",
  "aria-live": "polite",
  "aria-atomic": "true",
  class: "vjt-sr-only"
}, He = ["id"], Ue = ["id", "innerHTML"], Ge = { class: "vjt-actions" }, Ke = ["aria-label"], Je = ["aria-label"], We = ["aria-label"], tt = /* @__PURE__ */ defineComponent({
  __name: "VTour",
  props: {
    name: { default: "tour" },
    steps: {},
    backdrop: { type: Boolean, default: false },
    autoStart: { type: Boolean, default: false },
    startDelay: { default: 0 },
    highlight: { type: Boolean, default: false },
    margin: { default: 8 },
    buttonLabels: {},
    saveToLocalStorage: { default: "never" },
    hideSkip: { type: Boolean, default: false },
    hideArrow: { type: Boolean, default: false },
    noScroll: { type: Boolean, default: false },
    resizeTimeout: { default: 250 },
    defaultPlacement: { default: "right" },
    jumpOptions: {},
    enableA11y: { type: Boolean, default: false },
    keyboardNav: { type: Boolean, default: true },
    ariaLabel: { default: "Guided tour" },
    teleportDelay: { default: 100 },
    restartOnPropChange: { type: Boolean, default: true }
  },
  emits: ["onTourStart", "onTourEnd", "onTourStep"],
  setup(e, { expose: n, emit: o }) {
    const t = e, q = o, k = computed(() => t.name ? `vjt-${t.name}` : "vjt-tour"), h2 = ref(), l = ref(0), i = ref(0), p = ref(1), g = computed(() => t.steps[l.value]), ce = computed(() => t.steps[i.value]), ve = computed(() => t.steps[p.value]), G = reactive({
      currentStep: l,
      lastStep: i,
      nextStep: p,
      getCurrentStep: g,
      getLastStep: ce,
      getNextStep: ve
    }), K = computed(
      () => l.value === t.steps.length - 1
    ), J2 = computed(() => K.value ? t.buttonLabels?.done ?? "Done" : t.buttonLabels?.next ?? "Next"), A = ref(""), s = ref(false), M = ref(false), de = ref("right"), f = ref(false), Q$1 = computed(() => t.name ? `vjt-${t.name}` : "vjt"), E = computed(() => `${Q$1.value}-vjt-tooltip`), W = computed(() => `${Q$1.value}-vjt-backdrop`), fe = computed(() => `${Q$1.value}-vjt-arrow`), y = computed(
      () => t.name ? `${t.name}vjt-highlight` : "vjt-highlight"
    ), m = ref(), X = ref();
    let B = null;
    const Y = {
      duration: 500,
      offset: -100
    }, D = () => localStorage.getItem(k.value) === "true", j = reactive({
      name: void 0,
      stepsRef: null
    }), I2 = async () => {
      if (!D()) {
        if (s.value) {
          const a = t.name !== j.name, r = t.steps !== j.stepsRef;
          if (!(a || r))
            return;
          b(), await nextTick();
        }
        if (t.saveToLocalStorage === "step") {
          const a = localStorage.getItem(k.value);
          l.value = parseInt(a || "0", 10), l.value > 0 && (i.value = Math.max(l.value - 1, 0), p.value = l.value + 1);
        } else
          l.value = 0;
        R = setTimeout(async () => {
          await _(l.value);
          const a = g.value;
          if (!a) {
            console.warn("No step data available");
            return;
          }
          const r = document.querySelector(
            a.target
          );
          if (!r) {
            console.warn(`Tour target element not found: ${a.target}`);
            return;
          }
          if (await new Promise((u) => {
            F = setTimeout(u, t.teleportDelay);
          }), m.value || (m.value = document.querySelector(
            `#${E.value}`
          )), X.value || (X.value = document.querySelector(
            `#${W.value}`
          )), !m.value) {
            console.warn("Tooltip element not found in DOM");
            return;
          }
          t.enableA11y && typeof document < "u" && (B = document.activeElement), s.value = true, f.value = true, await nextTick();
          {
            const u = t.highlight || a.highlight, c = t.margin || (u ? 14 : 8);
            h2.value = Q(r, m.value, {
              position: a.placement || t.defaultPlacement,
              margin: c
            });
          }
          await $(), f.value = false, t.enableA11y && (await nextTick(), m.value?.focus()), j.name = t.name, j.stepsRef = t.steps, q("onTourStart");
        }, t.startDelay);
      }
    }, b = () => {
      clearTimeout(R), clearTimeout(F), s.value = false, M.value = false, f.value = false, document.querySelectorAll(`.${y.value}`).forEach((a) => a.classList.remove(y.value)), h2.value && (h2.value = void 0), t.enableA11y && B && (B.focus(), B = null);
    }, pe = (a = false) => {
      b(), l.value = 0, i.value = 0, p.value = 1, localStorage.removeItem(k.value), a && I2();
    }, O = async () => {
      if (await _(p.value), f.value = true, i.value = l.value, l.value++, l.value > t.steps.length - 1) {
        S();
        return;
      }
      p.value = l.value + 1, await $(), f.value = false;
    }, P = async () => {
      if (await _(i.value), f.value = true, l.value = i.value, i.value = Math.max(i.value - 1, 0), l.value < 0) {
        S();
        return;
      }
      p.value = l.value + 1, await $(), f.value = false;
    }, S = () => {
      b(), t.saveToLocalStorage !== "never" && localStorage.setItem(k.value, "true"), q("onTourEnd");
    }, me = async (a) => {
      if (a < 0 || a >= t.steps.length) {
        console.warn(`Invalid step index: ${a}`);
        return;
      }
      await _(a), f.value = true, l.value = a, i.value = Math.max(a - 1, 0), p.value = a + 1, await $(), f.value = false;
    }, _ = async (a) => {
      const r = t.steps[a];
      r?.onBefore && await r.onBefore();
    }, ge = (a) => {
      !a || !m.value || (m.value.setAttribute("data-arrow", a), de.value = a);
    }, Z = () => {
      const a = g.value;
      if (!a || !h2.value) return;
      const r = document.querySelector(
        a.target
      );
      if (!r) return;
      ee(), te();
      const u = h2.value.update({
        reference: r,
        position: a.placement || t.defaultPlacement
      });
      ge(u || t.defaultPlacement);
    }, $ = async () => {
      const a = g.value;
      if (!a) return;
      const r = document.querySelector(
        a.target
      );
      !r || !m.value || !h2.value || (!t.noScroll && !a.noScroll && await new Promise((u) => {
        const c = {
          duration: Y.duration,
          offset: Y.offset,
          easing: "easeInOutQuad",
          a11y: t.enableA11y,
          ...t.jumpOptions,
          ...a.jumpOptions
        }, H = Qe[c.easing] || ie;
        singleton(r, {
          duration: c.duration,
          offset: c.offset,
          easing: H,
          a11y: c.a11y,
          callback: () => u()
        });
      }), Z(), t.saveToLocalStorage === "step" && localStorage.setItem(k.value, l.value.toString()), a.onAfter && await a.onAfter(), q("onTourStep", l.value));
    }, ee = () => {
      document.querySelectorAll(`.${y.value}`).forEach((u) => u.classList.remove(y.value));
      const a = g.value;
      if (!a || !t.highlight && !a.highlight) {
        A.value = "";
        return;
      }
      const r = document.querySelector(
        a.target
      );
      r && (r.classList.add(y.value), A.value = he(`.${y.value}`));
    }, te = () => {
      const a = g.value, r = t.backdrop || !!a?.backdrop;
      M.value = r;
    }, z = () => {
      D() || s.value && Z();
    };
    let V, R, F;
    const ae = () => {
      D() || (clearTimeout(V), z(), V = setTimeout(() => {
        z();
      }, t.resizeTimeout));
    };
    function he(a) {
      if (typeof document > "u") return "";
      const r = document.querySelector(a);
      if (!r) return "";
      const u = r.getBoundingClientRect();
      return `polygon(
    0% 0%,
    0% 100%,
    ${u.left}px 100%,
    ${u.left}px ${u.top}px,
    ${u.right}px ${u.top}px,
    ${u.right}px ${u.bottom}px,
    ${u.left}px ${u.bottom}px,
    ${u.left}px 100%,
    100% 100%,
    100% 0%
  )`;
    }
    A.value = "";
    const ne = () => {
      D() || s.value && z();
    }, oe = (a) => {
      if (!(!s.value || !t.enableA11y || !t.keyboardNav))
        switch (a.key) {
          case "Escape":
            S(), a.preventDefault();
            break;
          case "ArrowRight":
          case "Enter":
            if (a.key === "Enter" && a.target?.tagName === "BUTTON")
              return;
            O(), a.preventDefault();
            break;
          case "ArrowLeft":
            l.value > 0 && (P(), a.preventDefault());
            break;
        }
    };
    return onMounted(() => {
      t.keyboardNav && window.addEventListener("keydown", oe), t.autoStart && I2(), window.addEventListener("resize", ae), window.addEventListener("scroll", ne, true);
    }), onUnmounted(() => {
      t.keyboardNav && window.removeEventListener("keydown", oe), window.removeEventListener("resize", ae), window.removeEventListener("scroll", ne, true), clearTimeout(V), clearTimeout(R), clearTimeout(F), s.value && b();
    }), watch(
      () => [t.name, t.steps, t.restartOnPropChange],
      async ([a, r, u], [c, H]) => {
        if (!u || !s.value) return;
        const le = a !== c;
        if (le || r !== H) {
          if (le && c !== void 0) {
            const re = c ? `vjt-highlight-${c}` : "vjt-highlight";
            document.querySelectorAll(`.${re}`).forEach((ye) => ye.classList.remove(re));
          }
          b(), await nextTick(), I2();
        }
      }
    ), n({
      startTour: I2,
      nextStep: O,
      lastStep: P,
      endTour: S,
      stopTour: b,
      goToStep: me,
      resetTour: pe,
      updatePosition: $,
      updateHighlight: ee,
      updateBackdrop: te
    }), (a, r) => (openBlock(), createBlock(Teleport, { to: "body" }, [
      createBaseVNode("div", {
        class: normalizeClass(["vjt-modal-overlay", { "vjt-tour-active": s.value }]),
        "data-hidden": !s.value
      }, [
        createBaseVNode("div", {
          id: W.value,
          "data-hidden": !M.value,
          style: normalizeStyle({ "clip-path": A.value })
        }, null, 12, Ve),
        createBaseVNode("div", {
          id: E.value,
          ref_key: "_Tooltip",
          ref: m,
          role: "dialog",
          "aria-modal": e.enableA11y ? "true" : void 0,
          "aria-label": g.value?.ariaLabel || e.ariaLabel,
          "aria-describedby": `${E.value}-content`,
          tabindex: e.enableA11y ? "0" : void 0,
          "data-hidden": !s.value || f.value
        }, [
          s.value ? (openBlock(), createElementBlock("div", {
            key: `step-${l.value}`
          }, [
            e.enableA11y ? (openBlock(), createElementBlock("div", Fe, " Step " + toDisplayString(l.value + 1) + " of " + toDisplayString(t.steps.length), 1)) : createCommentVNode("", true),
            e.hideArrow ? createCommentVNode("", true) : (openBlock(), createElementBlock("div", {
              key: 1,
              id: fe.value
            }, null, 8, He)),
            renderSlot(a.$slots, "content", {
              currentStepIndex: l.value,
              currentStepData: g.value
            }, () => [
              createBaseVNode("div", {
                id: `${E.value}-content`,
                innerHTML: G.getCurrentStep?.content
              }, null, 8, Ue)
            ]),
            renderSlot(a.$slots, "actions", {
              lastStep: P,
              nextStep: O,
              endTour: S,
              getNextLabel: J2.value,
              props: t,
              _CurrentStep: G
            }, () => [
              createBaseVNode("div", Ge, [
                i.value < l.value ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  onClick: withModifiers(P, ["prevent"]),
                  "aria-label": e.enableA11y ? `Go to previous step, step ${l.value} of ${t.steps.length}` : void 0
                }, toDisplayString(t.buttonLabels?.back || "Back"), 9, Ke)) : createCommentVNode("", true),
                t.hideSkip ? createCommentVNode("", true) : (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  onClick: withModifiers(S, ["prevent"]),
                  "aria-label": e.enableA11y ? "Skip tour and close" : void 0
                }, toDisplayString(t.buttonLabels?.skip || "Skip"), 9, Je)),
                createBaseVNode("button", {
                  type: "button",
                  onClick: withModifiers(O, ["prevent"]),
                  "aria-label": e.enableA11y ? K.value ? "Finish tour" : `Go to next step, step ${p.value + 1} of ${t.steps.length}` : void 0
                }, toDisplayString(J2.value), 9, We)
              ])
            ])
          ])) : createCommentVNode("", true)
        ], 8, Re)
      ], 10, ze)
    ]));
  }
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "MainLayout"
  },
  __name: "MainLayout",
  setup(__props, { expose: __expose }) {
    __expose();
    const $q = useQuasar();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const router = useRouter();
    console.log("Router", router.currentRoute);
    const {
      currentInterview,
      currentProjectId,
      isModified,
      username,
      isExpertMode
    } = storeToRefs(istore);
    const vueTour = ref();
    const currentProject = computed(() => {
      if (currentProjectId.value) {
        return store.getProject(currentProjectId.value);
      } else {
        return null;
      }
    });
    const history = useHistory();
    const isDevelopment = computed(() => document.location.hostname == "localhost" || document.location.pathname.includes("/upmt/dev"));
    const menuList = computed(() => {
      let menu = [];
      menu.push({
        label: "Home",
        icon: "mdi-home-outline",
        link: `/`
      });
      if (currentProjectId.value) {
        menu.push({
          label: "Project editor",
          icon: "mdi-semantic-web",
          link: `/project/${currentProjectId.value}`
        });
        menu.push({
          label: "Global diachronic",
          icon: "mdi-table",
          link: `/spreadsheet/${currentProjectId.value}`
        });
        menu.push({
          label: "Episode analysis",
          icon: "mdi-table",
          link: `/episodes/${currentProjectId.value}`
        });
        menu.push({
          label: "Synchronic graph",
          icon: "mdi-graph",
          link: `/synchronic-graph/${currentProjectId.value}`
        });
        menu.push({
          label: "Synchronic Models",
          icon: "mdi-graph",
          link: `/models/${currentProjectId.value}`
        });
        menu.push({
          label: "Specific Synchronic Categories",
          icon: "mdi-table",
          link: `/specificsynchroniccategories/${currentProjectId.value}`
        });
        menu.push({
          label: "Descriptems",
          icon: "mdi-format-quote-close-outline",
          link: `/descriptems/${currentProjectId.value}`
        });
      }
      if (isExpertMode.value) {
        menu = menu.concat([
          {
            label: "Debug",
            icon: "mdi-eye",
            link: "/debug"
          }
        ]);
      }
      return menu;
    });
    const leftDrawerOpen = ref(false);
    const rightDrawerOpen = ref(false);
    function toggleLeftDrawer() {
      leftDrawerOpen.value = !leftDrawerOpen.value;
    }
    const isAnonymous = computed(() => username.value == "" || username.value == "anonymous");
    function doStoreProject() {
      if (currentProjectId.value) {
        const basename = storeProject(currentProjectId.value);
        istore.setModified(false);
        $q.notify({
          type: "info",
          message: `Stored as ${basename}`
        });
      }
    }
    function doUndo() {
      history.undo();
    }
    function doRedo() {
      history.redo();
    }
    function onGlobalKeydown(e) {
      if (e.ctrlKey && e.keyCode === 83) {
        e.preventDefault();
        if (isModified.value) {
          doStoreProject();
        }
      }
    }
    function editSettings() {
      $q.dialog({
        component: SettingsEditor
      }).onDismiss(() => {
        console.log("Called on OK or Cancel");
      });
    }
    function about() {
      let message = "Development version";
      void axios.get("./version.txt").then((response) => {
        const m = response.data.match(/^VERSION\s(?<sha>[a-z0-9]+)\s(?<date>.+)/);
        if (m) {
          message = `Version <strong>${m.groups.sha}</strong>
Date <strong>${m.groups.date}</strong>`;
        } else {
          message = `No valid version information found`;
        }
      }).finally(() => {
        $q.dialog({
          title: "About μPMT...",
          message: `<p><strong>μPMT</strong> - micro Phenomenology Modelling Tool</p>
<p>${message}</p>`,
          html: true
        }).onDismiss(() => {
        });
      });
    }
    onMounted(() => {
      leftDrawerOpen.value = false;
      rightDrawerOpen.value = false;
      window.addEventListener("keydown", onGlobalKeydown);
      window.appHistory = history;
    });
    const tourSteps = [
      {
        target: 'button[aria-label="Menu"]',
        content: "The hamburger menu gives access to multiple views"
      },
      {
        target: ".app-title",
        content: "The toolbar shows the loaded package title, and the current interview title if an interview is active"
      },
      {
        target: 'button[aria-label="Login"]',
        content: "This icon gives you access to your profile information and settings, as well as basic help/about information."
      },
      {
        target: ".upmt-interviews",
        content: "This place lists the defined interviews"
      },
      {
        target: ".detachedmodels-container",
        content: "Detached models allow to define synchronic model element that are not linked to a given interview."
      },
      {
        target: ".genericcategories-container",
        content: "The generic model is dynamically generated by adding all defined synchronic models (linked to interviews or detached models)."
      }
    ];
    const __returned__ = { $q, store, istore, router, currentInterview, currentProjectId, isModified, username, isExpertMode, vueTour, currentProject, history, isDevelopment, menuList, leftDrawerOpen, rightDrawerOpen, toggleLeftDrawer, isAnonymous, doStoreProject, doUndo, doRedo, onGlobalKeydown, editSettings, about, tourSteps, NoteIcon, get VTour() {
      return tt;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = {
  key: 0,
  class: "context"
};
const _hoisted_2 = { key: 0 };
const _hoisted_3 = { class: "print-hidden" };
const _hoisted_4 = { key: 1 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_router_link = resolveComponent("router-link");
  const _component_router_view = resolveComponent("router-view");
  return openBlock(), createBlock(QLayout, {
    view: "hHr lpr fFr",
    key: $setup.istore.refreshIndex,
    class: normalizeClass({ "isExpertMode": $setup.isExpertMode })
  }, {
    default: withCtx(() => [
      createVNode(QHeader, { elevated: "" }, {
        default: withCtx(() => [
          createVNode(QToolbar, null, {
            default: withCtx(() => [
              createVNode(_component_router_link, { to: "/" }, {
                default: withCtx(() => [
                  createVNode(QBtn, {
                    flat: "",
                    class: "text-white print-hidden",
                    dense: "",
                    round: "",
                    icon: "mdi-home-outline",
                    "aria-label": "Home"
                  })
                ]),
                _: 1
              }),
              createVNode(QBtn, {
                class: "print-hidden",
                flat: "",
                dense: "",
                round: "",
                icon: "menu",
                "aria-label": "Menu",
                onClick: $setup.toggleLeftDrawer
              }),
              createVNode(QToolbarTitle, { class: "app-title" }, {
                default: withCtx(() => [
                  _cache[12] || (_cache[12] = createTextVNode(" μPMT | ", -1)),
                  $setup.currentProject ? (openBlock(), createElementBlock("span", _hoisted_1, [
                    createTextVNode(toDisplayString($setup.currentProject.name) + " ", 1),
                    createVNode($setup["NoteIcon"], { element: $setup.currentProject }, null, 8, ["element"]),
                    $setup.currentInterview ? (openBlock(), createElementBlock("span", _hoisted_2, [
                      createTextVNode(" - Interview " + toDisplayString($setup.currentInterview.label) + " ", 1),
                      createVNode($setup["NoteIcon"], { element: $setup.currentInterview }, null, 8, ["element"])
                    ])) : createCommentVNode("", true),
                    $setup.isModified ? (openBlock(), createBlock(QBtn, {
                      key: 1,
                      class: "q-ml-xl print-hidden",
                      outline: "",
                      onClick: _cache[0] || (_cache[0] = ($event) => $setup.doStoreProject()),
                      color: "warning",
                      "no-caps": ""
                    }, {
                      default: withCtx(() => [..._cache[11] || (_cache[11] = [
                        createTextVNode(" Modified - Click here to save ", -1)
                      ])]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_3, [
                $setup.isDevelopment ? (openBlock(), createBlock(QBtn, {
                  key: 0,
                  class: "q-ml-xl",
                  outline: "",
                  color: "info",
                  "no-caps": ""
                }, {
                  default: withCtx(() => [..._cache[13] || (_cache[13] = [
                    createTextVNode(" Development version ", -1)
                  ])]),
                  _: 1
                })) : createCommentVNode("", true),
                $setup.router.currentRoute.value.name == "project" ? (openBlock(), createElementBlock("span", _hoisted_4, [
                  createVNode(QBtn, {
                    disable: !$setup.history.canUndo,
                    onClick: $setup.doUndo,
                    icon: "mdi-undo"
                  }, {
                    default: withCtx(() => [
                      createVNode(QTooltip, { class: "flex column bg-white text-black shadow-1" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.history.undoStack, (item) => {
                            return openBlock(), createElementBlock("span", {
                              key: item.timestamp
                            }, toDisplayString(item.label), 1);
                          }), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["disable"]),
                  createVNode(QBtn, {
                    disable: !$setup.history.canRedo,
                    onClick: $setup.doRedo,
                    icon: "mdi-redo"
                  }, {
                    default: withCtx(() => [
                      createVNode(QTooltip, { class: "flex column bg-white text-black shadow-1" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.history.redoStack, (item) => {
                            return openBlock(), createElementBlock("span", {
                              key: item.timestamp
                            }, toDisplayString(item.label), 1);
                          }), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["disable"])
                ])) : createCommentVNode("", true),
                $setup.currentProject ? (openBlock(), createBlock(QBtn, {
                  key: 2,
                  dense: "",
                  flat: "",
                  round: "",
                  class: normalizeClass({ "needs-save": $setup.isModified }),
                  onClick: _cache[1] || (_cache[1] = ($event) => $setup.doStoreProject()),
                  icon: "mdi-content-save"
                }, {
                  default: withCtx(() => [
                    $setup.isModified ? (openBlock(), createBlock(QTooltip, { key: 0 }, {
                      default: withCtx(() => [..._cache[14] || (_cache[14] = [
                        createTextVNode(" Data has been modified. Click to save it in the browser storage. ", -1)
                      ])]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ]),
                  _: 1
                }, 8, ["class"])) : createCommentVNode("", true),
                createVNode(QBtn, {
                  dense: "",
                  flat: "",
                  round: "",
                  onClickCapture: _cache[6] || (_cache[6] = withModifiers(($event) => $setup.isExpertMode = !$setup.isExpertMode, ["ctrl", "stop"])),
                  "aria-label": "Login",
                  class: normalizeClass({ "anonymous": $setup.isAnonymous }),
                  icon: $setup.isExpertMode ? "mdi-account-cowboy-hat" : "mdi-account"
                }, {
                  default: withCtx(() => [
                    createVNode(QMenu, { fit: "" }, {
                      default: withCtx(() => [
                        createVNode(QList, { style: { "min-width": "240px" } }, {
                          default: withCtx(() => [
                            createVNode(QItem, null, {
                              default: withCtx(() => [
                                createVNode(QItemSection, {
                                  "no-wrap": "",
                                  class: "row"
                                }, {
                                  default: withCtx(() => [
                                    createBaseVNode("span", null, [
                                      createVNode(QIcon, {
                                        name: "mdi-account",
                                        size: "xs",
                                        dense: ""
                                      }),
                                      _cache[15] || (_cache[15] = createTextVNode(" Identified as ", -1)),
                                      createBaseVNode("em", null, toDisplayString($setup.username), 1)
                                    ])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(QSeparator),
                            createVNode(QItem, { clickable: "" }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [..._cache[16] || (_cache[16] = [
                                    createTextVNode("Modify username", -1)
                                  ])]),
                                  _: 1
                                }),
                                createVNode(QPopupEdit, {
                                  modelValue: $setup.username,
                                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.username = $event),
                                  "auto-save": ""
                                }, {
                                  default: withCtx((scope) => [
                                    createVNode(QInput, {
                                      modelValue: scope.value,
                                      "onUpdate:modelValue": ($event) => scope.value = $event,
                                      onFocus: _cache[2] || (_cache[2] = ($event) => $event.target.select()),
                                      dense: "",
                                      autofocus: "",
                                      onKeyup: withKeys(scope.set, ["enter"])
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            withDirectives((openBlock(), createBlock(QItem, {
                              clickable: "",
                              onClick: $setup.editSettings
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [..._cache[17] || (_cache[17] = [
                                    createTextVNode("Edit settings", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })), [
                              [ClosePopup]
                            ]),
                            withDirectives((openBlock(), createBlock(QItem, {
                              clickable: "",
                              onClick: _cache[4] || (_cache[4] = ($event) => {
                                $setup.leftDrawerOpen = false;
                                $setup.vueTour.startTour();
                              })
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [..._cache[18] || (_cache[18] = [
                                    createTextVNode("Take a tour of the interface", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })), [
                              [ClosePopup]
                            ]),
                            withDirectives((openBlock(), createBlock(QItem, {
                              clickable: "",
                              href: "https://github.com/upmt/upmt/wiki/%CE%BCPMT-documentation",
                              target: "web"
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [..._cache[19] || (_cache[19] = [
                                    createTextVNode("Documentation", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })), [
                              [ClosePopup]
                            ]),
                            withDirectives((openBlock(), createBlock(QItem, {
                              clickable: "",
                              onClick: _cache[5] || (_cache[5] = ($event) => $setup.about())
                            }, {
                              default: withCtx(() => [
                                createVNode(QItemSection, null, {
                                  default: withCtx(() => [..._cache[20] || (_cache[20] = [
                                    createTextVNode("About μPMT", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })), [
                              [ClosePopup]
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["class", "icon"])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      createVNode(QDrawer, {
        modelValue: $setup.leftDrawerOpen,
        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.leftDrawerOpen = $event),
        overlay: "",
        bordered: ""
      }, {
        default: withCtx(() => [
          createVNode(QScrollArea, { class: "fit" }, {
            default: withCtx(() => [
              createVNode(QList, null, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList($setup.menuList, (item, index) => {
                    return openBlock(), createElementBlock(Fragment, { key: index }, [
                      withDirectives((openBlock(), createBlock(QItem, {
                        clickable: "",
                        onClick: _cache[7] || (_cache[7] = ($event) => $setup.leftDrawerOpen = false),
                        to: item.link,
                        href: item.href,
                        target: item.href ? "web" : void 0
                      }, {
                        default: withCtx(() => [
                          item.icon ? (openBlock(), createBlock(QItemSection, {
                            key: 0,
                            avatar: ""
                          }, {
                            default: withCtx(() => [
                              createVNode(QIcon, {
                                name: item.icon
                              }, null, 8, ["name"])
                            ]),
                            _: 2
                          }, 1024)) : createCommentVNode("", true),
                          createVNode(QItemSection, null, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.label), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["to", "href", "target"])), [
                        [Ripple]
                      ]),
                      item.separator ? (openBlock(), createBlock(QSeparator, {
                        key: "sep" + index
                      })) : createCommentVNode("", true)
                    ], 64);
                  }), 128))
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(QDrawer, {
        modelValue: $setup.rightDrawerOpen,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.rightDrawerOpen = $event),
        bordered: "",
        side: "right"
      }, {
        default: withCtx(() => [
          createVNode(QScrollArea, { class: "fit" }, {
            default: withCtx(() => [
              createVNode(QForm, null, {
                default: withCtx(() => [
                  createVNode(QInput, {
                    modelValue: $setup.username,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.username = $event),
                    autofocus: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(QPageContainer, null, {
        default: withCtx(() => [
          createVNode(_component_router_view)
        ]),
        _: 1
      }),
      createVNode($setup["VTour"], {
        steps: $setup.tourSteps,
        highlight: "",
        ref: "vueTour"
      }, null, 512)
    ]),
    _: 1
  }, 8, ["class"]);
}
const MainLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-95d828e1"], ["__file", "MainLayout.vue"]]);
export {
  MainLayout as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTWFpbkxheW91dC1CS1F5QmFsMi5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9oZWFkZXIvUUhlYWRlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3VzZS1zY3JvbGwvdXNlLXNjcm9sbC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc2Nyb2xsLWFyZWEvU2Nyb2xsQXJlYUNvbnRyb2xzLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9zY3JvbGwtYXJlYS9RU2Nyb2xsQXJlYS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvcGFnZS9RUGFnZUNvbnRhaW5lci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvbGF5b3V0L1FMYXlvdXQuanMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9TZXR0aW5nc0VkaXRvci52dWUiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvbmFub3BvcC9kaXN0L25hbm9wb3AubWpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2p1bXAuanMvZGlzdC9qdW1wLm1vZHVsZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9AZ2xvYmFsaGl2ZS92dWVqcy10b3VyL2Rpc3QvdnVlanMtdG91ci5qcyIsIi4uLy4uLy4uL3NyYy9sYXlvdXRzL01haW5MYXlvdXQudnVlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGNvbXB1dGVkLCBoLCBpbmplY3QsIG9uQmVmb3JlVW5tb3VudCwgcmVmLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHVzZUVsZW1lbnRTaXplIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1lbGVtZW50LXNpemUvdXNlLWVsZW1lbnQtc2l6ZS5qcydcbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoVW5pcXVlU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7XG4gIGVtcHR5UmVuZGVyRm4sXG4gIGxheW91dEtleVxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcblxuZnVuY3Rpb24gdXBkYXRlTG9jYWwocHJvcCwgdmFsKSB7XG4gIGlmIChwcm9wLnZhbHVlICE9PSB2YWwpIHtcbiAgICBwcm9wLnZhbHVlID0gdmFsXG4gIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUhlYWRlcicsXG5cbiAgcHJvcHM6IHtcbiAgICBtb2RlbFZhbHVlOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogdHJ1ZVxuICAgIH0sXG4gICAgcmV2ZWFsOiBCb29sZWFuLFxuICAgIHJldmVhbE9mZnNldDoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMjUwXG4gICAgfSxcbiAgICBib3JkZXJlZDogQm9vbGVhbixcbiAgICBlbGV2YXRlZDogQm9vbGVhbixcblxuICAgIGhlaWdodEhpbnQ6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiA1MFxuICAgIH1cbiAgfSxcblxuICBlbWl0czogWydyZXZlYWwnLCAnZm9jdXNpbiddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG5cbiAgICBjb25zdCAkbGF5b3V0ID0gaW5qZWN0KGxheW91dEtleSwgZW1wdHlSZW5kZXJGbilcbiAgICBpZiAoJGxheW91dCA9PT0gZW1wdHlSZW5kZXJGbikge1xuICAgICAgY29uc29sZS5lcnJvcignUUhlYWRlciBuZWVkcyB0byBiZSBjaGlsZCBvZiBRTGF5b3V0JylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgY29uc3Qgc2l6ZSA9IHJlZihOdW1iZXIucGFyc2VJbnQocHJvcHMuaGVpZ2h0SGludCwgMTApKVxuICAgIGNvbnN0IHJldmVhbGVkID0gcmVmKHRydWUpXG5cbiAgICBjb25zdCBmaXhlZCA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgcHJvcHMucmV2ZWFsIHx8XG4gICAgICAgICRsYXlvdXQudmlldy52YWx1ZS5pbmNsdWRlcygnSCcpIHx8XG4gICAgICAgICgkcS5wbGF0Zm9ybS5pcy5pb3MgJiYgJGxheW91dC5pc0NvbnRhaW5lci52YWx1ZSlcbiAgICApXG5cbiAgICBjb25zdCBvZmZzZXQgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBpZiAoIXByb3BzLm1vZGVsVmFsdWUpIHJldHVybiAwXG4gICAgICBpZiAoZml4ZWQudmFsdWUpIHJldHVybiByZXZlYWxlZC52YWx1ZSA/IHNpemUudmFsdWUgOiAwXG5cbiAgICAgIGNvbnN0IGxvY2FsT2Zmc2V0ID0gc2l6ZS52YWx1ZSAtICRsYXlvdXQuc2Nyb2xsLnZhbHVlLnBvc2l0aW9uXG4gICAgICByZXR1cm4gTWF0aC5tYXgobG9jYWxPZmZzZXQsIDApXG4gICAgfSlcblxuICAgIGNvbnN0IGhpZGRlbiA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT4gIXByb3BzLm1vZGVsVmFsdWUgfHwgKGZpeGVkLnZhbHVlICYmICFyZXZlYWxlZC52YWx1ZSlcbiAgICApXG5cbiAgICBjb25zdCByZXZlYWxPbkZvY3VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PiBwcm9wcy5tb2RlbFZhbHVlICYmIGhpZGRlbi52YWx1ZSAmJiBwcm9wcy5yZXZlYWxcbiAgICApXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1oZWFkZXIgcS1sYXlvdXRfX3NlY3Rpb24tLW1hcmdpbmFsICcgK1xuICAgICAgICAoZml4ZWQudmFsdWUgPyAnZml4ZWQnIDogJ2Fic29sdXRlJykgK1xuICAgICAgICAnLXRvcCcgK1xuICAgICAgICAocHJvcHMuYm9yZGVyZWQgPyAnIHEtaGVhZGVyLS1ib3JkZXJlZCcgOiAnJykgK1xuICAgICAgICAoaGlkZGVuLnZhbHVlID8gJyBxLWhlYWRlci0taGlkZGVuJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5tb2RlbFZhbHVlID8gJycgOiAnIHEtbGF5b3V0LS1wcmV2ZW50LWZvY3VzJylcbiAgICApXG5cbiAgICBjb25zdCBzdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IHZpZXcgPSAkbGF5b3V0LnJvd3MudmFsdWUudG9wLFxuICAgICAgICBjc3MgPSB7fVxuXG4gICAgICBpZiAodmlld1swXSA9PT0gJ2wnICYmICRsYXlvdXQubGVmdC5zcGFjZSkge1xuICAgICAgICBjc3NbJHEubGFuZy5ydGwgPyAncmlnaHQnIDogJ2xlZnQnXSA9IGAkeyRsYXlvdXQubGVmdC5zaXplfXB4YFxuICAgICAgfVxuICAgICAgaWYgKHZpZXdbMl0gPT09ICdyJyAmJiAkbGF5b3V0LnJpZ2h0LnNwYWNlKSB7XG4gICAgICAgIGNzc1skcS5sYW5nLnJ0bCA/ICdsZWZ0JyA6ICdyaWdodCddID0gYCR7JGxheW91dC5yaWdodC5zaXplfXB4YFxuICAgICAgfVxuXG4gICAgICByZXR1cm4gY3NzXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIHVwZGF0ZUxheW91dChwcm9wLCB2YWwpIHtcbiAgICAgICRsYXlvdXQudXBkYXRlKCdoZWFkZXInLCBwcm9wLCB2YWwpXG4gICAgfVxuXG4gICAgdXNlRWxlbWVudFNpemUoe1xuICAgICAgZGVib3VuY2U6IDAsXG4gICAgICBvblJlc2l6ZSh7IGhlaWdodCB9KSB7XG4gICAgICAgIHVwZGF0ZUxvY2FsKHNpemUsIGhlaWdodClcbiAgICAgICAgdXBkYXRlTGF5b3V0KCdzaXplJywgaGVpZ2h0KVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBvbkZvY3VzaW4oZXZ0KSB7XG4gICAgICBpZiAocmV2ZWFsT25Gb2N1cy52YWx1ZSkgdXBkYXRlTG9jYWwocmV2ZWFsZWQsIHRydWUpXG4gICAgICBlbWl0KCdmb2N1c2luJywgZXZ0KVxuICAgIH1cblxuICAgIHdhdGNoKFxuICAgICAgKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSxcbiAgICAgIHZhbCA9PiB7XG4gICAgICAgIHVwZGF0ZUxheW91dCgnc3BhY2UnLCB2YWwpXG4gICAgICAgIHVwZGF0ZUxvY2FsKHJldmVhbGVkLCB0cnVlKVxuICAgICAgICAkbGF5b3V0LmFuaW1hdGUoKVxuICAgICAgfVxuICAgIClcblxuICAgIHdhdGNoKG9mZnNldCwgdmFsID0+IHtcbiAgICAgIHVwZGF0ZUxheW91dCgnb2Zmc2V0JywgdmFsKVxuICAgIH0pXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLnJldmVhbCxcbiAgICAgIHZhbCA9PiB7XG4gICAgICAgIGlmICghdmFsKSB1cGRhdGVMb2NhbChyZXZlYWxlZCwgcHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgIH1cbiAgICApXG5cbiAgICB3YXRjaChyZXZlYWxlZCwgdmFsID0+IHtcbiAgICAgICRsYXlvdXQuYW5pbWF0ZSgpXG4gICAgICBlbWl0KCdyZXZlYWwnLCB2YWwpXG4gICAgfSlcblxuICAgIHdhdGNoKCRsYXlvdXQuc2Nyb2xsLCBzY3JvbGwgPT4ge1xuICAgICAgaWYgKHByb3BzLnJldmVhbCkge1xuICAgICAgICB1cGRhdGVMb2NhbChcbiAgICAgICAgICByZXZlYWxlZCxcbiAgICAgICAgICBzY3JvbGwuZGlyZWN0aW9uID09PSAndXAnIHx8XG4gICAgICAgICAgICBzY3JvbGwucG9zaXRpb24gPD0gcHJvcHMucmV2ZWFsT2Zmc2V0IHx8XG4gICAgICAgICAgICBzY3JvbGwucG9zaXRpb24gLSBzY3JvbGwuaW5mbGVjdGlvblBvaW50IDwgMTAwXG4gICAgICAgIClcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgY29uc3QgaW5zdGFuY2UgPSB7fVxuXG4gICAgJGxheW91dC5pbnN0YW5jZXMuaGVhZGVyID0gaW5zdGFuY2VcbiAgICBpZiAocHJvcHMubW9kZWxWYWx1ZSkgdXBkYXRlTGF5b3V0KCdzaXplJywgc2l6ZS52YWx1ZSlcbiAgICB1cGRhdGVMYXlvdXQoJ3NwYWNlJywgcHJvcHMubW9kZWxWYWx1ZSlcbiAgICB1cGRhdGVMYXlvdXQoJ29mZnNldCcsIG9mZnNldC52YWx1ZSlcblxuICAgIG9uQmVmb3JlVW5tb3VudCgoKSA9PiB7XG4gICAgICBpZiAoJGxheW91dC5pbnN0YW5jZXMuaGVhZGVyID09PSBpbnN0YW5jZSkge1xuICAgICAgICAkbGF5b3V0Lmluc3RhbmNlcy5oZWFkZXIgPSB2b2lkIDBcbiAgICAgICAgdXBkYXRlTGF5b3V0KCdzaXplJywgMClcbiAgICAgICAgdXBkYXRlTGF5b3V0KCdvZmZzZXQnLCAwKVxuICAgICAgICB1cGRhdGVMYXlvdXQoJ3NwYWNlJywgZmFsc2UpXG4gICAgICB9XG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZCA9IGhVbmlxdWVTbG90KHNsb3RzLmRlZmF1bHQsIFtdKVxuXG4gICAgICBpZiAocHJvcHMuZWxldmF0ZWQpIHtcbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgICBjbGFzczpcbiAgICAgICAgICAgICAgJ3EtbGF5b3V0X19zaGFkb3cgYWJzb2x1dGUtZnVsbCBvdmVyZmxvdy1oaWRkZW4gbm8tcG9pbnRlci1ldmVudHMnXG4gICAgICAgICAgfSlcbiAgICAgICAgKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaChcbiAgICAgICAgJ2hlYWRlcicsXG4gICAgICAgIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogc3R5bGUudmFsdWUsXG4gICAgICAgICAgb25Gb2N1c2luXG4gICAgICAgIH0sXG4gICAgICAgIGNoaWxkXG4gICAgICApXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgUmVhY3RpdmVFZmZlY3QsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgaGFzSW5qZWN0aW9uQ29udGV4dCxcbiAgb25CZWZvcmVVbm1vdW50LFxuICBvbk1vdW50ZWQsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgdG9WYWx1ZVxufSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuXG5pbXBvcnQgeyBnZXRUYXJnZXRFbGVtZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS52bS92bS5qcydcbmltcG9ydCB7XG4gIGdldEhvcml6b250YWxTY3JvbGxQb3NpdGlvbixcbiAgZ2V0U2Nyb2xsVGFyZ2V0LFxuICBnZXRWZXJ0aWNhbFNjcm9sbFBvc2l0aW9uXG59IGZyb20gJy4uLy4uL3V0aWxzL3Njcm9sbC9zY3JvbGwuanMnXG5pbXBvcnQgeyBsaXN0ZW5PcHRzLCBub29wIH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5cbi8qXG4gKiBVc2FnZTpcbiAqICAgIGNvbnN0IHtcbiAqICAgICAgc2Nyb2xsUG9zaXRpb24sIHNjcm9sbERpcmVjdGlvbiwgc2Nyb2xsRGlyZWN0aW9uQ2hhbmdlZCxcbiAqICAgICAgc2Nyb2xsRGVsdGEsIHNjcm9sbEluZmxlY3Rpb25Qb2ludCwgcmVmcmVzaFNjcm9sbCwgc3RvcFNjcm9sbFxuICogICAgfSA9IHVzZVNjcm9sbChvcHRpb25zKVxuICpcbiAqIG9wdGlvbnMgLSBwbGFpbiBvYmplY3QsIHJlZiBvciBnZXR0ZXIgb2Y6XG4gKiAgICB0YXJnZXQgICAgICAgLSByZWYgKG9yIGdldHRlcikgb2YgYW4gRWxlbWVudCBvciBhIGNvbXBvbmVudCBpbnN0YW5jZVxuICogICAgICAgICAgICAgICAgICAgd2hvc2Ugc2Nyb2xsIGNvbnRhaW5lciBnZXRzIGF1dG8gZGV0ZWN0ZWQgKHRoZSBjbG9zZXN0XG4gKiAgICAgICAgICAgICAgICAgICBgLnNjcm9sbGAsIGAuc2Nyb2xsLXlgIG9yIGAub3ZlcmZsb3ctYXV0b2AgYW5jZXN0b3IsXG4gKiAgICAgICAgICAgICAgICAgICBlbHNlIHRoZSB3aW5kb3cpOyBkZWZhdWx0cyB0byB0aGUgcm9vdCBlbGVtZW50IG9mIHRoZVxuICogICAgICAgICAgICAgICAgICAgY3VycmVudCBjb21wb25lbnRcbiAqICAgIHNjcm9sbFRhcmdldCAtIHRoZSBzY3JvbGwgY29udGFpbmVyIGl0c2VsZiAoRWxlbWVudCwgd2luZG93LCBDU1NcbiAqICAgICAgICAgICAgICAgICAgIHNlbGVjdG9yIG9yIGNvbXBvbmVudCBpbnN0YW5jZSk7IHdpbnMgb3ZlciBgdGFyZ2V0YFxuICogICAgYXhpcyAgICAgICAgIC0gJ3ZlcnRpY2FsJyAoZGVmYXVsdCksICdob3Jpem9udGFsJyBvciAnYm90aCdcbiAqICAgIGRlYm91bmNlICAgICAtIG1zIGJldHdlZW4gdHdvIHJlcG9ydHM7IG9taXQgaXQgZm9yIGF0IG1vc3Qgb25lIHJlcG9ydFxuICogICAgICAgICAgICAgICAgICAgcGVyIGFuaW1hdGlvbiBmcmFtZSwgMCBmb3Igb25lIG9uIGV2ZXJ5IHNjcm9sbCBldmVudFxuICogICAgZGlzYWJsZWQgICAgIC0gcGF1c2UgbGlzdGVuaW5nIChkZWZhdWx0OiBmYWxzZSlcbiAqICAgIG9uU2Nyb2xsICAgICAtIGNhbGxlZCB3aXRoIHRoZSBzY3JvbGwgZGV0YWlscyBvbiBldmVyeSBjaGFuZ2VcbiAqL1xuXG5jb25zdCB7IHBhc3NpdmUgfSA9IGxpc3Rlbk9wdHNcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlU2Nyb2xsKG9wdGlvbnMpIHtcbiAgY29uc3Qgc2Nyb2xsUG9zaXRpb24gPSBzaGFsbG93UmVmKHsgdG9wOiAwLCBsZWZ0OiAwIH0pXG4gIGNvbnN0IHNjcm9sbERpcmVjdGlvbiA9IHJlZignZG93bicpXG4gIGNvbnN0IHNjcm9sbERpcmVjdGlvbkNoYW5nZWQgPSByZWYoZmFsc2UpXG4gIGNvbnN0IHNjcm9sbERlbHRhID0gc2hhbGxvd1JlZih7IHRvcDogMCwgbGVmdDogMCB9KVxuICBjb25zdCBzY3JvbGxJbmZsZWN0aW9uUG9pbnQgPSBzaGFsbG93UmVmKHsgdG9wOiAwLCBsZWZ0OiAwIH0pXG5cbiAgY29uc3Qgc3RhdGUgPSB7XG4gICAgc2Nyb2xsUG9zaXRpb24sXG4gICAgc2Nyb2xsRGlyZWN0aW9uLFxuICAgIHNjcm9sbERpcmVjdGlvbkNoYW5nZWQsXG4gICAgc2Nyb2xsRGVsdGEsXG4gICAgc2Nyb2xsSW5mbGVjdGlvblBvaW50XG4gIH1cblxuICBpZiAoX19RVUFTQVJfU1NSX1NFUlZFUl9fKSB7XG4gICAgcmV0dXJuIHsgLi4uc3RhdGUsIHJlZnJlc2hTY3JvbGw6IG5vb3AsIHN0b3BTY3JvbGw6IG5vb3AgfVxuICB9XG5cbiAgY29uc3Qgdm0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICBjb25zdCAkcSA9IHZtICE9PSBudWxsIHx8IGhhc0luamVjdGlvbkNvbnRleHQoKSA/IHVzZVF1YXNhcigpIDogdm9pZCAwXG5cbiAgbGV0IGNvbnRhaW5lciA9IG51bGwsXG4gICAgbGlzdGVuaW5nID0gZmFsc2UsXG4gICAgY2FuY2VsID0gbnVsbCxcbiAgICBheGlzID0gJ3ZlcnRpY2FsJyxcbiAgICBkZWJvdW5jZSxcbiAgICBydGwsXG4gICAgb25TY3JvbGwsXG4gICAgLy8gcGxhaW4gbWlycm9ycyBvZiB0aGUgcmVmczogbWVhc3VyZSgpIHJ1bnMgaW5zaWRlIHRoZSBlZmZlY3Qgb25cbiAgICAvLyAocmUpYXR0YWNoLCBhbmQgcmVhZGluZyB0aGUgcmVmcyB0aGVyZSB3b3VsZCBtYWtlIHRoZSBlZmZlY3QgdHJhY2tcbiAgICAvLyBpdHMgb3duIG91dHB1dFxuICAgIHRvcCA9IDAsXG4gICAgbGVmdCA9IDAsXG4gICAgZGlyID0gJ2Rvd24nLFxuICAgIGluZmxlY3Rpb24gPSB7IHRvcDogMCwgbGVmdDogMCB9XG5cbiAgZnVuY3Rpb24gY2xlYXJQZW5kaW5nKCkge1xuICAgIGlmIChjYW5jZWwgIT09IG51bGwpIHtcbiAgICAgIGNhbmNlbCgpXG4gICAgICBjYW5jZWwgPSBudWxsXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gbWVhc3VyZSgpIHtcbiAgICBjbGVhclBlbmRpbmcoKVxuXG4gICAgaWYgKGNvbnRhaW5lciA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICBjb25zdCBuZXdUb3AgPSBNYXRoLm1heCgwLCBnZXRWZXJ0aWNhbFNjcm9sbFBvc2l0aW9uKGNvbnRhaW5lcikpXG4gICAgY29uc3QgbmV3TGVmdCA9IGdldEhvcml6b250YWxTY3JvbGxQb3NpdGlvbihjb250YWluZXIpXG4gICAgY29uc3QgZGVsdGFUb3AgPSBuZXdUb3AgLSB0b3BcbiAgICBjb25zdCBkZWx0YUxlZnQgPSBuZXdMZWZ0IC0gbGVmdFxuXG4gICAgaWYgKFxuICAgICAgKGF4aXMgPT09ICd2ZXJ0aWNhbCcgJiYgZGVsdGFUb3AgPT09IDApIHx8XG4gICAgICAoYXhpcyA9PT0gJ2hvcml6b250YWwnICYmIGRlbHRhTGVmdCA9PT0gMCkgfHxcbiAgICAgIChkZWx0YVRvcCA9PT0gMCAmJiBkZWx0YUxlZnQgPT09IDApXG4gICAgKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBuZXdEaXJlY3Rpb24gPVxuICAgICAgTWF0aC5hYnMoZGVsdGFUb3ApID49IE1hdGguYWJzKGRlbHRhTGVmdClcbiAgICAgICAgPyBkZWx0YVRvcCA8IDBcbiAgICAgICAgICA/ICd1cCdcbiAgICAgICAgICA6ICdkb3duJ1xuICAgICAgICA6IGRlbHRhTGVmdCA8IDBcbiAgICAgICAgICA/ICdsZWZ0J1xuICAgICAgICAgIDogJ3JpZ2h0J1xuICAgIGNvbnN0IGNoYW5nZWQgPSBkaXIgIT09IG5ld0RpcmVjdGlvblxuICAgIGNvbnN0IG5ld1Bvc2l0aW9uID0geyB0b3A6IG5ld1RvcCwgbGVmdDogbmV3TGVmdCB9XG4gICAgY29uc3QgbmV3RGVsdGEgPSB7IHRvcDogZGVsdGFUb3AsIGxlZnQ6IGRlbHRhTGVmdCB9XG5cbiAgICB0b3AgPSBuZXdUb3BcbiAgICBsZWZ0ID0gbmV3TGVmdFxuXG4gICAgc2Nyb2xsUG9zaXRpb24udmFsdWUgPSBuZXdQb3NpdGlvblxuICAgIHNjcm9sbERlbHRhLnZhbHVlID0gbmV3RGVsdGFcbiAgICBzY3JvbGxEaXJlY3Rpb25DaGFuZ2VkLnZhbHVlID0gY2hhbmdlZFxuXG4gICAgaWYgKGNoYW5nZWQpIHtcbiAgICAgIGRpciA9IG5ld0RpcmVjdGlvblxuICAgICAgaW5mbGVjdGlvbiA9IG5ld1Bvc2l0aW9uXG4gICAgICBzY3JvbGxEaXJlY3Rpb24udmFsdWUgPSBuZXdEaXJlY3Rpb25cbiAgICAgIHNjcm9sbEluZmxlY3Rpb25Qb2ludC52YWx1ZSA9IG5ld1Bvc2l0aW9uXG4gICAgfVxuXG4gICAgb25TY3JvbGw/Lih7XG4gICAgICBwb3NpdGlvbjogbmV3UG9zaXRpb24sXG4gICAgICBkaXJlY3Rpb246IG5ld0RpcmVjdGlvbixcbiAgICAgIGRpcmVjdGlvbkNoYW5nZWQ6IGNoYW5nZWQsXG4gICAgICBkZWx0YTogbmV3RGVsdGEsXG4gICAgICBpbmZsZWN0aW9uUG9pbnQ6IGluZmxlY3Rpb25cbiAgICB9KVxuICB9XG5cbiAgLy8gYXQgbW9zdCBvbmUgbWVhc3VyZW1lbnQgcGVyIGRlYm91bmNlIHdpbmRvdyAob3IgcGVyIGZyYW1lKVxuICBmdW5jdGlvbiBzY2hlZHVsZSgpIHtcbiAgICBpZiAoZGVib3VuY2UgPT09IDApIHtcbiAgICAgIG1lYXN1cmUoKVxuICAgIH0gZWxzZSBpZiAoY2FuY2VsID09PSBudWxsKSB7XG4gICAgICBpZiAoZGVib3VuY2UgPT09IHZvaWQgMCkge1xuICAgICAgICBjb25zdCBpZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZShtZWFzdXJlKVxuICAgICAgICBjYW5jZWwgPSAoKSA9PiB7XG4gICAgICAgICAgY2FuY2VsQW5pbWF0aW9uRnJhbWUoaWQpXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGlkID0gc2V0VGltZW91dChtZWFzdXJlLCBkZWJvdW5jZSlcbiAgICAgICAgY2FuY2VsID0gKCkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dChpZClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHJlbGVhc2UoKSB7XG4gICAgY2xlYXJQZW5kaW5nKClcblxuICAgIGlmIChsaXN0ZW5pbmcpIHtcbiAgICAgIGNvbnRhaW5lci5yZW1vdmVFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBzY2hlZHVsZSwgcGFzc2l2ZSlcbiAgICAgIGxpc3RlbmluZyA9IGZhbHNlXG4gICAgfVxuICB9XG5cbiAgLy8gYSByYXcgZWZmZWN0IHdpdGggYSBzeW5jIHNjaGVkdWxlciBjb3N0cyBhIGZyYWN0aW9uIG9mIHdhdGNoKCk7XG4gIC8vIGl0IHRyYWNrcyB3aGF0ZXZlciB0aGUgb3B0aW9ucyAoYW5kIHRoZSB0YXJnZXQgcmVmcykgcmVhZFxuICBjb25zdCBlZmZlY3QgPSBuZXcgUmVhY3RpdmVFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG9wdHMgPSB0b1ZhbHVlKG9wdGlvbnMpID8/IHt9XG4gICAgY29uc3QgZXhwbGljaXQgPSB0b1ZhbHVlKG9wdHMuc2Nyb2xsVGFyZ2V0KVxuICAgIGNvbnN0IGFuY2hvciA9IGdldFRhcmdldEVsZW1lbnQob3B0cy50YXJnZXQsIHZtKVxuICAgIGNvbnN0IG5ld0NvbnRhaW5lciA9XG4gICAgICBleHBsaWNpdCAhPT0gdm9pZCAwICYmIGV4cGxpY2l0ICE9PSBudWxsXG4gICAgICAgID8gZ2V0U2Nyb2xsVGFyZ2V0KGFuY2hvciwgZXhwbGljaXQpXG4gICAgICAgIDogYW5jaG9yICE9PSBudWxsXG4gICAgICAgICAgPyBnZXRTY3JvbGxUYXJnZXQoYW5jaG9yKVxuICAgICAgICAgIDogbnVsbFxuXG4gICAgYXhpcyA9IG9wdHMuYXhpcyA/PyAndmVydGljYWwnXG4gICAgZGVib3VuY2UgPVxuICAgICAgb3B0cy5kZWJvdW5jZSA9PT0gdm9pZCAwIHx8IG9wdHMuZGVib3VuY2UgPT09IG51bGxcbiAgICAgICAgPyB2b2lkIDBcbiAgICAgICAgOiBOdW1iZXIob3B0cy5kZWJvdW5jZSkgfHwgMFxuICAgIG9uU2Nyb2xsID0gb3B0cy5vblNjcm9sbFxuXG4gICAgaWYgKG5ld0NvbnRhaW5lciAhPT0gY29udGFpbmVyKSB7XG4gICAgICByZWxlYXNlKClcbiAgICAgIGNvbnRhaW5lciA9IG5ld0NvbnRhaW5lclxuXG4gICAgICAvLyBhbm90aGVyIGNvbnRhaW5lciBzdGFydHMgZnJvbSBzY3JhdGNoXG4gICAgICBpZiAodG9wICE9PSAwIHx8IGxlZnQgIT09IDApIHtcbiAgICAgICAgdG9wID0gbGVmdCA9IDBcbiAgICAgICAgc2Nyb2xsUG9zaXRpb24udmFsdWUgPSB7IHRvcCwgbGVmdCB9XG4gICAgICAgIHNjcm9sbERlbHRhLnZhbHVlID0geyB0b3AsIGxlZnQgfVxuICAgICAgfVxuICAgICAgaWYgKGRpciAhPT0gJ2Rvd24nKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgICBzY3JvbGxEaXJlY3Rpb24udmFsdWUgPSBkaXJcbiAgICAgIH1cbiAgICAgIGlmIChzY3JvbGxEaXJlY3Rpb25DaGFuZ2VkLnZhbHVlKSB7XG4gICAgICAgIHNjcm9sbERpcmVjdGlvbkNoYW5nZWQudmFsdWUgPSBmYWxzZVxuICAgICAgfVxuICAgICAgaWYgKGluZmxlY3Rpb24udG9wICE9PSAwIHx8IGluZmxlY3Rpb24ubGVmdCAhPT0gMCkge1xuICAgICAgICBpbmZsZWN0aW9uID0geyB0b3A6IDAsIGxlZnQ6IDAgfVxuICAgICAgICBzY3JvbGxJbmZsZWN0aW9uUG9pbnQudmFsdWUgPSBpbmZsZWN0aW9uXG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gdGhlIGhvcml6b250YWwgcG9zaXRpb24gaXMgbWlycm9yZWQgaW4gUlRMXG4gICAgY29uc3QgbmV3UnRsID0gJHE/LmxhbmcucnRsID09PSB0cnVlXG4gICAgY29uc3QgcnRsQ2hhbmdlZCA9IHJ0bCAhPT0gdm9pZCAwICYmIHJ0bCAhPT0gbmV3UnRsXG4gICAgcnRsID0gbmV3UnRsXG5cbiAgICBpZiAob3B0cy5kaXNhYmxlZCA9PT0gdHJ1ZSB8fCBjb250YWluZXIgPT09IG51bGwpIHtcbiAgICAgIHJlbGVhc2UoKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKCFsaXN0ZW5pbmcpIHtcbiAgICAgIGNvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBzY2hlZHVsZSwgcGFzc2l2ZSlcbiAgICAgIGxpc3RlbmluZyA9IHRydWVcbiAgICAgIG1lYXN1cmUoKVxuICAgIH0gZWxzZSBpZiAocnRsQ2hhbmdlZCkge1xuICAgICAgbWVhc3VyZSgpXG4gICAgfVxuICB9KVxuXG4gIGVmZmVjdC5zY2hlZHVsZXIgPSAoKSA9PiB7XG4gICAgZWZmZWN0LnJ1bigpXG4gIH1cblxuICBpZiAodm0gIT09IG51bGwpIHtcbiAgICAvLyBmaXJzdCBydW4gb25jZSB0aGUgdGVtcGxhdGUgcmVmcyBhbmQgdGhlIHJvb3QgZWxlbWVudCBleGlzdFxuICAgIG9uTW91bnRlZCgoKSA9PiB7XG4gICAgICBlZmZlY3QucnVuKClcbiAgICB9KVxuICAgIG9uQmVmb3JlVW5tb3VudChyZWxlYXNlKVxuICB9IGVsc2Uge1xuICAgIGVmZmVjdC5ydW4oKVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICAuLi5zdGF0ZSxcblxuICAgIC8vIG1lYXN1cmVzIHJpZ2h0IGF3YXksIHNraXBwaW5nIHRoZSBkZWJvdW5jZVxuICAgIHJlZnJlc2hTY3JvbGw6IG1lYXN1cmUsXG5cbiAgICBzdG9wU2Nyb2xsKCkge1xuICAgICAgcmVsZWFzZSgpXG4gICAgICBjb250YWluZXIgPSBudWxsXG4gICAgICBlZmZlY3Quc3RvcCgpXG4gICAgfVxuICB9XG59XG4iLCJpbXBvcnQgeyBoLCB3aXRoRGlyZWN0aXZlcyB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuXG4vKipcbiAqIFdlIGFyZSB1c2luZyBhIHN1Yi1jb21wb25lbnQgdG8gYXZvaWQgdW5uZWNlc3NhcnkgcmUtcmVuZGVyc1xuICogb2YgdGhlIFFTY3JvbGxBcmVhIGNvbnRlbnQgd2hlbiB0aGUgc2Nyb2xsYmFycyBhcmUgaW50ZXJhY3RlZCB3aXRoLlxuICovXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIHByb3BzOiBbJ3N0b3JlJywgJ2JhclN0eWxlJywgJ3ZlcnRpY2FsQmFyU3R5bGUnLCAnaG9yaXpvbnRhbEJhclN0eWxlJ10sXG5cbiAgc2V0dXAocHJvcHMpIHtcbiAgICByZXR1cm4gKCkgPT4gW1xuICAgICAgaCgnZGl2Jywge1xuICAgICAgICBjbGFzczogcHJvcHMuc3RvcmUuc2Nyb2xsLnZlcnRpY2FsLmJhckNsYXNzLnZhbHVlLFxuICAgICAgICBzdHlsZTogW3Byb3BzLmJhclN0eWxlLCBwcm9wcy52ZXJ0aWNhbEJhclN0eWxlXSxcbiAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ3RydWUnLFxuICAgICAgICBvbk1vdXNlZG93bjogcHJvcHMuc3RvcmUub25WZXJ0aWNhbE1vdXNlZG93blxuICAgICAgfSksXG5cbiAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgY2xhc3M6IHByb3BzLnN0b3JlLnNjcm9sbC5ob3Jpem9udGFsLmJhckNsYXNzLnZhbHVlLFxuICAgICAgICBzdHlsZTogW3Byb3BzLmJhclN0eWxlLCBwcm9wcy5ob3Jpem9udGFsQmFyU3R5bGVdLFxuICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgIG9uTW91c2Vkb3duOiBwcm9wcy5zdG9yZS5vbkhvcml6b250YWxNb3VzZWRvd25cbiAgICAgIH0pLFxuXG4gICAgICB3aXRoRGlyZWN0aXZlcyhcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIHJlZjogcHJvcHMuc3RvcmUuc2Nyb2xsLnZlcnRpY2FsLnJlZixcbiAgICAgICAgICBjbGFzczogcHJvcHMuc3RvcmUuc2Nyb2xsLnZlcnRpY2FsLnRodW1iQ2xhc3MudmFsdWUsXG4gICAgICAgICAgc3R5bGU6IHByb3BzLnN0b3JlLnNjcm9sbC52ZXJ0aWNhbC5zdHlsZS52YWx1ZSxcbiAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZSdcbiAgICAgICAgfSksXG4gICAgICAgIHByb3BzLnN0b3JlLnRodW1iVmVydERpclxuICAgICAgKSxcblxuICAgICAgd2l0aERpcmVjdGl2ZXMoXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICByZWY6IHByb3BzLnN0b3JlLnNjcm9sbC5ob3Jpem9udGFsLnJlZixcbiAgICAgICAgICBjbGFzczogcHJvcHMuc3RvcmUuc2Nyb2xsLmhvcml6b250YWwudGh1bWJDbGFzcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogcHJvcHMuc3RvcmUuc2Nyb2xsLmhvcml6b250YWwuc3R5bGUudmFsdWUsXG4gICAgICAgICAgJ2FyaWEtaGlkZGVuJzogJ3RydWUnXG4gICAgICAgIH0pLFxuICAgICAgICBwcm9wcy5zdG9yZS50aHVtYkhvcml6RGlyXG4gICAgICApXG4gICAgXVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgY29tcHV0ZWQsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgaCxcbiAgb25BY3RpdmF0ZWQsXG4gIG9uQmVmb3JlVW5tb3VudCxcbiAgb25EZWFjdGl2YXRlZCxcbiAgcmVmLFxuICBzaGFsbG93UmVmLFxuICB3YXRjaFxufSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VFbGVtZW50U2l6ZSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtZWxlbWVudC1zaXplL3VzZS1lbGVtZW50LXNpemUuanMnXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcbmltcG9ydCB1c2VTY3JvbGwgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXNjcm9sbC91c2Utc2Nyb2xsLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5cbmltcG9ydCBTY3JvbGxBcmVhQ29udHJvbHMgZnJvbSAnLi9TY3JvbGxBcmVhQ29udHJvbHMuanMnXG5cbmltcG9ydCBUb3VjaFBhbiBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL3RvdWNoLXBhbi9Ub3VjaFBhbi5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgYmV0d2VlbiB9IGZyb20gJy4uLy4uL3V0aWxzL2Zvcm1hdC9mb3JtYXQuanMnXG5pbXBvcnQge1xuICBzZXRIb3Jpem9udGFsU2Nyb2xsUG9zaXRpb24sXG4gIHNldFZlcnRpY2FsU2Nyb2xsUG9zaXRpb25cbn0gZnJvbSAnLi4vLi4vdXRpbHMvc2Nyb2xsL3Njcm9sbC5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IGRlYm91bmNlIGZyb20gJy4uLy4uL3V0aWxzL2RlYm91bmNlL2RlYm91bmNlLmpzJ1xuXG5jb25zdCBheGlzTGlzdCA9IFsndmVydGljYWwnLCAnaG9yaXpvbnRhbCddXG5jb25zdCBkaXJQcm9wcyA9IHtcbiAgdmVydGljYWw6IHsgb2Zmc2V0OiAnb2Zmc2V0WScsIHNjcm9sbDogJ3Njcm9sbFRvcCcsIGRpcjogJ2Rvd24nLCBkaXN0OiAneScgfSxcbiAgaG9yaXpvbnRhbDoge1xuICAgIG9mZnNldDogJ29mZnNldFgnLFxuICAgIHNjcm9sbDogJ3Njcm9sbExlZnQnLFxuICAgIGRpcjogJ3JpZ2h0JyxcbiAgICBkaXN0OiAneCdcbiAgfVxufVxuY29uc3QgcGFuT3B0cyA9IHtcbiAgcHJldmVudDogdHJ1ZSxcbiAgbW91c2U6IHRydWUsXG4gIG1vdXNlQWxsRGlyOiB0cnVlXG59XG5cbmNvbnN0IGdldE1pblRodW1iU2l6ZSA9IHNpemUgPT4gKHNpemUgPj0gMjUwID8gNTAgOiBNYXRoLmNlaWwoc2l6ZSAvIDUpKVxuXG4vLyBjb252ZXJ0cyBiZXR3ZWVuIGxvZ2ljYWwgYW5kIG5hdGl2ZSBob3Jpem9udGFsIHNjcm9sbCBwb3NpdGlvbnNcbi8vIChpbiBSVEwgdGhlIHR3byBhcmUgbmVnYXRlZCBtaXJyb3JzIG9mIGVhY2ggb3RoZXIpXG5jb25zdCBnZXRIb3Jpem9udGFsUG9zaXRpb24gPSAocG9zaXRpb24sIHJ0bCkgPT4gKHJ0bCA/IC1wb3NpdGlvbiA6IHBvc2l0aW9uKVxuXG5mdW5jdGlvbiBpc1ZhbGlkQXhpcyhheGlzLCBtZXRob2ROYW1lKSB7XG4gIGlmIChheGlzTGlzdC5pbmNsdWRlcyhheGlzKSkgcmV0dXJuIHRydWVcblxuICBjb25zb2xlLmVycm9yKFxuICAgIGBbUVNjcm9sbEFyZWFdOiB3cm9uZyBmaXJzdCBwYXJhbSBvZiAke21ldGhvZE5hbWV9ICh2ZXJ0aWNhbC9ob3Jpem9udGFsKWBcbiAgKVxuICByZXR1cm4gZmFsc2Vcbn1cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNjcm9sbEFyZWEnLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRGFya1Byb3BzLFxuXG4gICAgdGh1bWJTdHlsZTogT2JqZWN0LFxuICAgIHZlcnRpY2FsVGh1bWJTdHlsZTogT2JqZWN0LFxuICAgIGhvcml6b250YWxUaHVtYlN0eWxlOiBPYmplY3QsXG5cbiAgICBiYXJTdHlsZTogW0FycmF5LCBTdHJpbmcsIE9iamVjdF0sXG4gICAgdmVydGljYWxCYXJTdHlsZTogW0FycmF5LCBTdHJpbmcsIE9iamVjdF0sXG4gICAgaG9yaXpvbnRhbEJhclN0eWxlOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XSxcblxuICAgIHZlcnRpY2FsT2Zmc2V0OiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIGRlZmF1bHQ6ICgpID0+IFswLCAwXVxuICAgIH0sXG4gICAgaG9yaXpvbnRhbE9mZnNldDoge1xuICAgICAgdHlwZTogQXJyYXksXG4gICAgICBkZWZhdWx0OiAoKSA9PiBbMCwgMF1cbiAgICB9LFxuXG4gICAgY29udGVudFN0eWxlOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XSxcbiAgICBjb250ZW50QWN0aXZlU3R5bGU6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuXG4gICAgZGVsYXk6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiAxMDAwXG4gICAgfSxcblxuICAgIHZpc2libGU6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiBudWxsXG4gICAgfSxcblxuICAgIHRhYmluZGV4OiBbU3RyaW5nLCBOdW1iZXJdLFxuXG4gICAgb25TY3JvbGw6IEZ1bmN0aW9uXG4gIH0sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIC8vIHN0YXRlIG1hbmFnZW1lbnRcbiAgICBjb25zdCB0ZW1wU2hvd2luZyA9IHJlZihmYWxzZSlcbiAgICBjb25zdCBwYW5uaW5nID0gcmVmKGZhbHNlKVxuICAgIGNvbnN0IGhvdmVyID0gcmVmKGZhbHNlKVxuXG4gICAgLy8gb3RoZXIuLi5cbiAgICBjb25zdCBjb250YWluZXIgPSB7XG4gICAgICB2ZXJ0aWNhbDogcmVmKDApLFxuICAgICAgaG9yaXpvbnRhbDogcmVmKDApXG4gICAgfVxuXG4gICAgY29uc3Qgc2Nyb2xsID0ge1xuICAgICAgdmVydGljYWw6IHtcbiAgICAgICAgcmVmOiBzaGFsbG93UmVmKG51bGwpLFxuICAgICAgICBwb3NpdGlvbjogcmVmKDApLFxuICAgICAgICBzaXplOiByZWYoMClcbiAgICAgIH0sXG5cbiAgICAgIGhvcml6b250YWw6IHtcbiAgICAgICAgcmVmOiBzaGFsbG93UmVmKG51bGwpLFxuICAgICAgICBwb3NpdGlvbjogcmVmKDApLFxuICAgICAgICBzaXplOiByZWYoMClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB7IHByb3h5IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICAgIGNvbnN0IGlzRGFyayA9IHVzZURhcmsocHJvcHMsICRxKVxuXG4gICAgbGV0IHRpbWVyID0gbnVsbCxcbiAgICAgIHBhblJlZlBvc1xuXG4gICAgY29uc3QgdGFyZ2V0UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IGNvbnRlbnRSZWYgPSBzaGFsbG93UmVmKG51bGwpXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PiAncS1zY3JvbGxhcmVhJyArIChpc0RhcmsoKSA/ICcgcS1zY3JvbGxhcmVhLS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIE9iamVjdC5hc3NpZ24oY29udGFpbmVyLCB7XG4gICAgICB2ZXJ0aWNhbElubmVyOiBjb21wdXRlZChcbiAgICAgICAgKCkgPT5cbiAgICAgICAgICBjb250YWluZXIudmVydGljYWwudmFsdWUgLVxuICAgICAgICAgIHByb3BzLnZlcnRpY2FsT2Zmc2V0WzBdIC1cbiAgICAgICAgICBwcm9wcy52ZXJ0aWNhbE9mZnNldFsxXVxuICAgICAgKSxcblxuICAgICAgaG9yaXpvbnRhbElubmVyOiBjb21wdXRlZChcbiAgICAgICAgKCkgPT5cbiAgICAgICAgICBjb250YWluZXIuaG9yaXpvbnRhbC52YWx1ZSAtXG4gICAgICAgICAgcHJvcHMuaG9yaXpvbnRhbE9mZnNldFswXSAtXG4gICAgICAgICAgcHJvcHMuaG9yaXpvbnRhbE9mZnNldFsxXVxuICAgICAgKVxuICAgIH0pXG5cbiAgICBzY3JvbGwudmVydGljYWwucGVyY2VudGFnZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGRpZmYgPSBzY3JvbGwudmVydGljYWwuc2l6ZS52YWx1ZSAtIGNvbnRhaW5lci52ZXJ0aWNhbC52YWx1ZVxuICAgICAgaWYgKGRpZmYgPD0gMCkge1xuICAgICAgICByZXR1cm4gMFxuICAgICAgfVxuICAgICAgY29uc3QgcCA9IGJldHdlZW4oc2Nyb2xsLnZlcnRpY2FsLnBvc2l0aW9uLnZhbHVlIC8gZGlmZiwgMCwgMSlcbiAgICAgIHJldHVybiBNYXRoLnJvdW5kKHAgKiAxMF8wMDApIC8gMTBfMDAwXG4gICAgfSlcbiAgICBzY3JvbGwudmVydGljYWwudGh1bWJIaWRkZW4gPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICghKHByb3BzLnZpc2libGUgPT09IG51bGwgPyBob3Zlci52YWx1ZSA6IHByb3BzLnZpc2libGUpICYmXG4gICAgICAgICAgIXRlbXBTaG93aW5nLnZhbHVlICYmXG4gICAgICAgICAgIXBhbm5pbmcudmFsdWUpIHx8XG4gICAgICAgIHNjcm9sbC52ZXJ0aWNhbC5zaXplLnZhbHVlIDw9IGNvbnRhaW5lci52ZXJ0aWNhbC52YWx1ZSArIDFcbiAgICApXG4gICAgc2Nyb2xsLnZlcnRpY2FsLnRodW1iU3RhcnQgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgIHByb3BzLnZlcnRpY2FsT2Zmc2V0WzBdICtcbiAgICAgICAgc2Nyb2xsLnZlcnRpY2FsLnBlcmNlbnRhZ2UudmFsdWUgKlxuICAgICAgICAgIChjb250YWluZXIudmVydGljYWxJbm5lci52YWx1ZSAtIHNjcm9sbC52ZXJ0aWNhbC50aHVtYlNpemUudmFsdWUpXG4gICAgKVxuICAgIHNjcm9sbC52ZXJ0aWNhbC50aHVtYlNpemUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgTWF0aC5yb3VuZChcbiAgICAgICAgYmV0d2VlbihcbiAgICAgICAgICAoY29udGFpbmVyLnZlcnRpY2FsSW5uZXIudmFsdWUgKiBjb250YWluZXIudmVydGljYWxJbm5lci52YWx1ZSkgL1xuICAgICAgICAgICAgc2Nyb2xsLnZlcnRpY2FsLnNpemUudmFsdWUsXG4gICAgICAgICAgZ2V0TWluVGh1bWJTaXplKGNvbnRhaW5lci52ZXJ0aWNhbElubmVyLnZhbHVlKSxcbiAgICAgICAgICBjb250YWluZXIudmVydGljYWxJbm5lci52YWx1ZVxuICAgICAgICApXG4gICAgICApXG4gICAgKVxuICAgIHNjcm9sbC52ZXJ0aWNhbC5zdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICAuLi5wcm9wcy50aHVtYlN0eWxlLFxuICAgICAgLi4ucHJvcHMudmVydGljYWxUaHVtYlN0eWxlLFxuICAgICAgdG9wOiBgJHtzY3JvbGwudmVydGljYWwudGh1bWJTdGFydC52YWx1ZX1weGAsXG4gICAgICBoZWlnaHQ6IGAke3Njcm9sbC52ZXJ0aWNhbC50aHVtYlNpemUudmFsdWV9cHhgLFxuICAgICAgWyRxLmxhbmcucnRsID8gJ2xlZnQnIDogJ3JpZ2h0J106XG4gICAgICAgIGAke3Byb3BzLmhvcml6b250YWxPZmZzZXRbJHEubGFuZy5ydGwgPyAwIDogMV19cHhgXG4gICAgfSkpXG4gICAgc2Nyb2xsLnZlcnRpY2FsLnRodW1iQ2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLXNjcm9sbGFyZWFfX3RodW1iIHEtc2Nyb2xsYXJlYV9fdGh1bWItLXYgYWJzb2x1dGUtcmlnaHQnICtcbiAgICAgICAgKHNjcm9sbC52ZXJ0aWNhbC50aHVtYkhpZGRlbi52YWx1ZVxuICAgICAgICAgID8gJyBxLXNjcm9sbGFyZWFfX3RodW1iLS1pbnZpc2libGUnXG4gICAgICAgICAgOiAnJylcbiAgICApXG4gICAgc2Nyb2xsLnZlcnRpY2FsLmJhckNsYXNzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1zY3JvbGxhcmVhX19iYXIgcS1zY3JvbGxhcmVhX19iYXItLXYgYWJzb2x1dGUtcmlnaHQnICtcbiAgICAgICAgKHNjcm9sbC52ZXJ0aWNhbC50aHVtYkhpZGRlbi52YWx1ZVxuICAgICAgICAgID8gJyBxLXNjcm9sbGFyZWFfX2Jhci0taW52aXNpYmxlJ1xuICAgICAgICAgIDogJycpXG4gICAgKVxuXG4gICAgc2Nyb2xsLmhvcml6b250YWwucGVyY2VudGFnZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGRpZmYgPSBzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlIC0gY29udGFpbmVyLmhvcml6b250YWwudmFsdWVcbiAgICAgIGlmIChkaWZmIDw9IDApIHtcbiAgICAgICAgcmV0dXJuIDBcbiAgICAgIH1cbiAgICAgIGNvbnN0IHAgPSBiZXR3ZWVuKFxuICAgICAgICBnZXRIb3Jpem9udGFsUG9zaXRpb24oc2Nyb2xsLmhvcml6b250YWwucG9zaXRpb24udmFsdWUsICRxLmxhbmcucnRsKSAvXG4gICAgICAgICAgZGlmZixcbiAgICAgICAgMCxcbiAgICAgICAgMVxuICAgICAgKVxuICAgICAgcmV0dXJuIE1hdGgucm91bmQocCAqIDEwXzAwMCkgLyAxMF8wMDBcbiAgICB9KVxuICAgIHNjcm9sbC5ob3Jpem9udGFsLnRodW1iSGlkZGVuID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAoIShwcm9wcy52aXNpYmxlID09PSBudWxsID8gaG92ZXIudmFsdWUgOiBwcm9wcy52aXNpYmxlKSAmJlxuICAgICAgICAgICF0ZW1wU2hvd2luZy52YWx1ZSAmJlxuICAgICAgICAgICFwYW5uaW5nLnZhbHVlKSB8fFxuICAgICAgICBzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlIDw9IGNvbnRhaW5lci5ob3Jpem9udGFsLnZhbHVlICsgMVxuICAgIClcbiAgICBzY3JvbGwuaG9yaXpvbnRhbC50aHVtYlN0YXJ0ID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICBwcm9wcy5ob3Jpem9udGFsT2Zmc2V0WyRxLmxhbmcucnRsID8gMSA6IDBdICtcbiAgICAgICAgc2Nyb2xsLmhvcml6b250YWwucGVyY2VudGFnZS52YWx1ZSAqXG4gICAgICAgICAgKGNvbnRhaW5lci5ob3Jpem9udGFsSW5uZXIudmFsdWUgLSBzY3JvbGwuaG9yaXpvbnRhbC50aHVtYlNpemUudmFsdWUpXG4gICAgKVxuICAgIHNjcm9sbC5ob3Jpem9udGFsLnRodW1iU2l6ZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBNYXRoLnJvdW5kKFxuICAgICAgICBiZXR3ZWVuKFxuICAgICAgICAgIChjb250YWluZXIuaG9yaXpvbnRhbElubmVyLnZhbHVlICogY29udGFpbmVyLmhvcml6b250YWxJbm5lci52YWx1ZSkgL1xuICAgICAgICAgICAgc2Nyb2xsLmhvcml6b250YWwuc2l6ZS52YWx1ZSxcbiAgICAgICAgICBnZXRNaW5UaHVtYlNpemUoY29udGFpbmVyLmhvcml6b250YWxJbm5lci52YWx1ZSksXG4gICAgICAgICAgY29udGFpbmVyLmhvcml6b250YWxJbm5lci52YWx1ZVxuICAgICAgICApXG4gICAgICApXG4gICAgKVxuICAgIHNjcm9sbC5ob3Jpem9udGFsLnN0eWxlID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIC4uLnByb3BzLnRodW1iU3R5bGUsXG4gICAgICAuLi5wcm9wcy5ob3Jpem9udGFsVGh1bWJTdHlsZSxcbiAgICAgIFskcS5sYW5nLnJ0bCA/ICdyaWdodCcgOiAnbGVmdCddOlxuICAgICAgICBgJHtzY3JvbGwuaG9yaXpvbnRhbC50aHVtYlN0YXJ0LnZhbHVlfXB4YCxcbiAgICAgIHdpZHRoOiBgJHtzY3JvbGwuaG9yaXpvbnRhbC50aHVtYlNpemUudmFsdWV9cHhgLFxuICAgICAgYm90dG9tOiBgJHtwcm9wcy52ZXJ0aWNhbE9mZnNldFsxXX1weGBcbiAgICB9KSlcbiAgICBzY3JvbGwuaG9yaXpvbnRhbC50aHVtYkNsYXNzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1zY3JvbGxhcmVhX190aHVtYiBxLXNjcm9sbGFyZWFfX3RodW1iLS1oIGFic29sdXRlLWJvdHRvbScgK1xuICAgICAgICAoc2Nyb2xsLmhvcml6b250YWwudGh1bWJIaWRkZW4udmFsdWVcbiAgICAgICAgICA/ICcgcS1zY3JvbGxhcmVhX190aHVtYi0taW52aXNpYmxlJ1xuICAgICAgICAgIDogJycpXG4gICAgKVxuICAgIHNjcm9sbC5ob3Jpem9udGFsLmJhckNsYXNzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1zY3JvbGxhcmVhX19iYXIgcS1zY3JvbGxhcmVhX19iYXItLWggYWJzb2x1dGUtYm90dG9tJyArXG4gICAgICAgIChzY3JvbGwuaG9yaXpvbnRhbC50aHVtYkhpZGRlbi52YWx1ZVxuICAgICAgICAgID8gJyBxLXNjcm9sbGFyZWFfX2Jhci0taW52aXNpYmxlJ1xuICAgICAgICAgIDogJycpXG4gICAgKVxuXG4gICAgLy8gYSBzY3JvbGxhYmxlIHJlZ2lvbiBtdXN0IGJlIGtleWJvYXJkLW9wZXJhYmxlIChXQ0FHIDIuMS4xKSwgYnV0IGEgdGFiXG4gICAgLy8gc3RvcCBvbiBhIHJlZ2lvbiB3aXRoIG5vdGhpbmcgdG8gc2Nyb2xsIGlzIG9ubHkgbm9pc2UuIFRoZSByZW5kZXIgYWxzb1xuICAgIC8vIHJlLXJ1bnMgb24gaG92ZXIgKG1haW5TdHlsZSAtPiB0aHVtYkhpZGRlbiksIHNvIHRoaXMgc3RheXMgYSBjb21wdXRlZDpcbiAgICAvLyB0aGUgb3ZlcmZsb3cgc3RhdGUgb25seSBldmVyIGNoYW5nZXMgd2hlbiBvbmUgb2YgdGhlIHNpemVzIGRvZXMuXG4gICAgY29uc3QgdGFiaW5kZXggPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMudGFiaW5kZXggIT09IHZvaWQgMFxuICAgICAgICA/IHByb3BzLnRhYmluZGV4XG4gICAgICAgIDogc2Nyb2xsLnZlcnRpY2FsLnNpemUudmFsdWUgPiBjb250YWluZXIudmVydGljYWwudmFsdWUgKyAxIHx8XG4gICAgICAgICAgICBzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlID4gY29udGFpbmVyLmhvcml6b250YWwudmFsdWUgKyAxXG4gICAgICAgICAgPyAwXG4gICAgICAgICAgOiB2b2lkIDBcbiAgICApXG5cbiAgICBjb25zdCBtYWluU3R5bGUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgc2Nyb2xsLnZlcnRpY2FsLnRodW1iSGlkZGVuLnZhbHVlICYmIHNjcm9sbC5ob3Jpem9udGFsLnRodW1iSGlkZGVuLnZhbHVlXG4gICAgICAgID8gcHJvcHMuY29udGVudFN0eWxlXG4gICAgICAgIDogcHJvcHMuY29udGVudEFjdGl2ZVN0eWxlXG4gICAgKVxuXG4gICAgLy8gc3BlbGxlZCBvdXQgKG5vdCBidWlsdCBieSBjb25jYXRlbmF0aW5nIHRoZSBheGlzKSBvbiB0d28gY291bnRzOiB0aGVzZVxuICAgIC8vIDEwIGtleXMgYXJlIHB1YmxpYyBBUEksIHNvIHRoZXkgc2hvdWxkIGJlIGdyZXBwYWJsZSBpbiB0aGUgY29tcG9uZW50XG4gICAgLy8gdGhhdCBwcm9kdWNlcyB0aGVtOyBhbmQgYSBzdGF0aWMta2V5IGxpdGVyYWwgaXMgb25lIGFsbG9jYXRpb24gd2l0aCBhXG4gICAgLy8gY2FjaGVkIHNoYXBlLCBhZ2FpbnN0IDEwIHN0cmluZyBpbnRlcm5hbGl6YXRpb25zIHBlciBzY3JvbGwgZXZlbnRcbiAgICBmdW5jdGlvbiBnZXRTY3JvbGwoKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB2ZXJ0aWNhbFBvc2l0aW9uOiBzY3JvbGwudmVydGljYWwucG9zaXRpb24udmFsdWUsXG4gICAgICAgIHZlcnRpY2FsUGVyY2VudGFnZTogc2Nyb2xsLnZlcnRpY2FsLnBlcmNlbnRhZ2UudmFsdWUsXG4gICAgICAgIHZlcnRpY2FsU2l6ZTogc2Nyb2xsLnZlcnRpY2FsLnNpemUudmFsdWUsXG4gICAgICAgIHZlcnRpY2FsQ29udGFpbmVyU2l6ZTogY29udGFpbmVyLnZlcnRpY2FsLnZhbHVlLFxuICAgICAgICB2ZXJ0aWNhbENvbnRhaW5lcklubmVyU2l6ZTogY29udGFpbmVyLnZlcnRpY2FsSW5uZXIudmFsdWUsXG5cbiAgICAgICAgaG9yaXpvbnRhbFBvc2l0aW9uOiBzY3JvbGwuaG9yaXpvbnRhbC5wb3NpdGlvbi52YWx1ZSxcbiAgICAgICAgaG9yaXpvbnRhbFBlcmNlbnRhZ2U6IHNjcm9sbC5ob3Jpem9udGFsLnBlcmNlbnRhZ2UudmFsdWUsXG4gICAgICAgIGhvcml6b250YWxTaXplOiBzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlLFxuICAgICAgICBob3Jpem9udGFsQ29udGFpbmVyU2l6ZTogY29udGFpbmVyLmhvcml6b250YWwudmFsdWUsXG4gICAgICAgIGhvcml6b250YWxDb250YWluZXJJbm5lclNpemU6IGNvbnRhaW5lci5ob3Jpem9udGFsSW5uZXIudmFsdWVcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyB3ZSBoYXZlIGxvdHMgb2YgbGlzdGVuZXJzLCBzb1xuICAgIC8vIGVuc3VyZSB3ZSdyZSBub3QgZW1pdHRpbmcgc2FtZSBpbmZvXG4gICAgLy8gbXVsdGlwbGUgdGltZXNcbiAgICBjb25zdCBlbWl0U2Nyb2xsID0gZGVib3VuY2UoKCkgPT4ge1xuICAgICAgY29uc3QgaW5mbyA9IGdldFNjcm9sbCgpXG4gICAgICBpbmZvLnJlZiA9IHByb3h5XG4gICAgICBlbWl0KCdzY3JvbGwnLCBpbmZvKVxuICAgIH0sIDApXG5cbiAgICBmdW5jdGlvbiBsb2NhbFNldFNjcm9sbFBvc2l0aW9uKGF4aXMsIG9mZnNldCwgZHVyYXRpb24pIHtcbiAgICAgIGlmICghaXNWYWxpZEF4aXMoYXhpcywgJ3NldFNjcm9sbFBvc2l0aW9uJykpIHJldHVyblxuXG4gICAgICBjb25zdCBmbiA9XG4gICAgICAgIGF4aXMgPT09ICd2ZXJ0aWNhbCdcbiAgICAgICAgICA/IHNldFZlcnRpY2FsU2Nyb2xsUG9zaXRpb25cbiAgICAgICAgICA6IHNldEhvcml6b250YWxTY3JvbGxQb3NpdGlvblxuXG4gICAgICBmbih0YXJnZXRSZWYudmFsdWUsIG9mZnNldCwgZHVyYXRpb24pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlQ29udGFpbmVyKHsgaGVpZ2h0LCB3aWR0aCB9KSB7XG4gICAgICBsZXQgY2hhbmdlID0gZmFsc2VcblxuICAgICAgaWYgKGNvbnRhaW5lci52ZXJ0aWNhbC52YWx1ZSAhPT0gaGVpZ2h0KSB7XG4gICAgICAgIGNvbnRhaW5lci52ZXJ0aWNhbC52YWx1ZSA9IGhlaWdodFxuICAgICAgICBjaGFuZ2UgPSB0cnVlXG4gICAgICB9XG5cbiAgICAgIGlmIChjb250YWluZXIuaG9yaXpvbnRhbC52YWx1ZSAhPT0gd2lkdGgpIHtcbiAgICAgICAgY29udGFpbmVyLmhvcml6b250YWwudmFsdWUgPSB3aWR0aFxuICAgICAgICBjaGFuZ2UgPSB0cnVlXG4gICAgICB9XG5cbiAgICAgIGlmIChjaGFuZ2UpIHN0YXJ0VGltZXIoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZVNjcm9sbCh7IHBvc2l0aW9uIH0pIHtcbiAgICAgIGxldCBjaGFuZ2UgPSBmYWxzZVxuXG4gICAgICBpZiAoc2Nyb2xsLnZlcnRpY2FsLnBvc2l0aW9uLnZhbHVlICE9PSBwb3NpdGlvbi50b3ApIHtcbiAgICAgICAgc2Nyb2xsLnZlcnRpY2FsLnBvc2l0aW9uLnZhbHVlID0gcG9zaXRpb24udG9wXG4gICAgICAgIGNoYW5nZSA9IHRydWVcbiAgICAgIH1cblxuICAgICAgaWYgKHNjcm9sbC5ob3Jpem9udGFsLnBvc2l0aW9uLnZhbHVlICE9PSBwb3NpdGlvbi5sZWZ0KSB7XG4gICAgICAgIHNjcm9sbC5ob3Jpem9udGFsLnBvc2l0aW9uLnZhbHVlID0gcG9zaXRpb24ubGVmdFxuICAgICAgICBjaGFuZ2UgPSB0cnVlXG4gICAgICB9XG5cbiAgICAgIGlmIChjaGFuZ2UpIHN0YXJ0VGltZXIoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZVNjcm9sbFNpemUoeyBoZWlnaHQsIHdpZHRoIH0pIHtcbiAgICAgIGlmIChzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlICE9PSB3aWR0aCkge1xuICAgICAgICBzY3JvbGwuaG9yaXpvbnRhbC5zaXplLnZhbHVlID0gd2lkdGhcbiAgICAgICAgc3RhcnRUaW1lcigpXG4gICAgICB9XG5cbiAgICAgIGlmIChzY3JvbGwudmVydGljYWwuc2l6ZS52YWx1ZSAhPT0gaGVpZ2h0KSB7XG4gICAgICAgIHNjcm9sbC52ZXJ0aWNhbC5zaXplLnZhbHVlID0gaGVpZ2h0XG4gICAgICAgIHN0YXJ0VGltZXIoKVxuICAgICAgfVxuICAgIH1cblxuICAgIHVzZUVsZW1lbnRTaXplKHsgZGVib3VuY2U6IDAsIG9uUmVzaXplOiB1cGRhdGVDb250YWluZXIgfSlcbiAgICB1c2VFbGVtZW50U2l6ZSh7XG4gICAgICB0YXJnZXQ6IGNvbnRlbnRSZWYsXG4gICAgICBkZWJvdW5jZTogMCxcbiAgICAgIG9uUmVzaXplOiB1cGRhdGVTY3JvbGxTaXplXG4gICAgfSlcbiAgICB1c2VTY3JvbGwoeyBzY3JvbGxUYXJnZXQ6IHRhcmdldFJlZiwgYXhpczogJ2JvdGgnLCBvblNjcm9sbDogdXBkYXRlU2Nyb2xsIH0pXG5cbiAgICBmdW5jdGlvbiBvblBhblRodW1iKGUsIGF4aXMpIHtcbiAgICAgIGNvbnN0IGRhdGEgPSBzY3JvbGxbYXhpc11cblxuICAgICAgaWYgKGUuaXNGaXJzdCkge1xuICAgICAgICBpZiAoZGF0YS50aHVtYkhpZGRlbi52YWx1ZSkgcmV0dXJuXG5cbiAgICAgICAgcGFuUmVmUG9zID1cbiAgICAgICAgICBheGlzID09PSAnaG9yaXpvbnRhbCdcbiAgICAgICAgICAgID8gZ2V0SG9yaXpvbnRhbFBvc2l0aW9uKGRhdGEucG9zaXRpb24udmFsdWUsICRxLmxhbmcucnRsKVxuICAgICAgICAgICAgOiBkYXRhLnBvc2l0aW9uLnZhbHVlXG4gICAgICAgIHBhbm5pbmcudmFsdWUgPSB0cnVlXG4gICAgICB9IGVsc2UgaWYgKCFwYW5uaW5nLnZhbHVlKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBpZiAoZS5pc0ZpbmFsKSBwYW5uaW5nLnZhbHVlID0gZmFsc2VcblxuICAgICAgY29uc3QgZFByb3AgPSBkaXJQcm9wc1theGlzXVxuXG4gICAgICBjb25zdCBtdWx0aXBsaWVyID1cbiAgICAgICAgKGRhdGEuc2l6ZS52YWx1ZSAtIGNvbnRhaW5lcltheGlzXS52YWx1ZSkgL1xuICAgICAgICAoY29udGFpbmVyW2F4aXMgKyAnSW5uZXInXS52YWx1ZSAtIGRhdGEudGh1bWJTaXplLnZhbHVlKVxuICAgICAgY29uc3QgZGlzdGFuY2UgPSBlLmRpc3RhbmNlW2RQcm9wLmRpc3RdXG4gICAgICBjb25zdCBkaXJlY3Rpb24gPVxuICAgICAgICAoZS5kaXJlY3Rpb24gPT09IGRQcm9wLmRpciA/IDEgOiAtMSkgKlxuICAgICAgICAoYXhpcyA9PT0gJ2hvcml6b250YWwnICYmICRxLmxhbmcucnRsID8gLTEgOiAxKVxuICAgICAgY29uc3QgcG9zID0gcGFuUmVmUG9zICsgZGlyZWN0aW9uICogZGlzdGFuY2UgKiBtdWx0aXBsaWVyXG5cbiAgICAgIHNldFNjcm9sbChcbiAgICAgICAgYXhpcyA9PT0gJ2hvcml6b250YWwnID8gZ2V0SG9yaXpvbnRhbFBvc2l0aW9uKHBvcywgJHEubGFuZy5ydGwpIDogcG9zLFxuICAgICAgICBheGlzXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Nb3VzZWRvd24oZXZ0LCBheGlzKSB7XG4gICAgICBjb25zdCBkYXRhID0gc2Nyb2xsW2F4aXNdXG5cbiAgICAgIGlmICghZGF0YS50aHVtYkhpZGRlbi52YWx1ZSkge1xuICAgICAgICBjb25zdCBpc0hvcml6b250YWxSdGwgPSBheGlzID09PSAnaG9yaXpvbnRhbCcgJiYgJHEubGFuZy5ydGxcbiAgICAgICAgY29uc3Qgc3RhcnRPZmZzZXQgPVxuICAgICAgICAgIGF4aXMgPT09ICd2ZXJ0aWNhbCdcbiAgICAgICAgICAgID8gcHJvcHMudmVydGljYWxPZmZzZXRbMF1cbiAgICAgICAgICAgIDogcHJvcHMuaG9yaXpvbnRhbE9mZnNldFtpc0hvcml6b250YWxSdGwgPyAxIDogMF1cblxuICAgICAgICBjb25zdCBwb2ludGVyT2Zmc2V0ID0gaXNIb3Jpem9udGFsUnRsXG4gICAgICAgICAgPyBjb250YWluZXIuaG9yaXpvbnRhbC52YWx1ZSAtIGV2dC5vZmZzZXRYXG4gICAgICAgICAgOiBldnRbZGlyUHJvcHNbYXhpc10ub2Zmc2V0XVxuICAgICAgICBjb25zdCBvZmZzZXQgPSBwb2ludGVyT2Zmc2V0IC0gc3RhcnRPZmZzZXRcbiAgICAgICAgY29uc3QgdGh1bWJTdGFydCA9IGRhdGEudGh1bWJTdGFydC52YWx1ZSAtIHN0YXJ0T2Zmc2V0XG5cbiAgICAgICAgaWYgKG9mZnNldCA8IHRodW1iU3RhcnQgfHwgb2Zmc2V0ID4gdGh1bWJTdGFydCArIGRhdGEudGh1bWJTaXplLnZhbHVlKSB7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0VGh1bWJTdGFydCA9IG9mZnNldCAtIGRhdGEudGh1bWJTaXplLnZhbHVlIC8gMlxuICAgICAgICAgIGNvbnN0IHBlcmNlbnRhZ2UgPSBiZXR3ZWVuKFxuICAgICAgICAgICAgdGFyZ2V0VGh1bWJTdGFydCAvXG4gICAgICAgICAgICAgIChjb250YWluZXJbYXhpcyArICdJbm5lciddLnZhbHVlIC0gZGF0YS50aHVtYlNpemUudmFsdWUpLFxuICAgICAgICAgICAgMCxcbiAgICAgICAgICAgIDFcbiAgICAgICAgICApXG4gICAgICAgICAgc2V0U2Nyb2xsKFxuICAgICAgICAgICAgaXNIb3Jpem9udGFsUnRsXG4gICAgICAgICAgICAgID8gZ2V0SG9yaXpvbnRhbFBvc2l0aW9uKFxuICAgICAgICAgICAgICAgICAgcGVyY2VudGFnZSAqXG4gICAgICAgICAgICAgICAgICAgIE1hdGgubWF4KDAsIGRhdGEuc2l6ZS52YWx1ZSAtIGNvbnRhaW5lcltheGlzXS52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAkcS5sYW5nLnJ0bFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgOiBwZXJjZW50YWdlICpcbiAgICAgICAgICAgICAgICAgIE1hdGgubWF4KDAsIGRhdGEuc2l6ZS52YWx1ZSAtIGNvbnRhaW5lcltheGlzXS52YWx1ZSksXG4gICAgICAgICAgICBheGlzXG4gICAgICAgICAgKVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gYWN0aXZhdGUgdGh1bWIgcGFuXG4gICAgICAgIGlmIChkYXRhLnJlZi52YWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICAgIGRhdGEucmVmLnZhbHVlLmRpc3BhdGNoRXZlbnQobmV3IE1vdXNlRXZlbnQoZXZ0LnR5cGUsIGV2dCkpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzdGFydFRpbWVyKCkge1xuICAgICAgdGVtcFNob3dpbmcudmFsdWUgPSB0cnVlXG5cbiAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJUaW1lb3V0KHRpbWVyKVxuICAgICAgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGltZXIgPSBudWxsXG4gICAgICAgIHRlbXBTaG93aW5nLnZhbHVlID0gZmFsc2VcbiAgICAgIH0sIHByb3BzLmRlbGF5KVxuXG4gICAgICBpZiAocHJvcHMub25TY3JvbGwgIT09IHZvaWQgMCkgZW1pdFNjcm9sbCgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2V0U2Nyb2xsKG9mZnNldCwgYXhpcykge1xuICAgICAgdGFyZ2V0UmVmLnZhbHVlW2RpclByb3BzW2F4aXNdLnNjcm9sbF0gPSBvZmZzZXRcbiAgICB9XG5cbiAgICBsZXQgbW91c2VFdmVudFRpbWVyID0gbnVsbFxuXG4gICAgZnVuY3Rpb24gb25Nb3VzZWVudGVyKCkge1xuICAgICAgaWYgKG1vdXNlRXZlbnRUaW1lciAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQobW91c2VFdmVudFRpbWVyKVxuICAgICAgfVxuXG4gICAgICAvLyBzZXRUaW1lb3V0IG5lZWRlZCBmb3IgaU9TOyBzZWUgdGlja2V0ICMxNjIxMFxuICAgICAgbW91c2VFdmVudFRpbWVyID0gc2V0VGltZW91dChcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIG1vdXNlRXZlbnRUaW1lciA9IG51bGxcbiAgICAgICAgICBob3Zlci52YWx1ZSA9IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAgJHEucGxhdGZvcm0uaXMuaW9zID8gNTAgOiAwXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Nb3VzZWxlYXZlKCkge1xuICAgICAgaWYgKG1vdXNlRXZlbnRUaW1lciAhPT0gbnVsbCkge1xuICAgICAgICBjbGVhclRpbWVvdXQobW91c2VFdmVudFRpbWVyKVxuICAgICAgICBtb3VzZUV2ZW50VGltZXIgPSBudWxsXG4gICAgICB9XG5cbiAgICAgIGhvdmVyLnZhbHVlID0gZmFsc2VcbiAgICB9XG5cbiAgICBsZXQgc2Nyb2xsUG9zaXRpb24gPSBudWxsXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+ICRxLmxhbmcucnRsLFxuICAgICAgKHJ0bCwgb2xkUnRsKSA9PiB7XG4gICAgICAgIGlmICh0YXJnZXRSZWYudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgICBzZXRIb3Jpem9udGFsU2Nyb2xsUG9zaXRpb24oXG4gICAgICAgICAgICB0YXJnZXRSZWYudmFsdWUsXG4gICAgICAgICAgICBnZXRIb3Jpem9udGFsUG9zaXRpb24oXG4gICAgICAgICAgICAgIGdldEhvcml6b250YWxQb3NpdGlvbihzY3JvbGwuaG9yaXpvbnRhbC5wb3NpdGlvbi52YWx1ZSwgb2xkUnRsKSxcbiAgICAgICAgICAgICAgcnRsXG4gICAgICAgICAgICApXG4gICAgICAgICAgKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgKVxuXG4gICAgb25EZWFjdGl2YXRlZCgoKSA9PiB7XG4gICAgICBzY3JvbGxQb3NpdGlvbiA9IHtcbiAgICAgICAgdG9wOiBzY3JvbGwudmVydGljYWwucG9zaXRpb24udmFsdWUsXG4gICAgICAgIGxlZnQ6IHNjcm9sbC5ob3Jpem9udGFsLnBvc2l0aW9uLnZhbHVlXG4gICAgICB9XG4gICAgfSlcblxuICAgIG9uQWN0aXZhdGVkKCgpID0+IHtcbiAgICAgIGlmIChzY3JvbGxQb3NpdGlvbiA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICAgIGNvbnN0IHNjcm9sbFRhcmdldCA9IHRhcmdldFJlZi52YWx1ZVxuXG4gICAgICBpZiAoc2Nyb2xsVGFyZ2V0ICE9PSBudWxsKSB7XG4gICAgICAgIHNldEhvcml6b250YWxTY3JvbGxQb3NpdGlvbihzY3JvbGxUYXJnZXQsIHNjcm9sbFBvc2l0aW9uLmxlZnQpXG4gICAgICAgIHNldFZlcnRpY2FsU2Nyb2xsUG9zaXRpb24oc2Nyb2xsVGFyZ2V0LCBzY3JvbGxQb3NpdGlvbi50b3ApXG4gICAgICB9XG4gICAgfSlcblxuICAgIG9uQmVmb3JlVW5tb3VudChlbWl0U2Nyb2xsLmNhbmNlbClcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIGdldFNjcm9sbFRhcmdldDogKCkgPT4gdGFyZ2V0UmVmLnZhbHVlLFxuICAgICAgZ2V0U2Nyb2xsLFxuICAgICAgZ2V0U2Nyb2xsUG9zaXRpb246ICgpID0+ICh7XG4gICAgICAgIHRvcDogc2Nyb2xsLnZlcnRpY2FsLnBvc2l0aW9uLnZhbHVlLFxuICAgICAgICBsZWZ0OiBzY3JvbGwuaG9yaXpvbnRhbC5wb3NpdGlvbi52YWx1ZVxuICAgICAgfSksXG4gICAgICBnZXRTY3JvbGxQZXJjZW50YWdlOiAoKSA9PiAoe1xuICAgICAgICB0b3A6IHNjcm9sbC52ZXJ0aWNhbC5wZXJjZW50YWdlLnZhbHVlLFxuICAgICAgICBsZWZ0OiBzY3JvbGwuaG9yaXpvbnRhbC5wZXJjZW50YWdlLnZhbHVlXG4gICAgICB9KSxcbiAgICAgIHNldFNjcm9sbFBvc2l0aW9uOiBsb2NhbFNldFNjcm9sbFBvc2l0aW9uLFxuICAgICAgc2V0U2Nyb2xsUGVyY2VudGFnZShheGlzLCBwZXJjZW50YWdlLCBkdXJhdGlvbikge1xuICAgICAgICBpZiAoIWlzVmFsaWRBeGlzKGF4aXMsICdzZXRTY3JvbGxQZXJjZW50YWdlJykpIHJldHVyblxuXG4gICAgICAgIGNvbnN0IG9mZnNldCA9XG4gICAgICAgICAgcGVyY2VudGFnZSAqIChzY3JvbGxbYXhpc10uc2l6ZS52YWx1ZSAtIGNvbnRhaW5lcltheGlzXS52YWx1ZSlcblxuICAgICAgICBsb2NhbFNldFNjcm9sbFBvc2l0aW9uKFxuICAgICAgICAgIGF4aXMsXG4gICAgICAgICAgYXhpcyA9PT0gJ2hvcml6b250YWwnXG4gICAgICAgICAgICA/IGdldEhvcml6b250YWxQb3NpdGlvbihvZmZzZXQsICRxLmxhbmcucnRsKVxuICAgICAgICAgICAgOiBvZmZzZXQsXG4gICAgICAgICAgZHVyYXRpb25cbiAgICAgICAgKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBjb25zdCBzdG9yZSA9IHtcbiAgICAgIHNjcm9sbCxcblxuICAgICAgdGh1bWJWZXJ0RGlyOiBbXG4gICAgICAgIFtcbiAgICAgICAgICBUb3VjaFBhbixcbiAgICAgICAgICBlID0+IHtcbiAgICAgICAgICAgIG9uUGFuVGh1bWIoZSwgJ3ZlcnRpY2FsJylcbiAgICAgICAgICB9LFxuICAgICAgICAgIHZvaWQgMCxcbiAgICAgICAgICB7IHZlcnRpY2FsOiB0cnVlLCAuLi5wYW5PcHRzIH1cbiAgICAgICAgXVxuICAgICAgXSxcblxuICAgICAgdGh1bWJIb3JpekRpcjogW1xuICAgICAgICBbXG4gICAgICAgICAgVG91Y2hQYW4sXG4gICAgICAgICAgZSA9PiB7XG4gICAgICAgICAgICBvblBhblRodW1iKGUsICdob3Jpem9udGFsJylcbiAgICAgICAgICB9LFxuICAgICAgICAgIHZvaWQgMCxcbiAgICAgICAgICB7IGhvcml6b250YWw6IHRydWUsIC4uLnBhbk9wdHMgfVxuICAgICAgICBdXG4gICAgICBdLFxuXG4gICAgICBvblZlcnRpY2FsTW91c2Vkb3duKGV2dCkge1xuICAgICAgICBvbk1vdXNlZG93bihldnQsICd2ZXJ0aWNhbCcpXG4gICAgICB9LFxuXG4gICAgICBvbkhvcml6b250YWxNb3VzZWRvd24oZXZ0KSB7XG4gICAgICAgIG9uTW91c2Vkb3duKGV2dCwgJ2hvcml6b250YWwnKVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiAoKSA9PlxuICAgICAgaChcbiAgICAgICAgJ2RpdicsXG4gICAgICAgIHtcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICBvbk1vdXNlZW50ZXIsXG4gICAgICAgICAgb25Nb3VzZWxlYXZlXG4gICAgICAgIH0sXG4gICAgICAgIFtcbiAgICAgICAgICBoKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIHJlZjogdGFyZ2V0UmVmLFxuICAgICAgICAgICAgICBjbGFzczpcbiAgICAgICAgICAgICAgICAncS1zY3JvbGxhcmVhX19jb250YWluZXIgc2Nyb2xsIHJlbGF0aXZlLXBvc2l0aW9uIGZpdCBoaWRlLXNjcm9sbGJhcicsXG4gICAgICAgICAgICAgIHRhYmluZGV4OiB0YWJpbmRleC52YWx1ZVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIFtcbiAgICAgICAgICAgICAgaChcbiAgICAgICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICByZWY6IGNvbnRlbnRSZWYsXG4gICAgICAgICAgICAgICAgICBjbGFzczogJ3Etc2Nyb2xsYXJlYV9fY29udGVudCBhYnNvbHV0ZScsXG4gICAgICAgICAgICAgICAgICBzdHlsZTogbWFpblN0eWxlLnZhbHVlXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBoU2xvdChzbG90cy5kZWZhdWx0KVxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICBdXG4gICAgICAgICAgKSxcblxuICAgICAgICAgIGgoU2Nyb2xsQXJlYUNvbnRyb2xzLCB7XG4gICAgICAgICAgICBzdG9yZSxcbiAgICAgICAgICAgIGJhclN0eWxlOiBwcm9wcy5iYXJTdHlsZSxcbiAgICAgICAgICAgIHZlcnRpY2FsQmFyU3R5bGU6IHByb3BzLnZlcnRpY2FsQmFyU3R5bGUsXG4gICAgICAgICAgICBob3Jpem9udGFsQmFyU3R5bGU6IHByb3BzLmhvcml6b250YWxCYXJTdHlsZVxuICAgICAgICAgIH0pXG4gICAgICAgIF1cbiAgICAgIClcbiAgfVxufSlcbiIsImltcG9ydCB7IGNvbXB1dGVkLCBoLCBpbmplY3QsIHByb3ZpZGUgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7XG4gIGVtcHR5UmVuZGVyRm4sXG4gIGxheW91dEtleSxcbiAgcGFnZUNvbnRhaW5lcktleVxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnN5bWJvbHMvc3ltYm9scy5qcydcblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVBhZ2VDb250YWluZXInLFxuXG4gIHNldHVwKF8sIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICAgIGNvbnN0ICRsYXlvdXQgPSBpbmplY3QobGF5b3V0S2V5LCBlbXB0eVJlbmRlckZuKVxuICAgIGlmICgkbGF5b3V0ID09PSBlbXB0eVJlbmRlckZuKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdRUGFnZUNvbnRhaW5lciBuZWVkcyB0byBiZSBjaGlsZCBvZiBRTGF5b3V0JylcbiAgICAgIHJldHVybiBlbXB0eVJlbmRlckZuXG4gICAgfVxuXG4gICAgcHJvdmlkZShwYWdlQ29udGFpbmVyS2V5LCB0cnVlKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBjc3MgPSB7fVxuXG4gICAgICBpZiAoJGxheW91dC5oZWFkZXIuc3BhY2UpIHtcbiAgICAgICAgY3NzLnBhZGRpbmdUb3AgPSBgJHskbGF5b3V0LmhlYWRlci5zaXplfXB4YFxuICAgICAgfVxuICAgICAgaWYgKCRsYXlvdXQucmlnaHQuc3BhY2UpIHtcbiAgICAgICAgY3NzW2BwYWRkaW5nJHskcS5sYW5nLnJ0bCA/ICdMZWZ0JyA6ICdSaWdodCd9YF0gPVxuICAgICAgICAgIGAkeyRsYXlvdXQucmlnaHQuc2l6ZX1weGBcbiAgICAgIH1cbiAgICAgIGlmICgkbGF5b3V0LmZvb3Rlci5zcGFjZSkge1xuICAgICAgICBjc3MucGFkZGluZ0JvdHRvbSA9IGAkeyRsYXlvdXQuZm9vdGVyLnNpemV9cHhgXG4gICAgICB9XG4gICAgICBpZiAoJGxheW91dC5sZWZ0LnNwYWNlKSB7XG4gICAgICAgIGNzc1tgcGFkZGluZyR7JHEubGFuZy5ydGwgPyAnUmlnaHQnIDogJ0xlZnQnfWBdID1cbiAgICAgICAgICBgJHskbGF5b3V0LmxlZnQuc2l6ZX1weGBcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGNzc1xuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT5cbiAgICAgIGgoXG4gICAgICAgICdkaXYnLFxuICAgICAgICB7XG4gICAgICAgICAgY2xhc3M6ICdxLXBhZ2UtY29udGFpbmVyJyxcbiAgICAgICAgICBzdHlsZTogc3R5bGUudmFsdWVcbiAgICAgICAgfSxcbiAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgIClcbiAgfVxufSlcbiIsImltcG9ydCB7XG4gIGNvbXB1dGVkLFxuICBoLFxuICBvblVubW91bnRlZCxcbiAgcHJvdmlkZSxcbiAgcmVhY3RpdmUsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBpc1J1bnRpbWVTc3JQcmVIeWRyYXRpb24gfSBmcm9tICcuLi8uLi9wbHVnaW5zL3BsYXRmb3JtL1BsYXRmb3JtLmpzJ1xuXG5pbXBvcnQgdXNlRWxlbWVudFNpemUgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWVsZW1lbnQtc2l6ZS91c2UtZWxlbWVudC1zaXplLmpzJ1xuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlU2Nyb2xsIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1zY3JvbGwvdXNlLXNjcm9sbC5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0U2Nyb2xsYmFyV2lkdGggfSBmcm9tICcuLi8uLi91dGlscy9zY3JvbGwvc2Nyb2xsLmpzJ1xuaW1wb3J0IHtcbiAgYWRkUHJldmVudFNjcm9sbFJlbGVhc2VMaXN0ZW5lcixcbiAgcmVtb3ZlUHJldmVudFNjcm9sbFJlbGVhc2VMaXN0ZW5lclxufSBmcm9tICcuLi8uLi91dGlscy9zY3JvbGwvcHJldmVudC1zY3JvbGwuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IGxheW91dEtleSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc3ltYm9scy9zeW1ib2xzLmpzJ1xuXG5jb25zdCB2aWV3UkUgPSAvXihofGwpaChofHIpIGxwciAoZnxsKWYoZnxyKSQvXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FMYXlvdXQnLFxuXG4gIHByb3BzOiB7XG4gICAgY29udGFpbmVyOiBCb29sZWFuLFxuICAgIHZpZXc6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdoaGggbHByIGZmZicsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gdmlld1JFLnRlc3Qodi50b0xvd2VyQ2FzZSgpKVxuICAgIH0sXG5cbiAgICBvblNjcm9sbDogRnVuY3Rpb24sXG4gICAgb25TY3JvbGxIZWlnaHQ6IEZ1bmN0aW9uLFxuICAgIG9uUmVzaXplOiBGdW5jdGlvblxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG5cbiAgICBjb25zdCByb290UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIC8vIHRoZSBjb250YWluZXIgaXMgdGhlIHJvb3QsIHRoZSBsYXlvdXQgaXRzZWxmIHNpdHMgaW5zaWRlIGl0c1xuICAgIC8vIHNjcm9sbGluZyB3cmFwcGVyXG4gICAgY29uc3QgbGF5b3V0UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IGdldExheW91dEVsID0gKCkgPT5cbiAgICAgIHByb3BzLmNvbnRhaW5lciA/IGxheW91dFJlZi52YWx1ZSA6IHJvb3RSZWYudmFsdWVcblxuICAgIC8vIHBhZ2UgcmVsYXRlZFxuICAgIGNvbnN0IGhlaWdodCA9IHJlZigkcS5zY3JlZW4uaGVpZ2h0KVxuICAgIGNvbnN0IHdpZHRoID0gcmVmKHByb3BzLmNvbnRhaW5lciA/IDAgOiAkcS5zY3JlZW4ud2lkdGgpXG4gICAgY29uc3Qgc2Nyb2xsID0gcmVmKHsgcG9zaXRpb246IDAsIGRpcmVjdGlvbjogJ2Rvd24nLCBpbmZsZWN0aW9uUG9pbnQ6IDAgfSlcblxuICAgIC8vIGNvbnRhaW5lciBvbmx5IHByb3BcbiAgICBjb25zdCBjb250YWluZXJIZWlnaHQgPSByZWYoMClcbiAgICBjb25zdCBzY3JvbGxiYXJXaWR0aCA9IHJlZihcbiAgICAgIGlzUnVudGltZVNzclByZUh5ZHJhdGlvbi52YWx1ZSA/IDAgOiBnZXRTY3JvbGxiYXJXaWR0aCgpXG4gICAgKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3EtbGF5b3V0IHEtbGF5b3V0LS0nICsgKHByb3BzLmNvbnRhaW5lciA/ICdjb250YWluZXJpemVkJyA6ICdzdGFuZGFyZCcpXG4gICAgKVxuXG4gICAgY29uc3Qgc3R5bGUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuY29udGFpbmVyID8gbnVsbCA6IHsgbWluSGVpZ2h0OiAkcS5zY3JlZW4uaGVpZ2h0ICsgJ3B4JyB9XG4gICAgKVxuXG4gICAgLy8gdXNlZCBieSBjb250YWluZXIgb25seVxuICAgIGNvbnN0IHRhcmdldFN0eWxlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHNjcm9sbGJhcldpZHRoLnZhbHVlICE9PSAwXG4gICAgICAgID8ge1xuICAgICAgICAgICAgWyRxLmxhbmcucnRsID8gJ2xlZnQnIDogJ3JpZ2h0J106IGAke3Njcm9sbGJhcldpZHRoLnZhbHVlfXB4YFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4gICAgKVxuXG4gICAgY29uc3QgdGFyZ2V0Q2hpbGRTdHlsZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBzY3JvbGxiYXJXaWR0aC52YWx1ZSAhPT0gMFxuICAgICAgICA/IHtcbiAgICAgICAgICAgIFskcS5sYW5nLnJ0bCA/ICdyaWdodCcgOiAnbGVmdCddOiAwLFxuICAgICAgICAgICAgWyRxLmxhbmcucnRsID8gJ2xlZnQnIDogJ3JpZ2h0J106IGAtJHtzY3JvbGxiYXJXaWR0aC52YWx1ZX1weGAsXG4gICAgICAgICAgICB3aWR0aDogYGNhbGMoMTAwJSArICR7c2Nyb2xsYmFyV2lkdGgudmFsdWV9cHgpYFxuICAgICAgICAgIH1cbiAgICAgICAgOiBudWxsXG4gICAgKVxuXG4gICAgbGV0IHN1cHByZXNzZWRTY3JvbGwgPSBudWxsXG5cbiAgICBmdW5jdGlvbiBvblBhZ2VTY3JvbGwoZGF0YSkge1xuICAgICAgY29uc3QgaW5mbyA9IHtcbiAgICAgICAgcG9zaXRpb246IGRhdGEucG9zaXRpb24udG9wLFxuICAgICAgICBkaXJlY3Rpb246IGRhdGEuZGlyZWN0aW9uLFxuICAgICAgICBkaXJlY3Rpb25DaGFuZ2VkOiBkYXRhLmRpcmVjdGlvbkNoYW5nZWQsXG4gICAgICAgIGluZmxlY3Rpb25Qb2ludDogZGF0YS5pbmZsZWN0aW9uUG9pbnQudG9wLFxuICAgICAgICBkZWx0YTogZGF0YS5kZWx0YS50b3BcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lciB8fCAhZG9jdW1lbnQucVNjcm9sbFByZXZlbnRlZCkge1xuICAgICAgICBzdXBwcmVzc2VkU2Nyb2xsID0gbnVsbFxuICAgICAgICBhcHBseVBhZ2VTY3JvbGwoaW5mbylcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIHNjcm9sbHMgdW5kZXIgdGhlIGxvY2sgc3RheSBpbnZpc2libGU6IHRoZSBwaW5uZWQgKGlPUykgbG9jaydzXG4gICAgICAgIC8vIG93biBzeW50aGV0aWMgc2Nyb2xsLXRvLXRvcCAoIzcwMTIpIG9yIGFuIGFwcCBuYXZpZ2F0aW9uJ3NcbiAgICAgICAgLy8gc2Nyb2xsIC0tIGJ1ZmZlcmVkLCBhbmQgYXBwbGllZCBvbmx5IGlmIHRoZSBsb2NrIHJlbGVhc2VzXG4gICAgICAgIC8vIHdpdGhvdXQgcmVzdG9yaW5nIHRoZSBwb3NpdGlvbiAoIzEyOTk0KVxuICAgICAgICBzdXBwcmVzc2VkU2Nyb2xsID0gaW5mb1xuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGFwcGx5UGFnZVNjcm9sbChpbmZvKSB7XG4gICAgICBzY3JvbGwudmFsdWUgPSBpbmZvXG4gICAgICBpZiAocHJvcHMub25TY3JvbGwgIT09IHZvaWQgMCkgZW1pdCgnc2Nyb2xsJywgaW5mbylcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblBhZ2VSZXNpemUoZGF0YSkge1xuICAgICAgY29uc3QgeyBoZWlnaHQ6IG5ld0hlaWdodCwgd2lkdGg6IG5ld1dpZHRoIH0gPSBkYXRhXG4gICAgICBsZXQgcmVzaXplZCA9IGZhbHNlXG5cbiAgICAgIGlmIChoZWlnaHQudmFsdWUgIT09IG5ld0hlaWdodCkge1xuICAgICAgICByZXNpemVkID0gdHJ1ZVxuICAgICAgICBoZWlnaHQudmFsdWUgPSBuZXdIZWlnaHRcbiAgICAgICAgaWYgKHByb3BzLm9uU2Nyb2xsSGVpZ2h0ICE9PSB2b2lkIDApIGVtaXQoJ3Njcm9sbEhlaWdodCcsIG5ld0hlaWdodClcbiAgICAgICAgdXBkYXRlU2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgfVxuICAgICAgaWYgKHdpZHRoLnZhbHVlICE9PSBuZXdXaWR0aCkge1xuICAgICAgICByZXNpemVkID0gdHJ1ZVxuICAgICAgICB3aWR0aC52YWx1ZSA9IG5ld1dpZHRoXG4gICAgICB9XG5cbiAgICAgIGlmIChyZXNpemVkICYmIHByb3BzLm9uUmVzaXplICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgncmVzaXplJywgZGF0YSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNvbnRhaW5lclJlc2l6ZSh7IGhlaWdodDogbmV3SGVpZ2h0IH0pIHtcbiAgICAgIGlmIChjb250YWluZXJIZWlnaHQudmFsdWUgIT09IG5ld0hlaWdodCkge1xuICAgICAgICBjb250YWluZXJIZWlnaHQudmFsdWUgPSBuZXdIZWlnaHRcbiAgICAgICAgdXBkYXRlU2Nyb2xsYmFyV2lkdGgoKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZVNjcm9sbGJhcldpZHRoKCkge1xuICAgICAgaWYgKHByb3BzLmNvbnRhaW5lcikge1xuICAgICAgICBjb25zdCBuZXdXaWR0aCA9XG4gICAgICAgICAgaGVpZ2h0LnZhbHVlID4gY29udGFpbmVySGVpZ2h0LnZhbHVlID8gZ2V0U2Nyb2xsYmFyV2lkdGgoKSA6IDBcblxuICAgICAgICBpZiAoc2Nyb2xsYmFyV2lkdGgudmFsdWUgIT09IG5ld1dpZHRoKSB7XG4gICAgICAgICAgc2Nyb2xsYmFyV2lkdGgudmFsdWUgPSBuZXdXaWR0aFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdXNlU2Nyb2xsKHsgdGFyZ2V0OiBnZXRMYXlvdXRFbCwgb25TY3JvbGw6IG9uUGFnZVNjcm9sbCB9KVxuICAgIHVzZUVsZW1lbnRTaXplKHtcbiAgICAgIHRhcmdldDogZ2V0TGF5b3V0RWwsXG4gICAgICBkZWJvdW5jZTogMTAwLFxuICAgICAgb25SZXNpemU6IG9uUGFnZVJlc2l6ZVxuICAgIH0pXG4gICAgdXNlRWxlbWVudFNpemUoKCkgPT4gKHtcbiAgICAgIHRhcmdldDogcm9vdFJlZixcbiAgICAgIGRlYm91bmNlOiAxMDAsXG4gICAgICBkaXNhYmxlZDogcHJvcHMuY29udGFpbmVyICE9PSB0cnVlLFxuICAgICAgb25SZXNpemU6IG9uQ29udGFpbmVyUmVzaXplXG4gICAgfSkpXG5cbiAgICBsZXQgYW5pbWF0ZVRpbWVyID0gbnVsbFxuXG4gICAgY29uc3QgJGxheW91dCA9IHtcbiAgICAgIGluc3RhbmNlczoge30sXG4gICAgICB2aWV3OiBjb21wdXRlZCgoKSA9PiBwcm9wcy52aWV3KSxcbiAgICAgIGlzQ29udGFpbmVyOiBjb21wdXRlZCgoKSA9PiBwcm9wcy5jb250YWluZXIpLFxuXG4gICAgICByb290UmVmLFxuXG4gICAgICBoZWlnaHQsXG4gICAgICBjb250YWluZXJIZWlnaHQsXG4gICAgICBzY3JvbGxiYXJXaWR0aCxcbiAgICAgIC8vIGEgc3RhbmRhcmQgbGF5b3V0IGlzIGFzIHdpZGUgYXMgdGhlIHdpbmRvdywgd2hpY2ggYSBwYWdlXG4gICAgICAvLyBzY3JvbGxiYXIgbmV2ZXIgY2hhbmdlczsgYSBjb250YWluZXJpemVkIG9uZSBpcyBhcyB3aWRlIGFzIGl0c1xuICAgICAgLy8gcGFnZSBwbHVzIGl0cyBvd24gc2Nyb2xsYmFyICgjNTYwNiwgIzE1NTA2KVxuICAgICAgdG90YWxXaWR0aDogY29tcHV0ZWQoKCkgPT5cbiAgICAgICAgcHJvcHMuY29udGFpbmVyID8gd2lkdGgudmFsdWUgKyBzY3JvbGxiYXJXaWR0aC52YWx1ZSA6ICRxLnNjcmVlbi53aWR0aFxuICAgICAgKSxcblxuICAgICAgcm93czogY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgICBjb25zdCByb3dzID0gcHJvcHMudmlldy50b0xvd2VyQ2FzZSgpLnNwbGl0KCcgJylcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICB0b3A6IFsuLi5yb3dzWzBdXSxcbiAgICAgICAgICBtaWRkbGU6IFsuLi5yb3dzWzFdXSxcbiAgICAgICAgICBib3R0b206IFsuLi5yb3dzWzJdXVxuICAgICAgICB9XG4gICAgICB9KSxcblxuICAgICAgaGVhZGVyOiByZWFjdGl2ZSh7IHNpemU6IDAsIG9mZnNldDogMCwgc3BhY2U6IGZhbHNlIH0pLFxuICAgICAgcmlnaHQ6IHJlYWN0aXZlKHsgc2l6ZTogMzAwLCBvZmZzZXQ6IDAsIHNwYWNlOiBmYWxzZSB9KSxcbiAgICAgIGZvb3RlcjogcmVhY3RpdmUoeyBzaXplOiAwLCBvZmZzZXQ6IDAsIHNwYWNlOiBmYWxzZSB9KSxcbiAgICAgIGxlZnQ6IHJlYWN0aXZlKHsgc2l6ZTogMzAwLCBvZmZzZXQ6IDAsIHNwYWNlOiBmYWxzZSB9KSxcblxuICAgICAgc2Nyb2xsLFxuXG4gICAgICBhbmltYXRlKCkge1xuICAgICAgICBpZiAoYW5pbWF0ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KGFuaW1hdGVUaW1lcilcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ3EtYm9keS0tbGF5b3V0LWFuaW1hdGUnKVxuICAgICAgICB9XG5cbiAgICAgICAgYW5pbWF0ZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgYW5pbWF0ZVRpbWVyID0gbnVsbFxuICAgICAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgncS1ib2R5LS1sYXlvdXQtYW5pbWF0ZScpXG4gICAgICAgIH0sIDE1NSlcbiAgICAgIH0sXG5cbiAgICAgIHVwZGF0ZShwYXJ0LCBwcm9wLCB2YWwpIHtcbiAgICAgICAgJGxheW91dFtwYXJ0XVtwcm9wXSA9IHZhbFxuICAgICAgfVxuICAgIH1cblxuICAgIHByb3ZpZGUobGF5b3V0S2V5LCAkbGF5b3V0KVxuXG4gICAgaWYgKCFfX1FVQVNBUl9TU1JfU0VSVkVSX18pIHtcbiAgICAgIGNvbnN0IG9uU2Nyb2xsTG9ja1JlbGVhc2UgPSAoKSA9PiB7XG4gICAgICAgIGlmIChzdXBwcmVzc2VkU2Nyb2xsICE9PSBudWxsKSB7XG4gICAgICAgICAgY29uc3QgaW5mbyA9IHN1cHByZXNzZWRTY3JvbGxcbiAgICAgICAgICBzdXBwcmVzc2VkU2Nyb2xsID0gbnVsbFxuICAgICAgICAgIGFwcGx5UGFnZVNjcm9sbChpbmZvKVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGFkZFByZXZlbnRTY3JvbGxSZWxlYXNlTGlzdGVuZXIob25TY3JvbGxMb2NrUmVsZWFzZSlcblxuICAgICAgb25Vbm1vdW50ZWQoKCkgPT4ge1xuICAgICAgICByZW1vdmVQcmV2ZW50U2Nyb2xsUmVsZWFzZUxpc3RlbmVyKG9uU2Nyb2xsTG9ja1JlbGVhc2UpXG4gICAgICB9KVxuICAgIH1cblxuICAgIC8vIHByZXZlbnQgc2Nyb2xsYmFyIGZsaWNrZXIgd2hpbGUgcmVzaXppbmcgd2luZG93IGhlaWdodFxuICAgIC8vIGlmIG5vIHBhZ2Ugc2Nyb2xsYmFyIGlzIGFscmVhZHkgcHJlc2VudFxuICAgIGlmICghX19RVUFTQVJfU1NSX1NFUlZFUl9fICYmIGdldFNjcm9sbGJhcldpZHRoKCkgPiAwKSB7XG4gICAgICBsZXQgdGltZXIgPSBudWxsXG4gICAgICAvLyB0aGUgY2xhc3MgbXVzdCBzaXQgb24gdGhlIHJvb3QgZWxlbWVudDogc2Nyb2xsYmFyLXdpZHRoIHJlYWNoZXMgdGhlXG4gICAgICAvLyB2aWV3cG9ydCBzY3JvbGxiYXIgb25seSBmcm9tIHRoZXJlLCBuZXZlciBmcm9tIGJvZHkgKCMxNzEyMilcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50XG5cbiAgICAgIGNvbnN0IHJlc3RvcmVTY3JvbGxiYXIgPSAoKSA9PiB7XG4gICAgICAgIHRpbWVyID0gbnVsbFxuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRlLXNjcm9sbGJhcicpXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGhpZGVTY3JvbGxiYXIgPSAoKSA9PiB7XG4gICAgICAgIGlmICh0aW1lciA9PT0gbnVsbCkge1xuICAgICAgICAgIC8vIGlmIGl0IGhhcyBubyBzY3JvbGxiYXIgdGhlbiB0aGVyZSdzIG5vdGhpbmcgdG8gZG9cbiAgICAgICAgICBpZiAoZWwuc2Nyb2xsSGVpZ2h0ID4gJHEuc2NyZWVuLmhlaWdodCkgcmV0dXJuXG5cbiAgICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKCdoaWRlLXNjcm9sbGJhcicpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKVxuICAgICAgICB9XG5cbiAgICAgICAgdGltZXIgPSBzZXRUaW1lb3V0KHJlc3RvcmVTY3JvbGxiYXIsIDMwMClcbiAgICAgIH1cblxuICAgICAgY29uc3QgdXBkYXRlU2Nyb2xsRXZlbnQgPSBhY3Rpb24gPT4ge1xuICAgICAgICBpZiAodGltZXIgIT09IG51bGwgJiYgYWN0aW9uID09PSAncmVtb3ZlJykge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcilcbiAgICAgICAgICByZXN0b3JlU2Nyb2xsYmFyKClcbiAgICAgICAgfVxuXG4gICAgICAgIHdpbmRvd1tgJHthY3Rpb259RXZlbnRMaXN0ZW5lcmBdKCdyZXNpemUnLCBoaWRlU2Nyb2xsYmFyKVxuICAgICAgfVxuXG4gICAgICB3YXRjaCgoKSA9PiAocHJvcHMuY29udGFpbmVyID8gJ3JlbW92ZScgOiAnYWRkJyksIHVwZGF0ZVNjcm9sbEV2ZW50KVxuXG4gICAgICBpZiAoIXByb3BzLmNvbnRhaW5lcikgdXBkYXRlU2Nyb2xsRXZlbnQoJ2FkZCcpXG5cbiAgICAgIG9uVW5tb3VudGVkKCgpID0+IHtcbiAgICAgICAgdXBkYXRlU2Nyb2xsRXZlbnQoJ3JlbW92ZScpXG4gICAgICB9KVxuICAgIH1cblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBsYXlvdXQgPSBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZSxcbiAgICAgICAgICByZWY6IHByb3BzLmNvbnRhaW5lciA/IGxheW91dFJlZiA6IHJvb3RSZWYsXG4gICAgICAgICAgdGFiaW5kZXg6IC0xXG4gICAgICAgIH0sXG4gICAgICAgIGhTbG90KHNsb3RzLmRlZmF1bHQpXG4gICAgICApXG5cbiAgICAgIGlmIChwcm9wcy5jb250YWluZXIpIHtcbiAgICAgICAgcmV0dXJuIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6ICdxLWxheW91dC1jb250YWluZXIgb3ZlcmZsb3ctaGlkZGVuJyxcbiAgICAgICAgICAgIHJlZjogcm9vdFJlZlxuICAgICAgICAgIH0sXG4gICAgICAgICAgW1xuICAgICAgICAgICAgaChcbiAgICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBjbGFzczogJ2Fic29sdXRlLWZ1bGwnLFxuICAgICAgICAgICAgICAgIHN0eWxlOiB0YXJnZXRTdHlsZS52YWx1ZVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBbXG4gICAgICAgICAgICAgICAgaChcbiAgICAgICAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBjbGFzczogJ3Njcm9sbCcsXG4gICAgICAgICAgICAgICAgICAgIHN0eWxlOiB0YXJnZXRDaGlsZFN0eWxlLnZhbHVlXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgW2xheW91dF1cbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIClcbiAgICAgICAgICBdXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGxheW91dFxuICAgIH1cbiAgfVxufSlcbiIsIjx0ZW1wbGF0ZT5cbiAgPHEtZGlhbG9nXG4gICAgcmVmPVwiZGlhbG9nUmVmXCJcbiAgICBAaGlkZT1cIm9uRGlhbG9nSGlkZVwiPlxuICAgIDxxLWNhcmRcbiAgICAgIGNsYXNzPVwic2V0dGluZ3MtZWRpdG9yXCI+XG4gICAgICA8cS1jYXJkLXNlY3Rpb24+XG4gICAgICAgIDxkaXZcbiAgICAgICAgY2xhc3M9XCJ0ZXh0LWg2XCI+XG4gICAgICAgICAgU2V0dGluZ3NcbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1zZXBhcmF0b3IgLz5cblxuICAgICAgPHEtYmFkZ2UgY29sb3I9XCJwcmltYXJ5XCI+XG4gICAgICAgIFpvb20gc2Vuc2l0aXZpdHk6IHt7IGlzdG9yZS5zZXR0aW5ncy56b29tU3RlcCB9fSAoMC4wNSB0byAwLjUpXG4gICAgICA8L3EtYmFkZ2U+XG5cbiAgICAgIDxxLXNsaWRlclxuICAgICAgICBjbGFzcz1cInEtcHktbGdcIlxuICAgICAgICA6bWluPVwiMC4wNVwiXG4gICAgICAgIDptYXg9XCIwLjVcIlxuICAgICAgICA6c3RlcD1cIjAuMDVcIlxuICAgICAgICBsYWJlbFxuICAgICAgICBsYWJlbC1hbHdheXNcbiAgICAgICAgc3dpdGNoLWxhYmVsLXNpZGVcbiAgICAgICAgdi1tb2RlbD1cImlzdG9yZS5zZXR0aW5ncy56b29tU3RlcFwiXG4gICAgICAgIC8+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJjb2xcIj5cblxuICAgICAgICA8cS1jaGVja2JveFxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgbGFiZWw9XCJUb3VjaCBsb2NrXCJcbiAgICAgICAgICB2LW1vZGVsPVwiaXN0b3JlLnNldHRpbmdzLnpvb21Ub3VjaExvY2tcIlxuICAgICAgICAgID5cbiAgICAgICAgICA8cS10b29sdGlwPldoZW4gdHJ1ZSwgcGFuIG9yIHpvb20gcmVxdWlyZXMgdG91Y2ggdXNpbmcgdHdvIGZpbmdlcnMuPC9xLXRvb2x0aXA+XG4gICAgICAgIDwvcS1jaGVja2JveD5cblxuICAgICAgICA8cS1jaGVja2JveFxuICAgICAgICAgIGRlbnNlXG4gICAgICAgICAgbGFiZWw9XCJXaGVlbCBsb2NrXCJcbiAgICAgICAgICB2LW1vZGVsPVwiaXN0b3JlLnNldHRpbmdzLnpvb21XaGVlbExvY2tcIj5cbiAgICAgICAgICA8cS10b29sdGlwPldoZW4gdHJ1ZSwgem9vbSB1c2luZyB3aGVlbCBpcyBkaXNhYmxlZCB1bnRpbCBDb250cm9sIGlzIHByZXNzZWQuLjwvcS10b29sdGlwPlxuICAgICAgICA8L3EtY2hlY2tib3g+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPHEtY2FyZC1hY3Rpb25zIGFsaWduPVwicmlnaHRcIj5cbiAgICAgICAgPHEtYnRuIGNvbG9yPVwicHJpbWFyeVwiIGxhYmVsPVwiT0tcIiBAY2xpY2s9XCJvbkRpYWxvZ09LXCIgLz5cbiAgICAgIDwvcS1jYXJkLWFjdGlvbnM+XG4gICAgPC9xLWNhcmQ+XG4gIDwvcS1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG5pbXBvcnQgeyB1c2VEaWFsb2dQbHVnaW5Db21wb25lbnQgfSBmcm9tICdxdWFzYXInXG5pbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5cbmRlZmluZUVtaXRzKFtcbiAgICAuLi51c2VEaWFsb2dQbHVnaW5Db21wb25lbnQuZW1pdHNcbl0pXG5cbmNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuY29uc3QgeyBkaWFsb2dSZWYsIG9uRGlhbG9nSGlkZSwgb25EaWFsb2dPSyB9ID0gdXNlRGlhbG9nUGx1Z2luQ29tcG9uZW50KClcbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLnNldHRpbmdzLWVkaXRvciB7XG4gICAgbWluLXdpZHRoOiA2MDBweDtcbn1cbjwvc3R5bGU+XG4iLCIvKiEgTmFub1BvcCAyLjQuMiBNSVQgfCBodHRwczovL2dpdGh1Yi5jb20vU2ltb253ZXAvbmFub3BvcCAqL1xuY29uc3QgTiA9IFwiMi40LjJcIiwgSSA9IHtcbiAgdmFyaWFudEZsaXBPcmRlcjogeyBzdGFydDogXCJzbWVcIiwgbWlkZGxlOiBcIm1zZVwiLCBlbmQ6IFwiZW1zXCIgfSxcbiAgcG9zaXRpb25GbGlwT3JkZXI6IHsgdG9wOiBcInRicmxcIiwgcmlnaHQ6IFwicmx0YlwiLCBib3R0b206IFwiYnRybFwiLCBsZWZ0OiBcImxyYnRcIiB9LFxuICBwb3NpdGlvbjogXCJib3R0b21cIixcbiAgbWFyZ2luOiA4LFxuICBwYWRkaW5nOiAwXG59LCBKID0gKG4sIGksIG0pID0+IHtcbiAgY29uc3Qge1xuICAgIGNvbnRhaW5lcjogcixcbiAgICBhcnJvdzogYSxcbiAgICBtYXJnaW46IGUsXG4gICAgcGFkZGluZzogbCxcbiAgICBwb3NpdGlvbjogVixcbiAgICB2YXJpYW50RmxpcE9yZGVyOiBDLFxuICAgIHBvc2l0aW9uRmxpcE9yZGVyOiBNXG4gIH0gPSB7XG4gICAgY29udGFpbmVyOiBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksXG4gICAgLi4uSSxcbiAgICAuLi5tXG4gIH0sIHsgbGVmdDogRiwgdG9wOiBLIH0gPSBpLnN0eWxlO1xuICBpLnN0eWxlLmxlZnQgPSBcIjBcIiwgaS5zdHlsZS50b3AgPSBcIjBcIjtcbiAgY29uc3QgdCA9IG4uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksIG8gPSBpLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLCBQID0ge1xuICAgIHQ6IHQudG9wIC0gby5oZWlnaHQgLSBlLFxuICAgIGI6IHQuYm90dG9tICsgZSxcbiAgICByOiB0LnJpZ2h0ICsgZSxcbiAgICBsOiB0LmxlZnQgLSBvLndpZHRoIC0gZVxuICB9LCBSID0ge1xuICAgIHZzOiB0LmxlZnQsXG4gICAgdm06IHQubGVmdCArIHQud2lkdGggLyAyIC0gby53aWR0aCAvIDIsXG4gICAgdmU6IHQubGVmdCArIHQud2lkdGggLSBvLndpZHRoLFxuICAgIGhzOiB0LnRvcCxcbiAgICBobTogdC5ib3R0b20gLSB0LmhlaWdodCAvIDIgLSBvLmhlaWdodCAvIDIsXG4gICAgaGU6IHQuYm90dG9tIC0gby5oZWlnaHRcbiAgfSwgWyQsIEUgPSBcIm1pZGRsZVwiXSA9IFYuc3BsaXQoXCItXCIpLCBMID0gTVskXSwgaiA9IENbRV0sIHsgdG9wOiB5LCBsZWZ0OiB4LCBib3R0b206IEIsIHJpZ2h0OiBPIH0gPSByO1xuICBmb3IgKGNvbnN0IGMgb2YgTCkge1xuICAgIGNvbnN0IHMgPSBjID09PSBcInRcIiB8fCBjID09PSBcImJcIjtcbiAgICBsZXQgcCA9IFBbY107XG4gICAgY29uc3QgW2QsIGddID0gcyA/IFtcInRvcFwiLCBcImxlZnRcIl0gOiBbXCJsZWZ0XCIsIFwidG9wXCJdLCBbdSwgdl0gPSBzID8gW28uaGVpZ2h0LCBvLndpZHRoXSA6IFtvLndpZHRoLCBvLmhlaWdodF0sIFt6LCBUXSA9IHMgPyBbQiwgT10gOiBbTywgQl0sIFtILCBrXSA9IHMgPyBbeSwgeF0gOiBbeCwgeV07XG4gICAgaWYgKCEocCA8IEggfHwgcCArIHUgKyBsID4geikpXG4gICAgICBmb3IgKGNvbnN0IGIgb2Ygaikge1xuICAgICAgICBsZXQgZiA9IFJbKHMgPyBcInZcIiA6IFwiaFwiKSArIGJdO1xuICAgICAgICBpZiAoIShmIDwgayB8fCBmICsgdiArIGwgPiBUKSkge1xuICAgICAgICAgIGlmIChmIC09IG9bZ10sIHAgLT0gb1tkXSwgaS5zdHlsZVtnXSA9IGAke2Z9cHhgLCBpLnN0eWxlW2RdID0gYCR7cH1weGAsIGEpIHtcbiAgICAgICAgICAgIGNvbnN0IHcgPSBzID8gdC53aWR0aCAvIDIgOiB0LmhlaWdodCAvIDIsIGggPSB2IC8gMiwgUyA9IHcgPiBoLCBxID0ge1xuICAgICAgICAgICAgICBzOiBTID8gaCA6IHcsXG4gICAgICAgICAgICAgIG06IGgsXG4gICAgICAgICAgICAgIGU6IFMgPyBoIDogdiAtIHdcbiAgICAgICAgICAgIH0sIEEgPSB7XG4gICAgICAgICAgICAgIHQ6IHUsXG4gICAgICAgICAgICAgIGI6IDAsXG4gICAgICAgICAgICAgIHI6IDAsXG4gICAgICAgICAgICAgIGw6IHVcbiAgICAgICAgICAgIH0sIEQgPSBmICsgcVtiXSwgRyA9IHAgKyBBW2NdO1xuICAgICAgICAgICAgYS5zdHlsZVtnXSA9IGAke0R9cHhgLCBhLnN0eWxlW2RdID0gYCR7R31weGA7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiBjICsgYjtcbiAgICAgICAgfVxuICAgICAgfVxuICB9XG4gIHJldHVybiBpLnN0eWxlLmxlZnQgPSBGLCBpLnN0eWxlLnRvcCA9IEssIG51bGw7XG59LCBRID0gKG4sIGksIG0pID0+IHtcbiAgY29uc3QgciA9IHR5cGVvZiBuID09IFwib2JqZWN0XCIgJiYgIShuIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpID8gbiA6IHsgcmVmZXJlbmNlOiBuLCBwb3BwZXI6IGksIC4uLm0gfTtcbiAgcmV0dXJuIHtcbiAgICAvKipcbiAgICAgKiBSZXBvc2l0aW9ucyB0aGUgY3VycmVudCBwb3BwZXIuXG4gICAgICogQHBhcmFtIG9wdGlvbnMgT3B0aW9uYWwgb3B0aW9ucyB3aGljaCBnZXQgbWVyZ2VkIHdpdGggdGhlIGN1cnJlbnQgb25lcy5cbiAgICAgKi9cbiAgICB1cGRhdGUoYSA9IHIpIHtcbiAgICAgIGNvbnN0IHsgcmVmZXJlbmNlOiBlLCBwb3BwZXI6IGwgfSA9IE9iamVjdC5hc3NpZ24ociwgYSk7XG4gICAgICBpZiAoIWwgfHwgIWUpXG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIlBvcHBlci0gb3IgcmVmZXJlbmNlLWVsZW1lbnQgbWlzc2luZy5cIik7XG4gICAgICByZXR1cm4gSihlLCBsLCByKTtcbiAgICB9XG4gIH07XG59O1xuZXhwb3J0IHtcbiAgUSBhcyBjcmVhdGVQb3BwZXIsXG4gIEkgYXMgZGVmYXVsdHMsXG4gIEogYXMgcmVwb3NpdGlvbixcbiAgTiBhcyB2ZXJzaW9uXG59O1xuLy8jIHNvdXJjZU1hcHBpbmdVUkw9bmFub3BvcC5tanMubWFwXG4iLCIvLyBSb2JlcnQgUGVubmVyJ3MgZWFzZUluT3V0UXVhZFxuXG4vLyBmaW5kIHRoZSByZXN0IG9mIGhpcyBlYXNpbmcgZnVuY3Rpb25zIGhlcmU6IGh0dHA6Ly9yb2JlcnRwZW5uZXIuY29tL2Vhc2luZy9cbi8vIGZpbmQgdGhlbSBleHBvcnRlZCBmb3IgRVM2IGNvbnN1bXB0aW9uIGhlcmU6IGh0dHBzOi8vZ2l0aHViLmNvbS9qYXhnZWxsZXIvZXouanNcblxudmFyIGVhc2VJbk91dFF1YWQgPSBmdW5jdGlvbiBlYXNlSW5PdXRRdWFkKHQsIGIsIGMsIGQpIHtcbiAgdCAvPSBkIC8gMjtcbiAgaWYgKHQgPCAxKSByZXR1cm4gYyAvIDIgKiB0ICogdCArIGI7XG4gIHQtLTtcbiAgcmV0dXJuIC1jIC8gMiAqICh0ICogKHQgLSAyKSAtIDEpICsgYjtcbn07XG5cbnZhciBfdHlwZW9mID0gdHlwZW9mIFN5bWJvbCA9PT0gXCJmdW5jdGlvblwiICYmIHR5cGVvZiBTeW1ib2wuaXRlcmF0b3IgPT09IFwic3ltYm9sXCIgPyBmdW5jdGlvbiAob2JqKSB7XG4gIHJldHVybiB0eXBlb2Ygb2JqO1xufSA6IGZ1bmN0aW9uIChvYmopIHtcbiAgcmV0dXJuIG9iaiAmJiB0eXBlb2YgU3ltYm9sID09PSBcImZ1bmN0aW9uXCIgJiYgb2JqLmNvbnN0cnVjdG9yID09PSBTeW1ib2wgJiYgb2JqICE9PSBTeW1ib2wucHJvdG90eXBlID8gXCJzeW1ib2xcIiA6IHR5cGVvZiBvYmo7XG59O1xuXG52YXIganVtcGVyID0gZnVuY3Rpb24ganVtcGVyKCkge1xuICAvLyBwcml2YXRlIHZhcmlhYmxlIGNhY2hlXG4gIC8vIG5vIHZhcmlhYmxlcyBhcmUgY3JlYXRlZCBkdXJpbmcgYSBqdW1wLCBwcmV2ZW50aW5nIG1lbW9yeSBsZWFrc1xuXG4gIHZhciBlbGVtZW50ID0gdm9pZCAwOyAvLyBlbGVtZW50IHRvIHNjcm9sbCB0byAgICAgICAgICAgICAgICAgICAobm9kZSlcblxuICB2YXIgc3RhcnQgPSB2b2lkIDA7IC8vIHdoZXJlIHNjcm9sbCBzdGFydHMgICAgICAgICAgICAgICAgICAgIChweClcbiAgdmFyIHN0b3AgPSB2b2lkIDA7IC8vIHdoZXJlIHNjcm9sbCBzdG9wcyAgICAgICAgICAgICAgICAgICAgIChweClcblxuICB2YXIgb2Zmc2V0ID0gdm9pZCAwOyAvLyBhZGp1c3RtZW50IGZyb20gdGhlIHN0b3AgcG9zaXRpb24gICAgICAocHgpXG4gIHZhciBlYXNpbmcgPSB2b2lkIDA7IC8vIGVhc2luZyBmdW5jdGlvbiAgICAgICAgICAgICAgICAgICAgICAgIChmdW5jdGlvbilcbiAgdmFyIGExMXkgPSB2b2lkIDA7IC8vIGFjY2Vzc2liaWxpdHkgc3VwcG9ydCBmbGFnICAgICAgICAgICAgIChib29sZWFuKVxuXG4gIHZhciBkaXN0YW5jZSA9IHZvaWQgMDsgLy8gZGlzdGFuY2Ugb2Ygc2Nyb2xsICAgICAgICAgICAgICAgICAgICAgKHB4KVxuICB2YXIgZHVyYXRpb24gPSB2b2lkIDA7IC8vIHNjcm9sbCBkdXJhdGlvbiAgICAgICAgICAgICAgICAgICAgICAgIChtcylcblxuICB2YXIgdGltZVN0YXJ0ID0gdm9pZCAwOyAvLyB0aW1lIHNjcm9sbCBzdGFydGVkICAgICAgICAgICAgICAgICAgICAobXMpXG4gIHZhciB0aW1lRWxhcHNlZCA9IHZvaWQgMDsgLy8gdGltZSBzcGVudCBzY3JvbGxpbmcgdGh1cyBmYXIgICAgICAgICAgKG1zKVxuXG4gIHZhciBuZXh0ID0gdm9pZCAwOyAvLyBuZXh0IHNjcm9sbCBwb3NpdGlvbiAgICAgICAgICAgICAgICAgICAocHgpXG5cbiAgdmFyIGNhbGxiYWNrID0gdm9pZCAwOyAvLyB0byBjYWxsIHdoZW4gZG9uZSBzY3JvbGxpbmcgICAgICAgICAgICAoZnVuY3Rpb24pXG5cbiAgLy8gc2Nyb2xsIHBvc2l0aW9uIGhlbHBlclxuXG4gIGZ1bmN0aW9uIGxvY2F0aW9uKCkge1xuICAgIHJldHVybiB3aW5kb3cuc2Nyb2xsWSB8fCB3aW5kb3cucGFnZVlPZmZzZXQ7XG4gIH1cblxuICAvLyBlbGVtZW50IG9mZnNldCBoZWxwZXJcblxuICBmdW5jdGlvbiB0b3AoZWxlbWVudCkge1xuICAgIHJldHVybiBlbGVtZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLnRvcCArIHN0YXJ0O1xuICB9XG5cbiAgLy8gckFGIGxvb3AgaGVscGVyXG5cbiAgZnVuY3Rpb24gbG9vcCh0aW1lQ3VycmVudCkge1xuICAgIC8vIHN0b3JlIHRpbWUgc2Nyb2xsIHN0YXJ0ZWQsIGlmIG5vdCBzdGFydGVkIGFscmVhZHlcbiAgICBpZiAoIXRpbWVTdGFydCkge1xuICAgICAgdGltZVN0YXJ0ID0gdGltZUN1cnJlbnQ7XG4gICAgfVxuXG4gICAgLy8gZGV0ZXJtaW5lIHRpbWUgc3BlbnQgc2Nyb2xsaW5nIHNvIGZhclxuICAgIHRpbWVFbGFwc2VkID0gdGltZUN1cnJlbnQgLSB0aW1lU3RhcnQ7XG5cbiAgICAvLyBjYWxjdWxhdGUgbmV4dCBzY3JvbGwgcG9zaXRpb25cbiAgICBuZXh0ID0gZWFzaW5nKHRpbWVFbGFwc2VkLCBzdGFydCwgZGlzdGFuY2UsIGR1cmF0aW9uKTtcblxuICAgIC8vIHNjcm9sbCB0byBpdFxuICAgIHdpbmRvdy5zY3JvbGxUbygwLCBuZXh0KTtcblxuICAgIC8vIGNoZWNrIHByb2dyZXNzXG4gICAgdGltZUVsYXBzZWQgPCBkdXJhdGlvbiA/IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCkgLy8gY29udGludWUgc2Nyb2xsIGxvb3BcbiAgICA6IGRvbmUoKTsgLy8gc2Nyb2xsaW5nIGlzIGRvbmVcbiAgfVxuXG4gIC8vIHNjcm9sbCBmaW5pc2hlZCBoZWxwZXJcblxuICBmdW5jdGlvbiBkb25lKCkge1xuICAgIC8vIGFjY291bnQgZm9yIHJBRiB0aW1lIHJvdW5kaW5nIGluYWNjdXJhY2llc1xuICAgIHdpbmRvdy5zY3JvbGxUbygwLCBzdGFydCArIGRpc3RhbmNlKTtcblxuICAgIC8vIGlmIHNjcm9sbGluZyB0byBhbiBlbGVtZW50LCBhbmQgYWNjZXNzaWJpbGl0eSBpcyBlbmFibGVkXG4gICAgaWYgKGVsZW1lbnQgJiYgYTExeSkge1xuICAgICAgLy8gYWRkIHRhYmluZGV4IGluZGljYXRpbmcgcHJvZ3JhbW1hdGljIGZvY3VzXG4gICAgICBlbGVtZW50LnNldEF0dHJpYnV0ZSgndGFiaW5kZXgnLCAnLTEnKTtcblxuICAgICAgLy8gZm9jdXMgdGhlIGVsZW1lbnRcbiAgICAgIGVsZW1lbnQuZm9jdXMoKTtcbiAgICB9XG5cbiAgICAvLyBpZiBpdCBleGlzdHMsIGZpcmUgdGhlIGNhbGxiYWNrXG4gICAgaWYgKHR5cGVvZiBjYWxsYmFjayA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgY2FsbGJhY2soKTtcbiAgICB9XG5cbiAgICAvLyByZXNldCB0aW1lIGZvciBuZXh0IGp1bXBcbiAgICB0aW1lU3RhcnQgPSBmYWxzZTtcbiAgfVxuXG4gIC8vIEFQSVxuXG4gIGZ1bmN0aW9uIGp1bXAodGFyZ2V0KSB7XG4gICAgdmFyIG9wdGlvbnMgPSBhcmd1bWVudHMubGVuZ3RoID4gMSAmJiBhcmd1bWVudHNbMV0gIT09IHVuZGVmaW5lZCA/IGFyZ3VtZW50c1sxXSA6IHt9O1xuXG4gICAgLy8gcmVzb2x2ZSBvcHRpb25zLCBvciB1c2UgZGVmYXVsdHNcbiAgICBkdXJhdGlvbiA9IG9wdGlvbnMuZHVyYXRpb24gfHwgMTAwMDtcbiAgICBvZmZzZXQgPSBvcHRpb25zLm9mZnNldCB8fCAwO1xuICAgIGNhbGxiYWNrID0gb3B0aW9ucy5jYWxsYmFjazsgLy8gXCJ1bmRlZmluZWRcIiBpcyBhIHN1aXRhYmxlIGRlZmF1bHQsIGFuZCB3b24ndCBiZSBjYWxsZWRcbiAgICBlYXNpbmcgPSBvcHRpb25zLmVhc2luZyB8fCBlYXNlSW5PdXRRdWFkO1xuICAgIGExMXkgPSBvcHRpb25zLmExMXkgfHwgZmFsc2U7XG5cbiAgICAvLyBjYWNoZSBzdGFydGluZyBwb3NpdGlvblxuICAgIHN0YXJ0ID0gbG9jYXRpb24oKTtcblxuICAgIC8vIHJlc29sdmUgdGFyZ2V0XG4gICAgc3dpdGNoICh0eXBlb2YgdGFyZ2V0ID09PSAndW5kZWZpbmVkJyA/ICd1bmRlZmluZWQnIDogX3R5cGVvZih0YXJnZXQpKSB7XG4gICAgICAvLyBzY3JvbGwgZnJvbSBjdXJyZW50IHBvc2l0aW9uXG4gICAgICBjYXNlICdudW1iZXInOlxuICAgICAgICBlbGVtZW50ID0gdW5kZWZpbmVkOyAvLyBubyBlbGVtZW50IHRvIHNjcm9sbCB0b1xuICAgICAgICBhMTF5ID0gZmFsc2U7IC8vIG1ha2Ugc3VyZSBhY2Nlc3NpYmlsaXR5IGlzIG9mZlxuICAgICAgICBzdG9wID0gc3RhcnQgKyB0YXJnZXQ7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICAvLyBzY3JvbGwgdG8gZWxlbWVudCAobm9kZSlcbiAgICAgIC8vIGJvdW5kaW5nIHJlY3QgaXMgcmVsYXRpdmUgdG8gdGhlIHZpZXdwb3J0XG4gICAgICBjYXNlICdvYmplY3QnOlxuICAgICAgICBlbGVtZW50ID0gdGFyZ2V0O1xuICAgICAgICBzdG9wID0gdG9wKGVsZW1lbnQpO1xuICAgICAgICBicmVhaztcblxuICAgICAgLy8gc2Nyb2xsIHRvIGVsZW1lbnQgKHNlbGVjdG9yKVxuICAgICAgLy8gYm91bmRpbmcgcmVjdCBpcyByZWxhdGl2ZSB0byB0aGUgdmlld3BvcnRcbiAgICAgIGNhc2UgJ3N0cmluZyc6XG4gICAgICAgIGVsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKHRhcmdldCk7XG4gICAgICAgIHN0b3AgPSB0b3AoZWxlbWVudCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIC8vIHJlc29sdmUgc2Nyb2xsIGRpc3RhbmNlLCBhY2NvdW50aW5nIGZvciBvZmZzZXRcbiAgICBkaXN0YW5jZSA9IHN0b3AgLSBzdGFydCArIG9mZnNldDtcblxuICAgIC8vIHJlc29sdmUgZHVyYXRpb25cbiAgICBzd2l0Y2ggKF90eXBlb2Yob3B0aW9ucy5kdXJhdGlvbikpIHtcbiAgICAgIC8vIG51bWJlciBpbiBtc1xuICAgICAgY2FzZSAnbnVtYmVyJzpcbiAgICAgICAgZHVyYXRpb24gPSBvcHRpb25zLmR1cmF0aW9uO1xuICAgICAgICBicmVhaztcblxuICAgICAgLy8gZnVuY3Rpb24gcGFzc2VkIHRoZSBkaXN0YW5jZSBvZiB0aGUgc2Nyb2xsXG4gICAgICBjYXNlICdmdW5jdGlvbic6XG4gICAgICAgIGR1cmF0aW9uID0gb3B0aW9ucy5kdXJhdGlvbihkaXN0YW5jZSk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIC8vIHN0YXJ0IHRoZSBsb29wXG4gICAgd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcbiAgfVxuXG4gIC8vIGV4cG9zZSBvbmx5IHRoZSBqdW1wIG1ldGhvZFxuICByZXR1cm4ganVtcDtcbn07XG5cbi8vIGV4cG9ydCBzaW5nbGV0b25cblxudmFyIHNpbmdsZXRvbiA9IGp1bXBlcigpO1xuXG5leHBvcnQgZGVmYXVsdCBzaW5nbGV0b247XG4iLCJpbXBvcnQgeyBkZWZpbmVDb21wb25lbnQgYXMgYmUsIGNvbXB1dGVkIGFzIHYsIHJlZiBhcyBkLCByZWFjdGl2ZSBhcyB1ZSwgb25Nb3VudGVkIGFzIFNlLCBvblVubW91bnRlZCBhcyB3ZSwgd2F0Y2ggYXMgVGUsIG5leHRUaWNrIGFzIE4sIGNyZWF0ZUJsb2NrIGFzIGtlLCBvcGVuQmxvY2sgYXMgdywgVGVsZXBvcnQgYXMgJGUsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBULCBub3JtYWxpemVDbGFzcyBhcyBMZSwgbm9ybWFsaXplU3R5bGUgYXMgeGUsIGNyZWF0ZUVsZW1lbnRCbG9jayBhcyBMLCBjcmVhdGVDb21tZW50Vk5vZGUgYXMgeCwgcmVuZGVyU2xvdCBhcyBzZSwgdG9EaXNwbGF5U3RyaW5nIGFzIEMsIHdpdGhNb2RpZmllcnMgYXMgVSB9IGZyb20gXCJ2dWVcIjtcbmltcG9ydCB7IGNyZWF0ZVBvcHBlciBhcyBDZSB9IGZyb20gXCJuYW5vcG9wXCI7XG5pbXBvcnQgQWUgZnJvbSBcImp1bXAuanNcIjtcbmNvbnN0IEVlID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQsIG8gKiBlICogZSArIG4pLCBCZSA9IChlLCBuLCBvLCB0KSA9PiAoZSAvPSB0LCAtbyAqIGUgKiAoZSAtIDIpICsgbiksIGllID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQgLyAyLCBlIDwgMSA/IG8gLyAyICogZSAqIGUgKyBuIDogKGUtLSwgLW8gLyAyICogKGUgKiAoZSAtIDIpIC0gMSkgKyBuKSksIERlID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQsIG8gKiBlICogZSAqIGUgKyBuKSwgamUgPSAoZSwgbiwgbywgdCkgPT4gKGUgLz0gdCwgZS0tLCBvICogKGUgKiBlICogZSArIDEpICsgbiksIEllID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQgLyAyLCBlIDwgMSA/IG8gLyAyICogZSAqIGUgKiBlICsgbiA6IChlIC09IDIsIG8gLyAyICogKGUgKiBlICogZSArIDIpICsgbikpLCBPZSA9IChlLCBuLCBvLCB0KSA9PiAoZSAvPSB0LCBvICogZSAqIGUgKiBlICogZSArIG4pLCBQZSA9IChlLCBuLCBvLCB0KSA9PiAoZSAvPSB0LCBlLS0sIC1vICogKGUgKiBlICogZSAqIGUgLSAxKSArIG4pLCBfZSA9IChlLCBuLCBvLCB0KSA9PiAoZSAvPSB0IC8gMiwgZSA8IDEgPyBvIC8gMiAqIGUgKiBlICogZSAqIGUgKyBuIDogKGUgLT0gMiwgLW8gLyAyICogKGUgKiBlICogZSAqIGUgLSAyKSArIG4pKSwgTmUgPSAoZSwgbiwgbywgdCkgPT4gKGUgLz0gdCwgbyAqIGUgKiBlICogZSAqIGUgKiBlICsgbiksIHFlID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQsIGUtLSwgbyAqIChlICogZSAqIGUgKiBlICogZSArIDEpICsgbiksIE1lID0gKGUsIG4sIG8sIHQpID0+IChlIC89IHQgLyAyLCBlIDwgMSA/IG8gLyAyICogZSAqIGUgKiBlICogZSAqIGUgKyBuIDogKGUgLT0gMiwgbyAvIDIgKiAoZSAqIGUgKiBlICogZSAqIGUgKyAyKSArIG4pKSwgUWUgPSB7XG4gIGVhc2VJblF1YWQ6IEVlLFxuICBlYXNlT3V0UXVhZDogQmUsXG4gIGVhc2VJbk91dFF1YWQ6IGllLFxuICBlYXNlSW5DdWJpYzogRGUsXG4gIGVhc2VPdXRDdWJpYzogamUsXG4gIGVhc2VJbk91dEN1YmljOiBJZSxcbiAgZWFzZUluUXVhcnQ6IE9lLFxuICBlYXNlT3V0UXVhcnQ6IFBlLFxuICBlYXNlSW5PdXRRdWFydDogX2UsXG4gIGVhc2VJblF1aW50OiBOZSxcbiAgZWFzZU91dFF1aW50OiBxZSxcbiAgZWFzZUluT3V0UXVpbnQ6IE1lXG59LCB6ZSA9IFtcImRhdGEtaGlkZGVuXCJdLCBWZSA9IFtcImlkXCIsIFwiZGF0YS1oaWRkZW5cIl0sIFJlID0gW1wiaWRcIiwgXCJhcmlhLW1vZGFsXCIsIFwiYXJpYS1sYWJlbFwiLCBcImFyaWEtZGVzY3JpYmVkYnlcIiwgXCJ0YWJpbmRleFwiLCBcImRhdGEtaGlkZGVuXCJdLCBGZSA9IHtcbiAga2V5OiAwLFxuICByb2xlOiBcInN0YXR1c1wiLFxuICBcImFyaWEtbGl2ZVwiOiBcInBvbGl0ZVwiLFxuICBcImFyaWEtYXRvbWljXCI6IFwidHJ1ZVwiLFxuICBjbGFzczogXCJ2anQtc3Itb25seVwiXG59LCBIZSA9IFtcImlkXCJdLCBVZSA9IFtcImlkXCIsIFwiaW5uZXJIVE1MXCJdLCBHZSA9IHsgY2xhc3M6IFwidmp0LWFjdGlvbnNcIiB9LCBLZSA9IFtcImFyaWEtbGFiZWxcIl0sIEplID0gW1wiYXJpYS1sYWJlbFwiXSwgV2UgPSBbXCJhcmlhLWxhYmVsXCJdLCB0dCA9IC8qIEBfX1BVUkVfXyAqLyBiZSh7XG4gIF9fbmFtZTogXCJWVG91clwiLFxuICBwcm9wczoge1xuICAgIG5hbWU6IHsgZGVmYXVsdDogXCJ0b3VyXCIgfSxcbiAgICBzdGVwczoge30sXG4gICAgYmFja2Ryb3A6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITEgfSxcbiAgICBhdXRvU3RhcnQ6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITEgfSxcbiAgICBzdGFydERlbGF5OiB7IGRlZmF1bHQ6IDAgfSxcbiAgICBoaWdobGlnaHQ6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITEgfSxcbiAgICBtYXJnaW46IHsgZGVmYXVsdDogOCB9LFxuICAgIGJ1dHRvbkxhYmVsczoge30sXG4gICAgc2F2ZVRvTG9jYWxTdG9yYWdlOiB7IGRlZmF1bHQ6IFwibmV2ZXJcIiB9LFxuICAgIGhpZGVTa2lwOiB7IHR5cGU6IEJvb2xlYW4sIGRlZmF1bHQ6ICExIH0sXG4gICAgaGlkZUFycm93OiB7IHR5cGU6IEJvb2xlYW4sIGRlZmF1bHQ6ICExIH0sXG4gICAgbm9TY3JvbGw6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITEgfSxcbiAgICByZXNpemVUaW1lb3V0OiB7IGRlZmF1bHQ6IDI1MCB9LFxuICAgIGRlZmF1bHRQbGFjZW1lbnQ6IHsgZGVmYXVsdDogXCJyaWdodFwiIH0sXG4gICAganVtcE9wdGlvbnM6IHt9LFxuICAgIGVuYWJsZUExMXk6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITEgfSxcbiAgICBrZXlib2FyZE5hdjogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiAhMCB9LFxuICAgIGFyaWFMYWJlbDogeyBkZWZhdWx0OiBcIkd1aWRlZCB0b3VyXCIgfSxcbiAgICB0ZWxlcG9ydERlbGF5OiB7IGRlZmF1bHQ6IDEwMCB9LFxuICAgIHJlc3RhcnRPblByb3BDaGFuZ2U6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogITAgfVxuICB9LFxuICBlbWl0czogW1wib25Ub3VyU3RhcnRcIiwgXCJvblRvdXJFbmRcIiwgXCJvblRvdXJTdGVwXCJdLFxuICBzZXR1cChlLCB7IGV4cG9zZTogbiwgZW1pdDogbyB9KSB7XG4gICAgY29uc3QgdCA9IGUsIHEgPSBvLCBrID0gdigoKSA9PiB0Lm5hbWUgPyBgdmp0LSR7dC5uYW1lfWAgOiBcInZqdC10b3VyXCIpLCBoID0gZCgpLCBsID0gZCgwKSwgaSA9IGQoMCksIHAgPSBkKDEpLCBnID0gdigoKSA9PiB0LnN0ZXBzW2wudmFsdWVdKSwgY2UgPSB2KCgpID0+IHQuc3RlcHNbaS52YWx1ZV0pLCB2ZSA9IHYoKCkgPT4gdC5zdGVwc1twLnZhbHVlXSksIEcgPSB1ZSh7XG4gICAgICBjdXJyZW50U3RlcDogbCxcbiAgICAgIGxhc3RTdGVwOiBpLFxuICAgICAgbmV4dFN0ZXA6IHAsXG4gICAgICBnZXRDdXJyZW50U3RlcDogZyxcbiAgICAgIGdldExhc3RTdGVwOiBjZSxcbiAgICAgIGdldE5leHRTdGVwOiB2ZVxuICAgIH0pLCBLID0gdihcbiAgICAgICgpID0+IGwudmFsdWUgPT09IHQuc3RlcHMubGVuZ3RoIC0gMVxuICAgICksIEogPSB2KCgpID0+IEsudmFsdWUgPyB0LmJ1dHRvbkxhYmVscz8uZG9uZSA/PyBcIkRvbmVcIiA6IHQuYnV0dG9uTGFiZWxzPy5uZXh0ID8/IFwiTmV4dFwiKSwgQSA9IGQoXCJcIiksIHMgPSBkKCExKSwgTSA9IGQoITEpLCBkZSA9IGQoXCJyaWdodFwiKSwgZiA9IGQoITEpLCBRID0gdigoKSA9PiB0Lm5hbWUgPyBgdmp0LSR7dC5uYW1lfWAgOiBcInZqdFwiKSwgRSA9IHYoKCkgPT4gYCR7US52YWx1ZX0tdmp0LXRvb2x0aXBgKSwgVyA9IHYoKCkgPT4gYCR7US52YWx1ZX0tdmp0LWJhY2tkcm9wYCksIGZlID0gdigoKSA9PiBgJHtRLnZhbHVlfS12anQtYXJyb3dgKSwgeSA9IHYoXG4gICAgICAoKSA9PiB0Lm5hbWUgPyBgJHt0Lm5hbWV9dmp0LWhpZ2hsaWdodGAgOiBcInZqdC1oaWdobGlnaHRcIlxuICAgICksIG0gPSBkKCksIFggPSBkKCk7XG4gICAgbGV0IEIgPSBudWxsO1xuICAgIGNvbnN0IFkgPSB7XG4gICAgICBkdXJhdGlvbjogNTAwLFxuICAgICAgb2Zmc2V0OiAtMTAwXG4gICAgfSwgRCA9ICgpID0+IGxvY2FsU3RvcmFnZS5nZXRJdGVtKGsudmFsdWUpID09PSBcInRydWVcIiwgaiA9IHVlKHtcbiAgICAgIG5hbWU6IHZvaWQgMCxcbiAgICAgIHN0ZXBzUmVmOiBudWxsXG4gICAgfSksIEkgPSBhc3luYyAoKSA9PiB7XG4gICAgICBpZiAoIUQoKSkge1xuICAgICAgICBpZiAocy52YWx1ZSkge1xuICAgICAgICAgIGNvbnN0IGEgPSB0Lm5hbWUgIT09IGoubmFtZSwgciA9IHQuc3RlcHMgIT09IGouc3RlcHNSZWY7XG4gICAgICAgICAgaWYgKCEoYSB8fCByKSlcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICBiKCksIGF3YWl0IE4oKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodC5zYXZlVG9Mb2NhbFN0b3JhZ2UgPT09IFwic3RlcFwiKSB7XG4gICAgICAgICAgY29uc3QgYSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKGsudmFsdWUpO1xuICAgICAgICAgIGwudmFsdWUgPSBwYXJzZUludChhIHx8IFwiMFwiLCAxMCksIGwudmFsdWUgPiAwICYmIChpLnZhbHVlID0gTWF0aC5tYXgobC52YWx1ZSAtIDEsIDApLCBwLnZhbHVlID0gbC52YWx1ZSArIDEpO1xuICAgICAgICB9IGVsc2VcbiAgICAgICAgICBsLnZhbHVlID0gMDtcbiAgICAgICAgUiA9IHNldFRpbWVvdXQoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgIGF3YWl0IF8obC52YWx1ZSk7XG4gICAgICAgICAgY29uc3QgYSA9IGcudmFsdWU7XG4gICAgICAgICAgaWYgKCFhKSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oXCJObyBzdGVwIGRhdGEgYXZhaWxhYmxlXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCByID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgICAgIGEudGFyZ2V0XG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAoIXIpIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2FybihgVG91ciB0YXJnZXQgZWxlbWVudCBub3QgZm91bmQ6ICR7YS50YXJnZXR9YCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChhd2FpdCBuZXcgUHJvbWlzZSgodSkgPT4ge1xuICAgICAgICAgICAgRiA9IHNldFRpbWVvdXQodSwgdC50ZWxlcG9ydERlbGF5KTtcbiAgICAgICAgICB9KSwgbS52YWx1ZSB8fCAobS52YWx1ZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgICAgICBgIyR7RS52YWx1ZX1gXG4gICAgICAgICAgKSksIFgudmFsdWUgfHwgKFgudmFsdWUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgICAgICAgYCMke1cudmFsdWV9YFxuICAgICAgICAgICkpLCAhbS52YWx1ZSkge1xuICAgICAgICAgICAgY29uc29sZS53YXJuKFwiVG9vbHRpcCBlbGVtZW50IG5vdCBmb3VuZCBpbiBET01cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIHQuZW5hYmxlQTExeSAmJiB0eXBlb2YgZG9jdW1lbnQgPCBcInVcIiAmJiAoQiA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpLCBzLnZhbHVlID0gITAsIGYudmFsdWUgPSAhMCwgYXdhaXQgTigpO1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIGNvbnN0IHUgPSB0LmhpZ2hsaWdodCB8fCBhLmhpZ2hsaWdodCwgYyA9IHQubWFyZ2luIHx8ICh1ID8gMTQgOiA4KTtcbiAgICAgICAgICAgIGgudmFsdWUgPSBDZShyLCBtLnZhbHVlLCB7XG4gICAgICAgICAgICAgIHBvc2l0aW9uOiBhLnBsYWNlbWVudCB8fCB0LmRlZmF1bHRQbGFjZW1lbnQsXG4gICAgICAgICAgICAgIG1hcmdpbjogY1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGF3YWl0ICQoKSwgZi52YWx1ZSA9ICExLCB0LmVuYWJsZUExMXkgJiYgKGF3YWl0IE4oKSwgbS52YWx1ZT8uZm9jdXMoKSksIGoubmFtZSA9IHQubmFtZSwgai5zdGVwc1JlZiA9IHQuc3RlcHMsIHEoXCJvblRvdXJTdGFydFwiKTtcbiAgICAgICAgfSwgdC5zdGFydERlbGF5KTtcbiAgICAgIH1cbiAgICB9LCBiID0gKCkgPT4ge1xuICAgICAgY2xlYXJUaW1lb3V0KFIpLCBjbGVhclRpbWVvdXQoRiksIHMudmFsdWUgPSAhMSwgTS52YWx1ZSA9ICExLCBmLnZhbHVlID0gITEsIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoYC4ke3kudmFsdWV9YCkuZm9yRWFjaCgoYSkgPT4gYS5jbGFzc0xpc3QucmVtb3ZlKHkudmFsdWUpKSwgaC52YWx1ZSAmJiAoaC52YWx1ZSA9IHZvaWQgMCksIHQuZW5hYmxlQTExeSAmJiBCICYmIChCLmZvY3VzKCksIEIgPSBudWxsKTtcbiAgICB9LCBwZSA9IChhID0gITEpID0+IHtcbiAgICAgIGIoKSwgbC52YWx1ZSA9IDAsIGkudmFsdWUgPSAwLCBwLnZhbHVlID0gMSwgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oay52YWx1ZSksIGEgJiYgSSgpO1xuICAgIH0sIE8gPSBhc3luYyAoKSA9PiB7XG4gICAgICBpZiAoYXdhaXQgXyhwLnZhbHVlKSwgZi52YWx1ZSA9ICEwLCBpLnZhbHVlID0gbC52YWx1ZSwgbC52YWx1ZSsrLCBsLnZhbHVlID4gdC5zdGVwcy5sZW5ndGggLSAxKSB7XG4gICAgICAgIFMoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgcC52YWx1ZSA9IGwudmFsdWUgKyAxLCBhd2FpdCAkKCksIGYudmFsdWUgPSAhMTtcbiAgICB9LCBQID0gYXN5bmMgKCkgPT4ge1xuICAgICAgaWYgKGF3YWl0IF8oaS52YWx1ZSksIGYudmFsdWUgPSAhMCwgbC52YWx1ZSA9IGkudmFsdWUsIGkudmFsdWUgPSBNYXRoLm1heChpLnZhbHVlIC0gMSwgMCksIGwudmFsdWUgPCAwKSB7XG4gICAgICAgIFMoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgcC52YWx1ZSA9IGwudmFsdWUgKyAxLCBhd2FpdCAkKCksIGYudmFsdWUgPSAhMTtcbiAgICB9LCBTID0gKCkgPT4ge1xuICAgICAgYigpLCB0LnNhdmVUb0xvY2FsU3RvcmFnZSAhPT0gXCJuZXZlclwiICYmIGxvY2FsU3RvcmFnZS5zZXRJdGVtKGsudmFsdWUsIFwidHJ1ZVwiKSwgcShcIm9uVG91ckVuZFwiKTtcbiAgICB9LCBtZSA9IGFzeW5jIChhKSA9PiB7XG4gICAgICBpZiAoYSA8IDAgfHwgYSA+PSB0LnN0ZXBzLmxlbmd0aCkge1xuICAgICAgICBjb25zb2xlLndhcm4oYEludmFsaWQgc3RlcCBpbmRleDogJHthfWApO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBhd2FpdCBfKGEpLCBmLnZhbHVlID0gITAsIGwudmFsdWUgPSBhLCBpLnZhbHVlID0gTWF0aC5tYXgoYSAtIDEsIDApLCBwLnZhbHVlID0gYSArIDEsIGF3YWl0ICQoKSwgZi52YWx1ZSA9ICExO1xuICAgIH0sIF8gPSBhc3luYyAoYSkgPT4ge1xuICAgICAgY29uc3QgciA9IHQuc3RlcHNbYV07XG4gICAgICByPy5vbkJlZm9yZSAmJiBhd2FpdCByLm9uQmVmb3JlKCk7XG4gICAgfSwgZ2UgPSAoYSkgPT4ge1xuICAgICAgIWEgfHwgIW0udmFsdWUgfHwgKG0udmFsdWUuc2V0QXR0cmlidXRlKFwiZGF0YS1hcnJvd1wiLCBhKSwgZGUudmFsdWUgPSBhKTtcbiAgICB9LCBaID0gKCkgPT4ge1xuICAgICAgY29uc3QgYSA9IGcudmFsdWU7XG4gICAgICBpZiAoIWEgfHwgIWgudmFsdWUpIHJldHVybjtcbiAgICAgIGNvbnN0IHIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxuICAgICAgICBhLnRhcmdldFxuICAgICAgKTtcbiAgICAgIGlmICghcikgcmV0dXJuO1xuICAgICAgZWUoKSwgdGUoKTtcbiAgICAgIGNvbnN0IHUgPSBoLnZhbHVlLnVwZGF0ZSh7XG4gICAgICAgIHJlZmVyZW5jZTogcixcbiAgICAgICAgcG9zaXRpb246IGEucGxhY2VtZW50IHx8IHQuZGVmYXVsdFBsYWNlbWVudFxuICAgICAgfSk7XG4gICAgICBnZSh1IHx8IHQuZGVmYXVsdFBsYWNlbWVudCk7XG4gICAgfSwgJCA9IGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGEgPSBnLnZhbHVlO1xuICAgICAgaWYgKCFhKSByZXR1cm47XG4gICAgICBjb25zdCByID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgYS50YXJnZXRcbiAgICAgICk7XG4gICAgICAhciB8fCAhbS52YWx1ZSB8fCAhaC52YWx1ZSB8fCAoIXQubm9TY3JvbGwgJiYgIWEubm9TY3JvbGwgJiYgYXdhaXQgbmV3IFByb21pc2UoKHUpID0+IHtcbiAgICAgICAgY29uc3QgYyA9IHtcbiAgICAgICAgICBkdXJhdGlvbjogWS5kdXJhdGlvbixcbiAgICAgICAgICBvZmZzZXQ6IFkub2Zmc2V0LFxuICAgICAgICAgIGVhc2luZzogXCJlYXNlSW5PdXRRdWFkXCIsXG4gICAgICAgICAgYTExeTogdC5lbmFibGVBMTF5LFxuICAgICAgICAgIC4uLnQuanVtcE9wdGlvbnMsXG4gICAgICAgICAgLi4uYS5qdW1wT3B0aW9uc1xuICAgICAgICB9LCBIID0gUWVbYy5lYXNpbmddIHx8IGllO1xuICAgICAgICBBZShyLCB7XG4gICAgICAgICAgZHVyYXRpb246IGMuZHVyYXRpb24sXG4gICAgICAgICAgb2Zmc2V0OiBjLm9mZnNldCxcbiAgICAgICAgICBlYXNpbmc6IEgsXG4gICAgICAgICAgYTExeTogYy5hMTF5LFxuICAgICAgICAgIGNhbGxiYWNrOiAoKSA9PiB1KClcbiAgICAgICAgfSk7XG4gICAgICB9KSwgWigpLCB0LnNhdmVUb0xvY2FsU3RvcmFnZSA9PT0gXCJzdGVwXCIgJiYgbG9jYWxTdG9yYWdlLnNldEl0ZW0oay52YWx1ZSwgbC52YWx1ZS50b1N0cmluZygpKSwgYS5vbkFmdGVyICYmIGF3YWl0IGEub25BZnRlcigpLCBxKFwib25Ub3VyU3RlcFwiLCBsLnZhbHVlKSk7XG4gICAgfSwgZWUgPSAoKSA9PiB7XG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKGAuJHt5LnZhbHVlfWApLmZvckVhY2goKHUpID0+IHUuY2xhc3NMaXN0LnJlbW92ZSh5LnZhbHVlKSk7XG4gICAgICBjb25zdCBhID0gZy52YWx1ZTtcbiAgICAgIGlmICghYSB8fCAhdC5oaWdobGlnaHQgJiYgIWEuaGlnaGxpZ2h0KSB7XG4gICAgICAgIEEudmFsdWUgPSBcIlwiO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCByID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgYS50YXJnZXRcbiAgICAgICk7XG4gICAgICByICYmIChyLmNsYXNzTGlzdC5hZGQoeS52YWx1ZSksIEEudmFsdWUgPSBoZShgLiR7eS52YWx1ZX1gKSk7XG4gICAgfSwgdGUgPSAoKSA9PiB7XG4gICAgICBjb25zdCBhID0gZy52YWx1ZSwgciA9IHQuYmFja2Ryb3AgfHwgISFhPy5iYWNrZHJvcDtcbiAgICAgIE0udmFsdWUgPSByO1xuICAgIH0sIHogPSAoKSA9PiB7XG4gICAgICBEKCkgfHwgcy52YWx1ZSAmJiBaKCk7XG4gICAgfTtcbiAgICBsZXQgViwgUiwgRjtcbiAgICBjb25zdCBhZSA9ICgpID0+IHtcbiAgICAgIEQoKSB8fCAoY2xlYXJUaW1lb3V0KFYpLCB6KCksIFYgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgeigpO1xuICAgICAgfSwgdC5yZXNpemVUaW1lb3V0KSk7XG4gICAgfTtcbiAgICBmdW5jdGlvbiBoZShhKSB7XG4gICAgICBpZiAodHlwZW9mIGRvY3VtZW50ID4gXCJ1XCIpIHJldHVybiBcIlwiO1xuICAgICAgY29uc3QgciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYSk7XG4gICAgICBpZiAoIXIpIHJldHVybiBcIlwiO1xuICAgICAgY29uc3QgdSA9IHIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICByZXR1cm4gYHBvbHlnb24oXG4gICAgMCUgMCUsXG4gICAgMCUgMTAwJSxcbiAgICAke3UubGVmdH1weCAxMDAlLFxuICAgICR7dS5sZWZ0fXB4ICR7dS50b3B9cHgsXG4gICAgJHt1LnJpZ2h0fXB4ICR7dS50b3B9cHgsXG4gICAgJHt1LnJpZ2h0fXB4ICR7dS5ib3R0b219cHgsXG4gICAgJHt1LmxlZnR9cHggJHt1LmJvdHRvbX1weCxcbiAgICAke3UubGVmdH1weCAxMDAlLFxuICAgIDEwMCUgMTAwJSxcbiAgICAxMDAlIDAlXG4gIClgO1xuICAgIH1cbiAgICBBLnZhbHVlID0gXCJcIjtcbiAgICBjb25zdCBuZSA9ICgpID0+IHtcbiAgICAgIEQoKSB8fCBzLnZhbHVlICYmIHooKTtcbiAgICB9LCBvZSA9IChhKSA9PiB7XG4gICAgICBpZiAoISghcy52YWx1ZSB8fCAhdC5lbmFibGVBMTF5IHx8ICF0LmtleWJvYXJkTmF2KSlcbiAgICAgICAgc3dpdGNoIChhLmtleSkge1xuICAgICAgICAgIGNhc2UgXCJFc2NhcGVcIjpcbiAgICAgICAgICAgIFMoKSwgYS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgY2FzZSBcIkFycm93UmlnaHRcIjpcbiAgICAgICAgICBjYXNlIFwiRW50ZXJcIjpcbiAgICAgICAgICAgIGlmIChhLmtleSA9PT0gXCJFbnRlclwiICYmIGEudGFyZ2V0Py50YWdOYW1lID09PSBcIkJVVFRPTlwiKVxuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICBPKCksIGEucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIGNhc2UgXCJBcnJvd0xlZnRcIjpcbiAgICAgICAgICAgIGwudmFsdWUgPiAwICYmIChQKCksIGEucHJldmVudERlZmF1bHQoKSk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH07XG4gICAgcmV0dXJuIFNlKCgpID0+IHtcbiAgICAgIHQua2V5Ym9hcmROYXYgJiYgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIG9lKSwgdC5hdXRvU3RhcnQgJiYgSSgpLCB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInJlc2l6ZVwiLCBhZSksIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwic2Nyb2xsXCIsIG5lLCAhMCk7XG4gICAgfSksIHdlKCgpID0+IHtcbiAgICAgIHQua2V5Ym9hcmROYXYgJiYgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIG9lKSwgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgYWUpLCB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInNjcm9sbFwiLCBuZSwgITApLCBjbGVhclRpbWVvdXQoViksIGNsZWFyVGltZW91dChSKSwgY2xlYXJUaW1lb3V0KEYpLCBzLnZhbHVlICYmIGIoKTtcbiAgICB9KSwgVGUoXG4gICAgICAoKSA9PiBbdC5uYW1lLCB0LnN0ZXBzLCB0LnJlc3RhcnRPblByb3BDaGFuZ2VdLFxuICAgICAgYXN5bmMgKFthLCByLCB1XSwgW2MsIEhdKSA9PiB7XG4gICAgICAgIGlmICghdSB8fCAhcy52YWx1ZSkgcmV0dXJuO1xuICAgICAgICBjb25zdCBsZSA9IGEgIT09IGM7XG4gICAgICAgIGlmIChsZSB8fCByICE9PSBIKSB7XG4gICAgICAgICAgaWYgKGxlICYmIGMgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgY29uc3QgcmUgPSBjID8gYHZqdC1oaWdobGlnaHQtJHtjfWAgOiBcInZqdC1oaWdobGlnaHRcIjtcbiAgICAgICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoYC4ke3JlfWApLmZvckVhY2goKHllKSA9PiB5ZS5jbGFzc0xpc3QucmVtb3ZlKHJlKSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGIoKSwgYXdhaXQgTigpLCBJKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICApLCBuKHtcbiAgICAgIHN0YXJ0VG91cjogSSxcbiAgICAgIG5leHRTdGVwOiBPLFxuICAgICAgbGFzdFN0ZXA6IFAsXG4gICAgICBlbmRUb3VyOiBTLFxuICAgICAgc3RvcFRvdXI6IGIsXG4gICAgICBnb1RvU3RlcDogbWUsXG4gICAgICByZXNldFRvdXI6IHBlLFxuICAgICAgdXBkYXRlUG9zaXRpb246ICQsXG4gICAgICB1cGRhdGVIaWdobGlnaHQ6IGVlLFxuICAgICAgdXBkYXRlQmFja2Ryb3A6IHRlXG4gICAgfSksIChhLCByKSA9PiAodygpLCBrZSgkZSwgeyB0bzogXCJib2R5XCIgfSwgW1xuICAgICAgVChcImRpdlwiLCB7XG4gICAgICAgIGNsYXNzOiBMZShbXCJ2anQtbW9kYWwtb3ZlcmxheVwiLCB7IFwidmp0LXRvdXItYWN0aXZlXCI6IHMudmFsdWUgfV0pLFxuICAgICAgICBcImRhdGEtaGlkZGVuXCI6ICFzLnZhbHVlXG4gICAgICB9LCBbXG4gICAgICAgIFQoXCJkaXZcIiwge1xuICAgICAgICAgIGlkOiBXLnZhbHVlLFxuICAgICAgICAgIFwiZGF0YS1oaWRkZW5cIjogIU0udmFsdWUsXG4gICAgICAgICAgc3R5bGU6IHhlKHsgXCJjbGlwLXBhdGhcIjogQS52YWx1ZSB9KVxuICAgICAgICB9LCBudWxsLCAxMiwgVmUpLFxuICAgICAgICBUKFwiZGl2XCIsIHtcbiAgICAgICAgICBpZDogRS52YWx1ZSxcbiAgICAgICAgICByZWZfa2V5OiBcIl9Ub29sdGlwXCIsXG4gICAgICAgICAgcmVmOiBtLFxuICAgICAgICAgIHJvbGU6IFwiZGlhbG9nXCIsXG4gICAgICAgICAgXCJhcmlhLW1vZGFsXCI6IGUuZW5hYmxlQTExeSA/IFwidHJ1ZVwiIDogdm9pZCAwLFxuICAgICAgICAgIFwiYXJpYS1sYWJlbFwiOiBnLnZhbHVlPy5hcmlhTGFiZWwgfHwgZS5hcmlhTGFiZWwsXG4gICAgICAgICAgXCJhcmlhLWRlc2NyaWJlZGJ5XCI6IGAke0UudmFsdWV9LWNvbnRlbnRgLFxuICAgICAgICAgIHRhYmluZGV4OiBlLmVuYWJsZUExMXkgPyBcIjBcIiA6IHZvaWQgMCxcbiAgICAgICAgICBcImRhdGEtaGlkZGVuXCI6ICFzLnZhbHVlIHx8IGYudmFsdWVcbiAgICAgICAgfSwgW1xuICAgICAgICAgIHMudmFsdWUgPyAodygpLCBMKFwiZGl2XCIsIHtcbiAgICAgICAgICAgIGtleTogYHN0ZXAtJHtsLnZhbHVlfWBcbiAgICAgICAgICB9LCBbXG4gICAgICAgICAgICBlLmVuYWJsZUExMXkgPyAodygpLCBMKFwiZGl2XCIsIEZlLCBcIiBTdGVwIFwiICsgQyhsLnZhbHVlICsgMSkgKyBcIiBvZiBcIiArIEModC5zdGVwcy5sZW5ndGgpLCAxKSkgOiB4KFwiXCIsICEwKSxcbiAgICAgICAgICAgIGUuaGlkZUFycm93ID8geChcIlwiLCAhMCkgOiAodygpLCBMKFwiZGl2XCIsIHtcbiAgICAgICAgICAgICAga2V5OiAxLFxuICAgICAgICAgICAgICBpZDogZmUudmFsdWVcbiAgICAgICAgICAgIH0sIG51bGwsIDgsIEhlKSksXG4gICAgICAgICAgICBzZShhLiRzbG90cywgXCJjb250ZW50XCIsIHtcbiAgICAgICAgICAgICAgY3VycmVudFN0ZXBJbmRleDogbC52YWx1ZSxcbiAgICAgICAgICAgICAgY3VycmVudFN0ZXBEYXRhOiBnLnZhbHVlXG4gICAgICAgICAgICB9LCAoKSA9PiBbXG4gICAgICAgICAgICAgIFQoXCJkaXZcIiwge1xuICAgICAgICAgICAgICAgIGlkOiBgJHtFLnZhbHVlfS1jb250ZW50YCxcbiAgICAgICAgICAgICAgICBpbm5lckhUTUw6IEcuZ2V0Q3VycmVudFN0ZXA/LmNvbnRlbnRcbiAgICAgICAgICAgICAgfSwgbnVsbCwgOCwgVWUpXG4gICAgICAgICAgICBdKSxcbiAgICAgICAgICAgIHNlKGEuJHNsb3RzLCBcImFjdGlvbnNcIiwge1xuICAgICAgICAgICAgICBsYXN0U3RlcDogUCxcbiAgICAgICAgICAgICAgbmV4dFN0ZXA6IE8sXG4gICAgICAgICAgICAgIGVuZFRvdXI6IFMsXG4gICAgICAgICAgICAgIGdldE5leHRMYWJlbDogSi52YWx1ZSxcbiAgICAgICAgICAgICAgcHJvcHM6IHQsXG4gICAgICAgICAgICAgIF9DdXJyZW50U3RlcDogR1xuICAgICAgICAgICAgfSwgKCkgPT4gW1xuICAgICAgICAgICAgICBUKFwiZGl2XCIsIEdlLCBbXG4gICAgICAgICAgICAgICAgaS52YWx1ZSA8IGwudmFsdWUgPyAodygpLCBMKFwiYnV0dG9uXCIsIHtcbiAgICAgICAgICAgICAgICAgIGtleTogMCxcbiAgICAgICAgICAgICAgICAgIHR5cGU6IFwiYnV0dG9uXCIsXG4gICAgICAgICAgICAgICAgICBvbkNsaWNrOiBVKFAsIFtcInByZXZlbnRcIl0pLFxuICAgICAgICAgICAgICAgICAgXCJhcmlhLWxhYmVsXCI6IGUuZW5hYmxlQTExeSA/IGBHbyB0byBwcmV2aW91cyBzdGVwLCBzdGVwICR7bC52YWx1ZX0gb2YgJHt0LnN0ZXBzLmxlbmd0aH1gIDogdm9pZCAwXG4gICAgICAgICAgICAgICAgfSwgQyh0LmJ1dHRvbkxhYmVscz8uYmFjayB8fCBcIkJhY2tcIiksIDksIEtlKSkgOiB4KFwiXCIsICEwKSxcbiAgICAgICAgICAgICAgICB0LmhpZGVTa2lwID8geChcIlwiLCAhMCkgOiAodygpLCBMKFwiYnV0dG9uXCIsIHtcbiAgICAgICAgICAgICAgICAgIGtleTogMSxcbiAgICAgICAgICAgICAgICAgIHR5cGU6IFwiYnV0dG9uXCIsXG4gICAgICAgICAgICAgICAgICBvbkNsaWNrOiBVKFMsIFtcInByZXZlbnRcIl0pLFxuICAgICAgICAgICAgICAgICAgXCJhcmlhLWxhYmVsXCI6IGUuZW5hYmxlQTExeSA/IFwiU2tpcCB0b3VyIGFuZCBjbG9zZVwiIDogdm9pZCAwXG4gICAgICAgICAgICAgICAgfSwgQyh0LmJ1dHRvbkxhYmVscz8uc2tpcCB8fCBcIlNraXBcIiksIDksIEplKSksXG4gICAgICAgICAgICAgICAgVChcImJ1dHRvblwiLCB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiBcImJ1dHRvblwiLFxuICAgICAgICAgICAgICAgICAgb25DbGljazogVShPLCBbXCJwcmV2ZW50XCJdKSxcbiAgICAgICAgICAgICAgICAgIFwiYXJpYS1sYWJlbFwiOiBlLmVuYWJsZUExMXkgPyBLLnZhbHVlID8gXCJGaW5pc2ggdG91clwiIDogYEdvIHRvIG5leHQgc3RlcCwgc3RlcCAke3AudmFsdWUgKyAxfSBvZiAke3Quc3RlcHMubGVuZ3RofWAgOiB2b2lkIDBcbiAgICAgICAgICAgICAgICB9LCBDKEoudmFsdWUpLCA5LCBXZSlcbiAgICAgICAgICAgICAgXSlcbiAgICAgICAgICAgIF0pXG4gICAgICAgICAgXSkpIDogeChcIlwiLCAhMClcbiAgICAgICAgXSwgOCwgUmUpXG4gICAgICBdLCAxMCwgemUpXG4gICAgXSkpO1xuICB9XG59KTtcbmV4cG9ydCB7XG4gIHR0IGFzIFZUb3VyXG59O1xuLy8jIHNvdXJjZU1hcHBpbmdVUkw9dnVlanMtdG91ci5qcy5tYXBcbiIsIjx0ZW1wbGF0ZT5cbiAgPHEtbGF5b3V0IHZpZXc9XCJoSHIgbHByIGZGclwiXG4gICAgICAgICAgICA6a2V5PVwiaXN0b3JlLnJlZnJlc2hJbmRleFwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJ7ICdpc0V4cGVydE1vZGUnOiBpc0V4cGVydE1vZGUgfVwiPlxuICAgIDxxLWhlYWRlciBlbGV2YXRlZD5cbiAgICAgIDxxLXRvb2xiYXI+XG4gICAgICAgIDxyb3V0ZXItbGlua1xuICAgICAgICAgIHRvPVwiL1wiPlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LXdoaXRlIHByaW50LWhpZGRlblwiXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgIGljb249XCJtZGktaG9tZS1vdXRsaW5lXCJcbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJIb21lXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgIDwvcm91dGVyLWxpbms+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIGNsYXNzPVwicHJpbnQtaGlkZGVuXCJcbiAgICAgICAgICBmbGF0XG4gICAgICAgICAgZGVuc2VcbiAgICAgICAgICByb3VuZFxuICAgICAgICAgIGljb249XCJtZW51XCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiTWVudVwiXG4gICAgICAgICAgQGNsaWNrPVwidG9nZ2xlTGVmdERyYXdlclwiXG4gICAgICAgICAgLz5cblxuICAgICAgICA8cS10b29sYmFyLXRpdGxlXG4gICAgICAgICAgY2xhc3M9XCJhcHAtdGl0bGVcIj5cbiAgICAgICAgICDOvFBNVFxuXG4gICAgICAgICAgfFxuXG4gICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgIHYtaWY9XCJjdXJyZW50UHJvamVjdFwiXG4gICAgICAgICAgICBjbGFzcz1cImNvbnRleHRcIj5cbiAgICAgICAgICAgIHt7IGN1cnJlbnRQcm9qZWN0Lm5hbWUgfX1cbiAgICAgICAgICAgIDxOb3RlSWNvblxuICAgICAgICAgICAgICA6ZWxlbWVudD1cImN1cnJlbnRQcm9qZWN0XCIgLz5cbiAgICAgICAgICAgIDxzcGFuIHYtaWY9XCJjdXJyZW50SW50ZXJ2aWV3XCI+XG4gICAgICAgICAgICAgIC0gSW50ZXJ2aWV3IHt7IGN1cnJlbnRJbnRlcnZpZXcubGFiZWwgfX1cbiAgICAgICAgICAgICAgPE5vdGVJY29uXG4gICAgICAgICAgICAgICAgOmVsZW1lbnQ9XCJjdXJyZW50SW50ZXJ2aWV3XCIgLz5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLWJ0biB2LWlmPVwiaXNNb2RpZmllZFwiXG4gICAgICAgICAgICAgICAgICAgY2xhc3M9XCJxLW1sLXhsIHByaW50LWhpZGRlblwiXG4gICAgICAgICAgICAgICAgICAgb3V0bGluZVxuICAgICAgICAgICAgICAgICAgIEBjbGljaz1cImRvU3RvcmVQcm9qZWN0KClcIlxuICAgICAgICAgICAgICAgICAgIGNvbG9yPVwid2FybmluZ1wiXG4gICAgICAgICAgICAgICAgICAgbm8tY2Fwcz5cbiAgICAgICAgICAgICAgTW9kaWZpZWQgLSBDbGljayBoZXJlIHRvIHNhdmVcbiAgICAgICAgICAgIDwvcS1idG4+XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L3EtdG9vbGJhci10aXRsZT5cblxuICAgICAgICA8ZGl2XG4gICAgICAgICAgY2xhc3M9XCJwcmludC1oaWRkZW5cIlxuICAgICAgICAgID5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIHYtaWY9XCJpc0RldmVsb3BtZW50XCJcbiAgICAgICAgICAgIGNsYXNzPVwicS1tbC14bFwiXG4gICAgICAgICAgICBvdXRsaW5lXG4gICAgICAgICAgICBjb2xvcj1cImluZm9cIlxuICAgICAgICAgICAgbm8tY2Fwcz5cbiAgICAgICAgICAgIERldmVsb3BtZW50IHZlcnNpb25cbiAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICB2LWlmPVwicm91dGVyLmN1cnJlbnRSb3V0ZS52YWx1ZS5uYW1lID09ICdwcm9qZWN0J1wiPlxuICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgIDpkaXNhYmxlPVwiIWhpc3RvcnkuY2FuVW5kb1wiXG4gICAgICAgICAgICAgIEBjbGljaz1cImRvVW5kb1wiXG4gICAgICAgICAgICAgIGljb249XCJtZGktdW5kb1wiPlxuICAgICAgICAgICAgICA8cS10b29sdGlwIGNsYXNzPVwiZmxleCBjb2x1bW4gYmctd2hpdGUgdGV4dC1ibGFjayBzaGFkb3ctMVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICB2LWZvcj1cIml0ZW0gaW4gaGlzdG9yeS51bmRvU3RhY2tcIlxuICAgICAgICAgICAgICAgICAgOmtleT1cIml0ZW0udGltZXN0YW1wXCI+e3sgaXRlbS5sYWJlbCB9fVxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgPHEtYnRuXG4gICAgICAgICAgICAgIDpkaXNhYmxlPVwiIWhpc3RvcnkuY2FuUmVkb1wiXG4gICAgICAgICAgICAgIEBjbGljaz1cImRvUmVkb1wiXG4gICAgICAgICAgICAgIGljb249XCJtZGktcmVkb1wiPlxuICAgICAgICAgICAgICA8cS10b29sdGlwIGNsYXNzPVwiZmxleCBjb2x1bW4gYmctd2hpdGUgdGV4dC1ibGFjayBzaGFkb3ctMVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICB2LWZvcj1cIml0ZW0gaW4gaGlzdG9yeS5yZWRvU3RhY2tcIlxuICAgICAgICAgICAgICAgICAgOmtleT1cIml0ZW0udGltZXN0YW1wXCI+e3sgaXRlbS5sYWJlbCB9fVxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgIHYtaWY9XCJjdXJyZW50UHJvamVjdFwiXG4gICAgICAgICAgICBkZW5zZVxuICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgIDpjbGFzcz1cInsgJ25lZWRzLXNhdmUnOiBpc01vZGlmaWVkIH1cIlxuICAgICAgICAgICAgQGNsaWNrPVwiZG9TdG9yZVByb2plY3QoKVwiXG4gICAgICAgICAgICBpY29uPVwibWRpLWNvbnRlbnQtc2F2ZVwiPlxuICAgICAgICAgICAgPHEtdG9vbHRpcFxuICAgICAgICAgICAgICB2LWlmPVwiaXNNb2RpZmllZFwiPlxuICAgICAgICAgICAgICBEYXRhIGhhcyBiZWVuIG1vZGlmaWVkLiBDbGljayB0byBzYXZlIGl0IGluIHRoZSBicm93c2VyIHN0b3JhZ2UuXG4gICAgICAgICAgICA8L3EtdG9vbHRpcD5cbiAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgZGVuc2VcbiAgICAgICAgICAgIGZsYXRcbiAgICAgICAgICAgIHJvdW5kXG4gICAgICAgICAgICBAY2xpY2suY3RybC5jYXB0dXJlLnN0b3A9XCJpc0V4cGVydE1vZGUgPSAhaXNFeHBlcnRNb2RlXCJcbiAgICAgICAgICAgIGFyaWEtbGFiZWw9XCJMb2dpblwiXG4gICAgICAgICAgICA6Y2xhc3M9XCJ7ICdhbm9ueW1vdXMnOiBpc0Fub255bW91cyB9XCJcbiAgICAgICAgICAgIDppY29uPVwiaXNFeHBlcnRNb2RlID8gJ21kaS1hY2NvdW50LWNvd2JveS1oYXQnIDogJ21kaS1hY2NvdW50J1wiPlxuICAgICAgICAgICAgPHEtbWVudSBmaXQ+XG4gICAgICAgICAgICAgIDxxLWxpc3Qgc3R5bGU9XCJtaW4td2lkdGg6IDI0MHB4O1wiPlxuICAgICAgICAgICAgICAgIDxxLWl0ZW0+XG4gICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gbm8td3JhcCBjbGFzcz1cInJvd1wiPlxuICAgICAgICAgICAgICAgICAgICA8c3Bhbj48cS1pY29uIG5hbWU9XCJtZGktYWNjb3VudFwiIHNpemU9XCJ4c1wiIGRlbnNlIC8+XG4gICAgICAgICAgICAgICAgICAgICAgSWRlbnRpZmllZCBhcyA8ZW0+e3t1c2VybmFtZX19PC9lbT48L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgIDwvcS1pdGVtPlxuICAgICAgICAgICAgICAgIDxxLXNlcGFyYXRvciAvPlxuICAgICAgICAgICAgICAgIDxxLWl0ZW1cbiAgICAgICAgICAgICAgICAgIGNsaWNrYWJsZT5cbiAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5Nb2RpZnkgdXNlcm5hbWU8L3EtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgICAgPHEtcG9wdXAtZWRpdFxuICAgICAgICAgICAgICAgICAgICB2LW1vZGVsPVwidXNlcm5hbWVcIlxuICAgICAgICAgICAgICAgICAgICBhdXRvLXNhdmVcbiAgICAgICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtaW5wdXQgdi1tb2RlbD1cInNjb3BlLnZhbHVlXCJcbiAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVuc2UgYXV0b2ZvY3VzIEBrZXl1cC5lbnRlcj1cInNjb3BlLnNldFwiIC8+XG4gICAgICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgICAgICA8L3EtaXRlbT5cbiAgICAgICAgICAgICAgICA8cS1pdGVtXG4gICAgICAgICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgICAgICAgIHYtY2xvc2UtcG9wdXBcbiAgICAgICAgICAgICAgICAgIEBjbGljaz1cImVkaXRTZXR0aW5nc1wiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+RWRpdCBzZXR0aW5nczwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICB2LWNsb3NlLXBvcHVwXG4gICAgICAgICAgICAgICAgICBAY2xpY2s9XCJsZWZ0RHJhd2VyT3BlbiA9IGZhbHNlIDsgdnVlVG91ci5zdGFydFRvdXIoKVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+VGFrZSBhIHRvdXIgb2YgdGhlIGludGVyZmFjZTwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICB2LWNsb3NlLXBvcHVwXG4gICAgICAgICAgICAgICAgICBocmVmPVwiaHR0cHM6Ly9naXRodWIuY29tL3VwbXQvdXBtdC93aWtpLyVDRSVCQ1BNVC1kb2N1bWVudGF0aW9uXCJcbiAgICAgICAgICAgICAgICAgIHRhcmdldD1cIndlYlwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24+RG9jdW1lbnRhdGlvbjwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG4gICAgICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICAgICAgY2xpY2thYmxlXG4gICAgICAgICAgICAgICAgICB2LWNsb3NlLXBvcHVwXG4gICAgICAgICAgICAgICAgICBAY2xpY2s9XCJhYm91dCgpXCJcbiAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxxLWl0ZW0tc2VjdGlvbj5BYm91dCDOvFBNVDwvcS1pdGVtLXNlY3Rpb24+XG4gICAgICAgICAgICAgICAgPC9xLWl0ZW0+XG5cbiAgICAgICAgICAgICAgPC9xLWxpc3Q+XG4gICAgICAgICAgICA8L3EtbWVudT5cbiAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgPC9xLXRvb2xiYXI+XG4gICAgPC9xLWhlYWRlcj5cblxuICAgIDxxLWRyYXdlclxuICAgICAgdi1tb2RlbD1cImxlZnREcmF3ZXJPcGVuXCJcbiAgICAgIG92ZXJsYXlcbiAgICAgIGJvcmRlcmVkXG4gICAgICA+XG4gICAgICA8cS1zY3JvbGwtYXJlYSBjbGFzcz1cImZpdFwiPlxuICAgICAgICA8cS1saXN0PlxuICAgICAgICAgIDx0ZW1wbGF0ZSB2LWZvcj1cIihpdGVtLCBpbmRleCkgaW4gbWVudUxpc3RcIiA6a2V5PVwiaW5kZXhcIj5cblxuICAgICAgICAgICAgPHEtaXRlbVxuICAgICAgICAgICAgICBjbGlja2FibGVcbiAgICAgICAgICAgICAgQGNsaWNrPVwibGVmdERyYXdlck9wZW4gPSBmYWxzZVwiXG4gICAgICAgICAgICAgIHYtcmlwcGxlXG4gICAgICAgICAgICAgIDp0bz1cIml0ZW0ubGlua1wiXG4gICAgICAgICAgICAgIDpocmVmPVwiaXRlbS5ocmVmXCJcbiAgICAgICAgICAgICAgOnRhcmdldD1cIml0ZW0uaHJlZiA/ICd3ZWInIDogdW5kZWZpbmVkXCJcbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICA8cS1pdGVtLXNlY3Rpb24gYXZhdGFyIHYtaWY9XCJpdGVtLmljb25cIj5cbiAgICAgICAgICAgICAgICA8cS1pY29uIDpuYW1lPVwiaXRlbS5pY29uXCIgLz5cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgICAgPHEtaXRlbS1zZWN0aW9uPlxuICAgICAgICAgICAgICAgIHt7IGl0ZW0ubGFiZWwgfX1cbiAgICAgICAgICAgICAgPC9xLWl0ZW0tc2VjdGlvbj5cbiAgICAgICAgICAgIDwvcS1pdGVtPlxuXG4gICAgICAgICAgICA8cS1zZXBhcmF0b3IgOmtleT1cIidzZXAnICsgaW5kZXhcIiB2LWlmPVwiaXRlbS5zZXBhcmF0b3JcIiAvPlxuICAgICAgICAgIDwvdGVtcGxhdGU+XG4gICAgICAgIDwvcS1saXN0PlxuICAgICAgPC9xLXNjcm9sbC1hcmVhPlxuICAgIDwvcS1kcmF3ZXI+XG5cbiAgICA8cS1kcmF3ZXJcbiAgICAgIHYtbW9kZWw9XCJyaWdodERyYXdlck9wZW5cIlxuICAgICAgYm9yZGVyZWRcbiAgICAgIHNpZGU9XCJyaWdodFwiXG4gICAgICA+XG4gICAgICA8cS1zY3JvbGwtYXJlYSBjbGFzcz1cImZpdFwiPlxuICAgICAgICA8cS1mb3JtPlxuICAgICAgICAgIDxxLWlucHV0IHYtbW9kZWw9XCJ1c2VybmFtZVwiXG4gICAgICAgICAgICAgICAgICAgYXV0b2ZvY3VzIC8+XG4gICAgICAgIDwvcS1mb3JtPlxuICAgICAgPC9xLXNjcm9sbC1hcmVhPlxuICAgIDwvcS1kcmF3ZXI+XG5cbiAgICA8cS1wYWdlLWNvbnRhaW5lcj5cbiAgICAgIDxyb3V0ZXItdmlldyAvPlxuICAgIDwvcS1wYWdlLWNvbnRhaW5lcj5cblxuICAgIDxWVG91ciA6c3RlcHM9XCJ0b3VyU3RlcHNcIiBoaWdobGlnaHQgcmVmPVwidnVlVG91clwiIC8+XG5cbiAgPC9xLWxheW91dD5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IHsgcmVmLCBjb21wdXRlZCwgb25Nb3VudGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgeyB1c2VRdWFzYXIgfSBmcm9tICdxdWFzYXInXG4gIGltcG9ydCB7IHN0b3JlVG9SZWZzIH0gZnJvbSAncGluaWEnXG4gIGltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG4gIGltcG9ydCB7IFJvdXRlTG9jYXRpb25SYXcsIHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcbiAgaW1wb3J0IHsgc3RvcmVQcm9qZWN0IH0gZnJvbSAnc3RvcmVzL3N0b3JhZ2UnXG4gIGltcG9ydCBOb3RlSWNvbiBmcm9tICdjb21wb25lbnRzL05vdGVJY29uLnZ1ZSdcbiAgaW1wb3J0IFNldHRpbmdzRWRpdG9yIGZyb20gJ2NvbXBvbmVudHMvU2V0dGluZ3NFZGl0b3IudnVlJ1xuICBpbXBvcnQgeyBWVG91ciB9IGZyb20gJ0BnbG9iYWxoaXZlL3Z1ZWpzLXRvdXInXG4gIGltcG9ydCAnLi92anQtc3R5bGUuY3NzJ1xuICBpbXBvcnQgYXhpb3MgZnJvbSAnYXhpb3MnXG5cbiAgZGVmaW5lT3B0aW9ucyh7XG4gICAgICBuYW1lOiAnTWFpbkxheW91dCdcbiAgfSlcblxuICBpbnRlcmZhY2UgTWVudUl0ZW0ge1xuICAgICAgbGFiZWw6IHN0cmluZ1xuICAgICAgaWNvbj86IHN0cmluZ1xuICAgICAgbGluaz86IFJvdXRlTG9jYXRpb25SYXdcbiAgICAgIGFjdGlvbj86IG9iamVjdFxuICAgICAgc2VwYXJhdG9yPzogYm9vbGVhblxuICAgICAgaHJlZj86IHN0cmluZ1xuICB9XG5cbiAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCBpc3RvcmUgPSB1c2VJbnRlcmZhY2VTdG9yZSgpXG5cbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcblxuICBjb25zb2xlLmxvZyhcIlJvdXRlclwiLCByb3V0ZXIuY3VycmVudFJvdXRlKVxuICBjb25zdCB7XG4gICAgICBjdXJyZW50SW50ZXJ2aWV3LFxuICAgICAgY3VycmVudFByb2plY3RJZCxcbiAgICAgIGlzTW9kaWZpZWQsXG4gICAgICB1c2VybmFtZSxcbiAgICAgIGlzRXhwZXJ0TW9kZVxuICB9ID0gc3RvcmVUb1JlZnMoaXN0b3JlKVxuXG4gIGNvbnN0IHZ1ZVRvdXIgPSByZWYoKVxuXG4gIGNvbnN0IGN1cnJlbnRQcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKGN1cnJlbnRQcm9qZWN0SWQudmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gc3RvcmUuZ2V0UHJvamVjdChjdXJyZW50UHJvamVjdElkLnZhbHVlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgfVxuICB9KVxuXG4gIGNvbnN0IGhpc3RvcnkgPSB1c2VIaXN0b3J5KClcblxuICBjb25zdCBpc0RldmVsb3BtZW50ID0gY29tcHV0ZWQoKCkgPT4gZG9jdW1lbnQubG9jYXRpb24uaG9zdG5hbWUgPT0gJ2xvY2FsaG9zdCdcbiAgICAgIHx8IGRvY3VtZW50LmxvY2F0aW9uLnBhdGhuYW1lLmluY2x1ZGVzKCcvdXBtdC9kZXYnKSlcblxuICBjb25zdCBtZW51TGlzdCA9IGNvbXB1dGVkPE1lbnVJdGVtW10+KCgpID0+IHtcbiAgICAgIGxldCBtZW51OiBNZW51SXRlbVtdID0gW1xuICAgICAgXVxuXG4gICAgICBtZW51LnB1c2goe1xuICAgICAgICAgIGxhYmVsOiBcIkhvbWVcIixcbiAgICAgICAgICBpY29uOiAnbWRpLWhvbWUtb3V0bGluZScsXG4gICAgICAgICAgbGluazogYC9gXG4gICAgICB9KVxuICAgICAgaWYgKGN1cnJlbnRQcm9qZWN0SWQudmFsdWUpIHtcbiAgICAgICAgICBtZW51LnB1c2goe1xuICAgICAgICAgICAgICBsYWJlbDogXCJQcm9qZWN0IGVkaXRvclwiLFxuICAgICAgICAgICAgICBpY29uOiAnbWRpLXNlbWFudGljLXdlYicsXG4gICAgICAgICAgICAgIGxpbms6IGAvcHJvamVjdC8ke2N1cnJlbnRQcm9qZWN0SWQudmFsdWV9YFxuICAgICAgICAgIH0pXG4gICAgICAgICAgbWVudS5wdXNoKHtcbiAgICAgICAgICAgICAgbGFiZWw6IFwiR2xvYmFsIGRpYWNocm9uaWNcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS10YWJsZScsXG4gICAgICAgICAgICAgIGxpbms6IGAvc3ByZWFkc2hlZXQvJHtjdXJyZW50UHJvamVjdElkLnZhbHVlfWBcbiAgICAgICAgICB9KVxuICAgICAgICAgIG1lbnUucHVzaCh7XG4gICAgICAgICAgICAgIGxhYmVsOiBcIkVwaXNvZGUgYW5hbHlzaXNcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS10YWJsZScsXG4gICAgICAgICAgICAgIGxpbms6IGAvZXBpc29kZXMvJHtjdXJyZW50UHJvamVjdElkLnZhbHVlfWBcbiAgICAgICAgICB9KVxuICAgICAgICAgIG1lbnUucHVzaCh7XG4gICAgICAgICAgICAgIGxhYmVsOiBcIlN5bmNocm9uaWMgZ3JhcGhcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS1ncmFwaCcsXG4gICAgICAgICAgICAgIGxpbms6IGAvc3luY2hyb25pYy1ncmFwaC8ke2N1cnJlbnRQcm9qZWN0SWQudmFsdWV9YFxuICAgICAgICAgIH0pXG4gICAgICAgICAgbWVudS5wdXNoKHtcbiAgICAgICAgICAgICAgbGFiZWw6IFwiU3luY2hyb25pYyBNb2RlbHNcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS1ncmFwaCcsXG4gICAgICAgICAgICAgIGxpbms6IGAvbW9kZWxzLyR7Y3VycmVudFByb2plY3RJZC52YWx1ZX1gXG4gICAgICAgICAgfSlcbiAgICAgICAgICBtZW51LnB1c2goe1xuICAgICAgICAgICAgICBsYWJlbDogXCJTcGVjaWZpYyBTeW5jaHJvbmljIENhdGVnb3JpZXNcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS10YWJsZScsXG4gICAgICAgICAgICAgIGxpbms6IGAvc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcmllcy8ke2N1cnJlbnRQcm9qZWN0SWQudmFsdWV9YFxuICAgICAgICAgIH0pXG4gICAgICAgICAgbWVudS5wdXNoKHtcbiAgICAgICAgICAgICAgbGFiZWw6IFwiRGVzY3JpcHRlbXNcIixcbiAgICAgICAgICAgICAgaWNvbjogJ21kaS1mb3JtYXQtcXVvdGUtY2xvc2Utb3V0bGluZScsXG4gICAgICAgICAgICAgIGxpbms6IGAvZGVzY3JpcHRlbXMvJHtjdXJyZW50UHJvamVjdElkLnZhbHVlfWBcbiAgICAgICAgICB9KVxuICAgICAgfVxuICAgICAgaWYgKGlzRXhwZXJ0TW9kZS52YWx1ZSkge1xuICAgICAgICAgIG1lbnUgPSBtZW51LmNvbmNhdChbXG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIGxhYmVsOiAnRGVidWcnLFxuICAgICAgICAgICAgICAgICAgaWNvbjogJ21kaS1leWUnLFxuICAgICAgICAgICAgICAgICAgbGluazogJy9kZWJ1ZydcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdKVxuICAgICAgIH1cbiAgICAgIHJldHVybiBtZW51XG4gIH0pXG5cbiAgY29uc3QgbGVmdERyYXdlck9wZW4gPSByZWYoZmFsc2UpXG4gIGNvbnN0IHJpZ2h0RHJhd2VyT3BlbiA9IHJlZihmYWxzZSlcblxuICBmdW5jdGlvbiB0b2dnbGVMZWZ0RHJhd2VyICgpIHtcbiAgICAgIGxlZnREcmF3ZXJPcGVuLnZhbHVlID0gIWxlZnREcmF3ZXJPcGVuLnZhbHVlXG4gIH1cblxuICBjb25zdCBpc0Fub255bW91cyA9IGNvbXB1dGVkKCgpID0+ICh1c2VybmFtZS52YWx1ZSA9PSAnJyB8fCB1c2VybmFtZS52YWx1ZSA9PSAnYW5vbnltb3VzJykpXG5cbiAgZnVuY3Rpb24gZG9TdG9yZVByb2plY3QgKCkge1xuICAgICAgaWYgKGN1cnJlbnRQcm9qZWN0SWQudmFsdWUpIHtcbiAgICAgICAgICBjb25zdCBiYXNlbmFtZSA9IHN0b3JlUHJvamVjdChjdXJyZW50UHJvamVjdElkLnZhbHVlKVxuICAgICAgICAgIGlzdG9yZS5zZXRNb2RpZmllZChmYWxzZSlcbiAgICAgICAgICAkcS5ub3RpZnkoe1xuICAgICAgICAgICAgICB0eXBlOiAnaW5mbycsXG4gICAgICAgICAgICAgIG1lc3NhZ2U6IGBTdG9yZWQgYXMgJHtiYXNlbmFtZX1gXG4gICAgICAgICAgfSlcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGRvVW5kbyAoKSB7XG4gICAgICBoaXN0b3J5LnVuZG8oKVxuICB9XG5cbiAgZnVuY3Rpb24gZG9SZWRvICgpIHtcbiAgICAgIGhpc3RvcnkucmVkbygpXG4gIH1cblxuICBmdW5jdGlvbiBvbkdsb2JhbEtleWRvd24gKGU6IEtleWJvYXJkRXZlbnQpIHtcbiAgICAgIGlmIChlLmN0cmxLZXkgJiYgZS5rZXlDb2RlID09PSA4MyAvKiBTICovKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgICAgaWYgKGlzTW9kaWZpZWQudmFsdWUpIHtcbiAgICAgICAgICAgICAgZG9TdG9yZVByb2plY3QoKVxuICAgICAgICAgIH1cbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGVkaXRTZXR0aW5ncygpIHtcbiAgICAgICRxLmRpYWxvZyh7XG4gICAgICAgICAgY29tcG9uZW50OiBTZXR0aW5nc0VkaXRvcixcbiAgICAgIH0pLm9uRGlzbWlzcygoKSA9PiB7XG4gICAgICAgICAgY29uc29sZS5sb2coJ0NhbGxlZCBvbiBPSyBvciBDYW5jZWwnKVxuICAgICAgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGFib3V0KCkge1xuICAgICAgbGV0IG1lc3NhZ2UgPSAnRGV2ZWxvcG1lbnQgdmVyc2lvbidcbiAgICAgIHZvaWQgYXhpb3MuZ2V0KCcuL3ZlcnNpb24udHh0JykudGhlbigocmVzcG9uc2UpID0+IHtcbiAgICAgICAgICBjb25zdCBtID0gcmVzcG9uc2UuZGF0YS5tYXRjaCgvXlZFUlNJT05cXHMoPzxzaGE+W2EtejAtOV0rKVxccyg/PGRhdGU+LispLylcbiAgICAgICAgICBpZiAobSkge1xuICAgICAgICAgICAgICBtZXNzYWdlID0gYFZlcnNpb24gPHN0cm9uZz4ke20uZ3JvdXBzLnNoYX08L3N0cm9uZz5cXG5EYXRlIDxzdHJvbmc+JHttLmdyb3Vwcy5kYXRlfTwvc3Ryb25nPmBcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBtZXNzYWdlID0gYE5vIHZhbGlkIHZlcnNpb24gaW5mb3JtYXRpb24gZm91bmRgXG4gICAgICAgICAgfVxuICAgICAgfSkuZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgJHEuZGlhbG9nKHtcbiAgICAgICAgICAgICAgdGl0bGU6ICdBYm91dCDOvFBNVC4uLicsXG4gICAgICAgICAgICAgIG1lc3NhZ2U6IGA8cD48c3Ryb25nPs68UE1UPC9zdHJvbmc+IC0gbWljcm8gUGhlbm9tZW5vbG9neSBNb2RlbGxpbmcgVG9vbDwvcD5cXG48cD4ke21lc3NhZ2V9PC9wPmAsXG4gICAgICAgICAgICAgIGh0bWw6IHRydWVcbiAgICAgICAgICB9KVxuICAgICAgICAgICAgICAub25EaXNtaXNzKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCdJIGFtIHRyaWdnZXJlZCBvbiBib3RoIE9LIGFuZCBDYW5jZWwnKVxuICAgICAgICAgICAgICB9KVxuICAgICAgfSlcbiAgfVxuXG4gIG9uTW91bnRlZCgoKSA9PiB7XG4gICAgICBsZWZ0RHJhd2VyT3Blbi52YWx1ZSA9IGZhbHNlXG4gICAgICByaWdodERyYXdlck9wZW4udmFsdWUgPSBmYWxzZVxuICAgICAgLy8gRnJvbSBodHRwczovL2dpdGh1Yi5jb20vcXVhc2FyZnJhbWV3b3JrL3F1YXNhci9ibG9iL2Rldi9kb2NzL3NyYy9sYXlvdXRzL2RvYy1sYXlvdXQvRG9jU2VhcmNoLnZ1ZSNMMjk2XG4gICAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2xvYmFsS2V5ZG93bik7XG4gICAgICAod2luZG93IGFzIGFueSkuYXBwSGlzdG9yeSA9IGhpc3RvcnlcbiAgfSlcblxuICBjb25zdCB0b3VyU3RlcHMgPSBbXG4gICAgICB7XG4gICAgICAgICAgdGFyZ2V0OiAnYnV0dG9uW2FyaWEtbGFiZWw9XCJNZW51XCJdJyxcbiAgICAgICAgICBjb250ZW50OiAnVGhlIGhhbWJ1cmdlciBtZW51IGdpdmVzIGFjY2VzcyB0byBtdWx0aXBsZSB2aWV3cydcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgICAgdGFyZ2V0OiAnLmFwcC10aXRsZScsXG4gICAgICAgICAgY29udGVudDogJ1RoZSB0b29sYmFyIHNob3dzIHRoZSBsb2FkZWQgcGFja2FnZSB0aXRsZSwgYW5kIHRoZSBjdXJyZW50IGludGVydmlldyB0aXRsZSBpZiBhbiBpbnRlcnZpZXcgaXMgYWN0aXZlJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgICB0YXJnZXQ6ICdidXR0b25bYXJpYS1sYWJlbD1cIkxvZ2luXCJdJyxcbiAgICAgICAgICBjb250ZW50OiAnVGhpcyBpY29uIGdpdmVzIHlvdSBhY2Nlc3MgdG8geW91ciBwcm9maWxlIGluZm9ybWF0aW9uIGFuZCBzZXR0aW5ncywgYXMgd2VsbCBhcyBiYXNpYyBoZWxwL2Fib3V0IGluZm9ybWF0aW9uLidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgICAgdGFyZ2V0OiAnLnVwbXQtaW50ZXJ2aWV3cycsXG4gICAgICAgICAgY29udGVudDogJ1RoaXMgcGxhY2UgbGlzdHMgdGhlIGRlZmluZWQgaW50ZXJ2aWV3cycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICAgIHRhcmdldDogJy5kZXRhY2hlZG1vZGVscy1jb250YWluZXInLFxuICAgICAgICAgIGNvbnRlbnQ6ICdEZXRhY2hlZCBtb2RlbHMgYWxsb3cgdG8gZGVmaW5lIHN5bmNocm9uaWMgbW9kZWwgZWxlbWVudCB0aGF0IGFyZSBub3QgbGlua2VkIHRvIGEgZ2l2ZW4gaW50ZXJ2aWV3LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICAgIHRhcmdldDogJy5nZW5lcmljY2F0ZWdvcmllcy1jb250YWluZXInLFxuICAgICAgICAgIGNvbnRlbnQ6ICdUaGUgZ2VuZXJpYyBtb2RlbCBpcyBkeW5hbWljYWxseSBnZW5lcmF0ZWQgYnkgYWRkaW5nIGFsbCBkZWZpbmVkIHN5bmNocm9uaWMgbW9kZWxzIChsaW5rZWQgdG8gaW50ZXJ2aWV3cyBvciBkZXRhY2hlZCBtb2RlbHMpLicsXG4gICAgICB9LFxuICBdXG48L3NjcmlwdD5cbjxzdHlsZSBzY29wZWQ+XG4uYW5vbnltb3VzIHtcbiAgICBjb2xvcjogcmVkO1xufVxuLm5lZWRzLXNhdmUge1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJkZWJvdW5jZSIsIl9ob2lzdGVkXzEiLCJfY3JlYXRlQmxvY2siLCJfY3JlYXRlVk5vZGUiLCJfd2l0aEN0eCIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfY3JlYXRlVGV4dFZOb2RlIiwiX3RvRGlzcGxheVN0cmluZyIsImgiLCJlYXNlSW5PdXRRdWFkIiwianVtcGVyIiwiZWxlbWVudCIsImJlIiwidiIsImQiLCJ1ZSIsIkoiLCJRIiwiSSIsIk4iLCJDZSIsIkFlIiwiU2UiLCJ3ZSIsIlRlIiwidyIsImtlIiwiJGUiLCJUIiwiTGUiLCJ4ZSIsIkwiLCJDIiwieCIsInNlIiwiVSIsIl9ub3JtYWxpemVDbGFzcyIsIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2NyZWF0ZUNvbW1lbnRWTm9kZSIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX3dpdGhNb2RpZmllcnMiLCJfd2l0aEtleXMiLCJfd2l0aERpcmVjdGl2ZXMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQVlBLFNBQVMsWUFBWSxNQUFNLEtBQUs7QUFDOUIsTUFBSSxLQUFLLFVBQVUsS0FBSztBQUN0QixTQUFLLFFBQVE7QUFBQSxFQUNmO0FBQ0Y7QUFFQSxNQUFBLFVBQTZCLGdDQUFnQjtBQUFBLEVBQzNDLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLFlBQVk7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJQUNmO0FBQUEsSUFDSSxRQUFRO0FBQUEsSUFDUixjQUFjO0FBQUEsTUFDWixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDZjtBQUFBLElBQ0ksVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBRVYsWUFBWTtBQUFBLE1BQ1YsTUFBTSxDQUFDLFFBQVEsTUFBTTtBQUFBLE1BQ3JCLFNBQVM7QUFBQSxJQUNmO0FBQUEsRUFDQTtBQUFBLEVBRUUsT0FBTyxDQUFDLFVBQVUsU0FBUztBQUFBLEVBRTNCLE1BQU0sT0FBTyxFQUFFLE9BQU8sS0FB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QUFPLHNCQUFzQixJQUFJO0FBQUEsRUFDbkM7QUFHQSxTQUFPO0FBQ1Q7QUFJQSxJQUFJLFlBQVksT0FBTTtBQ2pLdEIsTUFBTSxLQUFLLENBQUMsR0FBRyxHQUFHLEdBQUcsT0FBTyxLQUFLLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLENBQUMsR0FBRyxHQUFHLEdBQUcsT0FBTyxLQUFLLEdBQUcsQ0FBQyxJQUFJLEtBQUssSUFBSSxLQUFLLElBQUksS0FBSyxDQUFDLEdBQUcsR0FBRyxHQUFHLE9BQU8sS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxLQUFLLENBQUMsSUFBSSxLQUFLLEtBQUssSUFBSSxLQUFLLEtBQUssS0FBSyxLQUFLLENBQUMsR0FBRyxHQUFHLEdBQUcsT0FBTyxLQUFLLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLEtBQUssQ0FBQyxHQUFHLEdBQUcsR0FBRyxPQUFPLEtBQUssR0FBRyxLQUFLLEtBQUssSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssQ0FBQyxHQUFHLEdBQUcsR0FBRyxPQUFPLEtBQUssSUFBSSxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxLQUFLLEdBQUcsSUFBSSxLQUFLLElBQUksSUFBSSxJQUFJLEtBQUssS0FBSyxLQUFLLENBQUMsR0FBRyxHQUFHLEdBQUcsT0FBTyxLQUFLLEdBQUcsSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxDQUFDLEdBQUcsR0FBRyxHQUFHLE9BQU8sS0FBSyxHQUFHLEtBQUssQ0FBQyxLQUFLLElBQUksSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssQ0FBQyxHQUFHLEdBQUcsR0FBRyxPQUFPLEtBQUssSUFBSSxHQUFHLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxLQUFLLEtBQUssR0FBRyxDQUFDLElBQUksS0FBSyxJQUFJLElBQUksSUFBSSxJQUFJLEtBQUssS0FBSyxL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
