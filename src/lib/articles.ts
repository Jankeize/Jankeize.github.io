import { unified } from "unified";
import remarkParse from "remark-parse";
import { toString } from "mdast-util-to-string";
import GithubSlugger from "github-slugger";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft: boolean;
};
function nonempty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function published(items: Post[]) {
  const seen = new Set<string>();
  for (const item of items) {
    const { slug, title, description, date, tags, draft } = item;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug))
      throw new Error("文章路径无效或重复 " + slug);
    seen.add(slug);
    if (
      !nonempty(title) ||
      !nonempty(description) ||
      !Array.isArray(tags) ||
      !tags.length ||
      !tags.every(nonempty) ||
      typeof draft !== "boolean"
    )
      throw new Error("文章信息不完整 " + slug);
    if (
      !nonempty(date) ||
      !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    )
      throw new Error("文章日期无效 " + slug);
  }
  return items
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function outline(source: string) {
  const body = source.replace(/^export const metadata\s*=\s*\{[\s\S]*?\n\};?\s*/m, "");
  const tree = unified().use(remarkParse).parse(body);
  const slugger = new GithubSlugger();
  const headings = tree.children.flatMap((node) => {
    if (node.type !== "heading") return [];
    const label = toString(node);
    const id = slugger.slug(label);
    return node.depth === 2 ? [{ label, id }] : [];
  });
  const words =
    toString(tree, { includeImageAlt: false }).match(/[\p{Script=Han}]|[a-z0-9]+/giu)?.length ?? 0;
  return { headings, minutes: Math.max(1, Math.ceil(words / 300)) };
}
