// The contents beside a service page or case study: a plain list of links down the page. Guides have
// their own, with sections & progress (components/TableOfContents.tsx).
export default function PageContents({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  return (
    <nav aria-label={label} className="toc">
      <strong>{label}</strong>
      <ul className="toc-list">
        {items.map((item) => (
          <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>
        ))}
      </ul>
    </nav>
  );
}
