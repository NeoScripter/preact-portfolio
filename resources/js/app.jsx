import "../css/app.css";
import { effect } from '@preact/signals';
import { createInertiaApp } from "@stouder-io/inertia-preact";
import { render } from "preact";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { route } from "ziggy-js";
import { appearance } from "./signals/appearance";

window.route = (name, params, absolute, config = Ziggy) => {
    return route(name, params, absolute, config);
};

createInertiaApp({
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.jsx`,
            import.meta.glob("./pages/**/*.jsx"),
        ),
    setup({ el, App, props }) {
        render(<App {...props} />, el);
    },
});

effect(() => {
    document.documentElement.classList.toggle(
        "dark",
        appearance.value === "dark" ||
            (appearance.value === "system" &&
                window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
});
