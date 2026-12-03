"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { TeamMember, ABOUT_CONTENT } from "@/config/team";
import { LeadershipFounderCard } from "./LeadershipFounderCard";
import { TeamMemberCard } from "./TeamMemberCard";
import {
  initLeadershipHeaderReveal,
  ModalFlipOriginRect,
} from "./animations/aboutAnimations";
import styles from "./about.module.css";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface LeadershipSectionProps {
  readonly members: readonly TeamMember[];
  readonly teamMembersList?: readonly TeamMember[];
  readonly availableImages: Record<string, boolean>;
  readonly onSelectMember: (
    member: TeamMember,
    triggerEl: HTMLElement | null,
    originRect: ModalFlipOriginRect | null
  ) => void;
}

const COFOUNDER_PORTRAIT_HEIGHT = "h-[310px] sm:h-[320px] lg:h-[330px]";
const TEAM_CARD_STRETCH_PORTRAIT = "min-h-[310px] sm:min-h-[340px] flex-1";
const TEAM_ROW3_PORTRAIT_HEIGHT = "h-[340px] sm:h-[370px] lg:h-[390px]";

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({
  members,
  teamMembersList = [],
  availableImages,
  onSelectMember,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!sectionRef.current || members.length === 0) return;

    const ctx = initLeadershipHeaderReveal({
      section: sectionRef.current,
      header: headerRef.current,
      divider: dividerRef.current,
    });

    return () => {
      ctx.revert();
    };
  }, [members.length]);

  if (members.length === 0) {
    return null;
  }

  const ceo = members[0];
  const coFounder = members[1];
  const rightSideTeam = teamMembersList.slice(0, 2);
  const continuationTeam = teamMembersList.slice(2);

  return (
    <section
      id="about-leadership"
      ref={sectionRef}
      aria-labelledby="about-leadership-heading"
      className="relative w-full scroll-mt-24 bg-[#FFFFFF] pt-14 sm:pt-20 pb-14 sm:pb-20 select-none"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 md:px-8">
        {/* Editorial Section Heading */}
        <div
          ref={headerRef}
          className="mb-10 sm:mb-14 flex flex-col items-center text-center will-change-transform"
        >
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#0A5FD7]">
            {ABOUT_CONTENT.sections.leadershipEyebrow}
          </span>
          <h2
            id="about-leadership-heading"
            className={`${styles.editorialSerif} mt-2 text-[32px] sm:text-[42px] md:text-[48px] font-medium tracking-[-0.02em] leading-[1.1] text-[#18181B]`}
          >
            {ABOUT_CONTENT.sections.leadershipHeading}
          </h2>
          <div
            ref={dividerRef}
            aria-hidden="true"
            className="mt-4 h-[1px] w-16 bg-[#0A5FD7]/35"
          />
        </div>

        {/* ================================================================= */}
        {/* TIER 01 — CEO SPOTLIGHT (Solo Row, Bold Sans "Our CEO" Typography) */}
        {/* ================================================================= */}
        {ceo && (
          <div className="mx-auto max-w-[1160px] grid grid-cols-1 md:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-14">
            <div className="md:col-span-6 lg:col-span-5 flex justify-center md:justify-start">
              <div className="w-full max-w-[400px] sm:max-w-[420px]">
                <LeadershipFounderCard
                  member={ceo}
                  index={0}
                  isImageAvailable={Boolean(availableImages[ceo.image])}
                  onSelect={onSelectMember}
                  priority
                />
              </div>
            </div>

            <div className="md:col-span-6 lg:col-span-7 flex flex-col items-start text-left max-w-[580px] mx-auto md:mx-0">
              <span className="font-sans text-[20px] sm:text-[24px] lg:text-[26px] font-extrabold tracking-[-0.02em] text-[#0A5FD7]">
                Our CEO
              </span>

              <h3 className="mt-1.5 font-sans text-[34px] sm:text-[42px] lg:text-[46px] font-bold tracking-[-0.025em] leading-[1.08] text-[#111827]">
                {ceo.name}
              </h3>

              <p className="mt-1.5 font-sans text-[14.5px] sm:text-[15.5px] font-semibold text-[#0A5FD7]">
                {ceo.role}
              </p>

              <p className="mt-4 font-sans text-[15px] sm:text-[16px] leading-[1.7] text-[#3F3F46]">
                {ceo.bio[0]}
              </p>

              {ceo.bio[1] && (
                <p className="mt-3 font-sans text-[14.5px] sm:text-[15px] leading-[1.68] text-[#52525B]">
                  {ceo.bio[1]}
                </p>
              )}

              {/* Core Leadership & Engineering Capability Buttons/Tags */}
              {ceo.highlightTerms.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {ceo.highlightTerms.map((term) => (
                    <span
                      key={term}
                      className="rounded-full border border-[#DCE5F2] bg-[#F6F9FD] px-3 py-1 font-mono text-[10.5px] font-medium text-[#06162C]"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    onSelectMember(ceo, e.currentTarget, {
                      left: rect.left,
                      top: rect.top,
                      width: rect.width,
                      height: rect.height,
                    });
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#06162C] bg-[#06162C] px-5 py-2.5 font-sans text-[13px] font-semibold text-white transition-colors duration-200 hover:border-[#0A5FD7] hover:bg-[#0A5FD7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7]"
                >
                  <span>View Full Profile</span>
                  <span aria-hidden="true">→</span>
                </button>

                <Link
                  href="/leadership/ahmed-touqeer-raan"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-[#F8FAFC] px-4 py-2.5 font-sans text-[13px] font-semibold text-[#06162C] transition-colors duration-200 hover:border-[#0A5FD7]/50 hover:bg-[#EEF4FC] hover:text-[#0A5FD7]"
                >
                  <span>CEO Bio &amp; Credentials</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TIER 02 — CO-FOUNDER (Left) + 2 SPECIALISTS (Right), EQUAL HEIGHT */}
        {/* ================================================================= */}
        {coFounder && (
          <div className="mt-14 pt-14 sm:mt-16 sm:pt-16 border-t border-[#18181B]/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {/* Left 6 Cols: Featured Co-Founder Card + Rich Narrative */}
              <div className="lg:col-span-6 rounded-2xl border border-[#DCE5F2] bg-[#F9FBFE] p-5 sm:p-6 flex items-center">
                <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-6">
                    <LeadershipFounderCard
                      member={coFounder}
                      index={1}
                      isImageAvailable={Boolean(availableImages[coFounder.image])}
                      onSelect={onSelectMember}
                      portraitBoxClassName={COFOUNDER_PORTRAIT_HEIGHT}
                      fitMode="cover"
                      priority
                    />
                  </div>

                  <div className="sm:col-span-6 flex flex-col items-start text-left pt-1">
                    <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A5FD7]">
                      Co-Founder & COO
                    </span>

                    <h3 className="mt-1.5 font-sans text-[24px] sm:text-[27px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#111827]">
                      {coFounder.name}
                    </h3>

                    <p className="mt-3 font-sans text-[13.5px] leading-[1.65] text-[#3F3F46]">
                      {coFounder.bio[0]}
                    </p>

                    {coFounder.bio[1] && (
                      <p className="mt-2.5 font-sans text-[13px] leading-[1.6] text-[#52525B]">
                        {coFounder.bio[1]}
                      </p>
                    )}

                    {coFounder.highlightTerms.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {coFounder.highlightTerms.slice(0, 4).map((term) => (
                          <span
                            key={term}
                            className="rounded-full border border-[#DCE5F2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#06162C]"
                          >
                            {term}
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        onSelectMember(coFounder, e.currentTarget, {
                          left: rect.left,
                          top: rect.top,
                          width: rect.width,
                          height: rect.height,
                        });
                      }}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#06162C] bg-[#06162C] px-4.5 py-2 font-sans text-[12.5px] font-semibold text-white transition-colors duration-200 hover:border-[#0A5FD7] hover:bg-[#0A5FD7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5FD7]"
                    >
                      <span>View Full Profile</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 6 Cols: Samavia Arshad + Raheela Ahsan matching Aqsa's exact outer card height */}
              {rightSideTeam.length > 0 && (
                <div className="lg:col-span-6 grid grid-cols-1 min-[440px]:grid-cols-2 gap-5 sm:gap-6 items-stretch">
                  {rightSideTeam.map((member) => (
                    <TeamMemberCard
                      key={member.id}
                      member={member}
                      variant="employee"
                      isImageAvailable={Boolean(availableImages[member.image])}
                      onSelect={onSelectMember}
                      portraitBoxClassName={TEAM_CARD_STRETCH_PORTRAIT}
                      fitMode="cover"
                      elevatedCard
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Tier 03: Mudassar Hussain & subsequent members cleanly below Co-Founder at matching card height */}
            {continuationTeam.length > 0 && (
              <div className="mt-8 sm:mt-10 grid grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
                {continuationTeam.map((member) => (
                  <TeamMemberCard
                    key={member.id}
                    member={member}
                    variant="employee"
                    isImageAvailable={Boolean(availableImages[member.image])}
                    onSelect={onSelectMember}
                    portraitBoxClassName={TEAM_ROW3_PORTRAIT_HEIGHT}
                    fitMode="cover"
                    elevatedCard
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
