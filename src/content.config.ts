import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const videoNotes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/videoNotes',
  }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    description: z.string(),
    episode: z.number(),
    duration: z.string(),
    pubDate: z.date(),
    youtubeId: z.string(),
    levelBadge: z.string(),
    overviewText: z.string(),
    learningGoals: z.array(z.string()),
    vocabulary: z.array(
      z.object({
        word: z.string(),
        meaning: z.string(),
        example: z.string(),
      }),
    ),
    keySentences: z.array(
      z.object({
        phrase: z.string(),
        context: z.string(),
        example: z.string(),
      }),
    ),
    transcript: z.array(
      z.object({
        speaker: z.string(),
        text: z.string(),
      }),
    ),
    quickTip: z.string(),
  }),
});

export const collections = { videoNotes };
