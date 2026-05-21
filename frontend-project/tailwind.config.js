export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#4f46e5', // Indigo 600
                'primary-dark': '#4338ca', // Indigo 700
                'primary-light': '#818cf8', // Indigo 400
                secondary: '#06b6d4', // Cyan 500
                'secondary-light': '#06d6d4', // Teal
                accent: '#10b981', // Emerald 500
                'accent-light': '#34d399', // Emerald 400
                success: '#10b981', // Emerald 500
                warning: '#f59e0b', // Amber 500
                error: '#ef4444', // Red 500
                'error-dark': '#dc2626', // Red 600
                neutral: '#64748b', // Slate 500
            },
            spacing: {
                'safe': '1rem',
                'safe-2x': '2rem',
            },
            borderRadius: {
                'lg': '0.75rem',
                'xl': '1rem',
                '2xl': '1.25rem',
            },
            boxShadow: {
                'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                'base': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }
        },
    },
    plugins: [],
}
