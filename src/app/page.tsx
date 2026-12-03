import type { Metadata } from "next";
import { HeroSection } from "@/components/hero/HeroSection";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us/index";
import { ProjectResultsSection } from "@/components/sections/results";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title:
    "Brivya Solutions | Web Development, Google & Meta Ads, AI Automation & Add-ons",
  description:
    "Official site of Brivya Solutions (brivyasols.live) — founded by CEO Ahmed Touqeer Raan & COO Aqsa Imran. Custom websites & SaaS, Google & Meta Ads, AI automation, and Workspace add-ons.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Brivya Solutions | Web Development, Google & Meta Ads, AI Automation & Add-ons",
    description:
      "Official digital engineering & growth agency led by CEO Ahmed Touqeer Raan — building websites, SaaS platforms, AI workflows, and paid acquisition systems.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@brivyasolutions",
    creator: "@ahmedtouqeerr",
    title: "Brivya Solutions | Custom Websites, Ads & AI Automation",
    description:
      "Official digital engineering & growth agency led by Founder & CEO Ahmed Touqeer Raan.",
  },
};

export default function HomePage() {
  return (
    <div className="relative w-full overflow-hidden bg-[#FFFFFF]">
      {/* 1. Existing Hero Section */}
      <HeroSection />

      {/* 2. Why Work With Brivya (Three Cards) */}
      <WhyChooseUsSection />

      {/* 3. Delivery Record & Performance Metrics */}
      <ProjectResultsSection />

      {/* 4. Google + Trustpilot Trust Header & 3D Testimonial Carousel */}
      <TestimonialsSection />

      {/* 5. Refined Brivya Footer */}
      <Footer />
    </div>
  );
}
