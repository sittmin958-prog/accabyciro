import { Chapter } from "./types";

export const chapter6: Chapter = {
  slug: "chapter-6",
  number: 6,
  title: "Maintaining Petty Cash",
  titleMy: "အသေးစားငွေသား ထိန်းသိမ်းခြင်း (စာမျက်နှာ ၅၂–၆၁)",
  pages: "Pages 52–61",
  notes: [
    {
      title: "1.1–1.3 Petty Cash, I.O.U. & Vouchers",
      en: "Petty cash is notes and coins kept for low-value items (tea, coffee, stamps, taxi). An I.O.U. note is placed in the tin when cash is taken, then replaced by a petty cash voucher with supporting receipt. Voucher includes date, number, details, net, sales tax, total, signature, authorised by.",
      my: "Petty cash သည် တန်ဖိုးနည်းအသုံးစရိတ်များ (လက်ဖက်ရည်၊ တံဆိပ်ခေါင်း၊ တက္ကစီခ) အတွက် သိမ်းထားသော ငွေသားဖြစ်သည်။ ငွေထုတ်ချိန်တွင် I.O.U. ထည့်ထားပြီး ပြန်ရောက်လျှင် Voucher နှင့် ပြေစာပူးတွဲလဲလှယ်ရသည်။"
    },
    {
      title: "1.4 Imprest vs Non-Imprest System",
      en: "Imprest amount = balance in tin + IOUs + payment vouchers - receipt vouchers. Top up amount = payment vouchers + IOUs - receipt vouchers. Non-imprest = any other replenishment method.",
      my: "Imprest system (Cash float): သတ်မှတ်ထားသော အသေငွေပမာဏ ပြန်ပြည့်အောင် ဖြည့်တင်းပေးသည့်စနစ်။\nImprest = Tin balance + IOUs + Payment vouchers - Receipt vouchers။\nTop-up = Payment vouchers + IOUs - Receipt vouchers။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Petty Cash သုံးလို့ရတာ vs မရတာ",
      explanationMy: "ပရင်တာ $105 လို တန်ဖိုးကြီးပစ္စည်းကို Petty cash နဲ့ မပေးရပါဘူး (ဘဏ်ကလွှဲ)။ ပန်း $8.99၊ စက္ကူခွက် $6.99 လို တန်ဖိုးနည်းပစ္စည်းတွေပဲ Petty cash နဲ့ ပေးရပါတယ်။"
    },
    {
      title: "၂။ Imprest System (အသေငွေပမာဏစနစ်)",
      explanationMy: "လဆန်းမှာ ဗူးထဲ $100 ထည့်ပေးထားတယ်။ တစ်လလုံး $80 သုံးလိုက်လို့ $20 ကျန်ရင် လကုန်မှာ ပြန်ပြည့်အောင် $80 ပဲ ပြန်ဖြည့် (Top-up) ပေးတာပါ။",
      examples: [
        "Tin $50, vouchers $150 → Imprest = 50 + 150 = $200",
        "Float $500, payment vouchers $400, receipt vouchers $60 → Top-up = 400 - 60 = $340"
      ],
      examTip: "တံဆိပ်ခေါင်းရောင်းရငွေလို Receipt voucher (ပြန်ဝင်ငွေ) ရှိရင် Top-up တွက်တဲ့အခါ နုတ်ပေးရပါတယ်!"
    }
  ],
  comics: [
    {
      title: "Imprest System",
      uMaung: "Float က $100 ရှိတာ၊ အခုဗူးထဲ $75 ကျန်တယ်ဆို ဘယ်လောက်ပြန်ဖြည့်ရမလဲ?",
      saryayma: "ပြန်ပြည့်အောင် $25 ပဲ ဖြည့်ရမှာပေါ့ ဦးမောင်! အဲ့ဒါ Imprest system လေ!",
      caption: "Top-up = Spent amount"
    }
  ],
  exercises: [
    {
      title: "Example 2 (Petty Cash Imprest)",
      question: "(1) Tin $50, vouchers $150. Imprest? (2) Imprest $150, tin $15. Vouchers? (3) Float $500, pay $400, rec $60. Top-up? (4) Imprest $500, pay $400, rec $60, IOU $5. Tin?",
      answer: "(1) $200 | (2) $135 | (3) $340 | (4) $155",
      explanation: "Imprest = Tin + IOUs + Payment vouchers - Receipt vouchers."
    },
    {
      title: "Question (1) — M Leighton (Feb 2017)",
      question: "Imprest $100, 31 Jan bal c/d $9.34. Total payments in Feb = $98.14.",
      answer: "Feb 1 cash restored = $90.66 | Feb 28 bal c/d = $1.86 | Mar 1 restored = $98.14",
      explanation: "100 - 9.34 = $90.66. 100 - 98.14 = $1.86."
    }
  ]
};
