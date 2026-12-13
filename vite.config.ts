import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { NOT_FOUND, ROUTES, SITE } from './src/meta.ts'

const tags = (path: string, { title, description }: { title: string; description: string }) => `<title>${title}</title>
    <meta name="description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE}/preview.png" />
    <meta name="twitter:card" content="summary_large_image" />${
      path === '/404' ? '\n    <meta name="robots" content="noindex" />' : `\n    <link rel="canonical" href="${SITE}${path}" />`
    }`

/** Writes one HTML file per route, plus 404.html, so every URL has its own title and preview. */
function routePages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'route-pages',
    configResolved: (config) => {
      outDir = join(config.root, config.build.outDir)
    },
    transformIndexHtml: (html, ctx) => (ctx.server ? html.replace('<!--meta-->', tags('/', ROUTES['/'])) : html),
    writeBundle() {
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8')
      const write = (file: string, head: string) => {
        mkdirSync(dirname(join(outDir, file)), { recursive: true })
        writeFileSync(join(outDir, file), shell.replace('<!--meta-->', head))
      }
      for (const [path, meta] of Object.entries(ROUTES)) write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, tags(path, meta))
      write('404.html', tags('/404', NOT_FOUND))
    },
  }
}

export default defineConfig({
  plugins: [react(), routePages()],
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
})
