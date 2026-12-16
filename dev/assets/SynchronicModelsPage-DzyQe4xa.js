import { Q as QBtnToggle } from "./QBtnToggle-BQogkmkS.js";
import { Q as QToolbar } from "./QToolbar-CwfoiNrM.js";
import { W as defineComponent, X as useProjectStore, r as ref, b as computed, ai as groupBy, _ as _export_sfc, Z as createBlock, a1 as createCommentVNode, $ as openBlock, a0 as withCtx, a5 as createVNode, a3 as createElementBlock, aj as QCard, ak as QCardSection, Q as QBtn, a9 as createTextVNode, a6 as Fragment, a7 as renderList, ah as createBaseVNode, aa as toDisplayString, al as normalizeClass } from "./index-CJavRn58.js";
import { Q as QPage } from "./QPage-CIeNDNm4.js";
import { S as SpecificSynchronicCategoryRepresentation, G as GenericCategoriesOverview } from "./SpecificSynchronicCategoryRepresentation-BvnizOGr.js";
import "./QBtnGroup-DIFjvdhN.js";
import "./QTooltip-D3QMMCMD.js";
import "./format-BICxIg1m.js";
import "./DropZone-C1WgZp5d.js";
import "./QSlider-D4_zxOga.js";
import "./QList-RP3fj-pp.js";
import "./QBadge-EthuHJfP.js";
import "./ClosePopup-DDPYsAL0.js";
import "./util-rvmh5LX8.js";
import "./QSpace-DTf9VNg1.js";
import "./ElementMenu-CyRdg-eu.js";
import "./QSelect-B6x_swbm.js";
import "./QItemLabel-m8EnooTs.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "SynchronicModelsPage"
  },
  __name: "SynchronicModelsPage",
  props: {
    projectId: {
      type: String,
      default: ""
    }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const store = useProjectStore();
    const layout = ref("horizontal");
    const project = computed(() => {
      if (props.projectId) {
        store.activateProject(props.projectId);
        const p = store.getFullProject(props.projectId);
        return p;
      } else {
        return null;
      }
    });
    const genericGraphs = computed(() => store.getGenericSynchronicGraphs(props.projectId));
    const definedModels = computed(() => {
      const models = store.getSpecificSynchronicModels(props.projectId).filter((model) => model.categories.length);
      const moments = Object.fromEntries(store.getMomentsByProject(props.projectId).map((moment) => [moment.id, moment]));
      const detachedModels = models.filter((model) => model.detachedModelId);
      const interviewModels = groupBy(
        models.filter((model) => model.momentId).map((model) => {
          const interview = store.getInterviewByMoment(model.momentId);
          return {
            model,
            moment: moments[model.momentId],
            interview,
            interviewLabel: interview?.label ?? ""
          };
        }),
        "interviewLabel"
      );
      return {
        interviews: Object.entries(interviewModels),
        detached: detachedModels
      };
    });
    const __returned__ = { props, store, layout, project, genericGraphs, definedModels, GenericCategoriesOverview, SpecificSynchronicCategoryRepresentation };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "interview-models" };
const _hoisted_2 = { class: "detached-model" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return $setup.project ? (openBlock(), createBlock(QPage, {
    key: 0,
    class: "column"
  }, {
    default: withCtx(() => [
      createVNode(QToolbar, { class: "print-removed" }, {
        default: withCtx(() => [
          createVNode(QBtnToggle, {
            size: "xs",
            modelValue: $setup.layout,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.layout = $event),
            options: [
              { icon: "mdi-pan-horizontal", value: "horizontal" },
              { icon: "mdi-pan-vertical", value: "vertical" }
            ]
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }),
      createVNode(QCard, { class: "q-pa-md print-nobreak" }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "bg-secondary" }, {
            default: withCtx(() => [
              createVNode(QBtn, { "no-caps": "" }, {
                default: withCtx(() => [..._cache[1] || (_cache[1] = [
                  createTextVNode("Generic model", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode($setup["GenericCategoriesOverview"], {
            class: "genericmodel",
            projectId: $props.projectId,
            currentInterviewId: "",
            layout: $setup.layout,
            categories: $setup.genericGraphs.categories
          }, null, 8, ["projectId", "layout", "categories"])
        ]),
        _: 1
      }),
      (openBlock(true), createElementBlock(Fragment, null, renderList($setup.definedModels.interviews, ([interviewLabel, modelInfos]) => {
        return openBlock(), createBlock(QCard, {
          class: "q-pa-md",
          key: interviewLabel
        }, {
          default: withCtx(() => [
            createVNode(QCardSection, { class: "bg-secondary" }, {
              default: withCtx(() => [
                createVNode(QBtn, {
                  "no-caps": "",
                  to: { name: "project", query: { tab: interviewLabel } }
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(interviewLabel), 1)
                  ]),
                  _: 2
                }, 1032, ["to"])
              ]),
              _: 2
            }, 1024),
            createBaseVNode("div", _hoisted_1, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(modelInfos, (modelInfo) => {
                return openBlock(), createBlock(QCard, {
                  class: "moment-model q-pa-md q-pt-lg print-nobreak",
                  key: modelInfo.model.id
                }, {
                  default: withCtx(() => [
                    createVNode(QCardSection, { class: "bg-primary" }, {
                      default: withCtx(() => [
                        createVNode(QBtn, {
                          "no-caps": "",
                          to: { name: "project", query: { tab: interviewLabel } },
                          icon: "mdi-alpha-d-box-outline"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(modelInfo.moment.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["to"])
                      ]),
                      _: 2
                    }, 1024),
                    createBaseVNode("div", {
                      class: normalizeClass(["specificsynchronicmodel-categories", $setup.layout])
                    }, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(modelInfo.model.categories, (c) => {
                        return openBlock(), createBlock($setup["SpecificSynchronicCategoryRepresentation"], {
                          key: c.id,
                          isGeneric: false,
                          layout: $setup.layout,
                          hideJustifications: false,
                          categoryId: c.id
                        }, null, 8, ["layout", "categoryId"]);
                      }), 128))
                    ], 2)
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ])
          ]),
          _: 2
        }, 1024);
      }), 128)),
      $setup.definedModels.detached.length ? (openBlock(), createBlock(QCard, {
        key: 0,
        class: "q-pa-md row"
      }, {
        default: withCtx(() => [
          createVNode(QCardSection, { class: "bg-secondary" }, {
            default: withCtx(() => [
              createVNode(QBtn, { "no-caps": "" }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode("Detached models", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          }),
          (openBlock(true), createElementBlock(Fragment, null, renderList($setup.definedModels.detached, (model) => {
            return openBlock(), createBlock(QCard, {
              key: model.id
            }, {
              default: withCtx(() => [
                createVNode(QCardSection, { class: "bg-primary" }, {
                  default: withCtx(() => [
                    createVNode(QBtn, null, {
                      default: withCtx(() => [
                        _cache[3] || (_cache[3] = createTextVNode("Detached model ", -1)),
                        createBaseVNode("strong", null, toDisplayString(model.name), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024),
                createBaseVNode("div", _hoisted_2, [
                  createVNode(QBtn, {
                    "no-caps": "",
                    icon: "mdi-alpha-s-box-outline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(model.name), 1)
                    ]),
                    _: 2
                  }, 1024),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(model.categories, (c) => {
                    return openBlock(), createBlock($setup["SpecificSynchronicCategoryRepresentation"], {
                      key: c.id,
                      isGeneric: false,
                      layout: $setup.layout,
                      hideJustifications: false,
                      categoryId: c.id
                    }, null, 8, ["layout", "categoryId"]);
                  }), 128))
                ])
              ]),
              _: 2
            }, 1024);
          }), 128))
        ]),
        _: 1
      })) : createCommentVNode("", true)
    ]),
    _: 1
  })) : createCommentVNode("", true);
}
const SynchronicModelsPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-93357573"], ["__file", "SynchronicModelsPage.vue"]]);
export {
  SynchronicModelsPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiU3luY2hyb25pY01vZGVsc1BhZ2UtRHp5UWU0eGEuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9wYWdlcy9TeW5jaHJvbmljTW9kZWxzUGFnZS52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8cS1wYWdlXG4gICAgdi1pZj1cInByb2plY3RcIlxuICAgIGNsYXNzPVwiY29sdW1uXCI+XG5cbiAgICA8cS10b29sYmFyXG4gICAgICBjbGFzcz1cInByaW50LXJlbW92ZWRcIj5cbiAgICAgIDxxLWJ0bi10b2dnbGVcbiAgICAgICAgc2l6ZT1cInhzXCJcbiAgICAgICAgdi1tb2RlbD1cImxheW91dFwiXG4gICAgICAgIDpvcHRpb25zPVwiWyB7IGljb246ICdtZGktcGFuLWhvcml6b250YWwnLCB2YWx1ZTogJ2hvcml6b250YWwnIH0sXG4gICAgICAgICAgICAgICAgICB7IGljb246ICdtZGktcGFuLXZlcnRpY2FsJywgdmFsdWU6ICd2ZXJ0aWNhbCcgfSBdXCI+XG4gICAgICA8L3EtYnRuLXRvZ2dsZT5cbiAgICA8L3EtdG9vbGJhcj5cblxuICAgIDxxLWNhcmRcbiAgICAgIGNsYXNzPVwicS1wYS1tZCBwcmludC1ub2JyZWFrXCI+XG5cbiAgICAgIDxxLWNhcmQtc2VjdGlvblxuICAgICAgICBjbGFzcz1cImJnLXNlY29uZGFyeVwiPlxuICAgICAgICA8cS1idG4gbm8tY2Fwcz5HZW5lcmljIG1vZGVsPC9xLWJ0bj5cbiAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG5cbiAgICAgIDxHZW5lcmljQ2F0ZWdvcmllc092ZXJ2aWV3XG4gICAgICAgIGNsYXNzPVwiZ2VuZXJpY21vZGVsXCJcbiAgICAgICAgOnByb2plY3RJZD1cInByb2plY3RJZFwiXG4gICAgICAgIGN1cnJlbnRJbnRlcnZpZXdJZD1cIlwiXG4gICAgICAgIDpsYXlvdXQ9XCJsYXlvdXRcIlxuICAgICAgICA6Y2F0ZWdvcmllcz1cImdlbmVyaWNHcmFwaHMuY2F0ZWdvcmllc1wiXG4gICAgICAgIC8+XG5cbiAgICA8L3EtY2FyZD5cblxuICAgIDxxLWNhcmRcbiAgICAgIHYtZm9yPVwiWyBpbnRlcnZpZXdMYWJlbCwgbW9kZWxJbmZvcyBdIGluIGRlZmluZWRNb2RlbHMuaW50ZXJ2aWV3c1wiXG4gICAgICBjbGFzcz1cInEtcGEtbWRcIlxuICAgICAgOmtleT1cImludGVydmlld0xhYmVsXCJcbiAgICAgID5cblxuICAgICAgPHEtY2FyZC1zZWN0aW9uXG4gICAgICAgIGNsYXNzPVwiYmctc2Vjb25kYXJ5XCI+XG4gICAgICAgIDxxLWJ0blxuICAgICAgICAgIG5vLWNhcHNcbiAgICAgICAgICA6dG89XCJ7IG5hbWU6ICdwcm9qZWN0JywgcXVlcnk6IHsgdGFiOiBpbnRlcnZpZXdMYWJlbCB9IH1cIj57eyBpbnRlcnZpZXdMYWJlbCB9fTwvcS1idG4+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiaW50ZXJ2aWV3LW1vZGVsc1wiPlxuICAgICAgICA8cS1jYXJkIGNsYXNzPVwibW9tZW50LW1vZGVsIHEtcGEtbWQgcS1wdC1sZyBwcmludC1ub2JyZWFrXCJcbiAgICAgICAgICAgICAgICB2LWZvcj1cIm1vZGVsSW5mbyBpbiBtb2RlbEluZm9zXCJcbiAgICAgICAgICAgICAgICA6a2V5PVwibW9kZWxJbmZvLm1vZGVsLmlkXCI+XG4gICAgICAgICAgPHEtY2FyZC1zZWN0aW9uXG4gICAgICAgICAgICBjbGFzcz1cImJnLXByaW1hcnlcIj5cbiAgICAgICAgICAgIDxxLWJ0biBuby1jYXBzXG4gICAgICAgICAgICAgICAgICAgOnRvPVwieyBuYW1lOiAncHJvamVjdCcsIHF1ZXJ5OiB7IHRhYjogaW50ZXJ2aWV3TGFiZWwgfSB9XCJcbiAgICAgICAgICAgICAgICAgICBpY29uPVwibWRpLWFscGhhLWQtYm94LW91dGxpbmVcIj57eyBtb2RlbEluZm8ubW9tZW50Lm5hbWUgfX08L3EtYnRuPlxuICAgICAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNwZWNpZmljc3luY2hyb25pY21vZGVsLWNhdGVnb3JpZXNcIlxuICAgICAgICAgICAgICAgOmNsYXNzPVwibGF5b3V0XCJcbiAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgIDxTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICAgIHYtZm9yPVwiYyBpbiBtb2RlbEluZm8ubW9kZWwuY2F0ZWdvcmllc1wiXG4gICAgICAgICAgICAgIDprZXk9XCJjLmlkXCJcbiAgICAgICAgICAgICAgOmlzR2VuZXJpYz1cImZhbHNlXCJcbiAgICAgICAgICAgICAgOmxheW91dD1cImxheW91dFwiXG4gICAgICAgICAgICAgIDpoaWRlSnVzdGlmaWNhdGlvbnM9XCJmYWxzZVwiXG4gICAgICAgICAgICAgIDpjYXRlZ29yeUlkPVwiYy5pZFwiIC8+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvcS1jYXJkPlxuICAgICAgPC9kaXY+XG5cbiAgICA8L3EtY2FyZD5cblxuICAgIDxxLWNhcmRcbiAgICAgIHYtaWY9XCJkZWZpbmVkTW9kZWxzLmRldGFjaGVkLmxlbmd0aFwiXG4gICAgICBjbGFzcz1cInEtcGEtbWQgcm93XCJcbiAgICAgID5cblxuICAgICAgPHEtY2FyZC1zZWN0aW9uXG4gICAgICAgIGNsYXNzPVwiYmctc2Vjb25kYXJ5XCI+XG4gICAgICAgIDxxLWJ0biBuby1jYXBzPkRldGFjaGVkIG1vZGVsczwvcS1idG4+XG4gICAgICA8L3EtY2FyZC1zZWN0aW9uPlxuXG4gICAgICA8cS1jYXJkXG4gICAgICAgIHYtZm9yPVwibW9kZWwgaW4gZGVmaW5lZE1vZGVscy5kZXRhY2hlZFwiXG4gICAgICAgIDprZXk9XCJtb2RlbC5pZFwiXG4gICAgICAgID5cbiAgICAgICAgPHEtY2FyZC1zZWN0aW9uXG4gICAgICAgICAgY2xhc3M9XCJiZy1wcmltYXJ5XCI+XG4gICAgICAgICAgPHEtYnRuPkRldGFjaGVkIG1vZGVsIDxzdHJvbmc+e3sgbW9kZWwubmFtZSB9fTwvc3Ryb25nPjwvcS1idG4+XG4gICAgICAgIDwvcS1jYXJkLXNlY3Rpb24+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZXRhY2hlZC1tb2RlbFwiPlxuICAgICAgICAgIDxxLWJ0biBuby1jYXBzIGljb249XCJtZGktYWxwaGEtcy1ib3gtb3V0bGluZVwiPnt7IG1vZGVsLm5hbWUgfX08L3EtYnRuPlxuICAgICAgICAgIDxTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uXG4gICAgICAgICAgICB2LWZvcj1cImMgaW4gbW9kZWwuY2F0ZWdvcmllc1wiXG4gICAgICAgICAgICA6a2V5PVwiYy5pZFwiXG4gICAgICAgICAgICA6aXNHZW5lcmljPVwiZmFsc2VcIlxuICAgICAgICAgICAgOmxheW91dD1cImxheW91dFwiXG4gICAgICAgICAgICA6aGlkZUp1c3RpZmljYXRpb25zPVwiZmFsc2VcIlxuICAgICAgICAgICAgOmNhdGVnb3J5SWQ9XCJjLmlkXCIgLz5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3EtY2FyZD5cbiAgICA8L3EtY2FyZD5cblxuICA8L3EtcGFnZT5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5cbiAgaW1wb3J0IHsgY29tcHV0ZWQsIHJlZiB9IGZyb20gJ3Z1ZSdcbiAgLy8gIGltcG9ydCB7IHN0b3JlVG9SZWZzIH0gZnJvbSAncGluaWEnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCBHZW5lcmljQ2F0ZWdvcmllc092ZXJ2aWV3IGZyb20gJ2NvbXBvbmVudHMvR2VuZXJpY0NhdGVnb3JpZXNPdmVydmlldy52dWUnXG4gIGltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNDYXRlZ29yeVJlcHJlc2VudGF0aW9uIGZyb20gJ2NvbXBvbmVudHMvU3BlY2lmaWNTeW5jaHJvbmljQ2F0ZWdvcnlSZXByZXNlbnRhdGlvbi52dWUnXG4gIGltcG9ydCBTcGVjaWZpY1N5bmNocm9uaWNNb2RlbCBmcm9tICdzdG9yZXMvbW9kZWxzL3NwZWNpZmljc3luY2hyb25pY21vZGVsJ1xuICBpbXBvcnQgTW9tZW50IGZyb20gJ3N0b3Jlcy9tb2RlbHMvbW9tZW50J1xuICBpbXBvcnQgSW50ZXJ2aWV3IGZyb20gJ3N0b3Jlcy9tb2RlbHMvaW50ZXJ2aWV3J1xuICBpbXBvcnQgeyBncm91cEJ5IH0gZnJvbSAnc3RvcmVzL3V0aWwnXG5cbiAgdHlwZSBNb2RlbEluZm8gPSB7XG4gICAgICBtb2RlbDogU3BlY2lmaWNTeW5jaHJvbmljTW9kZWwsXG4gICAgICBtb21lbnQ6IE1vbWVudCxcbiAgICAgIGludGVydmlldzogSW50ZXJ2aWV3LFxuICAgICAgaW50ZXJ2aWV3TGFiZWw6IHN0cmluZ1xuICB9XG5cbiAgZGVmaW5lT3B0aW9ucyh7XG4gICAgICBuYW1lOiAnU3luY2hyb25pY01vZGVsc1BhZ2UnXG4gIH0pXG5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICBwcm9qZWN0SWQ6IHtcbiAgICAgICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICAgICAgZGVmYXVsdDogXCJcIlxuICAgICAgfVxuICB9KVxuXG4gIGNvbnN0IHN0b3JlID0gdXNlUHJvamVjdFN0b3JlKClcblxuICBjb25zdCBsYXlvdXQgPSByZWYoJ2hvcml6b250YWwnKVxuXG4gIGNvbnN0IHByb2plY3QgPSBjb21wdXRlZCgoKSA9PiB7XG4gICAgICBpZiAocHJvcHMucHJvamVjdElkKSB7XG4gICAgICAgICAgc3RvcmUuYWN0aXZhdGVQcm9qZWN0KHByb3BzLnByb2plY3RJZClcbiAgICAgICAgICBjb25zdCBwID0gc3RvcmUuZ2V0RnVsbFByb2plY3QocHJvcHMucHJvamVjdElkKVxuICAgICAgICAgIHJldHVybiBwXG4gICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBudWxsXG4gICAgICB9XG4gIH0pXG5cbiAgY29uc3QgZ2VuZXJpY0dyYXBocyA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmdldEdlbmVyaWNTeW5jaHJvbmljR3JhcGhzKHByb3BzLnByb2plY3RJZCkpXG5cbiAgLyogUmV0dXJuIGEgbGlzdCBvZiBkZWZpbmVkIG1vZGVscyBhcyBhbiBvYmplY3QgeyBpbnRlcnZpZXdzOiBbIGludGVydmlld05hbWU6IFtdIF0sIGRldGFjaGVkOiBbIF0gfVxuICAgKi9cbiAgY29uc3QgZGVmaW5lZE1vZGVscyA9IGNvbXB1dGVkKCgpID0+IHtcbiAgICAgIGNvbnN0IG1vZGVscyA9IHN0b3JlLmdldFNwZWNpZmljU3luY2hyb25pY01vZGVscyhwcm9wcy5wcm9qZWN0SWQpLmZpbHRlcihtb2RlbCA9PiBtb2RlbC5jYXRlZ29yaWVzLmxlbmd0aClcblxuICAgICAgY29uc3QgbW9tZW50cyA9IE9iamVjdC5mcm9tRW50cmllcyhzdG9yZS5nZXRNb21lbnRzQnlQcm9qZWN0KHByb3BzLnByb2plY3RJZCkubWFwKG1vbWVudCA9PiBbIG1vbWVudC5pZCwgbW9tZW50IF0pKVxuXG4gICAgICBjb25zdCBkZXRhY2hlZE1vZGVscyA9IG1vZGVscy5maWx0ZXIobW9kZWwgPT4gbW9kZWwuZGV0YWNoZWRNb2RlbElkKVxuICAgICAgY29uc3QgaW50ZXJ2aWV3TW9kZWxzID0gZ3JvdXBCeShtb2RlbHNcbiAgICAgICAgICAuZmlsdGVyKG1vZGVsID0+IG1vZGVsLm1vbWVudElkKVxuICAgICAgICAgIC5tYXAobW9kZWwgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBpbnRlcnZpZXcgPSBzdG9yZS5nZXRJbnRlcnZpZXdCeU1vbWVudChtb2RlbC5tb21lbnRJZClcbiAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgIG1vZGVsLFxuICAgICAgICAgICAgICAgICAgbW9tZW50OiBtb21lbnRzW21vZGVsLm1vbWVudElkXSxcbiAgICAgICAgICAgICAgICAgIGludGVydmlldzogaW50ZXJ2aWV3LFxuICAgICAgICAgICAgICAgICAgaW50ZXJ2aWV3TGFiZWw6IGludGVydmlldz8ubGFiZWwgPz8gXCJcIlxuICAgICAgICAgICAgICB9IGFzIE1vZGVsSW5mb1xuICAgICAgICAgIH0pLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnaW50ZXJ2aWV3TGFiZWwnKVxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBpbnRlcnZpZXdzOiBPYmplY3QuZW50cmllcyhpbnRlcnZpZXdNb2RlbHMpLFxuICAgICAgICAgIGRldGFjaGVkOiBkZXRhY2hlZE1vZGVsc1xuICAgICAgfVxuICB9KVxuPC9zY3JpcHQ+XG48c3R5bGUgc2NvcGVkPlxuICAuc3BlY2lmaWNzeW5jaHJvbmljbW9kZWwtY2F0ZWdvcmllcyB7XG4gICAgICBkaXNwbGF5OiAgZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cbiAgLnNwZWNpZmljc3luY2hyb25pY21vZGVsLWNhdGVnb3JpZXMudmVydGljYWwge1xuICAgICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgfVxuICAuZ2VuZXJpY21vZGVsIHtcbiAgICAtLW92ZXJ2aWV3LWhlaWdodDogMjRweDtcbiAgICAtLW92ZXJ2aWV3LXdpZHRoOiAxMDBweDtcbiAgICAtLW92ZXJ2aWV3LWZvbnQtc2l6ZTogMTJweDtcbiAgfVxuPC9zdHlsZT5cbiJdLCJuYW1lcyI6WyJfb3BlbkJsb2NrIiwiX2NyZWF0ZUJsb2NrIiwiX2NyZWF0ZVZOb2RlIiwiX3dpdGhDdHgiLCJfY3JlYXRlVGV4dFZOb2RlIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9GcmFnbWVudCIsIl9yZW5kZXJMaXN0IiwiX3RvRGlzcGxheVN0cmluZyIsIl9jcmVhdGVFbGVtZW50Vk5vZGUiLCJfbm9ybWFsaXplQ2xhc3MiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFpSUUsVUFBTSxRQUFRO0FBT2QsVUFBTSxRQUFRLGdCQUFBO0FBRWQsVUFBTSxTQUFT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
