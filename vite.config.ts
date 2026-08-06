import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*.{js,jsx,ts,tsx,astro}": "vp check --fix",
  },
  fmt: {
    ignorePatterns: [
      "dist/**",
      "assets/logo/export/**",
      "assets/templates/export/**",
      ".astro/**",
      ".codex/**",
      "apps/*/dist/**",
      "apps/*/.astro/**",
      "apps/*/.vitepress/cache/**",
      "apps/*/.vitepress/dist/**",
      "apps/docs/public/downloads/**",
    ],
  },
  lint: {
    ignorePatterns: [
      "node_modules/**",
      "dist/**",
      "assets/logo/export/**",
      "assets/templates/export/**",
      ".astro/**",
      ".codex/**",
      "apps/*/dist/**",
      "apps/*/.astro/**",
      "apps/*/.vitepress/cache/**",
      "apps/*/.vitepress/dist/**",
      "apps/docs/public/downloads/**",
    ],
  },
  test: {
    passWithNoTests: true,
    include: ["tests/**/*.test.ts"],
  },
});
