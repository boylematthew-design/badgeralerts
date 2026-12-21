import type { ReactNode } from "react";

// Simple illustrations for each service on a service page, chosen per service in /admin/services
// (the keys are listed in SERVICE_GRAPHICS in lib/service-pages.ts). They're flat mock-ups in the
// brand colours: Ink panel, Paper cards, Lime highlights. They're decorative (aria-hidden): the
// service's heading, description and bullets carry the meaning as real text.

function Panel({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="bg-ink rounded-[20px] p-5 sm:p-7 aspect-[4/3] flex items-center justify-center select-none"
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

// --- Ecommerce SEO ---

// A row with a name on the left and a short status on the right, used by several graphics.
function StatusRows({ rows }: { rows: [string, string, boolean][] }) {
  return (
    <ul className="divide-y divide-border">
      {rows.map(([name, status, ok]) => (
        <li key={name} className="flex items-center justify-between gap-3 py-2 text-[12.5px]">
          <span className="font-medium">{name}</span>
          <span className={`text-[11px] font-semibold text-right ${ok ? "text-accent" : "text-warn"}`}>{status}</span>
        </li>
      ))}
    </ul>
  );
}

function SalesReport() {
  const months: [number, number][] = [[62, 24], [70, 28], [66, 36], [74, 46], [72, 60], [78, 76]];
  return (
    <Card>
      <Label>Organic search</Label>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[["Visits", "+4%", "text-mid"], ["Sales", "+31%", "text-accent"]].map(([k, v, colour]) => (
          <div key={k}>
            <div className="text-[10px] text-muted">{k}</div>
            <div className={`font-heading font-bold text-[20px] tracking-[-0.03em] ${colour}`}>{v}</div>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-2.5 h-[80px]">
        {months.map(([visits, sales], i) => (
          <div key={i} className="flex-1 flex items-end gap-0.5 h-full">
            <div className="flex-1 rounded-t-[3px] bg-border-strong" style={{ height: `${visits}%` }} />
            <div className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${sales}%` }} />
          </div>
        ))}
      </div>
    </Card>
  );
}

function KeywordTargets() {
  const rows: [string, string, boolean][] = [
    ["sofas", "Too broad", false],
    ["leather sofa", "Later", false],
    ["brown leather recliner sofa", "Target", true],
    ["2 seater recliner sofa", "Position 8", true],
  ];
  return (
    <div className="space-y-2">
      {rows.map(([term, tag, win]) => (
        <div key={term} className={`rounded-[12px] px-4 py-3 flex items-center justify-between gap-3 text-ink ${win ? "bg-lime" : "bg-paper"}`}>
          <span className="text-[12.5px] font-medium">{term}</span>
          <span className={`text-[11px] font-semibold whitespace-nowrap ${win ? "" : "text-muted"}`}>{tag}</span>
        </div>
      ))}
    </div>
  );
}

function CategoryTree() {
  const rows: [string, string, string][] = [
    ["Lighting", "", "bg-paper"],
    ["Outdoor lighting", "ml-6", "bg-paper"],
    ["Soffit lights", "ml-12", "bg-lime"],
    ["Wall lights", "ml-12", "bg-paper"],
    ["Indoor lighting", "ml-6", "bg-paper"],
  ];
  return (
    <div className="space-y-2">
      <div className="text-[11px] text-muted-dark mb-3">Home › Lighting › Outdoor lighting › <span className="text-lime">Soffit lights</span></div>
      {rows.map(([name, indent, colour]) => (
        <div key={name} className={`${indent} ${colour} rounded-[10px] px-3.5 py-2.5 text-[12.5px] font-semibold text-ink`}>{name}</div>
      ))}
    </div>
  );
}

function ProductPage() {
  return (
    <Card>
      <div className="flex gap-3 mb-3">
        <div className="w-[72px] h-[72px] rounded-[10px] bg-accent flex-shrink-0" />
        <div>
          <div className="text-[13px] font-semibold leading-[1.3]">Women&apos;s waterproof walking boots, wide fit</div>
          <div className="font-heading font-bold text-[16px] mt-1">£95</div>
        </div>
      </div>
      <StatusRows rows={[["Waterproof rating", "Answered", true], ["Wide fit sizes", "Answered", true], ["Who it's for", "Missing", false], ["Care instructions", "Missing", false]]} />
    </Card>
  );
}

function BuyingGuide() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>Buying guide</Label>
        <div className="font-heading font-bold text-[16px] tracking-[-0.03em] leading-[1.25] mb-3">How to choose a king-size bed</div>
        <ul className="space-y-1.5 text-[12px] text-mid">
          {["What size room do you need?", "Which frame suits you?", "How much should you pay?"].map((q) => <li key={q}>{q}</li>)}
        </ul>
      </Card>
      <div className="text-center text-[13px] text-lime leading-none">↕</div>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12.5px] font-semibold">Category: King-size beds</div>
    </div>
  );
}

function ProductImages() {
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-4 gap-2">
        {["Front", "Back", "Cuff"].map((v, i) => (
          <div key={v} className={`aspect-square rounded-[10px] flex items-end p-2 text-[10px] font-semibold ${i === 0 ? "bg-lime text-ink" : "bg-paper text-ink"}`}>{v}</div>
        ))}
        <div className="aspect-square rounded-[10px] bg-accent text-white flex items-center justify-center text-[16px]">▶</div>
      </div>
      <Card>
        <Label>File name</Label>
        <div className="text-[12px] text-muted line-through">IMG_1235.jpg</div>
        <div className="text-[12px] font-semibold text-accent mb-3">mens-navy-merino-wool-jumper.jpg</div>
        <Label>Alt text</Label>
        <div className="text-[12px]">Men&apos;s navy merino wool crew neck jumper, front view</div>
      </Card>
    </div>
  );
}

function ShoppingFeed() {
  return (
    <Card>
      <Label>Product feed</Label>
      <StatusRows rows={[["Title, price & image", "Complete", true], ["Stock", "Doesn't match site", false], ["Material & colour", "Missing", false], ["Product highlights", "Missing", false], ["Best seller label", "Added", true]]} />
    </Card>
  );
}

function AiReadiness() {
  return (
    <div className="space-y-2.5">
      <div className="bg-lime rounded-[14px] rounded-br-[4px] ml-8 px-4 py-3 text-ink text-[12.5px] leading-[1.45]">
        Order me a black lanyard pack under £20, delivered by Friday
      </div>
      <Card>
        <Label>What the AI agent can see</Label>
        <StatusRows rows={[["Price", "Visible", true], ["Delivery times", "Hidden", false], ["Returns policy", "Visible", true], ["Guest checkout", "Blocked", false]]} />
      </Card>
    </div>
  );
}

function PromptTracking() {
  return (
    <Card>
      <Label>Prompts tracked</Label>
      <ul className="space-y-3">
        {([["Is [your shop] legit?", 80], ["Best waterproof walking boots for wide feet", 45], ["Where to buy sustainable kids' clothes", 15]] as [string, number][]).map(([prompt, share]) => (
          <li key={prompt}>
            <div className="flex items-start justify-between gap-3 text-[12px] mb-1.5">
              <span className="leading-[1.35]">{prompt}</span>
              <span className="font-semibold">{share}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-border"><div className="h-full rounded-full bg-accent" style={{ width: `${share}%` }} /></div>
          </li>
        ))}
      </ul>
      <div className="text-[10.5px] text-muted mt-3">How often your shop is mentioned</div>
    </Card>
  );
}

function ProductReviews() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-semibold">Air fryer</span>
        <Stars />
      </div>
      <p className="text-[12px] text-mid leading-[1.45] mb-3">Chips were crispy in 15 minutes & the basket goes in the dishwasher.</p>
      <StatusRows rows={[["Arrived on time", "Yes", true], ["Clear instructions", "Yes", true], ["Easy to clean", "Very", true]]} />
      <div className="mt-2 inline-block rounded-full border border-border-strong px-3 py-1 text-[11px] font-semibold">Sort: Lowest rated</div>
    </Card>
  );
}

function RedditInsights() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>What people like</Label>
        <div className="flex flex-wrap gap-1.5">
          {["Comfortable", "Lasts years", "True to size"].map((t) => <span key={t} className="rounded-full bg-accent-light text-accent px-2.5 py-1 text-[11px] font-semibold">{t}</span>)}
        </div>
      </Card>
      <Card>
        <Label>What they don&apos;t</Label>
        <div className="flex flex-wrap gap-1.5">
          {["Slow delivery", "Laces fray"].map((t) => <span key={t} className="rounded-full border border-border-strong text-warn px-2.5 py-1 text-[11px] font-semibold">{t}</span>)}
        </div>
      </Card>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12px] font-semibold">Most compared with: Competitor A</div>
    </div>
  );
}

function PressMentions() {
  return (
    <Card>
      <Label>Brand mentions</Label>
      <StatusRows rows={[["Christmas gift guide", "Linked", true], ["YouTube review", "Linked", true], ["Lifestyle blog", "Ask for a link", false], ["Forum thread", "Wrong price", false]]} />
    </Card>
  );
}

function SalesFunnel() {
  const steps: [string, number][] = [["Product page", 100], ["Basket", 62], ["Checkout", 48], ["Purchase", 19]];
  return (
    <Card>
      <Label>Where shoppers leave</Label>
      <ul className="space-y-2.5">
        {steps.map(([name, width], i) => (
          <li key={name}>
            <div className="flex justify-between text-[12px] mb-1">
              <span className="font-medium">{name}</span>
              {i === steps.length - 1 && <span className="text-[11px] font-semibold text-warn">Biggest drop</span>}
            </div>
            <div className={`h-4 rounded-[5px] ${i === steps.length - 1 ? "bg-lime" : "bg-accent"}`} style={{ width: `${width}%` }} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AccessibilityCheck() {
  return (
    <Card>
      <Label>Checkout check</Label>
      <div className="text-[11px] font-semibold mb-1">Postcode</div>
      <div className="rounded-[8px] border-2 border-accent px-3 py-2 text-[12px] mb-3">CF10 1AA</div>
      <StatusRows rows={[["Text contrast", "Pass", true], ["Form labels", "Pass", true], ["Basket icon name", "To fix", false], ["Keyboard only", "To fix", false]]} />
    </Card>
  );
}

function RepeatSales() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>Coffee beans, 1kg</Label>
        <div className="rounded-[10px] border border-border px-3 py-2.5 flex justify-between text-[12.5px] mb-2"><span>One-off</span><span className="font-semibold">£20</span></div>
        <div className="rounded-[10px] border-2 border-accent px-3 py-2.5 flex justify-between text-[12.5px]"><span className="font-semibold">Every 4 weeks</span><span className="font-semibold">£18</span></div>
      </Card>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12.5px]"><span className="font-semibold">Refer a friend:</span> £5 off for them, £5 credit for you</div>
    </div>
  );
}

// --- Organic traffic decline ---

function TrafficDrop() {
  const weeks = [84, 88, 86, 92, 90, 48, 42, 40];
  return (
    <Card>
      <Label>Organic clicks by week</Label>
      <div className="flex items-end gap-1.5 h-[90px] mb-2">
        {weeks.map((h, i) => <div key={i} className={`flex-1 rounded-t-[3px] ${i < 5 ? "bg-accent" : "bg-border-strong"}`} style={{ height: `${h}%` }} />)}
      </div>
      <div className="flex justify-between text-[10.5px] text-muted mb-2"><span>Before</span><span>After</span></div>
      <StatusRows rows={[["Desktop", "No change", true], ["Mobile", "Down 61%", false]]} />
    </Card>
  );
}

function ChangeTimeline() {
  const rows: [string, string, boolean][] = [
    ["2 March", "New product pages added", false],
    ["9 March", "Plugin update", false],
    ["14 March", "Algorithm update starts", true],
    ["16 March", "Traffic falls", true],
  ];
  return (
    <div className="space-y-2">
      {rows.map(([date, event, match]) => (
        <div key={date} className={`rounded-[12px] px-4 py-3 flex items-center gap-4 text-ink text-[12.5px] ${match ? "bg-lime" : "bg-paper"}`}>
          <span className={`w-[58px] flex-shrink-0 text-[11px] font-semibold ${match ? "" : "text-muted"}`}>{date}</span>
          <span className="font-medium">{event}</span>
        </div>
      ))}
    </div>
  );
}

function DemandTrend() {
  const rows: [string, number, number][] = [["Garden furniture", 90, 58], ["Patio heaters", 76, 44], ["Your website", 82, 52]];
  return (
    <Card>
      <Label>This year against last year</Label>
      <ul className="space-y-3">
        {rows.map(([name, last, now]) => (
          <li key={name}>
            <div className="text-[12px] font-medium mb-1.5">{name}</div>
            <div className="h-2 rounded-full bg-border-strong mb-1" style={{ width: `${last}%` }} />
            <div className="h-2 rounded-full bg-accent" style={{ width: `${now}%` }} />
          </li>
        ))}
      </ul>
      <div className="text-[10.5px] text-muted mt-3">Searches are down across the industry</div>
    </Card>
  );
}

function SearchResults() {
  const rows: [string, string][] = [["AI answer", "bg-lime py-5"], ["Video", "bg-paper py-2.5"], ["Forum thread", "bg-paper py-2.5"]];
  return (
    <div className="space-y-2 text-ink text-[12.5px] font-semibold">
      <div className="rounded-full border border-line-dark px-4 py-2 text-[12px] font-normal text-muted-dark">how to descale a kettle</div>
      {rows.map(([name, style]) => <div key={name} className={`rounded-[12px] px-4 ${style}`}>{name}</div>)}
      <div className="rounded-[12px] px-4 py-2.5 bg-accent text-white flex justify-between"><span>Your page</span><span className="text-[11px]">Still number 1</span></div>
    </div>
  );
}

function CompetitorRanks() {
  return (
    <Card>
      <Label>Who ranks now</Label>
      <StatusRows rows={[["Competitor A", "New ad", false], ["Competitor B", "Up 4 places", false], ["Competitor C", "Up 2 places", false]]} />
      <div className="mt-1 rounded-[8px] bg-lime px-3 py-2 flex justify-between text-[12.5px] font-semibold"><span>You</span><span className="text-[11px]">Down 3 places</span></div>
    </Card>
  );
}

function CrawlerCheck() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>robots.txt</Label>
        <div className="text-[12.5px] leading-[1.7]">User-agent: *<br /><span className="font-semibold text-warn">Disallow: /</span></div>
      </Card>
      <Card>
        <StatusRows rows={[["Google", "Blocked", false], ["Bing", "Blocked", false], ["AI crawlers", "Blocked", false]]} />
      </Card>
    </div>
  );
}

function RedirectMap() {
  const rows: [string, string, boolean][] = [["/shop/oak-table", "/tables/oak", true], ["/about-us", "/about", true], ["/delivery", "Page not found", false]];
  return (
    <Card>
      <Label>Old page to new page</Label>
      <ul className="divide-y divide-border">
        {rows.map(([from, to, ok]) => (
          <li key={from} className="py-2.5 text-[12.5px]">
            <div className="text-muted">{from}</div>
            <div className={`font-semibold ${ok ? "text-accent" : "text-warn"}`}>→ {to}</div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function DuplicatePages() {
  return (
    <div className="space-y-2 text-ink text-[12.5px]">
      <div className="rounded-[12px] bg-lime px-4 py-3.5 flex justify-between gap-3 font-semibold"><span>/boots</span><span className="text-[11px]">Main version</span></div>
      {[["/boots?colour=black", "Canonical"], ["/boots?sort=price", "Canonical"], ["/tag/boots", "Noindex"]].map(([url, fix]) => (
        <div key={url} className="ml-6 rounded-[12px] bg-paper px-4 py-3 flex justify-between gap-3"><span>{url}</span><span className="text-[11px] font-semibold text-muted">{fix}</span></div>
      ))}
    </div>
  );
}

function ContentReview() {
  return (
    <Card>
      <Label>Page review</Label>
      <StatusRows rows={[["Pricing page", "Update prices", false], ["Buying guide", "Keep", true], ["AI page, 12 visits", "Add experience", false], ["AI page, 0 visits", "Remove", false], ["Expired offer", "Remove", false]]} />
    </Card>
  );
}

function ManualAction() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>Manual actions</Label>
        <div className="text-[13px] font-semibold text-warn">1 issue detected</div>
        <div className="text-[12px] text-mid mt-1">Unnatural links to your site</div>
      </Card>
      <Card>
        <StatusRows rows={[["Cause found", "Done", true], ["Evidence gathered", "Done", true], ["Review requested", "Next", false]]} />
      </Card>
    </div>
  );
}

function SpamCheck() {
  return (
    <Card>
      <Label>site:yourdomain.com</Label>
      <StatusRows rows={[["/services", "Yours", true], ["/contact", "Yours", true], ["/cheap-watches-82", "Not yours", false], ["/casino-bonus-17", "Not yours", false]]} />
      <div className="mt-2 text-[11px] text-muted">2 pages to pass to your developer</div>
    </Card>
  );
}

function AccessCheck() {
  return (
    <Card>
      <Label>Can people reach your site?</Label>
      <StatusRows rows={[["Chrome, desktop", "Loads", true], ["Safari, iPhone", "Button broken", false], ["Firefox, tablet", "Loads", true], ["From Germany", "Blocked", false], ["SSL certificate", "Expired", false]]} />
    </Card>
  );
}

function HreflangCheck() {
  return (
    <Card>
      <Label>Country versions</Label>
      <StatusRows rows={[["English, UK", "Links back", true], ["English, US", "Links back", true], ["French, France", "Page missing", false], ["German, Germany", "No link back", false]]} />
    </Card>
  );
}

function PopupCheck() {
  return (
    <div className="mx-auto w-[210px] rounded-[20px] bg-paper text-ink p-3 space-y-2 text-[11.5px] font-semibold">
      <div className="rounded-[8px] bg-border px-3 py-2 text-muted">Allow notifications?</div>
      <div className="h-2 rounded-full bg-border" />
      <div className="h-2 w-2/3 rounded-full bg-border" />
      <div className="rounded-[10px] bg-lime px-3 py-5 text-center">Join our newsletter</div>
      <div className="h-2 rounded-full bg-border" />
      <div className="rounded-[8px] bg-accent text-white px-3 py-3">Accept cookies</div>
      <div className="text-center text-warn">3 things to close first</div>
    </div>
  );
}

// --- Penalty, international, migration & technical SEO ---

function HiddenText() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>What visitors see</Label>
        <div className="text-[12.5px] font-semibold mb-1">Boiler repair in Leeds</div>
        <div className="h-2 rounded-full bg-border mb-1.5" />
        <div className="h-2 w-3/4 rounded-full bg-border mb-3" />
        <div className="rounded-[8px] border-2 border-dashed border-border-strong px-3 py-2 text-[11.5px] text-muted">
          Hidden text: <span className="text-warn font-semibold">cheap boilers cheap boilers cheap boilers</span>
        </div>
      </Card>
      <Card>
        <StatusRows rows={[["Back button", "Hijacked", false], ["Redirects", "Unexpected", false], ["Plugin found", "Ad script", false]]} />
      </Card>
    </div>
  );
}

function LocalCheckout() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>Checkout, Netherlands</Label>
        <StatusRows rows={[["iDEAL", "Expected", false], ["Card", "Offered", true], ["Prices in euros", "Offered", true], ["Local returns address", "Missing", false]]} />
      </Card>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12.5px] font-semibold">December is summer in Australia</div>
    </div>
  );
}

function LanguageSwitcher() {
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-paper rounded-[12px] px-3 py-2.5 text-ink"><div className="text-[10px] text-muted">Country</div><div className="text-[12.5px] font-semibold">Switzerland</div></div>
        <div className="bg-paper rounded-[12px] px-3 py-2.5 text-ink"><div className="text-[10px] text-muted">Language</div><div className="text-[12.5px] font-semibold">Français</div></div>
      </div>
      <Card>
        <Label>Page check, French</Label>
        <StatusRows rows={[["Product details", "French", true], ["Reviews", "English", false], ["Basket button", "French", true], ["Order email", "English", false]]} />
      </Card>
    </div>
  );
}

function CountryDevice() {
  const rows: [string, number, number][] = [["UK", 62, 58], ["Germany", 70, 64], ["India", 92, 18]];
  return (
    <Card>
      <Label>Mobile share by country</Label>
      <ul className="space-y-3">
        {rows.map(([name, visits, sales]) => (
          <li key={name}>
            <div className="flex justify-between text-[12px] mb-1"><span className="font-medium">{name}</span>{sales < 30 && <span className="text-[11px] font-semibold text-warn">Gap</span>}</div>
            <div className="h-2 rounded-full bg-border-strong mb-1" style={{ width: `${visits}%` }} />
            <div className="h-2 rounded-full bg-accent" style={{ width: `${sales}%` }} />
          </li>
        ))}
      </ul>
      <div className="flex gap-4 text-[10.5px] text-muted mt-3"><span>Grey: visits</span><span>Green: sales</span></div>
    </Card>
  );
}

function PageSpeed() {
  return (
    <Card>
      <Label>Load time on slow 4G</Label>
      <ul className="space-y-2.5 mb-3">
        {([["London", 30, "1.2s"], ["Sydney", 70, "3.9s"], ["Lagos", 95, "6.1s"]] as [string, number, string][]).map(([city, w, t]) => (
          <li key={city}>
            <div className="flex justify-between text-[12px] mb-1"><span className="font-medium">{city}</span><span className="font-semibold">{t}</span></div>
            <div className="h-2 rounded-full bg-border"><div className={`h-full rounded-full ${w > 60 ? "bg-lime" : "bg-accent"}`} style={{ width: `${w}%` }} /></div>
          </li>
        ))}
      </ul>
      <StatusRows rows={[["hero-photo.png", "4.8MB", false], ["CDN", "Switched off", false]]} />
    </Card>
  );
}

function SeoSettings() {
  return (
    <Card>
      <Label>Old site against new site</Label>
      <StatusRows rows={[["Page titles", "Match", true], ["Canonical tags", "Old addresses", false], ["Thank-you page", "Noindex kept", true], ["Product pages", "Noindex added", false], ["robots.txt", "Disallow: /", false]]} />
    </Card>
  );
}

function PageSource() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>View page source</Label>
        <div className="text-[12px] leading-[1.8]">
          <div>&lt;h1&gt;Oak dining tables&lt;/h1&gt;</div>
          <div>&lt;div id=&quot;price&quot;&gt;<span className="text-warn font-semibold">&lt;/div&gt;</span></div>
          <div>&lt;div class=&quot;faq&quot;&gt;<span className="text-warn font-semibold">&lt;/div&gt;</span></div>
        </div>
      </Card>
      <Card>
        <StatusRows rows={[["Main heading", "Found", true], ["Price", "Missing", false], ["FAQ answers", "Load on click", false]]} />
      </Card>
    </div>
  );
}

function IndexingReport() {
  const weeks: [number, number][] = [[90, 8], [72, 26], [50, 48], [30, 68], [16, 82]];
  return (
    <Card>
      <Label>Pages indexed, weekly</Label>
      <div className="flex items-end gap-3 h-[90px] mb-2">
        {weeks.map(([old, now], i) => (
          <div key={i} className="flex-1 flex items-end gap-0.5 h-full">
            <div className="flex-1 rounded-t-[3px] bg-border-strong" style={{ height: `${old}%` }} />
            <div className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${now}%` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-4 text-[10.5px] text-muted mb-2"><span>Grey: old site</span><span>Green: new site</span></div>
      <StatusRows rows={[["New sitemap", "Submitted", true], ["Change of address", "Sent", true]]} />
    </Card>
  );
}

function LinkUpdates() {
  return (
    <Card>
      <Label>Links to update</Label>
      <StatusRows rows={[["Google Business Profile", "Updated", true], ["Instagram bio", "Updated", true], ["Trade directory", "Email sent", false], ["Local news article", "To do", false]]} />
      <div className="mt-2 text-[11px] text-muted">oldname.co.uk → newname.com</div>
    </Card>
  );
}

function Sitemap() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>sitemap.xml</Label>
        <div className="text-[12px] leading-[1.8]">
          <div>/services</div>
          <div>/services/boiler-repair</div>
          <div className="text-warn font-semibold">/services/heat-pumps (missing)</div>
        </div>
      </Card>
      <Card>
        <StatusRows rows={[["Google Search Console", "Submitted", true], ["Bing Webmaster Tools", "Not submitted", false]]} />
      </Card>
    </div>
  );
}

function CrawlLogs() {
  const rows: [string, number, boolean][] = [["/shoes?colour=red&size=9", 92, false], ["/shoes?sort=newest", 70, false], ["/shoes", 22, true], ["/delivery", 8, true]];
  return (
    <Card>
      <Label>Googlebot visits this month</Label>
      <ul className="space-y-2.5">
        {rows.map(([url, w, wanted]) => (
          <li key={url}>
            <div className="text-[11.5px] mb-1 truncate">{url}</div>
            <div className="h-2 rounded-full bg-border"><div className={`h-full rounded-full ${wanted ? "bg-accent" : "bg-border-strong"}`} style={{ width: `${w}%` }} /></div>
          </li>
        ))}
      </ul>
      <div className="text-[10.5px] text-muted mt-3">Most visits go to filtered pages</div>
    </Card>
  );
}

function HeadingOutline() {
  const rows: [string, string, string][] = [["H1", "Boiler repair in Leeds", ""], ["H2", "What we fix", "ml-5"], ["H3", "Combi boilers", "ml-10"], ["H3", "System boilers", "ml-10"], ["H2", "Prices", "ml-5"]];
  return (
    <div className="space-y-2">
      {rows.map(([tag, text, indent]) => (
        <div key={text} className={`${indent} ${tag === "H1" ? "bg-lime" : "bg-paper"} rounded-[10px] px-3.5 py-2.5 flex gap-3 text-[12.5px] text-ink`}>
          <span className="font-semibold w-6">{tag}</span><span>{text}</span>
        </div>
      ))}
      <div className="text-[11px] text-muted-dark pt-1">yoursite.com/boiler-repair</div>
    </div>
  );
}

// --- YouTube & Airbnb ---

function VideoIdeas() {
  const rows: [string, string, boolean][] = [["how to bleed a radiator", "High", true], ["radiator cold at the top", "High", true], ["best radiator valves", "Medium", false], ["radiator history", "Low", false]];
  return (
    <Card>
      <Label>Video ideas by search demand</Label>
      <StatusRows rows={rows} />
      <div className="mt-2 text-[10.5px] text-muted">From the Research tab & keyword tools</div>
    </Card>
  );
}

function ChannelPage() {
  return (
    <div className="bg-paper rounded-[14px] overflow-hidden text-ink">
      <div className="h-[46px] bg-accent" />
      <div className="p-4">
        <div className="flex items-center gap-3 -mt-9 mb-3">
          <div className="w-[52px] h-[52px] rounded-full bg-lime border-4 border-paper" />
          <div className="pt-6"><div className="text-[13px] font-semibold">Leeds Plumbing Tips</div><div className="text-[10.5px] text-muted">Plumbing fixes for homeowners</div></div>
        </div>
        <StatusRows rows={[["Channel trailer", "Added", true], ["Playlists", "Missing", false], ["Niche", "Clear", true]]} />
      </div>
    </div>
  );
}

function VideoChapters() {
  return (
    <Card>
      <div className="aspect-video rounded-[10px] bg-accent flex items-end p-3 mb-3">
        <span className="bg-lime text-ink rounded-[6px] px-2 py-1 text-[12px] font-bold leading-tight">I TESTED 10 AIR FRYERS</span>
      </div>
      <Label>Chapters</Label>
      <ul className="text-[12px] space-y-1">
        {[["0:00", "The test"], ["1:12", "Crispiest chips"], ["3:40", "Easiest to clean"], ["5:05", "Best overall"]].map(([t, n]) => (
          <li key={t} className="flex gap-3"><span className="text-accent font-semibold w-8">{t}</span><span>{n}</span></li>
        ))}
      </ul>
    </Card>
  );
}

function VideoAnalytics() {
  const rows: [string, number][] = [["How to bleed a radiator", 92], ["Fixing a dripping tap", 64], ["Our van tour", 12]];
  return (
    <Card>
      <Label>Watch time by video</Label>
      <ul className="space-y-2.5 mb-3">
        {rows.map(([name, w]) => (
          <li key={name}>
            <div className="text-[12px] mb-1">{name}</div>
            <div className="h-2 rounded-full bg-border"><div className={`h-full rounded-full ${w > 50 ? "bg-accent" : "bg-border-strong"}`} style={{ width: `${w}%` }} /></div>
          </li>
        ))}
      </ul>
      <StatusRows rows={[["Top search term", "bleed radiator", true]]} />
    </Card>
  );
}

function GoogleVideos() {
  return (
    <div className="space-y-2">
      <div className="rounded-full border border-line-dark px-4 py-2 text-[12px] text-muted-dark">best air fryers</div>
      <div className="flex gap-2 text-[11px] font-semibold">
        <span className="rounded-full bg-paper text-ink px-3 py-1">All</span>
        <span className="rounded-full bg-paper text-ink px-3 py-1">Videos</span>
        <span className="rounded-full bg-lime text-ink px-3 py-1">Short videos</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["Your Short", "Rival", "Your Short"].map((v, i) => (
          <div key={i} className={`aspect-[9/14] rounded-[10px] p-2 flex items-end text-[10.5px] font-semibold ${v === "Rival" ? "bg-paper text-ink" : "bg-accent text-white"}`}>{v}</div>
        ))}
      </div>
    </div>
  );
}

function ShortsPlatforms() {
  return (
    <div className="space-y-2">
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12.5px] font-semibold">One short review video</div>
      <div className="text-center text-lime text-[13px] leading-none">↓</div>
      <div className="grid grid-cols-2 gap-2">
        {["YouTube Shorts", "TikTok", "Instagram Reels", "Facebook Reels"].map((p) => (
          <div key={p} className="bg-paper rounded-[12px] px-3 py-3 text-ink text-[12px] font-semibold">{p}</div>
        ))}
      </div>
      <div className="text-[11px] text-muted-dark pt-1">Original footage, search term on the thumbnail</div>
    </div>
  );
}

function CommentReplies() {
  return (
    <div className="space-y-2.5">
      <Card>
        <div className="text-[11px] font-semibold mb-1">@sam_diy</div>
        <div className="text-[12px] text-mid leading-[1.45]">Does this work on a combi boiler too?</div>
      </Card>
      <Card className="ml-8">
        <div className="text-[11px] font-semibold text-accent mb-1">Your channel</div>
        <div className="text-[12px] text-mid leading-[1.45]">Yes, just check the pressure first. Steps at 2:10.</div>
      </Card>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12px] font-semibold">3 creators to approach for reviews</div>
    </div>
  );
}

function VideoAds() {
  return (
    <Card>
      <div className="aspect-video rounded-[10px] bg-accent relative mb-3">
        <span className="absolute left-2 top-2 rounded-[5px] bg-paper text-ink px-1.5 py-0.5 text-[10px] font-semibold">Ad</span>
        <span className="absolute right-2 bottom-2 rounded-[5px] bg-ink text-white px-2 py-1 text-[10.5px] font-semibold">Skip in 5</span>
      </div>
      <StatusRows rows={[["Version A", "4 sales", true], ["Version B", "0 sales", false]]} />
    </Card>
  );
}

function ListingCard() {
  return (
    <Card>
      <div className="aspect-[16/9] rounded-[10px] bg-accent mb-3 flex items-end p-2"><span className="rounded-full bg-lime text-ink px-2.5 py-1 text-[10.5px] font-semibold">Hot tub & sea view</span></div>
      <div className="text-[13px] font-semibold">Sea view cottage with hot tub</div>
      <div className="text-[11.5px] text-muted mb-2">Sleeps 4 · 2 beds · Free parking</div>
      <StatusRows rows={[["Busy road", "Mentioned", true], ["Earplugs", "Provided", true]]} />
    </Card>
  );
}

function TitleTest() {
  return (
    <div className="space-y-2.5">
      {[["Weeks 1 to 3", "Cosy 2-bed flat near Clapham Common", "2.1%", false], ["Weeks 4 to 6", "Sunny 2-bed with garden, 5 mins to the Tube", "3.4%", true]].map(([when, title, rate, win]) => (
        <div key={String(when)} className={`rounded-[14px] p-4 text-ink ${win ? "bg-lime" : "bg-paper"}`}>
          <div className={`text-[10.5px] font-semibold mb-1 ${win ? "" : "text-muted"}`}>{when}</div>
          <div className="text-[12.5px] font-semibold mb-1">{title}</div>
          <div className="text-[11.5px]">Search to listing: <span className="font-bold">{rate}</span></div>
        </div>
      ))}
    </div>
  );
}

function BookingSettings() {
  return (
    <Card>
      <Label>Search settings</Label>
      <ul className="divide-y divide-border">
        {[["Instant Book", true], ["Self check-in", true], ["Pets allowed", false]].map(([name, on]) => (
          <li key={String(name)} className="flex items-center justify-between py-2.5 text-[12.5px]">
            <span className="font-medium">{name}</span>
            <span className={`text-[11px] font-semibold ${on ? "text-accent" : "text-muted"}`}>{on ? "On" : "Off"}</span>
          </li>
        ))}
      </ul>
      <StatusRows rows={[["Response rate", "100%", true], ["Response time", "Within an hour", true]]} />
    </Card>
  );
}

function PricingCalendar() {
  const days: [string, string, boolean][] = [["Mon", "£95", false], ["Tue", "£95", false], ["Wed", "£98", false], ["Thu", "£105", false], ["Fri", "£150", true], ["Sat", "£165", true], ["Sun", "£110", false]];
  return (
    <Card>
      <Label>Dynamic pricing, minimum £90</Label>
      <div className="grid grid-cols-7 gap-1 mb-3">
        {days.map(([d, p, busy]) => (
          <div key={d} className={`rounded-[8px] py-2 text-center ${busy ? "bg-lime" : "bg-surface"}`}>
            <div className="text-[9.5px] text-muted">{d}</div>
            <div className="text-[11px] font-semibold">{p}</div>
          </div>
        ))}
      </div>
      <div className="text-[11.5px] text-mid">Insight: weekday bookings down on last season</div>
    </Card>
  );
}

function GuestReviews() {
  return (
    <div className="space-y-2.5">
      <div className="bg-lime rounded-[14px] rounded-bl-[4px] mr-8 px-4 py-3 text-ink text-[12px] leading-[1.45]">Hi Sarah, hope you&apos;ve settled in well. Is everything OK with the place?</div>
      <Card>
        <Label>Repeated in reviews</Label>
        <StatusRows rows={[["Doors banging at 6am", "Fix", false], ["Noisy guests", "Fix", false], ["Great location", "Keep", true]]} />
      </Card>
    </div>
  );
}

function GuestWelcome() {
  return (
    <Card>
      <Label>Waiting on arrival</Label>
      <StatusRows rows={[["Tea, coffee & milk", "Ready", true], ["Bottle of water", "Ready", true], ["Fridge & microwave in room", "Consider", false], ["Local biscuits", "Consider", false]]} />
      <div className="mt-2 rounded-[8px] bg-surface px-3 py-2 text-[11.5px] text-mid">&quot;Happy to chat, or to leave you in peace. Whatever suits you!&quot;</div>
    </Card>
  );
}

function HostProfile() {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-[56px] h-[56px] rounded-full bg-accent flex-shrink-0" />
        <div><div className="text-[13.5px] font-semibold">Hosted by Priya</div><div className="text-[11px] text-muted">Superhost · 4 years hosting</div></div>
      </div>
      <StatusRows rows={[["Photo of your face", "Yes", true], ["Smiling & well lit", "Yes", true], ["Logo or group shot", "No", true]]} />
    </Card>
  );
}

function DirectBooking() {
  return (
    <Card>
      <Label>Checked for off-platform offers</Label>
      <StatusRows rows={[["Airbnb messages", "Clear", true], ["Guidebook", "Website link", false], ["Welcome note", "Book direct & save", false], ["Your own social media", "Fine to promote", true]]} />
    </Card>
  );
}

// --- AIO & local SEO ---

function AiFactCheck() {
  return (
    <div className="space-y-2.5">
      <div className="bg-paper rounded-[14px] px-4 py-3 text-ink text-[12px] leading-[1.45]">
        Smith &amp; Co charge <span className="text-warn font-semibold">£60 for a call-out</span> & offer <span className="text-warn font-semibold">gas fitting</span>.
      </div>
      <div className="bg-lime rounded-[14px] rounded-br-[4px] ml-8 px-4 py-3 text-ink text-[12px]">Where did you get that from? List your sources.</div>
      <Card>
        <StatusRows rows={[["Old directory listing", "Update", false], ["2022 price page", "Update", false]]} />
      </Card>
    </div>
  );
}

function AiFollowUps() {
  return (
    <div className="space-y-2.5">
      <div className="bg-lime rounded-[14px] rounded-br-[4px] ml-8 px-4 py-3 text-ink text-[12px]">I need a plumber in Bristol for a leak</div>
      <Card>
        <Label>The AI asks back</Label>
        <StatusRows rows={[["Is it an emergency?", "On your site", true], ["What's your budget?", "Not answered", false], ["Which area of Bristol?", "Not answered", false]]} />
      </Card>
    </div>
  );
}

function CitationSources() {
  const rows: [string, number][] = [["Comparison site", 82], ["Local news roundup", 64], ["Trade blog", 46], ["Your website", 12]];
  return (
    <Card>
      <Label>Sources AI quotes most</Label>
      <ul className="space-y-2.5">
        {rows.map(([name, w]) => (
          <li key={name}>
            <div className="text-[12px] mb-1">{name}</div>
            <div className="h-2 rounded-full bg-border"><div className={`h-full rounded-full ${name === "Your website" ? "bg-border-strong" : "bg-accent"}`} style={{ width: `${w}%` }} /></div>
          </li>
        ))}
      </ul>
      <div className="text-[10.5px] text-muted mt-3">Get featured on the top three</div>
    </Card>
  );
}

function RedditThreads() {
  return (
    <Card>
      <Label>Threads AI keeps citing</Label>
      <ul className="space-y-2.5">
        {[["r/HomeImprovement", "Best boiler brand for a small flat?", "Cited 4 times"], ["r/london", "Recommend a reliable plumber?", "Cited 3 times"], ["r/DIYUK", "Your brand: \"never turned up\"", "Correct it"]].map(([sub, t, tag]) => (
          <li key={t} className="rounded-[10px] border border-border px-3 py-2.5">
            <div className="text-[10.5px] text-muted">{sub}</div>
            <div className="text-[12px] font-medium">{t}</div>
            <div className={`text-[10.5px] font-semibold mt-0.5 ${tag === "Correct it" ? "text-warn" : "text-accent"}`}>{tag}</div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AiIndexing() {
  return (
    <Card>
      <Label>Can AI tools find your pages?</Label>
      <StatusRows rows={[["Brave Search (Claude)", "Submitted", true], ["Bing via IndexNow", "Switched on", true], ["FAQ answers", "Load on click", false], ["New service page", "Not indexed", false]]} />
    </Card>
  );
}

function ChatgptBusiness() {
  return (
    <Card>
      <Label>Business Hub</Label>
      <div className="grid grid-cols-2 gap-2 mb-3">
        {[["Mentions", "184"], ["Website clicks", "27"]].map(([k, v]) => (
          <div key={k}><div className="text-[10px] text-muted">{k}</div><div className="font-heading font-bold text-[20px] tracking-[-0.03em]">{v}</div></div>
        ))}
      </div>
      <StatusRows rows={[["Opening hours", "Corrected", true], ["Top topic", "Emergency call-outs", true]]} />
    </Card>
  );
}

function VideoTranscript() {
  return (
    <Card>
      <div className="aspect-video rounded-[10px] bg-accent flex items-center justify-center text-white text-[18px] mb-3">▶</div>
      <StatusRows rows={[["Transcript", "Added", true], ["Chapters", "Added", true], ["Description", "Too short", false], ["Title", "Accurate", true]]} />
    </Card>
  );
}

function AiAttribution() {
  return (
    <Card>
      <Label>Visits from Google&apos;s AI answers</Label>
      <div className="text-[11.5px] text-muted mb-2">?googsrc=ai-uk</div>
      <StatusRows rows={[["Visits", "63", true], ["Enquiry rate", "6.2%", true], ["Normal Google visits", "3.1%", true], ["Branded searches", "Up 18%", true]]} />
      <div className="mt-2 rounded-[8px] bg-surface px-3 py-2 text-[11.5px] text-mid">&quot;How did you hear about us?&quot; ChatGPT</div>
    </Card>
  );
}

function LocalBasics() {
  return (
    <Card>
      <Label>Foundations check</Label>
      <StatusRows rows={[["Service & town in titles", "Done", true], ["Name, address & phone", "3 don't match", false], ["Prices on site", "Missing", false], ["Email address", "@gmail.com", false]]} />
    </Card>
  );
}

function MapListings() {
  return (
    <div className="space-y-2">
      {[["Google Business Profile", "Verified", true], ["Apple Business Connect", "Not claimed", false], ["Bing Places", "Imported", true]].map(([name, s, ok]) => (
        <div key={String(name)} className={`rounded-[12px] px-4 py-3 flex justify-between gap-3 text-ink text-[12.5px] ${ok ? "bg-paper" : "bg-lime"}`}>
          <span className="font-semibold">{name}</span><span className={`text-[11px] font-semibold ${ok ? "text-accent" : ""}`}>{s}</span>
        </div>
      ))}
      <div className="text-[11px] text-muted-dark pt-1">Services missing: boiler servicing, power flushing</div>
    </div>
  );
}

function ReviewSites() {
  const months = [3, 4, 3, 5, 4, 4];
  return (
    <Card>
      <Label>New reviews per month</Label>
      <div className="flex items-end gap-2 h-[56px] mb-3">
        {months.map((m, i) => <div key={i} className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${m * 18}%` }} />)}
      </div>
      <StatusRows rows={[["Google", "4.9 from 86", true], ["Checkatrade", "4.8 from 22", true], ["Yelp, shown on Apple Maps", "None yet", false]]} />
    </Card>
  );
}

function JobWriteup() {
  return (
    <Card>
      <Label>Job write-up</Label>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="aspect-[4/3] rounded-[8px] bg-border-strong flex items-end p-1.5 text-[10px] font-semibold">Before</div>
        <div className="aspect-[4/3] rounded-[8px] bg-accent text-white flex items-end p-1.5 text-[10px] font-semibold">After</div>
      </div>
      <div className="text-[13px] font-semibold mb-1">Front garden redesign in Bromley</div>
      <div className="text-[11.5px] text-muted">Problem, materials, tricky bits & rough cost</div>
    </Card>
  );
}

function BestOfLists() {
  return (
    <Card>
      <Label>best plumber in Bristol</Label>
      <StatusRows rows={[["Local news: Top 5 plumbers", "Pitch", false], ["City blog roundup", "Included", true], ["Chamber of commerce", "Member link", true], ["Youth football sponsor", "Credited", true]]} />
    </Card>
  );
}

function CommunityForums() {
  return (
    <div className="space-y-2">
      <div className="flex gap-2 text-[11px] font-semibold">
        <span className="rounded-full bg-paper text-ink px-3 py-1">All</span>
        <span className="rounded-full bg-lime text-ink px-3 py-1">Forums</span>
      </div>
      {[["r/leeds", "Who's a good electrician near me?"], ["Facebook group", "Recommend an electrician in Headingley?"], ["Nextdoor", "Electrician free this week?"]].map(([src, t]) => (
        <div key={t} className="bg-paper rounded-[12px] px-4 py-2.5 text-ink">
          <div className="text-[10.5px] text-muted">{src}</div>
          <div className="text-[12px] font-medium">{t}</div>
        </div>
      ))}
    </div>
  );
}

function PhotoRename() {
  return (
    <Card>
      <div className="aspect-[16/9] rounded-[10px] bg-accent mb-3" />
      <Label>File name</Label>
      <div className="text-[12px] text-muted line-through">IMG_1235.jpg · 6.2MB</div>
      <div className="text-[12px] font-semibold text-accent mb-3">dog-grooming-salon-brighton.jpg · 180KB</div>
      <Label>Alt text</Label>
      <div className="text-[12px]">Groomer drying a cockapoo at our Brighton salon</div>
    </Card>
  );
}

function SocialProfiles() {
  return (
    <Card>
      <Label>Profiles & messaging</Label>
      <StatusRows rows={[["Facebook", "Active", true], ["Instagram", "Last post 2023", false], ["WhatsApp Business", "Set up", true], ["Messenger on Google profile", "Not added", false]]} />
    </Card>
  );
}

function CallCapture() {
  return (
    <div className="space-y-2.5">
      <div className="bg-paper rounded-[14px] px-4 py-3 text-ink flex justify-between items-center">
        <div><div className="text-[12.5px] font-semibold">Missed call, 10:42</div><div className="text-[11px] text-muted">You were on a job</div></div>
        <span className="text-[11px] font-semibold text-warn">Missed</span>
      </div>
      <div className="bg-lime rounded-[14px] px-4 py-3 text-ink text-[12px]"><span className="font-semibold">Captured:</span> name, number & job details emailed to you</div>
      <Card>
        <StatusRows rows={[["Ad hours match cover", "No", false], ["Callers told about recording", "Yes", true]]} />
      </Card>
    </div>
  );
}

function ClassifiedAds() {
  return (
    <Card>
      <Label>Enquiries by site</Label>
      <StatusRows rows={[["Gumtree, code GUM10", "14 enquiries", true], ["Facebook Marketplace", "9 enquiries", true], ["Preloved", "1 enquiry", false]]} />
      <div className="mt-2 text-[11px] text-muted">Average reply time: 38 minutes</div>
    </Card>
  );
}

function BrandAds() {
  return (
    <div className="space-y-2">
      <div className="rounded-full border border-line-dark px-4 py-2 text-[12px] text-muted-dark">smith plumbing bristol</div>
      <div className="bg-paper rounded-[12px] px-4 py-3 text-ink">
        <div className="text-[10.5px] font-semibold">Sponsored</div>
        <div className="text-[12.5px] font-semibold text-warn">Competitor Plumbing · Book today</div>
      </div>
      <div className="bg-lime rounded-[12px] px-4 py-3 text-ink">
        <div className="text-[10.5px] font-semibold">Sponsored</div>
        <div className="text-[12.5px] font-semibold">Smith Plumbing · Official site</div>
      </div>
      <div className="bg-paper rounded-[12px] px-4 py-3 text-ink text-[12.5px]">Smith Plumbing · Your listing</div>
    </div>
  );
}

// --- Reddit & TikTok ---

function BrandMonitor() {
  return (
    <Card>
      <Label>Brand mentions this week</Label>
      <StatusRows rows={[["r/UKPersonalFinance: praise", "Thanked", true], ["r/CasualUK: complaint", "Fixed & replied", true], ["r/london: wrong price", "Correct it", false]]} />
      <div className="mt-2 inline-block rounded-full border border-border-strong px-3 py-1 text-[11px] font-semibold">Verified brand account</div>
    </Card>
  );
}

function SubredditList() {
  return (
    <Card>
      <Label>Communities to join</Label>
      <StatusRows rows={[["r/MechanicalKeyboards", "Niche, active", true], ["r/manchester", "Local", true], ["r/BuildAPC", "Read rules first", true], ["r/technology", "Too big for now", false]]} />
    </Card>
  );
}

function RemoveLinkTest() {
  return (
    <div className="space-y-2.5">
      <Card>
        <Label>Remove the link test</Label>
        <div className="text-[12px] leading-[1.5]">Bleed the radiator first, then check the pressure is around 1.5 bar. <span className="line-through text-muted">Book us at smithplumbing.co.uk</span></div>
        <div className="text-[11px] font-semibold text-accent mt-2">Still useful without the link</div>
      </Card>
      <div className="grid grid-cols-2 gap-2 text-[12px] font-semibold text-ink">
        <div className="bg-lime rounded-[12px] px-3 py-2.5">Comment first</div>
        <div className="bg-paper rounded-[12px] px-3 py-2.5">Post later</div>
      </div>
    </div>
  );
}

function SubredditSetup() {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-[44px] h-[44px] rounded-full bg-accent flex-shrink-0" />
        <div><div className="text-[13px] font-semibold">r/YourBrand</div><div className="text-[11px] text-muted">Official community</div></div>
      </div>
      <StatusRows rows={[["Rules", "Written", true], ["Wiki", "Started", true], ["AutoMod spam filter", "On", true], ["Team profiles", "To set up", false]]} />
    </Card>
  );
}

function AdTargeting() {
  return (
    <Card>
      <Label>Campaign settings</Label>
      <StatusRows rows={[["Countries", "Worldwide", false], ["Subreddits", "3 niche ones", true], ["Daily budget", "£20 test", true], ["Optimisation score", "62/100", false]]} />
    </Card>
  );
}

function PromotedPost() {
  return (
    <Card>
      <div className="flex items-center gap-2 text-[11px] mb-2"><span className="font-semibold">u/Barkwell</span><span className="text-muted">Promoted</span></div>
      <div className="text-[13px] font-semibold mb-2">Waterproof dog coats for muddy winter walks</div>
      <div className="aspect-[16/9] rounded-[10px] bg-accent mb-2" />
      <div className="flex gap-4 text-[11px] text-muted"><span>▲ 214</span><span>38 comments</span><span className="text-accent font-semibold">12 sales</span></div>
    </Card>
  );
}

function TiktokInsights() {
  const rows: [string, number, number][] = [["London things to do", 69, 85], ["Battersea brunch", 58, 22]];
  return (
    <Card>
      <Label>Creator Search Insights</Label>
      <ul className="space-y-3">
        {rows.map(([term, pop, sat]) => (
          <li key={term}>
            <div className="flex justify-between text-[12px] mb-1.5"><span className="font-medium">{term}</span>{sat < 50 && <span className="text-[11px] font-semibold text-accent">Content gap</span>}</div>
            <div className="text-[10px] text-muted mb-0.5">Popularity {pop}</div>
            <div className="h-1.5 rounded-full bg-border mb-1"><div className="h-full rounded-full bg-accent" style={{ width: `${pop}%` }} /></div>
            <div className="text-[10px] text-muted mb-0.5">Saturation {sat}</div>
            <div className="h-1.5 rounded-full bg-border"><div className="h-full rounded-full bg-border-strong" style={{ width: `${sat}%` }} /></div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SearchDemographics() {
  const rows: [string, number][] = [["18 to 24", 22], ["25 to 34", 48], ["35 to 54", 21], ["55+", 9]];
  return (
    <Card>
      <Label>Who searches &quot;pension advice&quot;</Label>
      <ul className="space-y-2 mb-3">
        {rows.map(([age, w]) => (
          <li key={age} className="flex items-center gap-3 text-[11.5px]">
            <span className="w-14">{age}</span>
            <div className="flex-1 h-2 rounded-full bg-border"><div className={`h-full rounded-full ${w > 40 ? "bg-accent" : "bg-border-strong"}`} style={{ width: `${w * 2}%` }} /></div>
            <span className="font-semibold w-8 text-right">{w}%</span>
          </li>
        ))}
      </ul>
      <div className="text-[11px] text-muted">Your Toks: Finance Tok, Money Tok</div>
    </Card>
  );
}

function TiktokVideoSeo() {
  return (
    <Card>
      <Label>Keyword: air fryer review</Label>
      <StatusRows rows={[["Description", "Included", true], ["On-screen caption", "Included", true], ["Hashtag", "Included", true], ["Said out loud", "Not said", false], ["Location tag", "Missing", false]]} />
    </Card>
  );
}

function TiktokBio() {
  return (
    <div className="mx-auto w-[230px] rounded-[20px] bg-paper text-ink p-4 text-center">
      <div className="w-[56px] h-[56px] rounded-full bg-accent mx-auto mb-2" />
      <div className="text-[13px] font-semibold">@leedsgardener</div>
      <div className="text-[11.5px] text-mid leading-[1.45] my-2">Gardening tips for small Leeds gardens. Follow for weekly planting ideas</div>
      <div className="rounded-[8px] bg-lime px-3 py-2 text-[11.5px] font-semibold">Shop our seed kits</div>
    </div>
  );
}

function TiktokContent() {
  return (
    <div className="space-y-2">
      {[["Best brunch in Battersea", "Local", true], ["How our bakery starts at 4am", "Your story", true], ["5 things I wish I'd known", "Worth saving", true], ["Landscape YouTube upload", "Not native", false]].map(([title, tag, ok]) => (
        <div key={String(title)} className={`rounded-[12px] px-4 py-3 flex justify-between gap-3 text-ink text-[12.5px] ${ok ? "bg-paper" : "bg-paper opacity-80"}`}>
          <span className="font-medium">{title}</span><span className={`text-[11px] font-semibold whitespace-nowrap ${ok ? "text-accent" : "text-warn"}`}>{tag}</span>
        </div>
      ))}
    </div>
  );
}

function TiktokHook() {
  return (
    <div className="flex gap-3 items-start">
      <div className="w-[120px] flex-shrink-0 aspect-[9/16] rounded-[14px] bg-accent p-2 flex flex-col justify-between">
        <span className="bg-lime text-ink rounded-[6px] px-1.5 py-1 text-[10.5px] font-bold leading-tight">Can you air fry an egg?</span>
        <span className="text-white text-[10px]">0:03</span>
      </div>
      <div className="flex-1 bg-paper rounded-[14px] p-3 text-ink">
        <StatusRows rows={[["Hook delivers", "Yes", true], ["Cover caption", "Yes", true], ["Dead air", "2 pauses", false], ["Watermark", "None", true]]} />
      </div>
    </div>
  );
}

function TiktokAnalytics() {
  const weeks = [20, 26, 31, 38, 47, 55];
  return (
    <Card>
      <Label>Brand searches on Google</Label>
      <div className="flex items-end gap-2 h-[64px] mb-3">
        {weeks.map((w, i) => <div key={i} className="flex-1 rounded-t-[3px] bg-accent" style={{ height: `${w + 40}%` }} />)}
      </div>
      <StatusRows rows={[["Top video saves", "1,240", true], ["Shares to WhatsApp", "318", true]]} />
    </Card>
  );
}

function SparkAds() {
  return (
    <Card>
      <Label>Spark Ads test</Label>
      <StatusRows rows={[["Video A, organic hit", "Best cost per sale", true], ["Video B", "Wearing out", false], ["Video C, TV style", "Pause", false]]} />
      <div className="mt-2 text-[11px] text-muted">Targeting: Leeds, 25 to 44, home & garden</div>
    </Card>
  );
}

// --- Tradespeople & Amazon ---

function TradeSchema() {
  return (
    <Card>
      <Label>Schema</Label>
      <div className="text-[11.5px] leading-[1.75]">
        <div>&quot;@type&quot;: <span className="font-semibold text-accent">&quot;RoofingContractor&quot;</span></div>
        <div>&quot;areaServed&quot;: &quot;Cardiff, CF10, CF11&quot;</div>
        <div>&quot;priceRange&quot;: &quot;££&quot;</div>
        <div>&quot;memberOf&quot;: &quot;NFRC&quot;</div>
      </div>
      <div className="mt-3 rounded-[8px] bg-lime px-3 py-2 text-[11.5px] font-semibold">Rich Results Test: valid</div>
    </Card>
  );
}

function JobPhotos() {
  return (
    <Card>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="aspect-[4/3] rounded-[8px] bg-border-strong flex items-end p-1.5 text-[10px] font-semibold">Before</div>
        <div className="aspect-[4/3] rounded-[8px] bg-accent text-white flex items-end p-1.5 text-[10px] font-semibold">After</div>
      </div>
      <div className="text-[12px] text-muted line-through">IMG_1235.jpg · 6.4MB</div>
      <div className="text-[12px] font-semibold text-accent mb-2">slate-roof-repair-cardiff.jpg · 170KB</div>
      <div className="text-[11.5px] text-mid">Replaced 40 slipped slates & re-pointed the ridge after storm damage</div>
    </Card>
  );
}

function GbpChat() {
  return (
    <div className="space-y-2.5">
      <div className="bg-paper rounded-[14px] px-4 py-3 text-ink">
        <div className="text-[13px] font-semibold">Cardiff Roofing Co</div>
        <div className="text-[11px] text-muted mb-2">Roofer · Open now</div>
        <div className="flex gap-2 text-[11px] font-semibold">
          <span className="rounded-full border border-border-strong px-2.5 py-1">Call</span>
          <span className="rounded-full bg-lime px-2.5 py-1">Chat with business</span>
        </div>
      </div>
      <div className="bg-lime rounded-[14px] rounded-bl-[4px] mr-8 px-4 py-3 text-ink text-[12px]">Hi, can you look at a leaking roof this week?</div>
    </div>
  );
}

function AmazonTitle() {
  const parts: [string, string][] = [["Brand", "Nike"], ["Product name", "Air Force 1"], ["Type", "Women's Trainers"], ["Details", "White, Size 4.5"]];
  return (
    <div className="space-y-2">
      {parts.map(([k, v], i) => (
        <div key={k} className={`rounded-[12px] px-4 py-2.5 flex justify-between gap-3 text-ink text-[12.5px] ${i === 2 ? "bg-lime" : "bg-paper"}`}>
          <span className="text-[11px] font-semibold text-muted">{k}</span><span className="font-semibold">{v}</span>
        </div>
      ))}
      <div className="text-[11px] text-muted-dark pt-1">Key words within the first 70 characters</div>
    </div>
  );
}

function AmazonImages() {
  return (
    <Card>
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="aspect-square rounded-[8px] bg-accent" />
        <div className="aspect-square rounded-[8px] bg-lime flex items-end p-1.5 text-[9.5px] font-semibold">In use</div>
        <div className="aspect-square rounded-[8px] bg-border-strong flex items-center justify-center text-[14px]">▶</div>
      </div>
      <StatusRows rows={[["Main image", "2,000px, zoom on", true], ["Lifestyle photo", "Real family", true], ["AI-generated images", "None", true], ["Stock photo", "Replace", false]]} />
    </Card>
  );
}

function AmazonExperiment() {
  return (
    <Card>
      <Label>Manage Your Experiments</Label>
      <div className="grid grid-cols-2 gap-2">
        {[["Version A", "Side view", "48%", false], ["Version B", "Closer crop", "52%", true]].map(([v, d, share, win]) => (
          <div key={String(v)} className={`rounded-[10px] p-3 ${win ? "bg-lime" : "bg-surface"}`}>
            <div className="aspect-square rounded-[6px] bg-accent mb-2" />
            <div className="text-[11.5px] font-semibold">{v}</div>
            <div className="text-[10.5px] text-mid">{d}</div>
            <div className="text-[12px] font-bold mt-1">{share} of sales</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AmazonQuestions() {
  return (
    <Card>
      <Label>Customer questions</Label>
      <StatusRows rows={[["Is it dishwasher safe?", "Answered", true], ["Does it fit a 30cm shelf?", "Unanswered", false], ["Is the lid BPA free?", "Unanswered", false]]} />
      <div className="mt-2 rounded-[8px] bg-surface px-3 py-2 text-[11.5px] text-mid">Rufus reads these answers</div>
    </Card>
  );
}

function MobileListing() {
  return (
    <div className="mx-auto w-[200px] rounded-[20px] bg-paper text-ink p-3">
      <div className="aspect-square rounded-[10px] bg-accent mb-2" />
      <div className="text-[11.5px] font-semibold leading-[1.35] mb-2">Stainless Steel Lunch Box for Kids, Leakproof, 3 Compartm…</div>
      <div className="rounded-[6px] border border-dashed border-border-strong px-2 py-1.5 text-[10px] text-warn font-semibold mb-2">Title cut off before the size</div>
      <div className="space-y-1">
        <div className="h-1.5 rounded-full bg-border" /><div className="h-1.5 rounded-full bg-border" /><div className="h-1.5 w-2/3 rounded-full bg-border" />
      </div>
    </div>
  );
}

function StockLevels() {
  const weeks = [80, 64, 46, 28, 12];
  return (
    <Card>
      <Label>Stock before Prime Day</Label>
      <div className="flex items-end gap-2 h-[70px] mb-2">
        {weeks.map((w, i) => <div key={i} className={`flex-1 rounded-t-[3px] ${w < 30 ? "bg-lime" : "bg-accent"}`} style={{ height: `${w}%` }} />)}
      </div>
      <StatusRows rows={[["Weeks of stock left", "3", false], ["Reorder by", "This Friday", false]]} />
    </Card>
  );
}

function SponsoredProducts() {
  return (
    <Card>
      <Label>Search term report</Label>
      <StatusRows rows={[["kids lunch box", "12 sales", true], ["bento box", "4 sales", true], ["lunch bag adult", "£38, 0 sales", false], ["metal box", "£22, 0 sales", false]]} />
      <div className="mt-2 text-[11px] text-muted">Cut the two that cost money without sales</div>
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
  "sales-report": SalesReport,
  "keyword-targets": KeywordTargets,
  "category-tree": CategoryTree,
  "product-page": ProductPage,
  "buying-guide": BuyingGuide,
  "product-images": ProductImages,
  "shopping-feed": ShoppingFeed,
  "ai-readiness": AiReadiness,
  "prompt-tracking": PromptTracking,
  "product-reviews": ProductReviews,
  "reddit-insights": RedditInsights,
  "press-mentions": PressMentions,
  "sales-funnel": SalesFunnel,
  "accessibility-check": AccessibilityCheck,
  "repeat-sales": RepeatSales,
  "traffic-drop": TrafficDrop,
  "change-timeline": ChangeTimeline,
  "demand-trend": DemandTrend,
  "search-results": SearchResults,
  "competitor-ranks": CompetitorRanks,
  "crawler-check": CrawlerCheck,
  "redirect-map": RedirectMap,
  "duplicate-pages": DuplicatePages,
  "content-review": ContentReview,
  "manual-action": ManualAction,
  "spam-check": SpamCheck,
  "access-check": AccessCheck,
  "hreflang-check": HreflangCheck,
  "popup-check": PopupCheck,
  "hidden-text": HiddenText,
  "local-checkout": LocalCheckout,
  "language-switcher": LanguageSwitcher,
  "country-device": CountryDevice,
  "page-speed": PageSpeed,
  "seo-settings": SeoSettings,
  "page-source": PageSource,
  "indexing-report": IndexingReport,
  "link-updates": LinkUpdates,
  "sitemap": Sitemap,
  "crawl-logs": CrawlLogs,
  "heading-outline": HeadingOutline,
  "video-ideas": VideoIdeas,
  "channel-page": ChannelPage,
  "video-chapters": VideoChapters,
  "video-analytics": VideoAnalytics,
  "google-videos": GoogleVideos,
  "shorts-platforms": ShortsPlatforms,
  "comment-replies": CommentReplies,
  "video-ads": VideoAds,
  "listing-card": ListingCard,
  "title-test": TitleTest,
  "booking-settings": BookingSettings,
  "pricing-calendar": PricingCalendar,
  "guest-reviews": GuestReviews,
  "guest-welcome": GuestWelcome,
  "host-profile": HostProfile,
  "direct-booking": DirectBooking,
  "ai-fact-check": AiFactCheck,
  "ai-follow-ups": AiFollowUps,
  "citation-sources": CitationSources,
  "reddit-threads": RedditThreads,
  "ai-indexing": AiIndexing,
  "chatgpt-business": ChatgptBusiness,
  "video-transcript": VideoTranscript,
  "ai-attribution": AiAttribution,
  "local-basics": LocalBasics,
  "map-listings": MapListings,
  "review-sites": ReviewSites,
  "job-writeup": JobWriteup,
  "best-of-lists": BestOfLists,
  "community-forums": CommunityForums,
  "photo-rename": PhotoRename,
  "social-profiles": SocialProfiles,
  "call-capture": CallCapture,
  "classified-ads": ClassifiedAds,
  "brand-ads": BrandAds,
  "brand-monitor": BrandMonitor,
  "subreddit-list": SubredditList,
  "remove-link-test": RemoveLinkTest,
  "subreddit-setup": SubredditSetup,
  "ad-targeting": AdTargeting,
  "promoted-post": PromotedPost,
  "tiktok-insights": TiktokInsights,
  "search-demographics": SearchDemographics,
  "tiktok-video-seo": TiktokVideoSeo,
  "tiktok-bio": TiktokBio,
  "tiktok-content": TiktokContent,
  "tiktok-hook": TiktokHook,
  "tiktok-analytics": TiktokAnalytics,
  "spark-ads": SparkAds,
  "trade-schema": TradeSchema,
  "job-photos": JobPhotos,
  "gbp-chat": GbpChat,
  "amazon-title": AmazonTitle,
  "amazon-images": AmazonImages,
  "amazon-experiment": AmazonExperiment,
  "amazon-questions": AmazonQuestions,
  "mobile-listing": MobileListing,
  "stock-levels": StockLevels,
  "sponsored-products": SponsoredProducts,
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
