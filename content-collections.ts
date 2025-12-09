import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { join } from "node:path";
import { z } from "zod";

/**
 * Custom Zod type: parses a YYYY-MM-DD string into a Date (UTC).
 */
export const zYmdDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "Expected date in format YYYY-MM-DD",
  })
  .superRefine((value, ctx) => {
    const [yearStr, monthStr, dayStr] = value.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    // Basic sanity checks
    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      !Number.isInteger(day)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid date numbers",
      });
      return;
    }

    // Construct UTC date to dodge timezone issues
    const date = new Date(Date.UTC(year, month - 1, day));

    // Validate that the date components round-trip correctly
    const isValid =
      date.getUTCFullYear() === year &&
      date.getUTCMonth() + 1 === month &&
      date.getUTCDate() === day;

    if (!isValid) {
      ctx.addIssue({
        code: "custom",
        message: "Invalid calendar date",
      });
    }
  })
  .transform((value) => {
    const [yearStr, monthStr, dayStr] = value.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    // Return a real Date instance (again UTC-based)
    return new Date(Date.UTC(year, month - 1, day));
  });

export type YmdDate = z.infer<typeof zYmdDate>; // -> Date

const posts = defineCollection({
  name: "posts",
  directory: "src/content",
  include: ["**/*.md", "**/*.mdx"],
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    summary: z.string(),
    content: z.string(),
    category: z.enum(["Code", "Design", "Photo"]).optional().default("Code"),
    thumbnail: z.string().optional(),
    postDate: zYmdDate,
    modifiedDate: zYmdDate.optional(),
  }),
  transform: async (document, context) => {
    const cwd = join(
      process.cwd(),
      context.collection.directory,
      document._meta.directory,
    );

    const mdx = await compileMDX(context, document, {
      cwd,
    });

    return {
      ...document,
      mdx,
    };
  },
});

export default defineConfig({
  collections: [posts],
});
