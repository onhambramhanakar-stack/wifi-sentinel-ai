export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#1A73E8",
                secondary: "#34A853",
                warning: "#FBBC05",
                danger: "#EA4335"
            },
            borderRadius: {
                card: "16px"
            }
        }
    },
    plugins: []
};
