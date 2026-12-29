// Injects the server-rendered page into dist/index.html so the headline and
// content arrive in the HTML instead of waiting for JavaScript, and preloads
// the font the headline is set in.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const file = path.join(dist, 'index.html')
let html = fs.readFileSync(file, 'utf8')

if (!html.includes('<div id="root"></div>')) {
  throw new Error('prerender: <div id="root"></div> not found in dist/index.html')
}

html = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)

const font = fs
  .readdirSync(path.join(dist, 'assets'))
  .find((name) => /^geist-latin-wght-normal.*\.woff2$/.test(name))

if (font) {
  html = html.replace(
    '</title>',
    `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
  )
}

fs.writeFileSync(file, html)
fs.rmSync(ssrDir, { recursive: true, force: true })

console.log(`prerender: wrote ${path.relative(root, file)}${font ? ` (preload ${font})` : ''}`)
