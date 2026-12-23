import { createApp, useAttrs, useId } from 'vue';

/** An id for this component, the same on the server and in the browser. Call it in setup(). */
export const nextId = (prefix = 'ui') => `${prefix}-${useId()}`;

let apps = 0;
/** Vue counts ids from 0 in every app: with several on one page, each needs its own prefix. */
export function separateIds(app) {
  if (typeof window !== 'undefined' && ++apps > 1 && !app.config.idPrefix) {
    app.config.idPrefix = `v${apps}`;
  }
}

/**
 * For a component whose real control is not its root: the attributes and
 * listeners the page put on it, without class and style, which go on the
 * root. A function, because attrs are not reactive: call it in the template.
 */
export function useForward() {
  const attrs = useAttrs();
  return {
    controlAttrs() {
      const { class: _class, style: _style, ...rest } = attrs;
      return rest;
    },
  };
}

/** Mounts a component outside any app (toasts, confirm). Returns a function that removes it. */
export function mountDetached(component, props = {}) {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const app = createApp(component, props);
  app.config.idPrefix = `d${++apps}`;
  app.mount(host);
  return () => {
    app.unmount();
    host.remove();
  };
}
