import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    server: {
      hmr: false,
      watch: null,
    },
  };
});
