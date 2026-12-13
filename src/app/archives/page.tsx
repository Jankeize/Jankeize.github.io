import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { Intro } from "@/components/sections";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("归档", "/archives/", "按年月浏览所有已发布文章。");
export default async function Archives() {
  const posts = await getPosts();
  const months = Object.groupBy(posts, (post) => post.date.slice(0, 7));
  return (
    <section className="inner">
      <Intro title="归档">按时间浏览全部 {posts.length} 篇文章。</Intro>
      {Object.entries(months).map(([month, items]) => (
        <section className="month" key={month}>
          <h2>{month.replace("-", " 年 ")} 月</h2>
          {items?.map((post) => (
            <Link key={post.slug} href={"/blog/" + post.slug + "/"}>
              <time dateTime={post.date}>{post.date.slice(5)}</time>
              {post.title}
            </Link>
          ))}
        </section>
      ))}
    </section>
  );
}
