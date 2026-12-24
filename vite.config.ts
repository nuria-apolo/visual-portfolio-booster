import { execFileSync } from "node:child_process";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Include only daily totals in the client bundle.
const changes: Record<string, number> = {};
for (const date of execFileSync("git", ["log", "--format=%cs", "--since=200 days ago"], { encoding: "utf8" }).trim().split("\n")) {
  if (date) changes[date] = (changes[date] ?? 0) + 1;
}

export default defineConfig({
  define: { __PORTFOLIO_CHANGES__: JSON.stringify(changes) },
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      server: { entry: "server" },
    }),
    nitro({ preset: "cloudflare-module" }),
    react(),
  ],
});
