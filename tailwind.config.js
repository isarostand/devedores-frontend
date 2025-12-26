/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    dark: '#1a0505',
                    DEFAULT: '#7d1414',
                    light: '#c41e1e',
                },
            },
        },
    },
    plugins: [],
}