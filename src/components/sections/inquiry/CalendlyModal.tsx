"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Cal, { getCalApi } from "@calcom/embed-react";

export interface CalendlyModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly calendlyUrl: string;
  readonly primaryColor?: string;
  readonly textColor?: string;
  readonly backgroundColor?: string;
}

/**
 * Extracts the Cal.com path ("username/event-slug") from a full Cal.com URL
 * or returns the relative slug directly if already formatted.
 */
function extractCalLink(urlOrSlug: string): string {
  try {
    const parsed = new URL(urlOrSlug);
    return parsed.pathname.replace(/^\/+|\/+$/g, "") || "brivia/brivia-solutions";
  } catch {
    return urlOrSlug.replace(/^\/+|\/+$/g, "") || "brivia/brivia-solutions";
  }
}

export const CalendlyModal: React.FC<CalendlyModalProps> = ({
  isOpen,
  onClose,
  calendlyUrl,
  primaryColor = "0a5fd7",
}) => {
  const [hasIframeLoaded, setHasIframeLoaded] = useState<boolean>(false);
  const [prevIsOpen, setPrevIsOpen] = useState<boolean>(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setHasIframeLoaded(false);
    }
  }

  const calLink = useMemo(() => extractCalLink(calendlyUrl), [calendlyUrl]);
  const brandHex = useMemo(
    () => `#${primaryColor.replace(/^#/, "")}`,
    [primaryColor]
  );

  // Handle escape key and lock body scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  // Configure Cal.com embed UI & readiness listener
  useEffect(() => {
    if (!isOpen) return;

    let isSubscribed = true;
    const fallbackTimer = setTimeout(() => {
      if (isSubscribed) setHasIframeLoaded(true);
    }, 1500);

    (async () => {
      try {
        const cal = await getCalApi({ namespace: "brivia-booking" });
        if (!isSubscribed) return;

        cal("ui", {
          theme: "light",
          layout: "month_view",
          hideEventTypeDetails: false,
          styles: {
            branding: {
              brandColor: brandHex,
            },
          },
        });

        cal("on", {
          action: "__iframeReady",
          callback: () => {
            if (isSubscribed) setHasIframeLoaded(true);
          },
        });
      } catch {
        if (isSubscribed) setHasIframeLoaded(true);
      }
    })();

    return () => {
      isSubscribed = false;
      clearTimeout(fallbackTimer);
    };
  }, [isOpen, brandHex]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Meeting Scheduling Dialog"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#06162C]/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-[1040px] h-[92vh] max-h-[780px] rounded-2xl sm:rounded-3xl border border-[#BACFE6] bg-white shadow-[0_24px_70px_-12px_rgba(6,22,44,0.4)] flex flex-col overflow-hidden select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 border-b border-[#BACFE6]/60 bg-gradient-to-r from-[#E1E7EF]/50 to-[#D8E2F0]/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#1675F8]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold text-[#0A5FD7] uppercase tracking-wider">
              30 Min Technical Session
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-sans text-xs sm:text-sm font-bold text-[#06162C]">
              Brivia Solutions
            </span>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling modal"
            className="group flex h-8 w-8 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-500 hover:text-[#06162C] hover:border-[#0A5FD7] hover:bg-slate-50 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7]"
          >
            <svg className="h-4 w-4 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body: Loading State & Cal.com Scheduler */}
        <div className="relative w-full flex-1 overflow-y-auto bg-white">
          {!hasIframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xs">
              <div className="relative flex h-12 w-12 items-center justify-center">
                <div className="absolute h-full w-full rounded-full border-2 border-[#E1E7EF] border-t-[#0A5FD7] animate-spin" />
                <span className="h-3 w-3 rounded-full bg-[#0A5FD7]" />
              </div>
              <span className="mt-4 font-sans text-xs font-semibold text-[#06162C]">
                Loading Live Calendar...
              </span>
              <span className="mt-1 font-mono text-[11px] text-[#64748B]">
                Connecting to Brivia Solutions schedule
              </span>
            </div>
          )}

          {/* Cal.com Inline Embed */}
          <Cal
            namespace="brivia-booking"
            calLink={calLink}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            config={{
              layout: "month_view",
              theme: "light",
            }}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
