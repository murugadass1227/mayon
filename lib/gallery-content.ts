export type GalleryCategory = {
  id: string;
  label: string;
  imageFolder: string;
  fallbackSrc: string;
};

export const GALLERY = {
  title: "Real results, refined artistry.",
  description:
    "Browse treatment outcomes across PMU, skin rejuvenation, paramedical correction, and laser therapies — captured at Mayon Aesthetic Centre.",
} as const;

/** Folders under public/images — names must match exactly. */
export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: "pmu",
    label: "Permanent Makeup",
    imageFolder: "PMU - Permanent Makeup",
    fallbackSrc: "/images/image.png",
  },
  {
    id: "pigmentation",
    label: "Pigmentation",
    imageFolder: "Pigmentation Treatment",
    fallbackSrc: "/images/Pigmentation Treatment/I31HEPuUY0euWuwv_hBCw6rzfguLEFqZwppjV-eJA8I04HZvilQHUyQYwJgW0PWcX1pCbpFiZLAbJWxif6q5FZeaztN9xye2lVFaa0vicoKqMpvsxAS4JRqsucd5HLPjpT6xzhEYYtHfZtvXWaZ1DkqOojGe3mT9tb9swx2g0bBdYS4fKKBVMeJRC7LA4a3.jpg",
  },
  {
    id: "skin",
    label: "Skin Rejuvenation",
    imageFolder: "Skin Rejuvenation",
    fallbackSrc: "/images/Skin rejuvenation (2).jpeg",
  },
  {
    id: "hydrafacial",
    label: "HydraFacial & Glow",
    imageFolder: "HydraFacial  Glow Treatments",
    fallbackSrc:
      "/images/HydraFacial  Glow Treatments/ESJkDK-g_9l4mnyr1Qqg1S2BePDrY_xwr9vLv3aJeaiV6fzDmYa7VHzBdVq_c1NIUQAjnEBsfcaBYA--jzAm1WnHK9iwL6NEvbDdevBhGYtrpM7lz567729pMZ1DCxiSAENdpsOpOQxe3T_IGUL-zW4nnM2b7ESI_WGBI2oOKmhUWYC4GB7DH1DQvwfG9v0N.jpg",
  },
  {
    id: "peels",
    label: "Chemical Peels",
    imageFolder: "Chemical Peels  Skin Refinement",
    fallbackSrc:
      "/images/Chemical Peels  Skin Refinement/F35cBLHroruXCJVxc1xYo6IJpb2i16U_FZ5RRsvHOZh2_bT0oFAiVWEtTgIY7I6hVjuAw_BHpElzOMxa7zy-ZQXxAOomAGdQP0b1ehCKiqp4w0DSeqjEVfHAb5KTi8criv56MhvCDCLSryjr4VeAlA4hMp-R9RscTKoUr0BJLDuL08G-G9P8tE.jpg",
  },
  {
    id: "dermaplaning",
    label: "Dermaplaning",
    imageFolder: "Dermaplaning  Editorial Polish",
    fallbackSrc:
      "/images/Dermaplaning  Editorial Polish/9mgLF3wEsaPNRY78FunIA6O2ACRF9UNgbJAU5YoCIuBt2cvZICSux_5ptThysXp-dtjFnkMDf11f7xCaHCCjic7eMS52betAHl4wycPr3opDyIEDObeQagzIGq-f9pj_ip0bsWhSUuRaDxBzn6Mdn50bMaJwoLrz56TncFx7bgd2q6i4Vg7VTZj.jpg",
  },
  {
    id: "laser",
    label: "Laser Hair Removal",
    imageFolder: "Laser Hair Removal",
    fallbackSrc:
      "/images/Laser Hair Removal/lBHMOEH27X1O8dFKMopPh9fOh4Xnsp-GE3OhUeVX152BbNdxAp5Zi-5xR56EILEY54uKAUFA2X_R9mftFU1nyHYQaXHHNHEyHMLEz8C0j2neKVF-p15A4uQ3xRXLolqO3FAXgnb5VIrZ62SbGhQ1c2ua80XGwHJbq82Ejyae1Kb1RdvfH8LIl7NdIZ1SLorV.jpg",
  },
  {
    id: "vitiligo",
    label: "Vitiligo Camouflage",
    imageFolder: "Vitiligo Camouflage",
    fallbackSrc: "/images/Vitiligo.jpeg",
  },
  {
    id: "scar",
    label: "Scar Camouflage",
    imageFolder: "Scar Camouflage",
    fallbackSrc: "/images/Scar camouflage.jpeg",
  },
  {
    id: "stretch",
    label: "Stretch Marks",
    imageFolder: "Stretch Mark Camouflage",
    fallbackSrc:
      "/images/Stretch Mark Camouflage/lirTPcm4ExJO1RwzGIpP1aZcPlOme9kJBj2H_dlBuceN69SPE9h-a4cb9Asd6PloRIxQkeX3mOzP2csQf6-qT9VXCGCWI1_AMGy7bvYcYLhujBK16gzt438pKfU6iBDIR5F60bIqTBh0vQ-CSPC1fiIyg1YAYP7lobDe_YABMd2QoUTedhMJz8bIfR1rzg.jpg",
  },
  {
    id: "areola",
    label: "Areola Restoration",
    imageFolder: "Areola Restoration",
    fallbackSrc:
      "/images/Areola Restoration/YVQyy1OnTpeci6bag7a6tezF1RMh21GUu8tVaAmAVi0WdQuMuUrPC5USbuCC0PTyiFgvmYn1bqNBJOr2tx2setKT3qZKZ2sg67GQWaUS3IWWPAQn9Tn4aoDxTfEiVVA3eXOFIUcrRJq8nKIlCu9S17v6a18f3ws9r9iKUKOwercx9J6_TdxhWVi6u9cWANUm.jpg",
  },
  {
    id: "post-surgical",
    label: "Post-Surgical",
    imageFolder: "Post-Surgical Tattooing",
    fallbackSrc:
      "/images/Post-Surgical Tattooing/Miwv9DblcDDqcuU6o9rtCGT0MLBz3yndCX0KquBlsnCtBY9j2VLL88iiLD_mVDVV6bY16zFjvR9oO6_XioSsqU14rrBDxKXBMsFhs41WhoTutGj_ziuB9y5mhEmm_bp73BF4HuC_X3w2gFh_8Ki40JaJx7ZrS1nxilKwJ3UWwhH_dwDPnN2b03emm5P2BDjT.jpg",
  },
];
