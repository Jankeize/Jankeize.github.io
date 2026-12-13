import { cache } from "react";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { published, outline } from "./articles";

const dir = path.join(process.cwd(), "content", "posts");
const load = cache((slug: string) => import(`../../content/posts/${slug}.mdx`));
export const getPosts = cache(async () => {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".mdx"));
  return published(
    await Promise.all(
      files.map(async (file) => {
        const slug = file.slice(0, -4);
        const { metadata } = await load(slug);
        return { ...metadata, slug };
      }),
    ),
  );
});
export async function article(slug: string) {
  const [mod, source] = await Promise.all([
    load(slug),
    readFile(path.join(dir, slug + ".mdx"), "utf8"),
  ]);
  return { Body: mod.default, ...outline(source) };
}
