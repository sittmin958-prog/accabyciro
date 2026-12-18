import { Chapter } from "./types";

export const chapter9: Chapter = {
  slug: "chapter-9",
  number: 9,
  title: "Control Accounts",
  titleMy: "ထိန်းချုပ်စာရင်းများ (စာမျက်နှာ ၆၉–၇၄)",
  pages: "Pages 69–74",
  notes: [
    {
      title: "Uses of Control Accounts",
      en: "1. Check accuracy of personal accounts 2. Assist in locating errors 3. Internal check (separation of duties) 4. Quick balance extraction for Trial Balance/SOFP.",
      my: "• တစ်ဦးချင်းအကောင့်များ၏ တိကျမှုကို စစ်ဆေးနိုင်သည်။\n• အမှားရှာဖွေရာတွင် ကူညီပေးသည်။\n• အတွင်းပိုင်းစစ်ဆေးမှု (Internal check) အားကောင်းစေသည်။\n• Trial balance/SOFP အတွက် လက်ကျန်ကို အမြန်ထုတ်ယူနိုင်သည်။"
    }
  ],
  comics: [
    {
      title: "Contra Entry",
      uMaung: "ဖောက်သည်တစ်ယောက်တည်းက ငါတို့ဆီ ပစ္စည်းလည်းပြန်ရောင်းတယ်ဆိုရင်?",
      saryayma: "Receivables နဲ့ Payables နှစ်ခုစလုံးကနေ Contra နဲ့ ချေပစ်လိုက်!",
      caption: "Dr Payables / Cr Receivables"
    }
  ],
  exercises: [
    {
      title: "Question (1) — Trade Receivables Control Account",
      question: "Bal b/d $24,000, Sales $14,000, Returns $1,000, Discount allowed $500, Irrecoverable $300, Received $18,000. Bal c/d?",
      answer: "$18,200",
      explanation: "(24,000 + 14,000) - (1,000 + 500 + 300 + 18,000) = $18,200."
    }
  ]
};
