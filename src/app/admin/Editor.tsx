"use client";

import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowDown, ArrowUp, Eye, EyeOff, ImageUp, LogOut, Plus, Trash2, X } from "lucide-react";
import {
  CATEGORIES,
  KINDS,
  complianceHits,
  type Business,
  type Faq,
  type GalleryItem,
  type Product,
  type Service,
  type SiteContent,
} from "@/content/model";
import { logout, saveContent, signUpload } from "./actions";

// ── small form pieces ──

function Field({ label, value, onChange, multiline, type = "text", hint }: { label: string; value: string; onChange: (v: string) => void; multiline?: boolean; type?: string; hint?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm text-muted">{label}</label>
      {multiline ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="field py-3" />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} className="field" />
      )}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Money({ label, value, onChange, optional }: { label: string; value: number | null; onChange: (v: number | null) => void; optional?: boolean }) {
  return (
    <Field
      label={label}
      type="number"
      value={value === null ? "" : String(value)}
      onChange={(v) => onChange(v === "" && optional ? null : Math.max(0, Math.round(Number(v) || 0)))}
      hint={optional ? "In rupees. Leave empty to show “Fee shared when you book”." : "In rupees."}
    />
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-accent" />
      {label}
    </label>
  );
}

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly { value: T; label: string }[]; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm text-muted">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as T)} className="field">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

// Uploads straight from the browser to Cloudinary with a server-made signature.
function Photo({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const id = useId();

  async function upload(file: File) {
    setError("");
    if (!file.type.startsWith("image/")) return setError("Choose an image file (JPG, PNG or WebP).");
    if (file.size > 10 * 1024 * 1024) return setError("That image is over 10 MB. Choose a smaller one.");
    setBusy(true);
    try {
      const sig = await signUpload();
      if (!sig) throw new Error("Photo uploads are not set up, or your session has ended.");
      const body = new FormData();
      body.append("file", file);
      body.append("api_key", sig.apiKey);
      body.append("timestamp", String(sig.timestamp));
      body.append("folder", sig.folder);
      body.append("signature", sig.signature);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? "Upload failed.");
      onChange(json.secure_url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-[var(--radius-soft)] border border-rule bg-paper">
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview only */}
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <span className="text-xs text-muted">No photo</span>}
        </div>
        <label htmlFor={id} className={`btn btn-line min-h-11 ${busy ? "pointer-events-none opacity-60" : ""}`}>
          <ImageUp size={18} aria-hidden="true" /> {busy ? "Uploading…" : value ? "Replace photo" : "Upload photo"}
        </label>
        <input id={id} type="file" accept="image/*" className="visually-hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        {value && (
          <button type="button" onClick={() => onChange("")} className="btn min-h-11 text-muted hover:text-ink">
            <X size={18} aria-hidden="true" /> Remove
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-error">{error}</p>}
    </div>
  );
}

// A list of cards with add, delete, reorder and (when the item has it) hide.
function List<T extends { hidden?: boolean }>({ items, onChange, make, title, addLabel, children }: {
  items: T[];
  onChange: (v: T[]) => void;
  make: () => T;
  title: (item: T) => string;
  addLabel: string;
  children: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
}) {
  const move = (i: number, d: number) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const icon = "grid h-10 w-10 place-items-center rounded-full border border-rule text-muted transition-colors hover:border-accent hover:text-ink disabled:opacity-30";
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <details key={i} className={`rounded-[var(--radius-card)] border border-rule bg-paper-2 ${item.hidden ? "opacity-60" : ""}`}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 py-3">
            <span className="flex-1 font-display text-lg text-ink">
              {title(item) || "Untitled"}
              {item.hidden && <span className="ml-2 font-body text-sm text-muted">(hidden)</span>}
            </span>
            <button type="button" className={icon} disabled={i === 0} onClick={(e) => (e.preventDefault(), move(i, -1))} aria-label={`Move ${title(item)} up`}><ArrowUp size={16} /></button>
            <button type="button" className={icon} disabled={i === items.length - 1} onClick={(e) => (e.preventDefault(), move(i, 1))} aria-label={`Move ${title(item)} down`}><ArrowDown size={16} /></button>
            {"hidden" in item && (
              <button
                type="button"
                className={icon}
                onClick={(e) => (e.preventDefault(), onChange(items.map((x, j) => (j === i ? { ...x, hidden: !x.hidden } : x))))}
                aria-label={item.hidden ? `Show ${title(item)} on the site` : `Hide ${title(item)} from the site`}
              >
                {item.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            )}
            <button
              type="button"
              className={`${icon} hover:border-error hover:text-error`}
              onClick={(e) => {
                e.preventDefault();
                if (confirm(`Delete “${title(item) || "this item"}”? You can still undo by not saving.`)) onChange(items.filter((_, j) => j !== i));
              }}
              aria-label={`Delete ${title(item)}`}
            >
              <Trash2 size={16} />
            </button>
          </summary>
          <div className="grid gap-5 border-t border-rule p-5 sm:grid-cols-2">{children(item, (patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x))))}</div>
        </details>
      ))}
      <button type="button" onClick={() => onChange([...items, make()])} className="btn btn-line w-full">
        <Plus size={18} aria-hidden="true" /> {addLabel}
      </button>
    </div>
  );
}

const wide = (node: ReactNode) => <div className="sm:col-span-2">{node}</div>;

// ── the editor ──

export default function Editor({ initial }: { initial: SiteContent }) {
  const [c, setC] = useState(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const dirty = JSON.stringify(c) !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  const biz = (patch: Partial<Business>) => setC((p) => ({ ...p, business: { ...p.business, ...patch } }));
  const b = c.business;

  function save() {
    const hits = complianceHits(c);
    if (hits.length && !confirm(`These words break the site's compliance rules (no medical or guaranteed claims): ${hits.join(", ")}.\n\nSave anyway?`)) return;
    setStatus(null);
    start(async () => {
      const r = await saveContent(c);
      if (r.ok) {
        setC(r.content);
        setSaved(JSON.stringify(r.content));
        setStatus({ kind: "ok", text: "Saved. The website shows the changes now." });
      } else setStatus({ kind: "error", text: r.error });
    });
  }

  const tab = "min-h-11 shrink-0 rounded-[var(--radius-pill)] border border-rule px-5 text-muted transition-colors hover:text-ink data-[state=active]:border-accent data-[state=active]:bg-accent data-[state=active]:text-accent-ink";

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-20 border-b border-rule bg-paper/95 backdrop-blur">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
          <p className="font-royal text-xl font-bold text-ink">Angel Speaks admin</p>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" className="btn min-h-11 text-muted no-underline hover:text-ink">View site</a>
            <form action={logout}>
              <button type="submit" className="btn min-h-11 text-muted hover:text-ink"><LogOut size={18} aria-hidden="true" /> Log out</button>
            </form>
          </div>
        </div>
      </header>

      <Tabs.Root defaultValue="services" className="container mt-8 max-w-4xl">
        <Tabs.List aria-label="What to edit" className="rail flex gap-2 overflow-x-auto pb-2">
          {[["services", "Services"], ["products", "Products"], ["gallery", "Gallery"], ["business", "Business & contact"], ["text", "Page text"], ["faq", "Questions"], ["disclaimer", "Disclaimer"]].map(([v, l]) => (
            <Tabs.Trigger key={v} value={v} className={tab}>{l}</Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="services" className="mt-6">
          <List<Service>
            items={c.services}
            onChange={(services) => setC((p) => ({ ...p, services }))}
            title={(s) => s.name}
            addLabel="Add a service"
            make={() => ({ id: "", name: "New service", category: "personal", price: null, tagline: "", summary: "", details: "", wellness: false, hidden: false })}
          >
            {(s, up) => (
              <>
                <Field label="Name" value={s.name} onChange={(name) => up({ name })} />
                <Choice label="Category" value={s.category} options={CATEGORIES} onChange={(category) => up({ category })} />
                <Money label="Price" value={s.price} onChange={(price) => up({ price })} optional />
                <Field label="Tagline" value={s.tagline} onChange={(tagline) => up({ tagline })} />
                {wide(<Field label="Summary (shown when the service is opened)" value={s.summary} onChange={(summary) => up({ summary })} multiline />)}
                {wide(<Field label="Details" value={s.details} onChange={(details) => up({ details })} multiline />)}
                {wide(<Check label="Wellness service (shows “Not a substitute for medical advice”)" checked={s.wellness} onChange={(wellness) => up({ wellness })} />)}
              </>
            )}
          </List>
        </Tabs.Content>

        <Tabs.Content value="products" className="mt-6">
          <List<Product>
            items={c.products}
            onChange={(products) => setC((p) => ({ ...p, products }))}
            title={(p) => p.name}
            addLabel="Add a product"
            make={() => ({ id: "", name: "New product", kind: "deck", price: 0, note: "", photo: "", hidden: false })}
          >
            {(p, up) => (
              <>
                <Field label="Name" value={p.name} onChange={(name) => up({ name })} />
                <Choice label="Type" value={p.kind} options={KINDS} onChange={(kind) => up({ kind })} />
                <Money label="Price" value={p.price} onChange={(price) => up({ price: price ?? 0 })} />
                {wide(<Field label="Description" value={p.note} onChange={(note) => up({ note })} multiline />)}
                {wide(<Photo label="Photo (without one, the gold line drawing shows)" value={p.photo} onChange={(photo) => up({ photo })} />)}
              </>
            )}
          </List>
        </Tabs.Content>

        <Tabs.Content value="gallery" className="mt-6">
          <p className="mb-4 text-sm text-muted">The gallery section shows on the site once it has at least one visible photo.</p>
          <List<GalleryItem>
            items={c.gallery}
            onChange={(gallery) => setC((p) => ({ ...p, gallery }))}
            title={(g) => g.caption || (g.photo ? "Photo" : "New photo (upload one)")}
            addLabel="Add a photo"
            make={() => ({ id: `photo-${Date.now()}`, photo: "", caption: "", hidden: false })}
          >
            {(g, up) => (
              <>
                {wide(<Photo label="Photo (items without a photo are dropped when you save)" value={g.photo} onChange={(photo) => up({ photo })} />)}
                {wide(<Field label="Caption (optional, also used as the description for screen readers)" value={g.caption} onChange={(caption) => up({ caption })} />)}
              </>
            )}
          </List>
        </Tabs.Content>

        <Tabs.Content value="business" className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Business name" value={b.name} onChange={(name) => biz({ name })} />
          <Money label="Consultation fee" value={b.fee} onChange={(fee) => biz({ fee: fee ?? 0 })} />
          <Field label="Founder name" value={b.founderName} onChange={(founderName) => biz({ founderName })} />
          <Field label="Years of practice" value={b.founderYears} onChange={(founderYears) => biz({ founderYears })} hint="A number. Leave empty to hide it." />
          {wide(<Field label="Founder line" value={b.founderBio} onChange={(founderBio) => biz({ founderBio })} multiline />)}
          {wide(<Photo label="Founder photo (without one, the initials show)" value={b.founderPhoto} onChange={(founderPhoto) => biz({ founderPhoto })} />)}
          <Field label="Phone (as shown)" value={b.phone} onChange={(phone) => biz({ phone })} hint="e.g. +91 98765 43210" />
          <Field label="WhatsApp number" value={b.whatsapp} onChange={(whatsapp) => biz({ whatsapp })} hint="Country code and number, digits only: 919876543210" />
          <Field label="Email" type="email" value={b.email} onChange={(email) => biz({ email })} />
          <Field label="Opening hours" value={b.openingHours} onChange={(openingHours) => biz({ openingHours })} />
          {wide(<Field label="Street and landmark" value={b.street} onChange={(street) => biz({ street })} />)}
          <Field label="City" value={b.locality} onChange={(locality) => biz({ locality })} />
          <Field label="State" value={b.region} onChange={(region) => biz({ region })} />
          <Field label="PIN code" value={b.postalCode} onChange={(postalCode) => biz({ postalCode })} />
          <Field label="Instagram link" value={b.instagram} onChange={(instagram) => biz({ instagram })} hint="Full link starting https://" />
          <Field label="Facebook link" value={b.facebook} onChange={(facebook) => biz({ facebook })} />
          <Field label="YouTube link" value={b.youtube} onChange={(youtube) => biz({ youtube })} />
          <Field label="Google Business Profile link" value={b.googleBusinessProfile} onChange={(googleBusinessProfile) => biz({ googleBusinessProfile })} />
        </Tabs.Content>

        <Tabs.Content value="text" className="mt-6 grid gap-5">
          <Field label="Line under the title" value={c.hero.subline} onChange={(subline) => setC((p) => ({ ...p, hero: { ...p.hero, subline } }))} />
          <Field label="Hero sentence" value={c.hero.title} onChange={(title) => setC((p) => ({ ...p, hero: { ...p.hero, title } }))} />
          <Field label="Consultation card line" value={c.text.consultation} onChange={(consultation) => setC((p) => ({ ...p, text: { ...p.text, consultation } }))} />
          <Field label="Collection intro" value={c.text.collection} onChange={(collection) => setC((p) => ({ ...p, text: { ...p.text, collection } }))} />
          <Field label="Gallery intro" value={c.text.gallery} onChange={(gallery) => setC((p) => ({ ...p, text: { ...p.text, gallery } }))} />
          <Field label="Visit intro" value={c.text.visit} onChange={(visit) => setC((p) => ({ ...p, text: { ...p.text, visit } }))} />
        </Tabs.Content>

        <Tabs.Content value="faq" className="mt-6">
          <List<Faq & { hidden?: boolean }>
            items={c.faqs}
            onChange={(faqs) => setC((p) => ({ ...p, faqs }))}
            title={(f) => f.q}
            addLabel="Add a question"
            make={() => ({ q: "New question", a: "" })}
          >
            {(f, up) => (
              <>
                {wide(<Field label="Question" value={f.q} onChange={(q) => up({ q })} />)}
                {wide(<Field label="Answer" value={f.a} onChange={(a) => up({ a })} multiline />)}
              </>
            )}
          </List>
        </Tabs.Content>

        <Tabs.Content value="disclaimer" className="mt-6">
          <Field label="Disclaimer (footer and /disclaimer page)" value={c.disclaimer} onChange={(disclaimer) => setC((p) => ({ ...p, disclaimer }))} multiline />
        </Tabs.Content>
      </Tabs.Root>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-rule bg-paper/95 backdrop-blur">
        <div className="container flex min-h-20 max-w-4xl flex-wrap items-center justify-between gap-3 py-3">
          <p role="status" className={`text-sm ${status?.kind === "error" ? "text-error" : "text-muted"}`}>
            {status?.text ?? (dirty ? "You have unsaved changes." : "Everything is saved.")}
          </p>
          <div className="flex gap-2">
            {dirty && (
              <button type="button" onClick={() => setC(JSON.parse(saved))} className="btn btn-line" disabled={pending}>
                Undo changes
              </button>
            )}
            <button type="button" onClick={save} disabled={!dirty || pending} className="btn btn-gold">
              {pending ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
