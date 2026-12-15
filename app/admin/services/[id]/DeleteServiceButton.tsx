"use client";

import { deleteServicePage } from "../actions";

export default function DeleteServiceButton({ id }: { id: string }) {
  return (
    <form
      action={deleteServicePage}
      onSubmit={(e) => {
        if (!confirm("Delete this service page? This cannot be undone.")) e.preventDefault();
      }}
      className="mt-10 border-t border-slate-200 pt-6"
    >
      <input type="hidden" name="id" value={id} />
      <p className="text-xs text-slate-500 mb-3">
        Deleting removes this page for good. Its address then sends visitors to the linked guide.
      </p>
      <button type="submit" className="text-sm font-bold text-red-600 hover:text-red-700">
        Delete this service page
      </button>
    </form>
  );
}
