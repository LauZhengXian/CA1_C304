import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

// Our components are .js files (like our class work), but Vite normally only
// reads JSX in .jsx files. This small plugin tells Vite to read JSX in src/*.js too.
function jsxInJsFiles() {
  return {
    name: 'jsx-in-js-files',
    enforce: 'pre',
    async transform(code, id) {
      if (!/\/src\/.*\.js$/.test(id)) return null
      return transformWithOxc(code, id, {
        lang: 'jsx',
        jsx: { runtime: 'automatic' },
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [jsxInJsFiles(), react()],
  // Same idea for Vite's dependency scanner when running "npm run dev".
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: { '.js': 'jsx' },
    },
  },
})
