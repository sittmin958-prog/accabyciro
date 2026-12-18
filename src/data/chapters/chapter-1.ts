import { Chapter } from "./types";

export const chapter1: Chapter = {
  slug: "chapter-1",
  number: 1,
  title: "Basic Bookkeeping Procedure",
  titleMy: "အခြေခံ စာရင်းကိုင် လုပ်ငန်းစဉ် ",
  pages: "Pages",
  notes: [
    {
      title: "1.1.1 What is a Business? (လုပ်ငန်းဆိုတာ ဘာလဲ?)",
      en: "A business is an organisation that aims to make a profit for its owner. Profit is the difference between a business's income and expenses. Income is derived mainly from a business's sales of goods or services. Expenses are the amounts that a business pays to operate.",
      my: "လုပ်ငန်းဆိုသည်မှာ ပိုင်ရှင်အတွက် အမြတ်အစွန်းရရှိစေရန် ရည်ရွယ်ဖွဲ့စည်းထားသော အဖွဲ့အစည်းတစ်ခု ဖြစ်သည်။ အမြတ် (Profit) ဆိုသည်မှာ လုပ်ငန်း၏ ဝင်ငွေ (Income) နှင့် အသုံးစရိတ် (Expenses) တို့၏ ခြားနားချက် ဖြစ်သည်။ ဝင်ငွေသည် အဓိကအားဖြင့် ကုန်ပစ္စည်း သို့မဟုတ် ဝန်ဆောင်မှုများ ရောင်းချခြင်းမှ ရရှိသည်။ အသုံးစရိတ်ဆိုသည်မှာ လုပ်ငန်းလည်ပတ်ရန်အတွက် လုပ်ငန်းက ပေးချေရသော ငွေပမာဏများ ဖြစ်သည်။",
      example:
        "ရှင်းလင်းချက်: Profit = Income - Expenses။ Income ဆိုတာ ပစ္စည်းရောင်းလို့ဖြစ်စေ၊ ဝန်ဆောင်မှုပေးလို့ဖြစ်စေ ဝင်လာတဲ့ငွေ ဖြစ်ပြီး၊ Expenses ဆိုတာ လုပ်ငန်းလည်ပတ်ဖို့ ထုတ်ပေးရတဲ့ငွေ (ဆိုင်ငှားခ၊ မီတာခ၊ လစာ) ဖြစ်ပါတယ်။",
    },
    {
      title: "1.1.2 Ownership and Recording of Transactions (ပိုင်ဆိုင်မှုနှင့် လုပ်ငန်းဆောင်ရွက်မှုများကို မှတ်တမ်းတင်ခြင်း)",
      en: "Owners introduce assets into the business as capital. The business's records should only include transactions specifically related to its operations, not transactions concerning the owner's personal expenses. A business can be owned by one person or by many. FA1 assumes that the business is owned and controlled by one person, known as a sole trader. Legally, there is no distinction between a business and its owner as a sole trader. A sole trader may withdraw assets (i.e. cash) from the business as drawings. Another type of business, a company, is an entity legally separate from its owners. This is beyond the scope of FA1.",
      my: "ပိုင်ရှင်များသည် လုပ်ငန်းထဲသို့ ပိုင်ဆိုင်မှုပစ္စည်းများ (Assets) ကို မတည်ရင်းနှီးငွေ (Capital) အဖြစ် ထည့်သွင်းကြသည်။ လုပ်ငန်း၏ စာရင်းမှတ်တမ်းများတွင် လုပ်ငန်းလည်ပတ်မှုနှင့် တိုက်ရိုက်သက်ဆိုင်သော လုပ်ဆောင်ချက်များကိုသာ ထည့်သွင်းသင့်ပြီး၊ ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ အသုံးစရိတ်များနှင့် သက်ဆိုင်သော အရာများကို မထည့်သွင်းရပါ။ FA1 ဘာသာရပ်တွင် လုပ်ငန်းကို လူတစ်ဦးတည်းကသာ ပိုင်ဆိုင်ထိန်းချုပ်သည်ဟု ယူဆပြီး ထိုသူကို တစ်ဦးတည်းပိုင်လုပ်ငန်းရှင် (Sole trader) ဟု ခေါ်သည်။ ဥပဒေအရ တစ်ဦးတည်းပိုင်လုပ်ငန်းတွင် လုပ်ငန်းနှင့် ပိုင်ရှင်အကြား ခွဲခြားသတ်မှတ်ထားခြင်း မရှိပါ။ တစ်ဦးတည်းပိုင်လုပ်ငန်းရှင်သည် လုပ်ငန်းမှ ပိုင်ဆိုင်မှုများ (ဥပမာ- ငွေသား) ကို ကိုယ်ပိုင်ထုတ်ယူသုံးစွဲမှု (Drawings) အဖြစ် ထုတ်ယူနိုင်သည်။ ကုမ္ပဏီ (Company) မှာမူ ဥပဒေအရ ပိုင်ရှင်များနှင့် သီးခြားစီဖြစ်သော အဖွဲ့အစည်းတစ်ခု ဖြစ်သည်။ ဤအချက်သည် FA1 ၏ သင်ရိုးနယ်ပယ် ပြင်ပဖြစ်သည်။",
    },
    {
      title: "1.1.3 The Need for Accounting (စာရင်းကိုင်ပညာ လိုအပ်ရသည့် အကြောင်းရင်း)",
      en: "In a business, financial transactions such as sales and purchases occur regularly. Accountants and bookkeepers will record and account for these transactions reasonably. Bookkeeping is the act of recording financial transactions wholly and accurately. A bookkeeper records the past activities of the business. Accounting is the use of the information compiled by the bookkeeper to prepare the financial statements of an organisation.",
      my: "Bookkeeping (စာရင်းမှတ်သားခြင်း) သည် ငွေကြေးဆိုင်ရာ လုပ်ဆောင်ချက်များကို အပြည့်အစုံနှင့် တိကျမှန်ကန်စွာ မှတ်တမ်းတင်ခြင်း ဖြစ်သည်။ Bookkeeper သည် လုပ်ငန်း၏ ပြီးခဲ့သော လှုပ်ရှားမှုများကို မှတ်တမ်းတင်သည်။ Accounting (စာရင်းကိုင်ပညာ) သည် Bookkeeper စုစည်းထားသော အချက်အလက်များကို အသုံးပြု၍ အဖွဲ့အစည်းတစ်ခု၏ ဘဏ္ဍာရေးရှင်းတမ်းများ (Financial statements) ကို ပြင်ဆင်ခြင်း ဖြစ်သည်။",
    },
    {
      title: "1.1.4 Accounting for Business Transactions (အဆင့် ၅ ဆင့်)",
      en: "1. Business Transactions (Sales, Purchases, Payroll...) -> 2. Financial Documents (Invoice, Credit Notes...) [RECORDING DATA] -> 3. General Ledger Accounts (double entry) [CLASSIFYING DATA] -> 4. Trial Balance [SUMMARISING DATA] -> 5. Financial Statements (Statement of Profit or Loss, Statement of Financial Position) [COMMUNICATING DATA].",
      my: "၁။ Business Transactions: အရောင်း၊ အဝယ်၊ လစာပေးခြင်း စသည်တို့ကို စနစ်ထဲသို့ တိကျစွာ မှတ်တမ်းတင်ရမည်။
၂။ Financial Documents [RECORDING DATA]: လုပ်ဆောင်ချက်တစ်ခု အမှန်တကယ် ဖြစ်ပွားခဲ့ကြောင်း သက်သေအထောက်အထား ပေးသည်။
၃။ General Ledger Accounts [CLASSIFYING DATA]: Double Entry ကို အသုံးပြု၍ သက်ဆိုင်ရာ Ledger အကောင့်များထဲသို့ ခွဲခြားထည့်သွင်းသည်။
၄။ Trial Balance [SUMMARISING DATA]: နှစ်ကုန်တွင် အမှားအယွင်း ရှိ/မရှိ စစ်ဆေးရန် လက်ကျန်များကို အကျဉ်းချုပ်စုစည်းသည်။
၅။ Financial Statements [COMMUNICATING DATA]: Statement of Profit or Loss (တစ်နှစ်တာ အမြတ်အရှုံး) နှင့် Statement of Financial Position (Assets, Liabilities, Capital လက်ရှိအခြေအနေ) ပြင်ဆင်သည်။",
    },
    {
      title: "1.1.5 Users of Financial Information (ဘဏ္ဍာရေးအချက်အလက် အသုံးပြုသူများ)",
      en: "Tax Authorities, Future Investors, Bank Managers, Suppliers.",
      my: "• Tax Authorities (အခွန်အာဏာပိုင်များ): အခွန်မှန်ကန်စွာ တွက်ချက်ပေးဆောင်မှု ရှိ/မရှိ စစ်ဆေးသည်။
• Future Investors (အနာဂတ် ရင်းနှီးမြှုပ်နှံသူများ): ငွေမမြှုပ်နှံမီ လုပ်ငန်းစွမ်းဆောင်ရည် ကြည့်သည်။
• Bank Managers (ဘဏ်မန်နေဂျာများ): ချေးငွေမထုတ်ပေးမီ ဘဏ္ဍာရေးရှင်းတမ်း စစ်သည်။
• Suppliers (ကုန်ပစ္စည်းပေးသွင်းသူများ): အကြွေးစာရင်း (Credit account) မပေးမီ စစ်ဆေးသည်။",
    },
    {
      title: "FA1 Scenario: RFashion",
      en: "RFashion is a clothing business newly set up by Rajiv. Hannah, a qualified accountant, helps set up the bank account and accounting systems. Tisha, an accounts trainee, records RFashion's activities as bookkeeper.",
      my: "ဤ FA1 စာအုပ်သည် Rajiv အသစ်တည်ထောင်သော အဝတ်အထည်အရောင်းဆိုင် RFashion အကြောင်းဖြစ်သည်။ စာရင်းကိုင် Hannah က စာရင်းကိုင်စနစ် တည်ဆောက်ပေးပြီး၊ သင်တန်းသူ Tisha က Bookkeeper အဖြစ် စာရင်းမှတ်တမ်းတင်သည်။",
    },
    {
      title: "1.2 Business Transactions (၈ မျိုး)",
      en: "Sales, Sale returns, Purchases, Purchase returns, Payments, Payment receipts, Petty cash payments, Payroll payments.",
      my: "• Sales (အရောင်း)
• Sale returns (အရောင်းပြန်အပ်)
• Purchases (အဝယ်)
• Purchase returns (အဝယ်ပြန်ပို့)
• Payments (ငွေပေးချေမှု)
• Payment receipts (ငွေလက်ခံရရှိမှု)
• Petty cash payments (အသေးစားငွေသားပေးချေမှု)
• Payroll payments (လစာပေးချေမှု)",
    },
    {
      title: "1.3 Financial Documents (၁၁ မျိုး)",
      en: "Quotation, Purchase order, Delivery note, Goods received note (GRN), Invoice, Credit Note, Debit Note, Statement of Account, Remittance Advice, Cheque, Petty Cash Voucher.",
      my: "1. Quotation (ဈေးနှုန်းကမ်းလှမ်းလွှာ)
2. Purchase order (အဝယ်အမှာစာ)
3. Delivery note (ပစ္စည်းပို့လွှာ)
4. GRN (ကုန်ပစ္စည်းလက်ခံမှတ်တမ်း)
5. Invoice (ဘောင်ချာ/ငွေတောင်းခံလွှာ)
6. Credit Note (အကြွေးလျှော့စာရွက် - supplier ထုတ်ပေး)
7. Debit Note (အကြွေးလျှော့တောင်းခံလွှာ - customer တောင်းဆို)
8. Statement of Account (စာရင်းရှင်းတမ်း)
9. Remittance Advice (ငွေပေးချေမှုအကြောင်းကြားစာ)
10. Cheque (ချက်လက်မှတ်)
11. Petty Cash Voucher (အသေးစားငွေသားဘောင်ချာ)",
    },
    {
      title: "2.1 Cash vs Credit Transactions, Cycle & 7 Books of Prime Entry",
      en: "Cash transactions = immediate payment. Credit transactions = future payment with credit term. 7 Books: Sales Day Book, Purchases Day Book, Returns Inwards Book, Returns Outwards Book, Cash Book, Petty Cash Book, General Journal.",
      my: "• Cash purchases / sales: ချက်ချင်းငွေသားပေးချေခြင်း။
• Credit purchases / sales: နောင်တွင် ငွေပေးချေ/လက်ခံရန် သဘောတူခြင်း။
• Book-keeping Cycle: Journalising -> Posting -> Trial balance -> Adjusting entries -> Closing entries -> Income Statement & SOFP.
• Sales Ledger (Receivable ledger): တစ်ဦးချင်း အကြွေးဝယ်ဖောက်သည်များ၏ အကောင့်။
• Purchases Ledger (Payables ledger): တစ်ဦးချင်း အကြွေးပေးသွင်းသူများ၏ အကောင့်။",
    },
  ],
  comics: [
    {
      title: "Capital vs Drawings",
      uMaung: "စာရေးမရေ... သားလေးကျောင်းလခပေးဖို့ ဆိုင်ငွေအံဆွဲထဲက $200 ယူလိုက်ပြီနော်၊ ဆိုင်စရိတ်ထဲ ထည့်ရေးလိုက်!",
      saryayma: "မရဘူးနော် ဦးမောင်! အဲ့ဒါ ဆိုင်စရိတ် (Expense) မဟုတ်ဘူး၊ Drawings (ကိုယ်ပိုင်ထုတ်ယူငွေ) ပါ!",
      caption: "လုပ်ငန်းစရိတ်နဲ့ ပိုင်ရှင်ရဲ့ ကိုယ်ပိုင်အသုံးစရိတ်ကို မရောရပါဘူး။",
    },
    {
      title: "Trade Discount Trick!",
      uMaung: "List price $320 ကို 10% trade discount ပေးထားတာ၊ Sales Day Book ထဲ $320 ပဲ ရေးလိုက်ရမလား?",
      saryayma: "မဟုတ်ဘူးနော်! Trade discount ($32) ကို အရင်နှုတ်ပြီး $288 ပဲ ရေးရမှာ! ပြန်အပ်ရင်လည်း 10% လျှော့တွက်ရမယ်!",
      caption: "Trade Discount သည် Ledger ထဲ မပေါ်ဘဲ Net amount ကိုသာ မှတ်တမ်းတင်သည်။",
    },
  ],
  exercises: [
    {
      title: "Activity 1 (စာမျက်နှာ ၆–၇)",
      question: "1. What is the difference between bookkeeping and accounting? 2. What is a profit in a business? 3. Can business accounts include the owner's personal expenses?",
      answer: "1. Bookkeeping records transactions; Accounting prepares financial statements. 2. Profit = Income - Expenses. 3. No.",
      explanation: "စာအုပ် စာမျက်နှာ ၂–၃ ပါ အဓိပ္ပာယ်ဖွင့်ဆိုချက်များအတိုင်း ဖြေဆိုရပါသည်။",
    },
    {
      title: "Question (1) — Year 8, Jan (Day Books + Trade Discount)",
      question: "Enter the transactions in the purchases, sales, returns outwards and returns inwards day books (with 10%, 15%, 20% trade discounts).",
      answer: "Sales: $1,231 | Purchases: $566 | Returns Inwards: $118 | Returns Outwards: $67.40",
      explanation: "Sales: $288 + $306 + $221 + $416 = $1,231 | Purchases: $477 + $89 = $566 | Returns Inwards: $54 + $64 = $118 | Returns Outwards: $50.40 + $17 = $67.40",
    },
    {
      title: "Question (2) — 20x8, May (Day Books)",
      question: "Enter the May transactions in the purchases, sales, returns outwards and returns inwards day books.",
      answer: "Sales: $773 | Purchases: $450 | Returns Outwards: $34 | Returns Inwards: $30",
      explanation: "Sales: 56+148+145+89+78+257 = $773 | Purchases: 144+25+76+24+58+123 = $450 | Returns Outwards: 12+22 = $34 | Returns Inwards: 5+11+14 = $30",
    },
    {
      title: "Question (3) — 20x9, July (Day Books)",
      question: "Enter the July transactions in the purchases, sales, returns outwards and returns inwards day books.",
      answer: "Purchases: $1,776 | Sales: $1,854 | Returns Outwards: $46 | Returns Inwards: $40",
      explanation: "Purchases: 380+500+106+200+180+410 = $1,776 | Sales: 510+246+356+307+250+185 = $1,854 | Returns Outwards: 30+16 = $46 | Returns Inwards: 18+22 = $40",
    },
  ],
};
