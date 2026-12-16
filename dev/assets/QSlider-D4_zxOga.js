import { c as createComponent, v as getCurrentInstance, s as shallowRef, r as ref, b as computed, bt as injectScopeProps, h, ap as nextTick, aH as isDeepEqual, Q as QBtn, n as useQuasar, bu as scopeOwnerKey, bi as ReactiveEffect, bk as toValue, bj as getTargetElement, a2 as onMounted, D as onBeforeUnmount, f as createDirective, aE as noop, bv as listenOpts, bl as client, bw as preventDraggable, bx as leftClick, A as position, aJ as prevent, aN as stop, ae as stopAndPrevent, W as defineComponent, X as useProjectStore, aX as useHistory, _ as _export_sfc, Z as createBlock, $ as openBlock, a0 as withCtx, al as normalizeClass, a5 as createVNode, a1 as createCommentVNode, bb as QInput, ax as withKeys, a4 as withModifiers, ah as createBaseVNode, aa as toDisplayString, M as useFormProps, H as useDarkProps, K as useDark, by as isNumber, bz as isObject, O as useFormInject, a8 as withDirectives, bA as useSplitAttrs, bB as useFormAttrs, w as watch } from "./index-CJavRn58.js";
import { Q as QMenu, d as clearSelection, k as getDecimalsCount, f as between } from "./format-BICxIg1m.js";
import { Q as QTooltip } from "./QTooltip-D3QMMCMD.js";
function cloneDeep(data, hash = /* @__PURE__ */ new WeakMap()) {
  if (Object(data) !== data) return data;
  if (hash.has(data)) return hash.get(data);
  const result = data instanceof Date ? new Date(data) : data instanceof RegExp ? new RegExp(data.source, data.flags) : data instanceof Set ? /* @__PURE__ */ new Set() : data instanceof Map ? /* @__PURE__ */ new Map() : typeof data.constructor !== "function" ? /* @__PURE__ */ Object.create(null) : data.prototype !== void 0 && typeof data.prototype.constructor === "function" ? data : (
    // oxlint-disable-next-line new-cap
    new data.constructor()
  );
  if (typeof data.constructor === "function" && typeof data.valueOf === "function") {
    const val = data.valueOf();
    if (Object(val) !== val) {
      const localResult = new data.constructor(val);
      hash.set(data, localResult);
      return localResult;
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
const scopeDescriptors = {
  value: {
    enumerable: true,
    get() {
      return this[scopeOwnerKey].value;
    },
    set(val) {
      this[scopeOwnerKey].value = val;
    }
  }
};
const QPopupEdit = /* @__PURE__ */ createComponent({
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
    const $q = useQuasar();
    const menuRef = shallowRef(null);
    const initialValue = ref("");
    const currentModel = ref("");
    let validated = false;
    const scope = computed(
      () => injectScopeProps(
        {
          initialValue: initialValue.value,
          validate: props.validate,
          set,
          cancel,
          updatePosition
        },
        currentModel,
        scopeDescriptors
      )
    );
    function set() {
      if (!props.validate(currentModel.value)) return;
      if (hasModelChanged()) {
        emit("save", currentModel.value, initialValue.value);
        emit("update:modelValue", currentModel.value);
      }
      closeMenu();
    }
    function cancel() {
      if (hasModelChanged()) {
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
      return !isDeepEqual(currentModel.value, initialValue.value);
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
      if (!validated && hasModelChanged()) {
        if (props.autoSave && props.validate(currentModel.value)) {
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
      const child = slots.default !== void 0 ? [slots.default(scope.value)].flat() : [];
      if (props.title) {
        child.unshift(
          h("div", { class: "q-dialog__title q-mt-sm q-mb-sm" }, props.title)
        );
      }
      if (props.buttons) {
        child.push(
          h(
            "div",
            { class: "q-popup-edit__buttons row justify-center no-wrap" },
            [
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
            ]
          )
        );
      }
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
      if (props.disable) return;
      return h(
        QMenu,
        {
          ref: menuRef,
          class: "q-popup-edit",
          cover: props.cover,
          onBeforeShow,
          onShow,
          onBeforeHide,
          onHide,
          onEscapeKey: cancel
        },
        getContent
      );
    };
  }
});
function useElementSize(options) {
  const elementSize = shallowRef({ width: 0, height: 0 });
  const vm = getCurrentInstance();
  let el = null, observer = null, timer = null, debounce = 0, onResize, size = { width: -1, height: -1 };
  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }
  function measure() {
    clearTimer();
    if (observer === null) return;
    const { offsetWidth, offsetHeight } = el;
    if (offsetWidth !== size.width || offsetHeight !== size.height) {
      size = { width: offsetWidth, height: offsetHeight };
      elementSize.value = size;
      onResize?.(size);
    }
  }
  function schedule() {
    if (debounce > 0) {
      if (timer === null) {
        timer = setTimeout(measure, debounce);
      }
    } else {
      measure();
    }
  }
  function release() {
    clearTimer();
    if (observer !== null) {
      observer.disconnect();
      observer = null;
    }
  }
  const effect = new ReactiveEffect(() => {
    const opts = toValue(options) ?? {};
    const newEl = getTargetElement(opts.target, vm);
    debounce = Number(opts.debounce) || 0;
    onResize = opts.onResize;
    if (newEl !== el) {
      release();
      el = newEl;
      size = { width: -1, height: -1 };
    }
    if (opts.disabled === true || el === null) {
      release();
      return;
    }
    if (observer === null) {
      observer = new ResizeObserver(schedule);
      observer.observe(el, { box: "border-box" });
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
    elementSize,
    // measures right away, skipping the debounce
    refreshElementSize: measure,
    stopElementSize() {
      release();
      el = null;
      effect.stop();
    }
  };
}
const modifiersAll = {
  left: true,
  right: true,
  up: true,
  down: true,
  horizontal: true,
  vertical: true
};
const directionList = Object.keys(modifiersAll);
modifiersAll.all = true;
function getModifierDirections(mod) {
  const dir = {};
  for (const direction of directionList) {
    if (mod[direction]) dir[direction] = true;
  }
  if (Object.keys(dir).length === 0) return modifiersAll;
  if (dir.horizontal) {
    dir.left = dir.right = true;
  } else if (dir.left && dir.right) {
    dir.horizontal = true;
  }
  if (dir.vertical) {
    dir.up = dir.down = true;
  } else if (dir.up && dir.down) {
    dir.vertical = true;
  }
  if (dir.horizontal && dir.vertical) {
    dir.all = true;
  }
  return dir;
}
const avoidNodeNamesList = ["INPUT", "TEXTAREA"];
function shouldStart(evt, ctx) {
  return ctx.event === void 0 && evt.target !== void 0 && !evt.target.draggable && typeof ctx.handler === "function" && !avoidNodeNamesList.includes(evt.target.nodeName.toUpperCase()) && (evt.qClonedBy === void 0 || !evt.qClonedBy.includes(ctx.uid));
}
const { passive, passiveCapture, notPassiveCapture } = listenOpts;
let uid = 0;
function getChanges(evt, ctx, isFinal) {
  const pos = position(evt);
  let dir, distX = pos.left - ctx.event.x, distY = pos.top - ctx.event.y, absX = Math.abs(distX), absY = Math.abs(distY);
  const direction = ctx.direction;
  if (direction.horizontal && !direction.vertical) {
    dir = distX < 0 ? "left" : "right";
  } else if (!direction.horizontal && direction.vertical) {
    dir = distY < 0 ? "up" : "down";
  } else if (direction.up && distY < 0) {
    dir = "up";
    if (absX > absY) {
      if (direction.left && distX < 0) {
        dir = "left";
      } else if (direction.right && distX > 0) {
        dir = "right";
      }
    }
  } else if (direction.down && distY > 0) {
    dir = "down";
    if (absX > absY) {
      if (direction.left && distX < 0) {
        dir = "left";
      } else if (direction.right && distX > 0) {
        dir = "right";
      }
    }
  } else if (direction.left && distX < 0) {
    dir = "left";
    if (absX < absY) {
      if (direction.up && distY < 0) {
        dir = "up";
      } else if (direction.down && distY > 0) {
        dir = "down";
      }
    }
  } else if (direction.right && distX > 0) {
    dir = "right";
    if (absX < absY) {
      if (direction.up && distY < 0) {
        dir = "up";
      } else if (direction.down && distY > 0) {
        dir = "down";
      }
    }
  }
  let synthetic = false;
  if (dir === void 0 && /* can also be undefined */
  isFinal === false) {
    if (ctx.event.isFirst || ctx.event.lastDir === void 0) {
      return {};
    }
    dir = ctx.event.lastDir;
    synthetic = true;
    if (dir === "left" || dir === "right") {
      pos.left -= distX;
      absX = 0;
      distX = 0;
    } else {
      pos.top -= distY;
      absY = 0;
      distY = 0;
    }
  }
  return {
    synthetic,
    payload: {
      evt,
      touch: ctx.event.mouse !== true,
      mouse: ctx.event.mouse === true,
      position: pos,
      direction: dir,
      isFirst: ctx.event.isFirst,
      isFinal: isFinal === true,
      duration: Date.now() - ctx.event.time,
      distance: {
        x: absX,
        y: absY
      },
      offset: {
        x: distX,
        y: distY
      },
      delta: {
        x: pos.left - ctx.event.lastX,
        y: pos.top - ctx.event.lastY
      }
    }
  };
}
function bind(el, ctx, modifiers) {
  ctx.modifiers = modifiers;
  ctx.direction = getModifierDirections(modifiers);
  ctx.stop = modifiers.stop === true;
  ctx.prevent = modifiers.prevent === true;
  ctx.mouseAllDir = modifiers.mouseAllDir === true || modifiers.mousealldir === true;
  ctx.preserveCursor = modifiers.preserveCursor === true || modifiers.preservecursor === true;
  const mouseOpts = modifiers.mouse ? modifiers.mouseCapture || modifiers.mousecapture ? passiveCapture : passive : null;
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
  const ctx = evt.currentTarget.__qtouchpan;
  if (shouldStart(evt, ctx) && leftClick(evt)) {
    ctx.target = document;
    document.addEventListener("mousemove", ctx, notPassiveCapture);
    document.addEventListener("mouseup", ctx, passiveCapture);
    start(ctx, evt, true);
  }
}
function onTouchStart(evt) {
  const ctx = evt.currentTarget.__qtouchpan;
  if (shouldStart(evt, ctx)) {
    const { target } = evt;
    ctx.target = target;
    target.addEventListener("touchmove", ctx, notPassiveCapture);
    target.addEventListener("touchcancel", ctx, passiveCapture);
    target.addEventListener("touchend", ctx, passiveCapture);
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
function stopOrPrevent(ctx, evt, mouse) {
  if (mouse) {
    stopAndPrevent(evt);
  } else {
    if (ctx.stop) stop(evt);
    if (ctx.prevent) prevent(evt);
  }
}
function start(ctx, evt, mouse) {
  if (client.is.firefox) preventDraggable(ctx.el, true);
  ctx.lastEvt = evt;
  if (mouse || ctx.stop) {
    if (!ctx.direction.all && (!mouse || !ctx.mouseAllDir)) {
      const clone = evt.type.includes("mouse") ? new MouseEvent(evt.type, evt) : new TouchEvent(evt.type, evt);
      if (evt.defaultPrevented) prevent(clone);
      if (evt.cancelBubble) stop(clone);
      Object.assign(clone, {
        qKeyEvent: evt.qKeyEvent,
        qClickOutside: evt.qClickOutside,
        qAnchorHandled: evt.qAnchorHandled,
        qClonedBy: evt.qClonedBy === void 0 ? [ctx.uid] : (
          // oxlint-disable-next-line unicorn/prefer-spread
          evt.qClonedBy.concat(ctx.uid)
        )
      });
      ctx.initialEvent = {
        target: evt.target,
        event: clone
      };
    }
    stop(evt);
  }
  const { left, top } = position(evt);
  ctx.event = {
    x: left,
    y: top,
    time: Date.now(),
    mouse,
    detected: false,
    isFirst: true,
    isFinal: false,
    lastX: left,
    lastY: top,
    lastDir: void 0
  };
}
function applyStyles(ctx, evt, mouse) {
  stopOrPrevent(ctx, evt, mouse);
  ctx.styled = true;
  if (!ctx.preserveCursor) {
    ctx.cursor = document.documentElement.style.cursor || "";
    document.documentElement.style.cursor = "grabbing";
  }
  if (mouse) {
    document.body.classList.add("no-pointer-events--children");
  }
  document.body.classList.add("non-selectable");
  clearSelection();
}
function restoreStyles(ctx, mouse) {
  ctx.styled = false;
  if (ctx.cursor !== void 0) {
    document.documentElement.style.cursor = ctx.cursor;
    ctx.cursor = void 0;
  }
  document.body.classList.remove("non-selectable");
  if (mouse) {
    document.body.classList.remove("no-pointer-events--children");
  }
}
function move(ctx, evt) {
  const { event } = ctx;
  if (event === void 0) return;
  const pos = position(evt), distX = pos.left - event.x, distY = pos.top - event.y;
  if (distX === 0 && distY === 0) return;
  ctx.lastEvt = evt;
  const { mouse } = event;
  if (event.detected) {
    if (!event.isFirst) {
      stopOrPrevent(ctx, evt, mouse);
    }
    const { payload, synthetic } = getChanges(evt, ctx, false);
    if (payload !== void 0) {
      if (ctx.handler(payload) === false) {
        end(ctx, evt);
      } else {
        if (!ctx.styled && event.isFirst) {
          applyStyles(ctx, evt, mouse);
        }
        event.lastX = payload.position.left;
        event.lastY = payload.position.top;
        event.lastDir = synthetic ? void 0 : payload.direction;
        event.isFirst = false;
      }
    }
    return;
  }
  const { direction } = ctx;
  if (direction.all || mouse && ctx.mouseAllDir) {
    applyStyles(ctx, evt, mouse);
    event.detected = true;
    move(ctx, evt);
    return;
  }
  const absX = Math.abs(distX), absY = Math.abs(distY);
  if (absX !== absY) {
    if (direction.horizontal && absX > absY || direction.vertical && absX < absY || direction.up && absX < absY && distY < 0 || direction.down && absX < absY && distY > 0 || direction.left && absX > absY && distX < 0 || direction.right && absX > absY && distX > 0) {
      event.detected = true;
      move(ctx, evt);
    } else {
      end(ctx, evt, true);
    }
  }
}
function end(ctx, evt, abort) {
  const { event, target } = ctx;
  if (event === void 0) return;
  const { mouse } = event;
  if (mouse) {
    target.removeEventListener("mousemove", ctx, notPassiveCapture);
    target.removeEventListener("mouseup", ctx, passiveCapture);
  } else {
    target.removeEventListener("touchmove", ctx, notPassiveCapture);
    target.removeEventListener("touchcancel", ctx, passiveCapture);
    target.removeEventListener("touchend", ctx, passiveCapture);
  }
  if (client.is.firefox) preventDraggable(ctx.el, false);
  if (abort) {
    if (ctx.styled) restoreStyles(ctx, mouse);
    if (!event.detected && ctx.initialEvent !== void 0) {
      ctx.initialEvent.target.dispatchEvent(ctx.initialEvent.event);
    }
  } else if (event.detected) {
    if (evt === void 0) evt = ctx.lastEvt;
    if (event.isFirst) {
      ctx.handler(getChanges(evt, ctx).payload);
    }
    const { payload } = getChanges(evt, ctx, true);
    const { handler } = ctx;
    if (ctx.styled) {
      restoreStyles(ctx, mouse);
      if (mouse) {
        setTimeout(handler, 50, payload);
      } else {
        handler(payload);
      }
    } else {
      handler(payload);
    }
  }
  ctx.event = void 0;
  ctx.initialEvent = void 0;
  ctx.lastEvt = void 0;
  ctx.target = null;
}
const TouchPan = /* @__PURE__ */ createDirective(
  {
    name: "touch-pan",
    beforeMount(el, { value, modifiers }) {
      const ctx = {
        handleEvent,
        el,
        uid: "qvtp_" + uid++,
        handler: value,
        modifiers: void 0,
        direction: void 0,
        stop: false,
        prevent: false,
        mouseAllDir: false,
        preserveCursor: false,
        mouseOpts: null,
        touchOpts: null,
        // the gesture listeners' target while a gesture is tracked
        target: null,
        event: void 0,
        initialEvent: void 0,
        lastEvt: void 0,
        styled: false,
        cursor: void 0
      };
      el.__qtouchpan = ctx;
      bind(el, ctx, modifiers);
      if (ctx.touchOpts !== null) {
        el.addEventListener("touchmove", noop, notPassiveCapture);
      }
    },
    updated(el, { oldValue, value, modifiers }) {
      const ctx = el.__qtouchpan;
      if (ctx === void 0) return;
      if (oldValue !== value) {
        if (typeof value !== "function") end(ctx);
        ctx.handler = value;
      }
      if (modifiers !== ctx.modifiers) bind(el, ctx, modifiers);
    },
    beforeUnmount(el) {
      const ctx = el.__qtouchpan;
      if (ctx === void 0) return;
      end(ctx);
      if (ctx.mouseOpts !== null) {
        el.removeEventListener("mousedown", onMouseStart, ctx.mouseOpts);
      }
      if (ctx.touchOpts !== null) {
        el.removeEventListener("touchstart", onTouchStart, ctx.touchOpts);
        el.removeEventListener("touchmove", noop, notPassiveCapture);
      }
      el.__qtouchpan = void 0;
    }
  }
);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "NoteIcon",
  props: {
    element: { type: Object, default: null },
    elementType: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const props = __props;
    const note = computed({
      get: () => {
        return props.element ? props.element.note : "";
      },
      set: (value) => {
        if (props.element) {
          const history = useHistory();
          history.beginTransaction(`Update note on ${props.element.name}`);
          store.updateElement(props.element, { note: value });
          history.commitTransaction();
        }
      }
    });
    const noteClass = computed(() => {
      return note.value ? ["note"] : ["note", "note-is-empty"];
    });
    const noteIcon = computed(() => note.value ? "mdi-chat" : "mdi-chat-outline");
    const __returned__ = { store, props, note, noteClass, noteIcon };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "note-tooltip" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QBtn, {
    size: "xs",
    flat: "",
    round: "",
    class: normalizeClass($setup.noteClass),
    icon: $setup.noteIcon
  }, {
    default: withCtx(() => [
      createVNode(QPopupEdit, {
        modelValue: $setup.note,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.note = $event),
        "auto-save": "",
        buttons: ""
      }, {
        default: withCtx((scope) => [
          createVNode(QInput, {
            label: "Note",
            type: "textarea",
            modelValue: scope.value,
            "onUpdate:modelValue": ($event) => scope.value = $event,
            onKeyup: [
              withKeys(withModifiers(scope.set, ["ctrl"]), ["enter"]),
              withKeys(scope.cancel, ["esc"])
            ],
            dense: "",
            autogrow: "",
            autofocus: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      $setup.note ? (openBlock(), createBlock(QTooltip, {
        key: 0,
        class: "bg-blue-grey-2 text-black"
      }, {
        default: withCtx(() => [
          createBaseVNode("pre", _hoisted_1, toDisplayString($setup.note), 1)
        ]),
        _: 1
      })) : createCommentVNode("", true)
    ]),
    _: 1
  }, 8, ["class", "icon"]);
}
const NoteIcon = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f1469a54"], ["__file", "NoteIcon.vue"]]);
const markerPrefixClass = "q-slider__marker-labels";
const defaultMarkerConvertFn = (v) => ({ value: v });
const defaultMarkerLabelRenderFn = ({ marker }) => h(
  "div",
  {
    key: marker.value,
    style: marker.style,
    class: marker.classes
  },
  marker.label
);
const keyCodes = [34, 37, 40, 33, 39, 38, 35, 36];
const useSliderProps = {
  ...useDarkProps,
  ...useFormProps,
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  innerMin: Number,
  innerMax: Number,
  step: {
    type: Number,
    default: 1,
    validator: (v) => v >= 0
  },
  snap: Boolean,
  vertical: Boolean,
  reverse: Boolean,
  color: String,
  markerLabelsClass: String,
  label: Boolean,
  labelColor: String,
  labelTextColor: String,
  labelAlways: Boolean,
  switchLabelSide: Boolean,
  markers: [Boolean, Number],
  markerLabels: [Boolean, Array, Object, Function],
  switchMarkerLabelsSide: Boolean,
  trackImg: String,
  trackColor: String,
  innerTrackImg: String,
  innerTrackColor: String,
  selectionColor: String,
  selectionImg: String,
  thumbSize: {
    type: String,
    default: "20px"
  },
  trackSize: {
    type: String,
    default: "4px"
  },
  disable: Boolean,
  readonly: Boolean,
  dense: Boolean,
  tabindex: [String, Number],
  thumbColor: String,
  thumbPath: {
    type: String,
    default: "M 4, 10 a 6,6 0 1,0 12,0 a 6,6 0 1,0 -12,0"
  }
};
const useSliderEmits = ["pan", "update:modelValue", "change"];
function useSlider({
  updateValue,
  updatePosition,
  getDragging,
  formAttrs
}) {
  const { props, emit, slots } = getCurrentInstance();
  const $q = useQuasar();
  const isDark = useDark(props, $q);
  const injectFormInput = useFormInject(formAttrs);
  const active = ref(false);
  const preventFocus = ref(false);
  const focus = ref(false);
  const dragging = ref(false);
  const axis = computed(() => props.vertical ? "--v" : "--h");
  const labelSide = computed(
    () => "-" + (props.switchLabelSide ? "switched" : "standard")
  );
  const isReversed = computed(
    () => props.vertical ? props.reverse : props.reverse !== ($q.lang.rtl === true)
  );
  const innerMin = computed(
    () => !Number.isFinite(props.innerMin) || props.innerMin < props.min ? props.min : props.innerMin
  );
  const innerMax = computed(
    () => !Number.isFinite(props.innerMax) || props.innerMax > props.max ? props.max : props.innerMax
  );
  const editable = computed(
    () => !props.disable && !props.readonly && innerMin.value < innerMax.value
  );
  const roundValueFn = computed(() => {
    if (props.step === 0) return (v) => v;
    const decimals = Math.max(
      getDecimalsCount(props.step),
      getDecimalsCount(innerMin.value)
    );
    return (v) => Number.parseFloat(v.toFixed(decimals));
  });
  const keyStep = computed(() => props.step === 0 ? 1 : props.step);
  const tabindex = computed(() => editable.value ? props.tabindex || 0 : -1);
  const trackLen = computed(() => props.max - props.min);
  const innerBarLen = computed(() => innerMax.value - innerMin.value);
  const innerMinRatio = computed(() => convertModelToRatio(innerMin.value));
  const innerMaxRatio = computed(() => convertModelToRatio(innerMax.value));
  const positionProp = computed(
    () => props.vertical ? isReversed.value ? "bottom" : "top" : isReversed.value ? "right" : "left"
  );
  const sizeProp = computed(() => props.vertical ? "height" : "width");
  const thicknessProp = computed(() => props.vertical ? "width" : "height");
  const orientation = computed(
    () => props.vertical ? "vertical" : "horizontal"
  );
  const classes = computed(
    () => `q-slider q-slider${axis.value} q-slider--${active.value ? "" : "in"}active inline no-wrap ` + (props.vertical ? "row" : "column") + (props.disable ? " disabled" : " q-slider--enabled" + (editable.value ? " q-slider--editable" : "")) + (focus.value === "both" ? " q-slider--focus" : "") + (props.label || props.labelAlways ? " q-slider--label" : "") + (props.labelAlways ? " q-slider--label-always" : "") + (isDark() ? " q-slider--dark" : "") + (props.dense ? " q-slider--dense q-slider--dense" + axis.value : "")
  );
  function getPositionClass(name) {
    const cls = "q-slider__" + name;
    return `${cls} ${cls}${axis.value} ${cls}${axis.value}${labelSide.value}`;
  }
  function getAxisClass(name) {
    const cls = "q-slider__" + name;
    return `${cls} ${cls}${axis.value}`;
  }
  const selectionBarClass = computed(() => {
    const color = props.selectionColor || props.color;
    return "q-slider__selection absolute" + (color !== void 0 ? ` text-${color}` : "");
  });
  const markerClass = computed(
    () => getAxisClass("markers") + " absolute overflow-hidden"
  );
  const trackContainerClass = computed(() => getAxisClass("track-container"));
  const pinClass = computed(() => getPositionClass("pin"));
  const labelClass = computed(() => getPositionClass("label"));
  const textContainerClass = computed(() => getPositionClass("text-container"));
  const markerLabelsContainerClass = computed(
    () => getPositionClass("marker-labels-container") + (props.markerLabelsClass !== void 0 ? ` ${props.markerLabelsClass}` : "")
  );
  const trackClass = computed(
    () => "q-slider__track relative-position no-outline" + (props.trackColor !== void 0 ? ` bg-${props.trackColor}` : "")
  );
  const trackStyle = computed(() => {
    const acc = { [thicknessProp.value]: props.trackSize };
    if (props.trackImg !== void 0) {
      acc.backgroundImage = `url(${props.trackImg}) !important`;
    }
    return acc;
  });
  const innerBarClass = computed(
    () => "q-slider__inner absolute" + (props.innerTrackColor !== void 0 ? ` bg-${props.innerTrackColor}` : "")
  );
  const innerBarStyle = computed(() => {
    const innerDiff = innerMaxRatio.value - innerMinRatio.value;
    const acc = {
      [positionProp.value]: `${100 * innerMinRatio.value}%`,
      [sizeProp.value]: innerDiff === 0 ? "2px" : `${100 * innerDiff}%`
    };
    if (props.innerTrackImg !== void 0) {
      acc.backgroundImage = `url(${props.innerTrackImg}) !important`;
    }
    return acc;
  });
  function convertRatioToModel(ratio) {
    const { min, max, step } = props;
    let model = min + ratio * (max - min);
    if (step > 0) {
      const modulo = (model - innerMin.value) % step;
      model += (Math.abs(modulo) >= step / 2 ? (modulo < 0 ? -1 : 1) * step : 0) - modulo;
    }
    model = roundValueFn.value(model);
    return between(model, innerMin.value, innerMax.value);
  }
  function convertModelToRatio(model) {
    return trackLen.value === 0 ? 0 : (model - props.min) / trackLen.value;
  }
  function getDraggingRatio(evt, draggingInfo) {
    const pos = position(evt), val = props.vertical ? between((pos.top - draggingInfo.top) / draggingInfo.height, 0, 1) : between((pos.left - draggingInfo.left) / draggingInfo.width, 0, 1);
    return between(
      isReversed.value ? 1 - val : val,
      innerMinRatio.value,
      innerMaxRatio.value
    );
  }
  const markerStep = computed(
    () => isNumber(props.markers) && props.markers > 0 ? props.markers : keyStep.value
  );
  const markerTicks = computed(() => {
    const acc = [];
    const step = markerStep.value;
    const max = props.max;
    const decimals = Math.max(
      getDecimalsCount(step),
      getDecimalsCount(props.min)
    );
    let index = 0;
    let value = props.min;
    do {
      acc.push(value);
      index++;
      const tick = Number.parseFloat(
        (props.min + index * step).toFixed(decimals)
      );
      value = tick > value ? tick : props.min + index * step;
    } while (value < max);
    acc.push(max);
    return acc;
  });
  const markerLabelClass = computed(() => {
    const prefix = ` ${markerPrefixClass}${axis.value}-`;
    return markerPrefixClass + `${prefix}${props.switchMarkerLabelsSide ? "switched" : "standard"}${prefix}${isReversed.value ? "rtl" : "ltr"}`;
  });
  const markerLabelsList = computed(() => {
    if (props.markerLabels === false) return null;
    return getMarkerList(props.markerLabels).map((entry, index) => ({
      index,
      value: entry.value,
      label: entry.label || entry.value,
      classes: markerLabelClass.value + (entry.classes !== void 0 ? " " + entry.classes : ""),
      style: {
        ...getMarkerLabelStyle(entry.value),
        ...entry.style
      }
    }));
  });
  const markerScope = computed(() => ({
    markerList: markerLabelsList.value,
    markerMap: markerLabelsMap.value,
    classes: markerLabelClass.value,
    // TODO ts definition
    getStyle: getMarkerLabelStyle
  }));
  const markerStyle = computed(() => {
    const size = innerBarLen.value === 0 ? "2px" : 100 * markerStep.value / innerBarLen.value;
    return {
      ...innerBarStyle.value,
      backgroundSize: props.vertical ? `2px ${size}%` : `${size}% 2px`
    };
  });
  function markerValueInRange({ value }) {
    return value >= props.min && value <= props.max;
  }
  function getMarkerList(def) {
    if (def === false) return null;
    if (def === true) {
      return markerTicks.value.map(defaultMarkerConvertFn);
    }
    if (typeof def === "function") {
      return markerTicks.value.map((value) => {
        const item = def(value);
        return isObject(item) ? { ...item, value } : { value, label: item };
      });
    }
    if (Array.isArray(def)) {
      return def.map((item) => isObject(item) ? item : { value: item }).filter(markerValueInRange);
    }
    return Object.keys(def).map((key) => {
      const item = def[key];
      const value = Number(key);
      return isObject(item) ? { ...item, value } : { value, label: item };
    }).filter(markerValueInRange);
  }
  function getMarkerLabelStyle(val) {
    return {
      [positionProp.value]: `${100 * (val - props.min) / trackLen.value}%`
    };
  }
  const markerLabelsMap = computed(() => {
    if (props.markerLabels === false) return null;
    const acc = {};
    markerLabelsList.value.forEach((entry) => {
      acc[entry.value] = entry;
    });
    return acc;
  });
  function getMarkerLabelsContent() {
    if (slots["marker-label-group"] !== void 0) {
      return slots["marker-label-group"](markerScope.value);
    }
    const fn = slots["marker-label"] || defaultMarkerLabelRenderFn;
    return markerLabelsList.value.map(
      (marker) => fn({
        marker,
        ...markerScope.value
      })
    );
  }
  const panDirective = computed(() => [
    [
      TouchPan,
      // TouchPan only acquires gestures while its value is a function;
      // detaching the directive instead would re-create the track and its
      // thumbs on every disable/readonly toggle
      editable.value ? onPan : void 0,
      void 0,
      {
        [orientation.value]: true,
        prevent: true,
        stop: true,
        mouse: true,
        mouseAllDir: true
      }
    ]
  ]);
  function onPan(event) {
    if (event.isFinal) {
      if (dragging.value !== void 0) {
        updatePosition(event.evt);
        if (event.touch) updateValue(true);
        dragging.value = void 0;
        emit("pan", "end");
      }
      active.value = false;
      focus.value = false;
    } else if (event.isFirst) {
      dragging.value = getDragging(event.evt);
      updatePosition(event.evt);
      updateValue();
      active.value = true;
      emit("pan", "start");
    } else {
      updatePosition(event.evt);
      updateValue();
    }
  }
  function onBlur() {
    focus.value = false;
  }
  function onActivate(evt) {
    updatePosition(evt, getDragging(evt));
    updateValue();
    preventFocus.value = true;
    active.value = true;
    document.addEventListener("mouseup", onDeactivate, true);
  }
  function onDeactivate() {
    preventFocus.value = false;
    active.value = false;
    updateValue(true);
    onBlur();
    document.removeEventListener("mouseup", onDeactivate, true);
  }
  function onClick(evt) {
    updatePosition(evt, getDragging(evt));
    updateValue(true);
    onBlur();
  }
  function onKeyup(evt) {
    if (keyCodes.includes(evt.keyCode)) {
      updateValue(true);
    }
  }
  function getTextContainerStyle(ratio) {
    if (props.vertical) return null;
    const p = $q.lang.rtl !== props.reverse ? 1 - ratio : ratio;
    return {
      transform: `translateX(calc(${2 * p - 1} * ${props.thumbSize} / 2 + ${50 - 100 * p}%))`
    };
  }
  function getThumbRenderFn(thumb) {
    const focusClass = computed(
      () => !preventFocus.value && (focus.value === thumb.focusValue || focus.value === "both") ? " q-slider--focus" : ""
    );
    const thumbClasses = computed(
      () => `q-slider__thumb q-slider__thumb${axis.value} q-slider__thumb${axis.value}-${isReversed.value ? "rtl" : "ltr"} absolute non-selectable` + focusClass.value + (thumb.thumbColor.value !== void 0 ? ` text-${thumb.thumbColor.value}` : "")
    );
    const style = computed(() => ({
      width: props.thumbSize,
      height: props.thumbSize,
      [positionProp.value]: `${100 * thumb.ratio.value}%`,
      zIndex: focus.value === thumb.focusValue ? 2 : void 0
    }));
    const pinColor = computed(
      () => thumb.labelColor.value !== void 0 ? ` text-${thumb.labelColor.value}` : ""
    );
    const textContainerStyle = computed(
      () => getTextContainerStyle(thumb.ratio.value)
    );
    const textClass = computed(
      () => "q-slider__text" + (thumb.labelTextColor.value !== void 0 ? ` text-${thumb.labelTextColor.value}` : "")
    );
    return () => {
      const thumbContent = [
        h(
          "svg",
          {
            class: "q-slider__thumb-shape absolute-full",
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          },
          [h("path", { d: props.thumbPath })]
        ),
        h("div", { class: "q-slider__focus-ring fit" })
      ];
      if (props.label || props.labelAlways) {
        thumbContent.push(
          h(
            "div",
            {
              class: pinClass.value + " absolute fit no-pointer-events" + pinColor.value
            },
            [
              h(
                "div",
                {
                  class: labelClass.value,
                  style: { minWidth: props.thumbSize }
                },
                [
                  h(
                    "div",
                    {
                      class: textContainerClass.value,
                      style: textContainerStyle.value
                    },
                    [h("span", { class: textClass.value }, thumb.label.value)]
                  )
                ]
              )
            ]
          )
        );
      }
      if (thumb.injectFormInput !== false && props.name !== void 0 && !props.disable) {
        injectFormInput(thumbContent, "push");
      }
      return h(
        "div",
        {
          class: thumbClasses.value,
          style: style.value,
          ...thumb.getNodeData()
        },
        thumbContent
      );
    };
  }
  function getContent(selectionBarStyle, trackContainerTabindex, trackContainerEvents, injectThumb) {
    const trackContent = [];
    if (props.innerTrackColor !== "transparent") {
      trackContent.push(
        h("div", {
          key: "inner",
          class: innerBarClass.value,
          style: innerBarStyle.value
        })
      );
    }
    if (props.selectionColor !== "transparent") {
      trackContent.push(
        h("div", {
          key: "selection",
          class: selectionBarClass.value,
          style: selectionBarStyle.value
        })
      );
    }
    if (props.markers !== false) {
      trackContent.push(
        h("div", {
          key: "marker",
          class: markerClass.value,
          style: markerStyle.value
        })
      );
    }
    injectThumb(trackContent);
    const content = [
      withDirectives(
        h(
          "div",
          {
            key: "trackC",
            class: trackContainerClass.value,
            tabindex: trackContainerTabindex.value,
            ...trackContainerEvents.value
          },
          [
            h(
              "div",
              {
                class: trackClass.value,
                style: trackStyle.value
              },
              trackContent
            )
          ]
        ),
        panDirective.value
      )
    ];
    if (props.markerLabels !== false) {
      const action = props.switchMarkerLabelsSide ? "unshift" : "push";
      content[action](
        h(
          "div",
          {
            key: "markerL",
            class: markerLabelsContainerClass.value
          },
          getMarkerLabelsContent()
        )
      );
    }
    return content;
  }
  onBeforeUnmount(() => {
    document.removeEventListener("mouseup", onDeactivate, true);
  });
  return {
    state: {
      active,
      focus,
      preventFocus,
      dragging,
      editable,
      classes,
      tabindex,
      orientation,
      roundValueFn,
      keyStep,
      trackLen,
      innerMin,
      innerMinRatio,
      innerMax,
      innerMaxRatio,
      positionProp,
      sizeProp,
      isReversed
    },
    methods: {
      onActivate,
      onClick,
      onBlur,
      onKeyup,
      getContent,
      getThumbRenderFn,
      convertRatioToModel,
      convertModelToRatio,
      getDraggingRatio
    }
  };
}
const getNodeData = () => ({});
const QSlider = /* @__PURE__ */ createComponent({
  name: "QSlider",
  props: {
    ...useSliderProps,
    modelValue: {
      required: true,
      default: null,
      validator: (v) => typeof v === "number" || v === null
    },
    labelValue: [String, Number]
  },
  emits: useSliderEmits,
  // fall-through attributes (aria-label & friends) are routed to the
  // focusable track container, which carries the slider role; only
  // class/style (and listeners) stay on the root element
  inheritAttrs: false,
  setup(props, { emit, attrs }) {
    const $q = useQuasar();
    const splitAttrs = useSplitAttrs();
    const { state, methods } = useSlider({
      updateValue,
      updatePosition,
      getDragging,
      formAttrs: useFormAttrs(props)
    });
    const rootRef = shallowRef(null);
    const curRatio = ref(0);
    const model = ref(0);
    let changeBaseline = null;
    let emittedValue = null;
    function normalizeModel() {
      emittedValue = null;
      model.value = props.modelValue === null ? state.innerMin.value : between(
        props.modelValue,
        state.innerMin.value,
        state.innerMax.value
      );
    }
    watch(
      () => `${props.modelValue}|${state.innerMin.value}|${state.innerMax.value}`,
      normalizeModel,
      { immediate: true }
    );
    const modelRatio = computed(() => methods.convertModelToRatio(model.value));
    const ratio = computed(
      () => state.active.value ? curRatio.value : modelRatio.value
    );
    const selectionBarStyle = computed(() => {
      const acc = {
        [state.positionProp.value]: `${100 * state.innerMinRatio.value}%`,
        [state.sizeProp.value]: `${100 * (ratio.value - state.innerMinRatio.value)}%`
      };
      if (props.selectionImg !== void 0) {
        acc.backgroundImage = `url(${props.selectionImg}) !important`;
      }
      return acc;
    });
    const getThumb = methods.getThumbRenderFn({
      focusValue: true,
      getNodeData,
      ratio,
      label: computed(
        () => props.labelValue !== void 0 ? props.labelValue : model.value
      ),
      thumbColor: computed(() => props.thumbColor || props.color),
      labelColor: computed(() => props.labelColor),
      labelTextColor: computed(() => props.labelTextColor)
    });
    const trackContainerEvents = computed(() => {
      if (!state.editable.value) return {};
      return {
        onClick: methods.onClick,
        onMousedown: methods.onActivate,
        onFocus,
        onBlur: methods.onBlur,
        onKeydown,
        onKeyup: methods.onKeyup
      };
    });
    const trackContainerAriaAttrs = computed(() => {
      const acc = {
        role: "slider",
        "aria-orientation": state.orientation.value,
        "aria-valuemin": state.innerMin.value,
        "aria-valuemax": state.innerMax.value,
        // the slider role requires aria-valuenow; a null model still renders
        // a thumb, parked at the minimum (see normalizeModel), so expose that
        "aria-valuenow": props.modelValue === null ? state.innerMin.value : props.modelValue,
        "data-step": props.step
      };
      if (props.labelValue !== void 0) {
        acc["aria-valuetext"] = props.labelValue;
      } else if (props.modelValue === null) {
        acc["aria-valuetext"] = $q.lang.label.noValue;
      }
      if (props.disable) {
        acc["aria-disabled"] = "true";
      } else if (props.readonly) {
        acc["aria-readonly"] = "true";
      }
      return acc;
    });
    const trackContainerData = computed(() => ({
      ...trackContainerAriaAttrs.value,
      // consumer-supplied attributes (aria-label etc.) win
      ...splitAttrs.attributes.value,
      ...trackContainerEvents.value
    }));
    function updateValue(change) {
      if (model.value !== props.modelValue && model.value !== emittedValue) {
        emittedValue = model.value;
        emit("update:modelValue", model.value);
      }
      if (change) {
        if (changeBaseline !== null && changeBaseline !== model.value) {
          emit("change", model.value);
        }
        changeBaseline = null;
      }
    }
    function getDragging() {
      changeBaseline = model.value;
      return rootRef.value.getBoundingClientRect();
    }
    function updatePosition(event, dragging = state.dragging.value) {
      const localRatio = methods.getDraggingRatio(event, dragging);
      model.value = methods.convertRatioToModel(localRatio);
      curRatio.value = !props.snap || props.step === 0 ? localRatio : methods.convertModelToRatio(model.value);
    }
    function onFocus() {
      state.focus.value = true;
    }
    function onKeydown(evt) {
      if (!keyCodes.includes(evt.keyCode)) return;
      stopAndPrevent(evt);
      if (changeBaseline === null) {
        changeBaseline = model.value;
      }
      if (evt.keyCode === 36 || evt.keyCode === 35) {
        model.value = evt.keyCode === 36 ? state.innerMin.value : state.innerMax.value;
        updateValue();
        return;
      }
      const stepVal = ([34, 33].includes(evt.keyCode) ? 10 : 1) * state.keyStep.value, offset = ([34, 37, 40].includes(evt.keyCode) ? -1 : 1) * (state.isReversed.value ? -1 : 1) * (props.vertical ? -1 : 1) * stepVal;
      model.value = between(
        state.roundValueFn.value(model.value + offset),
        state.innerMin.value,
        state.innerMax.value
      );
      updateValue();
    }
    return () => {
      const content = methods.getContent(
        selectionBarStyle,
        state.tabindex,
        trackContainerData,
        (node) => {
          node.push(getThumb());
        }
      );
      return h(
        "div",
        {
          ref: rootRef,
          class: [
            state.classes.value + (props.modelValue === null ? " q-slider--no-value" : ""),
            attrs.class
          ],
          style: attrs.style,
          ...splitAttrs.listeners.value
        },
        content
      );
    };
  }
});
export {
  NoteIcon as N,
  QPopupEdit as Q,
  TouchPan as T,
  QSlider as a,
  getModifierDirections as g,
  shouldStart as s,
  useElementSize as u
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVNsaWRlci1ENF96eE9nYS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvdXRpbHMvY2xvbmUvY2xvbmUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3BvcHVwLWVkaXQvUVBvcHVwRWRpdC5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3VzZS1lbGVtZW50LXNpemUvdXNlLWVsZW1lbnQtc2l6ZS5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL3V0aWxzL3ByaXZhdGUudG91Y2gvdG91Y2guanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9kaXJlY3RpdmVzL3RvdWNoLXBhbi9Ub3VjaFBhbi5qcyIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL05vdGVJY29uLnZ1ZSIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvc2xpZGVyL3VzZS1zbGlkZXIuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3NsaWRlci9RU2xpZGVyLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGFkYXB0ZWQgZnJvbSBodHRwczovL3N0YWNrb3ZlcmZsb3cuY29tL2EvNDAyOTQwNThcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gY2xvbmVEZWVwKGRhdGEsIGhhc2ggPSBuZXcgV2Vha01hcCgpKSB7XG4gIGlmIChPYmplY3QoZGF0YSkgIT09IGRhdGEpIHJldHVybiBkYXRhXG4gIGlmIChoYXNoLmhhcyhkYXRhKSkgcmV0dXJuIGhhc2guZ2V0KGRhdGEpXG5cbiAgY29uc3QgcmVzdWx0ID1cbiAgICBkYXRhIGluc3RhbmNlb2YgRGF0ZVxuICAgICAgPyBuZXcgRGF0ZShkYXRhKVxuICAgICAgOiBkYXRhIGluc3RhbmNlb2YgUmVnRXhwXG4gICAgICAgID8gbmV3IFJlZ0V4cChkYXRhLnNvdXJjZSwgZGF0YS5mbGFncylcbiAgICAgICAgOiBkYXRhIGluc3RhbmNlb2YgU2V0XG4gICAgICAgICAgPyBuZXcgU2V0KClcbiAgICAgICAgICA6IGRhdGEgaW5zdGFuY2VvZiBNYXBcbiAgICAgICAgICAgID8gbmV3IE1hcCgpXG4gICAgICAgICAgICA6IHR5cGVvZiBkYXRhLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nXG4gICAgICAgICAgICAgID8gT2JqZWN0LmNyZWF0ZShudWxsKVxuICAgICAgICAgICAgICA6IGRhdGEucHJvdG90eXBlICE9PSB2b2lkIDAgJiZcbiAgICAgICAgICAgICAgICAgIHR5cGVvZiBkYXRhLnByb3RvdHlwZS5jb25zdHJ1Y3RvciA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICAgICAgICAgID8gZGF0YVxuICAgICAgICAgICAgICAgIDogLy8gb3hsaW50LWRpc2FibGUtbmV4dC1saW5lIG5ldy1jYXBcbiAgICAgICAgICAgICAgICAgIG5ldyBkYXRhLmNvbnN0cnVjdG9yKClcblxuICBpZiAoXG4gICAgdHlwZW9mIGRhdGEuY29uc3RydWN0b3IgPT09ICdmdW5jdGlvbicgJiZcbiAgICB0eXBlb2YgZGF0YS52YWx1ZU9mID09PSAnZnVuY3Rpb24nXG4gICkge1xuICAgIGNvbnN0IHZhbCA9IGRhdGEudmFsdWVPZigpXG5cbiAgICBpZiAoT2JqZWN0KHZhbCkgIT09IHZhbCkge1xuICAgICAgLy8gb3hsaW50LWRpc2FibGUtbmV4dC1saW5lIG5ldy1jYXBcbiAgICAgIGNvbnN0IGxvY2FsUmVzdWx0ID0gbmV3IGRhdGEuY29uc3RydWN0b3IodmFsKVxuICAgICAgaGFzaC5zZXQoZGF0YSwgbG9jYWxSZXN1bHQpXG4gICAgICByZXR1cm4gbG9jYWxSZXN1bHRcbiAgICB9XG4gIH1cblxuICBoYXNoLnNldChkYXRhLCByZXN1bHQpXG5cbiAgaWYgKGRhdGEgaW5zdGFuY2VvZiBTZXQpIHtcbiAgICBkYXRhLmZvckVhY2godmFsID0+IHtcbiAgICAgIHJlc3VsdC5hZGQoY2xvbmVEZWVwKHZhbCwgaGFzaCkpXG4gICAgfSlcbiAgfSBlbHNlIGlmIChkYXRhIGluc3RhbmNlb2YgTWFwKSB7XG4gICAgZGF0YS5mb3JFYWNoKCh2YWwsIGtleSkgPT4ge1xuICAgICAgcmVzdWx0LnNldChrZXksIGNsb25lRGVlcCh2YWwsIGhhc2gpKVxuICAgIH0pXG4gIH1cblxuICByZXR1cm4gT2JqZWN0LmFzc2lnbihcbiAgICByZXN1bHQsXG4gICAgLi4uT2JqZWN0LmtleXMoZGF0YSkubWFwKGtleSA9PiAoeyBba2V5XTogY2xvbmVEZWVwKGRhdGFba2V5XSwgaGFzaCkgfSkpXG4gIClcbn1cbiIsImltcG9ydCB7IGNvbXB1dGVkLCBnZXRDdXJyZW50SW5zdGFuY2UsIGgsIG5leHRUaWNrLCByZWYsIHNoYWxsb3dSZWYgfSBmcm9tICd2dWUnXG5cbmltcG9ydCBRTWVudSBmcm9tICcuLi9tZW51L1FNZW51LmpzJ1xuaW1wb3J0IFFCdG4gZnJvbSAnLi4vYnRuL1FCdG4uanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgY2xvbmUgZnJvbSAnLi4vLi4vdXRpbHMvY2xvbmUvY2xvbmUuanMnXG5pbXBvcnQgeyBpc0RlZXBFcXVhbCB9IGZyb20gJy4uLy4uL3V0aWxzL2lzL2lzLmpzJ1xuaW1wb3J0IHtcbiAgaW5qZWN0U2NvcGVQcm9wcyxcbiAgc2NvcGVPd25lcktleVxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbi8vIHNoYXJlZCBieSBhbGwgaW5zdGFuY2VzIChzZWUgaW5qZWN0U2NvcGVQcm9wcygpIGZvciB0aGUgcmVhc29uKTtcbi8vIG93bmVyOiB0aGUgcmVmIGhvbGRpbmcgdGhlIGN1cnJlbnQgbW9kZWxcbmNvbnN0IHNjb3BlRGVzY3JpcHRvcnMgPSB7XG4gIHZhbHVlOiB7XG4gICAgZW51bWVyYWJsZTogdHJ1ZSxcbiAgICBnZXQoKSB7XG4gICAgICByZXR1cm4gdGhpc1tzY29wZU93bmVyS2V5XS52YWx1ZVxuICAgIH0sXG4gICAgc2V0KHZhbCkge1xuICAgICAgdGhpc1tzY29wZU93bmVyS2V5XS52YWx1ZSA9IHZhbFxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRUG9wdXBFZGl0JyxcblxuICBwcm9wczoge1xuICAgIG1vZGVsVmFsdWU6IHtcbiAgICAgIHJlcXVpcmVkOiB0cnVlXG4gICAgfSxcbiAgICB0aXRsZTogU3RyaW5nLFxuICAgIGJ1dHRvbnM6IEJvb2xlYW4sXG4gICAgbGFiZWxTZXQ6IFN0cmluZyxcbiAgICBsYWJlbENhbmNlbDogU3RyaW5nLFxuXG4gICAgY29sb3I6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdwcmltYXJ5J1xuICAgIH0sXG4gICAgdmFsaWRhdGU6IHtcbiAgICAgIHR5cGU6IEZ1bmN0aW9uLFxuICAgICAgZGVmYXVsdDogKCkgPT4gdHJ1ZVxuICAgIH0sXG5cbiAgICBhdXRvU2F2ZTogQm9vbGVhbixcblxuICAgIC8qIG1lbnUgcHJvcHMgb3ZlcnJpZGVzICovXG4gICAgY292ZXI6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiB0cnVlXG4gICAgfSxcbiAgICAvKiBlbmQgb2YgbWVudSBwcm9wcyAqL1xuXG4gICAgZGlzYWJsZTogQm9vbGVhblxuICB9LFxuXG4gIGVtaXRzOiBbXG4gICAgJ3VwZGF0ZTptb2RlbFZhbHVlJyxcbiAgICAnc2F2ZScsXG4gICAgJ2NhbmNlbCcsXG4gICAgJ2JlZm9yZVNob3cnLFxuICAgICdzaG93JyxcbiAgICAnYmVmb3JlSGlkZScsXG4gICAgJ2hpZGUnXG4gIF0sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3QgbWVudVJlZiA9IHNoYWxsb3dSZWYobnVsbClcblxuICAgIGNvbnN0IGluaXRpYWxWYWx1ZSA9IHJlZignJylcbiAgICBjb25zdCBjdXJyZW50TW9kZWwgPSByZWYoJycpXG5cbiAgICBsZXQgdmFsaWRhdGVkID0gZmFsc2VcblxuICAgIGNvbnN0IHNjb3BlID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIGluamVjdFNjb3BlUHJvcHMoXG4gICAgICAgIHtcbiAgICAgICAgICBpbml0aWFsVmFsdWU6IGluaXRpYWxWYWx1ZS52YWx1ZSxcbiAgICAgICAgICB2YWxpZGF0ZTogcHJvcHMudmFsaWRhdGUsXG4gICAgICAgICAgc2V0LFxuICAgICAgICAgIGNhbmNlbCxcbiAgICAgICAgICB1cGRhdGVQb3NpdGlvblxuICAgICAgICB9LFxuICAgICAgICBjdXJyZW50TW9kZWwsXG4gICAgICAgIHNjb3BlRGVzY3JpcHRvcnNcbiAgICAgIClcbiAgICApXG5cbiAgICBmdW5jdGlvbiBzZXQoKSB7XG4gICAgICBpZiAoIXByb3BzLnZhbGlkYXRlKGN1cnJlbnRNb2RlbC52YWx1ZSkpIHJldHVyblxuXG4gICAgICBpZiAoaGFzTW9kZWxDaGFuZ2VkKCkpIHtcbiAgICAgICAgZW1pdCgnc2F2ZScsIGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIGN1cnJlbnRNb2RlbC52YWx1ZSlcbiAgICAgIH1cblxuICAgICAgY2xvc2VNZW51KClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBjYW5jZWwoKSB7XG4gICAgICBpZiAoaGFzTW9kZWxDaGFuZ2VkKCkpIHtcbiAgICAgICAgZW1pdCgnY2FuY2VsJywgY3VycmVudE1vZGVsLnZhbHVlLCBpbml0aWFsVmFsdWUudmFsdWUpXG4gICAgICB9XG5cbiAgICAgIGNsb3NlTWVudSgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlUG9zaXRpb24oKSB7XG4gICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgIG1lbnVSZWYudmFsdWUudXBkYXRlUG9zaXRpb24oKVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBoYXNNb2RlbENoYW5nZWQoKSB7XG4gICAgICByZXR1cm4gIWlzRGVlcEVxdWFsKGN1cnJlbnRNb2RlbC52YWx1ZSwgaW5pdGlhbFZhbHVlLnZhbHVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGNsb3NlTWVudSgpIHtcbiAgICAgIHZhbGlkYXRlZCA9IHRydWVcbiAgICAgIG1lbnVSZWYudmFsdWUuaGlkZSgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25CZWZvcmVTaG93KCkge1xuICAgICAgdmFsaWRhdGVkID0gZmFsc2VcbiAgICAgIGluaXRpYWxWYWx1ZS52YWx1ZSA9IGNsb25lKHByb3BzLm1vZGVsVmFsdWUpXG4gICAgICBjdXJyZW50TW9kZWwudmFsdWUgPSBjbG9uZShwcm9wcy5tb2RlbFZhbHVlKVxuICAgICAgZW1pdCgnYmVmb3JlU2hvdycpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25TaG93KCkge1xuICAgICAgZW1pdCgnc2hvdycpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25CZWZvcmVIaWRlKCkge1xuICAgICAgaWYgKCF2YWxpZGF0ZWQgJiYgaGFzTW9kZWxDaGFuZ2VkKCkpIHtcbiAgICAgICAgaWYgKHByb3BzLmF1dG9TYXZlICYmIHByb3BzLnZhbGlkYXRlKGN1cnJlbnRNb2RlbC52YWx1ZSkpIHtcbiAgICAgICAgICBlbWl0KCdzYXZlJywgY3VycmVudE1vZGVsLnZhbHVlLCBpbml0aWFsVmFsdWUudmFsdWUpXG4gICAgICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCBjdXJyZW50TW9kZWwudmFsdWUpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZW1pdCgnY2FuY2VsJywgY3VycmVudE1vZGVsLnZhbHVlLCBpbml0aWFsVmFsdWUudmFsdWUpXG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZW1pdCgnYmVmb3JlSGlkZScpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IaWRlKCkge1xuICAgICAgZW1pdCgnaGlkZScpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0Q29udGVudCgpIHtcbiAgICAgIGNvbnN0IGNoaWxkID1cbiAgICAgICAgc2xvdHMuZGVmYXVsdCAhPT0gdm9pZCAwID8gW3Nsb3RzLmRlZmF1bHQoc2NvcGUudmFsdWUpXS5mbGF0KCkgOiBbXVxuXG4gICAgICBpZiAocHJvcHMudGl0bGUpIHtcbiAgICAgICAgY2hpbGQudW5zaGlmdChcbiAgICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1kaWFsb2dfX3RpdGxlIHEtbXQtc20gcS1tYi1zbScgfSwgcHJvcHMudGl0bGUpXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLmJ1dHRvbnMpIHtcbiAgICAgICAgY2hpbGQucHVzaChcbiAgICAgICAgICBoKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7IGNsYXNzOiAncS1wb3B1cC1lZGl0X19idXR0b25zIHJvdyBqdXN0aWZ5LWNlbnRlciBuby13cmFwJyB9LFxuICAgICAgICAgICAgW1xuICAgICAgICAgICAgICBoKFFCdG4sIHtcbiAgICAgICAgICAgICAgICBmbGF0OiB0cnVlLFxuICAgICAgICAgICAgICAgIGNvbG9yOiBwcm9wcy5jb2xvcixcbiAgICAgICAgICAgICAgICBsYWJlbDogcHJvcHMubGFiZWxDYW5jZWwgfHwgJHEubGFuZy5sYWJlbC5jYW5jZWwsXG4gICAgICAgICAgICAgICAgb25DbGljazogY2FuY2VsXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICBoKFFCdG4sIHtcbiAgICAgICAgICAgICAgICBmbGF0OiB0cnVlLFxuICAgICAgICAgICAgICAgIGNvbG9yOiBwcm9wcy5jb2xvcixcbiAgICAgICAgICAgICAgICBsYWJlbDogcHJvcHMubGFiZWxTZXQgfHwgJHEubGFuZy5sYWJlbC5zZXQsXG4gICAgICAgICAgICAgICAgb25DbGljazogc2V0XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdXG4gICAgICAgICAgKVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIHJldHVybiBjaGlsZFxuICAgIH1cblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHNldCxcbiAgICAgIGNhbmNlbCxcbiAgICAgIHNob3coZSkge1xuICAgICAgICBtZW51UmVmLnZhbHVlPy5zaG93KGUpXG4gICAgICB9LFxuICAgICAgaGlkZShlKSB7XG4gICAgICAgIG1lbnVSZWYudmFsdWU/LmhpZGUoZSlcbiAgICAgIH0sXG4gICAgICB1cGRhdGVQb3NpdGlvblxuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgaWYgKHByb3BzLmRpc2FibGUpIHJldHVyblxuXG4gICAgICByZXR1cm4gaChcbiAgICAgICAgUU1lbnUsXG4gICAgICAgIHtcbiAgICAgICAgICByZWY6IG1lbnVSZWYsXG4gICAgICAgICAgY2xhc3M6ICdxLXBvcHVwLWVkaXQnLFxuICAgICAgICAgIGNvdmVyOiBwcm9wcy5jb3ZlcixcbiAgICAgICAgICBvbkJlZm9yZVNob3csXG4gICAgICAgICAgb25TaG93LFxuICAgICAgICAgIG9uQmVmb3JlSGlkZSxcbiAgICAgICAgICBvbkhpZGUsXG4gICAgICAgICAgb25Fc2NhcGVLZXk6IGNhbmNlbFxuICAgICAgICB9LFxuICAgICAgICBnZXRDb250ZW50XG4gICAgICApXG4gICAgfVxuICB9XG59KVxuIiwiaW1wb3J0IHtcbiAgUmVhY3RpdmVFZmZlY3QsXG4gIGdldEN1cnJlbnRJbnN0YW5jZSxcbiAgb25CZWZvcmVVbm1vdW50LFxuICBvbk1vdW50ZWQsXG4gIHNoYWxsb3dSZWYsXG4gIHRvVmFsdWVcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgeyBnZXRUYXJnZXRFbGVtZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS52bS92bS5qcydcbmltcG9ydCB7IG5vb3AgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcblxuLypcbiAqIFVzYWdlOlxuICogICAgY29uc3Qge1xuICogICAgICBlbGVtZW50U2l6ZSwgcmVmcmVzaEVsZW1lbnRTaXplLCBzdG9wRWxlbWVudFNpemVcbiAqICAgIH0gPSB1c2VFbGVtZW50U2l6ZShvcHRpb25zKVxuICpcbiAqIG9wdGlvbnMgLSBwbGFpbiBvYmplY3QsIHJlZiBvciBnZXR0ZXIgb2Y6XG4gKiAgICB0YXJnZXQgICAtIHJlZiAob3IgZ2V0dGVyKSBvZiBhbiBFbGVtZW50IG9yIGEgY29tcG9uZW50IGluc3RhbmNlO1xuICogICAgICAgICAgICAgICBkZWZhdWx0cyB0byB0aGUgcm9vdCBlbGVtZW50IG9mIHRoZSBjdXJyZW50IGNvbXBvbmVudFxuICogICAgZGVib3VuY2UgLSBtcyBiZXR3ZWVuIHR3byBtZWFzdXJlbWVudHMgKGRlZmF1bHQ6IDAsIG1lYXN1cmUgb24gZXZlcnlcbiAqICAgICAgICAgICAgICAgY2hhbmdlKVxuICogICAgZGlzYWJsZWQgLSBwYXVzZSBvYnNlcnZpbmcgKGRlZmF1bHQ6IGZhbHNlKVxuICogICAgb25SZXNpemUgLSBjYWxsZWQgd2l0aCB7IHdpZHRoLCBoZWlnaHQgfSB3aGVuZXZlciB0aGUgc2l6ZSBjaGFuZ2VzXG4gKi9cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlRWxlbWVudFNpemUob3B0aW9ucykge1xuICBjb25zdCBlbGVtZW50U2l6ZSA9IHNoYWxsb3dSZWYoeyB3aWR0aDogMCwgaGVpZ2h0OiAwIH0pXG5cbiAgaWYgKF9fUVVBU0FSX1NTUl9TRVJWRVJfXykge1xuICAgIHJldHVybiB7XG4gICAgICBlbGVtZW50U2l6ZSxcbiAgICAgIHJlZnJlc2hFbGVtZW50U2l6ZTogbm9vcCxcbiAgICAgIHN0b3BFbGVtZW50U2l6ZTogbm9vcFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHZtID0gZ2V0Q3VycmVudEluc3RhbmNlKClcblxuICBsZXQgZWwgPSBudWxsLFxuICAgIG9ic2VydmVyID0gbnVsbCxcbiAgICB0aW1lciA9IG51bGwsXG4gICAgZGVib3VuY2UgPSAwLFxuICAgIG9uUmVzaXplLFxuICAgIC8vIC0xIHNvIHRoYXQgdGhlIGZpcnN0IG1lYXN1cmVtZW50IGFsd2F5cyByZXBvcnRzLCBldmVuIGEgMHgwIGJveFxuICAgIHNpemUgPSB7IHdpZHRoOiAtMSwgaGVpZ2h0OiAtMSB9XG5cbiAgZnVuY3Rpb24gY2xlYXJUaW1lcigpIHtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIHtcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lcilcbiAgICAgIHRpbWVyID0gbnVsbFxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIG1lYXN1cmUoKSB7XG4gICAgY2xlYXJUaW1lcigpXG5cbiAgICBpZiAob2JzZXJ2ZXIgPT09IG51bGwpIHJldHVyblxuXG4gICAgY29uc3QgeyBvZmZzZXRXaWR0aCwgb2Zmc2V0SGVpZ2h0IH0gPSBlbFxuXG4gICAgaWYgKG9mZnNldFdpZHRoICE9PSBzaXplLndpZHRoIHx8IG9mZnNldEhlaWdodCAhPT0gc2l6ZS5oZWlnaHQpIHtcbiAgICAgIHNpemUgPSB7IHdpZHRoOiBvZmZzZXRXaWR0aCwgaGVpZ2h0OiBvZmZzZXRIZWlnaHQgfVxuICAgICAgZWxlbWVudFNpemUudmFsdWUgPSBzaXplXG4gICAgICBvblJlc2l6ZT8uKHNpemUpXG4gICAgfVxuICB9XG5cbiAgLy8gYXQgbW9zdCBvbmUgbWVhc3VyZW1lbnQgcGVyIGRlYm91bmNlIHdpbmRvdzsgdGhlIG9ic2VydmVyIHJlcG9ydHNcbiAgLy8gcGVyIGZyYW1lIGFueXdheSwgc28gYSAwIGRlYm91bmNlIGlzIG5vdCBhIGhvdCBwYXRoXG4gIGZ1bmN0aW9uIHNjaGVkdWxlKCkge1xuICAgIGlmIChkZWJvdW5jZSA+IDApIHtcbiAgICAgIGlmICh0aW1lciA9PT0gbnVsbCkge1xuICAgICAgICB0aW1lciA9IHNldFRpbWVvdXQobWVhc3VyZSwgZGVib3VuY2UpXG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIG1lYXN1cmUoKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHJlbGVhc2UoKSB7XG4gICAgY2xlYXJUaW1lcigpXG5cbiAgICBpZiAob2JzZXJ2ZXIgIT09IG51bGwpIHtcbiAgICAgIG9ic2VydmVyLmRpc2Nvbm5lY3QoKVxuICAgICAgb2JzZXJ2ZXIgPSBudWxsXG4gICAgfVxuICB9XG5cbiAgLy8gYSByYXcgZWZmZWN0IHdpdGggYSBzeW5jIHNjaGVkdWxlciBjb3N0cyBhIGZyYWN0aW9uIG9mIHdhdGNoKCk7XG4gIC8vIGl0IHRyYWNrcyB3aGF0ZXZlciB0aGUgb3B0aW9ucyAoYW5kIGEgdGFyZ2V0IHJlZikgcmVhZFxuICBjb25zdCBlZmZlY3QgPSBuZXcgUmVhY3RpdmVFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG9wdHMgPSB0b1ZhbHVlKG9wdGlvbnMpID8/IHt9XG4gICAgY29uc3QgbmV3RWwgPSBnZXRUYXJnZXRFbGVtZW50KG9wdHMudGFyZ2V0LCB2bSlcblxuICAgIGRlYm91bmNlID0gTnVtYmVyKG9wdHMuZGVib3VuY2UpIHx8IDBcbiAgICBvblJlc2l6ZSA9IG9wdHMub25SZXNpemVcblxuICAgIGlmIChuZXdFbCAhPT0gZWwpIHtcbiAgICAgIHJlbGVhc2UoKVxuICAgICAgZWwgPSBuZXdFbFxuICAgICAgLy8gYW5vdGhlciBlbGVtZW50IGdldHMgcmVwb3J0ZWQgZXZlbiBpZiBpdHMgYm94IG1hdGNoZXNcbiAgICAgIHNpemUgPSB7IHdpZHRoOiAtMSwgaGVpZ2h0OiAtMSB9XG4gICAgfVxuXG4gICAgaWYgKG9wdHMuZGlzYWJsZWQgPT09IHRydWUgfHwgZWwgPT09IG51bGwpIHtcbiAgICAgIHJlbGVhc2UoKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKG9ic2VydmVyID09PSBudWxsKSB7XG4gICAgICBvYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcihzY2hlZHVsZSlcbiAgICAgIC8vIHRoZSBtZWFzdXJlZCBzaXplIGlzIG9mZnNldFdpZHRoL29mZnNldEhlaWdodCAodGhlIGJvcmRlciBib3gpLCBzb1xuICAgICAgLy8gb2JzZXJ2ZSB0aGF0IGJveCB0b286IGEgcGFkZGluZyBvciBib3JkZXIgY2hhbmdlIG9uIHRoZSB0YXJnZXRcbiAgICAgIC8vIGl0c2VsZiBsZWF2ZXMgdGhlIGRlZmF1bHQgY29udGVudCBib3ggdW50b3VjaGVkIGFuZCB3b3VsZCBnb1xuICAgICAgLy8gdW5ub3RpY2VkIHVudGlsIGFuIHVucmVsYXRlZCByZXNpemVcbiAgICAgIG9ic2VydmVyLm9ic2VydmUoZWwsIHsgYm94OiAnYm9yZGVyLWJveCcgfSlcbiAgICAgIG1lYXN1cmUoKVxuICAgIH1cbiAgfSlcblxuICBlZmZlY3Quc2NoZWR1bGVyID0gKCkgPT4ge1xuICAgIGVmZmVjdC5ydW4oKVxuICB9XG5cbiAgaWYgKHZtICE9PSBudWxsKSB7XG4gICAgLy8gZmlyc3QgcnVuIG9uY2UgdGhlIHRlbXBsYXRlIHJlZnMgYW5kIHRoZSByb290IGVsZW1lbnQgZXhpc3RcbiAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgZWZmZWN0LnJ1bigpXG4gICAgfSlcbiAgICBvbkJlZm9yZVVubW91bnQocmVsZWFzZSlcbiAgfSBlbHNlIHtcbiAgICBlZmZlY3QucnVuKClcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZWxlbWVudFNpemUsXG5cbiAgICAvLyBtZWFzdXJlcyByaWdodCBhd2F5LCBza2lwcGluZyB0aGUgZGVib3VuY2VcbiAgICByZWZyZXNoRWxlbWVudFNpemU6IG1lYXN1cmUsXG5cbiAgICBzdG9wRWxlbWVudFNpemUoKSB7XG4gICAgICByZWxlYXNlKClcbiAgICAgIGVsID0gbnVsbFxuICAgICAgZWZmZWN0LnN0b3AoKVxuICAgIH1cbiAgfVxufVxuIiwiY29uc3QgbW9kaWZpZXJzQWxsID0ge1xuICBsZWZ0OiB0cnVlLFxuICByaWdodDogdHJ1ZSxcbiAgdXA6IHRydWUsXG4gIGRvd246IHRydWUsXG4gIGhvcml6b250YWw6IHRydWUsXG4gIHZlcnRpY2FsOiB0cnVlXG59XG5cbmNvbnN0IGRpcmVjdGlvbkxpc3QgPSBPYmplY3Qua2V5cyhtb2RpZmllcnNBbGwpXG5cbm1vZGlmaWVyc0FsbC5hbGwgPSB0cnVlXG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRNb2RpZmllckRpcmVjdGlvbnMobW9kKSB7XG4gIGNvbnN0IGRpciA9IHt9XG5cbiAgZm9yIChjb25zdCBkaXJlY3Rpb24gb2YgZGlyZWN0aW9uTGlzdCkge1xuICAgIGlmIChtb2RbZGlyZWN0aW9uXSkgZGlyW2RpcmVjdGlvbl0gPSB0cnVlXG4gIH1cblxuICBpZiAoT2JqZWN0LmtleXMoZGlyKS5sZW5ndGggPT09IDApIHJldHVybiBtb2RpZmllcnNBbGxcblxuICBpZiAoZGlyLmhvcml6b250YWwpIHtcbiAgICBkaXIubGVmdCA9IGRpci5yaWdodCA9IHRydWVcbiAgfSBlbHNlIGlmIChkaXIubGVmdCAmJiBkaXIucmlnaHQpIHtcbiAgICBkaXIuaG9yaXpvbnRhbCA9IHRydWVcbiAgfVxuXG4gIGlmIChkaXIudmVydGljYWwpIHtcbiAgICBkaXIudXAgPSBkaXIuZG93biA9IHRydWVcbiAgfSBlbHNlIGlmIChkaXIudXAgJiYgZGlyLmRvd24pIHtcbiAgICBkaXIudmVydGljYWwgPSB0cnVlXG4gIH1cblxuICBpZiAoZGlyLmhvcml6b250YWwgJiYgZGlyLnZlcnRpY2FsKSB7XG4gICAgZGlyLmFsbCA9IHRydWVcbiAgfVxuXG4gIHJldHVybiBkaXJcbn1cblxuLy8gVGhpcyBpcyBlc3BlY2lhbGx5IGltcG9ydGFudCAobm90IHRoZSBtYWluIHJlYXNvbiwgYnV0IGltcG9ydGFudClcbi8vIGZvciBUb3VjaFN3aXBlIGRpcmVjdGl2ZSBydW5uaW5nIG9uIEZpcmVmb3hcbi8vIGJlY2F1c2UgdGV4dCBzZWxlY3Rpb24gb24gc3VjaCBlbGVtZW50cyBjYW5ub3QgYmUgZGV0ZXJtaW5lZFxuLy8gd2l0aG91dCBhZGRpdGlvbmFsIHdvcmsgKG9uIHRvcCBvZiBnZXRTZWxlY3Rpb24oKSBBUEkpXG4vLyBodHRwczovL2J1Z3ppbGxhLm1vemlsbGEub3JnL3Nob3dfYnVnLmNnaT9pZD04NTY4NlxuY29uc3QgYXZvaWROb2RlTmFtZXNMaXN0ID0gWydJTlBVVCcsICdURVhUQVJFQSddXG5cbmV4cG9ydCBmdW5jdGlvbiBzaG91bGRTdGFydChldnQsIGN0eCkge1xuICByZXR1cm4gKFxuICAgIGN0eC5ldmVudCA9PT0gdm9pZCAwICYmXG4gICAgZXZ0LnRhcmdldCAhPT0gdm9pZCAwICYmXG4gICAgIWV2dC50YXJnZXQuZHJhZ2dhYmxlICYmXG4gICAgdHlwZW9mIGN0eC5oYW5kbGVyID09PSAnZnVuY3Rpb24nICYmXG4gICAgIWF2b2lkTm9kZU5hbWVzTGlzdC5pbmNsdWRlcyhldnQudGFyZ2V0Lm5vZGVOYW1lLnRvVXBwZXJDYXNlKCkpICYmXG4gICAgKGV2dC5xQ2xvbmVkQnkgPT09IHZvaWQgMCB8fCAhZXZ0LnFDbG9uZWRCeS5pbmNsdWRlcyhjdHgudWlkKSlcbiAgKVxufVxuIiwiaW1wb3J0IHsgY2xpZW50IH0gZnJvbSAnLi4vLi4vcGx1Z2lucy9wbGF0Zm9ybS9QbGF0Zm9ybS5qcydcblxuaW1wb3J0IHsgY3JlYXRlRGlyZWN0aXZlIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHtcbiAgZ2V0TW9kaWZpZXJEaXJlY3Rpb25zLFxuICBzaG91bGRTdGFydFxufSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnRvdWNoL3RvdWNoLmpzJ1xuaW1wb3J0IHtcbiAgbGVmdENsaWNrLFxuICBsaXN0ZW5PcHRzLFxuICBub29wLFxuICBwb3NpdGlvbixcbiAgcHJldmVudCxcbiAgcHJldmVudERyYWdnYWJsZSxcbiAgc3RvcCxcbiAgc3RvcEFuZFByZXZlbnRcbn0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBjbGVhclNlbGVjdGlvbiB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuc2VsZWN0aW9uL3NlbGVjdGlvbi5qcydcbmltcG9ydCBnZXRTU1JQcm9wcyBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLm5vb3Atc3NyLWRpcmVjdGl2ZS10cmFuc2Zvcm0vbm9vcC1zc3ItZGlyZWN0aXZlLXRyYW5zZm9ybS5qcydcblxuY29uc3QgeyBwYXNzaXZlLCBwYXNzaXZlQ2FwdHVyZSwgbm90UGFzc2l2ZUNhcHR1cmUgfSA9IGxpc3Rlbk9wdHNcblxubGV0IHVpZCA9IDBcblxuZnVuY3Rpb24gZ2V0Q2hhbmdlcyhldnQsIGN0eCwgaXNGaW5hbCkge1xuICBjb25zdCBwb3MgPSBwb3NpdGlvbihldnQpXG4gIGxldCBkaXIsXG4gICAgZGlzdFggPSBwb3MubGVmdCAtIGN0eC5ldmVudC54LFxuICAgIGRpc3RZID0gcG9zLnRvcCAtIGN0eC5ldmVudC55LFxuICAgIGFic1ggPSBNYXRoLmFicyhkaXN0WCksXG4gICAgYWJzWSA9IE1hdGguYWJzKGRpc3RZKVxuXG4gIGNvbnN0IGRpcmVjdGlvbiA9IGN0eC5kaXJlY3Rpb25cblxuICBpZiAoZGlyZWN0aW9uLmhvcml6b250YWwgJiYgIWRpcmVjdGlvbi52ZXJ0aWNhbCkge1xuICAgIGRpciA9IGRpc3RYIDwgMCA/ICdsZWZ0JyA6ICdyaWdodCdcbiAgfSBlbHNlIGlmICghZGlyZWN0aW9uLmhvcml6b250YWwgJiYgZGlyZWN0aW9uLnZlcnRpY2FsKSB7XG4gICAgZGlyID0gZGlzdFkgPCAwID8gJ3VwJyA6ICdkb3duJ1xuICB9IGVsc2UgaWYgKGRpcmVjdGlvbi51cCAmJiBkaXN0WSA8IDApIHtcbiAgICBkaXIgPSAndXAnXG4gICAgaWYgKGFic1ggPiBhYnNZKSB7XG4gICAgICBpZiAoZGlyZWN0aW9uLmxlZnQgJiYgZGlzdFggPCAwKSB7XG4gICAgICAgIGRpciA9ICdsZWZ0J1xuICAgICAgfSBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgJiYgZGlzdFggPiAwKSB7XG4gICAgICAgIGRpciA9ICdyaWdodCdcbiAgICAgIH1cbiAgICB9XG4gIH0gZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gJiYgZGlzdFkgPiAwKSB7XG4gICAgZGlyID0gJ2Rvd24nXG4gICAgaWYgKGFic1ggPiBhYnNZKSB7XG4gICAgICBpZiAoZGlyZWN0aW9uLmxlZnQgJiYgZGlzdFggPCAwKSB7XG4gICAgICAgIGRpciA9ICdsZWZ0J1xuICAgICAgfSBlbHNlIGlmIChkaXJlY3Rpb24ucmlnaHQgJiYgZGlzdFggPiAwKSB7XG4gICAgICAgIGRpciA9ICdyaWdodCdcbiAgICAgIH1cbiAgICB9XG4gIH0gZWxzZSBpZiAoZGlyZWN0aW9uLmxlZnQgJiYgZGlzdFggPCAwKSB7XG4gICAgZGlyID0gJ2xlZnQnXG4gICAgaWYgKGFic1ggPCBhYnNZKSB7XG4gICAgICBpZiAoZGlyZWN0aW9uLnVwICYmIGRpc3RZIDwgMCkge1xuICAgICAgICBkaXIgPSAndXAnXG4gICAgICB9IGVsc2UgaWYgKGRpcmVjdGlvbi5kb3duICYmIGRpc3RZID4gMCkge1xuICAgICAgICBkaXIgPSAnZG93bidcbiAgICAgIH1cbiAgICB9XG4gIH0gZWxzZSBpZiAoZGlyZWN0aW9uLnJpZ2h0ICYmIGRpc3RYID4gMCkge1xuICAgIGRpciA9ICdyaWdodCdcbiAgICBpZiAoYWJzWCA8IGFic1kpIHtcbiAgICAgIGlmIChkaXJlY3Rpb24udXAgJiYgZGlzdFkgPCAwKSB7XG4gICAgICAgIGRpciA9ICd1cCdcbiAgICAgIH0gZWxzZSBpZiAoZGlyZWN0aW9uLmRvd24gJiYgZGlzdFkgPiAwKSB7XG4gICAgICAgIGRpciA9ICdkb3duJ1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGxldCBzeW50aGV0aWMgPSBmYWxzZVxuXG4gIGlmIChcbiAgICBkaXIgPT09IHZvaWQgMCAmJlxuICAgIC8qIGNhbiBhbHNvIGJlIHVuZGVmaW5lZCAqL1xuICAgIGlzRmluYWwgPT09IGZhbHNlXG4gICkge1xuICAgIGlmIChjdHguZXZlbnQuaXNGaXJzdCB8fCBjdHguZXZlbnQubGFzdERpciA9PT0gdm9pZCAwKSB7XG4gICAgICByZXR1cm4ge31cbiAgICB9XG5cbiAgICBkaXIgPSBjdHguZXZlbnQubGFzdERpclxuICAgIHN5bnRoZXRpYyA9IHRydWVcblxuICAgIGlmIChkaXIgPT09ICdsZWZ0JyB8fCBkaXIgPT09ICdyaWdodCcpIHtcbiAgICAgIHBvcy5sZWZ0IC09IGRpc3RYXG4gICAgICBhYnNYID0gMFxuICAgICAgZGlzdFggPSAwXG4gICAgfSBlbHNlIHtcbiAgICAgIHBvcy50b3AgLT0gZGlzdFlcbiAgICAgIGFic1kgPSAwXG4gICAgICBkaXN0WSA9IDBcbiAgICB9XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHN5bnRoZXRpYyxcbiAgICBwYXlsb2FkOiB7XG4gICAgICBldnQsXG4gICAgICB0b3VjaDogY3R4LmV2ZW50Lm1vdXNlICE9PSB0cnVlLFxuICAgICAgbW91c2U6IGN0eC5ldmVudC5tb3VzZSA9PT0gdHJ1ZSxcbiAgICAgIHBvc2l0aW9uOiBwb3MsXG4gICAgICBkaXJlY3Rpb246IGRpcixcbiAgICAgIGlzRmlyc3Q6IGN0eC5ldmVudC5pc0ZpcnN0LFxuICAgICAgaXNGaW5hbDogaXNGaW5hbCA9PT0gdHJ1ZSxcbiAgICAgIGR1cmF0aW9uOiBEYXRlLm5vdygpIC0gY3R4LmV2ZW50LnRpbWUsXG4gICAgICBkaXN0YW5jZToge1xuICAgICAgICB4OiBhYnNYLFxuICAgICAgICB5OiBhYnNZXG4gICAgICB9LFxuICAgICAgb2Zmc2V0OiB7XG4gICAgICAgIHg6IGRpc3RYLFxuICAgICAgICB5OiBkaXN0WVxuICAgICAgfSxcbiAgICAgIGRlbHRhOiB7XG4gICAgICAgIHg6IHBvcy5sZWZ0IC0gY3R4LmV2ZW50Lmxhc3RYLFxuICAgICAgICB5OiBwb3MudG9wIC0gY3R4LmV2ZW50Lmxhc3RZXG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8vIChyZSliaW5kcyB0aGUgZ2VzdHVyZSBzdGFydCBsaXN0ZW5lcnMgdG8gd2hhdCB0aGUgbW9kaWZpZXJzIGFzayBmb3IsXG4vLyB0b3VjaGluZyBvbmx5IHRoZSBvbmVzIHdob3NlIG9wdGlvbnMgY2hhbmdlZFxuZnVuY3Rpb24gYmluZChlbCwgY3R4LCBtb2RpZmllcnMpIHtcbiAgY3R4Lm1vZGlmaWVycyA9IG1vZGlmaWVyc1xuICBjdHguZGlyZWN0aW9uID0gZ2V0TW9kaWZpZXJEaXJlY3Rpb25zKG1vZGlmaWVycylcbiAgY3R4LnN0b3AgPSBtb2RpZmllcnMuc3RvcCA9PT0gdHJ1ZVxuICBjdHgucHJldmVudCA9IG1vZGlmaWVycy5wcmV2ZW50ID09PSB0cnVlXG4gIC8vIGFjY291bnQgZm9yIFVNRCB0b28gd2hlcmUgbW9kaWZpZXJzIHdpbGwgYmUgbG93ZXJjYXNlZCB0byB3b3JrXG4gIGN0eC5tb3VzZUFsbERpciA9XG4gICAgbW9kaWZpZXJzLm1vdXNlQWxsRGlyID09PSB0cnVlIHx8IG1vZGlmaWVycy5tb3VzZWFsbGRpciA9PT0gdHJ1ZVxuICBjdHgucHJlc2VydmVDdXJzb3IgPVxuICAgIG1vZGlmaWVycy5wcmVzZXJ2ZUN1cnNvciA9PT0gdHJ1ZSB8fCBtb2RpZmllcnMucHJlc2VydmVjdXJzb3IgPT09IHRydWVcblxuICBjb25zdCBtb3VzZU9wdHMgPSBtb2RpZmllcnMubW91c2VcbiAgICA/IG1vZGlmaWVycy5tb3VzZUNhcHR1cmUgfHwgbW9kaWZpZXJzLm1vdXNlY2FwdHVyZVxuICAgICAgPyBwYXNzaXZlQ2FwdHVyZVxuICAgICAgOiBwYXNzaXZlXG4gICAgOiBudWxsXG5cbiAgaWYgKG1vdXNlT3B0cyAhPT0gY3R4Lm1vdXNlT3B0cykge1xuICAgIGlmIChjdHgubW91c2VPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZWRvd24nLCBvbk1vdXNlU3RhcnQsIGN0eC5tb3VzZU9wdHMpXG4gICAgfVxuICAgIGlmIChtb3VzZU9wdHMgIT09IG51bGwpIHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIG9uTW91c2VTdGFydCwgbW91c2VPcHRzKVxuICAgIH1cbiAgICBjdHgubW91c2VPcHRzID0gbW91c2VPcHRzXG4gIH1cblxuICBjb25zdCB0b3VjaE9wdHMgPSBjbGllbnQuaGFzLnRvdWNoXG4gICAgPyBtb2RpZmllcnMuY2FwdHVyZVxuICAgICAgPyBwYXNzaXZlQ2FwdHVyZVxuICAgICAgOiBwYXNzaXZlXG4gICAgOiBudWxsXG5cbiAgaWYgKHRvdWNoT3B0cyAhPT0gY3R4LnRvdWNoT3B0cykge1xuICAgIGlmIChjdHgudG91Y2hPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0Jywgb25Ub3VjaFN0YXJ0LCBjdHgudG91Y2hPcHRzKVxuICAgIH1cbiAgICBpZiAodG91Y2hPcHRzICE9PSBudWxsKSB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0Jywgb25Ub3VjaFN0YXJ0LCB0b3VjaE9wdHMpXG4gICAgfVxuICAgIGN0eC50b3VjaE9wdHMgPSB0b3VjaE9wdHNcbiAgfVxufVxuXG4vLyB0aGUgZWxlbWVudCBsaXN0ZW5lcnMgYXJlIHNoYXJlZCBieSBldmVyeSBlbGVtZW50OiB0aGUgZWxlbWVudCBpc1xuLy8gdGhlIGV2ZW50J3MgY3VycmVudFRhcmdldCBhbmQgaXRzIGNvbnRleHQgaGFuZ3Mgb2ZmIGl0OyB0aGUgY29udGV4dFxuLy8gaXRzZWxmIGxpc3RlbnMgZm9yIHRoZSByZXN0IG9mIHRoZSBnZXN0dXJlIChFdmVudExpc3RlbmVyIGludGVyZmFjZSlcbmZ1bmN0aW9uIG9uTW91c2VTdGFydChldnQpIHtcbiAgY29uc3QgY3R4ID0gZXZ0LmN1cnJlbnRUYXJnZXQuX19xdG91Y2hwYW5cblxuICBpZiAoc2hvdWxkU3RhcnQoZXZ0LCBjdHgpICYmIGxlZnRDbGljayhldnQpKSB7XG4gICAgY3R4LnRhcmdldCA9IGRvY3VtZW50XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2Vtb3ZlJywgY3R4LCBub3RQYXNzaXZlQ2FwdHVyZSlcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgY3R4LCBwYXNzaXZlQ2FwdHVyZSlcbiAgICBzdGFydChjdHgsIGV2dCwgdHJ1ZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBvblRvdWNoU3RhcnQoZXZ0KSB7XG4gIGNvbnN0IGN0eCA9IGV2dC5jdXJyZW50VGFyZ2V0Ll9fcXRvdWNocGFuXG5cbiAgaWYgKHNob3VsZFN0YXJ0KGV2dCwgY3R4KSkge1xuICAgIGNvbnN0IHsgdGFyZ2V0IH0gPSBldnRcbiAgICBjdHgudGFyZ2V0ID0gdGFyZ2V0XG4gICAgdGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNobW92ZScsIGN0eCwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gICAgdGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoY2FuY2VsJywgY3R4LCBwYXNzaXZlQ2FwdHVyZSlcbiAgICB0YXJnZXQuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCBjdHgsIHBhc3NpdmVDYXB0dXJlKVxuICAgIHN0YXJ0KGN0eCwgZXZ0LCBmYWxzZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBoYW5kbGVFdmVudChldnQpIHtcbiAgaWYgKGV2dC50eXBlID09PSAnbW91c2Vtb3ZlJyB8fCBldnQudHlwZSA9PT0gJ3RvdWNobW92ZScpIHtcbiAgICBtb3ZlKHRoaXMsIGV2dClcbiAgfSBlbHNlIHtcbiAgICBlbmQodGhpcywgZXZ0KVxuICB9XG59XG5cbmZ1bmN0aW9uIHN0b3BPclByZXZlbnQoY3R4LCBldnQsIG1vdXNlKSB7XG4gIGlmIChtb3VzZSkge1xuICAgIHN0b3BBbmRQcmV2ZW50KGV2dClcbiAgfSBlbHNlIHtcbiAgICBpZiAoY3R4LnN0b3ApIHN0b3AoZXZ0KVxuICAgIGlmIChjdHgucHJldmVudCkgcHJldmVudChldnQpXG4gIH1cbn1cblxuZnVuY3Rpb24gc3RhcnQoY3R4LCBldnQsIG1vdXNlKSB7XG4gIGlmIChjbGllbnQuaXMuZmlyZWZveCkgcHJldmVudERyYWdnYWJsZShjdHguZWwsIHRydWUpXG4gIGN0eC5sYXN0RXZ0ID0gZXZ0XG5cbiAgLypcbiAgICogU3RvcCBwcm9wYWdhdGlvbiBzbyBwb3NzaWJsZSB1cHBlciB2LXRvdWNoLXBhbiBkb24ndCBjYXRjaCB0aGlzIGFzIHdlbGw7XG4gICAqIElmIHdlJ3JlIG5vdCB0aGUgdGFyZ2V0IChiYXNlZCBvbiBtb2RpZmllcnMpLCB3ZSdsbCByZS1lbWl0IHRoZSBldmVudCBsYXRlclxuICAgKi9cbiAgaWYgKG1vdXNlIHx8IGN0eC5zdG9wKSB7XG4gICAgLypcbiAgICAgKiBhcmUgd2UgZGlyZWN0bHkgc3dpdGNoaW5nIHRvIGRldGVjdGVkIHN0YXRlP1xuICAgICAqIGNsb25lIGV2ZW50IG9ubHkgb3RoZXJ3aXNlXG4gICAgICovXG4gICAgaWYgKCFjdHguZGlyZWN0aW9uLmFsbCAmJiAoIW1vdXNlIHx8ICFjdHgubW91c2VBbGxEaXIpKSB7XG4gICAgICBjb25zdCBjbG9uZSA9IGV2dC50eXBlLmluY2x1ZGVzKCdtb3VzZScpXG4gICAgICAgID8gbmV3IE1vdXNlRXZlbnQoZXZ0LnR5cGUsIGV2dClcbiAgICAgICAgOiBuZXcgVG91Y2hFdmVudChldnQudHlwZSwgZXZ0KVxuXG4gICAgICBpZiAoZXZ0LmRlZmF1bHRQcmV2ZW50ZWQpIHByZXZlbnQoY2xvbmUpXG4gICAgICBpZiAoZXZ0LmNhbmNlbEJ1YmJsZSkgc3RvcChjbG9uZSlcblxuICAgICAgT2JqZWN0LmFzc2lnbihjbG9uZSwge1xuICAgICAgICBxS2V5RXZlbnQ6IGV2dC5xS2V5RXZlbnQsXG4gICAgICAgIHFDbGlja091dHNpZGU6IGV2dC5xQ2xpY2tPdXRzaWRlLFxuICAgICAgICBxQW5jaG9ySGFuZGxlZDogZXZ0LnFBbmNob3JIYW5kbGVkLFxuICAgICAgICBxQ2xvbmVkQnk6XG4gICAgICAgICAgZXZ0LnFDbG9uZWRCeSA9PT0gdm9pZCAwXG4gICAgICAgICAgICA/IFtjdHgudWlkXVxuICAgICAgICAgICAgOiAvLyBveGxpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdW5pY29ybi9wcmVmZXItc3ByZWFkXG4gICAgICAgICAgICAgIGV2dC5xQ2xvbmVkQnkuY29uY2F0KGN0eC51aWQpXG4gICAgICB9KVxuXG4gICAgICBjdHguaW5pdGlhbEV2ZW50ID0ge1xuICAgICAgICB0YXJnZXQ6IGV2dC50YXJnZXQsXG4gICAgICAgIGV2ZW50OiBjbG9uZVxuICAgICAgfVxuICAgIH1cblxuICAgIHN0b3AoZXZ0KVxuICB9XG5cbiAgY29uc3QgeyBsZWZ0LCB0b3AgfSA9IHBvc2l0aW9uKGV2dClcblxuICBjdHguZXZlbnQgPSB7XG4gICAgeDogbGVmdCxcbiAgICB5OiB0b3AsXG4gICAgdGltZTogRGF0ZS5ub3coKSxcbiAgICBtb3VzZSxcbiAgICBkZXRlY3RlZDogZmFsc2UsXG4gICAgaXNGaXJzdDogdHJ1ZSxcbiAgICBpc0ZpbmFsOiBmYWxzZSxcbiAgICBsYXN0WDogbGVmdCxcbiAgICBsYXN0WTogdG9wLFxuICAgIGxhc3REaXI6IHZvaWQgMFxuICB9XG59XG5cbmZ1bmN0aW9uIGFwcGx5U3R5bGVzKGN0eCwgZXZ0LCBtb3VzZSkge1xuICBzdG9wT3JQcmV2ZW50KGN0eCwgZXZ0LCBtb3VzZSlcbiAgY3R4LnN0eWxlZCA9IHRydWVcblxuICBpZiAoIWN0eC5wcmVzZXJ2ZUN1cnNvcikge1xuICAgIGN0eC5jdXJzb3IgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuY3Vyc29yIHx8ICcnXG4gICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLmN1cnNvciA9ICdncmFiYmluZydcbiAgfVxuXG4gIGlmIChtb3VzZSkge1xuICAgIGRvY3VtZW50LmJvZHkuY2xhc3NMaXN0LmFkZCgnbm8tcG9pbnRlci1ldmVudHMtLWNoaWxkcmVuJylcbiAgfVxuICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5hZGQoJ25vbi1zZWxlY3RhYmxlJylcbiAgY2xlYXJTZWxlY3Rpb24oKVxufVxuXG5mdW5jdGlvbiByZXN0b3JlU3R5bGVzKGN0eCwgbW91c2UpIHtcbiAgY3R4LnN0eWxlZCA9IGZhbHNlXG5cbiAgaWYgKGN0eC5jdXJzb3IgIT09IHZvaWQgMCkge1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5jdXJzb3IgPSBjdHguY3Vyc29yXG4gICAgY3R4LmN1cnNvciA9IHZvaWQgMFxuICB9XG5cbiAgZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QucmVtb3ZlKCdub24tc2VsZWN0YWJsZScpXG5cbiAgaWYgKG1vdXNlKSB7XG4gICAgLy8gVGhlIGNsYXNzIG11c3QgTk9UIGJlIGtlcHQgYXJvdW5kIGFmdGVyIHRoZSBnZXN0dXJlIGVuZGVkXG4gICAgLy8gKCMxODQ5Nik6IHdoaWxlIGl0J3Mgc2V0LCBub3RoaW5nIGluIHRoZSBwYWdlIGNhbiBiZVxuICAgIC8vIGhpdC10ZXN0ZWQsIHNvIGEgbW91c2Vkb3duIHRoYXQgZm9sbG93cyBzaG9ydGx5IGFmdGVyXG4gICAgLy8gcmVzb2x2ZXMgdG8gdGhlIGRvY3VtZW50IGVsZW1lbnQgaW5zdGVhZCBvZiB0aGUgZWxlbWVudFxuICAgIC8vIHRoZSB1c2VyIGFjdHVhbGx5IHByZXNzZWQgb24uIFRoZSBcImNsaWNrXCIgdGhhdCB0aGUgYnJvd3NlclxuICAgIC8vIGVtaXRzIGFmdGVyIHRoZSBnZXN0dXJlICgjNjU5NykgaXMgc3RpbGwgc3dhbGxvd2VkLCBhcyBpdHNcbiAgICAvLyB0YXJnZXQgd2FzIGFscmVhZHkgY29tcHV0ZWQgb3V0IG9mIHRoZSBtb3VzZWRvd24vbW91c2V1cFxuICAgIC8vIHRhcmdldHMsIHRoZSBsYXR0ZXIgb25lIGJlaW5nIGhpdC10ZXN0ZWQgd2hpbGUgdGhlIGNsYXNzXG4gICAgLy8gd2FzIHN0aWxsIHNldC5cbiAgICBkb2N1bWVudC5ib2R5LmNsYXNzTGlzdC5yZW1vdmUoJ25vLXBvaW50ZXItZXZlbnRzLS1jaGlsZHJlbicpXG4gIH1cbn1cblxuZnVuY3Rpb24gbW92ZShjdHgsIGV2dCkge1xuICBjb25zdCB7IGV2ZW50IH0gPSBjdHhcblxuICBpZiAoZXZlbnQgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgY29uc3QgcG9zID0gcG9zaXRpb24oZXZ0KSxcbiAgICBkaXN0WCA9IHBvcy5sZWZ0IC0gZXZlbnQueCxcbiAgICBkaXN0WSA9IHBvcy50b3AgLSBldmVudC55XG5cbiAgLy8gcHJldmVudCBidWdneSBicm93c2VyIGJlaGF2aW9yIChsaWtlIEJsaW5rLWJhc2VkIGVuZ2luZSBvbmVzIG9uIFdpbmRvd3MpXG4gIC8vIHdoZXJlIHRoZSBtb3VzZW1vdmUgZXZlbnQgb2NjdXJzIGV2ZW4gaWYgdGhlcmUncyBubyBtb3ZlbWVudCBhZnRlciBtb3VzZWRvd25cbiAgLy8gaHR0cHM6Ly9idWdzLmNocm9taXVtLm9yZy9wL2Nocm9taXVtL2lzc3Vlcy9kZXRhaWw/aWQ9MTYxNDY0XG4gIC8vIGh0dHBzOi8vYnVncy5jaHJvbWl1bS5vcmcvcC9jaHJvbWl1bS9pc3N1ZXMvZGV0YWlsP2lkPTcyMTM0MVxuICAvLyBodHRwczovL2dpdGh1Yi5jb20vcXVhc2FyZnJhbWV3b3JrL3F1YXNhci9pc3N1ZXMvMTA3MjFcbiAgaWYgKGRpc3RYID09PSAwICYmIGRpc3RZID09PSAwKSByZXR1cm5cblxuICBjdHgubGFzdEV2dCA9IGV2dFxuXG4gIGNvbnN0IHsgbW91c2UgfSA9IGV2ZW50XG5cbiAgaWYgKGV2ZW50LmRldGVjdGVkKSB7XG4gICAgaWYgKCFldmVudC5pc0ZpcnN0KSB7XG4gICAgICBzdG9wT3JQcmV2ZW50KGN0eCwgZXZ0LCBtb3VzZSlcbiAgICB9XG5cbiAgICBjb25zdCB7IHBheWxvYWQsIHN5bnRoZXRpYyB9ID0gZ2V0Q2hhbmdlcyhldnQsIGN0eCwgZmFsc2UpXG5cbiAgICBpZiAocGF5bG9hZCAhPT0gdm9pZCAwKSB7XG4gICAgICBpZiAoY3R4LmhhbmRsZXIocGF5bG9hZCkgPT09IGZhbHNlKSB7XG4gICAgICAgIGVuZChjdHgsIGV2dClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICghY3R4LnN0eWxlZCAmJiBldmVudC5pc0ZpcnN0KSB7XG4gICAgICAgICAgYXBwbHlTdHlsZXMoY3R4LCBldnQsIG1vdXNlKVxuICAgICAgICB9XG5cbiAgICAgICAgZXZlbnQubGFzdFggPSBwYXlsb2FkLnBvc2l0aW9uLmxlZnRcbiAgICAgICAgZXZlbnQubGFzdFkgPSBwYXlsb2FkLnBvc2l0aW9uLnRvcFxuICAgICAgICBldmVudC5sYXN0RGlyID0gc3ludGhldGljID8gdm9pZCAwIDogcGF5bG9hZC5kaXJlY3Rpb25cbiAgICAgICAgZXZlbnQuaXNGaXJzdCA9IGZhbHNlXG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCB7IGRpcmVjdGlvbiB9ID0gY3R4XG5cbiAgaWYgKGRpcmVjdGlvbi5hbGwgfHwgKG1vdXNlICYmIGN0eC5tb3VzZUFsbERpcikpIHtcbiAgICBhcHBseVN0eWxlcyhjdHgsIGV2dCwgbW91c2UpXG4gICAgZXZlbnQuZGV0ZWN0ZWQgPSB0cnVlXG4gICAgbW92ZShjdHgsIGV2dClcbiAgICByZXR1cm5cbiAgfVxuXG4gIGNvbnN0IGFic1ggPSBNYXRoLmFicyhkaXN0WCksXG4gICAgYWJzWSA9IE1hdGguYWJzKGRpc3RZKVxuXG4gIGlmIChhYnNYICE9PSBhYnNZKSB7XG4gICAgaWYgKFxuICAgICAgKGRpcmVjdGlvbi5ob3Jpem9udGFsICYmIGFic1ggPiBhYnNZKSB8fFxuICAgICAgKGRpcmVjdGlvbi52ZXJ0aWNhbCAmJiBhYnNYIDwgYWJzWSkgfHxcbiAgICAgIChkaXJlY3Rpb24udXAgJiYgYWJzWCA8IGFic1kgJiYgZGlzdFkgPCAwKSB8fFxuICAgICAgKGRpcmVjdGlvbi5kb3duICYmIGFic1ggPCBhYnNZICYmIGRpc3RZID4gMCkgfHxcbiAgICAgIChkaXJlY3Rpb24ubGVmdCAmJiBhYnNYID4gYWJzWSAmJiBkaXN0WCA8IDApIHx8XG4gICAgICAoZGlyZWN0aW9uLnJpZ2h0ICYmIGFic1ggPiBhYnNZICYmIGRpc3RYID4gMClcbiAgICApIHtcbiAgICAgIGV2ZW50LmRldGVjdGVkID0gdHJ1ZVxuICAgICAgbW92ZShjdHgsIGV2dClcbiAgICB9IGVsc2Uge1xuICAgICAgZW5kKGN0eCwgZXZ0LCB0cnVlKVxuICAgIH1cbiAgfVxufVxuXG5mdW5jdGlvbiBlbmQoY3R4LCBldnQsIGFib3J0KSB7XG4gIGNvbnN0IHsgZXZlbnQsIHRhcmdldCB9ID0gY3R4XG5cbiAgaWYgKGV2ZW50ID09PSB2b2lkIDApIHJldHVyblxuXG4gIGNvbnN0IHsgbW91c2UgfSA9IGV2ZW50XG5cbiAgaWYgKG1vdXNlKSB7XG4gICAgdGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNlbW92ZScsIGN0eCwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gICAgdGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCBjdHgsIHBhc3NpdmVDYXB0dXJlKVxuICB9IGVsc2Uge1xuICAgIHRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCBjdHgsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICAgIHRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaGNhbmNlbCcsIGN0eCwgcGFzc2l2ZUNhcHR1cmUpXG4gICAgdGFyZ2V0LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgY3R4LCBwYXNzaXZlQ2FwdHVyZSlcbiAgfVxuXG4gIGlmIChjbGllbnQuaXMuZmlyZWZveCkgcHJldmVudERyYWdnYWJsZShjdHguZWwsIGZhbHNlKVxuXG4gIGlmIChhYm9ydCkge1xuICAgIGlmIChjdHguc3R5bGVkKSByZXN0b3JlU3R5bGVzKGN0eCwgbW91c2UpXG5cbiAgICBpZiAoIWV2ZW50LmRldGVjdGVkICYmIGN0eC5pbml0aWFsRXZlbnQgIT09IHZvaWQgMCkge1xuICAgICAgY3R4LmluaXRpYWxFdmVudC50YXJnZXQuZGlzcGF0Y2hFdmVudChjdHguaW5pdGlhbEV2ZW50LmV2ZW50KVxuICAgIH1cbiAgfSBlbHNlIGlmIChldmVudC5kZXRlY3RlZCkge1xuICAgIGlmIChldnQgPT09IHZvaWQgMCkgZXZ0ID0gY3R4Lmxhc3RFdnRcblxuICAgIGlmIChldmVudC5pc0ZpcnN0KSB7XG4gICAgICBjdHguaGFuZGxlcihnZXRDaGFuZ2VzKGV2dCwgY3R4KS5wYXlsb2FkKVxuICAgIH1cblxuICAgIGNvbnN0IHsgcGF5bG9hZCB9ID0gZ2V0Q2hhbmdlcyhldnQsIGN0eCwgdHJ1ZSlcbiAgICAvLyByZWFkIHRoZSBoYW5kbGVyIG5vdyBzbyBhbiB1cGRhdGVkKCkgdGhhdCBkaXNhcm1zIHRoZSBkaXJlY3RpdmVcbiAgICAvLyBtZWFud2hpbGUgKHZhbHVlIG5vIGxvbmdlciBhIGZ1bmN0aW9uKSBzdGlsbCBkZWxpdmVycyB0aGUgZmluYWxcbiAgICAvLyBwYXlsb2FkIG9uY2UgdGhlIG1vdXNlIHN0eWxlIGNsZWFudXAncyBkZWxheSBpcyBvdmVyXG4gICAgY29uc3QgeyBoYW5kbGVyIH0gPSBjdHhcblxuICAgIGlmIChjdHguc3R5bGVkKSB7XG4gICAgICByZXN0b3JlU3R5bGVzKGN0eCwgbW91c2UpXG5cbiAgICAgIGlmIChtb3VzZSkge1xuICAgICAgICBzZXRUaW1lb3V0KGhhbmRsZXIsIDUwLCBwYXlsb2FkKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaGFuZGxlcihwYXlsb2FkKVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBoYW5kbGVyKHBheWxvYWQpXG4gICAgfVxuICB9XG5cbiAgY3R4LmV2ZW50ID0gdm9pZCAwXG4gIGN0eC5pbml0aWFsRXZlbnQgPSB2b2lkIDBcbiAgY3R4Lmxhc3RFdnQgPSB2b2lkIDBcbiAgY3R4LnRhcmdldCA9IG51bGxcbn1cblxuZXhwb3J0IGRlZmF1bHQgLyojX19QVVJFX18qLyBjcmVhdGVEaXJlY3RpdmUoXG4gIF9fUVVBU0FSX1NTUl9TRVJWRVJfX1xuICAgID8geyBuYW1lOiAndG91Y2gtcGFuJywgZ2V0U1NSUHJvcHMgfVxuICAgIDoge1xuICAgICAgICBuYW1lOiAndG91Y2gtcGFuJyxcblxuICAgICAgICBiZWZvcmVNb3VudChlbCwgeyB2YWx1ZSwgbW9kaWZpZXJzIH0pIHtcbiAgICAgICAgICBjb25zdCBjdHggPSB7XG4gICAgICAgICAgICBoYW5kbGVFdmVudCxcbiAgICAgICAgICAgIGVsLFxuICAgICAgICAgICAgdWlkOiAncXZ0cF8nICsgdWlkKyssXG4gICAgICAgICAgICBoYW5kbGVyOiB2YWx1ZSxcbiAgICAgICAgICAgIG1vZGlmaWVyczogdm9pZCAwLFxuICAgICAgICAgICAgZGlyZWN0aW9uOiB2b2lkIDAsXG4gICAgICAgICAgICBzdG9wOiBmYWxzZSxcbiAgICAgICAgICAgIHByZXZlbnQ6IGZhbHNlLFxuICAgICAgICAgICAgbW91c2VBbGxEaXI6IGZhbHNlLFxuICAgICAgICAgICAgcHJlc2VydmVDdXJzb3I6IGZhbHNlLFxuICAgICAgICAgICAgbW91c2VPcHRzOiBudWxsLFxuICAgICAgICAgICAgdG91Y2hPcHRzOiBudWxsLFxuICAgICAgICAgICAgLy8gdGhlIGdlc3R1cmUgbGlzdGVuZXJzJyB0YXJnZXQgd2hpbGUgYSBnZXN0dXJlIGlzIHRyYWNrZWRcbiAgICAgICAgICAgIHRhcmdldDogbnVsbCxcbiAgICAgICAgICAgIGV2ZW50OiB2b2lkIDAsXG4gICAgICAgICAgICBpbml0aWFsRXZlbnQ6IHZvaWQgMCxcbiAgICAgICAgICAgIGxhc3RFdnQ6IHZvaWQgMCxcbiAgICAgICAgICAgIHN0eWxlZDogZmFsc2UsXG4gICAgICAgICAgICBjdXJzb3I6IHZvaWQgMFxuICAgICAgICAgIH1cblxuICAgICAgICAgIGVsLl9fcXRvdWNocGFuID0gY3R4XG4gICAgICAgICAgYmluZChlbCwgY3R4LCBtb2RpZmllcnMpXG5cbiAgICAgICAgICBpZiAoY3R4LnRvdWNoT3B0cyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgLy8gY2Fubm90IGJlIHBhc3NpdmUgKGV4OiBpT1Mgc2Nyb2xsKVxuICAgICAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2htb3ZlJywgbm9vcCwgbm90UGFzc2l2ZUNhcHR1cmUpXG4gICAgICAgICAgfVxuICAgICAgICB9LFxuXG4gICAgICAgIHVwZGF0ZWQoZWwsIHsgb2xkVmFsdWUsIHZhbHVlLCBtb2RpZmllcnMgfSkge1xuICAgICAgICAgIGNvbnN0IGN0eCA9IGVsLl9fcXRvdWNocGFuXG4gICAgICAgICAgaWYgKGN0eCA9PT0gdm9pZCAwKSByZXR1cm5cblxuICAgICAgICAgIGlmIChvbGRWYWx1ZSAhPT0gdmFsdWUpIHtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdmdW5jdGlvbicpIGVuZChjdHgpXG4gICAgICAgICAgICBjdHguaGFuZGxlciA9IHZhbHVlXG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKG1vZGlmaWVycyAhPT0gY3R4Lm1vZGlmaWVycykgYmluZChlbCwgY3R4LCBtb2RpZmllcnMpXG4gICAgICAgIH0sXG5cbiAgICAgICAgYmVmb3JlVW5tb3VudChlbCkge1xuICAgICAgICAgIGNvbnN0IGN0eCA9IGVsLl9fcXRvdWNocGFuXG4gICAgICAgICAgaWYgKGN0eCA9PT0gdm9pZCAwKSByZXR1cm5cblxuICAgICAgICAgIC8vIGVtaXQgdGhlIGVuZCBldmVudCB3aGVuIHRoZSBkaXJlY3RpdmUgaXMgZGVzdHJveWVkIHdoaWxlIGFjdGl2ZVxuICAgICAgICAgIC8vIHRoaXMgaXMgb25seSBuZWVkZWQgaW4gVG91Y2hQYW4gYmVjYXVzZSB0aGUgcmVzdCBvZiB0aGUgdG91Y2ggZGlyZWN0aXZlcyBkbyBub3QgZW1pdCBhbiBlbmQgZXZlbnRcbiAgICAgICAgICBlbmQoY3R4KVxuXG4gICAgICAgICAgaWYgKGN0eC5tb3VzZU9wdHMgIT09IG51bGwpIHtcbiAgICAgICAgICAgIGVsLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIG9uTW91c2VTdGFydCwgY3R4Lm1vdXNlT3B0cylcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoY3R4LnRvdWNoT3B0cyAhPT0gbnVsbCkge1xuICAgICAgICAgICAgZWwucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIG9uVG91Y2hTdGFydCwgY3R4LnRvdWNoT3B0cylcbiAgICAgICAgICAgIGVsLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNobW92ZScsIG5vb3AsIG5vdFBhc3NpdmVDYXB0dXJlKVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGVsLl9fcXRvdWNocGFuID0gdm9pZCAwXG4gICAgICAgIH1cbiAgICAgIH1cbilcbiIsIjx0ZW1wbGF0ZT5cbiAgPHEtYnRuXG4gICAgc2l6ZT1cInhzXCJcbiAgICBmbGF0XG4gICAgcm91bmRcbiAgICA6Y2xhc3M9XCJub3RlQ2xhc3NcIlxuICAgIDppY29uPVwibm90ZUljb25cIj5cbiAgICA8cS1wb3B1cC1lZGl0IHYtbW9kZWw9XCJub3RlXCJcbiAgICAgICAgICAgICAgICAgIGF1dG8tc2F2ZVxuICAgICAgICAgICAgICAgICAgYnV0dG9uc1xuICAgICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgIDxxLWlucHV0XG4gICAgICAgIGxhYmVsPVwiTm90ZVwiXG4gICAgICAgIHR5cGU9XCJ0ZXh0YXJlYVwiXG4gICAgICAgIHYtbW9kZWw9XCJzY29wZS52YWx1ZVwiXG4gICAgICAgIEBrZXl1cC5jdHJsLmVudGVyPVwic2NvcGUuc2V0XCJcbiAgICAgICAgQGtleXVwLmVzYz1cInNjb3BlLmNhbmNlbFwiXG4gICAgICAgIGRlbnNlXG4gICAgICAgIGF1dG9ncm93XG4gICAgICAgIGF1dG9mb2N1cyAvPlxuICAgIDwvcS1wb3B1cC1lZGl0PlxuICAgIDxxLXRvb2x0aXBcbiAgICAgIGNsYXNzPVwiYmctYmx1ZS1ncmV5LTIgdGV4dC1ibGFja1wiXG4gICAgICB2LWlmPVwibm90ZVwiPlxuICAgICAgPHByZSBjbGFzcz1cIm5vdGUtdG9vbHRpcFwiPnt7IG5vdGUgfX08L3ByZT5cbiAgICA8L3EtdG9vbHRpcD5cbiAgPC9xLWJ0bj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUhpc3RvcnkgfSBmcm9tICdzdG9yZXMvcGx1Z2lucy9waW5pYUhpc3RvcnknXG4gIGltcG9ydCBCYXNlTW9kZWwgZnJvbSAnc3RvcmVzL21vZGVscy9iYXNlbW9kZWwnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgZWxlbWVudDogeyB0eXBlOiBPYmplY3QsIGRlZmF1bHQ6IG51bGwgfSxcbiAgICAgIGVsZW1lbnRUeXBlOiB7IHR5cGU6IFN0cmluZywgZGVmYXVsdDogXCJcIiB9XG4gIH0pXG5cbiAgY29uc3Qgbm90ZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldDogKCkgPT4ge1xuICAgICAgICAgIHJldHVybiBwcm9wcy5lbGVtZW50ID8gcHJvcHMuZWxlbWVudC5ub3RlIDogXCJcIlxuICAgICAgfSxcbiAgICAgIHNldDogKHZhbHVlKSA9PiB7XG4gICAgICAgICAgaWYgKHByb3BzLmVsZW1lbnQpIHtcbiAgICAgICAgICAgICAgY29uc3QgaGlzdG9yeSA9IHVzZUhpc3RvcnkoKVxuICAgICAgICAgICAgICBoaXN0b3J5LmJlZ2luVHJhbnNhY3Rpb24oYFVwZGF0ZSBub3RlIG9uICR7cHJvcHMuZWxlbWVudC5uYW1lfWApXG4gICAgICAgICAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQocHJvcHMuZWxlbWVudCBhcyBCYXNlTW9kZWwsIHsgbm90ZTogdmFsdWUgfSlcbiAgICAgICAgICAgICAgaGlzdG9yeS5jb21taXRUcmFuc2FjdGlvbigpXG4gICAgICAgICAgfVxuICAgICAgfVxuICB9KVxuXG4gIGNvbnN0IG5vdGVDbGFzcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIHJldHVybiBub3RlLnZhbHVlID8gWyBcIm5vdGVcIiBdIDogWyBcIm5vdGVcIiwgXCJub3RlLWlzLWVtcHR5XCIgXVxuICB9KVxuXG4gIGNvbnN0IG5vdGVJY29uID0gY29tcHV0ZWQoKCkgPT4gbm90ZS52YWx1ZSA/ICdtZGktY2hhdCcgOiAnbWRpLWNoYXQtb3V0bGluZScpXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLm5vdGUtaXMtZW1wdHkge1xuICAgICAgb3BhY2l0eTogLjM7XG4gIH1cbiAgLnRleHQtcHJlLWxpbmUge1xuICAgICAgLyogUHJlc2VydmUgYWxsIHdoaXRlLXNwYWNlIGNoYXJhY3RlcnMsIGluY2x1ZGluZyBsaW5lIGJyZWFrcyAqL1xuICAgICAgd2hpdGUtc3BhY2UtY29sbGFwc2U6IHByZXNlcnZlO1xuICB9XG4gIC5ub3RlLXRvb2x0aXAge1xuICAgICAgZm9udC1mYW1pbHk6IHNhbnM7XG4gIH1cbjwvc3R5bGU+XG4iLCJpbXBvcnQge1xuICBjb21wdXRlZCxcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBoLFxuICBvbkJlZm9yZVVubW91bnQsXG4gIHJlZixcbiAgd2l0aERpcmVjdGl2ZXNcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgVG91Y2hQYW4gZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy90b3VjaC1wYW4vVG91Y2hQYW4uanMnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHVzZURhcmssIHtcbiAgdXNlRGFya1Byb3BzXG59IGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWRhcmsvdXNlLWRhcmsuanMnXG5pbXBvcnQge1xuICB1c2VGb3JtSW5qZWN0LFxuICB1c2VGb3JtUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWZvcm0vcHJpdmF0ZS51c2UtZm9ybS5qcydcblxuaW1wb3J0IHsgYmV0d2VlbiwgZ2V0RGVjaW1hbHNDb3VudCB9IGZyb20gJy4uLy4uL3V0aWxzL2Zvcm1hdC9mb3JtYXQuanMnXG5pbXBvcnQgeyBwb3NpdGlvbiB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgaXNOdW1iZXIsIGlzT2JqZWN0IH0gZnJvbSAnLi4vLi4vdXRpbHMvaXMvaXMuanMnXG5cbmNvbnN0IG1hcmtlclByZWZpeENsYXNzID0gJ3Etc2xpZGVyX19tYXJrZXItbGFiZWxzJ1xuY29uc3QgZGVmYXVsdE1hcmtlckNvbnZlcnRGbiA9IHYgPT4gKHsgdmFsdWU6IHYgfSlcbmNvbnN0IGRlZmF1bHRNYXJrZXJMYWJlbFJlbmRlckZuID0gKHsgbWFya2VyIH0pID0+XG4gIGgoXG4gICAgJ2RpdicsXG4gICAge1xuICAgICAga2V5OiBtYXJrZXIudmFsdWUsXG4gICAgICBzdHlsZTogbWFya2VyLnN0eWxlLFxuICAgICAgY2xhc3M6IG1hcmtlci5jbGFzc2VzXG4gICAgfSxcbiAgICBtYXJrZXIubGFiZWxcbiAgKVxuXG4vLyBQR0RPV04sIExFRlQsIERPV04sIFBHVVAsIFJJR0hULCBVUCwgRU5ELCBIT01FXG5leHBvcnQgY29uc3Qga2V5Q29kZXMgPSBbMzQsIDM3LCA0MCwgMzMsIDM5LCAzOCwgMzUsIDM2XVxuXG5leHBvcnQgY29uc3QgdXNlU2xpZGVyUHJvcHMgPSB7XG4gIC4uLnVzZURhcmtQcm9wcyxcbiAgLi4udXNlRm9ybVByb3BzLFxuXG4gIG1pbjoge1xuICAgIHR5cGU6IE51bWJlcixcbiAgICBkZWZhdWx0OiAwXG4gIH0sXG4gIG1heDoge1xuICAgIHR5cGU6IE51bWJlcixcbiAgICBkZWZhdWx0OiAxMDBcbiAgfSxcbiAgaW5uZXJNaW46IE51bWJlcixcbiAgaW5uZXJNYXg6IE51bWJlcixcblxuICBzdGVwOiB7XG4gICAgdHlwZTogTnVtYmVyLFxuICAgIGRlZmF1bHQ6IDEsXG4gICAgdmFsaWRhdG9yOiB2ID0+IHYgPj0gMFxuICB9LFxuXG4gIHNuYXA6IEJvb2xlYW4sXG5cbiAgdmVydGljYWw6IEJvb2xlYW4sXG4gIHJldmVyc2U6IEJvb2xlYW4sXG5cbiAgY29sb3I6IFN0cmluZyxcbiAgbWFya2VyTGFiZWxzQ2xhc3M6IFN0cmluZyxcblxuICBsYWJlbDogQm9vbGVhbixcbiAgbGFiZWxDb2xvcjogU3RyaW5nLFxuICBsYWJlbFRleHRDb2xvcjogU3RyaW5nLFxuICBsYWJlbEFsd2F5czogQm9vbGVhbixcbiAgc3dpdGNoTGFiZWxTaWRlOiBCb29sZWFuLFxuXG4gIG1hcmtlcnM6IFtCb29sZWFuLCBOdW1iZXJdLFxuICBtYXJrZXJMYWJlbHM6IFtCb29sZWFuLCBBcnJheSwgT2JqZWN0LCBGdW5jdGlvbl0sXG4gIHN3aXRjaE1hcmtlckxhYmVsc1NpZGU6IEJvb2xlYW4sXG5cbiAgdHJhY2tJbWc6IFN0cmluZyxcbiAgdHJhY2tDb2xvcjogU3RyaW5nLFxuICBpbm5lclRyYWNrSW1nOiBTdHJpbmcsXG4gIGlubmVyVHJhY2tDb2xvcjogU3RyaW5nLFxuICBzZWxlY3Rpb25Db2xvcjogU3RyaW5nLFxuICBzZWxlY3Rpb25JbWc6IFN0cmluZyxcblxuICB0aHVtYlNpemU6IHtcbiAgICB0eXBlOiBTdHJpbmcsXG4gICAgZGVmYXVsdDogJzIwcHgnXG4gIH0sXG4gIHRyYWNrU2l6ZToge1xuICAgIHR5cGU6IFN0cmluZyxcbiAgICBkZWZhdWx0OiAnNHB4J1xuICB9LFxuXG4gIGRpc2FibGU6IEJvb2xlYW4sXG4gIHJlYWRvbmx5OiBCb29sZWFuLFxuICBkZW5zZTogQm9vbGVhbixcblxuICB0YWJpbmRleDogW1N0cmluZywgTnVtYmVyXSxcblxuICB0aHVtYkNvbG9yOiBTdHJpbmcsXG4gIHRodW1iUGF0aDoge1xuICAgIHR5cGU6IFN0cmluZyxcbiAgICBkZWZhdWx0OiAnTSA0LCAxMCBhIDYsNiAwIDEsMCAxMiwwIGEgNiw2IDAgMSwwIC0xMiwwJ1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCB1c2VTbGlkZXJFbWl0cyA9IFsncGFuJywgJ3VwZGF0ZTptb2RlbFZhbHVlJywgJ2NoYW5nZSddXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHVzZVNsaWRlcih7XG4gIHVwZGF0ZVZhbHVlLFxuICB1cGRhdGVQb3NpdGlvbixcbiAgZ2V0RHJhZ2dpbmcsXG4gIGZvcm1BdHRyc1xufSkge1xuICBjb25zdCB7IHByb3BzLCBlbWl0LCBzbG90cyB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcblxuICBjb25zdCBpbmplY3RGb3JtSW5wdXQgPSB1c2VGb3JtSW5qZWN0KGZvcm1BdHRycylcblxuICBjb25zdCBhY3RpdmUgPSByZWYoZmFsc2UpXG4gIGNvbnN0IHByZXZlbnRGb2N1cyA9IHJlZihmYWxzZSlcbiAgY29uc3QgZm9jdXMgPSByZWYoZmFsc2UpXG4gIGNvbnN0IGRyYWdnaW5nID0gcmVmKGZhbHNlKVxuXG4gIGNvbnN0IGF4aXMgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMudmVydGljYWwgPyAnLS12JyA6ICctLWgnKSlcbiAgY29uc3QgbGFiZWxTaWRlID0gY29tcHV0ZWQoXG4gICAgKCkgPT4gJy0nICsgKHByb3BzLnN3aXRjaExhYmVsU2lkZSA/ICdzd2l0Y2hlZCcgOiAnc3RhbmRhcmQnKVxuICApXG5cbiAgY29uc3QgaXNSZXZlcnNlZCA9IGNvbXB1dGVkKCgpID0+XG4gICAgcHJvcHMudmVydGljYWwgPyBwcm9wcy5yZXZlcnNlIDogcHJvcHMucmV2ZXJzZSAhPT0gKCRxLmxhbmcucnRsID09PSB0cnVlKVxuICApXG5cbiAgY29uc3QgaW5uZXJNaW4gPSBjb21wdXRlZCgoKSA9PlxuICAgICFOdW1iZXIuaXNGaW5pdGUocHJvcHMuaW5uZXJNaW4pIHx8IHByb3BzLmlubmVyTWluIDwgcHJvcHMubWluXG4gICAgICA/IHByb3BzLm1pblxuICAgICAgOiBwcm9wcy5pbm5lck1pblxuICApXG4gIGNvbnN0IGlubmVyTWF4ID0gY29tcHV0ZWQoKCkgPT5cbiAgICAhTnVtYmVyLmlzRmluaXRlKHByb3BzLmlubmVyTWF4KSB8fCBwcm9wcy5pbm5lck1heCA+IHByb3BzLm1heFxuICAgICAgPyBwcm9wcy5tYXhcbiAgICAgIDogcHJvcHMuaW5uZXJNYXhcbiAgKVxuXG4gIGNvbnN0IGVkaXRhYmxlID0gY29tcHV0ZWQoXG4gICAgKCkgPT4gIXByb3BzLmRpc2FibGUgJiYgIXByb3BzLnJlYWRvbmx5ICYmIGlubmVyTWluLnZhbHVlIDwgaW5uZXJNYXgudmFsdWVcbiAgKVxuXG4gIGNvbnN0IHJvdW5kVmFsdWVGbiA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBpZiAocHJvcHMuc3RlcCA9PT0gMCkgcmV0dXJuIHYgPT4gdlxuXG4gICAgLy8gdGhlIHZhbHVlcyBzaXQgb24gYSBncmlkIGFuY2hvcmVkIG9uIGlubmVyTWluICgwLjUsIDEuNSwgLi4uXG4gICAgLy8gZm9yIGEgbWluIG9mIDAuNSBhbmQgYSBzdGVwIG9mIDEpLCBzbyBpdHMgZGVjaW1hbHMgYXJlIGtlcHQgdG9vXG4gICAgY29uc3QgZGVjaW1hbHMgPSBNYXRoLm1heChcbiAgICAgIGdldERlY2ltYWxzQ291bnQocHJvcHMuc3RlcCksXG4gICAgICBnZXREZWNpbWFsc0NvdW50KGlubmVyTWluLnZhbHVlKVxuICAgIClcbiAgICByZXR1cm4gdiA9PiBOdW1iZXIucGFyc2VGbG9hdCh2LnRvRml4ZWQoZGVjaW1hbHMpKVxuICB9KVxuXG4gIGNvbnN0IGtleVN0ZXAgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMuc3RlcCA9PT0gMCA/IDEgOiBwcm9wcy5zdGVwKSlcbiAgY29uc3QgdGFiaW5kZXggPSBjb21wdXRlZCgoKSA9PiAoZWRpdGFibGUudmFsdWUgPyBwcm9wcy50YWJpbmRleCB8fCAwIDogLTEpKVxuXG4gIGNvbnN0IHRyYWNrTGVuID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMubWF4IC0gcHJvcHMubWluKVxuICBjb25zdCBpbm5lckJhckxlbiA9IGNvbXB1dGVkKCgpID0+IGlubmVyTWF4LnZhbHVlIC0gaW5uZXJNaW4udmFsdWUpXG5cbiAgY29uc3QgaW5uZXJNaW5SYXRpbyA9IGNvbXB1dGVkKCgpID0+IGNvbnZlcnRNb2RlbFRvUmF0aW8oaW5uZXJNaW4udmFsdWUpKVxuICBjb25zdCBpbm5lck1heFJhdGlvID0gY29tcHV0ZWQoKCkgPT4gY29udmVydE1vZGVsVG9SYXRpbyhpbm5lck1heC52YWx1ZSkpXG5cbiAgY29uc3QgcG9zaXRpb25Qcm9wID0gY29tcHV0ZWQoKCkgPT5cbiAgICBwcm9wcy52ZXJ0aWNhbFxuICAgICAgPyBpc1JldmVyc2VkLnZhbHVlXG4gICAgICAgID8gJ2JvdHRvbSdcbiAgICAgICAgOiAndG9wJ1xuICAgICAgOiBpc1JldmVyc2VkLnZhbHVlXG4gICAgICAgID8gJ3JpZ2h0J1xuICAgICAgICA6ICdsZWZ0J1xuICApXG5cbiAgY29uc3Qgc2l6ZVByb3AgPSBjb21wdXRlZCgoKSA9PiAocHJvcHMudmVydGljYWwgPyAnaGVpZ2h0JyA6ICd3aWR0aCcpKVxuICBjb25zdCB0aGlja25lc3NQcm9wID0gY29tcHV0ZWQoKCkgPT4gKHByb3BzLnZlcnRpY2FsID8gJ3dpZHRoJyA6ICdoZWlnaHQnKSlcbiAgY29uc3Qgb3JpZW50YXRpb24gPSBjb21wdXRlZCgoKSA9PlxuICAgIHByb3BzLnZlcnRpY2FsID8gJ3ZlcnRpY2FsJyA6ICdob3Jpem9udGFsJ1xuICApXG5cbiAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICgpID0+XG4gICAgICBgcS1zbGlkZXIgcS1zbGlkZXIke2F4aXMudmFsdWV9IHEtc2xpZGVyLS0ke2FjdGl2ZS52YWx1ZSA/ICcnIDogJ2luJ31hY3RpdmUgaW5saW5lIG5vLXdyYXAgYCArXG4gICAgICAocHJvcHMudmVydGljYWwgPyAncm93JyA6ICdjb2x1bW4nKSArXG4gICAgICAocHJvcHMuZGlzYWJsZVxuICAgICAgICA/ICcgZGlzYWJsZWQnXG4gICAgICAgIDogJyBxLXNsaWRlci0tZW5hYmxlZCcgK1xuICAgICAgICAgIChlZGl0YWJsZS52YWx1ZSA/ICcgcS1zbGlkZXItLWVkaXRhYmxlJyA6ICcnKSkgK1xuICAgICAgKGZvY3VzLnZhbHVlID09PSAnYm90aCcgPyAnIHEtc2xpZGVyLS1mb2N1cycgOiAnJykgK1xuICAgICAgKHByb3BzLmxhYmVsIHx8IHByb3BzLmxhYmVsQWx3YXlzID8gJyBxLXNsaWRlci0tbGFiZWwnIDogJycpICtcbiAgICAgIChwcm9wcy5sYWJlbEFsd2F5cyA/ICcgcS1zbGlkZXItLWxhYmVsLWFsd2F5cycgOiAnJykgK1xuICAgICAgKGlzRGFyaygpID8gJyBxLXNsaWRlci0tZGFyaycgOiAnJykgK1xuICAgICAgKHByb3BzLmRlbnNlID8gJyBxLXNsaWRlci0tZGVuc2UgcS1zbGlkZXItLWRlbnNlJyArIGF4aXMudmFsdWUgOiAnJylcbiAgKVxuXG4gIGZ1bmN0aW9uIGdldFBvc2l0aW9uQ2xhc3MobmFtZSkge1xuICAgIGNvbnN0IGNscyA9ICdxLXNsaWRlcl9fJyArIG5hbWVcbiAgICByZXR1cm4gYCR7Y2xzfSAke2Nsc30ke2F4aXMudmFsdWV9ICR7Y2xzfSR7YXhpcy52YWx1ZX0ke2xhYmVsU2lkZS52YWx1ZX1gXG4gIH1cbiAgZnVuY3Rpb24gZ2V0QXhpc0NsYXNzKG5hbWUpIHtcbiAgICBjb25zdCBjbHMgPSAncS1zbGlkZXJfXycgKyBuYW1lXG4gICAgcmV0dXJuIGAke2Nsc30gJHtjbHN9JHtheGlzLnZhbHVlfWBcbiAgfVxuXG4gIGNvbnN0IHNlbGVjdGlvbkJhckNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IGNvbG9yID0gcHJvcHMuc2VsZWN0aW9uQ29sb3IgfHwgcHJvcHMuY29sb3JcbiAgICByZXR1cm4gKFxuICAgICAgJ3Etc2xpZGVyX19zZWxlY3Rpb24gYWJzb2x1dGUnICtcbiAgICAgIChjb2xvciAhPT0gdm9pZCAwID8gYCB0ZXh0LSR7Y29sb3J9YCA6ICcnKVxuICAgIClcbiAgfSlcbiAgY29uc3QgbWFya2VyQ2xhc3MgPSBjb21wdXRlZChcbiAgICAoKSA9PiBnZXRBeGlzQ2xhc3MoJ21hcmtlcnMnKSArICcgYWJzb2x1dGUgb3ZlcmZsb3ctaGlkZGVuJ1xuICApXG4gIGNvbnN0IHRyYWNrQ29udGFpbmVyQ2xhc3MgPSBjb21wdXRlZCgoKSA9PiBnZXRBeGlzQ2xhc3MoJ3RyYWNrLWNvbnRhaW5lcicpKVxuICBjb25zdCBwaW5DbGFzcyA9IGNvbXB1dGVkKCgpID0+IGdldFBvc2l0aW9uQ2xhc3MoJ3BpbicpKVxuICBjb25zdCBsYWJlbENsYXNzID0gY29tcHV0ZWQoKCkgPT4gZ2V0UG9zaXRpb25DbGFzcygnbGFiZWwnKSlcbiAgY29uc3QgdGV4dENvbnRhaW5lckNsYXNzID0gY29tcHV0ZWQoKCkgPT4gZ2V0UG9zaXRpb25DbGFzcygndGV4dC1jb250YWluZXInKSlcbiAgY29uc3QgbWFya2VyTGFiZWxzQ29udGFpbmVyQ2xhc3MgPSBjb21wdXRlZChcbiAgICAoKSA9PlxuICAgICAgZ2V0UG9zaXRpb25DbGFzcygnbWFya2VyLWxhYmVscy1jb250YWluZXInKSArXG4gICAgICAocHJvcHMubWFya2VyTGFiZWxzQ2xhc3MgIT09IHZvaWQgMCA/IGAgJHtwcm9wcy5tYXJrZXJMYWJlbHNDbGFzc31gIDogJycpXG4gIClcblxuICBjb25zdCB0cmFja0NsYXNzID0gY29tcHV0ZWQoXG4gICAgKCkgPT5cbiAgICAgICdxLXNsaWRlcl9fdHJhY2sgcmVsYXRpdmUtcG9zaXRpb24gbm8tb3V0bGluZScgK1xuICAgICAgKHByb3BzLnRyYWNrQ29sb3IgIT09IHZvaWQgMCA/IGAgYmctJHtwcm9wcy50cmFja0NvbG9yfWAgOiAnJylcbiAgKVxuICBjb25zdCB0cmFja1N0eWxlID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IGFjYyA9IHsgW3RoaWNrbmVzc1Byb3AudmFsdWVdOiBwcm9wcy50cmFja1NpemUgfVxuICAgIGlmIChwcm9wcy50cmFja0ltZyAhPT0gdm9pZCAwKSB7XG4gICAgICBhY2MuYmFja2dyb3VuZEltYWdlID0gYHVybCgke3Byb3BzLnRyYWNrSW1nfSkgIWltcG9ydGFudGBcbiAgICB9XG4gICAgcmV0dXJuIGFjY1xuICB9KVxuXG4gIGNvbnN0IGlubmVyQmFyQ2xhc3MgPSBjb21wdXRlZChcbiAgICAoKSA9PlxuICAgICAgJ3Etc2xpZGVyX19pbm5lciBhYnNvbHV0ZScgK1xuICAgICAgKHByb3BzLmlubmVyVHJhY2tDb2xvciAhPT0gdm9pZCAwID8gYCBiZy0ke3Byb3BzLmlubmVyVHJhY2tDb2xvcn1gIDogJycpXG4gIClcbiAgY29uc3QgaW5uZXJCYXJTdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBjb25zdCBpbm5lckRpZmYgPSBpbm5lck1heFJhdGlvLnZhbHVlIC0gaW5uZXJNaW5SYXRpby52YWx1ZVxuICAgIGNvbnN0IGFjYyA9IHtcbiAgICAgIFtwb3NpdGlvblByb3AudmFsdWVdOiBgJHsxMDAgKiBpbm5lck1pblJhdGlvLnZhbHVlfSVgLFxuICAgICAgW3NpemVQcm9wLnZhbHVlXTogaW5uZXJEaWZmID09PSAwID8gJzJweCcgOiBgJHsxMDAgKiBpbm5lckRpZmZ9JWBcbiAgICB9XG4gICAgaWYgKHByb3BzLmlubmVyVHJhY2tJbWcgIT09IHZvaWQgMCkge1xuICAgICAgYWNjLmJhY2tncm91bmRJbWFnZSA9IGB1cmwoJHtwcm9wcy5pbm5lclRyYWNrSW1nfSkgIWltcG9ydGFudGBcbiAgICB9XG4gICAgcmV0dXJuIGFjY1xuICB9KVxuXG4gIGZ1bmN0aW9uIGNvbnZlcnRSYXRpb1RvTW9kZWwocmF0aW8pIHtcbiAgICBjb25zdCB7IG1pbiwgbWF4LCBzdGVwIH0gPSBwcm9wc1xuICAgIGxldCBtb2RlbCA9IG1pbiArIHJhdGlvICogKG1heCAtIG1pbilcblxuICAgIGlmIChzdGVwID4gMCkge1xuICAgICAgY29uc3QgbW9kdWxvID0gKG1vZGVsIC0gaW5uZXJNaW4udmFsdWUpICUgc3RlcFxuICAgICAgbW9kZWwgKz1cbiAgICAgICAgKE1hdGguYWJzKG1vZHVsbykgPj0gc3RlcCAvIDIgPyAobW9kdWxvIDwgMCA/IC0xIDogMSkgKiBzdGVwIDogMCkgLVxuICAgICAgICBtb2R1bG9cbiAgICB9XG5cbiAgICBtb2RlbCA9IHJvdW5kVmFsdWVGbi52YWx1ZShtb2RlbClcblxuICAgIHJldHVybiBiZXR3ZWVuKG1vZGVsLCBpbm5lck1pbi52YWx1ZSwgaW5uZXJNYXgudmFsdWUpXG4gIH1cblxuICBmdW5jdGlvbiBjb252ZXJ0TW9kZWxUb1JhdGlvKG1vZGVsKSB7XG4gICAgcmV0dXJuIHRyYWNrTGVuLnZhbHVlID09PSAwID8gMCA6IChtb2RlbCAtIHByb3BzLm1pbikgLyB0cmFja0xlbi52YWx1ZVxuICB9XG5cbiAgZnVuY3Rpb24gZ2V0RHJhZ2dpbmdSYXRpbyhldnQsIGRyYWdnaW5nSW5mbykge1xuICAgIGNvbnN0IHBvcyA9IHBvc2l0aW9uKGV2dCksXG4gICAgICB2YWwgPSBwcm9wcy52ZXJ0aWNhbFxuICAgICAgICA/IGJldHdlZW4oKHBvcy50b3AgLSBkcmFnZ2luZ0luZm8udG9wKSAvIGRyYWdnaW5nSW5mby5oZWlnaHQsIDAsIDEpXG4gICAgICAgIDogYmV0d2VlbigocG9zLmxlZnQgLSBkcmFnZ2luZ0luZm8ubGVmdCkgLyBkcmFnZ2luZ0luZm8ud2lkdGgsIDAsIDEpXG5cbiAgICByZXR1cm4gYmV0d2VlbihcbiAgICAgIGlzUmV2ZXJzZWQudmFsdWUgPyAxIC0gdmFsIDogdmFsLFxuICAgICAgaW5uZXJNaW5SYXRpby52YWx1ZSxcbiAgICAgIGlubmVyTWF4UmF0aW8udmFsdWVcbiAgICApXG4gIH1cblxuICBjb25zdCBtYXJrZXJTdGVwID0gY29tcHV0ZWQoKCkgPT5cbiAgICBpc051bWJlcihwcm9wcy5tYXJrZXJzKSAmJiBwcm9wcy5tYXJrZXJzID4gMCA/IHByb3BzLm1hcmtlcnMgOiBrZXlTdGVwLnZhbHVlXG4gIClcblxuICBjb25zdCBtYXJrZXJUaWNrcyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICBjb25zdCBhY2MgPSBbXVxuICAgIGNvbnN0IHN0ZXAgPSBtYXJrZXJTdGVwLnZhbHVlXG4gICAgY29uc3QgbWF4ID0gcHJvcHMubWF4XG5cbiAgICAvLyBhY2N1bXVsYXRpbmcgZmxvYXRzIGRyaWZ0cyAoMC4xICsgMC4xICsgMC4xID0gMC4zMDAwMDAwMDAwMDAwMDAwNCksXG4gICAgLy8gc28gZWFjaCB0aWNrIGlzIGNvbXB1dGVkIGZyb20gdGhlIHN0YXJ0IGFuZCByb3VuZGVkIGJhY2sgdG8gaXRzXG4gICAgLy8gb3BlcmFuZHMnIHByZWNpc2lvbjsgdGhlIHJhdyBzdW0gc3RheXMgdGhlIGZhbGxiYWNrIHNvIGFuIGV4b3RpY1xuICAgIC8vIHN0ZXAgKGJlbG93IDFlLTEwMCwgbW9yZSBkZWNpbWFscyB0aGFuIHRvRml4ZWQoKSBrZWVwcykgY2Fubm90XG4gICAgLy8gc3RhbGwgdGhlIGxvb3BcbiAgICBjb25zdCBkZWNpbWFscyA9IE1hdGgubWF4KFxuICAgICAgZ2V0RGVjaW1hbHNDb3VudChzdGVwKSxcbiAgICAgIGdldERlY2ltYWxzQ291bnQocHJvcHMubWluKVxuICAgIClcblxuICAgIGxldCBpbmRleCA9IDBcbiAgICBsZXQgdmFsdWUgPSBwcm9wcy5taW5cbiAgICBkbyB7XG4gICAgICBhY2MucHVzaCh2YWx1ZSlcbiAgICAgIGluZGV4KytcbiAgICAgIGNvbnN0IHRpY2sgPSBOdW1iZXIucGFyc2VGbG9hdChcbiAgICAgICAgKHByb3BzLm1pbiArIGluZGV4ICogc3RlcCkudG9GaXhlZChkZWNpbWFscylcbiAgICAgIClcbiAgICAgIHZhbHVlID0gdGljayA+IHZhbHVlID8gdGljayA6IHByb3BzLm1pbiArIGluZGV4ICogc3RlcFxuICAgIH0gd2hpbGUgKHZhbHVlIDwgbWF4KVxuXG4gICAgYWNjLnB1c2gobWF4KVxuICAgIHJldHVybiBhY2NcbiAgfSlcblxuICBjb25zdCBtYXJrZXJMYWJlbENsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGNvbnN0IHByZWZpeCA9IGAgJHttYXJrZXJQcmVmaXhDbGFzc30ke2F4aXMudmFsdWV9LWBcbiAgICByZXR1cm4gKFxuICAgICAgbWFya2VyUHJlZml4Q2xhc3MgK1xuICAgICAgYCR7cHJlZml4fSR7cHJvcHMuc3dpdGNoTWFya2VyTGFiZWxzU2lkZSA/ICdzd2l0Y2hlZCcgOiAnc3RhbmRhcmQnfWAgK1xuICAgICAgYCR7cHJlZml4fSR7aXNSZXZlcnNlZC52YWx1ZSA/ICdydGwnIDogJ2x0cid9YFxuICAgIClcbiAgfSlcblxuICBjb25zdCBtYXJrZXJMYWJlbHNMaXN0ID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGlmIChwcm9wcy5tYXJrZXJMYWJlbHMgPT09IGZhbHNlKSByZXR1cm4gbnVsbFxuXG4gICAgcmV0dXJuIGdldE1hcmtlckxpc3QocHJvcHMubWFya2VyTGFiZWxzKS5tYXAoKGVudHJ5LCBpbmRleCkgPT4gKHtcbiAgICAgIGluZGV4LFxuICAgICAgdmFsdWU6IGVudHJ5LnZhbHVlLFxuICAgICAgbGFiZWw6IGVudHJ5LmxhYmVsIHx8IGVudHJ5LnZhbHVlLFxuICAgICAgY2xhc3NlczpcbiAgICAgICAgbWFya2VyTGFiZWxDbGFzcy52YWx1ZSArXG4gICAgICAgIChlbnRyeS5jbGFzc2VzICE9PSB2b2lkIDAgPyAnICcgKyBlbnRyeS5jbGFzc2VzIDogJycpLFxuICAgICAgc3R5bGU6IHtcbiAgICAgICAgLi4uZ2V0TWFya2VyTGFiZWxTdHlsZShlbnRyeS52YWx1ZSksXG4gICAgICAgIC4uLmVudHJ5LnN0eWxlXG4gICAgICB9XG4gICAgfSkpXG4gIH0pXG5cbiAgY29uc3QgbWFya2VyU2NvcGUgPSBjb21wdXRlZCgoKSA9PiAoe1xuICAgIG1hcmtlckxpc3Q6IG1hcmtlckxhYmVsc0xpc3QudmFsdWUsXG4gICAgbWFya2VyTWFwOiBtYXJrZXJMYWJlbHNNYXAudmFsdWUsXG4gICAgY2xhc3NlczogbWFya2VyTGFiZWxDbGFzcy52YWx1ZSwgLy8gVE9ETyB0cyBkZWZpbml0aW9uXG4gICAgZ2V0U3R5bGU6IGdldE1hcmtlckxhYmVsU3R5bGVcbiAgfSkpXG5cbiAgY29uc3QgbWFya2VyU3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgY29uc3Qgc2l6ZSA9XG4gICAgICBpbm5lckJhckxlbi52YWx1ZSA9PT0gMFxuICAgICAgICA/ICcycHgnXG4gICAgICAgIDogKDEwMCAqIG1hcmtlclN0ZXAudmFsdWUpIC8gaW5uZXJCYXJMZW4udmFsdWVcblxuICAgIHJldHVybiB7XG4gICAgICAuLi5pbm5lckJhclN0eWxlLnZhbHVlLFxuICAgICAgYmFja2dyb3VuZFNpemU6IHByb3BzLnZlcnRpY2FsID8gYDJweCAke3NpemV9JWAgOiBgJHtzaXplfSUgMnB4YFxuICAgIH1cbiAgfSlcblxuICBmdW5jdGlvbiBtYXJrZXJWYWx1ZUluUmFuZ2UoeyB2YWx1ZSB9KSB7XG4gICAgcmV0dXJuIHZhbHVlID49IHByb3BzLm1pbiAmJiB2YWx1ZSA8PSBwcm9wcy5tYXhcbiAgfVxuXG4gIGZ1bmN0aW9uIGdldE1hcmtlckxpc3QoZGVmKSB7XG4gICAgaWYgKGRlZiA9PT0gZmFsc2UpIHJldHVybiBudWxsXG5cbiAgICBpZiAoZGVmID09PSB0cnVlKSB7XG4gICAgICByZXR1cm4gbWFya2VyVGlja3MudmFsdWUubWFwKGRlZmF1bHRNYXJrZXJDb252ZXJ0Rm4pXG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBkZWYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHJldHVybiBtYXJrZXJUaWNrcy52YWx1ZS5tYXAodmFsdWUgPT4ge1xuICAgICAgICBjb25zdCBpdGVtID0gZGVmKHZhbHVlKVxuICAgICAgICByZXR1cm4gaXNPYmplY3QoaXRlbSkgPyB7IC4uLml0ZW0sIHZhbHVlIH0gOiB7IHZhbHVlLCBsYWJlbDogaXRlbSB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIGlmIChBcnJheS5pc0FycmF5KGRlZikpIHtcbiAgICAgIHJldHVybiBkZWZcbiAgICAgICAgLm1hcChpdGVtID0+IChpc09iamVjdChpdGVtKSA/IGl0ZW0gOiB7IHZhbHVlOiBpdGVtIH0pKVxuICAgICAgICAuZmlsdGVyKG1hcmtlclZhbHVlSW5SYW5nZSlcbiAgICB9XG5cbiAgICByZXR1cm4gT2JqZWN0LmtleXMoZGVmKVxuICAgICAgLm1hcChrZXkgPT4ge1xuICAgICAgICBjb25zdCBpdGVtID0gZGVmW2tleV1cbiAgICAgICAgY29uc3QgdmFsdWUgPSBOdW1iZXIoa2V5KVxuICAgICAgICByZXR1cm4gaXNPYmplY3QoaXRlbSkgPyB7IC4uLml0ZW0sIHZhbHVlIH0gOiB7IHZhbHVlLCBsYWJlbDogaXRlbSB9XG4gICAgICB9KVxuICAgICAgLmZpbHRlcihtYXJrZXJWYWx1ZUluUmFuZ2UpXG4gIH1cblxuICBmdW5jdGlvbiBnZXRNYXJrZXJMYWJlbFN0eWxlKHZhbCkge1xuICAgIHJldHVybiB7XG4gICAgICBbcG9zaXRpb25Qcm9wLnZhbHVlXTogYCR7KDEwMCAqICh2YWwgLSBwcm9wcy5taW4pKSAvIHRyYWNrTGVuLnZhbHVlfSVgXG4gICAgfVxuICB9XG5cbiAgY29uc3QgbWFya2VyTGFiZWxzTWFwID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgIGlmIChwcm9wcy5tYXJrZXJMYWJlbHMgPT09IGZhbHNlKSByZXR1cm4gbnVsbFxuXG4gICAgY29uc3QgYWNjID0ge31cbiAgICBtYXJrZXJMYWJlbHNMaXN0LnZhbHVlLmZvckVhY2goZW50cnkgPT4ge1xuICAgICAgYWNjW2VudHJ5LnZhbHVlXSA9IGVudHJ5XG4gICAgfSlcbiAgICByZXR1cm4gYWNjXG4gIH0pXG5cbiAgZnVuY3Rpb24gZ2V0TWFya2VyTGFiZWxzQ29udGVudCgpIHtcbiAgICBpZiAoc2xvdHNbJ21hcmtlci1sYWJlbC1ncm91cCddICE9PSB2b2lkIDApIHtcbiAgICAgIHJldHVybiBzbG90c1snbWFya2VyLWxhYmVsLWdyb3VwJ10obWFya2VyU2NvcGUudmFsdWUpXG4gICAgfVxuXG4gICAgY29uc3QgZm4gPSBzbG90c1snbWFya2VyLWxhYmVsJ10gfHwgZGVmYXVsdE1hcmtlckxhYmVsUmVuZGVyRm5cbiAgICByZXR1cm4gbWFya2VyTGFiZWxzTGlzdC52YWx1ZS5tYXAobWFya2VyID0+XG4gICAgICBmbih7XG4gICAgICAgIG1hcmtlcixcbiAgICAgICAgLi4ubWFya2VyU2NvcGUudmFsdWVcbiAgICAgIH0pXG4gICAgKVxuICB9XG5cbiAgY29uc3QgcGFuRGlyZWN0aXZlID0gY29tcHV0ZWQoKCkgPT4gW1xuICAgIFtcbiAgICAgIFRvdWNoUGFuLFxuICAgICAgLy8gVG91Y2hQYW4gb25seSBhY3F1aXJlcyBnZXN0dXJlcyB3aGlsZSBpdHMgdmFsdWUgaXMgYSBmdW5jdGlvbjtcbiAgICAgIC8vIGRldGFjaGluZyB0aGUgZGlyZWN0aXZlIGluc3RlYWQgd291bGQgcmUtY3JlYXRlIHRoZSB0cmFjayBhbmQgaXRzXG4gICAgICAvLyB0aHVtYnMgb24gZXZlcnkgZGlzYWJsZS9yZWFkb25seSB0b2dnbGVcbiAgICAgIGVkaXRhYmxlLnZhbHVlID8gb25QYW4gOiB2b2lkIDAsXG4gICAgICB2b2lkIDAsXG4gICAgICB7XG4gICAgICAgIFtvcmllbnRhdGlvbi52YWx1ZV06IHRydWUsXG4gICAgICAgIHByZXZlbnQ6IHRydWUsXG4gICAgICAgIHN0b3A6IHRydWUsXG4gICAgICAgIG1vdXNlOiB0cnVlLFxuICAgICAgICBtb3VzZUFsbERpcjogdHJ1ZVxuICAgICAgfVxuICAgIF1cbiAgXSlcblxuICBmdW5jdGlvbiBvblBhbihldmVudCkge1xuICAgIGlmIChldmVudC5pc0ZpbmFsKSB7XG4gICAgICBpZiAoZHJhZ2dpbmcudmFsdWUgIT09IHZvaWQgMCkge1xuICAgICAgICB1cGRhdGVQb3NpdGlvbihldmVudC5ldnQpXG4gICAgICAgIC8vIG9ubHkgaWYgdG91Y2gsIGJlY2F1c2Ugd2UgYWxzbyBoYXZlIG1vdXNlZG93bi91cDpcbiAgICAgICAgaWYgKGV2ZW50LnRvdWNoKSB1cGRhdGVWYWx1ZSh0cnVlKVxuICAgICAgICBkcmFnZ2luZy52YWx1ZSA9IHZvaWQgMFxuICAgICAgICBlbWl0KCdwYW4nLCAnZW5kJylcbiAgICAgIH1cbiAgICAgIGFjdGl2ZS52YWx1ZSA9IGZhbHNlXG4gICAgICBmb2N1cy52YWx1ZSA9IGZhbHNlXG4gICAgfSBlbHNlIGlmIChldmVudC5pc0ZpcnN0KSB7XG4gICAgICBkcmFnZ2luZy52YWx1ZSA9IGdldERyYWdnaW5nKGV2ZW50LmV2dClcbiAgICAgIHVwZGF0ZVBvc2l0aW9uKGV2ZW50LmV2dClcbiAgICAgIHVwZGF0ZVZhbHVlKClcbiAgICAgIGFjdGl2ZS52YWx1ZSA9IHRydWVcbiAgICAgIGVtaXQoJ3BhbicsICdzdGFydCcpXG4gICAgfSBlbHNlIHtcbiAgICAgIHVwZGF0ZVBvc2l0aW9uKGV2ZW50LmV2dClcbiAgICAgIHVwZGF0ZVZhbHVlKClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBvbkJsdXIoKSB7XG4gICAgZm9jdXMudmFsdWUgPSBmYWxzZVxuICB9XG5cbiAgZnVuY3Rpb24gb25BY3RpdmF0ZShldnQpIHtcbiAgICB1cGRhdGVQb3NpdGlvbihldnQsIGdldERyYWdnaW5nKGV2dCkpXG4gICAgdXBkYXRlVmFsdWUoKVxuXG4gICAgcHJldmVudEZvY3VzLnZhbHVlID0gdHJ1ZVxuICAgIGFjdGl2ZS52YWx1ZSA9IHRydWVcblxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNldXAnLCBvbkRlYWN0aXZhdGUsIHRydWUpXG4gIH1cblxuICBmdW5jdGlvbiBvbkRlYWN0aXZhdGUoKSB7XG4gICAgcHJldmVudEZvY3VzLnZhbHVlID0gZmFsc2VcbiAgICBhY3RpdmUudmFsdWUgPSBmYWxzZVxuXG4gICAgdXBkYXRlVmFsdWUodHJ1ZSlcbiAgICBvbkJsdXIoKVxuXG4gICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsIG9uRGVhY3RpdmF0ZSwgdHJ1ZSlcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uQ2xpY2soZXZ0KSB7XG4gICAgdXBkYXRlUG9zaXRpb24oZXZ0LCBnZXREcmFnZ2luZyhldnQpKVxuICAgIHVwZGF0ZVZhbHVlKHRydWUpXG5cbiAgICAvLyBlbmQgd2l0aG91dCBhIGZvY3VzIHJpbmcsIGxpa2Ugb25EZWFjdGl2YXRlOiBRUmFuZ2Unc1xuICAgIC8vIHVwZGF0ZVBvc2l0aW9uIG1hcmtzIHRoZSBtb3ZlZCB0aHVtYiBhcyBmb2N1c2VkLCBhbmQgb24gdG91Y2hcbiAgICAvLyBwbGF0Zm9ybXMgbm8gYmx1ciBldmVyIGFycml2ZXMgdG8gY2xlYXIgdGhhdCBtYXJrIChhIHRhcCBmb2N1c2VzXG4gICAgLy8gbm90aGluZywgc28gc2Nyb2xsaW5nIG9yIHRhcHBpbmcgYXdheSBsZWF2ZXMgdGhlIHJpbmcgb24gZm9yZXZlcilcbiAgICBvbkJsdXIoKVxuICB9XG5cbiAgZnVuY3Rpb24gb25LZXl1cChldnQpIHtcbiAgICBpZiAoa2V5Q29kZXMuaW5jbHVkZXMoZXZ0LmtleUNvZGUpKSB7XG4gICAgICB1cGRhdGVWYWx1ZSh0cnVlKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldFRleHRDb250YWluZXJTdHlsZShyYXRpbykge1xuICAgIGlmIChwcm9wcy52ZXJ0aWNhbCkgcmV0dXJuIG51bGxcblxuICAgIGNvbnN0IHAgPSAkcS5sYW5nLnJ0bCAhPT0gcHJvcHMucmV2ZXJzZSA/IDEgLSByYXRpbyA6IHJhdGlvXG4gICAgcmV0dXJuIHtcbiAgICAgIHRyYW5zZm9ybTogYHRyYW5zbGF0ZVgoY2FsYygkezIgKiBwIC0gMX0gKiAke3Byb3BzLnRodW1iU2l6ZX0gLyAyICsgJHs1MCAtIDEwMCAqIHB9JSkpYFxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldFRodW1iUmVuZGVyRm4odGh1bWIpIHtcbiAgICBjb25zdCBmb2N1c0NsYXNzID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgICFwcmV2ZW50Rm9jdXMudmFsdWUgJiZcbiAgICAgIChmb2N1cy52YWx1ZSA9PT0gdGh1bWIuZm9jdXNWYWx1ZSB8fCBmb2N1cy52YWx1ZSA9PT0gJ2JvdGgnKVxuICAgICAgICA/ICcgcS1zbGlkZXItLWZvY3VzJ1xuICAgICAgICA6ICcnXG4gICAgKVxuXG4gICAgY29uc3QgdGh1bWJDbGFzc2VzID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PlxuICAgICAgICBgcS1zbGlkZXJfX3RodW1iIHEtc2xpZGVyX190aHVtYiR7YXhpcy52YWx1ZX0gcS1zbGlkZXJfX3RodW1iJHtheGlzLnZhbHVlfS0ke2lzUmV2ZXJzZWQudmFsdWUgPyAncnRsJyA6ICdsdHInfSBhYnNvbHV0ZSBub24tc2VsZWN0YWJsZWAgK1xuICAgICAgICBmb2N1c0NsYXNzLnZhbHVlICtcbiAgICAgICAgKHRodW1iLnRodW1iQ29sb3IudmFsdWUgIT09IHZvaWQgMFxuICAgICAgICAgID8gYCB0ZXh0LSR7dGh1bWIudGh1bWJDb2xvci52YWx1ZX1gXG4gICAgICAgICAgOiAnJylcbiAgICApXG5cbiAgICBjb25zdCBzdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICB3aWR0aDogcHJvcHMudGh1bWJTaXplLFxuICAgICAgaGVpZ2h0OiBwcm9wcy50aHVtYlNpemUsXG4gICAgICBbcG9zaXRpb25Qcm9wLnZhbHVlXTogYCR7MTAwICogdGh1bWIucmF0aW8udmFsdWV9JWAsXG4gICAgICB6SW5kZXg6IGZvY3VzLnZhbHVlID09PSB0aHVtYi5mb2N1c1ZhbHVlID8gMiA6IHZvaWQgMFxuICAgIH0pKVxuXG4gICAgY29uc3QgcGluQ29sb3IgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgdGh1bWIubGFiZWxDb2xvci52YWx1ZSAhPT0gdm9pZCAwID8gYCB0ZXh0LSR7dGh1bWIubGFiZWxDb2xvci52YWx1ZX1gIDogJydcbiAgICApXG5cbiAgICBjb25zdCB0ZXh0Q29udGFpbmVyU3R5bGUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgZ2V0VGV4dENvbnRhaW5lclN0eWxlKHRodW1iLnJhdGlvLnZhbHVlKVxuICAgIClcblxuICAgIGNvbnN0IHRleHRDbGFzcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3Etc2xpZGVyX190ZXh0JyArXG4gICAgICAgICh0aHVtYi5sYWJlbFRleHRDb2xvci52YWx1ZSAhPT0gdm9pZCAwXG4gICAgICAgICAgPyBgIHRleHQtJHt0aHVtYi5sYWJlbFRleHRDb2xvci52YWx1ZX1gXG4gICAgICAgICAgOiAnJylcbiAgICApXG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY29uc3QgdGh1bWJDb250ZW50ID0gW1xuICAgICAgICBoKFxuICAgICAgICAgICdzdmcnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGNsYXNzOiAncS1zbGlkZXJfX3RodW1iLXNoYXBlIGFic29sdXRlLWZ1bGwnLFxuICAgICAgICAgICAgdmlld0JveDogJzAgMCAyMCAyMCcsXG4gICAgICAgICAgICAnYXJpYS1oaWRkZW4nOiAndHJ1ZSdcbiAgICAgICAgICB9LFxuICAgICAgICAgIFtoKCdwYXRoJywgeyBkOiBwcm9wcy50aHVtYlBhdGggfSldXG4gICAgICAgICksXG5cbiAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3Etc2xpZGVyX19mb2N1cy1yaW5nIGZpdCcgfSlcbiAgICAgIF1cblxuICAgICAgaWYgKHByb3BzLmxhYmVsIHx8IHByb3BzLmxhYmVsQWx3YXlzKSB7XG4gICAgICAgIHRodW1iQ29udGVudC5wdXNoKFxuICAgICAgICAgIGgoXG4gICAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgY2xhc3M6XG4gICAgICAgICAgICAgICAgcGluQ2xhc3MudmFsdWUgK1xuICAgICAgICAgICAgICAgICcgYWJzb2x1dGUgZml0IG5vLXBvaW50ZXItZXZlbnRzJyArXG4gICAgICAgICAgICAgICAgcGluQ29sb3IudmFsdWVcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBbXG4gICAgICAgICAgICAgIGgoXG4gICAgICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgY2xhc3M6IGxhYmVsQ2xhc3MudmFsdWUsXG4gICAgICAgICAgICAgICAgICBzdHlsZTogeyBtaW5XaWR0aDogcHJvcHMudGh1bWJTaXplIH1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIFtcbiAgICAgICAgICAgICAgICAgIGgoXG4gICAgICAgICAgICAgICAgICAgICdkaXYnLFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3M6IHRleHRDb250YWluZXJDbGFzcy52YWx1ZSxcbiAgICAgICAgICAgICAgICAgICAgICBzdHlsZTogdGV4dENvbnRhaW5lclN0eWxlLnZhbHVlXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIFtoKCdzcGFuJywgeyBjbGFzczogdGV4dENsYXNzLnZhbHVlIH0sIHRodW1iLmxhYmVsLnZhbHVlKV1cbiAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgIF1cbiAgICAgICAgICApXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgaWYgKFxuICAgICAgICB0aHVtYi5pbmplY3RGb3JtSW5wdXQgIT09IGZhbHNlICYmXG4gICAgICAgIHByb3BzLm5hbWUgIT09IHZvaWQgMCAmJlxuICAgICAgICAhcHJvcHMuZGlzYWJsZVxuICAgICAgKSB7XG4gICAgICAgIGluamVjdEZvcm1JbnB1dCh0aHVtYkNvbnRlbnQsICdwdXNoJylcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGgoXG4gICAgICAgICdkaXYnLFxuICAgICAgICB7XG4gICAgICAgICAgY2xhc3M6IHRodW1iQ2xhc3Nlcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogc3R5bGUudmFsdWUsXG4gICAgICAgICAgLi4udGh1bWIuZ2V0Tm9kZURhdGEoKVxuICAgICAgICB9LFxuICAgICAgICB0aHVtYkNvbnRlbnRcbiAgICAgIClcbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBnZXRDb250ZW50KFxuICAgIHNlbGVjdGlvbkJhclN0eWxlLFxuICAgIHRyYWNrQ29udGFpbmVyVGFiaW5kZXgsXG4gICAgdHJhY2tDb250YWluZXJFdmVudHMsXG4gICAgaW5qZWN0VGh1bWJcbiAgKSB7XG4gICAgY29uc3QgdHJhY2tDb250ZW50ID0gW11cblxuICAgIGlmIChwcm9wcy5pbm5lclRyYWNrQ29sb3IgIT09ICd0cmFuc3BhcmVudCcpIHtcbiAgICAgIHRyYWNrQ29udGVudC5wdXNoKFxuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAga2V5OiAnaW5uZXInLFxuICAgICAgICAgIGNsYXNzOiBpbm5lckJhckNsYXNzLnZhbHVlLFxuICAgICAgICAgIHN0eWxlOiBpbm5lckJhclN0eWxlLnZhbHVlXG4gICAgICAgIH0pXG4gICAgICApXG4gICAgfVxuXG4gICAgaWYgKHByb3BzLnNlbGVjdGlvbkNvbG9yICE9PSAndHJhbnNwYXJlbnQnKSB7XG4gICAgICB0cmFja0NvbnRlbnQucHVzaChcbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGtleTogJ3NlbGVjdGlvbicsXG4gICAgICAgICAgY2xhc3M6IHNlbGVjdGlvbkJhckNsYXNzLnZhbHVlLFxuICAgICAgICAgIHN0eWxlOiBzZWxlY3Rpb25CYXJTdHlsZS52YWx1ZVxuICAgICAgICB9KVxuICAgICAgKVxuICAgIH1cblxuICAgIGlmIChwcm9wcy5tYXJrZXJzICE9PSBmYWxzZSkge1xuICAgICAgdHJhY2tDb250ZW50LnB1c2goXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBrZXk6ICdtYXJrZXInLFxuICAgICAgICAgIGNsYXNzOiBtYXJrZXJDbGFzcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogbWFya2VyU3R5bGUudmFsdWVcbiAgICAgICAgfSlcbiAgICAgIClcbiAgICB9XG5cbiAgICBpbmplY3RUaHVtYih0cmFja0NvbnRlbnQpXG5cbiAgICBjb25zdCBjb250ZW50ID0gW1xuICAgICAgd2l0aERpcmVjdGl2ZXMoXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAge1xuICAgICAgICAgICAga2V5OiAndHJhY2tDJyxcbiAgICAgICAgICAgIGNsYXNzOiB0cmFja0NvbnRhaW5lckNsYXNzLnZhbHVlLFxuICAgICAgICAgICAgdGFiaW5kZXg6IHRyYWNrQ29udGFpbmVyVGFiaW5kZXgudmFsdWUsXG4gICAgICAgICAgICAuLi50cmFja0NvbnRhaW5lckV2ZW50cy52YWx1ZVxuICAgICAgICAgIH0sXG4gICAgICAgICAgW1xuICAgICAgICAgICAgaChcbiAgICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBjbGFzczogdHJhY2tDbGFzcy52YWx1ZSxcbiAgICAgICAgICAgICAgICBzdHlsZTogdHJhY2tTdHlsZS52YWx1ZVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICB0cmFja0NvbnRlbnRcbiAgICAgICAgICAgIClcbiAgICAgICAgICBdXG4gICAgICAgICksXG4gICAgICAgIHBhbkRpcmVjdGl2ZS52YWx1ZVxuICAgICAgKVxuICAgIF1cblxuICAgIGlmIChwcm9wcy5tYXJrZXJMYWJlbHMgIT09IGZhbHNlKSB7XG4gICAgICBjb25zdCBhY3Rpb24gPSBwcm9wcy5zd2l0Y2hNYXJrZXJMYWJlbHNTaWRlID8gJ3Vuc2hpZnQnIDogJ3B1c2gnXG5cbiAgICAgIGNvbnRlbnRbYWN0aW9uXShcbiAgICAgICAgaChcbiAgICAgICAgICAnZGl2JyxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBrZXk6ICdtYXJrZXJMJyxcbiAgICAgICAgICAgIGNsYXNzOiBtYXJrZXJMYWJlbHNDb250YWluZXJDbGFzcy52YWx1ZVxuICAgICAgICAgIH0sXG4gICAgICAgICAgZ2V0TWFya2VyTGFiZWxzQ29udGVudCgpXG4gICAgICAgIClcbiAgICAgIClcbiAgICB9XG5cbiAgICByZXR1cm4gY29udGVudFxuICB9XG5cbiAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdtb3VzZXVwJywgb25EZWFjdGl2YXRlLCB0cnVlKVxuICB9KVxuXG4gIHJldHVybiB7XG4gICAgc3RhdGU6IHtcbiAgICAgIGFjdGl2ZSxcbiAgICAgIGZvY3VzLFxuICAgICAgcHJldmVudEZvY3VzLFxuICAgICAgZHJhZ2dpbmcsXG5cbiAgICAgIGVkaXRhYmxlLFxuICAgICAgY2xhc3NlcyxcbiAgICAgIHRhYmluZGV4LFxuICAgICAgb3JpZW50YXRpb24sXG5cbiAgICAgIHJvdW5kVmFsdWVGbixcbiAgICAgIGtleVN0ZXAsXG4gICAgICB0cmFja0xlbixcbiAgICAgIGlubmVyTWluLFxuICAgICAgaW5uZXJNaW5SYXRpbyxcbiAgICAgIGlubmVyTWF4LFxuICAgICAgaW5uZXJNYXhSYXRpbyxcbiAgICAgIHBvc2l0aW9uUHJvcCxcbiAgICAgIHNpemVQcm9wLFxuICAgICAgaXNSZXZlcnNlZFxuICAgIH0sXG5cbiAgICBtZXRob2RzOiB7XG4gICAgICBvbkFjdGl2YXRlLFxuICAgICAgb25DbGljayxcbiAgICAgIG9uQmx1cixcbiAgICAgIG9uS2V5dXAsXG4gICAgICBnZXRDb250ZW50LFxuICAgICAgZ2V0VGh1bWJSZW5kZXJGbixcbiAgICAgIGNvbnZlcnRSYXRpb1RvTW9kZWwsXG4gICAgICBjb252ZXJ0TW9kZWxUb1JhdGlvLFxuICAgICAgZ2V0RHJhZ2dpbmdSYXRpb1xuICAgIH1cbiAgfVxufVxuIiwiaW1wb3J0IHsgY29tcHV0ZWQsIGgsIHJlZiwgc2hhbGxvd1JlZiwgd2F0Y2ggfSBmcm9tICd2dWUnXG5cbmltcG9ydCB1c2VRdWFzYXIgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXF1YXNhci91c2UtcXVhc2FyLmpzJ1xuaW1wb3J0IHsgdXNlRm9ybUF0dHJzIH0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWZvcm0vcHJpdmF0ZS51c2UtZm9ybS5qcydcbmltcG9ydCB1c2VTcGxpdEF0dHJzIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1zcGxpdC1hdHRycy91c2Utc3BsaXQtYXR0cnMuanMnXG5cbmltcG9ydCB1c2VTbGlkZXIsIHtcbiAga2V5Q29kZXMsXG4gIHVzZVNsaWRlckVtaXRzLFxuICB1c2VTbGlkZXJQcm9wc1xufSBmcm9tICcuL3VzZS1zbGlkZXIuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGJldHdlZW4gfSBmcm9tICcuLi8uLi91dGlscy9mb3JtYXQvZm9ybWF0LmpzJ1xuaW1wb3J0IHsgc3RvcEFuZFByZXZlbnQgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcblxuY29uc3QgZ2V0Tm9kZURhdGEgPSAoKSA9PiAoe30pXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FTbGlkZXInLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlU2xpZGVyUHJvcHMsXG5cbiAgICBtb2RlbFZhbHVlOiB7XG4gICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICAgIGRlZmF1bHQ6IG51bGwsXG4gICAgICB2YWxpZGF0b3I6IHYgPT4gdHlwZW9mIHYgPT09ICdudW1iZXInIHx8IHYgPT09IG51bGxcbiAgICB9LFxuXG4gICAgbGFiZWxWYWx1ZTogW1N0cmluZywgTnVtYmVyXVxuICB9LFxuXG4gIGVtaXRzOiB1c2VTbGlkZXJFbWl0cyxcblxuICAvLyBmYWxsLXRocm91Z2ggYXR0cmlidXRlcyAoYXJpYS1sYWJlbCAmIGZyaWVuZHMpIGFyZSByb3V0ZWQgdG8gdGhlXG4gIC8vIGZvY3VzYWJsZSB0cmFjayBjb250YWluZXIsIHdoaWNoIGNhcnJpZXMgdGhlIHNsaWRlciByb2xlOyBvbmx5XG4gIC8vIGNsYXNzL3N0eWxlIChhbmQgbGlzdGVuZXJzKSBzdGF5IG9uIHRoZSByb290IGVsZW1lbnRcbiAgaW5oZXJpdEF0dHJzOiBmYWxzZSxcblxuICBzZXR1cChwcm9wcywgeyBlbWl0LCBhdHRycyB9KSB7XG4gICAgY29uc3QgJHEgPSB1c2VRdWFzYXIoKVxuXG4gICAgY29uc3Qgc3BsaXRBdHRycyA9IHVzZVNwbGl0QXR0cnMoKVxuXG4gICAgY29uc3QgeyBzdGF0ZSwgbWV0aG9kcyB9ID0gdXNlU2xpZGVyKHtcbiAgICAgIHVwZGF0ZVZhbHVlLFxuICAgICAgdXBkYXRlUG9zaXRpb24sXG4gICAgICBnZXREcmFnZ2luZyxcbiAgICAgIGZvcm1BdHRyczogdXNlRm9ybUF0dHJzKHByb3BzKVxuICAgIH0pXG5cbiAgICBjb25zdCByb290UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IGN1clJhdGlvID0gcmVmKDApXG4gICAgY29uc3QgbW9kZWwgPSByZWYoMClcblxuICAgIC8vIFwiY2hhbmdlXCIgcmVwb3J0cyB3aGF0IGFuIGludGVyYWN0aW9uIGFjdHVhbGx5IGNoYW5nZWQ6IHRoZSB2YWx1ZSBpc1xuICAgIC8vIHNuYXBzaG90dGVkIHdoZW4gdGhlIGludGVyYWN0aW9uIHN0YXJ0cyAocG9pbnRlciB2aWEgZ2V0RHJhZ2dpbmcsXG4gICAgLy8ga2V5Ym9hcmQgb24gaXRzIGZpcnN0IGtleWRvd24pIGFuZCBjb21wYXJlZCBhdCBjb21taXQgdGltZSwgc28gYW5cbiAgICAvLyBpbnRlcmFjdGlvbiB0aGF0IGVuZHMgd2hlcmUgaXQgc3RhcnRlZCBzdGF5cyBzaWxlbnRcbiAgICBsZXQgY2hhbmdlQmFzZWxpbmUgPSBudWxsXG5cbiAgICAvLyB0aGUgbGFzdCB2YWx1ZSBoYW5kZWQgdG8gdGhlIGxpc3RlbmVyIHdoaWxlIHRoZSBtb2RlbCBwcm9wIGhhcyBub3RcbiAgICAvLyBtb3ZlZDogYSB0YXAgZnVubmVscyB0aHJvdWdoIHVwZGF0ZVZhbHVlIHVwIHRvIHRocmVlIHRpbWVzIChpdHNcbiAgICAvLyBwcmVzcywgaXRzIHJlbGVhc2UgYW5kIGl0cyBjb21wYXRpYmlsaXR5IGNsaWNrKSwgYW5kIGEgcGFyZW50IHRoYXRcbiAgICAvLyBkb2VzIG5vdCBzeW5jIHRoZSBwcm9wIGJhY2sgbXVzdCBzdGlsbCBoZWFyIGVhY2ggdmFsdWUgb25seSBvbmNlXG4gICAgbGV0IGVtaXR0ZWRWYWx1ZSA9IG51bGxcblxuICAgIGZ1bmN0aW9uIG5vcm1hbGl6ZU1vZGVsKCkge1xuICAgICAgZW1pdHRlZFZhbHVlID0gbnVsbFxuICAgICAgbW9kZWwudmFsdWUgPVxuICAgICAgICBwcm9wcy5tb2RlbFZhbHVlID09PSBudWxsXG4gICAgICAgICAgPyBzdGF0ZS5pbm5lck1pbi52YWx1ZVxuICAgICAgICAgIDogYmV0d2VlbihcbiAgICAgICAgICAgICAgcHJvcHMubW9kZWxWYWx1ZSxcbiAgICAgICAgICAgICAgc3RhdGUuaW5uZXJNaW4udmFsdWUsXG4gICAgICAgICAgICAgIHN0YXRlLmlubmVyTWF4LnZhbHVlXG4gICAgICAgICAgICApXG4gICAgfVxuXG4gICAgd2F0Y2goXG4gICAgICAoKSA9PlxuICAgICAgICBgJHtwcm9wcy5tb2RlbFZhbHVlfXwke3N0YXRlLmlubmVyTWluLnZhbHVlfXwke3N0YXRlLmlubmVyTWF4LnZhbHVlfWAsXG4gICAgICBub3JtYWxpemVNb2RlbCxcbiAgICAgIHsgaW1tZWRpYXRlOiB0cnVlIH1cbiAgICApXG5cbiAgICBjb25zdCBtb2RlbFJhdGlvID0gY29tcHV0ZWQoKCkgPT4gbWV0aG9kcy5jb252ZXJ0TW9kZWxUb1JhdGlvKG1vZGVsLnZhbHVlKSlcbiAgICBjb25zdCByYXRpbyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICBzdGF0ZS5hY3RpdmUudmFsdWUgPyBjdXJSYXRpby52YWx1ZSA6IG1vZGVsUmF0aW8udmFsdWVcbiAgICApXG5cbiAgICBjb25zdCBzZWxlY3Rpb25CYXJTdHlsZSA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGFjYyA9IHtcbiAgICAgICAgW3N0YXRlLnBvc2l0aW9uUHJvcC52YWx1ZV06IGAkezEwMCAqIHN0YXRlLmlubmVyTWluUmF0aW8udmFsdWV9JWAsXG4gICAgICAgIFtzdGF0ZS5zaXplUHJvcC52YWx1ZV06XG4gICAgICAgICAgYCR7MTAwICogKHJhdGlvLnZhbHVlIC0gc3RhdGUuaW5uZXJNaW5SYXRpby52YWx1ZSl9JWBcbiAgICAgIH1cbiAgICAgIGlmIChwcm9wcy5zZWxlY3Rpb25JbWcgIT09IHZvaWQgMCkge1xuICAgICAgICBhY2MuYmFja2dyb3VuZEltYWdlID0gYHVybCgke3Byb3BzLnNlbGVjdGlvbkltZ30pICFpbXBvcnRhbnRgXG4gICAgICB9XG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGNvbnN0IGdldFRodW1iID0gbWV0aG9kcy5nZXRUaHVtYlJlbmRlckZuKHtcbiAgICAgIGZvY3VzVmFsdWU6IHRydWUsXG4gICAgICBnZXROb2RlRGF0YSxcbiAgICAgIHJhdGlvLFxuICAgICAgbGFiZWw6IGNvbXB1dGVkKCgpID0+XG4gICAgICAgIHByb3BzLmxhYmVsVmFsdWUgIT09IHZvaWQgMCA/IHByb3BzLmxhYmVsVmFsdWUgOiBtb2RlbC52YWx1ZVxuICAgICAgKSxcbiAgICAgIHRodW1iQ29sb3I6IGNvbXB1dGVkKCgpID0+IHByb3BzLnRodW1iQ29sb3IgfHwgcHJvcHMuY29sb3IpLFxuICAgICAgbGFiZWxDb2xvcjogY29tcHV0ZWQoKCkgPT4gcHJvcHMubGFiZWxDb2xvciksXG4gICAgICBsYWJlbFRleHRDb2xvcjogY29tcHV0ZWQoKCkgPT4gcHJvcHMubGFiZWxUZXh0Q29sb3IpXG4gICAgfSlcblxuICAgIGNvbnN0IHRyYWNrQ29udGFpbmVyRXZlbnRzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgaWYgKCFzdGF0ZS5lZGl0YWJsZS52YWx1ZSkgcmV0dXJuIHt9XG5cbiAgICAgIC8vIG9uZSB3aXJpbmcgZm9yIGV2ZXJ5IGRldmljZTogZHJhZ2dpbmcgaXMgVG91Y2hQYW4ncyBqb2IgZWl0aGVyIHdheSxcbiAgICAgIC8vIHRhcHMgbGFuZCB0aHJvdWdoIG9uQ2xpY2sgKHRoZSBjb21wYXRpYmlsaXR5IG1vdXNlZG93bi9tb3VzZXVwIHBhaXJcbiAgICAgIC8vIGEgdGFwIGFsc28gZmlyZXMgY29udmVyZ2VzIHRvIHRoZSBzYW1lIHN0YXRlLCB3aXRoIHRoZSBjaGFuZ2UgZXZlbnRcbiAgICAgIC8vIGRlLWR1cGxpY2F0ZWQgYnkgY2hhbmdlQmFzZWxpbmUpLCBhIG1vdXNlL3BlbiBwcmVzcyByZWFjdHNcbiAgICAgIC8vIGltbWVkaWF0ZWx5IHRocm91Z2ggb25BY3RpdmF0ZSwgYW5kIHRoZSBrZXlib2FyZCB3b3JrcyBldmVyeXdoZXJlLFxuICAgICAgLy8gbm90IG9ubHkgb24gZGVza3RvcCBVQXMgKHRoZSB0cmFjayBpcyBmb2N1c2FibGUgZXZlcnl3aGVyZSlcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9uQ2xpY2s6IG1ldGhvZHMub25DbGljayxcbiAgICAgICAgb25Nb3VzZWRvd246IG1ldGhvZHMub25BY3RpdmF0ZSxcbiAgICAgICAgb25Gb2N1cyxcbiAgICAgICAgb25CbHVyOiBtZXRob2RzLm9uQmx1cixcbiAgICAgICAgb25LZXlkb3duLFxuICAgICAgICBvbktleXVwOiBtZXRob2RzLm9uS2V5dXBcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgLy8gdGhlIFdBSS1BUklBIHNsaWRlciBpcyB0aGUgdHJhY2sgY29udGFpbmVyIOKAlCB0aGUgc2FtZSBlbGVtZW50XG4gICAgLy8gdGhhdCBpcyBmb2N1c2FibGUgYW5kIGhhbmRsZXMgdGhlIGtleWJvYXJkXG4gICAgY29uc3QgdHJhY2tDb250YWluZXJBcmlhQXR0cnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY2MgPSB7XG4gICAgICAgIHJvbGU6ICdzbGlkZXInLFxuICAgICAgICAnYXJpYS1vcmllbnRhdGlvbic6IHN0YXRlLm9yaWVudGF0aW9uLnZhbHVlLFxuICAgICAgICAnYXJpYS12YWx1ZW1pbic6IHN0YXRlLmlubmVyTWluLnZhbHVlLFxuICAgICAgICAnYXJpYS12YWx1ZW1heCc6IHN0YXRlLmlubmVyTWF4LnZhbHVlLFxuICAgICAgICAvLyB0aGUgc2xpZGVyIHJvbGUgcmVxdWlyZXMgYXJpYS12YWx1ZW5vdzsgYSBudWxsIG1vZGVsIHN0aWxsIHJlbmRlcnNcbiAgICAgICAgLy8gYSB0aHVtYiwgcGFya2VkIGF0IHRoZSBtaW5pbXVtIChzZWUgbm9ybWFsaXplTW9kZWwpLCBzbyBleHBvc2UgdGhhdFxuICAgICAgICAnYXJpYS12YWx1ZW5vdyc6XG4gICAgICAgICAgcHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbCA/IHN0YXRlLmlubmVyTWluLnZhbHVlIDogcHJvcHMubW9kZWxWYWx1ZSxcbiAgICAgICAgJ2RhdGEtc3RlcCc6IHByb3BzLnN0ZXBcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLmxhYmVsVmFsdWUgIT09IHZvaWQgMCkge1xuICAgICAgICBhY2NbJ2FyaWEtdmFsdWV0ZXh0J10gPSBwcm9wcy5sYWJlbFZhbHVlXG4gICAgICB9IGVsc2UgaWYgKHByb3BzLm1vZGVsVmFsdWUgPT09IG51bGwpIHtcbiAgICAgICAgLy8gYXJpYS12YWx1ZW5vdyBoYXMgdG8gcmVwb3J0IGEgbnVtYmVyLCBzbyBzcGVsbCBvdXQgd2hhdCB0aGF0XG4gICAgICAgIC8vIG51bWJlciBtZWFuczogbm90aGluZyBoYXMgYmVlbiBwaWNrZWQgeWV0XG4gICAgICAgIGFjY1snYXJpYS12YWx1ZXRleHQnXSA9ICRxLmxhbmcubGFiZWwubm9WYWx1ZVxuICAgICAgfVxuXG4gICAgICBpZiAocHJvcHMuZGlzYWJsZSkge1xuICAgICAgICBhY2NbJ2FyaWEtZGlzYWJsZWQnXSA9ICd0cnVlJ1xuICAgICAgfSBlbHNlIGlmIChwcm9wcy5yZWFkb25seSkge1xuICAgICAgICBhY2NbJ2FyaWEtcmVhZG9ubHknXSA9ICd0cnVlJ1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGNvbnN0IHRyYWNrQ29udGFpbmVyRGF0YSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICAuLi50cmFja0NvbnRhaW5lckFyaWFBdHRycy52YWx1ZSxcbiAgICAgIC8vIGNvbnN1bWVyLXN1cHBsaWVkIGF0dHJpYnV0ZXMgKGFyaWEtbGFiZWwgZXRjLikgd2luXG4gICAgICAuLi5zcGxpdEF0dHJzLmF0dHJpYnV0ZXMudmFsdWUsXG4gICAgICAuLi50cmFja0NvbnRhaW5lckV2ZW50cy52YWx1ZVxuICAgIH0pKVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlVmFsdWUoY2hhbmdlKSB7XG4gICAgICBpZiAobW9kZWwudmFsdWUgIT09IHByb3BzLm1vZGVsVmFsdWUgJiYgbW9kZWwudmFsdWUgIT09IGVtaXR0ZWRWYWx1ZSkge1xuICAgICAgICBlbWl0dGVkVmFsdWUgPSBtb2RlbC52YWx1ZVxuICAgICAgICBlbWl0KCd1cGRhdGU6bW9kZWxWYWx1ZScsIG1vZGVsLnZhbHVlKVxuICAgICAgfVxuXG4gICAgICBpZiAoY2hhbmdlKSB7XG4gICAgICAgIGlmIChjaGFuZ2VCYXNlbGluZSAhPT0gbnVsbCAmJiBjaGFuZ2VCYXNlbGluZSAhPT0gbW9kZWwudmFsdWUpIHtcbiAgICAgICAgICBlbWl0KCdjaGFuZ2UnLCBtb2RlbC52YWx1ZSlcbiAgICAgICAgfVxuICAgICAgICBjaGFuZ2VCYXNlbGluZSA9IG51bGxcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXREcmFnZ2luZygpIHtcbiAgICAgIGNoYW5nZUJhc2VsaW5lID0gbW9kZWwudmFsdWVcbiAgICAgIHJldHVybiByb290UmVmLnZhbHVlLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gdXBkYXRlUG9zaXRpb24oZXZlbnQsIGRyYWdnaW5nID0gc3RhdGUuZHJhZ2dpbmcudmFsdWUpIHtcbiAgICAgIGNvbnN0IGxvY2FsUmF0aW8gPSBtZXRob2RzLmdldERyYWdnaW5nUmF0aW8oZXZlbnQsIGRyYWdnaW5nKVxuXG4gICAgICBtb2RlbC52YWx1ZSA9IG1ldGhvZHMuY29udmVydFJhdGlvVG9Nb2RlbChsb2NhbFJhdGlvKVxuXG4gICAgICBjdXJSYXRpby52YWx1ZSA9XG4gICAgICAgICFwcm9wcy5zbmFwIHx8IHByb3BzLnN0ZXAgPT09IDBcbiAgICAgICAgICA/IGxvY2FsUmF0aW9cbiAgICAgICAgICA6IG1ldGhvZHMuY29udmVydE1vZGVsVG9SYXRpbyhtb2RlbC52YWx1ZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkZvY3VzKCkge1xuICAgICAgc3RhdGUuZm9jdXMudmFsdWUgPSB0cnVlXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25LZXlkb3duKGV2dCkge1xuICAgICAgaWYgKCFrZXlDb2Rlcy5pbmNsdWRlcyhldnQua2V5Q29kZSkpIHJldHVyblxuXG4gICAgICBzdG9wQW5kUHJldmVudChldnQpXG5cbiAgICAgIGlmIChjaGFuZ2VCYXNlbGluZSA9PT0gbnVsbCkge1xuICAgICAgICBjaGFuZ2VCYXNlbGluZSA9IG1vZGVsLnZhbHVlXG4gICAgICB9XG5cbiAgICAgIC8vIEhPTUUvRU5EIGp1bXAgc3RyYWlnaHQgdG8gdGhlIGxpbWl0cyAobmV2ZXIgZGlyZWN0aW9uLXJldmVyc2VkKVxuICAgICAgaWYgKGV2dC5rZXlDb2RlID09PSAzNiB8fCBldnQua2V5Q29kZSA9PT0gMzUpIHtcbiAgICAgICAgbW9kZWwudmFsdWUgPVxuICAgICAgICAgIGV2dC5rZXlDb2RlID09PSAzNiA/IHN0YXRlLmlubmVyTWluLnZhbHVlIDogc3RhdGUuaW5uZXJNYXgudmFsdWVcblxuICAgICAgICB1cGRhdGVWYWx1ZSgpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBzdGVwVmFsID1cbiAgICAgICAgICAoWzM0LCAzM10uaW5jbHVkZXMoZXZ0LmtleUNvZGUpID8gMTAgOiAxKSAqIHN0YXRlLmtleVN0ZXAudmFsdWUsXG4gICAgICAgIG9mZnNldCA9XG4gICAgICAgICAgKFszNCwgMzcsIDQwXS5pbmNsdWRlcyhldnQua2V5Q29kZSkgPyAtMSA6IDEpICpcbiAgICAgICAgICAoc3RhdGUuaXNSZXZlcnNlZC52YWx1ZSA/IC0xIDogMSkgKlxuICAgICAgICAgIChwcm9wcy52ZXJ0aWNhbCA/IC0xIDogMSkgKlxuICAgICAgICAgIHN0ZXBWYWxcblxuICAgICAgbW9kZWwudmFsdWUgPSBiZXR3ZWVuKFxuICAgICAgICBzdGF0ZS5yb3VuZFZhbHVlRm4udmFsdWUobW9kZWwudmFsdWUgKyBvZmZzZXQpLFxuICAgICAgICBzdGF0ZS5pbm5lck1pbi52YWx1ZSxcbiAgICAgICAgc3RhdGUuaW5uZXJNYXgudmFsdWVcbiAgICAgIClcblxuICAgICAgdXBkYXRlVmFsdWUoKVxuICAgIH1cblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBjb25zdCBjb250ZW50ID0gbWV0aG9kcy5nZXRDb250ZW50KFxuICAgICAgICBzZWxlY3Rpb25CYXJTdHlsZSxcbiAgICAgICAgc3RhdGUudGFiaW5kZXgsXG4gICAgICAgIHRyYWNrQ29udGFpbmVyRGF0YSxcbiAgICAgICAgbm9kZSA9PiB7XG4gICAgICAgICAgbm9kZS5wdXNoKGdldFRodW1iKCkpXG4gICAgICAgIH1cbiAgICAgIClcblxuICAgICAgcmV0dXJuIGgoXG4gICAgICAgICdkaXYnLFxuICAgICAgICB7XG4gICAgICAgICAgcmVmOiByb290UmVmLFxuICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICBzdGF0ZS5jbGFzc2VzLnZhbHVlICtcbiAgICAgICAgICAgICAgKHByb3BzLm1vZGVsVmFsdWUgPT09IG51bGwgPyAnIHEtc2xpZGVyLS1uby12YWx1ZScgOiAnJyksXG4gICAgICAgICAgICBhdHRycy5jbGFzc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgc3R5bGU6IGF0dHJzLnN0eWxlLFxuICAgICAgICAgIC4uLnNwbGl0QXR0cnMubGlzdGVuZXJzLnZhbHVlXG4gICAgICAgIH0sXG4gICAgICAgIGNvbnRlbnRcbiAgICAgIClcbiAgICB9XG4gIH1cbn0pXG4iXSwibmFtZXMiOlsiY2xvbmUiLCJfY3JlYXRlQmxvY2siLCJfbm9ybWFsaXplQ2xhc3MiLCJfY3JlYXRlVk5vZGUiLCJfd2l0aEN0eCIsIl93aXRoS2V5cyIsIl93aXRoTW9kaWZpZXJzIiwiX29wZW5CbG9jayIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIl0sIm1hcHBpbmdzIjoiOzs7QUFFZSxTQUFTLFVBQVUsTUFBTSxPQUFPLG9CQUFJLFFBQU8sR0FBSTtBQUM1RCxNQUFJLE9BQU8sSUFBSSxNQUFNLEtBQU0sUUFBTztBQUNsQyxNQUFJLEtBQUssSUFBSSxJQUFJLEVBQUcsUUFBTyxLQUFLLElBQUksSUFBSTtBQUV4QyxRQUFNLFNBQ0osZ0JBQWdCLE9BQ1osSUFBSSxLQUFLLElBQUksSUFDYixnQkFBZ0IsU0FDZCxJQUFJLE9BQU8sS0FBSyxRQUFRLEtBQUssS0FBSyxJQUNsQyxnQkFBZ0IsTUFDZCxvQkFBSSxJQUFHLElBQ1AsZ0JBQWdCLE1BQ2Qsb0JBQUksSUFBRyxJQUNQLE9BQU8sS0FBSyxnQkFBZ0IsYUFDMUIsdUJBQU8sT0FBTyxJQUFJLElBQ2xCLEtBQUssY0FBYyxVQUNqQixPQUFPLEtBQUssVUFBVSxnQkFBZ0IsYUFDdEM7QUFBQTtBQUFBLElBRUEsSUFBSSxLQUFLLFlBQVc7QUFBQTtBQUVwQyxNQUNFLE9BQU8sS0FBSyxnQkFBZ0IsY0FDNUIsT0FBTyxLQUFLLFlBQVksWUFDeEI7QUFDQSxVQUFNLE1BQU0sS0FBSyxRQUFPO0FBRXhCLFFBQUksT0FBTyxHQUFHLE1BQU0sS0FBSztBQUV2QixZQUFNLGNBQWMsSUFBSSxLQUFLLFlBQVksR0FBRztBQUM1QyxXQUFLLElBQUksTUFBTSxXQUFXO0FBQzFCLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLE9BQUssSUFBSSxNQUFNLE1BQU07QUFFckIsTUFBSSxnQkFBZ0IsS0FBSztBQUN2QixTQUFLLFFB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
