/** Revamp copy — single source for homepage & PMU page sections */

export const PMU_PAGE_URL = "https://mayonaesthetics.com/Permanent-Makeup.html";

export const PMU_MARKETING = {
  badge: "India's 1st Hyper Realistic PMU",
  seoLine: "Best PMU Services in India",
  shortDescription:
    "Home to India's 1st hyper realistic PMU — among the best PMU services in India, with Guinness World Record artistry and dermatologist-led care.",
} as const;

export const CLINIC_TAGLINE = "Premium Aesthetic • Skin • Hair • Laser  • PMU Clinic";

export const HERO = {
  eyebrow: CLINIC_TAGLINE,
  title: "Where Medical Aesthetics Meets Luxury Beauty",
  paragraphs: [
    "Welcome to Mayon Aesthetic Centre — India's 1st hyper realistic PMU destination and a premium clinic for advanced aesthetic treatments, global-standard PMU artistry, skin correction, scalp wellness, laser therapies, and dermatologist-led rejuvenation procedures.",
    "Recognised among the best PMU services in India, we combine clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual.",
  ],
  trustLines: [
    PMU_MARKETING.badge,
    "Dermatologist-Led Aesthetic Procedures",
    PMU_MARKETING.seoLine,
  ],
};

export const ABOUT = {
  title: "Advanced Aesthetic Care with Precision & Expertise",
  paragraphs: [
    "Mayon Aesthetic Centre is a luxury aesthetic and PMU clinic — home to India's 1st hyper realistic PMU and among the best PMU services in India — dedicated to enhancing confidence through advanced beauty, skin, scalp, and rejuvenation treatments.",
    "Our clinic is recognized for delivering sophisticated, customized aesthetic solutions using premium technologies, international techniques, and personalized treatment planning.",
    "From flawless PMU artistry and corrective skin therapies to dermatologist-led hair restoration and body contouring procedures, every treatment is designed to achieve elegant, natural-looking results while maintaining the highest standards of safety and care.",
  ],
  cardLine:
    "Our clinic combines clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual.",
  tags: [PMU_MARKETING.badge, "Dermatologist-Led Aesthetic Procedures", PMU_MARKETING.seoLine],
};

export const WHY_CHOOSE = [
  PMU_MARKETING.badge,
  "Global PMU Educator Expertise",
  "Dermatologist-Led PMU & GFC Procedures",
  "Advanced Skin & Hair Technologies",
  "Luxury Clinical Experience",
  "Personalized Treatment Planning",
  "Premium Safety & Hygiene Standards",
  "Natural, Refined Results",
  "Customized Corrective Protocols",
];

export const PMU_INTRO = {
  title: "Permanent Makeup (PMU)",
  subtitle: `${PMU_MARKETING.badge} · ${PMU_MARKETING.seoLine}`,
  paragraphs: [
    "Permanent Makeup (PMU) is an advanced cosmetic artistry procedure designed to enhance facial features using semi-permanent pigments for naturally refined and long-lasting results.",
    "At Mayon Aesthetic Centre — India's 1st hyper realistic PMU clinic and one of the best PMU services in India — all procedures are dermatologist-led and performed with advanced facial mapping, customized pigment selection, and precision artistry to create balanced, elegant enhancements suited to every client.",
  ],
};

/** Homepage treatments carousel — PMU card copy */
export const TREATMENT_PMU_OVERVIEW = {
  tag: "PMU",
  title: "Permanent Makeup",
  subtitle: `${PMU_MARKETING.badge} — naturally refined.`,
  description: `${PMU_MARKETING.shortDescription} Microblading, lip blush, eyeliner and paramedical pigmentation performed by a Guinness World Record PMU specialist with premium pigments and luxury healed results.`,
  bullets: ["Hyper realistic brows & ombré", "Lip blush & eyeliner PMU", "Paramedical camouflage"],
  image: "/images/treatments/pmu.png",
  exploreHref: PMU_PAGE_URL,
  category: "Permanent Makeup",
} as const;

/** Gallery sources for each PMU category block (brows / lips / eyeliner). */
export const PMU_MEDIA = {
  brows: {
    imageFolder: "PMU — Permanent Makeup",
    fallbackSrc: "/images/treatments/pmu.png",
    alt: "Brow PMU artistry at Mayon Aesthetic Centre",
  },
  lips: {
    imageFolder: "Pigmentation Treatment",
    fallbackSrc: "/images/pmu-editorial.jpg",
    alt: "Lip PMU and lip neutralisation at Mayon Aesthetic Centre",
  },
  eyeliner: {
    imageFolder: "PMU — Permanent Makeup",
    fallbackSrc: "/images/pmu-editorial.jpg",
    alt: "Eyeliner PMU at Mayon Aesthetic Centre",
  },
} as const;

export const PMU_BROWS = [
  {
    title: "Microblading",
    description:
      "A precise brow technique that creates realistic hair-like strokes for naturally fuller and beautifully shaped eyebrows.",
    idealFor: "Sparse brows • Uneven brows • Natural brow enhancement",
  },
  {
    title: "Ombré Brows",
    description:
      "A soft-shaded brow technique that creates a gradient makeup finish with elegant definition and long-lasting results.",
  },
  {
    title: "Powder Brows",
    description:
      "A soft powder-filled brow effect designed to create fuller-looking brows with a smooth and polished appearance.",
  },
  {
    title: "Combination Brows",
    description:
      "A blend of hair strokes and soft shading techniques for brows that appear both naturally textured and beautifully defined.",
  },
];

export const PMU_LIPS = [
  {
    title: "Dark Lip Neutralisation",
    description:
      "An advanced corrective PMU procedure designed to neutralize uneven or darker lip pigmentation and restore balanced lip tone.",
  },
  {
    title: "Lip Blush",
    description:
      "A semi-permanent lip tinting treatment that enhances lip color, shape, and definition with a soft youthful finish.",
  },
];

export const PMU_EYELINER = {
  title: "Eyeliner PMU",
  subtitle: "Defined Eyes with Long-Lasting Perfection",
  description:
    "Semi-permanent eyeliner enhances the lash line and eye contour for effortlessly defined eyes every day. Treatments are customized from soft natural lash enhancements to more defined eyeliner styles based on facial features and personal preference.",
  benefits: [
    "Smudge-free definition",
    "Enhances eye shape",
    "Long-lasting elegant finish",
    "Reduces daily makeup effort",
  ],
};

export const SMP = {
  title: "Scalp Micropigmentation (SMP)",
  subtitle: "Advanced Scalp Density Restoration",
  description:
    "Scalp Micropigmentation (SMP) is an advanced procedure that creates the appearance of fuller scalp density using specialized pigment implantation techniques. This treatment is ideal for individuals experiencing thinning hair, receding hairlines, bald patches, or visible scalp concerns.",
  benefits: [
    "Fuller scalp appearance",
    "Enhanced hairline definition",
    "Camouflages thinning areas",
    "Natural-looking density enhancement",
  ],
};

export const PARAMEDICAL_INTRO = {
  title: "Paramedical PMU",
  subtitle: "Advanced Corrective & Restorative Pigmentation Solutions",
  description:
    "Paramedical PMU is a specialized branch of permanent makeup focused on corrective and restorative pigmentation procedures designed to improve the appearance of skin irregularities and restore confidence through advanced camouflage techniques. At Mayon Aesthetic Centre, our paramedical procedures are performed with precision pigment matching, customized correction planning, and advanced restorative techniques to achieve natural and seamless-looking results.",
  whyChoose: [
    "Advanced Corrective Techniques",
    "Customized Pigment Matching",
    "Precision-Based Treatment Planning",
    "Natural & Refined Results",
    "Luxury Clinical Environment",
    "Expert-Led Restorative Procedures",
  ],
};

export type ParamedicalTreatment = {
  title: string;
  description: string;
  descriptionFollowUp?: string;
  /** Folder under public/images — must match exactly. */
  imageFolder: string;
  /** Used when the folder is missing or the images API returns empty. */
  fallbackSrc: string;
  tag: string;
  benefits?: string[];
};

export const PARAMEDICAL_TREATMENTS: ParamedicalTreatment[] = [
  {
    title: "Vitiligo Camouflage Correction",
    description:
      "An advanced corrective pigmentation procedure designed to help blend depigmented areas with the surrounding natural skin tone for a more balanced and refined appearance.",
    descriptionFollowUp:
      "Using customized pigment matching techniques, this treatment helps reduce the visibility of vitiligo patches while maintaining natural-looking skin harmony.",
    imageFolder: "Vitiligo Camouflage",
    fallbackSrc:
      "/images/Vitiligo Camouflage/V7AiPPjoRWeMo7U6QyLNx-klHSPwwAfPJXQBCv6Za9RFUM3DL-lBGwi-6G_oXV6eIAZCGPcNyXtBzXBe9gdkZlGD582rslsPPNiqSuQa23JOAs8V-cBDwNWfyS-eT94rDIKYb547EPIqKGynb9HGJqp2My1-w2kcf4uXXStF10aDMz8v_dlrZisdGq4XIwVB.jpg",
    tag: "Correction",
    benefits: [
      "Skin tone blending correction",
      "Customized pigment matching",
      "Natural-looking camouflage results",
      "Improves appearance of depigmented areas",
      "Confidence-enhancing corrective solution",
    ],
  },
  {
    title: "Scar Camouflage",
    description:
      "A corrective pigmentation treatment designed to reduce the visibility of scars by blending them with the surrounding skin tone using customized pigments.",
    imageFolder: "Scar Camouflage",
    fallbackSrc:
      "/images/Scar Camouflage/pM4YeRNtUGOZtF0T0Pbaxgj4VY_s194N8p1VA021iGey9X3bPiWVNJ98Eo02XapcoPo8qaeLVIa5U0kb-ZCXfxTwEkZWl1Eq8mLH4TCeDr2uFE5bjni1JZvle1FeK6vbWZtY7FHBv3K5P4ZUQ1ElHpmCymsgNBlAOneq1sTBiThaGAgOLxlmuTR5ZWAt9kF.jpg",
    tag: "Precision",
    benefits: [
      "Scar tone blending correction",
      "Customized pigment matching",
      "Natural-looking camouflage finish",
    ],
  },
  {
    title: "Stretch Mark Camouflage",
    description:
      "An advanced corrective procedure focused on minimizing the appearance of stretch marks through skin tone blending techniques.",
    imageFolder: "Stretch Mark Camouflage",
    fallbackSrc:
      "/images/Stretch Mark Camouflage/lirTPcm4ExJO1RwzGIpP1aZcPlOme9kJBj2H_dlBuceN69SPE9h-a4cb9Asd6PloRIxQkeX3mOzP2csQf6-qT9VXCGCWI1_AMGy7bvYcYLhujBK16gzt438pKfU6iBDIR5F60bIqTBh0vQ-CSPC1fiIyg1YAYP7lobDe_YABMd2QoUTedhMJz8bIfR1rzg.jpg",
    tag: "Refinement",
    benefits: [
      "Stretch mark tone refinement",
      "Skin tone blending techniques",
      "Subtle, natural-looking results",
    ],
  },
  {
    title: "Areola Restoration",
    description:
      "A restorative pigmentation procedure designed to recreate or enhance the natural appearance of the areola with customized color and symmetry correction.",
    imageFolder: "Areola Restoration",
    fallbackSrc:
      "/images/Areola Restoration/YVQyy1OnTpeci6bag7a6tezF1RMh21GUu8tVaAmAVi0WdQuMuUrPC5USbuCC0PTyiFgvmYn1bqNBJOr2tx2setKT3qZKZ2sg67GQWaUS3IWWPAQn9Tn4aoDxTfEiVVA3eXOFIUcrRJq8nKIlCu9S17v6a18f3ws9r9iKUKOwercx9J6_TdxhWVi6u9cWANUm.jpg",
    tag: "Artistry",
    benefits: [
      "Color & symmetry correction",
      "Customized restorative shading",
      "Natural areola appearance",
    ],
  },
  {
    title: "Burn Mark Camouflage",
    description:
      "A specialized corrective pigmentation treatment designed to improve the visual appearance of healed burn marks through advanced skin tone restoration techniques.",
    /** No public/images/Burn Mark Camouflage folder yet — uses post-surgical gallery. */
    imageFolder: "Post-Surgical Tattooing",
    fallbackSrc:
      "/images/Post-Surgical Tattooing/Miwv9DblcDDqcuU6o9rtCGT0MLBz3yndCX0KquBlsnCtBY9j2VLL88iiLD_mVDVV6bY16zFjvR9oO6_XioSsqU14rrBDxKXBMsFhs41WhoTutGj_ziuB9y5mhEmm_bp73BF4HuC_X3w2gFh_8Ki40JaJx7ZrS1nxilKwJ3UWwhH_dwDPnN2b03emm5P2BDjT.jpg",
    tag: "Restore",
    benefits: [
      "Healed burn mark camouflage",
      "Advanced tone restoration",
      "Precision pigment placement",
    ],
  },
];

export type SkinMainTreatment = {
  title: string;
  description: string;
  imageFolder: string;
  fallbackSrc: string;
  tag: string;
  highlights?: string[];
};

export const SKIN_MAIN: SkinMainTreatment[] = [
  {
    title: "Hydrafacial",
    description:
      "A luxury skin cleansing and hydration treatment that exfoliates, purifies, and deeply nourishes the skin for instant radiance.",
    imageFolder: "HydraFacial  Glow Treatments",
    fallbackSrc:
      "/images/HydraFacial  Glow Treatments/ESJkDK-g_9l4mnyr1Qqg1S2BePDrY_xwr9vLv3aJeaiV6fzDmYa7VHzBdVq_c1NIUQAjnEBsfcaBYA--jzAm1WnHK9iwL6NEvbDdevBhGYtrpM7lz567729pMZ1DCxiSAENdpsOpOQxe3T_IGUL-zW4nnM2b7ESI_WGBI2oOKmhUWYC4GB7DH1DQvwfG9v0N.jpg",
    tag: "Glow",
    highlights: ["Deep cleanse & hydration", "Instant luminosity", "Zero-downtime glow"],
  },
  {
    title: "Medi Facials",
    description:
      "Customized medical-grade facials designed to improve hydration, skin texture, glow, and overall skin health.",
    /** No public/images/Medi Facials folder — uses clinical peel gallery. */
    imageFolder: "Chemical Peels  Skin Refinement",
    fallbackSrc:
      "/images/Chemical Peels  Skin Refinement/F35cBLHroruXCJVxc1xYo6IJpb2i16U_FZ5RRsvHOZh2_bT0oFAiVWEtTgIY7I6hVjuAw_BHpElzOMxa7zy-ZQXxAOomAGdQP0b1ehCKiqp4w0DSeqjEVfHAb5KTi8criv56MhvCDCLSryjr4VeAlA4hMp-R9RscTKoUr0BJLDuL08G-G9P8tE.jpg",
    tag: "Clinical",
    highlights: ["Dermatologist-led protocols", "Targeted skin correction", "Customized for your skin type"],
  },
  {
    title: "Advanced Skin Enhancement Protocols",
    description:
      "Specialized skin rejuvenation programs focused on improving skin clarity, refinement, hydration, and youthful radiance.",
    imageFolder: "Skin Rejuvenation",
    fallbackSrc:
      "/images/Skin Rejuvenation/GyBL7J49yiiHihbGBcmgaLRNktrZ3V8BwEuNOs-cnJTKSd1PEt-6UkXO6MXQB2vjb4HzAhlvTlnDyQY2rIpi3tsCATxLCXDKVRvigjpSZ1SafsY2rKsMP96ZGRItGZCfW9BwAO5zK0M8X6fDo6JKzXQxggN5xxyBsZKDyvJmy3iwOFu-EhOuLSksMxU2Q-D2.jpg",
    tag: "Renew",
    highlights: ["Multi-step rejuvenation", "Texture & clarity focus", "Youthful radiance"],
  },
  {
    title: "Event-Based Skin Preparation",
    description:
      "Professional pre-event skin preparation treatments designed to achieve luminous, smooth, camera-ready skin.",
    imageFolder: "Dermaplaning  Editorial Polish",
    fallbackSrc:
      "/images/Dermaplaning  Editorial Polish/9mgLF3wEsaPNRY78FunIA6O2ACRF9UNgbJAU5YoCIuBt2cvZICSux_5ptThysXp-dtjFnkMDf11f7xCaHCCjic7eMS52betAHl4wycPr3opDyIEDObeQagzIGq-f9pj_ip0bsWhSUuRaDxBzn6Mdn50bMaJwoLrz56TncFx7bgd2q6i4Vg7VTZj.jpg",
    tag: "Event",
    highlights: ["Camera-ready finish", "Smooth, polished skin", "Pre-event glow prep"],
  },
  {
    title: "Condition-Based Skin Correction",
    description:
      "Customized treatment plans developed for acne, pigmentation, dullness, uneven texture, sensitive skin, and aging concerns.",
    imageFolder: "Pigmentation Treatment",
    fallbackSrc:
      "/images/Pigmentation Treatment/I31HEPuUY0euWuwv_hBCw6rzfguLEFqZwppjV-eJA8I04HZvilQHUyQYwJgW0PWcX1pCbpFiZLAbJWxif6q5FZeaztN9xye2lVFaa0vicoKqMpvsxAS4JRqsucd5HLPjpT6xzhEYYtHfZtvXWaZ1DkqOojGe3mT9tb9swx2g0bBdYS4fKKBVMeJRC7LA4a3.jpg",
    tag: "Correct",
    highlights: ["Acne & pigmentation plans", "Sensitive-skin safe", "Results-driven correction"],
  },
];

export const SKIN_BACK = [
  {
    title: "Derma Polish Renewal Protocol",
    description:
      "An advanced back polishing treatment that exfoliates rough skin texture and restores smoother, brighter skin.",
  },
  {
    title: "Follicular Smoothening Therapy",
    description:
      "A corrective body treatment focused on reducing follicular roughness, bumps, and uneven skin texture.",
  },
  {
    title: "Clarifying Back Acne Control Protocol",
    description:
      "An advanced corrective protocol designed to reduce back acne, congestion, inflammation, and post-acne marks.",
  },
];

export const SKIN_FOOT = [
  {
    title: "Heel Regenesis Protocol",
    description:
      "An intensive restorative therapy designed to repair cracked, rough, and dehydrated heels.",
  },
  {
    title: "Nail Matrix Restore Therapy",
    description:
      "A nail-focused restorative treatment that supports healthier nail appearance and strengthens damaged nail beds.",
  },
  {
    title: "Sole Renewal Protocol",
    description:
      "A deep exfoliating heel renewal treatment designed to soften hardened skin and revive tired feet.",
  },
];

export const SCALP_THERAPIES = [
  {
    title: "Trico Detox",
    description:
      "An advanced scalp purification ritual designed to deeply cleanse buildup, detoxify the scalp, and support healthier scalp balance.",
  },
  {
    title: "Folly Revive",
    description:
      "An oxygenating scalp therapy that improves scalp circulation and revitalizes weakened hair follicles.",
  },
  {
    title: "Derma Root Infusion",
    description:
      "An advanced scalp nutrition therapy designed to deliver intensive nourishment directly to the scalp and roots.",
  },
  {
    title: "GFC + Derma Root Protocol",
    description:
      "A dermatologist-led bio-stimulated hair regrowth procedure designed for active hair fall and thinning hair using advanced growth factor technology combined with scalp infusion therapy.",
    idealFor: "Active hair fall • Early-stage thinning • Weak hair follicles",
  },
  {
    title: "GFC Elite",
    description:
      "A dermatologist-led pure growth factor regeneration treatment designed to support healthier hair growth and scalp rejuvenation for thinning hair concerns.",
  },
];

export const LASER_TREATMENTS = [
  {
    title: "Q Switch Laser",
    description:
      "A powerful laser treatment designed for pigmentation correction, tanning reduction, acne marks, and skin brightening.",
    imageFolder: "Pigmentation Treatment",
    tag: "Brighten",
  },
  {
    title: "Pico Laser",
    description:
      "An advanced ultra-fast laser technology used for pigmentation correction, acne scar refinement, skin rejuvenation, and advanced skin renewal.",
    imageFolder: "Skin Rejuvenation",
    tag: "Renew",
  },
  {
    title: "Laser Hair Removal",
    description:
      "Advanced laser hair reduction treatments designed for long-term smooth skin with precision and comfort. Treatment areas: Face • Arms • Legs • Bikini • Full Body",
    imageFolder: "Laser Hair Removal",
    tag: "Smooth",
  },
];

export const FAQS = [
  {
    q: "Why is Mayon known for hyper realistic PMU in India?",
    a: "Mayon Aesthetic Centre is recognised for India's 1st hyper realistic PMU — offering among the best PMU services in India with Guinness World Record artistry, dermatologist-led protocols, and naturally refined healed results.",
  },
  {
    q: "Is PMU permanent?",
    a: "PMU is semi-permanent and gradually fades over time depending on skin type, lifestyle, and aftercare.",
  },
  {
    q: "Are PMU procedures dermatologist-led?",
    a: "Yes, PMU procedures at Mayon Aesthetic Centre are performed under professional expertise with precision-based planning and customization.",
  },
  {
    q: "Is GFC suitable for hair fall?",
    a: "GFC treatments are designed for active hair fall and early thinning concerns to support healthier scalp and hair growth.",
  },
  {
    q: "Do laser treatments require downtime?",
    a: "Most laser procedures involve minimal downtime depending on the treatment protocol and skin condition.",
  },
];

export const FINAL_CTA = {
  title: "Experience Refined Aesthetic Excellence",
  description:
    "Discover advanced aesthetic treatments designed with luxury, precision, and medical expertise at Mayon Aesthetic Centre.",
  cta: "Book Your Personalized Consultation Today",
};

export const CREDIBILITY_STATS = [
  { value: "25,000+", label: "Happy Clients" },
  { value: "Dermatologist-Led", label: "Clinical Care" },
  { value: "Global PMU", label: "Educator Expertise" },
];

export const HERO_STATS = [
  { value: "12+", label: "Years Expertise" },
  { value: "10K+", label: "Refined Results" },
  { value: "100%", label: "Dermatologist Led" },
];

/** Inside Mayon carousel — Cloudinary video URLs */
export type InsideMayonVideoConfig = {
  label: string;
  src: string;
};

export const INSIDE_MAYON_VIDEOS: InsideMayonVideoConfig[] = [
  {
    label: "Clinic Reel 1",
    src: "https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054625/Clinic_Reel_1_bak70s.mp4",
  },
  {
    label: "Clinic Reel 2",
    src: "https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054681/Clinic_Reel_2_pvh6s3.mp4",
  },
  {
    label: "Clinic Reel 3",
    src: "https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054660/Clinic_Reel_3_n599ku.mp4",
  },
  {
    label: "Model 3",
    src: "https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054665/model_3_tqo9ha.mp4",
  },
  {
    label: "Model 4",
    src: "https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054674/model_4_znzurt.mp4",
  },
];
