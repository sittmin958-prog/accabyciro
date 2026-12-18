import { Chapter } from "./types";

export const chapter10: Chapter = {
  slug: "chapter-10",
  number: 10,
  title: "Bank Reconciliation",
  titleMy: "ဘဏ်စာရင်းညှိနှိုင်းခြင်း (စာမျက်နှာ ၇၄–၇၇)",
  pages: "Pages 74–77",
  notes: [
    {
      title: "Cash Book vs Bank Statement",
      en: "Unrecorded items (adjust Cash Book): standing orders, direct debits, bank charges, interest, dishonoured cheques, credit transfers. Timing differences (adjust Bank Statement): unpresented cheques, uncleared lodgements/deposits.",
      my: "• Cash Book ပြင်ရန် (Bank တွင်ရှိပြီး Cash Book တွင်ကျန်): Standing order, Direct debit, Bank charges, Interest, Dishonoured cheque, Credit transfer။\n• Bank Statement ပြင်ရန် (Cash Book တွင်ရှိပြီး Bank တွင်ကျန်): Unpresented cheques, Uncleared deposits။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ ဘက်ပြောင်းပြန် ဖြစ်နေတာကို သတိထားပါ",
      explanationMy: "ကိုယ့် Cash Book မှာ ငွေဝင်ရင် Dr / ငွေထွက်ရင် Cr။ ဘဏ်ရဲ့ Bank Statement မှာ ငွေဝင်ရင် Cr / ငွေထွက်ရင် Dr။"
    },
    {
      title: "၂။ တွက်နည်း အဆင့် ၂ ဆင့်",
      explanationMy: "အဆင့် (၁) Adjusted Cash Book: Direct credit, Bank interest ပေါင်း / Standing order, Charges, Dishonoured cheque နုတ်။ အဆင့် (၂) Bank Reconciliation Statement: Unpresented cheques နဲ့ Uncleared deposits ကို ညှိပါ။",
      examples: [
        "William Jones: Cash book $625 + 42 + 54 - 75 - 44 = Adjusted Cash Book $602. Add unpresented cheques $156 = Bank Statement $758."
      ]
    }
  ],
  comics: [
    {
      title: "Why don't they match?",
      uMaung: "Cash book လက်ကျန်နဲ့ Bank statement လက်ကျန် ဘာလို့မတူတာလဲ?",
      saryayma: "ဘဏ်ခ (Bank charges) တွေ Cash book မှာကျန်နေတာနဲ့၊ ပေးထားတဲ့ချက်လက်မှတ် (Unpresented cheque) ဘဏ်မှာ မထုတ်ရသေးလို့ပါ!",
      caption: "Adjusted Cash Book = Adjusted Bank Statement"
    }
  ],
  exercises: [
    {
      title: "Question (1) — William Jones",
      question: "Cash book $625. Direct credit $42, Bank interest $54, Standing order $75, Dishonoured cheque $44, Unpresented cheques $156.",
      answer: "Adjusted Cash Book = $602 | Bank Statement = $758",
      explanation: "Cash book: 625 + 42 + 54 - 75 - 44 = $602. Add unpresented cheques $156 → $758."
    },
    {
      title: "Question (2) — G Johnson",
      question: "Cash book $23,399. Adjust for T Brock +$814, P May error +$270, Omitted +$625, Rent -$672, Charges -$46, Dishonoured -$520.",
      answer: "Adjusted Cash Book = $23,870",
      explanation: "23,399 + 814 + 270 + 625 - 672 - 46 - 520 = $23,870."
    }
  ]
};
