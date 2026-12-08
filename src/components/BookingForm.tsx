"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { waLink, formatINR, filled } from "@/config/site";
import type { Service, SiteView } from "@/content/model";
import { SectionHeading, WhatsAppIcon } from "./ui";


type Fields = Record<"name" | "phone" | "email" | "service" | "mode" | "date" | "time" | "message", string>;
type Errors = Partial<Record<keyof Fields, string>>;

const field = "field";

function read(form: HTMLFormElement): Fields {
  const d = new FormData(form);
  const g = (k: string) => String(d.get(k) ?? "").trim();
  return { name: g("name"), phone: g("phone"), email: g("email"), service: g("service"), mode: g("mode"), date: g("date"), time: g("time"), message: g("message") };
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.length < 2) e.name = "Please enter your name.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) e.phone = "Please enter a valid phone number (10 digits, country code optional).";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please check your email address.";
  if (!f.service) e.service = "Please choose a service.";
  if (!f.mode) e.mode = "Please choose in person or online.";
  if (!f.date) e.date = "Please choose a preferred date.";
  else if (f.date < new Date().toISOString().slice(0, 10)) e.date = "Please choose a date from today onwards.";
  return e;
}

const summary = (f: Fields) =>
  [
    "Hi, I'd like to book a consultation at Angel Speaks.",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    f.service && `Service: ${f.service}`,
    f.mode && `Mode: ${f.mode}`,
    f.date && `Preferred date: ${f.date}${f.time ? ` at ${f.time}` : ""}`,
    f.message && `Message: ${f.message}`,
  ]
    .filter(Boolean)
    .join("\n");

export default function BookingForm({ site, services }: { site: SiteView; services: Service[] }) {
  const serviceOptions = ["Personal Consultation", ...services.map((s) => s.name)];
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const on = (e: Event) => setService((e as CustomEvent<string>).detail);
    addEventListener("select-service", on);
    return () => removeEventListener("select-service", on);
  }, []);

  const check = () => {
    const f = read(formRef.current!);
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) formRef.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return first ? null : f;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const f = check();
    if (!f) return;
    if ((new FormData(ev.currentTarget).get("botcheck") as string | null)) return; // honeypot filled: silently drop
    if (!site.web3formsKey) {
      // No key configured yet: fall back to WhatsApp so no booking is lost.
      window.open(waLink(site.whatsapp, summary(f)), "_blank", "noopener");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: site.web3formsKey, subject: `New booking request: ${f.service}`, from_name: "Angel Speaks website", ...f }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      formRef.current!.reset();
      setService("");
    } catch {
      setStatus("error");
    }
  };

  const sendWhatsApp = () => {
    const f = check();
    if (f) window.open(waLink(site.whatsapp, summary(f)), "_blank", "noopener");
  };

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span id={`e-${k}`} className="mt-1.5 block text-sm text-error">
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });
  
  return (
    <section id="contact" className="curved relative isolate overflow-hidden bg-paper-2 py-[calc(var(--section-gap-s)+2rem)]">
      <div aria-hidden="true" className="bg-waves fade-edges absolute inset-0 -z-10" />
      <div className="container grid gap-[var(--space-2xl)] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <SectionHeading align="start" title="Book a consultation" intro={`${formatINR(site.consultationFee)}, remedies included. We confirm your time on WhatsApp.`} />
          <ul className="-mt-6 space-y-1 text-ink">
            <li>
              <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 no-underline hover:text-ink-2">
                <WhatsAppIcon width={18} height={18} className="text-accent" /> Chat on WhatsApp
              </a>
            </li>
            {filled(site.phone) && (
            <li>
                <a href={site.phoneHref} className="flex min-h-12 items-center gap-3 no-underline hover:text-ink-2">
                  <Phone size={18} strokeWidth={1.25} className="text-accent" aria-hidden="true" /> {site.phone}
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-12 items-center gap-3 no-underline hover:text-ink-2">
                <Mail size={18} strokeWidth={1.25} className="text-accent" aria-hidden="true" /> {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="frame beam reveal relative bg-paper p-6 sm:p-12">
          {status === "sent" ? (
            <div role="status" className="py-16 text-center">
              <CheckCircle2 className="mx-auto text-accent" size={48} strokeWidth={1} aria-hidden="true" />
              <h3 className="mt-4 font-display text-3xl text-ink">Thank you, your request is in.</h3>
              <p className="mt-2 text-muted">We will contact you shortly to confirm your consultation.</p>
              <button type="button" onClick={() => setStatus("idle")} className="btn btn-line mt-6">
                Send another request
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              {/* honeypot: hidden from people, bots fill it */}
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="text-sm text-muted">
                Name *
                <input id="f-name" name="name" autoComplete="name" className={field} {...aria("name")} />
                {err("name")}
              </label>
              <label className="text-sm text-muted">
                Phone *
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" className={field} {...aria("phone")} />
                {err("phone")}
              </label>
              <label className="text-sm text-muted sm:col-span-2">
                Email (optional)
                <input name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
                {err("email")}
              </label>
              <label className="text-sm text-muted sm:col-span-2">
                Service *
                <select name="service" value={service} onChange={(e) => setService(e.target.value)} className={field} {...aria("service")}>
                  <option value="">Choose a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {err("service")}
              </label>
              <fieldset className="sm:col-span-2" {...aria("mode")}>
                <legend className="text-sm text-muted">Mode *</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {["In person", "Online"].map((m) => (
                    <label key={m} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-pill)] border border-rule bg-paper-2 px-5 text-ink has-[:checked]:border-accent has-[:checked]:bg-paper-3">
                      <input type="radio" name="mode" value={m} className="accent-accent" /> {m}
                    </label>
                  ))}
                </div>
                {err("mode")}
              </fieldset>
              <label className="text-sm text-muted">
                Preferred date *
                <input name="date" type="date" className={field} {...aria("date")} />
                {err("date")}
              </label>
              <label className="text-sm text-muted">
                Preferred time
                <input name="time" type="time" className={field} />
              </label>
              <label className="text-sm text-muted sm:col-span-2">
                Message
                <textarea name="message" rows={4} className={`${field} py-3`} placeholder="Anything you'd like us to know" />
              </label>

              {status === "error" && (
                <p role="alert" className="text-sm text-error sm:col-span-2">
                  Sorry, something went wrong sending your request. Please try again or send it on WhatsApp.
                </p>
              )}
              {!site.web3formsKey && (
                <p className="text-xs text-muted sm:col-span-2">Your request will open in WhatsApp to send.</p>
              )}

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <button type="submit" disabled={status === "sending"} className="btn btn-gold flex-1 disabled:opacity-60">
                  <Send size={18} aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send booking request"}
                </button>
                <button type="button" onClick={sendWhatsApp} className="btn btn-line flex-1">
                  <WhatsAppIcon width={18} height={18} /> Send on WhatsApp instead
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
