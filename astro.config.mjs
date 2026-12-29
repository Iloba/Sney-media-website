import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const deployContext = process.env.CONTEXT ?? process.env.VERCEL_ENV ?? 'production';
const isProductionDeploy = deployContext === 'production';

const stagingRobotsIntegration = {
  name: 'sney-staging-robots',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!isProductionDeploy) {
        const robotsPath = fileURLToPath(new URL('robots.txt', dir));
        await writeFile(robotsPath, 'User-agent: *\nDisallow: /\n', 'utf8');
      }
    },
  },
};

export default defineConfig({
  site: 'https://sneymedia.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      changefreq: 'monthly',
      lastmod: new Date(),
    }),
    stagingRobotsIntegration,
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
