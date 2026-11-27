// Note: react() plugin from Vite enables Fast Refresh — hot-reloading without full page reloads
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Note: defineConfig sets up Vite build/dev config — plugins array includes the React SWC transformer
export default defineConfig({
  plugins: [react()],
})
