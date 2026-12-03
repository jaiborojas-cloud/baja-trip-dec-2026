import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({base:'/',plugins:[react(),tailwindcss(),VitePWA({registerType:'prompt',includeAssets:['icon.svg'],manifest:{name:'Baja · Diciembre 2026',short_name:'Baja 2026',description:'Información esencial del viaje',lang:'es',theme_color:'#86ced1',background_color:'#fcf7ee',display:'standalone',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]},workbox:{globPatterns:['**/*.{js,css,html,svg,json,jpg}'],navigateFallback:'index.html'}})]});
