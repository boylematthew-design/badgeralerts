// Shared class strings for the free tools, so every tool's forms look the same. The classes starting
// "tool-" & "plain-btn" / "site-btn" are in app/site.css.

export const card = "tool-panel";
export const label = "block text-[17px] font-semibold text-ink mb-1.5";
export const hint = "text-[16px] text-muted mt-1 leading-[1.45]";
export const input = "tool-input";
export const textarea = `${input} min-h-[110px] font-[inherit] leading-[1.5]`;
export const btn = "site-btn";
export const btnGhost = "plain-btn";
export const btnSmall = "plain-btn plain-btn-small";
export const h2 = "tool-h2";
export const h3 = "tool-h3";
export const tabBtn = (active: boolean) => `plain-btn plain-btn-small${active ? " is-active" : ""}`;
export const errorBox = "bg-danger-soft text-danger text-[17px] px-3 py-2.5";
export const codeBox =
  "w-full border border-border bg-surface px-3 py-2.5 font-mono text-[15px] leading-[1.5] text-ink whitespace-pre overflow-x-auto max-h-[360px]";
