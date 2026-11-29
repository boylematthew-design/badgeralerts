// "Link anchor" field for a tip or section: the readable #part of its link on the guide page,
// e.g. /blog/ecommerce-seo#products-gift-guides. The server cleans whatever is typed and makes it
// unique (lib/anchors-server.ts), so this is a plain input. Works in server and client components.

export default function AnchorField({
  defaultValue,
  id = "anchor",
  compact = false,
}: {
  defaultValue?: string | null;
  id?: string;
  compact?: boolean; // smaller version for the section editor
}) {
  return (
    <div>
      <label htmlFor={id} className={`block font-bold text-slate-700 ${compact ? "text-xs mb-1" : "text-sm mb-2"}`}>
        Link anchor <span className="text-slate-400 font-normal">(optional)</span>
      </label>
      <div className="flex items-center border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-emerald-500 bg-white">
        <span aria-hidden="true" className={`pl-4 text-slate-400 font-mono ${compact ? "text-xs" : "text-sm"}`}>#</span>
        <input
          id={id}
          name="anchor"
          defaultValue={defaultValue ?? ""}
          maxLength={60}
          placeholder="made from the title if left blank"
          className={`w-full min-w-0 rounded-xl pl-1 pr-4 font-mono text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none ${compact ? "py-2 text-xs" : "py-3 text-sm"}`}
        />
      </div>
      <p className={`text-slate-400 mt-1.5 ${compact ? "text-[11px]" : "text-xs"}`}>
        The end of its link, e.g. #gift-guides. Short and descriptive helps search engines and AI tools. Changing
        it later breaks links people have already shared.
      </p>
    </div>
  );
}
