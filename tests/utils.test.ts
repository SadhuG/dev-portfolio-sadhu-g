import { cn } from "@/lib/utils";

describe("cn", () => {
  it("keeps the site's text sizes next to a text colour", () => {
    expect(cn("text-label font-medium text-ink", "flex")).toBe(
      "text-label font-medium text-ink flex",
    );
    expect(cn("text-body text-graphite", "text-cobalt")).toBe(
      "text-body text-cobalt",
    );
  });

  it("still lets a later size replace an earlier one", () => {
    expect(cn("text-body", "text-label")).toBe("text-label");
    expect(cn("text-h2 lg:text-h2-lg", "text-h3")).toBe(
      "lg:text-h2-lg text-h3",
    );
  });
});
