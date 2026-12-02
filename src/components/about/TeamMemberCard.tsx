"use client";

import React, { useRef, forwardRef } from "react";
import { TeamMember, getActiveSocialLinks } from "@/config/team";
import { TeamImageFrame } from "./TeamImageFrame";
import { SocialLinksRow } from "./SocialLinksRow";
import { ModalFlipOriginRect } from "./animations/aboutAnimations";

export interface TeamCardScrollTargets {
  photoFrame: HTMLElement | null;
  caption: HTMLElement | null;
  divider: HTMLElement | null;
}

export interface TeamMemberCardProps {
  readonly member: TeamMember;
  readonly variant: "leadership" | "employee";
  readonly isImageAvailable: boolean;
  readonly onSelect: (
    member: TeamMember,
    triggerEl: HTMLElement | null,
    originRect: ModalFlipOriginRect | null
  ) => void;
  readonly registerScrollTargets?: (targets: TeamCardScrollTargets) => void;
  readonly priority?: boolean;
  readonly portraitBoxClassName?: string;
  readonly fitMode?: "contain" | "cover";
  readonly elevatedCard?: boolean;
}

export const TeamMemberCard = forwardRef<HTMLElement, TeamMemberCardProps>(
  (
    {
      member,
      variant,
      isImageAvailable,
      onSelect,
      registerScrollTargets,
      priority = false,
      portraitBoxClassName = "aspect-[4/5]",
      fitMode = "contain",
      elevatedCard = false,
    },
    ref
  ) => {
    const portraitBoxRef = useRef<HTMLDivElement | null>(null);
    const captionRef = useRef<HTMLDivElement | null>(null);
    const dividerRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);

    const activeSocials = getActiveSocialLinks(member.socials, member.cardSocialPlatforms);
    const hasSocials = activeSocials.length > 0;
    const isLeadership = variant === "leadership";

    const notifyTargets = () => {
      if (registerScrollTargets) {
        registerScrollTargets({
          photoFrame: portraitBoxRef.current,
          caption: captionRef.current,
          divider: dividerRef.current,
        });
      }
    };

    const handleTriggerClick = () => {
      const rect = portraitBoxRef.current?.getBoundingClientRect();
      const originRect: ModalFlipOriginRect | null = rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null;
      onSelect(member, triggerRef.current, originRect);
    };

    return (
      <article
        ref={ref}
        className={`group/card relative flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 will-change-transform ${
          elevatedCard
            ? "h-full rounded-2xl border border-[#DCE5F2] bg-[#F9FBFE] p-4 sm:p-5 hover:border-[#0A5FD7]/45 hover:shadow-[0_16px_38px_-18px_rgba(6,22,44,0.14)]"
            : ""
        }`}
      >
        {/* Portrait Frame (stretches cleanly when inside an equal-height row) */}
        <div
          ref={(el) => {
            portraitBoxRef.current = el;
            notifyTargets();
          }}
          className={`relative w-full ${portraitBoxClassName} overflow-hidden rounded-[8px] bg-[#EEF2F7] will-change-transform`}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={handleTriggerClick}
            aria-label={`Open full profile for ${member.name}, ${member.role}`}
            className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7] focus-visible:ring-inset active:scale-[0.99] transition-transform duration-200"
          >
            <TeamImageFrame
              src={member.image}
              alt={member.imageAlt}
              variant="portrait"
              fitMode={fitMode}
              objectPosition={member.imagePosition || "50% 20%"}
              memberName={member.name}
              isAvailable={isImageAvailable}
              priority={priority}
              sizes={
                isLeadership
                  ? "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 420px"
                  : "(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 320px"
              }
              imageClassName="group-hover/card:scale-[1.035] transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />

            {/* Restrained Dark Overlay Reveal on Hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06162C]/35 via-transparent to-transparent opacity-0 transition-opacity duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:opacity-100 group-focus-within/card:opacity-100"
            />
          </button>
        </div>

        {/* Clean Unboxed Editorial Caption */}
        <div
          ref={(el) => {
            captionRef.current = el;
            notifyTargets();
          }}
          className="pt-3.5 pb-1 shrink-0 will-change-transform"
        >
          <button
            type="button"
            onClick={handleTriggerClick}
            aria-label={`View profile for ${member.name}`}
            className="w-full text-left flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7] rounded-xs"
          >
            <div className="min-w-0 flex-1">
              <h3
                className={`font-sans font-semibold tracking-[-0.018em] text-[#18181B] transition-colors duration-200 group-hover/card:text-[#0A5FD7] truncate ${
                  isLeadership
                    ? "text-[17.5px] sm:text-[19px] leading-[1.28]"
                    : "text-[15px] sm:text-[16px] leading-[1.3]"
                }`}
              >
                {member.name}
              </h3>
              <p
                className={`mt-0.5 font-sans text-[#52525B] leading-[1.45] line-clamp-2 ${
                  elevatedCard ? "min-h-[2.9em]" : ""
                } ${
                  isLeadership ? "text-[13px] sm:text-[13.5px]" : "text-[12px] sm:text-[12.5px]"
                }`}
              >
                {member.role}
              </p>
            </div>

            {/* Subtle Profile-View Micro Indicator */}
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] transition-colors duration-200 group-hover/card:text-[#0A5FD7] shrink-0"
            >
              <span className="hidden sm:inline">View</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
              </svg>
            </span>
          </button>

          {/* Single Centered Social Links Row (no duplicate overlay icons) */}
          {hasSocials && (
            <div className="mt-3.5 pt-3 border-t border-[#18181B]/8 flex justify-center">
              <SocialLinksRow
                memberName={member.name}
                socials={member.socials}
                allowedPlatforms={member.cardSocialPlatforms}
                variant="modal"
                centered
                className="gap-2.5"
              />
            </div>
          )}

          {/* Thin Horizontal Bottom Separator */}
          <div
            ref={(el) => {
              dividerRef.current = el;
              notifyTargets();
            }}
            aria-hidden="true"
            className="mt-3.5 h-[1px] w-full bg-[#18181B]/14 origin-left transition-colors duration-300 group-hover/card:bg-[#0A5FD7]/50 will-change-transform"
          />
        </div>
      </article>
    );
  }
);

TeamMemberCard.displayName = "TeamMemberCard";
