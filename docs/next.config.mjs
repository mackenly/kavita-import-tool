import { fileURLToPath } from 'node:url'
import nextra from 'nextra'

const withNextra = nextra({})

export default withNextra({
  output: 'export',
  images: {
    unoptimized: true,
  },
  turbopack: {
    // The docs import images from ../src-tauri, so the root has to be the repo root.
    root: fileURLToPath(new URL('..', import.meta.url)),
  },
})
