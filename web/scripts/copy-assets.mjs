import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const src = join(root, 'Images&Menu')
const imagesDst = join(root, 'web/public/images')
const exclude = ['9.37.03', '9.37.06', '9.37.07', '9.37.08', '9.37.11', '9.37.12', '9.37.14']

mkdirSync(imagesDst, { recursive: true })

for (const file of readdirSync(src)) {
  if (!file.endsWith('.jpeg')) continue
  if (exclude.some((k) => file.includes(k))) continue
  cpSync(join(src, file), join(imagesDst, file), { force: true })
}

const logoSrc = join(src, 'logo.jpg')
if (existsSync(logoSrc)) {
  copyFileSync(logoSrc, join(root, 'web/public/logo.png'))
}

console.log(`Copied store photos to web/public/images`)
