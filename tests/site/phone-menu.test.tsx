import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PhoneMenu } from "@/components/site/phone-menu";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn() }),
}));

describe("phone menu", () => {
  // jsdom's window is 1024 px wide, where the menu closes itself; test at phone width.
  beforeEach(() => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: false,
          media: query,
          addEventListener() {},
          removeEventListener() {},
        }) as unknown as MediaQueryList,
    );
  });
  afterEach(() => vi.restoreAllMocks());

  it("closes itself when the window widens to desktop", async () => {
    let fire = () => {};
    const mql = {
      matches: false,
      addEventListener: (_: string, f: () => void) => (fire = f),
      removeEventListener() {},
    };
    vi.mocked(window.matchMedia).mockReturnValue(
      mql as unknown as MediaQueryList,
    );
    const user = userEvent.setup();
    render(<PhoneMenu />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    mql.matches = true;
    act(() => fire());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens, closes on Escape and returns focus to Menu", async () => {
    const user = userEvent.setup();
    render(<PhoneMenu />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Close menu" }),
    ).toBeInTheDocument();
    for (const label of ["Work", "Services", "Process", "About"]) {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    }
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes when a section link is tapped", async () => {
    const user = userEvent.setup();
    render(<PhoneMenu />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("link", { name: "Services" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
