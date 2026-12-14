import { formspreeEndpoint, sendEnquiry } from "@/lib/contact/send";
import type { EnquiryInput } from "@/lib/contact/schema";

const values: EnquiryInput = {
  name: "Riya Sample",
  email: "riya@example.com",
  country: "IN",
  phone: "98765 43210",
  company: "Sample Studio",
  fit: "Studio",
  services: ["Custom tool"],
  message: "Hello",
};

const res = (status: number) => Promise.resolve(new Response("{}", { status }));

describe("formspreeEndpoint", () => {
  it("uses a plain form id when given", () => {
    expect(formspreeEndpoint({ formId: "xyzabcde" })).toBe(
      "https://formspree.io/f/xyzabcde",
    );
  });
  it("uses the CLI project address with the form key", () => {
    expect(formspreeEndpoint({ projectId: "123", formKey: "enquiry" })).toBe(
      "https://formspree.io/p/123/f/enquiry",
    );
  });
  it("defaults the CLI form key to contact", () => {
    expect(formspreeEndpoint({ projectId: "123" })).toBe(
      "https://formspree.io/p/123/f/contact",
    );
  });
  it("is null when nothing is configured", () => {
    expect(formspreeEndpoint({})).toBeNull();
  });
});

describe("sendEnquiry", () => {
  it("posts JSON and reports success", async () => {
    const fetchImpl = vi.fn(() => res(200));
    await expect(
      sendEnquiry(values, {
        endpoint: "https://formspree.io/f/abc123",
        fetchImpl,
      }),
    ).resolves.toEqual({
      ok: true,
    });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(url).toBe("https://formspree.io/f/abc123");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>).Accept).toBe(
      "application/json",
    );
    const body = JSON.parse(init.body as string);
    expect(body.email).toBe("riya@example.com");
    expect(body.phone).toBe("+91 98765 43210");
    expect(body.services).toBe("Custom tool");
    expect(body._replyto).toBe("riya@example.com");
  });

  it("sends the number with the chosen country's code", async () => {
    const fetchImpl = vi.fn(() => res(200));
    await sendEnquiry(
      { ...values, country: "GB", phone: "7700 900123" },
      { endpoint: "https://formspree.io/f/abc123", fetchImpl },
    );
    const [, init] = fetchImpl.mock.calls[0] as unknown as [
      string,
      RequestInit,
    ];
    expect(JSON.parse(init.body as string).phone).toBe("+44 7700 900123");
  });

  it("reports a rejection when Formspree refuses", async () => {
    await expect(
      sendEnquiry(values, { endpoint: "https://x", fetchImpl: () => res(422) }),
    ).resolves.toEqual({
      ok: false,
      reason: "rejected",
    });
  });

  it("reports a network failure", async () => {
    const fetchImpl = () => Promise.reject(new TypeError("offline"));
    await expect(
      sendEnquiry(values, { endpoint: "https://x", fetchImpl }),
    ).resolves.toEqual({
      ok: false,
      reason: "network",
    });
  });

  it("reports not-configured without an endpoint, and never calls fetch", async () => {
    const fetchImpl = vi.fn(() => res(200));
    await expect(
      sendEnquiry(values, { endpoint: null, fetchImpl }),
    ).resolves.toEqual({
      ok: false,
      reason: "not-configured",
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
