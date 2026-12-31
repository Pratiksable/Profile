// Writes the page's text into dist/index.html, so search engines and link
// previewers can read it without running JavaScript.
import { readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
const html = renderToString(createElement(App))
await vite.close()

const file = 'dist/index.html'
writeFileSync(file, readFileSync(file, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${html}</div>`))
