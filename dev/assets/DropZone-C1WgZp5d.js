import { u as useElementSize, s as shouldStart, g as getModifierDirections, T as TouchPan, a as QSlider } from "./QSlider-D4_zxOga.js";
import { c as createComponent, v as getCurrentInstance, o as useTimeout, s as shallowRef, r as ref, b as computed, n as useQuasar, w as watch, D as onBeforeUnmount, ar as onDeactivated, as as onActivated, h, F as hSlot, af as QIcon, y as useTick, I as provide, cq as tabsKey, R as inject, P as emptyRenderFn, a2 as onMounted, a8 as withDirectives, ad as Ripple, e as hMergeSlot, j as isKeyCode, aI as shouldIgnoreKey, ae as stopAndPrevent, aH as isDeepEqual, bq as uid, f as createDirective, aE as noop, bv as listenOpts, bl as client, bw as preventDraggable, bx as leftClick, A as position, T as Transition, cr as getNormalizedVNodes, cs as KeepAlive, H as useDarkProps, K as useDark, M as useFormProps, ct as testPattern, O as useFormInject, aN as stop, ap as nextTick, bo as injectProp, aO as QDialog, W as defineComponent, _ as _export_sfc, a3 as createElementBlock, $ as openBlock, aT as renderSlot, bD as useModel, Z as createBlock, a0 as withCtx, a5 as createVNode, Q as QBtn, a4 as withModifiers } from "./index-CJavRn58.js";
import { d as clearSelection, f as between, l as useAnchorProps, b as useAnchor, Q as QMenu } from "./format-BICxIg1m.js";
function getIndicatorClass(color, top, vertical) {
  const pos = vertical ? ["left", "right"] : ["top", "bottom"];
  return `absolute-${top ? pos[0] : pos[1]}${color ? ` text-${color}` : ""}`;
}
function hasQueryIncluded(targetQuery, matchingQuery) {
  for (const key in targetQuery) {
    if (targetQuery[key] !== matchingQuery[key]) {
      return false;
    }
  }
  return true;
}
const alignValues = ["left", "center", "right", "justify"];
const QTabs = /* @__PURE__ */ createComponent({
  name: "QTabs",
  props: {
    modelValue: [Number, String],
    align: {
      type: String,
      default: "center",
      validator: (v) => alignValues.includes(v)
    },
    breakpoint: {
      type: [String, Number],
      default: 600
    },
    vertical: Boolean,
    shrink: Boolean,
    stretch: Boolean,
    activeClass: String,
    activeColor: String,
    activeBgColor: String,
    indicatorColor: String,
    leftIcon: String,
    rightIcon: String,
    outsideArrows: Boolean,
    mobileArrows: Boolean,
    switchIndicator: Boolean,
    narrowIndicator: Boolean,
    inlineLabel: Boolean,
    noCaps: Boolean,
    dense: Boolean,
    contentClass: String,
    "onUpdate:modelValue": [Function, Array]
  },
  setup(props, { slots, emit }) {
    const { proxy } = getCurrentInstance();
    const $q = useQuasar();
    const { registerTick: registerScrollTick } = useTick();
    const { registerTick: registerUpdateArrowsTick } = useTick();
    const { registerTick: registerAnimateTick } = useTick();
    const {
      registerTimeout: registerFocusTimeout,
      removeTimeout: removeFocusTimeout
    } = useTimeout();
    const {
      registerTimeout: registerScrollToTabTimeout,
      removeTimeout: removeScrollToTabTimeout
    } = useTimeout();
    const rootRef = shallowRef(null);
    const contentRef = shallowRef(null);
    const currentModel = ref(props.modelValue);
    const scrollable = ref(false);
    const leftArrow = ref(true);
    const rightArrow = ref(false);
    const justify = ref(false);
    const tabDataList = [];
    const tabDataListLen = ref(0);
    const hasFocus = ref(false);
    let animateTimer = null, scrollTimer = null, unwatchRoute;
    const tabProps = computed(() => ({
      activeClass: props.activeClass,
      activeColor: props.activeColor,
      activeBgColor: props.activeBgColor,
      indicatorClass: getIndicatorClass(
        props.indicatorColor,
        props.switchIndicator,
        props.vertical
      ),
      narrowIndicator: props.narrowIndicator,
      inlineLabel: props.inlineLabel,
      noCaps: props.noCaps
    }));
    const tabStopName = computed(() => {
      const len = tabDataListLen.value;
      const val = currentModel.value;
      let firstEnabled = null;
      for (let i = 0; i < len; i++) {
        const tab = tabDataList[i];
        if (!tab.disable.value) {
          if (tab.name.value === val) return val;
          if (firstEnabled === null) firstEnabled = tab.name.value;
        }
      }
      return firstEnabled;
    });
    const alignClass = computed(() => {
      const align = scrollable.value ? "left" : justify.value ? "justify" : props.align;
      return `q-tabs__content--align-${align}`;
    });
    const classes = computed(
      () => `q-tabs row no-wrap items-center q-tabs--${scrollable.value ? "" : "not-"}scrollable q-tabs--${props.vertical ? "vertical" : "horizontal"} q-tabs__arrows--${props.outsideArrows ? "outside" : "inside"} q-tabs--mobile-with${props.mobileArrows ? "" : "out"}-arrows` + (props.dense ? " q-tabs--dense" : "") + (props.shrink ? " col-shrink" : "") + (props.stretch ? " self-stretch" : "")
    );
    const innerClass = computed(
      () => "q-tabs__content row no-wrap items-center self-stretch hide-scrollbar relative-position " + alignClass.value + (props.contentClass !== void 0 ? ` ${props.contentClass}` : "")
    );
    const sizeProp = computed(() => props.vertical ? "height" : "width");
    const isRTL = computed(() => !props.vertical && $q.lang.rtl === true);
    watch(isRTL, updateArrows);
    watch(
      () => props.modelValue,
      (name) => {
        updateModel({ name, setCurrent: true, skipEmit: true });
      }
    );
    watch(() => props.outsideArrows, recalculateScroll);
    function updateModel({ name, setCurrent, skipEmit }) {
      if (currentModel.value === name) return;
      if (!skipEmit && props["onUpdate:modelValue"] !== void 0) {
        emit("update:modelValue", name);
      }
      if (setCurrent || props["onUpdate:modelValue"] === void 0) {
        animate(currentModel.value, name);
        currentModel.value = name;
      }
    }
    function recalculateScroll() {
      registerScrollTick(() => {
        if (rootRef.value) {
          updateContainer({
            width: rootRef.value.offsetWidth,
            height: rootRef.value.offsetHeight
          });
        }
      });
    }
    function updateContainer(domSize) {
      if (contentRef.value === null) return;
      const size = domSize[sizeProp.value], scrollSize = Array.prototype.reduce.call(
        contentRef.value.children,
        (acc, el) => acc + el.getBoundingClientRect()[sizeProp.value],
        0
      ), scroll = size > 0 && scrollSize - size > 1;
      scrollable.value = scroll;
      if (scroll) registerUpdateArrowsTick(updateArrows);
      justify.value = size < Number.parseInt(props.breakpoint, 10);
    }
    useElementSize({ debounce: 100, onResize: updateContainer });
    function animate(oldName, newName) {
      const oldTab = oldName !== void 0 && oldName !== null && oldName !== "" ? tabDataList.find((tab) => tab.name.value === oldName) : null, newTab = newName !== void 0 && newName !== null && newName !== "" ? tabDataList.find((tab) => tab.name.value === newName) : null;
      if (hadActivated) {
        hadActivated = false;
      } else if (oldTab && newTab) {
        const oldEl = oldTab.tabIndicatorRef.value, newEl = newTab.tabIndicatorRef.value;
        if (animateTimer !== null) {
          clearTimeout(animateTimer);
          animateTimer = null;
        }
        oldEl.style.transition = "none";
        oldEl.style.transform = "none";
        newEl.style.transition = "none";
        newEl.style.transform = "none";
        const oldPos = oldEl.getBoundingClientRect(), newPos = newEl.getBoundingClientRect();
        newEl.style.transform = props.vertical ? `translateY(${oldPos.top - newPos.top}px) scaleY(${newPos.height ? oldPos.height / newPos.height : 1})` : `translateX(${oldPos.left - newPos.left}px) scaleX(${newPos.width ? oldPos.width / newPos.width : 1})`;
        registerAnimateTick(() => {
          animateTimer = setTimeout(() => {
            animateTimer = null;
            newEl.style.transition = "transform .25s cubic-bezier(.4, 0, .2, 1)";
            newEl.style.transform = "none";
          }, 70);
        });
      }
      if (newTab && scrollable.value) {
        scrollToTabEl(newTab.rootRef.value);
      }
    }
    function scrollToTabEl(el) {
      const { left, width, top, height } = contentRef.value.getBoundingClientRect(), newPos = el.getBoundingClientRect();
      let offset = props.vertical ? newPos.top - top : newPos.left - left;
      if (offset < 0) {
        contentRef.value[props.vertical ? "scrollTop" : "scrollLeft"] += Math.floor(offset);
        updateArrows();
        return;
      }
      offset += props.vertical ? newPos.height - height : newPos.width - width;
      if (offset > 0) {
        contentRef.value[props.vertical ? "scrollTop" : "scrollLeft"] += Math.ceil(offset);
        updateArrows();
      }
    }
    function updateArrows() {
      const content = contentRef.value;
      if (content === null) return;
      const rect = content.getBoundingClientRect(), pos = props.vertical ? content.scrollTop : Math.abs(content.scrollLeft);
      if (isRTL.value) {
        leftArrow.value = Math.ceil(pos + rect.width) < content.scrollWidth - 1;
        rightArrow.value = pos > 0;
      } else {
        leftArrow.value = pos > 0;
        rightArrow.value = props.vertical ? Math.ceil(pos + rect.height) < content.scrollHeight : Math.ceil(pos + rect.width) < content.scrollWidth;
      }
    }
    function animScrollTo(value) {
      if (scrollTimer !== null) clearInterval(scrollTimer);
      scrollTimer = setInterval(() => {
        if (scrollTowards(value)) stopAnimScroll();
      }, 5);
    }
    function scrollToStart() {
      animScrollTo(isRTL.value ? Number.MAX_SAFE_INTEGER : 0);
    }
    function scrollToEnd() {
      animScrollTo(isRTL.value ? 0 : Number.MAX_SAFE_INTEGER);
    }
    function stopAnimScroll() {
      if (scrollTimer !== null) {
        clearInterval(scrollTimer);
        scrollTimer = null;
      }
    }
    function onKbdNavigate(keyCode, fromEl) {
      const tabs = Array.prototype.filter.call(
        contentRef.value.children,
        (el) => el === fromEl || el.matches?.(".q-tab.q-focusable")
      );
      const len = tabs.length;
      if (len === 0) return;
      if (keyCode === 36) {
        scrollToTabEl(tabs[0]);
        tabs[0].focus();
        return true;
      }
      if (keyCode === 35) {
        scrollToTabEl(tabs[len - 1]);
        tabs[len - 1].focus();
        return true;
      }
      const dirPrev = keyCode === (props.vertical ? 38 : 37);
      const dirNext = keyCode === (props.vertical ? 40 : 39);
      const dir = dirPrev ? -1 : dirNext ? 1 : void 0;
      if (dir !== void 0) {
        const rtlDir = props.vertical !== true && isRTL.value ? -1 : 1;
        const index = (tabs.indexOf(fromEl) + dir * rtlDir + len) % len;
        scrollToTabEl(tabs[index]);
        tabs[index].focus({ preventScroll: true });
        return true;
      }
    }
    const posFn = computed(
      () => isRTL.value ? {
        get: (content) => Math.abs(content.scrollLeft),
        set: (content, pos) => {
          content.scrollLeft = -pos;
        }
      } : props.vertical ? {
        get: (content) => content.scrollTop,
        set: (content, pos) => {
          content.scrollTop = pos;
        }
      } : {
        get: (content) => content.scrollLeft,
        set: (content, pos) => {
          content.scrollLeft = pos;
        }
      }
    );
    function scrollTowards(value) {
      const content = contentRef.value, { get, set } = posFn.value;
      let done = false, pos = get(content);
      const direction = value < pos ? -1 : 1;
      pos += direction * 5;
      if (pos < 0) {
        done = true;
        pos = 0;
      } else if (direction === -1 && pos <= value || direction === 1 && pos >= value) {
        done = true;
        pos = value;
      }
      set(content, pos);
      updateArrows();
      return done;
    }
    function updateActiveRoute() {
      let name = null, bestScore = { matchedLen: 0, queryDiff: 9999, hrefLen: 0 };
      const list = tabDataList.filter(
        (tab) => tab.routeData?.hasRouterLink.value === true
      );
      const { hash: currentHash, query: currentQuery } = proxy.$route;
      const currentQueryLen = Object.keys(currentQuery).length;
      for (const tab of list) {
        const exact = tab.routeData.exact.value === true;
        if (!tab.routeData[exact ? "linkIsExactActive" : "linkIsActive"].value) {
          continue;
        }
        const { hash, query, matched, href } = tab.routeData.resolvedLink.value;
        const queryLen = Object.keys(query).length;
        if (exact) {
          if (hash !== currentHash) {
            continue;
          }
          if (queryLen !== currentQueryLen || !hasQueryIncluded(currentQuery, query)) {
            continue;
          }
          name = tab.name.value;
          break;
        }
        if (hash !== "" && hash !== currentHash) {
          continue;
        }
        if (queryLen !== 0 && !hasQueryIncluded(query, currentQuery)) {
          continue;
        }
        const newScore = {
          matchedLen: matched.length,
          queryDiff: currentQueryLen - queryLen,
          hrefLen: href.length - hash.length
        };
        if (newScore.matchedLen > bestScore.matchedLen) {
          name = tab.name.value;
          bestScore = newScore;
          continue;
        } else if (newScore.matchedLen !== bestScore.matchedLen) {
          continue;
        }
        if (newScore.queryDiff < bestScore.queryDiff) {
          name = tab.name.value;
          bestScore = newScore;
        } else if (newScore.queryDiff !== bestScore.queryDiff) {
          continue;
        }
        if (newScore.hrefLen > bestScore.hrefLen) {
          name = tab.name.value;
          bestScore = newScore;
        }
      }
      if (name === null && tabDataList.some(
        (tab) => tab.routeData === void 0 && tab.name.value === currentModel.value
      )) {
        hadActivated = false;
        return;
      }
      updateModel({ name, setCurrent: true });
    }
    function onFocusin(e) {
      removeFocusTimeout();
      if (!hasFocus.value && rootRef.value !== null && e.target && typeof e.target.closest === "function") {
        const tab = e.target.closest(".q-tab");
        if (tab && rootRef.value.contains(tab)) {
          hasFocus.value = true;
          if (scrollable.value) scrollToTabEl(tab);
        }
      }
    }
    function onFocusout() {
      registerFocusTimeout(() => {
        hasFocus.value = false;
      }, 30);
    }
    function verifyRouteModel() {
      if ($tabs.avoidRouteWatcher === false) {
        registerScrollToTabTimeout(updateActiveRoute);
      } else {
        removeScrollToTabTimeout();
      }
    }
    function watchRoute() {
      if (unwatchRoute === void 0) {
        const unwatch = watch(() => proxy.$route.fullPath, verifyRouteModel);
        unwatchRoute = () => {
          unwatch();
          unwatchRoute = void 0;
        };
      }
    }
    function registerTab(tabData) {
      tabDataList.push(tabData);
      tabDataListLen.value++;
      recalculateScroll();
      if (tabData.routeData === void 0 || proxy.$route === void 0) {
        registerScrollToTabTimeout(() => {
          if (scrollable.value) {
            const value = currentModel.value;
            const newTab = value !== void 0 && value !== null && value !== "" ? tabDataList.find((tab) => tab.name.value === value) : null;
            if (newTab) scrollToTabEl(newTab.rootRef.value);
          }
        });
      } else {
        watchRoute();
        if (tabData.routeData.hasRouterLink.value) {
          verifyRouteModel();
        }
      }
    }
    function unregisterTab(tabData) {
      tabDataList.splice(tabDataList.indexOf(tabData), 1);
      tabDataListLen.value--;
      recalculateScroll();
      if (unwatchRoute !== void 0 && tabData.routeData !== void 0) {
        if (tabDataList.every((tab) => tab.routeData === void 0)) {
          unwatchRoute();
        }
        verifyRouteModel();
      }
    }
    const $tabs = {
      currentModel,
      tabProps,
      hasFocus,
      tabStopName,
      registerTab,
      unregisterTab,
      verifyRouteModel,
      updateModel,
      onKbdNavigate,
      avoidRouteWatcher: false
      // false | string (uid)
    };
    provide(tabsKey, $tabs);
    function cleanup() {
      if (animateTimer !== null) clearTimeout(animateTimer);
      stopAnimScroll();
      unwatchRoute?.();
    }
    let hadRouteWatcher = false, hadActivated = false;
    onBeforeUnmount(cleanup);
    onDeactivated(() => {
      hadRouteWatcher = unwatchRoute !== void 0;
      cleanup();
    });
    onActivated(() => {
      if (hadRouteWatcher) {
        watchRoute();
        hadActivated = true;
        verifyRouteModel();
      }
      recalculateScroll();
    });
    return () => h(
      "div",
      {
        ref: rootRef,
        class: classes.value,
        role: "tablist",
        "aria-orientation": props.vertical ? "vertical" : "horizontal",
        onFocusin,
        onFocusout
      },
      [
        h(
          "div",
          {
            ref: contentRef,
            class: innerClass.value,
            onScroll: updateArrows
          },
          hSlot(slots.default)
        ),
        h(QIcon, {
          class: "q-tabs__arrow q-tabs__arrow--left absolute q-tab__icon" + (leftArrow.value ? "" : " q-tabs__arrow--faded"),
          name: props.leftIcon || $q.iconSet.tabs[props.vertical ? "up" : "left"],
          onMousedownPassive: scrollToStart,
          onTouchstartPassive: scrollToStart,
          onMouseupPassive: stopAnimScroll,
          onMouseleavePassive: stopAnimScroll,
          onTouchendPassive: stopAnimScroll
        }),
        h(QIcon, {
          class: "q-tabs__arrow q-tabs__arrow--right absolute q-tab__icon" + (rightArrow.value ? "" : " q-tabs__arrow--faded"),
          name: props.rightIcon || $q.iconSet.tabs[props.vertical ? "down" : "right"],
          onMousedownPassive: scrollToEnd,
          onTouchstartPassive: scrollToEnd,
          onMouseupPassive: stopAnimScroll,
          onMouseleavePassive: stopAnimScroll,
          onTouchendPassive: stopAnimScroll
        })
      ]
    );
  }
});
let id = 0;
const useTabEmits = ["click", "keydown"];
const useTabProps = {
  icon: String,
  label: [Number, String],
  alert: [Boolean, String],
  alertIcon: String,
  name: {
    type: [Number, String],
    default: () => `t_${id++}`
  },
  noCaps: Boolean,
  tabindex: [String, Number],
  disable: Boolean,
  contentClass: String,
  ripple: {
    type: [Boolean, Object],
    default: true
  }
};
const rippleKeyCodes = [13, 32];
function useTab(props, slots, emit, routeData) {
  const $tabs = inject(tabsKey, emptyRenderFn);
  if ($tabs === emptyRenderFn) {
    console.error("QTab/QRouteTab component needs to be child of QTabs");
    return emptyRenderFn;
  }
  const { proxy } = getCurrentInstance();
  const blurTargetRef = shallowRef(null);
  const rootRef = shallowRef(null);
  const tabIndicatorRef = shallowRef(null);
  function getRipple() {
    return props.disable || props.ripple === false ? false : {
      keyCodes: rippleKeyCodes,
      early: true,
      ...props.ripple === true ? {} : props.ripple
    };
  }
  function getClasses(isActive2) {
    const tabProps = $tabs.tabProps.value;
    return "q-tab relative-position self-stretch flex flex-center text-center" + (isActive2 ? " q-tab--active" + (tabProps.activeClass ? " " + tabProps.activeClass : "") + (tabProps.activeColor ? ` text-${tabProps.activeColor}` : "") + (tabProps.activeBgColor ? ` bg-${tabProps.activeBgColor}` : "") : " q-tab--inactive") + (props.icon && props.label && !tabProps.inlineLabel ? " q-tab--full" : "") + (props.noCaps || tabProps.noCaps ? " q-tab--no-caps" : "") + (props.disable ? " disabled" : " q-focusable q-hoverable cursor-pointer") + (routeData !== void 0 ? routeData.linkClass.value : "");
  }
  function getInnerClass() {
    return "q-tab__content self-stretch flex-center relative-position q-anchor--skip non-selectable " + ($tabs.tabProps.value.inlineLabel ? "row no-wrap q-tab__content--inline" : "column") + (props.contentClass !== void 0 ? ` ${props.contentClass}` : "");
  }
  const isActive = computed(() => $tabs.currentModel.value === props.name);
  const tabIndex = computed(() => {
    if (props.disable || $tabs.hasFocus.value) return -1;
    const tabStop = $tabs.tabStopName.value;
    return tabStop === null || tabStop === props.name ? props.tabindex || 0 : -1;
  });
  function onClick(e, keyboard) {
    if (!keyboard && !e?.qAvoidFocus) {
      blurTargetRef.value?.focus({ preventScroll: true });
    }
    if (props.disable) {
      if (routeData?.hasRouterLink.value === true) stopAndPrevent(e);
      return;
    }
    if (routeData === void 0) {
      $tabs.updateModel({ name: props.name });
      emit("click", e);
      return;
    }
    if (routeData.hasRouterLink.value) {
      const go = (opts = {}) => {
        let hardError;
        const reqId = opts.to === void 0 || isDeepEqual(opts.to, props.to) ? $tabs.avoidRouteWatcher = uid() : null;
        return routeData.navigateToRouterLink(e, { ...opts, returnRouterError: true }).catch((err) => {
          hardError = err;
        }).then((softError) => {
          if (reqId === $tabs.avoidRouteWatcher) {
            $tabs.avoidRouteWatcher = false;
            if (hardError === void 0 && (softError === void 0 || softError.message?.startsWith(
              "Avoided redundant navigation"
            ) === true)) {
              $tabs.updateModel({ name: props.name });
            }
          }
          if (opts.returnRouterError) {
            return hardError !== void 0 ? Promise.reject(hardError) : softError;
          }
        });
      };
      emit("click", e, go);
      if (!e.defaultPrevented) go();
      return;
    }
    emit("click", e);
  }
  function onKeydown(e) {
    emit("keydown", e);
    if (e.defaultPrevented) return;
    if (isKeyCode(e, [13, 32])) {
      onClick(e, true);
    } else if (e.keyCode >= 35 && e.keyCode <= 40 && !e.altKey && !e.metaKey && !shouldIgnoreKey(e) && // keep last: it navigates
    $tabs.onKbdNavigate(e.keyCode, proxy.$el)) {
      stopAndPrevent(e);
    }
  }
  function getContent() {
    const tabProps = $tabs.tabProps.value, narrow = tabProps.narrowIndicator, content = [], indicator = h("div", {
      ref: tabIndicatorRef,
      class: ["q-tab__indicator", tabProps.indicatorClass]
    });
    if (props.icon !== void 0) {
      content.push(
        h(QIcon, {
          class: "q-tab__icon",
          name: props.icon
        })
      );
    }
    if (props.label !== void 0) {
      content.push(h("div", { class: "q-tab__label" }, props.label));
    }
    if (props.alert) {
      content.push(
        props.alertIcon !== void 0 ? h(QIcon, {
          class: "q-tab__alert-icon",
          color: props.alert !== true ? props.alert : void 0,
          name: props.alertIcon
        }) : h("div", {
          class: "q-tab__alert" + (props.alert !== true ? ` text-${props.alert}` : "")
        })
      );
    }
    if (narrow) content.push(indicator);
    const node = [
      h("div", { class: "q-focus-helper", tabindex: -1, ref: blurTargetRef }),
      h("div", { class: getInnerClass() }, hMergeSlot(slots.default, content))
    ];
    if (!narrow) node.push(indicator);
    return node;
  }
  const tabData = {
    name: computed(() => props.name),
    disable: computed(() => props.disable),
    rootRef,
    tabIndicatorRef,
    routeData
  };
  onBeforeUnmount(() => {
    $tabs.unregisterTab(tabData);
  });
  onMounted(() => {
    $tabs.registerTab(tabData);
  });
  function renderTab(tag, customData) {
    const data = {
      ref: rootRef,
      class: getClasses(isActive.value),
      tabindex: tabIndex.value,
      role: "tab",
      "aria-selected": isActive.value ? "true" : "false",
      "aria-disabled": props.disable ? "true" : void 0,
      onClick,
      onKeydown,
      ...customData
    };
    return withDirectives(h(tag, data, getContent()), [[Ripple, getRipple()]]);
  }
  return { renderTab, $tabs };
}
const QTab = /* @__PURE__ */ createComponent({
  name: "QTab",
  props: useTabProps,
  emits: useTabEmits,
  setup(props, { slots, emit }) {
    const { renderTab } = useTab(props, slots, emit);
    return () => renderTab("div");
  }
});
const { passive, passiveCapture, notPassive, notPassiveCapture } = listenOpts;
const defaultSensitivity = [0.06, 6, 50];
function parseArg(ctx, arg) {
  ctx.arg = arg;
  if (typeof arg !== "string" || arg.length === 0) {
    ctx.sensitivity = defaultSensitivity;
    return;
  }
  const data = [...defaultSensitivity];
  const parts = arg.split(":");
  for (let i = 0; i < 3 && i < parts.length; i++) {
    const v = Number.parseFloat(parts[i]);
    if (v) data[i] = v;
  }
  ctx.sensitivity = data;
}
function bind(el, ctx, modifiers) {
  ctx.modifiers = modifiers;
  ctx.direction = getModifierDirections(modifiers);
  const mouseCapture = modifiers.mouseCapture || modifiers.mousecapture;
  const mouseOpts = modifiers.mouse ? mouseCapture ? passiveCapture : passive : null;
  ctx.mouseMoveOpts = mouseCapture ? notPassiveCapture : notPassive;
  if (mouseOpts !== ctx.mouseOpts) {
    if (ctx.mouseOpts !== null) {
      el.removeEventListener("mousedown", onMouseStart, ctx.mouseOpts);
    }
    if (mouseOpts !== null) {
      el.addEventListener("mousedown", onMouseStart, mouseOpts);
    }
    ctx.mouseOpts = mouseOpts;
  }
  const touchOpts = client.has.touch ? modifiers.capture ? passiveCapture : passive : null;
  if (touchOpts !== ctx.touchOpts) {
    if (ctx.touchOpts !== null) {
      el.removeEventListener("touchstart", onTouchStart, ctx.touchOpts);
    }
    if (touchOpts !== null) {
      el.addEventListener("touchstart", onTouchStart, touchOpts);
    }
    ctx.touchOpts = touchOpts;
  }
}
function onMouseStart(evt) {
  const ctx = evt.currentTarget.__qtouchswipe;
  if (shouldStart(evt, ctx) && leftClick(evt)) {
    ctx.target = document;
    ctx.moveOpts = ctx.mouseMoveOpts;
    document.addEventListener("mousemove", ctx, ctx.moveOpts);
    document.addEventListener("mouseup", ctx, notPassiveCapture);
    start(ctx, evt, true);
  }
}
function onTouchStart(evt) {
  const ctx = evt.currentTarget.__qtouchswipe;
  if (shouldStart(evt, ctx)) {
    const { target } = evt;
    ctx.target = target;
    target.addEventListener("touchmove", ctx, notPassiveCapture);
    target.addEventListener("touchcancel", ctx, notPassiveCapture);
    target.addEventListener("touchend", ctx, notPassiveCapture);
    start(ctx, evt, false);
  }
}
function handleEvent(evt) {
  if (evt.type === "mousemove" || evt.type === "touchmove") {
    move(this, evt);
  } else {
    end(this, evt);
  }
}
function start(ctx, evt, mouse) {
  if (client.is.firefox) preventDraggable(ctx.el, true);
  const pos = position(evt);
  ctx.event = {
    x: pos.left,
    y: pos.top,
    time: Date.now(),
    mouse,
    dir: false
  };
}
function move(ctx, evt) {
  const { event } = ctx;
  if (event === void 0) return;
  if (event.dir !== false) {
    stopAndPrevent(evt);
    return;
  }
  const time = Date.now() - event.time;
  if (time === 0) return;
  const pos = position(evt), distX = pos.left - event.x, absX = Math.abs(distX), distY = pos.top - event.y, absY = Math.abs(distY), { sensitivity, direction } = ctx;
  if (!event.mouse) {
    if (absX < sensitivity[1] && absY < sensitivity[1]) {
      end(ctx, evt);
      return;
    }
  } else if (window.getSelection().toString() !== "") {
    end(ctx, evt);
    return;
  } else if (absX < sensitivity[2] && absY < sensitivity[2]) {
    return;
  }
  const velX = absX / time, velY = absY / time;
  if (direction.vertical && absX < absY && absX < 100 && velY > sensitivity[0]) {
    event.dir = distY < 0 ? "up" : "down";
  }
  if (direction.horizontal && absX > absY && absY < 100 && velX > sensitivity[0]) {
    event.dir = distX < 0 ? "left" : "right";
  }
  if (direction.up && absX < absY && distY < 0 && absX < 100 && velY > sensitivity[0]) {
    event.dir = "up";
  }
  if (direction.down && absX < absY && distY > 0 && absX < 100 && velY > sensitivity[0]) {
    event.dir = "down";
  }
  if (direction.left && absX > absY && distX < 0 && absY < 100 && velX > sensitivity[0]) {
    event.dir = "left";
  }
  if (direction.right && absX > absY && distX > 0 && absY < 100 && velX > sensitivity[0]) {
    event.dir = "right";
  }
  if (event.dir === false) {
    end(ctx, evt);
    return;
  }
  stopAndPrevent(evt);
  if (event.mouse) {
    ctx.styled = true;
    document.body.classList.add("no-pointer-events--children", "non-selectable");
    clearSelection();
  }
  ctx.handler({
    evt,
    touch: !event.mouse,
    mouse: event.mouse,
    direction: event.dir,
    duration: time,
    distance: {
      x: absX,
      y: absY
    }
  });
}
function end(ctx, evt) {
  const { event, target } = ctx;
  if (event === void 0) return;
  if (event.mouse) {
    target.removeEventListener("mousemove", ctx, ctx.moveOpts);
    target.removeEventListener("mouseup", ctx, notPassiveCapture);
  } else {
    target.removeEventListener("touchmove", ctx, notPassiveCapture);
    target.removeEventListener("touchcancel", ctx, notPassiveCapture);
    target.removeEventListener("touchend", ctx, notPassiveCapture);
  }
  if (client.is.firefox) preventDraggable(ctx.el, false);
  if (ctx.styled) {
    ctx.styled = false;
    document.body.classList.remove(
      "no-pointer-events--children",
      "non-selectable"
    );
  }
  if (evt !== void 0 && event.dir !== false) stopAndPrevent(evt);
  ctx.event = void 0;
  ctx.target = null;
}
const TouchSwipe = /* @__PURE__ */ createDirective(
  {
    name: "touch-swipe",
    beforeMount(el, { value, arg, modifiers }) {
      const ctx = {
        handleEvent,
        el,
        handler: value,
        arg: void 0,
        sensitivity: void 0,
        modifiers: void 0,
        direction: void 0,
        mouseOpts: null,
        mouseMoveOpts: null,
        touchOpts: null,
        // the gesture listeners' target while a gesture is tracked
        target: null,
        moveOpts: null,
        event: void 0,
        styled: false
      };
      el.__qtouchswipe = ctx;
      parseArg(ctx, arg);
      bind(el, ctx, modifiers);
      if (ctx.touchOpts !== null) {
        el.addEventListener("touchmove", noop, notPassiveCapture);
      }
    },
    updated(el, { oldValue, value, arg, modifiers }) {
      const ctx = el.__qtouchswipe;
      if (ctx === void 0) return;
      if (oldValue !== value) {
        if (typeof value !== "function") end(ctx);
        ctx.handler = value;
      }
      if (arg !== ctx.arg) parseArg(ctx, arg);
      if (modifiers !== ctx.modifiers) bind(el, ctx, modifiers);
    },
    beforeUnmount(el) {
      const ctx = el.__qtouchswipe;
      if (ctx === void 0) return;
      end(ctx);
      if (ctx.mouseOpts !== null) {
        el.removeEventListener("mousedown", onMouseStart, ctx.mouseOpts);
      }
      if (ctx.touchOpts !== null) {
        el.removeEventListener("touchstart", onTouchStart, ctx.touchOpts);
        el.removeEventListener("touchmove", noop, notPassiveCapture);
      }
      el.__qtouchswipe = void 0;
    }
  }
);
function useRenderCache() {
  let cache = /* @__PURE__ */ Object.create(null);
  return {
    getCache: (key, defaultValue) => Object.hasOwn(cache, key) ? cache[key] : cache[key] = typeof defaultValue === "function" ? defaultValue() : defaultValue,
    setCache(key, obj) {
      cache[key] = obj;
    },
    hasCache(key) {
      return Object.hasOwn(cache, key);
    },
    clearCache(key) {
      if (key !== void 0) {
        delete cache[key];
      } else {
        cache = /* @__PURE__ */ Object.create(null);
      }
    }
  };
}
const usePanelChildProps = {
  name: { required: true },
  disable: Boolean
};
const panelClassProps = { class: "q-panel scroll" };
const PanelWrapper = {
  setup(_, { slots }) {
    return () => (
      // the ARIA role belongs to the panel component inside
      // (QTabPanel/QStep/QCarouselSlide), not to this wrapper
      h("div", panelClassProps, hSlot(slots.default))
    );
  }
};
const usePanelProps = {
  modelValue: {
    required: true
  },
  animated: Boolean,
  infinite: Boolean,
  swipeable: Boolean,
  vertical: Boolean,
  transitionPrev: String,
  transitionNext: String,
  transitionDuration: {
    type: [String, Number],
    default: 300
  },
  keepAlive: Boolean,
  keepAliveInclude: [String, Array, RegExp],
  keepAliveExclude: [String, Array, RegExp],
  keepAliveMax: Number
};
const usePanelEmits = [
  "update:modelValue",
  "beforeTransition",
  "transition"
];
function isValidPanelName(name) {
  return name !== void 0 && name !== null && name !== "";
}
function isPanelVNode(vnode) {
  return vnode.props !== null && vnode.props.slot === void 0 && isValidPanelName(vnode.props.name);
}
function usePanel() {
  const { props, emit, proxy } = getCurrentInstance();
  const $q = useQuasar();
  const { getCache } = useRenderCache();
  const { registerTimeout } = useTimeout();
  let panels, forcedPanelTransition;
  const panelTransition = ref(null);
  const panelIndex = { value: null };
  function onSwipe(evt) {
    const dir = props.vertical ? "up" : "left";
    goToPanelByOffset(
      (!props.vertical && $q.lang.rtl ? -1 : 1) * (evt.direction === dir ? 1 : -1)
    );
  }
  const panelDirectives = computed(() => [
    [
      TouchSwipe,
      // TouchSwipe only acquires gestures while its value is a function;
      // detaching the directive instead would re-create every panel on a
      // swipeable toggle (#12668)
      props.swipeable ? onSwipe : void 0,
      void 0,
      {
        horizontal: !props.vertical,
        vertical: props.vertical,
        mouse: true
      }
    ]
  ]);
  function getTransitionPrev() {
    return props.transitionPrev || `slide-${props.vertical ? "down" : $q.lang.rtl ? "left" : "right"}`;
  }
  function getTransitionNext() {
    return props.transitionNext || `slide-${props.vertical ? "up" : $q.lang.rtl ? "right" : "left"}`;
  }
  function getContentKey() {
    return typeof props.modelValue === "string" || typeof props.modelValue === "number" ? props.modelValue : String(props.modelValue);
  }
  const keepAliveProps = computed(() => ({
    include: props.keepAliveInclude,
    exclude: props.keepAliveExclude,
    max: props.keepAliveMax
  }));
  const needsUniqueKeepAliveWrapper = computed(
    () => props.keepAliveInclude !== void 0 || props.keepAliveExclude !== void 0
  );
  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      const index = isValidPanelName(newVal) ? getPanelIndex(newVal) : -1;
      if (!forcedPanelTransition) {
        updatePanelTransition(
          index === -1 ? 0 : index < getPanelIndex(oldVal) ? -1 : 1
        );
      }
      if (panelIndex.value !== index) {
        panelIndex.value = index;
        emit("beforeTransition", newVal, oldVal);
        registerTimeout(() => {
          emit("transition", newVal, oldVal);
        }, props.transitionDuration);
      }
    }
  );
  function nextPanel() {
    goToPanelByOffset(1);
  }
  function previousPanel() {
    goToPanelByOffset(-1);
  }
  function goToPanel(name) {
    emit("update:modelValue", name);
  }
  function getPanelIndex(name) {
    return panels.findIndex(
      (panel) => panel.props.name === name && panel.props.disable !== "" && panel.props.disable !== true
    );
  }
  function getEnabledPanels() {
    return panels.filter(
      (panel) => panel.props.disable !== "" && panel.props.disable !== true
    );
  }
  function updatePanelTransition(direction) {
    const val = direction !== 0 && props.animated && panelIndex.value !== -1 ? "q-transition--" + (direction === -1 ? getTransitionPrev() : getTransitionNext()) : null;
    if (panelTransition.value !== val) {
      panelTransition.value = val;
    }
  }
  function goToPanelByOffset(direction, startIndex = panelIndex.value) {
    let index = startIndex + direction;
    while (index >= 0 && index < panels.length) {
      const opt = panels[index];
      if (opt !== void 0 && opt.props.disable !== "" && opt.props.disable !== true) {
        updatePanelTransition(direction);
        forcedPanelTransition = true;
        emit("update:modelValue", opt.props.name);
        setTimeout(() => {
          forcedPanelTransition = false;
        }, 0);
        return;
      }
      index += direction;
    }
    if (props.infinite && panels.length !== 0 && startIndex !== -1 && startIndex !== panels.length) {
      goToPanelByOffset(direction, direction === -1 ? panels.length : -1);
    }
  }
  function updatePanelIndex() {
    const index = getPanelIndex(props.modelValue);
    if (panelIndex.value !== index) {
      panelIndex.value = index;
    }
    return true;
  }
  function getPanelContentChild() {
    const panel = isValidPanelName(props.modelValue) && updatePanelIndex() && panels[panelIndex.value];
    const contentKey = getContentKey();
    const transitionStyle = `--q-transition-duration: ${props.transitionDuration}ms`;
    return props.keepAlive ? [
      h(KeepAlive, keepAliveProps.value, [
        h(
          needsUniqueKeepAliveWrapper.value ? getCache(contentKey, () => ({
            ...PanelWrapper,
            name: contentKey
          })) : PanelWrapper,
          { key: contentKey, style: transitionStyle },
          () => panel
        )
      ])
    ] : [
      h(
        "div",
        {
          class: "q-panel scroll",
          style: transitionStyle,
          key: contentKey
        },
        [panel]
      )
    ];
  }
  function getPanelContent() {
    if (panels.length === 0) return;
    return props.animated ? [h(Transition, { name: panelTransition.value }, getPanelContentChild)] : getPanelContentChild();
  }
  function updatePanelsList(slots) {
    panels = getNormalizedVNodes(hSlot(slots.default, []), isPanelVNode);
    return panels.length;
  }
  function getPanels() {
    return panels;
  }
  Object.assign(proxy, {
    next: nextPanel,
    previous: previousPanel,
    goTo: goToPanel
  });
  return {
    panelIndex,
    panelTransition,
    panelDirectives,
    updatePanelsList,
    updatePanelIndex,
    getPanelContent,
    getEnabledPanels,
    getPanels,
    isValidPanelName,
    keepAliveProps,
    needsUniqueKeepAliveWrapper,
    goToPanelByOffset,
    goToPanel,
    nextPanel,
    previousPanel
  };
}
const QTabPanels = /* @__PURE__ */ createComponent({
  name: "QTabPanels",
  props: {
    ...usePanelProps,
    ...useDarkProps
  },
  emits: usePanelEmits,
  setup(props, { slots }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const { updatePanelsList, getPanelContent, panelDirectives } = usePanel();
    const classes = computed(
      () => "q-tab-panels q-panel-parent" + (isDark() ? " q-tab-panels--dark q-dark" : "")
    );
    return () => {
      updatePanelsList(slots);
      return withDirectives(
        h("div", { class: classes.value }, getPanelContent()),
        panelDirectives.value
      );
    };
  }
});
const QTabPanel = /* @__PURE__ */ createComponent({
  name: "QTabPanel",
  props: usePanelChildProps,
  setup(_, { slots }) {
    return () => h(
      "div",
      {
        class: "q-tab-panel",
        role: "tabpanel",
        // per the WAI-ARIA tabs pattern, so that keyboard users can
        // reach the panel content even when nothing in it is focusable
        tabindex: 0
      },
      hSlot(slots.default)
    );
  }
});
function throttle(fn, limit = 250, trailing) {
  let timer = null, lastThis, lastArgs = null, result;
  function run() {
    const context = lastThis;
    const args = lastArgs;
    lastThis = void 0;
    lastArgs = null;
    result = fn.apply(context, args);
  }
  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }
  function runTrailing() {
    timer = setTimeout(onTimeout, limit);
    run();
  }
  function onTimeout() {
    timer = null;
    if (lastArgs !== null) {
      runTrailing();
    }
  }
  function throttled(...args) {
    if (timer === null) {
      timer = setTimeout(onTimeout, limit);
      result = fn.apply(this, args);
    }
    return result;
  }
  throttled.cancel = () => {
    clearTimer();
    lastThis = void 0;
    lastArgs = null;
  };
  throttled.flush = () => {
    if (lastArgs !== null) {
      clearTimer();
      runTrailing();
    }
  };
  return throttled;
}
const reRGBA = /^rgb(a)?\((\d{1,3}),(\d{1,3}),(\d{1,3}),?([01]?\.?\d*?)?\)$/;
function rgbToHex({ r, g, b, a }) {
  const alpha = a !== void 0;
  r = Math.round(r);
  g = Math.round(g);
  b = Math.round(b);
  if (r > 255 || g > 255 || b > 255 || alpha && a > 100) {
    throw new TypeError(
      "Expected 3 numbers below 256 (and optionally one below 100)"
    );
  }
  a = alpha ? (Math.round(255 * a / 100) | 1 << 8).toString(16).slice(1) : "";
  return "#" + (b | g << 8 | r << 16 | 1 << 24).toString(16).slice(1) + a;
}
function rgbToText({ r, g, b, a }) {
  return `rgb${a !== void 0 ? "a" : ""}(${r},${g},${b}${a !== void 0 ? "," + Number((a / 100).toFixed(10)) : ""})`;
}
function hexToRgb(hex) {
  if (typeof hex !== "string") {
    throw new TypeError("Expected a string");
  }
  if (hex.codePointAt(0) === 35) hex = hex.slice(1);
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  } else if (hex.length === 4) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  }
  const num = Number.parseInt(hex, 16);
  return hex.length > 6 ? {
    r: num >> 24 & 255,
    g: num >> 16 & 255,
    b: num >> 8 & 255,
    // one decimal of percent lets every byte survive rgbToHex()
    a: Math.round((num & 255) / 2.55 * 10) / 10
  } : { r: num >> 16, g: num >> 8 & 255, b: num & 255 };
}
function hsvToRgb({ h: h2, s, v, a }) {
  let r, g, b;
  s = s / 100;
  v = v / 100;
  h2 = h2 / 360;
  const i = Math.floor(h2 * 6), f = h2 * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0: {
      r = v;
      g = t;
      b = p;
      break;
    }
    case 1: {
      r = q;
      g = v;
      b = p;
      break;
    }
    case 2: {
      r = p;
      g = v;
      b = t;
      break;
    }
    case 3: {
      r = p;
      g = q;
      b = v;
      break;
    }
    case 4: {
      r = t;
      g = p;
      b = v;
      break;
    }
    case 5: {
      r = v;
      g = p;
      b = q;
      break;
    }
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
    a
  };
}
function rgbToHsv({ r, g, b, a }) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, s = max === 0 ? 0 : d / max, v = max / 255;
  let h2;
  switch (max) {
    case min: {
      h2 = 0;
      break;
    }
    case r: {
      h2 = g - b + d * (g < b ? 6 : 0);
      h2 /= 6 * d;
      break;
    }
    case g: {
      h2 = b - r + d * 2;
      h2 /= 6 * d;
      break;
    }
    case b: {
      h2 = r - g + d * 4;
      h2 /= 6 * d;
      break;
    }
  }
  return {
    h: Math.round(h2 * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
    a
  };
}
function textToRgb(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  const color = str.replaceAll(" ", "");
  const m = reRGBA.exec(color);
  if (m === null) return hexToRgb(color);
  const rgb = {
    r: Math.min(255, Math.max(0, Number.parseInt(m[2], 10))),
    g: Math.min(255, Math.max(0, Number.parseInt(m[3], 10))),
    b: Math.min(255, Math.max(0, Number.parseInt(m[4], 10)))
  };
  if (m[1] !== void 0 || m[5] !== void 0) {
    const alpha = Number.parseFloat(m[5]);
    const safeAlpha = Number.isFinite(alpha) ? Math.max(0, Math.min(1, alpha)) : 1;
    rgb.a = Number((safeAlpha * 100).toFixed(10));
  }
  return rgb;
}
function luminosity(color) {
  if (typeof color !== "string" && (!color || color.r === void 0)) {
    throw new TypeError("Expected a string or a {r, g, b} object as color");
  }
  const rgb = typeof color === "string" ? textToRgb(color) : color, r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255, R = r <= 0.03928 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4, G = g <= 0.03928 ? g / 12.92 : ((g + 0.055) / 1.055) ** 2.4, B = b <= 0.03928 ? b / 12.92 : ((b + 0.055) / 1.055) ** 2.4;
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}
const palette = [
  "rgb(255,204,204)",
  "rgb(255,230,204)",
  "rgb(255,255,204)",
  "rgb(204,255,204)",
  "rgb(204,255,230)",
  "rgb(204,255,255)",
  "rgb(204,230,255)",
  "rgb(204,204,255)",
  "rgb(230,204,255)",
  "rgb(255,204,255)",
  "rgb(255,153,153)",
  "rgb(255,204,153)",
  "rgb(255,255,153)",
  "rgb(153,255,153)",
  "rgb(153,255,204)",
  "rgb(153,255,255)",
  "rgb(153,204,255)",
  "rgb(153,153,255)",
  "rgb(204,153,255)",
  "rgb(255,153,255)",
  "rgb(255,102,102)",
  "rgb(255,179,102)",
  "rgb(255,255,102)",
  "rgb(102,255,102)",
  "rgb(102,255,179)",
  "rgb(102,255,255)",
  "rgb(102,179,255)",
  "rgb(102,102,255)",
  "rgb(179,102,255)",
  "rgb(255,102,255)",
  "rgb(255,51,51)",
  "rgb(255,153,51)",
  "rgb(255,255,51)",
  "rgb(51,255,51)",
  "rgb(51,255,153)",
  "rgb(51,255,255)",
  "rgb(51,153,255)",
  "rgb(51,51,255)",
  "rgb(153,51,255)",
  "rgb(255,51,255)",
  "rgb(255,0,0)",
  "rgb(255,128,0)",
  "rgb(255,255,0)",
  "rgb(0,255,0)",
  "rgb(0,255,128)",
  "rgb(0,255,255)",
  "rgb(0,128,255)",
  "rgb(0,0,255)",
  "rgb(128,0,255)",
  "rgb(255,0,255)",
  "rgb(245,0,0)",
  "rgb(245,123,0)",
  "rgb(245,245,0)",
  "rgb(0,245,0)",
  "rgb(0,245,123)",
  "rgb(0,245,245)",
  "rgb(0,123,245)",
  "rgb(0,0,245)",
  "rgb(123,0,245)",
  "rgb(245,0,245)",
  "rgb(214,0,0)",
  "rgb(214,108,0)",
  "rgb(214,214,0)",
  "rgb(0,214,0)",
  "rgb(0,214,108)",
  "rgb(0,214,214)",
  "rgb(0,108,214)",
  "rgb(0,0,214)",
  "rgb(108,0,214)",
  "rgb(214,0,214)",
  "rgb(163,0,0)",
  "rgb(163,82,0)",
  "rgb(163,163,0)",
  "rgb(0,163,0)",
  "rgb(0,163,82)",
  "rgb(0,163,163)",
  "rgb(0,82,163)",
  "rgb(0,0,163)",
  "rgb(82,0,163)",
  "rgb(163,0,163)",
  "rgb(92,0,0)",
  "rgb(92,46,0)",
  "rgb(92,92,0)",
  "rgb(0,92,0)",
  "rgb(0,92,46)",
  "rgb(0,92,92)",
  "rgb(0,46,92)",
  "rgb(0,0,92)",
  "rgb(46,0,92)",
  "rgb(92,0,92)",
  "rgb(255,255,255)",
  "rgb(205,205,205)",
  "rgb(178,178,178)",
  "rgb(153,153,153)",
  "rgb(127,127,127)",
  "rgb(102,102,102)",
  "rgb(76,76,76)",
  "rgb(51,51,51)",
  "rgb(25,25,25)",
  "rgb(0,0,0)"
];
const thumbPath = "M5 5 h10 v10 h-10 v-10 z";
const alphaTrackImg = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAH0lEQVQoU2NkYGAwZkAFZ5G5jPRRgOYEVDeB3EBjBQBOZwTVugIGyAAAAABJRU5ErkJggg==";
const numericRE = /^[0-9]+$/;
const alphaRE = /^[0-9]*\.?[0-9]+$/;
const hexRE = /^#[0-9A-Fa-f]+$/;
const rgbRE = /^rgb\([0-9]{1,3},[0-9]{1,3},[0-9]{1,3}\)$/;
const rgbaRE = /^rgba\([0-9]{1,3},[0-9]{1,3},[0-9]{1,3},(0|0\.[0-9]+[1-9]|0\.[1-9]+|1)\)$/;
const QColor = /* @__PURE__ */ createComponent({
  name: "QColor",
  props: {
    ...useDarkProps,
    ...useFormProps,
    modelValue: String,
    defaultValue: String,
    defaultView: {
      type: String,
      default: "spectrum",
      validator: (v) => ["spectrum", "tune", "palette"].includes(v)
    },
    formatModel: {
      type: String,
      default: "auto",
      validator: (v) => ["auto", "hex", "rgb", "hexa", "rgba"].includes(v)
    },
    palette: Array,
    noHeader: Boolean,
    noHeaderTabs: Boolean,
    noFooter: Boolean,
    square: Boolean,
    flat: Boolean,
    bordered: Boolean,
    disable: Boolean,
    readonly: Boolean
  },
  emits: ["update:modelValue", "change"],
  setup(props, { slots, emit }) {
    const { proxy } = getCurrentInstance();
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const { getCache } = useRenderCache();
    const spectrumRef = shallowRef(null);
    const errorIconRef = shallowRef(null);
    const swatchRoverRef = shallowRef(null);
    const focusedSwatch = ref(null);
    const forceHex = computed(
      () => props.formatModel === "auto" ? null : props.formatModel.includes("hex")
    );
    const forceAlpha = computed(
      () => props.formatModel === "auto" ? null : props.formatModel.includes("a")
    );
    const topView = ref(
      props.formatModel === "auto" ? props.modelValue === void 0 || props.modelValue === null || props.modelValue === "" || props.modelValue.startsWith("#") ? "hex" : "rgb" : props.formatModel.startsWith("hex") ? "hex" : "rgb"
    );
    const view = ref(props.defaultView);
    const model = ref(parseModel(props.modelValue || props.defaultValue));
    const editable = computed(() => !props.disable && !props.readonly);
    const isHex = computed(
      () => props.modelValue === void 0 || props.modelValue === null || props.modelValue === "" || props.modelValue.startsWith("#")
    );
    const isOutputHex = computed(
      () => forceHex.value !== null ? forceHex.value : isHex.value
    );
    const formAttrs = () => ({
      type: "hidden",
      name: props.name,
      value: model.value[isOutputHex.value ? "hex" : "rgb"]
    });
    const injectFormInput = useFormInject(formAttrs);
    const hasAlpha = computed(
      () => forceAlpha.value !== null ? forceAlpha.value : model.value.a !== void 0
    );
    const currentBgColor = computed(() => ({
      backgroundColor: model.value.rgb || "#000"
    }));
    const headerClass = computed(() => {
      const light = model.value.a !== void 0 && model.value.a < 65 ? true : luminosity(model.value) > 0.4;
      return `q-color-picker__header-content q-color-picker__header-content--${light ? "light" : "dark"}`;
    });
    const spectrumStyle = computed(() => ({
      background: `hsl(${model.value.h},100%,50%)`
    }));
    const spectrumPointerStyle = computed(() => ({
      top: `${100 - model.value.v}%`,
      [$q.lang.rtl ? "right" : "left"]: `${model.value.s}%`
    }));
    const computedPalette = computed(
      () => props.palette !== void 0 && props.palette.length !== 0 ? props.palette : palette
    );
    const paletteRgb = computed(
      () => computedPalette.value.map(
        (color) => typeof color === "string" && testPattern.anyColor(color.replaceAll(" ", "")) ? textToRgb(color) : null
      )
    );
    function isModelColor(rgb) {
      return rgb !== null && model.value.hex !== void 0 && rgb.r === model.value.r && rgb.g === model.value.g && rgb.b === model.value.b;
    }
    const selectedSwatch = computed(
      () => paletteRgb.value.findIndex(isModelColor)
    );
    const swatchRover = computed(() => {
      if (focusedSwatch.value !== null && focusedSwatch.value < computedPalette.value.length) {
        return focusedSwatch.value;
      }
      return selectedSwatch.value !== -1 ? selectedSwatch.value : 0;
    });
    const classes = computed(
      () => "q-color-picker" + (props.bordered ? " q-color-picker--bordered" : "") + (props.square ? " q-color-picker--square no-border-radius" : "") + (props.flat ? " q-color-picker--flat no-shadow" : "") + (props.disable ? " disabled" : "") + (isDark() ? " q-color-picker--dark q-dark" : "")
    );
    const attributes = computed(
      () => props.disable ? { "aria-disabled": "true" } : {}
    );
    const spectrumAttrs = computed(() => {
      const acc = {
        role: "slider",
        tabindex: editable.value ? 0 : -1,
        "aria-label": $q.lang.colorPicker?.spectrum,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": model.value.s,
        "aria-valuetext": model.value.hex === void 0 ? $q.lang.label.noValue : getSpectrumValueText()
      };
      if (props.disable) {
        acc["aria-disabled"] = "true";
      } else if (props.readonly) {
        acc["aria-readonly"] = "true";
      }
      return acc;
    });
    const spectrumDirective = computed(() => [
      [
        TouchPan,
        // TouchPan only acquires gestures while its value is a function;
        // detaching the directive instead would re-create the spectrum
        // markup on every disable/readonly toggle
        editable.value ? onSpectrumPan : void 0,
        void 0,
        { prevent: true, stop: true, mouse: true }
      ]
    ]);
    function isModelEcho(localModel) {
      const key = isOutputHex.value ? "hex" : "rgb";
      return localModel[key] === model.value[key];
    }
    watch(
      () => props.modelValue,
      (v) => {
        const localModel = parseModel(v || props.defaultValue);
        if (!isModelEcho(localModel)) {
          model.value = localModel;
        }
      }
    );
    watch(
      () => props.defaultValue,
      (v) => {
        if (!props.modelValue && v) {
          const localModel = parseModel(v);
          if (!isModelEcho(localModel)) {
            model.value = localModel;
          }
        }
      }
    );
    function updateModel(rgb, change) {
      model.value.hex = rgbToHex(rgb);
      model.value.rgb = rgbToText(rgb);
      model.value.r = rgb.r;
      model.value.g = rgb.g;
      model.value.b = rgb.b;
      model.value.a = rgb.a;
      const value = model.value[isOutputHex.value ? "hex" : "rgb"];
      emit("update:modelValue", value);
      if (change) emit("change", value);
    }
    function parseModel(v) {
      const alpha = forceAlpha.value !== void 0 ? forceAlpha.value : props.formatModel === "auto" ? null : props.formatModel.includes("a");
      if (typeof v !== "string" || v.length === 0 || !testPattern.anyColor(v.replaceAll(" ", ""))) {
        return {
          h: 0,
          s: 0,
          v: 0,
          r: 0,
          g: 0,
          b: 0,
          a: alpha ? 100 : void 0,
          hex: void 0,
          rgb: void 0
        };
      }
      const localModel = textToRgb(v);
      if (alpha && localModel.a === void 0) {
        localModel.a = 100;
      }
      localModel.hex = rgbToHex(localModel);
      localModel.rgb = rgbToText(localModel);
      return Object.assign(localModel, rgbToHsv(localModel));
    }
    function changeSpectrum(left, top, change) {
      const panel = spectrumRef.value;
      if (panel === null) return;
      const width = panel.clientWidth, height = panel.clientHeight, rect = panel.getBoundingClientRect();
      let x = Math.min(width, Math.max(0, left - rect.left));
      if ($q.lang.rtl) x = width - x;
      const y = Math.min(height, Math.max(0, top - rect.top));
      setSpectrum(
        Math.round(100 * x / width),
        Math.round(100 * Math.max(0, Math.min(1, -(y / height) + 1))),
        change
      );
    }
    function setSpectrum(s, v, change) {
      const rgb = hsvToRgb({
        h: model.value.h,
        s,
        v,
        a: hasAlpha.value ? model.value.a : void 0
      });
      model.value.s = s;
      model.value.v = v;
      updateModel(rgb, change);
    }
    function getSpectrumValueText() {
      const lang = $q.lang.colorPicker;
      const fmt = $q.lang.formatNumber;
      const s = String(model.value.s);
      const v = String(model.value.v);
      const sText = (fmt?.(s) ?? s) + "%";
      const vText = (fmt?.(v) ?? v) + "%";
      return lang?.saturation !== void 0 && lang.brightness !== void 0 ? `${lang.saturation} ${sText}, ${lang.brightness} ${vText}` : `${sText}, ${vText}`;
    }
    let spectrumKeyPending = false;
    function onSpectrumKeydown(e) {
      const { keyCode } = e;
      if (keyCode < 33 || keyCode > 40) return;
      stopAndPrevent(e);
      let { s, v } = model.value;
      const step = e.shiftKey ? 10 : 1;
      if (keyCode === 36) {
        s = 0;
      } else if (keyCode === 35) {
        s = 100;
      } else if (keyCode === 33) {
        v += 10;
      } else if (keyCode === 34) {
        v -= 10;
      } else if (keyCode === 38) {
        v += step;
      } else if (keyCode === 40) {
        v -= step;
      } else {
        s += (keyCode === 39 ? 1 : -1) * ($q.lang.rtl === true ? -1 : 1) * step;
      }
      s = between(s, 0, 100);
      v = between(v, 0, 100);
      if (s === model.value.s && v === model.value.v) return;
      spectrumKeyPending = true;
      setSpectrum(s, v);
    }
    function onSpectrumKeyup(e) {
      if (spectrumKeyPending && e.keyCode >= 33 && e.keyCode <= 40) {
        spectrumKeyPending = false;
        emit("change", model.value[isOutputHex.value ? "hex" : "rgb"]);
      }
    }
    function onHue(val, change) {
      const hue = Math.round(val);
      const rgb = hsvToRgb({
        h: hue,
        s: model.value.s,
        v: model.value.v,
        a: hasAlpha.value ? model.value.a : void 0
      });
      model.value.h = hue;
      updateModel(rgb, change);
    }
    function onHueChange(val) {
      onHue(val, true);
    }
    function onNumericChange(value, formatModel, max, evt, change) {
      if (evt !== void 0) stop(evt);
      if (!(formatModel === "a" ? alphaRE : numericRE).test(value)) {
        if (change) proxy.$forceUpdate();
        return;
      }
      const val = Number(value);
      if (val < 0 || val > max) {
        if (change) proxy.$forceUpdate();
        return;
      }
      const rgb = {
        r: formatModel === "r" ? val : model.value.r,
        g: formatModel === "g" ? val : model.value.g,
        b: formatModel === "b" ? val : model.value.b,
        a: hasAlpha.value ? formatModel === "a" ? val : model.value.a : void 0
      };
      if (formatModel !== "a") {
        const hsv = rgbToHsv(rgb);
        model.value.h = hsv.h;
        model.value.s = hsv.s;
        model.value.v = hsv.v;
      }
      updateModel(rgb, change);
      if (!change && evt?.target.selectionEnd !== void 0) {
        const index = evt.target.selectionEnd;
        nextTick(() => {
          evt.target.setSelectionRange(index, index);
        });
      }
    }
    function onEditorChange(evt, change) {
      let rgb;
      const inp = evt.target.value;
      stop(evt);
      if (topView.value === "hex") {
        if (inp.length !== (hasAlpha.value ? 9 : 7) || !hexRE.test(inp)) {
          return true;
        }
        rgb = hexToRgb(inp);
      } else {
        let localModel;
        if (!inp.endsWith(")")) {
          return true;
        } else if (!hasAlpha.value && inp.startsWith("rgb(")) {
          localModel = inp.slice(4, -1).split(",").map((n) => Number.parseInt(n, 10));
          if (localModel.length !== 3 || !rgbRE.test(inp)) {
            return true;
          }
        } else if (hasAlpha.value && inp.startsWith("rgba(")) {
          localModel = inp.slice(5, -1).split(",");
          if (localModel.length !== 4 || !rgbaRE.test(inp)) {
            return true;
          }
          for (let i = 0; i < 3; i++) {
            const v2 = Number.parseInt(localModel[i], 10);
            if (v2 < 0 || v2 > 255) {
              return true;
            }
            localModel[i] = v2;
          }
          const v = Number.parseFloat(localModel[3]);
          if (v < 0 || v > 1) {
            return true;
          }
          localModel[3] = v;
        } else {
          return true;
        }
        if (localModel[0] < 0 || localModel[0] > 255 || localModel[1] < 0 || localModel[1] > 255 || localModel[2] < 0 || localModel[2] > 255 || hasAlpha.value && (localModel[3] < 0 || localModel[3] > 1)) {
          return true;
        }
        rgb = textToRgb(inp);
      }
      const hsv = rgbToHsv(rgb);
      model.value.h = hsv.h;
      model.value.s = hsv.s;
      model.value.v = hsv.v;
      updateModel(rgb, change);
      if (!change) {
        const index = evt.target.selectionEnd;
        nextTick(() => {
          evt.target.setSelectionRange(index, index);
        });
      }
    }
    function onPalettePick(color) {
      if (!editable.value) return;
      const def = parseModel(color);
      const rgb = { r: def.r, g: def.g, b: def.b, a: def.a };
      if (rgb.a === void 0) {
        rgb.a = model.value.a;
      }
      model.value.h = def.h;
      model.value.s = def.s;
      model.value.v = def.v;
      updateModel(rgb, true);
    }
    function onSpectrumPan(evt) {
      if (evt.isFinal) {
        changeSpectrum(evt.position.left, evt.position.top, true);
      } else {
        onSpectrumChange(evt);
      }
    }
    const onSpectrumChange = throttle((evt) => {
      changeSpectrum(evt.position.left, evt.position.top);
    }, 20);
    function onSpectrumClick(evt) {
      changeSpectrum(
        evt.pageX - window.scrollX,
        evt.pageY - window.scrollY,
        true
      );
    }
    function onActivate(evt) {
      changeSpectrum(evt.pageX - window.scrollX, evt.pageY - window.scrollY);
    }
    function updateErrorIcon(val) {
      if (errorIconRef.value !== null) {
        errorIconRef.value.$el.style.opacity = val ? 1 : 0;
      }
    }
    function setTopView(val) {
      topView.value = val;
    }
    function onSwatchKeydown(e, index) {
      const { keyCode } = e;
      if (keyCode < 35 || keyCode > 40) return;
      stopAndPrevent(e);
      const last = computedPalette.value.length - 1;
      let target;
      if (keyCode === 36) {
        target = 0;
      } else if (keyCode === 35) {
        target = last;
      } else {
        let step;
        if (keyCode === 38 || keyCode === 40) {
          const el = e.target;
          const cols = Math.max(
            1,
            Math.round(el.parentNode.clientWidth / el.offsetWidth)
          ) || 1;
          step = (keyCode === 38 ? -1 : 1) * cols;
        } else {
          step = (keyCode === 37 ? -1 : 1) * ($q.lang.rtl === true ? -1 : 1);
        }
        target = index + step;
        if (target < 0 || target > last) return;
      }
      focusedSwatch.value = target;
      nextTick(() => {
        swatchRoverRef.value?.focus();
      });
    }
    function getHeader() {
      const child = [];
      if (!props.noHeaderTabs) {
        child.push(
          h(
            QTabs,
            {
              class: "q-color-picker__header-tabs",
              modelValue: topView.value,
              dense: true,
              align: "justify",
              "onUpdate:modelValue": setTopView
            },
            () => [
              h(QTab, {
                label: "HEX" + (hasAlpha.value ? "A" : ""),
                name: "hex",
                ripple: false
              }),
              h(QTab, {
                label: "RGB" + (hasAlpha.value ? "A" : ""),
                name: "rgb",
                ripple: false
              })
            ]
          )
        );
      }
      child.push(
        h(
          "div",
          {
            class: "q-color-picker__header-banner row flex-center no-wrap"
          },
          [
            h("input", {
              class: "fit",
              "aria-label": $q.lang.colorPicker?.value,
              value: model.value[topView.value],
              ...editable.value ? {} : { readonly: true },
              ...getCache("topIn", {
                onInput: (evt) => {
                  updateErrorIcon(onEditorChange(evt));
                },
                onChange: stop,
                onBlur: (evt) => {
                  if (onEditorChange(evt, true)) proxy.$forceUpdate();
                  updateErrorIcon(false);
                }
              })
            }),
            h(QIcon, {
              ref: errorIconRef,
              class: "q-color-picker__error-icon absolute no-pointer-events",
              name: $q.iconSet.type.negative
            })
          ]
        )
      );
      return h(
        "div",
        {
          class: "q-color-picker__header relative-position overflow-hidden"
        },
        [
          h("div", { class: "q-color-picker__header-bg absolute-full" }),
          h(
            "div",
            {
              class: headerClass.value,
              style: currentBgColor.value
            },
            child
          )
        ]
      );
    }
    function getContent() {
      return h(
        QTabPanels,
        {
          modelValue: view.value,
          animated: true
        },
        () => [
          // every view carries its own Tab stop, so the panels' default
          // one (there for panels without focusable content) is noise
          h(
            QTabPanel,
            {
              class: "q-color-picker__spectrum-tab overflow-hidden",
              name: "spectrum",
              tabindex: -1
            },
            getSpectrumTab
          ),
          h(
            QTabPanel,
            {
              class: "q-pa-md q-color-picker__tune-tab",
              name: "tune",
              tabindex: -1
            },
            getTuneTab
          ),
          h(
            QTabPanel,
            {
              class: "q-color-picker__palette-tab",
              name: "palette",
              tabindex: -1
            },
            getPaletteTab
          )
        ]
      );
    }
    function setView(val) {
      view.value = val;
    }
    function getFooter() {
      return h(
        "div",
        {
          class: "q-color-picker__footer relative-position overflow-hidden"
        },
        [
          h(
            QTabs,
            {
              class: "absolute-full",
              modelValue: view.value,
              dense: true,
              align: "justify",
              "onUpdate:modelValue": setView
            },
            () => [
              h(QTab, {
                icon: $q.iconSet.colorPicker.spectrum,
                name: "spectrum",
                ripple: false,
                "aria-label": $q.lang.colorPicker?.spectrum
              }),
              h(QTab, {
                icon: $q.iconSet.colorPicker.tune,
                name: "tune",
                ripple: false,
                "aria-label": $q.lang.colorPicker?.tune
              }),
              h(QTab, {
                icon: $q.iconSet.colorPicker.palette,
                name: "palette",
                ripple: false,
                "aria-label": $q.lang.colorPicker?.palette
              })
            ]
          )
        ]
      );
    }
    function getSpectrumTab() {
      const data = {
        ref: spectrumRef,
        class: "q-color-picker__spectrum non-selectable relative-position cursor-pointer" + (editable.value ? "" : " readonly"),
        style: spectrumStyle.value,
        ...spectrumAttrs.value,
        ...editable.value ? {
          onClick: onSpectrumClick,
          onMousedown: onActivate,
          onKeydown: onSpectrumKeydown,
          onKeyup: onSpectrumKeyup
        } : {}
      };
      const child = [
        h("div", { style: { paddingBottom: "100%" } }),
        h("div", { class: "q-color-picker__spectrum-white absolute-full" }),
        h("div", { class: "q-color-picker__spectrum-black absolute-full" }),
        h(
          "div",
          {
            class: "absolute",
            style: spectrumPointerStyle.value
          },
          [
            model.value.hex !== void 0 ? h("div", { class: "q-color-picker__spectrum-circle" }) : null
          ]
        )
      ];
      const sliders = [
        h(QSlider, {
          class: "q-color-picker__hue non-selectable",
          modelValue: model.value.h,
          min: 0,
          max: 360,
          trackSize: "8px",
          innerTrackColor: "transparent",
          selectionColor: "transparent",
          readonly: !editable.value,
          thumbPath,
          "aria-label": $q.lang.colorPicker?.hue,
          "onUpdate:modelValue": onHue,
          onChange: onHueChange
        })
      ];
      if (hasAlpha.value) {
        sliders.push(
          h(QSlider, {
            class: "q-color-picker__alpha non-selectable",
            modelValue: model.value.a,
            min: 0,
            max: 100,
            trackSize: "8px",
            trackColor: "white",
            innerTrackColor: "transparent",
            selectionColor: "transparent",
            trackImg: alphaTrackImg,
            readonly: !editable.value,
            thumbPath,
            "aria-label": $q.lang.colorPicker?.alpha,
            ...getCache("alphaSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "a", 100),
              onChange: (value) => onNumericChange(value, "a", 100, void 0, true)
            })
          })
        );
      }
      return [
        withDirectives(h("div", data, child), spectrumDirective.value),
        h("div", { class: "q-color-picker__sliders" }, sliders)
      ];
    }
    function getTuneTab() {
      return [
        h("div", { class: "row items-center no-wrap" }, [
          h("div", "R"),
          h(QSlider, {
            modelValue: model.value.r,
            min: 0,
            max: 255,
            color: "red",
            dark: isDark(),
            readonly: !editable.value,
            ...getCache("rSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "r", 255),
              onChange: (value) => onNumericChange(value, "r", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.r,
            maxlength: 3,
            readonly: !editable.value,
            onChange: stop,
            ...getCache("rIn", {
              onInput: (evt) => onNumericChange(evt.target.value, "r", 255, evt),
              onBlur: (evt) => onNumericChange(evt.target.value, "r", 255, evt, true)
            })
          })
        ]),
        h("div", { class: "row items-center no-wrap" }, [
          h("div", "G"),
          h(QSlider, {
            modelValue: model.value.g,
            min: 0,
            max: 255,
            color: "green",
            dark: isDark(),
            readonly: !editable.value,
            ...getCache("gSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "g", 255),
              onChange: (value) => onNumericChange(value, "g", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.g,
            maxlength: 3,
            readonly: !editable.value,
            onChange: stop,
            ...getCache("gIn", {
              onInput: (evt) => onNumericChange(evt.target.value, "g", 255, evt),
              onBlur: (evt) => onNumericChange(evt.target.value, "g", 255, evt, true)
            })
          })
        ]),
        h("div", { class: "row items-center no-wrap" }, [
          h("div", "B"),
          h(QSlider, {
            modelValue: model.value.b,
            min: 0,
            max: 255,
            color: "blue",
            readonly: !editable.value,
            dark: isDark(),
            ...getCache("bSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "b", 255),
              onChange: (value) => onNumericChange(value, "b", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.b,
            maxlength: 3,
            readonly: !editable.value,
            onChange: stop,
            ...getCache("bIn", {
              onInput: (evt) => onNumericChange(evt.target.value, "b", 255, evt),
              onBlur: (evt) => onNumericChange(evt.target.value, "b", 255, evt, true)
            })
          })
        ]),
        hasAlpha.value ? h("div", { class: "row items-center no-wrap" }, [
          h("div", "A"),
          h(QSlider, {
            modelValue: model.value.a,
            color: "grey",
            readonly: !editable.value,
            dark: isDark(),
            ...getCache("aSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "a", 100),
              onChange: (value) => onNumericChange(value, "a", 100, void 0, true)
            })
          }),
          h("input", {
            value: model.value.a,
            readonly: !editable.value,
            onChange: stop,
            ...getCache("aIn", {
              onInput: (evt) => onNumericChange(evt.target.value, "a", 100, evt),
              onBlur: (evt) => onNumericChange(evt.target.value, "a", 100, evt, true)
            })
          })
        ]) : null
      ];
    }
    function getPaletteTab() {
      if (slots.palette !== void 0) {
        return slots.palette({
          palette: computedPalette.value,
          select: onPalettePick,
          editable: editable.value
        });
      }
      const rover = swatchRover.value;
      const fn = (color, index) => h("button", {
        type: "button",
        class: "q-color-picker__cube col-auto",
        style: { backgroundColor: color },
        tabindex: editable.value && index === rover ? 0 : -1,
        ref: index === rover ? swatchRoverRef : void 0,
        "aria-label": color,
        "aria-pressed": isModelColor(paletteRgb.value[index]) ? "true" : "false",
        ...editable.value ? getCache("palette#" + index, {
          onClick: () => {
            onPalettePick(computedPalette.value[index]);
          },
          onFocus: () => {
            focusedSwatch.value = index;
          },
          onKeydown: (e) => {
            onSwatchKeydown(e, index);
          }
        }) : {}
      });
      return [
        h(
          "div",
          {
            class: "row items-center q-color-picker__palette-rows" + (editable.value ? " q-color-picker__palette-rows--editable" : ""),
            role: "group",
            "aria-label": $q.lang.colorPicker?.palette
          },
          computedPalette.value.map(fn)
        )
      ];
    }
    return () => {
      const child = [getContent()];
      if (props.name !== void 0 && !props.disable) {
        injectFormInput(child, "push");
      }
      if (!props.noHeader) child.unshift(getHeader());
      if (!props.noFooter) child.push(getFooter());
      return h(
        "div",
        {
          class: classes.value,
          ...attributes.value
        },
        child
      );
    };
  }
});
const QPopupProxy = /* @__PURE__ */ createComponent({
  name: "QPopupProxy",
  props: {
    ...useAnchorProps,
    breakpoint: {
      type: [String, Number],
      default: 450
    }
  },
  emits: ["show", "hide"],
  setup(props, { slots, emit, attrs }) {
    const { proxy } = getCurrentInstance();
    const $q = useQuasar();
    const showing = ref(false);
    const popupRef = shallowRef(null);
    const breakpoint = computed(() => Number.parseInt(props.breakpoint, 10));
    const { canShow } = useAnchor({ showing, avoidEmit: true });
    function getType() {
      return $q.screen.width < breakpoint.value || $q.screen.height < breakpoint.value ? "dialog" : "menu";
    }
    const type = ref(getType());
    const popupProps = computed(
      () => type.value === "menu" ? { maxHeight: "99vh" } : {}
    );
    watch(
      () => getType(),
      (val) => {
        if (!showing.value) type.value = val;
      }
    );
    function onShow(evt) {
      showing.value = true;
      emit("show", evt);
    }
    function onHide(evt) {
      showing.value = false;
      type.value = getType();
      emit("hide", evt);
    }
    Object.assign(proxy, {
      show(evt) {
        if (canShow(evt)) popupRef.value.show(evt);
      },
      hide(evt) {
        popupRef.value.hide(evt);
      },
      toggle(evt) {
        popupRef.value.toggle(evt);
      }
    });
    injectProp(proxy, "currentComponent", () => ({
      type: type.value,
      ref: popupRef.value
    }));
    return () => {
      const data = {
        ref: popupRef,
        ...popupProps.value,
        ...attrs,
        onShow,
        onHide
      };
      let component;
      if (type.value === "dialog") {
        component = QDialog;
      } else {
        component = QMenu;
        Object.assign(data, {
          target: props.target,
          contextMenu: props.contextMenu,
          noParentEvent: true,
          separateClosePopup: true
        });
      }
      return h(component, data, slots.default);
    };
  }
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "DragElement",
  props: {
    // Data type that is sent (moment, property, etc)
    type: {
      type: String,
      default: ""
    },
    // Data to send (most commonly an element id)
    data: {
      type: String,
      default: ""
    }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    function onDragStart(event) {
      if (event.dataTransfer) {
        event.dataTransfer.setData(`upmt/${props.type}`, props.data);
      }
    }
    const __returned__ = { props, onDragStart };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "dragelement",
    draggable: "true",
    onDragstart: _cache[0] || (_cache[0] = ($event) => $setup.onDragStart($event))
  }, [
    renderSlot(_ctx.$slots, "default", {}, void 0, true)
  ], 32);
}
const DragElement = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-39a02e10"], ["__file", "DragElement.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ColorizeIcon",
  props: {
    "modelValue": {},
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props, { expose: __expose }) {
    __expose();
    const color = useModel(__props, "modelValue");
    const standardColorArray = [
      "#980000",
      "#ff0000",
      "#ff9900",
      "#ffff00",
      "#00ff00",
      "#00ffff",
      "#4a86e8",
      "#0000ff",
      "#9900ff",
      "#ff00ff",
      "#e6b8af",
      "#f4cccc",
      "#fce5cd",
      "#fff2cc",
      "#d9ead3",
      "#d0e0e3",
      "#c9daf8",
      "#cfe2f3",
      "#d9d2e9",
      "#ead1dc",
      "#dd7e6b",
      "#ea9999",
      "#f9cb9c",
      "#ffe599",
      "#b6d7a8",
      "#a2c4c9",
      "#a4c2f4",
      "#9fc5e8",
      "#b4a7d6",
      "#d5a6bd",
      "#cc4125",
      "#e06666",
      "#f6b26b",
      "#ffd966",
      "#93c47d",
      "#76a5af",
      "#6d9eeb",
      "#6fa8dc",
      "#8e7cc3",
      "#c27ba0",
      "#a61c00",
      "#cc0000",
      "#e69138",
      "#f1c232",
      "#6aa84f",
      "#45818e",
      "#3c78d8",
      "#3d85c6",
      "#674ea7",
      "#a64d79",
      "#85200c",
      "#990000",
      "#b45f06",
      "#bf9000",
      "#38761d",
      "#134f5c",
      "#1155cc",
      "#0b5394",
      "#351c75",
      "#741b47",
      "#5b0f00",
      "#660000",
      "#783f04",
      "#7f6000",
      "#274e13",
      "#0c343d",
      "#1c4587",
      "#073763",
      "#20124d",
      "#4c1130",
      "#000000",
      "#434343",
      "#666666",
      "#999999",
      "#b7b7b7",
      "#cccccc",
      "#d9d9d9",
      "#efefef",
      "#f3f3f3",
      "#ffffff"
    ];
    const __returned__ = { color, standardColorArray, DragElement };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock($setup["DragElement"], {
    type: "color",
    data: $setup.color ?? ""
  }, {
    default: withCtx(() => [
      createVNode(QBtn, {
        size: "xs",
        dense: "",
        flat: "",
        round: "",
        icon: "colorize"
      }, {
        default: withCtx(() => [
          createVNode(QPopupProxy, null, {
            default: withCtx(() => [
              createVNode(QColor, {
                style: { width: "240px" },
                "no-header": "",
                "no-footer": "",
                palette: $setup.standardColorArray,
                "default-view": "palette",
                modelValue: $setup.color,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.color = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["data"]);
}
const ColorizeIcon = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__file", "ColorizeIcon.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DropZone",
  props: {
    data: {
      type: String,
      default: ""
    },
    // Data types that are supposed to be valid.
    // Space-separated list of data-types
    types: {
      type: String,
      default: ""
    }
  },
  emits: [
    "annotation",
    "descriptem",
    "selection",
    "color",
    "moment",
    "project",
    "detachedmodel",
    "specificsynchronicmodel",
    "specificsynchroniccategory",
    "genericsynchroniccategory"
  ],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const props = __props;
    const validTypes = computed(() => {
      return props.types.split(/ +/);
    });
    function hasValidType(event) {
      if (!validTypes.value) {
        return true;
      }
      if (!event.dataTransfer) {
        return false;
      }
      const types = [...event.dataTransfer.types];
      for (const t of validTypes.value) {
        if (types.includes(t)) {
          return true;
        }
      }
      return false;
    }
    function onDragOver(event) {
      if (hasValidType(event) && event.currentTarget) {
        event.currentTarget.classList.add("is_droppable");
      }
    }
    function onDragLeave(event) {
      if (event.currentTarget) {
        event.currentTarget.classList.remove("is_droppable");
      }
    }
    function onDrop(event) {
      onDragLeave(event);
      const dt = event.dataTransfer;
      if (!dt) {
        return;
      }
      for (const dragType of dt.types) {
        if (dragType.startsWith("upmt/")) {
          const payload = dt.getData(dragType);
          const itemType = dragType.replace("upmt/", "");
          emit(itemType, payload, props.data, event);
        }
      }
    }
    const __returned__ = { emit, props, validTypes, hasValidType, onDragOver, onDragLeave, onDrop };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "dropzone",
    onDrop: _cache[0] || (_cache[0] = ($event) => $setup.onDrop($event)),
    onDragover: _cache[1] || (_cache[1] = withModifiers(($event) => $setup.onDragOver($event), ["prevent"])),
    onDragleave: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.onDragLeave($event), ["prevent"])),
    onDragenter: _cache[3] || (_cache[3] = withModifiers(() => {
    }, ["prevent"]))
  }, [
    renderSlot(_ctx.$slots, "default")
  ], 32);
}
const DropZone = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "DropZone.vue"]]);
export {
  ColorizeIcon as C,
  DropZone as D,
  QTabs as Q,
  DragElement as a,
  useTabProps as b,
  useTab as c,
  QTabPanels as d,
  QTab as e,
  QTabPanel as f,
  useTabEmits as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRHJvcFpvbmUtQzFXZ1pwNWQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFicy9RVGFicy5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFicy91c2UtdGFiLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy90YWJzL1FUYWIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9kaXJlY3RpdmVzL3RvdWNoLXN3aXBlL1RvdWNoU3dpcGUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy91c2UtcmVuZGVyLWNhY2hlL3VzZS1yZW5kZXItY2FjaGUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1wYW5lbC91c2UtcGFuZWwuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3RhYi1wYW5lbHMvUVRhYlBhbmVscy5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFiLXBhbmVscy9RVGFiUGFuZWwuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy91dGlscy90aHJvdHRsZS90aHJvdHRsZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL3V0aWxzL2NvbG9ycy9jb2xvcnMuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2NvbG9yL1FDb2xvci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvcG9wdXAtcHJveHkvUVBvcHVwUHJveHkuanMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9EcmFnRWxlbWVudC52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Db2xvcml6ZUljb24udnVlIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvRHJvcFpvbmUudnVlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7XG4gIGNvbXB1dGVkLFxuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIG9uQWN0aXZhdGVkLFxuICBvbkJlZm9yZVVubW91bnQsXG4gIG9uRGVhY3RpdmF0ZWQsXG4gIHByb3ZpZGUsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUUljb24gZnJvbSAnLi4vaWNvbi9RSWNvbi5qcydcblxuaW1wb3J0IHVzZUVsZW1lbnRTaXplIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1lbGVtZW50LXNpemUvdXNlLWVsZW1lbnQtc2l6ZS5qcydcbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZVRpY2sgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXRpY2svdXNlLXRpY2suanMnXG5pbXBvcnQgdXNlVGltZW91dCBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtdGltZW91dC91c2UtdGltZW91dC5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyB0YWJzS2V5IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5cbmZ1bmN0aW9uIGdldEluZGljYXRvckNsYXNzKGNvbG9yLCB0b3AsIHZlcnRpY2FsKSB7XG4gIGNvbnN0IHBvcyA9IHZlcnRpY2FsID8gWydsZWZ0JywgJ3JpZ2h0J10gOiBbJ3RvcCcsICdib3R0b20nXVxuXG4gIHJldHVybiBgYWJzb2x1dGUtJHt0b3AgPyBwb3NbMF0gOiBwb3NbMV19JHtjb2xvciA/IGAgdGV4dC0ke2NvbG9yfWAgOiAnJ31gXG59XG5cbmZ1bmN0aW9uIGhhc1F1ZXJ5SW5jbHVkZWQodGFyZ2V0UXVlcnksIG1hdGNoaW5nUXVlcnkpIHtcbiAgZm9yIChjb25zdCBrZXkgaW4gdGFyZ2V0UXVlcnkpIHtcbiAgICBpZiAodGFyZ2V0UXVlcnlba2V5XSAhPT0gbWF0Y2hpbmdRdWVyeVtrZXldKSB7XG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZVxufVxuXG5jb25zdCBhbGlnblZhbHVlcyA9IFsnbGVmdCcsICdjZW50ZXInLCAncmlnaHQnLCAnanVzdGlmeSddXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUYWJzJyxcblxuICBwcm9wczoge1xuICAgIG1vZGVsVmFsdWU6IFtOdW1iZXIsIFN0cmluZ10sXG5cbiAgICBhbGlnbjoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ2NlbnRlcicsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gYWxpZ25WYWx1ZXMuaW5jbHVkZXModilcbiAgICB9LFxuICAgIGJyZWFrcG9pbnQ6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiA2MDBcbiAgICB9LFxuXG4gICAgdmVydGljYWw6IEJvb2xlYW4sXG4gICAgc2hyaW5rOiBCb29sZWFuLFxuICAgIHN0cmV0Y2g6IEJvb2xlYW4sXG5cbiAgICBhY3RpdmVDbGFzczogU3RyaW5nLFxuICAgIGFjdGl2ZUNvbG9yOiBTdHJpbmcsXG4gICAgYWN0aXZlQmdDb2xvcjogU3RyaW5nLFxuICAgIGluZGljYXRvckNvbG9yOiBTdHJpbmcsXG4gICAgbGVmdEljb246IFN0cmluZyxcbiAgICByaWdodEljb246IFN0cmluZyxcblxuICAgIG91dHNpZGVBcnJvd3M6IEJvb2xlYW4sXG4gICAgbW9iaWxlQXJyb3dzOiBCb29sZWFuLFxuXG4gICAgc3dpdGNoSW5kaWNhdG9yOiBCb29sZWFuLFxuXG4gICAgbmFycm93SW5kaWNhdG9yOiBCb29sZWFuLFxuICAgIGlubGluZUxhYmVsOiBCb29sZWFuLFxuICAgIG5vQ2FwczogQm9vbGVhbixcblxuICAgIGRlbnNlOiBCb29sZWFuLFxuXG4gICAgY29udGVudENsYXNzOiBTdHJpbmcsXG5cbiAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IFtGdW5jdGlvbiwgQXJyYXldXG4gIH0sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3QgeyByZWdpc3RlclRpY2s6IHJlZ2lzdGVyU2Nyb2xsVGljayB9ID0gdXNlVGljaygpXG4gICAgY29uc3QgeyByZWdpc3RlclRpY2s6IHJlZ2lzdGVyVXBkYXRlQXJyb3dzVGljayB9ID0gdXNlVGljaygpXG4gICAgY29uc3QgeyByZWdpc3RlclRpY2s6IHJlZ2lzdGVyQW5pbWF0ZVRpY2sgfSA9IHVzZVRpY2soKVxuXG4gICAgY29uc3Qge1xuICAgICAgcmVnaXN0ZXJUaW1lb3V0OiByZWdpc3RlckZvY3VzVGltZW91dCxcbiAgICAgIHJlbW92ZVRpbWVvdXQ6IHJlbW92ZUZvY3VzVGltZW91dFxuICAgIH0gPSB1c2VUaW1lb3V0KClcbiAgICBjb25zdCB7XG4gICAgICByZWdpc3RlclRpbWVvdXQ6IHJlZ2lzdGVyU2Nyb2xsVG9UYWJUaW1lb3V0LFxuICAgICAgcmVtb3ZlVGltZW91dDogcmVtb3ZlU2Nyb2xsVG9UYWJUaW1lb3V0XG4gICAgfSA9IHVzZVRpbWVvdXQoKVxuXG4gICAgY29uc3Qgcm9vdFJlZiA9IHNoYWxsb3dSZWYobnVsbClcbiAgICBjb25zdCBjb250ZW50UmVmID0gc2hhbGxvd1JlZihudWxsKVxuXG4gICAgY29uc3QgY3VycmVudE1vZGVsID0gcmVmKHByb3BzLm1vZGVsVmFsdWUpXG4gICAgY29uc3Qgc2Nyb2xsYWJsZSA9IHJlZihmYWxzZSlcbiAgICBjb25zdCBsZWZ0QXJyb3cgPSByZWYodHJ1ZSlcbiAgICBjb25zdCByaWdodEFycm93ID0gcmVmKGZhbHNlKVxuICAgIGNvbnN0IGp1c3RpZnkgPSByZWYoZmFsc2UpXG5cbiAgICBjb25zdCB0YWJEYXRhTGlzdCA9IFtdXG4gICAgY29uc3QgdGFiRGF0YUxpc3RMZW4gPSByZWYoMClcbiAgICBjb25zdCBoYXNGb2N1cyA9IHJlZihmYWxzZSlcblxuICAgIGxldCBhbmltYXRlVGltZXIgPSBudWxsLFxuICAgICAgc2Nyb2xsVGltZXIgPSBudWxsLFxuICAgICAgdW53YXRjaFJvdXRlXG5cbiAgICBjb25zdCB0YWJQcm9wcyA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBhY3RpdmVDbGFzczogcHJvcHMuYWN0aXZlQ2xhc3MsXG4gICAgICBhY3RpdmVDb2xvcjogcHJvcHMuYWN0aXZlQ29sb3IsXG4gICAgICBhY3RpdmVCZ0NvbG9yOiBwcm9wcy5hY3RpdmVCZ0NvbG9yLFxuICAgICAgaW5kaWNhdG9yQ2xhc3M6IGdldEluZGljYXRvckNsYXNzKFxuICAgICAgICBwcm9wcy5pbmRpY2F0b3JDb2xvcixcbiAgICAgICAgcHJvcHMuc3dpdGNoSW5kaWNhdG9yLFxuICAgICAgICBwcm9wcy52ZXJ0aWNhbFxuICAgICAgKSxcbiAgICAgIG5hcnJvd0luZGljYXRvcjogcHJvcHMubmFycm93SW5kaWNhdG9yLFxuICAgICAgaW5saW5lTGFiZWw6IHByb3BzLmlubGluZUxhYmVsLFxuICAgICAgbm9DYXBzOiBwcm9wcy5ub0NhcHNcbiAgICB9KSlcblxuICAgIC8vIHRoZSBzaW5nbGUgVGFiIHN0b3Agb2YgdGhlIHRhYmxpc3QgKHJvdmluZyB0YWJpbmRleCk6IHRoZSBhY3RpdmVcbiAgICAvLyB0YWIsIG9yIHRoZSBmaXJzdCBlbmFibGVkIG9uZSB3aGVuIG5vIHRhYiBpcyBhY3RpdmUgKG9yIHdoZW4gdGhlXG4gICAgLy8gYWN0aXZlIG9uZSBpcyBkaXNhYmxlZCk7IG51bGwgd2hpbGUgdGhlIHRhYnMgYXJlIG5vdCB5ZXQgcmVnaXN0ZXJlZFxuICAgIC8vIChTU1IgLyBiZWZvcmUgbW91bnQpLCB3aGVuIGVhY2ggZW5hYmxlZCB0YWIgYWN0cyBhcyBpdHMgb3duIFRhYiBzdG9wXG4gICAgY29uc3QgdGFiU3RvcE5hbWUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBsZW4gPSB0YWJEYXRhTGlzdExlbi52YWx1ZVxuICAgICAgY29uc3QgdmFsID0gY3VycmVudE1vZGVsLnZhbHVlXG4gICAgICBsZXQgZmlyc3RFbmFibGVkID0gbnVsbFxuXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHRhYiA9IHRhYkRhdGFMaXN0W2ldXG5cbiAgICAgICAgaWYgKCF0YWIuZGlzYWJsZS52YWx1ZSkge1xuICAgICAgICAgIGlmICh0YWIubmFtZS52YWx1ZSA9PT0gdmFsKSByZXR1cm4gdmFsXG4gICAgICAgICAgaWYgKGZpcnN0RW5hYmxlZCA9PT0gbnVsbCkgZmlyc3RFbmFibGVkID0gdGFiLm5hbWUudmFsdWVcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gZmlyc3RFbmFibGVkXG4gICAgfSlcblxuICAgIGNvbnN0IGFsaWduQ2xhc3MgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhbGlnbiA9IHNjcm9sbGFibGUudmFsdWVcbiAgICAgICAgPyAnbGVmdCdcbiAgICAgICAgOiBqdXN0aWZ5LnZhbHVlXG4gICAgICAgICAgPyAnanVzdGlmeSdcbiAgICAgICAgICA6IHByb3BzLmFsaWduXG5cbiAgICAgIHJldHVybiBgcS10YWJzX19jb250ZW50LS1hbGlnbi0ke2FsaWdufWBcbiAgICB9KVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3EtdGFicyByb3cgbm8td3JhcCBpdGVtcy1jZW50ZXInICtcbiAgICAgICAgYCBxLXRhYnMtLSR7c2Nyb2xsYWJsZS52YWx1ZSA/ICcnIDogJ25vdC0nfXNjcm9sbGFibGVgICtcbiAgICAgICAgYCBxLXRhYnMtLSR7cHJvcHMudmVydGljYWwgPyAndmVydGljYWwnIDogJ2hvcml6b250YWwnfWAgK1xuICAgICAgICBgIHEtdGFic19fYXJyb3dzLS0ke3Byb3BzLm91dHNpZGVBcnJvd3MgPyAnb3V0c2lkZScgOiAnaW5zaWRlJ31gICtcbiAgICAgICAgYCBxLXRhYnMtLW1vYmlsZS13aXRoJHtwcm9wcy5tb2JpbGVBcnJvd3MgPyAnJyA6ICdvdXQnfS1hcnJvd3NgICtcbiAgICAgICAgKHByb3BzLmRlbnNlID8gJyBxLXRhYnMtLWRlbnNlJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5zaHJpbmsgPyAnIGNvbC1zaHJpbmsnIDogJycpICtcbiAgICAgICAgKHByb3BzLnN0cmV0Y2ggPyAnIHNlbGYtc3RyZXRjaCcgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBpbm5lckNsYXNzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS10YWJzX19jb250ZW50IHJvdyBuby13cmFwIGl0ZW1zLWNlbnRlciBzZWxmLXN0cmV0Y2ggaGlkZS1zY3JvbGxiYXIgcmVsYXRpdmUtcG9zaXRpb24gJyArXG4gICAgICAgIGFsaWduQ2xhc3MudmFsdWUgK1xuICAgICAgICAocHJvcHMuY29udGVudENsYXNzICE9PSB2b2lkIDAgPyBgICR7cHJvcHMuY29udGVudENsYXNzfWAgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBzaXplUHJvcCA9IGNvbXB1dGVkKCgpID0+IChwcm9wcy52ZXJ0aWNhbCA/ICdoZWlnaHQnIDogJ3dpZHRoJykpXG5cbiAgICBjb25zdCBpc1JUTCA9IGNvbXB1dGVkKCgpID0+ICFwcm9wcy52ZXJ0aWNhbCAmJiAkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSlcblxuICAgIHdhdGNoKGlzUlRMLCB1cGRhdGVBcnJvd3MpXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLm1vZGVsVmFsdWUsXG4gICAgICBuYW1lID0+IHtcbiAgICAgICAgdXBkYXRlTW9kZWwoeyBuYW1lLCBzZXRDdXJyZW50OiB0cnVlLCBza2lwRW1pdDogdHJ1ZSB9KVxuICAgICAgfVxuICAgIClcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLm91dHNpZGVBcnJvd3MsIHJlY2FsY3VsYXRlU2Nyb2xsKVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlTW9kZWwoeyBuYW1lLCBzZXRDdXJyZW50LCBza2lwRW1pdCB9KSB7XG4gICAgICBpZiAoY3VycmVudE1vZGVsLnZhbHVlID09PSBuYW1lKSByZXR1cm5cblxuICAgICAgaWYgKCFza2lwRW1pdCAmJiBwcm9wc1snb25VcGRhdGU6bW9kZWxWYWx1ZSddICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBuYW1lKVxuICAgICAgfVxuXG4gICAgICBpZiAoc2V0Q3VycmVudCB8fCBwcm9wc1snb25VcGRhdGU6bW9kZWxWYWx1ZSddID09PSB2b2lkIDApIHtcbiAgICAgICAgYW5pbWF0ZShjdXJyZW50TW9kZWwudmFsdWUsIG5hbWUpXG4gICAgICAgIGN1cnJlbnRNb2RlbC52YWx1ZSA9IG5hbWVcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiByZWNhbGN1bGF0ZVNjcm9sbCgpIHtcbiAgICAgIHJlZ2lzdGVyU2Nyb2xsVGljaygoKSA9PiB7XG4gICAgICAgIGlmIChyb290UmVmLnZhbHVlKSB7XG4gICAgICAgICAgdXBkYXRlQ29udGFpbmVyKHtcbiAgICAgICAgICAgIHdpZHRoOiByb290UmVmLnZhbHVlLm9mZnNldFdpZHRoLFxuICAgICAgICAgICAgaGVpZ2h0OiByb290UmVmLnZhbHVlLm9mZnNldEhlaWdodFxuICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlQ29udGFpbmVyKGRvbVNpemUpIHtcbiAgICAgIC8vIGl0IGNhbiBiZSBjYWxsZWQgZmFzdGVyIHRoYW4gY29tcG9uZW50IGJlaW5nIGluaXRpYWxpemVkXG4gICAgICAvLyBzbyB3ZSBuZWVkIHRvIHByb3RlY3QgYWdhaW5zdCB0aGF0IGNhc2VcbiAgICAgIC8vIChvbmUgZXhhbXBsZSBvZiBzdWNoIGNhc2UgaXMgdGhlIGRvY3MgcmVsZWFzZSBub3RlcyBwYWdlKVxuICAgICAgaWYgKGNvbnRlbnRSZWYudmFsdWUgPT09IG51bGwpIHJldHVyblxuXG4gICAgICAvLyBXZSBtZWFzdXJlIHRoZSBjb250ZW50IGFzIHRoZSBzdW0gb2YgdGhlIGNoaWxkcmVuIHNpemVzIHJhdGhlciB0aGFuXG4gICAgICAvLyByZWFkaW5nIHNjcm9sbFdpZHRoL3Njcm9sbEhlaWdodCwgYmVjYXVzZSB0aGF0IG9ubHkgcmVwb3J0cyBvdmVyZmxvd1xuICAgICAgLy8gdG93YXJkcyB0aGUgZW5kIGVkZ2UuIFdoZW4gYWxpZ24gaXMgXCJyaWdodFwiIChvciBcImNlbnRlclwiKSB0aGUgY29udGVudFxuICAgICAgLy8gb3ZlcmZsb3dzIHRvd2FyZHMgdGhlIHN0YXJ0IGVkZ2UgaW5zdGVhZCwgYW5kIEJsaW5rIGFuZCBHZWNrbyBsZWF2ZSBpdFxuICAgICAgLy8gb3V0IG9mIHRoZSBzY3JvbGxhYmxlIG92ZXJmbG93IHJlZ2lvbiwgc28gc2Nyb2xsV2lkdGggY29sbGFwc2VzIHRvIHRoZVxuICAgICAgLy8gY2xpZW50IHNpemUgYW5kIHRoZSBhcnJvd3MgbmV2ZXIgc2hvdyB1cCAoIzE3ODQ3KS4gV2ViS2l0IGRvZXMgcmVwb3J0XG4gICAgICAvLyBpdCwgaGVuY2UgdGhlIGVuZ2luZSBzcGxpdC4gVGhlIHN1bSBhbHNvIGF2b2lkcyB0aGUgdHJhbnNpZW50bHlcbiAgICAgIC8vIG92ZXJzaXplZCBzY3JvbGxXaWR0aCB0aGF0IHVzZWQgdG8gcmFpc2UgYSBwaGFudG9tIGFycm93ICgjNzY2NykuXG4gICAgICAvL1xuICAgICAgLy8gVGhlIGNoaWxkcmVuIGFyZSBtZWFzdXJlZCB3aXRoIHN1YnBpeGVsIHByZWNpc2lvbjogb2Zmc2V0V2lkdGhcbiAgICAgIC8vIHJvdW5kcyBlYWNoIHRhYiB0byBhIHdob2xlIHBpeGVsLCBhbmQgYSBqdXN0aWZpZWQgcm93IG9mIGZyYWN0aW9uYWxcbiAgICAgIC8vIHRhYnMgdGhlbiBzdW1zIHRvIGEgcGl4ZWwgbW9yZSB0aGFuIHRoZSBjb250YWluZXIgaXQgZXhhY3RseSBmaWxscyxcbiAgICAgIC8vIHdoaWNoIGZsaXBwZWQgc2Nyb2xsYWJsZSBvbiBhbmQgZHJvcHBlZCB0aGUganVzdGlmeSBzdHJldGNoIGF0IGV2ZXJ5XG4gICAgICAvLyB0aGlyZCBwaXhlbCBvZiB3aWR0aCAoIzE4NTMyKS4gT3ZlcmZsb3cgdW5kZXIgYSBwaXhlbCBpcyBub3QgdmlzaWJsZSxcbiAgICAgIC8vIHNvIGl0IGlzIG5ldmVyIHRyZWF0ZWQgYXMgc2Nyb2xsYWJsZS5cbiAgICAgIGNvbnN0IHNpemUgPSBkb21TaXplW3NpemVQcm9wLnZhbHVlXSxcbiAgICAgICAgc2Nyb2xsU2l6ZSA9IEFycmF5LnByb3RvdHlwZS5yZWR1Y2UuY2FsbChcbiAgICAgICAgICBjb250ZW50UmVmLnZhbHVlLmNoaWxkcmVuLFxuICAgICAgICAgIChhY2MsIGVsKSA9PiBhY2MgKyBlbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVtzaXplUHJvcC52YWx1ZV0sXG4gICAgICAgICAgMFxuICAgICAgICApLFxuICAgICAgICBzY3JvbGwgPSBzaXplID4gMCAmJiBzY3JvbGxTaXplIC0gc2l6ZSA+IDEgLy8gbm8gdGFiIC0+IHNpemUgaXMgMCBpbiBDaHJvbWVcblxuICAgICAgc2Nyb2xsYWJsZS52YWx1ZSA9IHNjcm9sbFxuXG4gICAgICAvLyBBcnJvd3MgbmVlZCB0byBiZSB1cGRhdGVkIGV2ZW4gaWYgdGhlIHNjcm9sbCBzdGF0dXMgd2FzIGFscmVhZHkgdHJ1ZVxuICAgICAgaWYgKHNjcm9sbCkgcmVnaXN0ZXJVcGRhdGVBcnJvd3NUaWNrKHVwZGF0ZUFycm93cylcblxuICAgICAganVzdGlmeS52YWx1ZSA9IHNpemUgPCBOdW1iZXIucGFyc2VJbnQocHJvcHMuYnJlYWtwb2ludCwgMTApXG4gICAgfVxuXG4gICAgdXNlRWxlbWVudFNpemUoeyBkZWJvdW5jZTogMTAwLCBvblJlc2l6ZTogdXBkYXRlQ29udGFpbmVyIH0pXG5cbiAgICBmdW5jdGlvbiBhbmltYXRlKG9sZE5hbWUsIG5ld05hbWUpIHtcbiAgICAgIGNvbnN0IG9sZFRhYiA9XG4gICAgICAgICAgb2xkTmFtZSAhPT0gdm9pZCAwICYmIG9sZE5hbWUgIT09IG51bGwgJiYgb2xkTmFtZSAhPT0gJydcbiAgICAgICAgICAgID8gdGFiRGF0YUxpc3QuZmluZCh0YWIgPT4gdGFiLm5hbWUudmFsdWUgPT09IG9sZE5hbWUpXG4gICAgICAgICAgICA6IG51bGwsXG4gICAgICAgIG5ld1RhYiA9XG4gICAgICAgICAgbmV3TmFtZSAhPT0gdm9pZCAwICYmIG5ld05hbWUgIT09IG51bGwgJiYgbmV3TmFtZSAhPT0gJydcbiAgICAgICAgICAgID8gdGFiRGF0YUxpc3QuZmluZCh0YWIgPT4gdGFiLm5hbWUudmFsdWUgPT09IG5ld05hbWUpXG4gICAgICAgICAgICA6IG51bGxcblxuICAgICAgaWYgKGhhZEFjdGl2YXRlZCkge1xuICAgICAgICAvLyBBZnRlciB0aGUgY29tcG9uZW50IGhhcyBiZWVuIHJlLWFjdGl2YXRlZFxuICAgICAgICAvLyB3ZSBzaG91bGQgbm90IGFuaW1hdGUgdGhlIHRyYW5zaXRpb24uXG4gICAgICAgIC8vIENvbnNpZGVyIGl0IGFzIGlmIHRoZSBjb21wb25lbnQgaGFzIGp1c3QgYmVlbiBtb3VudGVkLlxuICAgICAgICBoYWRBY3RpdmF0ZWQgPSBmYWxzZVxuICAgICAgfSBlbHNlIGlmIChvbGRUYWIgJiYgbmV3VGFiKSB7XG4gICAgICAgIGNvbnN0IG9sZEVsID0gb2xkVGFiLnRhYkluZGljYXRvclJlZi52YWx1ZSxcbiAgICAgICAgICBuZXdFbCA9IG5ld1RhYi50YWJJbmRpY2F0b3JSZWYudmFsdWVcblxuICAgICAgICBpZiAoYW5pbWF0ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KGFuaW1hdGVUaW1lcilcbiAgICAgICAgICBhbmltYXRlVGltZXIgPSBudWxsXG4gICAgICAgIH1cblxuICAgICAgICBvbGRFbC5zdHlsZS50cmFuc2l0aW9uID0gJ25vbmUnXG4gICAgICAgIG9sZEVsLnN0eWxlLnRyYW5zZm9ybSA9ICdub25lJ1xuICAgICAgICBuZXdFbC5zdHlsZS50cmFuc2l0aW9uID0gJ25vbmUnXG4gICAgICAgIG5ld0VsLnN0eWxlLnRyYW5zZm9ybSA9ICdub25lJ1xuXG4gICAgICAgIGNvbnN0IG9sZFBvcyA9IG9sZEVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLFxuICAgICAgICAgIG5ld1BvcyA9IG5ld0VsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG5cbiAgICAgICAgbmV3RWwuc3R5bGUudHJhbnNmb3JtID0gcHJvcHMudmVydGljYWxcbiAgICAgICAgICA/IGB0cmFuc2xhdGVZKCR7b2xkUG9zLnRvcCAtIG5ld1Bvcy50b3B9cHgpIHNjYWxlWSgke25ld1Bvcy5oZWlnaHQgPyBvbGRQb3MuaGVpZ2h0IC8gbmV3UG9zLmhlaWdodCA6IDF9KWBcbiAgICAgICAgICA6IGB0cmFuc2xhdGVYKCR7b2xkUG9zLmxlZnQgLSBuZXdQb3MubGVmdH1weCkgc2NhbGVYKCR7bmV3UG9zLndpZHRoID8gb2xkUG9zLndpZHRoIC8gbmV3UG9zLndpZHRoIDogMX0pYFxuXG4gICAgICAgIC8vIGFsbG93IHNjb3BlIHVwZGF0ZXMgdG8ga2ljayBpbiAoUVJvdXRlVGFiIG5lZWRzIG1vcmUgdGltZSlcbiAgICAgICAgcmVnaXN0ZXJBbmltYXRlVGljaygoKSA9PiB7XG4gICAgICAgICAgYW5pbWF0ZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBhbmltYXRlVGltZXIgPSBudWxsXG4gICAgICAgICAgICBuZXdFbC5zdHlsZS50cmFuc2l0aW9uID0gJ3RyYW5zZm9ybSAuMjVzIGN1YmljLWJlemllciguNCwgMCwgLjIsIDEpJ1xuICAgICAgICAgICAgbmV3RWwuc3R5bGUudHJhbnNmb3JtID0gJ25vbmUnXG4gICAgICAgICAgfSwgNzApXG4gICAgICAgIH0pXG4gICAgICB9XG5cbiAgICAgIGlmIChuZXdUYWIgJiYgc2Nyb2xsYWJsZS52YWx1ZSkge1xuICAgICAgICBzY3JvbGxUb1RhYkVsKG5ld1RhYi5yb290UmVmLnZhbHVlKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNjcm9sbFRvVGFiRWwoZWwpIHtcbiAgICAgIGNvbnN0IHsgbGVmdCwgd2lkdGgsIHRvcCwgaGVpZ2h0IH0gPVxuICAgICAgICAgIGNvbnRlbnRSZWYudmFsdWUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCksXG4gICAgICAgIG5ld1BvcyA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG5cbiAgICAgIGxldCBvZmZzZXQgPSBwcm9wcy52ZXJ0aWNhbCA/IG5ld1Bvcy50b3AgLSB0b3AgOiBuZXdQb3MubGVmdCAtIGxlZnRcblxuICAgICAgaWYgKG9mZnNldCA8IDApIHtcbiAgICAgICAgY29udGVudFJlZi52YWx1ZVtwcm9wcy52ZXJ0aWNhbCA/ICdzY3JvbGxUb3AnIDogJ3Njcm9sbExlZnQnXSArPVxuICAgICAgICAgIE1hdGguZmxvb3Iob2Zmc2V0KVxuICAgICAgICB1cGRhdGVBcnJvd3MoKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgb2Zmc2V0ICs9IHByb3BzLnZlcnRpY2FsID8gbmV3UG9zLmhlaWdodCAtIGhlaWdodCA6IG5ld1Bvcy53aWR0aCAtIHdpZHRoXG4gICAgICBpZiAob2Zmc2V0ID4gMCkge1xuICAgICAgICBjb250ZW50UmVmLnZhbHVlW3Byb3BzLnZlcnRpY2FsID8gJ3Njcm9sbFRvcCcgOiAnc2Nyb2xsTGVmdCddICs9XG4gICAgICAgICAgTWF0aC5jZWlsKG9mZnNldClcbiAgICAgICAgdXBkYXRlQXJyb3dzKClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiB1cGRhdGVBcnJvd3MoKSB7XG4gICAgICBjb25zdCBjb250ZW50ID0gY29udGVudFJlZi52YWx1ZVxuICAgICAgaWYgKGNvbnRlbnQgPT09IG51bGwpIHJldHVyblxuXG4gICAgICBjb25zdCByZWN0ID0gY29udGVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSxcbiAgICAgICAgcG9zID0gcHJvcHMudmVydGljYWwgPyBjb250ZW50LnNjcm9sbFRvcCA6IE1hdGguYWJzKGNvbnRlbnQuc2Nyb2xsTGVmdClcblxuICAgICAgaWYgKGlzUlRMLnZhbHVlKSB7XG4gICAgICAgIGxlZnRBcnJvdy52YWx1ZSA9IE1hdGguY2VpbChwb3MgKyByZWN0LndpZHRoKSA8IGNvbnRlbnQuc2Nyb2xsV2lkdGggLSAxXG4gICAgICAgIHJpZ2h0QXJyb3cudmFsdWUgPSBwb3MgPiAwXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsZWZ0QXJyb3cudmFsdWUgPSBwb3MgPiAwXG4gICAgICAgIHJpZ2h0QXJyb3cudmFsdWUgPSBwcm9wcy52ZXJ0aWNhbFxuICAgICAgICAgID8gTWF0aC5jZWlsKHBvcyArIHJlY3QuaGVpZ2h0KSA8IGNvbnRlbnQuc2Nyb2xsSGVpZ2h0XG4gICAgICAgICAgOiBNYXRoLmNlaWwocG9zICsgcmVjdC53aWR0aCkgPCBjb250ZW50LnNjcm9sbFdpZHRoXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYW5pbVNjcm9sbFRvKHZhbHVlKSB7XG4gICAgICBpZiAoc2Nyb2xsVGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwoc2Nyb2xsVGltZXIpXG4gICAgICBzY3JvbGxUaW1lciA9IHNldEludGVydmFsKCgpID0+IHtcbiAgICAgICAgaWYgKHNjcm9sbFRvd2FyZHModmFsdWUpKSBzdG9wQW5pbVNjcm9sbCgpXG4gICAgICB9LCA1KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNjcm9sbFRvU3RhcnQoKSB7XG4gICAgICBhbmltU2Nyb2xsVG8oaXNSVEwudmFsdWUgPyBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUiA6IDApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2Nyb2xsVG9FbmQoKSB7XG4gICAgICBhbmltU2Nyb2xsVG8oaXNSVEwudmFsdWUgPyAwIDogTnVtYmVyLk1BWF9TQUZFX0lOVEVHRVIpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc3RvcEFuaW1TY3JvbGwoKSB7XG4gICAgICBpZiAoc2Nyb2xsVGltZXIgIT09IG51bGwpIHtcbiAgICAgICAgY2xlYXJJbnRlcnZhbChzY3JvbGxUaW1lcilcbiAgICAgICAgc2Nyb2xsVGltZXIgPSBudWxsXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25LYmROYXZpZ2F0ZShrZXlDb2RlLCBmcm9tRWwpIHtcbiAgICAgIGNvbnN0IHRhYnMgPSBBcnJheS5wcm90b3R5cGUuZmlsdGVyLmNhbGwoXG4gICAgICAgIGNvbnRlbnRSZWYudmFsdWUuY2hpbGRyZW4sXG4gICAgICAgIGVsID0+IGVsID09PSBmcm9tRWwgfHwgZWwubWF0Y2hlcz8uKCcucS10YWIucS1mb2N1c2FibGUnKVxuICAgICAgKVxuXG4gICAgICBjb25zdCBsZW4gPSB0YWJzLmxlbmd0aFxuICAgICAgaWYgKGxlbiA9PT0gMCkgcmV0dXJuXG5cbiAgICAgIGlmIChrZXlDb2RlID09PSAzNikge1xuICAgICAgICAvLyBIb21lXG4gICAgICAgIHNjcm9sbFRvVGFiRWwodGFic1swXSlcbiAgICAgICAgdGFic1swXS5mb2N1cygpXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgICB9XG4gICAgICBpZiAoa2V5Q29kZSA9PT0gMzUpIHtcbiAgICAgICAgLy8gRW5kXG4gICAgICAgIHNjcm9sbFRvVGFiRWwodGFic1tsZW4gLSAxXSlcbiAgICAgICAgdGFic1tsZW4gLSAxXS5mb2N1cygpXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRpclByZXYgPVxuICAgICAgICBrZXlDb2RlID09PSAocHJvcHMudmVydGljYWwgPyAzOCAvKiBBcnJvd1VwICovIDogMzcpIC8qIEFycm93TGVmdCAqL1xuICAgICAgY29uc3QgZGlyTmV4dCA9XG4gICAgICAgIGtleUNvZGUgPT09IChwcm9wcy52ZXJ0aWNhbCA/IDQwIC8qIEFycm93RG93biAqLyA6IDM5KSAvKiBBcnJvd1JpZ2h0ICovXG5cbiAgICAgIGNvbnN0IGRpciA9IGRpclByZXYgPyAtMSA6IGRpck5leHQgPyAxIDogdm9pZCAwXG5cbiAgICAgIGlmIChkaXIgIT09IHZvaWQgMCkge1xuICAgICAgICBjb25zdCBydGxEaXIgPSBwcm9wcy52ZXJ0aWNhbCAhPT0gdHJ1ZSAmJiBpc1JUTC52YWx1ZSA/IC0xIDogMVxuICAgICAgICBjb25zdCBpbmRleCA9ICh0YWJzLmluZGV4T2YoZnJvbUVsKSArIGRpciAqIHJ0bERpciArIGxlbikgJSBsZW5cblxuICAgICAgICBzY3JvbGxUb1RhYkVsKHRhYnNbaW5kZXhdKVxuICAgICAgICB0YWJzW2luZGV4XS5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcblxuICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIGxldCdzIHNwZWVkIHVwIGV4ZWN1dGlvbiBvZiB0aW1lLXNlbnNpdGl2ZSBzY3JvbGxUb3dhcmRzKClcbiAgICAvLyB3aXRoIGEgY29tcHV0ZWQgdmFyaWFibGUgYnkgZGlyZWN0bHkgYXBwbHlpbmcgdGhlIG1pbmltYWxcbiAgICAvLyBudW1iZXIgb2YgaW5zdHJ1Y3Rpb25zIG9uIGdldC9zZXQgZnVuY3Rpb25zXG4gICAgY29uc3QgcG9zRm4gPSBjb21wdXRlZCgoKSA9PlxuICAgICAgaXNSVEwudmFsdWVcbiAgICAgICAgPyB7XG4gICAgICAgICAgICBnZXQ6IGNvbnRlbnQgPT4gTWF0aC5hYnMoY29udGVudC5zY3JvbGxMZWZ0KSxcbiAgICAgICAgICAgIHNldDogKGNvbnRlbnQsIHBvcykgPT4ge1xuICAgICAgICAgICAgICBjb250ZW50LnNjcm9sbExlZnQgPSAtcG9zXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICA6IHByb3BzLnZlcnRpY2FsXG4gICAgICAgICAgPyB7XG4gICAgICAgICAgICAgIGdldDogY29udGVudCA9PiBjb250ZW50LnNjcm9sbFRvcCxcbiAgICAgICAgICAgICAgc2V0OiAoY29udGVudCwgcG9zKSA9PiB7XG4gICAgICAgICAgICAgICAgY29udGVudC5zY3JvbGxUb3AgPSBwb3NcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIDoge1xuICAgICAgICAgICAgICBnZXQ6IGNvbnRlbnQgPT4gY29udGVudC5zY3JvbGxMZWZ0LFxuICAgICAgICAgICAgICBzZXQ6IChjb250ZW50LCBwb3MpID0+IHtcbiAgICAgICAgICAgICAgICBjb250ZW50LnNjcm9sbExlZnQgPSBwb3NcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgIClcblxuICAgIGZ1bmN0aW9uIHNjcm9sbFRvd2FyZHModmFsdWUpIHtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBjb250ZW50UmVmLnZhbHVlLFxuICAgICAgICB7IGdldCwgc2V0IH0gPSBwb3NGbi52YWx1ZVxuXG4gICAgICBsZXQgZG9uZSA9IGZhbHNlLFxuICAgICAgICBwb3MgPSBnZXQoY29udGVudClcblxuICAgICAgY29uc3QgZGlyZWN0aW9uID0gdmFsdWUgPCBwb3MgPyAtMSA6IDFcblxuICAgICAgcG9zICs9IGRpcmVjdGlvbiAqIDVcblxuICAgICAgaWYgKHBvcyA8IDApIHtcbiAgICAgICAgZG9uZSA9IHRydWVcbiAgICAgICAgcG9zID0gMFxuICAgICAgfSBlbHNlIGlmIChcbiAgICAgICAgKGRpcmVjdGlvbiA9PT0gLTEgJiYgcG9zIDw9IHZhbHVlKSB8fFxuICAgICAgICAoZGlyZWN0aW9uID09PSAxICYmIHBvcyA+PSB2YWx1ZSlcbiAgICAgICkge1xuICAgICAgICBkb25lID0gdHJ1ZVxuICAgICAgICBwb3MgPSB2YWx1ZVxuICAgICAgfVxuXG4gICAgICBzZXQoY29udGVudCwgcG9zKVxuICAgICAgdXBkYXRlQXJyb3dzKClcblxuICAgICAgcmV0dXJuIGRvbmVcbiAgICB9XG5cbiAgICAvLyAxLiBEbyBub3QgdXNlIGRpcmVjdGx5OyB1c2UgdmVyaWZ5Um91dGVNb2RlbCgpIGluc3RlYWRcbiAgICAvLyAyLiBTaG91bGQgc2V0IGhhZEFjdGl2YXRlZCB0byBmYWxzZSB1cG9uIGV4aXRcbiAgICBmdW5jdGlvbiB1cGRhdGVBY3RpdmVSb3V0ZSgpIHtcbiAgICAgIGxldCBuYW1lID0gbnVsbCxcbiAgICAgICAgYmVzdFNjb3JlID0geyBtYXRjaGVkTGVuOiAwLCBxdWVyeURpZmY6IDk5OTksIGhyZWZMZW46IDAgfVxuXG4gICAgICBjb25zdCBsaXN0ID0gdGFiRGF0YUxpc3QuZmlsdGVyKFxuICAgICAgICB0YWIgPT4gdGFiLnJvdXRlRGF0YT8uaGFzUm91dGVyTGluay52YWx1ZSA9PT0gdHJ1ZVxuICAgICAgKVxuICAgICAgY29uc3QgeyBoYXNoOiBjdXJyZW50SGFzaCwgcXVlcnk6IGN1cnJlbnRRdWVyeSB9ID0gcHJveHkuJHJvdXRlXG4gICAgICBjb25zdCBjdXJyZW50UXVlcnlMZW4gPSBPYmplY3Qua2V5cyhjdXJyZW50UXVlcnkpLmxlbmd0aFxuXG4gICAgICAvLyBWdWUgUm91dGVyIGRvZXMgbm90IGtlZXAgYWNjb3VudCBvZiBoYXNoICYgcXVlcnkgd2hlbiBtYXRjaGluZ1xuICAgICAgLy8gc28gd2UncmUgZG9pbmcgdGhpcyBhcyB3ZWxsXG5cbiAgICAgIGZvciAoY29uc3QgdGFiIG9mIGxpc3QpIHtcbiAgICAgICAgY29uc3QgZXhhY3QgPSB0YWIucm91dGVEYXRhLmV4YWN0LnZhbHVlID09PSB0cnVlXG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgICF0YWIucm91dGVEYXRhW2V4YWN0ID8gJ2xpbmtJc0V4YWN0QWN0aXZlJyA6ICdsaW5rSXNBY3RpdmUnXS52YWx1ZVxuICAgICAgICApIHtcbiAgICAgICAgICAvLyBpdCBjYW5ub3QgbWF0Y2ggYW55dGhpbmcgYXMgaXQncyBub3QgYWN0aXZlIG5vciBleGFjdC1hY3RpdmVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgeyBoYXNoLCBxdWVyeSwgbWF0Y2hlZCwgaHJlZiB9ID0gdGFiLnJvdXRlRGF0YS5yZXNvbHZlZExpbmsudmFsdWVcbiAgICAgICAgY29uc3QgcXVlcnlMZW4gPSBPYmplY3Qua2V5cyhxdWVyeSkubGVuZ3RoXG5cbiAgICAgICAgaWYgKGV4YWN0KSB7XG4gICAgICAgICAgaWYgKGhhc2ggIT09IGN1cnJlbnRIYXNoKSB7XG4gICAgICAgICAgICAvLyBpdCdzIHNldCB0byBleGFjdCBidXQgaXQgZG9lc24ndCBtYXRjaGVzIHRoZSBoYXNoXG4gICAgICAgICAgICBjb250aW51ZVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIHF1ZXJ5TGVuICE9PSBjdXJyZW50UXVlcnlMZW4gfHxcbiAgICAgICAgICAgICFoYXNRdWVyeUluY2x1ZGVkKGN1cnJlbnRRdWVyeSwgcXVlcnkpXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICAvLyBpdCdzIHNldCB0byBleGFjdCBidXQgaXQgZG9lc24ndCBtYXRjaGVzIHRoZSBxdWVyeVxuICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyB5ZXksIHdlIGZvdW5kIHRoZSBwZXJmZWN0IG1hdGNoIChyb3V0ZSArIGhhc2ggKyBxdWVyeSlcbiAgICAgICAgICBuYW1lID0gdGFiLm5hbWUudmFsdWVcbiAgICAgICAgICBicmVha1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGhhc2ggIT09ICcnICYmIGhhc2ggIT09IGN1cnJlbnRIYXNoKSB7XG4gICAgICAgICAgLy8gaXQgaGFzIGhhc2ggYW5kIGl0IGRvZXNuJ3QgbWF0Y2hlc1xuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAocXVlcnlMZW4gIT09IDAgJiYgIWhhc1F1ZXJ5SW5jbHVkZWQocXVlcnksIGN1cnJlbnRRdWVyeSkpIHtcbiAgICAgICAgICAvLyBpdCBoYXMgcXVlcnkgYW5kIGl0IGRvZXNuJ3QgaW5jbHVkZXMgdGhlIGN1cnJlbnQgb25lXG4gICAgICAgICAgY29udGludWVcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG5ld1Njb3JlID0ge1xuICAgICAgICAgIG1hdGNoZWRMZW46IG1hdGNoZWQubGVuZ3RoLFxuICAgICAgICAgIHF1ZXJ5RGlmZjogY3VycmVudFF1ZXJ5TGVuIC0gcXVlcnlMZW4sXG4gICAgICAgICAgaHJlZkxlbjogaHJlZi5sZW5ndGggLSBoYXNoLmxlbmd0aFxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKG5ld1Njb3JlLm1hdGNoZWRMZW4gPiBiZXN0U2NvcmUubWF0Y2hlZExlbikge1xuICAgICAgICAgIC8vIGl0IG1hdGNoZXMgbW9yZSByb3V0ZXMgc28gaXQncyBtb3JlIHNwZWNpZmljIHNvIHdlIHNldCBpdCBhcyBjdXJyZW50IGNoYW1waW9uXG4gICAgICAgICAgbmFtZSA9IHRhYi5uYW1lLnZhbHVlXG4gICAgICAgICAgYmVzdFNjb3JlID0gbmV3U2NvcmVcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9IGVsc2UgaWYgKG5ld1Njb3JlLm1hdGNoZWRMZW4gIT09IGJlc3RTY29yZS5tYXRjaGVkTGVuKSB7XG4gICAgICAgICAgLy8gaXQgbWF0Y2hlcyBsZXNzIHJvdXRlcyB0aGFuIHRoZSBjdXJyZW50IGNoYW1waW9uIHNvIHdlIGRpc2NhcmQgaXRcbiAgICAgICAgICBjb250aW51ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKG5ld1Njb3JlLnF1ZXJ5RGlmZiA8IGJlc3RTY29yZS5xdWVyeURpZmYpIHtcbiAgICAgICAgICAvLyBxdWVyeSBpcyBjbG9zZXIgdG8gdGhlIGN1cnJlbnQgb25lIHNvIHdlIHNldCBpdCBhcyBjdXJyZW50IGNoYW1waW9uXG4gICAgICAgICAgbmFtZSA9IHRhYi5uYW1lLnZhbHVlXG4gICAgICAgICAgYmVzdFNjb3JlID0gbmV3U2NvcmVcbiAgICAgICAgfSBlbHNlIGlmIChuZXdTY29yZS5xdWVyeURpZmYgIT09IGJlc3RTY29yZS5xdWVyeURpZmYpIHtcbiAgICAgICAgICAvLyBpdCBtYXRjaGVzIGxlc3Mgcm91dGVzIHRoYW4gdGhlIGN1cnJlbnQgY2hhbXBpb24gc28gd2UgZGlzY2FyZCBpdFxuICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAobmV3U2NvcmUuaHJlZkxlbiA+IGJlc3RTY29yZS5ocmVmTGVuKSB7XG4gICAgICAgICAgLy8gaHJlZiBpcyBsZW5ndGhpZXIgc28gaXQncyBtb3JlIHNwZWNpZmljIHNvIHdlIHNldCBpdCBhcyBjdXJyZW50IGNoYW1waW9uXG4gICAgICAgICAgbmFtZSA9IHRhYi5uYW1lLnZhbHVlXG4gICAgICAgICAgYmVzdFNjb3JlID0gbmV3U2NvcmVcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoXG4gICAgICAgIG5hbWUgPT09IG51bGwgJiZcbiAgICAgICAgdGFiRGF0YUxpc3Quc29tZShcbiAgICAgICAgICB0YWIgPT5cbiAgICAgICAgICAgIHRhYi5yb3V0ZURhdGEgPT09IHZvaWQgMCAmJiB0YWIubmFtZS52YWx1ZSA9PT0gY3VycmVudE1vZGVsLnZhbHVlXG4gICAgICAgIClcbiAgICAgICkge1xuICAgICAgICAvLyB3ZSBzaG91bGRuJ3QgaW50ZXJmZXJlIGlmIG5vbi1yb3V0ZSB0YWIgaXMgYWN0aXZlXG4gICAgICAgIGhhZEFjdGl2YXRlZCA9IGZhbHNlXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICB1cGRhdGVNb2RlbCh7IG5hbWUsIHNldEN1cnJlbnQ6IHRydWUgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkZvY3VzaW4oZSkge1xuICAgICAgcmVtb3ZlRm9jdXNUaW1lb3V0KClcblxuICAgICAgaWYgKFxuICAgICAgICAhaGFzRm9jdXMudmFsdWUgJiZcbiAgICAgICAgcm9vdFJlZi52YWx1ZSAhPT0gbnVsbCAmJlxuICAgICAgICBlLnRhcmdldCAmJlxuICAgICAgICB0eXBlb2YgZS50YXJnZXQuY2xvc2VzdCA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgKSB7XG4gICAgICAgIGNvbnN0IHRhYiA9IGUudGFyZ2V0LmNsb3Nlc3QoJy5xLXRhYicpXG5cbiAgICAgICAgLy8gaWYgdGhlIHRhcmdldCBpcyBjb250YWluZWQgYnkgYSBRVGFiL1FSb3V0ZVRhYlxuICAgICAgICAvLyAoaXQgbWlnaHQgYmUgb3RoZXIgZWxlbWVudHMgZm9jdXNlZCwgbGlrZSBhZGRpdGlvbmFsIFFCdG4pXG4gICAgICAgIGlmICh0YWIgJiYgcm9vdFJlZi52YWx1ZS5jb250YWlucyh0YWIpKSB7XG4gICAgICAgICAgaGFzRm9jdXMudmFsdWUgPSB0cnVlXG4gICAgICAgICAgaWYgKHNjcm9sbGFibGUudmFsdWUpIHNjcm9sbFRvVGFiRWwodGFiKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Gb2N1c291dCgpIHtcbiAgICAgIHJlZ2lzdGVyRm9jdXNUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgaGFzRm9jdXMudmFsdWUgPSBmYWxzZVxuICAgICAgfSwgMzApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdmVyaWZ5Um91dGVNb2RlbCgpIHtcbiAgICAgIGlmICgkdGFicy5hdm9pZFJvdXRlV2F0Y2hlciA9PT0gZmFsc2UpIHtcbiAgICAgICAgcmVnaXN0ZXJTY3JvbGxUb1RhYlRpbWVvdXQodXBkYXRlQWN0aXZlUm91dGUpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZW1vdmVTY3JvbGxUb1RhYlRpbWVvdXQoKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHdhdGNoUm91dGUoKSB7XG4gICAgICBpZiAodW53YXRjaFJvdXRlID09PSB2b2lkIDApIHtcbiAgICAgICAgY29uc3QgdW53YXRjaCA9IHdhdGNoKCgpID0+IHByb3h5LiRyb3V0ZS5mdWxsUGF0aCwgdmVyaWZ5Um91dGVNb2RlbClcbiAgICAgICAgdW53YXRjaFJvdXRlID0gKCkgPT4ge1xuICAgICAgICAgIHVud2F0Y2goKVxuICAgICAgICAgIHVud2F0Y2hSb3V0ZSA9IHZvaWQgMFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVnaXN0ZXJUYWIodGFiRGF0YSkge1xuICAgICAgdGFiRGF0YUxpc3QucHVzaCh0YWJEYXRhKVxuICAgICAgdGFiRGF0YUxpc3RMZW4udmFsdWUrK1xuXG4gICAgICByZWNhbGN1bGF0ZVNjcm9sbCgpXG5cbiAgICAgIC8vIGlmIGl0J3MgYSBRVGFiIG9yIHdlIGRvbid0IGhhdmUgVnVlIFJvdXRlclxuICAgICAgaWYgKHRhYkRhdGEucm91dGVEYXRhID09PSB2b2lkIDAgfHwgcHJveHkuJHJvdXRlID09PSB2b2lkIDApIHtcbiAgICAgICAgLy8gd2Ugc2hvdWxkIHBvc2l0aW9uIHRvIHRoZSBjdXJyZW50bHkgYWN0aXZlIHRhYiAoaWYgYW55KVxuICAgICAgICByZWdpc3RlclNjcm9sbFRvVGFiVGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgaWYgKHNjcm9sbGFibGUudmFsdWUpIHtcbiAgICAgICAgICAgIGNvbnN0IHZhbHVlID0gY3VycmVudE1vZGVsLnZhbHVlXG4gICAgICAgICAgICBjb25zdCBuZXdUYWIgPVxuICAgICAgICAgICAgICB2YWx1ZSAhPT0gdm9pZCAwICYmIHZhbHVlICE9PSBudWxsICYmIHZhbHVlICE9PSAnJ1xuICAgICAgICAgICAgICAgID8gdGFiRGF0YUxpc3QuZmluZCh0YWIgPT4gdGFiLm5hbWUudmFsdWUgPT09IHZhbHVlKVxuICAgICAgICAgICAgICAgIDogbnVsbFxuXG4gICAgICAgICAgICBpZiAobmV3VGFiKSBzY3JvbGxUb1RhYkVsKG5ld1RhYi5yb290UmVmLnZhbHVlKVxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICAgIC8vIGVsc2UgaWYgaXQncyBhIFFSb3V0ZVRhYiB3aXRoIGEgdmFsaWQgbGlua1xuICAgICAgZWxzZSB7XG4gICAgICAgIC8vIHN0YXJ0IHdhdGNoaW5nIHJvdXRlXG4gICAgICAgIHdhdGNoUm91dGUoKVxuXG4gICAgICAgIGlmICh0YWJEYXRhLnJvdXRlRGF0YS5oYXNSb3V0ZXJMaW5rLnZhbHVlKSB7XG4gICAgICAgICAgdmVyaWZ5Um91dGVNb2RlbCgpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiB1bnJlZ2lzdGVyVGFiKHRhYkRhdGEpIHtcbiAgICAgIHRhYkRhdGFMaXN0LnNwbGljZSh0YWJEYXRhTGlzdC5pbmRleE9mKHRhYkRhdGEpLCAxKVxuICAgICAgdGFiRGF0YUxpc3RMZW4udmFsdWUtLVxuXG4gICAgICByZWNhbGN1bGF0ZVNjcm9sbCgpXG5cbiAgICAgIGlmICh1bndhdGNoUm91dGUgIT09IHZvaWQgMCAmJiB0YWJEYXRhLnJvdXRlRGF0YSAhPT0gdm9pZCAwKSB7XG4gICAgICAgIC8vIHVud2F0Y2ggcm91dGUgaWYgd2UgZG9uJ3QgaGF2ZSBhbnkgUVJvdXRlVGFicyBsZWZ0XG4gICAgICAgIGlmICh0YWJEYXRhTGlzdC5ldmVyeSh0YWIgPT4gdGFiLnJvdXRlRGF0YSA9PT0gdm9pZCAwKSkge1xuICAgICAgICAgIHVud2F0Y2hSb3V0ZSgpXG4gICAgICAgIH1cblxuICAgICAgICAvLyB0aGVuIHVwZGF0ZSBtb2RlbFxuICAgICAgICB2ZXJpZnlSb3V0ZU1vZGVsKClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCAkdGFicyA9IHtcbiAgICAgIGN1cnJlbnRNb2RlbCxcbiAgICAgIHRhYlByb3BzLFxuICAgICAgaGFzRm9jdXMsXG4gICAgICB0YWJTdG9wTmFtZSxcblxuICAgICAgcmVnaXN0ZXJUYWIsXG4gICAgICB1bnJlZ2lzdGVyVGFiLFxuXG4gICAgICB2ZXJpZnlSb3V0ZU1vZGVsLFxuICAgICAgdXBkYXRlTW9kZWwsXG4gICAgICBvbktiZE5hdmlnYXRlLFxuXG4gICAgICBhdm9pZFJvdXRlV2F0Y2hlcjogZmFsc2UgLy8gZmFsc2UgfCBzdHJpbmcgKHVpZClcbiAgICB9XG5cbiAgICBwcm92aWRlKHRhYnNLZXksICR0YWJzKVxuXG4gICAgZnVuY3Rpb24gY2xlYW51cCgpIHtcbiAgICAgIGlmIChhbmltYXRlVGltZXIgIT09IG51bGwpIGNsZWFyVGltZW91dChhbmltYXRlVGltZXIpXG4gICAgICBzdG9wQW5pbVNjcm9sbCgpXG4gICAgICB1bndhdGNoUm91dGU/LigpXG4gICAgfVxuXG4gICAgbGV0IGhhZFJvdXRlV2F0Y2hlciA9IGZhbHNlLFxuICAgICAgaGFkQWN0aXZhdGVkID0gZmFsc2VcblxuICAgIG9uQmVmb3JlVW5tb3VudChjbGVhbnVwKVxuXG4gICAgb25EZWFjdGl2YXRlZCgoKSA9PiB7XG4gICAgICBoYWRSb3V0ZVdhdGNoZXIgPSB1bndhdGNoUm91dGUgIT09IHZvaWQgMFxuICAgICAgY2xlYW51cCgpXG4gICAgfSlcblxuICAgIG9uQWN0aXZhdGVkKCgpID0+IHtcbiAgICAgIGlmIChoYWRSb3V0ZVdhdGNoZXIpIHtcbiAgICAgICAgd2F0Y2hSb3V0ZSgpXG4gICAgICAgIGhhZEFjdGl2YXRlZCA9IHRydWVcbiAgICAgICAgdmVyaWZ5Um91dGVNb2RlbCgpXG4gICAgICB9XG5cbiAgICAgIHJlY2FsY3VsYXRlU2Nyb2xsKClcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIHJlZjogcm9vdFJlZixcbiAgICAgICAgICBjbGFzczogY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICByb2xlOiAndGFibGlzdCcsXG4gICAgICAgICAgJ2FyaWEtb3JpZW50YXRpb24nOiBwcm9wcy52ZXJ0aWNhbCA/ICd2ZXJ0aWNhbCcgOiAnaG9yaXpvbnRhbCcsXG4gICAgICAgICAgb25Gb2N1c2luLFxuICAgICAgICAgIG9uRm9jdXNvdXRcbiAgICAgICAgfSxcbiAgICAgICAgW1xuICAgICAgICAgIGgoXG4gICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgcmVmOiBjb250ZW50UmVmLFxuICAgICAgICAgICAgICBjbGFzczogaW5uZXJDbGFzcy52YWx1ZSxcbiAgICAgICAgICAgICAgb25TY3JvbGw6IHVwZGF0ZUFycm93c1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGhTbG90KHNsb3RzLmRlZmF1bHQpXG4gICAgICAgICAgKSxcblxuICAgICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAncS10YWJzX19hcnJvdyBxLXRhYnNfX2Fycm93LS1sZWZ0IGFic29sdXRlIHEtdGFiX19pY29uJyArXG4gICAgICAgICAgICAgIChsZWZ0QXJyb3cudmFsdWUgPyAnJyA6ICcgcS10YWJzX19hcnJvdy0tZmFkZWQnKSxcbiAgICAgICAgICAgIG5hbWU6XG4gICAgICAgICAgICAgIHByb3BzLmxlZnRJY29uIHx8ICRxLmljb25TZXQudGFic1twcm9wcy52ZXJ0aWNhbCA/ICd1cCcgOiAnbGVmdCddLFxuICAgICAgICAgICAgb25Nb3VzZWRvd25QYXNzaXZlOiBzY3JvbGxUb1N0YXJ0LFxuICAgICAgICAgICAgb25Ub3VjaHN0YXJ0UGFzc2l2ZTogc2Nyb2xsVG9TdGFydCxcbiAgICAgICAgICAgIG9uTW91c2V1cFBhc3NpdmU6IHN0b3BBbmltU2Nyb2xsLFxuICAgICAgICAgICAgb25Nb3VzZWxlYXZlUGFzc2l2ZTogc3RvcEFuaW1TY3JvbGwsXG4gICAgICAgICAgICBvblRvdWNoZW5kUGFzc2l2ZTogc3RvcEFuaW1TY3JvbGxcbiAgICAgICAgICB9KSxcblxuICAgICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAncS10YWJzX19hcnJvdyBxLXRhYnNfX2Fycm93LS1yaWdodCBhYnNvbHV0ZSBxLXRhYl9faWNvbicgK1xuICAgICAgICAgICAgICAocmlnaHRBcnJvdy52YWx1ZSA/ICcnIDogJyBxLXRhYnNfX2Fycm93LS1mYWRlZCcpLFxuICAgICAgICAgICAgbmFtZTpcbiAgICAgICAgICAgICAgcHJvcHMucmlnaHRJY29uIHx8XG4gICAgICAgICAgICAgICRxLmljb25TZXQudGFic1twcm9wcy52ZXJ0aWNhbCA/ICdkb3duJyA6ICdyaWdodCddLFxuICAgICAgICAgICAgb25Nb3VzZWRvd25QYXNzaXZlOiBzY3JvbGxUb0VuZCxcbiAgICAgICAgICAgIG9uVG91Y2hzdGFydFBhc3NpdmU6IHNjcm9sbFRvRW5kLFxuICAgICAgICAgICAgb25Nb3VzZXVwUGFzc2l2ZTogc3RvcEFuaW1TY3JvbGwsXG4gICAgICAgICAgICBvbk1vdXNlbGVhdmVQYXNzaXZlOiBzdG9wQW5pbVNjcm9sbCxcbiAgICAgICAgICAgIG9uVG91Y2hlbmRQYXNzaXZlOiBzdG9wQW5pbVNjcm9sbFxuICAgICAgICAgIH0pXG4gICAgICAgIF1cbiAgICAgIClcbiAgfVxufSlcbiIsImltcG9ydCB7XG4gIGNvbXB1dGVkLFxuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIGluamVjdCxcbiAgb25CZWZvcmVVbm1vdW50LFxuICBvbk1vdW50ZWQsXG4gIHNoYWxsb3dSZWYsXG4gIHdpdGhEaXJlY3RpdmVzXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFFJY29uIGZyb20gJy4uL2ljb24vUUljb24uanMnXG5cbmltcG9ydCBSaXBwbGUgZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy9yaXBwbGUvUmlwcGxlLmpzJ1xuXG5pbXBvcnQgeyBoTWVyZ2VTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IHtcbiAgaXNLZXlDb2RlLFxuICBzaG91bGRJZ25vcmVLZXlcbn0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5rZXlib2FyZC9rZXktY29tcG9zaXRpb24uanMnXG5pbXBvcnQgeyBlbXB0eVJlbmRlckZuLCB0YWJzS2V5IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5pbXBvcnQgeyBzdG9wQW5kUHJldmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHVpZCBmcm9tICcuLi8uLi91dGlscy91aWQvdWlkLmpzJ1xuaW1wb3J0IHsgaXNEZWVwRXF1YWwgfSBmcm9tICcuLi8uLi91dGlscy9pcy9pcy5qcydcblxubGV0IGlkID0gMFxuXG5leHBvcnQgY29uc3QgdXNlVGFiRW1pdHMgPSBbJ2NsaWNrJywgJ2tleWRvd24nXVxuXG5leHBvcnQgY29uc3QgdXNlVGFiUHJvcHMgPSB7XG4gIGljb246IFN0cmluZyxcbiAgbGFiZWw6IFtOdW1iZXIsIFN0cmluZ10sXG5cbiAgYWxlcnQ6IFtCb29sZWFuLCBTdHJpbmddLFxuICBhbGVydEljb246IFN0cmluZyxcblxuICBuYW1lOiB7XG4gICAgdHlwZTogW051bWJlciwgU3RyaW5nXSxcbiAgICBkZWZhdWx0OiAoKSA9PiBgdF8ke2lkKyt9YFxuICB9LFxuXG4gIG5vQ2FwczogQm9vbGVhbixcblxuICB0YWJpbmRleDogW1N0cmluZywgTnVtYmVyXSxcbiAgZGlzYWJsZTogQm9vbGVhbixcblxuICBjb250ZW50Q2xhc3M6IFN0cmluZyxcblxuICByaXBwbGU6IHtcbiAgICB0eXBlOiBbQm9vbGVhbiwgT2JqZWN0XSxcbiAgICBkZWZhdWx0OiB0cnVlXG4gIH1cbn1cblxuY29uc3QgcmlwcGxlS2V5Q29kZXMgPSBbMTMsIDMyXVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB1c2VUYWIocHJvcHMsIHNsb3RzLCBlbWl0LCByb3V0ZURhdGEpIHtcbiAgY29uc3QgJHRhYnMgPSBpbmplY3QodGFic0tleSwgZW1wdHlSZW5kZXJGbilcbiAgaWYgKCR0YWJzID09PSBlbXB0eVJlbmRlckZuKSB7XG4gICAgY29uc29sZS5lcnJvcignUVRhYi9RUm91dGVUYWIgY29tcG9uZW50IG5lZWRzIHRvIGJlIGNoaWxkIG9mIFFUYWJzJylcbiAgICByZXR1cm4gZW1wdHlSZW5kZXJGblxuICB9XG5cbiAgY29uc3QgeyBwcm94eSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICBjb25zdCBibHVyVGFyZ2V0UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICBjb25zdCByb290UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICBjb25zdCB0YWJJbmRpY2F0b3JSZWYgPSBzaGFsbG93UmVmKG51bGwpXG5cbiAgZnVuY3Rpb24gZ2V0UmlwcGxlKCkge1xuICAgIHJldHVybiBwcm9wcy5kaXNhYmxlIHx8IHByb3BzLnJpcHBsZSA9PT0gZmFsc2VcbiAgICAgID8gZmFsc2VcbiAgICAgIDoge1xuICAgICAgICAgIGtleUNvZGVzOiByaXBwbGVLZXlDb2RlcyxcbiAgICAgICAgICBlYXJseTogdHJ1ZSxcbiAgICAgICAgICAuLi4ocHJvcHMucmlwcGxlID09PSB0cnVlID8ge30gOiBwcm9wcy5yaXBwbGUpXG4gICAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldENsYXNzZXMoaXNBY3RpdmUpIHtcbiAgICBjb25zdCB0YWJQcm9wcyA9ICR0YWJzLnRhYlByb3BzLnZhbHVlXG5cbiAgICByZXR1cm4gKFxuICAgICAgJ3EtdGFiIHJlbGF0aXZlLXBvc2l0aW9uIHNlbGYtc3RyZXRjaCBmbGV4IGZsZXgtY2VudGVyIHRleHQtY2VudGVyJyArXG4gICAgICAoaXNBY3RpdmVcbiAgICAgICAgPyAnIHEtdGFiLS1hY3RpdmUnICtcbiAgICAgICAgICAodGFiUHJvcHMuYWN0aXZlQ2xhc3MgPyAnICcgKyB0YWJQcm9wcy5hY3RpdmVDbGFzcyA6ICcnKSArXG4gICAgICAgICAgKHRhYlByb3BzLmFjdGl2ZUNvbG9yID8gYCB0ZXh0LSR7dGFiUHJvcHMuYWN0aXZlQ29sb3J9YCA6ICcnKSArXG4gICAgICAgICAgKHRhYlByb3BzLmFjdGl2ZUJnQ29sb3IgPyBgIGJnLSR7dGFiUHJvcHMuYWN0aXZlQmdDb2xvcn1gIDogJycpXG4gICAgICAgIDogJyBxLXRhYi0taW5hY3RpdmUnKSArXG4gICAgICAocHJvcHMuaWNvbiAmJiBwcm9wcy5sYWJlbCAmJiAhdGFiUHJvcHMuaW5saW5lTGFiZWxcbiAgICAgICAgPyAnIHEtdGFiLS1mdWxsJ1xuICAgICAgICA6ICcnKSArXG4gICAgICAocHJvcHMubm9DYXBzIHx8IHRhYlByb3BzLm5vQ2FwcyA/ICcgcS10YWItLW5vLWNhcHMnIDogJycpICtcbiAgICAgIChwcm9wcy5kaXNhYmxlXG4gICAgICAgID8gJyBkaXNhYmxlZCdcbiAgICAgICAgOiAnIHEtZm9jdXNhYmxlIHEtaG92ZXJhYmxlIGN1cnNvci1wb2ludGVyJykgK1xuICAgICAgKHJvdXRlRGF0YSAhPT0gdm9pZCAwID8gcm91dGVEYXRhLmxpbmtDbGFzcy52YWx1ZSA6ICcnKVxuICAgIClcbiAgfVxuXG4gIGZ1bmN0aW9uIGdldElubmVyQ2xhc3MoKSB7XG4gICAgcmV0dXJuIChcbiAgICAgICdxLXRhYl9fY29udGVudCBzZWxmLXN0cmV0Y2ggZmxleC1jZW50ZXIgcmVsYXRpdmUtcG9zaXRpb24gcS1hbmNob3ItLXNraXAgbm9uLXNlbGVjdGFibGUgJyArXG4gICAgICAoJHRhYnMudGFiUHJvcHMudmFsdWUuaW5saW5lTGFiZWxcbiAgICAgICAgPyAncm93IG5vLXdyYXAgcS10YWJfX2NvbnRlbnQtLWlubGluZSdcbiAgICAgICAgOiAnY29sdW1uJykgK1xuICAgICAgKHByb3BzLmNvbnRlbnRDbGFzcyAhPT0gdm9pZCAwID8gYCAke3Byb3BzLmNvbnRlbnRDbGFzc31gIDogJycpXG4gICAgKVxuICB9XG5cbiAgLy8gY29tcHV0ZWRzIG9uIHB1cnBvc2U6IHRoZXNlIHR3byBhcmUgdGhlIG9ubHkgcmVhZHMgb2YgJHRhYnMgc3RhdGUgdGhhdFxuICAvLyBjaGFuZ2VzIHdoaWxlIGEgdGFiIGlzIGFsaXZlLCBzbyBhbiB1bmNoYW5nZWQgdmFsdWUgaGVyZSBpcyB3aGF0IGtlZXBzXG4gIC8vIGEgbW9kZWwgc3dpdGNoIGZyb20gcmUtcmVuZGVyaW5nIGV2ZXJ5IHRhYiBpbnN0ZWFkIG9mIHRoZSB0d28gaW52b2x2ZWRcbiAgY29uc3QgaXNBY3RpdmUgPSBjb21wdXRlZCgoKSA9PiAkdGFicy5jdXJyZW50TW9kZWwudmFsdWUgPT09IHByb3BzLm5hbWUpXG5cbiAgY29uc3QgdGFiSW5kZXggPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgaWYgKHByb3BzLmRpc2FibGUgfHwgJHRhYnMuaGFzRm9jdXMudmFsdWUpIHJldHVybiAtMVxuXG4gICAgY29uc3QgdGFiU3RvcCA9ICR0YWJzLnRhYlN0b3BOYW1lLnZhbHVlXG4gICAgcmV0dXJuIHRhYlN0b3AgPT09IG51bGwgfHwgdGFiU3RvcCA9PT0gcHJvcHMubmFtZSA/IHByb3BzLnRhYmluZGV4IHx8IDAgOiAtMVxuICB9KVxuXG4gIGZ1bmN0aW9uIG9uQ2xpY2soZSwga2V5Ym9hcmQpIHtcbiAgICBpZiAoIWtleWJvYXJkICYmICFlPy5xQXZvaWRGb2N1cykge1xuICAgICAgYmx1clRhcmdldFJlZi52YWx1ZT8uZm9jdXMoeyBwcmV2ZW50U2Nyb2xsOiB0cnVlIH0pXG4gICAgfVxuXG4gICAgaWYgKHByb3BzLmRpc2FibGUpIHtcbiAgICAgIC8vIHdlIHNob3VsZCBoaW5kZXIgbmF0aXZlIG5hdmlnYXRpb24gdGhvdWdoXG4gICAgICBpZiAocm91dGVEYXRhPy5oYXNSb3V0ZXJMaW5rLnZhbHVlID09PSB0cnVlKSBzdG9wQW5kUHJldmVudChlKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgLy8gZG8gd2UgaGF2ZSBhIFFUYWI/XG4gICAgaWYgKHJvdXRlRGF0YSA9PT0gdm9pZCAwKSB7XG4gICAgICAkdGFicy51cGRhdGVNb2RlbCh7IG5hbWU6IHByb3BzLm5hbWUgfSlcbiAgICAgIGVtaXQoJ2NsaWNrJywgZSlcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmIChyb3V0ZURhdGEuaGFzUm91dGVyTGluay52YWx1ZSkge1xuICAgICAgY29uc3QgZ28gPSAob3B0cyA9IHt9KSA9PiB7XG4gICAgICAgIC8vIGlmIHJlcXVpcmluZyB0byBnbyB0byBhbm90aGVyIHJvdXRlLCB0aGVuIHdlXG4gICAgICAgIC8vIGxldCB0aGUgUVRhYnMgcm91dGUgd2F0Y2hlciBkbyBpdHMgam9iLFxuICAgICAgICAvLyBvdGhlcndpc2UgZGlyZWN0bHkgc2VsZWN0IHRoaXNcbiAgICAgICAgbGV0IGhhcmRFcnJvclxuICAgICAgICBjb25zdCByZXFJZCA9XG4gICAgICAgICAgb3B0cy50byA9PT0gdm9pZCAwIHx8IGlzRGVlcEVxdWFsKG9wdHMudG8sIHByb3BzLnRvKVxuICAgICAgICAgICAgPyAoJHRhYnMuYXZvaWRSb3V0ZVdhdGNoZXIgPSB1aWQoKSlcbiAgICAgICAgICAgIDogbnVsbFxuXG4gICAgICAgIHJldHVybiByb3V0ZURhdGFcbiAgICAgICAgICAubmF2aWdhdGVUb1JvdXRlckxpbmsoZSwgeyAuLi5vcHRzLCByZXR1cm5Sb3V0ZXJFcnJvcjogdHJ1ZSB9KVxuICAgICAgICAgIC5jYXRjaChlcnIgPT4ge1xuICAgICAgICAgICAgaGFyZEVycm9yID0gZXJyXG4gICAgICAgICAgfSlcbiAgICAgICAgICAudGhlbihzb2Z0RXJyb3IgPT4ge1xuICAgICAgICAgICAgaWYgKHJlcUlkID09PSAkdGFicy5hdm9pZFJvdXRlV2F0Y2hlcikge1xuICAgICAgICAgICAgICAkdGFicy5hdm9pZFJvdXRlV2F0Y2hlciA9IGZhbHNlXG5cbiAgICAgICAgICAgICAgLy8gaWYgd2UgZG9uJ3QgaGF2ZSBhbnkgaGFyZCBlcnJvcnMgb3IgYW55IHNvZnQgZXJyb3JzLCBleGNlcHQgZm9yXG4gICAgICAgICAgICAgIC8vIHdoZW4gbmF2aWdhdGluZyB0byB0aGUgc2FtZSByb3V0ZSAob24gYWxsIG90aGVyIHNvZnQgZXJyb3JzLFxuICAgICAgICAgICAgICAvLyBsaWtlIHdoZW4gbmF2aWdhdGlvbiB3YXMgYWJvcnRlZCBpbiBhIG5hdiBndWFyZCwgd2UgZG9uJ3QgYWN0aXZhdGUgdGhpcyB0YWIpXG4gICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICBoYXJkRXJyb3IgPT09IHZvaWQgMCAmJlxuICAgICAgICAgICAgICAgIChzb2Z0RXJyb3IgPT09IHZvaWQgMCB8fFxuICAgICAgICAgICAgICAgICAgc29mdEVycm9yLm1lc3NhZ2U/LnN0YXJ0c1dpdGgoXG4gICAgICAgICAgICAgICAgICAgICdBdm9pZGVkIHJlZHVuZGFudCBuYXZpZ2F0aW9uJ1xuICAgICAgICAgICAgICAgICAgKSA9PT0gdHJ1ZSlcbiAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgJHRhYnMudXBkYXRlTW9kZWwoeyBuYW1lOiBwcm9wcy5uYW1lIH0pXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKG9wdHMucmV0dXJuUm91dGVyRXJyb3IpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIGhhcmRFcnJvciAhPT0gdm9pZCAwXG4gICAgICAgICAgICAgICAgPyBQcm9taXNlLnJlamVjdChoYXJkRXJyb3IpXG4gICAgICAgICAgICAgICAgOiBzb2Z0RXJyb3JcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICBlbWl0KCdjbGljaycsIGUsIGdvKVxuICAgICAgaWYgKCFlLmRlZmF1bHRQcmV2ZW50ZWQpIGdvKClcblxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgZW1pdCgnY2xpY2snLCBlKVxuICB9XG5cbiAgZnVuY3Rpb24gb25LZXlkb3duKGUpIHtcbiAgICAvLyBlbWl0dGVkIGJlZm9yZSBhY3Rpbmcgb24gdGhlIGtleSwgc28gdGhhdCBhIGNvbnN1bWVyXG4gICAgLy8gY2FuIGNhbmNlbCBvdXIgaGFuZGxpbmcgb2YgaXQgKHNhbWUgYXMgd2l0aCBvbkNsaWNrKVxuICAgIGVtaXQoJ2tleWRvd24nLCBlKVxuXG4gICAgaWYgKGUuZGVmYXVsdFByZXZlbnRlZCkgcmV0dXJuXG5cbiAgICBpZiAoaXNLZXlDb2RlKGUsIFsxMywgMzJdKSkge1xuICAgICAgb25DbGljayhlLCB0cnVlKVxuICAgIH0gZWxzZSBpZiAoXG4gICAgICBlLmtleUNvZGUgPj0gMzUgJiZcbiAgICAgIGUua2V5Q29kZSA8PSA0MCAmJlxuICAgICAgIWUuYWx0S2V5ICYmXG4gICAgICAhZS5tZXRhS2V5ICYmXG4gICAgICAhc2hvdWxkSWdub3JlS2V5KGUpICYmXG4gICAgICAvLyBrZWVwIGxhc3Q6IGl0IG5hdmlnYXRlc1xuICAgICAgJHRhYnMub25LYmROYXZpZ2F0ZShlLmtleUNvZGUsIHByb3h5LiRlbClcbiAgICApIHtcbiAgICAgIHN0b3BBbmRQcmV2ZW50KGUpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZ2V0Q29udGVudCgpIHtcbiAgICBjb25zdCB0YWJQcm9wcyA9ICR0YWJzLnRhYlByb3BzLnZhbHVlLFxuICAgICAgbmFycm93ID0gdGFiUHJvcHMubmFycm93SW5kaWNhdG9yLFxuICAgICAgY29udGVudCA9IFtdLFxuICAgICAgaW5kaWNhdG9yID0gaCgnZGl2Jywge1xuICAgICAgICByZWY6IHRhYkluZGljYXRvclJlZixcbiAgICAgICAgY2xhc3M6IFsncS10YWJfX2luZGljYXRvcicsIHRhYlByb3BzLmluZGljYXRvckNsYXNzXVxuICAgICAgfSlcblxuICAgIGlmIChwcm9wcy5pY29uICE9PSB2b2lkIDApIHtcbiAgICAgIGNvbnRlbnQucHVzaChcbiAgICAgICAgaChRSWNvbiwge1xuICAgICAgICAgIGNsYXNzOiAncS10YWJfX2ljb24nLFxuICAgICAgICAgIG5hbWU6IHByb3BzLmljb25cbiAgICAgICAgfSlcbiAgICAgIClcbiAgICB9XG5cbiAgICBpZiAocHJvcHMubGFiZWwgIT09IHZvaWQgMCkge1xuICAgICAgY29udGVudC5wdXNoKGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRhYl9fbGFiZWwnIH0sIHByb3BzLmxhYmVsKSlcbiAgICB9XG5cbiAgICBpZiAocHJvcHMuYWxlcnQpIHtcbiAgICAgIGNvbnRlbnQucHVzaChcbiAgICAgICAgcHJvcHMuYWxlcnRJY29uICE9PSB2b2lkIDBcbiAgICAgICAgICA/IGgoUUljb24sIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLXRhYl9fYWxlcnQtaWNvbicsXG4gICAgICAgICAgICAgIGNvbG9yOiBwcm9wcy5hbGVydCAhPT0gdHJ1ZSA/IHByb3BzLmFsZXJ0IDogdm9pZCAwLFxuICAgICAgICAgICAgICBuYW1lOiBwcm9wcy5hbGVydEljb25cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgOiBoKCdkaXYnLCB7XG4gICAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAgICdxLXRhYl9fYWxlcnQnICtcbiAgICAgICAgICAgICAgICAocHJvcHMuYWxlcnQgIT09IHRydWUgPyBgIHRleHQtJHtwcm9wcy5hbGVydH1gIDogJycpXG4gICAgICAgICAgICB9KVxuICAgICAgKVxuICAgIH1cblxuICAgIGlmIChuYXJyb3cpIGNvbnRlbnQucHVzaChpbmRpY2F0b3IpXG5cbiAgICBjb25zdCBub2RlID0gW1xuICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtZm9jdXMtaGVscGVyJywgdGFiaW5kZXg6IC0xLCByZWY6IGJsdXJUYXJnZXRSZWYgfSksXG4gICAgICBoKCdkaXYnLCB7IGNsYXNzOiBnZXRJbm5lckNsYXNzKCkgfSwgaE1lcmdlU2xvdChzbG90cy5kZWZhdWx0LCBjb250ZW50KSlcbiAgICBdXG5cbiAgICBpZiAoIW5hcnJvdykgbm9kZS5wdXNoKGluZGljYXRvcilcblxuICAgIHJldHVybiBub2RlXG4gIH1cblxuICBjb25zdCB0YWJEYXRhID0ge1xuICAgIG5hbWU6IGNvbXB1dGVkKCgpID0+IHByb3BzLm5hbWUpLFxuICAgIGRpc2FibGU6IGNvbXB1dGVkKCgpID0+IHByb3BzLmRpc2FibGUpLFxuICAgIHJvb3RSZWYsXG4gICAgdGFiSW5kaWNhdG9yUmVmLFxuICAgIHJvdXRlRGF0YVxuICB9XG5cbiAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAkdGFicy51bnJlZ2lzdGVyVGFiKHRhYkRhdGEpXG4gIH0pXG5cbiAgb25Nb3VudGVkKCgpID0+IHtcbiAgICAkdGFicy5yZWdpc3RlclRhYih0YWJEYXRhKVxuICB9KVxuXG4gIGZ1bmN0aW9uIHJlbmRlclRhYih0YWcsIGN1c3RvbURhdGEpIHtcbiAgICBjb25zdCBkYXRhID0ge1xuICAgICAgcmVmOiByb290UmVmLFxuICAgICAgY2xhc3M6IGdldENsYXNzZXMoaXNBY3RpdmUudmFsdWUpLFxuICAgICAgdGFiaW5kZXg6IHRhYkluZGV4LnZhbHVlLFxuICAgICAgcm9sZTogJ3RhYicsXG4gICAgICAnYXJpYS1zZWxlY3RlZCc6IGlzQWN0aXZlLnZhbHVlID8gJ3RydWUnIDogJ2ZhbHNlJyxcbiAgICAgICdhcmlhLWRpc2FibGVkJzogcHJvcHMuZGlzYWJsZSA/ICd0cnVlJyA6IHZvaWQgMCxcbiAgICAgIG9uQ2xpY2ssXG4gICAgICBvbktleWRvd24sXG4gICAgICAuLi5jdXN0b21EYXRhXG4gICAgfVxuXG4gICAgcmV0dXJuIHdpdGhEaXJlY3RpdmVzKGgodGFnLCBkYXRhLCBnZXRDb250ZW50KCkpLCBbW1JpcHBsZSwgZ2V0UmlwcGxlKCldXSlcbiAgfVxuXG4gIHJldHVybiB7IHJlbmRlclRhYiwgJHRhYnMgfVxufVxuIiwiaW1wb3J0IHVzZVRhYiwgeyB1c2VUYWJFbWl0cywgdXNlVGFiUHJvcHMgfSBmcm9tICcuL3VzZS10YWIuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVRhYicsXG5cbiAgcHJvcHM6IHVzZVRhYlByb3BzLFxuXG4gIGVtaXRzOiB1c2VUYWJFbWl0cyxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyByZW5kZXJUYWIgfSA9IHVzZVRhYihwcm9wcywgc2xvdHMsIGVtaXQpXG4gICAgcmV0dXJuICgpID0+IHJlbmRlclRhYignZGl2JylcbiAgfVxufSlcbiIsImltcG9ydCB7IGNsaWVudCB9IGZyb20gJy4uLy4uL3BsdWdpbnMvcGxhdGZvcm0vUGxhdGZvcm0uanMnXG5cbmltcG9ydCB7IGNyZWF0ZURpcmVjdGl2ZSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7XG4gIGdldE1vZGlmaWVyRGlyZWN0aW9ucyxcbiAgc2hvdWxkU3RhcnRcbn0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS50b3VjaC90b3VjaC5qcydcbmltcG9ydCB7XG4gIGxlZnRDbGljayxcbiAgbGlzdGVuT3B0cyxcbiAgbm9vcCxcbiAgcG9zaXRpb24sXG4gIHByZXZlbnREcmFnZ2FibGUsXG4gIHN0b3BBbmRQcmV2ZW50XG59IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgY2xlYXJTZWxlY3Rpb24gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnNlbGVjdGlvbi9zZWxlY3Rpb24uanMnXG5pbXBvcnQgZ2V0U1NSUHJvcHMgZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5ub29wLXNzci1kaXJlY3RpdmUtdHJhbnNmb3JtL25vb3Atc3NyLWRpcmVjdGl2ZS10cmFuc2Zvcm0uanMnXG5cbmNvbnN0IHsgcGFzc2l2ZSwgcGFzc2l2ZUNhcHR1cmUsIG5vdFBhc3NpdmUsIG5vdFBhc3NpdmVDYXB0dXJlIH0gPSBsaXN0ZW5PcHRzXG5cbi8vIGRlbHRhIChtaW4gdmVsb2NpdHkgLS0gZGlzdCAvIHRpbWUpXG4vLyBtb2JpbGUgbWluIGRpc3RhbmNlIG9uIGZpcnN0IG1vdmVcbi8vIGRlc2t0b3AgbWluIGRpc3RhbmNlIHVudGlsIGRlY2lkaW5nIGlmIGl0J3MgYSBzd2lwZSBvciBub3RcbmNvbnN0IGRlZmF1bHRTZW5zaXRpdml0eSA9IFswLjA2LCA2LCA1MF1cblxuZnVuY3Rpb24gcGFyc2VBcmcoY3R4LCBhcmcpIHtcbiAgY3R4LmFyZyA9IGFyZ1xuXG4gIGlmICh0eXBlb2YgYXJnICE9PSAnc3RyaW5nJyB8fCBhcmcubGVuZ3RoID09PSAwKSB7XG4gICAgY3R4LnNlbnNpdGl2aXR5ID0gZGVmYXVsdFNlbnNpdGl2aXR5XG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBkYXRhID0gWy4uLmRlZmF1bHRTZW5zaXRpdml0eV1cbiAgY29uc3QgcGFydHMgPSBhcmcuc3BsaXQoJzonKVxuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMyAmJiBpIDwgcGFydHMubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCB2ID0gTnVtYmVyLnBhcnNlRmxvYXQocGFydHNbaV0pXG4gICAgaWYgKHYpIGRhdGFbaV0gPSB2XG4gIH1cblxuICBjdHguc2Vuc2l0aXZpdHkgPSBkYXRhXG59XG5cbi8vIChyZSliaW5kcyB0aGUgZ2VzdHVyZSBzdGFydCBsaXN0ZW5lcnMgdG8gd2hhdCB0aGUgbW9kaWZpZXJzIGFzayBmb3IsXG4vLyB0b3VjaGluZyBvbmx5IHRoZSBvbmVzIHdob3NlIG9wdGlvbnMgY2hhbmdlZFxuZnVuY3Rpb24gYmluZChlbCwgY3R4LCBtb2RpZmllcnMpIHtcbiAgY3R4Lm1vZGlmaWVycyA9IG1vZGlmaWVyc1xuICBjdHguZGlyZWN0aW9uID0gZ2V0TW9kaWZpZXJEaXJlY3Rpb25zKG1vZGlmaWVycylcblxuICAvLyBhY2NvdW50IGZvciBVTUQgdG9vIHdoZXJlIG1vZGlmaWVycyB3aWxsIGJlIGxvd2VyY2FzZWQgdG8gd29ya1xuICBjb25zdCBtb3VzZUNhcHR1cmUgPSBtb2RpZmllcnMubW91c2VDYXB0dXJlIHx8IG1vZGlmaWVycy5tb3VzZWNhcHR1cmVcbiAgY29uc3QgbW91c2VPcHRzID0gbW9kaWZpZXJzLm1vdXNlXG4gICAgPyBtb3VzZUNhcHR1cmVcbiAgICAgID8gcGFzc2l2ZUNhcHR1cmVcbiAgICAgIDogcGFzc2l2ZVxuICAgIDogbnVsbFxuXG4gIGN0eC5tb3VzZU1vdmVPcHRzID0gbW91c2VDYXB0dXJlID8gbm90UGFzc2l2ZUNhcHR1cmUgOiBub3RQYXNzaXZlXG5cbiAgaWYgKG1vdXNlT3B0cyAhPT0gY3R4Lm1vdXNlT3B0cykge1xuICAgIGlmIChjdHgubW91c2VPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZWRvd24nLCBvbk1vdXNlU3RhcnQsIGN0eC5tb3VzZU9wdHMpXG4gICAgfVxuICAgIGlmIChtb3VzZU9wdHMgIT09IG51bGwpIHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIG9uTW91c2VTdGFydCwgbW91c2VPcHRzKVxuICAgIH1cbiAgICBjdHgubW91c2VPcHRzID0gbW91c2VPcHRzXG4gIH1cblxuICBjb25zdCB0b3VjaE9wdHMgPSBjbGllbnQuaGFzLnRvdWNoXG4gICAgPyBtb2RpZmllcnMuY2FwdHVyZVxuICAgICAgPyBwYXNzaXZlQ2FwdHVyZVxuICAgICAgOiBwYXNzaXZlXG4gICAgOiBudWxsXG5cbiAgaWYgKHRvdWNoT3B0cyAhPT0gY3R4LnRvdWNoT3B0cykge1xuICAgIGlmIChjdHgudG91Y2hPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0Jywgb25Ub3VjaFN0YXJ0LCBjdHgudG91Y2hPcHRzKVxuICAgIH1cbiAgICBpZiAodG91Y2hPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0Jywgb25Ub3VjaFN0YXJ0LCB0b3VjaE9wdHMpXG4gICAgfVxuICAgIGN0eC50b3VjaE9wdHMgPSB0b3VjaE9wdHNcbiAgfVxufVxuXG4vLyB0aGUgZWxlbWVudCBsaXN0ZW5lcnMgYXJlIHNoYXJlZCBieSBldmVyeSBlbGVtZW50OiB0aGUgZWxlbWVudCBpc1xuLy8gdGhlIGV2ZW50J3MgY3VycmVudFRhcmdldCBhbmQgaXRzIGNvbnRleHQgaGFuZ3Mgb2ZmIGl0OyB0aGUgY29udGV4dFxuLy8gaXRzZWxmIGxpc3RlbnMgZm9yIHRoZSByZXN0IG9mIHRoZSBnZXN0dXJlIChFdmVudExpc3RlbmVyIGludGVyZmFjZSlcbmZ1bmN0aW9uIG9uTW91c2VTdGFydChldnQpIHtcbiAgY29uc3QgY3R4ID0gZXZ0LmN1cnJlbnRUYXJnZXQuX19xdG91Y2hzd2lwZVxuXG4gIGlmIChzaG91bGRTdGFydChldnQsIGN0eCkgJiYgbGVmdENsaWNrKGV2dCkpIHtcbiAgICBjdHgudGFyZ2V0ID0gZG9jdW1lbnRcbiAgICBjdHgubW92ZU9wdHMgPSBjdHgubW91c2VNb3ZlT3B0c1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIGN0eCwgY3R4Lm1vdmVPcHRzKVxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCBjdHgsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICAgIHN0YXJ0KGN0eCwgZXZ0LCB0cnVlKVxuICB9XG59XG5cbmZ1bmN0aW9uIG9uVG91Y2hTdGFydChldnQpIHtcbiAgY29uc3QgY3R4ID0gZXZ0LmN1cnJlbnRUYXJnZXQuX19xdG91Y2hzd2lwZVxuXG4gIGlmIChzaG91bGRTdGFydChldnQsIGN0eCkpIHtcbiAgICBjb25zdCB7IHRhcmdldCB9ID0gZXZ0XG4gICAgY3R4LnRhcmdldCA9IHRhcmdldFxuICAgIHRhcmdldC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCBjdHgsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICAgIHRhcmdldC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaGNhbmNlbCcsIGN0eCwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gICAgdGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgY3R4LCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgICBzdGFydChjdHgsIGV2dCwgZmFsc2UpXG4gIH1cbn1cblxuZnVuY3Rpb24gaGFuZGxlRXZlbnQoZXZ0KSB7XG4gIGlmIChldnQudHlwZSA9PT0gJ21vdXNlbW92ZScgfHwgZXZ0LnR5cGUgPT09ICd0b3VjaG1vdmUnKSB7XG4gICAgbW92ZSh0aGlzLCBldnQpXG4gIH0gZWxzZSB7XG4gICAgZW5kKHRoaXMsIGV2dClcbiAgfVxufVxuXG5mdW5jdGlvbiBzdGFydChjdHgsIGV2dCwgbW91c2UpIHtcbiAgaWYgKGNsaWVudC5pcy5maXJlZm94KSBwcmV2ZW50RHJhZ2dhYmxlKGN0eC5lbCwgdHJ1ZSlcblxuICBjb25zdCBwb3MgPSBwb3NpdGlvbihldnQpXG5cbiAgY3R4LmV2ZW50ID0ge1xuICAgIHg6IHBvcy5sZWZ0LFxuICAgIHk6IHBvcy50b3AsXG4gICAgdGltZTogRGF0ZS5ub3coKSxcbiAgICBtb3VzZSxcbiAgICBkaXI6IGZhbHNlXG4gIH1cbn1cblxuZnVuY3Rpb24gbW92ZShjdHgsIGV2dCkge1xuICBjb25zdCB7IGV2ZW50IH0gPSBjdHhcblxuICBpZiAoZXZlbnQgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgaWYgKGV2ZW50LmRpciAhPT0gZmFsc2UpIHtcbiAgICBzdG9wQW5kUHJldmVudChldnQpXG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCB0aW1lID0gRGF0ZS5ub3coKSAtIGV2ZW50LnRpbWVcblxuICBpZiAodGltZSA9PT0gMCkgcmV0dXJuXG5cbiAgY29uc3QgcG9zID0gcG9zaXRpb24oZXZ0KSxcbiAgICBkaXN0WCA9IHBvcy5sZWZ0IC0gZXZlbnQueCxcbiAgICBhYnNYID0gTWF0aC5hYnMoZGlzdFgpLFxuICAgIGRpc3RZID0gcG9zLnRvcCAtIGV2ZW50LnksXG4gICAgYWJzWSA9IE1hdGguYWJzKGRpc3RZKSxcbiAgICB7IHNlbnNpdGl2aXR5LCBkaXJlY3Rpb24gfSA9IGN0eFxuXG4gIGlmICghZXZlbnQubW91c2UpIHtcbiAgICBpZiAoYWJzWCA8IHNlbnNpdGl2aXR5WzFdICYmIGFic1kgPCBzZW5zaXRpdml0eVsxXSkge1xuICAgICAgZW5kKGN0eCwgZXZ0KVxuICAgICAgcmV0dXJuXG4gICAgfVxuICB9XG4gIC8vIGlzIHVzZXIgdHJ5aW5nIHRvIHNlbGVjdCB0ZXh0P1xuICAvLyBpZiBzbywgdGhlbiBzb21ldGhpbmcgc2hvdWxkIGJlIHJlcG9ydGVkIGhlcmVcbiAgLy8gKHByZXZpb3VzIHNlbGVjdGlvbiwgaWYgYW55LCB3YXMgZGlzY2FyZGVkIHdoZW4gc3dpcGUgc3RhcnRlZClcbiAgZWxzZSBpZiAod2luZG93LmdldFNlbGVjdGlvbigpLnRvU3RyaW5nKCkgIT09ICcnKSB7XG4gICAgZW5kKGN0eCwgZXZ0KVxuICAgIHJldHVyblxuICB9IGVsc2UgaWYgKGFic1ggPCBzZW5zaXRpdml0eVsyXSAmJiBhYnNZIDwgc2Vuc2l0aXZpdHlbMl0pIHtcbiAgICByZXR1cm5cbiAgfVxuXG4gIGNvbnN0IHZlbFggPSBhYnNYIC8gdGltZSxcbiAgICB2ZWxZID0gYWJzWSAvIHRpbWVcblxuICBpZiAoXG4gICAgZGlyZWN0aW9uLnZlcnRpY2FsICYmXG4gICAgYWJzWCA8IGFic1kgJiZcbiAgICBhYnNYIDwgMTAwICYmXG4gICAgdmVsWSA+IHNlbnNpdGl2aXR5WzBdXG4gICkge1xuICAgIGV2ZW50LmRpciA9IGRpc3RZIDwgMCA/ICd1cCcgOiAnZG93bidcbiAgfVxuXG4gIGlmIChcbiAgICBkaXJlY3Rpb24uaG9yaXpvbnRhbCAmJlxuICAgIGFic1ggPiBhYnNZICYmXG4gICAgYWJzWSA8IDEwMCAmJlxuICAgIHZlbFggPiBzZW5zaXRpdml0eVswXVxuICApIHtcbiAgICBldmVudC5kaXIgPSBkaXN0WCA8IDAgPyAnbGVmdCcgOiAncmlnaHQnXG4gIH1cblxuICBpZiAoXG4gICAgZGlyZWN0aW9uLnVwICYmXG4gICAgYWJzWCA8IGFic1kgJiZcbiAgICBkaXN0WSA8IDAgJiZcbiAgICBhYnNYIDwgMTAwICYmXG4gICAgdmVsWSA+IHNlbnNpdGl2aXR5WzBdXG4gICkge1xuICAgIGV2ZW50LmRpciA9ICd1cCdcbiAgfVxuXG4gIGlmIChcbiAgICBkaXJlY3Rpb24uZG93biAmJlxuICAgIGFic1ggPCBhYnNZICYmXG4gICAgZGlzdFkgPiAwICYmXG4gICAgYWJzWCA8IDEwMCAmJlxuICAgIHZlbFkgPiBzZW5zaXRpdml0eVswXVxuICApIHtcbiAgICBldmVudC5kaXIgPSAnZG93bidcbiAgfVxuXG4gIGlmIChcbiAgICBkaXJlY3Rpb24ubGVmdCAmJlxuICAgIGFic1ggPiBhYnNZICYmXG4gICAgZGlzdFggPCAwICYmXG4gICAgYWJzWSA8IDEwMCAmJlxuICAgIHZlbFggPiBzZW5zaXRpdml0eVswXVxuICApIHtcbiAgICBldmVudC5kaXIgPSAnbGVmdCdcbiAgfVxuXG4gIGlmIChcbiAgICBkaXJlY3Rpb24ucmlnaHQgJiZcbiAgICBhYnNYID4gYWJzWSAmJlxuICAgIGRpc3RYID4gMCAmJlxuICAgIGFic1kgPCAxMDAgJiZcbiAgICB2ZWxYID4gc2Vuc2l0aXZpdHlbMF1cbiAgKSB7XG4gICAgZXZlbnQuZGlyID0gJ3JpZ2h0J1xuICB9XG5cbiAgaWYgKGV2ZW50LmRpciA9PT0gZmFsc2UpIHtcbiAgICBlbmQoY3R4LCBldnQpXG4gICAgcmV0dXJuXG4gIH1cblxuICBzdG9wQW5kUHJldmVudChldnQpXG5cbiAgaWYgKGV2ZW50Lm1vdXNlKSB7XG4gICAgY3R4LnN0eWxlZCA9IHRydWVcbiAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ25vLXBvaW50ZXItZXZlbnRzLS1jaGlsZHJlbicsICdub24tc2VsZWN0YWJsZScpXG4gICAgY2xlYXJTZWxlY3Rpb24oKVxuICB9XG5cbiAgY3R4LmhhbmRsZXIoe1xuICAgIGV2dCxcbiAgICB0b3VjaDogIWV2ZW50Lm1vdXNlLFxuICAgIG1vdXNlOiBldmVudC5tb3VzZSxcbiAgICBkaXJlY3Rpb246IGV2ZW50LmRpcixcbiAgICBkdXJhdGlvbjogdGltZSxcbiAgICBkaXN0YW5jZToge1xuICAgICAgeDogYWJzWCxcbiAgICAgIHk6IGFic1lcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIGVuZChjdHgsIGV2dCkge1xuICBjb25zdCB7IGV2ZW50LCB0YXJnZXQgfSA9IGN0eFxuXG4gIGlmIChldmVudCA9PT0gdm9pZCAwKSByZXR1cm5cblxuICBpZiAoZXZlbnQubW91c2UpIHtcbiAgICB0YXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2Vtb3ZlJywgY3R4LCBjdHgubW92ZU9wdHMpXG4gICAgdGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCBjdHgsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICB9IGVsc2Uge1xuICAgIHRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCBjdHgsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICAgIHRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaGNhbmNlbCcsIGN0eCwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gICAgdGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgY3R4LCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgfVxuXG4gIGlmIChjbGllbnQuaXMuZmlyZWZveCkgcHJldmVudERyYWdnYWJsZShjdHguZWwsIGZhbHNlKVxuXG4gIGlmIChjdHguc3R5bGVkKSB7XG4gICAgY3R4LnN0eWxlZCA9IGZhbHNlXG4gICAgLy8gVGhlIGNsYXNzZXMgbXVzdCBOT1QgYmUga2VwdCBhcm91bmQgYWZ0ZXIgdGhlIGdlc3R1cmUgZW5kZWRcbiAgICAvLyAoIzE4NDk2KTogd2hpbGUgbm8tcG9pbnRlci1ldmVudHMtLWNoaWxkcmVuIGlzIHNldCwgbm90aGluZyBpblxuICAgIC8vIHRoZSBwYWdlIGNhbiBiZSBoaXQtdGVzdGVkLCBzbyBhIG1vdXNlZG93biB0aGF0IGZvbGxvd3Mgc2hvcnRseVxuICAgIC8vIGFmdGVyIHJlc29sdmVzIHRvIHRoZSBkb2N1bWVudCBlbGVtZW50IGluc3RlYWQgb2YgdGhlIGVsZW1lbnRcbiAgICAvLyB0aGUgdXNlciBhY3R1YWxseSBwcmVzc2VkIG9uLlxuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZShcbiAgICAgICduby1wb2ludGVyLWV2ZW50cy0tY2hpbGRyZW4nLFxuICAgICAgJ25vbi1zZWxlY3RhYmxlJ1xuICAgIClcbiAgfVxuXG4gIGlmIChldnQgIT09IHZvaWQgMCAmJiBldmVudC5kaXIgIT09IGZhbHNlKSBzdG9wQW5kUHJldmVudChldnQpXG5cbiAgY3R4LmV2ZW50ID0gdm9pZCAwXG4gIGN0eC50YXJnZXQgPSBudWxsXG59XG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlRGlyZWN0aXZlKFxuICBfX1FVQVNBUl9TU1JfU0VSVkVSX19cbiAgICA/IHsgbmFtZTogJ3RvdWNoLXN3aXBlJywgZ2V0U1NSUHJvcHMgfVxuICAgIDoge1xuICAgICAgICBuYW1lOiAndG91Y2gtc3dpcGUnLFxuXG4gICAgICAgIGJlZm9yZU1vdW50KGVsLCB7IHZhbHVlLCBhcmcsIG1vZGlmaWVycyB9KSB7XG4gICAgICAgICAgY29uc3QgY3R4ID0ge1xuICAgICAgICAgICAgaGFuZGxlRXZlbnQsXG4gICAgICAgICAgICBlbCxcbiAgICAgICAgICAgIGhhbmRsZXI6IHZhbHVlLFxuICAgICAgICAgICAgYXJnOiB2b2lkIDAsXG4gICAgICAgICAgICBzZW5zaXRpdml0eTogdm9pZCAwLFxuICAgICAgICAgICAgbW9kaWZpZXJzOiB2b2lkIDAsXG4gICAgICAgICAgICBkaXJlY3Rpb246IHZvaWQgMCxcbiAgICAgICAgICAgIG1vdXNlT3B0czogbnVsbCxcbiAgICAgICAgICAgIG1vdXNlTW92ZU9wdHM6IG51bGwsXG4gICAgICAgICAgICB0b3VjaE9wdHM6IG51bGwsXG4gICAgICAgICAgICAvLyB0aGUgZ2VzdHVyZSBsaXN0ZW5lcnMnIHRhcmdldCB3aGlsZSBhIGdlc3R1cmUgaXMgdHJhY2tlZFxuICAgICAgICAgICAgdGFyZ2V0OiBudWxsLFxuICAgICAgICAgICAgbW92ZU9wdHM6IG51bGwsXG4gICAgICAgICAgICBldmVudDogdm9pZCAwLFxuICAgICAgICAgICAgc3R5bGVkOiBmYWxzZVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGVsLl9fcXRvdWNoc3dpcGUgPSBjdHhcbiAgICAgICAgICBwYXJzZUFyZyhjdHgsIGFyZylcbiAgICAgICAgICBiaW5kKGVsLCBjdHgsIG1vZGlmaWVycylcblxuICAgICAgICAgIGlmIChjdHgudG91Y2hPcHRzICE9PSBudWxsKSB7XG4gICAgICAgICAgICAvLyBjYW5ub3QgYmUgcGFzc2l2ZSAoZXg6IGlPUyBzY3JvbGwpXG4gICAgICAgICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCBub29wLCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG5cbiAgICAgICAgdXBkYXRlZChlbCwgeyBvbGRWYWx1ZSwgdmFsdWUsIGFyZywgbW9kaWZpZXJzIH0pIHtcbiAgICAgICAgICBjb25zdCBjdHggPSBlbC5fX3F0b3VjaHN3aXBlXG4gICAgICAgICAgaWYgKGN0eCA9PT0gdm9pZCAwKSByZXR1cm5cblxuICAgICAgICAgIGlmIChvbGRWYWx1ZSAhPT0gdmFsdWUpIHtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdmdW5jdGlvbicpIGVuZChjdHgpXG4gICAgICAgICAgICBjdHguaGFuZGxlciA9IHZhbHVlXG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGFyZyAhPT0gY3R4LmFyZykgcGFyc2VBcmcoY3R4LCBhcmcpXG4gICAgICAgICAgaWYgKG1vZGlmaWVycyAhPT0gY3R4Lm1vZGlmaWVycykgYmluZChlbCwgY3R4LCBtb2RpZmllcnMpXG4gICAgICAgIH0sXG5cbiAgICAgICAgYmVmb3JlVW5tb3VudChlbCkge1xuICAgICAgICAgIGNvbnN0IGN0eCA9IGVsLl9fcXRvdWNoc3dpcGVcbiAgICAgICAgICBpZiAoY3R4ID09PSB2b2lkIDApIHJldHVyblxuXG4gICAgICAgICAgZW5kKGN0eClcblxuICAgICAgICAgIGlmIChjdHgubW91c2VPcHRzICE9PSBudWxsKSB7XG4gICAgICAgICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZWRvd24nLCBvbk1vdXNlU3RhcnQsIGN0eC5tb3VzZU9wdHMpXG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGN0eC50b3VjaE9wdHMgIT09IG51bGwpIHtcbiAgICAgICAgICAgIGVsLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoc3RhcnQnLCBvblRvdWNoU3RhcnQsIGN0eC50b3VjaE9wdHMpXG4gICAgICAgICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCBub29wLCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBlbC5fX3F0b3VjaHN3aXBlID0gdm9pZCAwXG4gICAgICAgIH1cbiAgICAgIH1cbilcbiIsImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHVzZVJlbmRlckNhY2hlKCkge1xuICBpZiAoX19RVUFTQVJfU1NSX1NFUlZFUl9fKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGdldENhY2hlOiAoXywgZGVmYXVsdFZhbHVlKSA9PlxuICAgICAgICB0eXBlb2YgZGVmYXVsdFZhbHVlID09PSAnZnVuY3Rpb24nID8gZGVmYXVsdFZhbHVlKCkgOiBkZWZhdWx0VmFsdWUsXG4gICAgICBzZXRDYWNoZSgpIHt9LFxuICAgICAgaGFzQ2FjaGU6ICgpID0+IGZhbHNlLFxuICAgICAgY2xlYXJDYWNoZSgpIHt9XG4gICAgfVxuICB9XG5cbiAgbGV0IGNhY2hlID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuXG4gIHJldHVybiB7XG4gICAgZ2V0Q2FjaGU6IChrZXksIGRlZmF1bHRWYWx1ZSkgPT5cbiAgICAgIE9iamVjdC5oYXNPd24oY2FjaGUsIGtleSlcbiAgICAgICAgPyBjYWNoZVtrZXldXG4gICAgICAgIDogKGNhY2hlW2tleV0gPVxuICAgICAgICAgICAgdHlwZW9mIGRlZmF1bHRWYWx1ZSA9PT0gJ2Z1bmN0aW9uJyA/IGRlZmF1bHRWYWx1ZSgpIDogZGVmYXVsdFZhbHVlKSxcblxuICAgIHNldENhY2hlKGtleSwgb2JqKSB7XG4gICAgICBjYWNoZVtrZXldID0gb2JqXG4gICAgfSxcblxuICAgIGhhc0NhY2hlKGtleSkge1xuICAgICAgcmV0dXJuIE9iamVjdC5oYXNPd24oY2FjaGUsIGtleSlcbiAgICB9LFxuXG4gICAgY2xlYXJDYWNoZShrZXkpIHtcbiAgICAgIGlmIChrZXkgIT09IHZvaWQgMCkge1xuICAgICAgICBkZWxldGUgY2FjaGVba2V5XVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2FjaGUgPSBPYmplY3QuY3JlYXRlKG51bGwpXG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCJpbXBvcnQge1xuICBLZWVwQWxpdmUsXG4gIFRyYW5zaXRpb24sXG4gIGNvbXB1dGVkLFxuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIHJlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgVG91Y2hTd2lwZSBmcm9tICcuLi8uLi9kaXJlY3RpdmVzL3RvdWNoLXN3aXBlL1RvdWNoU3dpcGUuanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZVJlbmRlckNhY2hlIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1yZW5kZXItY2FjaGUvdXNlLXJlbmRlci1jYWNoZS5qcydcbmltcG9ydCB1c2VUaW1lb3V0IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS10aW1lb3V0L3VzZS10aW1lb3V0LmpzJ1xuXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB7IGdldE5vcm1hbGl6ZWRWTm9kZXMgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnZtL3ZtLmpzJ1xuXG5leHBvcnQgY29uc3QgdXNlUGFuZWxDaGlsZFByb3BzID0ge1xuICBuYW1lOiB7IHJlcXVpcmVkOiB0cnVlIH0sXG4gIGRpc2FibGU6IEJvb2xlYW5cbn1cblxuY29uc3QgcGFuZWxDbGFzc1Byb3BzID0geyBjbGFzczogJ3EtcGFuZWwgc2Nyb2xsJyB9XG5cbmNvbnN0IFBhbmVsV3JhcHBlciA9IHtcbiAgc2V0dXAoXywgeyBzbG90cyB9KSB7XG4gICAgcmV0dXJuICgpID0+XG4gICAgICAvLyB0aGUgQVJJQSByb2xlIGJlbG9uZ3MgdG8gdGhlIHBhbmVsIGNvbXBvbmVudCBpbnNpZGVcbiAgICAgIC8vIChRVGFiUGFuZWwvUVN0ZXAvUUNhcm91c2VsU2xpZGUpLCBub3QgdG8gdGhpcyB3cmFwcGVyXG4gICAgICBoKCdkaXYnLCBwYW5lbENsYXNzUHJvcHMsIGhTbG90KHNsb3RzLmRlZmF1bHQpKVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCB1c2VQYW5lbFByb3BzID0ge1xuICBtb2RlbFZhbHVlOiB7XG4gICAgcmVxdWlyZWQ6IHRydWVcbiAgfSxcblxuICBhbmltYXRlZDogQm9vbGVhbixcbiAgaW5maW5pdGU6IEJvb2xlYW4sXG4gIHN3aXBlYWJsZTogQm9vbGVhbixcbiAgdmVydGljYWw6IEJvb2xlYW4sXG5cbiAgdHJhbnNpdGlvblByZXY6IFN0cmluZyxcbiAgdHJhbnNpdGlvbk5leHQ6IFN0cmluZyxcbiAgdHJhbnNpdGlvbkR1cmF0aW9uOiB7XG4gICAgdHlwZTogW1N0cmluZywgTnVtYmVyXSxcbiAgICBkZWZhdWx0OiAzMDBcbiAgfSxcblxuICBrZWVwQWxpdmU6IEJvb2xlYW4sXG4gIGtlZXBBbGl2ZUluY2x1ZGU6IFtTdHJpbmcsIEFycmF5LCBSZWdFeHBdLFxuICBrZWVwQWxpdmVFeGNsdWRlOiBbU3RyaW5nLCBBcnJheSwgUmVnRXhwXSxcbiAga2VlcEFsaXZlTWF4OiBOdW1iZXJcbn1cblxuZXhwb3J0IGNvbnN0IHVzZVBhbmVsRW1pdHMgPSBbXG4gICd1cGRhdGU6bW9kZWxWYWx1ZScsXG4gICdiZWZvcmVUcmFuc2l0aW9uJyxcbiAgJ3RyYW5zaXRpb24nXG5dXG5cbmZ1bmN0aW9uIGlzVmFsaWRQYW5lbE5hbWUobmFtZSkge1xuICByZXR1cm4gbmFtZSAhPT0gdm9pZCAwICYmIG5hbWUgIT09IG51bGwgJiYgbmFtZSAhPT0gJydcbn1cblxuZnVuY3Rpb24gaXNQYW5lbFZOb2RlKHZub2RlKSB7XG4gIHJldHVybiAoXG4gICAgdm5vZGUucHJvcHMgIT09IG51bGwgJiZcbiAgICB2bm9kZS5wcm9wcy5zbG90ID09PSB2b2lkIDAgJiZcbiAgICBpc1ZhbGlkUGFuZWxOYW1lKHZub2RlLnByb3BzLm5hbWUpXG4gIClcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlUGFuZWwoKSB7XG4gIGNvbnN0IHsgcHJvcHMsIGVtaXQsIHByb3h5IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG4gIGNvbnN0IHsgZ2V0Q2FjaGUgfSA9IHVzZVJlbmRlckNhY2hlKClcbiAgY29uc3QgeyByZWdpc3RlclRpbWVvdXQgfSA9IHVzZVRpbWVvdXQoKVxuXG4gIGxldCBwYW5lbHMsIGZvcmNlZFBhbmVsVHJhbnNpdGlvblxuXG4gIGNvbnN0IHBhbmVsVHJhbnNpdGlvbiA9IHJlZihudWxsKVxuXG4gIC8qXG4gICAqIFNob3VsZCBub3QgYmUgcmVhY3RpdmUgYmVjYXVzZSBpdCdzIGFzc2lnbmVkIG9uIHJlbmRlclxuICAgKiBhbmQgaXQgd2lsbCB0cmlnZ2VyIGEgc3Vic2VxdWVudCB1c2VsZXNzIHJlbmRlci5cbiAgICpcbiAgICogU2hvdWxkIGJlIGFuIG9iamVjdCB0aG91Z2gsIGJlY2F1c2UgaXQgaXMgYmVpbmcgZXhwb3J0ZWQuXG4gICAqIE90aGVyd2lzZSwgdGhlIGN1cnJlbnQgdmFsdWUgd291bGQgYmUgZXhwb3J0ZWQgYW5kIG5vIHN1YnNlcXVlbnRcbiAgICogdXBkYXRlcyB3aWxsIGJlIHJlZmxlY3RlZCBpbiB0aGUgZXhwb3J0ZWQgdmFsdWUuXG4gICAqL1xuICBjb25zdCBwYW5lbEluZGV4ID0geyB2YWx1ZTogbnVsbCB9XG5cbiAgZnVuY3Rpb24gb25Td2lwZShldnQpIHtcbiAgICBjb25zdCBkaXIgPSBwcm9wcy52ZXJ0aWNhbCA/ICd1cCcgOiAnbGVmdCdcbiAgICBnb1RvUGFuZWxCeU9mZnNldChcbiAgICAgICghcHJvcHMudmVydGljYWwgJiYgJHEubGFuZy5ydGwgPyAtMSA6IDEpICpcbiAgICAgICAgKGV2dC5kaXJlY3Rpb24gPT09IGRpciA/IDEgOiAtMSlcbiAgICApXG4gIH1cblxuICBjb25zdCBwYW5lbERpcmVjdGl2ZXMgPSBjb21wdXRlZCgoKSA9PiBbXG4gICAgW1xuICAgICAgVG91Y2hTd2lwZSxcbiAgICAgIC8vIFRvdWNoU3dpcGUgb25seSBhY3F1aXJlcyBnZXN0dXJlcyB3aGlsZSBpdHMgdmFsdWUgaXMgYSBmdW5jdGlvbjtcbiAgICAgIC8vIGRldGFjaGluZyB0aGUgZGlyZWN0aXZlIGluc3RlYWQgd291bGQgcmUtY3JlYXRlIGV2ZXJ5IHBhbmVsIG9uIGFcbiAgICAgIC8vIHN3aXBlYWJsZSB0b2dnbGUgKCMxMjY2OClcbiAgICAgIHByb3BzLnN3aXBlYWJsZSA/IG9uU3dpcGUgOiB2b2lkIDAsXG4gICAgICB2b2lkIDAsXG4gICAgICB7XG4gICAgICAgIGhvcml6b250YWw6ICFwcm9wcy52ZXJ0aWNhbCxcbiAgICAgICAgdmVydGljYWw6IHByb3BzLnZlcnRpY2FsLFxuICAgICAgICBtb3VzZTogdHJ1ZVxuICAgICAgfVxuICAgIF1cbiAgXSlcblxuICBmdW5jdGlvbiBnZXRUcmFuc2l0aW9uUHJldigpIHtcbiAgICByZXR1cm4gKFxuICAgICAgcHJvcHMudHJhbnNpdGlvblByZXYgfHxcbiAgICAgIGBzbGlkZS0ke3Byb3BzLnZlcnRpY2FsID8gJ2Rvd24nIDogJHEubGFuZy5ydGwgPyAnbGVmdCcgOiAncmlnaHQnfWBcbiAgICApXG4gIH1cblxuICBmdW5jdGlvbiBnZXRUcmFuc2l0aW9uTmV4dCgpIHtcbiAgICByZXR1cm4gKFxuICAgICAgcHJvcHMudHJhbnNpdGlvbk5leHQgfHxcbiAgICAgIGBzbGlkZS0ke3Byb3BzLnZlcnRpY2FsID8gJ3VwJyA6ICRxLmxhbmcucnRsID8gJ3JpZ2h0JyA6ICdsZWZ0J31gXG4gICAgKVxuICB9XG5cbiAgZnVuY3Rpb24gZ2V0Q29udGVudEtleSgpIHtcbiAgICByZXR1cm4gdHlwZW9mIHByb3BzLm1vZGVsVmFsdWUgPT09ICdzdHJpbmcnIHx8XG4gICAgICB0eXBlb2YgcHJvcHMubW9kZWxWYWx1ZSA9PT0gJ251bWJlcidcbiAgICAgID8gcHJvcHMubW9kZWxWYWx1ZVxuICAgICAgOiBTdHJpbmcocHJvcHMubW9kZWxWYWx1ZSlcbiAgfVxuXG4gIGNvbnN0IGtlZXBBbGl2ZVByb3BzID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICBpbmNsdWRlOiBwcm9wcy5rZWVwQWxpdmVJbmNsdWRlLFxuICAgIGV4Y2x1ZGU6IHByb3BzLmtlZXBBbGl2ZUV4Y2x1ZGUsXG4gICAgbWF4OiBwcm9wcy5rZWVwQWxpdmVNYXhcbiAgfSkpXG5cbiAgY29uc3QgbmVlZHNVbmlxdWVLZWVwQWxpdmVXcmFwcGVyID0gY29tcHV0ZWQoXG4gICAgKCkgPT4gcHJvcHMua2VlcEFsaXZlSW5jbHVkZSAhPT0gdm9pZCAwIHx8IHByb3BzLmtlZXBBbGl2ZUV4Y2x1ZGUgIT09IHZvaWQgMFxuICApXG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMubW9kZWxWYWx1ZSxcbiAgICAobmV3VmFsLCBvbGRWYWwpID0+IHtcbiAgICAgIGNvbnN0IGluZGV4ID0gaXNWYWxpZFBhbmVsTmFtZShuZXdWYWwpID8gZ2V0UGFuZWxJbmRleChuZXdWYWwpIDogLTFcblxuICAgICAgaWYgKCFmb3JjZWRQYW5lbFRyYW5zaXRpb24pIHtcbiAgICAgICAgdXBkYXRlUGFuZWxUcmFuc2l0aW9uKFxuICAgICAgICAgIGluZGV4ID09PSAtMSA/IDAgOiBpbmRleCA8IGdldFBhbmVsSW5kZXgob2xkVmFsKSA/IC0xIDogMVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChwYW5lbEluZGV4LnZhbHVlICE9PSBpbmRleCkge1xuICAgICAgICBwYW5lbEluZGV4LnZhbHVlID0gaW5kZXhcbiAgICAgICAgZW1pdCgnYmVmb3JlVHJhbnNpdGlvbicsIG5ld1ZhbCwgb2xkVmFsKVxuICAgICAgICByZWdpc3RlclRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgIGVtaXQoJ3RyYW5zaXRpb24nLCBuZXdWYWwsIG9sZFZhbClcbiAgICAgICAgfSwgcHJvcHMudHJhbnNpdGlvbkR1cmF0aW9uKVxuICAgICAgfVxuICAgIH1cbiAgKVxuXG4gIGZ1bmN0aW9uIG5leHRQYW5lbCgpIHtcbiAgICBnb1RvUGFuZWxCeU9mZnNldCgxKVxuICB9XG4gIGZ1bmN0aW9uIHByZXZpb3VzUGFuZWwoKSB7XG4gICAgZ29Ub1BhbmVsQnlPZmZzZXQoLTEpXG4gIH1cblxuICBmdW5jdGlvbiBnb1RvUGFuZWwobmFtZSkge1xuICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbmFtZSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGdldFBhbmVsSW5kZXgobmFtZSkge1xuICAgIHJldHVybiBwYW5lbHMuZmluZEluZGV4KFxuICAgICAgcGFuZWwgPT5cbiAgICAgICAgcGFuZWwucHJvcHMubmFtZSA9PT0gbmFtZSAmJlxuICAgICAgICBwYW5lbC5wcm9wcy5kaXNhYmxlICE9PSAnJyAmJlxuICAgICAgICBwYW5lbC5wcm9wcy5kaXNhYmxlICE9PSB0cnVlXG4gICAgKVxuICB9XG5cbiAgZnVuY3Rpb24gZ2V0RW5hYmxlZFBhbmVscygpIHtcbiAgICByZXR1cm4gcGFuZWxzLmZpbHRlcihcbiAgICAgIHBhbmVsID0+IHBhbmVsLnByb3BzLmRpc2FibGUgIT09ICcnICYmIHBhbmVsLnByb3BzLmRpc2FibGUgIT09IHRydWVcbiAgICApXG4gIH1cblxuICBmdW5jdGlvbiB1cGRhdGVQYW5lbFRyYW5zaXRpb24oZGlyZWN0aW9uKSB7XG4gICAgY29uc3QgdmFsID1cbiAgICAgIGRpcmVjdGlvbiAhPT0gMCAmJiBwcm9wcy5hbmltYXRlZCAmJiBwYW5lbEluZGV4LnZhbHVlICE9PSAtMVxuICAgICAgICA/ICdxLXRyYW5zaXRpb24tLScgK1xuICAgICAgICAgIChkaXJlY3Rpb24gPT09IC0xID8gZ2V0VHJhbnNpdGlvblByZXYoKSA6IGdldFRyYW5zaXRpb25OZXh0KCkpXG4gICAgICAgIDogbnVsbFxuXG4gICAgaWYgKHBhbmVsVHJhbnNpdGlvbi52YWx1ZSAhPT0gdmFsKSB7XG4gICAgICBwYW5lbFRyYW5zaXRpb24udmFsdWUgPSB2YWxcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBnb1RvUGFuZWxCeU9mZnNldChkaXJlY3Rpb24sIHN0YXJ0SW5kZXggPSBwYW5lbEluZGV4LnZhbHVlKSB7XG4gICAgbGV0IGluZGV4ID0gc3RhcnRJbmRleCArIGRpcmVjdGlvblxuXG4gICAgd2hpbGUgKGluZGV4ID49IDAgJiYgaW5kZXggPCBwYW5lbHMubGVuZ3RoKSB7XG4gICAgICBjb25zdCBvcHQgPSBwYW5lbHNbaW5kZXhdXG5cbiAgICAgIGlmIChcbiAgICAgICAgb3B0ICE9PSB2b2lkIDAgJiZcbiAgICAgICAgb3B0LnByb3BzLmRpc2FibGUgIT09ICcnICYmXG4gICAgICAgIG9wdC5wcm9wcy5kaXNhYmxlICE9PSB0cnVlXG4gICAgICApIHtcbiAgICAgICAgdXBkYXRlUGFuZWxUcmFuc2l0aW9uKGRpcmVjdGlvbilcbiAgICAgICAgZm9yY2VkUGFuZWxUcmFuc2l0aW9uID0gdHJ1ZVxuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIG9wdC5wcm9wcy5uYW1lKVxuXG4gICAgICAgIC8vIG94bGludC1kaXNhYmxlLW5leHQtbGluZSBuby1sb29wLWZ1bmNcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgZm9yY2VkUGFuZWxUcmFuc2l0aW9uID0gZmFsc2VcbiAgICAgICAgfSwgMClcblxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaW5kZXggKz0gZGlyZWN0aW9uXG4gICAgfVxuXG4gICAgaWYgKFxuICAgICAgcHJvcHMuaW5maW5pdGUgJiZcbiAgICAgIHBhbmVscy5sZW5ndGggIT09IDAgJiZcbiAgICAgIHN0YXJ0SW5kZXggIT09IC0xICYmXG4gICAgICBzdGFydEluZGV4ICE9PSBwYW5lbHMubGVuZ3RoXG4gICAgKSB7XG4gICAgICBnb1RvUGFuZWxCeU9mZnNldChkaXJlY3Rpb24sIGRpcmVjdGlvbiA9PT0gLTEgPyBwYW5lbHMubGVuZ3RoIDogLTEpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gdXBkYXRlUGFuZWxJbmRleCgpIHtcbiAgICBjb25zdCBpbmRleCA9IGdldFBhbmVsSW5kZXgocHJvcHMubW9kZWxWYWx1ZSlcblxuICAgIGlmIChwYW5lbEluZGV4LnZhbHVlICE9PSBpbmRleCkge1xuICAgICAgcGFuZWxJbmRleC52YWx1ZSA9IGluZGV4XG4gICAgfVxuXG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIGZ1bmN0aW9uIGdldFBhbmVsQ29udGVudENoaWxkKCkge1xuICAgIGNvbnN0IHBhbmVsID1cbiAgICAgIGlzVmFsaWRQYW5lbE5hbWUocHJvcHMubW9kZWxWYWx1ZSkgJiZcbiAgICAgIHVwZGF0ZVBhbmVsSW5kZXgoKSAmJlxuICAgICAgcGFuZWxzW3BhbmVsSW5kZXgudmFsdWVdXG5cbiAgICBjb25zdCBjb250ZW50S2V5ID0gZ2V0Q29udGVudEtleSgpXG4gICAgY29uc3QgdHJhbnNpdGlvblN0eWxlID0gYC0tcS10cmFuc2l0aW9uLWR1cmF0aW9uOiAke3Byb3BzLnRyYW5zaXRpb25EdXJhdGlvbn1tc2BcblxuICAgIHJldHVybiBwcm9wcy5rZWVwQWxpdmVcbiAgICAgID8gW1xuICAgICAgICAgIGgoS2VlcEFsaXZlLCBrZWVwQWxpdmVQcm9wcy52YWx1ZSwgW1xuICAgICAgICAgICAgaChcbiAgICAgICAgICAgICAgbmVlZHNVbmlxdWVLZWVwQWxpdmVXcmFwcGVyLnZhbHVlXG4gICAgICAgICAgICAgICAgPyBnZXRDYWNoZShjb250ZW50S2V5LCAoKSA9PiAoe1xuICAgICAgICAgICAgICAgICAgICAuLi5QYW5lbFdyYXBwZXIsXG4gICAgICAgICAgICAgICAgICAgIG5hbWU6IGNvbnRlbnRLZXlcbiAgICAgICAgICAgICAgICAgIH0pKVxuICAgICAgICAgICAgICAgIDogUGFuZWxXcmFwcGVyLFxuICAgICAgICAgICAgICB7IGtleTogY29udGVudEtleSwgc3R5bGU6IHRyYW5zaXRpb25TdHlsZSB9LFxuICAgICAgICAgICAgICAoKSA9PiBwYW5lbFxuICAgICAgICAgICAgKVxuICAgICAgICAgIF0pXG4gICAgICAgIF1cbiAgICAgIDogW1xuICAgICAgICAgIGgoXG4gICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLXBhbmVsIHNjcm9sbCcsXG4gICAgICAgICAgICAgIHN0eWxlOiB0cmFuc2l0aW9uU3R5bGUsXG4gICAgICAgICAgICAgIGtleTogY29udGVudEtleVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIFtwYW5lbF1cbiAgICAgICAgICApXG4gICAgICAgIF1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldFBhbmVsQ29udGVudCgpIHtcbiAgICBpZiAocGFuZWxzLmxlbmd0aCA9PT0gMCkgcmV0dXJuXG5cbiAgICByZXR1cm4gcHJvcHMuYW5pbWF0ZWRcbiAgICAgID8gW2goVHJhbnNpdGlvbiwgeyBuYW1lOiBwYW5lbFRyYW5zaXRpb24udmFsdWUgfSwgZ2V0UGFuZWxDb250ZW50Q2hpbGQpXVxuICAgICAgOiBnZXRQYW5lbENvbnRlbnRDaGlsZCgpXG4gIH1cblxuICBmdW5jdGlvbiB1cGRhdGVQYW5lbHNMaXN0KHNsb3RzKSB7XG4gICAgcGFuZWxzID0gZ2V0Tm9ybWFsaXplZFZOb2RlcyhoU2xvdChzbG90cy5kZWZhdWx0LCBbXSksIGlzUGFuZWxWTm9kZSlcbiAgICByZXR1cm4gcGFuZWxzLmxlbmd0aFxuICB9XG5cbiAgZnVuY3Rpb24gZ2V0UGFuZWxzKCkge1xuICAgIHJldHVybiBwYW5lbHNcbiAgfVxuXG4gIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICBPYmplY3QuYXNzaWduKHByb3h5LCB7XG4gICAgbmV4dDogbmV4dFBhbmVsLFxuICAgIHByZXZpb3VzOiBwcmV2aW91c1BhbmVsLFxuICAgIGdvVG86IGdvVG9QYW5lbFxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgcGFuZWxJbmRleCxcbiAgICBwYW5lbFRyYW5zaXRpb24sXG4gICAgcGFuZWxEaXJlY3RpdmVzLFxuXG4gICAgdXBkYXRlUGFuZWxzTGlzdCxcbiAgICB1cGRhdGVQYW5lbEluZGV4LFxuXG4gICAgZ2V0UGFuZWxDb250ZW50LFxuICAgIGdldEVuYWJsZWRQYW5lbHMsXG4gICAgZ2V0UGFuZWxzLFxuXG4gICAgaXNWYWxpZFBhbmVsTmFtZSxcblxuICAgIGtlZXBBbGl2ZVByb3BzLFxuICAgIG5lZWRzVW5pcXVlS2VlcEFsaXZlV3JhcHBlcixcblxuICAgIGdvVG9QYW5lbEJ5T2Zmc2V0LFxuICAgIGdvVG9QYW5lbCxcblxuICAgIG5leHRQYW5lbCxcbiAgICBwcmV2aW91c1BhbmVsXG4gIH1cbn1cbiIsImltcG9ydCB7IGNvbXB1dGVkLCBoLCB3aXRoRGlyZWN0aXZlcyB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcbmltcG9ydCB1c2VQYW5lbCwge1xuICB1c2VQYW5lbEVtaXRzLFxuICB1c2VQYW5lbFByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXBhbmVsL3VzZS1wYW5lbC5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRVGFiUGFuZWxzJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZVBhbmVsUHJvcHMsXG4gICAgLi4udXNlRGFya1Byb3BzXG4gIH0sXG5cbiAgZW1pdHM6IHVzZVBhbmVsRW1pdHMsXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcbiAgICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcblxuICAgIGNvbnN0IHsgdXBkYXRlUGFuZWxzTGlzdCwgZ2V0UGFuZWxDb250ZW50LCBwYW5lbERpcmVjdGl2ZXMgfSA9IHVzZVBhbmVsKClcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLXRhYi1wYW5lbHMgcS1wYW5lbC1wYXJlbnQnICtcbiAgICAgICAgKGlzRGFyaygpID8gJyBxLXRhYi1wYW5lbHMtLWRhcmsgcS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICB1cGRhdGVQYW5lbHNMaXN0KHNsb3RzKVxuXG4gICAgICByZXR1cm4gd2l0aERpcmVjdGl2ZXMoXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6IGNsYXNzZXMudmFsdWUgfSwgZ2V0UGFuZWxDb250ZW50KCkpLFxuICAgICAgICBwYW5lbERpcmVjdGl2ZXMudmFsdWVcbiAgICAgIClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyB1c2VQYW5lbENoaWxkUHJvcHMgfSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1wYW5lbC91c2UtcGFuZWwuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRVGFiUGFuZWwnLFxuXG4gIHByb3BzOiB1c2VQYW5lbENoaWxkUHJvcHMsXG5cbiAgc2V0dXAoXywgeyBzbG90cyB9KSB7XG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiAncS10YWItcGFuZWwnLFxuICAgICAgICAgIHJvbGU6ICd0YWJwYW5lbCcsXG4gICAgICAgICAgLy8gcGVyIHRoZSBXQUktQVJJQSB0YWJzIHBhdHRlcm4sIHNvIHRoYXQga2V5Ym9hcmQgdXNlcnMgY2FuXG4gICAgICAgICAgLy8gcmVhY2ggdGhlIHBhbmVsIGNvbnRlbnQgZXZlbiB3aGVuIG5vdGhpbmcgaW4gaXQgaXMgZm9jdXNhYmxlXG4gICAgICAgICAgdGFiaW5kZXg6IDBcbiAgICAgICAgfSxcbiAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgIClcbiAgfVxufSlcbiIsIi8vIG94bGludC1kaXNhYmxlLW5leHQtbGluZSBkZWZhdWx0LXBhcmFtLWxhc3RcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHRocm90dGxlKGZuLCBsaW1pdCA9IDI1MCwgdHJhaWxpbmcpIHtcbiAgbGV0IHRpbWVyID0gbnVsbCxcbiAgICBsYXN0VGhpcyxcbiAgICBsYXN0QXJncyA9IG51bGwsXG4gICAgcmVzdWx0XG5cbiAgZnVuY3Rpb24gcnVuKCkge1xuICAgIGNvbnN0IGNvbnRleHQgPSBsYXN0VGhpc1xuICAgIGNvbnN0IGFyZ3MgPSBsYXN0QXJnc1xuXG4gICAgbGFzdFRoaXMgPSB2b2lkIDBcbiAgICBsYXN0QXJncyA9IG51bGxcblxuICAgIHJlc3VsdCA9IGZuLmFwcGx5KGNvbnRleHQsIGFyZ3MpXG4gIH1cblxuICBmdW5jdGlvbiBjbGVhclRpbWVyKCkge1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkge1xuICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKVxuICAgICAgdGltZXIgPSBudWxsXG4gICAgfVxuICB9XG5cbiAgLy8gdGhlIHRyYWlsaW5nIHJ1biBjb3VudHMgYXMgYSBydW4gb2YgaXRzIG93bjogYSBuZXcgd2luZG93IG9wZW5zXG4gIC8vIChiZWZvcmUgZm4gcnVucywgc28gYSBjYWxsIG1hZGUgZnJvbSB3aXRoaW4gZm4gbGFuZHMgaW4gaXQpXG4gIGZ1bmN0aW9uIHJ1blRyYWlsaW5nKCkge1xuICAgIHRpbWVyID0gc2V0VGltZW91dChvblRpbWVvdXQsIGxpbWl0KVxuICAgIHJ1bigpXG4gIH1cblxuICBmdW5jdGlvbiBvblRpbWVvdXQoKSB7XG4gICAgdGltZXIgPSBudWxsXG5cbiAgICBpZiAobGFzdEFyZ3MgIT09IG51bGwpIHtcbiAgICAgIHJ1blRyYWlsaW5nKClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiB0aHJvdHRsZWQoLi4uYXJncykge1xuICAgIGlmICh0aW1lciA9PT0gbnVsbCkge1xuICAgICAgdGltZXIgPSBzZXRUaW1lb3V0KG9uVGltZW91dCwgbGltaXQpXG4gICAgICByZXN1bHQgPSBmbi5hcHBseSh0aGlzLCBhcmdzKVxuICAgIH0gZWxzZSBpZiAodHJhaWxpbmcpIHtcbiAgICAgIC8vIG94bGludC1kaXNhYmxlLW5leHQtbGluZSB1bmljb3JuL25vLXRoaXMtYXNzaWdubWVudFxuICAgICAgbGFzdFRoaXMgPSB0aGlzXG4gICAgICBsYXN0QXJncyA9IGFyZ3NcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzdWx0XG4gIH1cblxuICB0aHJvdHRsZWQuY2FuY2VsID0gKCkgPT4ge1xuICAgIGNsZWFyVGltZXIoKVxuICAgIGxhc3RUaGlzID0gdm9pZCAwXG4gICAgbGFzdEFyZ3MgPSBudWxsXG4gIH1cblxuICB0aHJvdHRsZWQuZmx1c2ggPSAoKSA9PiB7XG4gICAgaWYgKGxhc3RBcmdzICE9PSBudWxsKSB7XG4gICAgICBjbGVhclRpbWVyKClcbiAgICAgIHJ1blRyYWlsaW5nKClcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdGhyb3R0bGVkXG59XG4iLCJjb25zdCByZVJHQkEgPSAvXnJnYihhKT9cXCgoXFxkezEsM30pLChcXGR7MSwzfSksKFxcZHsxLDN9KSw/KFswMV0/XFwuP1xcZCo/KT9cXCkkL1xuXG5leHBvcnQgZnVuY3Rpb24gcmdiVG9IZXgoeyByLCBnLCBiLCBhIH0pIHtcbiAgY29uc3QgYWxwaGEgPSBhICE9PSB2b2lkIDBcblxuICByID0gTWF0aC5yb3VuZChyKVxuICBnID0gTWF0aC5yb3VuZChnKVxuICBiID0gTWF0aC5yb3VuZChiKVxuXG4gIGlmIChyID4gMjU1IHx8IGcgPiAyNTUgfHwgYiA+IDI1NSB8fCAoYWxwaGEgJiYgYSA+IDEwMCkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKFxuICAgICAgJ0V4cGVjdGVkIDMgbnVtYmVycyBiZWxvdyAyNTYgKGFuZCBvcHRpb25hbGx5IG9uZSBiZWxvdyAxMDApJ1xuICAgIClcbiAgfVxuXG4gIGEgPSBhbHBoYVxuICAgID8gKE1hdGgucm91bmQoKDI1NSAqIGEpIC8gMTAwKSB8ICgxIDw8IDgpKS50b1N0cmluZygxNikuc2xpY2UoMSlcbiAgICA6ICcnXG5cbiAgcmV0dXJuICcjJyArIChiIHwgKGcgPDwgOCkgfCAociA8PCAxNikgfCAoMSA8PCAyNCkpLnRvU3RyaW5nKDE2KS5zbGljZSgxKSArIGFcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJnYlRvVGV4dCh7IHIsIGcsIGIsIGEgfSkge1xuICAvLyBhIGZyYWN0aW9uYWwgcGVyY2VudCBkaXZpZGVkIGJ5IDEwMCBwaWNrcyB1cCBmbG9hdCBub2lzZSAoMC43IC0+IDAuMDA2OTk54oCmKVxuICByZXR1cm4gYHJnYiR7YSAhPT0gdm9pZCAwID8gJ2EnIDogJyd9KCR7cn0sJHtnfSwke2J9JHthICE9PSB2b2lkIDAgPyAnLCcgKyBOdW1iZXIoKGEgLyAxMDApLnRvRml4ZWQoMTApKSA6ICcnfSlgXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoZXhUb1JnYihoZXgpIHtcbiAgaWYgKHR5cGVvZiBoZXggIT09ICdzdHJpbmcnKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcnKVxuICB9XG5cbiAgaWYgKGhleC5jb2RlUG9pbnRBdCgwKSA9PT0gMzUpIGhleCA9IGhleC5zbGljZSgxKSAvLyAjXG5cbiAgaWYgKGhleC5sZW5ndGggPT09IDMpIHtcbiAgICBoZXggPSBoZXhbMF0gKyBoZXhbMF0gKyBoZXhbMV0gKyBoZXhbMV0gKyBoZXhbMl0gKyBoZXhbMl1cbiAgfSBlbHNlIGlmIChoZXgubGVuZ3RoID09PSA0KSB7XG4gICAgaGV4ID0gaGV4WzBdICsgaGV4WzBdICsgaGV4WzFdICsgaGV4WzFdICsgaGV4WzJdICsgaGV4WzJdICsgaGV4WzNdICsgaGV4WzNdXG4gIH1cblxuICBjb25zdCBudW0gPSBOdW1iZXIucGFyc2VJbnQoaGV4LCAxNilcblxuICByZXR1cm4gaGV4Lmxlbmd0aCA+IDZcbiAgICA/IHtcbiAgICAgICAgcjogKG51bSA+PiAyNCkgJiAyNTUsXG4gICAgICAgIGc6IChudW0gPj4gMTYpICYgMjU1LFxuICAgICAgICBiOiAobnVtID4+IDgpICYgMjU1LFxuICAgICAgICAvLyBvbmUgZGVjaW1hbCBvZiBwZXJjZW50IGxldHMgZXZlcnkgYnl0ZSBzdXJ2aXZlIHJnYlRvSGV4KClcbiAgICAgICAgYTogTWF0aC5yb3VuZCgoKG51bSAmIDI1NSkgLyAyLjU1KSAqIDEwKSAvIDEwXG4gICAgICB9XG4gICAgOiB7IHI6IG51bSA+PiAxNiwgZzogKG51bSA+PiA4KSAmIDI1NSwgYjogbnVtICYgMjU1IH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhzdlRvUmdiKHsgaCwgcywgdiwgYSB9KSB7XG4gIGxldCByLCBnLCBiXG4gIHMgPSBzIC8gMTAwXG4gIHYgPSB2IC8gMTAwXG5cbiAgaCA9IGggLyAzNjBcbiAgY29uc3QgaSA9IE1hdGguZmxvb3IoaCAqIDYpLFxuICAgIGYgPSBoICogNiAtIGksXG4gICAgcCA9IHYgKiAoMSAtIHMpLFxuICAgIHEgPSB2ICogKDEgLSBmICogcyksXG4gICAgdCA9IHYgKiAoMSAtICgxIC0gZikgKiBzKVxuXG4gIHN3aXRjaCAoaSAlIDYpIHtcbiAgICBjYXNlIDA6IHtcbiAgICAgIHIgPSB2XG4gICAgICBnID0gdFxuICAgICAgYiA9IHBcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGNhc2UgMToge1xuICAgICAgciA9IHFcbiAgICAgIGcgPSB2XG4gICAgICBiID0gcFxuICAgICAgYnJlYWtcbiAgICB9XG4gICAgY2FzZSAyOiB7XG4gICAgICByID0gcFxuICAgICAgZyA9IHZcbiAgICAgIGIgPSB0XG4gICAgICBicmVha1xuICAgIH1cbiAgICBjYXNlIDM6IHtcbiAgICAgIHIgPSBwXG4gICAgICBnID0gcVxuICAgICAgYiA9IHZcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGNhc2UgNDoge1xuICAgICAgciA9IHRcbiAgICAgIGcgPSBwXG4gICAgICBiID0gdlxuICAgICAgYnJlYWtcbiAgICB9XG4gICAgY2FzZSA1OiB7XG4gICAgICByID0gdlxuICAgICAgZyA9IHBcbiAgICAgIGIgPSBxXG4gICAgICBicmVha1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcjogTWF0aC5yb3VuZChyICogMjU1KSxcbiAgICBnOiBNYXRoLnJvdW5kKGcgKiAyNTUpLFxuICAgIGI6IE1hdGgucm91bmQoYiAqIDI1NSksXG4gICAgYVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZ2JUb0hzdih7IHIsIGcsIGIsIGEgfSkge1xuICBjb25zdCBtYXggPSBNYXRoLm1heChyLCBnLCBiKSxcbiAgICBtaW4gPSBNYXRoLm1pbihyLCBnLCBiKSxcbiAgICBkID0gbWF4IC0gbWluLFxuICAgIHMgPSBtYXggPT09IDAgPyAwIDogZCAvIG1heCxcbiAgICB2ID0gbWF4IC8gMjU1XG4gIGxldCBoXG5cbiAgc3dpdGNoIChtYXgpIHtcbiAgICBjYXNlIG1pbjoge1xuICAgICAgaCA9IDBcbiAgICAgIGJyZWFrXG4gICAgfVxuICAgIGNhc2Ugcjoge1xuICAgICAgaCA9IGcgLSBiICsgZCAqIChnIDwgYiA/IDYgOiAwKVxuICAgICAgaCAvPSA2ICogZFxuICAgICAgYnJlYWtcbiAgICB9XG4gICAgY2FzZSBnOiB7XG4gICAgICBoID0gYiAtIHIgKyBkICogMlxuICAgICAgaCAvPSA2ICogZFxuICAgICAgYnJlYWtcbiAgICB9XG4gICAgY2FzZSBiOiB7XG4gICAgICBoID0gciAtIGcgKyBkICogNFxuICAgICAgaCAvPSA2ICogZFxuICAgICAgYnJlYWtcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGg6IE1hdGgucm91bmQoaCAqIDM2MCksXG4gICAgczogTWF0aC5yb3VuZChzICogMTAwKSxcbiAgICB2OiBNYXRoLnJvdW5kKHYgKiAxMDApLFxuICAgIGFcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdGV4dFRvUmdiKHN0cikge1xuICBpZiAodHlwZW9mIHN0ciAhPT0gJ3N0cmluZycpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZycpXG4gIH1cblxuICBjb25zdCBjb2xvciA9IHN0ci5yZXBsYWNlQWxsKCcgJywgJycpXG4gIGNvbnN0IG0gPSByZVJHQkEuZXhlYyhjb2xvcilcbiAgaWYgKG0gPT09IG51bGwpIHJldHVybiBoZXhUb1JnYihjb2xvcilcblxuICBjb25zdCByZ2IgPSB7XG4gICAgcjogTWF0aC5taW4oMjU1LCBNYXRoLm1heCgwLCBOdW1iZXIucGFyc2VJbnQobVsyXSwgMTApKSksXG4gICAgZzogTWF0aC5taW4oMjU1LCBNYXRoLm1heCgwLCBOdW1iZXIucGFyc2VJbnQobVszXSwgMTApKSksXG4gICAgYjogTWF0aC5taW4oMjU1LCBNYXRoLm1heCgwLCBOdW1iZXIucGFyc2VJbnQobVs0XSwgMTApKSlcbiAgfVxuXG4gIGlmIChtWzFdICE9PSB2b2lkIDAgfHwgbVs1XSAhPT0gdm9pZCAwKSB7XG4gICAgY29uc3QgYWxwaGEgPSBOdW1iZXIucGFyc2VGbG9hdChtWzVdKVxuICAgIGNvbnN0IHNhZmVBbHBoYSA9IE51bWJlci5pc0Zpbml0ZShhbHBoYSlcbiAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgYWxwaGEpKVxuICAgICAgOiAxXG4gICAgLy8gdG9GaXhlZCgpIHN0cmlwcyB0aGUgZmxvYXQgbm9pc2Ugb2YgYWxwaGEgKiAxMDAgKDAuMDcgLT4gNy4wMDAwMDAwMDAwMDAwMDEpXG4gICAgcmdiLmEgPSBOdW1iZXIoKHNhZmVBbHBoYSAqIDEwMCkudG9GaXhlZCgxMCkpXG4gIH1cblxuICByZXR1cm4gcmdiXG59XG5cbi8qIHdvcmtzIGFzIGRhcmtlbiBpZiBwZXJjZW50IDwgMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxpZ2h0ZW4oY29sb3IsIHBlcmNlbnQpIHtcbiAgaWYgKHR5cGVvZiBjb2xvciAhPT0gJ3N0cmluZycpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZyBhcyBjb2xvcicpXG4gIH1cbiAgaWYgKHR5cGVvZiBwZXJjZW50ICE9PSAnbnVtYmVyJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgbnVtZXJpYyBwZXJjZW50JylcbiAgfVxuXG4gIGNvbnN0IHJnYiA9IHRleHRUb1JnYihjb2xvciksXG4gICAgdCA9IHBlcmNlbnQgPCAwID8gMCA6IDI1NSxcbiAgICBwID0gTWF0aC5hYnMocGVyY2VudCkgLyAxMDAsXG4gICAgUiA9IHJnYi5yLFxuICAgIEcgPSByZ2IuZyxcbiAgICBCID0gcmdiLmJcblxuICByZXR1cm4gKFxuICAgICcjJyArXG4gICAgKFxuICAgICAgMHgxXzAwXzAwXzAwICtcbiAgICAgIChNYXRoLnJvdW5kKCh0IC0gUikgKiBwKSArIFIpICogMHgxXzAwXzAwICtcbiAgICAgIChNYXRoLnJvdW5kKCh0IC0gRykgKiBwKSArIEcpICogMHgxXzAwICtcbiAgICAgIChNYXRoLnJvdW5kKCh0IC0gQikgKiBwKSArIEIpXG4gICAgKVxuICAgICAgLnRvU3RyaW5nKDE2KVxuICAgICAgLnNsaWNlKDEpXG4gIClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGx1bWlub3NpdHkoY29sb3IpIHtcbiAgaWYgKHR5cGVvZiBjb2xvciAhPT0gJ3N0cmluZycgJiYgKCFjb2xvciB8fCBjb2xvci5yID09PSB2b2lkIDApKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcgb3IgYSB7ciwgZywgYn0gb2JqZWN0IGFzIGNvbG9yJylcbiAgfVxuXG4gIGNvbnN0IHJnYiA9IHR5cGVvZiBjb2xvciA9PT0gJ3N0cmluZycgPyB0ZXh0VG9SZ2IoY29sb3IpIDogY29sb3IsXG4gICAgciA9IHJnYi5yIC8gMjU1LFxuICAgIGcgPSByZ2IuZyAvIDI1NSxcbiAgICBiID0gcmdiLmIgLyAyNTUsXG4gICAgUiA9IHIgPD0gMC4wMzkyOCA/IHIgLyAxMi45MiA6ICgociArIDAuMDU1KSAvIDEuMDU1KSAqKiAyLjQsXG4gICAgRyA9IGcgPD0gMC4wMzkyOCA/IGcgLyAxMi45MiA6ICgoZyArIDAuMDU1KSAvIDEuMDU1KSAqKiAyLjQsXG4gICAgQiA9IGIgPD0gMC4wMzkyOCA/IGIgLyAxMi45MiA6ICgoYiArIDAuMDU1KSAvIDEuMDU1KSAqKiAyLjRcbiAgcmV0dXJuIDAuMjEyNiAqIFIgKyAwLjcxNTIgKiBHICsgMC4wNzIyICogQlxufVxuXG5leHBvcnQgZnVuY3Rpb24gYnJpZ2h0bmVzcyhjb2xvcikge1xuICBpZiAodHlwZW9mIGNvbG9yICE9PSAnc3RyaW5nJyAmJiAoIWNvbG9yIHx8IGNvbG9yLnIgPT09IHZvaWQgMCkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZyBvciBhIHtyLCBnLCBifSBvYmplY3QgYXMgY29sb3InKVxuICB9XG5cbiAgY29uc3QgcmdiID0gdHlwZW9mIGNvbG9yID09PSAnc3RyaW5nJyA/IHRleHRUb1JnYihjb2xvcikgOiBjb2xvclxuXG4gIHJldHVybiAocmdiLnIgKiAyOTkgKyByZ2IuZyAqIDU4NyArIHJnYi5iICogMTE0KSAvIDEwMDBcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJsZW5kKGZnQ29sb3IsIGJnQ29sb3IpIHtcbiAgaWYgKHR5cGVvZiBmZ0NvbG9yICE9PSAnc3RyaW5nJyAmJiAoIWZnQ29sb3IgfHwgZmdDb2xvci5yID09PSB2b2lkIDApKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcbiAgICAgICdFeHBlY3RlZCBhIHN0cmluZyBvciBhIHtyLCBnLCBiWywgYV19IG9iamVjdCBhcyBmZ0NvbG9yJ1xuICAgIClcbiAgfVxuXG4gIGlmICh0eXBlb2YgYmdDb2xvciAhPT0gJ3N0cmluZycgJiYgKCFiZ0NvbG9yIHx8IGJnQ29sb3IuciA9PT0gdm9pZCAwKSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXG4gICAgICAnRXhwZWN0ZWQgYSBzdHJpbmcgb3IgYSB7ciwgZywgYlssIGFdfSBvYmplY3QgYXMgYmdDb2xvcidcbiAgICApXG4gIH1cblxuICBjb25zdCByZ2IxID0gdHlwZW9mIGZnQ29sb3IgPT09ICdzdHJpbmcnID8gdGV4dFRvUmdiKGZnQ29sb3IpIDogZmdDb2xvcixcbiAgICByMSA9IHJnYjEuciAvIDI1NSxcbiAgICBnMSA9IHJnYjEuZyAvIDI1NSxcbiAgICBiMSA9IHJnYjEuYiAvIDI1NSxcbiAgICBhMSA9IHJnYjEuYSAhPT0gdm9pZCAwID8gcmdiMS5hIC8gMTAwIDogMSxcbiAgICByZ2IyID0gdHlwZW9mIGJnQ29sb3IgPT09ICdzdHJpbmcnID8gdGV4dFRvUmdiKGJnQ29sb3IpIDogYmdDb2xvcixcbiAgICByMiA9IHJnYjIuciAvIDI1NSxcbiAgICBnMiA9IHJnYjIuZyAvIDI1NSxcbiAgICBiMiA9IHJnYjIuYiAvIDI1NSxcbiAgICBhMiA9IHJnYjIuYSAhPT0gdm9pZCAwID8gcmdiMi5hIC8gMTAwIDogMSxcbiAgICBhID0gYTEgKyBhMiAqICgxIC0gYTEpLFxuICAgIHIgPSBNYXRoLnJvdW5kKCgocjEgKiBhMSArIHIyICogYTIgKiAoMSAtIGExKSkgLyBhKSAqIDI1NSksXG4gICAgZyA9IE1hdGgucm91bmQoKChnMSAqIGExICsgZzIgKiBhMiAqICgxIC0gYTEpKSAvIGEpICogMjU1KSxcbiAgICBiID0gTWF0aC5yb3VuZCgoKGIxICogYTEgKyBiMiAqIGEyICogKDEgLSBhMSkpIC8gYSkgKiAyNTUpXG5cbiAgY29uc3QgcmV0ID0geyByLCBnLCBiLCBhOiBNYXRoLnJvdW5kKGEgKiAxMDApIH1cbiAgcmV0dXJuIHR5cGVvZiBmZ0NvbG9yID09PSAnc3RyaW5nJyA/IHJnYlRvSGV4KHJldCkgOiByZXRcbn1cblxuLy8gVE9ETyBRdWFzYXIgdjM6IHRyZWF0IGEgY29sb3Igd2l0aG91dCBhbiBhbHBoYSBjaGFubmVsIGFzIG9wYXF1ZVxuLy8gKGFscGhhIDEsIGxpa2UgYmxlbmQoKSBkb2VzKSBpbnN0ZWFkIG9mIHN0YXJ0aW5nIGZyb20gYWxwaGEgMFxuZXhwb3J0IGZ1bmN0aW9uIGNoYW5nZUFscGhhKGNvbG9yLCBvZmZzZXQpIHtcbiAgaWYgKHR5cGVvZiBjb2xvciAhPT0gJ3N0cmluZycpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZyBhcyBjb2xvcicpXG4gIH1cblxuICBpZiAob2Zmc2V0ID09PSB2b2lkIDAgfHwgb2Zmc2V0IDwgLTEgfHwgb2Zmc2V0ID4gMSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIG9mZnNldCB0byBiZSBiZXR3ZWVuIC0xIGFuZCAxJylcbiAgfVxuXG4gIGNvbnN0IHsgciwgZywgYiwgYSB9ID0gdGV4dFRvUmdiKGNvbG9yKVxuICBjb25zdCBhbHBoYSA9IGEgIT09IHZvaWQgMCA/IGEgLyAxMDAgOiAwXG5cbiAgcmV0dXJuIHJnYlRvSGV4KHtcbiAgICByLFxuICAgIGcsXG4gICAgYixcbiAgICBhOiBNYXRoLnJvdW5kKE1hdGgubWluKDEsIE1hdGgubWF4KDAsIGFscGhhICsgb2Zmc2V0KSkgKiAxMDApXG4gIH0pXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRQYWxldHRlQ29sb3IoY29sb3JOYW1lKSB7XG4gIGlmICh0eXBlb2YgY29sb3JOYW1lICE9PSAnc3RyaW5nJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgc3RyaW5nIGFzIGNvbG9yJylcbiAgfVxuXG4gIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcblxuICBlbC5jbGFzc05hbWUgPSBgdGV4dC0ke2NvbG9yTmFtZX0gaW52aXNpYmxlIGZpeGVkIG5vLXBvaW50ZXItZXZlbnRzYFxuICBkb2N1bWVudC5ib2R5LmFwcGVuZChlbClcblxuICBjb25zdCByZXN1bHQgPSBnZXRDb21wdXRlZFN0eWxlKGVsKS5nZXRQcm9wZXJ0eVZhbHVlKCdjb2xvcicpXG5cbiAgZWwucmVtb3ZlKClcblxuICByZXR1cm4gcmdiVG9IZXgodGV4dFRvUmdiKHJlc3VsdCkpXG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgcmdiVG9IZXgsXG4gIGhleFRvUmdiLFxuICBoc3ZUb1JnYixcbiAgcmdiVG9Ic3YsXG4gIHRleHRUb1JnYixcbiAgcmdiVG9UZXh0LFxuICBsaWdodGVuLFxuICBsdW1pbm9zaXR5LFxuICBicmlnaHRuZXNzLFxuICBibGVuZCxcbiAgY2hhbmdlQWxwaGEsXG4gIGdldFBhbGV0dGVDb2xvclxufVxuIiwiaW1wb3J0IHtcbiAgY29tcHV0ZWQsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgaCxcbiAgbmV4dFRpY2ssXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2gsXG4gIHdpdGhEaXJlY3RpdmVzXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFRvdWNoUGFuIGZyb20gJy4uLy4uL2RpcmVjdGl2ZXMvdG91Y2gtcGFuL1RvdWNoUGFuLmpzJ1xuXG5pbXBvcnQgUVNsaWRlciBmcm9tICcuLi9zbGlkZXIvUVNsaWRlci5qcydcbmltcG9ydCBRSWNvbiBmcm9tICcuLi9pY29uL1FJY29uLmpzJ1xuXG5pbXBvcnQgUVRhYnMgZnJvbSAnLi4vdGFicy9RVGFicy5qcydcbmltcG9ydCBRVGFiIGZyb20gJy4uL3RhYnMvUVRhYi5qcydcbmltcG9ydCBRVGFiUGFuZWxzIGZyb20gJy4uL3RhYi1wYW5lbHMvUVRhYlBhbmVscy5qcydcbmltcG9ydCBRVGFiUGFuZWwgZnJvbSAnLi4vdGFiLXBhbmVscy9RVGFiUGFuZWwuanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQgdXNlUmVuZGVyQ2FjaGUgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXJlbmRlci1jYWNoZS91c2UtcmVuZGVyLWNhY2hlLmpzJ1xuaW1wb3J0IHtcbiAgdXNlRm9ybUluamVjdCxcbiAgdXNlRm9ybVByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1mb3JtL3ByaXZhdGUudXNlLWZvcm0uanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IHRlc3RQYXR0ZXJuIH0gZnJvbSAnLi4vLi4vdXRpbHMvcGF0dGVybnMvcGF0dGVybnMuanMnXG5pbXBvcnQgdGhyb3R0bGUgZnJvbSAnLi4vLi4vdXRpbHMvdGhyb3R0bGUvdGhyb3R0bGUuanMnXG5pbXBvcnQgeyBiZXR3ZWVuIH0gZnJvbSAnLi4vLi4vdXRpbHMvZm9ybWF0L2Zvcm1hdC5qcydcbmltcG9ydCB7IHN0b3AsIHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQge1xuICBoZXhUb1JnYixcbiAgaHN2VG9SZ2IsXG4gIGx1bWlub3NpdHksXG4gIHJnYlRvSGV4LFxuICByZ2JUb0hzdixcbiAgcmdiVG9UZXh0LFxuICB0ZXh0VG9SZ2Jcbn0gZnJvbSAnLi4vLi4vdXRpbHMvY29sb3JzL2NvbG9ycy5qcydcblxuY29uc3QgcGFsZXR0ZSA9IFtcbiAgJ3JnYigyNTUsMjA0LDIwNCknLFxuICAncmdiKDI1NSwyMzAsMjA0KScsXG4gICdyZ2IoMjU1LDI1NSwyMDQpJyxcbiAgJ3JnYigyMDQsMjU1LDIwNCknLFxuICAncmdiKDIwNCwyNTUsMjMwKScsXG4gICdyZ2IoMjA0LDI1NSwyNTUpJyxcbiAgJ3JnYigyMDQsMjMwLDI1NSknLFxuICAncmdiKDIwNCwyMDQsMjU1KScsXG4gICdyZ2IoMjMwLDIwNCwyNTUpJyxcbiAgJ3JnYigyNTUsMjA0LDI1NSknLFxuICAncmdiKDI1NSwxNTMsMTUzKScsXG4gICdyZ2IoMjU1LDIwNCwxNTMpJyxcbiAgJ3JnYigyNTUsMjU1LDE1MyknLFxuICAncmdiKDE1MywyNTUsMTUzKScsXG4gICdyZ2IoMTUzLDI1NSwyMDQpJyxcbiAgJ3JnYigxNTMsMjU1LDI1NSknLFxuICAncmdiKDE1MywyMDQsMjU1KScsXG4gICdyZ2IoMTUzLDE1MywyNTUpJyxcbiAgJ3JnYigyMDQsMTUzLDI1NSknLFxuICAncmdiKDI1NSwxNTMsMjU1KScsXG4gICdyZ2IoMjU1LDEwMiwxMDIpJyxcbiAgJ3JnYigyNTUsMTc5LDEwMiknLFxuICAncmdiKDI1NSwyNTUsMTAyKScsXG4gICdyZ2IoMTAyLDI1NSwxMDIpJyxcbiAgJ3JnYigxMDIsMjU1LDE3OSknLFxuICAncmdiKDEwMiwyNTUsMjU1KScsXG4gICdyZ2IoMTAyLDE3OSwyNTUpJyxcbiAgJ3JnYigxMDIsMTAyLDI1NSknLFxuICAncmdiKDE3OSwxMDIsMjU1KScsXG4gICdyZ2IoMjU1LDEwMiwyNTUpJyxcbiAgJ3JnYigyNTUsNTEsNTEpJyxcbiAgJ3JnYigyNTUsMTUzLDUxKScsXG4gICdyZ2IoMjU1LDI1NSw1MSknLFxuICAncmdiKDUxLDI1NSw1MSknLFxuICAncmdiKDUxLDI1NSwxNTMpJyxcbiAgJ3JnYig1MSwyNTUsMjU1KScsXG4gICdyZ2IoNTEsMTUzLDI1NSknLFxuICAncmdiKDUxLDUxLDI1NSknLFxuICAncmdiKDE1Myw1MSwyNTUpJyxcbiAgJ3JnYigyNTUsNTEsMjU1KScsXG4gICdyZ2IoMjU1LDAsMCknLFxuICAncmdiKDI1NSwxMjgsMCknLFxuICAncmdiKDI1NSwyNTUsMCknLFxuICAncmdiKDAsMjU1LDApJyxcbiAgJ3JnYigwLDI1NSwxMjgpJyxcbiAgJ3JnYigwLDI1NSwyNTUpJyxcbiAgJ3JnYigwLDEyOCwyNTUpJyxcbiAgJ3JnYigwLDAsMjU1KScsXG4gICdyZ2IoMTI4LDAsMjU1KScsXG4gICdyZ2IoMjU1LDAsMjU1KScsXG4gICdyZ2IoMjQ1LDAsMCknLFxuICAncmdiKDI0NSwxMjMsMCknLFxuICAncmdiKDI0NSwyNDUsMCknLFxuICAncmdiKDAsMjQ1LDApJyxcbiAgJ3JnYigwLDI0NSwxMjMpJyxcbiAgJ3JnYigwLDI0NSwyNDUpJyxcbiAgJ3JnYigwLDEyMywyNDUpJyxcbiAgJ3JnYigwLDAsMjQ1KScsXG4gICdyZ2IoMTIzLDAsMjQ1KScsXG4gICdyZ2IoMjQ1LDAsMjQ1KScsXG4gICdyZ2IoMjE0LDAsMCknLFxuICAncmdiKDIxNCwxMDgsMCknLFxuICAncmdiKDIxNCwyMTQsMCknLFxuICAncmdiKDAsMjE0LDApJyxcbiAgJ3JnYigwLDIxNCwxMDgpJyxcbiAgJ3JnYigwLDIxNCwyMTQpJyxcbiAgJ3JnYigwLDEwOCwyMTQpJyxcbiAgJ3JnYigwLDAsMjE0KScsXG4gICdyZ2IoMTA4LDAsMjE0KScsXG4gICdyZ2IoMjE0LDAsMjE0KScsXG4gICdyZ2IoMTYzLDAsMCknLFxuICAncmdiKDE2Myw4MiwwKScsXG4gICdyZ2IoMTYzLDE2MywwKScsXG4gICdyZ2IoMCwxNjMsMCknLFxuICAncmdiKDAsMTYzLDgyKScsXG4gICdyZ2IoMCwxNjMsMTYzKScsXG4gICdyZ2IoMCw4MiwxNjMpJyxcbiAgJ3JnYigwLDAsMTYzKScsXG4gICdyZ2IoODIsMCwxNjMpJyxcbiAgJ3JnYigxNjMsMCwxNjMpJyxcbiAgJ3JnYig5MiwwLDApJyxcbiAgJ3JnYig5Miw0NiwwKScsXG4gICdyZ2IoOTIsOTIsMCknLFxuICAncmdiKDAsOTIsMCknLFxuICAncmdiKDAsOTIsNDYpJyxcbiAgJ3JnYigwLDkyLDkyKScsXG4gICdyZ2IoMCw0Niw5MiknLFxuICAncmdiKDAsMCw5MiknLFxuICAncmdiKDQ2LDAsOTIpJyxcbiAgJ3JnYig5MiwwLDkyKScsXG4gICdyZ2IoMjU1LDI1NSwyNTUpJyxcbiAgJ3JnYigyMDUsMjA1LDIwNSknLFxuICAncmdiKDE3OCwxNzgsMTc4KScsXG4gICdyZ2IoMTUzLDE1MywxNTMpJyxcbiAgJ3JnYigxMjcsMTI3LDEyNyknLFxuICAncmdiKDEwMiwxMDIsMTAyKScsXG4gICdyZ2IoNzYsNzYsNzYpJyxcbiAgJ3JnYig1MSw1MSw1MSknLFxuICAncmdiKDI1LDI1LDI1KScsXG4gICdyZ2IoMCwwLDApJ1xuXVxuXG5jb25zdCB0aHVtYlBhdGggPSAnTTUgNSBoMTAgdjEwIGgtMTAgdi0xMCB6J1xuY29uc3QgYWxwaGFUcmFja0ltZyA9XG4gICdkYXRhOmltYWdlL3BuZztiYXNlNjQsaVZCT1J3MEtHZ29BQUFBTlNVaEVVZ0FBQUFnQUFBQUlDQVlBQUFERUQ3NkxBQUFBSDBsRVFWUW9VMk5rWUdBd1prQUZaNUc1alBSUmdPWUVWRGVCM0VCakJRQk9ad1RWdWdJR3lBQUFBQUJKUlU1RXJrSmdnZz09J1xuXG5jb25zdCBudW1lcmljUkUgPSAvXlswLTldKyQvXG5jb25zdCBhbHBoYVJFID0gL15bMC05XSpcXC4/WzAtOV0rJC9cbmNvbnN0IGhleFJFID0gL14jWzAtOUEtRmEtZl0rJC9cbmNvbnN0IHJnYlJFID0gL15yZ2JcXChbMC05XXsxLDN9LFswLTldezEsM30sWzAtOV17MSwzfVxcKSQvXG5jb25zdCByZ2JhUkUgPVxuICAvXnJnYmFcXChbMC05XXsxLDN9LFswLTldezEsM30sWzAtOV17MSwzfSwoMHwwXFwuWzAtOV0rWzEtOV18MFxcLlsxLTldK3wxKVxcKSQvXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FDb2xvcicsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VEYXJrUHJvcHMsXG4gICAgLi4udXNlRm9ybVByb3BzLFxuXG4gICAgbW9kZWxWYWx1ZTogU3RyaW5nLFxuXG4gICAgZGVmYXVsdFZhbHVlOiBTdHJpbmcsXG4gICAgZGVmYXVsdFZpZXc6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdzcGVjdHJ1bScsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gWydzcGVjdHJ1bScsICd0dW5lJywgJ3BhbGV0dGUnXS5pbmNsdWRlcyh2KVxuICAgIH0sXG5cbiAgICBmb3JtYXRNb2RlbDoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ2F1dG8nLFxuICAgICAgdmFsaWRhdG9yOiB2ID0+IFsnYXV0bycsICdoZXgnLCAncmdiJywgJ2hleGEnLCAncmdiYSddLmluY2x1ZGVzKHYpXG4gICAgfSxcblxuICAgIHBhbGV0dGU6IEFycmF5LFxuXG4gICAgbm9IZWFkZXI6IEJvb2xlYW4sXG4gICAgbm9IZWFkZXJUYWJzOiBCb29sZWFuLFxuICAgIG5vRm9vdGVyOiBCb29sZWFuLFxuXG4gICAgc3F1YXJlOiBCb29sZWFuLFxuICAgIGZsYXQ6IEJvb2xlYW4sXG4gICAgYm9yZGVyZWQ6IEJvb2xlYW4sXG5cbiAgICBkaXNhYmxlOiBCb29sZWFuLFxuICAgIHJlYWRvbmx5OiBCb29sZWFuXG4gIH0sXG5cbiAgZW1pdHM6IFsndXBkYXRlOm1vZGVsVmFsdWUnLCAnY2hhbmdlJ10sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG4gICAgY29uc3QgeyBnZXRDYWNoZSB9ID0gdXNlUmVuZGVyQ2FjaGUoKVxuXG4gICAgY29uc3Qgc3BlY3RydW1SZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgZXJyb3JJY29uUmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IHN3YXRjaFJvdmVyUmVmID0gc2hhbGxvd1JlZihudWxsKVxuXG4gICAgLy8gcm92aW5nIHRhYmluZGV4IGZvciB0aGUgcGFsZXR0ZSBzd2F0Y2hlczogdGhlIHN3YXRjaCB0aGF0XG4gICAgLy8gY3VycmVudGx5IG93bnMgdGhlIHBhbGV0dGUncyBzaW5nbGUgVGFiIHN0b3BcbiAgICBjb25zdCBmb2N1c2VkU3dhdGNoID0gcmVmKG51bGwpXG5cbiAgICBjb25zdCBmb3JjZUhleCA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5mb3JtYXRNb2RlbCA9PT0gJ2F1dG8nID8gbnVsbCA6IHByb3BzLmZvcm1hdE1vZGVsLmluY2x1ZGVzKCdoZXgnKVxuICAgIClcblxuICAgIGNvbnN0IGZvcmNlQWxwaGEgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuZm9ybWF0TW9kZWwgPT09ICdhdXRvJyA/IG51bGwgOiBwcm9wcy5mb3JtYXRNb2RlbC5pbmNsdWRlcygnYScpXG4gICAgKVxuXG4gICAgY29uc3QgdG9wVmlldyA9IHJlZihcbiAgICAgIHByb3BzLmZvcm1hdE1vZGVsID09PSAnYXV0bydcbiAgICAgICAgPyBwcm9wcy5tb2RlbFZhbHVlID09PSB2b2lkIDAgfHxcbiAgICAgICAgICBwcm9wcy5tb2RlbFZhbHVlID09PSBudWxsIHx8XG4gICAgICAgICAgcHJvcHMubW9kZWxWYWx1ZSA9PT0gJycgfHxcbiAgICAgICAgICBwcm9wcy5tb2RlbFZhbHVlLnN0YXJ0c1dpdGgoJyMnKVxuICAgICAgICAgID8gJ2hleCdcbiAgICAgICAgICA6ICdyZ2InXG4gICAgICAgIDogcHJvcHMuZm9ybWF0TW9kZWwuc3RhcnRzV2l0aCgnaGV4JylcbiAgICAgICAgICA/ICdoZXgnXG4gICAgICAgICAgOiAncmdiJ1xuICAgIClcblxuICAgIGNvbnN0IHZpZXcgPSByZWYocHJvcHMuZGVmYXVsdFZpZXcpXG4gICAgY29uc3QgbW9kZWwgPSByZWYocGFyc2VNb2RlbChwcm9wcy5tb2RlbFZhbHVlIHx8IHByb3BzLmRlZmF1bHRWYWx1ZSkpXG5cbiAgICBjb25zdCBlZGl0YWJsZSA9IGNvbXB1dGVkKCgpID0+ICFwcm9wcy5kaXNhYmxlICYmICFwcm9wcy5yZWFkb25seSlcblxuICAgIGNvbnN0IGlzSGV4ID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICBwcm9wcy5tb2RlbFZhbHVlID09PSB2b2lkIDAgfHxcbiAgICAgICAgcHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbCB8fFxuICAgICAgICBwcm9wcy5tb2RlbFZhbHVlID09PSAnJyB8fFxuICAgICAgICBwcm9wcy5tb2RlbFZhbHVlLnN0YXJ0c1dpdGgoJyMnKVxuICAgIClcblxuICAgIGNvbnN0IGlzT3V0cHV0SGV4ID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGZvcmNlSGV4LnZhbHVlICE9PSBudWxsID8gZm9yY2VIZXgudmFsdWUgOiBpc0hleC52YWx1ZVxuICAgIClcblxuICAgIGNvbnN0IGZvcm1BdHRycyA9ICgpID0+ICh7XG4gICAgICB0eXBlOiAnaGlkZGVuJyxcbiAgICAgIG5hbWU6IHByb3BzLm5hbWUsXG4gICAgICB2YWx1ZTogbW9kZWwudmFsdWVbaXNPdXRwdXRIZXgudmFsdWUgPyAnaGV4JyA6ICdyZ2InXVxuICAgIH0pXG5cbiAgICBjb25zdCBpbmplY3RGb3JtSW5wdXQgPSB1c2VGb3JtSW5qZWN0KGZvcm1BdHRycylcblxuICAgIGNvbnN0IGhhc0FscGhhID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGZvcmNlQWxwaGEudmFsdWUgIT09IG51bGwgPyBmb3JjZUFscGhhLnZhbHVlIDogbW9kZWwudmFsdWUuYSAhPT0gdm9pZCAwXG4gICAgKVxuXG4gICAgY29uc3QgY3VycmVudEJnQ29sb3IgPSBjb21wdXRlZCgoKSA9PiAoe1xuICAgICAgYmFja2dyb3VuZENvbG9yOiBtb2RlbC52YWx1ZS5yZ2IgfHwgJyMwMDAnXG4gICAgfSkpXG5cbiAgICBjb25zdCBoZWFkZXJDbGFzcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGxpZ2h0ID1cbiAgICAgICAgbW9kZWwudmFsdWUuYSAhPT0gdm9pZCAwICYmIG1vZGVsLnZhbHVlLmEgPCA2NVxuICAgICAgICAgID8gdHJ1ZVxuICAgICAgICAgIDogbHVtaW5vc2l0eShtb2RlbC52YWx1ZSkgPiAwLjRcblxuICAgICAgcmV0dXJuIChcbiAgICAgICAgJ3EtY29sb3ItcGlja2VyX19oZWFkZXItY29udGVudCcgK1xuICAgICAgICBgIHEtY29sb3ItcGlja2VyX19oZWFkZXItY29udGVudC0tJHtsaWdodCA/ICdsaWdodCcgOiAnZGFyayd9YFxuICAgICAgKVxuICAgIH0pXG5cbiAgICBjb25zdCBzcGVjdHJ1bVN0eWxlID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIGJhY2tncm91bmQ6IGBoc2woJHttb2RlbC52YWx1ZS5ofSwxMDAlLDUwJSlgXG4gICAgfSkpXG5cbiAgICBjb25zdCBzcGVjdHJ1bVBvaW50ZXJTdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICB0b3A6IGAkezEwMCAtIG1vZGVsLnZhbHVlLnZ9JWAsXG4gICAgICBbJHEubGFuZy5ydGwgPyAncmlnaHQnIDogJ2xlZnQnXTogYCR7bW9kZWwudmFsdWUuc30lYFxuICAgIH0pKVxuXG4gICAgY29uc3QgY29tcHV0ZWRQYWxldHRlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLnBhbGV0dGUgIT09IHZvaWQgMCAmJiBwcm9wcy5wYWxldHRlLmxlbmd0aCAhPT0gMFxuICAgICAgICA/IHByb3BzLnBhbGV0dGVcbiAgICAgICAgOiBwYWxldHRlXG4gICAgKVxuXG4gICAgY29uc3QgcGFsZXR0ZVJnYiA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBjb21wdXRlZFBhbGV0dGUudmFsdWUubWFwKGNvbG9yID0+XG4gICAgICAgIHR5cGVvZiBjb2xvciA9PT0gJ3N0cmluZycgJiZcbiAgICAgICAgdGVzdFBhdHRlcm4uYW55Q29sb3IoY29sb3IucmVwbGFjZUFsbCgnICcsICcnKSlcbiAgICAgICAgICA/IHRleHRUb1JnYihjb2xvcilcbiAgICAgICAgICA6IG51bGxcbiAgICAgIClcbiAgICApXG5cbiAgICAvLyBhbHBoYSBpcyBpZ25vcmVkOiBwaWNraW5nIGEgc3dhdGNoIHdpdGhvdXQgb25lIGtlZXBzIHRoZSBtb2RlbCdzXG4gICAgZnVuY3Rpb24gaXNNb2RlbENvbG9yKHJnYikge1xuICAgICAgcmV0dXJuIChcbiAgICAgICAgcmdiICE9PSBudWxsICYmXG4gICAgICAgIG1vZGVsLnZhbHVlLmhleCAhPT0gdm9pZCAwICYmXG4gICAgICAgIHJnYi5yID09PSBtb2RlbC52YWx1ZS5yICYmXG4gICAgICAgIHJnYi5nID09PSBtb2RlbC52YWx1ZS5nICYmXG4gICAgICAgIHJnYi5iID09PSBtb2RlbC52YWx1ZS5iXG4gICAgICApXG4gICAgfVxuXG4gICAgY29uc3Qgc2VsZWN0ZWRTd2F0Y2ggPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcGFsZXR0ZVJnYi52YWx1ZS5maW5kSW5kZXgoaXNNb2RlbENvbG9yKVxuICAgIClcblxuICAgIGNvbnN0IHN3YXRjaFJvdmVyID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKFxuICAgICAgICBmb2N1c2VkU3dhdGNoLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAgIGZvY3VzZWRTd2F0Y2gudmFsdWUgPCBjb21wdXRlZFBhbGV0dGUudmFsdWUubGVuZ3RoXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIGZvY3VzZWRTd2F0Y2gudmFsdWVcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGVjdGVkU3dhdGNoLnZhbHVlICE9PSAtMSA/IHNlbGVjdGVkU3dhdGNoLnZhbHVlIDogMFxuICAgIH0pXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1jb2xvci1waWNrZXInICtcbiAgICAgICAgKHByb3BzLmJvcmRlcmVkID8gJyBxLWNvbG9yLXBpY2tlci0tYm9yZGVyZWQnIDogJycpICtcbiAgICAgICAgKHByb3BzLnNxdWFyZSA/ICcgcS1jb2xvci1waWNrZXItLXNxdWFyZSBuby1ib3JkZXItcmFkaXVzJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5mbGF0ID8gJyBxLWNvbG9yLXBpY2tlci0tZmxhdCBuby1zaGFkb3cnIDogJycpICtcbiAgICAgICAgKHByb3BzLmRpc2FibGUgPyAnIGRpc2FibGVkJyA6ICcnKSArXG4gICAgICAgIChpc0RhcmsoKSA/ICcgcS1jb2xvci1waWNrZXItLWRhcmsgcS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IGF0dHJpYnV0ZXMgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuZGlzYWJsZSA/IHsgJ2FyaWEtZGlzYWJsZWQnOiAndHJ1ZScgfSA6IHt9XG4gICAgKVxuXG4gICAgLy8gdGhlIHNwZWN0cnVtIGlzIGEgV0FJLUFSSUEgc2xpZGVyIG92ZXIgdHdvIGF4ZXM6IGFyaWEtdmFsdWVub3dcbiAgICAvLyBjYXJyaWVzIHRoZSBzYXR1cmF0aW9uLCBhcmlhLXZhbHVldGV4dCBzcGVsbHMgb3V0IGJvdGhcbiAgICBjb25zdCBzcGVjdHJ1bUF0dHJzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgYWNjID0ge1xuICAgICAgICByb2xlOiAnc2xpZGVyJyxcbiAgICAgICAgdGFiaW5kZXg6IGVkaXRhYmxlLnZhbHVlID8gMCA6IC0xLFxuICAgICAgICAnYXJpYS1sYWJlbCc6ICRxLmxhbmcuY29sb3JQaWNrZXI/LnNwZWN0cnVtLFxuICAgICAgICAnYXJpYS12YWx1ZW1pbic6IDAsXG4gICAgICAgICdhcmlhLXZhbHVlbWF4JzogMTAwLFxuICAgICAgICAnYXJpYS12YWx1ZW5vdyc6IG1vZGVsLnZhbHVlLnMsXG4gICAgICAgICdhcmlhLXZhbHVldGV4dCc6XG4gICAgICAgICAgbW9kZWwudmFsdWUuaGV4ID09PSB2b2lkIDBcbiAgICAgICAgICAgID8gJHEubGFuZy5sYWJlbC5ub1ZhbHVlXG4gICAgICAgICAgICA6IGdldFNwZWN0cnVtVmFsdWVUZXh0KClcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLmRpc2FibGUpIHtcbiAgICAgICAgYWNjWydhcmlhLWRpc2FibGVkJ10gPSAndHJ1ZSdcbiAgICAgIH0gZWxzZSBpZiAocHJvcHMucmVhZG9ubHkpIHtcbiAgICAgICAgYWNjWydhcmlhLXJlYWRvbmx5J10gPSAndHJ1ZSdcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGFjY1xuICAgIH0pXG5cbiAgICBjb25zdCBzcGVjdHJ1bURpcmVjdGl2ZSA9IGNvbXB1dGVkKCgpID0+IFtcbiAgICAgIFtcbiAgICAgICAgVG91Y2hQYW4sXG4gICAgICAgIC8vIFRvdWNoUGFuIG9ubHkgYWNxdWlyZXMgZ2VzdHVyZXMgd2hpbGUgaXRzIHZhbHVlIGlzIGEgZnVuY3Rpb247XG4gICAgICAgIC8vIGRldGFjaGluZyB0aGUgZGlyZWN0aXZlIGluc3RlYWQgd291bGQgcmUtY3JlYXRlIHRoZSBzcGVjdHJ1bVxuICAgICAgICAvLyBtYXJrdXAgb24gZXZlcnkgZGlzYWJsZS9yZWFkb25seSB0b2dnbGVcbiAgICAgICAgZWRpdGFibGUudmFsdWUgPyBvblNwZWN0cnVtUGFuIDogdm9pZCAwLFxuICAgICAgICB2b2lkIDAsXG4gICAgICAgIHsgcHJldmVudDogdHJ1ZSwgc3RvcDogdHJ1ZSwgbW91c2U6IHRydWUgfVxuICAgICAgXVxuICAgIF0pXG5cbiAgICAvLyBhbiBlY2hvIG9mIHRoZSBlbWl0dGVkIHZhbHVlIG11c3Qgbm90IHJlYnVpbGQgdGhlIG1vZGVsIChpdCB3b3VsZFxuICAgIC8vIGRyb3AgdGhlIGh1ZSBvZiBhIGdyZXkgYW5kIHRoZSBhbHBoYSBkZWNpbWFscyB0aGUgaGV4IGJ5dGUgcm91bmRlZFxuICAgIC8vIGF3YXkpLCBzbyBjb21wYXJlIHRoZSBmb3JtYXQgYmVpbmcgZW1pdHRlZCByYXRoZXIgdGhhbiB0aGUgaGV4IGFsb25lXG4gICAgZnVuY3Rpb24gaXNNb2RlbEVjaG8obG9jYWxNb2RlbCkge1xuICAgICAgY29uc3Qga2V5ID0gaXNPdXRwdXRIZXgudmFsdWUgPyAnaGV4JyA6ICdyZ2InXG4gICAgICByZXR1cm4gbG9jYWxNb2RlbFtrZXldID09PSBtb2RlbC52YWx1ZVtrZXldXG4gICAgfVxuXG4gICAgd2F0Y2goXG4gICAgICAoKSA9PiBwcm9wcy5tb2RlbFZhbHVlLFxuICAgICAgdiA9PiB7XG4gICAgICAgIGNvbnN0IGxvY2FsTW9kZWwgPSBwYXJzZU1vZGVsKHYgfHwgcHJvcHMuZGVmYXVsdFZhbHVlKVxuICAgICAgICBpZiAoIWlzTW9kZWxFY2hvKGxvY2FsTW9kZWwpKSB7XG4gICAgICAgICAgbW9kZWwudmFsdWUgPSBsb2NhbE1vZGVsXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICApXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLmRlZmF1bHRWYWx1ZSxcbiAgICAgIHYgPT4ge1xuICAgICAgICBpZiAoIXByb3BzLm1vZGVsVmFsdWUgJiYgdikge1xuICAgICAgICAgIGNvbnN0IGxvY2FsTW9kZWwgPSBwYXJzZU1vZGVsKHYpXG4gICAgICAgICAgaWYgKCFpc01vZGVsRWNobyhsb2NhbE1vZGVsKSkge1xuICAgICAgICAgICAgbW9kZWwudmFsdWUgPSBsb2NhbE1vZGVsXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgKVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpIHtcbiAgICAgIC8vIHVwZGF0ZSBpbnRlcm5hbGx5XG4gICAgICBtb2RlbC52YWx1ZS5oZXggPSByZ2JUb0hleChyZ2IpXG4gICAgICBtb2RlbC52YWx1ZS5yZ2IgPSByZ2JUb1RleHQocmdiKVxuICAgICAgbW9kZWwudmFsdWUuciA9IHJnYi5yXG4gICAgICBtb2RlbC52YWx1ZS5nID0gcmdiLmdcbiAgICAgIG1vZGVsLnZhbHVlLmIgPSByZ2IuYlxuICAgICAgbW9kZWwudmFsdWUuYSA9IHJnYi5hXG5cbiAgICAgIGNvbnN0IHZhbHVlID0gbW9kZWwudmFsdWVbaXNPdXRwdXRIZXgudmFsdWUgPyAnaGV4JyA6ICdyZ2InXVxuXG4gICAgICAvLyBlbWl0IG5ldyB2YWx1ZVxuICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCB2YWx1ZSlcbiAgICAgIGlmIChjaGFuZ2UpIGVtaXQoJ2NoYW5nZScsIHZhbHVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHBhcnNlTW9kZWwodikge1xuICAgICAgY29uc3QgYWxwaGEgPVxuICAgICAgICBmb3JjZUFscGhhLnZhbHVlICE9PSB2b2lkIDBcbiAgICAgICAgICA/IGZvcmNlQWxwaGEudmFsdWVcbiAgICAgICAgICA6IHByb3BzLmZvcm1hdE1vZGVsID09PSAnYXV0bydcbiAgICAgICAgICAgID8gbnVsbFxuICAgICAgICAgICAgOiBwcm9wcy5mb3JtYXRNb2RlbC5pbmNsdWRlcygnYScpXG5cbiAgICAgIGlmIChcbiAgICAgICAgdHlwZW9mIHYgIT09ICdzdHJpbmcnIHx8XG4gICAgICAgIHYubGVuZ3RoID09PSAwIHx8XG4gICAgICAgICF0ZXN0UGF0dGVybi5hbnlDb2xvcih2LnJlcGxhY2VBbGwoJyAnLCAnJykpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBoOiAwLFxuICAgICAgICAgIHM6IDAsXG4gICAgICAgICAgdjogMCxcbiAgICAgICAgICByOiAwLFxuICAgICAgICAgIGc6IDAsXG4gICAgICAgICAgYjogMCxcbiAgICAgICAgICBhOiBhbHBoYSA/IDEwMCA6IHZvaWQgMCxcbiAgICAgICAgICBoZXg6IHZvaWQgMCxcbiAgICAgICAgICByZ2I6IHZvaWQgMFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxvY2FsTW9kZWwgPSB0ZXh0VG9SZ2IodilcblxuICAgICAgaWYgKGFscGhhICYmIGxvY2FsTW9kZWwuYSA9PT0gdm9pZCAwKSB7XG4gICAgICAgIGxvY2FsTW9kZWwuYSA9IDEwMFxuICAgICAgfVxuXG4gICAgICBsb2NhbE1vZGVsLmhleCA9IHJnYlRvSGV4KGxvY2FsTW9kZWwpXG4gICAgICBsb2NhbE1vZGVsLnJnYiA9IHJnYlRvVGV4dChsb2NhbE1vZGVsKVxuXG4gICAgICByZXR1cm4gT2JqZWN0LmFzc2lnbihsb2NhbE1vZGVsLCByZ2JUb0hzdihsb2NhbE1vZGVsKSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjaGFuZ2VTcGVjdHJ1bShsZWZ0LCB0b3AsIGNoYW5nZSkge1xuICAgICAgY29uc3QgcGFuZWwgPSBzcGVjdHJ1bVJlZi52YWx1ZVxuICAgICAgaWYgKHBhbmVsID09PSBudWxsKSByZXR1cm5cblxuICAgICAgY29uc3Qgd2lkdGggPSBwYW5lbC5jbGllbnRXaWR0aCxcbiAgICAgICAgaGVpZ2h0ID0gcGFuZWwuY2xpZW50SGVpZ2h0LFxuICAgICAgICByZWN0ID0gcGFuZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcblxuICAgICAgbGV0IHggPSBNYXRoLm1pbih3aWR0aCwgTWF0aC5tYXgoMCwgbGVmdCAtIHJlY3QubGVmdCkpXG4gICAgICBpZiAoJHEubGFuZy5ydGwpIHggPSB3aWR0aCAtIHhcblxuICAgICAgY29uc3QgeSA9IE1hdGgubWluKGhlaWdodCwgTWF0aC5tYXgoMCwgdG9wIC0gcmVjdC50b3ApKVxuXG4gICAgICBzZXRTcGVjdHJ1bShcbiAgICAgICAgTWF0aC5yb3VuZCgoMTAwICogeCkgLyB3aWR0aCksXG4gICAgICAgIE1hdGgucm91bmQoMTAwICogTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgLSh5IC8gaGVpZ2h0KSArIDEpKSksXG4gICAgICAgIGNoYW5nZVxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNldFNwZWN0cnVtKHMsIHYsIGNoYW5nZSkge1xuICAgICAgY29uc3QgcmdiID0gaHN2VG9SZ2Ioe1xuICAgICAgICBoOiBtb2RlbC52YWx1ZS5oLFxuICAgICAgICBzLFxuICAgICAgICB2LFxuICAgICAgICBhOiBoYXNBbHBoYS52YWx1ZSA/IG1vZGVsLnZhbHVlLmEgOiB2b2lkIDBcbiAgICAgIH0pXG5cbiAgICAgIG1vZGVsLnZhbHVlLnMgPSBzXG4gICAgICBtb2RlbC52YWx1ZS52ID0gdlxuICAgICAgdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0U3BlY3RydW1WYWx1ZVRleHQoKSB7XG4gICAgICBjb25zdCBsYW5nID0gJHEubGFuZy5jb2xvclBpY2tlclxuICAgICAgY29uc3QgZm10ID0gJHEubGFuZy5mb3JtYXROdW1iZXJcbiAgICAgIGNvbnN0IHMgPSBTdHJpbmcobW9kZWwudmFsdWUucylcbiAgICAgIGNvbnN0IHYgPSBTdHJpbmcobW9kZWwudmFsdWUudilcbiAgICAgIGNvbnN0IHNUZXh0ID0gKGZtdD8uKHMpID8/IHMpICsgJyUnXG4gICAgICBjb25zdCB2VGV4dCA9IChmbXQ/Lih2KSA/PyB2KSArICclJ1xuXG4gICAgICAvLyBhIGxhbmd1YWdlIHBhY2sgcHJlZGF0aW5nIHRoZSBheGlzIGxhYmVscyBzdGlsbCBnZXRzIHRoZSBudW1iZXJzXG4gICAgICByZXR1cm4gbGFuZz8uc2F0dXJhdGlvbiAhPT0gdm9pZCAwICYmIGxhbmcuYnJpZ2h0bmVzcyAhPT0gdm9pZCAwXG4gICAgICAgID8gYCR7bGFuZy5zYXR1cmF0aW9ufSAke3NUZXh0fSwgJHtsYW5nLmJyaWdodG5lc3N9ICR7dlRleHR9YFxuICAgICAgICA6IGAke3NUZXh0fSwgJHt2VGV4dH1gXG4gICAgfVxuXG4gICAgLy8ga2V5Ym9hcmQgZWRpdHMgc3RlcCB0aGUgc3BlY3RydW0gaW4gcGxhY2U7IGxpa2UgUVNsaWRlciwgXCJjaGFuZ2VcIlxuICAgIC8vIGZpcmVzIG9uY2Ugb24ga2V5dXAgc28ga2V5IHJlcGVhdCBkb2VzIG5vdCBmbG9vZCBpdFxuICAgIGxldCBzcGVjdHJ1bUtleVBlbmRpbmcgPSBmYWxzZVxuXG4gICAgZnVuY3Rpb24gb25TcGVjdHJ1bUtleWRvd24oZSkge1xuICAgICAgY29uc3QgeyBrZXlDb2RlIH0gPSBlXG5cbiAgICAgIGlmIChrZXlDb2RlIDwgMzMgfHwga2V5Q29kZSA+IDQwKSByZXR1cm5cblxuICAgICAgc3RvcEFuZFByZXZlbnQoZSlcblxuICAgICAgbGV0IHsgcywgdiB9ID0gbW9kZWwudmFsdWVcbiAgICAgIGNvbnN0IHN0ZXAgPSBlLnNoaWZ0S2V5ID8gMTAgOiAxXG5cbiAgICAgIGlmIChrZXlDb2RlID09PSAzNiAvKiBIb21lICovKSB7XG4gICAgICAgIHMgPSAwXG4gICAgICB9IGVsc2UgaWYgKGtleUNvZGUgPT09IDM1IC8qIEVuZCAqLykge1xuICAgICAgICBzID0gMTAwXG4gICAgICB9IGVsc2UgaWYgKGtleUNvZGUgPT09IDMzIC8qIFBhZ2VVcCAqLykge1xuICAgICAgICB2ICs9IDEwXG4gICAgICB9IGVsc2UgaWYgKGtleUNvZGUgPT09IDM0IC8qIFBhZ2VEb3duICovKSB7XG4gICAgICAgIHYgLT0gMTBcbiAgICAgIH0gZWxzZSBpZiAoa2V5Q29kZSA9PT0gMzggLyogVXAgKi8pIHtcbiAgICAgICAgdiArPSBzdGVwXG4gICAgICB9IGVsc2UgaWYgKGtleUNvZGUgPT09IDQwIC8qIERvd24gKi8pIHtcbiAgICAgICAgdiAtPSBzdGVwXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBMZWZ0L1JpZ2h0IGZvbGxvdyB0aGUgdmlzdWFsIGRpcmVjdGlvbiwgbGlrZSBRU2xpZGVyIGRvZXNcbiAgICAgICAgcyArPSAoa2V5Q29kZSA9PT0gMzkgPyAxIDogLTEpICogKCRxLmxhbmcucnRsID09PSB0cnVlID8gLTEgOiAxKSAqIHN0ZXBcbiAgICAgIH1cblxuICAgICAgcyA9IGJldHdlZW4ocywgMCwgMTAwKVxuICAgICAgdiA9IGJldHdlZW4odiwgMCwgMTAwKVxuXG4gICAgICBpZiAocyA9PT0gbW9kZWwudmFsdWUucyAmJiB2ID09PSBtb2RlbC52YWx1ZS52KSByZXR1cm5cblxuICAgICAgc3BlY3RydW1LZXlQZW5kaW5nID0gdHJ1ZVxuICAgICAgc2V0U3BlY3RydW0ocywgdilcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblNwZWN0cnVtS2V5dXAoZSkge1xuICAgICAgaWYgKHNwZWN0cnVtS2V5UGVuZGluZyAmJiBlLmtleUNvZGUgPj0gMzMgJiYgZS5rZXlDb2RlIDw9IDQwKSB7XG4gICAgICAgIHNwZWN0cnVtS2V5UGVuZGluZyA9IGZhbHNlXG4gICAgICAgIGVtaXQoJ2NoYW5nZScsIG1vZGVsLnZhbHVlW2lzT3V0cHV0SGV4LnZhbHVlID8gJ2hleCcgOiAncmdiJ10pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IdWUodmFsLCBjaGFuZ2UpIHtcbiAgICAgIGNvbnN0IGh1ZSA9IE1hdGgucm91bmQodmFsKVxuICAgICAgY29uc3QgcmdiID0gaHN2VG9SZ2Ioe1xuICAgICAgICBoOiBodWUsXG4gICAgICAgIHM6IG1vZGVsLnZhbHVlLnMsXG4gICAgICAgIHY6IG1vZGVsLnZhbHVlLnYsXG4gICAgICAgIGE6IGhhc0FscGhhLnZhbHVlID8gbW9kZWwudmFsdWUuYSA6IHZvaWQgMFxuICAgICAgfSlcblxuICAgICAgbW9kZWwudmFsdWUuaCA9IGh1ZVxuICAgICAgdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IdWVDaGFuZ2UodmFsKSB7XG4gICAgICBvbkh1ZSh2YWwsIHRydWUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCBmb3JtYXRNb2RlbCwgbWF4LCBldnQsIGNoYW5nZSkge1xuICAgICAgaWYgKGV2dCAhPT0gdm9pZCAwKSBzdG9wKGV2dClcblxuICAgICAgaWYgKCEoZm9ybWF0TW9kZWwgPT09ICdhJyA/IGFscGhhUkUgOiBudW1lcmljUkUpLnRlc3QodmFsdWUpKSB7XG4gICAgICAgIGlmIChjaGFuZ2UpIHByb3h5LiRmb3JjZVVwZGF0ZSgpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCB2YWwgPSBOdW1iZXIodmFsdWUpXG5cbiAgICAgIGlmICh2YWwgPCAwIHx8IHZhbCA+IG1heCkge1xuICAgICAgICBpZiAoY2hhbmdlKSBwcm94eS4kZm9yY2VVcGRhdGUoKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgcmdiID0ge1xuICAgICAgICByOiBmb3JtYXRNb2RlbCA9PT0gJ3InID8gdmFsIDogbW9kZWwudmFsdWUucixcbiAgICAgICAgZzogZm9ybWF0TW9kZWwgPT09ICdnJyA/IHZhbCA6IG1vZGVsLnZhbHVlLmcsXG4gICAgICAgIGI6IGZvcm1hdE1vZGVsID09PSAnYicgPyB2YWwgOiBtb2RlbC52YWx1ZS5iLFxuICAgICAgICBhOiBoYXNBbHBoYS52YWx1ZSA/IChmb3JtYXRNb2RlbCA9PT0gJ2EnID8gdmFsIDogbW9kZWwudmFsdWUuYSkgOiB2b2lkIDBcbiAgICAgIH1cblxuICAgICAgaWYgKGZvcm1hdE1vZGVsICE9PSAnYScpIHtcbiAgICAgICAgY29uc3QgaHN2ID0gcmdiVG9Ic3YocmdiKVxuICAgICAgICBtb2RlbC52YWx1ZS5oID0gaHN2LmhcbiAgICAgICAgbW9kZWwudmFsdWUucyA9IGhzdi5zXG4gICAgICAgIG1vZGVsLnZhbHVlLnYgPSBoc3YudlxuICAgICAgfVxuXG4gICAgICB1cGRhdGVNb2RlbChyZ2IsIGNoYW5nZSlcblxuICAgICAgaWYgKCFjaGFuZ2UgJiYgZXZ0Py50YXJnZXQuc2VsZWN0aW9uRW5kICE9PSB2b2lkIDApIHtcbiAgICAgICAgY29uc3QgaW5kZXggPSBldnQudGFyZ2V0LnNlbGVjdGlvbkVuZFxuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgZXZ0LnRhcmdldC5zZXRTZWxlY3Rpb25SYW5nZShpbmRleCwgaW5kZXgpXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FZGl0b3JDaGFuZ2UoZXZ0LCBjaGFuZ2UpIHtcbiAgICAgIGxldCByZ2JcbiAgICAgIGNvbnN0IGlucCA9IGV2dC50YXJnZXQudmFsdWVcblxuICAgICAgc3RvcChldnQpXG5cbiAgICAgIGlmICh0b3BWaWV3LnZhbHVlID09PSAnaGV4Jykge1xuICAgICAgICBpZiAoaW5wLmxlbmd0aCAhPT0gKGhhc0FscGhhLnZhbHVlID8gOSA6IDcpIHx8ICFoZXhSRS50ZXN0KGlucCkpIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICB9XG5cbiAgICAgICAgcmdiID0gaGV4VG9SZ2IoaW5wKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbGV0IGxvY2FsTW9kZWxcblxuICAgICAgICBpZiAoIWlucC5lbmRzV2l0aCgnKScpKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgfSBlbHNlIGlmICghaGFzQWxwaGEudmFsdWUgJiYgaW5wLnN0YXJ0c1dpdGgoJ3JnYignKSkge1xuICAgICAgICAgIGxvY2FsTW9kZWwgPSBpbnBcbiAgICAgICAgICAgIC5zbGljZSg0LCAtMSlcbiAgICAgICAgICAgIC5zcGxpdCgnLCcpXG4gICAgICAgICAgICAubWFwKG4gPT4gTnVtYmVyLnBhcnNlSW50KG4sIDEwKSlcblxuICAgICAgICAgIGlmIChsb2NhbE1vZGVsLmxlbmd0aCAhPT0gMyB8fCAhcmdiUkUudGVzdChpbnApKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChoYXNBbHBoYS52YWx1ZSAmJiBpbnAuc3RhcnRzV2l0aCgncmdiYSgnKSkge1xuICAgICAgICAgIGxvY2FsTW9kZWwgPSBpbnAuc2xpY2UoNSwgLTEpLnNwbGl0KCcsJylcblxuICAgICAgICAgIGlmIChsb2NhbE1vZGVsLmxlbmd0aCAhPT0gNCB8fCAhcmdiYVJFLnRlc3QoaW5wKSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgdiA9IE51bWJlci5wYXJzZUludChsb2NhbE1vZGVsW2ldLCAxMClcbiAgICAgICAgICAgIGlmICh2IDwgMCB8fCB2ID4gMjU1KSB7XG4gICAgICAgICAgICAgIHJldHVybiB0cnVlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsb2NhbE1vZGVsW2ldID0gdlxuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IHYgPSBOdW1iZXIucGFyc2VGbG9hdChsb2NhbE1vZGVsWzNdKVxuICAgICAgICAgIGlmICh2IDwgMCB8fCB2ID4gMSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICB9XG4gICAgICAgICAgbG9jYWxNb2RlbFszXSA9IHZcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgIGxvY2FsTW9kZWxbMF0gPCAwIHx8XG4gICAgICAgICAgbG9jYWxNb2RlbFswXSA+IDI1NSB8fFxuICAgICAgICAgIGxvY2FsTW9kZWxbMV0gPCAwIHx8XG4gICAgICAgICAgbG9jYWxNb2RlbFsxXSA+IDI1NSB8fFxuICAgICAgICAgIGxvY2FsTW9kZWxbMl0gPCAwIHx8XG4gICAgICAgICAgbG9jYWxNb2RlbFsyXSA+IDI1NSB8fFxuICAgICAgICAgIChoYXNBbHBoYS52YWx1ZSAmJiAobG9jYWxNb2RlbFszXSA8IDAgfHwgbG9jYWxNb2RlbFszXSA+IDEpKVxuICAgICAgICApIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICB9XG5cbiAgICAgICAgcmdiID0gdGV4dFRvUmdiKGlucClcbiAgICAgIH1cblxuICAgICAgY29uc3QgaHN2ID0gcmdiVG9Ic3YocmdiKVxuICAgICAgbW9kZWwudmFsdWUuaCA9IGhzdi5oXG4gICAgICBtb2RlbC52YWx1ZS5zID0gaHN2LnNcbiAgICAgIG1vZGVsLnZhbHVlLnYgPSBoc3YudlxuXG4gICAgICB1cGRhdGVNb2RlbChyZ2IsIGNoYW5nZSlcblxuICAgICAgaWYgKCFjaGFuZ2UpIHtcbiAgICAgICAgY29uc3QgaW5kZXggPSBldnQudGFyZ2V0LnNlbGVjdGlvbkVuZFxuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgZXZ0LnRhcmdldC5zZXRTZWxlY3Rpb25SYW5nZShpbmRleCwgaW5kZXgpXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25QYWxldHRlUGljayhjb2xvcikge1xuICAgICAgaWYgKCFlZGl0YWJsZS52YWx1ZSkgcmV0dXJuXG5cbiAgICAgIGNvbnN0IGRlZiA9IHBhcnNlTW9kZWwoY29sb3IpXG4gICAgICBjb25zdCByZ2IgPSB7IHI6IGRlZi5yLCBnOiBkZWYuZywgYjogZGVmLmIsIGE6IGRlZi5hIH1cblxuICAgICAgaWYgKHJnYi5hID09PSB2b2lkIDApIHtcbiAgICAgICAgcmdiLmEgPSBtb2RlbC52YWx1ZS5hXG4gICAgICB9XG5cbiAgICAgIG1vZGVsLnZhbHVlLmggPSBkZWYuaFxuICAgICAgbW9kZWwudmFsdWUucyA9IGRlZi5zXG4gICAgICBtb2RlbC52YWx1ZS52ID0gZGVmLnZcblxuICAgICAgdXBkYXRlTW9kZWwocmdiLCB0cnVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uU3BlY3RydW1QYW4oZXZ0KSB7XG4gICAgICBpZiAoZXZ0LmlzRmluYWwpIHtcbiAgICAgICAgY2hhbmdlU3BlY3RydW0oZXZ0LnBvc2l0aW9uLmxlZnQsIGV2dC5wb3NpdGlvbi50b3AsIHRydWUpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBvblNwZWN0cnVtQ2hhbmdlKGV2dClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBvblNwZWN0cnVtQ2hhbmdlID0gdGhyb3R0bGUoZXZ0ID0+IHtcbiAgICAgIGNoYW5nZVNwZWN0cnVtKGV2dC5wb3NpdGlvbi5sZWZ0LCBldnQucG9zaXRpb24udG9wKVxuICAgIH0sIDIwKVxuXG4gICAgZnVuY3Rpb24gb25TcGVjdHJ1bUNsaWNrKGV2dCkge1xuICAgICAgY2hhbmdlU3BlY3RydW0oXG4gICAgICAgIGV2dC5wYWdlWCAtIHdpbmRvdy5zY3JvbGxYLFxuICAgICAgICBldnQucGFnZVkgLSB3aW5kb3cuc2Nyb2xsWSxcbiAgICAgICAgdHJ1ZVxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQWN0aXZhdGUoZXZ0KSB7XG4gICAgICBjaGFuZ2VTcGVjdHJ1bShldnQucGFnZVggLSB3aW5kb3cuc2Nyb2xsWCwgZXZ0LnBhZ2VZIC0gd2luZG93LnNjcm9sbFkpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlRXJyb3JJY29uKHZhbCkge1xuICAgICAgLy8gd2UgTVVTVCBhdm9pZCB2dWUgdHJpZ2dlcmluZyBhIHJlbmRlcixcbiAgICAgIC8vIHNvIG1hbnVhbGx5IGNoYW5naW5nIHRoaXNcbiAgICAgIGlmIChlcnJvckljb25SZWYudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgZXJyb3JJY29uUmVmLnZhbHVlLiRlbC5zdHlsZS5vcGFjaXR5ID0gdmFsID8gMSA6IDBcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXRUb3BWaWV3KHZhbCkge1xuICAgICAgdG9wVmlldy52YWx1ZSA9IHZhbFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uU3dhdGNoS2V5ZG93bihlLCBpbmRleCkge1xuICAgICAgY29uc3QgeyBrZXlDb2RlIH0gPSBlXG5cbiAgICAgIGlmIChrZXlDb2RlIDwgMzUgfHwga2V5Q29kZSA+IDQwKSByZXR1cm5cblxuICAgICAgc3RvcEFuZFByZXZlbnQoZSlcblxuICAgICAgY29uc3QgbGFzdCA9IGNvbXB1dGVkUGFsZXR0ZS52YWx1ZS5sZW5ndGggLSAxXG4gICAgICBsZXQgdGFyZ2V0XG5cbiAgICAgIGlmIChrZXlDb2RlID09PSAzNiAvKiBIb21lICovKSB7XG4gICAgICAgIHRhcmdldCA9IDBcbiAgICAgIH0gZWxzZSBpZiAoa2V5Q29kZSA9PT0gMzUgLyogRW5kICovKSB7XG4gICAgICAgIHRhcmdldCA9IGxhc3RcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxldCBzdGVwXG5cbiAgICAgICAgaWYgKGtleUNvZGUgPT09IDM4IC8qIFVwICovIHx8IGtleUNvZGUgPT09IDQwIC8qIERvd24gKi8pIHtcbiAgICAgICAgICAvLyBvbmUgdmlzdWFsIHJvdzsgbWVhc3VyZWQgc28gYSByZXN0eWxlZCBzd2F0Y2ggd2lkdGggc3RpbGxcbiAgICAgICAgICAvLyBsYW5kcyBvbiB0aGUgc3dhdGNoIHN0cmFpZ2h0IGFib3ZlL2JlbG93XG4gICAgICAgICAgY29uc3QgZWwgPSBlLnRhcmdldFxuICAgICAgICAgIGNvbnN0IGNvbHMgPVxuICAgICAgICAgICAgTWF0aC5tYXgoXG4gICAgICAgICAgICAgIDEsXG4gICAgICAgICAgICAgIE1hdGgucm91bmQoZWwucGFyZW50Tm9kZS5jbGllbnRXaWR0aCAvIGVsLm9mZnNldFdpZHRoKVxuICAgICAgICAgICAgKSB8fCAxXG4gICAgICAgICAgc3RlcCA9IChrZXlDb2RlID09PSAzOCA/IC0xIDogMSkgKiBjb2xzXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gTGVmdC9SaWdodCBmb2xsb3cgdGhlIHZpc3VhbCBkaXJlY3Rpb25cbiAgICAgICAgICBzdGVwID0gKGtleUNvZGUgPT09IDM3ID8gLTEgOiAxKSAqICgkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSA/IC0xIDogMSlcbiAgICAgICAgfVxuXG4gICAgICAgIHRhcmdldCA9IGluZGV4ICsgc3RlcFxuICAgICAgICBpZiAodGFyZ2V0IDwgMCB8fCB0YXJnZXQgPiBsYXN0KSByZXR1cm5cbiAgICAgIH1cblxuICAgICAgZm9jdXNlZFN3YXRjaC52YWx1ZSA9IHRhcmdldFxuICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICBzd2F0Y2hSb3ZlclJlZi52YWx1ZT8uZm9jdXMoKVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRIZWFkZXIoKSB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtdXG5cbiAgICAgIGlmICghcHJvcHMubm9IZWFkZXJUYWJzKSB7XG4gICAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgICAgaChcbiAgICAgICAgICAgIFFUYWJzLFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19oZWFkZXItdGFicycsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6IHRvcFZpZXcudmFsdWUsXG4gICAgICAgICAgICAgIGRlbnNlOiB0cnVlLFxuICAgICAgICAgICAgICBhbGlnbjogJ2p1c3RpZnknLFxuICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHNldFRvcFZpZXdcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAoKSA9PiBbXG4gICAgICAgICAgICAgIGgoUVRhYiwge1xuICAgICAgICAgICAgICAgIGxhYmVsOiAnSEVYJyArIChoYXNBbHBoYS52YWx1ZSA/ICdBJyA6ICcnKSxcbiAgICAgICAgICAgICAgICBuYW1lOiAnaGV4JyxcbiAgICAgICAgICAgICAgICByaXBwbGU6IGZhbHNlXG4gICAgICAgICAgICAgIH0pLFxuXG4gICAgICAgICAgICAgIGgoUVRhYiwge1xuICAgICAgICAgICAgICAgIGxhYmVsOiAnUkdCJyArIChoYXNBbHBoYS52YWx1ZSA/ICdBJyA6ICcnKSxcbiAgICAgICAgICAgICAgICBuYW1lOiAncmdiJyxcbiAgICAgICAgICAgICAgICByaXBwbGU6IGZhbHNlXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdXG4gICAgICAgICAgKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9faGVhZGVyLWJhbm5lciByb3cgZmxleC1jZW50ZXIgbm8td3JhcCdcbiAgICAgICAgICB9LFxuICAgICAgICAgIFtcbiAgICAgICAgICAgIGgoJ2lucHV0Jywge1xuICAgICAgICAgICAgICBjbGFzczogJ2ZpdCcsXG4gICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy5jb2xvclBpY2tlcj8udmFsdWUsXG4gICAgICAgICAgICAgIHZhbHVlOiBtb2RlbC52YWx1ZVt0b3BWaWV3LnZhbHVlXSxcbiAgICAgICAgICAgICAgLi4uKGVkaXRhYmxlLnZhbHVlID8ge30gOiB7IHJlYWRvbmx5OiB0cnVlIH0pLFxuICAgICAgICAgICAgICAuLi5nZXRDYWNoZSgndG9wSW4nLCB7XG4gICAgICAgICAgICAgICAgb25JbnB1dDogZXZ0ID0+IHtcbiAgICAgICAgICAgICAgICAgIHVwZGF0ZUVycm9ySWNvbihvbkVkaXRvckNoYW5nZShldnQpKVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgb25DaGFuZ2U6IHN0b3AsXG4gICAgICAgICAgICAgICAgb25CbHVyOiBldnQgPT4ge1xuICAgICAgICAgICAgICAgICAgaWYgKG9uRWRpdG9yQ2hhbmdlKGV2dCwgdHJ1ZSkpIHByb3h5LiRmb3JjZVVwZGF0ZSgpXG4gICAgICAgICAgICAgICAgICB1cGRhdGVFcnJvckljb24oZmFsc2UpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfSksXG5cbiAgICAgICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICAgICAgcmVmOiBlcnJvckljb25SZWYsXG4gICAgICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2Vycm9yLWljb24gYWJzb2x1dGUgbm8tcG9pbnRlci1ldmVudHMnLFxuICAgICAgICAgICAgICBuYW1lOiAkcS5pY29uU2V0LnR5cGUubmVnYXRpdmVcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICApXG4gICAgICApXG5cbiAgICAgIHJldHVybiBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2hlYWRlciByZWxhdGl2ZS1wb3NpdGlvbiBvdmVyZmxvdy1oaWRkZW4nXG4gICAgICAgIH0sXG4gICAgICAgIFtcbiAgICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2hlYWRlci1iZyBhYnNvbHV0ZS1mdWxsJyB9KSxcblxuICAgICAgICAgIGgoXG4gICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6IGhlYWRlckNsYXNzLnZhbHVlLFxuICAgICAgICAgICAgICBzdHlsZTogY3VycmVudEJnQ29sb3IudmFsdWVcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjaGlsZFxuICAgICAgICAgIClcbiAgICAgICAgXVxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENvbnRlbnQoKSB7XG4gICAgICByZXR1cm4gaChcbiAgICAgICAgUVRhYlBhbmVscyxcbiAgICAgICAge1xuICAgICAgICAgIG1vZGVsVmFsdWU6IHZpZXcudmFsdWUsXG4gICAgICAgICAgYW5pbWF0ZWQ6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAgKCkgPT4gW1xuICAgICAgICAgIC8vIGV2ZXJ5IHZpZXcgY2FycmllcyBpdHMgb3duIFRhYiBzdG9wLCBzbyB0aGUgcGFuZWxzJyBkZWZhdWx0XG4gICAgICAgICAgLy8gb25lICh0aGVyZSBmb3IgcGFuZWxzIHdpdGhvdXQgZm9jdXNhYmxlIGNvbnRlbnQpIGlzIG5vaXNlXG4gICAgICAgICAgaChcbiAgICAgICAgICAgIFFUYWJQYW5lbCxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fc3BlY3RydW0tdGFiIG92ZXJmbG93LWhpZGRlbicsXG4gICAgICAgICAgICAgIG5hbWU6ICdzcGVjdHJ1bScsXG4gICAgICAgICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGdldFNwZWN0cnVtVGFiXG4gICAgICAgICAgKSxcblxuICAgICAgICAgIGgoXG4gICAgICAgICAgICBRVGFiUGFuZWwsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGNsYXNzOiAncS1wYS1tZCBxLWNvbG9yLXBpY2tlcl9fdHVuZS10YWInLFxuICAgICAgICAgICAgICBuYW1lOiAndHVuZScsXG4gICAgICAgICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGdldFR1bmVUYWJcbiAgICAgICAgICApLFxuXG4gICAgICAgICAgaChcbiAgICAgICAgICAgIFFUYWJQYW5lbCxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fcGFsZXR0ZS10YWInLFxuICAgICAgICAgICAgICBuYW1lOiAncGFsZXR0ZScsXG4gICAgICAgICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGdldFBhbGV0dGVUYWJcbiAgICAgICAgICApXG4gICAgICAgIF1cbiAgICAgIClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXRWaWV3KHZhbCkge1xuICAgICAgdmlldy52YWx1ZSA9IHZhbFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldEZvb3RlcigpIHtcbiAgICAgIHJldHVybiBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2Zvb3RlciByZWxhdGl2ZS1wb3NpdGlvbiBvdmVyZmxvdy1oaWRkZW4nXG4gICAgICAgIH0sXG4gICAgICAgIFtcbiAgICAgICAgICBoKFxuICAgICAgICAgICAgUVRhYnMsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGNsYXNzOiAnYWJzb2x1dGUtZnVsbCcsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6IHZpZXcudmFsdWUsXG4gICAgICAgICAgICAgIGRlbnNlOiB0cnVlLFxuICAgICAgICAgICAgICBhbGlnbjogJ2p1c3RpZnknLFxuICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHNldFZpZXdcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAoKSA9PiBbXG4gICAgICAgICAgICAgIGgoUVRhYiwge1xuICAgICAgICAgICAgICAgIGljb246ICRxLmljb25TZXQuY29sb3JQaWNrZXIuc3BlY3RydW0sXG4gICAgICAgICAgICAgICAgbmFtZTogJ3NwZWN0cnVtJyxcbiAgICAgICAgICAgICAgICByaXBwbGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy5jb2xvclBpY2tlcj8uc3BlY3RydW1cbiAgICAgICAgICAgICAgfSksXG5cbiAgICAgICAgICAgICAgaChRVGFiLCB7XG4gICAgICAgICAgICAgICAgaWNvbjogJHEuaWNvblNldC5jb2xvclBpY2tlci50dW5lLFxuICAgICAgICAgICAgICAgIG5hbWU6ICd0dW5lJyxcbiAgICAgICAgICAgICAgICByaXBwbGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy5jb2xvclBpY2tlcj8udHVuZVxuICAgICAgICAgICAgICB9KSxcblxuICAgICAgICAgICAgICBoKFFUYWIsIHtcbiAgICAgICAgICAgICAgICBpY29uOiAkcS5pY29uU2V0LmNvbG9yUGlja2VyLnBhbGV0dGUsXG4gICAgICAgICAgICAgICAgbmFtZTogJ3BhbGV0dGUnLFxuICAgICAgICAgICAgICAgIHJpcHBsZTogZmFsc2UsXG4gICAgICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLmNvbG9yUGlja2VyPy5wYWxldHRlXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdXG4gICAgICAgICAgKVxuICAgICAgICBdXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0U3BlY3RydW1UYWIoKSB7XG4gICAgICBjb25zdCBkYXRhID0ge1xuICAgICAgICByZWY6IHNwZWN0cnVtUmVmLFxuICAgICAgICBjbGFzczpcbiAgICAgICAgICAncS1jb2xvci1waWNrZXJfX3NwZWN0cnVtIG5vbi1zZWxlY3RhYmxlIHJlbGF0aXZlLXBvc2l0aW9uIGN1cnNvci1wb2ludGVyJyArXG4gICAgICAgICAgKGVkaXRhYmxlLnZhbHVlID8gJycgOiAnIHJlYWRvbmx5JyksXG4gICAgICAgIHN0eWxlOiBzcGVjdHJ1bVN0eWxlLnZhbHVlLFxuICAgICAgICAuLi5zcGVjdHJ1bUF0dHJzLnZhbHVlLFxuICAgICAgICAuLi4oZWRpdGFibGUudmFsdWVcbiAgICAgICAgICA/IHtcbiAgICAgICAgICAgICAgb25DbGljazogb25TcGVjdHJ1bUNsaWNrLFxuICAgICAgICAgICAgICBvbk1vdXNlZG93bjogb25BY3RpdmF0ZSxcbiAgICAgICAgICAgICAgb25LZXlkb3duOiBvblNwZWN0cnVtS2V5ZG93bixcbiAgICAgICAgICAgICAgb25LZXl1cDogb25TcGVjdHJ1bUtleXVwXG4gICAgICAgICAgICB9XG4gICAgICAgICAgOiB7fSlcbiAgICAgIH1cblxuICAgICAgY29uc3QgY2hpbGQgPSBbXG4gICAgICAgIGgoJ2RpdicsIHsgc3R5bGU6IHsgcGFkZGluZ0JvdHRvbTogJzEwMCUnIH0gfSksXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fc3BlY3RydW0td2hpdGUgYWJzb2x1dGUtZnVsbCcgfSksXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fc3BlY3RydW0tYmxhY2sgYWJzb2x1dGUtZnVsbCcgfSksXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6ICdhYnNvbHV0ZScsXG4gICAgICAgICAgICBzdHlsZTogc3BlY3RydW1Qb2ludGVyU3R5bGUudmFsdWVcbiAgICAgICAgICB9LFxuICAgICAgICAgIFtcbiAgICAgICAgICAgIG1vZGVsLnZhbHVlLmhleCAhPT0gdm9pZCAwXG4gICAgICAgICAgICAgID8gaCgnZGl2JywgeyBjbGFzczogJ3EtY29sb3ItcGlja2VyX19zcGVjdHJ1bS1jaXJjbGUnIH0pXG4gICAgICAgICAgICAgIDogbnVsbFxuICAgICAgICAgIF1cbiAgICAgICAgKVxuICAgICAgXVxuXG4gICAgICBjb25zdCBzbGlkZXJzID0gW1xuICAgICAgICBoKFFTbGlkZXIsIHtcbiAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19odWUgbm9uLXNlbGVjdGFibGUnLFxuICAgICAgICAgIG1vZGVsVmFsdWU6IG1vZGVsLnZhbHVlLmgsXG4gICAgICAgICAgbWluOiAwLFxuICAgICAgICAgIG1heDogMzYwLFxuICAgICAgICAgIHRyYWNrU2l6ZTogJzhweCcsXG4gICAgICAgICAgaW5uZXJUcmFja0NvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgIHNlbGVjdGlvbkNvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgIHJlYWRvbmx5OiAhZWRpdGFibGUudmFsdWUsXG4gICAgICAgICAgdGh1bWJQYXRoLFxuICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy5jb2xvclBpY2tlcj8uaHVlLFxuICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogb25IdWUsXG4gICAgICAgICAgb25DaGFuZ2U6IG9uSHVlQ2hhbmdlXG4gICAgICAgIH0pXG4gICAgICBdXG5cbiAgICAgIGlmIChoYXNBbHBoYS52YWx1ZSkge1xuICAgICAgICBzbGlkZXJzLnB1c2goXG4gICAgICAgICAgaChRU2xpZGVyLCB7XG4gICAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19hbHBoYSBub24tc2VsZWN0YWJsZScsXG4gICAgICAgICAgICBtb2RlbFZhbHVlOiBtb2RlbC52YWx1ZS5hLFxuICAgICAgICAgICAgbWluOiAwLFxuICAgICAgICAgICAgbWF4OiAxMDAsXG4gICAgICAgICAgICB0cmFja1NpemU6ICc4cHgnLFxuICAgICAgICAgICAgdHJhY2tDb2xvcjogJ3doaXRlJyxcbiAgICAgICAgICAgIGlubmVyVHJhY2tDb2xvcjogJ3RyYW5zcGFyZW50JyxcbiAgICAgICAgICAgIHNlbGVjdGlvbkNvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgICAgdHJhY2tJbWc6IGFscGhhVHJhY2tJbWcsXG4gICAgICAgICAgICByZWFkb25seTogIWVkaXRhYmxlLnZhbHVlLFxuICAgICAgICAgICAgdGh1bWJQYXRoLFxuICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLmNvbG9yUGlja2VyPy5hbHBoYSxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdhbHBoYVNsaWRlJywge1xuICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDApLFxuICAgICAgICAgICAgICBvbkNoYW5nZTogdmFsdWUgPT4gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCAnYScsIDEwMCwgdm9pZCAwLCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBbXG4gICAgICAgIHdpdGhEaXJlY3RpdmVzKGgoJ2RpdicsIGRhdGEsIGNoaWxkKSwgc3BlY3RydW1EaXJlY3RpdmUudmFsdWUpLFxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NsaWRlcnMnIH0sIHNsaWRlcnMpXG4gICAgICBdXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0VHVuZVRhYigpIHtcbiAgICAgIHJldHVybiBbXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAnIH0sIFtcbiAgICAgICAgICBoKCdkaXYnLCAnUicpLFxuICAgICAgICAgIGgoUVNsaWRlciwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogbW9kZWwudmFsdWUucixcbiAgICAgICAgICAgIG1pbjogMCxcbiAgICAgICAgICAgIG1heDogMjU1LFxuICAgICAgICAgICAgY29sb3I6ICdyZWQnLFxuICAgICAgICAgICAgZGFyazogaXNEYXJrKCksXG4gICAgICAgICAgICByZWFkb25seTogIWVkaXRhYmxlLnZhbHVlLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ3JTbGlkZScsIHtcbiAgICAgICAgICAgICAgJ29uVXBkYXRlOm1vZGVsVmFsdWUnOiB2YWx1ZSA9PiBvbk51bWVyaWNDaGFuZ2UodmFsdWUsICdyJywgMjU1KSxcbiAgICAgICAgICAgICAgb25DaGFuZ2U6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ3InLCAyNTUsIHZvaWQgMCwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSksXG4gICAgICAgICAgaCgnaW5wdXQnLCB7XG4gICAgICAgICAgICB2YWx1ZTogbW9kZWwudmFsdWUucixcbiAgICAgICAgICAgIG1heGxlbmd0aDogMyxcbiAgICAgICAgICAgIHJlYWRvbmx5OiAhZWRpdGFibGUudmFsdWUsXG4gICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdySW4nLCB7XG4gICAgICAgICAgICAgIG9uSW5wdXQ6IGV2dCA9PiBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ3InLCAyNTUsIGV2dCksXG4gICAgICAgICAgICAgIG9uQmx1cjogZXZ0ID0+XG4gICAgICAgICAgICAgICAgb25OdW1lcmljQ2hhbmdlKGV2dC50YXJnZXQudmFsdWUsICdyJywgMjU1LCBldnQsIHRydWUpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH0pXG4gICAgICAgIF0pLFxuXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAnIH0sIFtcbiAgICAgICAgICBoKCdkaXYnLCAnRycpLFxuICAgICAgICAgIGgoUVNsaWRlciwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogbW9kZWwudmFsdWUuZyxcbiAgICAgICAgICAgIG1pbjogMCxcbiAgICAgICAgICAgIG1heDogMjU1LFxuICAgICAgICAgICAgY29sb3I6ICdncmVlbicsXG4gICAgICAgICAgICBkYXJrOiBpc0RhcmsoKSxcbiAgICAgICAgICAgIHJlYWRvbmx5OiAhZWRpdGFibGUudmFsdWUsXG4gICAgICAgICAgICAuLi5nZXRDYWNoZSgnZ1NsaWRlJywge1xuICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2cnLCAyNTUpLFxuICAgICAgICAgICAgICBvbkNoYW5nZTogdmFsdWUgPT4gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCAnZycsIDI1NSwgdm9pZCAwLCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9KSxcbiAgICAgICAgICBoKCdpbnB1dCcsIHtcbiAgICAgICAgICAgIHZhbHVlOiBtb2RlbC52YWx1ZS5nLFxuICAgICAgICAgICAgbWF4bGVuZ3RoOiAzLFxuICAgICAgICAgICAgcmVhZG9ubHk6ICFlZGl0YWJsZS52YWx1ZSxcbiAgICAgICAgICAgIG9uQ2hhbmdlOiBzdG9wLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ2dJbicsIHtcbiAgICAgICAgICAgICAgb25JbnB1dDogZXZ0ID0+IG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAnZycsIDI1NSwgZXZ0KSxcbiAgICAgICAgICAgICAgb25CbHVyOiBldnQgPT5cbiAgICAgICAgICAgICAgICBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ2cnLCAyNTUsIGV2dCwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSlcbiAgICAgICAgXSksXG5cbiAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3JvdyBpdGVtcy1jZW50ZXIgbm8td3JhcCcgfSwgW1xuICAgICAgICAgIGgoJ2RpdicsICdCJyksXG4gICAgICAgICAgaChRU2xpZGVyLCB7XG4gICAgICAgICAgICBtb2RlbFZhbHVlOiBtb2RlbC52YWx1ZS5iLFxuICAgICAgICAgICAgbWluOiAwLFxuICAgICAgICAgICAgbWF4OiAyNTUsXG4gICAgICAgICAgICBjb2xvcjogJ2JsdWUnLFxuICAgICAgICAgICAgcmVhZG9ubHk6ICFlZGl0YWJsZS52YWx1ZSxcbiAgICAgICAgICAgIGRhcms6IGlzRGFyaygpLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ2JTbGlkZScsIHtcbiAgICAgICAgICAgICAgJ29uVXBkYXRlOm1vZGVsVmFsdWUnOiB2YWx1ZSA9PiBvbk51bWVyaWNDaGFuZ2UodmFsdWUsICdiJywgMjU1KSxcbiAgICAgICAgICAgICAgb25DaGFuZ2U6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2InLCAyNTUsIHZvaWQgMCwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSksXG4gICAgICAgICAgaCgnaW5wdXQnLCB7XG4gICAgICAgICAgICB2YWx1ZTogbW9kZWwudmFsdWUuYixcbiAgICAgICAgICAgIG1heGxlbmd0aDogMyxcbiAgICAgICAgICAgIHJlYWRvbmx5OiAhZWRpdGFibGUudmFsdWUsXG4gICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdiSW4nLCB7XG4gICAgICAgICAgICAgIG9uSW5wdXQ6IGV2dCA9PiBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ2InLCAyNTUsIGV2dCksXG4gICAgICAgICAgICAgIG9uQmx1cjogZXZ0ID0+XG4gICAgICAgICAgICAgICAgb25OdW1lcmljQ2hhbmdlKGV2dC50YXJnZXQudmFsdWUsICdiJywgMjU1LCBldnQsIHRydWUpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH0pXG4gICAgICAgIF0pLFxuXG4gICAgICAgIGhhc0FscGhhLnZhbHVlXG4gICAgICAgICAgPyBoKCdkaXYnLCB7IGNsYXNzOiAncm93IGl0ZW1zLWNlbnRlciBuby13cmFwJyB9LCBbXG4gICAgICAgICAgICAgIGgoJ2RpdicsICdBJyksXG4gICAgICAgICAgICAgIGgoUVNsaWRlciwge1xuICAgICAgICAgICAgICAgIG1vZGVsVmFsdWU6IG1vZGVsLnZhbHVlLmEsXG4gICAgICAgICAgICAgICAgY29sb3I6ICdncmV5JyxcbiAgICAgICAgICAgICAgICByZWFkb25seTogIWVkaXRhYmxlLnZhbHVlLFxuICAgICAgICAgICAgICAgIGRhcms6IGlzRGFyaygpLFxuICAgICAgICAgICAgICAgIC4uLmdldENhY2hlKCdhU2xpZGUnLCB7XG4gICAgICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHZhbHVlID0+XG4gICAgICAgICAgICAgICAgICAgIG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDApLFxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U6IHZhbHVlID0+XG4gICAgICAgICAgICAgICAgICAgIG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDAsIHZvaWQgMCwgdHJ1ZSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgaCgnaW5wdXQnLCB7XG4gICAgICAgICAgICAgICAgdmFsdWU6IG1vZGVsLnZhbHVlLmEsXG4gICAgICAgICAgICAgICAgcmVhZG9ubHk6ICFlZGl0YWJsZS52YWx1ZSxcbiAgICAgICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgICAgICAuLi5nZXRDYWNoZSgnYUluJywge1xuICAgICAgICAgICAgICAgICAgb25JbnB1dDogZXZ0ID0+XG4gICAgICAgICAgICAgICAgICAgIG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAnYScsIDEwMCwgZXZ0KSxcbiAgICAgICAgICAgICAgICAgIG9uQmx1cjogZXZ0ID0+XG4gICAgICAgICAgICAgICAgICAgIG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAnYScsIDEwMCwgZXZ0LCB0cnVlKVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdKVxuICAgICAgICAgIDogbnVsbFxuICAgICAgXVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFBhbGV0dGVUYWIoKSB7XG4gICAgICBpZiAoc2xvdHMucGFsZXR0ZSAhPT0gdm9pZCAwKSB7XG4gICAgICAgIHJldHVybiBzbG90cy5wYWxldHRlKHtcbiAgICAgICAgICBwYWxldHRlOiBjb21wdXRlZFBhbGV0dGUudmFsdWUsXG4gICAgICAgICAgc2VsZWN0OiBvblBhbGV0dGVQaWNrLFxuICAgICAgICAgIGVkaXRhYmxlOiBlZGl0YWJsZS52YWx1ZVxuICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICBjb25zdCByb3ZlciA9IHN3YXRjaFJvdmVyLnZhbHVlXG5cbiAgICAgIGNvbnN0IGZuID0gKGNvbG9yLCBpbmRleCkgPT5cbiAgICAgICAgaCgnYnV0dG9uJywge1xuICAgICAgICAgIHR5cGU6ICdidXR0b24nLFxuICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2N1YmUgY29sLWF1dG8nLFxuICAgICAgICAgIHN0eWxlOiB7IGJhY2tncm91bmRDb2xvcjogY29sb3IgfSxcbiAgICAgICAgICB0YWJpbmRleDogZWRpdGFibGUudmFsdWUgJiYgaW5kZXggPT09IHJvdmVyID8gMCA6IC0xLFxuICAgICAgICAgIHJlZjogaW5kZXggPT09IHJvdmVyID8gc3dhdGNoUm92ZXJSZWYgOiB2b2lkIDAsXG4gICAgICAgICAgJ2FyaWEtbGFiZWwnOiBjb2xvcixcbiAgICAgICAgICAnYXJpYS1wcmVzc2VkJzogaXNNb2RlbENvbG9yKHBhbGV0dGVSZ2IudmFsdWVbaW5kZXhdKVxuICAgICAgICAgICAgPyAndHJ1ZSdcbiAgICAgICAgICAgIDogJ2ZhbHNlJyxcbiAgICAgICAgICAuLi4oZWRpdGFibGUudmFsdWVcbiAgICAgICAgICAgID8gZ2V0Q2FjaGUoJ3BhbGV0dGUjJyArIGluZGV4LCB7XG4gICAgICAgICAgICAgICAgb25DbGljazogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgb25QYWxldHRlUGljayhjb21wdXRlZFBhbGV0dGUudmFsdWVbaW5kZXhdKVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgb25Gb2N1czogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgZm9jdXNlZFN3YXRjaC52YWx1ZSA9IGluZGV4XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBvbktleWRvd246IGUgPT4ge1xuICAgICAgICAgICAgICAgICAgb25Td2F0Y2hLZXlkb3duKGUsIGluZGV4KVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIDoge30pXG4gICAgICAgIH0pXG5cbiAgICAgIHJldHVybiBbXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6XG4gICAgICAgICAgICAgICdyb3cgaXRlbXMtY2VudGVyIHEtY29sb3ItcGlja2VyX19wYWxldHRlLXJvd3MnICtcbiAgICAgICAgICAgICAgKGVkaXRhYmxlLnZhbHVlID8gJyBxLWNvbG9yLXBpY2tlcl9fcGFsZXR0ZS1yb3dzLS1lZGl0YWJsZScgOiAnJyksXG4gICAgICAgICAgICByb2xlOiAnZ3JvdXAnLFxuICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLmNvbG9yUGlja2VyPy5wYWxldHRlXG4gICAgICAgICAgfSxcbiAgICAgICAgICBjb21wdXRlZFBhbGV0dGUudmFsdWUubWFwKGZuKVxuICAgICAgICApXG4gICAgICBdXG4gICAgfVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gW2dldENvbnRlbnQoKV1cblxuICAgICAgaWYgKHByb3BzLm5hbWUgIT09IHZvaWQgMCAmJiAhcHJvcHMuZGlzYWJsZSkge1xuICAgICAgICBpbmplY3RGb3JtSW5wdXQoY2hpbGQsICdwdXNoJylcbiAgICAgIH1cblxuICAgICAgaWYgKCFwcm9wcy5ub0hlYWRlcikgY2hpbGQudW5zaGlmdChnZXRIZWFkZXIoKSlcbiAgICAgIGlmICghcHJvcHMubm9Gb290ZXIpIGNoaWxkLnB1c2goZ2V0Rm9vdGVyKCkpXG5cbiAgICAgIHJldHVybiBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICAgIC4uLmF0dHJpYnV0ZXMudmFsdWVcbiAgICAgICAgfSxcbiAgICAgICAgY2hpbGRcbiAgICAgIClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBjb21wdXRlZCwgZ2V0Q3VycmVudEluc3RhbmNlLCBoLCByZWYsIHNoYWxsb3dSZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUURpYWxvZyBmcm9tICcuLi9kaWFsb2cvUURpYWxvZy5qcydcbmltcG9ydCBRTWVudSBmcm9tICcuLi9tZW51L1FNZW51LmpzJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcbmltcG9ydCB1c2VBbmNob3IsIHtcbiAgdXNlQW5jaG9yUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtYW5jaG9yL3VzZS1hbmNob3IuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FQb3B1cFByb3h5JyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZUFuY2hvclByb3BzLFxuXG4gICAgYnJlYWtwb2ludDoge1xuICAgICAgdHlwZTogW1N0cmluZywgTnVtYmVyXSxcbiAgICAgIGRlZmF1bHQ6IDQ1MFxuICAgIH1cbiAgfSxcblxuICBlbWl0czogWydzaG93JywgJ2hpZGUnXSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCwgYXR0cnMgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3Qgc2hvd2luZyA9IHJlZihmYWxzZSlcbiAgICBjb25zdCBwb3B1cFJlZiA9IHNoYWxsb3dSZWYobnVsbClcbiAgICBjb25zdCBicmVha3BvaW50ID0gY29tcHV0ZWQoKCkgPT4gTnVtYmVyLnBhcnNlSW50KHByb3BzLmJyZWFrcG9pbnQsIDEwKSlcblxuICAgIGNvbnN0IHsgY2FuU2hvdyB9ID0gdXNlQW5jaG9yKHsgc2hvd2luZywgYXZvaWRFbWl0OiB0cnVlIH0pXG5cbiAgICBmdW5jdGlvbiBnZXRUeXBlKCkge1xuICAgICAgcmV0dXJuICRxLnNjcmVlbi53aWR0aCA8IGJyZWFrcG9pbnQudmFsdWUgfHxcbiAgICAgICAgJHEuc2NyZWVuLmhlaWdodCA8IGJyZWFrcG9pbnQudmFsdWVcbiAgICAgICAgPyAnZGlhbG9nJ1xuICAgICAgICA6ICdtZW51J1xuICAgIH1cblxuICAgIGNvbnN0IHR5cGUgPSByZWYoZ2V0VHlwZSgpKVxuXG4gICAgY29uc3QgcG9wdXBQcm9wcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICB0eXBlLnZhbHVlID09PSAnbWVudScgPyB7IG1heEhlaWdodDogJzk5dmgnIH0gOiB7fVxuICAgIClcblxuICAgIHdhdGNoKFxuICAgICAgKCkgPT4gZ2V0VHlwZSgpLFxuICAgICAgdmFsID0+IHtcbiAgICAgICAgaWYgKCFzaG93aW5nLnZhbHVlKSB0eXBlLnZhbHVlID0gdmFsXG4gICAgICB9XG4gICAgKVxuXG4gICAgZnVuY3Rpb24gb25TaG93KGV2dCkge1xuICAgICAgc2hvd2luZy52YWx1ZSA9IHRydWVcbiAgICAgIGVtaXQoJ3Nob3cnLCBldnQpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IaWRlKGV2dCkge1xuICAgICAgc2hvd2luZy52YWx1ZSA9IGZhbHNlXG4gICAgICB0eXBlLnZhbHVlID0gZ2V0VHlwZSgpXG4gICAgICBlbWl0KCdoaWRlJywgZXZ0KVxuICAgIH1cblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHNob3coZXZ0KSB7XG4gICAgICAgIGlmIChjYW5TaG93KGV2dCkpIHBvcHVwUmVmLnZhbHVlLnNob3coZXZ0KVxuICAgICAgfSxcbiAgICAgIGhpZGUoZXZ0KSB7XG4gICAgICAgIHBvcHVwUmVmLnZhbHVlLmhpZGUoZXZ0KVxuICAgICAgfSxcbiAgICAgIHRvZ2dsZShldnQpIHtcbiAgICAgICAgcG9wdXBSZWYudmFsdWUudG9nZ2xlKGV2dClcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgaW5qZWN0UHJvcChwcm94eSwgJ2N1cnJlbnRDb21wb25lbnQnLCAoKSA9PiAoe1xuICAgICAgdHlwZTogdHlwZS52YWx1ZSxcbiAgICAgIHJlZjogcG9wdXBSZWYudmFsdWVcbiAgICB9KSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0ge1xuICAgICAgICByZWY6IHBvcHVwUmVmLFxuICAgICAgICAuLi5wb3B1cFByb3BzLnZhbHVlLFxuICAgICAgICAuLi5hdHRycyxcbiAgICAgICAgb25TaG93LFxuICAgICAgICBvbkhpZGVcbiAgICAgIH1cblxuICAgICAgbGV0IGNvbXBvbmVudFxuXG4gICAgICBpZiAodHlwZS52YWx1ZSA9PT0gJ2RpYWxvZycpIHtcbiAgICAgICAgY29tcG9uZW50ID0gUURpYWxvZ1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29tcG9uZW50ID0gUU1lbnVcbiAgICAgICAgT2JqZWN0LmFzc2lnbihkYXRhLCB7XG4gICAgICAgICAgdGFyZ2V0OiBwcm9wcy50YXJnZXQsXG4gICAgICAgICAgY29udGV4dE1lbnU6IHByb3BzLmNvbnRleHRNZW51LFxuICAgICAgICAgIG5vUGFyZW50RXZlbnQ6IHRydWUsXG4gICAgICAgICAgc2VwYXJhdGVDbG9zZVBvcHVwOiB0cnVlXG4gICAgICAgIH0pXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKGNvbXBvbmVudCwgZGF0YSwgc2xvdHMuZGVmYXVsdClcbiAgICB9XG4gIH1cbn0pXG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJkcmFnZWxlbWVudFwiXG4gICAgICAgZHJhZ2dhYmxlPVwidHJ1ZVwiXG4gICAgICAgQGRyYWdzdGFydD1cIm9uRHJhZ1N0YXJ0KCRldmVudClcIj5cbiAgICA8c2xvdD5cbiAgICA8L3Nsb3Q+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICAvLyBEYXRhIHR5cGUgdGhhdCBpcyBzZW50IChtb21lbnQsIHByb3BlcnR5LCBldGMpXG4gICAgICB0eXBlOiB7XG4gICAgICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgICAgIGRlZmF1bHQ6IFwiXCJcbiAgICAgIH0sXG4gICAgICAvLyBEYXRhIHRvIHNlbmQgKG1vc3QgY29tbW9ubHkgYW4gZWxlbWVudCBpZClcbiAgICAgIGRhdGE6IHtcbiAgICAgICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICAgICAgZGVmYXVsdDogXCJcIlxuICAgICAgfVxuICB9KVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ1N0YXJ0IChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoZXZlbnQuZGF0YVRyYW5zZmVyKSB7XG4gICAgICAgICAgZXZlbnQuZGF0YVRyYW5zZmVyLnNldERhdGEoYHVwbXQvJHtwcm9wcy50eXBlfWAsIHByb3BzLmRhdGEpXG4gICAgICB9XG4gIH1cbjwvc2NyaXB0PlxuPHN0eWxlIHNjb3BlZD5cbiAgLmRyYWdlbGVtZW50IHtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8RHJhZ0VsZW1lbnRcbiAgICB0eXBlPVwiY29sb3JcIlxuICAgIDpkYXRhPVwiY29sb3IgPz8gJydcIj5cbiAgICA8cS1idG5cbiAgICAgIHNpemU9XCJ4c1wiXG4gICAgICBkZW5zZSBmbGF0IHJvdW5kXG4gICAgICBpY29uPVwiY29sb3JpemVcIj5cbiAgICAgIDxxLXBvcHVwLXByb3h5PlxuICAgICAgICA8cS1jb2xvclxuICAgICAgICAgIDpzdHlsZT1cInt3aWR0aDogJzI0MHB4J31cIlxuICAgICAgICAgIG5vLWhlYWRlclxuICAgICAgICAgIG5vLWZvb3RlclxuICAgICAgICAgIDpwYWxldHRlPVwic3RhbmRhcmRDb2xvckFycmF5XCJcbiAgICAgICAgICBkZWZhdWx0LXZpZXc9XCJwYWxldHRlXCJcbiAgICAgICAgICB2LW1vZGVsPVwiY29sb3JcIlxuICAgICAgICAgIC8+XG4gICAgICA8L3EtcG9wdXAtcHJveHk+XG4gICAgPC9xLWJ0bj5cbiAgPC9EcmFnRWxlbWVudD5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IERyYWdFbGVtZW50IGZyb20gJy4vRHJhZ0VsZW1lbnQudnVlJ1xuXG4gIGNvbnN0IGNvbG9yID0gZGVmaW5lTW9kZWw8c3RyaW5nIHwgbnVsbD4oKVxuXG4gIGNvbnN0IHN0YW5kYXJkQ29sb3JBcnJheSA9IFtcbiAgICAgIFwiIzk4MDAwMFwiLCBcIiNmZjAwMDBcIiwgXCIjZmY5OTAwXCIsIFwiI2ZmZmYwMFwiLCBcIiMwMGZmMDBcIiwgXCIjMDBmZmZmXCIsIFwiIzRhODZlOFwiLCBcIiMwMDAwZmZcIiwgXCIjOTkwMGZmXCIsIFwiI2ZmMDBmZlwiLFxuICAgICAgXCIjZTZiOGFmXCIsIFwiI2Y0Y2NjY1wiLCBcIiNmY2U1Y2RcIiwgXCIjZmZmMmNjXCIsIFwiI2Q5ZWFkM1wiLCBcIiNkMGUwZTNcIiwgXCIjYzlkYWY4XCIsIFwiI2NmZTJmM1wiLCBcIiNkOWQyZTlcIiwgXCIjZWFkMWRjXCIsXG4gICAgICBcIiNkZDdlNmJcIiwgXCIjZWE5OTk5XCIsIFwiI2Y5Y2I5Y1wiLCBcIiNmZmU1OTlcIiwgXCIjYjZkN2E4XCIsIFwiI2EyYzRjOVwiLCBcIiNhNGMyZjRcIiwgXCIjOWZjNWU4XCIsIFwiI2I0YTdkNlwiLCBcIiNkNWE2YmRcIixcbiAgICAgIFwiI2NjNDEyNVwiLCBcIiNlMDY2NjZcIiwgXCIjZjZiMjZiXCIsIFwiI2ZmZDk2NlwiLCBcIiM5M2M0N2RcIiwgXCIjNzZhNWFmXCIsIFwiIzZkOWVlYlwiLCBcIiM2ZmE4ZGNcIiwgXCIjOGU3Y2MzXCIsIFwiI2MyN2JhMFwiLFxuICAgICAgXCIjYTYxYzAwXCIsIFwiI2NjMDAwMFwiLCBcIiNlNjkxMzhcIiwgXCIjZjFjMjMyXCIsIFwiIzZhYTg0ZlwiLCBcIiM0NTgxOGVcIiwgXCIjM2M3OGQ4XCIsIFwiIzNkODVjNlwiLCBcIiM2NzRlYTdcIiwgXCIjYTY0ZDc5XCIsXG4gICAgICBcIiM4NTIwMGNcIiwgXCIjOTkwMDAwXCIsIFwiI2I0NWYwNlwiLCBcIiNiZjkwMDBcIiwgXCIjMzg3NjFkXCIsIFwiIzEzNGY1Y1wiLCBcIiMxMTU1Y2NcIiwgXCIjMGI1Mzk0XCIsIFwiIzM1MWM3NVwiLCBcIiM3NDFiNDdcIixcbiAgICAgIFwiIzViMGYwMFwiLCBcIiM2NjAwMDBcIiwgXCIjNzgzZjA0XCIsIFwiIzdmNjAwMFwiLCBcIiMyNzRlMTNcIiwgXCIjMGMzNDNkXCIsIFwiIzFjNDU4N1wiLCBcIiMwNzM3NjNcIiwgXCIjMjAxMjRkXCIsIFwiIzRjMTEzMFwiLFxuICAgICAgXCIjMDAwMDAwXCIsIFwiIzQzNDM0M1wiLCBcIiM2NjY2NjZcIiwgXCIjOTk5OTk5XCIsIFwiI2I3YjdiN1wiLCBcIiNjY2NjY2NcIiwgXCIjZDlkOWQ5XCIsIFwiI2VmZWZlZlwiLCBcIiNmM2YzZjNcIiwgXCIjZmZmZmZmXCJcbiAgXVxuPC9zY3JpcHQ+XG5cbjxzdHlsZT5cbiAgLnEtY29sb3ItcGlja2VyX19jdWJlICB7XG4gICAgd2lkdGg6IDglICFpbXBvcnRhbnQ7XG4gICAgaGVpZ2h0OiA4JSAhaW1wb3J0YW50O1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjYmJiO1xuICAgIG1hcmdpbjogMnB4O1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgfVxuICAucS1jb2xvci1waWNrZXJfX2N1YmU6bGFzdC1jaGlsZCAge1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIH1cbiAgLnEtY29sb3ItcGlja2VyX19jdWJlOmxhc3Qtb2YtdHlwZTo6YWZ0ZXIgIHtcbiAgICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICBpbnNldDogMDsgLyogRmlsbHMgdGhlIGVudGlyZSBkaXYgKi9cbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHJlZDtcbiAgICAgIC8qIFRoZSBQb2x5Z29uIFBvaW50cyBmb3IgYW4gJ1gnIHNoYXBlICovXG4gICAgICBjbGlwLXBhdGg6IHBvbHlnb24oMTAlIDAlLCAwJSAxMCUsIDQwJSA1MCUsIDAlIDkwJSwgMTAlIDEwMCUsIDUwJSA2MCUsIDkwJSAxMDAlLCAxMDAlIDkwJSwgNjAlIDUwJSwgMTAwJSAxMCUsIDkwJSAwJSwgNTAlIDQwJSk7XG4gIH1cbiAgLnEtY29sb3ItcGlja2VyX19jdWJlOmhvdmVyICB7XG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMSk7XG4gICAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGVhc2Utb3V0O1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiZHJvcHpvbmVcIlxuICAgICAgIEBkcm9wPVwib25Ecm9wKCRldmVudClcIlxuICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwib25EcmFnT3ZlcigkZXZlbnQpXCJcbiAgICAgICBAZHJhZ2xlYXZlLnByZXZlbnQ9XCJvbkRyYWdMZWF2ZSgkZXZlbnQpXCJcbiAgICAgICBAZHJhZ2VudGVyLnByZXZlbnQ+XG4gICAgPHNsb3Q+PC9zbG90PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0cyhbICdhbm5vdGF0aW9uJywgJ2Rlc2NyaXB0ZW0nLCAnc2VsZWN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbG9yJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ21vbWVudCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICdwcm9qZWN0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ2RldGFjaGVkbW9kZWwnLCAnc3BlY2lmaWNzeW5jaHJvbmljbW9kZWwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknLCAnZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBdKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgZGF0YToge1xuICAgICAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgICAgICBkZWZhdWx0OiBcIlwiXG4gICAgICB9LFxuICAgICAgLy8gRGF0YSB0eXBlcyB0aGF0IGFyZSBzdXBwb3NlZCB0byBiZSB2YWxpZC5cbiAgICAgIC8vIFNwYWNlLXNlcGFyYXRlZCBsaXN0IG9mIGRhdGEtdHlwZXNcbiAgICAgIHR5cGVzOiB7XG4gICAgICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgICAgIGRlZmF1bHQ6IFwiXCJcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCB2YWxpZFR5cGVzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIHByb3BzLnR5cGVzLnNwbGl0KC8gKy8pXG4gIH0pXG5cbiAgZnVuY3Rpb24gaGFzVmFsaWRUeXBlIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoIXZhbGlkVHlwZXMudmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgfVxuICAgICAgaWYgKCFldmVudC5kYXRhVHJhbnNmZXIpIHtcbiAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgIH1cbiAgICAgIGNvbnN0IHR5cGVzID0gWyAuLi5ldmVudC5kYXRhVHJhbnNmZXIudHlwZXMgXVxuICAgICAgZm9yIChjb25zdCB0IG9mIHZhbGlkVHlwZXMudmFsdWUpIHtcbiAgICAgICAgICBpZiAodHlwZXMuaW5jbHVkZXModCkpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ092ZXIgKGV2ZW50OiBEcmFnRXZlbnQpIHtcbiAgICAgIGlmIChoYXNWYWxpZFR5cGUoZXZlbnQpICYmIGV2ZW50LmN1cnJlbnRUYXJnZXQpIHtcbiAgICAgICAgICAoZXZlbnQuY3VycmVudFRhcmdldCBhcyBIVE1MRWxlbWVudCkuY2xhc3NMaXN0LmFkZCgnaXNfZHJvcHBhYmxlJylcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ0xlYXZlIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoZXZlbnQuY3VycmVudFRhcmdldCkge1xuICAgICAgICAgIChldmVudC5jdXJyZW50VGFyZ2V0IGFzIEhUTUxFbGVtZW50KS5jbGFzc0xpc3QucmVtb3ZlKCdpc19kcm9wcGFibGUnKVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gb25Ecm9wIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBvbkRyYWdMZWF2ZShldmVudClcbiAgICAgIGNvbnN0IGR0ID0gZXZlbnQuZGF0YVRyYW5zZmVyXG4gICAgICBpZiAoIWR0KSB7XG4gICAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICAvLyBXZSBoYW5kbGUgZHJhZyB0eXBlcyB0aGF0IGFyZSBpbiB0aGUgZm9ybSB1cG10L0VMRU1FTlRfTkFNRVxuICAgICAgZm9yIChjb25zdCBkcmFnVHlwZSBvZiBkdC50eXBlcykge1xuICAgICAgICAgIGlmIChkcmFnVHlwZS5zdGFydHNXaXRoKCd1cG10LycpKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHBheWxvYWQgPSBkdC5nZXREYXRhKGRyYWdUeXBlKVxuICAgICAgICAgICAgICBjb25zdCBpdGVtVHlwZSA9IGRyYWdUeXBlLnJlcGxhY2UoJ3VwbXQvJywgJycpXG4gICAgICAgICAgICAgIGVtaXQoKGl0ZW1UeXBlIGFzIGFueSksIHBheWxvYWQsIHByb3BzLmRhdGEsIGV2ZW50KVxuICAgICAgICAgIH1cbiAgICAgIH1cbiAgfVxuPC9zY3JpcHQ+XG48c3R5bGU+XG4gIC5kcm9wem9uZSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgIH1cbiAgLmRyb3B6b25lLmNvbHVtbiB7XG4gICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cbiAgLmRyb3B6b25lLmVtcHR5LXBhZGRpbmcge1xuICAgICAgbWFyZ2luLWJvdHRvbTogNHB4O1xuICAgICAgcGFkZGluZzogNHB4O1xuICB9XG4gIC5kcm9wem9uZS5kZWZhdWx0LWhlaWdodCB7XG4gICAgICBtaW4taGVpZ2h0OiB2YXIoLS1oZWFkZXItaGVpZ2h0KTtcbiAgfVxuICAuaXNfZHJvcHBhYmxlIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICNlZWU7XG4gICAgICBib3JkZXI6IDFweCBkYXNoZWQgZ3JleTtcbiAgfVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJpc0FjdGl2ZSIsImgiLCJ2IiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9yZW5kZXJTbG90IiwiX3VzZU1vZGVsIiwiX2NyZWF0ZUJsb2NrIiwiX2NyZWF0ZVZOb2RlIiwiX3dpdGhDdHgiLCJfd2l0aE1vZGlmaWVycyJdLCJtYXBwaW5ncyI6Ijs7O0FBd0JBLFNBQVMsa0JBQWtCLE9BQU8sS0FBSyxVQUFVO0FBQy9DLFFBQU0sTUFBTSxXQUFXLENBQUMsUUFBUSxPQUFPLElBQUksQ0FBQyxPQUFPLFFBQVE7QUFFM0QsU0FBTyxZQUFZLE1BQU0sSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLENBQUMsR0FBRyxRQUFRLFNBQVMsS0FBSyxLQUFLLEVBQUU7QUFDMUU7QUFFQSxTQUFTLGlCQUFpQixhQUFhLGVBQWU7QUFDcEQsYUFBVyxPQUFPLGFBQWE7QUFDN0IsUUFBSSxZQUFZLEdBQUcsTUFBTSxjQUFjLEdBQUcsR0FBRztBQUMzQyxhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxTQUFPO0FBQ1Q7QUFFQSxNQUFNLGNBQWMsQ0FBQyxRQUFRLFVBQVUsU0FBUyxTQUFTO0FBRXpELE1BQUEsUUFBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsWUFBWSxDQUFDLFFBQVEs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VUFBVSxXQUFXLFVBQVUsS0FBSyxJQUFJLE9BQ3pELElBQUksSUFBSSxJQUFJLEtBQ1osSUFBSSxJQUFJLElBQUksS0FDWixJQUFJLElBQUksSUFBSSxLQUNaLElBQUksS0FBSyxVQUFVLElBQUksVUFBVSxJQUFJLFNBQVMsVUFBVSxLQUN4RCxJQUFJLEtBQUssVUFBVSxJQUFJLFVBQVUsSUFBSSxTQUFTLFVBQVUsS0FDeEQsSUFBSSxLQUFLLFVBQVUsSUFBSSxVQUFVLElBQUksU0FBUyxVQUFVO0FBQzFELFNBQU8sU0FBUyxJQUFJLFNBQVMsSUFBSSxTQUFTO0FBQzVDO0FDN0tBLE1BQU0sVUFBVTtBQUFBLEVBQ2Q7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNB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RCxhQUFTLGFBQWMsT0FBa0I7QUFDckMsVUFBSSxDQUFDLFdBQVcsT0FBTztBQUNuQixlQUFPO0FBQUEsTUFDWDtBQUNBLFVBQUksQ0FBQyxNQUFNLGNBQWM7QUFDckIsZUFBTztBQUFBLE1BQ1g7QUFDQSxZQUFNLFFBQVEsQ0FBRSxHQUFHLE1BQU0sYUFBYSxLQUFNO0FBQzVDLGlCQUFXLEtBQUssV0FBVyxPQUFPO0FBQzlCLFlBQUksTUFBTSxTQUFTLENBQUMsR0FBRztBQUNuQixpQkFBTztBQUFBLFFBQ1g7QUFBQSxNQUNKO0FBQ0EsYUFBTztBQUFBLElBQ1g7QUFFQSxhQUFTLFdBQVksT0FBa0I7QUFDbkMsVUFBSSxhQUFhLEtBQUssS0FBSyxNQUFNLGVBQWU7QUFDM0MsY0FBTSxjQUE4QixVQUFVLElBQUksY0FBYztBQUFBLE1BQ3JFO0FBQUEsSUFDSjtBQUVBLGFBQVMsWUFBYSxPQUFrQjtBQUNwQyxVQUFJLE1BQU0sZUFBZTtBQUNwQixjQUFNLGNBQThCLFVBQVUsT0FBTyxjQUFjO0FBQUEsTUFDeEU7QUFBQSxJQUNKO0FBRUEsYUFBUyxPQUFRLE9BQWtCO0FBQy9CLGtCQUFZLEtBQUs7QUFDakIsWUFBTSxLQUFLLE1BQU07QUFDakIsVUFBSSxDQUFDLElBQUk7QUFDTDtBQUFBLE1BQ0o7QUFFQSxpQkFBVyxZQUFZLEdBQUcsT0FBTztBQUM3QixZQUFJLFNBQVMsV0FBVyxPQUFPLEdBQUc7QUFDOUIsZ0JBQU0sVUFBVSxHQUFHLFFBQVEsUUFBUTtBQUNuQyxnQkFBTSxXQUFXLFNBQVMsUUFBUSxTQUFTLEVBQUU7QUFDN0MsZUFBTSxVQUFrQixTQUFTLE1BQU0sTUFBTSxLQUFLO0FBQUEsUUFDdEQ7QUFBQSxNQUNKO0FBQUEsSUFDSjs7Ozs7OztzQkEvRUFKLG1CQU1NLE9BQUE7QUFBQSxJQU5ELE9BQU07QUFBQSxJQUNMLFFBQUksT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsQ0FBQSxXQUFFLE9BQUEsT0FBTyxNQUFNO0FBQUEsSUFDbkIsWUFBUSxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFBQU0sY0FBQSxDQUFBLFdBQVUsT0FBQSxXQUFXLE1BQU0sR0FBQSxDQUFBLFNBQUEsQ0FBQTtBQUFBLElBQ25DLGFBQVMsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUFBLGNBQUEsQ0FBQSxXQUFVLE9BQUEsWUFBWSxNQUFNLEdBQUEsQ0FBQSxTQUFBLENBQUE7QUFBQSxJQUNyQyxhQUFTLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBQSxjQUFWLE1BQUE7QUFBQSxJQUFBLEdBQWtCLENBQUEsU0FBQSxDQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEsSUFDckJMLFdBQWEsS0FBQSxRQUFBLFNBQUE7QUFBQSxFQUFBLEdBQUEsRUFBQTs7OyIsInhfZ29vZ2xlX2lnbm9yZUxpc3QiOlswLDEsMiwzLDQsNSw2LDcsOCw5LDEwLDExXX0=
