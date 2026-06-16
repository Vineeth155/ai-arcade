import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "remote_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Homepage": "./src/screens/Homepage",
        "./FortuneCookie": "./src/screens/FortuneCookie",
        "./ExcuseGenerator": "./src/screens/ExcuseGenerator",
        "./ExplainLike": "./src/screens/ExplainLike",
        "./ComingSoon": "./src/screens/ComingSoon",
      },
      remotes: {
        host_app: "http://localhost:5000/assets/hostRemoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  preview: {
    port: 5001,
    strictPort: true,
    cors: true,
  },
});
