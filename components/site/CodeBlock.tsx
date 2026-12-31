"use client";

import { useState } from "react";

// A copyable code example inside a tip. The code is real <pre><code> text, so search engines & AI
// tools can read it & people can select it by hand. It's only ever shown as text, never run.

const LANGUAGE_LABELS: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  js: "JavaScript",
  javascript: "JavaScript",
  json: "JSON",
  xml: "XML",
};

export default function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const label = language ? (LANGUAGE_LABELS[language] ?? language.toUpperCase()) : "Code";

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      // Clipboard access can be blocked (older browsers, some privacy settings).
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="code-box">
      <div>
        <strong>{label}</strong>
        <button type="button" onClick={copy} className="plain-btn">
          {status === "copied" ? "Copied" : status === "failed" ? "Select & copy" : "Copy code"}
        </button>
      </div>
      <pre><code>{code}</code></pre>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? "Code copied to clipboard" : ""}
      </span>
    </div>
  );
}
