// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@dargmuesli/nuxt-cookie-control", "@package/my-module"],

  cookieControl: {
    cookies: {
      necessary: [
        {
          description: {
            de: "Dieser Cookie tut etwas.",
            en: "This cookie does something very very very very very very very long.",
          },
          id: "n",
          name: {
            de: "Notwendiger Cookie",
            en: "Necessary Cookie",
          },
          targetCookieIds: ["NEC"],
        },
      ],
      optional: [
        {
          id: "o",
          name: "Optional Cookie",
          links: {
            "/": "Local Privacy Policy",
            "https://example.com": "3rd Party Privacy Policy",
            "https://example.cop": null,
          },
          targetCookieIds: ["_o", "_p", "_t"],
        },
      ],
    },
  },
});
