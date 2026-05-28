"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC, buildWhatsAppBookingMessage } from "@/lib/contact";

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

  const inputClass =
    "focus-luxury w-full rounded-2xl border border-[#E8E2D6] bg-white px-4 py-3.5 font-body text-[15px] text-[color:var(--color-charcoal)] outline-none transition-colors placeholder:text-[#9A9A9A] focus:border-[color:var(--color-forest)]/35";

  return (
    <section id="booking" className="relative section-space bg-[color:var(--color-cream)]">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-sage)]">Book Appointment</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
              Reserve your personalized consultation.
            </h2>
            <p className="mt-5 font-body text-[16px] leading-[1.85] text-[color:var(--color-charcoal)]/78">
              Pick a date, choose a treatment, and we&apos;ll receive your appointment request directly on WhatsApp.
            </p>
            <p className="mt-3 font-body text-[13px] leading-[1.75] text-[color:var(--color-charcoal)]/70">
              Prior appointment is mandatory.
            </p>
          </motion.div>

          <motion.form
            variants={fadeInUp}
            onSubmit={onSubmit}
            className="glass-luxury lg:col-span-7 rounded-[28px] border border-white/50 p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-1">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Full Name *
                </span>
                <input required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
              </label>
              <label className="block sm:col-span-1">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Phone Number *
                </span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Email (optional)
                </span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
              </label>
              <label className="block sm:col-span-1">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Preferred Date *
                </span>
                <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
              </label>
              <label className="block sm:col-span-1">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Preferred Time (optional)
                </span>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputClass} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Treatment Category *
                </span>
                <select required value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
                  <option value="">Select a category first</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  Notes
                </span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Concerns, allergies, anything we should know…"
                  className={`${inputClass} resize-none`}
                />
              </label>
            </div>

            <button
              type="submit"
              className="btn-luxury focus-luxury mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[color:var(--color-forest)] text-[color:var(--color-cream)] sm:w-auto sm:px-8"
            >
              Send Booking on WhatsApp
            </button>
            <p className="mt-4 font-body text-[13px] leading-[1.7] text-[color:var(--color-charcoal)]/62">
              Opens WhatsApp with your appointment details pre-filled.
            </p>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
