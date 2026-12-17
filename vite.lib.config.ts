import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.lib.json",
      entryRoot: "src",
      outDir: "dist-lib",
      rollupTypes: true,
    }),
    {
      name: "emit-tailwind-theme",
      closeBundle() {
        const rawCss = readFileSync(resolve(__dirname, "src/index.css"), "utf8");
        const themeCss = rawCss.replace(
          '@import "tailwindcss";',
          '@import "tailwindcss";\n@source "./index.js";',
        );
        writeFileSync(resolve(__dirname, "dist-lib/theme.css"), themeCss, "utf8");
      },
    },
  ],
  publicDir: false,
  build: {
    outDir: "dist-lib",
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, "src/lib.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "react-router"],
    },
  },
});
