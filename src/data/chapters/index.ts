import { chapter1 } from "./chapter-1";
import { chapter2 } from "./chapter-2";
import { chapter3 } from "./chapter-3";
import { chapter4 } from "./chapter-4";
import { chapter5 } from "./chapter-5";
import { chapter6 } from "./chapter-6";
import { chapter7 } from "./chapter-7";
import { chapter8 } from "./chapter-8";
import { chapter9 } from "./chapter-9";
import { chapter10 } from "./chapter-10";
import { chapter11 } from "./chapter-11";
import { chapter12 } from "./chapter-12";
import { chapter13 } from "./chapter-13";
import { Chapter } from "./types";

export const chapters: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
  chapter11,
  chapter12,
  chapter13,
];

export function getChapterBySlug(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}
