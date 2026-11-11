/**
 * Bilingual copy for the /partners/gyms partnership proposal (English + Nepali).
 * `ne` must mirror the shape of `en` exactly — the `GymCopy` type enforces it.
 * Money examples are worked out from GYM_DATA at render time, so both languages stay in step.
 */

import type { Lang } from "../content";

export const GYM_DATA = {
  gymFee: 0.1, // Flat&Strong's fee on gym memberships
  trainerFee: 0.15, // Flat&Strong's fee on personal-training fees (in-house or independent)
  membershipPerMonth: 3000,
  months: 3,
  sessions: 12,
  sessionPrice: 1000,
  facilityPercent: 0.1, // example facility fee (% of the trainer's earnings)
  foundingSpots: 20,
} as const;

const en = {
  langLabel: "English",
  cover: {
    kicker: "Partnership proposal · Kathmandu Valley",
    title: "Flat&Strong × Gym Partnership",
    subtitle: "Less marketing. More members. Pay when we deliver clients to your gym.",
    prepared: "Prepared for gym owners in the Kathmandu Valley · November 2026",
    summaryTitle: "In short",
    summary: [
      "Your gym will have a profile on the Flat&Strong app, and we will bring people who are ready to start training to your gym.",
      "You can control your app profile, your membership plans and prices, and which trainers are available for one-on-one training.",
      "We do marketing for you, and we only charge a commission on payments made by clients through our app.",
      "We also have a feature where your in-house trainers can manage their profiles and handle their PT clients, which definitely boosts their productivity and income.",
      "The ultimate goal is to help your gym get more members and keep them coming back, without you having to do any marketing or technology work yourself. We'll do it for you, and you only pay when someone joins your gym.",
    ],
    cta: "Apply as a founding gym",
    contentsTitle: "Contents",
  },
  sections: {
    what: {
      title: "What is Flat&Strong?",
      body: [
        "Flat&Strong is building the future of fitness in Nepal by connecting fitness enthusiasts, gyms, and trainers in one unified ecosystem. People use it to find a gym in their area, book a personal trainer, and follow a workout plan that adapts as they train.",
        "Our role is simple: bring people who are ready to start training to partner gyms, and help them stay with it once they have joined.",
      ],
    },
    gets: {
      title: "What your gym gets",
      intro: "Listing your gym on our platform gives you another way to reach people who are actively looking for a gym, without building or running any technology yourself and, more importantly, without investing in marketing.",
      items: [
        { title: "New paying members", text: "People searching for a gym in your area find your profile, choose a membership and pricing you manage through our app, and pay through it." },
        { title: "A professional profile", text: "You'll get a professional profile on our app, available on both iOS and Android, where you can manage up to 12 photos, your facilities, opening hours, Google Maps location, and your membership plans and prices." },
        { title: "Work for your trainers", text: "You can also manage your in-house trainers through our app and provide them with the tools they need to succeed. They can manage the assigned workouts and communicate with clients." },
        { title: "A free AI trainer", text: "Your other gym members who are not doing PT can also benefit from a free AI trainer that provides personalised workout plans." },
        { title: "Nothing new to run", text: "We look after the technical responsibility of the app, the bookings and the payments. You just count the members you get." },
      ],
    },
    how: {
      title: "How it works",
      intro: "From the client's first search to their first session at your gym:",
      steps: [
        { title: "The client chooses your gym", text: "and picks a membership plan, with a personal trainer if they want one." },
        { title: "They pay Flat&Strong", text: "and upload their payment confirmation." },
        { title: "We confirm the payment and notify you", text: "with your new member's name, phone number and start date." },
        { title: "They start training at your gym", text: "on the date they chose." },
        { title: "We pay you your share", text: "within 7 days of confirming the payment." },
      ],
      ptTitle: "When a client wants a personal trainer",
      ptBody: "We offer the request to your in-house trainers first where you can also manage them through our app. If they are fully booked, and only if you have chosen to allow it, a vetted independent trainer can train the client at your gym. The client then chooses a trainer from the options we send, each with a clear price per session.",
    },
    money: {
      title: "The money",
      intro: "You pay a commission only on payments made through Flat&Strong. There is no onboarding fee, no monthly fee and no exclusivity.",
      table: {
        head: ["What the client buys", "Flat&Strong keeps", "You receive"],
        rows: [
          ["Gym only membership", "10% of the gym membership", "Remaining 90%"],
          ["Gym membership plus PT with your in-house trainer", "10% of the gym membership plus 15% of the training fee", "Remaining 90% of the gym membership and 85% of the training fee — you pay your trainer as usual"],
          ["Gym membership plus PT with an independent trainer at your gym", "10% of the gym membership, plus 15% of the independent trainer's price (paid by the trainer)", "Remaining 90% of the gym membership, plus the facility fee you set from your profile."],
        ],
      },
      examplesTitle: "Worked examples",
      examples: {
        membership: "Gym membership only",
        inHouse: "Gym membership plus PT with your in-house trainer",
        independent: "Gym membership plus PT with an independent trainer at your gym (assuming a 10% facility fee)",
      },
      membershipLine: "3 months at Rs 3,000 a month",
      ptLine: "Membership plus 12 sessions at Rs 1,000",
      clientPays: "Client pays",
      youReceive: "You receive",
      trainerKeeps: "Trainer keeps",
      fsKeeps: "Flat&Strong keeps",
      membershipWord: "Gym membership",
      trainingWord: "Personal training",
      facilityWord: "your facility fee",
      monthsUnit: "months",
      sessionsUnit: "sessions",
      pctOf: (pct: string, amount: string) => `${pct} of ${amount}`,
      inHouseNote: "You then pay your in-house trainer from this, as you normally do.",
      independentNote: (earnings: string) =>
        `The facility fee here is 10% of what the trainer earns after Flat&Strong's 15% (${earnings}). The trainer is paid by Flat&Strong, so you don't pay them anything.`,
      facilityTitle: "Your facility fee",
      facilityBody: "If you allow independent trainers, you decide what they pay to train at your gym: either a flat amount per session or a percentage of their earnings. It comes out of the trainer's earnings, never from the client, and is paid to you in full.",
      renewalsTitle: "Renewals",
      renewals: "Renewals paid through the app carry the same commission. Renewals paid at your front desk are 100% yours.",
      refundsTitle: "Refunds",
      refunds: "If a client cancels before their start date, they are refunded in full and no commission is charged. After the start date, your gym's own refund policy applies.",
    },
    control: {
      title: "Manage your gym profile on your own terms",
      intro: "Your gym is listed on your own terms in our app, and you can change them at any time.",
      items: [
        { title: "Your prices", text: "You can set your membership plans from 1 to 12 months, with optional discounts for longer plans." },
        { title: "Your trainers", text: "You can add your in-house trainers and mark who is available for one-on-one training." },
        { title: "Independent trainers", text: "You can decide whether they may train at your gym and, if yes, you can set your facility fee." },
        { title: "Trainer profiles and fees", text: "Every trainer, in-house or independent, manages their own profile on Flat&Strong and sets their own fee per session. Clients see these prices before they choose." },
        { title: "Your profile", text: "You can update it whenever you like. To keep listings trustworthy, we review new profiles and changes before clients see them." },
      ],
    },
    why: {
      title: "Why Flat&Strong, and why now",
      body: [
        "We did our market research and found that the Kathmandu Valley's gym market is getting crowded. New gyms keep opening, members compare prices and facilities before they join, and advertising keeps getting more expensive.",
        "At the same time, many gyms have room for more members without spending more on space or equipment. And the hardest part is not the first visit, it is keeping members coming back.",
        "Flat&Strong gives you another way to reach people who are ready to join, and you only pay when someone does.",
      ],
      chartTitle: "100 new members, 12 months later",
      chartNote: "Members with a plan and regular check-ins stay longer. Scenario based on industry benchmarks; illustrative, not a forecast.",
      closing: "We bring the members. You give them a reason to stay.",
    },
    join: {
      title: "Become a founding partner",
      body: "We are selecting 20 founding partner gyms across the Kathmandu Valley. Founding partners help shape the platform from the start and get:",
      perks: [
        "Priority placement in gym listings",
        "Profile set-up done for you: photos, plans and prices",
        "Launch terms locked for the pilot",
        "Recognition as a founding #FlatAndStrong gym",
      ],
      closing: "If this sounds right for your gym, we would be glad to walk you through the app and answer any questions.",
      cta: "Apply as a founding gym",
      contactName: "Dipendra Neupane",
      contactRole: "Flat&Strong",
      sourcesTitle: "Sources",
      sources: [
        "Gymdesk, “Gym Owner Statistics 2026”, citing HFA 2025 and IHRSA retention research — basis for the retention scenario.",
        "Money examples use the rates in this proposal: 10% on memberships, 15% on personal-training fees.",
      ],
    },
  },
};

export type GymCopy = typeof en;

const ne: GymCopy = {
  langLabel: "नेपाली",
  cover: {
    kicker: "साझेदारी प्रस्ताव · काठमाडौं उपत्यका",
    title: "Flat&Strong × जिम साझेदारी",
    subtitle: "कम मार्केटिङ। धेरै सदस्य। हामीले तपाईंको जिममा ग्राहक ल्याएपछि मात्र भुक्तानी।",
    prepared: "काठमाडौं उपत्यकाभित्रका जिम सञ्चालकहरूका लागि · नोभेम्बर २०२६",
    summaryTitle: "संक्षेपमा",
    summary: [
      "Flat&Strong एपमा तपाईंको जिमको प्रोफाइल हुनेछ, र तालिम सुरु गर्न तयार मानिसलाई हामी तपाईंको जिमसम्म ल्याउँछौं।",
      "एपको प्रोफाइल, सदस्यता योजना र मूल्य, अनि कुन ट्रेनर एक-एक तालिमका लागि उपलब्ध छन् भन्ने कुरा तपाईं आफैं नियन्त्रण गर्न सक्नुहुन्छ।",
      "मार्केटिङ हामी गर्छौं, र ग्राहकले हाम्रो एपमार्फत गरेको भुक्तानीमा मात्र कमिसन लिन्छौं।",
      "तपाईंका इन-हाउस ट्रेनरले आफ्नो प्रोफाइल व्यवस्थापन गर्न र आफ्ना PT ग्राहक सम्हाल्न सक्ने सुविधा पनि छ, जसले उनीहरूको उत्पादकत्व र आम्दानी निश्चय नै बढाउँछ।",
      "मुख्य लक्ष्य हो: मार्केटिङ वा प्रविधिको काम आफैं नगरी तपाईंको जिममा धेरै सदस्य ल्याउने र उनीहरूलाई निरन्तर फर्काइरहने। यो काम हामी गर्छौं, र कोही तपाईंको जिममा सामेल भएपछि मात्र तपाईं तिर्नुहुन्छ।",
    ],
    cta: "संस्थापक जिमका लागि आवेदन दिनुहोस्",
    contentsTitle: "विषयसूची",
  },
  sections: {
    what: {
      title: "Flat&Strong के हो?",
      body: [
        "Flat&Strong ले फिटनेसप्रेमी, जिम र ट्रेनरलाई एउटै एकीकृत इकोसिस्टममा जोडेर नेपालमा फिटनेसको भविष्य निर्माण गर्दैछ। मानिसहरू यसबाट आफ्नो क्षेत्रको जिम खोज्छन्, पर्सनल ट्रेनर बुक गर्छन्, र अभ्याससँगै अनुकूल हुने वर्कआउट योजना पछ्याउँछन्।",
        "हाम्रो काम सरल छ: तालिम सुरु गर्न तयार मानिसलाई साझेदार जिमसम्म ल्याउने, र सामेल भएपछि उनीहरूलाई निरन्तर रहन मद्दत गर्ने।",
      ],
    },
    gets: {
      title: "तपाईंको जिमले के पाउँछ",
      intro: "हाम्रो प्लेटफर्ममा जिम सूचीकृत गर्दा, कुनै प्रविधि आफैं बनाउनु वा चलाउनु नपरी, र सबैभन्दा महत्त्वपूर्ण कुरा मार्केटिङमा लगानी नगरी, जिम खोजिरहेका मानिससम्म पुग्ने अर्को बाटो खुल्छ।",
      items: [
        { title: "नयाँ भुक्तानी गर्ने सदस्य", text: "तपाईंको क्षेत्रमा जिम खोज्नेहरूले तपाईंको प्रोफाइल भेट्छन्, तपाईंले हाम्रो एपमा राखेको सदस्यता र मूल्य छान्छन्, र एपबाटै तिर्छन्।" },
        { title: "व्यावसायिक प्रोफाइल", text: "iOS र Android दुवैमा चल्ने हाम्रो एपमा तपाईंले व्यावसायिक प्रोफाइल पाउनुहुन्छ, जहाँ १२ सम्म फोटो, सुविधा, खुल्ने समय, गुगल म्याप स्थान, र सदस्यता योजना तथा मूल्य व्यवस्थापन गर्न सक्नुहुन्छ।" },
        { title: "तपाईंका ट्रेनरलाई काम", text: "आफ्ना इन-हाउस ट्रेनरलाई पनि हाम्रो एपबाट व्यवस्थापन गर्न र उनीहरूलाई सफल हुन चाहिने साधन दिन सक्नुहुन्छ। उनीहरूले तोकिएका वर्कआउट व्यवस्थापन गर्न र ग्राहकसँग कुराकानी गर्न सक्छन्।" },
        { title: "निःशुल्क AI ट्रेनर", text: "PT नलिने तपाईंका अन्य जिम सदस्यले पनि व्यक्तिगत वर्कआउट योजना दिने निःशुल्क AI ट्रेनरको फाइदा लिन सक्छन्।" },
        { title: "चलाउनुपर्ने नयाँ केही छैन", text: "एप, बुकिङ र भुक्तानीको प्राविधिक जिम्मेवारी हामी सम्हाल्छौं। तपाईं बस आफूले पाएका सदस्य गन्नुहोस्।" },
      ],
    },
    how: {
      title: "कसरी काम गर्छ",
      intro: "ग्राहकको पहिलो खोजीदेखि तपाईंको जिममा पहिलो सत्रसम्म:",
      steps: [
        { title: "ग्राहकले तपाईंको जिम छान्छन्", text: "र सदस्यता योजना छान्छन्, चाहे भने पर्सनल ट्रेनरसहित।" },
        { title: "उनीहरू Flat&Strong लाई तिर्छन्", text: "र भुक्तानीको प्रमाण अपलोड गर्छन्।" },
        { title: "हामी भुक्तानी पक्का गरी तपाईंलाई जानकारी दिन्छौं", text: "नयाँ सदस्यको नाम, फोन नम्बर र सुरु मितिसहित।" },
        { title: "उनीहरू तपाईंको जिममा तालिम सुरु गर्छन्", text: "आफूले छानेको मितिदेखि।" },
        { title: "हामी तपाईंको हिस्सा भुक्तानी गर्छौं", text: "भुक्तानी पक्का भएको ७ दिनभित्र।" },
      ],
      ptTitle: "ग्राहकले पर्सनल ट्रेनर चाहँदा",
      ptBody: "हामी अनुरोध पहिले तपाईंका इन-हाउस ट्रेनरलाई पठाउँछौं, जसलाई तपाईं हाम्रो एपबाटै व्यवस्थापन पनि गर्न सक्नुहुन्छ। उनीहरू पूरै बुक भए, र तपाईंले अनुमति दिनुभएको भए मात्र, जाँचिएको स्वतन्त्र ट्रेनरले ग्राहकलाई तपाईंकै जिममा सिकाउन सक्छन्। त्यसपछि ग्राहकले हामीले पठाएका विकल्पमध्ये ट्रेनर छान्छन्, हरेकको प्रति सत्र मूल्य स्पष्ट।",
    },
    money: {
      title: "रकम",
      intro: "Flat&Strong मार्फत भएको भुक्तानीमा मात्र कमिसन लाग्छ। अनबोर्डिङ शुल्क छैन, मासिक शुल्क छैन, एकाधिकार सर्त छैन।",
      table: {
        head: ["ग्राहकले के किन्छन्", "Flat&Strong ले राख्ने", "तपाईंले पाउने"],
        rows: [
          ["जिम सदस्यता मात्र", "जिम सदस्यताको १०%", "बाँकी ९०%"],
          ["जिम सदस्यता, र तपाईंका इन-हाउस ट्रेनरसँग PT", "जिम सदस्यताको १०%, र ट्रेनिङ शुल्कको १५%", "जिम सदस्यताको बाँकी ९०% र ट्रेनिङ शुल्कको ८५% — ट्रेनरलाई तपाईं सधैंजस्तै तिर्नुहुन्छ"],
          ["जिम सदस्यता, र तपाईंको जिममा स्वतन्त्र ट्रेनरसँग PT", "जिम सदस्यताको १०%, र स्वतन्त्र ट्रेनरको मूल्यको १५% (ट्रेनरले तिर्ने)", "जिम सदस्यताको बाँकी ९०%, र तपाईंले प्रोफाइलमा तोकेको सुविधा शुल्क।"],
        ],
      },
      examplesTitle: "उदाहरण हिसाब",
      examples: {
        membership: "जिम सदस्यता मात्र",
        inHouse: "जिम सदस्यता, र तपाईंका इन-हाउस ट्रेनरसँग PT",
        independent: "जिम सदस्यता, र तपाईंको जिममा स्वतन्त्र ट्रेनरसँग PT (मानौं १०% सुविधा शुल्क)",
      },
      membershipLine: "३ महिना, रु ३,००० प्रति महिना",
      ptLine: "सदस्यता र रु १,००० का १२ सत्र",
      clientPays: "ग्राहकले तिर्ने",
      youReceive: "तपाईंले पाउने",
      trainerKeeps: "ट्रेनरलाई रहने",
      fsKeeps: "Flat&Strong ले राख्ने",
      membershipWord: "जिम सदस्यता",
      trainingWord: "पर्सनल ट्रेनिङ",
      facilityWord: "तपाईंको सुविधा शुल्क",
      monthsUnit: "महिना",
      sessionsUnit: "सत्र",
      pctOf: (pct: string, amount: string) => `${amount} को ${pct}`,
      inHouseNote: "यसैबाट तपाईं आफ्नो इन-हाउस ट्रेनरलाई सधैंजस्तै तिर्नुहुन्छ।",
      independentNote: (earnings: string) =>
        `यहाँ सुविधा शुल्क भनेको Flat&Strong को १५% कटेपछि ट्रेनरले कमाउने रकम (${earnings}) को १०% हो। ट्रेनरलाई Flat&Strong ले तिर्छ, त्यसैले तपाईंले उनलाई केही तिर्नु पर्दैन।`,
      facilityTitle: "तपाईंको सुविधा शुल्क",
      facilityBody: "स्वतन्त्र ट्रेनरलाई अनुमति दिनुभयो भने, तपाईंको जिममा सिकाएबापत उनले तिर्ने रकम तपाईं आफैं तय गर्नुहुन्छ: प्रति सत्र निश्चित रकम, वा उनको कमाइको प्रतिशत। यो ट्रेनरको कमाइबाट कट्छ, ग्राहकबाट कहिल्यै होइन, र पूरै तपाईंलाई दिइन्छ।",
      renewalsTitle: "नवीकरण",
      renewals: "एपबाट तिरिएको नवीकरणमा उही कमिसन लाग्छ। तपाईंको काउन्टरमा तिरिएको नवीकरण १००% तपाईंकै।",
      refundsTitle: "फिर्ता",
      refunds: "सुरु मितिअघि रद्द गरे ग्राहकलाई पूरै रकम फिर्ता हुन्छ र कुनै कमिसन लाग्दैन। सुरु मितिपछि तपाईंको जिमकै फिर्ता नीति लागू हुन्छ।",
    },
    control: {
      title: "आफ्नो जिम प्रोफाइल आफ्नै सर्तमा व्यवस्थापन गर्नुहोस्",
      intro: "हाम्रो एपमा तपाईंको जिम तपाईंकै सर्तमा सूचीमा रहन्छ, र ती सर्त जुनसुकै बेला बदल्न सकिन्छ।",
      items: [
        { title: "तपाईंको मूल्य", text: "१ देखि १२ महिनाका सदस्यता योजना राख्न सक्नुहुन्छ, लामो योजनामा ऐच्छिक छुटसहित।" },
        { title: "तपाईंका ट्रेनर", text: "आफ्ना इन-हाउस ट्रेनर थप्न र एक-एक तालिमका लागि को उपलब्ध छन् चिन्ह लगाउन सक्नुहुन्छ।" },
        { title: "स्वतन्त्र ट्रेनर", text: "उनीहरूलाई तपाईंको जिममा सिकाउन दिने कि नदिने तय गर्न सक्नुहुन्छ; दिने भए, सुविधा शुल्क तोक्न सक्नुहुन्छ।" },
        { title: "ट्रेनरको प्रोफाइल र शुल्क", text: "इन-हाउस होस् वा स्वतन्त्र, हरेक ट्रेनरले Flat&Strong मा आफ्नो प्रोफाइल आफैं व्यवस्थापन गर्छन् र प्रति सत्र आफ्नो शुल्क आफैं तोक्छन्। ग्राहकले छान्नुअघि यी मूल्य देख्छन्।" },
        { title: "तपाईंको प्रोफाइल", text: "जहिले चाहे अपडेट गर्न सक्नुहुन्छ। सूची भरपर्दो राख्न, ग्राहकले देख्नुअघि नयाँ प्रोफाइल र परिवर्तन हामी जाँच्छौं।" },
      ],
    },
    why: {
      title: "किन Flat&Strong, र किन अहिले",
      body: [
        "हामीले गरेको बजार अनुसन्धानले काठमाडौं उपत्यकाको जिम बजारमा प्रतिस्पर्धा बढ्दै गएको देखाउँछ। नयाँ जिम खुलिरहेका छन्, सदस्यले सामेल हुनुअघि मूल्य र सुविधा तुलना गर्छन्, र विज्ञापन झन् महँगो हुँदैछ।",
        "अर्कातिर, धेरै जिममा ठाउँ वा उपकरणमा थप खर्च नगरी अरू सदस्य राख्ने क्षमता छ। र सबैभन्दा गाह्रो पहिलो भेट होइन, सदस्यलाई निरन्तर फर्काइरहनु हो।",
        "Flat&Strong ले सामेल हुन तयार मानिससम्म पुग्ने अर्को बाटो दिन्छ, र कोही सामेल भए मात्र तपाईं तिर्नुहुन्छ।",
      ],
      chartTitle: "१०० नयाँ सदस्य, १२ महिनापछि",
      chartNote: "योजना र नियमित सम्पर्क भएका सदस्य लामो समय टिक्छन्। उद्योग मापदण्डमा आधारित परिदृश्य; उदाहरण मात्र, पूर्वानुमान होइन।",
      closing: "सदस्य हामी ल्याउँछौं। टिक्ने कारण तपाईं दिनुहुन्छ।",
    },
    join: {
      title: "संस्थापक साझेदार बन्नुहोस्",
      body: "हामी काठमाडौं उपत्यकाभरबाट २० संस्थापक साझेदार जिम छनोट गर्दैछौं। संस्थापक साझेदारले सुरुदेखि नै प्लेटफर्मलाई आकार दिन मद्दत गर्छन् र यी पाउँछन्:",
      perks: [
        "जिम सूचीमा प्राथमिक स्थान",
        "प्रोफाइल तयारी हामीबाटै: फोटो, योजना र मूल्य",
        "पाइलट अवधिभर सुरुवाती सर्त स्थिर",
        "#FlatAndStrong संस्थापक जिमको रूपमा पहिचान",
      ],
      closing: "यो तपाईंको जिमका लागि उपयुक्त लाग्छ भने, एप देखाउन र तपाईंका प्रश्नको जवाफ दिन हामीलाई खुसी लाग्नेछ।",
      cta: "संस्थापक जिमका लागि आवेदन दिनुहोस्",
      contactName: "दिपेन्द्र न्यौपाने",
      contactRole: "Flat&Strong",
      sourcesTitle: "स्रोत",
      sources: [
        "Gymdesk, “Gym Owner Statistics 2026”, HFA २०२५ र IHRSA अनुसन्धान उद्धृत — टिकाउ परिदृश्यको आधार।",
        "रकमका उदाहरण यस प्रस्तावकै दरमा: सदस्यतामा १०%, पर्सनल ट्रेनिङ शुल्कमा १५%।",
      ],
    },
  },
};

export const GYM_COPY: Record<Lang, GymCopy> = { en, ne };
