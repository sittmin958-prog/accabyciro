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
  teacherNotes: [
    {
      title: "၁။ RLCA (Asset) vs PLCA (Liability)",
      explanationMy: "ဖောက်သည် ၅၀၀ လောက်ရှိရင် တစ်ဦးချင်း လိုက်မပေါင်းဘဲ Control Account (အချုပ်စာရင်း) သုံးပါတယ်။ RLCA က Asset မို့ တိုးရင် Dr (Bal b/d, Sales, Dishonoured cheque)၊ လျော့ရင် Cr (Cash, Discount allowed, Returns, Irrecoverable, Contra)။ PLCA က Liability မို့ တိုးရင် Cr (Bal b/d, Purchases)၊ လျော့ရင် Dr (Cash, Discount received, Returns, Contra)။"
    },
    {
      title: "၂။ Contra Entry",
      explanationMy: "ဖောက်သည်တစ်ယောက်တည်းက ကိုယ့်ဆီ ပစ္စည်းလည်း ပြန်ရောင်းနေရင် ငွေအသွားအလာ မလုပ်ဘဲ နှစ်ဖက်လုံးကနေ ချေပစ်တာပါ။",
      examples: ["Journal: Dr Payables Ledger Control A/C / Cr Receivables Ledger Control A/C"]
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
      title: "Question (1) — RLCA",
      question: "b/d $24,000, Sales $14,000, Returns $1,000, Disc $500, Bad $300, Received $18,000.",
      answer: "$18,200",
      explanation: "(24,000 + 14,000) - (1,000 + 500 + 300 + 18,000) = $18,200."
    },
    {
      title: "Question (3) — Lewis (Mar 2015)",
      question: "Calculate closing PLCA and RLCA balances.",
      answer: "PLCA c/d = $6,213 | RLCA c/d = $10,133",
      explanation: "PLCA: (6,120+11,650) - 11,557 = $6,213 | RLCA: (10,280+23,160) - 23,307 = $10,133."
    },
    {
      title: "Question (7) — Colin Robbins",
      question: "PLCA Reconciliation: Control $1,885, List $1,535.",
      answer: "Both reconciled to $1,805",
      explanation: "Control: 1,885 - 80 = $1,805 | List: 1,535 - 90 + 312 + 48 = $1,805."
    }
  ]
};
