// vite.config.js
// -----------------------------------------------------------------------
// Vite is the build tool that runs our React app during development
// (fast reload as you save files) and bundles it into static files for
// deployment. This config just tells Vite we're using React.
// -----------------------------------------------------------------------
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
