import { nav, site } from "@/config/site";
import { getPosts } from "@/lib/posts";
export const dynamic = "force-static";
export default async function sitemap() {
  return [
    ...nav.map(([path]) => ({ url: site.url + path })),
    ...(await getPosts()).map((post) => ({ url: site.url + "/blog/" + post.slug + "/" })),
  ];
}
