import { z } from "zod";

export const phoneticSchema = z.object({
  text: z.string().optional(),
  audio: z.string().optional(),
  sourceUrl: z.string().optional(),
  license: z.object({
    name: z.string(),
    url: z.string(),
  }).optional(),
});

export const definitionSchema = z.object({
  definition: z.string(),
  synonyms: z.array(z.string()).optional(),
  antonyms: z.array(z.string()).optional(),
  example: z.string().optional(),
});

export const meaningSchema = z.object({
  partOfSpeech: z.string(),
  definitions: z.array(definitionSchema),
  synonyms: z.array(z.string()).optional(),
  antonyms: z.array(z.string()).optional(),
});

export const wordDataSchema = z.object({
  word: z.string(),
  phonetic: z.string().optional(),
  phonetics: z.array(phoneticSchema),
  meanings: z.array(meaningSchema),
  license: z.object({
    name: z.string(),
    url: z.string(),
  }).optional(),
  sourceUrls: z.array(z.string()).optional(),
});

export const dictionaryResponseSchema = z.array(wordDataSchema);

export type Phonetic = z.infer<typeof phoneticSchema>;
export type Definition = z.infer<typeof definitionSchema>;
export type Meaning = z.infer<typeof meaningSchema>;
export type WordData = z.infer<typeof wordDataSchema>;
export type DictionaryResponse = z.infer<typeof dictionaryResponseSchema>;

export const searchQuerySchema = z.object({
  word: z.string().min(1, "Whoops, can't be empty…"),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;

export interface DictionaryError {
  title: string;
  message: string;
  resolution: string;
}
