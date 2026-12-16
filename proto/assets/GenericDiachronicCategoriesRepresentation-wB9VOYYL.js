import { a4 as defineComponent, b as useInterfaceStore, u as useProjectStore, r as ref, bx as useRouter, e as computed, a5 as _export_sfc, az as resolveComponent, aa as createElementBlock, a9 as createCommentVNode, a7 as openBlock, af as createVNode, a8 as withCtx, au as createBaseVNode, ag as Fragment, ah as renderList, a6 as createBlock, aA as normalizeStyle, $ as QIcon, aj as createTextVNode, ak as toDisplayString, W as QBtn, aB as QInput, aC as withKeys, al as withModifiers } from "./index-Df3EhI8O.js";
import { Q as QPopupEdit } from "./QPopupEdit-B2BENMlt.js";
import { Q as QSpace } from "./QSpace-CE6DvkPA.js";
import { C as CustomExpansionItem } from "./CustomExpansionItem-D2q9PgR2.js";
import { C as ColorizeIcon } from "./ColorizeIcon-CcHDpALC.js";
import { D as DropZone, a as DragElement } from "./DropZone-DuenLU6H.js";
import { E as ElementMenu } from "./ElementMenu-DO9y4S2G.js";
import { Q as QMenu } from "./QMenu-BwrWUEip.js";
import { g as groupBy } from "./util-Ce-O5Z6W.js";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "GenericDiachronicCategoryRepresentation",
  props: {
    categoryId: {},
    currentInterviewId: { default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const istore = useInterfaceStore();
    const store = useProjectStore();
    const props = __props;
    const popupEdit = ref(null);
    const router = useRouter();
    const genericdiachroniccategory = computed(() => store.getGenericDiachronicCategory(props.categoryId));
    function debug() {
      window.genericdiachroniccategory = genericdiachroniccategory.value;
      console.log("genericdiachroniccategory", genericdiachroniccategory.value);
    }
    const moments = computed(() => {
      return genericdiachroniccategory.value?.moments ?? [];
    });
    const currentMoments = computed(() => moments.value?.filter((m) => m.interviewId === props.currentInterviewId) || []);
    const genericcategoryName = computed({
      get() {
        return genericdiachroniccategory.value ? genericdiachroniccategory.value.name : "";
      },
      set(value) {
        store.updateElement(genericdiachroniccategory.value, { name: value });
      }
    });
    const categoryColor = computed({
      get() {
        return genericdiachroniccategory.value?.color ?? "";
      },
      set(color) {
        store.updateElement(genericdiachroniccategory.value, { color });
      }
    });
    const currentInterviewMomentsLabel = computed(() => {
      const count = currentMoments.value.length;
      if (count) {
        return `Present in ${count} moments in the current interview`;
      } else {
        return "Not present in the current interview";
      }
    });
    const momentsLabel = computed(() => {
      let output = "";
      const count = moments.value.length;
      if (count) {
        output = `Present in ${count} moments`;
      } else {
        output = "Not present in any interview";
      }
      return output;
    });
    function highlightMoment(momentId) {
      istore.setHighlightedMomentId(momentId);
    }
    function byInterview(moments2) {
      const repo = store.getRepo();
      const names = Object.fromEntries(repo.Interview.get().map((i) => [i.id, i.label]));
      return Object.entries(groupBy(moments2, "interviewId")).map(([id, arr]) => [names[id], arr.length]);
    }
    function switchTab(interviewName) {
      router.push({
        query: {
          tab: interviewName
        }
      }).catch((e) => {
        console.log(`Error when switching view: ${e}`);
      });
    }
    function droppedGenericDiachronicCategory(categoryId) {
      if (genericdiachroniccategory.value) {
        store.updateGenericDiachronicCategory(categoryId, {
          parentId: props.categoryId,
          folder: genericdiachroniccategory.value.folder
        });
      }
    }
    function droppedMoment(momentId) {
      store.addGenericDiachronicCategoryToMoment(
        props.categoryId,
        momentId
      );
    }
    const menuActions = [
      ["Add subcategory", () => genericdiachroniccategory.value && store.addGenericDiachronicSubcategory("DiachronicCategory", genericdiachroniccategory.value)],
      ["Delete", () => store.deleteGenericDiachronicCategory(props.categoryId)],
      ["Debug", () => debug()]
    ];
    const __returned__ = { istore, store, props, popupEdit, router, genericdiachroniccategory, debug, moments, currentMoments, genericcategoryName, categoryColor, currentInterviewMomentsLabel, momentsLabel, highlightMoment, byInterview, switchTab, droppedGenericDiachronicCategory, droppedMoment, menuActions, CustomExpansionItem, ColorizeIcon, DragElement, DropZone, ElementMenu };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$2 = ["data-genericdiachroniccategory"];
const _hoisted_2$2 = { class: "genericdiachroniccategory-label" };
const _hoisted_3$1 = { class: "interview-moment-count" };
const _hoisted_4 = { class: "genericsynchroniccategory-children" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_GenericDiachronicCategoryRepresentation = resolveComponent("GenericDiachronicCategoryRepresentation", true);
  return $setup.genericdiachroniccategory ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "genericdiachroniccategory-container row",
    "data-genericdiachroniccategory": $props.categoryId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericdiachroniccategory-body",
      "expand-icon-class": { "invisible": $setup.genericdiachroniccategory.children?.length == 0 }
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "genericdiachroniccategory-header",
          types: "upmt/genericdiachroniccategory upmt/moment",
          onGenericdiachroniccategory: $setup.droppedGenericDiachronicCategory,
          onMoment: $setup.droppedMoment
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              class: "genericdiachroniccategory",
              style: normalizeStyle({ backgroundColor: $setup.genericdiachroniccategory.color || "transparent" }),
              onClick: $setup.debug,
              type: "genericdiachroniccategory",
              data: $setup.genericdiachroniccategory.id
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  ref: "handle",
                  class: "genericdiachroniccategory-handle",
                  size: "xs",
                  name: "mdi-alpha-d-box"
                }, null, 512),
                createBaseVNode("span", _hoisted_2$2, [
                  createTextVNode(toDisplayString($setup.genericdiachroniccategory.name) + " ", 1),
                  createVNode(QBtn, {
                    title: $setup.currentInterviewMomentsLabel,
                    size: "xs",
                    round: "",
                    dense: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(QMenu, { class: "column" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.currentMoments, (moment) => {
                            return openBlock(), createElementBlock("div", {
                              class: "flex row justify-between",
                              key: moment.id
                            }, [
                              createVNode(QBtn, {
                                label: moment.name,
                                align: "left",
                                "no-caps": "",
                                flat: "",
                                onClick: ($event) => $setup.highlightMoment(moment.id),
                                size: "sm",
                                style: normalizeStyle({ backgroundColor: moment.color || "transparent" }),
                                icon: "mdi-alpha-d-box-outline"
                              }, null, 8, ["label", "onClick", "style"])
                            ]);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString($setup.currentMoments.length), 1)
                    ]),
                    _: 1
                  }, 8, ["title"]),
                  _cache[3] || (_cache[3] = createTextVNode(" / ", -1)),
                  createVNode(QBtn, {
                    title: $setup.momentsLabel,
                    size: "xs",
                    round: "",
                    dense: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(QMenu, { class: "column" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.byInterview($setup.moments), ([name, count]) => {
                            return openBlock(), createElementBlock("div", {
                              class: "row items-left no-wrap",
                              key: name
                            }, [
                              createVNode(QBtn, {
                                class: "full-width justify-content-between",
                                align: "left",
                                "no-caps": "",
                                flat: "",
                                label: name,
                                icon: "mdi-comment-text-outline",
                                onClick: ($event) => $setup.switchTab(name),
                                size: "sm"
                              }, null, 8, ["label", "onClick"]),
                              createBaseVNode("strong", _hoisted_3$1, toDisplayString(count), 1)
                            ]);
                          }), 128))
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString($setup.moments.length), 1)
                    ]),
                    _: 1
                  }, 8, ["title"]),
                  createVNode(QPopupEdit, {
                    ref: "popupEdit",
                    modelValue: $setup.genericcategoryName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.genericcategoryName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode(QInput, {
                        modelValue: scope.value,
                        "onUpdate:modelValue": ($event) => scope.value = $event,
                        onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                        dense: "",
                        autofocus: "",
                        counter: "",
                        onKeyup: withKeys(scope.set, ["enter"])
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                createVNode(QSpace),
                createVNode($setup["ElementMenu"], { actions: $setup.menuActions }),
                createVNode($setup["ColorizeIcon"], {
                  class: "on-name-hover",
                  modelValue: $setup.categoryColor,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.categoryColor = $event)
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["style", "data"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.genericdiachroniccategory.children, (cat) => {
            return openBlock(), createBlock(_component_GenericDiachronicCategoryRepresentation, {
              key: cat.id,
              categoryId: cat.id,
              currentInterviewId: $props.currentInterviewId
            }, null, 8, ["categoryId", "currentInterviewId"]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["expand-icon-class"])
  ], 8, _hoisted_1$2)) : createCommentVNode("", true);
}
const GenericDiachronicCategoryRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2], ["__scopeId", "data-v-b1f74d87"], ["__file", "GenericDiachronicCategoryRepresentation.vue"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ModelFolderRepresentation",
  props: {
    modelfolderId: { type: String, default: "" },
    currentInterviewId: { type: String, default: "" }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const props = __props;
    const modelfolder = computed(() => store.getFolder(props.modelfolderId));
    function debug() {
      window.modelfolder = modelfolder.value;
      console.log("Modelfolder", modelfolder.value);
    }
    function droppedModelFolder(modelfolderId) {
      store.updateModelFolder(modelfolderId, { parentId: props.modelfolderId });
    }
    const modelfolderName = computed({
      get() {
        return modelfolder.value ? modelfolder.value.name : "";
      },
      set(value) {
        store.updateModelFolder(props.modelfolderId, { name: value });
      }
    });
    const modelfolderColor = computed({
      get() {
        return modelfolder.value ? modelfolder.value.color : "";
      },
      set(color) {
        store.updateModelFolder(props.modelfolderId, { color });
      }
    });
    const expand = computed({
      get() {
        return modelfolder.value ? modelfolder.value.isExpanded : true;
      },
      set(isExpanded) {
        store.updateModelFolder(props.modelfolderId, { isExpanded });
      }
    });
    const menuActions = computed(() => {
      const actions = [
        [`Add a folder`, () => store.addModelFolder(props.modelfolderId, "newfolder")],
        [`Add a category`, () => modelfolder.value && store.addGenericDiachronicCategory("DiachronicCategory", modelfolder.value)]
      ];
      if (modelfolder.value && modelfolder.value.parentId) {
        actions.push(["Delete", () => store.deleteModelFolder(props.modelfolderId)]);
      }
      return actions;
    });
    const __returned__ = { store, props, modelfolder, debug, droppedModelFolder, modelfolderName, modelfolderColor, expand, menuActions, CustomExpansionItem, ColorizeIcon, DropZone, DragElement, ElementMenu, GenericDiachronicCategoryRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["data-modelfolder"];
const _hoisted_2$1 = { class: "modelfolder-name" };
const _hoisted_3 = { class: "modelfolder-children" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ModelFolderRepresentation = resolveComponent("ModelFolderRepresentation", true);
  return $setup.modelfolder ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "modelfolder-container",
    style: normalizeStyle({ backgroundColor: $setup.modelfolder.color || "transparent" }),
    "data-modelfolder": $props.modelfolderId
  }, [
    createVNode($setup["CustomExpansionItem"], {
      class: "genericdiachroniccategory-body",
      modelValue: $setup.expand,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.expand = $event)
    }, {
      header: withCtx(() => [
        createVNode($setup["DropZone"], {
          data: "header",
          class: "modelfolder-header",
          types: "upmt/modelfolder",
          onModelfolder: $setup.droppedModelFolder
        }, {
          default: withCtx(() => [
            createVNode($setup["DragElement"], {
              type: "modelfolder",
              data: $props.modelfolderId,
              onClick: withModifiers($setup.debug, ["meta"])
            }, {
              default: withCtx(() => [
                createVNode(QIcon, {
                  size: "xs",
                  name: "mdi-folder-outline"
                }),
                createBaseVNode("span", _hoisted_2$1, [
                  createTextVNode(toDisplayString($setup.modelfolderName) + " ", 1),
                  createVNode(QPopupEdit, {
                    modelValue: $setup.modelfolderName,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.modelfolderName = $event),
                    "auto-save": ""
                  }, {
                    default: withCtx((scope) => [
                      createVNode(QInput, {
                        modelValue: scope.value,
                        "onUpdate:modelValue": ($event) => scope.value = $event,
                        onFocus: _cache[0] || (_cache[0] = ($event) => $event.target.select()),
                        dense: "",
                        autofocus: "",
                        counter: "",
                        onKeyup: withKeys(scope.set, ["enter"])
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onKeyup"])
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode($setup["ColorizeIcon"], {
                    modelValue: $setup.modelfolderColor,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.modelfolderColor = $event)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              _: 1
            }, 8, ["data"]),
            createVNode(QSpace),
            createVNode($setup["ElementMenu"], { actions: $setup.menuActions }, null, 8, ["actions"])
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createBaseVNode("div", _hoisted_3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.folders, (f) => {
            return openBlock(), createElementBlock("div", {
              key: f.id
            }, [
              createVNode(_component_ModelFolderRepresentation, {
                currentInterviewId: $props.currentInterviewId,
                modelfolderId: f.id
              }, null, 8, ["currentInterviewId", "modelfolderId"])
            ]);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.modelfolder.genericdiachroniccategories, (c) => {
            return openBlock(), createElementBlock("div", {
              key: c.id
            }, [
              !c.parentId ? (openBlock(), createBlock($setup["GenericDiachronicCategoryRepresentation"], {
                key: 0,
                currentInterviewId: $props.currentInterviewId,
                categoryId: c.id
              }, null, 8, ["currentInterviewId", "categoryId"])) : createCommentVNode("", true)
            ]);
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 12, _hoisted_1$1)) : createCommentVNode("", true);
}
const ModelFolderRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-48f83641"], ["__file", "ModelFolderRepresentation.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "GenericDiachronicCategoriesRepresentation",
  props: {
    projectId: {},
    currentInterviewId: {},
    title: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const project = computed(() => store.activateProject(props.projectId));
    function addGenericDiachronicCategory() {
      if (project.value) {
        const category = store.addGenericDiachronicCategory(
          istore.newGDCId(),
          project.value.modelfolder
        );
        console.log("New GenericDiachronicCategory", category);
      }
    }
    const __returned__ = { props, store, istore, project, addGenericDiachronicCategory, ModelFolderRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["data-project"];
const _hoisted_2 = { class: "text-bold" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.project ? (openBlock(), createElementBlock("div", {
    class: "genericdiachroniccategories-container",
    key: $props.projectId,
    "data-project": $props.projectId
  }, [
    createBaseVNode("div", _hoisted_2, toDisplayString($props.title), 1),
    createVNode($setup["ModelFolderRepresentation"], {
      modelfolderId: $setup.project.modelfolder.id,
      currentInterviewId: $props.currentInterviewId
    }, null, 8, ["modelfolderId", "currentInterviewId"]),
    createVNode(QBtn, {
      flat: "",
      class: "genericdiachroniccategories-add",
      dense: "",
      size: "xs",
      title: "Add generic diachronic category",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.addGenericDiachronicCategory()),
      icon: "mdi-plus",
      "no-caps": ""
    })
  ], 8, _hoisted_1)) : createCommentVNode("", true);
}
const GenericDiachronicCategoriesRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-751910fb"], ["__file", "GenericDiachronicCategoriesRepresentation.vue"]]);
export {
  GenericDiachronicCategoriesRepresentation as G
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yaWVzUmVwcmVzZW50YXRpb24td0I5Vk9ZWUwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWUiLCIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9Nb2RlbEZvbGRlclJlcHJlc2VudGF0aW9uLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcmllc1JlcHJlc2VudGF0aW9uLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWNvbnRhaW5lciByb3dcIlxuICAgICAgIHYtaWY9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5XCJcbiAgICAgICA6ZGF0YS1nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5PVwiY2F0ZWdvcnlJZFwiPlxuICAgIDxjdXN0b20tZXhwYW5zaW9uLWl0ZW1cbiAgICAgIGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1ib2R5XCJcbiAgICAgIDpleHBhbmQtaWNvbi1jbGFzcz1cInsgJ2ludmlzaWJsZSc6IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkuY2hpbGRyZW4/Lmxlbmd0aCA9PSAwIH1cIlxuICAgICAgPlxuXG4gICAgICA8dGVtcGxhdGUgdi1zbG90OmhlYWRlcj5cbiAgICAgICAgPERyb3Bab25lIGRhdGE9XCJoZWFkZXJcIlxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWhlYWRlclwiXG4gICAgICAgICAgICAgICAgICB0eXBlcz1cInVwbXQvZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSB1cG10L21vbWVudFwiXG4gICAgICAgICAgICAgICAgICBAZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeT1cImRyb3BwZWRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5XCJcbiAgICAgICAgICAgICAgICAgIEBtb21lbnQ9XCJkcm9wcGVkTW9tZW50XCI+XG4gICAgICAgICAgPERyYWdFbGVtZW50XG4gICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnlcIlxuICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkuY29sb3IgfHwgJ3RyYW5zcGFyZW50JyB9XCJcbiAgICAgICAgICAgIEBjbGljaz1cImRlYnVnXCJcbiAgICAgICAgICAgIHR5cGU9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5XCJcbiAgICAgICAgICAgIDpkYXRhPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5pZFwiPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICByZWY9XCJoYW5kbGVcIlxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktaGFuZGxlXCJcbiAgICAgICAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgICAgICAgbmFtZT1cIm1kaS1hbHBoYS1kLWJveFwiIC8+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbGFiZWxcIj5cbiAgICAgICAgICAgICAge3sgZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5uYW1lIH19XG4gICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgIDp0aXRsZT1cImN1cnJlbnRJbnRlcnZpZXdNb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2ICB2LWZvcj1cIm1vbWVudCBpbiBjdXJyZW50TW9tZW50c1wiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImZsZXggcm93IGp1c3RpZnktYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICA6a2V5PVwibW9tZW50LmlkXCI+XG4gICAgICAgICAgICAgICAgICAgIDxxLWJ0blxuICAgICAgICAgICAgICAgICAgICAgIDpsYWJlbD1cIm1vbWVudC5uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICAgICAgICAgICAgICBmbGF0XG4gICAgICAgICAgICAgICAgICAgICAgQGNsaWNrPVwiaGlnaGxpZ2h0TW9tZW50KG1vbWVudC5pZClcIlxuICAgICAgICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXG4gICAgICAgICAgICAgICAgICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vbWVudC5jb2xvciB8fCAndHJhbnNwYXJlbnQnIH1cIlxuICAgICAgICAgICAgICAgICAgICAgIGljb249XCJtZGktYWxwaGEtZC1ib3gtb3V0bGluZVwiPlxuICAgICAgICAgICAgICAgICAgICA8L3EtYnRuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgY3VycmVudE1vbWVudHMubGVuZ3RoIH19PC9xLWJ0bj4gL1xuICAgICAgICAgICAgICA8cS1idG5cbiAgICAgICAgICAgICAgICA6dGl0bGU9XCJtb21lbnRzTGFiZWxcIlxuICAgICAgICAgICAgICAgIHNpemU9XCJ4c1wiXG4gICAgICAgICAgICAgICAgcm91bmRcbiAgICAgICAgICAgICAgICBkZW5zZT5cbiAgICAgICAgICAgICAgICA8cS1tZW51IGNsYXNzPVwiY29sdW1uXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm93IGl0ZW1zLWxlZnQgbm8td3JhcFwiXG4gICAgICAgICAgICAgICAgICAgICAgIDprZXk9XCJuYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgdi1mb3I9XCJbIG5hbWUsIGNvdW50IF0gaW4gYnlJbnRlcnZpZXcobW9tZW50cylcIj5cbiAgICAgICAgICAgICAgICAgICAgPHEtYnRuIGNsYXNzPVwiZnVsbC13aWR0aCBqdXN0aWZ5LWNvbnRlbnQtYmV0d2VlblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgbm8tY2Fwc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgZmxhdFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgOmxhYmVsPVwibmFtZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWNvbW1lbnQtdGV4dC1vdXRsaW5lXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgIEBjbGljaz1cInN3aXRjaFRhYihuYW1lKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBzaXplPVwic21cIj5cbiAgICAgICAgICAgICAgICAgICAgPC9xLWJ0bj5cbiAgICAgICAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzcz1cImludGVydmlldy1tb21lbnQtY291bnRcIj57eyBjb3VudCB9fTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9xLW1lbnU+XG4gICAgICAgICAgICAgICAge3sgbW9tZW50cy5sZW5ndGggfX08L3EtYnRuPlxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0XG4gICAgICAgICAgICAgICAgcmVmPVwicG9wdXBFZGl0XCJcbiAgICAgICAgICAgICAgICB2LW1vZGVsPVwiZ2VuZXJpY2NhdGVnb3J5TmFtZVwiXG4gICAgICAgICAgICAgICAgYXV0by1zYXZlXG4gICAgICAgICAgICAgICAgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxxLXNwYWNlIC8+XG4gICAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiIC8+XG4gICAgICAgICAgICA8Q29sb3JpemVJY29uXG4gICAgICAgICAgICAgIGNsYXNzPVwib24tbmFtZS1ob3ZlclwiXG4gICAgICAgICAgICAgIHYtbW9kZWw9XCJjYXRlZ29yeUNvbG9yXCIgLz5cbiAgICAgICAgICA8L0RyYWdFbGVtZW50PlxuICAgICAgICA8L0Ryb3Bab25lPlxuXG4gICAgICA8L3RlbXBsYXRlPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeS1jaGlsZHJlblwiPlxuICAgICAgICA8R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgdi1mb3I9XCJjYXQgaW4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS5jaGlsZHJlblwiXG4gICAgICAgICAgOmtleT1cImNhdC5pZFwiXG4gICAgICAgICAgOmNhdGVnb3J5SWQ9XCJjYXQuaWRcIlxuICAgICAgICAgIDpjdXJyZW50SW50ZXJ2aWV3SWQ9XCJjdXJyZW50SW50ZXJ2aWV3SWRcIlxuICAgICAgICAgIC8+XG4gICAgICA8L2Rpdj5cbiAgICA8L2N1c3RvbS1leHBhbnNpb24taXRlbT5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkLCByZWYgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ3Z1ZS1yb3V0ZXInXG5cbiAgaW1wb3J0IEN1c3RvbUV4cGFuc2lvbkl0ZW0gZnJvbSAnLi9DdXN0b21FeHBhbnNpb25JdGVtLnZ1ZSdcbiAgaW1wb3J0IENvbG9yaXplSWNvbiBmcm9tICcuL0NvbG9yaXplSWNvbi52dWUnXG4gIGltcG9ydCBEcmFnRWxlbWVudCBmcm9tICcuL0RyYWdFbGVtZW50LnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRWxlbWVudE1lbnUgZnJvbSAnLi9FbGVtZW50TWVudS52dWUnXG5cbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgZnJvbSAnc3RvcmVzL21vZGVscy9nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5J1xuXG4gIGltcG9ydCBNb21lbnQgZnJvbSAnc3RvcmVzL21vZGVscy9tb21lbnQnXG4gIGltcG9ydCBJbnRlcnZpZXcgZnJvbSAnc3RvcmVzL21vZGVscy9pbnRlcnZpZXcnXG5cbiAgaW1wb3J0IHsgdXNlUHJvamVjdFN0b3JlIH0gZnJvbSAnc3RvcmVzL3Byb2plY3RTdG9yZSdcbiAgaW1wb3J0IHsgdXNlSW50ZXJmYWNlU3RvcmUgfSBmcm9tICdzdG9yZXMvaW50ZXJmYWNlJ1xuICBpbXBvcnQgeyBncm91cEJ5IH0gZnJvbSAnLi91dGlsJ1xuXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgaW50ZXJmYWNlIFByb3BzIHtcbiAgICAgIGNhdGVnb3J5SWQ6IHN0cmluZyxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogc3RyaW5nXG4gIH1cblxuICBjb25zdCBwcm9wcyA9IHdpdGhEZWZhdWx0cyhkZWZpbmVQcm9wczxQcm9wcz4oKSwge1xuICAgICAgY3VycmVudEludGVydmlld0lkOiBcIlwiXG4gIH0pXG5cbiAgY29uc3QgcG9wdXBFZGl0ID0gcmVmKG51bGwpXG5cbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcblxuICBjb25zdCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0R2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShwcm9wcy5jYXRlZ29yeUlkKSlcblxuICBmdW5jdGlvbiBkZWJ1ZyAoKSB7XG4gICAgICAod2luZG93IGFzIGFueSkuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeSA9IGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWVcbiAgICAgIGNvbnNvbGUubG9nKFwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeVwiLCBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlKVxuICB9XG5cbiAgY29uc3QgbW9tZW50cyA9IGNvbXB1dGVkKCgpOiBNb21lbnRbXSA9PiB7XG4gICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8ubW9tZW50cyA/PyBbXVxuICB9KVxuXG4gIGNvbnN0IGN1cnJlbnRNb21lbnRzID0gY29tcHV0ZWQoKCkgPT4gbW9tZW50cy52YWx1ZT8uZmlsdGVyKChtOiBNb21lbnQpID0+IG0uaW50ZXJ2aWV3SWQgPT09IHByb3BzLmN1cnJlbnRJbnRlcnZpZXdJZCkgfHwgW10pXG5cbiAgY29uc3QgZ2VuZXJpY2NhdGVnb3J5TmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUgPyBnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlLm5hbWUgOiBcIlwiXG4gICAgICB9LFxuICAgICAgc2V0ICh2YWx1ZTogc3RyaW5nKSB7XG4gICAgICAgICAgc3RvcmUudXBkYXRlRWxlbWVudChnZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LnZhbHVlIGFzIEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnksIHsgbmFtZTogdmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBjYXRlZ29yeUNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZT8uY29sb3IgPz8gXCJcIlxuICAgICAgfSxcbiAgICAgIHNldCAoY29sb3I6IHN0cmluZykge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZUVsZW1lbnQoZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSBhcyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5LCB7IGNvbG9yOiBjb2xvcn0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgY3VycmVudEludGVydmlld01vbWVudHNMYWJlbCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IGNvdW50ID0gY3VycmVudE1vbWVudHMudmFsdWUubGVuZ3RoXG4gICAgICBpZiAoY291bnQpIHtcbiAgICAgICAgICByZXR1cm4gYFByZXNlbnQgaW4gJHtjb3VudH0gbW9tZW50cyBpbiB0aGUgY3VycmVudCBpbnRlcnZpZXdgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBcIk5vdCBwcmVzZW50IGluIHRoZSBjdXJyZW50IGludGVydmlld1wiXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgbW9tZW50c0xhYmVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgbGV0IG91dHB1dCA9IFwiXCJcbiAgICAgIGNvbnN0IGNvdW50ID0gbW9tZW50cy52YWx1ZS5sZW5ndGhcbiAgICAgIGlmIChjb3VudCkge1xuICAgICAgICAgIG91dHB1dCA9IGBQcmVzZW50IGluICR7Y291bnR9IG1vbWVudHNgXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIG91dHB1dCA9IFwiTm90IHByZXNlbnQgaW4gYW55IGludGVydmlld1wiXG4gICAgICB9XG4gICAgICByZXR1cm4gb3V0cHV0XG4gIH0pXG5cbiAgZnVuY3Rpb24gaGlnaGxpZ2h0TW9tZW50IChtb21lbnRJZDogc3RyaW5nKSB7XG4gICAgICBpc3RvcmUuc2V0SGlnaGxpZ2h0ZWRNb21lbnRJZChtb21lbnRJZClcbiAgfVxuXG4gIGZ1bmN0aW9uIGJ5SW50ZXJ2aWV3IChtb21lbnRzOiBBcnJheTxNb21lbnQ+KSB7XG4gICAgICBjb25zdCByZXBvID0gc3RvcmUuZ2V0UmVwbygpXG4gICAgICBjb25zdCBuYW1lcyA9IE9iamVjdC5mcm9tRW50cmllcyhyZXBvLkludGVydmlldy5nZXQoKS5tYXAoKGk6IEludGVydmlldykgPT4gWyBpLmlkLCBpLmxhYmVsIF0pKVxuXG4gICAgICByZXR1cm4gT2JqZWN0LmVudHJpZXMoZ3JvdXBCeShtb21lbnRzLCAnaW50ZXJ2aWV3SWQnKSlcbiAgICAgICAgICAubWFwKChbaWQsIGFycl0pID0+IFsgbmFtZXNbaWRdLCAoYXJyIGFzIEFycmF5PGFueT4pLmxlbmd0aCBdKVxuICB9XG5cbiAgZnVuY3Rpb24gc3dpdGNoVGFiIChpbnRlcnZpZXdOYW1lOiBzdHJpbmcpIHtcbiAgICAgIHJvdXRlci5wdXNoKHtcbiAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICB0YWI6IGludGVydmlld05hbWVcbiAgICAgICAgICB9XG4gICAgICB9KS5jYXRjaChlID0+IHtcbiAgICAgICAgICBjb25zb2xlLmxvZyhgRXJyb3Igd2hlbiBzd2l0Y2hpbmcgdmlldzogJHtlfWApXG4gICAgICB9KVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkgKGNhdGVnb3J5SWQ6IHN0cmluZykge1xuICAgICAgaWYgKGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KGNhdGVnb3J5SWQsIHtcbiAgICAgICAgICAgICAgcGFyZW50SWQ6IHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgIGZvbGRlcjogZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZS5mb2xkZXJcbiAgICAgICAgICB9KVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vbWVudCAobW9tZW50SWQ6IHN0cmluZykge1xuICAgICAgc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVRvTW9tZW50KHByb3BzLmNhdGVnb3J5SWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9tZW50SWQpXG4gIH1cblxuICBpbXBvcnQgdHlwZSB7IE5hbWVkQWN0aW9uIH0gZnJvbSAnY29tcG9uZW50cy91dGlsLnRzJ1xuICBjb25zdCBtZW51QWN0aW9uczogTmFtZWRBY3Rpb25bXSA9IFtcbiAgICAgIFsgXCJBZGQgc3ViY2F0ZWdvcnlcIiwgKCkgPT4gZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY1N1YmNhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIGdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnkudmFsdWUpIF0sXG4gICAgICBbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZUdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkocHJvcHMuY2F0ZWdvcnlJZCkgXSxcbiAgICAgIFsgXCJEZWJ1Z1wiLCAoKSA9PiBkZWJ1ZygpIF1cbiAgXVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4gIC5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3J5LWhhbmRsZSB7XG4gICAgICBvcGFjaXR5OiAuNTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1oYW5kbGU6aG92ZXIge1xuICAgICAgb3BhY2l0eTogLjc7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktbmFtZSB7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDA7XG4gIH1cbiAgLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnk6aG92ZXIgLm9uLW5hbWUtaG92ZXIge1xuICAgICAgb3BhY2l0eTogMTtcbiAgfVxuICAuZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yeS1jaGlsZHJlbiB7XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAucS1saXN0LS1kZW5zZSA+IC5xLWl0ZW0sIC5xLWl0ZW0tLWRlbnNlIHtcbiAgICBtaW4taGVpZ2h0OiAxOHB4O1xuICAgIHBhZGRpbmc6IDAgMnB4ICFpbXBvcnRhbnQ7XG4gICAgbGluZS1oZWlnaHQ6IDE7XG4gIH1cbiAgLmludGVydmlldy1uYW1lIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiAyMDA7XG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJtb2RlbGZvbGRlci1jb250YWluZXJcIlxuICAgICAgIHYtaWY9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgOnN0eWxlPVwieyBiYWNrZ3JvdW5kQ29sb3I6IG1vZGVsZm9sZGVyLmNvbG9yIHx8ICd0cmFuc3BhcmVudCcgfVwiXG4gICAgICAgOmRhdGEtbW9kZWxmb2xkZXI9XCJtb2RlbGZvbGRlcklkXCI+XG5cbiAgICA8Y3VzdG9tLWV4cGFuc2lvbi1pdGVtXG4gICAgICBjbGFzcz1cImdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcnktYm9keVwiXG4gICAgICB2LW1vZGVsPVwiZXhwYW5kXCJcbiAgICAgID5cblxuICAgICAgPHRlbXBsYXRlIHYtc2xvdDpoZWFkZXI+XG4gICAgICAgIDxEcm9wWm9uZSBkYXRhPVwiaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwibW9kZWxmb2xkZXItaGVhZGVyXCJcbiAgICAgICAgICAgICAgICAgIHR5cGVzPVwidXBtdC9tb2RlbGZvbGRlclwiXG4gICAgICAgICAgICAgICAgICBAbW9kZWxmb2xkZXI9XCJkcm9wcGVkTW9kZWxGb2xkZXJcIj5cbiAgICAgICAgICA8RHJhZ0VsZW1lbnRcbiAgICAgICAgICAgIHR5cGU9XCJtb2RlbGZvbGRlclwiXG4gICAgICAgICAgICA6ZGF0YT1cIm1vZGVsZm9sZGVySWRcIlxuICAgICAgICAgICAgQGNsaWNrLm1ldGE9XCJkZWJ1Z1wiPlxuICAgICAgICAgICAgPHEtaWNvblxuICAgICAgICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICAgICAgICBuYW1lPVwibWRpLWZvbGRlci1vdXRsaW5lXCI+XG4gICAgICAgICAgICA8L3EtaWNvbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kZWxmb2xkZXItbmFtZVwiPnt7IG1vZGVsZm9sZGVyTmFtZSB9fVxuICAgICAgICAgICAgICA8cS1wb3B1cC1lZGl0IHYtbW9kZWw9XCJtb2RlbGZvbGRlck5hbWVcIiBhdXRvLXNhdmUgdi1zbG90PVwic2NvcGVcIj5cbiAgICAgICAgICAgICAgICA8cS1pbnB1dCB2LW1vZGVsPVwic2NvcGUudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgIEBmb2N1cz1cIigkZXZlbnQudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnNlbGVjdCgpXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICBkZW5zZSBhdXRvZm9jdXMgY291bnRlciBAa2V5dXAuZW50ZXI9XCJzY29wZS5zZXRcIiAvPlxuICAgICAgICAgICAgICA8L3EtcG9wdXAtZWRpdD5cbiAgICAgICAgICAgICAgPENvbG9yaXplSWNvblxuICAgICAgICAgICAgICAgIHYtbW9kZWw9XCJtb2RlbGZvbGRlckNvbG9yXCJcbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvRHJhZ0VsZW1lbnQ+XG4gICAgICAgICAgPHEtc3BhY2UgLz5cbiAgICAgICAgICA8RWxlbWVudE1lbnVcbiAgICAgICAgICAgIDphY3Rpb25zPVwibWVudUFjdGlvbnNcIiAvPlxuICAgICAgICA8L0Ryb3Bab25lPlxuICAgICAgPC90ZW1wbGF0ZT5cblxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGVsZm9sZGVyLWNoaWxkcmVuXCI+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJmIGluIG1vZGVsZm9sZGVyLmZvbGRlcnNcIiA6a2V5PVwiZi5pZFwiPlxuICAgICAgICAgIDxNb2RlbEZvbGRlclJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDptb2RlbGZvbGRlcklkPVwiZi5pZFwiPlxuICAgICAgICAgIDwvTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgdi1mb3I9XCJjIGluIG1vZGVsZm9sZGVyLmdlbmVyaWNkaWFjaHJvbmljY2F0ZWdvcmllc1wiIDprZXk9XCJjLmlkXCI+XG4gICAgICAgICAgPEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgdi1pZj1cIiEgYy5wYXJlbnRJZFwiXG4gICAgICAgICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCJcbiAgICAgICAgICAgIDpjYXRlZ29yeUlkPVwiYy5pZFwiPlxuICAgICAgICAgIDwvR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgPC9jdXN0b20tZXhwYW5zaW9uLWl0ZW0+XG5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgQ3VzdG9tRXhwYW5zaW9uSXRlbSBmcm9tICcuL0N1c3RvbUV4cGFuc2lvbkl0ZW0udnVlJ1xuICBpbXBvcnQgQ29sb3JpemVJY29uIGZyb20gJy4vQ29sb3JpemVJY29uLnZ1ZSdcbiAgaW1wb3J0IERyb3Bab25lIGZyb20gJy4vRHJvcFpvbmUudnVlJ1xuICBpbXBvcnQgRHJhZ0VsZW1lbnQgZnJvbSAnLi9EcmFnRWxlbWVudC52dWUnXG4gIGltcG9ydCBFbGVtZW50TWVudSBmcm9tICcuL0VsZW1lbnRNZW51LnZ1ZSdcbiAgaW1wb3J0IEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbiBmcm9tICcuL0dlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgbW9kZWxmb2xkZXJJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfSxcbiAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZDogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiXCIgfVxuICB9KVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuZ2V0Rm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpKVxuXG4gIGZ1bmN0aW9uIGRlYnVnICgpIHtcbiAgICAgICh3aW5kb3cgYXMgYW55KS5tb2RlbGZvbGRlciA9IG1vZGVsZm9sZGVyLnZhbHVlXG4gICAgICBjb25zb2xlLmxvZyhcIk1vZGVsZm9sZGVyXCIsIG1vZGVsZm9sZGVyLnZhbHVlKVxuICB9XG5cbiAgZnVuY3Rpb24gZHJvcHBlZE1vZGVsRm9sZGVyIChtb2RlbGZvbGRlcklkOiBzdHJpbmcpIHtcbiAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKG1vZGVsZm9sZGVySWQsIHsgcGFyZW50SWQ6IHByb3BzLm1vZGVsZm9sZGVySWQgfSlcbiAgfVxuXG4gIGNvbnN0IG1vZGVsZm9sZGVyTmFtZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIG1vZGVsZm9sZGVyLnZhbHVlID8gbW9kZWxmb2xkZXIudmFsdWUubmFtZSA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKHZhbHVlOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IG5hbWU6dmFsdWUgfSlcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCBtb2RlbGZvbGRlckNvbG9yID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5jb2xvciA6IFwiXCJcbiAgICAgIH0sXG4gICAgICBzZXQgKGNvbG9yOiBzdHJpbmcpIHtcbiAgICAgICAgICBzdG9yZS51cGRhdGVNb2RlbEZvbGRlcihwcm9wcy5tb2RlbGZvbGRlcklkLCB7IGNvbG9yIH0pXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgZXhwYW5kID0gY29tcHV0ZWQoe1xuICAgICAgZ2V0ICgpIHtcbiAgICAgICAgICByZXR1cm4gbW9kZWxmb2xkZXIudmFsdWUgPyBtb2RlbGZvbGRlci52YWx1ZS5pc0V4cGFuZGVkIDogdHJ1ZVxuICAgICAgfSxcbiAgICAgIHNldCAoaXNFeHBhbmRlZDogYm9vbGVhbikge1xuICAgICAgICAgIHN0b3JlLnVwZGF0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIHsgaXNFeHBhbmRlZCB9KVxuICAgICAgfVxuICB9KVxuXG4gIGltcG9ydCB0eXBlIHsgTmFtZWRBY3Rpb24gfSBmcm9tICdjb21wb25lbnRzL3V0aWwudHMnXG5cbiAgY29uc3QgbWVudUFjdGlvbnMgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBjb25zdCBhY3Rpb25zOiBOYW1lZEFjdGlvbltdID0gW1xuICAgICAgICAgIFsgYEFkZCBhIGZvbGRlcmAsICgpID0+IHN0b3JlLmFkZE1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQsIFwibmV3Zm9sZGVyXCIpIF0sXG4gICAgICAgICAgWyBgQWRkIGEgY2F0ZWdvcnlgLCAoKSA9PiBtb2RlbGZvbGRlci52YWx1ZSAmJiBzdG9yZS5hZGRHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5KFwiRGlhY2hyb25pY0NhdGVnb3J5XCIsIG1vZGVsZm9sZGVyLnZhbHVlKSBdXG4gICAgICBdXG5cbiAgICAgIGlmIChtb2RlbGZvbGRlci52YWx1ZSAmJiBtb2RlbGZvbGRlci52YWx1ZS5wYXJlbnRJZCkge1xuICAgICAgICAgIGFjdGlvbnMucHVzaChbIFwiRGVsZXRlXCIsICgpID0+IHN0b3JlLmRlbGV0ZU1vZGVsRm9sZGVyKHByb3BzLm1vZGVsZm9sZGVySWQpIF0pXG4gICAgICB9XG4gICAgICByZXR1cm4gYWN0aW9uc1xuICB9KVxuXG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbiAgLmhlYWRlci1jbGFzcyB7XG4gICAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuICAubW9kZWxmb2xkZXItY29udGFpbmVyIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB9XG4gIC5tb2RlbGZvbGRlci1ib2R5IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWdyb3c6IDE7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWNoaWxkcmVuIHtcbiAgICAgIGxpc3Qtc3R5bGU6IG5vbmU7XG4gICAgICBtaW4td2lkdGg6IDIwMHB4O1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBib3JkZXItbGVmdDogMXB4IGRvdHRlZCBibGFjaztcbiAgfVxuICAudHJhbnNpdGlvbmFsIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRyYW5zaXRpb25hbC1jb2xvcik7XG4gIH1cbiAgLnRyYW5zaXRpb25hbDo6YWZ0ZXIge1xuICAgICAgY29udGVudDogJyAnO1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgbGVmdDogY2FsYyggNTAlIC0gdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCkgLyAyICk7XG4gICAgICB0b3A6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDgwdmg7XG4gICAgICB3aWR0aDogdmFyKC0tdHJhbnNpdGlvbmFsLWJhci13aWR0aCk7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS10cmFuc2l0aW9uYWwtY29sb3IpO1xuICB9XG4gIC5tb2RlbGZvbGRlci1oYW5kbGUge1xuICAgICAgb3BhY2l0eTogLjU7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgLm1vZGVsZm9sZGVyLWhhbmRsZTpob3ZlciB7XG4gICAgICBvcGFjaXR5OiAuODtcbiAgfVxuICAub24tbmFtZS1ob3ZlciB7XG4gICAgICBvcGFjaXR5OiAwO1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5tb2RlbGZvbGRlci1uYW1lOmhvdmVyIC5vbi1uYW1lLWhvdmVyIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gIH1cbiAgLnEtbGlzdC0tZGVuc2UgPiAucS1pdGVtLCAucS1pdGVtLS1kZW5zZSB7XG4gICAgbWluLWhlaWdodDogMThweDtcbiAgICBwYWRkaW5nOiAwIDJweDtcbiAgfVxuICAucS1pdGVtX19zZWN0aW9uLS1hdmF0YXIge1xuICAgICAgbWluLXdpZHRoOiAycHg7XG4gIH1cbiAgLnEtaXRlbV9fc2VjdGlvbi0tc2lkZSB7XG4gICAgICBwYWRkaW5nOiAwO1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWNvbnRhaW5lclwiXG4gICAgICAgdi1pZj1cInByb2plY3RcIlxuICAgICAgIDprZXk9XCJwcm9qZWN0SWRcIlxuICAgICAgIDpkYXRhLXByb2plY3Q9XCJwcm9qZWN0SWRcIj5cblxuICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWJvbGRcIj57eyB0aXRsZSB9fTwvZGl2PlxuXG4gICAgPE1vZGVsRm9sZGVyUmVwcmVzZW50YXRpb25cbiAgICAgIDptb2RlbGZvbGRlcklkPVwicHJvamVjdC5tb2RlbGZvbGRlci5pZFwiXG4gICAgICA6Y3VycmVudEludGVydmlld0lkPVwiY3VycmVudEludGVydmlld0lkXCIgLz5cblxuICAgIDxxLWJ0blxuICAgICAgZmxhdFxuICAgICAgY2xhc3M9XCJnZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtYWRkXCJcbiAgICAgIGRlbnNlXG4gICAgICBzaXplPVwieHNcIlxuICAgICAgdGl0bGU9XCJBZGQgZ2VuZXJpYyBkaWFjaHJvbmljIGNhdGVnb3J5XCJcbiAgICAgIEBjbGljaz1cImFkZEdlbmVyaWNEaWFjaHJvbmljQ2F0ZWdvcnkoKVwiXG4gICAgICBpY29uPVwibWRpLXBsdXNcIlxuICAgICAgbm8tY2Fwcz5cbiAgICA8L3EtYnRuPlxuXG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcblxuICBpbXBvcnQgTW9kZWxGb2xkZXJSZXByZXNlbnRhdGlvbiBmcm9tICcuL01vZGVsRm9sZGVyUmVwcmVzZW50YXRpb24udnVlJ1xuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBjdXJyZW50SW50ZXJ2aWV3SWQ6IHN0cmluZyxcbiAgICAgIHRpdGxlPzogc3RyaW5nXG4gIH0+KClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBwcm9qZWN0ID0gY29tcHV0ZWQoKCkgPT4gc3RvcmUuYWN0aXZhdGVQcm9qZWN0KHByb3BzLnByb2plY3RJZCkpXG5cbiAgZnVuY3Rpb24gYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeSAoKSB7XG4gICAgICBpZiAocHJvamVjdC52YWx1ZSkge1xuICAgICAgICAgIGNvbnN0IGNhdGVnb3J5ID0gc3RvcmUuYWRkR2VuZXJpY0RpYWNocm9uaWNDYXRlZ29yeShpc3RvcmUubmV3R0RDSWQoKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvamVjdC52YWx1ZS5tb2RlbGZvbGRlcilcbiAgICAgICAgICBjb25zb2xlLmxvZyhcIk5ldyBHZW5lcmljRGlhY2hyb25pY0NhdGVnb3J5XCIsIGNhdGVnb3J5KVxuICAgICAgfVxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5nZW5lcmljZGlhY2hyb25pY2NhdGVnb3JpZXMtY29udGFpbmVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgd2lkdGg6IDEwMCU7XG59XG4uZ2VuZXJpY2RpYWNocm9uaWNjYXRlZ29yaWVzLWFkZCB7XG4gICAgYWxpZ24taXRlbXM6IGVuZDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJtb21lbnRzIiwiX2hvaXN0ZWRfMiIsIl9ob2lzdGVkXzMiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9jcmVhdGVWTm9kZSIsIl93aXRoQ3R4IiwiX25vcm1hbGl6ZVN0eWxlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl9jcmVhdGVUZXh0Vk5vZGUiLCJfdG9EaXNwbGF5U3RyaW5nIiwiX0ZyYWdtZW50IiwiX3JlbmRlckxpc3QiLCJfd2l0aEtleXMiLCJfY3JlYXRlQmxvY2siLCJfd2l0aE1vZGlmaWVycyIsIl9jcmVhdGVDb21tZW50Vk5vZGUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBOEhFLFVBQU0sU0FBUyxrQkFBQTtBQUVmLFVBQU0sUUFBUSxnQkFBQTtBQU9kLFVBQU0sUUFBUTtBQUlkLFVBQU0sWUFBWSxJQUFJLElBQUk7QUFFMUIsVUFBTSxTQUFTLFVBQUE7QUFFZixVQUFNLDRCQUE0QixTQUFTLE1BQU0sTUFBTSw2QkFBNkIsTUFBTSxVQUFVLENBQUM7QUFFckcsYUFBUyxRQUFTO0FBQ2IsYUFBZSw0QkFBNEIsMEJBQTBCO0FBQ3RFLGNBQVEsSUFBSSw2QkFBNkIsMEJBQTBCLEtBQUs7QUFBQSxJQUM1RTtBQUVBLFVBQU0sVUFBVSxTQUFTLE1BQWdCO0FBQ3JDLGFBQU8sMEJBQTBCLE9BQU8sV0FBVyxDQUFBO0FBQUEsSUFDdkQsQ0FBQztBQUVELFVBQU0saUJBQWlCLFNBQVMsTUFBTSxRQUFRLE9BQU8sT0FBTyxDQUFDLE1BQWMsRUFBRSxnQkFBZ0IsTUFBTSxrQkFBa0IsS0FBSyxDQUFBLENBQUU7QUFFNUgsVUFBTSxzQkFBc0IsU0FBUztBQUFBLE1BQ2pDLE1BQU87QUFDSCxlQUFPLDBCQUEwQixRQUFRLDBCQUEwQixNQUFNLE9BQU87QUFBQSxNQUNwRjtBQUFBLE1BQ0EsSUFBSyxPQUFlO0FBQ2hCLGNBQU0sY0FBYywwQkFBMEIsT0FBb0MsRUFBRSxNQUFNLE9BQU87QUFBQSxNQUNyRztBQUFBLElBQUEsQ0FDSDtBQUVELFVBQU0sZ0JBQWdCLFNBQVM7QUFBQSxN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
