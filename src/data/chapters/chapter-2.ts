import { Chapter } from "./types";

export const chapter2: Chapter = {
  slug: "chapter-2",
  number: 2,
  title: "Double Entry Bookkeeping",
  titleMy: "နှစ်ဖက်စာရင်းသွင်း စာရင်းကိုင်စနစ် ",
  pages: "Pages ",
  notes: [
    {
      title: "1.1 Introduction to Double-Entry Bookkeeping",
      en: "Financial transactions are entered into the general ledger accounts using double-entry bookkeeping. Every financial transaction gives rise to two accounting entries, a debit and a credit entry, in different ledger accounts. The total debit value always equals the total credit value in the ledger accounts at any time.",
      my: "ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်တိုင်းတွင် မတူညီသော Ledger အကောင့်များ၌ Debit (ဘယ်ဘက်) စာရင်းတစ်ခုနှင့် Credit (ညာဘက်) စာရင်းတစ်ခု ဟူ၍ စာရင်းသွင်းချက် ၂ ခု အမြဲဖြစ်ပေါ်သည်။ စုစုပေါင်း Debit တန်ဖိုးသည် စုစုပေါင်း Credit တန်ဖိုးနှင့် အမြဲညီမျှသည်။",
      example: "ပစ္စည်းပို့ကားကို ငွေသားဖြင့် ဝယ်လျှင် ကား (Asset) တိုးလာပြီး ငွေသား (Cash) လျော့သွားသည်။",
    },
    {
      title: "1.2 Journal Entries (ဂျာနယ်စာရင်းသွင်းချက်များ)",
      en: "Journal entries specify which accounts should be debited and which should be credited when a transaction is posted to the ledger accounts. It also includes a narrative explaining the transaction.",
      my: "Journal entries သည် မည်သည့်အကောင့်ကို Debit သွင်းရမည်၊ မည်သည့်အကောင့်ကို Credit သွင်းရမည်ကို အတိအကျ ဖော်ပြပေးပြီး ရှင်းလင်းချက် (Narrative) လည်း ပါဝင်သည်။",
      example: "Dr: Cash $100 // Cr: Sales $100 (Being a cash sale.)",
    },
    {
      title: "Rules of Journal Entry Posting (DEAD CLIC)",
      en: "Asset, Drawing, Expenditure: Debit increases, Credit decreases. Capital, Liability, Income: Credit increases, Debit decreases.",
      my: "• D.E.A.D = Debit (Expenses, Assets, Drawings) → တိုးရင် Dr၊ လျော့ရင် Cr
• C.L.I.C = Credit (Liabilities, Income, Capital) → တိုးရင် Cr၊ လျော့ရင် Dr",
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
      title: "Activity 4 (စာမျက်နှာ ၁၆)",
      question: "Determine Debit and Credit for Cash Sale, Credit Sale, Receive Bank Loan, Receive Payment, Payment to Supplier, Cash Purchase, Credit Purchase, Repayment of Bank Loan.",
      answer: "8 Dr/Cr pairs",
      explanation: "Cash Sale: Dr Cash/Cr Sales | Credit Sale: Dr Receivables/Cr Sales | Receive Loan: Dr Bank/Cr Bank Loan | Receive Payment: Dr Cash/Cr Receivables | Payment to Supplier: Dr Payables/Cr Cash | Cash Purchase: Dr Purchases/Cr Cash | Credit Purchase: Dr Purchases/Cr Payables | Repay Loan: Dr Bank Loan/Cr Bank",
    },
    {
      title: "Question (2) — March (John)",
      question: "Enter the transactions in the ledger accounts and prepare a Trial Balance on March 31.",
      answer: "Trial Balance Total: Dr $9,520 = Cr $9,520",
      explanation: "Dr: Cash $3,100 | Furniture $2,000 | Purchases $2,400 | Rosy $1,650 | Sales Returns $50 | Rent $120 | Drawings $200 || Cr: Capital $5,000 | Smith $940 | Sales $3,520 | Purchases Returns $60",
    },
    {
      title: "Question (3) — July 2017",
      question: "Record the transactions for July, balance off all accounts, and extract a Trial Balance as at 31 July 2017.",
      answer: "Trial Balance Total: Dr $9,900 = Cr $9,900",
      explanation: "Dr: Cash $7,890 | Stationery $30 | Purchases $900 | Insurance $40 | Machinery $500 | Machinery Exp $50 | Green $320 | Wages $70 | Rent $100 || Cr: Capital $8,000 | White $830 | Sales $500 | Brown $500 | Purchases Returns $70",
    },
  ],
};
