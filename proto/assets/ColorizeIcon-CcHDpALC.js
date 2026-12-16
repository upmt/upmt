import { T as TouchPan } from "./TouchPan-6JnZjKe9.js";
import { Q as QSlider } from "./QSlider-D6yyhLB0.js";
import { f as createComponent, U as useFormProps, z as useDarkProps, l as getCurrentInstance, A as useDark, r as ref, e as computed, C as watch, bI as testPattern, bJ as throttle, X as useFormInject, h, as as stop, $ as QIcon, D as hDir, n as nextTick, am as injectProp, aT as QDialog, a4 as defineComponent, aF as useModel, a5 as _export_sfc, a6 as createBlock, a7 as openBlock, a8 as withCtx, af as createVNode, W as QBtn } from "./index-Df3EhI8O.js";
import { Q as QTab, a as QTabs, u as useRenderCache, b as QTabPanel, c as QTabPanels } from "./QTabPanels-w7O2nTTJ.js";
import { Q as QMenu } from "./QMenu-BwrWUEip.js";
import { f as useAnchorProps, c as useAnchor } from "./position-engine-BQ4QwRW5.js";
import { a as DragElement } from "./DropZone-DuenLU6H.js";
const reRGBA = /^rgb(a)?\((\d{1,3}),(\d{1,3}),(\d{1,3}),?([01]?\.?\d*?)?\)$/;
function rgbToHex({ r, g, b, a }) {
  const alpha = a !== void 0;
  r = Math.round(r);
  g = Math.round(g);
  b = Math.round(b);
  if (r > 255 || g > 255 || b > 255 || alpha && a > 100) {
    throw new TypeError("Expected 3 numbers below 256 (and optionally one below 100)");
  }
  a = alpha ? (Math.round(255 * a / 100) | 1 << 8).toString(16).slice(1) : "";
  return "#" + (b | g << 8 | r << 16 | 1 << 24).toString(16).slice(1) + a;
}
function rgbToString({ r, g, b, a }) {
  return `rgb${a !== void 0 ? "a" : ""}(${r},${g},${b}${a !== void 0 ? "," + a / 100 : ""})`;
}
function hexToRgb(hex) {
  if (typeof hex !== "string") {
    throw new TypeError("Expected a string");
  }
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  } else if (hex.length === 4) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  }
  const num = parseInt(hex, 16);
  return hex.length > 6 ? { r: num >> 24 & 255, g: num >> 16 & 255, b: num >> 8 & 255, a: Math.round((num & 255) / 2.55) } : { r: num >> 16, g: num >> 8 & 255, b: num & 255 };
}
function hsvToRgb({ h: h2, s, v, a }) {
  let r, g, b;
  s = s / 100;
  v = v / 100;
  h2 = h2 / 360;
  const i = Math.floor(h2 * 6), f = h2 * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  switch (i % 6) {
    case 0:
      r = v;
      g = t;
      b = p;
      break;
    case 1:
      r = q;
      g = v;
      b = p;
      break;
    case 2:
      r = p;
      g = v;
      b = t;
      break;
    case 3:
      r = p;
      g = q;
      b = v;
      break;
    case 4:
      r = t;
      g = p;
      b = v;
      break;
    case 5:
      r = v;
      g = p;
      b = q;
      break;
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
    case min:
      h2 = 0;
      break;
    case r:
      h2 = g - b + d * (g < b ? 6 : 0);
      h2 /= 6 * d;
      break;
    case g:
      h2 = b - r + d * 2;
      h2 /= 6 * d;
      break;
    case b:
      h2 = r - g + d * 4;
      h2 /= 6 * d;
      break;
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
  const color = str.replace(/ /g, "");
  const m = reRGBA.exec(color);
  if (m === null) {
    return hexToRgb(color);
  }
  const rgb = {
    r: Math.min(255, parseInt(m[2], 10)),
    g: Math.min(255, parseInt(m[3], 10)),
    b: Math.min(255, parseInt(m[4], 10))
  };
  if (m[1]) {
    const alpha = parseFloat(m[5]);
    rgb.a = Math.min(1, isNaN(alpha) === true ? 1 : alpha) * 100;
  }
  return rgb;
}
function luminosity(color) {
  if (typeof color !== "string" && (!color || color.r === void 0)) {
    throw new TypeError("Expected a string or a {r, g, b} object as color");
  }
  const rgb = typeof color === "string" ? textToRgb(color) : color, r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255, R = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4), G = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4), B = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);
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
const QColor = createComponent({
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
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance();
    const { $q } = proxy;
    const isDark = useDark(props, $q);
    const { getCache } = useRenderCache();
    const spectrumRef = ref(null);
    const errorIconRef = ref(null);
    const forceHex = computed(() => props.formatModel === "auto" ? null : props.formatModel.indexOf("hex") !== -1);
    const forceAlpha = computed(() => props.formatModel === "auto" ? null : props.formatModel.indexOf("a") !== -1);
    const topView = ref(
      props.formatModel === "auto" ? props.modelValue === void 0 || props.modelValue === null || props.modelValue === "" || props.modelValue.startsWith("#") ? "hex" : "rgb" : props.formatModel.startsWith("hex") ? "hex" : "rgb"
    );
    const view = ref(props.defaultView);
    const model = ref(parseModel(props.modelValue || props.defaultValue));
    const editable = computed(() => props.disable !== true && props.readonly !== true);
    const isHex = computed(
      () => props.modelValue === void 0 || props.modelValue === null || props.modelValue === "" || props.modelValue.startsWith("#")
    );
    const isOutputHex = computed(() => forceHex.value !== null ? forceHex.value : isHex.value);
    const formAttrs = computed(() => ({
      type: "hidden",
      name: props.name,
      value: model.value[isOutputHex.value === true ? "hex" : "rgb"]
    }));
    const injectFormInput = useFormInject(formAttrs);
    const hasAlpha = computed(() => forceAlpha.value !== null ? forceAlpha.value : model.value.a !== void 0);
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
      [$q.lang.rtl === true ? "right" : "left"]: `${model.value.s}%`
    }));
    const computedPalette = computed(() => props.palette !== void 0 && props.palette.length !== 0 ? props.palette : palette);
    const classes = computed(
      () => "q-color-picker" + (props.bordered === true ? " q-color-picker--bordered" : "") + (props.square === true ? " q-color-picker--square no-border-radius" : "") + (props.flat === true ? " q-color-picker--flat no-shadow" : "") + (props.disable === true ? " disabled" : "") + (isDark.value === true ? " q-color-picker--dark q-dark" : "")
    );
    const attributes = computed(() => props.disable === true ? { "aria-disabled": "true" } : {});
    const spectrumDirective = computed(() => {
      return [[
        TouchPan,
        onSpectrumPan,
        void 0,
        { prevent: true, stop: true, mouse: true }
      ]];
    });
    watch(() => props.modelValue, (v) => {
      const localModel = parseModel(v || props.defaultValue);
      if (localModel.hex !== model.value.hex) {
        model.value = localModel;
      }
    });
    watch(() => props.defaultValue, (v) => {
      if (!props.modelValue && v) {
        const localModel = parseModel(v);
        if (localModel.hex !== model.value.hex) {
          model.value = localModel;
        }
      }
    });
    function updateModel(rgb, change) {
      model.value.hex = rgbToHex(rgb);
      model.value.rgb = rgbToString(rgb);
      model.value.r = rgb.r;
      model.value.g = rgb.g;
      model.value.b = rgb.b;
      model.value.a = rgb.a;
      const value = model.value[isOutputHex.value === true ? "hex" : "rgb"];
      emit("update:modelValue", value);
      change === true && emit("change", value);
    }
    function parseModel(v) {
      const alpha = forceAlpha.value !== void 0 ? forceAlpha.value : props.formatModel === "auto" ? null : props.formatModel.indexOf("a") !== -1;
      if (typeof v !== "string" || v.length === 0 || testPattern.anyColor(v.replace(/ /g, "")) !== true) {
        return {
          h: 0,
          s: 0,
          v: 0,
          r: 0,
          g: 0,
          b: 0,
          a: alpha === true ? 100 : void 0,
          hex: void 0,
          rgb: void 0
        };
      }
      const model2 = textToRgb(v);
      if (alpha === true && model2.a === void 0) {
        model2.a = 100;
      }
      model2.hex = rgbToHex(model2);
      model2.rgb = rgbToString(model2);
      return Object.assign(model2, rgbToHsv(model2));
    }
    function changeSpectrum(left, top, change) {
      const panel = spectrumRef.value;
      if (panel === null) return;
      const width = panel.clientWidth, height = panel.clientHeight, rect = panel.getBoundingClientRect();
      let x = Math.min(width, Math.max(0, left - rect.left));
      if ($q.lang.rtl === true) {
        x = width - x;
      }
      const y = Math.min(height, Math.max(0, top - rect.top)), s = Math.round(100 * x / width), v = Math.round(100 * Math.max(0, Math.min(1, -(y / height) + 1))), rgb = hsvToRgb({
        h: model.value.h,
        s,
        v,
        a: hasAlpha.value === true ? model.value.a : void 0
      });
      model.value.s = s;
      model.value.v = v;
      updateModel(rgb, change);
    }
    function onHue(val, change) {
      const h2 = Math.round(val);
      const rgb = hsvToRgb({
        h: h2,
        s: model.value.s,
        v: model.value.v,
        a: hasAlpha.value === true ? model.value.a : void 0
      });
      model.value.h = h2;
      updateModel(rgb, change);
    }
    function onHueChange(val) {
      onHue(val, true);
    }
    function onNumericChange(value, formatModel, max, evt, change) {
      evt !== void 0 && stop(evt);
      if (!/^[0-9]+$/.test(value)) {
        change === true && proxy.$forceUpdate();
        return;
      }
      const val = Math.floor(Number(value));
      if (val < 0 || val > max) {
        change === true && proxy.$forceUpdate();
        return;
      }
      const rgb = {
        r: formatModel === "r" ? val : model.value.r,
        g: formatModel === "g" ? val : model.value.g,
        b: formatModel === "b" ? val : model.value.b,
        a: hasAlpha.value === true ? formatModel === "a" ? val : model.value.a : void 0
      };
      if (formatModel !== "a") {
        const hsv = rgbToHsv(rgb);
        model.value.h = hsv.h;
        model.value.s = hsv.s;
        model.value.v = hsv.v;
      }
      updateModel(rgb, change);
      if (change !== true && evt?.target.selectionEnd !== void 0) {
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
        if (inp.length !== (hasAlpha.value === true ? 9 : 7) || !/^#[0-9A-Fa-f]+$/.test(inp)) {
          return true;
        }
        rgb = hexToRgb(inp);
      } else {
        let model2;
        if (!inp.endsWith(")")) {
          return true;
        } else if (hasAlpha.value !== true && inp.startsWith("rgb(")) {
          model2 = inp.substring(4, inp.length - 1).split(",").map((n) => parseInt(n, 10));
          if (model2.length !== 3 || !/^rgb\([0-9]{1,3},[0-9]{1,3},[0-9]{1,3}\)$/.test(inp)) {
            return true;
          }
        } else if (hasAlpha.value === true && inp.startsWith("rgba(")) {
          model2 = inp.substring(5, inp.length - 1).split(",");
          if (model2.length !== 4 || !/^rgba\([0-9]{1,3},[0-9]{1,3},[0-9]{1,3},(0|0\.[0-9]+[1-9]|0\.[1-9]+|1)\)$/.test(inp)) {
            return true;
          }
          for (let i = 0; i < 3; i++) {
            const v2 = parseInt(model2[i], 10);
            if (v2 < 0 || v2 > 255) {
              return true;
            }
            model2[i] = v2;
          }
          const v = parseFloat(model2[3]);
          if (v < 0 || v > 1) {
            return true;
          }
          model2[3] = v;
        } else {
          return true;
        }
        if (model2[0] < 0 || model2[0] > 255 || model2[1] < 0 || model2[1] > 255 || model2[2] < 0 || model2[2] > 255 || hasAlpha.value === true && (model2[3] < 0 || model2[3] > 1)) {
          return true;
        }
        rgb = {
          r: model2[0],
          g: model2[1],
          b: model2[2],
          a: hasAlpha.value === true ? model2[3] * 100 : void 0
        };
      }
      const hsv = rgbToHsv(rgb);
      model.value.h = hsv.h;
      model.value.s = hsv.s;
      model.value.v = hsv.v;
      updateModel(rgb, change);
      if (change !== true) {
        const index = evt.target.selectionEnd;
        nextTick(() => {
          evt.target.setSelectionRange(index, index);
        });
      }
    }
    function onPalettePick(color) {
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
        changeSpectrum(
          evt.position.left,
          evt.position.top,
          true
        );
      } else {
        onSpectrumChange(evt);
      }
    }
    const onSpectrumChange = throttle(
      (evt) => {
        changeSpectrum(evt.position.left, evt.position.top);
      },
      20
    );
    function onSpectrumClick(evt) {
      changeSpectrum(
        evt.pageX - window.pageXOffset,
        evt.pageY - window.pageYOffset,
        true
      );
    }
    function onActivate(evt) {
      changeSpectrum(
        evt.pageX - window.pageXOffset,
        evt.pageY - window.pageYOffset
      );
    }
    function updateErrorIcon(val) {
      if (errorIconRef.value !== null) {
        errorIconRef.value.$el.style.opacity = val ? 1 : 0;
      }
    }
    function setTopView(val) {
      topView.value = val;
    }
    function getHeader() {
      const child = [];
      props.noHeaderTabs !== true && child.push(
        h(QTabs, {
          class: "q-color-picker__header-tabs",
          modelValue: topView.value,
          dense: true,
          align: "justify",
          "onUpdate:modelValue": setTopView
        }, () => [
          h(QTab, {
            label: "HEX" + (hasAlpha.value === true ? "A" : ""),
            name: "hex",
            ripple: false
          }),
          h(QTab, {
            label: "RGB" + (hasAlpha.value === true ? "A" : ""),
            name: "rgb",
            ripple: false
          })
        ])
      );
      child.push(
        h("div", {
          class: "q-color-picker__header-banner row flex-center no-wrap"
        }, [
          h("input", {
            class: "fit",
            value: model.value[topView.value],
            ...editable.value !== true ? { readonly: true } : {},
            ...getCache("topIn", {
              onInput: (evt) => {
                updateErrorIcon(onEditorChange(evt) === true);
              },
              onChange: stop,
              onBlur: (evt) => {
                onEditorChange(evt, true) === true && proxy.$forceUpdate();
                updateErrorIcon(false);
              }
            })
          }),
          h(QIcon, {
            ref: errorIconRef,
            class: "q-color-picker__error-icon absolute no-pointer-events",
            name: $q.iconSet.type.negative
          })
        ])
      );
      return h("div", {
        class: "q-color-picker__header relative-position overflow-hidden"
      }, [
        h("div", { class: "q-color-picker__header-bg absolute-full" }),
        h("div", {
          class: headerClass.value,
          style: currentBgColor.value
        }, child)
      ]);
    }
    function getContent() {
      return h(QTabPanels, {
        modelValue: view.value,
        animated: true
      }, () => [
        h(QTabPanel, {
          class: "q-color-picker__spectrum-tab overflow-hidden",
          name: "spectrum"
        }, getSpectrumTab),
        h(QTabPanel, {
          class: "q-pa-md q-color-picker__tune-tab",
          name: "tune"
        }, getTuneTab),
        h(QTabPanel, {
          class: "q-color-picker__palette-tab",
          name: "palette"
        }, getPaletteTab)
      ]);
    }
    function setView(val) {
      view.value = val;
    }
    function getFooter() {
      return h("div", {
        class: "q-color-picker__footer relative-position overflow-hidden"
      }, [
        h(QTabs, {
          class: "absolute-full",
          modelValue: view.value,
          dense: true,
          align: "justify",
          "onUpdate:modelValue": setView
        }, () => [
          h(QTab, {
            icon: $q.iconSet.colorPicker.spectrum,
            name: "spectrum",
            ripple: false
          }),
          h(QTab, {
            icon: $q.iconSet.colorPicker.tune,
            name: "tune",
            ripple: false
          }),
          h(QTab, {
            icon: $q.iconSet.colorPicker.palette,
            name: "palette",
            ripple: false
          })
        ])
      ]);
    }
    function getSpectrumTab() {
      const data = {
        ref: spectrumRef,
        class: "q-color-picker__spectrum non-selectable relative-position cursor-pointer" + (editable.value !== true ? " readonly" : ""),
        style: spectrumStyle.value,
        ...editable.value === true ? {
          onClick: onSpectrumClick,
          onMousedown: onActivate
        } : {}
      };
      const child = [
        h("div", { style: { paddingBottom: "100%" } }),
        h("div", { class: "q-color-picker__spectrum-white absolute-full" }),
        h("div", { class: "q-color-picker__spectrum-black absolute-full" }),
        h("div", {
          class: "absolute",
          style: spectrumPointerStyle.value
        }, [
          model.value.hex !== void 0 ? h("div", { class: "q-color-picker__spectrum-circle" }) : null
        ])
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
          readonly: editable.value !== true,
          thumbPath,
          "onUpdate:modelValue": onHue,
          onChange: onHueChange
        })
      ];
      hasAlpha.value === true && sliders.push(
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
          readonly: editable.value !== true,
          hideSelection: true,
          thumbPath,
          ...getCache("alphaSlide", {
            "onUpdate:modelValue": (value) => onNumericChange(value, "a", 100),
            onChange: (value) => onNumericChange(value, "a", 100, void 0, true)
          })
        })
      );
      return [
        hDir("div", data, child, "spec", editable.value, () => spectrumDirective.value),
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
            dark: isDark.value,
            readonly: editable.value !== true,
            ...getCache("rSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "r", 255),
              onChange: (value) => onNumericChange(value, "r", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.r,
            maxlength: 3,
            readonly: editable.value !== true,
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
            dark: isDark.value,
            readonly: editable.value !== true,
            ...getCache("gSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "g", 255),
              onChange: (value) => onNumericChange(value, "g", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.g,
            maxlength: 3,
            readonly: editable.value !== true,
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
            readonly: editable.value !== true,
            dark: isDark.value,
            ...getCache("bSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "b", 255),
              onChange: (value) => onNumericChange(value, "b", 255, void 0, true)
            })
          }),
          h("input", {
            value: model.value.b,
            maxlength: 3,
            readonly: editable.value !== true,
            onChange: stop,
            ...getCache("bIn", {
              onInput: (evt) => onNumericChange(evt.target.value, "b", 255, evt),
              onBlur: (evt) => onNumericChange(evt.target.value, "b", 255, evt, true)
            })
          })
        ]),
        hasAlpha.value === true ? h("div", { class: "row items-center no-wrap" }, [
          h("div", "A"),
          h(QSlider, {
            modelValue: model.value.a,
            color: "grey",
            readonly: editable.value !== true,
            dark: isDark.value,
            ...getCache("aSlide", {
              "onUpdate:modelValue": (value) => onNumericChange(value, "a", 100),
              onChange: (value) => onNumericChange(value, "a", 100, void 0, true)
            })
          }),
          h("input", {
            value: model.value.a,
            maxlength: 3,
            readonly: editable.value !== true,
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
      const fn = (color) => h("div", {
        class: "q-color-picker__cube col-auto",
        style: { backgroundColor: color },
        ...editable.value === true ? getCache("palette#" + color, {
          onClick: () => {
            onPalettePick(color);
          }
        }) : {}
      });
      return [
        h("div", {
          class: "row items-center q-color-picker__palette-rows" + (editable.value === true ? " q-color-picker__palette-rows--editable" : "")
        }, computedPalette.value.map(fn))
      ];
    }
    return () => {
      const child = [getContent()];
      if (props.name !== void 0 && props.disable !== true) {
        injectFormInput(child, "push");
      }
      props.noHeader !== true && child.unshift(
        getHeader()
      );
      props.noFooter !== true && child.push(
        getFooter()
      );
      return h("div", {
        class: classes.value,
        ...attributes.value
      }, child);
    };
  }
});
const QPopupProxy = createComponent({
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
    const { $q } = proxy;
    const showing = ref(false);
    const popupRef = ref(null);
    const breakpoint = computed(() => parseInt(props.breakpoint, 10));
    const { canShow } = useAnchor({ showing });
    function getType() {
      return $q.screen.width < breakpoint.value || $q.screen.height < breakpoint.value ? "dialog" : "menu";
    }
    const type = ref(getType());
    const popupProps = computed(
      () => type.value === "menu" ? { maxHeight: "99vh" } : {}
    );
    watch(() => getType(), (val) => {
      if (showing.value !== true) {
        type.value = val;
      }
    });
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
        canShow(evt) === true && popupRef.value.show(evt);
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
const _sfc_main = /* @__PURE__ */ defineComponent({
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
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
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
const ColorizeIcon = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "ColorizeIcon.vue"]]);
export {
  ColorizeIcon as C
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQ29sb3JpemVJY29uLUNjSERwQUxDLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy91dGlscy9jb2xvcnMvY29sb3JzLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9jb2xvci9RQ29sb3IuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb25lbnRzL3BvcHVwLXByb3h5L1FQb3B1cFByb3h5LmpzIiwiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvQ29sb3JpemVJY29uLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCByZVJHQkEgPSAvXnJnYihhKT9cXCgoXFxkezEsM30pLChcXGR7MSwzfSksKFxcZHsxLDN9KSw/KFswMV0/XFwuP1xcZCo/KT9cXCkkL1xuXG5leHBvcnQgZnVuY3Rpb24gcmdiVG9IZXggKHsgciwgZywgYiwgYSB9KSB7XG4gIGNvbnN0IGFscGhhID0gYSAhPT0gdm9pZCAwXG5cbiAgciA9IE1hdGgucm91bmQocilcbiAgZyA9IE1hdGgucm91bmQoZylcbiAgYiA9IE1hdGgucm91bmQoYilcblxuICBpZiAoXG4gICAgciA+IDI1NVxuICAgIHx8IGcgPiAyNTVcbiAgICB8fCBiID4gMjU1XG4gICAgfHwgKGFscGhhICYmIGEgPiAxMDApXG4gICkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIDMgbnVtYmVycyBiZWxvdyAyNTYgKGFuZCBvcHRpb25hbGx5IG9uZSBiZWxvdyAxMDApJylcbiAgfVxuXG4gIGEgPSBhbHBoYVxuICAgID8gKE1hdGgucm91bmQoMjU1ICogYSAvIDEwMCkgfCAxIDw8IDgpLnRvU3RyaW5nKDE2KS5zbGljZSgxKVxuICAgIDogJydcblxuICByZXR1cm4gJyMnICsgKChiIHwgZyA8PCA4IHwgciA8PCAxNikgfCAxIDw8IDI0KS50b1N0cmluZygxNikuc2xpY2UoMSkgKyBhXG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZ2JUb1N0cmluZyAoeyByLCBnLCBiLCBhIH0pIHtcbiAgcmV0dXJuIGByZ2IkeyBhICE9PSB2b2lkIDAgPyAnYScgOiAnJyB9KCR7IHIgfSwkeyBnIH0sJHsgYiB9JHsgYSAhPT0gdm9pZCAwID8gJywnICsgKGEgLyAxMDApIDogJycgfSlgXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoZXhUb1JnYiAoaGV4KSB7XG4gIGlmICh0eXBlb2YgaGV4ICE9PSAnc3RyaW5nJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgc3RyaW5nJylcbiAgfVxuXG4gIGhleCA9IGhleC5yZXBsYWNlKC9eIy8sICcnKVxuXG4gIGlmIChoZXgubGVuZ3RoID09PSAzKSB7XG4gICAgaGV4ID0gaGV4WyAwIF0gKyBoZXhbIDAgXSArIGhleFsgMSBdICsgaGV4WyAxIF0gKyBoZXhbIDIgXSArIGhleFsgMiBdXG4gIH1cbiAgZWxzZSBpZiAoaGV4Lmxlbmd0aCA9PT0gNCkge1xuICAgIGhleCA9IGhleFsgMCBdICsgaGV4WyAwIF0gKyBoZXhbIDEgXSArIGhleFsgMSBdICsgaGV4WyAyIF0gKyBoZXhbIDIgXSArIGhleFsgMyBdICsgaGV4WyAzIF1cbiAgfVxuXG4gIGNvbnN0IG51bSA9IHBhcnNlSW50KGhleCwgMTYpXG5cbiAgcmV0dXJuIGhleC5sZW5ndGggPiA2XG4gICAgPyB7IHI6IG51bSA+PiAyNCAmIDI1NSwgZzogbnVtID4+IDE2ICYgMjU1LCBiOiBudW0gPj4gOCAmIDI1NSwgYTogTWF0aC5yb3VuZCgobnVtICYgMjU1KSAvIDIuNTUpIH1cbiAgICA6IHsgcjogbnVtID4+IDE2LCBnOiBudW0gPj4gOCAmIDI1NSwgYjogbnVtICYgMjU1IH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhzdlRvUmdiICh7IGgsIHMsIHYsIGEgfSkge1xuICBsZXQgciwgZywgYlxuICBzID0gcyAvIDEwMFxuICB2ID0gdiAvIDEwMFxuXG4gIGggPSBoIC8gMzYwXG4gIGNvbnN0XG4gICAgaSA9IE1hdGguZmxvb3IoaCAqIDYpLFxuICAgIGYgPSBoICogNiAtIGksXG4gICAgcCA9IHYgKiAoMSAtIHMpLFxuICAgIHEgPSB2ICogKDEgLSBmICogcyksXG4gICAgdCA9IHYgKiAoMSAtICgxIC0gZikgKiBzKVxuXG4gIHN3aXRjaCAoaSAlIDYpIHtcbiAgICBjYXNlIDA6XG4gICAgICByID0gdlxuICAgICAgZyA9IHRcbiAgICAgIGIgPSBwXG4gICAgICBicmVha1xuICAgIGNhc2UgMTpcbiAgICAgIHIgPSBxXG4gICAgICBnID0gdlxuICAgICAgYiA9IHBcbiAgICAgIGJyZWFrXG4gICAgY2FzZSAyOlxuICAgICAgciA9IHBcbiAgICAgIGcgPSB2XG4gICAgICBiID0gdFxuICAgICAgYnJlYWtcbiAgICBjYXNlIDM6XG4gICAgICByID0gcFxuICAgICAgZyA9IHFcbiAgICAgIGIgPSB2XG4gICAgICBicmVha1xuICAgIGNhc2UgNDpcbiAgICAgIHIgPSB0XG4gICAgICBnID0gcFxuICAgICAgYiA9IHZcbiAgICAgIGJyZWFrXG4gICAgY2FzZSA1OlxuICAgICAgciA9IHZcbiAgICAgIGcgPSBwXG4gICAgICBiID0gcVxuICAgICAgYnJlYWtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcjogTWF0aC5yb3VuZChyICogMjU1KSxcbiAgICBnOiBNYXRoLnJvdW5kKGcgKiAyNTUpLFxuICAgIGI6IE1hdGgucm91bmQoYiAqIDI1NSksXG4gICAgYVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZ2JUb0hzdiAoeyByLCBnLCBiLCBhIH0pIHtcbiAgY29uc3RcbiAgICBtYXggPSBNYXRoLm1heChyLCBnLCBiKSxcbiAgICBtaW4gPSBNYXRoLm1pbihyLCBnLCBiKSxcbiAgICBkID0gbWF4IC0gbWluLFxuICAgIHMgPSAobWF4ID09PSAwID8gMCA6IGQgLyBtYXgpLFxuICAgIHYgPSBtYXggLyAyNTVcbiAgbGV0IGhcblxuICBzd2l0Y2ggKG1heCkge1xuICAgIGNhc2UgbWluOlxuICAgICAgaCA9IDBcbiAgICAgIGJyZWFrXG4gICAgY2FzZSByOlxuICAgICAgaCA9IChnIC0gYikgKyBkICogKGcgPCBiID8gNiA6IDApXG4gICAgICBoIC89IDYgKiBkXG4gICAgICBicmVha1xuICAgIGNhc2UgZzpcbiAgICAgIGggPSAoYiAtIHIpICsgZCAqIDJcbiAgICAgIGggLz0gNiAqIGRcbiAgICAgIGJyZWFrXG4gICAgY2FzZSBiOlxuICAgICAgaCA9IChyIC0gZykgKyBkICogNFxuICAgICAgaCAvPSA2ICogZFxuICAgICAgYnJlYWtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaDogTWF0aC5yb3VuZChoICogMzYwKSxcbiAgICBzOiBNYXRoLnJvdW5kKHMgKiAxMDApLFxuICAgIHY6IE1hdGgucm91bmQodiAqIDEwMCksXG4gICAgYVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0ZXh0VG9SZ2IgKHN0cikge1xuICBpZiAodHlwZW9mIHN0ciAhPT0gJ3N0cmluZycpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZycpXG4gIH1cblxuICBjb25zdCBjb2xvciA9IHN0ci5yZXBsYWNlKC8gL2csICcnKVxuXG4gIGNvbnN0IG0gPSByZVJHQkEuZXhlYyhjb2xvcilcblxuICBpZiAobSA9PT0gbnVsbCkge1xuICAgIHJldHVybiBoZXhUb1JnYihjb2xvcilcbiAgfVxuXG4gIGNvbnN0IHJnYiA9IHtcbiAgICByOiBNYXRoLm1pbigyNTUsIHBhcnNlSW50KG1bIDIgXSwgMTApKSxcbiAgICBnOiBNYXRoLm1pbigyNTUsIHBhcnNlSW50KG1bIDMgXSwgMTApKSxcbiAgICBiOiBNYXRoLm1pbigyNTUsIHBhcnNlSW50KG1bIDQgXSwgMTApKVxuICB9XG5cbiAgaWYgKG1bIDEgXSkge1xuICAgIGNvbnN0IGFscGhhID0gcGFyc2VGbG9hdChtWyA1IF0pXG4gICAgcmdiLmEgPSBNYXRoLm1pbigxLCBpc05hTihhbHBoYSkgPT09IHRydWUgPyAxIDogYWxwaGEpICogMTAwXG4gIH1cblxuICByZXR1cm4gcmdiXG59XG5cbi8qIHdvcmtzIGFzIGRhcmtlbiBpZiBwZXJjZW50IDwgMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxpZ2h0ZW4gKGNvbG9yLCBwZXJjZW50KSB7XG4gIGlmICh0eXBlb2YgY29sb3IgIT09ICdzdHJpbmcnKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcgYXMgY29sb3InKVxuICB9XG4gIGlmICh0eXBlb2YgcGVyY2VudCAhPT0gJ251bWJlcicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIG51bWVyaWMgcGVyY2VudCcpXG4gIH1cblxuICBjb25zdCByZ2IgPSB0ZXh0VG9SZ2IoY29sb3IpLFxuICAgIHQgPSBwZXJjZW50IDwgMCA/IDAgOiAyNTUsXG4gICAgcCA9IE1hdGguYWJzKHBlcmNlbnQpIC8gMTAwLFxuICAgIFIgPSByZ2IucixcbiAgICBHID0gcmdiLmcsXG4gICAgQiA9IHJnYi5iXG5cbiAgcmV0dXJuICcjJyArIChcbiAgICAweDEwMDAwMDAgKyAoTWF0aC5yb3VuZCgodCAtIFIpICogcCkgKyBSKSAqIDB4MTAwMDBcbiAgICArIChNYXRoLnJvdW5kKCh0IC0gRykgKiBwKSArIEcpICogMHgxMDBcbiAgICArIChNYXRoLnJvdW5kKCh0IC0gQikgKiBwKSArIEIpXG4gICkudG9TdHJpbmcoMTYpLnNsaWNlKDEpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsdW1pbm9zaXR5IChjb2xvcikge1xuICBpZiAodHlwZW9mIGNvbG9yICE9PSAnc3RyaW5nJyAmJiAoIWNvbG9yIHx8IGNvbG9yLnIgPT09IHZvaWQgMCkpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBhIHN0cmluZyBvciBhIHtyLCBnLCBifSBvYmplY3QgYXMgY29sb3InKVxuICB9XG5cbiAgY29uc3RcbiAgICByZ2IgPSB0eXBlb2YgY29sb3IgPT09ICdzdHJpbmcnID8gdGV4dFRvUmdiKGNvbG9yKSA6IGNvbG9yLFxuICAgIHIgPSByZ2IuciAvIDI1NSxcbiAgICBnID0gcmdiLmcgLyAyNTUsXG4gICAgYiA9IHJnYi5iIC8gMjU1LFxuICAgIFIgPSByIDw9IDAuMDM5MjggPyByIC8gMTIuOTIgOiBNYXRoLnBvdygociArIDAuMDU1KSAvIDEuMDU1LCAyLjQpLFxuICAgIEcgPSBnIDw9IDAuMDM5MjggPyBnIC8gMTIuOTIgOiBNYXRoLnBvdygoZyArIDAuMDU1KSAvIDEuMDU1LCAyLjQpLFxuICAgIEIgPSBiIDw9IDAuMDM5MjggPyBiIC8gMTIuOTIgOiBNYXRoLnBvdygoYiArIDAuMDU1KSAvIDEuMDU1LCAyLjQpXG4gIHJldHVybiAwLjIxMjYgKiBSICsgMC43MTUyICogRyArIDAuMDcyMiAqIEJcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJyaWdodG5lc3MgKGNvbG9yKSB7XG4gIGlmICh0eXBlb2YgY29sb3IgIT09ICdzdHJpbmcnICYmICghY29sb3IgfHwgY29sb3IuciA9PT0gdm9pZCAwKSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgc3RyaW5nIG9yIGEge3IsIGcsIGJ9IG9iamVjdCBhcyBjb2xvcicpXG4gIH1cblxuICBjb25zdCByZ2IgPSB0eXBlb2YgY29sb3IgPT09ICdzdHJpbmcnXG4gICAgPyB0ZXh0VG9SZ2IoY29sb3IpXG4gICAgOiBjb2xvclxuXG4gIHJldHVybiAocmdiLnIgKiAyOTkgKyByZ2IuZyAqIDU4NyArIHJnYi5iICogMTE0KSAvIDEwMDBcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJsZW5kIChmZ0NvbG9yLCBiZ0NvbG9yKSB7XG4gIGlmICh0eXBlb2YgZmdDb2xvciAhPT0gJ3N0cmluZycgJiYgKCFmZ0NvbG9yIHx8IGZnQ29sb3IuciA9PT0gdm9pZCAwKSkge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ0V4cGVjdGVkIGEgc3RyaW5nIG9yIGEge3IsIGcsIGJbLCBhXX0gb2JqZWN0IGFzIGZnQ29sb3InKVxuICB9XG5cbiAgaWYgKHR5cGVvZiBiZ0NvbG9yICE9PSAnc3RyaW5nJyAmJiAoIWJnQ29sb3IgfHwgYmdDb2xvci5yID09PSB2b2lkIDApKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcgb3IgYSB7ciwgZywgYlssIGFdfSBvYmplY3QgYXMgYmdDb2xvcicpXG4gIH1cblxuICBjb25zdFxuICAgIHJnYjEgPSB0eXBlb2YgZmdDb2xvciA9PT0gJ3N0cmluZycgPyB0ZXh0VG9SZ2IoZmdDb2xvcikgOiBmZ0NvbG9yLFxuICAgIHIxID0gcmdiMS5yIC8gMjU1LFxuICAgIGcxID0gcmdiMS5nIC8gMjU1LFxuICAgIGIxID0gcmdiMS5iIC8gMjU1LFxuICAgIGExID0gcmdiMS5hICE9PSB2b2lkIDAgPyByZ2IxLmEgLyAxMDAgOiAxLFxuICAgIHJnYjIgPSB0eXBlb2YgYmdDb2xvciA9PT0gJ3N0cmluZycgPyB0ZXh0VG9SZ2IoYmdDb2xvcikgOiBiZ0NvbG9yLFxuICAgIHIyID0gcmdiMi5yIC8gMjU1LFxuICAgIGcyID0gcmdiMi5nIC8gMjU1LFxuICAgIGIyID0gcmdiMi5iIC8gMjU1LFxuICAgIGEyID0gcmdiMi5hICE9PSB2b2lkIDAgPyByZ2IyLmEgLyAxMDAgOiAxLFxuICAgIGEgPSBhMSArIGEyICogKDEgLSBhMSksXG4gICAgciA9IE1hdGgucm91bmQoKChyMSAqIGExICsgcjIgKiBhMiAqICgxIC0gYTEpKSAvIGEpICogMjU1KSxcbiAgICBnID0gTWF0aC5yb3VuZCgoKGcxICogYTEgKyBnMiAqIGEyICogKDEgLSBhMSkpIC8gYSkgKiAyNTUpLFxuICAgIGIgPSBNYXRoLnJvdW5kKCgoYjEgKiBhMSArIGIyICogYTIgKiAoMSAtIGExKSkgLyBhKSAqIDI1NSlcblxuICBjb25zdCByZXQgPSB7IHIsIGcsIGIsIGE6IE1hdGgucm91bmQoYSAqIDEwMCkgfVxuICByZXR1cm4gdHlwZW9mIGZnQ29sb3IgPT09ICdzdHJpbmcnXG4gICAgPyByZ2JUb0hleChyZXQpXG4gICAgOiByZXRcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNoYW5nZUFscGhhIChjb2xvciwgb2Zmc2V0KSB7XG4gIGlmICh0eXBlb2YgY29sb3IgIT09ICdzdHJpbmcnKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcgYXMgY29sb3InKVxuICB9XG5cbiAgaWYgKG9mZnNldCA9PT0gdm9pZCAwIHx8IG9mZnNldCA8IC0xIHx8IG9mZnNldCA+IDEpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdFeHBlY3RlZCBvZmZzZXQgdG8gYmUgYmV0d2VlbiAtMSBhbmQgMScpXG4gIH1cblxuICBjb25zdCB7IHIsIGcsIGIsIGEgfSA9IHRleHRUb1JnYihjb2xvcilcbiAgY29uc3QgYWxwaGEgPSBhICE9PSB2b2lkIDAgPyBhIC8gMTAwIDogMFxuXG4gIHJldHVybiByZ2JUb0hleCh7XG4gICAgciwgZywgYiwgYTogTWF0aC5yb3VuZChNYXRoLm1pbigxLCBNYXRoLm1heCgwLCBhbHBoYSArIG9mZnNldCkpICogMTAwKVxuICB9KVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UGFsZXR0ZUNvbG9yIChjb2xvck5hbWUpIHtcbiAgaWYgKHR5cGVvZiBjb2xvck5hbWUgIT09ICdzdHJpbmcnKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRXhwZWN0ZWQgYSBzdHJpbmcgYXMgY29sb3InKVxuICB9XG5cbiAgY29uc3QgZWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKVxuXG4gIGVsLmNsYXNzTmFtZSA9IGB0ZXh0LSR7IGNvbG9yTmFtZSB9IGludmlzaWJsZSBmaXhlZCBuby1wb2ludGVyLWV2ZW50c2BcbiAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChlbClcblxuICBjb25zdCByZXN1bHQgPSBnZXRDb21wdXRlZFN0eWxlKGVsKS5nZXRQcm9wZXJ0eVZhbHVlKCdjb2xvcicpXG5cbiAgZWwucmVtb3ZlKClcblxuICByZXR1cm4gcmdiVG9IZXgodGV4dFRvUmdiKHJlc3VsdCkpXG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgcmdiVG9IZXgsXG4gIGhleFRvUmdiLFxuICBoc3ZUb1JnYixcbiAgcmdiVG9Ic3YsXG4gIHRleHRUb1JnYixcbiAgbGlnaHRlbixcbiAgbHVtaW5vc2l0eSxcbiAgYnJpZ2h0bmVzcyxcbiAgYmxlbmQsXG4gIGNoYW5nZUFscGhhLFxuICBnZXRQYWxldHRlQ29sb3Jcbn1cbiIsImltcG9ydCB7IGgsIHJlZiwgY29tcHV0ZWQsIHdhdGNoLCBuZXh0VGljaywgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgVG91Y2hQYW4gZnJvbSAnLi4vLi4vZGlyZWN0aXZlcy90b3VjaC1wYW4vVG91Y2hQYW4uanMnXG5cbmltcG9ydCBRU2xpZGVyIGZyb20gJy4uL3NsaWRlci9RU2xpZGVyLmpzJ1xuaW1wb3J0IFFJY29uIGZyb20gJy4uL2ljb24vUUljb24uanMnXG5cbmltcG9ydCBRVGFicyBmcm9tICcuLi90YWJzL1FUYWJzLmpzJ1xuaW1wb3J0IFFUYWIgZnJvbSAnLi4vdGFicy9RVGFiLmpzJ1xuaW1wb3J0IFFUYWJQYW5lbHMgZnJvbSAnLi4vdGFiLXBhbmVscy9RVGFiUGFuZWxzLmpzJ1xuaW1wb3J0IFFUYWJQYW5lbCBmcm9tICcuLi90YWItcGFuZWxzL1FUYWJQYW5lbC5qcydcblxuaW1wb3J0IHVzZURhcmssIHsgdXNlRGFya1Byb3BzIH0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcbmltcG9ydCB1c2VSZW5kZXJDYWNoZSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcmVuZGVyLWNhY2hlL3VzZS1yZW5kZXItY2FjaGUuanMnXG5pbXBvcnQgeyB1c2VGb3JtSW5qZWN0LCB1c2VGb3JtUHJvcHMgfSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtZm9ybS9wcml2YXRlLnVzZS1mb3JtLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyB0ZXN0UGF0dGVybiB9IGZyb20gJy4uLy4uL3V0aWxzL3BhdHRlcm5zL3BhdHRlcm5zLmpzJ1xuaW1wb3J0IHRocm90dGxlIGZyb20gJy4uLy4uL3V0aWxzL3Rocm90dGxlL3Rocm90dGxlLmpzJ1xuaW1wb3J0IHsgc3RvcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgaGV4VG9SZ2IsIHJnYlRvSGV4LCByZ2JUb1N0cmluZywgdGV4dFRvUmdiLCByZ2JUb0hzdiwgaHN2VG9SZ2IsIGx1bWlub3NpdHkgfSBmcm9tICcuLi8uLi91dGlscy9jb2xvcnMvY29sb3JzLmpzJ1xuaW1wb3J0IHsgaERpciB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcblxuY29uc3QgcGFsZXR0ZSA9IFtcbiAgJ3JnYigyNTUsMjA0LDIwNCknLCAncmdiKDI1NSwyMzAsMjA0KScsICdyZ2IoMjU1LDI1NSwyMDQpJywgJ3JnYigyMDQsMjU1LDIwNCknLCAncmdiKDIwNCwyNTUsMjMwKScsICdyZ2IoMjA0LDI1NSwyNTUpJywgJ3JnYigyMDQsMjMwLDI1NSknLCAncmdiKDIwNCwyMDQsMjU1KScsICdyZ2IoMjMwLDIwNCwyNTUpJywgJ3JnYigyNTUsMjA0LDI1NSknLFxuICAncmdiKDI1NSwxNTMsMTUzKScsICdyZ2IoMjU1LDIwNCwxNTMpJywgJ3JnYigyNTUsMjU1LDE1MyknLCAncmdiKDE1MywyNTUsMTUzKScsICdyZ2IoMTUzLDI1NSwyMDQpJywgJ3JnYigxNTMsMjU1LDI1NSknLCAncmdiKDE1MywyMDQsMjU1KScsICdyZ2IoMTUzLDE1MywyNTUpJywgJ3JnYigyMDQsMTUzLDI1NSknLCAncmdiKDI1NSwxNTMsMjU1KScsXG4gICdyZ2IoMjU1LDEwMiwxMDIpJywgJ3JnYigyNTUsMTc5LDEwMiknLCAncmdiKDI1NSwyNTUsMTAyKScsICdyZ2IoMTAyLDI1NSwxMDIpJywgJ3JnYigxMDIsMjU1LDE3OSknLCAncmdiKDEwMiwyNTUsMjU1KScsICdyZ2IoMTAyLDE3OSwyNTUpJywgJ3JnYigxMDIsMTAyLDI1NSknLCAncmdiKDE3OSwxMDIsMjU1KScsICdyZ2IoMjU1LDEwMiwyNTUpJyxcbiAgJ3JnYigyNTUsNTEsNTEpJywgJ3JnYigyNTUsMTUzLDUxKScsICdyZ2IoMjU1LDI1NSw1MSknLCAncmdiKDUxLDI1NSw1MSknLCAncmdiKDUxLDI1NSwxNTMpJywgJ3JnYig1MSwyNTUsMjU1KScsICdyZ2IoNTEsMTUzLDI1NSknLCAncmdiKDUxLDUxLDI1NSknLCAncmdiKDE1Myw1MSwyNTUpJywgJ3JnYigyNTUsNTEsMjU1KScsXG4gICdyZ2IoMjU1LDAsMCknLCAncmdiKDI1NSwxMjgsMCknLCAncmdiKDI1NSwyNTUsMCknLCAncmdiKDAsMjU1LDApJywgJ3JnYigwLDI1NSwxMjgpJywgJ3JnYigwLDI1NSwyNTUpJywgJ3JnYigwLDEyOCwyNTUpJywgJ3JnYigwLDAsMjU1KScsICdyZ2IoMTI4LDAsMjU1KScsICdyZ2IoMjU1LDAsMjU1KScsXG4gICdyZ2IoMjQ1LDAsMCknLCAncmdiKDI0NSwxMjMsMCknLCAncmdiKDI0NSwyNDUsMCknLCAncmdiKDAsMjQ1LDApJywgJ3JnYigwLDI0NSwxMjMpJywgJ3JnYigwLDI0NSwyNDUpJywgJ3JnYigwLDEyMywyNDUpJywgJ3JnYigwLDAsMjQ1KScsICdyZ2IoMTIzLDAsMjQ1KScsICdyZ2IoMjQ1LDAsMjQ1KScsXG4gICdyZ2IoMjE0LDAsMCknLCAncmdiKDIxNCwxMDgsMCknLCAncmdiKDIxNCwyMTQsMCknLCAncmdiKDAsMjE0LDApJywgJ3JnYigwLDIxNCwxMDgpJywgJ3JnYigwLDIxNCwyMTQpJywgJ3JnYigwLDEwOCwyMTQpJywgJ3JnYigwLDAsMjE0KScsICdyZ2IoMTA4LDAsMjE0KScsICdyZ2IoMjE0LDAsMjE0KScsXG4gICdyZ2IoMTYzLDAsMCknLCAncmdiKDE2Myw4MiwwKScsICdyZ2IoMTYzLDE2MywwKScsICdyZ2IoMCwxNjMsMCknLCAncmdiKDAsMTYzLDgyKScsICdyZ2IoMCwxNjMsMTYzKScsICdyZ2IoMCw4MiwxNjMpJywgJ3JnYigwLDAsMTYzKScsICdyZ2IoODIsMCwxNjMpJywgJ3JnYigxNjMsMCwxNjMpJyxcbiAgJ3JnYig5MiwwLDApJywgJ3JnYig5Miw0NiwwKScsICdyZ2IoOTIsOTIsMCknLCAncmdiKDAsOTIsMCknLCAncmdiKDAsOTIsNDYpJywgJ3JnYigwLDkyLDkyKScsICdyZ2IoMCw0Niw5MiknLCAncmdiKDAsMCw5MiknLCAncmdiKDQ2LDAsOTIpJywgJ3JnYig5MiwwLDkyKScsXG4gICdyZ2IoMjU1LDI1NSwyNTUpJywgJ3JnYigyMDUsMjA1LDIwNSknLCAncmdiKDE3OCwxNzgsMTc4KScsICdyZ2IoMTUzLDE1MywxNTMpJywgJ3JnYigxMjcsMTI3LDEyNyknLCAncmdiKDEwMiwxMDIsMTAyKScsICdyZ2IoNzYsNzYsNzYpJywgJ3JnYig1MSw1MSw1MSknLCAncmdiKDI1LDI1LDI1KScsICdyZ2IoMCwwLDApJ1xuXVxuXG5jb25zdCB0aHVtYlBhdGggPSAnTTUgNSBoMTAgdjEwIGgtMTAgdi0xMCB6J1xuY29uc3QgYWxwaGFUcmFja0ltZyA9ICdkYXRhOmltYWdlL3BuZztiYXNlNjQsaVZCT1J3MEtHZ29BQUFBTlNVaEVVZ0FBQUFnQUFBQUlDQVlBQUFERUQ3NkxBQUFBSDBsRVFWUW9VMk5rWUdBd1prQUZaNUc1alBSUmdPWUVWRGVCM0VCakJRQk9ad1RWdWdJR3lBQUFBQUJKUlU1RXJrSmdnZz09J1xuXG5leHBvcnQgZGVmYXVsdCBjcmVhdGVDb21wb25lbnQoe1xuICBuYW1lOiAnUUNvbG9yJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZURhcmtQcm9wcyxcbiAgICAuLi51c2VGb3JtUHJvcHMsXG5cbiAgICBtb2RlbFZhbHVlOiBTdHJpbmcsXG5cbiAgICBkZWZhdWx0VmFsdWU6IFN0cmluZyxcbiAgICBkZWZhdWx0Vmlldzoge1xuICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgZGVmYXVsdDogJ3NwZWN0cnVtJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBbICdzcGVjdHJ1bScsICd0dW5lJywgJ3BhbGV0dGUnIF0uaW5jbHVkZXModilcbiAgICB9LFxuXG4gICAgZm9ybWF0TW9kZWw6IHtcbiAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgIGRlZmF1bHQ6ICdhdXRvJyxcbiAgICAgIHZhbGlkYXRvcjogdiA9PiBbICdhdXRvJywgJ2hleCcsICdyZ2InLCAnaGV4YScsICdyZ2JhJyBdLmluY2x1ZGVzKHYpXG4gICAgfSxcblxuICAgIHBhbGV0dGU6IEFycmF5LFxuXG4gICAgbm9IZWFkZXI6IEJvb2xlYW4sXG4gICAgbm9IZWFkZXJUYWJzOiBCb29sZWFuLFxuICAgIG5vRm9vdGVyOiBCb29sZWFuLFxuXG4gICAgc3F1YXJlOiBCb29sZWFuLFxuICAgIGZsYXQ6IEJvb2xlYW4sXG4gICAgYm9yZGVyZWQ6IEJvb2xlYW4sXG5cbiAgICBkaXNhYmxlOiBCb29sZWFuLFxuICAgIHJlYWRvbmx5OiBCb29sZWFuXG4gIH0sXG5cbiAgZW1pdHM6IFsgJ3VwZGF0ZTptb2RlbFZhbHVlJywgJ2NoYW5nZScgXSxcblxuICBzZXR1cCAocHJvcHMsIHsgZW1pdCB9KSB7XG4gICAgY29uc3QgeyBwcm94eSB9ID0gZ2V0Q3VycmVudEluc3RhbmNlKClcbiAgICBjb25zdCB7ICRxIH0gPSBwcm94eVxuXG4gICAgY29uc3QgaXNEYXJrID0gdXNlRGFyayhwcm9wcywgJHEpXG4gICAgY29uc3QgeyBnZXRDYWNoZSB9ID0gdXNlUmVuZGVyQ2FjaGUoKVxuXG4gICAgY29uc3Qgc3BlY3RydW1SZWYgPSByZWYobnVsbClcbiAgICBjb25zdCBlcnJvckljb25SZWYgPSByZWYobnVsbClcblxuICAgIGNvbnN0IGZvcmNlSGV4ID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgcHJvcHMuZm9ybWF0TW9kZWwgPT09ICdhdXRvJ1xuICAgICAgICA/IG51bGxcbiAgICAgICAgOiBwcm9wcy5mb3JtYXRNb2RlbC5pbmRleE9mKCdoZXgnKSAhPT0gLTFcbiAgICApKVxuXG4gICAgY29uc3QgZm9yY2VBbHBoYSA9IGNvbXB1dGVkKCgpID0+IChcbiAgICAgIHByb3BzLmZvcm1hdE1vZGVsID09PSAnYXV0bydcbiAgICAgICAgPyBudWxsXG4gICAgICAgIDogcHJvcHMuZm9ybWF0TW9kZWwuaW5kZXhPZignYScpICE9PSAtMVxuICAgICkpXG5cbiAgICBjb25zdCB0b3BWaWV3ID0gcmVmKFxuICAgICAgcHJvcHMuZm9ybWF0TW9kZWwgPT09ICdhdXRvJ1xuICAgICAgICA/IChcbiAgICAgICAgICAgIChwcm9wcy5tb2RlbFZhbHVlID09PSB2b2lkIDAgfHwgcHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbCB8fCBwcm9wcy5tb2RlbFZhbHVlID09PSAnJyB8fCBwcm9wcy5tb2RlbFZhbHVlLnN0YXJ0c1dpdGgoJyMnKSlcbiAgICAgICAgICAgICAgPyAnaGV4J1xuICAgICAgICAgICAgICA6ICdyZ2InXG4gICAgICAgICAgKVxuICAgICAgICA6IChwcm9wcy5mb3JtYXRNb2RlbC5zdGFydHNXaXRoKCdoZXgnKSA/ICdoZXgnIDogJ3JnYicpXG4gICAgKVxuXG4gICAgY29uc3QgdmlldyA9IHJlZihwcm9wcy5kZWZhdWx0VmlldylcbiAgICBjb25zdCBtb2RlbCA9IHJlZihwYXJzZU1vZGVsKHByb3BzLm1vZGVsVmFsdWUgfHwgcHJvcHMuZGVmYXVsdFZhbHVlKSlcblxuICAgIGNvbnN0IGVkaXRhYmxlID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMuZGlzYWJsZSAhPT0gdHJ1ZSAmJiBwcm9wcy5yZWFkb25seSAhPT0gdHJ1ZSlcblxuICAgIGNvbnN0IGlzSGV4ID0gY29tcHV0ZWQoKCkgPT5cbiAgICAgIHByb3BzLm1vZGVsVmFsdWUgPT09IHZvaWQgMFxuICAgICAgfHwgcHJvcHMubW9kZWxWYWx1ZSA9PT0gbnVsbFxuICAgICAgfHwgcHJvcHMubW9kZWxWYWx1ZSA9PT0gJydcbiAgICAgIHx8IHByb3BzLm1vZGVsVmFsdWUuc3RhcnRzV2l0aCgnIycpXG4gICAgKVxuXG4gICAgY29uc3QgaXNPdXRwdXRIZXggPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBmb3JjZUhleC52YWx1ZSAhPT0gbnVsbFxuICAgICAgICA/IGZvcmNlSGV4LnZhbHVlXG4gICAgICAgIDogaXNIZXgudmFsdWVcbiAgICApKVxuXG4gICAgY29uc3QgZm9ybUF0dHJzID0gY29tcHV0ZWQoKCkgPT4gKHtcbiAgICAgIHR5cGU6ICdoaWRkZW4nLFxuICAgICAgbmFtZTogcHJvcHMubmFtZSxcbiAgICAgIHZhbHVlOiBtb2RlbC52YWx1ZVsgaXNPdXRwdXRIZXgudmFsdWUgPT09IHRydWUgPyAnaGV4JyA6ICdyZ2InIF1cbiAgICB9KSlcblxuICAgIGNvbnN0IGluamVjdEZvcm1JbnB1dCA9IHVzZUZvcm1JbmplY3QoZm9ybUF0dHJzKVxuXG4gICAgY29uc3QgaGFzQWxwaGEgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBmb3JjZUFscGhhLnZhbHVlICE9PSBudWxsXG4gICAgICAgID8gZm9yY2VBbHBoYS52YWx1ZVxuICAgICAgICA6IG1vZGVsLnZhbHVlLmEgIT09IHZvaWQgMFxuICAgICkpXG5cbiAgICBjb25zdCBjdXJyZW50QmdDb2xvciA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBiYWNrZ3JvdW5kQ29sb3I6IG1vZGVsLnZhbHVlLnJnYiB8fCAnIzAwMCdcbiAgICB9KSlcblxuICAgIGNvbnN0IGhlYWRlckNsYXNzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgbGlnaHQgPSBtb2RlbC52YWx1ZS5hICE9PSB2b2lkIDAgJiYgbW9kZWwudmFsdWUuYSA8IDY1XG4gICAgICAgID8gdHJ1ZVxuICAgICAgICA6IGx1bWlub3NpdHkobW9kZWwudmFsdWUpID4gMC40XG5cbiAgICAgIHJldHVybiAncS1jb2xvci1waWNrZXJfX2hlYWRlci1jb250ZW50J1xuICAgICAgICArIGAgcS1jb2xvci1waWNrZXJfX2hlYWRlci1jb250ZW50LS0keyBsaWdodCA/ICdsaWdodCcgOiAnZGFyaycgfWBcbiAgICB9KVxuXG4gICAgY29uc3Qgc3BlY3RydW1TdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBiYWNrZ3JvdW5kOiBgaHNsKCR7IG1vZGVsLnZhbHVlLmggfSwxMDAlLDUwJSlgXG4gICAgfSkpXG5cbiAgICBjb25zdCBzcGVjdHJ1bVBvaW50ZXJTdHlsZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICB0b3A6IGAkeyAxMDAgLSBtb2RlbC52YWx1ZS52IH0lYCxcbiAgICAgIFsgJHEubGFuZy5ydGwgPT09IHRydWUgPyAncmlnaHQnIDogJ2xlZnQnIF06IGAkeyBtb2RlbC52YWx1ZS5zIH0lYFxuICAgIH0pKVxuXG4gICAgY29uc3QgY29tcHV0ZWRQYWxldHRlID0gY29tcHV0ZWQoKCkgPT4gKFxuICAgICAgcHJvcHMucGFsZXR0ZSAhPT0gdm9pZCAwICYmIHByb3BzLnBhbGV0dGUubGVuZ3RoICE9PSAwXG4gICAgICAgID8gcHJvcHMucGFsZXR0ZVxuICAgICAgICA6IHBhbGV0dGVcbiAgICApKVxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKCgpID0+XG4gICAgICAncS1jb2xvci1waWNrZXInXG4gICAgICArIChwcm9wcy5ib3JkZXJlZCA9PT0gdHJ1ZSA/ICcgcS1jb2xvci1waWNrZXItLWJvcmRlcmVkJyA6ICcnKVxuICAgICAgKyAocHJvcHMuc3F1YXJlID09PSB0cnVlID8gJyBxLWNvbG9yLXBpY2tlci0tc3F1YXJlIG5vLWJvcmRlci1yYWRpdXMnIDogJycpXG4gICAgICArIChwcm9wcy5mbGF0ID09PSB0cnVlID8gJyBxLWNvbG9yLXBpY2tlci0tZmxhdCBuby1zaGFkb3cnIDogJycpXG4gICAgICArIChwcm9wcy5kaXNhYmxlID09PSB0cnVlID8gJyBkaXNhYmxlZCcgOiAnJylcbiAgICAgICsgKGlzRGFyay52YWx1ZSA9PT0gdHJ1ZSA/ICcgcS1jb2xvci1waWNrZXItLWRhcmsgcS1kYXJrJyA6ICcnKVxuICAgIClcblxuICAgIGNvbnN0IGF0dHJpYnV0ZXMgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICBwcm9wcy5kaXNhYmxlID09PSB0cnVlXG4gICAgICAgID8geyAnYXJpYS1kaXNhYmxlZCc6ICd0cnVlJyB9XG4gICAgICAgIDoge31cbiAgICApKVxuXG4gICAgY29uc3Qgc3BlY3RydW1EaXJlY3RpdmUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICAvLyBpZiBlZGl0YWJsZS52YWx1ZSA9PT0gdHJ1ZVxuICAgICAgcmV0dXJuIFsgW1xuICAgICAgICBUb3VjaFBhbixcbiAgICAgICAgb25TcGVjdHJ1bVBhbixcbiAgICAgICAgdm9pZCAwLFxuICAgICAgICB7IHByZXZlbnQ6IHRydWUsIHN0b3A6IHRydWUsIG1vdXNlOiB0cnVlIH1cbiAgICAgIF0gXVxuICAgIH0pXG5cbiAgICB3YXRjaCgoKSA9PiBwcm9wcy5tb2RlbFZhbHVlLCB2ID0+IHtcbiAgICAgIGNvbnN0IGxvY2FsTW9kZWwgPSBwYXJzZU1vZGVsKHYgfHwgcHJvcHMuZGVmYXVsdFZhbHVlKVxuICAgICAgaWYgKGxvY2FsTW9kZWwuaGV4ICE9PSBtb2RlbC52YWx1ZS5oZXgpIHtcbiAgICAgICAgbW9kZWwudmFsdWUgPSBsb2NhbE1vZGVsXG4gICAgICB9XG4gICAgfSlcblxuICAgIHdhdGNoKCgpID0+IHByb3BzLmRlZmF1bHRWYWx1ZSwgdiA9PiB7XG4gICAgICBpZiAoIXByb3BzLm1vZGVsVmFsdWUgJiYgdikge1xuICAgICAgICBjb25zdCBsb2NhbE1vZGVsID0gcGFyc2VNb2RlbCh2KVxuICAgICAgICBpZiAobG9jYWxNb2RlbC5oZXggIT09IG1vZGVsLnZhbHVlLmhleCkge1xuICAgICAgICAgIG1vZGVsLnZhbHVlID0gbG9jYWxNb2RlbFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIHVwZGF0ZU1vZGVsIChyZ2IsIGNoYW5nZSkge1xuICAgICAgLy8gdXBkYXRlIGludGVybmFsbHlcbiAgICAgIG1vZGVsLnZhbHVlLmhleCA9IHJnYlRvSGV4KHJnYilcbiAgICAgIG1vZGVsLnZhbHVlLnJnYiA9IHJnYlRvU3RyaW5nKHJnYilcbiAgICAgIG1vZGVsLnZhbHVlLnIgPSByZ2IuclxuICAgICAgbW9kZWwudmFsdWUuZyA9IHJnYi5nXG4gICAgICBtb2RlbC52YWx1ZS5iID0gcmdiLmJcbiAgICAgIG1vZGVsLnZhbHVlLmEgPSByZ2IuYVxuXG4gICAgICBjb25zdCB2YWx1ZSA9IG1vZGVsLnZhbHVlWyBpc091dHB1dEhleC52YWx1ZSA9PT0gdHJ1ZSA/ICdoZXgnIDogJ3JnYicgXVxuXG4gICAgICAvLyBlbWl0IG5ldyB2YWx1ZVxuICAgICAgZW1pdCgndXBkYXRlOm1vZGVsVmFsdWUnLCB2YWx1ZSlcbiAgICAgIGNoYW5nZSA9PT0gdHJ1ZSAmJiBlbWl0KCdjaGFuZ2UnLCB2YWx1ZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBwYXJzZU1vZGVsICh2KSB7XG4gICAgICBjb25zdCBhbHBoYSA9IGZvcmNlQWxwaGEudmFsdWUgIT09IHZvaWQgMFxuICAgICAgICA/IGZvcmNlQWxwaGEudmFsdWVcbiAgICAgICAgOiAoXG4gICAgICAgICAgICBwcm9wcy5mb3JtYXRNb2RlbCA9PT0gJ2F1dG8nXG4gICAgICAgICAgICAgID8gbnVsbFxuICAgICAgICAgICAgICA6IHByb3BzLmZvcm1hdE1vZGVsLmluZGV4T2YoJ2EnKSAhPT0gLTFcbiAgICAgICAgICApXG5cbiAgICAgIGlmICh0eXBlb2YgdiAhPT0gJ3N0cmluZycgfHwgdi5sZW5ndGggPT09IDAgfHwgdGVzdFBhdHRlcm4uYW55Q29sb3Iodi5yZXBsYWNlKC8gL2csICcnKSkgIT09IHRydWUpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBoOiAwLFxuICAgICAgICAgIHM6IDAsXG4gICAgICAgICAgdjogMCxcbiAgICAgICAgICByOiAwLFxuICAgICAgICAgIGc6IDAsXG4gICAgICAgICAgYjogMCxcbiAgICAgICAgICBhOiBhbHBoYSA9PT0gdHJ1ZSA/IDEwMCA6IHZvaWQgMCxcbiAgICAgICAgICBoZXg6IHZvaWQgMCxcbiAgICAgICAgICByZ2I6IHZvaWQgMFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG1vZGVsID0gdGV4dFRvUmdiKHYpXG5cbiAgICAgIGlmIChhbHBoYSA9PT0gdHJ1ZSAmJiBtb2RlbC5hID09PSB2b2lkIDApIHtcbiAgICAgICAgbW9kZWwuYSA9IDEwMFxuICAgICAgfVxuXG4gICAgICBtb2RlbC5oZXggPSByZ2JUb0hleChtb2RlbClcbiAgICAgIG1vZGVsLnJnYiA9IHJnYlRvU3RyaW5nKG1vZGVsKVxuXG4gICAgICByZXR1cm4gT2JqZWN0LmFzc2lnbihtb2RlbCwgcmdiVG9Ic3YobW9kZWwpKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGNoYW5nZVNwZWN0cnVtIChsZWZ0LCB0b3AsIGNoYW5nZSkge1xuICAgICAgY29uc3QgcGFuZWwgPSBzcGVjdHJ1bVJlZi52YWx1ZVxuICAgICAgaWYgKHBhbmVsID09PSBudWxsKSByZXR1cm5cblxuICAgICAgY29uc3RcbiAgICAgICAgd2lkdGggPSBwYW5lbC5jbGllbnRXaWR0aCxcbiAgICAgICAgaGVpZ2h0ID0gcGFuZWwuY2xpZW50SGVpZ2h0LFxuICAgICAgICByZWN0ID0gcGFuZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcblxuICAgICAgbGV0IHggPSBNYXRoLm1pbih3aWR0aCwgTWF0aC5tYXgoMCwgbGVmdCAtIHJlY3QubGVmdCkpXG5cbiAgICAgIGlmICgkcS5sYW5nLnJ0bCA9PT0gdHJ1ZSkge1xuICAgICAgICB4ID0gd2lkdGggLSB4XG4gICAgICB9XG5cbiAgICAgIGNvbnN0XG4gICAgICAgIHkgPSBNYXRoLm1pbihoZWlnaHQsIE1hdGgubWF4KDAsIHRvcCAtIHJlY3QudG9wKSksXG4gICAgICAgIHMgPSBNYXRoLnJvdW5kKDEwMCAqIHggLyB3aWR0aCksXG4gICAgICAgIHYgPSBNYXRoLnJvdW5kKDEwMCAqIE1hdGgubWF4KDAsIE1hdGgubWluKDEsIC0oeSAvIGhlaWdodCkgKyAxKSkpLFxuICAgICAgICByZ2IgPSBoc3ZUb1JnYih7XG4gICAgICAgICAgaDogbW9kZWwudmFsdWUuaCxcbiAgICAgICAgICBzLFxuICAgICAgICAgIHYsXG4gICAgICAgICAgYTogaGFzQWxwaGEudmFsdWUgPT09IHRydWUgPyBtb2RlbC52YWx1ZS5hIDogdm9pZCAwXG4gICAgICAgIH0pXG5cbiAgICAgIG1vZGVsLnZhbHVlLnMgPSBzXG4gICAgICBtb2RlbC52YWx1ZS52ID0gdlxuICAgICAgdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25IdWUgKHZhbCwgY2hhbmdlKSB7XG4gICAgICBjb25zdCBoID0gTWF0aC5yb3VuZCh2YWwpXG4gICAgICBjb25zdCByZ2IgPSBoc3ZUb1JnYih7XG4gICAgICAgIGgsXG4gICAgICAgIHM6IG1vZGVsLnZhbHVlLnMsXG4gICAgICAgIHY6IG1vZGVsLnZhbHVlLnYsXG4gICAgICAgIGE6IGhhc0FscGhhLnZhbHVlID09PSB0cnVlID8gbW9kZWwudmFsdWUuYSA6IHZvaWQgMFxuICAgICAgfSlcblxuICAgICAgbW9kZWwudmFsdWUuaCA9IGhcbiAgICAgIHVwZGF0ZU1vZGVsKHJnYiwgY2hhbmdlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uSHVlQ2hhbmdlICh2YWwpIHtcbiAgICAgIG9uSHVlKHZhbCwgdHJ1ZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbk51bWVyaWNDaGFuZ2UgKHZhbHVlLCBmb3JtYXRNb2RlbCwgbWF4LCBldnQsIGNoYW5nZSkge1xuICAgICAgZXZ0ICE9PSB2b2lkIDAgJiYgc3RvcChldnQpXG5cbiAgICAgIGlmICghL15bMC05XSskLy50ZXN0KHZhbHVlKSkge1xuICAgICAgICBjaGFuZ2UgPT09IHRydWUgJiYgcHJveHkuJGZvcmNlVXBkYXRlKClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHZhbCA9IE1hdGguZmxvb3IoTnVtYmVyKHZhbHVlKSlcblxuICAgICAgaWYgKHZhbCA8IDAgfHwgdmFsID4gbWF4KSB7XG4gICAgICAgIGNoYW5nZSA9PT0gdHJ1ZSAmJiBwcm94eS4kZm9yY2VVcGRhdGUoKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgcmdiID0ge1xuICAgICAgICByOiBmb3JtYXRNb2RlbCA9PT0gJ3InID8gdmFsIDogbW9kZWwudmFsdWUucixcbiAgICAgICAgZzogZm9ybWF0TW9kZWwgPT09ICdnJyA/IHZhbCA6IG1vZGVsLnZhbHVlLmcsXG4gICAgICAgIGI6IGZvcm1hdE1vZGVsID09PSAnYicgPyB2YWwgOiBtb2RlbC52YWx1ZS5iLFxuICAgICAgICBhOiBoYXNBbHBoYS52YWx1ZSA9PT0gdHJ1ZVxuICAgICAgICAgID8gKGZvcm1hdE1vZGVsID09PSAnYScgPyB2YWwgOiBtb2RlbC52YWx1ZS5hKVxuICAgICAgICAgIDogdm9pZCAwXG4gICAgICB9XG5cbiAgICAgIGlmIChmb3JtYXRNb2RlbCAhPT0gJ2EnKSB7XG4gICAgICAgIGNvbnN0IGhzdiA9IHJnYlRvSHN2KHJnYilcbiAgICAgICAgbW9kZWwudmFsdWUuaCA9IGhzdi5oXG4gICAgICAgIG1vZGVsLnZhbHVlLnMgPSBoc3Yuc1xuICAgICAgICBtb2RlbC52YWx1ZS52ID0gaHN2LnZcbiAgICAgIH1cblxuICAgICAgdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpXG5cbiAgICAgIGlmIChjaGFuZ2UgIT09IHRydWUgJiYgZXZ0Py50YXJnZXQuc2VsZWN0aW9uRW5kICE9PSB2b2lkIDApIHtcbiAgICAgICAgY29uc3QgaW5kZXggPSBldnQudGFyZ2V0LnNlbGVjdGlvbkVuZFxuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgZXZ0LnRhcmdldC5zZXRTZWxlY3Rpb25SYW5nZShpbmRleCwgaW5kZXgpXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25FZGl0b3JDaGFuZ2UgKGV2dCwgY2hhbmdlKSB7XG4gICAgICBsZXQgcmdiXG4gICAgICBjb25zdCBpbnAgPSBldnQudGFyZ2V0LnZhbHVlXG5cbiAgICAgIHN0b3AoZXZ0KVxuXG4gICAgICBpZiAodG9wVmlldy52YWx1ZSA9PT0gJ2hleCcpIHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIGlucC5sZW5ndGggIT09IChoYXNBbHBoYS52YWx1ZSA9PT0gdHJ1ZSA/IDkgOiA3KVxuICAgICAgICAgIHx8ICEvXiNbMC05QS1GYS1mXSskLy50ZXN0KGlucClcbiAgICAgICAgKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgfVxuXG4gICAgICAgIHJnYiA9IGhleFRvUmdiKGlucClcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBsZXQgbW9kZWxcblxuICAgICAgICBpZiAoIWlucC5lbmRzV2l0aCgnKScpKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmIChoYXNBbHBoYS52YWx1ZSAhPT0gdHJ1ZSAmJiBpbnAuc3RhcnRzV2l0aCgncmdiKCcpKSB7XG4gICAgICAgICAgbW9kZWwgPSBpbnAuc3Vic3RyaW5nKDQsIGlucC5sZW5ndGggLSAxKS5zcGxpdCgnLCcpLm1hcChuID0+IHBhcnNlSW50KG4sIDEwKSlcblxuICAgICAgICAgIGlmIChcbiAgICAgICAgICAgIG1vZGVsLmxlbmd0aCAhPT0gM1xuICAgICAgICAgICAgfHwgIS9ecmdiXFwoWzAtOV17MSwzfSxbMC05XXsxLDN9LFswLTldezEsM31cXCkkLy50ZXN0KGlucClcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKGhhc0FscGhhLnZhbHVlID09PSB0cnVlICYmIGlucC5zdGFydHNXaXRoKCdyZ2JhKCcpKSB7XG4gICAgICAgICAgbW9kZWwgPSBpbnAuc3Vic3RyaW5nKDUsIGlucC5sZW5ndGggLSAxKS5zcGxpdCgnLCcpXG5cbiAgICAgICAgICBpZiAoXG4gICAgICAgICAgICBtb2RlbC5sZW5ndGggIT09IDRcbiAgICAgICAgICAgIHx8ICEvXnJnYmFcXChbMC05XXsxLDN9LFswLTldezEsM30sWzAtOV17MSwzfSwoMHwwXFwuWzAtOV0rWzEtOV18MFxcLlsxLTldK3wxKVxcKSQvLnRlc3QoaW5wKVxuICAgICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgdiA9IHBhcnNlSW50KG1vZGVsWyBpIF0sIDEwKVxuICAgICAgICAgICAgaWYgKHYgPCAwIHx8IHYgPiAyNTUpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG1vZGVsWyBpIF0gPSB2XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQobW9kZWxbIDMgXSlcbiAgICAgICAgICBpZiAodiA8IDAgfHwgdiA+IDEpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlXG4gICAgICAgICAgfVxuICAgICAgICAgIG1vZGVsWyAzIF0gPSB2XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChcbiAgICAgICAgICBtb2RlbFsgMCBdIDwgMCB8fCBtb2RlbFsgMCBdID4gMjU1XG4gICAgICAgICAgfHwgbW9kZWxbIDEgXSA8IDAgfHwgbW9kZWxbIDEgXSA+IDI1NVxuICAgICAgICAgIHx8IG1vZGVsWyAyIF0gPCAwIHx8IG1vZGVsWyAyIF0gPiAyNTVcbiAgICAgICAgICB8fCAoaGFzQWxwaGEudmFsdWUgPT09IHRydWUgJiYgKG1vZGVsWyAzIF0gPCAwIHx8IG1vZGVsWyAzIF0gPiAxKSlcbiAgICAgICAgKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgfVxuXG4gICAgICAgIHJnYiA9IHtcbiAgICAgICAgICByOiBtb2RlbFsgMCBdLFxuICAgICAgICAgIGc6IG1vZGVsWyAxIF0sXG4gICAgICAgICAgYjogbW9kZWxbIDIgXSxcbiAgICAgICAgICBhOiBoYXNBbHBoYS52YWx1ZSA9PT0gdHJ1ZVxuICAgICAgICAgICAgPyBtb2RlbFsgMyBdICogMTAwXG4gICAgICAgICAgICA6IHZvaWQgMFxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGhzdiA9IHJnYlRvSHN2KHJnYilcbiAgICAgIG1vZGVsLnZhbHVlLmggPSBoc3YuaFxuICAgICAgbW9kZWwudmFsdWUucyA9IGhzdi5zXG4gICAgICBtb2RlbC52YWx1ZS52ID0gaHN2LnZcblxuICAgICAgdXBkYXRlTW9kZWwocmdiLCBjaGFuZ2UpXG5cbiAgICAgIGlmIChjaGFuZ2UgIT09IHRydWUpIHtcbiAgICAgICAgY29uc3QgaW5kZXggPSBldnQudGFyZ2V0LnNlbGVjdGlvbkVuZFxuICAgICAgICBuZXh0VGljaygoKSA9PiB7XG4gICAgICAgICAgZXZ0LnRhcmdldC5zZXRTZWxlY3Rpb25SYW5nZShpbmRleCwgaW5kZXgpXG4gICAgICAgIH0pXG4gICAgICB9XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25QYWxldHRlUGljayAoY29sb3IpIHtcbiAgICAgIGNvbnN0IGRlZiA9IHBhcnNlTW9kZWwoY29sb3IpXG4gICAgICBjb25zdCByZ2IgPSB7IHI6IGRlZi5yLCBnOiBkZWYuZywgYjogZGVmLmIsIGE6IGRlZi5hIH1cblxuICAgICAgaWYgKHJnYi5hID09PSB2b2lkIDApIHtcbiAgICAgICAgcmdiLmEgPSBtb2RlbC52YWx1ZS5hXG4gICAgICB9XG5cbiAgICAgIG1vZGVsLnZhbHVlLmggPSBkZWYuaFxuICAgICAgbW9kZWwudmFsdWUucyA9IGRlZi5zXG4gICAgICBtb2RlbC52YWx1ZS52ID0gZGVmLnZcblxuICAgICAgdXBkYXRlTW9kZWwocmdiLCB0cnVlKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uU3BlY3RydW1QYW4gKGV2dCkge1xuICAgICAgaWYgKGV2dC5pc0ZpbmFsKSB7XG4gICAgICAgIGNoYW5nZVNwZWN0cnVtKFxuICAgICAgICAgIGV2dC5wb3NpdGlvbi5sZWZ0LFxuICAgICAgICAgIGV2dC5wb3NpdGlvbi50b3AsXG4gICAgICAgICAgdHJ1ZVxuICAgICAgICApXG4gICAgICB9XG4gICAgICBlbHNlIHtcbiAgICAgICAgb25TcGVjdHJ1bUNoYW5nZShldnQpXG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgb25TcGVjdHJ1bUNoYW5nZSA9IHRocm90dGxlKFxuICAgICAgZXZ0ID0+IHsgY2hhbmdlU3BlY3RydW0oZXZ0LnBvc2l0aW9uLmxlZnQsIGV2dC5wb3NpdGlvbi50b3ApIH0sXG4gICAgICAyMFxuICAgIClcblxuICAgIGZ1bmN0aW9uIG9uU3BlY3RydW1DbGljayAoZXZ0KSB7XG4gICAgICBjaGFuZ2VTcGVjdHJ1bShcbiAgICAgICAgZXZ0LnBhZ2VYIC0gd2luZG93LnBhZ2VYT2Zmc2V0LFxuICAgICAgICBldnQucGFnZVkgLSB3aW5kb3cucGFnZVlPZmZzZXQsXG4gICAgICAgIHRydWVcbiAgICAgIClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkFjdGl2YXRlIChldnQpIHtcbiAgICAgIGNoYW5nZVNwZWN0cnVtKFxuICAgICAgICBldnQucGFnZVggLSB3aW5kb3cucGFnZVhPZmZzZXQsXG4gICAgICAgIGV2dC5wYWdlWSAtIHdpbmRvdy5wYWdlWU9mZnNldFxuICAgICAgKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHVwZGF0ZUVycm9ySWNvbiAodmFsKSB7XG4gICAgICAvLyB3ZSBNVVNUIGF2b2lkIHZ1ZSB0cmlnZ2VyaW5nIGEgcmVuZGVyLFxuICAgICAgLy8gc28gbWFudWFsbHkgY2hhbmdpbmcgdGhpc1xuICAgICAgaWYgKGVycm9ySWNvblJlZi52YWx1ZSAhPT0gbnVsbCkge1xuICAgICAgICBlcnJvckljb25SZWYudmFsdWUuJGVsLnN0eWxlLm9wYWNpdHkgPSB2YWwgPyAxIDogMFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHNldFRvcFZpZXcgKHZhbCkge1xuICAgICAgdG9wVmlldy52YWx1ZSA9IHZhbFxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldEhlYWRlciAoKSB7XG4gICAgICBjb25zdCBjaGlsZCA9IFtdXG5cbiAgICAgIHByb3BzLm5vSGVhZGVyVGFicyAhPT0gdHJ1ZSAmJiBjaGlsZC5wdXNoKFxuICAgICAgICBoKFFUYWJzLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9faGVhZGVyLXRhYnMnLFxuICAgICAgICAgIG1vZGVsVmFsdWU6IHRvcFZpZXcudmFsdWUsXG4gICAgICAgICAgZGVuc2U6IHRydWUsXG4gICAgICAgICAgYWxpZ246ICdqdXN0aWZ5JyxcbiAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHNldFRvcFZpZXdcbiAgICAgICAgfSwgKCkgPT4gW1xuICAgICAgICAgIGgoUVRhYiwge1xuICAgICAgICAgICAgbGFiZWw6ICdIRVgnICsgKGhhc0FscGhhLnZhbHVlID09PSB0cnVlID8gJ0EnIDogJycpLFxuICAgICAgICAgICAgbmFtZTogJ2hleCcsXG4gICAgICAgICAgICByaXBwbGU6IGZhbHNlXG4gICAgICAgICAgfSksXG5cbiAgICAgICAgICBoKFFUYWIsIHtcbiAgICAgICAgICAgIGxhYmVsOiAnUkdCJyArIChoYXNBbHBoYS52YWx1ZSA9PT0gdHJ1ZSA/ICdBJyA6ICcnKSxcbiAgICAgICAgICAgIG5hbWU6ICdyZ2InLFxuICAgICAgICAgICAgcmlwcGxlOiBmYWxzZVxuICAgICAgICAgIH0pXG4gICAgICAgIF0pXG4gICAgICApXG5cbiAgICAgIGNoaWxkLnB1c2goXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19oZWFkZXItYmFubmVyIHJvdyBmbGV4LWNlbnRlciBuby13cmFwJ1xuICAgICAgICB9LCBbXG4gICAgICAgICAgaCgnaW5wdXQnLCB7XG4gICAgICAgICAgICBjbGFzczogJ2ZpdCcsXG4gICAgICAgICAgICB2YWx1ZTogbW9kZWwudmFsdWVbIHRvcFZpZXcudmFsdWUgXSxcbiAgICAgICAgICAgIC4uLihlZGl0YWJsZS52YWx1ZSAhPT0gdHJ1ZVxuICAgICAgICAgICAgICA/IHsgcmVhZG9ubHk6IHRydWUgfVxuICAgICAgICAgICAgICA6IHt9XG4gICAgICAgICAgICApLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ3RvcEluJywge1xuICAgICAgICAgICAgICBvbklucHV0OiBldnQgPT4ge1xuICAgICAgICAgICAgICAgIHVwZGF0ZUVycm9ySWNvbihvbkVkaXRvckNoYW5nZShldnQpID09PSB0cnVlKVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgICAgb25CbHVyOiBldnQgPT4ge1xuICAgICAgICAgICAgICAgIG9uRWRpdG9yQ2hhbmdlKGV2dCwgdHJ1ZSkgPT09IHRydWUgJiYgcHJveHkuJGZvcmNlVXBkYXRlKClcbiAgICAgICAgICAgICAgICB1cGRhdGVFcnJvckljb24oZmFsc2UpXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSksXG5cbiAgICAgICAgICBoKFFJY29uLCB7XG4gICAgICAgICAgICByZWY6IGVycm9ySWNvblJlZixcbiAgICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX2Vycm9yLWljb24gYWJzb2x1dGUgbm8tcG9pbnRlci1ldmVudHMnLFxuICAgICAgICAgICAgbmFtZTogJHEuaWNvblNldC50eXBlLm5lZ2F0aXZlXG4gICAgICAgICAgfSlcbiAgICAgICAgXSlcbiAgICAgIClcblxuICAgICAgcmV0dXJuIGgoJ2RpdicsIHtcbiAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9faGVhZGVyIHJlbGF0aXZlLXBvc2l0aW9uIG92ZXJmbG93LWhpZGRlbidcbiAgICAgIH0sIFtcbiAgICAgICAgaCgnZGl2JywgeyBjbGFzczogJ3EtY29sb3ItcGlja2VyX19oZWFkZXItYmcgYWJzb2x1dGUtZnVsbCcgfSksXG5cbiAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgIGNsYXNzOiBoZWFkZXJDbGFzcy52YWx1ZSxcbiAgICAgICAgICBzdHlsZTogY3VycmVudEJnQ29sb3IudmFsdWVcbiAgICAgICAgfSwgY2hpbGQpXG4gICAgICBdKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENvbnRlbnQgKCkge1xuICAgICAgcmV0dXJuIGgoUVRhYlBhbmVscywge1xuICAgICAgICBtb2RlbFZhbHVlOiB2aWV3LnZhbHVlLFxuICAgICAgICBhbmltYXRlZDogdHJ1ZVxuICAgICAgfSwgKCkgPT4gW1xuICAgICAgICBoKFFUYWJQYW5lbCwge1xuICAgICAgICAgIGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NwZWN0cnVtLXRhYiBvdmVyZmxvdy1oaWRkZW4nLFxuICAgICAgICAgIG5hbWU6ICdzcGVjdHJ1bSdcbiAgICAgICAgfSwgZ2V0U3BlY3RydW1UYWIpLFxuXG4gICAgICAgIGgoUVRhYlBhbmVsLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLXBhLW1kIHEtY29sb3ItcGlja2VyX190dW5lLXRhYicsXG4gICAgICAgICAgbmFtZTogJ3R1bmUnXG4gICAgICAgIH0sIGdldFR1bmVUYWIpLFxuXG4gICAgICAgIGgoUVRhYlBhbmVsLCB7XG4gICAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fcGFsZXR0ZS10YWInLFxuICAgICAgICAgIG5hbWU6ICdwYWxldHRlJ1xuICAgICAgICB9LCBnZXRQYWxldHRlVGFiKVxuICAgICAgXSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzZXRWaWV3ICh2YWwpIHtcbiAgICAgIHZpZXcudmFsdWUgPSB2YWxcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRGb290ZXIgKCkge1xuICAgICAgcmV0dXJuIGgoJ2RpdicsIHtcbiAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fZm9vdGVyIHJlbGF0aXZlLXBvc2l0aW9uIG92ZXJmbG93LWhpZGRlbidcbiAgICAgIH0sIFtcbiAgICAgICAgaChRVGFicywge1xuICAgICAgICAgIGNsYXNzOiAnYWJzb2x1dGUtZnVsbCcsXG4gICAgICAgICAgbW9kZWxWYWx1ZTogdmlldy52YWx1ZSxcbiAgICAgICAgICBkZW5zZTogdHJ1ZSxcbiAgICAgICAgICBhbGlnbjogJ2p1c3RpZnknLFxuICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogc2V0Vmlld1xuICAgICAgICB9LCAoKSA9PiBbXG4gICAgICAgICAgaChRVGFiLCB7XG4gICAgICAgICAgICBpY29uOiAkcS5pY29uU2V0LmNvbG9yUGlja2VyLnNwZWN0cnVtLFxuICAgICAgICAgICAgbmFtZTogJ3NwZWN0cnVtJyxcbiAgICAgICAgICAgIHJpcHBsZTogZmFsc2VcbiAgICAgICAgICB9KSxcblxuICAgICAgICAgIGgoUVRhYiwge1xuICAgICAgICAgICAgaWNvbjogJHEuaWNvblNldC5jb2xvclBpY2tlci50dW5lLFxuICAgICAgICAgICAgbmFtZTogJ3R1bmUnLFxuICAgICAgICAgICAgcmlwcGxlOiBmYWxzZVxuICAgICAgICAgIH0pLFxuXG4gICAgICAgICAgaChRVGFiLCB7XG4gICAgICAgICAgICBpY29uOiAkcS5pY29uU2V0LmNvbG9yUGlja2VyLnBhbGV0dGUsXG4gICAgICAgICAgICBuYW1lOiAncGFsZXR0ZScsXG4gICAgICAgICAgICByaXBwbGU6IGZhbHNlXG4gICAgICAgICAgfSlcbiAgICAgICAgXSlcbiAgICAgIF0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0U3BlY3RydW1UYWIgKCkge1xuICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAgcmVmOiBzcGVjdHJ1bVJlZixcbiAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fc3BlY3RydW0gbm9uLXNlbGVjdGFibGUgcmVsYXRpdmUtcG9zaXRpb24gY3Vyc29yLXBvaW50ZXInXG4gICAgICAgICAgKyAoZWRpdGFibGUudmFsdWUgIT09IHRydWUgPyAnIHJlYWRvbmx5JyA6ICcnKSxcbiAgICAgICAgc3R5bGU6IHNwZWN0cnVtU3R5bGUudmFsdWUsXG4gICAgICAgIC4uLihlZGl0YWJsZS52YWx1ZSA9PT0gdHJ1ZVxuICAgICAgICAgID8ge1xuICAgICAgICAgICAgICBvbkNsaWNrOiBvblNwZWN0cnVtQ2xpY2ssXG4gICAgICAgICAgICAgIG9uTW91c2Vkb3duOiBvbkFjdGl2YXRlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgOiB7fVxuICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNoaWxkID0gW1xuICAgICAgICBoKCdkaXYnLCB7IHN0eWxlOiB7IHBhZGRpbmdCb3R0b206ICcxMDAlJyB9IH0pLFxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NwZWN0cnVtLXdoaXRlIGFic29sdXRlLWZ1bGwnIH0pLFxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NwZWN0cnVtLWJsYWNrIGFic29sdXRlLWZ1bGwnIH0pLFxuICAgICAgICBoKCdkaXYnLCB7XG4gICAgICAgICAgY2xhc3M6ICdhYnNvbHV0ZScsXG4gICAgICAgICAgc3R5bGU6IHNwZWN0cnVtUG9pbnRlclN0eWxlLnZhbHVlXG4gICAgICAgIH0sIFtcbiAgICAgICAgICBtb2RlbC52YWx1ZS5oZXggIT09IHZvaWQgMFxuICAgICAgICAgICAgPyBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NwZWN0cnVtLWNpcmNsZScgfSlcbiAgICAgICAgICAgIDogbnVsbFxuICAgICAgICBdKVxuICAgICAgXVxuXG4gICAgICBjb25zdCBzbGlkZXJzID0gW1xuICAgICAgICBoKFFTbGlkZXIsIHtcbiAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19odWUgbm9uLXNlbGVjdGFibGUnLFxuICAgICAgICAgIG1vZGVsVmFsdWU6IG1vZGVsLnZhbHVlLmgsXG4gICAgICAgICAgbWluOiAwLFxuICAgICAgICAgIG1heDogMzYwLFxuICAgICAgICAgIHRyYWNrU2l6ZTogJzhweCcsXG4gICAgICAgICAgaW5uZXJUcmFja0NvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgIHNlbGVjdGlvbkNvbG9yOiAndHJhbnNwYXJlbnQnLFxuICAgICAgICAgIHJlYWRvbmx5OiBlZGl0YWJsZS52YWx1ZSAhPT0gdHJ1ZSxcbiAgICAgICAgICB0aHVtYlBhdGgsXG4gICAgICAgICAgJ29uVXBkYXRlOm1vZGVsVmFsdWUnOiBvbkh1ZSxcbiAgICAgICAgICBvbkNoYW5nZTogb25IdWVDaGFuZ2VcbiAgICAgICAgfSlcbiAgICAgIF1cblxuICAgICAgaGFzQWxwaGEudmFsdWUgPT09IHRydWUgJiYgc2xpZGVycy5wdXNoKFxuICAgICAgICBoKFFTbGlkZXIsIHtcbiAgICAgICAgICBjbGFzczogJ3EtY29sb3ItcGlja2VyX19hbHBoYSBub24tc2VsZWN0YWJsZScsXG4gICAgICAgICAgbW9kZWxWYWx1ZTogbW9kZWwudmFsdWUuYSxcbiAgICAgICAgICBtaW46IDAsXG4gICAgICAgICAgbWF4OiAxMDAsXG4gICAgICAgICAgdHJhY2tTaXplOiAnOHB4JyxcbiAgICAgICAgICB0cmFja0NvbG9yOiAnd2hpdGUnLFxuICAgICAgICAgIGlubmVyVHJhY2tDb2xvcjogJ3RyYW5zcGFyZW50JyxcbiAgICAgICAgICBzZWxlY3Rpb25Db2xvcjogJ3RyYW5zcGFyZW50JyxcbiAgICAgICAgICB0cmFja0ltZzogYWxwaGFUcmFja0ltZyxcbiAgICAgICAgICByZWFkb25seTogZWRpdGFibGUudmFsdWUgIT09IHRydWUsXG4gICAgICAgICAgaGlkZVNlbGVjdGlvbjogdHJ1ZSxcbiAgICAgICAgICB0aHVtYlBhdGgsXG4gICAgICAgICAgLi4uZ2V0Q2FjaGUoJ2FscGhhU2xpZGUnLCB7XG4gICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDApLFxuICAgICAgICAgICAgb25DaGFuZ2U6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDAsIHZvaWQgMCwgdHJ1ZSlcbiAgICAgICAgICB9KVxuICAgICAgICB9KVxuICAgICAgKVxuXG4gICAgICByZXR1cm4gW1xuICAgICAgICBoRGlyKCdkaXYnLCBkYXRhLCBjaGlsZCwgJ3NwZWMnLCBlZGl0YWJsZS52YWx1ZSwgKCkgPT4gc3BlY3RydW1EaXJlY3RpdmUudmFsdWUpLFxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncS1jb2xvci1waWNrZXJfX3NsaWRlcnMnIH0sIHNsaWRlcnMpXG4gICAgICBdXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0VHVuZVRhYiAoKSB7XG4gICAgICByZXR1cm4gW1xuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncm93IGl0ZW1zLWNlbnRlciBuby13cmFwJyB9LCBbXG4gICAgICAgICAgaCgnZGl2JywgJ1InKSxcbiAgICAgICAgICBoKFFTbGlkZXIsIHtcbiAgICAgICAgICAgIG1vZGVsVmFsdWU6IG1vZGVsLnZhbHVlLnIsXG4gICAgICAgICAgICBtaW46IDAsXG4gICAgICAgICAgICBtYXg6IDI1NSxcbiAgICAgICAgICAgIGNvbG9yOiAncmVkJyxcbiAgICAgICAgICAgIGRhcms6IGlzRGFyay52YWx1ZSxcbiAgICAgICAgICAgIHJlYWRvbmx5OiBlZGl0YWJsZS52YWx1ZSAhPT0gdHJ1ZSxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdyU2xpZGUnLCB7XG4gICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogdmFsdWUgPT4gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCAncicsIDI1NSksXG4gICAgICAgICAgICAgIG9uQ2hhbmdlOiB2YWx1ZSA9PiBvbk51bWVyaWNDaGFuZ2UodmFsdWUsICdyJywgMjU1LCB2b2lkIDAsIHRydWUpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH0pLFxuICAgICAgICAgIGgoJ2lucHV0Jywge1xuICAgICAgICAgICAgdmFsdWU6IG1vZGVsLnZhbHVlLnIsXG4gICAgICAgICAgICBtYXhsZW5ndGg6IDMsXG4gICAgICAgICAgICByZWFkb25seTogZWRpdGFibGUudmFsdWUgIT09IHRydWUsXG4gICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdySW4nLCB7XG4gICAgICAgICAgICAgIG9uSW5wdXQ6IGV2dCA9PiBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ3InLCAyNTUsIGV2dCksXG4gICAgICAgICAgICAgIG9uQmx1cjogZXZ0ID0+IG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAncicsIDI1NSwgZXZ0LCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9KVxuICAgICAgICBdKSxcblxuICAgICAgICBoKCdkaXYnLCB7IGNsYXNzOiAncm93IGl0ZW1zLWNlbnRlciBuby13cmFwJyB9LCBbXG4gICAgICAgICAgaCgnZGl2JywgJ0cnKSxcbiAgICAgICAgICBoKFFTbGlkZXIsIHtcbiAgICAgICAgICAgIG1vZGVsVmFsdWU6IG1vZGVsLnZhbHVlLmcsXG4gICAgICAgICAgICBtaW46IDAsXG4gICAgICAgICAgICBtYXg6IDI1NSxcbiAgICAgICAgICAgIGNvbG9yOiAnZ3JlZW4nLFxuICAgICAgICAgICAgZGFyazogaXNEYXJrLnZhbHVlLFxuICAgICAgICAgICAgcmVhZG9ubHk6IGVkaXRhYmxlLnZhbHVlICE9PSB0cnVlLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ2dTbGlkZScsIHtcbiAgICAgICAgICAgICAgJ29uVXBkYXRlOm1vZGVsVmFsdWUnOiB2YWx1ZSA9PiBvbk51bWVyaWNDaGFuZ2UodmFsdWUsICdnJywgMjU1KSxcbiAgICAgICAgICAgICAgb25DaGFuZ2U6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2cnLCAyNTUsIHZvaWQgMCwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSksXG4gICAgICAgICAgaCgnaW5wdXQnLCB7XG4gICAgICAgICAgICB2YWx1ZTogbW9kZWwudmFsdWUuZyxcbiAgICAgICAgICAgIG1heGxlbmd0aDogMyxcbiAgICAgICAgICAgIHJlYWRvbmx5OiBlZGl0YWJsZS52YWx1ZSAhPT0gdHJ1ZSxcbiAgICAgICAgICAgIG9uQ2hhbmdlOiBzdG9wLFxuICAgICAgICAgICAgLi4uZ2V0Q2FjaGUoJ2dJbicsIHtcbiAgICAgICAgICAgICAgb25JbnB1dDogZXZ0ID0+IG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAnZycsIDI1NSwgZXZ0KSxcbiAgICAgICAgICAgICAgb25CbHVyOiBldnQgPT4gb25OdW1lcmljQ2hhbmdlKGV2dC50YXJnZXQudmFsdWUsICdnJywgMjU1LCBldnQsIHRydWUpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH0pXG4gICAgICAgIF0pLFxuXG4gICAgICAgIGgoJ2RpdicsIHsgY2xhc3M6ICdyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAnIH0sIFtcbiAgICAgICAgICBoKCdkaXYnLCAnQicpLFxuICAgICAgICAgIGgoUVNsaWRlciwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogbW9kZWwudmFsdWUuYixcbiAgICAgICAgICAgIG1pbjogMCxcbiAgICAgICAgICAgIG1heDogMjU1LFxuICAgICAgICAgICAgY29sb3I6ICdibHVlJyxcbiAgICAgICAgICAgIHJlYWRvbmx5OiBlZGl0YWJsZS52YWx1ZSAhPT0gdHJ1ZSxcbiAgICAgICAgICAgIGRhcms6IGlzRGFyay52YWx1ZSxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdiU2xpZGUnLCB7XG4gICAgICAgICAgICAgICdvblVwZGF0ZTptb2RlbFZhbHVlJzogdmFsdWUgPT4gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCAnYicsIDI1NSksXG4gICAgICAgICAgICAgIG9uQ2hhbmdlOiB2YWx1ZSA9PiBvbk51bWVyaWNDaGFuZ2UodmFsdWUsICdiJywgMjU1LCB2b2lkIDAsIHRydWUpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIH0pLFxuICAgICAgICAgIGgoJ2lucHV0Jywge1xuICAgICAgICAgICAgdmFsdWU6IG1vZGVsLnZhbHVlLmIsXG4gICAgICAgICAgICBtYXhsZW5ndGg6IDMsXG4gICAgICAgICAgICByZWFkb25seTogZWRpdGFibGUudmFsdWUgIT09IHRydWUsXG4gICAgICAgICAgICBvbkNoYW5nZTogc3RvcCxcbiAgICAgICAgICAgIC4uLmdldENhY2hlKCdiSW4nLCB7XG4gICAgICAgICAgICAgIG9uSW5wdXQ6IGV2dCA9PiBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ2InLCAyNTUsIGV2dCksXG4gICAgICAgICAgICAgIG9uQmx1cjogZXZ0ID0+IG9uTnVtZXJpY0NoYW5nZShldnQudGFyZ2V0LnZhbHVlLCAnYicsIDI1NSwgZXZ0LCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9KVxuICAgICAgICBdKSxcblxuICAgICAgICBoYXNBbHBoYS52YWx1ZSA9PT0gdHJ1ZSA/IGgoJ2RpdicsIHsgY2xhc3M6ICdyb3cgaXRlbXMtY2VudGVyIG5vLXdyYXAnIH0sIFtcbiAgICAgICAgICBoKCdkaXYnLCAnQScpLFxuICAgICAgICAgIGgoUVNsaWRlciwge1xuICAgICAgICAgICAgbW9kZWxWYWx1ZTogbW9kZWwudmFsdWUuYSxcbiAgICAgICAgICAgIGNvbG9yOiAnZ3JleScsXG4gICAgICAgICAgICByZWFkb25seTogZWRpdGFibGUudmFsdWUgIT09IHRydWUsXG4gICAgICAgICAgICBkYXJrOiBpc0RhcmsudmFsdWUsXG4gICAgICAgICAgICAuLi5nZXRDYWNoZSgnYVNsaWRlJywge1xuICAgICAgICAgICAgICAnb25VcGRhdGU6bW9kZWxWYWx1ZSc6IHZhbHVlID0+IG9uTnVtZXJpY0NoYW5nZSh2YWx1ZSwgJ2EnLCAxMDApLFxuICAgICAgICAgICAgICBvbkNoYW5nZTogdmFsdWUgPT4gb25OdW1lcmljQ2hhbmdlKHZhbHVlLCAnYScsIDEwMCwgdm9pZCAwLCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICB9KSxcbiAgICAgICAgICBoKCdpbnB1dCcsIHtcbiAgICAgICAgICAgIHZhbHVlOiBtb2RlbC52YWx1ZS5hLFxuICAgICAgICAgICAgbWF4bGVuZ3RoOiAzLFxuICAgICAgICAgICAgcmVhZG9ubHk6IGVkaXRhYmxlLnZhbHVlICE9PSB0cnVlLFxuICAgICAgICAgICAgb25DaGFuZ2U6IHN0b3AsXG4gICAgICAgICAgICAuLi5nZXRDYWNoZSgnYUluJywge1xuICAgICAgICAgICAgICBvbklucHV0OiBldnQgPT4gb25OdW1lcmljQ2hhbmdlKGV2dC50YXJnZXQudmFsdWUsICdhJywgMTAwLCBldnQpLFxuICAgICAgICAgICAgICBvbkJsdXI6IGV2dCA9PiBvbk51bWVyaWNDaGFuZ2UoZXZ0LnRhcmdldC52YWx1ZSwgJ2EnLCAxMDAsIGV2dCwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgfSlcbiAgICAgICAgXSkgOiBudWxsXG4gICAgICBdXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0UGFsZXR0ZVRhYiAoKSB7XG4gICAgICBjb25zdCBmbiA9IGNvbG9yID0+IGgoJ2RpdicsIHtcbiAgICAgICAgY2xhc3M6ICdxLWNvbG9yLXBpY2tlcl9fY3ViZSBjb2wtYXV0bycsXG4gICAgICAgIHN0eWxlOiB7IGJhY2tncm91bmRDb2xvcjogY29sb3IgfSxcbiAgICAgICAgLi4uKFxuICAgICAgICAgIGVkaXRhYmxlLnZhbHVlID09PSB0cnVlXG4gICAgICAgICAgICA/IGdldENhY2hlKCdwYWxldHRlIycgKyBjb2xvciwge1xuICAgICAgICAgICAgICBvbkNsaWNrOiAoKSA9PiB7IG9uUGFsZXR0ZVBpY2soY29sb3IpIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICA6IHt9XG4gICAgICAgIClcbiAgICAgIH0pXG5cbiAgICAgIHJldHVybiBbXG4gICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICBjbGFzczogJ3JvdyBpdGVtcy1jZW50ZXIgcS1jb2xvci1waWNrZXJfX3BhbGV0dGUtcm93cydcbiAgICAgICAgICAgICsgKGVkaXRhYmxlLnZhbHVlID09PSB0cnVlID8gJyBxLWNvbG9yLXBpY2tlcl9fcGFsZXR0ZS1yb3dzLS1lZGl0YWJsZScgOiAnJylcbiAgICAgICAgfSwgY29tcHV0ZWRQYWxldHRlLnZhbHVlLm1hcChmbikpXG4gICAgICBdXG4gICAgfVxuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGNvbnN0IGNoaWxkID0gWyBnZXRDb250ZW50KCkgXVxuXG4gICAgICBpZiAocHJvcHMubmFtZSAhPT0gdm9pZCAwICYmIHByb3BzLmRpc2FibGUgIT09IHRydWUpIHtcbiAgICAgICAgaW5qZWN0Rm9ybUlucHV0KGNoaWxkLCAncHVzaCcpXG4gICAgICB9XG5cbiAgICAgIHByb3BzLm5vSGVhZGVyICE9PSB0cnVlICYmIGNoaWxkLnVuc2hpZnQoXG4gICAgICAgIGdldEhlYWRlcigpXG4gICAgICApXG5cbiAgICAgIHByb3BzLm5vRm9vdGVyICE9PSB0cnVlICYmIGNoaWxkLnB1c2goXG4gICAgICAgIGdldEZvb3RlcigpXG4gICAgICApXG5cbiAgICAgIHJldHVybiBoKCdkaXYnLCB7XG4gICAgICAgIGNsYXNzOiBjbGFzc2VzLnZhbHVlLFxuICAgICAgICAuLi5hdHRyaWJ1dGVzLnZhbHVlXG4gICAgICB9LCBjaGlsZClcbiAgICB9XG4gIH1cbn0pXG4iLCJpbXBvcnQgeyBoLCByZWYsIGNvbXB1dGVkLCB3YXRjaCwgZ2V0Q3VycmVudEluc3RhbmNlIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgUURpYWxvZyBmcm9tICcuLi9kaWFsb2cvUURpYWxvZy5qcydcbmltcG9ydCBRTWVudSBmcm9tICcuLi9tZW51L1FNZW51LmpzJ1xuXG5pbXBvcnQgdXNlQW5jaG9yLCB7IHVzZUFuY2hvclByb3BzIH0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtYW5jaG9yL3VzZS1hbmNob3IuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmV4cG9ydCBkZWZhdWx0IGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRUG9wdXBQcm94eScsXG5cbiAgcHJvcHM6IHtcbiAgICAuLi51c2VBbmNob3JQcm9wcyxcblxuICAgIGJyZWFrcG9pbnQ6IHtcbiAgICAgIHR5cGU6IFsgU3RyaW5nLCBOdW1iZXIgXSxcbiAgICAgIGRlZmF1bHQ6IDQ1MFxuICAgIH1cbiAgfSxcblxuICBlbWl0czogWyAnc2hvdycsICdoaWRlJyBdLFxuXG4gIHNldHVwIChwcm9wcywgeyBzbG90cywgZW1pdCwgYXR0cnMgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3QgeyAkcSB9ID0gcHJveHlcblxuICAgIGNvbnN0IHNob3dpbmcgPSByZWYoZmFsc2UpXG4gICAgY29uc3QgcG9wdXBSZWYgPSByZWYobnVsbClcbiAgICBjb25zdCBicmVha3BvaW50ID0gY29tcHV0ZWQoKCkgPT4gcGFyc2VJbnQocHJvcHMuYnJlYWtwb2ludCwgMTApKVxuXG4gICAgY29uc3QgeyBjYW5TaG93IH0gPSB1c2VBbmNob3IoeyBzaG93aW5nIH0pXG5cbiAgICBmdW5jdGlvbiBnZXRUeXBlICgpIHtcbiAgICAgIHJldHVybiAkcS5zY3JlZW4ud2lkdGggPCBicmVha3BvaW50LnZhbHVlIHx8ICRxLnNjcmVlbi5oZWlnaHQgPCBicmVha3BvaW50LnZhbHVlXG4gICAgICAgID8gJ2RpYWxvZydcbiAgICAgICAgOiAnbWVudSdcbiAgICB9XG5cbiAgICBjb25zdCB0eXBlID0gcmVmKGdldFR5cGUoKSlcblxuICAgIGNvbnN0IHBvcHVwUHJvcHMgPSBjb21wdXRlZCgoKSA9PiAoXG4gICAgICB0eXBlLnZhbHVlID09PSAnbWVudScgPyB7IG1heEhlaWdodDogJzk5dmgnIH0gOiB7fSlcbiAgICApXG5cbiAgICB3YXRjaCgoKSA9PiBnZXRUeXBlKCksIHZhbCA9PiB7XG4gICAgICBpZiAoc2hvd2luZy52YWx1ZSAhPT0gdHJ1ZSkge1xuICAgICAgICB0eXBlLnZhbHVlID0gdmFsXG4gICAgICB9XG4gICAgfSlcblxuICAgIGZ1bmN0aW9uIG9uU2hvdyAoZXZ0KSB7XG4gICAgICBzaG93aW5nLnZhbHVlID0gdHJ1ZVxuICAgICAgZW1pdCgnc2hvdycsIGV2dClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBvbkhpZGUgKGV2dCkge1xuICAgICAgc2hvd2luZy52YWx1ZSA9IGZhbHNlXG4gICAgICB0eXBlLnZhbHVlID0gZ2V0VHlwZSgpXG4gICAgICBlbWl0KCdoaWRlJywgZXZ0KVxuICAgIH1cblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHNob3cgKGV2dCkgeyBjYW5TaG93KGV2dCkgPT09IHRydWUgJiYgcG9wdXBSZWYudmFsdWUuc2hvdyhldnQpIH0sXG4gICAgICBoaWRlIChldnQpIHsgcG9wdXBSZWYudmFsdWUuaGlkZShldnQpIH0sXG4gICAgICB0b2dnbGUgKGV2dCkgeyBwb3B1cFJlZi52YWx1ZS50b2dnbGUoZXZ0KSB9XG4gICAgfSlcblxuICAgIGluamVjdFByb3AocHJveHksICdjdXJyZW50Q29tcG9uZW50JywgKCkgPT4gKHtcbiAgICAgIHR5cGU6IHR5cGUudmFsdWUsXG4gICAgICByZWY6IHBvcHVwUmVmLnZhbHVlXG4gICAgfSkpXG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAgcmVmOiBwb3B1cFJlZixcbiAgICAgICAgLi4ucG9wdXBQcm9wcy52YWx1ZSxcbiAgICAgICAgLi4uYXR0cnMsXG4gICAgICAgIG9uU2hvdyxcbiAgICAgICAgb25IaWRlXG4gICAgICB9XG5cbiAgICAgIGxldCBjb21wb25lbnRcblxuICAgICAgaWYgKHR5cGUudmFsdWUgPT09ICdkaWFsb2cnKSB7XG4gICAgICAgIGNvbXBvbmVudCA9IFFEaWFsb2dcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBjb21wb25lbnQgPSBRTWVudVxuICAgICAgICBPYmplY3QuYXNzaWduKGRhdGEsIHtcbiAgICAgICAgICB0YXJnZXQ6IHByb3BzLnRhcmdldCxcbiAgICAgICAgICBjb250ZXh0TWVudTogcHJvcHMuY29udGV4dE1lbnUsXG4gICAgICAgICAgbm9QYXJlbnRFdmVudDogdHJ1ZSxcbiAgICAgICAgICBzZXBhcmF0ZUNsb3NlUG9wdXA6IHRydWVcbiAgICAgICAgfSlcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGgoY29tcG9uZW50LCBkYXRhLCBzbG90cy5kZWZhdWx0KVxuICAgIH1cbiAgfVxufSlcbiIsIjx0ZW1wbGF0ZT5cbiAgPERyYWdFbGVtZW50XG4gICAgdHlwZT1cImNvbG9yXCJcbiAgICA6ZGF0YT1cImNvbG9yID8/ICcnXCI+XG4gICAgPHEtYnRuXG4gICAgICBzaXplPVwieHNcIlxuICAgICAgZGVuc2UgZmxhdCByb3VuZFxuICAgICAgaWNvbj1cImNvbG9yaXplXCI+XG4gICAgICA8cS1wb3B1cC1wcm94eT5cbiAgICAgICAgPHEtY29sb3JcbiAgICAgICAgICA6c3R5bGU9XCJ7d2lkdGg6ICcyNDBweCd9XCJcbiAgICAgICAgICBuby1oZWFkZXJcbiAgICAgICAgICBuby1mb290ZXJcbiAgICAgICAgICA6cGFsZXR0ZT1cInN0YW5kYXJkQ29sb3JBcnJheVwiXG4gICAgICAgICAgZGVmYXVsdC12aWV3PVwicGFsZXR0ZVwiXG4gICAgICAgICAgdi1tb2RlbD1cImNvbG9yXCJcbiAgICAgICAgICAvPlxuICAgICAgPC9xLXBvcHVwLXByb3h5PlxuICAgIDwvcS1idG4+XG4gIDwvRHJhZ0VsZW1lbnQ+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCBEcmFnRWxlbWVudCBmcm9tICcuL0RyYWdFbGVtZW50LnZ1ZSdcblxuICBjb25zdCBjb2xvciA9IGRlZmluZU1vZGVsPHN0cmluZyB8IG51bGw+KClcblxuICBjb25zdCBzdGFuZGFyZENvbG9yQXJyYXkgPSBbXG4gICAgICBcIiM5ODAwMDBcIiwgXCIjZmYwMDAwXCIsIFwiI2ZmOTkwMFwiLCBcIiNmZmZmMDBcIiwgXCIjMDBmZjAwXCIsIFwiIzAwZmZmZlwiLCBcIiM0YTg2ZThcIiwgXCIjMDAwMGZmXCIsIFwiIzk5MDBmZlwiLCBcIiNmZjAwZmZcIixcbiAgICAgIFwiI2U2YjhhZlwiLCBcIiNmNGNjY2NcIiwgXCIjZmNlNWNkXCIsIFwiI2ZmZjJjY1wiLCBcIiNkOWVhZDNcIiwgXCIjZDBlMGUzXCIsIFwiI2M5ZGFmOFwiLCBcIiNjZmUyZjNcIiwgXCIjZDlkMmU5XCIsIFwiI2VhZDFkY1wiLFxuICAgICAgXCIjZGQ3ZTZiXCIsIFwiI2VhOTk5OVwiLCBcIiNmOWNiOWNcIiwgXCIjZmZlNTk5XCIsIFwiI2I2ZDdhOFwiLCBcIiNhMmM0YzlcIiwgXCIjYTRjMmY0XCIsIFwiIzlmYzVlOFwiLCBcIiNiNGE3ZDZcIiwgXCIjZDVhNmJkXCIsXG4gICAgICBcIiNjYzQxMjVcIiwgXCIjZTA2NjY2XCIsIFwiI2Y2YjI2YlwiLCBcIiNmZmQ5NjZcIiwgXCIjOTNjNDdkXCIsIFwiIzc2YTVhZlwiLCBcIiM2ZDllZWJcIiwgXCIjNmZhOGRjXCIsIFwiIzhlN2NjM1wiLCBcIiNjMjdiYTBcIixcbiAgICAgIFwiI2E2MWMwMFwiLCBcIiNjYzAwMDBcIiwgXCIjZTY5MTM4XCIsIFwiI2YxYzIzMlwiLCBcIiM2YWE4NGZcIiwgXCIjNDU4MThlXCIsIFwiIzNjNzhkOFwiLCBcIiMzZDg1YzZcIiwgXCIjNjc0ZWE3XCIsIFwiI2E2NGQ3OVwiLFxuICAgICAgXCIjODUyMDBjXCIsIFwiIzk5MDAwMFwiLCBcIiNiNDVmMDZcIiwgXCIjYmY5MDAwXCIsIFwiIzM4NzYxZFwiLCBcIiMxMzRmNWNcIiwgXCIjMTE1NWNjXCIsIFwiIzBiNTM5NFwiLCBcIiMzNTFjNzVcIiwgXCIjNzQxYjQ3XCIsXG4gICAgICBcIiM1YjBmMDBcIiwgXCIjNjYwMDAwXCIsIFwiIzc4M2YwNFwiLCBcIiM3ZjYwMDBcIiwgXCIjMjc0ZTEzXCIsIFwiIzBjMzQzZFwiLCBcIiMxYzQ1ODdcIiwgXCIjMDczNzYzXCIsIFwiIzIwMTI0ZFwiLCBcIiM0YzExMzBcIixcbiAgICAgIFwiIzAwMDAwMFwiLCBcIiM0MzQzNDNcIiwgXCIjNjY2NjY2XCIsIFwiIzk5OTk5OVwiLCBcIiNiN2I3YjdcIiwgXCIjY2NjY2NjXCIsIFwiI2Q5ZDlkOVwiLCBcIiNlZmVmZWZcIiwgXCIjZjNmM2YzXCIsIFwiI2ZmZmZmZlwiXG4gIF1cbjwvc2NyaXB0PlxuXG48c3R5bGU+XG4gIC5xLWNvbG9yLXBpY2tlcl9fY3ViZSAge1xuICAgIHdpZHRoOiA4JSAhaW1wb3J0YW50O1xuICAgIGhlaWdodDogOCUgIWltcG9ydGFudDtcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgbWFyZ2luOiAycHg7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB9XG4gIC5xLWNvbG9yLXBpY2tlcl9fY3ViZTpsYXN0LW9mLXR5cGU6OmFmdGVyICB7XG4gICAgICBjb250ZW50OiBcIlwiO1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgaW5zZXQ6IDA7IC8qIEZpbGxzIHRoZSBlbnRpcmUgZGl2ICovXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZWQ7XG4gICAgICAvKiBUaGUgUG9seWdvbiBQb2ludHMgZm9yIGFuICdYJyBzaGFwZSAqL1xuICAgICAgY2xpcC1wYXRoOiBwb2x5Z29uKDEwJSAwJSwgMCUgMTAlLCA0MCUgNTAlLCAwJSA5MCUsIDEwJSAxMDAlLCA1MCUgNjAlLCA5MCUgMTAwJSwgMTAwJSA5MCUsIDYwJSA1MCUsIDEwMCUgMTAlLCA5MCUgMCUsIDUwJSA0MCUpO1xuICB9XG4gIC5xLWNvbG9yLXBpY2tlcl9fY3ViZTpob3ZlciAge1xuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgxLjEpO1xuICAgICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4zcyBlYXNlLW91dDtcbiAgfVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJoIiwibW9kZWwiLCJ2IiwiX3VzZU1vZGVsIiwiX2NyZWF0ZUJsb2NrIiwiX2NyZWF0ZVZOb2RlIiwiX3dpdGhDdHgiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQSxNQUFNLFNBQVM7QUFFUixTQUFTLFNBQVUsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFDLEdBQUk7QUFDeEMsUUFBTSxRQUFRLE1BQU07QUFFcEIsTUFBSSxLQUFLLE1BQU0sQ0FBQztBQUNoQixNQUFJLEtBQUssTUFBTSxDQUFDO0FBQ2hCLE1BQUksS0FBSyxNQUFNLENBQUM7QUFFaEIsTUFDRSxJQUFJLE9BQ0QsSUFBSSxPQUNKLElBQUksT0FDSCxTQUFTLElBQUksS0FDakI7QUFDQSxVQUFNLElBQUksVUFBVSw2REFBNkQ7QUFBQSxFQUNuRjtBQUVBLE1BQUksU0FDQyxLQUFLLE1BQU0sTUFBTSxJQUFJLEdBQUcsSUFBSSxLQUFLLEdBQUcsU0FBUyxFQUFFLEVBQUUsTUFBTSxDQUFDLElBQ3pEO0FBRUosU0FBTyxPQUFRLElBQUksS0FBSyxJQUFJLEtBQUssS0FBTSxLQUFLLElBQUksU0FBUyxFQUFFLEVBQUUsTUFBTSxDQUFDLElBQUk7QUFDMUU7QUFFTyxTQUFTLFlBQWEsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFDLEdBQUk7QUFDM0MsU0FBTyxNQUFPLE1BQU0sU0FBUyxNQUFNLEVBQUUsSUFBTSxDQUFDLElBQU0sQ0FBQyxJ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
