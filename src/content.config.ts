import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      image: image().optional(),
      tags: z.array(z.string()).optional(),
      authors: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
      vivi: z.object({ rating: z.number().int().min(1).max(5), line: z.string() }).optional(),
    }),
})

const projects = defineCollection({
  // any number of projects; files/folders starting with _ (like _template) are ignored
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*/**', '!**/_*.{md,mdx}'], base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      image: image(),
      logo: image().optional(), // square mark for the menu card
      link: z.string().url().optional(), // live demo / site
      repo: z.string().url().optional(), // source code
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      status: z.enum(['Shipped', 'Building', 'Prototype']).default('Building'),
    }),
})

const sideProjects = defineCollection({
  // any number of weekend builds; files/folders starting with _ (like _template) are ignored
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*/**', '!**/_*.{md,mdx}'], base: './src/content/side-projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      menuIcon: image().optional(), // used only by the mobile menu card
      featured: z.boolean().default(false), // true = full-width highlight card at the top
      isLargeImage: z.boolean().default(false), // true = big cover card, false = compact row with a small icon
      date: z.coerce.date().optional(), // newest first; undated builds go last
      links: z.array(
        z.object({
          name: z.string(),
          url: z.string(),
        })
      ).optional(),
      tags: z.array(z.string()).optional(),
    }),
})

const media = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/media',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.enum(['movie', 'book', 'music', 'game']),
      image: image(),
      url: z.string(),
      by: z.string().optional(),
      note: z.string().optional(),
    }),
})

export const collections = { blog, projects, sideProjects, media }
