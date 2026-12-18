import { Chapter } from "./types";

export const chapter2: Chapter = {
  slug: "chapter-2",
  number: 2,
  title: "Double Entry Bookkeeping",
  titleMy: "နှစ်ဖက်စာရင်းသွင်း စာရင်းကိုင်စနစ်",
  pages: "Pages 13–19",
  notes: [
    {
      title: "1.1 Introduction to Double-Entry",
      en: "Every financial transaction gives rise to two accounting entries, a debit and a credit entry, in different ledger accounts. Total Debit always equals Total Credit.",
      my: "ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်တိုင်းတွင် မတူညီသော Ledger အကောင့်များ၌ Debit တစ်ခုနှင့် Credit တစ်ခု ဟူ၍ စာရင်းသွင်းချက် ၂ ခု အမြဲဖြစ်ပေါ်သည်။ Total Debit = Total Credit အမြဲညီမျှသည်။",
    },
    {
      title: "DEAD CLIC Rules",
      en: "Debit increases Expenses, Assets, Drawings. Credit increases Liabilities, Income, Capital.",
      my: "D.E.A.D (Expenses, Assets, Drawings) တိုးလျှင် Debit၊ လျော့လျှင် Credit။ C.L.I.C (Liabilities, Income, Capital) တိုးလျှင် Credit၊ လျော့လျှင် Debit။",
    },
  ],
  comics: [
    {
      title: "DEAD CLIC",
      uMaung: "Debit နဲ့ Credit က အမြဲရှုပ်နေတာပဲ!",
      saryayma: "DEAD CLIC လို့သာ မှတ်ထားလိုက်ပါ ဦးမောင်ရေ—D.E.A.D တိုးရင် Dr, C.L.I.C တိုးရင် Cr!",
      caption: "အလွယ်မှတ်နည်း: DEAD = Dr, CLIC = Cr",
    },
  ],
  exercises: [
    {
      title: "Question (2) — March (John)",
      question: "Enter the transactions in the ledger accounts and prepare a Trial Balance on March 31.",
      answer: "Trial Balance Total: Dr $9,520 = Cr $9,520",
      explanation: "Cash $3,100 | Furniture $2,000 | Purchases $2,400 | Rosy $1,650 | Sales Returns $50 | Rent $120 | Drawings $200 || Capital $5,000 | Smith $940 | Sales $3,520 | Purchases Returns $60",
    },
    {
      title: "Question (3) — July 2017",
      question: "Record the transactions for July, balance off all accounts, and extract a Trial Balance as at 31 July 2017.",
      answer: "Trial Balance Total: Dr $9,900 = Cr $9,900",
      explanation: "Cash $7,890 | Stationery $30 | Purchases $900 | Insurance $40 | Machinery $500 | Machinery Exp $50 | Green $320 | Wages $70 | Rent $100 || Capital $8,000 | White $830 | Sales $500 | Brown $500 | Purchases Returns $70",
    },
  ],
};
