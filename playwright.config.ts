import { defineConfig, devices } from "@playwright/test";
const remote = process.env.SITE_URL;
const baseURL = remote || "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 2,
  use: { baseURL, channel: process.env.BROWSER_CHANNEL, trace: "retain-on-failure" },
  webServer: remote
    ? undefined
    : { command: "pnpm preview", url: baseURL, reuseExistingServer: false, timeout: 60000 },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1020 } },
    },
    { name: "mobile", use: { ...devices["Pixel 5"] } },
  ],
});
