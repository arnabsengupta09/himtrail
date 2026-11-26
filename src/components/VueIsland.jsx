import React, { useEffect, useRef } from 'react';
import { createApp, defineComponent, h, reactive } from 'vue';

/**
 * Mounts a Vue 3 Single File Component inside a React tree while keeping
 * reactive props and emitted event handlers synchronized.
 */
export default function VueIsland({ component, props = {}, className = '' }) {
  const hostRef = useRef(null);
  const appRef = useRef(null);
  const reactivePropsRef = useRef(null);

  useEffect(() => {
    if (!hostRef.current || !component) return;

    const reactiveProps = reactive({ ...props });
    reactivePropsRef.current = reactiveProps;

    const RootWrapper = defineComponent({
      name: 'ReactVueBridge',
      render() {
        return h(component, reactiveProps);
      },
    });

    const app = createApp(RootWrapper);
    app.mount(hostRef.current);
    appRef.current = app;

    return () => {
      app.unmount();
      appRef.current = null;
      reactivePropsRef.current = null;
    };
  }, [component]);

  useEffect(() => {
    const target = reactivePropsRef.current;
    if (!target) return;

    Object.keys(target).forEach((key) => {
      if (!(key in props)) {
        delete target[key];
      }
    });
    Object.assign(target, props);
  }, [props]);

  return <div ref={hostRef} className={className} />;
}
