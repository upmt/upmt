import { Q as QPage } from "./QPage-CR9VtaE4.js";
import { a4 as defineComponent, bx as useRouter, r as ref, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, af as createVNode, a8 as withCtx, au as createBaseVNode, $ as QIcon, ak as toDisplayString, W as QBtn, aw as QCard, u as useProjectStore, e as computed, C as watch, a6 as createBlock, a9 as createCommentVNode } from "./index-Df3EhI8O.js";
import { I as InterviewCreateDialog, D as DiachronicViewLayout } from "./DiachronicViewLayout-6Qr3nVX-.js";
import { u as useDiachronicI18n } from "./useDiachronicI18n-DFhtIrJ8.js";
import "./QSplitter-C2sblO9z.js";
import "./TouchPan-6JnZjKe9.js";
import "./position-engine-BQ4QwRW5.js";
import "./util-Ce-O5Z6W.js";
import "./useSharedGenericGraphs-QJcwFXqg.js";
import "./DetachedModelsRepresentation-DLeBNxTc.js";
import "./QTooltip-CuvOWdCF.js";
import "./DropZone-DuenLU6H.js";
import "./ElementMenu-DO9y4S2G.js";
import "./QMenu-BwrWUEip.js";
import "./QList-Dwk8zVYo.js";
import "./ClosePopup-f3a33tc3.js";
import "./QPopupEdit-B2BENMlt.js";
import "./QSpace-CE6DvkPA.js";
import "./CustomExpansionItem-D2q9PgR2.js";
import "./use-quasar-DYrDmf2J.js";
import "./QBadge-DEJ71Q7a.js";
import "./QForm-DbDao9mR.js";
import "./useSynchronicMutations-CnEETnbP.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewsListView"
  },
  __name: "InterviewsListView",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const router = useRouter();
    const { t } = useDiachronicI18n();
    const createDialogOpen = ref(false);
    function openInterview(interviewId) {
      void router.push({
        name: "interview-detail",
        params: {
          projectId: props.projectId,
          interviewId
        }
      });
    }
    const __returned__ = { props, router, t, createDialogOpen, openInterview, InterviewCreateDialog };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
const _hoisted_1 = { class: "interviews-empty-root column fit flex-center q-pa-xl" };
const _hoisted_2 = { class: "text-subtitle1 text-weight-bold text-grey-9 q-mb-xs" };
const _hoisted_3 = { class: "text-body2 text-grey-7 q-mb-md" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(QCard, {
      flat: "",
      bordered: "",
      class: "empty-state-card q-pa-lg text-center"
    }, {
      default: withCtx(() => [
        createVNode(QIcon, {
          name: "mdi-comment-text-multiple-outline",
          size: "42px",
          color: "primary",
          class: "q-mb-sm"
        }),
        createBaseVNode("div", _hoisted_2, toDisplayString($setup.t("diachronicViews.interviews.title")), 1),
        createBaseVNode("div", _hoisted_3, toDisplayString($setup.t("diachronicViews.interviews.emptyList")), 1),
        createVNode(QBtn, {
          unelevated: "",
          "no-caps": "",
          color: "primary",
          icon: "mdi-plus",
          label: $setup.t("diachronicViews.interviews.addInterview"),
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.createDialogOpen = true)
        }, null, 8, ["label"])
      ]),
      _: 1
    }),
    createVNode($setup["InterviewCreateDialog"], {
      modelValue: $setup.createDialogOpen,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.createDialogOpen = $event),
      "project-id": $props.projectId,
      onCreated: $setup.openInterview
    }, null, 8, ["modelValue", "project-id"])
  ]);
}
const InterviewsListView = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-187da10e"], ["__file", "InterviewsListView.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    name: "InterviewsListPage"
  },
  __name: "InterviewsListPage",
  props: {
    projectId: {}
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    const router = useRouter();
    const store = useProjectStore();
    const project = computed(() => store.activateProject(props.projectId));
    const firstInterviewId = computed(() => {
      if (!project.value) return "";
      return store.getInterviewsByProject(props.projectId)[0]?.id ?? "";
    });
    watch(
      [() => props.projectId, firstInterviewId],
      ([pid, firstId]) => {
        if (pid && firstId) {
          void router.replace({
            name: "interview-detail",
            params: { projectId: pid, interviewId: firstId }
          });
        }
      },
      { immediate: true }
    );
    const __returned__ = { props, router, store, project, firstInterviewId, DiachronicViewLayout, InterviewsListView };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createBlock(QPage, { class: "fit" }, {
    default: withCtx(() => [
      $setup.project && !$setup.firstInterviewId ? (openBlock(), createBlock($setup["DiachronicViewLayout"], {
        key: 0,
        "project-id": $props.projectId
      }, {
        default: withCtx(() => [
          createVNode($setup["InterviewsListView"], { "project-id": $props.projectId }, null, 8, ["project-id"])
        ]),
        _: 1
      }, 8, ["project-id"])) : createCommentVNode("", true)
    ]),
    _: 1
  });
}
const InterviewsListPage = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "InterviewsListPage.vue"]]);
export {
  InterviewsListPage as default
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSW50ZXJ2aWV3c0xpc3RQYWdlLURXNU9Zb1hlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tcG9uZW50cy9kaWFjaHJvbmljL0ludGVydmlld3NMaXN0Vmlldy52dWUiLCIuLi8uLi8uLi9zcmMvcGFnZXMvSW50ZXJ2aWV3c0xpc3RQYWdlLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDwhLS1cbiAgICBFbXB0eS1zdGF0ZSBmYWxsYmFjayBmb3IgYC9pbnRlcnZpZXdzLzpwcm9qZWN0SWRgIHdoZW4gYSBwcm9qZWN0IGhhcyBub1xuICAgIGludGVydmlld3MgeWV0IChwcm9qZWN0cyB3aXRoIGF0IGxlYXN0IG9uZSBpbnRlcnZpZXcgcmVkaXJlY3QgaW1tZWRpYXRlbHlcbiAgICB0byB0aGVpciBmaXJzdCBpbnRlcnZpZXcgd29ya3NwYWNlIHZpYSBgSW50ZXJ2aWV3c0xpc3RQYWdlLnZ1ZWApLlxuICAtLT5cbiAgPGRpdiBjbGFzcz1cImludGVydmlld3MtZW1wdHktcm9vdCBjb2x1bW4gZml0IGZsZXgtY2VudGVyIHEtcGEteGxcIj5cbiAgICA8cS1jYXJkIGZsYXQgYm9yZGVyZWQgY2xhc3M9XCJlbXB0eS1zdGF0ZS1jYXJkIHEtcGEtbGcgdGV4dC1jZW50ZXJcIj5cbiAgICAgIDxxLWljb25cbiAgICAgICAgbmFtZT1cIm1kaS1jb21tZW50LXRleHQtbXVsdGlwbGUtb3V0bGluZVwiXG4gICAgICAgIHNpemU9XCI0MnB4XCJcbiAgICAgICAgY29sb3I9XCJwcmltYXJ5XCJcbiAgICAgICAgY2xhc3M9XCJxLW1iLXNtXCJcbiAgICAgIC8+XG4gICAgICA8ZGl2IGNsYXNzPVwidGV4dC1zdWJ0aXRsZTEgdGV4dC13ZWlnaHQtYm9sZCB0ZXh0LWdyZXktOSBxLW1iLXhzXCI+XG4gICAgICAgIHt7IHQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLnRpdGxlJykgfX1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInRleHQtYm9keTIgdGV4dC1ncmV5LTcgcS1tYi1tZFwiPlxuICAgICAgICB7eyB0KCdkaWFjaHJvbmljVmlld3MuaW50ZXJ2aWV3cy5lbXB0eUxpc3QnKSB9fVxuICAgICAgPC9kaXY+XG4gICAgICA8cS1idG5cbiAgICAgICAgdW5lbGV2YXRlZFxuICAgICAgICBuby1jYXBzXG4gICAgICAgIGNvbG9yPVwicHJpbWFyeVwiXG4gICAgICAgIGljb249XCJtZGktcGx1c1wiXG4gICAgICAgIDpsYWJlbD1cInQoJ2RpYWNocm9uaWNWaWV3cy5pbnRlcnZpZXdzLmFkZEludGVydmlldycpXCJcbiAgICAgICAgQGNsaWNrPVwiY3JlYXRlRGlhbG9nT3BlbiA9IHRydWVcIlxuICAgICAgLz5cbiAgICA8L3EtY2FyZD5cblxuICAgIDxJbnRlcnZpZXdDcmVhdGVEaWFsb2dcbiAgICAgIHYtbW9kZWw9XCJjcmVhdGVEaWFsb2dPcGVuXCJcbiAgICAgIDpwcm9qZWN0LWlkPVwicHJvamVjdElkXCJcbiAgICAgIEBjcmVhdGVkPVwib3BlbkludGVydmlld1wiXG4gICAgLz5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgcmVmIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAndnVlLXJvdXRlcidcbmltcG9ydCB7IHVzZURpYWNocm9uaWNJMThuIH0gZnJvbSAnc3JjL2NvbXBvc2FibGVzL3VzZURpYWNocm9uaWNJMThuJ1xuaW1wb3J0IEludGVydmlld0NyZWF0ZURpYWxvZyBmcm9tICcuL0ludGVydmlld0NyZWF0ZURpYWxvZy52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnSW50ZXJ2aWV3c0xpc3RWaWV3J1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBY3RpdmUgzrxQTVQgcHJvamVjdCBpZGVudGlmaWVyLiAqL1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xufT4oKVxuXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3QgeyB0IH0gPSB1c2VEaWFjaHJvbmljSTE4bigpXG5cbmNvbnN0IGNyZWF0ZURpYWxvZ09wZW4gPSByZWYoZmFsc2UpXG5cbmZ1bmN0aW9uIG9wZW5JbnRlcnZpZXcgKGludGVydmlld0lkOiBzdHJpbmcpOiB2b2lkIHtcbiAgdm9pZCByb3V0ZXIucHVzaCh7XG4gICAgbmFtZTogJ2ludGVydmlldy1kZXRhaWwnLFxuICAgIHBhcmFtczoge1xuICAgICAgcHJvamVjdElkOiBwcm9wcy5wcm9qZWN0SWQsXG4gICAgICBpbnRlcnZpZXdJZFxuICAgIH1cbiAgfSlcbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgc2NvcGVkPlxuLmludGVydmlld3MtZW1wdHktcm9vdCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmE7XG4gIGhlaWdodDogY2FsYygxMDB2aCAtIDUwcHgpO1xufVxuXG4uZW1wdHktc3RhdGUtY2FyZCB7XG4gIG1heC13aWR0aDogNDIwcHg7XG4gIHdpZHRoOiAxMDAlO1xuICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICBib3JkZXItY29sb3I6ICNlMmU4ZjA7XG4gIGJhY2tncm91bmQ6ICNmZmZmZmY7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8cS1wYWdlIGNsYXNzPVwiZml0XCI+XG4gICAgPERpYWNocm9uaWNWaWV3TGF5b3V0XG4gICAgICB2LWlmPVwicHJvamVjdCAmJiAhZmlyc3RJbnRlcnZpZXdJZFwiXG4gICAgICA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiXG4gICAgPlxuICAgICAgPEludGVydmlld3NMaXN0VmlldyA6cHJvamVjdC1pZD1cInByb2plY3RJZFwiIC8+XG4gICAgPC9EaWFjaHJvbmljVmlld0xheW91dD5cbiAgPC9xLXBhZ2U+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHsgY29tcHV0ZWQsIHdhdGNoIH0gZnJvbSAndnVlJ1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAndnVlLXJvdXRlcidcbmltcG9ydCB7IHVzZVByb2plY3RTdG9yZSB9IGZyb20gJ3N0b3Jlcy9wcm9qZWN0U3RvcmUnXG5pbXBvcnQgRGlhY2hyb25pY1ZpZXdMYXlvdXQgZnJvbSAnY29tcG9uZW50cy9kaWFjaHJvbmljL0RpYWNocm9uaWNWaWV3TGF5b3V0LnZ1ZSdcbmltcG9ydCBJbnRlcnZpZXdzTGlzdFZpZXcgZnJvbSAnY29tcG9uZW50cy9kaWFjaHJvbmljL0ludGVydmlld3NMaXN0Vmlldy52dWUnXG5cbmRlZmluZU9wdGlvbnMoe1xuICBuYW1lOiAnSW50ZXJ2aWV3c0xpc3RQYWdlJ1xufSlcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG4gIC8qKiBBY3RpdmUgzrxQTVQgcHJvamVjdCBpZGVudGlmaWVyIGZyb20gcm91dGUgcGFyYW1zLiAqL1xuICBwcm9qZWN0SWQ6IHN0cmluZ1xufT4oKVxuXG5jb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxuY29uc3Qgc3RvcmUgPSB1c2VQcm9qZWN0U3RvcmUoKVxuY29uc3QgcHJvamVjdCA9IGNvbXB1dGVkKCgpID0+IHN0b3JlLmFjdGl2YXRlUHJvamVjdChwcm9wcy5wcm9qZWN0SWQpKVxuXG5jb25zdCBmaXJzdEludGVydmlld0lkID0gY29tcHV0ZWQoKCkgPT4ge1xuICBpZiAoIXByb2plY3QudmFsdWUpIHJldHVybiAnJ1xuICByZXR1cm4gc3RvcmUuZ2V0SW50ZXJ2aWV3c0J5UHJvamVjdChwcm9wcy5wcm9qZWN0SWQpWzBdPy5pZCA/PyAnJ1xufSlcblxud2F0Y2goXG4gIFsoKSA9PiBwcm9wcy5wcm9qZWN0SWQsIGZpcnN0SW50ZXJ2aWV3SWRdLFxuICAoW3BpZCwgZmlyc3RJZF0pID0+IHtcbiAgICBpZiAocGlkICYmIGZpcnN0SWQpIHtcbiAgICAgIHZvaWQgcm91dGVyLnJlcGxhY2Uoe1xuICAgICAgICBuYW1lOiAnaW50ZXJ2aWV3LWRldGFpbCcsXG4gICAgICAgIHBhcmFtczogeyBwcm9qZWN0SWQ6IHBpZCwgaW50ZXJ2aWV3SWQ6IGZpcnN0SWQgfVxuICAgICAgfSlcbiAgICB9XG4gIH0sXG4gIHsgaW1tZWRpYXRlOiB0cnVlIH1cbilcbjwvc2NyaXB0PlxuIl0sIm5hbWVzIjpbIl9vcGVuQmxvY2siLCJfY3JlYXRlRWxlbWVudEJsb2NrIiwiX2NyZWF0ZVZOb2RlIiwiX2NyZWF0ZUVsZW1lbnRWTm9kZSIsIl90b0Rpc3BsYXlTdHJpbmciLCJfY3JlYXRlQmxvY2siLCJfd2l0aEN0eCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBZ0RBLFVBQU0sUUFBUTtBQUtkLFVBQU0sU0FBUyxVQUFBO0FBQ2YsVUFBTSxFQUFFLEVBQUEsSUFBTSxrQkFBQTtBQUVkLFVBQU0sbUJBQW1CLElBQUksS0FBSztBQUVsQyxhQUFTLGNBQWUsYUFBMkI7QUFDakQsV0FBSyxPQUFPLEtBQUs7QUFBQSxRQUNmLE1BQU07QUFBQSxRQUNOLFFBQVE7QUFBQSxVQUNOLFdBQVcsTUFBTTtBQUFBLFVBQ2pCO0FBQUEsUUFBQTtBQUFBLE1BQ0YsQ0FDRDtBQUFBLElBQ0g7Ozs7OztBQTVETyxNQUFBLGFBQUEsRUFBQSxPQUFNLHVEQUFBO0FBUUYsTUFBQSxhQUFBLEVBQUEsT0FBTSxzREFBQTtBQUdOLE1BQUEsYUFBQSxFQUFBLE9BQU0saUNBQUE7O0FBWGYsU0FBQUEsVUFBQSxHQUFBQyxtQkE2Qk0sT0E3Qk4sWUE2Qk07QUFBQSxJQTVCSkMsWUFxQlMsT0FBQTtBQUFBLE1BckJELE1BQUE7QUFBQSxNQUFLLFVBQUE7QUFBQSxNQUFTLE9BQU07QUFBQSxJQUFBLEdBQUE7QUFBQSx1QkFDMUIsTUFLRTtBQUFBLFFBTEZBLFlBS0UsT0FBQTtBQUFBLFVBSkEsTUFBSztBQUFBLFVBQ0wsTUFBSztBQUFBLFVBQ0wsT0FBTTtBQUFBLFVBQ04sT0FBTTtBQUFBLFFBQUEsQ0FBQTtBQUFBLFFBRVJDLGdCQUVNLE9BRk4sWUFFTUMsZ0JBREQsT0FBQSxFQUFDLGtDQUFBLENBQUEsR0FBQSxDQUFBO0FBQUEsUUFFTkQsZ0JBRU0sT0FGTixZQUVNQyxnQkFERCxPQUFBLEVBQUMsc0NBQUEsQ0FBQSxHQUFBLENBQUE7QUFBQSxRQUVORixZQU9FLE1BQUE7QUFBQSxVQU5BLFlBQUE7QUFBQSxVQUNBLFdBQUE7QUFBQSxVQUNBLE9BQU07QUFBQSxVQUNOLE1BQUs7QUFBQSxVQUNKLE9BQU8sT0FBQSxFQUFDLHlDQUFBO0FBQUEsVUFDUixTQUFLLHNDQUFFLE9BQUEsbUJBQWdCO0FBQUEsUUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLE9BQUEsQ0FBQTtBQUFBOzs7SUFJNUJBLFlBSUUsT0FBQSx1QkFBQSxHQUFBO0FBQUEsTUFBQSxZQUhTLE9BQUE7QUFBQSxNQUFBLHVCQUFBLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBLENBQUEsV0FBQSxPQUFBLG1CQUFnQjtBQUFBLE1BQ3hCLGNBQVksT0FBQTtBQUFBLE1BQ1osV0FBUyxPQUFBO0FBQUEsSUFBQSxHQUFBLE1BQUEsR0FBQSxDQUFBLGNBQUEsWUFBQSxDQUFBO0FBQUE7Ozs7Ozs7Ozs7Ozs7QUNYaEIsVUFBTSxRQUFRO0FBS2QsVUFBTSxTQUFTLFVBQUE7QUFDZixVQUFNLFFBQVEsZ0JBQUE7QUFDZCxVQUFNLFVBQVUsU0FBUyxNQUFNLE1BQU0sZ0JBQWdCLE1BQU0sU0FBUyxDQUFDO0FBRXJFLFVBQU0sbUJBQW1CLFNBQVMsTUFBTTtBQUN0QyxVQUFJLENBQUMsUUFBUSxNQUFPLFFBQU87QUFDM0IsYUFBTyxNQUFNLHVCQUF1QixNQUFNLFNBQVMsRUFBRSxDQUFDLEdBQUcsTUFBTTtBQUFBLElBQ2pFLENBQUM7QUFFRDtBQUFBLE1BQ0UsQ0FBQyxNQUFNLE1BQU0sV0FBVyxnQkFBZ0I7QUFBQSxNQUN4QyxDQUFDLENBQUMsS0FBSyxPQUFPLE1BQU07QUFDbEIsWUFBSSxPQUFPLFNBQVM7QUFDbEIsZUFBSyxPQUFPLFFBQVE7QUFBQSxZQUNsQixNQUFNO0FBQUEsWUFDTixRQUFRLEVBQUUsV0FBVyxLQUFLLGFBQWEsUUFBQTtBQUFBLFVBQVEsQ0FDaEQ7QUFBQSxRQUNIO0FBQUEsTUFDRjtBQUFBLE1BQ0EsRUFBRSxXQUFXLEtBQUE7QUFBQSxJQUFLOzs7Ozs7O3NCQTdDbEJHLFlBT1MsT0FBQSxFQUFBLE9BQUE7SUFQVSxTQUFBQyxRQUNqQixNQUt1QjtBQUFBLE1BSmYsT0FBQSxXQUFPLENBQUssT0FBQSxvQkFBQU4sVUFBQSxHQURwQkssWUFLdUIsT0FBQSxzQkFBQSxHQUFBO0FBQUEsUUFBQSxLQUFBO0FBQUEsUUFIcEIsY0FBWSxPQUFBO0FBQUEsTUFBQSxHQUFBO0FBQUEseUJBRWIsTUFBOEM7QUFBQSxVQUE5Q0gsWUFBOEMsT0FBQSxvQkFBQSxHQUFBLEVBQXpCLGNBQVksT0FBQSxhQUFTLE1BQUEsR0FBQSxDQUFBLFlBQUEsQ0FBQTtBQUFBLFFBQUEsQ0FBQTtBQUFBOzs7Ozs7OyJ9
