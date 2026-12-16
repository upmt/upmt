import { c as createComponent, h, F as hSlot, v as getCurrentInstance, bJ as hUniqueSlot, af as QIcon, n as useQuasar, H as useDarkProps, b as computed, K as useDark, bS as scrollTargetProp, s as shallowRef, w as watch, a2 as onMounted, as as onActivated, ar as onDeactivated, D as onBeforeUnmount, bT as getScrollTarget, bv as listenOpts, e as hMergeSlot, ab as useSizeProps, ac as createSizeStyle, r as ref, bi as ReactiveEffect, bk as toValue, bj as getTargetElement, bU as getVerticalScrollPosition, bV as getHorizontalScrollPosition, bW as bringGlobalNodesToFront, bX as addDetachedFullscreen, bY as History, bZ as removeDetachedFullscreen, ap as nextTick, at as vmIsDestroyed, b_ as vmHasRouter, by as isNumber, b$ as isDate, bz as isObject, c0 as injectMultipleProps, a6 as Fragment, bh as QCheckbox, bt as injectScopeProps, Q as QBtn, bs as QSeparator, bu as scopeOwnerKey } from "./index-CJavRn58.js";
import { Q as QList } from "./QList-RP3fj-pp.js";
import { u as useVirtualScrollProps, a as useVirtualScroll, c as commonVirtScrollPropsList, Q as QSelect } from "./QSelect-B6x_swbm.js";
const QTh = /* @__PURE__ */ createComponent({
  name: "QTh",
  props: {
    props: Object,
    colName: String,
    autoWidth: Boolean
  },
  emits: ["click"],
  setup(props, { slots, emit }) {
    const vm = getCurrentInstance();
    const $q = useQuasar();
    const onClick = (evt) => {
      emit("click", evt);
    };
    const onKeyup = (evt, col) => {
      if (evt.key === "Enter" || evt.key === " ") {
        props.props.sort(col);
        onClick(evt);
        evt.preventDefault();
      }
    };
    return () => {
      if (props.props === void 0) {
        return h(
          "th",
          {
            class: props.autoWidth ? "q-table--col-auto-width" : "",
            onClick
          },
          hSlot(slots.default)
        );
      }
      let col, child;
      const name = props.colName !== void 0 ? props.colName : vm.vnode.key;
      if (name !== null) {
        col = props.props.colsMap[name];
        if (col === void 0) return;
      } else {
        col = props.props.col;
      }
      if (col.sortable) {
        const action = col.align === "right" ? "unshift" : "push";
        child = hUniqueSlot(slots.default, []);
        child[action](
          h(QIcon, {
            class: col.__iconClass,
            name: $q.iconSet.table.arrowUp
          })
        );
      } else {
        child = hSlot(slots.default);
      }
      const data = {
        class: col.__thClass + (props.autoWidth ? " q-table--col-auto-width" : ""),
        style: col.headerStyle,
        onClick: (evt) => {
          if (col.sortable) props.props.sort(col);
          onClick(evt);
        }
      };
      if (col.sortable) {
        data.tabindex = 0;
        data["aria-sort"] = col.__ariaSort;
        data.onKeydown = (evt) => {
          if (evt.key === " ") evt.preventDefault();
        };
        data.onKeyup = (evt) => {
          onKeyup(evt, col);
        };
      }
      return h("th", data, child);
    };
  }
});
const separatorValues = ["horizontal", "vertical", "cell", "none"];
const QMarkupTable = /* @__PURE__ */ createComponent({
  name: "QMarkupTable",
  props: {
    ...useDarkProps,
    dense: Boolean,
    flat: Boolean,
    bordered: Boolean,
    square: Boolean,
    wrapCells: Boolean,
    separator: {
      type: String,
      default: "horizontal",
      validator: (v) => separatorValues.includes(v)
    }
  },
  setup(props, { slots }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const classes = computed(
      () => `q-markup-table q-table__container q-table__card q-table--${props.separator}-separator` + (isDark() ? " q-table--dark q-table__card--dark q-dark" : "") + (props.dense ? " q-table--dense" : "") + (props.flat ? " q-table--flat" : "") + (props.bordered ? " q-table--bordered" : "") + (props.square ? " q-table--square" : "") + (props.wrapCells ? "" : " q-table--no-wrap")
    );
    return () => h(
      "div",
      {
        class: classes.value,
        // horizontally scrollable region: keyboard users need a way in
        // (WCAG 2.1.1)
        tabindex: 0
      },
      [h("table", { class: "q-table" }, hSlot(slots.default))]
    );
  }
});
function getTableMiddle(props, content) {
  return h("div", props, [h("table", { class: "q-table" }, content)]);
}
const comps = {
  list: QList,
  table: QMarkupTable
};
const typeOptions = ["list", "table", "__qtable"];
const QVirtualScroll = /* @__PURE__ */ createComponent({
  name: "QVirtualScroll",
  props: {
    ...useVirtualScrollProps,
    type: {
      type: String,
      default: "list",
      validator: (v) => typeOptions.includes(v)
    },
    items: {
      type: Array,
      default: () => []
    },
    itemsFn: Function,
    itemsSize: Number,
    scrollTarget: scrollTargetProp
  },
  setup(props, { slots, attrs }) {
    let localScrollTarget;
    const rootRef = shallowRef(null);
    const virtualScrollLength = computed(
      () => props.itemsSize >= 0 && props.itemsFn !== void 0 ? Number.parseInt(props.itemsSize, 10) : Array.isArray(props.items) ? props.items.length : 0
    );
    const {
      virtualScrollSliceRange,
      localResetVirtualScroll,
      padVirtualScroll,
      onVirtualScrollEvt
    } = useVirtualScroll({
      virtualScrollLength,
      getVirtualScrollTarget,
      getVirtualScrollEl
    });
    const virtualScrollScope = computed(() => {
      if (virtualScrollLength.value === 0) {
        return [];
      }
      const mapFn = (item, i) => ({
        index: virtualScrollSliceRange.value.from + i,
        item
      });
      return props.itemsFn === void 0 ? props.items.slice(
        virtualScrollSliceRange.value.from,
        virtualScrollSliceRange.value.to
      ).map(mapFn) : props.itemsFn(
        virtualScrollSliceRange.value.from,
        virtualScrollSliceRange.value.to - virtualScrollSliceRange.value.from
      ).map(mapFn);
    });
    const classes = computed(
      () => "q-virtual-scroll q-virtual-scroll" + (props.virtualScrollHorizontal ? "--horizontal" : "--vertical") + (props.scrollTarget !== void 0 ? "" : " scroll")
    );
    const attributes = computed(
      () => props.scrollTarget !== void 0 ? {} : { tabindex: 0 }
    );
    watch(virtualScrollLength, () => {
      localResetVirtualScroll();
    });
    watch(
      () => props.scrollTarget,
      () => {
        unconfigureScrollTarget();
        configureScrollTarget();
      }
    );
    function getVirtualScrollEl() {
      const el = rootRef.value;
      return el === null ? null : el.$el || el;
    }
    function getVirtualScrollTarget() {
      return localScrollTarget;
    }
    function configureScrollTarget() {
      const el = getVirtualScrollEl();
      if (el === null) return;
      localScrollTarget = getScrollTarget(el, props.scrollTarget);
      localScrollTarget.addEventListener(
        "scroll",
        onVirtualScrollEvt,
        listenOpts.passive
      );
    }
    function unconfigureScrollTarget() {
      if (localScrollTarget !== void 0) {
        localScrollTarget.removeEventListener(
          "scroll",
          onVirtualScrollEvt,
          listenOpts.passive
        );
        localScrollTarget = void 0;
      }
    }
    function __getVirtualChildren() {
      let child = padVirtualScroll(
        props.type === "list" ? "div" : "tbody",
        virtualScrollScope.value.map(slots.default)
      );
      if (slots.before !== void 0) {
        child = slots.before().concat(child);
      }
      return hMergeSlot(slots.after, child);
    }
    localResetVirtualScroll();
    onMounted(() => {
      configureScrollTarget();
    });
    onActivated(() => {
      configureScrollTarget();
    });
    onDeactivated(() => {
      unconfigureScrollTarget();
    });
    onBeforeUnmount(() => {
      unconfigureScrollTarget();
    });
    return () => {
      if (slots.default === void 0) {
        console.error(
          "QVirtualScroll: default scoped slot is required for rendering"
        );
        return;
      }
      return props.type === "__qtable" ? getTableMiddle(
        {
          ref: rootRef,
          class: "q-table__middle " + classes.value,
          // scrollable region: keyboard users need a way in (WCAG 2.1.1)
          tabindex: 0
        },
        __getVirtualChildren()
      ) : h(
        comps[props.type],
        {
          ...attrs,
          ref: rootRef,
          class: [attrs.class, classes.value],
          ...attributes.value
        },
        __getVirtualChildren
      );
    };
  }
});
const getSizeStyle = /* @__PURE__ */ createSizeStyle({
  xs: 2,
  sm: 4,
  md: 6,
  lg: 10,
  xl: 14
});
function width(val) {
  return {
    transform: `scaleX(${val})`
  };
}
const QLinearProgress = /* @__PURE__ */ createComponent({
  name: "QLinearProgress",
  props: {
    ...useDarkProps,
    ...useSizeProps,
    value: {
      type: Number,
      default: 0
    },
    buffer: Number,
    color: String,
    trackColor: String,
    reverse: Boolean,
    stripe: Boolean,
    indeterminate: Boolean,
    query: Boolean,
    rounded: Boolean,
    animationSpeed: {
      type: [String, Number],
      default: 2100
    },
    instantFeedback: Boolean
  },
  setup(props, { slots }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const motion = computed(() => props.indeterminate || props.query);
    const style = computed(() => ({
      ...getSizeStyle(props.size),
      "--q-linear-progress-speed": `${props.animationSpeed}ms`
    }));
    const classes = computed(
      () => "q-linear-progress" + (props.color !== void 0 ? ` text-${props.color}` : "") + (props.reverse || props.query ? " q-linear-progress--reverse" : "") + (props.rounded ? " rounded-borders" : "")
    );
    const trackStyle = computed(
      () => width(props.buffer !== void 0 ? props.buffer : 1)
    );
    const transitionSuffix = computed(
      () => `with${props.instantFeedback ? "out" : ""}-transition`
    );
    const trackClass = computed(
      () => `q-linear-progress__track absolute-full q-linear-progress__track--${transitionSuffix.value} q-linear-progress__track--${isDark() ? "dark" : "light"}` + (props.trackColor !== void 0 ? ` bg-${props.trackColor}` : "")
    );
    const modelStyle = computed(() => width(motion.value ? 1 : props.value));
    const modelClass = computed(
      () => `q-linear-progress__model absolute-full q-linear-progress__model--${transitionSuffix.value} q-linear-progress__model--${motion.value ? "in" : ""}determinate`
    );
    const stripeStyle = computed(() => ({ width: `${props.value * 100}%` }));
    const stripeClass = computed(
      () => `q-linear-progress__stripe absolute-${props.reverse ? "right" : "left"} q-linear-progress__stripe--${transitionSuffix.value}`
    );
    return () => {
      const child = [
        h("div", {
          class: trackClass.value,
          style: trackStyle.value
        }),
        h("div", {
          class: modelClass.value,
          style: modelStyle.value
        })
      ];
      if (props.stripe && !motion.value) {
        child.push(
          h("div", {
            class: stripeClass.value,
            style: stripeStyle.value
          })
        );
      }
      return h(
        "div",
        {
          class: classes.value,
          style: style.value,
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 1,
          // "query" animates as indeterminate, so it reports no value either
          "aria-valuenow": props.indeterminate || props.query ? void 0 : props.value
        },
        hMergeSlot(slots.default, child)
      );
    };
  }
});
let counter = 0;
let restoreState = null;
function captureFocusWithin(el) {
  const activeEl = document.activeElement;
  if (activeEl === null || activeEl === document.body || !el.contains(activeEl)) {
    return null;
  }
  const capture = { activeEl };
  if (activeEl.isContentEditable === true) {
    const selection = document.getSelection();
    if (selection.rangeCount !== 0 && el.contains(selection.anchorNode)) {
      capture.anchorNode = selection.anchorNode;
      capture.anchorOffset = selection.anchorOffset;
      capture.focusNode = selection.focusNode;
      capture.focusOffset = selection.focusOffset;
    }
  }
  return capture;
}
function restoreFocus(capture) {
  if (capture === null || !capture.activeEl.isConnected) return;
  capture.activeEl.focus({ preventScroll: true });
  if (capture.anchorNode !== void 0 && capture.anchorNode.isConnected) {
    document.getSelection().setBaseAndExtent(
      capture.anchorNode,
      capture.anchorOffset,
      capture.focusNode,
      capture.focusOffset
    );
  }
}
function useSoftFullscreen(options) {
  const inFullscreen = ref(false);
  const vm = getCurrentInstance();
  let target, el = null, fillerNode = null, historyEntry, noRouteExit = false, requested, pending = false, active = false, restoreToken = 0;
  function getEl() {
    return el;
  }
  function isDestroyed() {
    return vm !== null && vmIsDestroyed(vm);
  }
  function cancelRestore() {
    restoreToken++;
  }
  function setFullscreen() {
    if (active || isDestroyed()) return;
    const node = getTargetElement(target, vm);
    if (node === null) {
      pending = requested;
      return;
    }
    pending = false;
    cancelRestore();
    if (counter === 0) {
      restoreState = {
        left: getHorizontalScrollPosition(window),
        top: getVerticalScrollPosition(window),
        width: window.innerWidth,
        height: window.innerHeight
      };
    }
    el = node;
    active = true;
    inFullscreen.value = true;
    if (fillerNode === null) {
      fillerNode = document.createElement("span");
    }
    const focusCapture = captureFocusWithin(el);
    el.replaceWith(fillerNode);
    document.body.append(el);
    bringGlobalNodesToFront();
    addDetachedFullscreen(fillerNode, getEl);
    restoreFocus(focusCapture);
    counter++;
    if (counter === 1) {
      document.body.classList.add("q-body--fullscreen-mixin");
    }
    historyEntry = {
      handler: exitFullscreen
    };
    History.add(historyEntry);
  }
  function exitFullscreen() {
    if (!active) return;
    if (historyEntry !== void 0) {
      History.remove(historyEntry);
      historyEntry = void 0;
    }
    removeDetachedFullscreen(fillerNode);
    if (el.isConnected) {
      const focusCapture = captureFocusWithin(el);
      fillerNode.replaceWith(el);
      restoreFocus(focusCapture);
    } else {
      fillerNode.remove();
    }
    const exitedEl = el;
    active = false;
    inFullscreen.value = false;
    counter = Math.max(0, counter - 1);
    if (counter !== 0) return;
    document.body.classList.remove("q-body--fullscreen-mixin");
    if (restoreState === null) return;
    const { left, top, width: width2, height } = restoreState;
    restoreState = null;
    if (isDestroyed()) return;
    const token = ++restoreToken;
    nextTick(() => {
      if (token !== restoreToken || counter !== 0 || isDestroyed()) return;
      requestAnimationFrame(() => {
        if (token !== restoreToken || counter !== 0 || isDestroyed()) return;
        if (window.innerWidth !== width2 || window.innerHeight !== height) {
          exitedEl.scrollIntoView();
        } else {
          window.scrollTo(left, top);
        }
      });
    });
  }
  function toggleFullscreen() {
    if (active) {
      exitFullscreen();
    } else {
      setFullscreen();
    }
  }
  const effect = new ReactiveEffect(() => {
    const opts = toValue(options) ?? {};
    target = opts.target;
    noRouteExit = opts.noRouteExit === true;
    const newEl = getTargetElement(target, vm);
    const newRequested = opts.fullscreen === true;
    const requestChanged = newRequested !== requested;
    requested = newRequested;
    if (!requested) {
      pending = false;
    }
    if (active && newEl !== el) {
      exitFullscreen();
      if (requested) setFullscreen();
    } else if (requestChanged && requested !== active) {
      if (requested) setFullscreen();
      else exitFullscreen();
    } else if (pending && !active && newEl !== null) {
      setFullscreen();
    }
  });
  effect.scheduler = () => {
    effect.run();
  };
  if (vm !== null) {
    if (vmHasRouter(vm)) {
      watch(
        () => vm.proxy.$route.fullPath,
        () => {
          if (!noRouteExit) exitFullscreen();
        }
      );
    }
    onMounted(() => {
      effect.run();
    });
    onDeactivated(() => {
      cancelRestore();
      exitFullscreen();
    });
    onActivated(() => {
      if (requested) setFullscreen();
    });
    onBeforeUnmount(() => {
      cancelRestore();
      exitFullscreen();
    });
  } else {
    effect.run();
  }
  return {
    inFullscreen,
    setFullscreen,
    exitFullscreen,
    toggleFullscreen
  };
}
const useFullscreenProps = {
  fullscreen: Boolean,
  noRouteFullscreenExit: Boolean
};
const useFullscreenEmits = ["update:fullscreen", "fullscreen"];
function useInternalFullscreen() {
  const { props, emit, proxy } = getCurrentInstance();
  const { inFullscreen, toggleFullscreen, setFullscreen, exitFullscreen } = useSoftFullscreen(() => ({
    fullscreen: props.fullscreen,
    noRouteExit: props.noRouteFullscreenExit
  }));
  watch(inFullscreen, (v) => {
    emit("update:fullscreen", v);
    emit("fullscreen", v);
  });
  Object.assign(proxy, {
    toggleFullscreen,
    setFullscreen,
    exitFullscreen
  });
  return {
    inFullscreen,
    toggleFullscreen
  };
}
function sortDate(a, b) {
  return new Date(a) - new Date(b);
}
const useTableSortProps = {
  sortMethod: Function,
  binaryStateSort: Boolean,
  columnSortOrder: {
    type: String,
    validator: (v) => v === "ad" || v === "da",
    default: "ad"
  }
};
function useTableSort(props, computedPagination, colList, setPagination) {
  const columnToSort = computed(() => {
    const { sortBy } = computedPagination.value;
    return sortBy ? colList.value.find((def) => def.name === sortBy) || null : null;
  });
  const computedSortMethod = computed(
    () => props.sortMethod !== void 0 ? props.sortMethod : (data, sortBy, descending) => {
      const col = colList.value.find((def) => def.name === sortBy);
      if (col === void 0 || col.field === void 0) {
        return data;
      }
      const dir = descending ? -1 : 1, val = typeof col.field === "function" ? (v) => col.field(v) : (v) => v[col.field];
      return data.sort((a, b) => {
        let A = val(a), B = val(b);
        if (col.rawSort !== void 0) {
          return col.rawSort(A, B, a, b) * dir;
        }
        if (A === null || A === void 0) {
          return -1 * dir;
        }
        if (B === null || B === void 0) {
          return Number(dir);
        }
        if (col.sort !== void 0) {
          return col.sort(A, B, a, b) * dir;
        }
        if (isNumber(A) && isNumber(B)) {
          return (A - B) * dir;
        }
        if (isDate(A) && isDate(B)) {
          return sortDate(A, B) * dir;
        }
        if (typeof A === "boolean" && typeof B === "boolean") {
          return (A - B) * dir;
        }
        [A, B] = [A, B].map((s) => String(s).toLocaleString().toLowerCase());
        return A < B ? -1 * dir : A === B ? 0 : dir;
      });
    }
  );
  function sort(col) {
    let sortOrder = props.columnSortOrder;
    if (isObject(col)) {
      if (col.sortOrder) {
        sortOrder = col.sortOrder;
      }
      col = col.name;
    } else {
      const def = colList.value.find((item) => item.name === col);
      if (def?.sortOrder) {
        sortOrder = def.sortOrder;
      }
    }
    let { sortBy, descending } = computedPagination.value;
    if (sortBy !== col) {
      sortBy = col;
      descending = sortOrder === "da";
    } else if (props.binaryStateSort) {
      descending = !descending;
    } else if (descending) {
      if (sortOrder === "ad") {
        sortBy = null;
      } else {
        descending = false;
      }
    } else if (sortOrder === "ad") {
      descending = true;
    } else {
      sortBy = null;
    }
    setPagination({ sortBy, descending, page: 1 });
  }
  return {
    columnToSort,
    computedSortMethod,
    sort
  };
}
const useTableFilterProps = {
  filter: [String, Object],
  filterMethod: Function
};
function useTableFilter(props, setPagination) {
  const computedFilterMethod = computed(
    () => props.filterMethod !== void 0 ? props.filterMethod : (rows, terms, cols, cellValue) => {
      const lowerTerms = terms ? terms.toLowerCase() : "";
      return rows.filter(
        (row) => cols.some((col) => {
          const val = String(cellValue(col, row));
          const haystack = val === "undefined" || val === "null" ? "" : val.toLowerCase();
          return haystack.includes(lowerTerms);
        })
      );
    }
  );
  watch(
    () => props.filter,
    () => {
      nextTick(() => {
        setPagination({ page: 1 }, true);
      });
    },
    { deep: true }
  );
  return { computedFilterMethod };
}
function samePagination(oldPag, newPag) {
  for (const prop in newPag) {
    if (newPag[prop] !== oldPag[prop]) {
      return false;
    }
  }
  return true;
}
function fixPagination(p) {
  if (p.page < 1) {
    p.page = 1;
  }
  if (p.rowsPerPage !== void 0 && p.rowsPerPage < 1) {
    p.rowsPerPage = 0;
  }
  return p;
}
const useTablePaginationProps = {
  pagination: Object,
  rowsPerPageOptions: {
    type: Array,
    default: () => [5, 7, 10, 15, 20, 25, 50, 0]
  },
  "onUpdate:pagination": [Function, Array]
};
function useTablePaginationState(vm, getCellValue2) {
  const { props, emit } = vm;
  const innerPagination = ref({
    sortBy: null,
    descending: false,
    page: 1,
    rowsPerPage: props.rowsPerPageOptions.length !== 0 ? props.rowsPerPageOptions[0] : 5,
    ...props.pagination
  });
  const computedPagination = computed(() => {
    const pag = props["onUpdate:pagination"] !== void 0 ? { ...innerPagination.value, ...props.pagination } : innerPagination.value;
    return fixPagination(pag);
  });
  const isServerSide = computed(
    () => computedPagination.value.rowsNumber !== void 0
  );
  function sendServerRequest(pagination) {
    requestServerInteraction({
      pagination,
      filter: props.filter
    });
  }
  function requestServerInteraction(prop = {}) {
    nextTick(() => {
      emit("request", {
        pagination: prop.pagination === void 0 ? computedPagination.value : prop.pagination,
        filter: prop.filter === void 0 ? props.filter : prop.filter,
        getCellValue: getCellValue2
      });
    });
  }
  function setPagination(val, forceServerRequest) {
    const newPagination = fixPagination({
      ...computedPagination.value,
      ...val
    });
    if (samePagination(computedPagination.value, newPagination)) {
      if (isServerSide.value && forceServerRequest) {
        sendServerRequest(newPagination);
      }
      return;
    }
    if (isServerSide.value) {
      sendServerRequest(newPagination);
      return;
    }
    if (props.pagination !== void 0 && props["onUpdate:pagination"] !== void 0) {
      emit("update:pagination", newPagination);
    } else {
      innerPagination.value = newPagination;
    }
  }
  return {
    innerPagination,
    computedPagination,
    isServerSide,
    requestServerInteraction,
    setPagination
  };
}
function useTablePagination(vm, computedPagination, isServerSide, setPagination, filteredSortedRowsNumber) {
  const { props, emit } = vm;
  const $q = useQuasar();
  const computedRowsNumber = computed(
    () => isServerSide.value ? computedPagination.value.rowsNumber || 0 : filteredSortedRowsNumber.value
  );
  const firstRowIndex = computed(() => {
    const { page, rowsPerPage } = computedPagination.value;
    return (page - 1) * rowsPerPage;
  });
  const lastRowIndex = computed(() => {
    const { page, rowsPerPage } = computedPagination.value;
    return page * rowsPerPage;
  });
  const isFirstPage = computed(() => computedPagination.value.page === 1);
  const pagesNumber = computed(
    () => computedPagination.value.rowsPerPage === 0 ? 1 : Math.max(
      1,
      Math.ceil(
        computedRowsNumber.value / computedPagination.value.rowsPerPage
      )
    )
  );
  const isLastPage = computed(
    () => lastRowIndex.value === 0 ? true : computedPagination.value.page >= pagesNumber.value
  );
  const currentRowsPerPage = computed(
    () => computedPagination.value.rowsPerPage
  );
  const computedRowsPerPageOptions = computed(() => {
    const opts = props.rowsPerPageOptions.includes(currentRowsPerPage.value) ? props.rowsPerPageOptions : [currentRowsPerPage.value, ...props.rowsPerPageOptions];
    return opts.map((count) => ({
      label: count === 0 ? $q.lang.table.allRows : String(count),
      value: count
    }));
  });
  watch(pagesNumber, (newLastPage, oldLastPage) => {
    if (newLastPage === oldLastPage) return;
    const currentPage = computedPagination.value.page;
    if (newLastPage && !currentPage) {
      setPagination({ page: 1 });
    } else if (newLastPage < currentPage) {
      setPagination({ page: newLastPage });
    }
  });
  function firstPage() {
    setPagination({ page: 1 });
  }
  function prevPage() {
    const { page } = computedPagination.value;
    if (page > 1) {
      setPagination({ page: page - 1 });
    }
  }
  function nextPage() {
    const { page, rowsPerPage } = computedPagination.value;
    if (lastRowIndex.value > 0 && page * rowsPerPage < computedRowsNumber.value) {
      setPagination({ page: page + 1 });
    }
  }
  function lastPage() {
    setPagination({ page: pagesNumber.value });
  }
  if (props["onUpdate:pagination"] !== void 0) {
    emit("update:pagination", { ...computedPagination.value });
  }
  return {
    firstRowIndex,
    lastRowIndex,
    isFirstPage,
    isLastPage,
    pagesNumber,
    computedRowsPerPageOptions,
    computedRowsNumber,
    firstPage,
    prevPage,
    nextPage,
    lastPage
  };
}
const useTableRowSelectionProps = {
  selection: {
    type: String,
    default: "none",
    validator: (v) => ["single", "multiple", "none"].includes(v)
  },
  selected: {
    type: Array,
    default: () => []
  }
};
const useTableRowSelectionEmits = ["update:selected", "selection"];
function useTableRowSelection(props, emit, computedRows, getRowKey) {
  const selectedKeys = computed(
    () => new Set(props.selected.map(getRowKey.value))
  );
  const hasSelectionMode = computed(() => props.selection !== "none");
  const singleSelection = computed(() => props.selection === "single");
  const multipleSelection = computed(() => props.selection === "multiple");
  const allRowsSelected = computed(
    () => computedRows.value.length !== 0 && computedRows.value.every(
      (row) => selectedKeys.value.has(getRowKey.value(row))
    )
  );
  const someRowsSelected = computed(
    () => !allRowsSelected.value && computedRows.value.some(
      (row) => selectedKeys.value.has(getRowKey.value(row))
    )
  );
  const rowsSelectedNumber = computed(() => props.selected.length);
  function isRowSelected(key) {
    return selectedKeys.value.has(key);
  }
  function clearSelection() {
    emit("update:selected", []);
  }
  function updateSelection(keys, rows, added, evt) {
    emit("selection", { rows, added, keys, evt });
    const payload = singleSelection.value ? added ? rows : [] : added ? [...props.selected, ...rows] : props.selected.filter((row) => !keys.includes(getRowKey.value(row)));
    emit("update:selected", payload);
  }
  return {
    hasSelectionMode,
    singleSelection,
    multipleSelection,
    allRowsSelected,
    someRowsSelected,
    rowsSelectedNumber,
    isRowSelected,
    clearSelection,
    updateSelection
  };
}
function getVal(val) {
  return Array.isArray(val) ? [...val] : [];
}
const useTableRowExpandProps = {
  expanded: Array
  // v-model:expanded
};
const useTableRowExpandEmits = ["update:expanded"];
function useTableRowExpand(props, emit) {
  const innerExpanded = ref(getVal(props.expanded));
  watch(
    () => props.expanded,
    (val) => {
      innerExpanded.value = getVal(val);
    }
  );
  function isRowExpanded(key) {
    return innerExpanded.value.includes(key);
  }
  function setExpanded(val) {
    if (props.expanded !== void 0) {
      emit("update:expanded", val);
    } else {
      innerExpanded.value = val;
    }
  }
  function updateExpanded(key, add) {
    const target = [...innerExpanded.value];
    const index = target.indexOf(key);
    if (add) {
      if (index === -1) {
        target.push(key);
        setExpanded(target);
      }
    } else if (index !== -1) {
      target.splice(index, 1);
      setExpanded(target);
    }
  }
  return {
    isRowExpanded,
    setExpanded,
    updateExpanded
  };
}
const useTableColumnSelectionProps = {
  visibleColumns: Array
};
function useTableColumnSelection(props, computedPagination, hasSelectionMode) {
  const colList = computed(() => {
    if (props.columns !== void 0) {
      return props.columns;
    }
    const row = props.rows[0];
    return row !== void 0 ? Object.keys(row).map((name) => ({
      name,
      label: name.toUpperCase(),
      field: name,
      align: isNumber(row[name]) ? "right" : "left",
      sortable: true
    })) : [];
  });
  const computedCols = computed(() => {
    const { sortBy, descending } = computedPagination.value;
    const cols = props.visibleColumns !== void 0 ? colList.value.filter(
      (col) => col.required || props.visibleColumns.includes(col.name)
    ) : colList.value;
    return cols.map((col) => {
      const align = col.align || "right";
      const baseClass = `text-${align}` + (col.autoWidth === true ? " q-table--col-auto-width" : "");
      return {
        ...col,
        align,
        __iconClass: `q-table__sort-icon q-table__sort-icon--${align}`,
        __ariaSort: col.sortable === true ? col.name === sortBy ? descending ? "descending" : "ascending" : "none" : void 0,
        __thClass: baseClass + (col.headerClasses !== void 0 ? " " + col.headerClasses : "") + (col.sortable ? " sortable" : "") + (col.name === sortBy ? ` sorted ${descending ? "sort-desc" : ""}` : (
          // preview the first-click sort direction on hover
          col.sortable && (col.sortOrder || props.columnSortOrder) === "da" ? " sort-desc" : ""
        )),
        __tdStyle: col.style !== void 0 ? typeof col.style !== "function" ? () => col.style : col.style : () => null,
        __tdClass: col.classes !== void 0 ? typeof col.classes !== "function" ? () => baseClass + " " + col.classes : (row) => baseClass + " " + col.classes(row) : () => baseClass
      };
    });
  });
  const computedColsMap = computed(() => {
    const names = /* @__PURE__ */ Object.create(null);
    computedCols.value.forEach((col) => {
      names[col.name] = col;
    });
    return names;
  });
  const computedColspan = computed(
    () => props.tableColspan !== void 0 ? props.tableColspan : computedCols.value.length + (hasSelectionMode.value ? 1 : 0)
  );
  return {
    colList,
    computedCols,
    computedColsMap,
    computedColspan
  };
}
const bottomClass = "q-table__bottom row items-center";
const virtScrollPassthroughProps = {};
commonVirtScrollPropsList.forEach((p) => {
  virtScrollPassthroughProps[p] = {};
});
function getCellValue(col, row) {
  const val = typeof col.field === "function" ? col.field(row) : row[col.field];
  return col.format !== void 0 ? col.format(val, row) : val;
}
const expandDescriptor = {
  enumerable: true,
  get() {
    return this[scopeOwnerKey].isRowExpanded(this.key);
  },
  set(adding) {
    this[scopeOwnerKey].updateExpanded(this.key, adding);
  }
};
const bodyScopeDescriptors = { expand: expandDescriptor };
const bodySelectionScopeDescriptors = {
  selected: {
    enumerable: true,
    get() {
      return this[scopeOwnerKey].isRowSelected(this.key);
    },
    set(adding) {
      this[scopeOwnerKey].updateSelection([this.key], [this.row], adding);
    }
  },
  expand: expandDescriptor
};
const headerSelectionScopeDescriptors = {
  selected: {
    enumerable: true,
    get() {
      return this[scopeOwnerKey].headerSelectedValue.value;
    },
    set(val) {
      this[scopeOwnerKey].onMultipleSelectionSet(val);
    }
  }
};
const bodyCellValueDescriptor = {
  enumerable: true,
  get() {
    return getCellValue(this.col, this.row);
  }
};
const bodyColScopeDescriptors = {
  value: {
    enumerable: true,
    get() {
      return getCellValue(this, this[scopeOwnerKey].row);
    }
  }
};
const QTable = /* @__PURE__ */ createComponent({
  name: "QTable",
  props: {
    rows: {
      type: Array,
      required: true
    },
    rowKey: {
      type: [String, Function],
      default: "id"
    },
    columns: Array,
    loading: Boolean,
    iconFirstPage: String,
    iconPrevPage: String,
    iconNextPage: String,
    iconLastPage: String,
    title: String,
    hideHeader: Boolean,
    grid: Boolean,
    gridHeader: Boolean,
    dense: Boolean,
    flat: Boolean,
    bordered: Boolean,
    square: Boolean,
    separator: {
      type: String,
      default: "horizontal",
      validator: (v) => ["horizontal", "vertical", "cell", "none"].includes(v)
    },
    wrapCells: Boolean,
    virtualScroll: Boolean,
    virtualScrollTarget: {},
    ...virtScrollPassthroughProps,
    noDataLabel: String,
    noResultsLabel: String,
    loadingLabel: String,
    selectedRowsLabel: Function,
    rowsPerPageLabel: String,
    paginationLabel: Function,
    color: {
      type: String,
      default: "grey-8"
    },
    titleClass: [String, Array, Object],
    tableStyle: [String, Array, Object],
    tableClass: [String, Array, Object],
    tableHeaderStyle: [String, Array, Object],
    tableHeaderClass: [String, Array, Object],
    tableRowStyleFn: Function,
    tableRowClassFn: Function,
    cardContainerClass: [String, Array, Object],
    cardContainerStyle: [String, Array, Object],
    cardStyle: [String, Array, Object],
    cardClass: [String, Array, Object],
    cardStyleFn: Function,
    cardClassFn: Function,
    hideBottom: Boolean,
    hideSelectedBanner: Boolean,
    hideNoData: Boolean,
    hidePagination: Boolean,
    onRowClick: Function,
    onRowDblclick: Function,
    onRowContextmenu: Function,
    ...useDarkProps,
    ...useFullscreenProps,
    ...useTableColumnSelectionProps,
    ...useTableFilterProps,
    ...useTablePaginationProps,
    ...useTableRowExpandProps,
    ...useTableRowSelectionProps,
    ...useTableSortProps
  },
  emits: [
    "request",
    "virtualScroll",
    ...useFullscreenEmits,
    ...useTableRowExpandEmits,
    ...useTableRowSelectionEmits
  ],
  setup(props, { slots, emit }) {
    const vm = getCurrentInstance();
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const { inFullscreen, toggleFullscreen } = useInternalFullscreen();
    const getRowKey = computed(
      () => typeof props.rowKey === "function" ? props.rowKey : (row) => row[props.rowKey]
    );
    const rootRef = shallowRef(null);
    const virtScrollRef = shallowRef(null);
    const hasVirtScroll = computed(() => !props.grid && props.virtualScroll);
    const cardDefaultClass = computed(
      () => " q-table__card" + (isDark() ? " q-table__card--dark q-dark" : "") + (props.square ? " q-table--square" : "") + (props.flat ? " q-table--flat" : "") + (props.bordered ? " q-table--bordered" : "")
    );
    const containerClass = computed(
      () => `q-table__container q-table--${props.separator}-separator column no-wrap` + (props.grid ? " q-table--grid" : cardDefaultClass.value) + (isDark() ? " q-table--dark" : "") + (props.dense ? " q-table--dense" : "") + (props.wrapCells ? "" : " q-table--no-wrap") + (inFullscreen.value ? " fullscreen scroll" : "")
    );
    const rootContainerClass = computed(
      () => containerClass.value + (props.loading ? " q-table--loading" : "")
    );
    watch(
      [
        () => props.tableStyle,
        () => props.tableClass,
        () => props.tableHeaderStyle,
        () => props.tableHeaderClass,
        containerClass
      ],
      () => {
        if (hasVirtScroll.value) virtScrollRef.value?.reset();
      },
      { deep: true }
    );
    const {
      computedPagination,
      isServerSide,
      requestServerInteraction,
      setPagination
    } = useTablePaginationState(vm, getCellValue);
    const { computedFilterMethod } = useTableFilter(props, setPagination);
    const { isRowExpanded, setExpanded, updateExpanded } = useTableRowExpand(
      props,
      emit
    );
    const filteredSortedRows = computed(() => {
      let rows = props.rows;
      if (isServerSide.value || rows.length === 0) {
        return rows;
      }
      const { sortBy, descending } = computedPagination.value;
      if (props.filter) {
        rows = computedFilterMethod.value(
          rows,
          props.filter,
          computedCols.value,
          getCellValue
        );
      }
      if (columnToSort.value !== null) {
        rows = computedSortMethod.value(
          props.rows === rows ? [...rows] : rows,
          sortBy,
          descending
        );
      }
      return rows;
    });
    const filteredSortedRowsNumber = computed(
      () => filteredSortedRows.value.length
    );
    const computedRows = computed(() => {
      let rows = filteredSortedRows.value;
      if (isServerSide.value) return rows;
      const { rowsPerPage } = computedPagination.value;
      if (rowsPerPage !== 0) {
        if (firstRowIndex.value === 0 && props.rows !== rows) {
          if (rows.length > lastRowIndex.value) {
            rows = rows.slice(0, lastRowIndex.value);
          }
        } else {
          rows = rows.slice(firstRowIndex.value, lastRowIndex.value);
        }
      }
      return rows;
    });
    const {
      hasSelectionMode,
      singleSelection,
      multipleSelection,
      allRowsSelected,
      someRowsSelected,
      rowsSelectedNumber,
      isRowSelected,
      clearSelection,
      updateSelection
    } = useTableRowSelection(props, emit, computedRows, getRowKey);
    const { colList, computedCols, computedColsMap, computedColspan } = useTableColumnSelection(props, computedPagination, hasSelectionMode);
    const { columnToSort, computedSortMethod, sort } = useTableSort(
      props,
      computedPagination,
      colList,
      setPagination
    );
    const {
      firstRowIndex,
      lastRowIndex,
      isFirstPage,
      isLastPage,
      pagesNumber,
      computedRowsPerPageOptions,
      computedRowsNumber,
      firstPage,
      prevPage,
      nextPage,
      lastPage
    } = useTablePagination(
      vm,
      computedPagination,
      isServerSide,
      setPagination,
      filteredSortedRowsNumber
    );
    const nothingToDisplay = computed(() => computedRows.value.length === 0);
    const virtProps = computed(() => {
      const acc = {};
      commonVirtScrollPropsList.forEach((p) => {
        acc[p] = props[p];
      });
      if (acc.virtualScrollItemSize === void 0) {
        acc.virtualScrollItemSize = props.dense ? 28 : 48;
      }
      return acc;
    });
    function resetVirtualScroll() {
      if (hasVirtScroll.value) virtScrollRef.value.reset();
    }
    function getBody() {
      if (props.grid) return getGridBody();
      const header = props.hideHeader ? null : getTHead;
      if (hasVirtScroll.value) {
        const topRow = slots["top-row"];
        const bottomRow = slots["bottom-row"];
        const footer = slots.footer;
        const virtSlots = {
          default: (slotProps) => getTBodyTR(slotProps.item, slots.body, slotProps.index)
        };
        if (topRow !== void 0) {
          const topContent = h("tbody", topRow({ cols: computedCols.value }));
          virtSlots.before = header === null ? () => topContent : () => [header(), topContent];
        } else if (header !== null) {
          virtSlots.before = header;
        }
        if (bottomRow !== void 0 || footer !== void 0) {
          virtSlots.after = () => {
            const acc = [];
            if (bottomRow !== void 0) {
              acc.push(h("tbody", bottomRow({ cols: computedCols.value })));
            }
            if (footer !== void 0) {
              acc.push(h("tfoot", footer({ cols: computedCols.value })));
            }
            return acc;
          };
        }
        return h(
          QVirtualScroll,
          {
            ref: virtScrollRef,
            class: props.tableClass,
            style: props.tableStyle,
            ...virtProps.value,
            scrollTarget: props.virtualScrollTarget,
            items: computedRows.value,
            type: "__qtable",
            tableColspan: computedColspan.value,
            onVirtualScroll: onVScroll
          },
          virtSlots
        );
      }
      const child = [getTBody()];
      if (header !== null) {
        child.unshift(header());
      }
      if (slots.footer !== void 0) {
        child.push(h("tfoot", slots.footer({ cols: computedCols.value })));
      }
      return getTableMiddle(
        {
          class: ["q-table__middle scroll", props.tableClass],
          // horizontally scrollable region: keyboard users need a way in
          // (WCAG 2.1.1)
          tabindex: 0,
          style: props.tableStyle
        },
        child
      );
    }
    function scrollTo(toIndex, edge) {
      if (virtScrollRef.value !== null) {
        virtScrollRef.value.scrollTo(toIndex, edge);
        return;
      }
      toIndex = Math.max(0, Number.parseInt(toIndex, 10) || 0);
      const rowEl = rootRef.value.querySelector(
        `tbody tr:nth-of-type(${toIndex + 1})`
      );
      if (rowEl !== null) {
        const scrollTarget = rootRef.value.querySelector(
          ".q-table__middle.scroll"
        );
        const offsetTop = rowEl.offsetTop - (props.virtualScrollStickySizeStart || 0);
        const direction = offsetTop < scrollTarget.scrollTop ? "decrease" : "increase";
        scrollTarget.scrollTop = offsetTop;
        emit("virtualScroll", {
          index: toIndex,
          from: 0,
          to: computedRows.value.length - 1,
          direction
        });
      }
    }
    function onVScroll(info) {
      emit("virtualScroll", info);
    }
    function getProgress() {
      return [
        h(QLinearProgress, {
          class: "q-table__linear-progress",
          color: props.color,
          dark: isDark(),
          indeterminate: true,
          trackColor: "transparent",
          // internal progressbar: the consumer has no way to name it
          "aria-label": $q.lang.table.loading
        })
      ];
    }
    function getTBodyTR(row, bodySlot, pageIndex) {
      const key = getRowKey.value(row), selected = isRowSelected(key);
      if (bodySlot !== void 0) {
        const cls = props.tableRowClassFn?.(row);
        return bodySlot(
          getBodyScope({
            key,
            row,
            pageIndex,
            __trStyle: props.tableRowStyleFn?.(row),
            __trClass: (cls ? ` ${cls}` : "") + (selected ? " selected" : "")
          })
        );
      }
      const bodyCell = slots["body-cell"], child = computedCols.value.map((col) => {
        const bodyCellCol = slots[`body-cell-${col.name}`], slot = bodyCellCol !== void 0 ? bodyCellCol : bodyCell;
        return slot !== void 0 ? h(
          Fragment,
          { key: col.name },
          slot(getBodyCellScope({ key, row, pageIndex, col }))
        ) : h(
          "td",
          {
            key: col.name,
            class: col.__tdClass(row),
            style: col.__tdStyle(row)
          },
          getCellValue(col, row)
        );
      });
      if (hasSelectionMode.value) {
        const slot = slots["body-selection"];
        const content = slot !== void 0 ? slot(getBodyRowScope({ key, row, pageIndex })) : [
          h(QCheckbox, {
            modelValue: selected,
            color: props.color,
            dark: isDark(),
            dense: props.dense,
            "aria-label": $q.lang.table.selectRow,
            "onUpdate:modelValue": (adding, evt) => {
              updateSelection([key], [row], adding, evt);
            }
          })
        ];
        child.unshift(h("td", { class: "q-table--col-auto-width" }, content));
      }
      const data = {
        key,
        class: { selected },
        style: props.tableRowStyleFn?.(row)
      };
      if (props.onRowClick !== void 0) {
        data.class["cursor-pointer"] = true;
        data.onClick = (evt) => {
          emit("rowClick", evt, row, pageIndex);
        };
      }
      if (props.onRowDblclick !== void 0) {
        data.class["cursor-pointer"] = true;
        data.onDblclick = (evt) => {
          emit("rowDblclick", evt, row, pageIndex);
        };
      }
      if (props.onRowContextmenu !== void 0) {
        data.class["cursor-pointer"] = true;
        data.onContextmenu = (evt) => {
          emit("rowContextmenu", evt, row, pageIndex);
        };
      }
      const rowCls = props.tableRowClassFn?.(row);
      if (rowCls) {
        data.class[rowCls] = true;
      }
      const tr = h("tr", data, child);
      const bodyExpand = slots["body-expand"];
      if (bodyExpand === void 0) return tr;
      return h(Fragment, { key }, [
        tr,
        ...bodyExpand(
          getBodyRowScope({
            key,
            row,
            pageIndex,
            __trStyle: data.style,
            __trClass: (rowCls ? ` ${rowCls}` : "") + (selected ? " selected" : "")
          })
        )
      ]);
    }
    function getTBody() {
      const body = slots.body, topRow = slots["top-row"], bottomRow = slots["bottom-row"];
      const child = computedRows.value.map(
        (row, pageIndex) => getTBodyTR(row, body, pageIndex)
      );
      return h(
        "tbody",
        [
          topRow !== void 0 ? h(
            Fragment,
            { key: "top-row" },
            topRow({ cols: computedCols.value })
          ) : null,
          ...child,
          bottomRow !== void 0 ? h(
            Fragment,
            { key: "bottom-row" },
            bottomRow({ cols: computedCols.value })
          ) : null
        ].flat()
      );
    }
    function getBodyScope(data) {
      injectBodyCommonScope(data);
      data.cols = data.cols.map(
        (col) => injectScopeProps({ ...col }, data, bodyColScopeDescriptors)
      );
      return data;
    }
    function getBodyCellScope(data) {
      injectBodyCommonScope(data);
      Object.defineProperty(data, "value", bodyCellValueDescriptor);
      return data;
    }
    function getBodyRowScope(data) {
      injectBodyCommonScope(data);
      return data;
    }
    function injectBodyCommonScope(data) {
      Object.assign(data, {
        cols: computedCols.value,
        colsMap: computedColsMap.value,
        sort,
        rowIndex: firstRowIndex.value + data.pageIndex,
        color: props.color,
        dark: isDark(),
        dense: props.dense
      });
      injectScopeProps(
        data,
        scopeOwner,
        hasSelectionMode.value ? bodySelectionScopeDescriptors : bodyScopeDescriptors
      );
    }
    const marginalsScope = computed(() => ({
      pagination: computedPagination.value,
      pagesNumber: pagesNumber.value,
      isFirstPage: isFirstPage.value,
      isLastPage: isLastPage.value,
      firstPage,
      prevPage,
      nextPage,
      lastPage,
      inFullscreen: inFullscreen.value,
      toggleFullscreen
    }));
    function getTopDiv() {
      const top = slots.top, topLeft = slots["top-left"], topRight = slots["top-right"], topSelection = slots["top-selection"], hasSelection = hasSelectionMode.value && topSelection !== void 0 && rowsSelectedNumber.value > 0, topClass = "q-table__top relative-position row items-center";
      if (top !== void 0) {
        return h("div", { class: topClass }, [top(marginalsScope.value)]);
      }
      let child;
      if (hasSelection) {
        child = [
          h(
            Fragment,
            { key: "top-selection" },
            topSelection(marginalsScope.value)
          )
        ];
      } else {
        child = [];
        if (topLeft !== void 0) {
          child.push(
            h("div", { class: "q-table__control" }, [
              topLeft(marginalsScope.value)
            ])
          );
        } else if (props.title) {
          child.push(
            h("div", { class: "q-table__control" }, [
              h(
                "div",
                {
                  class: ["q-table__title", props.titleClass]
                },
                props.title
              )
            ])
          );
        }
      }
      if (topRight !== void 0) {
        child.push(
          h("div", { class: "q-table__separator col" }),
          h("div", { class: "q-table__control" }, [
            topRight(marginalsScope.value)
          ])
        );
      }
      if (child.length === 0) return;
      return h("div", { class: topClass }, child);
    }
    const headerSelectedValue = computed(
      () => someRowsSelected.value ? null : allRowsSelected.value
    );
    const scopeOwner = {
      isRowExpanded,
      updateExpanded,
      isRowSelected,
      updateSelection,
      headerSelectedValue,
      onMultipleSelectionSet
    };
    function getTHead() {
      const child = getTHeadTR();
      if (props.loading && slots.loading === void 0) {
        child.push(
          h("tr", { class: "q-table__progress" }, [
            h(
              "th",
              {
                class: "relative-position",
                colspan: computedColspan.value
              },
              getProgress()
            )
          ])
        );
      }
      return h("thead", child);
    }
    function getTHeadTR() {
      const header = slots.header, headerCell = slots["header-cell"];
      if (header !== void 0) {
        return [header(getHeaderScope({ header: true }))].flat();
      }
      const child = computedCols.value.map((col) => {
        const headerCellCol = slots[`header-cell-${col.name}`], slot = headerCellCol !== void 0 ? headerCellCol : headerCell, slotProps = getHeaderScope({ col });
        return slot !== void 0 ? h(Fragment, { key: col.name }, slot(slotProps)) : h(
          QTh,
          {
            key: col.name,
            props: slotProps
          },
          () => col.label
        );
      });
      if (singleSelection.value && !props.grid) {
        child.unshift(h("th", { class: "q-table--col-auto-width" }, " "));
      } else if (multipleSelection.value) {
        const slot = slots["header-selection"];
        const content = slot !== void 0 ? slot(getHeaderScope({})) : [
          h(QCheckbox, {
            color: props.color,
            modelValue: headerSelectedValue.value,
            dark: isDark(),
            dense: props.dense,
            "aria-label": $q.lang.table.selectAllRows,
            "onUpdate:modelValue": onMultipleSelectionSet
          })
        ];
        child.unshift(
          h(
            "th",
            {
              class: "q-table--col-auto-width",
              // the cell holds only a checkbox, so it has no text of its own
              "aria-label": $q.lang.table.selectAllRows
            },
            content
          )
        );
      }
      return [
        h(
          "tr",
          {
            class: props.tableHeaderClass,
            style: props.tableHeaderStyle
          },
          child
        )
      ];
    }
    function getHeaderScope(data) {
      Object.assign(data, {
        cols: computedCols.value,
        sort,
        colsMap: computedColsMap.value,
        color: props.color,
        dark: isDark(),
        dense: props.dense
      });
      if (multipleSelection.value) {
        injectScopeProps(data, scopeOwner, headerSelectionScopeDescriptors);
      }
      return data;
    }
    function onMultipleSelectionSet(val) {
      if (someRowsSelected.value) val = false;
      updateSelection(
        computedRows.value.map(getRowKey.value),
        computedRows.value,
        val
      );
    }
    const navIcon = computed(() => {
      const ico = [
        props.iconFirstPage || $q.iconSet.table.firstPage,
        props.iconPrevPage || $q.iconSet.table.prevPage,
        props.iconNextPage || $q.iconSet.table.nextPage,
        props.iconLastPage || $q.iconSet.table.lastPage
      ];
      return $q.lang.rtl ? ico.reverse() : ico;
    });
    function getBottomDiv() {
      if (props.hideBottom) return;
      if (nothingToDisplay.value) {
        if (props.hideNoData) return;
        const message = props.loading ? props.loadingLabel || $q.lang.table.loading : props.filter ? props.noResultsLabel || $q.lang.table.noResults : props.noDataLabel || $q.lang.table.noData;
        const noData = slots["no-data"];
        const children = noData !== void 0 ? [
          h(
            Fragment,
            { key: "no-data" },
            noData({
              message,
              icon: $q.iconSet.table.warning,
              filter: props.filter
            })
          )
        ] : [
          h(QIcon, {
            class: "q-table__bottom-nodata-icon",
            name: $q.iconSet.table.warning
          }),
          message
        ];
        return h(
          "div",
          { class: bottomClass + " q-table__bottom--nodata" },
          children
        );
      }
      const bottom = slots.bottom;
      if (bottom !== void 0) {
        return h("div", { class: bottomClass }, [
          h(Fragment, { key: "bottom" }, bottom(marginalsScope.value))
        ]);
      }
      const child = !props.hideSelectedBanner && hasSelectionMode.value && rowsSelectedNumber.value > 0 ? [
        h("div", { class: "q-table__control" }, [
          h("div", [
            (props.selectedRowsLabel || $q.lang.table.selectedRecords)(
              rowsSelectedNumber.value
            )
          ])
        ])
      ] : [];
      if (!props.hidePagination) {
        return h(
          "div",
          {
            class: bottomClass + " justify-end"
          },
          getPaginationDiv(child)
        );
      }
      if (child.length !== 0) {
        return h("div", { class: bottomClass }, child);
      }
    }
    function onPagSelection(pag) {
      setPagination({
        page: 1,
        rowsPerPage: pag.value
      });
    }
    function getPaginationDiv(child) {
      let control;
      const { rowsPerPage } = computedPagination.value, paginationLabel = props.paginationLabel || $q.lang.table.pagination, paginationSlot = slots.pagination, hasOpts = props.rowsPerPageOptions.length > 1;
      child.push(h("div", { class: "q-table__separator col" }));
      if (hasOpts) {
        const recordsPerPageLabel = props.rowsPerPageLabel || $q.lang.table.recordsPerPage;
        child.push(
          h("div", { class: "q-table__control" }, [
            h("span", { class: "q-table__bottom-item" }, [recordsPerPageLabel]),
            h(QSelect, {
              class: "q-table__select inline q-table__bottom-item",
              color: props.color,
              modelValue: rowsPerPage,
              "aria-label": recordsPerPageLabel,
              options: computedRowsPerPageOptions.value,
              displayValue: rowsPerPage === 0 ? $q.lang.table.allRows : rowsPerPage,
              dark: isDark(),
              borderless: true,
              dense: true,
              optionsDense: true,
              optionsCover: true,
              "onUpdate:modelValue": onPagSelection
            })
          ])
        );
      }
      if (paginationSlot !== void 0) {
        control = paginationSlot(marginalsScope.value);
      } else {
        control = [
          h(
            "span",
            rowsPerPage !== 0 ? { class: "q-table__bottom-item" } : {},
            [
              rowsPerPage ? paginationLabel(
                firstRowIndex.value + 1,
                Math.min(lastRowIndex.value, computedRowsNumber.value),
                computedRowsNumber.value
              ) : paginationLabel(
                1,
                filteredSortedRowsNumber.value,
                computedRowsNumber.value
              )
            ]
          )
        ];
        if (rowsPerPage !== 0 && pagesNumber.value > 1) {
          const btnProps = {
            color: props.color,
            round: true,
            dense: true,
            flat: true
          };
          if (props.dense) {
            btnProps.size = "sm";
          }
          if (pagesNumber.value > 2) {
            control.push(
              h(QBtn, {
                key: "pgFirst",
                ...btnProps,
                icon: navIcon.value[0],
                disable: isFirstPage.value,
                "aria-label": $q.lang.pagination.first,
                onClick: firstPage
              })
            );
          }
          control.push(
            h(QBtn, {
              key: "pgPrev",
              ...btnProps,
              icon: navIcon.value[1],
              disable: isFirstPage.value,
              "aria-label": $q.lang.pagination.prev,
              onClick: prevPage
            }),
            h(QBtn, {
              key: "pgNext",
              ...btnProps,
              icon: navIcon.value[2],
              disable: isLastPage.value,
              "aria-label": $q.lang.pagination.next,
              onClick: nextPage
            })
          );
          if (pagesNumber.value > 2) {
            control.push(
              h(QBtn, {
                key: "pgLast",
                ...btnProps,
                icon: navIcon.value[3],
                disable: isLastPage.value,
                "aria-label": $q.lang.pagination.last,
                onClick: lastPage
              })
            );
          }
        }
      }
      child.push(h("div", { class: "q-table__control" }, control));
      return child;
    }
    function getGridHeader() {
      const child = props.gridHeader ? [h("table", { class: "q-table" }, [getTHead()])] : props.loading && slots.loading === void 0 ? getProgress() : void 0;
      return h("div", { class: "q-table__middle" }, child);
    }
    function getGridBody() {
      const item = slots.item !== void 0 ? slots.item : (scope) => {
        const child = scope.cols.map(
          (col) => h("div", { class: "q-table__grid-item-row" }, [
            h("div", { class: "q-table__grid-item-title" }, [col.label]),
            h("div", { class: "q-table__grid-item-value" }, [col.value])
          ])
        );
        if (hasSelectionMode.value) {
          const slot = slots["body-selection"];
          const content = slot !== void 0 ? slot(scope) : [
            h(QCheckbox, {
              modelValue: scope.selected,
              color: props.color,
              dark: isDark(),
              dense: props.dense,
              "aria-label": $q.lang.table.selectRow,
              "onUpdate:modelValue": (adding, evt) => {
                updateSelection(
                  [scope.key],
                  [scope.row],
                  adding,
                  evt
                );
              }
            })
          ];
          child.unshift(
            h("div", { class: "q-table__grid-item-row" }, content),
            h(QSeparator, { dark: isDark() })
          );
        }
        const data = {
          class: [
            "q-table__grid-item-card" + cardDefaultClass.value,
            props.cardClass
          ],
          style: props.cardStyle
        };
        if (props.cardStyleFn !== void 0) {
          data.style = [data.style, props.cardStyleFn(scope.row)];
        }
        if (props.cardClassFn !== void 0) {
          const cls = props.cardClassFn(scope.row);
          if (cls) {
            data.class[0] += ` ${cls}`;
          }
        }
        if (props.onRowClick !== void 0 || props.onRowDblclick !== void 0 || props.onRowContextmenu !== void 0) {
          data.class[0] += " cursor-pointer";
          if (props.onRowClick !== void 0) {
            data.onClick = (evt) => {
              emit("rowClick", evt, scope.row, scope.pageIndex);
            };
          }
          if (props.onRowDblclick !== void 0) {
            data.onDblclick = (evt) => {
              emit("rowDblclick", evt, scope.row, scope.pageIndex);
            };
          }
          if (props.onRowContextmenu !== void 0) {
            data.onContextmenu = (evt) => {
              emit("rowContextmenu", evt, scope.row, scope.pageIndex);
            };
          }
        }
        return h(
          "div",
          {
            class: "q-table__grid-item col-xs-12 col-sm-6 col-md-4 col-lg-3" + (scope.selected ? " q-table__grid-item--selected" : "")
          },
          [h("div", data, child)]
        );
      };
      return h(
        "div",
        {
          class: ["q-table__grid-content row", props.cardContainerClass],
          style: props.cardContainerStyle
        },
        computedRows.value.flatMap(
          (row, pageIndex) => item(
            getBodyScope({
              key: getRowKey.value(row),
              row,
              pageIndex
            })
          )
        )
      );
    }
    Object.assign(vm.proxy, {
      requestServerInteraction,
      setPagination,
      firstPage,
      prevPage,
      nextPage,
      lastPage,
      isRowSelected,
      clearSelection,
      isRowExpanded,
      setExpanded,
      sort,
      resetVirtualScroll,
      scrollTo,
      getCellValue: (colName, row) => {
        const col = computedColsMap.value[colName];
        if (col !== void 0) {
          return getCellValue(col, row);
        }
      }
    });
    injectMultipleProps(vm.proxy, {
      filteredSortedRows: () => filteredSortedRows.value,
      computedRows: () => computedRows.value,
      computedRowsNumber: () => computedRowsNumber.value
    });
    return () => {
      const child = [getTopDiv()];
      const data = { ref: rootRef, class: rootContainerClass.value };
      if (props.grid) {
        child.push(getGridHeader());
      } else {
        Object.assign(data, {
          class: [data.class, props.cardClass],
          style: props.cardStyle
        });
      }
      child.push(getBody(), getBottomDiv());
      if (props.loading && slots.loading !== void 0) {
        child.push(slots.loading());
      }
      return h("div", data, child);
    };
  }
});
export {
  QTable as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVRhYmxlLUIzM2FuSjVpLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3RhYmxlL1FUaC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvbWFya3VwLXRhYmxlL1FNYXJrdXBUYWJsZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvZ2V0LXRhYmxlLW1pZGRsZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdmlydHVhbC1zY3JvbGwvUVZpcnR1YWxTY3JvbGwuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2xpbmVhci1wcm9ncmVzcy9RTGluZWFyUHJvZ3Jlc3MuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy91c2Utc29mdC1mdWxsc2NyZWVuL3VzZS1zb2Z0LWZ1bGxzY3JlZW4uanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1pbnRlcm5hbC1mdWxsc2NyZWVuL3VzZS1pbnRlcm5hbC1mdWxsc2NyZWVuLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvdXRpbHMvcHJpdmF0ZS5zb3J0L3NvcnQuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3RhYmxlL3RhYmxlLXNvcnQuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3RhYmxlL3RhYmxlLWZpbHRlci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvdGFibGUtcGFnaW5hdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvdGFibGUtcm93LXNlbGVjdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvdGFibGUtcm93LWV4cGFuZC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvdGFibGUtY29sdW1uLXNlbGVjdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdGFibGUvUVRhYmxlLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGdldEN1cnJlbnRJbnN0YW5jZSwgaCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFFJY29uIGZyb20gJy4uL2ljb24vUUljb24uanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCwgaFVuaXF1ZVNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUaCcsXG5cbiAgcHJvcHM6IHtcbiAgICBwcm9wczogT2JqZWN0LFxuICAgIGNvbE5hbWU6IFN0cmluZyxcbiAgICBhdXRvV2lkdGg6IEJvb2xlYW5cbiAgfSxcblxuICBlbWl0czogWydjbGljayddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB2bSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3Qgb25DbGljayA9IGV2dCA9PiB7XG4gICAgICBlbWl0KCdjbGljaycsIGV2dClcbiAgICB9XG5cbiAgICBjb25zdCBvbktleXVwID0gKGV2dCwgY29sKSA9PiB7XG4gICAgICBpZiAoZXZ0LmtleSA9PT0gJ0VudGVyJyB8fCBldnQua2V5ID09PSAnICcpIHtcbiAgICAgICAgcHJvcHMucHJvcHMuc29ydChjb2wpXG4gICAgICAgIG9uQ2xpY2soZXZ0KVxuICAgICAgICBldnQucHJldmVudERlZmF1bHQoKVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBpZiAocHJvcHMucHJvcHMgPT09IHZvaWQgMCkge1xuICAgICAgICByZXR1cm4gaChcbiAgICAgICAgICAndGgnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGNsYXNzOiBwcm9wcy5hdXRvV2lkdGggPyAncS10YWJsZS0tY29sLWF1dG8td2lkdGgnIDogJycsXG4gICAgICAgICAgICBvbkNsaWNrXG4gICAgICAgICAgfSxcbiAgICAgICAgICBoU2xvdChzbG90cy5kZWZhdWx0KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGxldCBjb2wsIGNoaWxkXG4gICAgICBjb25zdCBuYW1lID0gcHJvcHMuY29sTmFtZSAhPT0gdm9pZCAwID8gcHJvcHMuY29sTmFtZSA6IHZtLnZub2RlLmtleVxuXG4gICAgICBpZiAobmFtZSAhPT0gbnVsbCkge1xuICAgICAgICBjb2wgPSBwcm9wcy5wcm9wcy5jb2xzTWFwW25hbWVdXG4gICAgICAgIGlmIChjb2wgPT09IHZvaWQgMCkgcmV0dXJuXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb2wgPSBwcm9wcy5wcm9wcy5jb2xcbiAgICAgIH1cblxuICAgICAgaWYgKGNvbC5zb3J0YWJsZSkge1xuICAgICAgICBjb25zdCBhY3Rpb24gPSBjb2wuYWxpZ24gPT09ICdyaWdodCcgPyAndW5zaGlmdCcgOiAncHVzaCdcblxuICAgICAgICBjaGlsZCA9IGhVbmlxdWVTbG90KHNsb3RzLmRlZmF1bHQsIFtdKVxuICAgICAgICBjaGlsZFthY3Rpb25dKFxuICAgICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICAgIGNsYXNzOiBjb2wuX19pY29uQ2xhc3MsXG4gICAgICAgICAgICBuYW1lOiAkcS5pY29uU2V0LnRhYmxlLmFycm93VXBcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZCA9IGhTbG90KHNsb3RzLmRlZmF1bHQpXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICAgIGNsYXNzOlxuICAgICAgICAgIGNvbC5fX3RoQ2xhc3MgKyAocHJvcHMuYXV0b1dpZHRoID8gJyBxLXRhYmxlLS1jb2wtYXV0by13aWR0aCcgOiAnJyksXG4gICAgICAgIHN0eWxlOiBjb2wuaGVhZGVyU3R5bGUsXG4gICAgICAgIG9uQ2xpY2s6IGV2dCA9PiB7XG4gICAgICAgICAgaWYgKGNvbC5zb3J0YWJsZSkgcHJvcHMucHJvcHMuc29ydChjb2wpXG4gICAgICAgICAgb25DbGljayhldnQpXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGNvbC5zb3J0YWJsZSkge1xuICAgICAgICBkYXRhLnRhYmluZGV4ID0gMFxuICAgICAgICBkYXRhWydhcmlhLXNvcnQnXSA9IGNvbC5fX2FyaWFTb3J0XG4gICAgICAgIGRhdGEub25LZXlkb3duID0gZXZ0ID0+IHtcbiAgICAgICAgICBpZiAoZXZ0LmtleSA9PT0gJyAnKSBldnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICB9XG4gICAgICAgIGRhdGEub25LZXl1cCA9IGV2dCA9PiB7XG4gICAgICAgICAgb25LZXl1cChldnQsIGNvbClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaCgndGgnLCBkYXRhLCBjaGlsZClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBjb21wdXRlZCwgaCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmNvbnN0IHNlcGFyYXRvclZhbHVlcyA9IFsnaG9yaXpvbnRhbCcsICd2ZXJ0aWNhbCcsICdjZWxsJywgJ25vbmUnXVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRTWFya3VwVGFibGUnLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRGFya1Byb3BzLFxuXG4gICAgZGVuc2U6IEJvb2xlYW4sXG4gICAgZmxhdDogQm9vbGVhbixcbiAgICBib3JkZXJlZDogQm9vbGVhbixcbiAgICBzcXVhcmU6IEJvb2xlYW4sXG4gICAgd3JhcENlbGxzOiBCb29sZWFuLFxuXG4gICAgc2VwYXJhdG9yOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnaG9yaXpvbnRhbCcsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gc2VwYXJhdG9yVmFsdWVzLmluY2x1ZGVzKHYpXG4gICAgfVxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzIH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1tYXJrdXAtdGFibGUgcS10YWJsZV9fY29udGFpbmVyIHEtdGFibGVfX2NhcmQnICtcbiAgICAgICAgYCBxLXRhYmxlLS0ke3Byb3BzLnNlcGFyYXRvcn0tc2VwYXJhdG9yYCArXG4gICAgICAgIChpc0RhcmsoKSA/ICcgcS10YWJsZS0tZGFyayBxLXRhYmxlX19jYXJkLS1kYXJrIHEtZGFyaycgOiAnJykgK1xuICAgICAgICAocHJvcHMuZGVuc2UgPyAnIHEtdGFibGUtLWRlbnNlJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5mbGF0ID8gJyBxLXRhYmxlLS1mbGF0JyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5ib3JkZXJlZCA/ICcgcS10YWJsZS0tYm9yZGVyZWQnIDogJycpICtcbiAgICAgICAgKHByb3BzLnNxdWFyZSA/ICcgcS10YWJsZS0tc3F1YXJlJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy53cmFwQ2VsbHMgPyAnJyA6ICcgcS10YWJsZS0tbm8td3JhcCcpXG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+XG4gICAgICBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICAgIC8vIGhvcml6b250YWxseSBzY3JvbGxhYmxlIHJlZ2lvbjoga2V5Ym9hcmQgdXNlcnMgbmVlZCBhIHdheSBpblxuICAgICAgICAgIC8vIChXQ0FHIDIuMS4xKVxuICAgICAgICAgIHRhYmluZGV4OiAwXG4gICAgICAgIH0sXG4gICAgICAgIFtoKCd0YWJsZScsIHsgY2xhc3M6ICdxLXRhYmxlJyB9LCBoU2xvdChzbG90cy5kZWZhdWx0KSldXG4gICAgICApXG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoIH0gZnJvbSAndnVlJ1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBnZXRUYWJsZU1pZGRsZShwcm9wcywgY29udGVudCkge1xuICByZXR1cm4gaCgnZGl2JywgcHJvcHMsIFtoKCd0YWJsZScsIHsgY2xhc3M6ICdxLXRhYmxlJyB9LCBjb250ZW50KV0pXG59XG4iLCJpbXBvcnQge1xuICBjb21wdXRlZCxcbiAgaCxcbiAgb25BY3RpdmF0ZWQsXG4gIG9uQmVmb3JlVW5tb3VudCxcbiAgb25EZWFjdGl2YXRlZCxcbiAgb25Nb3VudGVkLFxuICBzaGFsbG93UmVmLFxuICB3YXRjaFxufSBmcm9tICd2dWUnXG5cbmltcG9ydCBRTGlzdCBmcm9tICcuLi9pdGVtL1FMaXN0LmpzJ1xuaW1wb3J0IFFNYXJrdXBUYWJsZSBmcm9tICcuLi9tYXJrdXAtdGFibGUvUU1hcmt1cFRhYmxlLmpzJ1xuaW1wb3J0IGdldFRhYmxlTWlkZGxlIGZyb20gJy4uL3RhYmxlL2dldC10YWJsZS1taWRkbGUuanMnXG5cbmltcG9ydCB7XG4gIHVzZVZpcnR1YWxTY3JvbGwsXG4gIHVzZVZpcnR1YWxTY3JvbGxQcm9wc1xufSBmcm9tICcuL3VzZS12aXJ0dWFsLXNjcm9sbC5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgZ2V0U2Nyb2xsVGFyZ2V0LCBzY3JvbGxUYXJnZXRQcm9wIH0gZnJvbSAnLi4vLi4vdXRpbHMvc2Nyb2xsL3Njcm9sbC5qcydcbmltcG9ydCB7IGxpc3Rlbk9wdHMgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7IGhNZXJnZVNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5cbmNvbnN0IGNvbXBzID0ge1xuICBsaXN0OiBRTGlzdCxcbiAgdGFibGU6IFFNYXJrdXBUYWJsZVxufVxuXG5jb25zdCB0eXBlT3B0aW9ucyA9IFsnbGlzdCcsICd0YWJsZScsICdfX3F0YWJsZSddXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FWaXJ0dWFsU2Nyb2xsJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZVZpcnR1YWxTY3JvbGxQcm9wcyxcblxuICAgIHR5cGU6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdsaXN0JyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiB0eXBlT3B0aW9ucy5pbmNsdWRlcyh2KVxuICAgIH0sXG5cbiAgICBpdGVtczoge1xuICAgICAgdHlwZTogQXJyYXksXG4gICAgICBkZWZhdWx0OiAoKSA9PiBbXVxuICAgIH0sXG5cbiAgICBpdGVtc0ZuOiBGdW5jdGlvbixcbiAgICBpdGVtc1NpemU6IE51bWJlcixcblxuICAgIHNjcm9sbFRhcmdldDogc2Nyb2xsVGFyZ2V0UHJvcFxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBhdHRycyB9KSB7XG4gICAgbGV0IGxvY2FsU2Nyb2xsVGFyZ2V0XG4gICAgY29uc3Qgcm9vdFJlZiA9IHNoYWxsb3dSZWYobnVsbClcblxuICAgIGNvbnN0IHZpcnR1YWxTY3JvbGxMZW5ndGggPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuaXRlbXNTaXplID49IDAgJiYgcHJvcHMuaXRlbXNGbiAhPT0gdm9pZCAwXG4gICAgICAgID8gTnVtYmVyLnBhcnNlSW50KHByb3BzLml0ZW1zU2l6ZSwgMTApXG4gICAgICAgIDogQXJyYXkuaXNBcnJheShwcm9wcy5pdGVtcylcbiAgICAgICAgICA/IHByb3BzLml0ZW1zLmxlbmd0aFxuICAgICAgICAgIDogMFxuICAgIClcblxuICAgIGNvbnN0IHtcbiAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLFxuICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwsXG4gICAgICBwYWRWaXJ0dWFsU2Nyb2xsLFxuICAgICAgb25WaXJ0dWFsU2Nyb2xsRXZ0XG4gICAgfSA9IHVzZVZpcnR1YWxTY3JvbGwoe1xuICAgICAgdmlydHVhbFNjcm9sbExlbmd0aCxcbiAgICAgIGdldFZpcnR1YWxTY3JvbGxUYXJnZXQsXG4gICAgICBnZXRWaXJ0dWFsU2Nyb2xsRWxcbiAgICB9KVxuXG4gICAgY29uc3QgdmlydHVhbFNjcm9sbFNjb3BlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKHZpcnR1YWxTY3JvbGxMZW5ndGgudmFsdWUgPT09IDApIHtcbiAgICAgICAgcmV0dXJuIFtdXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG1hcEZuID0gKGl0ZW0sIGkpID0+ICh7XG4gICAgICAgIGluZGV4OiB2aXJ0dWFsU2Nyb2xsU2xpY2VSYW5nZS52YWx1ZS5mcm9tICsgaSxcbiAgICAgICAgaXRlbVxuICAgICAgfSlcblxuICAgICAgcmV0dXJuIHByb3BzLml0ZW1zRm4gPT09IHZvaWQgMFxuICAgICAgICA/IHByb3BzLml0ZW1zXG4gICAgICAgICAgICAuc2xpY2UoXG4gICAgICAgICAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLmZyb20sXG4gICAgICAgICAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLnRvXG4gICAgICAgICAgICApXG4gICAgICAgICAgICAubWFwKG1hcEZuKVxuICAgICAgICA6IHByb3BzXG4gICAgICAgICAgICAuaXRlbXNGbihcbiAgICAgICAgICAgICAgdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUuZnJvbSxcbiAgICAgICAgICAgICAgdmlydHVhbFNjcm9sbFNsaWNlUmFuZ2UudmFsdWUudG8gLVxuICAgICAgICAgICAgICAgIHZpcnR1YWxTY3JvbGxTbGljZVJhbmdlLnZhbHVlLmZyb21cbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5tYXAobWFwRm4pXG4gICAgfSlcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLXZpcnR1YWwtc2Nyb2xsIHEtdmlydHVhbC1zY3JvbGwnICtcbiAgICAgICAgKHByb3BzLnZpcnR1YWxTY3JvbGxIb3Jpem9udGFsID8gJy0taG9yaXpvbnRhbCcgOiAnLS12ZXJ0aWNhbCcpICtcbiAgICAgICAgKHByb3BzLnNjcm9sbFRhcmdldCAhPT0gdm9pZCAwID8gJycgOiAnIHNjcm9sbCcpXG4gICAgKVxuXG4gICAgY29uc3QgYXR0cmlidXRlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBwcm9wcy5zY3JvbGxUYXJnZXQgIT09IHZvaWQgMCA/IHt9IDogeyB0YWJpbmRleDogMCB9XG4gICAgKVxuXG4gICAgd2F0Y2godmlydHVhbFNjcm9sbExlbmd0aCwgKCkgPT4ge1xuICAgICAgbG9jYWxSZXNldFZpcnR1YWxTY3JvbGwoKVxuICAgIH0pXG5cbiAgICB3YXRjaChcbiAgICAgICgpID0+IHByb3BzLnNjcm9sbFRhcmdldCxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdW5jb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgICAgICBjb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgICAgfVxuICAgIClcblxuICAgIGZ1bmN0aW9uIGdldFZpcnR1YWxTY3JvbGxFbCgpIHtcbiAgICAgIC8vIG5vdGhpbmcgZ2V0cyByZW5kZXJlZCB3aXRob3V0IHRoZSBkZWZhdWx0IHNjb3BlZCBzbG90LFxuICAgICAgLy8gd2hpY2ggbGVhdmVzIHVzIHdpdGhvdXQgYSByb290IGVsZW1lbnRcbiAgICAgIGNvbnN0IGVsID0gcm9vdFJlZi52YWx1ZVxuICAgICAgcmV0dXJuIGVsID09PSBudWxsID8gbnVsbCA6IGVsLiRlbCB8fCBlbFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFZpcnR1YWxTY3JvbGxUYXJnZXQoKSB7XG4gICAgICByZXR1cm4gbG9jYWxTY3JvbGxUYXJnZXRcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjb25maWd1cmVTY3JvbGxUYXJnZXQoKSB7XG4gICAgICBjb25zdCBlbCA9IGdldFZpcnR1YWxTY3JvbGxFbCgpXG4gICAgICBpZiAoZWwgPT09IG51bGwpIHJldHVyblxuXG4gICAgICBsb2NhbFNjcm9sbFRhcmdldCA9IGdldFNjcm9sbFRhcmdldChlbCwgcHJvcHMuc2Nyb2xsVGFyZ2V0KVxuICAgICAgbG9jYWxTY3JvbGxUYXJnZXQuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICAgJ3Njcm9sbCcsXG4gICAgICAgIG9uVmlydHVhbFNjcm9sbEV2dCxcbiAgICAgICAgbGlzdGVuT3B0cy5wYXNzaXZlXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdW5jb25maWd1cmVTY3JvbGxUYXJnZXQoKSB7XG4gICAgICBpZiAobG9jYWxTY3JvbGxUYXJnZXQgIT09IHZvaWQgMCkge1xuICAgICAgICBsb2NhbFNjcm9sbFRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyKFxuICAgICAgICAgICdzY3JvbGwnLFxuICAgICAgICAgIG9uVmlydHVhbFNjcm9sbEV2dCxcbiAgICAgICAgICBsaXN0ZW5PcHRzLnBhc3NpdmVcbiAgICAgICAgKVxuICAgICAgICBsb2NhbFNjcm9sbFRhcmdldCA9IHZvaWQgMFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIF9fZ2V0VmlydHVhbENoaWxkcmVuKCkge1xuICAgICAgbGV0IGNoaWxkID0gcGFkVmlydHVhbFNjcm9sbChcbiAgICAgICAgcHJvcHMudHlwZSA9PT0gJ2xpc3QnID8gJ2RpdicgOiAndGJvZHknLFxuICAgICAgICB2aXJ0dWFsU2Nyb2xsU2NvcGUudmFsdWUubWFwKHNsb3RzLmRlZmF1bHQpXG4gICAgICApXG5cbiAgICAgIGlmIChzbG90cy5iZWZvcmUgIT09IHZvaWQgMCkge1xuICAgICAgICAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdW5pY29ybi9wcmVmZXItc3ByZWFkXG4gICAgICAgIGNoaWxkID0gc2xvdHMuYmVmb3JlKCkuY29uY2F0KGNoaWxkKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gaE1lcmdlU2xvdChzbG90cy5hZnRlciwgY2hpbGQpXG4gICAgfVxuXG4gICAgLy8gZGlyZWN0bHkgaW4gc2V0dXAgKG5vdCBvbkJlZm9yZU1vdW50LCB3aGljaCBuZXZlciBydW5zIGR1cmluZ1xuICAgIC8vIFNTUikgc28gdGhlIHNlcnZlciByZW5kZXJzIHRoZSBzYW1lIHBhZGRpbmcgc2l6ZXMgdGhlIGNsaWVudFxuICAgIC8vIGNvbXB1dGVzIGJlZm9yZSBoeWRyYXRpbmcg4oCUIGVsc2UgZXZlcnkgU1NSIHVzYWdlIGxvZ3MgYVxuICAgIC8vIGh5ZHJhdGlvbiBzdHlsZSBtaXNtYXRjaCBvbiB0aGUgcGFkZGluZyBlbGVtZW50c1xuICAgIGxvY2FsUmVzZXRWaXJ0dWFsU2Nyb2xsKClcblxuICAgIG9uTW91bnRlZCgoKSA9PiB7XG4gICAgICBjb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgIH0pXG5cbiAgICBvbkFjdGl2YXRlZCgoKSA9PiB7XG4gICAgICBjb25maWd1cmVTY3JvbGxUYXJnZXQoKVxuICAgIH0pXG5cbiAgICBvbkRlYWN0aXZhdGVkKCgpID0+IHtcbiAgICAgIHVuY29uZmlndXJlU2Nyb2xsVGFyZ2V0KClcbiAgICB9KVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIHVuY29uZmlndXJlU2Nyb2xsVGFyZ2V0KClcbiAgICB9KVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGlmIChzbG90cy5kZWZhdWx0ID09PSB2b2lkIDApIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihcbiAgICAgICAgICAnUVZpcnR1YWxTY3JvbGw6IGRlZmF1bHQgc2NvcGVkIHNsb3QgaXMgcmVxdWlyZWQgZm9yIHJlbmRlcmluZydcbiAgICAgICAgKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHByb3BzLnR5cGUgPT09ICdfX3F0YWJsZSdcbiAgICAgICAgPyBnZXRUYWJsZU1pZGRsZShcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgcmVmOiByb290UmVmLFxuICAgICAgICAgICAgICBjbGFzczogJ3EtdGFibGVfX21pZGRsZSAnICsgY2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICAgICAgLy8gc2Nyb2xsYWJsZSByZWdpb246IGtleWJvYXJkIHVzZXJzIG5lZWQgYSB3YXkgaW4gKFdDQUcgMi4xLjEpXG4gICAgICAgICAgICAgIHRhYmluZGV4OiAwXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgX19nZXRWaXJ0dWFsQ2hpbGRyZW4oKVxuICAgICAgICAgIClcbiAgICAgICAgOiBoKFxuICAgICAgICAgICAgY29tcHNbcHJvcHMudHlwZV0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIC4uLmF0dHJzLFxuICAgICAgICAgICAgICByZWY6IHJvb3RSZWYsXG4gICAgICAgICAgICAgIGNsYXNzOiBbYXR0cnMuY2xhc3MsIGNsYXNzZXMudmFsdWVdLFxuICAgICAgICAgICAgICAuLi5hdHRyaWJ1dGVzLnZhbHVlXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgX19nZXRWaXJ0dWFsQ2hpbGRyZW5cbiAgICAgICAgICApXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQsIGggfSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQge1xuICBjcmVhdGVTaXplU3R5bGUsXG4gIHVzZVNpemVQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1zaXplL3VzZS1zaXplLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoTWVyZ2VTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuXG5jb25zdCBnZXRTaXplU3R5bGUgPSAvKiNfX1BVUkVfXyovIGNyZWF0ZVNpemVTdHlsZSh7XG4gIHhzOiAyLFxuICBzbTogNCxcbiAgbWQ6IDYsXG4gIGxnOiAxMCxcbiAgeGw6IDE0XG59KVxuXG5mdW5jdGlvbiB3aWR0aCh2YWwpIHtcbiAgcmV0dXJuIHtcbiAgICB0cmFuc2Zvcm06IGBzY2FsZVgoJHt2YWx9KWBcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRTGluZWFyUHJvZ3Jlc3MnLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlRGFya1Byb3BzLFxuICAgIC4uLnVzZVNpemVQcm9wcyxcblxuICAgIHZhbHVlOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiAwXG4gICAgfSxcbiAgICBidWZmZXI6IE51bWJlcixcblxuICAgIGNvbG9yOiBTdHJpbmcsXG4gICAgdHJhY2tDb2xvcjogU3RyaW5nLFxuXG4gICAgcmV2ZXJzZTogQm9vbGVhbixcbiAgICBzdHJpcGU6IEJvb2xlYW4sXG4gICAgaW5kZXRlcm1pbmF0ZTogQm9vbGVhbixcbiAgICBxdWVyeTogQm9vbGVhbixcbiAgICByb3VuZGVkOiBCb29sZWFuLFxuXG4gICAgYW5pbWF0aW9uU3BlZWQ6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiAyMTAwXG4gICAgfSxcblxuICAgIGluc3RhbnRGZWVkYmFjazogQm9vbGVhblxuICB9LFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzIH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG5cbiAgICBjb25zdCBtb3Rpb24gPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5pbmRldGVybWluYXRlIHx8IHByb3BzLnF1ZXJ5KVxuICAgIGNvbnN0IHN0eWxlID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIC4uLmdldFNpemVTdHlsZShwcm9wcy5zaXplKSxcbiAgICAgICctLXEtbGluZWFyLXByb2dyZXNzLXNwZWVkJzogYCR7cHJvcHMuYW5pbWF0aW9uU3BlZWR9bXNgXG4gICAgfSkpXG5cbiAgICBjb25zdCBjbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICAncS1saW5lYXItcHJvZ3Jlc3MnICtcbiAgICAgICAgKHByb3BzLmNvbG9yICE9PSB2b2lkIDAgPyBgIHRleHQtJHtwcm9wcy5jb2xvcn1gIDogJycpICtcbiAgICAgICAgKHByb3BzLnJldmVyc2UgfHwgcHJvcHMucXVlcnkgPyAnIHEtbGluZWFyLXByb2dyZXNzLS1yZXZlcnNlJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5yb3VuZGVkID8gJyByb3VuZGVkLWJvcmRlcnMnIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgdHJhY2tTdHlsZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgICB3aWR0aChwcm9wcy5idWZmZXIgIT09IHZvaWQgMCA/IHByb3BzLmJ1ZmZlciA6IDEpXG4gICAgKVxuICAgIGNvbnN0IHRyYW5zaXRpb25TdWZmaXggPSBjb21wdXRlZChcbiAgICAgICgpID0+IGB3aXRoJHtwcm9wcy5pbnN0YW50RmVlZGJhY2sgPyAnb3V0JyA6ICcnfS10cmFuc2l0aW9uYFxuICAgIClcblxuICAgIGNvbnN0IHRyYWNrQ2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLWxpbmVhci1wcm9ncmVzc19fdHJhY2sgYWJzb2x1dGUtZnVsbCcgK1xuICAgICAgICBgIHEtbGluZWFyLXByb2dyZXNzX190cmFjay0tJHt0cmFuc2l0aW9uU3VmZml4LnZhbHVlfWAgK1xuICAgICAgICBgIHEtbGluZWFyLXByb2dyZXNzX190cmFjay0tJHtpc0RhcmsoKSA/ICdkYXJrJyA6ICdsaWdodCd9YCArXG4gICAgICAgIChwcm9wcy50cmFja0NvbG9yICE9PSB2b2lkIDAgPyBgIGJnLSR7cHJvcHMudHJhY2tDb2xvcn1gIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgbW9kZWxTdHlsZSA9IGNvbXB1dGVkKCgpID0+IHdpZHRoKG1vdGlvbi52YWx1ZSA/IDEgOiBwcm9wcy52YWx1ZSkpXG4gICAgY29uc3QgbW9kZWxDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3EtbGluZWFyLXByb2dyZXNzX19tb2RlbCBhYnNvbHV0ZS1mdWxsJyArXG4gICAgICAgIGAgcS1saW5lYXItcHJvZ3Jlc3NfX21vZGVsLS0ke3RyYW5zaXRpb25TdWZmaXgudmFsdWV9YCArXG4gICAgICAgIGAgcS1saW5lYXItcHJvZ3Jlc3NfX21vZGVsLS0ke21vdGlvbi52YWx1ZSA/ICdpbicgOiAnJ31kZXRlcm1pbmF0ZWBcbiAgICApXG5cbiAgICBjb25zdCBzdHJpcGVTdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7IHdpZHRoOiBgJHtwcm9wcy52YWx1ZSAqIDEwMH0lYCB9KSlcbiAgICBjb25zdCBzdHJpcGVDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgYHEtbGluZWFyLXByb2dyZXNzX19zdHJpcGUgYWJzb2x1dGUtJHtwcm9wcy5yZXZlcnNlID8gJ3JpZ2h0JyA6ICdsZWZ0J31gICtcbiAgICAgICAgYCBxLWxpbmVhci1wcm9ncmVzc19fc3RyaXBlLS0ke3RyYW5zaXRpb25TdWZmaXgudmFsdWV9YFxuICAgIClcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiB0cmFja0NsYXNzLnZhbHVlLFxuICAgICAgICAgIHN0eWxlOiB0cmFja1N0eWxlLnZhbHVlXG4gICAgICAgIH0pLFxuXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogbW9kZWxDbGFzcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogbW9kZWxTdHlsZS52YWx1ZVxuICAgICAgICB9KVxuICAgICAgXVxuXG4gICAgICBpZiAocHJvcHMuc3RyaXBlICYmICFtb3Rpb24udmFsdWUpIHtcbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgICBjbGFzczogc3RyaXBlQ2xhc3MudmFsdWUsXG4gICAgICAgICAgICBzdHlsZTogc3RyaXBlU3R5bGUudmFsdWVcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZSxcbiAgICAgICAgICByb2xlOiAncHJvZ3Jlc3NiYXInLFxuICAgICAgICAgICdhcmlhLXZhbHVlbWluJzogMCxcbiAgICAgICAgICAnYXJpYS12YWx1ZW1heCc6IDEsXG4gICAgICAgICAgLy8gXCJxdWVyeVwiIGFuaW1hdGVzIGFzIGluZGV0ZXJtaW5hdGUsIHNvIGl0IHJlcG9ydHMgbm8gdmFsdWUgZWl0aGVyXG4gICAgICAgICAgJ2FyaWEtdmFsdWVub3cnOlxuICAgICAgICAgICAgcHJvcHMuaW5kZXRlcm1pbmF0ZSB8fCBwcm9wcy5xdWVyeSA/IHZvaWQgMCA6IHByb3BzLnZhbHVlXG4gICAgICAgIH0sXG4gICAgICAgIGhNZXJnZVNsb3Qoc2xvdHMuZGVmYXVsdCwgY2hpbGQpXG4gICAgICApXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgUmVhY3RpdmVFZmZlY3QsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgbmV4dFRpY2ssXG4gIG9uQWN0aXZhdGVkLFxuICBvbkJlZm9yZVVubW91bnQsXG4gIG9uRGVhY3RpdmF0ZWQsXG4gIG9uTW91bnRlZCxcbiAgcmVmLFxuICB0b1ZhbHVlLFxuICB3YXRjaFxufSBmcm9tICd2dWUnXG5cbmltcG9ydCBIaXN0b3J5IGZyb20gJy4uLy4uL3BsdWdpbnMvcHJpdmF0ZS5oaXN0b3J5L0hpc3RvcnkuanMnXG5pbXBvcnQge1xuICBnZXRUYXJnZXRFbGVtZW50LFxuICB2bUhhc1JvdXRlcixcbiAgdm1Jc0Rlc3Ryb3llZFxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnZtL3ZtLmpzJ1xuaW1wb3J0IHtcbiAgZ2V0SG9yaXpvbnRhbFNjcm9sbFBvc2l0aW9uLFxuICBnZXRWZXJ0aWNhbFNjcm9sbFBvc2l0aW9uXG59IGZyb20gJy4uLy4uL3V0aWxzL3Njcm9sbC9zY3JvbGwuanMnXG5pbXBvcnQge1xuICBhZGREZXRhY2hlZEZ1bGxzY3JlZW4sXG4gIHJlbW92ZURldGFjaGVkRnVsbHNjcmVlblxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmZvY3VzL2RldGFjaGVkLWZ1bGxzY3JlZW4uanMnXG5pbXBvcnQgeyBicmluZ0dsb2JhbE5vZGVzVG9Gcm9udCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY29uZmlnL25vZGVzLmpzJ1xuaW1wb3J0IHsgbm9vcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuXG4vKlxuICogVXNhZ2U6XG4gKiAgICBjb25zdCB7XG4gKiAgICAgIGluRnVsbHNjcmVlbiwgc2V0RnVsbHNjcmVlbiwgZXhpdEZ1bGxzY3JlZW4sIHRvZ2dsZUZ1bGxzY3JlZW5cbiAqICAgIH0gPSB1c2VTb2Z0RnVsbHNjcmVlbihvcHRpb25zKVxuICpcbiAqIG9wdGlvbnMgLSBwbGFpbiBvYmplY3QsIHJlZiBvciBnZXR0ZXIgb2Y6XG4gKiAgICB0YXJnZXQgICAgICAtIHJlZiAob3IgZ2V0dGVyKSBvZiBhbiBFbGVtZW50IG9yIGEgY29tcG9uZW50IGluc3RhbmNlO1xuICogICAgICAgICAgICAgICAgICBkZWZhdWx0cyB0byB0aGUgcm9vdCBlbGVtZW50IG9mIHRoZSBjdXJyZW50IGNvbXBvbmVudFxuICogICAgZnVsbHNjcmVlbiAgLSB0aGUgcmVxdWVzdGVkIHN0YXRlOyB0aGUgZWxlbWVudCBlbnRlcnMgb3IgbGVhdmVzXG4gKiAgICAgICAgICAgICAgICAgIGZ1bGxzY3JlZW4gd2hlbmV2ZXIgaXQgY2hhbmdlcyAoYSByZXF1ZXN0IG1hZGUgd2hpbGUgdGhlXG4gKiAgICAgICAgICAgICAgICAgIHRhcmdldCBjYW5ub3QgYmUgcmVzb2x2ZWQgeWV0IHdhaXRzIGZvciBpdDsgdGhlIGVsZW1lbnRcbiAqICAgICAgICAgICAgICAgICAgYWxzbyByZS1lbnRlcnMgd2hlbiBpdHMgS2VlcEFsaXZlLWNhY2hlZCBjb21wb25lbnQgZ2V0c1xuICogICAgICAgICAgICAgICAgICBhY3RpdmF0ZWQgYWdhaW47IGRlZmF1bHQ6IGZhbHNlKVxuICogICAgbm9Sb3V0ZUV4aXQgLSBrZWVwIHRoZSBmdWxsc2NyZWVuIHN0YXRlIGFjcm9zcyByb3V0ZSBjaGFuZ2VzXG4gKiAgICAgICAgICAgICAgICAgIChkZWZhdWx0OiBmYWxzZSlcbiAqXG4gKiBUaGUgZWxlbWVudCBnZXRzIG1vdmVkIHRvIDxib2R5PiAoYSBmaWxsZXIgbm9kZSBob2xkcyBpdHMgcGxhY2UpIHNvIHRoYXRcbiAqIGl0IGVzY2FwZXMgYW55IGFuY2VzdG9yIG92ZXJmbG93LCB0cmFuc2Zvcm0gb3Igc3RhY2tpbmcgY29udGV4dDsgdGhlXG4gKiBjb25zdW1lciBzdHlsZXMgaXQgZm9yIHRoZSBvY2Nhc2lvbiAodGhlIGBmdWxsc2NyZWVuYCBDU1MgY2xhc3MpLlxuICovXG5cbmxldCBjb3VudGVyID0gMFxubGV0IHJlc3RvcmVTdGF0ZSA9IG51bGxcblxuLyoqXG4gKiBEZXRhY2hpbmcgYW4gZWxlbWVudCBkcm9wcyB0aGUgZm9jdXMgKGFuZCBhbnkgY2FyZXQpIGl0IGhvbGRzLCBhbmRcbiAqIGJyb3dzZXJzIGRvIG5vdCBicmluZyBlaXRoZXIgYmFjayBvbiByZS1pbnNlcnRpb24gKCMxNzg0MykuIENhcHR1cmVkXG4gKiBiZWZvcmUgYSBtb3ZlLCByZXN0b3JlZCBhZnRlciBpdC5cbiAqXG4gKiBUaGUgY2FyZXQvc2VsZWN0aW9uIG9mIGFuIGlucHV0IG9yIHRleHRhcmVhIGlzIGVsZW1lbnQgc3RhdGUgYW5kIGNvbWVzXG4gKiBiYWNrIHdpdGggZm9jdXMoKSBvbiBpdHMgb3duOyBhIGNvbnRlbnRlZGl0YWJsZSBjYXJldCBsaXZlcyBvbiB0aGVcbiAqIGRvY3VtZW50IFNlbGVjdGlvbiwgd2hpY2ggaXMgY2FwdHVyZWQgYXMgcGxhaW4gYm91bmRhcnkgdmFsdWVzIC0tIG5vZGVcbiAqIHJlbW92YWwgcmUtdGFyZ2V0cyBsaXZlIFJhbmdlIG9iamVjdHMgdG8gdGhlIG9sZCBwYXJlbnQuXG4gKi9cbmZ1bmN0aW9uIGNhcHR1cmVGb2N1c1dpdGhpbihlbCkge1xuICBjb25zdCBhY3RpdmVFbCA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnRcblxuICBpZiAoXG4gICAgYWN0aXZlRWwgPT09IG51bGwgfHxcbiAgICBhY3RpdmVFbCA9PT0gZG9jdW1lbnQuYm9keSB8fFxuICAgICFlbC5jb250YWlucyhhY3RpdmVFbClcbiAgKSB7XG4gICAgcmV0dXJuIG51bGxcbiAgfVxuXG4gIGNvbnN0IGNhcHR1cmUgPSB7IGFjdGl2ZUVsIH1cblxuICBpZiAoYWN0aXZlRWwuaXNDb250ZW50RWRpdGFibGUgPT09IHRydWUpIHtcbiAgICBjb25zdCBzZWxlY3Rpb24gPSBkb2N1bWVudC5nZXRTZWxlY3Rpb24oKVxuXG4gICAgaWYgKHNlbGVjdGlvbi5yYW5nZUNvdW50ICE9PSAwICYmIGVsLmNvbnRhaW5zKHNlbGVjdGlvbi5hbmNob3JOb2RlKSkge1xuICAgICAgY2FwdHVyZS5hbmNob3JOb2RlID0gc2VsZWN0aW9uLmFuY2hvck5vZGVcbiAgICAgIGNhcHR1cmUuYW5jaG9yT2Zmc2V0ID0gc2VsZWN0aW9uLmFuY2hvck9mZnNldFxuICAgICAgY2FwdHVyZS5mb2N1c05vZGUgPSBzZWxlY3Rpb24uZm9jdXNOb2RlXG4gICAgICBjYXB0dXJlLmZvY3VzT2Zmc2V0ID0gc2VsZWN0aW9uLmZvY3VzT2Zmc2V0XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGNhcHR1cmVcbn1cblxuZnVuY3Rpb24gcmVzdG9yZUZvY3VzKGNhcHR1cmUpIHtcbiAgaWYgKGNhcHR1cmUgPT09IG51bGwgfHwgIWNhcHR1cmUuYWN0aXZlRWwuaXNDb25uZWN0ZWQpIHJldHVyblxuXG4gIGNhcHR1cmUuYWN0aXZlRWwuZm9jdXMoeyBwcmV2ZW50U2Nyb2xsOiB0cnVlIH0pXG5cbiAgaWYgKGNhcHR1cmUuYW5jaG9yTm9kZSAhPT0gdm9pZCAwICYmIGNhcHR1cmUuYW5jaG9yTm9kZS5pc0Nvbm5lY3RlZCkge1xuICAgIGRvY3VtZW50XG4gICAgICAuZ2V0U2VsZWN0aW9uKClcbiAgICAgIC5zZXRCYXNlQW5kRXh0ZW50KFxuICAgICAgICBjYXB0dXJlLmFuY2hvck5vZGUsXG4gICAgICAgIGNhcHR1cmUuYW5jaG9yT2Zmc2V0LFxuICAgICAgICBjYXB0dXJlLmZvY3VzTm9kZSxcbiAgICAgICAgY2FwdHVyZS5mb2N1c09mZnNldFxuICAgICAgKVxuICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHVzZVNvZnRGdWxsc2NyZWVuKG9wdGlvbnMpIHtcbiAgY29uc3QgaW5GdWxsc2NyZWVuID0gcmVmKGZhbHNlKVxuXG4gIGlmIChfX1FVQVNBUl9TU1JfU0VSVkVSX18pIHtcbiAgICByZXR1cm4ge1xuICAgICAgaW5GdWxsc2NyZWVuLFxuICAgICAgc2V0RnVsbHNjcmVlbjogbm9vcCxcbiAgICAgIGV4aXRGdWxsc2NyZWVuOiBub29wLFxuICAgICAgdG9nZ2xlRnVsbHNjcmVlbjogbm9vcFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHZtID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICBsZXQgdGFyZ2V0LFxuICAgIC8vIHRoZSBlbGVtZW50IGN1cnJlbnRseSBpbiBmdWxsc2NyZWVuOyByZWFkIGxpdmUgYnkgdGhlIGRldGFjaGVkXG4gICAgLy8gcmVnaXN0cnksIHNvIGEgc3dhcHBlZCB0YXJnZXQgaXMgcGlja2VkIHVwIG9uIGl0cyBuZXh0IGxvb2t1cFxuICAgIGVsID0gbnVsbCxcbiAgICBmaWxsZXJOb2RlID0gbnVsbCxcbiAgICBoaXN0b3J5RW50cnksXG4gICAgbm9Sb3V0ZUV4aXQgPSBmYWxzZSxcbiAgICByZXF1ZXN0ZWQsXG4gICAgLy8gYSBgZnVsbHNjcmVlbmAgcmVxdWVzdCB0aGF0IGZvdW5kIG5vIHRhcmdldCB5ZXQ7IGhvbm9yZWQgYXMgc29vblxuICAgIC8vIGFzIG9uZSByZXNvbHZlc1xuICAgIHBlbmRpbmcgPSBmYWxzZSxcbiAgICAvLyBwbGFpbiBtaXJyb3Igb2YgaW5GdWxsc2NyZWVuOiBzZXRGdWxsc2NyZWVuKCkgcnVucyBpbnNpZGUgdGhlXG4gICAgLy8gZWZmZWN0IG9uIGEgcmVxdWVzdCBjaGFuZ2UsIGFuZCByZWFkaW5nIHRoZSByZWYgdGhlcmUgd291bGQgbWFrZVxuICAgIC8vIHRoZSBlZmZlY3QgdHJhY2sgaXRzIG93biBvdXRwdXRcbiAgICBhY3RpdmUgPSBmYWxzZSxcbiAgICAvLyB0aGUgc2Nyb2xsIHJlc3RvcmUgc2NoZWR1bGVkIGFmdGVyIHRoZSBsYXN0IGV4aXRcbiAgICByZXN0b3JlVG9rZW4gPSAwXG5cbiAgZnVuY3Rpb24gZ2V0RWwoKSB7XG4gICAgcmV0dXJuIGVsXG4gIH1cblxuICBmdW5jdGlvbiBpc0Rlc3Ryb3llZCgpIHtcbiAgICByZXR1cm4gdm0gIT09IG51bGwgJiYgdm1Jc0Rlc3Ryb3llZCh2bSlcbiAgfVxuXG4gIGZ1bmN0aW9uIGNhbmNlbFJlc3RvcmUoKSB7XG4gICAgcmVzdG9yZVRva2VuKytcbiAgfVxuXG4gIGZ1bmN0aW9uIHNldEZ1bGxzY3JlZW4oKSB7XG4gICAgaWYgKGFjdGl2ZSB8fCBpc0Rlc3Ryb3llZCgpKSByZXR1cm5cblxuICAgIGNvbnN0IG5vZGUgPSBnZXRUYXJnZXRFbGVtZW50KHRhcmdldCwgdm0pXG4gICAgaWYgKG5vZGUgPT09IG51bGwpIHtcbiAgICAgIHBlbmRpbmcgPSByZXF1ZXN0ZWRcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHBlbmRpbmcgPSBmYWxzZVxuICAgIGNhbmNlbFJlc3RvcmUoKVxuXG4gICAgaWYgKGNvdW50ZXIgPT09IDApIHtcbiAgICAgIHJlc3RvcmVTdGF0ZSA9IHtcbiAgICAgICAgbGVmdDogZ2V0SG9yaXpvbnRhbFNjcm9sbFBvc2l0aW9uKHdpbmRvdyksXG4gICAgICAgIHRvcDogZ2V0VmVydGljYWxTY3JvbGxQb3NpdGlvbih3aW5kb3cpLFxuICAgICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0XG4gICAgICB9XG4gICAgfVxuXG4gICAgZWwgPSBub2RlXG4gICAgYWN0aXZlID0gdHJ1ZVxuICAgIGluRnVsbHNjcmVlbi52YWx1ZSA9IHRydWVcblxuICAgIGlmIChmaWxsZXJOb2RlID09PSBudWxsKSB7XG4gICAgICBmaWxsZXJOb2RlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXG4gICAgfVxuXG4gICAgY29uc3QgZm9jdXNDYXB0dXJlID0gY2FwdHVyZUZvY3VzV2l0aGluKGVsKVxuXG4gICAgZWwucmVwbGFjZVdpdGgoZmlsbGVyTm9kZSlcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZChlbClcblxuICAgIC8vIGFwcGVuZGluZyBhZnRlciB0aGUgcG9ydGFsIG5vZGVzIHdvdWxkIGJ1cnkgZXZlcnkgb3BlbiBwb3B1cFxuICAgIC8vIChzYW1lIHotaW5kZXgsIGxhdGVyIGluIERPTSBwYWludHMgb24gdG9wKSAtLSByZXN0b3JlIHRoZWlyXG4gICAgLy8gcGFpbnQgb3JkZXIgKCMxODUxMylcbiAgICBicmluZ0dsb2JhbE5vZGVzVG9Gcm9udCgpXG5cbiAgICBhZGREZXRhY2hlZEZ1bGxzY3JlZW4oZmlsbGVyTm9kZSwgZ2V0RWwpXG5cbiAgICAvLyBhZnRlciB0aGUgcmVnaXN0cnkgZW50cnksIHNvIHRoYXQgYSBmb2N1cyB0cmFwIHdhdGNoaW5nIGZvY3VzaW5cbiAgICAvLyAoUURpYWxvZykgYWxyZWFkeSByZXNvbHZlcyB0aGUgZGV0YWNoZWQgZWxlbWVudCBhcyBsb2dpY2FsbHkgb3duZWRcbiAgICByZXN0b3JlRm9jdXMoZm9jdXNDYXB0dXJlKVxuXG4gICAgY291bnRlcisrXG4gICAgaWYgKGNvdW50ZXIgPT09IDEpIHtcbiAgICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmFkZCgncS1ib2R5LS1mdWxsc2NyZWVuLW1peGluJylcbiAgICB9XG5cbiAgICBoaXN0b3J5RW50cnkgPSB7XG4gICAgICBoYW5kbGVyOiBleGl0RnVsbHNjcmVlblxuICAgIH1cbiAgICBIaXN0b3J5LmFkZChoaXN0b3J5RW50cnkpXG4gIH1cblxuICBmdW5jdGlvbiBleGl0RnVsbHNjcmVlbigpIHtcbiAgICBpZiAoIWFjdGl2ZSkgcmV0dXJuXG5cbiAgICBpZiAoaGlzdG9yeUVudHJ5ICE9PSB2b2lkIDApIHtcbiAgICAgIEhpc3RvcnkucmVtb3ZlKGhpc3RvcnlFbnRyeSlcbiAgICAgIGhpc3RvcnlFbnRyeSA9IHZvaWQgMFxuICAgIH1cblxuICAgIHJlbW92ZURldGFjaGVkRnVsbHNjcmVlbihmaWxsZXJOb2RlKVxuXG4gICAgLy8gdGhlIGVsZW1lbnQgaXMgb25seSBwdXQgYmFjayB3aGVyZSBpdCBjYW1lIGZyb20gd2hpbGUgaXQgc3RpbGxcbiAgICAvLyBsaXZlcyBpbiB0aGUgRE9NOyBhIGRlYWN0aXZhdGVkIChLZWVwQWxpdmUpIG9yIHJlbW92ZWQgb25lIGhhc1xuICAgIC8vIGFscmVhZHkgYmVlbiBtb3ZlZCBlbHNld2hlcmUgYnkgVnVlXG4gICAgaWYgKGVsLmlzQ29ubmVjdGVkKSB7XG4gICAgICBjb25zdCBmb2N1c0NhcHR1cmUgPSBjYXB0dXJlRm9jdXNXaXRoaW4oZWwpXG5cbiAgICAgIGZpbGxlck5vZGUucmVwbGFjZVdpdGgoZWwpXG4gICAgICByZXN0b3JlRm9jdXMoZm9jdXNDYXB0dXJlKVxuICAgIH0gZWxzZSB7XG4gICAgICBmaWxsZXJOb2RlLnJlbW92ZSgpXG4gICAgfVxuXG4gICAgY29uc3QgZXhpdGVkRWwgPSBlbFxuXG4gICAgYWN0aXZlID0gZmFsc2VcbiAgICBpbkZ1bGxzY3JlZW4udmFsdWUgPSBmYWxzZVxuXG4gICAgY291bnRlciA9IE1hdGgubWF4KDAsIGNvdW50ZXIgLSAxKVxuICAgIGlmIChjb3VudGVyICE9PSAwKSByZXR1cm5cblxuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LnJlbW92ZSgncS1ib2R5LS1mdWxsc2NyZWVuLW1peGluJylcblxuICAgIGlmIChyZXN0b3JlU3RhdGUgPT09IG51bGwpIHJldHVyblxuXG4gICAgY29uc3QgeyBsZWZ0LCB0b3AsIHdpZHRoLCBoZWlnaHQgfSA9IHJlc3RvcmVTdGF0ZVxuICAgIHJlc3RvcmVTdGF0ZSA9IG51bGxcblxuICAgIGlmIChpc0Rlc3Ryb3llZCgpKSByZXR1cm5cblxuICAgIGNvbnN0IHRva2VuID0gKytyZXN0b3JlVG9rZW5cblxuICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgIGlmICh0b2tlbiAhPT0gcmVzdG9yZVRva2VuIHx8IGNvdW50ZXIgIT09IDAgfHwgaXNEZXN0cm95ZWQoKSkgcmV0dXJuXG5cbiAgICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICAgIGlmICh0b2tlbiAhPT0gcmVzdG9yZVRva2VuIHx8IGNvdW50ZXIgIT09IDAgfHwgaXNEZXN0cm95ZWQoKSkgcmV0dXJuXG5cbiAgICAgICAgaWYgKHdpbmRvdy5pbm5lcldpZHRoICE9PSB3aWR0aCB8fCB3aW5kb3cuaW5uZXJIZWlnaHQgIT09IGhlaWdodCkge1xuICAgICAgICAgIC8qKlxuICAgICAgICAgICAqIElmIHVzZXIgaGFzIHJlc2l6ZWQgdGhlIHdpbmRvdyB3aGlsZSBpbiBmdWxsc2NyZWVuIG1vZGUsXG4gICAgICAgICAgICogd2UgY2Fubm90IHJlc3RvcmUgdGhlIHNjcm9sbCBwb3NpdGlvbiBiZWNhdXNlIGl0IHdpbGwgYmUgd3JvbmcuXG4gICAgICAgICAgICogU28gd2UganVzdCBzY3JvbGwgdGhlIGVsZW1lbnQgaW50byB2aWV3IGluc3RlYWQsXG4gICAgICAgICAgICogd2hpY2ggaXMgdGhlIGJlc3Qgd2UgY2FuIGRvLlxuICAgICAgICAgICAqL1xuICAgICAgICAgIGV4aXRlZEVsLnNjcm9sbEludG9WaWV3KClcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB3aW5kb3cuc2Nyb2xsVG8obGVmdCwgdG9wKVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0pXG4gIH1cblxuICBmdW5jdGlvbiB0b2dnbGVGdWxsc2NyZWVuKCkge1xuICAgIGlmIChhY3RpdmUpIHtcbiAgICAgIGV4aXRGdWxsc2NyZWVuKClcbiAgICB9IGVsc2Uge1xuICAgICAgc2V0RnVsbHNjcmVlbigpXG4gICAgfVxuICB9XG5cbiAgLy8gYSByYXcgZWZmZWN0IHdpdGggYSBzeW5jIHNjaGVkdWxlciBjb3N0cyBhIGZyYWN0aW9uIG9mIHdhdGNoKCk7XG4gIC8vIGl0IHRyYWNrcyB3aGF0ZXZlciB0aGUgb3B0aW9ucyAoYW5kIGEgdGFyZ2V0IHJlZikgcmVhZFxuICBjb25zdCBlZmZlY3QgPSBuZXcgUmVhY3RpdmVFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG9wdHMgPSB0b1ZhbHVlKG9wdGlvbnMpID8/IHt9XG5cbiAgICB0YXJnZXQgPSBvcHRzLnRhcmdldFxuICAgIG5vUm91dGVFeGl0ID0gb3B0cy5ub1JvdXRlRXhpdCA9PT0gdHJ1ZVxuXG4gICAgLy8gcmVzb2x2ZWQgb24gZXZlcnkgcnVuLCBzbyB0aGF0IGEgdGFyZ2V0IHJlZiBzdGF5cyB0cmFja2VkXG4gICAgY29uc3QgbmV3RWwgPSBnZXRUYXJnZXRFbGVtZW50KHRhcmdldCwgdm0pXG4gICAgY29uc3QgbmV3UmVxdWVzdGVkID0gb3B0cy5mdWxsc2NyZWVuID09PSB0cnVlXG4gICAgY29uc3QgcmVxdWVzdENoYW5nZWQgPSBuZXdSZXF1ZXN0ZWQgIT09IHJlcXVlc3RlZFxuICAgIHJlcXVlc3RlZCA9IG5ld1JlcXVlc3RlZFxuXG4gICAgaWYgKCFyZXF1ZXN0ZWQpIHtcbiAgICAgIHBlbmRpbmcgPSBmYWxzZVxuICAgIH1cblxuICAgIGlmIChhY3RpdmUgJiYgbmV3RWwgIT09IGVsKSB7XG4gICAgICAvLyB0aGUgZWxlbWVudCBpbiBmdWxsc2NyZWVuIGlzIG5vIGxvbmdlciB0aGUgdGFyZ2V0XG4gICAgICBleGl0RnVsbHNjcmVlbigpXG4gICAgICBpZiAocmVxdWVzdGVkKSBzZXRGdWxsc2NyZWVuKClcbiAgICB9IGVsc2UgaWYgKHJlcXVlc3RDaGFuZ2VkICYmIHJlcXVlc3RlZCAhPT0gYWN0aXZlKSB7XG4gICAgICBpZiAocmVxdWVzdGVkKSBzZXRGdWxsc2NyZWVuKClcbiAgICAgIGVsc2UgZXhpdEZ1bGxzY3JlZW4oKVxuICAgIH0gZWxzZSBpZiAocGVuZGluZyAmJiAhYWN0aXZlICYmIG5ld0VsICE9PSBudWxsKSB7XG4gICAgICAvLyB0aGUgdGFyZ2V0IHRoZSByZXF1ZXN0IHdhcyB3YWl0aW5nIGZvciBpcyBoZXJlXG4gICAgICBzZXRGdWxsc2NyZWVuKClcbiAgICB9XG4gIH0pXG5cbiAgZWZmZWN0LnNjaGVkdWxlciA9ICgpID0+IHtcbiAgICBlZmZlY3QucnVuKClcbiAgfVxuXG4gIGlmICh2bSAhPT0gbnVsbCkge1xuICAgIGlmICh2bUhhc1JvdXRlcih2bSkpIHtcbiAgICAgIHdhdGNoKFxuICAgICAgICAoKSA9PiB2bS5wcm94eS4kcm91dGUuZnVsbFBhdGgsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBpZiAoIW5vUm91dGVFeGl0KSBleGl0RnVsbHNjcmVlbigpXG4gICAgICAgIH1cbiAgICAgIClcbiAgICB9XG5cbiAgICAvLyBmaXJzdCBydW4gb25jZSB0aGUgdGVtcGxhdGUgcmVmcyBhbmQgdGhlIHJvb3QgZWxlbWVudCBleGlzdFxuICAgIG9uTW91bnRlZCgoKSA9PiB7XG4gICAgICBlZmZlY3QucnVuKClcbiAgICB9KVxuXG4gICAgb25EZWFjdGl2YXRlZCgoKSA9PiB7XG4gICAgICBjYW5jZWxSZXN0b3JlKClcbiAgICAgIGV4aXRGdWxsc2NyZWVuKClcbiAgICB9KVxuICAgIG9uQWN0aXZhdGVkKCgpID0+IHtcbiAgICAgIGlmIChyZXF1ZXN0ZWQpIHNldEZ1bGxzY3JlZW4oKVxuICAgIH0pXG5cbiAgICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgICAgY2FuY2VsUmVzdG9yZSgpXG4gICAgICBleGl0RnVsbHNjcmVlbigpXG4gICAgfSlcbiAgfSBlbHNlIHtcbiAgICBlZmZlY3QucnVuKClcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaW5GdWxsc2NyZWVuLFxuICAgIHNldEZ1bGxzY3JlZW4sXG4gICAgZXhpdEZ1bGxzY3JlZW4sXG4gICAgdG9nZ2xlRnVsbHNjcmVlblxuICB9XG59XG4iLCJpbXBvcnQgeyBnZXRDdXJyZW50SW5zdGFuY2UsIHdhdGNoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlU29mdEZ1bGxzY3JlZW4gZnJvbSAnLi4vdXNlLXNvZnQtZnVsbHNjcmVlbi91c2Utc29mdC1mdWxsc2NyZWVuLmpzJ1xuXG5leHBvcnQgY29uc3QgdXNlRnVsbHNjcmVlblByb3BzID0ge1xuICBmdWxsc2NyZWVuOiBCb29sZWFuLFxuICBub1JvdXRlRnVsbHNjcmVlbkV4aXQ6IEJvb2xlYW5cbn1cblxuZXhwb3J0IGNvbnN0IHVzZUZ1bGxzY3JlZW5FbWl0cyA9IFsndXBkYXRlOmZ1bGxzY3JlZW4nLCAnZnVsbHNjcmVlbiddXG5cbi8qXG4gKiBUaGUgcHJvcC9lbWl0IGZhY2Ugb2YgdGhlIHB1YmxpYyB1c2VTb2Z0RnVsbHNjcmVlbigpIGNvbXBvc2FibGUgZm9yIHRoZVxuICogY29tcG9uZW50cyBjYXJyeWluZyB0aGUgYGZ1bGxzY3JlZW5gIHByb3AgKFFUYWJsZSwgUUNhcm91c2VsLCBRRWRpdG9yKTpcbiAqIHRoZSBjb21wb25lbnQncyByb290IGVsZW1lbnQgZm9sbG93cyB0aGUgcHJvcCwgYW5kIHRoZSBzdGF0ZSBnZXRzXG4gKiBlbWl0dGVkIGFzIGBmdWxsc2NyZWVuYCBhbmQgYHVwZGF0ZTpmdWxsc2NyZWVuYFxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB1c2VJbnRlcm5hbEZ1bGxzY3JlZW4oKSB7XG4gIGNvbnN0IHsgcHJvcHMsIGVtaXQsIHByb3h5IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gIGNvbnN0IHsgaW5GdWxsc2NyZWVuLCB0b2dnbGVGdWxsc2NyZWVuLCBzZXRGdWxsc2NyZWVuLCBleGl0RnVsbHNjcmVlbiB9ID1cbiAgICB1c2VTb2Z0RnVsbHNjcmVlbigoKSA9PiAoe1xuICAgICAgZnVsbHNjcmVlbjogcHJvcHMuZnVsbHNjcmVlbixcbiAgICAgIG5vUm91dGVFeGl0OiBwcm9wcy5ub1JvdXRlRnVsbHNjcmVlbkV4aXRcbiAgICB9KSlcblxuICB3YXRjaChpbkZ1bGxzY3JlZW4sIHYgPT4ge1xuICAgIGVtaXQoJ3VwZGF0ZTpmdWxsc2NyZWVuJywgdilcbiAgICBlbWl0KCdmdWxsc2NyZWVuJywgdilcbiAgfSlcblxuICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgT2JqZWN0LmFzc2lnbihwcm94eSwge1xuICAgIHRvZ2dsZUZ1bGxzY3JlZW4sXG4gICAgc2V0RnVsbHNjcmVlbixcbiAgICBleGl0RnVsbHNjcmVlblxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgaW5GdWxsc2NyZWVuLFxuICAgIHRvZ2dsZUZ1bGxzY3JlZW5cbiAgfVxufVxuIiwiZXhwb3J0IGZ1bmN0aW9uIHNvcnREYXRlKGEsIGIpIHtcbiAgcmV0dXJuIG5ldyBEYXRlKGEpIC0gbmV3IERhdGUoYilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNvcnRCb29sZWFuKGEsIGIpIHtcbiAgcmV0dXJuIGEgJiYgIWIgPyAtMSA6ICFhICYmIGIgPyAxIDogMFxufVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IHNvcnREYXRlIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zb3J0L3NvcnQuanMnXG5pbXBvcnQgeyBpc0RhdGUsIGlzTnVtYmVyLCBpc09iamVjdCB9IGZyb20gJy4uLy4uL3V0aWxzL2lzL2lzLmpzJ1xuXG5leHBvcnQgY29uc3QgdXNlVGFibGVTb3J0UHJvcHMgPSB7XG4gIHNvcnRNZXRob2Q6IEZ1bmN0aW9uLFxuICBiaW5hcnlTdGF0ZVNvcnQ6IEJvb2xlYW4sXG4gIGNvbHVtblNvcnRPcmRlcjoge1xuICAgIHR5cGU6IFN0cmluZyxcbiAgICB2YWxpZGF0b3I6IHYgPT4gdiA9PT0gJ2FkJyB8fCB2ID09PSAnZGEnLFxuICAgIGRlZmF1bHQ6ICdhZCdcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlVGFibGVTb3J0KFxuICBwcm9wcyxcbiAgY29tcHV0ZWRQYWdpbmF0aW9uLFxuICBjb2xMaXN0LFxuICBzZXRQYWdpbmF0aW9uXG4pIHtcbiAgY29uc3QgY29sdW1uVG9Tb3J0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IHsgc29ydEJ5IH0gPSBjb21wdXRlZFBhZ2luYXRpb24udmFsdWVcblxuICAgIHJldHVybiBzb3J0QnlcbiAgICAgID8gY29sTGlzdC52YWx1ZS5maW5kKGRlZiA9PiBkZWYubmFtZSA9PT0gc29ydEJ5KSB8fCBudWxsXG4gICAgICA6IG51bGxcbiAgfSlcblxuICBjb25zdCBjb21wdXRlZFNvcnRNZXRob2QgPSBjb21wdXRlZCgoKSA9PlxuICAgIHByb3BzLnNvcnRNZXRob2QgIT09IHZvaWQgMFxuICAgICAgPyBwcm9wcy5zb3J0TWV0aG9kXG4gICAgICA6IChkYXRhLCBzb3J0QnksIGRlc2NlbmRpbmcpID0+IHtcbiAgICAgICAgICBjb25zdCBjb2wgPSBjb2xMaXN0LnZhbHVlLmZpbmQoZGVmID0+IGRlZi5uYW1lID09PSBzb3J0QnkpXG4gICAgICAgICAgaWYgKGNvbCA9PT0gdm9pZCAwIHx8IGNvbC5maWVsZCA9PT0gdm9pZCAwKSB7XG4gICAgICAgICAgICByZXR1cm4gZGF0YVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGRpciA9IGRlc2NlbmRpbmcgPyAtMSA6IDEsXG4gICAgICAgICAgICB2YWwgPVxuICAgICAgICAgICAgICB0eXBlb2YgY29sLmZpZWxkID09PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgICAgPyB2ID0+IGNvbC5maWVsZCh2KVxuICAgICAgICAgICAgICAgIDogdiA9PiB2W2NvbC5maWVsZF1cblxuICAgICAgICAgIHJldHVybiBkYXRhLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgICAgICAgIGxldCBBID0gdmFsKGEpLFxuICAgICAgICAgICAgICBCID0gdmFsKGIpXG5cbiAgICAgICAgICAgIGlmIChjb2wucmF3U29ydCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgIHJldHVybiBjb2wucmF3U29ydChBLCBCLCBhLCBiKSAqIGRpclxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKEEgPT09IG51bGwgfHwgQSA9PT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgIHJldHVybiAtMSAqIGRpclxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKEIgPT09IG51bGwgfHwgQiA9PT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgIHJldHVybiBOdW1iZXIoZGlyKVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGNvbC5zb3J0ICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgLy8gZ2V0cyBjYWxsZWQgd2l0aG91dCByb3dzIHRoYXQgaGF2ZSBudWxsL3VuZGVmaW5lZCBhcyB2YWx1ZVxuICAgICAgICAgICAgICAvLyBkdWUgdG8gdGhlIGFib3ZlIHR3byBzdGF0ZW1lbnRzXG4gICAgICAgICAgICAgIHJldHVybiBjb2wuc29ydChBLCBCLCBhLCBiKSAqIGRpclxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGlzTnVtYmVyKEEpICYmIGlzTnVtYmVyKEIpKSB7XG4gICAgICAgICAgICAgIHJldHVybiAoQSAtIEIpICogZGlyXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaXNEYXRlKEEpICYmIGlzRGF0ZShCKSkge1xuICAgICAgICAgICAgICByZXR1cm4gc29ydERhdGUoQSwgQikgKiBkaXJcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0eXBlb2YgQSA9PT0gJ2Jvb2xlYW4nICYmIHR5cGVvZiBCID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIChBIC0gQikgKiBkaXJcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgO1tBLCBCXSA9IFtBLCBCXS5tYXAocyA9PiBTdHJpbmcocykudG9Mb2NhbGVTdHJpbmcoKS50b0xvd2VyQ2FzZSgpKVxuXG4gICAgICAgICAgICByZXR1cm4gQSA8IEIgPyAtMSAqIGRpciA6IEEgPT09IEIgPyAwIDogZGlyXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICApXG5cbiAgZnVuY3Rpb24gc29ydChjb2wgLyogU3RyaW5nKGNvbCBuYW1lKSBvciBPYmplY3QoY29sIGRlZmluaXRpb24pICovKSB7XG4gICAgbGV0IHNvcnRPcmRlciA9IHByb3BzLmNvbHVtblNvcnRPcmRlclxuXG4gICAgaWYgKGlzT2JqZWN0KGNvbCkpIHtcbiAgICAgIGlmIChjb2wuc29ydE9yZGVyKSB7XG4gICAgICAgIHNvcnRPcmRlciA9IGNvbC5zb3J0T3JkZXJcbiAgICAgIH1cblxuICAgICAgY29sID0gY29sLm5hbWVcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgZGVmID0gY29sTGlzdC52YWx1ZS5maW5kKGl0ZW0gPT4gaXRlbS5uYW1lID09PSBjb2wpXG4gICAgICBpZiAoZGVmPy5zb3J0T3JkZXIpIHtcbiAgICAgICAgc29ydE9yZGVyID0gZGVmLnNvcnRPcmRlclxuICAgICAgfVxuICAgIH1cblxuICAgIGxldCB7IHNvcnRCeSwgZGVzY2VuZGluZyB9ID0gY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlXG5cbiAgICBpZiAoc29ydEJ5ICE9PSBjb2wpIHtcbiAgICAgIHNvcnRCeSA9IGNvbFxuICAgICAgZGVzY2VuZGluZyA9IHNvcnRPcmRlciA9PT0gJ2RhJ1xuICAgIH0gZWxzZSBpZiAocHJvcHMuYmluYXJ5U3RhdGVTb3J0KSB7XG4gICAgICBkZXNjZW5kaW5nID0gIWRlc2NlbmRpbmdcbiAgICB9IGVsc2UgaWYgKGRlc2NlbmRpbmcpIHtcbiAgICAgIGlmIChzb3J0T3JkZXIgPT09ICdhZCcpIHtcbiAgICAgICAgc29ydEJ5ID0gbnVsbFxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZGVzY2VuZGluZyA9IGZhbHNlXG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzb3J0T3JkZXIgPT09ICdhZCcpIHtcbiAgICAgIGRlc2NlbmRpbmcgPSB0cnVlXG4gICAgfSBlbHNlIHtcbiAgICAgIHNvcnRCeSA9IG51bGxcbiAgICB9XG5cbiAgICBzZXRQYWdpbmF0aW9uKHsgc29ydEJ5LCBkZXNjZW5kaW5nLCBwYWdlOiAxIH0pXG4gIH1cblxuICByZXR1cm4ge1xuICAgIGNvbHVtblRvU29ydCxcbiAgICBjb21wdXRlZFNvcnRNZXRob2QsXG4gICAgc29ydFxuICB9XG59XG4iLCJpbXBvcnQgeyBjb21wdXRlZCwgbmV4dFRpY2ssIHdhdGNoIH0gZnJvbSAndnVlJ1xuXG5leHBvcnQgY29uc3QgdXNlVGFibGVGaWx0ZXJQcm9wcyA9IHtcbiAgZmlsdGVyOiBbU3RyaW5nLCBPYmplY3RdLFxuICBmaWx0ZXJNZXRob2Q6IEZ1bmN0aW9uXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VUYWJsZUZpbHRlcihwcm9wcywgc2V0UGFnaW5hdGlvbikge1xuICBjb25zdCBjb21wdXRlZEZpbHRlck1ldGhvZCA9IGNvbXB1dGVkKCgpID0+XG4gICAgcHJvcHMuZmlsdGVyTWV0aG9kICE9PSB2b2lkIDBcbiAgICAgID8gcHJvcHMuZmlsdGVyTWV0aG9kXG4gICAgICA6IChyb3dzLCB0ZXJtcywgY29scywgY2VsbFZhbHVlKSA9PiB7XG4gICAgICAgICAgY29uc3QgbG93ZXJUZXJtcyA9IHRlcm1zID8gdGVybXMudG9Mb3dlckNhc2UoKSA6ICcnXG4gICAgICAgICAgcmV0dXJuIHJvd3MuZmlsdGVyKHJvdyA9PlxuICAgICAgICAgICAgY29scy5zb21lKGNvbCA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IHZhbCA9IFN0cmluZyhjZWxsVmFsdWUoY29sLCByb3cpKVxuICAgICAgICAgICAgICBjb25zdCBoYXlzdGFjayA9XG4gICAgICAgICAgICAgICAgdmFsID09PSAndW5kZWZpbmVkJyB8fCB2YWwgPT09ICdudWxsJyA/ICcnIDogdmFsLnRvTG93ZXJDYXNlKClcbiAgICAgICAgICAgICAgcmV0dXJuIGhheXN0YWNrLmluY2x1ZGVzKGxvd2VyVGVybXMpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIClcbiAgICAgICAgfVxuICApXG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMuZmlsdGVyLFxuICAgICgpID0+IHtcbiAgICAgIG5leHRUaWNrKCgpID0+IHtcbiAgICAgICAgc2V0UGFnaW5hdGlvbih7IHBhZ2U6IDEgfSwgdHJ1ZSlcbiAgICAgIH0pXG4gICAgfSxcbiAgICB7IGRlZXA6IHRydWUgfVxuICApXG5cbiAgcmV0dXJuIHsgY29tcHV0ZWRGaWx0ZXJNZXRob2QgfVxufVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQsIG5leHRUaWNrLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcblxuZnVuY3Rpb24gc2FtZVBhZ2luYXRpb24ob2xkUGFnLCBuZXdQYWcpIHtcbiAgZm9yIChjb25zdCBwcm9wIGluIG5ld1BhZykge1xuICAgIGlmIChuZXdQYWdbcHJvcF0gIT09IG9sZFBhZ1twcm9wXSkge1xuICAgICAgcmV0dXJuIGZhbHNlXG4gICAgfVxuICB9XG4gIHJldHVybiB0cnVlXG59XG5cbmZ1bmN0aW9uIGZpeFBhZ2luYXRpb24ocCkge1xuICBpZiAocC5wYWdlIDwgMSkge1xuICAgIHAucGFnZSA9IDFcbiAgfVxuICBpZiAocC5yb3dzUGVyUGFnZSAhPT0gdm9pZCAwICYmIHAucm93c1BlclBhZ2UgPCAxKSB7XG4gICAgcC5yb3dzUGVyUGFnZSA9IDBcbiAgfVxuICByZXR1cm4gcFxufVxuXG5leHBvcnQgY29uc3QgdXNlVGFibGVQYWdpbmF0aW9uUHJvcHMgPSB7XG4gIHBhZ2luYXRpb246IE9iamVjdCxcbiAgcm93c1BlclBhZ2VPcHRpb25zOiB7XG4gICAgdHlwZTogQXJyYXksXG4gICAgZGVmYXVsdDogKCkgPT4gWzUsIDcsIDEwLCAxNSwgMjAsIDI1LCA1MCwgMF1cbiAgfSxcblxuICAnb25VcGRhdGU6cGFnaW5hdGlvbic6IFtGdW5jdGlvbiwgQXJyYXldXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VUYWJsZVBhZ2luYXRpb25TdGF0ZSh2bSwgZ2V0Q2VsbFZhbHVlKSB7XG4gIGNvbnN0IHsgcHJvcHMsIGVtaXQgfSA9IHZtXG5cbiAgY29uc3QgaW5uZXJQYWdpbmF0aW9uID0gcmVmKHtcbiAgICBzb3J0Qnk6IG51bGwsXG4gICAgZGVzY2VuZGluZzogZmFsc2UsXG4gICAgcGFnZTogMSxcbiAgICByb3dzUGVyUGFnZTpcbiAgICAgIHByb3BzLnJvd3NQZXJQYWdlT3B0aW9ucy5sZW5ndGggIT09IDAgPyBwcm9wcy5yb3dzUGVyUGFnZU9wdGlvbnNbMF0gOiA1LFxuICAgIC4uLnByb3BzLnBhZ2luYXRpb25cbiAgfSlcblxuICBjb25zdCBjb21wdXRlZFBhZ2luYXRpb24gPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgY29uc3QgcGFnID1cbiAgICAgIHByb3BzWydvblVwZGF0ZTpwYWdpbmF0aW9uJ10gIT09IHZvaWQgMFxuICAgICAgICA/IHsgLi4uaW5uZXJQYWdpbmF0aW9uLnZhbHVlLCAuLi5wcm9wcy5wYWdpbmF0aW9uIH1cbiAgICAgICAgOiBpbm5lclBhZ2luYXRpb24udmFsdWVcblxuICAgIHJldHVybiBmaXhQYWdpbmF0aW9uKHBhZylcbiAgfSlcblxuICBjb25zdCBpc1NlcnZlclNpZGUgPSBjb21wdXRlZChcbiAgICAoKSA9PiBjb21wdXRlZFBhZ2luYXRpb24udmFsdWUucm93c051bWJlciAhPT0gdm9pZCAwXG4gIClcblxuICBmdW5jdGlvbiBzZW5kU2VydmVyUmVxdWVzdChwYWdpbmF0aW9uKSB7XG4gICAgcmVxdWVzdFNlcnZlckludGVyYWN0aW9uKHtcbiAgICAgIHBhZ2luYXRpb24sXG4gICAgICBmaWx0ZXI6IHByb3BzLmZpbHRlclxuICAgIH0pXG4gIH1cblxuICBmdW5jdGlvbiByZXF1ZXN0U2VydmVySW50ZXJhY3Rpb24ocHJvcCA9IHt9KSB7XG4gICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgZW1pdCgncmVxdWVzdCcsIHtcbiAgICAgICAgcGFnaW5hdGlvbjpcbiAgICAgICAgICBwcm9wLnBhZ2luYXRpb24gPT09IHZvaWQgMFxuICAgICAgICAgICAgPyBjb21wdXRlZFBhZ2luYXRpb24udmFsdWVcbiAgICAgICAgICAgIDogcHJvcC5wYWdpbmF0aW9uLFxuICAgICAgICBmaWx0ZXI6IHByb3AuZmlsdGVyID09PSB2b2lkIDAgPyBwcm9wcy5maWx0ZXIgOiBwcm9wLmZpbHRlcixcbiAgICAgICAgZ2V0Q2VsbFZhbHVlXG4gICAgICB9KVxuICAgIH0pXG4gIH1cblxuICBmdW5jdGlvbiBzZXRQYWdpbmF0aW9uKHZhbCwgZm9yY2VTZXJ2ZXJSZXF1ZXN0KSB7XG4gICAgY29uc3QgbmV3UGFnaW5hdGlvbiA9IGZpeFBhZ2luYXRpb24oe1xuICAgICAgLi4uY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlLFxuICAgICAgLi4udmFsXG4gICAgfSlcblxuICAgIGlmIChzYW1lUGFnaW5hdGlvbihjb21wdXRlZFBhZ2luYXRpb24udmFsdWUsIG5ld1BhZ2luYXRpb24pKSB7XG4gICAgICBpZiAoaXNTZXJ2ZXJTaWRlLnZhbHVlICYmIGZvcmNlU2VydmVyUmVxdWVzdCkge1xuICAgICAgICBzZW5kU2VydmVyUmVxdWVzdChuZXdQYWdpbmF0aW9uKVxuICAgICAgfVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKGlzU2VydmVyU2lkZS52YWx1ZSkge1xuICAgICAgc2VuZFNlcnZlclJlcXVlc3QobmV3UGFnaW5hdGlvbilcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmIChcbiAgICAgIHByb3BzLnBhZ2luYXRpb24gIT09IHZvaWQgMCAmJlxuICAgICAgcHJvcHNbJ29uVXBkYXRlOnBhZ2luYXRpb24nXSAhPT0gdm9pZCAwXG4gICAgKSB7XG4gICAgICBlbWl0KCd1cGRhdGU6cGFnaW5hdGlvbicsIG5ld1BhZ2luYXRpb24pXG4gICAgfSBlbHNlIHtcbiAgICAgIGlubmVyUGFnaW5hdGlvbi52YWx1ZSA9IG5ld1BhZ2luYXRpb25cbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGlubmVyUGFnaW5hdGlvbixcbiAgICBjb21wdXRlZFBhZ2luYXRpb24sXG4gICAgaXNTZXJ2ZXJTaWRlLFxuXG4gICAgcmVxdWVzdFNlcnZlckludGVyYWN0aW9uLFxuICAgIHNldFBhZ2luYXRpb25cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlVGFibGVQYWdpbmF0aW9uKFxuICB2bSxcbiAgY29tcHV0ZWRQYWdpbmF0aW9uLFxuICBpc1NlcnZlclNpZGUsXG4gIHNldFBhZ2luYXRpb24sXG4gIGZpbHRlcmVkU29ydGVkUm93c051bWJlclxuKSB7XG4gIGNvbnN0IHsgcHJvcHMsIGVtaXQgfSA9IHZtXG4gIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICBjb25zdCBjb21wdXRlZFJvd3NOdW1iZXIgPSBjb21wdXRlZCgoKSA9PlxuICAgIGlzU2VydmVyU2lkZS52YWx1ZVxuICAgICAgPyBjb21wdXRlZFBhZ2luYXRpb24udmFsdWUucm93c051bWJlciB8fCAwXG4gICAgICA6IGZpbHRlcmVkU29ydGVkUm93c051bWJlci52YWx1ZVxuICApXG5cbiAgY29uc3QgZmlyc3RSb3dJbmRleCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBjb25zdCB7IHBhZ2UsIHJvd3NQZXJQYWdlIH0gPSBjb21wdXRlZFBhZ2luYXRpb24udmFsdWVcbiAgICByZXR1cm4gKHBhZ2UgLSAxKSAqIHJvd3NQZXJQYWdlXG4gIH0pXG5cbiAgY29uc3QgbGFzdFJvd0luZGV4ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IHsgcGFnZSwgcm93c1BlclBhZ2UgfSA9IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZVxuICAgIHJldHVybiBwYWdlICogcm93c1BlclBhZ2VcbiAgfSlcblxuICBjb25zdCBpc0ZpcnN0UGFnZSA9IGNvbXB1dGVkKCgpID0+IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZS5wYWdlID09PSAxKVxuXG4gIGNvbnN0IHBhZ2VzTnVtYmVyID0gY29tcHV0ZWQoKCkgPT5cbiAgICBjb21wdXRlZFBhZ2luYXRpb24udmFsdWUucm93c1BlclBhZ2UgPT09IDBcbiAgICAgID8gMVxuICAgICAgOiBNYXRoLm1heChcbiAgICAgICAgICAxLFxuICAgICAgICAgIE1hdGguY2VpbChcbiAgICAgICAgICAgIGNvbXB1dGVkUm93c051bWJlci52YWx1ZSAvIGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZS5yb3dzUGVyUGFnZVxuICAgICAgICAgIClcbiAgICAgICAgKVxuICApXG5cbiAgY29uc3QgaXNMYXN0UGFnZSA9IGNvbXB1dGVkKCgpID0+XG4gICAgbGFzdFJvd0luZGV4LnZhbHVlID09PSAwXG4gICAgICA/IHRydWVcbiAgICAgIDogY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlLnBhZ2UgPj0gcGFnZXNOdW1iZXIudmFsdWVcbiAgKVxuXG4gIC8vIGNvbXB1dGVkUGFnaW5hdGlvbiB5aWVsZHMgYSBuZXcgb2JqZWN0IG9uIGV2ZXJ5IGNoYW5nZSAocGFnZSB0dXJucyxcbiAgLy8gc29ydGluZyk7IGdvaW5nIHRocm91Z2ggdGhpcyBwcmltaXRpdmUga2VlcHMgdGhlIG9wdGlvbnMgbGlzdCwgYW5kXG4gIC8vIHRoZSBRU2VsZWN0IGl0IGZlZWRzLCB1bnRvdWNoZWQgdW50aWwgdGhlIHBhZ2Ugc2l6ZSBpdHNlbGYgbW92ZXNcbiAgY29uc3QgY3VycmVudFJvd3NQZXJQYWdlID0gY29tcHV0ZWQoXG4gICAgKCkgPT4gY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlLnJvd3NQZXJQYWdlXG4gIClcblxuICBjb25zdCBjb21wdXRlZFJvd3NQZXJQYWdlT3B0aW9ucyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBjb25zdCBvcHRzID0gcHJvcHMucm93c1BlclBhZ2VPcHRpb25zLmluY2x1ZGVzKGN1cnJlbnRSb3dzUGVyUGFnZS52YWx1ZSlcbiAgICAgID8gcHJvcHMucm93c1BlclBhZ2VPcHRpb25zXG4gICAgICA6IFtjdXJyZW50Um93c1BlclBhZ2UudmFsdWUsIC4uLnByb3BzLnJvd3NQZXJQYWdlT3B0aW9uc11cblxuICAgIHJldHVybiBvcHRzLm1hcChjb3VudCA9PiAoe1xuICAgICAgbGFiZWw6IGNvdW50ID09PSAwID8gJHEubGFuZy50YWJsZS5hbGxSb3dzIDogU3RyaW5nKGNvdW50KSxcbiAgICAgIHZhbHVlOiBjb3VudFxuICAgIH0pKVxuICB9KVxuXG4gIHdhdGNoKHBhZ2VzTnVtYmVyLCAobmV3TGFzdFBhZ2UsIG9sZExhc3RQYWdlKSA9PiB7XG4gICAgaWYgKG5ld0xhc3RQYWdlID09PSBvbGRMYXN0UGFnZSkgcmV0dXJuXG5cbiAgICBjb25zdCBjdXJyZW50UGFnZSA9IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZS5wYWdlXG4gICAgaWYgKG5ld0xhc3RQYWdlICYmICFjdXJyZW50UGFnZSkge1xuICAgICAgc2V0UGFnaW5hdGlvbih7IHBhZ2U6IDEgfSlcbiAgICB9IGVsc2UgaWYgKG5ld0xhc3RQYWdlIDwgY3VycmVudFBhZ2UpIHtcbiAgICAgIHNldFBhZ2luYXRpb24oeyBwYWdlOiBuZXdMYXN0UGFnZSB9KVxuICAgIH1cbiAgfSlcblxuICBmdW5jdGlvbiBmaXJzdFBhZ2UoKSB7XG4gICAgc2V0UGFnaW5hdGlvbih7IHBhZ2U6IDEgfSlcbiAgfVxuXG4gIGZ1bmN0aW9uIHByZXZQYWdlKCkge1xuICAgIGNvbnN0IHsgcGFnZSB9ID0gY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlXG4gICAgaWYgKHBhZ2UgPiAxKSB7XG4gICAgICBzZXRQYWdpbmF0aW9uKHsgcGFnZTogcGFnZSAtIDEgfSlcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBuZXh0UGFnZSgpIHtcbiAgICBjb25zdCB7IHBhZ2UsIHJvd3NQZXJQYWdlIH0gPSBjb21wdXRlZFBhZ2luYXRpb24udmFsdWVcbiAgICBpZiAoXG4gICAgICBsYXN0Um93SW5kZXgudmFsdWUgPiAwICYmXG4gICAgICBwYWdlICogcm93c1BlclBhZ2UgPCBjb21wdXRlZFJvd3NOdW1iZXIudmFsdWVcbiAgICApIHtcbiAgICAgIHNldFBhZ2luYXRpb24oeyBwYWdlOiBwYWdlICsgMSB9KVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGxhc3RQYWdlKCkge1xuICAgIHNldFBhZ2luYXRpb24oeyBwYWdlOiBwYWdlc051bWJlci52YWx1ZSB9KVxuICB9XG5cbiAgaWYgKHByb3BzWydvblVwZGF0ZTpwYWdpbmF0aW9uJ10gIT09IHZvaWQgMCkge1xuICAgIGVtaXQoJ3VwZGF0ZTpwYWdpbmF0aW9uJywgeyAuLi5jb21wdXRlZFBhZ2luYXRpb24udmFsdWUgfSlcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZmlyc3RSb3dJbmRleCxcbiAgICBsYXN0Um93SW5kZXgsXG4gICAgaXNGaXJzdFBhZ2UsXG4gICAgaXNMYXN0UGFnZSxcbiAgICBwYWdlc051bWJlcixcbiAgICBjb21wdXRlZFJvd3NQZXJQYWdlT3B0aW9ucyxcbiAgICBjb21wdXRlZFJvd3NOdW1iZXIsXG5cbiAgICBmaXJzdFBhZ2UsXG4gICAgcHJldlBhZ2UsXG4gICAgbmV4dFBhZ2UsXG4gICAgbGFzdFBhZ2VcbiAgfVxufVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5cbmV4cG9ydCBjb25zdCB1c2VUYWJsZVJvd1NlbGVjdGlvblByb3BzID0ge1xuICBzZWxlY3Rpb246IHtcbiAgICB0eXBlOiBTdHJpbmcsXG4gICAgZGVmYXVsdDogJ25vbmUnLFxuICAgIHZhbGlkYXRvcjogdiA9PiBbJ3NpbmdsZScsICdtdWx0aXBsZScsICdub25lJ10uaW5jbHVkZXModilcbiAgfSxcbiAgc2VsZWN0ZWQ6IHtcbiAgICB0eXBlOiBBcnJheSxcbiAgICBkZWZhdWx0OiAoKSA9PiBbXVxuICB9XG59XG5cbmV4cG9ydCBjb25zdCB1c2VUYWJsZVJvd1NlbGVjdGlvbkVtaXRzID0gWyd1cGRhdGU6c2VsZWN0ZWQnLCAnc2VsZWN0aW9uJ11cblxuZXhwb3J0IGZ1bmN0aW9uIHVzZVRhYmxlUm93U2VsZWN0aW9uKHByb3BzLCBlbWl0LCBjb21wdXRlZFJvd3MsIGdldFJvd0tleSkge1xuICBjb25zdCBzZWxlY3RlZEtleXMgPSBjb21wdXRlZChcbiAgICAoKSA9PiBuZXcgU2V0KHByb3BzLnNlbGVjdGVkLm1hcChnZXRSb3dLZXkudmFsdWUpKVxuICApXG5cbiAgY29uc3QgaGFzU2VsZWN0aW9uTW9kZSA9IGNvbXB1dGVkKCgpID0+IHByb3BzLnNlbGVjdGlvbiAhPT0gJ25vbmUnKVxuICBjb25zdCBzaW5nbGVTZWxlY3Rpb24gPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5zZWxlY3Rpb24gPT09ICdzaW5nbGUnKVxuICBjb25zdCBtdWx0aXBsZVNlbGVjdGlvbiA9IGNvbXB1dGVkKCgpID0+IHByb3BzLnNlbGVjdGlvbiA9PT0gJ211bHRpcGxlJylcbiAgY29uc3QgYWxsUm93c1NlbGVjdGVkID0gY29tcHV0ZWQoXG4gICAgKCkgPT5cbiAgICAgIGNvbXB1dGVkUm93cy52YWx1ZS5sZW5ndGggIT09IDAgJiZcbiAgICAgIGNvbXB1dGVkUm93cy52YWx1ZS5ldmVyeShyb3cgPT5cbiAgICAgICAgc2VsZWN0ZWRLZXlzLnZhbHVlLmhhcyhnZXRSb3dLZXkudmFsdWUocm93KSlcbiAgICAgIClcbiAgKVxuXG4gIGNvbnN0IHNvbWVSb3dzU2VsZWN0ZWQgPSBjb21wdXRlZChcbiAgICAoKSA9PlxuICAgICAgIWFsbFJvd3NTZWxlY3RlZC52YWx1ZSAmJlxuICAgICAgY29tcHV0ZWRSb3dzLnZhbHVlLnNvbWUocm93ID0+XG4gICAgICAgIHNlbGVjdGVkS2V5cy52YWx1ZS5oYXMoZ2V0Um93S2V5LnZhbHVlKHJvdykpXG4gICAgICApXG4gIClcblxuICBjb25zdCByb3dzU2VsZWN0ZWROdW1iZXIgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5zZWxlY3RlZC5sZW5ndGgpXG5cbiAgZnVuY3Rpb24gaXNSb3dTZWxlY3RlZChrZXkpIHtcbiAgICByZXR1cm4gc2VsZWN0ZWRLZXlzLnZhbHVlLmhhcyhrZXkpXG4gIH1cblxuICBmdW5jdGlvbiBjbGVhclNlbGVjdGlvbigpIHtcbiAgICBlbWl0KCd1cGRhdGU6c2VsZWN0ZWQnLCBbXSlcbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZVNlbGVjdGlvbihrZXlzLCByb3dzLCBhZGRlZCwgZXZ0KSB7XG4gICAgZW1pdCgnc2VsZWN0aW9uJywgeyByb3dzLCBhZGRlZCwga2V5cywgZXZ0IH0pXG5cbiAgICBjb25zdCBwYXlsb2FkID0gc2luZ2xlU2VsZWN0aW9uLnZhbHVlXG4gICAgICA/IGFkZGVkXG4gICAgICAgID8gcm93c1xuICAgICAgICA6IFtdXG4gICAgICA6IGFkZGVkXG4gICAgICAgID8gWy4uLnByb3BzLnNlbGVjdGVkLCAuLi5yb3dzXVxuICAgICAgICA6IHByb3BzLnNlbGVjdGVkLmZpbHRlcihyb3cgPT4gIWtleXMuaW5jbHVkZXMoZ2V0Um93S2V5LnZhbHVlKHJvdykpKVxuXG4gICAgZW1pdCgndXBkYXRlOnNlbGVjdGVkJywgcGF5bG9hZClcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaGFzU2VsZWN0aW9uTW9kZSxcbiAgICBzaW5nbGVTZWxlY3Rpb24sXG4gICAgbXVsdGlwbGVTZWxlY3Rpb24sXG4gICAgYWxsUm93c1NlbGVjdGVkLFxuICAgIHNvbWVSb3dzU2VsZWN0ZWQsXG4gICAgcm93c1NlbGVjdGVkTnVtYmVyLFxuXG4gICAgaXNSb3dTZWxlY3RlZCxcbiAgICBjbGVhclNlbGVjdGlvbixcbiAgICB1cGRhdGVTZWxlY3Rpb25cbiAgfVxufVxuIiwiaW1wb3J0IHsgcmVmLCB3YXRjaCB9IGZyb20gJ3Z1ZSdcblxuZnVuY3Rpb24gZ2V0VmFsKHZhbCkge1xuICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWwpID8gWy4uLnZhbF0gOiBbXVxufVxuXG5leHBvcnQgY29uc3QgdXNlVGFibGVSb3dFeHBhbmRQcm9wcyA9IHtcbiAgZXhwYW5kZWQ6IEFycmF5IC8vIHYtbW9kZWw6ZXhwYW5kZWRcbn1cblxuZXhwb3J0IGNvbnN0IHVzZVRhYmxlUm93RXhwYW5kRW1pdHMgPSBbJ3VwZGF0ZTpleHBhbmRlZCddXG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VUYWJsZVJvd0V4cGFuZChwcm9wcywgZW1pdCkge1xuICBjb25zdCBpbm5lckV4cGFuZGVkID0gcmVmKGdldFZhbChwcm9wcy5leHBhbmRlZCkpXG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMuZXhwYW5kZWQsXG4gICAgdmFsID0+IHtcbiAgICAgIGlubmVyRXhwYW5kZWQudmFsdWUgPSBnZXRWYWwodmFsKVxuICAgIH1cbiAgKVxuXG4gIGZ1bmN0aW9uIGlzUm93RXhwYW5kZWQoa2V5KSB7XG4gICAgcmV0dXJuIGlubmVyRXhwYW5kZWQudmFsdWUuaW5jbHVkZXMoa2V5KVxuICB9XG5cbiAgZnVuY3Rpb24gc2V0RXhwYW5kZWQodmFsKSB7XG4gICAgaWYgKHByb3BzLmV4cGFuZGVkICE9PSB2b2lkIDApIHtcbiAgICAgIGVtaXQoJ3VwZGF0ZTpleHBhbmRlZCcsIHZhbClcbiAgICB9IGVsc2Uge1xuICAgICAgaW5uZXJFeHBhbmRlZC52YWx1ZSA9IHZhbFxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZUV4cGFuZGVkKGtleSwgYWRkKSB7XG4gICAgY29uc3QgdGFyZ2V0ID0gWy4uLmlubmVyRXhwYW5kZWQudmFsdWVdXG4gICAgY29uc3QgaW5kZXggPSB0YXJnZXQuaW5kZXhPZihrZXkpXG5cbiAgICBpZiAoYWRkKSB7XG4gICAgICBpZiAoaW5kZXggPT09IC0xKSB7XG4gICAgICAgIHRhcmdldC5wdXNoKGtleSlcbiAgICAgICAgc2V0RXhwYW5kZWQodGFyZ2V0KVxuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaW5kZXggIT09IC0xKSB7XG4gICAgICB0YXJnZXQuc3BsaWNlKGluZGV4LCAxKVxuICAgICAgc2V0RXhwYW5kZWQodGFyZ2V0KVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaXNSb3dFeHBhbmRlZCxcbiAgICBzZXRFeHBhbmRlZCxcbiAgICB1cGRhdGVFeHBhbmRlZFxuICB9XG59XG4iLCJpbXBvcnQgeyBjb21wdXRlZCB9IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgaXNOdW1iZXIgfSBmcm9tICcuLi8uLi91dGlscy9pcy9pcy5qcydcblxuZXhwb3J0IGNvbnN0IHVzZVRhYmxlQ29sdW1uU2VsZWN0aW9uUHJvcHMgPSB7XG4gIHZpc2libGVDb2x1bW5zOiBBcnJheVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlVGFibGVDb2x1bW5TZWxlY3Rpb24oXG4gIHByb3BzLFxuICBjb21wdXRlZFBhZ2luYXRpb24sXG4gIGhhc1NlbGVjdGlvbk1vZGVcbikge1xuICBjb25zdCBjb2xMaXN0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGlmIChwcm9wcy5jb2x1bW5zICE9PSB2b2lkIDApIHtcbiAgICAgIHJldHVybiBwcm9wcy5jb2x1bW5zXG4gICAgfVxuXG4gICAgLy8gd2UgaW5mZXIgY29sdW1ucyBmcm9tIGZpcnN0IHJvd1xuICAgIGNvbnN0IHJvdyA9IHByb3BzLnJvd3NbMF1cblxuICAgIHJldHVybiByb3cgIT09IHZvaWQgMFxuICAgICAgPyBPYmplY3Qua2V5cyhyb3cpLm1hcChuYW1lID0+ICh7XG4gICAgICAgICAgbmFtZSxcbiAgICAgICAgICBsYWJlbDogbmFtZS50b1VwcGVyQ2FzZSgpLFxuICAgICAgICAgIGZpZWxkOiBuYW1lLFxuICAgICAgICAgIGFsaWduOiBpc051bWJlcihyb3dbbmFtZV0pID8gJ3JpZ2h0JyA6ICdsZWZ0JyxcbiAgICAgICAgICBzb3J0YWJsZTogdHJ1ZVxuICAgICAgICB9KSlcbiAgICAgIDogW11cbiAgfSlcblxuICBjb25zdCBjb21wdXRlZENvbHMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgY29uc3QgeyBzb3J0QnksIGRlc2NlbmRpbmcgfSA9IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZVxuXG4gICAgY29uc3QgY29scyA9XG4gICAgICBwcm9wcy52aXNpYmxlQ29sdW1ucyAhPT0gdm9pZCAwXG4gICAgICAgID8gY29sTGlzdC52YWx1ZS5maWx0ZXIoXG4gICAgICAgICAgICBjb2wgPT4gY29sLnJlcXVpcmVkIHx8IHByb3BzLnZpc2libGVDb2x1bW5zLmluY2x1ZGVzKGNvbC5uYW1lKVxuICAgICAgICAgIClcbiAgICAgICAgOiBjb2xMaXN0LnZhbHVlXG5cbiAgICByZXR1cm4gY29scy5tYXAoY29sID0+IHtcbiAgICAgIGNvbnN0IGFsaWduID0gY29sLmFsaWduIHx8ICdyaWdodCdcbiAgICAgIGNvbnN0IGJhc2VDbGFzcyA9XG4gICAgICAgIGB0ZXh0LSR7YWxpZ259YCArXG4gICAgICAgIChjb2wuYXV0b1dpZHRoID09PSB0cnVlID8gJyBxLXRhYmxlLS1jb2wtYXV0by13aWR0aCcgOiAnJylcblxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uY29sLFxuICAgICAgICBhbGlnbixcbiAgICAgICAgX19pY29uQ2xhc3M6IGBxLXRhYmxlX19zb3J0LWljb24gcS10YWJsZV9fc29ydC1pY29uLS0ke2FsaWdufWAsXG4gICAgICAgIF9fYXJpYVNvcnQ6XG4gICAgICAgICAgY29sLnNvcnRhYmxlID09PSB0cnVlXG4gICAgICAgICAgICA/IGNvbC5uYW1lID09PSBzb3J0QnlcbiAgICAgICAgICAgICAgPyBkZXNjZW5kaW5nXG4gICAgICAgICAgICAgICAgPyAnZGVzY2VuZGluZydcbiAgICAgICAgICAgICAgICA6ICdhc2NlbmRpbmcnXG4gICAgICAgICAgICAgIDogJ25vbmUnXG4gICAgICAgICAgICA6IHZvaWQgMCxcbiAgICAgICAgX190aENsYXNzOlxuICAgICAgICAgIGJhc2VDbGFzcyArXG4gICAgICAgICAgKGNvbC5oZWFkZXJDbGFzc2VzICE9PSB2b2lkIDAgPyAnICcgKyBjb2wuaGVhZGVyQ2xhc3NlcyA6ICcnKSArXG4gICAgICAgICAgKGNvbC5zb3J0YWJsZSA/ICcgc29ydGFibGUnIDogJycpICtcbiAgICAgICAgICAoY29sLm5hbWUgPT09IHNvcnRCeVxuICAgICAgICAgICAgPyBgIHNvcnRlZCAke2Rlc2NlbmRpbmcgPyAnc29ydC1kZXNjJyA6ICcnfWBcbiAgICAgICAgICAgIDogLy8gcHJldmlldyB0aGUgZmlyc3QtY2xpY2sgc29ydCBkaXJlY3Rpb24gb24gaG92ZXJcbiAgICAgICAgICAgICAgY29sLnNvcnRhYmxlICYmIChjb2wuc29ydE9yZGVyIHx8IHByb3BzLmNvbHVtblNvcnRPcmRlcikgPT09ICdkYSdcbiAgICAgICAgICAgICAgPyAnIHNvcnQtZGVzYydcbiAgICAgICAgICAgICAgOiAnJyksXG5cbiAgICAgICAgX190ZFN0eWxlOlxuICAgICAgICAgIGNvbC5zdHlsZSAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IHR5cGVvZiBjb2wuc3R5bGUgIT09ICdmdW5jdGlvbidcbiAgICAgICAgICAgICAgPyAoKSA9PiBjb2wuc3R5bGVcbiAgICAgICAgICAgICAgOiBjb2wuc3R5bGVcbiAgICAgICAgICAgIDogKCkgPT4gbnVsbCxcblxuICAgICAgICBfX3RkQ2xhc3M6XG4gICAgICAgICAgY29sLmNsYXNzZXMgIT09IHZvaWQgMFxuICAgICAgICAgICAgPyB0eXBlb2YgY29sLmNsYXNzZXMgIT09ICdmdW5jdGlvbidcbiAgICAgICAgICAgICAgPyAoKSA9PiBiYXNlQ2xhc3MgKyAnICcgKyBjb2wuY2xhc3Nlc1xuICAgICAgICAgICAgICA6IHJvdyA9PiBiYXNlQ2xhc3MgKyAnICcgKyBjb2wuY2xhc3Nlcyhyb3cpXG4gICAgICAgICAgICA6ICgpID0+IGJhc2VDbGFzc1xuICAgICAgfVxuICAgIH0pXG4gIH0pXG5cbiAgY29uc3QgY29tcHV0ZWRDb2xzTWFwID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IG5hbWVzID0gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgIGNvbXB1dGVkQ29scy52YWx1ZS5mb3JFYWNoKGNvbCA9PiB7XG4gICAgICBuYW1lc1tjb2wubmFtZV0gPSBjb2xcbiAgICB9KVxuICAgIHJldHVybiBuYW1lc1xuICB9KVxuXG4gIGNvbnN0IGNvbXB1dGVkQ29sc3BhbiA9IGNvbXB1dGVkKCgpID0+XG4gICAgcHJvcHMudGFibGVDb2xzcGFuICE9PSB2b2lkIDBcbiAgICAgID8gcHJvcHMudGFibGVDb2xzcGFuXG4gICAgICA6IGNvbXB1dGVkQ29scy52YWx1ZS5sZW5ndGggKyAoaGFzU2VsZWN0aW9uTW9kZS52YWx1ZSA/IDEgOiAwKVxuICApXG5cbiAgcmV0dXJuIHtcbiAgICBjb2xMaXN0LFxuICAgIGNvbXB1dGVkQ29scyxcbiAgICBjb21wdXRlZENvbHNNYXAsXG4gICAgY29tcHV0ZWRDb2xzcGFuXG4gIH1cbn1cbiIsImltcG9ydCB7XG4gIEZyYWdtZW50LFxuICBjb21wdXRlZCxcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBoLFxuICBzaGFsbG93UmVmLFxuICB3YXRjaFxufSBmcm9tICd2dWUnXG5cbmltcG9ydCBRVGggZnJvbSAnLi9RVGguanMnXG5cbmltcG9ydCBRU2VwYXJhdG9yIGZyb20gJy4uL3NlcGFyYXRvci9RU2VwYXJhdG9yLmpzJ1xuaW1wb3J0IFFJY29uIGZyb20gJy4uL2ljb24vUUljb24uanMnXG5pbXBvcnQgUVZpcnR1YWxTY3JvbGwgZnJvbSAnLi4vdmlydHVhbC1zY3JvbGwvUVZpcnR1YWxTY3JvbGwuanMnXG5pbXBvcnQgUVNlbGVjdCBmcm9tICcuLi9zZWxlY3QvUVNlbGVjdC5qcydcbmltcG9ydCBRTGluZWFyUHJvZ3Jlc3MgZnJvbSAnLi4vbGluZWFyLXByb2dyZXNzL1FMaW5lYXJQcm9ncmVzcy5qcydcbmltcG9ydCBRQ2hlY2tib3ggZnJvbSAnLi4vY2hlY2tib3gvUUNoZWNrYm94LmpzJ1xuaW1wb3J0IFFCdG4gZnJvbSAnLi4vYnRuL1FCdG4uanMnXG5cbmltcG9ydCBnZXRUYWJsZU1pZGRsZSBmcm9tICcuL2dldC10YWJsZS1taWRkbGUuanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQgeyBjb21tb25WaXJ0U2Nyb2xsUHJvcHNMaXN0IH0gZnJvbSAnLi4vdmlydHVhbC1zY3JvbGwvdXNlLXZpcnR1YWwtc2Nyb2xsLmpzJ1xuaW1wb3J0IHVzZUludGVybmFsRnVsbHNjcmVlbiwge1xuICB1c2VGdWxsc2NyZWVuRW1pdHMsXG4gIHVzZUZ1bGxzY3JlZW5Qcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1pbnRlcm5hbC1mdWxsc2NyZWVuL3VzZS1pbnRlcm5hbC1mdWxsc2NyZWVuLmpzJ1xuXG5pbXBvcnQgeyB1c2VUYWJsZVNvcnQsIHVzZVRhYmxlU29ydFByb3BzIH0gZnJvbSAnLi90YWJsZS1zb3J0LmpzJ1xuaW1wb3J0IHsgdXNlVGFibGVGaWx0ZXIsIHVzZVRhYmxlRmlsdGVyUHJvcHMgfSBmcm9tICcuL3RhYmxlLWZpbHRlci5qcydcbmltcG9ydCB7XG4gIHVzZVRhYmxlUGFnaW5hdGlvbixcbiAgdXNlVGFibGVQYWdpbmF0aW9uUHJvcHMsXG4gIHVzZVRhYmxlUGFnaW5hdGlvblN0YXRlXG59IGZyb20gJy4vdGFibGUtcGFnaW5hdGlvbi5qcydcbmltcG9ydCB7XG4gIHVzZVRhYmxlUm93U2VsZWN0aW9uLFxuICB1c2VUYWJsZVJvd1NlbGVjdGlvbkVtaXRzLFxuICB1c2VUYWJsZVJvd1NlbGVjdGlvblByb3BzXG59IGZyb20gJy4vdGFibGUtcm93LXNlbGVjdGlvbi5qcydcbmltcG9ydCB7XG4gIHVzZVRhYmxlUm93RXhwYW5kLFxuICB1c2VUYWJsZVJvd0V4cGFuZEVtaXRzLFxuICB1c2VUYWJsZVJvd0V4cGFuZFByb3BzXG59IGZyb20gJy4vdGFibGUtcm93LWV4cGFuZC5qcydcbmltcG9ydCB7XG4gIHVzZVRhYmxlQ29sdW1uU2VsZWN0aW9uLFxuICB1c2VUYWJsZUNvbHVtblNlbGVjdGlvblByb3BzXG59IGZyb20gJy4vdGFibGUtY29sdW1uLXNlbGVjdGlvbi5qcydcblxuaW1wb3J0IHtcbiAgaW5qZWN0TXVsdGlwbGVQcm9wcyxcbiAgaW5qZWN0U2NvcGVQcm9wcyxcbiAgc2NvcGVPd25lcktleVxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5cbmNvbnN0IGJvdHRvbUNsYXNzID0gJ3EtdGFibGVfX2JvdHRvbSByb3cgaXRlbXMtY2VudGVyJ1xuXG5jb25zdCB2aXJ0U2Nyb2xsUGFzc3Rocm91Z2hQcm9wcyA9IHt9XG5jb21tb25WaXJ0U2Nyb2xsUHJvcHNMaXN0LmZvckVhY2gocCA9PiB7XG4gIHZpcnRTY3JvbGxQYXNzdGhyb3VnaFByb3BzW3BdID0ge31cbn0pXG5cbmZ1bmN0aW9uIGdldENlbGxWYWx1ZShjb2wsIHJvdykge1xuICBjb25zdCB2YWwgPSB0eXBlb2YgY29sLmZpZWxkID09PSAnZnVuY3Rpb24nID8gY29sLmZpZWxkKHJvdykgOiByb3dbY29sLmZpZWxkXVxuICByZXR1cm4gY29sLmZvcm1hdCAhPT0gdm9pZCAwID8gY29sLmZvcm1hdCh2YWwsIHJvdykgOiB2YWxcbn1cblxuLy8gc2xvdCBzY29wZSBhY2Nlc3NvcnMsIHNoYXJlZCBieSBhbGwgUVRhYmxlIGluc3RhbmNlc1xuLy8gKHNlZSBpbmplY3RTY29wZVByb3BzKCkgZm9yIHRoZSByZWFzb24pXG5cbmNvbnN0IGV4cGFuZERlc2NyaXB0b3IgPSB7XG4gIGVudW1lcmFibGU6IHRydWUsXG4gIGdldCgpIHtcbiAgICByZXR1cm4gdGhpc1tzY29wZU93bmVyS2V5XS5pc1Jvd0V4cGFuZGVkKHRoaXMua2V5KVxuICB9LFxuICBzZXQoYWRkaW5nKSB7XG4gICAgdGhpc1tzY29wZU93bmVyS2V5XS51cGRhdGVFeHBhbmRlZCh0aGlzLmtleSwgYWRkaW5nKVxuICB9XG59XG5cbmNvbnN0IGJvZHlTY29wZURlc2NyaXB0b3JzID0geyBleHBhbmQ6IGV4cGFuZERlc2NyaXB0b3IgfVxuXG5jb25zdCBib2R5U2VsZWN0aW9uU2NvcGVEZXNjcmlwdG9ycyA9IHtcbiAgc2VsZWN0ZWQ6IHtcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGdldCgpIHtcbiAgICAgIHJldHVybiB0aGlzW3Njb3BlT3duZXJLZXldLmlzUm93U2VsZWN0ZWQodGhpcy5rZXkpXG4gICAgfSxcbiAgICBzZXQoYWRkaW5nKSB7XG4gICAgICB0aGlzW3Njb3BlT3duZXJLZXldLnVwZGF0ZVNlbGVjdGlvbihbdGhpcy5rZXldLCBbdGhpcy5yb3ddLCBhZGRpbmcpXG4gICAgfVxuICB9LFxuICBleHBhbmQ6IGV4cGFuZERlc2NyaXB0b3Jcbn1cblxuY29uc3QgaGVhZGVyU2VsZWN0aW9uU2NvcGVEZXNjcmlwdG9ycyA9IHtcbiAgc2VsZWN0ZWQ6IHtcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGdldCgpIHtcbiAgICAgIHJldHVybiB0aGlzW3Njb3BlT3duZXJLZXldLmhlYWRlclNlbGVjdGVkVmFsdWUudmFsdWVcbiAgICB9LFxuICAgIHNldCh2YWwpIHtcbiAgICAgIHRoaXNbc2NvcGVPd25lcktleV0ub25NdWx0aXBsZVNlbGVjdGlvblNldCh2YWwpXG4gICAgfVxuICB9XG59XG5cbmNvbnN0IGJvZHlDZWxsVmFsdWVEZXNjcmlwdG9yID0ge1xuICBlbnVtZXJhYmxlOiB0cnVlLFxuICBnZXQoKSB7XG4gICAgcmV0dXJuIGdldENlbGxWYWx1ZSh0aGlzLmNvbCwgdGhpcy5yb3cpXG4gIH1cbn1cblxuLy8gb3duZXI6IHRoZSBib2R5IHNjb3BlIHRoYXQgdGhlIGNvbCBiZWxvbmdzIHRvXG5jb25zdCBib2R5Q29sU2NvcGVEZXNjcmlwdG9ycyA9IHtcbiAgdmFsdWU6IHtcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGdldCgpIHtcbiAgICAgIHJldHVybiBnZXRDZWxsVmFsdWUodGhpcywgdGhpc1tzY29wZU93bmVyS2V5XS5yb3cpXG4gICAgfVxuICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUYWJsZScsXG5cbiAgcHJvcHM6IHtcbiAgICByb3dzOiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICByb3dLZXk6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIEZ1bmN0aW9uXSxcbiAgICAgIGRlZmF1bHQ6ICdpZCdcbiAgICB9LFxuXG4gICAgY29sdW1uczogQXJyYXksXG4gICAgbG9hZGluZzogQm9vbGVhbixcblxuICAgIGljb25GaXJzdFBhZ2U6IFN0cmluZyxcbiAgICBpY29uUHJldlBhZ2U6IFN0cmluZyxcbiAgICBpY29uTmV4dFBhZ2U6IFN0cmluZyxcbiAgICBpY29uTGFzdFBhZ2U6IFN0cmluZyxcblxuICAgIHRpdGxlOiBTdHJpbmcsXG5cbiAgICBoaWRlSGVhZGVyOiBCb29sZWFuLFxuXG4gICAgZ3JpZDogQm9vbGVhbixcbiAgICBncmlkSGVhZGVyOiBCb29sZWFuLFxuXG4gICAgZGVuc2U6IEJvb2xlYW4sXG4gICAgZmxhdDogQm9vbGVhbixcbiAgICBib3JkZXJlZDogQm9vbGVhbixcbiAgICBzcXVhcmU6IEJvb2xlYW4sXG4gICAgc2VwYXJhdG9yOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnaG9yaXpvbnRhbCcsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gWydob3Jpem9udGFsJywgJ3ZlcnRpY2FsJywgJ2NlbGwnLCAnbm9uZSddLmluY2x1ZGVzKHYpXG4gICAgfSxcbiAgICB3cmFwQ2VsbHM6IEJvb2xlYW4sXG5cbiAgICB2aXJ0dWFsU2Nyb2xsOiBCb29sZWFuLFxuICAgIHZpcnR1YWxTY3JvbGxUYXJnZXQ6IHt9LFxuICAgIC4uLnZpcnRTY3JvbGxQYXNzdGhyb3VnaFByb3BzLFxuXG4gICAgbm9EYXRhTGFiZWw6IFN0cmluZyxcbiAgICBub1Jlc3VsdHNMYWJlbDogU3RyaW5nLFxuICAgIGxvYWRpbmdMYWJlbDogU3RyaW5nLFxuICAgIHNlbGVjdGVkUm93c0xhYmVsOiBGdW5jdGlvbixcbiAgICByb3dzUGVyUGFnZUxhYmVsOiBTdHJpbmcsXG4gICAgcGFnaW5hdGlvbkxhYmVsOiBGdW5jdGlvbixcblxuICAgIGNvbG9yOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiAnZ3JleS04J1xuICAgIH0sXG5cbiAgICB0aXRsZUNsYXNzOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICB0YWJsZVN0eWxlOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICB0YWJsZUNsYXNzOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICB0YWJsZUhlYWRlclN0eWxlOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICB0YWJsZUhlYWRlckNsYXNzOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICB0YWJsZVJvd1N0eWxlRm46IEZ1bmN0aW9uLFxuICAgIHRhYmxlUm93Q2xhc3NGbjogRnVuY3Rpb24sXG4gICAgY2FyZENvbnRhaW5lckNsYXNzOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICBjYXJkQ29udGFpbmVyU3R5bGU6IFtTdHJpbmcsIEFycmF5LCBPYmplY3RdLFxuICAgIGNhcmRTdHlsZTogW1N0cmluZywgQXJyYXksIE9iamVjdF0sXG4gICAgY2FyZENsYXNzOiBbU3RyaW5nLCBBcnJheSwgT2JqZWN0XSxcbiAgICBjYXJkU3R5bGVGbjogRnVuY3Rpb24sXG4gICAgY2FyZENsYXNzRm46IEZ1bmN0aW9uLFxuXG4gICAgaGlkZUJvdHRvbTogQm9vbGVhbixcbiAgICBoaWRlU2VsZWN0ZWRCYW5uZXI6IEJvb2xlYW4sXG4gICAgaGlkZU5vRGF0YTogQm9vbGVhbixcbiAgICBoaWRlUGFnaW5hdGlvbjogQm9vbGVhbixcblxuICAgIG9uUm93Q2xpY2s6IEZ1bmN0aW9uLFxuICAgIG9uUm93RGJsY2xpY2s6IEZ1bmN0aW9uLFxuICAgIG9uUm93Q29udGV4dG1lbnU6IEZ1bmN0aW9uLFxuXG4gICAgLi4udXNlRGFya1Byb3BzLFxuICAgIC4uLnVzZUZ1bGxzY3JlZW5Qcm9wcyxcblxuICAgIC4uLnVzZVRhYmxlQ29sdW1uU2VsZWN0aW9uUHJvcHMsXG4gICAgLi4udXNlVGFibGVGaWx0ZXJQcm9wcyxcbiAgICAuLi51c2VUYWJsZVBhZ2luYXRpb25Qcm9wcyxcbiAgICAuLi51c2VUYWJsZVJvd0V4cGFuZFByb3BzLFxuICAgIC4uLnVzZVRhYmxlUm93U2VsZWN0aW9uUHJvcHMsXG4gICAgLi4udXNlVGFibGVTb3J0UHJvcHNcbiAgfSxcblxuICBlbWl0czogW1xuICAgICdyZXF1ZXN0JyxcbiAgICAndmlydHVhbFNjcm9sbCcsXG4gICAgLi4udXNlRnVsbHNjcmVlbkVtaXRzLFxuICAgIC4uLnVzZVRhYmxlUm93RXhwYW5kRW1pdHMsXG4gICAgLi4udXNlVGFibGVSb3dTZWxlY3Rpb25FbWl0c1xuICBdLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB2bSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG4gICAgY29uc3QgeyBpbkZ1bGxzY3JlZW4sIHRvZ2dsZUZ1bGxzY3JlZW4gfSA9IHVzZUludGVybmFsRnVsbHNjcmVlbigpXG5cbiAgICBjb25zdCBnZXRSb3dLZXkgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgdHlwZW9mIHByb3BzLnJvd0tleSA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICA/IHByb3BzLnJvd0tleVxuICAgICAgICA6IHJvdyA9PiByb3dbcHJvcHMucm93S2V5XVxuICAgIClcblxuICAgIGNvbnN0IHJvb3RSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgdmlydFNjcm9sbFJlZiA9IHNoYWxsb3dSZWYobnVsbClcbiAgICBjb25zdCBoYXNWaXJ0U2Nyb2xsID0gY29tcHV0ZWQoKCkgPT4gIXByb3BzLmdyaWQgJiYgcHJvcHMudmlydHVhbFNjcm9sbClcblxuICAgIGNvbnN0IGNhcmREZWZhdWx0Q2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICcgcS10YWJsZV9fY2FyZCcgK1xuICAgICAgICAoaXNEYXJrKCkgPyAnIHEtdGFibGVfX2NhcmQtLWRhcmsgcS1kYXJrJyA6ICcnKSArXG4gICAgICAgIChwcm9wcy5zcXVhcmUgPyAnIHEtdGFibGUtLXNxdWFyZScgOiAnJykgK1xuICAgICAgICAocHJvcHMuZmxhdCA/ICcgcS10YWJsZS0tZmxhdCcgOiAnJykgK1xuICAgICAgICAocHJvcHMuYm9yZGVyZWQgPyAnIHEtdGFibGUtLWJvcmRlcmVkJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IGNvbnRhaW5lckNsYXNzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICBgcS10YWJsZV9fY29udGFpbmVyIHEtdGFibGUtLSR7cHJvcHMuc2VwYXJhdG9yfS1zZXBhcmF0b3IgY29sdW1uIG5vLXdyYXBgICtcbiAgICAgICAgKHByb3BzLmdyaWQgPyAnIHEtdGFibGUtLWdyaWQnIDogY2FyZERlZmF1bHRDbGFzcy52YWx1ZSkgK1xuICAgICAgICAoaXNEYXJrKCkgPyAnIHEtdGFibGUtLWRhcmsnIDogJycpICtcbiAgICAgICAgKHByb3BzLmRlbnNlID8gJyBxLXRhYmxlLS1kZW5zZScgOiAnJykgK1xuICAgICAgICAocHJvcHMud3JhcENlbGxzID8gJycgOiAnIHEtdGFibGUtLW5vLXdyYXAnKSArXG4gICAgICAgIChpbkZ1bGxzY3JlZW4udmFsdWUgPyAnIGZ1bGxzY3JlZW4gc2Nyb2xsJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IHJvb3RDb250YWluZXJDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT4gY29udGFpbmVyQ2xhc3MudmFsdWUgKyAocHJvcHMubG9hZGluZyA/ICcgcS10YWJsZS0tbG9hZGluZycgOiAnJylcbiAgICApXG5cbiAgICB3YXRjaChcbiAgICAgIFtcbiAgICAgICAgKCkgPT4gcHJvcHMudGFibGVTdHlsZSxcbiAgICAgICAgKCkgPT4gcHJvcHMudGFibGVDbGFzcyxcbiAgICAgICAgKCkgPT4gcHJvcHMudGFibGVIZWFkZXJTdHlsZSxcbiAgICAgICAgKCkgPT4gcHJvcHMudGFibGVIZWFkZXJDbGFzcyxcbiAgICAgICAgY29udGFpbmVyQ2xhc3NcbiAgICAgIF0sXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGlmIChoYXNWaXJ0U2Nyb2xsLnZhbHVlKSB2aXJ0U2Nyb2xsUmVmLnZhbHVlPy5yZXNldCgpXG4gICAgICB9LFxuICAgICAgeyBkZWVwOiB0cnVlIH1cbiAgICApXG5cbiAgICBjb25zdCB7XG4gICAgICBjb21wdXRlZFBhZ2luYXRpb24sXG4gICAgICBpc1NlcnZlclNpZGUsXG5cbiAgICAgIHJlcXVlc3RTZXJ2ZXJJbnRlcmFjdGlvbixcbiAgICAgIHNldFBhZ2luYXRpb25cbiAgICB9ID0gdXNlVGFibGVQYWdpbmF0aW9uU3RhdGUodm0sIGdldENlbGxWYWx1ZSlcblxuICAgIGNvbnN0IHsgY29tcHV0ZWRGaWx0ZXJNZXRob2QgfSA9IHVzZVRhYmxlRmlsdGVyKHByb3BzLCBzZXRQYWdpbmF0aW9uKVxuICAgIGNvbnN0IHsgaXNSb3dFeHBhbmRlZCwgc2V0RXhwYW5kZWQsIHVwZGF0ZUV4cGFuZGVkIH0gPSB1c2VUYWJsZVJvd0V4cGFuZChcbiAgICAgIHByb3BzLFxuICAgICAgZW1pdFxuICAgIClcblxuICAgIGNvbnN0IGZpbHRlcmVkU29ydGVkUm93cyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGxldCByb3dzID0gcHJvcHMucm93c1xuXG4gICAgICBpZiAoaXNTZXJ2ZXJTaWRlLnZhbHVlIHx8IHJvd3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHJldHVybiByb3dzXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHsgc29ydEJ5LCBkZXNjZW5kaW5nIH0gPSBjb21wdXRlZFBhZ2luYXRpb24udmFsdWVcblxuICAgICAgaWYgKHByb3BzLmZpbHRlcikge1xuICAgICAgICByb3dzID0gY29tcHV0ZWRGaWx0ZXJNZXRob2QudmFsdWUoXG4gICAgICAgICAgcm93cyxcbiAgICAgICAgICBwcm9wcy5maWx0ZXIsXG4gICAgICAgICAgY29tcHV0ZWRDb2xzLnZhbHVlLFxuICAgICAgICAgIGdldENlbGxWYWx1ZVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChjb2x1bW5Ub1NvcnQudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgcm93cyA9IGNvbXB1dGVkU29ydE1ldGhvZC52YWx1ZShcbiAgICAgICAgICBwcm9wcy5yb3dzID09PSByb3dzID8gWy4uLnJvd3NdIDogcm93cyxcbiAgICAgICAgICBzb3J0QnksXG4gICAgICAgICAgZGVzY2VuZGluZ1xuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiByb3dzXG4gICAgfSlcblxuICAgIGNvbnN0IGZpbHRlcmVkU29ydGVkUm93c051bWJlciA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT4gZmlsdGVyZWRTb3J0ZWRSb3dzLnZhbHVlLmxlbmd0aFxuICAgIClcblxuICAgIGNvbnN0IGNvbXB1dGVkUm93cyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGxldCByb3dzID0gZmlsdGVyZWRTb3J0ZWRSb3dzLnZhbHVlXG5cbiAgICAgIGlmIChpc1NlcnZlclNpZGUudmFsdWUpIHJldHVybiByb3dzXG5cbiAgICAgIGNvbnN0IHsgcm93c1BlclBhZ2UgfSA9IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZVxuXG4gICAgICBpZiAocm93c1BlclBhZ2UgIT09IDApIHtcbiAgICAgICAgaWYgKGZpcnN0Um93SW5kZXgudmFsdWUgPT09IDAgJiYgcHJvcHMucm93cyAhPT0gcm93cykge1xuICAgICAgICAgIGlmIChyb3dzLmxlbmd0aCA+IGxhc3RSb3dJbmRleC52YWx1ZSkge1xuICAgICAgICAgICAgcm93cyA9IHJvd3Muc2xpY2UoMCwgbGFzdFJvd0luZGV4LnZhbHVlKVxuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByb3dzID0gcm93cy5zbGljZShmaXJzdFJvd0luZGV4LnZhbHVlLCBsYXN0Um93SW5kZXgudmFsdWUpXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHJvd3NcbiAgICB9KVxuXG4gICAgY29uc3Qge1xuICAgICAgaGFzU2VsZWN0aW9uTW9kZSxcbiAgICAgIHNpbmdsZVNlbGVjdGlvbixcbiAgICAgIG11bHRpcGxlU2VsZWN0aW9uLFxuICAgICAgYWxsUm93c1NlbGVjdGVkLFxuICAgICAgc29tZVJvd3NTZWxlY3RlZCxcbiAgICAgIHJvd3NTZWxlY3RlZE51bWJlcixcblxuICAgICAgaXNSb3dTZWxlY3RlZCxcbiAgICAgIGNsZWFyU2VsZWN0aW9uLFxuICAgICAgdXBkYXRlU2VsZWN0aW9uXG4gICAgfSA9IHVzZVRhYmxlUm93U2VsZWN0aW9uKHByb3BzLCBlbWl0LCBjb21wdXRlZFJvd3MsIGdldFJvd0tleSlcblxuICAgIGNvbnN0IHsgY29sTGlzdCwgY29tcHV0ZWRDb2xzLCBjb21wdXRlZENvbHNNYXAsIGNvbXB1dGVkQ29sc3BhbiB9ID1cbiAgICAgIHVzZVRhYmxlQ29sdW1uU2VsZWN0aW9uKHByb3BzLCBjb21wdXRlZFBhZ2luYXRpb24sIGhhc1NlbGVjdGlvbk1vZGUpXG5cbiAgICBjb25zdCB7IGNvbHVtblRvU29ydCwgY29tcHV0ZWRTb3J0TWV0aG9kLCBzb3J0IH0gPSB1c2VUYWJsZVNvcnQoXG4gICAgICBwcm9wcyxcbiAgICAgIGNvbXB1dGVkUGFnaW5hdGlvbixcbiAgICAgIGNvbExpc3QsXG4gICAgICBzZXRQYWdpbmF0aW9uXG4gICAgKVxuXG4gICAgY29uc3Qge1xuICAgICAgZmlyc3RSb3dJbmRleCxcbiAgICAgIGxhc3RSb3dJbmRleCxcbiAgICAgIGlzRmlyc3RQYWdlLFxuICAgICAgaXNMYXN0UGFnZSxcbiAgICAgIHBhZ2VzTnVtYmVyLFxuICAgICAgY29tcHV0ZWRSb3dzUGVyUGFnZU9wdGlvbnMsXG4gICAgICBjb21wdXRlZFJvd3NOdW1iZXIsXG5cbiAgICAgIGZpcnN0UGFnZSxcbiAgICAgIHByZXZQYWdlLFxuICAgICAgbmV4dFBhZ2UsXG4gICAgICBsYXN0UGFnZVxuICAgIH0gPSB1c2VUYWJsZVBhZ2luYXRpb24oXG4gICAgICB2bSxcbiAgICAgIGNvbXB1dGVkUGFnaW5hdGlvbixcbiAgICAgIGlzU2VydmVyU2lkZSxcbiAgICAgIHNldFBhZ2luYXRpb24sXG4gICAgICBmaWx0ZXJlZFNvcnRlZFJvd3NOdW1iZXJcbiAgICApXG5cbiAgICBjb25zdCBub3RoaW5nVG9EaXNwbGF5ID0gY29tcHV0ZWQoKCkgPT4gY29tcHV0ZWRSb3dzLnZhbHVlLmxlbmd0aCA9PT0gMClcblxuICAgIGNvbnN0IHZpcnRQcm9wcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGFjYyA9IHt9XG5cbiAgICAgIGNvbW1vblZpcnRTY3JvbGxQcm9wc0xpc3QuZm9yRWFjaChwID0+IHtcbiAgICAgICAgYWNjW3BdID0gcHJvcHNbcF1cbiAgICAgIH0pXG5cbiAgICAgIGlmIChhY2MudmlydHVhbFNjcm9sbEl0ZW1TaXplID09PSB2b2lkIDApIHtcbiAgICAgICAgYWNjLnZpcnR1YWxTY3JvbGxJdGVtU2l6ZSA9IHByb3BzLmRlbnNlID8gMjggOiA0OFxuICAgICAgfVxuXG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIHJlc2V0VmlydHVhbFNjcm9sbCgpIHtcbiAgICAgIGlmIChoYXNWaXJ0U2Nyb2xsLnZhbHVlKSB2aXJ0U2Nyb2xsUmVmLnZhbHVlLnJlc2V0KClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRCb2R5KCkge1xuICAgICAgaWYgKHByb3BzLmdyaWQpIHJldHVybiBnZXRHcmlkQm9keSgpXG5cbiAgICAgIGNvbnN0IGhlYWRlciA9IHByb3BzLmhpZGVIZWFkZXIgPyBudWxsIDogZ2V0VEhlYWRcblxuICAgICAgaWYgKGhhc1ZpcnRTY3JvbGwudmFsdWUpIHtcbiAgICAgICAgY29uc3QgdG9wUm93ID0gc2xvdHNbJ3RvcC1yb3cnXVxuICAgICAgICBjb25zdCBib3R0b21Sb3cgPSBzbG90c1snYm90dG9tLXJvdyddXG4gICAgICAgIGNvbnN0IGZvb3RlciA9IHNsb3RzLmZvb3RlclxuXG4gICAgICAgIGNvbnN0IHZpcnRTbG90cyA9IHtcbiAgICAgICAgICBkZWZhdWx0OiBzbG90UHJvcHMgPT5cbiAgICAgICAgICAgIGdldFRCb2R5VFIoc2xvdFByb3BzLml0ZW0sIHNsb3RzLmJvZHksIHNsb3RQcm9wcy5pbmRleClcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0b3BSb3cgIT09IHZvaWQgMCkge1xuICAgICAgICAgIGNvbnN0IHRvcENvbnRlbnQgPSBoKCd0Ym9keScsIHRvcFJvdyh7IGNvbHM6IGNvbXB1dGVkQ29scy52YWx1ZSB9KSlcbiAgICAgICAgICB2aXJ0U2xvdHMuYmVmb3JlID1cbiAgICAgICAgICAgIGhlYWRlciA9PT0gbnVsbCA/ICgpID0+IHRvcENvbnRlbnQgOiAoKSA9PiBbaGVhZGVyKCksIHRvcENvbnRlbnRdXG4gICAgICAgIH0gZWxzZSBpZiAoaGVhZGVyICE9PSBudWxsKSB7XG4gICAgICAgICAgdmlydFNsb3RzLmJlZm9yZSA9IGhlYWRlclxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJvdHRvbVJvdyAhPT0gdm9pZCAwIHx8IGZvb3RlciAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgdmlydFNsb3RzLmFmdGVyID0gKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYWNjID0gW11cblxuICAgICAgICAgICAgaWYgKGJvdHRvbVJvdyAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgIGFjYy5wdXNoKGgoJ3Rib2R5JywgYm90dG9tUm93KHsgY29sczogY29tcHV0ZWRDb2xzLnZhbHVlIH0pKSlcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChmb290ZXIgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICBhY2MucHVzaChoKCd0Zm9vdCcsIGZvb3Rlcih7IGNvbHM6IGNvbXB1dGVkQ29scy52YWx1ZSB9KSkpXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJldHVybiBhY2NcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaChcbiAgICAgICAgICBRVmlydHVhbFNjcm9sbCxcbiAgICAgICAgICB7XG4gICAgICAgICAgICByZWY6IHZpcnRTY3JvbGxSZWYsXG4gICAgICAgICAgICBjbGFzczogcHJvcHMudGFibGVDbGFzcyxcbiAgICAgICAgICAgIHN0eWxlOiBwcm9wcy50YWJsZVN0eWxlLFxuICAgICAgICAgICAgLi4udmlydFByb3BzLnZhbHVlLFxuICAgICAgICAgICAgc2Nyb2xsVGFyZ2V0OiBwcm9wcy52aXJ0dWFsU2Nyb2xsVGFyZ2V0LFxuICAgICAgICAgICAgaXRlbXM6IGNvbXB1dGVkUm93cy52YWx1ZSxcbiAgICAgICAgICAgIHR5cGU6ICdfX3F0YWJsZScsXG4gICAgICAgICAgICB0YWJsZUNvbHNwYW46IGNvbXB1dGVkQ29sc3Bhbi52YWx1ZSxcbiAgICAgICAgICAgIG9uVmlydHVhbFNjcm9sbDogb25WU2Nyb2xsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB2aXJ0U2xvdHNcbiAgICAgICAgKVxuICAgICAgfVxuXG4gICAgICBjb25zdCBjaGlsZCA9IFtnZXRUQm9keSgpXVxuXG4gICAgICBpZiAoaGVhZGVyICE9PSBudWxsKSB7XG4gICAgICAgIGNoaWxkLnVuc2hpZnQoaGVhZGVyKCkpXG4gICAgICB9XG5cbiAgICAgIGlmIChzbG90cy5mb290ZXIgIT09IHZvaWQgMCkge1xuICAgICAgICBjaGlsZC5wdXNoKGgoJ3Rmb290Jywgc2xvdHMuZm9vdGVyKHsgY29sczogY29tcHV0ZWRDb2xzLnZhbHVlIH0pKSlcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGdldFRhYmxlTWlkZGxlKFxuICAgICAgICB7XG4gICAgICAgICAgY2xhc3M6IFsncS10YWJsZV9fbWlkZGxlIHNjcm9sbCcsIHByb3BzLnRhYmxlQ2xhc3NdLFxuICAgICAgICAgIC8vIGhvcml6b250YWxseSBzY3JvbGxhYmxlIHJlZ2lvbjoga2V5Ym9hcmQgdXNlcnMgbmVlZCBhIHdheSBpblxuICAgICAgICAgIC8vIChXQ0FHIDIuMS4xKVxuICAgICAgICAgIHRhYmluZGV4OiAwLFxuICAgICAgICAgIHN0eWxlOiBwcm9wcy50YWJsZVN0eWxlXG4gICAgICAgIH0sXG4gICAgICAgIGNoaWxkXG4gICAgICApXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2Nyb2xsVG8odG9JbmRleCwgZWRnZSkge1xuICAgICAgaWYgKHZpcnRTY3JvbGxSZWYudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgdmlydFNjcm9sbFJlZi52YWx1ZS5zY3JvbGxUbyh0b0luZGV4LCBlZGdlKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgLy8gc2FuaXRpemUgdGhlIHNhbWUgd2F5IGFzIHRoZSB2aXJ0dWFsIHNjcm9sbCBicmFuY2ggZG9lc1xuICAgICAgLy8gKGEgTmFOIHdvdWxkIG1ha2UgYW4gaW52YWxpZCBzZWxlY3RvciBiZWxvdywgd2hpY2ggdGhyb3dzKVxuICAgICAgdG9JbmRleCA9IE1hdGgubWF4KDAsIE51bWJlci5wYXJzZUludCh0b0luZGV4LCAxMCkgfHwgMClcbiAgICAgIGNvbnN0IHJvd0VsID0gcm9vdFJlZi52YWx1ZS5xdWVyeVNlbGVjdG9yKFxuICAgICAgICBgdGJvZHkgdHI6bnRoLW9mLXR5cGUoJHt0b0luZGV4ICsgMX0pYFxuICAgICAgKVxuXG4gICAgICBpZiAocm93RWwgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3Qgc2Nyb2xsVGFyZ2V0ID0gcm9vdFJlZi52YWx1ZS5xdWVyeVNlbGVjdG9yKFxuICAgICAgICAgICcucS10YWJsZV9fbWlkZGxlLnNjcm9sbCdcbiAgICAgICAgKVxuICAgICAgICAvLyB0aGUgcGFzc3Rocm91Z2ggcHJvcCBkZWNsYXJhdGlvbiBoYXMgbm8gZGVmYXVsdCAoc28gdGhhdCB0aGVcbiAgICAgICAgLy8gdmlydHVhbCBzY3JvbGwgYnJhbmNoIGNhbiBkZXRlY3QgYSBtaXNzaW5nIHZhbHVlKSwgaGVuY2UgdGhlIGZhbGxiYWNrXG4gICAgICAgIGNvbnN0IG9mZnNldFRvcCA9XG4gICAgICAgICAgcm93RWwub2Zmc2V0VG9wIC0gKHByb3BzLnZpcnR1YWxTY3JvbGxTdGlja3lTaXplU3RhcnQgfHwgMClcbiAgICAgICAgY29uc3QgZGlyZWN0aW9uID1cbiAgICAgICAgICBvZmZzZXRUb3AgPCBzY3JvbGxUYXJnZXQuc2Nyb2xsVG9wID8gJ2RlY3JlYXNlJyA6ICdpbmNyZWFzZSdcblxuICAgICAgICBzY3JvbGxUYXJnZXQuc2Nyb2xsVG9wID0gb2Zmc2V0VG9wXG5cbiAgICAgICAgZW1pdCgndmlydHVhbFNjcm9sbCcsIHtcbiAgICAgICAgICBpbmRleDogdG9JbmRleCxcbiAgICAgICAgICBmcm9tOiAwLFxuICAgICAgICAgIHRvOiBjb21wdXRlZFJvd3MudmFsdWUubGVuZ3RoIC0gMSxcbiAgICAgICAgICBkaXJlY3Rpb25cbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblZTY3JvbGwoaW5mbykge1xuICAgICAgZW1pdCgndmlydHVhbFNjcm9sbCcsIGluZm8pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0UHJvZ3Jlc3MoKSB7XG4gICAgICByZXR1cm4gW1xuICAgICAgICBoKFFMaW5lYXJQcm9ncmVzcywge1xuICAgICAgICAgIGNsYXNzOiAncS10YWJsZV9fbGluZWFyLXByb2dyZXNzJyxcbiAgICAgICAgICBjb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgICAgZGFyazogaXNEYXJrKCksXG4gICAgICAgICAgaW5kZXRlcm1pbmF0ZTogdHJ1ZSxcbiAgICAgICAgICB0cmFja0NvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgIC8vIGludGVybmFsIHByb2dyZXNzYmFyOiB0aGUgY29uc3VtZXIgaGFzIG5vIHdheSB0byBuYW1lIGl0XG4gICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLnRhYmxlLmxvYWRpbmdcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRUQm9keVRSKHJvdywgYm9keVNsb3QsIHBhZ2VJbmRleCkge1xuICAgICAgY29uc3Qga2V5ID0gZ2V0Um93S2V5LnZhbHVlKHJvdyksXG4gICAgICAgIHNlbGVjdGVkID0gaXNSb3dTZWxlY3RlZChrZXkpXG5cbiAgICAgIGlmIChib2R5U2xvdCAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGNvbnN0IGNscyA9IHByb3BzLnRhYmxlUm93Q2xhc3NGbj8uKHJvdylcbiAgICAgICAgcmV0dXJuIGJvZHlTbG90KFxuICAgICAgICAgIGdldEJvZHlTY29wZSh7XG4gICAgICAgICAgICBrZXksXG4gICAgICAgICAgICByb3csXG4gICAgICAgICAgICBwYWdlSW5kZXgsXG4gICAgICAgICAgICBfX3RyU3R5bGU6IHByb3BzLnRhYmxlUm93U3R5bGVGbj8uKHJvdyksXG4gICAgICAgICAgICBfX3RyQ2xhc3M6IChjbHMgPyBgICR7Y2xzfWAgOiAnJykgKyAoc2VsZWN0ZWQgPyAnIHNlbGVjdGVkJyA6ICcnKVxuICAgICAgICAgIH0pXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgY29uc3QgYm9keUNlbGwgPSBzbG90c1snYm9keS1jZWxsJ10sXG4gICAgICAgIGNoaWxkID0gY29tcHV0ZWRDb2xzLnZhbHVlLm1hcChjb2wgPT4ge1xuICAgICAgICAgIGNvbnN0IGJvZHlDZWxsQ29sID0gc2xvdHNbYGJvZHktY2VsbC0ke2NvbC5uYW1lfWBdLFxuICAgICAgICAgICAgc2xvdCA9IGJvZHlDZWxsQ29sICE9PSB2b2lkIDAgPyBib2R5Q2VsbENvbCA6IGJvZHlDZWxsXG5cbiAgICAgICAgICAvLyBrZXkgYnkgY29sdW1uIHNvIHRoYXQgY2VsbCB2bm9kZXMgcHJvZHVjZWQgYnkgZGlmZmVyZW50XG4gICAgICAgICAgLy8gc2xvdCB0ZW1wbGF0ZXMgbmV2ZXIgZ2V0IHBhdGNoZWQgYWdhaW5zdCBlYWNoIG90aGVyXG4gICAgICAgICAgLy8gKHRoZWlyIHBhdGNoRmxhZ3MgYXJlIG9ubHkgdmFsaWQgd2l0aGluIHRoZWlyIG93biB0ZW1wbGF0ZSlcbiAgICAgICAgICByZXR1cm4gc2xvdCAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IGgoXG4gICAgICAgICAgICAgICAgRnJhZ21lbnQsXG4gICAgICAgICAgICAgICAgeyBrZXk6IGNvbC5uYW1lIH0sXG4gICAgICAgICAgICAgICAgc2xvdChnZXRCb2R5Q2VsbFNjb3BlKHsga2V5LCByb3csIHBhZ2VJbmRleCwgY29sIH0pKVxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICA6IGgoXG4gICAgICAgICAgICAgICAgJ3RkJyxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBrZXk6IGNvbC5uYW1lLFxuICAgICAgICAgICAgICAgICAgY2xhc3M6IGNvbC5fX3RkQ2xhc3Mocm93KSxcbiAgICAgICAgICAgICAgICAgIHN0eWxlOiBjb2wuX190ZFN0eWxlKHJvdylcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGdldENlbGxWYWx1ZShjb2wsIHJvdylcbiAgICAgICAgICAgICAgKVxuICAgICAgICB9KVxuXG4gICAgICBpZiAoaGFzU2VsZWN0aW9uTW9kZS52YWx1ZSkge1xuICAgICAgICBjb25zdCBzbG90ID0gc2xvdHNbJ2JvZHktc2VsZWN0aW9uJ11cbiAgICAgICAgY29uc3QgY29udGVudCA9XG4gICAgICAgICAgc2xvdCAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IHNsb3QoZ2V0Qm9keVJvd1Njb3BlKHsga2V5LCByb3csIHBhZ2VJbmRleCB9KSlcbiAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgIGgoUUNoZWNrYm94LCB7XG4gICAgICAgICAgICAgICAgICBtb2RlbFZhbHVlOiBzZWxlY3RlZCxcbiAgICAgICAgICAgICAgICAgIGNvbG9yOiBwcm9wcy5jb2xvcixcbiAgICAgICAgICAgICAgICAgIGRhcms6IGlzRGFyaygpLFxuICAgICAgICAgICAgICAgICAgZGVuc2U6IHByb3BzLmRlbnNlLFxuICAgICAgICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLnRhYmxlLnNlbGVjdFJvdyxcbiAgICAgICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogKGFkZGluZywgZXZ0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHVwZGF0ZVNlbGVjdGlvbihba2V5XSwgW3Jvd10sIGFkZGluZywgZXZ0KVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIF1cblxuICAgICAgICBjaGlsZC51bnNoaWZ0KGgoJ3RkJywgeyBjbGFzczogJ3EtdGFibGUtLWNvbC1hdXRvLXdpZHRoJyB9LCBjb250ZW50KSlcbiAgICAgIH1cblxuICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAga2V5LFxuICAgICAgICBjbGFzczogeyBzZWxlY3RlZCB9LFxuICAgICAgICBzdHlsZTogcHJvcHMudGFibGVSb3dTdHlsZUZuPy4ocm93KVxuICAgICAgfVxuXG4gICAgICBpZiAocHJvcHMub25Sb3dDbGljayAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGRhdGEuY2xhc3NbJ2N1cnNvci1wb2ludGVyJ10gPSB0cnVlXG4gICAgICAgIGRhdGEub25DbGljayA9IGV2dCA9PiB7XG4gICAgICAgICAgZW1pdCgncm93Q2xpY2snLCBldnQsIHJvdywgcGFnZUluZGV4KVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChwcm9wcy5vblJvd0RibGNsaWNrICE9PSB2b2lkIDApIHtcbiAgICAgICAgZGF0YS5jbGFzc1snY3Vyc29yLXBvaW50ZXInXSA9IHRydWVcbiAgICAgICAgZGF0YS5vbkRibGNsaWNrID0gZXZ0ID0+IHtcbiAgICAgICAgICBlbWl0KCdyb3dEYmxjbGljaycsIGV2dCwgcm93LCBwYWdlSW5kZXgpXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLm9uUm93Q29udGV4dG1lbnUgIT09IHZvaWQgMCkge1xuICAgICAgICBkYXRhLmNsYXNzWydjdXJzb3ItcG9pbnRlciddID0gdHJ1ZVxuICAgICAgICBkYXRhLm9uQ29udGV4dG1lbnUgPSBldnQgPT4ge1xuICAgICAgICAgIGVtaXQoJ3Jvd0NvbnRleHRtZW51JywgZXZ0LCByb3csIHBhZ2VJbmRleClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCByb3dDbHMgPSBwcm9wcy50YWJsZVJvd0NsYXNzRm4/Lihyb3cpXG4gICAgICBpZiAocm93Q2xzKSB7XG4gICAgICAgIGRhdGEuY2xhc3Nbcm93Q2xzXSA9IHRydWVcbiAgICAgIH1cblxuICAgICAgY29uc3QgdHIgPSBoKCd0cicsIGRhdGEsIGNoaWxkKVxuXG4gICAgICBjb25zdCBib2R5RXhwYW5kID0gc2xvdHNbJ2JvZHktZXhwYW5kJ11cbiAgICAgIGlmIChib2R5RXhwYW5kID09PSB2b2lkIDApIHJldHVybiB0clxuXG4gICAgICAvLyB0aGUgc2xvdCByZW5kZXJzIHRoZSBleHRyYSByb3cgaXRzZWxmIChhIFFUciB3aXRoIHRoZVxuICAgICAgLy8gXCJleHBhbmRhYmxlXCIgcHJvcCk7IGtleWVkIHRvZ2V0aGVyIHdpdGggaXRzIGRhdGEgcm93IHNvIHRoZVxuICAgICAgLy8gcGFpciBpcyBwYXRjaGVkIGFzIG9uZVxuICAgICAgcmV0dXJuIGgoRnJhZ21lbnQsIHsga2V5IH0sIFtcbiAgICAgICAgdHIsXG4gICAgICAgIC4uLmJvZHlFeHBhbmQoXG4gICAgICAgICAgZ2V0Qm9keVJvd1Njb3BlKHtcbiAgICAgICAgICAgIGtleSxcbiAgICAgICAgICAgIHJvdyxcbiAgICAgICAgICAgIHBhZ2VJbmRleCxcbiAgICAgICAgICAgIF9fdHJTdHlsZTogZGF0YS5zdHlsZSxcbiAgICAgICAgICAgIF9fdHJDbGFzczpcbiAgICAgICAgICAgICAgKHJvd0NscyA/IGAgJHtyb3dDbHN9YCA6ICcnKSArIChzZWxlY3RlZCA/ICcgc2VsZWN0ZWQnIDogJycpXG4gICAgICAgICAgfSlcbiAgICAgICAgKVxuICAgICAgXSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRUQm9keSgpIHtcbiAgICAgIGNvbnN0IGJvZHkgPSBzbG90cy5ib2R5LFxuICAgICAgICB0b3BSb3cgPSBzbG90c1sndG9wLXJvdyddLFxuICAgICAgICBib3R0b21Sb3cgPSBzbG90c1snYm90dG9tLXJvdyddXG5cbiAgICAgIGNvbnN0IGNoaWxkID0gY29tcHV0ZWRSb3dzLnZhbHVlLm1hcCgocm93LCBwYWdlSW5kZXgpID0+XG4gICAgICAgIGdldFRCb2R5VFIocm93LCBib2R5LCBwYWdlSW5kZXgpXG4gICAgICApXG5cbiAgICAgIC8vIGtleWVkIHNvIHRoYXQgd2hlbiB0aGUgcm93IGxpc3Qgc2hyaW5rcy9ncm93cywgdGhlIGJvZHkgcm93c1xuICAgICAgLy8gbmV2ZXIgZ2V0IHBhdGNoZWQgYWdhaW5zdCB0aGVzZSBzbG90cycgcm93cyAoc2VlIHRoZSBib2R5IGNlbGxzKVxuICAgICAgcmV0dXJuIGgoXG4gICAgICAgICd0Ym9keScsXG4gICAgICAgIFtcbiAgICAgICAgICB0b3BSb3cgIT09IHZvaWQgMFxuICAgICAgICAgICAgPyBoKFxuICAgICAgICAgICAgICAgIEZyYWdtZW50LFxuICAgICAgICAgICAgICAgIHsga2V5OiAndG9wLXJvdycgfSxcbiAgICAgICAgICAgICAgICB0b3BSb3coeyBjb2xzOiBjb21wdXRlZENvbHMudmFsdWUgfSlcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgOiBudWxsLFxuICAgICAgICAgIC4uLmNoaWxkLFxuICAgICAgICAgIGJvdHRvbVJvdyAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IGgoXG4gICAgICAgICAgICAgICAgRnJhZ21lbnQsXG4gICAgICAgICAgICAgICAgeyBrZXk6ICdib3R0b20tcm93JyB9LFxuICAgICAgICAgICAgICAgIGJvdHRvbVJvdyh7IGNvbHM6IGNvbXB1dGVkQ29scy52YWx1ZSB9KVxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICA6IG51bGxcbiAgICAgICAgXS5mbGF0KClcbiAgICAgIClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRCb2R5U2NvcGUoZGF0YSkge1xuICAgICAgaW5qZWN0Qm9keUNvbW1vblNjb3BlKGRhdGEpXG5cbiAgICAgIGRhdGEuY29scyA9IGRhdGEuY29scy5tYXAoY29sID0+XG4gICAgICAgIGluamVjdFNjb3BlUHJvcHMoeyAuLi5jb2wgfSwgZGF0YSwgYm9keUNvbFNjb3BlRGVzY3JpcHRvcnMpXG4gICAgICApXG5cbiAgICAgIHJldHVybiBkYXRhXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Qm9keUNlbGxTY29wZShkYXRhKSB7XG4gICAgICBpbmplY3RCb2R5Q29tbW9uU2NvcGUoZGF0YSlcbiAgICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eShkYXRhLCAndmFsdWUnLCBib2R5Q2VsbFZhbHVlRGVzY3JpcHRvcilcbiAgICAgIHJldHVybiBkYXRhXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Qm9keVJvd1Njb3BlKGRhdGEpIHtcbiAgICAgIGluamVjdEJvZHlDb21tb25TY29wZShkYXRhKVxuICAgICAgcmV0dXJuIGRhdGFcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBpbmplY3RCb2R5Q29tbW9uU2NvcGUoZGF0YSkge1xuICAgICAgT2JqZWN0LmFzc2lnbihkYXRhLCB7XG4gICAgICAgIGNvbHM6IGNvbXB1dGVkQ29scy52YWx1ZSxcbiAgICAgICAgY29sc01hcDogY29tcHV0ZWRDb2xzTWFwLnZhbHVlLFxuICAgICAgICBzb3J0LFxuICAgICAgICByb3dJbmRleDogZmlyc3RSb3dJbmRleC52YWx1ZSArIGRhdGEucGFnZUluZGV4LFxuICAgICAgICBjb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgIGRhcms6IGlzRGFyaygpLFxuICAgICAgICBkZW5zZTogcHJvcHMuZGVuc2VcbiAgICAgIH0pXG5cbiAgICAgIGluamVjdFNjb3BlUHJvcHMoXG4gICAgICAgIGRhdGEsXG4gICAgICAgIHNjb3BlT3duZXIsXG4gICAgICAgIGhhc1NlbGVjdGlvbk1vZGUudmFsdWVcbiAgICAgICAgICA/IGJvZHlTZWxlY3Rpb25TY29wZURlc2NyaXB0b3JzXG4gICAgICAgICAgOiBib2R5U2NvcGVEZXNjcmlwdG9yc1xuICAgICAgKVxuICAgIH1cblxuICAgIGNvbnN0IG1hcmdpbmFsc1Njb3BlID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIHBhZ2luYXRpb246IGNvbXB1dGVkUGFnaW5hdGlvbi52YWx1ZSxcbiAgICAgIHBhZ2VzTnVtYmVyOiBwYWdlc051bWJlci52YWx1ZSxcbiAgICAgIGlzRmlyc3RQYWdlOiBpc0ZpcnN0UGFnZS52YWx1ZSxcbiAgICAgIGlzTGFzdFBhZ2U6IGlzTGFzdFBhZ2UudmFsdWUsXG4gICAgICBmaXJzdFBhZ2UsXG4gICAgICBwcmV2UGFnZSxcbiAgICAgIG5leHRQYWdlLFxuICAgICAgbGFzdFBhZ2UsXG5cbiAgICAgIGluRnVsbHNjcmVlbjogaW5GdWxsc2NyZWVuLnZhbHVlLFxuICAgICAgdG9nZ2xlRnVsbHNjcmVlblxuICAgIH0pKVxuXG4gICAgZnVuY3Rpb24gZ2V0VG9wRGl2KCkge1xuICAgICAgY29uc3QgdG9wID0gc2xvdHMudG9wLFxuICAgICAgICB0b3BMZWZ0ID0gc2xvdHNbJ3RvcC1sZWZ0J10sXG4gICAgICAgIHRvcFJpZ2h0ID0gc2xvdHNbJ3RvcC1yaWdodCddLFxuICAgICAgICB0b3BTZWxlY3Rpb24gPSBzbG90c1sndG9wLXNlbGVjdGlvbiddLFxuICAgICAgICBoYXNTZWxlY3Rpb24gPVxuICAgICAgICAgIGhhc1NlbGVjdGlvbk1vZGUudmFsdWUgJiZcbiAgICAgICAgICB0b3BTZWxlY3Rpb24gIT09IHZvaWQgMCAmJlxuICAgICAgICAgIHJvd3NTZWxlY3RlZE51bWJlci52YWx1ZSA+IDAsXG4gICAgICAgIHRvcENsYXNzID0gJ3EtdGFibGVfX3RvcCByZWxhdGl2ZS1wb3NpdGlvbiByb3cgaXRlbXMtY2VudGVyJ1xuXG4gICAgICBpZiAodG9wICE9PSB2b2lkIDApIHtcbiAgICAgICAgcmV0dXJuIGgoJ2RpdicsIHsgY2xhc3M6IHRvcENsYXNzIH0sIFt0b3AobWFyZ2luYWxzU2NvcGUudmFsdWUpXSlcbiAgICAgIH1cblxuICAgICAgbGV0IGNoaWxkXG5cbiAgICAgIGlmIChoYXNTZWxlY3Rpb24pIHtcbiAgICAgICAgLy8ga2V5ZWQgc28gdGhhdCB0b2dnbGluZyB0aGUgc2VsZWN0aW9uIGNhbm5vdCBwYXRjaCB0aGlzIHNsb3Qnc1xuICAgICAgICAvLyBjb250ZW50IGFnYWluc3QgdGhlIHRvcC1sZWZ0L3RpdGxlIGNvbnRyb2xzIChzZWUgdGhlIGJvZHkgY2VsbHMpXG4gICAgICAgIGNoaWxkID0gW1xuICAgICAgICAgIGgoXG4gICAgICAgICAgICBGcmFnbWVudCxcbiAgICAgICAgICAgIHsga2V5OiAndG9wLXNlbGVjdGlvbicgfSxcbiAgICAgICAgICAgIHRvcFNlbGVjdGlvbihtYXJnaW5hbHNTY29wZS52YWx1ZSlcbiAgICAgICAgICApXG4gICAgICAgIF1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoaWxkID0gW11cblxuICAgICAgICBpZiAodG9wTGVmdCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRhYmxlX19jb250cm9sJyB9LCBbXG4gICAgICAgICAgICAgIHRvcExlZnQobWFyZ2luYWxzU2NvcGUudmFsdWUpXG4gICAgICAgICAgICBdKVxuICAgICAgICAgIClcbiAgICAgICAgfSBlbHNlIGlmIChwcm9wcy50aXRsZSkge1xuICAgICAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS10YWJsZV9fY29udHJvbCcgfSwgW1xuICAgICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiBbJ3EtdGFibGVfX3RpdGxlJywgcHJvcHMudGl0bGVDbGFzc11cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHByb3BzLnRpdGxlXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgIF0pXG4gICAgICAgICAgKVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0b3BSaWdodCAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtdGFibGVfX3NlcGFyYXRvciBjb2wnIH0pLFxuICAgICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRhYmxlX19jb250cm9sJyB9LCBbXG4gICAgICAgICAgICB0b3BSaWdodChtYXJnaW5hbHNTY29wZS52YWx1ZSlcbiAgICAgICAgICBdKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChjaGlsZC5sZW5ndGggPT09IDApIHJldHVyblxuICAgICAgcmV0dXJuIGgoJ2RpdicsIHsgY2xhc3M6IHRvcENsYXNzIH0sIGNoaWxkKVxuICAgIH1cblxuICAgIGNvbnN0IGhlYWRlclNlbGVjdGVkVmFsdWUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgc29tZVJvd3NTZWxlY3RlZC52YWx1ZSA/IG51bGwgOiBhbGxSb3dzU2VsZWN0ZWQudmFsdWVcbiAgICApXG5cbiAgICAvLyB3aGF0IHRoZSAoc2hhcmVkKSBzbG90IHNjb3BlIGFjY2Vzc29ycyBuZWVkIGZyb20gdGhpcyBpbnN0YW5jZVxuICAgIGNvbnN0IHNjb3BlT3duZXIgPSB7XG4gICAgICBpc1Jvd0V4cGFuZGVkLFxuICAgICAgdXBkYXRlRXhwYW5kZWQsXG4gICAgICBpc1Jvd1NlbGVjdGVkLFxuICAgICAgdXBkYXRlU2VsZWN0aW9uLFxuICAgICAgaGVhZGVyU2VsZWN0ZWRWYWx1ZSxcbiAgICAgIG9uTXVsdGlwbGVTZWxlY3Rpb25TZXRcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRUSGVhZCgpIHtcbiAgICAgIGNvbnN0IGNoaWxkID0gZ2V0VEhlYWRUUigpXG5cbiAgICAgIGlmIChwcm9wcy5sb2FkaW5nICYmIHNsb3RzLmxvYWRpbmcgPT09IHZvaWQgMCkge1xuICAgICAgICBjaGlsZC5wdXNoKFxuICAgICAgICAgIGgoJ3RyJywgeyBjbGFzczogJ3EtdGFibGVfX3Byb2dyZXNzJyB9LCBbXG4gICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAndGgnLFxuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgY2xhc3M6ICdyZWxhdGl2ZS1wb3NpdGlvbicsXG4gICAgICAgICAgICAgICAgY29sc3BhbjogY29tcHV0ZWRDb2xzcGFuLnZhbHVlXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIGdldFByb2dyZXNzKClcbiAgICAgICAgICAgIClcbiAgICAgICAgICBdKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKCd0aGVhZCcsIGNoaWxkKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFRIZWFkVFIoKSB7XG4gICAgICBjb25zdCBoZWFkZXIgPSBzbG90cy5oZWFkZXIsXG4gICAgICAgIGhlYWRlckNlbGwgPSBzbG90c1snaGVhZGVyLWNlbGwnXVxuXG4gICAgICBpZiAoaGVhZGVyICE9PSB2b2lkIDApIHtcbiAgICAgICAgcmV0dXJuIFtoZWFkZXIoZ2V0SGVhZGVyU2NvcGUoeyBoZWFkZXI6IHRydWUgfSkpXS5mbGF0KClcbiAgICAgIH1cblxuICAgICAgY29uc3QgY2hpbGQgPSBjb21wdXRlZENvbHMudmFsdWUubWFwKGNvbCA9PiB7XG4gICAgICAgIGNvbnN0IGhlYWRlckNlbGxDb2wgPSBzbG90c1tgaGVhZGVyLWNlbGwtJHtjb2wubmFtZX1gXSxcbiAgICAgICAgICBzbG90ID0gaGVhZGVyQ2VsbENvbCAhPT0gdm9pZCAwID8gaGVhZGVyQ2VsbENvbCA6IGhlYWRlckNlbGwsXG4gICAgICAgICAgc2xvdFByb3BzID0gZ2V0SGVhZGVyU2NvcGUoeyBjb2wgfSlcblxuICAgICAgICAvLyBrZXllZCBmb3IgdGhlIHNhbWUgcmVhc29uIGFzIHRoZSBib2R5IGNlbGxzXG4gICAgICAgIHJldHVybiBzbG90ICE9PSB2b2lkIDBcbiAgICAgICAgICA/IGgoRnJhZ21lbnQsIHsga2V5OiBjb2wubmFtZSB9LCBzbG90KHNsb3RQcm9wcykpXG4gICAgICAgICAgOiBoKFxuICAgICAgICAgICAgICBRVGgsXG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBrZXk6IGNvbC5uYW1lLFxuICAgICAgICAgICAgICAgIHByb3BzOiBzbG90UHJvcHNcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgKCkgPT4gY29sLmxhYmVsXG4gICAgICAgICAgICApXG4gICAgICB9KVxuXG4gICAgICBpZiAoc2luZ2xlU2VsZWN0aW9uLnZhbHVlICYmICFwcm9wcy5ncmlkKSB7XG4gICAgICAgIGNoaWxkLnVuc2hpZnQoaCgndGgnLCB7IGNsYXNzOiAncS10YWJsZS0tY29sLWF1dG8td2lkdGgnIH0sICcgJykpXG4gICAgICB9IGVsc2UgaWYgKG11bHRpcGxlU2VsZWN0aW9uLnZhbHVlKSB7XG4gICAgICAgIGNvbnN0IHNsb3QgPSBzbG90c1snaGVhZGVyLXNlbGVjdGlvbiddXG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPVxuICAgICAgICAgIHNsb3QgIT09IHZvaWQgMFxuICAgICAgICAgICAgPyBzbG90KGdldEhlYWRlclNjb3BlKHt9KSlcbiAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgIGgoUUNoZWNrYm94LCB7XG4gICAgICAgICAgICAgICAgICBjb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgICAgICAgICAgICBtb2RlbFZhbHVlOiBoZWFkZXJTZWxlY3RlZFZhbHVlLnZhbHVlLFxuICAgICAgICAgICAgICAgICAgZGFyazogaXNEYXJrKCksXG4gICAgICAgICAgICAgICAgICBkZW5zZTogcHJvcHMuZGVuc2UsXG4gICAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6ICRxLmxhbmcudGFibGUuc2VsZWN0QWxsUm93cyxcbiAgICAgICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogb25NdWx0aXBsZVNlbGVjdGlvblNldFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIF1cblxuICAgICAgICBjaGlsZC51bnNoaWZ0KFxuICAgICAgICAgIGgoXG4gICAgICAgICAgICAndGgnLFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBjbGFzczogJ3EtdGFibGUtLWNvbC1hdXRvLXdpZHRoJyxcbiAgICAgICAgICAgICAgLy8gdGhlIGNlbGwgaG9sZHMgb25seSBhIGNoZWNrYm94LCBzbyBpdCBoYXMgbm8gdGV4dCBvZiBpdHMgb3duXG4gICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy50YWJsZS5zZWxlY3RBbGxSb3dzXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgY29udGVudFxuICAgICAgICAgIClcbiAgICAgICAgKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gW1xuICAgICAgICBoKFxuICAgICAgICAgICd0cicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6IHByb3BzLnRhYmxlSGVhZGVyQ2xhc3MsXG4gICAgICAgICAgICBzdHlsZTogcHJvcHMudGFibGVIZWFkZXJTdHlsZVxuICAgICAgICAgIH0sXG4gICAgICAgICAgY2hpbGRcbiAgICAgICAgKVxuICAgICAgXVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldEhlYWRlclNjb3BlKGRhdGEpIHtcbiAgICAgIE9iamVjdC5hc3NpZ24oZGF0YSwge1xuICAgICAgICBjb2xzOiBjb21wdXRlZENvbHMudmFsdWUsXG4gICAgICAgIHNvcnQsXG4gICAgICAgIGNvbHNNYXA6IGNvbXB1dGVkQ29sc01hcC52YWx1ZSxcbiAgICAgICAgY29sb3I6IHByb3BzLmNvbG9yLFxuICAgICAgICBkYXJrOiBpc0RhcmsoKSxcbiAgICAgICAgZGVuc2U6IHByb3BzLmRlbnNlXG4gICAgICB9KVxuXG4gICAgICBpZiAobXVsdGlwbGVTZWxlY3Rpb24udmFsdWUpIHtcbiAgICAgICAgaW5qZWN0U2NvcGVQcm9wcyhkYXRhLCBzY29wZU93bmVyLCBoZWFkZXJTZWxlY3Rpb25TY29wZURlc2NyaXB0b3JzKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gZGF0YVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uTXVsdGlwbGVTZWxlY3Rpb25TZXQodmFsKSB7XG4gICAgICBpZiAoc29tZVJvd3NTZWxlY3RlZC52YWx1ZSkgdmFsID0gZmFsc2VcblxuICAgICAgdXBkYXRlU2VsZWN0aW9uKFxuICAgICAgICBjb21wdXRlZFJvd3MudmFsdWUubWFwKGdldFJvd0tleS52YWx1ZSksXG4gICAgICAgIGNvbXB1dGVkUm93cy52YWx1ZSxcbiAgICAgICAgdmFsXG4gICAgICApXG4gICAgfVxuXG4gICAgY29uc3QgbmF2SWNvbiA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGljbyA9IFtcbiAgICAgICAgcHJvcHMuaWNvbkZpcnN0UGFnZSB8fCAkcS5pY29uU2V0LnRhYmxlLmZpcnN0UGFnZSxcbiAgICAgICAgcHJvcHMuaWNvblByZXZQYWdlIHx8ICRxLmljb25TZXQudGFibGUucHJldlBhZ2UsXG4gICAgICAgIHByb3BzLmljb25OZXh0UGFnZSB8fCAkcS5pY29uU2V0LnRhYmxlLm5leHRQYWdlLFxuICAgICAgICBwcm9wcy5pY29uTGFzdFBhZ2UgfHwgJHEuaWNvblNldC50YWJsZS5sYXN0UGFnZVxuICAgICAgXVxuICAgICAgcmV0dXJuICRxLmxhbmcucnRsID8gaWNvLnJldmVyc2UoKSA6IGljb1xuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBnZXRCb3R0b21EaXYoKSB7XG4gICAgICBpZiAocHJvcHMuaGlkZUJvdHRvbSkgcmV0dXJuXG5cbiAgICAgIGlmIChub3RoaW5nVG9EaXNwbGF5LnZhbHVlKSB7XG4gICAgICAgIGlmIChwcm9wcy5oaWRlTm9EYXRhKSByZXR1cm5cblxuICAgICAgICBjb25zdCBtZXNzYWdlID0gcHJvcHMubG9hZGluZ1xuICAgICAgICAgID8gcHJvcHMubG9hZGluZ0xhYmVsIHx8ICRxLmxhbmcudGFibGUubG9hZGluZ1xuICAgICAgICAgIDogcHJvcHMuZmlsdGVyXG4gICAgICAgICAgICA/IHByb3BzLm5vUmVzdWx0c0xhYmVsIHx8ICRxLmxhbmcudGFibGUubm9SZXN1bHRzXG4gICAgICAgICAgICA6IHByb3BzLm5vRGF0YUxhYmVsIHx8ICRxLmxhbmcudGFibGUubm9EYXRhXG5cbiAgICAgICAgY29uc3Qgbm9EYXRhID0gc2xvdHNbJ25vLWRhdGEnXVxuICAgICAgICAvLyBrZXllZCBzbyB0aGF0IGEgZmlsdGVyL3Jvd3MgY2hhbmdlIGNhbm5vdCBwYXRjaCB0aGlzIHNsb3Qnc1xuICAgICAgICAvLyBjb250ZW50IGFnYWluc3QgdGhlIGJvdHRvbSBzbG90J3MgKHNlZSB0aGUgYm9keSBjZWxscylcbiAgICAgICAgY29uc3QgY2hpbGRyZW4gPVxuICAgICAgICAgIG5vRGF0YSAhPT0gdm9pZCAwXG4gICAgICAgICAgICA/IFtcbiAgICAgICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAgICAgRnJhZ21lbnQsXG4gICAgICAgICAgICAgICAgICB7IGtleTogJ25vLWRhdGEnIH0sXG4gICAgICAgICAgICAgICAgICBub0RhdGEoe1xuICAgICAgICAgICAgICAgICAgICBtZXNzYWdlLFxuICAgICAgICAgICAgICAgICAgICBpY29uOiAkcS5pY29uU2V0LnRhYmxlLndhcm5pbmcsXG4gICAgICAgICAgICAgICAgICAgIGZpbHRlcjogcHJvcHMuZmlsdGVyXG4gICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgOiBbXG4gICAgICAgICAgICAgICAgaChRSWNvbiwge1xuICAgICAgICAgICAgICAgICAgY2xhc3M6ICdxLXRhYmxlX19ib3R0b20tbm9kYXRhLWljb24nLFxuICAgICAgICAgICAgICAgICAgbmFtZTogJHEuaWNvblNldC50YWJsZS53YXJuaW5nXG4gICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgbWVzc2FnZVxuICAgICAgICAgICAgICBdXG5cbiAgICAgICAgcmV0dXJuIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgeyBjbGFzczogYm90dG9tQ2xhc3MgKyAnIHEtdGFibGVfX2JvdHRvbS0tbm9kYXRhJyB9LFxuICAgICAgICAgIGNoaWxkcmVuXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgY29uc3QgYm90dG9tID0gc2xvdHMuYm90dG9tXG5cbiAgICAgIGlmIChib3R0b20gIT09IHZvaWQgMCkge1xuICAgICAgICByZXR1cm4gaCgnZGl2JywgeyBjbGFzczogYm90dG9tQ2xhc3MgfSwgW1xuICAgICAgICAgIGgoRnJhZ21lbnQsIHsga2V5OiAnYm90dG9tJyB9LCBib3R0b20obWFyZ2luYWxzU2NvcGUudmFsdWUpKVxuICAgICAgICBdKVxuICAgICAgfVxuXG4gICAgICBjb25zdCBjaGlsZCA9XG4gICAgICAgICFwcm9wcy5oaWRlU2VsZWN0ZWRCYW5uZXIgJiZcbiAgICAgICAgaGFzU2VsZWN0aW9uTW9kZS52YWx1ZSAmJlxuICAgICAgICByb3dzU2VsZWN0ZWROdW1iZXIudmFsdWUgPiAwXG4gICAgICAgICAgPyBbXG4gICAgICAgICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRhYmxlX19jb250cm9sJyB9LCBbXG4gICAgICAgICAgICAgICAgaCgnZGl2JywgW1xuICAgICAgICAgICAgICAgICAgKHByb3BzLnNlbGVjdGVkUm93c0xhYmVsIHx8ICRxLmxhbmcudGFibGUuc2VsZWN0ZWRSZWNvcmRzKShcbiAgICAgICAgICAgICAgICAgICAgcm93c1NlbGVjdGVkTnVtYmVyLnZhbHVlXG4gICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgXSlcbiAgICAgICAgICAgICAgXSlcbiAgICAgICAgICAgIF1cbiAgICAgICAgICA6IFtdXG5cbiAgICAgIGlmICghcHJvcHMuaGlkZVBhZ2luYXRpb24pIHtcbiAgICAgICAgcmV0dXJuIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAgY2xhc3M6IGJvdHRvbUNsYXNzICsgJyBqdXN0aWZ5LWVuZCdcbiAgICAgICAgICB9LFxuICAgICAgICAgIGdldFBhZ2luYXRpb25EaXYoY2hpbGQpXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgaWYgKGNoaWxkLmxlbmd0aCAhPT0gMCkge1xuICAgICAgICByZXR1cm4gaCgnZGl2JywgeyBjbGFzczogYm90dG9tQ2xhc3MgfSwgY2hpbGQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25QYWdTZWxlY3Rpb24ocGFnKSB7XG4gICAgICBzZXRQYWdpbmF0aW9uKHtcbiAgICAgICAgcGFnZTogMSxcbiAgICAgICAgcm93c1BlclBhZ2U6IHBhZy52YWx1ZVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRQYWdpbmF0aW9uRGl2KGNoaWxkKSB7XG4gICAgICBsZXQgY29udHJvbFxuICAgICAgY29uc3QgeyByb3dzUGVyUGFnZSB9ID0gY29tcHV0ZWRQYWdpbmF0aW9uLnZhbHVlLFxuICAgICAgICBwYWdpbmF0aW9uTGFiZWwgPSBwcm9wcy5wYWdpbmF0aW9uTGFiZWwgfHwgJHEubGFuZy50YWJsZS5wYWdpbmF0aW9uLFxuICAgICAgICBwYWdpbmF0aW9uU2xvdCA9IHNsb3RzLnBhZ2luYXRpb24sXG4gICAgICAgIGhhc09wdHMgPSBwcm9wcy5yb3dzUGVyUGFnZU9wdGlvbnMubGVuZ3RoID4gMVxuXG4gICAgICBjaGlsZC5wdXNoKGgoJ2RpdicsIHsgY2xhc3M6ICdxLXRhYmxlX19zZXBhcmF0b3IgY29sJyB9KSlcblxuICAgICAgaWYgKGhhc09wdHMpIHtcbiAgICAgICAgY29uc3QgcmVjb3Jkc1BlclBhZ2VMYWJlbCA9XG4gICAgICAgICAgcHJvcHMucm93c1BlclBhZ2VMYWJlbCB8fCAkcS5sYW5nLnRhYmxlLnJlY29yZHNQZXJQYWdlXG5cbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS10YWJsZV9fY29udHJvbCcgfSwgW1xuICAgICAgICAgICAgaCgnc3BhbicsIHsgY2xhc3M6ICdxLXRhYmxlX19ib3R0b20taXRlbScgfSwgW3JlY29yZHNQZXJQYWdlTGFiZWxdKSxcbiAgICAgICAgICAgIGgoUVNlbGVjdCwge1xuICAgICAgICAgICAgICBjbGFzczogJ3EtdGFibGVfX3NlbGVjdCBpbmxpbmUgcS10YWJsZV9fYm90dG9tLWl0ZW0nLFxuICAgICAgICAgICAgICBjb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6IHJvd3NQZXJQYWdlLFxuICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6IHJlY29yZHNQZXJQYWdlTGFiZWwsXG4gICAgICAgICAgICAgIG9wdGlvbnM6IGNvbXB1dGVkUm93c1BlclBhZ2VPcHRpb25zLnZhbHVlLFxuICAgICAgICAgICAgICBkaXNwbGF5VmFsdWU6XG4gICAgICAgICAgICAgICAgcm93c1BlclBhZ2UgPT09IDAgPyAkcS5sYW5nLnRhYmxlLmFsbFJvd3MgOiByb3dzUGVyUGFnZSxcbiAgICAgICAgICAgICAgZGFyazogaXNEYXJrKCksXG4gICAgICAgICAgICAgIGJvcmRlcmxlc3M6IHRydWUsXG4gICAgICAgICAgICAgIGRlbnNlOiB0cnVlLFxuICAgICAgICAgICAgICBvcHRpb25zRGVuc2U6IHRydWUsXG4gICAgICAgICAgICAgIG9wdGlvbnNDb3ZlcjogdHJ1ZSxcbiAgICAgICAgICAgICAgJ29uVXBkYXRlOm1vZGVsVmFsdWUnOiBvblBhZ1NlbGVjdGlvblxuICAgICAgICAgICAgfSlcbiAgICAgICAgICBdKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChwYWdpbmF0aW9uU2xvdCAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGNvbnRyb2wgPSBwYWdpbmF0aW9uU2xvdChtYXJnaW5hbHNTY29wZS52YWx1ZSlcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnRyb2wgPSBbXG4gICAgICAgICAgaChcbiAgICAgICAgICAgICdzcGFuJyxcbiAgICAgICAgICAgIHJvd3NQZXJQYWdlICE9PSAwID8geyBjbGFzczogJ3EtdGFibGVfX2JvdHRvbS1pdGVtJyB9IDoge30sXG4gICAgICAgICAgICBbXG4gICAgICAgICAgICAgIHJvd3NQZXJQYWdlXG4gICAgICAgICAgICAgICAgPyBwYWdpbmF0aW9uTGFiZWwoXG4gICAgICAgICAgICAgICAgICAgIGZpcnN0Um93SW5kZXgudmFsdWUgKyAxLFxuICAgICAgICAgICAgICAgICAgICBNYXRoLm1pbihsYXN0Um93SW5kZXgudmFsdWUsIGNvbXB1dGVkUm93c051bWJlci52YWx1ZSksXG4gICAgICAgICAgICAgICAgICAgIGNvbXB1dGVkUm93c051bWJlci52YWx1ZVxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIDogcGFnaW5hdGlvbkxhYmVsKFxuICAgICAgICAgICAgICAgICAgICAxLFxuICAgICAgICAgICAgICAgICAgICBmaWx0ZXJlZFNvcnRlZFJvd3NOdW1iZXIudmFsdWUsXG4gICAgICAgICAgICAgICAgICAgIGNvbXB1dGVkUm93c051bWJlci52YWx1ZVxuICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgXVxuICAgICAgICAgIClcbiAgICAgICAgXVxuXG4gICAgICAgIGlmIChyb3dzUGVyUGFnZSAhPT0gMCAmJiBwYWdlc051bWJlci52YWx1ZSA+IDEpIHtcbiAgICAgICAgICBjb25zdCBidG5Qcm9wcyA9IHtcbiAgICAgICAgICAgIGNvbG9yOiBwcm9wcy5jb2xvcixcbiAgICAgICAgICAgIHJvdW5kOiB0cnVlLFxuICAgICAgICAgICAgZGVuc2U6IHRydWUsXG4gICAgICAgICAgICBmbGF0OiB0cnVlXG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKHByb3BzLmRlbnNlKSB7XG4gICAgICAgICAgICBidG5Qcm9wcy5zaXplID0gJ3NtJ1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChwYWdlc051bWJlci52YWx1ZSA+IDIpIHtcbiAgICAgICAgICAgIGNvbnRyb2wucHVzaChcbiAgICAgICAgICAgICAgaChRQnRuLCB7XG4gICAgICAgICAgICAgICAga2V5OiAncGdGaXJzdCcsXG4gICAgICAgICAgICAgICAgLi4uYnRuUHJvcHMsXG4gICAgICAgICAgICAgICAgaWNvbjogbmF2SWNvbi52YWx1ZVswXSxcbiAgICAgICAgICAgICAgICBkaXNhYmxlOiBpc0ZpcnN0UGFnZS52YWx1ZSxcbiAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6ICRxLmxhbmcucGFnaW5hdGlvbi5maXJzdCxcbiAgICAgICAgICAgICAgICBvbkNsaWNrOiBmaXJzdFBhZ2VcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIClcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb250cm9sLnB1c2goXG4gICAgICAgICAgICBoKFFCdG4sIHtcbiAgICAgICAgICAgICAga2V5OiAncGdQcmV2JyxcbiAgICAgICAgICAgICAgLi4uYnRuUHJvcHMsXG4gICAgICAgICAgICAgIGljb246IG5hdkljb24udmFsdWVbMV0sXG4gICAgICAgICAgICAgIGRpc2FibGU6IGlzRmlyc3RQYWdlLnZhbHVlLFxuICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6ICRxLmxhbmcucGFnaW5hdGlvbi5wcmV2LFxuICAgICAgICAgICAgICBvbkNsaWNrOiBwcmV2UGFnZVxuICAgICAgICAgICAgfSksXG5cbiAgICAgICAgICAgIGgoUUJ0biwge1xuICAgICAgICAgICAgICBrZXk6ICdwZ05leHQnLFxuICAgICAgICAgICAgICAuLi5idG5Qcm9wcyxcbiAgICAgICAgICAgICAgaWNvbjogbmF2SWNvbi52YWx1ZVsyXSxcbiAgICAgICAgICAgICAgZGlzYWJsZTogaXNMYXN0UGFnZS52YWx1ZSxcbiAgICAgICAgICAgICAgJ2FyaWEtbGFiZWwnOiAkcS5sYW5nLnBhZ2luYXRpb24ubmV4dCxcbiAgICAgICAgICAgICAgb25DbGljazogbmV4dFBhZ2VcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgKVxuXG4gICAgICAgICAgaWYgKHBhZ2VzTnVtYmVyLnZhbHVlID4gMikge1xuICAgICAgICAgICAgY29udHJvbC5wdXNoKFxuICAgICAgICAgICAgICBoKFFCdG4sIHtcbiAgICAgICAgICAgICAgICBrZXk6ICdwZ0xhc3QnLFxuICAgICAgICAgICAgICAgIC4uLmJ0blByb3BzLFxuICAgICAgICAgICAgICAgIGljb246IG5hdkljb24udmFsdWVbM10sXG4gICAgICAgICAgICAgICAgZGlzYWJsZTogaXNMYXN0UGFnZS52YWx1ZSxcbiAgICAgICAgICAgICAgICAnYXJpYS1sYWJlbCc6ICRxLmxhbmcucGFnaW5hdGlvbi5sYXN0LFxuICAgICAgICAgICAgICAgIG9uQ2xpY2s6IGxhc3RQYWdlXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICApXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNoaWxkLnB1c2goaCgnZGl2JywgeyBjbGFzczogJ3EtdGFibGVfX2NvbnRyb2wnIH0sIGNvbnRyb2wpKVxuXG4gICAgICByZXR1cm4gY2hpbGRcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRHcmlkSGVhZGVyKCkge1xuICAgICAgY29uc3QgY2hpbGQgPSBwcm9wcy5ncmlkSGVhZGVyXG4gICAgICAgID8gW2goJ3RhYmxlJywgeyBjbGFzczogJ3EtdGFibGUnIH0sIFtnZXRUSGVhZChoKV0pXVxuICAgICAgICA6IHByb3BzLmxvYWRpbmcgJiYgc2xvdHMubG9hZGluZyA9PT0gdm9pZCAwXG4gICAgICAgICAgPyBnZXRQcm9ncmVzcyhoKVxuICAgICAgICAgIDogdm9pZCAwXG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7IGNsYXNzOiAncS10YWJsZV9fbWlkZGxlJyB9LCBjaGlsZClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRHcmlkQm9keSgpIHtcbiAgICAgIGNvbnN0IGl0ZW0gPVxuICAgICAgICBzbG90cy5pdGVtICE9PSB2b2lkIDBcbiAgICAgICAgICA/IHNsb3RzLml0ZW1cbiAgICAgICAgICA6IHNjb3BlID0+IHtcbiAgICAgICAgICAgICAgY29uc3QgY2hpbGQgPSBzY29wZS5jb2xzLm1hcChjb2wgPT5cbiAgICAgICAgICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS10YWJsZV9fZ3JpZC1pdGVtLXJvdycgfSwgW1xuICAgICAgICAgICAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtdGFibGVfX2dyaWQtaXRlbS10aXRsZScgfSwgW2NvbC5sYWJlbF0pLFxuICAgICAgICAgICAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtdGFibGVfX2dyaWQtaXRlbS12YWx1ZScgfSwgW2NvbC52YWx1ZV0pXG4gICAgICAgICAgICAgICAgXSlcbiAgICAgICAgICAgICAgKVxuXG4gICAgICAgICAgICAgIGlmIChoYXNTZWxlY3Rpb25Nb2RlLnZhbHVlKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc2xvdCA9IHNsb3RzWydib2R5LXNlbGVjdGlvbiddXG4gICAgICAgICAgICAgICAgY29uc3QgY29udGVudCA9XG4gICAgICAgICAgICAgICAgICBzbG90ICE9PSB2b2lkIDBcbiAgICAgICAgICAgICAgICAgICAgPyBzbG90KHNjb3BlKVxuICAgICAgICAgICAgICAgICAgICA6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGgoUUNoZWNrYm94LCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGVsVmFsdWU6IHNjb3BlLnNlbGVjdGVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogcHJvcHMuY29sb3IsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGRhcms6IGlzRGFyaygpLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZTogcHJvcHMuZGVuc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICdhcmlhLWxhYmVsJzogJHEubGFuZy50YWJsZS5zZWxlY3RSb3csXG4gICAgICAgICAgICAgICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogKGFkZGluZywgZXZ0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdXBkYXRlU2VsZWN0aW9uKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgW3Njb3BlLmtleV0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBbc2NvcGUucm93XSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFkZGluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV2dFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICBdXG5cbiAgICAgICAgICAgICAgICBjaGlsZC51bnNoaWZ0KFxuICAgICAgICAgICAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtdGFibGVfX2dyaWQtaXRlbS1yb3cnIH0sIGNvbnRlbnQpLFxuICAgICAgICAgICAgICAgICAgaChRU2VwYXJhdG9yLCB7IGRhcms6IGlzRGFyaygpIH0pXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAgICAgICAgICBjbGFzczogW1xuICAgICAgICAgICAgICAgICAgJ3EtdGFibGVfX2dyaWQtaXRlbS1jYXJkJyArIGNhcmREZWZhdWx0Q2xhc3MudmFsdWUsXG4gICAgICAgICAgICAgICAgICBwcm9wcy5jYXJkQ2xhc3NcbiAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIHN0eWxlOiBwcm9wcy5jYXJkU3R5bGVcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmIChwcm9wcy5jYXJkU3R5bGVGbiAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgZGF0YS5zdHlsZSA9IFtkYXRhLnN0eWxlLCBwcm9wcy5jYXJkU3R5bGVGbihzY29wZS5yb3cpXVxuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgaWYgKHByb3BzLmNhcmRDbGFzc0ZuICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjbHMgPSBwcm9wcy5jYXJkQ2xhc3NGbihzY29wZS5yb3cpXG4gICAgICAgICAgICAgICAgaWYgKGNscykge1xuICAgICAgICAgICAgICAgICAgZGF0YS5jbGFzc1swXSArPSBgICR7Y2xzfWBcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgcHJvcHMub25Sb3dDbGljayAhPT0gdm9pZCAwIHx8XG4gICAgICAgICAgICAgICAgcHJvcHMub25Sb3dEYmxjbGljayAhPT0gdm9pZCAwIHx8XG4gICAgICAgICAgICAgICAgcHJvcHMub25Sb3dDb250ZXh0bWVudSAhPT0gdm9pZCAwXG4gICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIGRhdGEuY2xhc3NbMF0gKz0gJyBjdXJzb3ItcG9pbnRlcidcblxuICAgICAgICAgICAgICAgIGlmIChwcm9wcy5vblJvd0NsaWNrICE9PSB2b2lkIDApIHtcbiAgICAgICAgICAgICAgICAgIGRhdGEub25DbGljayA9IGV2dCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGVtaXQoJ3Jvd0NsaWNrJywgZXZ0LCBzY29wZS5yb3csIHNjb3BlLnBhZ2VJbmRleClcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocHJvcHMub25Sb3dEYmxjbGljayAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICAgICAgICBkYXRhLm9uRGJsY2xpY2sgPSBldnQgPT4ge1xuICAgICAgICAgICAgICAgICAgICBlbWl0KCdyb3dEYmxjbGljaycsIGV2dCwgc2NvcGUucm93LCBzY29wZS5wYWdlSW5kZXgpXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHByb3BzLm9uUm93Q29udGV4dG1lbnUgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICAgICAgZGF0YS5vbkNvbnRleHRtZW51ID0gZXZ0ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgZW1pdCgncm93Q29udGV4dG1lbnUnLCBldnQsIHNjb3BlLnJvdywgc2NvcGUucGFnZUluZGV4KVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHJldHVybiBoKFxuICAgICAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAgICAgICAncS10YWJsZV9fZ3JpZC1pdGVtIGNvbC14cy0xMiBjb2wtc20tNiBjb2wtbWQtNCBjb2wtbGctMycgK1xuICAgICAgICAgICAgICAgICAgICAoc2NvcGUuc2VsZWN0ZWQgPyAnIHEtdGFibGVfX2dyaWQtaXRlbS0tc2VsZWN0ZWQnIDogJycpXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBbaCgnZGl2JywgZGF0YSwgY2hpbGQpXVxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICB9XG5cbiAgICAgIHJldHVybiBoKFxuICAgICAgICAnZGl2JyxcbiAgICAgICAge1xuICAgICAgICAgIGNsYXNzOiBbJ3EtdGFibGVfX2dyaWQtY29udGVudCByb3cnLCBwcm9wcy5jYXJkQ29udGFpbmVyQ2xhc3NdLFxuICAgICAgICAgIHN0eWxlOiBwcm9wcy5jYXJkQ29udGFpbmVyU3R5bGVcbiAgICAgICAgfSxcbiAgICAgICAgY29tcHV0ZWRSb3dzLnZhbHVlLmZsYXRNYXAoKHJvdywgcGFnZUluZGV4KSA9PlxuICAgICAgICAgIGl0ZW0oXG4gICAgICAgICAgICBnZXRCb2R5U2NvcGUoe1xuICAgICAgICAgICAgICBrZXk6IGdldFJvd0tleS52YWx1ZShyb3cpLFxuICAgICAgICAgICAgICByb3csXG4gICAgICAgICAgICAgIHBhZ2VJbmRleFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICApXG4gICAgICAgIClcbiAgICAgIClcbiAgICB9XG5cbiAgICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHMgYW5kIG5lZWRlZCBjb21wdXRlZCBwcm9wc1xuICAgIE9iamVjdC5hc3NpZ24odm0ucHJveHksIHtcbiAgICAgIHJlcXVlc3RTZXJ2ZXJJbnRlcmFjdGlvbixcbiAgICAgIHNldFBhZ2luYXRpb24sXG4gICAgICBmaXJzdFBhZ2UsXG4gICAgICBwcmV2UGFnZSxcbiAgICAgIG5leHRQYWdlLFxuICAgICAgbGFzdFBhZ2UsXG4gICAgICBpc1Jvd1NlbGVjdGVkLFxuICAgICAgY2xlYXJTZWxlY3Rpb24sXG4gICAgICBpc1Jvd0V4cGFuZGVkLFxuICAgICAgc2V0RXhwYW5kZWQsXG4gICAgICBzb3J0LFxuICAgICAgcmVzZXRWaXJ0dWFsU2Nyb2xsLFxuICAgICAgc2Nyb2xsVG8sXG4gICAgICBnZXRDZWxsVmFsdWU6IChjb2xOYW1lLCByb3cpID0+IHtcbiAgICAgICAgY29uc3QgY29sID0gY29tcHV0ZWRDb2xzTWFwLnZhbHVlW2NvbE5hbWVdXG4gICAgICAgIGlmIChjb2wgIT09IHZvaWQgMCkge1xuICAgICAgICAgIHJldHVybiBnZXRDZWxsVmFsdWUoY29sLCByb3cpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KVxuXG4gICAgaW5qZWN0TXVsdGlwbGVQcm9wcyh2bS5wcm94eSwge1xuICAgICAgZmlsdGVyZWRTb3J0ZWRSb3dzOiAoKSA9PiBmaWx0ZXJlZFNvcnRlZFJvd3MudmFsdWUsXG4gICAgICBjb21wdXRlZFJvd3M6ICgpID0+IGNvbXB1dGVkUm93cy52YWx1ZSxcbiAgICAgIGNvbXB1dGVkUm93c051bWJlcjogKCkgPT4gY29tcHV0ZWRSb3dzTnVtYmVyLnZhbHVlXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtnZXRUb3BEaXYoKV1cbiAgICAgIGNvbnN0IGRhdGEgPSB7IHJlZjogcm9vdFJlZiwgY2xhc3M6IHJvb3RDb250YWluZXJDbGFzcy52YWx1ZSB9XG5cbiAgICAgIGlmIChwcm9wcy5ncmlkKSB7XG4gICAgICAgIGNoaWxkLnB1c2goZ2V0R3JpZEhlYWRlcigpKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgT2JqZWN0LmFzc2lnbihkYXRhLCB7XG4gICAgICAgICAgY2xhc3M6IFtkYXRhLmNsYXNzLCBwcm9wcy5jYXJkQ2xhc3NdLFxuICAgICAgICAgIHN0eWxlOiBwcm9wcy5jYXJkU3R5bGVcbiAgICAgICAgfSlcbiAgICAgIH1cblxuICAgICAgY2hpbGQucHVzaChnZXRCb2R5KCksIGdldEJvdHRvbURpdigpKVxuXG4gICAgICBpZiAocHJvcHMubG9hZGluZyAmJiBzbG90cy5sb2FkaW5nICE9PSB2b2lkIDApIHtcbiAgICAgICAgY2hpbGQucHVzaChzbG90cy5sb2FkaW5nKCkpXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCBkYXRhLCBjaGlsZClcbiAgICB9XG4gIH1cbn0pXG4iXSwibmFtZXMiOlsid2lkdGgiLCJnZXRDZWxsVmFsdWUiXSwibWFwcGluZ3MiOiI7OztBQVNBLE1BQUEsTUFBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sT0FBTztBQUFBLElBQ0wsT0FBTztBQUFBLElBQ1AsU0FBUztBQUFBLElBQ1QsV0FBVztBQUFBLEVBQ2Y7QUFBQSxFQUVFLE9BQU8sQ0FBQyxPQUFPO0FBQUEsRUFFZixNQUFNLE9BQU8sRUFBRSxPQUFPLEtBQUksR0FBSTtBQUM1QixVQUFNLEtBQUssbUJBQWtCO0FBQzdCLFVBQU0sS0FBSyxVQUFTO0FBRXBCLFVBQU0sVUFBVSxTQUFPO0FBQ3JCLFdBQUssU0FBUyxHQUFHO0FBQUEsSUFDbkI7QUFFQSxVQUFNLFVBQVUsQ0FBQyxLQUFLLFFBQVE7QUFDNUIsVUFBSSxJQUFJLFFBQVEsV0FBVyxJQUFJLFFBQVEsS0FBSztBQUMxQyxjQUFNLE1BQU0sS0FBSyxHQUFHO0FBQ3BCLGdCQUFRLEdBQUc7QUFDWCxZQUFJLGVBQWM7QUFBQSxNQUNwQjtBQUFBLElBQ0Y7QUFFQSxXQUFPLE1BQU07QUFDWCxVQUFJLE1BQU0sVUFBVSxRQUFRO0FBQzFCLGVBQU87QUFBQSxVQUNMO0FBQUEsVUFDQTtBQUFBLFlBQ0UsT0FBTyxNQUFNLFlBQVksNEJBQTRCO0FBQUEsWUFDckQ7QUFBQSxVQUNaO0FBQUEsVUFDVSxNQUFNLE1BQU0sT0FBTztBQUFBLFFBQzdCO0FBQUEsTUFDTTtBQUVBLFVBQUksS0FBSztBQUNULFlBQU0sT0FBTyxNQUFNLFlBQVksU0FBUyxNQUFNLFVBQVUsR0FBRyxNQUFNO0FBRWpFLFVBQUksU0FBUyxNQUFNO0FBQ2pCLGNBQU0sTUFBTSxNQUFNLFFBQVEsSUFBSTtBQUM5QixZQUFJLFFBQVEsT0FBUTtBQUFBLE1BQ3RCLE9BQU87QUFDTCxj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QyxLQUFLLGNBQy9CO0FBQUEsWUFDRSxhQUFhO0FBQUEsY0FDWCxLQUFLLFVBQVUsTUFBTSxHQUFHO0FBQUEsY0FDeEI7QUFBQSxjQUNBO0FBQUEsWUFDZCxDQUFhO0FBQUEsVUFDYjtBQUFBLFFBQ0E7QUFBQSxNQUNBO0FBQUEsSUFDSTtBQUdBLFdBQU8sT0FBTyxHQUFHLE9BQU87QUFBQSxNQUN0QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsY0FBYyxDQUFDLFNBQVMsUUFBUTtBQUM5QixjQUFNLE1BQU0sZ0JBQWdCLE1BQU0sT0FBTztBQUN6QyxZQUFJLFFBQVEsUUFBUTtBQUNsQixpQkFBTyxhQUFhLEtBQUssR0FBRztBQUFBLFFBQzlCO0FBQUEsTUFDRjtBQUFBLElBQ04sQ0FBSztBQUVELHdCQUFvQixHQUFHLE9BQU87QUFBQSxNQUM1QixvQkFBb0IsTUFBTSxtQkFBbUI7QUFBQSxNQUM3QyxjQUFjLE1BQU0sYUFBYTtBQUFBLE1BQ2pDLG9CQUFvQixNQUFNLG1CQUFtQjtBQUFBLElBQ25ELENBQUs7QUFFRCxXQUFPLE1BQU07QUFDWCxZQUFNLFFBQVEsQ0FBQyxVQUFTLENBQUU7QUFDMUIsWUFBTSxPQUFPLEVBQUUsS0FBSyxTQUFTLE9BQU8sbUJBQW1CLE1BQUs7QUFFNUQsVUFBSSxNQUFNLE1BQU07QUFDZCxjQUFNLEtBQUssY0FBYSxDQUFFO0FBQUEsTUFDNUIsT0FBTztBQUNMLGVBQU8sT0FBTyxNQUFNO0FBQUEsVUFDbEIsT0FBTyxDQUFDLEtBQUssT0FBTyxNQUFNLFNBQVM7QUFBQSxVQUNuQyxPQUFPLE1BQU07QUFBQSxRQUN2QixDQUFTO0FBQUEsTUFDSDtBQUVBLFlBQU0sS0FBSyxRQUFPLEdBQUksYUFBWSxDQUFFO0FBRXBDLFVBQUksTUFBTSxXQUFXLE1BQU0sWUFBWSxRQUFRO0FBQzdDLGNBQU0sS0FBSyxNQUFNLFFBQU8sQ0FBRTtBQUFBLE1BQzVCO0FBRUEsYUFBTyxFQUFFLE9BQU8sTUFBTSxLQUFLO0FBQUEsSUFDN0I7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLCJ4X2dvb2dsZV9pZ25vcmVMaXN0IjpbMCwxLDIsMyw0LDUsNiw3LDgsOSwxMCwxMSwxMiwxMywxNF19
