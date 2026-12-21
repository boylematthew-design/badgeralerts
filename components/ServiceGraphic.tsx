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
