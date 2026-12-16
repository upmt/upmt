import { a4 as defineComponent, a5 as _export_sfc, aa as createElementBlock, a7 as openBlock, aG as renderSlot, e as computed, al as withModifiers } from "./index-Df3EhI8O.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DragElement",
  props: {
    // Data type that is sent (moment, property, etc)
    type: {
      type: String,
      default: ""
    },
    // Data to send (most commonly an element id)
    data: {
      type: String,
      default: ""
    }
  },
  setup(__props, { expose: __expose }) {
    __expose();
    const props = __props;
    function onDragStart(event) {
      if (event.dataTransfer) {
        event.dataTransfer.setData(`upmt/${props.type}`, props.data);
      }
    }
    const __returned__ = { props, onDragStart };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "dragelement",
    draggable: "true",
    onDragstart: _cache[0] || (_cache[0] = ($event) => $setup.onDragStart($event))
  }, [
    renderSlot(_ctx.$slots, "default", {}, void 0, true)
  ], 32);
}
const DragElement = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-39a02e10"], ["__file", "DragElement.vue"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DropZone",
  props: {
    data: {
      type: String,
      default: ""
    },
    // Data types that are supposed to be valid.
    // Space-separated list of data-types
    types: {
      type: String,
      default: ""
    }
  },
  emits: [
    "annotation",
    "descriptem",
    "selection",
    "color",
    "moment",
    "project",
    "detachedmodel",
    "specificsynchronicmodel",
    "specificsynchroniccategory",
    "genericsynchroniccategory"
  ],
  setup(__props, { expose: __expose, emit: __emit }) {
    __expose();
    const emit = __emit;
    const props = __props;
    const validTypes = computed(() => {
      return props.types.split(/ +/);
    });
    function hasValidType(event) {
      if (!validTypes.value) {
        return true;
      }
      if (!event.dataTransfer) {
        return false;
      }
      const types = [...event.dataTransfer.types];
      for (const t of validTypes.value) {
        if (types.includes(t)) {
          return true;
        }
      }
      return false;
    }
    function onDragOver(event) {
      if (hasValidType(event) && event.currentTarget) {
        event.currentTarget.classList.add("is_droppable");
      }
    }
    function onDragLeave(event) {
      if (event.currentTarget) {
        event.currentTarget.classList.remove("is_droppable");
      }
    }
    function onDrop(event) {
      onDragLeave(event);
      const dt = event.dataTransfer;
      if (!dt) {
        return;
      }
      for (const dragType of dt.types) {
        if (dragType.startsWith("upmt/")) {
          const payload = dt.getData(dragType);
          const itemType = dragType.replace("upmt/", "");
          emit(itemType, payload, props.data, event);
        }
      }
    }
    const __returned__ = { emit, props, validTypes, hasValidType, onDragOver, onDragLeave, onDrop };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", {
    class: "dropzone",
    onDrop: _cache[0] || (_cache[0] = ($event) => $setup.onDrop($event)),
    onDragover: _cache[1] || (_cache[1] = withModifiers(($event) => $setup.onDragOver($event), ["prevent"])),
    onDragleave: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.onDragLeave($event), ["prevent"])),
    onDragenter: _cache[3] || (_cache[3] = withModifiers(() => {
    }, ["prevent"]))
  }, [
    renderSlot(_ctx.$slots, "default")
  ], 32);
}
const DropZone = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "DropZone.vue"]]);
export {
  DropZone as D,
  DragElement as a
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRHJvcFpvbmUtRHVlbkxVNkguanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0RyYWdFbGVtZW50LnZ1ZSIsIi4uLy4uLy4uL3NyYy9jb21wb25lbnRzL0Ryb3Bab25lLnZ1ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJkcmFnZWxlbWVudFwiXG4gICAgICAgZHJhZ2dhYmxlPVwidHJ1ZVwiXG4gICAgICAgQGRyYWdzdGFydD1cIm9uRHJhZ1N0YXJ0KCRldmVudClcIj5cbiAgICA8c2xvdD5cbiAgICA8L3Nsb3Q+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbiAgY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wcyh7XG4gICAgICAvLyBEYXRhIHR5cGUgdGhhdCBpcyBzZW50IChtb21lbnQsIHByb3BlcnR5LCBldGMpXG4gICAgICB0eXBlOiB7XG4gICAgICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgICAgIGRlZmF1bHQ6IFwiXCJcbiAgICAgIH0sXG4gICAgICAvLyBEYXRhIHRvIHNlbmQgKG1vc3QgY29tbW9ubHkgYW4gZWxlbWVudCBpZClcbiAgICAgIGRhdGE6IHtcbiAgICAgICAgICB0eXBlOiBTdHJpbmcsXG4gICAgICAgICAgZGVmYXVsdDogXCJcIlxuICAgICAgfVxuICB9KVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ1N0YXJ0IChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoZXZlbnQuZGF0YVRyYW5zZmVyKSB7XG4gICAgICAgICAgZXZlbnQuZGF0YVRyYW5zZmVyLnNldERhdGEoYHVwbXQvJHtwcm9wcy50eXBlfWAsIHByb3BzLmRhdGEpXG4gICAgICB9XG4gIH1cbjwvc2NyaXB0PlxuPHN0eWxlIHNjb3BlZD5cbiAgLmRyYWdlbGVtZW50IHtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiZHJvcHpvbmVcIlxuICAgICAgIEBkcm9wPVwib25Ecm9wKCRldmVudClcIlxuICAgICAgIEBkcmFnb3Zlci5wcmV2ZW50PVwib25EcmFnT3ZlcigkZXZlbnQpXCJcbiAgICAgICBAZHJhZ2xlYXZlLnByZXZlbnQ9XCJvbkRyYWdMZWF2ZSgkZXZlbnQpXCJcbiAgICAgICBAZHJhZ2VudGVyLnByZXZlbnQ+XG4gICAgPHNsb3Q+PC9zbG90PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG4gIGltcG9ydCB7IGNvbXB1dGVkIH0gZnJvbSAndnVlJ1xuXG4gIGNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0cyhbICdhbm5vdGF0aW9uJywgJ2Rlc2NyaXB0ZW0nLCAnc2VsZWN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ2NvbG9yJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ21vbWVudCcsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICdwcm9qZWN0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ2RldGFjaGVkbW9kZWwnLCAnc3BlY2lmaWNzeW5jaHJvbmljbW9kZWwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnc3BlY2lmaWNzeW5jaHJvbmljY2F0ZWdvcnknLCAnZ2VuZXJpY3N5bmNocm9uaWNjYXRlZ29yeScsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICBdKVxuXG4gIGNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHMoe1xuICAgICAgZGF0YToge1xuICAgICAgICAgIHR5cGU6IFN0cmluZyxcbiAgICAgICAgICBkZWZhdWx0OiBcIlwiXG4gICAgICB9LFxuICAgICAgLy8gRGF0YSB0eXBlcyB0aGF0IGFyZSBzdXBwb3NlZCB0byBiZSB2YWxpZC5cbiAgICAgIC8vIFNwYWNlLXNlcGFyYXRlZCBsaXN0IG9mIGRhdGEtdHlwZXNcbiAgICAgIHR5cGVzOiB7XG4gICAgICAgICAgdHlwZTogU3RyaW5nLFxuICAgICAgICAgIGRlZmF1bHQ6IFwiXCJcbiAgICAgIH1cbiAgfSlcblxuICBjb25zdCB2YWxpZFR5cGVzID0gY29tcHV0ZWQoKCkgPT4ge1xuICAgICAgcmV0dXJuIHByb3BzLnR5cGVzLnNwbGl0KC8gKy8pXG4gIH0pXG5cbiAgZnVuY3Rpb24gaGFzVmFsaWRUeXBlIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoIXZhbGlkVHlwZXMudmFsdWUpIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgfVxuICAgICAgaWYgKCFldmVudC5kYXRhVHJhbnNmZXIpIHtcbiAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgIH1cbiAgICAgIGNvbnN0IHR5cGVzID0gWyAuLi5ldmVudC5kYXRhVHJhbnNmZXIudHlwZXMgXVxuICAgICAgZm9yIChjb25zdCB0IG9mIHZhbGlkVHlwZXMudmFsdWUpIHtcbiAgICAgICAgICBpZiAodHlwZXMuaW5jbHVkZXModCkpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHRydWVcbiAgICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gZmFsc2VcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ092ZXIgKGV2ZW50OiBEcmFnRXZlbnQpIHtcbiAgICAgIGlmIChoYXNWYWxpZFR5cGUoZXZlbnQpICYmIGV2ZW50LmN1cnJlbnRUYXJnZXQpIHtcbiAgICAgICAgICAoZXZlbnQuY3VycmVudFRhcmdldCBhcyBIVE1MRWxlbWVudCkuY2xhc3NMaXN0LmFkZCgnaXNfZHJvcHBhYmxlJylcbiAgICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIG9uRHJhZ0xlYXZlIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBpZiAoZXZlbnQuY3VycmVudFRhcmdldCkge1xuICAgICAgICAgIChldmVudC5jdXJyZW50VGFyZ2V0IGFzIEhUTUxFbGVtZW50KS5jbGFzc0xpc3QucmVtb3ZlKCdpc19kcm9wcGFibGUnKVxuICAgICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gb25Ecm9wIChldmVudDogRHJhZ0V2ZW50KSB7XG4gICAgICBvbkRyYWdMZWF2ZShldmVudClcbiAgICAgIGNvbnN0IGR0ID0gZXZlbnQuZGF0YVRyYW5zZmVyXG4gICAgICBpZiAoIWR0KSB7XG4gICAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICAvLyBXZSBoYW5kbGUgZHJhZyB0eXBlcyB0aGF0IGFyZSBpbiB0aGUgZm9ybSB1cG10L0VMRU1FTlRfTkFNRVxuICAgICAgZm9yIChjb25zdCBkcmFnVHlwZSBvZiBkdC50eXBlcykge1xuICAgICAgICAgIGlmIChkcmFnVHlwZS5zdGFydHNXaXRoKCd1cG10LycpKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHBheWxvYWQgPSBkdC5nZXREYXRhKGRyYWdUeXBlKVxuICAgICAgICAgICAgICBjb25zdCBpdGVtVHlwZSA9IGRyYWdUeXBlLnJlcGxhY2UoJ3VwbXQvJywgJycpXG4gICAgICAgICAgICAgIGVtaXQoKGl0ZW1UeXBlIGFzIGFueSksIHBheWxvYWQsIHByb3BzLmRhdGEsIGV2ZW50KVxuICAgICAgICAgIH1cbiAgICAgIH1cbiAgfVxuPC9zY3JpcHQ+XG48c3R5bGU+XG4gIC5kcm9wem9uZSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG4gIC5kcm9wem9uZS5lbXB0eS1wYWRkaW5nIHtcbiAgICAgIG1hcmdpbi1ib3R0b206IDRweDtcbiAgICAgIHBhZGRpbmc6IDRweDtcbiAgfVxuICAuZHJvcHpvbmUuZGVmYXVsdC1oZWlnaHQge1xuICAgICAgbWluLWhlaWdodDogdmFyKC0taGVhZGVyLWhlaWdodCk7XG4gIH1cbiAgLmlzX2Ryb3BwYWJsZSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZWVlO1xuICAgICAgYm9yZGVyOiAxcHggZGFzaGVkIGdyZXk7XG4gIH1cbjwvc3R5bGU+XG4iXSwibmFtZXMiOlsiX2NyZWF0ZUVsZW1lbnRCbG9jayIsIl9yZW5kZXJTbG90IiwiX3dpdGhNb2RpZmllcnMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBVUUsVUFBTSxRQUFRO0FBYWQsYUFBUyxZQUFhLE9BQWtCO0FBQ3BDLFVBQUksTUFBTSxjQUFjO0FBQ3BCLGNBQU0sYUFBYSxRQUFRLFFBQVEsTUFBTSxJQUFJLElBQUksTUFBTSxJQUFJO0FBQUEsTUFDL0Q7QUFBQSxJQUNKOzs7Ozs7O3NCQTFCQUEsbUJBS00sT0FBQTtBQUFBLElBTEQsT0FBTTtBQUFBLElBQ04sV0FBVTtBQUFBLElBQ1QsYUFBUyxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFBQSxDQUFBLFdBQUUsT0FBQSxZQUFZLE1BQU07QUFBQSxFQUFBLEdBQUE7QUFBQSxJQUNqQ0MsV0FDTyxLQUFBLFFBQUEsV0FBQSxDQUFBLEdBQUEsUUFBQSxJQUFBO0FBQUEsRUFBQSxHQUFBLEVBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNRVCxVQUFNLE9BQU87QUFRYixVQUFNLFFBQVE7QUFhZCxVQUFNLGFBQWEsU0FBUyxNQUFNO0FBQzlCLGFBQU8sTUFBTSxNQUFNLE1BQU0sSUFBSTtBQUFBLElBQ2pDLENBQUM7QUFFRCxhQUFTLGFBQWMsT0FBa0I7QUFDckMsVUFBSSxDQUFDLFdBQVcsT0FBTztBQUNuQixlQUFPO0FBQUEsTUFDWDtBQUNBLFVBQUksQ0FBQyxNQUFNLGNBQWM7QUFDckIsZUFBTztBQUFBLE1BQ1g7QUFDQSxZQUFNLFFBQVEsQ0FBRSxHQUFHLE1BQU0sYUFBYSxLQUFNO0FBQzVDLGlCQUFXLEtBQUssV0FBVyxPQUFPO0FBQzlCLFlBQUksTUFBTSxTQUFTLENBQUMsR0FBRztBQUNuQixpQkFBTztBQUFBLFFBQ1g7QUFBQSxNQUNKO0FBQ0EsYUFBTztBQUFBLElBQ1g7QUFFQSxhQUFTLFdBQVksT0FBa0I7QUFDbkMsVUFBSSxhQUFhLEtBQUssS0FBSyxNQUFNLGVBQWU7QUFDM0MsY0FBTSxjQUE4QixVQUFVLElBQUksY0FBYztBQUFBLE1BQ3JFO0FBQUEsSUFDSjtBQUVBLGFBQVMsWUFBYSxPQUFrQjtBQUNwQyxVQUFJLE1BQU0sZUFBZTtBQUNwQixjQUFNLGNBQThCLFVBQVUsT0FBTyxjQUFjO0FBQUEsTUFDeEU7QUFBQSxJQUNKO0FBRUEsYUFBUyxPQUFRLE9BQWtCO0FBQy9CLGtCQUFZLEtBQUs7QUFDakIsWUFBTSxLQUFLLE1BQU07QUFDakIsVUFBSSxDQUFDLElBQUk7QUFDTDtBQUFBLE1BQ0o7QUFFQSxpQkFBVyxZQUFZLEdBQUcsT0FBTztBQUM3QixZQUFJLFNBQVMsV0FBVyxPQUFPLEdBQUc7QUFDOUIsZ0JBQU0sVUFBVSxHQUFHLFFBQVEsUUFBUTtBQUNuQyxnQkFBTSxXQUFXLFNBQVMsUUFBUSxTQUFTLEVBQUU7QUFDN0MsZUFBTSxVQUFrQixTQUFTLE1BQU0sTUFBTSxLQUFLO0FBQUEsUUFDdEQ7QUFBQSxNQUNKO0FBQUEsSUFDSjs7Ozs7OztzQkEvRUFELG1CQU1NLE9BQUE7QUFBQSxJQU5ELE9BQU07QUFBQSxJQUNMLFFBQUksT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUEsQ0FBQSxXQUFFLE9BQUEsT0FBTyxNQUFNO0FBQUEsSUFDbkIsWUFBUSxPQUFBLENBQUEsTUFBQSxPQUFBLENBQUEsSUFBQUUsY0FBQSxDQUFBLFdBQVUsT0FBQSxXQUFXLE1BQU0sR0FBQSxDQUFBLFNBQUEsQ0FBQTtBQUFBLElBQ25DLGFBQVMsT0FBQSxDQUFBLE1BQUEsT0FBQSxDQUFBLElBQUFBLGNBQUEsQ0FBQSxXQUFVLE9BQUEsWUFBWSxNQUFNLEdBQUEsQ0FBQSxTQUFBLENBQUE7QUFBQSxJQUNyQyxhQUFTLE9BQUEsQ0FBQSxNQUFBLE9BQUEsQ0FBQSxJQUFBQSxjQUFWLE1BQUE7QUFBQSxJQUFBLEdBQWtCLENBQUEsU0FBQSxDQUFBO0FBQUEsRUFBQSxHQUFBO0FBQUEsSUFDckJELFdBQWEsS0FBQSxRQUFBLFNBQUE7QUFBQSxFQUFBLEdBQUEsRUFBQTs7OyJ9
