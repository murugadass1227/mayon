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

  const labelClass = "mb-2 block font-body text-[12px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B]";

  return (
    <section id="booking" className="relative section-space overflow-hidden bg-[color:var(--color-cream)]">
      <div className="section-ambient opacity-50" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <SectionHeader
              label="Book Appointment"
              title="Reserve your personalized consultation."
              description="Pick a date, choose a treatment, and we'll receive your appointment request directly on WhatsApp."
            />
            <p className="mt-4 font-body text-[13px] leading-[1.75] text-[color:var(--color-charcoal)]/68">
              Prior appointment is mandatory.
            </p>
          </motion.div>

          <motion.form
            variants={fadeInUp}
            onSubmit={onSubmit}
            className="card-luxury lg:col-span-7 rounded-[1.75rem] p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <label className="block sm:col-span-1">
                <span className={labelClass}>Full Name *</span>
                <input required value={name} onChange={(e) => setName(e.target.value)} className="input-luxury focus-luxury" />
              </label>
              <label className="block sm:col-span-1">
                <span className={labelClass}>Phone Number *</span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-luxury focus-luxury"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className={labelClass}>Email (optional)</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-luxury focus-luxury"
                />
              </label>
              <label className="block sm:col-span-1">
                <span className={labelClass}>Preferred Date *</span>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="input-luxury focus-luxury"
                />
              </label>
              <label className="block sm:col-span-1">
                <span className={labelClass}>Preferred Time (optional)</span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="input-luxury focus-luxury"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className={labelClass}>Treatment Category *</span>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-luxury focus-luxury"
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
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Concerns, allergies, anything we should know…"
                  className="input-luxury focus-luxury resize-none"
                />
              </label>
            </div>

            <button
              type="submit"
              className="btn-luxury btn-luxury-primary focus-luxury mt-7 inline-flex h-12 w-full items-center justify-center sm:w-auto sm:px-10"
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
