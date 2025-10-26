import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';


export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'host',
      remotes: {
        remote1: 'remote1@http://localhost:3001/mf-manifest.json',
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
  server: {
    port: 3000,
  },
});