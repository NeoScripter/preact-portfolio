import { createInertiaApp } from "@stouder-io/inertia-preact";
import { render } from "preact";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { route } from 'ziggy-js';

window.route = (name, params, absolute, config = Ziggy) => {
    return route(name, params, absolute, config);
};

createInertiaApp({
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx"),
        ),
    setup({ el, App, props }) {
        render(<App {...props} />, el);
    },
});
