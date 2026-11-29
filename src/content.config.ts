import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
	loader: glob({ base: "./src/content/articles", pattern: "**/*.md" }),
	schema: ({ image }) =>
		z.object({
			title: z.string().min(1),
			description: z.string().min(50).max(170),
			publishDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			category: z.string().min(1),
			tags: z.array(z.string()).default([]),
			featuredImage: image(),
			featuredImageAlt: z.string().min(1),
			draft: z.boolean().default(false),
		}),
});

export const collections = { articles };
