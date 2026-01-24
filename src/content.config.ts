import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { string } from "astro:schema";

const clubs = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/clubs", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      //description: z.string(),
      // Transform string to Date object
      pubDate: z.string(),
      address: z.string(),
      updatedDate: z.string().optional(),
      heroImage: image().optional(),
    }),
});

export const collections = { clubs };
