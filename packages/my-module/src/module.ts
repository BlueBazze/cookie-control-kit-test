import {
  defineNuxtModule,
  addPlugin,
  createResolver,
  hasNuxtModule,
} from "@nuxt/kit";
import {
  addControlledCookie,
  CookieType,
} from "@dargmuesli/nuxt-cookie-control/kit";

// Module options TypeScript interface definition
export interface ModuleOptions {}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: "my-module",
    configKey: "myModule",
  },
  // Default configuration options of the Nuxt module
  defaults: {},
  async setup(_options, _nuxt) {
    const resolver = createResolver(import.meta.url);

    // Do not add the extension since the `.ts` will be transpiled to `.mjs` after `npm run prepack`
    addPlugin(resolver.resolve("./runtime/plugin"));

    if (hasNuxtModule("@dargmuesli/nuxt-cookie-control")) {
      console.warn("Adding controlled cookie from my-module");
      addControlledCookie(
        {
          description: {
            de: "Modulen cookie",
            en: "Module cookie",
          },
          id: "module-cookie",
          name: {
            de: "Modulen Cookies",
            en: "Module Cookies",
          },
          targetCookieIds: ["MC"],
        },
        CookieType.OPTIONAL,
        _nuxt,
      );
      console.warn("Added controlled cookie from my-module");
    } else {
      console.warn(
        "Not adding controlled cookie from my-module since nuxt-cookie-control is not installed",
      );
    }
  },
});
