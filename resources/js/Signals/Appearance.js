import { signal, effect } from "@preact/signals";

export const appearance = signal(
    localStorage.getItem("appearance") || "system",
);

const prefersDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

const applyTheme = (mode) => {
    const isDark = mode === "dark" || (mode === "system" && prefersDark());
    document.documentElement.classList.toggle("dark", isDark);
};

const setCookie = (name, value, days = 365) => {
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

effect(() => {
    const mode = appearance.value;
    localStorage.setItem("appearance", mode);
    setCookie("appearance", mode);
    applyTheme(mode);
});

window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
        if (appearance.value === "system") applyTheme("system");
    });
