import { countries, fullPhone, scoreCountry } from "@/lib/contact/countries";

const rank = (search: string) =>
  countries
    .map((c) => ({ name: c.name, score: scoreCountry(c.iso, search) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((c) => c.name);

describe("country search", () => {
  it("puts names that start with the search first, with no fuzzy matches", () => {
    const hits = rank("uni");
    expect(hits.slice(0, 3)).toEqual(
      expect.arrayContaining(["United Arab Emirates", "United Kingdom"]),
    );
    expect(hits).not.toContain("Tunisia");
    expect(hits).not.toContain("Niue");
  });

  it("finds a country by a later word, its ISO code or its dialling code", () => {
    expect(rank("kingdom")).toContain("United Kingdom");
    expect(rank("de")[0]).toBe("Denmark");
    expect(rank("de")).toContain("Germany");
    expect(rank("+971")).toEqual(["United Arab Emirates"]);
    expect(rank("44")[0]).toBe("United Kingdom");
    expect(rank("+1")[0]).toBe("United States");
  });
});

describe("fullPhone", () => {
  it("adds the dialling code, and stays empty without a number", () => {
    expect(fullPhone("IN", " 98765 43210 ")).toBe("+91 98765 43210");
    expect(fullPhone("US", "")).toBe("");
  });

  it("keeps a number pasted with its own code instead of doubling it", () => {
    expect(fullPhone("GB", "+44 7700 900123")).toBe("+44 7700 900123");
  });
});
