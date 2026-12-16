import { a4 as defineComponent, r as ref, e as computed, aa as createElementBlock, C as watch, k as onMounted, a7 as openBlock, aG as renderSlot, a6 as createBlock, a9 as createCommentVNode, ba as unref, ay as normalizeClass, au as createBaseVNode, al as withModifiers, bb as createStaticVNode, bc as BaseModel, u as useProjectStore, a5 as _export_sfc, aj as createTextVNode, af as createVNode, ak as toDisplayString, a8 as withCtx, aB as QInput, aC as withKeys } from "./index-Df3EhI8O.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
const Y = { class: "controll" }, $ = { class: "controll__item controll__item--circle" }, U = { class: "controll__pan controll__item--circle__inner" }, X = { class: "controll__pan__up controll__item--circle__inner__up" }, W = { class: "controll__pan__right controll__item--circle__inner__right" }, j = { class: "controll__pan__down controll__item--circle__inner__down" }, H = { class: "controll__pan__left controll__item--circle__inner__left" }, I = { class: "controll__home controll__item controll__item--list-item" }, O = { class: "controll__zoom-in controll__item controll__item--list-item" }, V = { class: "controll__zoom-in controll__item controll__item--list-item" }, K = /* @__PURE__ */ defineComponent({
  __name: "ControlButtons",
  emits: [
    // "pandown", "panup", "zoomdown", "zoomup", "home", 
    "buttondown",
    "buttonup"
  ],
  setup(t, { emit: i }) {
    const l = i;
    function u(a, e) {
      l("buttondown", {
        key: e
      });
    }
    function n(a, e) {
      l("buttonup", {
        key: e
      });
    }
    return (a, e) => (openBlock(), createElementBlock("div", {
      id: "v-zoomable-control-btns",
      class: "controll__buttons",
      onDblclick: e[31] || (e[31] = withModifiers(() => {
      }, ["stop"])),
      onMousedown: e[32] || (e[32] = withModifiers(() => {
      }, ["stop"]))
    }, [
      createBaseVNode("ul", Y, [
        createBaseVNode("li", $, [
          createBaseVNode("ul", U, [
            createBaseVNode("li", X, [
              createBaseVNode("a", {
                onPointerdown: e[0] || (e[0] = (o) => u(o, "pan-up")),
                onPointerup: e[1] || (e[1] = (o) => n(o, "pan-up")),
                onPointercancel: e[2] || (e[2] = (o) => n(o, "pan-up")),
                onPointerleave: e[3] || (e[3] = (o) => n(o, "pan-up")),
                onContextmenu: e[4] || (e[4] = withModifiers(() => {
                }, ["prevent"]))
              }, e[33] || (e[33] = [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  class: "feather feather-chevron-up"
                }, [
                  createBaseVNode("polyline", { points: "18 15 12 9 6 15" })
                ], -1)
              ]), 32)
            ]),
            createBaseVNode("li", W, [
              createBaseVNode("a", {
                onPointerdown: e[5] || (e[5] = (o) => u(o, "pan-right")),
                onPointerup: e[6] || (e[6] = (o) => n(o, "pan-right")),
                onPointercancel: e[7] || (e[7] = (o) => n(o, "pan-right")),
                onPointerleave: e[8] || (e[8] = (o) => n(o, "pan-right")),
                onContextmenu: e[9] || (e[9] = withModifiers(() => {
                }, ["prevent"]))
              }, e[34] || (e[34] = [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  class: "feather feather-chevron-right"
                }, [
                  createBaseVNode("polyline", { points: "9 18 15 12 9 6" })
                ], -1)
              ]), 32)
            ]),
            createBaseVNode("li", j, [
              createBaseVNode("a", {
                onPointerdown: e[10] || (e[10] = (o) => u(o, "pan-down")),
                onPointerup: e[11] || (e[11] = (o) => n(o, "pan-down")),
                onPointercancel: e[12] || (e[12] = (o) => n(o, "pan-down")),
                onPointerleave: e[13] || (e[13] = (o) => n(o, "pan-down")),
                onContextmenu: e[14] || (e[14] = withModifiers(() => {
                }, ["prevent"]))
              }, e[35] || (e[35] = [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  class: "feather feather-chevron-down"
                }, [
                  createBaseVNode("polyline", { points: "6 9 12 15 18 9" })
                ], -1)
              ]), 32)
            ]),
            createBaseVNode("li", H, [
              createBaseVNode("a", {
                onPointerdown: e[15] || (e[15] = (o) => u(o, "pan-left")),
                onPointercancel: e[16] || (e[16] = (o) => n(o, "pan-left")),
                onPointerup: e[17] || (e[17] = (o) => n(o, "pan-left")),
                onPointerleave: e[18] || (e[18] = (o) => n(o, "pan-left")),
                onContextmenu: e[19] || (e[19] = withModifiers(() => {
                }, ["prevent"]))
              }, e[36] || (e[36] = [
                createBaseVNode("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  class: "feather feather-chevron-left"
                }, [
                  createBaseVNode("polyline", { points: "15 18 9 12 15 6" })
                ], -1)
              ]), 32)
            ])
          ])
        ]),
        createBaseVNode("li", I, [
          createBaseVNode("a", {
            onPointerdown: e[20] || (e[20] = (o) => u(o, "home"))
          }, e[37] || (e[37] = [
            createStaticVNode('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-minimize-2" data-v-3ba139de><polyline points="4 14 10 14 10 20" data-v-3ba139de></polyline><polyline points="20 10 14 10 14 4" data-v-3ba139de></polyline><line x1="14" y1="10" x2="21" y2="3" data-v-3ba139de></line><line x1="3" y1="21" x2="10" y2="14" data-v-3ba139de></line></svg>', 1)
          ]), 32)
        ]),
        createBaseVNode("li", O, [
          createBaseVNode("a", {
            onPointerdown: e[21] || (e[21] = (o) => u(o, "zoom-in")),
            onPointerup: e[22] || (e[22] = (o) => n(o, "zoom-in")),
            onPointercancel: e[23] || (e[23] = (o) => n(o, "zoom-in")),
            onPointerleave: e[24] || (e[24] = (o) => n(o, "zoom-in")),
            onContextmenu: e[25] || (e[25] = withModifiers(() => {
            }, ["prevent"]))
          }, e[38] || (e[38] = [
            createStaticVNode('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-zoom-in" data-v-3ba139de><circle cx="11" cy="11" r="8" data-v-3ba139de></circle><line x1="21" y1="21" x2="16.65" y2="16.65" data-v-3ba139de></line><line x1="11" y1="8" x2="11" y2="14" data-v-3ba139de></line><line x1="8" y1="11" x2="14" y2="11" data-v-3ba139de></line></svg>', 1)
          ]), 32)
        ]),
        createBaseVNode("li", V, [
          createBaseVNode("a", {
            onPointerdown: e[26] || (e[26] = (o) => u(o, "zoom-out")),
            onPointerup: e[27] || (e[27] = (o) => n(o, "zoom-out")),
            onPointercancel: e[28] || (e[28] = (o) => n(o, "zoom-out")),
            onPointerleave: e[29] || (e[29] = (o) => n(o, "zoom-out")),
            onContextmenu: e[30] || (e[30] = withModifiers(() => {
            }, ["prevent"]))
          }, e[39] || (e[39] = [
            createBaseVNode("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              class: "feather feather-zoom-out"
            }, [
              createBaseVNode("circle", {
                cx: "11",
                cy: "11",
                r: "8"
              }),
              createBaseVNode("line", {
                x1: "21",
                y1: "21",
                x2: "16.65",
                y2: "16.65"
              }),
              createBaseVNode("line", {
                x1: "8",
                y1: "11",
                x2: "14",
                y2: "11"
              })
            ], -1)
          ]), 32)
        ])
      ])
    ], 32));
  }
}), C = (t, i) => {
  const l = t.__vccOpts || t;
  for (const [u, n] of i)
    l[u] = n;
  return l;
}, q = /* @__PURE__ */ C(K, [["__scopeId", "data-v-3ba139de"]]);
function R() {
  let t = 0;
  function i(u, n, a, e) {
    u(), t = window.setTimeout(() => {
      t = window.setInterval(() => {
        n();
      }, e);
    }, a);
  }
  function l() {
    t && (window.clearInterval(t), t = 0);
  }
  return {
    startHold: i,
    clearHold: l
  };
}
const g = "control-btn";
function A({
  props: t,
  transform: i
}) {
  let l = R();
  function u(d) {
    l.startHold(
      () => {
        i.changeZoom(d * t.buttonZoomStep * 0.5, g);
      },
      () => {
        i.changeZoom(d * t.buttonZoomStep * 0.5, g);
      },
      300,
      50
    );
  }
  function n(d) {
    if (!t.disabled)
      switch (d.key) {
        case "home":
          o();
          break;
        case "zoom-in":
          u(1);
          break;
        case "zoom-out":
          u(-1);
          break;
        case "pan-left":
          e({ x: 1, y: 0 });
          break;
        case "pan-right":
          e({ x: -1, y: 0 });
          break;
        case "pan-up":
          e({ x: 0, y: 1 });
          break;
        case "pan-down":
          e({ x: 0, y: -1 });
          break;
      }
  }
  function a(d) {
    l.clearHold();
  }
  function e(d) {
    l.startHold(() => {
      i.changePan(d.x * t.buttonPanStep, d.y * t.buttonPanStep, g);
    }, () => {
      i.changePan(d.x * t.buttonPanStep, d.y * t.buttonPanStep, g);
    }, 300, 50);
  }
  function o() {
    i.goHome(g);
  }
  return {
    onButtonDown: n,
    onButtonUp: a
  };
}
function F({
  props: t,
  transform: i
}) {
  let l = {
    x: 0,
    y: 0
  };
  function u(e) {
    t.disabled || e.pointerType !== "mouse" || !t.mouseEnabled || (l = {
      x: e.clientX,
      y: e.clientY
    }, document.addEventListener("pointermove", a, { passive: false }), document.addEventListener("pointerup", function(o) {
      document.removeEventListener("pointermove", a);
    }), document.addEventListener("pointerleave", function(o) {
      document.removeEventListener("pointermove", a);
    }), document.addEventListener("pointercancel", function(o) {
      document.removeEventListener("pointermove", a);
    }));
  }
  function n(e) {
    if (t.disabled || !t.dblClickEnabled || !t.zoomEnabled) return;
    const o = { x: e.clientX, y: e.clientY };
    i.changeZoom(t.dblClickZoomStep, "dblClick", o);
  }
  function a(e) {
    if (t.disabled || !t.panEnabled || e.pointerType !== "mouse" || !t.mouseEnabled) return;
    let o = {
      x: e.clientX - l.x,
      y: e.clientY - l.y
    };
    i.changePan(o.x, o.y, e.pointerType), l = {
      x: e.clientX,
      y: e.clientY
    }, e.preventDefault();
  }
  return {
    onPointerDown: u,
    onDblClick: n
  };
}
function G({
  props: t,
  transform: i
}) {
  let l = ref({}), u = ref(0), n = null;
  function a(d) {
    if (t.disabled || !t.touchEnabled || !t.panEnabled && !t.zoomEnabled || (d.preventDefault(), d.touches.length < 1)) return;
    const s = d.touches.item(0);
    if (!s) return;
    let f = 0, m = { x: s.clientX, y: s.clientY };
    if (d.touches.length === 2) {
      const r = d.touches.item(1);
      let p = e({
        x: s ? s.clientX : 0,
        y: s ? s.clientY : 0
      }, {
        x: r ? r.clientX : 0,
        y: r ? r.clientY : 0
      });
      u.value <= 0 ? (u.value = p.distance, f = 0) : (f = p.distance / u.value * i.zoom.value - i.zoom.value, u.value = p.distance), m = p.center;
    }
    if (t.zoomEnabled && i.changeZoom(f, "touch", m), n === null) {
      n = {
        x: m.x,
        y: m.y
      };
      return;
    }
    const v = {
      x: m.x - n.x,
      y: m.y - n.y
    };
    t.panEnabled && i.changePan(v.x, v.y, "touch"), n = {
      x: m.x,
      y: m.y
    };
  }
  function e(d, s) {
    let f = Math.sqrt(Math.pow(d.x - s.x, 2) + Math.pow(d.y - s.y, 2)), m = { x: (d.x + s.x) / 2, y: (d.y + s.y) / 2 };
    return {
      distance: f,
      center: m
    };
  }
  function o(d) {
    t.disabled || !t.touchEnabled || (n = null, document.addEventListener("touchmove", a, { passive: false }), document.addEventListener("touchend", function(s) {
      d.touches.length < 2 && (u.value = -1), document.removeEventListener("touchmove", a);
    }));
  }
  return {
    onTouchStart: o,
    touchCount: computed(() => Object.keys(l.value).length)
  };
}
function J({
  props: t,
  onChange: i,
  container: l,
  target: u
}) {
  const n = ref({ x: 0, y: 0 }), a = ref(0);
  onMounted(() => {
    a.value = t.minZoom, n.value = {
      x: t.pan != null ? t.pan.x : t.initialPanX,
      y: t.pan != null ? t.pan.y : t.initialPanY
    }, t.zoom ? a.value = t.zoom : t.initialZoom >= t.minZoom && t.initialZoom <= t.maxZoom && (a.value = t.initialZoom);
  }), watch(
    () => t.zoom,
    () => {
      isNaN(t.zoom) || (a.value = t.zoom);
    }
  ), watch(
    () => t.pan,
    () => {
      t.pan && (n.value.x = t.pan.x, n.value.y = t.pan.y);
    },
    { deep: true }
  );
  function e(s, f, m) {
    if (isNaN(s) || s === 0) return;
    const v = a.value;
    let r = a.value + s;
    if (r > t.maxZoom ? r = t.maxZoom : r < t.minZoom && (r = t.minZoom), Math.abs(v - r) < 1e-4) return;
    if (a.value = r, t.zoomOrigin === "center" && (m = B(l.value)), t.zoomOrigin !== "content-center") {
      m || (m = B(l.value));
      const Z = Q(l.value, n.value), D = {
        x: (r - v) * ((Z.x - m.x) / v),
        y: (r - v) * ((Z.y - m.y) / v)
      };
      o(D.x, D.y, "zoom");
    }
    let p = {
      zoom: r,
      delta: {
        zoom: s,
        pan: {
          x: 0,
          y: 0
        }
      },
      pan: {
        x: n.value.x,
        y: n.value.y,
        deltaX: 0,
        deltaY: 0
      },
      type: f
    };
    i("zoom", p);
  }
  function o(s, f, m) {
    isNaN(s) && (s = 0), isNaN(f) && (f = 0), n.value = {
      x: n.value.x + s,
      y: n.value.y + f
    };
    let v = {
      zoom: a.value,
      delta: {
        zoom: 0,
        pan: {
          x: s,
          y: f
        }
      },
      pan: {
        x: n.value.x,
        y: n.value.y,
        deltaX: s,
        deltaY: f
      },
      type: m
    };
    i("panned", v);
  }
  function d(s) {
    a.value = t.initialZoom, i("zoom", {
      zoom: a.value,
      pan: {
        x: n.value.x,
        y: n.value.y,
        deltaX: 0,
        deltaY: 0
      },
      type: s
    });
    let f = {
      x: t.initialPanX - n.value.x,
      y: t.initialPanY - n.value.y
    };
    n.value = {
      x: t.initialPanX,
      y: t.initialPanY
    }, i("panned", {
      zoom: a.value,
      pan: {
        x: n.value.x,
        y: n.value.y,
        deltaX: f.x,
        deltaY: f.y
      },
      type: s
    });
  }
  return {
    zoom: computed(() => a.value),
    pan: computed(() => n.value),
    setZoom: (s) => {
      a.value = s;
    },
    setPan: (s) => {
      n.value = s;
    },
    changeZoom: e,
    changePan: o,
    goHome: d
  };
}
function B(t) {
  const i = t.getBoundingClientRect();
  return {
    x: i.left + i.width / 2,
    y: i.top + i.height / 2
  };
}
function Q(t, i) {
  const l = B(t);
  return {
    x: l.x + i.x,
    y: l.y + i.y
  };
}
function ee({ props: t, transform: i }) {
  function l(u) {
    if (t.disabled || !t.wheelEnabled || !t.zoomEnabled) return;
    const n = Math.abs(u.deltaY) > 0 ? u.deltaY : u.deltaX, a = t.wheelZoomStep * -1 * n / Math.abs(n), e = { x: u.clientX, y: u.clientY };
    i.changeZoom(a, "wheel", e), u.preventDefault();
  }
  return {
    onWheel: l
  };
}
function te({
  props: t,
  onChange: i,
  container: l,
  target: u
}) {
  const n = J({ props: t, onChange: i, container: l, target: u }), a = G({ props: t, transform: n }), e = ee({ props: t, transform: n }), o = F({ props: t, transform: n }), d = A({ props: t, transform: n });
  return {
    zoom: n.zoom,
    pan: n.pan,
    setZoom: n.setZoom,
    setPan: n.setPan,
    onWheel: e.onWheel,
    onTouchStart: a.onTouchStart,
    onButtonUp: d.onButtonUp,
    onButtonDown: d.onButtonDown,
    onPointerDown: o.onPointerDown,
    onDblClick: o.onDblClick
  };
}
const ne = /* @__PURE__ */ defineComponent({
  __name: "VueZoomable",
  props: {
    zoom: {
      type: Number,
      default: null
    },
    pan: {
      type: Object,
      default: null
    },
    selector: {
      type: String,
      default: "* > *"
    },
    maxZoom: {
      type: Number,
      default: 3
    },
    minZoom: {
      type: Number,
      default: 0.5
    },
    initialPanX: {
      type: Number,
      default: 0
    },
    initialPanY: {
      type: Number,
      default: 0
    },
    initialZoom: {
      type: Number,
      default: 0.5
    },
    dblClickZoomStep: {
      type: Number,
      default: 0.4
    },
    wheelZoomStep: {
      type: Number,
      default: 0.4
    },
    panEnabled: {
      type: Boolean,
      default: true
    },
    zoomEnabled: {
      type: Boolean,
      default: true
    },
    mouseEnabled: {
      type: Boolean,
      default: true
    },
    touchEnabled: {
      type: Boolean,
      default: true
    },
    dblClickEnabled: {
      type: Boolean,
      default: true
    },
    wheelEnabled: {
      type: Boolean,
      default: true
    },
    enableControlButton: {
      type: Boolean,
      default: true
    },
    buttonPanStep: {
      type: Number,
      default: 15
    },
    buttonZoomStep: {
      type: Number,
      default: 0.1
    },
    disabled: {
      type: Boolean,
      default: false
    },
    zoomOrigin: {
      type: String,
      default: "pointer"
    }
  },
  emits: ["panned", "zoom", "update:zoom", "update:pan"],
  setup(t, { emit: i }) {
    let l = i, u = t, n = ref(), a = computed(() => {
      var f;
      return (f = n.value) == null ? void 0 : f.querySelector(u.selector);
    }), e = te({ props: u, onChange: o, container: n, target: a });
    function o(f, m) {
      f === "zoom" ? l("update:zoom", m.zoom) : f === "panned" && l("update:pan", m.pan), l(f, m);
    }
    let d = computed(() => `translate(${e.pan.value.x}px, ${e.pan.value.y}px) scale(${e.zoom.value})`);
    function s() {
      a.value && (a.value.style.transform = d.value, a.value.style.transformOrigin = "center center", a.value.style.transition = "transform 0.07s ease-out", a.value.style.transformBox = "fill-box");
    }
    return watch(
      d,
      () => {
        s();
      },
      {
        flush: "post"
      }
    ), onMounted(() => {
      s();
    }), (f, m) => (openBlock(), createElementBlock("div", {
      ref_key: "container",
      ref: n,
      class: normalizeClass(f.$style.container),
      onDblclick: m[0] || (m[0] = //@ts-ignore
      (...v) => unref(e).onDblClick && unref(e).onDblClick(...v)),
      onPointerdown: m[1] || (m[1] = //@ts-ignore
      (...v) => unref(e).onPointerDown && unref(e).onPointerDown(...v)),
      onWheel: m[2] || (m[2] = //@ts-ignore
      (...v) => unref(e).onWheel && unref(e).onWheel(...v)),
      onTouchstart: m[3] || (m[3] = //@ts-ignore
      (...v) => unref(e).onTouchStart && unref(e).onTouchStart(...v))
    }, [
      renderSlot(f.$slots, "default", {}, void 0, true),
      renderSlot(f.$slots, "buttons", {}, () => [
        unref(u).enableControlButton ? (openBlock(), createBlock(q, {
          key: 0,
          onButtondown: unref(e).onButtonDown,
          onButtonup: unref(e).onButtonUp
        }, null, 8, ["onButtondown", "onButtonup"])) : createCommentVNode("", true)
      ], true)
    ], 34));
  }
}), oe = "_container_irdvc_2", le = "_buttons_irdvc_11", ie = {
  container: oe,
  buttons: le
}, ae = {
  $style: ie
}, me = /* @__PURE__ */ C(ne, [["__cssModules", ae], ["__scopeId", "data-v-fce7d501"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ElementNameInput",
  props: {
    element: { type: BaseModel, default: null },
    label: { type: String, default: "Name" }
  },
  emits: ["change"],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const store = useProjectStore();
    const emit = __emit;
    const props = __props;
    const name = ref(props.element.name);
    const elementName = computed({
      get() {
        return props.element ? props.element.name : "";
      },
      set(value) {
        store.updateElement(props.element, { name: value });
      }
    });
    function validate() {
      if (props.element) {
        store.updateElement(props.element, { name: name.value });
      }
      emit("change", name.value);
    }
    function cancel() {
      emit("change", props.element.name);
    }
    const __returned__ = { store, emit, props, name, elementName, validate, cancel };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", null, [
    createTextVNode(toDisplayString($props.element.name) + " ", 1),
    createVNode(QPopupEdit, {
      modelValue: $setup.elementName,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.elementName = $event),
      "auto-save": "",
      buttons: ""
    }, {
      default: withCtx((scope) => [
        createVNode(QInput, {
          label: $props.label,
          type: "textarea",
          modelValue: scope.value,
          "onUpdate:modelValue": ($event) => scope.value = $event,
          onKeyup: [
            withKeys(withModifiers($setup.validate, ["ctrl"]), ["enter"]),
            withKeys($setup.cancel, ["esc"])
          ],
          dense: "",
          autogrow: "",
          autofocus: ""
        }, null, 8, ["label", "modelValue", "onUpdate:modelValue", "onKeyup"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]);
}
const ElementNameInput = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "ElementNameInput.vue"]]);
export {
  ElementNameInput as E,
  me as m
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRWxlbWVudE5hbWVJbnB1dC1Ed3owMlNkSy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS16b29tYWJsZS9kaXN0L3Z1ZS16b29tYWJsZS5tanMiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9FbGVtZW50TmFtZUlucHV0LnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBkZWZpbmVDb21wb25lbnQgYXMgRSwgY3JlYXRlRWxlbWVudEJsb2NrIGFzIGgsIG9wZW5CbG9jayBhcyB4LCB3aXRoTW9kaWZpZXJzIGFzIGIsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBjLCBjcmVhdGVTdGF0aWNWTm9kZSBhcyBTLCByZWYgYXMgdywgY29tcHV0ZWQgYXMgaywgb25Nb3VudGVkIGFzIF8sIHdhdGNoIGFzIHosIHVucmVmIGFzIHksIG5vcm1hbGl6ZUNsYXNzIGFzIFQsIHJlbmRlclNsb3QgYXMgUCwgY3JlYXRlQmxvY2sgYXMgTiwgY3JlYXRlQ29tbWVudFZOb2RlIGFzIEwsIHRvRGlzcGxheVN0cmluZyBhcyBNIH0gZnJvbSBcInZ1ZVwiO1xuY29uc3QgWSA9IHsgY2xhc3M6IFwiY29udHJvbGxcIiB9LCAkID0geyBjbGFzczogXCJjb250cm9sbF9faXRlbSBjb250cm9sbF9faXRlbS0tY2lyY2xlXCIgfSwgVSA9IHsgY2xhc3M6IFwiY29udHJvbGxfX3BhbiBjb250cm9sbF9faXRlbS0tY2lyY2xlX19pbm5lclwiIH0sIFggPSB7IGNsYXNzOiBcImNvbnRyb2xsX19wYW5fX3VwIGNvbnRyb2xsX19pdGVtLS1jaXJjbGVfX2lubmVyX191cFwiIH0sIFcgPSB7IGNsYXNzOiBcImNvbnRyb2xsX19wYW5fX3JpZ2h0IGNvbnRyb2xsX19pdGVtLS1jaXJjbGVfX2lubmVyX19yaWdodFwiIH0sIGogPSB7IGNsYXNzOiBcImNvbnRyb2xsX19wYW5fX2Rvd24gY29udHJvbGxfX2l0ZW0tLWNpcmNsZV9faW5uZXJfX2Rvd25cIiB9LCBIID0geyBjbGFzczogXCJjb250cm9sbF9fcGFuX19sZWZ0IGNvbnRyb2xsX19pdGVtLS1jaXJjbGVfX2lubmVyX19sZWZ0XCIgfSwgSSA9IHsgY2xhc3M6IFwiY29udHJvbGxfX2hvbWUgY29udHJvbGxfX2l0ZW0gY29udHJvbGxfX2l0ZW0tLWxpc3QtaXRlbVwiIH0sIE8gPSB7IGNsYXNzOiBcImNvbnRyb2xsX196b29tLWluIGNvbnRyb2xsX19pdGVtIGNvbnRyb2xsX19pdGVtLS1saXN0LWl0ZW1cIiB9LCBWID0geyBjbGFzczogXCJjb250cm9sbF9fem9vbS1pbiBjb250cm9sbF9faXRlbSBjb250cm9sbF9faXRlbS0tbGlzdC1pdGVtXCIgfSwgSyA9IC8qIEBfX1BVUkVfXyAqLyBFKHtcbiAgX19uYW1lOiBcIkNvbnRyb2xCdXR0b25zXCIsXG4gIGVtaXRzOiBbXG4gICAgLy8gXCJwYW5kb3duXCIsIFwicGFudXBcIiwgXCJ6b29tZG93blwiLCBcInpvb211cFwiLCBcImhvbWVcIiwgXG4gICAgXCJidXR0b25kb3duXCIsXG4gICAgXCJidXR0b251cFwiXG4gIF0sXG4gIHNldHVwKHQsIHsgZW1pdDogaSB9KSB7XG4gICAgY29uc3QgbCA9IGk7XG4gICAgZnVuY3Rpb24gdShhLCBlKSB7XG4gICAgICBsKFwiYnV0dG9uZG93blwiLCB7XG4gICAgICAgIGtleTogZVxuICAgICAgfSk7XG4gICAgfVxuICAgIGZ1bmN0aW9uIG4oYSwgZSkge1xuICAgICAgbChcImJ1dHRvbnVwXCIsIHtcbiAgICAgICAga2V5OiBlXG4gICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIChhLCBlKSA9PiAoeCgpLCBoKFwiZGl2XCIsIHtcbiAgICAgIGlkOiBcInYtem9vbWFibGUtY29udHJvbC1idG5zXCIsXG4gICAgICBjbGFzczogXCJjb250cm9sbF9fYnV0dG9uc1wiLFxuICAgICAgb25EYmxjbGljazogZVszMV0gfHwgKGVbMzFdID0gYigoKSA9PiB7XG4gICAgICB9LCBbXCJzdG9wXCJdKSksXG4gICAgICBvbk1vdXNlZG93bjogZVszMl0gfHwgKGVbMzJdID0gYigoKSA9PiB7XG4gICAgICB9LCBbXCJzdG9wXCJdKSlcbiAgICB9LCBbXG4gICAgICBjKFwidWxcIiwgWSwgW1xuICAgICAgICBjKFwibGlcIiwgJCwgW1xuICAgICAgICAgIGMoXCJ1bFwiLCBVLCBbXG4gICAgICAgICAgICBjKFwibGlcIiwgWCwgW1xuICAgICAgICAgICAgICBjKFwiYVwiLCB7XG4gICAgICAgICAgICAgICAgb25Qb2ludGVyZG93bjogZVswXSB8fCAoZVswXSA9IChvKSA9PiB1KG8sIFwicGFuLXVwXCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJ1cDogZVsxXSB8fCAoZVsxXSA9IChvKSA9PiBuKG8sIFwicGFuLXVwXCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJjYW5jZWw6IGVbMl0gfHwgKGVbMl0gPSAobykgPT4gbihvLCBcInBhbi11cFwiKSksXG4gICAgICAgICAgICAgICAgb25Qb2ludGVybGVhdmU6IGVbM10gfHwgKGVbM10gPSAobykgPT4gbihvLCBcInBhbi11cFwiKSksXG4gICAgICAgICAgICAgICAgb25Db250ZXh0bWVudTogZVs0XSB8fCAoZVs0XSA9IGIoKCkgPT4ge1xuICAgICAgICAgICAgICAgIH0sIFtcInByZXZlbnRcIl0pKVxuICAgICAgICAgICAgICB9LCBlWzMzXSB8fCAoZVszM10gPSBbXG4gICAgICAgICAgICAgICAgYyhcInN2Z1wiLCB7XG4gICAgICAgICAgICAgICAgICB4bWxuczogXCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiLFxuICAgICAgICAgICAgICAgICAgd2lkdGg6IFwiMjRcIixcbiAgICAgICAgICAgICAgICAgIGhlaWdodDogXCIyNFwiLFxuICAgICAgICAgICAgICAgICAgdmlld0JveDogXCIwIDAgMjQgMjRcIixcbiAgICAgICAgICAgICAgICAgIGZpbGw6IFwibm9uZVwiLFxuICAgICAgICAgICAgICAgICAgc3Ryb2tlOiBcImN1cnJlbnRDb2xvclwiLFxuICAgICAgICAgICAgICAgICAgXCJzdHJva2Utd2lkdGhcIjogXCIyXCIsXG4gICAgICAgICAgICAgICAgICBcInN0cm9rZS1saW5lY2FwXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIFwic3Ryb2tlLWxpbmVqb2luXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiBcImZlYXRoZXIgZmVhdGhlci1jaGV2cm9uLXVwXCJcbiAgICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgICBjKFwicG9seWxpbmVcIiwgeyBwb2ludHM6IFwiMTggMTUgMTIgOSA2IDE1XCIgfSlcbiAgICAgICAgICAgICAgICBdLCAtMSlcbiAgICAgICAgICAgICAgXSksIDMyKVxuICAgICAgICAgICAgXSksXG4gICAgICAgICAgICBjKFwibGlcIiwgVywgW1xuICAgICAgICAgICAgICBjKFwiYVwiLCB7XG4gICAgICAgICAgICAgICAgb25Qb2ludGVyZG93bjogZVs1XSB8fCAoZVs1XSA9IChvKSA9PiB1KG8sIFwicGFuLXJpZ2h0XCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJ1cDogZVs2XSB8fCAoZVs2XSA9IChvKSA9PiBuKG8sIFwicGFuLXJpZ2h0XCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJjYW5jZWw6IGVbN10gfHwgKGVbN10gPSAobykgPT4gbihvLCBcInBhbi1yaWdodFwiKSksXG4gICAgICAgICAgICAgICAgb25Qb2ludGVybGVhdmU6IGVbOF0gfHwgKGVbOF0gPSAobykgPT4gbihvLCBcInBhbi1yaWdodFwiKSksXG4gICAgICAgICAgICAgICAgb25Db250ZXh0bWVudTogZVs5XSB8fCAoZVs5XSA9IGIoKCkgPT4ge1xuICAgICAgICAgICAgICAgIH0sIFtcInByZXZlbnRcIl0pKVxuICAgICAgICAgICAgICB9LCBlWzM0XSB8fCAoZVszNF0gPSBbXG4gICAgICAgICAgICAgICAgYyhcInN2Z1wiLCB7XG4gICAgICAgICAgICAgICAgICB4bWxuczogXCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiLFxuICAgICAgICAgICAgICAgICAgd2lkdGg6IFwiMjRcIixcbiAgICAgICAgICAgICAgICAgIGhlaWdodDogXCIyNFwiLFxuICAgICAgICAgICAgICAgICAgdmlld0JveDogXCIwIDAgMjQgMjRcIixcbiAgICAgICAgICAgICAgICAgIGZpbGw6IFwibm9uZVwiLFxuICAgICAgICAgICAgICAgICAgc3Ryb2tlOiBcImN1cnJlbnRDb2xvclwiLFxuICAgICAgICAgICAgICAgICAgXCJzdHJva2Utd2lkdGhcIjogXCIyXCIsXG4gICAgICAgICAgICAgICAgICBcInN0cm9rZS1saW5lY2FwXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIFwic3Ryb2tlLWxpbmVqb2luXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiBcImZlYXRoZXIgZmVhdGhlci1jaGV2cm9uLXJpZ2h0XCJcbiAgICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgICBjKFwicG9seWxpbmVcIiwgeyBwb2ludHM6IFwiOSAxOCAxNSAxMiA5IDZcIiB9KVxuICAgICAgICAgICAgICAgIF0sIC0xKVxuICAgICAgICAgICAgICBdKSwgMzIpXG4gICAgICAgICAgICBdKSxcbiAgICAgICAgICAgIGMoXCJsaVwiLCBqLCBbXG4gICAgICAgICAgICAgIGMoXCJhXCIsIHtcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJkb3duOiBlWzEwXSB8fCAoZVsxMF0gPSAobykgPT4gdShvLCBcInBhbi1kb3duXCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJ1cDogZVsxMV0gfHwgKGVbMTFdID0gKG8pID0+IG4obywgXCJwYW4tZG93blwiKSksXG4gICAgICAgICAgICAgICAgb25Qb2ludGVyY2FuY2VsOiBlWzEyXSB8fCAoZVsxMl0gPSAobykgPT4gbihvLCBcInBhbi1kb3duXCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJsZWF2ZTogZVsxM10gfHwgKGVbMTNdID0gKG8pID0+IG4obywgXCJwYW4tZG93blwiKSksXG4gICAgICAgICAgICAgICAgb25Db250ZXh0bWVudTogZVsxNF0gfHwgKGVbMTRdID0gYigoKSA9PiB7XG4gICAgICAgICAgICAgICAgfSwgW1wicHJldmVudFwiXSkpXG4gICAgICAgICAgICAgIH0sIGVbMzVdIHx8IChlWzM1XSA9IFtcbiAgICAgICAgICAgICAgICBjKFwic3ZnXCIsIHtcbiAgICAgICAgICAgICAgICAgIHhtbG5zOiBcImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIsXG4gICAgICAgICAgICAgICAgICB3aWR0aDogXCIyNFwiLFxuICAgICAgICAgICAgICAgICAgaGVpZ2h0OiBcIjI0XCIsXG4gICAgICAgICAgICAgICAgICB2aWV3Qm94OiBcIjAgMCAyNCAyNFwiLFxuICAgICAgICAgICAgICAgICAgZmlsbDogXCJub25lXCIsXG4gICAgICAgICAgICAgICAgICBzdHJva2U6IFwiY3VycmVudENvbG9yXCIsXG4gICAgICAgICAgICAgICAgICBcInN0cm9rZS13aWR0aFwiOiBcIjJcIixcbiAgICAgICAgICAgICAgICAgIFwic3Ryb2tlLWxpbmVjYXBcIjogXCJyb3VuZFwiLFxuICAgICAgICAgICAgICAgICAgXCJzdHJva2UtbGluZWpvaW5cIjogXCJyb3VuZFwiLFxuICAgICAgICAgICAgICAgICAgY2xhc3M6IFwiZmVhdGhlciBmZWF0aGVyLWNoZXZyb24tZG93blwiXG4gICAgICAgICAgICAgICAgfSwgW1xuICAgICAgICAgICAgICAgICAgYyhcInBvbHlsaW5lXCIsIHsgcG9pbnRzOiBcIjYgOSAxMiAxNSAxOCA5XCIgfSlcbiAgICAgICAgICAgICAgICBdLCAtMSlcbiAgICAgICAgICAgICAgXSksIDMyKVxuICAgICAgICAgICAgXSksXG4gICAgICAgICAgICBjKFwibGlcIiwgSCwgW1xuICAgICAgICAgICAgICBjKFwiYVwiLCB7XG4gICAgICAgICAgICAgICAgb25Qb2ludGVyZG93bjogZVsxNV0gfHwgKGVbMTVdID0gKG8pID0+IHUobywgXCJwYW4tbGVmdFwiKSksXG4gICAgICAgICAgICAgICAgb25Qb2ludGVyY2FuY2VsOiBlWzE2XSB8fCAoZVsxNl0gPSAobykgPT4gbihvLCBcInBhbi1sZWZ0XCIpKSxcbiAgICAgICAgICAgICAgICBvblBvaW50ZXJ1cDogZVsxN10gfHwgKGVbMTddID0gKG8pID0+IG4obywgXCJwYW4tbGVmdFwiKSksXG4gICAgICAgICAgICAgICAgb25Qb2ludGVybGVhdmU6IGVbMThdIHx8IChlWzE4XSA9IChvKSA9PiBuKG8sIFwicGFuLWxlZnRcIikpLFxuICAgICAgICAgICAgICAgIG9uQ29udGV4dG1lbnU6IGVbMTldIHx8IChlWzE5XSA9IGIoKCkgPT4ge1xuICAgICAgICAgICAgICAgIH0sIFtcInByZXZlbnRcIl0pKVxuICAgICAgICAgICAgICB9LCBlWzM2XSB8fCAoZVszNl0gPSBbXG4gICAgICAgICAgICAgICAgYyhcInN2Z1wiLCB7XG4gICAgICAgICAgICAgICAgICB4bWxuczogXCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiLFxuICAgICAgICAgICAgICAgICAgd2lkdGg6IFwiMjRcIixcbiAgICAgICAgICAgICAgICAgIGhlaWdodDogXCIyNFwiLFxuICAgICAgICAgICAgICAgICAgdmlld0JveDogXCIwIDAgMjQgMjRcIixcbiAgICAgICAgICAgICAgICAgIGZpbGw6IFwibm9uZVwiLFxuICAgICAgICAgICAgICAgICAgc3Ryb2tlOiBcImN1cnJlbnRDb2xvclwiLFxuICAgICAgICAgICAgICAgICAgXCJzdHJva2Utd2lkdGhcIjogXCIyXCIsXG4gICAgICAgICAgICAgICAgICBcInN0cm9rZS1saW5lY2FwXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIFwic3Ryb2tlLWxpbmVqb2luXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgICAgIGNsYXNzOiBcImZlYXRoZXIgZmVhdGhlci1jaGV2cm9uLWxlZnRcIlxuICAgICAgICAgICAgICAgIH0sIFtcbiAgICAgICAgICAgICAgICAgIGMoXCJwb2x5bGluZVwiLCB7IHBvaW50czogXCIxNSAxOCA5IDEyIDE1IDZcIiB9KVxuICAgICAgICAgICAgICAgIF0sIC0xKVxuICAgICAgICAgICAgICBdKSwgMzIpXG4gICAgICAgICAgICBdKVxuICAgICAgICAgIF0pXG4gICAgICAgIF0pLFxuICAgICAgICBjKFwibGlcIiwgSSwgW1xuICAgICAgICAgIGMoXCJhXCIsIHtcbiAgICAgICAgICAgIG9uUG9pbnRlcmRvd246IGVbMjBdIHx8IChlWzIwXSA9IChvKSA9PiB1KG8sIFwiaG9tZVwiKSlcbiAgICAgICAgICB9LCBlWzM3XSB8fCAoZVszN10gPSBbXG4gICAgICAgICAgICBTKCc8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB3aWR0aD1cIjI0XCIgaGVpZ2h0PVwiMjRcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgY2xhc3M9XCJmZWF0aGVyIGZlYXRoZXItbWluaW1pemUtMlwiIGRhdGEtdi0zYmExMzlkZT48cG9seWxpbmUgcG9pbnRzPVwiNCAxNCAxMCAxNCAxMCAyMFwiIGRhdGEtdi0zYmExMzlkZT48L3BvbHlsaW5lPjxwb2x5bGluZSBwb2ludHM9XCIyMCAxMCAxNCAxMCAxNCA0XCIgZGF0YS12LTNiYTEzOWRlPjwvcG9seWxpbmU+PGxpbmUgeDE9XCIxNFwiIHkxPVwiMTBcIiB4Mj1cIjIxXCIgeTI9XCIzXCIgZGF0YS12LTNiYTEzOWRlPjwvbGluZT48bGluZSB4MT1cIjNcIiB5MT1cIjIxXCIgeDI9XCIxMFwiIHkyPVwiMTRcIiBkYXRhLXYtM2JhMTM5ZGU+PC9saW5lPjwvc3ZnPicsIDEpXG4gICAgICAgICAgXSksIDMyKVxuICAgICAgICBdKSxcbiAgICAgICAgYyhcImxpXCIsIE8sIFtcbiAgICAgICAgICBjKFwiYVwiLCB7XG4gICAgICAgICAgICBvblBvaW50ZXJkb3duOiBlWzIxXSB8fCAoZVsyMV0gPSAobykgPT4gdShvLCBcInpvb20taW5cIikpLFxuICAgICAgICAgICAgb25Qb2ludGVydXA6IGVbMjJdIHx8IChlWzIyXSA9IChvKSA9PiBuKG8sIFwiem9vbS1pblwiKSksXG4gICAgICAgICAgICBvblBvaW50ZXJjYW5jZWw6IGVbMjNdIHx8IChlWzIzXSA9IChvKSA9PiBuKG8sIFwiem9vbS1pblwiKSksXG4gICAgICAgICAgICBvblBvaW50ZXJsZWF2ZTogZVsyNF0gfHwgKGVbMjRdID0gKG8pID0+IG4obywgXCJ6b29tLWluXCIpKSxcbiAgICAgICAgICAgIG9uQ29udGV4dG1lbnU6IGVbMjVdIHx8IChlWzI1XSA9IGIoKCkgPT4ge1xuICAgICAgICAgICAgfSwgW1wicHJldmVudFwiXSkpXG4gICAgICAgICAgfSwgZVszOF0gfHwgKGVbMzhdID0gW1xuICAgICAgICAgICAgUygnPHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgd2lkdGg9XCIyNFwiIGhlaWdodD1cIjI0XCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIGNsYXNzPVwiZmVhdGhlciBmZWF0aGVyLXpvb20taW5cIiBkYXRhLXYtM2JhMTM5ZGU+PGNpcmNsZSBjeD1cIjExXCIgY3k9XCIxMVwiIHI9XCI4XCIgZGF0YS12LTNiYTEzOWRlPjwvY2lyY2xlPjxsaW5lIHgxPVwiMjFcIiB5MT1cIjIxXCIgeDI9XCIxNi42NVwiIHkyPVwiMTYuNjVcIiBkYXRhLXYtM2JhMTM5ZGU+PC9saW5lPjxsaW5lIHgxPVwiMTFcIiB5MT1cIjhcIiB4Mj1cIjExXCIgeTI9XCIxNFwiIGRhdGEtdi0zYmExMzlkZT48L2xpbmU+PGxpbmUgeDE9XCI4XCIgeTE9XCIxMVwiIHgyPVwiMTRcIiB5Mj1cIjExXCIgZGF0YS12LTNiYTEzOWRlPjwvbGluZT48L3N2Zz4nLCAxKVxuICAgICAgICAgIF0pLCAzMilcbiAgICAgICAgXSksXG4gICAgICAgIGMoXCJsaVwiLCBWLCBbXG4gICAgICAgICAgYyhcImFcIiwge1xuICAgICAgICAgICAgb25Qb2ludGVyZG93bjogZVsyNl0gfHwgKGVbMjZdID0gKG8pID0+IHUobywgXCJ6b29tLW91dFwiKSksXG4gICAgICAgICAgICBvblBvaW50ZXJ1cDogZVsyN10gfHwgKGVbMjddID0gKG8pID0+IG4obywgXCJ6b29tLW91dFwiKSksXG4gICAgICAgICAgICBvblBvaW50ZXJjYW5jZWw6IGVbMjhdIHx8IChlWzI4XSA9IChvKSA9PiBuKG8sIFwiem9vbS1vdXRcIikpLFxuICAgICAgICAgICAgb25Qb2ludGVybGVhdmU6IGVbMjldIHx8IChlWzI5XSA9IChvKSA9PiBuKG8sIFwiem9vbS1vdXRcIikpLFxuICAgICAgICAgICAgb25Db250ZXh0bWVudTogZVszMF0gfHwgKGVbMzBdID0gYigoKSA9PiB7XG4gICAgICAgICAgICB9LCBbXCJwcmV2ZW50XCJdKSlcbiAgICAgICAgICB9LCBlWzM5XSB8fCAoZVszOV0gPSBbXG4gICAgICAgICAgICBjKFwic3ZnXCIsIHtcbiAgICAgICAgICAgICAgeG1sbnM6IFwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIixcbiAgICAgICAgICAgICAgd2lkdGg6IFwiMjRcIixcbiAgICAgICAgICAgICAgaGVpZ2h0OiBcIjI0XCIsXG4gICAgICAgICAgICAgIHZpZXdCb3g6IFwiMCAwIDI0IDI0XCIsXG4gICAgICAgICAgICAgIGZpbGw6IFwibm9uZVwiLFxuICAgICAgICAgICAgICBzdHJva2U6IFwiY3VycmVudENvbG9yXCIsXG4gICAgICAgICAgICAgIFwic3Ryb2tlLXdpZHRoXCI6IFwiMlwiLFxuICAgICAgICAgICAgICBcInN0cm9rZS1saW5lY2FwXCI6IFwicm91bmRcIixcbiAgICAgICAgICAgICAgXCJzdHJva2UtbGluZWpvaW5cIjogXCJyb3VuZFwiLFxuICAgICAgICAgICAgICBjbGFzczogXCJmZWF0aGVyIGZlYXRoZXItem9vbS1vdXRcIlxuICAgICAgICAgICAgfSwgW1xuICAgICAgICAgICAgICBjKFwiY2lyY2xlXCIsIHtcbiAgICAgICAgICAgICAgICBjeDogXCIxMVwiLFxuICAgICAgICAgICAgICAgIGN5OiBcIjExXCIsXG4gICAgICAgICAgICAgICAgcjogXCI4XCJcbiAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgIGMoXCJsaW5lXCIsIHtcbiAgICAgICAgICAgICAgICB4MTogXCIyMVwiLFxuICAgICAgICAgICAgICAgIHkxOiBcIjIxXCIsXG4gICAgICAgICAgICAgICAgeDI6IFwiMTYuNjVcIixcbiAgICAgICAgICAgICAgICB5MjogXCIxNi42NVwiXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICBjKFwibGluZVwiLCB7XG4gICAgICAgICAgICAgICAgeDE6IFwiOFwiLFxuICAgICAgICAgICAgICAgIHkxOiBcIjExXCIsXG4gICAgICAgICAgICAgICAgeDI6IFwiMTRcIixcbiAgICAgICAgICAgICAgICB5MjogXCIxMVwiXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdLCAtMSlcbiAgICAgICAgICBdKSwgMzIpXG4gICAgICAgIF0pXG4gICAgICBdKVxuICAgIF0sIDMyKSk7XG4gIH1cbn0pLCBDID0gKHQsIGkpID0+IHtcbiAgY29uc3QgbCA9IHQuX192Y2NPcHRzIHx8IHQ7XG4gIGZvciAoY29uc3QgW3UsIG5dIG9mIGkpXG4gICAgbFt1XSA9IG47XG4gIHJldHVybiBsO1xufSwgcSA9IC8qIEBfX1BVUkVfXyAqLyBDKEssIFtbXCJfX3Njb3BlSWRcIiwgXCJkYXRhLXYtM2JhMTM5ZGVcIl1dKTtcbmZ1bmN0aW9uIFIoKSB7XG4gIGxldCB0ID0gMDtcbiAgZnVuY3Rpb24gaSh1LCBuLCBhLCBlKSB7XG4gICAgdSgpLCB0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdCA9IHdpbmRvdy5zZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICAgIG4oKTtcbiAgICAgIH0sIGUpO1xuICAgIH0sIGEpO1xuICB9XG4gIGZ1bmN0aW9uIGwoKSB7XG4gICAgdCAmJiAod2luZG93LmNsZWFySW50ZXJ2YWwodCksIHQgPSAwKTtcbiAgfVxuICByZXR1cm4ge1xuICAgIHN0YXJ0SG9sZDogaSxcbiAgICBjbGVhckhvbGQ6IGxcbiAgfTtcbn1cbmNvbnN0IGcgPSBcImNvbnRyb2wtYnRuXCI7XG5mdW5jdGlvbiBBKHtcbiAgcHJvcHM6IHQsXG4gIHRyYW5zZm9ybTogaVxufSkge1xuICBsZXQgbCA9IFIoKTtcbiAgZnVuY3Rpb24gdShkKSB7XG4gICAgbC5zdGFydEhvbGQoXG4gICAgICAoKSA9PiB7XG4gICAgICAgIGkuY2hhbmdlWm9vbShkICogdC5idXR0b25ab29tU3RlcCAqIDAuNSwgZyk7XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpLmNoYW5nZVpvb20oZCAqIHQuYnV0dG9uWm9vbVN0ZXAgKiAwLjUsIGcpO1xuICAgICAgfSxcbiAgICAgIDMwMCxcbiAgICAgIDUwXG4gICAgKTtcbiAgfVxuICBmdW5jdGlvbiBuKGQpIHtcbiAgICBpZiAoIXQuZGlzYWJsZWQpXG4gICAgICBzd2l0Y2ggKGQua2V5KSB7XG4gICAgICAgIGNhc2UgXCJob21lXCI6XG4gICAgICAgICAgbygpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlIFwiem9vbS1pblwiOlxuICAgICAgICAgIHUoMSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgXCJ6b29tLW91dFwiOlxuICAgICAgICAgIHUoLTEpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlIFwicGFuLWxlZnRcIjpcbiAgICAgICAgICBlKHsgeDogMSwgeTogMCB9KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSBcInBhbi1yaWdodFwiOlxuICAgICAgICAgIGUoeyB4OiAtMSwgeTogMCB9KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSBcInBhbi11cFwiOlxuICAgICAgICAgIGUoeyB4OiAwLCB5OiAxIH0pO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlIFwicGFuLWRvd25cIjpcbiAgICAgICAgICBlKHsgeDogMCwgeTogLTEgfSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gIH1cbiAgZnVuY3Rpb24gYShkKSB7XG4gICAgbC5jbGVhckhvbGQoKTtcbiAgfVxuICBmdW5jdGlvbiBlKGQpIHtcbiAgICBsLnN0YXJ0SG9sZCgoKSA9PiB7XG4gICAgICBpLmNoYW5nZVBhbihkLnggKiB0LmJ1dHRvblBhblN0ZXAsIGQueSAqIHQuYnV0dG9uUGFuU3RlcCwgZyk7XG4gICAgfSwgKCkgPT4ge1xuICAgICAgaS5jaGFuZ2VQYW4oZC54ICogdC5idXR0b25QYW5TdGVwLCBkLnkgKiB0LmJ1dHRvblBhblN0ZXAsIGcpO1xuICAgIH0sIDMwMCwgNTApO1xuICB9XG4gIGZ1bmN0aW9uIG8oKSB7XG4gICAgaS5nb0hvbWUoZyk7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBvbkJ1dHRvbkRvd246IG4sXG4gICAgb25CdXR0b25VcDogYVxuICB9O1xufVxuZnVuY3Rpb24gRih7XG4gIHByb3BzOiB0LFxuICB0cmFuc2Zvcm06IGlcbn0pIHtcbiAgbGV0IGwgPSB7XG4gICAgeDogMCxcbiAgICB5OiAwXG4gIH07XG4gIGZ1bmN0aW9uIHUoZSkge1xuICAgIHQuZGlzYWJsZWQgfHwgZS5wb2ludGVyVHlwZSAhPT0gXCJtb3VzZVwiIHx8ICF0Lm1vdXNlRW5hYmxlZCB8fCAobCA9IHtcbiAgICAgIHg6IGUuY2xpZW50WCxcbiAgICAgIHk6IGUuY2xpZW50WVxuICAgIH0sIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBhLCB7IHBhc3NpdmU6ICExIH0pLCBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwicG9pbnRlcnVwXCIsIGZ1bmN0aW9uKG8pIHtcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBhKTtcbiAgICB9KSwgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJsZWF2ZVwiLCBmdW5jdGlvbihvKSB7XG4gICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwicG9pbnRlcm1vdmVcIiwgYSk7XG4gICAgfSksIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyY2FuY2VsXCIsIGZ1bmN0aW9uKG8pIHtcbiAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBhKTtcbiAgICB9KSk7XG4gIH1cbiAgZnVuY3Rpb24gbihlKSB7XG4gICAgaWYgKHQuZGlzYWJsZWQgfHwgIXQuZGJsQ2xpY2tFbmFibGVkIHx8ICF0Lnpvb21FbmFibGVkKSByZXR1cm47XG4gICAgY29uc3QgbyA9IHsgeDogZS5jbGllbnRYLCB5OiBlLmNsaWVudFkgfTtcbiAgICBpLmNoYW5nZVpvb20odC5kYmxDbGlja1pvb21TdGVwLCBcImRibENsaWNrXCIsIG8pO1xuICB9XG4gIGZ1bmN0aW9uIGEoZSkge1xuICAgIGlmICh0LmRpc2FibGVkIHx8ICF0LnBhbkVuYWJsZWQgfHwgZS5wb2ludGVyVHlwZSAhPT0gXCJtb3VzZVwiIHx8ICF0Lm1vdXNlRW5hYmxlZCkgcmV0dXJuO1xuICAgIGxldCBvID0ge1xuICAgICAgeDogZS5jbGllbnRYIC0gbC54LFxuICAgICAgeTogZS5jbGllbnRZIC0gbC55XG4gICAgfTtcbiAgICBpLmNoYW5nZVBhbihvLngsIG8ueSwgZS5wb2ludGVyVHlwZSksIGwgPSB7XG4gICAgICB4OiBlLmNsaWVudFgsXG4gICAgICB5OiBlLmNsaWVudFlcbiAgICB9LCBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBvblBvaW50ZXJEb3duOiB1LFxuICAgIG9uRGJsQ2xpY2s6IG5cbiAgfTtcbn1cbmZ1bmN0aW9uIEcoe1xuICBwcm9wczogdCxcbiAgdHJhbnNmb3JtOiBpXG59KSB7XG4gIGxldCBsID0gdyh7fSksIHUgPSB3KDApLCBuID0gbnVsbDtcbiAgZnVuY3Rpb24gYShkKSB7XG4gICAgaWYgKHQuZGlzYWJsZWQgfHwgIXQudG91Y2hFbmFibGVkIHx8ICF0LnBhbkVuYWJsZWQgJiYgIXQuem9vbUVuYWJsZWQgfHwgKGQucHJldmVudERlZmF1bHQoKSwgZC50b3VjaGVzLmxlbmd0aCA8IDEpKSByZXR1cm47XG4gICAgY29uc3QgcyA9IGQudG91Y2hlcy5pdGVtKDApO1xuICAgIGlmICghcykgcmV0dXJuO1xuICAgIGxldCBmID0gMCwgbSA9IHsgeDogcy5jbGllbnRYLCB5OiBzLmNsaWVudFkgfTtcbiAgICBpZiAoZC50b3VjaGVzLmxlbmd0aCA9PT0gMikge1xuICAgICAgY29uc3QgciA9IGQudG91Y2hlcy5pdGVtKDEpO1xuICAgICAgbGV0IHAgPSBlKHtcbiAgICAgICAgeDogcyA/IHMuY2xpZW50WCA6IDAsXG4gICAgICAgIHk6IHMgPyBzLmNsaWVudFkgOiAwXG4gICAgICB9LCB7XG4gICAgICAgIHg6IHIgPyByLmNsaWVudFggOiAwLFxuICAgICAgICB5OiByID8gci5jbGllbnRZIDogMFxuICAgICAgfSk7XG4gICAgICB1LnZhbHVlIDw9IDAgPyAodS52YWx1ZSA9IHAuZGlzdGFuY2UsIGYgPSAwKSA6IChmID0gcC5kaXN0YW5jZSAvIHUudmFsdWUgKiBpLnpvb20udmFsdWUgLSBpLnpvb20udmFsdWUsIHUudmFsdWUgPSBwLmRpc3RhbmNlKSwgbSA9IHAuY2VudGVyO1xuICAgIH1cbiAgICBpZiAodC56b29tRW5hYmxlZCAmJiBpLmNoYW5nZVpvb20oZiwgXCJ0b3VjaFwiLCBtKSwgbiA9PT0gbnVsbCkge1xuICAgICAgbiA9IHtcbiAgICAgICAgeDogbS54LFxuICAgICAgICB5OiBtLnlcbiAgICAgIH07XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHYgPSB7XG4gICAgICB4OiBtLnggLSBuLngsXG4gICAgICB5OiBtLnkgLSBuLnlcbiAgICB9O1xuICAgIHQucGFuRW5hYmxlZCAmJiBpLmNoYW5nZVBhbih2LngsIHYueSwgXCJ0b3VjaFwiKSwgbiA9IHtcbiAgICAgIHg6IG0ueCxcbiAgICAgIHk6IG0ueVxuICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gZShkLCBzKSB7XG4gICAgbGV0IGYgPSBNYXRoLnNxcnQoTWF0aC5wb3coZC54IC0gcy54LCAyKSArIE1hdGgucG93KGQueSAtIHMueSwgMikpLCBtID0geyB4OiAoZC54ICsgcy54KSAvIDIsIHk6IChkLnkgKyBzLnkpIC8gMiB9O1xuICAgIHJldHVybiB7XG4gICAgICBkaXN0YW5jZTogZixcbiAgICAgIGNlbnRlcjogbVxuICAgIH07XG4gIH1cbiAgZnVuY3Rpb24gbyhkKSB7XG4gICAgdC5kaXNhYmxlZCB8fCAhdC50b3VjaEVuYWJsZWQgfHwgKG4gPSBudWxsLCBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwidG91Y2htb3ZlXCIsIGEsIHsgcGFzc2l2ZTogITEgfSksIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJ0b3VjaGVuZFwiLCBmdW5jdGlvbihzKSB7XG4gICAgICBkLnRvdWNoZXMubGVuZ3RoIDwgMiAmJiAodS52YWx1ZSA9IC0xKSwgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInRvdWNobW92ZVwiLCBhKTtcbiAgICB9KSk7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBvblRvdWNoU3RhcnQ6IG8sXG4gICAgdG91Y2hDb3VudDogaygoKSA9PiBPYmplY3Qua2V5cyhsLnZhbHVlKS5sZW5ndGgpXG4gIH07XG59XG5mdW5jdGlvbiBKKHtcbiAgcHJvcHM6IHQsXG4gIG9uQ2hhbmdlOiBpLFxuICBjb250YWluZXI6IGwsXG4gIHRhcmdldDogdVxufSkge1xuICBjb25zdCBuID0gdyh7IHg6IDAsIHk6IDAgfSksIGEgPSB3KDApO1xuICBfKCgpID0+IHtcbiAgICBhLnZhbHVlID0gdC5taW5ab29tLCBuLnZhbHVlID0ge1xuICAgICAgeDogdC5wYW4gIT0gbnVsbCA/IHQucGFuLnggOiB0LmluaXRpYWxQYW5YLFxuICAgICAgeTogdC5wYW4gIT0gbnVsbCA/IHQucGFuLnkgOiB0LmluaXRpYWxQYW5ZXG4gICAgfSwgdC56b29tID8gYS52YWx1ZSA9IHQuem9vbSA6IHQuaW5pdGlhbFpvb20gPj0gdC5taW5ab29tICYmIHQuaW5pdGlhbFpvb20gPD0gdC5tYXhab29tICYmIChhLnZhbHVlID0gdC5pbml0aWFsWm9vbSk7XG4gIH0pLCB6KFxuICAgICgpID0+IHQuem9vbSxcbiAgICAoKSA9PiB7XG4gICAgICBpc05hTih0Lnpvb20pIHx8IChhLnZhbHVlID0gdC56b29tKTtcbiAgICB9XG4gICksIHooXG4gICAgKCkgPT4gdC5wYW4sXG4gICAgKCkgPT4ge1xuICAgICAgdC5wYW4gJiYgKG4udmFsdWUueCA9IHQucGFuLngsIG4udmFsdWUueSA9IHQucGFuLnkpO1xuICAgIH0sXG4gICAgeyBkZWVwOiAhMCB9XG4gICk7XG4gIGZ1bmN0aW9uIGUocywgZiwgbSkge1xuICAgIGlmIChpc05hTihzKSB8fCBzID09PSAwKSByZXR1cm47XG4gICAgY29uc3QgdiA9IGEudmFsdWU7XG4gICAgbGV0IHIgPSBhLnZhbHVlICsgcztcbiAgICBpZiAociA+IHQubWF4Wm9vbSA/IHIgPSB0Lm1heFpvb20gOiByIDwgdC5taW5ab29tICYmIChyID0gdC5taW5ab29tKSwgTWF0aC5hYnModiAtIHIpIDwgMWUtNCkgcmV0dXJuO1xuICAgIGlmIChhLnZhbHVlID0gciwgdC56b29tT3JpZ2luID09PSBcImNlbnRlclwiICYmIChtID0gQihsLnZhbHVlKSksIHQuem9vbU9yaWdpbiAhPT0gXCJjb250ZW50LWNlbnRlclwiKSB7XG4gICAgICBtIHx8IChtID0gQihsLnZhbHVlKSk7XG4gICAgICBjb25zdCBaID0gUShsLnZhbHVlLCBuLnZhbHVlKSwgRCA9IHtcbiAgICAgICAgeDogKHIgLSB2KSAqICgoWi54IC0gbS54KSAvIHYpLFxuICAgICAgICB5OiAociAtIHYpICogKChaLnkgLSBtLnkpIC8gdilcbiAgICAgIH07XG4gICAgICBvKEQueCwgRC55LCBcInpvb21cIik7XG4gICAgfVxuICAgIGxldCBwID0ge1xuICAgICAgem9vbTogcixcbiAgICAgIGRlbHRhOiB7XG4gICAgICAgIHpvb206IHMsXG4gICAgICAgIHBhbjoge1xuICAgICAgICAgIHg6IDAsXG4gICAgICAgICAgeTogMFxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgcGFuOiB7XG4gICAgICAgIHg6IG4udmFsdWUueCxcbiAgICAgICAgeTogbi52YWx1ZS55LFxuICAgICAgICBkZWx0YVg6IDAsXG4gICAgICAgIGRlbHRhWTogMFxuICAgICAgfSxcbiAgICAgIHR5cGU6IGZcbiAgICB9O1xuICAgIGkoXCJ6b29tXCIsIHApO1xuICB9XG4gIGZ1bmN0aW9uIG8ocywgZiwgbSkge1xuICAgIGlzTmFOKHMpICYmIChzID0gMCksIGlzTmFOKGYpICYmIChmID0gMCksIG4udmFsdWUgPSB7XG4gICAgICB4OiBuLnZhbHVlLnggKyBzLFxuICAgICAgeTogbi52YWx1ZS55ICsgZlxuICAgIH07XG4gICAgbGV0IHYgPSB7XG4gICAgICB6b29tOiBhLnZhbHVlLFxuICAgICAgZGVsdGE6IHtcbiAgICAgICAgem9vbTogMCxcbiAgICAgICAgcGFuOiB7XG4gICAgICAgICAgeDogcyxcbiAgICAgICAgICB5OiBmXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYW46IHtcbiAgICAgICAgeDogbi52YWx1ZS54LFxuICAgICAgICB5OiBuLnZhbHVlLnksXG4gICAgICAgIGRlbHRhWDogcyxcbiAgICAgICAgZGVsdGFZOiBmXG4gICAgICB9LFxuICAgICAgdHlwZTogbVxuICAgIH07XG4gICAgaShcInBhbm5lZFwiLCB2KTtcbiAgfVxuICBmdW5jdGlvbiBkKHMpIHtcbiAgICBhLnZhbHVlID0gdC5pbml0aWFsWm9vbSwgaShcInpvb21cIiwge1xuICAgICAgem9vbTogYS52YWx1ZSxcbiAgICAgIHBhbjoge1xuICAgICAgICB4OiBuLnZhbHVlLngsXG4gICAgICAgIHk6IG4udmFsdWUueSxcbiAgICAgICAgZGVsdGFYOiAwLFxuICAgICAgICBkZWx0YVk6IDBcbiAgICAgIH0sXG4gICAgICB0eXBlOiBzXG4gICAgfSk7XG4gICAgbGV0IGYgPSB7XG4gICAgICB4OiB0LmluaXRpYWxQYW5YIC0gbi52YWx1ZS54LFxuICAgICAgeTogdC5pbml0aWFsUGFuWSAtIG4udmFsdWUueVxuICAgIH07XG4gICAgbi52YWx1ZSA9IHtcbiAgICAgIHg6IHQuaW5pdGlhbFBhblgsXG4gICAgICB5OiB0LmluaXRpYWxQYW5ZXG4gICAgfSwgaShcInBhbm5lZFwiLCB7XG4gICAgICB6b29tOiBhLnZhbHVlLFxuICAgICAgcGFuOiB7XG4gICAgICAgIHg6IG4udmFsdWUueCxcbiAgICAgICAgeTogbi52YWx1ZS55LFxuICAgICAgICBkZWx0YVg6IGYueCxcbiAgICAgICAgZGVsdGFZOiBmLnlcbiAgICAgIH0sXG4gICAgICB0eXBlOiBzXG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIHtcbiAgICB6b29tOiBrKCgpID0+IGEudmFsdWUpLFxuICAgIHBhbjogaygoKSA9PiBuLnZhbHVlKSxcbiAgICBzZXRab29tOiAocykgPT4ge1xuICAgICAgYS52YWx1ZSA9IHM7XG4gICAgfSxcbiAgICBzZXRQYW46IChzKSA9PiB7XG4gICAgICBuLnZhbHVlID0gcztcbiAgICB9LFxuICAgIGNoYW5nZVpvb206IGUsXG4gICAgY2hhbmdlUGFuOiBvLFxuICAgIGdvSG9tZTogZFxuICB9O1xufVxuZnVuY3Rpb24gQih0KSB7XG4gIGNvbnN0IGkgPSB0LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICByZXR1cm4ge1xuICAgIHg6IGkubGVmdCArIGkud2lkdGggLyAyLFxuICAgIHk6IGkudG9wICsgaS5oZWlnaHQgLyAyXG4gIH07XG59XG5mdW5jdGlvbiBRKHQsIGkpIHtcbiAgY29uc3QgbCA9IEIodCk7XG4gIHJldHVybiB7XG4gICAgeDogbC54ICsgaS54LFxuICAgIHk6IGwueSArIGkueVxuICB9O1xufVxuZnVuY3Rpb24gZWUoeyBwcm9wczogdCwgdHJhbnNmb3JtOiBpIH0pIHtcbiAgZnVuY3Rpb24gbCh1KSB7XG4gICAgaWYgKHQuZGlzYWJsZWQgfHwgIXQud2hlZWxFbmFibGVkIHx8ICF0Lnpvb21FbmFibGVkKSByZXR1cm47XG4gICAgY29uc3QgbiA9IE1hdGguYWJzKHUuZGVsdGFZKSA+IDAgPyB1LmRlbHRhWSA6IHUuZGVsdGFYLCBhID0gdC53aGVlbFpvb21TdGVwICogLTEgKiBuIC8gTWF0aC5hYnMobiksIGUgPSB7IHg6IHUuY2xpZW50WCwgeTogdS5jbGllbnRZIH07XG4gICAgaS5jaGFuZ2Vab29tKGEsIFwid2hlZWxcIiwgZSksIHUucHJldmVudERlZmF1bHQoKTtcbiAgfVxuICByZXR1cm4ge1xuICAgIG9uV2hlZWw6IGxcbiAgfTtcbn1cbmZ1bmN0aW9uIHRlKHtcbiAgcHJvcHM6IHQsXG4gIG9uQ2hhbmdlOiBpLFxuICBjb250YWluZXI6IGwsXG4gIHRhcmdldDogdVxufSkge1xuICBjb25zdCBuID0gSih7IHByb3BzOiB0LCBvbkNoYW5nZTogaSwgY29udGFpbmVyOiBsLCB0YXJnZXQ6IHUgfSksIGEgPSBHKHsgcHJvcHM6IHQsIHRyYW5zZm9ybTogbiB9KSwgZSA9IGVlKHsgcHJvcHM6IHQsIHRyYW5zZm9ybTogbiB9KSwgbyA9IEYoeyBwcm9wczogdCwgdHJhbnNmb3JtOiBuIH0pLCBkID0gQSh7IHByb3BzOiB0LCB0cmFuc2Zvcm06IG4gfSk7XG4gIHJldHVybiB7XG4gICAgem9vbTogbi56b29tLFxuICAgIHBhbjogbi5wYW4sXG4gICAgc2V0Wm9vbTogbi5zZXRab29tLFxuICAgIHNldFBhbjogbi5zZXRQYW4sXG4gICAgb25XaGVlbDogZS5vbldoZWVsLFxuICAgIG9uVG91Y2hTdGFydDogYS5vblRvdWNoU3RhcnQsXG4gICAgb25CdXR0b25VcDogZC5vbkJ1dHRvblVwLFxuICAgIG9uQnV0dG9uRG93bjogZC5vbkJ1dHRvbkRvd24sXG4gICAgb25Qb2ludGVyRG93bjogby5vblBvaW50ZXJEb3duLFxuICAgIG9uRGJsQ2xpY2s6IG8ub25EYmxDbGlja1xuICB9O1xufVxuY29uc3QgbmUgPSAvKiBAX19QVVJFX18gKi8gRSh7XG4gIF9fbmFtZTogXCJWdWVab29tYWJsZVwiLFxuICBwcm9wczoge1xuICAgIHpvb206IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IG51bGxcbiAgICB9LFxuICAgIHBhbjoge1xuICAgICAgdHlwZTogT2JqZWN0LFxuICAgICAgZGVmYXVsdDogbnVsbFxuICAgIH0sXG4gICAgc2VsZWN0b3I6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6IFwiKiA+ICpcIlxuICAgIH0sXG4gICAgbWF4Wm9vbToge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogM1xuICAgIH0sXG4gICAgbWluWm9vbToge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMC41XG4gICAgfSxcbiAgICBpbml0aWFsUGFuWDoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMFxuICAgIH0sXG4gICAgaW5pdGlhbFBhblk6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDBcbiAgICB9LFxuICAgIGluaXRpYWxab29tOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiAwLjVcbiAgICB9LFxuICAgIGRibENsaWNrWm9vbVN0ZXA6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDAuNFxuICAgIH0sXG4gICAgd2hlZWxab29tU3RlcDoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMC40XG4gICAgfSxcbiAgICBwYW5FbmFibGVkOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogITBcbiAgICB9LFxuICAgIHpvb21FbmFibGVkOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogITBcbiAgICB9LFxuICAgIG1vdXNlRW5hYmxlZDoge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6ICEwXG4gICAgfSxcbiAgICB0b3VjaEVuYWJsZWQ6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiAhMFxuICAgIH0sXG4gICAgZGJsQ2xpY2tFbmFibGVkOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogITBcbiAgICB9LFxuICAgIHdoZWVsRW5hYmxlZDoge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6ICEwXG4gICAgfSxcbiAgICBlbmFibGVDb250cm9sQnV0dG9uOiB7XG4gICAgICB0eXBlOiBCb29sZWFuLFxuICAgICAgZGVmYXVsdDogITBcbiAgICB9LFxuICAgIGJ1dHRvblBhblN0ZXA6IHtcbiAgICAgIHR5cGU6IE51bWJlcixcbiAgICAgIGRlZmF1bHQ6IDE1XG4gICAgfSxcbiAgICBidXR0b25ab29tU3RlcDoge1xuICAgICAgdHlwZTogTnVtYmVyLFxuICAgICAgZGVmYXVsdDogMC4xXG4gICAgfSxcbiAgICBkaXNhYmxlZDoge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6ICExXG4gICAgfSxcbiAgICB6b29tT3JpZ2luOiB7XG4gICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICBkZWZhdWx0OiBcInBvaW50ZXJcIlxuICAgIH1cbiAgfSxcbiAgZW1pdHM6IFtcInBhbm5lZFwiLCBcInpvb21cIiwgXCJ1cGRhdGU6em9vbVwiLCBcInVwZGF0ZTpwYW5cIl0sXG4gIHNldHVwKHQsIHsgZW1pdDogaSB9KSB7XG4gICAgbGV0IGwgPSBpLCB1ID0gdCwgbiA9IHcoKSwgYSA9IGsoKCkgPT4ge1xuICAgICAgdmFyIGY7XG4gICAgICByZXR1cm4gKGYgPSBuLnZhbHVlKSA9PSBudWxsID8gdm9pZCAwIDogZi5xdWVyeVNlbGVjdG9yKHUuc2VsZWN0b3IpO1xuICAgIH0pLCBlID0gdGUoeyBwcm9wczogdSwgb25DaGFuZ2U6IG8sIGNvbnRhaW5lcjogbiwgdGFyZ2V0OiBhIH0pO1xuICAgIGZ1bmN0aW9uIG8oZiwgbSkge1xuICAgICAgZiA9PT0gXCJ6b29tXCIgPyBsKFwidXBkYXRlOnpvb21cIiwgbS56b29tKSA6IGYgPT09IFwicGFubmVkXCIgJiYgbChcInVwZGF0ZTpwYW5cIiwgbS5wYW4pLCBsKGYsIG0pO1xuICAgIH1cbiAgICBsZXQgZCA9IGsoKCkgPT4gYHRyYW5zbGF0ZSgke2UucGFuLnZhbHVlLnh9cHgsICR7ZS5wYW4udmFsdWUueX1weCkgc2NhbGUoJHtlLnpvb20udmFsdWV9KWApO1xuICAgIGZ1bmN0aW9uIHMoKSB7XG4gICAgICBhLnZhbHVlICYmIChhLnZhbHVlLnN0eWxlLnRyYW5zZm9ybSA9IGQudmFsdWUsIGEudmFsdWUuc3R5bGUudHJhbnNmb3JtT3JpZ2luID0gXCJjZW50ZXIgY2VudGVyXCIsIGEudmFsdWUuc3R5bGUudHJhbnNpdGlvbiA9IFwidHJhbnNmb3JtIDAuMDdzIGVhc2Utb3V0XCIsIGEudmFsdWUuc3R5bGUudHJhbnNmb3JtQm94ID0gXCJmaWxsLWJveFwiKTtcbiAgICB9XG4gICAgcmV0dXJuIHooXG4gICAgICBkLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBzKCk7XG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBmbHVzaDogXCJwb3N0XCJcbiAgICAgIH1cbiAgICApLCBfKCgpID0+IHtcbiAgICAgIHMoKTtcbiAgICB9KSwgKGYsIG0pID0+ICh4KCksIGgoXCJkaXZcIiwge1xuICAgICAgcmVmX2tleTogXCJjb250YWluZXJcIixcbiAgICAgIHJlZjogbixcbiAgICAgIGNsYXNzOiBUKGYuJHN0eWxlLmNvbnRhaW5lciksXG4gICAgICBvbkRibGNsaWNrOiBtWzBdIHx8IChtWzBdID0gLy9AdHMtaWdub3JlXG4gICAgICAoLi4udikgPT4geShlKS5vbkRibENsaWNrICYmIHkoZSkub25EYmxDbGljayguLi52KSksXG4gICAgICBvblBvaW50ZXJkb3duOiBtWzFdIHx8IChtWzFdID0gLy9AdHMtaWdub3JlXG4gICAgICAoLi4udikgPT4geShlKS5vblBvaW50ZXJEb3duICYmIHkoZSkub25Qb2ludGVyRG93biguLi52KSksXG4gICAgICBvbldoZWVsOiBtWzJdIHx8IChtWzJdID0gLy9AdHMtaWdub3JlXG4gICAgICAoLi4udikgPT4geShlKS5vbldoZWVsICYmIHkoZSkub25XaGVlbCguLi52KSksXG4gICAgICBvblRvdWNoc3RhcnQ6IG1bM10gfHwgKG1bM10gPSAvL0B0cy1pZ25vcmVcbiAgICAgICguLi52KSA9PiB5KGUpLm9uVG91Y2hTdGFydCAmJiB5KGUpLm9uVG91Y2hTdGFydCguLi52KSlcbiAgICB9LCBbXG4gICAgICBQKGYuJHNsb3RzLCBcImRlZmF1bHRcIiwge30sIHZvaWQgMCwgITApLFxuICAgICAgUChmLiRzbG90cywgXCJidXR0b25zXCIsIHt9LCAoKSA9PiBbXG4gICAgICAgIHkodSkuZW5hYmxlQ29udHJvbEJ1dHRvbiA/ICh4KCksIE4ocSwge1xuICAgICAgICAgIGtleTogMCxcbiAgICAgICAgICBvbkJ1dHRvbmRvd246IHkoZSkub25CdXR0b25Eb3duLFxuICAgICAgICAgIG9uQnV0dG9udXA6IHkoZSkub25CdXR0b25VcFxuICAgICAgICB9LCBudWxsLCA4LCBbXCJvbkJ1dHRvbmRvd25cIiwgXCJvbkJ1dHRvbnVwXCJdKSkgOiBMKFwiXCIsICEwKVxuICAgICAgXSwgITApXG4gICAgXSwgMzQpKTtcbiAgfVxufSksIG9lID0gXCJfY29udGFpbmVyX2lyZHZjXzJcIiwgbGUgPSBcIl9idXR0b25zX2lyZHZjXzExXCIsIGllID0ge1xuICBjb250YWluZXI6IG9lLFxuICBidXR0b25zOiBsZVxufSwgYWUgPSB7XG4gICRzdHlsZTogaWVcbn0sIG1lID0gLyogQF9fUFVSRV9fICovIEMobmUsIFtbXCJfX2Nzc01vZHVsZXNcIiwgYWVdLCBbXCJfX3Njb3BlSWRcIiwgXCJkYXRhLXYtZmNlN2Q1MDFcIl1dKSwgdWUgPSB7IGtleTogMCB9LCByZSA9IHsga2V5OiAxIH0sIHNlID0gLyogQF9fUFVSRV9fICovIEUoe1xuICBfX25hbWU6IFwiU2Nyb2xsT3ZlcmxheVwiLFxuICBwcm9wczoge1xuICAgIGVuYWJsZVRvdWNoTG9jazoge1xuICAgICAgdHlwZTogQm9vbGVhbixcbiAgICAgIGRlZmF1bHQ6ICEwXG4gICAgfSxcbiAgICBlbmFibGVXaGVlbExvY2s6IHtcbiAgICAgIHR5cGU6IEJvb2xlYW4sXG4gICAgICBkZWZhdWx0OiAhMFxuICAgIH0sXG4gICAgd2hlZWxVbmxvY2tLZXk6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6IFwiQ29udHJvbFwiXG4gICAgfVxuICB9LFxuICBzZXR1cCh0KSB7XG4gICAgY29uc3QgaSA9IHQsIGwgPSB3KCExKSwgdSA9IHcoLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKSksIG4gPSB3KCExKSwgYSA9IHcoKTtcbiAgICBsZXQgZSA9IG51bGw7XG4gICAgXygoKSA9PiB7XG4gICAgICB2YXIgcjtcbiAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIG0pLCBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5dXBcIiwgdiksIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJ0b3VjaGVuZFwiLCBzKSwgZSA9IChyID0gYS52YWx1ZSkgPT0gbnVsbCA/IHZvaWQgMCA6IHIucXVlcnlTZWxlY3RvcihcIiN2LXpvb21hYmxlLWNvbnRyb2wtYnRuc1wiKTtcbiAgICB9KTtcbiAgICBmdW5jdGlvbiBvKHIpIHtcbiAgICAgIGlmICh1LnZhbHVlLmhhcyhpLndoZWVsVW5sb2NrS2V5KSkge1xuICAgICAgICByLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIG4udmFsdWUgPSAhMSwgbC52YWx1ZSA9ICEwLCBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgbC52YWx1ZSA9ICExO1xuICAgICAgfSwgMWUzKSwgci5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcbiAgICB9XG4gICAgZnVuY3Rpb24gZChyKSB7XG4gICAgICBpZiAoZSAmJiBlLmNvbnRhaW5zKHIudGFyZ2V0KSkge1xuICAgICAgICByLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIG4udmFsdWUgPSAhMCwgbC52YWx1ZSA9IHIudG91Y2hlcy5sZW5ndGggPCAyLCBsLnZhbHVlIHx8IHIucHJldmVudERlZmF1bHQoKTtcbiAgICB9XG4gICAgZnVuY3Rpb24gcyhyKSB7XG4gICAgICByLnRvdWNoZXMubGVuZ3RoID4gMCB8fCAobC52YWx1ZSA9ICExKTtcbiAgICB9XG4gICAgZnVuY3Rpb24gZihyKSB7XG4gICAgICBpZiAoZSAmJiBlLmNvbnRhaW5zKHIudGFyZ2V0KSkge1xuICAgICAgICByLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHIucG9pbnRlclR5cGUgPT09IFwibW91c2VcIiAmJiAobi52YWx1ZSA9ICExKTtcbiAgICB9XG4gICAgZnVuY3Rpb24gbShyKSB7XG4gICAgICB1LnZhbHVlLmFkZChyLmtleSksIHUudmFsdWUuaGFzKGkud2hlZWxVbmxvY2tLZXkpICYmIChsLnZhbHVlID0gITEpO1xuICAgIH1cbiAgICBmdW5jdGlvbiB2KHIpIHtcbiAgICAgIHUudmFsdWUuZGVsZXRlKHIua2V5KTtcbiAgICB9XG4gICAgcmV0dXJuIChyLCBwKSA9PiAoeCgpLCBoKFwiZGl2XCIsIHtcbiAgICAgIHJlZl9rZXk6IFwiY29udGFpbmVyXCIsXG4gICAgICByZWY6IGEsXG4gICAgICBjbGFzczogXCJjb250YWluZXJcIixcbiAgICAgIG9uV2hlZWxDYXB0dXJlOiBvLFxuICAgICAgb25Qb2ludGVyZG93bjogZixcbiAgICAgIG9uVG91Y2hzdGFydDogZFxuICAgIH0sIFtcbiAgICAgIFAoci4kc2xvdHMsIFwiZGVmYXVsdFwiLCB7IGRpc2FibGVJbnRlcmFjdGlvbjogbC52YWx1ZSB9LCB2b2lkIDAsICEwKSxcbiAgICAgIFAoci4kc2xvdHMsIFwib3ZlcmxheVwiLCB7IGNsYXNzOiBcIlwiIH0sICgpID0+IFtcbiAgICAgICAgYyhcImRpdlwiLCB7XG4gICAgICAgICAgY2xhc3M6IFQoW1wib3ZlcmxheVwiLCB7IGhpZGRlbjogIWwudmFsdWUgfV0pXG4gICAgICAgIH0sIFtcbiAgICAgICAgICBuLnZhbHVlID8gKHgoKSwgaChcInBcIiwgdWUsIFwiVXNlIHR3byBmaW5nZXJzIHRvIHBhblwiKSkgOiAoeCgpLCBoKFwicFwiLCByZSwgXCJVc2UgJ1wiICsgTShpLndoZWVsVW5sb2NrS2V5KSArIFwiJyArICdzY3JvbGwnIHRvIHpvb21cIiwgMSkpXG4gICAgICAgIF0sIDIpXG4gICAgICBdLCAhMClcbiAgICBdLCA1NDQpKTtcbiAgfVxufSksIGNlID0gLyogQF9fUFVSRV9fICovIEMoc2UsIFtbXCJfX3Njb3BlSWRcIiwgXCJkYXRhLXYtNzk1MmQzNmZcIl1dKTtcbmV4cG9ydCB7XG4gIGNlIGFzIFNjcm9sbE92ZXJsYXksXG4gIG1lIGFzIFZ1ZVpvb21hYmxlLFxuICBtZSBhcyBkZWZhdWx0XG59O1xuIiwiPHRlbXBsYXRlPlxuICA8ZGl2PlxuICAgIHt7IGVsZW1lbnQubmFtZSB9fVxuICAgIDxxLXBvcHVwLWVkaXQgdi1tb2RlbD1cImVsZW1lbnROYW1lXCJcbiAgICAgICAgICAgICAgICAgIGF1dG8tc2F2ZVxuICAgICAgICAgICAgICAgICAgYnV0dG9uc1xuICAgICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgIDxxLWlucHV0XG4gICAgICAgIDpsYWJlbD1cImxhYmVsXCJcbiAgICAgICAgdHlwZT1cInRleHRhcmVhXCJcbiAgICAgICAgdi1tb2RlbD1cInNjb3BlLnZhbHVlXCJcbiAgICAgICAgQGtleXVwLmN0cmwuZW50ZXI9XCJ2YWxpZGF0ZVwiXG4gICAgICAgIEBrZXl1cC5lc2M9XCJjYW5jZWxcIlxuICAgICAgICBkZW5zZVxuICAgICAgICBhdXRvZ3Jvd1xuICAgICAgICBhdXRvZm9jdXMgLz5cbiAgICA8L3EtcG9wdXAtZWRpdD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCBCYXNlTW9kZWwgZnJvbSAnc3RvcmVzL21vZGVscy9iYXNlbW9kZWwnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0cyhbICdjaGFuZ2UnIF0pXG5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICBlbGVtZW50OiB7IHR5cGU6IEJhc2VNb2RlbCwgZGVmYXVsdDogbnVsbCB9LFxuICAgICAgbGFiZWw6IHsgdHlwZTogU3RyaW5nLCBkZWZhdWx0OiBcIk5hbWVcIiB9XG4gIH0pXG5cbiAgY29uc3QgbmFtZSA9IHJlZihwcm9wcy5lbGVtZW50Lm5hbWUpXG5cbiAgY29uc3QgZWxlbWVudE5hbWUgPSBjb21wdXRlZCh7XG4gICAgICBnZXQgKCkge1xuICAgICAgICAgIHJldHVybiBwcm9wcy5lbGVtZW50ID8gcHJvcHMuZWxlbWVudC5uYW1lIDogXCJcIlxuICAgICAgfSxcbiAgICAgIHNldCAodmFsdWU6IHN0cmluZykge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQocHJvcHMuZWxlbWVudCwgeyBuYW1lOiB2YWx1ZSB9KVxuICAgICAgfVxuICB9KVxuXG4gIGZ1bmN0aW9uIHZhbGlkYXRlICgpIHtcbiAgICAgIC8vIElmIHRoZSBzZWxlY3QgaGFzIGZvY3VzLCB0aGVuIHVzZSB0aGUgc2VsZWN0ZWQgbmFtZS4gRWxzZSB1c2UgdGhlIGlucHV0IG5hbWUgdmFsdWUuXG5cbiAgICAgIGlmIChwcm9wcy5lbGVtZW50KSB7XG4gICAgICAgICAgc3RvcmUudXBkYXRlRWxlbWVudChwcm9wcy5lbGVtZW50LCB7IG5hbWU6IG5hbWUudmFsdWUgfSlcbiAgICAgIH1cbiAgICAgIGVtaXQoJ2NoYW5nZScsIG5hbWUudmFsdWUpXG4gIH1cblxuICBmdW5jdGlvbiBjYW5jZWwgKCkge1xuICAgICAgZW1pdCgnY2hhbmdlJywgcHJvcHMuZWxlbWVudC5uYW1lKVxuICB9XG5cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJFIiwieCIsImgiLCJiIiwiYyIsIlMiLCJ3IiwiayIsIl8iLCJ6IiwiVCIsInkiLCJQIiwiTiIsIkwiLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2NyZWF0ZVRleHRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlVk5vZGUiLCJfd2l0aEN0eCIsIl93aXRoS2V5cyIsIl93aXRoTW9kaWZpZXJzIl0sIm1hcHBpbmdzIjoiOztBQUNBLE1BQU0sSUFBSSxFQUFFLE9BQU8sV0FBVSxHQUFJLElBQUksRUFBRSxPQUFPLHdDQUF1QyxHQUFJLElBQUksRUFBRSxPQUFPLDhDQUE2QyxHQUFJLElBQUksRUFBRSxPQUFPLHNEQUFxRCxHQUFJLElBQUksRUFBRSxPQUFPLCtEQUErRCxJQUFJLEVBQUUsT0FBTyw2REFBNkQsSUFBSSxFQUFFLE9BQU8sNkRBQTZELElBQUksRUFBRSxPQUFPLDBEQUF5RCxHQUFJLElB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SUFBSSxDQUFDLENBQUMsZ0JBQWdCLEVBQUUsR0FBRyxDQUFDLGFBQWEsaUJBQWlCLENBQUMsQ0FBQzs7Ozs7Ozs7OztBQ2hwQnBGLFVBQU0sUUFBUSxnQkFBQTtBQUVkLFVBQU0sT0FBTztBQUViLFVBQU0sUUFBUTtBQUtkLFVBQU0sT0FBTyxJQUFJLE1BQU0sUUFBUSxJQUFJO0FBRW5DLFVBQU0sY0FBYyxTQUFTO0FBQUEsTUFDekIsTUFBTztBQUNILGVBQU8sTUFBTSxVQUFVLE1BQU0sUUFBUSxPQUFPO0FBQUEsTUFDaEQ7QUFBQSxNQUNBLElBQUssT0FBZTtBQUNoQixjQUFNLGNBQWMsTUFBTSxTQUFTLEVBQUUsTUFBTSxPQUFPO0FBQUEsTUFDdEQ7QUFBQSxJQUFBLENBQ0g7QUFFRCxhQUFTLFdBQVk7QUFHakIsVUFBSSxNQUFNLFNBQVM7QUFDZixjQUFNLGNBQWMsTUFBTSxTQUFTLEVBQUUsTUFBTSxLQUFLLE9BQU87QUFBQSxNQUMzRDtBQUNBLFdBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxJQUM3QjtBQUVBLGFBQVMsU0FBVTtBQUNmLFdBQUssVUFBVSxNQUFNLFFBQVEsSUFBSTtBQUFBLElBQ3JDOzs7Ozs7O3NCQXhEQUMsbUJBZ0JNLE9BQUEsTUFBQTtBQUFBLElBQUFDLGdCQUFBQyxnQkFmRCxPQUFBLFFBQVEsSUFBSSxJQUFHLEtBQ2xCLENBQUE7QUFBQSxJQUFBQyxZQWFlLFlBQUE7QUFBQSxNQUFBLFlBYlEsT0FBQTtBQUFBLE1BQUEsdUJBQUEsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsQ0FBQSxXQUFBLE9BQUEsY0FBVztBQUFBLE1BQ3BCLGFBQUE7QUFBQSxNQUNBLFNBQUE7QUFBQSxJQUFBLEdBQUE7QUFBQSxNQUVaLFNBQUFDLFFBQUEsQ0FRYyxVQVRXO0FBQUEsUUFDekJELFlBUWMsUUFBQTtBQUFBLFVBUFgsT0FBTyxPQUFBO0FBQUEsVUFDUixNQUFLO0FBQUEsVUFBQSxZQUNJLE1BQU07QUFBQSxVQUFBLHVCQUFBLENBQUEsV0FBTixNQUFNLFFBQUs7QUFBQSxVQUNuQixTQUFLO0FBQUEsWUFBQUUsU0FBQUMsY0FBYSxPQUFBLFVBQVEsQ0FBQSxNQUFBLENBQUEsR0FBQSxDQUFBLE9BQUEsQ0FBQTtBQUFBLFlBQUFELFNBQ2YsT0FBQSxRQUFNLENBQUEsS0FBQSxDQUFBO0FBQUEsVUFBQTtBQUFBLFVBQ2xCLE9BQUE7QUFBQSxVQUNBLFVBQUE7QUFBQSxVQUNBLFdBQUE7QUFBQSxRQUFBLEdBQUEsTUFBQSxHQUFBLENBQUEsU0FBQSxjQUFBLHVCQUFBLFNBQUEsQ0FBQTtBQUFBOzs7Ozs7IiwieF9nb29nbGVfaWdub3JlTGlzdCI6WzBdfQ==
