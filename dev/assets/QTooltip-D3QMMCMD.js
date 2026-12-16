import { c as createComponent, u as useModelToggleEmits, k as useTransitionProps, l as useModelToggleProps, s as shallowRef, r as ref, m as useId, b as computed, n as useQuasar, o as useTimeout, p as useTransitionEnd, q as useModelToggle, t as usePortal, v as getCurrentInstance, w as watch, x as cleanEvt, y as useTick, z as removeEscapeKey, A as position, B as addEvt, h, C as useTransition, T as Transition, D as onBeforeUnmount, E as isRefocusing, F as hSlot, G as addEscapeKey } from "./index-CJavRn58.js";
import { v as validateOffset, a as validatePosition, u as useAnchorStaticProps, p as parsePosition, b as useAnchor, c as usePositionEngine, d as clearSelection } from "./format-BICxIg1m.js";
let nonSelectableCount = 0;
const cursorSettleDelay = 100;
const cursorSettleTolerance = 4;
function isContactPointer(evt) {
  return evt.pointerType === "touch" || evt.pointerType === "pen" && evt.buttons !== 0;
}
const QTooltip = /* @__PURE__ */ createComponent({
  name: "QTooltip",
  inheritAttrs: false,
  props: {
    ...useAnchorStaticProps,
    ...useModelToggleProps,
    ...useTransitionProps,
    maxHeight: {
      type: String,
      default: null
    },
    maxWidth: {
      type: String,
      default: null
    },
    transitionShow: {
      ...useTransitionProps.transitionShow,
      default: "jump-down"
    },
    transitionHide: {
      ...useTransitionProps.transitionHide,
      default: "jump-up"
    },
    anchor: {
      type: String,
      default: "bottom middle",
      validator: validatePosition
    },
    self: {
      type: String,
      default: "top middle",
      validator: validatePosition
    },
    offset: {
      type: Array,
      default: () => [14, 14],
      validator: validateOffset
    },
    cursorPosition: Boolean,
    delay: {
      type: Number,
      default: 0
    },
    hideDelay: {
      type: Number,
      default: 0
    },
    persistent: Boolean
  },
  emits: [...useModelToggleEmits],
  setup(props, { slots, emit, attrs }) {
    let removeNonSelectableTimer, hasNonSelectable = false, contactType = null, settlePoint = null, describedBy;
    const vm = getCurrentInstance();
    const $q = useQuasar();
    const innerRef = shallowRef(null);
    const showing = ref(false);
    const targetUid = useId();
    function getTooltipId() {
      return attrs.id || targetUid.value;
    }
    const anchorOrigin = computed(
      () => parsePosition(props.anchor, $q.lang.rtl)
    );
    const selfOrigin = computed(() => parsePosition(props.self, $q.lang.rtl));
    const hideOnRouteChange = computed(() => !props.persistent);
    const { registerTimeout, removeTimeout } = useTimeout();
    const { registerTransitionEnd } = useTransitionEnd(props);
    const { transitionProps, transitionStyle } = useTransition(props);
    const { anchorEl, canShow, anchorEvents } = useAnchor({
      showing,
      configureAnchorEl
    });
    const { show, hide } = useModelToggle({
      showing,
      canShow,
      handleShow,
      handleHide,
      hideOnRouteChange,
      processOnMount: true
    });
    Object.assign(anchorEvents, {
      delayShow,
      delayHide,
      onFocusin,
      onPointerdown,
      onCursorMove
    });
    const { showPortal, hidePortal, renderPortal } = usePortal(
      vm,
      innerRef,
      renderPortalContent,
      "tooltip"
    );
    const { registerTick, removeTick } = useTick();
    const posEngine = usePositionEngine({
      props,
      $q,
      anchorEl,
      innerRef,
      showing,
      anchorOrigin,
      selfOrigin,
      // a tooltip's content can change while shown (live values) and
      // there is no transition-end re-measure to catch it
      trackContent: true
    });
    watch(
      () => (
        // trigger only if it doesn't have external model
        // or else only if the model can be updated (otherwise respect the external model)
        (props.modelValue === null || props["onUpdate:modelValue"]) && showing.value === true && props.persistent !== true
      ),
      (val) => {
        const fn = val === true ? addEscapeKey : removeEscapeKey;
        fn(onEscapeKey);
      }
    );
    function handleShow(evt) {
      removeTimeout();
      cleanEvt(anchorEvents, "cursorTemp");
      showPortal();
      addAriaDescription();
      posEngine.handleShow(props.cursorPosition ? evt : void 0);
      registerTick(posEngine.handleTick);
      registerTransitionEnd(() => {
        showPortal(true);
        emit("show", evt);
      });
    }
    function handleHide(evt) {
      removeTimeout();
      removeTick();
      hidePortal();
      anchorCleanup(true);
      registerTransitionEnd(() => {
        hidePortal(true);
        posEngine.releaseAnchor(false);
        emit("hide", evt);
      });
    }
    function anchorCleanup(hidingInProgress) {
      posEngine.releaseAnchor(hidingInProgress);
      removeEscapeKey(onEscapeKey);
      contactType = null;
      cleanEvt(anchorEvents, "tooltipTemp");
      cleanEvt(anchorEvents, "cursorTemp");
      removeAriaDescription();
      setNonSelectable(false);
    }
    function delayShow(evt) {
      if (evt.pointerType === "touch" && evt.isPrimary === false) return;
      const contact = isContactPointer(evt);
      if (contact) {
        engageContact(evt);
      }
      if (props.cursorPosition && !contact) {
        const pos = position(evt);
        if (pos.left !== void 0) {
          settlePoint = pos;
          addEvt(anchorEvents, "cursorTemp", [
            [anchorEl.value, "pointermove", "onCursorMove", "passive"]
          ]);
          settleShow(evt);
          return;
        }
      }
      registerTimeout(() => {
        show(evt);
      }, props.delay);
    }
    function settleShow(evt) {
      registerTimeout(
        () => {
          show(evt);
        },
        Math.max(props.delay, cursorSettleDelay)
      );
    }
    function onCursorMove(evt) {
      const pos = position(evt);
      if (Math.abs(pos.left - settlePoint.left) <= cursorSettleTolerance && Math.abs(pos.top - settlePoint.top) <= cursorSettleTolerance) {
        return;
      }
      settlePoint = pos;
      settleShow(evt);
    }
    function engageContact(evt) {
      contactType = evt.pointerType;
      if (removeNonSelectableTimer !== void 0) {
        clearTimeout(removeNonSelectableTimer);
        removeNonSelectableTimer = void 0;
      }
      clearSelection();
      setNonSelectable(true);
      const target = anchorEl.value;
      const evts = ["touchmove", "touchcancel", "touchend", "click"].map((e) => [
        target,
        e,
        "delayHide",
        "passiveCapture"
      ]);
      addEvt(anchorEvents, "tooltipTemp", evts);
    }
    function onPointerdown(evt) {
      if (evt.pointerType === "pen" && contactType === null) {
        engageContact(evt);
      }
    }
    function delayHide(evt) {
      if (evt.pointerType === "touch" && evt.isPrimary === false) return;
      if (evt.type === "focusout" && anchorEl.value !== null && anchorEl.value.contains(evt.relatedTarget)) {
        return;
      }
      cleanEvt(anchorEvents, "cursorTemp");
      if (contactType !== null) {
        const liftedPen = contactType === "pen" && (evt.type === "click" || evt.type === "touchend");
        contactType = null;
        cleanEvt(anchorEvents, "tooltipTemp");
        clearSelection();
        removeNonSelectableTimer = setTimeout(() => {
          removeNonSelectableTimer = void 0;
          setNonSelectable(false);
        }, 10);
        if (liftedPen) return;
      }
      registerTimeout(() => {
        hide(evt);
      }, props.hideDelay);
    }
    function onFocusin(evt) {
      const el = evt.target;
      if (!el) return;
      if (isRefocusing() || !el.matches(":focus-visible")) return;
      delayShow(evt);
    }
    function onEscapeKey(evt) {
      hide(evt);
    }
    function configureAnchorEl() {
      if (props.noParentEvent || anchorEl.value === null) return;
      const evts = [
        [anchorEl.value, "pointerenter", "delayShow", "passive"],
        [anchorEl.value, "pointerdown", "onPointerdown", "passive"],
        [anchorEl.value, "pointerleave", "delayHide", "passive"],
        [anchorEl.value, "focusin", "onFocusin", "passive"],
        [anchorEl.value, "focusout", "delayHide", "passive"]
      ];
      addEvt(anchorEvents, "anchor", evts);
    }
    function setNonSelectable(state) {
      if (hasNonSelectable === state) return;
      hasNonSelectable = state;
      nonSelectableCount += state ? 1 : -1;
      document.body.classList.toggle("non-selectable", nonSelectableCount > 0);
      if (!state && removeNonSelectableTimer !== void 0) {
        clearTimeout(removeNonSelectableTimer);
        removeNonSelectableTimer = void 0;
      }
    }
    function addAriaDescription() {
      const el = anchorEl.value, id = getTooltipId();
      if (el === null || id === void 0) return;
      const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      describedBy = { el, id, added: !ids.includes(id) };
      if (describedBy.added) {
        ids.push(id);
        el.setAttribute("aria-describedby", ids.join(" "));
      }
    }
    function removeAriaDescription() {
      if (describedBy?.added === true) {
        const { el, id } = describedBy, value = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((entry) => entry !== "" && entry !== id);
        if (value.length === 0) el.removeAttribute("aria-describedby");
        else el.setAttribute("aria-describedby", value.join(" "));
      }
      describedBy = void 0;
    }
    function getTooltipContent() {
      return showing.value ? h(
        "div",
        {
          ...attrs,
          id: getTooltipId(),
          ref: innerRef,
          class: [
            "q-tooltip q-tooltip--style no-pointer-events" + (posEngine.viaCssAnchor ? "" : " q-position-engine"),
            attrs.class
          ],
          style: [
            attrs.style,
            transitionStyle(),
            posEngine.positionStyle.value
          ],
          role: "tooltip"
        },
        hSlot(slots.default)
      ) : null;
    }
    function renderPortalContent() {
      return h(Transition, transitionProps(), getTooltipContent);
    }
    onBeforeUnmount(() => {
      anchorCleanup(false);
    });
    Object.assign(vm.proxy, { updatePosition: posEngine.updatePosition });
    return renderPortal;
  }
});
export {
  QTooltip as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUVRvb2x0aXAtRDNRTU1DTUQuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvdG9vbHRpcC9RVG9vbHRpcC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1xuICBUcmFuc2l0aW9uLFxuICBjb21wdXRlZCxcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBoLFxuICBvbkJlZm9yZVVubW91bnQsXG4gIHJlZixcbiAgc2hhbGxvd1JlZixcbiAgd2F0Y2hcbn0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlUXVhc2FyIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS1xdWFzYXIvdXNlLXF1YXNhci5qcydcbmltcG9ydCB1c2VBbmNob3IsIHtcbiAgdXNlQW5jaG9yU3RhdGljUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtYW5jaG9yL3VzZS1hbmNob3IuanMnXG5pbXBvcnQgdXNlTW9kZWxUb2dnbGUsIHtcbiAgdXNlTW9kZWxUb2dnbGVFbWl0cyxcbiAgdXNlTW9kZWxUb2dnbGVQcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1tb2RlbC10b2dnbGUvdXNlLW1vZGVsLXRvZ2dsZS5qcydcbmltcG9ydCB1c2VQb3J0YWwgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtcG9ydGFsL3VzZS1wb3J0YWwuanMnXG5pbXBvcnQgdXNlVHJhbnNpdGlvbiwge1xuICB1c2VUcmFuc2l0aW9uUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtdHJhbnNpdGlvbi91c2UtdHJhbnNpdGlvbi5qcydcbmltcG9ydCB1c2VUaWNrIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3VzZS10aWNrL3VzZS10aWNrLmpzJ1xuaW1wb3J0IHVzZVRyYW5zaXRpb25FbmQgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtdHJhbnNpdGlvbi1lbmQvdXNlLXRyYW5zaXRpb24tZW5kLmpzJ1xuaW1wb3J0IHVzZVRpbWVvdXQgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLXRpbWVvdXQvdXNlLXRpbWVvdXQuanMnXG5pbXBvcnQgdXNlSWQgZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvdXNlLWlkL3VzZS1pZC5qcydcbmltcG9ydCB1c2VQb3NpdGlvbkVuZ2luZSwge1xuICBwYXJzZVBvc2l0aW9uLFxuICB2YWxpZGF0ZU9mZnNldCxcbiAgdmFsaWRhdGVQb3NpdGlvblxufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1wb3NpdGlvbi1lbmdpbmUvdXNlLXBvc2l0aW9uLWVuZ2luZS5qcydcblxuaW1wb3J0IHsgY3JlYXRlQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5jcmVhdGUvY3JlYXRlLmpzJ1xuaW1wb3J0IHsgYWRkRXZ0LCBjbGVhbkV2dCwgcG9zaXRpb24gfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7XG4gIGFkZEVzY2FwZUtleSxcbiAgcmVtb3ZlRXNjYXBlS2V5XG59IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUua2V5Ym9hcmQvZXNjYXBlLWtleS5qcydcbmltcG9ydCB7IGNsZWFyU2VsZWN0aW9uIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zZWxlY3Rpb24vc2VsZWN0aW9uLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBpc1JlZm9jdXNpbmcgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmZvY3VzL2ZvY3VzLW1hbmFnZXIuanMnXG5cbmxldCBub25TZWxlY3RhYmxlQ291bnQgPSAwXG5cbi8vIGN1cnNvci1wb3NpdGlvbiBmcmVlemVzIHRoZSB0b29sdGlwIGF0IHRoZSBwb2ludGVyLCBzbyBpdCB3YWl0cyBmb3Jcbi8vIHRoZSBwb2ludGVyIHRvIHNldHRsZSBiZWZvcmUgc2hvd2luZzogYSBjb29yZGluYXRlIGxhdGNoZWQgbWlkLXN3ZWVwXG4vLyBpcyBvbmUgdGhlIHBvaW50ZXIgaGFzIGFscmVhZHkgbGVmdC4gQm90aCBhcmUgd2hhdCBhIG5hdGl2ZSBgdGl0bGVgXG4vLyBkb2VzLCBhbmQgdGhlIHRvbGVyYW5jZSBpcyB3aGF0IGtlZXBzIGEgaml0dGVyeSBzZW5zb3IsIGEgdHJhY2twYWQgb3Jcbi8vIGEgaGFuZCB0cmVtb3IgZnJvbSBwb3N0cG9uaW5nIHRoZSB0b29sdGlwIGZvcmV2ZXIuXG5jb25zdCBjdXJzb3JTZXR0bGVEZWxheSA9IDEwMFxuY29uc3QgY3Vyc29yU2V0dGxlVG9sZXJhbmNlID0gNFxuXG4vLyBhIGZpbmdlciwgb3IgYSBzdHlsdXMgcHJlc3NlZCB0byB0aGUgc2NyZWVuIChidXR0b25zIGlzIDAgd2hpbGUgaXRcbi8vIG1lcmVseSBob3ZlcnMpOiBib3RoIHN0YXJ0IG5hdGl2ZSB0ZXh0IHNlbGVjdGlvbiB3aGVuIGhlbGQsIHVubGlrZVxuLy8gYSBob3ZlcmluZyBwb2ludGVyLCBzbyBib3RoIG5lZWQgdGhlIHRvdWNoIFVYXG5mdW5jdGlvbiBpc0NvbnRhY3RQb2ludGVyKGV2dCkge1xuICByZXR1cm4gKFxuICAgIGV2dC5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJyB8fFxuICAgIChldnQucG9pbnRlclR5cGUgPT09ICdwZW4nICYmIGV2dC5idXR0b25zICE9PSAwKVxuICApXG59XG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FUb29sdGlwJyxcblxuICBpbmhlcml0QXR0cnM6IGZhbHNlLFxuXG4gIHByb3BzOiB7XG4gICAgLi4udXNlQW5jaG9yU3RhdGljUHJvcHMsXG4gICAgLi4udXNlTW9kZWxUb2dnbGVQcm9wcyxcbiAgICAuLi51c2VUcmFuc2l0aW9uUHJvcHMsXG5cbiAgICBtYXhIZWlnaHQ6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6IG51bGxcbiAgICB9LFxuICAgIG1heFdpZHRoOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiBudWxsXG4gICAgfSxcblxuICAgIHRyYW5zaXRpb25TaG93OiB7XG4gICAgICAuLi51c2VUcmFuc2l0aW9uUHJvcHMudHJhbnNpdGlvblNob3csXG4gICAgICBkZWZhdWx0OiAnanVtcC1kb3duJ1xuICAgIH0sXG4gICAgdHJhbnNpdGlvbkhpZGU6IHtcbiAgICAgIC4uLnVzZVRyYW5zaXRpb25Qcm9wcy50cmFuc2l0aW9uSGlkZSxcbiAgICAgIGRlZmF1bHQ6ICdqdW1wLXVwJ1xuICAgIH0sXG5cbiAgICBhbmNob3I6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdib3R0b20gbWlkZGxlJyxcbiAgICAgIHZhbGlkYXRvcjogdmFsaWRhdGVQb3NpdGlvblxuICAgIH0sXG4gICAgc2VsZjoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ3RvcCBtaWRkbGUnLFxuICAgICAgdmFsaWRhdG9yOiB2YWxpZGF0ZVBvc2l0aW9uXG4gICAgfSxcbiAgICBvZmZzZXQ6IHtcbiAgICAgIHR5cGU6IEFycmF5LFxuICAgICAgZGVmYXVsdDogKCkgPT4gWzE0LCAxNF0sXG4gICAgICB2YWxpZGF0b3I6IHZhbGlkYXRlT2Zmc2V0XG4gICAgfSxcblxuICAgIGN1cnNvclBvc2l0aW9uOiBCb29sZWFuLFxuXG4gICAgZGVsYXk6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDBcbiAgICB9LFxuXG4gICAgaGlkZURlbGF5OiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiAwXG4gICAgfSxcblxuICAgIHBlcnNpc3RlbnQ6IEJvb2xlYW5cbiAgfSxcblxuICBlbWl0czogWy4uLnVzZU1vZGVsVG9nZ2xlRW1pdHNdLFxuXG4gIHNldHVwKHByb3BzLCB7IHNsb3RzLCBlbWl0LCBhdHRycyB9KSB7XG4gICAgbGV0IHJlbW92ZU5vblNlbGVjdGFibGVUaW1lcixcbiAgICAgIGhhc05vblNlbGVjdGFibGUgPSBmYWxzZSxcbiAgICAgIC8vIHRoZSBwb2ludGVyVHlwZSBvZiB0aGUgY29udGFjdCBpbnRlcmFjdGlvbiAodG91Y2ggb3IgYSBwcmVzc2VkXG4gICAgICAvLyBzdHlsdXMpIGRyaXZpbmcgdGhlIGN1cnJlbnQgc2hvdywgaWYgYW55OyB0aGUgaGlkZSBzaWRlIG5lZWRzIGl0XG4gICAgICAvLyBiZWNhdXNlIGl0cyBldmVudHMgY2FuJ3QgdGVsbCB1cyB0aGVtc2VsdmVzXG4gICAgICBjb250YWN0VHlwZSA9IG51bGwsXG4gICAgICAvLyB3aGlsZSBhIGN1cnNvci1wb3NpdGlvbiBzaG93IGlzIHdhaXRpbmcgZm9yIHRoZSBwb2ludGVyIHRvXG4gICAgICAvLyBzZXR0bGU6IHRoZSBjb29yZGluYXRlcyB0aGUgd2FpdCBpcyBtZWFzdXJlZCBmcm9tXG4gICAgICBzZXR0bGVQb2ludCA9IG51bGwsXG4gICAgICBkZXNjcmliZWRCeVxuXG4gICAgY29uc3Qgdm0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICAgIGNvbnN0IGlubmVyUmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IHNob3dpbmcgPSByZWYoZmFsc2UpXG4gICAgY29uc3QgdGFyZ2V0VWlkID0gdXNlSWQoKVxuICAgIC8vIGF0dHJzIGlzIG5vdCByZWFjdGl2ZSwgc28gdGhlIGN1c3RvbSBpZCBtdXN0IGJlIHJlc29sdmVkIG9uXG4gICAgLy8gZGVtYW5kIChyZW5kZXIvc2hvdyBwYXRoKSBpbnN0ZWFkIG9mIHRocm91Z2ggYSBjYWNoZWQgY29tcHV0ZWRcbiAgICBmdW5jdGlvbiBnZXRUb29sdGlwSWQoKSB7XG4gICAgICByZXR1cm4gYXR0cnMuaWQgfHwgdGFyZ2V0VWlkLnZhbHVlXG4gICAgfVxuXG4gICAgY29uc3QgYW5jaG9yT3JpZ2luID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHBhcnNlUG9zaXRpb24ocHJvcHMuYW5jaG9yLCAkcS5sYW5nLnJ0bClcbiAgICApXG4gICAgY29uc3Qgc2VsZk9yaWdpbiA9IGNvbXB1dGVkKCgpID0+IHBhcnNlUG9zaXRpb24ocHJvcHMuc2VsZiwgJHEubGFuZy5ydGwpKVxuICAgIGNvbnN0IGhpZGVPblJvdXRlQ2hhbmdlID0gY29tcHV0ZWQoKCkgPT4gIXByb3BzLnBlcnNpc3RlbnQpXG5cbiAgICAvLyBSZXBlYXRlZCBhbmNob3IgZXZlbnRzIG11c3Qgbm90IGNhbmNlbCBwb3J0YWwgdHJhbnNpdGlvbiBjb21wbGV0aW9uLlxuICAgIGNvbnN0IHsgcmVnaXN0ZXJUaW1lb3V0LCByZW1vdmVUaW1lb3V0IH0gPSB1c2VUaW1lb3V0KClcbiAgICBjb25zdCB7IHJlZ2lzdGVyVHJhbnNpdGlvbkVuZCB9ID0gdXNlVHJhbnNpdGlvbkVuZChwcm9wcylcbiAgICBjb25zdCB7IHRyYW5zaXRpb25Qcm9wcywgdHJhbnNpdGlvblN0eWxlIH0gPSB1c2VUcmFuc2l0aW9uKHByb3BzKVxuXG4gICAgY29uc3QgeyBhbmNob3JFbCwgY2FuU2hvdywgYW5jaG9yRXZlbnRzIH0gPSB1c2VBbmNob3Ioe1xuICAgICAgc2hvd2luZyxcbiAgICAgIGNvbmZpZ3VyZUFuY2hvckVsXG4gICAgfSlcblxuICAgIGNvbnN0IHsgc2hvdywgaGlkZSB9ID0gdXNlTW9kZWxUb2dnbGUoe1xuICAgICAgc2hvd2luZyxcbiAgICAgIGNhblNob3csXG4gICAgICBoYW5kbGVTaG93LFxuICAgICAgaGFuZGxlSGlkZSxcbiAgICAgIGhpZGVPblJvdXRlQ2hhbmdlLFxuICAgICAgcHJvY2Vzc09uTW91bnQ6IHRydWVcbiAgICB9KVxuXG4gICAgT2JqZWN0LmFzc2lnbihhbmNob3JFdmVudHMsIHtcbiAgICAgIGRlbGF5U2hvdyxcbiAgICAgIGRlbGF5SGlkZSxcbiAgICAgIG9uRm9jdXNpbixcbiAgICAgIG9uUG9pbnRlcmRvd24sXG4gICAgICBvbkN1cnNvck1vdmVcbiAgICB9KVxuXG4gICAgY29uc3QgeyBzaG93UG9ydGFsLCBoaWRlUG9ydGFsLCByZW5kZXJQb3J0YWwgfSA9IHVzZVBvcnRhbChcbiAgICAgIHZtLFxuICAgICAgaW5uZXJSZWYsXG4gICAgICByZW5kZXJQb3J0YWxDb250ZW50LFxuICAgICAgJ3Rvb2x0aXAnXG4gICAgKVxuXG4gICAgY29uc3QgeyByZWdpc3RlclRpY2ssIHJlbW92ZVRpY2sgfSA9IHVzZVRpY2soKVxuICAgIGNvbnN0IHBvc0VuZ2luZSA9IHVzZVBvc2l0aW9uRW5naW5lKHtcbiAgICAgIHByb3BzLFxuICAgICAgJHEsXG4gICAgICBhbmNob3JFbCxcbiAgICAgIGlubmVyUmVmLFxuICAgICAgc2hvd2luZyxcbiAgICAgIGFuY2hvck9yaWdpbixcbiAgICAgIHNlbGZPcmlnaW4sXG4gICAgICAvLyBhIHRvb2x0aXAncyBjb250ZW50IGNhbiBjaGFuZ2Ugd2hpbGUgc2hvd24gKGxpdmUgdmFsdWVzKSBhbmRcbiAgICAgIC8vIHRoZXJlIGlzIG5vIHRyYW5zaXRpb24tZW5kIHJlLW1lYXN1cmUgdG8gY2F0Y2ggaXRcbiAgICAgIHRyYWNrQ29udGVudDogdHJ1ZVxuICAgIH0pXG5cbiAgICAvLyBpbmRlcGVuZGVudCBvZiB0aGUgdG91Y2ggaGFuZGxpbmcgYWJvdmU6IGh5YnJpZCBkZXZpY2VzXG4gICAgLy8gKHRvdWNoc2NyZWVuIGxhcHRvcCwgaVBhZCB3aXRoIGEga2V5Ym9hcmQpIG5lZWQgYm90aFxuICAgIC8vIGRpc21pc3NhbCBtZXRob2RzLCBzbyBubyBwbGF0Zm9ybSBnYXRlIGhlcmUuXG4gICAgLy8gRGlzbWlzcyB3aXRoIHRoZSBFU0Mga2V5IChXQ0FHIDEuNC4xMykgd2l0aG91dCBtb3ZpbmcgZm9jdXM7XG4gICAgLy8gdXNlcyB0aGUgc2hhcmVkIGVzY2FwZSBzdGFjayBzbyBvbmx5IHRoZSB0b3AtbW9zdCBwb3B1cCByZWFjdHNcbiAgICB3YXRjaChcbiAgICAgICgpID0+XG4gICAgICAgIC8vIHRyaWdnZXIgb25seSBpZiBpdCBkb2Vzbid0IGhhdmUgZXh0ZXJuYWwgbW9kZWxcbiAgICAgICAgLy8gb3IgZWxzZSBvbmx5IGlmIHRoZSBtb2RlbCBjYW4gYmUgdXBkYXRlZCAob3RoZXJ3aXNlIHJlc3BlY3QgdGhlIGV4dGVybmFsIG1vZGVsKVxuICAgICAgICAocHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbCB8fCBwcm9wc1snb25VcGRhdGU6bW9kZWxWYWx1ZSddKSAmJlxuICAgICAgICBzaG93aW5nLnZhbHVlID09PSB0cnVlICYmXG4gICAgICAgIHByb3BzLnBlcnNpc3RlbnQgIT09IHRydWUsXG4gICAgICB2YWwgPT4ge1xuICAgICAgICBjb25zdCBmbiA9IHZhbCA9PT0gdHJ1ZSA/IGFkZEVzY2FwZUtleSA6IHJlbW92ZUVzY2FwZUtleVxuICAgICAgICBmbihvbkVzY2FwZUtleSlcbiAgICAgIH1cbiAgICApXG5cbiAgICBmdW5jdGlvbiBoYW5kbGVTaG93KGV2dCkge1xuICAgICAgcmVtb3ZlVGltZW91dCgpXG4gICAgICBjbGVhbkV2dChhbmNob3JFdmVudHMsICdjdXJzb3JUZW1wJylcblxuICAgICAgc2hvd1BvcnRhbCgpXG4gICAgICBhZGRBcmlhRGVzY3JpcHRpb24oKVxuXG4gICAgICAvLyB0aGUgZXZlbnQgdGhhdCBvcGVuZWQgdGhlIHRvb2x0aXAgY2FycmllcyB0aGUgY29vcmRpbmF0ZXMgdG9cbiAgICAgIC8vIG9wZW4gYXQ7IGEgYmFyZSBtb2RlbCB0b2dnbGUgY2FycmllcyBub25lIGFuZCBrZWVwcyB0aGVcbiAgICAgIC8vIGFuY2hvci1yZWxhdGl2ZSBwbGFjZW1lbnRcbiAgICAgIHBvc0VuZ2luZS5oYW5kbGVTaG93KHByb3BzLmN1cnNvclBvc2l0aW9uID8gZXZ0IDogdm9pZCAwKVxuXG4gICAgICAvLyBzaG91bGQgcmVtb3ZlVGljaygpIGlmIHRoaXMgZ2V0cyByZW1vdmVkXG4gICAgICByZWdpc3RlclRpY2socG9zRW5naW5lLmhhbmRsZVRpY2spXG5cbiAgICAgIHJlZ2lzdGVyVHJhbnNpdGlvbkVuZCgoKSA9PiB7XG4gICAgICAgIHNob3dQb3J0YWwodHJ1ZSkgLy8gZG9uZSBzaG93aW5nIHBvcnRhbFxuICAgICAgICBlbWl0KCdzaG93JywgZXZ0KVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBoYW5kbGVIaWRlKGV2dCkge1xuICAgICAgcmVtb3ZlVGltZW91dCgpXG4gICAgICByZW1vdmVUaWNrKClcbiAgICAgIGhpZGVQb3J0YWwoKVxuICAgICAgYW5jaG9yQ2xlYW51cCh0cnVlKVxuXG4gICAgICByZWdpc3RlclRyYW5zaXRpb25FbmQoKCkgPT4ge1xuICAgICAgICBoaWRlUG9ydGFsKHRydWUpIC8vIGRvbmUgaGlkaW5nLCBub3cgZGVzdHJveVxuICAgICAgICBwb3NFbmdpbmUucmVsZWFzZUFuY2hvcihmYWxzZSlcbiAgICAgICAgZW1pdCgnaGlkZScsIGV2dClcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYW5jaG9yQ2xlYW51cChoaWRpbmdJblByb2dyZXNzKSB7XG4gICAgICBwb3NFbmdpbmUucmVsZWFzZUFuY2hvcihoaWRpbmdJblByb2dyZXNzKVxuXG4gICAgICByZW1vdmVFc2NhcGVLZXkob25Fc2NhcGVLZXkpXG4gICAgICBjb250YWN0VHlwZSA9IG51bGxcbiAgICAgIGNsZWFuRXZ0KGFuY2hvckV2ZW50cywgJ3Rvb2x0aXBUZW1wJylcbiAgICAgIGNsZWFuRXZ0KGFuY2hvckV2ZW50cywgJ2N1cnNvclRlbXAnKVxuICAgICAgcmVtb3ZlQXJpYURlc2NyaXB0aW9uKClcbiAgICAgIHNldE5vblNlbGVjdGFibGUoZmFsc2UpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZGVsYXlTaG93KGV2dCkge1xuICAgICAgLy8gc2Vjb25kYXJ5IGZpbmdlcnMgKG11bHRpLXRvdWNoLCBlLmcuIGEgc3RhcnRpbmcgcGluY2gtem9vbSkgZG9uJ3RcbiAgICAgIC8vIGdldCB0byBkcml2ZSB0aGUgdG9vbHRpcDsgb25seSBndWFyZCByZWFsIHRvdWNoZXM6IHN5bnRoZXRpY1xuICAgICAgLy8gUG9pbnRlckV2ZW50cyBkZWZhdWx0IHRvIGlzUHJpbWFyeSBmYWxzZSwgc28gYSBicm9hZGVyIGNoZWNrIHdvdWxkXG4gICAgICAvLyBicmVhayB0b29sdGlwcyBmb3IgZXZlcnlvbmUgZGlzcGF0Y2hpbmcgdGhlbSAodGVzdHMgaW5jbHVkZWQpXG4gICAgICBpZiAoZXZ0LnBvaW50ZXJUeXBlID09PSAndG91Y2gnICYmIGV2dC5pc1ByaW1hcnkgPT09IGZhbHNlKSByZXR1cm5cblxuICAgICAgY29uc3QgY29udGFjdCA9IGlzQ29udGFjdFBvaW50ZXIoZXZ0KVxuXG4gICAgICBpZiAoY29udGFjdCkge1xuICAgICAgICBlbmdhZ2VDb250YWN0KGV2dClcbiAgICAgIH1cblxuICAgICAgLy8gYSBjb250YWN0IHBvaW50ZXIgaGFzIG5vIGFwcHJvYWNoIHRvIHdhaXQgb3V0IChpdHMgXCJlbnRlclwiIGlzXG4gICAgICAvLyBhbHJlYWR5IHRoZSBkZWxpYmVyYXRlIHByZXNzKSBhbmQgYSBrZXlib2FyZCBmb2N1cyByZXBvcnRzIG5vXG4gICAgICAvLyBjb29yZGluYXRlcyBhdCBhbGwsIHNvIG9ubHkgYSBob3ZlcmluZyBwb2ludGVyIHNldHRsZXNcbiAgICAgIGlmIChwcm9wcy5jdXJzb3JQb3NpdGlvbiAmJiAhY29udGFjdCkge1xuICAgICAgICBjb25zdCBwb3MgPSBwb3NpdGlvbihldnQpXG5cbiAgICAgICAgaWYgKHBvcy5sZWZ0ICE9PSB2b2lkIDApIHtcbiAgICAgICAgICBzZXR0bGVQb2ludCA9IHBvc1xuXG4gICAgICAgICAgYWRkRXZ0KGFuY2hvckV2ZW50cywgJ2N1cnNvclRlbXAnLCBbXG4gICAgICAgICAgICBbYW5jaG9yRWwudmFsdWUsICdwb2ludGVybW92ZScsICdvbkN1cnNvck1vdmUnLCAncGFzc2l2ZSddXG4gICAgICAgICAgXSlcblxuICAgICAgICAgIHNldHRsZVNob3coZXZ0KVxuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJlZ2lzdGVyVGltZW91dCgoKSA9PiB7XG4gICAgICAgIHNob3coZXZ0KVxuICAgICAgfSwgcHJvcHMuZGVsYXkpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2V0dGxlU2hvdyhldnQpIHtcbiAgICAgIC8vIHRoZSBzaG93IHRoZSBwb2ludGVyIGhhcyB0byBzdGF5IHB1dCBmb3I7IGFuIGV4cGxpY2l0IGRlbGF5XG4gICAgICAvLyBsb25nZXIgdGhhbiB0aGUgc2V0dGxlIHdpbmRvdyBzdGlsbCB3aW5zXG4gICAgICByZWdpc3RlclRpbWVvdXQoXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBzaG93KGV2dClcbiAgICAgICAgfSxcbiAgICAgICAgTWF0aC5tYXgocHJvcHMuZGVsYXksIGN1cnNvclNldHRsZURlbGF5KVxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uQ3Vyc29yTW92ZShldnQpIHtcbiAgICAgIGNvbnN0IHBvcyA9IHBvc2l0aW9uKGV2dClcblxuICAgICAgLy8gYSBwb2ludGVyIHJlc3RpbmcgaW5zaWRlIHRoZSB0b2xlcmFuY2Ugc3F1YXJlIGtlZXBzIGJvdGggdGhlXG4gICAgICAvLyBjb29yZGluYXRlcyBhbmQgdGhlIHBlbmRpbmcgc2hvdzsgbGVhdmluZyBpdCByZXN0YXJ0cyB0aGUgd2FpdFxuICAgICAgLy8gYXJvdW5kIHdoZXJlIHRoZSBwb2ludGVyIHdlbnRcbiAgICAgIGlmIChcbiAgICAgICAgTWF0aC5hYnMocG9zLmxlZnQgLSBzZXR0bGVQb2ludC5sZWZ0KSA8PSBjdXJzb3JTZXR0bGVUb2xlcmFuY2UgJiZcbiAgICAgICAgTWF0aC5hYnMocG9zLnRvcCAtIHNldHRsZVBvaW50LnRvcCkgPD0gY3Vyc29yU2V0dGxlVG9sZXJhbmNlXG4gICAgICApIHtcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIHNldHRsZVBvaW50ID0gcG9zXG4gICAgICBzZXR0bGVTaG93KGV2dClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBlbmdhZ2VDb250YWN0KGV2dCkge1xuICAgICAgY29udGFjdFR5cGUgPSBldnQucG9pbnRlclR5cGVcblxuICAgICAgaWYgKHJlbW92ZU5vblNlbGVjdGFibGVUaW1lciAhPT0gdm9pZCAwKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChyZW1vdmVOb25TZWxlY3RhYmxlVGltZXIpXG4gICAgICAgIHJlbW92ZU5vblNlbGVjdGFibGVUaW1lciA9IHZvaWQgMFxuICAgICAgfVxuXG4gICAgICBjbGVhclNlbGVjdGlvbigpXG4gICAgICBzZXROb25TZWxlY3RhYmxlKHRydWUpXG5cbiAgICAgIGNvbnN0IHRhcmdldCA9IGFuY2hvckVsLnZhbHVlXG4gICAgICBjb25zdCBldnRzID0gWyd0b3VjaG1vdmUnLCAndG91Y2hjYW5jZWwnLCAndG91Y2hlbmQnLCAnY2xpY2snXS5tYXAoZSA9PiBbXG4gICAgICAgIHRhcmdldCxcbiAgICAgICAgZSxcbiAgICAgICAgJ2RlbGF5SGlkZScsXG4gICAgICAgICdwYXNzaXZlQ2FwdHVyZSdcbiAgICAgIF0pXG5cbiAgICAgIGFkZEV2dChhbmNob3JFdmVudHMsICd0b29sdGlwVGVtcCcsIGV2dHMpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25Qb2ludGVyZG93bihldnQpIHtcbiAgICAgIC8vIGEgc3R5bHVzIHRoYXQgd2FzIGFscmVhZHkgaG92ZXJpbmcgKHdoaWNoIHNob3dlZCB0aGUgdG9vbHRpcFxuICAgICAgLy8gdGhyb3VnaCB0aGUgaG92ZXIgcGF0aCwgc28gbm8gcG9pbnRlcmVudGVyIGZpcmVzIGFueW1vcmUpIGdldHNcbiAgICAgIC8vIHVwZ3JhZGVkIHRvIHRoZSB0b3VjaCBVWCB3aGVuIGl0IHByZXNzZXMgZG93bjsgdG91Y2ggaXMgZW5nYWdlZFxuICAgICAgLy8gYnkgaXRzIG93biBwb2ludGVyZW50ZXIgYW5kIGEgbW91c2UgcHJlc3MgbmVlZHMgbm8gY29udGFjdCBVWFxuICAgICAgaWYgKGV2dC5wb2ludGVyVHlwZSA9PT0gJ3BlbicgJiYgY29udGFjdFR5cGUgPT09IG51bGwpIHtcbiAgICAgICAgZW5nYWdlQ29udGFjdChldnQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZGVsYXlIaWRlKGV2dCkge1xuICAgICAgaWYgKGV2dC5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJyAmJiBldnQuaXNQcmltYXJ5ID09PSBmYWxzZSkgcmV0dXJuXG5cbiAgICAgIC8vIGZvY3VzIG1vdmluZyBXSVRISU4gdGhlIGFuY2hvciBpcyBub3QgYSBibHVyOyBRQnRuIGZvciBvbmVcbiAgICAgIC8vIHNodWZmbGVzIGZvY3VzIHRvIGFuIGludGVybmFsIGhlbHBlciBhZnRlciBldmVyeSBwcmVzcywgd2hpY2hcbiAgICAgIC8vIG11c3QgbmVpdGhlciBoaWRlIHRoZSB0b29sdGlwIG5vciBlbmQgYSBjb250YWN0IGludGVyYWN0aW9uXG4gICAgICBpZiAoXG4gICAgICAgIGV2dC50eXBlID09PSAnZm9jdXNvdXQnICYmXG4gICAgICAgIGFuY2hvckVsLnZhbHVlICE9PSBudWxsICYmXG4gICAgICAgIGFuY2hvckVsLnZhbHVlLmNvbnRhaW5zKGV2dC5yZWxhdGVkVGFyZ2V0KVxuICAgICAgKSB7XG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICAvLyBhIHBvaW50ZXIgbGVhdmluZyBiZWZvcmUgaXQgZXZlciBzZXR0bGVkOiBubyBzaG93IHRvIHdhaXQgZm9yXG4gICAgICAvLyBhbnltb3JlICh0aGUgaGlkZSBiZWxvdyB0YWtlcyBvdmVyIHRoZSBzaGFyZWQgdGltZXIgc2xvdClcbiAgICAgIGNsZWFuRXZ0KGFuY2hvckV2ZW50cywgJ2N1cnNvclRlbXAnKVxuXG4gICAgICBpZiAoY29udGFjdFR5cGUgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3QgbGlmdGVkUGVuID1cbiAgICAgICAgICBjb250YWN0VHlwZSA9PT0gJ3BlbicgJiZcbiAgICAgICAgICAoZXZ0LnR5cGUgPT09ICdjbGljaycgfHwgZXZ0LnR5cGUgPT09ICd0b3VjaGVuZCcpXG5cbiAgICAgICAgY29udGFjdFR5cGUgPSBudWxsXG4gICAgICAgIGNsZWFuRXZ0KGFuY2hvckV2ZW50cywgJ3Rvb2x0aXBUZW1wJylcbiAgICAgICAgY2xlYXJTZWxlY3Rpb24oKVxuICAgICAgICAvLyBkZWxheSBuZWVkZWQgb3RoZXJ3aXNlIHNlbGVjdGlvbiBzdGlsbCBvY2N1cnNcbiAgICAgICAgcmVtb3ZlTm9uU2VsZWN0YWJsZVRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgcmVtb3ZlTm9uU2VsZWN0YWJsZVRpbWVyID0gdm9pZCAwXG4gICAgICAgICAgc2V0Tm9uU2VsZWN0YWJsZShmYWxzZSlcbiAgICAgICAgfSwgMTApXG5cbiAgICAgICAgLy8gYSBsaWZ0ZWQgc3R5bHVzIGtlZXBzIGhvdmVyaW5nIHRoZSBhbmNob3IsIHNvIHRoZSB0b29sdGlwIHN0YXlzXG4gICAgICAgIC8vIHNob3duIGxpa2UgaXQgd291bGQgZm9yIGEgbW91c2U7IHBvaW50ZXJsZWF2ZSBjbG9zZXMgaXQgbGF0ZXJcbiAgICAgICAgLy8gKG9yIHJpZ2h0IGF3YXksIG9uIGEgcGVuIHRoYXQgbGVhdmVzIHRoZSBkaWdpdGl6ZXIgcmFuZ2UpXG4gICAgICAgIGlmIChsaWZ0ZWRQZW4pIHJldHVyblxuICAgICAgfVxuXG4gICAgICAvLyBzaG91bGQgcmVtb3ZlVGltZW91dCgpIGlmIHRoaXMgZ2V0cyByZW1vdmVkXG4gICAgICByZWdpc3RlclRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBoaWRlKGV2dClcbiAgICAgIH0sIHByb3BzLmhpZGVEZWxheSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkZvY3VzaW4oZXZ0KSB7XG4gICAgICBjb25zdCBlbCA9IGV2dC50YXJnZXRcbiAgICAgIGlmICghZWwpIHJldHVyblxuXG4gICAgICAvLyBvbmx5IHJlYWN0IHRvIGtleWJvYXJkIGZvY3VzLCBub3QgdG8gZm9jdXMgY29taW5nIGZyb20gYSBwb2ludGVyLFxuICAgICAgLy8gc28gdGhlIHRvb2x0aXAgZG9lc24ndCBwb3AgdXAgd2hlbiB0aGUgdGFyZ2V0IGlzIGNsaWNrZWQsIG5vclxuICAgICAgLy8gd2hlbiBhIGNsb3NpbmcgUURpYWxvZy9RTWVudSBoYW5kcyBmb2N1cyBiYWNrIHRvIHRoZSBhbmNob3JcbiAgICAgIGlmIChpc1JlZm9jdXNpbmcoKSB8fCAhZWwubWF0Y2hlcygnOmZvY3VzLXZpc2libGUnKSkgcmV0dXJuXG5cbiAgICAgIGRlbGF5U2hvdyhldnQpXG4gICAgfVxuXG4gICAgLy8gdHJpZ2dlciBvbmx5IGlmIGl0IGRvZXNuJ3QgaGF2ZSBleHRlcm5hbCBtb2RlbFxuICAgIC8vIG9yIGVsc2Ugb25seSBpZiB0aGUgbW9kZWwgY2FuIGJlIHVwZGF0ZWQgKG90aGVyd2lzZSByZXNwZWN0IHRoZSBleHRlcm5hbCBtb2RlbClcbiAgICBmdW5jdGlvbiBvbkVzY2FwZUtleShldnQpIHtcbiAgICAgIGhpZGUoZXZ0KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGNvbmZpZ3VyZUFuY2hvckVsKCkge1xuICAgICAgaWYgKHByb3BzLm5vUGFyZW50RXZlbnQgfHwgYW5jaG9yRWwudmFsdWUgPT09IG51bGwpIHJldHVyblxuXG4gICAgICAvLyBwb2ludGVyIGV2ZW50cyBjb3ZlciBtb3VzZSBob3ZlciwgcGVuIGhvdmVyIEFORCB0aGUgdG91Y2hcbiAgICAgIC8vIHByZXNzICh3aGVyZSBcImVudGVyXCIgaXMgZmluZ2VyLWRvd24gYW5kIFwibGVhdmVcIiBpcyBmaW5nZXItdXApLFxuICAgICAgLy8gc28gdGhlIHNhbWUgd2lyaW5nIHNlcnZlcyBldmVyeSBwbGF0Zm9ybSwgaHlicmlkcyBpbmNsdWRlZDtcbiAgICAgIC8vIG5vIHN5bnRoZXRpYyBtb3VzZSBldmVudCBkZWR1cCBuZWVkZWQgc2luY2Ugd2UgbmV2ZXIgbGlzdGVuIHRvIHRoZW1cbiAgICAgIGNvbnN0IGV2dHMgPSBbXG4gICAgICAgIFthbmNob3JFbC52YWx1ZSwgJ3BvaW50ZXJlbnRlcicsICdkZWxheVNob3cnLCAncGFzc2l2ZSddLFxuICAgICAgICBbYW5jaG9yRWwudmFsdWUsICdwb2ludGVyZG93bicsICdvblBvaW50ZXJkb3duJywgJ3Bhc3NpdmUnXSxcbiAgICAgICAgW2FuY2hvckVsLnZhbHVlLCAncG9pbnRlcmxlYXZlJywgJ2RlbGF5SGlkZScsICdwYXNzaXZlJ10sXG4gICAgICAgIFthbmNob3JFbC52YWx1ZSwgJ2ZvY3VzaW4nLCAnb25Gb2N1c2luJywgJ3Bhc3NpdmUnXSxcbiAgICAgICAgW2FuY2hvckVsLnZhbHVlLCAnZm9jdXNvdXQnLCAnZGVsYXlIaWRlJywgJ3Bhc3NpdmUnXVxuICAgICAgXVxuXG4gICAgICBhZGRFdnQoYW5jaG9yRXZlbnRzLCAnYW5jaG9yJywgZXZ0cylcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXROb25TZWxlY3RhYmxlKHN0YXRlKSB7XG4gICAgICBpZiAoaGFzTm9uU2VsZWN0YWJsZSA9PT0gc3RhdGUpIHJldHVyblxuXG4gICAgICBoYXNOb25TZWxlY3RhYmxlID0gc3RhdGVcbiAgICAgIG5vblNlbGVjdGFibGVDb3VudCArPSBzdGF0ZSA/IDEgOiAtMVxuICAgICAgZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QudG9nZ2xlKCdub24tc2VsZWN0YWJsZScsIG5vblNlbGVjdGFibGVDb3VudCA+IDApXG5cbiAgICAgIGlmICghc3RhdGUgJiYgcmVtb3ZlTm9uU2VsZWN0YWJsZVRpbWVyICE9PSB2b2lkIDApIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHJlbW92ZU5vblNlbGVjdGFibGVUaW1lcilcbiAgICAgICAgcmVtb3ZlTm9uU2VsZWN0YWJsZVRpbWVyID0gdm9pZCAwXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gYWRkQXJpYURlc2NyaXB0aW9uKCkge1xuICAgICAgY29uc3QgZWwgPSBhbmNob3JFbC52YWx1ZSxcbiAgICAgICAgaWQgPSBnZXRUb29sdGlwSWQoKVxuXG4gICAgICBpZiAoZWwgPT09IG51bGwgfHwgaWQgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgICAgIGNvbnN0IGlkcyA9IChlbC5nZXRBdHRyaWJ1dGUoJ2FyaWEtZGVzY3JpYmVkYnknKSB8fCAnJylcbiAgICAgICAgLnNwbGl0KC9cXHMrLylcbiAgICAgICAgLmZpbHRlcihCb29sZWFuKVxuXG4gICAgICBkZXNjcmliZWRCeSA9IHsgZWwsIGlkLCBhZGRlZDogIWlkcy5pbmNsdWRlcyhpZCkgfVxuXG4gICAgICBpZiAoZGVzY3JpYmVkQnkuYWRkZWQpIHtcbiAgICAgICAgaWRzLnB1c2goaWQpXG4gICAgICAgIGVsLnNldEF0dHJpYnV0ZSgnYXJpYS1kZXNjcmliZWRieScsIGlkcy5qb2luKCcgJykpXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVtb3ZlQXJpYURlc2NyaXB0aW9uKCkge1xuICAgICAgaWYgKGRlc2NyaWJlZEJ5Py5hZGRlZCA9PT0gdHJ1ZSkge1xuICAgICAgICBjb25zdCB7IGVsLCBpZCB9ID0gZGVzY3JpYmVkQnksXG4gICAgICAgICAgdmFsdWUgPSAoZWwuZ2V0QXR0cmlidXRlKCdhcmlhLWRlc2NyaWJlZGJ5JykgfHwgJycpXG4gICAgICAgICAgICAuc3BsaXQoL1xccysvKVxuICAgICAgICAgICAgLmZpbHRlcihlbnRyeSA9PiBlbnRyeSAhPT0gJycgJiYgZW50cnkgIT09IGlkKVxuXG4gICAgICAgIGlmICh2YWx1ZS5sZW5ndGggPT09IDApIGVsLnJlbW92ZUF0dHJpYnV0ZSgnYXJpYS1kZXNjcmliZWRieScpXG4gICAgICAgIGVsc2UgZWwuc2V0QXR0cmlidXRlKCdhcmlhLWRlc2NyaWJlZGJ5JywgdmFsdWUuam9pbignICcpKVxuICAgICAgfVxuXG4gICAgICBkZXNjcmliZWRCeSA9IHZvaWQgMFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFRvb2x0aXBDb250ZW50KCkge1xuICAgICAgcmV0dXJuIHNob3dpbmcudmFsdWVcbiAgICAgICAgPyBoKFxuICAgICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIC4uLmF0dHJzLFxuICAgICAgICAgICAgICBpZDogZ2V0VG9vbHRpcElkKCksXG4gICAgICAgICAgICAgIHJlZjogaW5uZXJSZWYsXG4gICAgICAgICAgICAgIGNsYXNzOiBbXG4gICAgICAgICAgICAgICAgJ3EtdG9vbHRpcCBxLXRvb2x0aXAtLXN0eWxlIG5vLXBvaW50ZXItZXZlbnRzJyArXG4gICAgICAgICAgICAgICAgICAocG9zRW5naW5lLnZpYUNzc0FuY2hvciA/ICcnIDogJyBxLXBvc2l0aW9uLWVuZ2luZScpLFxuICAgICAgICAgICAgICAgIGF0dHJzLmNsYXNzXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIHN0eWxlOiBbXG4gICAgICAgICAgICAgICAgYXR0cnMuc3R5bGUsXG4gICAgICAgICAgICAgICAgdHJhbnNpdGlvblN0eWxlKCksXG4gICAgICAgICAgICAgICAgcG9zRW5naW5lLnBvc2l0aW9uU3R5bGUudmFsdWVcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgcm9sZTogJ3Rvb2x0aXAnXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgICAgICApXG4gICAgICAgIDogbnVsbFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHJlbmRlclBvcnRhbENvbnRlbnQoKSB7XG4gICAgICByZXR1cm4gaChUcmFuc2l0aW9uLCB0cmFuc2l0aW9uUHJvcHMoKSwgZ2V0VG9vbHRpcENvbnRlbnQpXG4gICAgfVxuXG4gICAgb25CZWZvcmVVbm1vdW50KCgpID0+IHtcbiAgICAgIGFuY2hvckNsZWFudXAoZmFsc2UpXG4gICAgfSlcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24odm0ucHJveHksIHsgdXBkYXRlUG9zaXRpb246IHBvc0VuZ2luZS51cGRhdGVQb3NpdGlvbiB9KVxuXG4gICAgcmV0dXJuIHJlbmRlclBvcnRhbFxuICB9XG59KVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBMkNBLElBQUkscUJBQXFCO0FBT3pCLE1BQU0sb0JBQW9CO0FBQzFCLE1BQU0sd0JBQXdCO0FBSzlCLFNBQVMsaUJBQWlCLEtBQUs7QUFDN0IsU0FDRSxJQUFJLGdCQUFnQixXQUNuQixJQUFJLGdCQUFnQixTQUFTLElBQUksWUFBWTtBQUVsRDtBQUVBLE1BQUEsV0FBNkIsZ0NBQWdCO0FBQUEsRUFDM0MsTUFBTTtBQUFBLEVBRU4sY0FBYztBQUFBLEVBRWQsT0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBQ0gsR0FBRztBQUFBLElBRUgsV0FBVztBQUFBLE1BQ1QsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUNJLFVBQVU7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJQUNmO0FBQUEsSUFFSSxnQkFBZ0I7QUFBQSxNQUNkLEdBQUcsbUJBQW1CO0FBQUEsTUFDdEIsU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUNJLGdCQUFnQjtBQUFBLE1BQ2QsR0FBRyxtQkFBbUI7QUFBQSxNQUN0QixTQUFTO0FBQUEsSUFDZjtBQUFBLElBRUksUUFBUTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsV0FBVztBQUFBLElBQ2pCO0FBQUEsSUFDSSxNQUFNO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsSUFDakI7QUFBQSxJQUNJLFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLFNBQVMsTUFBTSxDQUFDLElBQUksRUFBRTtBQUFBLE1BQ3RCLFdBQVc7QUFBQSxJQUNqQjtBQUFBLElBRUksZ0JBQWdCO0FBQUEsSUFFaEIsT0FBTztBQUFBLE1BQ0wsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ2Y7QUFBQSxJQUVJLFdBQVc7QUFBQSxNQUNULE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxJQUNmO0FBQUEsSUFFSSxZQUFZO0FBQUEsRUFDaEI7QUFBQSxFQUVFLE9BQU8sQ0FBQyxHQUFHLG1CQUFtQjtBQUFBLEVBRTlCLE1BQU0sT0FBTyxFQUFFLE9BQU8sTUFBTSxNQUFLLEdBQUk7QUFDbkMsUUFBSSwwQkFDRixtQkFBbUIsT0FJbkIsY0FBYyxNQUdkLGNBQWMsTUFDZDtBQUVGLFVBQU0sS0FBSyxtQkFBa0I7QUFDN0IsVUFBTSxLQUFLLFVBQVM7QUFFcEIsVUFBTSxXQUFXLFdBQVcsSUFBSTtBQUNoQyxVQUFNLFVBQVUsSUFBSSxLQUFLO0FBQ3pCLFVBQU0sWUFBWSxNQUFLO0FBR3ZCLGFBQVMsZUFBZTtBQUN0QixhQUFPLE1BQU0sTUFBTSxVQUFVO0FBQUEsSUFDL0I7QUFFQSxVQUFNLGVBQWU7QUFBQSxNQUFTLE1BQzVCLGNBQWMsTUFBTSxRQUFRLEdBQUcsS0FBSyxHQUFHO0FBQUEsSUFDN0M7QUFDSSxVQUFNLGFBQWEsU0FBUyxNQUFNLGNBQWMsTUFBTSxNQUFNLEdBQUcsS0FBSyxHQUFHLENBQUM7QUFDeEUsVUFBTSxvQkFBb0IsU0FBUyxNQUFNLENBQUMsTUFBTSxVQUFVO0FBRzFELFVBQU0sRUFBRSxpQkFBaUIsY0FBYSxJQUFLLFdBQVU7QUFDckQsVUFBTSxFQUFFLDBCQUEwQixpQkFBaUIsS0FBSztBQUN4RCxVQUFNLEVBQUUsaUJBQWlCLGdCQUFlLElBQUssY0FBYyxLQUFLO0FBRWhFLFVBQU0sRUFBRSxVQUFVLFNBQVMsYUFBWSxJQUFLLFVBQVU7QUFBQSxNQUNwRDtBQUFBLE1BQ0E7QUFBQSxJQUNOLENBQUs7QUFFRCxVQUFNLEVBQUUsTUFBTSxLQUFJLElBQUssZUFBZTtBQUFBLE1BQ3BDO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsZ0JBQWdCO0FBQUEsSUFDdEIsQ0FBSztBQUVELFdBQU8sT0FBTyxjQUFjO0FBQUEsTUFDMUI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDTixDQUFLO0FBRUQsVUFBTSxFQUFFLFlBQVksWUFBWSxhQUFZLElBQUs7QUFBQSxNQUMvQztBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ047QUFFSSxVQUFNLEVBQUUsY0FBYyxXQUFVLElBQUssUUFBTztBQUM1QyxVQUFNLFlBQVksa0JBQWtCO0FBQUEsTUFDbEM7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQTtBQUFBO0FBQUEsTUFHQSxjQUFjO0FBQUEsSUFDcEIsQ0FBSztBQU9EO0FBQUEsTUFDRTtBQUFBO0FBQUE7QUFBQSxTQUdHLE1BQU0sZUFBZSxRQUFRLE1BQU0scUJBQXFCLE1BQ3pELFFBQVEsVUFBVSxRQUNsQixNQUFNLGVBQWU7QUFBQTtBQUFBLE1BQ3ZCLFNBQU87QUFDTCxjQUFNLEtBQUssUUFBUSxPQUFPLGVBQWU7QUFDekMsV0FBRyxXQUFXO0FBQUEsTUFDaEI7QUFBQSxJQUNOO0FBRUksYUFBUyxXQUFXLEtBQUs7QUFDdkIsb0JBQWE7QUFDYixlQUFTLGNBQWMsWUFBWTtBQUVuQyxpQkFBVTtBQUNWLHlCQUFrQjtBQUtsQixnQkFBVSxXQUFXLE1BQU0saUJBQWlCLE1BQU0sTUFBTTtBQUd4RCxtQkFBYSxVQUFVLFVBQVU7QUFFakMsNEJBQXNCLE1BQU07QUFDMUIsbUJBQVcsSUFBSTtBQUNmLGFBQUssUUFBUSxHQUFHO0FBQUEsTUFDbEIsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFdBQVcsS0FBSztBQUN2QixvQkFBYTtBQUNiLGlCQUFVO0FBQ1YsaUJBQVU7QUFDVixvQkFBYyxJQUFJO0FBRWxCLDRCQUFzQixNQUFNO0FBQzFCLG1CQUFXLElBQUk7QUFDZixrQkFBVSxjQUFjLEtBQUs7QUFDN0IsYUFBSyxRQUFRLEdBQUc7QUFBQSxNQUNsQixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsY0FBYyxrQkFBa0I7QUFDdkMsZ0JBQVUsY0FBYyxnQkFBZ0I7QUFFeEMsc0JBQWdCLFdBQVc7QUFDM0Isb0JBQWM7QUFDZCxlQUFTLGNBQWMsYUFBYTtBQUNwQyxlQUFTLGNBQWMsWUFBWTtBQUNuQyw0QkFBcUI7QUFDckIsdUJBQWlCLEtBQUs7QUFBQSxJQUN4QjtBQUVBLGFBQVMsVUFBVSxLQUFLO0FBS3RCLFVBQUksSUFBSSxnQkFBZ0IsV0FBVyxJQUFJLGNBQWMsTUFBTztBQUU1RCxZQUFNLFVBQVUsaUJBQWlCLEdBQUc7QUFFcEMsVUFBSSxTQUFTO0FBQ1gsc0JBQWMsR0FBRztBQUFBLE1BQ25CO0FBS0EsVUFBSSxNQUFNLGtCQUFrQixDQUFDLFNBQVM7QUFDcEMsY0FBTSxNQUFNLFNBQVMsR0FBRztBQUV4QixZQUFJLElBQUksU0FBUyxRQUFRO0FBQ3ZCLHdCQUFjO0FBRWQsaUJBQU8sY0FBYyxjQUFjO0FBQUEsWUFDakMsQ0FBQyxTQUFTLE9BQU8sZUFBZSxnQkFBZ0IsU0FBUztBQUFBLFVBQ3JFLENBQVc7QUFFRCxxQkFBVyxHQUFHO0FBQ2Q7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUVBLHNCQUFnQixNQUFNO0FBQ3BCLGFBQUssR0FBRztBQUFBLE1BQ1YsR0FBRyxNQUFNLEtBQUs7QUFBQSxJQUNoQjtBQUVBLGFBQVMsV0FBVyxLQUFLO0FBR3ZCO0FBQUEsUUFDRSxNQUFNO0FBQ0osZUFBSyxHQUFHO0FBQUEsUUFDVjtBQUFBLFFBQ0EsS0FBSyxJQUFJLE1BQU0sT0FBTyxpQkFBaUI7QUFBQSxNQUMvQztBQUFBLElBQ0k7QUFFQSxhQUFTLGFBQWEsS0FBSztBQUN6QixZQUFNLE1BQU0sU0FBUyxHQUFHO0FBS3hCLFVBQ0UsS0FBSyxJQUFJLElBQUksT0FBTyxZQUFZLElBQUksS0FBSyx5QkFDekMsS0FBSyxJQUFJLElBQUksTUFBTSxZQUFZLEdBQUcsS0FBSyx1QkFDdkM7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxvQkFBYztBQUNkLGlCQUFXLEdBQUc7QUFBQSxJQUNoQjtBQUVBLGFBQVMsY0FBYyxLQUFLO0FBQzFCLG9CQUFjLElBQUk7QUFFbEIsVUFBSSw2QkFBNkIsUUFBUTtBQUN2QyxxQkFBYSx3QkFBd0I7QUFDckMsbUNBQTJCO0FBQUEsTUFDN0I7QUFFQSxxQkFBYztBQUNkLHVCQUFpQixJQUFJO0FBRXJCLFlBQU0sU0FBUyxTQUFTO0FBQ3hCLFlBQU0sT0FBTyxDQUFDLGFBQWEsZUFBZSxZQUFZLE9BQU8sRUFBRSxJQUFJLE9BQUs7QUFBQSxRQUN0RTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ1IsQ0FBTztBQUVELGFBQU8sY0FBYyxlQUFlLElBQUk7QUFBQSxJQUMxQztBQUVBLGFBQVMsY0FBYyxLQUFLO0FBSzFCLFVBQUksSUFBSSxnQkFBZ0IsU0FBUyxnQkFBZ0IsTUFBTTtBQUNyRCxzQkFBYyxHQUFHO0FBQUEsTUFDbkI7QUFBQSxJQUNGO0FBRUEsYUFBUyxVQUFVLEtBQUs7QUFDdEIsVUFBSSxJQUFJLGdCQUFnQixXQUFXLElBQUksY0FBYyxNQUFPO0FBSzVELFVBQ0UsSUFBSSxTQUFTLGNBQ2IsU0FBUyxVQUFVLFFBQ25CLFNBQVMsTUFBTSxTQUFTLElBQUksYUFBYSxHQUN6QztBQUNBO0FBQUEsTUFDRjtBQUlBLGVBQVMsY0FBYyxZQUFZO0FBRW5DLFVBQUksZ0JBQWdCLE1BQU07QUFDeEIsY0FBTSxZQUNKLGdCQUFnQixVQUNmLElBQUksU0FBUyxXQUFXLElBQUksU0FBUztBQUV4QyxzQkFBYztBQUNkLGlCQUFTLGNBQWMsYUFBYTtBQUNwQyx1QkFBYztBQUVkLG1DQUEyQixXQUFXLE1BQU07QUFDMUMscUNBQTJCO0FBQzNCLDJCQUFpQixLQUFLO0FBQUEsUUFDeEIsR0FBRyxFQUFFO0FBS0wsWUFBSSxVQUFXO0FBQUEsTUFDakI7QUFHQSxzQkFBZ0IsTUFBTTtBQUNwQixhQUFLLEdBQUc7QUFBQSxNQUNWLEdBQUcsTUFBTSxTQUFTO0FBQUEsSUFDcEI7QUFFQSxhQUFTLFVBQVUsS0FBSztBQUN0QixZQUFNLEtBQUssSUFBSTtBQUNmLFVBQUksQ0FBQyxHQUFJO0FBS1QsVUFBSSxhQUFZLEtBQU0sQ0FBQyxHQUFHLFFBQVEsZ0JBQWdCLEVBQUc7QUFFckQsZ0JBQVUsR0FBRztBQUFBLElBQ2Y7QUFJQSxhQUFTLFlBQVksS0FBSztBQUN4QixXQUFLLEdBQUc7QUFBQSxJQUNWO0FBRUEsYUFBUyxvQkFBb0I7QUFDM0IsVUFBSSxNQUFNLGlCQUFpQixTQUFTLFVBQVUsS0FBTTtBQU1wRCxZQUFNLE9BQU87QUFBQSxRQUNYLENBQUMsU0FBUyxPQUFPLGdCQUFnQixhQUFhLFNBQVM7QUFBQSxRQUN2RCxDQUFDLFNBQVMsT0FBTyxlQUFlLGlCQUFpQixTQUFTO0FBQUEsUUFDMUQsQ0FBQyxTQUFTLE9BQU8sZ0JBQWdCLGFBQWEsU0FBUztBQUFBLFFBQ3ZELENBQUMsU0FBUyxPQUFPLFdBQVcsYUFBYSxTQUFTO0FBQUEsUUFDbEQsQ0FBQyxTQUFTLE9BQU8sWUFBWSxhQUFhLFNBQVM7QUFBQSxNQUMzRDtBQUVNLGFBQU8sY0FBYyxVQUFVLElBQUk7QUFBQSxJQUNyQztBQUVBLGFBQVMsaUJBQWlCLE9BQU87QUFDL0IsVUFBSSxxQkFBcUIsTUFBTztBQUVoQyx5QkFBbUI7QUFDbkIsNEJBQXNCLFFBQVEsSUFBSTtBQUNsQyxlQUFTLEtBQUssVUFBVSxPQUFPLGtCQUFrQixxQkFBcUIsQ0FBQztBQUV2RSxVQUFJLENBQUMsU0FBUyw2QkFBNkIsUUFBUTtBQUNqRCxxQkFBYSx3QkFBd0I7QUFDckMsbUNBQTJCO0FBQUEsTUFDN0I7QUFBQSxJQUNGO0FBRUEsYUFBUyxxQkFBcUI7QUFDNUIsWUFBTSxLQUFLLFNBQVMsT0FDbEIsS0FBSyxhQUFZO0FBRW5CLFVBQUksT0FBTyxRQUFRLE9BQU8sT0FBUTtBQUVsQyxZQUFNLE9BQU8sR0FBRyxhQUFhLGtCQUFrQixLQUFLLElBQ2pELE1BQU0sS0FBSyxFQUNYLE9BQU8sT0FBTztBQUVqQixvQkFBYyxFQUFFLElBQUksSUFBSSxPQUFPLENBQUMsSUFBSSxTQUFTLEVBQUUsRUFBQztBQUVoRCxVQUFJLFlBQVksT0FBTztBQUNyQixZQUFJLEtBQUssRUFBRTtBQUNYLFdBQUcsYUFBYSxvQkFBb0IsSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUFBLE1BQ25EO0FBQUEsSUFDRjtBQUVBLGFBQVMsd0JBQXdCO0FBQy9CLFVBQUksYUFBYSxVQUFVLE1BQU07QUFDL0IsY0FBTSxFQUFFLElBQUksR0FBRSxJQUFLLGFBQ2pCLFNBQVMsR0FBRyxhQUFhLGtCQUFrQixLQUFLLElBQzdDLE1BQU0sS0FBSyxFQUNYLE9BQU8sV0FBUyxVQUFVLE1BQU0sVUFBVSxFQUFFO0FBRWpELFlBQUksTUFBTSxXQUFXLEVBQUcsSUFBRyxnQkFBZ0Isa0JBQWtCO0FBQUEsWUFDeEQsSUFBRyxhQUFhLG9CQUFvQixNQUFNLEtBQUssR0FBRyxDQUFDO0FBQUEsTUFDMUQ7QUFFQSxvQkFBYztBQUFBLElBQ2hCO0FBRUEsYUFBUyxvQkFBb0I7QUFDM0IsYUFBTyxRQUFRLFFBQ1g7QUFBQSxRQUNFO0FBQUEsUUFDQTtBQUFBLFVBQ0UsR0FBRztBQUFBLFVBQ0gsSUFBSSxhQUFZO0FBQUEsVUFDaEIsS0FBSztBQUFBLFVBQ0wsT0FBTztBQUFBLFlBQ0wsa0RBQ0csVUFBVSxlQUFlLEtBQUs7QUFBQSxZQUNqQyxNQUFNO0FBQUEsVUFDdEI7QUFBQSxVQUNjLE9BQU87QUFBQSxZQUNMLE1BQU07QUFBQSxZQUNOLGdCQUFlO0FBQUEsWUFDZixVQUFVLGNBQWM7QUFBQSxVQUN4QztBQUFBLFVBQ2MsTUFBTTtBQUFBLFFBQ3BCO0FBQUEsUUFDWSxNQUFNLE1BQU0sT0FBTztBQUFBLE1BQy9CLElBQ1U7QUFBQSxJQUNOO0FBRUEsYUFBUyxzQkFBc0I7QUFDN0IsYUFBTyxFQUFFLFlBQVksZ0JBQWUsR0FBSSxpQkFBaUI7QUFBQSxJQUMzRDtBQUVBLG9CQUFnQixNQUFNO0FBQ3BCLG9CQUFjLEtBQUs7QUFBQSxJQUNyQixDQUFDO0FBR0QsV0FBTyxPQUFPLEdBQUcsT0FBTyxFQUFFLGdCQUFnQixVQUFVLGVBQWMsQ0FBRTtBQUVwRSxXQUFPO0FBQUEsRUFDVDtBQUNGLENBQUM7IiwieF9nb29nbGVfaWdub3JlTGlzdCI6WzBdfQ==
