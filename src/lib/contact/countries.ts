import { countryRows } from "./country-data";

export type CountryCode = (typeof countryRows)[number][0];
export type Country = {
  iso: CountryCode;
  name: string;
  dial: string;
  /** The main country for a shared code: UK for +44, US for +1. */
  main: boolean;
};

export const countries: Country[] = countryRows.map(
  ([iso, name, dial, main]) => ({ iso, name, dial, main }),
);

/** Most enquiries come from India, so the form starts there. */
export const defaultCountry: CountryCode = "IN";

const byIso = new Map(countries.map((c) => [c.iso, c]));

export function findCountry(iso: string): Country {
  return byIso.get(iso as CountryCode) ?? byIso.get(defaultCountry)!;
}

/**
 * "+44 7700 900123", or "" when no number was given. A number typed or pasted
 * with its own "+code" is kept as it is, so the code is never doubled.
 */
export function fullPhone(country: string, phone: string): string {
  const number = phone.trim();
  if (!number) return "";
  if (number.startsWith("+")) return number;
  return `+${findCountry(country).dial} ${number}`;
}

/**
 * Plain matching, best first: the name starts with the search, then a word in
 * it does ("king" → United Kingdom), then the ISO code or dialling code. No
 * fuzzy matching, so "uni" never surfaces Tunisia.
 */
export function scoreCountry(iso: string, search: string): number {
  const c = byIso.get(iso as CountryCode);
  const q = search.trim().toLowerCase().replace(/^\+/, "");
  if (!c || !q) return 1;
  const name = c.name.toLowerCase();
  if (name.startsWith(q)) return 1;
  if (name.split(/[\s(),.-]+/).some((w) => w.startsWith(q))) return 0.8;
  if (c.iso.toLowerCase() === q) return 0.7;
  if (c.dial === q) return c.main ? 0.65 : 0.6;
  if (/^\d+$/.test(q) && c.dial.startsWith(q)) return 0.4;
  return 0;
}
