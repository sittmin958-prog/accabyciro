import { Chapter } from "./types";

export const chapter3: Chapter = {
  slug: "chapter-3",
  number: 3,
  title: "Cash Book",
  titleMy: "ငွေစာရင်းစာအုပ် (စာမျက်နှာ ၁၉–၂၈)",
  pages: "Pages 19–28",
  notes: [
    {
      title: "Cash Book & Discounts",
      en: "Book of prime entry for receipts into and payments from the business bank account. Trade discount is reduction from list price (not in ledger). Cash/settlement discount is optional reduction for prompt payment (Discount allowed = Expense/Dr; Discount received = Income/Cr).",
      my: "Cash Book သည် ငွေသားနှင့် ဘဏ် အဝင်/အထွက် မှတ်တမ်းတင်သော မူလစာရင်းသွင်းစာအုပ် ဖြစ်သည်။ Trade discount သည် Ledger ထဲ မပေါ်ပါ။ Cash discount သည် ငွေစောစောချေလို့ ရ/ပေးသော လျှော့ဈေးဖြစ်သည်။"
    },
    {
      title: "Methods of Payment & Formats",
      en: "Cash, Cheque (Bearer, Order, Crossed, Account payee's), Cards (Credit, Debit, Cheque guarantee, Charge card). Formats: 2-column, 3-column, Cash Receipts Book, Cash Payments Book.",
      my: "ငွေပေးချေမှုနည်းလမ်း: Cash, Cheque နှင့် Cards (Credit, Debit, Cheque guarantee, Charge card)။ Cash Book ပုံစံ ၄ မျိုး: Two-column, Three-column, Cash Receipts Book, Cash Payments Book။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Cash Book ဆိုတာ နှစ်မျိုးလုံးဖြစ်နေတဲ့ စာအုပ်",
      explanationMy: "ဆိုင်ရဲ့ ပိုက်ဆံအိတ်နဲ့ ဘဏ်စာအုပ်ကို တစ်နေရာတည်းမှာ ပေါင်းရေးထားတာပါ။ Book of prime entry လည်း ဖြစ်သလို Ledger account လည်း ဖြစ်ပါတယ်။ ဘယ်ဘက် (Dr) = ငွေဝင်၊ ညာဘက် (Cr) = ငွေထွက်။"
    },
    {
      title: "၂။ Trade Discount vs Cash Discount",
      explanationMy: "Trade Discount က List price ကနေ ချက်ချင်းလျှော့တာ—Ledger ထဲ သီးသန့်မပေါ်ပါဘူး။ Cash Discount က သတ်မှတ်ရက်ထက် စောချေလို့ လျှော့ပေး/လျှော့ရတာ—Discount Allowed (Expense/Dr) နဲ့ Discount Received (Income/Cr) အနေနဲ့ မှတ်ရပါတယ်။",
      examples: [
        "List price $22,000, 10% trade discount, 2% cash discount (within 20 days):",
        "Trade discount = $2,200 → ကျန်ငွေ $19,800 (ရက် ၂၀ ကျော်မှချေရင် $19,800 အပြည့်ချေရမယ်)။",
        "ရက် ၂၀ အတွင်းချေရင် Cash discount 2% ($396) ထပ်နှုတ် → တကယ်ချေရမှာ $19,404။"
      ]
    },
    {
      title: "၃။ ကတ် ၄ မျိုး အလွယ်မှတ်နည်း",
      explanationMy: "Debit Card = ဘဏ်ထဲက ချက်ချင်းဖြတ် | Credit Card = အကြွေးသုံးပြီး အရစ်ကျပြန်ဆပ် | Charge Card = လကုန်တာနဲ့ တစ်ပြားမကျန် အပြည့်ပြန်ဆပ် | Cheque Guarantee Card = ချက်လက်မှတ် ငွေထွက်မယ်လို့ ဘဏ်က အာမခံတဲ့ကတ်။"
    },
    {
      title: "၄။ Contra Entry (C)",
      explanationMy: "ကိုယ့်ဆိုင်အတွင်းမှာပဲ Cash နဲ့ Bank အချင်းချင်း လွှဲပြောင်းတာကို Contra Entry လို့ခေါ်ပြီး Folio မှာ 'C' လို့ ရေးပါတယ်။",
      examples: [
        "ဆိုင်ငွေသား $120 ဘဏ်ထဲသွားအပ်: Dr Bank $120 / Cr Cash $120",
        "ဘဏ်ကနေ ဆိုင်သုံးငွေသား $40 ထုတ်လာ: Dr Cash $40 / Cr Bank $40"
      ]
    }
  ],
  comics: [
    {
      title: "Trade vs Cash Discount",
      uMaung: "Trade Discount နဲ့ Cash Discount ဘာကွာလဲ?",
      saryayma: "Trade Discount က Ledger ထဲ မပေါ်ဘူး! Cash Discount ကတော့ Cash Book ထဲ Discount Allowed / Received အနေနဲ့ မှတ်ရတယ်!",
      caption: "Trade = Net price ပဲသွင်း | Cash = သီးသန့်အကောင့်ပေါ်"
    }
  ],
  exercises: [
    {
      title: "Question (4) — Pay quick",
      question: "List price $22,000. 10% trade discount, 2% cash discount within 20 days. (a) After 20 days? (b) Within 20 days?",
      answer: "(a) $19,800 | (b) $19,404",
      explanation: "Trade discount = $2,200 → Net = $19,800. Cash discount (2%) = $396 → Paid = $19,404."
    }
  ]
};
