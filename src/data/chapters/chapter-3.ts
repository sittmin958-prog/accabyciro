import { Chapter } from "./types";

export const chapter3: Chapter = {
  slug: "chapter-3",
  number: 3,
  title: "Cash Book",
  titleMy: "ငွေစာရင်းစာအုပ် (စာမျက်နှာ ၁၉–၂၈)",
  pages: "Pages 19–28",
  notes: [
    {
      title: "Cash Book Definition",
      en: "Book of prime entry for recording receipts into and payments from the business bank account. May also include the ledger account for cash and bank.",
      my: "လုပ်ငန်း၏ ဘဏ်အကောင့်ထဲသို့ ငွေဝင်မှုများ (Receipts) နှင့် ဘဏ်အကောင့်မှ ငွေထွက်မှုများ (Payments) ကို မှတ်တမ်းတင်သော မူလစာရင်းသွင်းစာအုပ် ဖြစ်သည်။ ငွေသား (Cash) နှင့် ဘဏ် (Bank) တို့၏ Ledger အကောင့်များအဖြစ်လည်း ပါဝင်နိုင်သည်။",
    },
    {
      title: "Types of Discount (Trade vs Cash)",
      en: "Trade discount: reduction from list price (does not appear in the ledger). Cash discount (settlement/prompt payment discount): optional reduction in amount payable. Discount allowed = given to customer. Discount received = given by supplier.",
      my: "• Trade discount: စာရင်းဈေး (List price) မှ လျှော့ပေးခြင်း ဖြစ်ပြီး Ledger ထဲ မပေါ်ပါ။
• Cash discount: ငွေစောစောပေးချေသည့်အခါ လျှော့ပေးခြင်း ဖြစ်သည်။
• Discount allowed: ဖောက်သည်ထံ လျှော့ပေးငွေ (Expense — Cash Book Dr ဘက်)။
• Discount received: ပေးသွင်းသူထံမှ လျှော့ရငွေ (Income — Cash Book Cr ဘက်)။",
    },
    {
      title: "Method of Payment",
      en: "Cash (notes and coins), Cheque (Bearer, Order, Crossed, Account payee's), Cards (Credit card, Debit card, Cheque guarantee card, Charge card).",
      my: "• Credit card: အကြွေးကန့်သတ်ချက်ထဲမှ ပေးချေပြီး နောက်မှ ကတ်ကုမ္ပဏီသို့ ပြန်ဆပ်ရသော ကတ်။
• Debit card: ဘဏ်အကောင့်မှ ချက်ချင်း အီလက်ထရွန်းနစ်နည်းဖြင့် လွှဲပေးသော ကတ်။
• Cheque guarantee card: ကတ်ကန့်သတ်ပမာဏအထိ ချက်လက်မှတ်ကို ဘဏ်က အာမခံသော ကတ်။
• Charge card: Credit card နှင့်တူသော်လည်း လစဉ်အပြည့် ပြန်ဆပ်ရသော ကတ်။",
    },
    {
      title: "Cash Book Formats (4 Types)",
      en: "Two-column Cash Book (Cash, Bank), Three-column Cash Book (Discount, Cash, Bank), Cash Receipts Book, Cash Payments Book.",
      my: "• Two-column: Cash & Bank ကော်လံ ၂ ခု။
• Three-column: Discount, Cash & Bank ကော်လံ ၃ ခု။
• Cash Receipts Book: ငွေဝင်စာအုပ်။
• Cash Payments Book: ငွေထွက်စာအုပ်။",
    },
  ],
  comics: [
    {
      title: "Trade Discount vs Cash Discount",
      uMaung: "Trade Discount နဲ့ Cash Discount ဘာကွာလဲ စာရေးမ?",
      saryayma: "Trade Discount က Ledger ထဲ မပေါ်ဘူး! Cash Discount ကတော့ စောစောငွေချေလို့ရတာမို့ Cash Book ထဲ Discount Allowed / Received အနေနဲ့ မှတ်ရတယ်!",
      caption: "Trade Discount = Net price ပဲသွင်း | Cash Discount = Ledger မှာသီးသန့်ပေါ်",
    },
  ],
  exercises: [
    {
      title: "Question (4) — Pay quick (Trade & Cash Discount)",
      question: "List price $22,000. 10% trade discount, and 2% cash discount for payment within 20 days. (a) Pay after 20 days? (b) Pay within 20 days?",
      answer: "(a) $19,800 | (b) $19,404",
      explanation: "Trade discount = 22,000 × 10% = $2,200 → Net = $19,800. Within 20 days cash discount = 19,800 × 2% = $396 → Paid = $19,404.",
    },
  ],
};
