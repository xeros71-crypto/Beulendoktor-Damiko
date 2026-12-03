import { createElement, lazy, useState } from 'react';

// Wie React.lazy, aber der Chunk lässt sich vorab laden. Nach preload() rendert die
// Komponente synchron, damit SSR und Hydration dasselbe Markup erzeugen.
export default function lazyWithPreload(factory) {
    let Loaded = null;
    let promise = null;

    const preload = () => {
        if (!promise) {
            promise = factory().then((module) => {
                Loaded = module.default;
                return module;
            });
        }
        return promise;
    };

    const LazyComponent = lazy(preload);

    function Preloadable(props) {
        // Typ pro Mount festhalten, damit ein späteres Laden keinen Remount auslöst
        const [Component] = useState(() => Loaded || LazyComponent);
        return createElement(Component, props);
    }

    Preloadable.preload = preload;
    return Preloadable;
}
