import { Chapter } from "./types";

export const chapter1: Chapter = {
  slug: "chapter-1",
  number: 1,
  title: "Basic Bookkeeping Procedure",
  titleMy: "အခြေခံ စာရင်းကိုင် လုပ်ငန်းစဉ် (စာမျက်နှာ ၂–၁၃)",
  pages: "Pages 2–13",
  notes: [
    {
      title: "1.1.1 What is a Business?",
      en: "A business is an organisation that aims to make a profit for its owner. Profit is the difference between a business's income and expenses. Income is derived mainly from a business's sales of goods or services. Expenses are the amounts that a business pays to operate.",
      my: "လုပ်ငန်းဆိုသည်မှာ ပိုင်ရှင်အတွက် အမြတ်အစွန်းရရှိစေရန် ရည်ရွယ်ဖွဲ့စည်းထားသော အဖွဲ့အစည်းတစ်ခု ဖြစ်သည်။ အမြတ် (Profit) ဆိုသည်မှာ လုပ်ငန်း၏ ဝင်ငွေ (Income) နှင့် အသုံးစရိတ် (Expenses) တို့၏ ခြားနားချက် ဖြစ်သည်။ ဝင်ငွေသည် အဓိကအားဖြင့် ကုန်ပစ္စည်း သို့မဟုတ် ဝန်ဆောင်မှုများ ရောင်းချခြင်းမှ ရရှိသည်။ အသုံးစရိတ်ဆိုသည်မှာ လုပ်ငန်းလည်ပတ်ရန်အတွက် လုပ်ငန်းက ပေးချေရသော ငွေပမာဏများ ဖြစ်သည်။",
      example: "Profit = Income - Expenses"
    },
    {
      title: "1.1.2 Ownership and Recording of Transactions",
      en: "Owners introduce assets into the business as capital. The business's records should only include transactions specifically related to its operations, not transactions concerning the owner's personal expenses. FA1 assumes that the business is owned and controlled by one person, known as a sole trader. Legally, there is no distinction between a business and its owner as a sole trader. A sole trader may withdraw assets (i.e. cash) from the business as drawings. Another type of business, a company, is an entity legally separate from its owners. This is beyond the scope of FA1.",
      my: "ပိုင်ရှင်များသည် လုပ်ငန်းထဲသို့ ပိုင်ဆိုင်မှုပစ္စည်းများ (Assets) ကို မတည်ရင်းနှီးငွေ (Capital) အဖြစ် ထည့်သွင်းကြသည်။ လုပ်ငန်း၏ စာရင်းမှတ်တမ်းများတွင် လုပ်ငန်းလည်ပတ်မှုနှင့် တိုက်ရိုက်သက်ဆိုင်သော လုပ်ဆောင်ချက်များကိုသာ ထည့်သွင်းသင့်ပြီး၊ ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ အသုံးစရိတ်များကို မထည့်သွင်းရပါ။ FA1 တွင် လုပ်ငန်းကို လူတစ်ဦးတည်းကသာ ပိုင်ဆိုင်ထိန်းချုပ်သည်ဟု ယူဆပြီး တစ်ဦးတည်းပိုင်လုပ်ငန်းရှင် (Sole trader) ဟု ခေါ်သည်။ ဥပဒေအရ တစ်ဦးတည်းပိုင်လုပ်ငန်းတွင် လုပ်ငန်းနှင့် ပိုင်ရှင်အကြား ခွဲခြားသတ်မှတ်ထားခြင်း မရှိပါ။ တစ်ဦးတည်းပိုင်လုပ်ငန်းရှင်သည် လုပ်ငန်းမှ ငွေသား/ပစ္စည်း ထုတ်ယူသုံးစွဲခြင်းကို Drawings ဟု ခေါ်သည်။ ကုမ္ပဏီ (Company) မှာမူ ဥပဒေအရ ပိုင်ရှင်များနှင့် သီးခြားစီဖြစ်သော အဖွဲ့အစည်းတစ်ခု ဖြစ်သည်။"
    },
    {
      title: "1.1.3 The Need for Accounting",
      en: "Bookkeeping is the act of recording financial transactions wholly and accurately. A bookkeeper records the past activities of the business. Accounting is the use of the information compiled by the bookkeeper to prepare the financial statements of an organisation.",
      my: "Bookkeeping (စာရင်းမှတ်သားခြင်း) သည် ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်များကို အပြည့်အစုံနှင့် တိကျမှန်ကန်စွာ မှတ်တမ်းတင်ခြင်း ဖြစ်သည်။ Bookkeeper သည် လုပ်ငန်း၏ ပြီးခဲ့သော လှုပ်ရှားမှုများကို မှတ်တမ်းတင်သည်။ Accounting (စာရင်းကိုင်ပညာ) သည် Bookkeeper စုစည်းထားသော အချက်အလက်များကို အသုံးပြု၍ အဖွဲ့အစည်းတစ်ခု၏ ဘဏ္ဍာရေးရှင်းတမ်းများ (Financial statements) ကို ပြင်ဆင်ခြင်း ဖြစ်သည်။"
    },
    {
      title: "1.1.4 Accounting for Business Transactions (5 Steps)",
      en: "1. Business Transactions -> 2. Financial Documents [Recording Data] -> 3. General Ledger Accounts [Classifying Data] -> 4. Trial Balance [Summarising Data] -> 5. Financial Statements [Communicating Data].",
      my: "၁။ Business Transactions: အရောင်း၊ အဝယ်၊ လစာပေးခြင်း စသည်။\n၂။ Financial Documents: သက်သေအထောက်အထား (Invoice, Remittance advice)။\n၃။ General Ledger Accounts: Double Entry ဖြင့် အကောင့်ခွဲခြားထည့်သွင်းခြင်း။\n၄။ Trial Balance: နှစ်ကုန်တွင် အမှားအယွင်းစစ်ရန် အကျဉ်းချုပ်စုစည်းခြင်း။\n၅။ Financial Statements: Statement of Profit or Loss နှင့် Statement of Financial Position ပြင်ဆင်ခြင်း။"
    },
    {
      title: "1.1.5 Users of Financial Information & RFashion Scenario",
      en: "Users: Tax Authorities, Future Investors, Bank Managers, Suppliers. Scenario: Rajiv sets up RFashion (clothes). Hannah (accountant) sets up bank and accounting systems. Tisha (trainee) records transactions as bookkeeper.",
      my: "• Tax Authorities (အခွန်အာဏာပိုင်)၊ Future Investors (ရင်းနှီးမြှုပ်နှံသူ)၊ Bank Managers (ဘဏ်မန်နေဂျာ)၊ Suppliers (ကုန်ပစ္စည်းပေးသွင်းသူ)။\n• ဇာတ်လမ်း: Rajiv ၏ RFashion အဝတ်အထည်ဆိုင်၊ စာရင်းကိုင် Hannah၊ စာရင်းမှတ်သားသူ Tisha။"
    },
    {
      title: "1.2 Business Transactions (8 Types)",
      en: "Sales, Sale returns, Purchases, Purchase returns, Payments, Payment receipts, Petty cash payments, Payroll payments.",
      my: "Sales (အရောင်း), Sale returns (အရောင်းပြန်အပ်), Purchases (အဝယ်), Purchase returns (အဝယ်ပြန်ပို့), Payments (ငွေပေးချေမှု), Payment receipts (ငွေလက်ခံရရှိမှု), Petty cash payments (အသေးစားငွေသားပေးချေမှု), Payroll payments (လစာပေးချေမှု)။"
    },
    {
      title: "1.3 Financial Documents (11 Types)",
      en: "Quotation, Purchase order, Delivery note, GRN, Invoice, Credit Note, Debit Note, Statement of Account, Remittance Advice, Cheque, Petty Cash Voucher.",
      my: "1. Quotation (ဈေးနှုန်းကမ်းလှမ်းလွှာ) 2. Purchase order (အဝယ်အမှာစာ) 3. Delivery note (ပစ္စည်းပို့လွှာ) 4. GRN (ကုန်ပစ္စည်းလက်ခံမှတ်တမ်း) 5. Invoice (ဘောင်ချာ) 6. Credit Note (အကြွေးလျှော့စာရွက် - supplier ထုတ်ပေး) 7. Debit Note (အကြွေးလျှော့တောင်းခံလွှာ - customer တောင်းဆို) 8. Statement of Account (စာရင်းရှင်းတမ်း) 9. Remittance Advice (ငွေပေးချေမှုအကြောင်းကြားစာ) 10. Cheque (ချက်လက်မှတ်) 11. Petty Cash Voucher (အသေးစားငွေသားဘောင်ချာ)။"
    },
    {
      title: "2.1 Cash vs Credit, Cycle & 7 Books of Original Entry",
      en: "Cash = immediate payment. Credit = future payment. Cycle: Journalising, Posting, Trial balance, Adjusting, Closing, Financial Statements. Books: Sales Day Book, Purchases Day Book, Returns Inwards Book, Returns Outwards Book, Cash Book, Petty Cash Book, General Journal.",
      my: "Cash = ချက်ချင်းငွေသားပေးချေခြင်း။ Credit = နောင်တွင်ငွေချေ/လက်ခံခြင်း။ Sales Ledger = တစ်ဦးချင်း အကြွေးဝယ်ဖောက်သည်။ Purchases Ledger = တစ်ဦးချင်း အကြွေးပေးသွင်းသူ။"
    }
  ],
  teacherNotes: [
    {
      title: "၁။ လုပ်ငန်းဆိုတာ ဘာလဲ? (What is a Business?)",
      explanationMy: "ကလေးတို့ရေ... လုပ်ငန်း (Business) ဆိုတာ တိုတိုရှင်းရှင်းပြောရရင် ပိုင်ရှင်အတွက် အမြတ် (Profit) ရှာပေးဖို့ ဖွင့်ထားတဲ့ အဖွဲ့အစည်းပါ။ ဝင်ငွေ (Income) ထဲက အသုံးစရိတ် (Expenses) ကို နုတ်လိုက်ရင် အမြတ် (Profit) ရပါတယ်။",
      examples: [
        "ဥပမာ (၁) — ကော်ဖီဆိုင်: ဦးမောင်က ကော်ဖီရောင်းရငွေ $5,000၊ ဆိုင်ငှားခ+ကော်ဖီမှုန့်+လစာ $3,500 ကုန်ရင် အမြတ်က $5,000 − $3,500 = $1,500 ပါ။",
        "ဥပမာ (၂) — ဆံပင်ညှပ်ဆိုင် (ဝန်ဆောင်မှု): ဆံပင်ညှပ်ခ $2,000 ရပြီး မီတာခနဲ့ ဆီဖိုး $800 ကုန်ရင် အမြတ် $1,200 ရပါတယ်။"
      ]
    },
    {
      title: "၂။ ပိုင်ရှင်ရဲ့ ငွေနဲ့ ဆိုင်ရဲ့ ငွေ ခွဲမှတ်ခြင်း (Capital vs Drawings)",
      explanationMy: "ဆိုင်စာရင်းထဲမှာ ဆိုင်နဲ့ဆိုင်တာပဲ ရေးရမယ်၊ ပိုင်ရှင်ရဲ့ အိမ်စရိတ်တွေ လုံးဝမရေးရဘူး။",
      examples: [
        "Capital: ဦးမောင်က ဆိုင်ဖွင့်ဖို့ ဘဏ်ထဲ $10,000 ထည့်တာ၊ ကိုယ်ပိုင်ကားကို ဆိုင်ပစ္စည်းပို့ဖို့ ထည့်တာ။",
        "Drawings: သားကျောင်းလခပေးဖို့ ဆိုင်အံဆွဲထဲက $200 ယူသွားတာ၊ ဆိုင်က တီရှပ်တစ်ထည်ကို အိမ်မှာဝတ်ဖို့ ယူသွားတာ။"
      ],
      examTip: "Drawings ကို Expense (ဆိုင်စရိတ်) လို့ မှားရေးရင် အမြတ်နည်းသွားမယ်—Drawings လို့ပဲ သီးသန့်မှတ်ရပါမယ်!"
    },
    {
      title: "၃။ Bookkeeping vs Accounting",
      explanationMy: "မုန့်ဆိုင်မှာ နေ့တိုင်း မုန့်ဘယ်နှစ်ခုရောင်းရလဲ၊ ဂျုံဖိုးဘယ်လောက်ကုန်လဲ လိုက်ရေးတဲ့ ညီမလေးက Bookkeeper။ လကုန်/နှစ်ကုန်မှ အမြတ်အရှုံးရှင်းတမ်း ထုတ်ပေးတဲ့ ဆရာမကြီးက Accountant။"
    },
    {
      title: "၄။ ဘဏ္ဍာရေးစာရွက်စာတမ်း ၁၁ မျိုးကို ဇာတ်လမ်းလို မှတ်မယ်",
      explanationMy: "RFashion က စက်ရုံဆီက အင်္ကျီအကြွေးဝယ်တယ်လို့ မြင်ယောင်ကြည့်ပါ: 1. Quotation (ဈေးစာရင်းပို့) → 2. Purchase Order (အထည် ၁၀၀ မှာ) → 3. Delivery Note (ပစ္စည်းလာပို့၊ လက်မှတ်ထိုး) → 4. GRN (ဂိုဒေါင်မှူးစစ်) → 5. Invoice (ဘောင်ချာပို့) → 6. Debit Note (ပြဲနေလို့ $50 လျှော့တောင်း) → 7. Credit Note (စက်ရုံက $50 လျှော့ပေး) → 8. Statement of Account (လကုန် $450 ကျန်ကြောင်းပို့) → 9. Remittance Advice (ဘယ်ဘောင်ချာချေလဲ အကြောင်းကြား) → 10. Cheque (ချက်လက်မှတ်ပေး) → 11. Petty Cash Voucher (ရေသန့်ဖိုး $2 ဖြတ်ပိုင်း)။"
    },
    {
      title: "၅။ Day Books နဲ့ Trade Discount တွက်နည်း",
      explanationMy: "Trade discount ကို အရင်နှုတ်ပြီး Net amount ကိုပဲ Day Book ထဲ ထည့်ရပါတယ်။",
      examples: [
        "K Devine ဆီ မူလဈေး $320 ကို 10% trade discount နဲ့ ရောင်း: Discount = $32 → Sales Day Book ထဲ $288 ပဲ ရေး။",
        "မူလဈေး $60 ဖိုး ပြန်အပ်ရင်လည်း 10% ပြန်နှုတ် → Returns Inwards Book ထဲ $54 ပဲ ရေး။"
      ]
    }
  ],
  comics: [
    {
      title: "Capital vs Drawings",
      uMaung: "သားလေးကျောင်းလခပေးဖို့ ဆိုင်ငွေအံဆွဲထဲက $200 ယူလိုက်ပြီ၊ ဆိုင်စရိတ်ထဲ ထည့်ရေးလိုက်!",
      saryayma: "မရဘူးနော် ဦးမောင်! အဲ့ဒါ ဆိုင်စရိတ် (Expense) မဟုတ်ဘူး၊ Drawings (ကိုယ်ပိုင်ထုတ်ယူငွေ) ပါ!",
      caption: "လုပ်ငန်းစရိတ်နဲ့ ပိုင်ရှင်ရဲ့ ကိုယ်ပိုင်အသုံးစရိတ်ကို မရောရပါဘူး။"
    }
  ],
  exercises: [
    {
      title: "Activity 1 (Pages 6–7)",
      question: "1. Bookkeeping vs accounting? 2. What is profit? 3. Can business accounts include personal expenses?",
      answer: "1. Bookkeeping records; Accounting prepares financial statements. 2. Profit = Income - Expenses. 3. No.",
      explanation: "စာမျက်နှာ ၂–၃ ပါ အဓိပ္ပာယ်ဖွင့်ဆိုချက်များအတိုင်း ဖြေဆိုရပါသည်။"
    },
    {
      title: "Question (1) — Year 8, Jan (Day Books)",
      question: "Enter Jan transactions with 10%, 15%, 20% trade discounts into day books.",
      answer: "Sales: $1,231 | Purchases: $566 | Returns Inwards: $118 | Returns Outwards: $67.40",
      explanation: "Trade discount ကို အရင်နှုတ်ပြီး Net amount ကိုသာ Day Book ထဲ ထည့်ရပါသည်။"
    },
    {
      title: "Question (2) — 20x8, May (Day Books)",
      question: "Enter May transactions into day books.",
      answer: "Sales: $773 | Purchases: $450 | Returns Outwards: $34 | Returns Inwards: $30",
      explanation: "Sales: 56+148+145+89+78+257 | Purchases: 144+25+76+24+58+123"
    },
    {
      title: "Question (3) — 20x9, July (Day Books)",
      question: "Enter July transactions into day books.",
      answer: "Purchases: $1,776 | Sales: $1,854 | Returns Outwards: $46 | Returns Inwards: $40",
      explanation: "Purchases: 380+500+106+200+180+410 | Sales: 510+246+356+307+250+185"
    }
  ]
};
