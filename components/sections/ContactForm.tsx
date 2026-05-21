"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "general", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Something went wrong");
      setStatus("ok");
      setForm({ name: "", email: "", subject: "general", message: "" });
    } catch (err: any) {
      setStatus("err");
      setError(err?.message ?? "Could not send. Try again.");
    }
  }

  if (status === "ok") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center bg-cream rounded-sm border border-stone/10 p-10"
      >
        <div className="font-display text-3xl text-stone mb-3">Merci.</div>
        <p className="text-bark/80 leading-relaxed">
          We'll write back within one business day. Tuesday through Sunday — Mondays the kitchen is closed.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field label="Your name" required value={form.name}
        onChange={(v) => setForm({ ...form, name: v })} />
      <Field label="Email" type="email" required value={form.email}
        onChange={(v) => setForm({ ...form, email: v })} />
      <SelectField
        label="What's it about?"
        value={form.subject}
        onChange={(v) => setForm({ ...form, subject: v })}
        options={[
          { value: "general", label: "General question" },
          { value: "custom-cake", label: "Custom celebration cake" },
          { value: "press", label: "Press / media" },
          { value: "wholesale", label: "Wholesale enquiry" },
        ]}
      />
      <TextareaField
        label="Your message"
        required
        value={form.message}
        onChange={(v) => setForm({ ...form, message: v })}
      />

      {error && <p className="text-sm text-terracotta">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full sm:w-auto disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}

function Field({ label, value, onChange, type = "text", required = false }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.25em] text-bark/70 mb-2">
        {label}{required && <span className="text-terracotta"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-cream border border-stone/15 rounded-sm px-4 py-3 text-stone focus:outline-none focus:border-terracotta transition-colors"
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.25em] text-bark/70 mb-2">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-cream border border-stone/15 rounded-sm px-4 py-3 text-stone focus:outline-none focus:border-terracotta transition-colors"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

function TextareaField({ label, value, onChange, required = false }: {
  label: string; value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.25em] text-bark/70 mb-2">
        {label}{required && <span className="text-terracotta"> *</span>}
      </span>
      <textarea
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        className="w-full bg-cream border border-stone/15 rounded-sm px-4 py-3 text-stone focus:outline-none focus:border-terracotta transition-colors resize-y"
      />
    </label>
  );
}
