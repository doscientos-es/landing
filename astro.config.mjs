import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark'
// @ts-check
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import icon from 'astro-icon'
import metaTags from 'astro-meta-tags'
import { defineConfig } from 'astro/config'
import rehypeExternalLinks from 'rehype-external-links'

// https://astro.build/config
export default defineConfig({
  site: 'https://doscientos.es',
  output: 'static',
  // Preserve spacing between inline elements through the compiler upgrade.
  compressHTML: true,
  trailingSlash: 'ignore',
  prefetch: { defaultStrategy: 'hover' },

  redirects: {
    // El producto vive en su propio dominio; la ruta corta histórica redirige allí.
    '/menos-lios': 'https://www.menoslios.com/',
  },

  experimental: {
    contentIntellisense: true,
  },

  integrations: [mdx(), metaTags(), react(), icon({ iconDir: 'src/assets/icons' })],
  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        [
          rehypeExternalLinks,
          {
            rel: ['noopener', 'noreferrer'],
          },
        ],
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: false,
        ignored: ['**/node_modules/**', '**/.git/**'],
      },
    },
  },
})
