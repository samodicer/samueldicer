export default defineNuxtConfig({
  compatibilityDate: "2026-09-15",
  devtools: { enabled: false },
  css: ["~/assets/css/portfolio.css"],
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Samuel Dičér — Software Developer",
      meta: [
        {
          name: "description",
          content:
            "Software developer building web applications and websites with Vue.js, Nuxt, React, Next.js, and TypeScript.",
        },
        { name: "theme-color", content: "#ffffff" },
        { property: "og:title", content: "Samuel Dičér — Software Developer" },
        {
          property: "og:description",
          content:
            "Responsive interfaces, scalable frontend architecture, API integration, and technical SEO.",
        },
        { property: "og:type", content: "website" },
      ],
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
  },
});
