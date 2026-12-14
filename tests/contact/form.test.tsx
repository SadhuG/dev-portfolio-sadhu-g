import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactSection } from "@/components/contact/contact-section";

vi.mock("next/navigation", () => ({ usePathname: () => "/contact" }));

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Your name"), "Riya Sample");
  await user.type(screen.getByLabelText("Your email"), "riya@example.com");
  await user.type(
    screen.getByLabelText("Your studio or company"),
    "Sample Studio",
  );
  await user.click(screen.getByLabelText("Studio"));
  await user.click(screen.getByLabelText("Custom tool"));
  await user.type(screen.getByLabelText("About your project"), "A new site.");
}

describe("ContactForm", () => {
  it("starts empty with nothing selected", () => {
    render(<ContactForm onSent={() => {}} send={vi.fn()} />);
    for (const box of screen.getAllByRole("radio"))
      expect(box).not.toBeChecked();
    for (const box of screen.getAllByRole("checkbox"))
      expect(box).not.toBeChecked();
  });

  it("shows errors and does not send an empty form", async () => {
    const user = userEvent.setup();
    const send = vi.fn();
    render(<ContactForm onSent={() => {}} send={send} />);
    await user.click(screen.getByRole("button", { name: "Send it over" }));
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByText("Please add your name.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
  });

  it("sends once even when the button is double-clicked", async () => {
    const user = userEvent.setup();
    let resolve!: (v: { ok: true }) => void;
    const send = vi.fn(() => new Promise<{ ok: true }>((r) => (resolve = r)));
    const onSent = vi.fn();
    render(<ContactForm onSent={onSent} send={send} />);
    await fillValid(user);
    const button = screen.getByRole("button", { name: "Send it over" });
    await user.dblClick(button);
    expect(send).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();
    resolve({ ok: true });
    await screen.findByRole("button");
    expect(onSent).toHaveBeenCalledTimes(1);
  });

  it("shows the email fallback when sending fails", async () => {
    const user = userEvent.setup();
    render(
      <ContactForm
        onSent={() => {}}
        send={() => Promise.resolve({ ok: false, reason: "not-configured" })}
      />,
    );
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send it over" }));
    expect(await screen.findByText(/didn’t send/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "hello@sadhug.in" }),
    ).toHaveAttribute("href", "mailto:hello@sadhug.in");
  });
});

describe("ContactSection", () => {
  it("swaps to the Sent state with a summary of what was entered", async () => {
    const user = userEvent.setup();
    render(
      <ContactSection asPage send={() => Promise.resolve({ ok: true })} />,
    );
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send it over" }));
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /Thanks\.\s*It’s with me\./,
      }),
    ).toHaveFocus();
    expect(screen.getByText("What you sent")).toBeInTheDocument();
    expect(screen.getByText("Riya Sample")).toBeInTheDocument();
    expect(screen.getByText("Your message reached me")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Send it over" }),
    ).not.toBeInTheDocument();
  });
});
