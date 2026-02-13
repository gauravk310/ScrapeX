import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#2563eb", // blue-600
                    hover: "#1d4ed8",   // blue-700
                },
                secondary: {
                    DEFAULT: "#f8fafc", // slate-50
                    border: "#e2e8f0",  // slate-200
                }
            },
            borderRadius: {
                'xl': '0.75rem',
                '2xl': '1rem',
            },
            boxShadow: {
                'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            }
        },
    },
    plugins: [],
};
export default config;
