import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

// A tip's text on the public site, written in markdown in the admin. Its look comes from .prose-text in
// app/site.css. The admin's own preview is components/MarkdownContent.tsx. Raw HTML in a tip is never
// rendered as HTML (no rehype-raw), so pasted code always shows as text & can't run on the page.

type TreeNode = { type: string; value?: string; children?: TreeNode[]; properties?: { className?: unknown } };

function textOf(node: TreeNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

// baseLevel: the heading level a markdown "#" becomes, so headings inside a tip always sit below the
// tip's own heading (e.g. tip is H3, "#" is H4).
export default function TipText({ content, baseLevel }: { content: string; baseLevel: number }) {
  const heading = (offset: number) => {
    const Tag = `h${Math.min(baseLevel + offset, 6)}` as "h4" | "h5" | "h6";
    return function TipHeading({ children }: { children?: React.ReactNode }) {
      return <Tag>{children}</Tag>;
    };
  };

  return (
    <div className="prose-text">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: heading(0),
          h2: heading(1),
          h3: heading(2),
          a: ({ href, title, children }) => (
            <a href={href} title={title} target="_blank" rel="noopener noreferrer">{children}</a>
          ),
          pre: ({ node }) => {
            const codeNode = (node as TreeNode | undefined)?.children?.find((c) => c.type === "element");
            const classes = codeNode?.properties?.className;
            const languageClass = (Array.isArray(classes) ? classes : []).find(
              (c): c is string => typeof c === "string" && c.startsWith("language-")
            );
            return <CodeBlock code={textOf(codeNode).replace(/\n$/, "")} language={languageClass?.slice(9)} />;
          },
          table: ({ children }) => <div className="table-scroll"><table>{children}</table></div>,
          // Logos from /public/tool-icons (e.g. in a table) sit small, inline with the name. They're
          // self-hosted, so readers' browsers never call the other site.
          img: ({ src, alt }) =>
            typeof src === "string" && src.startsWith("/tool-icons/") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={alt ?? ""} width={20} height={20} loading="lazy" className="inline-logo" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
