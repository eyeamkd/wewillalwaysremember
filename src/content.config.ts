import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Every entry on this site is one Markdown file in src/content/events/.
 * The schema below is deliberately strict: an entry without sources,
 * a government attribution, and an honest status label will not build.
 */
export const CATEGORIES = [
  'corruption',
  'policy-failure',
  'civil-liberties',
  'electoral',
  'institutional',
  'negligence',
] as const;

export const STATUSES = [
  'alleged', // reported/alleged, no judicial finding yet
  'under-investigation', // active probe or trial in progress
  'acquitted', // court acquitted the accused (must be stated plainly)
  'convicted', // court convicted the accused
  'judicially-confirmed', // a constitutional court confirmed the wrongdoing/illegality
  'documented', // established historical/policy record, not a criminal matter
] as const;

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string().max(120),
    /** Date the event began or came to light (used for timeline ordering). */
    date: z.coerce.date(),
    /** Human-readable date range, e.g. "June 1975 – March 1977". */
    dateDisplay: z.string(),
    /** Government in power, e.g. "Congress — Indira Gandhi", "UPA-I — Manmohan Singh", "NDA — Narendra Modi". */
    government: z.string(),
    category: z.enum(CATEGORIES),
    status: z.enum(STATUSES),
    /** One-paragraph neutral summary shown on the timeline. */
    summary: z.string().max(600),
    /** At least one verifiable source is mandatory. */
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
          publisher: z.string().optional(),
        })
      )
      .min(1),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { events };
