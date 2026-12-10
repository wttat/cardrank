// US Credit Card Rewards Data (2026) — Customized with real card art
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
        { id: "hotel_airbnb",    label: "Airbnb 民宿" },
        { id: "hotel_hyatt",     label: "Hyatt 凯悦" },
        { id: "hotel_marriott",  label: "Marriott 万豪" },
        { id: "hotel_hilton",    label: "Hilton 希尔顿" },
        { id: "hotel_ihg",       label: "IHG 洲际" }
      ]
    },
    { id: "travel",        label: "OTA/旅行", emoji: "🧳", desc: "Expedia/Booking/Trip.com 等 OTA、租车、停车、过路费、邮轮" },
    { id: "transit",       label: "打车交通", emoji: "🚇", desc: "Uber / Lyft、地铁、公交、火车、渡轮" },
    { id: "gas",           label: "加油/EV", emoji: "⛽", desc: "美国加油站与电动车充电桩" },
    { id: "online_shop",   label: "网购",   emoji: "📦", desc: "Amazon、Apple Store 与线上零售" },
    { id: "drugstore",     label: "药店",   emoji: "💊", desc: "CVS、Walgreens 等药妆店" },
    { id: "streaming",     label: "流媒体", emoji: "🎬", desc: "Netflix、Spotify、YouTube、Apple One 等" },
    { id: "apple_pay",     label: "Apple Pay", emoji: "📱", desc: "线下非接 / App 内使用 Apple Pay 支付" },
    { id: "everyday",      label: "日常通用", emoji: "💳", desc: "无特定类别加成的其他所有消费 (Catch-all)" }
  ],

  cards: [
    // --- User's Chase Cards (Default Selected) ---
    {
      id: "chase_csp",
      name: "Chase Sapphire Preferred",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 0,
      annualFee: 95,
      defaultSelected: true,
      image: "cards/chase_csp.png",
      gradient: "linear-gradient(135deg, #1B3B7B 0%, #0D1E45 60%, #244B96 100%)",
      rates: {
        dining: 3,
        streaming: 3,
        groceries: 1,
        flights: 2,
        hotels: 2,
        hotel_airbnb: 3,
        hotel_hyatt: 2,
        hotel_marriott: 2,
        hotel_hilton: 2,
        hotel_ihg: 2,
        travel: 2,
        transit: 2,
        gas: 3,
        everyday: 1
      },
      notes: {
        dining: "全球餐饮 3X UR（含外带/外送）",
        gas: "加油站与 EV 充电 3X UR（2026/6 新政）",
        hotel_airbnb: "Airbnb / Vrbo 等度假民宿 3X UR（2026/6 新政，0 FTF）",
        groceries: "线下超市 1X（网购生鲜 3X，不含 Target/Walmart）",
        travel: "OTA 及广义旅行 2X；Airbnb/Vrbo 民宿 3X；Chase Travel 5X"
      },
      credits: [
        { id: "csp_hotel", title: "Chase Travel 酒店报销", amount: 100, freq: "annual", note: "2026/6 起翻倍至每持卡年 $100（原 $50），经 Chase Travel 预付酒店自动报销" },
        { id: "csp_doordash", title: "DoorDash 杂货/日用减免", amount: 10, freq: "monthly", note: "每月 $10 满减（限 DoorDash 非餐饮类杂货/日用订单，需激活 DashPass）" }
      ]
    },
    {
      id: "chase_hyatt",
      name: "World of Hyatt Credit Card",
      issuer: "Chase",
      currency: "hyatt",
      ftf: 0,
      annualFee: 95,
      defaultSelected: true,
      image: "cards/chase_hyatt.png",
      gradient: "linear-gradient(135deg, #3F3F46 0%, #18181B 60%, #52525B 100%)",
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
      },
      credits: [
        { id: "hyatt_fn", title: "Cat 1–4 免费房券 (FN)", amount: 0, badge: "1 晚 FN", freq: "annual", note: "每年持卡周年发放 1 张 Cat 1–4 房券（消费满 $15k 另送 1 张）" }
      ]
    },
    {
      id: "chase_ihg_premier_select",
      name: "IHG One Rewards Premier Select",
      issuer: "Chase",
      currency: "ihg",
      ftf: 0,
      annualFee: 350,
      defaultSelected: true,
      image: "cards/chase_ihg_premier_select.png",
      gradient: "linear-gradient(135deg, #0D4A5B 0%, #07222B 60%, #136F82 100%)",
      rates: {
        hotel_ihg: 12,
        dining: 6,
        flights: 6,
        hotels: 6,
        hotel_hyatt: 6,
        hotel_marriott: 6,
        hotel_hilton: 6,
        travel: 6,
        transit: 6,
        everyday: 3
      },
      notes: {
        hotel_ihg: "IHG 酒店 12X 刷卡分（叠加会员最高 28X）",
        dining: "全球餐饮 6X IHG",
        travel: "全部旅行含 OTA/租车/打车 6X IHG",
        everyday: "日常 3X IHG（无 FTF；年刷 $25k 送 Diamond）"
      },
      credits: [
        { id: "ihg_ps_fnb", title: "IHG 酒店餐饮报销", amount: 75, freq: "quarterly", note: "每自然季 $75（全年 $300），限 IHG 旗下酒店餐饮消费" },
        { id: "ihg_ps_ua", title: "United TravelBank", amount: 25, freq: "semiannual", note: "每半年自动入账 $25（全年 $50，1月/7月发放，6个月有效）" },
        { id: "ihg_ps_air", title: "航司直购机票报销", amount: 200, freq: "annual", note: "每自然年航司官网直购机票满 $250 返 $200" },
        { id: "ihg_ps_fn", title: "60k 免费房券 (FN)", amount: 0, badge: "60k FN", freq: "annual", note: "每年持卡周年发放 1 张最高 60,000 分房券（可补积分）" }
      ]
    },
    {
      id: "chase_ihg_premier",
      name: "IHG One Rewards Premier",
      issuer: "Chase",
      currency: "ihg",
      ftf: 0,
      annualFee: 150,
      defaultSelected: true,
      image: "cards/chase_ihg_premier.png",
      gradient: "linear-gradient(135deg, #4B606E 0%, #24333D 65%, #6A8291 100%)",
      rates: {
        hotel_ihg: 10,
        dining: 5,
        flights: 5,
        groceries: 5,
        gas: 5,
        travel: 5,
        everyday: 3
      },
      notes: {
        hotel_ihg: "IHG 旗下酒店 10X 刷卡分（叠加会员最高 24X）",
        groceries: "2027/1/1 起新增超市 5X IHG（老持卡人 2026 年底前仍按旧版 3X）",
        travel: "2027/1/1 起由广义旅行 5X 调整为「航司直购 + 租车 5X」，其他酒店/OTA 降为 3X",
        gas: "加油站 5X IHG（比 Premier Select 的 3X 更高）",
        everyday: "所有日常消费 3X IHG（0 FTF；年费 2027 年起调至 $150）"
      },
      credits: [
        { id: "ihg_p_fnb", title: "IHG 酒店餐饮报销", amount: 25, freq: "quarterly", note: "2026/10 改版新增：每自然季 $25（全年 $100），限入住 IHG 酒店餐饮单次抵扣" },
        { id: "ihg_p_ua", title: "United TravelBank", amount: 25, freq: "semiannual", note: "每半年自动入账 $25（全年 $50，需绑定 UA 账号）" },
        { id: "ihg_p_air", title: "航司直购机票报销", amount: 100, freq: "annual", note: "2026/10 改版新增：每自然年航司直购机票满 $250 返 $100（有效期至 2027/12/31）" },
        { id: "ihg_p_fn", title: "50k 免费房券 (FN)", amount: 0, badge: "50k FN", freq: "annual", note: "2027 年起周年房券上限由 40k 提升至 50,000 分（可补差价）" }
      ]
    },

    // --- User's Amex Cards (Default Selected) ---
    {
      id: "amex_marriott_brilliant",
      name: "Amex Marriott Bonvoy Brilliant",
      issuer: "Amex",
      currency: "marriott",
      ftf: 0,
      annualFee: 650,
      defaultSelected: true,
      image: "cards/amex_marriott_brilliant.webp",
      gradient: "linear-gradient(135deg, #27272A 0%, #09090B 60%, #4C1D95 100%)",
      rates: {
        hotel_marriott: 6,
        dining: 3,
        flights: 3,
        everyday: 2
      },
      notes: {
        hotel_marriott: "万豪旗下酒店 6X Bonvoy",
        dining: "全球餐厅 3X Bonvoy（每月 $25 餐饮报销）",
        flights: "航司直订机票 3X Bonvoy"
      },
      credits: [
        { id: "brilliant_dining", title: "全球餐厅餐饮报销", amount: 25, freq: "monthly", note: "每自然月 $25（全年 $300），全球任意餐厅消费自动触发" },
        { id: "brilliant_fn", title: "85k 免费房券 (FN)", amount: 0, badge: "85k FN", freq: "annual", note: "每年 11 月初到账（最高可补 25k 积分住 110k 酒店）" }
      ]
    },
    {
      id: "amex_hilton_aspire",
      name: "Amex Hilton Honors Aspire",
      issuer: "Amex",
      currency: "hilton",
      ftf: 0,
      annualFee: 550,
      defaultSelected: true,
      image: "cards/amex_hilton_aspire.png",
      gradient: "linear-gradient(135deg, #1E3A8A 0%, #0F172A 60%, #1D4ED8 100%)",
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
        travel: "仅限指定租车公司 7X（普通 OTA/酒店仅 3X）"
      },
      credits: [
        { id: "aspire_flight", title: "航司机票报销 (Flight Credit)", amount: 50, freq: "quarterly", note: "每自然季 $50（全年 $200），航司官网直购或 UA TravelBank" },
        { id: "aspire_resort", title: "Hilton Resort 度假村报销", amount: 200, freq: "semiannual", note: "每半年 $200（全年 $400，1–6月 / 7–12月，限指定 Resort 名单）" },
        { id: "aspire_clear", title: "CLEAR Plus 报销", amount: 219, freq: "annual", note: "每自然年最高报销 $219 CLEAR Plus 会员费（已随涨价同步上调）" },
        { id: "aspire_fn", title: "无上限免费房券 (FN)", amount: 0, badge: "无上限 FN", freq: "annual", note: "每年 3 月上旬到账，可兑换全球任意标准积分房" }
      ]
    },
    {
      id: "amex_marriott_bonvoy_old",
      name: "Bonvoy Amex Card ($95 老卡)",
      issuer: "Amex",
      currency: "marriott",
      ftf: 0,
      annualFee: 95,
      defaultSelected: true,
      image: "cards/amex_marriott_bonvoy_old.png",
      gradient: "linear-gradient(135deg, #52525B 0%, #27272A 60%, #71717A 100%)",
      rates: {
        hotel_marriott: 6,
        everyday: 2
      },
      notes: {
        hotel_marriott: "万豪旗下酒店 6X Bonvoy（老版 $95 绝版卡，每年送 35k FN）",
        everyday: "所有消费 2X Bonvoy（0 FTF）"
      },
      credits: [
        { id: "bonvoy_old_fn", title: "35k 免费房券 (FN)", amount: 0, badge: "35k FN", freq: "annual", note: "每年 1 月上旬到账（最高可补 25k 积分住 60k 酒店）" }
      ]
    },
    {
      id: "amex_marriott_biz",
      name: "Amex Marriott Bonvoy Business",
      issuer: "Amex",
      currency: "marriott",
      ftf: 0,
      annualFee: 125,
      defaultSelected: true,
      image: "cards/amex_marriott_biz.webp",
      gradient: "linear-gradient(135deg, #475569 0%, #1E293B 65%, #9A3412 100%)",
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
      },
      credits: [
        { id: "bonvoy_biz_fn", title: "35k 免费房券 (FN)", amount: 0, badge: "35k FN", freq: "annual", note: "每年 9 月初到账（最高可补 25k 积分；另享万豪官网 7% 商业卡折扣）" }
      ]
    },

    // --- Other Popular US Cards (Optional / Toggleable) ---
    {
      id: "apple_card",
      name: "Apple Card",
      issuer: "Goldman Sachs",
      currency: "cash",
      ftf: 0,
      annualFee: 0,
      defaultSelected: true,
      image: "cards/apple_card.svg",
      gradient: "linear-gradient(135deg, #64748B 0%, #334155 60%, #94A3B8 100%)",
      rates: {
        apple_pay: 2,
        online_shop: 2,
        everyday: 1
      },
      notes: {
        apple_pay: "Apple Pay 2% Daily Cash（0 FTF）；Apple/Uber/Nike 等合作商户 3%"
      }
    },
    {
      id: "c1_vx",
      name: "Capital One Venture X",
      issuer: "Capital One",
      currency: "c1_miles",
      ftf: 0,
      annualFee: 395,
      defaultSelected: false,
      image: "cards/c1_vx.webp",
      gradient: "linear-gradient(135deg, #1E293B 0%, #090D16 60%, #334155 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "全球无类别 2X C1 里程（0 FTF，最强一卡流/境外兜底）",
        hotels: "Capital One Travel 酒店/租车 10X，机票 5X"
      },
      credits: [
        { id: "vx_travel", title: "Capital One Travel 报销", amount: 300, freq: "annual", note: "每持卡年 $300，经 Capital One Travel 订票/酒店自动抵扣" }
      ]
    },
    {
      id: "amex_gold",
      name: "Amex Gold Card",
      issuer: "Amex",
      currency: "amex_mr",
      ftf: 0,
      annualFee: 325,
      defaultSelected: false,
      image: "cards/amex_gold.webp",
      gradient: "linear-gradient(135deg, #C9A24B 0%, #8C6720 60%, #E6C573 100%)",
      rates: {
        dining: 4,
        groceries: 4,
        flights: 3,
        everyday: 1
      },
      notes: {
        dining: "全球餐厅 4X MR（年上限 $50,000）",
        groceries: "仅限美国超市 4X MR（年上限 $25,000）",
        flights: "航司官网直购机票 3X MR"
      },
      credits: [
        { id: "gold_uber", title: "Uber Cash", amount: 10, freq: "monthly", note: "每月 $10（全年 $120），需绑定卡到 Uber" },
        { id: "gold_dining", title: "指定餐饮报销", amount: 10, freq: "monthly", note: "每月 $10（Grubhub / Five Guys / Cheesecake Factory 等）" },
        { id: "gold_resy", title: "Resy 餐厅报销", amount: 50, freq: "semiannual", note: "每半年 $50（全年 $100），限美国 Resy 合作餐厅" }
      ]
    },
    {
      id: "amex_plat",
      name: "Amex Platinum Card",
      issuer: "Amex",
      currency: "amex_mr",
      ftf: 0,
      annualFee: 695,
      defaultSelected: false,
      image: "cards/amex_plat.webp",
      gradient: "linear-gradient(135deg, #9CA3AF 0%, #4B5563 55%, #D1D5DB 100%)",
      rates: {
        flights: 5,
        everyday: 1
      },
      notes: {
        flights: "航司官网直购或 Amex Travel 机票 5X MR",
        hotels: "仅 Amex Travel 预付酒店 5X，官网直订仅 1X"
      },
      credits: [
        { id: "plat_uber", title: "Uber Cash", amount: 15, freq: "monthly", note: "每月 $15（12月 $35，全年 $200）" },
        { id: "plat_digital", title: "数字娱乐报销", amount: 20, freq: "monthly", note: "每月 $20（Disney+ / Hulu / NYT / WSJ 等）" },
        { id: "plat_saks", title: "Saks Fifth Avenue", amount: 50, freq: "semiannual", note: "每半年 $50（1–6月 / 7–12月）" },
        { id: "plat_airline", title: "航司杂费报销", amount: 200, freq: "annual", note: "每自然年 $200，限选定一家美国航司" },
        { id: "plat_fhr", title: "FHR / THC 酒店报销", amount: 200, freq: "annual", note: "每自然年 $200，限 Amex Travel 预付" }
      ]
    },
    {
      id: "chase_csr",
      name: "Chase Sapphire Reserve",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 0,
      annualFee: 550,
      defaultSelected: false,
      image: "cards/chase_csr.png",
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
        travel: "OTA 及广义旅行 3X UR，Chase Travel 最高 10X"
      },
      credits: [
        { id: "csr_travel", title: "广义旅行自动报销", amount: 300, freq: "annual", note: "每持卡年任意旅行消费自动抵扣 $300" }
      ]
    },
    {
      id: "chase_cfu",
      name: "Chase Freedom Unlimited",
      issuer: "Chase",
      currency: "chase_ur",
      ftf: 3,
      annualFee: 0,
      defaultSelected: false,
      image: "cards/chase_cfu.png",
      gradient: "linear-gradient(135deg, #1E3A5F 0%, #0F2038 60%, #2B588C 100%)",
      rates: {
        dining: 3,
        drugstore: 3,
        everyday: 1.5
      },
      notes: {
        everyday: "美国境内日常 1.5X UR（有 3% FTF，境外勿刷）"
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
      image: "cards/chase_cff.png",
      gradient: "linear-gradient(135deg, #164E63 0%, #083344 65%, #0E7490 100%)",
      rates: {
        dining: 3,
        drugstore: 3,
        everyday: 1
      },
      notes: {
        everyday: "每季度指定 5X 类别未计入"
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
      image: "cards/amex_bbp.webp",
      gradient: "linear-gradient(135deg, #0369A1 0%, #0C4A6E 65%, #0284C7 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "每年首 $50k 全类别 2X MR（有 2.7% FTF）"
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
      image: "cards/amex_bcp.webp",
      gradient: "linear-gradient(135deg, #0F766E 0%, #134E4A 65%, #14B8A6 100%)",
      rates: {
        groceries: 6,
        streaming: 6,
        transit: 3,
        gas: 3,
        everyday: 1
      },
      notes: {
        groceries: "美国超市 6% 返现（年上限 $6,000）"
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
      image: "cards/c1_savor.webp",
      gradient: "linear-gradient(135deg, #9A3412 0%, #431407 65%, #C2410C 100%)",
      rates: {
        dining: 3,
        groceries: 3,
        streaming: 3,
        everyday: 1
      },
      notes: {
        dining: "全球餐饮/娱乐/超市/流媒体 3%（0 FTF）"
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
      image: "cards/bilt_mc.png",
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
        dining: "餐饮 3X Bilt（每月 1 号 Rent Day 6X）"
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
      image: "cards/citi_strata.png",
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
        groceries: "全球超市/餐厅/加油/EV/机票/酒店全 3X TYP"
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
      image: "cards/citi_double.png",
      gradient: "linear-gradient(135deg, #065F46 0%, #064E3B 65%, #059669 100%)",
      rates: {
        everyday: 2
      },
      notes: {
        everyday: "所有消费 2X TYP（有 3% FTF）"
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
      image: "cards/amazon_prime.png",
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
        online_shop: "Amazon.com 5% 返现（0 FTF）",
        groceries: "仅限 Whole Foods 5%"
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
      image: "cards/wf_autograph.png",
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
