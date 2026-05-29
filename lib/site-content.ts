/** Revamp copy — single source for homepage & PMU page sections */

export const CLINIC_TAGLINE = "Premium Aesthetic • PMU • Skin • Hair • Laser Clinic";

export const HERO = {
  eyebrow: CLINIC_TAGLINE,
  title: "Where Medical Aesthetics Meets Luxury Beauty",
  paragraphs: [
    "Welcome to Mayon Aesthetic Centre — a premium destination for advanced aesthetic treatments, global-standard PMU artistry, skin correction, scalp wellness, laser therapies, and doctor-led rejuvenation procedures.",
    "Our clinic combines clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual.",
  ],
  trustLines: [
    "Doctor-Led Aesthetic Procedures",
    "Global PMU Expertise",
    "Advanced Skin & Hair Solutions",
  ],
};

export const ABOUT = {
  title: "Advanced Aesthetic Care with Precision & Expertise",
  paragraphs: [
    "Mayon Aesthetic Centre is a luxury aesthetic and PMU clinic dedicated to enhancing confidence through advanced beauty, skin, scalp, and rejuvenation treatments.",
    "Our clinic is recognized for delivering sophisticated, customized aesthetic solutions using premium technologies, international techniques, and personalized treatment planning.",
    "From flawless PMU artistry and corrective skin therapies to doctor-led hair restoration and body contouring procedures, every treatment is designed to achieve elegant, natural-looking results while maintaining the highest standards of safety and care.",
  ],
  cardLine:
    "Our clinic combines clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual.",
  tags: ["Doctor-Led Aesthetic Procedures", "Global PMU Expertise", "Advanced Skin & Hair Solutions"],
};

export const WHY_CHOOSE = [
  "Global PMU Educator Expertise",
  "Doctor-Led PMU, GFC & Aqualyx Procedures",
  "Advanced Skin & Hair Technologies",
  "Luxury Clinical Experience",
  "Personalized Treatment Planning",
  "Premium Safety & Hygiene Standards",
  "Natural, Refined Results",
  "Customized Corrective Protocols",
];

export const PMU_INTRO = {
  title: "Permanent Makeup (PMU)",
  subtitle: "Luxury Semi-Permanent Beauty Enhancements",
  paragraphs: [
    "Permanent Makeup (PMU) is an advanced cosmetic artistry procedure designed to enhance facial features using semi-permanent pigments for naturally refined and long-lasting results.",
    "At Mayon Aesthetic Centre, all PMU procedures are doctor-led and performed with advanced facial mapping, customized pigment selection, and precision artistry to create balanced, elegant enhancements suited to every client.",
  ],
};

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
  imageFolder: string;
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
    tag: "Precision",
  },
  {
    title: "Stretch Mark Camouflage",
    description:
      "An advanced corrective procedure focused on minimizing the appearance of stretch marks through skin tone blending techniques.",
    imageFolder: "Stretch Mark Camouflage",
    tag: "Refinement",
  },
  {
    title: "Areola Restoration",
    description:
      "A restorative pigmentation procedure designed to recreate or enhance the natural appearance of the areola with customized color and symmetry correction.",
    imageFolder: "Areola Restoration",
    tag: "Artistry",
  },
  {
    title: "Burn Mark Camouflage",
    description:
      "A specialized corrective pigmentation treatment designed to improve the visual appearance of healed burn marks through advanced skin tone restoration techniques.",
    imageFolder: "Burn Mark Camouflage",
    tag: "Restore",
  },
];

export const SKIN_MAIN = [
  {
    title: "Hydrafacial",
    description:
      "A luxury skin cleansing and hydration treatment that exfoliates, purifies, and deeply nourishes the skin for instant radiance.",
    imageFolder: "HydraFacial  Glow Treatments",
    tag: "Glow",
  },
  {
    title: "Medi Facials",
    description:
      "Customized medical-grade facials designed to improve hydration, skin texture, glow, and overall skin health.",
    imageFolder: "Medi Facials",
    tag: "Clinical",
  },
  {
    title: "Advanced Skin Enhancement Protocols",
    description:
      "Specialized skin rejuvenation programs focused on improving skin clarity, refinement, hydration, and youthful radiance.",
    imageFolder: "Skin Rejuvenation",
    tag: "Renew",
  },
  {
    title: "Event-Based Skin Preparation",
    description:
      "Professional pre-event skin preparation treatments designed to achieve luminous, smooth, camera-ready skin.",
    imageFolder: "Skin Rejuvenation",
    tag: "Event",
  },
  {
    title: "Condition-Based Skin Correction",
    description:
      "Customized treatment plans developed for acne, pigmentation, dullness, uneven texture, sensitive skin, and aging concerns.",
    imageFolder: "Pigmentation Treatment",
    tag: "Correct",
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
      "A doctor-led bio-stimulated hair regrowth procedure designed for active hair fall and thinning hair using advanced growth factor technology combined with scalp infusion therapy.",
    idealFor: "Active hair fall • Early-stage thinning • Weak hair follicles",
  },
  {
    title: "GFC Elite",
    description:
      "A doctor-led pure growth factor regeneration treatment designed to support healthier hair growth and scalp rejuvenation for thinning hair concerns.",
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

export const AQUALYX = {
  title: "Aqualyx Fat Dissolving Injections",
  subtitle: "Doctor-Led Non-Surgical Body Contouring",
  description:
    "Aqualyx is an advanced doctor-led fat dissolving procedure designed to target stubborn localized fat deposits and contour specific body areas without surgery. This treatment helps sculpt and refine areas resistant to workouts and diet.",
  areas: ["Double Chin", "Arms", "Abdomen", "Waistline", "Thighs"],
  benefits: [
    "Non-surgical contouring",
    "Targets stubborn fat pockets",
    "Refines body shape",
    "Long-lasting sculpting results",
  ],
};

export const FAQS = [
  {
    q: "Is PMU permanent?",
    a: "PMU is semi-permanent and gradually fades over time depending on skin type, lifestyle, and aftercare.",
  },
  {
    q: "Are PMU procedures doctor-led?",
    a: "Yes, PMU procedures at Mayon Aesthetic Centre are performed under professional expertise with precision-based planning and customization.",
  },
  {
    q: "Is GFC suitable for hair fall?",
    a: "GFC treatments are designed for active hair fall and early thinning concerns to support healthier scalp and hair growth.",
  },
  {
    q: "Is Aqualyx a surgical treatment?",
    a: "No, Aqualyx is a non-surgical fat dissolving procedure designed for targeted body contouring.",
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
  { value: "Doctor-Led", label: "Clinical Care" },
  { value: "Global PMU", label: "Educator Expertise" },
];

export const HERO_STATS = [
  { value: "12+", label: "Years Expertise" },
  { value: "10K+", label: "Refined Results" },
  { value: "100%", label: "Doctor-Led" },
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
