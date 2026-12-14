import { defaultCountry, type CountryCode } from "./countries";

export const fitOptions = ["Studio", "Agency", "Other"] as const;
export const serviceOptions = [
  "Website or landing page",
  "Custom tool",
  "Logo and brand kit",
  "Not sure yet, help me decide",
] as const;

export type Fit = (typeof fitOptions)[number];
export type ServiceOption = (typeof serviceOptions)[number];

export type EnquiryInput = {
  name: string;
  email: string;
  /** Picked in the dropdown beside the number; its dialling code is added when sending. */
  country: CountryCode;
  /** The number without the country code. */
  phone: string;
  company: string;
  fit: Fit | "";
  services: ServiceOption[];
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const emptyEnquiry: EnquiryInput = {
  name: "",
  email: "",
  country: defaultCountry,
  phone: "",
  company: "",
  fit: "",
  services: [],
  message: "",
};

// Error wording is drafted (not in Figma); listed in docs/plan/copy-review.md.
export const errorText = {
  name: "Please add your name.",
  email: "Please add an email I can reply to.",
  emailFormat: "That email doesn’t look complete. Check it for a typo.",
  phone: "Use digits only, for example 98765 43210.",
  company: "Please add your studio or company name.",
  fit: "Please pick the one that fits you best.",
  services: "Pick at least one. “Not sure yet” is fine.",
  message: "A line or two about the project helps me reply.",
} as const;

const blank = (s: string) => s.trim().length === 0;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits plus the usual separators; 6 to 15 digits (15 is the international maximum).
const PHONE_CHARS = /^\+?[\d\s().-]+$/;
const validPhone = (s: string) => {
  const digits = s.replace(/\D/g, "").length;
  return PHONE_CHARS.test(s) && digits >= 6 && digits <= 15;
};

export function validateEnquiry(
  v: EnquiryInput,
): { ok: true } | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};
  if (blank(v.name)) errors.name = errorText.name;
  if (blank(v.email)) errors.email = errorText.email;
  else if (!EMAIL.test(v.email.trim())) errors.email = errorText.emailFormat;
  if (!blank(v.phone) && !validPhone(v.phone.trim()))
    errors.phone = errorText.phone;
  if (blank(v.company)) errors.company = errorText.company;
  if (!v.fit) errors.fit = errorText.fit;
  if (v.services.length === 0) errors.services = errorText.services;
  if (blank(v.message)) errors.message = errorText.message;
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true };
}
