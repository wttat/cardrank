// US Credit Card Rewards Data (2026)
window.CARDRANK_DATA = {
  currencies: {
    chase_ur:   { name: "Chase Ultimate Rewards", short: "UR", defaultCpp: 1.8, hint: "转 Hyatt / 航司常规估值 ~1.8¢" },
    amex_mr:    { name: "Amex Membership Rewards", short: "MR", defaultCpp: 1.7, hint: "转 ANA / 加航 / 新航等 ~1.7¢" },
    c1_miles:   { name: "Capital One Miles", short: "C1", defaultCpp: 1.6, hint: "转航司伙伴 ~1.6¢" },
    citi_typ:   { name: "Citi ThankYou Points", short: "TYP", defaultCpp: 1.6, hint: "转 AA / 长荣 / 航司 ~1.6¢" },
    bilt:       { name: "Bilt Rewards", short: "Bilt", defaultCpp: 1.9, hint: "转 Hyatt / 航司 ~1.9¢" },
    hyatt:      { name: "World of Hyatt", short: "Hyatt", defaultCpp: 1.7, hint: "酒店积分天花板 ~1.7¢" },
    marriott:   { name: "Marriott Bonvoy", short: "Bonvoy", defaultCpp: 0.75, hint: "万豪积分 ~0.75¢" },
    hilton:     { name: "Hilton Honors", short: "Hilton", defaultCpp: 0.5, hint: "希尔顿积分 ~0.5¢" },
    ihg:        { name: "IHG One Rewards", short: "IHG", defaultCpp: 0.5, hint: "IHG 积分 ~0.5¢" },
    cash:       { name: "Cash Back / USD", short: "%", defaultCpp: 1.0, hint: "1% 返现 = 1.0¢ / $1" }
  },

  categories: [
    { id: "dining",        label: "餐饮",   emoji: "🍽️", desc: "餐厅、咖啡厅、外带与合资格外卖" },
    { id: "groceries",     label: "超市",   emoji: "🛒", desc: "美国超市（一般不含 Target / Walmart / Costco）" },
    { id: "flights",       label: "机票",   emoji: "✈️", desc: "航司官网直订机票（含航司直购）" },
    {
      id: "hotels",
      label: "酒店",
      emoji: "🏨",
      desc: "酒店直订消费（可按集团细分查看联名卡高倍）",
      subcategories: [
        { id: "hotels",          label: "通用酒店" },
        { id: "hotel_hyatt",     label: "Hyatt 凯悦" },
        { id: "hotel_marriott",  label: "Marriott 万豪" },
        { id: "hotel_hilton",    label: "Hilton 希尔顿" },
        { id: "hotel_ihg",       label: "IHG 洲际" }
      ]
    },
    { id: "travel",        label: "通用旅行", emoji: "🧳", desc: "租车、停车、过路费、OTA、邮轮等广义旅行" },
    { id: "transit",       label: "打车交通", emoji: "🚇", desc: "Uber / Lyft、地铁、公交、火车、渡轮" },
    { id: "gas",           label: "加油/EV", emoji: "⛽", desc: "美国加油站与电动车充电桩" },
    { id: "online_shop",   label: "网购",   emoji: "📦", desc: "Amazon、Apple Store 与线上零售" },
    { id: "drugstore",     label: "药店",   emoji: "💊", desc: "CVS、Walgreens 等药妆店" },
    { id: "streaming",     label: "流媒体", emoji: "🎬", desc: "Netflix、Spotify、YouTube、Apple One 等" },
    { id: "apple_pay",     label: "Apple Pay", emoji: "📱", desc: "线下非接 / App 内使用 Apple Pay 支付" },
    { id: "everyday",      label: "日常通用", emoji: "💳", desc: "无特定类别加成的其他所有消费 (Catch-all)" }
  ],

  cards: [
    // --- Chase ---
    {
      id: "chase_csp",
      name: "Chase Sapphire Preferred",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 0,
      annualFee: 95,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #1B3B7B 0%, #0D1E45 60%, #244B96 100%)",
      rates: {
        dining: 3,
        streaming: 3,
        groceries: 1, // Online grocery is 3x, in-store is 1x
        flights: 2,
        hotels: 2,
        hotel_hyatt: 2,
        hotel_marriott: 2,
        hotel_hilton: 2,
        hotel_ihg: 2,
        travel: 2,
        transit: 2,
        gas: 1,
        everyday: 1
      },
      notes: {
        dining: "全球餐饮 3X UR（含外带/外送）",
        groceries: "线下超市 1X（网购生鲜 3X，不含 Target/Walmart）",
        travel: "广义旅行 2X；Chase Travel 订票/酒店 5X"
      }
    },
    {
      id: "chase_csr",
      name: "Chase Sapphire Reserve",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 0,
      annualFee: 550,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #1E2430 0%, #0D1118 65%, #374151 100%)",
      rates: {
        dining: 3,
        flights: 3,
        hotels: 3,
        hotel_hyatt: 3,
        hotel_marriott: 3,
        hotel_hilton: 3,
        hotel_ihg: 3,
        travel: 3,
        transit: 3,
        everyday: 1
      },
      notes: {
        travel: "广义旅行 3X（含租车/停车/OTA），Chase Travel 最高 10X"
      }
    },
    {
      id: "chase_hyatt",
      name: "World of Hyatt Credit Card",
      issuer: "Chase",
      currency: "hyatt",
      ftf: 0,
      annualFee: 95,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #27272A 0%, #111114 60%, #52525B 100%)",
      rates: {
        hotel_hyatt: 4,
        dining: 2,
        flights: 2,
        transit: 2,
        everyday: 1
      },
      notes: {
        hotel_hyatt: "Hyatt 酒店 4X 刷卡分（另加会员基础分，共最高 9X）",
        dining: "全球餐厅 2X Hyatt 积分",
        flights: "航司官网直购 2X",
        transit: "本地交通/通勤 2X（另含健身房 2X）"
      }
    },
    {
      id: "chase_ihg_premier",
      name: "IHG One Rewards Premier",
      issuer: "Chase",
      currency: "ihg",
      ftf: 0,
      annualFee: 99,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #0E4D64 0%, #092635 65%, #1B6B93 100%)",
      rates: {
        hotel_ihg: 10,
        dining: 5,
        flights: 5,
        hotels: 5,
        hotel_hyatt: 5,
        hotel_marriott: 5,
        hotel_hilton: 5,
        travel: 5,
        transit: 5,
        gas: 5,
        everyday: 3
      },
      notes: {
        hotel_ihg: "IHG 旗下酒店 10X 刷卡分（叠加钻/白金最高 26X）",
        gas: "加油站 5X IHG 积分",
        everyday: "所有日常消费 3X IHG 积分（无 FTF）"
      }
    },
    {
      id: "chase_cfu",
      name: "Chase Freedom Unlimited",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 3,
      annualFee: 0,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #1E3A5F 0%, #0F2038 60%, #2B588C 100%)",
      rates: {
        dining: 3,
        drugstore: 3,
        everyday: 1.5
      },
      notes: {
        everyday: "美国境内日常 1.5X UR（有 3% FTF，境外勿刷）",
        drugstore: "药店 3X UR（配 CSP/CSR 可转点）"
      }
    },
    {
      id: "chase_cff",
      name: "Chase Freedom Flex",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 3,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #164E63 0%, #083344 65%, #0E7490 100%)",
      rates: {
        dining: 3,
        drugstore: 3,
        everyday: 1
      },
      notes: {
        everyday: "每季度指定 5X 类别未计入，可按当季在钱包里调整"
      }
    },

    // --- American Express ---
    {
      id: "amex_gold",
      name: "Amex Gold Card",
      issuer: "Amex",
      currency: "amex_mr",
      ftf: 0,
      annualFee: 325,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #C9A24B 0%, #8C6720 60%, #E6C573 100%)",
      rates: {
        dining: 4,
        groceries: 4,
        flights: 3,
        everyday: 1
      },
      notes: {
        dining: "全球餐厅 4X MR（年上限 $50,000）",
        groceries: "仅限美国超市 4X MR（年上限 $25,000，境外超市 1X）",
        flights: "航司官网直购机票 3X MR"
      }
    },
    {
      id: "amex_plat",
      name: "Amex Platinum Card",
      issuer: "Amex",
      currency: "amex_mr",
      ftf: 0,
      annualFee: 695,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #9CA3AF 0%, #4B5563 55%, #D1D5DB 100%)",
      rates: {
        flights: 5,
        everyday: 1
      },
      notes: {
        flights: "航司官网直购或 Amex Travel 机票 5X MR（最强机票卡）",
        hotels: "仅 Amex Travel 预付酒店 5X，官网直订仅 1X"
      }
    },
    {
      id: "amex_hilton_aspire",
      name: "Amex Hilton Honors Aspire",
      issuer: "Amex",
      currency: "hilton",
      ftf: 0,
      annualFee: 550,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #1E1B4B 0%, #0F172A 60%, #4338CA 100%)",
      rates: {
        hotel_hilton: 14,
        flights: 7,
        dining: 7,
        travel: 7,
        everyday: 3
      },
      notes: {
        hotel_hilton: "Hilton 旗下酒店 14X 刷卡分（叠加钻卡共 34X）",
        dining: "仅限美国餐厅 7X Hilton（境外餐厅 3X）",
        flights: "航司直订 7X Hilton",
        travel: "指定租车 7X，其他旅行 3X"
      }
    },
    {
      id: "amex_marriott_brilliant",
      name: "Amex Marriott Bonvoy Brilliant",
      issuer: "Amex",
      currency: "marriott",
      ftf: 0,
      annualFee: 650,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #3B0764 0%, #1A052B 60%, #6B21A8 100%)",
      rates: {
        hotel_marriott: 6,
        dining: 3,
        flights: 3,
        everyday: 2
      },
      notes: {
        hotel_marriott: "万豪旗下酒店 6X Bonvoy",
        dining: "全球餐厅 3X Bonvoy",
        flights: "航司直订机票 3X Bonvoy"
      }
    },
    {
      id: "amex_marriott_biz",
      name: "Amex Marriott Bonvoy Business",
      issuer: "Amex",
      currency: "marriott",
      ftf: 0,
      annualFee: 125,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #7C2D12 0%, #3B1206 65%, #9A3412 100%)",
      rates: {
        hotel_marriott: 6,
        dining: 4,
        gas: 4,
        everyday: 2
      },
      notes: {
        hotel_marriott: "万豪旗下酒店 6X Bonvoy",
        dining: "全球餐厅 4X Bonvoy",
        gas: "美国加油站 4X Bonvoy（另含无线话费/寄送 4X）"
      }
    },
    {
      id: "amex_bbp",
      name: "Amex Blue Business Plus",
      issuer: "Amex",
      currency: "amex_mr",
      ftf: 2.7,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #0369A1 0%, #0C4A6E 65%, #0284C7 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "每年首 $50,000 所有消费 2X MR（有 2.7% FTF，限美国境内）"
      }
    },
    {
      id: "amex_bcp",
      name: "Amex Blue Cash Preferred",
      issuer: "Amex",
      currency: "cash",
      ftf: 2.7,
      annualFee: 95,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #0F766E 0%, #134E4A 65%, #14B8A6 100%)",
      rates: {
        groceries: 6,
        streaming: 6,
        transit: 3,
        gas: 3,
        everyday: 1
      },
      notes: {
        groceries: "美国超市 6% 返现（年上限 $6,000）",
        streaming: "指定美国流媒体 6% 返现"
      }
    },

    // --- Capital One ---
    {
      id: "c1_vx",
      name: "Capital One Venture X",
      issuer: "Capital One",
      currency: "c1_miles",
      ftf: 0,
      annualFee: 395,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #1E293B 0%, #090D16 60%, #334155 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "全球无类别 2X C1 里程（0 FTF，最强一卡流/境外兜底）",
        hotels: "Capital One Travel 酒店/租车 10X，机票 5X"
      }
    },
    {
      id: "c1_savor",
      name: "Capital One Savor",
      issuer: "Capital One",
      currency: "cash",
      ftf: 0,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #9A3412 0%, #431407 65%, #C2410C 100%)",
      rates: {
        dining: 3,
        groceries: 3,
        streaming: 3,
        everyday: 1
      },
      notes: {
        dining: "全球餐饮/娱乐/超市/流媒体 3%（0 FTF，可配合 VX 转里程）"
      }
    },

    // --- Apple / Bilt / Citi / Wells Fargo ---
    {
      id: "apple_card",
      name: "Apple Card",
      issuer: "Goldman Sachs",
      currency: "cash",
      ftf: 0,
      annualFee: 0,
      defaultSelected: true,
      gradient: "linear-gradient(135deg, #64748B 0%, #334155 60%, #94A3B8 100%)",
      rates: {
        apple_pay: 2,
        online_shop: 2,
        everyday: 1
      },
      notes: {
        apple_pay: "使用 Apple Pay 支付 2% Daily Cash（0 FTF）；Apple / Nike / Uber 等合作商户 3%"
      }
    },
    {
      id: "bilt_mc",
      name: "Bilt Mastercard",
      issuer: "Bilt / Wells Fargo",
      currency: "bilt",
      ftf: 0,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #18181B 0%, #09090B 65%, #3F3F46 100%)",
      rates: {
        dining: 3,
        flights: 2,
        hotels: 2,
        hotel_hyatt: 2,
        hotel_marriott: 2,
        hotel_hilton: 2,
        hotel_ihg: 2,
        travel: 2,
        everyday: 1
      },
      notes: {
        dining: "餐饮 3X Bilt（每月 1 号 Rent Day 翻倍至 6X，上限 1,000 分）",
        everyday: "免手续费付房租 1X，每月需刷满 5 笔"
      }
    },
    {
      id: "citi_strata",
      name: "Citi Strata Premier",
      issuer: "Citi",
      currency: "citi_typ",
      ftf: 0,
      annualFee: 95,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #1D4ED8 0%, #1E3A8A 65%, #2563EB 100%)",
      rates: {
        dining: 3,
        groceries: 3,
        gas: 3,
        flights: 3,
        hotels: 3,
        hotel_hyatt: 3,
        hotel_marriott: 3,
        hotel_hilton: 3,
        hotel_ihg: 3,
        everyday: 1
      },
      notes: {
        groceries: "全球超市/餐厅/加油/EV/机票/酒店全 3X TYP（0 FTF）"
      }
    },
    {
      id: "citi_double",
      name: "Citi Double Cash",
      issuer: "Citi",
      currency: "citi_typ",
      ftf: 3,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #065F46 0%, #064E3B 65%, #059669 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "所有消费 2X TYP（消费 1% + 还款 1%，有 3% FTF）"
      }
    },
    {
      id: "amazon_prime",
      name: "Prime Visa",
      issuer: "Chase",
      currency: "cash",
      ftf: 0,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0284C7 100%)",
      rates: {
        online_shop: 5,
        groceries: 5,
        dining: 2,
        gas: 2,
        transit: 2,
        everyday: 1
      },
      notes: {
        online_shop: "Amazon.com 5% 返现（需 Prime 会员，0 FTF）",
        groceries: "仅限 Whole Foods 5%（其他超市 1%）"
      }
    },
    {
      id: "wf_autograph",
      name: "Wells Fargo Autograph",
      issuer: "Wells Fargo",
      currency: "cash",
      ftf: 0,
      annualFee: 0,
      defaultSelected: false,
      gradient: "linear-gradient(135deg, #991B1B 0%, #450A0A 65%, #DC2626 100%)",
      rates: {
        dining: 3,
        flights: 3,
        hotels: 3,
        travel: 3,
        transit: 3,
        gas: 3,
        streaming: 3,
        everyday: 1
      },
      notes: {
        everyday: "0 年费 0 FTF，餐饮/旅行/交通/加油/流媒体全 3X"
      }
    }
  ]
};
