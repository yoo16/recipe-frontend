import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Laravel 側の Vite（php artisan dev）が 5173 を使うため、React は 3000 に固定する。
  // CORS の許可（Laravel の config/cors.php）もこのポートに合わせている。使用中なら別ポートに移らず、エラーで止める。
  server: { port: 3000, strictPort: true },
  test: {
    environment: "jsdom",
    env: { VITE_USE_MOCK: "true", VITE_API_BASE_URL: "http://localhost:8000" },
  },
});
