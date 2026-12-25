"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
import { BrandSquareCrest } from "@/components/website/MayonLogo";
import { LUXURY_EASE } from "@/components/animations";
import { BRAND_WORKSPACES, getBrandFromPathname } from "@/config/brands";
import {
  CHAT_BRAND_THEMES,
  getBrandConciergeTopics,
  resolveConciergeUserQuery,
  type ConciergeContextPayload,
  type ConciergeTopic,
} from "@/lib/utils/chat-concierge";
import {
  buildWhatsAppConciergeMessage,
  buildWhatsAppLeadMessage,
  validateIndianPhoneNumber,
} from "@/lib/utils/whatsapp";
import type { BrandKey, SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

type ComposerMode = "chat" | "phone" | "name" | "confirm_dispatch";

type ChatMessageAction = {
  ctaLabel?: string;
  ctaHref?: string;
  whatsappHref: string;
  topicLabel: string;
  category: string;
  offerBookingAction?: boolean;
};

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
  timeLabel: string;
  action?: ChatMessageAction;
  dispatchCard?: {
    name: string;
    phone: string;
    topic: string;
    category: string;
  };
};

function formatLocalTimeNow(): string {
  try {
    return new Date().toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "Just now";
  }
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseBold(text: string) {
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className={lineIdx > 0 ? "mt-1.5 block" : undefined}>
        {parts.map((part, i) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={i} className="font-semibold text-[#1E1E1C]">
              {part.slice(2, -2)}
            </strong>
          ) : (
            part
          )
        )}
      </span>
    );
  });
}

export function ChatWidget({
  settings,
  settingsByBrand,
  conciergeByBrand,
}: {
  settings: SiteSettingsRow;
  settingsByBrand?: Record<BrandKey, SiteSettingsRow>;
  conciergeByBrand?: Partial<Record<BrandKey, ConciergeContextPayload>>;
}) {
  const pathname = usePathname();
  const activeBrand = getBrandFromPathname(pathname);
  const activeSettings = settingsByBrand?.[activeBrand] ?? settings;
  const activeContext = conciergeByBrand?.[activeBrand];

  return (
    <BrandChatWidgetInstance
      key={activeBrand}
      activeBrand={activeBrand}
      pathname={pathname}
      settings={activeSettings}
      context={activeContext}
    />
  );
}

function BrandChatWidgetInstance({
  activeBrand,
  pathname,
  settings,
  context,
}: {
  activeBrand: BrandKey;
  pathname: string;
  settings: SiteSettingsRow;
  context?: ConciergeContextPayload;
}) {
  const reduceMotion = useReducedMotion();
  const theme = CHAT_BRAND_THEMES[activeBrand];
  const brandMeta = BRAND_WORKSPACES[activeBrand];

  const topics = useMemo(
    () => getBrandConciergeTopics(activeBrand, settings, context),
    [activeBrand, settings, context]
  );

  const waBase = settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`;

  const introPair = useMemo(() => {
    const custom = settings.chat_intro_messages ?? [];
    if (custom.length >= 2) {
      return [custom[0]!, custom[1]!];
    }
    return [theme.welcomeLine1, theme.welcomeLine2];
  }, [settings.chat_intro_messages, theme.welcomeLine1, theme.welcomeLine2]);

  const makeInitialMessages = useCallback(
    (): ChatMessage[] => [
      { id: "welcome-1", role: "bot", text: introPair[0]!, timeLabel: "Just now" },
      { id: "welcome-2", role: "bot", text: introPair[1]!, timeLabel: "Just now" },
    ],
    [introPair]
  );

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ComposerMode>("chat");
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    settings.booking_categories[0] ?? "General Consultation"
  );
  const [capturedPhone, setCapturedPhone] = useState("");
  const [showTopics, setShowTopics] = useState(true);
  const [consentChecked, setConsentChecked] = useState(false);
  const [isSavingEnquiry, setIsSavingEnquiry] = useState(false);
  const [savedRefCode, setSavedRefCode] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(makeInitialMessages);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, showTopics, scrollToBottom]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      if (mode !== "confirm_dispatch") {
        inputRef.current?.focus();
      }
    }, 180);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, mode]);

  if (!settings.chat_widget_enabled) {
    return null;
  }

  const pushUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}-${Math.random()}`, role: "user", text, timeLabel: formatLocalTimeNow() },
    ]);
  };

  const pushBotReplyDelayed = (nextMessage: Omit<ChatMessage, "id" | "role" | "timeLabel">) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const delayMs = reduceMotion ? 0 : 260;

    if (delayMs === 0) {
      setMessages((prev) => [
        ...prev,
        {
          ...nextMessage,
          id: `b-${Date.now()}-${Math.random()}`,
          role: "bot",
          timeLabel: formatLocalTimeNow(),
        },
      ]);
      return;
    }

    setIsTyping(true);
    timerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          ...nextMessage,
          id: `b-${Date.now()}-${Math.random()}`,
          role: "bot",
          timeLabel: formatLocalTimeNow(),
        },
      ]);
    }, delayMs);
  };

  const resetChat = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setIsTyping(false);
    setMode("chat");
    setInput("");
    setSelectedTopic("");
    setSelectedCategory(settings.booking_categories[0] ?? "General Consultation");
    setCapturedPhone("");
    setConsentChecked(false);
    setSavedRefCode(null);
    setSaveError(null);
    setShowTopics(true);
    setMessages(makeInitialMessages());
  };

  const startBookingCapture = (topicLabel?: string, category?: string) => {
    const chosenTopic = topicLabel || selectedTopic || "Priority Consultation";
    const chosenCat =
      category || selectedCategory || settings.booking_categories[0] || "General Consultation";

    setSelectedTopic(chosenTopic);
    setSelectedCategory(chosenCat);
    setConsentChecked(false);
    setSavedRefCode(null);
    setSaveError(null);
    setMode("phone");
    setInput("");
    pushBotReplyDelayed({
      text: `Let us schedule your WhatsApp callback for **${chosenTopic}**. Please enter your **10-digit mobile number** below.`,
    });
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  const handleTopicClick = (topic: ConciergeTopic) => {
    setSelectedTopic(topic.label);
    setSelectedCategory(topic.category);
    setShowTopics(false);
    pushUserMessage(topic.label);

    if (topic.mode === "start_booking") {
      setConsentChecked(false);
      setSavedRefCode(null);
      setSaveError(null);
      setMode("phone");
      pushBotReplyDelayed({ text: topic.replyText });
      window.setTimeout(() => inputRef.current?.focus(), 60);
      return;
    }

    pushBotReplyDelayed({
      text: topic.replyText,
      action: {
        topicLabel: topic.label,
        category: topic.category,
        ctaLabel: topic.ctaLabel,
        ctaHref: topic.ctaHref,
        whatsappHref: `${waBase}?text=${topic.whatsappText}`,
        offerBookingAction: true,
      },
    });
  };

  const phoneCheck = mode === "phone" ? validateIndianPhoneNumber(input) : null;

  const canSubmit = (() => {
    const value = input.trim();
    if (!value || isTyping || mode === "confirm_dispatch") return false;
    if (mode === "phone") return Boolean(phoneCheck?.valid);
    if (mode === "name") return value.length >= 2 && /^[a-zA-Z\s.'-]+$/.test(value);
    return value.length >= 1;
  })();

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const value = input.trim();
    if (!value || isTyping || mode === "confirm_dispatch") return;

    if (mode === "phone") {
      const result = validateIndianPhoneNumber(value);
      if (!result.valid) {
        pushUserMessage(value);
        setInput("");
        pushBotReplyDelayed({
          text: result.error ?? "Please enter a valid 10-digit mobile number.",
        });
        return;
      }

      pushUserMessage(result.display);
      setCapturedPhone(result.normalized);
      setInput("");
      setMode("name");
      pushBotReplyDelayed({
        text: "Thank you. Now please enter your **Full Name** so we can prepare your WhatsApp request.",
      });
      return;
    }

    if (mode === "name") {
      if (value.length < 2 || !/^[a-zA-Z\s.'-]+$/.test(value)) {
        pushUserMessage(value);
        setInput("");
        pushBotReplyDelayed({
          text: "Please enter a valid full name (letters only, at least 2 characters).",
        });
        return;
      }

      const cleanName = value;
      pushUserMessage(cleanName);
      setInput("");
      setMode("confirm_dispatch");
      pushBotReplyDelayed({
        text: "Everything is ready. Choose how you would like to connect on WhatsApp:",
        dispatchCard: {
          name: cleanName,
          phone: capturedPhone,
          topic: selectedTopic || "WhatsApp Concierge Consultation",
          category: selectedCategory,
        },
      });
      return;
    }

    // Free-text interactive Concierge mode ("chat")
    setShowTopics(false);
    pushUserMessage(value);
    setInput("");

    const resolution = resolveConciergeUserQuery(value, activeBrand, settings, topics, context);

    if (resolution.kind === "phone_detected") {
      setCapturedPhone(resolution.normalizedPhone);
      setMode("name");
      pushBotReplyDelayed({
        text: `Got your mobile number (**${resolution.displayPhone}**). Please enter your **Full Name** to continue on WhatsApp.`,
      });
      return;
    }

    setSelectedTopic(resolution.topicLabel);
    setSelectedCategory(resolution.category);
    pushBotReplyDelayed({
      text: resolution.replyText,
      action: {
        topicLabel: resolution.topicLabel,
        category: resolution.category,
        ctaLabel: resolution.ctaLabel,
        ctaHref: resolution.ctaHref,
        whatsappHref: `${waBase}?text=${resolution.whatsappText}`,
        offerBookingAction: resolution.offerBookingAction,
      },
    });
  };

  const handleSaveAndOpenWhatsApp = async (card: NonNullable<ChatMessage["dispatchCard"]>) => {
    setSaveError(null);
    if (!consentChecked) {
      setSaveError("Please tick the consent box to save your enquiry, or click Open WhatsApp Now.");
      return;
    }

    // Open WhatsApp synchronously first so mobile browsers never block the popup after async fetch
    const preRefWaUrl = `${waBase}?text=${buildWhatsAppLeadMessage(
      { name: card.name, phone: card.phone, topic: card.topic },
      settings.clinic_name
    )}`;
    const popup = window.open(preRefWaUrl, "_blank", "noopener,noreferrer");

    setIsSavingEnquiry(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: card.name,
          phone: card.phone,
          email: "",
          preferredDate: getTodayIsoDate(),
          preferredTime: "",
          treatmentCategory: card.category,
          notes: `WhatsApp Chat Concierge — Topic: ${card.topic}`,
          sourcePage: pathname || "/",
          brandKey: activeBrand,
          enquiryType: activeBrand === "academy" ? "admission" : "appointment",
          consentAccepted: true,
          website: "",
        }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        referenceCode?: string;
        error?: string;
      };

      if (res.ok && json.success && json.referenceCode) {
        setSavedRefCode(json.referenceCode);
        if (popup && !popup.closed) {
          popup.location.href = `${waBase}?text=${buildWhatsAppLeadMessage(
            {
              name: card.name,
              phone: card.phone,
              topic: card.topic,
              referenceCode: json.referenceCode,
            },
            settings.clinic_name
          )}`;
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `b-ref-${Date.now()}`,
            role: "bot",
            text: `**Enquiry Recorded (${json.referenceCode})!** WhatsApp has been opened for you — please press Send in WhatsApp to start chatting directly with our ${brandMeta.label} team.`,
            timeLabel: formatLocalTimeNow(),
          },
        ]);
      } else {
        setSaveError(
          json.error || "WhatsApp opened cleanly. You can also send your message directly in WhatsApp."
        );
      }
    } catch {
      setSaveError("WhatsApp opened cleanly. Our desk will assist you there shortly.");
    } finally {
      setIsSavingEnquiry(false);
    }
  };

  const handleOpenWhatsAppOnly = (card: NonNullable<ChatMessage["dispatchCard"]>) => {
    setSaveError(null);
    const url = `${waBase}?text=${buildWhatsAppLeadMessage(
      { name: card.name, phone: card.phone, topic: card.topic },
      settings.clinic_name
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const directChatHref = `${waBase}?text=${buildWhatsAppConciergeMessage({
    clinicName: settings.clinic_name,
    topic: selectedTopic || undefined,
  })}`;

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label={`Chat with ${settings.clinic_name}`}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: LUXURY_EASE }}
            className={cn(
              "fixed bottom-[max(4.75rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-3 z-[55] flex max-h-[min(78dvh,620px)] w-[min(100vw-1.5rem,400px)] flex-col overflow-hidden rounded-[22px] border shadow-[0_24px_64px_rgba(15,23,42,0.24)] sm:bottom-24 sm:right-5",
              theme.borderColor,
              theme.canvasBg
            )}
          >
            {/* Brand Header with Dedicated Logo Crest */}
            <div
              className={cn(
                "flex items-center gap-3 border-b bg-gradient-to-r px-4 py-3.5 text-white",
                theme.headerGradient,
                theme.headerBorder
              )}
            >
              <div className="relative shrink-0">
                <BrandSquareCrest
                  brandKey={activeBrand}
                  logoUrl={
                    settings.chat_avatar_url ||
                    (typeof settings.metadata?.crest_logo_url === "string"
                      ? settings.metadata.crest_logo_url
                      : "") ||
                    settings.logo_url
                  }
                  alt={settings.logo_alt || settings.clinic_name}
                  shape="circle"
                  size="md"
                  className="border-white/40 bg-[#FCFBF8] shadow-sm"
                />
                <span
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 bg-[#25D366]",
                    theme.statusDotRing
                  )}
                  aria-hidden
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-[16px] font-semibold tracking-tight text-white">
                  {theme.headerTitle}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-body text-[11px] font-medium text-white/85">
                  <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#25D366]" aria-hidden />
                  <span className="truncate">{theme.onlineSubtitle}</span>
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Restart chat"
                  title="Restart conversation"
                  className="focus-luxury inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
                >
                  <AppIcon name="RotateCcw" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="focus-luxury inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                >
                  <AppIcon name="X" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Real-Time Chat Stream + Suggested Topics */}
            <div
              ref={scrollRef}
              className="no-scrollbar flex min-h-[260px] flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) =>
                msg.role === "bot" ? (
                  <div key={msg.id} className="flex items-start gap-2.5">
                    <BrandSquareCrest
                      brandKey={activeBrand}
                      logoUrl={
                        settings.chat_avatar_url ||
                        (typeof settings.metadata?.crest_logo_url === "string"
                          ? settings.metadata.crest_logo_url
                          : "") ||
                        settings.logo_url
                      }
                      alt={settings.clinic_name}
                      shape="circle"
                      size="xs"
                      className="mt-0.5 border-[#DDDCD5] bg-white shadow-2xs"
                    />
                    <div className="min-w-0 max-w-[85%]">
                      <div
                        className={cn(
                          "rounded-2xl rounded-tl-xs border bg-white px-3.5 py-2.5 font-body text-[13px] leading-[1.6] text-[#262724] shadow-xs",
                          theme.botBubbleBorder
                        )}
                      >
                        <div>{parseBold(msg.text)}</div>

                        {/* Interactive Contextual Buttons */}
                        {msg.action ? (
                          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-black/6 pt-2.5">
                            <a
                              href={msg.action.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus-luxury inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#1F8A4D] px-3 py-1 font-body text-[11px] font-semibold text-white transition-colors hover:bg-[#166F3D]"
                            >
                              <SiWhatsapp className="h-3.5 w-3.5 shrink-0" aria-hidden />
                              <span>Chat on WhatsApp</span>
                            </a>

                            {msg.action.offerBookingAction ? (
                              <button
                                type="button"
                                onClick={() =>
                                  startBookingCapture(
                                    msg.action?.topicLabel,
                                    msg.action?.category
                                  )
                                }
                                className={cn(
                                  "focus-luxury inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 font-body text-[11px] font-semibold transition-colors",
                                  theme.topicBorder,
                                  theme.topicLabelColor,
                                  theme.topicHoverBg
                                )}
                              >
                                <AppIcon name="CalendarDays" className="h-3.5 w-3.5" />
                                <span>
                                  {activeBrand === "academy" ? "Apply / Callback" : "Book Slot"}
                                </span>
                              </button>
                            ) : null}

                            {msg.action.ctaHref && msg.action.ctaLabel ? (
                              msg.action.ctaHref.startsWith("http") ? (
                                <a
                                  href={msg.action.ctaHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="focus-luxury inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#DDDCD5] bg-[#FAF9F6] px-3 py-1 font-body text-[11px] font-medium text-[#262724] hover:border-[#234638]"
                                >
                                  <span>{msg.action.ctaLabel}</span>
                                  <AppIcon name="ExternalLink" className="h-3 w-3" />
                                </a>
                              ) : (
                                <Link
                                  href={msg.action.ctaHref}
                                  onClick={() => setOpen(false)}
                                  className="focus-luxury inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#DDDCD5] bg-[#FAF9F6] px-3 py-1 font-body text-[11px] font-medium text-[#262724] hover:border-[#234638]"
                                >
                                  <span>{msg.action.ctaLabel}</span>
                                  <AppIcon name="ArrowRight" className="h-3 w-3" />
                                </Link>
                              )
                            ) : null}
                          </div>
                        ) : null}

                        {/* Interactive Final WhatsApp Dispatch & Enquiry Recording Card */}
                        {msg.dispatchCard ? (
                          <div className="mt-3 space-y-2.5 rounded-xl border border-black/8 bg-[#FAF9F6] p-3">
                            <div className="space-y-0.5 text-[11.5px] text-[#4E534C]">
                              <p>
                                <strong className="text-[#1F2421]">Name:</strong>{" "}
                                {msg.dispatchCard.name}
                              </p>
                              <p>
                                <strong className="text-[#1F2421]">Mobile:</strong>{" "}
                                {msg.dispatchCard.phone}
                              </p>
                              <p>
                                <strong className="text-[#1F2421]">Topic:</strong>{" "}
                                {msg.dispatchCard.topic}
                              </p>
                            </div>

                            {!savedRefCode ? (
                              <>
                                <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-black/8 bg-white p-2 text-[11px] leading-[1.45] text-[#4E534C]">
                                  <input
                                    type="checkbox"
                                    checked={consentChecked}
                                    onChange={(e) => {
                                      setConsentChecked(e.target.checked);
                                      setSaveError(null);
                                    }}
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#234638]"
                                  />
                                  <span>
                                    I consent to saving my contact details so{" "}
                                    {settings.clinic_name} can confirm my enquiry.
                                  </span>
                                </label>

                                {saveError ? (
                                  <p className="text-[11px] font-medium text-rose-700">
                                    {saveError}
                                  </p>
                                ) : null}

                                <div className="flex flex-wrap gap-2">
                                  <button
                                    type="button"
                                    disabled={isSavingEnquiry}
                                    onClick={() => handleSaveAndOpenWhatsApp(msg.dispatchCard!)}
                                    className={cn(
                                      "focus-luxury inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 font-body text-[11.5px] font-semibold transition-colors disabled:opacity-60",
                                      theme.sendButtonBg,
                                      theme.sendButtonText
                                    )}
                                  >
                                    <SiWhatsapp className="h-3.5 w-3.5 shrink-0" aria-hidden />
                                    <span>
                                      {isSavingEnquiry ? "Saving..." : "Save & Open WhatsApp"}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleOpenWhatsAppOnly(msg.dispatchCard!)}
                                    className="focus-luxury inline-flex min-h-[38px] items-center justify-center gap-1 rounded-full border border-[#DDDCD5] bg-white px-3 py-1.5 font-body text-[11px] font-semibold text-[#262724] hover:border-[#1F8A4D] hover:text-[#1F8A4D]"
                                  >
                                    <span>WhatsApp Only</span>
                                  </button>
                                </div>
                              </>
                            ) : (
                              <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1F8A4D]">
                                <AppIcon name="CheckCircle2" className="h-4 w-4 shrink-0" />
                                <span>Ref: {savedRefCode}</span>
                              </div>
                            )}
                          </div>
                        ) : null}
                      </div>

                      <p className="mt-1 px-1 font-body text-[10.5px] text-[#6B7069]">
                        {msg.timeLabel}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div
                      className={cn(
                        "max-w-[82%] rounded-2xl rounded-tr-xs px-3.5 py-2.5 font-body text-[13px] leading-[1.55] shadow-xs",
                        theme.userBubbleBg,
                        theme.userBubbleText
                      )}
                    >
                      {msg.text}
                    </div>
                    <p className="mt-1 px-1 font-body text-[10px] text-[#6B7069]">
                      {msg.timeLabel}
                    </p>
                  </div>
                )
              )}

              {/* Live Typing Indicator */}
              {isTyping ? (
                <div className="flex items-center gap-2.5">
                  <BrandSquareCrest
                    brandKey={activeBrand}
                    logoUrl={
                      settings.chat_avatar_url ||
                      (typeof settings.metadata?.crest_logo_url === "string"
                        ? settings.metadata.crest_logo_url
                        : "") ||
                      settings.logo_url
                    }
                    alt={settings.clinic_name}
                    shape="circle"
                    size="xs"
                    className="border-[#DDDCD5] bg-white"
                  />
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-2xl rounded-tl-xs border bg-white px-4 py-3 shadow-xs",
                      theme.botBubbleBorder
                    )}
                    aria-label="Concierge is typing"
                  >
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6B7069]/60 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6B7069]/60 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6B7069]/60" />
                  </div>
                </div>
              ) : null}

              {/* Reference-Inspired Suggested Topics Pill Matrix */}
              {showTopics ? (
                <div className="pt-1">
                  <p
                    className={cn(
                      "mb-2 font-body text-[10px] font-bold uppercase tracking-[0.16em]",
                      theme.topicLabelColor
                    )}
                  >
                    Suggested Topics:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleTopicClick(topic)}
                        className={cn(
                          "focus-luxury inline-flex min-h-[36px] items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-left font-body text-[12px] font-medium text-[#262724] shadow-2xs transition-all",
                          theme.topicBorder,
                          theme.topicHoverBg
                        )}
                      >
                        <span>{topic.label}</span>
                        <AppIcon
                          name={topic.iconName}
                          className={cn("h-3.5 w-3.5 shrink-0", theme.topicIconColor)}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setShowTopics(true)}
                    className={cn(
                      "focus-luxury inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 font-body text-[11px] font-semibold transition-colors",
                      theme.topicBorder,
                      theme.topicLabelColor
                    )}
                  >
                    <AppIcon name="Sparkles" className="h-3 w-3" />
                    <span>Show Suggested Topics</span>
                  </button>

                  {mode === "phone" || mode === "name" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMode("chat");
                        setInput("");
                      }}
                      className="font-body text-[11px] font-medium text-[#6B7069] underline-offset-2 hover:text-[#262724] hover:underline"
                    >
                      Back to Q&amp;A
                    </button>
                  ) : null}
                </div>
              )}
            </div>

            {/* Bottom WhatsApp Direct Strip (matching reference layout) */}
            <div
              className={cn(
                "flex items-center justify-between gap-2 border-t px-4 py-2 font-body text-[12px]",
                theme.borderColor,
                theme.stripBg
              )}
            >
              <span className={cn("flex min-w-0 items-center gap-1.5 font-medium", theme.stripText)}>
                <SiWhatsapp className="h-3.5 w-3.5 shrink-0 text-[#1F8A4D]" aria-hidden />
                <span className="truncate">WhatsApp: {settings.phone_display}</span>
              </span>
              <a
                href={directChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "focus-luxury inline-flex shrink-0 items-center gap-1 font-semibold transition-colors",
                  theme.stripActionText
                )}
              >
                <span>Direct Chat</span>
                <AppIcon name="ArrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Composer Form */}
            {mode !== "confirm_dispatch" ? (
              <form
                onSubmit={handleSubmit}
                className={cn("border-t bg-white px-3.5 py-2.5", theme.borderColor)}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "flex min-w-0 flex-1 items-center rounded-full border bg-white px-4 py-1.5 transition-colors",
                      theme.borderColor,
                      theme.inputFocusBorder
                    )}
                  >
                    <input
                      ref={inputRef}
                      type={mode === "phone" ? "tel" : "text"}
                      inputMode={mode === "phone" ? "numeric" : "text"}
                      value={input}
                      onChange={(e) =>
                        setInput(
                          mode === "phone"
                            ? e.target.value.replace(/[^\d+\s-]/g, "")
                            : e.target.value
                        )
                      }
                      placeholder={
                        mode === "phone"
                          ? "Enter 10-digit mobile number…"
                          : mode === "name"
                            ? "Enter your full name…"
                            : "Type your question…"
                      }
                      maxLength={mode === "phone" ? 14 : mode === "name" ? 60 : 240}
                      autoComplete={mode === "phone" ? "tel" : mode === "name" ? "name" : "off"}
                      aria-label={
                        mode === "phone"
                          ? "Mobile number"
                          : mode === "name"
                            ? "Full name"
                            : "Ask a question"
                      }
                      className="min-w-0 flex-1 border-0 bg-transparent py-1 font-body text-[13.5px] text-[#262724] outline-none placeholder:text-[#6B7069]/70"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    aria-label="Send message"
                    className={cn(
                      "focus-luxury inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-4 font-body text-[12.5px] font-semibold transition-all disabled:opacity-45",
                      theme.sendButtonBg,
                      theme.sendButtonText
                    )}
                  >
                    <span>Send</span>
                    <AppIcon name="Send" className="h-3.5 w-3.5" />
                  </button>
                </div>

                {mode === "phone" && input.trim() && !phoneCheck?.valid ? (
                  <p className="mt-1.5 px-2 font-body text-[11px] text-rose-700">
                    {phoneCheck?.error}
                  </p>
                ) : null}
              </form>
            ) : (
              <div
                className={cn(
                  "flex items-center justify-between border-t bg-white px-4 py-2.5",
                  theme.borderColor
                )}
              >
                <span className="font-body text-[11.5px] text-[#6B7069]">
                  Need to ask another question?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode("chat");
                    setShowTopics(true);
                  }}
                  className={cn(
                    "font-body text-[11.5px] font-semibold underline-offset-2 hover:underline",
                    theme.topicLabelColor
                  )}
                >
                  Continue Chatting
                </button>
              </div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating WhatsApp Concierge Launcher Button */}
      <motion.button
        type="button"
        aria-label={open ? "Close WhatsApp chat" : `Open WhatsApp chat for ${brandMeta.label}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        initial={false}
        whileHover={reduceMotion ? undefined : { scale: 1.05 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className={cn(
          "focus-luxury fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] right-3.5 z-[55] inline-flex h-12 w-12 items-center justify-center rounded-full border text-white sm:bottom-5 sm:right-5 sm:h-14 sm:w-14",
          theme.launcherBg,
          theme.launcherRing
        )}
      >
        {open ? (
          <AppIcon name="X" className="h-5 w-5 sm:h-6 sm:w-6" />
        ) : (
          <div className="relative flex items-center justify-center">
            <SiWhatsapp className="h-5 w-5 text-white sm:h-6 sm:w-6" aria-hidden />
            <span
              className={cn(
                "absolute -right-2 -top-2 h-2.5 w-2.5 rounded-full border-2 bg-[#25D366] sm:-right-2.5 sm:-top-2.5 sm:h-3 sm:w-3",
                theme.statusDotRing
              )}
              aria-hidden
            />
          </div>
        )}
      </motion.button>
    </>
  );
}
