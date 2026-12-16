import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { SocialLinksRow } from "@/components/about/SocialLinksRow";
import { teamMembers } from "@/config/team";
import { SITE_CONTACT } from "@/config/siteContact";
import { resolveAvailablePublicImages } from "@/lib/teamMedia";
import { buildCeoProfilePageJsonLd } from "@/lib/seoSchema";

const ceo = teamMembers.find((member) => member.id === "ahmed-toqeer-r");

export const metadata: Metadata = {
  title: "Ahmed Touqeer Raan — Founder & CEO | Brivya Solutions",
  description:
    "Official leadership profile of Ahmed Touqeer Raan (Ahmed Touqeer / Touqeer Raan), Founder & Chief Executive Officer (CEO) of Brivya Solutions — specializing in full-stack & frontend engineering, MERN stack, AI agents, AI automation, and Google & Microsoft add-ons.",
  keywords: [
    "Ahmed Touqeer Raan",
    "Ahmed Touqeer",
    "Touqeer Raan",
    "Ahmed Raan",
    "Ahmed",
    "Ahmed Toqeer Raan",
    "Ahmed Touqeer Raan CEO",
    "Ahmed Touqeer Raan Brivya Solutions",
    "Brivya Solutions CEO",
    "Ahmed Touqeer Raan Full-Stack Developer",
    "Ahmed Touqeer Raan AI Agents",
  ],
  alternates: {
    canonical: "/leadership/ahmed-touqeer-raan",
  },
  openGraph: {
    type: "profile",
    firstName: "Ahmed",
    lastName: "Touqeer Raan",
    username: "ahmedtouqeerr",
    title: "Ahmed Touqeer Raan — Founder & CEO of Brivya Solutions",
    description:
      "Founder & Chief Executive Officer (CEO) of Brivya Solutions — software architect building SaaS platforms, AI automation workflows, and Google & Microsoft Workspace extensions.",
    url: "/leadership/ahmed-touqeer-raan",
    images: [
      {
        url: "/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg",
        width: 1200,
        height: 1600,
        alt: "Ahmed Touqeer Raan, Founder and CEO of Brivya Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@brivyasolutions",
    creator: "@ahmedtouqeerr",
    title: "Ahmed Touqeer Raan — Founder & CEO | Brivya Solutions",
    description:
      "Official profile of Ahmed Touqeer Raan, Founder & Chief Executive Officer of Brivya Solutions.",
    images: ["/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"],
  },
  other: {
    thumbnail:
      "https://www.brivyasols.live/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg",
  },
};

export default function AhmedTouqeerRaanProfilePage() {
  if (!ceo) {
    notFound();
  }

  const availableImages = resolveAvailablePublicImages([ceo.image]);
  const hasImage = Boolean(availableImages[ceo.image]);
  const profileJsonLd = buildCeoProfilePageJsonLd();

  return (
    <div className="relative w-full overflow-x-clip bg-[#F4F7FC] text-[#06162C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]"
        >
          <Link href="/" className="transition-colors hover:text-[#0A5FD7]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/about" className="transition-colors hover:text-[#0A5FD7]">
            About &amp; Leadership
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#06162C]">{ceo.name}</span>
        </nav>

        {/* Main Editorial Profile Card */}
        <article className="rounded-3xl border border-[#DCE5F2] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-24px_rgba(7,54,109,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Portrait & Official Social Profiles Column */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <figure className="w-full max-w-[380px]">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl border border-[#DCE5F2] bg-[#F8FAFC]">
                  {hasImage ? (
                    <Image
                      src={ceo.image}
                      alt={ceo.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 380px"
                      className="object-contain object-center"
                      style={{ objectPosition: ceo.imagePosition }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-sans text-3xl font-bold text-[#0A5FD7]">
                      ATR
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 text-center font-mono text-[11px] text-[#64748B]">
                  Ahmed Touqeer Raan — Founder &amp; CEO of Brivya Solutions
                </figcaption>
              </figure>

              <div className="mt-5 w-full max-w-[380px] rounded-2xl border border-[#E2EAF4] bg-[#F8FAFC] p-5">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0A5FD7]">
                  Official Social Profiles
                </p>
                <p className="mt-1 font-sans text-xs text-[#64748B]">
                  Connect with {ceo.name} across official social channels.
                </p>
                <div className="mt-3">
                  <SocialLinksRow
                    memberName={ceo.name}
                    socials={ceo.socials}
                    variant="modal"
                  />
                </div>
              </div>

              {ceo.socials.portfolio.enabled && ceo.socials.portfolio.url ? (
                <div className="mt-4 w-full max-w-[380px] rounded-2xl border border-[#DCE5F2] bg-[#F8FAFC] p-5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0A5FD7]">
                    Official Personal Website &amp; Portfolio
                  </p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#64748B]">
                    Explore software engineering projects, architecture case studies, and personal profile by {ceo.name}:
                  </p>
                  <a
                    href={ceo.socials.portfolio.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold text-[#0A5FD7] hover:underline break-all"
                  >
                    <span>{ceo.socials.portfolio.url}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : null}
            </div>

            {/* Executive Biography & Credentials Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="inline-flex items-center rounded-full border border-[#DCE5F2] bg-[#EEF4FC] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A5FD7]">
                Executive Leadership · Brivya Solutions
              </span>

              <h1 className="mt-4 font-sans text-[34px] sm:text-[44px] lg:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-[#06162C]">
                {ceo.name}
              </h1>

              <p className="mt-2 font-sans text-[16px] sm:text-[18px] font-semibold text-[#0A5FD7]">
                {ceo.role}
              </p>

              <p className="mt-1.5 font-mono text-[12px] text-[#64748B]">
                {ceo.experience} · {SITE_CONTACT.companyName}
              </p>

              <div className="mt-6 space-y-4 font-sans text-[15.5px] leading-[1.75] text-[#3F3F46]">
                {ceo.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              {/* Core Engineering & Leadership Domains */}
              <div className="mt-7 w-full border-t border-[#E2EAF4] pt-6">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  Core Engineering &amp; Leadership Focus
                </h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {ceo.highlightTerms.map((term) => (
                    <span
                      key={term}
                      className="rounded-full border border-[#DCE5F2] bg-[#F6F9FD] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#06162C]"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2 rounded-full bg-[#06162C] px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#0A5FD7]"
                >
                  <span>Start a Project With Us</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-5 py-3 font-sans text-sm font-semibold text-[#06162C] transition-colors hover:border-[#0A5FD7]/50 hover:text-[#0A5FD7]"
                >
                  <span>Explore Selected Work</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3 font-sans text-sm font-medium text-[#4C5D73] transition-colors hover:text-[#0A5FD7]"
                >
                  <span>← Meet Full Team</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* AI & Search-Readable Executive Summary */}
        <section
          aria-labelledby="executive-summary-heading"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-7">
            <h2
              id="executive-summary-heading"
              className="font-sans text-lg font-bold text-[#06162C]"
            >
              Leadership &amp; Engineering Responsibility
            </h2>
            <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#4C5D73]">
              Ahmed Touqeer Raan founded {SITE_CONTACT.companyName} in {SITE_CONTACT.presence.primaryLocation} and serves as Chief Executive Officer alongside Co-Founder &amp; COO Aqsa Imran, overseeing software architecture, custom Next.js and MERN platforms, AI agents, workflow automation, and Workspace extensions for international clients.
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-7">
            <h2 className="font-sans text-lg font-bold text-[#06162C]">
              About {SITE_CONTACT.companyName}
            </h2>
            <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#4C5D73]">
              Headquartered in {SITE_CONTACT.presence.operatingHubs} ({SITE_CONTACT.presence.businessHours}), {SITE_CONTACT.companyName} delivers Web Development, Google Ads, Meta Ads, AI &amp; Business Automation, Cloud Solutions, Microsoft Office Add-ins, and Google Workspace Add-ons. Contact{" "}
              <a
                href={`mailto:${SITE_CONTACT.channels.email}`}
                className="font-medium text-[#0A5FD7] hover:underline"
              >
                {SITE_CONTACT.channels.email}
              </a>{" "}
              or{" "}
              <a
                href={`tel:${SITE_CONTACT.channels.phone.replace(/\s+/g, "")}`}
                className="font-medium text-[#0A5FD7] hover:underline"
              >
                {SITE_CONTACT.channels.phone}
              </a>
              .
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
