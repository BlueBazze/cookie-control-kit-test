import { defineBuildConfig } from "unbuild";

export default defineBuildConfig({
  entries: ["src/module"],
  externals: ["@dargmuesli/nuxt-cookie-control/kit"],
});
