import { bF as Platform, v as getCurrentInstance, s as shallowRef, B as addEvt, aJ as prevent, ap as nextTick, j as isKeyCode, w as watch, a2 as onMounted, D as onBeforeUnmount, x as cleanEvt, r as ref, b as computed, bv as listenOpts, bl as client, bG as removeDetachedFullscreenListener, bH as addDetachedFullscreenListener, A as position, c as createComponent, h, F as hSlot, bp as useRouterLinkProps, H as useDarkProps, bI as useRouterLink, R as inject, K as useDark, n as useQuasar, ae as stopAndPrevent, bJ as hUniqueSlot, J as listKey, o as useTimeout, bK as portalProxyList, bL as clickIsInDetachedFullscreen, u as useModelToggleEmits, k as useTransitionProps, l as useModelToggleProps, p as useTransitionEnd, q as useModelToggle, t as usePortal, bM as usePortalRefocus, g as getPortalProxy, aP as getParentProxy, bN as addFocusout, y as useTick, bO as removeFocusout, z as removeEscapeKey, bP as closePortalMenus, T as Transition, C as useTransition, au as addFocusFn, bQ as childHasFocus, bR as focusIsInDetachedFullscreen, G as addEscapeKey } from "./index-CJavRn58.js";
function clearSelection() {
  if (window.getSelection !== void 0) {
    const selection = window.getSelection();
    if (selection.empty !== void 0) {
      selection.empty();
    } else if (selection.removeAllRanges !== void 0) {
      selection.removeAllRanges();
      if (!Platform.is.mobile) {
        selection.addRange(document.createRange());
      }
    }
  } else if (document.selection !== void 0) {
    document.selection.empty();
  }
}
const useAnchorStaticProps = {
  /* SSR/SSG does not know about Element */
  target: {
    type: [Boolean, String, Element],
    default: true
  },
  noParentEvent: Boolean
};
const useAnchorProps = {
  ...useAnchorStaticProps,
  contextMenu: Boolean
};
const expandableRoles = {
  application: true,
  button: true,
  checkbox: true,
  columnheader: true,
  combobox: true,
  gridcell: true,
  link: true,
  listbox: true,
  menuitem: true,
  menuitemcheckbox: true,
  menuitemradio: true,
  row: true,
  rowheader: true,
  switch: true,
  tab: true,
  treeitem: true
};
const expandableInputTypes = {
  button: true,
  image: true,
  reset: true,
  submit: true
};
const popupRoles = {
  dialog: true,
  grid: true,
  listbox: true,
  menu: true,
  tree: true
};
function isExpandableControl(el) {
  const role = el.getAttribute("role")?.trim();
  if (role) {
    return Object.hasOwn(expandableRoles, role.split(/\s+/)[0]);
  }
  const tag = el.tagName;
  return tag === "BUTTON" || tag === "A" && el.hasAttribute("href") || tag === "INPUT" && Object.hasOwn(expandableInputTypes, el.type);
}
function useAnchor({
  showing,
  avoidEmit,
  // required for QPopupProxy (true)
  configureAnchorEl,
  // optional
  getPopupRole
  // optional; opts into wiring the anchor's popup ARIA (QMenu)
}) {
  const { props, proxy, emit } = getCurrentInstance();
  const anchorEl = shallowRef(null);
  let ariaEl = null, ownsExpanded = false, ownsHaspopup = false;
  let touchTimer = null;
  let touchHoldOwned = false;
  let pendingSelector = false;
  const pendingEvents = {
    check(evt) {
      const el = evt.target.closest(props.target);
      if (el !== null) setLateAnchorEl(el);
    }
  };
  function startPendingSelector() {
    pendingSelector = true;
    addEvt(pendingEvents, "pending", [
      [document, "pointerover", "check", "passiveCapture"],
      [document, "focusin", "check", "passiveCapture"]
    ]);
  }
  function stopPendingSelector() {
    if (!pendingSelector) return;
    pendingSelector = false;
    cleanEvt(pendingEvents, "pending");
  }
  function setLateAnchorEl(el) {
    stopPendingSelector();
    anchorEl.value = el;
    configureAnchorEl();
    configureAnchorAria();
  }
  function queryPendingSelector() {
    if (!pendingSelector) return false;
    const el = document.querySelector(props.target);
    if (el === null) return false;
    setLateAnchorEl(el);
    return true;
  }
  function canShow(evt) {
    if (anchorEl.value === null && !queryPendingSelector()) return false;
    return evt === void 0 || evt.touches === void 0 || evt.touches.length <= 1;
  }
  const anchorEvents = {};
  if (configureAnchorEl === void 0) {
    Object.assign(anchorEvents, {
      hide(evt) {
        if (evt?.pointerType === "touch") return;
        touchHoldOwned = false;
        proxy.hide(evt);
      },
      toggle(evt) {
        proxy.toggle(evt);
        evt.qAnchorHandled = true;
      },
      toggleKey(evt) {
        if (isKeyCode(evt, 13)) anchorEvents.toggle(evt);
      },
      contextClick(evt) {
        if (touchHoldOwned) {
          touchHoldOwned = false;
          prevent(evt);
          return;
        }
        proxy.hide(evt);
        prevent(evt);
        nextTick(() => {
          proxy.show(evt);
          evt.qAnchorHandled = true;
        });
      },
      touchHold(evt) {
        anchorEvents.touchHoldCleanup(evt);
        if (!canShow(evt)) return;
        touchHoldOwned = true;
        proxy.hide(evt);
        anchorEl.value.classList.add("non-selectable");
        const target = evt.target;
        addEvt(anchorEvents, "anchor", [
          [target, "touchmove", "touchHoldCleanup", "passive"],
          [target, "touchend", "touchHoldCleanup", "passive"],
          [target, "touchcancel", "touchHoldCleanup", "passive"]
        ]);
        touchTimer = setTimeout(() => {
          touchTimer = null;
          proxy.show(evt);
          evt.qAnchorHandled = true;
        }, 300);
      },
      touchHoldCleanup(evt) {
        anchorEl.value.classList.remove("non-selectable");
        if (touchTimer !== null) {
          clearTimeout(touchTimer);
          touchTimer = null;
          touchHoldOwned = false;
        }
        if (showing.value && evt !== void 0) {
          clearSelection();
        }
      }
    });
    watch(showing, (val) => {
      if (!val) touchHoldOwned = false;
    });
    configureAnchorEl = function configureAnchorElFn(context = props.contextMenu) {
      if (props.noParentEvent || anchorEl.value === null) return;
      const evts = context ? [
        [anchorEl.value, "touchstart", "touchHold", "passive"],
        [anchorEl.value, "pointerdown", "hide", "passive"],
        [anchorEl.value, "contextmenu", "contextClick", "notPassive"]
      ] : [
        [anchorEl.value, "click", "toggle", "passive"],
        [anchorEl.value, "keyup", "toggleKey", "passive"]
      ];
      if (!context && props.hover === true) {
        evts.push(
          [anchorEl.value, "pointerenter", "hoverShow", "passive"],
          [anchorEl.value, "pointerleave", "hoverHide", "passive"]
        );
      }
      addEvt(anchorEvents, "anchor", evts);
    };
  }
  function unconfigureAnchorEl() {
    cleanEvt(anchorEvents, "anchor");
  }
  function configureAnchorAria() {
    if (getPopupRole === void 0 || anchorEl.value === null || // a context menu opens on right click / long tap, so its anchor is
    // not a control that the user can expand and collapse
    props.contextMenu) {
      return;
    }
    const el = anchorEl.value;
    if (!isExpandableControl(el)) return;
    ownsExpanded = !el.hasAttribute("aria-expanded");
    ownsHaspopup = !el.hasAttribute("aria-haspopup");
    if (ownsExpanded || ownsHaspopup) {
      ariaEl = el;
      updateAnchorAria();
    }
  }
  function updateAnchorAria() {
    if (ariaEl === null) return;
    if (ownsExpanded) {
      ariaEl.setAttribute("aria-expanded", showing.value ? "true" : "false");
    }
    if (ownsHaspopup) {
      const role = getPopupRole();
      if (Object.hasOwn(popupRoles, role)) {
        ariaEl.setAttribute("aria-haspopup", role);
      } else {
        ariaEl.removeAttribute("aria-haspopup");
      }
    }
  }
  function unconfigureAnchorAria() {
    if (ariaEl === null) return;
    if (ownsExpanded) ariaEl.removeAttribute("aria-expanded");
    if (ownsHaspopup) ariaEl.removeAttribute("aria-haspopup");
    ariaEl = null;
    ownsExpanded = false;
    ownsHaspopup = false;
  }
  function setAnchorEl(el) {
    anchorEl.value = el;
    while (anchorEl.value.classList.contains("q-anchor--skip")) {
      anchorEl.value = anchorEl.value.parentNode;
    }
    configureAnchorEl();
  }
  function pickAnchorEl() {
    stopPendingSelector();
    if (props.target === false || props.target === "" || proxy.$el.parentNode === null) {
      anchorEl.value = null;
    } else if (props.target === true) {
      setAnchorEl(proxy.$el.parentNode);
    } else {
      let el = props.target, validSelector = false;
      if (typeof props.target === "string") {
        try {
          el = document.querySelector(props.target);
          validSelector = true;
        } catch {
          el = void 0;
        }
      }
      if (el !== void 0 && el !== null) {
        anchorEl.value = el.$el || el;
        configureAnchorEl();
      } else {
        anchorEl.value = null;
        if (validSelector) {
          startPendingSelector();
          console.warn(
            `Anchor: target "${props.target}" not found; it gets picked once a matching element is interacted with or the component is shown`
          );
        } else {
          console.error(`Anchor: target "${props.target}" not found`);
        }
      }
    }
    configureAnchorAria();
  }
  watch(
    () => props.contextMenu,
    (val) => {
      if (anchorEl.value !== null) {
        unconfigureAnchorEl();
        configureAnchorEl(val);
        unconfigureAnchorAria();
        configureAnchorAria();
      }
    }
  );
  watch(
    () => props.hover,
    () => {
      if (anchorEl.value !== null) {
        unconfigureAnchorEl();
        configureAnchorEl();
      }
    }
  );
  watch(
    () => props.target,
    () => {
      if (anchorEl.value !== null) {
        unconfigureAnchorEl();
        unconfigureAnchorAria();
      }
      pickAnchorEl();
    }
  );
  watch(
    () => props.noParentEvent,
    (val) => {
      if (anchorEl.value !== null) {
        if (val) {
          unconfigureAnchorEl();
        } else {
          configureAnchorEl();
        }
      }
    }
  );
  if (getPopupRole !== void 0) {
    watch(showing, updateAnchorAria);
  }
  watch(
    () => props.modelValue,
    (val) => {
      if (val === true && anchorEl.value === null) queryPendingSelector();
    }
  );
  onMounted(() => {
    pickAnchorEl();
    if (!avoidEmit && props.modelValue && anchorEl.value === null) {
      emit("update:modelValue", false);
    }
  });
  onBeforeUnmount(() => {
    if (touchTimer !== null) clearTimeout(touchTimer);
    stopPendingSelector();
    unconfigureAnchorEl();
    unconfigureAnchorAria();
  });
  return {
    anchorEl,
    canShow,
    anchorEvents
  };
}
const partsFirst = ["top", "center", "bottom"], partsSecond = ["left", "middle", "right", "start", "end"];
const cssAnchorSupport = typeof CSS !== "undefined" && navigator.userAgentData?.brands?.some(
  (entry) => entry.brand === "Chromium"
) === true && CSS.supports("position-anchor: --q") && CSS.supports("justify-self: anchor-center");
function validatePosition(pos) {
  const parts = pos.split(" ");
  if (parts.length !== 2) return false;
  if (!partsFirst.includes(parts[0])) {
    console.error(
      "Anchor/Self position must start with one of top/center/bottom"
    );
    return false;
  }
  if (!partsSecond.includes(parts[1])) {
    console.error(
      "Anchor/Self position must end with one of left/middle/right/start/end"
    );
    return false;
  }
  return true;
}
function validateOffset(val) {
  if (!val) return true;
  if (val.length !== 2) return false;
  if (typeof val[0] !== "number" || typeof val[1] !== "number") {
    return false;
  }
  return true;
}
const horizontalPos = {
  "start#ltr": "left",
  "start#rtl": "right",
  "end#ltr": "right",
  "end#rtl": "left"
};
["left", "middle", "right"].forEach((pos) => {
  horizontalPos[`${pos}#ltr`] = pos;
  horizontalPos[`${pos}#rtl`] = pos;
});
const positionCache = /* @__PURE__ */ new Map();
function parsePosition(pos, rtl) {
  const key = `${pos}#${rtl ? "rtl" : "ltr"}`;
  let res = positionCache.get(key);
  if (res === void 0) {
    const parts = pos.split(" ");
    res = {
      vertical: parts[0],
      horizontal: horizontalPos[`${parts[1]}#${rtl ? "rtl" : "ltr"}`]
    };
    positionCache.set(key, res);
  }
  return res;
}
function applyBoundary({
  el,
  anchorEl,
  anchorOrigin,
  selfOrigin,
  offset,
  cover,
  maxHeight,
  maxWidth
}) {
  el.style.maxHeight = maxHeight || "";
  el.style.maxWidth = maxWidth || "";
  el.style.visibility = "";
  const { offsetWidth: width, offsetHeight: height } = el;
  const bound = getComputedStyle(el);
  const rect = anchorEl.getBoundingClientRect();
  const [ox, oy] = offset !== void 0 && cover !== true ? offset : [0, 0];
  const A = {
    top: rect.top - oy,
    bottom: rect.bottom + oy,
    center: rect.top + (rect.bottom - rect.top) / 2,
    left: rect.left - ox,
    right: rect.right + ox,
    middle: rect.left + (rect.right - rect.left) / 2
  };
  const { clientWidth: VW, clientHeight: VH } = document.documentElement;
  const res = {
    anchorOrigin,
    selfOrigin,
    maxHeight: null,
    maxWidth: null
  };
  let av = anchorOrigin.vertical, sv = selfOrigin.vertical, ah = anchorOrigin.horizontal, sh = selfOrigin.horizontal, changed = false;
  if (sv !== "center") {
    const top = A[av] - (sv === "bottom" ? height : 0);
    if (top < 0 || top + height > VH) {
      changed = true;
      const [avBelow, avAbove] = av === "center" ? ["center", "center"] : av === sv ? ["top", "bottom"] : ["bottom", "top"];
      const spaceBelow = VH - Math.max(0, A[avBelow]);
      const spaceAbove = Math.min(VH, A[avAbove]);
      let space;
      if (sv === "top" ? spaceBelow >= spaceAbove : spaceBelow > spaceAbove) {
        av = avBelow;
        sv = "top";
        space = spaceBelow;
      } else {
        av = avAbove;
        sv = "bottom";
        space = spaceAbove;
      }
      res.maxHeight = bound.maxHeight === "none" ? `${space}px` : `min(${space}px, ${bound.maxHeight})`;
    }
  }
  if (sh !== "middle") {
    const left = A[ah] - (sh === "right" ? width : 0);
    if (left < 0 || left + width > VW) {
      changed = true;
      const [ahRight, ahLeft] = ah === "middle" ? ["middle", "middle"] : ah === sh ? ["left", "right"] : ["right", "left"];
      const spaceRight = VW - Math.max(0, A[ahRight]);
      const spaceLeft = Math.min(VW, A[ahLeft]);
      let space;
      if (sh === "left" ? spaceRight >= spaceLeft : spaceRight > spaceLeft) {
        ah = ahRight;
        sh = "left";
        space = spaceRight;
      } else {
        ah = ahLeft;
        sh = "right";
        space = spaceLeft;
      }
      res.maxWidth = bound.maxWidth === "none" ? `${space}px` : `min(${space}px, ${bound.maxWidth})`;
    }
  }
  if (changed) {
    res.anchorOrigin = { vertical: av, horizontal: ah };
    res.selfOrigin = { vertical: sv, horizontal: sh };
  }
  if (res.maxHeight !== null) el.style.maxHeight = res.maxHeight;
  if (res.maxWidth !== null) el.style.maxWidth = res.maxWidth;
  return res;
}
function pointOffset(self, offset) {
  return self === "bottom" || self === "right" ? -offset : offset;
}
function applyPointBoundary({
  el,
  anchorEl,
  point,
  selfOrigin,
  offset
}) {
  const { offsetWidth: width, offsetHeight: height } = el;
  const rect = anchorEl.getBoundingClientRect();
  const { clientWidth: VW, clientHeight: VH } = document.documentElement;
  const [ox = 0, oy = 0] = offset ?? [];
  let { vertical, horizontal } = selfOrigin;
  const res = { top: point.top, left: point.left };
  let changed = false;
  const lineY = rect.top + point.top + pointOffset(vertical, oy);
  if (vertical === "center") {
    const top = lineY - height / 2;
    const shift = Math.max(0, Math.min(top, VH - height)) - top;
    if (shift !== 0) {
      res.top += shift;
      changed = true;
    }
  } else if (vertical === "top" && lineY + height > VH) {
    vertical = "bottom";
    changed = true;
  } else if (vertical === "bottom" && lineY - height < 0) {
    vertical = "top";
    changed = true;
  }
  const lineX = rect.left + point.left + pointOffset(horizontal, ox);
  if (horizontal === "middle") {
    const left = lineX - width / 2;
    const shift = Math.max(0, Math.min(left, VW - width)) - left;
    if (shift !== 0) {
      res.left += shift;
      changed = true;
    }
  } else if (horizontal === "left" && lineX + width > VW) {
    horizontal = "right";
    changed = true;
  } else if (horizontal === "right" && lineX - width < 0) {
    horizontal = "left";
    changed = true;
  }
  return changed ? { selfOrigin: { vertical, horizontal }, point: res } : null;
}
function restoreScroll(el, scrollTop, scrollLeft) {
  if (el.scrollTop !== scrollTop) el.scrollTop = scrollTop;
  if (el.scrollLeft !== scrollLeft) el.scrollLeft = scrollLeft;
}
const anchorNames = /* @__PURE__ */ new Map();
let anchorUid = 0;
function setAnchorName(el) {
  let entry = anchorNames.get(el);
  if (entry === void 0) {
    entry = {
      name: `--q-pe-${++anchorUid}`,
      count: 0,
      prev: el.style.getPropertyValue("anchor-name")
    };
    anchorNames.set(el, entry);
    el.style.setProperty("anchor-name", entry.name);
  }
  entry.count++;
  return entry.name;
}
function removeAnchorName(el) {
  const entry = anchorNames.get(el);
  if (entry === void 0) return;
  entry.count--;
  if (entry.count === 0) {
    anchorNames.delete(el);
    if (entry.prev === "") {
      el.style.removeProperty("anchor-name");
    } else {
      el.style.setProperty("anchor-name", entry.prev);
    }
  }
}
const anchorLine = {
  top: "top",
  center: "center",
  bottom: "bottom",
  left: "left",
  middle: "center",
  right: "right"
};
function calcExpr(line, delta) {
  return delta === 0 ? `anchor(${line})` : `calc(anchor(${line}) ${delta > 0 ? "+" : "-"} ${Math.abs(delta)}px)`;
}
function applyAxis(style, { line, self, offset, start, end, alignProp }) {
  if (self === "center" || self === "middle") {
    if (line === "center" || line === "middle") {
      style[start] = "0px";
      style[end] = "0px";
      style[alignProp] = "anchor-center";
      return false;
    }
    style[start] = calcExpr(anchorLine[line], 0);
    return true;
  }
  const growsFromStart = self === "top" || self === "left";
  const edgeDelta = line === "center" || line === "middle" ? 0 : (
    // the line sits on the axis-start side of the anchor when it
    // matches the axis-start keyword; outwards means towards the
    // axis start there and towards the axis end on the other side
    (line === "top" || line === "left" ? -1 : 1) * offset
  );
  if (growsFromStart) {
    style[start] = calcExpr(anchorLine[line], edgeDelta);
  } else {
    style[end] = calcExpr(anchorLine[line], -edgeDelta);
  }
  return false;
}
function getPositionStyle({
  anchorName,
  anchorOrigin,
  selfOrigin,
  offset,
  point,
  fit,
  cover,
  maxHeight,
  maxWidth
}) {
  const style = {
    positionAnchor: anchorName,
    top: null,
    right: null,
    bottom: null,
    left: null,
    translate: null,
    alignSelf: null,
    justifySelf: null,
    minWidth: null,
    minHeight: null,
    maxWidth: maxWidth || null,
    maxHeight: maxHeight || null
  };
  const ox = offset !== void 0 && !cover ? offset[0] : 0;
  const oy = offset !== void 0 && !cover ? offset[1] : 0;
  if (fit || cover) {
    style.minWidth = maxWidth !== null && maxWidth !== void 0 ? `min(anchor-size(width), ${maxWidth})` : "anchor-size(width)";
    if (cover) {
      style.minHeight = maxHeight !== null && maxHeight !== void 0 ? `min(anchor-size(height), ${maxHeight})` : "anchor-size(height)";
    }
  }
  if (point !== void 0) {
    const top = point.top + pointOffset(selfOrigin.vertical, oy), left = point.left + pointOffset(selfOrigin.horizontal, ox);
    if (selfOrigin.vertical === "bottom") {
      style.bottom = calcExpr("top", -top);
    } else {
      style.top = calcExpr("top", top);
    }
    if (selfOrigin.horizontal === "right") {
      style.right = calcExpr("left", -left);
    } else {
      style.left = calcExpr("left", left);
    }
    if (selfOrigin.horizontal === "middle" || selfOrigin.vertical === "center") {
      style.translate = `${selfOrigin.horizontal === "middle" ? "-50%" : "0px"} ${selfOrigin.vertical === "center" ? "-50%" : "0px"}`;
    }
    return style;
  }
  const vTranslate = applyAxis(style, {
    line: anchorOrigin.vertical,
    self: selfOrigin.vertical,
    offset: oy,
    start: "top",
    end: "bottom",
    alignProp: "alignSelf"
  });
  const hTranslate = applyAxis(style, {
    line: anchorOrigin.horizontal,
    self: selfOrigin.horizontal,
    offset: ox,
    start: "left",
    end: "right",
    alignProp: "justifySelf"
  });
  if (vTranslate || hTranslate) {
    style.translate = `${hTranslate ? "-50%" : "0px"} ${vTranslate ? "-50%" : "0px"}`;
  }
  return style;
}
function useCssAnchorEngine(props, { anchorEl, innerRef, anchorOrigin, selfOrigin }) {
  let namedAnchorEl = null;
  const anchorName = ref("");
  const anchorPoint = ref(null);
  const pointBoundary = ref(null);
  const boundary = ref(null);
  const positioned = ref(false);
  const positionStyle = computed(() => {
    if (anchorName.value === "") return "";
    const b = anchorPoint.value === null ? boundary.value : null;
    const p = anchorPoint.value !== null ? pointBoundary.value : null;
    const style = getPositionStyle({
      anchorName: anchorName.value,
      anchorOrigin: b !== null ? b.anchorOrigin : anchorOrigin.value,
      selfOrigin: p !== null ? p.selfOrigin : b !== null ? b.selfOrigin : selfOrigin.value,
      offset: props.offset,
      point: p !== null ? p.point : anchorPoint.value ?? void 0,
      fit: props.fit,
      cover: props.cover,
      maxHeight: props.maxHeight,
      maxWidth: props.maxWidth
    });
    if (b !== null) {
      if (b.maxHeight !== null) style.maxHeight = b.maxHeight;
      if (b.maxWidth !== null) style.maxWidth = b.maxWidth;
    }
    if (!positioned.value) {
      style.visibility = "hidden";
    }
    return style;
  });
  const acquireAnchorName = () => {
    if (namedAnchorEl === anchorEl.value) return;
    releaseAnchor(false);
    namedAnchorEl = anchorEl.value;
    anchorName.value = setAnchorName(namedAnchorEl);
  };
  const updatePosition = () => {
    if (anchorEl.value === null) return;
    acquireAnchorName();
    const el = innerRef.value;
    if (el === null) return;
    if (anchorPoint.value === null) {
      const { scrollTop, scrollLeft } = el;
      boundary.value = applyBoundary({
        el,
        anchorEl: anchorEl.value,
        anchorOrigin: anchorOrigin.value,
        selfOrigin: selfOrigin.value,
        offset: props.offset,
        cover: props.cover,
        maxHeight: props.maxHeight,
        maxWidth: props.maxWidth
      });
      restoreScroll(el, scrollTop, scrollLeft);
    } else {
      el.style.visibility = "";
      pointBoundary.value = applyPointBoundary({
        el,
        anchorEl: anchorEl.value,
        point: anchorPoint.value,
        selfOrigin: selfOrigin.value,
        offset: props.offset
      });
    }
    positioned.value = true;
  };
  const releaseAnchor = (hidingInProgress) => {
    if (!hidingInProgress) {
      if (namedAnchorEl !== null) {
        removeAnchorName(namedAnchorEl);
        namedAnchorEl = null;
      }
      anchorName.value = "";
    }
  };
  return {
    positionStyle,
    updatePosition,
    handleTick: updatePosition,
    releaseAnchor,
    setAnchorPoint(point) {
      anchorPoint.value = point;
      pointBoundary.value = null;
    },
    handleShow() {
      anchorPoint.value = null;
      pointBoundary.value = null;
      boundary.value = null;
      positioned.value = false;
      if (anchorEl.value !== null) acquireAnchorName();
    }
  };
}
const scrollSubscribers = /* @__PURE__ */ new Set();
function onViewportMove(evt) {
  scrollSubscribers.forEach((fn) => {
    fn(evt);
  });
}
function changeGlobalListeners(fnProp) {
  document[fnProp]("scroll", onViewportMove, listenOpts.passiveCapture);
  if (client.is.ios) {
    window.visualViewport?.[fnProp](
      "scroll",
      onViewportMove,
      listenOpts.passive
    );
    window.visualViewport?.[fnProp](
      "resize",
      onViewportMove,
      listenOpts.passive
    );
  }
}
function addScrollTracking(fn) {
  if (scrollSubscribers.size === 0) {
    changeGlobalListeners("addEventListener");
  }
  scrollSubscribers.add(fn);
}
function removeScrollTracking(fn) {
  if (scrollSubscribers.delete(fn) && scrollSubscribers.size === 0) {
    changeGlobalListeners("removeEventListener");
  }
}
let vpLeft, vpTop;
function applyPosition({
  targetEl: el,
  anchorEl,
  anchorOrigin,
  selfOrigin,
  offset,
  point,
  fit,
  cover,
  maxHeight,
  maxWidth,
  capHeight,
  capWidth,
  centerShift = null
}) {
  if (client.is.ios) {
    const bodyStyle = document.body.style;
    const { offsetLeft: left = 0, offsetTop: top = 0 } = window.visualViewport ?? {};
    if (left !== vpLeft) {
      bodyStyle.setProperty("--q-pe-left", left + "px");
      vpLeft = left;
    }
    if (top !== vpTop) {
      bodyStyle.setProperty("--q-pe-top", top + "px");
      vpTop = top;
    }
  }
  const rect = anchorEl.getBoundingClientRect();
  const useOffset = offset !== void 0 && cover !== true;
  const ox = useOffset ? offset[0] : 0;
  const oy = useOffset ? offset[1] : 0;
  const style = {
    // is removed on this first positioning (q-position-engine CSS class)
    visibility: "visible",
    maxHeight: capHeight ?? maxHeight,
    maxWidth: capWidth ?? maxWidth,
    minWidth: null,
    minHeight: null
  };
  if (fit === true || cover === true) {
    style.minWidth = maxWidth ? `min(${rect.width}px, ${maxWidth})` : rect.width + "px";
    if (cover === true) {
      style.minHeight = maxHeight ? `min(${rect.height}px, ${maxHeight})` : rect.height + "px";
    }
  }
  Object.assign(el.style, style);
  const { offsetWidth: width, offsetHeight: height } = el;
  const { clientWidth: VW, clientHeight: VH } = document.documentElement;
  const shift = { top: 0, left: 0 };
  let lineY, lineX;
  if (point !== void 0) {
    lineY = rect.top + point.top + pointOffset(selfOrigin.vertical, oy);
    lineX = rect.left + point.left + pointOffset(selfOrigin.horizontal, ox);
  } else {
    const A = {
      top: rect.top - oy,
      bottom: rect.bottom + oy,
      center: rect.top + (rect.bottom - rect.top) / 2,
      left: rect.left - ox,
      right: rect.right + ox,
      middle: rect.left + (rect.right - rect.left) / 2
    };
    lineY = A[anchorOrigin.vertical];
    lineX = A[anchorOrigin.horizontal];
  }
  const pos = { top: "", bottom: "", left: "", right: "" };
  let tx = "0", ty = "0";
  if (selfOrigin.vertical === "center") {
    if (point === void 0 && anchorOrigin.vertical === "center") {
      const top = lineY - height / 2;
      shift.top = centerShift !== null ? centerShift.top : Math.max(0, Math.min(top, VH - height)) - top;
    }
    pos.top = lineY + shift.top + "px";
    ty = "-50%";
  } else if (selfOrigin.vertical === "bottom") {
    pos.bottom = VH - lineY + "px";
  } else {
    pos.top = lineY + "px";
  }
  if (selfOrigin.horizontal === "middle") {
    if (point === void 0 && anchorOrigin.horizontal === "middle") {
      const left = lineX - width / 2;
      shift.left = centerShift !== null ? centerShift.left : Math.max(0, Math.min(left, VW - width)) - left;
    }
    pos.left = lineX + shift.left + "px";
    tx = "-50%";
  } else if (selfOrigin.horizontal === "right") {
    pos.right = VW - lineX + "px";
  } else {
    pos.left = lineX + "px";
  }
  pos.translate = tx === "0" && ty === "0" ? "" : `${tx} ${ty}`;
  Object.assign(el.style, pos);
  return shift;
}
function trackAnchorMotion(getAnchorEl, onMove, duration) {
  const stopTime = performance.now() + Number(duration);
  let el = getAnchorEl();
  let prevRect = el === null ? null : el.getBoundingClientRect();
  let rafId = requestAnimationFrame(function step() {
    rafId = null;
    el = getAnchorEl();
    if (el === null || !el.isConnected) return;
    const rect = el.getBoundingClientRect();
    if (prevRect !== null && (rect.top !== prevRect.top || rect.left !== prevRect.left || rect.width !== prevRect.width || rect.height !== prevRect.height)) {
      onMove();
    }
    prevRect = rect;
    if (performance.now() < stopTime) {
      rafId = requestAnimationFrame(step);
    }
  });
  return () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}
function useFallbackEngine(props, { anchorEl, innerRef, showing, anchorOrigin, selfOrigin, trackContent }) {
  let observer, stopAnchorTracking, anchorPoint = null, pointBoundary = null, boundary = null, centerShift = null, retries = 0;
  const track = () => {
    if (innerRef.value === null || anchorEl.value === null) return;
    const b = anchorPoint === null ? boundary : null;
    const p = anchorPoint !== null ? pointBoundary : null;
    centerShift = applyPosition({
      targetEl: innerRef.value,
      anchorEl: anchorEl.value,
      anchorOrigin: b !== null ? b.anchorOrigin : anchorOrigin.value,
      selfOrigin: p !== null ? p.selfOrigin : b !== null ? b.selfOrigin : selfOrigin.value,
      offset: props.offset,
      point: p !== null ? p.point : anchorPoint ?? void 0,
      fit: props.fit,
      cover: props.cover,
      maxHeight: props.maxHeight,
      maxWidth: props.maxWidth,
      capHeight: b !== null ? b.maxHeight : null,
      capWidth: b !== null ? b.maxWidth : null,
      centerShift
    });
  };
  const updatePosition = () => {
    const el = innerRef.value;
    if (el === null || anchorEl.value === null) return;
    if (el.offsetWidth === 0 || el.offsetHeight === 0) {
      if (retries < 5) {
        retries++;
        setTimeout(updatePosition, 10);
      }
      return;
    }
    retries = 0;
    const { scrollTop, scrollLeft } = el;
    if (anchorPoint === null) {
      boundary = null;
      centerShift = null;
      track();
      boundary = applyBoundary({
        el,
        anchorEl: anchorEl.value,
        anchorOrigin: anchorOrigin.value,
        selfOrigin: selfOrigin.value,
        offset: props.offset,
        cover: props.cover,
        maxHeight: props.maxHeight,
        maxWidth: props.maxWidth
      });
    } else {
      pointBoundary = null;
      centerShift = null;
      track();
      pointBoundary = applyPointBoundary({
        el,
        anchorEl: anchorEl.value,
        point: anchorPoint,
        selfOrigin: selfOrigin.value,
        offset: props.offset
      });
    }
    centerShift = null;
    track();
    restoreScroll(el, scrollTop, scrollLeft);
  };
  const onScroll = (evt) => {
    if (innerRef.value !== null && (!(evt.target instanceof Node) || !innerRef.value.contains(evt.target))) {
      track();
    }
  };
  const onDetachedFullscreenChange = () => {
    nextTick(() => {
      requestAnimationFrame(() => {
        if (showing.value && anchorEl.value !== null && anchorEl.value.isConnected) {
          track();
        }
      });
    });
  };
  return {
    positionStyle: { value: "" },
    track,
    updatePosition,
    setAnchorPoint(point) {
      anchorPoint = point;
      pointBoundary = null;
    },
    handleShow() {
      anchorPoint = null;
      pointBoundary = null;
      boundary = null;
      centerShift = null;
      retries = 0;
      addDetachedFullscreenListener(onDetachedFullscreenChange);
      addScrollTracking(onScroll);
    },
    handleTick() {
      if (trackContent) {
        observer?.disconnect();
        observer = void 0;
        if (innerRef.value !== null) {
          observer = new MutationObserver(track);
          observer.observe(innerRef.value, {
            attributes: false,
            childList: true,
            characterData: true,
            subtree: true
          });
        }
      }
      updatePosition();
      stopAnchorTracking = trackAnchorMotion(
        () => anchorEl.value,
        track,
        props.transitionDuration
      );
    },
    releaseAnchor(hidingInProgress) {
      if (observer !== void 0) {
        observer.disconnect();
        observer = void 0;
      }
      if (stopAnchorTracking !== void 0) {
        stopAnchorTracking();
        stopAnchorTracking = void 0;
      }
      removeDetachedFullscreenListener(onDetachedFullscreenChange);
      if (!hidingInProgress) {
        removeScrollTracking(onScroll);
        anchorPoint = null;
        pointBoundary = null;
        boundary = null;
        centerShift = null;
      }
    }
  };
}
const emptyStyle = { value: "" };
function usePositionEngine({
  props,
  $q,
  anchorEl,
  innerRef,
  showing,
  anchorOrigin,
  selfOrigin,
  trackContent = false,
  viaCssAnchor = cssAnchorSupport
}) {
  let stopPositionWatcher, engine = null, decidedAnchorRef = null, anchorEngine = null, fallbackEngine = null;
  const engineOptions = {
    anchorEl,
    innerRef,
    showing,
    anchorOrigin,
    selfOrigin,
    trackContent
  };
  function selectEngine() {
    const el = anchorEl.value;
    if (decidedAnchorRef?.deref() === el) return;
    const next = viaCssAnchor && (el === null || !(el.getRootNode() instanceof ShadowRoot)) ? anchorEngine ??= useCssAnchorEngine(props, engineOptions) : fallbackEngine ??= useFallbackEngine(props, engineOptions);
    if (engine !== next) {
      engine?.releaseAnchor(false);
      engine = next;
    }
    decidedAnchorRef = el === null ? null : new WeakRef(el);
  }
  return {
    get viaCssAnchor() {
      return engine === null ? viaCssAnchor : engine === anchorEngine;
    },
    get positionStyle() {
      return engine === null ? emptyStyle : engine.positionStyle;
    },
    updatePosition() {
      engine?.updatePosition();
    },
    handleTick() {
      engine?.handleTick();
    },
    track() {
      engine?.track?.();
    },
    handleShow(pointEvt) {
      selectEngine();
      engine.handleShow();
      if (pointEvt !== void 0 && anchorEl.value !== null) {
        const pos = position(pointEvt);
        if (pos.left !== void 0) {
          const { top, left } = anchorEl.value.getBoundingClientRect();
          engine.setAnchorPoint({
            left: pos.left - left,
            top: pos.top - top
          });
        }
      }
      if (stopPositionWatcher === void 0) {
        stopPositionWatcher = watch(
          [
            anchorEl,
            () => `${$q.screen.width}|${$q.screen.height}|${props.self}|${props.anchor}|${$q.lang.rtl}`
          ],
          () => {
            if (showing.value) engine.updatePosition();
          }
        );
      }
    },
    releaseAnchor(hidingInProgress) {
      if (stopPositionWatcher !== void 0) {
        stopPositionWatcher();
        stopPositionWatcher = void 0;
      }
      engine?.releaseAnchor(hidingInProgress);
    }
  };
}
const QItemSection = /* @__PURE__ */ createComponent({
  name: "QItemSection",
  props: {
    avatar: Boolean,
    thumbnail: Boolean,
    side: Boolean,
    top: Boolean,
    noWrap: Boolean
  },
  setup(props, { slots }) {
    const classes = computed(
      () => `q-item__section column q-item__section--${props.avatar || props.side || props.thumbnail ? "side" : "main"}` + (props.top ? " q-item__section--top justify-start" : " justify-center") + (props.avatar ? " q-item__section--avatar" : "") + (props.thumbnail ? " q-item__section--thumbnail" : "") + (props.noWrap ? " q-item__section--nowrap" : "")
    );
    return () => h("div", { class: classes.value }, hSlot(slots.default));
  }
});
const QItem = /* @__PURE__ */ createComponent({
  name: "QItem",
  props: {
    ...useDarkProps,
    ...useRouterLinkProps,
    tag: {
      type: String,
      default: "div"
    },
    active: {
      type: Boolean,
      default: null
    },
    clickable: {
      type: Boolean,
      default: null
    },
    // declared as a prop (and "click" left out of emits, as the API
    // validator forbids declaring both) so the presence of a click
    // listener is observable: it implies clickability when the
    // clickable prop is not set
    onClick: Function,
    dense: Boolean,
    insetLevel: Number,
    role: String,
    tabindex: [String, Number],
    focused: Boolean,
    manualFocus: Boolean
  },
  emits: ["keyup"],
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const { hasLink, linkAttrs, linkClass, linkTag, navigateOnClick } = useRouterLink();
    const rootRef = shallowRef(null);
    const blurTargetRef = shallowRef(null);
    const isActionable = computed(
      () => (props.clickable === null ? props.onClick !== void 0 : props.clickable) || hasLink.value || props.tag === "label"
    );
    const isClickable = computed(() => !props.disable && isActionable.value);
    const listRole = inject(listKey, null);
    const role = computed(() => {
      if (props.role !== void 0) return props.role;
      const ctx = listRole !== null ? listRole.value : null;
      if (ctx === "menu" || ctx === "menubar") {
        return isActionable.value ? "menuitem" : void 0;
      }
      if (hasLink.value) return void 0;
      if (isClickable.value) return "button";
      return ctx === "list" ? "listitem" : void 0;
    });
    const classes = computed(
      () => "q-item q-item-type row no-wrap" + (props.dense ? " q-item--dense" : "") + (isDark() ? " q-item--dark" : "") + (hasLink.value && props.active === null ? linkClass.value : props.active ? ` q-item--active${props.activeClass !== void 0 ? ` ${props.activeClass}` : ""}` : "") + (props.disable ? " disabled" : "") + (isClickable.value ? " q-item--clickable q-link cursor-pointer " + (props.manualFocus ? "q-manual-focusable" : "q-focusable q-hoverable") + (props.focused ? " q-manual-focusable--focused" : "") : "")
    );
    const style = computed(() => {
      if (props.insetLevel === void 0) return null;
      const dir = $q.lang.rtl ? "Right" : "Left";
      return {
        ["padding" + dir]: 16 + props.insetLevel * 56 + "px"
      };
    });
    function onClick(e) {
      if (isClickable.value) {
        if (blurTargetRef.value !== null && !e.qAvoidFocus) {
          if (!e.qKeyEvent && document.activeElement === rootRef.value) {
            blurTargetRef.value.focus({ preventScroll: true });
          } else if (document.activeElement === blurTargetRef.value) {
            rootRef.value.focus({ preventScroll: true });
          }
        }
        navigateOnClick(e);
      }
    }
    function onKeyup(e) {
      if (isClickable.value && isKeyCode(e, [13, 32])) {
        stopAndPrevent(e);
        e.qKeyEvent = true;
        const evt = new MouseEvent("click", e);
        evt.qKeyEvent = true;
        rootRef.value.dispatchEvent(evt);
      }
      emit("keyup", e);
    }
    function onKeydown(e) {
      if (isClickable.value && e.keyCode === 32) stopAndPrevent(e);
    }
    function getContent() {
      const child = hUniqueSlot(slots.default, []);
      if (isClickable.value) {
        child.unshift(
          h("div", {
            class: "q-focus-helper",
            tabindex: -1,
            ref: blurTargetRef
          })
        );
      }
      return child;
    }
    return () => {
      const data = {
        ref: rootRef,
        class: classes.value,
        style: style.value,
        role: role.value,
        // bound regardless of clickability: bubbled key events from
        // inner content emit "keyup" as part of the public contract
        onKeyup
      };
      if (isClickable.value) {
        data.onClick = onClick;
        data.onKeydown = onKeydown;
        data.tabindex = props.tabindex || "0";
        Object.assign(data, linkAttrs.value);
      } else if (isActionable.value) {
        data["aria-disabled"] = "true";
      }
      return h(linkTag.value, data, getContent());
    };
  }
});
const useHoverProps = {
  hover: Boolean,
  hoverDelay: {
    type: Number,
    default: 0
  },
  hoverHideDelay: {
    type: Number,
    default: 150
  }
};
function useHover({ props, canShow, show, canHide, hide }) {
  const { removeTimeout, registerTimeout } = useTimeout();
  function hoverShow(evt) {
    if (props.hover !== true || evt.pointerType === "touch") return;
    removeTimeout();
    if (!canShow(evt)) return;
    if (props.hoverDelay > 0) {
      registerTimeout(() => {
        show(evt);
      }, props.hoverDelay);
    } else {
      show(evt);
    }
  }
  function scheduleHoverHide(evt) {
    removeTimeout();
    if (!canHide(evt)) return;
    registerTimeout(() => {
      hide(evt);
    }, props.hoverHideDelay);
  }
  function hoverHide(evt) {
    if (props.hover !== true || evt.pointerType === "touch") return;
    scheduleHoverHide(evt);
  }
  function onHoverContentEnter(evt) {
    if (evt.pointerType !== "touch") {
      removeTimeout();
    }
  }
  return {
    clearHoverTimer: removeTimeout,
    hoverShow,
    hoverHide,
    scheduleHoverHide,
    onHoverContentEnter
  };
}
let timer = null;
const { notPassiveCapture, passiveCapture } = listenOpts, registeredList = [];
function globalHandler(evt) {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
  const target = evt.target;
  if (target === void 0 || target.nodeType === 8 || target.classList.contains("no-pointer-events")) {
    return;
  }
  let closableContentEls = null;
  let sawClosablePortal = false;
  for (let i = portalProxyList.length - 1; i >= 0; i--) {
    const proxy = portalProxyList[i].$;
    const name = proxy.type.name;
    if (name === "QTooltip") continue;
    if (name === "QDialog") {
      if (proxy.props.seamless !== true) {
        if (sawClosablePortal === false) return;
        closableContentEls = new Set(
          portalProxyList.slice(i + 1).map((vm) => vm.contentEl)
        );
        break;
      }
      continue;
    }
    sawClosablePortal = true;
  }
  for (let i = registeredList.length - 1; i >= 0; i--) {
    const state = registeredList[i];
    if (closableContentEls !== null && !closableContentEls.has(state.innerRef.value)) {
      return;
    }
    if (
      // a target inside a child that useSoftFullscreen() has detached to <body>
      // is still logically inside the popup / anchor it was moved out of,
      // despite failing the physical containment test (#18512)
      (state.anchorEl.value === null || !state.anchorEl.value.contains(target) && !clickIsInDetachedFullscreen(state.anchorEl.value, target)) && (target === document.body || state.innerRef.value !== null && !state.innerRef.value.contains(target) && !clickIsInDetachedFullscreen(state.innerRef.value, target))
    ) {
      evt.qClickOutside = true;
      state.onClickOutside(evt);
    } else {
      return;
    }
  }
}
function onPointerdown(evt) {
  if (evt.pointerType === "touch") return;
  if (timer !== null) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    globalHandler(evt);
  }, 0);
}
function addClickOutside(clickOutsideProps) {
  registeredList.push(clickOutsideProps);
  if (registeredList.length === 1) {
    document.addEventListener("pointerdown", onPointerdown, passiveCapture);
    document.addEventListener("mousedown", globalHandler, notPassiveCapture);
    document.addEventListener("touchstart", globalHandler, notPassiveCapture);
  }
}
function removeClickOutside(clickOutsideProps) {
  const index = registeredList.indexOf(clickOutsideProps);
  if (index === -1) return;
  registeredList.splice(index, 1);
  if (registeredList.length !== 0) return;
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
  document.removeEventListener("pointerdown", onPointerdown, passiveCapture);
  document.removeEventListener("mousedown", globalHandler, notPassiveCapture);
  document.removeEventListener("touchstart", globalHandler, notPassiveCapture);
}
const tabbableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex^="-"])';
const QMenu = /* @__PURE__ */ createComponent({
  name: "QMenu",
  inheritAttrs: false,
  props: {
    ...useAnchorProps,
    ...useModelToggleProps,
    ...useDarkProps,
    ...useTransitionProps,
    persistent: Boolean,
    autoClose: Boolean,
    separateClosePopup: Boolean,
    noEscDismiss: Boolean,
    noRouteDismiss: Boolean,
    noRefocus: Boolean,
    noFocus: Boolean,
    fit: Boolean,
    cover: Boolean,
    square: Boolean,
    anchor: {
      type: String,
      validator: validatePosition
    },
    self: {
      type: String,
      validator: validatePosition
    },
    offset: {
      type: Array,
      validator: validateOffset
    },
    touchPosition: Boolean,
    ...useHoverProps,
    maxHeight: {
      type: String,
      default: null
    },
    maxWidth: {
      type: String,
      default: null
    }
  },
  emits: [...useModelToggleEmits, "click", "escapeKey"],
  setup(props, { slots, emit, attrs }) {
    let avoidAutoClose, hoverShown = false;
    const vm = getCurrentInstance();
    const { proxy } = vm;
    const $q = useQuasar();
    const innerRef = shallowRef(null);
    const showing = ref(false);
    const hideOnRouteChange = computed(
      () => !props.persistent && !props.noRouteDismiss
    );
    const isDark = useDark(props, $q);
    const { registerTick, removeTick } = useTick();
    const { registerTransitionEnd } = useTransitionEnd(props);
    const { transitionProps, transitionStyle } = useTransition(props);
    const { anchorEl, canShow, anchorEvents } = useAnchor({
      showing,
      // the anchor is the control that opens this popup, so it carries
      // the disclosure state; a role declared on the popup through
      // fall-through attrs is what aria-haspopup can name
      getPopupRole: () => attrs.role
    });
    const { show, hide } = useModelToggle({
      showing,
      canShow,
      canHide(evt) {
        return hoverShown && portalIsOpening() ? evt?.type !== "click" : true;
      },
      handleShow,
      handleHide,
      handleRouteChange,
      hideOnRouteChange,
      processOnMount: true
    });
    const {
      clearHoverTimer,
      hoverShow,
      scheduleHoverHide,
      onHoverContentEnter
    } = useHover({
      props,
      canShow: () => !showing.value,
      show,
      canHide: (evt) => showing.value && !hoverWithinScope(evt.relatedTarget),
      hide
    });
    Object.assign(anchorEvents, { hoverShow, hoverHide });
    const { showPortal, hidePortal, portalIsOpening, renderPortal } = usePortal(
      vm,
      innerRef,
      renderPortalContent,
      "menu"
    );
    const {
      captureRefocusTarget,
      clearRefocusTarget,
      restoreFocus,
      restoreFocusSync,
      adoptRefocusTarget
    } = usePortalRefocus(
      props,
      () => !props.noFocus && !hoverShown && portalIsOpening()
    );
    const clickOutsideProps = {
      anchorEl,
      innerRef,
      onClickOutside(e) {
        if (!props.persistent && showing.value) {
          hide(e);
          if (
            // a dismissing tap must not click through to the element
            // underneath (the mobile convention)
            e.type === "touchstart" || // prevent a press on a dialog backdrop from also
            // closing the dialog
            e.target.classList.contains("q-dialog__backdrop")
          ) {
            stopAndPrevent(e);
          }
          return true;
        }
      }
    };
    const anchorOrigin = computed(
      () => parsePosition(
        props.anchor || (props.cover ? "center middle" : "bottom start"),
        $q.lang.rtl
      )
    );
    const selfOrigin = computed(
      () => props.cover ? anchorOrigin.value : parsePosition(props.self || "top start", $q.lang.rtl)
    );
    const posEngine = usePositionEngine({
      props,
      $q,
      anchorEl,
      innerRef,
      showing,
      anchorOrigin,
      selfOrigin
    });
    const menuClass = computed(
      () => "q-menu scroll" + (props.square ? " q-menu--square" : "") + (isDark() ? " q-menu--dark q-dark" : "")
    );
    const onEvents = computed(
      () => props.autoClose ? { onClick: onAutoClose } : {}
    );
    const handlesFocus = computed(() => showing.value && !props.persistent);
    watch(handlesFocus, (val) => {
      if (val) {
        addEscapeKey(onEscapeKey);
        addClickOutside(clickOutsideProps);
      } else {
        removeEscapeKey(onEscapeKey);
        removeClickOutside(clickOutsideProps);
      }
    });
    function focus() {
      addFocusFn(() => {
        let node = innerRef.value;
        if (node && node.contains !== void 0 && !node.contains(document.activeElement)) {
          node = node.querySelector(
            "[autofocus][tabindex], [data-autofocus][tabindex]"
          ) || node.querySelector(
            "[autofocus] [tabindex], [data-autofocus] [tabindex]"
          ) || node.querySelector("[autofocus], [data-autofocus]") || node;
          node.focus({ preventScroll: true });
        }
      });
    }
    function hoverWithinScope(el) {
      if (el === null || el === void 0) return false;
      if (anchorEl.value !== null && anchorEl.value.contains(el) || innerRef.value !== null && innerRef.value.contains(el)) {
        return true;
      }
      let portalProxy = getPortalProxy(el);
      while (portalProxy !== void 0 && portalProxy !== null) {
        if (portalProxy === proxy) return true;
        portalProxy = getParentProxy(portalProxy);
      }
      return false;
    }
    function hoverHide(evt) {
      if (evt.pointerType === "touch") return;
      scheduleHoverHide(evt);
      let parent = getParentProxy(proxy);
      while (parent !== void 0 && parent !== null) {
        if (parent.$options.name === "QMenu" && parent.$props.hover === true) {
          parent.__qHoverHide?.(evt);
        }
        parent = getParentProxy(parent);
      }
    }
    function handleShow(evt) {
      hoverShown = props.hover && evt?.type === "pointerenter";
      clearHoverTimer();
      captureRefocusTarget(hoverShown);
      addFocusout(onFocusout);
      showPortal(false, hoverShown);
      posEngine.handleShow(
        !hoverShown && (props.touchPosition || props.contextMenu) ? evt : void 0
      );
      if (!props.noFocus && !hoverShown) {
        document.activeElement.blur();
      }
      registerTick(() => {
        posEngine.handleTick();
        if (!props.noFocus && !hoverShown) focus();
      });
      registerTransitionEnd(() => {
        if ($q.platform.is.ios) {
          avoidAutoClose = props.autoClose;
          innerRef.value.click();
        }
        posEngine.track();
        showPortal(true);
        emit("show", evt);
      });
    }
    function handleHide(evt) {
      hoverShown = false;
      removeTick();
      hidePortal();
      anchorCleanup(true);
      if (
        // menu was hidden from code or ESC plugin
        evt === void 0 || // menu was not closed from a mouse or touch clickOutside
        !evt.qClickOutside
      ) {
        restoreFocus(evt);
      } else {
        clearRefocusTarget();
      }
      registerTransitionEnd(() => {
        hidePortal(true);
        posEngine.releaseAnchor(false);
        emit("hide", evt);
      });
    }
    function handleRouteChange() {
      clearRefocusTarget();
    }
    function anchorCleanup(hidingInProgress) {
      clearHoverTimer();
      posEngine.releaseAnchor(hidingInProgress);
      if (hidingInProgress || showing.value) {
        removeFocusout(onFocusout);
        removeClickOutside(clickOutsideProps);
        removeEscapeKey(onEscapeKey);
      }
      if (!hidingInProgress) {
        clearRefocusTarget();
      }
    }
    function onAutoClose(e) {
      if (!avoidAutoClose) {
        closePortalMenus(proxy, e);
        emit("click", e);
      } else {
        avoidAutoClose = false;
      }
    }
    function onFocusout(evt) {
      if (handlesFocus.value && !props.noFocus && !hoverShown && !childHasFocus(innerRef.value, evt.target) && !focusIsInDetachedFullscreen(innerRef.value, evt.target)) {
        focus();
      }
    }
    function onEscapeKey(evt) {
      if (!props.noEscDismiss) {
        emit("escapeKey");
        hide(evt);
      }
    }
    function onPortalKeydown(evt) {
      if (evt.keyCode !== 9 || // TAB key
      evt.defaultPrevented || !handlesFocus.value || innerRef.value === null) {
        return;
      }
      const inner = innerRef.value;
      const tabbables = inner.querySelectorAll(tabbableSelector);
      const edge = tabbables.length === 0 ? null : tabbables[evt.shiftKey ? 0 : tabbables.length - 1];
      if (edge !== null && document.activeElement !== edge && !(evt.shiftKey && document.activeElement === inner)) {
        return;
      }
      removeFocusout(onFocusout);
      restoreFocusSync(evt);
      hide(evt);
    }
    function renderPortalContent() {
      return h(
        Transition,
        transitionProps(),
        () => showing.value ? h(
          "div",
          {
            // no default ARIA role: the popup hosts arbitrary content,
            // while role="menu" only allows menuitem* children (WAI-ARIA);
            // consumers declare a role through fall-through attrs
            ...attrs,
            ref: innerRef,
            tabindex: -1,
            // chains the consumer's own keydown listener, if any
            // oxlint-disable-next-line unicorn/prefer-spread
            onKeydown: [].concat(attrs.onKeydown || [], onPortalKeydown),
            ...props.hover ? {
              // oxlint-disable-next-line unicorn/prefer-spread
              onPointerenter: [].concat(
                attrs.onPointerenter || [],
                onHoverContentEnter
              ),
              // oxlint-disable-next-line unicorn/prefer-spread
              onPointerleave: [].concat(
                attrs.onPointerleave || [],
                hoverHide
              )
            } : {},
            class: [
              menuClass.value + (posEngine.viaCssAnchor ? "" : " q-position-engine"),
              attrs.class
            ],
            style: [
              attrs.style,
              transitionStyle(),
              posEngine.positionStyle.value
            ],
            ...onEvents.value
          },
          hSlot(slots.default)
        ) : null
      );
    }
    onBeforeUnmount(() => {
      anchorCleanup(false);
    });
    Object.assign(proxy, {
      focus,
      updatePosition: posEngine.updatePosition,
      // private but needed by usePortalRefocus
      __adoptRefocusTarget: adoptRefocusTarget
    });
    proxy.__qHoverHide = scheduleHoverHide;
    return renderPortal;
  }
});
const units = ["B", "KB", "MB", "GB", "TB", "PB"];
const unitsUpperLen = units.length - 1;
function humanStorageSize(rawBytes, decimals = 1) {
  let bytes = typeof rawBytes === "string" && rawBytes.trim() !== "" ? Number(rawBytes) : rawBytes;
  if (typeof bytes !== "number" || Number.isNaN(bytes)) {
    throw new TypeError(
      "humanStorageSize: expected a number or a numeric string"
    );
  }
  let u = 0;
  let fixedBytes = bytes.toFixed(decimals);
  while (Math.abs(Number(fixedBytes)) >= 1024 && u < unitsUpperLen) {
    bytes /= 1024;
    ++u;
    fixedBytes = bytes.toFixed(decimals);
  }
  return `${fixedBytes}${units[u]}`;
}
function between(v, min, max) {
  return max <= min ? min : Math.min(max, Math.max(min, v));
}
function normalizeToInterval(v, min, max) {
  if (max <= min) {
    return min;
  }
  const size = max - min + 1;
  let index = min + (v - min) % size;
  if (index < min) {
    index = size + index;
  }
  return index === 0 ? 0 : index;
}
function getDecimalsCount(value) {
  const [mantissa, exponent] = String(value).trim().toLowerCase().split("e");
  const count = (mantissa.split(".")[1] || "").length - (Number(exponent) || 0);
  return count > 0 ? Math.min(count, 100) : 0;
}
export {
  QMenu as Q,
  validatePosition as a,
  useAnchor as b,
  usePositionEngine as c,
  clearSelection as d,
  QItem as e,
  between as f,
  QItemSection as g,
  useHoverProps as h,
  useHover as i,
  humanStorageSize as j,
  getDecimalsCount as k,
  useAnchorProps as l,
  normalizeToInterval as n,
  parsePosition as p,
  useAnchorStaticProps as u,
  validateOffset as v
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZm9ybWF0LUJJQ3hJZzFtLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy91dGlscy9wcml2YXRlLnNlbGVjdGlvbi9zZWxlY3Rpb24uanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1hbmNob3IvdXNlLWFuY2hvci5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXBvc2l0aW9uLWVuZ2luZS9lbmdpbmUvY29yZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXBvc2l0aW9uLWVuZ2luZS9lbmdpbmUvYW5jaG9yLWVuZ2luZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL3V0aWxzL3ByaXZhdGUuc2Nyb2xsLXRyYWNraW5nL3Njcm9sbC10cmFja2luZy5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXBvc2l0aW9uLWVuZ2luZS9lbmdpbmUvZmFsbGJhY2stZW5naW5lLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtcG9zaXRpb24tZW5naW5lL3VzZS1wb3NpdGlvbi1lbmdpbmUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL2l0ZW0vUUl0ZW1TZWN0aW9uLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9pdGVtL1FJdGVtLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtaG92ZXIvdXNlLWhvdmVyLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvdXRpbHMvcHJpdmF0ZS5jbGljay1vdXRzaWRlL2NsaWNrLW91dHNpZGUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL21lbnUvUU1lbnUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy91dGlscy9mb3JtYXQvZm9ybWF0LmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBQbGF0Zm9ybSBmcm9tICcuLi8uLi9wbHVnaW5zL3BsYXRmb3JtL1BsYXRmb3JtLmpzJ1xuXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJTZWxlY3Rpb24oKSB7XG4gIGlmICh3aW5kb3cuZ2V0U2VsZWN0aW9uICE9PSB2b2lkIDApIHtcbiAgICBjb25zdCBzZWxlY3Rpb24gPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKClcbiAgICBpZiAoc2VsZWN0aW9uLmVtcHR5ICE9PSB2b2lkIDApIHtcbiAgICAgIHNlbGVjdGlvbi5lbXB0eSgpXG4gICAgfSBlbHNlIGlmIChzZWxlY3Rpb24ucmVtb3ZlQWxsUmFuZ2VzICE9PSB2b2lkIDApIHtcbiAgICAgIHNlbGVjdGlvbi5yZW1vdmVBbGxSYW5nZXMoKVxuICAgICAgaWYgKCFQbGF0Zm9ybS5pcy5tb2JpbGUpIHtcbiAgICAgICAgc2VsZWN0aW9uLmFkZFJhbmdlKGRvY3VtZW50LmNyZWF0ZVJhbmdlKCkpXG4gICAgICB9XG4gICAgfVxuICB9IGVsc2UgaWYgKGRvY3VtZW50LnNlbGVjdGlvbiAhPT0gdm9pZCAwKSB7XG4gICAgZG9jdW1lbnQuc2VsZWN0aW9uLmVtcHR5KClcbiAgfVxufVxuIiwiaW1wb3J0IHtcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBuZXh0VGljayxcbiAgb25CZWZvcmVVbm1vdW50LFxuICBvbk1vdW50ZWQsXG4gIHNoYWxsb3dSZWYsXG4gIHdhdGNoXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY2xlYXJTZWxlY3Rpb24gfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnNlbGVjdGlvbi9zZWxlY3Rpb24uanMnXG5pbXBvcnQgeyBhZGRFdnQsIGNsZWFuRXZ0LCBwcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBpc0tleUNvZGUgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmtleWJvYXJkL2tleS1jb21wb3NpdGlvbi5qcydcblxuZXhwb3J0IGNvbnN0IHVzZUFuY2hvclN0YXRpY1Byb3BzID0ge1xuICAvKiBTU1IvU1NHIGRvZXMgbm90IGtub3cgYWJvdXQgRWxlbWVudCAqL1xuICB0YXJnZXQ6IF9fUVVBU0FSX1NTUl9TRVJWRVJfX1xuICAgID8geyBkZWZhdWx0OiB0cnVlIH1cbiAgICA6IHtcbiAgICAgICAgdHlwZTogW0Jvb2xlYW4sIFN0cmluZywgRWxlbWVudF0sXG4gICAgICAgIGRlZmF1bHQ6IHRydWVcbiAgICAgIH0sXG5cbiAgbm9QYXJlbnRFdmVudDogQm9vbGVhblxufVxuXG5leHBvcnQgY29uc3QgdXNlQW5jaG9yUHJvcHMgPSB7XG4gIC4uLnVzZUFuY2hvclN0YXRpY1Byb3BzLFxuICBjb250ZXh0TWVudTogQm9vbGVhblxufVxuXG4vLyBhcmlhLWV4cGFuZGVkIGlzIG5vdCBhIGdsb2JhbCBBUklBIGF0dHJpYnV0ZTogaXQgaXMgb25seSB2YWxpZCBvbiB0aGVcbi8vIHJvbGVzIGJlbG93LCBzbyBhbiBhbmNob3IgdGhhdCBjb21wdXRlcyB0byBhbnl0aGluZyBlbHNlIChhIGJhcmUgPGRpdj5cbi8vIGNvbXB1dGVzIHRvIFwiZ2VuZXJpY1wiKSBtdXN0IGJlIGxlZnQgdW50b3VjaGVkXG5jb25zdCBleHBhbmRhYmxlUm9sZXMgPSB7XG4gIGFwcGxpY2F0aW9uOiB0cnVlLFxuICBidXR0b246IHRydWUsXG4gIGNoZWNrYm94OiB0cnVlLFxuICBjb2x1bW5oZWFkZXI6IHRydWUsXG4gIGNvbWJvYm94OiB0cnVlLFxuICBncmlkY2VsbDogdHJ1ZSxcbiAgbGluazogdHJ1ZSxcbiAgbGlzdGJveDogdHJ1ZSxcbiAgbWVudWl0ZW06IHRydWUsXG4gIG1lbnVpdGVtY2hlY2tib3g6IHRydWUsXG4gIG1lbnVpdGVtcmFkaW86IHRydWUsXG4gIHJvdzogdHJ1ZSxcbiAgcm93aGVhZGVyOiB0cnVlLFxuICBzd2l0Y2g6IHRydWUsXG4gIHRhYjogdHJ1ZSxcbiAgdHJlZWl0ZW06IHRydWVcbn1cblxuLy8gdGhlIGlucHV0IHR5cGVzIHdob3NlIGltcGxpY2l0IEFSSUEgcm9sZSBpcyBcImJ1dHRvblwiXG5jb25zdCBleHBhbmRhYmxlSW5wdXRUeXBlcyA9IHtcbiAgYnV0dG9uOiB0cnVlLFxuICBpbWFnZTogdHJ1ZSxcbiAgcmVzZXQ6IHRydWUsXG4gIHN1Ym1pdDogdHJ1ZVxufVxuXG4vLyBhcmlhLWhhc3BvcHVwIG11c3QgbmFtZSB0aGUgcG9wdXAncyBvd24gQVJJQSByb2xlIGFuZCBvbmx5IHRoZXNlXG4vLyByb2xlcyBjYW4gYmUgbmFtZWQgYnkgaXQgKCd0cnVlJyBpcyBhIHN5bm9ueW0gZm9yICdtZW51JylcbmNvbnN0IHBvcHVwUm9sZXMgPSB7XG4gIGRpYWxvZzogdHJ1ZSxcbiAgZ3JpZDogdHJ1ZSxcbiAgbGlzdGJveDogdHJ1ZSxcbiAgbWVudTogdHJ1ZSxcbiAgdHJlZTogdHJ1ZVxufVxuXG5mdW5jdGlvbiBpc0V4cGFuZGFibGVDb250cm9sKGVsKSB7XG4gIGNvbnN0IHJvbGUgPSBlbC5nZXRBdHRyaWJ1dGUoJ3JvbGUnKT8udHJpbSgpXG5cbiAgaWYgKHJvbGUpIHtcbiAgICAvLyBhIHJvbGUgYXR0cmlidXRlIGhvbGRpbmcgYSBmYWxsYmFjayBsaXN0IHJlc29sdmVzIHRvIGl0cyBmaXJzdFxuICAgIC8vIHZhbGlkIHJvbGU7IHRyZWF0aW5nIGFuIHVua25vd24gZmlyc3QgdG9rZW4gYXMgdW5zdXBwb3J0ZWQga2VlcHNcbiAgICAvLyB1cyBmcm9tIHdyaXRpbmcgYW4gYXR0cmlidXRlIHRoYXQgbWlnaHQgbm90IGJlIGFsbG93ZWRcbiAgICByZXR1cm4gT2JqZWN0Lmhhc093bihleHBhbmRhYmxlUm9sZXMsIHJvbGUuc3BsaXQoL1xccysvKVswXSlcbiAgfVxuXG4gIGNvbnN0IHRhZyA9IGVsLnRhZ05hbWVcbiAgcmV0dXJuIChcbiAgICB0YWcgPT09ICdCVVRUT04nIHx8XG4gICAgKHRhZyA9PT0gJ0EnICYmIGVsLmhhc0F0dHJpYnV0ZSgnaHJlZicpKSB8fFxuICAgICh0YWcgPT09ICdJTlBVVCcgJiYgT2JqZWN0Lmhhc093bihleHBhbmRhYmxlSW5wdXRUeXBlcywgZWwudHlwZSkpXG4gIClcbn1cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlQW5jaG9yKHtcbiAgc2hvd2luZyxcbiAgYXZvaWRFbWl0LCAvLyByZXF1aXJlZCBmb3IgUVBvcHVwUHJveHkgKHRydWUpXG4gIGNvbmZpZ3VyZUFuY2hvckVsLCAvLyBvcHRpb25hbFxuICBnZXRQb3B1cFJvbGUgLy8gb3B0aW9uYWw7IG9wdHMgaW50byB3aXJpbmcgdGhlIGFuY2hvcidzIHBvcHVwIEFSSUEgKFFNZW51KVxufSkge1xuICBjb25zdCB7IHByb3BzLCBwcm94eSwgZW1pdCB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICBjb25zdCBhbmNob3JFbCA9IHNoYWxsb3dSZWYobnVsbClcblxuICAvLyB0aGUgYW5jaG9yIGlzIGEgZm9yZWlnbiBET00gbm9kZSAobmV2ZXIgcmVuZGVyZWQgYnkgdXMpLCBzbyBpdHMgcG9wdXBcbiAgLy8gQVJJQSBnZXRzIGFwcGxpZWQgaW1wZXJhdGl2ZWx5OyBlYWNoIGF0dHJpYnV0ZSBpcyBtYW5hZ2VkIG9ubHkgd2hlblxuICAvLyB0aGUgZGV2bGFuZCBoYXMgbm90IGFscmVhZHkgc2V0IGl0IG9uIHRoZSBhbmNob3IgaXRzZWxmXG4gIGxldCBhcmlhRWwgPSBudWxsLFxuICAgIG93bnNFeHBhbmRlZCA9IGZhbHNlLFxuICAgIG93bnNIYXNwb3B1cCA9IGZhbHNlXG5cbiAgbGV0IHRvdWNoVGltZXIgPSBudWxsXG5cbiAgLy8gYXJtZWQgd2hpbGUgYSB0b3VjaC1ob2xkIGludGVyYWN0aW9uIG93bnMgdGhlIGFuY2hvcjogdGhlIGJyb3dzZXIgbWF5XG4gIC8vIGZpcmUgYSBuYXRpdmUgY29udGV4dG1lbnUgZm9yIHRoZSBzYW1lIGxvbmctcHJlc3MgKGR1cmluZyB0aGUgcHJlc3Mgb25cbiAgLy8gc29tZSBlbmdpbmVzLCBhdCByZWxlYXNlIG9uIG90aGVycykgYW5kIGl0IG11c3Qgbm90IGFjdCBhIHNlY29uZCB0aW1lXG4gIGxldCB0b3VjaEhvbGRPd25lZCA9IGZhbHNlXG5cbiAgLy8gYSBTdHJpbmcgdGFyZ2V0IG1heSBuYW1lIGFuIGVsZW1lbnQgdGhhdCBnZXRzIHJlbmRlcmVkIG9ubHkgYWZ0ZXJcbiAgLy8gdGhpcyBjb21wb25lbnQgbW91bnRlZCAoYSB2LWlmIHRoYXQgZmxpcHMgbGF0ZXIsIGFuIGFzeW5jIGNvbXBvbmVudCk7XG4gIC8vIHdoaWxlIHRoZSBzZWxlY3RvciBtYXRjaGVzIG5vdGhpbmcsIHRoZSBhbmNob3IgaXMgcGlja2VkIGxhemlseTpcbiAgLy8gZG9jdW1lbnQtbGV2ZWwgY2FwdHVyZSBsaXN0ZW5lcnMgY2hlY2sgdGhlIGVsZW1lbnQgdGhlIHVzZXIgaW50ZXJhY3RzXG4gIC8vIHdpdGggKHBvaW50ZXJvdmVyIHByZWNlZGVzIGV2ZXJ5IG90aGVyIGV2ZW50IG9mIGEgcG9pbnRlci90b3VjaC9jbGlja1xuICAvLyBnZXN0dXJlIGFuZCBmb2N1c2luIHByZWNlZGVzIGtleXVwLCBzbyB0aGUgYW5jaG9yIGxpc3RlbmVycyBhcmUgd2lyZWRcbiAgLy8gaW4gdGltZSBmb3IgdGhlIHZlcnkgaW50ZXJhY3Rpb24gdGhhdCByZXZlYWxlZCBpdCkgYW5kIHRoZSBtb2RlbCBvclxuICAvLyBzaG93KCkgcXVlcnkgdGhlIGRvY3VtZW50IGFnYWluXG4gIGxldCBwZW5kaW5nU2VsZWN0b3IgPSBmYWxzZVxuXG4gIGNvbnN0IHBlbmRpbmdFdmVudHMgPSB7XG4gICAgY2hlY2soZXZ0KSB7XG4gICAgICAvLyBwb2ludGVyb3ZlciBhbmQgZm9jdXNpbiBvbmx5IGV2ZXIgdGFyZ2V0IEVsZW1lbnRzXG4gICAgICBjb25zdCBlbCA9IGV2dC50YXJnZXQuY2xvc2VzdChwcm9wcy50YXJnZXQpXG4gICAgICBpZiAoZWwgIT09IG51bGwpIHNldExhdGVBbmNob3JFbChlbClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydFBlbmRpbmdTZWxlY3RvcigpIHtcbiAgICBwZW5kaW5nU2VsZWN0b3IgPSB0cnVlXG4gICAgYWRkRXZ0KHBlbmRpbmdFdmVudHMsICdwZW5kaW5nJywgW1xuICAgICAgW2RvY3VtZW50LCAncG9pbnRlcm92ZXInLCAnY2hlY2snLCAncGFzc2l2ZUNhcHR1cmUnXSxcbiAgICAgIFtkb2N1bWVudCwgJ2ZvY3VzaW4nLCAnY2hlY2snLCAncGFzc2l2ZUNhcHR1cmUnXVxuICAgIF0pXG4gIH1cblxuICBmdW5jdGlvbiBzdG9wUGVuZGluZ1NlbGVjdG9yKCkge1xuICAgIGlmICghcGVuZGluZ1NlbGVjdG9yKSByZXR1cm5cbiAgICBwZW5kaW5nU2VsZWN0b3IgPSBmYWxzZVxuICAgIGNsZWFuRXZ0KHBlbmRpbmdFdmVudHMsICdwZW5kaW5nJylcbiAgfVxuXG4gIGZ1bmN0aW9uIHNldExhdGVBbmNob3JFbChlbCkge1xuICAgIHN0b3BQZW5kaW5nU2VsZWN0b3IoKVxuICAgIGFuY2hvckVsLnZhbHVlID0gZWxcbiAgICBjb25maWd1cmVBbmNob3JFbCgpXG4gICAgY29uZmlndXJlQW5jaG9yQXJpYSgpXG4gIH1cblxuICBmdW5jdGlvbiBxdWVyeVBlbmRpbmdTZWxlY3RvcigpIHtcbiAgICBpZiAoIXBlbmRpbmdTZWxlY3RvcikgcmV0dXJuIGZhbHNlXG5cbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IocHJvcHMudGFyZ2V0KVxuICAgIGlmIChlbCA9PT0gbnVsbCkgcmV0dXJuIGZhbHNlXG5cbiAgICBzZXRMYXRlQW5jaG9yRWwoZWwpXG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIGZ1bmN0aW9uIGNhblNob3coZXZ0KSB7XG4gICAgLy8gYWJvcnQgd2l0aCBubyBwYXJlbnQgY29uZmlndXJlZCBvciBvbiBtdWx0aS10b3VjaFxuICAgIGlmIChhbmNob3JFbC52YWx1ZSA9PT0gbnVsbCAmJiAhcXVlcnlQZW5kaW5nU2VsZWN0b3IoKSkgcmV0dXJuIGZhbHNlXG4gICAgcmV0dXJuIGV2dCA9PT0gdm9pZCAwIHx8IGV2dC50b3VjaGVzID09PSB2b2lkIDAgfHwgZXZ0LnRvdWNoZXMubGVuZ3RoIDw9IDFcbiAgfVxuXG4gIGNvbnN0IGFuY2hvckV2ZW50cyA9IHt9XG5cbiAgaWYgKGNvbmZpZ3VyZUFuY2hvckVsID09PSB2b2lkIDApIHtcbiAgICAvLyBkZWZhdWx0IGNvbmZpZ3VyZUFuY2hvckVsIGlzIGRlc2lnbmVkIGZvclxuICAgIC8vIFFNZW51ICYgUVBvcHVwUHJveHkgKHdoaWNoIGlzIHdoeSBpdCdzIGhhbmRsZWQgaGVyZSlcblxuICAgIE9iamVjdC5hc3NpZ24oYW5jaG9yRXZlbnRzLCB7XG4gICAgICBoaWRlKGV2dCkge1xuICAgICAgICAvLyB3aXJlZCBvbiBwb2ludGVyZG93biwgd2hpY2ggdW5saWtlIG1vdXNlZG93biBpcyBuZXZlciByZS1maXJlZFxuICAgICAgICAvLyBhcyBhIGNvbXBhdGliaWxpdHkgZXZlbnQgYWZ0ZXIgYSB0b3VjaCwgc28gaXQgY2Fubm90IHVuZG8gdGhlXG4gICAgICAgIC8vIG1lbnUgdGhhdCB0aGUgc2FtZSB0b3VjaCBpbnRlcmFjdGlvbiBqdXN0IG9wZW5lZFxuICAgICAgICBpZiAoZXZ0Py5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJykgcmV0dXJuXG5cbiAgICAgICAgLy8gYSByaWdodC1jbGljaydzIHBvaW50ZXJkb3duIHByZWNlZGVzIGl0cyBjb250ZXh0bWVudSwgc28gYSByZWFsXG4gICAgICAgIC8vIG1vdXNlL3BlbiBpbnRlcmFjdGlvbiByZWNsYWltcyB0aGUgYW5jaG9yIGZyb20gYSBwcmV2aW91cyB0b3VjaC1ob2xkXG4gICAgICAgIHRvdWNoSG9sZE93bmVkID0gZmFsc2VcbiAgICAgICAgcHJveHkuaGlkZShldnQpXG4gICAgICB9LFxuXG4gICAgICB0b2dnbGUoZXZ0KSB7XG4gICAgICAgIHByb3h5LnRvZ2dsZShldnQpXG4gICAgICAgIGV2dC5xQW5jaG9ySGFuZGxlZCA9IHRydWVcbiAgICAgIH0sXG5cbiAgICAgIHRvZ2dsZUtleShldnQpIHtcbiAgICAgICAgaWYgKGlzS2V5Q29kZShldnQsIDEzKSkgYW5jaG9yRXZlbnRzLnRvZ2dsZShldnQpXG4gICAgICB9LFxuXG4gICAgICBjb250ZXh0Q2xpY2soZXZ0KSB7XG4gICAgICAgIGlmICh0b3VjaEhvbGRPd25lZCkge1xuICAgICAgICAgIC8vIHRoZSB0b3VjaC1ob2xkIHN5bnRoZXNpcyBhbHJlYWR5IGhhbmRsZWQgdGhpcyBpbnRlcmFjdGlvbjtcbiAgICAgICAgICAvLyBqdXN0IGtlZXAgdGhlIGJyb3dzZXIncyBvd24gbWVudSBzdXBwcmVzc2VkXG4gICAgICAgICAgdG91Y2hIb2xkT3duZWQgPSBmYWxzZVxuICAgICAgICAgIHByZXZlbnQoZXZ0KVxuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgcHJveHkuaGlkZShldnQpXG4gICAgICAgIHByZXZlbnQoZXZ0KVxuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgcHJveHkuc2hvdyhldnQpXG4gICAgICAgICAgZXZ0LnFBbmNob3JIYW5kbGVkID0gdHJ1ZVxuICAgICAgICB9KVxuICAgICAgfSxcblxuICAgICAgdG91Y2hIb2xkKGV2dCkge1xuICAgICAgICBhbmNob3JFdmVudHMudG91Y2hIb2xkQ2xlYW51cChldnQpXG5cbiAgICAgICAgaWYgKCFjYW5TaG93KGV2dCkpIHJldHVyblxuXG4gICAgICAgIHRvdWNoSG9sZE93bmVkID0gdHJ1ZVxuICAgICAgICBwcm94eS5oaWRlKGV2dClcbiAgICAgICAgYW5jaG9yRWwudmFsdWUuY2xhc3NMaXN0LmFkZCgnbm9uLXNlbGVjdGFibGUnKVxuXG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGV2dC50YXJnZXRcbiAgICAgICAgYWRkRXZ0KGFuY2hvckV2ZW50cywgJ2FuY2hvcicsIFtcbiAgICAgICAgICBbdGFyZ2V0LCAndG91Y2htb3ZlJywgJ3RvdWNoSG9sZENsZWFudXAnLCAncGFzc2l2ZSddLFxuICAgICAgICAgIFt0YXJnZXQsICd0b3VjaGVuZCcsICd0b3VjaEhvbGRDbGVhbnVwJywgJ3Bhc3NpdmUnXSxcbiAgICAgICAgICBbdGFyZ2V0LCAndG91Y2hjYW5jZWwnLCAndG91Y2hIb2xkQ2xlYW51cCcsICdwYXNzaXZlJ11cbiAgICAgICAgXSlcblxuICAgICAgICB0b3VjaFRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgdG91Y2hUaW1lciA9IG51bGxcbiAgICAgICAgICBwcm94eS5zaG93KGV2dClcbiAgICAgICAgICBldnQucUFuY2hvckhhbmRsZWQgPSB0cnVlXG4gICAgICAgIH0sIDMwMClcbiAgICAgIH0sXG5cbiAgICAgIHRvdWNoSG9sZENsZWFudXAoZXZ0KSB7XG4gICAgICAgIGFuY2hvckVsLnZhbHVlLmNsYXNzTGlzdC5yZW1vdmUoJ25vbi1zZWxlY3RhYmxlJylcblxuICAgICAgICBpZiAodG91Y2hUaW1lciAhPT0gbnVsbCkge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0b3VjaFRpbWVyKVxuICAgICAgICAgIHRvdWNoVGltZXIgPSBudWxsXG4gICAgICAgICAgLy8gdGhlIGhvbGQgZW5kZWQgYmVmb3JlIHNob3dpbmcgYW55dGhpbmcsIHNvIHRoZXJlIGlzIG5vXG4gICAgICAgICAgLy8gaW50ZXJhY3Rpb24gbGVmdCB0byBvd247IGEgbmF0aXZlIGNvbnRleHRtZW51IGFycml2aW5nIGxhdGVyXG4gICAgICAgICAgLy8gY2FuIG9ubHkgYmVsb25nIHRvIGEgbmV3LCBub24tdG91Y2ggaW50ZXJhY3Rpb25cbiAgICAgICAgICB0b3VjaEhvbGRPd25lZCA9IGZhbHNlXG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc2hvd2luZy52YWx1ZSAmJiBldnQgIT09IHZvaWQgMCkge1xuICAgICAgICAgIGNsZWFyU2VsZWN0aW9uKClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pXG5cbiAgICAvLyB3aGF0ZXZlciBoaWRlcyB0aGUgcG9wdXAgZW5kcyB0aGUgdG91Y2gtaG9sZCBvd25lcnNoaXAgd2l0aCBpdFxuICAgIC8vIChvbiBpT1Mgbm8gbmF0aXZlIGNvbnRleHRtZW51IGV2ZXIgYXJyaXZlcyB0byBjb25zdW1lIHRoZSBmbGFnKVxuICAgIHdhdGNoKHNob3dpbmcsIHZhbCA9PiB7XG4gICAgICBpZiAoIXZhbCkgdG91Y2hIb2xkT3duZWQgPSBmYWxzZVxuICAgIH0pXG5cbiAgICAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgZnVuYy1uYW1lLW1hdGNoaW5nXG4gICAgY29uZmlndXJlQW5jaG9yRWwgPSBmdW5jdGlvbiBjb25maWd1cmVBbmNob3JFbEZuKFxuICAgICAgY29udGV4dCA9IHByb3BzLmNvbnRleHRNZW51XG4gICAgKSB7XG4gICAgICBpZiAocHJvcHMubm9QYXJlbnRFdmVudCB8fCBhbmNob3JFbC52YWx1ZSA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICAgIC8vIGV2ZXJ5IGxpc3RlbmVyIGlzIHNlbGYtZ2F0aW5nLCBzbyB0aGUgc2FtZSB3aXJpbmcgc2VydmVzIGV2ZXJ5XG4gICAgICAvLyBkZXZpY2Ugd2l0aG91dCBhIGNhcGFiaWxpdHkgc25pZmY6IHRvdWNoc3RhcnQgb25seSBldmVyIGZpcmVzIG9uXG4gICAgICAvLyB0b3VjaCwgaU9TIG5ldmVyIGRlbGl2ZXJzIGEgbmF0aXZlIGNvbnRleHRtZW51LCBhbmQgdGhlIGhpZGVcbiAgICAgIC8vIGhhbmRsZXIgaWdub3JlcyB0b3VjaCBwb2ludGVyczsgdGhlIHRvdWNoSG9sZE93bmVkIGZsYWcgYXJiaXRyYXRlc1xuICAgICAgLy8gd2hlbiBhIHNpbmdsZSBsb25nLXByZXNzIHJlYWNoZXMgYm90aCBtZWNoYW5pc21zXG4gICAgICBjb25zdCBldnRzID0gY29udGV4dFxuICAgICAgICA/IFtcbiAgICAgICAgICAgIFthbmNob3JFbC52YWx1ZSwgJ3RvdWNoc3RhcnQnLCAndG91Y2hIb2xkJywgJ3Bhc3NpdmUnXSxcbiAgICAgICAgICAgIFthbmNob3JFbC52YWx1ZSwgJ3BvaW50ZXJkb3duJywgJ2hpZGUnLCAncGFzc2l2ZSddLFxuICAgICAgICAgICAgW2FuY2hvckVsLnZhbHVlLCAnY29udGV4dG1lbnUnLCAnY29udGV4dENsaWNrJywgJ25vdFBhc3NpdmUnXVxuICAgICAgICAgIF1cbiAgICAgICAgOiBbXG4gICAgICAgICAgICBbYW5jaG9yRWwudmFsdWUsICdjbGljaycsICd0b2dnbGUnLCAncGFzc2l2ZSddLFxuICAgICAgICAgICAgW2FuY2hvckVsLnZhbHVlLCAna2V5dXAnLCAndG9nZ2xlS2V5JywgJ3Bhc3NpdmUnXVxuICAgICAgICAgIF1cblxuICAgICAgLy8gXCJob3ZlclwiIGlzIGRlY2xhcmVkIGJ5IFFNZW51IG9ubHksIHdoaWNoIHN1cHBsaWVzIGJvdGggaGFuZGxlcnNcbiAgICAgIC8vIHRocm91Z2ggYW5jaG9yRXZlbnRzIGFuZCB3aXJlcyB0aGUgcG9wdXAtY29udGVudCBzaWRlIGl0c2VsZjtcbiAgICAgIC8vIGNsaWNrL2tleXVwIHN0YXkgb24gc28gdG91Y2ggYW5kIGtleWJvYXJkIGtlZXAgd29ya2luZ1xuICAgICAgaWYgKCFjb250ZXh0ICYmIHByb3BzLmhvdmVyID09PSB0cnVlKSB7XG4gICAgICAgIGV2dHMucHVzaChcbiAgICAgICAgICBbYW5jaG9yRWwudmFsdWUsICdwb2ludGVyZW50ZXInLCAnaG92ZXJTaG93JywgJ3Bhc3NpdmUnXSxcbiAgICAgICAgICBbYW5jaG9yRWwudmFsdWUsICdwb2ludGVybGVhdmUnLCAnaG92ZXJIaWRlJywgJ3Bhc3NpdmUnXVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGFkZEV2dChhbmNob3JFdmVudHMsICdhbmNob3InLCBldnRzKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHVuY29uZmlndXJlQW5jaG9yRWwoKSB7XG4gICAgY2xlYW5FdnQoYW5jaG9yRXZlbnRzLCAnYW5jaG9yJylcbiAgfVxuXG4gIGZ1bmN0aW9uIGNvbmZpZ3VyZUFuY2hvckFyaWEoKSB7XG4gICAgaWYgKFxuICAgICAgZ2V0UG9wdXBSb2xlID09PSB2b2lkIDAgfHxcbiAgICAgIGFuY2hvckVsLnZhbHVlID09PSBudWxsIHx8XG4gICAgICAvLyBhIGNvbnRleHQgbWVudSBvcGVucyBvbiByaWdodCBjbGljayAvIGxvbmcgdGFwLCBzbyBpdHMgYW5jaG9yIGlzXG4gICAgICAvLyBub3QgYSBjb250cm9sIHRoYXQgdGhlIHVzZXIgY2FuIGV4cGFuZCBhbmQgY29sbGFwc2VcbiAgICAgIHByb3BzLmNvbnRleHRNZW51XG4gICAgKSB7XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBlbCA9IGFuY2hvckVsLnZhbHVlXG5cbiAgICAvLyBhbiBhbmNob3IgdGhhdCBpcyBub3QgYSBjb250cm9sIChhIGJhcmUgPGRpdj4gY29tcHV0ZXMgdG8gdGhlXG4gICAgLy8gXCJnZW5lcmljXCIgcm9sZSkgZ2V0cyBubyBwb3B1cCBBUklBIGF0IGFsbDogYXJpYS1leHBhbmRlZCB3b3VsZCBiZVxuICAgIC8vIGludmFsaWQgb24gaXQgYW5kIGFyaWEtaGFzcG9wdXAgd291bGQgZGVzY3JpYmUgYSBub24tY29udHJvbFxuICAgIGlmICghaXNFeHBhbmRhYmxlQ29udHJvbChlbCkpIHJldHVyblxuXG4gICAgb3duc0V4cGFuZGVkID0gIWVsLmhhc0F0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcpXG4gICAgb3duc0hhc3BvcHVwID0gIWVsLmhhc0F0dHJpYnV0ZSgnYXJpYS1oYXNwb3B1cCcpXG5cbiAgICBpZiAob3duc0V4cGFuZGVkIHx8IG93bnNIYXNwb3B1cCkge1xuICAgICAgYXJpYUVsID0gZWxcbiAgICAgIHVwZGF0ZUFuY2hvckFyaWEoKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZUFuY2hvckFyaWEoKSB7XG4gICAgaWYgKGFyaWFFbCA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICBpZiAob3duc0V4cGFuZGVkKSB7XG4gICAgICBhcmlhRWwuc2V0QXR0cmlidXRlKCdhcmlhLWV4cGFuZGVkJywgc2hvd2luZy52YWx1ZSA/ICd0cnVlJyA6ICdmYWxzZScpXG4gICAgfVxuXG4gICAgaWYgKG93bnNIYXNwb3B1cCkge1xuICAgICAgY29uc3Qgcm9sZSA9IGdldFBvcHVwUm9sZSgpXG5cbiAgICAgIGlmIChPYmplY3QuaGFzT3duKHBvcHVwUm9sZXMsIHJvbGUpKSB7XG4gICAgICAgIGFyaWFFbC5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGFzcG9wdXAnLCByb2xlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXJpYUVsLnJlbW92ZUF0dHJpYnV0ZSgnYXJpYS1oYXNwb3B1cCcpXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gdW5jb25maWd1cmVBbmNob3JBcmlhKCkge1xuICAgIGlmIChhcmlhRWwgPT09IG51bGwpIHJldHVyblxuXG4gICAgaWYgKG93bnNFeHBhbmRlZCkgYXJpYUVsLnJlbW92ZUF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcpXG4gICAgaWYgKG93bnNIYXNwb3B1cCkgYXJpYUVsLnJlbW92ZUF0dHJpYnV0ZSgnYXJpYS1oYXNwb3B1cCcpXG5cbiAgICBhcmlhRWwgPSBudWxsXG4gICAgb3duc0V4cGFuZGVkID0gZmFsc2VcbiAgICBvd25zSGFzcG9wdXAgPSBmYWxzZVxuICB9XG5cbiAgZnVuY3Rpb24gc2V0QW5jaG9yRWwoZWwpIHtcbiAgICBhbmNob3JFbC52YWx1ZSA9IGVsXG4gICAgd2hpbGUgKGFuY2hvckVsLnZhbHVlLmNsYXNzTGlzdC5jb250YWlucygncS1hbmNob3ItLXNraXAnKSkge1xuICAgICAgYW5jaG9yRWwudmFsdWUgPSBhbmNob3JFbC52YWx1ZS5wYXJlbnROb2RlXG4gICAgfVxuICAgIGNvbmZpZ3VyZUFuY2hvckVsKClcbiAgfVxuXG4gIGZ1bmN0aW9uIHBpY2tBbmNob3JFbCgpIHtcbiAgICBzdG9wUGVuZGluZ1NlbGVjdG9yKClcblxuICAgIGlmIChcbiAgICAgIHByb3BzLnRhcmdldCA9PT0gZmFsc2UgfHxcbiAgICAgIHByb3BzLnRhcmdldCA9PT0gJycgfHxcbiAgICAgIHByb3h5LiRlbC5wYXJlbnROb2RlID09PSBudWxsXG4gICAgKSB7XG4gICAgICBhbmNob3JFbC52YWx1ZSA9IG51bGxcbiAgICB9IGVsc2UgaWYgKHByb3BzLnRhcmdldCA9PT0gdHJ1ZSkge1xuICAgICAgc2V0QW5jaG9yRWwocHJveHkuJGVsLnBhcmVudE5vZGUpXG4gICAgfSBlbHNlIHtcbiAgICAgIGxldCBlbCA9IHByb3BzLnRhcmdldCxcbiAgICAgICAgdmFsaWRTZWxlY3RvciA9IGZhbHNlXG5cbiAgICAgIGlmICh0eXBlb2YgcHJvcHMudGFyZ2V0ID09PSAnc3RyaW5nJykge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3Rvcihwcm9wcy50YXJnZXQpXG4gICAgICAgICAgdmFsaWRTZWxlY3RvciA9IHRydWVcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgZWwgPSB2b2lkIDBcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoZWwgIT09IHZvaWQgMCAmJiBlbCAhPT0gbnVsbCkge1xuICAgICAgICBhbmNob3JFbC52YWx1ZSA9IGVsLiRlbCB8fCBlbFxuICAgICAgICBjb25maWd1cmVBbmNob3JFbCgpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhbmNob3JFbC52YWx1ZSA9IG51bGxcblxuICAgICAgICBpZiAodmFsaWRTZWxlY3Rvcikge1xuICAgICAgICAgIHN0YXJ0UGVuZGluZ1NlbGVjdG9yKClcbiAgICAgICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICAgICBgQW5jaG9yOiB0YXJnZXQgXCIke3Byb3BzLnRhcmdldH1cIiBub3QgZm91bmQ7IGl0IGdldHMgcGlja2VkYCArXG4gICAgICAgICAgICAgICcgb25jZSBhIG1hdGNoaW5nIGVsZW1lbnQgaXMgaW50ZXJhY3RlZCB3aXRoIG9yIHRoZSBjb21wb25lbnQgaXMgc2hvd24nXG4gICAgICAgICAgKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnNvbGUuZXJyb3IoYEFuY2hvcjogdGFyZ2V0IFwiJHtwcm9wcy50YXJnZXR9XCIgbm90IGZvdW5kYClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGNvbmZpZ3VyZUFuY2hvckFyaWEoKVxuICB9XG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMuY29udGV4dE1lbnUsXG4gICAgdmFsID0+IHtcbiAgICAgIGlmIChhbmNob3JFbC52YWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICB1bmNvbmZpZ3VyZUFuY2hvckVsKClcbiAgICAgICAgY29uZmlndXJlQW5jaG9yRWwodmFsKVxuXG4gICAgICAgIC8vIGEgY29udGV4dCBtZW51IGFuY2hvciBnZXRzIG5vIHBvcHVwIEFSSUFcbiAgICAgICAgdW5jb25maWd1cmVBbmNob3JBcmlhKClcbiAgICAgICAgY29uZmlndXJlQW5jaG9yQXJpYSgpXG4gICAgICB9XG4gICAgfVxuICApXG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMuaG92ZXIsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGFuY2hvckVsLnZhbHVlICE9PSBudWxsKSB7XG4gICAgICAgIHVuY29uZmlndXJlQW5jaG9yRWwoKVxuICAgICAgICBjb25maWd1cmVBbmNob3JFbCgpXG4gICAgICB9XG4gICAgfVxuICApXG5cbiAgd2F0Y2goXG4gICAgKCkgPT4gcHJvcHMudGFyZ2V0LFxuICAgICgpID0+IHtcbiAgICAgIGlmIChhbmNob3JFbC52YWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICB1bmNvbmZpZ3VyZUFuY2hvckVsKClcbiAgICAgICAgdW5jb25maWd1cmVBbmNob3JBcmlhKClcbiAgICAgIH1cblxuICAgICAgcGlja0FuY2hvckVsKClcbiAgICB9XG4gIClcblxuICB3YXRjaChcbiAgICAoKSA9PiBwcm9wcy5ub1BhcmVudEV2ZW50LFxuICAgIHZhbCA9PiB7XG4gICAgICBpZiAoYW5jaG9yRWwudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgaWYgKHZhbCkge1xuICAgICAgICAgIHVuY29uZmlndXJlQW5jaG9yRWwoKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbmZpZ3VyZUFuY2hvckVsKClcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgKVxuXG4gIGlmIChnZXRQb3B1cFJvbGUgIT09IHZvaWQgMCkge1xuICAgIHdhdGNoKHNob3dpbmcsIHVwZGF0ZUFuY2hvckFyaWEpXG4gIH1cblxuICAvLyB0aGUgbW9kZWwgYnlwYXNzZXMgY2FuU2hvdygpIChpdCBpcyByZXNwZWN0ZWQsIG5vdCBnYXRlZCksIHNvIGEgbGF0ZVxuICAvLyBhbmNob3IgaXMgcXVlcmllZCBiZWZvcmUgdXNlTW9kZWxUb2dnbGUncyBvd24gd2F0Y2hlciAocmVnaXN0ZXJlZFxuICAvLyBhZnRlciB0aGlzIG9uZSBieSBldmVyeSBjb25zdW1lcikgcHJvY2Vzc2VzIHRoZSBzaG93XG4gIHdhdGNoKFxuICAgICgpID0+IHByb3BzLm1vZGVsVmFsdWUsXG4gICAgdmFsID0+IHtcbiAgICAgIGlmICh2YWwgPT09IHRydWUgJiYgYW5jaG9yRWwudmFsdWUgPT09IG51bGwpIHF1ZXJ5UGVuZGluZ1NlbGVjdG9yKClcbiAgICB9XG4gIClcblxuICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgIHBpY2tBbmNob3JFbCgpXG5cbiAgICBpZiAoIWF2b2lkRW1pdCAmJiBwcm9wcy5tb2RlbFZhbHVlICYmIGFuY2hvckVsLnZhbHVlID09PSBudWxsKSB7XG4gICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGZhbHNlKVxuICAgIH1cbiAgfSlcblxuICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgIGlmICh0b3VjaFRpbWVyICE9PSBudWxsKSBjbGVhclRpbWVvdXQodG91Y2hUaW1lcilcbiAgICBzdG9wUGVuZGluZ1NlbGVjdG9yKClcbiAgICB1bmNvbmZpZ3VyZUFuY2hvckVsKClcbiAgICB1bmNvbmZpZ3VyZUFuY2hvckFyaWEoKVxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgYW5jaG9yRWwsXG4gICAgY2FuU2hvdyxcbiAgICBhbmNob3JFdmVudHNcbiAgfVxufVxuIiwiY29uc3QgcGFydHNGaXJzdCA9IFsndG9wJywgJ2NlbnRlcicsICdib3R0b20nXSxcbiAgcGFydHNTZWNvbmQgPSBbJ2xlZnQnLCAnbWlkZGxlJywgJ3JpZ2h0JywgJ3N0YXJ0JywgJ2VuZCddXG5cbi8qKlxuICogRGVjaWRlcyB3aGljaCBvZiB0aGUgdHdvIHBvc2l0aW9uaW5nIGVuZ2luZXMgZHJpdmVzIGEgcG9wdXA6XG4gKiBhbmNob3ItZW5naW5lLmpzIChuYXRpdmUgQ1NTIGFuY2hvciBwb3NpdGlvbmluZywgemVyb1xuICogbGlzdGVuZXJzKSB3aGVyZSB0aGlzIGlzIHRydWUsIGZhbGxiYWNrLWVuZ2luZS5qc1xuICogKG1lYXN1cmUgKyBwaXhlbCBpbnNldHMsIHNjcm9sbCBsaXN0ZW5lcnMpIGV2ZXJ5d2hlcmUgZWxzZS5cbiAqXG4gKiBUaGUgbmF0aXZlIHBhdGggaXMgZGVsaWJlcmF0ZWx5IGdhdGVkIHRvIENocm9taXVtIGVuZ2luZXMgKGlkZW50aWZpZWRcbiAqIHRocm91Z2ggdGhlIENocm9taXVtLW9ubHkgdXNlckFnZW50RGF0YSBBUEkpOiBpdCBpcyB0aGUgb25seSBmYW1pbHlcbiAqIHdoZXJlIHRoZSBhbmNob3IgZW5naW5lIHdhcyB2YWxpZGF0ZWQsIHdoaWxlIHRoZSBmcmVzaCBHZWNrby9XZWJLaXRcbiAqIGltcGxlbWVudGF0aW9ucyAoQmFzZWxpbmUgbmV3bHkgYXZhaWxhYmxlIDIwMjYpIHN0YXkgb24gdGhlIGJhdHRsZVxuICogdGVzdGVkIEpTIGVuZ2luZSwgbGlrZSBldmVyeSBicm93c2VyIHdpdGhvdXQgdGhlIGZlYXR1cmUuXG4gKlxuICogUmVzb2x2ZWQgb25jZSBhdCBpbXBvcnQgKHRoZSB0eXBlb2YgZ3VhcmQgY292ZXJzIERPTS1sZXNzIGltcG9ydHNcbiAqIHN1Y2ggYXMganNkb20sIHdoaWNoIGxhbmRzIG9uIHRoZSBmYWxsYmFjayBlbmdpbmUpOyB0aGUgY29tcG9uZW50XG4gKiB0ZXN0cyByZS1tb2NrIHRoaXMgbW9kdWxlIHdpdGggYSBnZXR0ZXIgdG8gZm9yY2UgdGhlIGZhbGxiYWNrIGVuZ2luZVxuICogcGVyIHRlc3QuXG4gKi9cbmV4cG9ydCBjb25zdCBjc3NBbmNob3JTdXBwb3J0ID1cbiAgX19RVUFTQVJfU1NSX1NFUlZFUl9fIHx8XG4gICh0eXBlb2YgQ1NTICE9PSAndW5kZWZpbmVkJyAmJlxuICAgIG5hdmlnYXRvci51c2VyQWdlbnREYXRhPy5icmFuZHM/LnNvbWUoXG4gICAgICBlbnRyeSA9PiBlbnRyeS5icmFuZCA9PT0gJ0Nocm9taXVtJ1xuICAgICkgPT09IHRydWUgJiZcbiAgICBDU1Muc3VwcG9ydHMoJ3Bvc2l0aW9uLWFuY2hvcjogLS1xJykgJiZcbiAgICBDU1Muc3VwcG9ydHMoJ2p1c3RpZnktc2VsZjogYW5jaG9yLWNlbnRlcicpKVxuXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVQb3NpdGlvbihwb3MpIHtcbiAgY29uc3QgcGFydHMgPSBwb3Muc3BsaXQoJyAnKVxuICBpZiAocGFydHMubGVuZ3RoICE9PSAyKSByZXR1cm4gZmFsc2VcblxuICBpZiAoIXBhcnRzRmlyc3QuaW5jbHVkZXMocGFydHNbMF0pKSB7XG4gICAgY29uc29sZS5lcnJvcihcbiAgICAgICdBbmNob3IvU2VsZiBwb3NpdGlvbiBtdXN0IHN0YXJ0IHdpdGggb25lIG9mIHRvcC9jZW50ZXIvYm90dG9tJ1xuICAgIClcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuICBpZiAoIXBhcnRzU2Vjb25kLmluY2x1ZGVzKHBhcnRzWzFdKSkge1xuICAgIGNvbnNvbGUuZXJyb3IoXG4gICAgICAnQW5jaG9yL1NlbGYgcG9zaXRpb24gbXVzdCBlbmQgd2l0aCBvbmUgb2YgbGVmdC9taWRkbGUvcmlnaHQvc3RhcnQvZW5kJ1xuICAgIClcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIHJldHVybiB0cnVlXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZU9mZnNldCh2YWwpIHtcbiAgaWYgKCF2YWwpIHJldHVybiB0cnVlXG4gIGlmICh2YWwubGVuZ3RoICE9PSAyKSByZXR1cm4gZmFsc2VcbiAgaWYgKHR5cGVvZiB2YWxbMF0gIT09ICdudW1iZXInIHx8IHR5cGVvZiB2YWxbMV0gIT09ICdudW1iZXInKSB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cblxuICByZXR1cm4gdHJ1ZVxufVxuXG5jb25zdCBob3Jpem9udGFsUG9zID0ge1xuICAnc3RhcnQjbHRyJzogJ2xlZnQnLFxuICAnc3RhcnQjcnRsJzogJ3JpZ2h0JyxcbiAgJ2VuZCNsdHInOiAncmlnaHQnLFxuICAnZW5kI3J0bCc6ICdsZWZ0J1xufVxuXG47WydsZWZ0JywgJ21pZGRsZScsICdyaWdodCddLmZvckVhY2gocG9zID0+IHtcbiAgaG9yaXpvbnRhbFBvc1tgJHtwb3N9I2x0cmBdID0gcG9zXG4gIGhvcml6b250YWxQb3NbYCR7cG9zfSNydGxgXSA9IHBvc1xufSlcblxuLy8gYm91bmRlZCBrZXlzcGFjZSAodmFsaWRhdGVkIHBvc2l0aW9ucyB4IGx0ci9ydGwpIG9mIHNoYXJlZCwgcmVhZC1vbmx5XG4vLyBvcmlnaW4gb2JqZWN0cyDigJQgdGhlIGVuZ2luZXMgbmV2ZXIgbXV0YXRlIHRoZW1cbmNvbnN0IHBvc2l0aW9uQ2FjaGUgPSBuZXcgTWFwKClcblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlUG9zaXRpb24ocG9zLCBydGwpIHtcbiAgY29uc3Qga2V5ID0gYCR7cG9zfSMke3J0bCA/ICdydGwnIDogJ2x0cid9YFxuICBsZXQgcmVzID0gcG9zaXRpb25DYWNoZS5nZXQoa2V5KVxuXG4gIGlmIChyZXMgPT09IHZvaWQgMCkge1xuICAgIGNvbnN0IHBhcnRzID0gcG9zLnNwbGl0KCcgJylcbiAgICByZXMgPSB7XG4gICAgICB2ZXJ0aWNhbDogcGFydHNbMF0sXG4gICAgICBob3Jpem9udGFsOiBob3Jpem9udGFsUG9zW2Ake3BhcnRzWzFdfSMke3J0bCA/ICdydGwnIDogJ2x0cid9YF1cbiAgICB9XG4gICAgcG9zaXRpb25DYWNoZS5zZXQoa2V5LCByZXMpXG4gIH1cblxuICByZXR1cm4gcmVzXG59XG5cbi8qKlxuICogVGhlIHBsYWNlbWVudCBkZWNpc2lvbiBib3RoIGVuZ2luZXMgc2hhcmU6IHdoZXRoZXIgdGhlIGludGVuZGVkXG4gKiBwbGFjZW1lbnQgZml0cyB0aGUgdmlld3BvcnQsIG1lYXN1cmVkIG9uY2UgcGVyIHNob3cgKGFuZCBvbiBkZW1hbmRcbiAqIHRocm91Z2ggdXBkYXRlUG9zaXRpb24oKSkuIEEgcGxhY2VtZW50IHRoYXQgb3ZlcmZsb3dzIGdldHMgaXRzXG4gKiBvcmlnaW5zIG1pcnJvcmVkIHRvd2FyZHMgdGhlIHJvb21pZXIgc2lkZSDigJQgdGhlIGFuY2hvcidzIGV4cGFuZGVkIGJveFxuICogZWRnZXMgc3dhcCBzaWRlcyDigJQgdW5sZXNzIHRoZSBpbnRlbmRlZCBzaWRlIGhhcyBhdCBsZWFzdCBhcyBtdWNoIHJvb21cbiAqICh0aGUgcm9vbSBpcyBtZWFzdXJlZCBmcm9tIHRoZSBhbmNob3IgbGluZSBlYWNoIHBsYWNlbWVudCB3b3VsZCB1c2UsXG4gKiBub3QgZnJvbSB0aGUgYW5jaG9yJ3MgZWRnZSBhZ2FpbnN0IHRoZSB2aWV3cG9ydCBtaWRkbGUsIHdoaWNoIHVzZWRcbiAqIHRvIGZsaXAgYW4gYW5jaG9yIHN0cmFkZGxpbmcgdGhlIG1pZGRsZSB0b3dhcmRzIHRoZSBTTUFMTEVSIHNpZGUsXG4gKiAjMTY0NDMpIGFuZCBhIG1heCBzaXplIGNhcHBlZCB0byB0aGF0IHNwYWNlLCB3aGV0aGVyIG9yIG5vdCBpdHNcbiAqIG5hdHVyYWwgc2l6ZSBhbHJlYWR5IGZpdCB0aGVyZTogY29udGVudCBjYW4gZ3JvdyBhZnRlciB0aGlzIHBhc3MsXG4gKiBhbmQgdGhlIGZsaXBwZWQgc2lkZSBoYXMgYWxyZWFkeSBhbmNob3JlZCB0aGUgcG9wdXAncyBmYXIgZWRnZSwgc28gYVxuICogcG9wdXAgbGVmdCB1bmNhcHBlZCB0aGVyZSB3b3VsZCBncm93IHBhc3QgdGhlIG9wcG9zaXRlIHZpZXdwb3J0IGVkZ2VcbiAqIHdpdGggbm8gc2Nyb2xsIHBvc2l0aW9uIGFibGUgdG8gcmV2ZWFsIHRoZSBvdmVyZmxvdyAoIzE4NTM2KS4gVGhlIGNhcFxuICogaXMgdGhlIGZyYWN0aW9uYWwgc3BhY2UgaXRzZWxmIChnZXRCb3VuZGluZ0NsaWVudFJlY3QpLCBuZXZlciB0aGVcbiAqIHBvcHVwJ3Mgb3duIG1lYXN1cmVkIHNpemUsIHNvIGl0IG5ldmVyIHJvdW5kcyBhIGZyYWN0aW9uYWwgbmF0dXJhbFxuICogc2l6ZSBkb3duIChvZmZzZXRXaWR0aC9vZmZzZXRIZWlnaHQgYXJlIGludGVnZXJzKSBhbmQgd3JhcHMgb3JcbiAqIHNjcm9sbHMgY29udGVudCB0aGF0IGZpdCBiZWZvcmUgdGhlIGZsaXA7IGFuZCBpdCBpcyBjb21iaW5lZCAoQ1NTXG4gKiBtaW4oKSkgd2l0aCB0aGUgYm91bmQgdGhlIHBvcHVwIGFscmVhZHkgaGFzLCByZWFkIGFzIHRoZSBjb21wdXRlZFxuICogbWF4IHNpemUgb25jZSB0aGUgcHJldmlvdXMgY2FwcyBhcmUgbGlmdGVkOiBhIG1heC1oZWlnaHQvbWF4LXdpZHRoXG4gKiBwcm9wLCB0aGUgcG9wdXBzJyBvd24gc3R5bGVzaGVldCBjZWlsaW5ncyBvciB0aGUgYXBwJ3MgQ1NTLiBBbiBpbmxpbmVcbiAqIGNhcCByZXBsYWNlcyB0aGVtIGFsbCwgc28gYSBmbGlwIHRvd2FyZHMgYSBzaWRlIHJvb21pZXIgdGhhbiB0aGF0XG4gKiBib3VuZCB3b3VsZCBvdGhlcndpc2Ugd2lkZW4gdGhlIHBvcHVwIHBhc3QgaXQuIEhvdyB0aGUgcmV0dXJuZWRcbiAqIG9yaWdpbnMvY2FwcyBhcmUgdGhlbiBFWFBSRVNTRUQgaXMgdGhlIGVuZ2luZXMnXG4gKiBidXNpbmVzczogYW5jaG9yKCkgaW5zZXRzIG9uIHRoZSBuYXRpdmUgZW5naW5lLCBwaXhlbCBpbnNldHMgb24gdGhlXG4gKiBmYWxsYmFjazsgZWl0aGVyIHdheSB0aGUgcG9wdXAga2VlcHMgdHJhY2tpbmcgaXRzIGFuY2hvciBhbmQgb25seSB0aGVcbiAqIGZsaXAvY2FwIGRlY2lzaW9uIGl0c2VsZiBpcyBmcm96ZW4gYXQgbWVhc3VyZSB0aW1lLiBUaGUgZWxlbWVudCBkb2VzXG4gKiBsZWF2ZSB0aGUgcGFzcyBhbHJlYWR5IGF0IHRoZSBkZWNpZGVkIGNhcHMgdGhvdWdoOiBtZWFzdXJpbmcgbGlmdHNcbiAqIHRoZW0sIGNvbnRlbnQgdGhhdCB0aGVuIGZpdHMgaGFzIGl0cyBzY3JvbGwgb2Zmc2V0IGNsYW1wZWQgdG8gMCBieVxuICogbGF5b3V0LCBhbmQgdGhlIGVuZ2luZXMgcmVzdG9yZSB0aGUgb2Zmc2V0IHJpZ2h0IGFmdGVyIHRoZSBwYXNzXG4gKiAoIzE4NTM0KSwgd2hpY2ggbmVlZHMgdGhlIHBvcHVwIHNjcm9sbGFibGUgYWdhaW4gYnkgdGhlbiAodGhlIG5hdGl2ZVxuICogZW5naW5lJ3Mgb3duIGV4cHJlc3Npb24gb2YgdGhlIGNhcHMgb25seSBsYW5kcyBvbiB0aGUgbmV4dCByZW5kZXIpLlxuICpcbiAqIEEgXCJjZW50ZXJcIi9cIm1pZGRsZVwiIHNlbGYgb3JpZ2luIGF4aXMgaXMgc2tpcHBlZDogd2hlbiBpdHMgYW5jaG9yIGxpbmVcbiAqIGlzIGNlbnRlcmVkIHRvbyBpdCBjbGFtcHMgYXQgdGhlIHZpZXdwb3J0IGVkZ2VzIGluc3RlYWQgKG5hdGl2ZWx5IHZpYVxuICogYW5jaG9yLWNlbnRlciwgbWlycm9yZWQgYnkgdGhlIGZhbGxiYWNrIGVuZ2luZSksIG90aGVyd2lzZSBpdCBpcyBhXG4gKiBuaWNoZSBjb21iaW5hdGlvbiBub3Qgd29ydGggdGhlIGhhbmRsaW5nLlxuICovXG5leHBvcnQgZnVuY3Rpb24gYXBwbHlCb3VuZGFyeSh7XG4gIGVsLFxuICBhbmNob3JFbCxcbiAgYW5jaG9yT3JpZ2luLFxuICBzZWxmT3JpZ2luLFxuICBvZmZzZXQsXG4gIGNvdmVyLFxuICBtYXhIZWlnaHQsXG4gIG1heFdpZHRoXG59KSB7XG4gIC8vIG5hdHVyYWwgc2l6ZTogbGlmdCBhIHByZXZpb3VzIHBhc3MnIGNhcHMgYmVmb3JlIG1lYXN1cmluZywgd2hpbGVcbiAgLy8gdGhlIG1heC1oZWlnaHQvbWF4LXdpZHRoIHByb3BzIGxlZ2l0aW1hdGVseSBib3VuZCB0aGUgbmF0dXJhbCBzaXplO1xuICAvLyBhbHNvIHRoZSBpbml0aWFsIHJlbmRlciBpcyBrZXB0IGludmlzaWJsZSB1bnRpbCB0aGlzIHBhc3MgcmFuLlxuICAvLyBUaGUgcG9wdXBzJyBgd2lkdGg6IG1heC1jb250ZW50YCBDU1Mga2VlcHMgdGhlIG1lYXN1cmVtZW50IGhvbmVzdFxuICAvLyB3aGlsZSBhbiBpbnNldCBpcyBhbHJlYWR5IGxpdmUgKGFuIGFuY2hvcigpIG9yIHBpeGVsIGxlZnQvdG9wIGZyb21cbiAgLy8gdGhlIGludGVuZGVkIHBsYWNlbWVudCk6IGEgc2hyaW5rLXRvLWZpdCBib3ggd291bGQgc3F1ZWV6ZSBpbnRvIHRoZVxuICAvLyBpbnNldC1tb2RpZmllZCBjb250YWluaW5nIGJsb2NrIG5lYXIgdGhlIGZhciB2aWV3cG9ydCBlZGdlIGFuZCB0aGVcbiAgLy8gc3F1ZWV6ZWQgd2lkdGggd291bGQgdGhlbiBiZSBmcm96ZW4gYXMgdGhlIGNhcCAoIzE4NTMzKVxuICBlbC5zdHlsZS5tYXhIZWlnaHQgPSBtYXhIZWlnaHQgfHwgJydcbiAgZWwuc3R5bGUubWF4V2lkdGggPSBtYXhXaWR0aCB8fCAnJ1xuICBlbC5zdHlsZS52aXNpYmlsaXR5ID0gJydcblxuICBjb25zdCB7IG9mZnNldFdpZHRoOiB3aWR0aCwgb2Zmc2V0SGVpZ2h0OiBoZWlnaHQgfSA9IGVsXG4gIC8vIHRoZSBib3VuZCB0aGUgcG9wdXAgaGFzIHdpdGhvdXQgYSBjYXAgKHByb3AsIHN0eWxlc2hlZXQsIGFwcCBDU1MpXG4gIGNvbnN0IGJvdW5kID0gZ2V0Q29tcHV0ZWRTdHlsZShlbClcbiAgY29uc3QgcmVjdCA9IGFuY2hvckVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gIGNvbnN0IFtveCwgb3ldID0gb2Zmc2V0ICE9PSB2b2lkIDAgJiYgY292ZXIgIT09IHRydWUgPyBvZmZzZXQgOiBbMCwgMF1cblxuICAvLyB0aGUgb2Zmc2V0LWV4cGFuZGVkIGFuY2hvciBib3hcbiAgY29uc3QgQSA9IHtcbiAgICB0b3A6IHJlY3QudG9wIC0gb3ksXG4gICAgYm90dG9tOiByZWN0LmJvdHRvbSArIG95LFxuICAgIGNlbnRlcjogcmVjdC50b3AgKyAocmVjdC5ib3R0b20gLSByZWN0LnRvcCkgLyAyLFxuICAgIGxlZnQ6IHJlY3QubGVmdCAtIG94LFxuICAgIHJpZ2h0OiByZWN0LnJpZ2h0ICsgb3gsXG4gICAgbWlkZGxlOiByZWN0LmxlZnQgKyAocmVjdC5yaWdodCAtIHJlY3QubGVmdCkgLyAyXG4gIH1cbiAgY29uc3QgeyBjbGllbnRXaWR0aDogVlcsIGNsaWVudEhlaWdodDogVkggfSA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudFxuXG4gIGNvbnN0IHJlcyA9IHtcbiAgICBhbmNob3JPcmlnaW4sXG4gICAgc2VsZk9yaWdpbixcbiAgICBtYXhIZWlnaHQ6IG51bGwsXG4gICAgbWF4V2lkdGg6IG51bGxcbiAgfVxuICBsZXQgYXYgPSBhbmNob3JPcmlnaW4udmVydGljYWwsXG4gICAgc3YgPSBzZWxmT3JpZ2luLnZlcnRpY2FsLFxuICAgIGFoID0gYW5jaG9yT3JpZ2luLmhvcml6b250YWwsXG4gICAgc2ggPSBzZWxmT3JpZ2luLmhvcml6b250YWwsXG4gICAgY2hhbmdlZCA9IGZhbHNlXG5cbiAgaWYgKHN2ICE9PSAnY2VudGVyJykge1xuICAgIGNvbnN0IHRvcCA9IEFbYXZdIC0gKHN2ID09PSAnYm90dG9tJyA/IGhlaWdodCA6IDApXG5cbiAgICBpZiAodG9wIDwgMCB8fCB0b3AgKyBoZWlnaHQgPiBWSCkge1xuICAgICAgY2hhbmdlZCA9IHRydWVcblxuICAgICAgLy8gdGhlIHR3byBwbGFjZW1lbnRzIG9mIHRoaXMgYXhpczogcG9wdXAgdG9wIGVkZ2UgYXQgdGhlIFwiYmVsb3dcIlxuICAgICAgLy8gbGluZSBvciBwb3B1cCBib3R0b20gZWRnZSBhdCB0aGUgXCJhYm92ZVwiIGxpbmUgKG9uZSBvZiB0aGVtIGlzXG4gICAgICAvLyB0aGUgaW50ZW5kZWQgcGxhY2VtZW50KTsgdGhlIHJvb21pZXIgb25lIHdpbnMsIHRoZSBpbnRlbmRlZFxuICAgICAgLy8gb25lIG9uIGEgdGllICgjMTY0NDMpXG4gICAgICBjb25zdCBbYXZCZWxvdywgYXZBYm92ZV0gPVxuICAgICAgICBhdiA9PT0gJ2NlbnRlcidcbiAgICAgICAgICA/IFsnY2VudGVyJywgJ2NlbnRlciddXG4gICAgICAgICAgOiBhdiA9PT0gc3ZcbiAgICAgICAgICAgID8gWyd0b3AnLCAnYm90dG9tJ11cbiAgICAgICAgICAgIDogWydib3R0b20nLCAndG9wJ11cbiAgICAgIGNvbnN0IHNwYWNlQmVsb3cgPSBWSCAtIE1hdGgubWF4KDAsIEFbYXZCZWxvd10pXG4gICAgICBjb25zdCBzcGFjZUFib3ZlID0gTWF0aC5taW4oVkgsIEFbYXZBYm92ZV0pXG4gICAgICBsZXQgc3BhY2VcblxuICAgICAgaWYgKHN2ID09PSAndG9wJyA/IHNwYWNlQmVsb3cgPj0gc3BhY2VBYm92ZSA6IHNwYWNlQmVsb3cgPiBzcGFjZUFib3ZlKSB7XG4gICAgICAgIGF2ID0gYXZCZWxvd1xuICAgICAgICBzdiA9ICd0b3AnXG4gICAgICAgIHNwYWNlID0gc3BhY2VCZWxvd1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXYgPSBhdkFib3ZlXG4gICAgICAgIHN2ID0gJ2JvdHRvbSdcbiAgICAgICAgc3BhY2UgPSBzcGFjZUFib3ZlXG4gICAgICB9XG5cbiAgICAgIC8vIGNvbWJpbmVkIHRocm91Z2ggQ1NTIG1pbigpLCBuZXZlciBKUyAodGhlIGJvdW5kIG1heSBiZSBhbnkgQ1NTXG4gICAgICAvLyBsZW5ndGgpLCBzbyBhIHNtYWxsZXIgYm91bmQgc3RheXMgaW4gZm9yY2UgaW5zdGVhZCBvZiBiZWluZ1xuICAgICAgLy8gd2lkZW5lZCBiYWNrIHRvIGBzcGFjZWAgKCMxODUzNilcbiAgICAgIHJlcy5tYXhIZWlnaHQgPVxuICAgICAgICBib3VuZC5tYXhIZWlnaHQgPT09ICdub25lJ1xuICAgICAgICAgID8gYCR7c3BhY2V9cHhgXG4gICAgICAgICAgOiBgbWluKCR7c3BhY2V9cHgsICR7Ym91bmQubWF4SGVpZ2h0fSlgXG4gICAgfVxuICB9XG5cbiAgaWYgKHNoICE9PSAnbWlkZGxlJykge1xuICAgIGNvbnN0IGxlZnQgPSBBW2FoXSAtIChzaCA9PT0gJ3JpZ2h0JyA/IHdpZHRoIDogMClcblxuICAgIGlmIChsZWZ0IDwgMCB8fCBsZWZ0ICsgd2lkdGggPiBWVykge1xuICAgICAgY2hhbmdlZCA9IHRydWVcblxuICAgICAgY29uc3QgW2FoUmlnaHQsIGFoTGVmdF0gPVxuICAgICAgICBhaCA9PT0gJ21pZGRsZSdcbiAgICAgICAgICA/IFsnbWlkZGxlJywgJ21pZGRsZSddXG4gICAgICAgICAgOiBhaCA9PT0gc2hcbiAgICAgICAgICAgID8gWydsZWZ0JywgJ3JpZ2h0J11cbiAgICAgICAgICAgIDogWydyaWdodCcsICdsZWZ0J11cbiAgICAgIGNvbnN0IHNwYWNlUmlnaHQgPSBWVyAtIE1hdGgubWF4KDAsIEFbYWhSaWdodF0pXG4gICAgICBjb25zdCBzcGFjZUxlZnQgPSBNYXRoLm1pbihWVywgQVthaExlZnRdKVxuICAgICAgbGV0IHNwYWNlXG5cbiAgICAgIGlmIChzaCA9PT0gJ2xlZnQnID8gc3BhY2VSaWdodCA+PSBzcGFjZUxlZnQgOiBzcGFjZVJpZ2h0ID4gc3BhY2VMZWZ0KSB7XG4gICAgICAgIGFoID0gYWhSaWdodFxuICAgICAgICBzaCA9ICdsZWZ0J1xuICAgICAgICBzcGFjZSA9IHNwYWNlUmlnaHRcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFoID0gYWhMZWZ0XG4gICAgICAgIHNoID0gJ3JpZ2h0J1xuICAgICAgICBzcGFjZSA9IHNwYWNlTGVmdFxuICAgICAgfVxuXG4gICAgICByZXMubWF4V2lkdGggPVxuICAgICAgICBib3VuZC5tYXhXaWR0aCA9PT0gJ25vbmUnXG4gICAgICAgICAgPyBgJHtzcGFjZX1weGBcbiAgICAgICAgICA6IGBtaW4oJHtzcGFjZX1weCwgJHtib3VuZC5tYXhXaWR0aH0pYFxuICAgIH1cbiAgfVxuXG4gIGlmIChjaGFuZ2VkKSB7XG4gICAgcmVzLmFuY2hvck9yaWdpbiA9IHsgdmVydGljYWw6IGF2LCBob3Jpem9udGFsOiBhaCB9XG4gICAgcmVzLnNlbGZPcmlnaW4gPSB7IHZlcnRpY2FsOiBzdiwgaG9yaXpvbnRhbDogc2ggfVxuICB9XG5cbiAgaWYgKHJlcy5tYXhIZWlnaHQgIT09IG51bGwpIGVsLnN0eWxlLm1heEhlaWdodCA9IHJlcy5tYXhIZWlnaHRcbiAgaWYgKHJlcy5tYXhXaWR0aCAhPT0gbnVsbCkgZWwuc3R5bGUubWF4V2lkdGggPSByZXMubWF4V2lkdGhcblxuICByZXR1cm4gcmVzXG59XG5cbi8qKlxuICogVGhlIG9mZnNldCBhIHBvaW50LW1vZGUgYXhpcyBhcHBsaWVzOiB1bmxpa2UgYm94IG1vZGUsIHdoZXJlIHRoZVxuICogb2Zmc2V0IGV4cGFuZHMgdGhlIGFuY2hvcidzIGJveCwgaGVyZSBpdCBkaXNwbGFjZXMgdGhlIHBvcHVwIGZyb20gdGhlXG4gKiBwb2ludCBpbiB0aGUgZGlyZWN0aW9uIHRoZSBwb3B1cCBncm93cywgc28gaXQgY2xlYXJzIHRoZSBwb2ludGVyIG9uXG4gKiB3aGljaGV2ZXIgc2lkZSBpdCBvcGVucy4gQSBjZW50ZXJlZCBheGlzIHN0cmFkZGxlcyB0aGUgcG9pbnQgYW5kIGhhc1xuICogbm8gZ3Jvd3RoIGRpcmVjdGlvbiwgc28gaXQgdGFrZXMgdGhlIHBvc2l0aXZlIG9uZSwgd2hlcmUgYSBjdXJzb3JcbiAqIGdseXBoJ3MgYm9keSBzaXRzIHJlbGF0aXZlIHRvIGl0cyBob3RzcG90LlxuICovXG5leHBvcnQgZnVuY3Rpb24gcG9pbnRPZmZzZXQoc2VsZiwgb2Zmc2V0KSB7XG4gIHJldHVybiBzZWxmID09PSAnYm90dG9tJyB8fCBzZWxmID09PSAncmlnaHQnID8gLW9mZnNldCA6IG9mZnNldFxufVxuXG4vKipcbiAqIFBvaW50LW1vZGUgY29tcGFuaW9uIG9mIGFwcGx5Qm91bmRhcnksIGZvciBhIHBvcHVwIG9wZW5pbmcgZnJvbSBhXG4gKiBjb29yZGluYXRlIGluc2lkZSBpdHMgYW5jaG9yICh0b3VjaCBwb3NpdGlvbiAvIGN1cnNvciBwb3NpdGlvbiAvXG4gKiBjb250ZXh0IG1lbnUpOiBhbiBvdmVyZmxvd2luZyBzaWRlIG1pcnJvcnMgYXJvdW5kIHRoZSBwb2ludCwgd2hpY2hcbiAqIHN0YXlzIHB1dCBiZWNhdXNlIHRoZSBvZmZzZXQgcmUtc2lnbnMgaXRzZWxmIHdpdGggdGhlIGZsaXBwZWQgb3JpZ2luLlxuICogQSBjZW50ZXIvbWlkZGxlIHNlbGYgb3JpZ2luIGF4aXMgaGFzIG5vIG90aGVyIHNpZGUgdG8gbWlycm9yIHRvIGFuZFxuICogc2hpZnRzIHRvIHN0YXkgaW5zaWRlIHRoZSB2aWV3cG9ydCBpbnN0ZWFkLCBtaXJyb3Jpbmcgd2hhdFxuICogYXBwbHlCb3VuZGFyeSdzIGNlbnRlcmVkIGF4ZXMgZ2V0IG5hdGl2ZWx5IGZyb20gYW5jaG9yLWNlbnRlci5cbiAqIFJldHVybnMgbnVsbCB3aGlsZSB0aGUgcGxhY2VtZW50IG5lZWRzIG5vIGNvcnJlY3Rpb24sIG90aGVyd2lzZSB0aGVcbiAqIHJlc29sdmVkIHNlbGZPcmlnaW4gcGx1cyB0aGUgcG9pbnQgKG9ubHkgYSBjZW50ZXJlZCBheGlzIG1vdmVzIGl0KS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5UG9pbnRCb3VuZGFyeSh7XG4gIGVsLFxuICBhbmNob3JFbCxcbiAgcG9pbnQsXG4gIHNlbGZPcmlnaW4sXG4gIG9mZnNldFxufSkge1xuICBjb25zdCB7IG9mZnNldFdpZHRoOiB3aWR0aCwgb2Zmc2V0SGVpZ2h0OiBoZWlnaHQgfSA9IGVsXG4gIGNvbnN0IHJlY3QgPSBhbmNob3JFbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBjb25zdCB7IGNsaWVudFdpZHRoOiBWVywgY2xpZW50SGVpZ2h0OiBWSCB9ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50XG4gIGNvbnN0IFtveCA9IDAsIG95ID0gMF0gPSBvZmZzZXQgPz8gW11cbiAgbGV0IHsgdmVydGljYWwsIGhvcml6b250YWwgfSA9IHNlbGZPcmlnaW5cbiAgY29uc3QgcmVzID0geyB0b3A6IHBvaW50LnRvcCwgbGVmdDogcG9pbnQubGVmdCB9XG4gIGxldCBjaGFuZ2VkID0gZmFsc2VcblxuICBjb25zdCBsaW5lWSA9IHJlY3QudG9wICsgcG9pbnQudG9wICsgcG9pbnRPZmZzZXQodmVydGljYWwsIG95KVxuXG4gIGlmICh2ZXJ0aWNhbCA9PT0gJ2NlbnRlcicpIHtcbiAgICBjb25zdCB0b3AgPSBsaW5lWSAtIGhlaWdodCAvIDJcbiAgICBjb25zdCBzaGlmdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKHRvcCwgVkggLSBoZWlnaHQpKSAtIHRvcFxuXG4gICAgaWYgKHNoaWZ0ICE9PSAwKSB7XG4gICAgICByZXMudG9wICs9IHNoaWZ0XG4gICAgICBjaGFuZ2VkID0gdHJ1ZVxuICAgIH1cbiAgfSBlbHNlIGlmICh2ZXJ0aWNhbCA9PT0gJ3RvcCcgJiYgbGluZVkgKyBoZWlnaHQgPiBWSCkge1xuICAgIHZlcnRpY2FsID0gJ2JvdHRvbSdcbiAgICBjaGFuZ2VkID0gdHJ1ZVxuICB9IGVsc2UgaWYgKHZlcnRpY2FsID09PSAnYm90dG9tJyAmJiBsaW5lWSAtIGhlaWdodCA8IDApIHtcbiAgICB2ZXJ0aWNhbCA9ICd0b3AnXG4gICAgY2hhbmdlZCA9IHRydWVcbiAgfVxuXG4gIGNvbnN0IGxpbmVYID0gcmVjdC5sZWZ0ICsgcG9pbnQubGVmdCArIHBvaW50T2Zmc2V0KGhvcml6b250YWwsIG94KVxuXG4gIGlmIChob3Jpem9udGFsID09PSAnbWlkZGxlJykge1xuICAgIGNvbnN0IGxlZnQgPSBsaW5lWCAtIHdpZHRoIC8gMlxuICAgIGNvbnN0IHNoaWZ0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4obGVmdCwgVlcgLSB3aWR0aCkpIC0gbGVmdFxuXG4gICAgaWYgKHNoaWZ0ICE9PSAwKSB7XG4gICAgICByZXMubGVmdCArPSBzaGlmdFxuICAgICAgY2hhbmdlZCA9IHRydWVcbiAgICB9XG4gIH0gZWxzZSBpZiAoaG9yaXpvbnRhbCA9PT0gJ2xlZnQnICYmIGxpbmVYICsgd2lkdGggPiBWVykge1xuICAgIGhvcml6b250YWwgPSAncmlnaHQnXG4gICAgY2hhbmdlZCA9IHRydWVcbiAgfSBlbHNlIGlmIChob3Jpem9udGFsID09PSAncmlnaHQnICYmIGxpbmVYIC0gd2lkdGggPCAwKSB7XG4gICAgaG9yaXpvbnRhbCA9ICdsZWZ0J1xuICAgIGNoYW5nZWQgPSB0cnVlXG4gIH1cblxuICByZXR1cm4gY2hhbmdlZCA/IHsgc2VsZk9yaWdpbjogeyB2ZXJ0aWNhbCwgaG9yaXpvbnRhbCB9LCBwb2ludDogcmVzIH0gOiBudWxsXG59XG5cbi8qKlxuICogQm90aCBlbmdpbmVzJyBib3VuZGFyeSBwYXNzIG1lYXN1cmVzIHdpdGggdGhlIHNpemUgY2FwcyBsaWZ0ZWQsIHdoaWNoXG4gKiBjbGFtcHMgdGhlIHNjcm9sbCBvZmZzZXQgb2YgY29udGVudCB0aGF0IGZpdHMgbWVhbndoaWxlICgjMTg1MzQpO1xuICogdGhleSBwdXQgaXQgYmFjayByaWdodCBhZnRlci5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlc3RvcmVTY3JvbGwoZWwsIHNjcm9sbFRvcCwgc2Nyb2xsTGVmdCkge1xuICBpZiAoZWwuc2Nyb2xsVG9wICE9PSBzY3JvbGxUb3ApIGVsLnNjcm9sbFRvcCA9IHNjcm9sbFRvcFxuICBpZiAoZWwuc2Nyb2xsTGVmdCAhPT0gc2Nyb2xsTGVmdCkgZWwuc2Nyb2xsTGVmdCA9IHNjcm9sbExlZnRcbn1cbiIsIi8qKlxuICogVGhlIG5hdGl2ZSBwb3NpdGlvbmluZyBlbmdpbmU6IGV4cHJlc3NlcyBhIHBvcHVwJ3MgcGxhY2VtZW50IHRocm91Z2hcbiAqIENTUyBhbmNob3IgcG9zaXRpb25pbmcgKHBvc2l0aW9uLWFuY2hvciArIGFuY2hvcigpL2FuY2hvci1zaXplKClcbiAqIGluc2V0cyksIHNvIHRoZSBicm93c2VyIGtlZXBzIGl0IGdsdWVkIHRvIGl0cyBhbmNob3IgdGhyb3VnaCBhbnlcbiAqIHNjcm9sbCwgbGF5b3V0IHNoaWZ0LCByZXNpemUgb3IgYW5pbWF0aW9uIHdpdGggemVybyBsaXN0ZW5lcnMuXG4gKlxuICogT25seSB1c2VkIHdoZXJlIGNvcmUuanMnIGNzc0FuY2hvclN1cHBvcnQgc2F5cyBzbztcbiAqIGV2ZXJ5IG90aGVyIGJyb3dzZXIgcnVucyBmYWxsYmFjay1lbmdpbmUuanMgaW5zdGVhZC5cbiAqL1xuXG5pbXBvcnQgeyBjb21wdXRlZCwgcmVmIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQge1xuICBhcHBseUJvdW5kYXJ5LFxuICBhcHBseVBvaW50Qm91bmRhcnksXG4gIHBvaW50T2Zmc2V0LFxuICByZXN0b3JlU2Nyb2xsXG59IGZyb20gJy4vY29yZS5qcydcblxuLyoqXG4gKiBUaGUgYnJvd3NlciB0cmFja3MgYSBDU1MgYW5jaG9yIGZvciB1cywgYnV0IGBhbmNob3ItbmFtZWAgbXVzdCBsaXZlIG9uXG4gKiB0aGUgYW5jaG9yIGVsZW1lbnQgaXRzZWxmLCB3aGljaCBpcyBhcHAtb3duZWQgRE9NLiBQb3B1cHMgdGhlcmVmb3JlXG4gKiBib3Jyb3cgdGhlIGVsZW1lbnQgdGhyb3VnaCB0aGlzIHJlZmNvdW50ZWQgcmVnaXN0cnk6IHRoZSBmaXJzdCBwb3B1cFxuICogb24gYW4gZWxlbWVudCBuYW1lcyBpdCwgbGF0ZXIgb25lcyByZXVzZSB0aGUgbmFtZSwgYW5kIHRoZSBsYXN0IG9uZVxuICogb3V0IHJlc3RvcmVzIHdoYXRldmVyIGlubGluZSB2YWx1ZSB0aGUgYXBwIGhhZCB0aGVyZS5cbiAqL1xuY29uc3QgYW5jaG9yTmFtZXMgPSBuZXcgTWFwKClcbmxldCBhbmNob3JVaWQgPSAwXG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRBbmNob3JOYW1lKGVsKSB7XG4gIGxldCBlbnRyeSA9IGFuY2hvck5hbWVzLmdldChlbClcblxuICBpZiAoZW50cnkgPT09IHZvaWQgMCkge1xuICAgIGVudHJ5ID0ge1xuICAgICAgbmFtZTogYC0tcS1wZS0keysrYW5jaG9yVWlkfWAsXG4gICAgICBjb3VudDogMCxcbiAgICAgIHByZXY6IGVsLnN0eWxlLmdldFByb3BlcnR5VmFsdWUoJ2FuY2hvci1uYW1lJylcbiAgICB9XG4gICAgYW5jaG9yTmFtZXMuc2V0KGVsLCBlbnRyeSlcbiAgICBlbC5zdHlsZS5zZXRQcm9wZXJ0eSgnYW5jaG9yLW5hbWUnLCBlbnRyeS5uYW1lKVxuICB9XG5cbiAgZW50cnkuY291bnQrK1xuICByZXR1cm4gZW50cnkubmFtZVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtb3ZlQW5jaG9yTmFtZShlbCkge1xuICBjb25zdCBlbnRyeSA9IGFuY2hvck5hbWVzLmdldChlbClcbiAgaWYgKGVudHJ5ID09PSB2b2lkIDApIHJldHVyblxuXG4gIGVudHJ5LmNvdW50LS1cbiAgaWYgKGVudHJ5LmNvdW50ID09PSAwKSB7XG4gICAgYW5jaG9yTmFtZXMuZGVsZXRlKGVsKVxuXG4gICAgaWYgKGVudHJ5LnByZXYgPT09ICcnKSB7XG4gICAgICBlbC5zdHlsZS5yZW1vdmVQcm9wZXJ0eSgnYW5jaG9yLW5hbWUnKVxuICAgIH0gZWxzZSB7XG4gICAgICBlbC5zdHlsZS5zZXRQcm9wZXJ0eSgnYW5jaG9yLW5hbWUnLCBlbnRyeS5wcmV2KVxuICAgIH1cbiAgfVxufVxuXG5jb25zdCBhbmNob3JMaW5lID0ge1xuICB0b3A6ICd0b3AnLFxuICBjZW50ZXI6ICdjZW50ZXInLFxuICBib3R0b206ICdib3R0b20nLFxuICBsZWZ0OiAnbGVmdCcsXG4gIG1pZGRsZTogJ2NlbnRlcicsXG4gIHJpZ2h0OiAncmlnaHQnXG59XG5cbmZ1bmN0aW9uIGNhbGNFeHByKGxpbmUsIGRlbHRhKSB7XG4gIHJldHVybiBkZWx0YSA9PT0gMFxuICAgID8gYGFuY2hvcigke2xpbmV9KWBcbiAgICA6IGBjYWxjKGFuY2hvcigke2xpbmV9KSAke2RlbHRhID4gMCA/ICcrJyA6ICctJ30gJHtNYXRoLmFicyhkZWx0YSl9cHgpYFxufVxuXG4vKipcbiAqIE9uZSBheGlzIG9mIHRoZSBwb3NpdGlvbmluZyByZWNpcGUuIFdyaXRpbmcgdGhlIHByaW1hcnkgaW5zZXQgZnJvbSB0aGVcbiAqIGF4aXMgc3RhcnQgKHRvcC9sZWZ0KSBtYWtlcyB0aGUgYm94IGdyb3cgdG93YXJkcyB0aGUgYXhpcyBlbmQgYW5kIHZpY2VcbiAqIHZlcnNhOyBhIFwiY2VudGVyXCIgc2VsZiBvcmlnaW4gd2l0aCBhIG1hdGNoaW5nIFwiY2VudGVyXCIgYW5jaG9yIGxpbmUgdXNlc1xuICogbmF0aXZlIGNsYW1wZWQgY2VudGVyaW5nIChhbmNob3ItY2VudGVyKSwgd2hpbGUgYSBcImNlbnRlclwiIHNlbGYgb24gYW5cbiAqIGVkZ2UgbGluZSBmYWxscyBiYWNrIHRvIGEgLTUwJSB0cmFuc2xhdGUuXG4gKlxuICogYG9mZnNldGAgcHVzaGVzIHRoZSBhbmNob3IgbGluZSBvdXR3YXJkcywgZXhhY3RseSBsaWtlIHRoZSBmYWxsYmFja1xuICogZW5naW5lJ3MgdmlydHVhbCBhbmNob3ItcmVjdCBleHBhbnNpb246IGVkZ2UgbGluZXMgbW92ZSBieSB0aGUgb2Zmc2V0LFxuICogY2VudGVyIGxpbmVzIGRvbid0IG1vdmUgYXQgYWxsLlxuICovXG5mdW5jdGlvbiBhcHBseUF4aXMoc3R5bGUsIHsgbGluZSwgc2VsZiwgb2Zmc2V0LCBzdGFydCwgZW5kLCBhbGlnblByb3AgfSkge1xuICBpZiAoc2VsZiA9PT0gJ2NlbnRlcicgfHwgc2VsZiA9PT0gJ21pZGRsZScpIHtcbiAgICBpZiAobGluZSA9PT0gJ2NlbnRlcicgfHwgbGluZSA9PT0gJ21pZGRsZScpIHtcbiAgICAgIHN0eWxlW3N0YXJ0XSA9ICcwcHgnXG4gICAgICBzdHlsZVtlbmRdID0gJzBweCdcbiAgICAgIHN0eWxlW2FsaWduUHJvcF0gPSAnYW5jaG9yLWNlbnRlcidcbiAgICAgIHJldHVybiBmYWxzZVxuICAgIH1cblxuICAgIHN0eWxlW3N0YXJ0XSA9IGNhbGNFeHByKGFuY2hvckxpbmVbbGluZV0sIDApXG4gICAgcmV0dXJuIHRydWVcbiAgfVxuXG4gIGNvbnN0IGdyb3dzRnJvbVN0YXJ0ID0gc2VsZiA9PT0gJ3RvcCcgfHwgc2VsZiA9PT0gJ2xlZnQnXG4gIGNvbnN0IGVkZ2VEZWx0YSA9XG4gICAgbGluZSA9PT0gJ2NlbnRlcicgfHwgbGluZSA9PT0gJ21pZGRsZSdcbiAgICAgID8gMFxuICAgICAgOiAvLyB0aGUgbGluZSBzaXRzIG9uIHRoZSBheGlzLXN0YXJ0IHNpZGUgb2YgdGhlIGFuY2hvciB3aGVuIGl0XG4gICAgICAgIC8vIG1hdGNoZXMgdGhlIGF4aXMtc3RhcnQga2V5d29yZDsgb3V0d2FyZHMgbWVhbnMgdG93YXJkcyB0aGVcbiAgICAgICAgLy8gYXhpcyBzdGFydCB0aGVyZSBhbmQgdG93YXJkcyB0aGUgYXhpcyBlbmQgb24gdGhlIG90aGVyIHNpZGVcbiAgICAgICAgKGxpbmUgPT09ICd0b3AnIHx8IGxpbmUgPT09ICdsZWZ0JyA/IC0xIDogMSkgKiBvZmZzZXRcblxuICBpZiAoZ3Jvd3NGcm9tU3RhcnQpIHtcbiAgICBzdHlsZVtzdGFydF0gPSBjYWxjRXhwcihhbmNob3JMaW5lW2xpbmVdLCBlZGdlRGVsdGEpXG4gIH0gZWxzZSB7XG4gICAgLy8gaW4gYW4gZW5kIGluc2V0IHRoZSBjb29yZGluYXRlIHN5c3RlbSBydW5zIHRoZSBvdGhlciB3YXlcbiAgICBzdHlsZVtlbmRdID0gY2FsY0V4cHIoYW5jaG9yTGluZVtsaW5lXSwgLWVkZ2VEZWx0YSlcbiAgfVxuXG4gIHJldHVybiBmYWxzZVxufVxuXG4vKipcbiAqIENvbXB1dGVzIHRoZSBDU1MgZm9yIGEgcG9wdXAgcG9zaXRpb25lZCB0aHJvdWdoIG5hdGl2ZSBDU1MgYW5jaG9yXG4gKiBwb3NpdGlvbmluZy4gVGhlIHJldHVybmVkIHN0eWxlcyBhcmUgc3RhdGljOiBmcm9tIGhlcmUgb24gdGhlIGJyb3dzZXJcbiAqIGtlZXBzIHRoZSBwb3B1cCBnbHVlZCB0byBpdHMgYW5jaG9yIHRocm91Z2ggYW55IHNjcm9sbCwgbGF5b3V0IHNoaWZ0XG4gKiBvciByZXNpemUgd2l0aCBubyBsaXN0ZW5lcnMgaW52b2x2ZWQuIFdoZXRoZXIgdGhlIHBsYWNlbWVudCBGSVRTIGlzXG4gKiBkZWNpZGVkIHNlcGFyYXRlbHkgKGFwcGx5Qm91bmRhcnkpIGFuZCBmZWQgYmFjayBpbiB0aHJvdWdoIHRoZVxuICogb3JpZ2lucy9tYXggY2Fwcy5cbiAqXG4gKiBgcG9pbnRgIHBvc2l0aW9ucyByZWxhdGl2ZSB0byBhIGNvb3JkaW5hdGUgaW5zaWRlIHRoZSBhbmNob3IgKHRvdWNoXG4gKiBwb3NpdGlvbiAvIGNvbnRleHQgbWVudSkgaW5zdGVhZCBvZiB0aGUgYW5jaG9yJ3MgYm94LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0UG9zaXRpb25TdHlsZSh7XG4gIGFuY2hvck5hbWUsXG4gIGFuY2hvck9yaWdpbixcbiAgc2VsZk9yaWdpbixcbiAgb2Zmc2V0LFxuICBwb2ludCxcbiAgZml0LFxuICBjb3ZlcixcbiAgbWF4SGVpZ2h0LFxuICBtYXhXaWR0aFxufSkge1xuICBjb25zdCBzdHlsZSA9IHtcbiAgICBwb3NpdGlvbkFuY2hvcjogYW5jaG9yTmFtZSxcbiAgICB0b3A6IG51bGwsXG4gICAgcmlnaHQ6IG51bGwsXG4gICAgYm90dG9tOiBudWxsLFxuICAgIGxlZnQ6IG51bGwsXG4gICAgdHJhbnNsYXRlOiBudWxsLFxuICAgIGFsaWduU2VsZjogbnVsbCxcbiAgICBqdXN0aWZ5U2VsZjogbnVsbCxcbiAgICBtaW5XaWR0aDogbnVsbCxcbiAgICBtaW5IZWlnaHQ6IG51bGwsXG4gICAgbWF4V2lkdGg6IG1heFdpZHRoIHx8IG51bGwsXG4gICAgbWF4SGVpZ2h0OiBtYXhIZWlnaHQgfHwgbnVsbFxuICB9XG5cbiAgY29uc3Qgb3ggPSBvZmZzZXQgIT09IHZvaWQgMCAmJiAhY292ZXIgPyBvZmZzZXRbMF0gOiAwXG4gIGNvbnN0IG95ID0gb2Zmc2V0ICE9PSB2b2lkIDAgJiYgIWNvdmVyID8gb2Zmc2V0WzFdIDogMFxuXG4gIGlmIChmaXQgfHwgY292ZXIpIHtcbiAgICBzdHlsZS5taW5XaWR0aCA9XG4gICAgICBtYXhXaWR0aCAhPT0gbnVsbCAmJiBtYXhXaWR0aCAhPT0gdm9pZCAwXG4gICAgICAgID8gYG1pbihhbmNob3Itc2l6ZSh3aWR0aCksICR7bWF4V2lkdGh9KWBcbiAgICAgICAgOiAnYW5jaG9yLXNpemUod2lkdGgpJ1xuXG4gICAgaWYgKGNvdmVyKSB7XG4gICAgICBzdHlsZS5taW5IZWlnaHQgPVxuICAgICAgICBtYXhIZWlnaHQgIT09IG51bGwgJiYgbWF4SGVpZ2h0ICE9PSB2b2lkIDBcbiAgICAgICAgICA/IGBtaW4oYW5jaG9yLXNpemUoaGVpZ2h0KSwgJHttYXhIZWlnaHR9KWBcbiAgICAgICAgICA6ICdhbmNob3Itc2l6ZShoZWlnaHQpJ1xuICAgIH1cbiAgfVxuXG4gIGlmIChwb2ludCAhPT0gdm9pZCAwKSB7XG4gICAgY29uc3QgdG9wID0gcG9pbnQudG9wICsgcG9pbnRPZmZzZXQoc2VsZk9yaWdpbi52ZXJ0aWNhbCwgb3kpLFxuICAgICAgbGVmdCA9IHBvaW50LmxlZnQgKyBwb2ludE9mZnNldChzZWxmT3JpZ2luLmhvcml6b250YWwsIG94KVxuXG4gICAgaWYgKHNlbGZPcmlnaW4udmVydGljYWwgPT09ICdib3R0b20nKSB7XG4gICAgICBzdHlsZS5ib3R0b20gPSBjYWxjRXhwcigndG9wJywgLXRvcClcbiAgICB9IGVsc2Uge1xuICAgICAgc3R5bGUudG9wID0gY2FsY0V4cHIoJ3RvcCcsIHRvcClcbiAgICB9XG4gICAgaWYgKHNlbGZPcmlnaW4uaG9yaXpvbnRhbCA9PT0gJ3JpZ2h0Jykge1xuICAgICAgc3R5bGUucmlnaHQgPSBjYWxjRXhwcignbGVmdCcsIC1sZWZ0KVxuICAgIH0gZWxzZSB7XG4gICAgICBzdHlsZS5sZWZ0ID0gY2FsY0V4cHIoJ2xlZnQnLCBsZWZ0KVxuICAgIH1cblxuICAgIGlmIChcbiAgICAgIHNlbGZPcmlnaW4uaG9yaXpvbnRhbCA9PT0gJ21pZGRsZScgfHxcbiAgICAgIHNlbGZPcmlnaW4udmVydGljYWwgPT09ICdjZW50ZXInXG4gICAgKSB7XG4gICAgICBzdHlsZS50cmFuc2xhdGUgPVxuICAgICAgICBgJHtzZWxmT3JpZ2luLmhvcml6b250YWwgPT09ICdtaWRkbGUnID8gJy01MCUnIDogJzBweCd9YCArXG4gICAgICAgIGAgJHtzZWxmT3JpZ2luLnZlcnRpY2FsID09PSAnY2VudGVyJyA/ICctNTAlJyA6ICcwcHgnfWBcbiAgICB9XG5cbiAgICByZXR1cm4gc3R5bGVcbiAgfVxuXG4gIGNvbnN0IHZUcmFuc2xhdGUgPSBhcHBseUF4aXMoc3R5bGUsIHtcbiAgICBsaW5lOiBhbmNob3JPcmlnaW4udmVydGljYWwsXG4gICAgc2VsZjogc2VsZk9yaWdpbi52ZXJ0aWNhbCxcbiAgICBvZmZzZXQ6IG95LFxuICAgIHN0YXJ0OiAndG9wJyxcbiAgICBlbmQ6ICdib3R0b20nLFxuICAgIGFsaWduUHJvcDogJ2FsaWduU2VsZidcbiAgfSlcbiAgY29uc3QgaFRyYW5zbGF0ZSA9IGFwcGx5QXhpcyhzdHlsZSwge1xuICAgIGxpbmU6IGFuY2hvck9yaWdpbi5ob3Jpem9udGFsLFxuICAgIHNlbGY6IHNlbGZPcmlnaW4uaG9yaXpvbnRhbCxcbiAgICBvZmZzZXQ6IG94LFxuICAgIHN0YXJ0OiAnbGVmdCcsXG4gICAgZW5kOiAncmlnaHQnLFxuICAgIGFsaWduUHJvcDogJ2p1c3RpZnlTZWxmJ1xuICB9KVxuXG4gIGlmICh2VHJhbnNsYXRlIHx8IGhUcmFuc2xhdGUpIHtcbiAgICBzdHlsZS50cmFuc2xhdGUgPSBgJHtoVHJhbnNsYXRlID8gJy01MCUnIDogJzBweCd9ICR7dlRyYW5zbGF0ZSA/ICctNTAlJyA6ICcwcHgnfWBcbiAgfVxuXG4gIHJldHVybiBzdHlsZVxufVxuXG4vKipcbiAqIE5hdGl2ZSBDU1MgYW5jaG9yIHBvc2l0aW9uaW5nOiB0aGUgYnJvd3NlciBvd25zIHRoZSB0cmFja2luZyBhbmQgSlNcbiAqIG9ubHkgZGVjaWRlcyB0aGUgcGxhY2VtZW50IChvbmNlIHBlciBzaG93LCBvbiBkZW1hbmQgdGhyb3VnaFxuICogdXBkYXRlUG9zaXRpb24oKSBhbmQgb24gc2NyZWVuL3BsYWNlbWVudC1wcm9wIGNoYW5nZXMpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlQ3NzQW5jaG9yRW5naW5lKFxuICBwcm9wcyxcbiAgeyBhbmNob3JFbCwgaW5uZXJSZWYsIGFuY2hvck9yaWdpbiwgc2VsZk9yaWdpbiB9XG4pIHtcbiAgbGV0IG5hbWVkQW5jaG9yRWwgPSBudWxsXG5cbiAgY29uc3QgYW5jaG9yTmFtZSA9IHJlZignJylcbiAgLy8gc2V0IHdoaWxlIHRoZSBwb3B1cCBpcyBhbmNob3JlZCB0byBhIGNvb3JkaW5hdGUgKHRvdWNoIHBvc2l0aW9uIC9cbiAgLy8gY29udGV4dCBtZW51IC8gY3Vyc29yIHBvc2l0aW9uKSBpbnN0ZWFkIG9mIHRoZSBhbmNob3IncyBib3g6XG4gIC8vIHsgdG9wLCBsZWZ0IH0gcmVsYXRpdmUgdG8gdGhlIGFuY2hvcidzIHRvcC1sZWZ0IGNvcm5lclxuICBjb25zdCBhbmNob3JQb2ludCA9IHJlZihudWxsKVxuICAvLyBvdmVyZmxvdyBjb3JyZWN0aW9uIGZvciBwb2ludCBtb2RlIChtaXJyb3Ivc2hpZnQpLCBtZWFzdXJlZCBvblxuICAvLyBmaXJzdCBwYWludDsgbGlrZSBgYm91bmRhcnlgLCByZS1kZXJpdmVkIGZyb20gdGhlIGludGVuZGVkXG4gIC8vIHBsYWNlbWVudCBvbiBldmVyeSBwYXNzXG4gIGNvbnN0IHBvaW50Qm91bmRhcnkgPSByZWYobnVsbClcbiAgLy8gb3ZlcmZsb3cgY29ycmVjdGlvbiBmb3IgYm94IG1vZGUgKGZsaXAvY2FwKSwgbWVhc3VyZWQgb24gZmlyc3RcbiAgLy8gcGFpbnQ7IHRoZSBwb3B1cCBzdGF5cyBpbnZpc2libGUgdW50aWwgdGhlIGZpcnN0IHBhc3MgcmFuXG4gIGNvbnN0IGJvdW5kYXJ5ID0gcmVmKG51bGwpXG4gIGNvbnN0IHBvc2l0aW9uZWQgPSByZWYoZmFsc2UpXG5cbiAgY29uc3QgcG9zaXRpb25TdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBpZiAoYW5jaG9yTmFtZS52YWx1ZSA9PT0gJycpIHJldHVybiAnJ1xuXG4gICAgY29uc3QgYiA9IGFuY2hvclBvaW50LnZhbHVlID09PSBudWxsID8gYm91bmRhcnkudmFsdWUgOiBudWxsXG4gICAgY29uc3QgcCA9IGFuY2hvclBvaW50LnZhbHVlICE9PSBudWxsID8gcG9pbnRCb3VuZGFyeS52YWx1ZSA6IG51bGxcblxuICAgIGNvbnN0IHN0eWxlID0gZ2V0UG9zaXRpb25TdHlsZSh7XG4gICAgICBhbmNob3JOYW1lOiBhbmNob3JOYW1lLnZhbHVlLFxuICAgICAgYW5jaG9yT3JpZ2luOiBiICE9PSBudWxsID8gYi5hbmNob3JPcmlnaW4gOiBhbmNob3JPcmlnaW4udmFsdWUsXG4gICAgICBzZWxmT3JpZ2luOlxuICAgICAgICBwICE9PSBudWxsXG4gICAgICAgICAgPyBwLnNlbGZPcmlnaW5cbiAgICAgICAgICA6IGIgIT09IG51bGxcbiAgICAgICAgICAgID8gYi5zZWxmT3JpZ2luXG4gICAgICAgICAgICA6IHNlbGZPcmlnaW4udmFsdWUsXG4gICAgICBvZmZzZXQ6IHByb3BzLm9mZnNldCxcbiAgICAgIHBvaW50OiBwICE9PSBudWxsID8gcC5wb2ludCA6IChhbmNob3JQb2ludC52YWx1ZSA/PyB2b2lkIDApLFxuICAgICAgZml0OiBwcm9wcy5maXQsXG4gICAgICBjb3ZlcjogcHJvcHMuY292ZXIsXG4gICAgICBtYXhIZWlnaHQ6IHByb3BzLm1heEhlaWdodCxcbiAgICAgIG1heFdpZHRoOiBwcm9wcy5tYXhXaWR0aFxuICAgIH0pXG5cbiAgICBpZiAoYiAhPT0gbnVsbCkge1xuICAgICAgaWYgKGIubWF4SGVpZ2h0ICE9PSBudWxsKSBzdHlsZS5tYXhIZWlnaHQgPSBiLm1heEhlaWdodFxuICAgICAgaWYgKGIubWF4V2lkdGggIT09IG51bGwpIHN0eWxlLm1heFdpZHRoID0gYi5tYXhXaWR0aFxuICAgIH1cblxuICAgIGlmICghcG9zaXRpb25lZC52YWx1ZSkge1xuICAgICAgLy8gaGlkZGVuIHVudGlsIHRoZSBmaXJzdCBib3VuZGFyeSBwYXNzOyBsaWZ0ZWQgc3luY2hyb25vdXNseVxuICAgICAgLy8gdGhlcmUgc28gYSBmb2N1cyBoYW5kb2ZmIG5ldmVyIHRhcmdldHMgYSBoaWRkZW4gbm9kZVxuICAgICAgc3R5bGUudmlzaWJpbGl0eSA9ICdoaWRkZW4nXG4gICAgfVxuXG4gICAgcmV0dXJuIHN0eWxlXG4gIH0pXG5cbiAgLy8gdGhlIGFuY2hvciBpcyBuYW1lZCBvbiBzaG93OyBhIHRhcmdldCB0aGF0IHJlc29sdmVzIG9ubHkgYWZ0ZXIgdGhlXG4gIC8vIHNob3cgKHYtbW9kZWwgYW5kIHRhcmdldCB1cGRhdGVkIGluIHRoZSBzYW1lIHRpY2ssIHRhcmdldCB3cml0dGVuXG4gIC8vIGxhc3QgaW4gdGhlIHRlbXBsYXRlKSBvciB0aGF0IGNoYW5nZXMgd2hpbGUgdGhlIHBvcHVwIGlzIG9wZW4gZ2V0c1xuICAvLyBuYW1lZCBvbiB0aGUgbmV4dCBwYXNzIGluc3RlYWQsIHNvIHRoZSBwb3B1cCBuZXZlciBzdGF5cyB1bmFuY2hvcmVkXG4gIGNvbnN0IGFjcXVpcmVBbmNob3JOYW1lID0gKCkgPT4ge1xuICAgIC8vIGEgcmFwaWQgcmUtc2hvdyBjYW4gbGFuZCB3aGlsZSB0aGUgcHJldmlvdXMgaGlkZSB0cmFuc2l0aW9uXG4gICAgLy8gc3RpbGwgaG9sZHMgdGhlIG5hbWU7IHJldXNlIGl0IGluc3RlYWQgb2YgYWNxdWlyaW5nIHR3aWNlXG4gICAgaWYgKG5hbWVkQW5jaG9yRWwgPT09IGFuY2hvckVsLnZhbHVlKSByZXR1cm5cblxuICAgIHJlbGVhc2VBbmNob3IoZmFsc2UpXG4gICAgbmFtZWRBbmNob3JFbCA9IGFuY2hvckVsLnZhbHVlXG4gICAgYW5jaG9yTmFtZS52YWx1ZSA9IHNldEFuY2hvck5hbWUobmFtZWRBbmNob3JFbClcbiAgfVxuXG4gIGNvbnN0IHVwZGF0ZVBvc2l0aW9uID0gKCkgPT4ge1xuICAgIGlmIChhbmNob3JFbC52YWx1ZSA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICBhY3F1aXJlQW5jaG9yTmFtZSgpXG5cbiAgICBjb25zdCBlbCA9IGlubmVyUmVmLnZhbHVlXG4gICAgaWYgKGVsID09PSBudWxsKSByZXR1cm5cblxuICAgIGlmIChhbmNob3JQb2ludC52YWx1ZSA9PT0gbnVsbCkge1xuICAgICAgLy8gdGhlIHBhc3MgbWVhc3VyZXMgd2l0aCB0aGUgY2FwcyBsaWZ0ZWQsIHdoaWNoIGNsYW1wcyB0aGUgc2Nyb2xsXG4gICAgICAvLyBvZmZzZXQgb2YgY29udGVudCB0aGF0IGZpdHMgbWVhbndoaWxlICgjMTg1MzQpXG4gICAgICBjb25zdCB7IHNjcm9sbFRvcCwgc2Nyb2xsTGVmdCB9ID0gZWxcblxuICAgICAgYm91bmRhcnkudmFsdWUgPSBhcHBseUJvdW5kYXJ5KHtcbiAgICAgICAgZWwsXG4gICAgICAgIGFuY2hvckVsOiBhbmNob3JFbC52YWx1ZSxcbiAgICAgICAgYW5jaG9yT3JpZ2luOiBhbmNob3JPcmlnaW4udmFsdWUsXG4gICAgICAgIHNlbGZPcmlnaW46IHNlbGZPcmlnaW4udmFsdWUsXG4gICAgICAgIG9mZnNldDogcHJvcHMub2Zmc2V0LFxuICAgICAgICBjb3ZlcjogcHJvcHMuY292ZXIsXG4gICAgICAgIG1heEhlaWdodDogcHJvcHMubWF4SGVpZ2h0LFxuICAgICAgICBtYXhXaWR0aDogcHJvcHMubWF4V2lkdGhcbiAgICAgIH0pXG5cbiAgICAgIHJlc3RvcmVTY3JvbGwoZWwsIHNjcm9sbFRvcCwgc2Nyb2xsTGVmdClcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gcG9pbnQgbW9kZSBtaXJyb3JzIG9yIHNoaWZ0cyBhcm91bmQgdGhlIHBvaW50ZXIgaW5zdGVhZCBvZiB0aGVcbiAgICAgIC8vIGFuY2hvcidzIGJveFxuICAgICAgZWwuc3R5bGUudmlzaWJpbGl0eSA9ICcnXG5cbiAgICAgIHBvaW50Qm91bmRhcnkudmFsdWUgPSBhcHBseVBvaW50Qm91bmRhcnkoe1xuICAgICAgICBlbCxcbiAgICAgICAgYW5jaG9yRWw6IGFuY2hvckVsLnZhbHVlLFxuICAgICAgICBwb2ludDogYW5jaG9yUG9pbnQudmFsdWUsXG4gICAgICAgIHNlbGZPcmlnaW46IHNlbGZPcmlnaW4udmFsdWUsXG4gICAgICAgIG9mZnNldDogcHJvcHMub2Zmc2V0XG4gICAgICB9KVxuICAgIH1cblxuICAgIHBvc2l0aW9uZWQudmFsdWUgPSB0cnVlXG4gIH1cblxuICBjb25zdCByZWxlYXNlQW5jaG9yID0gaGlkaW5nSW5Qcm9ncmVzcyA9PiB7XG4gICAgLy8gaGlkaW5nSW5Qcm9ncmVzcyBrZWVwcyB0aGUgYW5jaG9yIG5hbWUgdW50aWwgdGhlIGxlYXZlIHRyYW5zaXRpb25cbiAgICAvLyBpcyBkb25lICh0aGUgcG9wdXAgd291bGQgbG9zZSBpdHMgcG9zaXRpb24gbWlkLWFuaW1hdGlvbilcbiAgICBpZiAoIWhpZGluZ0luUHJvZ3Jlc3MpIHtcbiAgICAgIGlmIChuYW1lZEFuY2hvckVsICE9PSBudWxsKSB7XG4gICAgICAgIHJlbW92ZUFuY2hvck5hbWUobmFtZWRBbmNob3JFbClcbiAgICAgICAgbmFtZWRBbmNob3JFbCA9IG51bGxcbiAgICAgIH1cbiAgICAgIGFuY2hvck5hbWUudmFsdWUgPSAnJ1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcG9zaXRpb25TdHlsZSxcblxuICAgIHVwZGF0ZVBvc2l0aW9uLFxuICAgIGhhbmRsZVRpY2s6IHVwZGF0ZVBvc2l0aW9uLFxuICAgIHJlbGVhc2VBbmNob3IsXG4gICAgc2V0QW5jaG9yUG9pbnQocG9pbnQpIHtcbiAgICAgIGFuY2hvclBvaW50LnZhbHVlID0gcG9pbnRcbiAgICAgIHBvaW50Qm91bmRhcnkudmFsdWUgPSBudWxsXG4gICAgfSxcbiAgICBoYW5kbGVTaG93KCkge1xuICAgICAgYW5jaG9yUG9pbnQudmFsdWUgPSBudWxsXG4gICAgICBwb2ludEJvdW5kYXJ5LnZhbHVlID0gbnVsbFxuICAgICAgYm91bmRhcnkudmFsdWUgPSBudWxsXG4gICAgICBwb3NpdGlvbmVkLnZhbHVlID0gZmFsc2VcblxuICAgICAgaWYgKGFuY2hvckVsLnZhbHVlICE9PSBudWxsKSBhY3F1aXJlQW5jaG9yTmFtZSgpXG4gICAgfVxuICB9XG59XG4iLCJpbXBvcnQgeyBjbGllbnQgfSBmcm9tICcuLi8uLi9wbHVnaW5zL3BsYXRmb3JtL1BsYXRmb3JtLmpzJ1xuaW1wb3J0IHsgbGlzdGVuT3B0cyB9IGZyb20gJy4uL2V2ZW50L2V2ZW50LmpzJ1xuXG4vKipcbiAqIE9uZSBjYXB0dXJlLXBoYXNlIGRvY3VtZW50IGxpc3RlbmVyIHRyYWNrcyBldmVyeSBzY3JvbGxpbmcgY29udGFpbmVyXG4gKiBhdCBvbmNlIOKAlCBuZXN0ZWQgb25lcyBpbmNsdWRlZCwgd2hpY2ggcGVyLWNvbnRhaW5lciBsaXN0ZW5lcnMgY291bGRcbiAqIG5ldmVyIGNvdmVyIOKAlCBhbmQgZmFucyBvdXQgdG8gdGhlIHN1YnNjcmliZXJzIChwb3B1cHMgcmUtZXhwcmVzc2luZ1xuICogdGhlaXIgZnJvemVuIHBsYWNlbWVudCwgUVBhcmFsbGF4IHJlY29tcHV0aW5nIGl0cyBzY3JvbGwgcGVyY2VudGFnZSkuXG4gKiBBIHN1YnNjcmliZXIgdGhhdCBwb3NpdGlvbnMgaXRzIG93biBjb250ZW50IGZpbHRlcnMgb3V0IHRoZSBzY3JvbGxzXG4gKiBvcmlnaW5hdGluZyBpbnNpZGUgaXQgKHRoZXkgbmV2ZXIgbW92ZSBpdCkuXG4gKi9cbmNvbnN0IHNjcm9sbFN1YnNjcmliZXJzID0gbmV3IFNldCgpXG5cbmZ1bmN0aW9uIG9uVmlld3BvcnRNb3ZlKGV2dCkge1xuICBzY3JvbGxTdWJzY3JpYmVycy5mb3JFYWNoKGZuID0+IHtcbiAgICBmbihldnQpXG4gIH0pXG59XG5cbmZ1bmN0aW9uIGNoYW5nZUdsb2JhbExpc3RlbmVycyhmblByb3ApIHtcbiAgZG9jdW1lbnRbZm5Qcm9wXSgnc2Nyb2xsJywgb25WaWV3cG9ydE1vdmUsIGxpc3Rlbk9wdHMucGFzc2l2ZUNhcHR1cmUpXG5cbiAgaWYgKGNsaWVudC5pcy5pb3MpIHtcbiAgICAvLyB3aXRoIHRoZSBzb2Z0IGtleWJvYXJkIG9wZW4gKG9yIHdoaWxlIHBpbmNoLXpvb21lZCksIGlPUyBzY3JvbGxzXG4gICAgLy8gb25seSB0aGUgdmlzdWFsIHZpZXdwb3J0OiBubyBzY3JvbGwgZXZlbnQgZmlyZXMgYW55d2hlcmUgZm9yIHRob3NlXG4gICAgLy8gc3RlcHMsIHlldCBwb3NpdGlvbjpmaXhlZCBwb3B1cHMgc3RheSBwaW5uZWQgdG8gdGhlIHByZS1zY3JvbGxcbiAgICAvLyB2aWV3cG9ydCwgc28gdGhlIHN1YnNjcmliZXJzIG11c3QgYWxzbyBydW4gb24gdmlzdWFsIHZpZXdwb3J0XG4gICAgLy8gbW92ZXMgdG8gcmVhZCBhIHNldHRsZWQgb2Zmc2V0VG9wL29mZnNldExlZnQ7IG5vIHZpc3VhbFZpZXdwb3J0XG4gICAgLy8gKGFuIGlPUy1zaW11bGF0aW5nIHRlc3QgZW52aXJvbm1lbnQpIG9ubHkgbG9zZXMgdGhhdCByZS1hbmNob3JpbmdcbiAgICB3aW5kb3cudmlzdWFsVmlld3BvcnQ/LltmblByb3BdKFxuICAgICAgJ3Njcm9sbCcsXG4gICAgICBvblZpZXdwb3J0TW92ZSxcbiAgICAgIGxpc3Rlbk9wdHMucGFzc2l2ZVxuICAgIClcbiAgICB3aW5kb3cudmlzdWFsVmlld3BvcnQ/LltmblByb3BdKFxuICAgICAgJ3Jlc2l6ZScsXG4gICAgICBvblZpZXdwb3J0TW92ZSxcbiAgICAgIGxpc3Rlbk9wdHMucGFzc2l2ZVxuICAgIClcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkU2Nyb2xsVHJhY2tpbmcoZm4pIHtcbiAgaWYgKHNjcm9sbFN1YnNjcmliZXJzLnNpemUgPT09IDApIHtcbiAgICBjaGFuZ2VHbG9iYWxMaXN0ZW5lcnMoJ2FkZEV2ZW50TGlzdGVuZXInKVxuICB9XG5cbiAgc2Nyb2xsU3Vic2NyaWJlcnMuYWRkKGZuKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtb3ZlU2Nyb2xsVHJhY2tpbmcoZm4pIHtcbiAgaWYgKHNjcm9sbFN1YnNjcmliZXJzLmRlbGV0ZShmbikgJiYgc2Nyb2xsU3Vic2NyaWJlcnMuc2l6ZSA9PT0gMCkge1xuICAgIGNoYW5nZUdsb2JhbExpc3RlbmVycygncmVtb3ZlRXZlbnRMaXN0ZW5lcicpXG4gIH1cbn1cbiIsImltcG9ydCB7IG5leHRUaWNrIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjbGllbnQgfSBmcm9tICcuLi8uLi8uLi9wbHVnaW5zL3BsYXRmb3JtL1BsYXRmb3JtLmpzJ1xuaW1wb3J0IHtcbiAgYWRkRGV0YWNoZWRGdWxsc2NyZWVuTGlzdGVuZXIsXG4gIHJlbW92ZURldGFjaGVkRnVsbHNjcmVlbkxpc3RlbmVyXG59IGZyb20gJy4uLy4uLy4uL3V0aWxzL3ByaXZhdGUuZm9jdXMvZGV0YWNoZWQtZnVsbHNjcmVlbi5qcydcbmltcG9ydCB7XG4gIGFkZFNjcm9sbFRyYWNraW5nLFxuICByZW1vdmVTY3JvbGxUcmFja2luZ1xufSBmcm9tICcuLi8uLi8uLi91dGlscy9wcml2YXRlLnNjcm9sbC10cmFja2luZy9zY3JvbGwtdHJhY2tpbmcuanMnXG5pbXBvcnQge1xuICBhcHBseUJvdW5kYXJ5LFxuICBhcHBseVBvaW50Qm91bmRhcnksXG4gIHBvaW50T2Zmc2V0LFxuICByZXN0b3JlU2Nyb2xsXG59IGZyb20gJy4vY29yZS5qcydcblxuLyoqXG4gKiBUaGUgSlMgcG9zaXRpb25pbmcgZW5naW5lOiBleHByZXNzZXMgYSBwbGFjZW1lbnQgZGVjaWRlZCBieSB0aGVcbiAqIHNoYXJlZCBib3VuZGFyeSBwYXNzIChjb3JlLmpzKSB0aHJvdWdoIHBpeGVsIGluc2V0cywgd3JpdHRlbiBmcm9tXG4gKiB0aGUgZWRnZSB0aGUgc2VsZiBvcmlnaW4gYW5jaG9ycyAodG9wIG9yIGJvdHRvbSwgbGVmdCBvciByaWdodCkgbGlrZVxuICogdGhlIG5hdGl2ZSBlbmdpbmUncyBhbmNob3IoKSBpbnNldHMsIHNvIGNvbnRlbnQgdGhhdCBncm93cyBiZXR3ZWVuXG4gKiB0d28gcGFzc2VzIGdyb3dzIGF3YXkgZnJvbSB0aGUgYW5jaG9yIGxpbmUgaW5zdGVhZCBvZiBvdmVyIGl0OyBhXG4gKiBjZW50ZXJlZCBzZWxmIG9yaWdpbiBzdHJhZGRsZXMgaXRzIGxpbmUgdGhyb3VnaCBhIC01MCUgdHJhbnNsYXRlXG4gKiAoYW5jaG9yLWNlbnRlciAvIHRyYW5zbGF0ZSBuYXRpdmVseSkuXG4gKiBBIHdyaXR0ZW4gcG9zaXRpb24gaXMgb25seSB2YWxpZCBmb3IgdGhlIG1vbWVudCBpdCB3YXNcbiAqIGNvbXB1dGVkLCBzbyBpdHMgY2FsbGVycyByZS1leHByZXNzIHRoZSBTQU1FIGZyb3plbiBwbGFjZW1lbnRcbiAqIChhcHBseVBvc2l0aW9uKSBvbiBldmVyeSBzY3JvbGwgc3RlcCAocHJpdmF0ZS5zY3JvbGwtdHJhY2tpbmcpIGFuZFxuICogb24gYW5jaG9yIG1vdGlvbiAodHJhY2tBbmNob3JNb3Rpb24pIOKAlCB0aGUgcG9wdXAgc3RheXMgZ2x1ZWQgdG8gaXRzXG4gKiBhbmNob3IgYW5kIHNjcm9sbHMgb2ZmLXNjcmVlbiB3aXRoIGl0LCBleGFjdGx5IGxpa2UgdGhlIG5hdGl2ZVxuICogZW5naW5lJ3M7IG9ubHkgdmlld3BvcnQvcGxhY2VtZW50LXByb3AgY2hhbmdlcyByZS1vcGVuIHRoZSBkZWNpc2lvbi5cbiAqXG4gKiBTZXJ2ZXMgZXZlcnkgYnJvd3NlciBvdXRzaWRlIGNvcmUuanMnIGNzc0FuY2hvclN1cHBvcnRcbiAqIGdhdGU7IHRoZSBvbmVzIGluc2lkZSBpdCBydW4gYW5jaG9yLWVuZ2luZS5qcyBpbnN0ZWFkLlxuICovXG5cbmxldCB2cExlZnQsIHZwVG9wXG5cbi8qKlxuICogV3JpdGVzIHRoZSBwaXhlbCBzdHlsZXMgZm9yIG9uZSBwbGFjZW1lbnQgcGFzcy4gYW5jaG9yT3JpZ2luL1xuICogc2VsZk9yaWdpbiBhcnJpdmUgZGVjaXNpb24tcmVzb2x2ZWQgKHBvc3QgYXBwbHlCb3VuZGFyeSAvXG4gKiBhcHBseVBvaW50Qm91bmRhcnkpIGFuZCBjYXBIZWlnaHQvY2FwV2lkdGggY2FycnkgdGhlIGRlY2lzaW9uJ3Mgc2l6ZVxuICogY2FwczsgbWF4SGVpZ2h0L21heFdpZHRoIHN0YXkgdGhlIHJhdyBwcm9wcywgd2hpY2ggYWxvbmUgYm91bmQgdGhlXG4gKiBmaXQvY292ZXIgbWluaW11bSBzaXplcyAobWlycm9yaW5nIHRoZSBuYXRpdmUgZW5naW5lLCB3aGVyZSB0aGVcbiAqIG1pbigpIGV4cHJlc3Npb25zIGFyZSBidWlsdCBmcm9tIHRoZSBwcm9wcyB3aGlsZSB0aGUgY2FwcyBvdmVyd3JpdGVcbiAqIG9ubHkgdGhlIG1heCBzaXplcykuXG4gKlxuICogQSBjZW50ZXJlZCBwb3B1cCBvbiBhIGNlbnRlcmVkIGFuY2hvciBsaW5lIChhbmNob3ItY2VudGVyIG9uIHRoZVxuICogbmF0aXZlIGVuZ2luZSkgc2hpZnRzIHRvIHN0YXkgaW5zaWRlIHRoZSB2aWV3cG9ydCwgYnV0IHRoZSBicm93c2VyXG4gKiBjb21wdXRlcyB0aGF0IHNoaWZ0IGF0IExBWU9VVCB0aW1lIG9ubHk6IHNjcm9sbGluZyBtZXJlbHkgdHJhbnNsYXRlc1xuICogdGhlIHBvcHVwIDE6MSB3aXRoIGl0cyBhbmNob3IgYWZ0ZXJ3YXJkcy4gTWlycm9yZWQgaGVyZSB0aHJvdWdoXG4gKiBgY2VudGVyU2hpZnRgOiBhIGRlY2lzaW9uIHBhc3MgKG51bGwpIGNvbXB1dGVzIGFuZCByZXR1cm5zIHRoZVxuICogc2hpZnQsIGEgdHJhY2tpbmcgcGFzcyByZS1hcHBsaWVzIHRoZSBmcm96ZW4gb25lIGl0IGlzIGhhbmRlZC5cbiAqXG4gKiBgcG9pbnRgIHBvc2l0aW9ucyByZWxhdGl2ZSB0byBhIGNvb3JkaW5hdGUgaW5zaWRlIHRoZSBhbmNob3IgKHRvdWNoXG4gKiBwb3NpdGlvbiAvIGNvbnRleHQgbWVudSkgaW5zdGVhZCBvZiB0aGUgYW5jaG9yJ3MgYm94LlxuICovXG5leHBvcnQgZnVuY3Rpb24gYXBwbHlQb3NpdGlvbih7XG4gIHRhcmdldEVsOiBlbCxcbiAgYW5jaG9yRWwsXG4gIGFuY2hvck9yaWdpbixcbiAgc2VsZk9yaWdpbixcbiAgb2Zmc2V0LFxuICBwb2ludCxcbiAgZml0LFxuICBjb3ZlcixcbiAgbWF4SGVpZ2h0LFxuICBtYXhXaWR0aCxcbiAgY2FwSGVpZ2h0LFxuICBjYXBXaWR0aCxcbiAgY2VudGVyU2hpZnQgPSBudWxsXG59KSB7XG4gIGlmIChjbGllbnQuaXMuaW9zKSB7XG4gICAgLy8gdXNlcyB0aGUgcS1wb3NpdGlvbi1lbmdpbmUgQ1NTIGNsYXNzOyBubyB2aXN1YWxWaWV3cG9ydCAoYW5cbiAgICAvLyBpT1Mtc2ltdWxhdGluZyB0ZXN0IGVudmlyb25tZW50KSBkZWdyYWRlcyB0byB0aGUgQ1NTIHZhcnMnXG4gICAgLy8gYnVpbHQtaW4gMCBkZWZhdWx0c1xuXG4gICAgY29uc3QgYm9keVN0eWxlID0gZG9jdW1lbnQuYm9keS5zdHlsZVxuICAgIGNvbnN0IHsgb2Zmc2V0TGVmdDogbGVmdCA9IDAsIG9mZnNldFRvcDogdG9wID0gMCB9ID1cbiAgICAgIHdpbmRvdy52aXN1YWxWaWV3cG9ydCA/PyB7fVxuXG4gICAgaWYgKGxlZnQgIT09IHZwTGVmdCkge1xuICAgICAgYm9keVN0eWxlLnNldFByb3BlcnR5KCctLXEtcGUtbGVmdCcsIGxlZnQgKyAncHgnKVxuICAgICAgdnBMZWZ0ID0gbGVmdFxuICAgIH1cbiAgICBpZiAodG9wICE9PSB2cFRvcCkge1xuICAgICAgYm9keVN0eWxlLnNldFByb3BlcnR5KCctLXEtcGUtdG9wJywgdG9wICsgJ3B4JylcbiAgICAgIHZwVG9wID0gdG9wXG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmVjdCA9IGFuY2hvckVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gIGNvbnN0IHVzZU9mZnNldCA9IG9mZnNldCAhPT0gdm9pZCAwICYmIGNvdmVyICE9PSB0cnVlXG4gIGNvbnN0IG94ID0gdXNlT2Zmc2V0ID8gb2Zmc2V0WzBdIDogMFxuICBjb25zdCBveSA9IHVzZU9mZnNldCA/IG9mZnNldFsxXSA6IDBcblxuICBjb25zdCBzdHlsZSA9IHtcbiAgICAvLyBpcyByZW1vdmVkIG9uIHRoaXMgZmlyc3QgcG9zaXRpb25pbmcgKHEtcG9zaXRpb24tZW5naW5lIENTUyBjbGFzcylcbiAgICB2aXNpYmlsaXR5OiAndmlzaWJsZScsXG4gICAgbWF4SGVpZ2h0OiBjYXBIZWlnaHQgPz8gbWF4SGVpZ2h0LFxuICAgIG1heFdpZHRoOiBjYXBXaWR0aCA/PyBtYXhXaWR0aCxcbiAgICBtaW5XaWR0aDogbnVsbCxcbiAgICBtaW5IZWlnaHQ6IG51bGxcbiAgfVxuXG4gIGlmIChmaXQgPT09IHRydWUgfHwgY292ZXIgPT09IHRydWUpIHtcbiAgICBzdHlsZS5taW5XaWR0aCA9IG1heFdpZHRoXG4gICAgICA/IGBtaW4oJHtyZWN0LndpZHRofXB4LCAke21heFdpZHRofSlgXG4gICAgICA6IHJlY3Qud2lkdGggKyAncHgnXG5cbiAgICBpZiAoY292ZXIgPT09IHRydWUpIHtcbiAgICAgIHN0eWxlLm1pbkhlaWdodCA9IG1heEhlaWdodFxuICAgICAgICA/IGBtaW4oJHtyZWN0LmhlaWdodH1weCwgJHttYXhIZWlnaHR9KWBcbiAgICAgICAgOiByZWN0LmhlaWdodCArICdweCdcbiAgICB9XG4gIH1cblxuICBPYmplY3QuYXNzaWduKGVsLnN0eWxlLCBzdHlsZSlcblxuICBjb25zdCB7IG9mZnNldFdpZHRoOiB3aWR0aCwgb2Zmc2V0SGVpZ2h0OiBoZWlnaHQgfSA9IGVsXG4gIGNvbnN0IHsgY2xpZW50V2lkdGg6IFZXLCBjbGllbnRIZWlnaHQ6IFZIIH0gPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnRcbiAgY29uc3Qgc2hpZnQgPSB7IHRvcDogMCwgbGVmdDogMCB9XG4gIGxldCBsaW5lWSwgbGluZVhcblxuICBpZiAocG9pbnQgIT09IHZvaWQgMCkge1xuICAgIGxpbmVZID0gcmVjdC50b3AgKyBwb2ludC50b3AgKyBwb2ludE9mZnNldChzZWxmT3JpZ2luLnZlcnRpY2FsLCBveSlcbiAgICBsaW5lWCA9IHJlY3QubGVmdCArIHBvaW50LmxlZnQgKyBwb2ludE9mZnNldChzZWxmT3JpZ2luLmhvcml6b250YWwsIG94KVxuICB9IGVsc2Uge1xuICAgIC8vIHRoZSBvZmZzZXQtZXhwYW5kZWQgYW5jaG9yIGJveCwgc2FtZSBhcyB0aGUgZGVjaXNpb24gcGFzcydcbiAgICBjb25zdCBBID0ge1xuICAgICAgdG9wOiByZWN0LnRvcCAtIG95LFxuICAgICAgYm90dG9tOiByZWN0LmJvdHRvbSArIG95LFxuICAgICAgY2VudGVyOiByZWN0LnRvcCArIChyZWN0LmJvdHRvbSAtIHJlY3QudG9wKSAvIDIsXG4gICAgICBsZWZ0OiByZWN0LmxlZnQgLSBveCxcbiAgICAgIHJpZ2h0OiByZWN0LnJpZ2h0ICsgb3gsXG4gICAgICBtaWRkbGU6IHJlY3QubGVmdCArIChyZWN0LnJpZ2h0IC0gcmVjdC5sZWZ0KSAvIDJcbiAgICB9XG5cbiAgICBsaW5lWSA9IEFbYW5jaG9yT3JpZ2luLnZlcnRpY2FsXVxuICAgIGxpbmVYID0gQVthbmNob3JPcmlnaW4uaG9yaXpvbnRhbF1cbiAgfVxuXG4gIC8vIG9uZSBpbnNldCBwZXIgYXhpcywgZnJvbSB0aGUgZWRnZSB0aGUgc2VsZiBvcmlnaW4gYW5jaG9yczsgdGhlXG4gIC8vIG90aGVyIGVkZ2UgaXMgY2xlYXJlZCBzbyBhIHJlLWRlY2lkZWQgb3JpZ2luIG5ldmVyIGxlYXZlcyBib3RoIHNldFxuICBjb25zdCBwb3MgPSB7IHRvcDogJycsIGJvdHRvbTogJycsIGxlZnQ6ICcnLCByaWdodDogJycgfVxuICBsZXQgdHggPSAnMCcsXG4gICAgdHkgPSAnMCdcblxuICBpZiAoc2VsZk9yaWdpbi52ZXJ0aWNhbCA9PT0gJ2NlbnRlcicpIHtcbiAgICBpZiAocG9pbnQgPT09IHZvaWQgMCAmJiBhbmNob3JPcmlnaW4udmVydGljYWwgPT09ICdjZW50ZXInKSB7XG4gICAgICBjb25zdCB0b3AgPSBsaW5lWSAtIGhlaWdodCAvIDJcblxuICAgICAgc2hpZnQudG9wID1cbiAgICAgICAgY2VudGVyU2hpZnQgIT09IG51bGxcbiAgICAgICAgICA/IGNlbnRlclNoaWZ0LnRvcFxuICAgICAgICAgIDogTWF0aC5tYXgoMCwgTWF0aC5taW4odG9wLCBWSCAtIGhlaWdodCkpIC0gdG9wXG4gICAgfVxuXG4gICAgcG9zLnRvcCA9IGxpbmVZICsgc2hpZnQudG9wICsgJ3B4J1xuICAgIHR5ID0gJy01MCUnXG4gIH0gZWxzZSBpZiAoc2VsZk9yaWdpbi52ZXJ0aWNhbCA9PT0gJ2JvdHRvbScpIHtcbiAgICBwb3MuYm90dG9tID0gVkggLSBsaW5lWSArICdweCdcbiAgfSBlbHNlIHtcbiAgICBwb3MudG9wID0gbGluZVkgKyAncHgnXG4gIH1cblxuICBpZiAoc2VsZk9yaWdpbi5ob3Jpem9udGFsID09PSAnbWlkZGxlJykge1xuICAgIGlmIChwb2ludCA9PT0gdm9pZCAwICYmIGFuY2hvck9yaWdpbi5ob3Jpem9udGFsID09PSAnbWlkZGxlJykge1xuICAgICAgY29uc3QgbGVmdCA9IGxpbmVYIC0gd2lkdGggLyAyXG5cbiAgICAgIHNoaWZ0LmxlZnQgPVxuICAgICAgICBjZW50ZXJTaGlmdCAhPT0gbnVsbFxuICAgICAgICAgID8gY2VudGVyU2hpZnQubGVmdFxuICAgICAgICAgIDogTWF0aC5tYXgoMCwgTWF0aC5taW4obGVmdCwgVlcgLSB3aWR0aCkpIC0gbGVmdFxuICAgIH1cblxuICAgIHBvcy5sZWZ0ID0gbGluZVggKyBzaGlmdC5sZWZ0ICsgJ3B4J1xuICAgIHR4ID0gJy01MCUnXG4gIH0gZWxzZSBpZiAoc2VsZk9yaWdpbi5ob3Jpem9udGFsID09PSAncmlnaHQnKSB7XG4gICAgcG9zLnJpZ2h0ID0gVlcgLSBsaW5lWCArICdweCdcbiAgfSBlbHNlIHtcbiAgICBwb3MubGVmdCA9IGxpbmVYICsgJ3B4J1xuICB9XG5cbiAgcG9zLnRyYW5zbGF0ZSA9IHR4ID09PSAnMCcgJiYgdHkgPT09ICcwJyA/ICcnIDogYCR7dHh9ICR7dHl9YFxuICBPYmplY3QuYXNzaWduKGVsLnN0eWxlLCBwb3MpXG5cbiAgcmV0dXJuIHNoaWZ0XG59XG5cbi8qKlxuICogRm9sbG93cyBhbiBhbmNob3IgdGhhdCBpcyBzdGlsbCBtb3Zpbmcgd2hpbGUgaXRzIHBvcHVwIG9wZW5zIOKAlCBlLmcuIGFcbiAqIHB1c2ggUUJ0biBzcHJpbmdpbmcgYmFjayBmcm9tIGl0cyA6YWN0aXZlIHRyYW5zbGF0ZVksIHJlbGVhc2VkIGJ5IHRoZVxuICogdmVyeSBjbGljayB0aGF0IG9wZW5zIHRoZSBtZW51LiBUaGUgcG9wdXAgb25seSBtZWFzdXJlcyB0aGUgYW5jaG9yIGF0XG4gKiBzaG93IHRpbWUgYW5kIGFnYWluIHdoZW4gdGhlIGVudGVyIHRyYW5zaXRpb24gZW5kcywgc28gYSByZWN0IHRoYXRcbiAqIHNldHRsZXMgaW4gYmV0d2VlbiB3b3VsZCBsYW5kIGFzIGEgdmlzaWJsZSBwb3NpdGlvbiBzbmFwIGF0IHRoZSBlbmRcbiAqIG9mIHRoZSB0cmFuc2l0aW9uIChhbmQgUVRvb2x0aXAgaGFzIG5vIGVuZC1vZi10cmFuc2l0aW9uIHJlLW1lYXN1cmVcbiAqIGF0IGFsbCkuXG4gKlxuICogUmUtbWVhc3VyZXMgdGhlIGFuY2hvciBldmVyeSBhbmltYXRpb24gZnJhbWUgZm9yIHRoZSBnaXZlbiBkdXJhdGlvblxuICogYW5kIGludm9rZXMgb25Nb3ZlIG9ubHkgb24gZnJhbWVzIHdoZXJlIHRoZSByZWN0IGFjdHVhbGx5IGNoYW5nZWQ7XG4gKiBpZGxlIGZyYW1lcyBjb3N0IGEgc2luZ2xlIGNsZWFuLWxheW91dCBnZXRCb3VuZGluZ0NsaWVudFJlY3QoKSByZWFkLlxuICogU3RvcHMgaXRzZWxmIGlmIHRoZSBhbmNob3IgZ29lcyBhd2F5LiBSZXR1cm5zIGEgc3RvcCBmdW5jdGlvbi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRyYWNrQW5jaG9yTW90aW9uKGdldEFuY2hvckVsLCBvbk1vdmUsIGR1cmF0aW9uKSB7XG4gIGNvbnN0IHN0b3BUaW1lID0gcGVyZm9ybWFuY2Uubm93KCkgKyBOdW1iZXIoZHVyYXRpb24pXG5cbiAgbGV0IGVsID0gZ2V0QW5jaG9yRWwoKVxuICBsZXQgcHJldlJlY3QgPSBlbCA9PT0gbnVsbCA/IG51bGwgOiBlbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuICBsZXQgcmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoZnVuY3Rpb24gc3RlcCgpIHtcbiAgICByYWZJZCA9IG51bGxcbiAgICBlbCA9IGdldEFuY2hvckVsKClcblxuICAgIGlmIChlbCA9PT0gbnVsbCB8fCAhZWwuaXNDb25uZWN0ZWQpIHJldHVyblxuXG4gICAgY29uc3QgcmVjdCA9IGVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG5cbiAgICBpZiAoXG4gICAgICBwcmV2UmVjdCAhPT0gbnVsbCAmJlxuICAgICAgKHJlY3QudG9wICE9PSBwcmV2UmVjdC50b3AgfHxcbiAgICAgICAgcmVjdC5sZWZ0ICE9PSBwcmV2UmVjdC5sZWZ0IHx8XG4gICAgICAgIHJlY3Qud2lkdGggIT09IHByZXZSZWN0LndpZHRoIHx8XG4gICAgICAgIHJlY3QuaGVpZ2h0ICE9PSBwcmV2UmVjdC5oZWlnaHQpXG4gICAgKSB7XG4gICAgICBvbk1vdmUoKVxuICAgIH1cblxuICAgIHByZXZSZWN0ID0gcmVjdFxuXG4gICAgaWYgKHBlcmZvcm1hbmNlLm5vdygpIDwgc3RvcFRpbWUpIHtcbiAgICAgIHJhZklkID0gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHN0ZXApXG4gICAgfVxuICB9KVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgaWYgKHJhZklkICE9PSBudWxsKSB7XG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZShyYWZJZClcbiAgICAgIHJhZklkID0gbnVsbFxuICAgIH1cbiAgfVxufVxuXG4vKipcbiAqIFRoZSBKUyBmYWxsYmFjazogcGl4ZWwgaW5zZXRzLCByZS1leHByZXNzZWQgb24gZXZlcnkgc2Nyb2xsIHN0ZXBcbiAqIGFuZCBhbmNob3IgbW92ZTsgdGhlIHBsYWNlbWVudCBkZWNpc2lvbiBpdHNlbGYgaGFzIHRoZSBzYW1lXG4gKiBsaWZlY3ljbGUgYXMgdGhlIG5hdGl2ZSBlbmdpbmUncy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZUZhbGxiYWNrRW5naW5lKFxuICBwcm9wcyxcbiAgeyBhbmNob3JFbCwgaW5uZXJSZWYsIHNob3dpbmcsIGFuY2hvck9yaWdpbiwgc2VsZk9yaWdpbiwgdHJhY2tDb250ZW50IH1cbikge1xuICBsZXQgb2JzZXJ2ZXIsXG4gICAgc3RvcEFuY2hvclRyYWNraW5nLFxuICAgIC8vIHNldCB3aGlsZSB0aGUgcG9wdXAgaXMgYW5jaG9yZWQgdG8gYSBjb29yZGluYXRlICh0b3VjaCBwb3NpdGlvbiAvXG4gICAgLy8gY29udGV4dCBtZW51IC8gY3Vyc29yIHBvc2l0aW9uKSBpbnN0ZWFkIG9mIHRoZSBhbmNob3IncyBib3g6XG4gICAgLy8geyB0b3AsIGxlZnQgfSByZWxhdGl2ZSB0byB0aGUgYW5jaG9yJ3MgdG9wLWxlZnQgY29ybmVyXG4gICAgYW5jaG9yUG9pbnQgPSBudWxsLFxuICAgIC8vIG92ZXJmbG93IGNvcnJlY3Rpb24gZm9yIHBvaW50IG1vZGUgKG1pcnJvci9zaGlmdCksIGRlY2lkZWQgb25cbiAgICAvLyBmaXJzdCBwYWludDsgbGlrZSBgYm91bmRhcnlgLCByZS1kZXJpdmVkIGZyb20gdGhlIGludGVuZGVkXG4gICAgLy8gcGxhY2VtZW50IG9uIGV2ZXJ5IHBhc3NcbiAgICBwb2ludEJvdW5kYXJ5ID0gbnVsbCxcbiAgICAvLyBvdmVyZmxvdyBjb3JyZWN0aW9uIGZvciBib3ggbW9kZSAoZmxpcC9jYXApLCBkZWNpZGVkIG9uIGZpcnN0XG4gICAgLy8gcGFpbnQ7IHRoZSBwb3B1cCBzdGF5cyBpbnZpc2libGUgdW50aWwgdGhlIGZpcnN0IHBhc3MgcmFuXG4gICAgYm91bmRhcnkgPSBudWxsLFxuICAgIC8vIHRoZSBhbmNob3ItY2VudGVyIHZpZXdwb3J0IHNoaWZ0LCBmcm96ZW4gYXQgZGVjaXNpb24gdGltZSBsaWtlXG4gICAgLy8gdGhlIG5hdGl2ZSBlbmdpbmUgZnJlZXplcyBpdCBhdCBsYXlvdXQgdGltZVxuICAgIGNlbnRlclNoaWZ0ID0gbnVsbCxcbiAgICByZXRyaWVzID0gMFxuXG4gIC8vIHJlLWV4cHJlc3NlcyB0aGUgZnJvemVuIHBsYWNlbWVudCBhZ2FpbnN0IHRoZSBhbmNob3IncyBjdXJyZW50XG4gIC8vIHJlY3Q6IGNoZWFwIGVub3VnaCB0byBydW4gb24gZXZlcnkgc2Nyb2xsIHN0ZXAgYW5kIGFuY2hvciBtb3ZlXG4gIGNvbnN0IHRyYWNrID0gKCkgPT4ge1xuICAgIGlmIChpbm5lclJlZi52YWx1ZSA9PT0gbnVsbCB8fCBhbmNob3JFbC52YWx1ZSA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICBjb25zdCBiID0gYW5jaG9yUG9pbnQgPT09IG51bGwgPyBib3VuZGFyeSA6IG51bGxcbiAgICBjb25zdCBwID0gYW5jaG9yUG9pbnQgIT09IG51bGwgPyBwb2ludEJvdW5kYXJ5IDogbnVsbFxuXG4gICAgY2VudGVyU2hpZnQgPSBhcHBseVBvc2l0aW9uKHtcbiAgICAgIHRhcmdldEVsOiBpbm5lclJlZi52YWx1ZSxcbiAgICAgIGFuY2hvckVsOiBhbmNob3JFbC52YWx1ZSxcbiAgICAgIGFuY2hvck9yaWdpbjogYiAhPT0gbnVsbCA/IGIuYW5jaG9yT3JpZ2luIDogYW5jaG9yT3JpZ2luLnZhbHVlLFxuICAgICAgc2VsZk9yaWdpbjpcbiAgICAgICAgcCAhPT0gbnVsbFxuICAgICAgICAgID8gcC5zZWxmT3JpZ2luXG4gICAgICAgICAgOiBiICE9PSBudWxsXG4gICAgICAgICAgICA/IGIuc2VsZk9yaWdpblxuICAgICAgICAgICAgOiBzZWxmT3JpZ2luLnZhbHVlLFxuICAgICAgb2Zmc2V0OiBwcm9wcy5vZmZzZXQsXG4gICAgICBwb2ludDogcCAhPT0gbnVsbCA/IHAucG9pbnQgOiAoYW5jaG9yUG9pbnQgPz8gdm9pZCAwKSxcbiAgICAgIGZpdDogcHJvcHMuZml0LFxuICAgICAgY292ZXI6IHByb3BzLmNvdmVyLFxuICAgICAgbWF4SGVpZ2h0OiBwcm9wcy5tYXhIZWlnaHQsXG4gICAgICBtYXhXaWR0aDogcHJvcHMubWF4V2lkdGgsXG4gICAgICBjYXBIZWlnaHQ6IGIgIT09IG51bGwgPyBiLm1heEhlaWdodCA6IG51bGwsXG4gICAgICBjYXBXaWR0aDogYiAhPT0gbnVsbCA/IGIubWF4V2lkdGggOiBudWxsLFxuICAgICAgY2VudGVyU2hpZnRcbiAgICB9KVxuICB9XG5cbiAgY29uc3QgdXBkYXRlUG9zaXRpb24gPSAoKSA9PiB7XG4gICAgY29uc3QgZWwgPSBpbm5lclJlZi52YWx1ZVxuICAgIGlmIChlbCA9PT0gbnVsbCB8fCBhbmNob3JFbC52YWx1ZSA9PT0gbnVsbCkgcmV0dXJuXG5cbiAgICAvLyBzb21lIGJyb3dzZXJzIHJlcG9ydCB6ZXJvIHNpemUgd2hlbiBtZWFzdXJpbmcgdG9vIGVhcmx5XG4gICAgaWYgKGVsLm9mZnNldFdpZHRoID09PSAwIHx8IGVsLm9mZnNldEhlaWdodCA9PT0gMCkge1xuICAgICAgaWYgKHJldHJpZXMgPCA1KSB7XG4gICAgICAgIHJldHJpZXMrK1xuICAgICAgICBzZXRUaW1lb3V0KHVwZGF0ZVBvc2l0aW9uLCAxMClcbiAgICAgIH1cbiAgICAgIHJldHVyblxuICAgIH1cbiAgICByZXRyaWVzID0gMFxuXG4gICAgLy8gYSBmaXJzdCBwYXNzIGF0IHRoZSBpbnRlbmRlZCBwbGFjZW1lbnQgYWxzbyBhcHBsaWVzIHRoZSBmaXQvY292ZXJcbiAgICAvLyBtaW4gc2l6ZXMgdGhlIGRlY2lzaW9uIG1lYXN1cmVzIHdpdGg7IGJvdGggcGFzc2VzIHJ1biB3aXRoIHRoZVxuICAgIC8vIGNhcHMgbGlmdGVkLCB3aGljaCBjbGFtcHMgdGhlIHNjcm9sbCBvZmZzZXQgb2YgY29udGVudCB0aGF0IGZpdHNcbiAgICAvLyBtZWFud2hpbGUgKCMxODUzNClcbiAgICBjb25zdCB7IHNjcm9sbFRvcCwgc2Nyb2xsTGVmdCB9ID0gZWxcblxuICAgIGlmIChhbmNob3JQb2ludCA9PT0gbnVsbCkge1xuICAgICAgYm91bmRhcnkgPSBudWxsXG4gICAgICBjZW50ZXJTaGlmdCA9IG51bGxcbiAgICAgIHRyYWNrKClcbiAgICAgIGJvdW5kYXJ5ID0gYXBwbHlCb3VuZGFyeSh7XG4gICAgICAgIGVsLFxuICAgICAgICBhbmNob3JFbDogYW5jaG9yRWwudmFsdWUsXG4gICAgICAgIGFuY2hvck9yaWdpbjogYW5jaG9yT3JpZ2luLnZhbHVlLFxuICAgICAgICBzZWxmT3JpZ2luOiBzZWxmT3JpZ2luLnZhbHVlLFxuICAgICAgICBvZmZzZXQ6IHByb3BzLm9mZnNldCxcbiAgICAgICAgY292ZXI6IHByb3BzLmNvdmVyLFxuICAgICAgICBtYXhIZWlnaHQ6IHByb3BzLm1heEhlaWdodCxcbiAgICAgICAgbWF4V2lkdGg6IHByb3BzLm1heFdpZHRoXG4gICAgICB9KVxuICAgIH0gZWxzZSB7XG4gICAgICBwb2ludEJvdW5kYXJ5ID0gbnVsbFxuICAgICAgY2VudGVyU2hpZnQgPSBudWxsXG4gICAgICB0cmFjaygpXG4gICAgICBwb2ludEJvdW5kYXJ5ID0gYXBwbHlQb2ludEJvdW5kYXJ5KHtcbiAgICAgICAgZWwsXG4gICAgICAgIGFuY2hvckVsOiBhbmNob3JFbC52YWx1ZSxcbiAgICAgICAgcG9pbnQ6IGFuY2hvclBvaW50LFxuICAgICAgICBzZWxmT3JpZ2luOiBzZWxmT3JpZ2luLnZhbHVlLFxuICAgICAgICBvZmZzZXQ6IHByb3BzLm9mZnNldFxuICAgICAgfSlcbiAgICB9XG5cbiAgICAvLyB0aGUgcGFzcyB0aGUgZnJvemVuIHBsYWNlbWVudCAoYm91bmRhcnkgdmVyZGljdCArIGFuY2hvci1jZW50ZXJcbiAgICAvLyBzaGlmdCkgaXMgdGFrZW4gZnJvbVxuICAgIGNlbnRlclNoaWZ0ID0gbnVsbFxuICAgIHRyYWNrKClcblxuICAgIHJlc3RvcmVTY3JvbGwoZWwsIHNjcm9sbFRvcCwgc2Nyb2xsTGVmdClcbiAgfVxuXG4gIGNvbnN0IG9uU2Nyb2xsID0gZXZ0ID0+IHtcbiAgICAvLyBhIHNjcm9sbCBpbnNpZGUgdGhlIHBvcHVwIGl0c2VsZiBuZXZlciBtb3ZlcyBpdHMgYW5jaG9yOyB0aGUgaU9TXG4gICAgLy8gdmlzdWFsIHZpZXdwb3J0IGV2ZW50cyBjYXJyeSBhIG5vbi1ub2RlIHRhcmdldFxuICAgIGlmIChcbiAgICAgIGlubmVyUmVmLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAoIShldnQudGFyZ2V0IGluc3RhbmNlb2YgTm9kZSkgfHwgIWlubmVyUmVmLnZhbHVlLmNvbnRhaW5zKGV2dC50YXJnZXQpKVxuICAgICkge1xuICAgICAgdHJhY2soKVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IG9uRGV0YWNoZWRGdWxsc2NyZWVuQ2hhbmdlID0gKCkgPT4ge1xuICAgIC8vIHVzZVNvZnRGdWxsc2NyZWVuKCkgbW92ZWQgYSBzdWJ0cmVlIHRvIDxib2R5PiAob3IgbW92ZWQgaXQgYmFjayk7IGlmXG4gICAgLy8gdGhlIGFuY2hvciB0cmF2ZWxlZCB3aXRoIGl0LCB0aGUgcG9zaXRpb24gd3JpdHRlbiBhdCBzaG93IHRpbWUgaXNcbiAgICAvLyBzdGFsZSAoIzE4NTEzKSBhbmQgbm8gc2Nyb2xsIGV2ZW50IGFubm91bmNlcyB0aGUgbW92ZS4gVGhlXG4gICAgLy8gbm90aWZpY2F0aW9uIGZpcmVzIGJlZm9yZSB0aGUgRE9NIHNldHRsZXMgKGVudGVyOiBiZWZvcmUgdGhlXG4gICAgLy8gZnVsbHNjcmVlbiBzdHlsZXMgYXBwbHk7IGV4aXQ6IGJlZm9yZSB0aGUgZWxlbWVudCBpcyByZXN0b3JlZCksXG4gICAgLy8gc28gcmUtZXhwcmVzcyB0aGUgcGxhY2VtZW50IG9ubHkgYWZ0ZXIgdGhlIG1vdmUgYW5kIHRoZSByZS1yZW5kZXJcbiAgICAvLyBhcmUgZG9uZS4gVGhlIG5hdGl2ZSBlbmdpbmUga2VlcHMgdHJhY2tpbmcgdGhlIGFuY2hvciB3aGVyZXZlciBpdFxuICAgIC8vIHRyYXZlbHMuXG4gICAgbmV4dFRpY2soKCkgPT4ge1xuICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIHNob3dpbmcudmFsdWUgJiZcbiAgICAgICAgICBhbmNob3JFbC52YWx1ZSAhPT0gbnVsbCAmJlxuICAgICAgICAgIGFuY2hvckVsLnZhbHVlLmlzQ29ubmVjdGVkXG4gICAgICAgICkge1xuICAgICAgICAgIHRyYWNrKClcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9KVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBwb3NpdGlvblN0eWxlOiB7IHZhbHVlOiAnJyB9LFxuXG4gICAgdHJhY2ssXG4gICAgdXBkYXRlUG9zaXRpb24sXG4gICAgc2V0QW5jaG9yUG9pbnQocG9pbnQpIHtcbiAgICAgIGFuY2hvclBvaW50ID0gcG9pbnRcbiAgICAgIHBvaW50Qm91bmRhcnkgPSBudWxsXG4gICAgfSxcbiAgICBoYW5kbGVTaG93KCkge1xuICAgICAgYW5jaG9yUG9pbnQgPSBudWxsXG4gICAgICBwb2ludEJvdW5kYXJ5ID0gbnVsbFxuICAgICAgYm91bmRhcnkgPSBudWxsXG4gICAgICBjZW50ZXJTaGlmdCA9IG51bGxcbiAgICAgIHJldHJpZXMgPSAwXG5cbiAgICAgIGFkZERldGFjaGVkRnVsbHNjcmVlbkxpc3RlbmVyKG9uRGV0YWNoZWRGdWxsc2NyZWVuQ2hhbmdlKVxuICAgICAgYWRkU2Nyb2xsVHJhY2tpbmcob25TY3JvbGwpXG4gICAgfSxcbiAgICBoYW5kbGVUaWNrKCkge1xuICAgICAgaWYgKHRyYWNrQ29udGVudCkge1xuICAgICAgICBvYnNlcnZlcj8uZGlzY29ubmVjdCgpXG4gICAgICAgIG9ic2VydmVyID0gdm9pZCAwXG5cbiAgICAgICAgaWYgKGlubmVyUmVmLnZhbHVlICE9PSBudWxsKSB7XG4gICAgICAgICAgLy8gY29udGVudCBjaGFuZ2VzIHJlLWV4cHJlc3MgdGhlIHBsYWNlbWVudCAodGhlIG5hdGl2ZSBlbmdpbmVcbiAgICAgICAgICAvLyBnZXRzIHRoaXMgdGhyb3VnaCBpdHMgbGl2ZSBhbmNob3IoKS90cmFuc2xhdGUgZXhwcmVzc2lvbnMpXG4gICAgICAgICAgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcih0cmFjaylcbiAgICAgICAgICBvYnNlcnZlci5vYnNlcnZlKGlubmVyUmVmLnZhbHVlLCB7XG4gICAgICAgICAgICBhdHRyaWJ1dGVzOiBmYWxzZSxcbiAgICAgICAgICAgIGNoaWxkTGlzdDogdHJ1ZSxcbiAgICAgICAgICAgIGNoYXJhY3RlckRhdGE6IHRydWUsXG4gICAgICAgICAgICBzdWJ0cmVlOiB0cnVlXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICB1cGRhdGVQb3NpdGlvbigpXG5cbiAgICAgIC8vIHRoZSBhbmNob3IgaXRzZWxmIG1heSBzdGlsbCBiZSBhbmltYXRpbmcgd2hlbiB0aGUgcG9wdXAgb3BlbnNcbiAgICAgIC8vIChhIHB1c2ggUUJ0biBzcHJpbmdpbmcgYmFjayBmcm9tIDphY3RpdmUgYWZ0ZXIgdGhlIGNsaWNrIHRoYXRcbiAgICAgIC8vIG9wZW5lZCBpdCwgZm9jdXMvaG92ZXIgc3R5bGVzIG1vdmluZyBpdCwgYW4gZW50ZXJpbmcgcGFyZW50KSxcbiAgICAgIC8vIHNvIGZvbGxvdyBpdCB3aGlsZSB0aGUgZW50ZXIgdHJhbnNpdGlvbiBwbGF5cyBvdXQ7IG90aGVyd2lzZSBhXG4gICAgICAvLyB0cmFuc2l0aW9uLWVuZCByZS1leHByZXNzaW9uIGxhbmRzIGFzIGEgdmlzaWJsZSBzbmFwLCBhbmQgYVxuICAgICAgLy8gcG9wdXAgd2l0aG91dCBvbmUgc3RheXMgcGVybWFuZW50bHkgb2Zmc2V0XG4gICAgICBzdG9wQW5jaG9yVHJhY2tpbmcgPSB0cmFja0FuY2hvck1vdGlvbihcbiAgICAgICAgKCkgPT4gYW5jaG9yRWwudmFsdWUsXG4gICAgICAgIHRyYWNrLFxuICAgICAgICBwcm9wcy50cmFuc2l0aW9uRHVyYXRpb25cbiAgICAgIClcbiAgICB9LFxuICAgIHJlbGVhc2VBbmNob3IoaGlkaW5nSW5Qcm9ncmVzcykge1xuICAgICAgaWYgKG9ic2VydmVyICE9PSB2b2lkIDApIHtcbiAgICAgICAgb2JzZXJ2ZXIuZGlzY29ubmVjdCgpXG4gICAgICAgIG9ic2VydmVyID0gdm9pZCAwXG4gICAgICB9XG5cbiAgICAgIGlmIChzdG9wQW5jaG9yVHJhY2tpbmcgIT09IHZvaWQgMCkge1xuICAgICAgICBzdG9wQW5jaG9yVHJhY2tpbmcoKVxuICAgICAgICBzdG9wQW5jaG9yVHJhY2tpbmcgPSB2b2lkIDBcbiAgICAgIH1cblxuICAgICAgcmVtb3ZlRGV0YWNoZWRGdWxsc2NyZWVuTGlzdGVuZXIob25EZXRhY2hlZEZ1bGxzY3JlZW5DaGFuZ2UpXG5cbiAgICAgIC8vIGhpZGluZ0luUHJvZ3Jlc3Mga2VlcHMgdGhlIHNjcm9sbCB0cmFja2luZyB1bnRpbCB0aGUgbGVhdmVcbiAgICAgIC8vIHRyYW5zaXRpb24gaXMgZG9uZSAodGhlIHBvcHVwIHdvdWxkIGxvc2UgaXRzIHBvc2l0aW9uXG4gICAgICAvLyBtaWQtYW5pbWF0aW9uKSwgbGlrZSB0aGUgbmF0aXZlIGVuZ2luZSBob2xkcyBpdHMgYW5jaG9yIG5hbWVcbiAgICAgIGlmICghaGlkaW5nSW5Qcm9ncmVzcykge1xuICAgICAgICByZW1vdmVTY3JvbGxUcmFja2luZyhvblNjcm9sbClcbiAgICAgICAgYW5jaG9yUG9pbnQgPSBudWxsXG4gICAgICAgIHBvaW50Qm91bmRhcnkgPSBudWxsXG4gICAgICAgIGJvdW5kYXJ5ID0gbnVsbFxuICAgICAgICBjZW50ZXJTaGlmdCA9IG51bGxcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsImltcG9ydCB7IHdhdGNoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBwb3NpdGlvbiB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgY3NzQW5jaG9yU3VwcG9ydCB9IGZyb20gJy4vZW5naW5lL2NvcmUuanMnXG5pbXBvcnQgeyB1c2VDc3NBbmNob3JFbmdpbmUgfSBmcm9tICcuL2VuZ2luZS9hbmNob3ItZW5naW5lLmpzJ1xuaW1wb3J0IHsgdXNlRmFsbGJhY2tFbmdpbmUgfSBmcm9tICcuL2VuZ2luZS9mYWxsYmFjay1lbmdpbmUuanMnXG5cbmV4cG9ydCB7XG4gIHBhcnNlUG9zaXRpb24sXG4gIHZhbGlkYXRlT2Zmc2V0LFxuICB2YWxpZGF0ZVBvc2l0aW9uXG59IGZyb20gJy4vZW5naW5lL2NvcmUuanMnXG5cbmNvbnN0IGVtcHR5U3R5bGUgPSB7IHZhbHVlOiAnJyB9XG5cbi8qXG4gKiBUaGUgcG9zaXRpb25pbmcgb2YgYW4gYW5jaG9yZWQgcG9wdXAgKFFNZW51LCBRVG9vbHRpcCk6IHBpY2tzIHRoZVxuICogZW5naW5lIHBlciBhbmNob3IgZWxlbWVudCAobmF0aXZlIENTUyBhbmNob3IgcG9zaXRpb25pbmcgd2hlcmVcbiAqIGNvcmUuanMnIGNzc0FuY2hvclN1cHBvcnQgc2F5cyBzbywgdGhlIEpTIGZhbGxiYWNrIGVsc2V3aGVyZSkgYW5kXG4gKiBkcml2ZXMgaXQgdGhyb3VnaCB0aGUgcG9wdXAncyBsaWZlY3ljbGUuXG4gKlxuICogQ1NTIGFuY2hvciBuYW1lcyBhcmUgdHJlZS1zY29wZWQ6IHRoZSBwb3B1cCBpcyB0ZWxlcG9ydGVkIHRvIDxib2R5PixcbiAqIHNvIGFuIGFuY2hvci1uYW1lIGRlY2xhcmVkIG9uIGFuIGVsZW1lbnQgaW5zaWRlIGEgc2hhZG93IHJvb3QgKGFcbiAqIHBvcHVwIHVzZWQgaW4gYSB3ZWIgY29tcG9uZW50LCAjMTg1NzYpIG5ldmVyIHJlc29sdmVzIGZyb20gdGhlcmUgYW5kXG4gKiB0aGUgcG9wdXAgd291bGQgbGFuZCBhdCBpdHMgc3RhdGljIHBvc2l0aW9uLiBTdWNoIGFuY2hvcnMgcnVuIHRoZSBKU1xuICogZmFsbGJhY2sgaW5zdGVhZCwgd2hpY2ggbWVhc3VyZXMgYWNyb3NzIHNoYWRvdyBib3VuZGFyaWVzOyBpdCBkb2VzXG4gKiBub3QgaGVhciBzY3JvbGxzIG9mIGNvbnRhaW5lcnMgaW5zaWRlIHRoZSBzaGFkb3cgdHJlZSB0aG91Z2ggKHNjcm9sbFxuICogZXZlbnRzIGFyZSBub3QgY29tcG9zZWQpLCBvbmx5IHRoZSBkb2N1bWVudCdzLlxuICpcbiAqIFRoZSBkZWNpc2lvbiBpcyB0YWtlbiBvbiBzaG93LCBmb3IgdGhlIGFuY2hvciBlbGVtZW50IGluIHBsYWNlIHRoZW4sXG4gKiBhbmQga2VwdCB1bnRpbCB0aGUgYW5jaG9yIGNoYW5nZXMgKGEgc2hhcmVkIHBvcHVwIHJlLXRhcmdldGVkKTsgYW5cbiAqIGFuY2hvciB0aGF0IGNoYW5nZXMgdHJlZSB3aGlsZSBrZWVwaW5nIGl0cyBpZGVudGl0eSwgb3IgdGhhdCByZXNvbHZlc1xuICogaW50byBhIHNoYWRvdyByb290IG9ubHkgYWZ0ZXIgdGhlIHNob3csIGlzIG5vdCByZS1leGFtaW5lZC5cbiAqXG4gKiBVc2FnZTpcbiAqICAgdXNlUG9zaXRpb25FbmdpbmUoe1xuICogICAgIHByb3BzLCAgICAgICAgLy8gb2Zmc2V0LCBtYXhIZWlnaHQsIG1heFdpZHRoLCB0cmFuc2l0aW9uRHVyYXRpb25cbiAqICAgICAgICAgICAgICAgICAgIC8vICgrIGZpdCwgY292ZXIgd2hlcmUgdGhlIHBvcHVwIHN1cHBvcnRzIHRoZW0pXG4gKiAgICAgJHEsXG4gKiAgICAgYW5jaG9yRWwsICAgICAvLyBmcm9tIHVzZUFuY2hvcigpXG4gKiAgICAgaW5uZXJSZWYsICAgICAvLyB0aGUgcG9wdXAncyBjb250ZW50IGVsZW1lbnRcbiAqICAgICBzaG93aW5nLFxuICogICAgIGFuY2hvck9yaWdpbiwgLy8gY29tcHV0ZWQgcGFyc2VQb3NpdGlvbigpIHJlc3VsdHNcbiAqICAgICBzZWxmT3JpZ2luLFxuICogICAgIHRyYWNrQ29udGVudCwgLy8gcmUtZXhwcmVzcyB0aGUgcGxhY2VtZW50IHdoZW4gdGhlIGNvbnRlbnRcbiAqICAgICAgICAgICAgICAgICAgIC8vIG11dGF0ZXMgKGZhbGxiYWNrIGVuZ2luZSBvbmx5OyBvcHQtaW4gYmVjYXVzZVxuICogICAgICAgICAgICAgICAgICAgLy8gaXQgZmlyZXMgb24gZXZlcnkgaW5uZXIgRE9NIGNoYW5nZSlcbiAqICAgICB2aWFDc3NBbmNob3IgIC8vIHRlc3RzIG9ubHk6IGZhbHNlIGZvcmNlcyB0aGUgSlMgZmFsbGJhY2s7XG4gKiAgICAgICAgICAgICAgICAgICAvLyBwcm9kdWN0aW9uIGNvZGUgbGVhdmVzIGl0IHRvIGNzc0FuY2hvclN1cHBvcnRcbiAqICAgfSlcbiAqXG4gKiBSZXR1cm5zOlxuICogICB2aWFDc3NBbmNob3IgICAvLyB3aGljaCBlbmdpbmUgZHJpdmVzIHRoaXMgcG9wdXAgKHJlYWQgaXQgYXQgcmVuZGVyXG4gKiAgICAgICAgICAgICAgICAgIC8vIHRpbWUsIG5ldmVyIGZyb20gYSBjYWNoZWQgY29tcHV0ZWQ6IGl0IGZvbGxvd3NcbiAqICAgICAgICAgICAgICAgICAgLy8gdGhlIGFuY2hvcilcbiAqICAgcG9zaXRpb25TdHlsZSAgLy8gLnZhbHVlOiB0aGUgY29udGVudCBlbGVtZW50J3MgcG9zaXRpb25pbmcgc3R5bGVcbiAqICAgdXBkYXRlUG9zaXRpb24gLy8gdGhlIHBsYWNlbWVudCBkZWNpc2lvbjsgYWxzbyB0aGUgcHVibGljIG1ldGhvZFxuICogICBoYW5kbGVTaG93KHBvaW50RXZ0KSAvLyBvbiBzaG93LCBiZWZvcmUgdGhlIGNvbnRlbnQgcmVuZGVyczsgdGhlXG4gKiAgICAgICAgICAgICAgICAgIC8vIGV2ZW50J3MgY29vcmRpbmF0ZXMgYmVjb21lIHRoZSBhbmNob3IgcG9pbnQgd2hlblxuICogICAgICAgICAgICAgICAgICAvLyBvbmUgaXMgZ2l2ZW5cbiAqICAgaGFuZGxlVGljaygpICAgLy8gb25jZSB0aGUgY29udGVudCBpcyBpbiB0aGUgRE9NICh0aGUgc2hvdyB0aWNrKVxuICogICB0cmFjaygpICAgICAgICAvLyByZS1leHByZXNzIHRoZSBwbGFjZW1lbnQgKGZhbGxiYWNrIGVuZ2luZTsgYVxuICogICAgICAgICAgICAgICAgICAvLyBuby1vcCBvbiB0aGUgbmF0aXZlIG9uZSlcbiAqICAgcmVsZWFzZUFuY2hvcihoaWRpbmdJblByb2dyZXNzKSAvLyBvbiBoaWRlICh0cnVlKSwgdGhlbiBhZ2FpbiB3aGVuXG4gKiAgICAgICAgICAgICAgICAgIC8vIHRoZSBsZWF2ZSB0cmFuc2l0aW9uIGVuZHMgLyBvbiB1bm1vdW50IChmYWxzZSlcbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlUG9zaXRpb25FbmdpbmUoe1xuICBwcm9wcyxcbiAgJHEsXG4gIGFuY2hvckVsLFxuICBpbm5lclJlZixcbiAgc2hvd2luZyxcbiAgYW5jaG9yT3JpZ2luLFxuICBzZWxmT3JpZ2luLFxuICB0cmFja0NvbnRlbnQgPSBmYWxzZSxcbiAgdmlhQ3NzQW5jaG9yID0gY3NzQW5jaG9yU3VwcG9ydFxufSkge1xuICBsZXQgc3RvcFBvc2l0aW9uV2F0Y2hlcixcbiAgICAvLyB0aGUgZW5naW5lIGRyaXZpbmcgdGhlIHBvcHVwLCBkZWNpZGVkIGZvciB0aGUgYW5jaG9yIGVsZW1lbnQgaW5cbiAgICAvLyBgZGVjaWRlZEFuY2hvclJlZmA7IGVhY2gga2luZCBpcyBjcmVhdGVkIG9uIGl0cyBmaXJzdCB1c2UgKGEgcG9wdXBcbiAgICAvLyB0aGF0IG5ldmVyIG9wZW5zIGFsbG9jYXRlcyBuZWl0aGVyKSBhbmQga2VwdFxuICAgIGVuZ2luZSA9IG51bGwsXG4gICAgLy8gaGVsZCB3ZWFrbHk6IGEgaGlkZGVuIHBvcHVwIG11c3Qgbm90IGtlZXAgYSByZW1vdmVkIHRhcmdldCBhbGl2ZVxuICAgIC8vIHVudGlsIGl0cyBuZXh0IHNob3dcbiAgICBkZWNpZGVkQW5jaG9yUmVmID0gbnVsbCxcbiAgICBhbmNob3JFbmdpbmUgPSBudWxsLFxuICAgIGZhbGxiYWNrRW5naW5lID0gbnVsbFxuXG4gIGNvbnN0IGVuZ2luZU9wdGlvbnMgPSB7XG4gICAgYW5jaG9yRWwsXG4gICAgaW5uZXJSZWYsXG4gICAgc2hvd2luZyxcbiAgICBhbmNob3JPcmlnaW4sXG4gICAgc2VsZk9yaWdpbixcbiAgICB0cmFja0NvbnRlbnRcbiAgfVxuXG4gIGZ1bmN0aW9uIHNlbGVjdEVuZ2luZSgpIHtcbiAgICBjb25zdCBlbCA9IGFuY2hvckVsLnZhbHVlXG4gICAgaWYgKGRlY2lkZWRBbmNob3JSZWY/LmRlcmVmKCkgPT09IGVsKSByZXR1cm5cblxuICAgIC8vIHRoZSBhbmNob3IncyB0cmVlIGRlY2lkZXM7IGFuIGFuY2hvciBzdGlsbCB1bnJlc29sdmVkICh0YXJnZXRcbiAgICAvLyBwcm9wKSBpcyBhc3N1bWVkIHRvIGJlIGEgbGlnaHQgRE9NIG9uZVxuICAgIGNvbnN0IG5leHQgPVxuICAgICAgdmlhQ3NzQW5jaG9yICYmIChlbCA9PT0gbnVsbCB8fCAhKGVsLmdldFJvb3ROb2RlKCkgaW5zdGFuY2VvZiBTaGFkb3dSb290KSlcbiAgICAgICAgPyAoYW5jaG9yRW5naW5lID8/PSB1c2VDc3NBbmNob3JFbmdpbmUocHJvcHMsIGVuZ2luZU9wdGlvbnMpKVxuICAgICAgICA6IChmYWxsYmFja0VuZ2luZSA/Pz0gdXNlRmFsbGJhY2tFbmdpbmUocHJvcHMsIGVuZ2luZU9wdGlvbnMpKVxuXG4gICAgaWYgKGVuZ2luZSAhPT0gbmV4dCkge1xuICAgICAgLy8gYSByZS1zaG93IGR1cmluZyB0aGUgbGVhdmUgdHJhbnNpdGlvbiBzdGlsbCBob2xkcyB0aGUgcHJldmlvdXNcbiAgICAgIC8vIGVuZ2luZSdzIGFuY2hvciBuYW1lIC8gc2Nyb2xsIHRyYWNraW5nXG4gICAgICBlbmdpbmU/LnJlbGVhc2VBbmNob3IoZmFsc2UpXG4gICAgICBlbmdpbmUgPSBuZXh0XG4gICAgfVxuXG4gICAgZGVjaWRlZEFuY2hvclJlZiA9IGVsID09PSBudWxsID8gbnVsbCA6IG5ldyBXZWFrUmVmKGVsKVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgdmlhQ3NzQW5jaG9yKCkge1xuICAgICAgcmV0dXJuIGVuZ2luZSA9PT0gbnVsbCA/IHZpYUNzc0FuY2hvciA6IGVuZ2luZSA9PT0gYW5jaG9yRW5naW5lXG4gICAgfSxcbiAgICBnZXQgcG9zaXRpb25TdHlsZSgpIHtcbiAgICAgIHJldHVybiBlbmdpbmUgPT09IG51bGwgPyBlbXB0eVN0eWxlIDogZW5naW5lLnBvc2l0aW9uU3R5bGVcbiAgICB9LFxuICAgIHVwZGF0ZVBvc2l0aW9uKCkge1xuICAgICAgZW5naW5lPy51cGRhdGVQb3NpdGlvbigpXG4gICAgfSxcbiAgICBoYW5kbGVUaWNrKCkge1xuICAgICAgZW5naW5lPy5oYW5kbGVUaWNrKClcbiAgICB9LFxuICAgIHRyYWNrKCkge1xuICAgICAgZW5naW5lPy50cmFjaz8uKClcbiAgICB9LFxuXG4gICAgaGFuZGxlU2hvdyhwb2ludEV2dCkge1xuICAgICAgc2VsZWN0RW5naW5lKClcbiAgICAgIGVuZ2luZS5oYW5kbGVTaG93KClcblxuICAgICAgaWYgKHBvaW50RXZ0ICE9PSB2b2lkIDAgJiYgYW5jaG9yRWwudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3QgcG9zID0gcG9zaXRpb24ocG9pbnRFdnQpXG5cbiAgICAgICAgLy8gYSBrZXlib2FyZCBldmVudCBjYXJyaWVzIG5vIGNvb3JkaW5hdGVzIGFuZCBrZWVwcyB0aGVcbiAgICAgICAgLy8gYW5jaG9yLXJlbGF0aXZlIHBsYWNlbWVudFxuICAgICAgICBpZiAocG9zLmxlZnQgIT09IHZvaWQgMCkge1xuICAgICAgICAgIGNvbnN0IHsgdG9wLCBsZWZ0IH0gPSBhbmNob3JFbC52YWx1ZS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKVxuXG4gICAgICAgICAgZW5naW5lLnNldEFuY2hvclBvaW50KHtcbiAgICAgICAgICAgIGxlZnQ6IHBvcy5sZWZ0IC0gbGVmdCxcbiAgICAgICAgICAgIHRvcDogcG9zLnRvcCAtIHRvcFxuICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHN0b3BQb3NpdGlvbldhdGNoZXIgPT09IHZvaWQgMCkge1xuICAgICAgICAvLyB3aXRoIENTUyBhbmNob3IgcG9zaXRpb25pbmcgdGhlIGFuY2hvcigpIHN0eWxlcyBhZGFwdCBvbiB0aGVpclxuICAgICAgICAvLyBvd24gYW5kIG9ubHkgdGhlIGZyb3plbiBmbGlwL2NhcCBkZWNpc2lvbiBuZWVkcyByZS1jaGVja2luZztcbiAgICAgICAgLy8gdGhlIGZhbGxiYWNrIGVuZ2luZSByZWNvbXB1dGVzIHRoZSB3aG9sZSBwb3NpdGlvbjsgdGhlIGFuY2hvclxuICAgICAgICAvLyBpdHNlbGYgY2FuIGNoYW5nZSB3aGlsZSBvcGVuIChhIHNoYXJlZCBwb3B1cCByZS10YXJnZXRlZCwgb3JcbiAgICAgICAgLy8gYSB0YXJnZXQgcHJvcCB0aGF0IHJlc29sdmVzIHJpZ2h0IGFmdGVyIHRoZSBtb2RlbCB0dXJuZWQgb24pXG4gICAgICAgIHN0b3BQb3NpdGlvbldhdGNoZXIgPSB3YXRjaChcbiAgICAgICAgICBbXG4gICAgICAgICAgICBhbmNob3JFbCxcbiAgICAgICAgICAgICgpID0+XG4gICAgICAgICAgICAgIGAkeyRxLnNjcmVlbi53aWR0aH18JHskcS5zY3JlZW4uaGVpZ2h0fXwke3Byb3BzLnNlbGZ9fGAgK1xuICAgICAgICAgICAgICBgJHtwcm9wcy5hbmNob3J9fCR7JHEubGFuZy5ydGx9YFxuICAgICAgICAgIF0sXG4gICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHNob3dpbmcudmFsdWUpIGVuZ2luZS51cGRhdGVQb3NpdGlvbigpXG4gICAgICAgICAgfVxuICAgICAgICApXG4gICAgICB9XG4gICAgfSxcblxuICAgIHJlbGVhc2VBbmNob3IoaGlkaW5nSW5Qcm9ncmVzcykge1xuICAgICAgaWYgKHN0b3BQb3NpdGlvbldhdGNoZXIgIT09IHZvaWQgMCkge1xuICAgICAgICBzdG9wUG9zaXRpb25XYXRjaGVyKClcbiAgICAgICAgc3RvcFBvc2l0aW9uV2F0Y2hlciA9IHZvaWQgMFxuICAgICAgfVxuXG4gICAgICBlbmdpbmU/LnJlbGVhc2VBbmNob3IoaGlkaW5nSW5Qcm9ncmVzcylcbiAgICB9XG4gIH1cbn1cbiIsImltcG9ydCB7IGNvbXB1dGVkLCBoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUl0ZW1TZWN0aW9uJyxcblxuICBwcm9wczoge1xuICAgIGF2YXRhcjogQm9vbGVhbixcbiAgICB0aHVtYm5haWw6IEJvb2xlYW4sXG4gICAgc2lkZTogQm9vbGVhbixcbiAgICB0b3A6IEJvb2xlYW4sXG4gICAgbm9XcmFwOiBCb29sZWFuXG4gIH0sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMgfSkge1xuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLWl0ZW1fX3NlY3Rpb24gY29sdW1uJyArXG4gICAgICAgIGAgcS1pdGVtX19zZWN0aW9uLS0ke3Byb3BzLmF2YXRhciB8fCBwcm9wcy5zaWRlIHx8IHByb3BzLnRodW1ibmFpbCA/ICdzaWRlJyA6ICdtYWluJ31gICtcbiAgICAgICAgKHByb3BzLnRvcFxuICAgICAgICAgID8gJyBxLWl0ZW1fX3NlY3Rpb24tLXRvcCBqdXN0aWZ5LXN0YXJ0J1xuICAgICAgICAgIDogJyBqdXN0aWZ5LWNlbnRlcicpICtcbiAgICAgICAgKHByb3BzLmF2YXRhciA/ICcgcS1pdGVtX19zZWN0aW9uLS1hdmF0YXInIDogJycpICtcbiAgICAgICAgKHByb3BzLnRodW1ibmFpbCA/ICcgcS1pdGVtX19zZWN0aW9uLS10aHVtYm5haWwnIDogJycpICtcbiAgICAgICAgKHByb3BzLm5vV3JhcCA/ICcgcS1pdGVtX19zZWN0aW9uLS1ub3dyYXAnIDogJycpXG4gICAgKVxuXG4gICAgcmV0dXJuICgpID0+IGgoJ2RpdicsIHsgY2xhc3M6IGNsYXNzZXMudmFsdWUgfSwgaFNsb3Qoc2xvdHMuZGVmYXVsdCkpXG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBjb21wdXRlZCwgaCwgaW5qZWN0LCBzaGFsbG93UmVmIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcbmltcG9ydCB1c2VEYXJrLCB7XG4gIHVzZURhcmtQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1kYXJrL3VzZS1kYXJrLmpzJ1xuaW1wb3J0IHVzZVJvdXRlckxpbmssIHtcbiAgdXNlUm91dGVyTGlua1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXJvdXRlci1saW5rL3VzZS1yb3V0ZXItbGluay5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgbGlzdEtleSB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc3ltYm9scy9zeW1ib2xzLmpzJ1xuaW1wb3J0IHsgaFVuaXF1ZVNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBzdG9wQW5kUHJldmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgaXNLZXlDb2RlIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5rZXlib2FyZC9rZXktY29tcG9zaXRpb24uanMnXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FJdGVtJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcbiAgICAuLi51c2VSb3V0ZXJMaW5rUHJvcHMsXG5cbiAgICB0YWc6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdkaXYnXG4gICAgfSxcblxuICAgIGFjdGl2ZToge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6IG51bGxcbiAgICB9LFxuXG4gICAgY2xpY2thYmxlOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogbnVsbFxuICAgIH0sXG4gICAgLy8gZGVjbGFyZWQgYXMgYSBwcm9wIChhbmQgXCJjbGlja1wiIGxlZnQgb3V0IG9mIGVtaXRzLCBhcyB0aGUgQVBJXG4gICAgLy8gdmFsaWRhdG9yIGZvcmJpZHMgZGVjbGFyaW5nIGJvdGgpIHNvIHRoZSBwcmVzZW5jZSBvZiBhIGNsaWNrXG4gICAgLy8gbGlzdGVuZXIgaXMgb2JzZXJ2YWJsZTogaXQgaW1wbGllcyBjbGlja2FiaWxpdHkgd2hlbiB0aGVcbiAgICAvLyBjbGlja2FibGUgcHJvcCBpcyBub3Qgc2V0XG4gICAgb25DbGljazogRnVuY3Rpb24sXG5cbiAgICBkZW5zZTogQm9vbGVhbixcbiAgICBpbnNldExldmVsOiBOdW1iZXIsXG5cbiAgICByb2xlOiBTdHJpbmcsXG5cbiAgICB0YWJpbmRleDogW1N0cmluZywgTnVtYmVyXSxcblxuICAgIGZvY3VzZWQ6IEJvb2xlYW4sXG4gICAgbWFudWFsRm9jdXM6IEJvb2xlYW5cbiAgfSxcblxuICBlbWl0czogWydrZXl1cCddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCAkcSA9IHVzZVF1YXNhcigpXG5cbiAgICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcbiAgICBjb25zdCB7IGhhc0xpbmssIGxpbmtBdHRycywgbGlua0NsYXNzLCBsaW5rVGFnLCBuYXZpZ2F0ZU9uQ2xpY2sgfSA9XG4gICAgICB1c2VSb3V0ZXJMaW5rKClcblxuICAgIGNvbnN0IHJvb3RSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgYmx1clRhcmdldFJlZiA9IHNoYWxsb3dSZWYobnVsbClcblxuICAgIGNvbnN0IGlzQWN0aW9uYWJsZSA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgKHByb3BzLmNsaWNrYWJsZSA9PT0gbnVsbFxuICAgICAgICAgID8gcHJvcHMub25DbGljayAhPT0gdm9pZCAwXG4gICAgICAgICAgOiBwcm9wcy5jbGlja2FibGUpIHx8XG4gICAgICAgIGhhc0xpbmsudmFsdWUgfHxcbiAgICAgICAgcHJvcHMudGFnID09PSAnbGFiZWwnXG4gICAgKVxuXG4gICAgY29uc3QgaXNDbGlja2FibGUgPSBjb21wdXRlZCgoKSA9PiAhcHJvcHMuZGlzYWJsZSAmJiBpc0FjdGlvbmFibGUudmFsdWUpXG5cbiAgICBjb25zdCBsaXN0Um9sZSA9IGluamVjdChsaXN0S2V5LCBudWxsKVxuXG4gICAgY29uc3Qgcm9sZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGlmIChwcm9wcy5yb2xlICE9PSB2b2lkIDApIHJldHVybiBwcm9wcy5yb2xlXG5cbiAgICAgIGNvbnN0IGN0eCA9IGxpc3RSb2xlICE9PSBudWxsID8gbGlzdFJvbGUudmFsdWUgOiBudWxsXG5cbiAgICAgIGlmIChjdHggPT09ICdtZW51JyB8fCBjdHggPT09ICdtZW51YmFyJykge1xuICAgICAgICAvLyBhY3Rpb25hYmxlIGVudHJpZXMgKGluY2x1ZGluZyBkaXNhYmxlZCBvbmVzLCB3aGljaCBzdGF5XG4gICAgICAgIC8vIHBlcmNlaXZhYmxlIHRocm91Z2ggYXJpYS1kaXNhYmxlZCkgYXJlIHRoZSBtZW51J3MgaXRlbXM7XG4gICAgICAgIC8vIGFueXRoaW5nIGVsc2UgKGhlYWRlcnMsIC4uLikgc3RheXMgZ2VuZXJpY1xuICAgICAgICByZXR1cm4gaXNBY3Rpb25hYmxlLnZhbHVlID8gJ21lbnVpdGVtJyA6IHZvaWQgMFxuICAgICAgfVxuXG4gICAgICBpZiAoaGFzTGluay52YWx1ZSkgcmV0dXJuIHZvaWQgMCAvLyBpbXBsaWNpdCBsaW5rIHJvbGUgb2YgPGE+XG4gICAgICBpZiAoaXNDbGlja2FibGUudmFsdWUpIHJldHVybiAnYnV0dG9uJ1xuXG4gICAgICAvLyB0aGUgbGlzdGl0ZW0gcm9sZSByZXF1aXJlcyBhbiBhbmNlc3RvciB3aXRoIGxpc3Qgc2VtYW50aWNzLFxuICAgICAgLy8gc28gaXQgbWF5IG9ubHkgYmUgY2xhaW1lZCBpbnNpZGUgc3VjaCBhIFFMaXN0XG4gICAgICByZXR1cm4gY3R4ID09PSAnbGlzdCcgPyAnbGlzdGl0ZW0nIDogdm9pZCAwXG4gICAgfSlcblxuICAgIGNvbnN0IGNsYXNzZXMgPSBjb21wdXRlZChcbiAgICAgICgpID0+XG4gICAgICAgICdxLWl0ZW0gcS1pdGVtLXR5cGUgcm93IG5vLXdyYXAnICtcbiAgICAgICAgKHByb3BzLmRlbnNlID8gJyBxLWl0ZW0tLWRlbnNlJyA6ICcnKSArXG4gICAgICAgIChpc0RhcmsoKSA/ICcgcS1pdGVtLS1kYXJrJyA6ICcnKSArXG4gICAgICAgIChoYXNMaW5rLnZhbHVlICYmIHByb3BzLmFjdGl2ZSA9PT0gbnVsbFxuICAgICAgICAgID8gbGlua0NsYXNzLnZhbHVlXG4gICAgICAgICAgOiBwcm9wcy5hY3RpdmVcbiAgICAgICAgICAgID8gYCBxLWl0ZW0tLWFjdGl2ZSR7cHJvcHMuYWN0aXZlQ2xhc3MgIT09IHZvaWQgMCA/IGAgJHtwcm9wcy5hY3RpdmVDbGFzc31gIDogJyd9YFxuICAgICAgICAgICAgOiAnJykgK1xuICAgICAgICAocHJvcHMuZGlzYWJsZSA/ICcgZGlzYWJsZWQnIDogJycpICtcbiAgICAgICAgKGlzQ2xpY2thYmxlLnZhbHVlXG4gICAgICAgICAgPyAnIHEtaXRlbS0tY2xpY2thYmxlIHEtbGluayBjdXJzb3ItcG9pbnRlciAnICtcbiAgICAgICAgICAgIChwcm9wcy5tYW51YWxGb2N1c1xuICAgICAgICAgICAgICA/ICdxLW1hbnVhbC1mb2N1c2FibGUnXG4gICAgICAgICAgICAgIDogJ3EtZm9jdXNhYmxlIHEtaG92ZXJhYmxlJykgK1xuICAgICAgICAgICAgKHByb3BzLmZvY3VzZWQgPyAnIHEtbWFudWFsLWZvY3VzYWJsZS0tZm9jdXNlZCcgOiAnJylcbiAgICAgICAgICA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IHN0eWxlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKHByb3BzLmluc2V0TGV2ZWwgPT09IHZvaWQgMCkgcmV0dXJuIG51bGxcblxuICAgICAgY29uc3QgZGlyID0gJHEubGFuZy5ydGwgPyAnUmlnaHQnIDogJ0xlZnQnXG4gICAgICByZXR1cm4ge1xuICAgICAgICBbJ3BhZGRpbmcnICsgZGlyXTogMTYgKyBwcm9wcy5pbnNldExldmVsICogNTYgKyAncHgnXG4gICAgICB9XG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIG9uQ2xpY2soZSkge1xuICAgICAgaWYgKGlzQ2xpY2thYmxlLnZhbHVlKSB7XG4gICAgICAgIGlmIChibHVyVGFyZ2V0UmVmLnZhbHVlICE9PSBudWxsICYmICFlLnFBdm9pZEZvY3VzKSB7XG4gICAgICAgICAgaWYgKCFlLnFLZXlFdmVudCAmJiBkb2N1bWVudC5hY3RpdmVFbGVtZW50ID09PSByb290UmVmLnZhbHVlKSB7XG4gICAgICAgICAgICBibHVyVGFyZ2V0UmVmLnZhbHVlLmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KVxuICAgICAgICAgIH0gZWxzZSBpZiAoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA9PT0gYmx1clRhcmdldFJlZi52YWx1ZSkge1xuICAgICAgICAgICAgcm9vdFJlZi52YWx1ZS5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBuYXZpZ2F0ZU9uQ2xpY2soZSlcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbktleXVwKGUpIHtcbiAgICAgIGlmIChpc0NsaWNrYWJsZS52YWx1ZSAmJiBpc0tleUNvZGUoZSwgWzEzLCAzMl0pKSB7XG4gICAgICAgIHN0b3BBbmRQcmV2ZW50KGUpXG5cbiAgICAgICAgLy8gZm9yIHJpcHBsZVxuICAgICAgICBlLnFLZXlFdmVudCA9IHRydWVcblxuICAgICAgICAvLyBmb3IgY2xpY2sgdHJpZ2dlclxuICAgICAgICBjb25zdCBldnQgPSBuZXcgTW91c2VFdmVudCgnY2xpY2snLCBlKVxuICAgICAgICBldnQucUtleUV2ZW50ID0gdHJ1ZVxuICAgICAgICByb290UmVmLnZhbHVlLmRpc3BhdGNoRXZlbnQoZXZ0KVxuICAgICAgfVxuXG4gICAgICBlbWl0KCdrZXl1cCcsIGUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25LZXlkb3duKGUpIHtcbiAgICAgIGlmIChpc0NsaWNrYWJsZS52YWx1ZSAmJiBlLmtleUNvZGUgPT09IDMyKSBzdG9wQW5kUHJldmVudChlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENvbnRlbnQoKSB7XG4gICAgICBjb25zdCBjaGlsZCA9IGhVbmlxdWVTbG90KHNsb3RzLmRlZmF1bHQsIFtdKVxuXG4gICAgICBpZiAoaXNDbGlja2FibGUudmFsdWUpIHtcbiAgICAgICAgY2hpbGQudW5zaGlmdChcbiAgICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgICBjbGFzczogJ3EtZm9jdXMtaGVscGVyJyxcbiAgICAgICAgICAgIHRhYmluZGV4OiAtMSxcbiAgICAgICAgICAgIHJlZjogYmx1clRhcmdldFJlZlxuICAgICAgICAgIH0pXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGNoaWxkXG4gICAgfVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICAgIHJlZjogcm9vdFJlZixcbiAgICAgICAgY2xhc3M6IGNsYXNzZXMudmFsdWUsXG4gICAgICAgIHN0eWxlOiBzdHlsZS52YWx1ZSxcbiAgICAgICAgcm9sZTogcm9sZS52YWx1ZSxcbiAgICAgICAgLy8gYm91bmQgcmVnYXJkbGVzcyBvZiBjbGlja2FiaWxpdHk6IGJ1YmJsZWQga2V5IGV2ZW50cyBmcm9tXG4gICAgICAgIC8vIGlubmVyIGNvbnRlbnQgZW1pdCBcImtleXVwXCIgYXMgcGFydCBvZiB0aGUgcHVibGljIGNvbnRyYWN0XG4gICAgICAgIG9uS2V5dXBcbiAgICAgIH1cblxuICAgICAgaWYgKGlzQ2xpY2thYmxlLnZhbHVlKSB7XG4gICAgICAgIC8vIHBvaW50ZXIgbGlzdGVuZXJzIG9uIGEgbm9uLWludGVyYWN0aXZlIGVsZW1lbnQgd291bGQgZmxhZ1xuICAgICAgICAvLyBXQ0FHIGtleWJvYXJkLWFjY2Vzc2liaWxpdHkgY2hlY2tzLCBzbyBiaW5kIHRoZW0gb25seSB3aGVuXG4gICAgICAgIC8vIHRoZSBpdGVtIGlzIHRydWx5IGludGVyYWN0aXZlXG4gICAgICAgIGRhdGEub25DbGljayA9IG9uQ2xpY2tcbiAgICAgICAgZGF0YS5vbktleWRvd24gPSBvbktleWRvd25cbiAgICAgICAgZGF0YS50YWJpbmRleCA9IHByb3BzLnRhYmluZGV4IHx8ICcwJ1xuICAgICAgICBPYmplY3QuYXNzaWduKGRhdGEsIGxpbmtBdHRycy52YWx1ZSlcbiAgICAgIH0gZWxzZSBpZiAoaXNBY3Rpb25hYmxlLnZhbHVlKSB7XG4gICAgICAgIGRhdGFbJ2FyaWEtZGlzYWJsZWQnXSA9ICd0cnVlJ1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gaChsaW5rVGFnLnZhbHVlLCBkYXRhLCBnZXRDb250ZW50KCkpXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHVzZVRpbWVvdXQgZnJvbSAnLi4vdXNlLXRpbWVvdXQvdXNlLXRpbWVvdXQuanMnXG5cbmV4cG9ydCBjb25zdCB1c2VIb3ZlclByb3BzID0ge1xuICBob3ZlcjogQm9vbGVhbixcbiAgaG92ZXJEZWxheToge1xuICAgIHR5cGU6IE51bWJlcixcbiAgICBkZWZhdWx0OiAwXG4gIH0sXG4gIGhvdmVySGlkZURlbGF5OiB7XG4gICAgdHlwZTogTnVtYmVyLFxuICAgIGRlZmF1bHQ6IDE1MFxuICB9XG59XG5cbi8qXG4gKiBUaGUgc2hhcmVkIGVuZ2luZSBiZWhpbmQgdGhlIGhvdmVyL2hvdmVyLWRlbGF5L2hvdmVyLWhpZGUtZGVsYXkgcHJvcHM6XG4gKiBvbmUgdGltZXIgc2VydmVzIGJvdGggdGhlIHBvc3Rwb25lZCBzaG93IGFuZCB0aGUgZ3JhY2UtcGVyaW9kIGhpZGUsIHNvXG4gKiBzY2hlZHVsaW5nIGVpdGhlciBjYW5jZWxzIHRoZSBvdGhlci5cbiAqXG4gKiBUaGUgY29uc3VtZXIga2VlcHMgZXZlcnl0aGluZyB0aGUgY29udHJhY3QgbGVhdmVzIGNvbXBvbmVudC1zcGVjaWZpYzpcbiAqIGhvdyBhIHNob3cvaGlkZSBpcyBwZXJmb3JtZWQsIHRoZSBob3Zlci1zaG93biBib29ra2VlcGluZyAoZm9jdXNcbiAqIGhhbmRsaW5nLCBhY3RpdmF0aW9uIHVwZ3JhZGVzLCBhbmltYXRpbmctY2xpY2sgc3dhbGxvd3MpIGFuZCBhbnlcbiAqIGNyb3NzLXBvcnRhbCBub3RpZmljYXRpb25zLiBJdCBhbHNvIGNsZWFycyB0aGUgdGltZXIgaXRzZWxmIHdoZXJldmVyXG4gKiBhIG5vbi1ob3ZlciBjb2RlIHBhdGggbWFrZXMgYSBwZW5kaW5nIHNob3cvaGlkZSBtb290LlxuICpcbiAqIFVzYWdlOlxuICogICB1c2VIb3Zlcih7XG4gKiAgICAgcHJvcHMsICAgLy8gbXVzdCBjYXJyeSB1c2VIb3ZlclByb3BzXG4gKiAgICAgY2FuU2hvdywgLy8gKGV2dCkgPT4gQm9vbGVhbjsgY2hlY2tlZCB3aGVuIHRoZSBwb2ludGVyIGVudGVyc1xuICogICAgIHNob3csICAgIC8vIChldnQpID0+IHZvaWQ7IHJ1bnMgYWZ0ZXIgaG92ZXItZGVsYXlcbiAqICAgICBjYW5IaWRlLCAvLyAoZXZ0KSA9PiBCb29sZWFuOyBjaGVja2VkIHdoZW4gdGhlIHBvaW50ZXIgbGVhdmVzXG4gKiAgICAgICAgICAgICAgLy8gKGV2dCBtYXkgY29tZSBmcm9tIHRoZSB0YXJnZXQsIHRoZSBwb3B1cCBjb250ZW50LCBvciBhXG4gKiAgICAgICAgICAgICAgLy8gcHJveGllZCBsZWF2ZSwgc28gc2NvcGUgcmUtY2hlY2tzIGJlbG9uZyBoZXJlKVxuICogICAgIGhpZGUgICAgIC8vIChldnQpID0+IHZvaWQ7IHJ1bnMgYWZ0ZXIgaG92ZXItaGlkZS1kZWxheVxuICogICB9KVxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB1c2VIb3Zlcih7IHByb3BzLCBjYW5TaG93LCBzaG93LCBjYW5IaWRlLCBoaWRlIH0pIHtcbiAgY29uc3QgeyByZW1vdmVUaW1lb3V0LCByZWdpc3RlclRpbWVvdXQgfSA9IHVzZVRpbWVvdXQoKVxuXG4gIC8vIHBvaW50ZXJlbnRlciBoYW5kbGVyIGZvciB0aGUgaG92ZXIgdGFyZ2V0XG4gIGZ1bmN0aW9uIGhvdmVyU2hvdyhldnQpIHtcbiAgICAvLyB0b3VjaCBoYXMgbm8gaG92ZXI7IGEgdGFwIGtlZXBzIGFjdGluZyB0aHJvdWdoIHRoZSBjbGljayB0b2dnbGVcbiAgICBpZiAocHJvcHMuaG92ZXIgIT09IHRydWUgfHwgZXZ0LnBvaW50ZXJUeXBlID09PSAndG91Y2gnKSByZXR1cm5cblxuICAgIHJlbW92ZVRpbWVvdXQoKVxuXG4gICAgaWYgKCFjYW5TaG93KGV2dCkpIHJldHVyblxuXG4gICAgaWYgKHByb3BzLmhvdmVyRGVsYXkgPiAwKSB7XG4gICAgICByZWdpc3RlclRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBzaG93KGV2dClcbiAgICAgIH0sIHByb3BzLmhvdmVyRGVsYXkpXG4gICAgfSBlbHNlIHtcbiAgICAgIHNob3coZXZ0KVxuICAgIH1cbiAgfVxuXG4gIC8vIGFsc28gZXhwb3NlZCBvbiBpdHMgb3duIGZvciBsZWF2ZXMgb2JzZXJ2ZWQgYnkgcHJveHkgKGEgZGVzY2VuZGFudFxuICAvLyBwb3B1cCBub3RpZnlpbmcgaXRzIGhvdmVyIGFuY2VzdG9ycyksIHdoaWNoIGNhcnJ5IGEgcG9pbnRlciBldmVudFxuICAvLyB0aGUgYW5jZXN0b3IncyBvd24gRE9NIG5ldmVyIHNhd1xuICBmdW5jdGlvbiBzY2hlZHVsZUhvdmVySGlkZShldnQpIHtcbiAgICByZW1vdmVUaW1lb3V0KClcblxuICAgIGlmICghY2FuSGlkZShldnQpKSByZXR1cm5cblxuICAgIHJlZ2lzdGVyVGltZW91dCgoKSA9PiB7XG4gICAgICBoaWRlKGV2dClcbiAgICB9LCBwcm9wcy5ob3ZlckhpZGVEZWxheSlcbiAgfVxuXG4gIC8vIHBvaW50ZXJsZWF2ZSBoYW5kbGVyIGZvciB0aGUgaG92ZXIgdGFyZ2V0IGFuZCB0aGUgcG9wdXAgY29udGVudFxuICBmdW5jdGlvbiBob3ZlckhpZGUoZXZ0KSB7XG4gICAgaWYgKHByb3BzLmhvdmVyICE9PSB0cnVlIHx8IGV2dC5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJykgcmV0dXJuXG5cbiAgICBzY2hlZHVsZUhvdmVySGlkZShldnQpXG4gIH1cblxuICAvLyBwb2ludGVyZW50ZXIgaGFuZGxlciBmb3IgdGhlIHBvcHVwIGNvbnRlbnQ6IGNhbmNlbHMgYSBwZW5kaW5nIGhpZGVcbiAgZnVuY3Rpb24gb25Ib3ZlckNvbnRlbnRFbnRlcihldnQpIHtcbiAgICBpZiAoZXZ0LnBvaW50ZXJUeXBlICE9PSAndG91Y2gnKSB7XG4gICAgICByZW1vdmVUaW1lb3V0KClcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGNsZWFySG92ZXJUaW1lcjogcmVtb3ZlVGltZW91dCxcbiAgICBob3ZlclNob3csXG4gICAgaG92ZXJIaWRlLFxuICAgIHNjaGVkdWxlSG92ZXJIaWRlLFxuICAgIG9uSG92ZXJDb250ZW50RW50ZXJcbiAgfVxufVxuIiwiaW1wb3J0IHsgbGlzdGVuT3B0cyB9IGZyb20gJy4uL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgcG9ydGFsUHJveHlMaXN0IH0gZnJvbSAnLi4vcHJpdmF0ZS5wb3J0YWwvcG9ydGFsLmpzJ1xuaW1wb3J0IHsgY2xpY2tJc0luRGV0YWNoZWRGdWxsc2NyZWVuIH0gZnJvbSAnLi4vcHJpdmF0ZS5mb2N1cy9kZXRhY2hlZC1mdWxsc2NyZWVuLmpzJ1xuXG5sZXQgdGltZXIgPSBudWxsXG5cbmNvbnN0IHsgbm90UGFzc2l2ZUNhcHR1cmUsIHBhc3NpdmVDYXB0dXJlIH0gPSBsaXN0ZW5PcHRzLFxuICByZWdpc3RlcmVkTGlzdCA9IFtdXG5cbmZ1bmN0aW9uIGdsb2JhbEhhbmRsZXIoZXZ0KSB7XG4gIGlmICh0aW1lciAhPT0gbnVsbCkge1xuICAgIGNsZWFyVGltZW91dCh0aW1lcilcbiAgICB0aW1lciA9IG51bGxcbiAgfVxuXG4gIGNvbnN0IHRhcmdldCA9IGV2dC50YXJnZXRcblxuICBpZiAoXG4gICAgdGFyZ2V0ID09PSB2b2lkIDAgfHxcbiAgICB0YXJnZXQubm9kZVR5cGUgPT09IDggfHxcbiAgICB0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKCduby1wb2ludGVyLWV2ZW50cycpXG4gICkge1xuICAgIHJldHVyblxuICB9XG5cbiAgLy8gYSBtb2RhbCAobm9uLXNlYW1sZXNzKSBRRGlhbG9nIHNoaWVsZHMgcG9wdXBzIG9wZW5lZCBiZWZvcmUgaXQsXG4gIC8vIHNvIG9ubHkgcG9wdXBzIG9wZW5lZCBhZnRlciBpdCBjYW4gYmUgY2xvc2VkIGJ5IHRoaXMgY2xpY2sgKCMxODA5MSlcbiAgbGV0IGNsb3NhYmxlQ29udGVudEVscyA9IG51bGxcbiAgbGV0IHNhd0Nsb3NhYmxlUG9ydGFsID0gZmFsc2VcblxuICBmb3IgKGxldCBpID0gcG9ydGFsUHJveHlMaXN0Lmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgY29uc3QgcHJveHkgPSBwb3J0YWxQcm94eUxpc3RbaV0uJFxuICAgIGNvbnN0IG5hbWUgPSBwcm94eS50eXBlLm5hbWVcblxuICAgIC8vIHNraXAgUVRvb2x0aXAgcG9ydGFsc1xuICAgIGlmIChuYW1lID09PSAnUVRvb2x0aXAnKSBjb250aW51ZVxuXG4gICAgaWYgKG5hbWUgPT09ICdRRGlhbG9nJykge1xuICAgICAgaWYgKHByb3h5LnByb3BzLnNlYW1sZXNzICE9PSB0cnVlKSB7XG4gICAgICAgIGlmIChzYXdDbG9zYWJsZVBvcnRhbCA9PT0gZmFsc2UpIHJldHVyblxuXG4gICAgICAgIGNsb3NhYmxlQ29udGVudEVscyA9IG5ldyBTZXQoXG4gICAgICAgICAgcG9ydGFsUHJveHlMaXN0LnNsaWNlKGkgKyAxKS5tYXAodm0gPT4gdm0uY29udGVudEVsKVxuICAgICAgICApXG4gICAgICAgIGJyZWFrXG4gICAgICB9XG5cbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuXG4gICAgc2F3Q2xvc2FibGVQb3J0YWwgPSB0cnVlXG4gIH1cblxuICBmb3IgKGxldCBpID0gcmVnaXN0ZXJlZExpc3QubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICBjb25zdCBzdGF0ZSA9IHJlZ2lzdGVyZWRMaXN0W2ldXG5cbiAgICBpZiAoXG4gICAgICBjbG9zYWJsZUNvbnRlbnRFbHMgIT09IG51bGwgJiZcbiAgICAgICFjbG9zYWJsZUNvbnRlbnRFbHMuaGFzKHN0YXRlLmlubmVyUmVmLnZhbHVlKVxuICAgICkge1xuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKFxuICAgICAgLy8gYSB0YXJnZXQgaW5zaWRlIGEgY2hpbGQgdGhhdCB1c2VTb2Z0RnVsbHNjcmVlbigpIGhhcyBkZXRhY2hlZCB0byA8Ym9keT5cbiAgICAgIC8vIGlzIHN0aWxsIGxvZ2ljYWxseSBpbnNpZGUgdGhlIHBvcHVwIC8gYW5jaG9yIGl0IHdhcyBtb3ZlZCBvdXQgb2YsXG4gICAgICAvLyBkZXNwaXRlIGZhaWxpbmcgdGhlIHBoeXNpY2FsIGNvbnRhaW5tZW50IHRlc3QgKCMxODUxMilcbiAgICAgIChzdGF0ZS5hbmNob3JFbC52YWx1ZSA9PT0gbnVsbCB8fFxuICAgICAgICAoIXN0YXRlLmFuY2hvckVsLnZhbHVlLmNvbnRhaW5zKHRhcmdldCkgJiZcbiAgICAgICAgICAhY2xpY2tJc0luRGV0YWNoZWRGdWxsc2NyZWVuKHN0YXRlLmFuY2hvckVsLnZhbHVlLCB0YXJnZXQpKSkgJiZcbiAgICAgICh0YXJnZXQgPT09IGRvY3VtZW50LmJvZHkgfHxcbiAgICAgICAgKHN0YXRlLmlubmVyUmVmLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAgICAgIXN0YXRlLmlubmVyUmVmLnZhbHVlLmNvbnRhaW5zKHRhcmdldCkgJiZcbiAgICAgICAgICAhY2xpY2tJc0luRGV0YWNoZWRGdWxsc2NyZWVuKHN0YXRlLmlubmVyUmVmLnZhbHVlLCB0YXJnZXQpKSlcbiAgICApIHtcbiAgICAgIC8vIG1hcmsgdGhlIGV2ZW50IGFzIGJlaW5nIHByb2Nlc3NlZCBieSBjbGlja091dHNpZGVcbiAgICAgIC8vIHVzZWQgdG8gcHJldmVudCByZWZvY3VzIGFmdGVyIG1lbnUgY2xvc2VcbiAgICAgIGV2dC5xQ2xpY2tPdXRzaWRlID0gdHJ1ZVxuICAgICAgc3RhdGUub25DbGlja091dHNpZGUoZXZ0KVxuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm5cbiAgICB9XG4gIH1cbn1cblxuLy8gYSBwYWdlIHRoYXQgY2FuY2VscyBwb2ludGVyZG93biAoQ2VzaXVtIGRvZXMgaXQgb24gZXZlcnkgbW91c2UgcHJlc3MpXG4vLyBzdXBwcmVzc2VzIHRoZSBjb21wYXRpYmlsaXR5IG1vdXNlZG93biBwZXIgdGhlIFBvaW50ZXIgRXZlbnRzIHNwZWMsIHNvXG4vLyBnbG9iYWxIYW5kbGVyKCkgbmV2ZXIgcnVucyBhbmQgdGhlIHBvcHVwIHN0YXlzIG9wZW4gKCMxMjU3NSk7IGEgbW91c2Ugb3Jcbi8vIHBlbiBwb2ludGVyZG93biB0aGVyZWZvcmUgYXJtcyBhIGZhbGxiYWNrIHRoYXQgdGhlIG1vdXNlZG93biBvZiBhIG5vcm1hbFxuLy8gcHJlc3MgY2FuY2VscyBpbiB0aGUgc2FtZSB0YXNrOyB0aGUgY29tcGF0aWJpbGl0eSB0b3VjaHN0YXJ0IGlzIG5ldmVyXG4vLyBzdXBwcmVzc2VkLCBzbyB0b3VjaCBrZWVwcyBpdHMgb3duIHBhdGggKGFuZCBpdHMgY2xpY2stdGhyb3VnaCBwcmV2ZW50aW9uKVxuZnVuY3Rpb24gb25Qb2ludGVyZG93bihldnQpIHtcbiAgaWYgKGV2dC5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJykgcmV0dXJuXG5cbiAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhclRpbWVvdXQodGltZXIpXG4gIHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgdGltZXIgPSBudWxsXG4gICAgZ2xvYmFsSGFuZGxlcihldnQpXG4gIH0sIDApXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRDbGlja091dHNpZGUoY2xpY2tPdXRzaWRlUHJvcHMpIHtcbiAgcmVnaXN0ZXJlZExpc3QucHVzaChjbGlja091dHNpZGVQcm9wcylcblxuICBpZiAocmVnaXN0ZXJlZExpc3QubGVuZ3RoID09PSAxKSB7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvblBvaW50ZXJkb3duLCBwYXNzaXZlQ2FwdHVyZSlcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWRvd24nLCBnbG9iYWxIYW5kbGVyLCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0JywgZ2xvYmFsSGFuZGxlciwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbW92ZUNsaWNrT3V0c2lkZShjbGlja091dHNpZGVQcm9wcykge1xuICBjb25zdCBpbmRleCA9IHJlZ2lzdGVyZWRMaXN0LmluZGV4T2YoY2xpY2tPdXRzaWRlUHJvcHMpXG4gIGlmIChpbmRleCA9PT0gLTEpIHJldHVyblxuXG4gIHJlZ2lzdGVyZWRMaXN0LnNwbGljZShpbmRleCwgMSlcbiAgaWYgKHJlZ2lzdGVyZWRMaXN0Lmxlbmd0aCAhPT0gMCkgcmV0dXJuXG5cbiAgaWYgKHRpbWVyICE9PSBudWxsKSB7XG4gICAgY2xlYXJUaW1lb3V0KHRpbWVyKVxuICAgIHRpbWVyID0gbnVsbFxuICB9XG5cbiAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvblBvaW50ZXJkb3duLCBwYXNzaXZlQ2FwdHVyZSlcbiAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2Vkb3duJywgZ2xvYmFsSGFuZGxlciwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoc3RhcnQnLCBnbG9iYWxIYW5kbGVyLCBub3RQYXNzaXZlQ2FwdHVyZSlcbn1cbiIsImltcG9ydCB7XG4gIFRyYW5zaXRpb24sXG4gIGNvbXB1dGVkLFxuICBnZXRDdXJyZW50SW5zdGFuY2UsXG4gIGgsXG4gIG9uQmVmb3JlVW5tb3VudCxcbiAgcmVmLFxuICBzaGFsbG93UmVmLFxuICB3YXRjaFxufSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZUFuY2hvciwge1xuICB1c2VBbmNob3JQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1hbmNob3IvdXNlLWFuY2hvci5qcydcbmltcG9ydCB1c2VNb2RlbFRvZ2dsZSwge1xuICB1c2VNb2RlbFRvZ2dsZUVtaXRzLFxuICB1c2VNb2RlbFRvZ2dsZVByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLW1vZGVsLXRvZ2dsZS91c2UtbW9kZWwtdG9nZ2xlLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQgdXNlUG9ydGFsIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXBvcnRhbC91c2UtcG9ydGFsLmpzJ1xuaW1wb3J0IHVzZVBvcnRhbFJlZm9jdXMgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtcG9ydGFsLXJlZm9jdXMvdXNlLXBvcnRhbC1yZWZvY3VzLmpzJ1xuaW1wb3J0IHVzZVRyYW5zaXRpb24sIHtcbiAgdXNlVHJhbnNpdGlvblByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXRyYW5zaXRpb24vdXNlLXRyYW5zaXRpb24uanMnXG5pbXBvcnQgdXNlVGljayBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtdGljay91c2UtdGljay5qcydcbmltcG9ydCB1c2VUcmFuc2l0aW9uRW5kIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLXRyYW5zaXRpb24tZW5kL3VzZS10cmFuc2l0aW9uLWVuZC5qcydcbmltcG9ydCB1c2VIb3Zlciwge1xuICB1c2VIb3ZlclByb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWhvdmVyL3VzZS1ob3Zlci5qcydcbmltcG9ydCB1c2VQb3NpdGlvbkVuZ2luZSwge1xuICBwYXJzZVBvc2l0aW9uLFxuICB2YWxpZGF0ZU9mZnNldCxcbiAgdmFsaWRhdGVQb3NpdGlvblxufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1wb3NpdGlvbi1lbmdpbmUvdXNlLXBvc2l0aW9uLWVuZ2luZS5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHtcbiAgY2xvc2VQb3J0YWxNZW51cyxcbiAgZ2V0UG9ydGFsUHJveHlcbn0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5wb3J0YWwvcG9ydGFsLmpzJ1xuaW1wb3J0IHsgZ2V0UGFyZW50UHJveHkgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnZtL3ZtLmpzJ1xuaW1wb3J0IHsgc3RvcEFuZFByZXZlbnQgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7IGhTbG90IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5yZW5kZXIvcmVuZGVyLmpzJ1xuaW1wb3J0IHtcbiAgYWRkRXNjYXBlS2V5LFxuICByZW1vdmVFc2NhcGVLZXlcbn0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5rZXlib2FyZC9lc2NhcGUta2V5LmpzJ1xuaW1wb3J0IHtcbiAgYWRkRm9jdXNvdXQsXG4gIHJlbW92ZUZvY3Vzb3V0XG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuZm9jdXMvZm9jdXNvdXQuanMnXG5pbXBvcnQgeyBjaGlsZEhhc0ZvY3VzIH0gZnJvbSAnLi4vLi4vdXRpbHMvZG9tL2RvbS5qcydcbmltcG9ydCB7XG4gIGFkZENsaWNrT3V0c2lkZSxcbiAgcmVtb3ZlQ2xpY2tPdXRzaWRlXG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY2xpY2stb3V0c2lkZS9jbGljay1vdXRzaWRlLmpzJ1xuaW1wb3J0IHsgYWRkRm9jdXNGbiB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuZm9jdXMvZm9jdXMtbWFuYWdlci5qcydcbmltcG9ydCB7IGZvY3VzSXNJbkRldGFjaGVkRnVsbHNjcmVlbiB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuZm9jdXMvZGV0YWNoZWQtZnVsbHNjcmVlbi5qcydcblxuY29uc3QgdGFiYmFibGVTZWxlY3RvciA9XG4gICdhW2hyZWZdLCBidXR0b246bm90KFtkaXNhYmxlZF0pLCBpbnB1dDpub3QoW2Rpc2FibGVkXSksJyArXG4gICcgc2VsZWN0Om5vdChbZGlzYWJsZWRdKSwgdGV4dGFyZWE6bm90KFtkaXNhYmxlZF0pLCcgK1xuICAnIFt0YWJpbmRleF06bm90KFt0YWJpbmRleF49XCItXCJdKSdcblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUU1lbnUnLFxuXG4gIGluaGVyaXRBdHRyczogZmFsc2UsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VBbmNob3JQcm9wcyxcbiAgICAuLi51c2VNb2RlbFRvZ2dsZVByb3BzLFxuICAgIC4uLnVzZURhcmtQcm9wcyxcbiAgICAuLi51c2VUcmFuc2l0aW9uUHJvcHMsXG5cbiAgICBwZXJzaXN0ZW50OiBCb29sZWFuLFxuICAgIGF1dG9DbG9zZTogQm9vbGVhbixcbiAgICBzZXBhcmF0ZUNsb3NlUG9wdXA6IEJvb2xlYW4sXG4gICAgbm9Fc2NEaXNtaXNzOiBCb29sZWFuLFxuICAgIG5vUm91dGVEaXNtaXNzOiBCb29sZWFuLFxuICAgIG5vUmVmb2N1czogQm9vbGVhbixcbiAgICBub0ZvY3VzOiBCb29sZWFuLFxuXG4gICAgZml0OiBCb29sZWFuLFxuICAgIGNvdmVyOiBCb29sZWFuLFxuXG4gICAgc3F1YXJlOiBCb29sZWFuLFxuXG4gICAgYW5jaG9yOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICB2YWxpZGF0b3I6IHZhbGlkYXRlUG9zaXRpb25cbiAgICB9LFxuICAgIHNlbGY6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIHZhbGlkYXRvcjogdmFsaWRhdGVQb3NpdGlvblxuICAgIH0sXG4gICAgb2Zmc2V0OiB7XG4gICAgICB0eXBlOiBBcnJheSxcbiAgICAgIHZhbGlkYXRvcjogdmFsaWRhdGVPZmZzZXRcbiAgICB9LFxuXG4gICAgdG91Y2hQb3NpdGlvbjogQm9vbGVhbixcblxuICAgIC4uLnVzZUhvdmVyUHJvcHMsXG5cbiAgICBtYXhIZWlnaHQ6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6IG51bGxcbiAgICB9LFxuICAgIG1heFdpZHRoOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiBudWxsXG4gICAgfVxuICB9LFxuXG4gIGVtaXRzOiBbLi4udXNlTW9kZWxUb2dnbGVFbWl0cywgJ2NsaWNrJywgJ2VzY2FwZUtleSddLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0LCBhdHRycyB9KSB7XG4gICAgbGV0IGF2b2lkQXV0b0Nsb3NlLFxuICAgICAgLy8gc2V0IHdoaWxlIHRoZSBjdXJyZW50IFwic2hvd1wiIHdhcyB0cmlnZ2VyZWQgYnkgaG92ZXJpbmcgdGhlIGFuY2hvcixcbiAgICAgIC8vIGluIHdoaWNoIGNhc2UgdGhlIG1lbnUgbXVzdCBsZWF2ZSBmb2N1cyB3aGVyZXZlciBpdCBhbHJlYWR5IGlzXG4gICAgICBob3ZlclNob3duID0gZmFsc2VcblxuICAgIGNvbnN0IHZtID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgICBjb25zdCB7IHByb3h5IH0gPSB2bVxuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICAgIGNvbnN0IGlubmVyUmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IHNob3dpbmcgPSByZWYoZmFsc2UpXG5cbiAgICBjb25zdCBoaWRlT25Sb3V0ZUNoYW5nZSA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT4gIXByb3BzLnBlcnNpc3RlbnQgJiYgIXByb3BzLm5vUm91dGVEaXNtaXNzXG4gICAgKVxuXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG4gICAgY29uc3QgeyByZWdpc3RlclRpY2ssIHJlbW92ZVRpY2sgfSA9IHVzZVRpY2soKVxuICAgIGNvbnN0IHsgcmVnaXN0ZXJUcmFuc2l0aW9uRW5kIH0gPSB1c2VUcmFuc2l0aW9uRW5kKHByb3BzKVxuICAgIGNvbnN0IHsgdHJhbnNpdGlvblByb3BzLCB0cmFuc2l0aW9uU3R5bGUgfSA9IHVzZVRyYW5zaXRpb24ocHJvcHMpXG5cbiAgICBjb25zdCB7IGFuY2hvckVsLCBjYW5TaG93LCBhbmNob3JFdmVudHMgfSA9IHVzZUFuY2hvcih7XG4gICAgICBzaG93aW5nLFxuICAgICAgLy8gdGhlIGFuY2hvciBpcyB0aGUgY29udHJvbCB0aGF0IG9wZW5zIHRoaXMgcG9wdXAsIHNvIGl0IGNhcnJpZXNcbiAgICAgIC8vIHRoZSBkaXNjbG9zdXJlIHN0YXRlOyBhIHJvbGUgZGVjbGFyZWQgb24gdGhlIHBvcHVwIHRocm91Z2hcbiAgICAgIC8vIGZhbGwtdGhyb3VnaCBhdHRycyBpcyB3aGF0IGFyaWEtaGFzcG9wdXAgY2FuIG5hbWVcbiAgICAgIGdldFBvcHVwUm9sZTogKCkgPT4gYXR0cnMucm9sZVxuICAgIH0pXG5cbiAgICBjb25zdCB7IHNob3csIGhpZGUgfSA9IHVzZU1vZGVsVG9nZ2xlKHtcbiAgICAgIHNob3dpbmcsXG4gICAgICBjYW5TaG93LFxuICAgICAgY2FuSGlkZShldnQpIHtcbiAgICAgICAgLy8gaWYgdGhlIG1lbnUgaXMgYmVpbmcgaG92ZXJlZCwgdGhlbiBhIGNsaWNrIG9uIHRoZSBhbmNob3JcbiAgICAgICAgLy8gd2hpbGUgaXQgaXMgb3BlbmluZyBzaG91bGQgbm90IGNsb3NlIGl0XG4gICAgICAgIHJldHVybiBob3ZlclNob3duICYmIHBvcnRhbElzT3BlbmluZygpID8gZXZ0Py50eXBlICE9PSAnY2xpY2snIDogdHJ1ZVxuICAgICAgfSxcbiAgICAgIGhhbmRsZVNob3csXG4gICAgICBoYW5kbGVIaWRlLFxuICAgICAgaGFuZGxlUm91dGVDaGFuZ2UsXG4gICAgICBoaWRlT25Sb3V0ZUNoYW5nZSxcbiAgICAgIHByb2Nlc3NPbk1vdW50OiB0cnVlXG4gICAgfSlcblxuICAgIGNvbnN0IHtcbiAgICAgIGNsZWFySG92ZXJUaW1lcixcbiAgICAgIGhvdmVyU2hvdyxcbiAgICAgIHNjaGVkdWxlSG92ZXJIaWRlLFxuICAgICAgb25Ib3ZlckNvbnRlbnRFbnRlclxuICAgIH0gPSB1c2VIb3Zlcih7XG4gICAgICBwcm9wcyxcbiAgICAgIGNhblNob3c6ICgpID0+ICFzaG93aW5nLnZhbHVlLFxuICAgICAgc2hvdyxcbiAgICAgIGNhbkhpZGU6IGV2dCA9PiBzaG93aW5nLnZhbHVlICYmICFob3ZlcldpdGhpblNjb3BlKGV2dC5yZWxhdGVkVGFyZ2V0KSxcbiAgICAgIGhpZGVcbiAgICB9KVxuXG4gICAgLy8gcmVmZXJlbmNlZCBieSBuYW1lIHdoZW4gdXNlQW5jaG9yIHdpcmVzIHRoZSBhbmNob3IncyBob3ZlciBldmVudHNcbiAgICBPYmplY3QuYXNzaWduKGFuY2hvckV2ZW50cywgeyBob3ZlclNob3csIGhvdmVySGlkZSB9KVxuXG4gICAgY29uc3QgeyBzaG93UG9ydGFsLCBoaWRlUG9ydGFsLCBwb3J0YWxJc09wZW5pbmcsIHJlbmRlclBvcnRhbCB9ID0gdXNlUG9ydGFsKFxuICAgICAgdm0sXG4gICAgICBpbm5lclJlZixcbiAgICAgIHJlbmRlclBvcnRhbENvbnRlbnQsXG4gICAgICAnbWVudSdcbiAgICApXG5cbiAgICBjb25zdCB7XG4gICAgICBjYXB0dXJlUmVmb2N1c1RhcmdldCxcbiAgICAgIGNsZWFyUmVmb2N1c1RhcmdldCxcbiAgICAgIHJlc3RvcmVGb2N1cyxcbiAgICAgIHJlc3RvcmVGb2N1c1N5bmMsXG4gICAgICBhZG9wdFJlZm9jdXNUYXJnZXRcbiAgICB9ID0gdXNlUG9ydGFsUmVmb2N1cyhcbiAgICAgIHByb3BzLFxuICAgICAgKCkgPT4gIXByb3BzLm5vRm9jdXMgJiYgIWhvdmVyU2hvd24gJiYgcG9ydGFsSXNPcGVuaW5nKClcbiAgICApXG5cbiAgICBjb25zdCBjbGlja091dHNpZGVQcm9wcyA9IHtcbiAgICAgIGFuY2hvckVsLFxuICAgICAgaW5uZXJSZWYsXG4gICAgICBvbkNsaWNrT3V0c2lkZShlKSB7XG4gICAgICAgIGlmICghcHJvcHMucGVyc2lzdGVudCAmJiBzaG93aW5nLnZhbHVlKSB7XG4gICAgICAgICAgaGlkZShlKVxuXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgLy8gYSBkaXNtaXNzaW5nIHRhcCBtdXN0IG5vdCBjbGljayB0aHJvdWdoIHRvIHRoZSBlbGVtZW50XG4gICAgICAgICAgICAvLyB1bmRlcm5lYXRoICh0aGUgbW9iaWxlIGNvbnZlbnRpb24pXG4gICAgICAgICAgICBlLnR5cGUgPT09ICd0b3VjaHN0YXJ0JyB8fFxuICAgICAgICAgICAgLy8gcHJldmVudCBhIHByZXNzIG9uIGEgZGlhbG9nIGJhY2tkcm9wIGZyb20gYWxzb1xuICAgICAgICAgICAgLy8gY2xvc2luZyB0aGUgZGlhbG9nXG4gICAgICAgICAgICBlLnRhcmdldC5jbGFzc0xpc3QuY29udGFpbnMoJ3EtZGlhbG9nX19iYWNrZHJvcCcpXG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICBzdG9wQW5kUHJldmVudChlKVxuICAgICAgICAgIH1cblxuICAgICAgICAgIHJldHVybiB0cnVlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBhbmNob3JPcmlnaW4gPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcGFyc2VQb3NpdGlvbihcbiAgICAgICAgcHJvcHMuYW5jaG9yIHx8IChwcm9wcy5jb3ZlciA/ICdjZW50ZXIgbWlkZGxlJyA6ICdib3R0b20gc3RhcnQnKSxcbiAgICAgICAgJHEubGFuZy5ydGxcbiAgICAgIClcbiAgICApXG5cbiAgICBjb25zdCBzZWxmT3JpZ2luID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLmNvdmVyXG4gICAgICAgID8gYW5jaG9yT3JpZ2luLnZhbHVlXG4gICAgICAgIDogcGFyc2VQb3NpdGlvbihwcm9wcy5zZWxmIHx8ICd0b3Agc3RhcnQnLCAkcS5sYW5nLnJ0bClcbiAgICApXG5cbiAgICBjb25zdCBwb3NFbmdpbmUgPSB1c2VQb3NpdGlvbkVuZ2luZSh7XG4gICAgICBwcm9wcyxcbiAgICAgICRxLFxuICAgICAgYW5jaG9yRWwsXG4gICAgICBpbm5lclJlZixcbiAgICAgIHNob3dpbmcsXG4gICAgICBhbmNob3JPcmlnaW4sXG4gICAgICBzZWxmT3JpZ2luXG4gICAgfSlcblxuICAgIGNvbnN0IG1lbnVDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3EtbWVudSBzY3JvbGwnICtcbiAgICAgICAgKHByb3BzLnNxdWFyZSA/ICcgcS1tZW51LS1zcXVhcmUnIDogJycpICtcbiAgICAgICAgKGlzRGFyaygpID8gJyBxLW1lbnUtLWRhcmsgcS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IG9uRXZlbnRzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLmF1dG9DbG9zZSA/IHsgb25DbGljazogb25BdXRvQ2xvc2UgfSA6IHt9XG4gICAgKVxuXG4gICAgY29uc3QgaGFuZGxlc0ZvY3VzID0gY29tcHV0ZWQoKCkgPT4gc2hvd2luZy52YWx1ZSAmJiAhcHJvcHMucGVyc2lzdGVudClcblxuICAgIHdhdGNoKGhhbmRsZXNGb2N1cywgdmFsID0+IHtcbiAgICAgIGlmICh2YWwpIHtcbiAgICAgICAgYWRkRXNjYXBlS2V5KG9uRXNjYXBlS2V5KVxuICAgICAgICBhZGRDbGlja091dHNpZGUoY2xpY2tPdXRzaWRlUHJvcHMpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZW1vdmVFc2NhcGVLZXkob25Fc2NhcGVLZXkpXG4gICAgICAgIHJlbW92ZUNsaWNrT3V0c2lkZShjbGlja091dHNpZGVQcm9wcylcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgZnVuY3Rpb24gZm9jdXMoKSB7XG4gICAgICBhZGRGb2N1c0ZuKCgpID0+IHtcbiAgICAgICAgbGV0IG5vZGUgPSBpbm5lclJlZi52YWx1ZVxuXG4gICAgICAgIC8vIHRoZSByZWYgY2FuIGhvbGQgYSBub24tRWxlbWVudCBzdHViIGluIG5vbi1icm93c2VyIHRlc3QgZW52aXJvbm1lbnRzXG4gICAgICAgIGlmIChcbiAgICAgICAgICBub2RlICYmXG4gICAgICAgICAgbm9kZS5jb250YWlucyAhPT0gdm9pZCAwICYmXG4gICAgICAgICAgIW5vZGUuY29udGFpbnMoZG9jdW1lbnQuYWN0aXZlRWxlbWVudClcbiAgICAgICAgKSB7XG4gICAgICAgICAgbm9kZSA9XG4gICAgICAgICAgICBub2RlLnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgICAgICAgICdbYXV0b2ZvY3VzXVt0YWJpbmRleF0sIFtkYXRhLWF1dG9mb2N1c11bdGFiaW5kZXhdJ1xuICAgICAgICAgICAgKSB8fFxuICAgICAgICAgICAgbm9kZS5xdWVyeVNlbGVjdG9yKFxuICAgICAgICAgICAgICAnW2F1dG9mb2N1c10gW3RhYmluZGV4XSwgW2RhdGEtYXV0b2ZvY3VzXSBbdGFiaW5kZXhdJ1xuICAgICAgICAgICAgKSB8fFxuICAgICAgICAgICAgbm9kZS5xdWVyeVNlbGVjdG9yKCdbYXV0b2ZvY3VzXSwgW2RhdGEtYXV0b2ZvY3VzXScpIHx8XG4gICAgICAgICAgICBub2RlXG5cbiAgICAgICAgICBub2RlLmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIC8vIGlzIHRoZSBwb2ludGVyIHN0aWxsIG92ZXIgdGhlIG1lbnUncyBvd24gc2NvcGU6IGl0cyBhbmNob3IsIGl0c1xuICAgIC8vIGNvbnRlbnQsIG9yIGEgcG9wdXAgb3BlbmVkIGZyb20gd2l0aGluIGl0PyAodGhlIGxhdHRlciBpcyByZW5kZXJlZFxuICAgIC8vIGluIGEgc2libGluZyBwb3J0YWwsIHNvIGl0IGlzIG5ldmVyIGEgRE9NIGRlc2NlbmRhbnQgb2YgdGhlIGNvbnRlbnQpXG4gICAgZnVuY3Rpb24gaG92ZXJXaXRoaW5TY29wZShlbCkge1xuICAgICAgaWYgKGVsID09PSBudWxsIHx8IGVsID09PSB2b2lkIDApIHJldHVybiBmYWxzZVxuXG4gICAgICBpZiAoXG4gICAgICAgIChhbmNob3JFbC52YWx1ZSAhPT0gbnVsbCAmJiBhbmNob3JFbC52YWx1ZS5jb250YWlucyhlbCkpIHx8XG4gICAgICAgIChpbm5lclJlZi52YWx1ZSAhPT0gbnVsbCAmJiBpbm5lclJlZi52YWx1ZS5jb250YWlucyhlbCkpXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgIH1cblxuICAgICAgbGV0IHBvcnRhbFByb3h5ID0gZ2V0UG9ydGFsUHJveHkoZWwpXG4gICAgICB3aGlsZSAocG9ydGFsUHJveHkgIT09IHZvaWQgMCAmJiBwb3J0YWxQcm94eSAhPT0gbnVsbCkge1xuICAgICAgICBpZiAocG9ydGFsUHJveHkgPT09IHByb3h5KSByZXR1cm4gdHJ1ZVxuICAgICAgICBwb3J0YWxQcm94eSA9IGdldFBhcmVudFByb3h5KHBvcnRhbFByb3h5KVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBob3ZlckhpZGUoZXZ0KSB7XG4gICAgICBpZiAoZXZ0LnBvaW50ZXJUeXBlID09PSAndG91Y2gnKSByZXR1cm5cblxuICAgICAgc2NoZWR1bGVIb3ZlckhpZGUoZXZ0KVxuXG4gICAgICAvLyBhIGxlYXZlIGFjcm9zcyBhIHBvcnRhbCBib3VuZGFyeSBpcyBpbnZpc2libGUgdG8gdGhlIGFuY2VzdG9yXG4gICAgICAvLyBtZW51cycgRE9NICh0aGVpciBjb250ZW50IGxpdmVzIGluIHNpYmxpbmcgcG9ydGFscyksIHNvIHRoZXkgZ2V0XG4gICAgICAvLyB0b2xkIGRpcmVjdGx5OyBlYWNoIG9uZSByZS1jaGVja3MgaXRzIG93biBzY29wZSBiZWZvcmUgaGlkaW5nXG4gICAgICBsZXQgcGFyZW50ID0gZ2V0UGFyZW50UHJveHkocHJveHkpXG4gICAgICB3aGlsZSAocGFyZW50ICE9PSB2b2lkIDAgJiYgcGFyZW50ICE9PSBudWxsKSB7XG4gICAgICAgIGlmIChwYXJlbnQuJG9wdGlvbnMubmFtZSA9PT0gJ1FNZW51JyAmJiBwYXJlbnQuJHByb3BzLmhvdmVyID09PSB0cnVlKSB7XG4gICAgICAgICAgcGFyZW50Ll9fcUhvdmVySGlkZT8uKGV2dClcbiAgICAgICAgfVxuICAgICAgICBwYXJlbnQgPSBnZXRQYXJlbnRQcm94eShwYXJlbnQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaGFuZGxlU2hvdyhldnQpIHtcbiAgICAgIC8vIGEgaG92ZXItdHJpZ2dlcmVkIG9wZW4gbXVzdCBub3Qgc3RlYWwgZm9jdXMgZnJvbSB3aGVyZXZlciB0aGVcbiAgICAgIC8vIHVzZXIgY3VycmVudGx5IGlzLCBub3IgaGFuZCBpdCBhbnl3aGVyZSB3aGVuIGhpZGluZ1xuICAgICAgaG92ZXJTaG93biA9IHByb3BzLmhvdmVyICYmIGV2dD8udHlwZSA9PT0gJ3BvaW50ZXJlbnRlcidcblxuICAgICAgY2xlYXJIb3ZlclRpbWVyKClcblxuICAgICAgY2FwdHVyZVJlZm9jdXNUYXJnZXQoaG92ZXJTaG93bilcblxuICAgICAgYWRkRm9jdXNvdXQob25Gb2N1c291dClcblxuICAgICAgc2hvd1BvcnRhbChmYWxzZSwgaG92ZXJTaG93bilcblxuICAgICAgLy8gdG91Y2gtcG9zaXRpb24gbGF0Y2hlcyBvbnRvIHRoZSBjb29yZGluYXRlcyBvZiBhIGRlbGliZXJhdGVcbiAgICAgIC8vIGNsaWNrL3RhcDsgYSBob3Zlci1zaG93J3MgcG9pbnRlcmVudGVyIG9ubHkgY2FycmllcyB0aGUgcG9pbnRcbiAgICAgIC8vIHdoZXJlIHRoZSBwb2ludGVyIGhhcHBlbmVkIHRvIGNyb3NzIHRoZSB0YXJnZXQncyBlZGdlXG4gICAgICBwb3NFbmdpbmUuaGFuZGxlU2hvdyhcbiAgICAgICAgIWhvdmVyU2hvd24gJiYgKHByb3BzLnRvdWNoUG9zaXRpb24gfHwgcHJvcHMuY29udGV4dE1lbnUpID8gZXZ0IDogdm9pZCAwXG4gICAgICApXG5cbiAgICAgIGlmICghcHJvcHMubm9Gb2N1cyAmJiAhaG92ZXJTaG93bikge1xuICAgICAgICBkb2N1bWVudC5hY3RpdmVFbGVtZW50LmJsdXIoKVxuICAgICAgfVxuXG4gICAgICAvLyBzaG91bGQgcmVtb3ZlVGljaygpIGlmIHRoaXMgZ2V0cyByZW1vdmVkXG4gICAgICByZWdpc3RlclRpY2soKCkgPT4ge1xuICAgICAgICBwb3NFbmdpbmUuaGFuZGxlVGljaygpXG4gICAgICAgIGlmICghcHJvcHMubm9Gb2N1cyAmJiAhaG92ZXJTaG93bikgZm9jdXMoKVxuICAgICAgfSlcblxuICAgICAgcmVnaXN0ZXJUcmFuc2l0aW9uRW5kKCgpID0+IHtcbiAgICAgICAgLy8gcmVxdWlyZWQgaW4gb3JkZXIgdG8gYXZvaWQgdGhlIFwiZG91YmxlLXRhcCBuZWVkZWRcIiBpc3N1ZVxuICAgICAgICBpZiAoJHEucGxhdGZvcm0uaXMuaW9zKSB7XG4gICAgICAgICAgLy8gaWYgYXV0by1jbG9zZSwgdGhlbiB0aGlzIGNsaWNrIHNob3VsZFxuICAgICAgICAgIC8vIG5vdCBjbG9zZSB0aGUgbWVudVxuICAgICAgICAgIGF2b2lkQXV0b0Nsb3NlID0gcHJvcHMuYXV0b0Nsb3NlXG4gICAgICAgICAgaW5uZXJSZWYudmFsdWUuY2xpY2soKVxuICAgICAgICB9XG5cbiAgICAgICAgcG9zRW5naW5lLnRyYWNrKClcbiAgICAgICAgc2hvd1BvcnRhbCh0cnVlKSAvLyBkb25lIHNob3dpbmcgcG9ydGFsXG4gICAgICAgIGVtaXQoJ3Nob3cnLCBldnQpXG4gICAgICB9KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGhhbmRsZUhpZGUoZXZ0KSB7XG4gICAgICBob3ZlclNob3duID0gZmFsc2VcblxuICAgICAgcmVtb3ZlVGljaygpXG4gICAgICBoaWRlUG9ydGFsKClcbiAgICAgIGFuY2hvckNsZWFudXAodHJ1ZSlcblxuICAgICAgaWYgKFxuICAgICAgICAvLyBtZW51IHdhcyBoaWRkZW4gZnJvbSBjb2RlIG9yIEVTQyBwbHVnaW5cbiAgICAgICAgZXZ0ID09PSB2b2lkIDAgfHxcbiAgICAgICAgLy8gbWVudSB3YXMgbm90IGNsb3NlZCBmcm9tIGEgbW91c2Ugb3IgdG91Y2ggY2xpY2tPdXRzaWRlXG4gICAgICAgICFldnQucUNsaWNrT3V0c2lkZVxuICAgICAgKSB7XG4gICAgICAgIHJlc3RvcmVGb2N1cyhldnQpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjbGVhclJlZm9jdXNUYXJnZXQoKVxuICAgICAgfVxuXG4gICAgICByZWdpc3RlclRyYW5zaXRpb25FbmQoKCkgPT4ge1xuICAgICAgICBoaWRlUG9ydGFsKHRydWUpIC8vIGRvbmUgaGlkaW5nLCBub3cgZGVzdHJveVxuICAgICAgICBwb3NFbmdpbmUucmVsZWFzZUFuY2hvcihmYWxzZSlcbiAgICAgICAgZW1pdCgnaGlkZScsIGV2dClcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gaGFuZGxlUm91dGVDaGFuZ2UoKSB7XG4gICAgICBjbGVhclJlZm9jdXNUYXJnZXQoKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGFuY2hvckNsZWFudXAoaGlkaW5nSW5Qcm9ncmVzcykge1xuICAgICAgY2xlYXJIb3ZlclRpbWVyKClcbiAgICAgIHBvc0VuZ2luZS5yZWxlYXNlQW5jaG9yKGhpZGluZ0luUHJvZ3Jlc3MpXG5cbiAgICAgIGlmIChoaWRpbmdJblByb2dyZXNzIHx8IHNob3dpbmcudmFsdWUpIHtcbiAgICAgICAgcmVtb3ZlRm9jdXNvdXQob25Gb2N1c291dClcbiAgICAgICAgcmVtb3ZlQ2xpY2tPdXRzaWRlKGNsaWNrT3V0c2lkZVByb3BzKVxuICAgICAgICByZW1vdmVFc2NhcGVLZXkob25Fc2NhcGVLZXkpXG4gICAgICB9XG5cbiAgICAgIGlmICghaGlkaW5nSW5Qcm9ncmVzcykge1xuICAgICAgICBjbGVhclJlZm9jdXNUYXJnZXQoKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQXV0b0Nsb3NlKGUpIHtcbiAgICAgIC8vIGlmIGF1dG8tY2xvc2UsIHRoZW4gdGhlIGlvcyBkb3VibGUtdGFwIGZpeCB3aGljaFxuICAgICAgLy8gaXNzdWVzIGEgY2xpY2sgc2hvdWxkIG5vdCBjbG9zZSB0aGUgbWVudVxuICAgICAgaWYgKCFhdm9pZEF1dG9DbG9zZSkge1xuICAgICAgICBjbG9zZVBvcnRhbE1lbnVzKHByb3h5LCBlKVxuICAgICAgICBlbWl0KCdjbGljaycsIGUpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhdm9pZEF1dG9DbG9zZSA9IGZhbHNlXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Gb2N1c291dChldnQpIHtcbiAgICAgIC8vIHRoZSBmb2N1cyBpcyBub3QgaW4gYSB2dWUgY2hpbGQgY29tcG9uZW50XG4gICAgICBpZiAoXG4gICAgICAgIGhhbmRsZXNGb2N1cy52YWx1ZSAmJlxuICAgICAgICAhcHJvcHMubm9Gb2N1cyAmJlxuICAgICAgICAhaG92ZXJTaG93biAmJlxuICAgICAgICAhY2hpbGRIYXNGb2N1cyhpbm5lclJlZi52YWx1ZSwgZXZ0LnRhcmdldCkgJiZcbiAgICAgICAgIWZvY3VzSXNJbkRldGFjaGVkRnVsbHNjcmVlbihpbm5lclJlZi52YWx1ZSwgZXZ0LnRhcmdldClcbiAgICAgICkge1xuICAgICAgICBmb2N1cygpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Fc2NhcGVLZXkoZXZ0KSB7XG4gICAgICBpZiAoIXByb3BzLm5vRXNjRGlzbWlzcykge1xuICAgICAgICBlbWl0KCdlc2NhcGVLZXknKVxuICAgICAgICBoaWRlKGV2dClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvblBvcnRhbEtleWRvd24oZXZ0KSB7XG4gICAgICBpZiAoXG4gICAgICAgIGV2dC5rZXlDb2RlICE9PSA5IHx8IC8vIFRBQiBrZXlcbiAgICAgICAgZXZ0LmRlZmF1bHRQcmV2ZW50ZWQgfHxcbiAgICAgICAgIWhhbmRsZXNGb2N1cy52YWx1ZSB8fFxuICAgICAgICBpbm5lclJlZi52YWx1ZSA9PT0gbnVsbFxuICAgICAgKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBpbm5lciA9IGlubmVyUmVmLnZhbHVlXG4gICAgICBjb25zdCB0YWJiYWJsZXMgPSBpbm5lci5xdWVyeVNlbGVjdG9yQWxsKHRhYmJhYmxlU2VsZWN0b3IpXG4gICAgICBjb25zdCBlZGdlID1cbiAgICAgICAgdGFiYmFibGVzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gbnVsbFxuICAgICAgICAgIDogdGFiYmFibGVzW2V2dC5zaGlmdEtleSA/IDAgOiB0YWJiYWJsZXMubGVuZ3RoIC0gMV1cblxuICAgICAgaWYgKFxuICAgICAgICBlZGdlICE9PSBudWxsICYmXG4gICAgICAgIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IGVkZ2UgJiZcbiAgICAgICAgIShldnQuc2hpZnRLZXkgJiYgZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA9PT0gaW5uZXIpXG4gICAgICApIHtcbiAgICAgICAgLy8gZm9jdXMgc3RheXMgaW5zaWRlIHRoZSBwb3B1cFxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgLy8gRm9jdXMgaXMgYWJvdXQgdG8gbGVhdmUgdGhlIHBvcHVwLCB3aGljaCBpcyByZW5kZXJlZCBpbiBhIHBvcnRhbCxcbiAgICAgIC8vIHNvIHRoZSBkZWZhdWx0IFRBQiBhY3Rpb24gd291bGQgZHJvcCBmb2N1cyBvdXQgb2YgdGhlIHBhZ2UgKFdBSS1BUklBXG4gICAgICAvLyBpbnN0ZWFkIGV4cGVjdHMgdGhlIHBvcHVwIHRvIGNsb3NlIGFuZCBmb2N1cyB0byBtb3ZlIG9uKS4gSGFuZCBmb2N1c1xuICAgICAgLy8gYmFjayB0byB0aGUgYW5jaG9yIGNvbnRyb2wgc3luY2hyb25vdXNseSDigJQgYmVmb3JlIHRoZSBkZWZhdWx0IFRBQlxuICAgICAgLy8gYWN0aW9uIHJ1bnMg4oCUIHNvIHRoZSBzZXF1ZW5jZSBjb250aW51ZXMgZnJvbSB0aGVyZSwgYW5kIGtlZXAgb3VyXG4gICAgICAvLyBmb2N1c291dCByZWNhcHR1cmUgZnJvbSBpbnRlcmZlcmluZyB3aXRoIHRoZSBoYW5kb2ZmLlxuICAgICAgcmVtb3ZlRm9jdXNvdXQob25Gb2N1c291dClcbiAgICAgIHJlc3RvcmVGb2N1c1N5bmMoZXZ0KVxuICAgICAgaGlkZShldnQpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVuZGVyUG9ydGFsQ29udGVudCgpIHtcbiAgICAgIHJldHVybiBoKFRyYW5zaXRpb24sIHRyYW5zaXRpb25Qcm9wcygpLCAoKSA9PlxuICAgICAgICBzaG93aW5nLnZhbHVlXG4gICAgICAgICAgPyBoKFxuICAgICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIC8vIG5vIGRlZmF1bHQgQVJJQSByb2xlOiB0aGUgcG9wdXAgaG9zdHMgYXJiaXRyYXJ5IGNvbnRlbnQsXG4gICAgICAgICAgICAgICAgLy8gd2hpbGUgcm9sZT1cIm1lbnVcIiBvbmx5IGFsbG93cyBtZW51aXRlbSogY2hpbGRyZW4gKFdBSS1BUklBKTtcbiAgICAgICAgICAgICAgICAvLyBjb25zdW1lcnMgZGVjbGFyZSBhIHJvbGUgdGhyb3VnaCBmYWxsLXRocm91Z2ggYXR0cnNcbiAgICAgICAgICAgICAgICAuLi5hdHRycyxcbiAgICAgICAgICAgICAgICByZWY6IGlubmVyUmVmLFxuICAgICAgICAgICAgICAgIHRhYmluZGV4OiAtMSxcbiAgICAgICAgICAgICAgICAvLyBjaGFpbnMgdGhlIGNvbnN1bWVyJ3Mgb3duIGtleWRvd24gbGlzdGVuZXIsIGlmIGFueVxuICAgICAgICAgICAgICAgIC8vIG94bGludC1kaXNhYmxlLW5leHQtbGluZSB1bmljb3JuL3ByZWZlci1zcHJlYWRcbiAgICAgICAgICAgICAgICBvbktleWRvd246IFtdLmNvbmNhdChhdHRycy5vbktleWRvd24gfHwgW10sIG9uUG9ydGFsS2V5ZG93biksXG4gICAgICAgICAgICAgICAgLi4uKHByb3BzLmhvdmVyXG4gICAgICAgICAgICAgICAgICA/IHtcbiAgICAgICAgICAgICAgICAgICAgICAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdW5pY29ybi9wcmVmZXItc3ByZWFkXG4gICAgICAgICAgICAgICAgICAgICAgb25Qb2ludGVyZW50ZXI6IFtdLmNvbmNhdChcbiAgICAgICAgICAgICAgICAgICAgICAgIGF0dHJzLm9uUG9pbnRlcmVudGVyIHx8IFtdLFxuICAgICAgICAgICAgICAgICAgICAgICAgb25Ib3ZlckNvbnRlbnRFbnRlclxuICAgICAgICAgICAgICAgICAgICAgICksXG4gICAgICAgICAgICAgICAgICAgICAgLy8gb3hsaW50LWRpc2FibGUtbmV4dC1saW5lIHVuaWNvcm4vcHJlZmVyLXNwcmVhZFxuICAgICAgICAgICAgICAgICAgICAgIG9uUG9pbnRlcmxlYXZlOiBbXS5jb25jYXQoXG4gICAgICAgICAgICAgICAgICAgICAgICBhdHRycy5vblBvaW50ZXJsZWF2ZSB8fCBbXSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGhvdmVySGlkZVxuICAgICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgOiB7fSksXG4gICAgICAgICAgICAgICAgY2xhc3M6IFtcbiAgICAgICAgICAgICAgICAgIG1lbnVDbGFzcy52YWx1ZSArXG4gICAgICAgICAgICAgICAgICAgIChwb3NFbmdpbmUudmlhQ3NzQW5jaG9yID8gJycgOiAnIHEtcG9zaXRpb24tZW5naW5lJyksXG4gICAgICAgICAgICAgICAgICBhdHRycy5jbGFzc1xuICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgc3R5bGU6IFtcbiAgICAgICAgICAgICAgICAgIGF0dHJzLnN0eWxlLFxuICAgICAgICAgICAgICAgICAgdHJhbnNpdGlvblN0eWxlKCksXG4gICAgICAgICAgICAgICAgICBwb3NFbmdpbmUucG9zaXRpb25TdHlsZS52YWx1ZVxuICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgLi4ub25FdmVudHMudmFsdWVcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgICAgICAgIClcbiAgICAgICAgICA6IG51bGxcbiAgICAgIClcbiAgICB9XG5cbiAgICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgICAgYW5jaG9yQ2xlYW51cChmYWxzZSlcbiAgICB9KVxuXG4gICAgLy8gZXhwb3NlIHB1YmxpYyBtZXRob2RzXG4gICAgT2JqZWN0LmFzc2lnbihwcm94eSwge1xuICAgICAgZm9jdXMsXG4gICAgICB1cGRhdGVQb3NpdGlvbjogcG9zRW5naW5lLnVwZGF0ZVBvc2l0aW9uLFxuXG4gICAgICAvLyBwcml2YXRlIGJ1dCBuZWVkZWQgYnkgdXNlUG9ydGFsUmVmb2N1c1xuICAgICAgX19hZG9wdFJlZm9jdXNUYXJnZXQ6IGFkb3B0UmVmb2N1c1RhcmdldFxuICAgIH0pXG5cbiAgICAvLyBpbnRlcm5hbDogaG93IGEgZGVzY2VuZGFudCBob3ZlciBtZW51IG5vdGlmaWVzIHRoaXMgb25lIHRoYXQgdGhlXG4gICAgLy8gcG9pbnRlciBsZWZ0IGl0IChzZWUgaG92ZXJIaWRlKVxuICAgIHByb3h5Ll9fcUhvdmVySGlkZSA9IHNjaGVkdWxlSG92ZXJIaWRlXG5cbiAgICByZXR1cm4gcmVuZGVyUG9ydGFsXG4gIH1cbn0pXG4iLCJjb25zdCB1bml0cyA9IFsnQicsICdLQicsICdNQicsICdHQicsICdUQicsICdQQiddXG5jb25zdCB1bml0c1VwcGVyTGVuID0gdW5pdHMubGVuZ3RoIC0gMVxuXG5leHBvcnQgZnVuY3Rpb24gaHVtYW5TdG9yYWdlU2l6ZShyYXdCeXRlcywgZGVjaW1hbHMgPSAxKSB7XG4gIGxldCBieXRlcyA9XG4gICAgdHlwZW9mIHJhd0J5dGVzID09PSAnc3RyaW5nJyAmJiByYXdCeXRlcy50cmltKCkgIT09ICcnXG4gICAgICA/IE51bWJlcihyYXdCeXRlcylcbiAgICAgIDogcmF3Qnl0ZXNcblxuICBpZiAodHlwZW9mIGJ5dGVzICE9PSAnbnVtYmVyJyB8fCBOdW1iZXIuaXNOYU4oYnl0ZXMpKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcbiAgICAgICdodW1hblN0b3JhZ2VTaXplOiBleHBlY3RlZCBhIG51bWJlciBvciBhIG51bWVyaWMgc3RyaW5nJ1xuICAgIClcbiAgfVxuXG4gIGxldCB1ID0gMFxuICBsZXQgZml4ZWRCeXRlcyA9IGJ5dGVzLnRvRml4ZWQoZGVjaW1hbHMpXG5cbiAgLy8gY29tcGFyZSB0aGUgdmFsdWUgYXMgaXQgd2lsbCBiZSBkaXNwbGF5ZWQ6IDEwNDg1NzUgYnl0ZXMgbXVzdCByZWFkXG4gIC8vIFwiMS4wTUJcIiwgbm90IFwiMTAyNC4wS0JcIlxuICB3aGlsZSAoTWF0aC5hYnMoTnVtYmVyKGZpeGVkQnl0ZXMpKSA+PSAxMDI0ICYmIHUgPCB1bml0c1VwcGVyTGVuKSB7XG4gICAgYnl0ZXMgLz0gMTAyNFxuICAgICsrdVxuICAgIGZpeGVkQnl0ZXMgPSBieXRlcy50b0ZpeGVkKGRlY2ltYWxzKVxuICB9XG5cbiAgcmV0dXJuIGAke2ZpeGVkQnl0ZXN9JHt1bml0c1t1XX1gXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYXBpdGFsaXplKHN0cikge1xuICByZXR1cm4gc3RyLmNoYXJBdCgwKS50b1VwcGVyQ2FzZSgpICsgc3RyLnNsaWNlKDEpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiZXR3ZWVuKHYsIG1pbiwgbWF4KSB7XG4gIHJldHVybiBtYXggPD0gbWluID8gbWluIDogTWF0aC5taW4obWF4LCBNYXRoLm1heChtaW4sIHYpKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplVG9JbnRlcnZhbCh2LCBtaW4sIG1heCkge1xuICBpZiAobWF4IDw9IG1pbikge1xuICAgIHJldHVybiBtaW5cbiAgfVxuXG4gIGNvbnN0IHNpemUgPSBtYXggLSBtaW4gKyAxXG5cbiAgbGV0IGluZGV4ID0gbWluICsgKCh2IC0gbWluKSAlIHNpemUpXG4gIGlmIChpbmRleCA8IG1pbikge1xuICAgIGluZGV4ID0gc2l6ZSArIGluZGV4XG4gIH1cblxuICByZXR1cm4gaW5kZXggPT09IDAgPyAwIDogaW5kZXggLy8gZml4IGZvciAoLWEgJSBhKSA9PiAtMFxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFkKHYsIGxlbmd0aCA9IDIsIGNoYXIgPSAnMCcpIHtcbiAgaWYgKHYgPT09IHZvaWQgMCB8fCB2ID09PSBudWxsKSByZXR1cm4gdlxuICByZXR1cm4gU3RyaW5nKHYpLnBhZFN0YXJ0KGxlbmd0aCwgY2hhcilcbn1cblxuLyoqXG4gKiBIb3cgbWFueSBkZWNpbWFscyBhIG51bWJlciAob3IgaXRzIHN0cmluZyBmb3JtKSBuZWVkcyB3aGVuIHdyaXR0ZW5cbiAqIGluIGZpeGVkIG5vdGF0aW9uLiBFeHBvbmVudCBub3RhdGlvbiBjb3VudHMgdG9vOiBTdHJpbmcoMWUtNykgaXNcbiAqIFwiMWUtN1wiLCBub3QgXCIwLjAwMDAwMDFcIi4gQ2FwcGVkIGF0IDEwMCwgdGhlIG1vc3QgdGhhdCB0b0ZpeGVkKClcbiAqIGFjY2VwdHMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXREZWNpbWFsc0NvdW50KHZhbHVlKSB7XG4gIGNvbnN0IFttYW50aXNzYSwgZXhwb25lbnRdID0gU3RyaW5nKHZhbHVlKS50cmltKCkudG9Mb3dlckNhc2UoKS5zcGxpdCgnZScpXG4gIGNvbnN0IGNvdW50ID0gKG1hbnRpc3NhLnNwbGl0KCcuJylbMV0gfHwgJycpLmxlbmd0aCAtIChOdW1iZXIoZXhwb25lbnQpIHx8IDApXG5cbiAgcmV0dXJuIGNvdW50ID4gMCA/IE1hdGgubWluKGNvdW50LCAxMDApIDogMFxufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGh1bWFuU3RvcmFnZVNpemUsXG4gIGNhcGl0YWxpemUsXG4gIGJldHdlZW4sXG4gIG5vcm1hbGl6ZVRvSW50ZXJ2YWwsXG4gIHBhZCxcbiAgZ2V0RGVjaW1hbHNDb3VudFxufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFFTyxTQUFTLGlCQUFpQjtBQUMvQixNQUFJLE9BQU8saUJBQWlCLFFBQVE7QUFDbEMsVUFBTSxZQUFZLE9BQU8sYUFBWTtBQUNyQyxRQUFJLFVBQVUsVUFBVSxRQUFRO0FBQzlCLGdCQUFVLE1BQUs7QUFBQSxJQUNqQixXQUFXLFVBQVUsb0JBQW9CLFFBQVE7QUFDL0MsZ0JBQVUsZ0JBQWU7QUFDekIsVUFBSSxDQUFDLFNBQVMsR0FBRyxRQUFRO0FBQ3ZCLGtCQUFVLFNBQVMsU0FBUyxZQUFXLENBQUU7QUFBQSxNQUMzQztBQUFBLElBQ0Y7QUFBQSxFQUNGLFdBQVcsU0FBUyxjQUFjLFFBQVE7QUFDeEMsYUFBUyxVQUFVLE1BQUs7QUFBQSxFQUMxQjtBQUNGO0FDSE8sTUFBTSx1QkFBdUI7QUFBQTtBQUFBLEVBRWxDLFFBRUk7QUFBQSxJQUNFLE1BQU0sQ0FBQyxTQUFTLFFBQVEsT0FBTztBQUFBLElBQy9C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
