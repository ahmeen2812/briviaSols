"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  Check,
  ChevronRight,
  Copy,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";
import { SITE_CONTACT } from "@/config/siteContact";
import { useIsomorphicLayoutEffect } from "@/components/shared/useIsomorphicLayoutEffect";
import {
  animateContactDockState,
  initContactDockSetup,
} from "./contactDockAnimations";

type ChannelKey = "whatsapp" | "email" | "phone";
type PanelMode = "channels" | "ai";

interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "What services do you offer?",
  "Tell me about your products",
  "How do I book a call?",
] as const;

const RAIL_CHANNELS: readonly {
  readonly key: ChannelKey;
  readonly label: string;
  readonly Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "whatsapp", label: "Chat on WhatsApp", Icon: MessageCircle },
  { key: "email", label: "Email Brivya Solutions", Icon: Mail },
  { key: "phone", label: "Call Brivya Solutions", Icon: PhoneCall },
];

export const FloatingContactDock: React.FC = () => {
  const { channels } = SITE_CONTACT;

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTouchTimeRef = useRef<number>(0);
  const hasOpenedOnceRef = useRef(false);
  const msgIdRef = useRef(0);

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedChannel, setHighlightedChannel] = useState<ChannelKey | null>(null);
  const [panelMode, setPanelMode] = useState<PanelMode>("channels");
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  // AI Assistant conversation state
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm the Brivya Solutions assistant. Ask me about our services, portfolio, 6 digital products, or booking a consultation.",
    },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const sanitizeTel = channels.phone.replace(/[^\d+]/g, "");
  const whatsappDigits = channels.whatsapp.replace(/[^\d]/g, "");
  const whatsappHref =
    channels.chatUrl ||
    `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      "Hello Brivya Solutions, I'd like to discuss a project."
    )}`;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDock = useCallback(
    (channel?: ChannelKey) => {
      clearCloseTimer();
      if (channel) setHighlightedChannel(channel);
      setIsOpen(true);
    },
    [clearCloseTimer]
  );

  const handleHoverEnter = useCallback(
    (channel?: ChannelKey) => {
      if (Date.now() - lastTouchTimeRef.current < 700) return;
      openDock(channel);
    },
    [openDock]
  );

  const scheduleClose = useCallback(() => {
    if (Date.now() - lastTouchTimeRef.current < 700) return;
    if (panelMode === "ai") return;

    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setHighlightedChannel(null);
    }, 160);
  }, [clearCloseTimer, panelMode]);

  const forceClose = useCallback(() => {
    clearCloseTimer();
    setIsOpen(false);
    setHighlightedChannel(null);
    setPanelMode("channels");
  }, [clearCloseTimer]);

  useIsomorphicLayoutEffect(() => {
    const tween = initContactDockSetup(railRef.current, panelRef.current);
    return () => {
      tween?.kill();
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  useEffect(() => {
    if (isOpen) {
      hasOpenedOnceRef.current = true;
    } else if (!hasOpenedOnceRef.current) {
      return;
    }

    const tl = animateContactDockState(
      {
        rail: railRef.current,
        panel: panelRef.current,
        items: itemRefs.current,
        footer: footerRef.current,
      },
      isOpen
    );

    return () => {
      tl?.kill();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") forceClose();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        forceClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen, forceClose]);

  useEffect(() => {
    if (panelMode === "ai") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, panelMode]);

  const handleCopy = async (key: "email" | "phone", value: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const sendAiMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isAiLoading) return;

    const userMsg: AssistantMessage = {
      id: `user-${++msgIdRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setAiInput("");
    setIsAiLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${++msgIdRef.current}`,
          role: "assistant",
          content:
            data.reply ||
            `Reach us anytime at ${channels.email} or via /start-project.`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${++msgIdRef.current}`,
          role: "assistant",
          content: `Connection interrupted. Please email ${channels.email} or message us on WhatsApp directly.`,
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleRailClick = (key: ChannelKey) => {
    openDock(key);
    setPanelMode("channels");
  };

  return (
    <aside
      ref={wrapperRef}
      aria-label="Direct Contact Channels"
      className="fixed right-0 top-[56%] -translate-y-1/2 z-[35] pointer-events-none select-none print:hidden"
    >
      {/* =================================================================== */}
      {/* COLLAPSED RIGHT-EDGE STUDIO BLADE (Solid White + Cobalt Accent)     */}
      {/* =================================================================== */}
      <div
        ref={railRef}
        onTouchStart={() => {
          lastTouchTimeRef.current = Date.now();
        }}
        onMouseEnter={() => handleHoverEnter()}
        onMouseLeave={scheduleClose}
        className="pointer-events-auto relative z-10 flex flex-col items-center rounded-l-2xl border border-r-0 border-[#CBD8E8] bg-white py-2 px-1.5 shadow-[0_16px_30px_-6px_rgba(6,22,44,0.28),-8px_10px_22px_-8px_rgba(6,22,44,0.16)]"
      >
        <div className="flex flex-col items-center divide-y divide-[#EBF0F6]">
          {RAIL_CHANNELS.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              onMouseEnter={() => handleHoverEnter(key)}
              onFocus={() => openDock(key)}
              onClick={() => handleRailClick(key)}
              className="group relative flex h-11 w-10 cursor-pointer items-center justify-center rounded-xl text-[#06162C] transition-colors duration-200 hover:bg-[#0A5FD7] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7]"
            >
              <Icon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* EXPANDED SOLID-THEME CONTACT CARD                                   */}
      {/* =================================================================== */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 z-20">
        <div
          ref={panelRef}
          onTouchStart={() => {
            lastTouchTimeRef.current = Date.now();
          }}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          className="invisible w-[min(calc(100vw-24px),340px)] overflow-hidden rounded-l-2xl border border-r-0 border-[#CFDCEB] bg-white text-[#06162C] shadow-[-18px_22px_52px_-14px_rgba(6,22,44,0.20)]"
        >
          {panelMode === "channels" ? (
            <>
              {/* 3 Classic Contact Options: WhatsApp Chat, Email, Call */}
              <div className="divide-y divide-[#EEF2F7] px-2.5 py-2">
                {/* 01 · Chat with us (WhatsApp) */}
                <div
                  ref={(el) => {
                    itemRefs.current[0] = el;
                  }}
                  onMouseEnter={() => setHighlightedChannel("whatsapp")}
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 transition-colors duration-150 ${
                      highlightedChannel === "whatsapp"
                        ? "bg-[#F4F7FC]"
                        : "hover:bg-[#F4F7FC]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
                          highlightedChannel === "whatsapp"
                            ? "border-[#0A5FD7] bg-[#0A5FD7] text-white"
                            : "border-[#DCE5F2] bg-[#F4F7FC] text-[#06162C] group-hover:border-[#0A5FD7] group-hover:bg-[#0A5FD7] group-hover:text-white"
                        }`}
                      >
                        <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-sans text-[13.5px] font-semibold text-[#06162C]">
                          Chat with us
                        </span>
                        <span className="block truncate font-sans text-[11.5px] text-[#5B6B82]">
                          WhatsApp direct messaging
                        </span>
                      </div>
                    </div>

                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[#8998AD] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0A5FD7]"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* 02 · Contact Us (Email) */}
                <div
                  ref={(el) => {
                    itemRefs.current[1] = el;
                  }}
                  onMouseEnter={() => setHighlightedChannel("email")}
                >
                  <div
                    className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-3 transition-colors duration-150 ${
                      highlightedChannel === "email"
                        ? "bg-[#F4F7FC]"
                        : "hover:bg-[#F4F7FC]"
                    }`}
                  >
                    <a
                      href={`mailto:${channels.email}`}
                      className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
                          highlightedChannel === "email"
                            ? "border-[#0A5FD7] bg-[#0A5FD7] text-white"
                            : "border-[#DCE5F2] bg-[#F4F7FC] text-[#06162C] group-hover:border-[#0A5FD7] group-hover:bg-[#0A5FD7] group-hover:text-white"
                        }`}
                      >
                        <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-sans text-[13.5px] font-semibold text-[#06162C]">
                          Contact Us
                        </span>
                        <span className="block truncate font-sans text-[11.5px] text-[#5B6B82]">
                          {channels.email}
                        </span>
                      </div>
                    </a>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => handleCopy("email", channels.email, e)}
                        aria-label="Copy email address"
                        title="Copy email address"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#DCE5F2] bg-white text-[#5B6B82] transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
                      >
                        {copiedKey === "email" ? (
                          <Check className="h-3.5 w-3.5 text-[#0A5FD7]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <a
                        href={`mailto:${channels.email}`}
                        aria-label={`Email ${channels.email}`}
                        className="inline-flex h-7 w-7 items-center justify-center text-[#8998AD] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0A5FD7]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* 03 · Phone Call */}
                <div
                  ref={(el) => {
                    itemRefs.current[2] = el;
                  }}
                  onMouseEnter={() => setHighlightedChannel("phone")}
                >
                  <div
                    className={`group flex items-center justify-between gap-2 rounded-xl px-3 py-3 transition-colors duration-150 ${
                      highlightedChannel === "phone"
                        ? "bg-[#F4F7FC]"
                        : "hover:bg-[#F4F7FC]"
                    }`}
                  >
                    <a
                      href={`tel:${sanitizeTel}`}
                      className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-150 ${
                          highlightedChannel === "phone"
                            ? "border-[#0A5FD7] bg-[#0A5FD7] text-white"
                            : "border-[#DCE5F2] bg-[#F4F7FC] text-[#06162C] group-hover:border-[#0A5FD7] group-hover:bg-[#0A5FD7] group-hover:text-white"
                        }`}
                      >
                        <PhoneCall className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-sans text-[13.5px] font-semibold tabular-nums text-[#06162C]">
                          {channels.phone}
                        </span>
                        <span className="block truncate font-sans text-[11.5px] text-[#5B6B82]">
                          Call studio directly
                        </span>
                      </div>
                    </a>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => handleCopy("phone", channels.phone, e)}
                        aria-label="Copy phone number"
                        title="Copy phone number"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#DCE5F2] bg-white text-[#5B6B82] transition-colors hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
                      >
                        {copiedKey === "phone" ? (
                          <Check className="h-3.5 w-3.5 text-[#0A5FD7]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <a
                        href={`tel:${sanitizeTel}`}
                        aria-label={`Call ${channels.phone}`}
                        className="inline-flex h-7 w-7 items-center justify-center text-[#8998AD] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0A5FD7]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Strip — Solid Brivya Ink CTA for AI Assistant */}
              <div ref={footerRef} className="border-t border-[#E2EAF4]">
                <button
                  type="button"
                  onClick={() => setPanelMode("ai")}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3 bg-[#06162C] px-4 py-3.5 text-left text-white transition-colors duration-200 hover:bg-[#0A5FD7]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/12 text-white">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-sans text-[13px] font-semibold text-white">
                        Chat with AI Assistant
                      </span>
                      <span className="block truncate font-sans text-[11px] text-[#C8D6EA]">
                        Instant answers about Brivya
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-white/80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </>
          ) : (
            /* AI Assistant Chat Panel (Solid Crisp White & Ink) */
            <div className="flex flex-col bg-white">
              <div className="flex items-center justify-between border-b border-[#E6EDF6] bg-[#06162C] px-4 py-3 text-white">
                <button
                  type="button"
                  onClick={() => setPanelMode("channels")}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[12px] font-medium text-[#D6E3F4] transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-white" aria-hidden="true" />
                  <span className="font-sans text-[13px] font-semibold text-white">
                    Brivya Assistant
                  </span>
                </div>
              </div>

              <div className="max-h-[245px] min-h-[195px] space-y-2.5 overflow-y-auto px-3.5 py-3 select-text">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 font-sans text-[12.5px] leading-[1.5] ${
                        msg.role === "user"
                          ? "bg-[#0A5FD7] text-white"
                          : "border border-[#DCE5F2] bg-[#F4F7FC] text-[#06162C]"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isAiLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] px-3 py-2 font-sans text-[12px] text-[#5B6B82]">
                      Thinking...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-1.5 border-t border-[#EEF2F7] px-3.5 py-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendAiMessage(prompt)}
                      className="cursor-pointer rounded-full border border-[#D3DFEE] bg-[#F4F7FC] px-2.5 py-1 font-sans text-[11px] font-medium text-[#06162C] transition-colors hover:border-[#0A5FD7] hover:bg-[#0A5FD7] hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendAiMessage(aiInput);
                }}
                className="flex items-center gap-2 border-t border-[#E6EDF6] bg-[#F9FBFE] px-3 py-2.5"
              >
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Ask about services, products, calls..."
                  aria-label="Ask Brivya AI Assistant"
                  className="min-w-0 flex-1 rounded-lg border border-[#CFDCEB] bg-white px-3 py-2 font-sans text-[12.5px] text-[#06162C] placeholder:text-[#7D8EA5] focus:border-[#0A5FD7] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isAiLoading || !aiInput.trim()}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#06162C] text-white transition-colors hover:bg-[#0A5FD7] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
