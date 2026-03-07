import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://agentclaw.mrpanda.run",
  output: "static",
  integrations: [tailwind({ applyBaseStyles: false })],
});
