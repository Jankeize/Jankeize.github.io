import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};
export default createMDX({
  options: {
    rehypePlugins: [
      "rehype-slug",
      [
        "@shikijs/rehype",
        { theme: "github-dark", langs: ["ts", "tsx", "bash", "js", "json", "yaml", "html", "css"] },
      ],
    ],
  },
})(config);
