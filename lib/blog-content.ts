export type BlogCategory =
  | "Skin Rejuvenation"
  | "PMU"
  | "Hair & Scalp"
  | "Laser"
  | "Wellness"
  | "Advanced Skin";

export type BlogBlock =
  | { type: "paragraph"; content: string }
  | { type: "heading"; content: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  metaDescription: string;
  image: string;
  readTime: string;
  blocks: BlogBlock[];
};

export const BLOG_INDEX = {
  title: "Guidance that feels calm and clinical.",
  description:
    "Expert reads on skin rejuvenation, PMU, hair & scalp, laser, and wellness — written to help you choose the right treatment with confidence.",
  eyebrow: "Content Library",
} as const;

export const BLOG_CATEGORIES: Array<BlogCategory | "All"> = [
  "All",
  "Skin Rejuvenation",
  "PMU",
  "Hair & Scalp",
  "Laser",
  "Wellness",
  "Advanced Skin",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hydrafacial-skin-hydration",
    title: "Why Hydrafacial Is the Gold Standard in Skin Hydration Treatments",
    category: "Skin Rejuvenation",
    excerpt:
      "Discover how Hydrafacial's vortex technology delivers deep cleansing, extraction, and serum infusion in one painless session — with zero downtime.",
    metaDescription:
      "Discover the benefits of Hydrafacial at Mayon Aesthetic Centre — a painless, dermatologist-led deep cleansing facial for radiant, hydrated skin.",
    image:
      "/images/HydraFacial  Glow Treatments/ESJkDK-g_9l4mnyr1Qqg1S2BePDrY_xwr9vLv3aJeaiV6fzDmYa7VHzBdVq_c1NIUQAjnEBsfcaBYA--jzAm1WnHK9iwL6NEvbDdevBhGYtrpM7lz567729pMZ1DCxiSAENdpsOpOQxe3T_IGUL-zW4nnM2b7ESI_WGBI2oOKmhUWYC4GB7DH1DQvwfG9v0N.jpg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "When it comes to achieving visibly radiant, deeply hydrated skin in a single session, few treatments have earned as much trust as the Hydrafacial. At our aesthetic centre, this procedure consistently ranks among the most requested — and for good reason.",
      },
      { type: "heading", content: "What Makes Hydrafacial Different?" },
      {
        type: "paragraph",
        content:
          "Unlike traditional facials, a Hydrafacial uses a patented vortex technology to simultaneously cleanse, exfoliate, extract impurities, and infuse the skin with targeted serums — all in one continuous, painless motion. There's no downtime, no redness, and no recovery period. You walk in with dull skin and walk out glowing.",
      },
      { type: "heading", content: "Who Is It Best Suited For?" },
      {
        type: "list",
        items: [
          "Individuals with dry or dehydrated skin",
          "Those dealing with clogged pores or congested skin",
          "Anyone preparing for a big event or occasion",
          "People looking for a maintenance treatment to complement their skincare routine",
        ],
      },
      { type: "heading", content: "What to Expect During Your Visit" },
      {
        type: "paragraph",
        content:
          "The entire session typically takes 45–60 minutes. Your skin is first gently cleansed, followed by light exfoliation to remove dead skin cells. The extraction phase uses suction to draw out blackheads and impurities without the discomfort of manual extraction. Finally, skin-nourishing serums — customised to your skin type — are infused deeply into the skin.",
      },
      {
        type: "paragraph",
        content:
          "Results are immediate and cumulative. Most clients notice a visible difference after just one session, with optimal results achieved through regular monthly treatments.",
      },
      { type: "heading", content: "Ready to Experience the Difference?" },
      {
        type: "paragraph",
        content:
          "Our dermatologist-led team at Mayon Aesthetic Centre will assess your skin and customise your Hydrafacial protocol for maximum results. Book your first session at mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "medi-facials-vs-regular-facials",
    title: "Medi Facials vs. Regular Facials: What's the Real Difference?",
    category: "Skin Rejuvenation",
    excerpt:
      "Unsure whether to book a Medi Facial or a regular spa facial? Learn how clinical-grade ingredients and supervised protocols deliver measurable skin results.",
    metaDescription:
      "Unsure whether to book a Medi Facial or a regular facial? Mayon Aesthetic Centre explains the key differences and helps you choose the right treatment for your skin.",
    image:
      "/images/Chemical Peels  Skin Refinement/F35cBLHroruXCJVxc1xYo6IJpb2i16U_FZ5RRsvHOZh2_bT0oFAiVWEtTgIY7I6hVjuAw_BHpElzOMxa7zy-ZQXxAOomAGdQP0b1ehCKiqp4w0DSeqjEVfHAb5KTi8criv56MhvCDCLSryjr4VeAlA4hMp-R9RscTKoUr0BJLDuL08G-G9P8tE.jpg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          'With so many facial options available today, it can be difficult to know what you\'re actually booking. One of the most common questions we receive at our aesthetic centre is: "What exactly is a Medi Facial, and is it better than a regular spa facial?"',
      },
      {
        type: "paragraph",
        content:
          "The short answer? They serve very different purposes — and knowing the difference can significantly improve your skincare outcomes.",
      },
      { type: "heading", content: "Regular Facials: Relaxation First" },
      {
        type: "paragraph",
        content:
          "Traditional spa facials are primarily designed for relaxation and surface-level skin improvement. They often include steam, manual extraction, and basic moisturising. While enjoyable and beneficial for general skin maintenance, they rarely penetrate beyond the epidermis.",
      },
      { type: "heading", content: "Medi Facials: Clinical Results, Medical-Grade Ingredients" },
      {
        type: "paragraph",
        content:
          "Medi Facials, on the other hand, are administered or supervised by trained professionals in a clinical setting. They use medical-grade active ingredients — such as AHAs, BHAs, peptides, and growth factors — that work at a deeper cellular level to address specific skin concerns.",
      },
      {
        type: "list",
        items: [
          "Targeted treatment for acne, pigmentation, fine lines, and sensitivity",
          "Formulations adjusted to your precise skin condition",
          "Supervised protocols that evolve with your skin's response",
          "Results that are measurable and progressive",
        ],
      },
      { type: "heading", content: "Which One Do You Need?" },
      {
        type: "paragraph",
        content:
          "If you're looking for a relaxing treat with a temporary glow, a regular facial serves well. But if you're dealing with persistent skin concerns — uneven tone, acne scars, enlarged pores, or premature ageing — a Medi Facial is the clinically appropriate choice.",
      },
      { type: "heading", content: "Personalised Skin Consultation Awaits" },
      {
        type: "paragraph",
        content:
          "At Mayon Aesthetic Centre, every Medi Facial begins with a thorough skin assessment to ensure your treatment is perfectly tailored. Visit mayonaesthetics.com to schedule yours.",
      },
    ],
  },
  {
    slug: "bridal-skin-prep-aesthetic-treatments",
    title: "How to Get Bridal-Ready Skin: Your Pre-Wedding Aesthetic Checklist",
    category: "Skin Rejuvenation",
    excerpt:
      "A month-by-month bridal skin prep guide — from corrective treatments to the final hydrating facial for a flawless, camera-ready complexion.",
    metaDescription:
      "Planning your wedding? Mayon Aesthetic Centre's pre-wedding skin prep guide covers everything from corrective treatments to the final hydrating facial for flawless bridal skin.",
    image: "/images/Wedding skin prep program.jpeg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "Your wedding day deserves skin that looks and feels its absolute best — not just with makeup on, but underneath it. At Mayon Aesthetic Centre, we work with brides months in advance to build a personalised treatment timeline that leads to a genuinely radiant complexion on the big day.",
      },
      { type: "heading", content: "Start 3–6 Months Before the Wedding" },
      {
        type: "paragraph",
        content:
          "This is the ideal window to begin any corrective skin treatments. If you have concerns like pigmentation, acne scarring, or uneven texture, early intervention allows treatments like Advanced Skin Enhancement and Condition-Based Correction protocols to work gradually and effectively — without rushing results.",
      },
      { type: "heading", content: "4–8 Weeks Before: Refinement Phase" },
      {
        type: "list",
        items: [
          "Derma Polish Renewal – Smoothens skin texture for a flawless base under makeup",
          "Follicular Smoothening – Minimises the appearance of open pores",
          "Medi Facial – Targets remaining concerns and boosts overall luminosity",
        ],
      },
      { type: "heading", content: "1 Week Before: The Final Glow" },
      {
        type: "paragraph",
        content:
          "The week before your wedding is the time for a Hydrafacial or Event-Based Prep facial — a deeply hydrating, zero-downtime treatment that leaves skin visibly dewy and camera-ready. Avoid any new or aggressive treatments at this stage.",
      },
      { type: "heading", content: "A Note on Permanent Makeup" },
      {
        type: "paragraph",
        content:
          "Many brides also choose to enhance their look with Permanent Makeup (PMU) — including defined brows, subtle eyeliner, or lip blush — at least 4 weeks before the wedding to allow for proper healing and a natural, polished result.",
      },
      { type: "heading", content: "Book Your Bridal Consultation" },
      {
        type: "paragraph",
        content:
          "Our specialists at Mayon Aesthetic Centre will create a bespoke pre-wedding treatment plan just for you. Start your journey at mayonaesthetics.com — the earlier you begin, the better your results.",
      },
    ],
  },
  {
    slug: "permanent-makeup-first-timer-guide",
    title: "Permanent Makeup 101: What Every First-Timer Should Know",
    category: "PMU",
    excerpt:
      "From brows and lips to healing timelines — a complete guide to PMU treatments, what to expect, and how to prepare for lasting, beautiful results.",
    metaDescription:
      "Considering permanent makeup? Mayon Aesthetic Centre's complete PMU guide covers brow, eye, and lip treatments, what to expect, and how to prepare for lasting, beautiful results.",
    image: "/images/image.png",
    readTime: "6 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "Permanent Makeup — also known as PMU or cosmetic tattooing — has transformed the way people approach their daily beauty routines. Whether it's waking up with defined brows, subtle eyeliner, or a hint of lip colour, PMU offers a long-lasting solution to effortless beauty. But before you commit, there's a lot worth understanding. Here's what every first-timer should know.",
      },
      { type: "heading", content: "What Is PMU and How Does It Work?" },
      {
        type: "paragraph",
        content:
          "PMU uses a fine needle to implant pigment into the upper layers of the skin — similar to tattooing, but far more superficial. This creates semi-permanent results that typically last 1–3 years, depending on skin type, lifestyle, and aftercare.",
      },
      { type: "heading", content: "Most Popular PMU Treatments" },
      {
        type: "list",
        items: [
          "Brows – Microblading, powder brows, ombre brows, or a combination technique",
          "Eyes – Lash enhancement or defined liner",
          "Lips – Lip blush or full lip colour for natural, defined lips",
        ],
      },
      { type: "heading", content: "What to Expect During and After" },
      {
        type: "paragraph",
        content:
          "A numbing cream is applied prior to treatment to ensure maximum comfort. The procedure itself takes 1.5–2.5 hours. Immediately after, the colour may appear more intense — this softens significantly as the skin heals over 7–14 days. A touch-up session is usually recommended 4–6 weeks later to perfect the result.",
      },
      { type: "heading", content: "Is PMU Right for You?" },
      {
        type: "paragraph",
        content:
          "PMU is ideal for those with sparse brows, sensitive eyes, active lifestyles, or anyone who simply wants to reduce time spent on daily makeup application. A thorough consultation is always the first step.",
      },
      { type: "heading", content: "Discover Your Perfect Look" },
      {
        type: "paragraph",
        content:
          "At Mayon Aesthetic Centre, our certified PMU artists take a personalised approach — shaping, colouring, and perfecting every treatment to complement your unique features. Learn more at mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "hair-scalp-health-foundation",
    title: "Why Scalp Health Is the Foundation of Healthy Hair",
    category: "Hair & Scalp",
    excerpt:
      "Understand how scalp conditions affect hair growth — and the clinical treatments that restore follicle health from the root up.",
    metaDescription:
      "Healthy hair starts with a healthy scalp. Mayon Aesthetic Centre explains common scalp concerns and our dermatologist-supervised Hair & Scalp treatment protocols.",
    image: "/images/Derma Root Infusion.jpg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "Beautiful hair doesn't begin at the ends — it begins at the scalp. The same principle that governs healthy skin applies to hair follicles. At Mayon Aesthetic Centre, our Hair & Scalp treatments are designed to address the root cause of hair concerns — quite literally.",
      },
      { type: "heading", content: "Common Scalp Issues That Affect Hair" },
      {
        type: "list",
        items: [
          "Excess sebum production leading to clogged follicles",
          "Scalp inflammation or sensitivity",
          "Poor circulation reducing nutrient delivery to follicles",
          "Dandruff or fungal conditions weakening the hair shaft",
        ],
      },
      { type: "heading", content: "Clinical Scalp Treatments That Work" },
      {
        type: "paragraph",
        content:
          "Our scalp protocols combine professional analysis with targeted treatments — from deep cleansing to follicle-stimulating therapies. Each plan is designed based on your individual scalp condition, hair type, and goals.",
      },
      {
        type: "paragraph",
        content:
          "For clients experiencing thinning or hair loss, early intervention is key. Our dermatologist-supervised programmes address the underlying imbalance before it progresses.",
      },
      { type: "heading", content: "Follicular Smoothening for the Body" },
      {
        type: "paragraph",
        content:
          "Beyond the scalp, follicular concerns can affect skin on the arms, legs, and back. Our Follicular Smoothening treatment addresses keratosis pilaris and rough, bumpy skin texture — leaving skin noticeably softer and refined.",
      },
      { type: "heading", content: "Start With a Scalp Analysis" },
      {
        type: "paragraph",
        content:
          "Our Hair & Scalp specialists at Mayon Aesthetic Centre use professional assessment tools to understand your scalp's unique needs — and build a treatment plan that delivers measurable improvement. Book your consultation at mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "back-acne-treatment-bacne-solutions",
    title: "Back Acne: Causes, Treatments, and How to Finally Get Clear Skin",
    category: "Skin Rejuvenation",
    excerpt:
      "Bacne is more common than you think. Learn what causes back acne and how our dermatologist-supervised clinical protocol delivers clear, smooth skin.",
    metaDescription:
      "Struggling with back acne? Mayon Aesthetic Centre's Back Acne Control Protocol is a clinical, dermatologist-supervised treatment that delivers clear, smooth skin.",
    image: "/images/Clarifying back acne control protocol.jpeg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          'Back acne — often called "bacne" — is far more common than many people realise, yet it rarely gets the same attention as facial acne. It can cause discomfort, affect confidence, and be notoriously difficult to treat with over-the-counter products alone. The good news? With the right clinical approach, clear, smooth skin on your back is entirely achievable.',
      },
      { type: "heading", content: "Why Does Back Acne Occur?" },
      {
        type: "paragraph",
        content:
          "The back has a high density of sebaceous (oil) glands, making it prone to the same type of congestion that causes facial acne. Contributing factors include:",
      },
      {
        type: "list",
        items: [
          "Hormonal fluctuations",
          "Sweat and friction from clothing or gym equipment",
          "Inadequate cleansing of the back area",
          "Certain dietary patterns or stress levels",
        ],
      },
      { type: "heading", content: "Our Back Acne Control Protocol" },
      {
        type: "paragraph",
        content:
          "Our clinical Back Acne Control Protocol is a multi-step programme that targets active breakouts, reduces inflammation, prevents scarring, and addresses underlying causes. Using medical-grade ingredients and professional-grade equipment, treatment goes far beyond what any body wash or home remedy can achieve.",
      },
      {
        type: "paragraph",
        content:
          "Sessions are typically spaced 2–4 weeks apart, with most clients seeing significant improvement within 3–4 treatments.",
      },
      { type: "heading", content: "Preventing Future Breakouts" },
      {
        type: "paragraph",
        content:
          "Beyond treatment, our team provides personalised lifestyle and skincare guidance to help maintain your results long-term — including recommendations on cleansing, fabrics, and post-gym routines.",
      },
      { type: "heading", content: "Clear Back, Clear Confidence" },
      {
        type: "paragraph",
        content:
          "Mayon Aesthetic Centre's Back Acne Control Protocol is dermatologist-supervised and results-driven. Take the first step — visit mayonaesthetics.com to book a consultation.",
      },
    ],
  },
  {
    slug: "heel-sole-foot-skin-treatment",
    title: "Heel and Sole Treatments: The Self-Care Step Most People Skip",
    category: "Wellness",
    excerpt:
      "Cracked heels and rough soles deserve clinical care. Explore our Heel Regenesis, Sole Renewal, and Nail Matrix Restore protocols.",
    metaDescription:
      "Cracked heels and rough soles? Mayon Aesthetic Centre's Heel Regenesis and Sole Renewal protocols deliver clinical-grade foot skin restoration with lasting results.",
    image: "/images/Sole renewal protocol.jpeg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "We invest in our face, our hair, our hands — but our feet? Often neglected until the problem becomes impossible to ignore. Cracked heels, rough soles, and thickened skin are among the most common skin concerns, yet they're rarely given clinical attention. At Mayon Aesthetic Centre, we treat your feet with the same precision and care as any other area of your body.",
      },
      { type: "heading", content: "Heel Regenesis Protocol" },
      {
        type: "paragraph",
        content:
          "Our Heel Regenesis Protocol is a targeted treatment designed to restore cracked, dry, and thickened heel skin. Using a combination of professional-grade exfoliation and intensive hydration therapies, the protocol softens hardened skin, promotes cell regeneration, and helps prevent the recurrence of deep cracks.",
      },
      {
        type: "paragraph",
        content:
          "This treatment is particularly beneficial for those who stand for long hours, wear open footwear frequently, or live in dry climates.",
      },
      { type: "heading", content: "Sole Renewal Protocol" },
      {
        type: "paragraph",
        content:
          "The Sole Renewal Protocol addresses the entire sole of the foot — smoothening rough texture, evening skin tone, and restoring overall softness. It's an ideal complement to the Heel Regenesis treatment and can also be enjoyed as a standalone rejuvenation session.",
      },
      { type: "heading", content: "Nail Matrix Restore" },
      {
        type: "paragraph",
        content:
          "For those with brittle, discoloured, or slow-growing nails, our Nail Matrix Restore treatment addresses the nail bed and surrounding skin to encourage healthier nail development from the root.",
      },
      { type: "heading", content: "Your Feet Deserve Expert Care" },
      {
        type: "paragraph",
        content:
          "Book a foot-focused treatment at Mayon Aesthetic Centre and experience the confidence of truly well-cared-for skin — from head to toe. Visit mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "laser-skin-treatments-guide",
    title: "Laser Treatments Explained: A Beginner's Guide to Laser Skin Therapy",
    category: "Laser",
    excerpt:
      "From pigmentation and scars to hair removal and skin tightening — a clear guide to what laser therapy can address and why professional assessment matters.",
    metaDescription:
      "Discover which laser skin treatment is right for you. Mayon Aesthetic Centre's dermatologist-supervised laser services address pigmentation, scars, hair removal, and more.",
    image: "/images/laser.png",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "Laser treatments have become one of the most sought-after solutions in modern aesthetics — and with good reason. When performed by trained professionals, laser therapy can address a wide range of skin concerns with precision and long-lasting results. But with so many types of laser treatments available, knowing which one suits your skin can feel overwhelming. Here's a clear, straightforward guide.",
      },
      { type: "heading", content: "What Laser Treatments Can Address" },
      {
        type: "list",
        items: [
          "Pigmentation and uneven skin tone",
          "Fine lines and early signs of ageing",
          "Acne scars and post-inflammatory marks",
          "Vascular concerns such as redness or broken capillaries",
          "Unwanted hair on the face and body",
          "Skin tightening and collagen stimulation",
        ],
      },
      { type: "heading", content: "How Laser Therapy Works" },
      {
        type: "paragraph",
        content:
          "Laser energy targets specific chromophores in the skin — such as melanin (pigment) or haemoglobin (blood vessels) — without damaging surrounding tissue. The precision of modern laser technology allows treatments to be highly controlled, safe, and effective across various skin tones when administered correctly.",
      },
      { type: "heading", content: "Why Professional Assessment Matters" },
      {
        type: "paragraph",
        content:
          "Not all lasers are suitable for all skin types. This is why a thorough consultation with a qualified professional is non-negotiable before any laser treatment. Skin tone, concern type, depth of treatment needed, and lifestyle factors all influence the most appropriate protocol.",
      },
      {
        type: "paragraph",
        content:
          "At Mayon Aesthetic Centre, all laser treatments are performed under dermatologist supervision, ensuring the safest and most effective outcome for your skin.",
      },
      { type: "heading", content: "Explore Your Laser Treatment Options" },
      {
        type: "paragraph",
        content:
          "Book a laser consultation at Mayon Aesthetic Centre. Our specialists will assess your skin and recommend the most suitable protocol for your goals. Start at mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "stress-skin-wellness-connection",
    title: "How Stress Affects Your Skin — And What You Can Do About It",
    category: "Wellness",
    excerpt:
      "Cortisol, breakouts, and dullness — understand the science of stress on skin and how targeted aesthetic treatments support skin wellness.",
    metaDescription:
      "Stress takes a toll on your skin. Mayon Aesthetic Centre explores the cortisol-skin connection and how clinical treatments support holistic skin wellness.",
    image: "/images/Skin rejuvenation (2).jpeg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "In today's fast-paced world, stress has become an almost constant companion — and your skin often bears the evidence. Understanding the connection between stress and skin health is the first step toward reclaiming a calm, radiant complexion.",
      },
      { type: "heading", content: "The Science of Stress and Skin" },
      {
        type: "paragraph",
        content:
          "When you experience stress, your body releases cortisol — the primary stress hormone. Elevated cortisol levels trigger a cascade of effects on the skin:",
      },
      {
        type: "list",
        items: [
          "Increased oil production, leading to breakouts",
          "Impaired skin barrier function, causing sensitivity and dryness",
          "Slowed skin cell turnover, resulting in dullness",
          "Inflammation, which worsens existing conditions like eczema or rosacea",
        ],
      },
      { type: "heading", content: "How Aesthetic Treatments Support Skin Wellness" },
      {
        type: "paragraph",
        content:
          "Targeted aesthetic treatments can help counteract the visible effects of stress on the skin. Regular Hydrafacials, Medi Facials, and Advanced Skin Enhancement treatments replenish lost hydration, restore the skin barrier, and re-energise the complexion — providing a visible reset even during demanding periods of life.",
      },
      { type: "heading", content: "A Holistic Approach to Skin Health" },
      {
        type: "paragraph",
        content:
          "At Mayon Aesthetic Centre, we take a holistic view of skin wellness. Our consultations go beyond skin type — we consider lifestyle, diet, sleep patterns, and stress levels when building your treatment plan. Beautiful skin isn't just about what you apply topically; it's about supporting your skin from every angle.",
      },
      { type: "heading", content: "Your Skin Reflects Your Wellbeing" },
      {
        type: "paragraph",
        content:
          "If stress is showing on your skin, it's time for a reset. Book a wellness-focused consultation at Mayon Aesthetic Centre and let our team design a treatment plan that nurtures both your skin and your confidence. Visit mayonaesthetics.com.",
      },
    ],
  },
  {
    slug: "derma-polish-renewal-skin-resurfacing",
    title: "Derma Polish Renewal: The Professional Skin Resurfacing Treatment Worth Knowing About",
    category: "Skin Rejuvenation",
    excerpt:
      "Smooth, even-textured skin through clinical exfoliation — discover the benefits, frequency, and what makes Derma Polish Renewal a standout treatment.",
    metaDescription:
      "Derma Polish Renewal at Mayon Aesthetic Centre is a professional skin resurfacing treatment for smoother texture, brighter tone, and a flawless makeup base.",
    image: "/images/Derma Polish Renewal.jpg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          "Smooth, even-textured skin is one of the most universally desired aesthetic outcomes — and Derma Polish Renewal is one of the most effective ways to achieve it. This professional skin resurfacing treatment removes the outermost layer of dead skin cells, revealing brighter, softer, and more refined skin underneath.",
      },
      { type: "heading", content: "What Is Derma Polish Renewal?" },
      {
        type: "paragraph",
        content:
          "Derma Polish Renewal is a clinical exfoliation treatment that combines controlled mechanical or chemical exfoliation with nourishing actives. The result is an immediate improvement in skin texture, tone, and luminosity — with zero significant downtime for most skin types.",
      },
      { type: "heading", content: "Key Benefits" },
      {
        type: "list",
        items: [
          "Smoothens rough or uneven skin texture",
          "Reduces the appearance of superficial scarring and pigmentation",
          "Improves the absorption of serums and skincare products post-treatment",
          "Creates a flawless base for makeup application",
          "Stimulates healthy cell turnover for long-term skin improvement",
        ],
      },
      { type: "heading", content: "How Often Should You Get It Done?" },
      {
        type: "paragraph",
        content:
          "For maintenance and general skin brightening, once every 3–4 weeks is typically recommended. For those targeting specific concerns like texture irregularities or mild pigmentation, a closer-spaced initial course of treatments may be advised.",
      },
      {
        type: "paragraph",
        content:
          "As with all our treatments, your Derma Polish Renewal protocol at Mayon Aesthetic Centre is personalised to your unique skin profile and goals.",
      },
      { type: "heading", content: "Reveal Your Smoothest Skin" },
      {
        type: "paragraph",
        content:
          "Experience the transformative effects of Derma Polish Renewal at Mayon Aesthetic Centre. Book your session at mayonaesthetics.com and take the first step towards visibly refined skin.",
      },
    ],
  },
  {
    slug: "advanced-skin-enhancement-treatment-guide",
    title: "What Is Advanced Skin Enhancement — And Is It Right for You?",
    category: "Advanced Skin",
    excerpt:
      "When standard facials fall short, Advanced Skin Enhancement offers clinically elevated protocols for pigmentation, scars, and ageing skin.",
    metaDescription:
      "Mayon Aesthetic Centre's Advanced Skin Enhancement is a clinically elevated treatment for pigmentation, scars, and ageing skin — personalised, supervised, and results-driven.",
    image:
      "/images/Skin Rejuvenation/O6_Nj1ylCnUJZ1emqqEivp6J4AB68MqhY8r5ED3gavB6jt2V3jNvlDmdcZw1Fxbhb8WDAF47BluRedMaO8AXsK2o1ER_Yy7HXPnZ_54tvmq7QEGITZdvETLSXR5k1_kIWqMC8lflOBADckxUBcB1u5tE7GRd6ii9liQtGkdQJORvmQro8qkLNa6lvQWgiM_G.jpg",
    readTime: "5 min read",
    blocks: [
      {
        type: "paragraph",
        content:
          'As our skin matures and environmental factors accumulate, standard facials often fall short of addressing deeper concerns. Advanced Skin Enhancement is a step above conventional skin treatments — a clinically elevated protocol designed for those seeking meaningful, lasting improvement.',
      },
      { type: "heading", content: 'What Does "Advanced" Actually Mean?' },
      {
        type: "paragraph",
        content:
          'In the context of aesthetic skin treatments, "advanced" refers to the use of higher-concentration active ingredients, more sophisticated delivery technologies, and evidence-based protocols that go beyond surface-level care. Advanced Skin Enhancement treatments are designed and supervised by trained professionals, ensuring both safety and efficacy.',
      },
      { type: "heading", content: "What Advanced Skin Enhancement Can Target" },
      {
        type: "list",
        items: [
          "Moderate to deep pigmentation and sun damage",
          "Fine lines and early volume loss",
          "Acne scars and pitted texture",
          "Skin laxity and loss of firmness",
          "Persistent dullness unresponsive to basic treatments",
        ],
      },
      { type: "heading", content: "The Process at Mayon Aesthetic Centre" },
      {
        type: "paragraph",
        content:
          "Every Advanced Skin Enhancement journey begins with a comprehensive skin assessment. Your skin's condition, history, and goals are evaluated before a bespoke treatment plan is designed. This ensures that the most appropriate modalities — whether chemical resurfacing, device-assisted treatment, or targeted serum infusion — are applied in the right sequence for your skin.",
      },
      {
        type: "paragraph",
        content:
          "Progress is monitored throughout the programme, with adjustments made as your skin responds and improves.",
      },
      { type: "heading", content: "Ready for a Real Transformation?" },
      {
        type: "paragraph",
        content:
          "If you've tried standard treatments without satisfying results, it may be time to explore Advanced Skin Enhancement at Mayon Aesthetic Centre. Book a consultation at mayonaesthetics.com and let's build your skin's future.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getFeaturedPosts(count = 3): BlogPost[] {
  return BLOG_POSTS.slice(0, count);
}
