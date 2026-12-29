import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Articles: the sample collection the `blog_posts` section lists.
 *
 * The cleanersV2 pipeline replaces this file with the source site's own
 * collections; the schema below matches the article schema it generates, so
 * the `blog_posts` section reads either the same way.
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.string().optional(),
    author: z.string().optional(),
    authorSlug: z.string().optional(),
    category: z.string().optional(),
    categorySlug: z.string().optional(),
    featuredImage: z.string().optional(),
    featuredImageAlt: z.string().optional(),
    excerpt: z.string().optional(),
    readTime: z.string().optional(),
    slug: z.string(),
    sourceUrl: z.string().optional(),
  }),
});

export const collections = { articles };
