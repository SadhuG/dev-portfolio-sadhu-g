import {
  emptyEnquiry,
  validateEnquiry,
  type EnquiryInput,
} from "@/lib/contact/schema";

const valid: EnquiryInput = {
  name: "Riya Sample",
  email: "riya@example.com",
  country: "IN",
  phone: "",
  company: "Sample Studio Architects",
  fit: "Studio",
  services: ["Website or landing page"],
  message: "A site for our built projects.",
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry with no phone", () => {
    expect(validateEnquiry(valid)).toEqual({ ok: true });
  });

  it("flags every required field on an empty form, but not phone", () => {
    const result = validateEnquiry(emptyEnquiry);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(
      ["company", "email", "fit", "message", "name", "services"].sort(),
    );
    expect(result.errors.phone).toBeUndefined();
  });

  it("rejects a malformed email", () => {
    const result = validateEnquiry({ ...valid, email: "riya@" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.email).toBeTruthy();
  });

  it("treats whitespace-only text as empty", () => {
    const result = validateEnquiry({ ...valid, name: "   " });
    expect(result.ok).toBe(false);
  });

  it("accepts 'Not sure yet, help me decide' on its own", () => {
    expect(
      validateEnquiry({ ...valid, services: ["Not sure yet, help me decide"] }),
    ).toEqual({ ok: true });
  });

  it("counts digits, not separators, in a phone number", () => {
    for (const bad of ["------", "12 34", "+44 1234 5678 9012 345"])
      expect(validateEnquiry({ ...valid, phone: bad }).ok).toBe(false);
    for (const good of ["98765 43210", "+44 7700 900123", "(020) 7946-0958"])
      expect(validateEnquiry({ ...valid, phone: good }).ok).toBe(true);
  });

  it("rejects a phone number with letters", () => {
    const result = validateEnquiry({ ...valid, phone: "98765abc" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.phone).toBeTruthy();
  });
});
