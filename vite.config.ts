import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { bookingDevApi } from './server/devApi'

export default defineConfig({
  plugins: [react(), tailwindcss(), bookingDevApi()],
})
