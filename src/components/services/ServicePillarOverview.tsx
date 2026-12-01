import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServicePillar } from "@/config/servicesMegaMenu";
import { Footer } from "@/components/footer";

interface ServicePillarOverviewProps {
  readonly pillar: ServicePillar;
}

export const ServicePillarOverview: React.FC<ServicePillarOverviewProps> = ({
  pillar,
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-[#F4F7FC] text-[#06162C]">
      {/* Architectural Pillar Hero */}
      <section className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="max-w-[780px]">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A5FD7]">
            <span>{pillar.index}</span>
            <span aria-hidden="true">·</span>
            <span>{pillar.subtitle}</span>
          </div>

          <h1 className="mt-3 font-sans text-[34px] sm:text-[46px] md:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[#06162C]">
            {pillar.title}
          </h1>

          <p className="mt-4 font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[64ch]">
            {pillar.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={pillar.contextualCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#06162C] px-6 py-3 font-sans text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#0A5FD7]"
            >
              <span>{pillar.contextualCta.actionText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/work`}
              className="inline-flex items-center gap-2 rounded-full border border-[#CBD8E8] bg-white px-5 py-3 font-sans text-[14px] font-semibold text-[#06162C] transition-colors duration-200 hover:border-[#0A5FD7] hover:text-[#0A5FD7]"
            >
              <span>Explore Work Archive</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Sub-Services Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {pillar.subServices.map((sub, idx) => (
            <Link
              key={sub.id}
              href={sub.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A5FD7]/50 hover:shadow-[0_18px_40px_-20px_rgba(6,22,44,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0A5FD7]">
                    {pillar.index}.{String(idx + 1).padStart(2, "0")}
                  </span>
                  {sub.badge && (
                    <span className="rounded-full border border-[#DCE5F2] bg-[#F4F7FC] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#06162C]">
                      {sub.badge}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-sans text-[19px] font-bold tracking-[-0.015em] text-[#06162C] transition-colors group-hover:text-[#0A5FD7]">
                  {sub.title}
                </h2>

                <p className="mt-2 font-sans text-[14px] leading-[1.6] text-[#475569]">
                  {sub.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 font-sans text-[13px] font-semibold text-[#0A5FD7]">
                <span>Explore capability</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};
