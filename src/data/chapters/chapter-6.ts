import { Chapter } from "./types";

export const chapter6: Chapter = {
  slug: "chapter-6",
  number: 6,
  title: "Maintaining Petty Cash",
  titleMy: "အသေးစားငွေသား ထိန်းသိမ်းခြင်း (စာမျက်နှာ ၅၂–၆၁)",
  pages: "Pages 52–61",
  notes: [
    {
      title: "1.1–1.3 Petty Cash & Vouchers",
      en: "Petty cash is notes and coins kept for low-value items (tea, coffee, stamps, taxi). An I.O.U. note is placed in the tin when cash is taken, then replaced by a petty cash voucher with supporting receipt.",
      my: "Petty cash သည် တန်ဖိုးနည်းအသုံးစရိတ်များ (လက်ဖက်ရည်၊ တံဆိပ်ခေါင်း၊ တက္ကစီခ) အတွက် သိမ်းထားသော ငွေသားဖြစ်သည်။ ငွေထုတ်ချိန်တွင် I.O.U. ထည့်ထားပြီး ပြန်ရောက်လျှင် Voucher နှင့် ပြေစာပူးတွဲလဲလှယ်ရသည်။"
    },
    {
      title: "1.4 Imprest vs Non-Imprest System",
      en: "Imprest amount = balance in tin + IOUs + payment vouchers - receipt vouchers. Top up amount = payment vouchers + IOUs - receipt vouchers. Non-imprest = any other replenishment method.",
      my: "Imprest system (Cash float): သတ်မှတ်ထားသော အသေငွေပမာဏ ပြန်ပြည့်အောင် ဖြည့်တင်းပေးသည့်စနစ်။\nImprest = Tin balance + IOUs + Payment vouchers - Receipt vouchers။\nNon-imprest: အခြားမည်သည့် ဖြည့်တင်းမှုနည်းလမ်းမဆို။"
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
      question: "(1) Tin $50, vouchers $150. Imprest? (2) Imprest $150, tin $15. Vouchers?",
      answer: "(1) $200 | (2) $135",
      explanation: "Imprest = 50 + 150 = $200. Vouchers = 150 - 15 = $135."
    }
  ]
};
