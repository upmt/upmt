import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { u as useQuasar } from "./use-quasar-DYrDmf2J.js";
import { a4 as defineComponent, u as useProjectStore, r as ref, C as watch, k as onMounted, a as axios, a5 as _export_sfc, a6 as createBlock, a7 as openBlock, a8 as withCtx, aa as createElementBlock } from "./index-Df3EhI8O.js";
import { P as ProjectInterviewSelection } from "./ProjectInterviewSelection-F0sQOmjK.js";
import "./QTabPanels-w7O2nTTJ.js";
import "./rtl-DDpZOXNn.js";
import "./TouchPan-6JnZjKe9.js";
import "./position-engine-BQ4QwRW5.js";
import "./QExpansionItem-C3KLIPsY.js";
import "./QChip-CgljVNog.js";
import "./format-uFo9bUB2.js";
import "./QMenu-BwrWUEip.js";
import "./QItemLabel-CyzrZWeI.js";
import "./QSplitter-C2sblO9z.js";
import "./InfoPanel-BWjSzbvl.js";
import "./QTooltip-CuvOWdCF.js";
import "./DetachedModelsRepresentation-DLeBNxTc.js";
import "./DropZone-DuenLU6H.js";
import "./ElementMenu-DO9y4S2G.js";
import "./QList-Dwk8zVYo.js";
import "./ClosePopup-f3a33tc3.js";
import "./SpecificSynchronicCategoryRepresentation-nl4yGApd.js";
import "./QPopupEdit-B2BENMlt.js";
import "./QBadge-DEJ71Q7a.js";
import "./util-Ce-O5Z6W.js";
import "./JustificationRepresentation-Bn2rTv8x.js";
import "./QSpace-CE6DvkPA.js";
import "./QSelect-B5I4aG_s.js";
import "./ColorizeIcon-CcHDpALC.js";
import "./QSlider-D6yyhLB0.js";
import "./NoteIcon-DGx7T3QL.js";
import "./CustomExpansionItem-D2q9PgR2.js";
import "./GenericDiachronicCategoriesRepresentation-wB9VOYYL.js";
import "./QToolbar-BjLu2X5k.js";
import "./ElementNameInput-Dwz02SdK.js";
import "./MomentNameInput-hWkDwx5c.js";
import "./QBtnToggle-Ckoa0nwg.js";
import "./QBtnGroup-DcHLDA4o.js";
import "./QForm-DbDao9mR.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "InitPage"
  },
  __name: "InitPage",
  props: {
    source: {
      type: String,
      default: null
    }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const $q = useQuasar();
    const store = useProjectStore();
    const project = ref(null);
    function loadSample(filename = "./examples/example.upmt") {
      $q.loading.show();
      axios.get(filename).then((response) => {
        const p = useProjectStore().importProject(response.data, filename);
        project.value = p;
        $q.loading.hide();
      }).catch((e) => {
        console.log(`Error ${e}`);
      });
    }
    watch(
      () => props.source,
      () => {
        if (props.source) {
          loadSample(props.source);
        }
      },
      { once: true }
    );
    onMounted(() => {
      if (!project.value) {
        loadSample();
        window.store = store;
        window.quasar = $q;
        console.log("Debugging store", store, "quasar", $q);
      }
    });
    const __returned__ = { props, $q, store, project, loadSample, ProjectInterviewSelection };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { key: 1 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "row fit" }, {
    default: withCtx(() => [
      $setup.project ? (openBlock(), createBlock($setup["ProjectInterviewSelection"], {
        key: 0,
        class: "col-grow",
        projectId: $setup.project.id
      }, null, 8, ["projectId"])) : (openBlock(), createElementBlock("p", _hoisted_1, " No project loaded. "))
    ]),
    _: 1
  });
}
const InitPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "InitPage.vue"]]);
export {
  InitPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSW5pdFBhZ2UtQkJ6TnlLLUwuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9wYWdlcy9Jbml0UGFnZS52dWUiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwicm93IGZpdFwiPlxuICAgIDxQcm9qZWN0SW50ZXJ2aWV3U2VsZWN0aW9uXG4gICAgICBjbGFzcz1cImNvbC1ncm93XCJcbiAgICAgIHYtaWY9XCJwcm9qZWN0XCJcbiAgICAgIDpwcm9qZWN0SWQ9XCJwcm9qZWN0LmlkXCI+XG4gICAgPC9Qcm9qZWN0SW50ZXJ2aWV3U2VsZWN0aW9uPlxuICAgIDxwIHYtZWxzZT5cbiAgICAgIE5vIHByb2plY3QgbG9hZGVkLlxuICAgIDwvcD5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuXG4gIGltcG9ydCB7IHVzZVF1YXNhciB9IGZyb20gJ3F1YXNhcidcbiAgaW1wb3J0IHsgb25Nb3VudGVkLCByZWYsIHdhdGNoIH0gZnJvbSAndnVlJ1xuICBpbXBvcnQgUHJvamVjdCBmcm9tICdzdG9yZXMvbW9kZWxzL3Byb2plY3QnXG4gIGltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG4gIGltcG9ydCBQcm9qZWN0SW50ZXJ2aWV3U2VsZWN0aW9uIGZyb20gJ2NvbXBvbmVudHMvUHJvamVjdEludGVydmlld1NlbGVjdGlvbi52dWUnXG4gIGltcG9ydCBheGlvcyBmcm9tICdheGlvcydcblxuICBkZWZpbmVPcHRpb25zKHtcbiAgICAgIG5hbWU6ICdJbml0UGFnZSdcbiAgfSlcbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICBzb3VyY2U6IHtcbiAgICAgICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICAgICAgZGVmYXVsdDogbnVsbFxuICAgICAgfVxuICB9KVxuXG4gIGNvbnN0ICRxID0gdXNlUXVhc2FyKClcblxuICBjb25zdCBzdG9yZSA9IHVzZVByb2plY3RTdG9yZSgpXG5cbiAgY29uc3QgcHJvamVjdCA9IHJlZjxQcm9qZWN0fG51bGw+KG51bGwpXG5cbiAgZnVuY3Rpb24gbG9hZFNhbXBsZSAoZmlsZW5hbWUgPSAnLi9leGFtcGxlcy9leGFtcGxlLnVwbXQnKSB7XG4gICAgICAkcS5sb2FkaW5nLnNob3coKVxuICAgICAgYXhpb3MuZ2V0KGZpbGVuYW1lKS50aGVuKChyZXNwb25zZSkgPT4ge1xuICAgICAgICAgIGNvbnN0IHAgPSB1c2VQcm9qZWN0U3RvcmUoKS5pbXBvcnRQcm9qZWN0KHJlc3BvbnNlLmRhdGEsIGZpbGVuYW1lKVxuICAgICAgICAgIHByb2plY3QudmFsdWUgPSBwXG4gICAgICAgICAgJHEubG9hZGluZy5oaWRlKClcbiAgICAgIH0pLmNhdGNoKGUgPT4ge1xuICAgICAgICAgY29uc29sZS5sb2coYEVycm9yICR7ZX1gKVxuICAgICAgfSlcbiAgfVxuXG4gIHdhdGNoKCgpID0+IHByb3BzLnNvdXJjZSxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHByb3BzLnNvdXJjZSkge1xuICAgICAgICAgICAgICAgIGxvYWRTYW1wbGUocHJvcHMuc291cmNlKVxuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7IG9uY2U6IHRydWUgfSlcblxuICBvbk1vdW50ZWQoKCkgPT4ge1xuICAgICAgaWYgKCFwcm9qZWN0LnZhbHVlKSB7XG4gICAgICAgICAgbG9hZFNhbXBsZSgpO1xuICAgICAgICAgICh3aW5kb3cgYXMgYW55KS5zdG9yZSA9IHN0b3JlO1xuICAgICAgICAgICh3aW5kb3cgYXMgYW55KS5xdWFzYXIgPSAkcTtcbiAgICAgICAgICBjb25zb2xlLmxvZyhcIkRlYnVnZ2luZyBzdG9yZVwiLCBzdG9yZSwgXCJxdWFzYXJcIiwgJHEpO1xuICAgICAgfVxuICB9KVxuPC9zY3JpcHQ+XG4iXSwibmFtZXMiOlsiX2NyZWF0ZUJsb2NrIiwiX3dpdGhDdHgiLCJfb3BlbkJsb2NrIiwiX2NyZWF0ZUVsZW1lbnRCbG9jayJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQXlCRSxVQUFNLFFBQVE7QUFPZCxVQUFNLEtBQUssVUFBQTtBQUVYLFVBQU0sUUFBUSxnQkFBQTtBQUVkLFVBQU0sVUFBVSxJQUFrQixJQUFJO0FBRXRDLGFBQVMsV0FBWSxXQUFXLDJCQUEyQjtBQUN2RCxTQUFHLFFBQVEsS0FBQTtBQUNYLFlBQU0sSUFBSSxRQUFRLEVBQUUsS0FBSyxDQUFDLGFBQWE7QUFDbkMsY0FBTSxJQUFJLGdCQUFBLEVBQWtCLGNBQWMsU0FBUyxNQUFNLFFBQVE7QUFDakUsZ0JBQVEsUUFBUTtBQUNoQixXQUFHLFFBQVEsS0FBQTtBQUFBLE1BQ2YsQ0FBQyxFQUFFLE1BQU0sQ0FBQSxNQUFLO0FBQ1gsZ0JBQVEsSUFBSSxTQUFTLENBQUMsRUFBRTtBQUFBLE1BQzNCLENBQUM7QUFBQSxJQUNMO0FBRUE7QUFBQSxNQUFNLE1BQU0sTUFBTTtBQUFBLE1BQ1osTUFBTTtBQUNGLFlBQUksTUFBTSxRQUFRO0FBQ2QscUJBQVcsTUFBTSxNQUFNO0FBQUEsUUFDM0I7QUFBQSxNQUNKO0FBQUEsTUFDQSxFQUFFLE1BQU0sS0FBQTtBQUFBLElBQUs7QUFFbkIsY0FBVSxNQUFNO0FBQ1osVUFBSSxDQUFDLFFBQVEsT0FBTztBQUNoQixtQkFBQTtBQUNDLGVBQWUsUUFBUTtBQUN2QixlQUFlLFNBQVM7QUFDekIsZ0JBQVEsSUFBSSxtQkFBbUIsT0FBTyxVQUFVLEVBQUU7QUFBQSxNQUN0RDtBQUFBLElBQ0osQ0FBQzs7Ozs7Ozs7c0JBL0REQSxZQVNTLE9BQUEsRUFBQSxPQUFBLGFBVEs7QUFBQSxJQUFTLFNBQUFDLFFBQ3JCLE1BSTRCO0FBQUEsTUFGcEIsK0JBRlJELFlBSTRCLE9BQUEsMkJBQUEsR0FBQTtBQUFBLFFBQUEsS0FBQTtBQUFBLFFBSDFCLE9BQU07QUFBQSxRQUVMLFdBQVcsT0FBQSxRQUFRO0FBQUEsTUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLFdBQUEsQ0FBQSxNQUFBRSxVQUFBLEdBRXRCQyxtQkFFSSxpQkFGTSxzQkFFVjtBQUFBLElBQUEsQ0FBQTtBQUFBOzs7OyJ9
