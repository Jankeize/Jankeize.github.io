import Link from "next/link";
import { Intro } from "@/components/sections";
export default function NotFound() {
  return (
    <section className="inner">
      <Intro title="404">没有找到这个页面，试试从下面的入口继续浏览。</Intro>
      <div className="actions">
        <Link className="primary" href="/">
          返回首页
        </Link>
        <Link className="secondary" href="/blog/">
          浏览文章
        </Link>
      </div>
    </section>
  );
}
