import { Chapter } from "./types";

export const chapter7: Chapter = {
  slug: "chapter-7",
  number: 7,
  title: "Sales Tax",
  titleMy: "အရောင်းအခွန် (စာမျက်နှာ ၆၁–၆၄)",
  pages: "Pages 61–64",
  notes: [
    {
      title: "Output vs Input Sales Tax",
      en: "Output tax (on sales): Dr Cash/Receivables (Gross) / Cr Sales (Net) / Cr Sales Tax. Input tax (on purchases): Dr Purchases (Net) / Dr Sales Tax / Cr Cash/Payables (Gross).",
      my: "• Output tax (အရောင်းပေါ်ကောက်သောအခွန်): Dr Cash/Receivables (Gross) | Cr Sales (Net) | Cr Sales Tax\n• Input tax (အဝယ်ပေါ်ပေးရသောအခွန်): Dr Purchases (Net) | Dr Sales Tax | Cr Cash/Payables (Gross)"
    }
  ],
  comics: [
    {
      title: "Gross vs Net",
      uMaung: "အခွန် 20% ပါပြီးသား Gross ဈေး $120 ဆို အခွန်က $24 လား?",
      saryayma: "မဟုတ်ဘူးနော်! Gross = 120% မို့ အခွန်က 120 × 20/120 = $20 ပဲ!",
      caption: "Gross = 100% + Tax%"
    }
  ],
  exercises: [
    {
      title: "Question (2) — Janice",
      question: "Dress $130, shoes $70, jacket $190 (gross, incl. 20% tax). Total sales tax?",
      answer: "$65.00 (Option A)",
      explanation: "Total gross = 130 + 70 + 190 = $390. Tax = 390 × 20 / 120 = $65."
    }
  ]
};
