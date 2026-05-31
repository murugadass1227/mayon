"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC, buildWhatsAppBookingMessage } from "@/lib/contact";
import { SectionHeader } from "./shared";

const categories = [
  "Permanent Makeup",
  "Skin Rejuvenation",
  "Hair & Scalp",
  "Laser Therapies",
  "Heel & Foot Care",
  "Body Contouring",
  "General Consultation",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");

  const whatsappHref = useMemo(() => {
    if (!name.trim() || !phone.trim() || !date || !category) return CLINIC.whatsappUrl;
    const text = buildWhatsAppBookingMessage({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      date,
      time: time.trim() || undefined,
      category,
      notes: notes.trim() || undefined,
    });
    return `${CLINIC.whatsappUrl}?text=${text}`;
  }, [name, phone, email, date, time, category, notes]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const labelClass = "mb-1 block font-body text-[10px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]";
  const inputClass = "input-luxury focus-luxury !px-3 !py-2 text-[14px]";

  return (
    <section id="contact" className="relative overflow-hidden bg-[color:var(--color-cream)] py-6 sm:py-7">
      <div className="section-ambient opacity-50" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="Book & Visit"
              title="Reserve your consultation and find us in Velachery."
              description="Fill in your details and send a friendly, ready-to-go message on WhatsApp — or visit us using the map and contact info below."
              titleClassName="!mt-3 !text-[1.65rem] sm:!text-[1.875rem] !leading-tight"
              className="!max-w-3xl [&_p]:!mt-3 [&_p]:!text-[14px] [&_p]:!leading-[1.7]"
            />
            <p className="mt-2 font-body text-[12px] leading-[1.6] text-[color:var(--color-charcoal)]/68">
              Prior appointment is mandatory.
            </p>
          </motion.div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-7">
            <motion.form
              id="booking"
              variants={fadeInUp}
              onSubmit={onSubmit}
              className="card-luxury lg:col-span-7 rounded-[1.25rem] p-4 sm:p-5"
            >
              <p className="label-luxury text-[color:var(--color-sage)]">Book Appointment</p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                <label className="block sm:col-span-1">
                  <span className={labelClass}>Full Name *</span>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                </label>
                <label className="block sm:col-span-1">
                  <span className={labelClass}>Phone Number *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelClass}>Email (optional)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className={labelClass}>Preferred Date *</span>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className={labelClass}>Preferred Time (optional)</span>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelClass}>Treatment Category *</span>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a category first</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelClass}>Notes</span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Concerns, allergies, anything we should know…"
                    className={`${inputClass} resize-none`}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="btn-luxury btn-luxury-primary focus-luxury mt-4 inline-flex h-10 w-full items-center justify-center text-[13px] sm:w-auto sm:px-8"
              >
                Send on WhatsApp
              </button>
              <p className="mt-2 font-body text-[11px] leading-[1.55] text-[color:var(--color-charcoal)]/62">
                Opens WhatsApp with a clear booking message — just review and tap send.
              </p>
            </motion.form>

            <motion.div variants={fadeInUp} className="flex flex-col gap-4 lg:col-span-5">
              <div className="card-luxury rounded-[1.25rem] p-4 sm:p-5">
                <p className="label-luxury text-[color:var(--color-sage)]">Find Us</p>
                <p className="mt-3 font-body text-[14px] leading-[1.75] text-[color:var(--color-charcoal)]/82">
                  {CLINIC.address}
                </p>
                <div className="mt-4 space-y-2.5 font-body text-[14px] text-[color:var(--color-charcoal)]/82">
                  <p>
                    <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Phone · </span>
                    <a href={`tel:${CLINIC.phone}`} className="underline-luxury focus-luxury rounded-md">
                      {CLINIC.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Email · </span>
                    <a href={`mailto:${CLINIC.email}`} className="underline-luxury focus-luxury rounded-md">
                      {CLINIC.email}
                    </a>
                  </p>
                  <p>
                    <span className="font-[500] uppercase tracking-[0.12em] text-[#6B6B6B]">Hours · </span>
                    {CLINIC.hours}
                  </p>
                </div>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-luxury btn-luxury-outline focus-luxury mt-4 inline-flex h-10 items-center justify-center px-6 text-[13px]"
                >
                  Open In Google Maps
                </a>
              </div>

              <div className="image-frame-luxury overflow-hidden">
                <iframe
                  title="Mayon Aesthetic Centre location map"
                  src="https://www.google.com/maps?q=Mayon+Aesthetic+Centre+Velachery+Chennai&output=embed"
                  className="relative z-[1] h-[220px] w-full sm:h-[260px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
