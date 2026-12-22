import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                dark: '#09090b',
                darkCard: '#111318',
                light: '#f4f4f5',
                primary: '#38bdf8',
                primaryDark: '#0ea5e9',
                secondary: '#a1a1aa',
                accent: '#38bdf8',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
                display: ['var(--font-display)', 'Space Grotesk', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
}

export default config
