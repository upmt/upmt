import { Q as QChip, a as QItemLabel } from "./QItemLabel-m8EnooTs.js";
import { r as ref, s as shallowRef, bi as ReactiveEffect, bj as getTargetElement, bk as toValue, ae as stopAndPrevent, bl as client, v as getCurrentInstance, a2 as onMounted, D as onBeforeUnmount, aN as stop, h, c as createComponent, ay as useFieldEmits, M as useFormProps, bm as useNonInputFieldProps, aB as useFieldState, bn as useFileDomProps, b as computed, aF as fieldValueIsFilled, aM as useFormInputNameAttr, bo as injectProp, aA as useField, aJ as prevent, u as useModelToggleEmits, H as useDarkProps, l as useModelToggleProps, bp as useRouterLinkProps, n as useQuasar, m as useId, q as useModelToggle, w as watch, bq as uid, br as shallowReactive, F as hSlot, K as useDark, bs as QSeparator, af as QIcon, ap as nextTick } from "./index-CJavRn58.js";
import { j as humanStorageSize, e as QItem, g as QItemSection } from "./format-BICxIg1m.js";
function filterFiles(files, rejectedFiles, failedPropValidation, filterFn) {
  const acceptedFiles = [];
  files.forEach((file) => {
    if (filterFn(file)) {
      acceptedFiles.push(file);
    } else {
      rejectedFiles.push({ failedPropValidation, file });
    }
  });
  return acceptedFiles;
}
function parseAccept(accept) {
  return accept.split(",").map((ext) => {
    ext = ext.trim();
    if (ext === "*") {
      return "*/";
    } else if (ext.endsWith("/*")) {
      ext = ext.slice(0, -1);
    }
    return ext.toUpperCase();
  });
}
function validateFiles(filesToProcess, options, currentFileList = [], append = false) {
  let files = [...filesToProcess];
  const rejected = [];
  const done = () => ({ files, rejected });
  if (options.accept !== void 0) {
    const extensions = parseAccept(options.accept);
    if (!extensions.includes("*/")) {
      files = filterFiles(
        files,
        rejected,
        "accept",
        (file) => extensions.some(
          (ext) => (ext.endsWith("/") ? file.type.toUpperCase().startsWith(ext) : file.type.toUpperCase() === ext) || file.name.toUpperCase().endsWith(ext)
        )
      );
      if (files.length === 0) return done();
    }
  }
  if (options.maxFileSize !== void 0) {
    const maxFileSize = Number.parseInt(options.maxFileSize, 10);
    files = filterFiles(
      files,
      rejected,
      "max-file-size",
      (file) => file.size <= maxFileSize
    );
    if (files.length === 0) return done();
  }
  if (options.multiple !== true && files.length !== 0) {
    files = [files[0]];
  }
  files.forEach((file) => {
    file.__key = JSON.stringify([
      file.webkitRelativePath,
      file.lastModified,
      file.name,
      file.size
    ]);
  });
  if (append) {
    const filenameSet = new Set(currentFileList.map((entry) => entry.__key));
    files = filterFiles(files, rejected, "duplicate", (file) => {
      if (filenameSet.has(file.__key)) return false;
      filenameSet.add(file.__key);
      return true;
    });
  }
  if (files.length === 0) return done();
  if (options.maxTotalSize !== void 0) {
    const maxTotalSize = Number.parseInt(options.maxTotalSize, 10);
    let size = append ? currentFileList.reduce((total, file) => total + file.size, 0) : 0;
    files = filterFiles(files, rejected, "max-total-size", (file) => {
      const newSize = size + file.size;
      if (newSize > maxTotalSize) return false;
      size = newSize;
      return true;
    });
    if (files.length === 0) return done();
  }
  if (typeof options.filter === "function") {
    const filteredFiles = options.filter(files);
    files = filterFiles(
      files,
      rejected,
      "filter",
      (file) => filteredFiles.includes(file)
    );
  }
  if (options.maxFiles !== void 0) {
    const maxFiles = Number.parseInt(options.maxFiles, 10);
    let filesNumber = append ? currentFileList.length : 0;
    files = filterFiles(files, rejected, "max-files", () => {
      filesNumber++;
      return filesNumber <= maxFiles;
    });
  }
  return done();
}
const events = ["dragenter", "dragover", "dragleave", "drop"];
function useDropZone(options) {
  const isOverDropZone = ref(false);
  const acceptedDropZoneFiles = shallowRef([]);
  const rejectedDropZoneFiles = shallowRef([]);
  function resetDropZone() {
    acceptedDropZoneFiles.value = [];
    rejectedDropZoneFiles.value = [];
  }
  const vm = getCurrentInstance();
  let el = null, stoppedEl = null;
  function getOptions() {
    return toValue(options) ?? {};
  }
  function setOver(status, evt) {
    if (isOverDropZone.value === status) return;
    isOverDropZone.value = status;
    getOptions()[status ? "onEnter" : "onLeave"]?.(evt);
  }
  function onDragenter(evt) {
    stopAndPrevent(evt);
    setOver(true, evt);
  }
  function onDragover(evt) {
    evt.dataTransfer.dropEffect = "copy";
    stopAndPrevent(evt);
    setOver(true, evt);
  }
  function onDragleave(evt) {
    stopAndPrevent(evt);
    const stillOver = evt.relatedTarget !== null || !client.is.safari ? el.contains(evt.relatedTarget) : document.elementsFromPoint(evt.clientX, evt.clientY).includes(el);
    if (!stillOver) {
      setOver(false, evt);
    }
  }
  function onDrop(evt) {
    stopAndPrevent(evt);
    setOver(false, evt);
    const opts = getOptions();
    const { files, rejected } = validateFiles(evt.dataTransfer.files, opts);
    rejectedDropZoneFiles.value = rejected;
    if (rejected.length !== 0) {
      opts.onRejected?.(rejected);
    }
    if (files.length !== 0) {
      acceptedDropZoneFiles.value = files;
    }
    opts.onDrop?.(files, evt);
  }
  const handlers = [onDragenter, onDragover, onDragleave, onDrop];
  function release() {
    if (el !== null) {
      events.forEach((name, index) => {
        el.removeEventListener(name, handlers[index]);
      });
      el = null;
    }
    isOverDropZone.value = false;
  }
  const effect = new ReactiveEffect(() => {
    const opts = getOptions();
    const newEl = getTargetElement(opts.target, vm);
    if (opts.disabled === true || newEl === null || newEl === stoppedEl) {
      release();
      return;
    }
    stoppedEl = null;
    if (newEl === el) return;
    release();
    el = newEl;
    events.forEach((name, index) => {
      el.addEventListener(name, handlers[index]);
    });
  });
  effect.scheduler = () => {
    effect.run();
  };
  if (vm !== null) {
    onMounted(() => {
      effect.run();
    });
    onBeforeUnmount(() => {
      release();
      effect.stop();
    });
  } else {
    effect.run();
  }
  return {
    isOverDropZone,
    acceptedDropZoneFiles,
    rejectedDropZoneFiles,
    resetDropZone,
    // releases the current target; another target re-arms the zone
    stopDropZone() {
      stoppedEl = el;
      release();
    }
  };
}
const useFileProps = {
  multiple: Boolean,
  accept: String,
  capture: String,
  maxFileSize: [Number, String],
  maxTotalSize: [Number, String],
  maxFiles: [Number, String],
  filter: Function
};
const useFileEmits = ["rejected"];
function useFile({
  editable,
  dropTarget,
  canDrop,
  getFileInput,
  addFilesToQueue
}) {
  const { props, emit, proxy } = getCurrentInstance();
  const { isOverDropZone: dnd } = useDropZone(() => ({
    target: dropTarget,
    disabled: !canDrop.value,
    multiple: true,
    onDrop(files) {
      if (files.length !== 0) {
        addFilesToQueue(null, files);
      }
    }
  }));
  function pickFiles(e) {
    if (editable.value) {
      if (e !== Object(e)) {
        e = { target: null };
      }
      if (e.target?.matches('input[type="file"]') === true) {
        if (e.clientX === 0 && e.clientY === 0) stop(e);
      } else {
        const input = getFileInput();
        if (input !== e.target) input?.click(e);
      }
    }
  }
  function addFiles(files) {
    if (editable.value && files) {
      addFilesToQueue(null, files);
    }
  }
  function processFiles(e, filesToProcess, currentFileList, append) {
    const { files, rejected } = validateFiles(
      filesToProcess || e.target.files,
      props,
      currentFileList,
      append
    );
    if (rejected.length !== 0) {
      emit("rejected", rejected);
    }
    if (files.length !== 0) {
      return files;
    }
  }
  function getDndNode(type) {
    if (dnd.value) {
      return h("div", { class: `q-${type}__dnd absolute-full` });
    }
  }
  Object.assign(proxy, { pickFiles, addFiles });
  return {
    pickFiles,
    addFiles,
    dnd,
    processFiles,
    getDndNode
  };
}
function onKeydown(e) {
  if (e.keyCode === 13) prevent(e);
}
const QFile = /* @__PURE__ */ createComponent({
  name: "QFile",
  inheritAttrs: false,
  props: {
    ...useNonInputFieldProps,
    ...useFormProps,
    ...useFileProps,
    /* SSR/SSG does not know about File & FileList */
    modelValue: [File, FileList, Array],
    append: Boolean,
    useChips: Boolean,
    displayValue: [String, Number],
    tabindex: {
      type: [String, Number],
      default: 0
    },
    counterLabel: Function,
    inputClass: [Array, String, Object],
    inputStyle: [Array, String, Object]
  },
  emits: [...useFieldEmits, ...useFileEmits],
  setup(props, { slots, emit, attrs }) {
    const { proxy } = getCurrentInstance();
    const state = useFieldState();
    const inputRef = shallowRef(null);
    const nameProp = useFormInputNameAttr(props);
    const { pickFiles, dnd, processFiles, getDndNode } = useFile({
      editable: state.editable,
      dropTarget: state.controlRef,
      canDrop: state.editable,
      getFileInput,
      addFilesToQueue
    });
    const formDomProps = useFileDomProps(props);
    const innerValue = computed(
      () => Object(props.modelValue) === props.modelValue ? "length" in props.modelValue ? [...props.modelValue] : [props.modelValue] : []
    );
    const hasValue = computed(() => fieldValueIsFilled(innerValue.value));
    const selectedString = computed(
      () => innerValue.value.map((file) => file.name).join(", ")
    );
    const totalSize = computed(
      () => humanStorageSize(
        innerValue.value.reduce((acc, file) => acc + file.size, 0)
      )
    );
    const counterProps = computed(() => ({
      totalSize: totalSize.value,
      filesNumber: innerValue.value.length,
      maxFiles: props.maxFiles
    }));
    const inputAttrs = computed(() => {
      const acc = {
        tabindex: -1,
        type: "file",
        title: "",
        // try to remove default tooltip,
        accept: props.accept,
        capture: props.capture,
        name: nameProp(),
        ...attrs,
        id: state.targetUid.value,
        disabled: !state.editable.value
      };
      return acc;
    });
    const fieldClass = computed(
      () => "q-file q-field--auto-height" + (dnd.value ? " q-file--dnd" : "")
    );
    const isAppending = computed(() => props.multiple && props.append);
    function removeAtIndex(index) {
      const files = [...innerValue.value];
      files.splice(index, 1);
      emitValue(files);
    }
    function removeFile(file) {
      const index = innerValue.value.indexOf(file);
      if (index !== -1) {
        removeAtIndex(index);
      }
    }
    function emitValue(files) {
      emit("update:modelValue", props.multiple ? files : files[0]);
    }
    function onKeyup(e) {
      if (e.keyCode === 13 || e.keyCode === 32) {
        pickFiles(e);
      }
    }
    function getFileInput() {
      return inputRef.value;
    }
    function addFilesToQueue(e, fileList) {
      const files = processFiles(
        e,
        fileList,
        innerValue.value,
        isAppending.value
      );
      const fileInput = getFileInput();
      if (fileInput !== void 0 && fileInput !== null) {
        fileInput.value = "";
      }
      if (files === void 0) return;
      if (props.multiple ? props.modelValue && files.every((f) => innerValue.value.includes(f)) : props.modelValue === files[0]) {
        return;
      }
      emitValue(isAppending.value ? [...innerValue.value, ...files] : files);
    }
    function getFiller() {
      return [
        h("input", {
          class: [props.inputClass, "q-file__filler"],
          style: props.inputStyle
        })
      ];
    }
    function getSelection() {
      if (slots.file !== void 0) {
        return innerValue.value.length === 0 ? getFiller() : innerValue.value.map(
          (file, index) => slots.file({ index, file, ref: proxy })
        );
      }
      if (slots.selected !== void 0) {
        return innerValue.value.length === 0 ? getFiller() : slots.selected({ files: innerValue.value, ref: proxy });
      }
      if (props.useChips) {
        return innerValue.value.length === 0 ? getFiller() : innerValue.value.map(
          (file, i) => h(
            QChip,
            {
              key: "file-" + i,
              removable: state.editable.value,
              dense: true,
              textColor: props.color,
              tabindex: props.tabindex,
              onRemove: () => {
                removeAtIndex(i);
              }
            },
            () => h("span", {
              class: "ellipsis",
              textContent: file.name
            })
          )
        );
      }
      const textContent = props.displayValue !== void 0 ? props.displayValue : selectedString.value;
      return textContent.length !== 0 ? [
        h("div", {
          class: props.inputClass,
          style: props.inputStyle,
          textContent
        })
      ] : getFiller();
    }
    function getInput() {
      const controlAttrs = inputAttrs.value;
      const data = {
        ref: inputRef,
        ...controlAttrs,
        // render-path merge: getErrorAriaAttrs() reads slot presence,
        // which is not reactive, so a computed must not cache it
        ...state.getErrorAriaAttrs(controlAttrs),
        ...formDomProps.value,
        class: "q-field__input fit absolute-full cursor-pointer",
        onChange: addFilesToQueue
      };
      if (props.multiple) data.multiple = true;
      return h("input", data);
    }
    Object.assign(state, {
      fieldClass,
      emitValue,
      hasValue,
      inputRef,
      innerValue,
      floatingLabel: computed(
        () => hasValue.value || fieldValueIsFilled(props.displayValue)
      ),
      computedCounter: computed(() => {
        if (props.counterLabel !== void 0) {
          return props.counterLabel(counterProps.value);
        }
        const max = props.maxFiles;
        return `${innerValue.value.length}${max !== void 0 ? " / " + max : ""} (${totalSize.value})`;
      }),
      getControlChild: () => getDndNode("file"),
      getControl: () => {
        const data = {
          ref: state.targetRef,
          class: "q-field__native row items-center cursor-pointer",
          tabindex: props.tabindex
        };
        if (state.editable.value) {
          Object.assign(data, { onKeydown, onKeyup });
        }
        return h("div", data, [getInput()].concat(getSelection()));
      }
    });
    Object.assign(proxy, {
      removeAtIndex,
      removeFile,
      getNativeElement: () => inputRef.value
      // deprecated
    });
    injectProp(proxy, "nativeEl", () => inputRef.value);
    return useField(state);
  }
});
const noop = () => {
};
const easing = "cubic-bezier(.25, .8, .50, 1)";
const contentHeight = "calc-size(auto, size)";
const showKeyframes = [{ height: "0px" }, { height: contentHeight }];
const hideKeyframes = [{ height: contentHeight }, { height: "0px" }];
const cssAutoHeightSupport = typeof CSS !== "undefined" && CSS.supports("height", contentHeight);
const useSlideTransition = cssAutoHeightSupport ? createNativeSlide : createMeasuredSlide;
function createNativeSlide(getDuration, emit = noop) {
  let animation = null, doneFn, lastEvent;
  let timerFallback = null;
  function cleanup() {
    if (timerFallback !== null) {
      clearTimeout(timerFallback);
      timerFallback = null;
    }
    animation?.cancel();
    animation = null;
  }
  function settle() {
    cleanup();
    doneFn?.();
    doneFn = null;
  }
  function end(el, event) {
    el.style.overflowY = null;
    settle();
    if (event !== lastEvent) emit(event);
  }
  function slide(el, done, event, keyframes) {
    const duration = getDuration();
    const reversible = animation !== null && animation.effect.target === el;
    if (animation !== null) {
      if (!reversible) doneFn?.();
      clearTimeout(timerFallback);
    } else {
      lastEvent = event === "show" ? "hide" : "show";
    }
    doneFn = done;
    if (duration <= 0) {
      end(el, event);
      return;
    }
    if (reversible) {
      animation.reverse();
    } else {
      animation?.cancel();
      el.style.overflowY = "hidden";
      animation = el.animate(keyframes, {
        duration,
        easing,
        fill: "forwards"
      });
    }
    animation.onfinish = () => {
      end(el, event);
    };
    timerFallback = setTimeout(animation.onfinish, duration * 1.1);
  }
  function onEnter(el, done) {
    slide(el, done, "show", showKeyframes);
  }
  function onLeave(el, done) {
    slide(el, done, "hide", hideKeyframes);
  }
  onBeforeUnmount(() => {
    if (animation !== null) settle();
  });
  return { onEnter, onLeave };
}
function createMeasuredSlide(getDuration, emit = noop) {
  let animating = false, doneFn, element;
  let timerFallback = null, animListener, lastEvent;
  function cleanup() {
    animating = false;
    if (timerFallback !== null) {
      clearTimeout(timerFallback);
      timerFallback = null;
    }
    element?.removeEventListener("transitionend", animListener);
    animListener = null;
  }
  function settle() {
    cleanup();
    doneFn?.();
    doneFn = null;
  }
  function interrupt(el) {
    if (element !== el) doneFn?.();
    doneFn = null;
    cleanup();
  }
  function begin(el, height, done) {
    if (height !== void 0) {
      el.style.height = `${height}px`;
    }
    el.style.transition = `height ${getDuration()}ms ${easing}`;
    animating = true;
    doneFn = done;
    return el.scrollHeight;
  }
  function end(el, event) {
    el.style.overflowY = null;
    el.style.height = null;
    el.style.transition = null;
    settle();
    if (event !== lastEvent) emit(event);
  }
  function onEnter(el, done) {
    let pos = 0;
    const wasAnimating = animating;
    const duration = getDuration();
    if (wasAnimating) {
      interrupt(el);
    } else {
      lastEvent = "hide";
    }
    element = el;
    if (duration <= 0) {
      doneFn = done;
      end(el, "show");
      return;
    }
    if (wasAnimating) {
      pos = el.offsetHeight === el.scrollHeight ? 0 : void 0;
    } else {
      el.style.overflowY = "hidden";
    }
    const target = begin(el, pos, done);
    el.style.height = `${target}px`;
    animListener = (evt) => {
      if (Object(evt) !== evt || evt.target === el) {
        end(el, "show");
      }
    };
    el.addEventListener("transitionend", animListener);
    timerFallback = setTimeout(animListener, duration * 1.1);
  }
  function onLeave(el, done) {
    let pos;
    const wasAnimating = animating;
    const duration = getDuration();
    if (wasAnimating) {
      interrupt(el);
    } else {
      lastEvent = "show";
    }
    element = el;
    if (duration <= 0) {
      doneFn = done;
      end(el, "hide");
      return;
    }
    if (wasAnimating === false) {
      el.style.overflowY = "hidden";
      pos = el.scrollHeight;
    }
    begin(el, pos, done);
    el.style.height = 0;
    animListener = (evt) => {
      if (Object(evt) !== evt || evt.target === el) {
        end(el, "hide");
      }
    };
    el.addEventListener("transitionend", animListener);
    timerFallback = setTimeout(animListener, duration * 1.1);
  }
  onBeforeUnmount(() => {
    if (animating) settle();
  });
  return { onEnter, onLeave };
}
const itemGroups = /* @__PURE__ */ shallowReactive({});
function preventSpace(e) {
  if (e.keyCode === 32) stopAndPrevent(e);
}
const LINK_PROPS = Object.keys(useRouterLinkProps);
const QExpansionItem = /* @__PURE__ */ createComponent({
  name: "QExpansionItem",
  props: {
    ...useRouterLinkProps,
    ...useModelToggleProps,
    ...useDarkProps,
    icon: String,
    label: String,
    labelLines: [Number, String],
    caption: String,
    captionLines: [Number, String],
    dense: Boolean,
    toggleAriaLabel: String,
    expandIcon: String,
    expandedIcon: String,
    expandIconClass: [Array, String, Object],
    duration: {
      type: Number,
      default: 300
    },
    headerInsetLevel: Number,
    contentInsetLevel: Number,
    expandSeparator: Boolean,
    defaultOpened: Boolean,
    hideExpandIcon: Boolean,
    expandIconToggle: Boolean,
    switchToggleSide: Boolean,
    denseToggle: Boolean,
    group: String,
    popup: Boolean,
    headerStyle: [Array, String, Object],
    headerClass: [Array, String, Object]
  },
  emits: [...useModelToggleEmits, "click", "afterShow", "afterHide"],
  setup(props, { slots, emit }) {
    const $q = useQuasar();
    const isDark = useDark(props, $q);
    const showing = ref(
      props.modelValue !== null ? props.modelValue : props.defaultOpened
    );
    const blurTargetRef = shallowRef(null);
    const contentRef = shallowRef(null);
    const targetUid = useId();
    const { show, hide, toggle } = useModelToggle({ showing });
    const contentHidden = ref(!showing.value);
    const { onEnter, onLeave } = useSlideTransition(
      () => props.duration,
      onSlideEnd
    );
    let uniqueId, exitGroup;
    const classes = computed(
      () => `q-expansion-item q-item-type q-expansion-item--${showing.value ? "expanded" : "collapsed"} q-expansion-item--${props.popup ? "popup" : "standard"}`
    );
    const contentStyle = computed(() => {
      const style = contentHidden.value ? { display: "none" } : {};
      if (props.contentInsetLevel !== void 0) {
        const dir = $q.lang.rtl ? "Right" : "Left";
        style["padding" + dir] = props.contentInsetLevel * 56 + "px";
      }
      return style;
    });
    const hasLink = computed(
      () => !props.disable && (props.href !== void 0 || props.to !== void 0 && props.to !== null && props.to !== "")
    );
    const linkProps = computed(() => {
      const acc = {};
      LINK_PROPS.forEach((key) => {
        acc[key] = props[key];
      });
      return acc;
    });
    const isClickable = computed(() => hasLink.value || !props.expandIconToggle);
    const expansionIcon = computed(
      () => props.expandedIcon !== void 0 && showing.value ? props.expandedIcon : props.expandIcon || $q.iconSet.expansionItem[props.denseToggle ? "denseIcon" : "icon"]
    );
    const activeToggleIcon = computed(
      () => !props.disable && (hasLink.value || props.expandIconToggle)
    );
    const headerSlotScope = computed(() => ({
      expanded: showing.value,
      detailsId: targetUid.value,
      toggle,
      show,
      hide
    }));
    const toggleAriaAttrs = computed(() => {
      const toggleAriaLabel = props.toggleAriaLabel !== void 0 ? props.toggleAriaLabel : $q.lang.label[showing.value ? "collapse" : "expand"](props.label);
      return {
        role: "button",
        "aria-expanded": showing.value ? "true" : "false",
        "aria-controls": targetUid.value,
        "aria-label": toggleAriaLabel
      };
    });
    watch(
      () => props.group,
      (name) => {
        exitGroup?.();
        if (name !== void 0) enterGroup();
      }
    );
    function onHeaderClick(e) {
      if (!hasLink.value) toggle(e);
      emit("click", e);
    }
    function toggleIconKeyboard(e) {
      if ([13, 32].includes(e.keyCode)) toggleIcon(e, true);
    }
    function toggleIcon(e, keyboard) {
      if (!keyboard && !e.qAvoidFocus) {
        blurTargetRef.value?.focus({ preventScroll: true });
      }
      toggle(e);
      stopAndPrevent(e);
    }
    function onSlideEnd(event) {
      emit(event === "show" ? "afterShow" : "afterHide");
    }
    function hideContent() {
      contentHidden.value = true;
    }
    function slideContent() {
      if (contentRef.value !== null) onEnter(contentRef.value);
    }
    watch(showing, (val) => {
      if (!val) {
        if (contentRef.value !== null) {
          onLeave(contentRef.value, hideContent);
        } else {
          hideContent();
          onSlideEnd("hide");
        }
      } else if (contentHidden.value) {
        contentHidden.value = false;
        nextTick(slideContent);
      } else {
        slideContent();
      }
    });
    function enterGroup() {
      if (uniqueId === void 0) {
        uniqueId = uid();
      }
      if (showing.value) {
        itemGroups[props.group] = uniqueId;
      }
      const stopShowWatcher = watch(showing, (val) => {
        if (val) {
          itemGroups[props.group] = uniqueId;
        } else if (itemGroups[props.group] === uniqueId) {
          delete itemGroups[props.group];
        }
      });
      const stopGroupWatcher = watch(
        () => itemGroups[props.group],
        (val, oldVal) => {
          if (oldVal === uniqueId && val !== void 0 && val !== uniqueId) {
            hide();
          }
        }
      );
      exitGroup = () => {
        stopShowWatcher();
        stopGroupWatcher();
        if (itemGroups[props.group] === uniqueId) {
          delete itemGroups[props.group];
        }
        exitGroup = void 0;
      };
    }
    function getToggleIcon() {
      const data = {
        class: [
          `q-expansion-item__toggle-section${props.switchToggleSide ? " q-expansion-item__toggle-section--switched" : ""} q-focusable relative-position cursor-pointer${props.denseToggle && props.switchToggleSide ? " items-end" : ""}`,
          props.expandIconClass
        ],
        side: true
      };
      const child = [
        h(QIcon, {
          class: "q-expansion-item__toggle-icon" + (props.expandedIcon === void 0 && showing.value ? " q-expansion-item__toggle-icon--rotated" : ""),
          name: expansionIcon.value
        })
      ];
      if (activeToggleIcon.value) {
        Object.assign(data, {
          tabindex: 0,
          ...toggleAriaAttrs.value,
          onClick: toggleIcon,
          onKeydown: preventSpace,
          onKeyup: toggleIconKeyboard
        });
        child.unshift(
          h("div", {
            ref: blurTargetRef,
            class: "q-expansion-item__toggle-focus q-icon q-focus-helper q-focus-helper--rounded",
            tabindex: -1
          })
        );
      }
      return h(QItemSection, data, () => child);
    }
    function getHeaderChild() {
      let child;
      if (slots.header !== void 0) {
        child = [slots.header(headerSlotScope.value)].flat();
      } else {
        child = [
          h(QItemSection, () => [
            h(QItemLabel, { lines: props.labelLines }, () => props.label || ""),
            props.caption ? h(
              QItemLabel,
              { lines: props.captionLines, caption: true },
              () => props.caption
            ) : null
          ])
        ];
        if (props.icon) {
          child[props.switchToggleSide ? "push" : "unshift"](
            h(
              QItemSection,
              {
                class: "q-expansion-item__icon-section",
                avatar: true
              },
              () => h(QIcon, { name: props.icon })
            )
          );
        }
      }
      if (!props.disable && !props.hideExpandIcon) {
        child[props.switchToggleSide ? "unshift" : "push"](getToggleIcon());
      }
      return child;
    }
    function getHeader() {
      const data = {
        ref: "item",
        style: props.headerStyle,
        class: props.headerClass,
        dark: isDark(),
        disable: props.disable,
        dense: props.dense,
        insetLevel: props.headerInsetLevel
      };
      if (isClickable.value) {
        data.clickable = true;
        data.onClick = onHeaderClick;
        Object.assign(
          data,
          hasLink.value ? linkProps.value : toggleAriaAttrs.value
        );
      }
      return h(QItem, data, getHeaderChild);
    }
    function getContent() {
      const node = [
        getHeader(),
        h(
          "div",
          {
            ref: contentRef,
            class: "q-expansion-item__content relative-position",
            style: contentStyle.value,
            id: targetUid.value
          },
          hSlot(slots.default)
        )
      ];
      if (props.expandSeparator) {
        node.push(
          h(QSeparator, {
            class: "q-expansion-item__border q-expansion-item__border--top absolute-top",
            dark: isDark()
          }),
          h(QSeparator, {
            class: "q-expansion-item__border q-expansion-item__border--bottom absolute-bottom",
            dark: isDark()
          })
        );
      }
      return node;
    }
    if (props.group !== void 0) enterGroup();
    onBeforeUnmount(() => {
      exitGroup?.();
    });
    return () => h("div", { class: classes.value }, [
      h(
        "div",
        { class: "q-expansion-item__container relative-position" },
        getContent()
      )
    ]);
  }
});
export {
  QExpansionItem as Q,
  QFile as a
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUV4cGFuc2lvbkl0ZW0tQk5BUmswMGkuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWZpbGUvdmFsaWRhdGUtZmlsZXMuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy91c2UtZHJvcC16b25lL3VzZS1kcm9wLXpvbmUuanMiLCIuLi8uLi8uLi9ub2RlX21vZHVsZXMvcXVhc2FyL3NyYy9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1maWxlL3VzZS1maWxlLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9uZW50cy9maWxlL1FGaWxlLmpzIiwiLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3F1YXNhci9zcmMvY29tcG9zYWJsZXMvcHJpdmF0ZS51c2Utc2xpZGUtdHJhbnNpdGlvbi91c2Utc2xpZGUtdHJhbnNpdGlvbi5qcyIsIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvZXhwYW5zaW9uLWl0ZW0vUUV4cGFuc2lvbkl0ZW0uanMiXSwic291cmNlc0NvbnRlbnQiOlsiZnVuY3Rpb24gZmlsdGVyRmlsZXMoZmlsZXMsIHJlamVjdGVkRmlsZXMsIGZhaWxlZFByb3BWYWxpZGF0aW9uLCBmaWx0ZXJGbikge1xuICBjb25zdCBhY2NlcHRlZEZpbGVzID0gW11cblxuICBmaWxlcy5mb3JFYWNoKGZpbGUgPT4ge1xuICAgIGlmIChmaWx0ZXJGbihmaWxlKSkge1xuICAgICAgYWNjZXB0ZWRGaWxlcy5wdXNoKGZpbGUpXG4gICAgfSBlbHNlIHtcbiAgICAgIHJlamVjdGVkRmlsZXMucHVzaCh7IGZhaWxlZFByb3BWYWxpZGF0aW9uLCBmaWxlIH0pXG4gICAgfVxuICB9KVxuXG4gIHJldHVybiBhY2NlcHRlZEZpbGVzXG59XG5cbmZ1bmN0aW9uIHBhcnNlQWNjZXB0KGFjY2VwdCkge1xuICByZXR1cm4gYWNjZXB0LnNwbGl0KCcsJykubWFwKGV4dCA9PiB7XG4gICAgZXh0ID0gZXh0LnRyaW0oKVxuICAgIGlmIChleHQgPT09ICcqJykge1xuICAgICAgLy8gc3VwcG9ydCBcIipcIlxuICAgICAgcmV0dXJuICcqLydcbiAgICB9IGVsc2UgaWYgKGV4dC5lbmRzV2l0aCgnLyonKSkge1xuICAgICAgLy8gc3VwcG9ydCBcImltYWdlLypcIiBvciBcIiovKlwiXG4gICAgICBleHQgPSBleHQuc2xpY2UoMCwgLTEpXG4gICAgfVxuICAgIHJldHVybiBleHQudG9VcHBlckNhc2UoKVxuICB9KVxufVxuXG4vKlxuICogVGhlIHZhbGlkYXRpb24gcGlwZWxpbmUgc2hhcmVkIGJ5IFFGaWxlLCBRVXBsb2FkZXIgYW5kIHVzZUZpbGVQaWNrZXIoKS5cbiAqXG4gKiBvcHRpb25zIC0gYWNjZXB0LCBtdWx0aXBsZSwgbWF4RmlsZVNpemUsIG1heFRvdGFsU2l6ZSwgbWF4RmlsZXMsIGZpbHRlclxuICogICAgICAgICAgIChzYW1lIG1lYW5pbmcgYXMgdGhlIHVzZUZpbGVQcm9wcylcbiAqIGN1cnJlbnRGaWxlTGlzdCAvIGFwcGVuZCAtIHRoZSBmaWxlcyBhbHJlYWR5IGhlbGQsIHdoZW4gYXBwZW5kaW5nXG4gKlxuICogUmV0dXJucyB7IGZpbGVzLCByZWplY3RlZCB9OiB0aGUgYWNjZXB0ZWQgRmlsZXMgKGluIG9yZGVyKSBhbmQgdGhlXG4gKiB7IGZhaWxlZFByb3BWYWxpZGF0aW9uLCBmaWxlIH0gZW50cmllcyB0aGF0IGRpZCBub3QgcGFzcy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHZhbGlkYXRlRmlsZXMoXG4gIGZpbGVzVG9Qcm9jZXNzLFxuICBvcHRpb25zLFxuICBjdXJyZW50RmlsZUxpc3QgPSBbXSxcbiAgYXBwZW5kID0gZmFsc2Vcbikge1xuICBsZXQgZmlsZXMgPSBbLi4uZmlsZXNUb1Byb2Nlc3NdXG4gIGNvbnN0IHJlamVjdGVkID0gW11cbiAgY29uc3QgZG9uZSA9ICgpID0+ICh7IGZpbGVzLCByZWplY3RlZCB9KVxuXG4gIC8vIGZpbHRlciBmaWxlIHR5cGVzXG4gIGlmIChvcHRpb25zLmFjY2VwdCAhPT0gdm9pZCAwKSB7XG4gICAgY29uc3QgZXh0ZW5zaW9ucyA9IHBhcnNlQWNjZXB0KG9wdGlvbnMuYWNjZXB0KVxuXG4gICAgaWYgKCFleHRlbnNpb25zLmluY2x1ZGVzKCcqLycpKSB7XG4gICAgICBmaWxlcyA9IGZpbHRlckZpbGVzKGZpbGVzLCByZWplY3RlZCwgJ2FjY2VwdCcsIGZpbGUgPT5cbiAgICAgICAgZXh0ZW5zaW9ucy5zb21lKFxuICAgICAgICAgIGV4dCA9PlxuICAgICAgICAgICAgKGV4dC5lbmRzV2l0aCgnLycpXG4gICAgICAgICAgICAgID8gZmlsZS50eXBlLnRvVXBwZXJDYXNlKCkuc3RhcnRzV2l0aChleHQpXG4gICAgICAgICAgICAgIDogZmlsZS50eXBlLnRvVXBwZXJDYXNlKCkgPT09IGV4dCkgfHxcbiAgICAgICAgICAgIGZpbGUubmFtZS50b1VwcGVyQ2FzZSgpLmVuZHNXaXRoKGV4dClcbiAgICAgICAgKVxuICAgICAgKVxuXG4gICAgICBpZiAoZmlsZXMubGVuZ3RoID09PSAwKSByZXR1cm4gZG9uZSgpXG4gICAgfVxuICB9XG5cbiAgLy8gZmlsdGVyIG1heCBmaWxlIHNpemVcbiAgaWYgKG9wdGlvbnMubWF4RmlsZVNpemUgIT09IHZvaWQgMCkge1xuICAgIGNvbnN0IG1heEZpbGVTaXplID0gTnVtYmVyLnBhcnNlSW50KG9wdGlvbnMubWF4RmlsZVNpemUsIDEwKVxuICAgIGZpbGVzID0gZmlsdGVyRmlsZXMoXG4gICAgICBmaWxlcyxcbiAgICAgIHJlamVjdGVkLFxuICAgICAgJ21heC1maWxlLXNpemUnLFxuICAgICAgZmlsZSA9PiBmaWxlLnNpemUgPD0gbWF4RmlsZVNpemVcbiAgICApXG5cbiAgICBpZiAoZmlsZXMubGVuZ3RoID09PSAwKSByZXR1cm4gZG9uZSgpXG4gIH1cblxuICAvLyBDb3Jkb3ZhL2lPUyBhbGxvd3Mgc2VsZWN0aW5nIG11bHRpcGxlIGZpbGVzIGV2ZW4gd2hlbiB0aGVcbiAgLy8gbXVsdGlwbGUgYXR0cmlidXRlIGlzIG5vdCBzcGVjaWZpZWQuIFdlIGFsc28gbm9ybWFsaXplIGRyYWcnbidkcm9wcGVkXG4gIC8vIGZpbGVzIGhlcmU6XG4gIGlmIChvcHRpb25zLm11bHRpcGxlICE9PSB0cnVlICYmIGZpbGVzLmxlbmd0aCAhPT0gMCkge1xuICAgIGZpbGVzID0gW2ZpbGVzWzBdXVxuICB9XG5cbiAgLy8gQ29tcHV0ZSBrZXkgdG8gdXNlIGZvciBlYWNoIGZpbGVcbiAgZmlsZXMuZm9yRWFjaChmaWxlID0+IHtcbiAgICBmaWxlLl9fa2V5ID0gSlNPTi5zdHJpbmdpZnkoW1xuICAgICAgZmlsZS53ZWJraXRSZWxhdGl2ZVBhdGgsXG4gICAgICBmaWxlLmxhc3RNb2RpZmllZCxcbiAgICAgIGZpbGUubmFtZSxcbiAgICAgIGZpbGUuc2l6ZVxuICAgIF0pXG4gIH0pXG5cbiAgaWYgKGFwcGVuZCkge1xuICAgIC8vIEF2b2lkIGR1cGxpY2F0ZSBmaWxlc1xuICAgIGNvbnN0IGZpbGVuYW1lU2V0ID0gbmV3IFNldChjdXJyZW50RmlsZUxpc3QubWFwKGVudHJ5ID0+IGVudHJ5Ll9fa2V5KSlcbiAgICBmaWxlcyA9IGZpbHRlckZpbGVzKGZpbGVzLCByZWplY3RlZCwgJ2R1cGxpY2F0ZScsIGZpbGUgPT4ge1xuICAgICAgaWYgKGZpbGVuYW1lU2V0LmhhcyhmaWxlLl9fa2V5KSkgcmV0dXJuIGZhbHNlXG5cbiAgICAgIGZpbGVuYW1lU2V0LmFkZChmaWxlLl9fa2V5KVxuICAgICAgcmV0dXJuIHRydWVcbiAgICB9KVxuICB9XG5cbiAgaWYgKGZpbGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIGRvbmUoKVxuXG4gIGlmIChvcHRpb25zLm1heFRvdGFsU2l6ZSAhPT0gdm9pZCAwKSB7XG4gICAgY29uc3QgbWF4VG90YWxTaXplID0gTnVtYmVyLnBhcnNlSW50KG9wdGlvbnMubWF4VG90YWxTaXplLCAxMClcbiAgICBsZXQgc2l6ZSA9IGFwcGVuZFxuICAgICAgPyBjdXJyZW50RmlsZUxpc3QucmVkdWNlKCh0b3RhbCwgZmlsZSkgPT4gdG90YWwgKyBmaWxlLnNpemUsIDApXG4gICAgICA6IDBcblxuICAgIGZpbGVzID0gZmlsdGVyRmlsZXMoZmlsZXMsIHJlamVjdGVkLCAnbWF4LXRvdGFsLXNpemUnLCBmaWxlID0+IHtcbiAgICAgIGNvbnN0IG5ld1NpemUgPSBzaXplICsgZmlsZS5zaXplXG4gICAgICBpZiAobmV3U2l6ZSA+IG1heFRvdGFsU2l6ZSkgcmV0dXJuIGZhbHNlXG5cbiAgICAgIHNpemUgPSBuZXdTaXplXG4gICAgICByZXR1cm4gdHJ1ZVxuICAgIH0pXG5cbiAgICBpZiAoZmlsZXMubGVuZ3RoID09PSAwKSByZXR1cm4gZG9uZSgpXG4gIH1cblxuICAvLyBkbyB3ZSBoYXZlIGN1c3RvbSBmaWx0ZXIgZnVuY3Rpb24/XG4gIGlmICh0eXBlb2Ygb3B0aW9ucy5maWx0ZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjb25zdCBmaWx0ZXJlZEZpbGVzID0gb3B0aW9ucy5maWx0ZXIoZmlsZXMpXG4gICAgZmlsZXMgPSBmaWx0ZXJGaWxlcyhmaWxlcywgcmVqZWN0ZWQsICdmaWx0ZXInLCBmaWxlID0+XG4gICAgICBmaWx0ZXJlZEZpbGVzLmluY2x1ZGVzKGZpbGUpXG4gICAgKVxuICB9XG5cbiAgaWYgKG9wdGlvbnMubWF4RmlsZXMgIT09IHZvaWQgMCkge1xuICAgIGNvbnN0IG1heEZpbGVzID0gTnVtYmVyLnBhcnNlSW50KG9wdGlvbnMubWF4RmlsZXMsIDEwKVxuICAgIGxldCBmaWxlc051bWJlciA9IGFwcGVuZCA/IGN1cnJlbnRGaWxlTGlzdC5sZW5ndGggOiAwXG5cbiAgICBmaWxlcyA9IGZpbHRlckZpbGVzKGZpbGVzLCByZWplY3RlZCwgJ21heC1maWxlcycsICgpID0+IHtcbiAgICAgIGZpbGVzTnVtYmVyKytcbiAgICAgIHJldHVybiBmaWxlc051bWJlciA8PSBtYXhGaWxlc1xuICAgIH0pXG4gIH1cblxuICByZXR1cm4gZG9uZSgpXG59XG4iLCJpbXBvcnQge1xuICBSZWFjdGl2ZUVmZmVjdCxcbiAgZ2V0Q3VycmVudEluc3RhbmNlLFxuICBvbkJlZm9yZVVubW91bnQsXG4gIG9uTW91bnRlZCxcbiAgcmVmLFxuICBzaGFsbG93UmVmLFxuICB0b1ZhbHVlXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IHsgY2xpZW50IH0gZnJvbSAnLi4vLi4vcGx1Z2lucy9wbGF0Zm9ybS9QbGF0Zm9ybS5qcydcbmltcG9ydCB7IGdldFRhcmdldEVsZW1lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnZtL3ZtLmpzJ1xuaW1wb3J0IHsgbm9vcCwgc3RvcEFuZFByZXZlbnQgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7IHZhbGlkYXRlRmlsZXMgfSBmcm9tICcuLi9wcml2YXRlLnVzZS1maWxlL3ZhbGlkYXRlLWZpbGVzLmpzJ1xuXG4vKlxuICogVXNhZ2U6XG4gKiAgICBjb25zdCB7XG4gKiAgICAgIGlzT3ZlckRyb3Bab25lLCBhY2NlcHRlZERyb3Bab25lRmlsZXMsIHJlamVjdGVkRHJvcFpvbmVGaWxlcyxcbiAqICAgICAgcmVzZXREcm9wWm9uZSwgc3RvcERyb3Bab25lXG4gKiAgICB9ID0gdXNlRHJvcFpvbmUob3B0aW9ucylcbiAqXG4gKiBvcHRpb25zIC0gcGxhaW4gb2JqZWN0LCByZWYgb3IgZ2V0dGVyIG9mIChhbGwgb3B0aW9uYWwpOlxuICogICAgdGFyZ2V0ICAgLSByZWYgKG9yIGdldHRlcikgb2YgYW4gRWxlbWVudCBvciBhIGNvbXBvbmVudCBpbnN0YW5jZTtcbiAqICAgICAgICAgICAgICAgZGVmYXVsdHMgdG8gdGhlIHJvb3QgZWxlbWVudCBvZiB0aGUgY3VycmVudCBjb21wb25lbnRcbiAqICAgIGRpc2FibGVkIC0gc3RvcCBhY2NlcHRpbmcgZHJvcHMsIHRoZSBicm93c2VyJ3MgZGVmYXVsdCBhcHBsaWVzIGFnYWluXG4gKiAgICAgICAgICAgICAgIChkZWZhdWx0OiBmYWxzZSlcbiAqICAgIG11bHRpcGxlLCBhY2NlcHQsIG1heEZpbGVTaXplLCBtYXhUb3RhbFNpemUsIG1heEZpbGVzLCBmaWx0ZXIgLVxuICogICAgICAgICAgICAgICB2YWxpZGF0aW9uLCBzYW1lIG1lYW5pbmcgYXMgdGhlIFFGaWxlL1FVcGxvYWRlciBwcm9wc1xuICogICAgICAgICAgICAgICAoZGVmYXVsdDogbm8gcmVzdHJpY3Rpb24pXG4gKiAgICBvbkRyb3AgICAgIC0gY2FsbGVkIHdpdGggdGhlIGFjY2VwdGVkIEZpbGVbXSBhbmQgdGhlIGRyb3AgRXZlbnRcbiAqICAgIG9uUmVqZWN0ZWQgLSBjYWxsZWQgd2l0aCB0aGUgeyBmYWlsZWRQcm9wVmFsaWRhdGlvbiwgZmlsZSB9IGVudHJpZXNcbiAqICAgIG9uRW50ZXIgICAgLSBjYWxsZWQgd2l0aCB0aGUgRXZlbnQgd2hlbiBhIGRyYWcgZW50ZXJzIHRoZSB6b25lXG4gKiAgICBvbkxlYXZlICAgIC0gY2FsbGVkIHdpdGggdGhlIEV2ZW50IHdoZW4gaXQgbGVhdmVzIGl0IG9yIGdldHMgZHJvcHBlZFxuICovXG5cbmNvbnN0IGV2ZW50cyA9IFsnZHJhZ2VudGVyJywgJ2RyYWdvdmVyJywgJ2RyYWdsZWF2ZScsICdkcm9wJ11cblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdXNlRHJvcFpvbmUob3B0aW9ucykge1xuICBjb25zdCBpc092ZXJEcm9wWm9uZSA9IHJlZihmYWxzZSlcbiAgY29uc3QgYWNjZXB0ZWREcm9wWm9uZUZpbGVzID0gc2hhbGxvd1JlZihbXSlcbiAgY29uc3QgcmVqZWN0ZWREcm9wWm9uZUZpbGVzID0gc2hhbGxvd1JlZihbXSlcblxuICBmdW5jdGlvbiByZXNldERyb3Bab25lKCkge1xuICAgIGFjY2VwdGVkRHJvcFpvbmVGaWxlcy52YWx1ZSA9IFtdXG4gICAgcmVqZWN0ZWREcm9wWm9uZUZpbGVzLnZhbHVlID0gW11cbiAgfVxuXG4gIGlmIChfX1FVQVNBUl9TU1JfU0VSVkVSX18pIHtcbiAgICByZXR1cm4ge1xuICAgICAgaXNPdmVyRHJvcFpvbmUsXG4gICAgICBhY2NlcHRlZERyb3Bab25lRmlsZXMsXG4gICAgICByZWplY3RlZERyb3Bab25lRmlsZXMsXG4gICAgICByZXNldERyb3Bab25lLFxuICAgICAgc3RvcERyb3Bab25lOiBub29wXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgdm0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gIGxldCBlbCA9IG51bGwsXG4gICAgLy8gdGhlIGVsZW1lbnQgcmVsZWFzZWQgYnkgc3RvcERyb3Bab25lKCk7IHRoZSB6b25lIHN0YXlzIGluZXJ0XG4gICAgLy8gdW50aWwgdGhlIHRhcmdldCBwb2ludHMgZWxzZXdoZXJlXG4gICAgc3RvcHBlZEVsID0gbnVsbFxuXG4gIGZ1bmN0aW9uIGdldE9wdGlvbnMoKSB7XG4gICAgcmV0dXJuIHRvVmFsdWUob3B0aW9ucykgPz8ge31cbiAgfVxuXG4gIGZ1bmN0aW9uIHNldE92ZXIoc3RhdHVzLCBldnQpIHtcbiAgICBpZiAoaXNPdmVyRHJvcFpvbmUudmFsdWUgPT09IHN0YXR1cykgcmV0dXJuXG5cbiAgICBpc092ZXJEcm9wWm9uZS52YWx1ZSA9IHN0YXR1c1xuICAgIGdldE9wdGlvbnMoKVtzdGF0dXMgPyAnb25FbnRlcicgOiAnb25MZWF2ZSddPy4oZXZ0KVxuICB9XG5cbiAgZnVuY3Rpb24gb25EcmFnZW50ZXIoZXZ0KSB7XG4gICAgc3RvcEFuZFByZXZlbnQoZXZ0KVxuICAgIHNldE92ZXIodHJ1ZSwgZXZ0KVxuICB9XG5cbiAgZnVuY3Rpb24gb25EcmFnb3ZlcihldnQpIHtcbiAgICBldnQuZGF0YVRyYW5zZmVyLmRyb3BFZmZlY3QgPSAnY29weSdcbiAgICBzdG9wQW5kUHJldmVudChldnQpXG4gICAgc2V0T3Zlcih0cnVlLCBldnQpXG4gIH1cblxuICBmdW5jdGlvbiBvbkRyYWdsZWF2ZShldnQpIHtcbiAgICBzdG9wQW5kUHJldmVudChldnQpXG5cbiAgICAvLyBkcmFnbGVhdmUgZmlyZXMgd2hlbiBtb3ZpbmcgYmV0d2VlbiB0aGUgem9uZSdzIG93biBjaGlsZHJlbiB0b287XG4gICAgLy8gdGhlIGRyYWcgaXMgc3RpbGwgb3ZlciB0aGUgem9uZSB3aGVuIHRoZSBlbGVtZW50IGJlaW5nIGVudGVyZWRcbiAgICAvLyAocmVsYXRlZFRhcmdldCkgaXMgaW5zaWRlIGl0IC0tIFNhZmFyaSByZXBvcnRzIG51bGwgdGhlcmVcbiAgICAvLyAoaHR0cHM6Ly9idWdzLndlYmtpdC5vcmcvc2hvd19idWcuY2dpP2lkPTY2NTQ3KSwgc28gaXQgZ2V0cyBhc2tlZFxuICAgIC8vIHdoYXQgbGllcyB1bmRlciB0aGUgcG9pbnRlciBpbnN0ZWFkXG4gICAgY29uc3Qgc3RpbGxPdmVyID1cbiAgICAgIGV2dC5yZWxhdGVkVGFyZ2V0ICE9PSBudWxsIHx8ICFjbGllbnQuaXMuc2FmYXJpXG4gICAgICAgID8gZWwuY29udGFpbnMoZXZ0LnJlbGF0ZWRUYXJnZXQpXG4gICAgICAgIDogZG9jdW1lbnQuZWxlbWVudHNGcm9tUG9pbnQoZXZ0LmNsaWVudFgsIGV2dC5jbGllbnRZKS5pbmNsdWRlcyhlbClcblxuICAgIGlmICghc3RpbGxPdmVyKSB7XG4gICAgICBzZXRPdmVyKGZhbHNlLCBldnQpXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gb25Ecm9wKGV2dCkge1xuICAgIHN0b3BBbmRQcmV2ZW50KGV2dClcbiAgICBzZXRPdmVyKGZhbHNlLCBldnQpXG5cbiAgICBjb25zdCBvcHRzID0gZ2V0T3B0aW9ucygpXG4gICAgY29uc3QgeyBmaWxlcywgcmVqZWN0ZWQgfSA9IHZhbGlkYXRlRmlsZXMoZXZ0LmRhdGFUcmFuc2Zlci5maWxlcywgb3B0cylcblxuICAgIHJlamVjdGVkRHJvcFpvbmVGaWxlcy52YWx1ZSA9IHJlamVjdGVkXG5cbiAgICBpZiAocmVqZWN0ZWQubGVuZ3RoICE9PSAwKSB7XG4gICAgICBvcHRzLm9uUmVqZWN0ZWQ/LihyZWplY3RlZClcbiAgICB9XG5cbiAgICBpZiAoZmlsZXMubGVuZ3RoICE9PSAwKSB7XG4gICAgICBhY2NlcHRlZERyb3Bab25lRmlsZXMudmFsdWUgPSBmaWxlc1xuICAgIH1cblxuICAgIG9wdHMub25Ecm9wPy4oZmlsZXMsIGV2dClcbiAgfVxuXG4gIGNvbnN0IGhhbmRsZXJzID0gW29uRHJhZ2VudGVyLCBvbkRyYWdvdmVyLCBvbkRyYWdsZWF2ZSwgb25Ecm9wXVxuXG4gIGZ1bmN0aW9uIHJlbGVhc2UoKSB7XG4gICAgaWYgKGVsICE9PSBudWxsKSB7XG4gICAgICBldmVudHMuZm9yRWFjaCgobmFtZSwgaW5kZXgpID0+IHtcbiAgICAgICAgZWwucmVtb3ZlRXZlbnRMaXN0ZW5lcihuYW1lLCBoYW5kbGVyc1tpbmRleF0pXG4gICAgICB9KVxuICAgICAgZWwgPSBudWxsXG4gICAgfVxuXG4gICAgaXNPdmVyRHJvcFpvbmUudmFsdWUgPSBmYWxzZVxuICB9XG5cbiAgLy8gYSByYXcgZWZmZWN0IHdpdGggYSBzeW5jIHNjaGVkdWxlciBjb3N0cyBhIGZyYWN0aW9uIG9mIHdhdGNoKCk7XG4gIC8vIGl0IHRyYWNrcyB3aGF0ZXZlciB0aGUgb3B0aW9ucyAoYW5kIGEgdGFyZ2V0IHJlZikgcmVhZFxuICBjb25zdCBlZmZlY3QgPSBuZXcgUmVhY3RpdmVFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IG9wdHMgPSBnZXRPcHRpb25zKClcbiAgICBjb25zdCBuZXdFbCA9IGdldFRhcmdldEVsZW1lbnQob3B0cy50YXJnZXQsIHZtKVxuXG4gICAgaWYgKG9wdHMuZGlzYWJsZWQgPT09IHRydWUgfHwgbmV3RWwgPT09IG51bGwgfHwgbmV3RWwgPT09IHN0b3BwZWRFbCkge1xuICAgICAgcmVsZWFzZSgpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBzdG9wcGVkRWwgPSBudWxsXG5cbiAgICBpZiAobmV3RWwgPT09IGVsKSByZXR1cm5cblxuICAgIHJlbGVhc2UoKVxuICAgIGVsID0gbmV3RWxcblxuICAgIGV2ZW50cy5mb3JFYWNoKChuYW1lLCBpbmRleCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcihuYW1lLCBoYW5kbGVyc1tpbmRleF0pXG4gICAgfSlcbiAgfSlcblxuICBlZmZlY3Quc2NoZWR1bGVyID0gKCkgPT4ge1xuICAgIGVmZmVjdC5ydW4oKVxuICB9XG5cbiAgaWYgKHZtICE9PSBudWxsKSB7XG4gICAgLy8gZmlyc3QgcnVuIG9uY2UgdGhlIHRlbXBsYXRlIHJlZnMgYW5kIHRoZSByb290IGVsZW1lbnQgZXhpc3RcbiAgICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgZWZmZWN0LnJ1bigpXG4gICAgfSlcbiAgICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgICAgcmVsZWFzZSgpXG4gICAgICBlZmZlY3Quc3RvcCgpXG4gICAgfSlcbiAgfSBlbHNlIHtcbiAgICBlZmZlY3QucnVuKClcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaXNPdmVyRHJvcFpvbmUsXG4gICAgYWNjZXB0ZWREcm9wWm9uZUZpbGVzLFxuICAgIHJlamVjdGVkRHJvcFpvbmVGaWxlcyxcbiAgICByZXNldERyb3Bab25lLFxuXG4gICAgLy8gcmVsZWFzZXMgdGhlIGN1cnJlbnQgdGFyZ2V0OyBhbm90aGVyIHRhcmdldCByZS1hcm1zIHRoZSB6b25lXG4gICAgc3RvcERyb3Bab25lKCkge1xuICAgICAgc3RvcHBlZEVsID0gZWxcbiAgICAgIHJlbGVhc2UoKVxuICAgIH1cbiAgfVxufVxuIiwiaW1wb3J0IHsgZ2V0Q3VycmVudEluc3RhbmNlLCBoIH0gZnJvbSAndnVlJ1xuXG5pbXBvcnQgdXNlRHJvcFpvbmUgZnJvbSAnLi4vdXNlLWRyb3Atem9uZS91c2UtZHJvcC16b25lLmpzJ1xuaW1wb3J0IHsgc3RvcCB9IGZyb20gJy4uLy4uL3V0aWxzL2V2ZW50L2V2ZW50LmpzJ1xuaW1wb3J0IHsgdmFsaWRhdGVGaWxlcyB9IGZyb20gJy4vdmFsaWRhdGUtZmlsZXMuanMnXG5cbmV4cG9ydCBjb25zdCB1c2VGaWxlUHJvcHMgPSB7XG4gIG11bHRpcGxlOiBCb29sZWFuLFxuICBhY2NlcHQ6IFN0cmluZyxcbiAgY2FwdHVyZTogU3RyaW5nLFxuICBtYXhGaWxlU2l6ZTogW051bWJlciwgU3RyaW5nXSxcbiAgbWF4VG90YWxTaXplOiBbTnVtYmVyLCBTdHJpbmddLFxuICBtYXhGaWxlczogW051bWJlciwgU3RyaW5nXSxcbiAgZmlsdGVyOiBGdW5jdGlvblxufVxuXG5leHBvcnQgY29uc3QgdXNlRmlsZUVtaXRzID0gWydyZWplY3RlZCddXG5cbi8qXG4gKiBlZGl0YWJsZSAgICAgICAgLSByZWY7IHRoZSBmaWxlIGlucHV0IGNhbiBiZSBvcGVuZWRcbiAqIGRyb3BUYXJnZXQgICAgICAtIHJlZiBvZiB0aGUgZWxlbWVudCB0aGF0IGFjY2VwdHMgZHJvcHBlZCBmaWxlc1xuICogY2FuRHJvcCAgICAgICAgIC0gcmVmOyB0aGUgZHJvcCB6b25lIGlzIGFybWVkXG4gKiBnZXRGaWxlSW5wdXQgICAgLSBmbiByZXR1cm5pbmcgdGhlIG5hdGl2ZSBmaWxlIGlucHV0XG4gKiBhZGRGaWxlc1RvUXVldWUgLSBmbihldnQsIGZpbGVzKSByZWNlaXZpbmcgdGhlIHJhdyBkcm9wcGVkIGZpbGVzOyB0aGVcbiAqICAgICAgICAgICAgICAgICAgIHF1ZXVlIHJ1bnMgdGhlIHZhbGlkYXRpb24gKGFwcGVuZC1hd2FyZSwgZW1pdHMgXCJyZWplY3RlZFwiKVxuICovXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB1c2VGaWxlKHtcbiAgZWRpdGFibGUsXG4gIGRyb3BUYXJnZXQsXG4gIGNhbkRyb3AsXG4gIGdldEZpbGVJbnB1dCxcbiAgYWRkRmlsZXNUb1F1ZXVlXG59KSB7XG4gIGNvbnN0IHsgcHJvcHMsIGVtaXQsIHByb3h5IH0gPSBnZXRDdXJyZW50SW5zdGFuY2UoKVxuXG4gIGNvbnN0IHsgaXNPdmVyRHJvcFpvbmU6IGRuZCB9ID0gdXNlRHJvcFpvbmUoKCkgPT4gKHtcbiAgICB0YXJnZXQ6IGRyb3BUYXJnZXQsXG4gICAgZGlzYWJsZWQ6ICFjYW5Ecm9wLnZhbHVlLFxuICAgIG11bHRpcGxlOiB0cnVlLFxuICAgIG9uRHJvcChmaWxlcykge1xuICAgICAgaWYgKGZpbGVzLmxlbmd0aCAhPT0gMCkge1xuICAgICAgICBhZGRGaWxlc1RvUXVldWUobnVsbCwgZmlsZXMpXG4gICAgICB9XG4gICAgfVxuICB9KSlcblxuICBmdW5jdGlvbiBwaWNrRmlsZXMoZSkge1xuICAgIGlmIChlZGl0YWJsZS52YWx1ZSkge1xuICAgICAgaWYgKGUgIT09IE9iamVjdChlKSkge1xuICAgICAgICBlID0geyB0YXJnZXQ6IG51bGwgfVxuICAgICAgfVxuXG4gICAgICBpZiAoZS50YXJnZXQ/Lm1hdGNoZXMoJ2lucHV0W3R5cGU9XCJmaWxlXCJdJykgPT09IHRydWUpIHtcbiAgICAgICAgLy8gc3RvcCBwcm9wYWdhdGlvbiBpZiBpdCdzIG5vdCBhIHJlYWwgcG9pbnRlciBldmVudFxuICAgICAgICBpZiAoZS5jbGllbnRYID09PSAwICYmIGUuY2xpZW50WSA9PT0gMCkgc3RvcChlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgaW5wdXQgPSBnZXRGaWxlSW5wdXQoKVxuICAgICAgICBpZiAoaW5wdXQgIT09IGUudGFyZ2V0KSBpbnB1dD8uY2xpY2soZSlcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBhZGRGaWxlcyhmaWxlcykge1xuICAgIGlmIChlZGl0YWJsZS52YWx1ZSAmJiBmaWxlcykge1xuICAgICAgYWRkRmlsZXNUb1F1ZXVlKG51bGwsIGZpbGVzKVxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHByb2Nlc3NGaWxlcyhlLCBmaWxlc1RvUHJvY2VzcywgY3VycmVudEZpbGVMaXN0LCBhcHBlbmQpIHtcbiAgICBjb25zdCB7IGZpbGVzLCByZWplY3RlZCB9ID0gdmFsaWRhdGVGaWxlcyhcbiAgICAgIGZpbGVzVG9Qcm9jZXNzIHx8IGUudGFyZ2V0LmZpbGVzLFxuICAgICAgcHJvcHMsXG4gICAgICBjdXJyZW50RmlsZUxpc3QsXG4gICAgICBhcHBlbmRcbiAgICApXG5cbiAgICBpZiAocmVqZWN0ZWQubGVuZ3RoICE9PSAwKSB7XG4gICAgICBlbWl0KCdyZWplY3RlZCcsIHJlamVjdGVkKVxuICAgIH1cblxuICAgIGlmIChmaWxlcy5sZW5ndGggIT09IDApIHtcbiAgICAgIHJldHVybiBmaWxlc1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGdldERuZE5vZGUodHlwZSkge1xuICAgIGlmIChkbmQudmFsdWUpIHtcbiAgICAgIHJldHVybiBoKCdkaXYnLCB7IGNsYXNzOiBgcS0ke3R5cGV9X19kbmQgYWJzb2x1dGUtZnVsbGAgfSlcbiAgICB9XG4gIH1cblxuICAvLyBleHBvc2UgcHVibGljIG1ldGhvZHNcbiAgT2JqZWN0LmFzc2lnbihwcm94eSwgeyBwaWNrRmlsZXMsIGFkZEZpbGVzIH0pXG5cbiAgcmV0dXJuIHtcbiAgICBwaWNrRmlsZXMsXG4gICAgYWRkRmlsZXMsXG4gICAgZG5kLFxuICAgIHByb2Nlc3NGaWxlcyxcbiAgICBnZXREbmROb2RlXG4gIH1cbn1cbiIsImltcG9ydCB7IGNvbXB1dGVkLCBnZXRDdXJyZW50SW5zdGFuY2UsIGgsIHNoYWxsb3dSZWYgfSBmcm9tICd2dWUnXG5cbmltcG9ydCBRQ2hpcCBmcm9tICcuLi9jaGlwL1FDaGlwLmpzJ1xuXG5pbXBvcnQgdXNlRmllbGQsIHtcbiAgZmllbGRWYWx1ZUlzRmlsbGVkLFxuICB1c2VGaWVsZEVtaXRzLFxuICB1c2VGaWVsZFN0YXRlLFxuICB1c2VOb25JbnB1dEZpZWxkUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZmllbGQvdXNlLWZpZWxkLmpzJ1xuaW1wb3J0IHtcbiAgdXNlRm9ybUlucHV0TmFtZUF0dHIsXG4gIHVzZUZvcm1Qcm9wc1xufSBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtZm9ybS9wcml2YXRlLnVzZS1mb3JtLmpzJ1xuaW1wb3J0IHVzZUZpbGUsIHtcbiAgdXNlRmlsZUVtaXRzLFxuICB1c2VGaWxlUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZmlsZS91c2UtZmlsZS5qcydcbmltcG9ydCB1c2VGaWxlRm9ybURvbVByb3BzIGZyb20gJy4uLy4uL2NvbXBvc2FibGVzL3ByaXZhdGUudXNlLWZpbGUvdXNlLWZpbGUtZG9tLXByb3BzLmpzJ1xuXG5pbXBvcnQgeyBjcmVhdGVDb21wb25lbnQgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmNyZWF0ZS9jcmVhdGUuanMnXG5pbXBvcnQgeyBodW1hblN0b3JhZ2VTaXplIH0gZnJvbSAnLi4vLi4vdXRpbHMvZm9ybWF0L2Zvcm1hdC5qcydcbmltcG9ydCB7IHByZXZlbnQgfSBmcm9tICcuLi8uLi91dGlscy9ldmVudC9ldmVudC5qcydcbmltcG9ydCB7IGluamVjdFByb3AgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLmluamVjdC1vYmotcHJvcC9pbmplY3Qtb2JqLXByb3AuanMnXG5cbmZ1bmN0aW9uIG9uS2V5ZG93bihlKSB7XG4gIC8vIHByZXZlbnQgZm9ybSBzdWJtaXQgaWYgRU5URVIgaXMgcHJlc3NlZFxuICBpZiAoZS5rZXlDb2RlID09PSAxMykgcHJldmVudChlKVxufVxuXG5leHBvcnQgZGVmYXVsdCAvKiNfX1BVUkVfXyovIGNyZWF0ZUNvbXBvbmVudCh7XG4gIG5hbWU6ICdRRmlsZScsXG5cbiAgaW5oZXJpdEF0dHJzOiBmYWxzZSxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZU5vbklucHV0RmllbGRQcm9wcyxcbiAgICAuLi51c2VGb3JtUHJvcHMsXG4gICAgLi4udXNlRmlsZVByb3BzLFxuXG4gICAgLyogU1NSL1NTRyBkb2VzIG5vdCBrbm93IGFib3V0IEZpbGUgJiBGaWxlTGlzdCAqL1xuICAgIG1vZGVsVmFsdWU6IF9fUVVBU0FSX1NTUl9TRVJWRVJfXyA/IHt9IDogW0ZpbGUsIEZpbGVMaXN0LCBBcnJheV0sXG5cbiAgICBhcHBlbmQ6IEJvb2xlYW4sXG4gICAgdXNlQ2hpcHM6IEJvb2xlYW4sXG4gICAgZGlzcGxheVZhbHVlOiBbU3RyaW5nLCBOdW1iZXJdLFxuXG4gICAgdGFiaW5kZXg6IHtcbiAgICAgIHR5cGU6IFtTdHJpbmcsIE51bWJlcl0sXG4gICAgICBkZWZhdWx0OiAwXG4gICAgfSxcblxuICAgIGNvdW50ZXJMYWJlbDogRnVuY3Rpb24sXG5cbiAgICBpbnB1dENsYXNzOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XSxcbiAgICBpbnB1dFN0eWxlOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XVxuICB9LFxuXG4gIGVtaXRzOiBbLi4udXNlRmllbGRFbWl0cywgLi4udXNlRmlsZUVtaXRzXSxcblxuICBzZXR1cChwcm9wcywgeyBzbG90cywgZW1pdCwgYXR0cnMgfSkge1xuICAgIGNvbnN0IHsgcHJveHkgfSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG5cbiAgICBjb25zdCBzdGF0ZSA9IHVzZUZpZWxkU3RhdGUoKVxuXG4gICAgY29uc3QgaW5wdXRSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgbmFtZVByb3AgPSB1c2VGb3JtSW5wdXROYW1lQXR0cihwcm9wcylcblxuICAgIGNvbnN0IHsgcGlja0ZpbGVzLCBkbmQsIHByb2Nlc3NGaWxlcywgZ2V0RG5kTm9kZSB9ID0gdXNlRmlsZSh7XG4gICAgICBlZGl0YWJsZTogc3RhdGUuZWRpdGFibGUsXG4gICAgICBkcm9wVGFyZ2V0OiBzdGF0ZS5jb250cm9sUmVmLFxuICAgICAgY2FuRHJvcDogc3RhdGUuZWRpdGFibGUsXG4gICAgICBnZXRGaWxlSW5wdXQsXG4gICAgICBhZGRGaWxlc1RvUXVldWVcbiAgICB9KVxuXG4gICAgY29uc3QgZm9ybURvbVByb3BzID0gdXNlRmlsZUZvcm1Eb21Qcm9wcyhwcm9wcylcblxuICAgIGNvbnN0IGlubmVyVmFsdWUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgT2JqZWN0KHByb3BzLm1vZGVsVmFsdWUpID09PSBwcm9wcy5tb2RlbFZhbHVlXG4gICAgICAgID8gJ2xlbmd0aCcgaW4gcHJvcHMubW9kZWxWYWx1ZVxuICAgICAgICAgID8gWy4uLnByb3BzLm1vZGVsVmFsdWVdXG4gICAgICAgICAgOiBbcHJvcHMubW9kZWxWYWx1ZV1cbiAgICAgICAgOiBbXVxuICAgIClcblxuICAgIGNvbnN0IGhhc1ZhbHVlID0gY29tcHV0ZWQoKCkgPT4gZmllbGRWYWx1ZUlzRmlsbGVkKGlubmVyVmFsdWUudmFsdWUpKVxuXG4gICAgY29uc3Qgc2VsZWN0ZWRTdHJpbmcgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgaW5uZXJWYWx1ZS52YWx1ZS5tYXAoZmlsZSA9PiBmaWxlLm5hbWUpLmpvaW4oJywgJylcbiAgICApXG5cbiAgICBjb25zdCB0b3RhbFNpemUgPSBjb21wdXRlZCgoKSA9PlxuICAgICAgaHVtYW5TdG9yYWdlU2l6ZShcbiAgICAgICAgaW5uZXJWYWx1ZS52YWx1ZS5yZWR1Y2UoKGFjYywgZmlsZSkgPT4gYWNjICsgZmlsZS5zaXplLCAwKVxuICAgICAgKVxuICAgIClcblxuICAgIGNvbnN0IGNvdW50ZXJQcm9wcyA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICB0b3RhbFNpemU6IHRvdGFsU2l6ZS52YWx1ZSxcbiAgICAgIGZpbGVzTnVtYmVyOiBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCxcbiAgICAgIG1heEZpbGVzOiBwcm9wcy5tYXhGaWxlc1xuICAgIH0pKVxuXG4gICAgY29uc3QgaW5wdXRBdHRycyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGFjYyA9IHtcbiAgICAgICAgdGFiaW5kZXg6IC0xLFxuICAgICAgICB0eXBlOiAnZmlsZScsXG4gICAgICAgIHRpdGxlOiAnJywgLy8gdHJ5IHRvIHJlbW92ZSBkZWZhdWx0IHRvb2x0aXAsXG4gICAgICAgIGFjY2VwdDogcHJvcHMuYWNjZXB0LFxuICAgICAgICBjYXB0dXJlOiBwcm9wcy5jYXB0dXJlLFxuICAgICAgICBuYW1lOiBuYW1lUHJvcCgpLFxuICAgICAgICAuLi5hdHRycyxcbiAgICAgICAgaWQ6IHN0YXRlLnRhcmdldFVpZC52YWx1ZSxcbiAgICAgICAgZGlzYWJsZWQ6ICFzdGF0ZS5lZGl0YWJsZS52YWx1ZVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGNvbnN0IGZpZWxkQ2xhc3MgPSBjb21wdXRlZChcbiAgICAgICgpID0+ICdxLWZpbGUgcS1maWVsZC0tYXV0by1oZWlnaHQnICsgKGRuZC52YWx1ZSA/ICcgcS1maWxlLS1kbmQnIDogJycpXG4gICAgKVxuXG4gICAgY29uc3QgaXNBcHBlbmRpbmcgPSBjb21wdXRlZCgoKSA9PiBwcm9wcy5tdWx0aXBsZSAmJiBwcm9wcy5hcHBlbmQpXG5cbiAgICBmdW5jdGlvbiByZW1vdmVBdEluZGV4KGluZGV4KSB7XG4gICAgICBjb25zdCBmaWxlcyA9IFsuLi5pbm5lclZhbHVlLnZhbHVlXVxuICAgICAgZmlsZXMuc3BsaWNlKGluZGV4LCAxKVxuICAgICAgZW1pdFZhbHVlKGZpbGVzKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHJlbW92ZUZpbGUoZmlsZSkge1xuICAgICAgY29uc3QgaW5kZXggPSBpbm5lclZhbHVlLnZhbHVlLmluZGV4T2YoZmlsZSlcbiAgICAgIGlmIChpbmRleCAhPT0gLTEpIHtcbiAgICAgICAgcmVtb3ZlQXRJbmRleChpbmRleClcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBlbWl0VmFsdWUoZmlsZXMpIHtcbiAgICAgIGVtaXQoJ3VwZGF0ZTptb2RlbFZhbHVlJywgcHJvcHMubXVsdGlwbGUgPyBmaWxlcyA6IGZpbGVzWzBdKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIG9uS2V5dXAoZSkge1xuICAgICAgLy8gb25seSBvbiBFTlRFUiBhbmQgU1BBQ0UgdG8gbWF0Y2ggbmF0aXZlIGlucHV0IGZpZWxkXG4gICAgICBpZiAoZS5rZXlDb2RlID09PSAxMyB8fCBlLmtleUNvZGUgPT09IDMyKSB7XG4gICAgICAgIHBpY2tGaWxlcyhlKVxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldEZpbGVJbnB1dCgpIHtcbiAgICAgIHJldHVybiBpbnB1dFJlZi52YWx1ZVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGFkZEZpbGVzVG9RdWV1ZShlLCBmaWxlTGlzdCkge1xuICAgICAgY29uc3QgZmlsZXMgPSBwcm9jZXNzRmlsZXMoXG4gICAgICAgIGUsXG4gICAgICAgIGZpbGVMaXN0LFxuICAgICAgICBpbm5lclZhbHVlLnZhbHVlLFxuICAgICAgICBpc0FwcGVuZGluZy52YWx1ZVxuICAgICAgKVxuICAgICAgY29uc3QgZmlsZUlucHV0ID0gZ2V0RmlsZUlucHV0KClcblxuICAgICAgaWYgKGZpbGVJbnB1dCAhPT0gdm9pZCAwICYmIGZpbGVJbnB1dCAhPT0gbnVsbCkge1xuICAgICAgICBmaWxlSW5wdXQudmFsdWUgPSAnJ1xuICAgICAgfVxuXG4gICAgICAvLyBpZiBub3RoaW5nIHRvIGRvLi4uXG4gICAgICBpZiAoZmlsZXMgPT09IHZvaWQgMCkgcmV0dXJuXG5cbiAgICAgIC8vIHByb3RlY3QgYWdhaW5zdCBpbnB1dCBAY2hhbmdlIGJlaW5nIGNhbGxlZCBpbiBhIGxvb3BcbiAgICAgIC8vIGxpa2UgaXQgaGFwcGVucyBvbiBTYWZhcmksIHNvIGRvbid0IGVtaXQgc2FtZSB0aGluZzpcbiAgICAgIGlmIChcbiAgICAgICAgcHJvcHMubXVsdGlwbGVcbiAgICAgICAgICA/IHByb3BzLm1vZGVsVmFsdWUgJiYgZmlsZXMuZXZlcnkoZiA9PiBpbm5lclZhbHVlLnZhbHVlLmluY2x1ZGVzKGYpKVxuICAgICAgICAgIDogcHJvcHMubW9kZWxWYWx1ZSA9PT0gZmlsZXNbMF1cbiAgICAgICkge1xuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgZW1pdFZhbHVlKGlzQXBwZW5kaW5nLnZhbHVlID8gWy4uLmlubmVyVmFsdWUudmFsdWUsIC4uLmZpbGVzXSA6IGZpbGVzKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldEZpbGxlcigpIHtcbiAgICAgIHJldHVybiBbXG4gICAgICAgIGgoJ2lucHV0Jywge1xuICAgICAgICAgIGNsYXNzOiBbcHJvcHMuaW5wdXRDbGFzcywgJ3EtZmlsZV9fZmlsbGVyJ10sXG4gICAgICAgICAgc3R5bGU6IHByb3BzLmlucHV0U3R5bGVcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRTZWxlY3Rpb24oKSB7XG4gICAgICBpZiAoc2xvdHMuZmlsZSAhPT0gdm9pZCAwKSB7XG4gICAgICAgIHJldHVybiBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gZ2V0RmlsbGVyKClcbiAgICAgICAgICA6IGlubmVyVmFsdWUudmFsdWUubWFwKChmaWxlLCBpbmRleCkgPT5cbiAgICAgICAgICAgICAgc2xvdHMuZmlsZSh7IGluZGV4LCBmaWxlLCByZWY6IHByb3h5IH0pXG4gICAgICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGlmIChzbG90cy5zZWxlY3RlZCAhPT0gdm9pZCAwKSB7XG4gICAgICAgIHJldHVybiBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gZ2V0RmlsbGVyKClcbiAgICAgICAgICA6IHNsb3RzLnNlbGVjdGVkKHsgZmlsZXM6IGlubmVyVmFsdWUudmFsdWUsIHJlZjogcHJveHkgfSlcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLnVzZUNoaXBzKSB7XG4gICAgICAgIHJldHVybiBpbm5lclZhbHVlLnZhbHVlLmxlbmd0aCA9PT0gMFxuICAgICAgICAgID8gZ2V0RmlsbGVyKClcbiAgICAgICAgICA6IGlubmVyVmFsdWUudmFsdWUubWFwKChmaWxlLCBpKSA9PlxuICAgICAgICAgICAgICBoKFxuICAgICAgICAgICAgICAgIFFDaGlwLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIGtleTogJ2ZpbGUtJyArIGksXG4gICAgICAgICAgICAgICAgICByZW1vdmFibGU6IHN0YXRlLmVkaXRhYmxlLnZhbHVlLFxuICAgICAgICAgICAgICAgICAgZGVuc2U6IHRydWUsXG4gICAgICAgICAgICAgICAgICB0ZXh0Q29sb3I6IHByb3BzLmNvbG9yLFxuICAgICAgICAgICAgICAgICAgdGFiaW5kZXg6IHByb3BzLnRhYmluZGV4LFxuICAgICAgICAgICAgICAgICAgb25SZW1vdmU6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmVtb3ZlQXRJbmRleChpKVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgKCkgPT5cbiAgICAgICAgICAgICAgICAgIGgoJ3NwYW4nLCB7XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzOiAnZWxsaXBzaXMnLFxuICAgICAgICAgICAgICAgICAgICB0ZXh0Q29udGVudDogZmlsZS5uYW1lXG4gICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICApXG4gICAgICAgICAgICApXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHRleHRDb250ZW50ID1cbiAgICAgICAgcHJvcHMuZGlzcGxheVZhbHVlICE9PSB2b2lkIDBcbiAgICAgICAgICA/IHByb3BzLmRpc3BsYXlWYWx1ZVxuICAgICAgICAgIDogc2VsZWN0ZWRTdHJpbmcudmFsdWVcblxuICAgICAgcmV0dXJuIHRleHRDb250ZW50Lmxlbmd0aCAhPT0gMFxuICAgICAgICA/IFtcbiAgICAgICAgICAgIGgoJ2RpdicsIHtcbiAgICAgICAgICAgICAgY2xhc3M6IHByb3BzLmlucHV0Q2xhc3MsXG4gICAgICAgICAgICAgIHN0eWxlOiBwcm9wcy5pbnB1dFN0eWxlLFxuICAgICAgICAgICAgICB0ZXh0Q29udGVudFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICBdXG4gICAgICAgIDogZ2V0RmlsbGVyKClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRJbnB1dCgpIHtcbiAgICAgIGNvbnN0IGNvbnRyb2xBdHRycyA9IGlucHV0QXR0cnMudmFsdWVcbiAgICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICAgIHJlZjogaW5wdXRSZWYsXG4gICAgICAgIC4uLmNvbnRyb2xBdHRycyxcbiAgICAgICAgLy8gcmVuZGVyLXBhdGggbWVyZ2U6IGdldEVycm9yQXJpYUF0dHJzKCkgcmVhZHMgc2xvdCBwcmVzZW5jZSxcbiAgICAgICAgLy8gd2hpY2ggaXMgbm90IHJlYWN0aXZlLCBzbyBhIGNvbXB1dGVkIG11c3Qgbm90IGNhY2hlIGl0XG4gICAgICAgIC4uLnN0YXRlLmdldEVycm9yQXJpYUF0dHJzKGNvbnRyb2xBdHRycyksXG4gICAgICAgIC4uLmZvcm1Eb21Qcm9wcy52YWx1ZSxcbiAgICAgICAgY2xhc3M6ICdxLWZpZWxkX19pbnB1dCBmaXQgYWJzb2x1dGUtZnVsbCBjdXJzb3ItcG9pbnRlcicsXG4gICAgICAgIG9uQ2hhbmdlOiBhZGRGaWxlc1RvUXVldWVcbiAgICAgIH1cblxuICAgICAgaWYgKHByb3BzLm11bHRpcGxlKSBkYXRhLm11bHRpcGxlID0gdHJ1ZVxuXG4gICAgICByZXR1cm4gaCgnaW5wdXQnLCBkYXRhKVxuICAgIH1cblxuICAgIE9iamVjdC5hc3NpZ24oc3RhdGUsIHtcbiAgICAgIGZpZWxkQ2xhc3MsXG4gICAgICBlbWl0VmFsdWUsXG4gICAgICBoYXNWYWx1ZSxcbiAgICAgIGlucHV0UmVmLFxuICAgICAgaW5uZXJWYWx1ZSxcblxuICAgICAgZmxvYXRpbmdMYWJlbDogY29tcHV0ZWQoXG4gICAgICAgICgpID0+IGhhc1ZhbHVlLnZhbHVlIHx8IGZpZWxkVmFsdWVJc0ZpbGxlZChwcm9wcy5kaXNwbGF5VmFsdWUpXG4gICAgICApLFxuXG4gICAgICBjb21wdXRlZENvdW50ZXI6IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgICAgaWYgKHByb3BzLmNvdW50ZXJMYWJlbCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgcmV0dXJuIHByb3BzLmNvdW50ZXJMYWJlbChjb3VudGVyUHJvcHMudmFsdWUpXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBtYXggPSBwcm9wcy5tYXhGaWxlc1xuICAgICAgICByZXR1cm4gYCR7aW5uZXJWYWx1ZS52YWx1ZS5sZW5ndGh9JHttYXggIT09IHZvaWQgMCA/ICcgLyAnICsgbWF4IDogJyd9ICgke3RvdGFsU2l6ZS52YWx1ZX0pYFxuICAgICAgfSksXG5cbiAgICAgIGdldENvbnRyb2xDaGlsZDogKCkgPT4gZ2V0RG5kTm9kZSgnZmlsZScpLFxuICAgICAgZ2V0Q29udHJvbDogKCkgPT4ge1xuICAgICAgICBjb25zdCBkYXRhID0ge1xuICAgICAgICAgIHJlZjogc3RhdGUudGFyZ2V0UmVmLFxuICAgICAgICAgIGNsYXNzOiAncS1maWVsZF9fbmF0aXZlIHJvdyBpdGVtcy1jZW50ZXIgY3Vyc29yLXBvaW50ZXInLFxuICAgICAgICAgIHRhYmluZGV4OiBwcm9wcy50YWJpbmRleFxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0YXRlLmVkaXRhYmxlLnZhbHVlKSB7XG4gICAgICAgICAgT2JqZWN0LmFzc2lnbihkYXRhLCB7IG9uS2V5ZG93biwgb25LZXl1cCB9KVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gb3hsaW50LWRpc2FibGUtbmV4dC1saW5lIHVuaWNvcm4vcHJlZmVyLXNwcmVhZFxuICAgICAgICByZXR1cm4gaCgnZGl2JywgZGF0YSwgW2dldElucHV0KCldLmNvbmNhdChnZXRTZWxlY3Rpb24oKSkpXG4gICAgICB9XG4gICAgfSlcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24ocHJveHksIHtcbiAgICAgIHJlbW92ZUF0SW5kZXgsXG4gICAgICByZW1vdmVGaWxlLFxuICAgICAgZ2V0TmF0aXZlRWxlbWVudDogKCkgPT4gaW5wdXRSZWYudmFsdWUgLy8gZGVwcmVjYXRlZFxuICAgIH0pXG5cbiAgICBpbmplY3RQcm9wKHByb3h5LCAnbmF0aXZlRWwnLCAoKSA9PiBpbnB1dFJlZi52YWx1ZSlcblxuICAgIHJldHVybiB1c2VGaWVsZChzdGF0ZSlcbiAgfVxufSlcbiIsImltcG9ydCB7IG9uQmVmb3JlVW5tb3VudCB9IGZyb20gJ3Z1ZSdcblxuY29uc3Qgbm9vcCA9ICgpID0+IHt9XG5cbmNvbnN0IGVhc2luZyA9ICdjdWJpYy1iZXppZXIoLjI1LCAuOCwgLjUwLCAxKSdcbmNvbnN0IGNvbnRlbnRIZWlnaHQgPSAnY2FsYy1zaXplKGF1dG8sIHNpemUpJ1xuY29uc3Qgc2hvd0tleWZyYW1lcyA9IFt7IGhlaWdodDogJzBweCcgfSwgeyBoZWlnaHQ6IGNvbnRlbnRIZWlnaHQgfV1cbmNvbnN0IGhpZGVLZXlmcmFtZXMgPSBbeyBoZWlnaHQ6IGNvbnRlbnRIZWlnaHQgfSwgeyBoZWlnaHQ6ICcwcHgnIH1dXG5cbi8qKlxuICogRW5naW5lcyB0aGF0IHNpemUgYSBgY2FsYy1zaXplKGF1dG8sIHNpemUpYCBrZXlmcmFtZSBhdCBsYXlvdXRcbiAqIChDaHJvbWl1bSkgc2xpZGUgYmV0d2VlbiAwIGFuZCB0aGUgY29udGVudCBoZWlnaHQgb24gYSBXZWIgQW5pbWF0aW9uXG4gKiB3aXRob3V0IGFueSBKUyBtZWFzdXJlbWVudDogbm8gZm9yY2VkIGxheW91dCBvbiBzaG93IG9yIGhpZGUsIHRoZVxuICogY29udGVudCBoZWlnaHQgaXMgdHJhY2tlZCBsaXZlIHdoaWxlIHNsaWRpbmcsIGFuZCBhIG1pZC1zbGlkZVxuICogcmV2ZXJzYWwgaXMgdGhlIHNhbWUgYW5pbWF0aW9uIHBsYXllZCBiYWNrd2FyZHMuIEV2ZXJ5IG90aGVyIGVuZ2luZVxuICogZHJvcHMgdGhlIGtleWZyYW1lIGFzIGludmFsaWQgYW5kIHRha2VzIHRoZSBtZWFzdXJpbmcgdHJhbnNpdGlvblxuICogcGF0aCBpbnN0ZWFkLiBSZXNvbHZlZCBvbmNlIGF0IGltcG9ydCAodGhlIHR5cGVvZiBndWFyZCBjb3ZlcnNcbiAqIERPTS1sZXNzIGltcG9ydHMpOyB0aGUgdGVzdHMgcGljayBhbiBlbmdpbmUgdGhyb3VnaCB0aGUgZXhwb3J0ZWRcbiAqIGNyZWF0b3JzLlxuICovXG5leHBvcnQgY29uc3QgY3NzQXV0b0hlaWdodFN1cHBvcnQgPVxuICBfX1FVQVNBUl9TU1JfU0VSVkVSX18gfHxcbiAgKHR5cGVvZiBDU1MgIT09ICd1bmRlZmluZWQnICYmIENTUy5zdXBwb3J0cygnaGVpZ2h0JywgY29udGVudEhlaWdodCkpXG5cbi8qKlxuICogVGhlIGVudGVyL2xlYXZlIGhvb2tzIG9mIGEgaGVpZ2h0IHNsaWRlLCBzaGFwZWQgZm9yIGEgVnVlIFRyYW5zaXRpb25cbiAqIHJlbmRlcmVkIHdpdGggYGNzczogZmFsc2VgIChlbGVtZW50LCBkb25lKSBidXQgdXNhYmxlIG9uIGFueSBlbGVtZW50XG4gKiBhIGNvbXBvbmVudCBvd25zIHRoZSB2aXNpYmlsaXR5IG9mOiBgZG9uZWAgaXMgb3B0aW9uYWwsIGFuZCBhIHNsaWRlXG4gKiB0aGF0IGlzIGludGVycnVwdGVkIG9uIHRoZSBzYW1lIGVsZW1lbnQgaXMgcmV2ZXJzZWQgd2l0aG91dCBzZXR0bGluZ1xuICogaXRzIGBkb25lYCAoYSBUcmFuc2l0aW9uIGhhcyBhbHJlYWR5IGNhbmNlbGxlZCBpdCBieSB0aGVuOyBhIGRpcmVjdFxuICogY2FsbGVyJ3Mgd291bGQgaGlkZSB0aGUgY29udGVudCB0aGF0IGlzIHJlb3BlbmluZykuXG4gKlxuICogUVNsaWRlVHJhbnNpdGlvbiB3cmFwcyB0aGVtIGFzIGEgY29tcG9uZW50OyBRU3RlcCBmZWVkcyB0aGVtIGludG8gaXRzXG4gKiBvd24gVHJhbnNpdGlvbiBzbyB0aGUgdmVydGljYWwgYW5kIGhvcml6b250YWwgb3JpZW50YXRpb25zIHNoYXJlIG9uZVxuICogVHJhbnNpdGlvbiB2bm9kZTsgUUV4cGFuc2lvbkl0ZW0gYW5kIFFUcmVlIGNhbGwgdGhlbSBvbiB0aGVpciBjb250ZW50XG4gKiBlbGVtZW50IGRpcmVjdGx5IGFuZCBiaW5kIGBkaXNwbGF5OiBub25lYCB0byB0aGUgc2V0dGxlZCBzdGF0ZS5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgY3NzQXV0b0hlaWdodFN1cHBvcnQgPyBjcmVhdGVOYXRpdmVTbGlkZSA6IGNyZWF0ZU1lYXN1cmVkU2xpZGVcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZU5hdGl2ZVNsaWRlKGdldER1cmF0aW9uLCBlbWl0ID0gbm9vcCkge1xuICBsZXQgYW5pbWF0aW9uID0gbnVsbCxcbiAgICBkb25lRm4sXG4gICAgbGFzdEV2ZW50XG4gIGxldCB0aW1lckZhbGxiYWNrID0gbnVsbFxuXG4gIGZ1bmN0aW9uIGNsZWFudXAoKSB7XG4gICAgaWYgKHRpbWVyRmFsbGJhY2sgIT09IG51bGwpIHtcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lckZhbGxiYWNrKVxuICAgICAgdGltZXJGYWxsYmFjayA9IG51bGxcbiAgICB9XG5cbiAgICAvLyBhIGNhbmNlbGxlZCBhbmltYXRpb24gZmlyZXMgbm8gZmluaXNoIGV2ZW50OyBjYW5jZWxsaW5nIGFsc29cbiAgICAvLyByZWxlYXNlcyB0aGUgZm9yd2FyZHMgZmlsbCBzbyB0aGUgZWxlbWVudCBzaXplcyBpdHNlbGYgYWdhaW5cbiAgICBhbmltYXRpb24/LmNhbmNlbCgpXG4gICAgYW5pbWF0aW9uID0gbnVsbFxuICB9XG5cbiAgZnVuY3Rpb24gc2V0dGxlKCkge1xuICAgIGNsZWFudXAoKVxuICAgIGRvbmVGbj8uKClcbiAgICBkb25lRm4gPSBudWxsXG4gIH1cblxuICBmdW5jdGlvbiBlbmQoZWwsIGV2ZW50KSB7XG4gICAgZWwuc3R5bGUub3ZlcmZsb3dZID0gbnVsbFxuICAgIHNldHRsZSgpXG4gICAgaWYgKGV2ZW50ICE9PSBsYXN0RXZlbnQpIGVtaXQoZXZlbnQpXG4gIH1cblxuICBmdW5jdGlvbiBzbGlkZShlbCwgZG9uZSwgZXZlbnQsIGtleWZyYW1lcykge1xuICAgIGNvbnN0IGR1cmF0aW9uID0gZ2V0RHVyYXRpb24oKVxuXG4gICAgLy8gYW4gaW50ZXJydXB0ZWQgc2xpZGUgb2YgdGhlIHNhbWUgZWxlbWVudCAodi1zaG93LCBkaXJlY3QgY2FsbGVycylcbiAgICAvLyBpcyByZXZlcnNlZCBpbiBwbGFjZTsgdGhlIHNsaWRlIG9mIGEgcmUtY3JlYXRlZCBlbGVtZW50ICh2LWlmKVxuICAgIC8vIHNldHRsZXMgYW5kIHRoZSBuZXcgZWxlbWVudCBzdGFydHMgaXRzIG93blxuICAgIGNvbnN0IHJldmVyc2libGUgPSBhbmltYXRpb24gIT09IG51bGwgJiYgYW5pbWF0aW9uLmVmZmVjdC50YXJnZXQgPT09IGVsXG5cbiAgICBpZiAoYW5pbWF0aW9uICE9PSBudWxsKSB7XG4gICAgICBpZiAoIXJldmVyc2libGUpIGRvbmVGbj8uKClcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lckZhbGxiYWNrKVxuICAgIH0gZWxzZSB7XG4gICAgICBsYXN0RXZlbnQgPSBldmVudCA9PT0gJ3Nob3cnID8gJ2hpZGUnIDogJ3Nob3cnXG4gICAgfVxuXG4gICAgZG9uZUZuID0gZG9uZVxuXG4gICAgLy8gbm90aGluZyB0byBhbmltYXRlOiBzZXR0bGUgaW1tZWRpYXRlbHksIHdpdGggbm8gdGltZXJzXG4gICAgaWYgKGR1cmF0aW9uIDw9IDApIHtcbiAgICAgIGVuZChlbCwgZXZlbnQpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAocmV2ZXJzaWJsZSkge1xuICAgICAgYW5pbWF0aW9uLnJldmVyc2UoKVxuICAgIH0gZWxzZSB7XG4gICAgICBhbmltYXRpb24/LmNhbmNlbCgpXG4gICAgICBlbC5zdHlsZS5vdmVyZmxvd1kgPSAnaGlkZGVuJ1xuICAgICAgYW5pbWF0aW9uID0gZWwuYW5pbWF0ZShrZXlmcmFtZXMsIHtcbiAgICAgICAgZHVyYXRpb24sXG4gICAgICAgIGVhc2luZyxcbiAgICAgICAgZmlsbDogJ2ZvcndhcmRzJ1xuICAgICAgfSlcbiAgICB9XG5cbiAgICBhbmltYXRpb24ub25maW5pc2ggPSAoKSA9PiB7XG4gICAgICBlbmQoZWwsIGV2ZW50KVxuICAgIH1cbiAgICB0aW1lckZhbGxiYWNrID0gc2V0VGltZW91dChhbmltYXRpb24ub25maW5pc2gsIGR1cmF0aW9uICogMS4xKVxuICB9XG5cbiAgZnVuY3Rpb24gb25FbnRlcihlbCwgZG9uZSkge1xuICAgIHNsaWRlKGVsLCBkb25lLCAnc2hvdycsIHNob3dLZXlmcmFtZXMpXG4gIH1cblxuICBmdW5jdGlvbiBvbkxlYXZlKGVsLCBkb25lKSB7XG4gICAgc2xpZGUoZWwsIGRvbmUsICdoaWRlJywgaGlkZUtleWZyYW1lcylcbiAgfVxuXG4gIG9uQmVmb3JlVW5tb3VudCgoKSA9PiB7XG4gICAgaWYgKGFuaW1hdGlvbiAhPT0gbnVsbCkgc2V0dGxlKClcbiAgfSlcblxuICByZXR1cm4geyBvbkVudGVyLCBvbkxlYXZlIH1cbn1cblxuLyoqXG4gKiBUaGUgbWVhc3VyaW5nIGZhbGxiYWNrOiB0aGUgY29udGVudCBoZWlnaHQgaXMgcmVhZCAoZm9yY2luZyBhXG4gKiBsYXlvdXQpIGFuZCB3cml0dGVuIGFzIHRoZSBpbmxpbmUgdGFyZ2V0IG9mIGEgQ1NTIHRyYW5zaXRpb24uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVNZWFzdXJlZFNsaWRlKGdldER1cmF0aW9uLCBlbWl0ID0gbm9vcCkge1xuICBsZXQgYW5pbWF0aW5nID0gZmFsc2UsXG4gICAgZG9uZUZuLFxuICAgIGVsZW1lbnRcbiAgbGV0IHRpbWVyRmFsbGJhY2sgPSBudWxsLFxuICAgIGFuaW1MaXN0ZW5lcixcbiAgICBsYXN0RXZlbnRcblxuICBmdW5jdGlvbiBjbGVhbnVwKCkge1xuICAgIGFuaW1hdGluZyA9IGZhbHNlXG5cbiAgICBpZiAodGltZXJGYWxsYmFjayAhPT0gbnVsbCkge1xuICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyRmFsbGJhY2spXG4gICAgICB0aW1lckZhbGxiYWNrID0gbnVsbFxuICAgIH1cblxuICAgIGVsZW1lbnQ/LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBhbmltTGlzdGVuZXIpXG4gICAgYW5pbUxpc3RlbmVyID0gbnVsbFxuICB9XG5cbiAgZnVuY3Rpb24gc2V0dGxlKCkge1xuICAgIGNsZWFudXAoKVxuICAgIGRvbmVGbj8uKClcbiAgICBkb25lRm4gPSBudWxsXG4gIH1cblxuICAvLyB0aGUgc2xpZGUgb2YgYW5vdGhlciBlbGVtZW50IHNldHRsZXMgd2hlbiB0aGlzIG9uZSBzdGFydHM7IG9uZVxuICAvLyBvZiB0aGUgc2FtZSBlbGVtZW50IGlzIHJldGFyZ2V0ZWQgYmVsb3csIGl0cyBkb25lIGxlZnQgYWxvbmVcbiAgZnVuY3Rpb24gaW50ZXJydXB0KGVsKSB7XG4gICAgaWYgKGVsZW1lbnQgIT09IGVsKSBkb25lRm4/LigpXG4gICAgZG9uZUZuID0gbnVsbFxuICAgIGNsZWFudXAoKVxuICB9XG5cbiAgZnVuY3Rpb24gYmVnaW4oZWwsIGhlaWdodCwgZG9uZSkge1xuICAgIC8vIGhlcmUgb3ZlcmZsb3dZIGlzICdoaWRkZW4nXG4gICAgaWYgKGhlaWdodCAhPT0gdm9pZCAwKSB7XG4gICAgICBlbC5zdHlsZS5oZWlnaHQgPSBgJHtoZWlnaHR9cHhgXG4gICAgfVxuICAgIGVsLnN0eWxlLnRyYW5zaXRpb24gPSBgaGVpZ2h0ICR7Z2V0RHVyYXRpb24oKX1tcyAke2Vhc2luZ31gXG5cbiAgICBhbmltYXRpbmcgPSB0cnVlXG4gICAgZG9uZUZuID0gZG9uZVxuXG4gICAgLy8gdGhlIHJlYWQgZm9yY2VzIGEgc3R5bGUgZmx1c2gsIHNvIHRoZSBoZWlnaHQgdGFyZ2V0IGFwcGxpZWQgcmlnaHRcbiAgICAvLyBhZnRlciB0cmFuc2l0aW9ucyBmcm9tIHRoZSBzdGFydGluZyBoZWlnaHQgaW5zdGVhZCBvZiBzbmFwcGluZztcbiAgICAvLyBpdCBhbHNvIGhhcHBlbnMgdG8gYmUgdGhlIGNvbnRlbnQgaGVpZ2h0ICh0aGUgXCJzaG93XCIgdGFyZ2V0KVxuICAgIHJldHVybiBlbC5zY3JvbGxIZWlnaHRcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuZChlbCwgZXZlbnQpIHtcbiAgICBlbC5zdHlsZS5vdmVyZmxvd1kgPSBudWxsXG4gICAgZWwuc3R5bGUuaGVpZ2h0ID0gbnVsbFxuICAgIGVsLnN0eWxlLnRyYW5zaXRpb24gPSBudWxsXG4gICAgc2V0dGxlKClcbiAgICBpZiAoZXZlbnQgIT09IGxhc3RFdmVudCkgZW1pdChldmVudClcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uRW50ZXIoZWwsIGRvbmUpIHtcbiAgICBsZXQgcG9zID0gMFxuXG4gICAgY29uc3Qgd2FzQW5pbWF0aW5nID0gYW5pbWF0aW5nXG4gICAgY29uc3QgZHVyYXRpb24gPSBnZXREdXJhdGlvbigpXG5cbiAgICBpZiAod2FzQW5pbWF0aW5nKSB7XG4gICAgICBpbnRlcnJ1cHQoZWwpXG4gICAgfSBlbHNlIHtcbiAgICAgIGxhc3RFdmVudCA9ICdoaWRlJ1xuICAgIH1cblxuICAgIGVsZW1lbnQgPSBlbFxuXG4gICAgLy8gbm90aGluZyB0byBhbmltYXRlOiBzZXR0bGUgaW1tZWRpYXRlbHksIHdpdGggbm8gbGF5b3V0IHJlYWRcbiAgICAvLyBhbmQgbm8gdGltZXJzXG4gICAgaWYgKGR1cmF0aW9uIDw9IDApIHtcbiAgICAgIGRvbmVGbiA9IGRvbmVcbiAgICAgIGVuZChlbCwgJ3Nob3cnKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKHdhc0FuaW1hdGluZykge1xuICAgICAgcG9zID0gZWwub2Zmc2V0SGVpZ2h0ID09PSBlbC5zY3JvbGxIZWlnaHQgPyAwIDogdm9pZCAwXG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIGlmIGFuaW1hdGluZywgb3ZlcmZsb3dZIGlzIGFscmVhZHkgJ2hpZGRlbidcbiAgICAgIGVsLnN0eWxlLm92ZXJmbG93WSA9ICdoaWRkZW4nXG4gICAgfVxuXG4gICAgY29uc3QgdGFyZ2V0ID0gYmVnaW4oZWwsIHBvcywgZG9uZSlcblxuICAgIGVsLnN0eWxlLmhlaWdodCA9IGAke3RhcmdldH1weGBcbiAgICBhbmltTGlzdGVuZXIgPSBldnQgPT4ge1xuICAgICAgaWYgKE9iamVjdChldnQpICE9PSBldnQgfHwgZXZ0LnRhcmdldCA9PT0gZWwpIHtcbiAgICAgICAgZW5kKGVsLCAnc2hvdycpXG4gICAgICB9XG4gICAgfVxuICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3RyYW5zaXRpb25lbmQnLCBhbmltTGlzdGVuZXIpXG4gICAgdGltZXJGYWxsYmFjayA9IHNldFRpbWVvdXQoYW5pbUxpc3RlbmVyLCBkdXJhdGlvbiAqIDEuMSlcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uTGVhdmUoZWwsIGRvbmUpIHtcbiAgICBsZXQgcG9zXG5cbiAgICBjb25zdCB3YXNBbmltYXRpbmcgPSBhbmltYXRpbmdcbiAgICBjb25zdCBkdXJhdGlvbiA9IGdldER1cmF0aW9uKClcblxuICAgIGlmICh3YXNBbmltYXRpbmcpIHtcbiAgICAgIGludGVycnVwdChlbClcbiAgICB9IGVsc2Uge1xuICAgICAgbGFzdEV2ZW50ID0gJ3Nob3cnXG4gICAgfVxuXG4gICAgZWxlbWVudCA9IGVsXG5cbiAgICAvLyBub3RoaW5nIHRvIGFuaW1hdGU6IHNldHRsZSBpbW1lZGlhdGVseSwgd2l0aCBubyBsYXlvdXQgcmVhZFxuICAgIC8vIGFuZCBubyB0aW1lcnNcbiAgICBpZiAoZHVyYXRpb24gPD0gMCkge1xuICAgICAgZG9uZUZuID0gZG9uZVxuICAgICAgZW5kKGVsLCAnaGlkZScpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAod2FzQW5pbWF0aW5nID09PSBmYWxzZSkge1xuICAgICAgLy8gd2UgbmVlZCB0byBzZXQgb3ZlcmZsb3dZICdoaWRkZW4nIGJlZm9yZSBjYWxjdWxhdGluZyB0aGUgaGVpZ2h0XG4gICAgICAvLyBvciBlbHNlIHdlIGdldCBzbWFsbCBkaWZmZXJlbmNlc1xuICAgICAgZWwuc3R5bGUub3ZlcmZsb3dZID0gJ2hpZGRlbidcbiAgICAgIHBvcyA9IGVsLnNjcm9sbEhlaWdodFxuICAgIH1cblxuICAgIGJlZ2luKGVsLCBwb3MsIGRvbmUpXG5cbiAgICBlbC5zdHlsZS5oZWlnaHQgPSAwXG4gICAgYW5pbUxpc3RlbmVyID0gZXZ0ID0+IHtcbiAgICAgIGlmIChPYmplY3QoZXZ0KSAhPT0gZXZ0IHx8IGV2dC50YXJnZXQgPT09IGVsKSB7XG4gICAgICAgIGVuZChlbCwgJ2hpZGUnKVxuICAgICAgfVxuICAgIH1cbiAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0cmFuc2l0aW9uZW5kJywgYW5pbUxpc3RlbmVyKVxuICAgIHRpbWVyRmFsbGJhY2sgPSBzZXRUaW1lb3V0KGFuaW1MaXN0ZW5lciwgZHVyYXRpb24gKiAxLjEpXG4gIH1cblxuICBvbkJlZm9yZVVubW91bnQoKCkgPT4ge1xuICAgIGlmIChhbmltYXRpbmcpIHNldHRsZSgpXG4gIH0pXG5cbiAgcmV0dXJuIHsgb25FbnRlciwgb25MZWF2ZSB9XG59XG4iLCJpbXBvcnQge1xuICBjb21wdXRlZCxcbiAgaCxcbiAgbmV4dFRpY2ssXG4gIG9uQmVmb3JlVW5tb3VudCxcbiAgcmVmLFxuICBzaGFsbG93UmVhY3RpdmUsXG4gIHNoYWxsb3dSZWYsXG4gIHdhdGNoXG59IGZyb20gJ3Z1ZSdcblxuaW1wb3J0IFFJdGVtIGZyb20gJy4uL2l0ZW0vUUl0ZW0uanMnXG5pbXBvcnQgUUl0ZW1TZWN0aW9uIGZyb20gJy4uL2l0ZW0vUUl0ZW1TZWN0aW9uLmpzJ1xuaW1wb3J0IFFJdGVtTGFiZWwgZnJvbSAnLi4vaXRlbS9RSXRlbUxhYmVsLmpzJ1xuaW1wb3J0IFFJY29uIGZyb20gJy4uL2ljb24vUUljb24uanMnXG5pbXBvcnQgUVNlcGFyYXRvciBmcm9tICcuLi9zZXBhcmF0b3IvUVNlcGFyYXRvci5qcydcblxuaW1wb3J0IHVzZVF1YXNhciBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtcXVhc2FyL3VzZS1xdWFzYXIuanMnXG5pbXBvcnQgdXNlRGFyaywge1xuICB1c2VEYXJrUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtZGFyay91c2UtZGFyay5qcydcbmltcG9ydCB1c2VJZCBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy91c2UtaWQvdXNlLWlkLmpzJ1xuaW1wb3J0IHVzZVNsaWRlVHJhbnNpdGlvbiBmcm9tICcuLi8uLi9jb21wb3NhYmxlcy9wcml2YXRlLnVzZS1zbGlkZS10cmFuc2l0aW9uL3VzZS1zbGlkZS10cmFuc2l0aW9uLmpzJ1xuaW1wb3J0IHsgdXNlUm91dGVyTGlua1Byb3BzIH0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2Utcm91dGVyLWxpbmsvdXNlLXJvdXRlci1saW5rLmpzJ1xuaW1wb3J0IHVzZU1vZGVsVG9nZ2xlLCB7XG4gIHVzZU1vZGVsVG9nZ2xlRW1pdHMsXG4gIHVzZU1vZGVsVG9nZ2xlUHJvcHNcbn0gZnJvbSAnLi4vLi4vY29tcG9zYWJsZXMvcHJpdmF0ZS51c2UtbW9kZWwtdG9nZ2xlL3VzZS1tb2RlbC10b2dnbGUuanMnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBoU2xvdCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUucmVuZGVyL3JlbmRlci5qcydcbmltcG9ydCB1aWQgZnJvbSAnLi4vLi4vdXRpbHMvdWlkL3VpZC5qcydcblxuY29uc3QgaXRlbUdyb3VwcyA9IC8qI19fUFVSRV9fKi8gc2hhbGxvd1JlYWN0aXZlKHt9KVxuXG5mdW5jdGlvbiBwcmV2ZW50U3BhY2UoZSkge1xuICBpZiAoZS5rZXlDb2RlID09PSAzMikgc3RvcEFuZFByZXZlbnQoZSlcbn1cbmNvbnN0IExJTktfUFJPUFMgPSBPYmplY3Qua2V5cyh1c2VSb3V0ZXJMaW5rUHJvcHMpXG5cbmV4cG9ydCBkZWZhdWx0IC8qI19fUFVSRV9fKi8gY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FFeHBhbnNpb25JdGVtJyxcblxuICBwcm9wczoge1xuICAgIC4uLnVzZVJvdXRlckxpbmtQcm9wcyxcbiAgICAuLi51c2VNb2RlbFRvZ2dsZVByb3BzLFxuICAgIC4uLnVzZURhcmtQcm9wcyxcblxuICAgIGljb246IFN0cmluZyxcblxuICAgIGxhYmVsOiBTdHJpbmcsXG4gICAgbGFiZWxMaW5lczogW051bWJlciwgU3RyaW5nXSxcblxuICAgIGNhcHRpb246IFN0cmluZyxcbiAgICBjYXB0aW9uTGluZXM6IFtOdW1iZXIsIFN0cmluZ10sXG5cbiAgICBkZW5zZTogQm9vbGVhbixcblxuICAgIHRvZ2dsZUFyaWFMYWJlbDogU3RyaW5nLFxuICAgIGV4cGFuZEljb246IFN0cmluZyxcbiAgICBleHBhbmRlZEljb246IFN0cmluZyxcbiAgICBleHBhbmRJY29uQ2xhc3M6IFtBcnJheSwgU3RyaW5nLCBPYmplY3RdLFxuICAgIGR1cmF0aW9uOiB7XG4gICAgICB0eXBlOiBOdW1iZXIsXG4gICAgICBkZWZhdWx0OiAzMDBcbiAgICB9LFxuXG4gICAgaGVhZGVySW5zZXRMZXZlbDogTnVtYmVyLFxuICAgIGNvbnRlbnRJbnNldExldmVsOiBOdW1iZXIsXG5cbiAgICBleHBhbmRTZXBhcmF0b3I6IEJvb2xlYW4sXG4gICAgZGVmYXVsdE9wZW5lZDogQm9vbGVhbixcbiAgICBoaWRlRXhwYW5kSWNvbjogQm9vbGVhbixcbiAgICBleHBhbmRJY29uVG9nZ2xlOiBCb29sZWFuLFxuICAgIHN3aXRjaFRvZ2dsZVNpZGU6IEJvb2xlYW4sXG4gICAgZGVuc2VUb2dnbGU6IEJvb2xlYW4sXG4gICAgZ3JvdXA6IFN0cmluZyxcbiAgICBwb3B1cDogQm9vbGVhbixcblxuICAgIGhlYWRlclN0eWxlOiBbQXJyYXksIFN0cmluZywgT2JqZWN0XSxcbiAgICBoZWFkZXJDbGFzczogW0FycmF5LCBTdHJpbmcsIE9iamVjdF1cbiAgfSxcblxuICBlbWl0czogWy4uLnVzZU1vZGVsVG9nZ2xlRW1pdHMsICdjbGljaycsICdhZnRlclNob3cnLCAnYWZ0ZXJIaWRlJ10sXG5cbiAgc2V0dXAocHJvcHMsIHsgc2xvdHMsIGVtaXQgfSkge1xuICAgIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcbiAgICBjb25zdCBpc0RhcmsgPSB1c2VEYXJrKHByb3BzLCAkcSlcblxuICAgIGNvbnN0IHNob3dpbmcgPSByZWYoXG4gICAgICBwcm9wcy5tb2RlbFZhbHVlICE9PSBudWxsID8gcHJvcHMubW9kZWxWYWx1ZSA6IHByb3BzLmRlZmF1bHRPcGVuZWRcbiAgICApXG5cbiAgICBjb25zdCBibHVyVGFyZ2V0UmVmID0gc2hhbGxvd1JlZihudWxsKVxuICAgIGNvbnN0IGNvbnRlbnRSZWYgPSBzaGFsbG93UmVmKG51bGwpXG4gICAgY29uc3QgdGFyZ2V0VWlkID0gdXNlSWQoKVxuXG4gICAgY29uc3QgeyBzaG93LCBoaWRlLCB0b2dnbGUgfSA9IHVzZU1vZGVsVG9nZ2xlKHsgc2hvd2luZyB9KVxuXG4gICAgLy8gdGhlIHNldHRsZWQgdmlzaWJpbGl0eSBvZiB0aGUgY29udGVudDogVnVlIGJpbmRzIGRpc3BsYXkgdG8gaXQsXG4gICAgLy8gdGhlIHNsaWRlIGZsaXBzIGl0IG9uY2UgYSBoaWRlIGNvbXBsZXRlc1xuICAgIGNvbnN0IGNvbnRlbnRIaWRkZW4gPSByZWYoIXNob3dpbmcudmFsdWUpXG4gICAgY29uc3QgeyBvbkVudGVyLCBvbkxlYXZlIH0gPSB1c2VTbGlkZVRyYW5zaXRpb24oXG4gICAgICAoKSA9PiBwcm9wcy5kdXJhdGlvbixcbiAgICAgIG9uU2xpZGVFbmRcbiAgICApXG5cbiAgICBsZXQgdW5pcXVlSWQsIGV4aXRHcm91cFxuXG4gICAgY29uc3QgY2xhc3NlcyA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgJ3EtZXhwYW5zaW9uLWl0ZW0gcS1pdGVtLXR5cGUnICtcbiAgICAgICAgYCBxLWV4cGFuc2lvbi1pdGVtLS0ke3Nob3dpbmcudmFsdWUgPyAnZXhwYW5kZWQnIDogJ2NvbGxhcHNlZCd9YCArXG4gICAgICAgIGAgcS1leHBhbnNpb24taXRlbS0tJHtwcm9wcy5wb3B1cCA/ICdwb3B1cCcgOiAnc3RhbmRhcmQnfWBcbiAgICApXG5cbiAgICBjb25zdCBjb250ZW50U3R5bGUgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBzdHlsZSA9IGNvbnRlbnRIaWRkZW4udmFsdWUgPyB7IGRpc3BsYXk6ICdub25lJyB9IDoge31cblxuICAgICAgaWYgKHByb3BzLmNvbnRlbnRJbnNldExldmVsICE9PSB2b2lkIDApIHtcbiAgICAgICAgY29uc3QgZGlyID0gJHEubGFuZy5ydGwgPyAnUmlnaHQnIDogJ0xlZnQnXG4gICAgICAgIHN0eWxlWydwYWRkaW5nJyArIGRpcl0gPSBwcm9wcy5jb250ZW50SW5zZXRMZXZlbCAqIDU2ICsgJ3B4J1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc3R5bGVcbiAgICB9KVxuXG4gICAgY29uc3QgaGFzTGluayA9IGNvbXB1dGVkKFxuICAgICAgKCkgPT5cbiAgICAgICAgIXByb3BzLmRpc2FibGUgJiZcbiAgICAgICAgKHByb3BzLmhyZWYgIT09IHZvaWQgMCB8fFxuICAgICAgICAgIChwcm9wcy50byAhPT0gdm9pZCAwICYmIHByb3BzLnRvICE9PSBudWxsICYmIHByb3BzLnRvICE9PSAnJykpXG4gICAgKVxuXG4gICAgY29uc3QgbGlua1Byb3BzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgYWNjID0ge31cbiAgICAgIExJTktfUFJPUFMuZm9yRWFjaChrZXkgPT4ge1xuICAgICAgICBhY2Nba2V5XSA9IHByb3BzW2tleV1cbiAgICAgIH0pXG4gICAgICByZXR1cm4gYWNjXG4gICAgfSlcblxuICAgIGNvbnN0IGlzQ2xpY2thYmxlID0gY29tcHV0ZWQoKCkgPT4gaGFzTGluay52YWx1ZSB8fCAhcHJvcHMuZXhwYW5kSWNvblRvZ2dsZSlcblxuICAgIGNvbnN0IGV4cGFuc2lvbkljb24gPSBjb21wdXRlZCgoKSA9PlxuICAgICAgcHJvcHMuZXhwYW5kZWRJY29uICE9PSB2b2lkIDAgJiYgc2hvd2luZy52YWx1ZVxuICAgICAgICA/IHByb3BzLmV4cGFuZGVkSWNvblxuICAgICAgICA6IHByb3BzLmV4cGFuZEljb24gfHxcbiAgICAgICAgICAkcS5pY29uU2V0LmV4cGFuc2lvbkl0ZW1bcHJvcHMuZGVuc2VUb2dnbGUgPyAnZGVuc2VJY29uJyA6ICdpY29uJ11cbiAgICApXG5cbiAgICBjb25zdCBhY3RpdmVUb2dnbGVJY29uID0gY29tcHV0ZWQoXG4gICAgICAoKSA9PiAhcHJvcHMuZGlzYWJsZSAmJiAoaGFzTGluay52YWx1ZSB8fCBwcm9wcy5leHBhbmRJY29uVG9nZ2xlKVxuICAgIClcblxuICAgIGNvbnN0IGhlYWRlclNsb3RTY29wZSA9IGNvbXB1dGVkKCgpID0+ICh7XG4gICAgICBleHBhbmRlZDogc2hvd2luZy52YWx1ZSxcbiAgICAgIGRldGFpbHNJZDogdGFyZ2V0VWlkLnZhbHVlLFxuICAgICAgdG9nZ2xlLFxuICAgICAgc2hvdyxcbiAgICAgIGhpZGVcbiAgICB9KSlcblxuICAgIGNvbnN0IHRvZ2dsZUFyaWFBdHRycyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IHRvZ2dsZUFyaWFMYWJlbCA9XG4gICAgICAgIHByb3BzLnRvZ2dsZUFyaWFMYWJlbCAhPT0gdm9pZCAwXG4gICAgICAgICAgPyBwcm9wcy50b2dnbGVBcmlhTGFiZWxcbiAgICAgICAgICA6ICRxLmxhbmcubGFiZWxbc2hvd2luZy52YWx1ZSA/ICdjb2xsYXBzZScgOiAnZXhwYW5kJ10ocHJvcHMubGFiZWwpXG5cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJvbGU6ICdidXR0b24nLFxuICAgICAgICAnYXJpYS1leHBhbmRlZCc6IHNob3dpbmcudmFsdWUgPyAndHJ1ZScgOiAnZmFsc2UnLFxuICAgICAgICAnYXJpYS1jb250cm9scyc6IHRhcmdldFVpZC52YWx1ZSxcbiAgICAgICAgJ2FyaWEtbGFiZWwnOiB0b2dnbGVBcmlhTGFiZWxcbiAgICAgIH1cbiAgICB9KVxuXG4gICAgd2F0Y2goXG4gICAgICAoKSA9PiBwcm9wcy5ncm91cCxcbiAgICAgIG5hbWUgPT4ge1xuICAgICAgICBleGl0R3JvdXA/LigpXG4gICAgICAgIGlmIChuYW1lICE9PSB2b2lkIDApIGVudGVyR3JvdXAoKVxuICAgICAgfVxuICAgIClcblxuICAgIGZ1bmN0aW9uIG9uSGVhZGVyQ2xpY2soZSkge1xuICAgICAgaWYgKCFoYXNMaW5rLnZhbHVlKSB0b2dnbGUoZSlcbiAgICAgIGVtaXQoJ2NsaWNrJywgZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiB0b2dnbGVJY29uS2V5Ym9hcmQoZSkge1xuICAgICAgaWYgKFsxMywgMzJdLmluY2x1ZGVzKGUua2V5Q29kZSkpIHRvZ2dsZUljb24oZSwgdHJ1ZSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiB0b2dnbGVJY29uKGUsIGtleWJvYXJkKSB7XG4gICAgICBpZiAoIWtleWJvYXJkICYmICFlLnFBdm9pZEZvY3VzKSB7XG4gICAgICAgIGJsdXJUYXJnZXRSZWYudmFsdWU/LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KVxuICAgICAgfVxuXG4gICAgICB0b2dnbGUoZSlcbiAgICAgIHN0b3BBbmRQcmV2ZW50KGUpXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gb25TbGlkZUVuZChldmVudCkge1xuICAgICAgZW1pdChldmVudCA9PT0gJ3Nob3cnID8gJ2FmdGVyU2hvdycgOiAnYWZ0ZXJIaWRlJylcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBoaWRlQ29udGVudCgpIHtcbiAgICAgIGNvbnRlbnRIaWRkZW4udmFsdWUgPSB0cnVlXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gc2xpZGVDb250ZW50KCkge1xuICAgICAgaWYgKGNvbnRlbnRSZWYudmFsdWUgIT09IG51bGwpIG9uRW50ZXIoY29udGVudFJlZi52YWx1ZSlcbiAgICB9XG5cbiAgICB3YXRjaChzaG93aW5nLCB2YWwgPT4ge1xuICAgICAgaWYgKCF2YWwpIHtcbiAgICAgICAgaWYgKGNvbnRlbnRSZWYudmFsdWUgIT09IG51bGwpIHtcbiAgICAgICAgICBvbkxlYXZlKGNvbnRlbnRSZWYudmFsdWUsIGhpZGVDb250ZW50KVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIGNsb3NlZCBiZWZvcmUgaXRzIHJlZiBpcyBhc3NpZ25lZCAoYSBncm91cCBzaWJsaW5nIHRoYXRcbiAgICAgICAgICAvLyBvcGVuZWQgaW4gdGhlIHNhbWUgbW91bnQpOiBub3RoaW5nIHRvIHNsaWRlLCBzZXR0bGUgaGlkZGVuXG4gICAgICAgICAgaGlkZUNvbnRlbnQoKVxuICAgICAgICAgIG9uU2xpZGVFbmQoJ2hpZGUnKVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGNvbnRlbnRIaWRkZW4udmFsdWUpIHtcbiAgICAgICAgLy8gc2hvd24gb25jZSBWdWUgaGFzIGRyb3BwZWQgdGhlIGRpc3BsYXk6IG5vbmVcbiAgICAgICAgY29udGVudEhpZGRlbi52YWx1ZSA9IGZhbHNlXG4gICAgICAgIG5leHRUaWNrKHNsaWRlQ29udGVudClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIHJlb3BlbmVkIHdoaWxlIHN0aWxsIHNsaWRpbmcgc2h1dFxuICAgICAgICBzbGlkZUNvbnRlbnQoKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBmdW5jdGlvbiBlbnRlckdyb3VwKCkge1xuICAgICAgaWYgKHVuaXF1ZUlkID09PSB2b2lkIDApIHtcbiAgICAgICAgdW5pcXVlSWQgPSB1aWQoKVxuICAgICAgfVxuXG4gICAgICBpZiAoc2hvd2luZy52YWx1ZSkge1xuICAgICAgICBpdGVtR3JvdXBzW3Byb3BzLmdyb3VwXSA9IHVuaXF1ZUlkXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHN0b3BTaG93V2F0Y2hlciA9IHdhdGNoKHNob3dpbmcsIHZhbCA9PiB7XG4gICAgICAgIGlmICh2YWwpIHtcbiAgICAgICAgICBpdGVtR3JvdXBzW3Byb3BzLmdyb3VwXSA9IHVuaXF1ZUlkXG4gICAgICAgIH0gZWxzZSBpZiAoaXRlbUdyb3Vwc1twcm9wcy5ncm91cF0gPT09IHVuaXF1ZUlkKSB7XG4gICAgICAgICAgZGVsZXRlIGl0ZW1Hcm91cHNbcHJvcHMuZ3JvdXBdXG4gICAgICAgIH1cbiAgICAgIH0pXG5cbiAgICAgIGNvbnN0IHN0b3BHcm91cFdhdGNoZXIgPSB3YXRjaChcbiAgICAgICAgKCkgPT4gaXRlbUdyb3Vwc1twcm9wcy5ncm91cF0sXG4gICAgICAgICh2YWwsIG9sZFZhbCkgPT4ge1xuICAgICAgICAgIGlmIChvbGRWYWwgPT09IHVuaXF1ZUlkICYmIHZhbCAhPT0gdm9pZCAwICYmIHZhbCAhPT0gdW5pcXVlSWQpIHtcbiAgICAgICAgICAgIGhpZGUoKVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgKVxuXG4gICAgICBleGl0R3JvdXAgPSAoKSA9PiB7XG4gICAgICAgIHN0b3BTaG93V2F0Y2hlcigpXG4gICAgICAgIHN0b3BHcm91cFdhdGNoZXIoKVxuXG4gICAgICAgIGlmIChpdGVtR3JvdXBzW3Byb3BzLmdyb3VwXSA9PT0gdW5pcXVlSWQpIHtcbiAgICAgICAgICBkZWxldGUgaXRlbUdyb3Vwc1twcm9wcy5ncm91cF1cbiAgICAgICAgfVxuXG4gICAgICAgIGV4aXRHcm91cCA9IHZvaWQgMFxuICAgICAgfVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldFRvZ2dsZUljb24oKSB7XG4gICAgICBjb25zdCBkYXRhID0ge1xuICAgICAgICBjbGFzczogW1xuICAgICAgICAgICdxLWV4cGFuc2lvbi1pdGVtX190b2dnbGUtc2VjdGlvbicgK1xuICAgICAgICAgICAgYCR7cHJvcHMuc3dpdGNoVG9nZ2xlU2lkZSA/ICcgcS1leHBhbnNpb24taXRlbV9fdG9nZ2xlLXNlY3Rpb24tLXN3aXRjaGVkJyA6ICcnfWAgK1xuICAgICAgICAgICAgJyBxLWZvY3VzYWJsZSByZWxhdGl2ZS1wb3NpdGlvbiBjdXJzb3ItcG9pbnRlcicgK1xuICAgICAgICAgICAgYCR7cHJvcHMuZGVuc2VUb2dnbGUgJiYgcHJvcHMuc3dpdGNoVG9nZ2xlU2lkZSA/ICcgaXRlbXMtZW5kJyA6ICcnfWAsXG4gICAgICAgICAgcHJvcHMuZXhwYW5kSWNvbkNsYXNzXG4gICAgICAgIF0sXG4gICAgICAgIHNpZGU6IHRydWVcbiAgICAgIH1cblxuICAgICAgY29uc3QgY2hpbGQgPSBbXG4gICAgICAgIGgoUUljb24sIHtcbiAgICAgICAgICBjbGFzczpcbiAgICAgICAgICAgICdxLWV4cGFuc2lvbi1pdGVtX190b2dnbGUtaWNvbicgK1xuICAgICAgICAgICAgKHByb3BzLmV4cGFuZGVkSWNvbiA9PT0gdm9pZCAwICYmIHNob3dpbmcudmFsdWVcbiAgICAgICAgICAgICAgPyAnIHEtZXhwYW5zaW9uLWl0ZW1fX3RvZ2dsZS1pY29uLS1yb3RhdGVkJ1xuICAgICAgICAgICAgICA6ICcnKSxcbiAgICAgICAgICBuYW1lOiBleHBhbnNpb25JY29uLnZhbHVlXG4gICAgICAgIH0pXG4gICAgICBdXG5cbiAgICAgIGlmIChhY3RpdmVUb2dnbGVJY29uLnZhbHVlKSB7XG4gICAgICAgIE9iamVjdC5hc3NpZ24oZGF0YSwge1xuICAgICAgICAgIHRhYmluZGV4OiAwLFxuICAgICAgICAgIC4uLnRvZ2dsZUFyaWFBdHRycy52YWx1ZSxcbiAgICAgICAgICBvbkNsaWNrOiB0b2dnbGVJY29uLFxuICAgICAgICAgIG9uS2V5ZG93bjogcHJldmVudFNwYWNlLFxuICAgICAgICAgIG9uS2V5dXA6IHRvZ2dsZUljb25LZXlib2FyZFxuICAgICAgICB9KVxuXG4gICAgICAgIGNoaWxkLnVuc2hpZnQoXG4gICAgICAgICAgaCgnZGl2Jywge1xuICAgICAgICAgICAgcmVmOiBibHVyVGFyZ2V0UmVmLFxuICAgICAgICAgICAgY2xhc3M6XG4gICAgICAgICAgICAgICdxLWV4cGFuc2lvbi1pdGVtX190b2dnbGUtZm9jdXMgcS1pY29uIHEtZm9jdXMtaGVscGVyIHEtZm9jdXMtaGVscGVyLS1yb3VuZGVkJyxcbiAgICAgICAgICAgIHRhYmluZGV4OiAtMVxuICAgICAgICAgIH0pXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGgoUUl0ZW1TZWN0aW9uLCBkYXRhLCAoKSA9PiBjaGlsZClcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBnZXRIZWFkZXJDaGlsZCgpIHtcbiAgICAgIGxldCBjaGlsZFxuXG4gICAgICBpZiAoc2xvdHMuaGVhZGVyICE9PSB2b2lkIDApIHtcbiAgICAgICAgY2hpbGQgPSBbc2xvdHMuaGVhZGVyKGhlYWRlclNsb3RTY29wZS52YWx1ZSldLmZsYXQoKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hpbGQgPSBbXG4gICAgICAgICAgaChRSXRlbVNlY3Rpb24sICgpID0+IFtcbiAgICAgICAgICAgIGgoUUl0ZW1MYWJlbCwgeyBsaW5lczogcHJvcHMubGFiZWxMaW5lcyB9LCAoKSA9PiBwcm9wcy5sYWJlbCB8fCAnJyksXG5cbiAgICAgICAgICAgIHByb3BzLmNhcHRpb25cbiAgICAgICAgICAgICAgPyBoKFxuICAgICAgICAgICAgICAgICAgUUl0ZW1MYWJlbCxcbiAgICAgICAgICAgICAgICAgIHsgbGluZXM6IHByb3BzLmNhcHRpb25MaW5lcywgY2FwdGlvbjogdHJ1ZSB9LFxuICAgICAgICAgICAgICAgICAgKCkgPT4gcHJvcHMuY2FwdGlvblxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgOiBudWxsXG4gICAgICAgICAgXSlcbiAgICAgICAgXVxuXG4gICAgICAgIGlmIChwcm9wcy5pY29uKSB7XG4gICAgICAgICAgY2hpbGRbcHJvcHMuc3dpdGNoVG9nZ2xlU2lkZSA/ICdwdXNoJyA6ICd1bnNoaWZ0J10oXG4gICAgICAgICAgICBoKFxuICAgICAgICAgICAgICBRSXRlbVNlY3Rpb24sXG4gICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBjbGFzczogJ3EtZXhwYW5zaW9uLWl0ZW1fX2ljb24tc2VjdGlvbicsXG4gICAgICAgICAgICAgICAgYXZhdGFyOiB0cnVlXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICgpID0+IGgoUUljb24sIHsgbmFtZTogcHJvcHMuaWNvbiB9KVxuICAgICAgICAgICAgKVxuICAgICAgICAgIClcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIXByb3BzLmRpc2FibGUgJiYgIXByb3BzLmhpZGVFeHBhbmRJY29uKSB7XG4gICAgICAgIGNoaWxkW3Byb3BzLnN3aXRjaFRvZ2dsZVNpZGUgPyAndW5zaGlmdCcgOiAncHVzaCddKGdldFRvZ2dsZUljb24oKSlcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGNoaWxkXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZ2V0SGVhZGVyKCkge1xuICAgICAgY29uc3QgZGF0YSA9IHtcbiAgICAgICAgcmVmOiAnaXRlbScsXG4gICAgICAgIHN0eWxlOiBwcm9wcy5oZWFkZXJTdHlsZSxcbiAgICAgICAgY2xhc3M6IHByb3BzLmhlYWRlckNsYXNzLFxuICAgICAgICBkYXJrOiBpc0RhcmsoKSxcbiAgICAgICAgZGlzYWJsZTogcHJvcHMuZGlzYWJsZSxcbiAgICAgICAgZGVuc2U6IHByb3BzLmRlbnNlLFxuICAgICAgICBpbnNldExldmVsOiBwcm9wcy5oZWFkZXJJbnNldExldmVsXG4gICAgICB9XG5cbiAgICAgIGlmIChpc0NsaWNrYWJsZS52YWx1ZSkge1xuICAgICAgICBkYXRhLmNsaWNrYWJsZSA9IHRydWVcbiAgICAgICAgZGF0YS5vbkNsaWNrID0gb25IZWFkZXJDbGlja1xuXG4gICAgICAgIE9iamVjdC5hc3NpZ24oXG4gICAgICAgICAgZGF0YSxcbiAgICAgICAgICBoYXNMaW5rLnZhbHVlID8gbGlua1Byb3BzLnZhbHVlIDogdG9nZ2xlQXJpYUF0dHJzLnZhbHVlXG4gICAgICAgIClcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGgoUUl0ZW0sIGRhdGEsIGdldEhlYWRlckNoaWxkKVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIGdldENvbnRlbnQoKSB7XG4gICAgICBjb25zdCBub2RlID0gW1xuICAgICAgICBnZXRIZWFkZXIoKSxcblxuICAgICAgICBoKFxuICAgICAgICAgICdkaXYnLFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIHJlZjogY29udGVudFJlZixcbiAgICAgICAgICAgIGNsYXNzOiAncS1leHBhbnNpb24taXRlbV9fY29udGVudCByZWxhdGl2ZS1wb3NpdGlvbicsXG4gICAgICAgICAgICBzdHlsZTogY29udGVudFN0eWxlLnZhbHVlLFxuICAgICAgICAgICAgaWQ6IHRhcmdldFVpZC52YWx1ZVxuICAgICAgICAgIH0sXG4gICAgICAgICAgaFNsb3Qoc2xvdHMuZGVmYXVsdClcbiAgICAgICAgKVxuICAgICAgXVxuXG4gICAgICBpZiAocHJvcHMuZXhwYW5kU2VwYXJhdG9yKSB7XG4gICAgICAgIG5vZGUucHVzaChcbiAgICAgICAgICBoKFFTZXBhcmF0b3IsIHtcbiAgICAgICAgICAgIGNsYXNzOlxuICAgICAgICAgICAgICAncS1leHBhbnNpb24taXRlbV9fYm9yZGVyIHEtZXhwYW5zaW9uLWl0ZW1fX2JvcmRlci0tdG9wIGFic29sdXRlLXRvcCcsXG4gICAgICAgICAgICBkYXJrOiBpc0RhcmsoKVxuICAgICAgICAgIH0pLFxuICAgICAgICAgIGgoUVNlcGFyYXRvciwge1xuICAgICAgICAgICAgY2xhc3M6XG4gICAgICAgICAgICAgICdxLWV4cGFuc2lvbi1pdGVtX19ib3JkZXIgcS1leHBhbnNpb24taXRlbV9fYm9yZGVyLS1ib3R0b20gYWJzb2x1dGUtYm90dG9tJyxcbiAgICAgICAgICAgIGRhcms6IGlzRGFyaygpXG4gICAgICAgICAgfSlcbiAgICAgICAgKVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gbm9kZVxuICAgIH1cblxuICAgIGlmIChwcm9wcy5ncm91cCAhPT0gdm9pZCAwKSBlbnRlckdyb3VwKClcblxuICAgIG9uQmVmb3JlVW5tb3VudCgoKSA9PiB7XG4gICAgICBleGl0R3JvdXA/LigpXG4gICAgfSlcblxuICAgIHJldHVybiAoKSA9PlxuICAgICAgaCgnZGl2JywgeyBjbGFzczogY2xhc3Nlcy52YWx1ZSB9LCBbXG4gICAgICAgIGgoXG4gICAgICAgICAgJ2RpdicsXG4gICAgICAgICAgeyBjbGFzczogJ3EtZXhwYW5zaW9uLWl0ZW1fX2NvbnRhaW5lciByZWxhdGl2ZS1wb3NpdGlvbicgfSxcbiAgICAgICAgICBnZXRDb250ZW50KClcbiAgICAgICAgKVxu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
