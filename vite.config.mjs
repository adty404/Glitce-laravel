import { defineConfig } from 'vite';

// Builds the same files Laravel Mix produced: public/js/app.js and public/css/app.css.
export default defineConfig({
    base: './',
    publicDir: false,
    css: { preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ['import'] } } },
    build: {
        outDir: 'public',
        emptyOutDir: false,
        cssCodeSplit: false,
        rolldownOptions: {
            input: 'resources/js/app.js',
            output: {
                format: 'iife',
                entryFileNames: 'js/app.js',
                assetFileNames: (asset) => (asset.names.some((name) => name.endsWith('.css')) ? 'css/app.css' : 'assets/[name][extname]'),
            },
        },
    },
});
