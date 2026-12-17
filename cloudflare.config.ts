import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'nahil-xyz',
    compatibilityDate: '2026-12-16',
    domains: ['nahil.xyz'],
    workersDev: false,
    previewUrls: false,
    assets: {
      notFoundHandling: '404-page'
    }
  }
})
