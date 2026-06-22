"use client";

import { useState } from "react";

export function ContactForm({ projectNames }: { projectNames: string[] }) {
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-2xl text-gold-dark">
          ✓
        </div>
        <h3 className="mt-4 font-display text-2xl font-light text-ink">Thank you.</h3>
        <p className="mt-2 text-sm text-ink/65">
          An advisor will be in touch within one business day. For anything urgent,
          call +44 20 7946 0188.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-xs uppercase tracking-wider text-ink/50">
            Project of interest
          </span>
          <select
            name="project"
            className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink outline-none focus:border-gold"
            defaultValue=""
          >
            <option value="">Any / not sure yet</option>
            {projectNames.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-xs uppercase tracking-wider text-ink/50">
            Message
          </span>
          <textarea
            name="message"
            rows={4}
            placeholder="Budget, preferred location, timeline…"
            className="w-full resize-none rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink outline-none placeholder:text-ink/35 focus:border-gold"
          />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-3 text-xs text-ink/55">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 accent-gold"
        />
        <span>
          I consent to Solara processing my data to respond to my enquiry, in line with the
          privacy policy.
        </span>
      </label>

      <button
        type="submit"
        disabled={!consent}
        className="mt-6 w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-50"
      >
        Request a call
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-ink/50">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink outline-none focus:border-gold"
      />
    </label>
  );
}
