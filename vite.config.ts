import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'copy-static-portfolio-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) {
          return;
        }
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) {
          return;
        }

        // Copy assets folder and classic script.js so both dev and dist builds work cleanly.
        const assetsSrc = path.resolve(__dirname, 'assets');
        const assetsDest = path.resolve(distDir, 'assets');
        if (fs.existsSync(assetsSrc)) {
          fs.cpSync(assetsSrc, assetsDest, {recursive: true, force: true});
        }

        const scriptSrc = path.resolve(__dirname, 'script.js');
        if (fs.existsSync(scriptSrc)) {
          fs.copyFileSync(scriptSrc, path.resolve(distDir, 'script.js'));
        }

        const styleSrc = path.resolve(__dirname, 'style.css');
        if (fs.existsSync(styleSrc)) {
          fs.copyFileSync(styleSrc, path.resolve(distDir, 'style.css'));
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'index.html'),
        projects: path.resolve(__dirname, 'projects.html'),
      },
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
