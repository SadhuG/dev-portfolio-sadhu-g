"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_FORM_ID,
  RING_EVENT,
} from "@/components/site/start-project-link";
import { CountryPicker } from "@/components/contact/country-picker";
import { contactCopy } from "@/content/contact";
import { email } from "@/content/site";
import {
  emptyEnquiry,
  fitOptions,
  serviceOptions,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
  type ServiceOption,
} from "@/lib/contact/schema";
import {
  configuredEndpoint,
  sendEnquiry,
  type SendResult,
} from "@/lib/contact/send";
import { cn } from "@/lib/utils";

type Props = {
  onSent: (values: EnquiryInput) => void;
  /** Injected in tests. */
  send?: (values: EnquiryInput) => Promise<SendResult>;
};

const label = "text-label font-medium text-ink";
// Same 20px line as the label it sits in (Figma label rows are 20 tall).
const hint = "text-body leading-5 font-normal text-graphite";
const errorClass = "text-body text-destructive";
const chip =
  "inline-flex h-[46px] cursor-pointer items-center rounded-sm border border-[#cdd2d8] bg-white px-4 text-label font-medium text-ink select-none lg:h-[42px] " +
  "has-[:checked]:border-cobalt has-[:checked]:bg-cobalt has-[:checked]:text-white " +
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cobalt";

export function ContactForm({ onSent, send = sendEnquiry }: Props) {
  const [values, setValues] = useState<EnquiryInput>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [ringing, setRinging] = useState(false);
  const sendingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const ring = () => {
      setRinging(true);
      clearTimeout(timer);
      timer = setTimeout(() => setRinging(false), 2400);
      formRef.current
        ?.querySelector<HTMLInputElement>(
          "input:not([tabindex='-1']):not([type='hidden'])",
        )
        ?.focus({ preventScroll: true });
    };
    window.addEventListener(RING_EVENT, ring);
    return () => {
      window.removeEventListener(RING_EVENT, ring);
      clearTimeout(timer);
    };
  }, []);

  function set<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function toggleService(s: ServiceOption) {
    set(
      "services",
      values.services.includes(s)
        ? values.services.filter((x) => x !== s)
        : [...values.services, s],
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;
    const result = validateEnquiry(values);
    if (!result.ok) {
      // Commit the messages first, so the field is already described by its
      // error when focus lands on it and screen readers read both.
      flushSync(() => setErrors(result.errors));
      const first = Object.keys(result.errors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${first}"]`)
        ?.focus();
      return;
    }
    // Honeypot: bots fill the hidden field; pretend it worked.
    const trap = new FormData(e.currentTarget).get("_gotcha");
    if (trap) {
      onSent(values);
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    const res = await send(values);
    sendingRef.current = false;
    if (res.ok) onSent(values);
    else setStatus("failed");
  }

  const err = (k: keyof EnquiryInput) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className={errorClass}>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof EnquiryInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined,
    "data-field": k,
  });

  return (
    <form
      ref={formRef}
      id={CONTACT_FORM_ID}
      noValidate
      // Without JavaScript the browser posts straight to Formspree instead.
      method="post"
      action={configuredEndpoint ?? undefined}
      onSubmit={onSubmit}
      aria-label="Project enquiry"
      data-ringing={ringing || undefined}
      className={cn(
        "outline-2 outline-offset-[6px] outline-transparent transition-[outline-color] duration-300",
        ringing && "outline-cobalt",
      )}
    >
      {/* Locked while sending, so nothing typed meanwhile is lost when the
          form swaps to its "sent" summary. */}
      <fieldset
        disabled={status === "sending"}
        className="flex min-w-0 flex-col gap-5 lg:gap-6"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-name`} className={label}>
              Your name
            </label>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              placeholder="First and last name"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              {...a11y("name")}
            />
            {err("name")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-email`} className={label}>
              Your email
            </label>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@studio.com"
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
              {...a11y("email")}
            />
            {err("email")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-phone`} className={cn(label, "flex gap-2")}>
              Your phone <span className={hint}>Optional</span>
            </label>
            <div
              className={cn(
                "flex h-[52px] items-center gap-3 rounded-sm border border-[#cdd2d8] bg-white px-4 has-[input:focus]:border-cobalt has-[input:focus]:ring-1 has-[input:focus]:ring-cobalt",
                errors.phone && "border-destructive",
              )}
            >
              <input type="hidden" name="country" value={values.country} />
              <CountryPicker
                value={values.country}
                onChange={(c) => set("country", c)}
                onPicked={() => document.getElementById(`${id}-phone`)?.focus()}
              />
              <span aria-hidden className="h-5 w-px bg-[#cdd2d8]" />
              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                placeholder="98765 43210"
                value={values.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-[#8d8a84]"
                {...a11y("phone")}
              />
            </div>
            {err("phone")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-company`} className={label}>
              Your studio or company
            </label>
            <Input
              id={`${id}-company`}
              name="company"
              autoComplete="organization"
              placeholder="Practice or agency name"
              value={values.company}
              onChange={(e) => set("company", e.target.value)}
              {...a11y("company")}
            />
            {err("company")}
          </div>
        </div>

        <fieldset
          className="flex flex-col gap-2"
          aria-describedby={errors.fit ? `${id}-fit-error` : undefined}
        >
          <legend className={cn(label, "mb-2")}>Which fits you best?</legend>
          <div className="flex flex-wrap gap-2">
            {fitOptions.map((o, i) => (
              <label key={o} className={chip}>
                <input
                  type="radio"
                  name="fit"
                  value={o}
                  checked={values.fit === o}
                  onChange={() => set("fit", o)}
                  className="sr-only"
                  {...(i === 0 ? { "data-field": "fit" } : {})}
                />
                {o}
              </label>
            ))}
          </div>
          {err("fit")}
        </fieldset>

        <fieldset
          className="flex flex-col gap-2"
          aria-describedby={
            errors.services ? `${id}-services-error` : undefined
          }
        >
          <legend className={cn(label, "mb-2 flex gap-2")}>
            What can I help with? <span className={hint}>Choose any</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((o, i) => (
              <label key={o} className={chip}>
                <input
                  type="checkbox"
                  name="services"
                  value={o}
                  checked={values.services.includes(o)}
                  onChange={() => toggleService(o)}
                  className="sr-only"
                  {...(i === 0 ? { "data-field": "services" } : {})}
                />
                {o}
              </label>
            ))}
          </div>
          {err("services")}
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-message`} className={label}>
            About your project
          </label>
          <Textarea
            id={`${id}-message`}
            name="message"
            placeholder="What is it, and what should it do for your business?"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            {...a11y("message")}
          />
          {err("message")}
        </div>

        {/* Spam trap, hidden from people and screen readers. */}
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />

        <div className="flex flex-col gap-3">
          <Button
            type="submit"
            size="submit"
            disabled={status === "sending"}
            className="lg:self-start"
          >
            {status === "sending" ? contactCopy.sending : contactCopy.submit}
          </Button>
          <p
            role="status"
            aria-live="polite"
            className={cn(errorClass, status !== "failed" && "sr-only")}
          >
            {status === "failed" && (
              <>
                {contactCopy.failed}{" "}
                <a
                  href={`mailto:${email}`}
                  className="font-medium text-cobalt underline"
                >
                  {email}
                </a>
                .
              </>
            )}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
