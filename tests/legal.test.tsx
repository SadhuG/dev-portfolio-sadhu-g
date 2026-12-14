import { render, screen } from "@testing-library/react";
import { LegalLayout } from "@/components/legal/legal-layout";
import { howIWork, privacy, terms } from "@/content/legal";

describe("legal pages", () => {
  it.each([privacy, howIWork, terms])(
    "$title: contents list links to every section",
    (page) => {
      render(<LegalLayout page={page} />);
      expect(
        screen.getByRole("heading", { level: 1, name: page.title }),
      ).toBeInTheDocument();
      const nav = screen.getByRole("navigation", { name: "On this page" });
      for (const s of page.sections) {
        expect(nav.querySelector(`a[href="#${s.id}"]`)).not.toBeNull();
        expect(document.getElementById(s.id)).not.toBeNull();
      }
    },
  );

  it("section ids are unique per page", () => {
    for (const p of [privacy, howIWork, terms]) {
      const ids = p.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("turns the email in privacy copy into a mail link", () => {
    render(<LegalLayout page={privacy} />);
    expect(
      screen.getAllByRole("link", { name: "hello@sadhug.in" })[0],
    ).toHaveAttribute("href", "mailto:hello@sadhug.in");
  });
});
