import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// const devUrl = "http://192.168.202.122:91/api";
// const productionUrl = "http://192.168.202.122:91/api";

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api": {
          target: "http://192.168.202.122:1889/api",
          // target: "http://192.168.202.122:1891/api",
          changeOrigin: true,
          rewrite: (path) => path.replace(/\/api\//, ""),
        },
      },
    },
  };
});
