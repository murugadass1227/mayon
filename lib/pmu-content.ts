import { PMU_MARKETING } from "./site-content";

export type PmuTreatment = {
  title: string;
  description: string;
  featured?: boolean;
  tag?: string;
  image?: string;
  imageAlt?: string;
};

export type PmuAftercareBlock = {
  title: string;
  description: string;
};

export const PMU_PAGE_HERO = {
  label: "Permanent Makeup",
  title: "Hyper Realistic PMU Artistry",
  subtitle: `${PMU_MARKETING.badge} · ${PMU_MARKETING.seoLine}`,
  description:
    "Permanent Makeup (PMU) is an advanced cosmetic artistry procedure designed to enhance facial features using semi-permanent pigments for naturally refined and long-lasting results — performed with advanced facial mapping, customized pigment selection, and precision artistry at Mayon Aesthetic Centre.",
};

export const PMU_COSMETIC_TREATMENTS: PmuTreatment[] = [
  {
    title: "Mayon Feather Brows™",
    description:
      "Our signature trademarked technique, Mayon Feather Brows™, redefines natural brow artistry. Each hair stroke is hand-crafted to mimic the exact texture and direction of your real brows. Designed for those who want effortlessly flawless brows that look undetectably real. Trust the specialists — this is our most refined and exclusive offering.",
    featured: true,
    tag: "Signature",
    image: "/images/Combination Brows.jpg",
    imageAlt: "Mayon Feather Brows permanent makeup at Mayon Aesthetic Centre",
  },
  {
    title: "Ombré Brows",
    description:
      "Ombré brows deliver a soft, powdered finish that transitions from light to deep for a perfectly dimensional look. Ideal for oily or combination skin types where hair strokes may not hold as well. Wake up every morning with brows that look freshly filled in — no pencil needed. A long-lasting, low-maintenance solution for bold yet beautiful brows.",
    tag: "Brows",
    image: "/images/Ombré Brows.jpg",
    imageAlt: "Ombré brow permanent makeup at Mayon Aesthetic Centre",
  },
  {
    title: "Combination Brows",
    description:
      "Combination brows blend the best of both worlds — delicate hair strokes at the front with a soft powder finish throughout. This technique creates incredible depth, definition, and a naturally full appearance. Perfect for anyone wanting structured yet realistic-looking brows that suit every occasion. The ultimate brow style for those who can't choose between natural and glamorous.",
    tag: "Brows",
    image: "/images/pmu-editorial.jpg",
    imageAlt: "Combination brow permanent makeup at Mayon Aesthetic Centre",
  },
  {
    title: "Lip Blush",
    description:
      "Lip blush enhances your natural lip shape with a wash of soft, custom colour that flatters your skin tone. This technique adds subtle definition, symmetry, and the illusion of fuller lips. Say goodbye to constant lip liner touch-ups and hello to effortlessly pretty lips around the clock. A gentle, semi-permanent treatment that enhances — never overpowers — your natural beauty.",
    tag: "Lips",
    image: "/images/Lip Blush.jpg",
    imageAlt: "Lip blush permanent makeup at Mayon Aesthetic Centre",
  },
  {
    title: "Dark Lip Neutralization",
    description:
      "Designed specifically for deeper or uneven lip tones, dark lip neutralization corrects and balances your natural lip colour. Using carefully selected corrective pigments, we create a smooth, even base that allows your true lip colour to shine. This transformative treatment gives you the confidence to wear any lip shade with ease. Finally, a solution that celebrates and enhances every skin tone beautifully.",
    tag: "Lips",
    image: "/images/Dark Lip Neutralization.jpg",
    imageAlt: "Dark lip neutralization PMU at Mayon Aesthetic Centre",
  },
  {
    title: "Eyeliner",
    description:
      "Our PMU eyeliner treatment defines your eyes with precision and long-lasting colour that never smudges or fades. Choose from a subtle lash enhancement to a more defined liner look — completely tailored to your eye shape. Wake up looking polished and put-together without reaching for a single makeup brush. A game-changing treatment for anyone who loves defined eyes every single day.",
    tag: "Eyes",
    image: "/images/Eyeliner.jpg",
    imageAlt: "Permanent eyeliner PMU at Mayon Aesthetic Centre",
  },
  {
    title: "Scalp Micropigmentation",
    description:
      "Scalp micropigmentation is a non-surgical solution that replicates the natural appearance of hair follicles on the scalp. Whether you're experiencing thinning hair or full hair loss, SMP creates the look of a fuller, denser head of hair. Our precise pigment application is customised to match your natural hair colour and skin tone seamlessly. Regain your confidence with a treatment that delivers natural, lasting results.",
    tag: "Scalp",
    image: "/images/SCALP pingmentation.jpeg",
    imageAlt: "Scalp micropigmentation before and after at Mayon Aesthetic Centre",
  },
];

export const PMU_AFTERCARE: PmuAftercareBlock[] = [
  {
    title: "Aftercare Instructions",
    description:
      "Keep the treated area completely dry for the first 7–10 days — this is the most important step for beautiful results. Avoid sweating, swimming, saunas, and steam rooms during the healing period as moisture affects pigment retention. Do not pick, scratch, or peel any flaking skin — let it shed naturally to avoid patchy or uneven results. Stay away from skincare actives such as retinol, AHAs, and exfoliants near the treated area until fully healed.",
  },
  {
    title: "What to Expect During Healing",
    description:
      "Some swelling, redness, and tenderness in the first 24–48 hours is completely normal and will settle quickly. The colour will appear very bold and intense immediately after — don't panic, it will soften and fade by up to 40% during healing. Light flaking and peeling between days 5–10 is part of the natural process — trust it and leave it alone. Full healing and true colour results are visible at around 4–6 weeks, which is when your touch-up is scheduled.",
  },
  {
    title: "How Long Does It Last",
    description:
      "A perfecting touch-up at 6–8 weeks after your first appointment is essential and included in your treatment plan. Most PMU treatments last beautifully for 1–3 years depending on your skin type, lifestyle, and aftercare. Oily skin, sun exposure, and use of actives can cause faster fading — mineral SPF is your pigment's best friend. Annual or bi-annual maintenance sessions will keep your results looking fresh, defined, and flawless year after year.",
  },
];

export const PMU_PAGE_NAV = [
  { id: "pmu-treatments", label: "Treatments" },
  { id: "pmu-aftercare", label: "Aftercare" },
  { id: "pmu-paramedical", label: "Paramedical" },
] as const;
