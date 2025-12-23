import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/cr-pie-charts-for-proportions/",
  plugins: [react()],
});
