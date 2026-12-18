import { chapter1 } from "./chapter-1";
import { chapter2 } from "./chapter-2";
import { Chapter } from "./types";

export const chapters: Chapter[] = [chapter1, chapter2];

export function getChapterBySlug(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}
