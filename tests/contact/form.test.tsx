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
    await vi.waitFor(() => expect(onSent).toHaveBeenCalledTimes(1));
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

describe("country code", () => {
  it("starts on India and sends the code the visitor picks", async () => {
    const user = userEvent.setup();
    const send = vi.fn(() => Promise.resolve({ ok: true as const }));
    render(<ContactForm onSent={() => {}} send={send} />);
    const trigger = screen.getByRole("button", {
      name: "Country code: India +91",
    });
    await user.click(trigger);
    await user.type(
      screen.getByPlaceholderText("Search country or code"),
      "united king",
    );
    await user.click(screen.getByRole("option", { name: /United Kingdom/ }));
    expect(
      screen.getByRole("button", { name: "Country code: United Kingdom +44" }),
    ).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Your phone/), "7700 900123");
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send it over" }));
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ country: "GB", phone: "7700 900123" }),
    );
  });

  it("finds a country by its dialling code", async () => {
    const user = userEvent.setup();
    render(<ContactForm onSent={() => {}} send={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: /Country code/ }));
    await user.type(
      screen.getByPlaceholderText("Search country or code"),
      "+971",
    );
    expect(
      screen.getByRole("option", { name: /United Arab Emirates/ }),
    ).toBeInTheDocument();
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
