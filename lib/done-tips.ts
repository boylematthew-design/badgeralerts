// Tips a reader has ticked as done, remembered in their own browser only (localStorage), so no
// account is needed. Used by the tick box under each tip & the progress bar in the contents.

const STORAGE_KEY = "cw-done-tips";
const CHANGED = "cw-done-tips-changed";

export function readDoneTips(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
  } catch {
    return []; // storage blocked (private browsing, privacy settings): everything just shows
  }
}

export function saveDoneTip(tipId: string, done: boolean) {
  try {
    const ids = new Set(readDoneTips());
    if (done) ids.add(tipId);
    else ids.delete(tipId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Can't remember it, but the tip still folds for this visit.
  }
  window.dispatchEvent(new Event(CHANGED));
}

// Calls back whenever a tip is ticked or unticked, here or in another tab. Returns the clean-up.
export function onDoneTipsChange(callback: () => void) {
  window.addEventListener(CHANGED, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGED, callback);
    window.removeEventListener("storage", callback);
  };
}
