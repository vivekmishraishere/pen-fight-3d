import { defineConfig } from 'vite';
import relay from './relay.js';
export default defineConfig({ plugins: [relay()], server: { allowedHosts: ['.trycloudflare.com'], watch: { ignored: ['**/assets-src/**', '**/tools/**/*.py', '**/tools/**/out/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 6000 } });
