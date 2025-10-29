import { effect } from '@preact/signals';
import { createInertiaApp } from '@stouder-io/inertia-preact';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { render } from 'preact';
import '../css/app.css';
import { appearance } from './app/shared/signals/appearance';

createInertiaApp({
    resolve: (name) =>
        resolvePageComponent(
            `./app/${name.split('/')[0]}/pages/${name.split('/').pop()}.tsx`,
            import.meta.glob('./app/**/pages/**/*.tsx'),
        ),

    setup({ el, App, props }) {
        render(<App {...props} />, el);
    },
});

effect(() => {
    document.documentElement.classList.toggle(
        'dark',
        appearance.value === 'dark' ||
            (appearance.value === 'system' &&
                window.matchMedia('(prefers-color-scheme: dark)').matches),
    );
});
