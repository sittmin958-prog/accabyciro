import { Chapter } from "./types";

export const chapter2: Chapter = {
  slug: "chapter-2",
  number: 2,
  title: "Double Entry Bookkeeping",
  titleMy: "နှစ်ဖက်စာရင်းသွင်း စာရင်းကိုင်စနစ် (စာမျက်နှာ ၁၃–၁၉)",
  pages: "Pages 13–19",
  notes: [
    {
      title: "1.1 Introduction to Double-Entry",
      en: "Every financial transaction gives rise to two accounting entries, a debit and a credit entry, in different ledger accounts. Total debit always equals total credit.",
      my: "ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်တိုင်းတွင် Debit စာရင်းတစ်ခုနှင့် Credit စာရင်းတစ်ခု ဟူ၍ စာရင်းသွင်းချက် ၂ ခု အမြဲဖြစ်ပေါ်သည်။ Total Debit = Total Credit အမြဲညီမျှသည်။"
    },
    {
      title: "1.2 Journal Entries & DEAD CLIC",
      en: "Journal entries specify Dr, Cr, values, and narrative. Asset, Drawing, Expense: Dr increases, Cr decreases. Capital, Liability, Income: Cr increases, Dr decreases.",
      my: "D.E.A.D (Expenses, Assets, Drawings) တိုးလျှင် Dr၊ လျော့လျှင် Cr။ C.L.I.C (Liabilities, Income, Capital) တိုးလျှင် Cr၊ လျော့လျှင် Dr။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Double Entry ရဲ့ အခြေခံ သဘောတရား",
      explanationMy: "ငွေကြေးကိစ္စတစ်ခု ဖြစ်တိုင်း အနည်းဆုံး အကောင့် ၂ ခုကို သက်ရောက်မှုရှိပါတယ်။ တစ်ဖက်မှာ Debit (Dr — ဘယ်ဘက်) ရေးရင် နောက်တစ်ဖက်မှာ Credit (Cr — ညာဘက်) ကို ပမာဏအတူတူ ရေးရပါတယ်။",
      examples: [
        "ငွေသားပေးပြီး ဖုန်းဝယ်ရင်: ဖုန်း (Asset) ရောက်လာသလို၊ ငွေသား (Cash) ထွက်သွားတယ်။ နှစ်ဖက်လုံး တွဲရေးရပါတယ်။"
      ]
    },
    {
      title: "၂။ DEAD CLIC (အလွယ်မှတ်နည်း)",
      explanationMy: "D.E.A.D (Drawings, Expenses, Assets) တိုးလာရင် Dr၊ လျော့ရင် Cr။ C.L.I.C (Capital, Liabilities, Income) တိုးလာရင် Cr၊ လျော့ရင် Dr။",
      examTip: "ကိုယ့်ဆိုင်အတွက် ပစ္စည်းဝင်/ကုန်ကျစရိတ်တိုး = Dr | အကြွေးတင်/ပိုင်ရှင်ငွေထည့်/ရောင်းရငွေဝင် = Cr"
    },
    {
      title: "၃။ Journal Entry လက်တွေ့ ဥပမာ ၆ ခု",
      explanationMy: "Journal Entry ရေးတဲ့အခါ Dr အကောင့်၊ Cr အကောင့်၊ ငွေပမာဏ နဲ့ Narrative (အကြောင်းအရာတို) ပါရပါတယ်။",
      examples: [
        "1. ပိုင်ရှင်က ဘဏ်ထဲ $20,000 ထည့်: Dr Bank $20,000 / Cr Capital $20,000",
        "2. Furniture $1,500 ဘဏ်ကနေ ချက်ချင်းဝယ်: Dr Furniture $1,500 / Cr Bank $1,500",
        "3. ဝတ်စုံ $700 အကြွေးဝယ်: Dr Purchases $700 / Cr Payables $700",
        "4. Manisha ဆီ ငွေသား $300 ရောင်း: Dr Cash $300 / Cr Sales $300",
        "5. လစာ (Wages) $230 ငွေသားပေး: Dr Wages $230 / Cr Cash $230",
        "6. ပေးသွင်းသူ Smith ကို ငွေသား $1,000 ပြန်ဆပ်: Dr Smith $1,000 / Cr Cash $1,000"
      ]
    },
    {
      title: "၄။ T-Account နဲ့ Trial Balance",
      explanationMy: "T-Account လကုန်ရင် Dr/Cr ခြားနားချက်ကို Balance c/d အဖြစ် ရှာပြီး အကောင့်အားလုံး စုရေးလိုက်ရင် Trial Balance ထွက်ပါတယ်။ Dr ပေါင်းလဒ် = Cr ပေါင်းလဒ် ညီနေရပါမယ်။"
    }
  ],
  comics: [
    {
      title: "DEAD CLIC",
      uMaung: "Debit နဲ့ Credit က အမြဲရှုပ်နေတာပဲ!",
      saryayma: "DEAD CLIC လို့သာ မှတ်ထားလိုက်ပါ ဦးမောင်ရေ—D.E.A.D တိုးရင် Dr, C.L.I.C တိုးရင် Cr!",
      caption: "အလွယ်မှတ်နည်း: DEAD = Dr, CLIC = Cr"
    }
  ],
  exercises: [
    {
      title: "Question (2) — March (John)",
      question: "Prepare ledger accounts and Trial Balance on March 31.",
      answer: "Dr $9,520 = Cr $9,520",
      explanation: "Cash $3,100 | Furniture $2,000 | Purchases $2,400 | Rosy $1,650 | Sales Returns $50 | Rent $120 | Drawings $200 || Capital $5,000 | Smith $940 | Sales $3,520 | Purchases Returns $60"
    },
    {
      title: "Question (3) — July 2017",
      question: "Prepare ledger accounts and Trial Balance as at 31 July 2017.",
      answer: "Dr $9,900 = Cr $9,900",
      explanation: "Cash $7,890 | Stationery $30 | Purchases $900 | Insurance $40 | Machinery $500 | Machinery Exp $50 | Green $320 | Wages $70 | Rent $100 || Capital $8,000 | White $830 | Sales $500 | Brown $500 | Purchases Returns $70"
    }
  ]
};
