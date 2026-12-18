import { Chapter } from "./types";

export const chapter5: Chapter = {
  slug: "chapter-5",
  number: 5,
  title: "Irrecoverable and Allowance Debts",
  titleMy: "မရနိုင်သောကြွေးမြီနှင့် ကြိုတင်လျာထားငွေ (စာမျက်နှာ ၄၇–၅၂)",
  pages: "Pages 47–52",
  notes: [
    {
      title: "1.1 Irrecoverable Debts (Bad Debts)",
      en: "Receivables that a customer cannot pay (financial difficulty, bankruptcy, fraud) must be written off. Journal: Dr Irrecoverable debt (expense) / Cr Trade receivables (asset). If a customer pays part, only the unpaid portion is written off.",
      my: "ဖောက်သည် မပေးဆပ်နိုင်တော့သော (ဒေဝါလီခံခြင်း၊ ငွေကြေးအခက်အခဲ၊ လိမ်လည်မှု) ရရန်ရှိငွေများကို စာရင်းမှ ဖြတ်ပစ် (Write off) ရသည်။\nJournal: Dr Irrecoverable debt (Expense တိုး) / Cr Trade receivables (Asset လျော့)။"
    },
    {
      title: "1.2 Allowance for Irrecoverable Debts",
      en: "An estimate of receivables that may not be recovered, netted off against trade receivables in the SOFP. Increase in allowance: Dr Irrecoverable Debts / Cr Allowance for Receivables. Decrease: Dr Allowance / Cr Irrecoverable Debts.",
      my: "ပြန်မရနိုင်ဖွယ်ရှိသော ရရန်ရှိငွေများကို ခန့်မှန်းလျာထားခြင်း ဖြစ်သည်။ နှစ်ကုန် SOFP တွင် Trade receivables မှ နုတ်ပြသည်။\nတိုးလာလျှင်: Dr Irrecoverable Debts / Cr Allowance for Receivables။\nလျော့သွားလျှင်: Dr Allowance for Receivables / Cr Irrecoverable Debts။"
    },
    {
      title: "Aged Receivables Analysis",
      en: "Report categorising receivables by age of invoice (0-30 days, 31-60 days) to identify overdue accounts for credit control.",
      my: "ဖောက်သည်များထံမှ ရရန်ရှိငွေများကို Invoice သက်တမ်းအလိုက် ခွဲခြားပြသသော ဇယားဖြစ်ပြီး အကြွေးထိန်းချုပ်ရေး (credit control) အတွက် အသုံးပြုသည်။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Write-off vs Allowance အလွယ်မှတ်နည်း",
      explanationMy: "Write-off (အပြီးဖြတ်ပစ်) = လုံးဝပြန်မရတော့ဘူးလို့ သေချာသွားပြီ (ဖောက်သည်အကောင့်ထဲကပါ အပြီးဖျက်)။ Allowance (ကြိုတင်လျာထား) = ပြန်ရချင်မှ ရမယ်လို့ မသေချာသေးဘူး၊ ဆက်တောင်းနေဦးမယ် (SOFP မှာပဲ နုတ်ပြ)။",
      examples: [
        "Sakura ဒေဝါလီခံ ($7,845.36): Dr Irrecoverable debt $7,845.36 / Cr Trade receivables $7,845.36",
        "Bakura ($780 ကျန်၊ $1 ကို $0.20 ပဲဆပ်မယ်): ပြန်ရမယ့်ငွေ $156။ မရတော့လို့ Write-off လုပ်ရမှာ $780 - $156 = $624။"
      ]
    },
    {
      title: "၂။ Allowance အတိုး/အလျော့ တွက်နည်း",
      explanationMy: "မနှစ်က Allowance ရှိနှင့်ပြီးသားဆိုရင် ခြားနားချက်ကိုပဲ စာရင်းသွင်းရပါတယ်။",
      examples: [
        "တိုးလာရင်: မနှစ်က $3,400၊ ဒီနှစ် $5,000 → $1,600 တိုး → Dr Irrecoverable Debts $1,600 / Cr Allowance $1,600",
        "လျော့သွားရင်: မနှစ်က $2,000၊ ဒီနှစ် $1,500 → $500 လျော့ → Dr Allowance $500 / Cr Irrecoverable Debts $500"
      ]
    }
  ],
  comics: [
    {
      title: "Write-off vs Allowance",
      uMaung: "ဒေဝါလီခံသွားတဲ့ Sakura ရဲ့ကြွေးကို ဘယ်လိုလုပ်မလဲ?",
      saryayma: "လုံးဝမရနိုင်တော့ရင် Write-off လုပ်! မသေချာသေးဘဲ ဆက်တောင်းနေရင်တော့ Allowance ထား!",
      caption: "သေချာမရ = Write-off | မသေချာ = Allowance"
    }
  ],
  exercises: [
    {
      title: "Question (1)",
      question: "b/d $8,600, Sales $44,000, Paid $49,000, Written off $180 + $420 = $600.",
      answer: "Closing Receivables c/d = $3,000 | SPL Expense = $600",
      explanation: "(8,600 + 44,000) - (49,000 + 600) = $3,000."
    },
    {
      title: "Question (2) — John Stamp",
      question: "b/d $68,000, Allow b/d $3,400, Sales $354,000, Cash $340,000, Written off $2,000, New Allow $5,000.",
      answer: "Closing Receivables = $80,000 | Increase in Allow = $1,600 | Total SPL = $3,600",
      explanation: "Write-off $2,000 + Increase in allowance $1,600 = $3,600."
    },
    {
      title: "Question (3)",
      question: "b/d $5,000, Allow b/d $100, Sales $2,000, Cash $4,000, Written off $120, New Allow = 5% of closing receivables.",
      answer: "Closing Receivables = $2,880 | New Allow = $144 (Inc $44) | Total SPL = $164",
      explanation: "5% × $2,880 = $144. Increase = $144 - $100 = $44. SPL = $120 + $44 = $164."
    }
  ]
};
