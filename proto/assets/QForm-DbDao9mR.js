import { f as createComponent, r as ref, o as onDeactivated, j as onActivated, k as onMounted, l as getCurrentInstance, h, g as hSlot, v as vmIsDestroyed, s as stopAndPrevent, n as nextTick, m as addFocusFn, p as provide, q as formKey } from "./index-Df3EhI8O.js";
const QForm = createComponent({
  name: "QForm",
  props: {
    autofocus: Boolean,
    noErrorFocus: Boolean,
    noResetFocus: Boolean,
    greedy: Boolean,
    onSubmit: Function
  },
  emits: ["reset", "validationSuccess", "validationError"],
  setup(props, { slots, emit }) {
    const vm = getCurrentInstance();
    const rootRef = ref(null);
    let validateIndex = 0;
    const registeredComponents = [];
    function validate(shouldFocus) {
      const focus2 = typeof shouldFocus === "boolean" ? shouldFocus : props.noErrorFocus !== true;
      const index = ++validateIndex;
      const emitEvent = (res, ref2) => {
        emit(`validation${res === true ? "Success" : "Error"}`, ref2);
      };
      const validateComponent = (comp) => {
        const valid = comp.validate();
        return typeof valid.then === "function" ? valid.then(
          (valid2) => ({ valid: valid2, comp }),
          (err) => ({ valid: false, comp, err })
        ) : Promise.resolve({ valid, comp });
      };
      const errorsPromise = props.greedy === true ? Promise.all(registeredComponents.map(validateComponent)).then((res) => res.filter((r) => r.valid !== true)) : registeredComponents.reduce(
        (acc, comp) => acc.then(() => {
          return validateComponent(comp).then((r) => {
            if (r.valid === false) {
              return Promise.reject(r);
            }
          });
        }),
        Promise.resolve()
      ).catch((error) => [error]);
      return errorsPromise.then((errors) => {
        if (errors === void 0 || errors.length === 0) {
          index === validateIndex && emitEvent(true);
          return true;
        }
        if (index === validateIndex) {
          const { comp, err } = errors[0];
          err !== void 0 && console.error(err);
          emitEvent(false, comp);
          if (focus2 === true) {
            const activeError = errors.find(({ comp: comp2 }) => typeof comp2.focus === "function" && vmIsDestroyed(comp2.$) === false);
            if (activeError !== void 0) {
              activeError.comp.focus();
            }
          }
        }
        return false;
      });
    }
    function resetValidation() {
      validateIndex++;
      registeredComponents.forEach((comp) => {
        typeof comp.resetValidation === "function" && comp.resetValidation();
      });
    }
    function submit(evt) {
      evt !== void 0 && stopAndPrevent(evt);
      const index = validateIndex + 1;
      validate().then((val) => {
        if (index === validateIndex && val === true) {
          if (props.onSubmit !== void 0) {
            emit("submit", evt);
          } else if (evt?.target !== void 0 && typeof evt.target.submit === "function") {
            evt.target.submit();
          }
        }
      });
    }
    function reset(evt) {
      evt !== void 0 && stopAndPrevent(evt);
      emit("reset");
      nextTick(() => {
        resetValidation();
        if (props.autofocus === true && props.noResetFocus !== true) {
          focus();
        }
      });
    }
    function focus() {
      addFocusFn(() => {
        if (rootRef.value === null) return;
        const target = rootRef.value.querySelector("[autofocus][tabindex], [data-autofocus][tabindex]") || rootRef.value.querySelector("[autofocus] [tabindex], [data-autofocus] [tabindex]") || rootRef.value.querySelector("[autofocus], [data-autofocus]") || Array.prototype.find.call(rootRef.value.querySelectorAll("[tabindex]"), (el) => el.tabIndex !== -1);
        target?.focus({ preventScroll: true });
      });
    }
    provide(formKey, {
      bindComponent(vmProxy) {
        registeredComponents.push(vmProxy);
      },
      unbindComponent(vmProxy) {
        const index = registeredComponents.indexOf(vmProxy);
        if (index !== -1) {
          registeredComponents.splice(index, 1);
        }
      }
    });
    let shouldActivate = false;
    onDeactivated(() => {
      shouldActivate = true;
    });
    onActivated(() => {
      shouldActivate === true && props.autofocus === true && focus();
    });
    onMounted(() => {
      props.autofocus === true && focus();
    });
    Object.assign(vm.proxy, {
      validate,
      resetValidation,
      submit,
      reset,
      focus,
      getValidationComponents: () => registeredComponents
    });
    return () => h("form", {
      class: "q-form",
      ref: rootRef,
      onSubmit: submit,
      onReset: reset
    }, hSlot(slots.default));
  }
});
export {
  QForm as Q
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUUZvcm0tRGJEYW85bVIuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uL25vZGVfbW9kdWxlcy9xdWFzYXIvc3JjL2NvbXBvbmVudHMvZm9ybS9RRm9ybS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBoLCByZWYsIG9uQWN0aXZhdGVkLCBvbkRlYWN0aXZhdGVkLCBvbk1vdW50ZWQsIGdldEN1cnJlbnRJbnN0YW5jZSwgbmV4dFRpY2ssIHByb3ZpZGUgfSBmcm9tICd2dWUnXG5cbmltcG9ydCB7IGNyZWF0ZUNvbXBvbmVudCB9IGZyb20gJy4uLy4uL3V0aWxzL3ByaXZhdGUuY3JlYXRlL2NyZWF0ZS5qcydcbmltcG9ydCB7IHN0b3BBbmRQcmV2ZW50IH0gZnJvbSAnLi4vLi4vdXRpbHMvZXZlbnQvZXZlbnQuanMnXG5pbXBvcnQgeyBhZGRGb2N1c0ZuIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5mb2N1cy9mb2N1cy1tYW5hZ2VyLmpzJ1xuaW1wb3J0IHsgaFNsb3QgfSBmcm9tICcuLi8uLi91dGlscy9wcml2YXRlLnJlbmRlci9yZW5kZXIuanMnXG5pbXBvcnQgeyBmb3JtS2V5IH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS5zeW1ib2xzL3N5bWJvbHMuanMnXG5pbXBvcnQgeyB2bUlzRGVzdHJveWVkIH0gZnJvbSAnLi4vLi4vdXRpbHMvcHJpdmF0ZS52bS92bS5qcydcblxuZXhwb3J0IGRlZmF1bHQgY3JlYXRlQ29tcG9uZW50KHtcbiAgbmFtZTogJ1FGb3JtJyxcblxuICBwcm9wczoge1xuICAgIGF1dG9mb2N1czogQm9vbGVhbixcbiAgICBub0Vycm9yRm9jdXM6IEJvb2xlYW4sXG4gICAgbm9SZXNldEZvY3VzOiBCb29sZWFuLFxuICAgIGdyZWVkeTogQm9vbGVhbixcblxuICAgIG9uU3VibWl0OiBGdW5jdGlvblxuICB9LFxuXG4gIGVtaXRzOiBbICdyZXNldCcsICd2YWxpZGF0aW9uU3VjY2VzcycsICd2YWxpZGF0aW9uRXJyb3InIF0sXG5cbiAgc2V0dXAgKHByb3BzLCB7IHNsb3RzLCBlbWl0IH0pIHtcbiAgICBjb25zdCB2bSA9IGdldEN1cnJlbnRJbnN0YW5jZSgpXG4gICAgY29uc3Qgcm9vdFJlZiA9IHJlZihudWxsKVxuXG4gICAgbGV0IHZhbGlkYXRlSW5kZXggPSAwXG4gICAgY29uc3QgcmVnaXN0ZXJlZENvbXBvbmVudHMgPSBbXVxuXG4gICAgZnVuY3Rpb24gdmFsaWRhdGUgKHNob3VsZEZvY3VzKSB7XG4gICAgICBjb25zdCBmb2N1cyA9IHR5cGVvZiBzaG91bGRGb2N1cyA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgID8gc2hvdWxkRm9jdXNcbiAgICAgICAgOiBwcm9wcy5ub0Vycm9yRm9jdXMgIT09IHRydWVcblxuICAgICAgY29uc3QgaW5kZXggPSArK3ZhbGlkYXRlSW5kZXhcblxuICAgICAgY29uc3QgZW1pdEV2ZW50ID0gKHJlcywgcmVmKSA9PiB7XG4gICAgICAgIGVtaXQoYHZhbGlkYXRpb24keyByZXMgPT09IHRydWUgPyAnU3VjY2VzcycgOiAnRXJyb3InIH1gLCByZWYpXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHZhbGlkYXRlQ29tcG9uZW50ID0gY29tcCA9PiB7XG4gICAgICAgIGNvbnN0IHZhbGlkID0gY29tcC52YWxpZGF0ZSgpXG5cbiAgICAgICAgcmV0dXJuIHR5cGVvZiB2YWxpZC50aGVuID09PSAnZnVuY3Rpb24nXG4gICAgICAgICAgPyB2YWxpZC50aGVuKFxuICAgICAgICAgICAgdmFsaWQgPT4gKHsgdmFsaWQsIGNvbXAgfSksXG4gICAgICAgICAgICBlcnIgPT4gKHsgdmFsaWQ6IGZhbHNlLCBjb21wLCBlcnIgfSlcbiAgICAgICAgICApXG4gICAgICAgICAgOiBQcm9taXNlLnJlc29sdmUoeyB2YWxpZCwgY29tcCB9KVxuICAgICAgfVxuXG4gICAgICBjb25zdCBlcnJvcnNQcm9taXNlID0gcHJvcHMuZ3JlZWR5ID09PSB0cnVlXG4gICAgICAgID8gUHJvbWlzZVxuICAgICAgICAgIC5hbGwocmVnaXN0ZXJlZENvbXBvbmVudHMubWFwKHZhbGlkYXRlQ29tcG9uZW50KSlcbiAgICAgICAgICAudGhlbihyZXMgPT4gcmVzLmZpbHRlcihyID0+IHIudmFsaWQgIT09IHRydWUpKVxuICAgICAgICA6IHJlZ2lzdGVyZWRDb21wb25lbnRzXG4gICAgICAgICAgLnJlZHVjZShcbiAgICAgICAgICAgIChhY2MsIGNvbXApID0+IGFjYy50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgcmV0dXJuIHZhbGlkYXRlQ29tcG9uZW50KGNvbXApLnRoZW4ociA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHIudmFsaWQgPT09IGZhbHNlKSB7IHJldHVybiBQcm9taXNlLnJlamVjdChyKSB9XG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAgICAgKVxuICAgICAgICAgIC5jYXRjaChlcnJvciA9PiBbIGVycm9yIF0pXG5cbiAgICAgIHJldHVybiBlcnJvcnNQcm9taXNlLnRoZW4oZXJyb3JzID0+IHtcbiAgICAgICAgaWYgKGVycm9ycyA9PT0gdm9pZCAwIHx8IGVycm9ycy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICBpbmRleCA9PT0gdmFsaWRhdGVJbmRleCAmJiBlbWl0RXZlbnQodHJ1ZSlcbiAgICAgICAgICByZXR1cm4gdHJ1ZVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gaWYgbm90IG91dGRhdGVkIGFscmVhZHlcbiAgICAgICAgaWYgKGluZGV4ID09PSB2YWxpZGF0ZUluZGV4KSB7XG4gICAgICAgICAgY29uc3QgeyBjb21wLCBlcnIgfSA9IGVycm9yc1sgMCBdXG5cbiAgICAgICAgICBlcnIgIT09IHZvaWQgMCAmJiBjb25zb2xlLmVycm9yKGVycilcbiAgICAgICAgICBlbWl0RXZlbnQoZmFsc2UsIGNvbXApXG5cbiAgICAgICAgICBpZiAoZm9jdXMgPT09IHRydWUpIHtcbiAgICAgICAgICAgIC8vIFRyeSB0byBmb2N1cyBmaXJzdCBtb3VudGVkIGFuZCBhY3RpdmUgY29tcG9uZW50XG4gICAgICAgICAgICBjb25zdCBhY3RpdmVFcnJvciA9IGVycm9ycy5maW5kKCh7IGNvbXAgfSkgPT4gKFxuICAgICAgICAgICAgICB0eXBlb2YgY29tcC5mb2N1cyA9PT0gJ2Z1bmN0aW9uJ1xuICAgICAgICAgICAgICAmJiB2bUlzRGVzdHJveWVkKGNvbXAuJCkgPT09IGZhbHNlXG4gICAgICAgICAgICApKVxuXG4gICAgICAgICAgICBpZiAoYWN0aXZlRXJyb3IgIT09IHZvaWQgMCkge1xuICAgICAgICAgICAgICBhY3RpdmVFcnJvci5jb21wLmZvY3VzKClcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcmVzZXRWYWxpZGF0aW9uICgpIHtcbiAgICAgIHZhbGlkYXRlSW5kZXgrK1xuXG4gICAgICByZWdpc3RlcmVkQ29tcG9uZW50cy5mb3JFYWNoKGNvbXAgPT4ge1xuICAgICAgICB0eXBlb2YgY29tcC5yZXNldFZhbGlkYXRpb24gPT09ICdmdW5jdGlvbicgJiYgY29tcC5yZXNldFZhbGlkYXRpb24oKVxuICAgICAgfSlcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzdWJtaXQgKGV2dCkge1xuICAgICAgZXZ0ICE9PSB2b2lkIDAgJiYgc3RvcEFuZFByZXZlbnQoZXZ0KVxuXG4gICAgICBjb25zdCBpbmRleCA9IHZhbGlkYXRlSW5kZXggKyAxXG5cbiAgICAgIHZhbGlkYXRlKCkudGhlbih2YWwgPT4ge1xuICAgICAgICAvLyBpZiBub3Qgb3V0ZGF0ZWQgJiYgdmFsaWRhdGlvbiBzdWNjZWVkZWRcbiAgICAgICAgaWYgKGluZGV4ID09PSB2YWxpZGF0ZUluZGV4ICYmIHZhbCA9PT0gdHJ1ZSkge1xuICAgICAgICAgIGlmIChwcm9wcy5vblN1Ym1pdCAhPT0gdm9pZCAwKSB7XG4gICAgICAgICAgICBlbWl0KCdzdWJtaXQnLCBldnQpXG4gICAgICAgICAgfVxuICAgICAgICAgIGVsc2UgaWYgKGV2dD8udGFyZ2V0ICE9PSB2b2lkIDAgJiYgdHlwZW9mIGV2dC50YXJnZXQuc3VibWl0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICBldnQudGFyZ2V0LnN1Ym1pdCgpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH1cblxuICAgIGZ1bmN0aW9uIHJlc2V0IChldnQpIHtcbiAgICAgIGV2dCAhPT0gdm9pZCAwICYmIHN0b3BBbmRQcmV2ZW50KGV2dClcblxuICAgICAgZW1pdCgncmVzZXQnKVxuXG4gICAgICBuZXh0VGljaygoKSA9PiB7IC8vIGFsbG93IHVzZXJsYW5kIHRvIHJlc2V0IHZhbHVlcyBiZWZvcmVcbiAgICAgICAgcmVzZXRWYWxpZGF0aW9uKClcbiAgICAgICAgaWYgKHByb3BzLmF1dG9mb2N1cyA9PT0gdHJ1ZSAmJiBwcm9wcy5ub1Jlc2V0Rm9jdXMgIT09IHRydWUpIHtcbiAgICAgICAgICBmb2N1cygpXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gZm9jdXMgKCkge1xuICAgICAgYWRkRm9jdXNGbigoKSA9PiB7XG4gICAgICAgIGlmIChyb290UmVmLnZhbHVlID09PSBudWxsKSByZXR1cm5cblxuICAgICAgICBjb25zdCB0YXJnZXQgPSByb290UmVmLnZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ1thdXRvZm9jdXNdW3RhYmluZGV4XSwgW2RhdGEtYXV0b2ZvY3VzXVt0YWJpbmRleF0nKVxuICAgICAgICAgIHx8IHJvb3RSZWYudmFsdWUucXVlcnlTZWxlY3RvcignW2F1dG9mb2N1c10gW3RhYmluZGV4XSwgW2RhdGEtYXV0b2ZvY3VzXSBbdGFiaW5kZXhdJylcbiAgICAgICAgICB8fCByb290UmVmLnZhbHVlLnF1ZXJ5U2VsZWN0b3IoJ1thdXRvZm9jdXNdLCBbZGF0YS1hdXRvZm9jdXNdJylcbiAgICAgICAgICB8fCBBcnJheS5wcm90b3R5cGUuZmluZC5jYWxsKHJvb3RSZWYudmFsdWUucXVlcnlTZWxlY3RvckFsbCgnW3RhYmluZGV4XScpLCBlbCA9PiBlbC50YWJJbmRleCAhPT0gLTEpXG5cbiAgICAgICAgdGFyZ2V0Py5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICAgIH0pXG4gICAgfVxuXG4gICAgcHJvdmlkZShmb3JtS2V5LCB7XG4gICAgICBiaW5kQ29tcG9uZW50ICh2bVByb3h5KSB7XG4gICAgICAgIHJlZ2lzdGVyZWRDb21wb25lbnRzLnB1c2godm1Qcm94eSlcbiAgICAgIH0sXG5cbiAgICAgIHVuYmluZENvbXBvbmVudCAodm1Qcm94eSkge1xuICAgICAgICBjb25zdCBpbmRleCA9IHJlZ2lzdGVyZWRDb21wb25lbnRzLmluZGV4T2Yodm1Qcm94eSlcbiAgICAgICAgaWYgKGluZGV4ICE9PSAtMSkge1xuICAgICAgICAgIHJlZ2lzdGVyZWRDb21wb25lbnRzLnNwbGljZShpbmRleCwgMSlcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBsZXQgc2hvdWxkQWN0aXZhdGUgPSBmYWxzZVxuXG4gICAgb25EZWFjdGl2YXRlZCgoKSA9PiB7XG4gICAgICBzaG91bGRBY3RpdmF0ZSA9IHRydWVcbiAgICB9KVxuXG4gICAgb25BY3RpdmF0ZWQoKCkgPT4ge1xuICAgICAgc2hvdWxkQWN0aXZhdGUgPT09IHRydWUgJiYgcHJvcHMuYXV0b2ZvY3VzID09PSB0cnVlICYmIGZvY3VzKClcbiAgICB9KVxuXG4gICAgb25Nb3VudGVkKCgpID0+IHtcbiAgICAgIHByb3BzLmF1dG9mb2N1cyA9PT0gdHJ1ZSAmJiBmb2N1cygpXG4gICAgfSlcblxuICAgIC8vIGV4cG9zZSBwdWJsaWMgbWV0aG9kc1xuICAgIE9iamVjdC5hc3NpZ24odm0ucHJveHksIHtcbiAgICAgIHZhbGlkYXRlLFxuICAgICAgcmVzZXRWYWxpZGF0aW9uLFxuICAgICAgc3VibWl0LFxuICAgICAgcmVzZXQsXG4gICAgICBmb2N1cyxcbiAgICAgIGdldFZhbGlkYXRpb25Db21wb25lbnRzOiAoKSA9PiByZWdpc3RlcmVkQ29tcG9uZW50c1xuICAgIH0pXG5cbiAgICByZXR1cm4gKCkgPT4gaCgnZm9ybScsIHtcbiAgICAgIGNsYXNzOiAncS1mb3JtJyxcbiAgICAgIHJlZjogcm9vdFJlZixcbiAgICAgIG9uU3VibWl0OiBzdWJtaXQsXG4gICAgICBvblJlc2V0OiByZXNldFxuICAgIH0sIGhTbG90KHNsb3RzLmRlZmF1bHQpKVxuICB9XG59KVxuIl0sIm5hbWVzIjpbImZvY3VzIiwicmVmIiwidmFsaWQiLCJjb21wIl0sIm1hcHBpbmdzIjoiO0FBU0EsTUFBQSxRQUFlLGdCQUFnQjtBQUFBLEVBQzdCLE1BQU07QUFBQSxFQUVOLE9BQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLGNBQWM7QUFBQSxJQUNkLGNBQWM7QUFBQSxJQUNkLFFBQVE7QUFBQSxJQUVSLFVBQVU7QUFBQSxFQUNkO0FBQUEsRUFFRSxPQUFPLENBQUUsU0FBUyxxQkFBcUIsaUJBQWlCO0FBQUEsRUFFeEQsTUFBTyxPQUFPLEVBQUUsT0FBTyxLQUFJLEdBQUk7QUFDN0IsVUFBTSxLQUFLLG1CQUFrQjtBQUM3QixVQUFNLFVBQVUsSUFBSSxJQUFJO0FBRXhCLFFBQUksZ0JBQWdCO0FBQ3BCLFVBQU0sdUJBQXVCLENBQUE7QUFFN0IsYUFBUyxTQUFVLGFBQWE7QUFDOUIsWUFBTUEsU0FBUSxPQUFPLGdCQUFnQixZQUNqQyxjQUNBLE1BQU0saUJBQWlCO0FBRTNCLFlBQU0sUUFBUSxFQUFFO0FBRWhCLFlBQU0sWUFBWSxDQUFDLEtBQUtDLFNBQVE7QUFDOUIsYUFBSyxhQUFjLFFBQVEsT0FBTyxZQUFZLE9BQU8sSUFBS0EsSUFBRztBQUFBLE1BQy9EO0FBRUEsWUFBTSxvQkFBb0IsVUFBUTtBQUNoQyxjQUFNLFFBQVEsS0FBSyxTQUFRO0FBRTNCLGVBQU8sT0FBTyxNQUFNLFNBQVMsYUFDekIsTUFBTTtBQUFBLFVBQ04sQ0FBQUMsWUFBVSxFQUFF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
