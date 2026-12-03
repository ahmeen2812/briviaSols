/**
 * BRIVYA SOLUTIONS — CENTRALIZED CONTACT, SOCIAL & MEETING CONFIGURATION
 * Single source of truth for public business contact details, social media profiles,
 * and meeting booking scheduling parameters.
 * Modify values here to update them across all website sections and pages.
 */

export interface ContactChannelInfo {
  readonly email: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly formspreeEndpoint: string;
  readonly chatUrl?: string;
  readonly responseTimeNote: string;
}

export interface StudioPresenceInfo {
  readonly primaryLocation: string;
  readonly operatingHubs: string;
  readonly businessHours: string;
  readonly timeZone: string;
  readonly engagementModel: string;
}

export interface SocialLinksConfig {
  readonly linkedin: string;
  readonly github: string;
  readonly twitter: string;
  readonly instagram: string;
}

export interface MeetingBookingConfig {
  readonly calendlyUrl: string;
  readonly meetingTitle: string;
  readonly durationMinutes: number;
  readonly durationLabel: string;
  readonly theme: {
    readonly primaryColor: string;
    readonly textColor: string;
    readonly backgroundColor: string;
  };
}

export interface SiteContactConfig {
  readonly companyName: string;
  readonly channels: ContactChannelInfo;
  readonly presence: StudioPresenceInfo;
  readonly socials: SocialLinksConfig;
  readonly meeting: MeetingBookingConfig;
}

export const SITE_CONTACT: SiteContactConfig = {
  companyName: "Brivya Solutions",
  channels: {
    // Official Brivya Solutions contact channels (with optional ENV overrides)
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
      "brivyasolutions@gmail.com",
    phone:
      process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+92 323 5033721",
    whatsapp:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "923235033721",
    formspreeEndpoint:
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ||
      "https://formspree.io/f/xrpqwanl",
    chatUrl: process.env.NEXT_PUBLIC_CONTACT_CHAT_URL?.trim() || "",
    responseTimeNote:
      "Direct communication with our technical team. Inquiries reviewed within 24 hours.",
  },
  presence: {
    primaryLocation: "Sargodha, Pakistan",
    operatingHubs: "Sargodha, Punjab, Pakistan",
    businessHours:
      process.env.NEXT_PUBLIC_CONTACT_HOURS?.trim() ||
      "Mon – Fri · 9:00 AM – 6:00 PM PKT (UTC+5)",
    timeZone: "Pakistan Standard Time (PKT / UTC+5)",
    engagementModel: "Serving international enterprise and growth clients worldwide.",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/brivya-solutoins/",
    github: "https://github.com/Brivya-Solutions",
    twitter: "https://x.com/brivyasolutions",
    instagram: "https://www.instagram.com/brivyasolutions/",
  },
  meeting: {
    // Official Cal.com Scheduling URL (synced with Google Calendar / Google Meet)
    calendlyUrl:
      process.env.NEXT_PUBLIC_CALCOM_URL?.trim() ||
      "https://cal.com/brivia/brivia-solutions",
    meetingTitle: "30 Minute Meeting | Brivya Solutions",
    durationMinutes: 30,
    durationLabel: "30 Min",
    theme: {
      primaryColor: "0a5fd7", // Brivya Cobalt
      textColor: "06162c",    // Brivya Ink
      backgroundColor: "ffffff",
    },
  },
} as const;