import { usePage } from "@stouder-io/inertia-preact";

export default function Home() {
    const { message } = usePage().props;

    return (
        <div>
            <h1>Hello from Inertia + Preact! {message}</h1>
        </div>
    );
}
