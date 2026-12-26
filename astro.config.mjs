// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import vue from '@astrojs/vue'

// https://astro.build/config
export default defineConfig({
  site: 'https://clodoaldo.dev',
  integrations: [vue()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['100 800'],
      fallbacks: ['monospace']
    }
  ]
})
