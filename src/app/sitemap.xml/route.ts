import sitemap from "@/lib/sitemap";
export const dynamic = "force-static";
export async function GET() {
  const entries = await sitemap();
  const urls = entries.map(({ url }) => "<url><loc>" + url + "</loc></url>").join("\n");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
}
