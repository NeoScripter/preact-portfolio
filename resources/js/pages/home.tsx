import { usePage } from '@stouder-io/inertia-preact';
import { appearance } from '../signals/appearance';

export default function Home() {
    const { message } = usePage().props;

    const toggle = () => {
        appearance.value = appearance.value === 'dark' ? 'light' : 'dark';
    };

    return (
        <div class="relative max-w-full bg-red-200 text-sm">
            <h1>Hello from Inertia + Preact! {message}</h1>
            <button onClick={toggle}>Toggle theme ({appearance})</button>
        </div>
    );
}
