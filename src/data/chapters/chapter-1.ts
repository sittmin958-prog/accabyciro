import { Chapter } from "./types";

export const chapter1: Chapter = {
  slug: "chapter-1",
  number: 1,
  title: "Basic Bookkeeping Procedure",
  titleMy: "အခြေခံ စာရင်းကိုင် လုပ်ငန်းစဉ်",
  pages: "Pages 2–13",
  notes: [
    {
      title: "1.1.1 What is a Business?",
      en: "A business is an organisation that aims to make a profit for its owner. Profit is the difference between a business's income and expenses.",
      my: "လုပ်ငန်းဆိုသည်မှာ ပိုင်ရှင်အတွက် အမြတ်အစွန်းရရှိစေရန် ရည်ရွယ်ဖွဲ့စည်းထားသော အဖွဲ့အစည်းတစ်ခု ဖြစ်သည်။ အမြတ် (Profit) ဆိုသည်မှာ လုပ်ငန်း၏ ဝင်ငွေ (Income) နှင့် အသုံးစရိတ် (Expenses) တို့၏ ခြားနားချက် ဖြစ်သည်။",
      example: "ကော်ဖီရောင်းရငွေ $5,000 - အသုံးစရိတ် $3,500 = အမြတ် $1,500",
    },
    {
      title: "1.1.2 Ownership & Drawings",
      en: "Owners introduce assets into the business as capital. Business records should only include business transactions, not personal expenses. Withdrawals by a sole trader are called drawings.",
      my: "ပိုင်ရှင်များသည် လုပ်ငန်းထဲသို့ ပိုင်ဆိုင်မှုပစ္စည်းများကို မတည်ရင်းနှီးငွေ (Capital) အဖြစ် ထည့်သွင်းကြသည်။ ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ အသုံးစရိတ်များကို လုပ်ငန်းစာရင်းထဲ မထည့်ရပါ။ ကိုယ်ပိုင်ထုတ်ယူသုံးစွဲငွေကို Drawings ဟု ခေါ်သည်။",
    },
    {
      title: "1.1.3 Bookkeeping vs Accounting",
      en: "Bookkeeping is the act of recording financial transactions wholly and accurately. Accounting is the use of the information compiled by the bookkeeper to prepare financial statements.",
      my: "Bookkeeping သည် ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်များကို အပြည့်အစုံနှင့် တိကျမှန်ကန်စွာ မှတ်တမ်းတင်ခြင်း ဖြစ်သည်။ Accounting သည် ထိုအချက်အလက်များကို အသုံးပြု၍ ဘဏ္ဍာရေးရှင်းတမ်းများ ပြင်ဆင်ခြင်း ဖြစ်သည်။",
    },
  ],
  comics: [
    {
      title: "Capital vs Drawings",
      uMaung: "စာရေးမရေ... သားလေးကျောင်းလခပေးဖို့ ဆိုင်ငွေအံဆွဲထဲက $200 ယူလိုက်ပြီနော်၊ ဆိုင်စရိတ်ထဲ ထည့်ရေးလိုက်!",
      saryayma: "မရဘူးနော် ဦးမောင်! အဲ့ဒါ ဆိုင်စရိတ် (Expense) မဟုတ်ဘူး၊ Drawings (ကိုယ်ပိုင်ထုတ်ယူငွေ) ပါ!",
      caption: "လုပ်ငန်းစရိတ်နဲ့ ပိုင်ရှင်ရဲ့ ကိုယ်ပိုင်အသုံးစရိတ်ကို မရောရပါဘူး။",
    },
  ],
  exercises: [
    {
      title: "Activity 1 (Q1–Q3)",
      question: "1. Bookkeeping vs Accounting? 2. What is profit? 3. Can business accounts include personal expenses?",
      answer: "1. Bookkeeping records transactions; Accounting prepares financial statements. 2. Profit = Income - Expenses. 3. No.",
      explanation: "စာအုပ် စာမျက်နှာ ၆–၇ ပါ အခြေခံအဓိပ္ပာယ်ဖွင့်ဆိုချက်များအတိုင်း ဖြေဆိုရပါသည်။",
    },
    {
      title: "Question (1) — Day Books (Year 8, Jan)",
      question: "Enter the transactions in the Sales, Purchases, Returns Inwards and Returns Outwards Day Books (with 10%, 15%, 20% trade discounts).",
      answer: "Sales: $1,231 | Purchases: $566 | Returns Inwards: $118 | Returns Outwards: $67.40",
      explanation: "Trade discount ပါလျှင် List price ထဲမှ discount ကို အရင်နှုတ်ပြီးမှ Day Book ထဲ ထည့်ရပါသည်။",
    },
  ],
};
