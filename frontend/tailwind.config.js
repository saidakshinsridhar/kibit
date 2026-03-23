/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a0c',
                card: '#121216',
                primary: '#3b82f6',
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444',
                neon: {
                    green: '#00ff88',
                    red: '#ff2255',
                    blue: '#22bbff',
                    yellow: '#ffdd22'
                }
            },
            boxShadow: {
                'neon-green': '0 0 15px rgba(0, 255, 136, 0.4)',
                'neon-red': '0 0 15px rgba(255, 34, 85, 0.4)',
                'neon-blue': '0 0 15px rgba(34, 187, 255, 0.4)',
            }
        },
    },
    plugins: [],
}
