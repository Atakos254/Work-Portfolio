import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    headers: {
      // Ensure PDFs are served inline (viewable) rather than as downloads
      'Content-Disposition': 'inline',
    },
  },
})
