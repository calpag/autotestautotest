import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Для GitHub Pages: если репозиторий не в корне, укажи base: '/название-репозитория/'
  // Например: base: '/autotest/'
  // Если репозиторий username.github.io (в корне), закомментируй base
  base: process.env.GITHUB_PAGES ? '/autotestautotest/' : '/',
})
