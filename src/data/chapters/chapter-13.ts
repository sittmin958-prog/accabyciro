import { Chapter } from "./types";

export const chapter13: Chapter = {
  slug: "chapter-13",
  number: 13,
  title: "Company Final Account",
  titleMy: "ကုမ္ပဏီ နောက်ဆုံးစာရင်း (စာမျက်နှာ ၇၉–၈၁)",
  pages: "Pages 79–81",
  notes: [
    {
      title: "Types of Company & Shares",
      en: "Public limited company (PLC) & Private limited company (Ltd). Authorized vs Issued shares. Ordinary shares (equity) & % Preference shares.",
      my: "• ကုမ္ပဏီ ၂ မျိုး: Public limited company နှင့် Private limited company။\n• Shares: Authorized shares, Issued shares။\n• Share အမျိုးအစား: Ordinary shares (Equity) နှင့် % Preference shares။"
    },
    {
      title: "Debt vs Equity & Preference Shares",
      en: "Debt = mandatory repayment (loan notes → liability; interest → finance charge). Equity = no obligation to repay (ordinary shares → equity). Redeemable preference shares = liability (dividends as finance charge). Irredeemable preference shares = equity.",
      my: "• Debt (Loan notes): ပြန်ဆပ်ရန် တာဝန်ရှိသည် (Liability)၊ အတိုးသည် Finance charge။\n• Equity (Ordinary shares): ပြန်ဆပ်ရန် တာဝန်မရှိပါ။\n• Redeemable preference shares: Liability (Dividend = Finance charge)။\n• Irredeemable preference shares: Equity။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ Redeemable vs Irredeemable (အလွယ်မှတ်နည်း)",
      explanationMy: "ပြန်ဆပ်ရမယ့် တာဝန် (Obligation to repay) ရှိရင် Debt/Liability ဖြစ်ပြီး အတိုး/Dividend ကို SPL မှာ Finance Charge (Expense) အဖြစ် ပြရပါတယ်။ ပြန်ဆပ်ရမယ့် တာဝန်မရှိရင် Equity ဖြစ်ပါတယ်။",
      examples: [
        "Loan notes → Liability (Interest = Finance charge)",
        "Ordinary shares → Equity",
        "Redeemable preference shares → Liability (Dividend = Finance charge)",
        "Irredeemable preference shares → Equity"
      ]
    }
  ],
  comics: [
    {
      title: "Redeemable vs Irredeemable",
      uMaung: "Preference share က Debt လား Equity လား?",
      saryayma: "ပြန်ဆပ်ရမယ့် Redeemable ဆို Debt (Liability)၊ မဆပ်ရတဲ့ Irredeemable ဆို Equity ပါ!",
      caption: "Obligation to repay = Liability"
    }
  ],
  exercises: [
    {
      title: "Classification Check",
      question: "Where are loan notes and redeemable preference shares classified in the SOFP?",
      answer: "Liabilities (and interest/dividends as finance charges in SPL).",
      explanation: "ပြန်ဆပ်ရန် တာဝန်ရှိသောကြောင့် Debt/Liability အဖြစ် သတ်မှတ်သည်။"
    }
  ]
};
