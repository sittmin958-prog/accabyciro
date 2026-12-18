import { Chapter } from "./types";

export const chapter8: Chapter = {
  slug: "chapter-8",
  number: 8,
  title: "Correction of Error",
  titleMy: "အမှားပြင်ဆင်ခြင်း (စာမျက်နှာ ၆၄–၆၉)",
  pages: "Pages 64–69",
  notes: [
    {
      title: "Types of Errors",
      en: "1. Omission 2. Commission 3. Reversal Entry 4. Error of Principle 5. Error of Original Entry 6. Compensating Error 7. Transposition Error.",
      my: "1. Omission (လုံးဝကျန်ခဲ့)\n2. Commission (အမျိုးအစားတူ အကောင့်မှားထည့်)\n3. Reversal (Dr/Cr ပြောင်းပြန်)\n4. Principle (အမျိုးအစားမတူ အကောင့်မှား)\n5. Original entry (မူရင်းဂဏန်းမှား)\n6. Compensating (အမှားနှစ်ခု အချင်းချင်းချေ)\n7. Transposition (ဂဏန်းနေရာလွဲ ဥပမာ 230 ကို 320)"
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
      title: "Error Identification",
      question: "Repairs to motor vehicle ($315) debited to Motor Vehicle account. What type of error?",
      answer: "Error of Principle",
      explanation: "Expense (Repairs) ကို Asset (Motor Vehicle) အဖြစ် မှားထည့်ခြင်းဖြစ်သည်။"
    }
  ]
};
