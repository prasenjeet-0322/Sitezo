import { defineConfig } from 'jsrepo';

export default defineConfig({
    // configure where stuff comes from here
    registries: [],
    // configure where stuff goes here
    paths: {
      "components": './components/ui',
      "hooks": './hooks',
      "utils": './lib/utils',
      "ui": './components/ui',
      "*": './components/reactbits',
		component: './components/reactbits'
    }
});