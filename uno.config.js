import {
  defineConfig,
  presetWind3,
  presetIcons,
  presetWebFonts,
  transformerAttributifyJsx,
  transformerDirectives,
  transformerVariantGroup,
  presetAttributify
} from "unocss";
import { createLocalFontProcessor } from "@unocss/preset-web-fonts/local";

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetWebFonts({
      provider: "google",
      fonts: {
        sans: {
          name: "Montserrat",
          weights: ["400", "500", "600", "700", "800"],
        },
      },
      processors: [
        createLocalFontProcessor({
          cacheDir: "node_modules/.cache/unocss/fonts",
          fontAssetsDir: "public/assets/fonts",
          fontServeBaseUrl: "/assets/fonts",
        }),
      ],
    }),
    presetIcons(),
  ],
  transformers: [
    transformerAttributifyJsx(),
    transformerVariantGroup(),
    transformerDirectives(),
  ],
  theme: {
    fontFamily: {
      sans: ["Montserrat", "sans-serif"],
    },
  },
});
