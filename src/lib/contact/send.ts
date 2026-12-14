import { fullPhone } from "./countries";
import type { EnquiryInput } from "./schema";

// The one place that knows where enquiries go. Swap this file to change provider.

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "network" | "rejected" | "not-configured" };

type EndpointConfig = { formId?: string; projectId?: string; formKey?: string };

/** A plain form id (formspree.io/f/…) wins; otherwise the CLI project address (formspree.io/p/…/f/…). */
export function formspreeEndpoint({
  formId,
  projectId,
  formKey,
}: EndpointConfig): string | null {
  if (formId) return `https://formspree.io/f/${formId}`;
  if (projectId)
    return `https://formspree.io/p/${projectId}/f/${formKey || "contact"}`;
  return null;
}

export const configuredEndpoint = formspreeEndpoint({
  formId: process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID,
  projectId: process.env.NEXT_PUBLIC_FORMSPREE_PROJECT_ID,
  formKey: process.env.NEXT_PUBLIC_FORMSPREE_FORM_KEY,
});

export async function sendEnquiry(
  values: EnquiryInput,
  {
    endpoint = configuredEndpoint,
    fetchImpl = fetch,
  }: { endpoint?: string | null; fetchImpl?: typeof fetch } = {},
): Promise<SendResult> {
  if (!endpoint) return { ok: false, reason: "not-configured" };
  const body = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: fullPhone(values.country, values.phone),
    company: values.company.trim(),
    fit: values.fit,
    services: values.services.join(", "),
    message: values.message.trim(),
    _replyto: values.email.trim(),
    _subject: `New enquiry from ${values.name.trim()}`,
  };
  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
