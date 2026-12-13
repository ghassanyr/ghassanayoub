import { defineConfig } from "@playwright/test";

// Runs against the production build: `pnpm build && pnpm test`.
// It starts its own server, so it never tests the live one on port 3100 by mistake.
export default defineConfig({
  testDir: "tests",
  use: { baseURL: "http://127.0.0.1:3199", viewport: { width: 1280, height: 800 } },
  webServer: {
    command: "pnpm exec next start -p 3199 -H 127.0.0.1",
    url: "http://127.0.0.1:3199",
    reuseExistingServer: false,
  },
});
