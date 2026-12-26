import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { type InferEntrySchema, defineCollection, type getCollection } from 'astro:content'

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      seoTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      available: z.boolean(),
      client: z.string(),
      timeline: z.number().int().positive().optional(),
      timelineUnit: z.enum(['semana', 'mes']).default('mes'),
      timelineLabel: z.string().optional(),
      endedAt: z.string().transform((str) => new Date(str)),
      color: z.string(),
      link: z.string().optional(),
      cover: image(),
      logo: image().optional(),
      services_provided: z.array(z.string()).optional().default([]),
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          }),
        )
        .optional(),
    }),
})

const projectTranslations = defineCollection({
  loader: glob({ base: './src/content/project-translations', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    status: z.enum(['draft', 'published']).default('draft'),
    sourceRevision: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional(),
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    seoTitle: z.string().trim().min(1).optional(),
    metaDescription: z.string().trim().min(1).optional(),
    services: z.array(z.string().trim().min(1)).min(1),
    faqs: z
      .array(
        z.object({
          question: z.string().trim().min(1),
          answer: z.string().trim().min(1),
        }),
      )
      .optional(),
  }),
})

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
      publishDate: z.string().transform((str) => new Date(str)),
      updatedDate: z
        .string()
        .transform((str) => new Date(str))
        .optional(),
      coverImage: image().optional(),
      tags: z.array(z.string()).optional(),
      resourceType: z
        .enum(['articulo', 'guia', 'checklist', 'plantilla', 'calculadora', 'caso', 'newsletter'])
        .default('articulo'),
      buyerStage: z.enum(['awareness', 'consideration', 'decision']).default('consideration'),
      leadMagnet: z
        .object({
          title: z.string(),
          description: z.string(),
          cta: z.string().default('Recibir recurso'),
          href: z.string().optional(),
        })
        .optional(),
      author: z.string().default('doscientos'),
      draft: z.boolean().default(false),
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          }),
        )
        .optional(),
    }),
})

export type Project = InferEntrySchema<'projects'>
export type ProjectMetadata = Awaited<ReturnType<typeof getCollection<'projects'>>>[number]

export type BlogPost = InferEntrySchema<'blog'>
export type BlogPostMetadata = typeof blog

export const collections = { projects, projectTranslations, blog }
