/** Services page — treatments copy & structure */

export type ServiceTherapy = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  benefits?: string[];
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
    title: "Advanced skin enhancement & facial radiance",
    description:
      "Dermatologist-led protocols for tone correction, hydration, occasion-ready conditioning, and refined facial luminosity.",
    groups: [
      {
        title: "Advanced Skin Enhancement Protocols",
        therapies: [
          {
            title: "Tone Balance Therapy™",
            description:
              "A targeted skin correction protocol designed to improve uneven skin tone, restore radiance, and enhance overall skin uniformity.",
            image: "/images/Tone balance protocol.jpeg",
            imageAlt: "Tone balance skin therapy at Mayon Aesthetic Centre",
          },
          {
            title: "Radiance Boost Protocol™",
            description:
              "A glow-enhancing treatment that revitalizes tired-looking skin, improves brightness, and promotes a fresh, luminous appearance.",
            image: "/images/Radiance boost protocol.jpeg",
            imageAlt: "Radiance boost facial treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Glass Skin Refinement™",
            description:
              "An advanced hydration-focused therapy that improves skin smoothness, enhances clarity, and creates a healthy, radiant glow.",
            image: "/images/Glass skin refinement protocol.jpeg",
            imageAlt: "Glass skin refinement treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Bridal Skin Prep Program™",
            description:
              "A structured skin-conditioning program created to enhance glow, refine texture, and prepare the skin for important occasions.",
            image: "/images/Wedding skin prep program.jpeg",
            imageAlt: "Bridal skin preparation program at Mayon Aesthetic Centre",
          },
          {
            title: "Groom Skin Reset™",
            description:
              "A customized men's skin therapy focused on oil control, skin refinement, hydration balance, and a healthy, refreshed appearance.",
            image: "/images/Groom Skin Reset.jpg",
            imageAlt: "Groom skin reset treatment at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "hair",
    navLabel: "Hair",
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
            image: "/images/Trico detox.jpeg",
            imageAlt: "Trico detox scalp purification at Mayon Aesthetic Centre",
          },
          {
            title: "Folly Revive™",
            description:
              "Oxygenating scalp therapy that helps rebalance the scalp, soothe irritation, reduce oiliness, and support long-term scalp comfort.",
            image: "/images/Folly revive.jpeg",
            imageAlt: "Folly revive oxygenating scalp therapy at Mayon Aesthetic Centre",
          },
          {
            title: "Derma Root Infusion™",
            description:
              "A scalp nutrition therapy focused on improving follicular nourishment, strengthening weak roots, and enhancing the overall scalp ecosystem.",
            image: "/images/Derma root infusion.jpeg",
            imageAlt: "Derma root infusion scalp therapy at Mayon Aesthetic Centre",
          },
          {
            title: "GFC + Derma Root Protocol™",
            description:
              "Bio-stimulated scalp restoration therapy combining advanced infusion techniques and growth factor activation to support healthier, stronger hair growth.",
            image: "/images/GFC + Derma Root Protocol.jpg",
            imageAlt: "GFC and derma root scalp protocol at Mayon Aesthetic Centre",
          },
          {
            title: "GFC Elite™",
            description:
              "Doctor-performed growth factor therapy designed to stimulate follicles, improve scalp health, and support visible hair density improvement.",
            image: "/images/GFC Elite.jpeg",
            imageAlt: "GFC elite growth factor scalp therapy at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "anti-aging",
    navLabel: "Anti Aging",
    eyebrow: "Anti-Ageing & Renewal",
    title: "Youth-restoring skin programmes",
    description:
      "Clinically elevated protocols for fine lines, pigmentation, laxity, and dullness — designed for progressive, natural-looking rejuvenation.",
    groups: [
      {
        title: "Advanced Anti-Ageing Protocols",
        therapies: [
          {
            title: "Advanced Skin Enhancement™",
            description:
              "Specialized rejuvenation programmes focused on improving skin clarity, refinement, hydration, and youthful radiance using evidence-based modalities.",
            image:
              "/images/Skin Rejuvenation/O6_Nj1ylCnUJZ1emqqEivp6J4AB68MqhY8r5ED3gavB6jt2V3jNvlDmdcZw1Fxbhb8WDAF47BluRedMaO8AXsK2o1ER_Yy7HXPnZ_54tvmq7QEGITZdvETLSXR5k1_kIWqMC8lflOBADckxUBcB1u5tE7GRd6ii9liQtGkdQJORvmQro8qkLNa6lvQWgiM_G.jpg",
            imageAlt: "Advanced skin enhancement at Mayon Aesthetic Centre",
          },
          {
            title: "Tone Balance Therapy™",
            description:
              "A targeted correction protocol designed to improve uneven skin tone, sun damage, and age-related pigmentation for a more uniform complexion.",
            image: "/images/Tone balance protocol.jpeg",
            imageAlt: "Tone balance anti-ageing therapy at Mayon Aesthetic Centre",
          },
          {
            title: "Glass Skin Refinement™",
            description:
              "An advanced hydration-focused therapy that improves skin smoothness, enhances clarity, and restores a healthy, youthful glow.",
            image: "/images/Glass skin refinement protocol.jpeg",
            imageAlt: "Glass skin refinement treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Condition-Based Skin Correction™",
            description:
              "Customized treatment plans for premature ageing, fine lines, uneven texture, and persistent dullness unresponsive to basic care.",
            image:
              "/images/Pigmentation Treatment/I31HEPuUY0euWuwv_hBCw6rzfguLEFqZwppjV-eJA8I04HZvilQHUyQYwJgW0PWcX1pCbpFiZLAbJWxif6q5FZeaztN9xye2lVFaa0vicoKqMpvsxAS4JRqsucd5HLPjpT6xzhEYYtHfZtvXWaZ1DkqOojGe3mT9tb9swx2g0bBdYS4fKKBVMeJRC7LA4a3.jpg",
            imageAlt: "Condition-based skin correction at Mayon Aesthetic Centre",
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
            image: "/images/Q Switch Laser.jpg",
            imageAlt: "Q switch laser skin treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Pico Laser",
            description:
              "Pico technology for stubborn pigmentation, melasma support, and overall skin brightening with minimal downtime.",
            image: "/images/Pico Laser.jpg",
            imageAlt: "Pico laser pigmentation treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Tattoo Removal",
            description:
              "Targeted laser sessions to gradually lighten unwanted tattoo pigment with a structured treatment plan.",
            image: "/images/Tattoo Lightening.jpg",
            imageAlt: "Laser tattoo lightening at Mayon Aesthetic Centre",
          },
          {
            title: "Face & Upper Lip",
            description:
              "Precise facial laser hair reduction tailored for sensitive areas with comfort-focused settings.",
            image: "/images/Face & Upper Lip.jpg",
            imageAlt: "Face and upper lip laser hair removal at Mayon Aesthetic Centre",
          },
          {
            title: "Underarms & Bikini",
            description:
              "Hygienic, efficient laser hair reduction for underarms and intimate zones with dermatologist oversight.",
            image: "/images/Arms & Legs.jpg",
            imageAlt: "Underarm and bikini laser hair removal at Mayon Aesthetic Centre",
          },
          {
            title: "Arms & Legs",
            description:
              "Full-area laser plans for smooth, long-lasting hair reduction on arms and legs.",
            image: "/images/legs and arms laser.jpeg",
            imageAlt: "Arms and legs laser hair removal at Mayon Aesthetic Centre",
          },
          {
            title: "Full Body Plans",
            description:
              "Comprehensive full-body laser hair reduction packages designed for convenience and consistent results.",
            image: "/images/Full Body Plans.jpg",
            imageAlt: "Full body laser hair removal at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "body",
    navLabel: "Body",
    eyebrow: "Body Skin Refinement",
    title: "Back & body skin correction",
    description:
      "Targeted clinical protocols for back acne, rough texture, and follicular concerns — restoring smoother, clearer skin beyond the face.",
    groups: [
      {
        title: "Back Skin Refinement Correction",
        therapies: [
          {
            title: "Derma Polish Renewal™",
            description:
              "A skin-refining protocol that improves back skin clarity, brightness, and texture while restoring a smoother appearance.",
            image: "/images/Derma polish renewal protocol.jpeg",
            imageAlt: "Derma polish back skin renewal at Mayon Aesthetic Centre",
          },
          {
            title: "Follicular Smoothening Therapy™",
            description:
              "A corrective treatment for rough, bumpy, or strawberry skin that helps improve texture and overall skin uniformity on the body.",
            image: "/images/Follicular Smoothening therapy.jpeg",
            imageAlt: "Follicular smoothening skin therapy at Mayon Aesthetic Centre",
          },
          {
            title: "Clarifying Back Acne Control™",
            description:
              "A targeted therapy designed to manage back acne, reduce congestion, control excess oil, and improve skin clarity.",
            image: "/images/Clarifying back acne control protocol.jpeg",
            imageAlt: "Clarifying back acne control treatment at Mayon Aesthetic Centre",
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
            image: "/images/feet care.png",
            imageAlt: "Heel regenesis foot restoration at Mayon Aesthetic Centre",
          },
          {
            title: "Nail Matrix Restore Therapy™",
            description:
              "A nail and cuticle care protocol focused on hygiene, nourishment, and maintaining healthy-looking nails.",
            image: "/images/Nail Matrix restore therapy.jpeg",
            imageAlt: "Nail matrix restore foot therapy at Mayon Aesthetic Centre",
          },
          {
            title: "Sole Renewal Protocol™",
            description:
              "A complete foot maintenance therapy combining softening, exfoliation, hydration, and nail care for healthier, smoother feet.",
            image: "/images/Sole renewal protocol.jpeg",
            imageAlt: "Sole renewal foot care protocol at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "pmu",
    navLabel: "PMU",
    eyebrow: "Permanent Makeup",
    title: "Hyper realistic PMU artistry",
    description:
      "India's 1st hyper realistic PMU — brows, lips, eyeliner, and scalp micropigmentation performed with Guinness World Record artistry and dermatologist-led care.",
    groups: [
      {
        title: "Signature PMU Treatments",
        therapies: [
          {
            title: "Mayon Feather Brows™",
            description:
              "Our signature trademarked technique — hand-crafted hair strokes that mimic the exact texture and direction of your real brows for undetectably natural results.",
            image: "/images/Combination Brows.jpg",
            imageAlt: "Mayon Feather Brows permanent makeup at Mayon Aesthetic Centre",
          },
          {
            title: "Ombré Brows",
            description:
              "A soft, powdered brow finish that transitions from light to deep — ideal for oily skin types and long-lasting, low-maintenance definition.",
            image: "/images/Ombré brows.jpeg",
            imageAlt: "Ombré brow permanent makeup at Mayon Aesthetic Centre",
          },
          {
            title: "Lip Blush",
            description:
              "Enhances your natural lip shape with a wash of soft, custom colour — adding subtle definition, symmetry, and the illusion of fuller lips.",
            image: "/images/Lip blush.jpeg",
            imageAlt: "Lip blush permanent makeup at Mayon Aesthetic Centre",
          },
          {
            title: "Eyeliner PMU",
            description:
              "Defines your eyes with precision pigment that never smudges — from subtle lash enhancement to a more defined liner look.",
            image: "/images/Eyeliner.jpg",
            imageAlt: "Permanent eyeliner PMU at Mayon Aesthetic Centre",
          },
          {
            title: "Scalp Micropigmentation",
            description:
              "A non-surgical solution that replicates the natural appearance of hair follicles — creating the look of a fuller, denser head of hair.",
            image: "/images/SCALP pingmentation.jpeg",
            imageAlt: "Scalp micropigmentation at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "vitiligo-camouflage",
    navLabel: "Vitiligo Camouflage",
    eyebrow: "Paramedical Pigmentation",
    title: "Corrective camouflage & restoration",
    description:
      "Advanced paramedical PMU procedures that blend depigmented areas, scars, and skin irregularities with customized pigment matching for natural harmony.",
    groups: [
      {
        title: "Camouflage & Restoration",
        therapies: [
          {
            title: "Vitiligo Camouflage Correction™",
            description:
              "An advanced corrective pigmentation procedure designed to blend depigmented areas with surrounding natural skin tone using customized pigment matching.",
            image: "/images/Vitiligo.jpeg",
            imageAlt: "Vitiligo camouflage correction at Mayon Aesthetic Centre",
            benefits: [
              "Skin tone blending correction",
              "Customized pigment matching",
              "Natural-looking camouflage results",
            ],
          },
          {
            title: "Scar Camouflage™",
            description:
              "A corrective pigmentation treatment designed to reduce the visibility of scars by blending them with the surrounding skin tone.",
            image: "/images/Scar camouflage.jpeg",
            imageAlt: "Scar camouflage PMU at Mayon Aesthetic Centre",
          },
          {
            title: "Stretch Mark Camouflage™",
            description:
              "An advanced corrective procedure focused on minimizing the appearance of stretch marks through skin tone blending techniques.",
            image:
              "/images/Stretch Mark Camouflage/lirTPcm4ExJO1RwzGIpP1aZcPlOme9kJBj2H_dlBuceN69SPE9h-a4cb9Asd6PloRIxQkeX3mOzP2csQf6-qT9VXCGCWI1_AMGy7bvYcYLhujBK16gzt438pKfU6iBDIR5F60bIqTBh0vQ-CSPC1fiIyg1YAYP7lobDe_YABMd2QoUTedhMJz8bIfR1rzg.jpg",
            imageAlt: "Stretch mark camouflage at Mayon Aesthetic Centre",
          },
          {
            title: "Areola Restoration™",
            description:
              "A restorative pigmentation procedure designed to recreate or enhance the natural appearance of the areola with customized colour and symmetry correction.",
            image:
              "/images/Areola Restoration/YVQyy1OnTpeci6bag7a6tezF1RMh21GUu8tVaAmAVi0WdQuMuUrPC5USbuCC0PTyiFgvmYn1bqNBJOr2tx2setKT3qZKZ2sg67GQWaUS3IWWPAQn9Tn4aoDxTfEiVVA3eXOFIUcrRJq8nKIlCu9S17v6a18f3ws9r9iKUKOwercx9J6_TdxhWVi6u9cWANUm.jpg",
            imageAlt: "Areola restoration PMU at Mayon Aesthetic Centre",
          },
        ],
      },
    ],
  },
  {
    id: "wellness",
    navLabel: "Wellness",
    eyebrow: "Holistic Skin Wellness",
    title: "Hydration, glow & wellbeing",
    description:
      "Medical-grade facials, deep hydration, and holistic skin wellness protocols — supporting your complexion from lifestyle, stress, and nourishment angles.",
    groups: [
      {
        title: "Wellness & Glow Protocols",
        therapies: [
          {
            title: "Hydrafacial™",
            description:
              "A patented vortex technology treatment that simultaneously cleanses, exfoliates, extracts, and infuses serums — delivering instant radiance with zero downtime.",
            image:
              "/images/HydraFacial  Glow Treatments/ESJkDK-g_9l4mnyr1Qqg1S2BePDrY_xwr9vLv3aJeaiV6fzDmYa7VHzBdVq_c1NIUQAjnEBsfcaBYA--jzAm1WnHK9iwL6NEvbDdevBhGYtrpM7lz567729pMZ1DCxiSAENdpsOpOQxe3T_IGUL-zW4nnM2b7ESI_WGBI2oOKmhUWYC4GB7DH1DQvwfG9v0N.jpg",
            imageAlt: "Hydrafacial wellness treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Medi Facial™",
            description:
              "Medical-grade facials using AHAs, BHAs, peptides, and growth factors — supervised protocols that address specific skin concerns at a deeper cellular level.",
            image:
              "/images/Chemical Peels  Skin Refinement/F35cBLHroruXCJVxc1xYo6IJpb2i16U_FZ5RRsvHOZh2_bT0oFAiVWEtTgIY7I6hVjuAw_BHpElzOMxa7zy-ZQXxAOomAGdQP0b1ehCKiqp4w0DSeqjEVfHAb5KTi8criv56MhvCDCLSryjr4VeAlA4hMp-R9RscTKoUr0BJLDuL08G-G9P8tE.jpg",
            imageAlt: "Medi facial clinical treatment at Mayon Aesthetic Centre",
          },
          {
            title: "Bridal Skin Prep Program™",
            description:
              "A structured skin-conditioning programme created to enhance glow, refine texture, and prepare the skin for important occasions.",
            image: "/images/Wedding skin prep program.jpeg",
            imageAlt: "Bridal skin prep wellness programme at Mayon Aesthetic Centre",
          },
          {
            title: "Radiance Boost Protocol™",
            description:
              "A glow-enhancing treatment that revitalizes tired-looking skin, improves brightness, and promotes a fresh, luminous appearance.",
            image: "/images/Radiance boost protocol.jpeg",
            imageAlt: "Radiance boost wellness protocol at Mayon Aesthetic Centre",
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
