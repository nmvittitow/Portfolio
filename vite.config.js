import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: resolve('index.html'),
        designSystem: resolve('design-system.html'),
        employeeTablet: resolve('employee-tablet.html'),
        retailerSaas: resolve('retailer-saas.html'),
      },
    },
  },
});
