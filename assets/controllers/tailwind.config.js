module.exports = {
    content: [
        "./templates/**/*.html.twig",
        "./assets/**/*.js",
        "./assets/**/*.css"
    ],
    theme: {
        extend: {
            transitionTimingFunction: {
                'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
            },
        },
    },
}
