/**
 * Bilingual copy for the /partners market briefing (English + Nepali).
 * `ne` must mirror the shape of `en` exactly — the `Copy` type enforces it.
 *
 * Numbers that feed charts live in DATA (language-neutral) and are formatted
 * at render time; numbers embedded in sentences are written per language.
 */

export type Lang = "en" | "ne";

export const DATA = {
  districts: [
    { key: "ktm", pop: 2017532 },
    { key: "ltp", pop: 548401 },
    { key: "bkt", pop: 430408 },
  ],
  valleyTotal: 2996341,
  municipalities: [
    { key: "kathmandu", district: "ktm", pop: 845767 },
    { key: "lalitpur", district: "ltp", pop: 299843 },
    { key: "budhanilkantha", district: "ktm", pop: 179688 },
    { key: "tarakeshwar", district: "ktm", pop: 151508 },
    { key: "gokarneshwar", district: "ktm", pop: 151200 },
    { key: "suryabinayak", district: "bkt", pop: 137971 },
    { key: "tokha", district: "ktm", pop: 135741 },
    { key: "thimi", district: "bkt", pop: 119955 },
    { key: "mahalaxmi", district: "ltp", pop: 118710 },
    { key: "godawari", district: "ltp", pop: 100972 },
  ],
  overweight: { metro: 33.5, rural: 18.5 },
  payments: { qrThen: 2.5, qrNow: 162.6, wallets: 53 },
  // Only the points the source gives: govt from 500, budget 1,200–2,000,
  // PT add-on 3,000–5,000, premium up to 12,000.
  priceLadder: [
    { key: "govt", min: 500, max: 500 },
    { key: "budget", min: 1200, max: 2000 },
    { key: "pt", min: 3000, max: 5000 },
    { key: "premium", min: 12000, max: 12000 },
  ],
  // Monthly churn: 10.9% → ~50% lost by month 6; engaged applies the 33% cut.
  churn: { traditional: 0.109, engaged: 0.073 },
  avgFee: 3000,
  ptFee: 5000,
  trainerFirstCut: 0.2,
  gymFirstCut: 0.1,
} as const;

const en = {
  langLabel: "English",
  nav: {
    role: "How it works",
    market: "Market",
    competition: "Competition",
    retention: "Retention",
    deal: "Your deal",
    next: "Next steps",
  },
  hero: {
    badge: "Partner briefing · November 2026",
    readTime: "3-minute read",
    kpis: [
      { value: "3.0M", label: "people in the Kathmandu Valley (2021 census)" },
      { value: "33.5%", label: "of metro adults are overweight — vs 18.5% rural" },
      { value: "16.6M", label: "Nepalis online; 14.8M on Facebook" },
      { value: "~50%", label: "of new gym members quit within 6 months" },
    ],
  },
  market: {
    eyebrow: "The market",
    title: "One valley, three districts, 3 million people",
    districtsTitle: "Population by district",
    districts: { ktm: "Kathmandu", ltp: "Lalitpur", bkt: "Bhaktapur" },
    outsideCore: "live outside Kathmandu Metropolitan City",
    outsideCoreNote: "The core city is only 28% of the Valley. The growth is in the suburban ring.",
    muniTitle: "10 largest municipalities in the Valley",
    municipalities: {
      kathmandu: "Kathmandu Metro",
      lalitpur: "Lalitpur Metro",
      budhanilkantha: "Budhanilkantha",
      tarakeshwar: "Tarakeshwar",
      gokarneshwar: "Gokarneshwar",
      suryabinayak: "Suryabinayak",
      tokha: "Tokha",
      thimi: "Madhyapur Thimi",
      mahalaxmi: "Mahalaxmi",
      godawari: "Godawari",
    },
    healthTitle: "Adults overweight (BMI ≥ 25)",
    metro: "Metropolitan",
    rural: "Rural",
    healthNote: "Nearly double in cities: people doctors already tell to “get active”.",
    payTitle: "QR payments in one month (NPR billion)",
    payThen: "FY 2020/21",
    payNow: "FY 2025/26",
    payNote: "~65× in five years. eSewa & Khalti handled Rs 53 billion in the same month.",
    priceTitle: "What members pay per month (NPR)",
    prices: {
      govt: "Govt. sports complex (from)",
      budget: "Budget gym",
      pt: "Personal training add-on",
      premium: "Premium club (up to)",
    },
    ptLabel: "Personal training add-on",
    ptNote: "The highest-margin service — the one Flat&Strong is built to sell.",
  },
  competition: {
    eyebrow: "The competition",
    title: "More good gyms, chasing the same members",
    stats: [
      { value: "46", label: "gyms sampled in 10 neighbourhoods, all 3 districts" },
      { value: "4.6★", label: "average Google rating" },
      { value: "28/45", label: "rated 4.5★ or higher" },
      { value: "4,287", label: "Google reviews read" },
    ],
    brands: "Gold's Gym (2022) brought the first international franchise. Local chains now sign celebrity ambassadors.",
    insightsTitle: "What members write about",
    insights: [
      { icon: "people", title: "People, not machines", text: "Trainers and atmosphere get the praise. Equipment is assumed." },
      { icon: "eye", title: "Progress is invisible", text: "Few reviews mention plans or results, so members can't see why to stay." },
      { icon: "tag", title: "Price-only is a trap", text: "Members compare fees. Discounting builds no loyalty." },
    ],
    oldWayTitle: "Why the old playbook is getting riskier",
    oldWay: [
      { old: "Wait for walk-ins", why: "New gyms nearby split them" },
      { old: "Cut monthly fees", why: "Margin falls, loyalty doesn't rise" },
      { old: "Boost Facebook posts", why: "Costlier reach, hard to measure" },
      { old: "Sell long prepaid packages", why: "No-shows don't renew" },
      { old: "Trainer stuck in one gym", why: "No booking page, no pipeline" },
      { old: "Track members in a notebook", why: "No warning before they leave" },
    ],
  },
  retention: {
    eyebrow: "The real problem",
    title: "Keeping members beats finding them",
    chartTitle: "100 new members, 12 months later",
    month: "Month",
    traditional: "Traditional",
    engaged: "With regular check-ins",
    callout: "2 staff touches a month can cut cancellations by up to 33%. Flat&Strong builds them in: reminders, check-ins, chat and visible progress.",
    ltvTitle: "Lifetime value of one member at NPR 3,000/month",
    ltvTraditional: "Traditional",
    ltvEngaged: "Engaged",
    ltvNote: "+49% per member — with no ad spend to find them.",
    scenario: "Scenario model from industry benchmarks. Illustrative, not a guarantee.",
  },
  deal: {
    eyebrow: "How Flat&Strong works for you",
    timelineTitle: "What you pay on one client",
    m1: "Month 1",
    mN: "Month 2 onward",
    commission: "One-time commission",
    fixedFee: "Fixed platform fee",
    feeNote: "The fixed platform fee amount will be finalised with founding partners.",
    youPay: "You pay",
    youDont: "You don't pay",
    statusTitle: "What the app does today",
    statusLabels: { live: "Live", rolling: "Rolling out", planned: "Planned" },
    status: [
      { label: "Personalised workout plans", s: "live" },
      { label: "Exercise logging", s: "live" },
      { label: "Reminders & notifications", s: "rolling" },
      { label: "Trainer & gym profiles", s: "rolling" },
      { label: "Booking & in-app chat", s: "rolling" },
      { label: "eSewa & Khalti payments", s: "planned" },
    ],
  },
  trainer: {
    switchLabel: "For gyms",
    hero: {
      title1: "Coach more clients,",
      title2: "without owning a gym",
      sub: "For independent personal trainers in Kathmandu, Lalitpur and Bhaktapur.",
      ask: "We're selecting 5 founding independent trainers in the Kathmandu Valley.",
      cta: "Become a founding trainer",
    },
    role: {
      eyebrow: "Your role",
      title: "5 founding trainers. 3 ways to get clients.",
      lead: "Founding trainers are independent. When a client books training on Flat&Strong, we assign them to you as:",
      cards: [
        { icon: "online", title: "Online training", text: "Video sessions and app plans. Train clients anywhere in Nepal." },
        { icon: "home", title: "Home training", text: "Visit clients who want to train at home in the Valley." },
        { icon: "gym", title: "At a partner gym", text: "Cover clients at a partner gym when its in-house trainers are fully booked or unavailable." },
      ],
      note: "No gym rent, no ads. We bring the bookings, you coach.",
    },
    control: {
      title: "You set your terms, from your profile page",
      items: [
        { icon: "price", title: "Your price", text: "Set your own session and monthly rates." },
        { icon: "clock", title: "Your availability", text: "Choose the days and hours you take clients." },
        { icon: "pin", title: "Your locations", text: "Pick the areas you cover for home training and the partner gyms where you'll train in person." },
      ],
    },
    dealTitle: "Pay once to win a client. Then a small fixed fee to keep them.",
    flow: [
      { title: "Client requests training", text: "Online, at home or at a gym" },
      { title: "We assign you", text: "Matched by location, goals and your schedule" },
      { title: "First booking", text: "One-time 20% commission" },
      { title: "Every month after", text: "Fixed platform fee only. No more commission." },
    ],
    headline: "You coach. We fill your schedule.",
    pillars: [
      { title: "Get clients", items: ["Assigned online, home and gym clients", "Public profile and booking page", "No need to own a gym"] },
      { title: "Keep clients", items: ["Assign plans, see every logged workout", "Chat between sessions", "Auto reminders keep them showing up"] },
      { title: "Earn more", items: ["Commission on the first booking only", "Sell remote programming", "eSewa & Khalti payments (planned)"] },
      { title: "See what works", items: ["Know who is active and who is drifting", "Use progress data to win referrals"] },
    ],
    pay: ["20% of the first booking with each new client — once", "Then a fixed platform fee per continuing client"],
    free: ["No monthly subscription", "No setup fee", "No gym rent"],
    exampleTitle: "One client at NPR 5,000 / month",
    youKeep: "You keep",
    nextTitle: "Become one of 5 founding trainers",
    perks: [
      "First in line for every client assignment",
      "Train at partner gyms without paying rent",
      "Launch terms locked for the pilot",
      "Recognition as a founding #FlatAndStrong trainer",
    ],
  },
  gym: {
    switchLabel: "For trainers",
    hero: {
      title1: "Fill your floor,",
      title2: "keep your members longer",
      sub: "For gym owners in Kathmandu, Lalitpur and Bhaktapur. Your in-house trainers always come first.",
      ask: "We're selecting 5 founding partner gyms in the Kathmandu Valley.",
      cta: "Become a founding gym",
    },
    role: {
      eyebrow: "How bookings work",
      title: "Your trainers come first. We only cover the overflow.",
      lead: "Clients who book your gym on Flat&Strong go to your in-house trainers. We assign an independent trainer only when yours can't take them.",
      cards: [
        { icon: "book", title: "Client books your gym", text: "Through the Flat&Strong app" },
        { icon: "check", title: "In-house trainer free?", text: "Yes → your own trainer takes the client" },
        { icon: "swap", title: "Fully booked or unavailable?", text: "We assign a vetted independent trainer to train them at your gym" },
        { icon: "gym", title: "Either way, the member is yours", text: "They train on your floor and pay your membership" },
      ],
      note: "No booking is lost because your team is full.",
    },
    control: {
      title: "You set your terms, from your gym's profile page",
      items: [
        { icon: "price", title: "Your price", text: "Set your membership and personal-training rates." },
        { icon: "clock", title: "Your availability", text: "Set opening hours and each in-house trainer's schedule." },
      ],
    },
    dealTitle: "Pay once for a new member. Then a small fixed fee to keep them.",
    flow: [
      { title: "Client picks your gym", text: "Listed as a partner gym in the app" },
      { title: "Assigned to your trainer", text: "Independent trainer only for overflow" },
      { title: "First booking", text: "One-time 10% commission" },
      { title: "Every month after", text: "Fixed platform fee only. No more commission." },
    ],
    headline: "New members walk in. You keep them longer.",
    pillars: [
      { title: "Get members", items: ["Listed as a partner gym in the app", "New members with zero ad spend", "Never turn a booking away"] },
      { title: "Run your trainers", items: ["In-house trainers listed under your gym", "Booking calendar for your team", "Overflow cover when they're full"] },
      { title: "Keep members", items: ["Members get reminders and see progress", "Check-ins that cut cancellations", "Longer stays raise lifetime value"] },
      { title: "See what works", items: ["Which members stay and which drift", "Which coach keeps clients longest"] },
    ],
    pay: ["10% of a new member's first booking — once", "Then a fixed platform fee per continuing member"],
    free: ["No software licence", "No setup fee", "No per-trainer seat fee"],
    exampleTitle: "One new member at NPR 3,000 / month",
    youKeep: "You keep",
    nextTitle: "Become one of 5 founding gyms",
    perks: [
      "Priority placement in the gym listings",
      "Overflow trainer cover from day one",
      "Launch terms locked for the pilot",
      "Recognition as a founding #FlatAndStrong gym",
    ],
  },
  next: {
    eyebrow: "Next steps",
    steps: [
      { title: "Intro call", text: "Walk through the app and your goals", when: "Week 1" },
      { title: "Profile set-up", text: "We build your profile, photos and prices", when: "Week 1–2" },
      { title: "Pilot", text: "Receive bookings and referrals", when: "Month 1–3" },
      { title: "Review", text: "Look at clients, retention, revenue; agree terms", when: "End of month 3" },
    ],
    perksTitle: "Founding partners get",
    contactTitle: "Let's talk.",
    contactName: "Dipendra Neupane · Flat&Strong",
    sourcesTitle: "Sources and method",
    sources: [
      "National Population and Housing Census 2021 (Nepal) — district and municipality populations, via Wikipedia “Kathmandu Valley”.",
      "DataReportal, Digital 2026: Nepal — internet users, Meta ad reach.",
      "Dhimal M. et al., STEPS Survey 2019 Nepal, PLOS ONE 2021 — overweight by residence.",
      "The Kathmandu Post, 17 June 2026 — Nepal Rastra Bank QR and wallet payment data.",
      "Thulo Bazaar, “Best Gym & Fitness Centers Kathmandu 2026” — indicative fee ranges.",
      "Gymdesk, “Gym Owner Statistics 2026”, citing HFA 2025 and IHRSA retention research.",
      "Ryu Nepal (Gold's Gym Nepal, 2022); Ratopati (Galaxy Fitness ambassador).",
      "Competition sample: Google Places, 10 neighbourhoods across Kathmandu, Lalitpur and Bhaktapur, Nov 2026 (46 listings, 45 rated). A sample, not a census.",
      "Retention, lifetime-value and earnings figures are scenarios built from the benchmarks above — illustrative, not forecasts.",
    ],
  },
};

export type Copy = typeof en;

const ne: Copy = {
  langLabel: "नेपाली",
  nav: {
    role: "कसरी काम गर्छ",
    market: "बजार",
    competition: "प्रतिस्पर्धा",
    retention: "ग्राहक टिकाउ",
    deal: "तपाईंको सम्झौता",
    next: "अर्को कदम",
  },
  hero: {
    badge: "साझेदार ब्रिफिङ · नोभेम्बर २०२६",
    readTime: "३ मिनेटमा पढ्नुहोस्",
    kpis: [
      { value: "३० लाख", label: "काठमाडौं उपत्यकाको जनसंख्या (जनगणना २०७८)" },
      { value: "३३.५%", label: "महानगरका वयस्क अधिक तौलका — गाउँमा १८.५%" },
      { value: "१.६६ करोड", label: "नेपाली अनलाइन; १.४८ करोड फेसबुकमा" },
      { value: "~५०%", label: "नयाँ जिम सदस्य ६ महिनाभित्रै छोड्छन्" },
    ],
  },
  market: {
    eyebrow: "बजार",
    title: "एउटै उपत्यका, तीन जिल्ला, ३० लाख मानिस",
    districtsTitle: "जिल्लागत जनसंख्या",
    districts: { ktm: "काठमाडौं", ltp: "ललितपुर", bkt: "भक्तपुर" },
    outsideCore: "जना काठमाडौं महानगरबाहिर बस्छन्",
    outsideCoreNote: "मूल सहर उपत्यकाको २८% मात्र हो। वृद्धि वरिपरिका नगरपालिकाहरूमा छ।",
    muniTitle: "उपत्यकाका १० ठूला नगरपालिका",
    municipalities: {
      kathmandu: "काठमाडौं महानगर",
      lalitpur: "ललितपुर महानगर",
      budhanilkantha: "बुढानीलकण्ठ",
      tarakeshwar: "तारकेश्वर",
      gokarneshwar: "गोकर्णेश्वर",
      suryabinayak: "सूर्यविनायक",
      tokha: "टोखा",
      thimi: "मध्यपुर थिमी",
      mahalaxmi: "महालक्ष्मी",
      godawari: "गोदावरी",
    },
    healthTitle: "अधिक तौल भएका वयस्क (BMI ≥ २५)",
    metro: "महानगर",
    rural: "ग्रामीण",
    healthNote: "सहरमा झन्डै दोब्बर — डाक्टरले “सक्रिय हुनुहोस्” भनिसकेका मानिस।",
    payTitle: "एक महिनामा QR भुक्तानी (अर्ब रुपैयाँ)",
    payThen: "आ.व. २०७७/७८",
    payNow: "आ.व. २०८२/८३",
    payNote: "पाँच वर्षमा ~६५ गुणा। सोही महिना ई-सेवा र खल्तीबाट रु ५३ अर्ब कारोबार।",
    priceTitle: "सदस्यले मासिक तिर्ने शुल्क (रु)",
    prices: {
      govt: "सरकारी खेलकुद परिसर (देखि)",
      budget: "सस्तो जिम",
      pt: "पर्सनल ट्रेनिङ थप शुल्क",
      premium: "प्रिमियम क्लब (सम्म)",
    },
    ptLabel: "पर्सनल ट्रेनिङ थप शुल्क",
    ptNote: "सबैभन्दा बढी नाफा दिने सेवा — Flat&Strong यही बेच्न बनेको हो।",
  },
  competition: {
    eyebrow: "प्रतिस्पर्धा",
    title: "राम्रा जिम बढ्दै, सदस्य उही",
    stats: [
      { value: "४६", label: "जिम — तीनै जिल्लाका १० ठाउँबाट नमुना" },
      { value: "४.६★", label: "औसत गुगल रेटिङ" },
      { value: "२८/४५", label: "को रेटिङ ४.५★ वा माथि" },
      { value: "४,२८७", label: "गुगल रिभ्यु पढियो" },
    ],
    brands: "गोल्ड्स जिम (२०२२) पहिलो अन्तर्राष्ट्रिय फ्रेन्चाइज बनेर आयो। स्थानीय चेनहरूले सेलिब्रेटी एम्बेसडर राख्न थाले।",
    insightsTitle: "सदस्यहरू के लेख्छन्",
    insights: [
      { icon: "people", title: "मेसिन होइन, मानिस", text: "ट्रेनर र वातावरणको प्रशंसा हुन्छ। उपकरण त हुनैपर्छ भन्ने मानिन्छ।" },
      { icon: "eye", title: "प्रगति देखिँदैन", text: "योजना वा नतिजाको कुरा कमै हुन्छ, त्यसैले सदस्यले टिक्ने कारण देख्दैनन्।" },
      { icon: "tag", title: "सस्तो मात्र पासो हो", text: "सदस्यले शुल्क तुलना गर्छन्। छुटले वफादारी बनाउँदैन।" },
    ],
    oldWayTitle: "पुरानो तरिका किन जोखिमपूर्ण हुँदैछ",
    oldWay: [
      { old: "आफैं आउने ग्राहक पर्खने", why: "नजिकै खुलेका नयाँ जिमले बाँडिन्छन्" },
      { old: "मासिक शुल्क घटाउने", why: "नाफा घट्छ, वफादारी बढ्दैन" },
      { old: "फेसबुक पोस्ट बुस्ट गर्ने", why: "महँगो पहुँच, नाप्न गाह्रो" },
      { old: "लामो अग्रिम प्याकेज बेच्ने", why: "नआउनेले नवीकरण गर्दैनन्" },
      { old: "ट्रेनर एउटै जिममा सीमित", why: "बुकिङ पेज छैन, ग्राहक आउने बाटो छैन" },
      { old: "कापीमा सदस्यको हिसाब", why: "छोड्नुअघि कुनै संकेत छैन" },
    ],
  },
  retention: {
    eyebrow: "वास्तविक समस्या",
    title: "नयाँ खोज्नुभन्दा भएकालाई टिकाउनु बढी मूल्यवान्",
    chartTitle: "१०० नयाँ सदस्य, १२ महिनापछि",
    month: "महिना",
    traditional: "परम्परागत",
    engaged: "नियमित सम्पर्कसहित",
    callout: "महिनामा २ पटकको स्टाफ सम्पर्कले सदस्यता रद्द ३३% सम्म घटाउन सक्छ। Flat&Strong मा यो पहिल्यै छ: रिमाइन्डर, चेक-इन, च्याट र देखिने प्रगति।",
    ltvTitle: "रु ३,०००/महिनामा एक सदस्यको कुल मूल्य",
    ltvTraditional: "परम्परागत",
    ltvEngaged: "सक्रिय",
    ltvNote: "प्रति सदस्य +४९% — खोज्न विज्ञापन खर्चबिना।",
    scenario: "उद्योग मापदण्डमा आधारित परिदृश्य। उदाहरण मात्र, ग्यारेन्टी होइन।",
  },
  deal: {
    eyebrow: "Flat&Strong ले कसरी काम गर्छ",
    timelineTitle: "एक ग्राहकमा तपाईंले तिर्ने",
    m1: "पहिलो महिना",
    mN: "दोस्रो महिनादेखि",
    commission: "एक पटकको कमिसन",
    fixedFee: "निश्चित प्लेटफर्म शुल्क",
    feeNote: "निश्चित प्लेटफर्म शुल्कको रकम संस्थापक साझेदारसँग मिलेर तय गरिनेछ।",
    youPay: "तपाईं तिर्नुहुन्छ",
    youDont: "तपाईं तिर्नुपर्दैन",
    statusTitle: "एपले अहिले के गर्छ",
    statusLabels: { live: "चालु", rolling: "आउँदैछ", planned: "योजनामा" },
    status: [
      { label: "व्यक्तिगत वर्कआउट योजना", s: "live" },
      { label: "व्यायाम रेकर्ड", s: "live" },
      { label: "रिमाइन्डर र सूचना", s: "rolling" },
      { label: "ट्रेनर र जिम प्रोफाइल", s: "rolling" },
      { label: "बुकिङ र एपभित्र च्याट", s: "rolling" },
      { label: "ई-सेवा र खल्ती भुक्तानी", s: "planned" },
    ],
  },
  trainer: {
    switchLabel: "जिमका लागि",
    hero: {
      title1: "आफ्नै जिमबिना",
      title2: "धेरै ग्राहकलाई सिकाउनुहोस्",
      sub: "काठमाडौं, ललितपुर र भक्तपुरका स्वतन्त्र पर्सनल ट्रेनरहरूका लागि।",
      ask: "हामी काठमाडौं उपत्यकाबाट ५ संस्थापक स्वतन्त्र ट्रेनर छनोट गर्दैछौं।",
      cta: "संस्थापक ट्रेनर बन्नुहोस्",
    },
    role: {
      eyebrow: "तपाईंको भूमिका",
      title: "५ संस्थापक ट्रेनर। ग्राहक पाउने ३ तरिका।",
      lead: "संस्थापक ट्रेनरहरू स्वतन्त्र हुन्छन्। ग्राहकले Flat&Strong मा ट्रेनिङ बुक गरेपछि हामी तपाईंलाई यसरी जिम्मा दिन्छौं:",
      cards: [
        { icon: "online", title: "अनलाइन ट्रेनिङ", text: "भिडियो सेसन र एपका योजना। नेपालभर जहाँसुकैका ग्राहक।" },
        { icon: "home", title: "घरमै ट्रेनिङ", text: "उपत्यकाभित्र घरमै ट्रेनिङ चाहने ग्राहककहाँ जानुहोस्।" },
        { icon: "gym", title: "साझेदार जिममा", text: "साझेदार जिमका आफ्नै ट्रेनर पूरै बुक वा अनुपलब्ध हुँदा त्यहाँका ग्राहकलाई सिकाउनुहोस्।" },
      ],
      note: "जिम भाडा छैन, विज्ञापन छैन। बुकिङ हामी ल्याउँछौं, तपाईं सिकाउनुहोस्।",
    },
    control: {
      title: "सर्त तपाईं आफैं तय गर्नुहोस्, आफ्नो प्रोफाइल पेजबाट",
      items: [
        { icon: "price", title: "तपाईंको मूल्य", text: "सेसन र मासिक शुल्क आफैं तय गर्नुहोस्।" },
        { icon: "clock", title: "तपाईंको समय", text: "ग्राहक लिने दिन र समय आफैं छान्नुहोस्।" },
        { icon: "pin", title: "तपाईंको स्थान", text: "घरमै ट्रेनिङका लागि जाने क्षेत्र र प्रत्यक्ष ट्रेनिङ गर्ने साझेदार जिम छान्नुहोस्।" },
      ],
    },
    dealTitle: "ग्राहक जित्न एक पटक तिर्नुहोस्। टिकाउन सानो निश्चित शुल्क मात्र।",
    flow: [
      { title: "ग्राहकले ट्रेनिङ माग्छ", text: "अनलाइन, घरमै वा जिममा" },
      { title: "हामी तपाईंलाई जिम्मा दिन्छौं", text: "स्थान, लक्ष्य र तपाईंको तालिका अनुसार" },
      { title: "पहिलो बुकिङ", text: "एक पटकको २०% कमिसन" },
      { title: "त्यसपछि हरेक महिना", text: "निश्चित प्लेटफर्म शुल्क मात्र। थप कमिसन छैन।" },
    ],
    headline: "तपाईं सिकाउनुहोस्। तालिका हामी भर्छौं।",
    pillars: [
      { title: "ग्राहक पाउनुहोस्", items: ["अनलाइन, घर र जिमका ग्राहक जिम्मा", "सार्वजनिक प्रोफाइल र बुकिङ पेज", "आफ्नै जिम चाहिँदैन"] },
      { title: "ग्राहक टिकाउनुहोस्", items: ["योजना दिनुहोस्, हरेक वर्कआउट हेर्नुहोस्", "सेसनबीच च्याट", "स्वचालित रिमाइन्डरले ग्राहक नियमित"] },
      { title: "बढी कमाउनुहोस्", items: ["कमिसन पहिलो बुकिङमा मात्र", "अनलाइन प्रोग्रामिङ बेच्नुहोस्", "ई-सेवा र खल्ती भुक्तानी (योजनामा)"] },
      { title: "के काम गर्छ हेर्नुहोस्", items: ["को सक्रिय, को टाढिँदै छ थाहा पाउनुहोस्", "प्रगति देखाएर नयाँ ग्राहक पाउनुहोस्"] },
    ],
    pay: ["हरेक नयाँ ग्राहकको पहिलो बुकिङको २०% — एक पटक", "त्यसपछि निरन्तर ग्राहकमा निश्चित प्लेटफर्म शुल्क"],
    free: ["मासिक सदस्यता छैन", "सेटअप शुल्क छैन", "जिम भाडा छैन"],
    exampleTitle: "रु ५,०००/महिनाको एक ग्राहक",
    youKeep: "तपाईंलाई",
    nextTitle: "५ संस्थापक ट्रेनरमध्ये एक बन्नुहोस्",
    perks: [
      "हरेक ग्राहक जिम्मामा पहिलो प्राथमिकता",
      "भाडा नतिरी साझेदार जिममा ट्रेनिङ",
      "पाइलट अवधिभर सुरुवाती सर्त स्थिर",
      "#FlatAndStrong संस्थापक ट्रेनरको रूपमा पहिचान",
    ],
  },
  gym: {
    switchLabel: "ट्रेनरका लागि",
    hero: {
      title1: "जिम भर्नुहोस्,",
      title2: "सदस्य लामो समय टिकाउनुहोस्",
      sub: "काठमाडौं, ललितपुर र भक्तपुरका जिम सञ्चालकहरूका लागि। तपाईंका आफ्नै ट्रेनर सधैं पहिलो।",
      ask: "हामी काठमाडौं उपत्यकाबाट ५ संस्थापक साझेदार जिम छनोट गर्दैछौं।",
      cta: "संस्थापक जिम बन्नुहोस्",
    },
    role: {
      eyebrow: "बुकिङ कसरी हुन्छ",
      title: "तपाईंका ट्रेनर पहिलो। हामी थप माग मात्र धान्छौं।",
      lead: "Flat&Strong मा तपाईंको जिम बुक गर्ने ग्राहक तपाईंकै ट्रेनरलाई जान्छन्। तपाईंका ट्रेनरले लिन नसक्दा मात्र हामी स्वतन्त्र ट्रेनर पठाउँछौं।",
      cards: [
        { icon: "book", title: "ग्राहकले तपाईंको जिम बुक गर्छ", text: "Flat&Strong एपमार्फत" },
        { icon: "check", title: "आफ्नो ट्रेनर खाली छ?", text: "छ भने → तपाईंकै ट्रेनरले ग्राहक लिन्छ" },
        { icon: "swap", title: "पूरै बुक वा अनुपलब्ध?", text: "हामी जाँचिएको स्वतन्त्र ट्रेनरलाई तपाईंकै जिममा सिकाउन पठाउँछौं" },
        { icon: "gym", title: "जे भए पनि, सदस्य तपाईंकै", text: "तपाईंकै जिममा ट्रेन गर्छन्, तपाईंकै सदस्यता तिर्छन्" },
      ],
      note: "टिम भरिएको कारणले कुनै बुकिङ गुम्दैन।",
    },
    control: {
      title: "सर्त तपाईं आफैं तय गर्नुहोस्, जिमको प्रोफाइल पेजबाट",
      items: [
        { icon: "price", title: "तपाईंको मूल्य", text: "सदस्यता र पर्सनल ट्रेनिङ शुल्क आफैं तय गर्नुहोस्।" },
        { icon: "clock", title: "तपाईंको समय", text: "जिम खुल्ने समय र हरेक आफ्नो ट्रेनरको तालिका राख्नुहोस्।" },
      ],
    },
    dealTitle: "नयाँ सदस्यमा एक पटक तिर्नुहोस्। टिकाउन सानो निश्चित शुल्क मात्र।",
    flow: [
      { title: "ग्राहकले तपाईंको जिम छान्छ", text: "एपमा साझेदार जिमको रूपमा सूचीकृत" },
      { title: "तपाईंको ट्रेनरलाई जिम्मा", text: "थप माग भए मात्र स्वतन्त्र ट्रेनर" },
      { title: "पहिलो बुकिङ", text: "एक पटकको १०% कमिसन" },
      { title: "त्यसपछि हरेक महिना", text: "निश्चित प्लेटफर्म शुल्क मात्र। थप कमिसन छैन।" },
    ],
    headline: "नयाँ सदस्य आउँछन्। तपाईं लामो समय टिकाउनुहुन्छ।",
    pillars: [
      { title: "सदस्य पाउनुहोस्", items: ["एपमा साझेदार जिमको रूपमा सूचीकृत", "विज्ञापन खर्चबिना नयाँ सदस्य", "कुनै बुकिङ फर्काउनु पर्दैन"] },
      { title: "ट्रेनर व्यवस्थापन", items: ["आफ्ना ट्रेनर तपाईंकै जिमअन्तर्गत", "टिमका लागि बुकिङ क्यालेन्डर", "भरिँदा थप ट्रेनर सहयोग"] },
      { title: "सदस्य टिकाउनुहोस्", items: ["सदस्यलाई रिमाइन्डर र प्रगति देखिन्छ", "रद्द घटाउने नियमित चेक-इन", "लामो सदस्यताले कुल मूल्य बढ्छ"] },
      { title: "के काम गर्छ हेर्नुहोस्", items: ["कुन सदस्य टिक्छन्, कुन टाढिन्छन्", "कुन कोचले ग्राहक लामो टिकाउँछ"] },
    ],
    pay: ["नयाँ सदस्यको पहिलो बुकिङको १०% — एक पटक", "त्यसपछि निरन्तर सदस्यमा निश्चित प्लेटफर्म शुल्क"],
    free: ["सफ्टवेयर लाइसेन्स छैन", "सेटअप शुल्क छैन", "प्रति ट्रेनर शुल्क छैन"],
    exampleTitle: "रु ३,०००/महिनाको एक नयाँ सदस्य",
    youKeep: "तपाईंलाई",
    nextTitle: "५ संस्थापक जिममध्ये एक बन्नुहोस्",
    perks: [
      "जिम सूचीमा प्राथमिक स्थान",
      "पहिलो दिनदेखि थप ट्रेनर सहयोग",
      "पाइलट अवधिभर सुरुवाती सर्त स्थिर",
      "#FlatAndStrong संस्थापक जिमको रूपमा पहिचान",
    ],
  },
  next: {
    eyebrow: "अर्को कदम",
    steps: [
      { title: "परिचय कल", text: "एप र तपाईंका लक्ष्यबारे छलफल", when: "हप्ता १" },
      { title: "प्रोफाइल तयारी", text: "प्रोफाइल, फोटो र मूल्य हामी राख्छौं", when: "हप्ता १–२" },
      { title: "पाइलट", text: "बुकिङ र सिफारिस पाउनुहोस्", when: "महिना १–३" },
      { title: "समीक्षा", text: "ग्राहक, टिकाउ र आम्दानी हेरी सर्त तय", when: "महिना ३ को अन्त्य" },
    ],
    perksTitle: "संस्थापक साझेदारले पाउने",
    contactTitle: "कुरा गरौं।",
    contactName: "दिपेन्द्र न्यौपाने · Flat&Strong",
    sourcesTitle: "स्रोत र विधि",
    sources: [
      "राष्ट्रिय जनगणना २०७८ (नेपाल) — जिल्ला र नगरपालिकाको जनसंख्या, विकिपिडिया “Kathmandu Valley” मार्फत।",
      "DataReportal, Digital 2026: Nepal — इन्टरनेट प्रयोगकर्ता, मेटा विज्ञापन पहुँच।",
      "Dhimal M. et al., STEPS सर्वेक्षण २०१९ नेपाल, PLOS ONE २०२१ — बसोबास अनुसार अधिक तौल।",
      "द काठमाडौं पोस्ट, १७ जुन २०२६ — नेपाल राष्ट्र बैंकको QR र वालेट भुक्तानी तथ्यांक।",
      "थुलो बजार, “Best Gym & Fitness Centers Kathmandu 2026” — अनुमानित शुल्क दायरा।",
      "Gymdesk, “Gym Owner Statistics 2026”, HFA २०२५ र IHRSA अनुसन्धान उद्धृत।",
      "Ryu Nepal (गोल्ड्स जिम नेपाल, २०२२); रातोपाटी (ग्यालेक्सी फिटनेस एम्बेसडर)।",
      "प्रतिस्पर्धा नमुना: गुगल प्लेसेस, काठमाडौं, ललितपुर र भक्तपुरका १० ठाउँ, नोभेम्बर २०२६ (४६ सूची, ४५ रेटिङसहित)। नमुना मात्र, पूर्ण गणना होइन।",
      "टिकाउ, कुल मूल्य र आम्दानीका अंक माथिका मापदण्डबाट बनाइएका परिदृश्य हुन् — उदाहरण मात्र, पूर्वानुमान होइन।",
    ],
  },
};

export const COPY: Record<Lang, Copy> = { en, ne };

type ChooserCopy = {
  title: string;
  sub: string;
  trainer: { title: string; text: string };
  gym: { title: string; text: string };
  open: string;
};

/** Copy for the /partners chooser page. */
export const CHOOSER: Record<Lang, ChooserCopy> = {
  en: {
    title: "Partner with Flat&Strong",
    sub: "Kathmandu Valley partner briefing · November 2026. Pick the one that fits you.",
    trainer: {
      title: "I'm an independent trainer",
      text: "Get assigned clients for online, home and partner-gym training. 5 founding trainer spots.",
    },
    gym: {
      title: "I run a gym",
      text: "Get new members. Your in-house trainers come first; we cover the overflow. 5 founding gym spots.",
    },
    open: "Open briefing",
  },
  ne: {
    title: "Flat&Strong सँग साझेदारी गर्नुहोस्",
    sub: "काठमाडौं उपत्यका साझेदार ब्रिफिङ · नोभेम्बर २०२६। आफूलाई मिल्ने छान्नुहोस्।",
    trainer: {
      title: "म स्वतन्त्र ट्रेनर हुँ",
      text: "अनलाइन, घरमै र साझेदार जिममा ट्रेनिङका ग्राहक पाउनुहोस्। ५ संस्थापक ट्रेनर स्थान।",
    },
    gym: {
      title: "म जिम चलाउँछु",
      text: "नयाँ सदस्य पाउनुहोस्। तपाईंका ट्रेनर पहिलो; थप माग हामी धान्छौं। ५ संस्थापक जिम स्थान।",
    },
    open: "ब्रिफिङ हेर्नुहोस्",
  },
};


const DEVANAGARI = "०१२३४५६७८९";

/** Localise digits (and use lakh grouping for Nepali). */
export function fmt(n: number, lang: Lang, opts: Intl.NumberFormatOptions = {}) {
  const s = new Intl.NumberFormat(lang === "ne" ? "en-IN" : "en-US", opts).format(n);
  return lang === "ne" ? s.replace(/[0-9]/g, (d) => DEVANAGARI[+d]) : s;
}
