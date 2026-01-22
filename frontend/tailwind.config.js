/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            animation: {
                'fade-in': 'fadeIn 1s ease-out',
                'slide-up': 'slideUp 1s ease-out',
                'glow': 'glow 2s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                glow: {
                    '0%, 100%': { textShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
                    '50%': { textShadow: '0 0 20px rgba(59, 130, 246, 0.8), 0 0 30px rgba(147, 51, 234, 0.6)' },
                },
            },
        },
    },
    plugins: [
        function ({ addUtilities }) {
            addUtilities({
                '.perspective-1000': {
                    perspective: '1000px',
                },
                '.perspective-500': {
                    perspective: '500px',
                },
                '.rotate-x-12': {
                    transform: 'rotateX(12deg)',
                },
                '.translate-z-10': {
                    transform: 'translateZ(10px)',
                },
                '.transform-style-3d': {
                    transformStyle: 'preserve-3d',
                },
            })
        }
    ],
}
