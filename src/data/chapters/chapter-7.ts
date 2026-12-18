import { Chapter } from "./types";

export const chapter7: Chapter = {
  slug: "chapter-7",
  number: 7,
  title: "Sales Tax",
  titleMy: "အရောင်းအခွန် (စာမျက်နှာ ၆၁–၆၄)",
  pages: "Pages 61–64",
  notes: [
    {
      title: "Output vs Input Sales Tax",
      en: "Output tax (on sales): Dr Cash/Receivables (Gross) / Cr Sales (Net) / Cr Sales Tax. Input tax (on purchases): Dr Purchases (Net) / Dr Sales Tax / Cr Cash/Payables (Gross).",
      my: "• Output tax (အရောင်းပေါ်ကောက်သောအခွန် - Liability): Dr Cash/Receivables (Gross) | Cr Sales (Net) | Cr Sales Tax\n• Input tax (အဝယ်ပေါ်ပေးရသောအခွန် - Asset): Dr Purchases (Net) | Dr Sales Tax | Cr Cash/Payables (Gross)"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ ရွှေစည်းကမ်း: Sales နဲ့ Purchases မှာ Net (100%) ပဲသွင်း!",
      explanationMy: "Sales Tax က ဆိုင်ရဲ့ ဝင်ငွေလည်း မဟုတ်၊ အသုံးစရိတ်လည်း မဟုတ်ဘဲ အစိုးရကိုယ်စား ကောက်ပေး/ရှင်းပေးရတာပါ။ လကုန်ရင် Output Tax - Input Tax ခြားနားချက်ကို အခွန်ရုံးကို ပေးရပါတယ်။"
    },
    {
      title: "၂။ Exclusive vs Inclusive တွက်နည်း",
      explanationMy: "Exclusive (အခွန်မပါ Net 100%): အခွန်ရှာချင်ရင် ရိုးရိုးမြှောက် ($1,000 × 20% = $200)။ Inclusive (အခွန်ပါပြီး Gross 120%): 20/120 နဲ့ မြှောက်ရပါတယ် ($120 × 20/120 = $20)။",
      examTip: "Inclusive ကို × 20% တိုက်ရိုက်မြှောက်ရင် မှားပါတယ်! Gross × Tax% / (100 + Tax%) သုံးပါ!"
    }
  ],
  comics: [
    {
      title: "Gross vs Net",
      uMaung: "အခွန် 20% ပါပြီးသား Gross ဈေး $120 ဆို အခွန်က $24 လား?",
      saryayma: "မဟုတ်ဘူးနော်! Gross = 120% မို့ အခွန်က 120 × 20/120 = $20 ပဲ!",
      caption: "Gross = 100% + Tax%"
    }
  ],
  exercises: [
    {
      title: "Question (1) — Petra",
      question: "List price $2,500, 5% trade discount, 20% sales tax. Amount in sales account?",
      answer: "$2,375 (Option C)",
      explanation: "2,500 - 125 = $2,375 (Sales account မှာ အခွန်မထည့်ရပါ)။"
    },
    {
      title: "Question (2) — Janice",
      question: "Dress $130, shoes $70, jacket $190 (gross, incl. 20% tax). Total sales tax?",
      answer: "$65.00 (Option A)",
      explanation: "Total gross = 390. Tax = 390 × 20 / 120 = $65."
    },
    {
      title: "Question (3) — Ramsgate (17.5%)",
      question: "Outputs $60,000 (excl.), Inputs $40,286 (incl.), Open bal $3,400, Paid $2,600. Closing due?",
      answer: "$5,300 (Option D)",
      explanation: "Output = 10,500, Input = 6,000. (3,400 + 10,500) - (6,000 + 2,600) = $5,300."
    }
  ]
};
