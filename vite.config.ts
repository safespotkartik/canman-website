import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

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
})
