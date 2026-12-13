import Link from "next/link";
import Image from "next/image";
import { Github } from "lucide-react";
import { Intro } from "@/components/sections";
import { pageMeta, site } from "@/config/site";
export const metadata = pageMeta(
  "关于我",
  "/about/",
  "了解 Jankeize 的开发兴趣、技术栈和联系方式。",
);
export default function About() {
  return (
    <section className="inner about">
      <Intro title="关于我" />
      <div className="prose">
        <h2>你好，我是 {site.name}。</h2>
        <p>
          我喜欢做网页，也喜欢弄清楚它们是怎么工作的。这里收集我在开发中遇到的问题、尝试过的办法和最后做出来的东西。
        </p>
        <p>
          最近，我用 React、TypeScript 和 Next.js 搭建了这个网站。你可以从
          <Link href="/projects/">项目页</Link>了解它的实现，也可以直接翻阅
          <Link href="/archives/">文章归档</Link>。
        </p>
        <h2>保持联系</h2>
        <p>
          如果你发现站点问题或想讨论某篇文章，欢迎在{" "}
          <a href={site.repo + "/issues"}>GitHub Issues</a> 留言。
        </p>
      </div>
      <a className="primary" href={site.github}>
        <Github size={18} />
        GitHub 主页
      </a>
      <Image
        src="/images/mountains.webp"
        width={1774}
        height={887}
        alt="山谷远景"
        className="about-art"
      />
    </section>
  );
}
