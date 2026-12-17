import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import { unified } from '@astrojs/markdown-remark'
import remarkMath from 'remark-math'
import rehypeMathjax from 'rehype-mathjax'
import starlightLinksValidator from 'starlight-links-validator'
import starlightFullViewMode from 'starlight-fullview-mode'

// https://astro.build/config
export default defineConfig({
  site: 'https://interledger.net',
  // Starlight 0.43 stopped setting this, so Astro's default ('attribute') applied.
  // 'where' lets a component's scoped styles reach child components through
  // `class`, such as the logo in Header.astro.
  scopedStyleStrategy: 'where',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeMathjax]
    })
  },
  integrations: [
    starlight({
      title: 'Interledger Foundation',
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: true
      },
      pagefind: false,
      description:
        'The style guide for all Interledger documentation sites. Because we love consistency.',
      customCss: ['./src/content/style/styles.css'],
      plugins: [
        starlightLinksValidator(),
        starlightFullViewMode({
          leftSidebarEnabled: true,
          rightSidebarEnabled: true
        })
      ],
      expressiveCode: {
        styleOverrides: {
          borderColor: 'transparent',
          borderRadius: 'var(--border-radius)'
        }
      },
      sidebar: [
        {
          label: 'Overview of doc styles',
          link: '/'
        }
      ]
    })
  ],
  server: {
    port: 1105
  }
})
