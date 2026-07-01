import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// base: './' emits relative asset URLs so the build works whether it's served
// from the domain root (username.github.io) or a project subpath
// (username.github.io/canman-site/) on GitHub Pages — no reconfig needed.
export default defineConfig({
  plugins: [react()],
  base: './',
  // Keep symlinked paths as-is. The local preview runs the dev server through a
  // space-free directory junction (the real project path contains spaces, which
  // the preview launcher can't pass safely); without this, Vite resolves the
  // junction back to the real path and its transform pipeline mismatches,
  // serving raw TS/JSX. No effect on the production build.
  resolve: { preserveSymlinks: true },
  // Multi-page build: each HTML file is a real static page, so /terms and
  // /privacy deep-link and refresh correctly on GitHub Pages (no SPA fallback
  // needed) while the home page keeps its hash-anchor scrolling.
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        terms: fileURLToPath(new URL('./terms.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy.html', import.meta.url)),
      },
    },
  },
})
