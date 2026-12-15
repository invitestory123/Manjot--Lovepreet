import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tanstackStart({
      server: { entry: "server" },
      prerender: { enabled: true },
    }),
    viteReact(),
    tailwindcss(),
  ],
  environments: {
    client: {
      build: {
        outDir: "dist",
      },
    },
    ssr: {
      build: {
        outDir: "dist-ssr",
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
});
