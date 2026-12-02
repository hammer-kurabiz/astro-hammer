// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://kbzdemo.xsrv.jp',
    base: '/hamaoka/astro',
    trailingSlash: 'always',
    integrations: [sitemap()],
    server: {
        port: 3000,
    },
    outDir: './build',
    build: { inlineStylesheets: 'never' }
});
