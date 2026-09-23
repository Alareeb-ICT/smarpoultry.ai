import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: {
      entry: "server",
    },
  },

  vite: {
    server: {
      host: "0.0.0.0",
      port: 8081,
      strictPort: true,
      allowedHosts: ["smartpoultry.ai"],
    },
    // إخفاء حزمة xmlrpc من معالجة SSR في Vite / Rolldown
    ssr: {
      external: ["xmlrpc"],
    },
    build: {
      rolldownOptions: {
        external: ["xmlrpc"],
      },
    },
  },
});