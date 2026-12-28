import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { DOC_FOLDER_IDS } from './lib/docs'

const docs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/docs' }),
  schema: z.object({
    folder: z.enum(DOC_FOLDER_IDS),
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).optional()
  })
})

export const collections = { docs }
