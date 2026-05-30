"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLINIC, buildWhatsAppLeadMessage, validateIndianPhoneNumber } from "@/lib/contact";

type ChatStep = "phone" | "name" | "done";

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
};

const BOT_INTRO: string[] = [
  "Looking for **Dermatologist-Led** aesthetic care?",
  "Welcome to **Mayon Aesthetic Centre!** Experience luxury skin, hair, laser and PMU treatments with clinical precision and natural, refined results.",
  "Please type your **Phone Number***",
];

function formatTime() {
  return "Just now";
}

function parseBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-[600] text-[color:var(--color-charcoal)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function DoctorAvatar({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#EDE8DC] to-[#E0DAD0] shadow-[0_4px_14px_rgba(45,74,62,0.12)] ring-2 ring-white ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
        <rect width="64" height="64" fill="#EDE8DC" />
        <circle cx="32" cy="24" r="11" fill="#F5D0B5" />
        <path d="M16 58c2-12 10-18 16-18s14 6 16 18" fill="#2D4A3E" />
        <path d="M22 42h20l3 16H19l3-16z" fill="#FFFFFF" />
        <path d="M24 42v-4c0-4 3.5-7 8-7s8 3 8 7v4" fill="#F5D0B5" />
      </svg>
    </div>
  );
}

function BotBubble({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-end gap-2.5"
    >
      <DoctorAvatar size={34} />
      <div className="max-w-[88%]">
        <div className="rounded-[1.125rem] rounded-bl-sm border border-[#E8E2D6]/80 bg-white px-3.5 py-2.5 font-body text-[13px] leading-[1.6] text-[#4A4A4A] shadow-[0_4px_18px_rgba(0,0,0,0.04)]">
          {parseBold(text)}
        </div>
        <p className="mt-1 pl-1 font-body text-[9px] uppercase tracking-[0.12em] text-[#AAA]">{formatTime()}</p>
      </div>
    </motion.div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex justify-end"
    >
      <div className="max-w-[88%]">
        <div className="rounded-[1.125rem] rounded-br-sm bg-[color:var(--color-forest)] px-3.5 py-2.5 font-body text-[13px] leading-[1.6] text-white shadow-[0_6px_20px_rgba(45,74,62,0.22)]">
          {text}
        </div>
        <p className="mt-1 pr-1 text-right font-body text-[9px] uppercase tracking-[0.12em] text-[#AAA]">{formatTime()}</p>
      </div>
    </motion.div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full text-[#8A8A8A] transition-all duration-300 hover:bg-white/80 hover:text-[color:var(--color-forest)]"
    >
      {children}
    </button>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>("phone");
  const [input, setInput] = useState("");
  const [phone, setPhone] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    BOT_INTRO.map((text, i) => ({ id: `intro-${i}`, role: "bot", text }))
  );
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, step]);

  const addMessage = (role: ChatMessage["role"], text: string) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, role, text }]);
  };

  const resetChat = () => {
    setStep("phone");
    setInput("");
    setPhone("");
    setMessages(BOT_INTRO.map((text, i) => ({ id: `intro-${i}`, role: "bot", text })));
  };

  const submitLead = (name: string, phoneNumber: string) => {
    const text = buildWhatsAppLeadMessage({ name, phone: phoneNumber });
    window.open(`${CLINIC.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
    setStep("done");
    addMessage("bot", "Thanks for submitting. Our team will contact you shortly.");
  };

  const phoneCheck = useMemo(
    () => (step === "phone" ? validateIndianPhoneNumber(input) : null),
    [step, input]
  );

  const canSend = useMemo(() => {
    const value = input.trim();
    if (!value || step === "done") return false;
    if (step === "phone") return phoneCheck?.valid ?? false;
    if (step === "name") return value.length >= 2 && /^[a-zA-Z\s.'-]+$/.test(value);
    return false;
  }, [input, step, phoneCheck]);

  const handlePhoneInput = (value: string) => {
    const cleaned = value.replace(/[^\d+\s-]/g, "");
    setInput(cleaned);
  };

  const handleSend = (e?: FormEvent) => {
    e?.preventDefault();
    const value = input.trim();
    if (!value || step === "done") return;

    if (step === "phone") {
      const result = validateIndianPhoneNumber(value);
      if (!result.valid) {
        addMessage("user", value);
        setInput("");
        addMessage("bot", result.error ?? "Please enter a valid mobile number.");
        return;
      }

      addMessage("user", result.display);
      setPhone(result.normalized);
      setInput("");
      setStep("name");
      addMessage("bot", "Please enter your **Full Name***");
      return;
    }

    if (step === "name") {
      if (value.length < 2 || !/^[a-zA-Z\s.'-]+$/.test(value)) {
        addMessage("user", value);
        setInput("");
        addMessage("bot", "Please enter a valid full name (letters only, at least 2 characters).");
        return;
      }

      addMessage("user", value);
      setInput("");
      submitLead(value, phone);
    }
  };

  const placeholder =
    step === "phone" ? "10-digit mobile number" : step === "name" ? "Enter your full name…" : "";

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed bottom-20 right-4 z-[55] flex w-[min(100vw-2rem,392px)] flex-col overflow-hidden rounded-[1.35rem] border border-[#E8E2D6]/90 bg-[#FAF9F5] shadow-[0_28px_90px_rgba(45,74,62,0.16),0_8px_24px_rgba(0,0,0,0.06)] sm:right-5 sm:bottom-24"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Chat with Mayon Aesthetic Centre"
          >
            <div className="relative border-b border-[#E8E2D6]/80 bg-gradient-to-r from-[color:var(--color-forest)] to-[#3A5C4D] px-4 py-3.5">
              <div
                className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(201,168,76,0.35),transparent_55%)]"
                aria-hidden
              />
              <div className="relative flex items-center gap-3">
                <DoctorAvatar size={40} className="ring-[color:var(--color-gold)]/30" />
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[15px] font-[600] leading-tight text-white">Mayon Aesthetic Centre</p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-body text-[10px] uppercase tracking-[0.14em] text-white/72">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden />
                    Online · Replies shortly
                  </p>
                </div>
                <div className="flex items-center gap-0.5">
                  <IconButton label="Restart chat" onClick={resetChat}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white/80">
                      <path
                        d="M4 4v5h5M20 20v-5h-5M20 9A8 8 0 0 0 7.5 6.5L4 9M4 15a8 8 0 0 0 12.5 2.5L20 15"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </IconButton>
                  <IconButton label="Close chat" onClick={() => setOpen(false)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white/80">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </IconButton>
                </div>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="no-scrollbar flex max-h-[min(62vh,480px)] min-h-[340px] flex-col gap-3.5 overflow-y-auto bg-[linear-gradient(180deg,#FAF9F5_0%,#F5F0E8_100%)] px-4 py-4"
            >
              {messages.map((msg) =>
                msg.role === "bot" ? <BotBubble key={msg.id} text={msg.text} /> : <UserBubble key={msg.id} text={msg.text} />
              )}
            </div>

            {step !== "done" ? (
              <form onSubmit={handleSend} className="border-t border-[#E8E2D6]/80 bg-white/90 px-3.5 py-3 backdrop-blur-sm">
                <div className="flex items-center gap-2 rounded-full border border-[#E8E2D6] bg-[#FAFAF8] py-1 pl-4 pr-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors focus-within:border-[color:var(--color-forest)]/25">
                  <input
                    ref={inputRef}
                    type={step === "phone" ? "tel" : "text"}
                    inputMode={step === "phone" ? "numeric" : "text"}
                    value={input}
                    onChange={(e) => (step === "phone" ? handlePhoneInput(e.target.value) : setInput(e.target.value))}
                    placeholder={placeholder}
                    maxLength={step === "phone" ? 14 : 60}
                    className={`min-w-0 flex-1 border-0 bg-transparent py-2 font-body text-[14px] text-[color:var(--color-charcoal)] outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-0 placeholder:text-[#B0B0B0] ${
                      step === "phone" && input.trim() && !phoneCheck?.valid ? "text-[#C62828]" : ""
                    }`}
                    autoComplete={step === "phone" ? "tel" : "name"}
                  />
                  <button
                    type="submit"
                    disabled={!canSend}
                    aria-label="Send message"
                    className="focus-luxury inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-forest)] text-white shadow-[0_6px_18px_rgba(45,74,62,0.28)] transition-all duration-300 hover:bg-[#264033] disabled:opacity-35 disabled:shadow-none"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M5 12l14-7-7 14-2-5-5-2z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                {step === "phone" && input.trim() && !phoneCheck?.valid ? (
                  <p className="mt-2 px-2 font-body text-[11px] leading-snug text-[#C62828]">{phoneCheck?.error}</p>
                ) : null}
              </form>
            ) : (
              <div className="border-t border-[#E8E2D6]/80 bg-white/90 px-4 py-4 text-center backdrop-blur-sm">
                <p className="font-body text-[12px] leading-relaxed text-[#6B6B6B]">
                  Our team will reach out on WhatsApp shortly.
                </p>
                <p className="mt-1 font-body text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-sage)]">
                  Mayon Aesthetic Centre
                </p>
              </div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label="Open chat"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="focus-luxury fixed bottom-5 right-5 z-[55]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 1.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        <div className="relative">
          <div className="overflow-hidden rounded-full shadow-[0_20px_56px_rgba(45,74,62,0.28)] ring-2 ring-[color:var(--color-gold)]/45 ring-offset-2 ring-offset-[#F7F6F0]">
            <DoctorAvatar size={58} />
          </div>
          <span
            className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#F7F6F0] bg-[#25D366] shadow-[0_0_0_2px_rgba(37,211,102,0.25)]"
            aria-hidden
          />
        </div>
      </motion.button>
    </>
  );
}
