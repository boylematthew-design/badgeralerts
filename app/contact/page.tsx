"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { trackLead } from "@/lib/analytics";
import { BUSINESS_PHONE } from "@/lib/footer-links";

const inputClass =
  "w-full px-4 py-3 text-[14px] bg-white border border-border rounded-[10px] text-ink placeholder:text-muted outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition-all";

const selectClass =
  "w-full px-4 py-3 text-[14px] bg-white border border-border rounded-[10px] text-ink outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition-all";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // Links from the guides pre-fill the form: "Get it listed" in a Tools box
  // (/contact?subject=Tool%20listing&tip=...). Only a subject from the dropdown is accepted; the tip
  // is plain text that just seeds the message (React shows it as text, and the email escapes it),
  // so it can't inject anything.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject");
    const tip = params.get("tip")?.slice(0, 200);
    let message = "";
    if (subject === "Tool listing") {
      message = `I'd like my tool to be considered for listing${tip ? ` on the tip "${tip}"` : ""}.\n\nTool name:\nWebsite:\nFree or paid:\nHow it helps:`;
    } else {
      return;
    }
    // Reading the URL is a one-off sync with the browser after hydration, so the page itself still
    // pre-renders in full for search engines.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData((current) => ({ ...current, subject, message: current.message || message }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: formData.name, email: formData.email, subject: formData.subject, message: formData.message, honeypot: formData.website }),
    });

    if (res.ok) {
      setSent(true);
      // The server also says "success" to bots that fill in the hidden field, so skip those.
      if (!formData.website) trackLead("contact");
    } else {
      setError("Something went wrong. Please try again or email me directly.");
    }
    setLoading(false);
  };

  return (
    <div className="bg-paper text-ink">
      <Navbar />
      <PageHero
        eyebrow="Contact"
        title={<>Get in <em>touch</em></>}
        intro={<>Have a project in mind, or a question? I&apos;d love to hear from you.</>}
        width="max-w-[1060px]"
      />
      <main className="max-w-[1060px] mx-auto px-7 md:px-12 py-14 md:py-20">

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">

          {/* Left — contact info */}
          <div className="flex flex-col gap-4">
            {/* Booking — /book redirects to the booking tool (see next.config.ts) */}
            <div className="border border-accent rounded-[14px] p-5">
              <div className="w-9 h-9 rounded-[9px] bg-accent-light flex items-center justify-center mb-3">
                <svg width="16" height="16" viewBox="0 0 24 24" className="text-accent-dark" aria-hidden="true">
                  <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-[13.5px] font-medium text-ink mb-0.5">Book a free call</h2>
              <p className="text-[13px] text-muted mb-4">Prefer to talk? Pick a time for a free 30-minute call on Google Meet.</p>
              <a
                href="/book"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light w-full py-2.5 text-[14px] flex items-center justify-center gap-2 active:translate-y-px"
              >
                Book a call
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            {[
              {
                label: "Call me",
                value: BUSINESS_PHONE.display,
                href: BUSINESS_PHONE.href,
                icon: (
                  <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
                ),
              },
              {
                label: "Email me",
                value: "hello@compoundingwins.com",
                icon: (
                  <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                ),
              },
              {
                label: "Response time",
                value: "I reply within one working day.",
                icon: (
                  <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
              },
              {
                label: "Based in",
                value: "London, United Kingdom",
                icon: (
                  <>
                    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </>
                ),
              },
            ].map((item) => (
              <div key={item.label} className="border border-border rounded-[14px] p-5">
                <div className="w-9 h-9 rounded-[9px] bg-accent-light flex items-center justify-center mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" className="text-accent-dark" aria-hidden="true">{item.icon}</svg>
                </div>
                <p className="text-[13.5px] font-medium text-ink mb-0.5">{item.label}</p>
                {"href" in item && item.href ? (
                  <a href={item.href} className="text-[13px] font-medium text-accent-dark hover:underline underline-offset-2">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-[13px] text-muted">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Right — form */}
          <div className="md:col-span-2">
            <div className="border border-border rounded-[20px] p-7 md:p-9">
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="font-heading font-bold tracking-[-0.03em] text-[22px] text-ink mb-2">Message sent!</h2>
                  <p className="text-[14px] text-mid mb-6">Thanks for reaching out. I&apos;ll get back to you within one working day.</p>
                  <Link href="/" className="text-[14px] text-accent-dark font-medium hover:underline underline-offset-2">
                    Back to home
                  </Link>
                </div>
              ) : (
                <>
                  <h2 className="text-[16px] font-medium text-ink mb-6">Send me a message</h2>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Honeypot */}
                    <div style={{ display: "none" }} aria-hidden="true">
                      <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12.5px] font-medium text-mid">Your name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" required className={inputClass} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12.5px] font-medium text-mid">Email address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane@company.com" required className={inputClass} />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-medium text-mid">Subject</label>
                      <select name="subject" value={formData.subject} onChange={handleChange} required className={selectClass}>
                        <option value="">Select a topic</option>
                        <option value="General enquiry">General enquiry</option>
                        <option value="Account help">Account help</option>
                        <option value="Billing">Billing</option>
                        <option value="Partnership">Partnership</option>
                        <option value="Tool listing">Tool listing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12.5px] font-medium text-mid">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me how I can help..."
                        required
                        rows={5}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {error && (
                      <div className="bg-danger-soft border border-danger/20 text-danger text-[13px] px-4 py-3 rounded-[10px]">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-light py-3.5 text-[15px] flex items-center justify-center gap-2 active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Sending&hellip;
                        </>
                      ) : (
                        <>
                          Send message
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
