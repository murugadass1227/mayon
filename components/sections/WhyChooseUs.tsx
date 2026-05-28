"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const features = [
  {
    title: "Doctor-Led Treatments",
    desc: "Every plan is guided by clinical expertise — meticulous assessment, precise technique, refined outcomes.",
  },
  {
    title: "Advanced Technology",
    desc: "High-performance devices chosen for safety, accuracy, and results that feel quietly transformative.",
  },
  {
    title: "Personalised Care Plans",
    desc: "Your features, skin behaviour, and lifestyle inform a plan designed specifically for you.",
  },
  {
    title: "Premium Hygiene Standards",
    desc: "A luxury clinic experience rooted in uncompromising safety, cleanliness, and calm professionalism.",
  },
  {
    title: "Proven Clinical Results",
    desc: "Technique, artistry, and aftercare — aligned to keep results consistent and beautifully natural-looking.",
  },
  {
    title: "Luxury Client Experience",
    desc: "A space designed to slow time: warm tones, soft light, and an editorial level of detail.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative section-space" id="why">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <motion.div variants={fadeInUp} className="max-w-2xl">
              <p className="label-luxury text-[color:var(--color-sage)]">Inside Mayon</p>
              <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
                Luxury with clinical discipline
              </h2>
              <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
                A premium environment is only meaningful when it is backed by precision. We combine editorial calm with
                medical rigor — so the experience feels exquisite, and the results feel trustworthy.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <motion.article
                  key={f.title}
                  className="group glass-luxury rounded-2xl px-6 py-7 border border-white/25"
                  whileHover={{
                    y: -6,
                    boxShadow: "0 22px 70px rgba(0,0,0,0.09)",
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)]">
                      {f.title}
                    </h3>
                    <span className="mt-1 h-10 w-10 shrink-0 rounded-full border border-[color:var(--color-gold)]/35 bg-[color:var(--color-gold)]/8 shadow-[0_0_0_6px_rgba(201,168,76,0.06)] transition-colors duration-500 [transition-timing-function:var(--ease-luxury)] group-hover:bg-[color:var(--color-gold)]/12" />
                  </div>
                  <p className="mt-4 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/74">{f.desc}</p>
                  <div className="mt-6 h-px w-full bg-[linear-gradient(to_right,rgba(201,168,76,0.0),rgba(201,168,76,0.38),rgba(201,168,76,0.0))]" />
                </motion.article>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className="lg:col-span-5 lg:sticky lg:top-[108px]">
            <div className="relative overflow-hidden rounded-[28px]">
              <Image
                src="/images/Laser%20Hair%20Removal/HBwDYmbbzLVyO-0abDB_LkJvhA_z9lhwYutP5SKQoYoaXp6ZzacHtKXTlJp_rCf-Wo1LzJ5mVjqN2dcETYSUCfVqd3T4yMb23Y2SSOYHLldW9UOnOsMr4VmdT_4AR5cX40BNJEE4xOu46dLdoc0S4yxT-xXW2k5loyMDaHFbjl8eJBjZeF2tdre4oJ0rAUVm.jpg"
                alt="Luxury clinic interior at Mayon Aesthetic Centre"
                width={900}
                height={1100}
                className="h-full w-full object-cover min-h-[320px] sm:min-h-[420px] lg:min-h-[640px]"
                sizes="(max-width: 1024px) 92vw, 480px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.22),transparent_55%)]" />
              <div className="absolute bottom-6 left-6 right-6 glass-luxury rounded-2xl px-5 py-4">
                <p className="label-luxury text-[color:var(--color-sage)]">Inside Mayon</p>
                <p className="mt-2 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
                  Calm spaces, clinical precision, and care that feels unmistakably premium.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
