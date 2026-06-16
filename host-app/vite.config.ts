import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  console.log(
    "Loaded environment variables:",
    mode,
    env.VITE_REMOTE_APP,
    env.VITE_HOST_APP,
  );
  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: "host_app",
        filename: "hostRemoteEntry.js",
        exposes: {
          "./usePlayground": "./src/hooks/usePlayground",
        },
        remotes: {
          remote_app: `${env.VITE_REMOTE_APP}/assets/remoteEntry.js`,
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
  };
});
