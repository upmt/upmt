import { c as createComponent, ay as useFieldEmits, az as useFieldProps, aA as useField, aB as useFieldState, v as getCurrentInstance, r as ref, s as shallowRef, b as computed, w as watch, aC as debounce, n as useQuasar, aD as onBeforeMount, ar as onDeactivated, as as onActivated, D as onBeforeUnmount, h, ap as nextTick, aE as noop, M as useFormProps, aF as fieldValueIsFilled, aG as useKeyComposition, aH as isDeepEqual, aI as shouldIgnoreKey, aJ as prevent, ae as stopAndPrevent, aK as onBeforeUpdate, aL as onUpdated, a2 as onMounted, af as QIcon, aM as useFormInputNameAttr, aN as stop, j as isKeyCode, aO as QDialog, g as getPortalProxy, aP as getParentProxy, e as hMergeSlot } from "./index-CJavRn58.js";
import { Q as QChip, a as QItemLabel } from "./QItemLabel-m8EnooTs.js";
import { h as useHoverProps, n as normalizeToInterval, i as useHover, Q as QMenu, g as QItemSection, e as QItem } from "./format-BICxIg1m.js";
const QField = /* @__PURE__ */ createComponent({
  name: "QField",
  inheritAttrs: false,
  props: {
    ...useFieldProps,
    tag: {
      type: String,
      default: "label"
    }
  },
  emits: useFieldEmits,
  setup() {
    return useField(useFieldState({ tagProp: true }));
  }
});
const aggBucketSize = 1e3;
const scrollToEdges = [
  "start",
  "center",
  "end",
  "start-force",
  "center-force",
  "end-force"
];
const filterProto = Array.prototype.filter;
const setOverflowAnchor = window.getComputedStyle(document.body).overflowAnchor === void 0 ? noop : function setOverflowAnchor2(contentEl, index) {
  if (contentEl === null) return;
  if (contentEl._qOverflowAnimationFrame !== void 0) {
    cancelAnimationFrame(contentEl._qOverflowAnimationFrame);
  }
  contentEl._qOverflowAnimationFrame = requestAnimationFrame(() => {
    if (contentEl === null) return;
    contentEl._qOverflowAnimationFrame = void 0;
    const children = contentEl.children || [];
    filterProto.call(children, (el2) => el2.dataset && el2.dataset.qVsAnchor !== void 0).forEach((el2) => {
      delete el2.dataset.qVsAnchor;
    });
    const el = children[index];
    if (el?.dataset) {
      el.dataset.qVsAnchor = "";
    }
  });
};
function sumFn(acc, item) {
  return acc + item;
}
function getScrollDetails(parent, child, beforeRef, afterRef, horizontal, rtl, stickyStart, stickyEnd) {
  const parentCalc = parent === window ? document.scrollingElement || document.documentElement : parent, propRectSize = horizontal ? "width" : "height", details = {
    scrollStart: 0,
    scrollViewSize: -stickyStart - stickyEnd,
    scrollMaxSize: 0,
    offsetStart: -stickyStart,
    offsetEnd: -stickyEnd
  };
  if (horizontal) {
    if (parent === window) {
      details.scrollStart = window.scrollX;
      details.scrollViewSize += document.documentElement.clientWidth;
    } else {
      details.scrollStart = parentCalc.scrollLeft;
      details.scrollViewSize += parentCalc.clientWidth;
    }
    details.scrollMaxSize = parentCalc.scrollWidth;
    if (rtl) {
      details.scrollStart = -details.scrollStart;
    }
  } else {
    if (parent === window) {
      details.scrollStart = window.scrollY;
      details.scrollViewSize += document.documentElement.clientHeight;
    } else {
      details.scrollStart = parentCalc.scrollTop;
      details.scrollViewSize += parentCalc.clientHeight;
    }
    details.scrollMaxSize = parentCalc.scrollHeight;
  }
  if (beforeRef !== null) {
    for (let el = beforeRef.previousElementSibling; el !== null; el = el.previousElementSibling) {
      if (!el.classList.contains("q-virtual-scroll--skip")) {
        details.offsetStart += el.getBoundingClientRect()[propRectSize];
      }
    }
  }
  if (afterRef !== null) {
    for (let el = afterRef.nextElementSibling; el !== null; el = el.nextElementSibling) {
      if (!el.classList.contains("q-virtual-scroll--skip")) {
        details.offsetEnd += el.getBoundingClientRect()[propRectSize];
      }
    }
  }
  if (child !== parent) {
    const parentRect = parentCalc.getBoundingClientRect(), childRect = child.getBoundingClientRect();
    if (horizontal) {
      details.offsetStart += childRect.left - parentRect.left;
      details.offsetEnd -= childRect.width;
    } else {
      details.offsetStart += childRect.top - parentRect.top;
      details.offsetEnd -= childRect.height;
    }
    if (parent !== window) {
      details.offsetStart += details.scrollStart;
    }
    details.offsetEnd += details.scrollMaxSize - details.offsetStart;
  }
  return details;
}
function setScroll(parent, scroll, horizontal, rtl) {
  if (scroll === "end") {
    scroll = (parent === window ? document.body : parent)[horizontal ? "scrollWidth" : "scrollHeight"];
  }
  if (parent === window) {
    let left, top;
    if (horizontal) {
      if (rtl) {
        scroll = -scroll;
      }
      left = scroll;
      top = window.scrollY;
    } else {
      left = window.scrollX;
      top = scroll;
    }
    window.scrollTo({ left, top, behavior: "instant" });
  } else if (horizontal) {
    if (rtl) {
      scroll = -scroll;
    }
    parent.scrollTo({ left: scroll, behavior: "instant" });
  } else {
    parent.scrollTo({ top: scroll, behavior: "instant" });
  }
}
function sumSize(sizeAgg, size, from, to) {
  if (from >= to) {
    return 0;
  }
  const lastTo = size.length, fromAgg = Math.floor(from / aggBucketSize), toAgg = Math.floor((to - 1) / aggBucketSize) + 1;
  let total = 0;
  for (let i = fromAgg; i < toAgg; i++) {
    total += sizeAgg[i];
  }
  if (from % aggBucketSize !== 0) {
    for (let i = fromAgg * aggBucketSize; i < from; i++) {
      total -= size[i];
    }
  }
  if (to % aggBucketSize !== 0 && to !== lastTo) {
    const end = Math.min(toAgg * aggBucketSize, lastTo);
    for (let i = to; i < end; i++) {
      total -= size[i];
    }
  }
  return total;
}
const commonVirtScrollProps = {
  virtualScrollSliceSize: {
    type: [Number, String],
    default: 10
  },
  virtualScrollSliceRatioBefore: {
    type: [Number, String],
    default: 1
  },
  virtualScrollSliceRatioAfter: {
    type: [Number, String],
    default: 1
  },
  virtualScrollItemSize: {
    type: [Number, String],
    default: 24
  },
  virtualScrollStickySizeStart: {
    type: [Number, String],
    default: 0
  },
  virtualScrollStickySizeEnd: {
    type: [Number, String],
    default: 0
  },
  tableColspan: [Number, String]
};
const commonVirtScrollPropsList = Object.keys(commonVirtScrollProps);
const useVirtualScrollProps = {
  virtualScrollHorizontal: Boolean,
  onVirtualScroll: Function,
  ...commonVirtScrollProps
};
function useVirtualScroll({
  virtualScrollLength,
  getVirtualScrollTarget,
  getVirtualScrollEl,
  virtualScrollItemSizeComputed
  // optional
}) {
  const vm = getCurrentInstance();
  const { props, emit, proxy } = vm;
  const $q = useQuasar();
  let prevScrollStart, prevToIndex, localScrollViewSize, virtualScrollSizesAgg = [], virtualScrollSizes;
  const virtualScrollPaddingBefore = ref(0);
  const virtualScrollPaddingAfter = ref(0);
  const virtualScrollSliceSizeComputed = ref({});
  const beforeRef = shallowRef(null);
  const afterRef = shallowRef(null);
  const contentRef = shallowRef(null);
  const virtualScrollSliceRange = ref({ from: 0, to: 0 });
  const colspanAttr = computed(
    () => props.tableColspan !== void 0 ? props.tableColspan : 100
  );
  if (virtualScrollItemSizeComputed === void 0) {
    virtualScrollItemSizeComputed = computed(() => props.virtualScrollItemSize);
  }
  const needsReset = computed(
    () => virtualScrollItemSizeComputed.value + ";" + props.virtualScrollHorizontal
  );
  const needsSliceRecalc = computed(
    () => needsReset.value + ";" + props.virtualScrollSliceRatioBefore + ";" + props.virtualScrollSliceRatioAfter
  );
  watch(needsSliceRecalc, () => {
    setVirtualScrollSize();
  });
  watch(needsReset, reset);
  function reset() {
    localResetVirtualScroll(prevToIndex, true);
  }
  function refresh(toIndex) {
    localResetVirtualScroll(toIndex === void 0 ? prevToIndex : toIndex);
  }
  function scrollTo(toIndex, edge) {
    const scrollEl = getVirtualScrollTarget();
    if (scrollEl === void 0 || scrollEl === null || scrollEl.nodeType === 8) {
      return;
    }
    onVirtualScrollEvt.cancel();
    const scrollDetails = getScrollDetails(
      scrollEl,
      getVirtualScrollEl(),
      beforeRef.value,
      afterRef.value,
      props.virtualScrollHorizontal,
      $q.lang.rtl,
      props.virtualScrollStickySizeStart,
      props.virtualScrollStickySizeEnd
    );
    if (localScrollViewSize !== scrollDetails.scrollViewSize) {
      setVirtualScrollSize(scrollDetails.scrollViewSize);
    }
    setVirtualScrollSliceRange(
      scrollEl,
      scrollDetails,
      Math.min(
        virtualScrollLength.value - 1,
        Math.max(0, Number.parseInt(toIndex, 10) || 0)
      ),
      0,
      scrollToEdges.includes(edge) ? edge : prevToIndex !== -1 && toIndex > prevToIndex ? "end" : "start"
    );
  }
  function localOnVirtualScrollEvt() {
    const scrollEl = getVirtualScrollTarget();
    if (scrollEl === void 0 || scrollEl === null || scrollEl.nodeType === 8) {
      return;
    }
    const scrollDetails = getScrollDetails(
      scrollEl,
      getVirtualScrollEl(),
      beforeRef.value,
      afterRef.value,
      props.virtualScrollHorizontal,
      $q.lang.rtl,
      props.virtualScrollStickySizeStart,
      props.virtualScrollStickySizeEnd
    ), listLastIndex = virtualScrollLength.value - 1, listEndOffset = scrollDetails.scrollMaxSize - scrollDetails.offsetStart - scrollDetails.offsetEnd - virtualScrollPaddingAfter.value;
    if (prevScrollStart === scrollDetails.scrollStart) return;
    if (scrollDetails.scrollMaxSize <= 0) {
      setVirtualScrollSliceRange(scrollEl, scrollDetails, 0, 0);
      return;
    }
    if (localScrollViewSize !== scrollDetails.scrollViewSize) {
      setVirtualScrollSize(scrollDetails.scrollViewSize);
    }
    updateVirtualScrollSizes(virtualScrollSliceRange.value.from);
    const scrollMaxStart = Math.floor(
      scrollDetails.scrollMaxSize - Math.max(scrollDetails.scrollViewSize, scrollDetails.offsetEnd) - Math.min(
        virtualScrollSizes[listLastIndex],
        scrollDetails.scrollViewSize / 2
      )
    );
    if (scrollMaxStart > 0 && Math.ceil(scrollDetails.scrollStart) >= scrollMaxStart) {
      setVirtualScrollSliceRange(
        scrollEl,
        scrollDetails,
        listLastIndex,
        scrollDetails.scrollMaxSize - scrollDetails.offsetEnd - virtualScrollSizesAgg.reduce(sumFn, 0)
      );
      return;
    }
    let toIndex = 0, listOffset = scrollDetails.scrollStart - scrollDetails.offsetStart, offset = listOffset;
    if (listOffset <= listEndOffset && listOffset + scrollDetails.scrollViewSize >= virtualScrollPaddingBefore.value) {
      listOffset -= virtualScrollPaddingBefore.value;
      toIndex = virtualScrollSliceRange.value.from;
      offset = listOffset;
    } else {
      for (let j = 0; listOffset >= virtualScrollSizesAgg[j] && toIndex < listLastIndex; j++) {
        listOffset -= virtualScrollSizesAgg[j];
        toIndex += aggBucketSize;
      }
    }
    while (listOffset > 0 && toIndex < listLastIndex) {
      listOffset -= virtualScrollSizes[toIndex];
      if (listOffset > -scrollDetails.scrollViewSize) {
        toIndex++;
        offset = listOffset;
      } else {
        offset = virtualScrollSizes[toIndex] + listOffset;
      }
    }
    setVirtualScrollSliceRange(scrollEl, scrollDetails, toIndex, offset);
  }
  function setVirtualScrollSliceRange(scrollEl, scrollDetails, toIndex, offset, align) {
    const alignForce = typeof align === "string" && align.includes("-force");
    const alignEnd = alignForce ? align.replace("-force", "") : align;
    const alignRange = alignEnd !== void 0 ? alignEnd : "start";
    let from = Math.max(
      0,
      toIndex - virtualScrollSliceSizeComputed.value[alignRange]
    ), to = from + virtualScrollSliceSizeComputed.value.total;
    if (to > virtualScrollLength.value) {
      to = virtualScrollLength.value;
      from = Math.max(0, to - virtualScrollSliceSizeComputed.value.total);
    }
    prevScrollStart = scrollDetails.scrollStart;
    const rangeChanged = from !== virtualScrollSliceRange.value.from || to !== virtualScrollSliceRange.value.to;
    if (!rangeChanged && alignEnd === void 0) {
      emitScroll(toIndex);
      return;
    }
    const { activeElement } = document;
    const contentEl = contentRef.value;
    if (rangeChanged && contentEl !== null && contentEl !== activeElement && contentEl.contains(activeElement)) {
      contentEl.addEventListener("focusout", onBlurRefocusFn);
      setTimeout(() => {
        contentEl?.removeEventListener("focusout", onBlurRefocusFn);
      }, 0);
    }
    setOverflowAnchor(contentEl, toIndex - from);
    const sizeBefore = alignEnd !== void 0 ? virtualScrollSizes.slice(from, toIndex).reduce(sumFn, 0) : 0;
    if (rangeChanged) {
      const tempTo = to >= virtualScrollSliceRange.value.from && from <= virtualScrollSliceRange.value.to ? virtualScrollSliceRange.value.to : to;
      virtualScrollSliceRange.value = { from, to: tempTo };
      virtualScrollPaddingBefore.value = sumSize(
        virtualScrollSizesAgg,
        virtualScrollSizes,
        0,
        from
      );
      virtualScrollPaddingAfter.value = sumSize(
        virtualScrollSizesAgg,
        virtualScrollSizes,
        to,
        virtualScrollLength.value
      );
      requestAnimationFrame(() => {
        if (virtualScrollSliceRange.value.to !== to && prevScrollStart === scrollDetails.scrollStart) {
          virtualScrollSliceRange.value = {
            from: virtualScrollSliceRange.value.from,
            to
          };
          virtualScrollPaddingAfter.value = sumSize(
            virtualScrollSizesAgg,
            virtualScrollSizes,
            to,
            virtualScrollLength.value
          );
        }
      });
    }
    requestAnimationFrame(() => {
      if (prevScrollStart !== scrollDetails.scrollStart) return;
      if (rangeChanged) {
        updateVirtualScrollSizes(from);
      }
      const sizeAfter = virtualScrollSizes.slice(from, toIndex).reduce(sumFn, 0), posStart = sizeAfter + scrollDetails.offsetStart + virtualScrollPaddingBefore.value, posEnd = posStart + virtualScrollSizes[toIndex];
      let scrollPosition = posStart + offset;
      if (alignEnd !== void 0) {
        const sizeDiff = sizeAfter - sizeBefore;
        const scrollStart = scrollDetails.scrollStart + sizeDiff;
        scrollPosition = !alignForce && scrollStart < posStart && posEnd < scrollStart + scrollDetails.scrollViewSize ? scrollStart : alignEnd === "end" ? posEnd - scrollDetails.scrollViewSize : posStart - (alignEnd === "start" ? 0 : Math.round(
          (scrollDetails.scrollViewSize - virtualScrollSizes[toIndex]) / 2
        ));
      }
      prevScrollStart = scrollPosition;
      setScroll(
        scrollEl,
        scrollPosition,
        props.virtualScrollHorizontal,
        $q.lang.rtl
      );
      emitScroll(toIndex);
    });
  }
  function updateVirtualScrollSizes(from) {
    const contentEl = contentRef.value;
    if (contentEl) {
      const children = filterProto.call(
        contentEl.children,
        (el) => el.classList && !el.classList.contains("q-virtual-scroll--skip")
      ), childrenLength = children.length, sizeFn = props.virtualScrollHorizontal ? (el) => el.getBoundingClientRect().width : (el) => el.getBoundingClientRect().height;
      let index = from, size, diff;
      for (let i = 0; i < childrenLength; ) {
        size = sizeFn(children[i]);
        i++;
        while (i < childrenLength && children[i].classList.contains("q-virtual-scroll--with-prev")) {
          size += sizeFn(children[i]);
          i++;
        }
        diff = size - virtualScrollSizes[index];
        if (diff !== 0) {
          virtualScrollSizes[index] += diff;
          virtualScrollSizesAgg[Math.floor(index / aggBucketSize)] += diff;
        }
        index++;
      }
    }
  }
  function onBlurRefocusFn() {
    contentRef.value?.focus({ preventScroll: true });
  }
  function localResetVirtualScroll(toIndex, fullReset) {
    const defaultSize = Number(virtualScrollItemSizeComputed.value);
    if (fullReset || !Array.isArray(virtualScrollSizes)) {
      virtualScrollSizes = [];
    }
    const oldVirtualScrollSizesLength = virtualScrollSizes.length;
    virtualScrollSizes.length = virtualScrollLength.value;
    for (let i = virtualScrollLength.value - 1; i >= oldVirtualScrollSizesLength; i--) {
      virtualScrollSizes[i] = defaultSize;
    }
    const jMax = Math.floor((virtualScrollLength.value - 1) / aggBucketSize);
    virtualScrollSizesAgg = [];
    for (let j = 0; j <= jMax; j++) {
      let size = 0;
      const iMax = Math.min((j + 1) * aggBucketSize, virtualScrollLength.value);
      for (let i = j * aggBucketSize; i < iMax; i++) {
        size += virtualScrollSizes[i];
      }
      virtualScrollSizesAgg.push(size);
    }
    prevToIndex = -1;
    prevScrollStart = void 0;
    virtualScrollPaddingBefore.value = sumSize(
      virtualScrollSizesAgg,
      virtualScrollSizes,
      0,
      virtualScrollSliceRange.value.from
    );
    virtualScrollPaddingAfter.value = sumSize(
      virtualScrollSizesAgg,
      virtualScrollSizes,
      virtualScrollSliceRange.value.to,
      virtualScrollLength.value
    );
    if (toIndex >= 0) {
      updateVirtualScrollSizes(virtualScrollSliceRange.value.from);
      nextTick(() => {
        scrollTo(toIndex);
      });
    } else {
      onVirtualScrollEvt();
    }
  }
  function setVirtualScrollSize(scrollViewSize) {
    if (scrollViewSize === void 0 && typeof window !== "undefined") {
      const scrollEl = getVirtualScrollTarget();
      if (scrollEl !== void 0 && scrollEl !== null && scrollEl.nodeType !== 8) {
        scrollViewSize = getScrollDetails(
          scrollEl,
          getVirtualScrollEl(),
          beforeRef.value,
          afterRef.value,
          props.virtualScrollHorizontal,
          $q.lang.rtl,
          props.virtualScrollStickySizeStart,
          props.virtualScrollStickySizeEnd
        ).scrollViewSize;
      }
    }
    localScrollViewSize = scrollViewSize;
    const virtualScrollSliceRatioBefore = Number.parseFloat(props.virtualScrollSliceRatioBefore) || 0;
    const virtualScrollSliceRatioAfter = Number.parseFloat(props.virtualScrollSliceRatioAfter) || 0;
    const multiplier = 1 + virtualScrollSliceRatioBefore + virtualScrollSliceRatioAfter;
    const view = scrollViewSize === void 0 || scrollViewSize <= 0 ? 1 : Math.ceil(scrollViewSize / virtualScrollItemSizeComputed.value);
    const baseSize = Math.max(
      1,
      view,
      Math.ceil(
        (props.virtualScrollSliceSize > 0 ? props.virtualScrollSliceSize : 10) / multiplier
      )
    );
    virtualScrollSliceSizeComputed.value = {
      total: Math.ceil(baseSize * multiplier),
      start: Math.ceil(baseSize * virtualScrollSliceRatioBefore),
      center: Math.ceil(baseSize * (0.5 + virtualScrollSliceRatioBefore)),
      end: Math.ceil(baseSize * (1 + virtualScrollSliceRatioBefore)),
      view
    };
  }
  function padVirtualScroll(tag, content, contentAttrs) {
    const paddingSize = props.virtualScrollHorizontal ? "width" : "height";
    const style = {
      ["--q-virtual-scroll-item-" + paddingSize]: virtualScrollItemSizeComputed.value + "px"
    };
    return [
      tag === "tbody" ? h(
        tag,
        {
          class: "q-virtual-scroll__padding",
          key: "before",
          ref: beforeRef,
          "aria-hidden": "true"
        },
        [
          h("tr", [
            h("td", {
              style: {
                [paddingSize]: `${virtualScrollPaddingBefore.value}px`,
                ...style
              },
              colspan: colspanAttr.value
            })
          ])
        ]
      ) : h(tag, {
        class: "q-virtual-scroll__padding",
        key: "before",
        ref: beforeRef,
        "aria-hidden": "true",
        style: {
          [paddingSize]: `${virtualScrollPaddingBefore.value}px`,
          ...style
        }
      }),
      h(
        tag,
        {
          class: "q-virtual-scroll__content",
          key: "content",
          ref: contentRef,
          tabindex: -1,
          ...contentAttrs
        },
        content.flat()
      ),
      tag === "tbody" ? h(
        tag,
        {
          class: "q-virtual-scroll__padding",
          key: "after",
          ref: afterRef,
          "aria-hidden": "true"
        },
        [
          h("tr", [
            h("td", {
              style: {
                [paddingSize]: `${virtualScrollPaddingAfter.value}px`,
                ...style
              },
              colspan: colspanAttr.value
            })
          ])
        ]
      ) : h(tag, {
        class: "q-virtual-scroll__padding",
        key: "after",
        ref: afterRef,
        "aria-hidden": "true",
        style: {
          [paddingSize]: `${virtualScrollPaddingAfter.value}px`,
          ...style
        }
      })
    ];
  }
  function emitScroll(index) {
    if (prevToIndex !== index) {
      if (props.onVirtualScroll !== void 0) {
        emit("virtualScroll", {
          index,
          from: virtualScrollSliceRange.value.from,
          to: virtualScrollSliceRange.value.to - 1,
          direction: index < prevToIndex ? "decrease" : "increase",
          ref: proxy
        });
      }
      prevToIndex = index;
    }
  }
  setVirtualScrollSize();
  {
    const to = Math.min(
      virtualScrollLength.value,
      virtualScrollSliceSizeComputed.value.total
    );
    const defaultSize = Number(virtualScrollItemSizeComputed.value);
    virtualScrollSliceRange.value = { from: 0, to };
    virtualScrollPaddingAfter.value = Number.isFinite(defaultSize) ? Math.max(0, (virtualScrollLength.value - to) * defaultSize) : 0;
  }
  const onVirtualScrollEvt = debounce(
    localOnVirtualScrollEvt,
    $q.platform.is.ios ? 120 : 35
  );
  onBeforeMount(() => {
    setVirtualScrollSize();
  });
  let shouldActivate = false;
  onDeactivated(() => {
    shouldActivate = true;
  });
  onActivated(() => {
    if (!shouldActivate) return;
    const scrollEl = getVirtualScrollTarget();
    if (prevScrollStart !== void 0 && scrollEl !== void 0 && scrollEl !== null && scrollEl.nodeType !== 8) {
      setScroll(
        scrollEl,
        prevScrollStart,
        props.virtualScrollHorizontal,
        $q.lang.rtl
      );
    } else {
      scrollTo(prevToIndex);
    }
  });
  {
    onBeforeUnmount(() => {
      onVirtualScrollEvt.cancel();
    });
  }
  Object.assign(proxy, { scrollTo, reset, refresh });
  return {
    virtualScrollSliceRange,
    virtualScrollSliceSizeComputed,
    setVirtualScrollSize,
    onVirtualScrollEvt,
    localResetVirtualScroll,
    padVirtualScroll,
    scrollTo,
    reset,
    refresh
  };
}
const validateNewValueMode = (v) => ["add", "add-unique", "toggle"].includes(v);
const reEscapeList = ".*+?^${}()|[]\\";
const fieldPropsList = Object.keys(useFieldProps);
function getPropValueFn(userPropName, defaultPropName) {
  if (typeof userPropName === "function") return userPropName;
  const propName = userPropName !== void 0 ? userPropName : defaultPropName;
  return (opt) => opt !== null && typeof opt === "object" && propName in opt ? opt[propName] : opt;
}
const QSelect = /* @__PURE__ */ createComponent({
  name: "QSelect",
  inheritAttrs: false,
  props: {
    ...useVirtualScrollProps,
    ...useFormProps,
    ...useFieldProps,
    // override of useFieldProps > modelValue
    modelValue: {
      required: true
    },
    multiple: Boolean,
    displayValue: [String, Number],
    displayValueHtml: Boolean,
    dropdownIcon: String,
    options: {
      type: Array,
      default: () => []
    },
    optionValue: [Function, String],
    optionLabel: [Function, String],
    optionDisable: [Function, String],
    hideSelected: Boolean,
    hideDropdownIcon: Boolean,
    hideDialogClose: Boolean,
    fillInput: Boolean,
    maxValues: [Number, String],
    optionsDense: Boolean,
    optionsDark: {
      type: Boolean,
      default: null
    },
    optionsSelectedClass: String,
    optionsHtml: Boolean,
    optionsCover: Boolean,
    noOptionLabel: String,
    menuShrink: Boolean,
    menuAnchor: String,
    menuSelf: String,
    menuOffset: Array,
    popupContentClass: String,
    popupContentStyle: [String, Array, Object],
    popupNoRouteDismiss: Boolean,
    useInput: Boolean,
    useChips: Boolean,
    noChipRemove: Boolean,
    newValueMode: {
      type: String,
      validator: validateNewValueMode
    },
    mapOptions: Boolean,
    emitValue: Boolean,
    noOptionPrefetch: Boolean,
    disableTabSelection: Boolean,
    inputDebounce: {
      type: [Number, String],
      default: 500
    },
    inputClass: [Array, String, Object],
    inputStyle: [Array, String, Object],
    tabindex: {
      type: [String, Number],
      default: 0
    },
    autocomplete: String,
    transitionShow: {},
    transitionHide: {},
    transitionDuration: {},
    behavior: {
      type: String,
      validator: (v) => ["default", "menu", "dialog"].includes(v),
      default: "default"
    },
    ...useHoverProps,
    // override of useVirtualScrollProps > virtualScrollItemSize (no default)
    virtualScrollItemSize: useVirtualScrollProps.virtualScrollItemSize.type,
    onNewValue: Function,
    onFilter: Function
  },
  emits: [
    ...useFieldEmits,
    "add",
    "remove",
    "inputValue",
    "keyup",
    "keypress",
    "keydown",
    "popupShow",
    "popupHide",
    "filterAbort"
  ],
  setup(props, { slots, emit }) {
    const { proxy } = getCurrentInstance();
    const $q = useQuasar();
    const menu = ref(false);
    const dialog = ref(false);
    const optionIndex = ref(-1);
    const inputValue = ref("");
    const dialogFieldFocused = ref(false);
    const innerLoadingIndicator = ref(false);
    let filterTimer = null, inputValueTimer = null, hoverShown = false, hoverShownAt = 0, innerValueCache, prefetchPending = false, hasDialog, userInputValue, optionIndexFromModel = false, filterId = null, defaultInputValue, transitionShowComputed, searchBuffer, searchBufferExp;
    const inputRef = shallowRef(null);
    const targetRef = shallowRef(null);
    const menuRef = shallowRef(null);
    const dialogRef = shallowRef(null);
    const menuContentRef = shallowRef(null);
    const nameProp = useFormInputNameAttr(props);
    const onComposition = useKeyComposition(onInput);
    const virtualScrollLength = computed(
      () => Array.isArray(props.options) ? props.options.length : 0
    );
    const virtualScrollItemSizeComputed = computed(
      () => props.virtualScrollItemSize === void 0 ? props.optionsDense ? 24 : 48 : props.virtualScrollItemSize
    );
    const {
      virtualScrollSliceRange,
      virtualScrollSliceSizeComputed,
      localResetVirtualScroll,
      padVirtualScroll,
      onVirtualScrollEvt,
      scrollTo,
      setVirtualScrollSize
    } = useVirtualScroll({
      virtualScrollLength,
      getVirtualScrollTarget,
      getVirtualScrollEl,
      virtualScrollItemSizeComputed
    });
    const state = useFieldState();
    const innerValue = computed(() => {
      const mapNull = props.mapOptions && !props.multiple, val = props.modelValue !== void 0 && (props.modelValue !== null || mapNull) ? props.multiple && Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue] : [];
      if (props.mapOptions && Array.isArray(props.options)) {
        const cache = props.mapOptions && innerValueCache !== void 0 ? innerValueCache : [];
        const values = val.map((v) => getOption(v, cache));
        return props.modelValue === null && mapNull ? values.filter((v) => v !== null) : values;
      }
      return val;
    });
    const innerFieldProps = computed(() => {
      const acc = {};
      fieldPropsList.forEach((key) => {
        const val = props[key];
        if (val !== void 0) {
          acc[key] = val;
        }
      });
      return acc;
    });
    const isOptionsDark = computed(
      () => props.optionsDark === null ? state.isDark() : props.optionsDark
    );
    const hasValue = computed(() => fieldValueIsFilled(innerValue.value));
    const computedInputClass = computed(() => {
      let cls = "q-field__input q-placeholder col";
      if (props.hideSelected || innerValue.value.length === 0) {
        return [cls, props.inputClass];
      }
      cls += " q-field__input--padding";
      return props.inputClass === void 0 ? cls : [cls, props.inputClass];
    });
    const menuContentClass = computed(
      () => (props.virtualScrollHorizontal ? "q-virtual-scroll--horizontal" : "") + (props.popupContentClass ? " " + props.popupContentClass : "")
    );
    const noOptions = computed(() => virtualScrollLength.value === 0);
    function hasNoOptionDisplay() {
      return slots["no-option"] !== void 0 || props.noOptionLabel !== void 0;
    }
    const selectedString = computed(
      () => innerValue.value.map((opt) => getOptionLabel.value(opt)).join(", ")
    );
    const ariaCurrentValue = computed(
      () => props.displayValue !== void 0 ? props.displayValue : selectedString.value
    );
    const needsHtmlFn = computed(
      () => props.optionsHtml ? () => true : (opt) => opt?.html === true
    );
    const valueAsHtml = computed(
      () => props.displayValueHtml || props.displayValue === void 0 && (props.optionsHtml || innerValue.value.some(needsHtmlFn.value))
    );
    const tabindex = computed(() => state.focused.value ? props.tabindex : -1);
    const comboboxAttrs = computed(() => {
      const attrs = {
        // a disabled form control is never focusable, so carrying a tabindex
        // on it would only be misleading markup
        tabindex: props.disable === true ? void 0 : props.tabindex,
        role: "combobox",
        "aria-label": props.label,
        "aria-readonly": props.readonly ? "true" : "false",
        "aria-autocomplete": props.useInput ? "list" : "none",
        "aria-expanded": menu.value ? "true" : "false"
      };
      if (menu.value && !noOptions.value) {
        attrs["aria-controls"] = `${state.targetUid.value}_lb`;
      }
      if (optionIndex.value >= 0) {
        attrs["aria-activedescendant"] = `${state.targetUid.value}_${optionIndex.value}`;
      }
      return attrs;
    });
    const listboxAttrs = computed(() => ({
      id: `${state.targetUid.value}_lb`,
      role: "listbox",
      "aria-multiselectable": props.multiple ? "true" : "false"
    }));
    const selectedScope = computed(
      () => innerValue.value.map((opt, i) => ({
        index: i,
        opt,
        html: needsHtmlFn.value(opt),
        selected: true,
        removeAtIndex: removeAtIndexAndFocus,
        toggleOption,
        tabindex: tabindex.value
      }))
    );
    const optionScope = computed(() => {
      if (virtualScrollLength.value === 0) return [];
      const { from, to } = virtualScrollSliceRange.value;
      return props.options.slice(from, to).map((opt, i) => {
        const disable = isOptionDisabled.value(opt) === true;
        const active = isOptionSelected(opt);
        const index = from + i;
        const itemProps = {
          clickable: true,
          active,
          activeClass: computedOptionsSelectedClass.value,
          manualFocus: true,
          focused: false,
          disable,
          tabindex: -1,
          dense: props.optionsDense,
          dark: isOptionsDark.value,
          role: "option",
          "aria-selected": active ? "true" : "false",
          // virtual scroll renders only a slice of the options,
          // so screen readers need the real set size and position
          "aria-setsize": virtualScrollLength.value,
          "aria-posinset": index + 1,
          id: `${state.targetUid.value}_${index}`,
          onClick: () => {
            toggleOption(opt);
          }
        };
        if (!disable) {
          if (optionIndex.value === index) itemProps.focused = true;
          itemProps.onPointermove = (evt) => {
            if (evt.pointerType !== "touch" && menu.value) {
              setOptionIndex(index);
            }
          };
        }
        return {
          index,
          opt,
          html: needsHtmlFn.value(opt),
          label: getOptionLabel.value(opt),
          selected: itemProps.active,
          focused: itemProps.focused,
          toggleOption,
          setOptionIndex,
          itemProps
        };
      });
    });
    const dropdownArrowIcon = computed(
      () => props.dropdownIcon !== void 0 ? props.dropdownIcon : $q.iconSet.arrow.dropdown
    );
    const squaredMenu = computed(
      () => !props.optionsCover && !props.outlined && !props.standout && !props.borderless && !props.rounded
    );
    const computedOptionsSelectedClass = computed(
      () => props.optionsSelectedClass !== void 0 ? props.optionsSelectedClass : props.color !== void 0 ? `text-${props.color}` : ""
    );
    const getOptionValue = computed(
      () => getPropValueFn(props.optionValue, "value")
    );
    const getOptionLabel = computed(
      () => getPropValueFn(props.optionLabel, "label")
    );
    const isOptionDisabled = computed(
      () => getPropValueFn(props.optionDisable, "disable")
    );
    const innerOptionsValue = computed(
      () => innerValue.value.map(getOptionValue.value)
    );
    const inputControlEvents = computed(() => {
      const evt = {
        onInput,
        // Safari < 10.2 & UIWebView doesn't fire compositionend when
        // switching focus before confirming composition choice
        // this also fixes the issue where some browsers e.g. iOS Chrome
        // fires "change" instead of "input" on autocomplete.
        onChange: onComposition,
        onKeydown: onTargetKeydown,
        onKeyup: onTargetAutocomplete,
        onKeypress: onTargetKeypress,
        onFocus: selectInputText,
        onClick(e) {
          if (hasDialog) stop(e);
        }
      };
      evt.onCompositionstart = evt.onCompositionupdate = evt.onCompositionend = onComposition;
      return evt;
    });
    watch(
      innerValue,
      (val) => {
        innerValueCache = val;
        if (props.useInput && props.fillInput && !props.multiple && // Prevent re-entering in filter while filtering
        // Also prevent clearing inputValue while filtering
        !state.innerLoading.value && (!dialog.value && !menu.value || !hasValue.value)) {
          if (!userInputValue) resetInputValue();
          if (dialog.value || menu.value) filter("");
        }
        if (prefetchPending && prefetchUnmappedOptions()) {
          prefetchPending = false;
        }
      },
      { immediate: true }
    );
    watch(() => props.fillInput, resetInputValue);
    watch(menu, updateMenu);
    watch(virtualScrollLength, rerenderMenu);
    function getEmittingOptionValue(opt) {
      return props.emitValue ? getOptionValue.value(opt) : opt;
    }
    function removeAtIndex(index) {
      if (index !== -1 && index < innerValue.value.length) {
        if (props.multiple) {
          const model = [...props.modelValue];
          emit("remove", { index, value: model.splice(index, 1)[0] });
          emit("update:modelValue", model);
        } else {
          emit("update:modelValue", null);
        }
      }
    }
    function removeAtIndexAndFocus(index) {
      removeAtIndex(index);
      state.focus();
    }
    function add(opt, unique) {
      const val = getEmittingOptionValue(opt);
      if (!props.multiple) {
        if (props.fillInput) {
          updateInputValue(getOptionLabel.value(opt), true, true);
        }
        emit("update:modelValue", val);
        return;
      }
      if (innerValue.value.length === 0) {
        emit("add", { index: 0, value: val });
        emit("update:modelValue", props.multiple ? [val] : val);
        return;
      }
      if (unique && isOptionSelected(opt)) return;
      if (props.maxValues !== void 0 && props.modelValue.length >= props.maxValues) {
        return;
      }
      const model = [...props.modelValue];
      emit("add", { index: model.length, value: val });
      model.push(val);
      emit("update:modelValue", model);
    }
    function toggleOption(opt, keepOpen) {
      if (!state.editable.value || opt === void 0 || isOptionDisabled.value(opt) === true) {
        return;
      }
      const optValue = getOptionValue.value(opt);
      if (!props.multiple) {
        const closesDialog = !keepOpen && dialog.value;
        if (!keepOpen) {
          updateInputValue(
            props.fillInput ? getOptionLabel.value(opt) : "",
            true,
            true
          );
          hidePopup();
        }
        if (!closesDialog) targetRef.value?.focus();
        if (innerValue.value.length === 0 || !isDeepEqual(getOptionValue.value(innerValue.value[0]), optValue)) {
          emit("update:modelValue", props.emitValue ? optValue : opt);
        }
        return;
      }
      if (!hasDialog || dialogFieldFocused.value) state.focus();
      selectInputText();
      if (innerValue.value.length === 0) {
        const val = props.emitValue ? optValue : opt;
        emit("add", { index: 0, value: val });
        emit("update:modelValue", props.multiple ? [val] : val);
        return;
      }
      const model = [...props.modelValue], index = innerOptionsValue.value.findIndex((v) => isDeepEqual(v, optValue));
      if (index !== -1) {
        emit("remove", { index, value: model.splice(index, 1)[0] });
      } else {
        if (props.maxValues !== void 0 && model.length >= props.maxValues) {
          return;
        }
        const val = props.emitValue ? optValue : opt;
        emit("add", { index: model.length, value: val });
        model.push(val);
      }
      emit("update:modelValue", model);
    }
    function setOptionIndex(index) {
      const val = index !== -1 && index < virtualScrollLength.value ? index : -1;
      if (optionIndex.value !== val) {
        optionIndex.value = val;
        optionIndexFromModel = false;
      }
    }
    function moveOptionSelection(localOffset = 1, skipInputValue) {
      if (menu.value) {
        let index = optionIndex.value;
        do {
          index = normalizeToInterval(
            index + localOffset,
            -1,
            virtualScrollLength.value - 1
          );
        } while (index !== -1 && index !== optionIndex.value && isOptionDisabled.value(props.options[index]) === true);
        if (optionIndex.value !== index) {
          setOptionIndex(index);
          scrollTo(index);
          if (!skipInputValue && props.useInput && props.fillInput) {
            setInputValue(
              index >= 0 ? getOptionLabel.value(props.options[index]) : defaultInputValue,
              true
            );
          }
        }
      }
    }
    function getOption(value, valueCache) {
      const fn = (opt) => isDeepEqual(getOptionValue.value(opt), value);
      return props.options.find(fn) || valueCache.find(fn) || value;
    }
    function isOptionSelected(opt) {
      const val = getOptionValue.value(opt);
      return innerOptionsValue.value.find((v) => isDeepEqual(v, val)) !== void 0;
    }
    function selectInputText(e) {
      if (props.useInput && targetRef.value !== null && (e === void 0 || targetRef.value === e.target && e.target.value === selectedString.value)) {
        targetRef.value.select();
      }
    }
    function onTargetKeyup(e) {
      if (isKeyCode(e, 27) && menu.value) {
        stop(e);
        hidePopup(e);
        resetInputValue();
      }
      emit("keyup", e);
    }
    function onTargetAutocomplete(e) {
      const { value } = e.target;
      if (e.keyCode !== void 0) {
        onTargetKeyup(e);
        return;
      }
      e.target.value = "";
      if (filterTimer !== null) {
        clearTimeout(filterTimer);
        filterTimer = null;
      }
      if (inputValueTimer !== null) {
        clearTimeout(inputValueTimer);
        inputValueTimer = null;
      }
      resetInputValue();
      if (typeof value === "string" && value.length !== 0) {
        const needle = value.toLocaleLowerCase();
        const findFn = (extractFn) => {
          const option = props.options.find(
            (opt) => String(extractFn.value(opt)).toLocaleLowerCase() === needle
          );
          if (option === void 0) return false;
          if (innerValue.value.includes(option)) hidePopup();
          else toggleOption(option);
          return true;
        };
        const fillFn = (afterFilter) => {
          if (!findFn(getOptionValue) && !afterFilter && !findFn(getOptionLabel)) {
            filter(value, true, () => fillFn(true));
          }
        };
        fillFn();
      } else {
        state.clearValue(e);
      }
    }
    function onTargetKeypress(e) {
      emit("keypress", e);
    }
    function onTargetKeydown(e) {
      emit("keydown", e);
      if (e.defaultPrevented || shouldIgnoreKey(e)) return;
      const newValueModeValid = inputValue.value.length !== 0 && (props.newValueMode !== void 0 || props.onNewValue !== void 0);
      const tabShouldSelect = !e.shiftKey && !props.disableTabSelection && !props.multiple && (optionIndex.value !== -1 || newValueModeValid);
      if (e.keyCode === 27) {
        prevent(e);
        return;
      }
      if (e.keyCode === 9 && !tabShouldSelect) {
        closeMenu(e);
        return;
      }
      if (e.target === void 0 || e.target.id !== state.targetUid.value || !state.editable.value) {
        return;
      }
      if ((e.keyCode === 40 || e.keyCode === 38) && !state.innerLoading.value && !menu.value) {
        stopAndPrevent(e);
        showPopup(e);
        return;
      }
      if (e.keyCode === 8 && (props.useChips && !props.noChipRemove || props.clearable) && !props.hideSelected && inputValue.value.length === 0) {
        if (
          // a disabled option's chip has no remove affordance, so the
          // chip-armed removal skips it too; clearable clears regardless,
          // matching its clear icon
          props.clearable || isOptionDisabled.value(innerValue.value.at(-1)) !== true
        ) {
          if (props.multiple && Array.isArray(props.modelValue)) {
            removeAtIndex(props.modelValue.length - 1);
          } else if (!props.multiple && props.modelValue !== null) {
            emit("update:modelValue", null);
          }
        }
        return;
      }
      if ((e.keyCode === 35 || e.keyCode === 36) && (typeof inputValue.value !== "string" || inputValue.value.length === 0)) {
        stopAndPrevent(e);
        optionIndex.value = -1;
        moveOptionSelection(e.keyCode === 36 ? 1 : -1, props.multiple);
      }
      if ((e.keyCode === 33 || e.keyCode === 34) && virtualScrollSliceSizeComputed.value !== void 0) {
        stopAndPrevent(e);
        optionIndex.value = Math.max(
          -1,
          Math.min(
            virtualScrollLength.value,
            optionIndex.value + (e.keyCode === 33 ? -1 : 1) * virtualScrollSliceSizeComputed.value.view
          )
        );
        moveOptionSelection(e.keyCode === 33 ? 1 : -1, props.multiple);
      }
      if (e.keyCode === 38 || e.keyCode === 40) {
        stopAndPrevent(e);
        moveOptionSelection(e.keyCode === 38 ? -1 : 1, props.multiple);
      }
      const optionsLength = virtualScrollLength.value;
      if (searchBuffer === void 0 || searchBufferExp < Date.now()) {
        searchBuffer = "";
      }
      if (optionsLength > 0 && !props.useInput && e.key !== void 0 && e.key.length === 1 && // printable char
      !e.altKey && // not kbd shortcut
      !e.ctrlKey && // not kbd shortcut
      !e.metaKey && // not kbd shortcut, especially on macOS with Command key
      (e.keyCode !== 32 || searchBuffer.length !== 0)) {
        if (!menu.value) showPopup(e);
        const char = e.key.toLocaleLowerCase(), keyRepeat = searchBuffer.length === 1 && searchBuffer[0] === char;
        searchBufferExp = Date.now() + 1500;
        if (!keyRepeat) {
          stopAndPrevent(e);
          searchBuffer += char;
        }
        const searchRe = new RegExp(
          "^" + [...searchBuffer].map((l) => reEscapeList.includes(l) ? "\\" + l : l).join(".*"),
          "i"
        );
        let index = optionIndex.value;
        if (keyRepeat || index < 0 || !searchRe.test(getOptionLabel.value(props.options[index]))) {
          do {
            index = normalizeToInterval(index + 1, -1, optionsLength - 1);
          } while (index !== optionIndex.value && (isOptionDisabled.value(props.options[index]) === true || !searchRe.test(getOptionLabel.value(props.options[index]))));
        }
        if (optionIndex.value !== index) {
          nextTick(() => {
            setOptionIndex(index);
            scrollTo(index);
            if (index >= 0 && props.useInput && props.fillInput) {
              setInputValue(getOptionLabel.value(props.options[index]), true);
            }
          });
        }
        return;
      }
      if (e.keyCode !== 13 && (e.keyCode !== 32 || props.useInput || searchBuffer !== "") && (e.keyCode !== 9 || !tabShouldSelect)) {
        return;
      }
      if (e.keyCode !== 9) stopAndPrevent(e);
      if (optionIndex.value !== -1 && optionIndex.value < optionsLength && // text the user typed to create a new value must not be hijacked
      // by the highlight that only mirrors the model (#16514); one the
      // user navigated or hovered to still wins
      !(newValueModeValid && userInputValue && optionIndexFromModel)) {
        toggleOption(props.options[optionIndex.value]);
        return;
      }
      if (newValueModeValid) {
        const done = (val, mode) => {
          if (mode) {
            if (!validateNewValueMode(mode)) return;
          } else {
            mode = props.newValueMode;
          }
          updateInputValue("", !props.multiple, true);
          if (val === void 0 || val === null) return;
          const fn = mode === "toggle" ? toggleOption : add;
          fn(val, mode === "add-unique");
          if (!props.multiple) {
            targetRef.value?.focus();
            hidePopup();
          }
        };
        if (props.onNewValue !== void 0) {
          emit("newValue", inputValue.value, done);
        } else {
          done(inputValue.value);
        }
        if (!props.multiple) return;
      }
      if (menu.value) {
        closeMenu(e);
      } else if (!state.innerLoading.value) {
        showPopup(e);
      }
    }
    function getVirtualScrollEl() {
      return hasDialog ? menuContentRef.value : menuRef.value !== null && menuRef.value.contentEl !== null ? menuRef.value.contentEl : void 0;
    }
    function getVirtualScrollTarget() {
      return getVirtualScrollEl();
    }
    function getSelection() {
      if (props.hideSelected) return [];
      if (slots["selected-item"] !== void 0) {
        return selectedScope.value.map((scope) => slots["selected-item"](scope));
      }
      if (slots.selected !== void 0) {
        return [slots.selected()].flat();
      }
      if (props.useChips) {
        return selectedScope.value.map(
          (scope, i) => h(
            QChip,
            {
              key: "option-" + i,
              removable: !props.noChipRemove && state.editable.value && isOptionDisabled.value(scope.opt) !== true,
              dense: true,
              textColor: props.color,
              tabindex: tabindex.value,
              onRemove() {
                scope.removeAtIndex(i);
              }
            },
            () => h("span", {
              class: "ellipsis",
              [scope.html ? "innerHTML" : "textContent"]: getOptionLabel.value(scope.opt)
            })
          )
        );
      }
      return [
        h("span", {
          class: "q-select__selected-value ellipsis",
          [valueAsHtml.value ? "innerHTML" : "textContent"]: ariaCurrentValue.value
        })
      ];
    }
    function getAllOptions() {
      if (noOptions.value) {
        if (slots["no-option"] !== void 0) {
          return slots["no-option"]({ inputValue: inputValue.value });
        }
        return props.noOptionLabel !== void 0 ? [
          h(
            QItem,
            () => h(
              QItemSection,
              { class: "text-grey" },
              () => h(QItemLabel, () => props.noOptionLabel)
            )
          )
        ] : void 0;
      }
      const fn = slots.option !== void 0 ? slots.option : (scope) => h(
        QItem,
        {
          key: scope.index,
          ...scope.itemProps
        },
        () => h(
          QItemSection,
          () => h(
            QItemLabel,
            () => h("span", {
              [scope.html ? "innerHTML" : "textContent"]: scope.label
            })
          )
        )
      );
      let options = padVirtualScroll(
        "div",
        optionScope.value.map(fn),
        listboxAttrs.value
      );
      if (slots["before-options"] !== void 0) {
        options = [slots["before-options"](), ...options].flat();
      }
      return hMergeSlot(slots["after-options"], options);
    }
    function getInput(fromDialog, isTarget) {
      const attrs = isTarget ? { ...comboboxAttrs.value, ...state.splitAttrs.attributes.value } : void 0;
      const data = {
        ref: isTarget ? targetRef : void 0,
        key: "i_t",
        class: computedInputClass.value,
        style: props.inputStyle,
        value: inputValue.value !== void 0 ? inputValue.value : "",
        // required for Android in order to show ENTER key when in form
        type: "search",
        ...attrs,
        id: isTarget ? state.targetUid.value : void 0,
        maxlength: props.maxlength,
        autocomplete: props.autocomplete,
        "data-autofocus": fromDialog === true || props.autofocus || void 0,
        disabled: props.disable,
        readonly: props.readonly,
        ...inputControlEvents.value
      };
      if (isTarget) {
        Object.assign(data, state.getErrorAriaAttrs(data));
      }
      if (!fromDialog && hasDialog) {
        if (Array.isArray(data.class)) {
          data.class = [...data.class, "no-pointer-events"];
        } else {
          data.class += " no-pointer-events";
        }
      }
      return h("input", data);
    }
    function onInput(e) {
      if (filterTimer !== null) {
        clearTimeout(filterTimer);
        filterTimer = null;
      }
      if (inputValueTimer !== null) {
        clearTimeout(inputValueTimer);
        inputValueTimer = null;
      }
      if (e?.target?.qComposing) return;
      setInputValue(e.target.value || "");
      userInputValue = true;
      defaultInputValue = inputValue.value;
      if (!state.focused.value && (!hasDialog || dialogFieldFocused.value)) {
        state.focus();
      }
      if (props.onFilter !== void 0) {
        if (hasDialog && !dialog.value) {
          showPopup(e);
        } else {
          filterTimer = setTimeout(() => {
            filterTimer = null;
            filter(inputValue.value);
          }, props.inputDebounce);
        }
      }
    }
    function setInputValue(val, emitImmediately) {
      if (inputValue.value !== val) {
        if (inputValueTimer !== null) {
          clearTimeout(inputValueTimer);
          inputValueTimer = null;
        }
        inputValue.value = val;
        if (emitImmediately || props.inputDebounce === 0 || props.inputDebounce === "0") {
          emit("inputValue", val);
        } else {
          inputValueTimer = setTimeout(() => {
            inputValueTimer = null;
            emit("inputValue", val);
          }, props.inputDebounce);
        }
      }
    }
    function updateInputValue(val, noFiltering, internal) {
      userInputValue = internal !== true;
      if (props.useInput) {
        setInputValue(val, true);
        if (noFiltering || userInputValue) {
          defaultInputValue = val;
        }
        if (!noFiltering) filter(val);
      }
    }
    function filter(val, keepClosed, afterUpdateFn) {
      if (props.onFilter === void 0 || !keepClosed && !state.focused.value && !hoverShown) {
        return;
      }
      if (state.innerLoading.value) {
        emit("filterAbort");
      } else {
        state.innerLoading.value = true;
        innerLoadingIndicator.value = true;
      }
      if (val !== "" && !props.multiple && innerValue.value.length !== 0 && !userInputValue && val === getOptionLabel.value(innerValue.value[0])) {
        val = "";
      }
      const localFilterId = setTimeout(() => {
        if (menu.value) menu.value = false;
      }, 10);
      if (filterId !== null) clearTimeout(filterId);
      filterId = localFilterId;
      emit(
        "filter",
        val,
        (fn, afterFn) => {
          if ((keepClosed || state.focused.value || hoverShown) && filterId === localFilterId) {
            clearTimeout(filterId);
            if (typeof fn === "function") fn();
            innerLoadingIndicator.value = false;
            nextTick(() => {
              state.innerLoading.value = false;
              if (state.editable.value) {
                if (keepClosed) {
                  if (menu.value) hidePopup();
                } else if (menu.value) {
                  updateMenu(true);
                } else {
                  menu.value = true;
                }
              }
              if (typeof afterFn === "function") {
                nextTick(() => {
                  afterFn(proxy);
                });
              }
              if (typeof afterUpdateFn === "function") {
                nextTick(() => {
                  afterUpdateFn(proxy);
                });
              }
            });
          }
        },
        () => {
          if ((keepClosed || state.focused.value || hoverShown) && filterId === localFilterId) {
            clearTimeout(filterId);
            state.innerLoading.value = false;
            innerLoadingIndicator.value = false;
          }
          if (menu.value) menu.value = false;
        }
      );
    }
    function prefetchUnmappedOptions() {
      if (
        // already loaded options map everything they ever will
        virtualScrollLength.value !== 0 || // whole-option model values carry their own labels
        innerValue.value.every((opt) => opt !== null && typeof opt === "object")
      ) {
        return false;
      }
      filter("", true, resetInputValue);
      return true;
    }
    function getMenu() {
      return h(
        QMenu,
        {
          ref: menuRef,
          class: menuContentClass.value,
          style: props.popupContentStyle,
          modelValue: menu.value,
          fit: !props.menuShrink,
          cover: props.optionsCover && !noOptions.value && !props.useInput,
          anchor: props.menuAnchor,
          self: props.menuSelf,
          offset: props.menuOffset,
          dark: isOptionsDark.value,
          noParentEvent: true,
          noRefocus: true,
          noFocus: true,
          noRouteDismiss: props.popupNoRouteDismiss,
          square: squaredMenu.value,
          transitionShow: props.transitionShow,
          transitionHide: props.transitionHide,
          transitionDuration: props.transitionDuration,
          separateClosePopup: true,
          onScrollPassive: onVirtualScrollEvt,
          onBeforeShow: onControlPopupShow,
          onBeforeHide: onMenuBeforeHide,
          onShow: onMenuShow,
          // fall-through attrs, landing on the menu's content element
          ...props.hover ? {
            onPointerenter: onHoverContentEnter,
            onPointerleave: hoverHide
          } : {}
        },
        getAllOptions
      );
    }
    function onMenuBeforeHide(e) {
      onControlPopupHide(e);
      closeMenu();
    }
    function onMenuShow() {
      setVirtualScrollSize();
    }
    function onDialogFieldFocus(e) {
      stop(e);
      targetRef.value?.focus();
      dialogFieldFocused.value = true;
      if ($q.platform.is.ios) {
        window.scrollTo(window.scrollX, 0);
      }
    }
    function onDialogFieldBlur(e) {
      stop(e);
      nextTick(() => {
        dialogFieldFocused.value = false;
      });
    }
    function getDialog() {
      const content = [
        h(
          QField,
          {
            class: `col-auto ${state.fieldClass.value}`,
            ...innerFieldProps.value,
            for: state.targetUid.value,
            dark: isOptionsDark.value,
            square: true,
            loading: innerLoadingIndicator.value,
            itemAligned: false,
            filled: true,
            stackLabel: inputValue.value.length !== 0,
            ...state.splitAttrs.listeners.value,
            onFocus: onDialogFieldFocus,
            onBlur: onDialogFieldBlur
          },
          {
            ...slots,
            rawControl: () => state.getControl(true),
            before: void 0,
            after: void 0,
            append: props.hideDialogClose ? slots.append : () => {
              const closeBtn = h(
                "button",
                {
                  class: "q-select__dialog-close" + (props.color !== void 0 ? ` text-${props.color}` : ""),
                  type: "button",
                  tabindex: 0,
                  onClick: hidePopup
                },
                $q.lang.label.close
              );
              return slots.append !== void 0 ? [...slots.append(), closeBtn] : [closeBtn];
            }
          }
        )
      ];
      if (menu.value) {
        content.push(
          h(
            "div",
            {
              ref: menuContentRef,
              class: menuContentClass.value + " scroll",
              style: props.popupContentStyle,
              onClick: prevent,
              onScrollPassive: onVirtualScrollEvt
            },
            getAllOptions()
          )
        );
      }
      return h(
        QDialog,
        {
          ref: dialogRef,
          modelValue: dialog.value,
          position: props.useInput ? "top" : void 0,
          // the select manages focus itself; QDialog's own handling
          // would blur the control focused during the opening gesture,
          // dismissing the iOS keyboard it acquired (#16196)
          noFocus: true,
          transitionShow: transitionShowComputed,
          transitionHide: props.transitionHide,
          transitionDuration: props.transitionDuration,
          noRouteDismiss: props.popupNoRouteDismiss,
          onBeforeShow: onControlPopupShow,
          onBeforeHide: onDialogBeforeHide,
          onHide: onDialogHide,
          onShow: onDialogShow
        },
        () => h(
          "div",
          {
            class: "q-select__dialog" + (isOptionsDark.value ? " q-select__dialog--dark q-dark" : "") + (dialogFieldFocused.value ? " q-select__dialog--focused" : "")
          },
          content
        )
      );
    }
    function onDialogBeforeHide(e) {
      onControlPopupHide(e);
      if (dialogRef.value !== null) {
        const refocusTarget = !$q.platform.is.mobile || !props.useInput || e !== void 0 && (e.type.indexOf("key") === 0 || e.type === "click" && e.detail === 0) ? state.rootRef.value.querySelector(
          ".q-field__native > .q-select__focus-target, .q-field__native > .q-field__input"
        ) : null;
        dialogRef.value.__updateRefocusTarget(refocusTarget);
      }
      state.focused.value = false;
    }
    function onDialogHide(e) {
      hidePopup();
      if (!state.focused.value) emit("blur", e);
      resetInputValue();
    }
    function onDialogShow() {
      const el = document.activeElement;
      if ((el === null || el.id !== state.targetUid.value) && targetRef.value !== null && targetRef.value !== el) {
        targetRef.value.focus();
      }
      setVirtualScrollSize();
    }
    function closeMenu(e) {
      if (dialog.value) return;
      clearHoverTimer();
      hoverShown = false;
      optionIndex.value = -1;
      if (menu.value) {
        if (e !== void 0) e.qSelectHandled = true;
        menu.value = false;
        menuRef.value?.hide(e);
      }
      if (!state.focused.value) {
        if (filterId !== null) {
          clearTimeout(filterId);
          filterId = null;
        }
        if (state.innerLoading.value) {
          emit("filterAbort");
          state.innerLoading.value = false;
          innerLoadingIndicator.value = false;
        }
      }
    }
    function hoverWithinScope(el) {
      if (el === null || el === void 0) return false;
      const menuContent = menuRef.value !== null ? menuRef.value.contentEl : null;
      if (state.controlRef.value !== null && state.controlRef.value.contains(el) || menuContent !== null && menuContent.contains(el)) {
        return true;
      }
      let portalProxy = getPortalProxy(el);
      while (portalProxy !== void 0 && portalProxy !== null) {
        if (portalProxy === proxy) return true;
        portalProxy = getParentProxy(portalProxy);
      }
      return false;
    }
    const { clearHoverTimer, hoverShow, hoverHide, onHoverContentEnter } = useHover({
      props,
      canShow: () => !hasDialog && !hoverShown && !menu.value && state.editable.value,
      show: hoverShowPopup,
      canHide: (evt) => hoverShown && !hoverWithinScope(evt.relatedTarget),
      hide: hidePopup
    });
    function hoverShowPopup(evt) {
      if (props.onFilter === void 0 && noOptions.value && !hasNoOptionDisplay()) {
        return;
      }
      hoverShown = true;
      hoverShownAt = Date.now();
      evt.qSelectHandled = true;
      if (props.onFilter !== void 0) {
        filter(inputValue.value);
      } else {
        menu.value = true;
        menuRef.value?.show(evt);
      }
    }
    function showPopup(e) {
      if (!state.editable.value) return;
      clearHoverTimer();
      hoverShown = false;
      if (e !== void 0) e.qSelectHandled = true;
      if (hasDialog) {
        state.onControlFocusin(e);
        state.focus();
        dialog.value = true;
        dialogRef.value?.show(e);
        nextTick(() => {
          state.focus();
        });
      } else {
        state.focus();
      }
      if (props.onFilter !== void 0) {
        filter(inputValue.value);
      } else if (!noOptions.value || hasNoOptionDisplay()) {
        menu.value = true;
        menuRef.value?.show(e);
      }
    }
    function hidePopup(e) {
      if (dialog.value) {
        if (e !== void 0) e.qSelectHandled = true;
        dialog.value = false;
        dialogRef.value?.hide(e);
      }
      closeMenu(e);
    }
    function resetInputValue() {
      if (props.useInput) {
        updateInputValue(
          !props.multiple && props.fillInput && innerValue.value.length !== 0 ? getOptionLabel.value(innerValue.value[0]) ?? "" : "",
          true,
          true
        );
      }
    }
    function updateMenu(show) {
      let localOptionIndex = -1;
      if (show) {
        if (innerValue.value.length !== 0) {
          const val = getOptionValue.value(innerValue.value[0]);
          localOptionIndex = props.options.findIndex(
            (v) => isDeepEqual(getOptionValue.value(v), val)
          );
        }
        localResetVirtualScroll(localOptionIndex);
      }
      setOptionIndex(localOptionIndex);
      optionIndexFromModel = localOptionIndex !== -1;
    }
    function rerenderMenu(newLength, oldLength) {
      if (menu.value && !state.innerLoading.value) {
        localResetVirtualScroll(-1, true);
        nextTick(() => {
          if (menu.value && !state.innerLoading.value) {
            if (newLength > oldLength) {
              localResetVirtualScroll();
            } else {
              updateMenu(true);
            }
          }
        });
      }
    }
    function updateMenuPosition() {
      if (!dialog.value) menuRef.value?.updatePosition();
    }
    function onControlPopupShow(e) {
      if (e !== void 0 && e.qSelectHandled !== true) stop(e);
      emit("popupShow", e);
      state.hasPopupOpen = true;
      if (!hoverShown) state.onControlFocusin(e);
    }
    function onControlPopupHide(e) {
      if (e !== void 0 && e.qSelectHandled !== true) stop(e);
      emit("popupHide", e);
      state.hasPopupOpen = false;
      state.onControlFocusout(e, resetInputValue);
    }
    function updatePreState() {
      hasDialog = !$q.platform.is.mobile && props.behavior !== "dialog" ? false : props.behavior !== "menu" && (props.useInput ? hasNoOptionDisplay() || props.onFilter !== void 0 || !noOptions.value : true);
      transitionShowComputed = $q.platform.is.ios && hasDialog && props.useInput ? "fade" : props.transitionShow;
    }
    onBeforeUpdate(updatePreState);
    onUpdated(updateMenuPosition);
    if (!props.noOptionPrefetch && props.mapOptions && props.onFilter !== void 0) {
      onMounted(() => {
        prefetchPending = !prefetchUnmappedOptions();
      });
    }
    updatePreState();
    onBeforeUnmount(() => {
      if (filterTimer !== null) clearTimeout(filterTimer);
      if (inputValueTimer !== null) clearTimeout(inputValueTimer);
    });
    Object.assign(proxy, {
      showPopup,
      hidePopup,
      removeAtIndex,
      add,
      toggleOption,
      getOptionIndex: () => optionIndex.value,
      setOptionIndex,
      moveOptionSelection,
      filter,
      updateMenuPosition,
      updateInputValue,
      isOptionSelected,
      getEmittingOptionValue,
      isOptionDisabled: (...args) => isOptionDisabled.value(...args) === true,
      getOptionValue: (...args) => getOptionValue.value(...args),
      getOptionLabel: (...args) => getOptionLabel.value(...args)
    });
    Object.assign(state, {
      innerValue,
      fieldClass: computed(
        () => `q-select q-field--auto-height q-select--with${props.useInput ? "" : "out"}-input q-select--with${props.useChips ? "" : "out"}-chips q-select--${props.multiple ? "multiple" : "single"}`
      ),
      inputRef,
      targetRef,
      hasValue,
      showPopup,
      floatingLabel: computed(
        () => !props.hideSelected && hasValue.value || typeof inputValue.value === "number" || inputValue.value.length !== 0 || fieldValueIsFilled(props.displayValue)
      ),
      getControlChild: () => {
        if (state.editable.value && (dialog.value || // dialog always has menu displayed, so need to render it
        !noOptions.value || hasNoOptionDisplay())) {
          return hasDialog ? getDialog() : getMenu();
        } else if (state.hasPopupOpen) {
          state.hasPopupOpen = false;
        }
      },
      controlEvents: {
        onFocusin(e) {
          clearHoverTimer();
          hoverShown = false;
          state.onControlFocusin(e);
        },
        onFocusout(e) {
          state.onControlFocusout(e, () => {
            resetInputValue();
            closeMenu(e);
          });
        },
        onClick(e) {
          prevent(e);
          if (!hasDialog && menu.value) {
            if (hoverShown && Date.now() - hoverShownAt < (props.transitionDuration !== void 0 ? Number(props.transitionDuration) : 300)) {
              hoverShown = false;
              state.focus();
              return;
            }
            closeMenu(e);
            targetRef.value?.focus();
            return;
          }
          showPopup(e);
        },
        onPointerenter: hoverShow,
        onPointerleave: hoverHide
      },
      getControl: (fromDialog) => {
        const child = getSelection();
        const isTarget = fromDialog === true || !dialog.value || !hasDialog;
        if (props.useInput) {
          child.push(getInput(fromDialog, isTarget));
        } else {
          const attrs = isTarget ? { ...comboboxAttrs.value, ...state.splitAttrs.attributes.value } : void 0;
          const data = {
            ref: isTarget ? targetRef : void 0,
            key: "d_t",
            class: "q-select__focus-target",
            value: ariaCurrentValue.value,
            readonly: true,
            "data-autofocus": fromDialog === true || props.autofocus || void 0,
            ...attrs,
            disabled: props.disable,
            id: isTarget ? state.targetUid.value : void 0,
            onKeydown: onTargetKeydown,
            onKeyup: onTargetKeyup,
            onKeypress: onTargetKeypress
          };
          if (isTarget) {
            Object.assign(data, state.getErrorAriaAttrs(data));
          }
          child.push(h("input", data));
          if (isTarget && state.editable.value && typeof props.autocomplete === "string" && props.autocomplete.length !== 0) {
            child.push(
              h("input", {
                class: "q-select__autocomplete-input",
                autocomplete: props.autocomplete,
                tabindex: -1,
                onKeyup: onTargetAutocomplete
              })
            );
          }
        }
        if (!props.disable) {
          const name = nameProp();
          if (name !== void 0) {
            const opts = innerOptionsValue.value.map(
              (value) => h("option", { value, selected: true })
            );
            child.push(
              h(
                "select",
                {
                  class: "hidden",
                  name,
                  multiple: props.multiple
                },
                opts
              )
            );
          }
        }
        return h(
          "div",
          {
            class: "q-field__native row items-center",
            ...state.splitAttrs.listeners.value
          },
          child
        );
      },
      // the default loading spinner swaps in for the dropdown icon at a
      // constant width; with the icon hidden there is nothing to swap
      // with, so the spinner would make the field width jump (#17375)
      shouldHideLoadingIndicator: () => props.hideDropdownIcon === true,
      getInnerAppend: () => !props.loading && !innerLoadingIndicator.value && !props.hideDropdownIcon ? [
        h(QIcon, {
          class: "q-select__dropdown-icon" + (menu.value ? " rotate-180" : ""),
          name: dropdownArrowIcon.value
        })
      ] : null
    });
    return useField(state);
  }
});
export {
  QSelect as Q,
  useVirtualScroll as a,
  commonVirtScrollPropsList as c,
  useVirtualScrollProps as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVNlbGVjdC1CNnhfc3dibS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9maWVsZC9RRmllbGQuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3ZpcnR1YWwtc2Nyb2xsL3VzZS12aXJ0dWFsLXNjcm9sbC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc2VsZWN0L1FTZWxlY3QuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHVzZUZpZWxkLCB7XG4gIHVzZUZpZWxkRW1pdHMsXG4gIHVzZUZpZWxkUHJvcHMsXG4gIHVzZUZpZWxkU3RhdGVcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZmllbGQvdXNlLWZpZWxkLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FGaWVsZCcsXG5cbiAgaW5oZXJpdEF0dHJzOiBmYWxzZSxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZUZpZWxkUHJvcHMsXG5cbiAgICB0YWc6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdsYWJlbCdcbiAgICB9XG4gIH0sXG5cbiAgZW1pdHM6IHVzZUZpZWxkRW1pdHMsXG5cbiAgc2V0dXAoKSB7XG4gICAgcmV0dXJuIHVzZUZpZWxkKHVzZUZpZWxkU3RhdGUoeyB0YWdQcm9wOiB0cnVlIH0pKVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgY29tcHV0ZWQsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgaCxcbiAgbmV4dFRpY2ssXG4gIG9uQWN0aXZhdGVkLFxuICBvbkJlZm9yZU1vdW50LFxuICBvbkJlZm9yZVVubW91bnQsXG4gIG9uRGVhY3RpdmF0ZWQsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcblxuaW1wb3J0IGRlYm91bmNlIGZyb20gJy4uLy4uL3V0aWxzL2RlYm91bmNlL2RlYm91bmNlLmpzJ1xuaW1wb3J0IHsgbm9vcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuXG5jb25zdCBhZ2dCdWNrZXRTaXplID0gMTAwMFxuXG5jb25zdCBzY3JvbGxUb0VkZ2VzID0gW1xuICAnc3RhcnQnLFxuICAnY2VudGVyJyxcbiAgJ2VuZCcsXG4gICdzdGFydC1mb3JjZScsXG4gICdjZW50ZXItZm9yY2UnLFxuICAnZW5kLWZvcmNlJ1xuXVxuXG5jb25zdCBmaWx0ZXJQcm90byA9IEFycmF5LnByb3RvdHlwZS5maWx0ZXJcblxuY29uc3Qgc2V0T3ZlcmZsb3dBbmNob3IgPVxuICBfX1FVQVNBUl9TU1JfXyB8fFxuICB3aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZShkb2N1bWVudC5ib2R5KS5vdmVyZmxvd0FuY2hvciA9PT0gdm9pZCAwXG4gICAgPyBub29wXG4gICAgOiBmdW5jdGlvbiBzZXRPdmVyZmxvd0FuY2hvcihjb250ZW50RWwsIGluZGV4KSB7XG4gICAgICAgIGlmIChjb250ZW50RWwgPT09IG51bGwpIHJldHVyblxuXG4gICAgICAgIGlmIChjb250ZW50RWwuX3FPdmVyZmxvd0FuaW1hdGlvbkZyYW1lICE9PSB2b2lkIDApIHtcbiAgICAgICAgICBjYW5jZWxBbmltYXRpb25GcmFtZShjb250ZW50RWwuX3FPdmVyZmxvd0FuaW1hdGlvbkZyYW1lKVxuICAgICAgICB9XG5cbiAgICAgICAgY29udGVudEVsLl9xT3ZlcmZsb3dBbmltYXRpb25GcmFtZSA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgICAgaWYgKGNvbnRlbnRFbCA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICAgICAgICBjb250ZW50RWwuX3FPdmVyZmxvd0FuaW1hdGlvbkZyYW1lID0gdm9pZCAwXG4gICAgICAgICAgY29uc3QgY2hpbGRyZW4gPSBjb250ZW50RWwuY2hpbGRyZW4gfHwgW11cblxuICAgICAgICAgIGZpbHRlclByb3RvXG4gICAgICAgICAgICAuY2FsbChjaGlsZHJlbiwgZWwgPT4gZWwuZGF0YXNldCAmJiBlbC5kYXRhc2V0LnFWc0FuY2hvciAhPT0gdm9pZCAwKVxuICAgICAgICAgICAgLmZvckVhY2goZWwgPT4ge1xuICAgICAgICAgICAgICBkZWxldGUgZWwuZGF0YXNldC5xVnNBbmNob3JcbiAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICBjb25zdCBlbCA9IGNoaWxkcmVuW2luZGV4XVxuXG4gICAgICAgICAgaWYgKGVsPy5kYXRhc2V0KSB7XG4gICAgICAgICAgICBlbC5kYXRhc2V0LnFWc0FuY2hvciA9ICcnXG4gICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgfVxuXG5mdW5jdGlvbiBzdW1GbihhY2MsIGl0ZW0pIHtcbiAgcmV0dXJuIGFjYyArIGl0ZW1cbn1cblxuZnVuY3Rpb24gZ2V0U2Nyb2xsRGV0YWlscyhcbiAgcGFyZW50LFxuICBjaGlsZCxcbiAgYmVmb3JlUmVmLFxuICBhZnRlclJlZixcbiAgaG9yaXpvbnRhbCxcbiAgcnRsLFxuICBzdGlja3lTdGFydCxcbiAgc3RpY2t5RW5kXG4pIHtcbiAgY29uc3QgcGFyZW50Q2FsYyA9XG4gICAgICBwYXJlbnQgPT09IHdpbmRvd1xuICAgICAgICA/IGRvY3VtZW50LnNjcm9sbGluZ0VsZW1lbnQgfHwgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50XG4gICAgICAgIDogcGFyZW50LFxuICAgIHByb3BSZWN0U2l6ZSA9IGhvcml6b250YWwgPyAnd2lkdGgnIDogJ2hlaWdodCcsXG4gICAgZGV0YWlscyA9IHtcbiAgICAgIHNjcm9sbFN0YXJ0OiAwLFxuICAgICAgc2Nyb2xsVmlld1NpemU6IC1zdGlja3lTdGFydCAtIHN0aWNreUVuZCxcbiAgICAgIHNjcm9sbE1heFNpemU6IDAsXG4gICAgICBvZmZzZXRTdGFydDogLXN0aWNreVN0YXJ0LFxuICAgICAgb2Zmc2V0RW5kOiAtc3RpY2t5RW5kXG4gICAgfVxuXG4gIGlmIChob3Jpem9udGFsKSB7XG4gICAgaWYgKHBhcmVudCA9PT0gd2luZG93KSB7XG4gICAgICBkZXRhaWxzLnNjcm9sbFN0YXJ0ID0gd2luZG93LnNjcm9sbFhcbiAgICAgIGRldGFpbHMuc2Nyb2xsVmlld1NpemUgKz0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmNsaWVudFdpZHRoXG4gICAgfSBlbHNlIHtcbiAgICAgIGRldGFpbHMuc2Nyb2xsU3RhcnQgPSBwYXJlbnRDYWxjLnNjcm9sbExlZnRcbiAgICAgIGRldGFpbHMuc2Nyb2xsVmlld1NpemUgKz0gcGFyZW50Q2FsYy5jbGllbnRXaWR0aFxuICAgIH1cbiAgICBkZXRhaWxzLnNjcm9sbE1heFNpemUgPSBwYXJlbnRDYWxjLnNjcm9sbFdpZHRoXG5cbiAgICBpZiAocnRsKSB7XG4gICAgICBkZXRhaWxzLnNjcm9sbFN0YXJ0ID0gLWRldGFpbHMuc2Nyb2xsU3RhcnRcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgaWYgKHBhcmVudCA9PT0gd2luZG93KSB7XG4gICAgICBkZXRhaWxzLnNjcm9sbFN0YXJ0ID0gd2luZG93LnNjcm9sbFlcbiAgICAgIGRldGFpbHMuc2Nyb2xsVmlld1NpemUgKz0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmNsaWVudEhlaWdodFxuICAgIH0gZWxzZSB7XG4gICAgICBkZXRhaWxzLnNjcm9sbFN0YXJ0ID0gcGFyZW50Q2FsYy5zY3JvbGxUb3BcbiAgICAgIGRldGFpbHMuc2Nyb2xsVmlld1NpemUgKz0gcGFyZW50Q2FsYy5jbGllbnRIZWlnaHRcbiAgICB9XG4gICAgZGV0YWlscy5zY3JvbGxNYXhTaXplID0gcGFyZW50Q2FsYy5zY3JvbGxIZWlnaHRcbiAgfVxuXG4gIGlmIChiZWZvcmVSZWYgIT09IG51bGwpIHtcbiAgICBmb3IgKFxuICAgICAgbGV0IGVsID0gYmVmb3JlUmVmLnByZXZpb3VzRWxlbWVudFNpYmxpbmc7XG4gICAgICBlbCAhPT0gbnVsbDtcbiAgICAgIGVsID0gZWwucHJldmlvdXNFbGVtZW50U2libGluZ1xuICAgICkge1xuICAgICAgaWYgKCFlbC5jbGFzc0xpc3QuY29udGFpbnMoJ3EtdmlydHVhbC1zY3JvbGwtLXNraXAnKSkge1xuICAgICAgICBkZXRhaWxzLm9mZnNldFN0YXJ0ICs9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpW3Byb3BSZWN0U2l6ZV1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBpZiAoYWZ0ZXJSZWYgIT09IG51bGwpIHtcbiAgICBmb3IgKFxuICAgICAgbGV0IGVsID0gYWZ0ZXJSZWYubmV4dEVsZW1lbnRTaWJsaW5nO1xuICAgICAgZWwgIT09IG51bGw7XG4gICAgICBlbCA9IGVsLm5leHRFbGVtZW50U2libGluZ1xuICAgICkge1xuICAgICAgaWYgKCFlbC5jbGFzc0xpc3QuY29udGFpbnMoJ3EtdmlydHVhbC1zY3JvbGwtLXNraXAnKSkge1xuICAgICAgICBkZXRhaWxzLm9mZnNldEVuZCArPSBlbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVtwcm9wUmVjdFNpemVdXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgaWYgKGNoaWxkICE9PSBwYXJlbnQpIHtcbiAgICBjb25zdCBwYXJlbnRSZWN0ID0gcGFyZW50Q2FsYy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSxcbiAgICAgIGNoaWxkUmVjdCA9IGNoaWxkLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG5cbiAgICBpZiAoaG9yaXpvbnRhbCkge1xuICAgICAgZGV0YWlscy5vZmZzZXRTdGFydCArPSBjaGlsZFJlY3QubGVmdCAtIHBhcmVudFJlY3QubGVmdFxuICAgICAgZGV0YWlscy5vZmZzZXRFbmQgLT0gY2hpbGRSZWN0LndpZHRoXG4gICAgfSBlbHNlIHtcbiAgICAgIGRldGFpbHMub2Zmc2V0U3RhcnQgKz0gY2hpbGRSZWN0LnRvcCAtIHBhcmVudFJlY3QudG9wXG4gICAgICBkZXRhaWxzLm9mZnNldEVuZCAtPSBjaGlsZFJlY3QuaGVpZ2h0XG4gICAgfVxuXG4gICAgaWYgKHBhcmVudCAhPT0gd2luZG93KSB7XG4gICAgICBkZXRhaWxzLm9mZnNldFN0YXJ0ICs9IGRldGFpbHMuc2Nyb2xsU3RhcnRcbiAgICB9XG4gICAgZGV0YWlscy5vZmZzZXRFbmQgKz0gZGV0YWlscy5zY3JvbGxNYXhTaXplIC0gZGV0YWlscy5vZmZzZXRTdGFydFxuICB9XG5cbiAgcmV0dXJuIGRldGFpbHNcbn1cblxuZnVuY3Rpb24gc2V0U2Nyb2xsKHBhcmVudCwgc2Nyb2xsLCBob3Jpem9udGFsLCBydGwpIHtcbiAgaWYgKHNjcm9sbCA9PT0gJ2VuZCcpIHtcbiAgICBzY3JvbGwgPSAocGFyZW50ID09PSB3aW5kb3cgPyBkb2N1bWVudC5ib2R5IDogcGFyZW50KVtcbiAgICAgIGhvcml6b250YWwgPyAnc2Nyb2xsV2lkdGgnIDogJ3Njcm9sbEhlaWdodCdcbiAgICBdXG4gIH1cblxuICBpZiAocGFyZW50ID09PSB3aW5kb3cpIHtcbiAgICBsZXQgbGVmdCwgdG9wXG5cbiAgICBpZiAoaG9yaXpvbnRhbCkge1xuICAgICAgaWYgKHJ0bCkge1xuICAgICAgICBzY3JvbGwgPSAtc2Nyb2xsXG4gICAgICB9XG4gICAgICBsZWZ0ID0gc2Nyb2xsXG4gICAgICB0b3AgPSB3aW5kb3cuc2Nyb2xsWVxuICAgIH0gZWxzZSB7XG4gICAgICBsZWZ0ID0gd2luZG93LnNjcm9sbFhcbiAgICAgIHRvcCA9IHNjcm9sbFxuICAgIH1cblxuICAgIC8vIGJlaGF2aW9yIFwiaW5zdGFudFwiIHNvIHRoYXQgYSBzY3JvbGxlciB3aXRoIENTU1xuICAgIC8vIFwic2Nyb2xsLWJlaGF2aW9yOiBzbW9vdGhcIiBkb2Vzbid0IHR1cm4gdGhpcyBwb3NpdGlvbmluZyBpbnRvIGFuXG4gICAgLy8gYW5pbWF0aW9uLCB3aG9zZSBpbnRlcm1lZGlhdGUgc2Nyb2xsIGV2ZW50cyB3b3VsZCBnZXQgbWlzdGFrZW5cbiAgICAvLyBmb3IgdXNlciBzY3JvbGxpbmcgKCMxODE2OClcbiAgICB3aW5kb3cuc2Nyb2xsVG8oeyBsZWZ0LCB0b3AsIGJlaGF2aW9yOiAnaW5zdGFudCcgfSlcbiAgfSBlbHNlIGlmIChob3Jpem9udGFsKSB7XG4gICAgaWYgKHJ0bCkge1xuICAgICAgc2Nyb2xsID0gLXNjcm9sbFxuICAgIH1cblxuICAgIHBhcmVudC5zY3JvbGxUbyh7IGxlZnQ6IHNjcm9sbCwgYmVoYXZpb3I6ICdpbnN0YW50JyB9KVxuICB9IGVsc2Uge1xuICAgIHBhcmVudC5zY3JvbGxUbyh7IHRvcDogc2Nyb2xsLCBiZWhhdmlvcjogJ2luc3RhbnQnIH0pXG4gIH1cbn1cblxuZnVuY3Rpb24gc3VtU2l6ZShzaXplQWdnLCBzaXplLCBmcm9tLCB0bykge1xuICBpZiAoZnJvbSA+PSB0bykge1xuICAgIHJldHVybiAwXG4gIH1cblxuICBjb25zdCBsYXN0VG8gPSBzaXplLmxlbmd0aCxcbiAgICBmcm9tQWdnID0gTWF0aC5mbG9vcihmcm9tIC8gYWdnQnVja2V0U2l6ZSksXG4gICAgdG9BZ2cgPSBNYXRoLmZsb29yKCh0byAtIDEpIC8gYWdnQnVja2V0U2l6ZSkgKyAxXG5cbiAgbGV0IHRvdGFsID0gMFxuXG4gIGZvciAobGV0IGkgPSBmcm9tQWdnOyBpIDwgdG9BZ2c7IGkrKykge1xuICAgIHRvdGFsICs9IHNpemVBZ2dbaV1cbiAgfVxuXG4gIGlmIChmcm9tICUgYWdnQnVja2V0U2l6ZSAhPT0gMCkge1xuICAgIGZvciAobGV0IGkgPSBmcm9tQWdnICogYWdnQnVja2V0U2l6ZTsgaSA8IGZyb207IGkrKykge1xuICAgICAgdG90YWwgLT0gc2l6ZVtpXVxuICAgIH1cbiAgfVxuXG4gIGlmICh0byAlIGFnZ0J1Y2tldFNpemUgIT09IDAgJiYgdG8gIT09IGxhc3RUbykge1xuICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKHRvQWdnICogYWdnQnVja2V0U2l6ZSwgbGFzdFRvKVxuICAgIGZvciAobGV0IGkgPSB0bzsgaSA8IGVuZDsgaSsrKSB7XG4gICAgICB0b3RhbCAtPSBzaXplW2ldXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRvdGFsXG59XG5cbmNvbnN0IGNvbW1vblZpcnRTY3JvbGxQcm9wcyA9IHtcbiAgdmlydHVhbFNjcm9sbFNsaWNlU2l6ZToge1xuICAgIHR5cGU6IFtOdW1iZXIsIFN0cmluZ10sXG4gICAgZGVmYXVsdDogMTBcbiAgfSxcblxuICB2aXJ0dWFsU2Nyb2xsU2xpY2VSYXRpb0JlZm9yZToge1xuICAgIHR5cGU6IFtOdW1iZXIsIFN0cmluZ10sXG4gICAgZGVmYXVsdDogMVxuICB9LFxuXG4gIHZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQWZ0ZXI6IHtcbiAgICB0eXBlOiBbTnVtYmVyLCBTdHJpbmddLFxuICAgIGRlZmF1bHQ6IDFcbiAgfSxcblxuICB2aXJ0dWFsU2Nyb2xsSXRlbVNpemU6IHtcbiAgICB0eXBlOiBbTnVtYmVyLCBTdHJpbmddLFxuICAgIGRlZmF1bHQ6IDI0XG4gIH0sXG5cbiAgdmlydHVhbFNjcm9sbFN0aWNreVNpemVTdGFydDoge1xuICAgIHR5cGU6IFtOdW1iZXIsIFN0cmluZ10sXG4gICAgZGVmYXVsdDogMFxuICB9LFxuXG4gIHZpcnR1YWxTY3JvbGxTdGlja3lTaXplRW5kOiB7XG4gICAgdHlwZTogW051bWJlciwgU3RyaW5nXSxcbiAgICBkZWZhdWx0OiAwXG4gIH0sXG5cbiAgdGFibGVDb2xzcGFuOiBbTnVtYmVyLCBTdHJpbmddXG59XG5cbmV4cG9ydCBjb25zdCBjb21tb25WaXJ0U2Nyb2xsUHJvcHNMaXN0ID0gT2JqZWN0LmtleXMoY29tbW9uVmlydFNjcm9sbFByb3BzKVxuXG5leHBvcnQgY29uc3QgdXNlVmlydHVhbFNjcm9sbFByb3BzID0ge1xuICB2aXJ0dWFsU2Nyb2xsSG9yaXpvbnRhbDogQm9vbGVhbixcbiAgb25WaXJ0dWFsU2Nyb2xsOiBGdW5jdGlvbixcbiAgLi4uY29tbW9uVmlydFNjcm9sbFByb3BzXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VWaXJ0dWFsU2Nyb2xsKHtcbiAgdmlydHVhbFNjcm9sbExlbmd0aCxcbiAgZ2V0VmlydHVhbFNjcm9sbFRhcmdldCxcbiAgZ2V0VmlydHVhbFNjcm9sbEVsLFxuICB2aXJ0dWFsU2Nyb2xsSXRlbVNpemVDb21wdXRlZCAvLyBvcHRpb25hbFxufSkge1xuICBjb25zdCB2bSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG5cbiAgY29uc3QgeyBwcm9wcywgZW1pdCwgcHJveHkgfSA9IHZtXG4gIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICBsZXQgcHJldlNjcm9sbFN0YXJ0LFxuICAgIHByZXZUb0luZGV4LFxuICAgIGxvY2FsU2Nyb2xsVmlld1NpemUsXG4gICAgdmlydHVhbFNjcm9sbFNpemVzQWdnID0gW10sXG4gICAgdmlydHVhbFNjcm9sbFNpemVzXG5cbiAgY29uc3QgdmlydHVhbFNjcm9sbFBhZGRpbmdCZWZvcmUgPSByZWYoMClcbiAgY29uc3QgdmlydHVhbFNjcm9sbFBhZGRpbmdBZnRlciA9IHJlZigwKVxuICBjb25zdCB2aXJ0dWFsU2Nyb2xsU2xpY2VTaXplQ29tcHV0ZWQgPSByZWYoe30pXG5cbiAgY29uc3QgYmVmb3JlUmVmID0gc2hhbGxvd1JlZihudWxsKVxuICBjb25zdCBhZnRlclJlZiA9IHNoYWxsb3dSZWYobnVsbClcbiAgY29uc3QgY29udGVudFJlZiA9IHNoYWxsb3dSZWYobnVsbClcblxuICBjb25zdCB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZSA9IHJlZih7IGZyb206IDAsIHRvOiAwIH0pXG5cbiAgY29uc3QgY29sc3BhbkF0dHIgPSBjb21wdXRlZCgoKSA9PlxuICAgIHByb3BzLnRhYmxlQ29sc3BhbiAhPT0gdm9pZCAwID8gcHJvcHMudGFibGVDb2xzcGFuIDogMTAwXG4gIClcblxuICBpZiAodmlydHVhbFNjcm9sbEl0ZW1TaXplQ29tcHV0ZWQgPT09IHZvaWQgMCkge1xuICAgIHZpcnR1YWxTY3JvbGxJdGVtU2l6ZUNvbXB1dGVkID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMudmlydHVhbFNjcm9sbEl0ZW1TaXplKVxuICB9XG5cbiAgY29uc3QgbmVlZHNSZXNldCA9IGNvbXB1dGVkKFxuICAgICgpID0+XG4gICAgICB2aXJ0dWFsU2Nyb2xsSXRlbVNpemVDb21wdXRlZC52YWx1ZSArICc7JyArIHByb3BzLnZpcnR1YWxTY3JvbGxIb3Jpem9udGFsXG4gIClcblxuICBjb25zdCBuZWVkc1NsaWNlUmVjYWxjID0gY29tcHV0ZWQoXG4gICAgKCkgPT5cbiAgICAgIG5lZWRzUmVzZXQudmFsdWUgK1xuICAgICAgJzsnICtcbiAgICAgIHByb3BzLnZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQmVmb3JlICtcbiAgICAgICc7JyArXG4gICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsU2xpY2VSYXRpb0FmdGVyXG4gIClcblxuICB3YXRjaChuZWVkc1NsaWNlUmVjYWxjLCAoKSA9PiB7XG4gICAgc2V0VmlydHVhbFNjcm9sbFNpemUoKVxuICB9KVxuICB3YXRjaChuZWVkc1Jlc2V0LCByZXNldClcblxuICBmdW5jdGlvbiByZXNldCgpIHtcbiAgICBsb2NhbFJlc2V0VmlydHVhbFNjcm9sbChwcmV2VG9JbmRleCwgdHJ1ZSlcbiAgfVxuXG4gIGZ1bmN0aW9uIHJlZnJlc2godG9JbmRleCkge1xuICAgIGxvY2FsUmVzZXRWaXJ0dWFsU2Nyb2xsKHRvSW5kZXggPT09IHZvaWQgMCA/IHByZXZUb0luZGV4IDogdG9JbmRleClcbiAgfVxuXG4gIGZ1bmN0aW9uIHNjcm9sbFRvKHRvSW5kZXgsIGVkZ2UpIHtcbiAgICBjb25zdCBzY3JvbGxFbCA9IGdldFZpcnR1YWxTY3JvbGxUYXJnZXQoKVxuXG4gICAgaWYgKHNjcm9sbEVsID09PSB2b2lkIDAgfHwgc2Nyb2xsRWwgPT09IG51bGwgfHwgc2Nyb2xsRWwubm9kZVR5cGUgPT09IDgpIHtcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIC8vIGEgc2Nyb2xsIGV2ZW50IHN0aWxsIHBlbmRpbmcgaXRzIGRlYm91bmNlIHdvdWxkIHJlLXNsaWNlIGZvciBhXG4gICAgLy8gcG9zaXRpb24gdGhpcyByZXF1ZXN0IHN1cGVyc2VkZXMsIGFuZCBpZiBpdCBnb3QgdG8gcnVuIGJlZm9yZVxuICAgIC8vIHRoZSBmcmFtZSBhcHBseWluZyB0aGUgcmVxdWVzdGVkIHBvc2l0aW9uIChhIGZyYW1lIHNsb3dlciB0aGFuXG4gICAgLy8gdGhlIGRlYm91bmNlKSBpdCB3b3VsZCBtYWtlIHRoYXQgZnJhbWUgZ2l2ZSB1cDsgdGhlIGFwcGxpZWRcbiAgICAvLyBwb3NpdGlvbiBmaXJlcyBpdHMgb3duIHNjcm9sbCBldmVudFxuICAgIG9uVmlydHVhbFNjcm9sbEV2dC5jYW5jZWwoKVxuXG4gICAgY29uc3Qgc2Nyb2xsRGV0YWlscyA9IGdldFNjcm9sbERldGFpbHMoXG4gICAgICBzY3JvbGxFbCxcbiAgICAgIGdldFZpcnR1YWxTY3JvbGxFbCgpLFxuICAgICAgYmVmb3JlUmVmLnZhbHVlLFxuICAgICAgYWZ0ZXJSZWYudmFsdWUsXG4gICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsSG9yaXpvbnRhbCxcbiAgICAgICRxLmxhbmcucnRsLFxuICAgICAgcHJvcHMudmlydHVhbFNjcm9sbFN0aWNreVNpemVTdGFydCxcbiAgICAgIHByb3BzLnZpcnR1YWxTY3JvbGxTdGlja3lTaXplRW5kXG4gICAgKVxuXG4gICAgaWYgKGxvY2FsU2Nyb2xsVmlld1NpemUgIT09IHNjcm9sbERldGFpbHMuc2Nyb2xsVmlld1NpemUpIHtcbiAgICAgIHNldFZpcnR1YWxTY3JvbGxTaXplKHNjcm9sbERldGFpbHMuc2Nyb2xsVmlld1NpemUpXG4gICAgfVxuXG4gICAgc2V0VmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UoXG4gICAgICBzY3JvbGxFbCxcbiAgICAgIHNjcm9sbERldGFpbHMsXG4gICAgICBNYXRoLm1pbihcbiAgICAgICAgdmlydHVhbFNjcm9sbExlbmd0aC52YWx1ZSAtIDEsXG4gICAgICAgIE1hdGgubWF4KDAsIE51bWJlci5wYXJzZUludCh0b0luZGV4LCAxMCkgfHwgMClcbiAgICAgICksXG4gICAgICAwLFxuICAgICAgc2Nyb2xsVG9FZGdlcy5pbmNsdWRlcyhlZGdlKVxuICAgICAgICA/IGVkZ2VcbiAgICAgICAgOiBwcmV2VG9JbmRleCAhPT0gLTEgJiYgdG9JbmRleCA+IHByZXZUb0luZGV4XG4gICAgICAgICAgPyAnZW5kJ1xuICAgICAgICAgIDogJ3N0YXJ0J1xuICAgIClcbiAgfVxuXG4gIGZ1bmN0aW9uIGxvY2FsT25WaXJ0dWFsU2Nyb2xsRXZ0KCkge1xuICAgIGNvbnN0IHNjcm9sbEVsID0gZ2V0VmlydHVhbFNjcm9sbFRhcmdldCgpXG5cbiAgICBpZiAoc2Nyb2xsRWwgPT09IHZvaWQgMCB8fCBzY3JvbGxFbCA9PT0gbnVsbCB8fCBzY3JvbGxFbC5ub2RlVHlwZSA9PT0gOCkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3Qgc2Nyb2xsRGV0YWlscyA9IGdldFNjcm9sbERldGFpbHMoXG4gICAgICAgIHNjcm9sbEVsLFxuICAgICAgICBnZXRWaXJ0dWFsU2Nyb2xsRWwoKSxcbiAgICAgICAgYmVmb3JlUmVmLnZhbHVlLFxuICAgICAgICBhZnRlclJlZi52YWx1ZSxcbiAgICAgICAgcHJvcHMudmlydHVhbFNjcm9sbEhvcml6b250YWwsXG4gICAgICAgICRxLmxhbmcucnRsLFxuICAgICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsU3RpY2t5U2l6ZVN0YXJ0LFxuICAgICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsU3RpY2t5U2l6ZUVuZFxuICAgICAgKSxcbiAgICAgIGxpc3RMYXN0SW5kZXggPSB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlIC0gMSxcbiAgICAgIGxpc3RFbmRPZmZzZXQgPVxuICAgICAgICBzY3JvbGxEZXRhaWxzLnNjcm9sbE1heFNpemUgLVxuICAgICAgICBzY3JvbGxEZXRhaWxzLm9mZnNldFN0YXJ0IC1cbiAgICAgICAgc2Nyb2xsRGV0YWlscy5vZmZzZXRFbmQgLVxuICAgICAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0FmdGVyLnZhbHVlXG5cbiAgICBpZiAocHJldlNjcm9sbFN0YXJ0ID09PSBzY3JvbGxEZXRhaWxzLnNjcm9sbFN0YXJ0KSByZXR1cm5cblxuICAgIGlmIChzY3JvbGxEZXRhaWxzLnNjcm9sbE1heFNpemUgPD0gMCkge1xuICAgICAgc2V0VmlydHVhbFNjcm9sbFNsaWNlUmFuZ2Uoc2Nyb2xsRWwsIHNjcm9sbERldGFpbHMsIDAsIDApXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAobG9jYWxTY3JvbGxWaWV3U2l6ZSAhPT0gc2Nyb2xsRGV0YWlscy5zY3JvbGxWaWV3U2l6ZSkge1xuICAgICAgc2V0VmlydHVhbFNjcm9sbFNpemUoc2Nyb2xsRGV0YWlscy5zY3JvbGxWaWV3U2l6ZSlcbiAgICB9XG5cbiAgICB1cGRhdGVWaXJ0dWFsU2Nyb2xsU2l6ZXModmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUuZnJvbSlcblxuICAgIGNvbnN0IHNjcm9sbE1heFN0YXJ0ID0gTWF0aC5mbG9vcihcbiAgICAgIHNjcm9sbERldGFpbHMuc2Nyb2xsTWF4U2l6ZSAtXG4gICAgICAgIE1hdGgubWF4KHNjcm9sbERldGFpbHMuc2Nyb2xsVmlld1NpemUsIHNjcm9sbERldGFpbHMub2Zmc2V0RW5kKSAtXG4gICAgICAgIE1hdGgubWluKFxuICAgICAgICAgIHZpcnR1YWxTY3JvbGxTaXplc1tsaXN0TGFzdEluZGV4XSxcbiAgICAgICAgICBzY3JvbGxEZXRhaWxzLnNjcm9sbFZpZXdTaXplIC8gMlxuICAgICAgICApXG4gICAgKVxuXG4gICAgaWYgKFxuICAgICAgc2Nyb2xsTWF4U3RhcnQgPiAwICYmXG4gICAgICBNYXRoLmNlaWwoc2Nyb2xsRGV0YWlscy5zY3JvbGxTdGFydCkgPj0gc2Nyb2xsTWF4U3RhcnRcbiAgICApIHtcbiAgICAgIHNldFZpcnR1YWxTY3JvbGxTbGljZVJhbmdlKFxuICAgICAgICBzY3JvbGxFbCxcbiAgICAgICAgc2Nyb2xsRGV0YWlscyxcbiAgICAgICAgbGlzdExhc3RJbmRleCxcbiAgICAgICAgc2Nyb2xsRGV0YWlscy5zY3JvbGxNYXhTaXplIC1cbiAgICAgICAgICBzY3JvbGxEZXRhaWxzLm9mZnNldEVuZCAtXG4gICAgICAgICAgdmlydHVhbFNjcm9sbFNpemVzQWdnLnJlZHVjZShzdW1GbiwgMClcbiAgICAgIClcblxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbGV0IHRvSW5kZXggPSAwLFxuICAgICAgbGlzdE9mZnNldCA9IHNjcm9sbERldGFpbHMuc2Nyb2xsU3RhcnQgLSBzY3JvbGxEZXRhaWxzLm9mZnNldFN0YXJ0LFxuICAgICAgb2Zmc2V0ID0gbGlzdE9mZnNldFxuXG4gICAgaWYgKFxuICAgICAgbGlzdE9mZnNldCA8PSBsaXN0RW5kT2Zmc2V0ICYmXG4gICAgICBsaXN0T2Zmc2V0ICsgc2Nyb2xsRGV0YWlscy5zY3JvbGxWaWV3U2l6ZSA+PVxuICAgICAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0JlZm9yZS52YWx1ZVxuICAgICkge1xuICAgICAgbGlzdE9mZnNldCAtPSB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0JlZm9yZS52YWx1ZVxuICAgICAgdG9JbmRleCA9IHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLmZyb21cbiAgICAgIG9mZnNldCA9IGxpc3RPZmZzZXRcbiAgICB9IGVsc2Uge1xuICAgICAgZm9yIChcbiAgICAgICAgbGV0IGogPSAwO1xuICAgICAgICBsaXN0T2Zmc2V0ID49IHZpcnR1YWxTY3JvbGxTaXplc0FnZ1tqXSAmJiB0b0luZGV4IDwgbGlzdExhc3RJbmRleDtcbiAgICAgICAgaisrXG4gICAgICApIHtcbiAgICAgICAgbGlzdE9mZnNldCAtPSB2aXJ0dWFsU2Nyb2xsU2l6ZXNBZ2dbal1cbiAgICAgICAgdG9JbmRleCArPSBhZ2dCdWNrZXRTaXplXG4gICAgICB9XG4gICAgfVxuXG4gICAgd2hpbGUgKGxpc3RPZmZzZXQgPiAwICYmIHRvSW5kZXggPCBsaXN0TGFzdEluZGV4KSB7XG4gICAgICBsaXN0T2Zmc2V0IC09IHZpcnR1YWxTY3JvbGxTaXplc1t0b0luZGV4XVxuICAgICAgaWYgKGxpc3RPZmZzZXQgPiAtc2Nyb2xsRGV0YWlscy5zY3JvbGxWaWV3U2l6ZSkge1xuICAgICAgICB0b0luZGV4KytcbiAgICAgICAgb2Zmc2V0ID0gbGlzdE9mZnNldFxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgb2Zmc2V0ID0gdmlydHVhbFNjcm9sbFNpemVzW3RvSW5kZXhdICsgbGlzdE9mZnNldFxuICAgICAgfVxuICAgIH1cblxuICAgIHNldFZpcnR1YWxTY3JvbGxTbGljZVJhbmdlKHNjcm9sbEVsLCBzY3JvbGxEZXRhaWxzLCB0b0luZGV4LCBvZmZzZXQpXG4gIH1cblxuICBmdW5jdGlvbiBzZXRWaXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZShcbiAgICBzY3JvbGxFbCxcbiAgICBzY3JvbGxEZXRhaWxzLFxuICAgIHRvSW5kZXgsXG4gICAgb2Zmc2V0LFxuICAgIGFsaWduXG4gICkge1xuICAgIGNvbnN0IGFsaWduRm9yY2UgPSB0eXBlb2YgYWxpZ24gPT09ICdzdHJpbmcnICYmIGFsaWduLmluY2x1ZGVzKCctZm9yY2UnKVxuICAgIGNvbnN0IGFsaWduRW5kID0gYWxpZ25Gb3JjZSA/IGFsaWduLnJlcGxhY2UoJy1mb3JjZScsICcnKSA6IGFsaWduXG4gICAgY29uc3QgYWxpZ25SYW5nZSA9IGFsaWduRW5kICE9PSB2b2lkIDAgPyBhbGlnbkVuZCA6ICdzdGFydCdcblxuICAgIGxldCBmcm9tID0gTWF0aC5tYXgoXG4gICAgICAgIDAsXG4gICAgICAgIHRvSW5kZXggLSB2aXJ0dWFsU2Nyb2xsU2xpY2VTaXplQ29tcHV0ZWQudmFsdWVbYWxpZ25SYW5nZV1cbiAgICAgICksXG4gICAgICB0byA9IGZyb20gKyB2aXJ0dWFsU2Nyb2xsU2xpY2VTaXplQ29tcHV0ZWQudmFsdWUudG90YWxcblxuICAgIGlmICh0byA+IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUpIHtcbiAgICAgIHRvID0gdmlydHVhbFNjcm9sbExlbmd0aC52YWx1ZVxuICAgICAgZnJvbSA9IE1hdGgubWF4KDAsIHRvIC0gdmlydHVhbFNjcm9sbFNsaWNlU2l6ZUNvbXB1dGVkLnZhbHVlLnRvdGFsKVxuICAgIH1cblxuICAgIHByZXZTY3JvbGxTdGFydCA9IHNjcm9sbERldGFpbHMuc2Nyb2xsU3RhcnRcblxuICAgIGNvbnN0IHJhbmdlQ2hhbmdlZCA9XG4gICAgICBmcm9tICE9PSB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tIHx8XG4gICAgICB0byAhPT0gdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUudG9cblxuICAgIGlmICghcmFuZ2VDaGFuZ2VkICYmIGFsaWduRW5kID09PSB2b2lkIDApIHtcbiAgICAgIGVtaXRTY3JvbGwodG9JbmRleClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGNvbnN0IHsgYWN0aXZlRWxlbWVudCB9ID0gZG9jdW1lbnRcbiAgICBjb25zdCBjb250ZW50RWwgPSBjb250ZW50UmVmLnZhbHVlXG4gICAgaWYgKFxuICAgICAgcmFuZ2VDaGFuZ2VkICYmXG4gICAgICBjb250ZW50RWwgIT09IG51bGwgJiZcbiAgICAgIGNvbnRlbnRFbCAhPT0gYWN0aXZlRWxlbWVudCAmJlxuICAgICAgY29udGVudEVsLmNvbnRhaW5zKGFjdGl2ZUVsZW1lbnQpXG4gICAgKSB7XG4gICAgICBjb250ZW50RWwuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXNvdXQnLCBvbkJsdXJSZWZvY3VzRm4pXG5cbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBjb250ZW50RWw/LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2ZvY3Vzb3V0Jywgb25CbHVyUmVmb2N1c0ZuKVxuICAgICAgfSwgMClcbiAgICB9XG5cbiAgICBzZXRPdmVyZmxvd0FuY2hvcihjb250ZW50RWwsIHRvSW5kZXggLSBmcm9tKVxuXG4gICAgY29uc3Qgc2l6ZUJlZm9yZSA9XG4gICAgICBhbGlnbkVuZCAhPT0gdm9pZCAwXG4gICAgICAgID8gdmlydHVhbFNjcm9sbFNpemVzLnNsaWNlKGZyb20sIHRvSW5kZXgpLnJlZHVjZShzdW1GbiwgMClcbiAgICAgICAgOiAwXG5cbiAgICBpZiAocmFuZ2VDaGFuZ2VkKSB7XG4gICAgICAvLyB2dWUga2V5IG1hdGNoaW5nIGFsZ29yaXRobSB3b3JrcyBvbmx5IGlmXG4gICAgICAvLyB0aGUgYXJyYXkgb2YgVk5vZGVzIGNoYW5nZXMgb24gb25seSBvbmUgb2YgdGhlIGVuZHNcbiAgICAgIC8vIHNvIHdlIGZpcnN0IGNoYW5nZSBvbmUgZW5kIGFuZCB0aGVuIHRoZSBvdGhlclxuXG4gICAgICBjb25zdCB0ZW1wVG8gPVxuICAgICAgICB0byA+PSB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tICYmXG4gICAgICAgIGZyb20gPD0gdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUudG9cbiAgICAgICAgICA/IHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLnRvXG4gICAgICAgICAgOiB0b1xuXG4gICAgICB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZSA9IHsgZnJvbSwgdG86IHRlbXBUbyB9XG4gICAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0JlZm9yZS52YWx1ZSA9IHN1bVNpemUoXG4gICAgICAgIHZpcnR1YWxTY3JvbGxTaXplc0FnZyxcbiAgICAgICAgdmlydHVhbFNjcm9sbFNpemVzLFxuICAgICAgICAwLFxuICAgICAgICBmcm9tXG4gICAgICApXG4gICAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0FmdGVyLnZhbHVlID0gc3VtU2l6ZShcbiAgICAgICAgdmlydHVhbFNjcm9sbFNpemVzQWdnLFxuICAgICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXMsXG4gICAgICAgIHRvLFxuICAgICAgICB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlXG4gICAgICApXG5cbiAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgIGlmIChcbiAgICAgICAgICB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS50byAhPT0gdG8gJiZcbiAgICAgICAgICBwcmV2U2Nyb2xsU3RhcnQgPT09IHNjcm9sbERldGFpbHMuc2Nyb2xsU3RhcnRcbiAgICAgICAgKSB7XG4gICAgICAgICAgdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUgPSB7XG4gICAgICAgICAgICBmcm9tOiB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tLFxuICAgICAgICAgICAgdG9cbiAgICAgICAgICB9XG4gICAgICAgICAgdmlydHVhbFNjcm9sbFBhZGRpbmdBZnRlci52YWx1ZSA9IHN1bVNpemUoXG4gICAgICAgICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXNBZ2csXG4gICAgICAgICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXMsXG4gICAgICAgICAgICB0byxcbiAgICAgICAgICAgIHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWVcbiAgICAgICAgICApXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuXG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgIC8vIGlmIHRoZSBzY3JvbGwgd2FzIGNoYW5nZWQgZ2l2ZSB1cFxuICAgICAgLy8gKGFub3RoZXIgY2FsbCB0byBzZXRWaXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZSBiZWZvcmUgYW5pbWF0aW9uIGZyYW1lKVxuICAgICAgaWYgKHByZXZTY3JvbGxTdGFydCAhPT0gc2Nyb2xsRGV0YWlscy5zY3JvbGxTdGFydCkgcmV0dXJuXG5cbiAgICAgIGlmIChyYW5nZUNoYW5nZWQpIHtcbiAgICAgICAgdXBkYXRlVmlydHVhbFNjcm9sbFNpemVzKGZyb20pXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNpemVBZnRlciA9IHZpcnR1YWxTY3JvbGxTaXplc1xuICAgICAgICAgIC5zbGljZShmcm9tLCB0b0luZGV4KVxuICAgICAgICAgIC5yZWR1Y2Uoc3VtRm4sIDApLFxuICAgICAgICBwb3NTdGFydCA9XG4gICAgICAgICAgc2l6ZUFmdGVyICtcbiAgICAgICAgICBzY3JvbGxEZXRhaWxzLm9mZnNldFN0YXJ0ICtcbiAgICAgICAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0JlZm9yZS52YWx1ZSxcbiAgICAgICAgcG9zRW5kID0gcG9zU3RhcnQgKyB2aXJ0dWFsU2Nyb2xsU2l6ZXNbdG9JbmRleF1cblxuICAgICAgbGV0IHNjcm9sbFBvc2l0aW9uID0gcG9zU3RhcnQgKyBvZmZzZXRcblxuICAgICAgaWYgKGFsaWduRW5kICE9PSB2b2lkIDApIHtcbiAgICAgICAgY29uc3Qgc2l6ZURpZmYgPSBzaXplQWZ0ZXIgLSBzaXplQmVmb3JlXG4gICAgICAgIGNvbnN0IHNjcm9sbFN0YXJ0ID0gc2Nyb2xsRGV0YWlscy5zY3JvbGxTdGFydCArIHNpemVEaWZmXG5cbiAgICAgICAgc2Nyb2xsUG9zaXRpb24gPVxuICAgICAgICAgICFhbGlnbkZvcmNlICYmXG4gICAgICAgICAgc2Nyb2xsU3RhcnQgPCBwb3NTdGFydCAmJlxuICAgICAgICAgIHBvc0VuZCA8IHNjcm9sbFN0YXJ0ICsgc2Nyb2xsRGV0YWlscy5zY3JvbGxWaWV3U2l6ZVxuICAgICAgICAgICAgPyBzY3JvbGxTdGFydFxuICAgICAgICAgICAgOiBhbGlnbkVuZCA9PT0gJ2VuZCdcbiAgICAgICAgICAgICAgPyBwb3NFbmQgLSBzY3JvbGxEZXRhaWxzLnNjcm9sbFZpZXdTaXplXG4gICAgICAgICAgICAgIDogcG9zU3RhcnQgLVxuICAgICAgICAgICAgICAgIChhbGlnbkVuZCA9PT0gJ3N0YXJ0J1xuICAgICAgICAgICAgICAgICAgPyAwXG4gICAgICAgICAgICAgICAgICA6IE1hdGgucm91bmQoXG4gICAgICAgICAgICAgICAgICAgICAgKHNjcm9sbERldGFpbHMuc2Nyb2xsVmlld1NpemUgLVxuICAgICAgICAgICAgICAgICAgICAgICAgdmlydHVhbFNjcm9sbFNpemVzW3RvSW5kZXhdKSAvXG4gICAgICAgICAgICAgICAgICAgICAgICAyXG4gICAgICAgICAgICAgICAgICAgICkpXG4gICAgICB9XG5cbiAgICAgIHByZXZTY3JvbGxTdGFydCA9IHNjcm9sbFBvc2l0aW9uXG5cbiAgICAgIHNldFNjcm9sbChcbiAgICAgICAgc2Nyb2xsRWwsXG4gICAgICAgIHNjcm9sbFBvc2l0aW9uLFxuICAgICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsSG9yaXpvbnRhbCxcbiAgICAgICAgJHEubGFuZy5ydGxcbiAgICAgIClcblxuICAgICAgZW1pdFNjcm9sbCh0b0luZGV4KVxuICAgIH0pXG4gIH1cblxuICBmdW5jdGlvbiB1cGRhdGVWaXJ0dWFsU2Nyb2xsU2l6ZXMoZnJvbSkge1xuICAgIGNvbnN0IGNvbnRlbnRFbCA9IGNvbnRlbnRSZWYudmFsdWVcblxuICAgIGlmIChjb250ZW50RWwpIHtcbiAgICAgIGNvbnN0IGNoaWxkcmVuID0gZmlsdGVyUHJvdG8uY2FsbChcbiAgICAgICAgICBjb250ZW50RWwuY2hpbGRyZW4sXG4gICAgICAgICAgZWwgPT4gZWwuY2xhc3NMaXN0ICYmICFlbC5jbGFzc0xpc3QuY29udGFpbnMoJ3EtdmlydHVhbC1zY3JvbGwtLXNraXAnKVxuICAgICAgICApLFxuICAgICAgICBjaGlsZHJlbkxlbmd0aCA9IGNoaWxkcmVuLmxlbmd0aCxcbiAgICAgICAgLy8gbWVhc3VyZWQgdGhyb3VnaCB0aGUgbGF5b3V0IHJlY3QgcmF0aGVyIHRoYW4gb2Zmc2V0V2lkdGgvSGVpZ2h0OlxuICAgICAgICAvLyB0aG9zZSByb3VuZCB0byBpbnRlZ2VycywgYW5kIGFuIGl0ZW0gd2l0aCBhIGZyYWN0aW9uYWwgc2l6ZSAoYVxuICAgICAgICAvLyBkZW5zZSBRVGFibGUgcm93IHdpdGggaXRzIHNlcGFyYXRvciBpcyAyOC41cHgpIHdvdWxkIHRoZW4gZHJpZnRcbiAgICAgICAgLy8gaGFsZiBhIHBpeGVsIHBlciBpdGVtIGJldHdlZW4gdGhlIHBhZGRpbmdzIGFuZCB0aGUgcmVhbCBjb250ZW50LFxuICAgICAgICAvLyBzaGlmdGluZyB0aGUgcm93cyBvbiBldmVyeSByZS1zbGljZSAoIzE1NzU0KVxuICAgICAgICBzaXplRm4gPSBwcm9wcy52aXJ0dWFsU2Nyb2xsSG9yaXpvbnRhbFxuICAgICAgICAgID8gZWwgPT4gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGhcbiAgICAgICAgICA6IGVsID0+IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodFxuXG4gICAgICBsZXQgaW5kZXggPSBmcm9tLFxuICAgICAgICBzaXplLFxuICAgICAgICBkaWZmXG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY2hpbGRyZW5MZW5ndGg7KSB7XG4gICAgICAgIHNpemUgPSBzaXplRm4oY2hpbGRyZW5baV0pXG4gICAgICAgIGkrK1xuXG4gICAgICAgIHdoaWxlIChcbiAgICAgICAgICBpIDwgY2hpbGRyZW5MZW5ndGggJiZcbiAgICAgICAgICBjaGlsZHJlbltpXS5jbGFzc0xpc3QuY29udGFpbnMoJ3EtdmlydHVhbC1zY3JvbGwtLXdpdGgtcHJldicpXG4gICAgICAgICkge1xuICAgICAgICAgIHNpemUgKz0gc2l6ZUZuKGNoaWxkcmVuW2ldKVxuICAgICAgICAgIGkrK1xuICAgICAgICB9XG5cbiAgICAgICAgZGlmZiA9IHNpemUgLSB2aXJ0dWFsU2Nyb2xsU2l6ZXNbaW5kZXhdXG5cbiAgICAgICAgaWYgKGRpZmYgIT09IDApIHtcbiAgICAgICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXNbaW5kZXhdICs9IGRpZmZcbiAgICAgICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXNBZ2dbTWF0aC5mbG9vcihpbmRleCAvIGFnZ0J1Y2tldFNpemUpXSArPSBkaWZmXG4gICAgICAgIH1cblxuICAgICAgICBpbmRleCsrXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gb25CbHVyUmVmb2N1c0ZuKCkge1xuICAgIC8vIHRoZSBjb250ZW50IGVsIGlzIHRhbGxlciB0aGFuIHRoZSBzY3JvbGxwb3J0LCBzbyBhIHBsYWluIGZvY3VzKClcbiAgICAvLyB3b3VsZCBhbGlnbiBpdHMgdG9wIGVkZ2Ugd2l0aCB0aGUgc2Nyb2xscG9ydCdzIG9uZVxuICAgIGNvbnRlbnRSZWYudmFsdWU/LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KVxuICB9XG5cbiAgZnVuY3Rpb24gbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwodG9JbmRleCwgZnVsbFJlc2V0KSB7XG4gICAgY29uc3QgZGVmYXVsdFNpemUgPSBOdW1iZXIodmlydHVhbFNjcm9sbEl0ZW1TaXplQ29tcHV0ZWQudmFsdWUpXG5cbiAgICBpZiAoZnVsbFJlc2V0IHx8ICFBcnJheS5pc0FycmF5KHZpcnR1YWxTY3JvbGxTaXplcykpIHtcbiAgICAgIHZpcnR1YWxTY3JvbGxTaXplcyA9IFtdXG4gICAgfVxuXG4gICAgY29uc3Qgb2xkVmlydHVhbFNjcm9sbFNpemVzTGVuZ3RoID0gdmlydHVhbFNjcm9sbFNpemVzLmxlbmd0aFxuXG4gICAgdmlydHVhbFNjcm9sbFNpemVzLmxlbmd0aCA9IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWVcblxuICAgIGZvciAoXG4gICAgICBsZXQgaSA9IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUgLSAxO1xuICAgICAgaSA+PSBvbGRWaXJ0dWFsU2Nyb2xsU2l6ZXNMZW5ndGg7XG4gICAgICBpLS1cbiAgICApIHtcbiAgICAgIHZpcnR1YWxTY3JvbGxTaXplc1tpXSA9IGRlZmF1bHRTaXplXG4gICAgfVxuXG4gICAgY29uc3Qgak1heCA9IE1hdGguZmxvb3IoKHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUgLSAxKSAvIGFnZ0J1Y2tldFNpemUpXG4gICAgdmlydHVhbFNjcm9sbFNpemVzQWdnID0gW11cbiAgICBmb3IgKGxldCBqID0gMDsgaiA8PSBqTWF4OyBqKyspIHtcbiAgICAgIGxldCBzaXplID0gMFxuICAgICAgY29uc3QgaU1heCA9IE1hdGgubWluKChqICsgMSkgKiBhZ2dCdWNrZXRTaXplLCB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlKVxuICAgICAgZm9yIChsZXQgaSA9IGogKiBhZ2dCdWNrZXRTaXplOyBpIDwgaU1heDsgaSsrKSB7XG4gICAgICAgIHNpemUgKz0gdmlydHVhbFNjcm9sbFNpemVzW2ldXG4gICAgICB9XG4gICAgICB2aXJ0dWFsU2Nyb2xsU2l6ZXNBZ2cucHVzaChzaXplKVxuICAgIH1cblxuICAgIHByZXZUb0luZGV4ID0gLTFcbiAgICBwcmV2U2Nyb2xsU3RhcnQgPSB2b2lkIDBcblxuICAgIHZpcnR1YWxTY3JvbGxQYWRkaW5nQmVmb3JlLnZhbHVlID0gc3VtU2l6ZShcbiAgICAgIHZpcnR1YWxTY3JvbGxTaXplc0FnZyxcbiAgICAgIHZpcnR1YWxTY3JvbGxTaXplcyxcbiAgICAgIDAsXG4gICAgICB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tXG4gICAgKVxuICAgIHZpcnR1YWxTY3JvbGxQYWRkaW5nQWZ0ZXIudmFsdWUgPSBzdW1TaXplKFxuICAgICAgdmlydHVhbFNjcm9sbFNpemVzQWdnLFxuICAgICAgdmlydHVhbFNjcm9sbFNpemVzLFxuICAgICAgdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUudG8sXG4gICAgICB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlXG4gICAgKVxuXG4gICAgaWYgKHRvSW5kZXggPj0gMCkge1xuICAgICAgdXBkYXRlVmlydHVhbFNjcm9sbFNpemVzKHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLmZyb20pXG4gICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIHNjcm9sbFRvKHRvSW5kZXgpXG4gICAgICB9KVxuICAgIH0gZWxzZSB7XG4gICAgICBvblZpcnR1YWxTY3JvbGxFdnQoKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHNldFZpcnR1YWxTY3JvbGxTaXplKHNjcm9sbFZpZXdTaXplKSB7XG4gICAgaWYgKHNjcm9sbFZpZXdTaXplID09PSB2b2lkIDAgJiYgdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIGNvbnN0IHNjcm9sbEVsID0gZ2V0VmlydHVhbFNjcm9sbFRhcmdldCgpXG5cbiAgICAgIGlmIChzY3JvbGxFbCAhPT0gdm9pZCAwICYmIHNjcm9sbEVsICE9PSBudWxsICYmIHNjcm9sbEVsLm5vZGVUeXBlICE9PSA4KSB7XG4gICAgICAgIHNjcm9sbFZpZXdTaXplID0gZ2V0U2Nyb2xsRGV0YWlscyhcbiAgICAgICAgICBzY3JvbGxFbCxcbiAgICAgICAgICBnZXRWaXJ0dWFsU2Nyb2xsRWwoKSxcbiAgICAgICAgICBiZWZvcmVSZWYudmFsdWUsXG4gICAgICAgICAgYWZ0ZXJSZWYudmFsdWUsXG4gICAgICAgICAgcHJvcHMudmlydHVhbFNjcm9sbEhvcml6b250YWwsXG4gICAgICAgICAgJHEubGFuZy5ydGwsXG4gICAgICAgICAgcHJvcHMudmlydHVhbFNjcm9sbFN0aWNreVNpemVTdGFydCxcbiAgICAgICAgICBwcm9wcy52aXJ0dWFsU2Nyb2xsU3RpY2t5U2l6ZUVuZFxuICAgICAgICApLnNjcm9sbFZpZXdTaXplXG4gICAgICB9XG4gICAgfVxuXG4gICAgbG9jYWxTY3JvbGxWaWV3U2l6ZSA9IHNjcm9sbFZpZXdTaXplXG5cbiAgICBjb25zdCB2aXJ0dWFsU2Nyb2xsU2xpY2VSYXRpb0JlZm9yZSA9XG4gICAgICBOdW1iZXIucGFyc2VGbG9hdChwcm9wcy52aXJ0dWFsU2Nyb2xsU2xpY2VSYXRpb0JlZm9yZSkgfHwgMFxuICAgIGNvbnN0IHZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQWZ0ZXIgPVxuICAgICAgTnVtYmVyLnBhcnNlRmxvYXQocHJvcHMudmlydHVhbFNjcm9sbFNsaWNlUmF0aW9BZnRlcikgfHwgMFxuICAgIGNvbnN0IG11bHRpcGxpZXIgPVxuICAgICAgMSArIHZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQmVmb3JlICsgdmlydHVhbFNjcm9sbFNsaWNlUmF0aW9BZnRlclxuICAgIGNvbnN0IHZpZXcgPVxuICAgICAgc2Nyb2xsVmlld1NpemUgPT09IHZvaWQgMCB8fCBzY3JvbGxWaWV3U2l6ZSA8PSAwXG4gICAgICAgID8gMVxuICAgICAgICA6IE1hdGguY2VpbChzY3JvbGxWaWV3U2l6ZSAvIHZpcnR1YWxTY3JvbGxJdGVtU2l6ZUNvbXB1dGVkLnZhbHVlKVxuXG4gICAgY29uc3QgYmFzZVNpemUgPSBNYXRoLm1heChcbiAgICAgIDEsXG4gICAgICB2aWV3LFxuICAgICAgTWF0aC5jZWlsKFxuICAgICAgICAocHJvcHMudmlydHVhbFNjcm9sbFNsaWNlU2l6ZSA+IDAgPyBwcm9wcy52aXJ0dWFsU2Nyb2xsU2xpY2VTaXplIDogMTApIC9cbiAgICAgICAgICBtdWx0aXBsaWVyXG4gICAgICApXG4gICAgKVxuXG4gICAgdmlydHVhbFNjcm9sbFNsaWNlU2l6ZUNvbXB1dGVkLnZhbHVlID0ge1xuICAgICAgdG90YWw6IE1hdGguY2VpbChiYXNlU2l6ZSAqIG11bHRpcGxpZXIpLFxuICAgICAgc3RhcnQ6IE1hdGguY2VpbChiYXNlU2l6ZSAqIHZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQmVmb3JlKSxcbiAgICAgIGNlbnRlcjogTWF0aC5jZWlsKGJhc2VTaXplICogKDAuNSArIHZpcnR1YWxTY3JvbGxTbGljZVJhdGlvQmVmb3JlKSksXG4gICAgICBlbmQ6IE1hdGguY2VpbChiYXNlU2l6ZSAqICgxICsgdmlydHVhbFNjcm9sbFNsaWNlUmF0aW9CZWZvcmUpKSxcbiAgICAgIHZpZXdcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBwYWRWaXJ0dWFsU2Nyb2xsKHRhZywgY29udGVudCwgY29udGVudEF0dHJzKSB7XG4gICAgY29uc3QgcGFkZGluZ1NpemUgPSBwcm9wcy52aXJ0dWFsU2Nyb2xsSG9yaXpvbnRhbCA/ICd3aWR0aCcgOiAnaGVpZ2h0J1xuICAgIGNvbnN0IHN0eWxlID0ge1xuICAgICAgWyctLXEtdmlydHVhbC1zY3JvbGwtaXRlbS0nICsgcGFkZGluZ1NpemVdOlxuICAgICAgICB2aXJ0dWFsU2Nyb2xsSXRlbVNpemVDb21wdXRlZC52YWx1ZSArICdweCdcbiAgICB9XG5cbiAgICByZXR1cm4gW1xuICAgICAgdGFnID09PSAndGJvZHknXG4gICAgICAgID8gaChcbiAgICAgICAgICAgIHRhZyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLXZpcnR1YWwtc2Nyb2xsX19wYWRkaW5nJyxcbiAgICAgICAgICAgICAga2V5OiAnYmVmb3JlJyxcbiAgICAgICAgICAgICAgcmVmOiBiZWZvcmVSZWYsXG4gICAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICd0cnVlJ1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIFtcbiAgICAgICAgICAgICAgaCgndHInLCBbXG4gICAgICAgICAgICAgICAgaCgndGQnLCB7XG4gICAgICAgICAgICAgICAgICBzdHlsZToge1xuICAgICAgICAgICAgICAgICAgICBbcGFkZGluZ1NpemVdOiBgJHt2aXJ0dWFsU2Nyb2xsUGFkZGluZ0JlZm9yZS52YWx1ZX1weGAsXG4gICAgICAgICAgICAgICAgICAgIC4uLnN0eWxlXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgY29sc3BhbjogY29sc3BhbkF0dHIudmFsdWVcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdKVxuICAgICAgICAgICAgXVxuICAgICAgICAgIClcbiAgICAgICAgOiBoKHRhZywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLXZpcnR1YWwtc2Nyb2xsX19wYWRkaW5nJyxcbiAgICAgICAgICAgIGtleTogJ2JlZm9yZScsXG4gICAgICAgICAgICByZWY6IGJlZm9yZVJlZixcbiAgICAgICAgICAgICdhcmlhLWhpZGRlbic6ICd0cnVlJyxcbiAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgIFtwYWRkaW5nU2l6ZV06IGAke3ZpcnR1YWxTY3JvbGxQYWRkaW5nQmVmb3JlLnZhbHVlfXB4YCxcbiAgICAgICAgICAgICAgLi4uc3R5bGVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KSxcblxuICAgICAgaChcbiAgICAgICAgdGFnLFxuICAgICAgICB7XG4gICAgICAgICAgY2xhc3M6ICdxLXZpcnR1YWwtc2Nyb2xsX19jb250ZW50JyxcbiAgICAgICAgICBrZXk6ICdjb250ZW50JyxcbiAgICAgICAgICByZWY6IGNvbnRlbnRSZWYsXG4gICAgICAgICAgdGFiaW5kZXg6IC0xLFxuICAgICAgICAgIC4uLmNvbnRlbnRBdHRyc1xuICAgICAgICB9LFxuICAgICAgICBjb250ZW50LmZsYXQoKVxuICAgICAgKSxcblxuICAgICAgdGFnID09PSAndGJvZHknXG4gICAgICAgID8gaChcbiAgICAgICAgICAgIHRhZyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6ICdxLXZpcnR1YWwtc2Nyb2xsX19wYWRkaW5nJyxcbiAgICAgICAgICAgICAga2V5OiAnYWZ0ZXInLFxuICAgICAgICAgICAgICByZWY6IGFmdGVyUmVmLFxuICAgICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZSdcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBbXG4gICAgICAgICAgICAgIGgoJ3RyJywgW1xuICAgICAgICAgICAgICAgIGgoJ3RkJywge1xuICAgICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgICAgW3BhZGRpbmdTaXplXTogYCR7dmlydHVhbFNjcm9sbFBhZGRpbmdBZnRlci52YWx1ZX1weGAsXG4gICAgICAgICAgICAgICAgICAgIC4uLnN0eWxlXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgY29sc3BhbjogY29sc3BhbkF0dHIudmFsdWVcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdKVxuICAgICAgICAgICAgXVxuICAgICAgICAgIClcbiAgICAgICAgOiBoKHRhZywge1xuICAgICAgICAgICAgY2xhc3M6ICdxLXZpcnR1YWwtc2Nyb2xsX19wYWRkaW5nJyxcbiAgICAgICAgICAgIGtleTogJ2FmdGVyJyxcbiAgICAgICAgICAgIHJlZjogYWZ0ZXJSZWYsXG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZScsXG4gICAgICAgICAgICBzdHlsZToge1xuICAgICAgICAgICAgICBbcGFkZGluZ1NpemVdOiBgJHt2aXJ0dWFsU2Nyb2xsUGFkZGluZ0FmdGVyLnZhbHVlfXB4YCxcbiAgICAgICAgICAgICAgLi4uc3R5bGVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KVxuICAgIF1cbiAgfVxuXG4gIGZ1bmN0aW9uIGVtaXRTY3JvbGwoaW5kZXgpIHtcbiAgICBpZiAocHJldlRvSW5kZXggIT09IGluZGV4KSB7XG4gICAgICBpZiAocHJvcHMub25WaXJ0dWFsU2Nyb2xsICE9PSB2b2lkIDApIHtcbiAgICAgICAgZW1pdCgndmlydHVhbFNjcm9sbCcsIHtcbiAgICAgICAgICBpbmRleCxcbiAgICAgICAgICBmcm9tOiB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tLFxuICAgICAgICAgIHRvOiB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS50byAtIDEsXG4gICAgICAgICAgZGlyZWN0aW9uOiBpbmRleCA8IHByZXZUb0luZGV4ID8gJ2RlY3JlYXNlJyA6ICdpbmNyZWFzZScsXG4gICAgICAgICAgcmVmOiBwcm94eVxuICAgICAgICB9KVxuICAgICAgfVxuXG4gICAgICBwcmV2VG9JbmRleCA9IGluZGV4XG4gICAgfVxuICB9XG5cbiAgc2V0VmlydHVhbFNjcm9sbFNpemUoKVxuXG4gIC8vIHNlZWQgdGhlIHNsaWNlIHdpdGggdGhlIGluaXRpYWwgd2luZG93IHNvIHRoZSB2ZXJ5IGZpcnN0IHJlbmRlclxuICAvLyBwYXNzIGFscmVhZHkgc2hvd3MgY29udGVudDogaW4gdGhlIFNTUiBwYXlsb2FkLCBvbiB0aGUgaHlkcmF0aW5nXG4gIC8vIGNsaWVudCAod2hpY2ggbXVzdCByZW5kZXIgdGhlIGV4YWN0IHNhbWUgdGhpbmcpIGFuZCBvbiB0aGUgU1BBXG4gIC8vIGZpcnN0IHBhaW50LiBEZXJpdmVkIGZyb20gcHJvcHMgYWxvbmUg4oCUIG5vIERPTSBtZWFzdXJlbWVudHMg4oCUIHNvXG4gIC8vIGFsbCBvZiB0aG9zZSBwYXNzZXMgYWdyZWU7IHRoZSBmaXJzdCByZWFsIG1lYXN1cmVtZW50IHJlLXNsaWNlc1xuICAvLyBhZnRlciBtb3VudC9oeWRyYXRpb24uIFRoZSBpdGVtIHNpemUgY2FuIGJlIGFic2VudCBoZXJlIChlLmcuXG4gIC8vIFFTZWxlY3QgZGVmaW5lcyBubyBkZWZhdWx0KSwgaGVuY2UgdGhlIGZpbml0ZSBjaGVjay5cbiAge1xuICAgIGNvbnN0IHRvID0gTWF0aC5taW4oXG4gICAgICB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlLFxuICAgICAgdmlydHVhbFNjcm9sbFNsaWNlU2l6ZUNvbXB1dGVkLnZhbHVlLnRvdGFsXG4gICAgKVxuICAgIGNvbnN0IGRlZmF1bHRTaXplID0gTnVtYmVyKHZpcnR1YWxTY3JvbGxJdGVtU2l6ZUNvbXB1dGVkLnZhbHVlKVxuXG4gICAgdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUgPSB7IGZyb206IDAsIHRvIH1cbiAgICB2aXJ0dWFsU2Nyb2xsUGFkZGluZ0FmdGVyLnZhbHVlID0gTnVtYmVyLmlzRmluaXRlKGRlZmF1bHRTaXplKVxuICAgICAgPyBNYXRoLm1heCgwLCAodmlydHVhbFNjcm9sbExlbmd0aC52YWx1ZSAtIHRvKSAqIGRlZmF1bHRTaXplKVxuICAgICAgOiAwXG4gIH1cblxuICBjb25zdCBvblZpcnR1YWxTY3JvbGxFdnQgPSBkZWJvdW5jZShcbiAgICBsb2NhbE9uVmlydHVhbFNjcm9sbEV2dCxcbiAgICAkcS5wbGF0Zm9ybS5pcy5pb3MgPyAxMjAgOiAzNVxuICApXG5cbiAgb25CZWZvcmVNb3VudCgoKSA9PiB7XG4gICAgc2V0VmlydHVhbFNjcm9sbFNpemUoKVxuICB9KVxuXG4gIGxldCBzaG91bGRBY3RpdmF0ZSA9IGZhbHNlXG5cbiAgb25EZWFjdGl2YXRlZCgoKSA9PiB7XG4gICAgc2hvdWxkQWN0aXZhdGUgPSB0cnVlXG4gIH0pXG5cbiAgb25BY3RpdmF0ZWQoKCkgPT4ge1xuICAgIGlmICghc2hvdWxkQWN0aXZhdGUpIHJldHVyblxuXG4gICAgY29uc3Qgc2Nyb2xsRWwgPSBnZXRWaXJ0dWFsU2Nyb2xsVGFyZ2V0KClcblxuICAgIGlmIChcbiAgICAgIHByZXZTY3JvbGxTdGFydCAhPT0gdm9pZCAwICYmXG4gICAgICBzY3JvbGxFbCAhPT0gdm9pZCAwICYmXG4gICAgICBzY3JvbGxFbCAhPT0gbnVsbCAmJlxuICAgICAgc2Nyb2xsRWwubm9kZVR5cGUgIT09IDhcbiAgICApIHtcbiAgICAgIHNldFNjcm9sbChcbiAgICAgICAgc2Nyb2xsRWwsXG4gICAgICAgIHByZXZTY3JvbGxTdGFydCxcbiAgICAgICAgcHJvcHMudmlydHVhbFNjcm9sbEhvcml6b250YWwsXG4gICAgICAgICRxLmxhbmcucnRsXG4gICAgICApXG4gICAgfSBlbHNlIHtcbiAgICAgIHNjcm9sbFRvKHByZXZUb0luZGV4KVxuICAgIH1cbiAgfSlcblxuICBpZiAoIV9fUVVBU0FSX1NTUl9fKSB7XG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIG9uVmlydHVhbFNjcm9sbEV2dC5jYW5jZWwoKVxuICAgIH0pXG4gIH1cblxuICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgT2JqZWN0LmFzc2lnbihwcm94eSwgeyBzY3JvbGxUbywgcmVzZXQsIHJlZnJlc2ggfSlcblxuICByZXR1cm4ge1xuICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLFxuICAgIHZpcnR1YWxTY3JvbGxTbGljZVNpemVDb21wdXRlZCxcblxuICAgIHNldFZpcnR1YWxTY3JvbGxTaXplLFxuICAgIG9uVmlydHVhbFNjcm9sbEV2dCxcbiAgICBsb2NhbFJlc2V0VmlydHVhbFNjcm9sbCxcbiAgICBwYWRWaXJ0dWFsU2Nyb2xsLFxuXG4gICAgc2Nyb2xsVG8sXG4gICAgcmVzZXQsXG4gICAgcmVmcmVzaFxuICB9XG59XG4iLCJpbXBvcnQge1xuICBjb21wdXRlZCxcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBoLFxuICBuZXh0VGljayxcbiAgb25CZWZvcmVVbm1vdW50LFxuICBvbkJlZm9yZVVwZGF0ZSxcbiAgb25Nb3VudGVkLFxuICBvblVwZGF0ZWQsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUUZpZWxkIGZyb20gJy4uL2ZpZWxkL1FGaWVsZC5qcydcbmltcG9ydCBRSWNvbiBmcm9tICcuLi9pY29uL1FJY29uLmpzJ1xuaW1wb3J0IFFDaGlwIGZyb20gJy4uL2NoaXAvUUNoaXAuanMnXG5cbmltcG9ydCBRSXRlbSBmcm9tICcuLi9pdGVtL1FJdGVtLmpzJ1xuaW1wb3J0IFFJdGVtU2VjdGlvbiBmcm9tICcuLi9pdGVtL1FJdGVtU2VjdGlvbi5qcydcbmltcG9ydCBRSXRlbUxhYmVsIGZyb20gJy4uL2l0ZW0vUUl0ZW1MYWJlbC5qcydcblxuaW1wb3J0IFFNZW51IGZyb20gJy4uL21lbnUvUU1lbnUuanMnXG5pbXBvcnQgUURpYWxvZyBmcm9tICcuLi9kaWFsb2cvUURpYWxvZy5qcydcblxuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRmllbGQsIHtcbiAgZmllbGRWYWx1ZUlzRmlsbGVkLFxuICB1c2VGaWVsZEVtaXRzLFxuICB1c2VGaWVsZFByb3BzLFxuICB1c2VGaWVsZFN0YXRlXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWZpZWxkL3VzZS1maWVsZC5qcydcbmltcG9ydCB7XG4gIHVzZVZpcnR1YWxTY3JvbGwsXG4gIHVzZVZpcnR1YWxTY3JvbGxQcm9wc1xufSBmcm9tICcuLi92aXJ0dWFsLXNjcm9sbC91c2UtdmlydHVhbC1zY3JvbGwuanMnXG5pbXBvcnQge1xuICB1c2VGb3JtSW5wdXROYW1lQXR0cixcbiAgdXNlRm9ybVByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1mb3JtL3ByaXZhdGUudXNlLWZvcm0uanMnXG5pbXBvcnQgdXNlS2V5Q29tcG9zaXRpb24gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2Uta2V5LWNvbXBvc2l0aW9uL3VzZS1rZXktY29tcG9zaXRpb24uanMnXG5pbXBvcnQgdXNlSG92ZXIsIHtcbiAgdXNlSG92ZXJQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1ob3Zlci91c2UtaG92ZXIuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGlzRGVlcEVxdWFsIH0gZnJvbSAnLi4vLi4vdXRpbHMvaXMvaXMuanMnXG5pbXBvcnQgeyBwcmV2ZW50LCBzdG9wLCBzdG9wQW5kUHJldmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgZ2V0UG9ydGFsUHJveHkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnBvcnRhbC9wb3J0YWwuanMnXG5pbXBvcnQgeyBnZXRQYXJlbnRQcm94eSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUudm0vdm0uanMnXG5pbXBvcnQgeyBub3JtYWxpemVUb0ludGVydmFsIH0gZnJvbSAnLi4vLi4vdXRpbHMvZm9ybWF0L2Zvcm1hdC5qcydcbmltcG9ydCB7XG4gIGlzS2V5Q29kZSxcbiAgc2hvdWxkSWdub3JlS2V5XG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUua2V5Ym9hcmQva2V5LWNvbXBvc2l0aW9uLmpzJ1xuaW1wb3J0IHsgaE1lcmdlU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuY29uc3QgdmFsaWRhdGVOZXdWYWx1ZU1vZGUgPSB2ID0+IFsnYWRkJywgJ2FkZC11bmlxdWUnLCAndG9nZ2xlJ10uaW5jbHVkZXModilcbi8vIG94bGludC1kaXNhYmxlLW5leHQtbGluZSBuby10ZW1wbGF0ZS1jdXJseS1pbi1zdHJpbmdcbmNvbnN0IHJlRXNjYXBlTGlzdCA9ICcuKis/XiR7fSgpfFtdXFxcXCdcbmNvbnN0IGZpZWxkUHJvcHNMaXN0ID0gT2JqZWN0LmtleXModXNlRmllbGRQcm9wcylcblxuZnVuY3Rpb24gZ2V0UHJvcFZhbHVlRm4odXNlclByb3BOYW1lLCBkZWZhdWx0UHJvcE5hbWUpIHtcbiAgaWYgKHR5cGVvZiB1c2VyUHJvcE5hbWUgPT09ICdmdW5jdGlvbicpIHJldHVybiB1c2VyUHJvcE5hbWVcblxuICBjb25zdCBwcm9wTmFtZSA9IHVzZXJQcm9wTmFtZSAhPT0gdm9pZCAwID8gdXNlclByb3BOYW1lIDogZGVmYXVsdFByb3BOYW1lXG5cbiAgcmV0dXJuIG9wdCA9PlxuICAgIG9wdCAhPT0gbnVsbCAmJiB0eXBlb2Ygb3B0ID09PSAnb2JqZWN0JyAmJiBwcm9wTmFtZSBpbiBvcHRcbiAgICAgID8gb3B0W3Byb3BOYW1lXVxuICAgICAgOiBvcHRcbn1cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUVNlbGVjdCcsXG5cbiAgaW5oZXJpdEF0dHJzOiBmYWxzZSxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZVZpcnR1YWxTY3JvbGxQcm9wcyxcbiAgICAuLi51c2VGb3JtUHJvcHMsXG4gICAgLi4udXNlRmllbGRQcm9wcyxcblxuICAgIC8vIG92ZXJyaWRlIG9mIHVzZUZpZWxkUHJvcHMgPiBtb2RlbFZhbHVlXG4gICAgbW9kZWxWYWx1ZToge1xuICAgICAgcmVxdWlyZWQ6IHRydWVcbiAgICB9LFxuXG4gICAgbXVsdGlwbGU6IEJvb2xlYW4sXG5cbiAgICBkaXNwbGF5VmFsdWU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgZGlzcGxheVZhbHVlSHRtbDogQm9vbGVhbixcbiAgICBkcm9wZG93bkljb246IFN0cmluZyxcblxuICAgIG9wdGlvbnM6IHtcbiAgICAgIHR5cGU6IEFycmF5LFxuICAgICAgZGVmYXVsdDogKCkgPT4gW11cbiAgICB9LFxuXG4gICAgb3B0aW9uVmFsdWU6IFtGdW5jdGlvbiwgU3RyaW5nXSxcbiAgICBvcHRpb25MYWJlbDogW0Z1bmN0aW9uLCBTdHJpbmddLFxuICAgIG9wdGlvbkRpc2FibGU6IFtGdW5jdGlvbiwgU3RyaW5nXSxcblxuICAgIGhpZGVTZWxlY3RlZDogQm9vbGVhbixcbiAgICBoaWRlRHJvcGRvd25JY29uOiBCb29sZWFuLFxuICAgIGhpZGVEaWFsb2dDbG9zZTogQm9vbGVhbixcbiAgICBmaWxsSW5wdXQ6IEJvb2xlYW4sXG5cbiAgICBtYXhWYWx1ZXM6IFtOdW1iZXIsIFN0cmluZ10sXG5cbiAgICBvcHRpb25zRGVuc2U6IEJvb2xlYW4sXG4gICAgb3B0aW9uc0Rhcms6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiBudWxsXG4gICAgfSxcbiAgICBvcHRpb25zU2VsZWN0ZWRDbGFzczogU3RyaW5nLFxuICAgIG9wdGlvbnNIdG1sOiBCb29sZWFuLFxuXG4gICAgb3B0aW9uc0NvdmVyOiBCb29sZWFuLFxuXG4gICAgbm9PcHRpb25MYWJlbDogU3RyaW5nLFxuXG4gICAgbWVudVNocmluazogQm9vbGVhbixcbiAgICBtZW51QW5jaG9yOiBTdHJpbmcsXG4gICAgbWVudVNlbGY6IFN0cmluZyxcbiAgICBtZW51T2Zmc2V0OiBBcnJheSxcblxuICAgIHBvcHVwQ29udGVudENsYXNzOiBTdHJpbmcsXG4gICAgcG9wdXBDb250ZW50U3R5bGU6IFtTdHJpbmcsIEFycmF5LCBPYmplY3RdLFxuICAgIHBvcHVwTm9Sb3V0ZURpc21pc3M6IEJvb2xlYW4sXG5cbiAgICB1c2VJbnB1dDogQm9vbGVhbixcbiAgICB1c2VDaGlwczogQm9vbGVhbixcbiAgICBub0NoaXBSZW1vdmU6IEJvb2xlYW4sXG5cbiAgICBuZXdWYWx1ZU1vZGU6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIHZhbGlkYXRvcjogdmFsaWRhdGVOZXdWYWx1ZU1vZGVcbiAgICB9LFxuXG4gICAgbWFwT3B0aW9uczogQm9vbGVhbixcbiAgICBlbWl0VmFsdWU6IEJvb2xlYW4sXG4gICAgbm9PcHRpb25QcmVmZXRjaDogQm9vbGVhbixcblxuICAgIGRpc2FibGVUYWJTZWxlY3Rpb246IEJvb2xlYW4sXG5cbiAgICBpbnB1dERlYm91bmNlOiB7XG4gICAgICB0eXBlOiBbTnVtYmVyLCBTdHJpbmddLFxuICAgICAgZGVmYXVsdDogNTAwXG4gICAgfSxcblxuICAgIGlucHV0Q2xhc3M6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuICAgIGlucHV0U3R5bGU6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuXG4gICAgdGFiaW5kZXg6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiAwXG4gICAgfSxcblxuICAgIGF1dG9jb21wbGV0ZTogU3RyaW5nLFxuXG4gICAgdHJhbnNpdGlvblNob3c6IHt9LFxuICAgIHRyYW5zaXRpb25IaWRlOiB7fSxcbiAgICB0cmFuc2l0aW9uRHVyYXRpb246IHt9LFxuXG4gICAgYmVoYXZpb3I6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBbJ2RlZmF1bHQnLCAnbWVudScsICdkaWFsb2cnXS5pbmNsdWRlcyh2KSxcbiAgICAgIGRlZmF1bHQ6ICdkZWZhdWx0J1xuICAgIH0sXG5cbiAgICAuLi51c2VIb3ZlclByb3BzLFxuXG4gICAgLy8gb3ZlcnJpZGUgb2YgdXNlVmlydHVhbFNjcm9sbFByb3BzID4gdmlydHVhbFNjcm9sbEl0ZW1TaXplIChubyBkZWZhdWx0KVxuICAgIHZpcnR1YWxTY3JvbGxJdGVtU2l6ZTogdXNlVmlydHVhbFNjcm9sbFByb3BzLnZpcnR1YWxTY3JvbGxJdGVtU2l6ZS50eXBlLFxuXG4gICAgb25OZXdWYWx1ZTogRnVuY3Rpb24sXG4gICAgb25GaWx0ZXI6IEZ1bmN0aW9uXG4gIH0sXG5cbiAgZW1pdHM6IFtcbiAgICAuLi51c2VGaWVsZEVtaXRzLFxuICAgICdhZGQnLFxuICAgICdyZW1vdmUnLFxuICAgICdpbnB1dFZhbHVlJyxcbiAgICAna2V5dXAnLFxuICAgICdrZXlwcmVzcycsXG4gICAgJ2tleWRvd24nLFxuICAgICdwb3B1cFNob3cnLFxuICAgICdwb3B1cEhpZGUnLFxuICAgICdmaWx0ZXJBYm9ydCdcbiAgXSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG5cbiAgICBjb25zdCBtZW51ID0gcmVmKGZhbHNlKVxuICAgIGNvbnN0IGRpYWxvZyA9IHJlZihmYWxzZSlcbiAgICBjb25zdCBvcHRpb25JbmRleCA9IHJlZigtMSlcbiAgICBjb25zdCBpbnB1dFZhbHVlID0gcmVmKCcnKVxuICAgIGNvbnN0IGRpYWxvZ0ZpZWxkRm9jdXNlZCA9IHJlZihmYWxzZSlcbiAgICBjb25zdCBpbm5lckxvYWRpbmdJbmRpY2F0b3IgPSByZWYoZmFsc2UpXG5cbiAgICBsZXQgZmlsdGVyVGltZXIgPSBudWxsLFxuICAgICAgaW5wdXRWYWx1ZVRpbWVyID0gbnVsbCxcbiAgICAgIC8vIHNldCB3aGlsZSB0aGUgY3VycmVudCBwb3B1cCBcInNob3dcIiB3YXMgdHJpZ2dlcmVkIGJ5IGhvdmVyaW5nIHRoZVxuICAgICAgLy8gY29udHJvbCAoYW5kIG5vdCB5ZXQgdXBncmFkZWQgdG8gYSBmb2N1c2VkIG9wZW4pLCBpbiB3aGljaCBjYXNlXG4gICAgICAvLyBmb2N1cyBtdXN0IHN0YXkgd2hlcmV2ZXIgaXQgYWxyZWFkeSBpc1xuICAgICAgaG92ZXJTaG93biA9IGZhbHNlLFxuICAgICAgLy8gd2hlbiB0aGUgY3VycmVudCBcInNob3dcIiB3YXMgaG92ZXItdHJpZ2dlcmVkLCB0aGUgbW9tZW50IGl0IGhhcHBlbmVkXG4gICAgICBob3ZlclNob3duQXQgPSAwLFxuICAgICAgaW5uZXJWYWx1ZUNhY2hlLFxuICAgICAgcHJlZmV0Y2hQZW5kaW5nID0gZmFsc2UsXG4gICAgICBoYXNEaWFsb2csXG4gICAgICB1c2VySW5wdXRWYWx1ZSxcbiAgICAgIC8vIHNldCB3aGlsZSB0aGUgaGlnaGxpZ2h0ZWQgb3B0aW9uIG1lcmVseSBtaXJyb3JzIHRoZSBtb2RlbCAocGxhY2VkXG4gICAgICAvLyBieSB1cGRhdGVNZW51KCkgb24gb3BlbiBvciBhZnRlciBhIGZpbHRlciksIGFzIG9wcG9zZWQgdG8gb25lIHRoZVxuICAgICAgLy8gdXNlciBuYXZpZ2F0ZWQgb3IgaG92ZXJlZCB0b1xuICAgICAgb3B0aW9uSW5kZXhGcm9tTW9kZWwgPSBmYWxzZSxcbiAgICAgIGZpbHRlcklkID0gbnVsbCxcbiAgICAgIGRlZmF1bHRJbnB1dFZhbHVlLFxuICAgICAgdHJhbnNpdGlvblNob3dDb21wdXRlZCxcbiAgICAgIHNlYXJjaEJ1ZmZlcixcbiAgICAgIHNlYXJjaEJ1ZmZlckV4cFxuXG4gICAgY29uc3QgaW5wdXRSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgdGFyZ2V0UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IG1lbnVSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgZGlhbG9nUmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IG1lbnVDb250ZW50UmVmID0gc2hhbGxvd1JlZihudWxsKVxuXG4gICAgY29uc3QgbmFtZVByb3AgPSB1c2VGb3JtSW5wdXROYW1lQXR0cihwcm9wcylcblxuICAgIGNvbnN0IG9uQ29tcG9zaXRpb24gPSB1c2VLZXlDb21wb3NpdGlvbihvbklucHV0KVxuXG4gICAgY29uc3QgdmlydHVhbFNjcm9sbExlbmd0aCA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBBcnJheS5pc0FycmF5KHByb3BzLm9wdGlvbnMpID8gcHJvcHMub3B0aW9ucy5sZW5ndGggOiAwXG4gICAgKVxuXG4gICAgY29uc3QgdmlydHVhbFNjcm9sbEl0ZW1TaXplQ29tcHV0ZWQgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMudmlydHVhbFNjcm9sbEl0ZW1TaXplID09PSB2b2lkIDBcbiAgICAgICAgPyBwcm9wcy5vcHRpb25zRGVuc2VcbiAgICAgICAgICA/IDI0XG4gICAgICAgICAgOiA0OFxuICAgICAgICA6IHByb3BzLnZpcnR1YWxTY3JvbGxJdGVtU2l6ZVxuICAgIClcblxuICAgIGNvbnN0IHtcbiAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLFxuICAgICAgdmlydHVhbFNjcm9sbFNsaWNlU2l6ZUNvbXB1dGVkLFxuICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwsXG4gICAgICBwYWRWaXJ0dWFsU2Nyb2xsLFxuICAgICAgb25WaXJ0dWFsU2Nyb2xsRXZ0LFxuICAgICAgc2Nyb2xsVG8sXG4gICAgICBzZXRWaXJ0dWFsU2Nyb2xsU2l6ZVxuICAgIH0gPSB1c2VWaXJ0dWFsU2Nyb2xsKHtcbiAgICAgIHZpcnR1YWxTY3JvbGxMZW5ndGgsXG4gICAgICBnZXRWaXJ0dWFsU2Nyb2xsVGFyZ2V0LFxuICAgICAgZ2V0VmlydHVhbFNjcm9sbEVsLFxuICAgICAgdmlydHVhbFNjcm9sbEl0ZW1TaXplQ29tcHV0ZWRcbiAgICB9KVxuXG4gICAgY29uc3Qgc3RhdGUgPSB1c2VGaWVsZFN0YXRlKClcblxuICAgIGNvbnN0IGlubmVyVmFsdWUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBtYXBOdWxsID0gcHJvcHMubWFwT3B0aW9ucyAmJiAhcHJvcHMubXVsdGlwbGUsXG4gICAgICAgIHZhbCA9XG4gICAgICAgICAgcHJvcHMubW9kZWxWYWx1ZSAhPT0gdm9pZCAwICYmIChwcm9wcy5tb2RlbFZhbHVlICE9PSBudWxsIHx8IG1hcE51bGwpXG4gICAgICAgICAgICA/IHByb3BzLm11bHRpcGxlICYmIEFycmF5LmlzQXJyYXkocHJvcHMubW9kZWxWYWx1ZSlcbiAgICAgICAgICAgICAgPyBwcm9wcy5tb2RlbFZhbHVlXG4gICAgICAgICAgICAgIDogW3Byb3BzLm1vZGVsVmFsdWVdXG4gICAgICAgICAgICA6IFtdXG5cbiAgICAgIGlmIChwcm9wcy5tYXBPcHRpb25zICYmIEFycmF5LmlzQXJyYXkocHJvcHMub3B0aW9ucykpIHtcbiAgICAgICAgY29uc3QgY2FjaGUgPVxuICAgICAgICAgIHByb3BzLm1hcE9wdGlvbnMgJiYgaW5uZXJWYWx1ZUNhY2hlICE9PSB2b2lkIDAgPyBpbm5lclZhbHVlQ2FjaGUgOiBbXVxuICAgICAgICBjb25zdCB2YWx1ZXMgPSB2YWwubWFwKHYgPT4gZ2V0T3B0aW9uKHYsIGNhY2hlKSlcblxuICAgICAgICByZXR1cm4gcHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbCAmJiBtYXBOdWxsXG4gICAgICAgICAgPyB2YWx1ZXMuZmlsdGVyKHYgPT4gdiAhPT0gbnVsbClcbiAgICAgICAgICA6IHZhbHVlc1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gdmFsXG4gICAgfSlcblxuICAgIGNvbnN0IGlubmVyRmllbGRQcm9wcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGFjYyA9IHt9XG4gICAgICBmaWVsZFByb3BzTGlzdC5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbCA9IHByb3BzW2tleV1cbiAgICAgICAgaWYgKHZhbCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgYWNjW2tleV0gPSB2YWxcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICAgIHJldHVybiBhY2NcbiAgICB9KVxuXG4gICAgY29uc3QgaXNPcHRpb25zRGFyayA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5vcHRpb25zRGFyayA9PT0gbnVsbCA/IHN0YXRlLmlzRGFyaygpIDogcHJvcHMub3B0aW9uc0RhcmtcbiAgICApXG5cbiAgICBjb25zdCBoYXNWYWx1ZSA9IGNvbXB1dGVkKCgpID0+IGZpZWxkVmFsdWVJc0ZpbGxlZChpbm5lclZhbHVlLnZhbHVlKSlcblxuICAgIGNvbnN0IGNvbXB1dGVkSW5wdXRDbGFzcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGxldCBjbHMgPSAncS1maWVsZF9faW5wdXQgcS1wbGFjZWhvbGRlciBjb2wnXG5cbiAgICAgIGlmIChwcm9wcy5oaWRlU2VsZWN0ZWQgfHwgaW5uZXJWYWx1ZS52YWx1ZS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcmV0dXJuIFtjbHMsIHByb3BzLmlucHV0Q2xhc3NdXG4gICAgICB9XG5cbiAgICAgIGNscyArPSAnIHEtZmllbGRfX2lucHV0LS1wYWRkaW5nJ1xuXG4gICAgICByZXR1cm4gcHJvcHMuaW5wdXRDbGFzcyA9PT0gdm9pZCAwID8gY2xzIDogW2NscywgcHJvcHMuaW5wdXRDbGFzc11cbiAgICB9KVxuXG4gICAgY29uc3QgbWVudUNvbnRlbnRDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgKHByb3BzLnZpcnR1YWxTY3JvbGxIb3Jpem9udGFsID8gJ3EtdmlydHVhbC1zY3JvbGwtLWhvcml6b250YWwnIDogJycpICtcbiAgICAgICAgKHByb3BzLnBvcHVwQ29udGVudENsYXNzID8gJyAnICsgcHJvcHMucG9wdXBDb250ZW50Q2xhc3MgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBub09wdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlID09PSAwKVxuXG4gICAgLy8gY2FsbGVkIGZyb20gbm9uLXJlYWN0aXZlIGNvbnRleHRzIChldmVudCBoYW5kbGVycywgb25CZWZvcmVVcGRhdGUpXG4gICAgLy8gYXMgd2VsbCwgc28gYSBwbGFpbiBmdW5jdGlvbiBpbnN0ZWFkIG9mIGEgY29tcHV0ZWRcbiAgICBmdW5jdGlvbiBoYXNOb09wdGlvbkRpc3BsYXkoKSB7XG4gICAgICByZXR1cm4gc2xvdHNbJ25vLW9wdGlvbiddICE9PSB2b2lkIDAgfHwgcHJvcHMubm9PcHRpb25MYWJlbCAhPT0gdm9pZCAwXG4gICAgfVxuXG4gICAgY29uc3Qgc2VsZWN0ZWRTdHJpbmcgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgaW5uZXJWYWx1ZS52YWx1ZS5tYXAob3B0ID0+IGdldE9wdGlvbkxhYmVsLnZhbHVlKG9wdCkpLmpvaW4oJywgJylcbiAgICApXG5cbiAgICBjb25zdCBhcmlhQ3VycmVudFZhbHVlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLmRpc3BsYXlWYWx1ZSAhPT0gdm9pZCAwID8gcHJvcHMuZGlzcGxheVZhbHVlIDogc2VsZWN0ZWRTdHJpbmcudmFsdWVcbiAgICApXG5cbiAgICBjb25zdCBuZWVkc0h0bWxGbiA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5vcHRpb25zSHRtbCA/ICgpID0+IHRydWUgOiBvcHQgPT4gb3B0Py5odG1sID09PSB0cnVlXG4gICAgKVxuXG4gICAgY29uc3QgdmFsdWVBc0h0bWwgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgIHByb3BzLmRpc3BsYXlWYWx1ZUh0bWwgfHxcbiAgICAgICAgKHByb3BzLmRpc3BsYXlWYWx1ZSA9PT0gdm9pZCAwICYmXG4gICAgICAgICAgKHByb3BzLm9wdGlvbnNIdG1sIHx8IGlubmVyVmFsdWUudmFsdWUuc29tZShuZWVkc0h0bWxGbi52YWx1ZSkpKVxuICAgIClcblxuICAgIGNvbnN0IHRhYmluZGV4ID0gY29tcHV0ZWQoKCkgPT4gKHN0YXRlLmZvY3VzZWQudmFsdWUgPyBwcm9wcy50YWJpbmRleCA6IC0xKSlcblxuICAgIGNvbnN0IGNvbWJvYm94QXR0cnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhdHRycyA9IHtcbiAgICAgICAgLy8gYSBkaXNhYmxlZCBmb3JtIGNvbnRyb2wgaXMgbmV2ZXIgZm9jdXNhYmxlLCBzbyBjYXJyeWluZyBhIHRhYmluZGV4XG4gICAgICAgIC8vIG9uIGl0IHdvdWxkIG9ubHkgYmUgbWlzbGVhZGluZyBtYXJrdXBcbiAgICAgICAgdGFiaW5kZXg6IHByb3BzLmRpc2FibGUgPT09IHRydWUgPyB2b2lkIDAgOiBwcm9wcy50YWJpbmRleCxcbiAgICAgICAgcm9sZTogJ2NvbWJvYm94JyxcbiAgICAgICAgJ2FyaWEtbGFiZWwnOiBwcm9wcy5sYWJlbCxcbiAgICAgICAgJ2FyaWEtcmVhZG9ubHknOiBwcm9wcy5yZWFkb25seSA/ICd0cnVlJyA6ICdmYWxzZScsXG4gICAgICAgICdhcmlhLWF1dG9jb21wbGV0ZSc6IHByb3BzLnVzZUlucHV0ID8gJ2xpc3QnIDogJ25vbmUnLFxuICAgICAgICAnYXJpYS1leHBhbmRlZCc6IG1lbnUudmFsdWUgPyAndHJ1ZScgOiAnZmFsc2UnXG4gICAgICB9XG5cbiAgICAgIC8vIHRoZSBsaXN0Ym94IG9ubHkgZXhpc3RzIHdoaWxlIHRoZSBwb3B1cCBpcyBzaG93biB3aXRoIG9wdGlvbnNcbiAgICAgIC8vIGluIGl0LCBhbmQgYXJpYS1jb250cm9scyBtdXN0IG5vdCByZWZlcmVuY2UgYSBtaXNzaW5nIGlkXG4gICAgICBpZiAobWVudS52YWx1ZSAmJiAhbm9PcHRpb25zLnZhbHVlKSB7XG4gICAgICAgIGF0dHJzWydhcmlhLWNvbnRyb2xzJ10gPSBgJHtzdGF0ZS50YXJnZXRVaWQudmFsdWV9X2xiYFxuICAgICAgfVxuXG4gICAgICBpZiAob3B0aW9uSW5kZXgudmFsdWUgPj0gMCkge1xuICAgICAgICBhdHRyc1snYXJpYS1hY3RpdmVkZXNjZW5kYW50J10gPVxuICAgICAgICAgIGAke3N0YXRlLnRhcmdldFVpZC52YWx1ZX1fJHtvcHRpb25JbmRleC52YWx1ZX1gXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBhdHRyc1xuICAgIH0pXG5cbiAgICBjb25zdCBsaXN0Ym94QXR0cnMgPSBjb21wdXRlZCgoKSA9PiAoe1xuICAgICAgaWQ6IGAke3N0YXRlLnRhcmdldFVpZC52YWx1ZX1fbGJgLFxuICAgICAgcm9sZTogJ2xpc3Rib3gnLFxuICAgICAgJ2FyaWEtbXVsdGlzZWxlY3RhYmxlJzogcHJvcHMubXVsdGlwbGUgPyAndHJ1ZScgOiAnZmFsc2UnXG4gICAgfSkpXG5cbiAgICBjb25zdCBzZWxlY3RlZFNjb3BlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGlubmVyVmFsdWUudmFsdWUubWFwKChvcHQsIGkpID0+ICh7XG4gICAgICAgIGluZGV4OiBpLFxuICAgICAgICBvcHQsXG4gICAgICAgIGh0bWw6IG5lZWRzSHRtbEZuLnZhbHVlKG9wdCksXG4gICAgICAgIHNlbGVjdGVkOiB0cnVlLFxuICAgICAgICByZW1vdmVBdEluZGV4OiByZW1vdmVBdEluZGV4QW5kRm9jdXMsXG4gICAgICAgIHRvZ2dsZU9wdGlvbixcbiAgICAgICAgdGFiaW5kZXg6IHRhYmluZGV4LnZhbHVlXG4gICAgICB9KSlcbiAgICApXG5cbiAgICBjb25zdCBvcHRpb25TY29wZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGlmICh2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlID09PSAwKSByZXR1cm4gW11cblxuICAgICAgY29uc3QgeyBmcm9tLCB0byB9ID0gdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWVcblxuICAgICAgcmV0dXJuIHByb3BzLm9wdGlvbnMuc2xpY2UoZnJvbSwgdG8pLm1hcCgob3B0LCBpKSA9PiB7XG4gICAgICAgIGNvbnN0IGRpc2FibGUgPSBpc09wdGlvbkRpc2FibGVkLnZhbHVlKG9wdCkgPT09IHRydWVcbiAgICAgICAgY29uc3QgYWN0aXZlID0gaXNPcHRpb25TZWxlY3RlZChvcHQpXG4gICAgICAgIGNvbnN0IGluZGV4ID0gZnJvbSArIGlcblxuICAgICAgICBjb25zdCBpdGVtUHJvcHMgPSB7XG4gICAgICAgICAgY2xpY2thYmxlOiB0cnVlLFxuICAgICAgICAgIGFjdGl2ZSxcbiAgICAgICAgICBhY3RpdmVDbGFzczogY29tcHV0ZWRPcHRpb25zU2VsZWN0ZWRDbGFzcy52YWx1ZSxcbiAgICAgICAgICBtYW51YWxGb2N1czogdHJ1ZSxcbiAgICAgICAgICBmb2N1c2VkOiBmYWxzZSxcbiAgICAgICAgICBkaXNhYmxlLFxuICAgICAgICAgIHRhYmluZGV4OiAtMSxcbiAgICAgICAgICBkZW5zZTogcHJvcHMub3B0aW9uc0RlbnNlLFxuICAgICAgICAgIGRhcms6IGlzT3B0aW9uc0RhcmsudmFsdWUsXG4gICAgICAgICAgcm9sZTogJ29wdGlvbicsXG4gICAgICAgICAgJ2FyaWEtc2VsZWN0ZWQnOiBhY3RpdmUgPyAndHJ1ZScgOiAnZmFsc2UnLFxuICAgICAgICAgIC8vIHZpcnR1YWwgc2Nyb2xsIHJlbmRlcnMgb25seSBhIHNsaWNlIG9mIHRoZSBvcHRpb25zLFxuICAgICAgICAgIC8vIHNvIHNjcmVlbiByZWFkZXJzIG5lZWQgdGhlIHJlYWwgc2V0IHNpemUgYW5kIHBvc2l0aW9uXG4gICAgICAgICAgJ2FyaWEtc2V0c2l6ZSc6IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUsXG4gICAgICAgICAgJ2FyaWEtcG9zaW5zZXQnOiBpbmRleCArIDEsXG4gICAgICAgICAgaWQ6IGAke3N0YXRlLnRhcmdldFVpZC52YWx1ZX1fJHtpbmRleH1gLFxuICAgICAgICAgIG9uQ2xpY2s6ICgpID0+IHtcbiAgICAgICAgICAgIHRvZ2dsZU9wdGlvbihvcHQpXG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFkaXNhYmxlKSB7XG4gICAgICAgICAgaWYgKG9wdGlvbkluZGV4LnZhbHVlID09PSBpbmRleCkgaXRlbVByb3BzLmZvY3VzZWQgPSB0cnVlXG5cbiAgICAgICAgICAvLyBwZXItaW50ZXJhY3Rpb24gZ2F0ZSBpbnN0ZWFkIG9mIGEgVUEgc25pZmYsIHNvIGh5YnJpZHNcbiAgICAgICAgICAvLyAoaVBhZCB3aXRoIHRyYWNrcGFkLCBwZW4gaG92ZXIpIGdldCB0aGUgaG92ZXIgaGlnaGxpZ2h0XG4gICAgICAgICAgLy8gd2hpbGUgYSB0YXAncyBvd24gcG9pbnRlcm1vdmUgY2Fubm90IG1vdmUgaXRcbiAgICAgICAgICBpdGVtUHJvcHMub25Qb2ludGVybW92ZSA9IGV2dCA9PiB7XG4gICAgICAgICAgICBpZiAoZXZ0LnBvaW50ZXJUeXBlICE9PSAndG91Y2gnICYmIG1lbnUudmFsdWUpIHtcbiAgICAgICAgICAgICAgc2V0T3B0aW9uSW5kZXgoaW5kZXgpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBpbmRleCxcbiAgICAgICAgICBvcHQsXG4gICAgICAgICAgaHRtbDogbmVlZHNIdG1sRm4udmFsdWUob3B0KSxcbiAgICAgICAgICBsYWJlbDogZ2V0T3B0aW9uTGFiZWwudmFsdWUob3B0KSxcbiAgICAgICAgICBzZWxlY3RlZDogaXRlbVByb3BzLmFjdGl2ZSxcbiAgICAgICAgICBmb2N1c2VkOiBpdGVtUHJvcHMuZm9jdXNlZCxcbiAgICAgICAgICB0b2dnbGVPcHRpb24sXG4gICAgICAgICAgc2V0T3B0aW9uSW5kZXgsXG4gICAgICAgICAgaXRlbVByb3BzXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSlcblxuICAgIGNvbnN0IGRyb3Bkb3duQXJyb3dJY29uID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLmRyb3Bkb3duSWNvbiAhPT0gdm9pZCAwXG4gICAgICAgID8gcHJvcHMuZHJvcGRvd25JY29uXG4gICAgICAgIDogJHEuaWNvblNldC5hcnJvdy5kcm9wZG93blxuICAgIClcblxuICAgIGNvbnN0IHNxdWFyZWRNZW51ID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAhcHJvcHMub3B0aW9uc0NvdmVyICYmXG4gICAgICAgICFwcm9wcy5vdXRsaW5lZCAmJlxuICAgICAgICAhcHJvcHMuc3RhbmRvdXQgJiZcbiAgICAgICAgIXByb3BzLmJvcmRlcmxlc3MgJiZcbiAgICAgICAgIXByb3BzLnJvdW5kZWRcbiAgICApXG5cbiAgICBjb25zdCBjb21wdXRlZE9wdGlvbnNTZWxlY3RlZENsYXNzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLm9wdGlvbnNTZWxlY3RlZENsYXNzICE9PSB2b2lkIDBcbiAgICAgICAgPyBwcm9wcy5vcHRpb25zU2VsZWN0ZWRDbGFzc1xuICAgICAgICA6IHByb3BzLmNvbG9yICE9PSB2b2lkIDBcbiAgICAgICAgICA/IGB0ZXh0LSR7cHJvcHMuY29sb3J9YFxuICAgICAgICAgIDogJydcbiAgICApXG5cbiAgICAvLyByZXR1cm5zIG1ldGhvZCB0byBnZXQgdmFsdWUgb2YgYW4gb3B0aW9uO1xuICAgIC8vIHRha2VzIGludG8gYWNjb3VudCAnb3B0aW9uLXZhbHVlJyBwcm9wXG4gICAgY29uc3QgZ2V0T3B0aW9uVmFsdWUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgZ2V0UHJvcFZhbHVlRm4ocHJvcHMub3B0aW9uVmFsdWUsICd2YWx1ZScpXG4gICAgKVxuXG4gICAgLy8gcmV0dXJucyBtZXRob2QgdG8gZ2V0IGxhYmVsIG9mIGFuIG9wdGlvbjtcbiAgICAvLyB0YWtlcyBpbnRvIGFjY291bnQgJ29wdGlvbi1sYWJlbCcgcHJvcFxuICAgIGNvbnN0IGdldE9wdGlvbkxhYmVsID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGdldFByb3BWYWx1ZUZuKHByb3BzLm9wdGlvbkxhYmVsLCAnbGFiZWwnKVxuICAgIClcblxuICAgIC8vIHJldHVybnMgbWV0aG9kIHRvIHRlbGwgaWYgYW4gb3B0aW9uIGlzIGRpc2FibGVkO1xuICAgIC8vIHRha2VzIGludG8gYWNjb3VudCAnb3B0aW9uLWRpc2FibGUnIHByb3A7XG4gICAgLy8gbXVzdCBiZSBjb21wYXJlZCBzdHJpY3RseSB0byBib29sZWFuIHRydWVcbiAgICBjb25zdCBpc09wdGlvbkRpc2FibGVkID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGdldFByb3BWYWx1ZUZuKHByb3BzLm9wdGlvbkRpc2FibGUsICdkaXNhYmxlJylcbiAgICApXG5cbiAgICBjb25zdCBpbm5lck9wdGlvbnNWYWx1ZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBpbm5lclZhbHVlLnZhbHVlLm1hcChnZXRPcHRpb25WYWx1ZS52YWx1ZSlcbiAgICApXG5cbiAgICBjb25zdCBpbnB1dENvbnRyb2xFdmVudHMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBldnQgPSB7XG4gICAgICAgIG9uSW5wdXQsXG4gICAgICAgIC8vIFNhZmFyaSA8IDEwLjIgJiBVSVdlYlZpZXcgZG9lc24ndCBmaXJlIGNvbXBvc2l0aW9uZW5kIHdoZW5cbiAgICAgICAgLy8gc3dpdGNoaW5nIGZvY3VzIGJlZm9yZSBjb25maXJtaW5nIGNvbXBvc2l0aW9uIGNob2ljZVxuICAgICAgICAvLyB0aGlzIGFsc28gZml4ZXMgdGhlIGlzc3VlIHdoZXJlIHNvbWUgYnJvd3NlcnMgZS5nLiBpT1MgQ2hyb21lXG4gICAgICAgIC8vIGZpcmVzIFwiY2hhbmdlXCIgaW5zdGVhZCBvZiBcImlucHV0XCIgb24gYXV0b2NvbXBsZXRlLlxuICAgICAgICBvbkNoYW5nZTogb25Db21wb3NpdGlvbixcbiAgICAgICAgb25LZXlkb3duOiBvblRhcmdldEtleWRvd24sXG4gICAgICAgIG9uS2V5dXA6IG9uVGFyZ2V0QXV0b2NvbXBsZXRlLFxuICAgICAgICBvbktleXByZXNzOiBvblRhcmdldEtleXByZXNzLFxuICAgICAgICBvbkZvY3VzOiBzZWxlY3RJbnB1dFRleHQsXG4gICAgICAgIG9uQ2xpY2soZSkge1xuICAgICAgICAgIGlmIChoYXNEaWFsb2cpIHN0b3AoZSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBldnQub25Db21wb3NpdGlvbnN0YXJ0ID1cbiAgICAgICAgZXZ0Lm9uQ29tcG9zaXRpb251cGRhdGUgPVxuICAgICAgICBldnQub25Db21wb3NpdGlvbmVuZCA9XG4gICAgICAgICAgb25Db21wb3NpdGlvblxuXG4gICAgICByZXR1cm4gZXZ0XG4gICAgfSlcblxuICAgIHdhdGNoKFxuICAgICAgaW5uZXJWYWx1ZSxcbiAgICAgIHZhbCA9PiB7XG4gICAgICAgIGlubmVyVmFsdWVDYWNoZSA9IHZhbFxuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBwcm9wcy51c2VJbnB1dCAmJlxuICAgICAgICAgIHByb3BzLmZpbGxJbnB1dCAmJlxuICAgICAgICAgICFwcm9wcy5tdWx0aXBsZSAmJlxuICAgICAgICAgIC8vIFByZXZlbnQgcmUtZW50ZXJpbmcgaW4gZmlsdGVyIHdoaWxlIGZpbHRlcmluZ1xuICAgICAgICAgIC8vIEFsc28gcHJldmVudCBjbGVhcmluZyBpbnB1dFZhbHVlIHdoaWxlIGZpbHRlcmluZ1xuICAgICAgICAgICFzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUgJiZcbiAgICAgICAgICAoKCFkaWFsb2cudmFsdWUgJiYgIW1lbnUudmFsdWUpIHx8ICFoYXNWYWx1ZS52YWx1ZSlcbiAgICAgICAgKSB7XG4gICAgICAgICAgaWYgKCF1c2VySW5wdXRWYWx1ZSkgcmVzZXRJbnB1dFZhbHVlKClcbiAgICAgICAgICBpZiAoZGlhbG9nLnZhbHVlIHx8IG1lbnUudmFsdWUpIGZpbHRlcignJylcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmVmZXRjaFBlbmRpbmcgJiYgcHJlZmV0Y2hVbm1hcHBlZE9wdGlvbnMoKSkge1xuICAgICAgICAgIHByZWZldGNoUGVuZGluZyA9IGZhbHNlXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICB7IGltbWVkaWF0ZTogdHJ1ZSB9XG4gICAgKVxuXG4gICAgd2F0Y2goKCkgPT4gcHJvcHMuZmlsbElucHV0LCByZXNldElucHV0VmFsdWUpXG5cbiAgICB3YXRjaChtZW51LCB1cGRhdGVNZW51KVxuXG4gICAgd2F0Y2godmlydHVhbFNjcm9sbExlbmd0aCwgcmVyZW5kZXJNZW51KVxuXG4gICAgZnVuY3Rpb24gZ2V0RW1pdHRpbmdPcHRpb25WYWx1ZShvcHQpIHtcbiAgICAgIHJldHVybiBwcm9wcy5lbWl0VmFsdWUgPyBnZXRPcHRpb25WYWx1ZS52YWx1ZShvcHQpIDogb3B0XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVtb3ZlQXRJbmRleChpbmRleCkge1xuICAgICAgaWYgKGluZGV4ICE9PSAtMSAmJiBpbmRleCA8IGlubmVyVmFsdWUudmFsdWUubGVuZ3RoKSB7XG4gICAgICAgIGlmIChwcm9wcy5tdWx0aXBsZSkge1xuICAgICAgICAgIGNvbnN0IG1vZGVsID0gWy4uLnByb3BzLm1vZGVsVmFsdWVdXG4gICAgICAgICAgZW1pdCgncmVtb3ZlJywgeyBpbmRleCwgdmFsdWU6IG1vZGVsLnNwbGljZShpbmRleCwgMSlbMF0gfSlcbiAgICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIG1vZGVsKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbnVsbClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHJlbW92ZUF0SW5kZXhBbmRGb2N1cyhpbmRleCkge1xuICAgICAgcmVtb3ZlQXRJbmRleChpbmRleClcbiAgICAgIHN0YXRlLmZvY3VzKClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBhZGQob3B0LCB1bmlxdWUpIHtcbiAgICAgIGNvbnN0IHZhbCA9IGdldEVtaXR0aW5nT3B0aW9uVmFsdWUob3B0KVxuXG4gICAgICBpZiAoIXByb3BzLm11bHRpcGxlKSB7XG4gICAgICAgIGlmIChwcm9wcy5maWxsSW5wdXQpIHtcbiAgICAgICAgICB1cGRhdGVJbnB1dFZhbHVlKGdldE9wdGlvbkxhYmVsLnZhbHVlKG9wdCksIHRydWUsIHRydWUpXG4gICAgICAgIH1cblxuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIHZhbClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmIChpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBlbWl0KCdhZGQnLCB7IGluZGV4OiAwLCB2YWx1ZTogdmFsIH0pXG4gICAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgcHJvcHMubXVsdGlwbGUgPyBbdmFsXSA6IHZhbClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmICh1bmlxdWUgJiYgaXNPcHRpb25TZWxlY3RlZChvcHQpKSByZXR1cm5cblxuICAgICAgaWYgKFxuICAgICAgICBwcm9wcy5tYXhWYWx1ZXMgIT09IHZvaWQgMCAmJlxuICAgICAgICBwcm9wcy5tb2RlbFZhbHVlLmxlbmd0aCA+PSBwcm9wcy5tYXhWYWx1ZXNcbiAgICAgICkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgbW9kZWwgPSBbLi4ucHJvcHMubW9kZWxWYWx1ZV1cblxuICAgICAgZW1pdCgnYWRkJywgeyBpbmRleDogbW9kZWwubGVuZ3RoLCB2YWx1ZTogdmFsIH0pXG4gICAgICBtb2RlbC5wdXNoKHZhbClcbiAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbW9kZWwpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdG9nZ2xlT3B0aW9uKG9wdCwga2VlcE9wZW4pIHtcbiAgICAgIGlmIChcbiAgICAgICAgIXN0YXRlLmVkaXRhYmxlLnZhbHVlIHx8XG4gICAgICAgIG9wdCA9PT0gdm9pZCAwIHx8XG4gICAgICAgIGlzT3B0aW9uRGlzYWJsZWQudmFsdWUob3B0KSA9PT0gdHJ1ZVxuICAgICAgKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBvcHRWYWx1ZSA9IGdldE9wdGlvblZhbHVlLnZhbHVlKG9wdClcblxuICAgICAgaWYgKCFwcm9wcy5tdWx0aXBsZSkge1xuICAgICAgICAvLyBjYXB0dXJlZCBiZWZvcmUgaGlkZVBvcHVwKCkgcmVzZXRzIGl0XG4gICAgICAgIGNvbnN0IGNsb3Nlc0RpYWxvZyA9ICFrZWVwT3BlbiAmJiBkaWFsb2cudmFsdWVcblxuICAgICAgICBpZiAoIWtlZXBPcGVuKSB7XG4gICAgICAgICAgdXBkYXRlSW5wdXRWYWx1ZShcbiAgICAgICAgICAgIHByb3BzLmZpbGxJbnB1dCA/IGdldE9wdGlvbkxhYmVsLnZhbHVlKG9wdCkgOiAnJyxcbiAgICAgICAgICAgIHRydWUsXG4gICAgICAgICAgICB0cnVlXG4gICAgICAgICAgKVxuXG4gICAgICAgICAgaGlkZVBvcHVwKClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHdoZW4gdGhlIHNlbGVjdGlvbiBjbG9zZXMgdGhlIG9wdGlvbnMgZGlhbG9nLCB0YXJnZXRSZWYgc3RpbGxcbiAgICAgICAgLy8gcG9pbnRzIGF0IHRoZSBpbi1kaWFsb2cgY29udHJvbCAodGhlIHBvcnRhbCBpcyBiZWluZyBkZXN0cm95ZWQsXG4gICAgICAgIC8vIHRha2luZyBmb2N1cyBkb3duIHdpdGggaXQpOyBRRGlhbG9nJ3MgcmVmb2N1cyBwdXRzIGZvY3VzIG9uIHRoZVxuICAgICAgICAvLyBvdXRzaWRlIGNvbnRyb2wgaW5zdGVhZCwgc28gaXQgbXVzdCBub3QgYmUgc3RvbGVuIGJhY2sgaGVyZVxuICAgICAgICBpZiAoIWNsb3Nlc0RpYWxvZykgdGFyZ2V0UmVmLnZhbHVlPy5mb2N1cygpXG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgIGlubmVyVmFsdWUudmFsdWUubGVuZ3RoID09PSAwIHx8XG4gICAgICAgICAgIWlzRGVlcEVxdWFsKGdldE9wdGlvblZhbHVlLnZhbHVlKGlubmVyVmFsdWUudmFsdWVbMF0pLCBvcHRWYWx1ZSlcbiAgICAgICAgKSB7XG4gICAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBwcm9wcy5lbWl0VmFsdWUgPyBvcHRWYWx1ZSA6IG9wdClcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBpZiAoIWhhc0RpYWxvZyB8fCBkaWFsb2dGaWVsZEZvY3VzZWQudmFsdWUpIHN0YXRlLmZvY3VzKClcblxuICAgICAgc2VsZWN0SW5wdXRUZXh0KClcblxuICAgICAgaWYgKGlubmVyVmFsdWUudmFsdWUubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IHZhbCA9IHByb3BzLmVtaXRWYWx1ZSA/IG9wdFZhbHVlIDogb3B0XG4gICAgICAgIGVtaXQoJ2FkZCcsIHsgaW5kZXg6IDAsIHZhbHVlOiB2YWwgfSlcbiAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBwcm9wcy5tdWx0aXBsZSA/IFt2YWxdIDogdmFsKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgbW9kZWwgPSBbLi4ucHJvcHMubW9kZWxWYWx1ZV0sXG4gICAgICAgIGluZGV4ID0gaW5uZXJPcHRpb25zVmFsdWUudmFsdWUuZmluZEluZGV4KHYgPT4gaXNEZWVwRXF1YWwodiwgb3B0VmFsdWUpKVxuXG4gICAgICBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICAgIGVtaXQoJ3JlbW92ZScsIHsgaW5kZXgsIHZhbHVlOiBtb2RlbC5zcGxpY2UoaW5kZXgsIDEpWzBdIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAocHJvcHMubWF4VmFsdWVzICE9PSB2b2lkIDAgJiYgbW9kZWwubGVuZ3RoID49IHByb3BzLm1heFZhbHVlcykge1xuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgdmFsID0gcHJvcHMuZW1pdFZhbHVlID8gb3B0VmFsdWUgOiBvcHRcblxuICAgICAgICBlbWl0KCdhZGQnLCB7IGluZGV4OiBtb2RlbC5sZW5ndGgsIHZhbHVlOiB2YWwgfSlcbiAgICAgICAgbW9kZWwucHVzaCh2YWwpXG4gICAgICB9XG5cbiAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgbW9kZWwpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2V0T3B0aW9uSW5kZXgoaW5kZXgpIHtcbiAgICAgIGNvbnN0IHZhbCA9IGluZGV4ICE9PSAtMSAmJiBpbmRleCA8IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUgPyBpbmRleCA6IC0xXG5cbiAgICAgIGlmIChvcHRpb25JbmRleC52YWx1ZSAhPT0gdmFsKSB7XG4gICAgICAgIG9wdGlvbkluZGV4LnZhbHVlID0gdmFsXG4gICAgICAgIG9wdGlvbkluZGV4RnJvbU1vZGVsID0gZmFsc2VcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZGVmYXVsdC1wYXJhbS1sYXN0XG4gICAgZnVuY3Rpb24gbW92ZU9wdGlvblNlbGVjdGlvbihsb2NhbE9mZnNldCA9IDEsIHNraXBJbnB1dFZhbHVlKSB7XG4gICAgICBpZiAobWVudS52YWx1ZSkge1xuICAgICAgICBsZXQgaW5kZXggPSBvcHRpb25JbmRleC52YWx1ZVxuICAgICAgICBkbyB7XG4gICAgICAgICAgaW5kZXggPSBub3JtYWxpemVUb0ludGVydmFsKFxuICAgICAgICAgICAgaW5kZXggKyBsb2NhbE9mZnNldCxcbiAgICAgICAgICAgIC0xLFxuICAgICAgICAgICAgdmlydHVhbFNjcm9sbExlbmd0aC52YWx1ZSAtIDFcbiAgICAgICAgICApXG4gICAgICAgIH0gd2hpbGUgKFxuICAgICAgICAgIGluZGV4ICE9PSAtMSAmJlxuICAgICAgICAgIGluZGV4ICE9PSBvcHRpb25JbmRleC52YWx1ZSAmJlxuICAgICAgICAgIGlzT3B0aW9uRGlzYWJsZWQudmFsdWUocHJvcHMub3B0aW9uc1tpbmRleF0pID09PSB0cnVlXG4gICAgICAgIClcblxuICAgICAgICBpZiAob3B0aW9uSW5kZXgudmFsdWUgIT09IGluZGV4KSB7XG4gICAgICAgICAgc2V0T3B0aW9uSW5kZXgoaW5kZXgpXG4gICAgICAgICAgc2Nyb2xsVG8oaW5kZXgpXG5cbiAgICAgICAgICBpZiAoIXNraXBJbnB1dFZhbHVlICYmIHByb3BzLnVzZUlucHV0ICYmIHByb3BzLmZpbGxJbnB1dCkge1xuICAgICAgICAgICAgc2V0SW5wdXRWYWx1ZShcbiAgICAgICAgICAgICAgaW5kZXggPj0gMFxuICAgICAgICAgICAgICAgID8gZ2V0T3B0aW9uTGFiZWwudmFsdWUocHJvcHMub3B0aW9uc1tpbmRleF0pXG4gICAgICAgICAgICAgICAgOiBkZWZhdWx0SW5wdXRWYWx1ZSxcbiAgICAgICAgICAgICAgdHJ1ZVxuICAgICAgICAgICAgKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldE9wdGlvbih2YWx1ZSwgdmFsdWVDYWNoZSkge1xuICAgICAgY29uc3QgZm4gPSBvcHQgPT4gaXNEZWVwRXF1YWwoZ2V0T3B0aW9uVmFsdWUudmFsdWUob3B0KSwgdmFsdWUpXG4gICAgICByZXR1cm4gcHJvcHMub3B0aW9ucy5maW5kKGZuKSB8fCB2YWx1ZUNhY2hlLmZpbmQoZm4pIHx8IHZhbHVlXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaXNPcHRpb25TZWxlY3RlZChvcHQpIHtcbiAgICAgIGNvbnN0IHZhbCA9IGdldE9wdGlvblZhbHVlLnZhbHVlKG9wdClcbiAgICAgIHJldHVybiBpbm5lck9wdGlvbnNWYWx1ZS52YWx1ZS5maW5kKHYgPT4gaXNEZWVwRXF1YWwodiwgdmFsKSkgIT09IHZvaWQgMFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNlbGVjdElucHV0VGV4dChlKSB7XG4gICAgICBpZiAoXG4gICAgICAgIHByb3BzLnVzZUlucHV0ICYmXG4gICAgICAgIHRhcmdldFJlZi52YWx1ZSAhPT0gbnVsbCAmJlxuICAgICAgICAoZSA9PT0gdm9pZCAwIHx8XG4gICAgICAgICAgKHRhcmdldFJlZi52YWx1ZSA9PT0gZS50YXJnZXQgJiZcbiAgICAgICAgICAgIGUudGFyZ2V0LnZhbHVlID09PSBzZWxlY3RlZFN0cmluZy52YWx1ZSkpXG4gICAgICApIHtcbiAgICAgICAgdGFyZ2V0UmVmLnZhbHVlLnNlbGVjdCgpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25UYXJnZXRLZXl1cChlKSB7XG4gICAgICAvLyBpZiBFU0MgYW5kIHdlIGhhdmUgYW4gb3BlbmVkIG1lbnVcbiAgICAgIC8vIHRoZW4gc3RvcCBwcm9wYWdhdGlvbiAobWlnaHQgYmUgY2F1Z2h0IGJ5IGEgUURpYWxvZ1xuICAgICAgLy8gYW5kIHNvIGl0IHdpbGwgYWxzbyBjbG9zZSB0aGUgUURpYWxvZywgd2hpY2ggaXMgd3JvbmcpXG4gICAgICBpZiAoaXNLZXlDb2RlKGUsIDI3KSAmJiBtZW51LnZhbHVlKSB7XG4gICAgICAgIHN0b3AoZSlcbiAgICAgICAgLy8gb24gRVNDIHdlIG5lZWQgdG8gY2xvc2UgdGhlIGRpYWxvZyBhbHNvXG4gICAgICAgIGhpZGVQb3B1cChlKVxuICAgICAgICByZXNldElucHV0VmFsdWUoKVxuICAgICAgfVxuXG4gICAgICBlbWl0KCdrZXl1cCcsIGUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25UYXJnZXRBdXRvY29tcGxldGUoZSkge1xuICAgICAgY29uc3QgeyB2YWx1ZSB9ID0gZS50YXJnZXRcblxuICAgICAgaWYgKGUua2V5Q29kZSAhPT0gdm9pZCAwKSB7XG4gICAgICAgIG9uVGFyZ2V0S2V5dXAoZSlcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGUudGFyZ2V0LnZhbHVlID0gJydcblxuICAgICAgaWYgKGZpbHRlclRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChmaWx0ZXJUaW1lcilcbiAgICAgICAgZmlsdGVyVGltZXIgPSBudWxsXG4gICAgICB9XG4gICAgICBpZiAoaW5wdXRWYWx1ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChpbnB1dFZhbHVlVGltZXIpXG4gICAgICAgIGlucHV0VmFsdWVUaW1lciA9IG51bGxcbiAgICAgIH1cblxuICAgICAgcmVzZXRJbnB1dFZhbHVlKClcblxuICAgICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycgJiYgdmFsdWUubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgIGNvbnN0IG5lZWRsZSA9IHZhbHVlLnRvTG9jYWxlTG93ZXJDYXNlKClcbiAgICAgICAgY29uc3QgZmluZEZuID0gZXh0cmFjdEZuID0+IHtcbiAgICAgICAgICBjb25zdCBvcHRpb24gPSBwcm9wcy5vcHRpb25zLmZpbmQoXG4gICAgICAgICAgICBvcHQgPT4gU3RyaW5nKGV4dHJhY3RGbi52YWx1ZShvcHQpKS50b0xvY2FsZUxvd2VyQ2FzZSgpID09PSBuZWVkbGVcbiAgICAgICAgICApXG5cbiAgICAgICAgICBpZiAob3B0aW9uID09PSB2b2lkIDApIHJldHVybiBmYWxzZVxuXG4gICAgICAgICAgaWYgKGlubmVyVmFsdWUudmFsdWUuaW5jbHVkZXMob3B0aW9uKSkgaGlkZVBvcHVwKClcbiAgICAgICAgICBlbHNlIHRvZ2dsZU9wdGlvbihvcHRpb24pXG5cbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGZpbGxGbiA9IGFmdGVyRmlsdGVyID0+IHtcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAhZmluZEZuKGdldE9wdGlvblZhbHVlKSAmJlxuICAgICAgICAgICAgIWFmdGVyRmlsdGVyICYmXG4gICAgICAgICAgICAhZmluZEZuKGdldE9wdGlvbkxhYmVsKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgZmlsdGVyKHZhbHVlLCB0cnVlLCAoKSA9PiBmaWxsRm4odHJ1ZSkpXG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgZmlsbEZuKClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN0YXRlLmNsZWFyVmFsdWUoZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblRhcmdldEtleXByZXNzKGUpIHtcbiAgICAgIGVtaXQoJ2tleXByZXNzJywgZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblRhcmdldEtleWRvd24oZSkge1xuICAgICAgZW1pdCgna2V5ZG93bicsIGUpXG5cbiAgICAgIGlmIChlLmRlZmF1bHRQcmV2ZW50ZWQgfHwgc2hvdWxkSWdub3JlS2V5KGUpKSByZXR1cm5cblxuICAgICAgY29uc3QgbmV3VmFsdWVNb2RlVmFsaWQgPVxuICAgICAgICBpbnB1dFZhbHVlLnZhbHVlLmxlbmd0aCAhPT0gMCAmJlxuICAgICAgICAocHJvcHMubmV3VmFsdWVNb2RlICE9PSB2b2lkIDAgfHwgcHJvcHMub25OZXdWYWx1ZSAhPT0gdm9pZCAwKVxuXG4gICAgICBjb25zdCB0YWJTaG91bGRTZWxlY3QgPVxuICAgICAgICAhZS5zaGlmdEtleSAmJlxuICAgICAgICAhcHJvcHMuZGlzYWJsZVRhYlNlbGVjdGlvbiAmJlxuICAgICAgICAhcHJvcHMubXVsdGlwbGUgJiZcbiAgICAgICAgKG9wdGlvbkluZGV4LnZhbHVlICE9PSAtMSB8fCBuZXdWYWx1ZU1vZGVWYWxpZClcblxuICAgICAgLy8gZXNjYXBlXG4gICAgICBpZiAoZS5rZXlDb2RlID09PSAyNykge1xuICAgICAgICBwcmV2ZW50KGUpIC8vIHByZXZlbnQgY2xlYXJpbmcgdGhlIGlucHV0VmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIC8vIHRhYlxuICAgICAgaWYgKGUua2V5Q29kZSA9PT0gOSAmJiAhdGFiU2hvdWxkU2VsZWN0KSB7XG4gICAgICAgIGNsb3NlTWVudShlKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICBlLnRhcmdldCA9PT0gdm9pZCAwIHx8XG4gICAgICAgIGUudGFyZ2V0LmlkICE9PSBzdGF0ZS50YXJnZXRVaWQudmFsdWUgfHxcbiAgICAgICAgIXN0YXRlLmVkaXRhYmxlLnZhbHVlXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIC8vIHVwLCBkb3duIChvcGVuIHRoZSBwb3B1cCB3aGVuIGNsb3NlZClcbiAgICAgIGlmIChcbiAgICAgICAgKGUua2V5Q29kZSA9PT0gNDAgfHwgZS5rZXlDb2RlID09PSAzOCkgJiZcbiAgICAgICAgIXN0YXRlLmlubmVyTG9hZGluZy52YWx1ZSAmJlxuICAgICAgICAhbWVudS52YWx1ZVxuICAgICAgKSB7XG4gICAgICAgIHN0b3BBbmRQcmV2ZW50KGUpXG4gICAgICAgIHNob3dQb3B1cChlKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgLy8gYmFja3NwYWNlXG4gICAgICBpZiAoXG4gICAgICAgIGUua2V5Q29kZSA9PT0gOCAmJlxuICAgICAgICAoKHByb3BzLnVzZUNoaXBzICYmICFwcm9wcy5ub0NoaXBSZW1vdmUpIHx8IHByb3BzLmNsZWFyYWJsZSkgJiZcbiAgICAgICAgIXByb3BzLmhpZGVTZWxlY3RlZCAmJlxuICAgICAgICBpbnB1dFZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMFxuICAgICAgKSB7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAvLyBhIGRpc2FibGVkIG9wdGlvbidzIGNoaXAgaGFzIG5vIHJlbW92ZSBhZmZvcmRhbmNlLCBzbyB0aGVcbiAgICAgICAgICAvLyBjaGlwLWFybWVkIHJlbW92YWwgc2tpcHMgaXQgdG9vOyBjbGVhcmFibGUgY2xlYXJzIHJlZ2FyZGxlc3MsXG4gICAgICAgICAgLy8gbWF0Y2hpbmcgaXRzIGNsZWFyIGljb25cbiAgICAgICAgICBwcm9wcy5jbGVhcmFibGUgfHxcbiAgICAgICAgICBpc09wdGlvbkRpc2FibGVkLnZhbHVlKGlubmVyVmFsdWUudmFsdWUuYXQoLTEpKSAhPT0gdHJ1ZVxuICAgICAgICApIHtcbiAgICAgICAgICBpZiAocHJvcHMubXVsdGlwbGUgJiYgQXJyYXkuaXNBcnJheShwcm9wcy5tb2RlbFZhbHVlKSkge1xuICAgICAgICAgICAgcmVtb3ZlQXRJbmRleChwcm9wcy5tb2RlbFZhbHVlLmxlbmd0aCAtIDEpXG4gICAgICAgICAgfSBlbHNlIGlmICghcHJvcHMubXVsdGlwbGUgJiYgcHJvcHMubW9kZWxWYWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBudWxsKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICAvLyBob21lLCBlbmQgLSAzNiwgMzVcbiAgICAgIGlmIChcbiAgICAgICAgKGUua2V5Q29kZSA9PT0gMzUgfHwgZS5rZXlDb2RlID09PSAzNikgJiZcbiAgICAgICAgKHR5cGVvZiBpbnB1dFZhbHVlLnZhbHVlICE9PSAnc3RyaW5nJyB8fCBpbnB1dFZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMClcbiAgICAgICkge1xuICAgICAgICBzdG9wQW5kUHJldmVudChlKVxuICAgICAgICBvcHRpb25JbmRleC52YWx1ZSA9IC0xXG4gICAgICAgIG1vdmVPcHRpb25TZWxlY3Rpb24oZS5rZXlDb2RlID09PSAzNiA/IDEgOiAtMSwgcHJvcHMubXVsdGlwbGUpXG4gICAgICB9XG5cbiAgICAgIC8vIHBnIHVwLCBwZyBkb3duIC0gMzMsIDM0XG4gICAgICBpZiAoXG4gICAgICAgIChlLmtleUNvZGUgPT09IDMzIHx8IGUua2V5Q29kZSA9PT0gMzQpICYmXG4gICAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVNpemVDb21wdXRlZC52YWx1ZSAhPT0gdm9pZCAwXG4gICAgICApIHtcbiAgICAgICAgc3RvcEFuZFByZXZlbnQoZSlcbiAgICAgICAgb3B0aW9uSW5kZXgudmFsdWUgPSBNYXRoLm1heChcbiAgICAgICAgICAtMSxcbiAgICAgICAgICBNYXRoLm1pbihcbiAgICAgICAgICAgIHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUsXG4gICAgICAgICAgICBvcHRpb25JbmRleC52YWx1ZSArXG4gICAgICAgICAgICAgIChlLmtleUNvZGUgPT09IDMzID8gLTEgOiAxKSAqXG4gICAgICAgICAgICAgICAgdmlydHVhbFNjcm9sbFNsaWNlU2l6ZUNvbXB1dGVkLnZhbHVlLnZpZXdcbiAgICAgICAgICApXG4gICAgICAgIClcbiAgICAgICAgbW92ZU9wdGlvblNlbGVjdGlvbihlLmtleUNvZGUgPT09IDMzID8gMSA6IC0xLCBwcm9wcy5tdWx0aXBsZSlcbiAgICAgIH1cblxuICAgICAgLy8gdXAsIGRvd25cbiAgICAgIGlmIChlLmtleUNvZGUgPT09IDM4IHx8IGUua2V5Q29kZSA9PT0gNDApIHtcbiAgICAgICAgc3RvcEFuZFByZXZlbnQoZSlcbiAgICAgICAgbW92ZU9wdGlvblNlbGVjdGlvbihlLmtleUNvZGUgPT09IDM4ID8gLTEgOiAxLCBwcm9wcy5tdWx0aXBsZSlcbiAgICAgIH1cblxuICAgICAgY29uc3Qgb3B0aW9uc0xlbmd0aCA9IHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWVcblxuICAgICAgLy8gY2xlYXIgc2VhcmNoIGJ1ZmZlciBpZiBleHBpcmVkXG4gICAgICBpZiAoc2VhcmNoQnVmZmVyID09PSB2b2lkIDAgfHwgc2VhcmNoQnVmZmVyRXhwIDwgRGF0ZS5ub3coKSkge1xuICAgICAgICBzZWFyY2hCdWZmZXIgPSAnJ1xuICAgICAgfVxuXG4gICAgICAvLyBrZXlib2FyZCBzZWFyY2ggd2hlbiBub3QgaGF2aW5nIHVzZS1pbnB1dFxuICAgICAgaWYgKFxuICAgICAgICBvcHRpb25zTGVuZ3RoID4gMCAmJlxuICAgICAgICAhcHJvcHMudXNlSW5wdXQgJiZcbiAgICAgICAgZS5rZXkgIT09IHZvaWQgMCAmJlxuICAgICAgICBlLmtleS5sZW5ndGggPT09IDEgJiYgLy8gcHJpbnRhYmxlIGNoYXJcbiAgICAgICAgIWUuYWx0S2V5ICYmIC8vIG5vdCBrYmQgc2hvcnRjdXRcbiAgICAgICAgIWUuY3RybEtleSAmJiAvLyBub3Qga2JkIHNob3J0Y3V0XG4gICAgICAgICFlLm1ldGFLZXkgJiYgLy8gbm90IGtiZCBzaG9ydGN1dCwgZXNwZWNpYWxseSBvbiBtYWNPUyB3aXRoIENvbW1hbmQga2V5XG4gICAgICAgIChlLmtleUNvZGUgIT09IDMyIHx8IHNlYXJjaEJ1ZmZlci5sZW5ndGggIT09IDApIC8vIHNwYWNlIGluIG1pZGRsZSBvZiBzZWFyY2hcbiAgICAgICkge1xuICAgICAgICBpZiAoIW1lbnUudmFsdWUpIHNob3dQb3B1cChlKVxuXG4gICAgICAgIGNvbnN0IGNoYXIgPSBlLmtleS50b0xvY2FsZUxvd2VyQ2FzZSgpLFxuICAgICAgICAgIGtleVJlcGVhdCA9IHNlYXJjaEJ1ZmZlci5sZW5ndGggPT09IDEgJiYgc2VhcmNoQnVmZmVyWzBdID09PSBjaGFyXG5cbiAgICAgICAgc2VhcmNoQnVmZmVyRXhwID0gRGF0ZS5ub3coKSArIDE1MDBcbiAgICAgICAgaWYgKCFrZXlSZXBlYXQpIHtcbiAgICAgICAgICBzdG9wQW5kUHJldmVudChlKVxuICAgICAgICAgIHNlYXJjaEJ1ZmZlciArPSBjaGFyXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzZWFyY2hSZSA9IG5ldyBSZWdFeHAoXG4gICAgICAgICAgJ14nICtcbiAgICAgICAgICAgIFsuLi5zZWFyY2hCdWZmZXJdXG4gICAgICAgICAgICAgIC5tYXAobCA9PiAocmVFc2NhcGVMaXN0LmluY2x1ZGVzKGwpID8gJ1xcXFwnICsgbCA6IGwpKVxuICAgICAgICAgICAgICAuam9pbignLionKSxcbiAgICAgICAgICAnaSdcbiAgICAgICAgKVxuXG4gICAgICAgIGxldCBpbmRleCA9IG9wdGlvbkluZGV4LnZhbHVlXG5cbiAgICAgICAgaWYgKFxuICAgICAgICAgIGtleVJlcGVhdCB8fFxuICAgICAgICAgIGluZGV4IDwgMCB8fFxuICAgICAgICAgICFzZWFyY2hSZS50ZXN0KGdldE9wdGlvbkxhYmVsLnZhbHVlKHByb3BzLm9wdGlvbnNbaW5kZXhdKSlcbiAgICAgICAgKSB7XG4gICAgICAgICAgZG8ge1xuICAgICAgICAgICAgaW5kZXggPSBub3JtYWxpemVUb0ludGVydmFsKGluZGV4ICsgMSwgLTEsIG9wdGlvbnNMZW5ndGggLSAxKVxuICAgICAgICAgIH0gd2hpbGUgKFxuICAgICAgICAgICAgaW5kZXggIT09IG9wdGlvbkluZGV4LnZhbHVlICYmXG4gICAgICAgICAgICAoaXNPcHRpb25EaXNhYmxlZC52YWx1ZShwcm9wcy5vcHRpb25zW2luZGV4XSkgPT09IHRydWUgfHxcbiAgICAgICAgICAgICAgIXNlYXJjaFJlLnRlc3QoZ2V0T3B0aW9uTGFiZWwudmFsdWUocHJvcHMub3B0aW9uc1tpbmRleF0pKSlcbiAgICAgICAgICApXG4gICAgICAgIH1cblxuICAgICAgICBpZiAob3B0aW9uSW5kZXgudmFsdWUgIT09IGluZGV4KSB7XG4gICAgICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICAgICAgc2V0T3B0aW9uSW5kZXgoaW5kZXgpXG4gICAgICAgICAgICBzY3JvbGxUbyhpbmRleClcblxuICAgICAgICAgICAgaWYgKGluZGV4ID49IDAgJiYgcHJvcHMudXNlSW5wdXQgJiYgcHJvcHMuZmlsbElucHV0KSB7XG4gICAgICAgICAgICAgIHNldElucHV0VmFsdWUoZ2V0T3B0aW9uTGFiZWwudmFsdWUocHJvcHMub3B0aW9uc1tpbmRleF0pLCB0cnVlKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgLy8gZW50ZXIsIHNwYWNlICh3aGVuIG5vdCB1c2luZyB1c2UtaW5wdXQgYW5kIG5vdCBpbiBzZWFyY2gpLFxuICAgICAgLy8gb3IgdGFiICh3aGVuIG5vdCB1c2luZyBtdWx0aXBsZSBhbmQgb3B0aW9uIHNlbGVjdGVkKVxuICAgICAgLy8gc2FtZSB0YXJnZXQgaXMgY2hlY2tlZCBhYm92ZVxuICAgICAgaWYgKFxuICAgICAgICBlLmtleUNvZGUgIT09IDEzICYmXG4gICAgICAgIChlLmtleUNvZGUgIT09IDMyIHx8IHByb3BzLnVzZUlucHV0IHx8IHNlYXJjaEJ1ZmZlciAhPT0gJycpICYmXG4gICAgICAgIChlLmtleUNvZGUgIT09IDkgfHwgIXRhYlNob3VsZFNlbGVjdClcbiAgICAgICkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaWYgKGUua2V5Q29kZSAhPT0gOSkgc3RvcEFuZFByZXZlbnQoZSlcblxuICAgICAgaWYgKFxuICAgICAgICBvcHRpb25JbmRleC52YWx1ZSAhPT0gLTEgJiZcbiAgICAgICAgb3B0aW9uSW5kZXgudmFsdWUgPCBvcHRpb25zTGVuZ3RoICYmXG4gICAgICAgIC8vIHRleHQgdGhlIHVzZXIgdHlwZWQgdG8gY3JlYXRlIGEgbmV3IHZhbHVlIG11c3Qgbm90IGJlIGhpamFja2VkXG4gICAgICAgIC8vIGJ5IHRoZSBoaWdobGlnaHQgdGhhdCBvbmx5IG1pcnJvcnMgdGhlIG1vZGVsICgjMTY1MTQpOyBvbmUgdGhlXG4gICAgICAgIC8vIHVzZXIgbmF2aWdhdGVkIG9yIGhvdmVyZWQgdG8gc3RpbGwgd2luc1xuICAgICAgICAhKG5ld1ZhbHVlTW9kZVZhbGlkICYmIHVzZXJJbnB1dFZhbHVlICYmIG9wdGlvbkluZGV4RnJvbU1vZGVsKVxuICAgICAgKSB7XG4gICAgICAgIHRvZ2dsZU9wdGlvbihwcm9wcy5vcHRpb25zW29wdGlvbkluZGV4LnZhbHVlXSlcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmIChuZXdWYWx1ZU1vZGVWYWxpZCkge1xuICAgICAgICBjb25zdCBkb25lID0gKHZhbCwgbW9kZSkgPT4ge1xuICAgICAgICAgIGlmIChtb2RlKSB7XG4gICAgICAgICAgICBpZiAoIXZhbGlkYXRlTmV3VmFsdWVNb2RlKG1vZGUpKSByZXR1cm5cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbW9kZSA9IHByb3BzLm5ld1ZhbHVlTW9kZVxuICAgICAgICAgIH1cblxuICAgICAgICAgIHVwZGF0ZUlucHV0VmFsdWUoJycsICFwcm9wcy5tdWx0aXBsZSwgdHJ1ZSlcblxuICAgICAgICAgIGlmICh2YWwgPT09IHZvaWQgMCB8fCB2YWwgPT09IG51bGwpIHJldHVyblxuXG4gICAgICAgICAgY29uc3QgZm4gPSBtb2RlID09PSAndG9nZ2xlJyA/IHRvZ2dsZU9wdGlvbiA6IGFkZFxuICAgICAgICAgIGZuKHZhbCwgbW9kZSA9PT0gJ2FkZC11bmlxdWUnKVxuXG4gICAgICAgICAgaWYgKCFwcm9wcy5tdWx0aXBsZSkge1xuICAgICAgICAgICAgdGFyZ2V0UmVmLnZhbHVlPy5mb2N1cygpXG4gICAgICAgICAgICBoaWRlUG9wdXAoKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcm9wcy5vbk5ld1ZhbHVlICE9PSB2b2lkIDApIHtcbiAgICAgICAgICBlbWl0KCduZXdWYWx1ZScsIGlucHV0VmFsdWUudmFsdWUsIGRvbmUpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZG9uZShpbnB1dFZhbHVlLnZhbHVlKVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCFwcm9wcy5tdWx0aXBsZSkgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGlmIChtZW51LnZhbHVlKSB7XG4gICAgICAgIGNsb3NlTWVudShlKVxuICAgICAgfSBlbHNlIGlmICghc3RhdGUuaW5uZXJMb2FkaW5nLnZhbHVlKSB7XG4gICAgICAgIHNob3dQb3B1cChlKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFZpcnR1YWxTY3JvbGxFbCgpIHtcbiAgICAgIHJldHVybiBoYXNEaWFsb2dcbiAgICAgICAgPyBtZW51Q29udGVudFJlZi52YWx1ZVxuICAgICAgICA6IG1lbnVSZWYudmFsdWUgIT09IG51bGwgJiYgbWVudVJlZi52YWx1ZS5jb250ZW50RWwgIT09IG51bGxcbiAgICAgICAgICA/IG1lbnVSZWYudmFsdWUuY29udGVudEVsXG4gICAgICAgICAgOiB2b2lkIDBcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRWaXJ0dWFsU2Nyb2xsVGFyZ2V0KCkge1xuICAgICAgcmV0dXJuIGdldFZpcnR1YWxTY3JvbGxFbCgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0U2VsZWN0aW9uKCkge1xuICAgICAgaWYgKHByb3BzLmhpZGVTZWxlY3RlZCkgcmV0dXJuIFtdXG5cbiAgICAgIGlmIChzbG90c1snc2VsZWN0ZWQtaXRlbSddICE9PSB2b2lkIDApIHtcbiAgICAgICAgcmV0dXJuIHNlbGVjdGVkU2NvcGUudmFsdWUubWFwKHNjb3BlID0+IHNsb3RzWydzZWxlY3RlZC1pdGVtJ10oc2NvcGUpKVxuICAgICAgfVxuXG4gICAgICBpZiAoc2xvdHMuc2VsZWN0ZWQgIT09IHZvaWQgMCkge1xuICAgICAgICByZXR1cm4gW3Nsb3RzLnNlbGVjdGVkKCldLmZsYXQoKVxuICAgICAgfVxuXG4gICAgICBpZiAocHJvcHMudXNlQ2hpcHMpIHtcbiAgICAgICAgcmV0dXJuIHNlbGVjdGVkU2NvcGUudmFsdWUubWFwKChzY29wZSwgaSkgPT5cbiAgICAgICAgICBoKFxuICAgICAgICAgICAgUUNoaXAsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGtleTogJ29wdGlvbi0nICsgaSxcbiAgICAgICAgICAgICAgcmVtb3ZhYmxlOlxuICAgICAgICAgICAgICAgICFwcm9wcy5ub0NoaXBSZW1vdmUgJiZcbiAgICAgICAgICAgICAgICBzdGF0ZS5lZGl0YWJsZS52YWx1ZSAmJlxuICAgICAgICAgICAgICAgIGlzT3B0aW9uRGlzYWJsZWQudmFsdWUoc2NvcGUub3B0KSAhPT0gdHJ1ZSxcbiAgICAgICAgICAgICAgZGVuc2U6IHRydWUsXG4gICAgICAgICAgICAgIHRleHRDb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgICAgICAgIHRhYmluZGV4OiB0YWJpbmRleC52YWx1ZSxcbiAgICAgICAgICAgICAgb25SZW1vdmUoKSB7XG4gICAgICAgICAgICAgICAgc2NvcGUucmVtb3ZlQXRJbmRleChpKVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgKCkgPT5cbiAgICAgICAgICAgICAgaCgnc3BhbicsIHtcbiAgICAgICAgICAgICAgICBjbGFzczogJ2VsbGlwc2lzJyxcbiAgICAgICAgICAgICAgICBbc2NvcGUuaHRtbCA/ICdpbm5lckhUTUwnIDogJ3RleHRDb250ZW50J106XG4gICAgICAgICAgICAgICAgICBnZXRPcHRpb25MYWJlbC52YWx1ZShzY29wZS5vcHQpXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBbXG4gICAgICAgIGgoJ3NwYW4nLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLXNlbGVjdF9fc2VsZWN0ZWQtdmFsdWUgZWxsaXBzaXMnLFxuICAgICAgICAgIFt2YWx1ZUFzSHRtbC52YWx1ZSA/ICdpbm5lckhUTUwnIDogJ3RleHRDb250ZW50J106XG4gICAgICAgICAgICBhcmlhQ3VycmVudFZhbHVlLnZhbHVlXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0QWxsT3B0aW9ucygpIHtcbiAgICAgIGlmIChub09wdGlvbnMudmFsdWUpIHtcbiAgICAgICAgaWYgKHNsb3RzWyduby1vcHRpb24nXSAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgcmV0dXJuIHNsb3RzWyduby1vcHRpb24nXSh7IGlucHV0VmFsdWU6IGlucHV0VmFsdWUudmFsdWUgfSlcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBwcm9wcy5ub09wdGlvbkxhYmVsICE9PSB2b2lkIDBcbiAgICAgICAgICA/IFtcbiAgICAgICAgICAgICAgaChRSXRlbSwgKCkgPT5cbiAgICAgICAgICAgICAgICBoKFFJdGVtU2VjdGlvbiwgeyBjbGFzczogJ3RleHQtZ3JleScgfSwgKCkgPT5cbiAgICAgICAgICAgICAgICAgIGgoUUl0ZW1MYWJlbCwgKCkgPT4gcHJvcHMubm9PcHRpb25MYWJlbClcbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgIF1cbiAgICAgICAgICA6IHZvaWQgMFxuICAgICAgfVxuXG4gICAgICBjb25zdCBmbiA9XG4gICAgICAgIHNsb3RzLm9wdGlvbiAhPT0gdm9pZCAwXG4gICAgICAgICAgPyBzbG90cy5vcHRpb25cbiAgICAgICAgICA6IHNjb3BlID0+XG4gICAgICAgICAgICAgIGgoXG4gICAgICAgICAgICAgICAgUUl0ZW0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAga2V5OiBzY29wZS5pbmRleCxcbiAgICAgICAgICAgICAgICAgIC4uLnNjb3BlLml0ZW1Qcm9wc1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgKCkgPT5cbiAgICAgICAgICAgICAgICAgIGgoUUl0ZW1TZWN0aW9uLCAoKSA9PlxuICAgICAgICAgICAgICAgICAgICBoKFFJdGVtTGFiZWwsICgpID0+XG4gICAgICAgICAgICAgICAgICAgICAgaCgnc3BhbicsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFtzY29wZS5odG1sID8gJ2lubmVySFRNTCcgOiAndGV4dENvbnRlbnQnXTogc2NvcGUubGFiZWxcbiAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgIClcblxuICAgICAgLy8gdGhlIGxpc3Rib3ggcm9sZSB3cmFwcyBvbmx5IHRoZSBvcHRpb25zICh0aHJvdWdoIHRoZSB2aXJ0dWFsXG4gICAgICAvLyBzY3JvbGwgY29udGVudCBlbGVtZW50KTsgc2xvdCBjb250ZW50IGFuZCB0aGUgYXJpYS1oaWRkZW5cbiAgICAgIC8vIHZpcnR1YWwgc2Nyb2xsIHBhZGRpbmcgYXJlIG5vdCB2YWxpZCBjaGlsZHJlbiBvZiBhIGxpc3Rib3hcbiAgICAgIGxldCBvcHRpb25zID0gcGFkVmlydHVhbFNjcm9sbChcbiAgICAgICAgJ2RpdicsXG4gICAgICAgIG9wdGlvblNjb3BlLnZhbHVlLm1hcChmbiksXG4gICAgICAgIGxpc3Rib3hBdHRycy52YWx1ZVxuICAgICAgKVxuXG4gICAgICBpZiAoc2xvdHNbJ2JlZm9yZS1vcHRpb25zJ10gIT09IHZvaWQgMCkge1xuICAgICAgICBvcHRpb25zID0gW3Nsb3RzWydiZWZvcmUtb3B0aW9ucyddKCksIC4uLm9wdGlvbnNdLmZsYXQoKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaE1lcmdlU2xvdChzbG90c1snYWZ0ZXItb3B0aW9ucyddLCBvcHRpb25zKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldElucHV0KGZyb21EaWFsb2csIGlzVGFyZ2V0KSB7XG4gICAgICBjb25zdCBhdHRycyA9IGlzVGFyZ2V0XG4gICAgICAgID8geyAuLi5jb21ib2JveEF0dHJzLnZhbHVlLCAuLi5zdGF0ZS5zcGxpdEF0dHJzLmF0dHJpYnV0ZXMudmFsdWUgfVxuICAgICAgICA6IHZvaWQgMFxuXG4gICAgICBjb25zdCBkYXRhID0ge1xuICAgICAgICByZWY6IGlzVGFyZ2V0ID8gdGFyZ2V0UmVmIDogdm9pZCAwLFxuICAgICAgICBrZXk6ICdpX3QnLFxuICAgICAgICBjbGFzczogY29tcHV0ZWRJbnB1dENsYXNzLnZhbHVlLFxuICAgICAgICBzdHlsZTogcHJvcHMuaW5wdXRTdHlsZSxcbiAgICAgICAgdmFsdWU6IGlucHV0VmFsdWUudmFsdWUgIT09IHZvaWQgMCA/IGlucHV0VmFsdWUudmFsdWUgOiAnJyxcbiAgICAgICAgLy8gcmVxdWlyZWQgZm9yIEFuZHJvaWQgaW4gb3JkZXIgdG8gc2hvdyBFTlRFUiBrZXkgd2hlbiBpbiBmb3JtXG4gICAgICAgIHR5cGU6ICdzZWFyY2gnLFxuICAgICAgICAuLi5hdHRycyxcbiAgICAgICAgaWQ6IGlzVGFyZ2V0ID8gc3RhdGUudGFyZ2V0VWlkLnZhbHVlIDogdm9pZCAwLFxuICAgICAgICBtYXhsZW5ndGg6IHByb3BzLm1heGxlbmd0aCxcbiAgICAgICAgYXV0b2NvbXBsZXRlOiBwcm9wcy5hdXRvY29tcGxldGUsXG4gICAgICAgICdkYXRhLWF1dG9mb2N1cyc6IGZyb21EaWFsb2cgPT09IHRydWUgfHwgcHJvcHMuYXV0b2ZvY3VzIHx8IHZvaWQgMCxcbiAgICAgICAgZGlzYWJsZWQ6IHByb3BzLmRpc2FibGUsXG4gICAgICAgIHJlYWRvbmx5OiBwcm9wcy5yZWFkb25seSxcbiAgICAgICAgLi4uaW5wdXRDb250cm9sRXZlbnRzLnZhbHVlXG4gICAgICB9XG5cbiAgICAgIGlmIChpc1RhcmdldCkge1xuICAgICAgICBPYmplY3QuYXNzaWduKGRhdGEsIHN0YXRlLmdldEVycm9yQXJpYUF0dHJzKGRhdGEpKVxuICAgICAgfVxuXG4gICAgICBpZiAoIWZyb21EaWFsb2cgJiYgaGFzRGlhbG9nKSB7XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGRhdGEuY2xhc3MpKSB7XG4gICAgICAgICAgZGF0YS5jbGFzcyA9IFsuLi5kYXRhLmNsYXNzLCAnbm8tcG9pbnRlci1ldmVudHMnXVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGRhdGEuY2xhc3MgKz0gJyBuby1wb2ludGVyLWV2ZW50cydcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaCgnaW5wdXQnLCBkYXRhKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uSW5wdXQoZSkge1xuICAgICAgaWYgKGZpbHRlclRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChmaWx0ZXJUaW1lcilcbiAgICAgICAgZmlsdGVyVGltZXIgPSBudWxsXG4gICAgICB9XG4gICAgICBpZiAoaW5wdXRWYWx1ZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChpbnB1dFZhbHVlVGltZXIpXG4gICAgICAgIGlucHV0VmFsdWVUaW1lciA9IG51bGxcbiAgICAgIH1cblxuICAgICAgaWYgKGU/LnRhcmdldD8ucUNvbXBvc2luZykgcmV0dXJuXG5cbiAgICAgIHNldElucHV0VmFsdWUoZS50YXJnZXQudmFsdWUgfHwgJycpXG4gICAgICAvLyBtYXJrIGl0IGhlcmUgYXMgdXNlciBpbnB1dCBzbyB0aGF0IGlmIHVwZGF0ZUlucHV0VmFsdWUgaXMgY2FsbGVkXG4gICAgICAvLyBiZWZvcmUgZmlsdGVyIGlzIGNhbGxlZCB0aGUgaW5kaWNhdG9yIGlzIHJlc2V0XG4gICAgICB1c2VySW5wdXRWYWx1ZSA9IHRydWVcbiAgICAgIGRlZmF1bHRJbnB1dFZhbHVlID0gaW5wdXRWYWx1ZS52YWx1ZVxuXG4gICAgICBpZiAoIXN0YXRlLmZvY3VzZWQudmFsdWUgJiYgKCFoYXNEaWFsb2cgfHwgZGlhbG9nRmllbGRGb2N1c2VkLnZhbHVlKSkge1xuICAgICAgICBzdGF0ZS5mb2N1cygpXG4gICAgICB9XG5cbiAgICAgIGlmIChwcm9wcy5vbkZpbHRlciAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGlmIChoYXNEaWFsb2cgJiYgIWRpYWxvZy52YWx1ZSkge1xuICAgICAgICAgIC8vIHR5cGluZyBvbiB0aGUgY2xvc2VkIGNvbnRyb2wgbXVzdCBvcGVuIHRoZSBvcHRpb25zIGRpYWxvZyxcbiAgICAgICAgICAvLyBhcyBpdCBvcGVucyB0aGUgbWVudSBpbiBtZW51IG1vZGUgKCMxNTk3Nik7IHNob3dQb3B1cCgpXG4gICAgICAgICAgLy8gZmlsdGVycyB3aXRoIHRoZSBqdXN0LXNldCBpbnB1dFZhbHVlLCBhbmQgdGhlIGlucHV0IGV2ZW50XG4gICAgICAgICAgLy8gY2FycmllcyB0aGUgdXNlciBhY3RpdmF0aW9uIGlPUyBuZWVkcyBmb3IgdGhlIGtleWJvYXJkXG4gICAgICAgICAgLy8gaGFuZG9mZiAoIzE2MTk2KVxuICAgICAgICAgIHNob3dQb3B1cChlKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGZpbHRlclRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBmaWx0ZXJUaW1lciA9IG51bGxcbiAgICAgICAgICAgIGZpbHRlcihpbnB1dFZhbHVlLnZhbHVlKVxuICAgICAgICAgIH0sIHByb3BzLmlucHV0RGVib3VuY2UpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXRJbnB1dFZhbHVlKHZhbCwgZW1pdEltbWVkaWF0ZWx5KSB7XG4gICAgICBpZiAoaW5wdXRWYWx1ZS52YWx1ZSAhPT0gdmFsKSB7XG4gICAgICAgIGlmIChpbnB1dFZhbHVlVGltZXIgIT09IG51bGwpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQoaW5wdXRWYWx1ZVRpbWVyKVxuICAgICAgICAgIGlucHV0VmFsdWVUaW1lciA9IG51bGxcbiAgICAgICAgfVxuXG4gICAgICAgIGlucHV0VmFsdWUudmFsdWUgPSB2YWxcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgZW1pdEltbWVkaWF0ZWx5IHx8XG4gICAgICAgICAgcHJvcHMuaW5wdXREZWJvdW5jZSA9PT0gMCB8fFxuICAgICAgICAgIHByb3BzLmlucHV0RGVib3VuY2UgPT09ICcwJ1xuICAgICAgICApIHtcbiAgICAgICAgICBlbWl0KCdpbnB1dFZhbHVlJywgdmFsKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGlucHV0VmFsdWVUaW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgaW5wdXRWYWx1ZVRpbWVyID0gbnVsbFxuICAgICAgICAgICAgZW1pdCgnaW5wdXRWYWx1ZScsIHZhbClcbiAgICAgICAgICB9LCBwcm9wcy5pbnB1dERlYm91bmNlKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlSW5wdXRWYWx1ZSh2YWwsIG5vRmlsdGVyaW5nLCBpbnRlcm5hbCkge1xuICAgICAgdXNlcklucHV0VmFsdWUgPSBpbnRlcm5hbCAhPT0gdHJ1ZVxuXG4gICAgICBpZiAocHJvcHMudXNlSW5wdXQpIHtcbiAgICAgICAgc2V0SW5wdXRWYWx1ZSh2YWwsIHRydWUpXG5cbiAgICAgICAgaWYgKG5vRmlsdGVyaW5nIHx8IHVzZXJJbnB1dFZhbHVlKSB7XG4gICAgICAgICAgZGVmYXVsdElucHV0VmFsdWUgPSB2YWxcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghbm9GaWx0ZXJpbmcpIGZpbHRlcih2YWwpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZmlsdGVyKHZhbCwga2VlcENsb3NlZCwgYWZ0ZXJVcGRhdGVGbikge1xuICAgICAgaWYgKFxuICAgICAgICBwcm9wcy5vbkZpbHRlciA9PT0gdm9pZCAwIHx8XG4gICAgICAgICgha2VlcENsb3NlZCAmJiAhc3RhdGUuZm9jdXNlZC52YWx1ZSAmJiAhaG92ZXJTaG93bilcbiAgICAgICkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaWYgKHN0YXRlLmlubmVyTG9hZGluZy52YWx1ZSkge1xuICAgICAgICBlbWl0KCdmaWx0ZXJBYm9ydCcpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUgPSB0cnVlXG4gICAgICAgIGlubmVyTG9hZGluZ0luZGljYXRvci52YWx1ZSA9IHRydWVcbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICB2YWwgIT09ICcnICYmXG4gICAgICAgICFwcm9wcy5tdWx0aXBsZSAmJlxuICAgICAgICBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCAhPT0gMCAmJlxuICAgICAgICAhdXNlcklucHV0VmFsdWUgJiZcbiAgICAgICAgdmFsID09PSBnZXRPcHRpb25MYWJlbC52YWx1ZShpbm5lclZhbHVlLnZhbHVlWzBdKVxuICAgICAgKSB7XG4gICAgICAgIHZhbCA9ICcnXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxvY2FsRmlsdGVySWQgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgaWYgKG1lbnUudmFsdWUpIG1lbnUudmFsdWUgPSBmYWxzZVxuICAgICAgfSwgMTApXG5cbiAgICAgIGlmIChmaWx0ZXJJZCAhPT0gbnVsbCkgY2xlYXJUaW1lb3V0KGZpbHRlcklkKVxuICAgICAgZmlsdGVySWQgPSBsb2NhbEZpbHRlcklkXG5cbiAgICAgIGVtaXQoXG4gICAgICAgICdmaWx0ZXInLFxuICAgICAgICB2YWwsXG4gICAgICAgIChmbiwgYWZ0ZXJGbikgPT4ge1xuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIChrZWVwQ2xvc2VkIHx8IHN0YXRlLmZvY3VzZWQudmFsdWUgfHwgaG92ZXJTaG93bikgJiZcbiAgICAgICAgICAgIGZpbHRlcklkID09PSBsb2NhbEZpbHRlcklkXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBjbGVhclRpbWVvdXQoZmlsdGVySWQpXG5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgZm4gPT09ICdmdW5jdGlvbicpIGZuKClcblxuICAgICAgICAgICAgLy8gaGlkZSBpbmRpY2F0b3IgdG8gYWxsb3cgYXJyb3cgdG8gYW5pbWF0ZVxuICAgICAgICAgICAgaW5uZXJMb2FkaW5nSW5kaWNhdG9yLnZhbHVlID0gZmFsc2VcblxuICAgICAgICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICAgICAgICBzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUgPSBmYWxzZVxuXG4gICAgICAgICAgICAgIGlmIChzdGF0ZS5lZGl0YWJsZS52YWx1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChrZWVwQ2xvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBpZiAobWVudS52YWx1ZSkgaGlkZVBvcHVwKClcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKG1lbnUudmFsdWUpIHtcbiAgICAgICAgICAgICAgICAgIHVwZGF0ZU1lbnUodHJ1ZSlcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgbWVudS52YWx1ZSA9IHRydWVcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBpZiAodHlwZW9mIGFmdGVyRm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgICAgICAgICBhZnRlckZuKHByb3h5KVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBpZiAodHlwZW9mIGFmdGVyVXBkYXRlRm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgICAgICAgICBhZnRlclVwZGF0ZUZuKHByb3h5KVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgKGtlZXBDbG9zZWQgfHwgc3RhdGUuZm9jdXNlZC52YWx1ZSB8fCBob3ZlclNob3duKSAmJlxuICAgICAgICAgICAgZmlsdGVySWQgPT09IGxvY2FsRmlsdGVySWRcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIGNsZWFyVGltZW91dChmaWx0ZXJJZClcbiAgICAgICAgICAgIHN0YXRlLmlubmVyTG9hZGluZy52YWx1ZSA9IGZhbHNlXG4gICAgICAgICAgICBpbm5lckxvYWRpbmdJbmRpY2F0b3IudmFsdWUgPSBmYWxzZVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChtZW51LnZhbHVlKSBtZW51LnZhbHVlID0gZmFsc2VcbiAgICAgICAgfVxuICAgICAgKVxuICAgIH1cblxuICAgIC8vIHdpdGggbGF6eSBsb2FkZWQgb3B0aW9ucywgbWFwT3B0aW9ucyBoYXMgbm90aGluZyB0byBsb29rIGEgcHJlbG9hZGVkXG4gICAgLy8gbW9kZWwgdmFsdWUgdXAgaW50bywgc28gdGhlIGZpZWxkIHdvdWxkIGRpc3BsYXkgdGhlIHJhdyB2YWx1ZTsgYXNrXG4gICAgLy8gdGhlIGZpbHRlciBoYW5kbGVyIGZvciB0aGUgb3B0aW9ucyBvbmNlLCB3aXRob3V0IG9wZW5pbmcgdGhlIG1lbnVcbiAgICBmdW5jdGlvbiBwcmVmZXRjaFVubWFwcGVkT3B0aW9ucygpIHtcbiAgICAgIGlmIChcbiAgICAgICAgLy8gYWxyZWFkeSBsb2FkZWQgb3B0aW9ucyBtYXAgZXZlcnl0aGluZyB0aGV5IGV2ZXIgd2lsbFxuICAgICAgICB2aXJ0dWFsU2Nyb2xsTGVuZ3RoLnZhbHVlICE9PSAwIHx8XG4gICAgICAgIC8vIHdob2xlLW9wdGlvbiBtb2RlbCB2YWx1ZXMgY2FycnkgdGhlaXIgb3duIGxhYmVsc1xuICAgICAgICBpbm5lclZhbHVlLnZhbHVlLmV2ZXJ5KG9wdCA9PiBvcHQgIT09IG51bGwgJiYgdHlwZW9mIG9wdCA9PT0gJ29iamVjdCcpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlXG4gICAgICB9XG5cbiAgICAgIC8vIGlubmVyTG9hZGluZyBvbmx5IGNsZWFycyBvbiB0aGUgdGljayBhZnRlciB0aGUgb3B0aW9ucyBsYW5kLCBzb1xuICAgICAgLy8gdGhlIGlubmVyVmFsdWUgd2F0Y2hlciBza2lwcyByZXNldElucHV0VmFsdWUoKTsgZG8gaXQgYWZ0ZXJ3YXJkc1xuICAgICAgZmlsdGVyKCcnLCB0cnVlLCByZXNldElucHV0VmFsdWUpXG5cbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0TWVudSgpIHtcbiAgICAgIHJldHVybiBoKFxuICAgICAgICBRTWVudSxcbiAgICAgICAge1xuICAgICAgICAgIHJlZjogbWVudVJlZixcbiAgICAgICAgICBjbGFzczogbWVudUNvbnRlbnRDbGFzcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogcHJvcHMucG9wdXBDb250ZW50U3R5bGUsXG4gICAgICAgICAgbW9kZWxWYWx1ZTogbWVudS52YWx1ZSxcbiAgICAgICAgICBmaXQ6ICFwcm9wcy5tZW51U2hyaW5rLFxuICAgICAgICAgIGNvdmVyOiBwcm9wcy5vcHRpb25zQ292ZXIgJiYgIW5vT3B0aW9ucy52YWx1ZSAmJiAhcHJvcHMudXNlSW5wdXQsXG4gICAgICAgICAgYW5jaG9yOiBwcm9wcy5tZW51QW5jaG9yLFxuICAgICAgICAgIHNlbGY6IHByb3BzLm1lbnVTZWxmLFxuICAgICAgICAgIG9mZnNldDogcHJvcHMubWVudU9mZnNldCxcbiAgICAgICAgICBkYXJrOiBpc09wdGlvbnNEYXJrLnZhbHVlLFxuICAgICAgICAgIG5vUGFyZW50RXZlbnQ6IHRydWUsXG4gICAgICAgICAgbm9SZWZvY3VzOiB0cnVlLFxuICAgICAgICAgIG5vRm9jdXM6IHRydWUsXG4gICAgICAgICAgbm9Sb3V0ZURpc21pc3M6IHByb3BzLnBvcHVwTm9Sb3V0ZURpc21pc3MsXG4gICAgICAgICAgc3F1YXJlOiBzcXVhcmVkTWVudS52YWx1ZSxcbiAgICAgICAgICB0cmFuc2l0aW9uU2hvdzogcHJvcHMudHJhbnNpdGlvblNob3csXG4gICAgICAgICAgdHJhbnNpdGlvbkhpZGU6IHByb3BzLnRyYW5zaXRpb25IaWRlLFxuICAgICAgICAgIHRyYW5zaXRpb25EdXJhdGlvbjogcHJvcHMudHJhbnNpdGlvbkR1cmF0aW9uLFxuICAgICAgICAgIHNlcGFyYXRlQ2xvc2VQb3B1cDogdHJ1ZSxcbiAgICAgICAgICBvblNjcm9sbFBhc3NpdmU6IG9uVmlydHVhbFNjcm9sbEV2dCxcbiAgICAgICAgICBvbkJlZm9yZVNob3c6IG9uQ29udHJvbFBvcHVwU2hvdyxcbiAgICAgICAgICBvbkJlZm9yZUhpZGU6IG9uTWVudUJlZm9yZUhpZGUsXG4gICAgICAgICAgb25TaG93OiBvbk1lbnVTaG93LFxuICAgICAgICAgIC8vIGZhbGwtdGhyb3VnaCBhdHRycywgbGFuZGluZyBvbiB0aGUgbWVudSdzIGNvbnRlbnQgZWxlbWVudFxuICAgICAgICAgIC4uLihwcm9wcy5ob3ZlclxuICAgICAgICAgICAgPyB7XG4gICAgICAgICAgICAgICAgb25Qb2ludGVyZW50ZXI6IG9uSG92ZXJDb250ZW50RW50ZXIsXG4gICAgICAgICAgICAgICAgb25Qb2ludGVybGVhdmU6IGhvdmVySGlkZVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA6IHt9KVxuICAgICAgICB9LFxuICAgICAgICBnZXRBbGxPcHRpb25zXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25NZW51QmVmb3JlSGlkZShlKSB7XG4gICAgICBvbkNvbnRyb2xQb3B1cEhpZGUoZSlcbiAgICAgIGNsb3NlTWVudSgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25NZW51U2hvdygpIHtcbiAgICAgIHNldFZpcnR1YWxTY3JvbGxTaXplKClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkRpYWxvZ0ZpZWxkRm9jdXMoZSkge1xuICAgICAgc3RvcChlKVxuICAgICAgdGFyZ2V0UmVmLnZhbHVlPy5mb2N1cygpXG4gICAgICBkaWFsb2dGaWVsZEZvY3VzZWQudmFsdWUgPSB0cnVlXG5cbiAgICAgIC8vIG9ubHkgaU9TIG5lZWRzIHRoZSBzbmFwIGJhY2sgdG8gdG9wOiBpdHMgcGlubmVkLWJvZHkgc2Nyb2xsIGxvY2tcbiAgICAgIC8vIGhvbGRzIHRoZSB3aW5kb3cgYXQgMCBidXQgdGhlIHNvZnR3YXJlIGtleWJvYXJkIGNhbiBzdGlsbCBwdXNoIGl0O1xuICAgICAgLy8gZXZlcnl3aGVyZSBlbHNlIHRoZSBjbGlwIGxvY2sga2VlcHMgdGhlIHBhZ2UgYXQgaXRzIHJlYWwgc2Nyb2xsXG4gICAgICAvLyBwb3NpdGlvbiwgd2hpY2ggdGhpcyBjYWxsIHdvdWxkIHRocm93IGF3YXkgZm9yIGdvb2QgKHRoZSBjbGlwXG4gICAgICAvLyByZWxlYXNlIGRvZXMgbm90IHJlc3RvcmUgc2Nyb2xsKVxuICAgICAgaWYgKCRxLnBsYXRmb3JtLmlzLmlvcykge1xuICAgICAgICB3aW5kb3cuc2Nyb2xsVG8od2luZG93LnNjcm9sbFgsIDApXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25EaWFsb2dGaWVsZEJsdXIoZSkge1xuICAgICAgc3RvcChlKVxuICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICBkaWFsb2dGaWVsZEZvY3VzZWQudmFsdWUgPSBmYWxzZVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXREaWFsb2coKSB7XG4gICAgICBjb25zdCBjb250ZW50ID0gW1xuICAgICAgICBoKFxuICAgICAgICAgIFFGaWVsZCxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBjbGFzczogYGNvbC1hdXRvICR7c3RhdGUuZmllbGRDbGFzcy52YWx1ZX1gLFxuICAgICAgICAgICAgLi4uaW5uZXJGaWVsZFByb3BzLnZhbHVlLFxuICAgICAgICAgICAgZm9yOiBzdGF0ZS50YXJnZXRVaWQudmFsdWUsXG4gICAgICAgICAgICBkYXJrOiBpc09wdGlvbnNEYXJrLnZhbHVlLFxuICAgICAgICAgICAgc3F1YXJlOiB0cnVlLFxuICAgICAgICAgICAgbG9hZGluZzogaW5uZXJMb2FkaW5nSW5kaWNhdG9yLnZhbHVlLFxuICAgICAgICAgICAgaXRlbUFsaWduZWQ6IGZhbHNlLFxuICAgICAgICAgICAgZmlsbGVkOiB0cnVlLFxuICAgICAgICAgICAgc3RhY2tMYWJlbDogaW5wdXRWYWx1ZS52YWx1ZS5sZW5ndGggIT09IDAsXG4gICAgICAgICAgICAuLi5zdGF0ZS5zcGxpdEF0dHJzLmxpc3RlbmVycy52YWx1ZSxcbiAgICAgICAgICAgIG9uRm9jdXM6IG9uRGlhbG9nRmllbGRGb2N1cyxcbiAgICAgICAgICAgIG9uQmx1cjogb25EaWFsb2dGaWVsZEJsdXJcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIC4uLnNsb3RzLFxuICAgICAgICAgICAgcmF3Q29udHJvbDogKCkgPT4gc3RhdGUuZ2V0Q29udHJvbCh0cnVlKSxcbiAgICAgICAgICAgIGJlZm9yZTogdm9pZCAwLFxuICAgICAgICAgICAgYWZ0ZXI6IHZvaWQgMCxcbiAgICAgICAgICAgIGFwcGVuZDogcHJvcHMuaGlkZURpYWxvZ0Nsb3NlXG4gICAgICAgICAgICAgID8gc2xvdHMuYXBwZW5kXG4gICAgICAgICAgICAgIDogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgY29uc3QgY2xvc2VCdG4gPSBoKFxuICAgICAgICAgICAgICAgICAgICAnYnV0dG9uJyxcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAgICAgICAgICAgJ3Etc2VsZWN0X19kaWFsb2ctY2xvc2UnICtcbiAgICAgICAgICAgICAgICAgICAgICAgIChwcm9wcy5jb2xvciAhPT0gdm9pZCAwID8gYCB0ZXh0LSR7cHJvcHMuY29sb3J9YCA6ICcnKSxcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnYnV0dG9uJyxcbiAgICAgICAgICAgICAgICAgICAgICB0YWJpbmRleDogMCxcbiAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrOiBoaWRlUG9wdXBcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgJHEubGFuZy5sYWJlbC5jbG9zZVxuICAgICAgICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICAgICAgICByZXR1cm4gc2xvdHMuYXBwZW5kICE9PSB2b2lkIDBcbiAgICAgICAgICAgICAgICAgICAgPyBbLi4uc2xvdHMuYXBwZW5kKCksIGNsb3NlQnRuXVxuICAgICAgICAgICAgICAgICAgICA6IFtjbG9zZUJ0bl1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICApXG4gICAgICBdXG5cbiAgICAgIGlmIChtZW51LnZhbHVlKSB7XG4gICAgICAgIGNvbnRlbnQucHVzaChcbiAgICAgICAgICBoKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIHJlZjogbWVudUNvbnRlbnRSZWYsXG4gICAgICAgICAgICAgIGNsYXNzOiBtZW51Q29udGVudENsYXNzLnZhbHVlICsgJyBzY3JvbGwnLFxuICAgICAgICAgICAgICBzdHlsZTogcHJvcHMucG9wdXBDb250ZW50U3R5bGUsXG4gICAgICAgICAgICAgIG9uQ2xpY2s6IHByZXZlbnQsXG4gICAgICAgICAgICAgIG9uU2Nyb2xsUGFzc2l2ZTogb25WaXJ0dWFsU2Nyb2xsRXZ0XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgZ2V0QWxsT3B0aW9ucygpXG4gICAgICAgICAgKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKFxuICAgICAgICBRRGlhbG9nLFxuICAgICAgICB7XG4gICAgICAgICAgcmVmOiBkaWFsb2dSZWYsXG4gICAgICAgICAgbW9kZWxWYWx1ZTogZGlhbG9nLnZhbHVlLFxuICAgICAgICAgIHBvc2l0aW9uOiBwcm9wcy51c2VJbnB1dCA/ICd0b3AnIDogdm9pZCAwLFxuICAgICAgICAgIC8vIHRoZSBzZWxlY3QgbWFuYWdlcyBmb2N1cyBpdHNlbGY7IFFEaWFsb2cncyBvd24gaGFuZGxpbmdcbiAgICAgICAgICAvLyB3b3VsZCBibHVyIHRoZSBjb250cm9sIGZvY3VzZWQgZHVyaW5nIHRoZSBvcGVuaW5nIGdlc3R1cmUsXG4gICAgICAgICAgLy8gZGlzbWlzc2luZyB0aGUgaU9TIGtleWJvYXJkIGl0IGFjcXVpcmVkICgjMTYxOTYpXG4gICAgICAgICAgbm9Gb2N1czogdHJ1ZSxcbiAgICAgICAgICB0cmFuc2l0aW9uU2hvdzogdHJhbnNpdGlvblNob3dDb21wdXRlZCxcbiAgICAgICAgICB0cmFuc2l0aW9uSGlkZTogcHJvcHMudHJhbnNpdGlvbkhpZGUsXG4gICAgICAgICAgdHJhbnNpdGlvbkR1cmF0aW9uOiBwcm9wcy50cmFuc2l0aW9uRHVyYXRpb24sXG4gICAgICAgICAgbm9Sb3V0ZURpc21pc3M6IHByb3BzLnBvcHVwTm9Sb3V0ZURpc21pc3MsXG4gICAgICAgICAgb25CZWZvcmVTaG93OiBvbkNvbnRyb2xQb3B1cFNob3csXG4gICAgICAgICAgb25CZWZvcmVIaWRlOiBvbkRpYWxvZ0JlZm9yZUhpZGUsXG4gICAgICAgICAgb25IaWRlOiBvbkRpYWxvZ0hpZGUsXG4gICAgICAgICAgb25TaG93OiBvbkRpYWxvZ1Nob3dcbiAgICAgICAgfSxcbiAgICAgICAgKCkgPT5cbiAgICAgICAgICBoKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAgICdxLXNlbGVjdF9fZGlhbG9nJyArXG4gICAgICAgICAgICAgICAgKGlzT3B0aW9uc0RhcmsudmFsdWUgPyAnIHEtc2VsZWN0X19kaWFsb2ctLWRhcmsgcS1kYXJrJyA6ICcnKSArXG4gICAgICAgICAgICAgICAgKGRpYWxvZ0ZpZWxkRm9jdXNlZC52YWx1ZSA/ICcgcS1zZWxlY3RfX2RpYWxvZy0tZm9jdXNlZCcgOiAnJylcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjb250ZW50XG4gICAgICAgICAgKVxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uRGlhbG9nQmVmb3JlSGlkZShlKSB7XG4gICAgICBvbkNvbnRyb2xQb3B1cEhpZGUoZSlcblxuICAgICAgaWYgKGRpYWxvZ1JlZi52YWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICAvLyB3aGlsZSB0aGUgZGlhbG9nIGlzIG9wZW4gdGhlIG91dHNpZGUgY29udHJvbCBpcyBub3QgdGhlIHRhcmdldCxcbiAgICAgICAgLy8gc28gaXRzIGlucHV0IGNhcnJpZXMgbm8gdGFiaW5kZXggYXR0cmlidXRlOyBzZWxlY3QgaXQgYnkgY2xhc3NcbiAgICAgICAgLy8gKGEgbmF0aXZlIGlucHV0IHRha2VzIHByb2dyYW1tYXRpYyBmb2N1cyB3aXRob3V0IHRoZSBhdHRyaWJ1dGUsXG4gICAgICAgIC8vIGFuZCBpdCBiZWNvbWVzIHRoZSB0YXJnZXQgYWdhaW4gb24gdGhlIHBvc3QtaGlkZSByZW5kZXIpIC0gYVxuICAgICAgICAvLyBbdGFiaW5kZXhdIHNlbGVjdG9yIG1hdGNoZXMgbm90aGluZyBhdCB0aGlzIHBvaW50LCBkcm9wcGluZyB0aGVcbiAgICAgICAgLy8gcmVmb2N1cyBhbmQgbGVhdmluZyBmb2N1cyBvbiBib2R5IGFmdGVyIGRpc21pc3NhbC5cbiAgICAgICAgLy8gT24gbW9iaWxlIHBsYXRmb3JtcyBhIHVzZS1pbnB1dCBjb250cm9sIGlzIGEgcmVhbCB0ZXh0IGlucHV0LFxuICAgICAgICAvLyBhbmQgcmVzdG9yaW5nIGZvY3VzIG9udG8gaXQgYWZ0ZXIgYSB0b3VjaC1kcml2ZW4gY2xvc2Ugd291bGRcbiAgICAgICAgLy8gcG9wIHRoZSBzb2Z0d2FyZSBrZXlib2FyZCB0aGUgdXNlciBqdXN0IGRpc21pc3NlZCwgc28gdGhlcmUgdGhlXG4gICAgICAgIC8vIHJlZm9jdXMgb25seSBmb2xsb3dzIGtleWJvYXJkLWluaXRpYXRlZCBjbG9zZXMgKEVTQywgb3IgRW50ZXJcbiAgICAgICAgLy8gb24gdGhlIGNsb3NlIGJ1dHRvbiwgd2hpY2ggaXMgYSBjbGljayBjYXJyeWluZyBkZXRhaWwgMClcbiAgICAgICAgY29uc3QgcmVmb2N1c1RhcmdldCA9XG4gICAgICAgICAgISRxLnBsYXRmb3JtLmlzLm1vYmlsZSB8fFxuICAgICAgICAgICFwcm9wcy51c2VJbnB1dCB8fFxuICAgICAgICAgIChlICE9PSB2b2lkIDAgJiZcbiAgICAgICAgICAgIChlLnR5cGUuaW5kZXhPZigna2V5JykgPT09IDAgfHxcbiAgICAgICAgICAgICAgKGUudHlwZSA9PT0gJ2NsaWNrJyAmJiBlLmRldGFpbCA9PT0gMCkpKVxuICAgICAgICAgICAgPyBzdGF0ZS5yb290UmVmLnZhbHVlLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgICAgICAgICAgJy5xLWZpZWxkX19uYXRpdmUgPiAucS1zZWxlY3RfX2ZvY3VzLXRhcmdldCwgLnEtZmllbGRfX25hdGl2ZSA+IC5xLWZpZWxkX19pbnB1dCdcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgOiBudWxsXG5cbiAgICAgICAgZGlhbG9nUmVmLnZhbHVlLl9fdXBkYXRlUmVmb2N1c1RhcmdldChyZWZvY3VzVGFyZ2V0KVxuICAgICAgfVxuXG4gICAgICBzdGF0ZS5mb2N1c2VkLnZhbHVlID0gZmFsc2VcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkRpYWxvZ0hpZGUoZSkge1xuICAgICAgaGlkZVBvcHVwKClcbiAgICAgIGlmICghc3RhdGUuZm9jdXNlZC52YWx1ZSkgZW1pdCgnYmx1cicsIGUpXG4gICAgICByZXNldElucHV0VmFsdWUoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uRGlhbG9nU2hvdygpIHtcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuYWN0aXZlRWxlbWVudFxuICAgICAgaWYgKFxuICAgICAgICAoZWwgPT09IG51bGwgfHwgZWwuaWQgIT09IHN0YXRlLnRhcmdldFVpZC52YWx1ZSkgJiZcbiAgICAgICAgdGFyZ2V0UmVmLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAgIHRhcmdldFJlZi52YWx1ZSAhPT0gZWxcbiAgICAgICkge1xuICAgICAgICB0YXJnZXRSZWYudmFsdWUuZm9jdXMoKVxuICAgICAgfVxuXG4gICAgICBzZXRWaXJ0dWFsU2Nyb2xsU2l6ZSgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gY2xvc2VNZW51KGUpIHtcbiAgICAgIGlmIChkaWFsb2cudmFsdWUpIHJldHVyblxuXG4gICAgICBjbGVhckhvdmVyVGltZXIoKVxuICAgICAgaG92ZXJTaG93biA9IGZhbHNlXG5cbiAgICAgIG9wdGlvbkluZGV4LnZhbHVlID0gLTFcblxuICAgICAgaWYgKG1lbnUudmFsdWUpIHtcbiAgICAgICAgLy8gaGlkZSB0aHJvdWdoIFFNZW51IGl0c2VsZiAod2l0aCB0aGUgbW9kZWwgYWxyZWFkeSBpbiBzeW5jIHNvXG4gICAgICAgIC8vIGl0cyB3YXRjaGVyIG5vLW9wcykgdG8gaGFuZCBgZWAgb3ZlciB0byB0aGUgcG9wdXAgZXZlbnRzO1xuICAgICAgICAvLyBtZW51UmVmIGlzIG51bGwgaW4gZGlhbG9nIG1vZGUsIHdoZXJlIG1lbnUgb25seSBnYXRlcyB0aGVcbiAgICAgICAgLy8gaW4tZGlhbG9nIG9wdGlvbnMgbGlzdFxuICAgICAgICBpZiAoZSAhPT0gdm9pZCAwKSBlLnFTZWxlY3RIYW5kbGVkID0gdHJ1ZVxuICAgICAgICBtZW51LnZhbHVlID0gZmFsc2VcbiAgICAgICAgbWVudVJlZi52YWx1ZT8uaGlkZShlKVxuICAgICAgfVxuXG4gICAgICBpZiAoIXN0YXRlLmZvY3VzZWQudmFsdWUpIHtcbiAgICAgICAgaWYgKGZpbHRlcklkICE9PSBudWxsKSB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KGZpbHRlcklkKVxuICAgICAgICAgIGZpbHRlcklkID0gbnVsbFxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0YXRlLmlubmVyTG9hZGluZy52YWx1ZSkge1xuICAgICAgICAgIGVtaXQoJ2ZpbHRlckFib3J0JylcbiAgICAgICAgICBzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUgPSBmYWxzZVxuICAgICAgICAgIGlubmVyTG9hZGluZ0luZGljYXRvci52YWx1ZSA9IGZhbHNlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBpcyB0aGUgcG9pbnRlciBzdGlsbCBvdmVyIHRoZSBzZWxlY3QncyBvd24gc2NvcGU6IGl0cyBjb250cm9sLCB0aGVcbiAgICAvLyBvcHRpb25zIG1lbnUsIG9yIGEgcG9wdXAgb3BlbmVkIGZyb20gd2l0aGluIHRoZSBvcHRpb25zICh0aGUgbGF0dGVyXG4gICAgLy8gaXMgcmVuZGVyZWQgaW4gYSBzaWJsaW5nIHBvcnRhbCwgbmV2ZXIgYSBET00gZGVzY2VuZGFudCBvZiB0aGUgbWVudSlcbiAgICBmdW5jdGlvbiBob3ZlcldpdGhpblNjb3BlKGVsKSB7XG4gICAgICBpZiAoZWwgPT09IG51bGwgfHwgZWwgPT09IHZvaWQgMCkgcmV0dXJuIGZhbHNlXG5cbiAgICAgIGNvbnN0IG1lbnVDb250ZW50ID1cbiAgICAgICAgbWVudVJlZi52YWx1ZSAhPT0gbnVsbCA/IG1lbnVSZWYudmFsdWUuY29udGVudEVsIDogbnVsbFxuXG4gICAgICBpZiAoXG4gICAgICAgIChzdGF0ZS5jb250cm9sUmVmLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAgICAgc3RhdGUuY29udHJvbFJlZi52YWx1ZS5jb250YWlucyhlbCkpIHx8XG4gICAgICAgIChtZW51Q29udGVudCAhPT0gbnVsbCAmJiBtZW51Q29udGVudC5jb250YWlucyhlbCkpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgIH1cblxuICAgICAgbGV0IHBvcnRhbFByb3h5ID0gZ2V0UG9ydGFsUHJveHkoZWwpXG4gICAgICB3aGlsZSAocG9ydGFsUHJveHkgIT09IHZvaWQgMCAmJiBwb3J0YWxQcm94eSAhPT0gbnVsbCkge1xuICAgICAgICBpZiAocG9ydGFsUHJveHkgPT09IHByb3h5KSByZXR1cm4gdHJ1ZVxuICAgICAgICBwb3J0YWxQcm94eSA9IGdldFBhcmVudFByb3h5KHBvcnRhbFByb3h5KVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9XG5cbiAgICBjb25zdCB7IGNsZWFySG92ZXJUaW1lciwgaG92ZXJTaG93LCBob3ZlckhpZGUsIG9uSG92ZXJDb250ZW50RW50ZXIgfSA9XG4gICAgICB1c2VIb3Zlcih7XG4gICAgICAgIHByb3BzLFxuICAgICAgICBjYW5TaG93OiAoKSA9PlxuICAgICAgICAgICFoYXNEaWFsb2cgJiYgIWhvdmVyU2hvd24gJiYgIW1lbnUudmFsdWUgJiYgc3RhdGUuZWRpdGFibGUudmFsdWUsXG4gICAgICAgIHNob3c6IGhvdmVyU2hvd1BvcHVwLFxuICAgICAgICBjYW5IaWRlOiBldnQgPT4gaG92ZXJTaG93biAmJiAhaG92ZXJXaXRoaW5TY29wZShldnQucmVsYXRlZFRhcmdldCksXG4gICAgICAgIGhpZGU6IGhpZGVQb3B1cFxuICAgICAgfSlcblxuICAgIGZ1bmN0aW9uIGhvdmVyU2hvd1BvcHVwKGV2dCkge1xuICAgICAgaWYgKFxuICAgICAgICBwcm9wcy5vbkZpbHRlciA9PT0gdm9pZCAwICYmXG4gICAgICAgIG5vT3B0aW9ucy52YWx1ZSAmJlxuICAgICAgICAhaGFzTm9PcHRpb25EaXNwbGF5KClcbiAgICAgICkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgaG92ZXJTaG93biA9IHRydWVcbiAgICAgIGhvdmVyU2hvd25BdCA9IERhdGUubm93KClcbiAgICAgIGV2dC5xU2VsZWN0SGFuZGxlZCA9IHRydWVcblxuICAgICAgLy8gbWlycm9ycyBzaG93UG9wdXAoKSdzIG1lbnUgYnJhbmNoLCBtaW51cyB0aGUgZm9jdXMgaGFuZGxpbmc6IGFcbiAgICAgIC8vIHBvaW50ZXIgbWVyZWx5IHBhc3Npbmcgb3ZlciB0aGUgY29udHJvbCBtdXN0IG5vdCBzdGVhbCBmb2N1cyBmcm9tXG4gICAgICAvLyB3aGVyZXZlciB0aGUgdXNlciBjdXJyZW50bHkgaXNcbiAgICAgIGlmIChwcm9wcy5vbkZpbHRlciAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGZpbHRlcihpbnB1dFZhbHVlLnZhbHVlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbWVudS52YWx1ZSA9IHRydWVcbiAgICAgICAgbWVudVJlZi52YWx1ZT8uc2hvdyhldnQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2hvd1BvcHVwKGUpIHtcbiAgICAgIGlmICghc3RhdGUuZWRpdGFibGUudmFsdWUpIHJldHVyblxuXG4gICAgICBjbGVhckhvdmVyVGltZXIoKVxuICAgICAgaG92ZXJTaG93biA9IGZhbHNlXG5cbiAgICAgIGlmIChlICE9PSB2b2lkIDApIGUucVNlbGVjdEhhbmRsZWQgPSB0cnVlXG5cbiAgICAgIGlmIChoYXNEaWFsb2cpIHtcbiAgICAgICAgc3RhdGUub25Db250cm9sRm9jdXNpbihlKVxuXG4gICAgICAgIC8vIGZvY3VzIHRoZSAoc3RpbGwgb3V0c2lkZSkgY29udHJvbCBiZWZvcmUgdGhlIGRpYWxvZyBwb3J0YWxcbiAgICAgICAgLy8gcmFpc2VzIGl0cyBmb2N1cyB3YWl0IGZsYWcsIHNvIGl0IHJ1bnMgaW5zaWRlIHRoZSB1c2VyXG4gICAgICAgIC8vIGdlc3R1cmU7IGlPUyBvbmx5IHNob3dzIHRoZSBzb2Z0d2FyZSBrZXlib2FyZCBmb3IgYSBmb2N1c1xuICAgICAgICAvLyBhcHBsaWVkIHdpdGhpbiB1c2VyIGFjdGl2YXRpb24sIGFuZCBpdCB0aGVuIGtlZXBzIGl0IHVwXG4gICAgICAgIC8vIGFjcm9zcyB0aGUgbGF0ZXIgaGFuZG9mZiB0byB0aGUgaW4tZGlhbG9nIGNvbnRyb2wgKCMxNjE5NilcbiAgICAgICAgc3RhdGUuZm9jdXMoKVxuXG4gICAgICAgIC8vIHNob3cgdGhyb3VnaCBRRGlhbG9nIGl0c2VsZiB0byBoYW5kIGBlYCBvdmVyIHRvIHRoZSBwb3B1cFxuICAgICAgICAvLyBldmVudHM7IHRoZSByZWYgaXMgbnVsbCB3aGlsZSB0aGUgZmxpcHBlZCBtb2RlbCBpcyB3aGF0IGZpcnN0XG4gICAgICAgIC8vIHJlbmRlcnMgaXQsIGFuZCB0aGVuIG1vdW50aW5nIHByb2Nlc3NlcyB0aGUgKGV2ZW50bGVzcykgc2hvd1xuICAgICAgICBkaWFsb2cudmFsdWUgPSB0cnVlXG4gICAgICAgIGRpYWxvZ1JlZi52YWx1ZT8uc2hvdyhlKVxuXG4gICAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgICBzdGF0ZS5mb2N1cygpXG4gICAgICAgIH0pXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdGF0ZS5mb2N1cygpXG4gICAgICB9XG5cbiAgICAgIGlmIChwcm9wcy5vbkZpbHRlciAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGZpbHRlcihpbnB1dFZhbHVlLnZhbHVlKVxuICAgICAgfSBlbHNlIGlmICghbm9PcHRpb25zLnZhbHVlIHx8IGhhc05vT3B0aW9uRGlzcGxheSgpKSB7XG4gICAgICAgIG1lbnUudmFsdWUgPSB0cnVlXG4gICAgICAgIG1lbnVSZWYudmFsdWU/LnNob3coZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBoaWRlUG9wdXAoZSkge1xuICAgICAgaWYgKGRpYWxvZy52YWx1ZSkge1xuICAgICAgICBpZiAoZSAhPT0gdm9pZCAwKSBlLnFTZWxlY3RIYW5kbGVkID0gdHJ1ZVxuICAgICAgICBkaWFsb2cudmFsdWUgPSBmYWxzZVxuICAgICAgICBkaWFsb2dSZWYudmFsdWU/LmhpZGUoZSlcbiAgICAgIH1cblxuICAgICAgY2xvc2VNZW51KGUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVzZXRJbnB1dFZhbHVlKCkge1xuICAgICAgaWYgKHByb3BzLnVzZUlucHV0KSB7XG4gICAgICAgIHVwZGF0ZUlucHV0VmFsdWUoXG4gICAgICAgICAgIXByb3BzLm11bHRpcGxlICYmIHByb3BzLmZpbGxJbnB1dCAmJiBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCAhPT0gMFxuICAgICAgICAgICAgPyAoZ2V0T3B0aW9uTGFiZWwudmFsdWUoaW5uZXJWYWx1ZS52YWx1ZVswXSkgPz8gJycpXG4gICAgICAgICAgICA6ICcnLFxuICAgICAgICAgIHRydWUsXG4gICAgICAgICAgdHJ1ZVxuICAgICAgICApXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlTWVudShzaG93KSB7XG4gICAgICBsZXQgbG9jYWxPcHRpb25JbmRleCA9IC0xXG5cbiAgICAgIGlmIChzaG93KSB7XG4gICAgICAgIGlmIChpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCAhPT0gMCkge1xuICAgICAgICAgIGNvbnN0IHZhbCA9IGdldE9wdGlvblZhbHVlLnZhbHVlKGlubmVyVmFsdWUudmFsdWVbMF0pXG4gICAgICAgICAgbG9jYWxPcHRpb25JbmRleCA9IHByb3BzLm9wdGlvbnMuZmluZEluZGV4KHYgPT5cbiAgICAgICAgICAgIGlzRGVlcEVxdWFsKGdldE9wdGlvblZhbHVlLnZhbHVlKHYpLCB2YWwpXG4gICAgICAgICAgKVxuICAgICAgICB9XG5cbiAgICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwobG9jYWxPcHRpb25JbmRleClcbiAgICAgIH1cblxuICAgICAgc2V0T3B0aW9uSW5kZXgobG9jYWxPcHRpb25JbmRleClcbiAgICAgIG9wdGlvbkluZGV4RnJvbU1vZGVsID0gbG9jYWxPcHRpb25JbmRleCAhPT0gLTFcbiAgICB9XG5cbiAgICBmdW5jdGlvbiByZXJlbmRlck1lbnUobmV3TGVuZ3RoLCBvbGRMZW5ndGgpIHtcbiAgICAgIGlmIChtZW51LnZhbHVlICYmICFzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUpIHtcbiAgICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwoLTEsIHRydWUpXG5cbiAgICAgICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgICAgIGlmIChtZW51LnZhbHVlICYmICFzdGF0ZS5pbm5lckxvYWRpbmcudmFsdWUpIHtcbiAgICAgICAgICAgIGlmIChuZXdMZW5ndGggPiBvbGRMZW5ndGgpIHtcbiAgICAgICAgICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwoKVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgdXBkYXRlTWVudSh0cnVlKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiB1cGRhdGVNZW51UG9zaXRpb24oKSB7XG4gICAgICBpZiAoIWRpYWxvZy52YWx1ZSkgbWVudVJlZi52YWx1ZT8udXBkYXRlUG9zaXRpb24oKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQ29udHJvbFBvcHVwU2hvdyhlKSB7XG4gICAgICAvLyBhbiBldmVudCBzdGFtcGVkIGJ5IG91ciBvd24gY29udHJvbCBoYW5kbGVycyBpcyBzdGlsbFxuICAgICAgLy8gbWlkLWRpc3BhdGNoICh0aGUgcG9wdXAgcHJvY2Vzc2VzIGl0IHN5bmNocm9ub3VzbHkpLCBzbyBvbmx5XG4gICAgICAvLyBwb3B1cC1pbml0aWF0ZWQgZXZlbnRzIChjbGljay1vdXRzaWRlLCBFU0MgcGx1Z2luKSBnZXQgc3RvcHBlZFxuICAgICAgaWYgKGUgIT09IHZvaWQgMCAmJiBlLnFTZWxlY3RIYW5kbGVkICE9PSB0cnVlKSBzdG9wKGUpXG4gICAgICBlbWl0KCdwb3B1cFNob3cnLCBlKVxuICAgICAgc3RhdGUuaGFzUG9wdXBPcGVuID0gdHJ1ZVxuICAgICAgLy8gYSBob3Zlci10cmlnZ2VyZWQgb3BlbiBsZWF2ZXMgZm9jdXMgKGFuZCB3aXRoIGl0IHRoZSBmb2N1c2VkXG4gICAgICAvLyBzdGF0ZSwgaXRzIHN0eWxpbmcgYW5kIHRoZSBmb2N1cy9ibHVyIGVtaXRzKSB3aGVyZXZlciBpdCBhbHJlYWR5IGlzXG4gICAgICBpZiAoIWhvdmVyU2hvd24pIHN0YXRlLm9uQ29udHJvbEZvY3VzaW4oZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkNvbnRyb2xQb3B1cEhpZGUoZSkge1xuICAgICAgaWYgKGUgIT09IHZvaWQgMCAmJiBlLnFTZWxlY3RIYW5kbGVkICE9PSB0cnVlKSBzdG9wKGUpXG4gICAgICBlbWl0KCdwb3B1cEhpZGUnLCBlKVxuICAgICAgc3RhdGUuaGFzUG9wdXBPcGVuID0gZmFsc2VcbiAgICAgIC8vIGZvY3VzIGNhbiBsZWF2ZSB0aGUgY29udHJvbCB3aGlsZSB0aGUgcG9wdXAgaXMgc3RpbGwgb3BlblxuICAgICAgLy8gKGNsaWNraW5nIG5vbi1mb2N1c2FibGUgcG9wdXAgY29udGVudCwgbGlrZSB0aGUgbm8tb3B0aW9uIHNsb3QpLFxuICAgICAgLy8gd2hpY2ggbWFrZXMgdGhlIGNvbnRyb2wgZm9jdXNvdXQgc2tpcCBpdHMgb3duIHJlc2V0OyB0aGlzIGxhdGVcbiAgICAgIC8vIGZvY3Vzb3V0IG9ubHkgc2V0dGxlcyBvbmNlIHRoZSBwb3B1cCBpcyBnb25lLCBzbyBpdCBtdXN0IGNhcnJ5XG4gICAgICAvLyB0aGUgc2FtZSByZXNldCAoIzE2MTM1KVxuICAgICAgc3RhdGUub25Db250cm9sRm9jdXNvdXQoZSwgcmVzZXRJbnB1dFZhbHVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZVByZVN0YXRlKCkge1xuICAgICAgaGFzRGlhbG9nID1cbiAgICAgICAgISRxLnBsYXRmb3JtLmlzLm1vYmlsZSAmJiBwcm9wcy5iZWhhdmlvciAhPT0gJ2RpYWxvZydcbiAgICAgICAgICA/IGZhbHNlXG4gICAgICAgICAgOiBwcm9wcy5iZWhhdmlvciAhPT0gJ21lbnUnICYmXG4gICAgICAgICAgICAocHJvcHMudXNlSW5wdXRcbiAgICAgICAgICAgICAgPyBoYXNOb09wdGlvbkRpc3BsYXkoKSB8fFxuICAgICAgICAgICAgICAgIHByb3BzLm9uRmlsdGVyICE9PSB2b2lkIDAgfHxcbiAgICAgICAgICAgICAgICAhbm9PcHRpb25zLnZhbHVlXG4gICAgICAgICAgICAgIDogdHJ1ZSlcblxuICAgICAgdHJhbnNpdGlvblNob3dDb21wdXRlZCA9XG4gICAgICAgICRxLnBsYXRmb3JtLmlzLmlvcyAmJiBoYXNEaWFsb2cgJiYgcHJvcHMudXNlSW5wdXRcbiAgICAgICAgICA/ICdmYWRlJ1xuICAgICAgICAgIDogcHJvcHMudHJhbnNpdGlvblNob3dcbiAgICB9XG5cbiAgICBvbkJlZm9yZVVwZGF0ZSh1cGRhdGVQcmVTdGF0ZSlcbiAgICBvblVwZGF0ZWQodXBkYXRlTWVudVBvc2l0aW9uKVxuXG4gICAgaWYgKFxuICAgICAgIXByb3BzLm5vT3B0aW9uUHJlZmV0Y2ggJiZcbiAgICAgIHByb3BzLm1hcE9wdGlvbnMgJiZcbiAgICAgIHByb3BzLm9uRmlsdGVyICE9PSB2b2lkIDBcbiAgICApIHtcbiAgICAgIG9uTW91bnRlZCgoKSA9PiB7XG4gICAgICAgIC8vIHRoZSBtb2RlbCB2YWx1ZSBjYW4gYWxzbyBsYW5kIGFmdGVyIG1vdW50aW5nIChhIGZvcm0gZmV0Y2hpbmdcbiAgICAgICAgLy8gaXRzIHJlY29yZCksIGluIHdoaWNoIGNhc2UgdGhlIGlubmVyVmFsdWUgd2F0Y2hlciBwaWNrcyBpdCB1cFxuICAgICAgICBwcmVmZXRjaFBlbmRpbmcgPSAhcHJlZmV0Y2hVbm1hcHBlZE9wdGlvbnMoKVxuICAgICAgfSlcbiAgICB9XG5cbiAgICB1cGRhdGVQcmVTdGF0ZSgpXG5cbiAgICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgICAgaWYgKGZpbHRlclRpbWVyICE9PSBudWxsKSBjbGVhclRpbWVvdXQoZmlsdGVyVGltZXIpXG4gICAgICBpZiAoaW5wdXRWYWx1ZVRpbWVyICE9PSBudWxsKSBjbGVhclRpbWVvdXQoaW5wdXRWYWx1ZVRpbWVyKVxuICAgIH0pXG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgICBPYmplY3QuYXNzaWduKHByb3h5LCB7XG4gICAgICBzaG93UG9wdXAsXG4gICAgICBoaWRlUG9wdXAsXG4gICAgICByZW1vdmVBdEluZGV4LFxuICAgICAgYWRkLFxuICAgICAgdG9nZ2xlT3B0aW9uLFxuICAgICAgZ2V0T3B0aW9uSW5kZXg6ICgpID0+IG9wdGlvbkluZGV4LnZhbHVlLFxuICAgICAgc2V0T3B0aW9uSW5kZXgsXG4gICAgICBtb3ZlT3B0aW9uU2VsZWN0aW9uLFxuICAgICAgZmlsdGVyLFxuICAgICAgdXBkYXRlTWVudVBvc2l0aW9uLFxuICAgICAgdXBkYXRlSW5wdXRWYWx1ZSxcbiAgICAgIGlzT3B0aW9uU2VsZWN0ZWQsXG4gICAgICBnZXRFbWl0dGluZ09wdGlvblZhbHVlLFxuICAgICAgaXNPcHRpb25EaXNhYmxlZDogKC4uLmFyZ3MpID0+IGlzT3B0aW9uRGlzYWJsZWQudmFsdWUoLi4uYXJncykgPT09IHRydWUsXG4gICAgICBnZXRPcHRpb25WYWx1ZTogKC4uLmFyZ3MpID0+IGdldE9wdGlvblZhbHVlLnZhbHVlKC4uLmFyZ3MpLFxuICAgICAgZ2V0T3B0aW9uTGFiZWw6ICguLi5hcmdzKSA9PiBnZXRPcHRpb25MYWJlbC52YWx1ZSguLi5hcmdzKVxuICAgIH0pXG5cbiAgICBPYmplY3QuYXNzaWduKHN0YXRlLCB7XG4gICAgICBpbm5lclZhbHVlLFxuXG4gICAgICBmaWVsZENsYXNzOiBjb21wdXRlZChcbiAgICAgICAgKCkgPT5cbiAgICAgICAgICBgcS1zZWxlY3QgcS1maWVsZC0tYXV0by1oZWlnaHQgcS1zZWxlY3QtLXdpdGgke3Byb3BzLnVzZUlucHV0ID8gJycgOiAnb3V0J30taW5wdXRgICtcbiAgICAgICAgICBgIHEtc2VsZWN0LS13aXRoJHtwcm9wcy51c2VDaGlwcyA/ICcnIDogJ291dCd9LWNoaXBzYCArXG4gICAgICAgICAgYCBxLXNlbGVjdC0tJHtwcm9wcy5tdWx0aXBsZSA/ICdtdWx0aXBsZScgOiAnc2luZ2xlJ31gXG4gICAgICApLFxuXG4gICAgICBpbnB1dFJlZixcbiAgICAgIHRhcmdldFJlZixcbiAgICAgIGhhc1ZhbHVlLFxuICAgICAgc2hvd1BvcHVwLFxuXG4gICAgICBmbG9hdGluZ0xhYmVsOiBjb21wdXRlZChcbiAgICAgICAgKCkgPT5cbiAgICAgICAgICAoIXByb3BzLmhpZGVTZWxlY3RlZCAmJiBoYXNWYWx1ZS52YWx1ZSkgfHxcbiAgICAgICAgICB0eXBlb2YgaW5wdXRWYWx1ZS52YWx1ZSA9PT0gJ251bWJlcicgfHxcbiAgICAgICAgICBpbnB1dFZhbHVlLnZhbHVlLmxlbmd0aCAhPT0gMCB8fFxuICAgICAgICAgIGZpZWxkVmFsdWVJc0ZpbGxlZChwcm9wcy5kaXNwbGF5VmFsdWUpXG4gICAgICApLFxuXG4gICAgICBnZXRDb250cm9sQ2hpbGQ6ICgpID0+IHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIHN0YXRlLmVkaXRhYmxlLnZhbHVlICYmXG4gICAgICAgICAgKGRpYWxvZy52YWx1ZSB8fCAvLyBkaWFsb2cgYWx3YXlzIGhhcyBtZW51IGRpc3BsYXllZCwgc28gbmVlZCB0byByZW5kZXIgaXRcbiAgICAgICAgICAgICFub09wdGlvbnMudmFsdWUgfHxcbiAgICAgICAgICAgIGhhc05vT3B0aW9uRGlzcGxheSgpKVxuICAgICAgICApIHtcbiAgICAgICAgICByZXR1cm4gaGFzRGlhbG9nID8gZ2V0RGlhbG9nKCkgOiBnZXRNZW51KClcbiAgICAgICAgfSBlbHNlIGlmIChzdGF0ZS5oYXNQb3B1cE9wZW4pIHtcbiAgICAgICAgICAvLyBleHBsaWNpdGx5IHNldCBpdCBvdGhlcndpc2UgVEFCIHdpbGwgbm90IGJsdXIgY29tcG9uZW50XG4gICAgICAgICAgc3RhdGUuaGFzUG9wdXBPcGVuID0gZmFsc2VcbiAgICAgICAgfVxuICAgICAgfSxcblxuICAgICAgY29udHJvbEV2ZW50czoge1xuICAgICAgICBvbkZvY3VzaW4oZSkge1xuICAgICAgICAgIC8vIGEgcmVhbCBmb2N1cyB1cGdyYWRlcyBhIGhvdmVyLXNob3duIHBvcHVwIHRvIGEgcmVndWxhclxuICAgICAgICAgIC8vIGZvY3VzZWQgb3BlbjogZnJvbSBoZXJlIG9uIGl0IGNsb3NlcyBsaWtlIGFueSBvdGhlciAoYmx1cixcbiAgICAgICAgICAvLyBFU0MsIHNlbGVjdGlvbiksIG5vdCBieSB0aGUgcG9pbnRlciBsZWF2aW5nXG4gICAgICAgICAgY2xlYXJIb3ZlclRpbWVyKClcbiAgICAgICAgICBob3ZlclNob3duID0gZmFsc2VcbiAgICAgICAgICBzdGF0ZS5vbkNvbnRyb2xGb2N1c2luKGUpXG4gICAgICAgIH0sXG4gICAgICAgIG9uRm9jdXNvdXQoZSkge1xuICAgICAgICAgIHN0YXRlLm9uQ29udHJvbEZvY3Vzb3V0KGUsICgpID0+IHtcbiAgICAgICAgICAgIHJlc2V0SW5wdXRWYWx1ZSgpXG4gICAgICAgICAgICBjbG9zZU1lbnUoZSlcbiAgICAgICAgICB9KVxuICAgICAgICB9LFxuICAgICAgICBvbkNsaWNrKGUpIHtcbiAgICAgICAgICAvLyBsYWJlbCBmcm9tIFFGaWVsZCB3aWxsIHByb3BhZ2F0ZSBjbGljayBvbiB0aGUgaW5wdXRcbiAgICAgICAgICBwcmV2ZW50KGUpXG5cbiAgICAgICAgICBpZiAoIWhhc0RpYWxvZyAmJiBtZW51LnZhbHVlKSB7XG4gICAgICAgICAgICAvLyBvbiByZWFsIGhhcmR3YXJlIHRoZSBwb2ludGVyIHJlYWNoZXMgdGhlIGNvbnRyb2wgYmVmb3JlIGFueVxuICAgICAgICAgICAgLy8gY2xpY2sgY2FuLCBzbyB3aXRoIFwiaG92ZXJcIiBvbiwgdGhlIG1lbnUgaXMgc3RpbGwgYW5pbWF0aW5nXG4gICAgICAgICAgICAvLyBpbiB3aGVuIGEgbW92ZS1hbmQtY2xpY2sgZ2VzdHVyZSdzIGNsaWNrIGxhbmRzOyB0aGF0IGNsaWNrXG4gICAgICAgICAgICAvLyBtdXN0IG5vdCBkaXNtaXNzIHdoYXQgdGhlIHZlcnkgc2FtZSBnZXN0dXJlIGp1c3Qgb3BlbmVkOlxuICAgICAgICAgICAgLy8gaXQgdXBncmFkZXMgdGhlIHNob3cgdG8gYSBmb2N1c2VkIG9wZW4gaW5zdGVhZFxuICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICBob3ZlclNob3duICYmXG4gICAgICAgICAgICAgIERhdGUubm93KCkgLSBob3ZlclNob3duQXQgPFxuICAgICAgICAgICAgICAgIChwcm9wcy50cmFuc2l0aW9uRHVyYXRpb24gIT09IHZvaWQgMFxuICAgICAgICAgICAgICAgICAgPyBOdW1iZXIocHJvcHMudHJhbnNpdGlvbkR1cmF0aW9uKVxuICAgICAgICAgICAgICAgICAgOiAzMDApXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgaG92ZXJTaG93biA9IGZhbHNlXG4gICAgICAgICAgICAgIHN0YXRlLmZvY3VzKClcbiAgICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNsb3NlTWVudShlKVxuICAgICAgICAgICAgdGFyZ2V0UmVmLnZhbHVlPy5mb2N1cygpXG4gICAgICAgICAgICByZXR1cm5cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzaG93UG9wdXAoZSlcbiAgICAgICAgfSxcbiAgICAgICAgb25Qb2ludGVyZW50ZXI6IGhvdmVyU2hvdyxcbiAgICAgICAgb25Qb2ludGVybGVhdmU6IGhvdmVySGlkZVxuICAgICAgfSxcblxuICAgICAgZ2V0Q29udHJvbDogZnJvbURpYWxvZyA9PiB7XG4gICAgICAgIGNvbnN0IGNoaWxkID0gZ2V0U2VsZWN0aW9uKClcbiAgICAgICAgY29uc3QgaXNUYXJnZXQgPSBmcm9tRGlhbG9nID09PSB0cnVlIHx8ICFkaWFsb2cudmFsdWUgfHwgIWhhc0RpYWxvZ1xuXG4gICAgICAgIGlmIChwcm9wcy51c2VJbnB1dCkge1xuICAgICAgICAgIGNoaWxkLnB1c2goZ2V0SW5wdXQoZnJvbURpYWxvZywgaXNUYXJnZXQpKVxuICAgICAgICB9XG4gICAgICAgIC8vIHRoZXJlIGNhbiBiZSBvbmx5IG9uZSAod2hlbiBkaWFsb2cgaXMgb3BlbmVkIHRoZSBjb250cm9sIGluIGRpYWxvZyBzaG91bGQgYmUgdGFyZ2V0KVxuICAgICAgICAvLyByZW5kZXJlZCB3aGF0ZXZlciB0aGUgc3RhdGUsIG1hdGNoaW5nIHRoZSB1c2UtaW5wdXQgYnJhbmNoIGFib3ZlOiBhXG4gICAgICAgIC8vIHJlYWRvbmx5IGNvbnRyb2wgc3RheXMgZm9jdXNhYmxlIGFuZCBhIGRpc2FibGVkIG9uZSBpcyBzdGlsbCBleHBvc2VkXG4gICAgICAgIC8vIChhbm5vdW5jZWQgYXMgdW5hdmFpbGFibGUsIG91dCBvZiB0aGUgdGFiIG9yZGVyIHRocm91Z2ggdGhlIG5hdGl2ZVxuICAgICAgICAvLyBhdHRyaWJ1dGUpLCBhbmQgZWl0aGVyIHdheSB0aGlzIGlzIHRoZSBlbGVtZW50IHRoYXQgb3ducyB0aGUgaWQgdGhlXG4gICAgICAgIC8vIFFGaWVsZCBsYWJlbCdzIFwiZm9yXCIgcG9pbnRzIGF0LiBOZWl0aGVyIGJlY29tZXMgYSBwb3B1cCB0cmlnZ2VyIC1cbiAgICAgICAgLy8gc2hvd1BvcHVwKCkgYW5kIG9uVGFyZ2V0S2V5ZG93bigpIGJvdGggYmFpbCB3aGVuIHRoZSBmaWVsZCBpcyBub3RcbiAgICAgICAgLy8gZWRpdGFibGUsIGFuZCBnZXRDb250cm9sQ2hpbGQoKSByZW5kZXJzIG5vIG1lbnUvZGlhbG9nXG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGF0dHJzID0gaXNUYXJnZXRcbiAgICAgICAgICAgID8geyAuLi5jb21ib2JveEF0dHJzLnZhbHVlLCAuLi5zdGF0ZS5zcGxpdEF0dHJzLmF0dHJpYnV0ZXMudmFsdWUgfVxuICAgICAgICAgICAgOiB2b2lkIDBcblxuICAgICAgICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICAgICAgICByZWY6IGlzVGFyZ2V0ID8gdGFyZ2V0UmVmIDogdm9pZCAwLFxuICAgICAgICAgICAga2V5OiAnZF90JyxcbiAgICAgICAgICAgIGNsYXNzOiAncS1zZWxlY3RfX2ZvY3VzLXRhcmdldCcsXG4gICAgICAgICAgICB2YWx1ZTogYXJpYUN1cnJlbnRWYWx1ZS52YWx1ZSxcbiAgICAgICAgICAgIHJlYWRvbmx5OiB0cnVlLFxuICAgICAgICAgICAgJ2RhdGEtYXV0b2ZvY3VzJzogZnJvbURpYWxvZyA9PT0gdHJ1ZSB8fCBwcm9wcy5hdXRvZm9jdXMgfHwgdm9pZCAwLFxuICAgICAgICAgICAgLi4uYXR0cnMsXG4gICAgICAgICAgICBkaXNhYmxlZDogcHJvcHMuZGlzYWJsZSxcbiAgICAgICAgICAgIGlkOiBpc1RhcmdldCA/IHN0YXRlLnRhcmdldFVpZC52YWx1ZSA6IHZvaWQgMCxcbiAgICAgICAgICAgIG9uS2V5ZG93bjogb25UYXJnZXRLZXlkb3duLFxuICAgICAgICAgICAgb25LZXl1cDogb25UYXJnZXRLZXl1cCxcbiAgICAgICAgICAgIG9uS2V5cHJlc3M6IG9uVGFyZ2V0S2V5cHJlc3NcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoaXNUYXJnZXQpIHtcbiAgICAgICAgICAgIE9iamVjdC5hc3NpZ24oZGF0YSwgc3RhdGUuZ2V0RXJyb3JBcmlhQXR0cnMoZGF0YSkpXG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY2hpbGQucHVzaChoKCdpbnB1dCcsIGRhdGEpKVxuXG4gICAgICAgICAgLy8gYnJvd3NlciBhdXRvZmlsbCBoYXMgbm90aGluZyB0byBmaWxsIG9uIGEgcmVhZG9ubHkgZmllbGQsIGFuZCB0aGVcbiAgICAgICAgICAvLyBoYW5kbGVyIGJlaGluZCBpdCB3cml0ZXMgdGhlIG1vZGVsIChjbGVhcmluZyBpdCBvbiBhbiBlbXB0eSB2YWx1ZSlcbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICBpc1RhcmdldCAmJlxuICAgICAgICAgICAgc3RhdGUuZWRpdGFibGUudmFsdWUgJiZcbiAgICAgICAgICAgIHR5cGVvZiBwcm9wcy5hdXRvY29tcGxldGUgPT09ICdzdHJpbmcnICYmXG4gICAgICAgICAgICBwcm9wcy5hdXRvY29tcGxldGUubGVuZ3RoICE9PSAwXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBjaGlsZC5wdXNoKFxuICAgICAgICAgICAgICBoKCdpbnB1dCcsIHtcbiAgICAgICAgICAgICAgICBjbGFzczogJ3Etc2VsZWN0X19hdXRvY29tcGxldGUtaW5wdXQnLFxuICAgICAgICAgICAgICAgIGF1dG9jb21wbGV0ZTogcHJvcHMuYXV0b2NvbXBsZXRlLFxuICAgICAgICAgICAgICAgIHRhYmluZGV4OiAtMSxcbiAgICAgICAgICAgICAgICBvbktleXVwOiBvblRhcmdldEF1dG9jb21wbGV0ZVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghcHJvcHMuZGlzYWJsZSkge1xuICAgICAgICAgIGNvbnN0IG5hbWUgPSBuYW1lUHJvcCgpXG4gICAgICAgICAgaWYgKG5hbWUgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgY29uc3Qgb3B0cyA9IGlubmVyT3B0aW9uc1ZhbHVlLnZhbHVlLm1hcCh2YWx1ZSA9PlxuICAgICAgICAgICAgICBoKCdvcHRpb24nLCB7IHZhbHVlLCBzZWxlY3RlZDogdHJ1ZSB9KVxuICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICBjaGlsZC5wdXNoKFxuICAgICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAgICdzZWxlY3QnLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiAnaGlkZGVuJyxcbiAgICAgICAgICAgICAgICAgIG5hbWUsXG4gICAgICAgICAgICAgICAgICBtdWx0aXBsZTogcHJvcHMubXVsdGlwbGVcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIG9wdHNcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBoKFxuICAgICAgICAgICdkaXYnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGNsYXNzOiAncS1maWVsZF9fbmF0aXZlIHJvdyBpdGVtcy1jZW50ZXInLFxuICAgICAgICAgICAgLi4uc3RhdGUuc3BsaXRBdHRycy5saXN0ZW5lcnMudmFsdWVcbiAgICAgICAgICB9LFxuICAgICAgICAgIGNoaWxkXG4gICAgICAgIClcbiAgICAgIH0sXG5cbiAgICAgIC8vIHRoZSBkZWZhdWx0IGxvYWRpbmcgc3Bpbm5lciBzd2FwcyBpbiBmb3IgdGhlIGRyb3Bkb3duIGljb24gYXQgYVxuICAgICAgLy8gY29uc3RhbnQgd2lkdGg7IHdpdGggdGhlIGljb24gaGlkZGVuIHRoZXJlIGlzIG5vdGhpbmcgdG8gc3dhcFxuICAgICAgLy8gd2l0aCwgc28gdGhlIHNwaW5uZXIgd291bGQgbWFrZSB0aGUgZmllbGQgd2lkdGgganVtcCAoIzE3Mzc1KVxuICAgICAgc2hvdWxkSGlkZUxvYWRpbmdJbmRpY2F0b3I6ICgpID0+IHByb3BzLmhpZGVEcm9wZG93bkljb24gPT09IHRydWUsXG5cbiAgICAgIGdldElubmVyQXBwZW5kOiAoKSA9PlxuICAgICAgICAhcHJvcHMubG9hZGluZyAmJlxuICAgICAgICAhaW5uZXJMb2FkaW5nSW5kaWNhdG9yLnZhbHVlICYmXG4gICAgICAgICFwcm9wcy5oaWRlRHJvcGRvd25JY29uXG4gICAgICAgICAgPyBbXG4gICAgICAgICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICAgICAgICBjbGFzczpcbiAgICAgICAgICAgICAgICAgICdxLXNlbGVjdF9fZHJvcGRvd24taWNvbicgKyAobWVudS52YWx1ZSA/ICcgcm90YXRlLTE4MCcgOiAnJyksXG4gICAgICAgICAgICAgICAgbmFtZTogZHJvcGRvd25BcnJvd0ljb24udmFsdWVcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIF1cbiAgICAgICAgICA6IG51bGxcbiAgICB9KVxuXG4gICAgcmV0dXJuIHVzZUZpZWxkKHN0YXRlKVxuICB9XG59KVxuIl0sIm5hbWVzIjpbInNldE92ZXJmbG93QW5jaG9yIiwiZWwiXSwibWFwcGluZ3MiOiI7OztBQVFBLE1BQUEsU0FBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sY0FBYztBQUFBLEVBRWQsT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBRUgsS0FBSztBQUFBLE1BQ0gsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ2Y7QUFBQSxFQUNBO0FBQUEsRUFFRSxPQUFPO0FBQUEsRUFFUCxRQUFRO0FBQ04sV0FBTyxTQUFTLGNBQWMsRUFBRSxTQUFTLEtBQUksQ0FBRSxDQUFDO0FBQUEsRUFDbEQ7QUFDRixDQUFDO0FDUkQsTUFBTSxnQkFBZ0I7QUFFdEIsTUFBTSxnQkFBZ0I7QUFBQSxFQUNwQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0Y7QUFFQSxNQUFNLGNBQWMsTUFBTSxVQUFVO0FBRXBDLE1BQU0sb0JBRUosT0FBTyxpQkFBaUIsU0FBUyxJQUFJLEVBQUUsbUJBQW1CLFNBQ3RELE9BQ0EsU0FBU0EsbUJBQWtCLFdBQVcsT0FBTztBQUMzQyxNQUFJLGNBQWMsS0FBTTtBQUV4QixNQUFJLFVBQVUsNkJBQTZCLFFBQVE7QUFDakQseUJBQXFCLFVBQVUsd0JBQXdCO0FBQUEsRUFDekQ7QUFFQSxZQUFVLDJCQUEyQixzQkFBc0IsTUFBTTtBQUMvRCxRQUFJLGNBQWMsS0FBTTtBQUV4QixjQUFVLDJCQUEyQjtBQUNyQyxVQUFNLFdBQVcsVUFBVSxZQUFZLENBQUE7QUFFdkMsZ0JBQ0csS0FBSyxVQUFVLENBQUFDLFFBQU1BLElBQUcsV0FBV0EsSUFBRyxRQUFRLGNBQWMsTUFBTSxFQUNsRSxRQUFRLENBQUFBLFFBQU07QUFDYixhQUFPQSxJQUFHLFFBQVE7QUFBQSxJQUNwQixDQUFDO0FBRUgsVUFBTSxLQUFLLFNBQVMsS0FBSztBQUV6QixRQUFJLElBQUksU0FBUztBQUNmLFNBQUcsUUFBUSxZQUFZO0FBQUEsSUFDekI7QUFBQSxFQUNGLENBQUM7QUFDSDtBQUVOLFNBQVMsTUFBTSxLQUFLLE1BQU07QUFDeEIsU0FBTyxNQUFNO0FBQ2Y7QUFFQSxTQUFTLGlCQUNQLFFBQ0EsT0FDQSxXQUNBLFVBQ0EsWUFDQSxLQUNBLGFBQ0EsV0FDQTtBQUNBLFFBQU0sYUFDRixXQUFXLFNBQ1AsU0FBUyxvQkFBb0IsU0FBUyxrQkFDdEMsUUFDTixlQUFlLGFBQWEsVUFBVSxVQUN0QyxVQUFVO0FBQUEsSUFDUixhQUFhO0FBQUEsSUFDYixnQkFBZ0IsQ0FBQyxjQUFjO0FBQUEsSUFDL0IsZUFBZTtBQUFBLElBQ2YsYUFBYSxDQUFDO0FBQUEsSUFDZCxXQUFXLENBQUM7QUFBQSxFQUFBO0FBR2hCLE1BQUksWUFBWTtBQUNkLFFBQUksV0FBVyxRQUFRO0FBQ3JCLGNBQVEsY0FBYyxPQUFPO0FBQzdCLGNBQVEsa0JBQWtCLFNBQVMsZ0JBQWdCO0FBQUEsSUFDckQsT0FBTztBQUNMLGNBQVEsY0FBYyxXQUFXO0FBQ2pDLGNBQVEsa0JBQWtCLFdBQVc7QUFBQSxJQUN2QztBQUNBLFlBQVEsZ0JBQWdCLFdBQVc7QUFFbkMsUUFBSSxLQUFLO0FBQ1AsY0FBUSxjQUFjLENBQUMsUUFBUTtBQUFBLElBQ2pDO0FBQUEsRUFDRixPQUFPO0FBQ0wsUUFBSSxXQUFXLFFBQVE7QUFDckIsY0FBUSxjQUFjLE9BQU87QUFDN0IsY0FBUSxrQkFBa0IsU0FBUyxnQkFBZ0I7QUFBQSxJQUNyRCxPQUFPO0FBQ0wsY0FBUSxjQUFjLFdBQVc7QUFDakMsY0FBUSxrQkFBa0IsV0FBVztBQUFBLElBQ3ZDO0FBQ0EsWUFBUSxnQkFBZ0IsV0FBVztBQUFBLEVBQ3JDO0FBRUEsTUFBSSxjQUFjLE1BQU07QUFDdEIsYUFDTSxLQUFLLFVBQVUsd0JBQ25CLE9BQU8sTUFDUCxLQUFLLEdBQUcsd0JBQ1I7QUFDQSxVQUFJLENBQUMsR0FBRyxVQUFVLFNBQVMsd0JBQXdCLEdBQUc7QUFDcEQsZ0JBQVEsZUFBZSxHQUFHLHNCQUFBLEVBQXdCLFlBQVk7QUFBQSxNQUNoRTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsTUFBSSxhQUFhLE1BQU07QUFDckIsYUFDTSxLQUFLLFNBQVMsb0JBQ2xCLE9BQU8sTUFDUCxLQUFLLEdBQUcsb0JBQ1I7QUFDQSxVQUFJLENBQUMsR0FBRyxVQUFVLFNBQVMsd0JBQXdCLEdBQUc7QUFDcEQsZ0JBQVEsYUFBYSxHQUFHLHNCQUFBLEVBQXdCLFlBQVk7QUFBQSxNQUM5RDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsTUFBSSxVQUFVLFFBQVE7QUFDcEIsVUFBTSxhQUFhLFdBQVcsc0JBQUEsR0FDNUIsWUFBWSxNQUFNLHNCQUFBO0FBRXBCLFFBQUksWUFBWTtBQUNkLGNBQVEsZUFBZSxVQUFVLE9BQU8sV0FBVztBQUNuRCxjQUFRLGFBQWEsVUFBVTtBQUFBLElBQ2pDLE9BQU87QUFDTCxjQUFRLGVBQWUsVUFBVSxNQUFNLFdBQVc7QUFDbEQsY0FBUSxhQUFhLFVBQVU7QUFBQSxJQUNqQztBQUVBLFFBQUksV0FBVyxRQUFRO0FBQ3JCLGNBQVEsZUFBZSxRQUFRO0FBQUEsSUFDakM7QUFDQSxZQUFRLGFBQWEsUUFBUSxnQkFBZ0IsUUFBUTtBQUFBLEVBQ3ZEO0FBRUEsU0FBTztBQUNUO0FBRUEsU0FBUyxVQUFVLFFBQVEsUUFBUSxZQUFZLEtBQUs7QUFDbEQsTUFBSSxXQUFXLE9BQU87QUFDcEIsY0FBVSxXQUFXLFNBQVMsU0FBUyxPQUFPLFFBQzVDLGFBQWEsZ0JBQWdCLGNBQy9CO0FBQUEsRUFDRjtBQUVBLE1BQUksV0FBVyxRQUFRO0FBQ3JCLFFBQUksTUFBTTtBQUVWLFFBQUksWUFBWTtBQUNkLFVBQUksS0FBSztBQUNQLGlCQUFTLENBQUM7QUFBQSxNQUNaO0FBQ0EsYUFBTztBQUNQLFlBQU0sT0FBTztBQUFBLElBQ2YsT0FBTztBQUNMLGFBQU8sT0FBTztBQUNkLFlBQU07QUFBQSxJQUNSO0FBTUEsV0FBTyxTQUFTLEVBQUUsTUFBTSxLQUFLLFVBQVUsV0FBVztBQUFBLEVBQ3BELFdBQVcsWUFBWTtBQUNyQixRQUFJLEtBQUs7QUFDUCxlQUFTLENBQUM7QUFBQSxJQUNaO0FBRUEsV0FBTyxTQUFTLEVBQUUsTUFBTSxRQUFRLFVBQVUsV0FBVztBQUFBLEVBQ3ZELE9BQU87QUFDTCxXQUFPLFNBQVMsRUFBRSxLQUFLLFFBQVEsVUFBVSxXQUFXO0FBQUEsRUFDdEQ7QUFDRjtBQUVBLFNBQVMsUUFBUSxTQUFTLE1BQU0sTUFBTSxJQUFJO0FBQ3hDLE1BQUksUUFBUSxJQUFJO0FBQ2QsV0FBTztBQUFBLEVBQ1Q7QUFFQSxRQUFNLFNBQVMsS0FBSyxRQUNsQixVQUFVLEtBQUssTUFBTSxPQUFPLGFBQWEsR0FDekMsUUFBUSxLQUFLLE9BQU8sS0FBSyxLQUFLLGFBQWEsSUFBSTtBQUVqRCxNQUFJLFFBQVE7QUFFWixXQUFTLElBQUksU0FBUyxJQUFJLE9BQU8sS0FBSztBQUNwQyxhQUFTLFFBQVEsQ0FBQztBQUFBLEVBQ3BCO0FBRUEsTUFBSSxPQUFPLGtCQUFrQixHQUFHO0FBQzlCLGFBQVMsSUFBSSxVQUFVLGVBQWUsSUFBSSxNQUFNLEtBQUs7QUFDbkQsZUFBUyxLQUFLLENBQUM7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7QUFFQSxNQUFJLEtBQUssa0JBQWtCLEtBQUssT0FBTyxRQUFRO0FBQzdDLFVBQU0sTUFBTSxLQUFLLElBQUksUUFBUSxlQUFlLE1BQU07QUFDbEQsYUFBUyxJQUFJLElBQUksSUFBSSxLQUFLLEtBQUs7QUFDN0IsZUFBUyxLQUFLLENBQUM7QUFBQSxJQUNqQjtBQUFBLEVBQ0Y7QUFFQSxTQUFPO0FBQ1Q7QUFFQSxNQUFNLHdCQUF3QjtBQUFBLEVBQzVCLHdCQUF3QjtBQUFBLElBQ3RCLE1BQU0sQ0FBQyxRQUFRLE1BQU07QUFBQSxJQUNyQixTQUFTO0FBQUEsRUFBQTtBQUFBLEVBR1gsK0JBQStCO0FBQUEsSUFDN0IsTUFBTSxDQUFDLFFBQVEsTUFBTTtBQUFBLElBQ3JCLFNBQVM7QUFBQSxFQUFBO0FBQUEsRUFHWCw4QkFBOEI7QUFBQSxJQUM1QixNQUFNLENBQUMsUUFBUSxNQUFNO0FBQUEsSUFDckIsU0FBUztBQUFBLEVBQUE7QUFBQSxFQUdYLHVCQUF1QjtBQUFBLElBQ3JCLE1BQU0sQ0FBQyxRQUFRLE1BQU07QUFBQSxJQUNyQixTQUFTO0FBQUEsRUFBQTtBQUFBLEVBR1gsOEJBQThCO0FBQUEsSUFDNUIsTUFBTSxDQUFDLFFBQVEsTUFBTTtBQUFBLElBQ3JCLFNBQVM7QUFBQSxFQUFBO0FBQUEsRUFHWCw0QkFBNEI7QUFBQSxJQUMxQixNQUFNLENBQUMsUUFBUSxNQUFNO0FBQUEsSUFDckIsU0FBUztBQUFBLEVBQUE7QUFBQSxFQUdYLGNBQWMsQ0FBQyxRQUFRLE1BQU07QUFDL0I7QUFFTyxNQUFNLDRCQUE0QixPQUFPLEtBQUsscUJBQXFCO0FBRW5FLE1BQU0sd0JBQXdCO0FBQUEsRUFDbkMseUJBQXlCO0FBQUEsRUFDekIsaUJBQWlCO0FBQUEsRUFDakIsR0FBRztBQUNMO0FBRU8sU0FBUyxpQkFBaUI7QUFBQSxFQUMvQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBO0FBQ0YsR0FBRztBQUNELFFBQU0sS0FBSyxtQkFBQTtBQUVYLFFBQU0sRUFBRSxPQUFPLE1BQU0sTUFBQSxJQUFVO0FBQy9CLFFBQU0sS0FBSyxVQUFBO0FBRVgsTUFBSSxpQkFDRixhQUNBLHFCQUNBLHdCQUF3QixDQUFBLEdBQ3hCO0FBRUYsUUFBTSw2QkFBNkIsSUFBSSxDQUFDO0FBQ3hDLFFBQU0sNEJBQTRCLElBQUksQ0FBQztBQUN2QyxRQUFNLGlDQUFpQyxJQUFJLEVBQUU7QUFFN0MsUUFBTSxZQUFZLFdBQVcsSUFBSTtBQUNqQyxRQUFNLFdBQVcsV0FBVyxJQUFJO0FBQ2hDLFFBQU0sYUFBYSxXQUFXLElBQUk7QUFFbEMsUUFBTSwwQkFBMEIsSUFBSSxFQUFFLE1BQU0sR0FBRyxJQUFJLEdBQUc7QUFFdEQsUUFBTSxjQUFjO0FBQUEsSUFBUyxNQUMzQixNQUFNLGlCQUFpQixTQUFTLE1BQU0sZUFBZTtBQUFBLEVBQUE7QUFHdkQsTUFBSSxrQ0FBa0MsUUFBUTtBQUM1QyxvQ0FBZ0MsU0FBUyxNQUFNLE1BQU0scUJBQXFCO0FBQUEsRUFDNUU7QUFFQSxRQUFNLGFBQWE7QUFBQSxJQUNqQixNQUNFLDhCQUE4QixRQUFRLE1BQU0sTUFBTTtBQUFBLEVBQUE7QUFHdEQsUUFBTSxtQkFBbUI7QUFBQSxJQUN2QixNQUNFLFdBQVcsUUFDWCxNQUNBLE1BQU0sZ0NBQ04sTUFDQSxNQUFNO0FBQUEsRUFBQTtBQUdWLFFBQU0sa0JBQWtCLE1BQU07QUFDNUIseUJBQUE7QUFBQSxFQUNGLENBQUM7QUFDRCxRQUFNLFlBQVksS0FBSztBQUV2QixXQUFTLFFBQVE7QUFDZiw0QkFBd0IsYUFBYSxJQUFJO0FBQUEsRUFDM0M7QUFFQSxXQUFTLFFBQVEsU0FBUztBQUN4Qiw0QkFBd0IsWUFBWSxTQUFTLGNBQWMsT0FBTztBQUFBLEVBQ3BFO0FBRUEsV0FBUyxTQUFTLFNBQVMsTUFBTTtBQUMvQixVQUFNLFdBQVcsdUJBQUE7QUFFakIsUUFBSSxhQUFhLFVBQVUsYUFBYSxRQUFRLFNBQVMsYUFBYSxHQUFHO0FBQ3ZFO0FBQUEsSUFDRjtBQU9BLHVCQUFtQixPQUFBO0FBRW5CLFVBQU0sZ0JBQWdCO0FBQUEsTUFDcEI7QUFBQSxNQUNBLG1CQUFBO0FBQUEsTUFDQSxVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxNQUFNO0FBQUEsTUFDTixHQUFHLEtBQUs7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxJQUFBO0FBR1IsUUFBSSx3QkFBd0IsY0FBYyxnQkFBZ0I7QUFDeEQsMkJBQXFCLGNBQWMsY0FBYztBQUFBLElBQ25EO0FBRUE7QUFBQSxNQUNFO0FBQUEsTUFDQTtBQUFBLE1BQ0EsS0FBSztBQUFBLFFBQ0gsb0JBQW9CLFFBQVE7QUFBQSxRQUM1QixLQUFLLElBQUksR0FBRyxPQUFPLFNBQVMsU0FBUyxFQUFFLEtBQUssQ0FBQztBQUFBLE1BQUE7QUFBQSxNQUUvQztBQUFBLE1BQ0EsY0FBYyxTQUFTLElBQUksSUFDdkIsT0FDQSxnQkFBZ0IsTUFBTSxVQUFVLGNBQzlCLFFBQ0E7QUFBQSxJQUFBO0FBQUEsRUFFVjtBQUVBLFdBQVMsMEJBQTBCO0FBQ2pDLFVBQU0sV0FBVyx1QkFBQTtBQUVqQixRQUFJLGFBQWEsVUFBVSxhQUFhLFFBQVEsU0FBUyxhQUFhLEdBQUc7QUFDdkU7QUFBQSxJQUNGO0FBRUEsVUFBTSxnQkFBZ0I7QUFBQSxNQUNsQjtBQUFBLE1BQ0EsbUJBQUE7QUFBQSxNQUNBLFVBQVU7QUFBQSxNQUNWLFNBQVM7QUFBQSxNQUNULE1BQU07QUFBQSxNQUNOLEdBQUcsS0FBSztBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLElBQUEsR0FFUixnQkFBZ0Isb0JBQW9CLFFBQVEsR0FDNUMsZ0JBQ0UsY0FBYyxnQkFDZCxjQUFjLGNBQ2QsY0FBYyxZQUNkLDBCQUEwQjtBQUU5QixRQUFJLG9CQUFvQixjQUFjLFlBQWE7QUFFbkQsUUFBSSxjQUFjLGlCQUFpQixHQUFHO0FBQ3BDLGlDQUEyQixVQUFVLGVBQWUsR0FBRyxDQUFDO0FBQ3hEO0FBQUEsSUFDRjtBQUVBLFFBQUksd0JBQXdCLGNBQWMsZ0JBQWdCO0FBQ3hELDJCQUFxQixjQUFjLGNBQWM7QUFBQSxJQUNuRDtBQUVBLDZCQUF5Qix3QkFBd0IsTUFBTSxJQUFJO0FBRTNELFVBQU0saUJBQWlCLEtBQUs7QUFBQSxNQUMxQixjQUFjLGdCQUNaLEtBQUssSUFBSSxjQUFjLGdCQUFnQixjQUFjLFNBQVMsSUFDOUQsS0FBSztBQUFBLFFBQ0gsbUJBQW1CLGFBQWE7QUFBQSxRQUNoQyxjQUFjLGlCQUFpQjtBQUFBLE1BQUE7QUFBQSxJQUNqQztBQUdKLFFBQ0UsaUJBQWlCLEtBQ2pCLEtBQUssS0FBSyxjQUFjLFdBQVcsS0FBSyxnQkFDeEM7QUFDQTtBQUFBLFFBQ0U7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0EsY0FBYyxnQkFDWixjQUFjLFlBQ2Qsc0JBQXNCLE9BQU8sT0FBTyxDQUFDO0FBQUEsTUFBQTtBQUd6QztBQUFBLElBQ0Y7QUFFQSxRQUFJLFVBQVUsR0FDWixhQUFhLGNBQWMsY0FBYyxjQUFjLGFBQ3ZELFNBQVM7QUFFWCxRQUNFLGNBQWMsaUJBQ2QsYUFBYSxjQUFjLGtCQUN6QiwyQkFBMkIsT0FDN0I7QUFDQSxvQkFBYywyQkFBMkI7QUFDekMsZ0JBQVUsd0JBQXdCLE1BQU07QUFDeEMsZUFBUztBQUFBLElBQ1gsT0FBTztBQUNMLGVBQ00sSUFBSSxHQUNSLGNBQWMsc0JBQXNCLENBQUMsS0FBSyxVQUFVLGVBQ3BELEtBQ0E7QUFDQSxzQkFBYyxzQkFBc0IsQ0FBQztBQUNyQyxtQkFBVztBQUFBLE1BQ2I7QUFBQSxJQUNGO0FBRUEsV0FBTyxhQUFhLEtBQUssVUFBVSxlQUFlO0FBQ2hELG9CQUFjLG1CQUFtQixPQUFPO0FBQ3hDLFVBQUksYUFBYSxDQUFDLGNBQWMsZ0JBQWdCO0FBQzlDO0FBQ0EsaUJBQVM7QUFBQSxNQUNYLE9BQU87QUFDTCxpQkFBUyxtQkFBbUIsT0FBTyxJQUFJO0FBQUEsTUFDekM7QUFBQSxJQUNGO0FBRUEsK0JBQTJCLFVBQVUsZUFBZSxTQUFTLE1BQU07QUFBQSxFQUNyRTtBQUVBLFdBQVMsMkJBQ1AsVUFDQSxlQUNBLFNBQ0EsUUFDQSxPQUNBO0FBQ0EsVUFBTSxhQUFhLE9BQU8sVUFBVSxZQUFZLE1BQU0sU0FBUyxRQUFRO0FBQ3ZFLFVBQU0sV0FBVyxhQUFhLE1BQU0sUUFBUSxVQUFVLEVBQUUsSUFBSTtBQUM1RCxVQUFNLGFBQWEsYUFBYSxTQUFTLFdBQVc7QUFFcEQsUUFBSSxPQUFPLEtBQUs7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVLCtCQUErQixNQUFNLFVBQVU7QUFBQSxJQUFBLEdBRTNELEtBQUssT0FBTywrQkFBK0IsTUFBTTtBQUVuRCxRQUFJLEtBQUssb0JBQW9CLE9BQU87QUFDbEMsV0FBSyxvQkFBb0I7QUFDekIsYUFBTyxLQUFLLElBQUksR0FBRyxLQUFLLCtCQUErQixNQUFNLEtBQUs7QUFBQSxJQUNwRTtBQUVBLHNCQUFrQixjQUFjO0FBRWhDLFVBQU0sZUFDSixTQUFTLHdCQUF3QixNQUFNLFFBQ3ZDLE9BQU8sd0JBQXdCLE1BQU07QUFFdkMsUUFBSSxDQUFDLGdCQUFnQixhQUFhLFFBQVE7QUFDeEMsaUJBQVcsT0FBTztBQUNsQjtBQUFBLElBQ0Y7QUFFQSxVQUFNLEVBQUUsa0JBQWtCO0FBQzFCLFVBQU0sWUFBWSxXQUFXO0FBQzdCLFFBQ0UsZ0JBQ0EsY0FBYyxRQUNkLGNBQWMsaUJBQ2QsVUFBVSxTQUFTLGFBQWEsR0FDaEM7QUFDQSxnQkFBVSxpQkFBaUIsWUFBWSxlQUFlO0FBRXRELGlCQUFXLE1BQU07QUFDZixtQkFBVyxvQkFBb0IsWUFBWSxlQUFlO0FBQUEsTUFDNUQsR0FBRyxDQUFDO0FBQUEsSUFDTjtBQUVBLHNCQUFrQixXQUFXLFVBQVUsSUFBSTtBQUUzQyxVQUFNLGFBQ0osYUFBYSxTQUNULG1CQUFtQixNQUFNLE1BQU0sT0FBTyxFQUFFLE9BQU8sT0FBTyxDQUFDLElBQ3ZEO0FBRU4sUUFBSSxjQUFjO0FBS2hCLFlBQU0sU0FDSixNQUFNLHdCQUF3QixNQUFNLFFBQ3BDLFFBQVEsd0JBQXdCLE1BQU0sS0FDbEMsd0JBQXdCLE1BQU0sS0FDOUI7QUFFTiw4QkFBd0IsUUFBUSxFQUFFLE1BQU0sSUFBSSxPQUFBO0FBQzVDLGlDQUEyQixRQUFRO0FBQUEsUUFDakM7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUFBO0FBRUYsZ0NBQTBCLFFBQVE7QUFBQSxRQUNoQztBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQSxvQkFBb0I7QUFBQSxNQUFBO0FBR3RCLDRCQUFzQixNQUFNO0FBQzFCLFlBQ0Usd0JBQXdCLE1BQU0sT0FBTyxNQUNyQyxvQkFBb0IsY0FBYyxhQUNsQztBQUNBLGtDQUF3QixRQUFRO0FBQUEsWUFDOUIsTUFBTSx3QkFBd0IsTUFBTTtBQUFBLFlBQ3BDO0FBQUEsVUFBQTtBQUVGLG9DQUEwQixRQUFRO0FBQUEsWUFDaEM7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0Esb0JBQW9CO0FBQUEsVUFBQTtBQUFBLFFBRXhCO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLDBCQUFzQixNQUFNO0FBRzFCLFVBQUksb0JBQW9CLGNBQWMsWUFBYTtBQUVuRCxVQUFJLGNBQWM7QUFDaEIsaUNBQXlCLElBQUk7QUFBQSxNQUMvQjtBQUVBLFlBQU0sWUFBWSxtQkFDYixNQUFNLE1BQU0sT0FBTyxFQUNuQixPQUFPLE9BQU8sQ0FBQyxHQUNsQixXQUNFLFlBQ0EsY0FBYyxjQUNkLDJCQUEyQixPQUM3QixTQUFTLFdBQVcsbUJBQW1CLE9BQU87QUFFaEQsVUFBSSxpQkFBaUIsV0FBVztBQUVoQyxVQUFJLGFBQWEsUUFBUTtBQUN2QixjQUFNLFdBQVcsWUFBWTtBQUM3QixjQUFNLGNBQWMsY0FBYyxjQUFjO0FBRWhELHlCQUNFLENBQUMsY0FDRCxjQUFjLFlBQ2QsU0FBUyxjQUFjLGNBQWMsaUJBQ2pDLGNBQ0EsYUFBYSxRQUNYLFNBQVMsY0FBYyxpQkFDdkIsWUFDQyxhQUFhLFVBQ1YsSUFDQSxLQUFLO0FBQUEsV0FDRixjQUFjLGlCQUNiLG1CQUFtQixPQUFPLEtBQzFCO0FBQUEsUUFBQTtBQUFBLE1BRWxCO0FBRUEsd0JBQWtCO0FBRWxCO0FBQUEsUUFDRTtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU07QUFBQSxRQUNOLEdBQUcsS0FBSztBQUFBLE1BQUE7QUFHVixpQkFBVyxPQUFPO0FBQUEsSUFDcEIsQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLHlCQUF5QixNQUFNO0FBQ3RDLFVBQU0sWUFBWSxXQUFXO0FBRTdCLFFBQUksV0FBVztBQUNiLFlBQU0sV0FBVyxZQUFZO0FBQUEsUUFDekIsVUFBVTtBQUFBLFFBQ1YsUUFBTSxHQUFHLGFBQWEsQ0FBQyxHQUFHLFVBQVUsU0FBUyx3QkFBd0I7QUFBQSxNQUFBLEdBRXZFLGlCQUFpQixTQUFTLFFBTTFCLFNBQVMsTUFBTSwwQkFDWCxDQUFBLE9BQU0sR0FBRyx3QkFBd0IsUUFDakMsQ0FBQSxPQUFNLEdBQUcsd0JBQXdCO0FBRXZDLFVBQUksUUFBUSxNQUNWLE1BQ0E7QUFFRixlQUFTLElBQUksR0FBRyxJQUFJLGtCQUFpQjtBQUNuQyxlQUFPLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFDekI7QUFFQSxlQUNFLElBQUksa0JBQ0osU0FBUyxDQUFDLEVBQUUsVUFBVSxTQUFTLDZCQUE2QixHQUM1RDtBQUNBLGtCQUFRLE9BQU8sU0FBUyxDQUFDLENBQUM7QUFDMUI7QUFBQSxRQUNGO0FBRUEsZUFBTyxPQUFPLG1CQUFtQixLQUFLO0FBRXRDLFlBQUksU0FBUyxHQUFHO0FBQ2QsNkJBQW1CLEtBQUssS0FBSztBQUM3QixnQ0FBc0IsS0FBSyxNQUFNLFFBQVEsYUFBYSxDQUFDLEtBQUs7QUFBQSxRQUM5RDtBQUVBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0I7QUFHekIsZUFBVyxPQUFPLE1BQU0sRUFBRSxlQUFlLE1BQU07QUFBQSxFQUNqRDtBQUVBLFdBQVMsd0JBQXdCLFNBQVMsV0FBVztBQUNuRCxVQUFNLGNBQWMsT0FBTyw4QkFBOEIsS0FBSztBQUU5RCxRQUFJLGFBQWEsQ0FBQyxNQUFNLFFBQVEsa0JBQWtCLEdBQUc7QUFDbkQsMkJBQXFCLENBQUE7QUFBQSxJQUN2QjtBQUVBLFVBQU0sOEJBQThCLG1CQUFtQjtBQUV2RCx1QkFBbUIsU0FBUyxvQkFBb0I7QUFFaEQsYUFDTSxJQUFJLG9CQUFvQixRQUFRLEdBQ3BDLEtBQUssNkJBQ0wsS0FDQTtBQUNBLHlCQUFtQixDQUFDLElBQUk7QUFBQSxJQUMxQjtBQUVBLFVBQU0sT0FBTyxLQUFLLE9BQU8sb0JBQW9CLFFBQVEsS0FBSyxhQUFhO0FBQ3ZFLDRCQUF3QixDQUFBO0FBQ3hCLGFBQVMsSUFBSSxHQUFHLEtBQUssTUFBTSxLQUFLO0FBQzlCLFVBQUksT0FBTztBQUNYLFlBQU0sT0FBTyxLQUFLLEtBQUssSUFBSSxLQUFLLGVBQWUsb0JBQW9CLEtBQUs7QUFDeEUsZUFBUyxJQUFJLElBQUksZUFBZSxJQUFJLE1BQU0sS0FBSztBQUM3QyxnQkFBUSxtQkFBbUIsQ0FBQztBQUFBLE1BQzlCO0FBQ0EsNEJBQXNCLEtBQUssSUFBSTtBQUFBLElBQ2pDO0FBRUEsa0JBQWM7QUFDZCxzQkFBa0I7QUFFbEIsK0JBQTJCLFFBQVE7QUFBQSxNQUNqQztBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSx3QkFBd0IsTUFBTTtBQUFBLElBQUE7QUFFaEMsOEJBQTBCLFFBQVE7QUFBQSxNQUNoQztBQUFBLE1BQ0E7QUFBQSxNQUNBLHdCQUF3QixNQUFNO0FBQUEsTUFDOUIsb0JBQW9CO0FBQUEsSUFBQTtBQUd0QixRQUFJLFdBQVcsR0FBRztBQUNoQiwrQkFBeUIsd0JBQXdCLE1BQU0sSUFBSTtBQUMzRCxlQUFTLE1BQU07QUFDYixpQkFBUyxPQUFPO0FBQUEsTUFDbEIsQ0FBQztBQUFBLElBQ0gsT0FBTztBQUNMLHlCQUFBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxXQUFTLHFCQUFxQixnQkFBZ0I7QUFDNUMsUUFBSSxtQkFBbUIsVUFBVSxPQUFPLFdBQVcsYUFBYTtBQUM5RCxZQUFNLFdBQVcsdUJBQUE7QUFFakIsVUFBSSxhQUFhLFVBQVUsYUFBYSxRQUFRLFNBQVMsYUFBYSxHQUFHO0FBQ3ZFLHlCQUFpQjtBQUFBLFVBQ2Y7QUFBQSxVQUNBLG1CQUFBO0FBQUEsVUFDQSxVQUFVO0FBQUEsVUFDVixTQUFTO0FBQUEsVUFDVCxNQUFNO0FBQUEsVUFDTixHQUFHLEtBQUs7QUFBQSxVQUNSLE1BQU07QUFBQSxVQUNOLE1BQU07QUFBQSxRQUFBLEVBQ047QUFBQSxNQUNKO0FBQUEsSUFDRjtBQUVBLDBCQUFzQjtBQUV0QixVQUFNLGdDQUNKLE9BQU8sV0FBVyxNQUFNLDZCQUE2QixLQUFLO0FBQzVELFVBQU0sK0JBQ0osT0FBTyxXQUFXLE1BQU0sNEJBQTRCLEtBQUs7QUFDM0QsVUFBTSxhQUNKLElBQUksZ0NBQWdDO0FBQ3RDLFVBQU0sT0FDSixtQkFBbUIsVUFBVSxrQkFBa0IsSUFDM0MsSUFDQSxLQUFLLEtBQUssaUJBQWlCLDhCQUE4QixLQUFLO0FBRXBFLFVBQU0sV0FBVyxLQUFLO0FBQUEsTUFDcEI7QUFBQSxNQUNBO0FBQUEsTUFDQSxLQUFLO0FBQUEsU0FDRixNQUFNLHlCQUF5QixJQUFJLE1BQU0seUJBQXlCLE1BQ2pFO0FBQUEsTUFBQTtBQUFBLElBQ0o7QUFHRixtQ0FBK0IsUUFBUTtBQUFBLE1BQ3JDLE9BQU8sS0FBSyxLQUFLLFdBQVcsVUFBVTtBQUFBLE1BQ3RDLE9BQU8sS0FBSyxLQUFLLFdBQVcsNkJBQTZCO0FBQUEsTUFDekQsUUFBUSxLQUFLLEtBQUssWUFBWSxNQUFNLDhCQUE4QjtBQUFBLE1BQ2xFLEtBQUssS0FBSyxLQUFLLFlBQVksSUFBSSw4QkFBOEI7QUFBQSxNQUM3RDtBQUFBLElBQUE7QUFBQSxFQUVKO0FBRUEsV0FBUyxpQkFBaUIsS0FBSyxTQUFTLGNBQWM7QUFDcEQsVUFBTSxjQUFjLE1BQU0sMEJBQTBCLFVBQVU7QUFDOUQsVUFBTSxRQUFRO0FBQUEsTUFDWixDQUFDLDZCQUE2QixXQUFXLEdBQ3ZDLDhCQUE4QixRQUFRO0FBQUEsSUFBQTtBQUcxQyxXQUFPO0FBQUEsTUFDTCxRQUFRLFVBQ0o7QUFBQSxRQUNFO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsZUFBZTtBQUFBLFFBQUE7QUFBQSxRQUVqQjtBQUFBLFVBQ0UsRUFBRSxNQUFNO0FBQUEsWUFDTixFQUFFLE1BQU07QUFBQSxjQUNOLE9BQU87QUFBQSxnQkFDTCxDQUFDLFdBQVcsR0FBRyxHQUFHLDJCQUEyQixLQUFLO0FBQUEsZ0JBQ2xELEdBQUc7QUFBQSxjQUFBO0FBQUEsY0FFTCxTQUFTLFlBQVk7QUFBQSxZQUFBLENBQ3RCO0FBQUEsVUFBQSxDQUNGO0FBQUEsUUFBQTtBQUFBLE1BQ0gsSUFFRixFQUFFLEtBQUs7QUFBQSxRQUNMLE9BQU87QUFBQSxRQUNQLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFBQSxRQUNMLGVBQWU7QUFBQSxRQUNmLE9BQU87QUFBQSxVQUNMLENBQUMsV0FBVyxHQUFHLEdBQUcsMkJBQTJCLEtBQUs7QUFBQSxVQUNsRCxHQUFHO0FBQUEsUUFBQTtBQUFBLE1BQ0wsQ0FDRDtBQUFBLE1BRUw7QUFBQSxRQUNFO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsS0FBSztBQUFBLFVBQ0wsS0FBSztBQUFBLFVBQ0wsVUFBVTtBQUFBLFVBQ1YsR0FBRztBQUFBLFFBQUE7QUFBQSxRQUVMLFFBQVEsS0FBQTtBQUFBLE1BQUs7QUFBQSxNQUdmLFFBQVEsVUFDSjtBQUFBLFFBQ0U7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxLQUFLO0FBQUEsVUFDTCxLQUFLO0FBQUEsVUFDTCxlQUFlO0FBQUEsUUFBQTtBQUFBLFFBRWpCO0FBQUEsVUFDRSxFQUFFLE1BQU07QUFBQSxZQUNOLEVBQUUsTUFBTTtBQUFBLGNBQ04sT0FBTztBQUFBLGdCQUNMLENBQUMsV0FBVyxHQUFHLEdBQUcsMEJBQTBCLEtBQUs7QUFBQSxnQkFDakQsR0FBRztBQUFBLGNBQUE7QUFBQSxjQUVMLFNBQVMsWUFBWTtBQUFBLFlBQUEsQ0FDdEI7QUFBQSxVQUFBLENBQ0Y7QUFBQSxRQUFBO0FBQUEsTUFDSCxJQUVGLEVBQUUsS0FBSztBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsS0FBSztBQUFBLFFBQ0wsS0FBSztBQUFBLFFBQ0wsZUFBZTtBQUFBLFFBQ2YsT0FBTztBQUFBLFVBQ0wsQ0FBQyxXQUFXLEdBQUcsR0FBRywwQkFBMEIsS0FBSztBQUFBLFVBQ2pELEdBQUc7QUFBQSxRQUFBO0FBQUEsTUFDTCxDQUNEO0FBQUEsSUFBQTtBQUFBLEVBRVQ7QUFFQSxXQUFTLFdBQVcsT0FBTztBQUN6QixRQUFJLGdCQUFnQixPQUFPO0FBQ3pCLFVBQUksTUFBTSxvQkFBb0IsUUFBUTtBQUNwQyxhQUFLLGlCQUFpQjtBQUFBLFVBQ3BCO0FBQUEsVUFDQSxNQUFNLHdCQUF3QixNQUFNO0FBQUEsVUFDcEMsSUFBSSx3QkFBd0IsTUFBTSxLQUFLO0FBQUEsVUFDdkMsV0FBVyxRQUFRLGNBQWMsYUFBYTtBQUFBLFVBQzlDLEtBQUs7QUFBQSxRQUFBLENBQ047QUFBQSxNQUNIO0FBRUEsb0JBQWM7QUFBQSxJQUNoQjtBQUFBLEVBQ0Y7QUFFQSx1QkFBQTtBQVNBO0FBQ0UsVUFBTSxLQUFLLEtBQUs7QUFBQSxNQUNkLG9CQUFvQjtBQUFBLE1BQ3BCLCtCQUErQixNQUFNO0FBQUEsSUFBQTtBQUV2QyxVQUFNLGNBQWMsT0FBTyw4QkFBOEIsS0FBSztBQUU5RCw0QkFBd0IsUUFBUSxFQUFFLE1BQU0sR0FBRyxHQUFBO0FBQzNDLDhCQUEwQixRQUFRLE9BQU8sU0FBUyxXQUFXLElBQ3pELEtBQUssSUFBSSxJQUFJLG9CQUFvQixRQUFRLE1BQU0sV0FBVyxJQUMxRDtBQUFBLEVBQ047QUFFQSxRQUFNLHFCQUFxQjtBQUFBLElBQ3pCO0FBQUEsSUFDQSxHQUFHLFNBQVMsR0FBRyxNQUFNLE1BQU07QUFBQSxFQUFBO0FBRzdCLGdCQUFjLE1BQU07QUFDbEIseUJBQUE7QUFBQSxFQUNGLENBQUM7QUFFRCxNQUFJLGlCQUFpQjtBQUVyQixnQkFBYyxNQUFNO0FBQ2xCLHFCQUFpQjtBQUFBLEVBQ25CLENBQUM7QUFFRCxjQUFZLE1BQU07QUFDaEIsUUFBSSxDQUFDLGVBQWdCO0FBRXJCLFVBQU0sV0FBVyx1QkFBQTtBQUVqQixRQUNFLG9CQUFvQixVQUNwQixhQUFhLFVBQ2IsYUFBYSxRQUNiLFNBQVMsYUFBYSxHQUN0QjtBQUNBO0FBQUEsUUFDRTtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU07QUFBQSxRQUNOLEdBQUcsS0FBSztBQUFBLE1BQUE7QUFBQSxJQUVaLE9BQU87QUFDTCxlQUFTLFdBQVc7QUFBQSxJQUN0QjtBQUFBLEVBQ0YsQ0FBQztBQUVvQjtBQUNuQixvQkFBZ0IsTUFBTTtBQUNwQix5QkFBbUIsT0FBQTtBQUFBLElBQ3JCLENBQUM7QUFBQSxFQUNIO0FBR0EsU0FBTyxPQUFPLE9BQU8sRUFBRSxVQUFVLE9BQU8sU0FBUztBQUVqRCxTQUFPO0FBQUEsSUFDTDtBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFBQTtBQUVKO0FDOTRCQSxNQUFNLHVCQUF1QixPQUFLLENBQUMsT0FBTyxjQUFjLFFBQVEsRUFBRSxTQUFTLENBQUM7QUFFNUUsTUFBTSxlQUFlO0FBQ3JCLE1BQU0saUJBQWlCLE9BQU8sS0FBSyxhQUFhO0FBRWhELFNBQVMsZUFBZSxjQUFjLGlCQUFpQjtBQUNyRCxNQUFJLE9BQU8saUJBQWlCLFdBQVksUUFBTztBQUUvQyxRQUFNLFdBQVcsaUJBQWlCLFNBQVMsZUFBZTtBQUUxRCxTQUFPLFNBQ0wsUUFBUSxRQUFRLE9BQU8sUUFBUSxZQUFZLFlBQVksTUFDbkQsSUFBSSxRQUFRLElBQ1o7QUFDUjtBQUVBLE1BQUEsVUFBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sY0FBYztBQUFBLEVBRWQsT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBO0FBQUEsSUFHSCxZQUFZO0FBQUEsTUFDVixVQUFVO0FBQUEsSUFDaEI7QUFBQSxJQUVJLFVBQVU7QUFBQSxJQUVWLGNBQWMsQ0FBQyxRQUFRLE1BQU07QUFBQSxJQUM3QixrQkFBa0I7QUFBQSxJQUNsQixjQUFjO0FBQUEsSUFFZCxTQUFTO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixTQUFTLE1BQU0sQ0FBQTtBQUFBLElBQ3JCO0FBQUEsSUFFSSxhQUFhLENBQUMsVUFBVSxNQUFNO0FBQUEsSUFDOUIsYUFBYSxDQUFDLFVBQVUsTUFBTTtBQUFBLElBQzlCLGVBQWUsQ0FBQyxVQUFVLE1BQU07QUFBQSxJQUVoQyxjQUFjO0FBQUEsSUFDZCxrQkFBa0I7QUFBQSxJQUNsQixpQkFBaUI7QUFBQSxJQUNqQixXQUFXO0FBQUEsSUFFWCxXQUFXLENBQUMsUUFBUSxNQUFNO0FBQUEsSUFFMUIsY0FBYztBQUFBLElBQ2QsYUFBYTtBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUNJLHNCQUFzQjtBQUFBLElBQ3RCLGFBQWE7QUFBQSxJQUViLGNBQWM7QUFBQSxJQUVkLGVBQWU7QUFBQSxJQUVmLFlBQVk7QUFBQSxJQUNaLFlBQVk7QUFBQSxJQUNaLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQSxJQUVaLG1CQUFtQjtBQUFBLElBQ25CLG1CQUFtQixDQUFDLFFBQVEsT0FBTyxNQUFNO0FBQUEsSUFDekMscUJBQXFCO0FBQUEsSUFFckIsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLElBRWQsY0FBYztBQUFBLE1BQ1osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLElBQ2pCO0FBQUEsSUFFSSxZQUFZO0FBQUEsSUFDWixXQUFXO0FBQUEsSUFDWCxrQkFBa0I7QUFBQSxJQUVsQixxQkFBcUI7QUFBQSxJQUVyQixlQUFlO0FBQUEsTUFDYixNQUFNLENBQUMsUUFBUSxNQUFNO0FBQUEsTUFDckIsU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUVJLFlBQVksQ0FBQyxPQUFPLFFBQVEsTUFBTTtBQUFBLElBQ2xDLFlBQVksQ0FBQyxPQUFPLFFBQVEsTUFBTTtBQUFBLElBRWxDLFVBQVU7QUFBQSxNQUNSLE1BQU0sQ0FBQyxRQUFRLE1BQU07QUFBQSxNQUNyQixTQUFTO0FBQUEsSUFDZjtBQUFBLElBRUksY0FBYztBQUFBLElBRWQsZ0JBQWdCLENBQUE7QUFBQSxJQUNoQixnQkFBZ0IsQ0FBQTtBQUFBLElBQ2hCLG9CQUFvQixDQUFBO0FBQUEsSUFFcEIsVUFBVTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sV0FBVyxPQUFLLENBQUMsV0FBVyxRQUFRLFFBQVEsRUFBRSxTQUFTLENBQUM7QUFBQSxNQUN4RCxTQUFTO0FBQUEsSUFDZjtBQUFBLElBRUksR0FBRztBQUFBO0FBQUEsSUFHSCx1QkFBdUIsc0JBQXNCLHNCQUFzQjtBQUFBLElBRW5FLFlBQVk7QUFBQSxJQUNaLFVBQVU7QUFBQSxFQUNkO0FBQUEsRUFFRSxPQUFPO0FBQUEsSUFDTCxHQUFHO0FBQUEsSUFDSDtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDSjtBQUFBLEVBRUUsTUFBTSxPQUFPLEVBQUUsT0FBTyxLQUFJLEdBQUk7QUFDNUIsVUFBTSxFQUFFLE1BQUssSUFBSyxtQkFBa0I7QUFDcEMsVUFBTSxLQUFLLFVBQVM7QUFFcEIsVUFBTSxPQUFPLElBQUksS0FBSztBQUN0QixVQUFNLFNBQVMsSUFBSSxLQUFLO0FBQ3hCLFVBQU0sY0FBYyxJQUFJLEVBQUU7QUFDMUIsVUFBTSxhQUFhLElBQUksRUFBRTtBQUN6QixVQUFNLHFCQUFxQixJQUFJLEtBQUs7QUFDcEMsVUFBTSx3QkFBd0IsSUFBSSxLQUFLO0FBRXZDLFFBQUksY0FBYyxNQUNoQixrQkFBa0IsTUFJbEIsYUFBYSxPQUViLGVBQWUsR0FDZixpQkFDQSxrQkFBa0IsT0FDbEIsV0FDQSxnQkFJQSx1QkFBdUIsT0FDdkIsV0FBVyxNQUNYLG1CQUNBLHdCQUNBLGNBQ0E7QUFFRixVQUFNLFdBQVcsV0FBVyxJQUFJO0FBQ2hDLFVBQU0sWUFBWSxXQUFXLElBQUk7QUFDakMsVUFBTSxVQUFVLFdBQVcsSUFBSTtBQUMvQixVQUFNLFlBQVksV0FBVyxJQUFJO0FBQ2pDLFVBQU0saUJBQWlCLFdBQVcsSUFBSTtBQUV0QyxVQUFNLFdBQVcscUJBQXFCLEtBQUs7QUFFM0MsVUFBTSxnQkFBZ0Isa0JBQWtCLE9BQU87QUFFL0MsVUFBTSxzQkFBc0I7QUFBQSxNQUFTLE1BQ25DLE1BQU0sUUFBUSxNQUFNLE9BQU8sSUFBSSxNQUFNLFFBQVEsU0FBUztBQUFBLElBQzVEO0FBRUksVUFBTSxnQ0FBZ0M7QUFBQSxNQUFTLE1BQzdDLE1BQU0sMEJBQTBCLFNBQzVCLE1BQU0sZUFDSixLQUNBLEtBQ0YsTUFBTTtBQUFBLElBQ2hCO0FBRUksVUFBTTtBQUFBLE1BQ0o7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNOLElBQVEsaUJBQWlCO0FBQUEsTUFDbkI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNOLENBQUs7QUFFRCxVQUFNLFFBQVEsY0FBYTtBQUUzQixVQUFNLGFBQWEsU0FBUyxNQUFNO0FBQ2hDLFlBQU0sVUFBVSxNQUFNLGNBQWMsQ0FBQyxNQUFNLFVBQ3pDLE1BQ0UsTUFBTSxlQUFlLFdBQVcsTUFBTSxlQUFlLFFBQVEsV0FDekQsTUFBTSxZQUFZLE1BQU0sUUFBUSxNQUFNLFVBQVUsSUFDOUMsTUFBTSxhQUNOLENBQUMsTUFBTSxVQUFVLElBQ25CLENBQUE7QUFFUixVQUFJLE1BQU0sY0FBYyxNQUFNLFFBQVEsTUFBTSxPQUFPLEdBQUc7QUFDcEQsY0FBTSxRQUNKLE1BQU0sY0FBYyxvQkFBb0IsU0FBUyxrQkFBa0IsQ0FBQTtBQUNyRSxjQUFNLFNBQVMsSUFBSSxJQUFJLE9BQUssVUFBVSxHQUFHLEtBQUssQ0FBQztBQUUvQyxlQUFPLE1BQU0sZUFBZSxRQUFRLFVBQ2hDLE9BQU8sT0FBTyxPQUFLLE1BQU0sSUFBSSxJQUM3QjtBQUFBLE1BQ047QUFFQSxhQUFPO0FBQUEsSUFDVCxDQUFDO0FBRUQsVUFBTSxrQkFBa0IsU0FBUyxNQUFNO0FBQ3JDLFlBQU0sTUFBTSxDQUFBO0FBQ1oscUJBQWUsUUFBUSxTQUFPO0FBQzVCLGNBQU0sTUFBTSxNQUFNLEdBQUc7QUFDckIsWUFBSSxRQUFRLFFBQVE7QUFDbEIsY0FBSSxHQUFHLElBQUk7QUFBQSxRQUNiO0FBQUEsTUFDRixDQUFDO0FBQ0QsYUFBTztBQUFBLElBQ1QsQ0FBQztBQUVELFVBQU0sZ0JBQWdCO0FBQUEsTUFBUyxNQUM3QixNQUFNLGdCQUFnQixPQUFPLE1BQU0sT0FBTSxJQUFLLE1BQU07QUFBQSxJQUMxRDtBQUVJLFVBQU0sV0FBVyxTQUFTLE1BQU0sbUJBQW1CLFdBQVcsS0FBSyxDQUFDO0FBRXBFLFVBQU0scUJBQXFCLFNBQVMsTUFBTTtBQUN4QyxVQUFJLE1BQU07QUFFVixVQUFJLE1BQU0sZ0JBQWdCLFdBQVcsTUFBTSxXQUFXLEdBQUc7QUFDdkQsZUFBTyxDQUFDLEtBQUssTUFBTSxVQUFVO0FBQUEsTUFDL0I7QUFFQSxhQUFPO0FBRVAsYUFBTyxNQUFNLGVBQWUsU0FBUyxNQUFNLENBQUMsS0FBSyxNQUFNLFVBQVU7QUFBQSxJQUNuRSxDQUFDO0FBRUQsVUFBTSxtQkFBbUI7QUFBQSxNQUN2QixPQUNHLE1BQU0sMEJBQTBCLGlDQUFpQyxPQUNqRSxNQUFNLG9CQUFvQixNQUFNLE1BQU0sb0JBQW9CO0FBQUEsSUFDbkU7QUFFSSxVQUFNLFlBQVksU0FBUyxNQUFNLG9CQUFvQixVQUFVLENBQUM7QUFJaEUsYUFBUyxxQkFBcUI7QUFDNUIsYUFBTyxNQUFNLFdBQVcsTUFBTSxVQUFVLE1BQU0sa0JBQWtCO0FBQUEsSUFDbEU7QUFFQSxVQUFNLGlCQUFpQjtBQUFBLE1BQVMsTUFDOUIsV0FBVyxNQUFNLElBQUksU0FBTyxlQUFlLE1BQU0sR0FBRyxDQUFDLEVBQUUsS0FBSyxJQUFJO0FBQUEsSUFDdEU7QUFFSSxVQUFNLG1CQUFtQjtBQUFBLE1BQVMsTUFDaEMsTUFBTSxpQkFBaUIsU0FBUyxNQUFNLGVBQWUsZUFBZTtBQUFBLElBQzFFO0FBRUksVUFBTSxjQUFjO0FBQUEsTUFBUyxNQUMzQixNQUFNLGNBQWMsTUFBTSxPQUFPLFNBQU8sS0FBSyxTQUFTO0FBQUEsSUFDNUQ7QUFFSSxVQUFNLGNBQWM7QUFBQSxNQUNsQixNQUNFLE1BQU0sb0JBQ0wsTUFBTSxpQkFBaUIsV0FDckIsTUFBTSxlQUFlLFdBQVcsTUFBTSxLQUFLLFlBQVksS0FBSztBQUFBLElBQ3ZFO0FBRUksVUFBTSxXQUFXLFNBQVMsTUFBTyxNQUFNLFFBQVEsUUFBUSxNQUFNLFdBQVcsRUFBRztBQUUzRSxVQUFNLGdCQUFnQixTQUFTLE1BQU07QUFDbkMsWUFBTSxRQUFRO0FBQUE7QUFBQTtBQUFBLFFBR1osVUFBVSxNQUFNLFlBQVksT0FBTyxTQUFTLE1BQU07QUFBQSxRQUNsRCxNQUFNO0FBQUEsUUFDTixjQUFjLE1BQU07QUFBQSxRQUNwQixpQkFBaUIsTUFBTSxXQUFXLFNBQVM7QUFBQSxRQUMzQyxxQkFBcUIsTUFBTSxXQUFXLFNBQVM7QUFBQSxRQUMvQyxpQkFBaUIsS0FBSyxRQUFRLFNBQVM7QUFBQSxNQUMvQztBQUlNLFVBQUksS0FBSyxTQUFTLENBQUMsVUFBVSxPQUFPO0FBQ2xDLGNBQU0sZUFBZSxJQUFJLEdBQUcsTUFBTSxVQUFVLEtBQUs7QUFBQSxNQUNuRDtBQUVBLFVBQUksWUFBWSxTQUFTLEdBQUc7QUFDMUIsY0FBTSx1QkFBdUIsSUFDM0IsR0FBRyxNQUFNLFVBQVUsS0FBSyxJQUFJLFlBQVksS0FBSztBQUFBLE1BQ2pEO0FBRUEsYUFBTztBQUFBLElBQ1QsQ0FBQztBQUVELFVBQU0sZUFBZSxTQUFTLE9BQU87QUFBQSxNQUNuQyxJQUFJLEdBQUcsTUFBTSxVQUFVLEtBQUs7QUFBQSxNQUM1QixNQUFNO0FBQUEsTUFDTix3QkFBd0IsTUFBTSxXQUFXLFNBQVM7QUFBQSxJQUN4RCxFQUFNO0FBRUYsVUFBTSxnQkFBZ0I7QUFBQSxNQUFTLE1BQzdCLFdBQVcsTUFBTSxJQUFJLENBQUMsS0FBSyxPQUFPO0FBQUEsUUFDaEMsT0FBTztBQUFBLFFBQ1A7QUFBQSxRQUNBLE1BQU0sWUFBWSxNQUFNLEdBQUc7QUFBQSxRQUMzQixVQUFVO0FBQUEsUUFDVixlQUFlO0FBQUEsUUFDZjtBQUFBLFFBQ0EsVUFBVSxTQUFTO0FBQUEsTUFDM0IsRUFBUTtBQUFBLElBQ1I7QUFFSSxVQUFNLGNBQWMsU0FBUyxNQUFNO0FBQ2pDLFVBQUksb0JBQW9CLFVBQVUsRUFBRyxRQUFPLENBQUE7QUFFNUMsWUFBTSxFQUFFLE1BQU0sR0FBRSxJQUFLLHdCQUF3QjtBQUU3QyxhQUFPLE1BQU0sUUFBUSxNQUFNLE1BQU0sRUFBRSxFQUFFLElBQUksQ0FBQyxLQUFLLE1BQU07QUFDbkQsY0FBTSxVQUFVLGlCQUFpQixNQUFNLEdBQUcsTUFBTTtBQUNoRCxjQUFNLFNBQVMsaUJBQWlCLEdBQUc7QUFDbkMsY0FBTSxRQUFRLE9BQU87QUFFckIsY0FBTSxZQUFZO0FBQUEsVUFDaEIsV0FBVztBQUFBLFVBQ1g7QUFBQSxVQUNBLGFBQWEsNkJBQTZCO0FBQUEsVUFDMUMsYUFBYTtBQUFBLFVBQ2IsU0FBUztBQUFBLFVBQ1Q7QUFBQSxVQUNBLFVBQVU7QUFBQSxVQUNWLE9BQU8sTUFBTTtBQUFBLFVBQ2IsTUFBTSxjQUFjO0FBQUEsVUFDcEIsTUFBTTtBQUFBLFVBQ04saUJBQWlCLFNBQVMsU0FBUztBQUFBO0FBQUE7QUFBQSxVQUduQyxnQkFBZ0Isb0JBQW9CO0FBQUEsVUFDcEMsaUJBQWlCLFFBQVE7QUFBQSxVQUN6QixJQUFJLEdBQUcsTUFBTSxVQUFVLEtBQUssSUFBSSxLQUFLO0FBQUEsVUFDckMsU0FBUyxNQUFNO0FBQ2IseUJBQWEsR0FBRztBQUFBLFVBQ2xCO0FBQUEsUUFDVjtBQUVRLFlBQUksQ0FBQyxTQUFTO0FBQ1osY0FBSSxZQUFZLFVBQVUsTUFBTyxXQUFVLFVBQVU7QUFLckQsb0JBQVUsZ0JBQWdCLFNBQU87QUFDL0IsZ0JBQUksSUFBSSxnQkFBZ0IsV0FBVyxLQUFLLE9BQU87QUFDN0MsNkJBQWUsS0FBSztBQUFBLFlBQ3RCO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFFQSxlQUFPO0FBQUEsVUFDTDtBQUFBLFVBQ0E7QUFBQSxVQUNBLE1BQU0sWUFBWSxNQUFNLEdBQUc7QUFBQSxVQUMzQixPQUFPLGVBQWUsTUFBTSxHQUFHO0FBQUEsVUFDL0IsVUFBVSxVQUFVO0FBQUEsVUFDcEIsU0FBUyxVQUFVO0FBQUEsVUFDbkI7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFFBQ1Y7QUFBQSxNQUNNLENBQUM7QUFBQSxJQUNILENBQUM7QUFFRCxVQUFNLG9CQUFvQjtBQUFBLE1BQVMsTUFDakMsTUFBTSxpQkFBaUIsU0FDbkIsTUFBTSxlQUNOLEdBQUcsUUFBUSxNQUFNO0FBQUEsSUFDM0I7QUFFSSxVQUFNLGNBQWM7QUFBQSxNQUNsQixNQUNFLENBQUMsTUFBTSxnQkFDUCxDQUFDLE1BQU0sWUFDUCxDQUFDLE1BQU0sWUFDUCxDQUFDLE1BQU0sY0FDUCxDQUFDLE1BQU07QUFBQSxJQUNmO0FBRUksVUFBTSwrQkFBK0I7QUFBQSxNQUFTLE1BQzVDLE1BQU0seUJBQXlCLFNBQzNCLE1BQU0sdUJBQ04sTUFBTSxVQUFVLFNBQ2QsUUFBUSxNQUFNLEtBQUssS0FDbkI7QUFBQSxJQUNaO0FBSUksVUFBTSxpQkFBaUI7QUFBQSxNQUFTLE1BQzlCLGVBQWUsTUFBTSxhQUFhLE9BQU87QUFBQSxJQUMvQztBQUlJLFVBQU0saUJBQWlCO0FBQUEsTUFBUyxNQUM5QixlQUFlLE1BQU0sYUFBYSxPQUFPO0FBQUEsSUFDL0M7QUFLSSxVQUFNLG1CQUFtQjtBQUFBLE1BQVMsTUFDaEMsZUFBZSxNQUFNLGVBQWUsU0FBUztBQUFBLElBQ25EO0FBRUksVUFBTSxvQkFBb0I7QUFBQSxNQUFTLE1BQ2pDLFdBQVcsTUFBTSxJQUFJLGVBQWUsS0FBSztBQUFBLElBQy9DO0FBRUksVUFBTSxxQkFBcUIsU0FBUyxNQUFNO0FBQ3hDLFlBQU0sTUFBTTtBQUFBLFFBQ1Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFFBS0EsVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsU0FBUztBQUFBLFFBQ1QsWUFBWTtBQUFBLFFBQ1osU0FBUztBQUFBLFFBQ1QsUUFBUSxHQUFHO0FBQ1QsY0FBSSxVQUFXLE1BQUssQ0FBQztBQUFBLFFBQ3ZCO0FBQUEsTUFDUjtBQUVNLFVBQUkscUJBQ0YsSUFBSSxzQkFDSixJQUFJLG1CQUNGO0FBRUosYUFBTztBQUFBLElBQ1QsQ0FBQztBQUVEO0FBQUEsTUFDRTtBQUFBLE1BQ0EsU0FBTztBQUNMLDBCQUFrQjtBQUVsQixZQUNFLE1BQU0sWUFDTixNQUFNLGFBQ04sQ0FBQyxNQUFNO0FBQUE7QUFBQSxRQUdQLENBQUMsTUFBTSxhQUFhLFVBQ2xCLENBQUMsT0FBTyxTQUFTLENBQUMsS0FBSyxTQUFVLENBQUMsU0FBUyxRQUM3QztBQUNBLGNBQUksQ0FBQyxlQUFnQixpQkFBZTtBQUNwQyxjQUFJLE9BQU8sU0FBUyxLQUFLLE1BQU8sUUFBTyxFQUFFO0FBQUEsUUFDM0M7QUFFQSxZQUFJLG1CQUFtQiwyQkFBMkI7QUFDaEQsNEJBQWtCO0FBQUEsUUFDcEI7QUFBQSxNQUNGO0FBQUEsTUFDQSxFQUFFLFdBQVcsS0FBSTtBQUFBLElBQ3ZCO0FBRUksVUFBTSxNQUFNLE1BQU0sV0FBVyxlQUFlO0FBRTVDLFVBQU0sTUFBTSxVQUFVO0FBRXRCLFVBQU0scUJBQXFCLFlBQVk7QUFFdkMsYUFBUyx1QkFBdUIsS0FBSztBQUNuQyxhQUFPLE1BQU0sWUFBWSxlQUFlLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDdkQ7QUFFQSxhQUFTLGNBQWMsT0FBTztBQUM1QixVQUFJLFVBQVUsTUFBTSxRQUFRLFdBQVcsTUFBTSxRQUFRO0FBQ25ELFlBQUksTUFBTSxVQUFVO0FBQ2xCLGdCQUFNLFFBQVEsQ0FBQyxHQUFHLE1BQU0sVUFBVTtBQUNsQyxlQUFLLFVBQVUsRUFBRSxPQUFPLE9BQU8sTUFBTSxPQUFPLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQyxDQUFFO0FBQzFELGVBQUsscUJBQXFCLEtBQUs7QUFBQSxRQUNqQyxPQUFPO0FBQ0wsZUFBSyxxQkFBcUIsSUFBSTtBQUFBLFFBQ2hDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxhQUFTLHNCQUFzQixPQUFPO0FBQ3BDLG9CQUFjLEtBQUs7QUFDbkIsWUFBTSxNQUFLO0FBQUEsSUFDYjtBQUVBLGFBQVMsSUFBSSxLQUFLLFFBQVE7QUFDeEIsWUFBTSxNQUFNLHVCQUF1QixHQUFHO0FBRXRDLFVBQUksQ0FBQyxNQUFNLFVBQVU7QUFDbkIsWUFBSSxNQUFNLFdBQVc7QUFDbkIsMkJBQWlCLGVBQWUsTUFBTSxHQUFHLEdBQUcsTUFBTSxJQUFJO0FBQUEsUUFDeEQ7QUFFQSxhQUFLLHFCQUFxQixHQUFHO0FBQzdCO0FBQUEsTUFDRjtBQUVBLFVBQUksV0FBVyxNQUFNLFdBQVcsR0FBRztBQUNqQyxhQUFLLE9BQU8sRUFBRSxPQUFPLEdBQUcsT0FBTyxJQUFHLENBQUU7QUFDcEMsYUFBSyxxQkFBcUIsTUFBTSxXQUFXLENBQUMsR0FBRyxJQUFJLEdBQUc7QUFDdEQ7QUFBQSxNQUNGO0FBRUEsVUFBSSxVQUFVLGlCQUFpQixHQUFHLEVBQUc7QUFFckMsVUFDRSxNQUFNLGNBQWMsVUFDcEIsTUFBTSxXQUFXLFVBQVUsTUFBTSxXQUNqQztBQUNBO0FBQUEsTUFDRjtBQUVBLFlBQU0sUUFBUSxDQUFDLEdBQUcsTUFBTSxVQUFVO0FBRWxDLFdBQUssT0FBTyxFQUFFLE9BQU8sTUFBTSxRQUFRLE9BQU8sSUFBRyxDQUFFO0FBQy9DLFlBQU0sS0FBSyxHQUFHO0FBQ2QsV0FBSyxxQkFBcUIsS0FBSztBQUFBLElBQ2pDO0FBRUEsYUFBUyxhQUFhLEtBQUssVUFBVTtBQUNuQyxVQUNFLENBQUMsTUFBTSxTQUFTLFNBQ2hCLFFBQVEsVUFDUixpQkFBaUIsTUFBTSxHQUFHLE1BQU0sTUFDaEM7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxZQUFNLFdBQVcsZUFBZSxNQUFNLEdBQUc7QUFFekMsVUFBSSxDQUFDLE1BQU0sVUFBVTtBQUVuQixjQUFNLGVBQWUsQ0FBQyxZQUFZLE9BQU87QUFFekMsWUFBSSxDQUFDLFVBQVU7QUFDYjtBQUFBLFlBQ0UsTUFBTSxZQUFZLGVBQWUsTUFBTSxHQUFHLElBQUk7QUFBQSxZQUM5QztBQUFBLFlBQ0E7QUFBQSxVQUNaO0FBRVUsb0JBQVM7QUFBQSxRQUNYO0FBTUEsWUFBSSxDQUFDLGFBQWMsV0FBVSxPQUFPLE1BQUs7QUFFekMsWUFDRSxXQUFXLE1BQU0sV0FBVyxLQUM1QixDQUFDLFlBQVksZUFBZSxNQUFNLFdBQVcsTUFBTSxDQUFDLENBQUMsR0FBRyxRQUFRLEdBQ2hFO0FBQ0EsZUFBSyxxQkFBcUIsTUFBTSxZQUFZLFdBQVcsR0FBRztBQUFBLFFBQzVEO0FBRUE7QUFBQSxNQUNGO0FBRUEsVUFBSSxDQUFDLGFBQWEsbUJBQW1CLE1BQU8sT0FBTSxNQUFLO0FBRXZELHNCQUFlO0FBRWYsVUFBSSxXQUFXLE1BQU0sV0FBVyxHQUFHO0FBQ2pDLGNBQU0sTUFBTSxNQUFNLFlBQVksV0FBVztBQUN6QyxhQUFLLE9BQU8sRUFBRSxPQUFPLEdBQUcsT0FBTyxJQUFHLENBQUU7QUFDcEMsYUFBSyxxQkFBcUIsTUFBTSxXQUFXLENBQUMsR0FBRyxJQUFJLEdBQUc7QUFDdEQ7QUFBQSxNQUNGO0FBRUEsWUFBTSxRQUFRLENBQUMsR0FBRyxNQUFNLFVBQVUsR0FDaEMsUUFBUSxrQkFBa0IsTUFBTSxVQUFVLE9BQUssWUFBWSxHQUFHLFFBQVEsQ0FBQztBQUV6RSxVQUFJLFVBQVUsSUFBSTtBQUNoQixhQUFLLFVBQVUsRUFBRSxPQUFPLE9BQU8sTUFBTSxPQUFPLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBQyxDQUFFO0FBQUEsTUFDNUQsT0FBTztBQUNMLFlBQUksTUFBTSxjQUFjLFVBQVUsTUFBTSxVQUFVLE1BQU0sV0FBVztBQUNqRTtBQUFBLFFBQ0Y7QUFFQSxjQUFNLE1BQU0sTUFBTSxZQUFZLFdBQVc7QUFFekMsYUFBSyxPQUFPLEVBQUUsT0FBTyxNQUFNLFFBQVEsT0FBTyxJQUFHLENBQUU7QUFDL0MsY0FBTSxLQUFLLEdBQUc7QUFBQSxNQUNoQjtBQUVBLFdBQUsscUJBQXFCLEtBQUs7QUFBQSxJQUNqQztBQUVBLGFBQVMsZUFBZSxPQUFPO0FBQzdCLFlBQU0sTUFBTSxVQUFVLE1BQU0sUUFBUSxvQkFBb0IsUUFBUSxRQUFRO0FBRXhFLFVBQUksWUFBWSxVQUFVLEtBQUs7QUFDN0Isb0JBQVksUUFBUTtBQUNwQiwrQkFBdUI7QUFBQSxNQUN6QjtBQUFBLElBQ0Y7QUFHQSxhQUFTLG9CQUFvQixjQUFjLEdBQUcsZ0JBQWdCO0FBQzVELFVBQUksS0FBSyxPQUFPO0FBQ2QsWUFBSSxRQUFRLFlBQVk7QUFDeEIsV0FBRztBQUNELGtCQUFRO0FBQUEsWUFDTixRQUFRO0FBQUEsWUFDUjtBQUFBLFlBQ0Esb0JBQW9CLFFBQVE7QUFBQSxVQUN4QztBQUFBLFFBQ1EsU0FDRSxVQUFVLE1BQ1YsVUFBVSxZQUFZLFNBQ3RCLGlCQUFpQixNQUFNLE1BQU0sUUFBUSxLQUFLLENBQUMsTUFBTTtBQUduRCxZQUFJLFlBQVksVUFBVSxPQUFPO0FBQy9CLHlCQUFlLEtBQUs7QUFDcEIsbUJBQVMsS0FBSztBQUVkLGNBQUksQ0FBQyxrQkFBa0IsTUFBTSxZQUFZLE1BQU0sV0FBVztBQUN4RDtBQUFBLGNBQ0UsU0FBUyxJQUNMLGVBQWUsTUFBTSxNQUFNLFFBQVEsS0FBSyxDQUFDLElBQ3pDO0FBQUEsY0FDSjtBQUFBLFlBQ2Q7QUFBQSxVQUNVO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsYUFBUyxVQUFVLE9BQU8sWUFBWTtBQUNwQyxZQUFNLEtBQUssU0FBTyxZQUFZLGVBQWUsTUFBTSxHQUFHLEdBQUcsS0FBSztBQUM5RCxhQUFPLE1BQU0sUUFBUSxLQUFLLEVBQUUsS0FBSyxXQUFXLEtBQUssRUFBRSxLQUFLO0FBQUEsSUFDMUQ7QUFFQSxhQUFTLGlCQUFpQixLQUFLO0FBQzdCLFlBQU0sTUFBTSxlQUFlLE1BQU0sR0FBRztBQUNwQyxhQUFPLGtCQUFrQixNQUFNLEtBQUssT0FBSyxZQUFZLEdBQUcsR0FBRyxDQUFDLE1BQU07QUFBQSxJQUNwRTtBQUVBLGFBQVMsZ0JBQWdCLEdBQUc7QUFDMUIsVUFDRSxNQUFNLFlBQ04sVUFBVSxVQUFVLFNBQ25CLE1BQU0sVUFDSixVQUFVLFVBQVUsRUFBRSxVQUNyQixFQUFFLE9BQU8sVUFBVSxlQUFlLFFBQ3RDO0FBQ0Esa0JBQVUsTUFBTSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxJQUNGO0FBRUEsYUFBUyxjQUFjLEdBQUc7QUFJeEIsVUFBSSxVQUFVLEdBQUcsRUFBRSxLQUFLLEtBQUssT0FBTztBQUNsQyxhQUFLLENBQUM7QUFFTixrQkFBVSxDQUFDO0FBQ1gsd0JBQWU7QUFBQSxNQUNqQjtBQUVBLFdBQUssU0FBUyxDQUFDO0FBQUEsSUFDakI7QUFFQSxhQUFTLHFCQUFxQixHQUFHO0FBQy9CLFlBQU0sRUFBRSxNQUFLLElBQUssRUFBRTtBQUVwQixVQUFJLEVBQUUsWUFBWSxRQUFRO0FBQ3hCLHNCQUFjLENBQUM7QUFDZjtBQUFBLE1BQ0Y7QUFFQSxRQUFFLE9BQU8sUUFBUTtBQUVqQixVQUFJLGdCQUFnQixNQUFNO0FBQ3hCLHFCQUFhLFdBQVc7QUFDeEIsc0JBQWM7QUFBQSxNQUNoQjtBQUNBLFVBQUksb0JBQW9CLE1BQU07QUFDNUIscUJBQWEsZUFBZTtBQUM1QiwwQkFBa0I7QUFBQSxNQUNwQjtBQUVBLHNCQUFlO0FBRWYsVUFBSSxPQUFPLFVBQVUsWUFBWSxNQUFNLFdBQVcsR0FBRztBQUNuRCxjQUFNLFNBQVMsTUFBTSxrQkFBaUI7QUFDdEMsY0FBTSxTQUFTLGVBQWE7QUFDMUIsZ0JBQU0sU0FBUyxNQUFNLFFBQVE7QUFBQSxZQUMzQixTQUFPLE9BQU8sVUFBVSxNQUFNLEdBQUcsQ0FBQyxFQUFFLHdCQUF3QjtBQUFBLFVBQ3hFO0FBRVUsY0FBSSxXQUFXLE9BQVEsUUFBTztBQUU5QixjQUFJLFdBQVcsTUFBTSxTQUFTLE1BQU0sRUFBRyxXQUFTO0FBQUEsY0FDM0MsY0FBYSxNQUFNO0FBRXhCLGlCQUFPO0FBQUEsUUFDVDtBQUNBLGNBQU0sU0FBUyxpQkFBZTtBQUM1QixjQUNFLENBQUMsT0FBTyxjQUFjLEtBQ3RCLENBQUMsZUFDRCxDQUFDLE9BQU8sY0FBYyxHQUN0QjtBQUNBLG1CQUFPLE9BQU8sTUFBTSxNQUFNLE9BQU8sSUFBSSxDQUFDO0FBQUEsVUFDeEM7QUFBQSxRQUNGO0FBRUEsZUFBTTtBQUFBLE1BQ1IsT0FBTztBQUNMLGNBQU0sV0FBVyxDQUFDO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBRUEsYUFBUyxpQkFBaUIsR0FBRztBQUMzQixXQUFLLFlBQVksQ0FBQztBQUFBLElBQ3BCO0FBRUEsYUFBUyxnQkFBZ0IsR0FBRztBQUMxQixXQUFLLFdBQVcsQ0FBQztBQUVqQixVQUFJLEVBQUUsb0JBQW9CLGdCQUFnQixDQUFDLEVBQUc7QUFFOUMsWUFBTSxvQkFDSixXQUFXLE1BQU0sV0FBVyxNQUMzQixNQUFNLGlCQUFpQixVQUFVLE1BQU0sZUFBZTtBQUV6RCxZQUFNLGtCQUNKLENBQUMsRUFBRSxZQUNILENBQUMsTUFBTSx1QkFDUCxDQUFDLE1BQU0sYUFDTixZQUFZLFVBQVUsTUFBTTtBQUcvQixVQUFJLEVBQUUsWUFBWSxJQUFJO0FBQ3BCLGdCQUFRLENBQUM7QUFDVDtBQUFBLE1BQ0Y7QUFHQSxVQUFJLEVBQUUsWUFBWSxLQUFLLENBQUMsaUJBQWlCO0FBQ3ZDLGtCQUFVLENBQUM7QUFDWDtBQUFBLE1BQ0Y7QUFFQSxVQUNFLEVBQUUsV0FBVyxVQUNiLEVBQUUsT0FBTyxPQUFPLE1BQU0sVUFBVSxTQUNoQyxDQUFDLE1BQU0sU0FBUyxPQUNoQjtBQUNBO0FBQUEsTUFDRjtBQUdBLFdBQ0csRUFBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLE9BQ25DLENBQUMsTUFBTSxhQUFhLFNBQ3BCLENBQUMsS0FBSyxPQUNOO0FBQ0EsdUJBQWUsQ0FBQztBQUNoQixrQkFBVSxDQUFDO0FBQ1g7QUFBQSxNQUNGO0FBR0EsVUFDRSxFQUFFLFlBQVksTUFDWixNQUFNLFlBQVksQ0FBQyxNQUFNLGdCQUFpQixNQUFNLGNBQ2xELENBQUMsTUFBTSxnQkFDUCxXQUFXLE1BQU0sV0FBVyxHQUM1QjtBQUNBO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFJRSxNQUFNLGFBQ04saUJBQWlCLE1BQU0sV0FBVyxNQUFNLEdBQUcsRUFBRSxDQUFDLE1BQU07QUFBQSxVQUNwRDtBQUNBLGNBQUksTUFBTSxZQUFZLE1BQU0sUUFBUSxNQUFNLFVBQVUsR0FBRztBQUNyRCwwQkFBYyxNQUFNLFdBQVcsU0FBUyxDQUFDO0FBQUEsVUFDM0MsV0FBVyxDQUFDLE1BQU0sWUFBWSxNQUFNLGVBQWUsTUFBTTtBQUN2RCxpQkFBSyxxQkFBcUIsSUFBSTtBQUFBLFVBQ2hDO0FBQUEsUUFDRjtBQUVBO0FBQUEsTUFDRjtBQUdBLFdBQ0csRUFBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLFFBQ2xDLE9BQU8sV0FBVyxVQUFVLFlBQVksV0FBVyxNQUFNLFdBQVcsSUFDckU7QUFDQSx1QkFBZSxDQUFDO0FBQ2hCLG9CQUFZLFFBQVE7QUFDcEIsNEJBQW9CLEVBQUUsWUFBWSxLQUFLLElBQUksSUFBSSxNQUFNLFFBQVE7QUFBQSxNQUMvRDtBQUdBLFdBQ0csRUFBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLE9BQ25DLCtCQUErQixVQUFVLFFBQ3pDO0FBQ0EsdUJBQWUsQ0FBQztBQUNoQixvQkFBWSxRQUFRLEtBQUs7QUFBQSxVQUN2QjtBQUFBLFVBQ0EsS0FBSztBQUFBLFlBQ0gsb0JBQW9CO0FBQUEsWUFDcEIsWUFBWSxTQUNULEVBQUUsWUFBWSxLQUFLLEtBQUssS0FDdkIsK0JBQStCLE1BQU07QUFBQSxVQUNyRDtBQUFBLFFBQ0E7QUFDUSw0QkFBb0IsRUFBRSxZQUFZLEtBQUssSUFBSSxJQUFJLE1BQU0sUUFBUTtBQUFBLE1BQy9EO0FBR0EsVUFBSSxFQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksSUFBSTtBQUN4Qyx1QkFBZSxDQUFDO0FBQ2hCLDRCQUFvQixFQUFFLFlBQVksS0FBSyxLQUFLLEdBQUcsTUFBTSxRQUFRO0FBQUEsTUFDL0Q7QUFFQSxZQUFNLGdCQUFnQixvQkFBb0I7QUFHMUMsVUFBSSxpQkFBaUIsVUFBVSxrQkFBa0IsS0FBSyxJQUFHLEdBQUk7QUFDM0QsdUJBQWU7QUFBQSxNQUNqQjtBQUdBLFVBQ0UsZ0JBQWdCLEtBQ2hCLENBQUMsTUFBTSxZQUNQLEVBQUUsUUFBUSxVQUNWLEVBQUUsSUFBSSxXQUFXO0FBQUEsTUFDakIsQ0FBQyxFQUFFO0FBQUEsTUFDSCxDQUFDLEVBQUU7QUFBQSxNQUNILENBQUMsRUFBRTtBQUFBLE9BQ0YsRUFBRSxZQUFZLE1BQU0sYUFBYSxXQUFXLElBQzdDO0FBQ0EsWUFBSSxDQUFDLEtBQUssTUFBTyxXQUFVLENBQUM7QUFFNUIsY0FBTSxPQUFPLEVBQUUsSUFBSSxrQkFBaUIsR0FDbEMsWUFBWSxhQUFhLFdBQVcsS0FBSyxhQUFhLENBQUMsTUFBTTtBQUUvRCwwQkFBa0IsS0FBSyxRQUFRO0FBQy9CLFlBQUksQ0FBQyxXQUFXO0FBQ2QseUJBQWUsQ0FBQztBQUNoQiwwQkFBZ0I7QUFBQSxRQUNsQjtBQUVBLGNBQU0sV0FBVyxJQUFJO0FBQUEsVUFDbkIsTUFDRSxDQUFDLEdBQUcsWUFBWSxFQUNiLElBQUksT0FBTSxhQUFhLFNBQVMsQ0FBQyxJQUFJLE9BQU8sSUFBSSxDQUFFLEVBQ2xELEtBQUssSUFBSTtBQUFBLFVBQ2Q7QUFBQSxRQUNWO0FBRVEsWUFBSSxRQUFRLFlBQVk7QUFFeEIsWUFDRSxhQUNBLFFBQVEsS0FDUixDQUFDLFNBQVMsS0FBSyxlQUFlLE1BQU0sTUFBTSxRQUFRLEtBQUssQ0FBQyxDQUFDLEdBQ3pEO0FBQ0EsYUFBRztBQUNELG9CQUFRLG9CQUFvQixRQUFRLEdBQUcsSUFBSSxnQkFBZ0IsQ0FBQztBQUFBLFVBQzlELFNBQ0UsVUFBVSxZQUFZLFVBQ3JCLGlCQUFpQixNQUFNLE1BQU0sUUFBUSxLQUFLLENBQUMsTUFBTSxRQUNoRCxDQUFDLFNBQVMsS0FBSyxlQUFlLE1BQU0sTUFBTSxRQUFRLEtBQUssQ0FBQyxDQUFDO0FBQUEsUUFFL0Q7QUFFQSxZQUFJLFlBQVksVUFBVSxPQUFPO0FBQy9CLG1CQUFTLE1BQU07QUFDYiwyQkFBZSxLQUFLO0FBQ3BCLHFCQUFTLEtBQUs7QUFFZCxnQkFBSSxTQUFTLEtBQUssTUFBTSxZQUFZLE1BQU0sV0FBVztBQUNuRCw0QkFBYyxlQUFlLE1BQU0sTUFBTSxRQUFRLEtBQUssQ0FBQyxHQUFHLElBQUk7QUFBQSxZQUNoRTtBQUFBLFVBQ0YsQ0FBQztBQUFBLFFBQ0g7QUFFQTtBQUFBLE1BQ0Y7QUFLQSxVQUNFLEVBQUUsWUFBWSxPQUNiLEVBQUUsWUFBWSxNQUFNLE1BQU0sWUFBWSxpQkFBaUIsUUFDdkQsRUFBRSxZQUFZLEtBQUssQ0FBQyxrQkFDckI7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxVQUFJLEVBQUUsWUFBWSxFQUFHLGdCQUFlLENBQUM7QUFFckMsVUFDRSxZQUFZLFVBQVUsTUFDdEIsWUFBWSxRQUFRO0FBQUE7QUFBQTtBQUFBLE1BSXBCLEVBQUUscUJBQXFCLGtCQUFrQix1QkFDekM7QUFDQSxxQkFBYSxNQUFNLFFBQVEsWUFBWSxLQUFLLENBQUM7QUFDN0M7QUFBQSxNQUNGO0FBRUEsVUFBSSxtQkFBbUI7QUFDckIsY0FBTSxPQUFPLENBQUMsS0FBSyxTQUFTO0FBQzFCLGNBQUksTUFBTTtBQUNSLGdCQUFJLENBQUMscUJBQXFCLElBQUksRUFBRztBQUFBLFVBQ25DLE9BQU87QUFDTCxtQkFBTyxNQUFNO0FBQUEsVUFDZjtBQUVBLDJCQUFpQixJQUFJLENBQUMsTUFBTSxVQUFVLElBQUk7QUFFMUMsY0FBSSxRQUFRLFVBQVUsUUFBUSxLQUFNO0FBRXBDLGdCQUFNLEtBQUssU0FBUyxXQUFXLGVBQWU7QUFDOUMsYUFBRyxLQUFLLFNBQVMsWUFBWTtBQUU3QixjQUFJLENBQUMsTUFBTSxVQUFVO0FBQ25CLHNCQUFVLE9BQU8sTUFBSztBQUN0QixzQkFBUztBQUFBLFVBQ1g7QUFBQSxRQUNGO0FBRUEsWUFBSSxNQUFNLGVBQWUsUUFBUTtBQUMvQixlQUFLLFlBQVksV0FBVyxPQUFPLElBQUk7QUFBQSxRQUN6QyxPQUFPO0FBQ0wsZUFBSyxXQUFXLEtBQUs7QUFBQSxRQUN2QjtBQUVBLFlBQUksQ0FBQyxNQUFNLFNBQVU7QUFBQSxNQUN2QjtBQUVBLFVBQUksS0FBSyxPQUFPO0FBQ2Qsa0JBQVUsQ0FBQztBQUFBLE1BQ2IsV0FBVyxDQUFDLE1BQU0sYUFBYSxPQUFPO0FBQ3BDLGtCQUFVLENBQUM7QUFBQSxNQUNiO0FBQUEsSUFDRjtBQUVBLGFBQVMscUJBQXFCO0FBQzVCLGFBQU8sWUFDSCxlQUFlLFFBQ2YsUUFBUSxVQUFVLFFBQVEsUUFBUSxNQUFNLGNBQWMsT0FDcEQsUUFBUSxNQUFNLFlBQ2Q7QUFBQSxJQUNSO0FBRUEsYUFBUyx5QkFBeUI7QUFDaEMsYUFBTyxtQkFBa0I7QUFBQSxJQUMzQjtBQUVBLGFBQVMsZUFBZTtBQUN0QixVQUFJLE1BQU0sYUFBYyxRQUFPLENBQUE7QUFFL0IsVUFBSSxNQUFNLGVBQWUsTUFBTSxRQUFRO0FBQ3JDLGVBQU8sY0FBYyxNQUFNLElBQUksV0FBUyxNQUFNLGVBQWUsRUFBRSxLQUFLLENBQUM7QUFBQSxNQUN2RTtBQUVBLFVBQUksTUFBTSxhQUFhLFFBQVE7QUFDN0IsZUFBTyxDQUFDLE1BQU0sU0FBUSxDQUFFLEVBQUUsS0FBSTtBQUFBLE1BQ2hDO0FBRUEsVUFBSSxNQUFNLFVBQVU7QUFDbEIsZUFBTyxjQUFjLE1BQU07QUFBQSxVQUFJLENBQUMsT0FBTyxNQUNyQztBQUFBLFlBQ0U7QUFBQSxZQUNBO0FBQUEsY0FDRSxLQUFLLFlBQVk7QUFBQSxjQUNqQixXQUNFLENBQUMsTUFBTSxnQkFDUCxNQUFNLFNBQVMsU0FDZixpQkFBaUIsTUFBTSxNQUFNLEdBQUcsTUFBTTtBQUFBLGNBQ3hDLE9BQU87QUFBQSxjQUNQLFdBQVcsTUFBTTtBQUFBLGNBQ2pCLFVBQVUsU0FBUztBQUFBLGNBQ25CLFdBQVc7QUFDVCxzQkFBTSxjQUFjLENBQUM7QUFBQSxjQUN2QjtBQUFBLFlBQ2Q7QUFBQSxZQUNZLE1BQ0UsRUFBRSxRQUFRO0FBQUEsY0FDUixPQUFPO0FBQUEsY0FDUCxDQUFDLE1BQU0sT0FBTyxjQUFjLGFBQWEsR0FDdkMsZUFBZSxNQUFNLE1BQU0sR0FBRztBQUFBLFlBQ2hELENBQWU7QUFBQSxVQUNmO0FBQUEsUUFDQTtBQUFBLE1BQ007QUFFQSxhQUFPO0FBQUEsUUFDTCxFQUFFLFFBQVE7QUFBQSxVQUNSLE9BQU87QUFBQSxVQUNQLENBQUMsWUFBWSxRQUFRLGNBQWMsYUFBYSxHQUM5QyxpQkFBaUI7QUFBQSxRQUM3QixDQUFTO0FBQUEsTUFDVDtBQUFBLElBQ0k7QUFFQSxhQUFTLGdCQUFnQjtBQUN2QixVQUFJLFVBQVUsT0FBTztBQUNuQixZQUFJLE1BQU0sV0FBVyxNQUFNLFFBQVE7QUFDakMsaUJBQU8sTUFBTSxXQUFXLEVBQUUsRUFBRSxZQUFZLFdBQVcsTUFBSyxDQUFFO0FBQUEsUUFDNUQ7QUFFQSxlQUFPLE1BQU0sa0JBQWtCLFNBQzNCO0FBQUEsVUFDRTtBQUFBLFlBQUU7QUFBQSxZQUFPLE1BQ1A7QUFBQSxjQUFFO0FBQUEsY0FBYyxFQUFFLE9BQU8sWUFBVztBQUFBLGNBQUksTUFDdEMsRUFBRSxZQUFZLE1BQU0sTUFBTSxhQUFhO0FBQUEsWUFDekQ7QUFBQSxVQUNBO0FBQUEsUUFDQSxJQUNZO0FBQUEsTUFDTjtBQUVBLFlBQU0sS0FDSixNQUFNLFdBQVcsU0FDYixNQUFNLFNBQ04sV0FDRTtBQUFBLFFBQ0U7QUFBQSxRQUNBO0FBQUEsVUFDRSxLQUFLLE1BQU07QUFBQSxVQUNYLEdBQUcsTUFBTTtBQUFBLFFBQzNCO0FBQUEsUUFDZ0IsTUFDRTtBQUFBLFVBQUU7QUFBQSxVQUFjLE1BQ2Q7QUFBQSxZQUFFO0FBQUEsWUFBWSxNQUNaLEVBQUUsUUFBUTtBQUFBLGNBQ1IsQ0FBQyxNQUFNLE9BQU8sY0FBYyxhQUFhLEdBQUcsTUFBTTtBQUFBLFlBQzFFLENBQXVCO0FBQUEsVUFDdkI7QUFBQSxRQUNBO0FBQUEsTUFDQTtBQUtNLFVBQUksVUFBVTtBQUFBLFFBQ1o7QUFBQSxRQUNBLFlBQVksTUFBTSxJQUFJLEVBQUU7QUFBQSxRQUN4QixhQUFhO0FBQUEsTUFDckI7QUFFTSxVQUFJLE1BQU0sZ0JBQWdCLE1BQU0sUUFBUTtBQUN0QyxrQkFBVSxDQUFDLE1BQU0sZ0JBQWdCLEVBQUMsR0FBSSxHQUFHLE9BQU8sRUFBRSxLQUFJO0FBQUEsTUFDeEQ7QUFFQSxhQUFPLFdBQVcsTUFBTSxlQUFlLEdBQUcsT0FBTztBQUFBLElBQ25EO0FBRUEsYUFBUyxTQUFTLFlBQVksVUFBVTtBQUN0QyxZQUFNLFFBQVEsV0FDVixFQUFFLEdBQUcsY0FBYyxPQUFPLEdBQUcsTUFBTSxXQUFXLFdBQVcsTUFBSyxJQUM5RDtBQUVKLFlBQU0sT0FBTztBQUFBLFFBQ1gsS0FBSyxXQUFXLFlBQVk7QUFBQSxRQUM1QixLQUFLO0FBQUEsUUFDTCxPQUFPLG1CQUFtQjtBQUFBLFFBQzFCLE9BQU8sTUFBTTtBQUFBLFFBQ2IsT0FBTyxXQUFXLFVBQVUsU0FBUyxXQUFXLFFBQVE7QUFBQTtBQUFBLFFBRXhELE1BQU07QUFBQSxRQUNOLEdBQUc7QUFBQSxRQUNILElBQUksV0FBVyxNQUFNLFVBQVUsUUFBUTtBQUFBLFFBQ3ZDLFdBQVcsTUFBTTtBQUFBLFFBQ2pCLGNBQWMsTUFBTTtBQUFBLFFBQ3BCLGtCQUFrQixlQUFlLFFBQVEsTUFBTSxhQUFhO0FBQUEsUUFDNUQsVUFBVSxNQUFNO0FBQUEsUUFDaEIsVUFBVSxNQUFNO0FBQUEsUUFDaEIsR0FBRyxtQkFBbUI7QUFBQSxNQUM5QjtBQUVNLFVBQUksVUFBVTtBQUNaLGVBQU8sT0FBTyxNQUFNLE1BQU0sa0JBQWtCLElBQUksQ0FBQztBQUFBLE1BQ25EO0FBRUEsVUFBSSxDQUFDLGNBQWMsV0FBVztBQUM1QixZQUFJLE1BQU0sUUFBUSxLQUFLLEtBQUssR0FBRztBQUM3QixlQUFLLFFBQVEsQ0FBQyxHQUFHLEtBQUssT0FBTyxtQkFBbUI7QUFBQSxRQUNsRCxPQUFPO0FBQ0wsZUFBSyxTQUFTO0FBQUEsUUFDaEI7QUFBQSxNQUNGO0FBRUEsYUFBTyxFQUFFLFNBQVMsSUFBSTtBQUFBLElBQ3hCO0FBRUEsYUFBUyxRQUFRLEdBQUc7QUFDbEIsVUFBSSxnQkFBZ0IsTUFBTTtBQUN4QixxQkFBYSxXQUFXO0FBQ3hCLHNCQUFjO0FBQUEsTUFDaEI7QUFDQSxVQUFJLG9CQUFvQixNQUFNO0FBQzVCLHFCQUFhLGVBQWU7QUFDNUIsMEJBQWtCO0FBQUEsTUFDcEI7QUFFQSxVQUFJLEdBQUcsUUFBUSxXQUFZO0FBRTNCLG9CQUFjLEVBQUUsT0FBTyxTQUFTLEVBQUU7QUFHbEMsdUJBQWlCO0FBQ2pCLDBCQUFvQixXQUFXO0FBRS9CLFVBQUksQ0FBQyxNQUFNLFFBQVEsVUFBVSxDQUFDLGFBQWEsbUJBQW1CLFFBQVE7QUFDcEUsY0FBTSxNQUFLO0FBQUEsTUFDYjtBQUVBLFVBQUksTUFBTSxhQUFhLFFBQVE7QUFDN0IsWUFBSSxhQUFhLENBQUMsT0FBTyxPQUFPO0FBTTlCLG9CQUFVLENBQUM7QUFBQSxRQUNiLE9BQU87QUFDTCx3QkFBYyxXQUFXLE1BQU07QUFDN0IsMEJBQWM7QUFDZCxtQkFBTyxXQUFXLEtBQUs7QUFBQSxVQUN6QixHQUFHLE1BQU0sYUFBYTtBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxhQUFTLGNBQWMsS0FBSyxpQkFBaUI7QUFDM0MsVUFBSSxXQUFXLFVBQVUsS0FBSztBQUM1QixZQUFJLG9CQUFvQixNQUFNO0FBQzVCLHVCQUFhLGVBQWU7QUFDNUIsNEJBQWtCO0FBQUEsUUFDcEI7QUFFQSxtQkFBVyxRQUFRO0FBRW5CLFlBQ0UsbUJBQ0EsTUFBTSxrQkFBa0IsS0FDeEIsTUFBTSxrQkFBa0IsS0FDeEI7QUFDQSxlQUFLLGNBQWMsR0FBRztBQUFBLFFBQ3hCLE9BQU87QUFDTCw0QkFBa0IsV0FBVyxNQUFNO0FBQ2pDLDhCQUFrQjtBQUNsQixpQkFBSyxjQUFjLEdBQUc7QUFBQSxVQUN4QixHQUFHLE1BQU0sYUFBYTtBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxhQUFTLGlCQUFpQixLQUFLLGFBQWEsVUFBVTtBQUNwRCx1QkFBaUIsYUFBYTtBQUU5QixVQUFJLE1BQU0sVUFBVTtBQUNsQixzQkFBYyxLQUFLLElBQUk7QUFFdkIsWUFBSSxlQUFlLGdCQUFnQjtBQUNqQyw4QkFBb0I7QUFBQSxRQUN0QjtBQUVBLFlBQUksQ0FBQyxZQUFhLFFBQU8sR0FBRztBQUFBLE1BQzlCO0FBQUEsSUFDRjtBQUVBLGFBQVMsT0FBTyxLQUFLLFlBQVksZUFBZTtBQUM5QyxVQUNFLE1BQU0sYUFBYSxVQUNsQixDQUFDLGNBQWMsQ0FBQyxNQUFNLFFBQVEsU0FBUyxDQUFDLFlBQ3pDO0FBQ0E7QUFBQSxNQUNGO0FBRUEsVUFBSSxNQUFNLGFBQWEsT0FBTztBQUM1QixhQUFLLGFBQWE7QUFBQSxNQUNwQixPQUFPO0FBQ0wsY0FBTSxhQUFhLFFBQVE7QUFDM0IsOEJBQXNCLFFBQVE7QUFBQSxNQUNoQztBQUVBLFVBQ0UsUUFBUSxNQUNSLENBQUMsTUFBTSxZQUNQLFdBQVcsTUFBTSxXQUFXLEtBQzVCLENBQUMsa0JBQ0QsUUFBUSxlQUFlLE1BQU0sV0FBVyxNQUFNLENBQUMsQ0FBQyxHQUNoRDtBQUNBLGNBQU07QUFBQSxNQUNSO0FBRUEsWUFBTSxnQkFBZ0IsV0FBVyxNQUFNO0FBQ3JDLFlBQUksS0FBSyxNQUFPLE1BQUssUUFBUTtBQUFBLE1BQy9CLEdBQUcsRUFBRTtBQUVMLFVBQUksYUFBYSxLQUFNLGNBQWEsUUFBUTtBQUM1QyxpQkFBVztBQUVYO0FBQUEsUUFDRTtBQUFBLFFBQ0E7QUFBQSxRQUNBLENBQUMsSUFBSSxZQUFZO0FBQ2YsZUFDRyxjQUFjLE1BQU0sUUFBUSxTQUFTLGVBQ3RDLGFBQWEsZUFDYjtBQUNBLHlCQUFhLFFBQVE7QUFFckIsZ0JBQUksT0FBTyxPQUFPLFdBQVksSUFBRTtBQUdoQyxrQ0FBc0IsUUFBUTtBQUU5QixxQkFBUyxNQUFNO0FBQ2Isb0JBQU0sYUFBYSxRQUFRO0FBRTNCLGtCQUFJLE1BQU0sU0FBUyxPQUFPO0FBQ3hCLG9CQUFJLFlBQVk7QUFDZCxzQkFBSSxLQUFLLE1BQU8sV0FBUztBQUFBLGdCQUMzQixXQUFXLEtBQUssT0FBTztBQUNyQiw2QkFBVyxJQUFJO0FBQUEsZ0JBQ2pCLE9BQU87QUFDTCx1QkFBSyxRQUFRO0FBQUEsZ0JBQ2Y7QUFBQSxjQUNGO0FBRUEsa0JBQUksT0FBTyxZQUFZLFlBQVk7QUFDakMseUJBQVMsTUFBTTtBQUNiLDBCQUFRLEtBQUs7QUFBQSxnQkFDZixDQUFDO0FBQUEsY0FDSDtBQUVBLGtCQUFJLE9BQU8sa0JBQWtCLFlBQVk7QUFDdkMseUJBQVMsTUFBTTtBQUNiLGdDQUFjLEtBQUs7QUFBQSxnQkFDckIsQ0FBQztBQUFBLGNBQ0g7QUFBQSxZQUNGLENBQUM7QUFBQSxVQUNIO0FBQUEsUUFDRjtBQUFBLFFBQ0EsTUFBTTtBQUNKLGVBQ0csY0FBYyxNQUFNLFFBQVEsU0FBUyxlQUN0QyxhQUFhLGVBQ2I7QUFDQSx5QkFBYSxRQUFRO0FBQ3JCLGtCQUFNLGFBQWEsUUFBUTtBQUMzQixrQ0FBc0IsUUFBUTtBQUFBLFVBQ2hDO0FBRUEsY0FBSSxLQUFLLE1BQU8sTUFBSyxRQUFRO0FBQUEsUUFDL0I7QUFBQSxNQUNSO0FBQUEsSUFDSTtBQUtBLGFBQVMsMEJBQTBCO0FBQ2pDO0FBQUE7QUFBQSxRQUVFLG9CQUFvQixVQUFVO0FBQUEsUUFFOUIsV0FBVyxNQUFNLE1BQU0sU0FBTyxRQUFRLFFBQVEsT0FBTyxRQUFRLFFBQVE7QUFBQSxRQUNyRTtBQUNBLGVBQU87QUFBQSxNQUNUO0FBSUEsYUFBTyxJQUFJLE1BQU0sZUFBZTtBQUVoQyxhQUFPO0FBQUEsSUFDVDtBQUVBLGFBQVMsVUFBVTtBQUNqQixhQUFPO0FBQUEsUUFDTDtBQUFBLFFBQ0E7QUFBQSxVQUNFLEtBQUs7QUFBQSxVQUNMLE9BQU8saUJBQWlCO0FBQUEsVUFDeEIsT0FBTyxNQUFNO0FBQUEsVUFDYixZQUFZLEtBQUs7QUFBQSxVQUNqQixLQUFLLENBQUMsTUFBTTtBQUFBLFVBQ1osT0FBTyxNQUFNLGdCQUFnQixDQUFDLFVBQVUsU0FBUyxDQUFDLE1BQU07QUFBQSxVQUN4RCxRQUFRLE1BQU07QUFBQSxVQUNkLE1BQU0sTUFBTTtBQUFBLFVBQ1osUUFBUSxNQUFNO0FBQUEsVUFDZCxNQUFNLGNBQWM7QUFBQSxVQUNwQixlQUFlO0FBQUEsVUFDZixXQUFXO0FBQUEsVUFDWCxTQUFTO0FBQUEsVUFDVCxnQkFBZ0IsTUFBTTtBQUFBLFVBQ3RCLFFBQVEsWUFBWTtBQUFBLFVBQ3BCLGdCQUFnQixNQUFNO0FBQUEsVUFDdEIsZ0JBQWdCLE1BQU07QUFBQSxVQUN0QixvQkFBb0IsTUFBTTtBQUFBLFVBQzFCLG9CQUFvQjtBQUFBLFVBQ3BCLGlCQUFpQjtBQUFBLFVBQ2pCLGNBQWM7QUFBQSxVQUNkLGNBQWM7QUFBQSxVQUNkLFFBQVE7QUFBQTtBQUFBLFVBRVIsR0FBSSxNQUFNLFFBQ047QUFBQSxZQUNFLGdCQUFnQjtBQUFBLFlBQ2hCLGdCQUFnQjtBQUFBLFVBQ2hDLElBQ2MsQ0FBQTtBQUFBLFFBQ2Q7QUFBQSxRQUNRO0FBQUEsTUFDUjtBQUFBLElBQ0k7QUFFQSxhQUFTLGlCQUFpQixHQUFHO0FBQzNCLHlCQUFtQixDQUFDO0FBQ3BCLGdCQUFTO0FBQUEsSUFDWDtBQUVBLGFBQVMsYUFBYTtBQUNwQiwyQkFBb0I7QUFBQSxJQUN0QjtBQUVBLGFBQVMsbUJBQW1CLEdBQUc7QUFDN0IsV0FBSyxDQUFDO0FBQ04sZ0JBQVUsT0FBTyxNQUFLO0FBQ3RCLHlCQUFtQixRQUFRO0FBTzNCLFVBQUksR0FBRyxTQUFTLEdBQUcsS0FBSztBQUN0QixlQUFPLFNBQVMsT0FBTyxTQUFTLENBQUM7QUFBQSxNQUNuQztBQUFBLElBQ0Y7QUFFQSxhQUFTLGtCQUFrQixHQUFHO0FBQzVCLFdBQUssQ0FBQztBQUNOLGVBQVMsTUFBTTtBQUNiLDJCQUFtQixRQUFRO0FBQUEsTUFDN0IsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQVk7QUFDbkIsWUFBTSxVQUFVO0FBQUEsUUFDZDtBQUFBLFVBQ0U7QUFBQSxVQUNBO0FBQUEsWUFDRSxPQUFPLFlBQVksTUFBTSxXQUFXLEtBQUs7QUFBQSxZQUN6QyxHQUFHLGdCQUFnQjtBQUFBLFlBQ25CLEtBQUssTUFBTSxVQUFVO0FBQUEsWUFDckIsTUFBTSxjQUFjO0FBQUEsWUFDcEIsUUFBUTtBQUFBLFlBQ1IsU0FBUyxzQkFBc0I7QUFBQSxZQUMvQixhQUFhO0FBQUEsWUFDYixRQUFRO0FBQUEsWUFDUixZQUFZLFdBQVcsTUFBTSxXQUFXO0FBQUEsWUFDeEMsR0FBRyxNQUFNLFdBQVcsVUFBVTtBQUFBLFlBQzlCLFNBQVM7QUFBQSxZQUNULFFBQVE7QUFBQSxVQUNwQjtBQUFBLFVBQ1U7QUFBQSxZQUNFLEdBQUc7QUFBQSxZQUNILFlBQVksTUFBTSxNQUFNLFdBQVcsSUFBSTtBQUFBLFlBQ3ZDLFFBQVE7QUFBQSxZQUNSLE9BQU87QUFBQSxZQUNQLFFBQVEsTUFBTSxrQkFDVixNQUFNLFNBQ04sTUFBTTtBQUNKLG9CQUFNLFdBQVc7QUFBQSxnQkFDZjtBQUFBLGdCQUNBO0FBQUEsa0JBQ0UsT0FDRSw0QkFDQyxNQUFNLFVBQVUsU0FBUyxTQUFTLE1BQU0sS0FBSyxLQUFLO0FBQUEsa0JBQ3JELE1BQU07QUFBQSxrQkFDTixVQUFVO0FBQUEsa0JBQ1YsU0FBUztBQUFBLGdCQUMvQjtBQUFBLGdCQUNvQixHQUFHLEtBQUssTUFBTTtBQUFBLGNBQ2xDO0FBRWtCLHFCQUFPLE1BQU0sV0FBVyxTQUNwQixDQUFDLEdBQUcsTUFBTSxPQUFNLEdBQUksUUFBUSxJQUM1QixDQUFDLFFBQVE7QUFBQSxZQUNmO0FBQUEsVUFDaEI7QUFBQSxRQUNBO0FBQUEsTUFDQTtBQUVNLFVBQUksS0FBSyxPQUFPO0FBQ2QsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsWUFDRTtBQUFBLFlBQ0E7QUFBQSxjQUNFLEtBQUs7QUFBQSxjQUNMLE9BQU8saUJBQWlCLFFBQVE7QUFBQSxjQUNoQyxPQUFPLE1BQU07QUFBQSxjQUNiLFNBQVM7QUFBQSxjQUNULGlCQUFpQjtBQUFBLFlBQy9CO0FBQUEsWUFDWSxjQUFhO0FBQUEsVUFDekI7QUFBQSxRQUNBO0FBQUEsTUFDTTtBQUVBLGFBQU87QUFBQSxRQUNMO0FBQUEsUUFDQTtBQUFBLFVBQ0UsS0FBSztBQUFBLFVBQ0wsWUFBWSxPQUFPO0FBQUEsVUFDbkIsVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUFBO0FBQUE7QUFBQTtBQUFBLFVBSW5DLFNBQVM7QUFBQSxVQUNULGdCQUFnQjtBQUFBLFVBQ2hCLGdCQUFnQixNQUFNO0FBQUEsVUFDdEIsb0JBQW9CLE1BQU07QUFBQSxVQUMxQixnQkFBZ0IsTUFBTTtBQUFBLFVBQ3RCLGNBQWM7QUFBQSxVQUNkLGNBQWM7QUFBQSxVQUNkLFFBQVE7QUFBQSxVQUNSLFFBQVE7QUFBQSxRQUNsQjtBQUFBLFFBQ1EsTUFDRTtBQUFBLFVBQ0U7QUFBQSxVQUNBO0FBQUEsWUFDRSxPQUNFLHNCQUNDLGNBQWMsUUFBUSxtQ0FBbUMsT0FDekQsbUJBQW1CLFFBQVEsK0JBQStCO0FBQUEsVUFDM0U7QUFBQSxVQUNZO0FBQUEsUUFDWjtBQUFBLE1BQ0E7QUFBQSxJQUNJO0FBRUEsYUFBUyxtQkFBbUIsR0FBRztBQUM3Qix5QkFBbUIsQ0FBQztBQUVwQixVQUFJLFVBQVUsVUFBVSxNQUFNO0FBWTVCLGNBQU0sZ0JBQ0osQ0FBQyxHQUFHLFNBQVMsR0FBRyxVQUNoQixDQUFDLE1BQU0sWUFDTixNQUFNLFdBQ0osRUFBRSxLQUFLLFFBQVEsS0FBSyxNQUFNLEtBQ3hCLEVBQUUsU0FBUyxXQUFXLEVBQUUsV0FBVyxLQUNwQyxNQUFNLFFBQVEsTUFBTTtBQUFBLFVBQ2xCO0FBQUEsUUFDaEIsSUFDYztBQUVOLGtCQUFVLE1BQU0sc0JBQXNCLGFBQWE7QUFBQSxNQUNyRDtBQUVBLFlBQU0sUUFBUSxRQUFRO0FBQUEsSUFDeEI7QUFFQSxhQUFTLGFBQWEsR0FBRztBQUN2QixnQkFBUztBQUNULFVBQUksQ0FBQyxNQUFNLFFBQVEsTUFBTyxNQUFLLFFBQVEsQ0FBQztBQUN4QyxzQkFBZTtBQUFBLElBQ2pCO0FBRUEsYUFBUyxlQUFlO0FBQ3RCLFlBQU0sS0FBSyxTQUFTO0FBQ3BCLFdBQ0csT0FBTyxRQUFRLEdBQUcsT0FBTyxNQUFNLFVBQVUsVUFDMUMsVUFBVSxVQUFVLFFBQ3BCLFVBQVUsVUFBVSxJQUNwQjtBQUNBLGtCQUFVLE1BQU0sTUFBSztBQUFBLE1BQ3ZCO0FBRUEsMkJBQW9CO0FBQUEsSUFDdEI7QUFFQSxhQUFTLFVBQVUsR0FBRztBQUNwQixVQUFJLE9BQU8sTUFBTztBQUVsQixzQkFBZTtBQUNmLG1CQUFhO0FBRWIsa0JBQVksUUFBUTtBQUVwQixVQUFJLEtBQUssT0FBTztBQUtkLFlBQUksTUFBTSxPQUFRLEdBQUUsaUJBQWlCO0FBQ3JDLGFBQUssUUFBUTtBQUNiLGdCQUFRLE9BQU8sS0FBSyxDQUFDO0FBQUEsTUFDdkI7QUFFQSxVQUFJLENBQUMsTUFBTSxRQUFRLE9BQU87QUFDeEIsWUFBSSxhQUFhLE1BQU07QUFDckIsdUJBQWEsUUFBUTtBQUNyQixxQkFBVztBQUFBLFFBQ2I7QUFFQSxZQUFJLE1BQU0sYUFBYSxPQUFPO0FBQzVCLGVBQUssYUFBYTtBQUNsQixnQkFBTSxhQUFhLFFBQVE7QUFDM0IsZ0NBQXNCLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBS0EsYUFBUyxpQkFBaUIsSUFBSTtBQUM1QixVQUFJLE9BQU8sUUFBUSxPQUFPLE9BQVEsUUFBTztBQUV6QyxZQUFNLGNBQ0osUUFBUSxVQUFVLE9BQU8sUUFBUSxNQUFNLFlBQVk7QUFFckQsVUFDRyxNQUFNLFdBQVcsVUFBVSxRQUMxQixNQUFNLFdBQVcsTUFBTSxTQUFTLEVBQUUsS0FDbkMsZ0JBQWdCLFFBQVEsWUFBWSxTQUFTLEVBQUUsR0FDaEQ7QUFDQSxlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksY0FBYyxlQUFlLEVBQUU7QUFDbkMsYUFBTyxnQkFBZ0IsVUFBVSxnQkFBZ0IsTUFBTTtBQUNyRCxZQUFJLGdCQUFnQixNQUFPLFFBQU87QUFDbEMsc0JBQWMsZUFBZSxXQUFXO0FBQUEsTUFDMUM7QUFFQSxhQUFPO0FBQUEsSUFDVDtBQUVBLFVBQU0sRUFBRSxpQkFBaUIsV0FBVyxXQUFXLG9CQUFtQixJQUNoRSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0EsU0FBUyxNQUNQLENBQUMsYUFBYSxDQUFDLGNBQWMsQ0FBQyxLQUFLLFNBQVMsTUFBTSxTQUFTO0FBQUEsTUFDN0QsTUFBTTtBQUFBLE1BQ04sU0FBUyxTQUFPLGNBQWMsQ0FBQyxpQkFBaUIsSUFBSSxhQUFhO0FBQUEsTUFDakUsTUFBTTtBQUFBLElBQ2QsQ0FBTztBQUVILGFBQVMsZUFBZSxLQUFLO0FBQzNCLFVBQ0UsTUFBTSxhQUFhLFVBQ25CLFVBQVUsU0FDVixDQUFDLG1CQUFrQixHQUNuQjtBQUNBO0FBQUEsTUFDRjtBQUVBLG1CQUFhO0FBQ2IscUJBQWUsS0FBSyxJQUFHO0FBQ3ZCLFVBQUksaUJBQWlCO0FBS3JCLFVBQUksTUFBTSxhQUFhLFFBQVE7QUFDN0IsZUFBTyxXQUFXLEtBQUs7QUFBQSxNQUN6QixPQUFPO0FBQ0wsYUFBSyxRQUFRO0FBQ2IsZ0JBQVEsT0FBTyxLQUFLLEdBQUc7QUFBQSxNQUN6QjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFVBQVUsR0FBRztBQUNwQixVQUFJLENBQUMsTUFBTSxTQUFTLE1BQU87QUFFM0Isc0JBQWU7QUFDZixtQkFBYTtBQUViLFVBQUksTUFBTSxPQUFRLEdBQUUsaUJBQWlCO0FBRXJDLFVBQUksV0FBVztBQUNiLGNBQU0saUJBQWlCLENBQUM7QUFPeEIsY0FBTSxNQUFLO0FBS1gsZUFBTyxRQUFRO0FBQ2Ysa0JBQVUsT0FBTyxLQUFLLENBQUM7QUFFdkIsaUJBQVMsTUFBTTtBQUNiLGdCQUFNLE1BQUs7QUFBQSxRQUNiLENBQUM7QUFBQSxNQUNILE9BQU87QUFDTCxjQUFNLE1BQUs7QUFBQSxNQUNiO0FBRUEsVUFBSSxNQUFNLGFBQWEsUUFBUTtBQUM3QixlQUFPLFdBQVcsS0FBSztBQUFBLE1BQ3pCLFdBQVcsQ0FBQyxVQUFVLFNBQVMsbUJBQWtCLEdBQUk7QUFDbkQsYUFBSyxRQUFRO0FBQ2IsZ0JBQVEsT0FBTyxLQUFLLENBQUM7QUFBQSxNQUN2QjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFVBQVUsR0FBRztBQUNwQixVQUFJLE9BQU8sT0FBTztBQUNoQixZQUFJLE1BQU0sT0FBUSxHQUFFLGlCQUFpQjtBQUNyQyxlQUFPLFFBQVE7QUFDZixrQkFBVSxPQUFPLEtBQUssQ0FBQztBQUFBLE1BQ3pCO0FBRUEsZ0JBQVUsQ0FBQztBQUFBLElBQ2I7QUFFQSxhQUFTLGtCQUFrQjtBQUN6QixVQUFJLE1BQU0sVUFBVTtBQUNsQjtBQUFBLFVBQ0UsQ0FBQyxNQUFNLFlBQVksTUFBTSxhQUFhLFdBQVcsTUFBTSxXQUFXLElBQzdELGVBQWUsTUFBTSxXQUFXLE1BQU0sQ0FBQyxDQUFDLEtBQUssS0FDOUM7QUFBQSxVQUNKO0FBQUEsVUFDQTtBQUFBLFFBQ1Y7QUFBQSxNQUNNO0FBQUEsSUFDRjtBQUVBLGFBQVMsV0FBVyxNQUFNO0FBQ3hCLFVBQUksbUJBQW1CO0FBRXZCLFVBQUksTUFBTTtBQUNSLFlBQUksV0FBVyxNQUFNLFdBQVcsR0FBRztBQUNqQyxnQkFBTSxNQUFNLGVBQWUsTUFBTSxXQUFXLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELDZCQUFtQixNQUFNLFFBQVE7QUFBQSxZQUFVLE9BQ3pDLFlBQVksZUFBZSxNQUFNLENBQUMsR0FBRyxHQUFHO0FBQUEsVUFDcEQ7QUFBQSxRQUNRO0FBRUEsZ0NBQXdCLGdCQUFnQjtBQUFBLE1BQzFDO0FBRUEscUJBQWUsZ0JBQWdCO0FBQy9CLDZCQUF1QixxQkFBcUI7QUFBQSxJQUM5QztBQUVBLGFBQVMsYUFBYSxXQUFXLFdBQVc7QUFDMUMsVUFBSSxLQUFLLFNBQVMsQ0FBQyxNQUFNLGFBQWEsT0FBTztBQUMzQyxnQ0FBd0IsSUFBSSxJQUFJO0FBRWhDLGlCQUFTLE1BQU07QUFDYixjQUFJLEtBQUssU0FBUyxDQUFDLE1BQU0sYUFBYSxPQUFPO0FBQzNDLGdCQUFJLFlBQVksV0FBVztBQUN6QixzQ0FBdUI7QUFBQSxZQUN6QixPQUFPO0FBQ0wseUJBQVcsSUFBSTtBQUFBLFlBQ2pCO0FBQUEsVUFDRjtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBRUEsYUFBUyxxQkFBcUI7QUFDNUIsVUFBSSxDQUFDLE9BQU8sTUFBTyxTQUFRLE9BQU8sZUFBYztBQUFBLElBQ2xEO0FBRUEsYUFBUyxtQkFBbUIsR0FBRztBQUk3QixVQUFJLE1BQU0sVUFBVSxFQUFFLG1CQUFtQixLQUFNLE1BQUssQ0FBQztBQUNyRCxXQUFLLGFBQWEsQ0FBQztBQUNuQixZQUFNLGVBQWU7QUFHckIsVUFBSSxDQUFDLFdBQVksT0FBTSxpQkFBaUIsQ0FBQztBQUFBLElBQzNDO0FBRUEsYUFBUyxtQkFBbUIsR0FBRztBQUM3QixVQUFJLE1BQU0sVUFBVSxFQUFFLG1CQUFtQixLQUFNLE1BQUssQ0FBQztBQUNyRCxXQUFLLGFBQWEsQ0FBQztBQUNuQixZQUFNLGVBQWU7QUFNckIsWUFBTSxrQkFBa0IsR0FBRyxlQUFlO0FBQUEsSUFDNUM7QUFFQSxhQUFTLGlCQUFpQjtBQUN4QixrQkFDRSxDQUFDLEdBQUcsU0FBUyxHQUFHLFVBQVUsTUFBTSxhQUFhLFdBQ3pDLFFBQ0EsTUFBTSxhQUFhLFdBQ2xCLE1BQU0sV0FDSCxtQkFBa0IsS0FDbEIsTUFBTSxhQUFhLFVBQ25CLENBQUMsVUFBVSxRQUNYO0FBRVYsK0JBQ0UsR0FBRyxTQUFTLEdBQUcsT0FBTyxhQUFhLE1BQU0sV0FDckMsU0FDQSxNQUFNO0FBQUEsSUFDZDtBQUVBLG1CQUFlLGNBQWM7QUFDN0IsY0FBVSxrQkFBa0I7QUFFNUIsUUFDRSxDQUFDLE1BQU0sb0JBQ1AsTUFBTSxjQUNOLE1BQU0sYUFBYSxRQUNuQjtBQUNBLGdCQUFVLE1BQU07QUFHZCwwQkFBa0IsQ0FBQyx3QkFBdUI7QUFBQSxNQUM1QyxDQUFDO0FBQUEsSUFDSDtBQUVBLG1CQUFjO0FBRWQsb0JBQWdCLE1BQU07QUFDcEIsVUFBSSxnQkFBZ0IsS0FBTSxjQUFhLFdBQVc7QUFDbEQsVUFBSSxvQkFBb0IsS0FBTSxjQUFhLGVBQWU7QUFBQSxJQUM1RCxDQUFDO0FBR0QsV0FBTyxPQUFPLE9BQU87QUFBQSxNQUNuQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLGdCQUFnQixNQUFNLFlBQVk7QUFBQSxNQUNsQztBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0Esa0JBQWtCLElBQUksU0FBUyxpQkFBaUIsTUFBTSxHQUFHLElBQUksTUFBTTtBQUFBLE1BQ25FLGdCQUFnQixJQUFJLFNBQVMsZUFBZSxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3pELGdCQUFnQixJQUFJLFNBQVMsZUFBZSxNQUFNLEdBQUcsSUFBSTtBQUFBLElBQy9ELENBQUs7QUFFRCxXQUFPLE9BQU8sT0FBTztBQUFBLE1BQ25CO0FBQUEsTUFFQSxZQUFZO0FBQUEsUUFDVixNQUNFLCtDQUErQyxNQUFNLFdBQVcsS0FBSyxLQUFLLHdCQUN4RCxNQUFNLFdBQVcsS0FBSyxLQUFLLG9CQUMvQixNQUFNLFdBQVcsYUFBYSxRQUFRO0FBQUEsTUFDOUQ7QUFBQSxNQUVNO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFFQSxlQUFlO0FBQUEsUUFDYixNQUNHLENBQUMsTUFBTSxnQkFBZ0IsU0FBUyxTQUNqQyxPQUFPLFdBQVcsVUFBVSxZQUM1QixXQUFXLE1BQU0sV0FBVyxLQUM1QixtQkFBbUIsTUFBTSxZQUFZO0FBQUEsTUFDL0M7QUFBQSxNQUVNLGlCQUFpQixNQUFNO0FBQ3JCLFlBQ0UsTUFBTSxTQUFTLFVBQ2QsT0FBTztBQUFBLFFBQ04sQ0FBQyxVQUFVLFNBQ1gsbUJBQWtCLElBQ3BCO0FBQ0EsaUJBQU8sWUFBWSxVQUFTLElBQUssUUFBTztBQUFBLFFBQzFDLFdBQVcsTUFBTSxjQUFjO0FBRTdCLGdCQUFNLGVBQWU7QUFBQSxRQUN2QjtBQUFBLE1BQ0Y7QUFBQSxNQUVBLGVBQWU7QUFBQSxRQUNiLFVBQVUsR0FBRztBQUlYLDBCQUFlO0FBQ2YsdUJBQWE7QUFDYixnQkFBTSxpQkFBaUIsQ0FBQztBQUFBLFFBQzFCO0FBQUEsUUFDQSxXQUFXLEdBQUc7QUFDWixnQkFBTSxrQkFBa0IsR0FBRyxNQUFNO0FBQy9CLDRCQUFlO0FBQ2Ysc0JBQVUsQ0FBQztBQUFBLFVBQ2IsQ0FBQztBQUFBLFFBQ0g7QUFBQSxRQUNBLFFBQVEsR0FBRztBQUVULGtCQUFRLENBQUM7QUFFVCxjQUFJLENBQUMsYUFBYSxLQUFLLE9BQU87QUFNNUIsZ0JBQ0UsY0FDQSxLQUFLLElBQUcsSUFBSyxnQkFDVixNQUFNLHVCQUF1QixTQUMxQixPQUFPLE1BQU0sa0JBQWtCLElBQy9CLE1BQ047QUFDQSwyQkFBYTtBQUNiLG9CQUFNLE1BQUs7QUFDWDtBQUFBLFlBQ0Y7QUFFQSxzQkFBVSxDQUFDO0FBQ1gsc0JBQVUsT0FBTyxNQUFLO0FBQ3RCO0FBQUEsVUFDRjtBQUVBLG9CQUFVLENBQUM7QUFBQSxRQUNiO0FBQUEsUUFDQSxnQkFBZ0I7QUFBQSxRQUNoQixnQkFBZ0I7QUFBQSxNQUN4QjtBQUFBLE1BRU0sWUFBWSxnQkFBYztBQUN4QixjQUFNLFFBQVEsYUFBWTtBQUMxQixjQUFNLFdBQVcsZUFBZSxRQUFRLENBQUMsT0FBTyxTQUFTLENBQUM7QUFFMUQsWUFBSSxNQUFNLFVBQVU7QUFDbEIsZ0JBQU0sS0FBSyxTQUFTLFlBQVksUUFBUSxDQUFDO0FBQUEsUUFDM0MsT0FTSztBQUNILGdCQUFNLFFBQVEsV0FDVixFQUFFLEdBQUcsY0FBYyxPQUFPLEdBQUcsTUFBTSxXQUFXLFdBQVcsTUFBSyxJQUM5RDtBQUVKLGdCQUFNLE9BQU87QUFBQSxZQUNYLEtBQUssV0FBVyxZQUFZO0FBQUEsWUFDNUIsS0FBSztBQUFBLFlBQ0wsT0FBTztBQUFBLFlBQ1AsT0FBTyxpQkFBaUI7QUFBQSxZQUN4QixVQUFVO0FBQUEsWUFDVixrQkFBa0IsZUFBZSxRQUFRLE1BQU0sYUFBYTtBQUFBLFlBQzVELEdBQUc7QUFBQSxZQUNILFVBQVUsTUFBTTtBQUFBLFlBQ2hCLElBQUksV0FBVyxNQUFNLFVBQVUsUUFBUTtBQUFBLFlBQ3ZDLFdBQVc7QUFBQSxZQUNYLFNBQVM7QUFBQSxZQUNULFlBQVk7QUFBQSxVQUN4QjtBQUVVLGNBQUksVUFBVTtBQUNaLG1CQUFPLE9BQU8sTUFBTSxNQUFNLGtCQUFrQixJQUFJLENBQUM7QUFBQSxVQUNuRDtBQUVBLGdCQUFNLEtBQUssRUFBRSxTQUFTLElBQUksQ0FBQztBQUkzQixjQUNFLFlBQ0EsTUFBTSxTQUFTLFNBQ2YsT0FBTyxNQUFNLGlCQUFpQixZQUM5QixNQUFNLGFBQWEsV0FBVyxHQUM5QjtBQUNBLGtCQUFNO0FBQUEsY0FDSixFQUFFLFNBQVM7QUFBQSxnQkFDVCxPQUFPO0FBQUEsZ0JBQ1AsY0FBYyxNQUFNO0FBQUEsZ0JBQ3BCLFVBQVU7QUFBQSxnQkFDVixTQUFTO0FBQUEsY0FDekIsQ0FBZTtBQUFBLFlBQ2Y7QUFBQSxVQUNVO0FBQUEsUUFDRjtBQUVBLFlBQUksQ0FBQyxNQUFNLFNBQVM7QUFDbEIsZ0JBQU0sT0FBTyxTQUFRO0FBQ3JCLGNBQUksU0FBUyxRQUFRO0FBQ25CLGtCQUFNLE9BQU8sa0JBQWtCLE1BQU07QUFBQSxjQUFJLFdBQ3ZDLEVBQUUsVUFBVSxFQUFFLE9BQU8sVUFBVSxLQUFJLENBQUU7QUFBQSxZQUNuRDtBQUVZLGtCQUFNO0FBQUEsY0FDSjtBQUFBLGdCQUNFO0FBQUEsZ0JBQ0E7QUFBQSxrQkFDRSxPQUFPO0FBQUEsa0JBQ1A7QUFBQSxrQkFDQSxVQUFVLE1BQU07QUFBQSxnQkFDbEM7QUFBQSxnQkFDZ0I7QUFBQSxjQUNoQjtBQUFBLFlBQ0E7QUFBQSxVQUNVO0FBQUEsUUFDRjtBQUVBLGVBQU87QUFBQSxVQUNMO0FBQUEsVUFDQTtBQUFBLFlBQ0UsT0FBTztBQUFBLFlBQ1AsR0FBRyxNQUFNLFdBQVcsVUFBVTtBQUFBLFVBQzFDO0FBQUEsVUFDVTtBQUFBLFFBQ1Y7QUFBQSxNQUNNO0FBQUE7QUFBQTtBQUFBO0FBQUEsTUFLQSw0QkFBNEIsTUFBTSxNQUFNLHFCQUFxQjtBQUFBLE1BRTdELGdCQUFnQixNQUNkLENBQUMsTUFBTSxXQUNQLENBQUMsc0JBQXNCLFNBQ3ZCLENBQUMsTUFBTSxtQkFDSDtBQUFBLFFBQ0UsRUFBRSxPQUFPO0FBQUEsVUFDUCxPQUNFLDZCQUE2QixLQUFLLFFBQVEsZ0JBQWdCO0FBQUEsVUFDNUQsTUFBTSxrQkFBa0I7QUFBQSxRQUN4QyxDQUFlO0FBQUEsTUFDZixJQUNZO0FBQUEsSUFDWixDQUFLO0FBRUQsV0FBTyxTQUFTLEtBQUs7QUFBQSxFQUN2QjtBQUNGLENBQUM7IiwieF9nb29nbGVfaWdub3JlTGlzdCI6WzAsMSwyXX0=
