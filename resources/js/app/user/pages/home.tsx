import { appearance } from '@/app/shared/signals/appearance';
import { usePage } from '@stouder-io/inertia-preact';
import UserLayout from '../layouts/user-layout';

export default function Home() {
    const { message } = usePage().props;

    const toggle = () => {
        appearance.value = appearance.value === 'dark' ? 'light' : 'dark';
    };

    return (
        <UserLayout>
            <header>This is app header</header>
            <h1>Hello from Inertia + Preact! {message}</h1>
            <button onClick={toggle}>Toggle theme ({appearance})</button>
        </UserLayout>
    );
}
