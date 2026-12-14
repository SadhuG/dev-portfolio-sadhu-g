import { render, screen, within } from "@testing-library/react";
import { Work } from "@/components/home/work";

describe("home work list", () => {
  it("shows the three projects in order, each linking to its case study", () => {
    render(<Work />);
    const list = screen.getByRole("list");
    const headings = within(list)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(headings).toEqual(["Landon & Co", "Om Jewellers", "Octoreal"]);
    const links = within(list).getAllByRole("link", {
      name: /Read the case study/,
    });
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/work/landon-co",
      "/work/om-jewellers",
      "/work/octoreal",
    ]);
  });

  it("gives every project scene real alt text", () => {
    render(<Work />);
    for (const img of screen.getAllByRole("img"))
      expect(img.getAttribute("alt")).not.toBe("");
  });
});
