import { Chapter } from "./types";

export const chapter8: Chapter = {
  slug: "chapter-8",
  number: 8,
  title: "Correction of Error",
  titleMy: "အမှားပြင်ဆင်ခြင်း (စာမျက်နှာ ၆၄–၆၉)",
  pages: "Pages 64–69",
  notes: [
    {
      title: "Types of Errors (7 Types)",
      en: "1. Omission 2. Commission 3. Reversal Entry 4. Error of Principle 5. Error of Original Entry 6. Compensating Error 7. Transposition Error.",
      my: "1. Omission (လုံးဝကျန်ခဲ့)\n2. Commission (အမျိုးအစားတူ လူနာမည်မှား)\n3. Reversal (Dr/Cr ပြောင်းပြန်)\n4. Principle (အမျိုးအစားမတူ အကောင့်မှား)\n5. Original entry (မူရင်းဂဏန်းမှား)\n6. Compensating (အမှားနှစ်ခု အချင်းချင်းချေ)\n7. Transposition (ဂဏန်းနေရာလွဲ ဥပမာ 230 ကို 320)"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Trial Balance ညီနေပေမဲ့ အမှားရှိနေနိုင်တဲ့ ၆ မျိုး",
      explanationMy: "Omission (လုံးဝမေ့), Commission (လူနာမည်မှား), Principle (Expense နဲ့ Asset မှား), Original Entry (မူရင်းဂဏန်းမှား), Reversal (Dr/Cr ပြောင်းပြန်), Compensating (နှစ်ဖက်ချေ) တွေက Trial Balance ညီနေတတ်ပါတယ်။",
      examples: [
        "Error of Principle: ကားပြင်စရိတ် $315 ကို Motor Vehicle ထဲ မှား Dr → ပြင်ရန်: Dr Repairs $315 / Cr Motor Vehicle $315",
        "Complete Reversal: Cash purchases $100 ကို ပြောင်းပြန်ထည့်မိ → ၂ ဆနဲ့ပြင်: Dr Purchases $200 / Cr Cash $200"
      ]
    },
    {
      title: "၂။ Suspense Account",
      explanationMy: "တစ်ဖက်တည်းကျန်တာ၊ ပေါင်းလဒ်မှားတာ (undercast/overcast)၊ ဂဏန်းနေရာလွဲတာ (transposition) ကြောင့် Trial Balance မညီရင် ယာယီ Suspense account ဖွင့်ရပါတယ်။ အမှားအကုန်ပြင်ပြီးရင် Suspense balance = 0 ဖြစ်ရပါမယ်။"
    }
  ],
  comics: [
    {
      title: "Suspense Account",
      uMaung: "Trial balance မညီရင် ဘာလုပ်ရမလဲ?",
      saryayma: "ယာယီ Suspense account ဖွင့်ပြီး အမှားတွေ့တာနဲ့ Journal နဲ့ ပြင်လိုက်!",
      caption: "Error ပြင်ပြီးရင် Suspense balance = 0"
    }
  ],
  exercises: [
    {
      title: "Question (1) — Sandy Sinclair",
      question: "Prepare corrected Trial Balance.",
      answer: "Dr $74,700 = Cr $74,700",
      explanation: "Drawings, Premises, Vehicles, Equip, Bank, Cash, Purchases, Wages, Stationery, Tel, Repairs = Dr $74,700."
    },
    {
      title: "Question (3) — Suspense Account",
      question: "Cr exceeds Dr by $4,420. Sales overcast $90, Salaries omitted $5,250, Customer receipt $460 debited instead of credited.",
      answer: "Opening Dr $4,420 + (c) $920 = $5,340 | Cr (a) $90 + (b) $5,250 = $5,340",
      explanation: "Suspense balance = $0 ကိုက်ညီပါသည်။"
    },
    {
      title: "Question (5) — Receivables Reconciliation",
      question: "Initial Control $3,765.20, List $4,137.20.",
      answer: "Both reconciled to $4,047.20",
      explanation: "Control: +300 - 18 = $4,047.20 | List: -90 = $4,047.20."
    }
  ]
};
