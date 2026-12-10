import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works for both username.github.io and /repo-name/ sites.
export default defineConfig({ base: './', plugins: [react()] })
