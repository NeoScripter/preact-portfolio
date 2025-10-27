import { usePage } from "@stouder-io/inertia-preact";
import { appearance } from "../Signals/Appearance";

export default function Home() {
    const { message } = usePage().props;

    const toggle = () => {
        appearance.value = appearance.value === "dark" ? "light" : "dark";
    };

    return (
        <div>
            <h1>Hello from Inertia + Preact! {message}</h1>
            <button onClick={toggle}>Toggle theme ({appearance})</button>
        </div>
    );
}
