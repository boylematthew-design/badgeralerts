import type { ReactNode } from "react";

// Simple illustrations for each service on a service page, chosen per service in /admin/services
// (the keys are listed in SERVICE_GRAPHICS in lib/service-pages.ts). They're flat mock-ups in the
// brand colours: Ink panel, Paper cards, Lime highlights. They're decorative (aria-hidden): the
// service's heading, description and bullets carry the meaning as real text.

function Panel({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="bg-ink rounded-[20px] p-5 sm:p-7 aspect-[4/3] flex items-center justify-center select-none overflow-hidden"
    >
      <div className="w-full max-w-[340px]">{children}</div>
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-paper rounded-[14px] p-4 text-ink ${className}`}>{children}</div>;
}

const Label = ({ children }: { children: ReactNode }) => (
  <div className="text-[10px] font-semibold tracking-[0.08em] uppercase text-muted mb-2">{children}</div>
);

function Stars({ count = 5, className = "text-[14px]" }: { count?: number; className?: string }) {
  return (
    <span className={`text-accent tracking-[1px] ${className}`}>
      {"★".repeat(count)}
      <span className="text-border-strong">{"★".repeat(5 - count)}</span>
    </span>
  );
}

function PerformanceReport() {
  const bars = [38, 52, 46, 64, 58, 76, 88];
  return (
    <Card>
      <Label>Profile performance</Label>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[["Views", "4,812"], ["Calls", "126"], ["Directions", "309"]].map(([k, v]) => (
          <div key={k}>
            <div className="text-[10px] text-muted">{k}</div>
            <div className="font-heading font-bold text-[17px] tracking-[-0.03em]">{v}</div>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1.5 h-[72px]">
        {bars.map((h, i) => (
          <div key={i} className={`flex-1 rounded-t-[4px] ${i === bars.length - 1 ? "bg-accent" : "bg-border"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 text-[11px] font-medium text-accent">▲ 18% more interactions than last month</div>
    </Card>
  );
}

function ProfileChecklist() {
  const rows: [string, boolean][] = [
    ["Primary category", true],
    ["Services & prices", true],
    ["Attributes", false],
    ["Opening hours", true],
    ["Messaging & booking", false],
  ];
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <Label>Profile audit</Label>
        <span className="text-[11px] font-semibold text-accent">72% complete</span>
      </div>
      <div className="h-1.5 rounded-full bg-border mb-4">
        <div className="h-full w-[72%] rounded-full bg-accent" />
      </div>
      <ul className="space-y-2">
        {rows.map(([label, done]) => (
          <li key={label} className="flex items-center justify-between text-[12.5px]">
            <span>{label}</span>
            <span className={done ? "text-accent font-semibold" : "text-warn font-semibold"}>{done ? "✓ Done" : "To fix"}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function PhotoGrid() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="col-span-2 row-span-2 rounded-[12px] bg-accent aspect-square flex items-end p-3">
        <span className="bg-paper rounded-full text-[10px] font-semibold px-2 py-0.5 text-ink">Team at work</span>
      </div>
      <div className="rounded-[12px] bg-lime aspect-square" />
      <div className="rounded-[12px] bg-paper aspect-square flex items-center justify-center text-[18px] text-ink">▶</div>
      <div className="rounded-[12px] bg-line-dark aspect-square" />
      <div className="rounded-[12px] bg-paper aspect-square" />
      <div className="rounded-[12px] bg-lime aspect-square flex items-center justify-center text-[11px] font-semibold text-ink">+24</div>
    </div>
  );
}

function ReviewStars() {
  return (
    <div className="space-y-3">
      <Card className="flex items-center gap-4">
        <div className="font-heading font-extrabold text-[34px] tracking-[-0.04em] leading-none">4.9</div>
        <div>
          <Stars />
          <div className="text-[11px] text-muted mt-0.5">212 reviews · 18 this month</div>
        </div>
      </Card>
      <Card>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[12px] font-semibold">Sarah K.</span>
          <span className="text-[10px] text-muted">2 days ago</span>
        </div>
        <Stars className="text-[12px]" />
        <p className="text-[12px] text-mid mt-1 leading-[1.45]">Fixed our boiler the same day & explained everything clearly…</p>
      </Card>
    </div>
  );
}

function ReviewReply() {
  return (
    <div className="space-y-2.5">
      <Card>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[12px] font-semibold">James P.</span>
          <Stars count={2} className="text-[12px]" />
        </div>
        <p className="text-[12px] text-mid leading-[1.45]">Food was great but we waited 40 minutes for a table.</p>
      </Card>
      <div className="ml-6 bg-lime rounded-[14px] p-4 text-ink">
        <div className="text-[10px] font-semibold tracking-[0.08em] uppercase mb-1">Reply from the owner</div>
        <p className="text-[12px] leading-[1.45]">Thanks James, sorry about the wait. We&apos;ve added online booking so it won&apos;t happen again.</p>
      </div>
    </div>
  );
}

function PostsCalendar() {
  const days = Array.from({ length: 21 }, (_, i) => i);
  const planned: Record<number, string> = { 2: "Offer", 8: "Update", 12: "Event", 16: "Offer" };
  return (
    <Card>
      <Label>Posts & offers plan</Label>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d) => (
          <div
            key={d}
            className={`aspect-square rounded-[6px] text-[8.5px] font-semibold flex items-center justify-center ${
              planned[d] ? (planned[d] === "Offer" ? "bg-accent text-paper" : "bg-lime text-ink") : "bg-surface"
            }`}
          >
            {planned[d] ?? ""}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[10px] border border-border px-3 py-2 text-[11.5px]">
        <span className="font-semibold">20% off weekday lunches</span>
        <span className="text-muted"> · Code LUNCH20</span>
      </div>
    </Card>
  );
}

function MenuCard() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <Label>Menu</Label>
        <span className="text-[10px] text-muted">Updated today</span>
      </div>
      <ul className="space-y-2.5">
        {[["Moules frites", "£16"], ["Fish & chips", "£15"], ["Sticky toffee pudding", "£7"]].map(([dish, price]) => (
          <li key={dish} className="flex items-center gap-3 text-[12.5px]">
            <span className="w-9 h-9 rounded-[8px] bg-lime flex-shrink-0" />
            <span className="flex-1">{dish}</span>
            <span className="font-semibold">{price}</span>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-2 gap-2 mt-4">
        <span className="rounded-full bg-accent text-paper text-[11px] font-semibold text-center py-1.5">Book a table</span>
        <span className="rounded-full border border-accent text-accent text-[11px] font-semibold text-center py-1.5">Order online</span>
      </div>
    </Card>
  );
}

function MapApps() {
  const rows: [string, string, boolean][] = [
    ["Google Maps", "Listed", true],
    ["Apple Maps", "Listed", true],
    ["Bing Maps", "Missing", false],
    ["Yelp", "Wrong phone", false],
    ["Facebook", "Listed", true],
  ];
  return (
    <Card>
      <Label>Where you&apos;re listed</Label>
      <ul className="divide-y divide-border">
        {rows.map(([name, status, ok]) => (
          <li key={name} className="flex items-center justify-between py-2 text-[12.5px]">
            <span className="font-medium">{name}</span>
            <span className={`text-[11px] font-semibold ${ok ? "text-accent" : "text-warn"}`}>{status}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SponsoredPin() {
  return (
    <div className="space-y-2.5">
      {[["Sponsored", "Your business", true], ["", "Competitor A", false], ["", "Competitor B", false]].map(([tag, name, you], i) => (
        <div key={i} className={`rounded-[14px] p-3.5 flex items-center gap-3 ${you ? "bg-lime text-ink" : "bg-paper text-ink"}`}>
          <span className={`w-7 h-7 flex-shrink-0 ${you ? "bg-ink rounded-[6px]" : "bg-border-strong rounded-full"}`} />
          <div className="flex-1 min-w-0">
            {tag && <div className="text-[10px] font-semibold tracking-[0.08em] uppercase">{tag}</div>}
            <div className="text-[13px] font-semibold">{name}</div>
            <Stars count={you ? 5 : 4} className="text-[11px]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function RankGrid() {
  // Map pack positions across a local grid: green is top 3, lime is 4–10, grey is outside.
  const grid = [
    [3, 2, 4, 7, 12],
    [2, 1, 1, 3, 8],
    [4, 1, 1, 2, 5],
    [6, 3, 2, 4, 9],
    [11, 7, 5, 8, 14],
  ];
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <Label>Map pack rank grid</Label>
        <span className="text-[10px] font-semibold text-warn">1 spam listing</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {grid.flat().map((rank, i) => (
          <div
            key={i}
            className={`aspect-square rounded-full flex items-center justify-center text-[11px] font-semibold ${
              rank <= 3 ? "bg-accent text-paper" : rank <= 10 ? "bg-lime text-ink" : "bg-border text-mid"
            }`}
          >
            {rank > 10 ? "10+" : rank}
          </div>
        ))}
      </div>
    </Card>
  );
}

const GRAPHICS: Record<string, () => ReactNode> = {
  "performance-report": PerformanceReport,
  "profile-checklist": ProfileChecklist,
  "photo-grid": PhotoGrid,
  "review-stars": ReviewStars,
  "review-reply": ReviewReply,
  "posts-calendar": PostsCalendar,
  "menu-card": MenuCard,
  "map-apps": MapApps,
  "sponsored-pin": SponsoredPin,
  "rank-grid": RankGrid,
};

export function hasServiceGraphic(name: string | null | undefined): boolean {
  return !!name && name in GRAPHICS;
}

export default function ServiceGraphic({ name }: { name: string }) {
  const Graphic = GRAPHICS[name];
  if (!Graphic) return null;
  return (
    <Panel>
      <Graphic />
    </Panel>
  );
}
