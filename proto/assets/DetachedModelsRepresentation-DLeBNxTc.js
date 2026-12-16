import { Q as QTooltip } from "./QTooltip-CuvOWdCF.js";
import { a4 as defineComponent, u as useProjectStore, b as useInterfaceStore, e as computed, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, af as createVNode, a6 as createBlock, a9 as createCommentVNode, a8 as withCtx, $ as QIcon, al as withModifiers, aj as createTextVNode, ak as toDisplayString, W as QBtn, au as createBaseVNode, ag as Fragment, ah as renderList } from "./index-Df3EhI8O.js";
import { a as DragElement } from "./DropZone-DuenLU6H.js";
import { E as ElementMenu } from "./ElementMenu-DO9y4S2G.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DetachedModelRepresentation",
  props: {
    projectId: {},
    modelId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const props = __props;
    const model = computed(() => {
      const m = store.getDetachedModel(props.projectId, props.modelId);
      return m;
    });
    const isActive = computed({
      get() {
        return model?.value?.proxy ? model.value.proxy.isActive : false;
      },
      set(active) {
        store.setActiveDetachedModel(props.projectId, props.modelId, active);
      }
    });
    function editDetachedModel(proxyModelId) {
      istore.setEditedSpecificSynchronicModelId(proxyModelId);
    }
    function debug() {
      window.detachedmodel = model.value;
      console.log("DetachedModel", { detachedmodel: model.value });
    }
    const menuActions = [
      ["Toggle active status", () => {
        isActive.value = !isActive.value;
      }],
      ["Delete", (model2) => {
        if (istore.editedSpecificSynchronicModelId === model2.proxy.id) {
          editDetachedModel("");
        }
        store.deleteDetachedModel(model2.id);
      }]
    ];
    const __returned__ = { store, istore, props, model, isActive, editDetachedModel, debug, menuActions, DragElement, ElementMenu };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1$1 = ["data-id"];
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "detached-model",
    "data-id": $props.modelId
  }, [
    createVNode($setup["DragElement"], {
      type: "detachedmodel",
      data: $props.modelId,
      onClick: withModifiers($setup.debug, ["meta"])
    }, {
      default: withCtx(() => [
        createVNode(QIcon, {
          class: "q-px-sm",
          flat: "",
          dense: "",
          size: "xs",
          name: $setup.isActive ? "mdi-graph" : "mdi-select-off"
        }, null, 8, ["name"])
      ]),
      _: 1
    }, 8, ["data"]),
    $setup.model ? (openBlock(), createBlock(QBtn, {
      key: 0,
      class: "detached-model-name",
      align: "left",
      flat: "",
      dense: "",
      "no-caps": "",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.editDetachedModel($setup.model.proxy.id))
    }, {
      default: withCtx(() => [
        createTextVNode(toDisplayString($setup.model?.proxy.name), 1)
      ]),
      _: 1
    })) : createCommentVNode("", true),
    createVNode($setup["ElementMenu"], {
      actions: $setup.menuActions,
      parameter: $setup.model
    }, null, 8, ["parameter"])
  ], 8, _hoisted_1$1);
}
const DetachedModelRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-7da5d4fe"], ["__file", "DetachedModelRepresentation.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DetachedModelsRepresentation",
  props: {
    projectId: {},
    genericGraphs: {},
    currentInterviewId: {},
    title: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const store = useProjectStore();
    const istore = useInterfaceStore();
    const props = __props;
    const project = computed(() => {
      const p = store.getFullProject(props.projectId);
      return p;
    });
    function addDetachedModel() {
      const detachedModel = store.createDetachedModel(props.projectId, istore.newDetachedModelId());
      if (detachedModel) {
        istore.setEditedSpecificSynchronicModelId(detachedModel.proxy.id);
      }
      return detachedModel;
    }
    const __returned__ = { store, istore, props, project, addDetachedModel, DetachedModelRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = ["data-project"];
const _hoisted_2 = { class: "header" };
const _hoisted_3 = { class: "title text-bold" };
const _hoisted_4 = {
  key: 0,
  class: "detachedmodels-list flex column"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "detachedmodels-container",
    key: $props.projectId,
    "data-project": $props.projectId
  }, [
    createBaseVNode("div", _hoisted_2, [
      createBaseVNode("span", _hoisted_3, toDisplayString($props.title), 1),
      createVNode(QBtn, {
        flat: "",
        dense: "",
        size: "xs",
        icon: "info",
        "no-caps": ""
      }, {
        default: withCtx(() => [
          createVNode(QTooltip, null, {
            default: withCtx(() => [..._cache[1] || (_cache[1] = [
              createTextVNode("Detached models are synchronic models (trees) that are not linked to an interview. ", -1),
              createBaseVNode("br", null, null, -1),
              createTextVNode("They are used to propose the category names/children when editing.", -1),
              createBaseVNode("br", null, null, -1),
              createTextVNode(" Since they are also taken into account in the dynamic model generation, they also are used to detect inconsistencies. ", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    $setup.project ? (openBlock(), createElementBlock("div", _hoisted_4, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.project.detachedmodels, (model) => {
        return openBlock(), createBlock($setup["DetachedModelRepresentation"], {
          projectId: $props.projectId,
          modelId: model.id,
          key: model.id
        }, null, 8, ["projectId", "modelId"]);
      }), 128))
    ])) : createCommentVNode("", true),
    createVNode(QBtn, {
      flat: "",
      class: "detachedmodel-add",
      dense: "",
      size: "xs",
      title: "Add detached model",
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.addDetachedModel()),
      icon: "mdi-plus",
      "no-caps": ""
    })
  ], 8, _hoisted_1);
}
const DetachedModelsRepresentation = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-24f1ae2f"], ["__file", "DetachedModelsRepresentation.vue"]]);
export {
  DetachedModelsRepresentation as D
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRGV0YWNoZWRNb2RlbHNSZXByZXNlbnRhdGlvbi1ETGVCTnhUYy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbXBvbmVudHMvRGV0YWNoZWRNb2RlbFJlcHJlc2VudGF0aW9uLnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0RldGFjaGVkTW9kZWxzUmVwcmVzZW50YXRpb24udnVlIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImRldGFjaGVkLW1vZGVsXCJcbiAgICAgICA6ZGF0YS1pZD1cIm1vZGVsSWRcIj5cbiAgICA8RHJhZ0VsZW1lbnRcbiAgICAgIHR5cGU9XCJkZXRhY2hlZG1vZGVsXCJcbiAgICAgIDpkYXRhPVwibW9kZWxJZFwiXG4gICAgICBAY2xpY2subWV0YT1cImRlYnVnXCI+XG4gICAgICA8cS1pY29uXG4gICAgICAgIGNsYXNzPVwicS1weC1zbVwiXG4gICAgICAgIGZsYXRcbiAgICAgICAgZGVuc2VcbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgOm5hbWU9XCJpc0FjdGl2ZSA/ICdtZGktZ3JhcGgnIDogJ21kaS1zZWxlY3Qtb2ZmJ1wiIC8+XG4gICAgPC9EcmFnRWxlbWVudD5cbiAgICA8cS1idG5cbiAgICAgIGNsYXNzPVwiZGV0YWNoZWQtbW9kZWwtbmFtZVwiXG4gICAgICBhbGlnbj1cImxlZnRcIlxuICAgICAgdi1pZj1cIm1vZGVsXCJcbiAgICAgIGZsYXRcbiAgICAgIGRlbnNlXG4gICAgICBuby1jYXBzXG4gICAgICBAY2xpY2s9XCJlZGl0RGV0YWNoZWRNb2RlbChtb2RlbC5wcm94eS5pZClcIlxuICAgICAgPlxuICAgICAge3sgbW9kZWw/LnByb3h5Lm5hbWUgfX1cbiAgICA8L3EtYnRuPlxuICAgIDxFbGVtZW50TWVudVxuICAgICAgOmFjdGlvbnM9XCJtZW51QWN0aW9uc1wiXG4gICAgICA6cGFyYW1ldGVyPVwibW9kZWxcIiAvPlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCB7IHVzZUludGVyZmFjZVN0b3JlIH0gZnJvbSAnc3RvcmVzL2ludGVyZmFjZSdcblxuICBpbXBvcnQgRHJhZ0VsZW1lbnQgZnJvbSAnLi9EcmFnRWxlbWVudC52dWUnXG4gIGltcG9ydCBFbGVtZW50TWVudSBmcm9tICcuL0VsZW1lbnRNZW51LnZ1ZSdcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgY29uc3QgaXN0b3JlID0gdXNlSW50ZXJmYWNlU3RvcmUoKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuICAgICAgcHJvamVjdElkOiBzdHJpbmcsXG4gICAgICBtb2RlbElkOiBzdHJpbmdcbiAgfT4oKVxuXG4gIGNvbnN0IG1vZGVsID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgY29uc3QgbSA9IHN0b3JlLmdldERldGFjaGVkTW9kZWwocHJvcHMucHJvamVjdElkLCBwcm9wcy5tb2RlbElkKVxuICAgICAgcmV0dXJuIG1cbiAgfSlcblxuICBjb25zdCBpc0FjdGl2ZSA9IGNvbXB1dGVkKHtcbiAgICAgIGdldCAoKSB7XG4gICAgICAgICAgcmV0dXJuIG1vZGVsPy52YWx1ZT8ucHJveHkgPyBtb2RlbC52YWx1ZS5wcm94eS5pc0FjdGl2ZSA6IGZhbHNlXG4gICAgICB9LFxuICAgICAgc2V0IChhY3RpdmU6IGJvb2xlYW4pIHtcbiAgICAgICAgICBzdG9yZS5zZXRBY3RpdmVEZXRhY2hlZE1vZGVsKHByb3BzLnByb2plY3RJZCwgcHJvcHMubW9kZWxJZCwgYWN0aXZlKVxuICAgICAgfVxuICB9KVxuXG4gIGZ1bmN0aW9uIGVkaXREZXRhY2hlZE1vZGVsIChwcm94eU1vZGVsSWQ6IHN0cmluZykge1xuICAgICAgaXN0b3JlLnNldEVkaXRlZFNwZWNpZmljU3luY2hyb25pY01vZGVsSWQocHJveHlNb2RlbElkKVxuICB9XG5cbiAgZnVuY3Rpb24gZGVidWcgKCkge1xuICAgICAgKHdpbmRvdyBhcyBhbnkpLmRldGFjaGVkbW9kZWwgPSBtb2RlbC52YWx1ZTtcbiAgICAgIGNvbnNvbGUubG9nKFwiRGV0YWNoZWRNb2RlbFwiLCB7IGRldGFjaGVkbW9kZWw6IG1vZGVsLnZhbHVlIH0pXG4gIH1cblxuICBpbXBvcnQgdHlwZSB7IE5hbWVkQWN0aW9uIH0gZnJvbSAnY29tcG9uZW50cy91dGlsLnRzJ1xuXG4gIGNvbnN0IG1lbnVBY3Rpb25zOiBOYW1lZEFjdGlvbltdID0gW1xuICAgICAgWyBcIlRvZ2dsZSBhY3RpdmUgc3RhdHVzXCIsICgpID0+IHtcbiAgICAgICAgICBpc0FjdGl2ZS52YWx1ZSA9ICFpc0FjdGl2ZS52YWx1ZVxuICAgICAgfSBdLFxuXG4gICAgICBbIFwiRGVsZXRlXCIsIChtb2RlbCkgPT4ge1xuICAgICAgICAgIGlmIChpc3RvcmUuZWRpdGVkU3BlY2lmaWNTeW5jaHJvbmljTW9kZWxJZCA9PT0gbW9kZWwucHJveHkuaWQpIHtcbiAgICAgICAgICAgICAgZWRpdERldGFjaGVkTW9kZWwoJycpXG4gICAgICAgICAgfVxuICAgICAgICAgIHN0b3JlLmRlbGV0ZURldGFjaGVkTW9kZWwobW9kZWwuaWQpXG4gICAgICB9XSxcbiAgXVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBzY29wZWQ+XG4uZGV0YWNoZWQtbW9kZWwge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJkZXRhY2hlZG1vZGVscy1jb250YWluZXJcIlxuICAgICAgIDprZXk9XCJwcm9qZWN0SWRcIlxuICAgICAgIDpkYXRhLXByb2plY3Q9XCJwcm9qZWN0SWRcIj5cblxuICAgIDxkaXYgY2xhc3M9XCJoZWFkZXJcIj5cbiAgICAgIDxzcGFuIGNsYXNzPVwidGl0bGUgdGV4dC1ib2xkXCI+e3sgdGl0bGUgfX08L3NwYW4+XG4gICAgICA8cS1idG5cbiAgICAgICAgZmxhdFxuICAgICAgICBkZW5zZVxuICAgICAgICBzaXplPVwieHNcIlxuICAgICAgICBpY29uPVwiaW5mb1wiXG4gICAgICAgIG5vLWNhcHM+XG4gICAgICAgIDxxLXRvb2x0aXA+RGV0YWNoZWQgbW9kZWxzIGFyZSBzeW5jaHJvbmljIG1vZGVscyAodHJlZXMpIHRoYXQgYXJlIG5vdCBsaW5rZWQgdG8gYW4gaW50ZXJ2aWV3LiA8YnI+VGhleSBhcmUgdXNlZCB0byBwcm9wb3NlIHRoZSBjYXRlZ29yeSBuYW1lcy9jaGlsZHJlbiB3aGVuIGVkaXRpbmcuPGJyPiBTaW5jZSB0aGV5IGFyZSBhbHNvIHRha2VuIGludG8gYWNjb3VudCBpbiB0aGUgZHluYW1pYyBtb2RlbCBnZW5lcmF0aW9uLCB0aGV5IGFsc28gYXJlIHVzZWQgdG8gZGV0ZWN0IGluY29uc2lzdGVuY2llcy5cbiAgICAgICAgPC9xLXRvb2x0aXA+XG4gICAgICA8L3EtYnRuPlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImRldGFjaGVkbW9kZWxzLWxpc3QgZmxleCBjb2x1bW5cIlxuICAgICAgICAgdi1pZj1cInByb2plY3RcIlxuICAgICAgICAgPlxuICAgICAgPERldGFjaGVkTW9kZWxSZXByZXNlbnRhdGlvblxuICAgICAgICB2LWZvcj1cIm1vZGVsIGluIHByb2plY3QuZGV0YWNoZWRtb2RlbHNcIlxuICAgICAgICA6cHJvamVjdElkPVwicHJvamVjdElkXCJcbiAgICAgICAgOm1vZGVsSWQ9XCJtb2RlbC5pZFwiXG4gICAgICAgIDprZXk9XCJtb2RlbC5pZFwiPlxuICAgICAgPC9EZXRhY2hlZE1vZGVsUmVwcmVzZW50YXRpb24+XG4gICAgPC9kaXY+XG5cbiAgICA8cS1idG5cbiAgICAgIGZsYXRcbiAgICAgIGNsYXNzPVwiZGV0YWNoZWRtb2RlbC1hZGRcIlxuICAgICAgZGVuc2VcbiAgICAgIHNpemU9XCJ4c1wiXG4gICAgICB0aXRsZT1cIkFkZCBkZXRhY2hlZCBtb2RlbFwiXG4gICAgICBAY2xpY2s9XCJhZGREZXRhY2hlZE1vZGVsKClcIlxuICAgICAgaWNvbj1cIm1kaS1wbHVzXCJcbiAgICAgIG5vLWNhcHM+XG4gICAgPC9xLWJ0bj5cblxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IHsgY29tcHV0ZWQgfSBmcm9tICd2dWUnXG5cbiAgaW1wb3J0IHR5cGUgeyBHcmFwaEluZm8gfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuICBpbXBvcnQgeyB1c2VQcm9qZWN0U3RvcmUgfSBmcm9tICdzdG9yZXMvcHJvamVjdFN0b3JlJ1xuICBpbXBvcnQgeyB1c2VJbnRlcmZhY2VTdG9yZSB9IGZyb20gJ3N0b3Jlcy9pbnRlcmZhY2UnXG5cbiAgaW1wb3J0IERldGFjaGVkTW9kZWxSZXByZXNlbnRhdGlvbiBmcm9tICcuL0RldGFjaGVkTW9kZWxSZXByZXNlbnRhdGlvbi52dWUnXG5cbiAgY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuXG4gIGNvbnN0IGlzdG9yZSA9IHVzZUludGVyZmFjZVN0b3JlKClcblxuICBjb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcbiAgICAgIHByb2plY3RJZDogc3RyaW5nLFxuICAgICAgZ2VuZXJpY0dyYXBoczogR3JhcGhJbmZvLFxuICAgICAgY3VycmVudEludGVydmlld0lkOiBzdHJpbmcsXG4gICAgICB0aXRsZT86IHN0cmluZ1xuICB9PigpXG5cbiAgY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IHAgPSBzdG9yZS5nZXRGdWxsUHJvamVjdChwcm9wcy5wcm9qZWN0SWQpXG4gICAgICByZXR1cm4gcFxuICB9KVxuXG4gIGZ1bmN0aW9uIGFkZERldGFjaGVkTW9kZWwgKCkge1xuICAgICAgY29uc3QgZGV0YWNoZWRNb2RlbCA9IHN0b3JlLmNyZWF0ZURldGFjaGVkTW9kZWwocHJvcHMucHJvamVjdElkLCBpc3RvcmUubmV3RGV0YWNoZWRNb2RlbElkKCkpXG4gICAgICBpZiAoZGV0YWNoZWRNb2RlbCkge1xuICAgICAgICAgIGlzdG9yZS5zZXRFZGl0ZWRTcGVjaWZpY1N5bmNocm9uaWNNb2RlbElkKGRldGFjaGVkTW9kZWwucHJveHkuaWQpXG4gICAgICB9XG4gICAgICByZXR1cm4gZGV0YWNoZWRNb2RlbFxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlIHNjb3BlZD5cbi5kZXRhY2hlZG1vZGVscy1jb250YWluZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICB3aWR0aDogMTAwJTtcbn1cbi5kZXRhY2hlZG1vZGVsLWFkZCB7XG4gICAgYWxpZ24taXRlbXM6IGVuZDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xufVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJtb2RlbCIsIl9jcmVhdGVFbGVtZW50QmxvY2siLCJfY3JlYXRlVk5vZGUiLCJfd2l0aE1vZGlmaWVycyIsIl9vcGVuQmxvY2siLCJfY3JlYXRlQmxvY2siLCJfY3JlYXRlVGV4dFZOb2RlIiwiX3RvRGlzcGxheVN0cmluZyIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfd2l0aEN0eCIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7QUF3Q0UsVUFBTSxRQUFRLGdCQUFBO0FBRWQsVUFBTSxTQUFTLGtCQUFBO0FBRWYsVUFBTSxRQUFRO0FBS2QsVUFBTSxRQUFRLFNBQVMsTUFBTTtBQUN6QixZQUFNLElBQUksTUFBTSxpQkFBaUIsTUFBTSxXQUFXLE1BQU0sT0FBTztBQUMvRCxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBRUQsVUFBTSxXQUFXLFNBQVM7QUFBQSxNQUN0QixNQUFPO0FBQ0gsZUFBTyxPQUFPLE9BQU8sUUFBUSxNQUFNLE1BQU0sTUFBTSxXQUFXO0FBQUEsTUFDOUQ7QUFBQSxNQUNBLElBQUssUUFBaUI7QUFDbEIsY0FBTSx1QkFBdUIsTUFBTSxXQUFXLE1BQU0sU0FBUyxNQUFNO0FBQUEsTUFDdkU7QUFBQSxJQUFBLENBQ0g7QUFFRCxhQUFTLGtCQUFtQixjQUFzQjtBQUM5QyxhQUFPLG1DQUFtQyxZQUFZO0FBQUEsSUFDMUQ7QUFFQSxhQUFTLFFBQVM7QUFDYixhQUFlLGdCQUFnQixNQUFNO0FBQ3RDLGNBQVEsSUFBSSxpQkFBaUIsRUFBRSxlQUFlLE1BQU0sT0FBTztBQUFBLElBQy9EO0FBSUEsVUFBTSxjQUE2QjtBQUFBLE1BQy9CLENBQUUsd0JBQXdCLE1BQU07QUFDNUIsaUJBQVMsUUFBUSxDQUFDLFNBQVM7QUFBQSxNQUMvQixDQUFFO0FBQUEsTUFFRixDQUFFLFVBQVUsQ0FBQ0EsV0FBVTtBQUNuQixZQUFJLE9BQU8sb0NBQW9DQSxPQUFNLE1BQU0sSUFBSTtBQUMzRCw0QkFBa0IsRUFBRTtBQUFBLFFBQ3hCO0FBQ0EsY0FBTSxvQkFBb0JBLE9BQU0sRUFBRTtBQUFBLE1BQ3RDLENBQUM7QUFBQSxJQUFBOzs7Ozs7OztzQkFuRkxDLG1CQTJCTSxPQUFBO0FBQUEsSUEzQkQsT0FBTTtBQUFBLElBQ0wsV0FBUyxPQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEsSUFDYkMsWUFVYyxPQUFBLGFBQUEsR0FBQTtBQUFBLE1BVFosTUFBSztBQUFBLE1BQ0osTUFBTSxPQUFBO0FBQUEsTUFDTixTQUFLQyxjQUFPLE9BQUEsT0FBSyxDQUFBLE1BQUEsQ0FBQTtBQUFBLElBQUEsR0FBQTtBQUFBLHVCQUNsQixNQUtzRDtBQUFBLFFBTHRERCxZQUtzRCxPQUFBO0FBQUEsVUFKcEQsT0FBTTtBQUFBLFVBQ04sTUFBQTtBQUFBLFVBQ0EsT0FBQTtBQUFBLFVBQ0EsTUFBSztBQUFBLFVBQ0osTUFBTSxPQUFBLFdBQVEsY0FBQTtBQUFBLFFBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxNQUFBLENBQUE7QUFBQTs7O0lBS1gsT0FBQSxTQUFBRSxhQUhSQyxZQVVRLE1BQUE7QUFBQSxNQUFBLEtBQUE7QUFBQSxNQVROLE9BQU07QUFBQSxNQUNOLE9BQU07QUFBQSxNQUVOLE1BQUE7QUFBQSxNQUNBLE9BQUE7QUFBQSxNQUNBLFdBQUE7QUFBQSxNQUNDLFNBQUssT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsQ0FBQSxXQUFFLE9BQUEsa0JBQWtCLE9BQUEsTUFBTSxNQUFNLEVBQUU7QUFBQSxJQUFBLEdBQUE7QUFBQSx1QkFFeEMsTUFBdUI7QUFBQSxRQUFBQyxnQkFBQUMsZ0JBQXBCLE9BQUEsT0FBTyxNQUFNLElBQUksR0FBQSxDQUFBO0FBQUEsTUFBQSxDQUFBO0FBQUE7O0lBRXRCTCxZQUV1QixPQUFBLGFBQUEsR0FBQTtBQUFBLE1BRHBCLFNBQVMsT0FBQTtBQUFBLE1BQ1QsV0FBVyxPQUFBO0FBQUEsSUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLFdBQUEsQ0FBQTtBQUFBOzs7Ozs7Ozs7Ozs7O0FDMEJoQixVQUFNLFFBQVEsZ0JBQUE7QUFFZCxVQUFNLFNBQVMsa0JBQUE7QUFFZixVQUFNLFFBQVE7QUFPZCxVQUFNLFVBQVUsU0FBUyxNQUFNO0FBQzNCLFlBQU0sSUFBSSxNQUFNLGVBQWUsTUFBTSxTQUFTO0FBQzlDLGFBQU87QUFBQSxJQUNYLENBQUM7QUFFRCxhQUFTLG1CQUFvQjtBQUN6QixZQUFNLGdCQUFnQixNQUFNLG9CQUFvQixNQUFNLFdBQVcsT0FBTyxvQkFBb0I7QUFDNUYsVUFBSSxlQUFlO0FBQ2YsZUFBTyxtQ0FBbUMsY0FBYyxNQUFNLEVBQUU7QUFBQSxNQUNwRTtBQUNBLGFBQU87QUFBQSxJQUNYOzs7Ozs7O0FBdEVPLE1BQUEsYUFBQSxFQUFBLE9BQU0sU0FBQTtBQUNILE1BQUEsYUFBQSxFQUFBLE9BQU0sa0JBQUE7OztFQVlULE9BQU07OztzQkFqQmJELG1CQXVDTSxPQUFBO0FBQUEsSUF2Q0QsT0FBTTtBQUFBLElBQ0wsS0FBSyxPQUFBO0FBQUEsSUFDTCxnQkFBYyxPQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEsSUFFbEJPLGdCQVdNLE9BWE4sWUFXTTtBQUFBLE1BVkpBLGdCQUFnRCxRQUFoRCxZQUFnREQsZ0JBQWYsT0FBQSxLQUFLLEdBQUEsQ0FBQTtBQUFBLE1BQ3RDTCxZQVFRLE1BQUE7QUFBQSxRQVBOLE1BQUE7QUFBQSxRQUNBLE9BQUE7QUFBQSxRQUNBLE1BQUs7QUFBQSxRQUNMLE1BQUs7QUFBQSxRQUNMLFdBQUE7QUFBQSxNQUFBLEdBQUE7QUFBQSx5QkFDQSxNQUNZO0FBQUEsVUFEWkEsWUFDWSxVQUFBLE1BQUE7QUFBQSxZQUFBLFNBQUFPLFFBREQsTUFBbUYsQ0FBQSxHQUFBLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBO0FBQUEsY0FBQUgsZ0JBQW5GLHVGQUFtRixFQUFBO0FBQUEsY0FBQUUsZ0JBQUksTUFBQSxNQUFBLE1BQUEsRUFBQTtBQUFBLGNBQUFGLGdCQUFBLHNFQUFrRSxFQUFBO0FBQUEsY0FBQUUsZ0JBQUksTUFBQSxNQUFBLE1BQUEsRUFBQTtBQUFBLGNBQUFGLGdCQUFBLDJIQUN4SyxFQUFBO0FBQUEsWUFBQSxFQUFBLENBQUE7QUFBQTs7Ozs7O0lBS08sT0FBQSxXQUFBRixVQUFBLEdBRFhILG1CQVNNLE9BVE4sWUFTTTtBQUFBLE9BQUFHLFVBQUEsSUFBQSxHQU5KSCxtQkFLOEJTLFVBQUEsTUFBQUMsV0FKWixPQUFBLFFBQVEsZ0JBQWMsQ0FBL0IsVUFBSzs0QkFEZE4sWUFLOEIsT0FBQSw2QkFBQSxHQUFBO0FBQUEsVUFIM0IsV0FBVyxPQUFBO0FBQUEsVUFDWCxTQUFTLE1BQU07QUFBQSxVQUNmLEtBQUssTUFBTTtBQUFBLFFBQUEsR0FBQSxNQUFBLEdBQUEsQ0FBQSxhQUFBLFNBQUEsQ0FBQTtBQUFBOztJQUloQkgsWUFTUSxNQUFBO0FBQUEsTUFSTixNQUFBO0FBQUEsTUFDQSxPQUFNO0FBQUEsTUFDTixPQUFBO0FBQUEsTUFDQSxNQUFLO0FBQUEsTUFDTCxPQUFNO0FBQUEsTUFDTCxTQUFLLHNDQUFFLE9BQUE7TUFDUixNQUFLO0FBQUEsTUFDTCxXQUFBO0FBQUEsSUFBQSxDQUFBO0FBQUE7OzsifQ==
