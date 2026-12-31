"use client";

import { useState } from "react";
import { trackLead } from "@/lib/analytics";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };
const SUBJECTS = ["General enquiry", "Account help", "Billing", "Partnership", "Tool listing", "Other"];

// The contact form: same fields, /api/contact handler (which re-checks everything on the server) &
// lead tracking as the contact page.
export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const { website: honeypot, ...fields } = form;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, honeypot }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      // The server also says "success" to bots that fill in the hidden field, so skip those.
      if (!honeypot) trackLead("contact");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <p role="status">
        <strong>Message sent!</strong> Thanks for reaching out. I&apos;ll get back to you within one working day.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="fields">
      {/* Honeypot: hidden from people, filled in by bots */}
      <div style={{ display: "none" }} aria-hidden="true">
        <input type="text" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </div>
      <label>
        Your name
        <input type="text" name="name" value={form.name} onChange={onChange} autoComplete="name" maxLength={200} required />
      </label>
      <label>
        Email address
        <input type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" maxLength={320} required />
      </label>
      <label className="full">
        Subject
        <select name="subject" value={form.subject} onChange={onChange} required>
          <option value="">Select a topic</option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>
      </label>
      <label className="full">
        Message
        <textarea name="message" value={form.message} onChange={onChange} rows={4} maxLength={5000} required />
      </label>
      {status === "error" && (
        <p role="alert" className="form-error full">Something went wrong. Please try again or email me directly.</p>
      )}
      <button type="submit" disabled={status === "sending"} className="site-btn">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
