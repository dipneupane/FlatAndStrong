import type { Lang } from "../content";

export type PartnerType = "trainer" | "gym";

type Field = { label: string; placeholder?: string };

type ApplyCopy = {
  back: string;
  badge: string;
  title: Record<PartnerType, string>;
  sub: Record<PartnerType, string>;
  switchTo: Record<PartnerType, string>;
  requirements: { title: string; items: Record<PartnerType, string[]> };
  noTrainersHint: string;
  required: string;
  fields: {
    fullName: Field;
    contactPerson: Field;
    gymName: Field;
    email: Field;
    phone: Field;
    residesAt: Field;
    gymLocation: Field;
    ptCertification: Field;
    certificationInstitute: Field;
    yearsOfExperience: Field;
    inHouseTrainerCount: Field;
    trainingModes: Field;
    message: Field;
  };
  modes: { online: string; home: string; gym: string };
  submit: string;
  sending: string;
  privacy: string;
  errors: { generic: string; network: string; tooMany: string };
  success: { title: string; text: Record<PartnerType, string>; back: string };
};

export const APPLY: Record<Lang, ApplyCopy> = {
  en: {
    back: "Back to briefing",
    badge: "Founding partner request",
    title: { trainer: "Become a founding trainer", gym: "Become a founding gym" },
    sub: {
      trainer: "Share a few basics. We'll review your request and Flat&Strong will contact you in person.",
      gym: "Share a few basics about your gym. Flat&Strong will contact you in person.",
    },
    switchTo: { trainer: "Applying as a gym instead?", gym: "Applying as an independent trainer instead?" },
    requirements: {
      title: "Before you apply",
      items: {
        trainer: [
          "You must hold a valid personal trainer (PT) certification.",
          "During verification, we'll ask you to upload your certificate from your profile page.",
        ],
        gym: [
          "Your gym must have a proper training facility and equipment.",
          "As part of verification, our team will visit your gym to see the facility and equipment, meet you, and take photos for your profile.",
          "Don't have in-house trainers? You can still join. If you allow it, vetted independent trainers can train clients at your gym.",
        ],
      },
    },
    noTrainersHint: "None yet? Leave it blank — that's fine.",
    required: "Required",
    fields: {
      fullName: { label: "Full name", placeholder: "e.g. Sita Sharma" },
      contactPerson: { label: "Contact person", placeholder: "Owner or manager name" },
      gymName: { label: "Gym name", placeholder: "e.g. Valley Strength Club" },
      email: { label: "Email address", placeholder: "you@example.com" },
      phone: { label: "Phone number", placeholder: "98XXXXXXXX" },
      residesAt: { label: "Where do you live?", placeholder: "e.g. Baneshwor, Kathmandu" },
      gymLocation: { label: "Gym location", placeholder: "e.g. Jawalakhel, Lalitpur" },
      ptCertification: { label: "PT certification", placeholder: "e.g. ACE CPT, NASM CPT, ISSA" },
      certificationInstitute: { label: "Where did you get it?", placeholder: "Institute or academy, city" },
      yearsOfExperience: { label: "Years of experience", placeholder: "e.g. 3" },
      inHouseTrainerCount: { label: "Number of in-house trainers", placeholder: "e.g. 4" },
      trainingModes: { label: "Which training can you offer?" },
      message: { label: "Anything else? (optional)", placeholder: "Speciality, availability, questions…" },
    },
    modes: { online: "Online", home: "Home training", gym: "At partner gyms" },
    submit: "Send request",
    sending: "Sending…",
    privacy: "We only use these details to contact you about the founding partner programme.",
    errors: {
      generic: "Please check the form and try again.",
      network: "We couldn't send your request. Please check your connection and try again.",
      tooMany: "Too many requests. Please wait a few minutes and try again.",
    },
    success: {
      title: "Request sent. Thank you!",
      text: {
        trainer: "Flat&Strong will contact you in person to talk about joining as a founding trainer.",
        gym: "Flat&Strong will contact you in person to talk about joining as a founding gym.",
      },
      back: "Back to briefing",
    },
  },
  ne: {
    back: "ब्रिफिङमा फर्कनुहोस्",
    badge: "संस्थापक साझेदार अनुरोध",
    title: { trainer: "संस्थापक ट्रेनर बन्नुहोस्", gym: "संस्थापक जिम बन्नुहोस्" },
    sub: {
      trainer: "केही आधारभूत विवरण दिनुहोस्। हामी अनुरोध हेर्नेछौं र Flat&Strong ले तपाईंलाई प्रत्यक्ष सम्पर्क गर्नेछ।",
      gym: "जिमबारे केही आधारभूत विवरण दिनुहोस्। Flat&Strong ले तपाईंलाई प्रत्यक्ष सम्पर्क गर्नेछ।",
    },
    switchTo: { trainer: "जिमको रूपमा आवेदन दिँदै हुनुहुन्छ?", gym: "स्वतन्त्र ट्रेनरको रूपमा आवेदन दिँदै हुनुहुन्छ?" },
    requirements: {
      title: "आवेदन दिनुअघि",
      items: {
        trainer: [
          "तपाईंसँग मान्य पर्सनल ट्रेनर (PT) प्रमाणपत्र हुनुपर्छ।",
          "प्रमाणीकरणका क्रममा हामी तपाईंलाई प्रोफाइल पेजबाट प्रमाणपत्र अपलोड गर्न भन्नेछौं।",
        ],
        gym: [
          "तपाईंको जिममा उचित ट्रेनिङ सुविधा र उपकरण हुनुपर्छ।",
          "प्रमाणीकरणका क्रममा हाम्रो टिम तपाईंको जिममा आएर सुविधा र उपकरण हेर्नेछ, तपाईंसँग भेट्नेछ, र प्रोफाइलका लागि फोटो खिच्नेछ।",
          "आफ्नै ट्रेनर छैनन्? तैपनि सामेल हुन सक्नुहुन्छ। तपाईंले अनुमति दिए, जाँचिएका स्वतन्त्र ट्रेनरले तपाईंकै जिममा ग्राहकलाई सिकाउन सक्छन्।",
        ],
      },
    },
    noTrainersHint: "अहिलेसम्म छैनन्? खाली छाड्नुहोस् — कुनै समस्या छैन।",
    required: "अनिवार्य",
    fields: {
      fullName: { label: "पूरा नाम", placeholder: "जस्तै: सीता शर्मा" },
      contactPerson: { label: "सम्पर्क व्यक्ति", placeholder: "सञ्चालक वा व्यवस्थापकको नाम" },
      gymName: { label: "जिमको नाम", placeholder: "जस्तै: भ्याली स्ट्रेन्थ क्लब" },
      email: { label: "इमेल ठेगाना", placeholder: "you@example.com" },
      phone: { label: "फोन नम्बर", placeholder: "98XXXXXXXX" },
      residesAt: { label: "तपाईं कहाँ बस्नुहुन्छ?", placeholder: "जस्तै: बानेश्वर, काठमाडौं" },
      gymLocation: { label: "जिमको ठेगाना", placeholder: "जस्तै: जावलाखेल, ललितपुर" },
      ptCertification: { label: "PT प्रमाणपत्र", placeholder: "जस्तै: ACE CPT, NASM CPT, ISSA" },
      certificationInstitute: { label: "कहाँबाट लिनुभयो?", placeholder: "संस्था वा एकेडेमी, सहर" },
      yearsOfExperience: { label: "अनुभव (वर्ष)", placeholder: "जस्तै: ३" },
      inHouseTrainerCount: { label: "जिमका आफ्नै ट्रेनर संख्या", placeholder: "जस्तै: ४" },
      trainingModes: { label: "कुन ट्रेनिङ दिन सक्नुहुन्छ?" },
      message: { label: "अरू केही? (ऐच्छिक)", placeholder: "विशेषज्ञता, उपलब्ध समय, प्रश्न…" },
    },
    modes: { online: "अनलाइन", home: "घरमै ट्रेनिङ", gym: "साझेदार जिममा" },
    submit: "अनुरोध पठाउनुहोस्",
    sending: "पठाउँदै…",
    privacy: "यी विवरण संस्थापक साझेदार कार्यक्रमबारे सम्पर्क गर्न मात्र प्रयोग हुन्छन्।",
    errors: {
      generic: "कृपया फारम जाँचेर फेरि प्रयास गर्नुहोस्।",
      network: "अनुरोध पठाउन सकिएन। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्।",
      tooMany: "धेरै अनुरोध भयो। केही मिनेटपछि फेरि प्रयास गर्नुहोस्।",
    },
    success: {
      title: "अनुरोध पठाइयो। धन्यवाद!",
      text: {
        trainer: "संस्थापक ट्रेनरको रूपमा जोडिनेबारे कुरा गर्न Flat&Strong ले तपाईंलाई प्रत्यक्ष सम्पर्क गर्नेछ।",
        gym: "संस्थापक जिमको रूपमा जोडिनेबारे कुरा गर्न Flat&Strong ले तपाईंलाई प्रत्यक्ष सम्पर्क गर्नेछ।",
      },
      back: "ब्रिफिङमा फर्कनुहोस्",
    },
  },
};
