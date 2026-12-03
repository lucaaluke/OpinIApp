import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  optimizeDeps: {
    // The map is lazy-loaded, so Vite should prepare it before the route requests it.
    include: ['maplibre-gl'],
  },
})
