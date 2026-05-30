/** Services page — treatments copy & structure */

export type ServiceTherapy = {
  title: string;
  description: string;
};

export type ServiceGroup = {
  title: string;
  therapies: ServiceTherapy[];
};

export type ServiceSection = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  groups: ServiceGroup[];
};

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: "skin",
    navLabel: "Skin",
    eyebrow: "Skin Rejuvenation",
    title: "Advanced skin enhancement & back refinement",
    description:
      "Dermatologist-led protocols for facial radiance, tone correction, occasion-ready conditioning, and targeted back skin clarity.",
    groups: [
      {
        title: "Advanced Skin Enhancement Protocols",
        therapies: [
          {
            title: "Tone Balance Therapy™",
            description:
              "A targeted skin correction protocol designed to improve uneven skin tone, restore radiance, and enhance overall skin uniformity.",
          },
          {
            title: "Radiance Boost Protocol™",
            description:
              "A glow-enhancing treatment that revitalizes tired-looking skin, improves brightness, and promotes a fresh, luminous appearance.",
          },
          {
            title: "Glass Skin Refinement™",
            description:
              "An advanced hydration-focused therapy that improves skin smoothness, enhances clarity, and creates a healthy, radiant glow.",
          },
          {
            title: "Bridal Skin Prep Program™",
            description:
              "A structured skin-conditioning program created to enhance glow, refine texture, and prepare the skin for important occasions.",
          },
          {
            title: "Groom Skin Reset™",
            description:
              "A customized men's skin therapy focused on oil control, skin refinement, hydration balance, and a healthy, refreshed appearance.",
          },
        ],
      },
      {
        title: "Back Skin Refinement Correction",
        therapies: [
          {
            title: "Derma Polish Renewal™",
            description:
              "A skin-refining protocol that improves back skin clarity, brightness, and texture while restoring a smoother appearance.",
          },
          {
            title: "Follicular Smoothening Therapy™",
            description:
              "A corrective treatment for rough, bumpy, or strawberry skin that helps improve texture and overall skin uniformity.",
          },
          {
            title: "Clarifying Back Acne Control™",
            description:
              "A targeted therapy designed to manage back acne, reduce congestion, control excess oil, and improve skin clarity.",
          },
        ],
      },
    ],
  },
  {
    id: "hair-scalp",
    navLabel: "Hair & Scalp",
    eyebrow: "Scalp Facial",
    title: "Scalp therapies for healthier roots & comfort",
    description:
      "Clinical scalp purification, oxygenation, nourishment, and growth-factor protocols designed to support follicular health and long-term scalp balance.",
    groups: [
      {
        title: "Scalp Therapies",
        therapies: [
          {
            title: "Trico Detox™",
            description:
              "Advanced scalp purification therapy designed to deeply cleanse follicles, regulate excess oil, remove buildup, and create a healthier scalp environment.",
          },
          {
            title: "Folly Revive™",
            description:
              "Oxygenating scalp therapy that helps rebalance the scalp, soothe irritation, reduce oiliness, and support long-term scalp comfort.",
          },
          {
            title: "Derma Root Infusion™",
            description:
              "A scalp nutrition therapy focused on improving follicular nourishment, strengthening weak roots, and enhancing the overall scalp ecosystem.",
          },
          {
            title: "GFC + Derma Root Protocol™",
            description:
              "Bio-stimulated scalp restoration therapy combining advanced infusion techniques and growth factor activation to support healthier, stronger hair growth.",
          },
          {
            title: "GFC Elite™",
            description:
              "Doctor-performed growth factor therapy designed to stimulate follicles, improve scalp health, and support visible hair density improvement.",
          },
        ],
      },
    ],
  },
  {
    id: "foot",
    navLabel: "Foot",
    eyebrow: "Heel & Nail Restoration",
    title: "Foot, heel & nail restoration",
    description:
      "Medical foot therapies focused on cracked heels, nail matrix care, and complete sole renewal for smoother, healthier feet.",
    groups: [
      {
        title: "Foot Heel & Nail Restoration",
        therapies: [
          {
            title: "Heel Regenesis Protocol™",
            description:
              "An intensive heel restoration treatment designed to soften thickened skin, repair cracks, and improve overall heel health.",
          },
          {
            title: "Nail Matrix Restore Therapy™",
            description:
              "A nail and cuticle care protocol focused on hygiene, nourishment, and maintaining healthy-looking nails.",
          },
          {
            title: "Sole Renewal Protocol™",
            description:
              "A complete foot maintenance therapy combining softening, exfoliation, hydration, and nail care for healthier, smoother feet.",
          },
        ],
      },
    ],
  },
  {
    id: "laser",
    navLabel: "Laser",
    eyebrow: "Laser Therapies",
    title: "Precision laser for skin & hair",
    description:
      "Comfortable, dermatologist-supervised laser treatments for hair reduction, pigmentation, and skin toning on premium platforms.",
    groups: [
      {
        title: "Laser Therapies",
        therapies: [
          {
            title: "Q Switch Laser",
            description:
              "Advanced Q-Switch toning for clearer, more even skin texture and refined pigmentation control.",
          },
          {
            title: "Pico Laser",
            description:
              "Pico technology for stubborn pigmentation, melasma support, and overall skin brightening with minimal downtime.",
          },
          {
            title: "Tattoo Lightening",
            description:
              "Targeted laser sessions to gradually lighten unwanted tattoo pigment with a structured treatment plan.",
          },
          {
            title: "Face & Upper Lip",
            description:
              "Precise facial laser hair reduction tailored for sensitive areas with comfort-focused settings.",
          },
          {
            title: "Underarms & Bikini",
            description:
              "Hygienic, efficient laser hair reduction for underarms and intimate zones with dermatologist oversight.",
          },
          {
            title: "Arms & Legs",
            description:
              "Full-area laser plans for smooth, long-lasting hair reduction on arms and legs.",
          },
          {
            title: "Full Body Plans",
            description:
              "Comprehensive full-body laser hair reduction packages designed for convenience and consistent results.",
          },
        ],
      },
    ],
  },
];

export const SERVICE_NAV_SCROLL = SERVICE_SECTIONS.map((s) => ({
  id: s.id,
  label: s.navLabel,
}));
