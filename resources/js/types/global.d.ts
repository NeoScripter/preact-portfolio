import type { route as routeFn } from "ziggy-js";

declare global {
  // ✅ Make the Ziggy route helper available globally (like in Laravel apps)
  const route: typeof routeFn;

  // ✅ Extend Preact's JSX types (not React’s)
  namespace preact.JSX {
    interface HTMLAttributes {
      // Example of a custom global attribute
      custom?: string;
    }
  }
}

export {};

