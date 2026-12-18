export interface BilingualNote {
  title: string;
  en: string;
  my: string;
  example?: string;
}

export interface TeacherExplanation {
  title: string;
  explanationMy: string;
  examples?: string[];
  examTip?: string;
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
  /** စာအုပ်ထဲက မူရင်းအင်္ဂလိပ်စာ + မြန်မာဘာသာပြန် (စာရှင်းလင်းချက်) */
  notes: BilingualNote[];
  /** ဆရာက ကိုယ်တိုင် ရှင်းပြသလို ရှင်းလင်းချက် + ဥပမာအများကြီး */
  teacherNotes: TeacherExplanation[];
  /** ဦးမောင်နှင့် စာရေးမ ကာတွန်းဥပမာများ */
  comics: ComicPanel[];
  /** လေ့ကျင့်ခန်းနှင့် အဖြေရှင်းလင်းချက်များ */
  exercises: ExerciseItem[];
}
