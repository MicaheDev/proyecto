import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";
import UnoCSS from "unocss/vite";
import { fileURLToPath, URL } from "node:url";
// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "./pocketbase/pb_public",
    emptyOutDir: true,
  },
  esbuild: {
    jsxFactory: "m",
    jsxFragment: "m.Fragment",
    jsxInject: `import m from "mithril"`,
  },
  plugins: [
    VitePWA({
      registerType: "prompt",
      injectRegister: false,

      pwaAssets: {
        disabled: false,
        config: true,
      },

      manifest: {
        name: "plsv",
        short_name: "plsv",
        description: "plsv",
        theme_color: "#ffffff",
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
      },

      devOptions: {
        enabled: false,
        navigateFallback: "index.html",
        suppressWarnings: true,
        type: "module",
      },
    }),
    UnoCSS(),
  ],
});
