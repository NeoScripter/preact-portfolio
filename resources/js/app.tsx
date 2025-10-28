import "../css/app.css";
import { effect } from "@preact/signals";
import { createInertiaApp } from "@stouder-io/inertia-preact";
import { render } from "preact";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { appearance } from "./signals/appearance";

createInertiaApp({
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob("./pages/**/*.tsx"),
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
