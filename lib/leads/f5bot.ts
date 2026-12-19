import { createHash } from "node:crypto";
import { load } from "cheerio";

// Reads an F5Bot alert email. Each post in it looks like this:
//   Reddit Posts (/r/DoSEO/): <a href="…">Post title</a> by some-user
//   …an extract of the post…
// Everything in the email was written by strangers, so it's only ever handled as plain text.

export interface FoundPost {
  externalId: string;
  url: string;
  title: string;
  body: string;
  subreddit: string;
  author: string;
  keyword: string | null;
}

// F5Bot may wrap links in its own redirect, e.g. https://f5bot.com/url?u=https%3A%2F%2Fwww.reddit.com%2F…
function unwrap(href: string): URL | null {
  try {
    const url = new URL(href);
    for (const value of url.searchParams.values()) {
      if (/^https?:\/\/([a-z]+\.)?reddit\.com\//i.test(value)) return new URL(value);
    }
    return url;
  } catch {
    return null;
  }
}

const isHost = (url: URL, host: string) => url.hostname === host || url.hostname.endsWith(`.${host}`);

// Only links to Reddit or F5Bot are kept, so a faked email can't put any other link in the dashboard.
function resolveLink(href: string): { url: string; postId: string | null } | null {
  const url = unwrap(href);
  if (!url) return null;
  if (isHost(url, "reddit.com")) {
    const m = url.pathname.match(/^\/r\/\w+\/comments\/([a-z0-9]+)(\/[^/]*)?/i);
    if (m) return { url: `https://www.reddit.com${m[0]}`, postId: m[1].toLowerCase() };
    return { url: `https://www.reddit.com${url.pathname}`, postId: null };
  }
  if (isHost(url, "f5bot.com")) return { url: `https://${url.host}${url.pathname}${url.search}`, postId: null };
  return null;
}

export function parseF5BotEmail(html: string): FoundPost[] {
  // ⟦ ⟧ mark where links start & end once the HTML is gone, so remove any already in the text.
  const $ = load(html);
  $("style, script, head").remove();
  const strip = (s: string) => s.replace(/[⟦⟧]/g, "");
  const hrefs: string[] = [];
  $("*").contents().each((_, node) => {
    if (node.type === "text") node.data = strip(node.data);
  });
  $("a[href]").each((_, el) => {
    const n = hrefs.push($(el).attr("href") ?? "") - 1;
    $(el).replaceWith($("<span></span>").text(` ⟦${n}⟧${$(el).text()}⟦/${n}⟧ `));
  });
  $("br").replaceWith(" ");
  $("p, div, li, td, h1, h2, h3, h4, pre").append(" ");
  const text = $.root().text().replace(/\s+/g, " ");

  const start = /Reddit Posts \(\/r\/(\w+)\/?\): ?⟦(\d+)⟧(.*?)⟦\/\2⟧ ?by (\S+)/g;
  const end = /(?:Reddit|Hacker News|Lobste\.?rs) ?\w* ?(?:\([^)]{0,60}\))?: ?⟦|Keyword: "|Do you have comments or suggestions about F5Bot|You are receiving this email because/;

  const posts = new Map<string, FoundPost>();
  for (const m of text.matchAll(start)) {
    const link = resolveLink(hrefs[Number(m[2])]);
    const title = m[3].trim().slice(0, 400);
    if (!link || !title) continue;
    const subreddit = m[1].toLowerCase().slice(0, 50);
    const author = m[4].slice(0, 60);
    const rest = text.slice(m.index + m[0].length);
    const stop = rest.search(end);
    const body = (stop === -1 ? rest : rest.slice(0, stop)).replace(/⟦\/?\d+⟧/g, "").trim().slice(0, 5000);
    const keyword = [...text.slice(0, m.index).matchAll(/Keyword: "([^"]{1,200})"/g)].pop()?.[1] ?? null;
    const externalId = link.postId
      ? `reddit:${link.postId}`
      : `reddit:h${createHash("sha256").update(`${subreddit}|${author}|${title}`).digest("hex").slice(0, 32)}`;
    if (!posts.has(externalId)) posts.set(externalId, { externalId, url: link.url, title, body, subreddit, author, keyword });
  }
  return [...posts.values()];
}
