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
