// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://kbzdemo.xsrv.jp';
const base = process.env.ASTRO_BASE || '/hamaoka/astro';

// https://astro.build/config
export default defineConfig({
    site,
    base,
    trailingSlash: 'always',
    integrations: [sitemap()],
    server: {
        port: 3000,
    },
    outDir: './build',
    build: { inlineStylesheets: 'never' }
});
