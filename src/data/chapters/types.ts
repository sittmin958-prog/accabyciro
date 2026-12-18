export interface NoteSection {
  title: string;
  en: string;
  my: string;
  example?: string;
}

export interface ComicPanel {
  title: string;
  uMaung: string;
  saryayma: string;
  caption: string;
}

export interface ExerciseItem {
  title: string;
  question: string;
  answer: string;
  explanation: string;
}

export interface Chapter {
  slug: string;
  number: number;
  title: string;
  titleMy: string;
  pages: string;
  notes: NoteSection[];
  comics: ComicPanel[];
  exercises: ExerciseItem[];
}
