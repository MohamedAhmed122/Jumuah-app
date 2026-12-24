import type { PrayerName } from "@constants/prayerMethods";
import type { AppLanguage } from "@src/i18n/languages";
import type { Weekday } from "../weekdays";
import type { Business, BusinessCategory } from "./business.types";

export type Facility =
  | "parking"
  | "sisters-area"
  | "wudu"
  | "wheelchair"
  | "library"
  | "kids-area"
  | "classes"
  | "funeral-services";

export type KhutbahLanguage = "ar" | "lt" | "en" | "ru" | "tr";

export interface OpeningPeriod {
  close: string;
  open: string;
}

export type OpeningHours = Partial<Record<Weekday, OpeningPeriod>>;

export interface ContactLinks {
  email?: string;
  facebook?: string;
  instagram?: string;
  phone?: string;
  website?: string;
  whatsapp?: string;
}

export interface MosqueDonation {
  iban?: string;
  note?: string;
  paymentUrl?: string;
  recipient?: string;
}

export interface JummahSchedule {
  allFridays: boolean;
  endDate?: string;
  iqamaTimes?: string[];
  startDate?: string;
  times: string[];
}

export interface Mosque extends Omit<ContactLinks, "whatsapp"> {
  address: string;
  city: string;
  descriptionHtml?: string;
  donation?: MosqueDonation;
  facilities?: string[];
  hours?: string;
  id: string;
  image?: string;
  iqamaOffsets?: Partial<Record<PrayerName, number>>;
  iqamaTimes?: Partial<Record<PrayerName, string>>;
  jummahSchedule?: JummahSchedule;
  jumuahTimes?: { first?: string; second?: string };
  khutbahLanguages?: string[];
  lat: number;
  lng: number;
  name: string;
  openingHours?: OpeningHours;
  timezone?: string;
}

export interface MosquePrayerTime {
  date: string;
  id: string;
  mosqueId: string;
  times: {
    asr: string;
    dhuhr: string;
    fajr: string;
    isha?: string;
    maghrib: string;
  };
}

export interface LocationBundle {
  businessCategories: BusinessCategory[];
  halal: Business[];
  mosques: Mosque[];
}

export interface CachedLocationBundle {
  bundle: LocationBundle;
  language: AppLanguage;
  version: number;
}
