import { Chapter } from "./types";

export const chapter5: Chapter = {
  slug: "chapter-5",
  number: 5,
  title: "Irrecoverable and Allowance Debts",
  titleMy: "မရနိုင်သောကြွေးမြီနှင့် ကြိုတင်လျာထားငွေ (စာမျက်နှာ ၄၇–၅၂)",
  pages: "Pages 47–52",
  notes: [
    {
      title: "1.1 Irrecoverable Debts (Bad Debts)",
      en: "Receivables that a customer cannot pay (financial difficulty, bankruptcy, fraud) must be written off. Journal: Dr Irrecoverable debt (expense) / Cr Trade receivables (asset).",
      my: "ဖောက်သည် မပေးဆပ်နိုင်တော့သော (ဒေဝါလီခံခြင်း၊ ငွေကြေးအခက်အခဲ စသည်) ရရန်ရှိငွေများကို စာရင်းမှ ဖြတ်ပစ် (Write off) ရသည်။\nJournal: Dr Irrecoverable debt (Expense တိုး) / Cr Trade receivables (Asset လျော့)။"
    },
    {
      title: "1.2 Allowance for Irrecoverable Debts",
      en: "An estimate of receivables that may not be recovered, netted off against trade receivables in the SOFP. Increase in allowance: Dr Irrecoverable Debts / Cr Allowance for Receivables. Decrease: opposite.",
      my: "ပြန်မရနိုင်ဖွယ်ရှိသော ရရန်ရှိငွေများကို ခန့်မှန်းလျာထားခြင်း ဖြစ်သည်။ နှစ်ကုန် SOFP တွင် Trade receivables မှ နုတ်ပြသည်။\nတိုးလာလျှင်: Dr Irrecoverable Debts / Cr Allowance for Receivables။"
    }
  ],
  comics: [
    {
      title: "Write-off vs Allowance",
      uMaung: "ဒေဝါလီခံသွားတဲ့ Sakura ရဲ့ကြွေးကို ဘယ်လိုလုပ်မလဲ?",
      saryayma: "လုံးဝမရနိုင်တော့ရင် Write-off လုပ်! မသေချာသေးဘဲ ဆက်တောင်းနေရင်တော့ Allowance ထား!",
      caption: "သေချာမရ = Write-off | မသေချာ = Allowance"
    }
  ],
  exercises: [
    {
      title: "Example 8 — Bakura",
      question: "Bakura owes $780 and agrees to pay only $0.20 for every $1.00. How much is written off?",
      answer: "$624 written off (Dr Irrecoverable debt $624 / Cr Trade receivables $624)",
      explanation: "Paid = 780 × 0.20 = $156. Unpaid written off = 780 - 156 = $624."
    }
  ]
};
