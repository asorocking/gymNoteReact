import { defineConfig } from 'vite'
import react from '@vitejs/react-refresh'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/gymNoteReact/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'GymNote',
        short_name: 'GymNote',
        description: 'My Trainings & other',
        theme_color: '#0f172a', // slate-900
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})