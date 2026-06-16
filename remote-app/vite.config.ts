import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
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
          "./DreamInterpreter": "./src/screens/DreamInterpreter",
          "./NPCGenerator": "./src/screens/NPCGenerator",
          "./BattleArena": "./src/screens/BattleArena",
          "./HorrorStoryGenerator": "./src/screens/HorrorGenerator",
          "./CustomAgent": "./src/screens/CustomAgents",
        },
        remotes: {
          host_app: `${env.VITE_HOST_APP}/assets/hostRemoteEntry.js`,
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
  };
});
