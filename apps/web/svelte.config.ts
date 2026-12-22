import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { globalMixins } from './postcss-global-mixins.js';

const config = {
  preprocess: [globalMixins(), vitePreprocess()],
  kit: {
    adapter: adapter(),
    alias: {
      $components: './src/lib/components',
      $constants: './src/lib/constants',
      $stores: './src/lib/stores',
      $ui: './src/lib/components/ui',
      $common: './src/lib/components/common',
      $features: './src/lib/components/features',
      $layout: './src/lib/components/layout'
    }
  }
};

export default config;
