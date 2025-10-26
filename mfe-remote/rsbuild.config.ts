import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
  server: {
    port: 3001,
  },
  dev: {
    assetPrefix: true,
  },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'remote1',
      exposes: {
       './Button': './src/components/Button.tsx',
      },
      shared: {
        react: { 
          singleton: true, 
          requiredVersion: '^19.2.0',
          eager: true,
        },
        'react-dom': { 
          singleton: true, 
          requiredVersion: '^19.2.0',
          eager: true,
        },
      },
    }),
  ],
});